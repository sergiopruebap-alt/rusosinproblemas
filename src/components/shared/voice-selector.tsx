"use client";

import { useState, useEffect } from "react";
import { Volume2, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Badge } from "@/components/ui/badge";
import { useSrs } from "@/lib/store";
import { useTTS } from "@/hooks/use-tts";
import { cn } from "@/lib/utils";

// ============================================================
//  VoiceSelector — selector de voz TTS rusa
//  Muestra la voz actual + un menú popover con las opciones.
//  Llama al endpoint GET /api/tts para saber qué proveedor
//  está activo (Yandex o fallback) y mostrar solo las voces
//  disponibles.
// ============================================================

interface VoiceOption {
  id: string;
  nameRu: string;
  nameEs: string;
  gender: "M" | "F";
  tier: "standard" | "core" | "premium";
  descEs: string;
}

// Voces rusas Yandex (standard y core — free-tier friendly)
const YANDEX_VOICES: VoiceOption[] = [
  { id: "olga",    nameRu: "Ольга",   nameEs: "Olga",    gender: "F", tier: "standard", descEs: "Femenina · standard · clara (recomendada)" },
  { id: "zahar",   nameRu: "Захар",   nameEs: "Zajar",   gender: "M", tier: "standard", descEs: "Masculina · standard · neutra" },
  { id: "ermil",   nameRu: "Эрмиль",  nameEs: "Ermil",   gender: "M", tier: "standard", descEs: "Masculina · standard · agradable" },
  { id: "tatiana", nameRu: "Татьяна", nameEs: "Tatiana", gender: "F", tier: "standard", descEs: "Femenina · standard · clásica" },
  { id: "yulia",   nameRu: "Юлия",    nameEs: "Yulia",   gender: "F", tier: "standard", descEs: "Femenina · standard · moderna" },
  { id: "oleg",    nameRu: "Олег",    nameEs: "Oleg",    gender: "M", tier: "standard", descEs: "Masculina · standard" },
  { id: "samat",   nameRu: "Самат",   nameEs: "Samat",   gender: "M", tier: "standard", descEs: "Masculina · standard" },
  { id: "maksim",  nameRu: "Максим",  nameEs: "Maksim",  gender: "M", tier: "core",     descEs: "Masculina · core · neutra" },
  { id: "dmitri",  nameRu: "Дмитрий", nameEs: "Dmitri",  gender: "M", tier: "core",     descEs: "Masculina · core" },
  { id: "jane",    nameRu: "Джейн",   nameEs: "Jane",    gender: "F", tier: "core",     descEs: "Femenina · core · informal" },
  { id: "omazh",   nameRu: "Омаж",    nameEs: "Omach",   gender: "F", tier: "core",     descEs: "Femenina · core · agradable" },
  { id: "alyona",  nameRu: "Алёна",   nameEs: "Alyona",  gender: "F", tier: "premium",  descEs: "Femenina · PREMIUM · máxima calidad (más costosa)" },
  { id: "filipp",  nameRu: "Филипп",  nameEs: "Filipp",  gender: "M", tier: "premium",  descEs: "Masculino · PREMIUM · máxima calidad (más costoso)" },
];

// Voces chinas (fallback último recurso)
const ZAI_VOICES: VoiceOption[] = [
  { id: "xiaochen", nameRu: "小辰",   nameEs: "Xiaochen", gender: "F", tier: "standard", descEs: "Femenina china (fallback)" },
  { id: "tongtong", nameRu: "彤彤",   nameEs: "Tongtong", gender: "F", tier: "standard", descEs: "Femenina china · cálida (fallback)" },
  { id: "chuichui", nameRu: "吹吹",   nameEs: "Chuichui", gender: "F", tier: "standard", descEs: "Femenina china · animada (fallback)" },
  { id: "jam",      nameRu: "Jam",    nameEs: "Jam",      gender: "M", tier: "standard", descEs: "Masculino inglés británico (fallback)" },
];

// Google Translate TTS (single voice, free, no API key)
const GOOGLE_VOICES: VoiceOption[] = [
  { id: "google", nameRu: "Google", nameEs: "Google Translate", gender: "F", tier: "standard", descEs: "Ruso nativo · gratis · sin API key · recomendada" },
];

export function VoiceSelector() {
  const { ttsVoice, setTtsVoice, ttsSpeed, setTtsSpeed } = useSrs();
  const { play } = useTTS();
  const [open, setOpen] = useState(false);
  const [provider, setProvider] = useState<"yandex" | "google" | "zai-fallback">("google");
  const [checking, setChecking] = useState(true);

  // Check which TTS provider is active
  useEffect(() => {
    fetch("/api/tts", { method: "GET" })
      .then((r) => r.json())
      .then((data) => {
        if (data?.provider) {
          setProvider(data.provider);
          // If provider is Google and the current ttsVoice isn't "google",
          // auto-switch to "google" (the only Google voice available)
          if (data.provider === "google" && ttsVoice !== "google") {
            setTtsVoice("google");
          }
        }
      })
      .catch(() => {})
      .finally(() => setChecking(false));
  }, [ttsVoice, setTtsVoice]);

  // Pick voice list based on provider
  const voices =
    provider === "yandex" ? YANDEX_VOICES :
    provider === "google" ? GOOGLE_VOICES :
    ZAI_VOICES;
  const currentVoice = voices.find((v) => v.id === ttsVoice) ?? voices[0];
  const yandexActive = provider === "yandex";
  const googleActive = provider === "google";

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          className="gap-1.5 bg-white/[0.04] border-white/10 text-zinc-200 hover:bg-white/[0.08] hover:text-amber-300 hover:border-amber-500/30 h-9"
          suppressHydrationWarning
        >
          <Volume2 className="h-4 w-4" />
          <span className="text-xs font-medium hidden sm:inline">
            {currentVoice?.nameRu ?? "—"}
          </span>
          <ChevronDown className="h-3 w-3 opacity-60" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-72 p-3 glass-strong border-white/[0.08]" align="end">
        <div className="space-y-3">
          {/* Provider status */}
          <div className="flex items-center justify-between text-[10px]">
            <span className="text-zinc-500 uppercase tracking-label">TTS Provider</span>
            {checking ? (
              <span className="text-zinc-500">...</span>
            ) : googleActive ? (
              <Badge variant="outline" className="border-emerald-500/30 bg-emerald-500/10 text-emerald-300 text-[9px] px-1.5 py-0">
                Google · Ruso nativo · Gratis
              </Badge>
            ) : yandexActive ? (
              <Badge variant="outline" className="border-violet-500/30 bg-violet-500/10 text-violet-300 text-[9px] px-1.5 py-0">
                Yandex · Premium
              </Badge>
            ) : (
              <Badge variant="outline" className="border-amber-500/30 bg-amber-500/10 text-amber-300 text-[9px] px-1.5 py-0">
                Fallback chino
              </Badge>
            )}
          </div>

          {!yandexActive && !googleActive && !checking && (
            <div className="rounded-md bg-amber-500/[0.06] border border-amber-500/20 p-2 text-[10px] text-amber-200/80 leading-relaxed">
              Sin conexión a Google. Para activar voces rusas premium adicionales, configura <code className="text-amber-300">YANDEX_FOLDER_ID</code> y <code className="text-amber-300">YANDEX_API_KEY</code> en <code className="text-amber-300">.env.local</code>.
            </div>
          )}

          {/* Voice list */}
          <div className="space-y-1 max-h-64 overflow-y-auto custom-scroll">
            {voices.map((v) => (
              <button
                key={v.id}
                onClick={() => {
                  setTtsVoice(v.id);
                  // Preview the voice with a sample Russian phrase
                  setTimeout(() => {
                    play("Здравствуйте! Меня зовут Анна.", { voice: v.id });
                  }, 100);
                }}
                className={cn(
                  "w-full flex items-start gap-2 rounded-md px-2 py-1.5 text-left transition-colors",
                  v.id === ttsVoice
                    ? "bg-amber-500/15 border border-amber-500/30"
                    : "hover:bg-white/[0.05] border border-transparent"
                )}
              >
                <span className={cn(
                  "shrink-0 mt-0.5",
                  v.gender === "F" ? "text-rose-400" : "text-sky-400"
                )}>
                  {v.gender === "F" ? "♀" : "♂"}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <span className="font-serif text-sm text-zinc-100">{v.nameRu}</span>
                    <span className="text-[10px] text-zinc-500">{v.nameEs}</span>
                    {v.tier === "premium" && (
                      <Badge variant="outline" className="text-[8px] px-1 py-0 bg-violet-500/10 border-violet-500/30 text-violet-300">
                        PREMIUM
                      </Badge>
                    )}
                    {v.tier === "core" && (
                      <Badge variant="outline" className="text-[8px] px-1 py-0 bg-sky-500/10 border-sky-500/30 text-sky-300">
                        core
                      </Badge>
                    )}
                    {v.tier === "standard" && (
                      <Badge variant="outline" className="text-[8px] px-1 py-0 bg-emerald-500/10 border-emerald-500/30 text-emerald-300">
                        free
                      </Badge>
                    )}
                  </div>
                  <p className="text-[10px] text-zinc-500 mt-0.5 leading-snug">{v.descEs}</p>
                </div>
                {v.id === ttsVoice && (
                  <Volume2 className="h-3.5 w-3.5 text-amber-300 shrink-0 mt-1" />
                )}
              </button>
            ))}
          </div>

          {/* Speed slider (note: Google TTS doesn't support speed control) */}
          {provider !== "google" && (
            <div className="pt-2 border-t border-white/[0.06]">
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] text-zinc-500 uppercase tracking-label">
                  Velocidad
                </span>
                <span className="text-xs font-semibold text-amber-300 font-mono">{ttsSpeed.toFixed(2)}×</span>
              </div>
              <input
                type="range"
                min={0.5}
                max={1.5}
                step={0.05}
                value={ttsSpeed}
                onChange={(e) => setTtsSpeed(Number(e.target.value))}
                className="w-full h-1.5 rounded-full bg-white/[0.06] appearance-none cursor-pointer accent-amber-500"
              />
              <div className="flex justify-between text-[9px] text-zinc-600 mt-0.5">
                <span>0.5× lento</span>
                <span>1.0× normal</span>
                <span>1.5× rápido</span>
              </div>
            </div>
          )}
          {provider === "google" && (
            <div className="pt-2 border-t border-white/[0.06] text-[10px] text-zinc-500 italic">
              ℹ️ Google Translate TTS no soporta control de velocidad. Audio a velocidad natural.
            </div>
          )}
        </div>
      </PopoverContent>
    </Popover>
  );
}
