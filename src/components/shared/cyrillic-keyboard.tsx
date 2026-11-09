"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Keyboard, X, Delete } from "lucide-react";

interface CyrillicKeyboardProps {
  onInput: (char: string) => void;
  onBackspace: () => void;
  onEnter: () => void;
  onClose?: () => void;
  className?: string;
}

// Teclado cirilico ruso — 33 letras
const ROWS: string[][] = [
  ["й", "ц", "у", "к", "е", "н", "г", "ш", "щ", "з", "х", "ъ"],
  ["ф", "ы", "в", "а", "п", "р", "о", "л", "д", "ж", "э"],
  ["я", "ч", "с", "м", "и", "т", "ь", "б", "ю"],
];

export function CyrillicKeyboard({ onInput, onBackspace, onEnter, onClose, className }: CyrillicKeyboardProps) {
  const [shift, setShift] = useState(false);
  const [activeKey, setActiveKey] = useState<string | null>(null);

  const handleKey = (char: string) => {
    onInput(shift ? char.toUpperCase() : char);
    if (shift) setShift(false);
    setActiveKey(char);
    setTimeout(() => setActiveKey((k) => (k === char ? null : k)), 180);
  };

  return (
    <div className={cn("rounded-xl glass-strong border border-white/[0.08] p-2.5 shadow-2xl select-none", className)}>
      {/* Header */}
      <div className="flex items-center justify-between mb-2 px-1">
        <div className="flex items-center gap-1.5 text-[10px] tracking-label text-zinc-500 uppercase">
          <Keyboard className="h-3 w-3 text-amber-400" />
          <span>Cyrillic Keyboard</span>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={() => setShift((s) => !s)}
            className={cn(
              "rounded-md px-2.5 py-1 text-xs font-medium transition-all border",
              shift
                ? "btn-amber border-transparent"
                : "bg-white/[0.04] text-zinc-400 border-white/[0.08] hover:bg-white/[0.08] hover:text-amber-300"
            )}
          >
            ⇧
          </button>
          <button
            onClick={onBackspace}
            className="rounded-md px-2.5 py-1 text-xs font-medium bg-white/[0.04] text-zinc-400 border border-white/[0.08] hover:bg-white/[0.08] hover:text-rose-300 transition-all"
          >
            <Delete className="h-3.5 w-3.5" />
          </button>
          {onClose && (
            <button
              onClick={onClose}
              className="rounded-md px-2.5 py-1 text-xs font-medium bg-white/[0.04] text-zinc-400 border border-white/[0.08] hover:bg-white/[0.08] hover:text-rose-300 transition-all"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Keys */}
      <div className="space-y-1.5">
        {ROWS.map((row, rowIdx) => (
          <div key={rowIdx} className={cn("flex gap-1.5 justify-center")}>
            {rowIdx === 2 && (
              <button
                onClick={() => setShift((s) => !s)}
                className={cn(
                  "rounded-lg px-2.5 py-2 text-sm font-medium transition-all min-w-[36px] border",
                  shift
                    ? "btn-amber border-transparent"
                    : "bg-white/[0.04] text-zinc-400 border-white/[0.08] hover:bg-white/[0.08] hover:text-amber-300"
                )}
              >
                ⇧
              </button>
            )}
            {row.map((char) => {
              const isActive = activeKey === char;
              return (
                <button
                  key={char}
                  onClick={() => handleKey(char)}
                  className={cn(
                    "rounded-lg px-2.5 py-2 text-sm font-serif font-medium transition-all min-w-[32px] md:min-w-[36px] border",
                    isActive
                      ? "btn-amber border-transparent scale-95"
                      : "bg-white/[0.03] text-zinc-200 border-white/[0.06] hover:bg-amber-500/[0.15] hover:text-amber-300 hover:border-amber-500/30 hover:shadow-[0_0_12px_-2px_rgba(245,158,11,0.4)]"
                  )}
                >
                  {shift ? char.toUpperCase() : char}
                </button>
              );
            })}
            {rowIdx === 2 && (
              <button
                onClick={onBackspace}
                className="rounded-lg px-2.5 py-2 text-sm font-medium bg-white/[0.04] text-zinc-400 border border-white/[0.08] hover:bg-rose-500/15 hover:text-rose-300 transition-all min-w-[36px]"
              >
                <Delete className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        ))}
        {/* Space + Enter */}
        <div className="flex gap-1.5 justify-center pt-1.5">
          <button
            onClick={() => handleKey(" ")}
            className="rounded-lg px-10 py-2 text-sm font-medium bg-white/[0.03] text-zinc-400 border border-white/[0.06] hover:bg-white/[0.06] hover:text-zinc-200 transition-all"
          >
            пробел
          </button>
          <button
            onClick={onEnter}
            className="rounded-lg px-5 py-2 text-sm font-bold btn-amber border-transparent hover:btn-amber transition-all"
          >
            ↵
          </button>
        </div>
      </div>
    </div>
  );
}
