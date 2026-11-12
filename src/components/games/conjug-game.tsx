"use client";

import { useState } from "react";
import { Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { CONJUGATIONS, ConjugationQuiz } from "@/lib/russian-data";
import { GameShell, GameResults, AnswerFeedback, shuffle } from "./_shared";
import { useSrs } from "@/lib/store";
import { useLang, t } from "@/lib/i18n";
import { pickConjug } from "@/lib/i18n-data";
import { cn } from "@/lib/utils";

interface Question {
  quiz: ConjugationQuiz;
  formIdx: number; // qué pronombre se pregunta
  options: string[];
  correct: string;
}

const TOTAL = 10;

// Map Russian pronouns to English glosses (the data only stores Spanish)
const PRONOUN_EN: Record<string, string> = {
  "я": "I",
  "ты": "you",
  "он/она": "he/she",
  "мы": "we",
  "они": "they",
  "он": "he",
  "она": "she",
  "оно": "it",
};

function pronounGloss(pronounEs: string, pronounRu: string, lang: "es" | "en"): string {
  if (lang === "es") return pronounEs;
  return PRONOUN_EN[pronounRu] ?? pronounEs;
}

function makeQuestions(stats: { practicedItemIds: string[]; itemAttempts: Record<string, number> }): Question[] {
  // Priorizar conjugaciones NO practicadas primero, luego por menor número de intentos
  const sortedConjug = shuffle(CONJUGATIONS).sort((a, b) => {
    const aSeen = stats.practicedItemIds.includes(a.id);
    const bSeen = stats.practicedItemIds.includes(b.id);
    if (aSeen !== bSeen) return aSeen ? 1 : -1;
    return (stats.itemAttempts[a.id] ?? 0) - (stats.itemAttempts[b.id] ?? 0);
  });

  const qs: Question[] = [];
  const seen = new Set<string>();
  let quizIdx = 0;
  let attempts = 0;
  while (qs.length < TOTAL && attempts < 100) {
    attempts++;
    const quiz = sortedConjug[quizIdx % sortedConjug.length];
    quizIdx++;
    const formIdx = Math.floor(Math.random() * quiz.forms.length);
    const key = `${quiz.id}-${formIdx}`;
    if (seen.has(key)) continue;
    seen.add(key);
    const correct = quiz.forms[formIdx].form;

    // distractores: otras formas del mismo quiz + de otros
    const allForms = CONJUGATIONS.flatMap((q) => q.forms.map((f) => f.form));
    const distractors = shuffle(
      allForms.filter((f) => f !== correct)
    ).slice(0, 3);

    qs.push({
      quiz,
      formIdx,
      options: shuffle([correct, ...distractors]),
      correct,
    });
  }
  return qs;
}

export function ConjugGame() {
  const { recordGame, gameStats, recordGameAttempt, recordMistake } = useSrs();
  const { lang } = useLang();
  const conjugStats = gameStats["conjug"] ?? { practicedItemIds: [], itemAttempts: {}, itemCorrect: {} };
  const [questions, setQuestions] = useState<Question[]>(() => makeQuestions(conjugStats));
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const restart = () => {
    setQuestions(makeQuestions(conjugStats));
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
      const pronoun = q.quiz.forms[q.formIdx];
      recordMistake({
        gameId: "conjug",
        questionRu: `${q.quiz.infinitive} (${pronoun.pronounRu})`,
        questionLang: `${q.quiz.translation} (${pronoun.pronounEs})`,
        userAnswer: opt,
        correctAnswer: q.correct,
        explanation: `${q.quiz.infinitive} (${q.quiz.translation}) + ${pronoun.pronounRu} = ${q.correct}`,
      });
    }
    recordGameAttempt("conjug", q.quiz.id, isCorrect);
  };

  const next = () => {
    if (idx + 1 >= questions.length) {
      recordGame("conjug", score);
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
        gameId="conjug"
        title={t("conjugTitle", lang)}
        description={t("conjugDesc", lang)}
        icon={Sparkles}
        totalQuestions={questions.length}
        currentQuestion={questions.length}
        score={score}
        onRestart={restart}
      >
        <GameResults
          score={score}
          total={questions.length}
          onRestart={restart}
          feedback={t("conjugFeedback", lang)}
        />
      </GameShell>
    );
  }

  const q = questions[idx];
  const pron = q.quiz.forms[q.formIdx];
  const status =
    selected === null
      ? null
      : selected === q.correct
      ? "correct"
      : "incorrect";

  return (
    <GameShell
      gameId="conjug"
      title={t("conjugTitle", lang)}
      description={t("conjugDesc", lang)}
      icon={Sparkles}
      totalQuestions={questions.length}
      currentQuestion={idx}
      score={score}
      onRestart={restart}
    >
      <div className="space-y-4">
        <div className="rounded-lg border border-white/[0.08] p-4 glass glow-soft text-center">
          <div className="flex items-center justify-center gap-2 mb-3">
            <Badge className={q.quiz.aspect === "НСВ" ? "bg-amber-500/20 text-amber-300 border-0 hover:bg-amber-500/20" : "bg-rose-500/20 text-rose-300 border-0 hover:bg-rose-500/20"}>
              {q.quiz.aspect}
            </Badge>
            <Badge variant="outline" className="text-xs capitalize text-zinc-300 border-white/[0.08]">
              {q.quiz.tense}
            </Badge>
          </div>
          <div className="text-xs text-zinc-500 mb-1">
            {t("verbLabel", lang)}
          </div>
          <div className="font-serif text-3xl font-bold mb-1 text-zinc-100">
            {q.quiz.infinitive}
          </div>
          <div className="text-sm text-zinc-400 italic mb-4">
            «{pickConjug(q.quiz, lang)}»
          </div>

          <div className="border-t border-white/[0.08] pt-4">
            <div className="text-sm text-zinc-300 mb-2">
              {t("conjugatedWith", lang)}
            </div>
            <div className="font-serif text-2xl text-amber-400 mb-3">
              {pron.pronounRu}
              <span className="text-zinc-500 text-base ml-2">({pronounGloss(pron.pronounEs, pron.pronounRu, lang)})</span>
            </div>
            <div className="text-xs text-zinc-500">
              {t("chooseForm", lang)}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {q.options.map((opt) => {
            const isCorrect = opt === q.correct;
            const isPicked = opt === selected;
            return (
              <button
                key={opt}
                onClick={() => submit(opt)}
                disabled={!!selected}
                className={cn(
                  "rounded-md border-2 px-4 py-3 font-serif text-xl transition-all",
                  !selected && "border-white/[0.08] hover:border-amber-500/40 hover:bg-amber-500/[0.08] text-zinc-100",
                  selected && isCorrect && "border-emerald-500/50 bg-emerald-500/10 text-emerald-300",
                  selected && isPicked && !isCorrect && "border-rose-500/50 bg-rose-500/10 text-rose-300",
                  selected && !isCorrect && !isPicked && "border-white/[0.08] opacity-50"
                )}
              >
                {opt}
              </button>
            );
          })}
        </div>

        <AnswerFeedback
          status={status}
          correctAnswer={q.correct}
          explanation={`${pron.pronounRu} (${pronounGloss(pron.pronounEs, pron.pronounRu, lang)}) + ${q.quiz.infinitive} → ${q.correct}`}
          onNext={next}
        />
      </div>
    </GameShell>
  );
}
