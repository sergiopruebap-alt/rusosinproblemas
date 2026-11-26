"use client";

import { useState, useMemo } from "react";
import { MessagesSquare } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { DialogueTask, DialogueKind } from "@/lib/book1-data";
import { ALL_DIALOGUE as DIALOGUE_TASKS } from "@/lib/combined-exercises";
import { GameShell, GameResults, AnswerFeedback, shuffle } from "./_shared";
import { useSrs } from "@/lib/store";
import { useLang } from "@/lib/i18n";
import { PlayButton } from "@/components/shared/play-button";
import { cn } from "@/lib/utils";

const KIND_LABEL: Record<DialogueKind, { es: string; en: string }> = {
  complete: { es: "Completa el diálogo", en: "Complete the dialogue" },
  "correct-incorrect": { es: "¿Correcto o incorrecto?", en: "Correct or incorrect?" },
  "translation-tf": { es: "¿Traducción fiel?", en: "Faithful translation?" },
};

function makeQueue(stats: { practicedItemIds: string[]; itemAttempts: Record<string, number> }): DialogueTask[] {
  return shuffle(DIALOGUE_TASKS).sort((a, b) => {
    const aSeen = stats.practicedItemIds.includes(a.id);
    const bSeen = stats.practicedItemIds.includes(b.id);
    if (aSeen !== bSeen) return aSeen ? 1 : -1;
    return (stats.itemAttempts[a.id] ?? 0) - (stats.itemAttempts[b.id] ?? 0);
  });
}

export function DialogueGame() {
  const { recordGame, gameStats, recordGameAttempt, recordMistake } = useSrs();
  const { lang } = useLang();
  const stats = gameStats["dialogue"] ?? { practicedItemIds: [], itemAttempts: {}, itemCorrect: {} };

  const [queue, setQueue] = useState<DialogueTask[]>(() => makeQueue(stats));
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const current = queue[idx];
  // Mezclar las opciones por pregunta: la posición correcta nunca es fija.
  const opts = useMemo(() => (current ? shuffle(current.options) : []), [current]);
  const correctValue = current ? current.options[current.answer] : "";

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
        gameId: "dialogue",
        questionRu: current.promptRu,
        questionLang: current.contextEs,
        userAnswer: opt,
        correctAnswer: correctValue,
        explanation: current.explanation,
      });
    }
    recordGameAttempt("dialogue", current.id, isCorrect);
  };

  const next = () => {
    if (idx + 1 >= queue.length) {
      recordGame("dialogue", score);
      setFinished(true);
    } else {
      setIdx(idx + 1);
      setSelected(null);
    }
  };

  if (finished) {
    return (
      <GameShell gameId="dialogue"
        title={lang === "es" ? "Diálogos" : "Dialogues"}
        description={lang === "es" ? "Договорите — completa, juzga y traduce" : "Complete, judge and translate"}
        icon={MessagesSquare} totalQuestions={queue.length} currentQuestion={queue.length} score={score} onRestart={restart}>
        <GameResults score={score} total={queue.length} onRestart={restart}
          feedback={lang === "es" ? "Los distractores son trampas reales: género, caso, aspecto, preposición. ¡Dudar es señal de que aprendes!" : "Distractors are real traps: gender, case, aspect, preposition. Doubting means you're learning!"} />
      </GameShell>
    );
  }

  const status = selected !== null ? (selected === correctValue ? "correct" : "incorrect") : null;
  const kl = KIND_LABEL[current.kind];
  // El "hueco" se muestra con ___ ; para mostrarlo destacado reemplazamos ___ por un marcador
  const promptDisplay = current.kind === "complete"
    ? current.promptRu.split("___")
    : [current.promptRu];

  return (
    <GameShell gameId="dialogue"
      title={lang === "es" ? "Diálogos" : "Dialogues"}
      description={lang === "es" ? "Договорите — completa, juzga y traduce (Libro 1)" : "Complete, judge and translate (Book 1)"}
      icon={MessagesSquare} totalQuestions={queue.length} currentQuestion={idx} score={score} onRestart={restart}>
      <div className="space-y-4">
        {/* Contexto */}
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <Badge variant="outline" className="bg-amber-500/10 text-amber-300 border-amber-500/30 text-[10px]">
            Урок {current.lesson} · {lang === "es" ? kl.es : kl.en} · Книга {current.book ?? 1}
          </Badge>
          <span className="text-xs text-zinc-500 italic">{current.contextEs}</span>
        </div>

        {/* Frase a juzgar / completar */}
        <div className="rounded-lg glass border-white/[0.08] p-4">
          <div className="flex items-start justify-between gap-3">
            <p className="font-serif text-lg text-zinc-100 leading-relaxed">
              {promptDisplay.map((part, i) => (
                <span key={i}>
                  {part}
                  {i < promptDisplay.length - 1 && (
                    <span className="inline-block mx-1 px-3 py-0.5 rounded bg-amber-500/15 border border-dashed border-amber-500/40 text-amber-400 text-sm align-middle">
                      ?
                    </span>
                  )}
                </span>
              ))}
            </p>
            <PlayButton text={current.promptRu.replace(/___/g, "")} size="sm" variant="icon"
              labelEs="Escuchar" labelEn="Listen" />
          </div>
          {current.promptEs && (
            <p className="text-xs text-zinc-500 italic mt-2">{current.promptEs}</p>
          )}
        </div>

        {/* Opciones */}
        <div className={cn("grid gap-2", opts.length === 2 ? "grid-cols-2" : "grid-cols-1")}>
          {opts.map((opt, i) => {
            const isPicked = opt === selected;
            const isAnswer = opt === correctValue;
            return (
              <button key={i} onClick={() => choose(opt)} disabled={selected !== null}
                className={cn(
                  "rounded-lg px-4 py-2.5 border transition-all text-center",
                  opts.length === 2 ? "font-semibold" : "font-serif text-lg text-left",
                  selected === null && "border-white/[0.1] bg-white/[0.03] hover:bg-amber-500/10 hover:border-amber-500/30 text-zinc-100",
                  isPicked && isAnswer && "border-emerald-500/40 bg-emerald-500/10 text-emerald-200",
                  isPicked && !isAnswer && "border-rose-500/40 bg-rose-500/10 text-rose-200",
                  selected !== null && !isPicked && isAnswer && "border-emerald-500/30 bg-emerald-500/[0.06] text-emerald-300/90",
                  selected !== null && !isPicked && !isAnswer && "border-white/[0.06] bg-white/[0.02] text-zinc-500"
                )}>
                {opt}
              </button>
            );
          })}
        </div>

        {status && (
          <AnswerFeedback status={status} correctAnswer={correctValue}
            explanation={current.explanation} onNext={next} />
        )}
      </div>
    </GameShell>
  );
}
