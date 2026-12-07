"use client";

import { useMemo, useState, useEffect, useRef } from "react";
import {
  Trophy,
  ArrowLeft,
  ArrowRight,
  Volume2,
  Eye,
  EyeOff,
  CheckCircle2,
  XCircle,
  Sparkles,
  BookOpen,
  GraduationCap,
  ListTree,
  RotateCcw,
  HelpCircle,
  Mic,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { CyrillicKeyboard } from "@/components/shared/cyrillic-keyboard";
import { VoiceInput } from "@/components/shared/voice-input";
import { useSrs } from "@/lib/store";
import { useLang, t } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import {
  LEARNING_STAGES,
  phrasesByStage,
  type LearningPhrase,
  type LearningStage,
} from "@/lib/learning-path-data";
import {
  tagSentence,
  POS_COLORS,
  type RussianPOS,
} from "@/lib/russian-pos-tagger";
import { useTTS } from "@/hooks/use-tts";
import { shuffle } from "@/components/games/_shared";

// ============================================================
//  MEMORY GAME — Metodología de "memoria productiva fading"
//
//  Ciclo por frase (5 pasos):
//   1. study        — frase rusa visible con colores POS + audio + traducción
//   2. copy-blurred — frase poco difuminada, escribes en ruso
//   3. copy-faded   — frase muy difuminada, escribes de memoria
//   4. produce      — solo traducción (ES/EN), escribes ruso
//   5. dictation    — solo audio, escribes lo que oyes
// ============================================================

type Phase = "intro" | "study" | "copy-blurred" | "copy-faded" | "produce" | "dictation" | "phrase-done" | "results";

interface Props {
  stageId: number;
  onExit: () => void;
}

const PHASES: Phase[] = ["study", "copy-blurred", "copy-faded", "produce", "dictation"];

const PHASE_META: Record<Exclude<Phase, "intro" | "phrase-done" | "results">, { labelEs: string; labelEn: string; icon: React.ElementType }> = {
  study: { labelEs: "Estudio", labelEn: "Study", icon: BookOpen },
  "copy-blurred": { labelEs: "Copia difuminada", labelEn: "Blurred copy", icon: EyeOff },
  "copy-faded": { labelEs: "Copia muy difuminada", labelEn: "Very blurred", icon: EyeOff },
  produce: { labelEs: "Producción", labelEn: "Production", icon: Sparkles },
  dictation: { labelEs: "Dictado", labelEn: "Dictation", icon: Volume2 },
};

function normalize(s: string): string {
  return s
    .trim()
    .toLowerCase()
    .replace(/[.,!?;:"«»()]/g, "")
    .replace(/\s+/g, " ");
}

// Render a Russian sentence with colored spans by POS
function ColoredRussian({
  text,
  blurPx = 0,
  showColors = true,
}: {
  text: string;
  blurPx?: number;
  showColors?: boolean;
}) {
  const tokens = useMemo(() => tagSentence(text), [text]);
  return (
    <div
      className={cn("font-serif text-xl md:text-2xl text-zinc-100 leading-snug", blurPx > 0 && "select-none")}
      style={blurPx > 0 ? { filter: `blur(${blurPx}px)` } : undefined}
    >
      {tokens.map((tok, i) => {
        const color = POS_COLORS[tok.pos];
        if (!showColors || tok.pos === "punctuation" || tok.pos === "unknown") {
          return (
            <span key={i} className="text-zinc-100">
              {tok.word}{" "}
            </span>
          );
        }
        return (
          <span
            key={i}
            className={cn("rounded px-0.5", color.text, color.bg, `border ${color.border}`)}
            title={color.label}
          >
            {tok.word}
          </span>
        );
      })}
    </div>
  );
}

// Color legend
function POSLegend({ lang }: { lang: "es" | "en" }) {
  const items: RussianPOS[] = ["noun", "verb", "adjective", "pronoun", "preposition", "adverb", "conjunction", "particle", "numeral"];
  return (
    <div className="flex flex-wrap gap-1.5 text-[10px]">
      {items.map((pos) => {
        const c = POS_COLORS[pos];
        return (
          <span
            key={pos}
            className={cn("inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 border", c.bg, c.border, c.text)}
          >
            <span className="font-medium">{c.dot}</span>
            <span>{lang === "es" ? c.label : c.labelEn}</span>
          </span>
        );
      })}
    </div>
  );
}

export function MemoryGame({ stageId, onExit }: Props) {
  const { lang } = useLang();
  const { recordGame, memoryGameProgress, saveMemoryGameProgress, clearMemoryGameProgress, recordMistake } = useSrs();
  const { play, loading: ttsLoading } = useTTS();

  const stage: LearningStage | undefined = useMemo(
    () => LEARNING_STAGES.find((s) => s.id === stageId),
    [stageId]
  );
  const phrases = useMemo(() => phrasesByStage(stageId), [stageId]);

  // Restore persisted progress (if any) — keyed by stageId, so each stage
  // remembers its own position independently. Survives navigation away/back.
  const savedProgress = memoryGameProgress[stageId];
  const [phraseIdx, setPhraseIdx] = useState(savedProgress?.phraseIdx ?? 0);
  const [phaseIdx, setPhaseIdx] = useState(savedProgress?.phaseIdx ?? 0); // index into PHASES
  const [userInput, setUserInput] = useState("");
  const [feedback, setFeedback] = useState<"correct" | "incorrect" | null>(null);
  const [score, setScore] = useState(savedProgress?.score ?? 0);
  const [attempts, setAttempts] = useState(savedProgress?.attempts ?? 0);
  const [keyboardOpen, setKeyboardOpen] = useState(false);
  // Voice mode: user speaks the phrase instead of typing it.
  // Available in all typing phases (copy-blurred, copy-faded, produce, dictation).
  const [useVoice, setUseVoice] = useState(false);
  const [showTranslation, setShowTranslation] = useState(true);
  const [done, setDone] = useState(savedProgress?.done ?? false);

  // Persist progress to store on every state change so the user can navigate
  // away and come back without losing their place.
  useEffect(() => {
    saveMemoryGameProgress(stageId, { phraseIdx, phaseIdx, score, attempts, done });
  }, [stageId, phraseIdx, phaseIdx, score, attempts, done, saveMemoryGameProgress]);

  const currentPhrase: LearningPhrase | undefined = phrases[phraseIdx];
  const currentPhase: Phase = done ? "results" : (currentPhrase ? PHASES[phaseIdx] : "results");

  // Auto-play audio on study phase and dictation phase
  useEffect(() => {
    if (!currentPhrase) return;
    if (currentPhase === "study" || currentPhase === "dictation") {
      // Small delay to let UI settle
      const timer = setTimeout(() => {
        play(currentPhrase.ru, {});
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [currentPhase, phraseIdx, currentPhrase, play]);

  if (!stage || !currentPhrase) {
    if (done) {
      // Results screen
      const pct = attempts > 0 ? Math.round((score / attempts) * 100) : 0;
      return (
        <Card className="text-center py-10 glass-elevated border-white/[0.08] glow-soft-lg animate-scale-in overflow-hidden relative">
          <div className="absolute inset-0 mesh-amber opacity-30 pointer-events-none" />
          <CardContent className="pt-6 space-y-4 relative">
            <div className="inline-flex h-20 w-20 items-center justify-center rounded-full mx-auto border bg-amber-500/15 text-amber-400 border-amber-500/30 animate-pulse-glow">
              <Trophy className="h-10 w-10" />
            </div>
            <div>
              <h3 className="font-serif text-3xl font-bold mb-1 text-gradient-light">
                {lang === "es" ? "¡Etapa completada!" : "Stage complete!"}
              </h3>
              <p className="text-zinc-400">
                {lang === "es"
                  ? `Has practicado ${phrases.length} frases con ${attempts} intentos.`
                  : `You practiced ${phrases.length} phrases with ${attempts} attempts.`}
              </p>
            </div>
            <div className="text-5xl font-bold text-gradient-amber">
              {score} <span className="text-zinc-600">/</span> {attempts}
            </div>
            <div className="text-sm text-zinc-500">({pct}% {lang === "es" ? "de aciertos" : "correct"})</div>
            <div className="pt-2 flex flex-wrap gap-2 justify-center">
              <Button onClick={onExit} className="btn-amber border-transparent hover:btn-amber">
                <ArrowLeft className="h-4 w-4 mr-1" />
                {lang === "es" ? "Volver a las etapas" : "Back to stages"}
              </Button>
            </div>
          </CardContent>
        </Card>
      );
    }
    return (
      <Card className="text-center py-10 glass-elevated border-white/[0.08]">
        <CardContent className="pt-6 space-y-3">
          <p className="text-zinc-400">{lang === "es" ? "Etapa no encontrada." : "Stage not found."}</p>
          <Button onClick={onExit} variant="outline">{lang === "es" ? "Volver" : "Back"}</Button>
        </CardContent>
      </Card>
    );
  }

  const checkAnswer = () => {
    if (feedback || !userInput.trim()) return;
    const correct = normalize(userInput) === normalize(currentPhrase.ru);
    setFeedback(correct ? "correct" : "incorrect");
    setAttempts((a) => a + 1);
    if (correct) {
      setScore((s) => s + 1);
    } else {
      // Record the spelling/writing mistake to "Mis errores"
      // so the user can practice it later with active recall.
      // Includes the phase context (which step of the fading cycle they were on)
      // and the stage theme for reference.
      const phaseLabel = PHASE_META[currentPhase as Exclude<Phase, "intro" | "phrase-done" | "results">];
      recordMistake({
        gameId: "memory-game",
        questionRu: currentPhrase.ru,
        questionLang: lang === "es" ? currentPhrase.es : currentPhrase.en,
        userAnswer: userInput.trim(),
        correctAnswer: currentPhrase.ru,
        explanation: lang === "es"
          ? `Etapa ${stage?.themeEs ?? ""} · Fase: ${phaseLabel?.labelEs ?? ""}. Traducción: ${currentPhrase.es}`
          : `Stage ${stage?.themeEn ?? ""} · Phase: ${phaseLabel?.labelEn ?? ""}. Translation: ${currentPhrase.en}`,
      });
    }
  };

  // Voice mode: called by VoiceInput when recognition finishes.
  // Mirrors checkAnswer but uses the spoken transcript instead of userInput.
  const submitVoice = (transcript: string, isCorrect: boolean) => {
    if (feedback) return;
    setFeedback(isCorrect ? "correct" : "incorrect");
    setAttempts((a) => a + 1);
    if (isCorrect) {
      setScore((s) => s + 1);
    } else {
      // Record the oral mistake to "Mis errores" with the transcript
      // so the user can practice it later with active recall.
      const phaseLabel = PHASE_META[currentPhase as Exclude<Phase, "intro" | "phrase-done" | "results">];
      recordMistake({
        gameId: "memory-game",
        questionRu: currentPhrase.ru,
        questionLang: lang === "es" ? currentPhrase.es : currentPhrase.en,
        userAnswer: `🎤 ${transcript}`,
        correctAnswer: currentPhrase.ru,
        explanation: lang === "es"
          ? `Etapa ${stage?.themeEs ?? ""} · Fase: ${phaseLabel?.labelEs ?? ""} · Modo voz. Traducción: ${currentPhrase.es}`
          : `Stage ${stage?.themeEn ?? ""} · Phase: ${phaseLabel?.labelEn ?? ""} · Voice mode. Translation: ${currentPhrase.en}`,
      });
    }
  };

  const nextStep = () => {
    setFeedback(null);
    setUserInput("");
    setKeyboardOpen(false);

    if (phaseIdx + 1 < PHASES.length) {
      setPhaseIdx((i) => i + 1);
    } else {
      // phrase done, move to next phrase
      if (phraseIdx + 1 < phrases.length) {
        setPhraseIdx((i) => i + 1);
        setPhaseIdx(0);
      } else {
        // session done
        recordGame("memory-game", score);
        setDone(true);
      }
    }
  };

  const restartStage = () => {
    // Clear persisted progress so the next mount starts fresh
    clearMemoryGameProgress(stageId);
    setPhraseIdx(0);
    setPhaseIdx(0);
    setUserInput("");
    setFeedback(null);
    setScore(0);
    setAttempts(0);
    setKeyboardOpen(false);
    setDone(false);
  };

  // ---------- INTRO phase ----------
  if (currentPhase === "study" && phaseIdx === 0 && phraseIdx === 0 && !feedback) {
    // Check if this is the very first time entering the stage — show intro overlay
    // Actually, let's skip the separate intro phase and go directly to study for the first phrase.
  }

  const totalSteps = phrases.length * PHASES.length;
  const currentStep = phraseIdx * PHASES.length + phaseIdx + 1;
  const progressVal = ((currentStep - 1) / totalSteps) * 100;

  const phaseInfo = PHASE_META[currentPhase as Exclude<Phase, "intro" | "phrase-done" | "results">];
  const PhaseIcon = phaseInfo?.icon ?? BookOpen;

  // For "produce" and "dictation" phases, hide the Russian
  const hideRussian = currentPhase === "produce" || currentPhase === "dictation";
  // For "copy-blurred" and "copy-faded", show blurred Russian
  const blurPx =
    currentPhase === "copy-blurred" ? 3 :
    currentPhase === "copy-faded" ? 8 : 0;

  return (
    <div className="space-y-4 animate-fade-in">
      {/* Header */}
      <div className="flex items-start justify-between gap-3 flex-wrap">
        <div className="min-w-0 flex-1">
          <h2 className="font-serif text-2xl md:text-3xl font-bold flex items-center gap-2 text-gradient-light">
            <GraduationCap className="h-6 w-6 text-amber-400" />
            {lang === "es" ? stage.themeEs : stage.themeEn}
          </h2>
          <p className="text-sm text-zinc-400 mt-0.5">
            <span className="font-serif italic">{stage.themeRu}</span> ·{" "}
            {lang === "es" ? "Etapa" : "Stage"} {stage.id} · {stage.level}
          </p>
        </div>
        <Button variant="outline" size="sm" onClick={onExit} className="bg-white/[0.04] border-white/10 text-zinc-200 hover:bg-white/[0.08] hover:text-amber-300 hover:border-amber-500/30">
          <ArrowLeft className="h-3.5 w-3.5 mr-1" /> {lang === "es" ? "Etapas" : "Stages"}
        </Button>
      </div>

      {/* Progress */}
      <div className="flex items-center justify-between text-xs text-zinc-500">
        <span>
          {lang === "es" ? "Frase" : "Phrase"}{" "}
          <span className="font-semibold text-zinc-300">{phraseIdx + 1}</span>
          {" "}/{phrases.length} ·{" "}
          {lang === "es" ? "Paso" : "Step"}{" "}
          <span className="font-semibold text-zinc-300">{phaseIdx + 1}</span>
          {" "}/ 5
        </span>
        <span className="flex items-center gap-1.5">
          <Trophy className="h-3 w-3 text-amber-400" />
          {t("hits", lang)}: <span className="font-semibold text-amber-300">{score}</span>
          <span className="text-zinc-600">/</span>
          <span className="text-zinc-400">{attempts}</span>
        </span>
      </div>
      <Progress value={progressVal} className="h-1.5 progress-premium bg-white/[0.06]" />

      {/* Phase chips */}
      <div className="flex flex-wrap gap-1.5">
        {PHASES.map((p, i) => {
          const meta = PHASE_META[p as Exclude<Phase, "intro" | "phrase-done" | "results">];
          const Icon = meta.icon;
          const isActive = i === phaseIdx;
          const isDone = i < phaseIdx;
          return (
            <span
              key={p}
              className={cn(
                "inline-flex items-center gap-1 rounded-md px-2 py-1 text-[10px] border transition-all",
                isActive
                  ? "bg-amber-500/15 border-amber-500/40 text-amber-300"
                  : isDone
                  ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-300"
                  : "bg-white/[0.03] border-white/[0.06] text-zinc-500"
              )}
            >
              <Icon className="h-3 w-3" />
              <span>{i + 1}. {lang === "es" ? meta.labelEs : meta.labelEn}</span>
              {isDone && <CheckCircle2 className="h-3 w-3" />}
            </span>
          );
        })}
      </div>

      {/* Main card */}
      <Card className="glass-elevated border-white/[0.08] glow-soft overflow-hidden">
        <div className="h-1 bg-gradient-to-r from-amber-400 via-fuchsia-500 to-violet-500" />
        <CardContent className="pt-5 space-y-4">
          {/* Phase label */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Badge variant="outline" className="border-amber-500/30 bg-amber-500/10 text-amber-300">
              <PhaseIcon className="h-3 w-3 mr-1" />
              {lang === "es" ? phaseInfo.labelEs : phaseInfo.labelEn}
            </Badge>
            {currentPhrase.note && (
              <button
                onClick={() => setShowTranslation((v) => !v)}
                className="tap-area text-[10px] text-zinc-500 hover:text-amber-300 transition-colors inline-flex items-center gap-1"
              >
                <HelpCircle className="h-3 w-3" />
                {showTranslation
                  ? (lang === "es" ? "Nota disponible" : "Note available")
                  : (lang === "es" ? "Ver nota" : "Show note")}
              </button>
            )}
          </div>

          {/* STUDY phase — show phrase clearly with colors + audio */}
          {currentPhase === "study" && (
            <div className="space-y-4">
              <div className="rounded-xl glass-strong border-l-2 border-amber-500/50 p-4 space-y-2">
                <ColoredRussian text={currentPhrase.ru} blurPx={0} showColors />
                <div className="flex items-center gap-2 mt-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => play(currentPhrase.ru, {})}
                    disabled={ttsLoading}
                    className="bg-white/[0.04] border-white/10 text-zinc-200 hover:bg-white/[0.08] hover:text-amber-300 hover:border-amber-500/30 gap-1.5"
                  >
                    <Volume2 className="h-4 w-4" />
                    {ttsLoading
                      ? (lang === "es" ? "Cargando…" : "Loading…")
                      : (lang === "es" ? "Escuchar" : "Listen")}
                  </Button>
                  <span className="text-xs text-zinc-500 italic">
                    {lang === "es" ? currentPhrase.es : currentPhrase.en}
                  </span>
                </div>
              </div>

              {/* Optional grammar note */}
              {currentPhrase.note && showTranslation && (
                <div className="rounded-lg glass border-l-2 border-sky-500/50 p-3 text-xs text-zinc-300">
                  <span className="text-sky-300 font-medium uppercase tracking-label mr-1">
                    {lang === "es" ? "Nota:" : "Note:"}
                  </span>
                  {currentPhrase.note}
                </div>
              )}

              {/* Color legend */}
              <div>
                <div className="text-[10px] tracking-label text-zinc-500 mb-1.5 uppercase">
                  {lang === "es" ? "Código de colores:" : "Color code:"}
                </div>
                <POSLegend lang={lang} />
              </div>

              <div className="flex justify-end">
                <Button onClick={nextStep} className="btn-amber border-transparent hover:btn-amber">
                  {lang === "es" ? "Empezar práctica" : "Start practice"}
                  <ArrowRight className="h-4 w-4 ml-1" />
                </Button>
              </div>
            </div>
          )}

          {/* COPY-BLURRED, COPY-FADED, PRODUCE, DICTATION — input phases */}
          {currentPhase !== "study" && (
            <div className="space-y-4">
              {/* For copy phases: show blurred Russian */}
              {(currentPhase === "copy-blurred" || currentPhase === "copy-faded") && (
                <div className="rounded-xl glass-strong border-l-2 border-amber-500/50 p-4">
                  <div className="text-[10px] tracking-label text-zinc-500 mb-2 uppercase flex items-center gap-1">
                    <EyeOff className="h-3 w-3" />
                    {currentPhase === "copy-blurred"
                      ? (lang === "es" ? "Copia la frase difuminada" : "Copy the blurred phrase")
                      : (lang === "es" ? "Copia la frase muy difuminada" : "Copy the very blurred phrase")}
                  </div>
                  <ColoredRussian text={currentPhrase.ru} blurPx={blurPx} showColors={false} />
                </div>
              )}

              {/* For produce phase: show only translation */}
              {currentPhase === "produce" && (
                <div className="rounded-xl glass-strong border-l-2 border-fuchsia-500/50 p-4 space-y-1">
                  <div className="text-[10px] tracking-label text-zinc-500 mb-1 uppercase flex items-center gap-1">
                    <Sparkles className="h-3 w-3" />
                    {lang === "es" ? "Escribe en ruso esta frase:" : "Write this phrase in Russian:"}
                  </div>
                  <div className="font-serif text-xl text-fuchsia-200 leading-snug">
                    {lang === "es" ? currentPhrase.es : currentPhrase.en}
                  </div>
                  {currentPhrase.note && showTranslation && (
                    <div className="text-xs text-sky-300 italic mt-2">
                      💡 {currentPhrase.note}
                    </div>
                  )}
                </div>
              )}

              {/* For dictation phase: show only audio button */}
              {currentPhase === "dictation" && (
                <div className="rounded-xl glass-strong border-l-2 border-violet-500/50 p-4 space-y-3 text-center">
                  <div className="text-[10px] tracking-label text-zinc-500 uppercase flex items-center justify-center gap-1">
                    <Volume2 className="h-3 w-3" />
                    {lang === "es" ? "Escucha y escribe lo que oyes" : "Listen and write what you hear"}
                  </div>
                  <Button
                    variant="outline"
                    onClick={() => play(currentPhrase.ru, {})}
                    disabled={ttsLoading}
                    className="bg-white/[0.04] border-violet-500/30 text-violet-200 hover:bg-violet-500/15 hover:text-violet-100 hover:border-violet-500/50 gap-1.5"
                  >
                    <Volume2 className="h-5 w-5" />
                    {ttsLoading
                      ? (lang === "es" ? "Cargando…" : "Loading…")
                      : (lang === "es" ? "Reproducir audio" : "Play audio")}
                  </Button>
                </div>
              )}

              {/* Input + cyrillic keyboard OR voice input */}
              <div className="space-y-2">
                {/* Mode toggle: typing / voice — small pill buttons */}
                {!feedback && (
                  <div className="flex justify-end gap-1">
                    <button
                      onClick={() => setUseVoice(false)}
                      className={cn(
                        "rounded-full px-2.5 py-1.5 text-[10px] font-medium transition-all border inline-flex items-center gap-1 sm:py-0.5",
                        !useVoice
                          ? "bg-amber-500 text-zinc-900 border-amber-500"
                          : "bg-white/[0.03] text-zinc-400 border-white/[0.08] hover:border-amber-500/40 hover:text-zinc-100"
                      )}
                    >
                      <BookOpen className="h-2.5 w-2.5" />
                      {lang === "es" ? "Escribir" : "Type"}
                    </button>
                    <button
                      onClick={() => setUseVoice(true)}
                      className={cn(
                        "rounded-full px-2.5 py-1.5 text-[10px] font-medium transition-all border inline-flex items-center gap-1 sm:py-0.5",
                        useVoice
                          ? "bg-amber-500 text-zinc-900 border-amber-500"
                          : "bg-white/[0.03] text-zinc-400 border-white/[0.08] hover:border-amber-500/40 hover:text-zinc-100"
                      )}
                    >
                      <Mic className="h-2.5 w-2.5" />
                      {lang === "es" ? "Hablar" : "Speak"}
                    </button>
                  </div>
                )}

                {/* Voice mode: microphone with adaptive countdown */}
                {useVoice && !feedback ? (
                  <VoiceInput
                    target={currentPhrase.ru}
                    onResult={submitVoice}
                    resetKey={`${currentPhrase.ru}-${phaseIdx}-${phraseIdx}`}
                    allowSelfAssessment
                  />
                ) : (
                  <>
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={userInput}
                        onChange={(e) => setUserInput(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            if (!feedback) checkAnswer();
                            else nextStep();
                          }
                        }}
                        disabled={!!feedback}
                        autoFocus
                        placeholder={lang === "es" ? "Escribe la frase en ruso…" : "Type the phrase in Russian…"}
                        aria-label={lang === "es" ? "Escribe la frase en ruso…" : "Type the phrase in Russian…"}
                        className="flex-1 rounded-lg glass border-white/[0.08] px-3 py-2.5 font-serif text-base text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-amber-500/40 focus:ring-2 focus:ring-amber-500/15 disabled:opacity-70"
                      />
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => setKeyboardOpen((v) => !v)}
                        disabled={!!feedback}
                        className="bg-white/[0.04] border-white/10 text-zinc-200 hover:bg-white/[0.08] hover:text-amber-300 hover:border-amber-500/30"
                      >
                        <BookOpen className="h-4 w-4" />
                      </Button>
                    </div>
                    {keyboardOpen && !feedback && (
                      <CyrillicKeyboard
                        onInput={(ch) => setUserInput((v) => v + ch)}
                        onBackspace={() => setUserInput((v) => v.slice(0, -1))}
                        onEnter={() => feedback ? nextStep() : checkAnswer()}
                        onClose={() => setKeyboardOpen(false)}
                      />
                    )}
                  </>
                )}
              </div>

              {/* Feedback */}
              {feedback && (
                <div
                  className={cn(
                    "rounded-lg p-4 border backdrop-blur-sm animate-scale-in",
                    feedback === "correct"
                      ? "bg-emerald-500/10 border-emerald-500/30 glow-success"
                      : "bg-rose-500/10 border-rose-500/30 glow-error"
                  )}
                >
                  <div className="flex items-start gap-3">
                    {feedback === "correct" ? (
                      <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="h-5 w-5 text-rose-400 shrink-0 mt-0.5" />
                    )}
                    <div className="flex-1 text-sm">
                      {feedback === "incorrect" && (
                        <div className="font-medium text-zinc-100 mb-2">
                          {t("correct2", lang)}:
                        </div>
                      )}
                      <div className="font-serif text-base text-amber-300 mb-2">
                        {currentPhrase.ru}
                      </div>
                      <div className="text-xs text-zinc-500 italic">
                        {lang === "es" ? currentPhrase.es : currentPhrase.en}
                      </div>
                    </div>
                  </div>
                  <div className="mt-3 flex justify-end">
                    <Button size="sm" onClick={nextStep} className="btn-amber border-transparent hover:btn-amber">
                      {phraseIdx + 1 >= phrases.length && phaseIdx + 1 >= PHASES.length
                        ? (lang === "es" ? "Ver resultados" : "See results")
                        : t("continue", lang)}
                      <ArrowRight className="h-3.5 w-3.5 ml-1" />
                    </Button>
                  </div>
                </div>
              )}

              {/* Check button (if not answered yet) — hidden in voice mode (auto-submit) */}
              {!feedback && !useVoice && (
                <div className="flex justify-end">
                  <Button
                    onClick={checkAnswer}
                    disabled={!userInput.trim()}
                    className="btn-amber border-transparent hover:btn-amber disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    {t("check", lang)} <ArrowRight className="h-3.5 w-3.5 ml-1" />
                  </Button>
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Restart button (subtle) */}
      <div className="flex justify-center">
        <button
          onClick={restartStage}
          className="tap-area text-[10px] text-zinc-600 hover:text-amber-300 transition-colors inline-flex items-center gap-1"
        >
          <RotateCcw className="h-3 w-3" />
          {lang === "es" ? "Reiniciar etapa" : "Restart stage"}
        </button>
      </div>
    </div>
  );
}
