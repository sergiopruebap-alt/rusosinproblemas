"use client";

import { useMemo, useState } from "react";
import {
  ArrowLeft,
  BookOpen,
  Check,
  ChevronRight,
  Lock,
  RotateCcw,
  X,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  getLecturaContextsForLevel,
  getLecturaLevelOrder,
} from "@/lib/lectura-corpus";
import {
  createLecturaSession,
  getLecturaContextStats,
  getLecturaLevelStats,
  getUnlockedLecturaContextIds,
  markLecturaRead,
  recordLecturaAttempt,
  resetLecturaContextAttempts,
  type LecturaSession,
} from "@/lib/lectura-session";
import { LECTURA_PASS_MARK, LECTURA_QUESTIONS, type LecturaContext, type LecturaLevel } from "@/lib/lectura-types";
import { t, type Lang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

interface LecturaViewProps {
  lang: Lang;
}

type Screen = "catalog" | "read" | "quiz" | "result";

const PHASE_LABEL: Record<string, "lecturaPhaseDirect" | "lecturaPhaseInference" | "lecturaPhaseEvidence"> = {
  comprension: "lecturaPhaseDirect",
  inferencia: "lecturaPhaseInference",
  evidencia: "lecturaPhaseEvidence",
};

export function LecturaView({ lang }: LecturaViewProps) {
  const [level, setLevel] = useState<LecturaLevel>("A1");
  const [session, setSession] = useState<LecturaSession>(() => createLecturaSession("A1"));
  const [contextId, setContextId] = useState<string | null>(null);
  const [screen, setScreen] = useState<Screen>("catalog");
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);

  const levels = getLecturaLevelOrder();
  const contexts = useMemo(() => getLecturaContextsForLevel(level), [level]);
  const unlockedIds = useMemo(
    () => getUnlockedLecturaContextIds(contexts, session),
    [contexts, session]
  );
  const unlockedSet = useMemo(() => new Set(unlockedIds), [unlockedIds]);
  const levelStats = useMemo(
    () => getLecturaLevelStats(session, contexts),
    [contexts, session]
  );

  const activeContext: LecturaContext | null = contextId
    ? contexts.find((context) => context.id === contextId) ?? null
    : null;
  const activeItem = activeContext?.items[index] ?? null;
  const stats = activeContext ? getLecturaContextStats(session, activeContext) : null;
  const nextContext = contexts.find(
    (context) => unlockedSet.has(context.id) && !getLecturaContextStats(session, context).passed
  );

  const correctOption = activeItem?.options.find(
    (option) => option.id === activeItem.answerId
  );
  const answeredCorrectly = !!activeItem && selected === activeItem.answerId;

  const resetSession = (nextLevel: LecturaLevel) => {
    setLevel(nextLevel);
    setSession(createLecturaSession(nextLevel));
    setContextId(null);
    setScreen("catalog");
    setIndex(0);
    setSelected(null);
  };

  const openContext = (context: LecturaContext) => {
    if (!unlockedSet.has(context.id)) return;
    const read = !!session.readContextIds[context.id];
    const firstUnanswered = context.items.findIndex(
      (item) => !(item.id in session.firstAttempts)
    );
    const contextStats = getLecturaContextStats(session, context);
    setContextId(context.id);
    setIndex(firstUnanswered === -1 ? 0 : firstUnanswered);
    setSelected(null);
    if (contextStats.answered === context.items.length) setScreen("result");
    else setScreen(read ? "quiz" : "read");
  };

  const confirmRead = () => {
    if (!activeContext) return;
    setSession((current) => markLecturaRead(current, activeContext.id));
    setIndex(0);
    setSelected(null);
    setScreen("quiz");
  };

  const choose = (optionId: string) => {
    if (!activeItem || selected) return;
    setSelected(optionId);
    setSession((current) =>
      recordLecturaAttempt(current, activeItem.id, optionId === activeItem.answerId).session
    );
  };

  const nextQuestion = () => {
    if (!activeContext) return;
    if (index + 1 >= activeContext.items.length) {
      setScreen("result");
      return;
    }
    setIndex((current) => current + 1);
    setSelected(null);
  };

  const repeatContext = () => {
    if (!activeContext) return;
    setSession((current) =>
      resetLecturaContextAttempts(current, activeContext.id, activeContext.items)
    );
    setIndex(0);
    setSelected(null);
    setScreen("quiz");
  };

  const renderCatalog = () => (
    <div className="space-y-5">
      <Card className="border-orange-500/20 bg-gradient-to-br from-orange-500/[0.08] to-transparent">
        <CardHeader className="pb-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <CardTitle className="flex items-center gap-2 text-lg">
              <BookOpen className="h-5 w-5 text-orange-300" />
              {t("lecturaTitle", lang)}
            </CardTitle>
            <Badge variant="outline" className="border-orange-500/30 text-orange-300">
              {levelStats.passedContexts}/{contexts.length} · {levelStats.pct}%
            </Badge>
          </div>
          <p className="text-sm leading-relaxed text-zinc-400">{t("lecturaIntro", lang)}</p>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex flex-wrap gap-2">
            {levels.map((item) => (
              <Button
                key={item}
                size="sm"
                variant={item === level ? "default" : "outline"}
                onClick={() => resetSession(item)}
                className={cn(
                  "min-w-[52px]",
                  item === level && "border-orange-400/40 bg-orange-500/20 text-orange-100"
                )}
              >
                {item}
              </Button>
            ))}
          </div>
          <div className="grid gap-2.5 md:grid-cols-2">
            {contexts.map((context) => {
              const unlocked = unlockedSet.has(context.id);
              const contextStats = getLecturaContextStats(session, context);
              return (
                <button
                  key={context.id}
                  type="button"
                  disabled={!unlocked}
                  onClick={() => openContext(context)}
                  className={cn(
                    "group rounded-xl border p-3 text-left transition-all",
                    unlocked
                      ? "border-white/[0.08] bg-white/[0.025] hover:-translate-y-0.5 hover:border-orange-400/30 hover:bg-orange-500/[0.06]"
                      : "cursor-not-allowed border-white/[0.04] bg-white/[0.01] opacity-55"
                  )}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-semibold text-orange-300/80">
                          {context.labelRu}
                        </span>
                        <span className="text-[10px] text-zinc-600">{context.source.label}</span>
                      </div>
                      <div className="mt-1 text-sm font-medium text-zinc-100">
                        {context.title[lang]}
                      </div>
                      <div className="mt-1 line-clamp-2 text-xs leading-relaxed text-zinc-500">
                        {context.description[lang]}
                      </div>
                    </div>
                    <span
                      className={cn(
                        "flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border",
                        contextStats.passed
                          ? "border-emerald-400/30 bg-emerald-500/10 text-emerald-300"
                          : unlocked
                            ? "border-orange-400/30 bg-orange-500/10 text-orange-300"
                            : "border-white/10 text-zinc-600"
                      )}
                    >
                      {unlocked ? (
                        contextStats.passed ? <Check className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />
                      ) : (
                        <Lock className="h-3.5 w-3.5" />
                      )}
                    </span>
                  </div>
                  <div className="mt-3 flex items-center justify-between text-[10px] text-zinc-500">
                    <span>
                      {contextStats.correct}/{contextStats.total} · {contextStats.pct}%
                    </span>
                    <span>
                      {unlocked
                        ? contextStats.answered === context.items.length
                          ? t("lecturaRepeat", lang)
                          : contextStats.answered > 0
                            ? t("lecturaContinue", lang)
                            : t("lecturaStart", lang)
                        : t("lecturaLocked", lang)}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
          <button
            type="button"
            onClick={() => resetSession(level)}
            className="tap-area text-[11px] text-zinc-600 underline-offset-2 hover:text-zinc-300 hover:underline"
          >
            {t("lecturaRestartSession", lang)}
          </button>
        </CardContent>
      </Card>
    </div>
  );

  const renderReading = () => {
    if (!activeContext) return null;
    return (
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Button variant="ghost" size="sm" onClick={() => setScreen("catalog")} className="gap-2">
            <ArrowLeft className="h-4 w-4" />
            {t("lecturaBackToCatalog", lang)}
          </Button>
          <span className="text-[10px] uppercase tracking-label text-zinc-500">
            {t("lecturaSource", lang)}: {activeContext.source.label} · {activeContext.source.reference}
            {activeContext.source.url && (
              <>
                {" · "}
                <a
                  href={activeContext.source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-orange-300 underline underline-offset-2"
                >
                  {t("lecturaOpenSource", lang)}
                </a>
              </>
            )}
          </span>
        </div>
        <Card className="border-orange-500/20 bg-white/[0.02]">
          <CardHeader className="pb-2">
            <CardTitle className="font-serif text-xl text-orange-100">
              {activeContext.labelRu}
            </CardTitle>
            <p className="text-sm text-zinc-400">{activeContext.title[lang]}</p>
          </CardHeader>
          <CardContent className="space-y-4">
            <article className="space-y-4 font-serif text-[15px] leading-[1.9] text-zinc-100">
              {activeContext.paragraphs.map((paragraph, paragraphIndex) => (
                <p key={paragraphIndex} className="text-justify indent-6">
                  {paragraph}
                </p>
              ))}
            </article>
            <div className="rounded-lg border border-orange-500/20 bg-orange-500/[0.05] px-3 py-2 text-xs text-orange-200/80">
              {t("lecturaReadingDone", lang)}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[10px] text-zinc-600">{t("lecturaNonOfficial", lang)}</span>
              <Button onClick={confirmRead} className="gap-2">
                <Check className="h-4 w-4" />
                {t("lecturaReadConfirm", lang)}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  };

  const renderQuiz = () => {
    if (!activeContext || !activeItem) return null;
    const phaseLabel = PHASE_LABEL[activeItem.phase]
      ? t(PHASE_LABEL[activeItem.phase], lang)
      : activeItem.phase;
    const selectedOption = activeItem.options.find((option) => option.id === selected);
    return (
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Button variant="ghost" size="sm" onClick={() => setScreen("catalog")} className="gap-2">
            <ArrowLeft className="h-4 w-4" />
            {t("lecturaBackToCatalog", lang)}
          </Button>
          <span className="text-[10px] uppercase tracking-label text-zinc-500">
            {t("lecturaQuestion", lang)} {index + 1} {t("lecturaOf", lang)}{" "}
            {LECTURA_QUESTIONS} · {phaseLabel}
          </span>
        </div>
        <Card className="border-orange-500/20 bg-white/[0.02]">
          <CardContent className="space-y-4 pt-5">
            <div className="rounded-xl border border-orange-500/20 bg-orange-500/[0.05] px-4 py-3">
              <div className="text-[10px] uppercase tracking-label text-orange-300/70">
                {phaseLabel}
              </div>
              <div className="mt-1 font-serif text-base leading-relaxed text-orange-50">
                {activeItem.promptRu}
              </div>
              <div className="mt-1 text-xs leading-relaxed text-orange-200/70">
                {activeItem.prompt[lang]}
              </div>
            </div>

            {!selected && (
              <div className="text-[11px] text-zinc-500">{t("lecturaChooseOption", lang)}</div>
            )}

            <div className="grid gap-2">
              {activeItem.options.map((option, optionIndex) => {
                const isAnswer = option.id === activeItem.answerId;
                const isSelected = option.id === selected;
                return (
                  <div
                    key={option.id}
                    className={cn(
                      "rounded-xl border transition-all",
                      selected && isAnswer
                        ? "border-emerald-400/50 bg-emerald-500/[0.09]"
                        : selected && isSelected
                          ? "border-rose-400/50 bg-rose-500/[0.09]"
                          : "border-white/[0.07] bg-white/[0.02] hover:border-orange-400/30 hover:bg-orange-500/[0.05]"
                    )}
                  >
                    <button
                      type="button"
                      disabled={!!selected}
                      onClick={() => choose(option.id)}
                      className="flex w-full items-start gap-3 px-3 py-3 text-left disabled:cursor-default"
                    >
                      <span
                        className={cn(
                          "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border text-xs font-semibold",
                          selected && isAnswer
                            ? "border-emerald-400/40 bg-emerald-500/15 text-emerald-200"
                            : selected && isSelected
                              ? "border-rose-400/40 bg-rose-500/15 text-rose-200"
                              : "border-white/10 bg-white/[0.04] text-zinc-400"
                        )}
                      >
                        {selected && isAnswer ? (
                          <Check className="h-4 w-4" />
                        ) : selected && isSelected ? (
                          <X className="h-4 w-4" />
                        ) : (
                          optionIndex + 1
                        )}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-[10px] uppercase tracking-label text-zinc-500">
                          {t("lecturaOption", lang)} {optionIndex + 1}
                        </span>
                        <span className="mt-0.5 block font-serif text-sm leading-relaxed text-zinc-100">
                          {option.ru}
                        </span>
                      </span>
                    </button>
                    {selected && !isAnswer && (
                      <div className="border-t border-white/[0.05] px-3 py-2 text-[11px] leading-relaxed text-zinc-400">
                        {option.why[lang]}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {selected && (
              <div className="space-y-3">
                <div
                  className={cn(
                    "flex items-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium",
                    answeredCorrectly
                      ? "border-emerald-400/30 bg-emerald-500/[0.08] text-emerald-200"
                      : "border-rose-400/30 bg-rose-500/[0.08] text-rose-200"
                  )}
                >
                  {answeredCorrectly ? <Check className="h-4 w-4" /> : <X className="h-4 w-4" />}
                  {answeredCorrectly ? t("lecturaCorrect", lang) : t("lecturaIncorrect", lang)}
                  {!answeredCorrectly && selectedOption && (
                    <span className="ml-auto text-[11px] font-normal text-rose-200/70">
                      {t("lecturaYourAnswer", lang)}: {selectedOption.ru}
                    </span>
                  )}
                </div>
                {correctOption && (
                  <div className="rounded-lg border border-emerald-500/20 bg-emerald-500/[0.04] px-3 py-2 text-xs leading-relaxed text-emerald-100/90">
                    <div className="text-[10px] uppercase tracking-label text-emerald-300/60">
                      {t("lecturaCorrectAnswer", lang)}
                    </div>
                    <div className="mt-1 font-serif">{correctOption.ru}</div>
                    <div className="mt-2 border-t border-emerald-500/15 pt-2">
                      <div className="text-[10px] uppercase tracking-label text-emerald-300/60">
                        {t("lecturaEvidence", lang)} · {t("lecturaParagraph", lang)}{" "}
                        {activeItem.evidenceIndex}
                      </div>
                      <div className="mt-1 font-serif text-emerald-100/75">
                        {activeItem.evidenceRu}
                      </div>
                    </div>
                  </div>
                )}
                <div className="text-[10px] uppercase tracking-label text-zinc-500">
                  {t("lecturaAnalysis", lang)}
                </div>
                <Button onClick={nextQuestion} className="w-full gap-2">
                  {index + 1 >= activeContext.items.length
                    ? t("lecturaSeeResults", lang)
                    : t("lecturaNextQuestion", lang)}
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    );
  };

  const renderResult = () => {
    if (!activeContext || !stats) return null;
    return (
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Button variant="ghost" size="sm" onClick={() => setScreen("catalog")} className="gap-2">
            <ArrowLeft className="h-4 w-4" />
            {t("lecturaBackToCatalog", lang)}
          </Button>
          <span className="text-[10px] uppercase tracking-label text-zinc-500">
            {activeContext.source.label} · {activeContext.source.reference}
            {activeContext.source.url && (
              <>
                {" · "}
                <a
                  href={activeContext.source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-orange-300 underline underline-offset-2"
                >
                  {t("lecturaOpenSource", lang)}
                </a>
              </>
            )}
          </span>
        </div>
        <Card
          className={cn(
            "border p-6 text-center",
            stats.passed
              ? "border-emerald-500/30 bg-emerald-500/[0.06]"
              : "border-amber-500/30 bg-amber-500/[0.05]"
          )}
        >
          <div
            className={cn(
              "text-lg font-semibold",
              stats.passed ? "text-emerald-200" : "text-amber-200"
            )}
          >
            {stats.passed ? t("lecturaPassed", lang) : t("lecturaPending", lang)}
          </div>
          <div className="mt-1 text-xs text-zinc-400">{t("lecturaGateHint", lang)}</div>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-6">
            <div>
              <div className="text-2xl font-semibold text-zinc-100">
                {stats.correct}/{stats.total}
              </div>
              <div className="text-[10px] uppercase tracking-label text-zinc-500">
                {t("lecturaScore", lang)}
              </div>
            </div>
            <div>
              <div className="text-2xl font-semibold text-zinc-100">{stats.pct}%</div>
              <div className="text-[10px] uppercase tracking-label text-zinc-500">
                {t("lecturaResult", lang)}
              </div>
            </div>
            <div>
              <div className="text-2xl font-semibold text-zinc-100">{stats.missed}</div>
              <div className="text-[10px] uppercase tracking-label text-zinc-500">
                {t("lecturaIncorrect", lang)}
              </div>
            </div>
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
            <Button variant="outline" onClick={repeatContext} className="gap-2">
              <RotateCcw className="h-4 w-4" />
              {t("lecturaRepeat", lang)}
            </Button>
            {stats.passed && nextContext && (
              <Button onClick={() => openContext(nextContext)} className="gap-2">
                {t("lecturaNextContext", lang)}
                <ChevronRight className="h-4 w-4" />
              </Button>
            )}
          </div>
          {stats.correct < LECTURA_PASS_MARK && (
            <div className="mt-4 text-[11px] text-zinc-500">
              {LECTURA_PASS_MARK}/{LECTURA_QUESTIONS}
            </div>
          )}
        </Card>
      </div>
    );
  };

  return (
    <div className="space-y-5">
      {screen === "catalog" && renderCatalog()}
      {screen === "read" && renderReading()}
      {screen === "quiz" && renderQuiz()}
      {screen === "result" && renderResult()}
    </div>
  );
}
