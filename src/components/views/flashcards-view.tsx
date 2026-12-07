"use client";

import { useState, useMemo, useCallback } from "react";
import {
  Layers,
  RotateCcw,
  ChevronRight,
  Check,
  X,
  Brain,
  Sparkles,
  BookText,
  Flame,
  Trophy,
  Clock,
  PencilLine,
} from "lucide-react";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { FLASHCARDS, CASES, Flashcard, SENTENCES, VOCAB, ASPECT_PAIRS } from "@/lib/russian-data";
import { useSrs, ReviewAnswer } from "@/lib/store";
import { HighlightText } from "@/components/shared/highlight";
import { CyrillicKeyboard } from "@/components/shared/cyrillic-keyboard";
import { PlayButton } from "@/components/shared/play-button";
import { useLang, t } from "@/lib/i18n";
import { pickSentence, pickVocab, pickAspect, CASES_EN } from "@/lib/i18n-data";
import { cn } from "@/lib/utils";

type FilterType = "due" | "all" | "vocab" | "verb" | "sentence" | "case-form";

export function FlashcardsView() {
  const { lang } = useLang();
  const { getDueCards, reviewCard, getCard, stats, showTranslations } = useSrs();
  const [filter, setFilter] = useState<FilterType>("vocab");
  const [flipped, setFlipped] = useState(false);
  const [sessionStats, setSessionStats] = useState({
    reviewed: 0,
    correct: 0,
  });
  const [completed, setCompleted] = useState(false);
  // Typing challenge state (activates when reps >= 2)
  const [typingMode, setTypingMode] = useState(false);
  const [typedAnswer, setTypedAnswer] = useState("");
  const [typedSubmitted, setTypedSubmitted] = useState(false);

  const cards = useMemo(() => {
    if (filter === "due") return getDueCards(FLASHCARDS);
    if (filter === "all") return FLASHCARDS;
    return FLASHCARDS.filter((c) => c.type === filter);
  }, [filter, getDueCards, stats.totalReviewed]);

  const [index, setIndex] = useState(0);
  const current = cards[index];

  const handleAnswer = useCallback(
    (answer: ReviewAnswer) => {
      if (!current) return;
      reviewCard(current.id, answer);
      setSessionStats((s) => ({
        reviewed: s.reviewed + 1,
        correct: s.correct + (answer !== "again" ? 1 : 0),
      }));

      if (index + 1 >= cards.length) {
        setCompleted(true);
        setFlipped(false);
        setTypingMode(false);
        setTypedAnswer("");
        setTypedSubmitted(false);
      } else {
        setIndex((i) => i + 1);
        setFlipped(false);
        setTypingMode(false);
        setTypedAnswer("");
        setTypedSubmitted(false);
      }
    },
    [current, reviewCard, index, cards.length]
  );

  // Submit typed answer for typing challenge
  const submitTyped = useCallback(() => {
    if (!current || typedSubmitted) return;
    setTypedSubmitted(true);
    const userAns = typedAnswer.trim().toLowerCase();
    const correctAns = current.front.toLowerCase();
    // For verb cards, front is "nsv / sv" — check if user typed either
    const isCorrect = current.type === "verb"
      ? current.front.split(" / ").some((w) => w.trim().toLowerCase() === userAns)
      : userAns === correctAns;

    if (isCorrect) {
      reviewCard(current.id, "good");
      setSessionStats((s) => ({ reviewed: s.reviewed + 1, correct: s.correct + 1 }));
    } else {
      reviewCard(current.id, "again");
      setSessionStats((s) => ({ reviewed: s.reviewed + 1, correct: s.correct }));
    }
  }, [current, typedAnswer, typedSubmitted, reviewCard]);

  // Continue to next card after typing challenge
  const nextAfterTyped = useCallback(() => {
    if (index + 1 >= cards.length) {
      setCompleted(true);
    } else {
      setIndex((i) => i + 1);
    }
    setFlipped(false);
    setTypingMode(false);
    setTypedAnswer("");
    setTypedSubmitted(false);
  }, [index, cards.length]);

  const restart = () => {
    setIndex(0);
    setFlipped(false);
    setCompleted(false);
    setSessionStats({ reviewed: 0, correct: 0 });
    setTypingMode(false);
    setTypedAnswer("");
    setTypedSubmitted(false);
  };

  const changeFilter = (f: FilterType) => {
    setFilter(f);
    setIndex(0);
    setFlipped(false);
    setCompleted(false);
    setSessionStats({ reviewed: 0, correct: 0 });
    setTypingMode(false);
    setTypedAnswer("");
    setTypedSubmitted(false);
  };

  // Localize card back text
  const getCardBack = (card: Flashcard): string => {
    if (card.type === "verb") {
      return card.back;
    }
    if (card.type === "sentence") {
      const s = SENTENCES.find((x) => `fc-s-${x.id}` === card.id);
      if (s) return pickSentence(s, lang);
    }
    if (card.type === "case-form" || card.type === "vocab") {
      const w = VOCAB.find(
        (x) => `fc-${x.id}-${card.caseId}` === card.id || `fc-${x.id}-nom` === card.id
      );
      if (w) {
        const tr = pickVocab(w, lang);
        if (card.caseId && card.caseId !== "nominative") {
          const caso = CASES.find((c) => c.id === card.caseId);
          const shortEn = caso ? (lang === "es" ? caso.shortEs : CASES_EN[caso.id].short) : "";
          return `${tr} (${shortEn})`;
        }
        return tr;
      }
    }
    return card.back;
  };

  // Get Spanish/English translation of verb example sentences
  const getVerbExampleEs = (card: Flashcard, which: "nsv" | "sv"): string => {
    if (card.type !== "verb") return "";
    const pair = ASPECT_PAIRS.find((v) => `fc-v-${v.nsv}` === card.id);
    if (!pair) return "";
    if (which === "nsv") {
      return lang === "es" ? pair.exampleNsv.es : pair.exampleNsv.es;
    }
    return lang === "es" ? pair.exampleSv.es : pair.exampleSv.es;
  };

  if (cards.length === 0 || completed) {
    return (
      <div className="space-y-6">
        <SessionHeader filter={filter} changeFilter={changeFilter} />
        <Card className="glass-elevated border-white/[0.08] glow-soft text-center py-12 animate-scale-in">
          <CardContent className="pt-6 space-y-4">
            {completed ? (
              <>
                <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 glow-success mx-auto animate-pulse-glow">
                  <Check className="h-8 w-8" />
                </div>
                <div>
                  <h3 className="font-serif text-3xl font-bold mb-1 text-gradient-light">
                    {t("sessionComplete", lang)}
                  </h3>
                  <p className="text-zinc-400">
                    {t("sessionCompleteDesc", lang)} <span className="font-semibold text-amber-300">{sessionStats.reviewed}</span> {lang === "es" ? "tarjetas con" : "cards with"}{" "}
                    <span className="font-semibold text-emerald-400">{sessionStats.correct}</span> {t("withHits", lang)}.
                  </p>
                </div>
                <div className="flex justify-center gap-3">
                  <Button onClick={restart} className="btn-amber border-transparent hover:btn-amber">
                    <RotateCcw className="h-4 w-4 mr-1" /> {t("repeatSession", lang)}
                  </Button>
                </div>
              </>
            ) : (
              <>
                <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-white/[0.04] text-zinc-500 border border-white/[0.08] mx-auto">
                  <Layers className="h-8 w-8" />
                </div>
                <div>
                  <h3 className="font-serif text-3xl font-bold mb-1 text-gradient-light">
                    {t("noCardsTitle", lang)}
                  </h3>
                  <p className="text-zinc-400">
                    {t("noCardsDesc", lang)}
                  </p>
                </div>
                <div className="flex justify-center gap-2 flex-wrap">
                  <Button onClick={() => changeFilter("all")} className="btn-amber border-transparent hover:btn-amber">
                    {t("reviewAll", lang)}
                  </Button>
                </div>
              </>
            )}
          </CardContent>
        </Card>
      </div>
    );
  }

  const cardState = current ? getCard(current.id) : undefined;
  // PROGRESSIVE ACTIVE RECALL SYSTEM
  // Level 0 (reps=0, new): Show front (RU) → flip → see translation → rate
  // Level 1 (reps=1, seen): Show front (RU) → flip → see translation + multiple choice quiz → rate
  // Level 2 (reps=2, familiar): Show translation → TYPE the Russian word (full recall)
  // Level 3 (reps>=3, mastered): Show translation → TYPE the Russian word + example sentence (no hints)
  const reps = cardState?.reps ?? 0;
  const recallLevel = reps === 0 ? 0 : reps === 1 ? 1 : reps >= 3 ? 3 : 2;
  const shouldTypeChallenge = recallLevel >= 2 && current.type !== "sentence";
  const shouldMultipleChoice = recallLevel === 1 && current.type !== "sentence" && !flipped;
  const isMasteredMode = recallLevel >= 3;
  const progressVal = ((index + (flipped || typedSubmitted ? 1 : 0)) / cards.length) * 100;

  // Determine if typed answer is correct
  const typedIsCorrect = typedSubmitted && current
    ? (current.type === "verb"
      ? current.front.split(" / ").some((w) => w.trim().toLowerCase() === typedAnswer.trim().toLowerCase())
      : typedAnswer.trim().toLowerCase() === current.front.toLowerCase())
    : false;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="animate-slide-up">
        <div className="flex items-center justify-between gap-3 mb-3 flex-wrap">
          <div>
            <h2 className="font-serif text-2xl md:text-3xl font-bold flex items-center gap-2 text-gradient-light">
              <Layers className="h-6 w-6 text-amber-400" /> {t("flashcardsTitle", lang)}
            </h2>
            <p className="text-sm text-zinc-400">
              {t("flashcardsDesc", lang)}
            </p>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Badge variant="outline" className="bg-amber-500/10 text-amber-300 border-amber-500/30">
              <Flame className="h-3 w-3 mr-1" /> {stats.streak}
            </Badge>
            <Badge variant="outline" className="bg-emerald-500/10 text-emerald-300 border-emerald-500/30">
              <Trophy className="h-3 w-3 mr-1" /> {stats.bestStreak}
            </Badge>
          </div>
        </div>

        {/* Filtros */}
        <div className="flex flex-wrap gap-1.5 mb-3">
          <FilterChip active={filter === "due"} onClick={() => changeFilter("due")} icon={Clock} label={`${t("filterDue", lang)} (${getDueCards(FLASHCARDS).length})`} />
          <FilterChip active={filter === "all"} onClick={() => changeFilter("all")} icon={Layers} label={`${t("filterAll", lang)} (${FLASHCARDS.length})`} />
          <FilterChip active={filter === "vocab"} onClick={() => changeFilter("vocab")} icon={Layers} label={t("filterVocab", lang)} />
          <FilterChip active={filter === "case-form"} onClick={() => changeFilter("case-form")} icon={BookText} label={t("filterForms", lang)} />
          <FilterChip active={filter === "verb"} onClick={() => changeFilter("verb")} icon={Sparkles} label={t("filterVerbs", lang)} />
          <FilterChip active={filter === "sentence"} onClick={() => changeFilter("sentence")} icon={Brain} label={t("filterSentences", lang)} />
        </div>

        {/* Progreso */}
        <div className="mb-2 flex justify-between text-xs text-zinc-500">
          <span>{t("cardOf", lang)} <span className="font-semibold text-zinc-300">{index + 1}</span> {t("of", lang)} {cards.length}</span>
          <span>{t("sessionScore", lang)}: <span className="font-semibold text-amber-300">{sessionStats.correct}/{sessionStats.reviewed}</span> ✓</span>
        </div>
        <Progress value={progressVal} className="h-1.5 progress-premium bg-white/[0.06]" />
      </div>

      {/* TYPING CHALLENGE (Level 2+: active recall by typing) */}
      {shouldTypeChallenge && (
        <div className="space-y-4 animate-slide-up">
          {/* Recall level indicator */}
          <div className="flex justify-center gap-1.5">
            {[0, 1, 2, 3].map((lvl) => (
              <div
                key={lvl}
                className={cn(
                  "h-1.5 rounded-full transition-all",
                  lvl <= recallLevel ? "w-8 bg-amber-400" : "w-4 bg-white/10"
                )}
              />
            ))}
          </div>
          <Card className="min-h-[280px] md:min-h-[340px] flex flex-col justify-center glass-elevated border-white/[0.08] gradient-border glow-soft">
            <CardContent className="p-6 md:p-10 text-center space-y-4">
              <div className="flex justify-center gap-2">
                <Badge className="bg-violet-500/15 text-violet-300 border border-violet-500/30 hover:bg-violet-500/15">
                  <PencilLine className="h-3 w-3 mr-1" /> {t("typingChallenge", lang)}
                </Badge>
                {isMasteredMode && (
                  <Badge className="bg-amber-500/15 text-amber-300 border border-amber-500/30 hover:bg-amber-500/15">
                    ★ {lang === "es" ? "Dominada" : "Mastered"}
                  </Badge>
                )}
              </div>
              <div className="text-xs text-zinc-500 italic">
                {isMasteredMode
                  ? (lang === "es" ? "Escribe la palabra SIN pistas — ya la dominas" : "Type the word WITHOUT hints — you've mastered it")
                  : t("typeTheWordHint", lang)}
              </div>
              <div className="divider-gradient my-2 mx-auto w-12" />
              {/* Show the back (translation) as prompt */}
              <div className="text-2xl md:text-3xl font-medium text-gradient-amber">
                {getCardBack(current)}
              </div>
              {/* Show hint only at level 2, NOT at level 3 (mastered) */}
              {!isMasteredMode && current.hint && (
                <div className="text-sm text-zinc-500 italic">
                  {current.hint}
                </div>
              )}
              {/* Show letter hints only at level 2, NOT at level 3 */}
              {!isMasteredMode && (
                <div className="font-serif text-lg text-zinc-600 tracking-widest">
                  {current.front.split("").map((_, i) => "_ ").join("")} ({current.front.length} {t("lettersHint", lang)})
                </div>
              )}

              {!typedSubmitted ? (
                <>
                  <div className="text-sm text-zinc-400 mt-4">
                    {t("typeTheWord", lang)}
                  </div>
                  <input
                    type="text"
                    value={typedAnswer}
                    onChange={(e) => setTypedAnswer(e.target.value)}
                    onKeyDown={(e) => { if (e.key === "Enter" && typedAnswer.trim()) submitTyped(); }}
                    placeholder={t("typeAnswer", lang)}
                    aria-label={t("typeAnswer", lang)}
                    className="w-full max-w-xs mx-auto block rounded-lg glass border-white/10 focus:border-amber-500/40 focus:outline-none focus-glow px-4 py-3 font-serif text-xl text-center text-zinc-50 placeholder:text-zinc-600"
                    autoFocus
                  />
                  <CyrillicKeyboard
                    onInput={(ch) => setTypedAnswer((v) => v + ch)}
                    onBackspace={() => setTypedAnswer((v) => v.slice(0, -1))}
                    onEnter={() => { if (typedAnswer.trim()) submitTyped(); }}
                    className="max-w-md mx-auto mt-2"
                  />
                </>
              ) : (
                <div className="space-y-3 mt-4 animate-scale-in">
                  <div className={cn(
                    "rounded-lg p-3 border backdrop-blur-sm",
                    typedIsCorrect ? "bg-emerald-500/10 border-emerald-500/30 glow-success" : "bg-rose-500/10 border-rose-500/30 glow-error"
                  )}>
                    <div className="flex items-center justify-center gap-2 mb-2">
                      {typedIsCorrect ? (
                        <Check className="h-5 w-5 text-emerald-400" />
                      ) : (
                        <X className="h-5 w-5 text-rose-400" />
                      )}
                      <span className={cn("font-medium", typedIsCorrect ? "text-emerald-300" : "text-rose-300")}>
                        {typedIsCorrect ? t("correct3", lang) : t("incorrect2", lang)}
                      </span>
                    </div>
                    {!typedIsCorrect && (
                      <div className="text-sm text-zinc-300">
                        {t("correctAnswer2", lang)}: <span className="font-serif text-base text-amber-300">{current.front}</span>
                      </div>
                    )}
                    {current.example && (
                      <div className="text-xs text-zinc-500 mt-2 font-serif">
                        {current.example}
                      </div>
                    )}
                  </div>
                  <Button onClick={nextAfterTyped} className="btn-amber border-transparent hover:btn-amber">
                    {t("continue", lang)} <ChevronRight className="h-4 w-4 ml-1" />
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      )}

      {/* NORMAL FLIP CARD (Level 0-1: recognition) */}
      {!shouldTypeChallenge && (
      <div className="relative animate-scale-in">
        {/* Recall level indicator */}
        <div className="flex justify-center gap-1.5 mb-2">
          {[0, 1, 2, 3].map((lvl) => (
            <div
              key={lvl}
              className={cn(
                "h-1.5 rounded-full transition-all",
                lvl <= recallLevel ? "w-8 bg-amber-400" : "w-4 bg-white/10"
              )}
            />
          ))}
        </div>
        <Card
          className={cn(
            "cursor-pointer select-none transition-all duration-300 min-h-[280px] md:min-h-[340px] flex flex-col justify-center glass-elevated border-white/[0.08] gradient-border",
            flipped ? "glow-amber-strong" : "glow-soft hover:glow-amber"
          )}
          onClick={() => setFlipped((f) => !f)}
        >
          <CardContent className="p-6 md:p-10 text-center">
            {!flipped ? (
              <div className="space-y-4">
                <div className="flex justify-center">
                  <TypeBadge type={current.type} />
                </div>
                <div className="font-serif text-4xl md:text-6xl font-bold text-gradient-light break-words flex items-center justify-center gap-3 flex-wrap">
                  {current.front}
                  <PlayButton
                    text={current.front}
                    size="md"
                    variant="icon"
                    labelEs="Escuchar pronunciación"
                    labelEn="Listen to pronunciation"
                  />
                </div>
                {current.hint && (
                  <div className="text-sm text-zinc-500 italic">
                    {current.hint}
                  </div>
                )}
                <div className="pt-4 text-xs text-zinc-500 flex items-center justify-center gap-1">
                  <RotateCcw className="h-3 w-3" /> {t("tapToFlip", lang)}
                </div>
                {cardState && cardState.reps > 0 && (
                  <div className="flex justify-center gap-1.5 text-xs text-zinc-500">
                    <span>{t("reps", lang)}: <span className="text-amber-300 font-semibold">{cardState.reps}</span></span>
                    <span className="text-zinc-700">·</span>
                    <span>{t("nextReview", lang)}: <span className="text-zinc-300">{formatDue(cardState.due, lang)}</span></span>
                    <span className="text-zinc-700">·</span>
                    <span className="text-amber-300/70">
                      {recallLevel === 0 ? (lang === "es" ? "Nivel: Nuevo" : "Level: New")
                        : recallLevel === 1 ? (lang === "es" ? "Nivel: Visto" : "Level: Seen")
                        : recallLevel === 2 ? (lang === "es" ? "Nivel: Familiar" : "Level: Familiar")
                        : (lang === "es" ? "Nivel: Dominado" : "Level: Mastered")}
                    </span>
                  </div>
                )}
              </div>
            ) : (
              <div className="space-y-4 animate-fade-in">
                <div className="font-serif text-xl md:text-2xl text-zinc-500 flex items-center justify-center gap-2 flex-wrap">
                  {current.front}
                  <PlayButton
                    text={current.front}
                    size="sm"
                    variant="icon"
                    labelEs="Escuchar"
                    labelEn="Listen"
                  />
                </div>
                <div className="divider-gradient my-2 mx-auto w-12" />
                <div className="text-2xl md:text-3xl font-medium text-gradient-amber">
                  {getCardBack(current)}
                </div>
                {current.example && (
                  <div className="rounded-lg glass border-white/[0.06] p-3 text-sm font-serif space-y-2">
                    {current.type === "verb" && (
                      <div className="flex items-start gap-2">
                        <Badge className="bg-amber-500/15 text-amber-300 border border-amber-500/30 hover:bg-amber-500/15 text-[10px] shrink-0">НСВ</Badge>
                        <div className="flex-1 text-zinc-200">
                          <span>{current.example}</span>
                          {showTranslations && (
                            <div className="text-xs text-zinc-500 italic mt-0.5">
                              {getVerbExampleEs(current, "nsv")}
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                    {current.type === "verb" && current.exampleSv && (
                      <div className="flex items-start gap-2">
                        <Badge className="bg-rose-500/15 text-rose-300 border border-rose-500/30 hover:bg-rose-500/15 text-[10px] shrink-0">СВ</Badge>
                        <div className="flex-1 text-zinc-200">
                          <span>{current.exampleSv}</span>
                          {showTranslations && (
                            <div className="text-xs text-zinc-500 italic mt-0.5">
                              {getVerbExampleEs(current, "sv")}
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                    {current.type !== "verb" && (
                      <span className="text-zinc-200">{current.example}</span>
                    )}
                  </div>
                )}
                <div className="text-xs text-zinc-500 italic">
                  {t("tapToFlipBack", lang)}
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
      )}

      {/* Botones de respuesta (solo cuando está volteada y no en typing challenge) */}
      {!shouldTypeChallenge && flipped && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 animate-slide-up">
          <AnswerButton answer="again" label={t("again", lang)} hint="< 1 min" color="red" onClick={handleAnswer} />
          <AnswerButton answer="hard" label={t("hard", lang)} hint="1d" color="orange" onClick={handleAnswer} />
          <AnswerButton answer="good" label={t("good", lang)} hint={`${nextInterval(cardState, "good")}d`} color="amber" onClick={handleAnswer} />
          <AnswerButton answer="easy" label={t("easy", lang)} hint={`${nextInterval(cardState, "easy")}d`} color="emerald" onClick={handleAnswer} />
        </div>
      )}

      {/* Saltar */}
      {!shouldTypeChallenge && !flipped && (
        <div className="flex justify-center">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              if (index + 1 >= cards.length) setCompleted(true);
              else setIndex((i) => i + 1);
            }}
            className="text-zinc-400 hover:text-amber-300 hover:bg-white/[0.05]"
          >
            {t("skip", lang)} <ChevronRight className="h-4 w-4 ml-1" />
          </Button>
        </div>
      )}
    </div>
  );
}

function FilterChip({
  active,
  onClick,
  icon: Icon,
  label,
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ElementType;
  label: string;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-all border",
        active
          ? "chip-active"
          : "bg-white/[0.04] text-zinc-400 border-white/[0.08] hover:border-amber-500/30 hover:text-zinc-100"
      )}
    >
      <Icon className="h-3 w-3" />
      {label}
    </button>
  );
}

function TypeBadge({ type }: { type: Flashcard["type"] }) {
  const { lang } = useLang();
  const map: Record<string, { label: string; class: string }> = {
    vocab: { label: t("typeVocab", lang), class: "bg-white/[0.06] text-zinc-300 border-white/[0.08]" },
    "case-form": { label: t("typeForm", lang), class: "bg-violet-500/15 text-violet-300 border-violet-500/30" },
    verb: { label: t("typeVerb", lang), class: "bg-amber-500/15 text-amber-300 border-amber-500/30" },
    sentence: { label: t("typeSentence", lang), class: "bg-blue-500/15 text-blue-300 border-blue-500/30" },
  };
  const m = map[type] ?? map.vocab;
  return (
    <Badge variant="secondary" className={cn("text-xs border", m.class)}>
      {m.label}
    </Badge>
  );
}

function AnswerButton({
  answer,
  label,
  hint,
  color,
  onClick,
}: {
  answer: ReviewAnswer;
  label: string;
  hint: string;
  color: string;
  onClick: (a: ReviewAnswer) => void;
}) {
  const colorMap: Record<string, string> = {
    red: "bg-rose-500/10 text-rose-300 border-rose-500/25 hover:bg-rose-500/15 hover:border-rose-500/40 glow-error",
    orange: "bg-orange-500/10 text-orange-300 border-orange-500/25 hover:bg-orange-500/15 hover:border-orange-500/40",
    amber: "bg-amber-500/10 text-amber-300 border-amber-500/25 hover:bg-amber-500/15 hover:border-amber-500/40 glow-amber",
    emerald: "bg-emerald-500/10 text-emerald-300 border-emerald-500/25 hover:bg-emerald-500/15 hover:border-emerald-500/40 glow-success",
  };
  return (
    <button
      onClick={() => onClick(answer)}
      className={cn(
        "flex flex-col items-center gap-0.5 rounded-lg border py-2.5 px-2 text-sm font-medium transition-all hover:scale-[1.02] active:scale-[0.98] backdrop-blur-sm",
        colorMap[color]
      )}
    >
      <span>{label}</span>
      <span className="text-[10px] opacity-70 font-mono">{hint}</span>
    </button>
  );
}

function SessionHeader({
  filter,
  changeFilter,
}: {
  filter: FilterType;
  changeFilter: (f: FilterType) => void;
}) {
  const { lang } = useLang();
  return (
    <div>
      <h2 className="font-serif text-2xl md:text-3xl font-bold flex items-center gap-2 mb-1 text-gradient-light">
        <Layers className="h-6 w-6 text-amber-400" /> {t("flashcardsTitle", lang)}
      </h2>
      <p className="text-sm text-zinc-400 mb-3">
        {t("flashcardsDesc", lang)}
      </p>
      <div className="flex flex-wrap gap-1.5">
        <FilterChip active={filter === "due"} onClick={() => changeFilter("due")} icon={Clock} label={t("filterDue", lang)} />
        <FilterChip active={filter === "all"} onClick={() => changeFilter("all")} icon={Layers} label={t("filterAll", lang)} />
        <FilterChip active={filter === "vocab"} onClick={() => changeFilter("vocab")} icon={Layers} label={t("filterVocab", lang)} />
        <FilterChip active={filter === "case-form"} onClick={() => changeFilter("case-form")} icon={BookText} label={t("filterForms", lang)} />
        <FilterChip active={filter === "verb"} onClick={() => changeFilter("verb")} icon={Sparkles} label={t("filterVerbs", lang)} />
        <FilterChip active={filter === "sentence"} onClick={() => changeFilter("sentence")} icon={Brain} label={t("filterSentences", lang)} />
      </div>
    </div>
  );
}

function nextInterval(state: ReturnType<typeof useSrs.getState>["cards"][string] | undefined, answer: ReviewAnswer): number {
  if (!state) return answer === "easy" ? 1 : answer === "good" ? 1 : answer === "hard" ? 1 : 0;
  if (answer === "again") return 0;
  const nextReps = state.reps + 1;
  if (nextReps === 1) return 1;
  if (nextReps === 2) return 3;
  let ease = state.ease;
  if (answer === "hard") ease = Math.max(1.3, ease - 0.15);
  if (answer === "easy") ease = Math.min(3.0, ease + 0.15);
  return Math.round((state.interval || 1) * ease);
}

function formatDue(ts: number, lang: string): string {
  const diff = ts - Date.now();
  const day = 24 * 60 * 60 * 1000;
  if (diff < day) return lang === "es" ? "hoy" : "today";
  if (diff < 2 * day) return lang === "es" ? "mañana" : "tomorrow";
  const days = Math.round(diff / day);
  return `${lang === "es" ? "en" : "in"} ${days} ${lang === "es" ? "días" : "days"}`;
}
