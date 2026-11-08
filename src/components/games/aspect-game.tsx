"use client";

import { useState } from "react";
import { Sparkles, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ASPECT_PAIRS, AspectPair } from "@/lib/russian-data";
import { GameShell, GameResults, AnswerFeedback, shuffle } from "./_shared";
import { useSrs } from "@/lib/store";
import { useLang, t } from "@/lib/i18n";
import { pickAspect } from "@/lib/i18n-data";
import { cn } from "@/lib/utils";

interface Question {
  pair: AspectPair;
  askSv: boolean; // true: muestra НСВ, pide СВ; false: muestra СВ, pide НСВ
  options: string[];
  correct: string;
}

const TOTAL = 10;

function makeQuestions(): Question[] {
  const qs: Question[] = [];
  const used = new Set<string>();
  let attempts = 0;
  while (qs.length < TOTAL && attempts < 200) {
    attempts++;
    const pair = ASPECT_PAIRS[Math.floor(Math.random() * ASPECT_PAIRS.length)];
    const askSv = Math.random() > 0.5;
    const key = `${pair.nsv}-${askSv}`;
    if (used.has(key)) continue;
    used.add(key);
    const correct = askSv ? pair.sv : pair.nsv;

    // distractores: otros СВ (o НСВ) del mismo tipo
    const pool = ASPECT_PAIRS.filter((p) => p !== pair);
    const distractores = shuffle(
      pool.map((p) => (askSv ? p.sv : p.nsv))
    ).slice(0, 3);

    qs.push({
      pair,
      askSv,
      options: shuffle([correct, ...distractores]),
      correct,
    });
  }
  return qs;
}

export function AspectGame() {
  const { recordGame } = useSrs();
  const { lang } = useLang();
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
      recordGame("aspect", score);
      setFinished(true);
    } else {
      setIdx((i) => i + 1);
      setSelected(null);
    }
  };

  if (finished) {
    return (
      <GameShell
        gameId="aspect"
        title={t("aspectGameTitle", lang)}
        description={t("aspectGameDesc", lang)}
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
          feedback={t("aspectFeedback", lang)}
        />
      </GameShell>
    );
  }

  const q = questions[idx];
  const shown = q.askSv ? q.pair.nsv : q.pair.sv;
  const askedAspect = q.askSv ? "СВ" : "НСВ";
  const shownAspect = q.askSv ? "НСВ" : "СВ";
  const pickedAspect = pickAspect(q.pair, lang);
  const status =
    selected === null ? null : selected === q.correct ? "correct" : "incorrect";

  return (
    <GameShell
      gameId="aspect"
      title={t("aspectGameTitle", lang)}
      description={t("aspectGameDesc", lang)}
      icon={Sparkles}
      totalQuestions={questions.length}
      currentQuestion={idx}
      score={score}
      onRestart={restart}
    >
      <div className="space-y-4">
        <div className="rounded-lg border border-stone-200 p-5 bg-white text-center">
          <div className="flex items-center justify-center gap-2 mb-3">
            <Badge
              className={
                shownAspect === "НСВ"
                  ? "bg-amber-100 text-amber-800 border-0 hover:bg-amber-100"
                  : "bg-rose-100 text-rose-800 border-0 hover:bg-rose-100"
              }
            >
              {shownAspect} · {lang === "es" ? (shownAspect === "НСВ" ? "Imperfectivo" : "Perfectivo") : (shownAspect === "НСВ" ? "Imperfective" : "Perfective")}
            </Badge>
          </div>

          <div className="text-xs text-stone-500 mb-1">{t("verbGiven", lang)}</div>
          <div className="font-serif text-3xl font-bold mb-2">{shown}</div>
          <div className="text-sm text-stone-600 italic mb-4">
            «{pickedAspect.translation}»
          </div>

          <div className="border-t border-stone-200 pt-4">
            <div className="text-sm text-stone-700 mb-2">
              {t("whichPartner", lang)}{" "}
              <span className={cn("font-medium", askedAspect === "НСВ" ? "text-amber-700" : "text-rose-700")}>
                {askedAspect}
              </span>
              ?
            </div>
            <div className="text-xs text-stone-500 flex items-center justify-center gap-2">
              <span className="font-serif text-base">{shown}</span>
              <ArrowRight className="h-4 w-4" />
              <span className="font-serif text-base opacity-40">?</span>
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
                  !selected && "border-stone-200 hover:border-amber-300 hover:bg-amber-50",
                  selected && isCorrect && "border-emerald-400 bg-emerald-50 text-emerald-800",
                  selected && isPicked && !isCorrect && "border-rose-400 bg-rose-50 text-rose-800",
                  selected && !isCorrect && !isPicked && "border-stone-200 opacity-50"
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
          explanation={`«${q.pair.nsv}» (НСВ) ↔ «${q.pair.sv}» (СВ) — ${pickedAspect.translation}. ${lang === "es" ? "НСВ = proceso/hábito · СВ = resultado/una vez." : "НСВ = process/habit · СВ = result/once."}`}
          onNext={next}
        />
      </div>
    </GameShell>
  );
}
