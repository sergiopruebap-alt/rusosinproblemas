"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { EscuchaRole, EscuchaVoiceId } from "@/lib/escucha-types";
import { STATIC_HOST } from "@/lib/static-host";

// Reproductor aislado para el piloto v3 de Escucha. No usa la store, no
// aplica la velocidad global y nunca recurre a speechSynthesis ni a otra voz.

const SCOPE = "escucha-v3";
const CONTENT_VERSION = 3;
// Una parte contiene ocho fragmentos y Edge las sintetiza en serie con una
// separación mínima de 3 s. Sin caché puede tardar ~45 s; un clip suelto
// tarda unos segundos. El timeout acompaña al trabajo real y mantiene el
// error visible si se agota, sin recurrir a otra voz.
const SINGLE_CLIP_TIMEOUT_MS = 30000;
const PART_CLIP_TIMEOUT_MS = 90000;
const MAX_CLIENT_CLIPS = 140;

export type EscuchaClipStatus =
  | "idle"
  | "loading"
  | "ready"
  | "playing"
  | "played"
  | "error";

export interface EscuchaClipState {
  status: EscuchaClipStatus;
  ttfaMs: number;
  provider: string | null;
  cache: "hit" | "miss" | null;
  audioRetryCount: number;
  error: string | null;
}

export interface EscuchaSegmentRequest {
  id: string;
  text: string;
  voiceId: EscuchaVoiceId;
  speakerId?: string;
  role: EscuchaRole;
}

export interface EscuchaClipRequest {
  clipKey: string;
  text?: string;
  voiceId?: EscuchaVoiceId;
  role?: EscuchaRole;
  segments?: readonly EscuchaSegmentRequest[];
  // Proveedor canónico o lista de proveedores canónicos de una parte.
  expectedProvider: string | readonly string[];
  onEnded?: () => void;
}

interface ClientClip {
  url: string;
  provider: string;
  manifest: string[];
  cache: "hit" | "miss";
  ttfaMs: number;
  fetchStartedAt: number;
}

const clientCache = new Map<string, ClientClip>();

const EMPTY_STATE: EscuchaClipState = {
  status: "idle",
  ttfaMs: 0,
  provider: null,
  cache: null,
  audioRetryCount: 0,
  error: null,
};

function expectedList(expectedProvider: string | readonly string[]): string[] {
  const values = Array.isArray(expectedProvider)
    ? [...expectedProvider]
    : [expectedProvider];
  return [...new Set(values)].sort();
}

function verifiedProvider(
  header: string | null,
  manifest: string[] | null,
  expectedProvider: string | readonly string[]
): boolean {
  if (!header) return false;
  const expected = expectedList(expectedProvider);
  if (manifest && manifest.some((provider) => !expected.includes(provider))) {
    return false;
  }
  const fromHeader = header.split("+").filter(Boolean).sort();
  return fromHeader.length > 0 && fromHeader.every((p) => expected.includes(p));
}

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
  } catch {
    // noop
  }
  audio.remove();
}

export function useEscuchaAudio() {
  const [states, setStates] = useState<Record<string, EscuchaClipState>>({});
  const controllersRef = useRef(new Map<string, AbortController>());
  const audiosRef = useRef(new Set<HTMLAudioElement>());
  const generationRef = useRef(0);
  const playTokenRef = useRef(0);
  const retryCountsRef = useRef(new Map<string, number>());

  const setClipState = useCallback(
    (clipKey: string, patch: Partial<EscuchaClipState>) => {
      setStates((current) => ({
        ...current,
        [clipKey]: { ...EMPTY_STATE, ...current[clipKey], ...patch },
      }));
    },
    []
  );

  const stopPlayback = useCallback(() => {
    playTokenRef.current += 1;
    for (const audio of audiosRef.current) removeAudio(audio);
    audiosRef.current.clear();
  }, []);

  const stop = useCallback(() => {
    stopPlayback();
    generationRef.current += 1;
    for (const controller of controllersRef.current.values()) controller.abort();
    controllersRef.current.clear();
    setStates((current) => {
      const next: Record<string, EscuchaClipState> = {};
      for (const [key, state] of Object.entries(current)) {
        next[key] =
          state.status === "loading" || state.status === "playing"
            ? { ...state, status: "idle", error: null }
            : state;
      }
      return next;
    });
  }, [stopPlayback]);

  const fetchClip = useCallback(
    async (request: EscuchaClipRequest, force = false): Promise<ClientClip | null> => {
      const { clipKey } = request;
      const expected = expectedList(request.expectedProvider);
      const cached = force ? undefined : clientCache.get(clipKey);
      if (
        cached &&
        verifiedProvider(cached.provider, cached.manifest, expected)
      ) {
        setClipState(clipKey, {
          status: "ready",
          provider: cached.provider,
          cache: "hit",
          ttfaMs: cached.ttfaMs,
          error: null,
          audioRetryCount: retryCountsRef.current.get(clipKey) ?? 0,
        });
        return cached;
      }

      // En un hosting estático no hay servidor de voz, y este modo no admite otra.
      if (STATIC_HOST) {
        setClipState(clipKey, {
          status: "error",
          error: "VOICE_UNAVAILABLE",
          audioRetryCount: retryCountsRef.current.get(clipKey) ?? 0,
        });
        return null;
      }

      const controller = new AbortController();
      controllersRef.current.set(clipKey, controller);
      const requestTimeout = request.segments?.length
        ? PART_CLIP_TIMEOUT_MS
        : SINGLE_CLIP_TIMEOUT_MS;
      let timedOut = false;
      const timeout = setTimeout(() => {
        timedOut = true;
        controller.abort();
      }, requestTimeout);
      const fetchStartedAt = performance.now();
      setClipState(clipKey, {
        status: "loading",
        error: null,
        audioRetryCount: retryCountsRef.current.get(clipKey) ?? 0,
      });

      try {
        const body: Record<string, unknown> = {
          scope: SCOPE,
          contentVersion: CONTENT_VERSION,
          clipKey,
          expectedProvider: expected,
        };
        if (request.segments?.length) {
          body.segments = request.segments.map((segment) => ({
            id: segment.id,
            text: segment.text,
            voiceId: segment.voiceId,
            speakerId: segment.speakerId,
            role: segment.role,
          }));
        } else {
          body.text = request.text;
          body.voiceId = request.voiceId ?? "svetlana";
          body.role = request.role ?? "dialogue";
        }

        const response = await fetch("/api/tts", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
          signal: controller.signal,
        });
        if (!response.ok) {
          const failure = response.headers.get("X-TTS-Failure");
          const payload = (await response.json().catch(() => ({}))) as {
            error?: string;
          };
          throw new Error(
            failure === "VOICE_UNAVAILABLE"
              ? "VOICE_UNAVAILABLE"
              : payload.error || `TTS request failed: ${response.status}`
          );
        }

        const provider = response.headers.get("X-TTS-Provider");
        let manifest: string[] | null = null;
        try {
          const rawManifest = response.headers.get("X-TTS-Manifest");
          if (rawManifest) manifest = JSON.parse(rawManifest) as string[];
        } catch {
          manifest = null;
        }
        if (!verifiedProvider(provider, manifest, expected)) {
          throw new Error("VOICE_UNAVAILABLE");
        }

        const blob = await response.blob();
        if (blob.size === 0) throw new Error("VOICE_UNAVAILABLE");
        const url = URL.createObjectURL(blob);
        const entry: ClientClip = {
          url,
          provider: provider ?? expected.join("+"),
          manifest: manifest ?? expected,
          cache: response.headers.get("X-TTS-Cache") === "hit" ? "hit" : "miss",
          ttfaMs: Math.round(performance.now() - fetchStartedAt),
          fetchStartedAt,
        };
        if (clientCache.size >= MAX_CLIENT_CLIPS) {
          const oldestKey = clientCache.keys().next().value;
          if (oldestKey) {
            const old = clientCache.get(oldestKey);
            if (old) URL.revokeObjectURL(old.url);
            clientCache.delete(oldestKey);
          }
        }
        clientCache.set(clipKey, entry);
        setClipState(clipKey, {
          status: "ready",
          provider: entry.provider,
          cache: entry.cache,
          ttfaMs: entry.ttfaMs,
          error: null,
          audioRetryCount: retryCountsRef.current.get(clipKey) ?? 0,
        });
        return entry;
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") {
          if (timedOut) {
            setClipState(clipKey, {
              status: "error",
              error: "VOICE_UNAVAILABLE",
              audioRetryCount: retryCountsRef.current.get(clipKey) ?? 0,
            });
          }
          return null;
        }
        const message =
          error instanceof Error ? error.message : "TTS playback failed";
        setClipState(clipKey, {
          status: "error",
          error: message,
          audioRetryCount: retryCountsRef.current.get(clipKey) ?? 0,
        });
        return null;
      } finally {
        clearTimeout(timeout);
        if (controllersRef.current.get(clipKey) === controller) {
          controllersRef.current.delete(clipKey);
        }
      }
    },
    [setClipState]
  );

  const ensureClip = useCallback(
    async (request: EscuchaClipRequest): Promise<boolean> => {
      const generation = generationRef.current;
      const clip = await fetchClip(request);
      return !!clip && generation === generationRef.current;
    },
    [fetchClip]
  );

  const playClip = useCallback(
    async (request: EscuchaClipRequest): Promise<boolean> => {
      const generation = generationRef.current;
      stopPlayback();
      const token = playTokenRef.current;
      const isCurrent = () =>
        token === playTokenRef.current && generation === generationRef.current;

      const clip = await fetchClip(request);
      if (!clip || !isCurrent()) return false;

      const audio = attachAudio(clip.url);
      audiosRef.current.add(audio);
      setClipState(request.clipKey, {
        status: "playing",
        provider: clip.provider,
        cache: clip.cache,
        error: null,
        audioRetryCount: retryCountsRef.current.get(request.clipKey) ?? 0,
      });

      const cleanup = () => {
        audiosRef.current.delete(audio);
        removeAudio(audio);
      };
      audio.addEventListener(
        "canplay",
        () => {
          if (!isCurrent()) return;
          const ttfaMs =
            clip.cache === "hit"
              ? 0
              : Math.max(0, Math.round(performance.now() - clip.fetchStartedAt));
          clip.ttfaMs = ttfaMs;
          setClipState(request.clipKey, { ttfaMs });
        },
        { once: true }
      );
      audio.addEventListener(
        "ended",
        () => {
          cleanup();
          if (!isCurrent()) return;
          setClipState(request.clipKey, {
            status: "played",
            audioRetryCount: retryCountsRef.current.get(request.clipKey) ?? 0,
          });
          request.onEnded?.();
        },
        { once: true }
      );
      audio.addEventListener(
        "error",
        () => {
          cleanup();
          if (!isCurrent()) return;
          setClipState(request.clipKey, {
            status: "error",
            error: "VOICE_UNAVAILABLE",
            audioRetryCount: retryCountsRef.current.get(request.clipKey) ?? 0,
          });
        },
        { once: true }
      );

      try {
        await audio.play();
        return true;
      } catch (error) {
        cleanup();
        if (!isCurrent()) return false;
        setClipState(request.clipKey, {
          status: "error",
          error:
            error instanceof DOMException && error.name === "NotAllowedError"
              ? "AUTOPLAY_BLOCKED"
              : "VOICE_UNAVAILABLE",
          audioRetryCount: retryCountsRef.current.get(request.clipKey) ?? 0,
        });
        return false;
      }
    },
    [fetchClip, setClipState, stopPlayback]
  );

  const retryClip = useCallback(
    async (request: EscuchaClipRequest): Promise<boolean> => {
      const count = (retryCountsRef.current.get(request.clipKey) ?? 0) + 1;
      retryCountsRef.current.set(request.clipKey, count);
      const old = clientCache.get(request.clipKey);
      if (old) URL.revokeObjectURL(old.url);
      clientCache.delete(request.clipKey);
      setClipState(request.clipKey, { audioRetryCount: count });
      return playClip(request);
    },
    [playClip, setClipState]
  );

  useEffect(() => {
    return () => {
      generationRef.current += 1;
      for (const controller of controllersRef.current.values()) controller.abort();
      controllersRef.current.clear();
      for (const audio of audiosRef.current) removeAudio(audio);
      audiosRef.current.clear();
    };
  }, []);

  return { states, ensureClip, playClip, retryClip, stop };
}
