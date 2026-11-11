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
import { cn } from "@/lib/utils";

// Map of icon name -> component
const ICONS: Record<string, LucideIcon> = {
  Sparkles,
  ArrowRight,
  BookText,
  Trophy,
  Users,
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
};

function accentFor(id: string) {
  return ACCENTS[id] ?? ACCENTS["aspect-formation"];
}

export function GrammarView() {
  const { lang } = useLang();
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const selected = useMemo(
    () => GRAMMAR_SECTIONS.find((s) => s.id === selectedId) ?? null,
    [selectedId]
  );

  // Grid view — show all grammar topic cards
  if (!selected) {
    return (
      <div className="space-y-6 animate-fade-in">
        {/* Hero header */}
        <Card className="overflow-hidden glass-elevated border-white/[0.08] glow-soft">
          <div className="h-1.5 bg-gradient-to-r from-amber-400 via-rose-400 to-violet-400" />
          <CardHeader>
            <Badge
              variant="outline"
              className="border-amber-500/30 bg-amber-500/15 text-amber-300 mb-2 w-fit"
            >
              {lang === "es" ? "Teoría · Gramática avanzada" : "Theory · Advanced grammar"}
            </Badge>
            <CardTitle className="font-serif text-2xl md:text-3xl text-gradient-light">
              {lang === "es"
                ? "Gramática rusa · Дорога в Россию 2"
                : "Russian grammar · Дорога в Россию 2"}
            </CardTitle>
            <CardDescription className="text-base">
              {lang === "es"
                ? "Secciones de gramática rusa basadas en el libro «Дорога в Россию 2 (Базовый Уровень)»: aspectos verbales, verbos de movimiento, oraciones complejas, números/tiempo y el pronombre «свой»."
                : "Russian grammar sections based on the book «Дорога в Россию 2 (Базовый Уровень)»: verb aspects, verbs of motion, complex sentences, numbers/time and the pronoun «свой»."}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {GRAMMAR_SECTIONS.map((section) => {
                const Icon = ICONS[section.icon] ?? Sparkles;
                const accent = accentFor(section.id);
                const loc = pickGrammar(section, lang);
                const blocks = section.content.length;
                const tables = section.content.filter((c) => c.table).length;
                const examples = section.content.reduce(
                  (acc, c) => acc + (c.examples?.length ?? 0),
                  0
                );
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
                      accent.ring
                    )}
                  >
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
                      <div className="min-w-0 flex-1">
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
                        className="rounded-lg glass-strong border-l-2 border-amber-500/50 p-3"
                      >
                        <div className="font-serif text-base text-zinc-50 leading-snug">
                          {ex.ru}
                        </div>
                        <div className="text-sm text-zinc-400 italic mt-1">
                          {ex.lang}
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
