"use client";

import { useState } from "react";
import {
  BookOpen,
  Layers,
  Gamepad2,
  BookText,
  Home,
  Sparkles,
  Trophy,
  RotateCcw,
  Moon,
  Sun,
  Flame,
  GraduationCap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useSrs } from "@/lib/store";
import { CASES } from "@/lib/russian-data";
import { useTheme } from "next-themes";
import { useHydratedStore } from "@/hooks/use-hydrated-store";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from "@/lib/utils";

import { HomeView } from "@/components/views/home-view";
import { TheoryView } from "@/components/views/theory-view";
import { AspectsView } from "@/components/views/aspects-view";
import { FlashcardsView } from "@/components/views/flashcards-view";
import { ReadingView } from "@/components/views/reading-view";
import { VocabGame } from "@/components/games/vocab-game";
import { ConjugGame } from "@/components/games/conjug-game";
import { FillBlankGame } from "@/components/games/fill-blank-game";
import { OrderGame } from "@/components/games/order-game";
import { CaseGame } from "@/components/games/case-game";
import { QuestionGame } from "@/components/games/question-game";
import { MatchGame } from "@/components/games/match-game";
import { AspectGame } from "@/components/games/aspect-game";

type ViewId =
  | "home"
  | "theory"
  | "aspects"
  | "flashcards"
  | "reading"
  | "game-vocab"
  | "game-conjug"
  | "game-fill"
  | "game-order"
  | "game-case"
  | "game-question"
  | "game-match"
  | "game-aspect";

interface NavItem {
  id: ViewId;
  label: string;
  icon: React.ElementType;
}

const THEORY_ITEMS: { id: ViewId; caseId?: string; label: string }[] = [
  { id: "aspects", label: "Aspectos НСВ / СВ" },
  ...CASES.map((c) => ({ id: "theory" as ViewId, caseId: c.id, label: c.nameEs })),
];

const GAME_ITEMS: NavItem[] = [
  { id: "game-aspect", label: "Pares НСВ/СВ", icon: Sparkles },
  { id: "game-vocab", label: "Vocabulario por caso", icon: Layers },
  { id: "game-conjug", label: "Conjugaciones", icon: Sparkles },
  { id: "game-fill", label: "Completar oraciones", icon: BookText },
  { id: "game-order", label: "Ordenar oraciones", icon: BookOpen },
  { id: "game-case", label: "¿Qué caso es?", icon: GraduationCap },
  { id: "game-question", label: "¿A qué pregunta?", icon: Trophy },
  { id: "game-match", label: "Relacionar palabras", icon: Layers },
];

export default function RusoApp() {
  const [view, setView] = useState<ViewId>("home");
  const [selectedCaseId, setSelectedCaseId] = useState<string>(CASES[0].id);
  const hydrated = useHydratedStore();
  const { stats, gameRecords, resetAll } = useSrs();
  const { theme, setTheme } = useTheme();

  const goTo = (v: ViewId, caseId?: string) => {
    if (caseId) setSelectedCaseId(caseId);
    setView(v);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-stone-50 text-stone-900">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-stone-200 bg-white/90 backdrop-blur">
        <div className="flex h-16 items-center justify-between px-4 lg:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-red-700 to-red-900 text-white font-serif text-xl shadow-sm">
              Ру
            </div>
            <div>
              <h1 className="font-serif text-lg font-bold leading-tight">
                Русский без проблем
              </h1>
              <p className="text-xs text-stone-500 -mt-0.5">
                Gramática rusa interactiva · casos, verbos y minijuegos
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="hidden md:flex items-center gap-3 mr-2" suppressHydrationWarning>
              <div className="flex items-center gap-1.5 rounded-full bg-orange-100 px-3 py-1 text-sm font-medium text-orange-700">
                <Flame className="h-4 w-4" />
                {hydrated ? stats.streak : 0} racha
              </div>
              <div className="flex items-center gap-1.5 rounded-full bg-stone-100 px-3 py-1 text-sm font-medium text-stone-700">
                <Trophy className="h-4 w-4" />
                {hydrated ? stats.totalReviewed : 0} repasadas
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              aria-label="Cambiar tema"
            >
              <Sun className="h-4 w-4 dark:hidden" />
              <Moon className="h-4 w-4 hidden dark:block" />
            </Button>
          </div>
        </div>
      </header>

      <div className="flex flex-1 flex-col lg:flex-row">
        {/* Sidebar */}
        <aside className="lg:w-72 lg:shrink-0 border-b lg:border-b-0 lg:border-r border-stone-200 bg-white">
          <nav className="lg:sticky lg:top-16 lg:max-h-[calc(100vh-4rem)] lg:overflow-y-auto p-3 space-y-1">
            <NavButton
              active={view === "home"}
              onClick={() => goTo("home")}
              icon={Home}
              label="Inicio"
            />

            <Accordion type="multiple" defaultValue={["theory-acc"]}>
              <AccordionItem value="theory-acc" className="border-0">
                <AccordionTrigger className="rounded-md px-3 py-2 text-sm font-medium hover:bg-stone-100 hover:no-underline data-[state=open]:bg-stone-100">
                  <span className="flex items-center gap-2">
                    <BookOpen className="h-4 w-4" /> Teoría
                  </span>
                </AccordionTrigger>
                <AccordionContent className="pb-1">
                  <div className="space-y-0.5 pl-1">
                    {THEORY_ITEMS.map((t) => {
                      const active =
                        view === t.id &&
                        (t.id !== "theory" || t.caseId === selectedCaseId);
                      return (
                        <button
                          key={t.label}
                          onClick={() => goTo(t.id, t.caseId)}
                          className={cn(
                            "w-full text-left rounded-md px-3 py-1.5 text-sm transition-colors",
                            active
                              ? "bg-red-50 text-red-900 font-medium"
                              : "text-stone-600 hover:bg-stone-100"
                          )}
                        >
                          {t.label}
                        </button>
                      );
                    })}
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>

            <NavButton
              active={view === "flashcards"}
              onClick={() => goTo("flashcards")}
              icon={Layers}
              label="Flashcards SRS"
              badge="Recomendado"
            />

            <Accordion type="multiple" defaultValue={["games-acc"]}>
              <AccordionItem value="games-acc" className="border-0">
                <AccordionTrigger className="rounded-md px-3 py-2 text-sm font-medium hover:bg-stone-100 hover:no-underline data-[state=open]:bg-stone-100">
                  <span className="flex items-center gap-2">
                    <Gamepad2 className="h-4 w-4" /> Minijuegos
                  </span>
                </AccordionTrigger>
                <AccordionContent className="pb-1">
                  <div className="space-y-0.5 pl-1">
                    {GAME_ITEMS.map((g) => {
                      const record = hydrated ? gameRecords[g.id.replace("game-", "")] : undefined;
                      return (
                        <button
                          key={g.id}
                          onClick={() => goTo(g.id)}
                          className={cn(
                            "w-full flex items-center gap-2 text-left rounded-md px-3 py-1.5 text-sm transition-colors",
                            view === g.id
                              ? "bg-red-50 text-red-900 font-medium"
                              : "text-stone-600 hover:bg-stone-100"
                          )}
                        >
                          <g.icon className="h-3.5 w-3.5" />
                          <span className="flex-1">{g.label}</span>
                          {record && record.best > 0 && (
                            <span className="text-xs text-stone-400">
                              ★{record.best}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>

            <NavButton
              active={view === "reading"}
              onClick={() => goTo("reading")}
              icon={BookText}
              label="Lectura"
            />

            <div className="pt-3 mt-3 border-t border-stone-100">
              <button
                onClick={() => {
                  if (
                    confirm(
                      "¿Borrar todo tu progreso (flashcards, racha, récords)?"
                    )
                  ) {
                    resetAll();
                    goTo("home");
                  }
                }}
                className="w-full flex items-center gap-2 rounded-md px-3 py-2 text-xs text-stone-500 hover:bg-stone-100 hover:text-stone-700"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Reiniciar progreso
              </button>
            </div>
          </nav>
        </aside>

        {/* Main */}
        <main className="flex-1 min-w-0 px-4 py-6 lg:px-8 lg:py-8 max-w-5xl mx-auto w-full">
          {view === "home" && <HomeView onNavigate={goTo} />}
          {view === "theory" && (
            <TheoryView caseId={selectedCaseId} onSelectCase={(c) => goTo("theory", c)} />
          )}
          {view === "aspects" && <AspectsView />}
          {view === "flashcards" && <FlashcardsView />}
          {view === "reading" && <ReadingView />}
          {view === "game-vocab" && <VocabGame />}
          {view === "game-conjug" && <ConjugGame />}
          {view === "game-fill" && <FillBlankGame />}
          {view === "game-order" && <OrderGame />}
          {view === "game-case" && <CaseGame />}
          {view === "game-question" && <QuestionGame />}
          {view === "game-match" && <MatchGame />}
          {view === "game-aspect" && <AspectGame />}
        </main>
      </div>

      {/* Footer */}
      <footer className="mt-auto border-t border-stone-200 bg-white">
        <div className="px-4 lg:px-6 py-4 text-center text-xs text-stone-500">
          Русский без problemas · gramática rusa interactiva · todos los ejemplos
          con traducción al español
        </div>
      </footer>
    </div>
  );
}

function NavButton({
  active,
  onClick,
  icon: Icon,
  label,
  badge,
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ElementType;
  label: string;
  badge?: string;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "w-full flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors",
        active
          ? "bg-red-50 text-red-900"
          : "text-stone-700 hover:bg-stone-100"
      )}
    >
      <Icon className="h-4 w-4" />
      <span className="flex-1 text-left">{label}</span>
      {badge && (
        <Badge variant="secondary" className="text-[10px] px-1.5 py-0">
          {badge}
        </Badge>
      )}
    </button>
  );
}
