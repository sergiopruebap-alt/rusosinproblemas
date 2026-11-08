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
  Filter,
  Flame,
  Trophy,
  Clock,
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
import { Progress } from "@/components/ui/progress";
import { FLASHCARDS, CASES, Flashcard } from "@/lib/russian-data";
import { useSrs, ReviewAnswer } from "@/lib/store";
import { HighlightText } from "@/components/shared/highlight";
import { cn } from "@/lib/utils";

type FilterType = "due" | "all" | "vocab" | "verb" | "sentence" | "case-form";

export function FlashcardsView() {
  const { getDueCards, reviewCard, getCard, stats } = useSrs();
  const [filter, setFilter] = useState<FilterType>("due");
  const [flipped, setFlipped] = useState(false);
  const [sessionStats, setSessionStats] = useState({
    reviewed: 0,
    correct: 0,
  });
  const [completed, setCompleted] = useState(false);

  const cards = useMemo(() => {
    if (filter === "due") return getDueCards(FLASHCARDS);
    if (filter === "all") return FLASHCARDS;
    return FLASHCARDS.filter((c) => c.type === filter);
  }, [filter, getDueCards, stats.totalReviewed]); // recompute after review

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
      } else {
        setIndex((i) => i + 1);
        setFlipped(false);
      }
    },
    [current, reviewCard, index, cards.length]
  );

  const restart = () => {
    setIndex(0);
    setFlipped(false);
    setCompleted(false);
    setSessionStats({ reviewed: 0, correct: 0 });
  };

  const changeFilter = (f: FilterType) => {
    setFilter(f);
    setIndex(0);
    setFlipped(false);
    setCompleted(false);
    setSessionStats({ reviewed: 0, correct: 0 });
  };

  if (cards.length === 0 || completed) {
    return (
      <div className="space-y-6">
        <SessionHeader filter={filter} changeFilter={changeFilter} />
        <Card className="text-center py-12">
          <CardContent className="pt-6 space-y-4">
            {completed ? (
              <>
                <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 mx-auto">
                  <Check className="h-8 w-8" />
                </div>
                <div>
                  <h3 className="font-serif text-2xl font-bold mb-1">
                    ¡Sesión completada!
                  </h3>
                  <p className="text-stone-600">
                    Has repasado {sessionStats.reviewed} tarjetas con{" "}
                    {sessionStats.correct} aciertos.
                  </p>
                </div>
                <div className="flex justify-center gap-3">
                  <Button onClick={restart} variant="default">
                    <RotateCcw className="h-4 w-4 mr-1" /> Repetir sesión
                  </Button>
                </div>
              </>
            ) : (
              <>
                <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-stone-100 text-stone-400 mx-auto">
                  <Layers className="h-8 w-8" />
                </div>
                <div>
                  <h3 className="font-serif text-2xl font-bold mb-1">
                    No hay tarjetas pendientes
                  </h3>
                  <p className="text-stone-600">
                    ¡Felicidades! Has repasado todas las tarjetas de esta
                    categoría. Vuelve más tarde o cambia el filtro.
                  </p>
                </div>
                <div className="flex justify-center gap-2 flex-wrap">
                  <Button onClick={() => changeFilter("all")} variant="default">
                    Repasar todas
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
  const progressVal = ((index + (flipped ? 1 : 0)) / cards.length) * 100;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <div className="flex items-center justify-between gap-3 mb-3 flex-wrap">
          <div>
            <h2 className="font-serif text-2xl font-bold flex items-center gap-2">
              <Layers className="h-6 w-6 text-red-700" /> Flashcards
              inteligentes
            </h2>
            <p className="text-sm text-stone-600">
              Repetición espaciada (SRS): la app decide cuándo volver a
              preguntarte según tu memoria.
            </p>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Badge variant="outline" className="bg-orange-50 text-orange-700 border-orange-200">
              <Flame className="h-3 w-3 mr-1" /> {stats.streak}
            </Badge>
            <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-200">
              <Trophy className="h-3 w-3 mr-1" /> {stats.bestStreak}
            </Badge>
          </div>
        </div>

        {/* Filtros */}
        <div className="flex flex-wrap gap-1.5 mb-3">
          <FilterChip active={filter === "due"} onClick={() => changeFilter("due")} icon={Clock} label={`Pendientes (${getDueCards(FLASHCARDS).length})`} />
          <FilterChip active={filter === "all"} onClick={() => changeFilter("all")} icon={Layers} label={`Todas (${FLASHCARDS.length})`} />
          <FilterChip active={filter === "vocab"} onClick={() => changeFilter("vocab")} icon={Layers} label="Vocabulario" />
          <FilterChip active={filter === "case-form"} onClick={() => changeFilter("case-form")} icon={BookText} label="Formas declinadas" />
          <FilterChip active={filter === "verb"} onClick={() => changeFilter("verb")} icon={Sparkles} label="Verbos НСВ/СВ" />
          <FilterChip active={filter === "sentence"} onClick={() => changeFilter("sentence")} icon={Brain} label="Frases" />
        </div>

        {/* Progreso */}
        <div className="mb-2 flex justify-between text-xs text-stone-500">
          <span>Tarjeta {index + 1} de {cards.length}</span>
          <span>Sesión: {sessionStats.correct}/{sessionStats.reviewed} ✓</span>
        </div>
        <Progress value={progressVal} className="h-1.5" />
      </div>

      {/* Card */}
      <div className="relative">
        <Card
          className={cn(
            "cursor-pointer select-none transition-all duration-300 min-h-[280px] md:min-h-[340px] flex flex-col justify-center",
            flipped ? "shadow-lg" : "hover:shadow-md"
          )}
          onClick={() => setFlipped((f) => !f)}
        >
          <CardContent className="p-6 md:p-10 text-center">
            {!flipped ? (
              <div className="space-y-4">
                <div className="flex justify-center">
                  <TypeBadge type={current.type} />
                </div>
                <div className="font-serif text-4xl md:text-5xl font-bold text-stone-900 break-words">
                  {current.front}
                </div>
                {current.hint && (
                  <div className="text-sm text-stone-500 italic">
                    {current.hint}
                  </div>
                )}
                <div className="pt-4 text-xs text-stone-400 flex items-center justify-center gap-1">
                  <RotateCcw className="h-3 w-3" /> Toca para ver la respuesta
                </div>
                {cardState && cardState.reps > 0 && (
                  <div className="flex justify-center gap-1.5 text-xs text-stone-400">
                    <span>Repeticiones: {cardState.reps}</span>
                    <span>·</span>
                    <span>Próxima: {formatDue(cardState.due)}</span>
                  </div>
                )}
              </div>
            ) : (
              <div className="space-y-4">
                <div className="font-serif text-xl md:text-2xl text-stone-500">
                  {current.front}
                </div>
                <div className="border-t border-stone-200 my-2 mx-auto w-12" />
                <div className="text-2xl md:text-3xl font-medium text-red-700">
                  {current.back}
                </div>
                {current.example && (
                  <div className="rounded-md bg-stone-50 p-3 text-sm font-serif">
                    {current.example}
                  </div>
                )}
                <div className="text-xs text-stone-400 italic">
                  Toca para volver
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Botones de respuesta (solo cuando está volteada) */}
      {flipped && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          <AnswerButton answer="again" label="Otra vez" hint="< 1 min" color="red" onClick={handleAnswer} />
          <AnswerButton answer="hard" label="Difícil" hint="1 día" color="orange" onClick={handleAnswer} />
          <AnswerButton answer="good" label="Bien" hint={`${nextInterval(cardState, "good")} días`} color="amber" onClick={handleAnswer} />
          <AnswerButton answer="easy" label="Fácil" hint={`${nextInterval(cardState, "easy")} días`} color="emerald" onClick={handleAnswer} />
        </div>
      )}

      {/* Saltar */}
      {!flipped && (
        <div className="flex justify-center">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              if (index + 1 >= cards.length) setCompleted(true);
              else setIndex((i) => i + 1);
            }}
          >
            Saltar <ChevronRight className="h-4 w-4 ml-1" />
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
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-colors border",
        active
          ? "bg-red-700 text-white border-red-700"
          : "bg-white text-stone-700 border-stone-200 hover:border-red-300"
      )}
    >
      <Icon className="h-3 w-3" />
      {label}
    </button>
  );
}

function TypeBadge({ type }: { type: Flashcard["type"] }) {
  const map: Record<string, { label: string; class: string }> = {
    vocab: { label: "Vocabulario", class: "bg-stone-100 text-stone-700" },
    "case-form": { label: "Forma declinada", class: "bg-violet-100 text-violet-700" },
    verb: { label: "Verbo НСВ/СВ", class: "bg-amber-100 text-amber-700" },
    sentence: { label: "Frase", class: "bg-teal-100 text-teal-700" },
  };
  const m = map[type] ?? map.vocab;
  return (
    <Badge variant="secondary" className={cn("text-xs", m.class)}>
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
    red: "bg-red-50 text-red-700 border-red-200 hover:bg-red-100",
    orange: "bg-orange-50 text-orange-700 border-orange-200 hover:bg-orange-100",
    amber: "bg-amber-50 text-amber-700 border-amber-200 hover:bg-amber-100",
    emerald: "bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100",
  };
  return (
    <button
      onClick={() => onClick(answer)}
      className={cn(
        "flex flex-col items-center gap-0.5 rounded-md border py-2 px-2 text-sm font-medium transition-colors",
        colorMap[color]
      )}
    >
      <span>{label}</span>
      <span className="text-[10px] opacity-70">{hint}</span>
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
  return (
    <div>
      <h2 className="font-serif text-2xl font-bold flex items-center gap-2 mb-1">
        <Layers className="h-6 w-6 text-red-700" /> Flashcards inteligentes
      </h2>
      <p className="text-sm text-stone-600 mb-3">
        Repetición espaciada (SRS): la app decide cuándo volver a preguntarte
        según tu memoria.
      </p>
      <div className="flex flex-wrap gap-1.5">
        <FilterChip active={filter === "due"} onClick={() => changeFilter("due")} icon={Clock} label="Pendientes" />
        <FilterChip active={filter === "all"} onClick={() => changeFilter("all")} icon={Layers} label="Todas" />
        <FilterChip active={filter === "vocab"} onClick={() => changeFilter("vocab")} icon={Layers} label="Vocabulario" />
        <FilterChip active={filter === "case-form"} onClick={() => changeFilter("case-form")} icon={BookText} label="Formas declinadas" />
        <FilterChip active={filter === "verb"} onClick={() => changeFilter("verb")} icon={Sparkles} label="Verbos" />
        <FilterChip active={filter === "sentence"} onClick={() => changeFilter("sentence")} icon={Brain} label="Frases" />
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

function formatDue(ts: number): string {
  const diff = ts - Date.now();
  const day = 24 * 60 * 60 * 1000;
  if (diff < day) return "hoy";
  if (diff < 2 * day) return "mañana";
  return `en ${Math.round(diff / day)} días`;
}
