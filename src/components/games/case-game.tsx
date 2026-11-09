"use client";

import { useState } from "react";
import { Brain } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { SENTENCES, CASES, CaseId, PracticeSentence } from "@/lib/russian-data";
import { HighlightText } from "@/components/shared/highlight";
import { GameShell, GameResults, AnswerFeedback, shuffle } from "./_shared";
import { useSrs } from "@/lib/store";
import { useLang, t } from "@/lib/i18n";
import { pickSentence, pickCase, caseName, caseShort } from "@/lib/i18n-data";
import { cn } from "@/lib/utils";

interface Question {
  sentence: PracticeSentence;
  options: CaseId[]; // ids de casos a elegir
  correct: CaseId;
}

const TOTAL = 10;

function makeQuestions(): Question[] {
  const qs: Question[] = [];
  const used = new Set<string>();
  const sentences = shuffle(SENTENCES);
  let attempts = 0;
  while (qs.length < TOTAL && attempts < 100) {
    attempts++;
    const s = sentences[(qs.length + attempts) % sentences.length];
    if (used.has(s.id)) continue;
    used.add(s.id);

    // 4 opciones: el correcto + 3 distractores aleatorios
    const others = shuffle(CASES.filter((c) => c.id !== s.caseUsed)).slice(0, 3);
    const options = shuffle([s.caseUsed, ...others.map((c) => c.id)]);
    qs.push({ sentence: s, options, correct: s.caseUsed });
    if (qs.length >= sentences.length) break;
  }
  return qs;
}

export function CaseGame() {
  const { recordGame } = useSrs();
  const { lang } = useLang();
  const [questions, setQuestions] = useState<Question[]>(() => makeQuestions());
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<CaseId | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const restart = () => {
    setQuestions(makeQuestions());
    setIdx(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  };

  const submit = (opt: CaseId) => {
    if (selected) return;
    setSelected(opt);
    if (opt === questions[idx].correct) setScore((s) => s + 1);
  };

  const next = () => {
    if (idx + 1 >= questions.length) {
      recordGame("case", score);
      setFinished(true);
    } else {
      setIdx((i) => i + 1);
      setSelected(null);
    }
  };

  if (questions.length === 0) {
    return <div className="text-center py-12 text-stone-500">{t("loading", lang)}</div>;
  }

  const caseFeedbackTip =
    lang === "es"
      ? "Consejo: fíjate en la terminación de la palabra resaltada y en qué verbo o preposición la precede."
      : "Tip: pay attention to the ending of the highlighted word and which verb or preposition precedes it.";

  if (finished) {
    return (
      <GameShell
        gameId="case"
        title={t("caseGameTitle", lang)}
        description={t("caseGameDesc", lang)}
        icon={Brain}
        totalQuestions={questions.length}
        currentQuestion={questions.length}
        score={score}
        onRestart={restart}
      >
        <GameResults
          score={score}
          total={questions.length}
          onRestart={restart}
          feedback={caseFeedbackTip}
        />
      </GameShell>
    );
  }

  const q = questions[idx];
  const caso = CASES.find((c) => c.id === q.correct)!;
  const pickedCase = pickCase(caso, lang);
  const status =
    selected === null ? null : selected === q.correct ? "correct" : "incorrect";

  return (
    <GameShell
      gameId="case"
      title={t("caseGameTitle", lang)}
      description={t("caseGameDesc", lang)}
      icon={Brain}
      totalQuestions={questions.length}
      currentQuestion={idx}
      score={score}
      onRestart={restart}
    >
      <div className="space-y-4">
        <div className="rounded-lg border border-stone-200 p-5 bg-white text-center">
          <div className="text-xs text-stone-500 mb-2">
            {lang === "es" ? "Oración:" : "Sentence:"}
          </div>
          <div className="font-serif text-2xl text-stone-900 leading-relaxed">
            <HighlightText
              text={q.sentence.ru}
              highlight={q.sentence.highlight}
              highlightClassName="text-red-700 font-bold underline decoration-red-300 underline-offset-4"
            />
          </div>
          <div className="text-sm text-stone-600 italic mt-3 pt-3 border-t border-stone-100">
            {pickSentence(q.sentence, lang)}
          </div>
        </div>

        <div className="text-center text-sm text-stone-700">
          {t("whichCase", lang)}
        </div>

        <div className="grid grid-cols-2 gap-2">
          {q.options.map((opt) => {
            const c = CASES.find((cc) => cc.id === opt)!;
            const cPicked = pickCase(c, lang);
            const isCorrect = opt === q.correct;
            const isPicked = opt === selected;
            return (
              <button
                key={opt}
                onClick={() => submit(opt)}
                disabled={!!selected}
                className={cn(
                  "rounded-md border-2 p-3 text-left transition-all",
                  !selected && "border-stone-200 hover:border-red-300 hover:bg-red-50",
                  selected && isCorrect && "border-emerald-400 bg-emerald-50",
                  selected && isPicked && !isCorrect && "border-rose-400 bg-rose-50",
                  selected && !isCorrect && !isPicked && "border-stone-200 opacity-50"
                )}
              >
                <div className="font-medium text-sm text-stone-900">
                  {caseName(c, lang)}
                </div>
                <div className="font-serif text-xs text-stone-500 mt-0.5">
                  {cPicked.questions[0]?.ru ?? ""} · {caseShort(c, lang)}
                </div>
              </button>
            );
          })}
        </div>

        <AnswerFeedback
          status={status}
          correctAnswer={`${caseName(caso, lang)} (${pickedCase.questions[0]?.ru ?? ""} = ${pickedCase.questions[0]?.lang ?? ""})`}
          explanation={`${lang === "es" ? "La palabra resaltada" : "The highlighted word"} «${q.sentence.highlight.join(", ")}» ${lang === "es" ? "está en" : "is in"} ${caseName(caso, lang)}. ${caseShort(caso, lang)}.`}
          onNext={next}
        />
      </div>
    </GameShell>
  );
}
