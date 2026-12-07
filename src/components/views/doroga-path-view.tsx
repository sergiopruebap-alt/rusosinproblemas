"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, Lock, BookOpen, Route } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { useLang } from "@/lib/i18n";
import { DOROGA_CHAPTERS, type BookChapter } from "@/lib/book-chapters";
import { ChapterRunner, useProgress } from "@/components/views/chapter-practice-view";

// ============================================================
//  RUTA UNIFICADA «Дорога в Россию»
//  Libro 1 (элементарный, A1) → Libro 2 (базовый, A2), secuencial.
//  Cada Урок se desarrolla en etapas complementarias vía ChapterRunner.
//  Progreso namespacedado por `${book}-${lesson}` (migración v1 → v2).
// ============================================================
export function DorogaPathView() {
  const { lang } = useLang();
  const { done, markDone } = useProgress();
  const [active, setActive] = useState<BookChapter | null>(null);
  const es = lang === "es";

  if (active) {
    return (
      <ChapterRunner
        chapter={active}
        onExit={() => setActive(null)}
        onComplete={() => { markDone(active.book, active.lesson); setActive(null); }}
        lang={lang}
      />
    );
  }

  // Agrupar capítulos por libro, manteniendo el orden de la ruta.
  const byBook: Record<number, BookChapter[]> = {};
  for (const ch of DOROGA_CHAPTERS) (byBook[ch.book] ??= []).push(ch);
  const books = Object.keys(byBook).map(Number).sort((a, b) => a - b);

  const totalDone = DOROGA_CHAPTERS.filter((ch) => done.has(`${ch.book}-${ch.lesson}`)).length;
  const pct = DOROGA_CHAPTERS.length ? Math.round((totalDone / DOROGA_CHAPTERS.length) * 100) : 0;

  const bookMeta: Record<number, { label: string; sub: string }> = {
    1: { label: "Книга 1", sub: es ? "элементарный уровень (A1)" : "elementary level (A1)" },
    2: { label: "Книга 2", sub: es ? "базовый уровень (A2)" : "basic level (A2)" },
    3: { label: "Книга 3", sub: es ? "первый сертификационный (B1)" : "intermediate (B1)" },
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-6 space-y-5">
      <div>
        <div className="flex items-center gap-2">
          <Route className="w-6 h-6 text-amber-300" />
          <h2 className="text-2xl font-bold tracking-tight text-zinc-100">
            {es ? "Дорога в Россию — ruta de aprendizaje" : "Дорога в Россию — learning route"}
          </h2>
        </div>
        <p className="text-sm text-zinc-400 mt-1 font-serif">
          {es
            ? "Ruta secuencial libro a libro: Libro 1 (A1) → Libro 2 (A2). Cada Урок desarrolla sus ejercicios en etapas complementarias: escucha → lee → reconoce → gramática → produce. Avanzas en orden, como en el manual."
            : "Sequential route book by book: Book 1 (A1) → Book 2 (A2). Each lesson unfolds its exercises in complementary stages: listen → read → recognize → grammar → produce. You advance in order, as in the textbook."}
        </p>
      </div>

      <div>
        <div className="flex justify-between text-[11px] text-zinc-500 mb-1">
          <span>{es ? "Progreso de la ruta" : "Route progress"}</span>
          <span>{totalDone}/{DOROGA_CHAPTERS.length} · {pct}%</span>
        </div>
        <Progress value={pct} className="h-1.5 bg-white/[0.06]" />
      </div>

      {books.map((bk) => {
        const chapters = byBook[bk];
        const meta = bookMeta[bk] ?? { label: `Книга ${bk}`, sub: "" };
        return (
          <div key={bk} className="space-y-3">
            <div className="flex items-center gap-2 pt-2">
              <BookOpen className="w-4 h-4 text-amber-300" />
              <h3 className="text-sm font-bold text-zinc-200">{meta.label}</h3>
              <span className="text-xs text-zinc-500 font-serif italic">{meta.sub}</span>
            </div>
            {chapters.map((ch) => {
              const flatIdx = DOROGA_CHAPTERS.indexOf(ch);
              const prev = flatIdx > 0 ? DOROGA_CHAPTERS[flatIdx - 1] : null;
              const prevDone = !prev || done.has(`${prev.book}-${prev.lesson}`);
              const isDone = done.has(`${ch.book}-${ch.lesson}`);
              const locked = !prevDone && !isDone;
              return (
                <Card key={`${ch.book}-${ch.lesson}`} className={cn("border-white/[0.08] bg-white/[0.02]", locked && "opacity-50")}>
                  <CardContent className="p-4">
                    {/* En móvil el botón baja a su propia fila (a todo el ancho): al lado
                        dejaba el título y el foco en una columna de ~150 px. */}
                    <div className="flex flex-wrap items-start gap-4">
                      <div className={cn(
                        "flex-shrink-0 w-11 h-11 rounded-full flex items-center justify-center text-sm font-bold",
                        isDone ? "bg-emerald-500/20 text-emerald-300" : locked ? "bg-zinc-700/40 text-zinc-500" : "bg-amber-500/15 text-amber-300",
                      )}>
                        {isDone ? <CheckCircle2 className="w-5 h-5" /> : locked ? <Lock className="w-4 h-4" /> : ch.lesson}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <Badge variant="outline" className="bg-amber-500/10 text-amber-300 border-amber-500/30 text-[10px]">Книга {ch.book} · Урок {ch.lesson}</Badge>
                          {isDone && <Badge className="bg-emerald-500/15 text-emerald-300 border-emerald-500/30 text-[10px]">{es ? "Completado" : "Completed"}</Badge>}
                        </div>
                        <h3 className="font-bold text-zinc-100 mt-1.5">{es ? ch.titleEs : ch.titleRu}</h3>
                        <p className="text-xs text-zinc-500 font-serif italic mt-0.5">{ch.titleRu}</p>
                        <p className="text-xs text-zinc-400 mt-1.5"><span className="text-zinc-500">{es ? "Foco: " : "Focus: "}</span>{ch.grammarFocusEs}</p>
                      </div>
                      <Button size="sm" disabled={locked} onClick={() => setActive(ch)}
                        className={cn("h-10 basis-full sm:h-8 sm:basis-auto", locked ? "bg-zinc-700/40" : "bg-amber-500/20 hover:bg-amber-500/30 text-amber-200 border-amber-500/30")}>
                        {isDone ? (es ? "Repetir" : "Retry") : es ? "Empezar" : "Start"}
                        {!locked && <ArrowRight className="w-3.5 h-3.5 ml-1" />}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        );
      })}
    </div>
  );
}
