"use client";

import { useState, useEffect, useMemo } from "react";
import {
  BookOpen, ArrowRight, ArrowLeft, CheckCircle2, Lock, Headphones,
  GraduationCap, Sparkles, Trophy,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { useLang } from "@/lib/i18n";
import { PlayButton } from "@/components/shared/play-button";

import type {
  ListeningTask, ReadingCompText, NarrateTask, WriteTask,
  DescribeTask, DialogueTask, PictureTask,
} from "@/lib/book1-data";
import {
  LISTENING_TASKS, READING_COMP_TEXTS, NARRATE_TASKS, WRITE_TASKS,
  DESCRIBE_TASKS, DIALOGUE_TASKS, PICTURE_TASKS,
} from "@/lib/book1-data";
import type { GrammarChoiceTask } from "@/lib/book2-grammar-data";
import {
  LISTENING_TASKS_B2, READING_COMP_TEXTS_B2, NARRATE_TASKS_B2, WRITE_TASKS_B2,
  DESCRIBE_TASKS_B2, DIALOGUE_TASKS_B2, PICTURE_TASKS_B2,
} from "@/lib/book2-data";
import { MOTION_TASKS, ASPECT_TASKS, REFLEXIVE_TASKS } from "@/lib/book2-grammar-data";
import { BOOK2_CHAPTERS, type BookChapter } from "@/lib/book-chapters";

// ---------- Tipos unificados ----------
type ItemKind = "listening" | "reading" | "picture" | "dialogue" | "motion" | "aspect" | "reflexive" | "narrate" | "write" | "describe";
interface AnyItem { kind: ItemKind; data: any; }
interface Stage { id: string; labelEs: string; icon: any; items: AnyItem[]; }

const norm = (s: string) =>
  s.toLowerCase().trim().replace(/ё/g, "е").replace(/[.!?，]+$/g, "").replace(/\s+/g, " ");

function shuffleArr<T>(a: T[]): T[] {
  const r = [...a];
  for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; }
  return r;
}

// ---------- Etapas por capítulo ----------
function buildStages(ch: BookChapter): Stage[] {
  const L = ch.lesson;
  const b1 = ch.book === 1;
  const stages: Stage[] = [];
  const push = (id: string, labelEs: string, icon: any, items: AnyItem[]) => {
    if (items.length) stages.push({ id, labelEs, icon, items });
  };
  const listening = b1 ? LISTENING_TASKS : LISTENING_TASKS_B2;
  const reading = b1 ? READING_COMP_TEXTS : READING_COMP_TEXTS_B2;
  const picture = b1 ? PICTURE_TASKS : PICTURE_TASKS_B2;
  const dialogue = b1 ? DIALOGUE_TASKS : DIALOGUE_TASKS_B2;
  const narrate = b1 ? NARRATE_TASKS : NARRATE_TASKS_B2;
  const write = b1 ? WRITE_TASKS : WRITE_TASKS_B2;
  const describe = b1 ? DESCRIBE_TASKS : DESCRIBE_TASKS_B2;
  push("listen", "Escucha y discrimina", Headphones,
    listening.filter((x) => x.lesson === L).map((d) => ({ kind: "listening", data: d })));
  push("read", "Lee y comprende", BookOpen,
    reading.filter((x) => x.lesson === L).map((d) => ({ kind: "reading", data: d })));
  push("recog", "Reconoce", Sparkles, [
    ...picture.filter((x) => x.lesson === L).map((d) => ({ kind: "picture" as const, data: d })),
    ...dialogue.filter((x) => x.lesson === L).map((d) => ({ kind: "dialogue" as const, data: d })),
  ]);
  if (ch.drill) {
    const arr = ch.drill === "motion" ? MOTION_TASKS : ch.drill === "aspect" ? ASPECT_TASKS : REFLEXIVE_TASKS;
    push("drill", "Drill de gramática", GraduationCap,
      arr.filter((x) => x.lesson === L).map((d) => ({ kind: ch.drill as ItemKind, data: d })));
  }
  push("produce", "Produce", BookOpen, [
    ...narrate.filter((x) => x.lesson === L).map((d) => ({ kind: "narrate" as const, data: d })),
    ...write.filter((x) => x.lesson === L).map((d) => ({ kind: "write" as const, data: d })),
    ...describe.filter((x) => x.lesson === L).map((d) => ({ kind: "describe" as const, data: d })),
  ]);
  return stages;
}

// ---------- Persistencia (namespacedada por `${book}-${lesson}`) ----------
export function useProgress() {
  const [done, setDone] = useState<Set<string>>(new Set());
  useEffect(() => {
    try {
      const raw = localStorage.getItem("ru-doroga-progress-v2");
      if (raw) setDone(new Set(JSON.parse(raw)));
      else {
        // migrar v1 (números de lesson del Libro 2) -> "2-${n}"
        const old = localStorage.getItem("ru-chapter-progress-v1");
        if (old) setDone(new Set((JSON.parse(old) as number[]).map((n) => `2-${n}`)));
      }
    } catch {}
  }, []);
  const markDone = (book: number, lesson: number) => {
    const key = `${book}-${lesson}`;
    setDone((prev) => {
      const next = new Set(prev); next.add(key);
      try { localStorage.setItem("ru-doroga-progress-v2", JSON.stringify([...next])); } catch {}
      return next;
    });
  };
  return { done, markDone };
}

// ============================================================
//  Vista principal: lista de capítulos
// ============================================================
export function ChapterPracticeView() {
  const { lang } = useLang();
  const { done, markDone } = useProgress();
  const [active, setActive] = useState<BookChapter | null>(null);
  const es = lang === "es";

  if (active) {
    return (
      <ChapterRunner chapter={active} onExit={() => setActive(null)} onComplete={() => markDone(active.book, active.lesson)} lang={lang} />
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-6 space-y-5">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-zinc-100">
          {es ? "Recorrido del Libro 2 — capítulo a capítulo" : "Book 2 walkthrough — chapter by chapter"}
        </h2>
        <p className="text-sm text-zinc-400 mt-1 font-serif">
          {es
            ? "«Дорога в Россию» (базовый, A2). Cada Урок desarrolla sus ejercicios en etapas que se complementan: escucha → lee → reconoce → gramática → produce. Avanzas en secuencia, como en el libro."
            : "Each lesson unfolds its exercises in complementary stages: listen → read → recognize → grammar → produce. You advance in sequence, as in the textbook."}
        </p>
      </div>

      <div className="space-y-3">
        {BOOK2_CHAPTERS.map((ch, i) => {
          const prevDone = i === 0 || done.has(`${BOOK2_CHAPTERS[i - 1].book}-${BOOK2_CHAPTERS[i - 1].lesson}`);
          const isDone = done.has(`${ch.book}-${ch.lesson}`);
          const locked = !prevDone && !isDone;
          return (
            <Card key={ch.lesson} className={cn("border-white/[0.08] bg-white/[0.02]", locked && "opacity-50")}>
              <CardContent className="p-4">
                <div className="flex items-start gap-4">
                  <div className={cn(
                    "flex-shrink-0 w-11 h-11 rounded-full flex items-center justify-center text-sm font-bold",
                    isDone ? "bg-emerald-500/20 text-emerald-300" : locked ? "bg-zinc-700/40 text-zinc-500" : "bg-amber-500/15 text-amber-300",
                  )}>
                    {isDone ? <CheckCircle2 className="w-5 h-5" /> : locked ? <Lock className="w-4 h-4" /> : ch.lesson}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <Badge variant="outline" className="bg-amber-500/10 text-amber-300 border-amber-500/30 text-[10px]">Книга 2 · Урок {ch.lesson}</Badge>
                      {isDone && <Badge className="bg-emerald-500/15 text-emerald-300 border-emerald-500/30 text-[10px]">{es ? "Completado" : "Completed"}</Badge>}
                    </div>
                    <h3 className="font-bold text-zinc-100 mt-1.5">{es ? ch.titleEs : ch.titleRu}</h3>
                    <p className="text-xs text-zinc-500 font-serif italic mt-0.5">{ch.titleRu}</p>
                    <p className="text-xs text-zinc-400 mt-1.5"><span className="text-zinc-500">{es ? "Foco: " : "Focus: "}</span>{ch.grammarFocusEs}</p>
                  </div>
                  <Button size="sm" disabled={locked} onClick={() => setActive(ch)}
                    className={cn(locked ? "bg-zinc-700/40" : "bg-amber-500/20 hover:bg-amber-500/30 text-amber-200 border-amber-500/30")}>
                    {isDone ? (es ? "Repetir" : "Retry") : es ? "Empezar" : "Start"}
                    {!locked && <ArrowRight className="w-3.5 h-3.5 ml-1" />}
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

// ============================================================
//  Runner del capítulo: etapas secuenciales
// ============================================================
export function ChapterRunner({ chapter, onExit, onComplete, lang }: {
  chapter: BookChapter; onExit: () => void; onComplete: () => void; lang: "es" | "en";
}) {
  const stages = useMemo(() => buildStages(chapter), [chapter]);
  const [stageIdx, setStageIdx] = useState(0);
  const [itemIdx, setItemIdx] = useState(0);
  const [finished, setFinished] = useState(false);
  const es = lang === "es";
  const stage = stages[stageIdx];
  const item = stage?.items[itemIdx];

  const totalItems = stages.reduce((n, s) => n + s.items.length, 0);
  const doneItems = stages.slice(0, stageIdx).reduce((n, s) => n + s.items.length, 0) + itemIdx;

  const onItemDone = (correct: boolean) => {
    if (itemIdx + 1 < stage.items.length) {
      setItemIdx(itemIdx + 1);
    } else if (stageIdx + 1 < stages.length) {
      setStageIdx(stageIdx + 1); setItemIdx(0);
    } else {
      setFinished(true);
    }
  };

  if (finished) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-5 space-y-4">
        <Button variant="ghost" size="sm" onClick={onExit} className="text-zinc-400 hover:text-zinc-200">
          <ArrowLeft className="w-4 h-4 mr-1" /> {es ? "Capítulos" : "Chapters"}
        </Button>
        <Card className="border-amber-500/25 bg-gradient-to-br from-amber-500/[0.08] to-amber-500/[0.02]">
          <CardContent className="p-8 text-center space-y-3">
            <Trophy className="w-12 h-12 mx-auto text-amber-300" />
            <h2 className="text-xl font-bold text-zinc-100">{es ? "¡Урок completado!" : "Lesson complete!"}</h2>
            <p className="text-sm text-zinc-400 font-serif">
              {es
                ? `Has desarrollado todas las etapas del Урок ${chapter.lesson} del Книга ${chapter.book}. El siguiente урок queda desbloqueado.`
                : `You completed all stages of lesson ${chapter.lesson} (book ${chapter.book}). The next lesson is now unlocked.`}
            </p>
            <Button onClick={onComplete} className="bg-amber-500/20 hover:bg-amber-500/30 text-amber-200 border-amber-500/30">
              {es ? "Volver a los capítulos" : "Back to chapters"} <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!stage || !item) return null;
  const StageIcon = stage.icon;

  return (
    <div className="max-w-2xl mx-auto px-4 py-5 space-y-4">
      <Button variant="ghost" size="sm" onClick={onExit} className="text-zinc-400 hover:text-zinc-200">
        <ArrowLeft className="w-4 h-4 mr-1" /> {es ? "Capítulos" : "Chapters"}
      </Button>
      <div>
        <Badge variant="outline" className="bg-amber-500/10 text-amber-300 border-amber-500/30 text-[10px]">Книга {chapter.book} · Урок {chapter.lesson}</Badge>
        <h2 className="text-xl font-bold text-zinc-100 mt-1.5">{es ? chapter.titleEs : chapter.titleRu}</h2>
        <p className="text-xs text-zinc-400 mt-0.5"><span className="text-zinc-500">{es ? "Foco: " : "Focus: "}</span>{chapter.grammarFocusEs}</p>
      </div>

      <div>
        <div className="flex justify-between text-[11px] text-zinc-500 mb-1">
          <span>{es ? "Progreso del capítulo" : "Chapter progress"}</span>
          <span>{doneItems}/{totalItems}</span>
        </div>
        <Progress value={(doneItems / totalItems) * 100} className="h-1.5 bg-white/[0.06]" />
      </div>

      <div className="flex flex-wrap gap-1.5">
        {stages.map((s, i) => (
          <span key={s.id} className={cn(
            "text-[10px] px-2 py-0.5 rounded-full border",
            i < stageIdx ? "bg-emerald-500/15 text-emerald-300 border-emerald-500/30" :
            i === stageIdx ? "bg-amber-500/15 text-amber-300 border-amber-500/40" :
            "bg-white/[0.03] text-zinc-500 border-white/[0.08]",
          )}>{i < stageIdx && "✓ "}{s.labelEs}</span>
        ))}
      </div>

      <div className="rounded-lg glass border-white/[0.08] px-4 py-2 flex items-center gap-2">
        <StageIcon className="w-4 h-4 text-amber-300" />
        <span className="text-sm text-zinc-300 font-medium">{stage.labelEs}</span>
        <span className="text-[11px] text-zinc-500 ml-auto">{es ? "ejercicio" : "exercise"} {itemIdx + 1}/{stage.items.length}</span>
      </div>

      <ExerciseCard key={`${stageIdx}-${itemIdx}`} item={item} lang={lang} onDone={onItemDone} />
    </div>
  );
}

// ============================================================
//  Sub-componentes compartidos
// ============================================================
function FeedbackBar({ correct, explanation, correctText, onDone, es }: {
  correct: boolean; explanation: string; correctText: string; onDone: () => void; es: boolean;
}) {
  return (
    <div className={cn("mt-3 rounded-lg p-3 border", correct ? "bg-emerald-500/[0.07] border-emerald-500/30" : "bg-rose-500/[0.07] border-rose-500/30")}>
      <div className="flex items-center gap-2 mb-1">
        <span className={cn("text-sm font-semibold", correct ? "text-emerald-300" : "text-rose-300")}>
          {correct ? (es ? "¡Correcto!" : "Correct!") : (es ? "Revisa" : "Check")}
        </span>
        {!correct && <PlayButton text={correctText} size="sm" variant="icon" labelEs="Oír correcto" labelEn="Hear correct" />}
      </div>
      <p className="text-xs text-zinc-300 leading-relaxed">{explanation}</p>
      <Button size="sm" onClick={onDone} className="mt-2 w-full bg-white/[0.06] hover:bg-white/[0.1] text-zinc-100">
        {es ? "Continuar" : "Continue"} <ArrowRight className="w-3.5 h-3.5 ml-1" />
      </Button>
    </div>
  );
}

function Options({ choices, answered, onPick, glosses }: {
  choices: { label: string; _correct: boolean }[]; answered: boolean; onPick: (i: number) => void; glosses?: string[];
}) {
  return (
    <div className="grid gap-2">
      {choices.map((c, i) => {
        const g = glosses?.[i];
        return (
          <button key={i} disabled={answered} onClick={() => onPick(i)}
            className={cn(
              "rounded-lg px-4 py-2.5 border transition-all font-serif text-lg text-center",
              !answered && "border-white/[0.1] bg-white/[0.03] hover:bg-amber-500/10 hover:border-amber-500/30 text-zinc-100",
              answered && c._correct && "border-emerald-500/40 bg-emerald-500/10 text-emerald-200",
              answered && !c._correct && "border-white/[0.06] bg-white/[0.02] text-zinc-500",
            )}>
            {c.label}
            {answered && g && <span className="block text-[11px] text-zinc-500 italic font-sans mt-1">{g}</span>}
          </button>
        );
      })}
    </div>
  );
}

function ChoiceShell({ es, answered, correct, explanation, correctText, onDone, children }: {
  es: boolean; answered: boolean; correct: boolean; explanation: string; correctText: string; onDone: () => void; children: React.ReactNode;
}) {
  return (
    <div className="rounded-lg glass border-white/[0.08] p-4">
      {children}
      {answered && <FeedbackBar correct={correct} explanation={explanation} correctText={correctText} onDone={onDone} es={es} />}
    </div>
  );
}

// ============================================================
//  Tarjeta unificada
// ============================================================
export function ExerciseCard({ item, lang, onDone }: { item: AnyItem; lang: "es" | "en"; onDone: (correct: boolean) => void }) {
  const es = lang === "es";
  const [answered, setAnswered] = useState(false);
  const [correct, setCorrect] = useState(false);
  const [pickedIdx, setPickedIdx] = useState<number | null>(null);
  const finish = (ok: boolean) => { setCorrect(ok); setAnswered(true); };

  const choices = useMemo(() => {
    const d = item.data;
    if (item.kind === "picture") {
      return shuffleArr([d.correct, ...d.distractors].map((o: any, i: number) => ({ ...o, _correct: i === 0 })));
    }
    if (item.kind === "listening" || item.kind === "dialogue" || item.kind === "motion" || item.kind === "aspect" || item.kind === "reflexive") {
      return (d.options as string[]).map((o, i) => ({ label: o, _correct: i === d.answer }));
    }
    return null;
  }, [item]);

  if (item.kind === "listening") {
    const d: ListeningTask = item.data;
    const isTF = d.kind === "true-false";
    return (
      <ChoiceShell es={es} answered={answered} correct={correct} explanation={d.explanation} correctText={d.audioText} onDone={() => onDone(correct)}>
        <p className="text-sm text-zinc-300 mb-2">{d.questionEs}</p>
        {isTF && d.claimEs && (
          <div className="mb-3 rounded-md bg-amber-500/[0.07] border border-amber-500/25 px-3 py-2">
            <p className="text-[10px] uppercase tracking-wide text-amber-300/80 mb-0.5">{es ? "Afirmación a juzgar contra el audio" : "Claim to judge against the audio"}</p>
            <p className="font-serif text-base text-zinc-100 leading-snug">{d.claimEs}</p>
          </div>
        )}
        <div className="mb-3"><PlayButton text={d.audioText} variant="pill" labelEs={es ? "Escuchar" : "Listen"} labelEn="Listen" autoPlay /></div>
        {choices && <Options choices={choices} answered={answered} onPick={(i) => finish(choices[i]._correct)} glosses={d.optionsEs} />}
      </ChoiceShell>
    );
  }

  if (item.kind === "picture") {
    const d: PictureTask = item.data;
    return (
      <ChoiceShell es={es} answered={answered} correct={correct} explanation={`«${d.targetRu}» = ${d.targetEs}`} correctText={d.targetRu} onDone={() => onDone(correct)}>
        <p className="text-sm text-zinc-300 mb-2">{es ? "Señala la imagen que oyes (la palabra se revela al responder):" : "Point to the image you hear (the word is revealed after answering):"}</p>
        <div className="mb-3"><PlayButton text={d.audioText} variant="pill" labelEs={es ? "Escuchar palabra" : "Hear word"} labelEn="Hear word" autoPlay /></div>
        <div className="grid grid-cols-2 gap-2">
          {choices?.map((c: any, i: number) => (
            <button key={i} disabled={answered} onClick={() => { setPickedIdx(i); finish(c._correct); }}
              className={cn(
                "rounded-lg p-3 border transition-all flex flex-col items-center",
                !answered && "border-white/[0.1] bg-white/[0.03] hover:bg-amber-500/10 hover:border-amber-500/30",
                answered && c._correct && "border-emerald-500/40 bg-emerald-500/10",
                answered && !c._correct && pickedIdx === i && "border-rose-500/40 bg-rose-500/10",
                answered && !c._correct && pickedIdx !== i && "border-white/[0.06] bg-white/[0.02] opacity-60",
              )}>
              <div className="text-4xl">{c.emoji}</div>
              {answered && <div className="text-xs text-zinc-400 mt-1 font-serif">{c.wordRu}</div>}
            </button>
          ))}
        </div>
      </ChoiceShell>
    );
  }

  if (item.kind === "dialogue") {
    const d: DialogueTask = item.data;
    const isCI = d.kind === "correct-incorrect";
    const isTF = d.kind === "translation-tf";
    const judgment = isCI
      ? (es ? "¿Es gramaticalmente correcta esta frase?" : "Is this sentence grammatically correct?")
      : isTF
        ? (es ? "¿La traducción propuesta es fiel al ruso?" : "Is the proposed translation faithful to the Russian?")
        : null;
    return (
      <ChoiceShell es={es} answered={answered} correct={correct} explanation={d.explanation} correctText={d.promptRu} onDone={() => onDone(correct)}>
        {judgment ? (
          <>
            <p className="text-sm text-amber-300/90 font-medium mb-1.5">{judgment}</p>
            <div className="mb-2 rounded-md bg-amber-500/[0.06] border border-amber-500/20 px-3 py-2">
              <p className="text-[10px] uppercase tracking-wide text-amber-300/70 mb-0.5">{es ? "Frase en ruso (referencia)" : "Russian sentence (reference)"}</p>
              <div className="flex items-start justify-between gap-2">
                <p className="font-serif text-lg text-zinc-100 leading-relaxed">{d.promptRu}</p>
                <PlayButton text={d.promptRu} size="sm" variant="icon" labelEs="Escuchar" labelEn="Listen" autoPlay />
              </div>
              {d.promptEs && <p className="text-xs text-zinc-400 italic mt-1">{d.promptEs}</p>}
            </div>
          </>
        ) : (
          <>
            <p className="text-[11px] text-amber-300/80 italic mb-1">{d.contextEs}</p>
            <p className="font-serif text-lg text-zinc-100 leading-relaxed mb-1">{d.promptRu}</p>
            {d.promptEs && <p className="text-xs text-zinc-500 italic mb-2">{d.promptEs}</p>}
          </>
        )}
        {choices && <Options choices={choices} answered={answered} onPick={(i) => finish(choices[i]._correct)} glosses={d.optionsEs} />}
      </ChoiceShell>
    );
  }

  if (item.kind === "motion" || item.kind === "aspect" || item.kind === "reflexive") {
    const d: GrammarChoiceTask = item.data;
    const parts = d.sentenceRu.split("___");
    return (
      <ChoiceShell es={es} answered={answered} correct={correct} explanation={d.explanation} correctText={d.audioText} onDone={() => onDone(correct)}>
        <p className="text-[11px] text-amber-300/80 italic mb-2">{d.contextEs}</p>
        <div className="flex items-start justify-between gap-2 mb-1">
          <p className="font-serif text-lg text-zinc-100 leading-relaxed">
            {parts.map((p, i) => (<span key={i}>{p}{i < parts.length - 1 && <span className="inline-block mx-1 px-2 py-0.5 rounded bg-amber-500/15 border border-dashed border-amber-500/40 text-amber-400 align-middle">?</span>}</span>))}
          </p>
          <PlayButton text={d.audioText} size="sm" variant="icon" labelEs="Escuchar" labelEn="Listen" autoPlay />
        </div>
        <p className="text-xs text-zinc-500 italic mb-2">{d.sentenceEs}</p>
        {choices && <Options choices={choices} answered={answered} onPick={(i) => finish(choices[i]._correct)} />}
      </ChoiceShell>
    );
  }

  if (item.kind === "reading") return <ReadingItem item={item.data} lang={lang} onDone={onDone} />;
  if (item.kind === "narrate") return <NarrateItem item={item.data} lang={lang} onDone={onDone} />;
  if (item.kind === "write") return <WriteItem item={item.data} lang={lang} onDone={onDone} />;
  if (item.kind === "describe") return <DescribeItem item={item.data} lang={lang} onDone={onDone} />;
  return null;
}

// ---------- Lectura ----------
function ReadingItem({ item, lang, onDone }: { item: ReadingCompText; lang: "es" | "en"; onDone: (c: boolean) => void }) {
  const es = lang === "es";
  const [subs, setSubs] = useState(false);
  const [picked, setPicked] = useState<(number | null)[]>(item.questions.map(() => null));
  const ruParas = item.textRu.split("||").map((s) => s.trim()).filter(Boolean);
  const esParas = item.textEs.split("||").map((s) => s.trim()).filter(Boolean);
  const allAnswered = picked.every((p) => p !== null);
  const allCorrect = picked.every((p, i) => p === item.questions[i].answer);
  const [revealed, setRevealed] = useState(false);

  return (
    <div className="rounded-lg glass border-white/[0.08] p-4 space-y-3">
      <div className="flex items-center justify-between gap-2">
        <h3 className="font-bold text-zinc-100">{item.title}</h3>
        <button
          type="button"
          onClick={() => setSubs(!subs)}
          className={cn(
            "text-[11px] px-2 py-1 rounded-md border transition-colors",
            subs ? "bg-amber-500/15 border-amber-500/40 text-amber-200" : "bg-white/[0.03] border-white/[0.1] text-zinc-400 hover:text-zinc-200",
          )}
          title={es ? "Mostrar/ocultar traducción al español" : "Toggle Spanish subtitles"}
        >
          {es ? "Subtítulos" : "Subtitles"}: {subs ? "ON" : "OFF"}
        </button>
      </div>

      {/* Texto: ruso siempre; español solo con subtítulos */}
      <div className="space-y-2">
        {ruParas.map((p, i) => (
          <div key={i}>
            <p className="font-serif text-sm text-zinc-200 leading-relaxed">{p}</p>
            {subs && esParas[i] && <p className="text-xs text-zinc-500 italic leading-relaxed mt-0.5">{esParas[i]}</p>}
          </div>
        ))}
      </div>

      {/* Preguntas y opciones: ruso primario; español con subtítulos */}
      <div className="space-y-3 pt-1">
        {item.questions.map((q, qi) => {
          const hasRu = !!q.optionsRu && q.optionsRu.length === q.options.length;
          const qPrimary = (hasRu && q.qRu) ? q.qRu : q.qEs;
          return (
            <div key={qi}>
              <p className="text-sm text-zinc-200 mb-1.5">{qi + 1}. {qPrimary}</p>
              {subs && hasRu && <p className="text-[11px] text-zinc-500 italic -mt-1 mb-1">{q.qEs}</p>}
              <div className="grid gap-1.5">
                {q.options.map((opt, oi) => {
                  const isPicked = picked[qi] === oi;
                  const show = revealed;
                  const primary = hasRu ? (q.optionsRu![oi] ?? opt) : opt;
                  const gloss = hasRu ? opt : undefined; // español bajo la opción rusa
                  return (
                    <button key={oi} disabled={revealed} onClick={() => setPicked((p) => p.map((x, i) => i === qi ? oi : x))}
                      className={cn(
                        "text-left rounded-md px-3 py-1.5 border text-sm font-serif",
                        !show && isPicked && "border-amber-500/40 bg-amber-500/10 text-amber-100",
                        !show && !isPicked && "border-white/[0.08] bg-white/[0.02] text-zinc-300 hover:bg-white/[0.04]",
                        show && oi === q.answer && "border-emerald-500/40 bg-emerald-500/10 text-emerald-200",
                        show && isPicked && oi !== q.answer && "border-rose-500/40 bg-rose-500/10 text-rose-200",
                        show && !isPicked && oi !== q.answer && "border-white/[0.06] text-zinc-500",
                      )}>
                      {primary}
                      {(subs || show) && gloss && <span className="block text-[11px] text-zinc-500 italic font-sans mt-0.5">{gloss}</span>}
                    </button>
                  );
                })}
              </div>
              {revealed && <p className="text-[11px] text-zinc-400 mt-1">{q.explanationEs}</p>}
            </div>
          );
        })}
      </div>
      {!revealed ? (
        <Button size="sm" disabled={!allAnswered} onClick={() => setRevealed(true)} className="w-full bg-white/[0.06] hover:bg-white/[0.1] text-zinc-100">
          {es ? "Comprobar" : "Check"}
        </Button>
      ) : (
        <FeedbackBar correct={allCorrect} explanation={es ? (allCorrect ? "¡Todas correctas!" : "Revisa las marcadas en rojo.") : (allCorrect ? "All correct!" : "Review the red ones.")} correctText={item.title} onDone={() => onDone(allCorrect)} es={es} />
      )}
    </div>
  );
}

// ---------- Narrar (banco de palabras) ----------
function NarrateItem({ item, lang, onDone }: { item: NarrateTask; lang: "es" | "en"; onDone: (c: boolean) => void }) {
  const es = lang === "es";
  const d = item;
  const bank = useMemo(() => shuffleArr([...d.paraphraseWords, ...d.distractors]), [d]);
  const [used, setUsed] = useState<number[]>([]);
  const [checked, setChecked] = useState(false);
  const correctOrder = d.paraphraseWords.join(" ");
  const built = used.map((i) => bank[i]).join(" ");
  const ok = norm(built) === norm(correctOrder);

  return (
    <div className="rounded-lg glass border-white/[0.08] p-4 space-y-3">
      <p className="text-[11px] text-amber-300/80 italic">{es ? "Cuenta lo mismo con otras palabras" : "Say the same with other words"}</p>
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="font-serif text-base text-zinc-100 leading-relaxed">{d.sourceRu}</p>
          <p className="text-xs text-zinc-500 italic mt-0.5">{d.sourceEs}</p>
        </div>
        <PlayButton text={d.sourceRu} size="sm" variant="icon" labelEs="Escuchar" labelEn="Listen" autoPlay />
      </div>

      {/* zona de construcción */}
      <div className="min-h-[2.5rem] rounded-md border border-dashed border-white/[0.12] bg-white/[0.02] p-2 flex flex-wrap gap-1.5">
        {used.length === 0 && <span className="text-xs text-zinc-600 self-center">{es ? "Toca las palabras de abajo…" : "Tap words below…"}</span>}
        {used.map((bi, pos) => (
          <button key={pos} onClick={() => !checked && setUsed((u) => u.slice(0, pos))}
            className="px-2 py-1 rounded bg-amber-500/15 border border-amber-500/30 text-amber-100 text-sm font-serif">
            {bank[bi]}
          </button>
        ))}
      </div>

      {/* banco */}
      <div className="flex flex-wrap gap-1.5">
        {bank.map((w, i) => {
          const isUsed = used.includes(i);
          return (
            <button key={i} disabled={isUsed || checked} onClick={() => setUsed((u) => [...u, i])}
              className={cn("px-2 py-1 rounded border text-sm font-serif",
                isUsed ? "opacity-30 border-white/[0.06] text-zinc-600" : "border-white/[0.1] bg-white/[0.03] text-zinc-200 hover:bg-white/[0.06]")}>
              {w}
            </button>
          );
        })}
      </div>

      {!checked ? (
        <Button size="sm" disabled={used.length === 0} onClick={() => setChecked(true)} className="w-full bg-white/[0.06] hover:bg-white/[0.1] text-zinc-100">
          {es ? "Comprobar" : "Check"}
        </Button>
      ) : (
        <FeedbackBar correct={ok} explanation={(ok ? "" : (es ? "Correcto: " : "Correct: ")) + d.explanation} correctText={d.paraphraseWords.join(" ")} onDone={() => onDone(ok)} es={es} />
      )}
      {checked && !ok && (
        <Button size="sm" variant="ghost" onClick={() => { setUsed([]); setChecked(false); }} className="text-xs text-zinc-400">
          {es ? "Reintentar" : "Retry"}
        </Button>
      )}
    </div>
  );
}

// ---------- Escribir (entrada de texto) ----------
function WriteItem({ item, lang, onDone }: { item: WriteTask; lang: "es" | "en"; onDone: (c: boolean) => void }) {
  const es = lang === "es";
  const d = item;
  const [val, setVal] = useState("");
  const [checked, setChecked] = useState(false);
  const ok = d.accepted.some((a) => norm(val) === norm(a));

  return (
    <div className="rounded-lg glass border-white/[0.08] p-4 space-y-2.5">
      <p className="text-sm text-zinc-200">{d.promptEs}</p>
      <div className="flex items-center gap-2">
        <p className="font-serif text-base text-zinc-100">{d.sourceRu}</p>
        <PlayButton text={d.sourceRu} size="sm" variant="icon" labelEs="Escuchar" labelEn="Listen" autoPlay />
      </div>
      <p className="text-xs text-zinc-500 italic">{d.sourceEs}</p>
      <input
        value={val} onChange={(e) => setVal(e.target.value)} disabled={checked}
        placeholder={es ? "Escribe en ruso…" : "Type in Russian…"}
        aria-label={es ? "Escribe en ruso…" : "Type in Russian…"}
        className="w-full rounded-md bg-white/[0.04] border border-white/[0.1] px-3 py-2 font-serif text-lg text-zinc-100 outline-none focus:border-amber-500/40"
      />
      {!checked ? (
        <Button size="sm" disabled={!val.trim()} onClick={() => setChecked(true)} className="w-full bg-white/[0.06] hover:bg-white/[0.1] text-zinc-100">{es ? "Comprobar" : "Check"}</Button>
      ) : (
        <FeedbackBar correct={ok} explanation={(ok ? "" : (es ? "Respuesta: " : "Answer: ") + d.targetRu + ". ") + d.explanation} correctText={d.targetRu} onDone={() => onDone(ok)} es={es} />
      )}
      {checked && !ok && (
        <Button size="sm" variant="ghost" onClick={() => { setVal(""); setChecked(false); }} className="text-xs text-zinc-400">{es ? "Reintentar" : "Retry"}</Button>
      )}
    </div>
  );
}

// ---------- Describir (multi-paso) ----------
function DescribeItem({ item, lang, onDone }: { item: DescribeTask; lang: "es" | "en"; onDone: (c: boolean) => void }) {
  const es = lang === "es";
  const d = item;
  const [stepIdx, setStepIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [stepCorrect, setStepCorrect] = useState<boolean[]>([]);
  const step = d.steps[stepIdx];
  const stepAnswered = picked !== null;

  const next = () => {
    if (stepIdx + 1 < d.steps.length) { setStepIdx(stepIdx + 1); setPicked(null); }
    else { onDone(stepCorrect.every(Boolean) && stepCorrect.length === d.steps.length); }
  };

  return (
    <div className="rounded-lg glass border-white/[0.08] p-4 space-y-3">
      <div className="flex items-center gap-3">
        <div className="text-4xl">{d.sceneEmoji}</div>
        <div>
          <p className="font-serif text-base text-zinc-100">{d.sceneLabelRu}</p>
          <p className="text-xs text-zinc-500 italic">{d.sceneLabelEs}</p>
        </div>
      </div>
      <div className="flex gap-1">
        {d.steps.map((_, i) => (
          <span key={i} className={cn("h-1 flex-1 rounded", i < stepIdx ? "bg-emerald-500/50" : i === stepIdx ? "bg-amber-500/60" : "bg-white/[0.08]")} />
        ))}
      </div>
      <p className="text-sm text-zinc-200">{step.promptEs}</p>
      <div className="grid gap-1.5">
        {step.options.map((opt, oi) => {
          const isAns = oi === step.answer;
          return (
            <button key={oi} disabled={stepAnswered} onClick={() => { setPicked(oi); setStepCorrect((s) => [...s, isAns]); }}
              className={cn(
                "text-left rounded-md px-3 py-2 border text-sm font-serif",
                !stepAnswered && "border-white/[0.08] bg-white/[0.02] text-zinc-200 hover:bg-white/[0.04]",
                stepAnswered && isAns && "border-emerald-500/40 bg-emerald-500/10 text-emerald-200",
                stepAnswered && oi === picked && !isAns && "border-rose-500/40 bg-rose-500/10 text-rose-200",
                stepAnswered && oi !== picked && !isAns && "border-white/[0.06] text-zinc-500",
              )}>{opt}</button>
          );
        })}
      </div>
      {stepAnswered && (
        <>
          <p className="text-[11px] text-zinc-400">{step.explanation}</p>
          <Button size="sm" onClick={next} className="w-full bg-white/[0.06] hover:bg-white/[0.1] text-zinc-100">
            {stepIdx + 1 < d.steps.length ? (es ? "Siguiente paso" : "Next step") : (es ? "Finalizar" : "Finish")} <ArrowRight className="w-3.5 h-3.5 ml-1" />
          </Button>
        </>
      )}
      {stepIdx + 1 === d.steps.length && stepAnswered && (
        <div className="rounded-md bg-amber-500/[0.06] border border-amber-500/20 p-2">
          <p className="font-serif text-sm text-amber-100">{d.finalSentenceRu}</p>
          <p className="text-xs text-zinc-500 italic mt-0.5">{d.finalSentenceEs}</p>
        </div>
      )}
    </div>
  );
}
