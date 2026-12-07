"use client";

import { useEffect, useMemo, useState } from "react";
import { BookOpen, ChevronLeft, CheckCircle2, AlertTriangle, Flame } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import { useLang, t } from "@/lib/i18n";
import { useSrs } from "@/lib/store";
import { selectKalinkaCoverage } from "@/lib/kalinka/coverage";
import { explainChange } from "@/lib/kalinka/explain";
import type {
  Book,
  KalinkaCaseFile,
  KalinkaChapter,
  KalinkaIndex,
  KalinkaIndexEntry,
  KalinkaItem,
  KalinkaOutcome,
} from "@/lib/kalinka/types";
import { ChoiceItem } from "@/components/views/kalinka/choice-item";
import { FillItem } from "@/components/views/kalinka/fill-item";
import { SortItem } from "@/components/views/kalinka/sort-item";
import { CorrectErrorItem } from "@/components/views/kalinka/correct-error-item";
import { OrderItem } from "@/components/views/kalinka/order-item";
import { OpenItem } from "@/components/views/kalinka/open-item";
import { ItemFeedback } from "@/components/views/kalinka/item-feedback";
import { ProgressSummary } from "@/components/views/kalinka/progress-summary";

type LoadState =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "ready"; index: KalinkaIndex; auditGreen: boolean };

const CHAPTER_ORDER: KalinkaChapter[] = [
  "nominative",
  "genitive",
  "dative",
  "accusative",
  "instrumental",
  "prepositional",
  "revision",
];

function chapterLabel(chapter: KalinkaChapter, lang: "es" | "en"): string {
  const map: Record<KalinkaChapter, { es: string; en: string }> = {
    nominative: { es: "Nominativo", en: "Nominative" },
    genitive: { es: "Genitivo", en: "Genitive" },
    dative: { es: "Dativo", en: "Dative" },
    accusative: { es: "Acusativo", en: "Accusative" },
    instrumental: { es: "Instrumental", en: "Instrumental" },
    prepositional: { es: "Preposicional", en: "Prepositional" },
    revision: { es: "Mixto / repaso", en: "Mixed / review" },
  };
  return map[chapter][lang];
}

async function loadIndex(): Promise<KalinkaIndex> {
  const mod = await import("@/data/kalinka/index.json");
  return (mod.default ?? mod) as KalinkaIndex;
}

async function loadCaseFile(entry: KalinkaIndexEntry): Promise<KalinkaCaseFile> {
  // Static path map keeps bundler aware of A1-A2 JSON files.
  const loaders: Record<string, () => Promise<KalinkaCaseFile>> = {
    "A1-A2/nominative.json": async () => (await import("@/data/kalinka/A1-A2/nominative.json")).default as KalinkaCaseFile,
    "A1-A2/genitive.json": async () => (await import("@/data/kalinka/A1-A2/genitive.json")).default as KalinkaCaseFile,
    "A1-A2/dative.json": async () => (await import("@/data/kalinka/A1-A2/dative.json")).default as KalinkaCaseFile,
    "A1-A2/accusative.json": async () => (await import("@/data/kalinka/A1-A2/accusative.json")).default as KalinkaCaseFile,
    "A1-A2/instrumental.json": async () => (await import("@/data/kalinka/A1-A2/instrumental.json")).default as KalinkaCaseFile,
    "A1-A2/prepositional.json": async () => (await import("@/data/kalinka/A1-A2/prepositional.json")).default as KalinkaCaseFile,
    "A1-A2/revision.json": async () => (await import("@/data/kalinka/A1-A2/revision.json")).default as KalinkaCaseFile,
  };
  const loader = loaders[entry.path];
  if (!loader) throw new Error(`No loader for ${entry.path}`);
  return loader();
}

async function loadAuditGreen(): Promise<boolean> {
  try {
    const mod = await import("@/data/kalinka/audit-report.json");
    const report = (mod.default ?? mod) as { status?: string };
    return report.status === "green";
  } catch {
    return false;
  }
}

export function KalinkaView() {
  const { lang } = useLang();
  const { kalinkaProgress, recordKalinkaAttempt, recordMistake } = useSrs();
  const [state, setState] = useState<LoadState>({ status: "loading" });
  const [book, setBook] = useState<Book>("A1-A2");
  const [chapter, setChapter] = useState<KalinkaChapter | null>(null);
  const [caseFile, setCaseFile] = useState<KalinkaCaseFile | null>(null);
  const [loadedChapter, setLoadedChapter] = useState<KalinkaChapter | null>(null);
  const [exerciseIndex, setExerciseIndex] = useState<number>(0);
  const [itemIndex, setItemIndex] = useState<number>(0);
  const [answered, setAnswered] = useState<{ outcome: KalinkaOutcome; revealed: boolean; userAnswer?: string; selfOk?: boolean } | null>(null);
  const [caseError, setCaseError] = useState<string | null>(null);
  // Puntuación de sesión (se reinicia al entrar en cada caso): aciertos, intentos puntuables y racha actual.
  const [session, setSession] = useState<{ correct: number; scored: number; streak: number }>({ correct: 0, scored: 0, streak: 0 });

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const [index, auditGreen] = await Promise.all([loadIndex(), loadAuditGreen()]);
        if (!cancelled) setState({ status: "ready", index, auditGreen });
      } catch (err) {
        if (!cancelled) setState({ status: "error", message: err instanceof Error ? err.message : String(err) });
      }
    })();
    return () => { cancelled = true; };
  }, []);

  const entries = useMemo(() => {
    if (state.status !== "ready") return [];
    return state.index.entries
      .filter((e) => e.book === book)
      .sort((a, b) => CHAPTER_ORDER.indexOf(a.chapter) - CHAPTER_ORDER.indexOf(b.chapter));
  }, [state, book]);

  useEffect(() => {
    if (!chapter) return;
    const entry = entries.find((e) => e.chapter === chapter);
    if (!entry) return;
    let cancelled = false;
    loadCaseFile(entry)
      .then((file) => {
        if (cancelled) return;
        setCaseFile(file);
        setLoadedChapter(chapter);
        setExerciseIndex(0);
        setItemIndex(0);
        setAnswered(null);
        setCaseError(null);
        setSession({ correct: 0, scored: 0, streak: 0 });
      })
      .catch((err) => {
        if (cancelled) return;
        setCaseError(err instanceof Error ? err.message : String(err));
        setLoadedChapter(chapter);
        setCaseFile(null);
      });
    return () => { cancelled = true; };
  }, [chapter, entries]);

  const activeCaseFile = chapter && loadedChapter === chapter ? caseFile : null;
  const activeExercise = activeCaseFile?.exercises[exerciseIndex] ?? null;
  const activeItem: KalinkaItem | null = activeExercise?.items[itemIndex] ?? null;

  // Algunas tareas del PDF guardan como prompt la instrucción del ejercicio (sin
  // contenido ruso). Esa instrucción ya se muestra arriba en el idioma activo:
  // no duplicarla.
  const promptIsInstruction = (item: KalinkaItem | null, rule: { instructionEs: string; instructionEn: string } | null): boolean => {
    if (!item?.promptRu || !rule) return false;
    if (!/\p{Script=Cyrillic}/u.test(item.promptRu)) return true;
    const loose = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
    return loose(item.promptRu) === loose(rule.instructionEn) || loose(item.promptRu) === loose(rule.instructionEs);
  };

  const chapterItems = useMemo(() => activeCaseFile?.exercises.flatMap((e) => e.items) ?? [], [activeCaseFile]);
  const chapterCoverage = useMemo(() => selectKalinkaCoverage(chapterItems, kalinkaProgress), [chapterItems, kalinkaProgress]);
  const exerciseCoverage = useMemo(() => selectKalinkaCoverage(activeExercise?.items ?? [], kalinkaProgress), [activeExercise, kalinkaProgress]);

  const handleAnswer = (outcome: KalinkaOutcome, firstTryClean: boolean, userAnswer?: string, noScore?: boolean, selfOk?: boolean) => {
    if (!activeItem || answered) return;
    recordKalinkaAttempt(activeItem.sourceKey, outcome, firstTryClean);
    setAnswered({ outcome, revealed: !firstTryClean && outcome !== "correct", userAnswer, selfOk });
    if (!noScore) {
      // El feedback (con su justificación) se queda visible hasta que el
      // usuario pulse Siguiente o Enter.
      if (outcome === "correct") {
        setSession((s) => ({ correct: s.correct + 1, scored: s.scored + 1, streak: s.streak + 1 }));
      } else if (outcome === "wrong") {
        setSession((s) => ({ ...s, scored: s.scored + 1, streak: 0 }));
      }
    }
    if (outcome === "wrong") {
      // La misma justificación que explica el feedback: la regla del ejercicio.
      const rule = activeExercise?.rule;
      const focus = (lang === "es" ? rule?.focusEs ?? rule?.focusEn : rule?.focusEn ?? rule?.focusEs) ?? activeItem.noteEs ?? activeItem.noteEn;
      recordMistake({
        gameId: "kalinka",
        questionRu: activeItem.promptRu,
        questionLang: chapterLabel(activeItem.chapter, lang),
        userAnswer: userAnswer ?? "(wrong)",
        correctAnswer: activeItem.keyAnswer,
        explanation: focus ?? activeItem.ruleRef,
        caseId: activeItem.chapter === "revision" ? undefined : activeItem.chapter,
        sourceKey: activeItem.sourceKey,
      });
    }
  };

  const next = () => {
    if (!activeExercise) return;
    if (itemIndex + 1 < activeExercise.items.length) {
      setItemIndex((i) => i + 1);
      setAnswered(null);
      return;
    }
    if (activeCaseFile && exerciseIndex + 1 < activeCaseFile.exercises.length) {
      setExerciseIndex((i) => i + 1);
      setItemIndex(0);
      setAnswered(null);
      return;
    }
    setAnswered(null);
  };

  // Enter avanza cuando el feedback ya está visible. Se suscribe en cada render
  // para que el manejador vea siempre el estado actual.
  useEffect(() => {
    if (!answered) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Enter") return;
      if (e.target instanceof HTMLTextAreaElement || e.target instanceof HTMLInputElement) return;
      e.preventDefault();
      next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  // Puntuación por palabra (modo quick-fire de clasificación).
  const handleToken = (ok: boolean) => {
    setSession((s) => ok
      ? { correct: s.correct + 1, scored: s.scored + 1, streak: s.streak + 1 }
      : { ...s, scored: s.scored + 1, streak: 0 });
  };

  if (state.status === "loading") {
    return <div className="text-sm text-zinc-400 p-6">{lang === "es" ? "Cargando banco..." : "Loading bank..."}</div>;
  }
  if (state.status === "error") {
    return <div className="text-sm text-red-300 p-6">{t("kalinkaContentError", lang)}: {state.message}</div>;
  }

  const auditGreen = state.auditGreen;

  // Chapter selection
  if (!chapter || !activeCaseFile) {
    return (
      <div className="space-y-6">
        <div>
          <h2 className="font-serif text-2xl font-bold flex items-center gap-2 text-zinc-100">
            <BookOpen className="h-6 w-6 text-amber-400" /> {t("kalinkaTitle", lang)}
          </h2>
          <p className="text-sm text-zinc-400 mt-1 max-w-2xl">{t("kalinkaDesc", lang)}</p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <Badge variant={book === "A1-A2" ? "default" : "outline"} className="cursor-pointer" onClick={() => setBook("A1-A2")}>{t("kalinkaBookA1A2", lang)}</Badge>
          <Badge variant={book === "B1-B2" ? "default" : "outline"} className="cursor-pointer opacity-60" onClick={() => setBook("B1-B2")}>{t("kalinkaBookB1B2", lang)}</Badge>
          <span className={cn("ml-auto text-xs inline-flex items-center gap-1 px-2 py-1 rounded-full border", auditGreen ? "text-emerald-300 border-emerald-500/30 bg-emerald-500/10" : "text-amber-300 border-amber-500/30 bg-amber-500/10") }>
            {auditGreen ? <CheckCircle2 className="h-3.5 w-3.5" /> : <AlertTriangle className="h-3.5 w-3.5" />}
            {auditGreen ? t("kalinkaVerified", lang) : t("kalinkaUnverified", lang)}
          </span>
        </div>

        {book === "B1-B2" && (
          <Card className="glass-elevated border-white/[0.08]"><CardContent className="p-4 text-sm text-zinc-400">{lang === "es" ? "B1–B2 está pendiente (extracción no fiable). A1–A2 está disponible." : "B1–B2 is pending (unreliable extraction). A1–A2 is available."}</CardContent></Card>
        )}

        <div className="grid gap-3 sm:grid-cols-2">
          {entries.map((entry) => (
            <button key={entry.chapter} onClick={() => setChapter(entry.chapter)} className="text-left">
              <Card className="glass-elevated border-white/[0.08] hover:border-amber-500/30 transition-colors">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <div className="font-semibold text-zinc-100">{chapterLabel(entry.chapter, lang)}</div>
                      <div className="text-xs text-zinc-500 mt-1">{entry.itemCount} {lang === "es" ? "ítems" : "items"} · {entry.ruleRefs.length} {lang === "es" ? "ejercicios" : "exercises"}</div>
                    </div>
                    <ChevronLeft className="h-4 w-4 text-zinc-500 rotate-180" />
                  </div>
                </CardContent>
              </Card>
            </button>
          ))}
        </div>
      </div>
    );
  }

  // Exercise view
  if (caseError || !activeExercise || !activeItem) {
    return (
      <div className="space-y-4">
        <Button variant="ghost" size="sm" onClick={() => { setChapter(null); setCaseError(null); }}><ChevronLeft className="h-4 w-4 mr-1" />{lang === "es" ? "Volver" : "Back"}</Button>
        <div className="text-sm text-red-300">{t("kalinkaContentError", lang)}{caseError ? `: ${caseError}` : ""}</div>
      </div>
    );
  }

  const totalInExercise = activeExercise.items.length;
  const exercisePos = itemIndex + 1;

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 flex-wrap">
        <Button variant="ghost" size="sm" onClick={() => { setChapter(null); setAnswered(null); setCaseError(null); }}>
          <ChevronLeft className="h-4 w-4 mr-1" />{lang === "es" ? "Casos" : "Cases"}
        </Button>
        <Badge variant="outline" className="text-amber-200 border-amber-500/30">{chapterLabel(chapter, lang)}</Badge>
        <Badge variant="outline" className="text-zinc-300">{lang === "es" ? "Ej." : "Ex."} {activeExercise.rule.exercise}</Badge>
        <span className="text-xs text-zinc-400">
          {lang === "es" ? "Aciertos" : "Score"} {session.correct}/{session.scored}
        </span>
        <span className={cn("text-xs inline-flex items-center gap-1", session.streak >= 3 ? "text-amber-300 font-medium" : "text-zinc-400")}>
          {session.streak >= 2 && <Flame className="h-3.5 w-3.5" />}
          {lang === "es" ? "Racha" : "Streak"} {session.streak}
        </span>
        <span className={cn("ml-auto text-xs inline-flex items-center gap-1 px-2 py-1 rounded-full border", auditGreen ? "text-emerald-300 border-emerald-500/30 bg-emerald-500/10" : "text-amber-300 border-amber-500/30 bg-amber-500/10") }>
          {auditGreen ? <CheckCircle2 className="h-3.5 w-3.5" /> : <AlertTriangle className="h-3.5 w-3.5" />}
          {auditGreen ? t("kalinkaVerified", lang) : t("kalinkaUnverified", lang)}
        </span>
      </div>

      <ProgressSummary coverage={chapterCoverage} label={chapterLabel(chapter, lang)} lang={lang} compact />
      <div className="text-xs text-zinc-500 flex items-center justify-between gap-3">
        <span>{lang === "es" ? "Ítem" : "Item"} {exercisePos}/{totalInExercise} · {t("kalinkaAttempted", lang)} {exerciseCoverage.attempted}/{exerciseCoverage.total}</span>
        <span>{t("kalinkaMastered", lang)} {exerciseCoverage.mastered}/{exerciseCoverage.total}</span>
      </div>
      <Progress value={(exercisePos / totalInExercise) * 100} className="h-1.5" />

      <Card className="glass-elevated border-white/[0.08]">
        <CardContent className="p-5 space-y-4">
          <div>
            <div className="text-xs text-zinc-500 mb-1">{lang === "es" ? activeExercise.rule.instructionEs : activeExercise.rule.instructionEn}</div>
            <div className="text-[11px] text-zinc-600 font-mono">{activeItem.sourceKey}</div>
          </div>

          {activeItem.taskType === "choice" && (
            <ChoiceItem key={activeItem.sourceKey} item={activeItem} disabled={!!answered} onAnswer={(ok, userAnswer) => handleAnswer(ok ? "correct" : "wrong", true, userAnswer)} />
          )}
          {activeItem.taskType === "fill" && (
            <FillItem key={activeItem.sourceKey} item={activeItem} disabled={!!answered} lang={lang} onAnswer={(ok, userAnswer) => handleAnswer(ok ? "correct" : "wrong", true, userAnswer)} />
          )}
          {activeItem.taskType === "sort" && (
            <SortItem key={activeItem.sourceKey} item={activeItem} disabled={!!answered} lang={lang} onAnswer={(ok) => handleAnswer(ok ? "correct" : "wrong", true, undefined, true)} onToken={handleToken} />
          )}
          {activeItem.taskType === "correct_error" && (
            <CorrectErrorItem key={activeItem.sourceKey} item={activeItem} disabled={!!answered} lang={lang} onAnswer={(ok, userAnswer) => handleAnswer(ok ? "correct" : "wrong", true, userAnswer)} />
          )}
          {activeItem.taskType === "order" && (
            <OrderItem key={activeItem.sourceKey} item={activeItem} disabled={!!answered} lang={lang} onAnswer={(ok) => handleAnswer(ok ? "correct" : "wrong", true)} />
          )}
          {activeItem.taskType === "open" && (
            <OpenItem key={activeItem.sourceKey} item={activeItem} disabled={!!answered} lang={lang} hidePrompt={promptIsInstruction(activeItem, activeExercise.rule)} onAnswer={(outcome, selfOk) => handleAnswer(outcome, false, undefined, false, selfOk)} />
          )}

          {answered && (
            <ItemFeedback
              item={activeItem}
              outcome={answered.outcome}
              lang={lang}
              focus={lang === "es" ? activeExercise.rule.focusEs : activeExercise.rule.focusEn}
              hideKey={activeItem.taskType === "sort"}
              userAnswer={answered.userAnswer}
              change={explainChange(activeItem, lang) ?? undefined}
              selfOk={answered.selfOk}
            />
          )}

          {answered && (
            <div className="flex items-center justify-end gap-3">
              <span className="text-[11px] text-zinc-600">{lang === "es" ? "Enter para continuar" : "Enter to continue"}</span>
              <Button onClick={next} className="bg-amber-500/20 text-amber-200 hover:bg-amber-500/30">
                {t("kalinkaNext", lang)}
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
