"use client";

import { useState } from "react";
import { Layers } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { VOCAB, CASES, CaseId } from "@/lib/russian-data";
import { HighlightEnding } from "@/components/shared/highlight";
import { PlayButton } from "@/components/shared/play-button";
import { GameShell, GameResults, AnswerFeedback, shuffle } from "./_shared";
import { useSrs } from "@/lib/store";
import { useLang, t } from "@/lib/i18n";
import { pickVocab, pickCase, caseName, caseShort, genderLabel, categoryLabel } from "@/lib/i18n-data";
import { cn } from "@/lib/utils";

interface Question {
  wordId: string;
  word: (typeof VOCAB)[number];
  caseId: CaseId;
  options: string[];
  correct: string;
}

const TOTAL = 10;

function makeQuestions(stats: { practicedItemIds: string[]; itemAttempts: Record<string, number> }): Question[] {
  // Priorizar palabras NO practicadas primero, luego por menor número de intentos
  const sortedVocab = shuffle(VOCAB).sort((a, b) => {
    const aSeen = stats.practicedItemIds.includes(a.id);
    const bSeen = stats.practicedItemIds.includes(b.id);
    if (aSeen !== bSeen) return aSeen ? 1 : -1;
    return (stats.itemAttempts[a.id] ?? 0) - (stats.itemAttempts[b.id] ?? 0);
  });

  const qs: Question[] = [];
  const usedPairs = new Set<string>();
  let wordIdx = 0;
  let attempts = 0;
  while (qs.length < TOTAL && attempts < 100) {
    attempts++;
    const w = sortedVocab[wordIdx % sortedVocab.length];
    wordIdx++;
    const caseRow = CASES[Math.floor(Math.random() * CASES.length)];
    if (caseRow.id === "nominative") continue; // demasiado fácil
    const key = `${w.id}-${caseRow.id}`;
    if (usedPairs.has(key)) continue;
    usedPairs.add(key);
    const correct = w.cases[caseRow.id];

    // distractores: otras formas de la misma palabra (únicos)
    const distractors = Array.from(
      new Set(
        Object.values(w.cases).filter(
          (v) => v !== correct && v !== w.nominative
        )
      )
    );
    const picked: string[] = shuffle(distractors).slice(0, 3);
    // Si faltan distractores, tomamos formas de otras palabras
    let safety = 0;
    while (picked.length < 3 && safety < 50) {
      safety++;
      const rand = VOCAB[Math.floor(Math.random() * VOCAB.length)];
      const randForm = rand.cases[caseRow.id];
      if (randForm !== correct && !picked.includes(randForm)) {
        picked.push(randForm);
      }
    }

    qs.push({
      wordId: w.id,
      word: w,
      caseId: caseRow.id,
      options: shuffle(Array.from(new Set([correct, ...picked]))),
      correct,
    });
  }
  return qs;
}

export function VocabGame() {
  const { recordGame, gameStats, recordGameAttempt } = useSrs();
  const { lang } = useLang();
  const vocabStats = gameStats["vocab"] ?? { practicedItemIds: [], itemAttempts: {}, itemCorrect: {} };
  const [questions, setQuestions] = useState<Question[]>(() => makeQuestions(vocabStats));
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const restart = () => {
    setQuestions(makeQuestions(vocabStats));
    setIdx(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  };

  const submit = (option: string) => {
    if (selected) return;
    setSelected(option);
    const q = questions[idx];
    const isCorrect = option === q.correct;
    if (isCorrect) {
      setScore((s) => s + 1);
    }
    // Track this word as practiced
    recordGameAttempt("vocab", q.wordId, isCorrect);
  };

  const next = () => {
    if (idx + 1 >= questions.length) {
      const finalScore = score; // ya se incrementó en submit
      recordGame("vocab", finalScore);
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
        gameId="vocab"
        title={t("vocabTitle", lang)}
        description={t("vocabDesc", lang)}
        icon={Layers}
        totalQuestions={questions.length}
        currentQuestion={questions.length}
        score={score}
        onRestart={restart}
      >
        <GameResults
          score={score}
          total={questions.length}
          onRestart={restart}
          feedback={t("vocabFeedbackTip", lang)}
        />
      </GameShell>
    );
  }

  const q = questions[idx];
  const caso = CASES.find((c) => c.id === q.caseId)!;
  const pickedCase = pickCase(caso, lang);
  const status =
    selected === null
      ? null
      : selected === q.correct
      ? "correct"
      : "incorrect";

  return (
    <GameShell
      gameId="vocab"
      title={t("vocabTitle", lang)}
      description={t("vocabDesc", lang)}
      icon={Layers}
      totalQuestions={questions.length}
      currentQuestion={idx}
      score={score}
      onRestart={restart}
    >
      <div className="space-y-4">
        <div className="rounded-lg border border-white/[0.08] p-4 glass glow-soft">
          <div className="flex items-center justify-between mb-3">
            <Badge variant="outline" className="bg-white/[0.05] text-zinc-300 border-white/[0.08]">
              {genderLabel(q.word.gender, lang)} · {categoryLabel(q.word.category, lang)}
            </Badge>
            <Badge variant="outline" className="bg-amber-500/15 text-amber-300 border-amber-500/30">
              {caseName(caso, lang)}
            </Badge>
          </div>
          <div className="text-center py-2">
            <div className="text-xs text-zinc-500 mb-1">
              {t("dictForm", lang)}
            </div>
            <div className="font-serif text-3xl font-bold mb-2 text-zinc-100 flex items-center justify-center gap-2">
              {q.word.nominative}
              <PlayButton
                text={q.word.nominative}
                size="sm"
                variant="icon"
                labelEs="Escuchar palabra"
                labelEn="Listen to word"
              />
            </div>
            <div className="text-sm text-zinc-400 italic">
              «{pickVocab(q.word, lang)}»
            </div>
            <div className="mt-3 text-sm text-zinc-300">
              {t("howSayIn", lang)}{" "}
              <span className="font-medium text-amber-400">{caseName(caso, lang)}</span>?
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
                  "rounded-md border-2 px-4 py-3 font-serif text-lg transition-all",
                  !selected && "border-white/[0.08] hover:border-amber-500/40 hover:bg-amber-500/[0.08] text-zinc-100",
                  selected && isCorrect && "border-emerald-500/50 bg-emerald-500/10 text-emerald-300",
                  selected && isPicked && !isCorrect && "border-rose-500/50 bg-rose-500/10 text-rose-300",
                  selected && !isCorrect && !isPicked && "border-white/[0.08] opacity-50"
                )}
              >
                <HighlightEnding word={opt} base={q.word.nominative} />
              </button>
            );
          })}
        </div>

        <AnswerFeedback
          status={status}
          correctAnswer={q.correct}
          explanation={
            lang === "es"
              ? `«${q.word.nominative}» (${pickVocab(q.word, lang)}) en ${caseName(caso, lang)} = ${q.correct}. ${caseShort(caso, lang)}.`
              : `«${q.word.nominative}» (${pickVocab(q.word, lang)}) in ${caseName(caso, lang)} = ${q.correct}. ${caseShort(caso, lang)}.`
          }
          onNext={next}
        />
      </div>
    </GameShell>
  );
}
