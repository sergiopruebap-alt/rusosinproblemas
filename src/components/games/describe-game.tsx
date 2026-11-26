"use client";

import { useState, useMemo } from "react";
import { Image as ImageIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { DescribeTask } from "@/lib/book1-data";
import { ALL_DESCRIBE as DESCRIBE_TASKS } from "@/lib/combined-exercises";
import { GameShell, GameResults, AnswerFeedback, shuffle } from "./_shared";
import { useSrs } from "@/lib/store";
import { useLang } from "@/lib/i18n";
import { useTTS } from "@/hooks/use-tts";
import { cn } from "@/lib/utils";

// Cola plana: cada paso es una "pregunta"
interface DItem { task: DescribeTask; stepIdx: number; }

function makeQueue(stats: { practicedItemIds: string[]; itemAttempts: Record<string, number> }): DItem[] {
  const items: DItem[] = [];
  for (const task of shuffle(DESCRIBE_TASKS)) {
    task.steps.forEach((_, si) => items.push({ task, stepIdx: si }));
  }
  return items.sort((a, b) => {
    const aSeen = stats.practicedItemIds.includes(a.task.id);
    const bSeen = stats.practicedItemIds.includes(b.task.id);
    if (aSeen !== bSeen) return aSeen ? 1 : -1;
    return 0;
  });
}

export function DescribeGame() {
  const { recordGame, gameStats, recordGameAttempt, recordMistake } = useSrs();
  const { lang } = useLang();
  const { play } = useTTS();
  const stats = gameStats["describe"] ?? { practicedItemIds: [], itemAttempts: {}, itemCorrect: {} };

  const [queue, setQueue] = useState<DItem[]>(() => makeQueue(stats));
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const item = queue[idx];
  const task = item?.task;
  const step = task?.steps[item.stepIdx];
  // Mezclar las opciones por paso: la posición correcta nunca es fija.
  const opts = useMemo(() => (step ? shuffle(step.options) : []), [step]);
  const correctValue = step ? step.options[step.answer] : "";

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
        gameId: "describe",
        questionRu: task.sceneLabelRu,
        questionLang: step.promptEs,
        userAnswer: opt,
        correctAnswer: correctValue,
        explanation: step.explanation,
      });
    }
    recordGameAttempt("describe", `${task.id}-s${item.stepIdx}`, isCorrect);
  };

  const next = () => {
    if (idx + 1 >= queue.length) {
      recordGame("describe", score);
      setFinished(true);
    } else {
      setIdx(idx + 1);
      setSelected(null);
    }
  };

  if (finished) {
    return (
      <GameShell gameId="describe"
        title={lang === "es" ? "Describir" : "Describe"}
        description={lang === "es" ? "Опишите — describe la escena paso a paso" : "Describe the scene step by step"}
        icon={ImageIcon} totalQuestions={queue.length} currentQuestion={queue.length} score={score} onRestart={restart}>
        <GameResults score={score} total={queue.length} onRestart={restart}
          feedback={lang === "es" ? "Construir la oración fragmento a fragmento fija el vocabulario en contexto." : "Building the sentence piece by piece fixes vocabulary in context."} />
      </GameShell>
    );
  }

  const status = selected !== null ? (selected === correctValue ? "correct" : "incorrect") : null;
  // Oración construida hasta ahora (respuestas correctas de pasos previos)
  const builtSoFar = task.steps.slice(0, item.stepIdx).map((s) => s.options[s.answer]);

  // Cuando es el último paso y se responde, mostrar la oración final completa
  const isLastStep = item.stepIdx === task.steps.length - 1;
  const showFinal = isLastStep && selected !== null;

  return (
    <GameShell gameId="describe"
      title={lang === "es" ? "Describir" : "Describe"}
      description={lang === "es" ? "Опишите — describe la escena paso a paso (Libro 1)" : "Describe the scene step by step (Book 1)"}
      icon={ImageIcon} totalQuestions={queue.length} currentQuestion={idx} score={score} onRestart={restart}>
      <div className="space-y-4">
        {/* Escena visual */}
        <div className="rounded-lg glass border-white/[0.08] p-5 flex flex-col items-center gap-2 text-center">
          <div className="text-6xl leading-none select-none">{task.sceneEmoji}</div>
          <Badge variant="outline" className="bg-white/[0.04] border-white/10 text-zinc-400 text-[10px]">Книга {task.book ?? 1} · Урок {task.lesson}</Badge>
        </div>

        {/* Construcción progresiva: lo que ya se ha formado */}
        {builtSoFar.length > 0 && (
          <div className="rounded-md bg-emerald-500/[0.06] border border-emerald-500/20 p-3">
            <div className="text-[10px] uppercase tracking-wide text-emerald-400/70 mb-1">
              {lang === "es" ? "Lo que llevas construido" : "Built so far"}
            </div>
            <p className="font-serif text-base text-emerald-100 flex flex-wrap gap-x-1">
              {builtSoFar.map((frag, i) => <span key={i}>{frag}</span>)}
            </p>
          </div>
        )}

        {/* Prompt del paso actual */}
        <div className="rounded-md bg-amber-500/[0.06] border border-amber-500/20 p-3">
          <p className="text-sm text-amber-100">{step.promptEs}</p>
        </div>

        {/* Opciones */}
        <div className="grid gap-2">
          {opts.map((opt, i) => {
            const isPicked = opt === selected;
            const isAnswer = opt === correctValue;
            return (
              <button key={i} onClick={() => choose(opt)} disabled={selected !== null}
                className={cn(
                  "text-left rounded-lg px-4 py-2.5 border transition-all font-serif text-lg",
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

        {/* Oración final completa al terminar la escena */}
        {showFinal && (
          <div className="rounded-lg bg-gradient-to-br from-amber-500/10 to-amber-500/[0.03] border border-amber-500/30 p-4 text-center animate-scale-in">
            <div className="text-[10px] uppercase tracking-wide text-amber-400/70 mb-1">
              {lang === "es" ? "Oración completa" : "Full sentence"}
            </div>
            <button onClick={() => play(task.finalSentenceRu)} className="font-serif text-lg text-amber-100 leading-snug">
              {task.finalSentenceRu}
            </button>
            <p className="text-xs text-zinc-400 italic mt-1">{task.finalSentenceEs}</p>
          </div>
        )}

        {status && (
          <AnswerFeedback status={status} correctAnswer={step.options[step.answer]}
            explanation={step.explanation} onNext={next} />
        )}
      </div>
    </GameShell>
  );
}
