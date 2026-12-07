"use client";

// Clasificación en modo quick-fire: una palabra a la vez sobre botones grandes
// de columna. Tras cada elección se explica por qué la palabra pertenece a su
// columna (en aciertos y en fallos) y se avanza con el botón o Enter; las
// teclas 1-3 eligen columna. El ítem (sourceKey) se resuelve una sola vez al
// terminar: correcto = cero errores.

import { CheckCircle2, XCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { renderRu } from "@/lib/kalinka/normalize";
import { sortOrder } from "@/lib/kalinka/order";
import { explainSortToken } from "@/lib/kalinka/explain";
import type { KalinkaItem } from "@/lib/kalinka/types";

export function SortItem({
  item,
  disabled,
  lang,
  onAnswer,
  onToken,
}: {
  item: KalinkaItem;
  disabled: boolean;
  lang: "es" | "en";
  onAnswer: (correct: boolean) => void;
  /** Se dispara por palabra para la puntuación de sesión (racha incluida). */
  onToken?: (correct: boolean) => void;
}) {
  const columns = item.columns ?? [];
  const tokens = item.tokens ?? [];
  const key = item.columnByToken ?? [];
  // Orden de presentación barajado (una vez por montaje): el del banco trae las
  // palabras agrupadas por columna y delataban la respuesta.
  const [order] = useState(() => sortOrder(key));

  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [errors, setErrors] = useState<number[]>([]); // posiciones (en el orden mostrado) falladas
  const [finished, setFinished] = useState(false);

  const last = idx >= tokens.length;
  // Índice de palabra del banco para cada posición mostrada.
  const wordAt = (pos: number) => order[pos] ?? pos;
  const currentTok = last ? null : tokens[wordAt(idx)];
  // El asterisco del PDF remite a una nota; la excepción se explica abajo.
  const show = (s: string) => renderRu(s).replace(/\*$/, "");
  const pickedNow = picked !== null;
  const ok = pickedNow && key[wordAt(idx)] === picked;
  const isLastWord = idx + 1 >= tokens.length;

  const pick = (col: number) => {
    if (disabled || finished || pickedNow || last) return;
    const right = key[wordAt(idx)] === col;
    setPicked(col);
    if (!right) setErrors((e) => [...e, idx]);
    onToken?.(right);
  };

  const advance = () => {
    if (!pickedNow) return;
    if (isLastWord) {
      setFinished(true);
      onAnswer(errors.length === 0);
    } else {
      setIdx((i) => i + 1);
      setPicked(null);
    }
  };

  // Atajos: 1-3 eligen columna, Enter avanza tras la elección. Se suscribe en
  // cada render para que el manejador vea siempre el estado actual.
  useEffect(() => {
    if (disabled) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Enter") {
        if (e.target instanceof HTMLTextAreaElement || e.target instanceof HTMLInputElement) return;
        e.preventDefault();
        advance();
        return;
      }
      const n = Number(e.key);
      if (n >= 1 && n <= columns.length) pick(n - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const why = pickedNow && !last ? explainSortToken(item, wordAt(idx), lang) : null;

  if (finished) {
    const right = tokens.length - errors.length;
    return (
      <div className="space-y-3">
        <div className="text-center space-y-1 py-2">
          <div className="font-serif text-3xl text-zinc-100">
            {right}<span className="text-zinc-500">/{tokens.length}</span>
          </div>
          <div className="text-sm text-zinc-400">
            {lang === "es" ? "palabras correctas" : "words correct"}
          </div>
        </div>
        {errors.length > 0 && (
          <div className="rounded-lg border border-amber-500/20 bg-amber-500/[0.06] p-3 space-y-2">
            <div className="text-xs text-amber-300 font-semibold">
              {lang === "es" ? "Repasa estas:" : "Review these:"}
            </div>
            {errors.map((pos) => (
              <div key={pos} className="space-y-0.5">
                <div className="text-xs text-zinc-200">
                  {show(tokens[wordAt(pos)] ?? "")} <span className="text-zinc-500">→ {show(columns[key[wordAt(pos)]] ?? "")}</span>
                </div>
                {/* La misma justificación que vio al fallar, para poder releerla. */}
                {explainSortToken(item, wordAt(pos), lang) && (
                  <div className="text-sm leading-relaxed text-zinc-300">
                    <span className="text-sky-300 font-semibold">{lang === "es" ? "¿Por qué? " : "Why? "}</span>
                    {explainSortToken(item, wordAt(pos), lang)}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="text-xs text-zinc-500 flex items-center justify-between">
        <span>
          {lang === "es" ? "Palabra" : "Word"} {idx + 1}/{tokens.length}
          {errors.length > 0 && (
            <span className="text-red-300/80"> · {lang === "es" ? `errores: ${errors.length}` : `errors: ${errors.length}`}</span>
          )}
        </span>
        <span>{lang === "es" ? "¿A qué columna pertenece?" : "Which column does it belong to?"}</span>
      </div>
      <div className="rounded-xl border border-white/[0.08] bg-white/[0.02] py-8 text-center">
        <div className="font-serif text-4xl text-zinc-100 tracking-wide">{show(currentTok ?? "")}</div>
      </div>
      <div className={cn("grid gap-2", columns.length === 3 ? "grid-cols-3" : "grid-cols-2")}>
        {columns.map((col, ci) => {
          const isKey = key[wordAt(idx)] === ci;
          const state = pickedNow ? (isKey ? "key" : ci === picked ? "picked-wrong" : "idle") : "idle";
          return (
            <button
              key={ci}
              type="button"
              disabled={disabled || pickedNow}
              onClick={() => pick(ci)}
              className={cn(
                "rounded-xl border px-3 py-3 text-sm font-medium transition-colors",
                !pickedNow && "border-white/[0.1] bg-white/[0.03] text-zinc-100 hover:border-amber-500/40 hover:bg-amber-500/[0.08]",
                state === "key" && "border-emerald-500/40 bg-emerald-500/10 text-emerald-200",
                state === "picked-wrong" && "border-red-500/40 bg-red-500/10 text-red-200",
                state === "idle" && pickedNow && "border-white/[0.06] bg-white/[0.02] text-zinc-500",
              )}
            >
              {!pickedNow && <span className="text-zinc-600 mr-1.5">{ci + 1}</span>}
              {col}
              {pickedNow && isKey && <span className="ml-2">✓</span>}
              {pickedNow && ci === picked && !isKey && <span className="ml-2">✗</span>}
            </button>
          );
        })}
      </div>
      {pickedNow && (
        <div
          className={cn(
            "rounded-lg border p-3 space-y-1",
            ok ? "border-emerald-500/30 bg-emerald-500/[0.06]" : "border-red-500/30 bg-red-500/[0.06]",
          )}
          aria-live="polite"
        >
          <div className={cn("flex items-center gap-2 text-base font-semibold", ok ? "text-emerald-200" : "text-red-200")}>
            {ok ? <CheckCircle2 className="h-5 w-5 shrink-0" /> : <XCircle className="h-5 w-5 shrink-0" />}
            {ok ? (lang === "es" ? "Correcto" : "Correct") : (lang === "es" ? "Incorrecto" : "Incorrect")}
          </div>
          <div className="text-sm leading-relaxed text-zinc-100">
            <span className="text-sky-300 font-semibold">{lang === "es" ? "¿Por qué? " : "Why? "}</span>
            {why ?? `${show(currentTok ?? "")} → ${show(columns[key[wordAt(idx)]] ?? "")}`}
          </div>
        </div>
      )}
      {pickedNow && (
        <div className="flex items-center justify-end gap-3">
          <span className="text-[11px] text-zinc-600">{lang === "es" ? "Enter para continuar" : "Enter to continue"}</span>
          <Button onClick={advance} className="bg-amber-500/20 text-amber-200 hover:bg-amber-500/30">
            {isLastWord
              ? (lang === "es" ? "Ver resultado" : "See result")
              : (lang === "es" ? "Siguiente palabra" : "Next word")}
          </Button>
        </div>
      )}
    </div>
  );
}
