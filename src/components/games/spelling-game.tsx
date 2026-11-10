"use client";

import { useState, useMemo } from "react";
import { PencilLine, Eye, Lightbulb } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { VOCAB, VocabWord } from "@/lib/russian-data";
import { GameShell, GameResults, AnswerFeedback, shuffle } from "./_shared";
import { useSrs } from "@/lib/store";
import { useLang, t } from "@/lib/i18n";
import { pickVocab, categoryLabel, genderLabel } from "@/lib/i18n-data";
import { CyrillicKeyboard } from "@/components/shared/cyrillic-keyboard";
import { cn } from "@/lib/utils";

interface Question {
  word: VocabWord;
  options: string[];     // for options mode
  forceTyping: boolean;  // progressive difficulty: force typing after 2+ correct
  hideLetterHints: boolean; // level 3+: no letter hints
}

const TOTAL = 20;

function makeQuestions(cards: Record<string, any>): Question[] {
  // Priorizar palabras que se han repasado en flashcards (tienen card state)
  // Ordenar: PRIMERO las palabras que se están aprendiendo en flashcards (reps 1-3)
  // luego las dominadas (reps >= 4, para reforzar), luego las nuevas (reps 0)
  const sorted = [...VOCAB].sort((a, b) => {
    const aCard = cards[`fc-${a.id}-nom`];
    const bCard = cards[`fc-${b.id}-nom`];
    const aReps = aCard?.reps ?? 0;
    const bReps = bCard?.reps ?? 0;
    // Priority: words being learned (1-3) > mastered (4+, reinforce) > new (0)
    const aPriority = aReps >= 1 && aReps <= 3 ? 3 : aReps >= 4 ? 2 : 1;
    const bPriority = bReps >= 1 && bReps <= 3 ? 3 : bReps >= 4 ? 2 : 1;
    if (bPriority !== aPriority) return bPriority - aPriority;
    // Within same priority, prefer higher reps first (more familiar = more ready for writing)
    return bReps - aReps;
  });

  return shuffle(sorted)
    .slice(0, Math.min(TOTAL, VOCAB.length))
    .map((w) => {
      const card = cards[`fc-${w.id}-nom`];
      const reps = card?.reps ?? 0;
      // Progressive difficulty matching flashcard recall levels:
      // reps 0-1: options mode (recognition)
      // reps 2-3: force typing with letter hints
      // reps >= 4: force typing WITHOUT letter hints (full mastery)
      const forceTyping = reps >= 2;
      const hideLetterHints = reps >= 4;

      // Generate options (correct + 3 distractors)
      const distractors = shuffle(
        VOCAB.filter((v) => v.id !== w.id)
          .map((v) => v.nominative)
      ).slice(0, 3);

      return {
        word: w,
        options: shuffle([w.nominative, ...distractors]),
        forceTyping,
        hideLetterHints,
      };
    });
}

export function SpellingGame() {
  const { lang } = useLang();
  const { recordGame, recordMistake, inputMode, setInputMode, cards } = useSrs();
  const [questions, setQuestions] = useState<Question[]>(() => makeQuestions(cards));
  const [idx, setIdx] = useState(0);
  const [input, setInput] = useState("");
  const [selected, setSelected] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [revealed, setRevealed] = useState<number[]>([]);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const restart = () => {
    setQuestions(makeQuestions(cards));
    setIdx(0);
    setInput("");
    setSubmitted(false);
    setRevealed([]);
    setScore(0);
    setFinished(false);
    setSelected(null);
  };

  const q = questions[idx];
  const target = q?.word.nominative ?? "";

  // Determine effective mode: if forceTyping (progressive difficulty), use typing
  const effectiveMode: "options" | "typing" = q?.forceTyping ? "typing" : inputMode;

  const submitTyped = () => {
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

  const submitOption = (opt: string) => {
    if (submitted) return;
    setSelected(opt);
    setSubmitted(true);
    const isCorrect = opt === target;
    if (isCorrect) {
      setScore((s) => s + 1);
    } else {
      recordMistake({
        gameId: "spelling",
        questionRu: target,
        questionLang: pickVocab(q.word, lang),
        userAnswer: opt,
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
      setSelected(null);
    }
  };

  const revealLetter = () => {
    if (submitted) return;
    const nextIdx = revealed.length;
    if (nextIdx < target.length) {
      setRevealed([...revealed, nextIdx]);
    }
  };

  // Show the word with revealed letters as hints (typing mode only)
  const displayWord = target.split("").map((ch, i) => {
    if (revealed.includes(i) || submitted) return ch;
    return "_";
  }).join(" ");

  if (!q) {
    return <div className="text-center py-12 text-zinc-500">{t("loading", lang)}</div>;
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

  const isCorrect = submitted && (
    effectiveMode === "typing"
      ? input.trim().toLowerCase() === target.toLowerCase()
      : selected === target
  );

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
        {/* Mode toggle inside the game (only if not forceTyping) */}
        {!submitted && !q.forceTyping && (
          <div className="flex justify-end gap-1">
            <button
              onClick={() => setInputMode("options")}
              className={cn(
                "rounded-full px-3 py-1 text-xs font-medium transition-all border",
                inputMode === "options"
                  ? "bg-amber-500 text-zinc-900 border-amber-500"
                  : "bg-white/[0.03] text-zinc-400 border-white/[0.08] hover:border-amber-500/40 hover:text-zinc-100"
              )}
            >
              {t("inputModeOptions", lang)}
            </button>
            <button
              onClick={() => setInputMode("typing")}
              className={cn(
                "rounded-full px-3 py-1 text-xs font-medium transition-all border",
                inputMode === "typing"
                  ? "bg-amber-500 text-zinc-900 border-amber-500"
                  : "bg-white/[0.03] text-zinc-400 border-white/[0.08] hover:border-amber-500/40 hover:text-zinc-100"
              )}
            >
              {t("inputModeTyping", lang)}
            </button>
          </div>
        )}

        {/* Progressive difficulty badge */}
        {q.forceTyping && !submitted && (
          <div className="flex justify-end">
            <Badge className="bg-violet-500/15 text-violet-300 border-0 text-xs">
              <PencilLine className="h-3 w-3 mr-1" /> {t("typingChallenge", lang)}
            </Badge>
          </div>
        )}

        <div className="rounded-lg border border-white/[0.08] p-5 glass glow-soft">
          <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
            <Badge variant="outline" className="bg-white/[0.05] text-zinc-300 border-white/[0.08]">
              {genderLabel(q.word.gender, lang)} · {categoryLabel(q.word.category, lang)}
            </Badge>
            <div className="text-xs text-zinc-500">{target.length} {t("lettersHint", lang)}</div>
          </div>

          <div className="text-center py-2">
            {/* La traducción (prompt) SIEMPRE visible */}
            <div className="text-lg text-zinc-300 italic mb-2">«{pickVocab(q.word, lang)}»</div>
            <div className="text-xs text-zinc-500 mb-3">
              {effectiveMode === "typing" ? t("typeWord", lang) : (lang === "es" ? "Elige la palabra correcta" : "Choose the correct word")}
            </div>

            {/* Letter hint display (typing mode only, NOT in mastered mode) */}
            {effectiveMode === "typing" && !q.hideLetterHints && (
              <div className="font-serif text-3xl font-bold tracking-wider mb-4 min-h-[3rem] flex items-center justify-center text-zinc-100">
                {displayWord}
              </div>
            )}
            {/* Mastered mode: show letter count but NOT the hints */}
            {effectiveMode === "typing" && q.hideLetterHints && !submitted && (
              <div className="text-sm text-zinc-500 mb-4">
                {target.length} {t("lettersHint", lang)}
              </div>
            )}

            {/* Input (typing mode) */}
            {effectiveMode === "typing" && !submitted && (
              <>
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => { if (e.key === "Enter" && input.trim()) submitTyped(); }}
                  disabled={submitted}
                  placeholder={t("typeHere", lang)}
                  className={cn(
                    "w-full max-w-xs mx-auto block rounded-md border-2 px-4 py-3 font-serif text-xl text-center transition-all",
                    !submitted && "border-white/[0.08] bg-white/[0.03] text-zinc-100 focus:border-amber-500/40 focus:outline-none",
                    submitted && isCorrect && "border-emerald-500/50 bg-emerald-500/10 text-emerald-300",
                    submitted && !isCorrect && "border-rose-500/50 bg-rose-500/10 text-rose-300",
                  )}
                  autoFocus
                />
                <CyrillicKeyboard
                  onInput={(ch) => setInput((v) => v + ch)}
                  onBackspace={() => setInput((v) => v.slice(0, -1))}
                  onEnter={() => { if (input.trim()) submitTyped(); }}
                  className="max-w-md mx-auto mt-3"
                />
              </>
            )}

            {/* Options (options mode) */}
            {effectiveMode === "options" && !submitted && (
              <div className="grid grid-cols-2 gap-2 max-w-xs mx-auto">
                {q.options.map((opt) => {
                  const isCorrectOpt = opt === target;
                  const isPicked = opt === selected;
                  return (
                    <button
                      key={opt}
                      onClick={() => submitOption(opt)}
                      disabled={submitted}
                      className={cn(
                        "rounded-md border-2 px-4 py-3 font-serif text-lg transition-all",
                        !submitted && "border-white/[0.08] hover:border-amber-500/40 hover:bg-amber-500/[0.08] text-zinc-100",
                        submitted && isCorrectOpt && "border-emerald-500/50 bg-emerald-500/10 text-emerald-300",
                        submitted && isPicked && !isCorrectOpt && "border-rose-500/50 bg-rose-500/10 text-rose-300",
                        submitted && !isCorrectOpt && !isPicked && "border-white/[0.08] opacity-50"
                      )}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            )}

            {/* Submitted result display */}
            {submitted && effectiveMode === "typing" && (
              <div className="font-serif text-xl mt-2">
                <span className="text-zinc-500">{lang === "es" ? "Tu respuesta: " : "Your answer: "}</span>
                <span className={isCorrect ? "text-emerald-400" : "text-rose-400 line-through"}>{input.trim()}</span>
              </div>
            )}
          </div>
        </div>

        {/* Actions */}
        {!submitted ? (
          <div className="flex justify-center gap-2">
            {effectiveMode === "typing" && (
              <>
                {/* Only show reveal letter button if NOT in mastered mode */}
                {!q.hideLetterHints && (
                  <Button variant="outline" size="sm" onClick={revealLetter} disabled={revealed.length >= target.length} className="bg-white/[0.04] border-white/10 text-zinc-200 hover:bg-white/[0.08] hover:border-amber-500/30 hover:text-amber-300">
                    <Lightbulb className="h-3.5 w-3.5 mr-1" /> {t("revealLetter", lang)} ({revealed.length}/{target.length})
                  </Button>
                )}
                <Button onClick={submitTyped} disabled={!input.trim()} className="btn-amber border-transparent">
                  {t("check2", lang)}
                </Button>
              </>
            )}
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
