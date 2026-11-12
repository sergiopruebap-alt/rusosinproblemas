"use client";

import { useState } from "react";
import { FileText, ArrowRight, ChevronLeft } from "lucide-react";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { CASES, CaseId } from "@/lib/russian-data";
import { RED_KALINKA_EXERCISES, getExercises, RedKalinkaExercise } from "@/lib/redkalinka-data";
import { useSrs } from "@/lib/store";
import { useLang, t } from "@/lib/i18n";
import { caseName } from "@/lib/i18n-data";
import { shuffle } from "@/components/games/_shared";
import { cn } from "@/lib/utils";
import { CyrillicKeyboard } from "@/components/shared/cyrillic-keyboard";
import { PlayButton } from "@/components/shared/play-button";

export function ExercisesView() {
  const { lang } = useLang();
  const { showTranslations, recordMistake, inputMode } = useSrs();
  const [selectedCase, setSelectedCase] = useState<CaseId | null>(null);
  const [selectedLevel, setSelectedLevel] = useState<"A1-A2" | "B1-B2" | null>(null);
  const [exercises, setExercises] = useState<RedKalinkaExercise[]>([]);
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [typedAnswer, setTypedAnswer] = useState<string>("");
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const startExercises = (caseId: CaseId, level: "A1-A2" | "B1-B2") => {
    const exs = shuffle(getExercises(caseId, level));
    setExercises(exs);
    setSelectedCase(caseId);
    setSelectedLevel(level);
    setIdx(0);
    setSelected(null);
    setTypedAnswer("");
    setScore(0);
    setFinished(false);
  };

  const exitExercises = () => {
    setSelectedCase(null);
    setSelectedLevel(null);
    setExercises([]);
    setFinished(false);
    setTypedAnswer("");
  };

  const submit = (opt: string) => {
    if (selected) return;
    setSelected(opt);
    const q = exercises[idx];
    if (opt === q.answer) {
      setScore((s) => s + 1);
    } else {
      recordMistake({
        gameId: "exercises",
        questionRu: q.sentence.replace("___", `(${q.nominative})`),
        questionLang: lang === "es" ? q.hintEs : q.hintEn,
        userAnswer: opt,
        correctAnswer: q.answer,
        explanation: lang === "es" ? q.hintEs : q.hintEn,
        caseId: q.caseId,
      });
    }
  };

  // Typing-mode submission: compare case-insensitively (trimmed)
  const submitTyped = () => {
    if (selected) return;
    const q = exercises[idx];
    const userAns = typedAnswer.trim().toLowerCase();
    const correctAns = q.answer.trim().toLowerCase();
    setSelected(typedAnswer.trim());
    if (userAns === correctAns) {
      setScore((s) => s + 1);
    } else {
      recordMistake({
        gameId: "exercises",
        questionRu: q.sentence.replace("___", `(${q.nominative})`),
        questionLang: lang === "es" ? q.hintEs : q.hintEn,
        userAnswer: typedAnswer.trim(),
        correctAnswer: q.answer,
        explanation: lang === "es" ? q.hintEs : q.hintEn,
        caseId: q.caseId,
      });
    }
  };

  const next = () => {
    if (idx + 1 >= exercises.length) {
      setFinished(true);
    } else {
      setIdx((i) => i + 1);
      setSelected(null);
      setTypedAnswer("");
    }
  };

  // Selector view
  if (!selectedCase || !selectedLevel || exercises.length === 0) {
    return (
      <div className="space-y-6">
        <div>
          <h2 className="font-serif text-2xl font-bold flex items-center gap-2 text-zinc-100">
            <FileText className="h-6 w-6 text-amber-400" /> {t("exercisesTitle", lang)}
          </h2>
          <p className="text-sm text-zinc-400 mt-1 max-w-2xl">{t("exercisesDesc", lang)}</p>
          <p className="text-xs text-zinc-500 mt-1">
            {RED_KALINKA_EXERCISES.length} {lang === "es" ? "ejercicios disponibles" : "exercises available"}
          </p>
        </div>

        {CASES.filter((c) => c.id !== "nominative").map((caso) => (
          <Card key={caso.id} className="overflow-hidden glass-elevated border-white/[0.08] glow-soft">
            <CardContent className="p-4">
              <h3 className="font-serif text-lg font-bold mb-3 text-zinc-100">{caseName(caso, lang)}</h3>
              <div className="grid sm:grid-cols-2 gap-3">
                {(["A1-A2", "B1-B2"] as const).map((level) => {
                  const count = getExercises(caso.id, level).length;
                  return (
                    <button
                      key={level}
                      onClick={() => startExercises(caso.id, level)}
                      disabled={count === 0}
                      className={cn(
                        "rounded-lg border-2 p-4 text-left transition-all",
                        count > 0
                          ? "border-white/[0.08] hover:border-amber-500/40 hover:bg-amber-500/[0.08] cursor-pointer bg-white/[0.02]"
                          : "border-white/[0.04] opacity-50 cursor-not-allowed"
                      )}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-medium text-sm text-zinc-100">
                          {level === "A1-A2" ? t("levelA1A2", lang) : t("levelB1B2", lang)}
                        </span>
                        <Badge variant="secondary" className="text-xs bg-white/[0.05] text-zinc-300 border-white/[0.08]">
                          {count} {lang === "es" ? "ejercicios" : "exercises"}
                        </Badge>
                      </div>
                      <div className="text-xs text-zinc-500">
                        {lang === "es" ? "Completa el hueco con la forma correcta del caso" : "Fill the blank with the correct case form"}
                      </div>
                    </button>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  // Exercise view
  if (finished) {
    const pct = Math.round((score / exercises.length) * 100);
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-2xl font-bold text-zinc-100">
            {t("exercisesTitle", lang)}
          </h2>
          <Button variant="outline" size="sm" onClick={exitExercises} className="bg-white/[0.04] border-white/10 text-zinc-200 hover:bg-white/[0.08] hover:border-amber-500/30 hover:text-amber-300">
            {lang === "es" ? "Volver" : "Back"}
          </Button>
        </div>
        <Card className="text-center py-10 glass-elevated border-white/[0.08] glow-soft-lg">
          <CardContent className="pt-6 space-y-4">
            <div className="text-3xl font-bold text-amber-400">
              {score} / {exercises.length}
            </div>
            <div className="text-sm text-zinc-500">({pct}%)</div>
            <div className="flex justify-center gap-3">
              <Button onClick={() => startExercises(selectedCase, selectedLevel)} className="btn-amber border-transparent">
                {lang === "es" ? "Repetir" : "Repeat"}
              </Button>
              <Button variant="outline" onClick={exitExercises} className="bg-white/[0.04] border-white/10 text-zinc-200 hover:bg-white/[0.08] hover:border-amber-500/30 hover:text-amber-300">
                {lang === "es" ? "Otros ejercicios" : "Other exercises"}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  const q = exercises[idx];
  const status = selected === null ? null : selected.trim().toLowerCase() === q.answer.trim().toLowerCase() ? "correct" : "incorrect";
  const progressVal = ((idx) / exercises.length) * 100;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div>
          <h2 className="font-serif text-2xl font-bold text-zinc-100">
            {caseName(CASES.find((c) => c.id === selectedCase)!, lang)} · {selectedLevel === "A1-A2" ? t("levelA1A2", lang) : t("levelB1B2", lang)}
          </h2>
        </div>
        <Button variant="outline" size="sm" onClick={exitExercises} className="bg-white/[0.04] border-white/10 text-zinc-200 hover:bg-white/[0.08] hover:border-amber-500/30 hover:text-amber-300">
          <ChevronLeft className="h-3.5 w-3.5 mr-1" /> {lang === "es" ? "Volver" : "Back"}
        </Button>
      </div>

      <div className="flex items-center justify-between text-xs text-zinc-500">
        <span>{t("exerciseOf", lang)} {idx + 1} {t("of", lang)} {exercises.length}</span>
        <span>{t("hits", lang)}: <span className="font-medium text-amber-300">{score}</span></span>
      </div>
      <Progress value={progressVal} className="h-1.5 progress-premium bg-white/[0.06]" />

      {/* Exercise */}
      <div className="rounded-lg border border-white/[0.08] p-5 glass glow-soft">
        <div className="text-center py-2">
          <div className="text-xs text-zinc-500 mb-2 flex items-center justify-center gap-2">
            <span>{t("fillBlank2", lang)}</span>
            <PlayButton
              text={q.sentence.replace(/___/g, q.nominative)}
              size="sm"
              variant="icon"
              labelEs="Escuchar frase"
              labelEn="Listen to sentence"
            />
          </div>
          <div className="font-serif text-xl text-zinc-100 leading-relaxed mb-4 min-h-[3rem] flex items-center justify-center">
            {q.sentence.split("___").map((part, i, arr) => (
              <span key={i}>
                {part}
                {i < arr.length - 1 && (
                  <span className={cn(
                    "inline-block min-w-[80px] mx-1 px-2 py-0.5 rounded text-center align-middle border-2 border-dashed",
                    selected ? "border-amber-500/50 bg-amber-500/[0.15] text-amber-300" : "border-white/[0.12] bg-white/[0.02] text-zinc-500"
                  )}>
                    {selected ?? "?"}
                  </span>
                )}
              </span>
            ))}
          </div>

          {/* Nominative hint (always shown - it's the word to decline) */}
          <div className="text-sm text-zinc-400 mb-3">
            <span className="text-zinc-500">({q.nominative})</span>
          </div>

          {/* Translation hint (only if subtitles are ON) */}
          {showTranslations && (
            <div className="text-xs text-zinc-500 italic mb-3">
              {lang === "es" ? q.hintEs : q.hintEn}
            </div>
          )}
        </div>
      </div>

      {/* Options or typing input */}
      {inputMode === "typing" ? (
        <div className="space-y-3">
          <input
            type="text"
            value={typedAnswer}
            onChange={(e) => setTypedAnswer(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter" && !selected && typedAnswer.trim()) submitTyped(); }}
            disabled={!!selected}
            placeholder={t("typeAnswer", lang)}
            className={cn(
              "w-full max-w-md mx-auto block rounded-md border-2 px-4 py-3 font-serif text-xl text-center transition-all",
              !selected && "border-white/[0.08] bg-white/[0.03] text-zinc-100 focus:border-amber-500/40 focus:outline-none",
              selected && status === "correct" && "border-emerald-500/50 bg-emerald-500/10 text-emerald-300",
              selected && status === "incorrect" && "border-rose-500/50 bg-rose-500/10 text-rose-300",
            )}
            autoFocus
          />
          {!selected && (
            <>
              <CyrillicKeyboard
                onInput={(ch) => setTypedAnswer((v) => v + ch)}
                onBackspace={() => setTypedAnswer((v) => v.slice(0, -1))}
                onEnter={() => { if (typedAnswer.trim()) submitTyped(); }}
                className="max-w-md mx-auto"
              />
              <div className="flex justify-center">
                <Button onClick={submitTyped} disabled={!typedAnswer.trim()}>
                  {t("check2", lang)}
                </Button>
              </div>
            </>
          )}
          {selected && (
            <div className="text-center font-serif text-base">
              <span className="text-zinc-500">{lang === "es" ? "Tu respuesta" : "Your answer"}: </span>
              <span className={cn("font-medium", status === "correct" ? "text-emerald-400" : "text-rose-400")}>{selected}</span>
            </div>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-2">
          {q.options.map((opt) => {
            const isCorrect = opt === q.answer;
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
                {opt}
              </button>
            );
          })}
        </div>
      )}

      {/* Feedback */}
      {selected && (
        <div className={cn(
          "rounded-md p-3 border-2",
          status === "correct" ? "bg-emerald-500/10 border-emerald-500/30" : "bg-rose-500/10 border-rose-500/30"
        )}>
          <div className="text-sm">
            {status !== "correct" && (
              <div className="font-medium text-zinc-100 mb-1">
                {t("correctAnswer2", lang)}: <span className="font-serif text-base text-amber-300">{q.answer}</span>
              </div>
            )}
            <div className="text-zinc-300">{lang === "es" ? q.hintEs : q.hintEn}</div>
          </div>
          <div className="mt-3 flex justify-end">
            <Button size="sm" onClick={next} className="btn-amber border-transparent">
              {t("continue", lang)} <ArrowRight className="h-3.5 w-3.5 ml-1" />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
