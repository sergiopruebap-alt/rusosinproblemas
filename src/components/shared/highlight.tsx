"use client";

import { Fragment } from "react";
import { cn } from "@/lib/utils";

interface HighlightTextProps {
  text: string;
  highlight?: string[];
  className?: string;
  highlightClassName?: string;
}

/**
 * Renderiza texto ruso con las palabras indicadas resaltadas
 * (resalta el ligero cambio de terminación del caso).
 */
export function HighlightText({
  text,
  highlight = [],
  className,
  highlightClassName,
}: HighlightTextProps) {
  if (!highlight.length) {
    return <span className={className}>{text}</span>;
  }

  // Construimos un patrón con las palabras a resaltar, escapadas y ordenadas por longitud desc.
  const sorted = [...highlight].sort((a, b) => b.length - a.length);
  const escaped = sorted.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const pattern = new RegExp(`(${escaped.join("|")})`, "g");
  const parts = text.split(pattern);

  return (
    <span className={className}>
      {parts.map((p, i) => {
        if (!p) return null;
        const isHighlight = sorted.some(
          (w) => w.toLowerCase() === p.toLowerCase()
        );
        return (
          <Fragment key={i}>
            {isHighlight ? (
              <span
                className={cn(
                  "bg-amber-500/20 text-amber-300 rounded px-0.5 py-0 font-medium",
                  highlightClassName
                )}
              >
                {p}
              </span>
            ) : (
              p
            )}
          </Fragment>
        );
      })}
    </span>
  );
}

/**
 * Resalta solo la terminación de una palabra rusa comparando con su nominativo.
 * Útil para mostrar el "ligero cambio" de los casos.
 */
export function HighlightEnding({
  word,
  base,
  className,
}: {
  word: string;
  base: string;
  className?: string;
}) {
  // encuentra el prefijo común más largo
  let i = 0;
  const minLen = Math.min(word.length, base.length);
  while (i < minLen && word[i].toLowerCase() === base[i].toLowerCase()) i++;

  const stem = word.slice(0, i);
  const ending = word.slice(i);

  if (!ending || i === 0) {
    return <span className={className}>{word}</span>;
  }

  return (
    <span className={className}>
      {stem}
      <span className="text-amber-400 font-bold border-b-2 border-amber-500/50">
        {ending}
      </span>
    </span>
  );
}
