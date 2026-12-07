"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { t } from "@/lib/i18n";
import { renderPrompt, renderRu } from "@/lib/kalinka/normalize";
import type { KalinkaItem, KalinkaOutcome } from "@/lib/kalinka/types";

export function OpenItem({
  item,
  disabled,
  lang,
  hidePrompt,
  onAnswer,
}: {
  item: KalinkaItem;
  disabled: boolean;
  lang: "es" | "en";
  /** promptRu duplica la instrucción del ejercicio (ya visible en el idioma activo). */
  hidePrompt?: boolean;
  /** selfOk: el usuario dice que lo hizo bien (ninguna de las dos cuenta como dominado). */
  onAnswer: (outcome: KalinkaOutcome, selfOk?: boolean) => void;
}) {
  const [value, setValue] = useState("");
  const [revealed, setRevealed] = useState(false);

  return (
    <div className="space-y-3">
      {!hidePrompt && (
        <div className="font-serif text-lg text-zinc-100 leading-relaxed whitespace-pre-wrap">{renderPrompt(item)}</div>
      )}
      <textarea
        value={value}
        onChange={(e) => setValue(e.target.value)}
        disabled={disabled || revealed}
        rows={3}
        className="w-full rounded-lg border border-white/[0.12] bg-white/[0.04] px-3 py-2 text-zinc-100 outline-none focus:border-amber-500/50 disabled:opacity-60"
        placeholder={lang === "es" ? "Tu respuesta (opcional)..." : "Your answer (optional)..."}
        aria-label={lang === "es" ? "Tu respuesta (opcional)..." : "Your answer (optional)..."}
      />
      {!revealed && !disabled && (
        <div className="flex justify-end">
          <Button onClick={() => setRevealed(true)} className="bg-amber-500/20 text-amber-200 hover:bg-amber-500/30">
            {t("kalinkaShowModel", lang)}
          </Button>
        </div>
      )}
      {revealed && (
        <div className="space-y-3">
          <div className="rounded-lg border border-emerald-500/20 bg-emerald-500/[0.06] p-3">
            <div className="text-xs text-emerald-300 mb-1">{lang === "es" ? "Respuesta modelo" : "Model answer"}</div>
            <div className="text-sm text-zinc-100 whitespace-pre-wrap">{renderRu(item.modelAnswer || item.keyAnswer)}</div>
          </div>
          {!disabled && (
            <div className="flex gap-2 flex-wrap justify-end">
              <Button variant="outline" onClick={() => onAnswer("self", false)} className="border-white/[0.12] text-zinc-200">
                {t("kalinkaSelfReview", lang)}
              </Button>
              <Button onClick={() => onAnswer("self", true)} className="bg-emerald-500/20 text-emerald-200 hover:bg-emerald-500/30">
                {t("kalinkaSelfCorrect", lang)}
              </Button>
            </div>
          )}
          <p className="text-[11px] text-zinc-500">
            {lang === "es"
              ? "La autoevaluación registra un intento, pero no cuenta como dominado."
              : "Self-evaluation records an attempt, but does not count as mastered."}
          </p>
        </div>
      )}
    </div>
  );
}
