"use client";

import { useState, useEffect, useRef } from "react";
import {
  AlertCircle,
  CheckCircle2,
  XCircle,
  Trash2,
  RotateCcw,
  ArrowRight,
  Filter,
  Volume2,
  Trophy,
  Keyboard,
  ListTree,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useSrs, Mistake } from "@/lib/store";
import { useLang, t } from "@/lib/i18n";
import { PlayButton } from "@/components/shared/play-button";
import { CyrillicKeyboard } from "@/components/shared/cyrillic-keyboard";
import { useTTS } from "@/hooks/use-tts";
import { cn } from "@/lib/utils";

// Normalize for answer comparison (trim, lowercase, remove punctuation)
function normalize(s: string): string {
  return s.trim().toLowerCase().replace(/[.,!?;:"«»()]/g, "").replace(/\s+/g, " ");
}

export function MistakesView() {
  const { lang } = useLang();
  const { mistakes, markMistakeReviewed, clearMistakes, clearReviewedMistakes } = useSrs();
  const { play } = useTTS();
  const [filter, setFilter] = useState<"all" | "pending" | "reviewed">("pending");

  // Practice mode state
  const [practiceMode, setPracticeMode] = useState(false);
  const [practiceQueue, setPracticeQueue] = useState<Mistake[]>([]); // remaining mistakes to practice
  const [queueIdx, setQueueIdx] = useState(0); // current index in queue
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [typedAnswer, setTypedAnswer] = useState("");
  const [practiceMode2, setPracticeMode2] = useState<"options" | "typing">("options");
  const [keyboardOpen, setKeyboardOpen] = useState(false);
  const [score, setScore] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const [sessionDone, setSessionDone] = useState(false);
  const [autoPlayed, setAutoPlayed] = useState(false);
  const [showOptions, setShowOptions] = useState<string[]>([]);
  const [correctIds, setCorrectIds] = useState<Set<string>>(new Set());

  const filtered = mistakes.filter((m) => {
    if (filter === "pending") return !m.reviewed;
    if (filter === "reviewed") return m.reviewed;
    return true;
  });

  const pendingCount = mistakes.filter((m) => !m.reviewed).length;
  const reviewedCount = mistakes.filter((m) => m.reviewed).length;

  const startPractice = () => {
    const pending = mistakes.filter((m) => !m.reviewed);
    if (pending.length === 0) return;
    pending.sort((a, b) => b.reviewCount - a.reviewCount);
    setPracticeQueue(pending);
    setQueueIdx(0);
    setSelectedAnswer(null);
    setTypedAnswer("");
    setScore(0);
    setAttempts(0);
    setSessionDone(false);
    setAutoPlayed(false);
    setCorrectIds(new Set());
    setPracticeMode(true);
    generateOptions(pending[0]);
  };

  const exitPractice = () => {
    setPracticeMode(false);
    setSelectedAnswer(null);
    setTypedAnswer("");
    setKeyboardOpen(false);
    setSessionDone(false);
  };

  // Generate 4 options for the current mistake (correct + 3 distractors)
  const generateOptions = (current: Mistake) => {
    if (!current) return;
    const opts = new Set<string>([current.correctAnswer]);
    // Add the user's wrong answer as a distractor if different
    if (current.userAnswer && current.userAnswer !== current.correctAnswer) {
      opts.add(current.userAnswer);
    }
    // Add random distractors from other mistakes
    const pool = mistakes.filter(
      (m) => m.id !== current.id && m.correctAnswer !== current.correctAnswer
    );
    const shuffled = [...pool].sort(() => Math.random() - 0.5);
    for (const m of shuffled) {
      if (opts.size >= 4) break;
      opts.add(m.correctAnswer);
    }
    // If still not enough, add some generic Russian words as distractors
    const fillers = ["да", "нет", "очень", "хорошо", "дом", "город", "человек", "время"];
    for (const f of fillers) {
      if (opts.size >= 4) break;
      opts.add(f);
    }
    setShowOptions([...opts].sort(() => Math.random() - 0.5));
  };

  const current = practiceQueue[queueIdx];

  // Auto-play audio when answered correctly
  useEffect(() => {
    if (!selectedAnswer && !typedAnswer) {
      setAutoPlayed(false);
      return;
    }
    const answered = practiceMode2 === "options" ? selectedAnswer : typedAnswer.trim();
    if (!answered || autoPlayed || !current) return;
    const isCorrect = normalize(answered) === normalize(current.correctAnswer);
    if (isCorrect) {
      setAutoPlayed(true);
      play(current.correctAnswer);
    }
  }, [selectedAnswer, typedAnswer, autoPlayed, current, play, practiceMode2]);

  const submit = (ans: string) => {
    if (selectedAnswer) return;
    setSelectedAnswer(ans);
    setAttempts((a) => a + 1);
    const correct = normalize(ans) === normalize(current.correctAnswer);
    if (correct) {
      setScore((s) => s + 1);
      setCorrectIds((prev) => new Set([...prev, current.id]));
      markMistakeReviewed(current.id, true);
    } else {
      markMistakeReviewed(current.id, false);
      setPracticeQueue((q) => {
        const remaining = [...q];
        const [moved] = remaining.splice(queueIdx, 1);
        remaining.push(moved);
        return remaining;
      });
    }
  };

  const submitTyped = () => {
    if (!typedAnswer.trim()) return;
    setAttempts((a) => a + 1);
    const correct = normalize(typedAnswer) === normalize(current.correctAnswer);
    setSelectedAnswer(typedAnswer.trim());
    if (correct) {
      setScore((s) => s + 1);
      setCorrectIds((prev) => new Set([...prev, current.id]));
      markMistakeReviewed(current.id, true);
    } else {
      markMistakeReviewed(current.id, false);
      setPracticeQueue((q) => {
        const remaining = [...q];
        const [moved] = remaining.splice(queueIdx, 1);
        remaining.push(moved);
        return remaining;
      });
    }
  };

  const nextMistake = () => {
    setSelectedAnswer(null);
    setTypedAnswer("");
    setKeyboardOpen(false);
    setAutoPlayed(false);

    if (queueIdx + 1 >= practiceQueue.length) {
      // Reached end of queue — check if there are still unanswered mistakes
      // Use correctIds (local Set) instead of m.reviewed (stale local copies)
      const stillPending = practiceQueue.filter((m) => !correctIds.has(m.id));
      if (stillPending.length === 0) {
        setSessionDone(true);
      } else {
        setPracticeQueue(stillPending);
        setQueueIdx(0);
        generateOptions(stillPending[0]);
      }
    } else {
      setQueueIdx((i) => i + 1);
      generateOptions(practiceQueue[queueIdx + 1]);
    }
  };

  // ---------- PRACTICE MODE ----------
  if (practiceMode) {
    // Session complete screen
    if (sessionDone) {
      const pct = attempts > 0 ? Math.round((score / attempts) * 100) : 0;
      return (
        <div className="space-y-4 animate-fade-in">
          <Card className="text-center py-10 glass-elevated border-white/[0.08] glow-soft-lg animate-scale-in overflow-hidden relative">
            <div className="absolute inset-0 mesh-amber opacity-30 pointer-events-none" />
            <CardContent className="pt-6 space-y-4 relative">
              <div className="inline-flex h-20 w-20 items-center justify-center rounded-full mx-auto border bg-emerald-500/15 text-emerald-400 border-emerald-500/30 animate-pulse-glow">
                <Trophy className="h-10 w-10" />
              </div>
              <div>
                <h3 className="font-serif text-3xl font-bold mb-1 text-gradient-light">
                  {lang === "es" ? "¡Errores repasados!" : "Mistakes reviewed!"}
                </h3>
                <p className="text-zinc-400">
                  {lang === "es"
                    ? `Has repasado todos tus errores. ${score} aciertos de ${attempts} intentos.`
                    : `You've reviewed all your mistakes. ${score} correct out of ${attempts} attempts.`}
                </p>
              </div>
              <div className="text-5xl font-bold text-gradient-amber">
                {pct}%
              </div>
              <div className="text-sm text-zinc-500">
                {lang === "es" ? "Tasa de aciertos" : "Success rate"}
              </div>
              <div className="pt-2 flex flex-wrap gap-2 justify-center">
                <Button onClick={exitPractice} className="btn-amber border-transparent hover:btn-amber">
                  {lang === "es" ? "Volver a la lista" : "Back to list"}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      );
    }

    if (!current) {
      return (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-2xl font-bold text-zinc-100">
              {t("mistakesTitle", lang)}
            </h2>
            <Button variant="outline" size="sm" onClick={exitPractice}>
              {t("prevBtn", lang)}
            </Button>
          </div>
          <Card className="text-center py-8">
            <CardContent className="pt-6 text-zinc-500">
              {lang === "es" ? "No hay más errores que repasar." : "No more mistakes to review."}
            </CardContent>
          </Card>
        </div>
      );
    }

    const answered = practiceMode2 === "options" ? selectedAnswer : (selectedAnswer ? typedAnswer.trim() : null);
    const isCorrect = answered !== null && normalize(answered) === normalize(current.correctAnswer);
    // Count remaining = mistakes in queue not yet answered correctly
    const remaining = practiceQueue.filter((m) => !correctIds.has(m.id)).length;

    return (
      <div className="space-y-4 animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <div>
            <h2 className="font-serif text-2xl font-bold flex items-center gap-2 text-zinc-100">
              <AlertCircle className="h-6 w-6 text-amber-400" /> {t("mistakesTitle", lang)}
            </h2>
            <p className="text-xs text-zinc-500 mt-0.5">
              {lang === "es" ? "Repaso activo de errores" : "Active mistake review"}
            </p>
          </div>
          <Button variant="outline" size="sm" onClick={exitPractice} className="bg-white/[0.04] border-white/10 text-zinc-200 hover:bg-white/[0.08] hover:border-amber-500/30 hover:text-amber-300">
            {t("prevBtn", lang)}
          </Button>
        </div>

        {/* Progress */}
        <div className="flex items-center justify-between text-xs text-zinc-500">
          <span>
            {lang === "es" ? "Repasados" : "Reviewed"}: <span className="font-semibold text-emerald-300">{score}</span>
            {" "}/ {lang === "es" ? "Intentos" : "Attempts"}: <span className="font-semibold text-zinc-300">{attempts}</span>
          </span>
          <span>
            {lang === "es" ? "Quedan" : "Remaining"}: <span className="font-semibold text-amber-300">{remaining}</span>
          </span>
        </div>
        <Progress value={attempts > 0 ? (score / attempts) * 100 : 0} className="h-1.5 progress-premium bg-white/[0.06]" />

        {/* Mode toggle (options / typing) — only before answering */}
        {!answered && (
          <div className="flex justify-end gap-1">
            <button
              onClick={() => setPracticeMode2("options")}
              className={cn(
                "rounded-full px-3 py-1 text-xs font-medium transition-all border",
                practiceMode2 === "options"
                  ? "bg-amber-500 text-zinc-900 border-amber-500"
                  : "bg-white/[0.03] text-zinc-400 border-white/[0.08] hover:border-amber-500/40 hover:text-zinc-100"
              )}
            >
              <ListTree className="h-3 w-3 inline mr-1" /> {lang === "es" ? "Opciones" : "Options"}
            </button>
            <button
              onClick={() => setPracticeMode2("typing")}
              className={cn(
                "rounded-full px-3 py-1 text-xs font-medium transition-all border",
                practiceMode2 === "typing"
                  ? "bg-amber-500 text-zinc-900 border-amber-500"
                  : "bg-white/[0.03] text-zinc-400 border-white/[0.08] hover:border-amber-500/40 hover:text-zinc-100"
              )}
            >
              <Keyboard className="h-3 w-3 inline mr-1" /> {lang === "es" ? "Escribir" : "Type"}
            </button>
          </div>
        )}

        {/* Question card */}
        <div className="rounded-lg border border-white/[0.08] p-5 glass glow-soft text-center">
          <div className="font-serif text-2xl text-zinc-100 leading-relaxed mb-3">
            {current.questionRu}
          </div>
          {current.questionLang && (
            <div className="text-sm text-zinc-400 italic mb-4">
              {current.questionLang}
            </div>
          )}
        </div>

        {/* Options mode */}
        {practiceMode2 === "options" && !answered && (
          <div className="grid grid-cols-2 gap-2">
            {showOptions.map((opt) => (
              <button
                key={opt}
                onClick={() => submit(opt)}
                className={cn(
                  "rounded-md border-2 px-4 py-3 font-serif text-lg transition-all",
                  "border-white/[0.08] hover:border-amber-500/40 hover:bg-amber-500/[0.08] text-zinc-100"
                )}
              >
                {opt}
              </button>
            ))}
          </div>
        )}

        {/* Typing mode */}
        {practiceMode2 === "typing" && !answered && (
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={typedAnswer}
                onChange={(e) => setTypedAnswer(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter" && typedAnswer.trim()) submitTyped(); }}
                placeholder={lang === "es" ? "Escribe tu respuesta en ruso…" : "Type your answer in Russian…"}
                aria-label={lang === "es" ? "Escribe tu respuesta en ruso…" : "Type your answer in Russian…"}
                className="flex-1 rounded-lg glass border-white/[0.08] px-3 py-2.5 font-serif text-base text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-amber-500/40 focus:ring-2 focus:ring-amber-500/15"
                autoFocus
              />
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setKeyboardOpen((v) => !v)}
                className="bg-white/[0.04] border-white/10 text-zinc-200 hover:bg-white/[0.08] hover:text-amber-300 hover:border-amber-500/30"
              >
                <Keyboard className="h-4 w-4" />
              </Button>
            </div>
            {keyboardOpen && (
              <CyrillicKeyboard
                onInput={(ch) => setTypedAnswer((v) => v + ch)}
                onBackspace={() => setTypedAnswer((v) => v.slice(0, -1))}
                onEnter={() => typedAnswer.trim() && submitTyped()}
                onClose={() => setKeyboardOpen(false)}
              />
            )}
            <div className="flex justify-end">
              <Button
                onClick={submitTyped}
                disabled={!typedAnswer.trim()}
                className="btn-amber border-transparent hover:btn-amber disabled:opacity-40"
              >
                {t("check", lang)} <ArrowRight className="h-3.5 w-3.5 ml-1" />
              </Button>
            </div>
          </div>
        )}

        {/* Feedback after answering */}
        {answered && (
          <div className={cn(
            "rounded-lg p-4 border backdrop-blur-sm animate-scale-in",
            isCorrect
              ? "bg-emerald-500/10 border-emerald-500/30"
              : "bg-rose-500/10 border-rose-500/30"
          )}>
            <div className="flex items-start gap-3 mb-2">
              {isCorrect ? (
                <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
              ) : (
                <XCircle className="h-5 w-5 text-rose-400 shrink-0 mt-0.5" />
              )}
              <div className="flex-1">
                {/* Correct answer (always shown) */}
                <div className="flex items-center gap-2 flex-wrap mb-1">
                  {!isCorrect && (
                    <span className="text-zinc-400 text-xs">
                      {t("correct2", lang)}:
                    </span>
                  )}
                  <span className="font-serif text-lg text-amber-300">
                    {current.correctAnswer}
                  </span>
                  <PlayButton
                    text={current.correctAnswer}
                    size="sm"
                    variant="icon"
                    labelEs="Escuchar"
                    labelEn="Listen"
                  />
                  {isCorrect && (
                    <span className="text-[10px] text-emerald-400/70 italic">
                      (auto-played)
                    </span>
                  )}
                </div>
                {/* User's wrong answer if incorrect */}
                {!isCorrect && (
                  <div className="text-xs text-rose-300/80 mb-1">
                    {lang === "es" ? "Tu respuesta: " : "Your answer: "}
                    <span className="font-serif line-through">{answered}</span>
                  </div>
                )}
                {/* Explanation */}
                {current.explanation && (
                  <div className="text-sm text-zinc-300 leading-relaxed">
                    {current.explanation}
                  </div>
                )}
                {/* If wrong: note that this question will come back */}
                {!isCorrect && (
                  <div className="mt-2 text-[10px] text-amber-400/70 italic">
                    {lang === "es"
                      ? "⚠ Esta pregunta volverá a aparecer más tarde en esta sesión."
                      : "⚠ This question will reappear later in this session."}
                  </div>
                )}
              </div>
            </div>
            <div className="mt-3 flex justify-end">
              <Button size="sm" onClick={nextMistake} className="btn-amber border-transparent hover:btn-amber">
                {queueIdx + 1 >= practiceQueue.length
                  ? (lang === "es" ? "Ver resultados" : "See results")
                  : t("continue", lang)}
                <ArrowRight className="h-3.5 w-3.5 ml-1" />
              </Button>
            </div>
          </div>
        )}
      </div>
    );
  }

  // ---------- EMPTY STATE ----------
  if (mistakes.length === 0) {
    return (
      <div className="space-y-4">
        <h2 className="font-serif text-2xl font-bold flex items-center gap-2 text-zinc-100">
          <AlertCircle className="h-6 w-6 text-amber-400" /> {t("mistakesTitle", lang)}
        </h2>
        <Card className="text-center py-12 glass-elevated border-white/[0.08] glow-soft-lg">
          <CardContent className="pt-6 space-y-4">
            <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400 mx-auto border border-emerald-500/30">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <div>
              <h3 className="font-serif text-2xl font-bold mb-1 text-zinc-100">{t("noMistakes", lang)}</h3>
              <p className="text-zinc-400">{t("noMistakesDesc", lang)}</p>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // ---------- LIST VIEW ----------
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div>
          <h2 className="font-serif text-2xl font-bold flex items-center gap-2 text-zinc-100">
            <AlertCircle className="h-6 w-6 text-amber-400" /> {t("mistakesTitle", lang)}
          </h2>
          <p className="text-sm text-zinc-400 mt-0.5 max-w-2xl">{t("mistakesDesc", lang)}</p>
        </div>
        <div className="flex items-center gap-2">
          {pendingCount > 0 && (
            <Button onClick={startPractice} size="sm" className="btn-amber border-transparent">
              <RotateCcw className="h-3.5 w-3.5 mr-1" /> {t("practiceMistakes", lang)} ({pendingCount})
            </Button>
          )}
          {reviewedCount > 0 && (
            <Button variant="outline" size="sm" onClick={clearReviewedMistakes} className="bg-white/[0.04] border-white/10 text-zinc-200 hover:bg-white/[0.08] hover:border-amber-500/30 hover:text-amber-300">
              <Trash2 className="h-3.5 w-3.5 mr-1" /> {t("clearReviewed", lang)}
            </Button>
          )}
          <Button variant="ghost" size="sm" onClick={() => { if (confirm(lang === "es" ? "¿Borrar todos los errores?" : "Clear all mistakes?")) clearMistakes(); }} className="text-zinc-400 hover:text-rose-400 hover:bg-rose-500/10">
            <Trash2 className="h-3.5 w-3.5 mr-1" /> {t("clearMistakes", lang)}
          </Button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex gap-2">
        <FilterChip active={filter === "pending"} onClick={() => setFilter("pending")} label={`${t("pending2", lang)} (${pendingCount})`} />
        <FilterChip active={filter === "reviewed"} onClick={() => setFilter("reviewed")} label={`${t("reviewedMistake", lang)} (${reviewedCount})`} />
        <FilterChip active={filter === "all"} onClick={() => setFilter("all")} label={`${lang === "es" ? "Todos" : "All"} (${mistakes.length})`} />
      </div>

      {/* Mistakes list */}
      <div className="space-y-2 max-h-[60vh] overflow-y-auto">
        {filtered.length === 0 ? (
          <Card className="text-center py-8 glass border-white/[0.08]">
            <CardContent className="pt-6 text-zinc-500 text-sm">
              {lang === "es" ? "No hay errores en esta categoría." : "No mistakes in this category."}
            </CardContent>
          </Card>
        ) : (
          filtered.map((m) => (
            <Card key={m.id} className={cn("overflow-hidden glass border-white/[0.08]", m.reviewed && "opacity-60")}>
              <CardContent className="p-4">
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div className="font-serif text-lg text-zinc-100 flex-1">
                    {m.questionRu}
                  </div>
                  <Badge
                    variant="outline"
                    className={cn(
                      "shrink-0 border",
                      m.reviewed
                        ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
                        : "bg-rose-500/10 text-rose-400 border-rose-500/30"
                    )}
                  >
                    {m.reviewed ? t("reviewedMistake", lang) : t("pending2", lang)}
                  </Badge>
                </div>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <div className="text-xs text-zinc-500 mb-0.5">{t("yourAnswer", lang)}:</div>
                    <div className="font-serif text-rose-400 line-through">{m.userAnswer}</div>
                  </div>
                  <div>
                    <div className="text-xs text-zinc-500 mb-0.5">{t("correctAnswer2", lang)}:</div>
                    <div className="font-serif text-emerald-400 flex items-center gap-1.5">
                      <PlayButton
                        text={m.correctAnswer}
                        size="sm"
                        variant="icon"
                        labelEs="Escuchar respuesta correcta"
                        labelEn="Listen to correct answer"
                      />
                      <span>{m.correctAnswer}</span>
                    </div>
                  </div>
                </div>
                {m.explanation && (
                  <div className="mt-2 pt-2 border-t border-white/[0.06] text-xs text-zinc-400">
                    {m.explanation}
                  </div>
                )}
                <div className="mt-2 text-xs text-zinc-500">
                  {new Date(m.timestamp).toLocaleDateString(lang === "es" ? "es-ES" : "en-US")}
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}

function FilterChip({ active, onClick, label }: { active: boolean; onClick: () => void; label: string }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-all border",
        active
          ? "bg-amber-500 text-zinc-900 border-amber-500"
          : "bg-white/[0.03] text-zinc-300 border-white/[0.08] hover:border-amber-500/40 hover:text-zinc-100"
      )}
    >
      <Filter className="h-3 w-3" />
      {label}
    </button>
  );
}
