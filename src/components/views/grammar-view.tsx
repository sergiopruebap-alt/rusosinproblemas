"use client";

import { useEffect, useMemo, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useLang } from "@/lib/i18n";
import { DorogaModuleView } from "@/components/grammar/grammar-module";
import { DOROGA1_MODULES, type LinkTheory } from "@/lib/doroga1-grammar";
import { DOROGA2_MODULES } from "@/lib/doroga2-grammar";
import { DOROGA3_MODULES } from "@/lib/doroga3-grammar";
import {
  dorogaBookButtonClass,
  dorogaChipClass,
  dorogaIndexEntry,
  dorogaIndexTooltip,
} from "@/lib/doroga-index-titles";
import { cn } from "@/lib/utils";

export function GrammarView({
  initialBook = 2,
  initialLesson,
  onSelectModule,
  onLinkTheory,
  returnAnchor,
}: {
  initialBook?: 1 | 2 | 3;
  initialLesson?: number;
  onSelectModule?: (book: 1 | 2 | 3, lesson: number) => void;
  onLaunchExam?: () => void;
  onLinkTheory?: (link: LinkTheory, origin: { anchorId: string; cardTitle: string }) => void;
  returnAnchor?: string;
} = {}) {
  const { lang } = useLang();
  // Selector de libro: 1 = Дорога в Россию 1 (элементарный A1, 15 уроков);
  // 2 = Дорога в Россию 2 (базовый B1, 7 уроков);
  // 3 = Дорога в Россию 3 (сертификационный B2, 9 уроков).
  const modulesFor = (b: 1 | 2 | 3) =>
    b === 1 ? DOROGA1_MODULES : b === 2 ? DOROGA2_MODULES : DOROGA3_MODULES;
  const [book, setBook] = useState<1 | 2 | 3>(initialBook);
  const [lesson, setLesson] = useState<number>(initialLesson ?? modulesFor(initialBook)[0].lesson);

  // El menú lateral y los selectores internos comparten la misma selección.
  // El efecto solo actúa cuando cambia la entrada desde el menú; al elegir
  // dentro de la vista los valores ya coinciden y no se remonta el módulo.
  useEffect(() => {
    setBook(initialBook);
    setLesson(initialLesson ?? modulesFor(initialBook)[0].lesson);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialBook, initialLesson]);

  const selectModule = (b: 1 | 2 | 3, l: number) => {
    setBook(b);
    setLesson(l);
    onSelectModule?.(b, l);
  };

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

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="flex items-center justify-between gap-3 flex-wrap">
        {/* `whitespace-normal`: la etiqueta del libro 3 («…Сертификационный (B2)») no
            cabía en 360 px con el nowrap del Badge y abría scroll horizontal. */}
        <Badge variant="outline" className={cn("h-auto max-w-full whitespace-normal text-left", dorogaChipClass(book))}>
          {lang === "es"
            ? `Gramática · Дорога в Россию ${book} · ${book === 1 ? "Элементарный (A1)" : book === 2 ? "Базовый (B1)" : "Сертификационный (B2)"}`
            : `Grammar · Дорога в Россию ${book} · ${book === 1 ? "Elementary (A1)" : book === 2 ? "Basic (B1)" : "Certification (B2)"}`}
        </Badge>
        <div className="flex items-center gap-2 flex-wrap">
          {/* Selector de libro: Дорога 1 (A1) / Дорога 2 (B1) / Дорога 3 (B2) */}
          <div className="flex rounded-lg border border-white/[0.08] overflow-hidden">
            {([1, 2, 3] as const).map((b) => (
              <button
                key={b}
                onClick={() => selectModule(b, modulesFor(b)[0].lesson)}
                className={dorogaBookButtonClass(b, book === b)}
              >
                {`Дорога ${b}`}
              </button>
            ))}
          </div>
          {/* Selector de урок dentro del libro activo: número + título del tema */}
          <div className="flex flex-wrap rounded-lg border border-white/[0.08] overflow-hidden">
            {MODULES.map((m) => {
              const entry = dorogaIndexEntry(m);
              return (
                <button
                  key={m.id}
                  onClick={() => selectModule(book, m.lesson)}
                  title={`${dorogaIndexTooltip(m, lang)} · ${lang === "es" ? m.urokTitleEs : m.urokTitleRu}`}
                  className={
                    /* `py-2 sm:py-1`: 32 px de alto en teléfono (con `py-1` quedaban en 24). */
                    lesson === m.lesson
                      ? "px-3 py-2 sm:py-1 text-xs font-medium bg-amber-500/20 text-amber-200 transition-colors"
                      : "px-3 py-2 sm:py-1 text-xs font-medium text-zinc-400 hover:text-amber-300 hover:bg-white/[0.04] transition-colors"
                  }
                >
                  <span className="font-mono text-[10px] opacity-60 mr-1">
                    {lang === "es" ? `Урок ${m.lesson} ·` : `L${m.lesson} ·`}
                  </span>
                  {lang === "es" ? entry.name.es : entry.name.en}
                </button>
              );
            })}
          </div>
        </div>
      </div>
      <DorogaModuleView
        module={activeModule}
        onLinkTheory={onLinkTheory}
        returnAnchor={returnAnchor}
        onNextLesson={
          nextModule
            ? () => {
                selectModule(book, nextModule.lesson);
                if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
              }
            : undefined
        }
      />
    </div>
  );
}
