"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Keyboard, X, Delete } from "lucide-react";
import { Button } from "@/components/ui/button";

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

  const handleKey = (char: string) => {
    onInput(shift ? char.toUpperCase() : char);
    if (shift) setShift(false);
  };

  return (
    <div className={cn("rounded-lg border-2 border-stone-200 bg-white p-2 shadow-sm select-none", className)}>
      {/* Header */}
      <div className="flex items-center justify-between mb-2 px-1">
        <div className="flex items-center gap-1.5 text-xs text-stone-500">
          <Keyboard className="h-3.5 w-3.5" />
          <span>Теclado cirilico</span>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={() => setShift((s) => !s)}
            className={cn(
              "rounded px-2 py-1 text-xs font-medium transition-colors",
              shift ? "bg-stone-800 text-white" : "bg-stone-100 text-stone-600 hover:bg-stone-200"
            )}
          >
            ⇧
          </button>
          <button
            onClick={onBackspace}
            className="rounded px-2 py-1 text-xs font-medium bg-stone-100 text-stone-600 hover:bg-stone-200 transition-colors"
          >
            <Delete className="h-3.5 w-3.5" />
          </button>
          {onClose && (
            <button
              onClick={onClose}
              className="rounded px-2 py-1 text-xs font-medium bg-stone-100 text-stone-600 hover:bg-stone-200 transition-colors"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Keys */}
      <div className="space-y-1">
        {ROWS.map((row, rowIdx) => (
          <div key={rowIdx} className={cn("flex gap-1 justify-center")}>
            {rowIdx === 2 && (
              <button
                onClick={() => setShift((s) => !s)}
                className={cn(
                  "rounded-md px-2 py-2 text-sm font-medium transition-colors min-w-[32px]",
                  shift ? "bg-stone-800 text-white" : "bg-stone-100 text-stone-600 hover:bg-stone-200"
                )}
              >
                ⇧
              </button>
            )}
            {row.map((char) => (
              <button
                key={char}
                onClick={() => handleKey(char)}
                className={cn(
                  "rounded-md px-2 py-2 text-sm font-serif font-medium transition-colors min-w-[28px] md:min-w-[32px]",
                  "bg-stone-50 hover:bg-red-50 hover:text-red-700 active:bg-red-100 border border-stone-200"
                )}
              >
                {shift ? char.toUpperCase() : char}
              </button>
            ))}
            {rowIdx === 2 && (
              <button
                onClick={onBackspace}
                className="rounded-md px-2 py-2 text-sm font-medium bg-stone-100 hover:bg-stone-200 transition-colors min-w-[32px] border border-stone-200"
              >
                <Delete className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        ))}
        {/* Space + Enter */}
        <div className="flex gap-1 justify-center pt-1">
          <button
            onClick={() => handleKey(" ")}
            className="rounded-md px-8 py-2 text-sm font-medium bg-stone-50 hover:bg-stone-100 transition-colors border border-stone-200"
          >
            пробел
          </button>
          <button
            onClick={onEnter}
            className="rounded-md px-4 py-2 text-sm font-medium bg-red-700 text-white hover:bg-red-800 transition-colors"
          >
            ↵
          </button>
        </div>
      </div>
    </div>
  );
}
