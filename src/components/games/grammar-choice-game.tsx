"use client";

import { useState, useEffect, useRef, useMemo } from "react";
import { LucideIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { GrammarChoiceTask } from "@/lib/book2-grammar-data";
import { GameShell, GameResults, AnswerFeedback, shuffle } from "./_shared";
import { useSrs } from "@/lib/store";
import { useLang } from "@/lib/i18n";
import { PlayButton } from "@/components/shared/play-button";
import { cn } from "@/lib/utils";

interface Props {
  gameId: string;
  titleEs: string;
  titleEn: string;
  descEs: string;
  descEn: string;
  icon: LucideIcon;
  data: GrammarChoiceTask[];
}

function makeQueue(
  data: GrammarChoiceTask[],
  stats: { practicedItemIds: string[]; itemAttempts: Record<string, number> }
): GrammarChoiceTask[] {
  return shuffle(data).sort((a, b) => {
    const aSeen = stats.practicedItemIds.includes(a.id);
    const bSeen = stats.practicedItemIds.includes(b.id);
    if (aSeen !== bSeen) return aSeen ? 1 : -1;
    return (stats.itemAttempts[a.id] ?? 0) - (stats.itemAttempts[b.id] ?? 0);
  });
}

export function GrammarChoiceGame({ gameId, titleEs, titleEn, descEs, descEn, icon: Icon, data }: Props) {
  const { recordGame, gameStats, recordGameAttempt, recordMistake } = useSrs();
  const { lang } = useLang();
  const stats = gameStats[gameId] ?? { practicedItemIds: [], itemAttempts: {}, itemCorrect: {} };

  const [queue, setQueue] = useState<GrammarChoiceTask[]>(() => makeQueue(data, stats));
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const current = queue[idx];
  // Mezclar las opciones por pregunta (no por cola): la posición correcta
  // nunca es fija. El valor correcto se compara por string.
  const opts = useMemo(() => (current ? shuffle(current.options) : []), [current]);
  const correctValue = current ? current.options[current.answer] : "";

  const restart = () => {
    setQueue(makeQueue(data, stats));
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
        gameId,
        questionRu: current.sentenceRu,
        questionLang: current.contextEs,
        userAnswer: opt,
        correctAnswer: correctValue,
        explanation: current.explanation,
      });
    }
    recordGameAttempt(gameId, current.id, isCorrect);
  };

  const next = () => {
    if (idx + 1 >= queue.length) {
      recordGame(gameId, score);
      setFinished(true);
    } else {
      setIdx(idx + 1);
      setSelected(null);
    }
  };

  const title = lang === "es" ? titleEs : titleEn;
  const desc = lang === "es" ? descEs : descEn;

  if (finished) {
    return (
      <GameShell gameId={gameId} title={title} description={desc} icon={Icon}
        totalQuestions={queue.length} currentQuestion={queue.length} score={score} onRestart={restart}>
        <GameResults score={score} total={queue.length} onRestart={restart}
          feedback={lang === "es" ? "Lee bien el contexto: la palabra clave («каждый день», «уже», «сейчас»…) decide la forma." : "Read the context: the key word decides the form."} />
      </GameShell>
    );
  }

  const status = selected !== null ? (selected === correctValue ? "correct" : "incorrect") : null;
  const parts = current.sentenceRu.split("___");

  return (
    <GameShell gameId={gameId} title={title} description={desc} icon={Icon}
      totalQuestions={queue.length} currentQuestion={idx} score={score} onRestart={restart}>
      <div className="space-y-4">
        {/* Contexto */}
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <Badge variant="outline" className="bg-amber-500/10 text-amber-300 border-amber-500/30 text-[10px]">
            Книга {current.book} · Урок {current.lesson}
          </Badge>
          <span className="text-xs text-zinc-500 italic">{current.contextEs}</span>
        </div>

        {/* Frase con hueco */}
        <div className="rounded-lg glass border-white/[0.08] p-4">
          <div className="flex items-start justify-between gap-3">
            <p className="font-serif text-xl text-zinc-100 leading-relaxed">
              {parts.map((part, i) => (
                <span key={i}>
                  {part}
                  {i < parts.length - 1 && (
                    <span className="inline-block mx-1 px-3 py-0.5 rounded bg-amber-500/15 border border-dashed border-amber-500/40 text-amber-400 text-base align-middle">
                      ?
                    </span>
                  )}
                </span>
              ))}
            </p>
            <PlayButton text={current.audioText} size="sm" variant="icon" labelEs="Escuchar" labelEn="Listen" />
          </div>
          <p className="text-xs text-zinc-500 italic mt-2">{current.sentenceEs}</p>
        </div>

        {/* Opciones */}
        <div className={cn("grid gap-2", opts.length === 2 ? "grid-cols-2" : "grid-cols-1")}>
          {opts.map((opt, i) => {
            const isPicked = opt === selected;
            const isAnswer = opt === correctValue;
            return (
              <button key={i} onClick={() => choose(opt)} disabled={selected !== null}
                className={cn(
                  "rounded-lg px-4 py-3 border transition-all font-serif text-xl text-center",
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
