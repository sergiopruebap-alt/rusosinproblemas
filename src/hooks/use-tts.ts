"use client";

import { useState, useCallback, useRef } from "react";
import { useSrs } from "@/lib/store";
import { STATIC_HOST } from "@/lib/static-host";

// ============================================================
//  Hook useTTS — reproductor de audio TTS para texto ruso.
//  Llama al endpoint /api/tts con el texto + voz + velocidad,
//  recibe un blob WAV/MP3 y lo reproduce con un <audio> oculto.
//  Cachea por (texto, voz, velocidad) en memoria del navegador.
//
//  La voz y velocidad por defecto se leen del store Zustand
//  (configurables desde la UI con el selector de voz).
//
//  Si el servidor no puede generar el audio (red, cuota, API
//  caída), se usa la voz rusa del navegador (speechSynthesis)
//  como respaldo local. Así el examen nunca se queda en silencio.
// ============================================================

interface TTSOptions {
  voice?: string;   // override; default = store.ttsVoice ("tatyana")
  speed?: number;   // override; default = store.ttsSpeed (0.9)
  onEnded?: () => void; // se llama solo cuando el audio termina de verdad
}

export type TTSProvider = "yandex" | "google" | "zai" | "browser" | "ttsmp3" | "edge";

// Telemetría mínima y aditiva: la UI de Dictado necesita saber si el audio
// efectivamente usó una voz rusa. El resto de pantallas sigue igual.
export interface TTSAudioInfo {
  provider: TTSProvider;
  russian: boolean;
}

const blobCache = new Map<string, string>(); // key -> objectURL
const MAX_BLOB_CACHE = 50;

function buildKey(text: string, voice: string, speed: number) {
  return `${text}|${voice}|${speed}`;
}

// El audio se inserta en el DOM (oculto). Algunos navegadores
// —Safari/iOS y varios WebViews— no reproducen un `new Audio()`
// que nunca se ha añadido al documento.
function attachAudio(url: string): HTMLAudioElement {
  const audio = new Audio(url);
  audio.preload = "auto";
  audio.setAttribute("playsinline", "true");
  audio.style.display = "none";
  if (typeof document !== "undefined") document.body.appendChild(audio);
  return audio;
}

function removeAudio(audio: HTMLAudioElement | null) {
  if (!audio) return;
  try {
    audio.pause();
    audio.currentTime = 0;
  } catch { /* noop */ }
  audio.remove();
}

// Carga las voces del navegador. En Chrome/Edge `getVoices()` suele
// devolver [] hasta que se dispara `voiceschanged`.
function loadVoices(): Promise<SpeechSynthesisVoice[]> {
  return new Promise((resolve) => {
    if (typeof window === "undefined" || !window.speechSynthesis) {
      resolve([]);
      return;
    }
    const synth = window.speechSynthesis;
    const current = synth.getVoices();
    if (current.length > 0) {
      resolve(current);
      return;
    }
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      synth.removeEventListener("voiceschanged", finish);
      resolve(synth.getVoices());
    };
    synth.addEventListener("voiceschanged", finish);
    // No bloquear la reproducción si el navegador nunca avisa.
    setTimeout(finish, 900);
  });
}

function pickRussianVoice(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | null {
  return (
    voices.find((v) => v.lang.toLowerCase().startsWith("ru")) ??
    voices.find((v) => /russian|русск/i.test(v.name)) ??
    null
  );
}

// Respaldo local: voz rusa del sistema operativo/navegador.
// No se ofrece en el selector: las voces del sistema suenan desigual.
// Solo se usa si el servidor TTS falla, para no dejar la pregunta muda.
async function speakWithBrowser(
  text: string,
  speed: number,
  preferredVoiceId?: string,
  onEnded?: () => void
): Promise<boolean> {
  if (typeof window === "undefined" || !window.speechSynthesis) {
    throw new Error("BROWSER_TTS_UNAVAILABLE");
  }
  const synth = window.speechSynthesis;
  synth.cancel();
  const voices = await loadVoices();
  const voice =
    voices.find((candidate) => (candidate.voiceURI || candidate.name) === preferredVoiceId) ??
    pickRussianVoice(voices);

  await new Promise<void>((resolve, reject) => {
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "ru-RU";
    utter.rate = Math.max(0.5, Math.min(2, speed));
    if (voice) utter.voice = voice;

    let settled = false;
    const timer = setTimeout(() => {
      if (settled) return;
      settled = true;
      // Si el navegador no dispara `onend`, no dejamos el botón
      // girando para siempre y contamos la duración estimada como fin.
      resolve();
      onEnded?.();
    }, Math.max(5000, text.length * 140));

    const done = () => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      resolve();
    };
    const fail = (ev: SpeechSynthesisErrorEvent) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      reject(new Error(ev.error || "BROWSER_TTS_FAILED"));
    };

    utter.onend = () => {
      done();
      onEnded?.();
    };
    utter.onerror = fail;
    synth.speak(utter);
  });

  return !!voice;
}

export function useTTS() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [audioInfo, setAudioInfo] = useState<TTSAudioInfo | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const browserTTSRef = useRef(false);
  const playTokenRef = useRef(0);
  const { ttsVoice, ttsSpeed } = useSrs();

  const play = useCallback(
    async (text: string, opts: TTSOptions = {}) => {
      const requestedVoice = opts.voice ?? ttsVoice ?? "tatyana";
      // Un valor guardado por una versión anterior del selector (browser:...)
      // se normaliza a Tatyana: el audio siempre viene del servidor ruso.
      const voice = requestedVoice.startsWith("browser:") ? "tatyana" : requestedVoice;
      const speed = opts.speed ?? ttsSpeed ?? 0.9;
      if (!text.trim()) return null;

      const token = ++playTokenRef.current;
      const isCurrent = () => playTokenRef.current === token;
      const notifyEnded = () => {
        if (isCurrent()) opts.onEnded?.();
      };

      const key = buildKey(text, voice, speed);
      let info: TTSAudioInfo | null = null;
      let provider: TTSProvider = "google";

      setError(null);
      setAudioInfo(null);

      // Detener cualquier reproducción anterior (servidor o navegador).
      if (browserTTSRef.current && typeof window !== "undefined") {
        window.speechSynthesis.cancel();
        browserTTSRef.current = false;
      }
      removeAudio(audioRef.current);
      audioRef.current = null;

      try {
        // En un hosting estático no hay servidor de voz: se va directo a la del navegador.
        if (STATIC_HOST) throw new Error("TTS_SERVERLESS");
        let url = blobCache.get(key);
        if (!url) {
          setLoading(true);
          const res = await fetch("/api/tts", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ text, voice, speed }),
          });
          if (!res.ok) {
            const errBody = await res.json().catch(() => ({}));
            throw new Error(errBody.error || `TTS request failed: ${res.status}`);
          }
          const providerHeader = res.headers.get("X-TTS-Provider");
          if (
            providerHeader === "yandex" ||
            providerHeader === "zai" ||
            providerHeader === "ttsmp3" ||
            providerHeader === "edge"
          ) {
            provider = providerHeader;
          }
          const blob = await res.blob();
          url = URL.createObjectURL(blob);
          if (blobCache.size >= MAX_BLOB_CACHE) {
            // Evict oldest entry
            const firstKey = blobCache.keys().next().value;
            if (firstKey) {
              const oldUrl = blobCache.get(firstKey);
              if (oldUrl) URL.revokeObjectURL(oldUrl);
              blobCache.delete(firstKey);
            }
          }
          blobCache.set(key, url);
        }

        const audio = attachAudio(url);
        audioRef.current = audio;
        const cleanup = () => {
          audio.remove();
          if (audioRef.current === audio) audioRef.current = null;
        };
        audio.addEventListener("ended", () => {
          cleanup();
          notifyEnded();
        }, { once: true });
        audio.addEventListener("error", cleanup, { once: true });
        await audio.play();
        info = { provider, russian: provider !== "zai" };
        setAudioInfo(info);
      } catch (e) {
        // El elemento ya no sirve para este intento; el siguiente crea otro.
        removeAudio(audioRef.current);
        audioRef.current = null;

        // El autoplay bloqueado no es un fallo del TTS: el audio existe,
        // pero el navegador exige un clic del usuario para reproducirlo.
        if (e instanceof DOMException && e.name === "NotAllowedError") {
          setError("AUTOPLAY_BLOCKED");
          setAudioInfo(null);
        } else if (e instanceof DOMException && e.name === "AbortError") {
          // Otra reproducción tomó el relevo; no es un error visible.
          setAudioInfo(null);
        } else {
          // El servidor falló (red, proveedor caído, etc.). Usamos la
          // voz rusa local del navegador para no dejar la pregunta muda.
          try {
            browserTTSRef.current = true;
            const hasRussianVoice = await speakWithBrowser(text, speed, undefined, notifyEnded);
            info = { provider: "browser", russian: hasRussianVoice };
            setAudioInfo(info);
            setError(null);
          } catch {
            setAudioInfo(null);
            const msg = e instanceof Error ? e.message : "TTS playback failed";
            setError(msg);
            console.error("useTTS error:", msg);
          } finally {
            browserTTSRef.current = false;
          }
        }
      } finally {
        setLoading(false);
      }
      return info;
    },
    [ttsVoice, ttsSpeed]
  );

  const stop = useCallback(() => {
    playTokenRef.current += 1;
    removeAudio(audioRef.current);
    audioRef.current = null;
    setAudioInfo(null);
    if (browserTTSRef.current && typeof window !== "undefined") {
      window.speechSynthesis.cancel();
      browserTTSRef.current = false;
    }
  }, []);

  return { play, stop, loading, error, audioInfo, voice: ttsVoice, speed: ttsSpeed };
}
