"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { CyrillicKeyboard } from "@/components/shared/cyrillic-keyboard";
import { cn } from "@/lib/utils";
import { t } from "@/lib/i18n";
import { isAcceptedAnswer, renderRu } from "@/lib/kalinka/normalize";
import { locateCorrection } from "@/lib/kalinka/explain";
import type { KalinkaItem } from "@/lib/kalinka/types";

export function CorrectErrorItem({
  item,
  disabled,
  lang,
  onAnswer,
}: {
  item: KalinkaItem;
  disabled: boolean;
  lang: "es" | "en";
  onAnswer: (correct: boolean, userAnswer: string) => void;
}) {
  const [value, setValue] = useState("");

  const submit = () => {
    if (disabled) return;
    const v = value.trim();
    if (!v) return;
    onAnswer(isAcceptedAnswer(v, item.acceptedAnswers ?? [item.keyAnswer]), v);
  };

  // La línea de puntos con la que el PDF deja sitio para escribir sobra: la
  // corrección se escribe en el campo de abajo.
  const sentence = renderRu(item.promptRu).replace(/\s*_+\s*\.?\s*$/, "").trimEnd();
  const words = sentence.split(/\s+/).filter(Boolean);
  // Palabras equivocadas, comparando el enunciado con su forma corregida.
  const wrong = new Set(locateCorrection(item)?.wrong ?? []);

  return (
    <div className="space-y-3">
      <div className="text-xs text-zinc-500">
        {lang === "es" ? "Encuentra el error y escribe la forma correcta." : "Find the error and type the correct form."}
      </div>
      <div className="font-serif text-lg text-zinc-100 leading-relaxed flex flex-wrap gap-x-2 gap-y-1">
        {words.map((w, i) => (
          <span
            key={i}
            className={cn(
              "px-1 rounded",
              disabled && wrong.has(i) && "bg-red-500/15 text-red-200 line-through decoration-red-400/60"
            )}
          >
            {w}
          </span>
        ))}
      </div>
      <div className="flex gap-2">
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          disabled={disabled}
          onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); submit(); } }}
          className="flex-1 rounded-lg border border-white/[0.12] bg-white/[0.04] px-3 py-2 text-zinc-100 outline-none focus:border-amber-500/50 disabled:opacity-60"
          placeholder={lang === "es" ? "Corrección..." : "Correction..."}
          aria-label={lang === "es" ? "Corrección..." : "Correction..."}
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck={false}
        />
        <Button onClick={submit} disabled={disabled || !value.trim()} className="bg-amber-500/20 text-amber-200 hover:bg-amber-500/30">
          {t("kalinkaCheck", lang)}
        </Button>
      </div>
      {!disabled && (
        <CyrillicKeyboard
          onInput={(char) => setValue((v) => v + char)}
          onBackspace={() => setValue((v) => v.slice(0, -1))}
          onEnter={submit}
        />
      )}
    </div>
  );
}
