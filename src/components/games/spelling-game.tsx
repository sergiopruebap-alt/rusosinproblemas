"use client";

import { useState } from "react";
import { PencilLine, Eye, Lightbulb } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { VOCAB } from "@/lib/russian-data";
import { GameShell, GameResults, AnswerFeedback, shuffle } from "./_shared";
import { useSrs } from "@/lib/store";
import { useLang, t } from "@/lib/i18n";
import { pickVocab, categoryLabel, genderLabel } from "@/lib/i18n-data";
import { cn } from "@/lib/utils";

interface Question {
  word: (typeof VOCAB)[number];
}

const TOTAL = 10;

function makeQuestions(): Question[] {
  return shuffle(VOCAB.filter((w) => w.nominative.length >= 3 && w.nominative.length <= 12))
    .slice(0, Math.min(TOTAL, VOCAB.length))
    .map((w) => ({ word: w }));
}

export function SpellingGame() {
  const { lang } = useLang();
  const { recordGame, showTranslations, recordMistake } = useSrs();
  const [questions, setQuestions] = useState<Question[]>(() => makeQuestions());
  const [idx, setIdx] = useState(0);
  const [input, setInput] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [revealed, setRevealed] = useState<number[]>([]); // indices of revealed letters
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const restart = () => {
    setQuestions(makeQuestions());
    setIdx(0);
    setInput("");
    setSubmitted(false);
    setRevealed([]);
    setScore(0);
    setFinished(false);
  };

  const q = questions[idx];
  const target = q?.word.nominative ?? "";

  const submit = () => {
    if (submitted || !input.trim()) return;
    setSubmitted(true);
    const userAns = input.trim().toLowerCase();
    const correct = target.toLowerCase();
    const isCorrect = userAns === correct;
    if (isCorrect) {
      setScore((s) => s + 1);
    } else {
      recordMistake({
        gameId: "spelling",
        questionRu: target,
        questionLang: pickVocab(q.word, lang),
        userAnswer: input.trim(),
        correctAnswer: target,
        explanation: `${pickVocab(q.word, lang)} — ${genderLabel(q.word.gender, lang)} · ${categoryLabel(q.word.category, lang)}`,
      });
    }
  };

  const next = () => {
    if (idx + 1 >= questions.length) {
      recordGame("spelling", score);
      setFinished(true);
    } else {
      setIdx((i) => i + 1);
      setInput("");
      setSubmitted(false);
      setRevealed([]);
    }
  };

  const revealLetter = () => {
    if (submitted) return;
    // Find next unrevealed letter
    const nextIdx = revealed.length;
    if (nextIdx < target.length) {
      setRevealed([...revealed, nextIdx]);
    }
  };

  // Show the word with revealed letters as hints
  const displayWord = target.split("").map((ch, i) => {
    if (revealed.includes(i) || submitted) return ch;
    return "_";
  }).join(" ");

  if (!q) {
    return <div className="text-center py-12 text-stone-500">{t("loading", lang)}</div>;
  }

  if (finished) {
    return (
      <GameShell
        gameId="spelling"
        title={t("spellingTitle", lang)}
        description={t("spellingDesc", lang)}
        icon={PencilLine}
        totalQuestions={questions.length}
        currentQuestion={questions.length}
        score={score}
        onRestart={restart}
      >
        <GameResults
          score={score}
          total={questions.length}
          onRestart={restart}
          feedback={t("spellingFeedback", lang)}
        />
      </GameShell>
    );
  }

  const isCorrect = submitted && input.trim().toLowerCase() === target.toLowerCase();

  return (
    <GameShell
      gameId="spelling"
      title={t("spellingTitle", lang)}
      description={t("spellingDesc", lang)}
      icon={PencilLine}
      totalQuestions={questions.length}
      currentQuestion={idx}
      score={score}
      onRestart={restart}
    >
      <div className="space-y-4">
        <div className="rounded-lg border border-stone-200 p-5 bg-white">
          <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
            <Badge variant="outline" className="bg-stone-100">
              {genderLabel(q.word.gender, lang)} · {categoryLabel(q.word.category, lang)}
            </Badge>
            <div className="text-xs text-stone-400">{target.length} {t("lettersHint", lang)}</div>
          </div>

          <div className="text-center py-2">
            {showTranslations ? (
              <div className="text-lg text-stone-700 italic mb-2">«{pickVocab(q.word, lang)}»</div>
            ) : (
              <div className="text-sm text-stone-400 mb-2">
                {lang === "es" ? "Traducción oculta — activa los subtítulos para verla" : "Translation hidden — enable subtitles to see it"}
              </div>
            )}
            <div className="text-xs text-stone-500 mb-3">{t("typeWord", lang)}</div>

            {/* Letter hint display */}
            <div className="font-serif text-3xl font-bold tracking-wider mb-4 min-h-[3rem] flex items-center justify-center">
              {displayWord}
            </div>

            {/* Input */}
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter" && !submitted) submit(); }}
              disabled={submitted}
              placeholder={t("typeHere", lang)}
              className={cn(
                "w-full max-w-xs mx-auto block rounded-md border-2 px-4 py-3 font-serif text-xl text-center transition-all",
                !submitted && "border-stone-200 focus:border-red-400 focus:outline-none",
                submitted && isCorrect && "border-emerald-400 bg-emerald-50 text-emerald-800",
                submitted && !isCorrect && "border-rose-400 bg-rose-50 text-rose-800",
              )}
              autoFocus
            />
          </div>
        </div>

        {/* Actions */}
        {!submitted ? (
          <div className="flex justify-center gap-2">
            <Button variant="outline" size="sm" onClick={revealLetter} disabled={revealed.length >= target.length}>
              <Lightbulb className="h-3.5 w-3.5 mr-1" /> {t("revealLetter", lang)} ({revealed.length}/{target.length})
            </Button>
            <Button onClick={submit} disabled={!input.trim()}>
              {t("check2", lang)}
            </Button>
          </div>
        ) : (
          <AnswerFeedback
            status={isCorrect ? "correct" : "incorrect"}
            correctAnswer={target}
            explanation={`${pickVocab(q.word, lang)} — ${genderLabel(q.word.gender, lang)} · ${categoryLabel(q.word.category, lang)}`}
            onNext={next}
          />
        )}
      </div>
    </GameShell>
  );
}
