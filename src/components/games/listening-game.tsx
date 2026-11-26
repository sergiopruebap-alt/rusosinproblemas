"use client";

import { useState, useEffect, useRef, useMemo } from "react";
import { Headphones } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { ListeningTask, ListeningKind } from "@/lib/book1-data";
import { ALL_LISTENING as LISTENING_TASKS } from "@/lib/combined-exercises";
import { GameShell, GameResults, AnswerFeedback, shuffle } from "./_shared";
import { useSrs } from "@/lib/store";
import { useLang } from "@/lib/i18n";
import { useTTS } from "@/hooks/use-tts";
import { cn } from "@/lib/utils";

const KIND_LABEL: Record<ListeningKind, { es: string; en: string }> = {
  "what-heard": { es: "¿Qué oíste?", en: "What did you hear?" },
  "true-false": { es: "Verdadero / Falso", en: "True / False" },
  "missing-word": { es: "Palabra que falta", en: "Missing word" },
  translate: { es: "Traduce lo que oíste", en: "Translate what you heard" },
};

function makeQueue(stats: { practicedItemIds: string[]; itemAttempts: Record<string, number> }): ListeningTask[] {
  return shuffle(LISTENING_TASKS).sort((a, b) => {
    const aSeen = stats.practicedItemIds.includes(a.id);
    const bSeen = stats.practicedItemIds.includes(b.id);
    if (aSeen !== bSeen) return aSeen ? 1 : -1;
    return (stats.itemAttempts[a.id] ?? 0) - (stats.itemAttempts[b.id] ?? 0);
  });
}

export function ListeningGame() {
  const { recordGame, gameStats, recordGameAttempt, recordMistake } = useSrs();
  const { lang } = useLang();
  const { play } = useTTS();
  const stats = gameStats["listening"] ?? { practicedItemIds: [], itemAttempts: {}, itemCorrect: {} };

  const [queue, setQueue] = useState<ListeningTask[]>(() => makeQueue(stats));
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const playedOnceRef = useRef(false);

  const current = queue[idx];
  // Mezclar las opciones por pregunta: la posición correcta nunca es fija.
  const opts = useMemo(() => (current ? shuffle(current.options) : []), [current]);
  const correctValue = current ? current.options[current.answer] : "";

  // Auto-reproducir el audio al cargar cada pregunta.
  useEffect(() => {
    if (current && !finished) {
      playedOnceRef.current = false;
      const t = setTimeout(() => {
        if (!playedOnceRef.current) {
          playedOnceRef.current = true;
          play(current.audioText);
        }
      }, 350);
      return () => clearTimeout(t);
    }
  }, [current, finished, play]);

  const restart = () => {
    setQueue(makeQueue(stats));
    setIdx(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  };

  const choose = (opt: string) => {
    if (selected !== null) return;
    setSelected(opt);
    const isCorrect = opt === correctValue;
    if (isCorrect) setScore((s) => s + 1);
    else {
      recordMistake({
        gameId: "listening",
        questionRu: current.audioText,
        questionLang: current.questionEs,
        userAnswer: opt,
        correctAnswer: correctValue,
        explanation: current.explanation,
      });
    }
    recordGameAttempt("listening", current.id, isCorrect);
  };

  const next = () => {
    if (idx + 1 >= queue.length) {
      recordGame("listening", score);
      setFinished(true);
    } else {
      setIdx(idx + 1);
      setSelected(null);
    }
  };

  const replay = () => play(current.audioText);

  if (finished) {
    return (
      <GameShell
        gameId="listening"
        title={lang === "es" ? "Escucha y responde" : "Listen and answer"}
        description={lang === "es" ? "Прослушайте — comprensión auditiva" : "Listening comprehension"}
        icon={Headphones}
        totalQuestions={queue.length}
        currentQuestion={queue.length}
        score={score}
        onRestart={restart}
      >
        <GameResults score={score} total={queue.length} onRestart={restart}
          feedback={lang === "es" ? "Repite el juego: la discriminación auditiva mejora con la repetición." : "Replay: listening discrimination improves with repetition."} />
      </GameShell>
    );
  }

  const status = selected !== null ? (selected === correctValue ? "correct" : "incorrect") : null;
  const kl = KIND_LABEL[current.kind];

  return (
    <GameShell
      gameId="listening"
      title={lang === "es" ? "Escucha y responde" : "Listen and answer"}
      description={lang === "es" ? "Прослушайте — comprensión auditiva (Libro 1)" : "Listening comprehension (Book 1)"}
      icon={Headphones}
      totalQuestions={queue.length}
      currentQuestion={idx}
      score={score}
      onRestart={restart}
    >
      <div className="space-y-4">
        {/* Reproductor de audio */}
        <div className="rounded-lg glass border-white/[0.08] p-6 flex flex-col items-center gap-3 text-center">
          <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-amber-500/15 text-amber-400 border border-amber-500/30">
            <Headphones className="h-7 w-7 animate-pulse" />
          </div>
          <p className="text-sm text-zinc-400 max-w-md">
            {current.questionEs}
          </p>
          <Button onClick={replay} size="sm" className="btn-amber border-transparent">
            <Headphones className="h-4 w-4 mr-1" />
            {lang === "es" ? "Reproducir de nuevo" : "Play again"}
          </Button>
          <Badge variant="outline" className="bg-white/[0.04] border-white/10 text-zinc-400 text-[10px]">
            Урок {current.lesson} · {lang === "es" ? kl.es : kl.en} · Книга {current.book ?? 1}
          </Badge>
        </div>

        {/* Opciones */}
        <div className="grid gap-2">
          {opts.map((opt, i) => {
            const isPicked = opt === selected;
            const isAnswer = opt === correctValue;
            return (
              <button
                key={i}
                onClick={() => choose(opt)}
                disabled={selected !== null}
                className={cn(
                  "text-left rounded-lg px-4 py-3 border transition-all font-serif text-lg",
                  selected === null && "border-white/[0.1] bg-white/[0.03] hover:bg-amber-500/10 hover:border-amber-500/30 text-zinc-100",
                  isPicked && isAnswer && "border-emerald-500/40 bg-emerald-500/10 text-emerald-200",
                  isPicked && !isAnswer && "border-rose-500/40 bg-rose-500/10 text-rose-200",
                  selected !== null && !isPicked && isAnswer && "border-emerald-500/30 bg-emerald-500/[0.06] text-emerald-300/90",
                  selected !== null && !isPicked && !isAnswer && "border-white/[0.06] bg-white/[0.02] text-zinc-500"
                )}
              >
                {opt}
              </button>
            );
          })}
        </div>

        {status && (
          <AnswerFeedback
            status={status}
            correctAnswer={current.audioText}
            explanation={`${lang === "es" ? "Respuesta correcta" : "Correct answer"}: ${correctValue}. ${current.explanation}`}
            onNext={next}
          />
        )}
      </div>
    </GameShell>
  );
}
