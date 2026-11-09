"use client";

import { useState } from "react";
import { BookText } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FILL_BLANKS, CASES, FillBlank } from "@/lib/russian-data";
import { HighlightEnding } from "@/components/shared/highlight";
import { CyrillicKeyboard } from "@/components/shared/cyrillic-keyboard";
import { GameShell, GameResults, AnswerFeedback, shuffle } from "./_shared";
import { useSrs } from "@/lib/store";
import { useLang, t } from "@/lib/i18n";
import { pickFill, pickCase, caseName, caseShort } from "@/lib/i18n-data";
import { cn } from "@/lib/utils";

type Question = FillBlank;

const TOTAL = 10;

function makeQuestions(): Question[] {
  return shuffle(FILL_BLANKS).slice(0, Math.min(TOTAL, FILL_BLANKS.length));
}

export function FillBlankGame() {
  const { recordGame, inputMode, setInputMode, recordMistake } = useSrs();
  const { lang } = useLang();
  const [questions, setQuestions] = useState<Question[]>(() => makeQuestions());
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [typedAnswer, setTypedAnswer] = useState("");
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const restart = () => {
    setQuestions(makeQuestions());
    setIdx(0);
    setSelected(null);
    setTypedAnswer("");
    setScore(0);
    setFinished(false);
  };

  const submit = (opt: string) => {
    if (selected) return;
    setSelected(opt);
    const q = questions[idx];
    if (opt === q.answer) {
      setScore((s) => s + 1);
    } else {
      recordMistake({
        gameId: "fill",
        questionRu: q.ruTemplate.replace("___", `(${q.nominativeForm})`),
        questionLang: pickFill(q, lang),
        userAnswer: opt,
        correctAnswer: q.answer,
        explanation: lang === "es" ? `${caseName(CASES.find((c) => c.id === q.caseUsed)!, lang)}: «${q.nominativeForm}» → «${q.answer}»` : `${caseName(CASES.find((c) => c.id === q.caseUsed)!, lang)}: «${q.nominativeForm}» → «${q.answer}»`,
        caseId: q.caseUsed,
      });
    }
  };

  const submitTyped = () => {
    if (selected || !typedAnswer.trim()) return;
    const ans = typedAnswer.trim();
    setSelected(ans);
    const q = questions[idx];
    const isCorrect = ans.toLowerCase() === q.answer.toLowerCase();
    if (isCorrect) {
      setScore((s) => s + 1);
    } else {
      recordMistake({
        gameId: "fill",
        questionRu: q.ruTemplate.replace("___", `(${q.nominativeForm})`),
        questionLang: pickFill(q, lang),
        userAnswer: ans,
        correctAnswer: q.answer,
        explanation: lang === "es" ? `${caseName(CASES.find((c) => c.id === q.caseUsed)!, lang)}: «${q.nominativeForm}» → «${q.answer}»` : `${caseName(CASES.find((c) => c.id === q.caseUsed)!, lang)}: «${q.nominativeForm}» → «${q.answer}»`,
        caseId: q.caseUsed,
      });
    }
  };

  const next = () => {
    if (idx + 1 >= questions.length) {
      recordGame("fill", score);
      setFinished(true);
    } else {
      setIdx((i) => i + 1);
      setSelected(null);
      setTypedAnswer("");
    }
  };

  if (questions.length === 0) {
    return <div className="text-center py-12 text-stone-500">{t("loading", lang)}</div>;
  }

  if (finished) {
    return (
      <GameShell
        gameId="fill"
        title={t("fillTitle", lang)}
        description={t("fillDesc", lang)}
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
          feedback={t("fillFeedback", lang)}
        />
      </GameShell>
    );
  }

  const q = questions[idx];
  const caso = CASES.find((c) => c.id === q.caseUsed)!;
  const pickedCase = pickCase(caso, lang);
  const status =
    selected === null
      ? null
      : selected.toLowerCase() === q.answer.toLowerCase()
      ? "correct"
      : "incorrect";

  // Dividir el template por ___ para mostrar el hueco
  const parts = q.ruTemplate.split("___");

  return (
    <GameShell
      gameId="fill"
      title={t("fillTitle", lang)}
      description={t("fillDesc", lang)}
      icon={BookText}
      totalQuestions={questions.length}
      currentQuestion={idx}
      score={score}
      onRestart={restart}
    >
      <div className="space-y-4">
        {/* Mode toggle inside the game */}
        {!selected && (
          <div className="flex justify-end gap-1">
            <button
              onClick={() => setInputMode("options")}
              className={cn(
                "rounded-full px-3 py-1 text-xs font-medium transition-colors border",
                inputMode === "options"
                  ? "bg-red-700 text-white border-red-700"
                  : "bg-white text-stone-600 border-stone-200 hover:border-red-300"
              )}
            >
              {t("inputModeOptions", lang)}
            </button>
            <button
              onClick={() => setInputMode("typing")}
              className={cn(
                "rounded-full px-3 py-1 text-xs font-medium transition-colors border",
                inputMode === "typing"
                  ? "bg-red-700 text-white border-red-700"
                  : "bg-white text-stone-600 border-stone-200 hover:border-red-300"
              )}
            >
              {t("inputModeTyping", lang)}
            </button>
          </div>
        )}
        <div className="rounded-lg border border-stone-200 p-4 bg-white">
          <div className="flex items-center justify-between mb-3">
            <Badge variant="outline" className="text-xs">
              {t("nominativeHint", lang)} <span className="font-serif ml-1">{q.nominativeForm}</span>
            </Badge>
            <Badge variant="outline" className="bg-red-50 text-red-700 border-red-200">
              {t("answerQ", lang)} {pickedCase.questions[0]?.ru ?? ""}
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
            {pickFill(q, lang)}
          </div>
        </div>

        {inputMode === "typing" && !selected && (
          <div className="space-y-2">
            <div className="flex gap-2">
              <input
                type="text"
                value={typedAnswer}
                onChange={(e) => setTypedAnswer(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter") submitTyped(); }}
                placeholder={t("typeAnswer", lang)}
                className="flex-1 rounded-md border-2 border-stone-200 focus:border-red-400 focus:outline-none px-4 py-3 font-serif text-lg"
                autoFocus
              />
              <Button onClick={submitTyped} disabled={!typedAnswer.trim()}>
                {t("check2", lang)}
              </Button>
            </div>
            <CyrillicKeyboard
              onInput={(ch) => setTypedAnswer((v) => v + ch)}
              onBackspace={() => setTypedAnswer((v) => v.slice(0, -1))}
              onEnter={() => { if (typedAnswer.trim()) submitTyped(); }}
            />
          </div>
        )}

        {inputMode === "options" && (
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
        )}

        <AnswerFeedback
          status={status}
          correctAnswer={q.answer}
          explanation={`${caseName(caso, lang)}: «${q.nominativeForm}» → «${q.answer}». ${lang === "es" ? "Caso exigido por el contexto" : "Case required by context"} (${caseShort(caso, lang)}).`}
          onNext={next}
        />
      </div>
    </GameShell>
  );
}
