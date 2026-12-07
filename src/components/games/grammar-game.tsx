"use client";

import { useMemo, useState, useEffect } from "react";
import {
  GraduationCap,
  Trophy,
  Sparkles,
  BookText,
  CheckCircle2,
  XCircle,
  ArrowRight,
  ArrowLeft,
  Award,
  ListTree,
  Quote,
  Type,
  PenLine,
  AlertCircle,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { CyrillicKeyboard } from "@/components/shared/cyrillic-keyboard";
import { useSrs } from "@/lib/store";
import { useLang, t } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import {
  EXAM_QUESTIONS,
  examQuestionsByTopic,
  type ExamQuestion,
  type ExamQuestionType,
} from "@/lib/exam-data";
import { GRAMMAR_SECTIONS } from "@/lib/russian-data";
import { pickGrammar } from "@/lib/i18n-data";
import { shuffle } from "@/components/games/_shared";

type Mode = "menu" | "playing" | "results";

interface ModeDef {
  id: string;
  titleEs: string;
  titleEn: string;
  descEs: string;
  descEn: string;
  icon: React.ElementType;
  accent: string;
  bar: string;
  pick: () => ExamQuestion[];
}

const MODES: ModeDef[] = [
  {
    id: "full-exam",
    titleEs: "Examen completo",
    titleEn: "Full exam",
    descEs: "20 preguntas mixtas de todos los temas, como en el TRKI real. Mezcla de tipos: opción múltiple, rellenar, transformar, corregir errores.",
    descEn: "20 mixed questions from all topics, like the real TRKI. Mix of types: multiple choice, fill, transform, error correction.",
    icon: Trophy,
    accent: "border-amber-500/30 bg-amber-500/[0.08] text-amber-300",
    bar: "from-amber-400 via-rose-500 to-violet-500",
    pick: () => shuffle(EXAM_QUESTIONS).slice(0, 20),
  },
  {
    id: "by-topic",
    titleEs: "Examen por tema",
    titleEn: "Exam by topic",
    descEs: "Elige un tema gramatical y responde 15 preguntas centradas en ese tema. Ideal para reforzar lo que más te cuesta.",
    descEn: "Pick a grammar topic and answer 15 focused questions. Ideal to reinforce what's hardest for you.",
    icon: ListTree,
    accent: "border-sky-500/30 bg-sky-500/[0.08] text-sky-300",
    bar: "from-sky-400 via-indigo-500 to-violet-500",
    pick: () => [],
  },
  {
    id: "formal-mode",
    titleEs: "Modo oraciones formales",
    titleEn: "Formal sentences mode",
    descEs: "Solo preguntas de transformación y oraciones formales: aprende a hablar de modo culto y educado, no vulgar ni informal.",
    descEn: "Only transformation and formal-sentence questions: learn to speak formally and politely, not vulgarly or informally.",
    icon: PenLine,
    accent: "border-fuchsia-500/30 bg-fuchsia-500/[0.08] text-fuchsia-300",
    bar: "from-fuchsia-400 via-pink-500 to-rose-500",
    pick: () => {
      const pool = EXAM_QUESTIONS.filter(
        (q) => q.type === "formal-sentence" || q.type === "transform"
      );
      return shuffle(pool).slice(0, 15);
    },
  },
  {
    id: "b2-level",
    titleEs: "Nivel B2 — dificultad alta",
    titleEn: "B2 level — high difficulty",
    descEs: "15 preguntas de nivel B2 (TRKI-II) para los que ya dominan B1. Participios, gerundios, condicionales y oraciones complejas.",
    descEn: "15 B2-level (TRKI-II) questions for those who already master B1. Participles, gerunds, conditionals, complex sentences.",
    icon: Award,
    accent: "border-violet-500/30 bg-violet-500/[0.08] text-violet-300",
    bar: "from-violet-400 via-purple-500 to-fuchsia-500",
    pick: () => {
      const pool = EXAM_QUESTIONS.filter((q) => q.level === "B2");
      return shuffle(pool).slice(0, 15);
    },
  },
];

function normalize(s: string): string {
  return s
    .trim()
    .toLowerCase()
    .replace(/[.,!?;:"«»]/g, "")
    .replace(/\s+/g, " ");
}

function typeIcon(type: ExamQuestionType) {
  switch (type) {
    case "multiple-choice":
      return { icon: ListTree, labelEs: "Opción múltiple", labelEn: "Multiple choice" };
    case "fill-blank":
      return { icon: Type, labelEs: "Rellenar", labelEn: "Fill the blank" };
    case "transform":
      return { icon: ArrowRight, labelEs: "Transformar", labelEn: "Transform" };
    case "error-correction":
      return { icon: AlertCircle, labelEs: "Corregir error", labelEn: "Correct error" };
    case "formal-sentence":
      return { icon: PenLine, labelEs: "Oración formal", labelEn: "Formal sentence" };
  }
}

export function GrammarGame() {
  const { lang } = useLang();
  const { recordGame, recordMistake, showTranslations, grammarGameProgress, saveGrammarGameProgress, clearGrammarGameProgress } = useSrs();

  // Restore persisted session on mount (if any)
  // We store the question IDs (not the full objects) so we can re-fetch them.
  const restored = grammarGameProgress;
  const restoredQuestions = restored && restored.questionIds.length > 0
    ? restored.questionIds
        .map((id) => EXAM_QUESTIONS.find((q) => q.id === id))
        .filter(Boolean) as ExamQuestion[]
    : [];

  const [mode, setMode] = useState<Mode>(restored?.phase === "playing" || restored?.phase === "results" ? restored.phase : "menu");
  const [modeId, setModeId] = useState<string | null>(restored?.modeId ?? null);
  const [topicFilter, setTopicFilter] = useState<string | null>(restored?.topicFilter ?? null);
  const [questions, setQuestions] = useState<ExamQuestion[]>(restoredQuestions);
  const [currentIdx, setCurrentIdx] = useState(restored?.currentIdx ?? 0);
  const [score, setScore] = useState(restored?.score ?? 0);
  const [userInput, setUserInput] = useState("");
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<"correct" | "incorrect" | null>(null);
  const [keyboardOpen, setKeyboardOpen] = useState(false);
  const [showHint, setShowHint] = useState(false);

  // Persist progress to store on every state change so the user can navigate
  // away and come back without losing their place.
  useEffect(() => {
    // Only save when in playing or results phase (not menu)
    if (mode === "playing" || mode === "results") {
      saveGrammarGameProgress({
        modeId,
        topicFilter,
        questionIds: questions.map((q) => q.id),
        currentIdx,
        score,
        phase: mode,
      });
    }
  }, [mode, modeId, topicFilter, questions, currentIdx, score, saveGrammarGameProgress]);

  // Pick questions when starting
  const startGame = (m: ModeDef, topicId?: string) => {
    let qs: ExamQuestion[];
    if (m.id === "by-topic" && topicId) {
      qs = shuffle(examQuestionsByTopic(topicId)).slice(0, 15);
    } else {
      qs = m.pick();
    }
    setQuestions(qs);
    setModeId(m.id);
    setTopicFilter(topicId ?? null);
    setCurrentIdx(0);
    setScore(0);
    setUserInput("");
    setSelectedOption(null);
    setFeedback(null);
    setKeyboardOpen(false);
    setShowHint(false);
    setMode("playing");
    if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const backToMenu = () => {
    // Clear persisted session — going back to menu means starting fresh next time
    clearGrammarGameProgress();
    setMode("menu");
    setQuestions([]);
    setUserInput("");
    setSelectedOption(null);
    setFeedback(null);
    setKeyboardOpen(false);
    setShowHint(false);
    if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const current = questions[currentIdx];
  // Mezclar las opciones de opción múltiple por pregunta: la posición
  // correcta nunca es fija (antes siempre era options[0]).
  const shuffledOptions = useMemo(
    () => (current?.options ? shuffle(current.options) : []),
    [current]
  );

  const checkAnswer = () => {
    if (!current || feedback) return;
    const userAns =
      current.type === "multiple-choice"
        ? selectedOption ?? ""
        : userInput;
    if (!userAns.trim()) return;
    const correct = normalize(userAns) === normalize(current.answer);
    setFeedback(correct ? "correct" : "incorrect");
    if (correct) {
      setScore((s) => s + 1);
    } else {
      // Record mistake for active recall in mistakes view
      recordMistake({
        gameId: "grammar-exam",
        questionRu: current.prompt + (current.sentence ? ` ${current.sentence}` : ""),
        questionLang: lang === "es" ? current.promptEs : current.promptEn,
        userAnswer: userAns,
        correctAnswer: current.answer,
        explanation: lang === "es" ? current.explanation : current.explanationEn,
        caseId: current.topicId,
      });
    }
  };

  const nextQuestion = () => {
    if (currentIdx + 1 >= questions.length) {
      // Game over
      recordGame("grammar-exam", score);
      setMode("results");
      if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      setCurrentIdx((i) => i + 1);
      setUserInput("");
      setSelectedOption(null);
      setFeedback(null);
      setShowHint(false);
      setKeyboardOpen(false);
    }
  };

  // ---------- MENU ----------
  if (mode === "menu") {
    return (
      <div className="space-y-6 animate-fade-in">
        <Card className="overflow-hidden glass-elevated border-white/[0.08] glow-soft">
          <div className="h-1.5 bg-gradient-to-r from-amber-400 via-fuchsia-500 to-violet-500" />
          <CardHeader>
            <div className="flex items-start gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-amber-500/30 bg-amber-500/15 text-amber-300">
                <GraduationCap className="h-6 w-6" />
              </div>
              <div className="min-w-0">
                <Badge variant="outline" className="border-amber-500/30 bg-amber-500/15 text-amber-300 mb-2 w-fit">
                  {lang === "es" ? "Modo examen · TRKI / B1-B2" : "Exam mode · TRKI / B1-B2"}
                </Badge>
                <CardTitle className="font-serif text-2xl md:text-3xl text-gradient-light">
                  {lang === "es" ? "Examen de gramática rusa" : "Russian grammar exam"}
                </CardTitle>
                <CardDescription className="text-base mt-1.5">
                  {lang === "es"
                    ? `Pon a prueba tu dominio con ${EXAM_QUESTIONS.length} preguntas tipo examen TRKI basadas en «Дорога в Россию 1 y 2». Cuatro modos: examen completo, por tema, oraciones formales y nivel B2.`
                    : `Test your mastery with ${EXAM_QUESTIONS.length} TRKI-style exam questions based on «Дорога в Россию 1 and 2». Four modes: full exam, by topic, formal sentences and B2 level.`}
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {MODES.map((m) => {
                const Icon = m.icon;
                if (m.id === "by-topic") {
                  // Render with embedded topic selector
                  return (
                    <div
                      key={m.id}
                      className={cn(
                        "rounded-xl glass border p-5 flex flex-col gap-3 lift-on-hover",
                        m.accent
                      )}
                    >
                      <div className="flex items-start gap-3">
                        <div className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border", m.accent)}>
                          <Icon className="h-5 w-5" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <h3 className="font-serif text-base font-semibold text-zinc-100 leading-tight">
                            {lang === "es" ? m.titleEs : m.titleEn}
                          </h3>
                          <p className={cn("text-xs mt-1 leading-relaxed text-zinc-400")}>
                            {lang === "es" ? m.descEs : m.descEn}
                          </p>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-1.5 max-h-32 overflow-y-auto custom-scroll">
                        {GRAMMAR_SECTIONS.map((s) => {
                          const loc = pickGrammar(s, lang);
                          const cnt = examQuestionsByTopic(s.id).length;
                          return (
                            <button
                              key={s.id}
                              onClick={() => startGame(m, s.id)}
                              className="text-[10px] px-2 py-1 rounded-md bg-white/[0.04] border border-white/[0.08] hover:bg-amber-500/15 hover:border-amber-500/30 hover:text-amber-300 text-zinc-300 transition-colors"
                              title={loc.title}
                            >
                              {loc.title.split(" ").slice(0, 3).join(" ")}{" "}
                              <span className="opacity-60">({cnt})</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                }
                return (
                  <button
                    key={m.id}
                    onClick={() => startGame(m)}
                    className={cn(
                      "group relative text-left rounded-xl glass border p-5 transition-all lift-on-hover",
                      "hover:glow-soft hover:-translate-y-0.5",
                      m.accent
                    )}
                  >
                    <div className="flex items-start gap-3 mb-2">
                      <div className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border", m.accent)}>
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h3 className="font-serif text-base font-semibold text-zinc-100 leading-tight">
                          {lang === "es" ? m.titleEs : m.titleEn}
                        </h3>
                      </div>
                    </div>
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      {lang === "es" ? m.descEs : m.descEn}
                    </p>
                    <div className={cn("mt-3 inline-flex items-center gap-1 text-xs font-medium opacity-70 group-hover:opacity-100 transition-opacity text-amber-300")}>
                      {lang === "es" ? "Empezar" : "Start"}
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </div>
                  </button>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Stats summary */}
        <Card className="glass border-white/[0.08]">
          <CardContent className="pt-5">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
              <div>
                <div className="text-2xl font-bold text-amber-300 font-serif">{EXAM_QUESTIONS.length}</div>
                <div className="text-[10px] tracking-label text-zinc-500 uppercase mt-1">
                  {lang === "es" ? "Preguntas" : "Questions"}
                </div>
              </div>
              <div>
                <div className="text-2xl font-bold text-emerald-300 font-serif">20</div>
                <div className="text-[10px] tracking-label text-zinc-500 uppercase mt-1">
                  {lang === "es" ? "Temas" : "Topics"}
                </div>
              </div>
              <div>
                <div className="text-2xl font-bold text-sky-300 font-serif">5</div>
                <div className="text-[10px] tracking-label text-zinc-500 uppercase mt-1">
                  {lang === "es" ? "Tipos" : "Types"}
                </div>
              </div>
              <div>
                <div className="text-2xl font-bold text-fuchsia-300 font-serif">3</div>
                <div className="text-[10px] tracking-label text-zinc-500 uppercase mt-1">
                  {lang === "es" ? "Niveles" : "Levels"}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // ---------- RESULTS ----------
  if (mode === "results") {
    const pct = questions.length > 0 ? Math.round((score / questions.length) * 100) : 0;
    const message =
      pct >= 80 ? t("excellent", lang) : pct >= 60 ? t("wellDone", lang) : pct >= 40 ? t("keepPracticing", lang) : t("review", lang);
    const messageDesc =
      pct >= 80 ? t("excellentDesc", lang)
      : pct >= 60 ? t("wellDoneDesc", lang)
      : pct >= 40 ? t("keepPracticingDesc", lang)
      : t("reviewDesc", lang);

    const trkiLevel =
      pct >= 90 ? (lang === "es" ? "Nivel B2+ — listo para el examen" : "B2+ level — ready for the exam")
      : pct >= 75 ? (lang === "es" ? "Nivel B1 sólido" : "Solid B1 level")
      : pct >= 50 ? (lang === "es" ? "Nivel A2-B1 — sigue practicando" : "A2-B1 level — keep practicing")
      : (lang === "es" ? "Nivel A2 — refuerza la base" : "A2 level — strengthen the basics");

    return (
      <Card className="text-center py-10 glass-elevated border-white/[0.08] glow-soft-lg animate-scale-in overflow-hidden relative">
        <div className="absolute inset-0 mesh-amber opacity-30 pointer-events-none" />
        <CardContent className="pt-6 space-y-4 relative">
          <div
            className={cn(
              "inline-flex h-20 w-20 items-center justify-center rounded-full mx-auto border backdrop-blur-sm animate-pulse-glow",
              pct >= 60 ? "bg-emerald-500/15 text-emerald-400 border-emerald-500/30"
              : "bg-amber-500/15 text-amber-400 border-amber-500/30"
            )}
          >
            {pct >= 60 ? <CheckCircle2 className="h-10 w-10" /> : <Trophy className="h-10 w-10" />}
          </div>
          <div>
            <h3 className="font-serif text-3xl font-bold mb-1 text-gradient-light">{message}</h3>
            <p className="text-zinc-400">{messageDesc}</p>
          </div>
          <div className="text-5xl font-bold text-gradient-amber">
            {score} <span className="text-zinc-600">/</span> {questions.length}
          </div>
          <div className="text-sm text-zinc-500">({pct}% {lang === "es" ? "de aciertos" : "correct"})</div>
          <div className="inline-flex items-center gap-2 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 px-4 py-1.5 text-sm font-medium">
            <Award className="h-4 w-4" />
            {trkiLevel}
          </div>
          <div className="pt-2 flex flex-wrap gap-2 justify-center">
            <Button onClick={backToMenu} className="btn-amber border-transparent hover:btn-amber">
              <GraduationCap className="h-4 w-4 mr-1" />
              {lang === "es" ? "Elegir otro modo" : "Pick another mode"}
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  // ---------- PLAYING ----------
  if (!current) return null;
  const ti = typeIcon(current.type);
  const TypeIcon = ti.icon;
  const totalQs = questions.length;
  const progressVal = (currentIdx / totalQs) * 100;
  const needsInput = current.type !== "multiple-choice";

  return (
    <div className="space-y-4 animate-fade-in">
      {/* Header */}
      <div className="flex items-start justify-between gap-3 flex-wrap">
        <div>
          <h2 className="font-serif text-2xl md:text-3xl font-bold flex items-center gap-2 text-gradient-light">
            <GraduationCap className="h-6 w-6 text-amber-400" />
            {lang === "es" ? "Examen de gramática" : "Grammar exam"}
          </h2>
          <p className="text-sm text-zinc-400 mt-0.5">
            {MODES.find((m) => m.id === modeId)?.[lang === "es" ? "titleEs" : "titleEn"]}
            {topicFilter && (
              <> · {pickGrammar(GRAMMAR_SECTIONS.find((s) => s.id === topicFilter)!, lang).title}</>
            )}
          </p>
        </div>
        <Button variant="outline" size="sm" onClick={backToMenu} className="bg-white/[0.04] border-white/10 text-zinc-200 hover:bg-white/[0.08] hover:text-amber-300 hover:border-amber-500/30">
          <ArrowLeft className="h-3.5 w-3.5 mr-1" /> {lang === "es" ? "Menú" : "Menu"}
        </Button>
      </div>

      {/* Progress */}
      <div className="flex items-center justify-between text-xs text-zinc-500">
        <span>
          {t("questionOf", lang)}{" "}
          <span className="font-semibold text-zinc-300">{currentIdx + 1}</span>{" "}
          {t("of2", lang)} {totalQs}
          <span className="ml-2 px-1.5 py-0.5 rounded bg-white/[0.05] border border-white/[0.06]">
            {current.level}
          </span>
        </span>
        <span className="flex items-center gap-1.5">
          <Trophy className="h-3 w-3 text-amber-400" />
          {t("hits", lang)}: <span className="font-semibold text-amber-300">{score}</span>
        </span>
      </div>
      <Progress value={progressVal} className="h-1.5 progress-premium bg-white/[0.06]" />

      {/* Question card */}
      <Card className="glass-elevated border-white/[0.08] glow-soft overflow-hidden">
        <div className="h-1 bg-gradient-to-r from-amber-400 via-fuchsia-500 to-violet-500" />
        <CardContent className="pt-5 space-y-4">
          {/* Question meta */}
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="outline" className={cn("border border-amber-500/30 bg-amber-500/10 text-amber-300")}>
              <TypeIcon className="h-3 w-3 mr-1" />
              {lang === "es" ? ti.labelEs : ti.labelEn}
            </Badge>
            <Badge variant="outline" className="border-sky-500/30 bg-sky-500/10 text-sky-300">
              {current.topicId}
            </Badge>
            {current.register === "formal" && (
              <Badge variant="outline" className="border-fuchsia-500/30 bg-fuchsia-500/10 text-fuchsia-300">
                <Sparkles className="h-3 w-3 mr-1" />
                {lang === "es" ? "Registro formal" : "Formal register"}
              </Badge>
            )}
          </div>

          {/* Prompt */}
          <div>
            <div className="font-serif text-lg text-zinc-100 leading-relaxed">
              {current.prompt}
            </div>
            {showTranslations && (
              <div className="text-sm text-zinc-500 italic mt-1">
                {lang === "es" ? current.promptEs : current.promptEn}
              </div>
            )}
          </div>

          {/* Source sentence */}
          {current.sentence && (
            <div className="rounded-lg glass-strong border-l-2 border-amber-500/50 p-3">
              <div className="font-serif text-base text-zinc-100 leading-snug">
                {/* Render sentence with ___ highlighted, and *...* as marked error */}
                {renderSentence(current.sentence)}
              </div>
              {showTranslations && (
                <div className="text-sm text-zinc-400 italic mt-1">
                  {lang === "es" ? current.sentenceEs : current.sentenceEn}
                </div>
              )}
            </div>
          )}

          {/* Multiple choice options */}
          {current.type === "multiple-choice" && current.options && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2">
              {shuffledOptions.map((opt, i) => {
                const isSel = selectedOption === opt;
                const isCorrect = feedback && normalize(opt) === normalize(current.answer);
                const isWrong = feedback && isSel && !isCorrect;
                return (
                  <button
                    key={i}
                    disabled={!!feedback}
                    onClick={() => setSelectedOption(opt)}
                    className={cn(
                      "flex items-center gap-2 rounded-lg glass border px-3 py-2.5 text-left transition-all",
                      "disabled:cursor-default",
                      isCorrect
                        ? "border-emerald-500/50 bg-emerald-500/15 text-emerald-100"
                        : isWrong
                        ? "border-rose-500/50 bg-rose-500/15 text-rose-100"
                        : isSel
                        ? "border-amber-500/40 bg-amber-500/15 text-amber-100"
                        : "border-white/[0.08] hover:border-amber-500/30 hover:bg-white/[0.06] text-zinc-100"
                    )}
                  >
                    <span className={cn(
                      "flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-xs font-bold border",
                      isCorrect ? "bg-emerald-500/30 border-emerald-500/40 text-emerald-200"
                      : isWrong ? "bg-rose-500/30 border-rose-500/40 text-rose-200"
                      : isSel ? "bg-amber-500/30 border-amber-500/40 text-amber-200"
                      : "bg-white/[0.05] border-white/[0.08] text-zinc-400"
                    )}>
                      {String.fromCharCode(65 + i)}
                    </span>
                    <span className="font-serif text-base flex-1">{opt}</span>
                    {isCorrect && <CheckCircle2 className="h-4 w-4 text-emerald-400" />}
                    {isWrong && <XCircle className="h-4 w-4 text-rose-400" />}
                  </button>
                );
              })}
            </div>
          )}

          {/* Input for fill/transform/error/formal */}
          {needsInput && (
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={userInput}
                  onChange={(e) => setUserInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !feedback) checkAnswer();
                    if (e.key === "Enter" && feedback) nextQuestion();
                  }}
                  disabled={!!feedback}
                  placeholder={lang === "es" ? "Escribe tu respuesta en ruso…" : "Type your answer in Russian…"}
                  className="flex-1 rounded-lg glass border-white/[0.08] px-3 py-2.5 font-serif text-base text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-amber-500/40 focus:ring-2 focus:ring-amber-500/15 disabled:opacity-70"
                  autoFocus
                />
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setKeyboardOpen((v) => !v)}
                  disabled={!!feedback}
                  className="bg-white/[0.04] border-white/10 text-zinc-200 hover:bg-white/[0.08] hover:text-amber-300 hover:border-amber-500/30"
                >
                  <BookText className="h-4 w-4" />
                </Button>
              </div>
              {keyboardOpen && !feedback && (
                <CyrillicKeyboard
                  onInput={(ch) => setUserInput((v) => v + ch)}
                  onBackspace={() => setUserInput((v) => v.slice(0, -1))}
                  onEnter={() => checkAnswer()}
                  onClose={() => setKeyboardOpen(false)}
                />
              )}
            </div>
          )}

          {/* Hint (only for input questions, before answering) */}
          {needsInput && !feedback && (
            <div className="flex justify-between items-center">
              <button
                onClick={() => setShowHint((v) => !v)}
                className="tap-area text-xs text-zinc-500 hover:text-amber-300 transition-colors"
              >
                {showHint
                  ? (lang === "es" ? "Ocultar pista" : "Hide hint")
                  : (lang === "es" ? "Ver pista" : "Show hint")}
              </button>
              {showHint && (
                <span className="text-xs text-zinc-500 italic">
                  {lang === "es"
                    ? `Empieza con: «${current.answer.slice(0, 3)}…»`
                    : `Starts with: «${current.answer.slice(0, 3)}…»`}
                </span>
              )}
            </div>
          )}

          {/* Feedback */}
          {feedback && (
            <div
              className={cn(
                "rounded-lg p-4 border backdrop-blur-sm animate-scale-in",
                feedback === "correct"
                  ? "bg-emerald-500/10 border-emerald-500/30 glow-success"
                  : "bg-rose-500/10 border-rose-500/30 glow-error"
              )}
            >
              <div className="flex items-start gap-3">
                {feedback === "correct" ? (
                  <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-500/20 text-emerald-400 shrink-0 mt-0.5">
                    <CheckCircle2 className="h-5 w-5" />
                  </div>
                ) : (
                  <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-rose-500/20 text-rose-400 shrink-0 mt-0.5">
                    <XCircle className="h-5 w-5" />
                  </div>
                )}
                <div className="flex-1 text-sm">
                  {feedback === "incorrect" && (
                    <div className="font-medium text-zinc-100 mb-1">
                      {t("correct2", lang)}:{" "}
                      <span className="font-serif text-base text-amber-300">
                        {current.answer}
                      </span>
                    </div>
                  )}
                  {showTranslations && (
                    <div className="text-zinc-300 leading-relaxed">
                      <span className="text-zinc-500 text-xs uppercase tracking-label">
                        {lang === "es" ? "Explicación" : "Explanation"}:{" "}
                      </span>
                      {lang === "es" ? current.explanation : current.explanationEn}
                    </div>
                  )}
                  {!showTranslations && (
                    <div className="text-zinc-500 italic text-xs">
                      {lang === "es"
                        ? "Activa los subtítulos para ver la explicación"
                        : "Enable subtitles to see the explanation"}
                    </div>
                  )}
                  {showTranslations && (
                    <div className="mt-1.5 text-zinc-500 text-xs">
                      <span className="italic">
                        {lang === "es" ? current.answerEs : current.answerEn}
                      </span>
                    </div>
                  )}
                </div>
              </div>
              <div className="mt-3 flex justify-end">
                <Button size="sm" onClick={nextQuestion} className="btn-amber border-transparent hover:btn-amber">
                  {currentIdx + 1 >= questions.length
                    ? (lang === "es" ? "Ver resultados" : "See results")
                    : t("continue", lang)}
                  <ArrowRight className="h-3.5 w-3.5 ml-1" />
                </Button>
              </div>
            </div>
          )}

          {/* Check button (if not answered yet) */}
          {!feedback && (
            <div className="flex justify-end">
              <Button
                onClick={checkAnswer}
                disabled={
                  current.type === "multiple-choice"
                    ? !selectedOption
                    : !userInput.trim()
                }
                className="btn-amber border-transparent hover:btn-amber disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {t("check", lang)} <ArrowRight className="h-3.5 w-3.5 ml-1" />
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

// Render the sentence: highlight ___ and mark *wrong word*
function renderSentence(sentence: string) {
  // Split by *...* (error marker) and by ___ (blank marker)
  const parts: React.ReactNode[] = [];
  let remaining = sentence;
  let key = 0;
  const re = /\*([^*]+)\*|___/g;
  let lastIdx = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(remaining)) !== null) {
    if (m.index > lastIdx) {
      parts.push(<span key={key++}>{remaining.slice(lastIdx, m.index)}</span>);
    }
    if (m[0] === "___") {
      parts.push(
        <span
          key={key++}
          className="inline-block min-w-[3rem] mx-1 border-b-2 border-amber-500/60 text-amber-400 text-center align-middle"
        >
          ___
        </span>
      );
    } else {
      // Marked error word
      parts.push(
        <span
          key={key++}
          className="bg-rose-500/20 text-rose-300 rounded px-1 font-medium border-b-2 border-rose-500/50"
        >
          {m[1]}
        </span>
      );
    }
    lastIdx = re.lastIndex;
  }
  if (lastIdx < remaining.length) {
    parts.push(<span key={key++}>{remaining.slice(lastIdx)}</span>);
  }
  return <>{parts}</>;
}
