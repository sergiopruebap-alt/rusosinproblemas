"use client";

import { useState } from "react";
import { Sparkles, ArrowRight, BookOpen, CheckCircle2, XCircle, Keyboard } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ASPECT_PAIRS, AspectPair } from "@/lib/russian-data";
import { GameShell, GameResults, shuffle } from "./_shared";
import { PlayButton } from "@/components/shared/play-button";
import { CyrillicKeyboard } from "@/components/shared/cyrillic-keyboard";
import { useSrs } from "@/lib/store";
import { useLang, t } from "@/lib/i18n";
import { pickAspect } from "@/lib/i18n-data";
import { cn } from "@/lib/utils";

interface Question {
  pair: AspectPair;
  askSv: boolean; // true: muestra НСВ, pide СВ; false: muestra СВ, pide НСВ
  options: string[];
  correct: string;
  forceTyping: boolean;  // smart: 2+ correct in aspect game → typing mode
  correctCount: number;  // times this pair has been answered correctly
}

const TOTAL = 10;

// Level badge colors
function levelColor(level?: string): string {
  switch (level) {
    case "A1": return "bg-amber-500/15 text-amber-300 border-amber-500/30";
    case "A2": return "bg-emerald-500/15 text-emerald-300 border-emerald-500/30";
    case "B1": return "bg-sky-500/15 text-sky-300 border-sky-500/30";
    case "B2": return "bg-violet-500/15 text-violet-300 border-violet-500/30";
    default: return "bg-zinc-500/15 text-zinc-300 border-zinc-500/30";
  }
}

function makeQuestions(stats: { practicedItemIds: string[]; itemAttempts: Record<string, number>; itemCorrect: Record<string, number> }): Question[] {
  const sortedPairs = shuffle(ASPECT_PAIRS).sort((a, b) => {
    const aSeen = stats.practicedItemIds.includes(a.nsv);
    const bSeen = stats.practicedItemIds.includes(b.nsv);
    if (aSeen !== bSeen) return aSeen ? 1 : -1;
    return (stats.itemAttempts[a.nsv] ?? 0) - (stats.itemAttempts[b.nsv] ?? 0);
  });
  const qs: Question[] = [];
  const used = new Set<string>();
  let pairIdx = 0;
  let attempts = 0;
  while (qs.length < TOTAL && attempts < 200) {
    attempts++;
    const pair = sortedPairs[pairIdx % sortedPairs.length];
    pairIdx++;
    const askSv = Math.random() > 0.5;
    const key = `${pair.nsv}-${askSv}`;
    if (used.has(key)) continue;
    used.add(key);
    const correct = askSv ? pair.sv : pair.nsv;

    // Smart difficulty: 2+ correct answers → force typing mode (production)
    // 0-1 correct: options mode (recognition)
    const correctCount = stats.itemCorrect[pair.nsv] ?? 0;
    const forceTyping = correctCount >= 2;

    const pool = ASPECT_PAIRS.filter((p) => p !== pair);
    const distractores = shuffle(
      pool.map((p) => (askSv ? p.sv : p.nsv))
    ).slice(0, 3);

    qs.push({
      pair,
      askSv,
      options: shuffle([correct, ...distractores]),
      correct,
      forceTyping,
      correctCount,
    });
  }
  return qs;
}

// Generate a helpful suggestion when the user answers wrong.
// Explains WHY the correct answer is correct based on aspect formation rules.
function generateSuggestion(pair: AspectPair, askSv: boolean, userAnswer: string, lang: "es" | "en"): string {
  const correctVerb = askSv ? pair.sv : pair.nsv;
  const shownVerb = askSv ? pair.nsv : pair.sv;
  const correctAspect = askSv ? "СВ" : "НСВ";
  const shownAspect = askSv ? "НСВ" : "СВ";

  if (lang === "es") {
    return `El verbo «${shownVerb}» (${shownAspect}) forma su pareja ${correctAspect} como «${correctVerb}». ` +
      `Regla clave: НСВ describe el proceso o hábito (¿qué hacía?), СВ describe el resultado (¿qué hizo/hizo?). ` +
      `Ejemplo НСВ: ${pair.exampleNsv.ru} (${pair.exampleNsv.es}). ` +
      `Ejemplo СВ: ${pair.exampleSv.ru} (${pair.exampleSv.es}).`;
  }
  return `The verb «${shownVerb}» (${shownAspect}) forms its ${correctAspect} pair as «${correctVerb}». ` +
    `Key rule: НСВ describes process or habit (what was one doing?), СВ describes result (what did one do?). ` +
    `НСВ example: ${pair.exampleNsv.ru} (${pair.exampleNsv.es}). ` +
    `СВ example: ${pair.exampleSv.ru} (${pair.exampleSv.es}).`;
}

export function AspectGame() {
  const { recordGame, gameStats, recordGameAttempt, recordMistake } = useSrs();
  const { lang } = useLang();
  const aspectStats = gameStats["aspect"] ?? { practicedItemIds: [], itemAttempts: {}, itemCorrect: {} };
  const [questions, setQuestions] = useState<Question[]>(() => makeQuestions(aspectStats));
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [typedAnswer, setTypedAnswer] = useState("");
  const [keyboardOpen, setKeyboardOpen] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const restart = () => {
    setQuestions(makeQuestions(aspectStats));
    setIdx(0);
    setSelected(null);
    setTypedAnswer("");
    setKeyboardOpen(false);
    setScore(0);
    setFinished(false);
  };

  const submit = (opt: string) => {
    if (selected) return;
    setSelected(opt);
    const q = questions[idx];
    const pickedAspect = pickAspect(q.pair, lang);
    const isCorrect = opt === q.correct;
    if (isCorrect) setScore((s) => s + 1);
    else {
      recordMistake({
        gameId: "aspect",
        questionRu: `${q.askSv ? q.pair.nsv : q.pair.sv} → ${q.askSv ? "СВ" : "НСВ"}?`,
        questionLang: `${pickedAspect.translation} → ${q.askSv ? "СВ" : "НСВ"}`,
        userAnswer: opt,
        correctAnswer: q.correct,
        explanation: `«${q.pair.nsv}» (НСВ) ↔ «${q.pair.sv}» (СВ) — ${pickedAspect.translation}. ${lang === "es" ? "НСВ = proceso · СВ = resultado" : "НСВ = process · СВ = result"}.`,
      });
    }
    recordGameAttempt("aspect", q.pair.nsv, isCorrect);
  };

  const submitTyped = () => {
    if (selected || !typedAnswer.trim()) return;
    const ans = typedAnswer.trim();
    setSelected(ans);
    const q = questions[idx];
    const pickedAspect = pickAspect(q.pair, lang);
    const isCorrect = ans.toLowerCase() === q.correct.toLowerCase();
    if (isCorrect) setScore((s) => s + 1);
    else {
      recordMistake({
        gameId: "aspect",
        questionRu: `${q.askSv ? q.pair.nsv : q.pair.sv} → ${q.askSv ? "СВ" : "НСВ"}?`,
        questionLang: `${pickedAspect.translation} → ${q.askSv ? "СВ" : "НСВ"}`,
        userAnswer: ans,
        correctAnswer: q.correct,
        explanation: `«${q.pair.nsv}» (НСВ) ↔ «${q.pair.sv}» (СВ) — ${pickedAspect.translation}. ${lang === "es" ? "НСВ = proceso · СВ = resultado" : "НСВ = process · СВ = result"}.`,
      });
    }
    recordGameAttempt("aspect", q.pair.nsv, isCorrect);
  };

  const next = () => {
    if (idx + 1 >= questions.length) {
      recordGame("aspect", score);
      setFinished(true);
    } else {
      setIdx((i) => i + 1);
      setSelected(null);
      setTypedAnswer("");
      setKeyboardOpen(false);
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
  // Case-insensitive status check (works for both options and typing modes)
  const status =
    selected === null ? null : selected.toLowerCase() === q.correct.toLowerCase() ? "correct" : "incorrect";
  const isCorrect = status === "correct";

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
        <div className="rounded-lg border border-white/[0.08] p-5 glass glow-soft text-center">
          {/* Level + book badge row */}
          <div className="flex items-center justify-center gap-2 mb-3 flex-wrap">
            <Badge variant="outline" className={cn("text-[10px] border", levelColor(q.pair.level))}>
              {q.pair.level ?? "A1"}
            </Badge>
            {q.pair.book && (
              <Badge variant="outline" className="text-[10px] border-white/[0.08] bg-white/[0.04] text-zinc-400">
                <BookOpen className="h-2.5 w-2.5 mr-0.5" />
                {q.pair.book === "Дорога в Россию 1" ? "Д1" : "Д2"}
              </Badge>
            )}
            <Badge
              className={
                shownAspect === "НСВ"
                  ? "bg-amber-500/20 text-amber-300 border-0 hover:bg-amber-500/20"
                  : "bg-rose-500/20 text-rose-300 border-0 hover:bg-rose-500/20"
              }
            >
              {shownAspect} · {lang === "es" ? (shownAspect === "НСВ" ? "Imperfectivo" : "Perfectivo") : (shownAspect === "НСВ" ? "Imperfective" : "Perfective")}
            </Badge>
          </div>

          <div className="text-xs text-zinc-500 mb-1">{t("verbGiven", lang)}</div>
          <div className="font-serif text-3xl font-bold mb-2 text-zinc-100 flex items-center justify-center gap-2">
            {shown}
            <PlayButton
              text={shown}
              size="sm"
              variant="icon"
              labelEs="Escuchar"
              labelEn="Listen"
            />
          </div>
          <div className="text-sm text-zinc-400 italic mb-4">
            «{pickedAspect.translation}»
          </div>

          <div className="border-t border-white/[0.08] pt-4">
            <div className="text-sm text-zinc-300 mb-2">
              {t("whichPartner", lang)}{" "}
              <span className={cn("font-medium", askedAspect === "НСВ" ? "text-amber-400" : "text-rose-400")}>
                {askedAspect}
              </span>
              ?
            </div>
            <div className="text-xs text-zinc-500 flex items-center justify-center gap-2">
              <span className="font-serif text-base">{shown}</span>
              <ArrowRight className="h-4 w-4" />
              <span className="font-serif text-base opacity-40">?</span>
            </div>
          </div>
        </div>

        {/* Smart difficulty badge + progress dots */}
        {!selected && (
          <div className="flex justify-end items-center gap-2 flex-wrap">
            <div className="flex items-center gap-1 text-[10px] text-zinc-500">
              <span className="uppercase tracking-label">
                {lang === "es" ? "Aciertos:" : "Correct:"}
              </span>
              {[0, 1, 2, 3].map((i) => (
                <span
                  key={i}
                  className={cn(
                    "h-1.5 w-1.5 rounded-full",
                    i < q.correctCount ? "bg-emerald-400" : "bg-zinc-700"
                  )}
                />
              ))}
              <span className="ml-1 font-mono">{q.correctCount}/4</span>
            </div>
            {q.forceTyping ? (
              <Badge className="bg-violet-500/15 text-violet-300 border-0 text-xs">
                {lang === "es" ? "Escritura" : "Typing"}
              </Badge>
            ) : (
              <Badge className="bg-sky-500/15 text-sky-300 border-0 text-xs">
                {lang === "es" ? "Reconocimiento" : "Recognition"}
              </Badge>
            )}
          </div>
        )}

        {/* Options mode (when NOT forceTyping) */}
        {!q.forceTyping && (
          <div className="grid grid-cols-2 gap-2">
            {q.options.map((opt) => {
              const isCorrectOpt = opt === q.correct;
              const isPicked = opt === selected;
              return (
                <button
                  key={opt}
                  onClick={() => submit(opt)}
                  disabled={!!selected}
                  className={cn(
                    "rounded-md border-2 px-4 py-3 font-serif text-lg transition-all",
                    !selected && "border-white/[0.08] hover:border-amber-500/40 hover:bg-amber-500/[0.08] text-zinc-100",
                    selected && isCorrectOpt && "border-emerald-500/50 bg-emerald-500/10 text-emerald-300",
                    selected && isPicked && !isCorrectOpt && "border-rose-500/50 bg-rose-500/10 text-rose-300",
                    selected && !isCorrectOpt && !isPicked && "border-white/[0.08] opacity-50"
                  )}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        )}

        {/* Typing mode (when forceTyping = 2+ correct answers) */}
        {q.forceTyping && !selected && (
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={typedAnswer}
                onChange={(e) => setTypedAnswer(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter" && typedAnswer.trim()) submitTyped(); }}
                placeholder={lang === "es" ? "Escribe la pareja aspectual…" : "Type the aspectual partner…"}
                aria-label={lang === "es" ? "Escribe la pareja aspectual…" : "Type the aspectual partner…"}
                className="flex-1 rounded-lg glass border-white/[0.08] px-3 py-2.5 font-serif text-base text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-amber-500/40 focus:ring-2 focus:ring-amber-500/15"
                autoFocus
              />
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setKeyboardOpen((v) => !v)}
                className="bg-white/[0.04] border-white/10 text-zinc-200 hover:bg-white/[0.08] hover:text-amber-300 hover:border-amber-500/30"
              >
                <Keyboard className="h-4 w-4" />
              </Button>
            </div>
            {keyboardOpen && (
              <CyrillicKeyboard
                onInput={(ch) => setTypedAnswer((v) => v + ch)}
                onBackspace={() => setTypedAnswer((v) => v.slice(0, -1))}
                onEnter={() => typedAnswer.trim() && submitTyped()}
                onClose={() => setKeyboardOpen(false)}
              />
            )}
            <div className="flex justify-end">
              <Button
                onClick={submitTyped}
                disabled={!typedAnswer.trim()}
                className="btn-amber border-transparent hover:btn-amber disabled:opacity-40"
              >
                {t("check", lang)} <ArrowRight className="h-3.5 w-3.5 ml-1" />
              </Button>
            </div>
          </div>
        )}

        {/* CUSTOM FEEDBACK — shows the correct answer with audio,
            BOTH НСВ/СВ examples (so user sees how each is used),
            and a suggestion explaining WHY the answer is correct when wrong. */}
        {selected && (
          <div
            className={cn(
              "rounded-lg p-4 border backdrop-blur-sm animate-scale-in",
              isCorrect
                ? "bg-emerald-500/10 border-emerald-500/30"
                : "bg-rose-500/10 border-rose-500/30"
            )}
          >
            <div className="flex items-start gap-3 mb-3">
              {isCorrect ? (
                <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
              ) : (
                <XCircle className="h-5 w-5 text-rose-400 shrink-0 mt-0.5" />
              )}
              <div className="flex-1">
                {/* Correct answer (always shown) */}
                <div className="flex items-center gap-2 flex-wrap mb-1">
                  {!isCorrect && (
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
                  {isCorrect && (
                    <span className="text-[10px] text-emerald-400/70 italic">
                      (auto-played)
                    </span>
                  )}
                </div>
                {/* Pair summary */}
                <div className="text-xs text-zinc-400 mb-3">
                  «{q.pair.nsv}» (НСВ) ↔ «{q.pair.sv}» (СВ) — {pickedAspect.translation}
                </div>
              </div>
            </div>

            {/* НСВ example */}
            <div className="rounded-md bg-amber-500/[0.06] border-l-2 border-amber-500/40 p-2 mb-2">
              <div className="text-[10px] font-semibold text-amber-400 mb-1 uppercase tracking-wide flex items-center gap-1">
                <span>НСВ · {lang === "es" ? "Imperfectivo (proceso)" : "Imperfective (process)"}</span>
              </div>
              <div className="flex items-start gap-1.5">
                <PlayButton
                  text={q.pair.exampleNsv.ru}
                  size="sm"
                  variant="icon"
                  className="mt-0.5"
                  labelEs="Escuchar ejemplo НСВ"
                  labelEn="Listen to НСВ example"
                />
                <div className="flex-1 min-w-0">
                  <div className="font-serif text-sm text-zinc-100">{q.pair.exampleNsv.ru}</div>
                  <div className="text-xs text-zinc-500 italic">{q.pair.exampleNsv.es}</div>
                </div>
              </div>
            </div>

            {/* СВ example */}
            <div className="rounded-md bg-rose-500/[0.06] border-l-2 border-rose-500/40 p-2 mb-2">
              <div className="text-[10px] font-semibold text-rose-400 mb-1 uppercase tracking-wide flex items-center gap-1">
                <span>СВ · {lang === "es" ? "Perfectivo (resultado)" : "Perfective (result)"}</span>
              </div>
              <div className="flex items-start gap-1.5">
                <PlayButton
                  text={q.pair.exampleSv.ru}
                  size="sm"
                  variant="icon"
                  className="mt-0.5"
                  labelEs="Escuchar ejemplo СВ"
                  labelEn="Listen to СВ example"
                />
                <div className="flex-1 min-w-0">
                  <div className="font-serif text-sm text-zinc-100">{q.pair.exampleSv.ru}</div>
                  <div className="text-xs text-zinc-500 italic">{q.pair.exampleSv.es}</div>
                </div>
              </div>
            </div>

            {/* Suggestion when wrong — explains the rule and why the correct answer is correct */}
            {!isCorrect && (
              <div className="rounded-md bg-sky-500/[0.06] border-l-2 border-sky-500/40 p-2 mt-2">
                <div className="text-[10px] font-semibold text-sky-400 mb-1 uppercase tracking-wide">
                  {lang === "es" ? "💡 Sugerencia" : "💡 Hint"}
                </div>
                <div className="text-xs text-zinc-300 leading-relaxed">
                  {generateSuggestion(q.pair, q.askSv, selected, lang)}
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

