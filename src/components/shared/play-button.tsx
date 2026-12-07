"use client";

import { useState, useEffect, useRef } from "react";
import { Volume2, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { useTTS } from "@/hooks/use-tts";

// ============================================================
//  PlayButton — botón reutilizable para reproducir audio TTS.
//  Usa el hook useTTS que:
//   - Lee la voz y velocidad del store Zustand (configurable)
//   - Llama al endpoint /api/tts que usa Google Translate (gratis)
//   - Cachea en memoria para no regenerar el mismo audio
//
//  Props:
//   - text: texto ruso a sintetizar
//   - size: "sm" (16px icon) o "md" (20px icon) o "lg" (24px icon)
//   - variant: "icon" (solo icono), "pill" (icono + texto "Escuchar")
//   - className: clases extra
// ============================================================

interface PlayButtonProps {
  text: string;
  size?: "sm" | "md" | "lg";
  variant?: "icon" | "pill";
  className?: string;
  labelEs?: string;
  labelEn?: string;
  autoPlay?: boolean;   // reproduce automáticamente al montar / al cambiar el texto
}

export function PlayButton({
  text,
  size = "sm",
  variant = "icon",
  className,
  labelEs,
  labelEn,
  autoPlay = false,
}: PlayButtonProps) {
  const { play, loading, error } = useTTS();
  const [pressed, setPressed] = useState(false);
  // Evita disparar autoPlay más de una vez por (texto) y no compite con un clic manual.
  const autoPlayedRef = useRef<string | null>(null);

  useEffect(() => {
    if (!autoPlay || !text?.trim()) return;
    if (autoPlayedRef.current === text) return;
    autoPlayedRef.current = text;
    let cancelled = false;
    (async () => {
      setPressed(true);
      await play(text);
      if (!cancelled) setTimeout(() => setPressed(false), 600);
    })();
    return () => { cancelled = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoPlay, text]);

  if (!text?.trim()) return null;

  const iconSize =
    size === "sm" ? "h-3.5 w-3.5"
    : size === "lg" ? "h-5 w-5"
    : "h-4 w-4";

  const handleClick = async () => {
    setPressed(true);
    await play(text);
    setTimeout(() => setPressed(false), 600);
  };

  if (variant === "pill") {
    return (
      <button
        type="button"
        onClick={handleClick}
        disabled={loading}
        className={cn(
          "inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-[11px] font-medium border transition-all",
          "bg-white/[0.04] border-white/10 text-zinc-300",
          "hover:bg-amber-500/15 hover:border-amber-500/30 hover:text-amber-300",
          pressed && "bg-amber-500/20 border-amber-500/40 text-amber-200",
          loading && "opacity-60 cursor-wait",
          error && "text-rose-400 hover:bg-rose-500/15 hover:border-rose-500/30",
          className
        )}
        title={error === "AUTOPLAY_BLOCKED" ? "Pulsa para escuchar" : error ? error : "Escuchar"}
      >
        {loading
          ? <Loader2 className={cn(iconSize, "animate-spin")} />
          : <Volume2 className={iconSize} />}
        {labelEs ?? "Escuchar"}
      </button>
    );
  }

  // Icon-only variant
  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={loading}
      className={cn(
        "tap-area inline-flex items-center justify-center rounded-md transition-all shrink-0",
        "text-zinc-500 hover:text-amber-300 hover:bg-amber-500/15",
        pressed && "text-amber-300 bg-amber-500/20",
        loading && "opacity-60 cursor-wait",
        error && "text-rose-400 hover:text-rose-300 hover:bg-rose-500/15",
        size === "sm" ? "h-6 w-6" : size === "lg" ? "h-9 w-9" : "h-8 w-8",
        className
      )}
      title={error === "AUTOPLAY_BLOCKED" ? "Pulsa para escuchar" : error ? error : (labelEs ?? "Escuchar")}
      aria-label={labelEn ?? labelEs ?? "Listen"}
    >
      {loading
        ? <Loader2 className={cn(iconSize, "animate-spin")} />
        : <Volume2 className={iconSize} />}
    </button>
  );
}
