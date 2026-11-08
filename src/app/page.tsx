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
  Languages,
  EyeOff,
  Eye,
  AlertCircle,
  PencilLine,
  FileText,
  Download,
  Upload,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useSrs } from "@/lib/store";
import { CASES } from "@/lib/russian-data";
import { useTheme } from "next-themes";
import { useHydratedStore } from "@/hooks/use-hydrated-store";
import { useLang, UI, t } from "@/lib/i18n";
import { caseName } from "@/lib/i18n-data";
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
import { SpellingGame } from "@/components/games/spelling-game";
import { MistakesView } from "@/components/views/mistakes-view";
import { ExercisesView } from "@/components/views/exercises-view";
import { ProgressCircle } from "@/components/shared/progress-circle";

type ViewId =
  | "home"
  | "theory"
  | "aspects"
  | "flashcards"
  | "reading"
  | "mistakes"
  | "exercises"
  | "game-vocab"
  | "game-conjug"
  | "game-fill"
  | "game-order"
  | "game-case"
  | "game-question"
  | "game-match"
  | "game-aspect"
  | "game-spelling";

interface NavItem {
  id: ViewId;
  labelKey: keyof typeof UI;
  icon: React.ElementType;
}

const GAME_ITEMS: NavItem[] = [
  { id: "game-spelling", labelKey: "navSpelling", icon: PencilLine },
  { id: "game-aspect", labelKey: "gameAspect", icon: Sparkles },
  { id: "game-vocab", labelKey: "gameVocab", icon: Layers },
  { id: "game-conjug", labelKey: "gameConjug", icon: Sparkles },
  { id: "game-fill", labelKey: "gameFill", icon: BookText },
  { id: "game-order", labelKey: "gameOrder", icon: BookOpen },
  { id: "game-case", labelKey: "gameCase", icon: GraduationCap },
  { id: "game-question", labelKey: "gameQuestion", icon: Trophy },
  { id: "game-match", labelKey: "gameMatch", icon: Layers },
];

export default function RusoApp() {
  const [view, setView] = useState<ViewId>("home");
  const [selectedCaseId, setSelectedCaseId] = useState<string>(CASES[0].id);
  const hydrated = useHydratedStore();
  const { stats, gameRecords, resetAll, showTranslations, toggleTranslations, mistakes, inputMode, toggleInputMode, exportProgress, importProgress } = useSrs();
  const { theme, setTheme } = useTheme();
  const { lang, toggle } = useLang();

  const goTo = (v: ViewId, caseId?: string) => {
    if (caseId) setSelectedCaseId(caseId);
    setView(v);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  // Build theory items dynamically with current language
  const theoryItems: { id: ViewId; caseId?: string; label: string }[] = [
    { id: "aspects", label: t("navAspects", lang) },
    ...CASES.map((c) => ({ id: "theory" as ViewId, caseId: c.id, label: caseName(c, lang) })),
  ];

  const pendingMistakes = hydrated ? mistakes.filter((m) => !m.reviewed).length : 0;

  const handleExport = () => {
    const json = exportProgress();
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `ruso-progreso-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const json = ev.target?.result as string;
      const ok = importProgress(json);
      if (ok) {
        alert(lang === "es" ? "Progreso importado correctamente." : "Progress imported successfully.");
      } else {
        alert(lang === "es" ? "Error al importar el archivo." : "Error importing file.");
      }
    };
    reader.readAsText(file);
    e.target.value = "";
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
              <h1 className="font-serif text-lg font-bold leading-tight" suppressHydrationWarning>
                {t("appTitle", lang)}
              </h1>
              <p className="text-xs text-stone-500 -mt-0.5" suppressHydrationWarning>
                {t("appSubtitle", lang)}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="hidden md:flex items-center gap-3 mr-2" suppressHydrationWarning>
              <div className="flex items-center gap-1.5 rounded-full bg-orange-100 px-3 py-1 text-sm font-medium text-orange-700">
                <Flame className="h-4 w-4" />
                {hydrated ? stats.streak : 0} {t("streak", lang)}
              </div>
              <div className="flex items-center gap-1.5 rounded-full bg-stone-100 px-3 py-1 text-sm font-medium text-stone-700">
                <Trophy className="h-4 w-4" />
                {hydrated ? stats.totalReviewed : 0} {t("reviewed", lang)}
              </div>
            </div>
            {/* Subtitles/translations toggle */}
            <Button
              variant={showTranslations ? "default" : "outline"}
              size="sm"
              onClick={toggleTranslations}
              className="gap-1.5"
              aria-label={t("toggleTranslations", lang)}
              suppressHydrationWarning
            >
              {showTranslations ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
              <span className="font-semibold text-xs hidden sm:inline">
                {showTranslations ? t("translationsOn", lang) : t("translationsOff", lang)}
              </span>
            </Button>
            {/* Input mode toggle (Options / Typing) */}
            <Button
              variant={inputMode === "typing" ? "default" : "outline"}
              size="sm"
              onClick={toggleInputMode}
              className="gap-1.5"
              aria-label={t("toggleInputMode", lang)}
              suppressHydrationWarning
            >
              <PencilLine className="h-4 w-4" />
              <span className="font-semibold text-xs hidden sm:inline">
                {inputMode === "typing" ? t("inputModeTyping", lang) : t("inputModeOptions", lang)}
              </span>
            </Button>
            {/* Language toggle */}
            <Button
              variant="outline"
              size="sm"
              onClick={toggle}
              className="gap-1.5"
              aria-label="Switch language"
              suppressHydrationWarning
            >
              <Languages className="h-4 w-4" />
              <span className="font-semibold text-xs">{lang === "es" ? "ES" : "EN"}</span>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              aria-label={t("switchTheme", lang)}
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
              label={t("navHome", lang)}
            />

            <Accordion type="multiple" defaultValue={["theory-acc"]}>
              <AccordionItem value="theory-acc" className="border-0">
                <AccordionTrigger className="rounded-md px-3 py-2 text-sm font-medium hover:bg-stone-100 hover:no-underline data-[state=open]:bg-stone-100">
                  <span className="flex items-center gap-2">
                    <BookOpen className="h-4 w-4" /> {t("navTheory", lang)}
                  </span>
                </AccordionTrigger>
                <AccordionContent className="pb-1">
                  <div className="space-y-0.5 pl-1">
                    {theoryItems.map((tItem) => {
                      const active =
                        view === tItem.id &&
                        (tItem.id !== "theory" || tItem.caseId === selectedCaseId);
                      return (
                        <button
                          key={tItem.label}
                          onClick={() => goTo(tItem.id, tItem.caseId)}
                          className={cn(
                            "w-full text-left rounded-md px-3 py-1.5 text-sm transition-colors",
                            active
                              ? "bg-red-50 text-red-900 font-medium"
                              : "text-stone-600 hover:bg-stone-100"
                          )}
                        >
                          {tItem.label}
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
              label={t("navFlashcards", lang)}
              badge={t("recommended", lang)}
            />

            <Accordion type="multiple" defaultValue={["games-acc"]}>
              <AccordionItem value="games-acc" className="border-0">
                <AccordionTrigger className="rounded-md px-3 py-2 text-sm font-medium hover:bg-stone-100 hover:no-underline data-[state=open]:bg-stone-100">
                  <span className="flex items-center gap-2">
                    <Gamepad2 className="h-4 w-4" /> {t("navGames", lang)}
                  </span>
                </AccordionTrigger>
                <AccordionContent className="pb-1">
                  <div className="space-y-0.5 pl-1">
                    {GAME_ITEMS.map((g) => {
                      const record = hydrated ? gameRecords[g.id.replace("game-", "")] : undefined;
                      const pct = record && record.best > 0 ? (record.best / 10) * 100 : 0;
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
                          <span className="flex-1">{t(g.labelKey, lang)}</span>
                          {record && record.best > 0 && (
                            <span className="text-xs text-stone-400">
                              ★{record.best}
                            </span>
                          )}
                          {pct > 0 && <ProgressCircle percentage={pct} size={20} />}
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
              label={t("navReading", lang)}
            />

            <NavButton
              active={view === "exercises"}
              onClick={() => goTo("exercises")}
              icon={FileText}
              label={t("navExercises", lang)}
            />

            <NavButton
              active={view === "mistakes"}
              onClick={() => goTo("mistakes")}
              icon={AlertCircle}
              label={t("navMistakes", lang)}
              badge={pendingMistakes > 0 ? `${pendingMistakes}` : undefined}
            />

            <div className="pt-3 mt-3 border-t border-stone-100">
              <button
                onClick={handleExport}
                className="w-full flex items-center gap-2 rounded-md px-3 py-2 text-xs text-stone-500 hover:bg-stone-100 hover:text-stone-700"
              >
                <Download className="h-3.5 w-3.5" /> {lang === "es" ? "Guardar progreso" : "Export progress"}
              </button>
              <label className="w-full flex items-center gap-2 rounded-md px-3 py-2 text-xs text-stone-500 hover:bg-stone-100 hover:text-stone-700 cursor-pointer">
                <Upload className="h-3.5 w-3.5" /> {lang === "es" ? "Cargar progreso" : "Import progress"}
                <input type="file" accept=".json" onChange={handleImport} className="hidden" />
              </label>
              <button
                onClick={() => {
                  if (confirm(t("resetConfirm", lang))) {
                    resetAll();
                    goTo("home");
                  }
                }}
                className="w-full flex items-center gap-2 rounded-md px-3 py-2 text-xs text-stone-500 hover:bg-stone-100 hover:text-stone-700"
              >
                <RotateCcw className="h-3.5 w-3.5" /> {t("resetProgress", lang)}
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
          {view === "game-spelling" && <SpellingGame />}
          {view === "mistakes" && <MistakesView />}
          {view === "exercises" && <ExercisesView />}
        </main>
      </div>

      {/* Footer */}
      <footer className="mt-auto border-t border-stone-200 bg-white">
        <div className="px-4 lg:px-6 py-4 text-center text-xs text-stone-500" suppressHydrationWarning>
          {t("footer", lang)}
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
