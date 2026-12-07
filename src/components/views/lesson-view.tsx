"use client";

import { useMemo, useState, useEffect } from "react";
import {
  BookOpen,
  Layers,
  Gamepad2,
  BookText,
  ListTree,
  Trophy,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Circle,
  Lock,
  PlayCircle,
  Sparkles,
  GraduationCap,
  Target,
  RotateCcw,
  AlertCircle,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { findLesson, nextLessonId, type Lesson } from "@/lib/curriculum-data";
import { EXAM_QUESTIONS, examQuestionsByTopic, type ExamQuestion } from "@/lib/exam-data";
import { useSrs } from "@/lib/store";
import { useLang, t } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { shuffle } from "@/components/games/_shared";

// Activity definitions
const ACTIVITIES = [
  { id: "theory", labelEs: "Teoría", labelEn: "Theory", icon: BookOpen },
  { id: "vocab", labelEs: "Vocabulario", labelEn: "Vocabulary", icon: Layers },
  { id: "game", labelEs: "Minijuego", labelEn: "Mini-game", icon: Gamepad2 },
  { id: "reading", labelEs: "Lectura", labelEn: "Reading", icon: BookText },
  { id: "exercises", labelEs: "Ejercicios", labelEn: "Exercises", icon: ListTree },
  { id: "exam", labelEs: "Mini-examen", labelEn: "Mini-exam", icon: Target },
] as const;

interface Props {
  lessonId: string;
  onExit: () => void;
  onNavigate: (view: string, payload?: any) => void;
  onNextLesson: (lessonId: string) => void;
}

export function LessonView({ lessonId, onExit, onNavigate, onNextLesson }: Props) {
  const { lang } = useLang();
  const { lessonProgress, completeLessonActivity, setLessonExamScore } = useSrs();
  const [examMode, setExamMode] = useState(false);

  const lesson = useMemo(() => findLesson(lessonId), [lessonId]);
  const progress = lessonProgress[lessonId];
  const completedActivities = progress?.completedActivities ?? [];

  // Mini-exam questions: 10 questions filtered by lesson's topicIds + level
  const examQuestions = useMemo<ExamQuestion[]>(() => {
    if (!lesson) return [];
    // Pull from all topicIds of this lesson, filter by level (allow same or one below)
    const pool = lesson.examTopicIds.flatMap((tid) => examQuestionsByTopic(tid));
    const filtered = pool.filter((q) => q.level === lesson.level || q.level === "A2" || q.level === lesson.level);
    // Dedupe by id
    const seen = new Set<string>();
    const unique = filtered.filter((q) => {
      if (seen.has(q.id)) return false;
      seen.add(q.id);
      return true;
    });
    return shuffle(unique).slice(0, 10);
  }, [lesson]);

  if (!lesson) {
    return (
      <Card className="text-center py-10 glass-elevated border-white/[0.08]">
        <CardContent className="pt-6 space-y-3">
          <p className="text-zinc-400">{lang === "es" ? "Lección no encontrada." : "Lesson not found."}</p>
          <Button onClick={onExit} variant="outline">{lang === "es" ? "Volver" : "Back"}</Button>
        </CardContent>
      </Card>
    );
  }

  const allPreExamDone = ["theory", "vocab", "game", "reading", "exercises"].every((a) =>
    completedActivities.includes(a)
  );
  const examUnlocked = allPreExamDone;
  const lessonPassed = progress?.passed;

  const launchActivity = (activityId: string) => {
    if (!lesson) return;
    // IMPORTANT: Do NOT mark the activity as complete here.
    // The user explicitly decides when to mark an activity as done
    // via the "Marcar como completado" button. This prevents the bug
    // where launching an activity (and then leaving mid-way) marked
    // it as completed when it wasn't.
    //
    // The mini-exam ("exam" activity) is the only exception: it's
    // marked complete via setLessonExamScore when the user passes
    // the exam with >=80%.

    // Navigate to appropriate view (no marking)
    switch (activityId) {
      case "theory": {
        const ref = lesson.theoryRef;
        if (ref.kind === "case") {
          onNavigate("theory", { caseId: ref.caseId });
        } else if (ref.kind === "grammar") {
          onNavigate("grammar", { sectionId: ref.sectionId });
        } else if (ref.kind === "aspects") {
          onNavigate("aspects");
        } else if (ref.kind === "memory-stage") {
          onNavigate("memory-game", { stageId: ref.stageId });
        } else if (ref.kind === "exam-simulation") {
          // No theory to study for exam simulation — just stay on lesson view
        }
        break;
      }
      case "vocab":
        onNavigate("flashcards", { category: lesson.vocabCategory });
        break;
      case "game":
        onNavigate(`game-${lesson.gameType}`, { caseId: lesson.gameFilter?.caseId });
        break;
      case "reading":
        if (lesson.readingTextId) {
          onNavigate("reading", { textId: lesson.readingTextId });
        } else {
          onNavigate("reading");
        }
        break;
      case "exercises":
        onNavigate("exercises", { case: lesson.redKalinkaCase, level: lesson.level });
        break;
      case "exam":
        if (examUnlocked) setExamMode(true);
        break;
    }
  };

  // Explicit "mark as done" — called when the user clicks the
  // "Marcar como completado" button on an activity card.
  // This is the ONLY way pre-exam activities get marked complete
  // (the exam itself is marked complete via setLessonExamScore on pass).
  const markActivityDone = (activityId: string) => {
    if (!lesson) return;
    completeLessonActivity(lesson.id, activityId);
  };

  // ---------- EXAM MODE: render the mini-exam ----------
  if (examMode) {
    return (
      <MiniExam
        lesson={lesson}
        questions={examQuestions}
        lang={lang}
        onExit={() => setExamMode(false)}
        onComplete={(scorePct) => {
          setLessonExamScore(lesson.id, scorePct, lesson.passThreshold);
          if (scorePct >= lesson.passThreshold) {
            // Auto-exit exam mode after showing results
          }
        }}
      />
    );
  }

  const progressPct = (completedActivities.length / 6) * 100;
  const nextId = nextLessonId(lesson.id);

  return (
    <div className="space-y-4 animate-fade-in">
      {/* Header */}
      <div className="flex items-start justify-between gap-3 flex-wrap">
        <div className="min-w-0 flex-1">
          <Badge variant="outline" className="border-amber-500/30 bg-amber-500/15 text-amber-300 mb-2 w-fit">
            {lesson.moduleId.toUpperCase()} · {lang === "es" ? "Lección" : "Lesson"} {lesson.order} · {lesson.level}
          </Badge>
          <h2 className="font-serif text-2xl md:text-3xl font-bold flex items-center gap-2 text-gradient-light">
            <GraduationCap className="h-6 w-6 text-amber-400" />
            {lang === "es" ? lesson.titleEs : lesson.titleEn}
          </h2>
          <p className="text-sm text-zinc-400 mt-0.5 font-serif italic">{lesson.titleRu}</p>
        </div>
        <Button variant="outline" size="sm" onClick={onExit} className="bg-white/[0.04] border-white/10 text-zinc-200 hover:bg-white/[0.08] hover:text-amber-300 hover:border-amber-500/30">
          <ArrowLeft className="h-3.5 w-3.5 mr-1" /> {lang === "es" ? "Ruta" : "Path"}
        </Button>
      </div>

      {/* Progress bar */}
      <div className="space-y-1">
        <div className="flex items-center justify-between text-xs text-zinc-500">
          <span>
            {completedActivities.length} / 6 {lang === "es" ? "actividades completadas" : "activities completed"}
          </span>
          {lessonPassed && (
            <span className="text-emerald-300 inline-flex items-center gap-1">
              <CheckCircle2 className="h-3 w-3" />
              {lang === "es" ? "Lección superada" : "Lesson passed"}
              {progress?.examScore !== undefined && ` · ${progress.examScore}%`}
            </span>
          )}
        </div>
        <Progress value={progressPct} className="h-2 bg-white/[0.06]" />
      </div>

      {/* Lesson passed banner */}
      {lessonPassed && (
        <Card className="glass-elevated border-emerald-500/30 bg-emerald-500/[0.06]">
          <CardContent className="pt-5 flex items-center gap-3">
            <CheckCircle2 className="h-8 w-8 text-emerald-400 shrink-0" />
            <div className="flex-1">
              <h3 className="font-serif text-lg font-semibold text-emerald-200">
                {lang === "es" ? "¡Lección completada!" : "Lesson complete!"}
              </h3>
              <p className="text-sm text-zinc-400">
                {lang === "es"
                  ? `Has superado el mini-examen con ${progress?.examScore}% (mínimo 80%).`
                  : `You passed the mini-exam with ${progress?.examScore}% (minimum 80%).`}
              </p>
            </div>
            {nextId && (
              <Button
                onClick={() => onNextLesson(nextId)}
                className="btn-amber border-transparent hover:btn-amber"
              >
                {lang === "es" ? "Siguiente lección" : "Next lesson"}
                <ArrowRight className="h-4 w-4 ml-1" />
              </Button>
            )}
          </CardContent>
        </Card>
      )}

      {/* Activity cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {ACTIVITIES.map((activity, idx) => {
          const isDone = completedActivities.includes(activity.id);
          const isExam = activity.id === "exam";
          const isLocked = isExam && !examUnlocked;
          const Icon = activity.icon;
          return (
            <Card
              key={activity.id}
              className={cn(
                "glass border transition-all",
                isDone
                  ? "border-emerald-500/30 bg-emerald-500/[0.04]"
                  : isLocked
                  ? "border-white/[0.06] opacity-60"
                  : "border-white/[0.08] hover:border-amber-500/30"
              )}
            >
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  {/* Status icon */}
                  <div className="shrink-0">
                    {isDone ? (
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                        <CheckCircle2 className="h-5 w-5" />
                      </div>
                    ) : isLocked ? (
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/[0.04] text-zinc-600 border border-white/[0.06]">
                        <Lock className="h-5 w-5" />
                      </div>
                    ) : (
                      <div className={cn(
                        "flex h-10 w-10 items-center justify-center rounded-lg border",
                        isExam
                          ? "bg-rose-500/15 text-rose-300 border-rose-500/30"
                          : "bg-amber-500/15 text-amber-300 border-amber-500/30"
                      )}>
                        <Icon className="h-5 w-5" />
                      </div>
                    )}
                  </div>

                  {/* Activity info */}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[10px] font-bold uppercase tracking-label text-zinc-500">
                        {idx + 1} / 6
                      </span>
                      {isExam && (
                        <Badge variant="outline" className="text-[9px] px-1.5 py-0 bg-rose-500/10 border-rose-500/30 text-rose-300">
                          {lang === "es" ? "≥80% para aprobar" : "≥80% to pass"}
                        </Badge>
                      )}
                    </div>
                    <h4 className="font-serif text-sm font-semibold text-zinc-100">
                      {lang === "es" ? activity.labelEs : activity.labelEn}
                    </h4>
                    <p className="text-[11px] text-zinc-500 mt-0.5">
                      {getActivityDescription(activity.id, lesson, lang)}
                    </p>
                  </div>

                  {/* Action buttons: separate "Empezar" (launch) from "Marcar como completado" (mark done) */}
                  <div className="shrink-0 flex flex-col items-end gap-1">
                    {isDone ? (
                      <span className="text-[10px] text-emerald-400 inline-flex items-center gap-1">
                        <CheckCircle2 className="h-3 w-3" />
                        {lang === "es" ? "Hecho" : "Done"}
                      </span>
                    ) : isLocked ? (
                      <span className="text-[10px] text-zinc-600 inline-flex items-center gap-1">
                        <Lock className="h-3 w-3" />
                        {lang === "es" ? "Bloqueado" : "Locked"}
                      </span>
                    ) : (
                      <>
                        {/* Launch button — opens the activity view WITHOUT marking it as done */}
                        <Button
                          size="sm"
                          onClick={() => launchActivity(activity.id)}
                          className={cn(
                            isExam
                              ? "bg-rose-500/20 border border-rose-500/40 text-rose-200 hover:bg-rose-500/30"
                              : "btn-amber border-transparent hover:btn-amber"
                          )}
                        >
                          {isExam ? (
                            <>
                              <Target className="h-3.5 w-3.5 mr-1" />
                              {lang === "es" ? "Empezar examen" : "Start exam"}
                            </>
                          ) : (
                            <>
                              <PlayCircle className="h-3.5 w-3.5 mr-1" />
                              {lang === "es" ? "Abrir" : "Open"}
                            </>
                          )}
                        </Button>
                        {/* Mark-as-done button — only for non-exam activities.
                            The exam auto-marks itself when the user passes it (≥80%). */}
                        {!isExam && (
                          <button
                            onClick={() => markActivityDone(activity.id)}
                            className="text-[10px] text-zinc-500 hover:text-emerald-300 transition-colors inline-flex items-center gap-1 px-1.5 py-0.5 rounded border border-transparent hover:border-emerald-500/30 hover:bg-emerald-500/[0.06]"
                            title={lang === "es" ? "Marcar esta actividad como completada cuando la hayas terminado" : "Mark this activity as completed once you've finished it"}
                          >
                            <CheckCircle2 className="h-3 w-3" />
                            {lang === "es" ? "Marcar hecho" : "Mark done"}
                          </button>
                        )}
                      </>
                    )}
                  </div>
                </div>

                {/* For reading activity, show the assigned text title */}
                {activity.id === "reading" && lesson.readingTextId && (
                  <div className="mt-2 text-[10px] text-zinc-500 italic">
                    📖 {lang === "es" ? "Texto asignado:" : "Assigned text:"} {lesson.readingTextId}
                  </div>
                )}
                {activity.id === "exercises" && lesson.redKalinkaCase && (
                  <div className="mt-2 text-[10px] text-zinc-500 italic">
                    📝 {lang === "es" ? "Caso:" : "Case:"} {lesson.redKalinkaCase}
                  </div>
                )}
                {activity.id === "exam" && (
                  <div className="mt-2 text-[10px] text-zinc-500 italic">
                    🎯 {examQuestions.length} {lang === "es" ? "preguntas TRKI" : "TRKI questions"}
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Theory reference info */}
      <Card className="glass border-white/[0.08]">
        <CardContent className="pt-4 text-xs text-zinc-400">
          <div className="flex flex-wrap gap-3">
            <span>
              <span className="text-zinc-500">{lang === "es" ? "Teoría:" : "Theory:"}</span>{" "}
              {theoryRefLabel(lesson, lang)}
            </span>
            {lesson.vocabCategory && (
              <span>
                <span className="text-zinc-500">{lang === "es" ? "Vocabulario:" : "Vocabulary:"}</span>{" "}
                {lesson.vocabCategory}
              </span>
            )}
            <span>
              <span className="text-zinc-500">{lang === "es" ? "Juego:" : "Game:"}</span>{" "}
              {lesson.gameType}
            </span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function getActivityDescription(activityId: string, lesson: Lesson, lang: "es" | "en"): string {
  switch (activityId) {
    case "theory":
      return lang === "es"
        ? "Estudia la teoría de este tema con explicaciones, tablas y ejemplos."
        : "Study the theory of this topic with explanations, tables and examples.";
    case "vocab":
      return lang === "es"
        ? "Practica el vocabulario relacionado con las flashcards SRS."
        : "Practice related vocabulary with SRS flashcards.";
    case "game":
      return lang === "es"
        ? "Juega un minijuego específico del tema para reforzar."
        : "Play a topic-specific mini-game to reinforce.";
    case "reading":
      return lang === "es"
        ? "Lee un texto en ruso que usa el tema de la lección."
        : "Read a Russian text using the lesson's topic.";
    case "exercises":
      return lang === "es"
        ? "Resuelve ejercicios Red Kalinka filtrados por caso y nivel."
        : "Solve Red Kalinka exercises filtered by case and level.";
    case "exam":
      return lang === "es"
        ? "Mini-examen de 10 preguntas TRKI. Necesitas 80% para aprobar."
        : "10-question TRKI mini-exam. You need 80% to pass.";
    default:
      return "";
  }
}

function theoryRefLabel(lesson: Lesson, lang: "es" | "en"): string {
  const ref = lesson.theoryRef;
  switch (ref.kind) {
    case "case":
      return lang === "es" ? `Caso ${ref.caseId}` : `${ref.caseId} case`;
    case "grammar":
      return ref.sectionId;
    case "aspects":
      return lang === "es" ? "Aspectos НСВ/СВ" : "Aspects НСВ/СВ";
    case "memory-stage":
      return lang === "es" ? `Etapa ${ref.stageId} memoria` : `Memory stage ${ref.stageId}`;
    case "exam-simulation":
      return lang === "es" ? `Simulacro ${ref.level}` : `${ref.level} mock`;
  }
}

// ============================================================
//  MINI-EXAM COMPONENT
// ============================================================

interface MiniExamProps {
  lesson: Lesson;
  questions: ExamQuestion[];
  lang: "es" | "en";
  onExit: () => void;
  onComplete: (scorePct: number) => void;
}

function MiniExam({ lesson, questions, lang, onExit, onComplete }: MiniExamProps) {
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [userInput, setUserInput] = useState("");
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<"correct" | "incorrect" | null>(null);
  const [done, setDone] = useState(false);
  const { recordMistake } = useSrs();

  const current = questions[idx];

  // When reaching the end, compute final score and call onComplete
  useEffect(() => {
    if (done) {
      const pct = questions.length > 0 ? Math.round((score / questions.length) * 100) : 0;
      onComplete(pct);
    }
  }, [done, score, questions.length, onComplete]);

  if (questions.length === 0) {
    return (
      <Card className="text-center py-10 glass-elevated border-white/[0.08]">
        <CardContent className="pt-6 space-y-3">
          <p className="text-zinc-400">
            {lang === "es"
              ? "No hay preguntas disponibles para esta lección."
              : "No questions available for this lesson."}
          </p>
          <Button onClick={onExit} variant="outline">{lang === "es" ? "Volver" : "Back"}</Button>
        </CardContent>
      </Card>
    );
  }

  // Results screen
  if (done) {
    const pct = Math.round((score / questions.length) * 100);
    const passed = pct >= lesson.passThreshold;
    return (
      <Card className={cn(
        "text-center py-10 glass-elevated border overflow-hidden relative animate-scale-in",
        passed ? "border-emerald-500/30" : "border-rose-500/30"
      )}>
        <CardContent className="pt-6 space-y-4 relative">
          <div className={cn(
            "inline-flex h-20 w-20 items-center justify-center rounded-full mx-auto border",
            passed
              ? "bg-emerald-500/15 text-emerald-400 border-emerald-500/30"
              : "bg-rose-500/15 text-rose-400 border-rose-500/30"
          )}>
            {passed ? <CheckCircle2 className="h-10 w-10" /> : <AlertCircle className="h-10 w-10" />}
          </div>
          <div>
            <h3 className="font-serif text-3xl font-bold mb-1 text-gradient-light">
              {passed
                ? (lang === "es" ? "¡Aprobado!" : "Passed!")
                : (lang === "es" ? "No aprobado" : "Not passed")}
            </h3>
            <p className="text-zinc-400">
              {passed
                ? (lang === "es"
                    ? `Has superado el mini-examen con ${pct}%. La siguiente lección se ha desbloqueado.`
                    : `You passed the mini-exam with ${pct}%. The next lesson has been unlocked.`)
                : (lang === "es"
                    ? `Has obtenido ${pct}%. Necesitas ${lesson.passThreshold}% para aprobar. Repasa la teoría y vuelve a intentarlo.`
                    : `You scored ${pct}%. You need ${lesson.passThreshold}% to pass. Review the theory and try again.`)
              }
            </p>
          </div>
          <div className="text-5xl font-bold text-gradient-amber">
            {score} <span className="text-zinc-600">/</span> {questions.length}
          </div>
          <div className="text-sm text-zinc-500">({pct}%)</div>
          <div className="pt-2 flex flex-wrap gap-2 justify-center">
            <Button onClick={onExit} className="btn-amber border-transparent hover:btn-amber">
              <ArrowLeft className="h-4 w-4 mr-1" />
              {lang === "es" ? "Volver a la lección" : "Back to lesson"}
            </Button>
            <Button
              onClick={() => {
                setIdx(0);
                setScore(0);
                setUserInput("");
                setSelectedOption(null);
                setFeedback(null);
                setDone(false);
              }}
              variant="outline"
              className="bg-white/[0.04] border-white/10 text-zinc-200 hover:bg-white/[0.08] hover:text-amber-300"
            >
              <RotateCcw className="h-4 w-4 mr-1" />
              {lang === "es" ? "Reintentar" : "Retry"}
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!current) return null;
  const needsInput = current.type !== "multiple-choice";

  const checkAnswer = () => {
    if (feedback || !current) return;
    const userAns = current.type === "multiple-choice" ? (selectedOption ?? "") : userInput;
    if (!userAns.trim()) return;
    const correct = userAns.trim().toLowerCase().replace(/[.,!?;:"«»()]/g, "") ===
      current.answer.trim().toLowerCase().replace(/[.,!?;:"«»()]/g, "");
    setFeedback(correct ? "correct" : "incorrect");
    if (correct) {
      setScore((s) => s + 1);
    } else {
      recordMistake({
        gameId: "lesson-exam",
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
    if (idx + 1 >= questions.length) {
      setDone(true);
    } else {
      setIdx((i) => i + 1);
      setUserInput("");
      setSelectedOption(null);
      setFeedback(null);
    }
  };

  return (
    <div className="space-y-4 animate-fade-in">
      {/* Header */}
      <div className="flex items-start justify-between gap-3 flex-wrap">
        <div>
          <Badge variant="outline" className="border-rose-500/30 bg-rose-500/15 text-rose-300 mb-2 w-fit">
            <Target className="h-3 w-3 mr-1" />
            {lang === "es" ? "Mini-examen" : "Mini-exam"} · {lesson.level}
          </Badge>
          <h2 className="font-serif text-xl md:text-2xl font-bold text-gradient-light">
            {lang === "es" ? lesson.titleEs : lesson.titleEn}
          </h2>
        </div>
        <Button variant="outline" size="sm" onClick={onExit} className="bg-white/[0.04] border-white/10 text-zinc-200 hover:bg-white/[0.08] hover:text-amber-300 hover:border-amber-500/30">
          <ArrowLeft className="h-3.5 w-3.5 mr-1" /> {lang === "es" ? "Lección" : "Lesson"}
        </Button>
      </div>

      {/* Progress */}
      <div className="flex items-center justify-between text-xs text-zinc-500">
        <span>
          {t("questionOf", lang)} <span className="font-semibold text-zinc-300">{idx + 1}</span> {t("of2", lang)} {questions.length}
        </span>
        <span className="flex items-center gap-1.5">
          <Trophy className="h-3 w-3 text-amber-400" />
          {t("hits", lang)}: <span className="font-semibold text-amber-300">{score}</span>
          <span className="text-zinc-600">/</span>
          <span className="text-zinc-400">{idx + (feedback ? 1 : 0)}</span>
        </span>
      </div>
      <Progress value={(idx / questions.length) * 100} className="h-1.5 progress-premium bg-white/[0.06]" />

      {/* Question */}
      <Card className="glass-elevated border-white/[0.08] glow-soft overflow-hidden">
        <div className="h-1 bg-gradient-to-r from-rose-400 via-amber-500 to-violet-500" />
        <CardContent className="pt-5 space-y-3">
          <Badge variant="outline" className="border-amber-500/30 bg-amber-500/10 text-amber-300 text-[10px]">
            {current.topicId} · {current.level}
          </Badge>
          <div className="font-serif text-lg text-zinc-100 leading-relaxed">{current.prompt}</div>
          {current.sentence && (
            <div className="rounded-lg glass-strong border-l-2 border-amber-500/50 p-3 font-serif text-base text-zinc-100">
              {current.sentence}
            </div>
          )}

          {/* Multiple choice */}
          {current.type === "multiple-choice" && current.options && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2">
              {current.options.map((opt, i) => {
                const isSel = selectedOption === opt;
                const isCorrect = feedback && opt === current.answer;
                const isWrong = feedback && isSel && opt !== current.answer;
                return (
                  <button
                    key={i}
                    disabled={!!feedback}
                    onClick={() => setSelectedOption(opt)}
                    className={cn(
                      "flex items-center gap-2 rounded-lg glass border px-3 py-2.5 text-left transition-all",
                      isCorrect ? "border-emerald-500/50 bg-emerald-500/15 text-emerald-100"
                      : isWrong ? "border-rose-500/50 bg-rose-500/15 text-rose-100"
                      : isSel ? "border-amber-500/40 bg-amber-500/15 text-amber-100"
                      : "border-white/[0.08] hover:border-amber-500/30 text-zinc-100"
                    )}
                  >
                    <span className="font-bold text-xs">{String.fromCharCode(65 + i)}</span>
                    <span className="font-serif text-base flex-1">{opt}</span>
                  </button>
                );
              })}
            </div>
          )}

          {/* Input */}
          {needsInput && (
            <input
              type="text"
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") feedback ? nextQuestion() : checkAnswer();
              }}
              disabled={!!feedback}
              autoFocus
              placeholder={lang === "es" ? "Escribe tu respuesta en ruso…" : "Type your answer in Russian…"}
              aria-label={lang === "es" ? "Escribe tu respuesta en ruso…" : "Type your answer in Russian…"}
              className="w-full rounded-lg glass border-white/[0.08] px-3 py-2.5 font-serif text-base text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-amber-500/40 focus:ring-2 focus:ring-amber-500/15 disabled:opacity-70"
            />
          )}

          {/* Feedback */}
          {feedback && (
            <div className={cn(
              "rounded-lg p-3 border animate-scale-in",
              feedback === "correct" ? "bg-emerald-500/10 border-emerald-500/30" : "bg-rose-500/10 border-rose-500/30"
            )}>
              <div className="flex items-start gap-2 text-sm">
                {feedback === "correct"
                  ? <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                  : <AlertCircle className="h-4 w-4 text-rose-400 shrink-0 mt-0.5" />}
                <div className="flex-1">
                  {feedback === "incorrect" && (
                    <div className="mb-1">
                      <span className="text-zinc-300">{lang === "es" ? "Correcto:" : "Correct:"} </span>
                      <span className="font-serif text-base text-amber-300">{current.answer}</span>
                    </div>
                  )}
                  <p className="text-zinc-400 text-xs leading-relaxed">
                    {lang === "es" ? current.explanation : current.explanationEn}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Actions */}
          {!feedback ? (
            <div className="flex justify-end">
              <Button
                onClick={checkAnswer}
                disabled={current.type === "multiple-choice" ? !selectedOption : !userInput.trim()}
                className="btn-amber border-transparent hover:btn-amber disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {t("check", lang)} <ArrowRight className="h-3.5 w-3.5 ml-1" />
              </Button>
            </div>
          ) : (
            <div className="flex justify-end">
              <Button onClick={nextQuestion} className="btn-amber border-transparent hover:btn-amber">
                {idx + 1 >= questions.length
                  ? (lang === "es" ? "Ver resultado" : "See result")
                  : t("continue", lang)}
                <ArrowRight className="h-3.5 w-3.5 ml-1" />
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
