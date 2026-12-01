"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { Mic, MicOff, Loader2, CheckCircle2, XCircle, Volume2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLang, t } from "@/lib/i18n";
import { cn } from "@/lib/utils";

// ---- Web Speech API minimal typing (not in standard lib.dom) ----
interface SRAlternative { transcript: string; confidence: number; }
interface SRResult { 0: SRAlternative; length: number; isFinal: boolean; [index: number]: SRAlternative; }
interface SRResultList { length: number; [index: number]: SRResult; }
interface SREvent extends Event { resultIndex: number; results: SRResultList; }
interface SRErrorEvent extends Event { error: string; message: string; }
interface SpeechRecognitionLike extends EventTarget {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  start: () => void;
  stop: () => void;
  abort: () => void;
  onresult: ((ev: SREvent) => void) | null;
  onerror: ((ev: SRErrorEvent) => void) | null;
  onend: (() => void) | null;
  onstart: (() => void) | null;
}
type SRConstructor = new () => SpeechRecognitionLike;

function getRecognition(): SRConstructor | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as {
    SpeechRecognition?: SRConstructor;
    webkitSpeechRecognition?: SRConstructor;
  };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

// Pide permiso de micrófono de forma explícita antes de iniciar
// SpeechRecognition. Así el navegador muestra el prompt en el momento
// del clic y podemos distinguir «permiso denegado» de «sin micrófono».
async function ensureMicrophone(): Promise<void> {
  if (!navigator.mediaDevices?.getUserMedia) return;
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  stream.getTracks().forEach((track) => track.stop());
}

function micErrorMessage(error: unknown, lang: "es" | "en"): string {
  const name = error instanceof DOMException ? error.name : "";
  if (name === "NotAllowedError" || name === "SecurityError") {
    return t("voicePermissionDenied", lang);
  }
  if (name === "NotFoundError" || name === "DevicesNotFoundError") {
    return t("voiceNoMicrophone", lang);
  }
  if (name === "NotReadableError" || name === "TrackStartError") {
    return t("voiceMicBusy", lang);
  }
  return t("voiceErrorGeneric", lang);
}

function recognitionErrorMessage(code: string, lang: "es" | "en"): string | null {
  if (code === "aborted") return null;
  if (code === "not-allowed" || code === "service-not-allowed") {
    return t("voicePermissionDenied", lang);
  }
  if (code === "audio-capture") return t("voiceAudioCapture", lang);
  if (code === "network") return t("voiceNetworkError", lang);
  if (code === "no-speech") return t("voiceNoMatch", lang);
  return t("voiceErrorGeneric", lang);
}

// Normalize a Russian string for comparison:
// lowercase, strip punctuation, collapse spaces, keep Cyrillic letters.
function normalize(s: string): string {
  return s
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, " ")   // keep letters, digits, spaces
    .replace(/ё/g, "е")                  // ё ≈ е for tolerance
    .replace(/\s+/g, " ")
    .trim();
}

// Native Russian speaking speed: ~13-15 chars/sec for continuous speech.
// We use 0.08 sec/char (tight — forces native pace) + 1.5s reaction buffer.
// This challenges the learner to speak at Russian-native rhythm, not learner pace.
// Clamped to [3, 15] seconds.
//
// Examples:
//   "Здравствуйте!" (12 chars) → 3 seg  (single word, tight)
//   20-char phrase            → 4 seg
//   40-char phrase            → 5 seg
//   60-char phrase            → 7 seg
//   80-char phrase            → 8 seg
function durationFor(target: string): number {
  const len = target.trim().length;
  return Math.min(15, Math.max(3, Math.ceil(len * 0.08) + 2));
}

interface VoiceInputProps {
  /** The correct Russian phrase the user must say. */
  target: string;
  /** Called when recognition finishes. isCorrect=true if transcript matches target. */
  onResult: (transcript: string, isCorrect: boolean) => void;
  /** Optional: re-mount key to reset state when the question changes. */
  resetKey?: string | number;
  /** Compact mode (smaller button) for inline use. */
  compact?: boolean;
  /** Show a self-assessment fallback when the microphone is denied or unavailable. */
  allowSelfAssessment?: boolean;
}

type Phase = "idle" | "requesting" | "arming" | "listening" | "processing" | "done";

export function VoiceInput({ target, onResult, resetKey, compact, allowSelfAssessment = false }: VoiceInputProps) {
  const { lang } = useLang();
  const [phase, setPhase] = useState<Phase>("idle");
  const [transcript, setTranscript] = useState("");
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [selfAssessed, setSelfAssessed] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [countdown, setCountdown] = useState(0);
  const [micPermission, setMicPermission] = useState<PermissionState | "unknown">("unknown");

  const recRef = useRef<SpeechRecognitionLike | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const watchdogRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const finalTranscriptRef = useRef("");
  const finishedRef = useRef(false);
  const attemptRef = useRef(0);

  const duration = durationFor(target);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      attemptRef.current += 1;
      if (timerRef.current) clearInterval(timerRef.current);
      if (watchdogRef.current) clearTimeout(watchdogRef.current);
      try { recRef.current?.abort(); } catch { /* noop */ }
    };
  }, []);

  // Estado del permiso de micrófono para avisar antes de intentar hablar.
  useEffect(() => {
    let active = true;
    let status: PermissionStatus | null = null;
    if (!navigator.permissions?.query) return;
    navigator.permissions
      .query({ name: "microphone" as PermissionName })
      .then((s) => {
        if (!active) return;
        status = s;
        setMicPermission(s.state);
        s.onchange = () => setMicPermission(s.state);
      })
      .catch(() => { /* el navegador no expone este permiso */ });
    return () => {
      active = false;
      if (status) status.onchange = null;
    };
  }, []);

  // Reset state when the question changes (resetKey changes)
  useEffect(() => {
    attemptRef.current += 1;
    setPhase("idle");
    setTranscript("");
    setIsCorrect(null);
    setSelfAssessed(false);
    setError(null);
    setCountdown(0);
    finalTranscriptRef.current = "";
    finishedRef.current = false;
    try { recRef.current?.abort(); } catch { /* noop */ }
    if (timerRef.current) { clearInterval(timerRef.current); timerRef.current = null; }
    if (watchdogRef.current) { clearTimeout(watchdogRef.current); watchdogRef.current = null; }
  }, [resetKey]);

  const finish = useCallback((raw: string) => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    if (timerRef.current) { clearInterval(timerRef.current); timerRef.current = null; }
    if (watchdogRef.current) { clearTimeout(watchdogRef.current); watchdogRef.current = null; }
    try { recRef.current?.stop(); } catch { /* noop */ }

    const clean = normalize(raw);
    const tgt = normalize(target);
    // Match if the transcript equals the target, or CONTAINS it
    // (user may have added particles like "ну", "значит").
    const correct = clean.length > 0 && (clean === tgt || clean.includes(tgt) || tgt.includes(clean));
    setTranscript(raw);
    setIsCorrect(correct);
    setPhase("done");
    onResult(raw, correct);
  }, [target, onResult]);

  const start = useCallback(async () => {
    const Ctor = getRecognition();
    if (!Ctor) {
      setError(t("voiceNotSupported", lang));
      setPhase("idle");
      return;
    }

    // Fresh state
    const attempt = ++attemptRef.current;
    setError(null);
    setTranscript("");
    setIsCorrect(null);
    setSelfAssessed(false);
    finalTranscriptRef.current = "";
    finishedRef.current = false;

    try { recRef.current?.abort(); } catch { /* noop */ }
    if (timerRef.current) { clearInterval(timerRef.current); timerRef.current = null; }

    // Preflight: pide permiso real de micrófono. Sin esto, algunos
    // navegadores dejan SpeechRecognition colgado sin emitir error.
    setPhase("requesting");
    try {
      await ensureMicrophone();
      setMicPermission("granted");
    } catch (e) {
      if (attempt !== attemptRef.current) return;
      if (e instanceof DOMException && (e.name === "NotAllowedError" || e.name === "SecurityError")) {
        setMicPermission("denied");
      }
      setError(micErrorMessage(e, lang));
      setPhase("idle");
      setCountdown(0);
      return;
    }
    if (attempt !== attemptRef.current) return;

    const rec = new Ctor();
    recRef.current = rec;
    rec.lang = "ru-RU";
    rec.continuous = false;
    rec.interimResults = false;
    rec.maxAlternatives = 1;

    rec.onstart = () => {
      if (watchdogRef.current) { clearTimeout(watchdogRef.current); watchdogRef.current = null; }
      setPhase("listening");
      setCountdown(duration);
      // Countdown timer
      timerRef.current = setInterval(() => {
        setCountdown((c) => {
          if (c <= 1) {
            // Time's up — stop recognition; onend will fire finish if no result
            if (timerRef.current) { clearInterval(timerRef.current); timerRef.current = null; }
            try { rec.stop(); } catch { /* noop */ }
            return 0;
          }
          return c - 1;
        });
      }, 1000);
    };

    rec.onresult = (ev: SREvent) => {
      let txt = "";
      for (let i = ev.resultIndex; i < ev.results.length; i++) {
        txt += ev.results[i][0].transcript;
      }
      finalTranscriptRef.current = txt;
      finish(txt);
    };

    rec.onerror = (ev: SRErrorEvent) => {
      if (finishedRef.current) return;
      if (watchdogRef.current) { clearTimeout(watchdogRef.current); watchdogRef.current = null; }
      if (timerRef.current) { clearInterval(timerRef.current); timerRef.current = null; }
      const message = recognitionErrorMessage(ev.error, lang);
      if (message) setError(message);
      setPhase("idle");
      setCountdown(0);
    };

    rec.onend = () => {
      if (watchdogRef.current) { clearTimeout(watchdogRef.current); watchdogRef.current = null; }
      if (timerRef.current) { clearInterval(timerRef.current); timerRef.current = null; }
      // If recognition ended without a result, finish with whatever we have.
      if (!finishedRef.current) {
        if (finalTranscriptRef.current.trim()) {
          finish(finalTranscriptRef.current);
        } else {
          setError(t("voiceNoMatch", lang));
          setPhase("idle");
          setCountdown(0);
        }
      }
    };

    // Brief arming phase so the user sees the button react before listening starts
    setPhase("arming");
    setCountdown(duration);
    try {
      rec.start();
      // Algunos WebViews nunca disparan `onstart`: sin este watchdog
      // el botón se queda «Escuchando…» para siempre.
      if (watchdogRef.current) clearTimeout(watchdogRef.current);
      watchdogRef.current = setTimeout(() => {
        if (attempt !== attemptRef.current || finishedRef.current) return;
        try { rec.abort(); } catch { /* noop */ }
        setError(t("voiceStartTimeout", lang));
        setPhase("idle");
        setCountdown(0);
      }, 2500);
    } catch (e) {
      setError(micErrorMessage(e, lang));
      setPhase("idle");
      setCountdown(0);
    }
  }, [duration, finish, lang]);

  const cancel = useCallback(() => {
    attemptRef.current += 1;
    if (timerRef.current) { clearInterval(timerRef.current); timerRef.current = null; }
    if (watchdogRef.current) { clearTimeout(watchdogRef.current); watchdogRef.current = null; }
    try { recRef.current?.abort(); } catch { /* noop */ }
    finishedRef.current = true;
    setPhase("idle");
    setCountdown(0);
  }, []);

  // Salida de emergencia cuando el micrófono está bloqueado o el
  // navegador no soporta reconocimiento. No sustituye la práctica
  // oral: solo permite continuar y deja claro que fue autoevaluación.
  const selfAssess = useCallback(() => {
    if (!allowSelfAssessment) return;
    finishedRef.current = true;
    if (timerRef.current) { clearInterval(timerRef.current); timerRef.current = null; }
    if (watchdogRef.current) { clearTimeout(watchdogRef.current); watchdogRef.current = null; }
    try { recRef.current?.abort(); } catch { /* noop */ }
    setSelfAssessed(true);
    setTranscript(target);
    setIsCorrect(true);
    setError(null);
    setCountdown(0);
    setPhase("done");
    onResult(target, true);
  }, [allowSelfAssessment, target, onResult]);

  const selfAssessBlock = allowSelfAssessment ? (
    <div className="w-full rounded-lg border border-amber-500/25 bg-amber-500/[0.05] p-3 text-center">
      <p className="mb-2 text-[11px] leading-relaxed text-amber-100/75">
        {t("voiceSelfAssessHint", lang)}
      </p>
      <Button
        variant="outline"
        size="sm"
        onClick={selfAssess}
        className="border-amber-500/30 bg-amber-500/10 text-amber-200 hover:bg-amber-500/20"
      >
        <CheckCircle2 className="h-3.5 w-3.5 mr-1.5" />
        {t("voiceSelfAssess", lang)}
      </Button>
    </div>
  ) : null;

  // ---- Render ----
  const supported = typeof window !== "undefined" && !!getRecognition();

  if (!supported && phase === "idle") {
    return (
      <div className="flex w-full flex-col items-center gap-2">
        <Button
          variant="outline"
          size={compact ? "sm" : "default"}
          disabled
          className="border-white/[0.08] text-zinc-500"
        >
          <MicOff className="h-4 w-4 mr-2" />
          {t("voiceNotSupported", lang)}
        </Button>
        {selfAssessBlock}
      </div>
    );
  }

  // Permission prompt state: avoid showing a countdown before mic access.
  if (phase === "requesting") {
    return (
      <div className="flex flex-col items-center gap-3 py-2">
        <Loader2 className="h-8 w-8 animate-spin text-amber-300" />
        <div className="text-sm text-amber-200/90 text-center">
          {t("voiceRequesting", lang)}
        </div>
        <Button variant="ghost" size="sm" onClick={cancel} className="text-zinc-500 hover:text-rose-300">
          ✕ {lang === "es" ? "Cancelar" : "Cancel"}
        </Button>
      </div>
    );
  }

  // Listening state: big circular countdown
  if (phase === "listening" || phase === "arming") {
    const pct = phase === "listening" ? (countdown / duration) * 100 : 100;
    const circ = 2 * Math.PI * 26;
    const dash = (pct / 100) * circ;
    return (
      <div className="flex flex-col items-center gap-3">
        <div className="relative h-16 w-16">
          <svg className="h-16 w-16 -rotate-90" viewBox="0 0 64 64">
            <circle cx="32" cy="32" r="26" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="4" />
            <circle
              cx="32" cy="32" r="26" fill="none"
              stroke="rgb(245 158 11)" strokeWidth="4" strokeLinecap="round"
              strokeDasharray={`${dash} ${circ}`}
              className="transition-[stroke-dasharray] duration-1000 ease-linear"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="font-mono text-lg font-semibold text-amber-300">
              {phase === "arming" ? duration : countdown}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-2 text-sm text-amber-300">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75 animate-ping" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-rose-500" />
          </span>
          {t("voiceListening", lang)}
        </div>
        <Button variant="ghost" size="sm" onClick={cancel} className="text-zinc-500 hover:text-rose-300">
          ✕ {lang === "es" ? "Cancelar" : "Cancel"}
        </Button>
      </div>
    );
  }

  // Done state: show transcript + correctness
  if (phase === "done") {
    return (
      <div className={cn(
        "rounded-lg border p-4 text-center",
        selfAssessed
          ? "border-amber-500/40 bg-amber-500/[0.08]"
          : isCorrect
            ? "border-emerald-500/40 bg-emerald-500/[0.08]"
            : "border-rose-500/40 bg-rose-500/[0.08]"
      )}>
        <div className="flex items-center justify-center gap-2 mb-2">
          {selfAssessed ? (
            <CheckCircle2 className="h-5 w-5 text-amber-400" />
          ) : isCorrect ? (
            <CheckCircle2 className="h-5 w-5 text-emerald-400" />
          ) : (
            <XCircle className="h-5 w-5 text-rose-400" />
          )}
          <span className={cn(
            "font-medium",
            selfAssessed ? "text-amber-300" : isCorrect ? "text-emerald-300" : "text-rose-300"
          )}>
            {selfAssessed
              ? t("voiceSelfAssessDone", lang)
              : isCorrect
                ? (lang === "es" ? "¡Correcto!" : "Correct!")
                : (lang === "es" ? "Incorrecto" : "Incorrect")}
          </span>
        </div>
        <div className="text-xs text-zinc-500 mb-1 uppercase tracking-label">
          {selfAssessed ? (lang === "es" ? "Frase marcada" : "Phrase marked") : t("voiceSaid", lang)}
        </div>
        <div className="font-serif text-lg text-zinc-100 mb-2">
          «{transcript || "—"}»
        </div>
        {selfAssessed ? (
          <div className="text-xs text-amber-100/70">{t("voiceSelfAssessDoneHint", lang)}</div>
        ) : !isCorrect && (
          <div className="text-xs text-zinc-500">
            {lang === "es" ? "Correcto:" : "Correct:"}{" "}
            <span className="font-serif text-zinc-300">«{target}»</span>
          </div>
        )}
        <Button variant="ghost" size="sm" onClick={start} className="mt-3 text-zinc-400 hover:text-amber-300">
          <Volume2 className="h-3.5 w-3.5 mr-1.5" />
          {t("voiceTryAgain", lang)}
        </Button>
      </div>
    );
  }

  // Idle: mic button + hint
  return (
    <div className="flex w-full flex-col items-center gap-2">
      {micPermission === "denied" && (
        <div className="w-full rounded-lg border border-rose-500/30 bg-rose-500/[0.06] p-3 text-left">
          <div className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-rose-200">
            <MicOff className="h-3.5 w-3.5" />
            {t("voicePermissionDeniedTitle", lang)}
          </div>
          <p className="text-[11px] leading-relaxed text-rose-100/80">
            {t("voicePermissionDenied", lang)}
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={start}
              className="border-rose-400/30 bg-rose-500/10 text-rose-100 hover:bg-rose-500/20"
            >
              {t("voicePermissionRetry", lang)}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => window.location.reload()}
              className="text-zinc-400 hover:text-amber-300"
            >
              {t("voicePermissionReload", lang)}
            </Button>
          </div>
        </div>
      )}
      {error && (
        <div className="w-full text-xs text-rose-400">{error}</div>
      )}
      {(micPermission === "denied" || !!error || !supported) && selfAssessBlock}
      <Button
        variant="outline"
        size={compact ? "sm" : "default"}
        onClick={start}
        className="border-amber-500/30 bg-amber-500/[0.06] text-amber-300 hover:bg-amber-500/[0.12] hover:border-amber-500/50"
      >
        <Mic className="h-4 w-4 mr-2" />
        {t("voiceSpeak", lang)}
        <span className="ml-2 text-[10px] text-zinc-500 font-mono">
          {duration}{t("voiceCountdown", lang)}
        </span>
      </Button>
      <div className="text-[10px] text-zinc-500">
        {t("voiceHint", lang)}
      </div>
    </div>
  );
}
