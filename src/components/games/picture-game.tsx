"use client";

import { useState, useEffect, useRef } from "react";
import { MousePointerClick } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { PictureTask } from "@/lib/book1-data";
import { ALL_PICTURE as PICTURE_TASKS } from "@/lib/combined-exercises";
import { GameShell, GameResults, AnswerFeedback, shuffle } from "./_shared";
import { useSrs } from "@/lib/store";
import { useLang } from "@/lib/i18n";
import { useTTS } from "@/hooks/use-tts";
import { cn } from "@/lib/utils";

function makeQueue(stats: { practicedItemIds: string[]; itemAttempts: Record<string, number> }): PictureTask[] {
  return shuffle(PICTURE_TASKS).sort((a, b) => {
    const aSeen = stats.practicedItemIds.includes(a.id);
    const bSeen = stats.practicedItemIds.includes(b.id);
    if (aSeen !== bSeen) return aSeen ? 1 : -1;
    return (stats.itemAttempts[a.id] ?? 0) - (stats.itemAttempts[b.id] ?? 0);
  });
}

export function PictureGame() {
  const { recordGame, gameStats, recordGameAttempt, recordMistake } = useSrs();
  const { lang } = useLang();
  const { play } = useTTS();
  const stats = gameStats["picture"] ?? { practicedItemIds: [], itemAttempts: {}, itemCorrect: {} };

  const [queue, setQueue] = useState<PictureTask[]>(() => makeQueue(stats));
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [options, setOptions] = useState(() => {
    const t = queue[0];
    return shuffle([t.correct, ...t.distractors]);
  });
  const playedRef = useRef(false);

  const current = queue[idx];

  // Auto-reproducir la palabra al cargar
  useEffect(() => {
    if (current && !finished) {
      playedRef.current = false;
      const t = setTimeout(() => {
        if (!playedRef.current) {
          playedRef.current = true;
          play(current.audioText);
        }
      }, 300);
      return () => clearTimeout(t);
    }
  }, [current, finished, play]);

  const restart = () => {
    const q = makeQueue(stats);
    setQueue(q);
    setIdx(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
    setOptions(shuffle([q[0].correct, ...q[0].distractors]));
  };

  const choose = (i: number) => {
    if (selected !== null) return;
    setSelected(i);
    const picked = options[i];
    const isCorrect = picked.emoji === current.correct.emoji;
    if (isCorrect) setScore((s) => s + 1);
    else {
      recordMistake({
        gameId: "picture",
        questionRu: current.targetRu,
        questionLang: current.targetEs,
        userAnswer: picked.wordRu,
        correctAnswer: current.correct.wordRu,
        explanation: `«${current.targetRu}» = ${current.targetEs}`,
      });
    }
    recordGameAttempt("picture", current.id, isCorrect);
  };

  const next = () => {
    if (idx + 1 >= queue.length) {
      recordGame("picture", score);
      setFinished(true);
    } else {
      const ni = idx + 1;
      setIdx(ni);
      setSelected(null);
      setOptions(shuffle([queue[ni].correct, ...queue[ni].distractors]));
    }
  };

  if (finished) {
    return (
      <GameShell gameId="picture"
        title={lang === "es" ? "Señalar imágenes" : "Picture match"}
        description={lang === "es" ? "Покажите — identifica la escena" : "Identify the scene"}
        icon={MousePointerClick} totalQuestions={queue.length} currentQuestion={queue.length} score={score} onRestart={restart}>
        <GameResults score={score} total={queue.length} onRestart={restart}
          feedback={lang === "es" ? "Asociar sonido + imagen fija el vocabulario concreto." : "Linking sound + image fixes concrete vocabulary."} />
      </GameShell>
    );
  }

  const status = selected !== null
    ? (options[selected].emoji === current.correct.emoji ? "correct" : "incorrect")
    : null;

  return (
    <GameShell gameId="picture"
      title={lang === "es" ? "Señalar imágenes" : "Picture match"}
      description={lang === "es" ? "Покажите — identifica la escena correcta (Libro 1)" : "Identify the correct scene (Book 1)"}
      icon={MousePointerClick} totalQuestions={queue.length} currentQuestion={idx} score={score} onRestart={restart}>
      <div className="space-y-4">
        {/* Palabra a identificar */}
        <div className="rounded-lg glass border-white/[0.08] p-5 flex flex-col items-center gap-2 text-center">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-amber-500/15 text-amber-400 border border-amber-500/30">
            <MousePointerClick className="h-6 w-6 animate-pulse" />
          </div>
          <p className="text-sm text-zinc-400 max-w-md">
            {lang === "es"
              ? "Escucha la palabra y señala la imagen que la representa."
              : "Listen to the word and point to the matching image."}
          </p>
          <Button onClick={() => play(current.audioText)} size="sm" variant="outline"
            className="bg-white/[0.04] border-white/10 text-zinc-200 hover:bg-amber-500/10 hover:text-amber-300 hover:border-amber-500/30">
            <MousePointerClick className="h-4 w-4 mr-1" />
            {lang === "es" ? "Reproducir de nuevo" : "Play again"}
          </Button>
          <Badge variant="outline" className="bg-white/[0.04] border-white/10 text-zinc-400 text-[10px]">Книга {current.book ?? 1} · Урок {current.lesson}</Badge>
        </div>

        {/* Cuadrícula de imágenes */}
        <div className="grid grid-cols-2 gap-3">
          {options.map((opt, i) => {
            const isPicked = selected === i;
            const isAnswer = opt.emoji === current.correct.emoji;
            return (
              <button key={i} onClick={() => choose(i)} disabled={selected !== null}
                className={cn(
                  "rounded-xl border-2 p-5 flex flex-col items-center gap-2 transition-all min-h-[120px]",
                  selected === null && "border-white/[0.1] bg-white/[0.03] hover:bg-amber-500/10 hover:border-amber-500/40 hover:scale-[1.02]",
                  isPicked && isAnswer && "border-emerald-500/50 bg-emerald-500/10 scale-[1.02]",
                  isPicked && !isAnswer && "border-rose-500/50 bg-rose-500/10",
                  selected !== null && !isPicked && isAnswer && "border-emerald-500/40 bg-emerald-500/[0.06]",
                  selected !== null && !isPicked && !isAnswer && "border-white/[0.06] bg-white/[0.02] opacity-50"
                )}>
                <span className="text-5xl leading-none select-none">{opt.emoji}</span>
                {selected !== null && (
                  <span className="font-serif text-sm text-zinc-300">{opt.wordRu}</span>
                )}
              </button>
            );
          })}
        </div>

        {status && (
          <AnswerFeedback status={status} correctAnswer={current.audioText}
            explanation={`«${current.targetRu}» — ${current.targetEs}. La imagen correcta muestra: ${current.correct.wordRu}.`}
            onNext={next} />
        )}
      </div>
    </GameShell>
  );
}
