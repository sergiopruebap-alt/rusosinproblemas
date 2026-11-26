"use client";

import { useState, useMemo } from "react";
import { BookText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { ReadingCompText } from "@/lib/book1-data";
import { ALL_READING_COMP as READING_COMP_TEXTS } from "@/lib/combined-exercises";
import { GameShell, GameResults, AnswerFeedback, shuffle } from "./_shared";
import { useSrs } from "@/lib/store";
import { useLang } from "@/lib/i18n";
import { useTTS } from "@/hooks/use-tts";
import { PlayButton } from "@/components/shared/play-button";
import { cn } from "@/lib/utils";

// Cola plana: cada elemento es { texto, índice de pregunta }
interface QItem { text: ReadingCompText; qIdx: number; }

function makeQueue(stats: { practicedItemIds: string[]; itemAttempts: Record<string, number> }): QItem[] {
  const items: QItem[] = [];
  for (const text of shuffle(READING_COMP_TEXTS)) {
    text.questions.forEach((_, qi) => items.push({ text, qIdx: qi }));
  }
  // Ordenar: textos no practicados primero
  return items.sort((a, b) => {
    const aSeen = stats.practicedItemIds.includes(a.text.id);
    const bSeen = stats.practicedItemIds.includes(b.text.id);
    if (aSeen !== bSeen) return aSeen ? 1 : -1;
    return 0;
  });
}

export function ReadingCompGame() {
  const { recordGame, gameStats, recordGameAttempt, recordMistake, showTranslations } = useSrs();
  const { lang } = useLang();
  const { play } = useTTS();
  const stats = gameStats["reading-comp"] ?? { practicedItemIds: [], itemAttempts: {}, itemCorrect: {} };

  const [queue, setQueue] = useState<QItem[]>(() => makeQueue(stats));
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const item = queue[idx];
  const current = item?.text.questions[item.qIdx];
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
        gameId: "reading-comp",
        questionRu: item.text.textRu,
        questionLang: current.qEs,
        userAnswer: opt,
        correctAnswer: correctValue,
        explanation: current.explanationEs,
      });
    }
    recordGameAttempt("reading-comp", `${item.text.id}-q${item.qIdx}`, isCorrect);
  };

  const next = () => {
    if (idx + 1 >= queue.length) {
      recordGame("reading-comp", score);
      setFinished(true);
    } else {
      setIdx(idx + 1);
      setSelected(null);
    }
  };

  if (finished) {
    return (
      <GameShell gameId="reading-comp"
        title={lang === "es" ? "Comprensión lectora" : "Reading comprehension"}
        description={lang === "es" ? "Ответьте на вопросы — lee y responde (Libro 1)" : "Read and answer (Book 1)"}
        icon={BookText} totalQuestions={queue.length} currentQuestion={queue.length} score={score} onRestart={restart}>
        <GameResults score={score} total={queue.length} onRestart={restart}
          feedback={lang === "es" ? "Lee el texto antes de responder: las trampas están en los detalles." : "Read carefully: traps hide in details."} />
      </GameShell>
    );
  }

  const status = selected !== null ? (selected === correctValue ? "correct" : "incorrect") : null;
  const isNewText = idx === 0 || queue[idx - 1].text.id !== item.text.id;

  return (
    <GameShell gameId="reading-comp"
      title={lang === "es" ? "Comprensión lectora" : "Reading comprehension"}
      description={lang === "es" ? "Ответьте на вопросы — lee y responde (Libro 1)" : "Read and answer (Book 1)"}
      icon={BookText} totalQuestions={queue.length} currentQuestion={idx} score={score} onRestart={restart}>
      <div className="space-y-4">
        {/* Texto de lectura */}
        <div className="rounded-lg glass border-white/[0.08] p-4 space-y-2">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <h3 className="font-serif text-lg text-amber-300 flex items-center gap-2">
              <BookText className="h-4 w-4" /> {item.text.title}
            </h3>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="bg-amber-500/10 text-amber-300 border-amber-500/30 text-[10px]">Книга {item.text.book ?? 1} · Урок {item.text.lesson}</Badge>
              <PlayButton text={item.text.textRu.split("||").join(" ")} size="sm" variant="icon"
                labelEs="Escuchar texto" labelEn="Listen to text" />
            </div>
          </div>
          <div className="space-y-1.5">
            {item.text.textRu.split("||").map((line, i) => (
              <p key={i} className="font-serif text-[15px] leading-relaxed text-zinc-100">{line.trim()}</p>
            ))}
          </div>
          {showTranslations && (
            <div className="pt-2 border-t border-white/[0.06] space-y-1">
              {item.text.textEs.split("||").map((line, i) => (
                <p key={i} className="text-xs text-zinc-500 italic leading-relaxed">{line.trim()}</p>
              ))}
            </div>
          )}
        </div>

        {/* Pregunta */}
        {isNewText && (
          <div className="text-xs text-zinc-500 italic">{lang === "es" ? "Nuevo texto — léelo antes de responder." : "New text — read it before answering."}</div>
        )}
        <div className="rounded-md bg-amber-500/[0.06] border border-amber-500/20 p-3">
          <p className="font-medium text-zinc-100">
            <span className="text-amber-400 mr-1.5">{item.qIdx + 1}.</span>
            {current.qEs}
          </p>
        </div>

        {/* Opciones */}
        <div className="grid gap-2">
          {opts.map((opt, i) => {
            const isPicked = opt === selected;
            const isAnswer = opt === correctValue;
            return (
              <button key={i} onClick={() => choose(opt)} disabled={selected !== null}
                className={cn(
                  "text-left rounded-lg px-4 py-2.5 border transition-all text-[15px]",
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
            explanation={current.explanationEs} onNext={next} />
        )}
      </div>
    </GameShell>
  );
}
