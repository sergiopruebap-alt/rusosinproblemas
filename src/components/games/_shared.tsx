"use client";

import { ReactNode, useState, useEffect, useRef } from "react";
import {
  Gamepad2,
  RotateCcw,
  Trophy,
  Flame,
  CheckCircle2,
  XCircle,
  ArrowRight,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useSrs } from "@/lib/store";
import { useLang, t } from "@/lib/i18n";
import { PlayButton } from "@/components/shared/play-button";
import { useTTS } from "@/hooks/use-tts";
import { cn } from "@/lib/utils";

interface GameShellProps {
  gameId: string;
  title: string;
  description: string;
  icon: React.ElementType;
  totalQuestions: number;
  currentQuestion: number;
  score: number;
  children: ReactNode;
  onRestart: () => void;
}

export function GameShell({
  gameId,
  title,
  description,
  icon: Icon,
  totalQuestions,
  currentQuestion,
  score,
  children,
  onRestart,
}: GameShellProps) {
  const { gameRecords } = useSrs();
  const { lang } = useLang();
  const rec = gameRecords[gameId];

  const progressVal = totalQuestions > 0 ? (currentQuestion / totalQuestions) * 100 : 0;

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="flex items-start justify-between gap-3 flex-wrap">
        <div>
          <h2 className="font-serif text-2xl md:text-3xl font-bold flex items-center gap-2 text-gradient-light">
            <Icon className="h-6 w-6 text-amber-400" /> {title}
          </h2>
          <p className="text-sm text-zinc-400 mt-0.5">{description}</p>
        </div>
        <div className="flex items-center gap-2">
          {rec && rec.best > 0 && (
            <Badge variant="outline" className="bg-amber-500/10 text-amber-300 border-amber-500/30">
              <Trophy className="h-3 w-3 mr-1" /> {t("record", lang)}: <span className="font-semibold">{rec.best}</span>
            </Badge>
          )}
          <Button variant="outline" size="sm" onClick={onRestart} className="bg-white/[0.04] border-white/10 text-zinc-200 hover:bg-white/[0.08] hover:text-amber-300 hover:border-amber-500/30">
            <RotateCcw className="h-3.5 w-3.5 mr-1" /> {t("restart", lang)}
          </Button>
        </div>
      </div>

      {/* Progreso */}
      <div className="flex items-center justify-between text-xs text-zinc-500">
        <span>
          {t("questionOf", lang)} <span className="font-semibold text-zinc-300">{currentQuestion + 1}</span> {t("of2", lang)} {totalQuestions}
        </span>
        <span className="flex items-center gap-1.5">
          <Flame className="h-3 w-3 text-amber-400" />
          {t("hits", lang)}: <span className="font-semibold text-amber-300">{score}</span>
        </span>
      </div>
      <Progress value={progressVal} className="h-1.5 progress-premium bg-white/[0.06]" />

      <div className="pt-2">{children}</div>
    </div>
  );
}

export function GameResults({
  score,
  total,
  onRestart,
  feedback,
}: {
  score: number;
  total: number;
  onRestart: () => void;
  feedback?: string;
}) {
  const { lang } = useLang();
  const pct = total > 0 ? Math.round((score / total) * 100) : 0;

  const message =
    pct >= 80 ? t("excellent", lang) : pct >= 60 ? t("wellDone", lang) : pct >= 40 ? t("keepPracticing", lang) : t("review", lang);
  const messageDesc =
    pct >= 80
      ? t("excellentDesc", lang)
      : pct >= 60
      ? t("wellDoneDesc", lang)
      : pct >= 40
      ? t("keepPracticingDesc", lang)
      : t("reviewDesc", lang);

  return (
    <Card className="text-center py-10 glass-elevated border-white/[0.08] glow-soft-lg animate-scale-in overflow-hidden relative">
      <div className="absolute inset-0 mesh-amber opacity-30 pointer-events-none" />
      <CardContent className="pt-6 space-y-4 relative">
        <div
          className={cn(
            "inline-flex h-20 w-20 items-center justify-center rounded-full mx-auto border backdrop-blur-sm animate-pulse-glow",
            pct >= 60 ? "bg-emerald-500/15 text-emerald-400 border-emerald-500/30" : "bg-amber-500/15 text-amber-400 border-amber-500/30"
          )}
        >
          {pct >= 60 ? <CheckCircle2 className="h-10 w-10" /> : <Trophy className="h-10 w-10" />}
        </div>
        <div>
          <h3 className="font-serif text-3xl font-bold mb-1 text-gradient-light">{message}</h3>
          <p className="text-zinc-400">{messageDesc}</p>
        </div>
        <div className="text-5xl font-bold text-gradient-amber">
          {score} <span className="text-zinc-600">/</span> {total}
        </div>
        <div className="text-sm text-zinc-500">({pct}% {lang === "es" ? "de aciertos" : "correct"})</div>
        {feedback && (
          <div className="rounded-lg glass border-white/[0.08] p-3 text-sm text-zinc-300 max-w-md mx-auto">
            {feedback}
          </div>
        )}
        <div className="pt-2">
          <Button onClick={onRestart} className="btn-amber border-transparent hover:btn-amber">
            <RotateCcw className="h-4 w-4 mr-1" /> {t("playAgain", lang)}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

interface AnswerFeedbackProps {
  status: "correct" | "incorrect" | null;
  correctAnswer?: string;
  explanation?: string;
  onNext: () => void;
}

export function AnswerFeedback({
  status,
  correctAnswer,
  explanation,
  onNext,
}: AnswerFeedbackProps) {
  const { lang } = useLang();
  const { showTranslations } = useSrs();
  const { play } = useTTS();
  const playedRef = useRef(false);

  // Auto-play audio of the correct Russian answer when feedback is shown.
  // This applies to BOTH correct and incorrect answers:
  // - Correct: hear the word you just wrote/selected → reinforces listening
  // - Incorrect: hear the correct answer → learn pronunciation
  useEffect(() => {
    if (status && correctAnswer && !playedRef.current) {
      playedRef.current = true;
      play(correctAnswer);
    }
    // Reset when status clears (next question)
    if (!status) playedRef.current = false;
  }, [status, correctAnswer, play]);

  if (!status) return null;
  const correct = status === "correct";
  return (
    <div
      className={cn(
        "rounded-lg p-4 border backdrop-blur-sm animate-scale-in",
        correct
          ? "bg-emerald-500/10 border-emerald-500/30 glow-success"
          : "bg-rose-500/10 border-rose-500/30 glow-error"
      )}
    >
      <div className="flex items-start gap-3">
        {correct ? (
          <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-500/20 text-emerald-400 shrink-0 mt-0.5">
            <CheckCircle2 className="h-5 w-5" />
          </div>
        ) : (
          <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-rose-500/20 text-rose-400 shrink-0 mt-0.5">
            <XCircle className="h-5 w-5" />
          </div>
        )}
        <div className="flex-1 text-sm">
          {/* ALWAYS show the correct Russian answer (not just on incorrect).
              Previously: only shown when incorrect, which meant the user
              didn't see the Russian word when they got it right. */}
          {correctAnswer && (
            <div className="font-medium text-zinc-100 mb-1 flex items-center gap-2 flex-wrap">
              {!correct && (
                <span className="text-zinc-400 text-xs">
                  {t("correct2", lang)}:
                </span>
              )}
              <span className="font-serif text-lg text-amber-300">
                {correctAnswer}
              </span>
              <PlayButton
                text={correctAnswer}
                size="sm"
                variant="icon"
                labelEs="Escuchar"
                labelEn="Listen"
              />
              {correct && (
                <span className="text-[10px] text-emerald-400/70 italic">
                  {lang === "es" ? "(reproducido automáticamente)" : "(auto-played)"}
                </span>
              )}
            </div>
          )}
          {/* Solo mostrar explicación si los subtítulos están activados */}
          {explanation && showTranslations && (
            <div className="text-zinc-300 leading-relaxed">{explanation}</div>
          )}
          {explanation && !showTranslations && (
            <div className="text-zinc-500 italic text-xs">
              {lang === "es" ? "Activa los subtítulos para ver la explicación" : "Enable subtitles to see the explanation"}
            </div>
          )}
        </div>
      </div>
      <div className="mt-3 flex justify-end">
        <Button size="sm" onClick={onNext} className="btn-amber border-transparent hover:btn-amber">
          {t("continue", lang)} <ArrowRight className="h-3.5 w-3.5 ml-1" />
        </Button>
      </div>
    </div>
  );
}

// Mezcla un array (Fisher–Yates)
export function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
