"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { CyrillicKeyboard } from "@/components/shared/cyrillic-keyboard";
import { t } from "@/lib/i18n";
import { isAcceptedAnswer, renderPrompt } from "@/lib/kalinka/normalize";
import type { KalinkaItem } from "@/lib/kalinka/types";

export function FillItem({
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

  return (
    <div className="space-y-3">
      <div className="font-serif text-xl text-zinc-100 leading-relaxed whitespace-pre-wrap">{renderPrompt(item)}</div>
      <div className="flex gap-2">
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          disabled={disabled}
          onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); submit(); } }}
          className="flex-1 rounded-lg border border-white/[0.12] bg-white/[0.04] px-3 py-2 text-zinc-100 outline-none focus:border-amber-500/50 disabled:opacity-60"
          placeholder={lang === "es" ? "Escribe en ruso..." : "Type in Russian..."}
          aria-label={lang === "es" ? "Escribe en ruso..." : "Type in Russian..."}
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
