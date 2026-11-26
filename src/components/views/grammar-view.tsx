"use client";

import { useMemo, useState } from "react";
import {
  Sparkles,
  ArrowRight,
  BookText,
  Trophy,
  Users,
  ChevronLeft,
  ListTree,
  Quote,
  Type,
  AlertCircle,
  GraduationCap,
  PlayCircle,
  type LucideIcon,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { GRAMMAR_SECTIONS } from "@/lib/russian-data";
import { useLang } from "@/lib/i18n";
import { pickGrammar } from "@/lib/i18n-data";
import { PlayButton } from "@/components/shared/play-button";
import { cn } from "@/lib/utils";
import { DorogaModuleView } from "@/components/grammar/grammar-module";
import { DOROGA1_MODULES, type LinkTheory } from "@/lib/doroga1-grammar";
import { DOROGA2_MODULES } from "@/lib/doroga2-grammar";
import { DOROGA3_MODULES } from "@/lib/doroga3-grammar";

// Map of icon name -> component
const ICONS: Record<string, LucideIcon> = {
  Sparkles,
  ArrowRight,
  BookText,
  Trophy,
  Users,
  Type,
  AlertCircle,
  ListTree,
  Quote,
  GraduationCap,
};

// Per-section accent colors
const ACCENTS: Record<string, { ring: string; bg: string; text: string; bar: string }> = {
  "aspect-formation": {
    ring: "border-amber-500/30",
    bg: "bg-amber-500/[0.08]",
    text: "text-amber-300",
    bar: "from-amber-400 via-amber-500 to-rose-400",
  },
  "verbs-motion": {
    ring: "border-emerald-500/30",
    bg: "bg-emerald-500/[0.08]",
    text: "text-emerald-300",
    bar: "from-emerald-400 via-emerald-500 to-teal-400",
  },
  "complex-sentences": {
    ring: "border-rose-500/30",
    bg: "bg-rose-500/[0.08]",
    text: "text-rose-300",
    bar: "from-rose-400 via-rose-500 to-fuchsia-400",
  },
  "numbers-time": {
    ring: "border-violet-500/30",
    bg: "bg-violet-500/[0.08]",
    text: "text-violet-300",
    bar: "from-violet-400 via-violet-500 to-fuchsia-400",
  },
  "possessive-svoy": {
    ring: "border-teal-500/30",
    bg: "bg-teal-500/[0.08]",
    text: "text-teal-300",
    bar: "from-teal-400 via-teal-500 to-emerald-400",
  },
  // New Дорога в Россию 1 sections
  "verb-conjugation": {
    ring: "border-sky-500/30",
    bg: "bg-sky-500/[0.08]",
    text: "text-sky-300",
    bar: "from-sky-400 via-sky-500 to-cyan-400",
  },
  "verb-tenses": {
    ring: "border-indigo-500/30",
    bg: "bg-indigo-500/[0.08]",
    text: "text-indigo-300",
    bar: "from-indigo-400 via-indigo-500 to-violet-400",
  },
  "imperative-mood": {
    ring: "border-rose-500/30",
    bg: "bg-rose-500/[0.08]",
    text: "text-rose-300",
    bar: "from-rose-400 via-rose-500 to-orange-400",
  },
  "reflexive-verbs": {
    ring: "border-cyan-500/30",
    bg: "bg-cyan-500/[0.08]",
    text: "text-cyan-300",
    bar: "from-cyan-400 via-cyan-500 to-teal-400",
  },
  "short-adjectives": {
    ring: "border-amber-500/30",
    bg: "bg-amber-500/[0.08]",
    text: "text-amber-300",
    bar: "from-amber-400 via-orange-500 to-amber-400",
  },
  "pronoun-system": {
    ring: "border-fuchsia-500/30",
    bg: "bg-fuchsia-500/[0.08]",
    text: "text-fuchsia-300",
    bar: "from-fuchsia-400 via-pink-500 to-rose-400",
  },
  "numerals-system": {
    ring: "border-violet-500/30",
    bg: "bg-violet-500/[0.08]",
    text: "text-violet-300",
    bar: "from-violet-400 via-purple-500 to-fuchsia-400",
  },
  "basic-conjunctions": {
    ring: "border-emerald-500/30",
    bg: "bg-emerald-500/[0.08]",
    text: "text-emerald-300",
    bar: "from-emerald-400 via-green-500 to-lime-400",
  },
  "negation": {
    ring: "border-red-500/30",
    bg: "bg-red-500/[0.08]",
    text: "text-red-300",
    bar: "from-red-400 via-rose-500 to-red-400",
  },
  // New Дорога в Россию 2 sections
  "participles": {
    ring: "border-blue-500/30",
    bg: "bg-blue-500/[0.08]",
    text: "text-blue-300",
    bar: "from-blue-400 via-indigo-500 to-violet-400",
  },
  "gerunds": {
    ring: "border-pink-500/30",
    bg: "bg-pink-500/[0.08]",
    text: "text-pink-300",
    bar: "from-pink-400 via-rose-500 to-fuchsia-400",
  },
  "conditional-mood": {
    ring: "border-purple-500/30",
    bg: "bg-purple-500/[0.08]",
    text: "text-purple-300",
    bar: "from-purple-400 via-violet-500 to-indigo-400",
  },
  "word-formation": {
    ring: "border-lime-500/30",
    bg: "bg-lime-500/[0.08]",
    text: "text-lime-300",
    bar: "from-lime-400 via-green-500 to-emerald-400",
  },
  "compound-conjunctions": {
    ring: "border-teal-500/30",
    bg: "bg-teal-500/[0.08]",
    text: "text-teal-300",
    bar: "from-teal-400 via-cyan-500 to-sky-400",
  },
  "reported-speech": {
    ring: "border-orange-500/30",
    bg: "bg-orange-500/[0.08]",
    text: "text-orange-300",
    bar: "from-orange-400 via-amber-500 to-yellow-400",
  },
  "animate-inanimate-nouns": {
    ring: "border-sky-500/30",
    bg: "bg-sky-500/[0.08]",
    text: "text-sky-300",
    bar: "from-sky-400 via-blue-500 to-indigo-400",
  },
  "plural-formation": {
    ring: "border-indigo-500/30",
    bg: "bg-indigo-500/[0.08]",
    text: "text-indigo-300",
    bar: "from-indigo-400 via-violet-500 to-purple-400",
  },
  "demonstrative-pronouns": {
    ring: "border-rose-500/30",
    bg: "bg-rose-500/[0.08]",
    text: "text-rose-300",
    bar: "from-rose-400 via-pink-500 to-fuchsia-400",
  },
  "case-system-overview": {
    ring: "border-cyan-500/30",
    bg: "bg-cyan-500/[0.08]",
    text: "text-cyan-300",
    bar: "from-cyan-400 via-sky-500 to-blue-400",
  },
  "degrees-of-comparison": {
    ring: "border-yellow-500/30",
    bg: "bg-yellow-500/[0.08]",
    text: "text-yellow-300",
    bar: "from-yellow-300 via-yellow-400 to-amber-400",
  },
};

function accentFor(id: string) {
  return ACCENTS[id] ?? ACCENTS["aspect-formation"];
}

export function GrammarView({
  onLaunchExam,
  onLinkTheory,
  returnAnchor,
}: {
  onLaunchExam?: () => void;
  onLinkTheory?: (link: LinkTheory, origin: { anchorId: string; cardTitle: string }) => void;
  returnAnchor?: string;
} = {}) {
  const { lang } = useLang();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [mode, setMode] = useState<"pilot" | "legacy">("pilot");
  // Selector de libro: 1 = Дорога в Россию 1 (элементарный A1, 15 уроков);
  // 2 = Дорога в Россию 2 (базовый B1, 7 уроков). Por defecto el Libro 2
  // (trabajo activo); el usuario puede conmutar al Libro 1 en cualquier momento.
  const [book, setBook] = useState<1 | 2 | 3>(2);
  const modulesFor = (b: 1 | 2 | 3) =>
    b === 1 ? DOROGA1_MODULES : b === 2 ? DOROGA2_MODULES : DOROGA3_MODULES;
  const [lesson, setLesson] = useState<number>(modulesFor(2)[0].lesson);
  const MODULES = modulesFor(book);
  const activeModule = MODULES.find((m) => m.lesson === lesson) ?? MODULES[0];
  // Урок siguiente en orden dentro del libro activo. Null en el último урок.
  const nextModule = useMemo(
    () => {
      const idx = MODULES.findIndex((m) => m.lesson === lesson);
      return idx >= 0 && idx < MODULES.length - 1 ? MODULES[idx + 1] : null;
    },
    [lesson, book],
  );

  const selected = useMemo(
    () => GRAMMAR_SECTIONS.find((s) => s.id === selectedId) ?? null,
    [selectedId]
  );

  // ---- Piloto: nueva estructura por módulos (Дорога 1) ----
  if (mode === "pilot" && !selected) {
    return (
      <div className="space-y-4 animate-fade-in">
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <Badge variant="outline" className="border-amber-500/30 bg-amber-500/15 text-amber-300">
            {lang === "es"
              ? `Gramática · Дорога в Россию ${book} · ${book === 1 ? "Элементарный (A1)" : book === 2 ? "Базовый (B1)" : "Сертификационный (B2)"}`
              : `Grammar · Дорога в Россию ${book} · ${book === 1 ? "Elementary (A1)" : book === 2 ? "Basic (B1)" : "Certification (B2)"}`}
          </Badge>
          <div className="flex items-center gap-2 flex-wrap">
            {/* Selector de libro: Дорога 1 (A1) / Дорога 2 (B1) */}
            <div className="flex rounded-lg border border-white/[0.08] overflow-hidden">
              {([1, 2, 3] as const).map((b) => (
                <button
                  key={b}
                  onClick={() => {
                    setBook(b);
                    setLesson(modulesFor(b)[0].lesson);
                  }}
                  className={
                    book === b
                      ? "px-3 py-1 text-xs font-semibold bg-sky-500/20 text-sky-200 transition-colors"
                      : "px-3 py-1 text-xs font-medium text-zinc-400 hover:text-sky-300 hover:bg-white/[0.04] transition-colors"
                  }
                >
                  {`Дорога ${b}`}
                </button>
              ))}
            </div>
            {/* Selector de урок dentro del libro activo */}
            <div className="flex rounded-lg border border-white/[0.08] overflow-hidden">
              {MODULES.map((m) => (
                <button
                  key={m.id}
                  onClick={() => setLesson(m.lesson)}
                  className={
                    lesson === m.lesson
                      ? "px-3 py-1 text-xs font-medium bg-amber-500/20 text-amber-200 transition-colors"
                      : "px-3 py-1 text-xs font-medium text-zinc-400 hover:text-amber-300 hover:bg-white/[0.04] transition-colors"
                  }
                >
                  {lang === "es" ? `Урок ${m.lesson}` : `Lesson ${m.lesson}`}
                </button>
              ))}
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setMode("legacy")}
              className="gap-1.5 text-zinc-400 hover:text-amber-300 hover:bg-white/[0.04]"
            >
              {lang === "es" ? "Índice de temas (legacy)" : "Topic index (legacy)"}
            </Button>
          </div>
        </div>
        <DorogaModuleView
          module={activeModule}
          onLinkTheory={onLinkTheory}
          returnAnchor={returnAnchor}
          onNextLesson={
            nextModule
              ? () => {
                  setLesson(nextModule.lesson);
                  if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
                }
              : undefined
          }
        />
      </div>
    );
  }

  // Grid view — show all grammar topic cards
  if (!selected) {
    return (
      <div className="space-y-6 animate-fade-in">
        <button
          onClick={() => setMode("pilot")}
          className="text-xs text-amber-300 hover:text-amber-200 underline-offset-2 hover:underline"
        >
          {lang === "es" ? `← Volver al módulo Дорога ${book}` : `← Back to Дорога ${book} module`}
        </button>
        {/* Hero header */}
        <Card className="overflow-hidden glass-elevated border-white/[0.08] glow-soft">
          <div className="h-1.5 bg-gradient-to-r from-amber-400 via-rose-400 to-violet-400" />
          <CardHeader>
            <div className="flex items-start justify-between gap-4 flex-wrap">
              <div className="min-w-0 flex-1">
                <Badge
                  variant="outline"
                  className="border-amber-500/30 bg-amber-500/15 text-amber-300 mb-2 w-fit"
                >
                  {lang === "es" ? "Teoría · Gramática completa" : "Theory · Complete grammar"}
                </Badge>
                <CardTitle className="font-serif text-2xl md:text-3xl text-gradient-light">
                  {lang === "es"
                    ? "Gramática rusa · Дорога в Россию 1 y 2"
                    : "Russian grammar · Дорога в Россию 1 and 2"}
                </CardTitle>
                <CardDescription className="text-base">
                  {lang === "es"
                    ? "20 secciones de gramática rusa basadas en los libros «Дорога в Россию 1 (Элементарный уровень)» y «Дорога в Россию 2 (Базовый Уровень)»: casos, conjugación, tiempos, aspectos, verbos de movimiento, participios, gerundios, oraciones complejas y más. Estudia en orden: empieza por la sección 1/20 marcada con «Empieza aquí»."
                    : "20 Russian grammar sections based on «Дорога в Россию 1 (Elementary Level)» and «Дорога в Россию 2 (Basic Level)»: cases, conjugation, tenses, aspects, verbs of motion, participles, gerunds, complex sentences and more. Study in order: start with section 1/20 marked «Start here»."}
                </CardDescription>
              </div>
              {onLaunchExam && (
                <Button
                  onClick={onLaunchExam}
                  size="lg"
                  className="gap-2 btn-amber border-transparent hover:btn-amber shrink-0"
                >
                  <PlayCircle className="h-5 w-5" />
                  <span className="font-semibold">
                    {lang === "es" ? "Modo examen" : "Exam mode"}
                  </span>
                  <Badge variant="secondary" className="bg-white/20 text-white border-transparent ml-1">
                    {lang === "es" ? "TRKI / B1-B2" : "TRKI / B1-B2"}
                  </Badge>
                </Button>
              )}
            </div>
          </CardHeader>
          <CardContent>
            {/* Group sections by book, in study order */}
            {(() => {
              // Sort sections by studyOrder
              const sorted = [...GRAMMAR_SECTIONS].sort((a, b) => a.studyOrder - b.studyOrder);
              // Group by book
              const groups: { book: string; sections: typeof sorted }[] = [];
              for (const s of sorted) {
                let g = groups.find((x) => x.book === s.book);
                if (!g) {
                  g = { book: s.book, sections: [] };
                  groups.push(g);
                }
                g.sections.push(s);
              }
              return groups.map((group) => (
                <div key={group.book} className="mb-6 last:mb-0">
                  {/* Book header divider */}
                  <div className="flex items-center gap-3 mb-3 mt-2">
                    <div className={cn(
                      "h-px flex-1",
                      group.book === "Дорога в Россию 1" ? "bg-amber-500/30" : "bg-violet-500/30"
                    )} />
                    <Badge variant="outline" className={cn(
                      "text-[11px] font-serif",
                      group.book === "Дорога в Россию 1"
                        ? "border-amber-500/40 bg-amber-500/15 text-amber-300"
                        : "border-violet-500/40 bg-violet-500/15 text-violet-300"
                    )}>
                      {group.book}
                      <span className="opacity-60 ml-1">
                        {group.book === "Дорога в Россию 1"
                          ? (lang === "es" ? "· Elemental" : "· Elementary")
                          : (lang === "es" ? "· Básico" : "· Basic")}
                      </span>
                    </Badge>
                    <div className={cn(
                      "h-px flex-1",
                      group.book === "Дорога в Россию 1" ? "bg-amber-500/30" : "bg-violet-500/30"
                    )} />
                  </div>
                  {/* Section cards */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {group.sections.map((section) => {
                      const Icon = ICONS[section.icon] ?? Sparkles;
                      const accent = accentFor(section.id);
                      const loc = pickGrammar(section, lang);
                      const blocks = section.content.length;
                      const tables = section.content.filter((c) => c.table).length;
                      const examples = section.content.reduce(
                        (acc, c) => acc + (c.examples?.length ?? 0),
                        0
                      );
                      const isStart = section.studyOrder === 1;
                      return (
                        <button
                          key={section.id}
                          onClick={() => {
                            setSelectedId(section.id);
                            if (typeof window !== "undefined") {
                              window.scrollTo({ top: 0, behavior: "smooth" });
                            }
                          }}
                          className={cn(
                            "group relative text-left rounded-xl glass border p-5 transition-all lift-on-hover",
                            "hover:glow-soft hover:-translate-y-0.5",
                            accent.ring,
                            isStart && "ring-2 ring-amber-500/40"
                          )}
                        >
                          {/* Study order badge — top-right corner */}
                          <div className="absolute top-3 right-3 flex flex-col items-end gap-1">
                            <span className={cn(
                              "inline-flex items-center justify-center h-6 min-w-6 px-1.5 rounded-full text-[10px] font-bold border",
                              group.book === "Дорога в Россию 1"
                                ? "bg-amber-500/15 border-amber-500/30 text-amber-300"
                                : "bg-violet-500/15 border-violet-500/30 text-violet-300"
                            )}>
                              {section.studyOrder}/20
                            </span>
                            {isStart && (
                              <span className="inline-flex items-center gap-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 text-[9px] font-bold px-1.5 py-0.5 uppercase tracking-label">
                                <Sparkles className="h-2.5 w-2.5" />
                                {lang === "es" ? "Empieza aquí" : "Start here"}
                              </span>
                            )}
                          </div>
                          <div className="flex items-start gap-3 mb-3">
                            <div
                              className={cn(
                                "flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border",
                                accent.bg,
                                accent.ring,
                                accent.text
                              )}
                            >
                              <Icon className="h-5 w-5" />
                            </div>
                            <div className="min-w-0 flex-1 pr-12">
                              <h3 className="font-serif text-base font-semibold text-zinc-100 leading-tight">
                                {section.title}
                              </h3>
                              <p className={cn("text-xs mt-0.5 font-medium", accent.text)}>
                                {loc.title}
                              </p>
                            </div>
                          </div>
                          <p className="text-xs text-zinc-400 line-clamp-3 leading-relaxed mb-3">
                            {section.content[0]?.explanation ?? ""}
                          </p>
                          <div className="flex flex-wrap gap-1.5 text-[10px] text-zinc-500">
                            <span className="inline-flex items-center gap-1 rounded-full bg-white/[0.04] border border-white/[0.06] px-2 py-0.5">
                              <ListTree className="h-3 w-3" /> {blocks}{" "}
                              {lang === "es" ? "bloques" : "blocks"}
                            </span>
                            {tables > 0 && (
                              <span className="inline-flex items-center gap-1 rounded-full bg-white/[0.04] border border-white/[0.06] px-2 py-0.5">
                                <BookText className="h-3 w-3" /> {tables}{" "}
                                {lang === "es" ? "tablas" : "tables"}
                              </span>
                            )}
                            <span className="inline-flex items-center gap-1 rounded-full bg-white/[0.04] border border-white/[0.06] px-2 py-0.5">
                              <Quote className="h-3 w-3" /> {examples}{" "}
                              {lang === "es" ? "ejemplos" : "examples"}
                            </span>
                          </div>
                          <div
                            className={cn(
                              "mt-3 inline-flex items-center gap-1 text-xs font-medium opacity-70 group-hover:opacity-100 transition-opacity",
                              accent.text
                            )}
                          >
                            {lang === "es" ? "Estudiar tema" : "Study topic"}
                            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ));
            })()}
          </CardContent>
        </Card>
      </div>
    );
  }

  // Detail view — show selected section with all its content blocks
  const accent = accentFor(selected.id);
  const Icon = ICONS[selected.icon] ?? Sparkles;
  const loc = pickGrammar(selected, lang);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Section header */}
      <Card className="overflow-hidden glass-elevated border-white/[0.08] glow-soft">
        <div className={cn("h-1.5 bg-gradient-to-r", accent.bar)} />
        <CardHeader>
          <div className="flex items-start gap-3">
            <div
              className={cn(
                "flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border",
                accent.bg,
                accent.ring,
                accent.text
              )}
            >
              <Icon className="h-6 w-6" />
            </div>
            <div className="min-w-0 flex-1">
              <Badge
                variant="outline"
                className={cn("mb-2 border", accent.ring, accent.text, accent.bg)}
              >
                {lang === "es" ? "Gramática avanzada" : "Advanced grammar"}
              </Badge>
              <CardTitle className="font-serif text-2xl md:text-3xl text-gradient-light">
                {selected.title}
              </CardTitle>
              <CardDescription className="text-base mt-1.5">
                <span className={cn("font-medium", accent.text)}>{loc.title}</span>
              </CardDescription>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setSelectedId(null);
                if (typeof window !== "undefined") {
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }
              }}
              className="gap-1.5 bg-white/[0.04] border-white/10 text-zinc-200 hover:bg-white/[0.08] hover:text-amber-300 hover:border-amber-500/30"
            >
              <ChevronLeft className="h-4 w-4" />
              <span className="font-semibold text-xs">
                {lang === "es" ? "Volver" : "Back"}
              </span>
            </Button>
          </div>
        </CardHeader>

        <CardContent className="space-y-5">
          {loc.content.map((block, idx) => (
            <div
              key={idx}
              className={cn(
                "rounded-xl glass border p-5 lift-on-hover",
                accent.ring
              )}
            >
              <div className="flex items-start gap-3 mb-3">
                <div
                  className={cn(
                    "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-sm font-bold border",
                    accent.bg,
                    accent.ring,
                    accent.text
                  )}
                >
                  {idx + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium text-zinc-100 mb-1.5">
                    {block.subtitle}
                  </h4>
                  <p className="text-sm text-zinc-400 leading-relaxed">
                    {block.explanation}
                  </p>
                </div>
              </div>

              {/* Examples */}
              {block.examples.length > 0 && (
                <div className="mt-3 space-y-2">
                  <div className="text-[10px] tracking-label text-zinc-500 mb-1 flex items-center gap-1 uppercase">
                    <Quote className="h-3 w-3" />
                    {lang === "es" ? "Ejemplos" : "Examples"}
                  </div>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {block.examples.map((ex, i) => (
                      <div
                        key={i}
                        className="rounded-lg glass-strong border-l-2 border-amber-500/50 p-3 flex items-start gap-2"
                      >
                        <PlayButton
                          text={ex.ru}
                          size="sm"
                          variant="icon"
                          className="mt-0.5"
                          labelEs="Escuchar ejemplo"
                          labelEn="Listen to example"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="font-serif text-base text-zinc-50 leading-snug">
                            {ex.ru}
                          </div>
                          <div className="text-sm text-zinc-400 italic mt-1">
                            {ex.lang}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Table */}
              {block.table && block.table.rows.length > 0 && (
                <div className="mt-4">
                  <div className="text-[10px] tracking-label text-zinc-500 mb-2 flex items-center gap-1 uppercase">
                    <BookText className="h-3 w-3" />
                    {lang === "es" ? "Tabla" : "Table"}
                  </div>
                  <div
                    className={cn(
                      "rounded-lg glass border overflow-hidden",
                      accent.ring
                    )}
                  >
                    <div className="overflow-x-auto max-h-96 overflow-y-auto">
                      <Table>
                        <TableHeader className="sticky top-0 z-10">
                          <TableRow className="border-white/[0.08] hover:bg-transparent bg-white/[0.04]">
                            {block.table.headers.map((h, hi) => (
                              <TableHead
                                key={hi}
                                className={cn(
                                  "font-semibold whitespace-nowrap",
                                  accent.text
                                )}
                              >
                                {h}
                              </TableHead>
                            ))}
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {block.table.rows.map((row, ri) => (
                            <TableRow
                              key={ri}
                              className="border-white/[0.06] hover:bg-amber-500/[0.04]"
                            >
                              {row.map((cell, ci) => (
                                <TableCell
                                  key={ci}
                                  className={cn(
                                    "text-sm align-top",
                                    ci === 0
                                      ? cn("font-medium", accent.text)
                                      : "text-zinc-200",
                                    // Russian text in tables uses serif font
                                    /[а-яА-ЯёЁ]/.test(cell) && "font-serif"
                                  )}
                                >
                                  {cell}
                                </TableCell>
                              ))}
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}

          {/* Back to overview link at the bottom */}
          <div className="flex justify-center pt-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setSelectedId(null);
                if (typeof window !== "undefined") {
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }
              }}
              className="gap-1.5 bg-white/[0.04] border-white/10 text-zinc-200 hover:bg-white/[0.08] hover:text-amber-300 hover:border-amber-500/30"
            >
              <ChevronLeft className="h-4 w-4" />
              <span className="font-semibold text-xs">
                {lang === "es"
                  ? "Volver a la lista de temas"
                  : "Back to topic list"}
              </span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
