"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { renderPrompt, renderRu } from "@/lib/kalinka/normalize";
import { optionOrder } from "@/lib/kalinka/order";
import type { KalinkaItem } from "@/lib/kalinka/types";

export function ChoiceItem({
  item,
  disabled,
  onAnswer,
}: {
  item: KalinkaItem;
  disabled: boolean;
  onAnswer: (correct: boolean, userAnswer: string) => void;
}) {
  // Opciones barajadas una vez por montaje: en el orden del banco la posición
  // de la correcta se memoriza.
  const [options] = useState(() => optionOrder(item.options ?? []));
  // Opción elegida, para marcarla en rojo cuando es incorrecta.
  const [picked, setPicked] = useState<string | null>(null);
  return (
    <div className="space-y-3">
      <div className="font-serif text-xl text-zinc-100 leading-relaxed">{renderPrompt(item)}</div>
      <div className="grid gap-2">
        {options.map((opt, i) => {
          const isPickedWrong = disabled && !opt.correct && opt.value === picked;
          return (
            <button
              key={`${i}-${opt.value}`}
              type="button"
              disabled={disabled}
              onClick={() => { setPicked(opt.value); onAnswer(opt.correct, opt.value); }}
              className={cn(
                "flex items-center justify-between gap-3 text-left px-3 py-2 rounded-lg border text-sm transition-colors",
                disabled
                  ? opt.correct
                    ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-200"
                    : isPickedWrong
                      ? "border-red-500/40 bg-red-500/10 text-red-200"
                      : "border-white/[0.08] bg-white/[0.02] text-zinc-400"
                  : "border-white/[0.1] bg-white/[0.03] text-zinc-100 hover:border-amber-500/40 hover:bg-amber-500/[0.08]"
              )}
            >
              <span>
                {renderRu(opt.value)}
                {opt.sourceOption ? <span className="ml-2 text-[10px] text-zinc-500">(PDF: {renderRu(opt.sourceOption)})</span> : null}
              </span>
              {disabled && opt.correct && <span className="text-emerald-300">✓</span>}
              {isPickedWrong && <span className="text-red-300">✗</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
}
