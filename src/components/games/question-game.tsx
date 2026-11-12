"use client";

import { useState } from "react";
import { Trophy } from "lucide-react";
import { SENTENCES, CASES, PracticeSentence } from "@/lib/russian-data";
import { HighlightText } from "@/components/shared/highlight";
import { GameShell, GameResults, AnswerFeedback, shuffle } from "./_shared";
import { useSrs } from "@/lib/store";
import { useLang, t, Lang } from "@/lib/i18n";
import { pickSentence, caseName } from "@/lib/i18n-data";
import { cn } from "@/lib/utils";

interface QuestionOption {
  ru: string;
  es: string;
  en: string;
}
interface Question {
  sentence: PracticeSentence;
  options: QuestionOption[];
  correct: string; // ru
}

const TOTAL = 10;

const ALL_QUESTIONS: QuestionOption[] = [
  { ru: "Кто?", es: "¿Quién?", en: "Who?" },
  { ru: "Что?", es: "¿Qué?", en: "What?" },
  { ru: "Кого?", es: "¿A quién? / ¿De quién?", en: "Whom? / Whose?" },
  { ru: "Чего?", es: "¿De qué?", en: "Of what?" },
  { ru: "Кому?", es: "¿A quién / para quién?", en: "To whom / for whom?" },
  { ru: "Чему?", es: "¿A qué / para qué?", en: "To what / for what?" },
  { ru: "Кем?", es: "¿Con quién?", en: "With whom?" },
  { ru: "Чем?", es: "¿Con qué?", en: "With what?" },
  { ru: "О ком?", es: "¿Sobre quién?", en: "About whom?" },
  { ru: "О чём?", es: "¿Sobre qué?", en: "About what?" },
  { ru: "Где?", es: "¿Dónde?", en: "Where?" },
  { ru: "Куда?", es: "¿A dónde?", en: "To where?" },
  { ru: "Откуда?", es: "¿De dónde?", en: "From where?" },
];

function optionGloss(opt: QuestionOption, lang: Lang): string {
  return lang === "es" ? opt.es : opt.en;
}

// Mapeamos cada sentencia a su "pregunta" ya guardada; pero permitimos
// distractores del pool global para variedad.
function makeQuestions(stats: { practicedItemIds: string[]; itemAttempts: Record<string, number> }): Question[] {
  // Priorizar oraciones NO practicadas primero, luego por menor número de intentos
  const sortedSentences = shuffle(SENTENCES).sort((a, b) => {
    const aSeen = stats.practicedItemIds.includes(a.id);
    const bSeen = stats.practicedItemIds.includes(b.id);
    if (aSeen !== bSeen) return aSeen ? 1 : -1;
    return (stats.itemAttempts[a.id] ?? 0) - (stats.itemAttempts[b.id] ?? 0);
  });
  const qs: Question[] = [];
  const used = new Set<string>();
  for (const s of sortedSentences) {
    if (used.has(s.id) || qs.length >= TOTAL) continue;
    used.add(s.id);

    const correctRu = s.question.split(" ")[0]; // "Что?" → "Что?"
    const correct = ALL_QUESTIONS.find(
      (q) => q.ru.replace(/[?.!]/g, "") === correctRu.replace(/[?.!]/g, "")
    ) ?? { ru: s.question, es: "", en: "" };

    const distractores = shuffle(
      ALL_QUESTIONS.filter((q) => q.ru !== correct.ru)
    ).slice(0, 3);
    const options = shuffle([correct, ...distractores]);
    qs.push({ sentence: s, options, correct: correct.ru });
  }
  return qs;
}

export function QuestionGame() {
  const { recordGame, gameStats, recordGameAttempt, recordMistake } = useSrs();
  const { lang } = useLang();
  const questionStats = gameStats["question"] ?? { practicedItemIds: [], itemAttempts: {}, itemCorrect: {} };
  const [questions, setQuestions] = useState<Question[]>(() => makeQuestions(questionStats));
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const restart = () => {
    setQuestions(makeQuestions(questionStats));
    setIdx(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  };

  const submit = (opt: string) => {
    if (selected) return;
    setSelected(opt);
    const q = questions[idx];
    const isCorrect = opt === q.correct;
    if (isCorrect) setScore((s) => s + 1);
    else {
      recordMistake({
        gameId: "question",
        questionRu: q.sentence.ru,
        questionLang: q.sentence.es,
        userAnswer: opt,
        correctAnswer: q.correct,
        explanation: lang === "es" ? `La palabra resaltada responde a «${q.correct}»` : `The highlighted word answers «${q.correct}»`,
        caseId: q.sentence.caseUsed,
      });
    }
    recordGameAttempt("question", q.sentence.id, isCorrect);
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
    return <div className="text-center py-12 text-zinc-500">{t("loading", lang)}</div>;
  }

  if (finished) {
    return (
      <GameShell
        gameId="question"
        title={t("questionGameTitle", lang)}
        description={t("questionGameDesc", lang)}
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
          feedback={t("questionFeedback", lang)}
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
      title={t("questionGameTitle", lang)}
      description={t("questionGameDesc", lang)}
      icon={Trophy}
      totalQuestions={questions.length}
      currentQuestion={idx}
      score={score}
      onRestart={restart}
    >
      <div className="space-y-4">
        <div className="rounded-lg border border-white/[0.08] p-5 glass glow-soft">
          <div className="text-xs text-zinc-500 mb-2 text-center">
            {lang === "es" ? "Oración:" : "Sentence:"}
          </div>
          <div className="font-serif text-2xl text-zinc-100 text-center leading-relaxed">
            <HighlightText
              text={q.sentence.ru}
              highlight={q.sentence.highlight}
              highlightClassName="text-amber-400 font-bold underline decoration-amber-500/50 underline-offset-4"
            />
          </div>
          <div className="text-sm text-zinc-400 italic mt-3 pt-3 border-t border-white/[0.06] text-center">
            {pickSentence(q.sentence, lang)}
          </div>
        </div>

        <div className="text-center text-sm text-zinc-300">
          {t("whichQuestion", lang)}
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
                  !selected && "border-white/[0.08] hover:border-amber-500/40 hover:bg-amber-500/[0.08]",
                  selected && isCorrect && "border-emerald-500/50 bg-emerald-500/10",
                  selected && isPicked && !isCorrect && "border-rose-500/50 bg-rose-500/10",
                  selected && !isCorrect && !isPicked && "border-white/[0.08] opacity-50"
                )}
              >
                <div className="font-serif text-lg font-bold text-zinc-100">
                  {opt.ru}
                </div>
                <div className="text-xs text-zinc-500 mt-0.5">{optionGloss(opt, lang)}</div>
              </button>
            );
          })}
        </div>

        <AnswerFeedback
          status={status}
          correctAnswer={`${correctOpt.ru} (${optionGloss(correctOpt, lang)})`}
          explanation={`${lang === "es" ? "La palabra resaltada" : "The highlighted word"} «${q.sentence.highlight.join(", ")}» ${lang === "es" ? "responde a" : "answers"} ${correctOpt.ru} ${optionGloss(correctOpt, lang)}. ${lang === "es" ? "Por eso está en" : "That is why it is in"} ${caseName(caso, lang)}.`}
          onNext={next}
        />
      </div>
    </GameShell>
  );
}
