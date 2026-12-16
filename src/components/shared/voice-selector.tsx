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
import { useLang } from "@/lib/i18n";
import { useTTS } from "@/hooks/use-tts";
import { STATIC_HOST } from "@/lib/static-host";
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
  gender: "M" | "F" | "X";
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
  { id: "google", nameRu: "Google", nameEs: "Google Translate", gender: "F", tier: "standard", descEs: "Ruso nativo · gratis · sin API key" },
];

// Amazon Polly servido por ttsMP3 (gratis, sin clave, voces rusas reales).
// Maxim aporta la voz masculina que el navegador no garantizaba.
const POLLY_VOICES: VoiceOption[] = [
  { id: "maxim", nameRu: "Максим", nameEs: "Amazon Polly", gender: "M", tier: "standard", descEs: "Masculina rusa · gratis · sin API key" },
  { id: "tatyana", nameRu: "Татьяна", nameEs: "Amazon Polly", gender: "F", tier: "standard", descEs: "Femenina rusa · gratis · sin API key" },
];

// Microsoft Edge TTS: voces neuronales rusas gratuitas, sin clave.
const EDGE_VOICES: VoiceOption[] = [
  { id: "dmitry", nameRu: "Дмитрий", nameEs: "Microsoft Edge", gender: "M", tier: "standard", descEs: "Masculina rusa neural · gratis · sin API key" },
  { id: "svetlana", nameRu: "Светлана", nameEs: "Microsoft Edge", gender: "F", tier: "standard", descEs: "Femenina rusa neural · gratis · sin API key" },
];

export function VoiceSelector() {
  const { lang } = useLang();
  const { ttsVoice, setTtsVoice, ttsSpeed, setTtsSpeed } = useSrs();
  const { play } = useTTS();
  const [open, setOpen] = useState(false);
  const [provider, setProvider] = useState<"yandex" | "google" | "zai-fallback">("google");
  // En un hosting estático no hay nada que consultar: nunca queda «comprobando».
  const [checking, setChecking] = useState(!STATIC_HOST);

  // Check which TTS provider is active
  useEffect(() => {
    // En un hosting estático no hay servidor de voz que consultar.
    if (STATIC_HOST) return;
    fetch("/api/tts", { method: "GET" })
      .then((r) => r.json())
      .then((data) => {
        if (data?.provider) setProvider(data.provider);
        const available: string[] = Array.isArray(data?.availableVoices) ? data.availableVoices : [];
        const fallbackVoice = typeof data?.defaultVoice === "string" ? data.defaultVoice : "tatyana";
        // Migrate stale browser voices and any voice that is no longer offered.
        if (available.length > 0 && !available.includes(ttsVoice)) {
          setTtsVoice(fallbackVoice);
        }
      })
      .catch(() => {})
      .finally(() => setChecking(false));
  }, [ttsVoice, setTtsVoice]);

  // Yandex/Google/ZAI define the base list; Polly and Edge are always available.
  const baseVoices =
    provider === "yandex" ? [...YANDEX_VOICES, ...GOOGLE_VOICES] :
    provider === "google" ? GOOGLE_VOICES :
    [...ZAI_VOICES, ...GOOGLE_VOICES];
  const voices = [...baseVoices, ...POLLY_VOICES, ...EDGE_VOICES];
  // En un hosting estático suena la voz del dispositivo, no una de la lista.
  const currentVoice = STATIC_HOST
    ? { id: "device", nameRu: lang === "es" ? "Del dispositivo" : "Device", nameEs: "", gender: "X" as const, tier: "standard" as const, descEs: "" }
    : voices.find((v) => v.id === ttsVoice) ?? voices[0];
  const yandexActive = provider === "yandex";
  const googleActive = provider === "google";
  const pollyActive = POLLY_VOICES.some((v) => v.id === ttsVoice);
  const edgeActive = EDGE_VOICES.some((v) => v.id === ttsVoice);
  // La voz del navegador sí respeta la velocidad.
  const speedSupported = STATIC_HOST || (provider !== "google" && !pollyActive && !edgeActive && ttsVoice !== "google");

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          className="gap-1.5 bg-white/[0.04] border-white/10 text-zinc-200 hover:bg-white/[0.08] hover:text-amber-300 hover:border-amber-500/30 h-9"
          // El nombre de la voz se oculta por debajo de `lg` (no cabía junto al título):
          // el botón conserva su nombre accesible.
          aria-label={`${lang === "es" ? "Voz" : "Voice"}: ${currentVoice?.nameRu ?? "—"}`}
          suppressHydrationWarning
        >
          <Volume2 className="h-4 w-4" />
          <span className="text-xs font-medium hidden lg:inline">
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
            ) : STATIC_HOST ? (
              <Badge variant="outline" className="border-zinc-500/30 bg-white/[0.04] text-zinc-300 text-[9px] px-1.5 py-0">
                Voz del dispositivo
              </Badge>
            ) : edgeActive ? (
              <Badge variant="outline" className="border-indigo-500/30 bg-indigo-500/10 text-indigo-300 text-[9px] px-1.5 py-0">
                Microsoft Edge · Ruso neural · Gratis
              </Badge>
            ) : pollyActive ? (
              <Badge variant="outline" className="border-sky-500/30 bg-sky-500/10 text-sky-300 text-[9px] px-1.5 py-0">
                Amazon Polly · Ruso nativo · Gratis
              </Badge>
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

          {!yandexActive && !googleActive && !pollyActive && !edgeActive && !checking && (
            <div className="rounded-md bg-amber-500/[0.06] border border-amber-500/20 p-2 text-[10px] text-amber-200/80 leading-relaxed">
              Sin conexión a Google. Para activar voces rusas premium adicionales, configura <code className="text-amber-300">YANDEX_FOLDER_ID</code> y <code className="text-amber-300">YANDEX_API_KEY</code> en <code className="text-amber-300">.env.local</code>.
            </div>
          )}

          {/* Voice list. En un hosting estático no hay voces de servidor que elegir. */}
          {STATIC_HOST ? (
            <div className="rounded-md bg-white/[0.04] border border-white/10 p-2 text-[10px] text-zinc-400 leading-relaxed">
              {lang === "es"
                ? "La versión web no tiene servidor de voz: suena la voz rusa del dispositivo. Si no se oye, instala una voz rusa en los ajustes de idioma del sistema."
                : "The web version has no voice server: it plays the device's Russian voice. If it stays silent, install a Russian voice in the system language settings."}
            </div>
          ) : (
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
                  v.gender === "F" ? "text-rose-400" : v.gender === "M" ? "text-sky-400" : "text-zinc-400"
                )}>
                  {v.gender === "F" ? "♀" : v.gender === "M" ? "♂" : "•"}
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
          )}

          {/* Speed slider: Google, Polly and Edge endpoints do not expose speed control */}
          {speedSupported && (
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
          {ttsVoice === "google" && (
            <div className="pt-2 border-t border-white/[0.06] text-[10px] text-zinc-500 italic">
              ℹ️ Google Translate TTS solo ofrece una voz rusa femenina y no controla la velocidad. Para masculina, elige «Дмитрий» (Edge neural) o «Максим» (Amazon Polly).
            </div>
          )}
        </div>
      </PopoverContent>
    </Popover>
  );
}
