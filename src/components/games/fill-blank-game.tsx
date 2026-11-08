"use client";

import { useState } from "react";
import { BookText } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { FILL_BLANKS, CASES, FillBlank } from "@/lib/russian-data";
import { HighlightEnding } from "@/components/shared/highlight";
import { GameShell, GameResults, AnswerFeedback, shuffle } from "./_shared";
import { useSrs } from "@/lib/store";
import { cn } from "@/lib/utils";

type Question = FillBlank;

const TOTAL = 10;

function makeQuestions(): Question[] {
  return shuffle(FILL_BLANKS).slice(0, Math.min(TOTAL, FILL_BLANKS.length));
}

export function FillBlankGame() {
  const { recordGame } = useSrs();
  const [questions, setQuestions] = useState<Question[]>(() => makeQuestions());
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const restart = () => {
    setQuestions(makeQuestions());
    setIdx(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  };

  const submit = (opt: string) => {
    if (selected) return;
    setSelected(opt);
    if (opt === questions[idx].answer) setScore((s) => s + 1);
  };

  const next = () => {
    if (idx + 1 >= questions.length) {
      recordGame("fill", score);
      setFinished(true);
    } else {
      setIdx((i) => i + 1);
      setSelected(null);
    }
  };

  if (questions.length === 0) {
    return <div className="text-center py-12 text-stone-500">Cargando…</div>;
  }

  if (finished) {
    return (
      <GameShell
        gameId="fill"
        title="Completar oraciones"
        description="Elige la forma declinada correcta para completar la oración."
        icon={BookText}
        totalQuestions={questions.length}
        currentQuestion={questions.length}
        score={score}
        onRestart={restart}
      >
        <GameResults
          score={score}
          total={questions.length}
          onRestart={restart}
          feedback="Consejo: identifica primero qué palabra rige el caso (verbo, preposición, construcción) y luego aplica la terminación."
        />
      </GameShell>
    );
  }

  const q = questions[idx];
  const caso = CASES.find((c) => c.id === q.caseUsed)!;
  const status =
    selected === null
      ? null
      : selected === q.answer
      ? "correct"
      : "incorrect";

  // Dividir el template por ___ para mostrar el hueco
  const parts = q.ruTemplate.split("___");

  return (
    <GameShell
      gameId="fill"
      title="Completar oraciones"
      description="Elige la forma declinada correcta para completar la oración."
      icon={BookText}
      totalQuestions={questions.length}
      currentQuestion={idx}
      score={score}
      onRestart={restart}
    >
      <div className="space-y-4">
        <div className="rounded-lg border border-stone-200 p-4 bg-white">
          <div className="flex items-center justify-between mb-3">
            <Badge variant="outline" className="text-xs">
              Nominativo: <span className="font-serif ml-1">{q.nominativeForm}</span>
            </Badge>
            <Badge variant="outline" className="bg-red-50 text-red-700 border-red-200">
              Respuesta: {caso.questions[0]?.ru}
            </Badge>
          </div>

          <div className="font-serif text-xl text-stone-900 py-3 leading-relaxed">
            {parts[0]}
            <span
              className={cn(
                "inline-block min-w-[120px] px-3 py-1 mx-1 rounded text-center align-middle border-2 border-dashed",
                selected
                  ? "border-red-400 bg-red-50 text-red-700"
                  : "border-stone-300 bg-stone-50 text-stone-400"
              )}
            >
              {selected ?? "?"}
            </span>
            {parts[1]}
          </div>

          <div className="text-sm text-stone-600 italic mt-3 pt-3 border-t border-stone-100">
            {q.es}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {q.options.map((opt) => {
            const isCorrect = opt === q.answer;
            const isPicked = opt === selected;
            return (
              <button
                key={opt}
                onClick={() => submit(opt)}
                disabled={!!selected}
                className={cn(
                  "rounded-md border-2 px-4 py-3 font-serif text-lg transition-all",
                  !selected && "border-stone-200 hover:border-red-300 hover:bg-red-50",
                  selected && isCorrect && "border-emerald-400 bg-emerald-50 text-emerald-800",
                  selected && isPicked && !isCorrect && "border-rose-400 bg-rose-50 text-rose-800",
                  selected && !isCorrect && !isPicked && "border-stone-200 opacity-50"
                )}
              >
                <HighlightEnding word={opt} base={q.nominativeForm} />
              </button>
            );
          })}
        </div>

        <AnswerFeedback
          status={status}
          correctAnswer={q.answer}
          explanation={`${caso.nameEs}: «${q.nominativeForm}» → «${q.answer}». Caso exigido por el contexto (${caso.shortEs}).`}
          onNext={next}
        />
      </div>
    </GameShell>
  );
}
