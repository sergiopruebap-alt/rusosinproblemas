"use client";

import { useState } from "react";
import { Trophy, RotateCcw, Lightbulb } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { QUESTION_FORMATION, QuestionFormation, pickQF } from "@/lib/question-formation-data";
import { CyrillicKeyboard } from "@/components/shared/cyrillic-keyboard";
import { GameShell, GameResults, AnswerFeedback, shuffle } from "./_shared";
import { useSrs } from "@/lib/store";
import { useLang, t } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const TOTAL = 10;

function makeQuestions(): QuestionFormation[] {
  return shuffle(QUESTION_FORMATION).slice(0, Math.min(TOTAL, QUESTION_FORMATION.length));
}

// Normaliza una pregunta rusa para comparar: minúsculas, sin signos de
// puntuación finales, espacios colapsados.
function normalize(s: string): string {
  return s
    .trim()
    .toLowerCase()
    .replace(/[?!.]+$/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

interface QState {
  queue: QuestionFormation[];
  pool: string[]; // palabras barajadas de la pregunta actual (options mode)
}

function makeInitialState(): QState {
  const queue = makeQuestions();
  return {
    queue,
    pool: shuffle(queue[0].words),
  };
}

export function QuestionFormGame() {
  const { recordGame, recordMistake, inputMode, setInputMode, showTranslations } = useSrs();
  const { lang } = useLang();

  const [state, setState] = useState<QState>(makeInitialState);
  const { queue, pool } = state;

  const [idx, setIdx] = useState(0);
  const [placed, setPlaced] = useState<string[]>([]);
  const [typedAnswer, setTypedAnswer] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const restart = () => {
    setState(makeInitialState());
    setIdx(0);
    setPlaced([]);
    setTypedAnswer("");
    setSubmitted(false);
    setShowHint(false);
    setScore(0);
    setFinished(false);
  };

  const current = queue[idx];

  function resetQuestion(s: QuestionFormation) {
    setPlaced([]);
    setTypedAnswer("");
    setSubmitted(false);
    setShowHint(false);
    setState((prev) => ({ ...prev, pool: shuffle(s.words) }));
  }

  // ----- Options (word arrangement) mode -----
  const placeWord = (w: string, fromIdx: number) => {
    if (submitted) return;
    setPlaced((p) => [...p, w]);
    setState((prev) => ({
      ...prev,
      pool: prev.pool.filter((_, i) => i !== fromIdx),
    }));
  };

  const removePlaced = (i: number) => {
    if (submitted) return;
    const w = placed[i];
    setPlaced((p) => p.filter((_, idx) => idx !== i));
    setState((prev) => ({ ...prev, pool: [...prev.pool, w] }));
  };

  const submitOptions = () => {
    if (submitted || placed.length !== current.words.length) return;
    setSubmitted(true);
    const isCorrect = placed.every((w, i) => w === current.words[i]);
    if (isCorrect) {
      setScore((s) => s + 1);
    } else {
      recordMistake({
        gameId: "question-form",
        questionRu: current.answerRu,
        questionLang: pickQF(current, lang).answer,
        userAnswer: placed.join(" "),
        correctAnswer: current.questionRu,
        explanation: pickQF(current, lang).hint,
      });
    }
  };

  // ----- Typing mode -----
  const submitTyped = () => {
    if (submitted || !typedAnswer.trim()) return;
    setSubmitted(true);
    const isCorrect = normalize(typedAnswer) === normalize(current.questionRu);
    if (isCorrect) {
      setScore((s) => s + 1);
    } else {
      recordMistake({
        gameId: "question-form",
        questionRu: current.answerRu,
        questionLang: pickQF(current, lang).answer,
        userAnswer: typedAnswer.trim(),
        correctAnswer: current.questionRu,
        explanation: pickQF(current, lang).hint,
      });
    }
  };

  const next = () => {
    if (idx + 1 >= queue.length) {
      recordGame("question-form", score);
      setFinished(true);
    } else {
      const ni = idx + 1;
      setIdx(ni);
      resetQuestion(queue[ni]);
    }
  };

  if (queue.length === 0 || !current) {
    return <div className="text-center py-12 text-zinc-500">{t("loading", lang)}</div>;
  }

  if (finished) {
    return (
      <GameShell
        gameId="question-form"
        title={t("questionFormTitle", lang)}
        description={t("questionFormDesc", lang)}
        icon={Trophy}
        totalQuestions={queue.length}
        currentQuestion={queue.length}
        score={score}
        onRestart={restart}
      >
        <GameResults
          score={score}
          total={queue.length}
          onRestart={restart}
          feedback={t("questionFormFeedback", lang)}
        />
      </GameShell>
    );
  }

  const picked = pickQF(current, lang);

  // Correctness for feedback
  const isCorrectOptions =
    submitted &&
    inputMode === "options" &&
    placed.length === current.words.length &&
    placed.every((w, i) => w === current.words[i]);
  const isCorrectTyping =
    submitted &&
    inputMode === "typing" &&
    normalize(typedAnswer) === normalize(current.questionRu);
  const status: "correct" | "incorrect" | null = submitted
    ? isCorrectOptions || isCorrectTyping
      ? "correct"
      : "incorrect"
    : null;

  const levelColor =
    current.level === "A1"
      ? "bg-emerald-500/15 text-emerald-300 border-emerald-500/30"
      : current.level === "A2"
      ? "bg-amber-500/15 text-amber-300 border-amber-500/30"
      : "bg-rose-500/15 text-rose-300 border-rose-500/30";

  return (
    <GameShell
      gameId="question-form"
      title={t("questionFormTitle", lang)}
      description={t("questionFormDesc", lang)}
      icon={Trophy}
      totalQuestions={queue.length}
      currentQuestion={idx}
      score={score}
      onRestart={restart}
    >
      <div className="space-y-4">
        {/* Mode toggle inside the game */}
        {!submitted && (
          <div className="flex justify-end gap-1">
            <button
              onClick={() => setInputMode("options")}
              className={cn(
                "rounded-full px-3 py-1 text-xs font-medium transition-all border",
                inputMode === "options"
                  ? "bg-amber-500 text-zinc-900 border-amber-500"
                  : "bg-white/[0.03] text-zinc-400 border-white/[0.08] hover:border-amber-500/40 hover:text-zinc-100"
              )}
            >
              {t("inputModeOptions", lang)}
            </button>
            <button
              onClick={() => setInputMode("typing")}
              className={cn(
                "rounded-full px-3 py-1 text-xs font-medium transition-all border",
                inputMode === "typing"
                  ? "bg-amber-500 text-zinc-900 border-amber-500"
                  : "bg-white/[0.03] text-zinc-400 border-white/[0.08] hover:border-amber-500/40 hover:text-zinc-100"
              )}
            >
              {t("inputModeTyping", lang)}
            </button>
          </div>
        )}

        {/* Answer sentence card */}
        <div className="rounded-lg border border-white/[0.08] p-5 glass glow-soft">
          <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
            <Badge variant="outline" className={cn("text-xs border", levelColor)}>
              {current.level}
            </Badge>
            <Badge variant="outline" className="text-xs text-zinc-300 border-white/[0.08]">
              {lang === "es" ? "Respuesta" : "Answer"}
            </Badge>
          </div>

          <div className="font-serif text-xl text-zinc-100 py-2 leading-relaxed text-center">
            {current.answerRu}
          </div>

          <div className="text-sm text-zinc-400 italic mt-3 pt-3 border-t border-white/[0.06] text-center">
            {picked.answer}
          </div>

          {/* Hint */}
          <div className="mt-3 flex items-center justify-center gap-2 text-xs">
            <button
              onClick={() => setShowHint((v) => !v)}
              disabled={submitted}
              className={cn(
                "inline-flex items-center gap-1 rounded-full px-2.5 py-1 border transition-all",
                showHint
                  ? "bg-amber-500/15 text-amber-300 border-amber-500/30"
                  : "bg-white/[0.03] text-zinc-400 border-white/[0.08] hover:border-amber-500/40 hover:text-amber-300"
              )}
            >
              <Lightbulb className="h-3 w-3" />
              {lang === "es" ? "Pista" : "Hint"}
            </button>
            {showHint && (
              <span className="text-zinc-300 italic">{picked.hint}</span>
            )}
          </div>
        </div>

        {/* Instruction */}
        <div className="text-center text-sm text-zinc-300">
          {lang === "es" ? "Forma la pregunta que recibe esta respuesta:" : "Form the question that elicits this answer:"}
        </div>

        {/* ===== Options mode: word arrangement ===== */}
        {inputMode === "options" && (
          <>
            {/* Build zone */}
            <div className="rounded-lg border-2 border-dashed border-white/[0.12] p-4 min-h-[80px] bg-white/[0.02]">
              {placed.length === 0 ? (
                <div className="text-center text-zinc-500 text-sm py-3">
                  {t("placeHere", lang)}
                </div>
              ) : (
                <div className="flex flex-wrap gap-2 justify-center">
                  {placed.map((w, i) => (
                    <button
                      key={`${w}-${i}`}
                      onClick={() => removePlaced(i)}
                      disabled={submitted}
                      className={cn(
                        "rounded-md px-3 py-1.5 font-serif text-lg border-2 transition-all",
                        !submitted && "border-amber-500/30 bg-amber-500/[0.12] text-amber-200 hover:bg-amber-500/20",
                        submitted && placed[i] === current.words[i] && "border-emerald-500/40 bg-emerald-500/10 text-emerald-300",
                        submitted && placed[i] !== current.words[i] && "border-rose-500/40 bg-rose-500/10 text-rose-300 line-through"
                      )}
                    >
                      {w}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Pool of words */}
            {pool.length > 0 && (
              <div className="flex flex-wrap gap-2 justify-center">
                {pool.map((w, i) => (
                  <button
                    key={`${w}-${i}`}
                    onClick={() => placeWord(w, i)}
                    disabled={submitted}
                    className="rounded-md px-3 py-1.5 font-serif text-lg border border-white/[0.08] bg-white/[0.03] text-zinc-100 hover:border-amber-500/40 hover:bg-amber-500/[0.08] transition-all"
                  >
                    {w}
                  </button>
                ))}
              </div>
            )}

            {/* Submit / clear */}
            {!submitted && placed.length === current.words.length && (
              <div className="flex justify-center">
                <Button onClick={submitOptions} className="btn-amber border-transparent">
                  {t("check", lang)}
                </Button>
              </div>
            )}
            {!submitted && placed.length !== current.words.length && placed.length > 0 && (
              <div className="flex justify-center">
                <Button variant="ghost" size="sm" onClick={() => resetQuestion(current)} className="text-zinc-400 hover:text-amber-300 hover:bg-white/[0.05]">
                  <RotateCcw className="h-3.5 w-3.5 mr-1" /> {t("empty", lang)}
                </Button>
              </div>
            )}
          </>
        )}

        {/* ===== Typing mode ===== */}
        {inputMode === "typing" && (
          <div className="space-y-2">
            <div className="flex gap-2">
              <input
                type="text"
                value={typedAnswer}
                onChange={(e) => setTypedAnswer(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter" && typedAnswer.trim()) submitTyped(); }}
                disabled={submitted}
                placeholder={t("typeAnswer", lang)}
                aria-label={t("typeAnswer", lang)}
                className={cn(
                  "flex-1 rounded-md border-2 px-4 py-3 font-serif text-lg transition-all",
                  !submitted && "border-white/[0.08] bg-white/[0.03] text-zinc-100 focus:border-amber-500/40 focus:outline-none",
                  submitted && (isCorrectTyping ? "border-emerald-500/50 bg-emerald-500/10 text-emerald-300" : "border-rose-500/50 bg-rose-500/10 text-rose-300")
                )}
                autoFocus
              />
              {!submitted && (
                <Button onClick={submitTyped} disabled={!typedAnswer.trim()} className="btn-amber border-transparent">
                  {t("check2", lang)}
                </Button>
              )}
            </div>
            {!submitted && (
              <CyrillicKeyboard
                onInput={(ch) => setTypedAnswer((v) => v + ch)}
                onBackspace={() => setTypedAnswer((v) => v.slice(0, -1))}
                onEnter={() => { if (typedAnswer.trim()) submitTyped(); }}
              />
            )}
            {submitted && (
              <div className="font-serif text-base text-center">
                <span className="text-zinc-500">{lang === "es" ? "Tu respuesta: " : "Your answer: "}</span>
                <span className={isCorrectTyping ? "text-emerald-400" : "text-rose-400 line-through"}>
                  {typedAnswer.trim() || "—"}
                </span>
              </div>
            )}
          </div>
        )}

        {/* Feedback */}
        {submitted && (
          <AnswerFeedback
            status={status}
            correctAnswer={current.questionRu}
            explanation={
              showTranslations
                ? `${picked.question} — ${picked.hint}`
                : undefined
            }
            onNext={next}
          />
        )}
      </div>
    </GameShell>
  );
}
