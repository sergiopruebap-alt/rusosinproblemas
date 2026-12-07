"use client";

import { useState } from "react";
import { ArrowUp, ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { t } from "@/lib/i18n";
import { normalizeAnswer } from "@/lib/kalinka/normalize";
import { scrambledOrder } from "@/lib/kalinka/order";
import type { KalinkaItem } from "@/lib/kalinka/types";

function sameOrder(a: string[], b: string[]): boolean {
  if (a.length !== b.length) return false;
  return a.every((v, i) => normalizeAnswer(v) === normalizeAnswer(b[i]));
}

export function OrderItem({
  item,
  disabled,
  lang,
  onAnswer,
}: {
  item: KalinkaItem;
  disabled: boolean;
  lang: "es" | "en";
  onAnswer: (correct: boolean) => void;
}) {
  // keyAnswer is the expected string; compare by joining tokens with space as well
  const matchesKey = (candidate: readonly string[]) => {
    const keyTokens = (item.keyAnswer || "").split(/\s+/).filter(Boolean);
    return keyTokens.length === candidate.length
      ? sameOrder([...candidate], keyTokens)
      : normalizeAnswer(candidate.join(" ")) === normalizeAnswer(item.keyAnswer);
  };
  // Nunca se muestran las palabras en el orden correcto desde el principio.
  const [order, setOrder] = useState<string[]>(() => scrambledOrder(item.tokens ?? [], matchesKey));

  const move = (index: number, dir: -1 | 1) => {
    if (disabled) return;
    setOrder((prev) => {
      const next = [...prev];
      const j = index + dir;
      if (j < 0 || j >= next.length) return prev;
      [next[index], next[j]] = [next[j], next[index]];
      return next;
    });
  };

  const submit = () => {
    if (disabled) return;
    onAnswer(matchesKey(order));
  };

  return (
    <div className="space-y-3">
      <div className="text-xs text-zinc-500">{lang === "es" ? "Ordena los elementos en la secuencia correcta." : "Put the items in the correct order."}</div>
      {item.promptRu && item.promptRu !== item.tokens?.join(" ") && (
        <div className="font-serif text-base text-zinc-300 leading-relaxed">{item.promptRu}</div>
      )}
      <div className="space-y-2">
        {order.map((tok, i) => (
          <div key={`${i}-${tok}`} className={cn("flex items-center gap-2 rounded-lg border px-3 py-2", "border-white/[0.1] bg-white/[0.03]")}>
            <span className="text-xs text-zinc-500 w-5">{i + 1}.</span>
            <span className="flex-1 text-zinc-100">{tok}</span>
            {!disabled && (
              <div className="flex gap-1">
                <button type="button" onClick={() => move(i, -1)} className="p-1 rounded hover:bg-white/[0.06] text-zinc-400" aria-label="up"><ArrowUp className="h-4 w-4" /></button>
                <button type="button" onClick={() => move(i, 1)} className="p-1 rounded hover:bg-white/[0.06] text-zinc-400" aria-label="down"><ArrowDown className="h-4 w-4" /></button>
              </div>
            )}
          </div>
        ))}
      </div>
      <div className="flex justify-end">
        <Button onClick={submit} disabled={disabled} className="bg-amber-500/20 text-amber-200 hover:bg-amber-500/30">
          {t("kalinkaCheck", lang)}
        </Button>
      </div>
    </div>
  );
}
