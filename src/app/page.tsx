"use client";

import { useState, useEffect, useRef } from "react";
import {
  BookOpen,
  Route,
  Layers,
  Gamepad2,
  BookText,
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
  Headphones,
  MessageSquareQuote,
  PenLine,
  Image as ImageIcon,
  MessagesSquare,
  MousePointerClick,
  Footprints,
  Repeat,
  RefreshCw,
  Menu,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useSrs } from "@/lib/store";
import { CASES, FLASHCARDS, VOCAB, CONJUGATIONS, FILL_BLANKS, SENTENCES, ASPECT_PAIRS, ORDERING_SENTENCES } from "@/lib/russian-data";
import { LISTENING_TASKS, READING_COMP_TEXTS, NARRATE_TASKS, WRITE_TASKS, DESCRIBE_TASKS, DIALOGUE_TASKS, PICTURE_TASKS } from "@/lib/book1-data";
import { LEARNING_STAGES } from "@/lib/learning-path-data";
import { useTheme } from "next-themes";
import { useHydratedStore } from "@/hooks/use-hydrated-store";
import { useLang, UI, t } from "@/lib/i18n";
import {
  caseChipClass,
  caseIndexName,
  caseIndexQuestions,
  caseIndexTag,
  caseIndexTooltip,
} from "@/lib/case-index-labels";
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
import { ConjugationView } from "@/components/views/conjugation-view";
import { GrammarView } from "@/components/views/grammar-view";
import { FlashcardsView } from "@/components/views/flashcards-view";
import { ReadingView } from "@/components/views/reading-view";
import { VocabGame } from "@/components/games/vocab-game";
import { ConjugGame } from "@/components/games/conjug-game";
import { FillBlankGame } from "@/components/games/fill-blank-game";
import { OrderGame } from "@/components/games/order-game";
import { CaseGame } from "@/components/games/case-game";
import { QuestionGame } from "@/components/games/question-game";
import { QuestionFormGame } from "@/components/games/question-form-game";
import { MatchGame } from "@/components/games/match-game";
import { AspectGame } from "@/components/games/aspect-game";
import { SpellingGame } from "@/components/games/spelling-game";
import { TrkiExamRunner } from "@/components/games/trki-exam-runner";
import { MemoryGame } from "@/components/games/memory-game";
import { ListeningGame } from "@/components/games/listening-game";
import { ReadingCompGame } from "@/components/games/reading-comp-game";
import { NarrateGame } from "@/components/games/narrate-game";
import { WriteGame } from "@/components/games/write-game";
import { DescribeGame } from "@/components/games/describe-game";
import { DialogueGame } from "@/components/games/dialogue-game";
import { PictureGame } from "@/components/games/picture-game";
import { GrammarChoiceGame } from "@/components/games/grammar-choice-game";
import { MOTION_TASKS, ASPECT_TASKS, REFLEXIVE_TASKS } from "@/lib/book2-grammar-data";
import { LearningPathView } from "@/components/views/learning-path-view";
import { CurriculumView } from "@/components/views/curriculum-view";
import { LessonView } from "@/components/views/lesson-view";
import { MistakesView } from "@/components/views/mistakes-view";
import { ChapterPracticeView } from "@/components/views/chapter-practice-view";
import { DorogaPathView } from "@/components/views/doroga-path-view";
import { ExercisesView } from "@/components/views/exercises-view";
import { DictadoView } from "@/components/views/dictado-view";
import { EscuchaView } from "@/components/views/escucha-view";
import { LecturaView } from "@/components/views/lectura-view";
import { FlashcardDraftView } from "@/components/views/flashcard-draft-view";
import { ProgressCircle } from "@/components/shared/progress-circle";
import { VoiceSelector } from "@/components/shared/voice-selector";
import type { LinkTheory } from "@/lib/doroga1-grammar";
import { TRKI_LEVELS, type TrkiLevel } from "@/lib/trki-exams";
import { trkiIndexName, trkiIndexTooltip } from "@/lib/trki-index-labels";
import { DOROGA1_MODULES } from "@/lib/doroga1-grammar";
import { DOROGA2_MODULES } from "@/lib/doroga2-grammar";
import { DOROGA3_MODULES } from "@/lib/doroga3-grammar";
import {
  dorogaBookClass,
  dorogaChipClass,
  dorogaIndexEntry,
  dorogaIndexTooltip,
} from "@/lib/doroga-index-titles";

type ViewId =
  | "home"
  | "curriculum"
  | "lesson"
  | "theory"
  | "aspects"
  | "conjugation"
  | "grammar"
  | "grammar-exam"
  | "dictado"
  | "escucha"
  | "lectura"
  | "flashcard"
  | "learning-path"
  | "memory-game"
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
  | "game-question-form"
  | "game-match"
  | "game-aspect"
  | "game-spelling"
  | "game-listening"
  | "game-reading-comp"
  | "game-narrate"
  | "game-write"
  | "game-describe"
  | "game-dialogue"
  | "game-picture"
  | "game-motion"
  | "game-aspect-context"
  | "game-reflexive"
  | "chapter-practice"
  | "doroga";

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
  { id: "game-question-form", labelKey: "gameQuestionForm", icon: Trophy },
  { id: "game-match", labelKey: "gameMatch", icon: Layers },
  // "game-listening" queda sin entrada visible: Escucha sustituye esa superficie.
  { id: "game-reading-comp", labelKey: "gameReadingComp", icon: BookText },
  { id: "game-narrate", labelKey: "gameNarrate", icon: MessageSquareQuote },
  { id: "game-write", labelKey: "gameWrite", icon: PenLine },
  { id: "game-describe", labelKey: "gameDescribe", icon: ImageIcon },
  { id: "game-dialogue", labelKey: "gameDialogue", icon: MessagesSquare },
  { id: "game-picture", labelKey: "gamePicture", icon: MousePointerClick },
  { id: "game-motion", labelKey: "gameMotion", icon: Footprints },
  { id: "game-aspect-context", labelKey: "gameAspectContext", icon: Repeat },
  { id: "game-reflexive", labelKey: "gameReflexive", icon: RefreshCw },
];

// Categorías nuevas: Dictado ya es funcional; las otras tres siguen en borrador.
const NEW_CATEGORIES: NavItem[] = [
  { id: "dictado", labelKey: "navDictado", icon: PenLine },
  { id: "escucha", labelKey: "navEscucha", icon: Headphones },
  { id: "lectura", labelKey: "navLectura", icon: BookText },
  { id: "flashcard", labelKey: "navFlashcard", icon: Layers },
];

const GRAMMAR_MODULES = {
  1: DOROGA1_MODULES,
  2: DOROGA2_MODULES,
  3: DOROGA3_MODULES,
} as const;

export default function RusoApp() {
  const [view, setView] = useState<ViewId>("doroga");
  const [trkiLevel, setTrkiLevel] = useState<TrkiLevel>("A1");
  const [grammarBook, setGrammarBook] = useState<1 | 2 | 3>(2);
  const [grammarLesson, setGrammarLesson] = useState<number>(DOROGA2_MODULES[0].lesson);
  const [selectedCaseId, setSelectedCaseId] = useState<string>(CASES[0].id);
  const [selectedStageId, setSelectedStageId] = useState<number>(1);
  const [selectedLessonId, setSelectedLessonId] = useState<string>("a1-l1");
  // Contexto de retorno para hipervínculos Gramática → Teoría/Conjugación
  // (link profundo + vuelta a la tarjeta/sección de origen).
  const [grammarReturn, setGrammarReturn] = useState<{ cardTitle?: string } | null>(null);
  const [returnAnchor, setReturnAnchor] = useState<string | undefined>(undefined);
  // Deep-link hacia pestaña y ancla dentro de TheoryView.
  const [theoryTab, setTheoryTab] = useState<string | undefined>(undefined);
  const [theoryAnchor, setTheoryAnchor] = useState<string | undefined>(undefined);
  const hydrated = useHydratedStore();
  // Menú móvil: por debajo de `lg` la barra lateral va en un cajón (por encima
  // se apilaba entera —2.400 px— antes del contenido en cada vista).
  const [navOpen, setNavOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const navWasOpen = useRef(false);
  // Toda navegación cierra el cajón.
  const showView = (v: ViewId) => {
    setView(v);
    setNavOpen(false);
  };
  useEffect(() => {
    if (!navOpen) {
      // Al cerrar, el foco estaba dentro del cajón (ahora oculto): vuelve al botón.
      const active = document.activeElement;
      if (navWasOpen.current && (active === document.body || navRef.current?.contains(active))) {
        document.getElementById("nav-menu-button")?.focus();
      }
      navWasOpen.current = false;
      return;
    }
    navWasOpen.current = true;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    navRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setNavOpen(false);
        return;
      }
      // El Tab se mantiene dentro del cajón mientras está abierto.
      if (e.key !== "Tab" || !navRef.current) return;
      const items = [
        ...navRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], input:not([type=hidden]), [tabindex]:not([tabindex="-1"])',
        ),
      ].filter((el) => el.getBoundingClientRect().width > 0);
      const first = items[0];
      const last = items[items.length - 1];
      if (!first) return;
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [navOpen]);
  const { stats, gameRecords, resetAll, showTranslations, toggleTranslations, mistakes, exportProgress, importProgress, memoryGameProgress, spellingStats, cards, gameStats } = useSrs();
  const { setTheme, resolvedTheme } = useTheme();
  // next-themes resuelve el tema solo en cliente: hasta entonces pintamos
  // el mismo marcado que el servidor para evitar hydration mismatch.
  const [themeReady, setThemeReady] = useState(false);
  useEffect(() => setThemeReady(true), []);
  const themeIsDark = themeReady && resolvedTheme === "dark";
  const { lang, toggle } = useLang();

  const goTo = (v: ViewId, caseId?: string) => {
    if (caseId) setSelectedCaseId(caseId);
    showView(v);
    // Navegación normal (no desde un hipervínculo): limpia el retorno y los
    // anclas de deep-link, salvo que estemos entrando a la vista linkeada.
    if (v !== "theory" && v !== "aspects" && v !== "conjugation") setGrammarReturn(null);
    if (v === "theory") {
      setTheoryTab(undefined);
      setTheoryAnchor(undefined);
    }
    if (v === "grammar") setReturnAnchor(undefined);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const goToGrammarLesson = (book: 1 | 2 | 3, lesson: number) => {
    setGrammarBook(book);
    setGrammarLesson(lesson);
    showView("grammar");
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const goToTrki = (level: TrkiLevel) => {
    setTrkiLevel(level);
    showView("grammar-exam");
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  // Hipervínculo profundo desde un módulo de Gramática hacia la teoría de
  // Casos / Aspectos / Conjugación, dejando un "volver" a la tarjeta de origen.
  const linkTheory = (link: LinkTheory, origin: { anchorId: string; cardTitle: string }) => {
    setGrammarReturn({ cardTitle: origin.cardTitle });
    setReturnAnchor(origin.anchorId);
    if (link.kind === "aspect") {
      showView("aspects");
    } else if (link.kind === "conjugation") {
      showView("conjugation");
    } else {
      setSelectedCaseId(link.targetId);
      setTheoryTab(link.tab);
      setTheoryAnchor(link.anchor);
      showView("theory");
    }
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const backToGrammar = () => {
    setGrammarReturn(null);
    showView("grammar");
    // returnAnchor se conserva para que DorogaModuleView reabra la tarjeta
    // y haga scroll; se limpia al navegar manualmente a grammar vía goTo.
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const goToStage = (stageId: number) => {
    setSelectedStageId(stageId);
    showView("memory-game");
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const goToLesson = (lessonId: string) => {
    setSelectedLessonId(lessonId);
    showView("lesson");
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  // Navigate from lesson view to an activity view, then back to lesson
  const navigateFromLesson = (targetView: string, payload?: any) => {
    if (payload?.caseId) setSelectedCaseId(payload.caseId);
    if (payload?.stageId) setSelectedStageId(payload.stageId);
    // For lesson-driven navigation, we cast to ViewId
    showView(targetView as ViewId);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  // Build theory items dynamically with current language.
  // Orden solicitado por el usuario: Casos gramaticales → Aspectos НСВ/СВ → Conjugación.
  // Aspectos y Conjugación dejan de ser entradas de nivel superior del menú
  // y pasan a ser subcategorías dentro de «Teoría», junto a los casos.
  const theoryItems: {
    id: ViewId;
    caseId?: string;
    tag?: string;
    label: string;
    questions?: { ru: string; lang: string }[];
    chipClass?: string;
    tooltip?: string;
  }[] = [
    ...CASES.map((c) => ({
      id: "theory" as ViewId,
      caseId: c.id,
      tag: caseIndexTag(c),
      label: caseIndexName(c),
      questions: caseIndexQuestions(c, lang),
      chipClass: caseChipClass(c),
      tooltip: caseIndexTooltip(c, lang),
    })),
    { id: "aspects", label: t("navAspects", lang) },
    { id: "conjugation", label: lang === "es" ? "Conjugación" : "Conjugation" },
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
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      {/* Header */}
      <header className="sticky top-0 z-40 glass-strong border-b border-white/[0.06]">
        <div className="flex h-16 items-center justify-between px-4 lg:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <Button
              id="nav-menu-button"
              variant="outline"
              size="icon"
              onClick={() => setNavOpen((o) => !o)}
              className="h-10 w-10 shrink-0 border-white/10 bg-white/[0.04] text-zinc-200 hover:bg-white/[0.08] lg:hidden"
              aria-expanded={navOpen}
              aria-controls="app-sidebar"
              aria-label={t("navMenu", lang)}
            >
              <Menu className="h-5 w-5" />
            </Button>
            <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl btn-amber font-serif text-xl font-bold">
              <span className="relative z-10">Ру</span>
              <div className="absolute inset-0 rounded-xl opacity-30 pointer-events-none" />
            </div>
            {/* En móvil solo queda el logotipo: el título no cabe junto a los controles. */}
            <div className="hidden min-w-0 sm:block">
              <h1 className="font-serif text-lg font-bold leading-tight text-gradient-light truncate" suppressHydrationWarning>
                {t("appTitle", lang)}
              </h1>
              <p className="text-[11px] tracking-label text-zinc-500 -mt-0.5 truncate" suppressHydrationWarning>
                {t("appSubtitle", lang)}
              </p>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <div className="hidden lg:flex items-center gap-2 mr-2" suppressHydrationWarning>
              <div className="chip glow-amber border-amber-500/20 bg-amber-500/[0.08] text-amber-300">
                <Flame className="h-3.5 w-3.5" />
                <span className="font-semibold">{hydrated ? stats.streak : 0}</span>
                <span className="opacity-70">{t("streak", lang)}</span>
              </div>
              <div className="chip">
                <Trophy className="h-3.5 w-3.5 text-amber-400" />
                <span className="font-semibold text-zinc-100">{hydrated ? stats.totalReviewed : 0}</span>
                <span className="opacity-70">{t("reviewed", lang)}</span>
              </div>
            </div>
            {/* Subtitles/translations toggle */}
            <Button
              variant={showTranslations ? "default" : "outline"}
              size="sm"
              onClick={toggleTranslations}
              className={cn("gap-1.5", showTranslations && "btn-amber border-transparent hover:btn-amber")}
              aria-label={t("toggleTranslations", lang)}
              suppressHydrationWarning
            >
              {showTranslations ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
              <span className="font-semibold text-xs hidden lg:inline">
                {showTranslations ? t("translationsOn", lang) : t("translationsOff", lang)}
              </span>
            </Button>
            {/* Voice selector (TTS) */}
            <VoiceSelector />
            {/* Language toggle */}
            <Button
              variant="outline"
              size="sm"
              onClick={toggle}
              className="gap-1.5 bg-white/[0.04] border-white/10 text-zinc-200 hover:bg-white/[0.08] hover:text-amber-300 hover:border-amber-500/30"
              aria-label="Switch language"
              suppressHydrationWarning
            >
              <Languages className="h-4 w-4" />
              <span className="font-semibold text-xs">{lang === "es" ? "ES" : "EN"}</span>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setTheme(themeIsDark ? "light" : "dark")}
              aria-label={t("switchTheme", lang)}
              className="text-zinc-400 hover:text-amber-300 hover:bg-white/[0.06]"
              suppressHydrationWarning
            >
              <Sun className={cn("h-4 w-4", themeIsDark ? "hidden" : "block")} />
              <Moon className={cn("h-4 w-4", themeIsDark ? "block" : "hidden")} />
            </Button>
          </div>
        </div>
      </header>

      <div className="flex flex-1 flex-col lg:flex-row">
        {/* Fondo del cajón de navegación (solo móvil, solo abierto) */}
        {navOpen && (
          <div
            className="fixed inset-0 z-40 bg-black/60 lg:hidden"
            onClick={() => setNavOpen(false)}
            aria-hidden="true"
          />
        )}
        {/* Sidebar: columna fija desde `lg`; cajón a la izquierda por debajo */}
        <aside
          id="app-sidebar"
          ref={navRef}
          role={navOpen ? "dialog" : undefined}
          aria-modal={navOpen ? true : undefined}
          aria-label={navOpen ? t("navMenu", lang) : undefined}
          tabIndex={navOpen ? -1 : undefined}
          // Abierto, el cajón tapa contenido: `.glass` es semitransparente y dejaría
          // ver la vista detrás entre los botones, así que pasa a fondo sólido.
          style={navOpen ? { background: "var(--background)" } : undefined}
          className={cn(
            "border-white/[0.06] glass",
            "lg:w-72 lg:shrink-0 lg:border-b-0 lg:border-r",
            navOpen
              ? "fixed inset-y-0 left-0 z-50 w-[85vw] max-w-sm overflow-y-auto border-r shadow-2xl lg:static lg:z-auto lg:block lg:w-72 lg:max-w-none lg:overflow-visible lg:border-r lg:shadow-none"
              : "hidden lg:block",
          )}
        >
          <div className="flex items-center justify-between border-b border-white/[0.06] px-3 py-1.5 lg:hidden">
            <span className="px-1 text-sm font-medium text-zinc-200">{t("navMenu", lang)}</span>
            <Button
              variant="ghost"
              size="icon"
              className="h-10 w-10 text-zinc-400 hover:text-amber-300 hover:bg-white/[0.06]"
              aria-label={t("navClose", lang)}
              onClick={() => setNavOpen(false)}
            >
              <X className="h-5 w-5" />
            </Button>
          </div>
          <nav className="lg:sticky lg:top-16 lg:max-h-[calc(100vh-4rem)] lg:overflow-y-auto p-3 space-y-1">
            {(() => {
              // Compute progress percentages for each main category
              // 2. Learning Path (memory game): % of stages completed (done=true) out of 15
              const totalStages = LEARNING_STAGES.length;
              const completedStages = hydrated
                ? Object.values(memoryGameProgress).filter((p) => p.done).length
                : 0;
              const learningPathPct = totalStages > 0 ? Math.round((completedStages / totalStages) * 100) : 0;

              // 3. Flashcards: % of cards reviewed at least once (reps > 0) out of total FLASHCARDS
              const totalCards = FLASHCARDS.length;
              const reviewedCards = hydrated
                ? Object.values(cards).filter((c) => c.reps > 0).length
                : 0;
              const flashcardsPct = totalCards > 0 ? Math.round((reviewedCards / totalCards) * 100) : 0;

              // 4. Spelling: % of unique vocab words practiced out of 135
              const totalVocab = VOCAB.length;
              const practicedWords = hydrated ? spellingStats.practicedWordIds.length : 0;
              const spellingPct = totalVocab > 0 ? Math.round((practicedWords / totalVocab) * 100) : 0;

              return (
                <>
                  <NavButton
                    active={view === "doroga"}
                    onClick={() => goTo("doroga")}
                    icon={Route}
                    label="Дорога в Россию"
                  />

                  <Accordion type="multiple" defaultValue={["theory-acc", "grammar-acc", "trki-acc"]}>
                    <AccordionItem value="theory-acc" className="border-0">
                      <AccordionTrigger className="rounded-md px-3 py-2 text-sm font-medium hover:bg-white/[0.05] hover:no-underline data-[state=open]:bg-white/[0.05] text-zinc-300 hover:text-amber-300">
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
                                title={tItem.tooltip}
                                className={cn(
                                  "w-full flex items-start gap-2 text-left rounded-md px-3 py-1.5 text-sm transition-all border",
                                  active
                                    ? "bg-amber-500/[0.1] text-amber-300 font-medium border-amber-500/20"
                                    : "text-zinc-500 hover:bg-white/[0.04] hover:text-zinc-200 border-transparent"
                                )}
                              >
                                {tItem.tag && (
                                  <span className="shrink-0 font-mono text-[10px] text-zinc-500 leading-5">
                                    {tItem.tag}
                                  </span>
                                )}
                                <div className="min-w-0 flex-1">
                                  <span className="block leading-tight">{tItem.label}</span>
                                  {tItem.questions && (
                                    <span className="mt-1 flex flex-wrap gap-1">
                                      {tItem.questions.map((q) => (
                                        <span
                                          key={q.ru}
                                          title={q.lang}
                                          className={cn(
                                            "rounded-full border px-1.5 py-0.5 text-[10px] leading-tight",
                                            tItem.chipClass
                                          )}
                                        >
                                          {q.ru}
                                        </span>
                                      ))}
                                    </span>
                                  )}
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="grammar-acc" className="border-0">
                      <AccordionTrigger className="rounded-md px-3 py-2 text-sm font-medium hover:bg-white/[0.05] hover:no-underline data-[state=open]:bg-white/[0.05] text-zinc-300 hover:text-amber-300">
                        <span className="flex items-center gap-2">
                          <BookText className="h-4 w-4" /> {t("navGrammar", lang)}
                        </span>
                      </AccordionTrigger>
                      <AccordionContent className="pb-1 pl-1">
                        <Accordion type="multiple" defaultValue={["grammar-book-2"]}>
                          {([1, 2, 3] as const).map((b) => (
                            <AccordionItem key={b} value={`grammar-book-${b}`} className="border-0">
                              <AccordionTrigger
                                className={cn(
                                  "rounded-md px-3 py-2 text-sm font-medium hover:bg-white/[0.05] hover:no-underline data-[state=open]:bg-white/[0.05]",
                                  dorogaBookClass(b)
                                )}
                              >
                                <span className="flex items-center gap-2">
                                  <BookOpen className="h-4 w-4" /> {`Дорога в Россию ${b}`}
                                </span>
                              </AccordionTrigger>
                              <AccordionContent className="pb-1">
                                <div className="space-y-0.5 pl-1">
                                  {GRAMMAR_MODULES[b].map((m) => {
                                    const active =
                                      view === "grammar" && grammarBook === b && grammarLesson === m.lesson;
                                    const entry = dorogaIndexEntry(m);
                                    return (
                                      <button
                                        key={m.id}
                                        onClick={() => goToGrammarLesson(b, m.lesson)}
                                        title={`${dorogaIndexTooltip(m, lang)} · ${lang === "es" ? m.urokTitleEs : m.urokTitleRu}`}
                                        className={cn(
                                          "w-full flex items-start gap-2 text-left rounded-md px-3 py-1.5 text-sm transition-all border",
                                          active
                                            ? "bg-amber-500/[0.1] text-amber-300 font-medium border-amber-500/20"
                                            : "text-zinc-500 hover:bg-white/[0.04] hover:text-zinc-200 border-transparent"
                                        )}
                                      >
                                        <span className="shrink-0 font-mono text-[10px] text-zinc-500 leading-5">
                                          {lang === "es" ? `Урок ${m.lesson}` : `L${m.lesson}`}
                                        </span>
                                        <div className="min-w-0 flex-1">
                                          <span className="block leading-tight">
                                            {lang === "es" ? entry.name.es : entry.name.en}
                                          </span>
                                          {entry.chips.length > 0 && (
                                            <span className="mt-1 flex flex-wrap gap-1">
                                              {entry.chips.map((chip) => (
                                                <span
                                                  key={chip}
                                                  className={cn(
                                                    "rounded-full border px-1.5 py-0.5 text-[10px] leading-tight",
                                                    dorogaChipClass(b)
                                                  )}
                                                >
                                                  {chip}
                                                </span>
                                              ))}
                                            </span>
                                          )}
                                        </div>
                                      </button>
                                    );
                                  })}
                                </div>
                              </AccordionContent>
                            </AccordionItem>
                          ))}
                        </Accordion>
                      </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="trki-acc" className="border-0">
                      <AccordionTrigger className="rounded-md px-3 py-2 text-sm font-medium hover:bg-white/[0.05] hover:no-underline data-[state=open]:bg-white/[0.05] text-zinc-300 hover:text-amber-300">
                        <span className="flex items-center gap-2">
                          <Trophy className="h-4 w-4" /> {t("navGrammarExam", lang)}
                        </span>
                      </AccordionTrigger>
                      <AccordionContent className="pb-1">
                        <div className="space-y-0.5 pl-1">
                          {TRKI_LEVELS.map((info) => (
                            <button
                              key={info.level}
                              onClick={() => goToTrki(info.level)}
                              title={trkiIndexTooltip(info, lang)}
                              className={cn(
                                "w-full flex items-start gap-2 rounded-md px-3 py-1.5 text-left text-sm transition-all border",
                                view === "grammar-exam" && trkiLevel === info.level
                                  ? "bg-amber-500/[0.1] text-amber-300 font-medium border-amber-500/20"
                                  : "text-zinc-500 hover:bg-white/[0.04] hover:text-zinc-200 border-transparent"
                              )}
                            >
                              <span className="shrink-0 font-mono text-[10px] text-zinc-500 leading-5">
                                {info.level}
                              </span>
                              <span className="min-w-0 flex-1 leading-tight">
                                {trkiIndexName(info, lang)}
                              </span>
                            </button>
                          ))}
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>

                  {/* Categorías nuevas: mismo nivel visual que Teoría / Gramática / ТРКИ. */}
                  <div className="pt-2 space-y-0.5">
                    {NEW_CATEGORIES.map((item) => (
                      <button
                        key={item.id}
                        onClick={() => goTo(item.id)}
                        className={cn(
                          "w-full flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-left transition-all border",
                          view === item.id && (item.id === "dictado" || item.id === "escucha" || item.id === "lectura")
                            ? "bg-sky-500/[0.1] text-sky-300 border-sky-500/20"
                            : view === item.id
                              ? "bg-amber-500/[0.1] text-amber-300 border-amber-500/20"
                              : "text-zinc-400 hover:bg-white/[0.05] hover:text-zinc-200 border-transparent"
                        )}
                      >
                        <item.icon className="h-4 w-4" />
                        <span className="flex-1">{t(item.labelKey, lang)}</span>
                        {item.id === "flashcard" ? (
                          <span className="rounded-full border border-white/[0.08] bg-white/[0.04] px-1.5 py-0.5 text-[9px] font-normal text-zinc-500">
                            {lang === "es" ? "borrador" : "draft"}
                          </span>
                        ) : null}
                      </button>
                    ))}
                  </div>

                  <div className="pt-2 space-y-0.5">
                    <NavButton
                      active={view === "flashcards"}
                      onClick={() => goTo("flashcards")}
                      icon={Layers}
                      label={t("navFlashcards", lang)}
                      badge={t("recommended", lang)}
                      progress={flashcardsPct}
                    />

                    <div className="pt-2 text-[10px] uppercase tracking-label text-zinc-500 px-3">
                      {t("navGames", lang)}
                    </div>
                    <NavButton
                      active={view === "learning-path" || view === "memory-game"}
                      onClick={() => goTo("learning-path")}
                      icon={GraduationCap}
                      label={t("navLearningPath", lang)}
                      badge={"450"}
                      progress={learningPathPct}
                    />
                    {GAME_ITEMS.map((g) => {
                      const record = hydrated ? gameRecords[g.id.replace("game-", "")] : undefined;
                      // Map game ID → total item count for that game's content
                      const GAME_TOTALS: Record<string, number> = {
                        "game-spelling": VOCAB.length,           // 135
                        "game-vocab": VOCAB.length,               // 135 (uses vocab words)
                        "game-conjug": CONJUGATIONS.length,       // 30
                        "game-fill": FILL_BLANKS.length,          // 49
                        "game-order": ORDERING_SENTENCES.length,  // 45
                        "game-case": SENTENCES.length,            // 90
                        "game-question": SENTENCES.length,        // 90
                        "game-aspect": ASPECT_PAIRS.length,       // 160
                        "game-match": 15,                         // PER_ROUND * ROUNDS
                        "game-question-form": 30,                 // question formation count
                        "game-listening": LISTENING_TASKS.length,          // 12
                        "game-reading-comp": READING_COMP_TEXTS.reduce((n, t) => n + t.questions.length, 0), // 18
                        "game-narrate": NARRATE_TASKS.length,              // 8
                        "game-write": WRITE_TASKS.length,                  // 10
                        "game-describe": DESCRIBE_TASKS.reduce((n, t) => n + t.steps.length, 0), // 18
                        "game-dialogue": DIALOGUE_TASKS.length,            // 12
                        "game-picture": PICTURE_TASKS.length,              // 10
                        "game-motion": MOTION_TASKS.length,                // 12 (Libro 2 A2)
                        "game-aspect-context": ASPECT_TASKS.length,        // 12 (Libro 2 A2)
                        "game-reflexive": REFLEXIVE_TASKS.length,          // 12 (Libro 2 A2)
                      };
                      const gameId = g.id.replace("game-", "");
                      const totalItems = GAME_TOTALS[g.id] ?? 10;

                      // Coverage % = unique items practiced / total items
                      // For spelling: use spellingStats (dedicated tracker)
                      // For all others: use gameStats (generic tracker)
                      const stats = hydrated
                        ? (g.id === "game-spelling"
                          ? { practicedItemIds: spellingStats.practicedWordIds }
                          : (gameStats[gameId] ?? { practicedItemIds: [] }))
                        : { practicedItemIds: [] };
                      const practicedCount = stats.practicedItemIds.length;
                      const coveragePct = totalItems > 0 ? Math.round((practicedCount / totalItems) * 100) : 0;
                      const pct = coveragePct;

                      return (
                        <button
                          key={g.id}
                          onClick={() => goTo(g.id)}
                          className={cn(
                            "w-full flex items-center gap-2 text-left rounded-md px-3 py-1.5 text-sm transition-all border",
                            view === g.id
                              ? "bg-amber-500/[0.1] text-amber-300 font-medium border-amber-500/20"
                              : "text-zinc-500 hover:bg-white/[0.04] hover:text-zinc-200 border-transparent"
                          )}
                        >
                          <g.icon className="h-3.5 w-3.5" />
                          <span className="flex-1">{t(g.labelKey, lang)}</span>
                          {pct > 0 && <ProgressCircle percentage={pct} size={20} />}
                        </button>
                      );
                    })}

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
                  </div>
                </>
              );
            })()}

            <div className="pt-3 mt-3 border-t border-white/[0.06]">
              <button
                onClick={handleExport}
                className="w-full flex items-center gap-2 rounded-md px-3 py-2 text-xs text-zinc-500 hover:bg-white/[0.05] hover:text-amber-300 transition-colors"
              >
                <Download className="h-3.5 w-3.5" /> {lang === "es" ? "Guardar progreso" : "Export progress"}
              </button>
              <label className="w-full flex items-center gap-2 rounded-md px-3 py-2 text-xs text-zinc-500 hover:bg-white/[0.05] hover:text-amber-300 cursor-pointer transition-colors">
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
                className="w-full flex items-center gap-2 rounded-md px-3 py-2 text-xs text-zinc-500 hover:bg-rose-500/10 hover:text-rose-400 transition-colors"
              >
                <RotateCcw className="h-3.5 w-3.5" /> {t("resetProgress", lang)}
              </button>
            </div>
            </nav>
        </aside>

        {/* Main */}
        <main className="flex-1 min-w-0 px-4 py-6 lg:px-8 lg:py-8 max-w-5xl mx-auto w-full animate-fade-in">
          {view === "home" && <HomeView onNavigate={goTo} />}
          {view === "doroga" && <DorogaPathView />}
          {view === "curriculum" && <CurriculumView onLaunchLesson={goToLesson} />}
          {view === "lesson" && (
            <LessonView
              lessonId={selectedLessonId}
              onExit={() => goTo("curriculum")}
              onNavigate={navigateFromLesson}
              onNextLesson={goToLesson}
            />
          )}
          {view === "theory" && (
            <div className="space-y-3">
              {grammarReturn && (
                <button
                  onClick={backToGrammar}
                  className="inline-flex items-center gap-1.5 rounded-md border border-amber-500/30 bg-amber-500/[0.08] px-3 py-1.5 text-sm font-medium text-amber-300 hover:bg-amber-500/15 transition-colors"
                >
                  {lang === "es"
                    ? `← Volver a Урок 7${grammarReturn.cardTitle ? " · " + grammarReturn.cardTitle : ""}`
                    : `← Back to Lesson 7${grammarReturn.cardTitle ? " · " + grammarReturn.cardTitle : ""}`}
                </button>
              )}
              <TheoryView
                key={`${selectedCaseId}-${theoryTab ?? "default"}`}
                caseId={selectedCaseId}
                onSelectCase={(c) => goTo("theory", c)}
                initialTab={theoryTab}
                scrollAnchor={theoryAnchor}
              />
            </div>
          )}
          {view === "aspects" && (
            <div className="space-y-3">
              {grammarReturn && (
                <button
                  onClick={backToGrammar}
                  className="inline-flex items-center gap-1.5 rounded-md border border-amber-500/30 bg-amber-500/[0.08] px-3 py-1.5 text-sm font-medium text-amber-300 hover:bg-amber-500/15 transition-colors"
                >
                  {lang === "es"
                    ? `← Volver a Урок 7${grammarReturn.cardTitle ? " · " + grammarReturn.cardTitle : ""}`
                    : `← Back to Lesson 7${grammarReturn.cardTitle ? " · " + grammarReturn.cardTitle : ""}`}
                </button>
              )}
              <AspectsView />
            </div>
          )}
          {view === "conjugation" && (
            <div className="space-y-3">
              {grammarReturn && (
                <button
                  onClick={backToGrammar}
                  className="inline-flex items-center gap-1.5 rounded-md border border-amber-500/30 bg-amber-500/[0.08] px-3 py-1.5 text-sm font-medium text-amber-300 hover:bg-amber-500/15 transition-colors"
                >
                  {lang === "es"
                    ? `← Volver a Урок 7${grammarReturn.cardTitle ? " · " + grammarReturn.cardTitle : ""}`
                    : `← Back to Lesson 7${grammarReturn.cardTitle ? " · " + grammarReturn.cardTitle : ""}`}
                </button>
              )}
              <ConjugationView />
            </div>
          )}
          {view === "grammar" && (
            <GrammarView
              initialBook={grammarBook}
              initialLesson={grammarLesson}
              onSelectModule={goToGrammarLesson}
              onLaunchExam={() => goTo("grammar-exam")}
              onLinkTheory={linkTheory}
              returnAnchor={returnAnchor}
            />
          )}
          {view === "grammar-exam" && <TrkiExamRunner key={trkiLevel} initialLevel={trkiLevel} />}
          {view === "dictado" && <DictadoView lang={lang} />}
          {view === "escucha" && <EscuchaView lang={lang} />}
          {view === "lectura" && <LecturaView lang={lang} />}
          {view === "flashcard" && <FlashcardDraftView lang={lang} />}
          {view === "learning-path" && <LearningPathView onLaunchStage={goToStage} />}
          {view === "memory-game" && <MemoryGame stageId={selectedStageId} onExit={() => goTo("learning-path")} />}
          {view === "flashcards" && <FlashcardsView />}
          {view === "reading" && <ReadingView />}
          {view === "game-vocab" && <VocabGame />}
          {view === "game-conjug" && <ConjugGame />}
          {view === "game-fill" && <FillBlankGame />}
          {view === "game-order" && <OrderGame />}
          {view === "game-case" && <CaseGame />}
          {view === "game-question" && <QuestionGame />}
          {view === "game-question-form" && <QuestionFormGame />}
          {view === "game-match" && <MatchGame />}
          {view === "game-aspect" && <AspectGame />}
          {view === "game-spelling" && <SpellingGame />}
          {view === "game-listening" && <ListeningGame />}
          {view === "game-reading-comp" && <ReadingCompGame />}
          {view === "game-narrate" && <NarrateGame />}
          {view === "game-write" && <WriteGame />}
          {view === "game-describe" && <DescribeGame />}
          {view === "game-dialogue" && <DialogueGame />}
          {view === "game-picture" && <PictureGame />}
          {view === "game-motion" && (
            <GrammarChoiceGame gameId="motion"
              titleEs="Verbos de movimiento" titleEn="Motion verbs"
              descEs="идти/ехать vs ходить/ездить — unidireccional vs multidireccional (Libro 2)"
              descEn="Unidirectional vs multidirectional (Book 2)"
              icon={Footprints} data={MOTION_TASKS} />
          )}
          {view === "game-aspect-context" && (
            <GrammarChoiceGame gameId="aspect-context"
              titleEs="Aspecto НСВ/СВ en contexto" titleEn="Aspect in context"
              descEs="Elige el aspecto correcto según la situación (Libro 2)"
              descEn="Pick the right aspect for the situation (Book 2)"
              icon={Repeat} data={ASPECT_TASKS} />
          )}
          {view === "game-reflexive" && (
            <GrammarChoiceGame gameId="reflexive"
              titleEs="Verbos reflexivos (-ся/-сь)" titleEn="Reflexive verbs"
              descEs="Conjuga los verbos en -ся (Libro 2)"
              descEn="Conjugate -ся verbs (Book 2)"
              icon={RefreshCw} data={REFLEXIVE_TASKS} />
          )}
          {view === "chapter-practice" && <ChapterPracticeView />}
          {view === "mistakes" && <MistakesView />}
          {view === "exercises" && <ExercisesView />}
        </main>
      </div>

      {/* Footer */}
      <footer className="mt-auto border-t border-white/[0.06] glass">
        <div className="px-4 lg:px-6 py-4 text-center text-xs text-zinc-500" suppressHydrationWarning>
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
  progress,
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ElementType;
  label: string;
  badge?: string;
  progress?: number;  // 0-100, shows a ProgressCircle if provided and > 0
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "relative w-full flex items-center gap-2.5 rounded-md px-3 py-2 text-sm font-medium transition-all",
        active
          ? "bg-amber-500/[0.1] text-amber-300 glow-amber"
          : "text-zinc-400 hover:bg-white/[0.04] hover:text-zinc-100"
      )}
    >
      {active && <span className="nav-active-bar" />}
      <Icon className={cn("h-4 w-4 transition-colors", active && "text-amber-400")} />
      <span className="flex-1 text-left">{label}</span>
      {progress !== undefined && progress > 0 && (
        <ProgressCircle percentage={progress} size={20} />
      )}
      {badge && (
        <Badge variant="secondary" className={cn("text-[10px] px-1.5 py-0 border", active ? "bg-amber-500/20 text-amber-300 border-amber-500/30" : "bg-white/[0.06] text-zinc-400 border-white/10")}>
          {badge}
        </Badge>
      )}
    </button>
  );
}
