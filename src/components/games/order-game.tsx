"use client";

import { useState } from "react";
import { BookOpen, RotateCcw } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ORDERING_SENTENCES, CASES, OrderingSentence } from "@/lib/russian-data";
import { GameShell, GameResults, AnswerFeedback, shuffle } from "./_shared";
import { useSrs } from "@/lib/store";
import { useLang, t } from "@/lib/i18n";
import { pickOrdering, caseName } from "@/lib/i18n-data";
import { cn } from "@/lib/utils";

const TOTAL = ORDERING_SENTENCES.length;

interface GameState {
  queue: OrderingSentence[];
  pool: string[]; // palabras de la pregunta actual
}

function makeInitialState(stats: { practicedItemIds: string[]; itemAttempts: Record<string, number> }): GameState {
  // Priorizar oraciones NO practicadas primero, luego por menor número de intentos
  const queue = shuffle(ORDERING_SENTENCES).sort((a, b) => {
    const aSeen = stats.practicedItemIds.includes(a.id);
    const bSeen = stats.practicedItemIds.includes(b.id);
    if (aSeen !== bSeen) return aSeen ? 1 : -1;
    return (stats.itemAttempts[a.id] ?? 0) - (stats.itemAttempts[b.id] ?? 0);
  });
  return {
    queue,
    pool: shuffle(queue[0].words),
  };
}

export function OrderGame() {
  const { recordGame, gameStats, recordGameAttempt, recordMistake } = useSrs();
  const { lang } = useLang();
  const orderStats = gameStats["order"] ?? { practicedItemIds: [], itemAttempts: {}, itemCorrect: {} };
  const [state, setState] = useState<GameState>(() => makeInitialState(orderStats));
  const { queue, pool } = state;

  const [idx, setIdx] = useState(0);
  const [placed, setPlaced] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  function resetQuestion(s: OrderingSentence) {
    setPlaced([]);
    setSubmitted(false);
    setState((prev) => ({ ...prev, pool: shuffle(s.words) }));
  }

  const restart = () => {
    setState(makeInitialState(orderStats));
    setIdx(0);
    setPlaced([]);
    setSubmitted(false);
    setScore(0);
    setFinished(false);
  };

  const current = queue[idx];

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

  const submit = () => {
    if (submitted || placed.length !== current.words.length) return;
    setSubmitted(true);
    const isCorrect = placed.every((w, i) => w === current.words[i]);
    if (isCorrect) setScore((s) => s + 1);
    else {
      recordMistake({
        gameId: "order",
        questionRu: current.words.join(" "),
        questionLang: lang === "es" ? current.es : current.es,
        userAnswer: placed.join(" "),
        correctAnswer: current.words.join(" "),
        explanation: lang === "es"
          ? `Orden correcto: ${current.words.join(" ")}`
          : `Correct order: ${current.words.join(" ")}`,
      });
    }
    recordGameAttempt("order", current.id, isCorrect);
  };

  const next = () => {
    if (idx + 1 >= queue.length) {
      recordGame("order", score);
      setFinished(true);
    } else {
      const ni = idx + 1;
      setIdx(ni);
      resetQuestion(queue[ni]);
    }
  };

  if (finished) {
    return (
      <GameShell
        gameId="order"
        title={t("orderTitle", lang)}
        description={t("orderDesc", lang)}
        icon={BookOpen}
        totalQuestions={queue.length}
        currentQuestion={queue.length}
        score={score}
        onRestart={restart}
      >
        <GameResults
          score={score}
          total={queue.length}
          onRestart={restart}
          feedback={t("orderFeedback", lang)}
        />
      </GameShell>
    );
  }

  const caso = CASES.find((c) => c.id === current.caseUsed)!;
  const isCorrect =
    submitted &&
    placed.length === current.words.length &&
    placed.every((w, i) => w === current.words[i]);

  const status = submitted ? (isCorrect ? "correct" : "incorrect") : null;

  const pickedOrdering = pickOrdering(current, lang);

  return (
    <GameShell
      gameId="order"
      title={t("orderTitle", lang)}
      description={t("orderDesc", lang)}
      icon={BookOpen}
      totalQuestions={queue.length}
      currentQuestion={idx}
      score={score}
      onRestart={restart}
    >
      <div className="space-y-4">
        {/* Pista */}
        <div className="rounded-md bg-white/[0.02] border border-white/[0.08] p-3 flex items-center justify-between flex-wrap gap-2">
          <div className="text-sm">
            <span className="text-zinc-500">{t("translation", lang)}</span>{" "}
            <span className="text-zinc-200 italic">{pickedOrdering.es}</span>
          </div>
          <Badge variant="outline" className="bg-amber-500/15 text-amber-300 border-amber-500/30">
            {t("caseLabel", lang)} {caseName(caso, lang)}
          </Badge>
        </div>

        {/* Zona de construcción */}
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
                    submitted && correctAt(i, placed, current.words) && "border-emerald-500/40 bg-emerald-500/10 text-emerald-300",
                    submitted && !correctAt(i, placed, current.words) && "border-rose-500/40 bg-rose-500/10 text-rose-300 line-through"
                  )}
                >
                  {w}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Pool de palabras */}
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

        {/* Botón enviar */}
        {!submitted && placed.length === current.words.length && (
          <div className="flex justify-center">
            <Button onClick={submit} className="btn-amber border-transparent">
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

        {/* Feedback */}
        {submitted && (
          <AnswerFeedback
            status={status}
            correctAnswer={current.words.join(" ")}
            explanation={pickedOrdering.explanation}
            onNext={next}
          />
        )}
      </div>
    </GameShell>
  );
}

function correctAt(i: number, placed: string[], correct: string[]): boolean {
  return placed[i] === correct[i];
}
