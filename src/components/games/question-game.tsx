"use client";

import { useState } from "react";
import { Trophy } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { SENTENCES, CASES, PracticeSentence } from "@/lib/russian-data";
import { HighlightText } from "@/components/shared/highlight";
import { GameShell, GameResults, AnswerFeedback, shuffle } from "./_shared";
import { useSrs } from "@/lib/store";
import { cn } from "@/lib/utils";

interface QuestionOption {
  ru: string;
  es: string;
}
interface Question {
  sentence: PracticeSentence;
  options: QuestionOption[];
  correct: string; // ru
}

const TOTAL = 10;

const ALL_QUESTIONS: { ru: string; es: string }[] = [
  { ru: "Кто?", es: "¿Quién?" },
  { ru: "Что?", es: "¿Qué?" },
  { ru: "Кого?", es: "¿A quién? / ¿De quién?" },
  { ru: "Чего?", es: "¿De qué?" },
  { ru: "Кому?", es: "¿A quién / para quién?" },
  { ru: "Чему?", es: "¿A qué / para qué?" },
  { ru: "Кем?", es: "¿Con quién?" },
  { ru: "Чем?", es: "¿Con qué?" },
  { ru: "О ком?", es: "¿Sobre quién?" },
  { ru: "О чём?", es: "¿Sobre qué?" },
  { ru: "Где?", es: "¿Dónde?" },
  { ru: "Куда?", es: "¿A dónde?" },
  { ru: "Откуда?", es: "¿De dónde?" },
];

// Mapeamos cada sentencia a su "pregunta" ya guardada; pero permitimos
// distractores del pool global para variedad.
function makeQuestions(): Question[] {
  const qs: Question[] = [];
  const used = new Set<string>();
  for (const s of shuffle(SENTENCES)) {
    if (used.has(s.id) || qs.length >= TOTAL) continue;
    used.add(s.id);

    const correctRu = s.question.split(" ")[0]; // "Что?" → "Что?"
    const correct = ALL_QUESTIONS.find(
      (q) => q.ru.replace(/[?.!]/g, "") === correctRu.replace(/[?.!]/g, "")
    ) ?? { ru: s.question, es: "" };

    const distractores = shuffle(
      ALL_QUESTIONS.filter((q) => q.ru !== correct.ru)
    ).slice(0, 3);
    const options = shuffle([correct, ...distractores]);
    qs.push({ sentence: s, options, correct: correct.ru });
  }
  return qs;
}

export function QuestionGame() {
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
    if (opt === questions[idx].correct) setScore((s) => s + 1);
  };

  const next = () => {
    if (idx + 1 >= questions.length) {
      recordGame("question", score);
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
        gameId="question"
        title="¿A qué pregunta responde?"
        description="Cada caso responde a una pregunta: ¿Кто? ¿Что? ¿Кому? ¿С кем? Decide cuál."
        icon={Trophy}
        totalQuestions={questions.length}
        currentQuestion={questions.length}
        score={score}
        onRestart={restart}
      >
        <GameResults
          score={score}
          total={questions.length}
          onRestart={restart}
          feedback="Consejo: memoriza las preguntas de cada caso (¿Кто? ¿Что? = nominativo / acusativo animado, ¿Кому? = dativo, ¿С кем? = instrumental…)."
        />
      </GameShell>
    );
  }

  const q = questions[idx];
  const caso = CASES.find((c) => c.id === q.sentence.caseUsed)!;
  const correctOpt = q.options.find((o) => o.ru === q.correct)!;
  const status =
    selected === null ? null : selected === q.correct ? "correct" : "incorrect";

  return (
    <GameShell
      gameId="question"
      title="¿A qué pregunta responde?"
      description="Cada caso responde a una pregunta: ¿Кто? ¿Что? ¿Кому? ¿С кем? Decide cuál."
      icon={Trophy}
      totalQuestions={questions.length}
      currentQuestion={idx}
      score={score}
      onRestart={restart}
    >
      <div className="space-y-4">
        <div className="rounded-lg border border-stone-200 p-5 bg-white">
          <div className="text-xs text-stone-500 mb-2 text-center">Oración:</div>
          <div className="font-serif text-2xl text-stone-900 text-center leading-relaxed">
            <HighlightText
              text={q.sentence.ru}
              highlight={q.sentence.highlight}
              highlightClassName="text-red-700 font-bold underline decoration-red-300 underline-offset-4"
            />
          </div>
          <div className="text-sm text-stone-600 italic mt-3 pt-3 border-t border-stone-100 text-center">
            {q.sentence.es}
          </div>
        </div>

        <div className="text-center text-sm text-stone-700">
          ¿A qué <span className="font-medium text-red-700">pregunta</span> responde la palabra resaltada?
        </div>

        <div className="grid grid-cols-2 gap-2">
          {q.options.map((opt) => {
            const isCorrect = opt.ru === q.correct;
            const isPicked = opt.ru === selected;
            return (
              <button
                key={opt.ru}
                onClick={() => submit(opt.ru)}
                disabled={!!selected}
                className={cn(
                  "rounded-md border-2 p-3 text-center transition-all",
                  !selected && "border-stone-200 hover:border-red-300 hover:bg-red-50",
                  selected && isCorrect && "border-emerald-400 bg-emerald-50",
                  selected && isPicked && !isCorrect && "border-rose-400 bg-rose-50",
                  selected && !isCorrect && !isPicked && "border-stone-200 opacity-50"
                )}
              >
                <div className="font-serif text-lg font-bold text-stone-900">
                  {opt.ru}
                </div>
                <div className="text-xs text-stone-500 mt-0.5">{opt.es}</div>
              </button>
            );
          })}
        </div>

        <AnswerFeedback
          status={status}
          correctAnswer={`${correctOpt.ru} (${correctOpt.es})`}
          explanation={`La palabra resaltada «${q.sentence.highlight.join(", ")}» responde a ${correctOpt.ru} ${correctOpt.es}. Por eso está en ${caso.nameEs}.`}
          onNext={next}
        />
      </div>
    </GameShell>
  );
}
