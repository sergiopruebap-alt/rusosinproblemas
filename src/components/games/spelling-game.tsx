"use client";

import { useState, useMemo, useEffect } from "react";
import { PencilLine, Eye, Lightbulb, Volume2, Loader2, CheckCircle2, XCircle, ArrowRight, RotateCcw, Mic } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { VOCAB, VocabWord } from "@/lib/russian-data";
import { GameShell, shuffle } from "./_shared";
import { useSrs } from "@/lib/store";
import { useLang, t } from "@/lib/i18n";
import { pickVocab, categoryLabel, genderLabel } from "@/lib/i18n-data";
import { CyrillicKeyboard } from "@/components/shared/cyrillic-keyboard";
import { VoiceInput } from "@/components/shared/voice-input";
import { PlayButton } from "@/components/shared/play-button";
import { useTTS } from "@/hooks/use-tts";
import { cn } from "@/lib/utils";

interface Question {
  word: VocabWord;
  options: string[];     // for options mode — guaranteed unique by construction
  forceTyping: boolean;  // smart: 2-3 correct → typing mode (production written)
  forceVoice: boolean;   // smart: 4+ correct → voice mode (production oral, native speaking)
  hideLetterHints: boolean; // legacy: kept for compatibility (unused when forceVoice)
  correctCount: number;  // times this word has been answered correctly in spelling game
}

const TOTAL = 20;

function makeQuestions(
  cards: Record<string, any>,
  practicedWordIds: string[],
  wordAttempts: Record<string, number>,
  wordCorrect: Record<string, number>
): Question[] {
  // Priorizar palabras NUNCA practicadas primero, para que el usuario vea palabras nuevas
  // en cada sesión hasta haber pasado por todas las 135.
  const sorted = [...VOCAB].sort((a, b) => {
    const aPracticed = practicedWordIds.includes(a.id);
    const bPracticed = practicedWordIds.includes(b.id);
    if (aPracticed !== bPracticed) return aPracticed ? 1 : -1;
    const aAttempts = wordAttempts[a.id] ?? 0;
    const bAttempts = wordAttempts[b.id] ?? 0;
    if (aAttempts !== bAttempts) return aAttempts - bAttempts;
    const aCard = cards[`fc-${a.id}-nom`];
    const bCard = cards[`fc-${b.id}-nom`];
    const aReps = aCard?.reps ?? 0;
    const bReps = bCard?.reps ?? 0;
    const aPriority = aReps >= 1 && aReps <= 3 ? 3 : aReps >= 4 ? 2 : 1;
    const bPriority = bReps >= 1 && bReps <= 3 ? 3 : bReps >= 4 ? 2 : 1;
    if (bPriority !== aPriority) return bPriority - aPriority;
    return bReps - aReps;
  });

  return shuffle(sorted)
    .slice(0, Math.min(TOTAL, VOCAB.length))
    .map((w) => {
      // SMART DIFFICULTY based on spelling-game-specific correct count
      // (not flashcard reps which are a separate system).
      //   0-1 correct: options mode (recognition)
      //   2-3 correct: typing mode WITH letter hints (production written, with help)
      //   4+  correct: VOICE mode (production oral — speak like a native Russian)
      //                This is the ultimate mastery level: the user must SAY the word
      //                at native speed, with the adaptive countdown forcing native rhythm.
      const correctCount = wordCorrect[w.id] ?? 0;
      const forceTyping = correctCount >= 2 && correctCount < 4;
      const forceVoice = correctCount >= 4;
      const hideLetterHints = false; // legacy field, unused when forceVoice takes over

      // Distractors: dedupe by nominative AND exclude the target word's nominative.
      // Previously: VOCAB had duplicate nominatives → repeated options bug.
      // Now: build a Set of unique nominatives that differ from the target.
      const distractorPool = Array.from(
        new Set(
          VOCAB
            .filter((v) => v.id !== w.id && v.nominative !== w.nominative)
            .map((v) => v.nominative)
        )
      );
      const distractors = shuffle(distractorPool).slice(0, 3);

      // Final options: target + 3 unique distractors, all distinct by construction
      const options = shuffle([w.nominative, ...distractors]);

      return {
        word: w,
        options,
        forceTyping,
        forceVoice,
        hideLetterHints,
        correctCount,  // expose for UI badge
      };
    });
}

export function SpellingGame() {
  const { lang } = useLang();
  const {
    recordGame,
    recordMistake,
    inputMode,
    setInputMode,
    cards,
    spellingStats,
    recordSpellingAttempt,
  } = useSrs();
  const { play } = useTTS();

  const [questions, setQuestions] = useState<Question[]>(() =>
    makeQuestions(cards, spellingStats.practicedWordIds, spellingStats.wordAttempts, spellingStats.wordCorrect)
  );
  const [idx, setIdx] = useState(0);
  const [input, setInput] = useState("");
  const [selected, setSelected] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [revealed, setRevealed] = useState<number[]>([]);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [autoPlayedAudio, setAutoPlayedAudio] = useState(false);
  // Voice mode result: { transcript, isCorrect } when user speaks instead of typing
  const [voiceResult, setVoiceResult] = useState<{ transcript: string; isCorrect: boolean } | null>(null);

  const restart = () => {
    setQuestions(makeQuestions(cards, spellingStats.practicedWordIds, spellingStats.wordAttempts, spellingStats.wordCorrect));
    setIdx(0);
    setInput("");
    setSubmitted(false);
    setRevealed([]);
    setScore(0);
    setFinished(false);
    setSelected(null);
    setAutoPlayedAudio(false);
    setVoiceResult(null);
  };

  const q = questions[idx];
  const target = q?.word.nominative ?? "";

  // Smart difficulty progression:
  //   forceVoice (4+ correct) → always voice (ultimate mastery: speak like a native)
  //   forceTyping (2-3 correct) → typing or voice (user choice, both are production)
  //   neither (0-1 correct) → user's chosen inputMode (options/typing/voice)
  const effectiveMode: "options" | "typing" | "voice" = q?.forceVoice
    ? "voice"
    : q?.forceTyping
      ? (inputMode === "voice" ? "voice" : "typing")
      : inputMode;

  // Auto-play audio of the Russian word when answered CORRECTLY
  // (so the user hears the word they just wrote/spoke → reinforces listening recognition)
  useEffect(() => {
    if (!submitted || !q || autoPlayedAudio) return;
    const isCorrectNow =
      effectiveMode === "typing"
        ? input.trim().toLowerCase() === target.toLowerCase()
        : effectiveMode === "voice"
          ? voiceResult?.isCorrect === true
          : selected === target;
    if (isCorrectNow) {
      setAutoPlayedAudio(true);
      play(target);
    }
  }, [submitted, q, autoPlayedAudio, effectiveMode, input, selected, voiceResult, target, play]);

  // Voice mode: called by VoiceInput when recognition finishes.
  // Records the attempt + mistake (if wrong), same as typing.
  const submitVoice = (transcript: string, isCorrect: boolean) => {
    if (submitted || !q) return;
    setVoiceResult({ transcript, isCorrect });
    setSubmitted(true);
    if (isCorrect) {
      setScore((s) => s + 1);
    } else {
      recordMistake({
        gameId: "spelling",
        questionRu: target,
        questionLang: pickVocab(q.word, lang),
        userAnswer: `🎤 ${transcript}`,
        correctAnswer: target,
        explanation: `${pickVocab(q.word, lang)} — ${genderLabel(q.word.gender, lang)} · ${categoryLabel(q.word.category, lang)} · ${lang === "es" ? "Modo voz" : "Voice mode"}`,
      });
    }
    recordSpellingAttempt(q.word.id, isCorrect);
  };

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
    // Track this word as practiced
    recordSpellingAttempt(q.word.id, isCorrect);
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
    // Track this word as practiced
    recordSpellingAttempt(q.word.id, isCorrect);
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
      setAutoPlayedAudio(false);
      setVoiceResult(null);
    }
  };

  const revealLetter = () => {
    if (submitted) return;
    const nextIdx = revealed.length;
    if (nextIdx < target.length) {
      setRevealed([...revealed, nextIdx]);
    }
  };

  const displayWord = target.split("").map((ch, i) => {
    if (revealed.includes(i) || submitted) return ch;
    return "_";
  }).join(" ");

  if (!q) {
    return <div className="text-center py-12 text-zinc-500">{t("loading", lang)}</div>;
  }

  // Compute vocabulary coverage stats
  const totalVocab = VOCAB.length;
  const practicedCount = spellingStats.practicedWordIds.length;
  const coveragePct = totalVocab > 0 ? Math.round((practicedCount / totalVocab) * 100) : 0;
  const newWordsThisSession = questions.filter(
    (qq) => !spellingStats.practicedWordIds.includes(qq.word.id)
  ).length;

  if (finished) {
    const sessionPct = questions.length > 0 ? Math.round((score / questions.length) * 100) : 0;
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
        {/* Session result */}
        <div className="text-center py-6 space-y-3">
          <div className="text-5xl font-bold text-gradient-amber">
            {score} <span className="text-zinc-600">/</span> {questions.length}
          </div>
          <div className="text-sm text-zinc-500">({sessionPct}% {lang === "es" ? "de aciertos esta sesión" : "correct this session"})</div>
        </div>
        {/* Vocab coverage — the REAL progress indicator */}
        <div className="rounded-lg glass border-white/[0.08] p-4 mb-4">
          <div className="text-[10px] tracking-label text-zinc-500 mb-2 uppercase">
            {lang === "es" ? "Vocabulario total practicado" : "Total vocabulary practiced"}
          </div>
          <div className="flex items-center justify-between mb-2">
            <div>
              <span className="text-2xl font-bold text-emerald-300 font-serif">{practicedCount}</span>
              <span className="text-zinc-500 text-sm"> / {totalVocab} </span>
              <span className="text-xs text-zinc-500">{lang === "es" ? "palabras únicas" : "unique words"}</span>
            </div>
            <Badge variant="outline" className="border-emerald-500/30 bg-emerald-500/10 text-emerald-300">
              {coveragePct}% {lang === "es" ? "cubierto" : "covered"}
            </Badge>
          </div>
          <div className="h-2 rounded-full bg-white/[0.06] overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-emerald-400 to-teal-500 transition-all"
              style={{ width: `${coveragePct}%` }}
            />
          </div>
          <div className="text-[10px] text-zinc-500 mt-2 leading-relaxed">
            {coveragePct === 100
              ? (lang === "es"
                  ? "¡Has practicado TODAS las palabras! Ahora las estás repitiendo para afianzarlas."
                  : "You've practiced ALL the words! Now you're cycling through them to reinforce.")
              : (lang === "es"
                  ? `Te faltan ${totalVocab - practicedCount} palabras por practicar. En esta sesión practicaste ${newWordsThisSession} palabras nuevas.`
                  : `${totalVocab - practicedCount} words left to practice. This session you practiced ${newWordsThisSession} new words.`)}
          </div>
        </div>
        <div className="flex justify-center gap-2">
          <Button onClick={restart} className="btn-amber border-transparent hover:btn-amber">
            <RotateCcw className="h-4 w-4 mr-1" /> {t("playAgain", lang)}
          </Button>
        </div>
      </GameShell>
    );
  }

  const isCorrect = submitted && (
    effectiveMode === "typing"
      ? input.trim().toLowerCase() === target.toLowerCase()
      : effectiveMode === "voice"
        ? voiceResult?.isCorrect === true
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
        {/* Vocab coverage mini-header — always visible so user knows real progress */}
        <div className="rounded-md glass border-white/[0.06] px-3 py-2 flex items-center justify-between gap-2 text-[11px]">
          <span className="text-zinc-500">
            {lang === "es" ? "Vocabulario cubierto:" : "Vocab coverage:"}
          </span>
          <span className="text-emerald-300 font-semibold font-serif">
            {practicedCount}/{totalVocab}
          </span>
          <div className="flex-1 h-1 rounded-full bg-white/[0.06] overflow-hidden max-w-32">
            <div
              className="h-full bg-gradient-to-r from-emerald-400 to-teal-500"
              style={{ width: `${coveragePct}%` }}
            />
          </div>
          <span className="text-zinc-500">{coveragePct}%</span>
        </div>

        {/* Mode toggle inside the game.
            Hidden when forceVoice (4+ correct → voice is the mastery level, no choice).
            Options/Typing only when not forceTyping (smart difficulty forces production).
            Voice button always available when not forceVoice. */}
        {!submitted && !q.forceVoice && (
          <div className="flex justify-end gap-1">
            {!q.forceTyping && (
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
            )}
            {!q.forceTyping && (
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
            )}
            <button
              onClick={() => setInputMode("voice")}
              className={cn(
                "rounded-full px-3 py-1 text-xs font-medium transition-all border inline-flex items-center gap-1",
                inputMode === "voice"
                  ? "bg-amber-500 text-zinc-900 border-amber-500"
                  : "bg-white/[0.03] text-zinc-400 border-white/[0.08] hover:border-amber-500/40 hover:text-zinc-100"
              )}
            >
              <Mic className="h-3 w-3" />
              {t("inputModeVoice", lang)}
            </button>
          </div>
        )}

        {/* Smart difficulty badge — shows the user's progress on THIS word
            (how many times answered correctly in the spelling game).
            This is the "intelligent" progression the user requested:
            0-1 correct → options mode (recognition)
            2-3 correct → typing mode WITH hints (production + help)
            4+ correct  → typing mode NO hints (full mastery) */}
        {!submitted && (
          <div className="flex justify-end items-center gap-2 flex-wrap">
            {/* Per-word correct count dots: ●●○○ = 2 correct out of 4 to reach mastery */}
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
            {/* Mode badge — shows the current smart-difficulty level */}
            {q.forceVoice ? (
              <Badge className="bg-rose-500/15 text-rose-300 border-0 text-xs">
                <Mic className="h-3 w-3 mr-1" />
                {lang === "es" ? "Maestría (voz nativa)" : "Mastery (native voice)"}
              </Badge>
            ) : q.forceTyping ? (
              <Badge className="bg-violet-500/15 text-violet-300 border-0 text-xs">
                <PencilLine className="h-3 w-3 mr-1" />
                {lang === "es" ? "Escritura (con pistas)" : "Typing (with hints)"}
              </Badge>
            ) : (
              <Badge className="bg-sky-500/15 text-sky-300 border-0 text-xs">
                {lang === "es" ? "Reconocimiento (opciones)" : "Recognition (options)"}
              </Badge>
            )}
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
              {effectiveMode === "typing"
                ? t("typeWord", lang)
                : effectiveMode === "voice"
                  ? (lang === "es" ? "Pulsa el micrófono y di la palabra en ruso" : "Press the mic and say the word in Russian")
                  : (lang === "es" ? "Elige la palabra correcta" : "Choose the correct word")}
            </div>

            {/* Letter hint display (typing mode only, NOT in mastered mode) */}
            {effectiveMode === "typing" && !q.hideLetterHints && !submitted && (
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
                  aria-label={t("typeHere", lang)}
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

            {/* Voice mode — microphone with adaptive countdown */}
            {effectiveMode === "voice" && !submitted && (
              <div className="py-2">
                <VoiceInput
                  target={target}
                  onResult={submitVoice}
                  resetKey={`${q.word.id}-${idx}`}
                  allowSelfAssessment
                />
              </div>
            )}
          </div>
        </div>

        {/* CUSTOM FEEDBACK — always shows the Russian word (large) + audio button,
            whether the answer was correct or incorrect.
            Replaces the standard AnswerFeedback which only showed the answer on incorrect. */}
        {submitted && (
          <div
            className={cn(
              "rounded-lg p-4 border backdrop-blur-sm animate-scale-in",
              isCorrect
                ? "bg-emerald-500/10 border-emerald-500/30"
                : "bg-rose-500/10 border-rose-500/30"
            )}
          >
            <div className="flex items-start gap-3">
              {isCorrect ? (
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-500/20 text-emerald-400 shrink-0 mt-0.5">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
              ) : (
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-rose-500/20 text-rose-400 shrink-0 mt-0.5">
                  <XCircle className="h-5 w-5" />
                </div>
              )}
              <div className="flex-1 min-w-0">
                {/* The Russian word — ALWAYS shown (large, with audio button) */}
                <div className="flex items-center gap-2 flex-wrap mb-1">
                  <span className="font-serif text-2xl text-zinc-50 leading-tight">
                    {target}
                  </span>
                  <PlayButton
                    text={target}
                    size="md"
                    variant="icon"
                    labelEs="Escuchar palabra rusa"
                    labelEn="Listen to Russian word"
                  />
                  {isCorrect && (
                    <span className="text-[10px] text-emerald-400/80 italic">
                      {lang === "es" ? "(reproducción automática al acertar)" : "(auto-played on correct)"}
                    </span>
                  )}
                </div>
                {/* Translation (smaller, secondary) */}
                <div className="text-sm text-zinc-400 italic mb-1">
                  {pickVocab(q.word, lang)} — {genderLabel(q.word.gender, lang)} · {categoryLabel(q.word.category, lang)}
                </div>
                {/* If incorrect, also show the user's wrong answer */}
                {!isCorrect && (
                  <div className="text-xs text-rose-300/80 mt-1">
                    {lang === "es" ? "Tu respuesta: " : "Your answer: "}
                    <span className="font-serif line-through">
                      {effectiveMode === "typing" ? input.trim() : selected}
                    </span>
                  </div>
                )}
              </div>
            </div>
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

        {/* Action buttons BEFORE submit (typing mode) */}
        {!submitted && (
          <div className="flex justify-center gap-2">
            {effectiveMode === "typing" && (
              <>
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
        )}
      </div>
    </GameShell>
  );
}
