"use client";

import { useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  XCircle,
  Trash2,
  RotateCcw,
  ArrowRight,
  Filter,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useSrs, Mistake } from "@/lib/store";
import { useLang, t } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function MistakesView() {
  const { lang } = useLang();
  const { mistakes, markMistakeReviewed, clearMistakes, clearReviewedMistakes } = useSrs();
  const [filter, setFilter] = useState<"all" | "pending" | "reviewed">("pending");
  const [practiceIdx, setPracticeIdx] = useState(0);
  const [practiceMode, setPracticeMode] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);

  const filtered = mistakes.filter((m) => {
    if (filter === "pending") return !m.reviewed;
    if (filter === "reviewed") return m.reviewed;
    return true;
  });

  const pendingCount = mistakes.filter((m) => !m.reviewed).length;
  const reviewedCount = mistakes.filter((m) => m.reviewed).length;

  const startPractice = () => {
    const pending = mistakes.filter((m) => !m.reviewed);
    if (pending.length === 0) return;
    setPracticeMode(true);
    setPracticeIdx(0);
    setSelectedAnswer(null);
  };

  const exitPractice = () => {
    setPracticeMode(false);
    setSelectedAnswer(null);
  };

  const practiceMistakes = mistakes.filter((m) => !m.reviewed);

  if (practiceMode && practiceMistakes.length > 0) {
    const current = practiceMistakes[practiceIdx];
    const options = [current.correctAnswer, current.userAnswer].filter(
      (v, i, a) => a.indexOf(v) === i
    );
    // Add more distractors if we have other mistakes
    while (options.length < 4) {
      const random = mistakes[Math.floor(Math.random() * mistakes.length)];
      if (random && !options.includes(random.correctAnswer) && random.correctAnswer !== current.correctAnswer) {
        options.push(random.correctAnswer);
      } else {
        break;
      }
    }
    // Shuffle
    options.sort(() => Math.random() - 0.5);

    const submit = (ans: string) => {
      if (selectedAnswer) return;
      setSelectedAnswer(ans);
      const correct = ans === current.correctAnswer;
      markMistakeReviewed(current.id, correct);
    };

    const nextMistake = () => {
      if (practiceIdx + 1 >= practiceMistakes.length) {
        exitPractice();
      } else {
        setPracticeIdx((i) => i + 1);
        setSelectedAnswer(null);
      }
    };

    const status = selectedAnswer === null ? null : selectedAnswer === current.correctAnswer ? "correct" : "incorrect";

    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-2xl font-bold flex items-center gap-2">
            <AlertCircle className="h-6 w-6 text-red-700" /> {t("mistakesTitle", lang)}
          </h2>
          <Button variant="outline" size="sm" onClick={exitPractice}>
            {t("prevBtn", lang)}
          </Button>
        </div>
        <div className="text-xs text-stone-500">
          {t("exerciseOf", lang)} {practiceIdx + 1} {t("of", lang)} {practiceMistakes.length}
        </div>

        <div className="rounded-lg border border-stone-200 p-5 bg-white text-center">
          <div className="font-serif text-2xl text-stone-900 leading-relaxed mb-3">
            {current.questionRu}
          </div>
          {current.questionLang && (
            <div className="text-sm text-stone-600 italic mb-4">
              {current.questionLang}
            </div>
          )}
        </div>

        <div className="grid grid-cols-2 gap-2">
          {options.map((opt) => {
            const isCorrect = opt === current.correctAnswer;
            const isPicked = opt === selectedAnswer;
            return (
              <button
                key={opt}
                onClick={() => submit(opt)}
                disabled={!!selectedAnswer}
                className={cn(
                  "rounded-md border-2 px-4 py-3 font-serif text-lg transition-all",
                  !selectedAnswer && "border-stone-200 hover:border-red-300 hover:bg-red-50",
                  selectedAnswer && isCorrect && "border-emerald-400 bg-emerald-50 text-emerald-800",
                  selectedAnswer && isPicked && !isCorrect && "border-rose-400 bg-rose-50 text-rose-800",
                  selectedAnswer && !isCorrect && !isPicked && "border-stone-200 opacity-50"
                )}
              >
                {opt}
              </button>
            );
          })}
        </div>

        {selectedAnswer && (
          <div className={cn(
            "rounded-md p-3 border-2",
            status === "correct" ? "bg-emerald-50 border-emerald-200" : "bg-rose-50 border-rose-200"
          )}>
            <div className="flex items-start gap-2">
              {status === "correct" ? (
                <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
              ) : (
                <XCircle className="h-5 w-5 text-rose-600 shrink-0 mt-0.5" />
              )}
              <div className="flex-1 text-sm">
                {status !== "correct" && (
                  <div className="font-medium text-stone-900 mb-1">
                    {t("correctAnswer2", lang)}: <span className="font-serif text-base text-rose-700">{current.correctAnswer}</span>
                  </div>
                )}
                <div className="text-stone-700">{current.explanation}</div>
              </div>
            </div>
            <div className="mt-3 flex justify-end">
              <Button size="sm" onClick={nextMistake}>
                {t("continue", lang)} <ArrowRight className="h-3.5 w-3.5 ml-1" />
              </Button>
            </div>
          </div>
        )}
      </div>
    );
  }

  if (mistakes.length === 0) {
    return (
      <div className="space-y-4">
        <h2 className="font-serif text-2xl font-bold flex items-center gap-2">
          <AlertCircle className="h-6 w-6 text-red-700" /> {t("mistakesTitle", lang)}
        </h2>
        <Card className="text-center py-12">
          <CardContent className="pt-6 space-y-4">
            <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 mx-auto">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <div>
              <h3 className="font-serif text-2xl font-bold mb-1">{t("noMistakes", lang)}</h3>
              <p className="text-stone-600">{t("noMistakesDesc", lang)}</p>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div>
          <h2 className="font-serif text-2xl font-bold flex items-center gap-2">
            <AlertCircle className="h-6 w-6 text-red-700" /> {t("mistakesTitle", lang)}
          </h2>
          <p className="text-sm text-stone-600 mt-0.5 max-w-2xl">{t("mistakesDesc", lang)}</p>
        </div>
        <div className="flex items-center gap-2">
          {pendingCount > 0 && (
            <Button onClick={startPractice} size="sm">
              <RotateCcw className="h-3.5 w-3.5 mr-1" /> {t("practiceMistakes", lang)} ({pendingCount})
            </Button>
          )}
          {reviewedCount > 0 && (
            <Button variant="outline" size="sm" onClick={clearReviewedMistakes}>
              <Trash2 className="h-3.5 w-3.5 mr-1" /> {t("clearReviewed", lang)}
            </Button>
          )}
          <Button variant="ghost" size="sm" onClick={() => { if (confirm(lang === "es" ? "¿Borrar todos los errores?" : "Clear all mistakes?")) clearMistakes(); }}>
            <Trash2 className="h-3.5 w-3.5 mr-1" /> {t("clearMistakes", lang)}
          </Button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex gap-2">
        <FilterChip active={filter === "pending"} onClick={() => setFilter("pending")} label={`${t("pending2", lang)} (${pendingCount})`} />
        <FilterChip active={filter === "reviewed"} onClick={() => setFilter("reviewed")} label={`${t("reviewed", lang)} (${reviewedCount})`} />
        <FilterChip active={filter === "all"} onClick={() => setFilter("all")} label={`${lang === "es" ? "Todos" : "All"} (${mistakes.length})`} />
      </div>

      {/* Mistakes list */}
      <div className="space-y-2 max-h-[60vh] overflow-y-auto">
        {filtered.length === 0 ? (
          <Card className="text-center py-8">
            <CardContent className="pt-6 text-stone-500 text-sm">
              {lang === "es" ? "No hay errores en esta categoría." : "No mistakes in this category."}
            </CardContent>
          </Card>
        ) : (
          filtered.map((m) => (
            <Card key={m.id} className={cn("overflow-hidden", m.reviewed && "opacity-60")}>
              <CardContent className="p-4">
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div className="font-serif text-lg text-stone-900 flex-1">
                    {m.questionRu}
                  </div>
                  <Badge
                    variant="outline"
                    className={cn(
                      "shrink-0",
                      m.reviewed
                        ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                        : "bg-rose-50 text-rose-700 border-rose-200"
                    )}
                  >
                    {m.reviewed ? t("reviewed", lang) : t("pending2", lang)}
                  </Badge>
                </div>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <div className="text-xs text-stone-400 mb-0.5">{t("yourAnswer", lang)}:</div>
                    <div className="font-serif text-rose-700 line-through">{m.userAnswer}</div>
                  </div>
                  <div>
                    <div className="text-xs text-stone-400 mb-0.5">{t("correctAnswer2", lang)}:</div>
                    <div className="font-serif text-emerald-700">{m.correctAnswer}</div>
                  </div>
                </div>
                {m.explanation && (
                  <div className="mt-2 pt-2 border-t border-stone-100 text-xs text-stone-600">
                    {m.explanation}
                  </div>
                )}
                <div className="mt-2 text-xs text-stone-400">
                  {new Date(m.timestamp).toLocaleDateString(lang === "es" ? "es-ES" : "en-US")}
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}

function FilterChip({ active, onClick, label }: { active: boolean; onClick: () => void; label: string }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-colors border",
        active
          ? "bg-red-700 text-white border-red-700"
          : "bg-white text-stone-700 border-stone-200 hover:border-red-300"
      )}
    >
      <Filter className="h-3 w-3" />
      {label}
    </button>
  );
}
