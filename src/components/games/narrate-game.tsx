"use client";

import { useState } from "react";
import { MessageSquareQuote } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { NarrateTask } from "@/lib/book1-data";
import { ALL_NARRATE as NARRATE_TASKS } from "@/lib/combined-exercises";
import { GameShell, GameResults, AnswerFeedback, shuffle } from "./_shared";
import { useSrs } from "@/lib/store";
import { useLang } from "@/lib/i18n";
import { PlayButton } from "@/components/shared/play-button";
import { cn } from "@/lib/utils";

function makeQueue(stats: { practicedItemIds: string[]; itemAttempts: Record<string, number> }): NarrateTask[] {
  return shuffle(NARRATE_TASKS).sort((a, b) => {
    const aSeen = stats.practicedItemIds.includes(a.id);
    const bSeen = stats.practicedItemIds.includes(b.id);
    if (aSeen !== bSeen) return aSeen ? 1 : -1;
    return (stats.itemAttempts[a.id] ?? 0) - (stats.itemAttempts[b.id] ?? 0);
  });
}

export function NarrateGame() {
  const { recordGame, gameStats, recordGameAttempt, recordMistake } = useSrs();
  const { lang } = useLang();
  const stats = gameStats["narrate"] ?? { practicedItemIds: [], itemAttempts: {}, itemCorrect: {} };

  const [queue, setQueue] = useState<NarrateTask[]>(() => makeQueue(stats));
  const [idx, setIdx] = useState(0);
  const [placed, setPlaced] = useState<string[]>([]);
  const [pool, setPool] = useState<string[]>(() => shuffle([...queue[0].paraphraseWords, ...queue[0].distractors]));
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const current = queue[idx];

  const resetQuestion = (s: NarrateTask) => {
    setPlaced([]);
    setSubmitted(false);
    setPool(shuffle([...s.paraphraseWords, ...s.distractors]));
  };

  const restart = () => {
    const q = makeQueue(stats);
    setQueue(q);
    setIdx(0);
    setPlaced([]);
    setSubmitted(false);
    setPool(shuffle([...q[0].paraphraseWords, ...q[0].distractors]));
    setScore(0);
    setFinished(false);
  };

  const placeWord = (w: string, fromIdx: number) => {
    if (submitted) return;
    setPlaced((p) => [...p, w]);
    setPool((prev) => prev.filter((_, i) => i !== fromIdx));
  };

  const removePlaced = (i: number) => {
    if (submitted) return;
    const w = placed[i];
    setPlaced((p) => p.filter((_, idx) => idx !== i));
    setPool((prev) => [...prev, w]);
  };

  const submit = () => {
    if (submitted || placed.length !== current.paraphraseWords.length) return;
    setSubmitted(true);
    const isCorrect = placed.every((w, i) => w === current.paraphraseWords[i]);
    if (isCorrect) setScore((s) => s + 1);
    else {
      recordMistake({
        gameId: "narrate",
        questionRu: current.sourceRu,
        questionLang: current.sourceEs,
        userAnswer: placed.join(" "),
        correctAnswer: current.paraphraseWords.join(" "),
        explanation: current.explanation,
      });
    }
    recordGameAttempt("narrate", current.id, isCorrect);
  };

  const next = () => {
    if (idx + 1 >= queue.length) {
      recordGame("narrate", score);
      setFinished(true);
    } else {
      const ni = idx + 1;
      setIdx(ni);
      resetQuestion(queue[ni]);
    }
  };

  if (finished) {
    return (
      <GameShell gameId="narrate"
        title={lang === "es" ? "Narrar y contar" : "Retell"}
        description={lang === "es" ? "Расскажите — re-narra con paráfrasis (anti-trampa)" : "Retell with paraphrase (anti-cheat)"}
        icon={MessageSquareQuote} totalQuestions={queue.length} currentQuestion={queue.length} score={score} onRestart={restart}>
        <GameResults score={score} total={queue.length} onRestart={restart}
          feedback={lang === "es" ? "La paráfrasis usa sinónimos y otro orden: entender el sentido, no memorizar palabras." : "Paraphrase uses synonyms and reordering: understand meaning, don't memorize."} />
      </GameShell>
    );
  }

  const isCorrect = submitted && placed.every((w, i) => w === current.paraphraseWords[i]);
  const status = submitted ? (isCorrect ? "correct" : "incorrect") : null;
  const correctParaphrase = current.paraphraseWords.join(" ");

  return (
    <GameShell gameId="narrate"
      title={lang === "es" ? "Narrar y contar" : "Retell"}
      description={lang === "es" ? "Расскажите — re-narra con paráfrasis (anti-trampa)" : "Retell with paraphrase (anti-cheat)"}
      icon={MessageSquareQuote} totalQuestions={queue.length} currentQuestion={idx} score={score} onRestart={restart}>
      <div className="space-y-4">
        {/* Texto original (lo que lees) */}
        <div className="rounded-md bg-white/[0.02] border border-white/[0.08] p-3">
          <div className="text-[10px] uppercase tracking-wide text-zinc-500 mb-1">
            {lang === "es" ? "Texto original (léelo)" : "Source text (read it)"}
          </div>
          <div className="flex items-start justify-between gap-2">
            <p className="font-serif text-lg text-zinc-100 leading-snug">{current.sourceRu}</p>
            <PlayButton text={current.sourceRu} size="sm" variant="icon" labelEs="Escuchar" labelEn="Listen" />
          </div>
          <p className="text-xs text-zinc-500 italic mt-1">{current.sourceEs}</p>
        </div>

        {/* Objetivo: la paráfrasis en español */}
        <div className="rounded-md bg-amber-500/[0.06] border border-amber-500/20 p-3">
          <div className="text-[10px] uppercase tracking-wide text-amber-400/70 mb-1">
            {lang === "es" ? "Cuenta lo mismo con tus palabras →" : "Retell it in your own words →" }
          </div>
          <p className="text-sm text-amber-200">{current.paraphraseEs}</p>
          <p className="text-[10px] text-zinc-500 mt-1 italic">
            {lang === "es"
              ? "Construye esta paráfrasis en ruso. ¡Atención: las palabras NO son las del original!"
              : "Build this paraphrase in Russian. The words are NOT the original ones!"}
          </p>
        </div>

        {/* Zona de construcción */}
        <div className="rounded-lg border-2 border-dashed border-white/[0.12] p-4 min-h-[70px] bg-white/[0.02]">
          {placed.length === 0 ? (
            <div className="text-center text-zinc-500 text-sm py-2">
              {lang === "es" ? "Coloca aquí las palabras en orden" : "Place the words in order here"}
            </div>
          ) : (
            <div className="flex flex-wrap gap-2 justify-center">
              {placed.map((w, i) => (
                <button key={`${w}-${i}`} onClick={() => removePlaced(i)} disabled={submitted}
                  className={cn(
                    "rounded-md px-3 py-1.5 font-serif text-lg border-2 transition-all",
                    !submitted && "border-amber-500/30 bg-amber-500/[0.12] text-amber-200 hover:bg-amber-500/20",
                    submitted && w === current.paraphraseWords[i] && "border-emerald-500/40 bg-emerald-500/10 text-emerald-300",
                    submitted && w !== current.paraphraseWords[i] && "border-rose-500/40 bg-rose-500/10 text-rose-300 line-through"
                  )}>
                  {w}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Pool */}
        {pool.length > 0 && (
          <div className="flex flex-wrap gap-2 justify-center">
            {pool.map((w, i) => (
              <button key={`${w}-${i}`} onClick={() => placeWord(w, i)} disabled={submitted}
                className="rounded-md px-3 py-1.5 font-serif text-lg border border-white/[0.12] bg-white/[0.04] text-zinc-200 hover:bg-white/[0.08] hover:border-amber-500/30 transition-all">
                {w}
              </button>
            ))}
          </div>
        )}

        {pool.length === 0 && placed.length === current.paraphraseWords.length && !submitted && (
          <div className="flex justify-center">
            <Button onClick={submit} className="btn-amber border-transparent">
              {lang === "es" ? "Comprobar" : "Check"}
            </Button>
          </div>
        )}

        {status && (
          <AnswerFeedback status={status} correctAnswer={correctParaphrase}
            explanation={current.explanation} onNext={next} />
        )}
      </div>
    </GameShell>
  );
}
