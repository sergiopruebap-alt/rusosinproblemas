"use client";

import { useState, useCallback, useRef } from "react";
import { useSrs } from "@/lib/store";

// ============================================================
//  Hook useTTS — reproductor de audio TTS para texto ruso.
//  Llama al endpoint /api/tts con el texto + voz + velocidad,
//  recibe un blob WAV/MP3 y lo reproduce con un <audio> oculto.
//  Cachea por (texto, voz, velocidad) en memoria del navegador.
//
//  La voz y velocidad por defecto se leen del store Zustand
//  (configurables desde la UI con el selector de voz).
// ============================================================

interface TTSOptions {
  voice?: string;   // override; default = store.ttsVoice ("olga")
  speed?: number;   // override; default = store.ttsSpeed (0.9)
}

const blobCache = new Map<string, string>(); // key -> objectURL
const MAX_BLOB_CACHE = 50;

function buildKey(text: string, voice: string, speed: number) {
  return `${text}|${voice}|${speed}`;
}

export function useTTS() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const { ttsVoice, ttsSpeed } = useSrs();

  const play = useCallback(
    async (text: string, opts: TTSOptions = {}) => {
      const voice = opts.voice ?? ttsVoice ?? "olga";
      const speed = opts.speed ?? ttsSpeed ?? 0.9;
      if (!text.trim()) return;

      const key = buildKey(text, voice, speed);

      setError(null);

      try {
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

        // Stop any currently playing audio
        if (audioRef.current) {
          audioRef.current.pause();
          audioRef.current.currentTime = 0;
        }

        const audio = new Audio(url);
        audioRef.current = audio;
        await audio.play();
      } catch (e) {
        const msg = e instanceof Error ? e.message : "TTS playback failed";
        setError(msg);
        console.error("useTTS error:", msg);
      } finally {
        setLoading(false);
      }
    },
    [ttsVoice, ttsSpeed]
  );

  const stop = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  }, []);

  return { play, stop, loading, error, voice: ttsVoice, speed: ttsSpeed };
}

