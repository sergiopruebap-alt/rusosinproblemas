"use client";

import { useState } from "react";
import { Layers, ArrowRight, CheckCircle2, XCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { VOCAB, CASES, CaseId } from "@/lib/russian-data";
import { HighlightEnding } from "@/components/shared/highlight";
import { PlayButton } from "@/components/shared/play-button";
import { GameShell, GameResults, shuffle } from "./_shared";
import { useSrs } from "@/lib/store";
import { useLang, t } from "@/lib/i18n";
import { pickVocab, pickCase, caseName, caseShort, genderLabel, categoryLabel } from "@/lib/i18n-data";
import { cn } from "@/lib/utils";

// Template sentences per case — show the DECLINED WORD in context.
// These use the specific word being tested, not just generic examples.
function caseTemplate(
  caseId: CaseId,
  declined: string,
  translation: string,
  lang: "es" | "en"
): { ru: string; lang: string } {
  const templates: Record<CaseId, { ru: string; es: string; en: string }> = {
    genitive: {
      ru: `У меня нет ${declined}.`,
      es: `No tengo ${translation}.`,
      en: `I don't have ${translation}.`,
    },
    dative: {
      ru: `Я звоню ${declined}.`,
      es: `Llamo a ${translation}.`,
      en: `I call ${translation}.`,
    },
    accusative: {
      ru: `Я вижу ${declined}.`,
      es: `Veo ${translation}.`,
      en: `I see ${translation}.`,
    },
    instrumental: {
      ru: `Я горжусь ${declined}.`,
      es: `Me enorgullezco de ${translation}.`,
      en: `I'm proud of ${translation}.`,
    },
    prepositional: {
      ru: `Я думаю о ${declined}.`,
      es: `Pienso en ${translation}.`,
      en: `I think about ${translation}.`,
    },
    nominative: {
      ru: `${declined} — это интересно.`,
      es: `${translation} es interesante.`,
      en: `${translation} is interesting.`,
    },
  };
  const tpl = templates[caseId];
  return { ru: tpl.ru, lang: lang === "es" ? tpl.es : tpl.en };
}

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

        {/* CUSTOM FEEDBACK — shows correct answer with audio,
            PLUS a template sentence using the declined word in context,
            PLUS a textbook example sentence from the case theory. */}
        {selected && (
          <div
            className={cn(
              "rounded-lg p-4 border backdrop-blur-sm animate-scale-in",
              status === "correct"
                ? "bg-emerald-500/10 border-emerald-500/30"
                : "bg-rose-500/10 border-rose-500/30"
            )}
          >
            <div className="flex items-start gap-3 mb-3">
              {status === "correct" ? (
                <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
              ) : (
                <XCircle className="h-5 w-5 text-rose-400 shrink-0 mt-0.5" />
              )}
              <div className="flex-1">
                {/* Correct answer (always shown) */}
                <div className="flex items-center gap-2 flex-wrap mb-1">
                  {status !== "correct" && (
                    <span className="text-zinc-400 text-xs">
                      {t("correct2", lang)}:
                    </span>
                  )}
                  <span className="font-serif text-lg text-amber-300">
                    {q.correct}
                  </span>
                  <PlayButton
                    text={q.correct}
                    size="sm"
                    variant="icon"
                    labelEs="Escuchar"
                    labelEn="Listen"
                  />
                  {status === "correct" && (
                    <span className="text-[10px] text-emerald-400/70 italic">
                      (auto-played)
                    </span>
                  )}
                </div>
                {/* Summary */}
                <div className="text-xs text-zinc-400 mb-3">
                  «{q.word.nominative}» ({pickVocab(q.word, lang)}) {lang === "es" ? "en" : "in"} {caseName(caso, lang)} = {q.correct}. {caseShort(caso, lang)}.
                </div>
              </div>
            </div>

            {/* Example sentence using the declined word in context */}
            <div className="rounded-md bg-amber-500/[0.06] border-l-2 border-amber-500/40 p-2 mb-2">
              <div className="text-[10px] font-semibold text-amber-400 mb-1 uppercase tracking-wide">
                {lang === "es" ? "📝 Ejemplo con esta palabra" : "📝 Example with this word"}
              </div>
              <div className="flex items-start gap-1.5">
                <PlayButton
                  text={caseTemplate(q.caseId, q.correct, pickVocab(q.word, lang), lang).ru}
                  size="sm"
                  variant="icon"
                  className="mt-0.5"
                  labelEs="Escuchar ejemplo"
                  labelEn="Listen to example"
                />
                <div className="flex-1 min-w-0">
                  <div className="font-serif text-sm text-zinc-100">
                    {caseTemplate(q.caseId, q.correct, pickVocab(q.word, lang), lang).ru}
                  </div>
                  <div className="text-xs text-zinc-500 italic">
                    {caseTemplate(q.caseId, q.correct, pickVocab(q.word, lang), lang).lang}
                  </div>
                </div>
              </div>
            </div>

            {/* Textbook example sentence from the case theory */}
            {pickedCase.exampleSentences.length > 0 && (
              <div className="rounded-md bg-sky-500/[0.06] border-l-2 border-sky-500/40 p-2 mb-2">
                <div className="text-[10px] font-semibold text-sky-400 mb-1 uppercase tracking-wide">
                  {lang === "es" ? "📖 Ejemplo del libro" : "📖 Textbook example"}
                </div>
                <div className="flex items-start gap-1.5">
                  <PlayButton
                    text={pickedCase.exampleSentences[0].ru}
                    size="sm"
                    variant="icon"
                    className="mt-0.5"
                    labelEs="Escuchar ejemplo del libro"
                    labelEn="Listen to textbook example"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="font-serif text-sm text-zinc-100">
                      {pickedCase.exampleSentences[0].ru}
                    </div>
                    <div className="text-xs text-zinc-500 italic">
                      {pickedCase.exampleSentences[0].lang}
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div className="mt-3 flex justify-end">
              <Button size="sm" onClick={next} className="btn-amber border-transparent hover:btn-amber">
                {idx + 1 >= questions.length
                  ? (lang === "es" ? "Ver resultados" : "See results")
                  : t("continue", lang)}
                <ArrowRight className="h-3.5 w-3.5 ml-1" />
              </Button>
            </div>
          </div>
        )}
      </div>
    </GameShell>
  );
}
