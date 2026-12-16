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

// Signos de puntuación de las frases del curso, en una fila propia: el alumno ve así que la
// frase los lleva (al corregir no cuentan: src/lib/doroga-answer.ts).
const SIGNS: { char: string; name: string }[] = [
  { char: "—", name: "тире" },
  { char: ",", name: "запятая" },
  { char: ".", name: "точка" },
  { char: "?", name: "вопросительный знак" },
  { char: "!", name: "восклицательный знак" },
  { char: "-", name: "дефис" },
  { char: "…", name: "многоточие" },
];

// Teclas de letra y de signo: mismas medidas y mismos estados en todas las filas.
const KEY_BASE = "min-w-0 flex-1 rounded-lg px-0 py-2 text-sm font-serif font-medium transition-all border sm:min-w-[32px] sm:flex-none sm:px-2.5 md:min-w-[36px]";
const KEY_ACTIVE = "btn-amber border-transparent scale-95";
const KEY_IDLE = "bg-white/[0.03] text-zinc-200 border-white/[0.06] hover:bg-amber-500/[0.15] hover:text-amber-300 hover:border-amber-500/30 hover:shadow-[0_0_12px_-2px_rgba(245,158,11,0.4)]";

export function CyrillicKeyboard({ onInput, onBackspace, onEnter, onClose, className }: CyrillicKeyboardProps) {
  const [shift, setShift] = useState(false);
  const [activeKey, setActiveKey] = useState<string | null>(null);

  // Un signo no gasta el ⇧ armado: en «— Привет» la raya va antes de la mayúscula.
  const handleKey = (char: string, sign = false) => {
    onInput(sign ? char : shift ? char.toUpperCase() : char);
    if (shift && !sign) setShift(false);
    setActiveKey(char);
    setTimeout(() => setActiveKey((k) => (k === char ? null : k)), 180);
  };

  return (
    <div className={cn("rounded-xl glass-strong border border-white/[0.08] px-1 py-1.5 sm:p-2.5 shadow-2xl select-none", className)}>
      {/* Header */}
      <div className="flex items-center justify-between mb-1.5 sm:mb-2 px-1">
        <div className="flex items-center gap-1.5 text-[10px] tracking-label text-zinc-500 uppercase">
          <Keyboard className="h-3 w-3 text-amber-400" />
          <span>Cyrillic Keyboard</span>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={() => setShift((s) => !s)}
            className={cn(
              "tap-area-y rounded-md px-2.5 py-1 text-xs font-medium transition-all border",
              shift
                ? "btn-amber border-transparent"
                : "bg-white/[0.04] text-zinc-400 border-white/[0.08] hover:bg-white/[0.08] hover:text-amber-300"
            )}
          >
            ⇧
          </button>
          <button
            onClick={onBackspace}
            className="tap-area-y rounded-md px-2.5 py-1 text-xs font-medium bg-white/[0.04] text-zinc-400 border border-white/[0.08] hover:bg-white/[0.08] hover:text-rose-300 transition-all"
          >
            <Delete className="h-3.5 w-3.5" />
          </button>
          {onClose && (
            <button
              onClick={onClose}
              className="tap-area-y rounded-md px-2.5 py-1 text-xs font-medium bg-white/[0.04] text-zinc-400 border border-white/[0.08] hover:bg-white/[0.08] hover:text-rose-300 transition-all"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Keys. En móvil (< sm) las teclas se reparten el ancho disponible (flex-1): con
          ancho fijo, la fila de 12 letras medía ~450 px y se cortaban la primera y la
          última. Desde `sm` conservan su ancho fijo centrado. */}
      <div className="space-y-[3px] sm:space-y-1.5">
        {ROWS.map((row, rowIdx) => (
          <div key={rowIdx} className={cn("flex gap-[2px] sm:gap-1.5 justify-center")}>
            {rowIdx === 2 && (
              <button
                onClick={() => setShift((s) => !s)}
                className={cn(
                  "w-9 shrink-0 rounded-lg px-0 sm:px-2.5 py-2 text-sm font-medium transition-all sm:min-w-[36px] border",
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
                    KEY_BASE,
                    isActive ? KEY_ACTIVE : KEY_IDLE
                  )}
                >
                  {shift ? char.toUpperCase() : char}
                </button>
              );
            })}
            {rowIdx === 2 && (
              <button
                onClick={onBackspace}
                className="w-9 shrink-0 rounded-lg px-0 py-2 text-sm font-medium bg-white/[0.04] text-zinc-400 border border-white/[0.08] hover:bg-rose-500/15 hover:text-rose-300 transition-all sm:min-w-[36px]"
              >
                <Delete className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        ))}
        {/* Signos: en móvil se reparten el ancho igual que las letras. */}
        <div className="flex gap-[2px] sm:gap-1.5 justify-center">
          {SIGNS.map(({ char, name }) => (
            <button
              key={char}
              onClick={() => handleKey(char, true)}
              aria-label={name}
              className={cn(KEY_BASE, activeKey === char ? KEY_ACTIVE : KEY_IDLE)}
            >
              {char}
            </button>
          ))}
        </div>
        {/* Space + Enter */}
        <div className="flex gap-[2px] sm:gap-1.5 justify-center pt-1 sm:pt-1.5">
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
