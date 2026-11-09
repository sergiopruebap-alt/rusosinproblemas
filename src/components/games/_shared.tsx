"use client";

import { ReactNode } from "react";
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
    <div className="space-y-4">
      <div className="flex items-start justify-between gap-3 flex-wrap">
        <div>
          <h2 className="font-serif text-2xl font-bold flex items-center gap-2">
            <Icon className="h-6 w-6 text-red-700" /> {title}
          </h2>
          <p className="text-sm text-stone-600 mt-0.5">{description}</p>
        </div>
        <div className="flex items-center gap-2">
          {rec && rec.best > 0 && (
            <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200">
              <Trophy className="h-3 w-3 mr-1" /> {t("record", lang)}: {rec.best}
            </Badge>
          )}
          <Button variant="outline" size="sm" onClick={onRestart}>
            <RotateCcw className="h-3.5 w-3.5 mr-1" /> {t("restart", lang)}
          </Button>
        </div>
      </div>

      {/* Progreso */}
      <div className="flex items-center justify-between text-xs text-stone-500">
        <span>
          {t("questionOf", lang)} {currentQuestion + 1} {t("of2", lang)} {totalQuestions}
        </span>
        <span className="flex items-center gap-1.5">
          <Flame className="h-3 w-3 text-orange-500" />
          {t("hits", lang)}: <span className="font-medium text-stone-700">{score}</span>
        </span>
      </div>
      <Progress value={progressVal} className="h-1.5" />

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
    <Card className="text-center py-10">
      <CardContent className="pt-6 space-y-4">
        <div
          className={cn(
            "inline-flex h-16 w-16 items-center justify-center rounded-full mx-auto",
            pct >= 60 ? "bg-emerald-100 text-emerald-600" : "bg-orange-100 text-orange-600"
          )}
        >
          {pct >= 60 ? <CheckCircle2 className="h-8 w-8" /> : <Trophy className="h-8 w-8" />}
        </div>
        <div>
          <h3 className="font-serif text-2xl font-bold mb-1">{message}</h3>
          <p className="text-stone-600">{messageDesc}</p>
        </div>
        <div className="text-3xl font-bold text-red-700">
          {score} / {total}
        </div>
        <div className="text-sm text-stone-500">({pct}% {lang === "es" ? "de aciertos" : "correct"})</div>
        {feedback && (
          <div className="rounded-md bg-stone-50 p-3 text-sm text-stone-700 border border-stone-200 max-w-md mx-auto">
            {feedback}
          </div>
        )}
        <div className="pt-2">
          <Button onClick={onRestart}>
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
  if (!status) return null;
  const correct = status === "correct";
  return (
    <div
      className={cn(
        "rounded-md p-3 border-2",
        correct
          ? "bg-emerald-50 border-emerald-200"
          : "bg-rose-50 border-rose-200"
      )}
    >
      <div className="flex items-start gap-2">
        {correct ? (
          <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
        ) : (
          <XCircle className="h-5 w-5 text-rose-600 shrink-0 mt-0.5" />
        )}
        <div className="flex-1 text-sm">
          {!correct && correctAnswer && (
            <div className="font-medium text-stone-900 mb-1">
              {t("correct2", lang)}:{" "}
              <span className="font-serif text-base text-rose-700">
                {correctAnswer}
              </span>
            </div>
          )}
          {/* Solo mostrar explicación si los subtítulos están activados */}
          {explanation && showTranslations && (
            <div className="text-stone-700">{explanation}</div>
          )}
          {explanation && !showTranslations && (
            <div className="text-stone-400 italic text-xs">
              {lang === "es" ? "Activa los subtítulos para ver la explicación" : "Enable subtitles to see the explanation"}
            </div>
          )}
        </div>
      </div>
      <div className="mt-3 flex justify-end">
        <Button size="sm" onClick={onNext}>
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
