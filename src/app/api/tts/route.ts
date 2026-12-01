import { NextRequest, NextResponse } from "next/server";
import { createHash } from "node:crypto";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import {
  escuchaProviderForVoice,
  escuchaVoiceForRole,
  type EscuchaRole,
  type EscuchaVoiceId,
} from "../../../lib/escucha-types";

// ============================================================
//  TTS API — /api/tts
//  POST body: { text: string, voice?: string, speed?: number }
//  Returns: audio/mp3 (Yandex) or audio/wav (fallback) binary
//
//  Provider priority:
//   1. Yandex SpeechKit (if YANDEX_FOLDER_ID + YANDEX_API_KEY set in env)
//      — Native Russian voices (Ольга, Захар, Эрмиль, Татьяна...)
//      — Standard voices are free-tier friendly (welcome credits)
//   2. Google Translate TTS (free, no key, female Russian voice)
//   3. ttsMP3 / Amazon Polly (free web endpoint, no key)
//      — Maxim (male) and Tatyana (female) Russian voices
//   4. Microsoft Edge TTS (free, no key, Russian neural voices)
//      — Dmitry (male) and Svetlana (female)
//   5. z-ai-web-dev-sdk fallback (last resort, Chinese voices)
//
//  Cache results in memory (Map text+voice+speed -> buffer)
//  to avoid regenerating the same audio repeatedly.
// ============================================================

// --- Yandex configuration from env ---
const YANDEX_FOLDER_ID = process.env.YANDEX_FOLDER_ID;
const YANDEX_API_KEY = process.env.YANDEX_API_KEY;
const YANDEX_ENDPOINT = "https://tts.api.cloud.yandex.net/speech/v1/tts:synthesize";

// Whether Yandex is configured
const YANDEX_AVAILABLE = !!(YANDEX_FOLDER_ID && YANDEX_API_KEY);

// --- Voice mapping ---
// Yandex Russian standard (free-tier friendly) voices
// These are the standard/core voices — cheaper per character than premium (Алёна, Филипп)
// while still being native Russian speakers with good quality.
const YANDEX_VOICES = new Set([
  "olga",    // Ольга — female, standard, clear (DEFAULT)
  "zahar",   // Захар — male, standard, neutral
  "ermil",   // Эрмиль — male, standard, friendly
  "tatiana", // Татьяна — female, standard
  "yulia",   // Юлия — female, standard (newer)
  "alyona",  // Алёна — female, PREMIUM (more expensive, but best quality)
  "filipp",  // Филипп — male, PREMIUM
  "maksim",  // Максим — male, core
  "jane",    // Джейн — female, core, informal
  "omazh",   // Омаж — female, core, pleasant
  "dmitri",  // Дмитрий — male, core
  "oleg",    // Олег — male, standard
  "samat",   // Самат — male, standard
]);

// Reverse map: Yandex voice → z-ai fallback voice (used when Yandex is not configured)
// Maps each Russian voice to the closest Chinese equivalent so the app still works.
const ZAI_FALLBACK_FOR_YANDEX: Record<string, string> = {
  "olga":    "xiaochen",  // female standard → warm female
  "yulia":   "tongtong",  // female modern → warm female
  "tatiana": "xiaochen",  // female classic → warm female
  "zahar":   "douji",     // male standard → natural male
  "ermil":   "douji",
  "oleg":    "douji",
  "samat":   "douji",
  "maksim":  "jam",       // male core → english-style male
  "dmitri":  "jam",
  "jane":    "chuichui",  // female informal → lively female
  "omazh":   "xiaochen",
  "alyona":  "xiaochen",  // premium female → warm female
  "filipp":  "jam",       // premium male → english male
};

// Valid z-ai voice names
const ZAI_VOICES_SET = new Set([
  "tongtong", "chuichui", "xiaochen", "jam", "kazi", "douji", "luodo",
]);

// Resolve the voice for z-ai fallback: if it's a Yandex voice, map it to a z-ai voice
function resolveZaiVoice(voice: string): string {
  if (ZAI_VOICES_SET.has(voice)) return voice;
  if (ZAI_FALLBACK_FOR_YANDEX[voice]) return ZAI_FALLBACK_FOR_YANDEX[voice];
  return "xiaochen"; // default
}

// Map our voice names → Yandex voice IDs (passthrough for Yandex voices,
// fallback map for legacy Chinese voice names → closest Yandex equivalent)
const LEGACY_TO_YANDEX: Record<string, string> = {
  "xiaochen": "olga",
  "tongtong": "yulia",
  "chuichui": "jane",
  "jam":      "maksim",
  "kazi":     "olga",
  "douji":    "zahar",
  "luodo":    "ermil",
};

function resolveYandexVoice(voice: string): string {
  if (YANDEX_VOICES.has(voice)) return voice;
  if (LEGACY_TO_YANDEX[voice]) return LEGACY_TO_YANDEX[voice];
  return "olga"; // default
}

// --- Amazon Polly voices served by ttsMP3 (free web endpoint, no API key) ---
// These are selectable without credentials. The endpoint is unofficial and has
// a 3,000 character/day quota per IP; results are cached in memory.
const POLLY_VOICES = new Set(["maxim", "tatyana"]);
const POLLY_SPEAKER: Record<string, string> = {
  maxim: "Maxim",   // male, Russian
  tatyana: "Tatyana", // female, Russian
};
const TTSMP3_ENDPOINT = "https://ttsmp3.com/makemp3_new.php";

// --- Microsoft Edge TTS (free web service, no API key) ---
// Russian neural voices. The MIT `node-edge-tts` client talks to the same
// public speech endpoint used by Edge's read-aloud feature. It occasionally
// answers 429, so synthesis is retried before falling back to another voice.
const EDGE_VOICES = new Set(["dmitry", "svetlana"]);
const EDGE_SPEAKER: Record<string, string> = {
  dmitry: "ru-RU-DmitryNeural",   // male, neural Russian
  svetlana: "ru-RU-SvetlanaNeural", // female, neural Russian
};

// --- In-memory cache ---
type RouteProvider = "yandex" | "google" | "zai" | "ttsmp3" | "edge";
const audioCache = new Map<
  string,
  { buffer: Buffer; contentType: string; provider: RouteProvider }
>();
const MAX_CACHE_ENTRIES = 200;

// ============================================================
//  Escucha v3 — modo estricto, sin fallbacks que cambien la voz.
//  La rama normal de arriba sigue sirviendo a Dictado, Lectura y
//  las demás vistas. Este bloque solo responde scope=escucha-v3.
// ============================================================
const ESCUCHA_CACHE_VERSION = "escucha-v3-cache-3";
const ESCUCHA_CONTENT_VERSION = 3;
const STRICT_SPEED = 1;
const STRICT_MAX_CACHE_ENTRIES = 140;
const STRICT_VOICES = new Set<EscuchaVoiceId>(["svetlana", "dmitry"]);
const STRICT_ROLES = new Set<EscuchaRole>(["dialogue", "narrator", "option"]);
const STRICT_TIMEOUT_MS = 8000;

type StrictProvider = "ttsmp3" | "edge";

interface StrictAudio {
  buffer: Buffer;
  contentType: string;
  provider: string;
  manifest: string[];
}

interface StrictInput {
  clipKey: string;
  text?: string;
  voiceId?: EscuchaVoiceId;
  role?: EscuchaRole;
  segments?: {
    id: string;
    text: string;
    voiceId: EscuchaVoiceId;
    speakerId?: string;
    role: EscuchaRole;
  }[];
}

const strictCache = new Map<string, StrictAudio>();
const strictInflight = new Map<string, Promise<StrictAudio>>();

// Edge no tiene cuota diaria, pero sí limita ráfagas (~60 peticiones/minuto).
// Las síntesis se serializan y se espacian; un 429 aumenta el intervalo.
const EDGE_MIN_INTERVAL_MS = 3000;
let edgeIntervalMs = EDGE_MIN_INTERVAL_MS;
let edgeLastStart = 0;
let edgeQueueTail: Promise<unknown> = Promise.resolve();

function withEdgeSlot<T>(work: () => Promise<T>): Promise<T> {
  const scheduled = edgeQueueTail.then(async () => {
    const wait = Math.max(0, edgeIntervalMs - (Date.now() - edgeLastStart));
    if (wait > 0) await sleep(wait);
    edgeLastStart = Date.now();
    return work();
  });
  edgeQueueTail = scheduled.then(
    () => undefined,
    () => undefined
  );
  return scheduled;
}

function strictHash(value: string): string {
  return createHash("sha256").update(value).digest("hex").slice(0, 32);
}

function strictCacheDir(): string {
  return path.join(process.cwd(), ".escucha-cache", ESCUCHA_CACHE_VERSION);
}

function strictCacheFile(key: string): string {
  return path.join(strictCacheDir(), `${key}.json`);
}

function strictExpectedProvider(input: StrictInput): string {
  if (input.segments?.length) {
    const providers = [
      ...new Set(
        input.segments.map((segment) =>
          escuchaProviderForVoice(
            escuchaVoiceForRole(segment.voiceId, segment.role)
          )
        )
      ),
    ];
    return providers.sort().join("+");
  }
  const voice = input.voiceId ?? "svetlana";
  const role = input.role ?? "dialogue";
  return escuchaProviderForVoice(escuchaVoiceForRole(voice, role));
}

function strictKey(input: StrictInput): string {
  return strictHash(
    JSON.stringify({
      cacheVersion: ESCUCHA_CACHE_VERSION,
      contentVersion: ESCUCHA_CONTENT_VERSION,
      clipKey: input.clipKey,
      text: input.text ?? null,
      voiceId: input.voiceId ?? null,
      role: input.role ?? null,
      speed: STRICT_SPEED,
      expectedProvider: strictExpectedProvider(input),
      segments:
        input.segments?.map((segment) => [
          segment.id,
          segment.text,
          segment.voiceId,
          segment.speakerId ?? null,
          segment.role,
        ]) ?? null,
    })
  );
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function withStrictTimeout<T>(work: Promise<T>): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    return await Promise.race([
      work,
      new Promise<never>((_, reject) => {
        timer = setTimeout(
          () => reject(new Error("VOICE_UNAVAILABLE: timeout")),
          STRICT_TIMEOUT_MS
        );
      }),
    ]);
  } finally {
    if (timer) clearTimeout(timer);
  }
}

async function synthesizeStrict(
  text: string,
  voiceId: EscuchaVoiceId
): Promise<{ buffer: Buffer; contentType: string; provider: StrictProvider }> {
  const provider = escuchaProviderForVoice(voiceId);

  let lastError: unknown;
  for (let attempt = 1; attempt <= 3; attempt += 1) {
    try {
      const result =
        provider === "ttsmp3"
          ? await withStrictTimeout(synthesizeWithTtsMp3(text, voiceId))
          : await withEdgeSlot(() =>
              withStrictTimeout(synthesizeWithEdge(text, voiceId, 1))
            );
      if (provider === "edge") {
        edgeIntervalMs = EDGE_MIN_INTERVAL_MS;
      }
      return { ...result, provider };
    } catch (error) {
      lastError = error;
      const message = error instanceof Error ? error.message : String(error);
      if (provider === "edge" && /429/i.test(message)) {
        edgeIntervalMs = Math.min(10000, edgeIntervalMs + 2000);
      }
      if (attempt < 3) {
        const backoff = provider === "edge" ? 2000 * attempt : 350 * attempt;
        await sleep(backoff + Math.floor(Math.random() * 300));
      }
    }
  }
  throw lastError instanceof Error
    ? lastError
    : new Error("VOICE_UNAVAILABLE: unknown error");
}

async function readStrictDisk(key: string, expectedProvider: string) {
  try {
    const raw = await readFile(strictCacheFile(key), "utf8");
    const record = JSON.parse(raw) as {
      cacheVersion?: string;
      contentVersion?: number;
      provider?: string;
      contentType?: string;
      audio?: string;
    };
    if (
      record.cacheVersion !== ESCUCHA_CACHE_VERSION ||
      record.contentVersion !== ESCUCHA_CONTENT_VERSION ||
      record.provider !== expectedProvider ||
      typeof record.audio !== "string" ||
      typeof record.contentType !== "string"
    ) {
      return null;
    }
    return {
      buffer: Buffer.from(record.audio, "base64"),
      contentType: record.contentType,
      provider: record.provider,
      manifest: record.provider.split("+"),
    } satisfies StrictAudio;
  } catch {
    return null;
  }
}

async function writeStrictDisk(
  key: string,
  expectedProvider: string,
  entry: StrictAudio
): Promise<void> {
  try {
    await mkdir(strictCacheDir(), { recursive: true });
    const target = strictCacheFile(key);
    const temp = `${target}.${process.pid}.${Date.now()}.tmp`;
    await writeFile(
      temp,
      JSON.stringify({
        cacheVersion: ESCUCHA_CACHE_VERSION,
        contentVersion: ESCUCHA_CONTENT_VERSION,
        provider: expectedProvider,
        contentType: entry.contentType,
        audio: entry.buffer.toString("base64"),
      }),
      "utf8"
    );
    await rename(temp, target);
  } catch (error) {
    console.warn("Escucha v3 disk cache write failed:", error);
  }
}

async function getStrictAudio(input: StrictInput): Promise<{
  audio: StrictAudio;
  cache: "hit" | "miss";
}> {
  const key = strictKey(input);
  const expectedProvider = strictExpectedProvider(input);
  const memory = strictCache.get(key);
  if (memory && memory.provider === expectedProvider) {
    return { audio: memory, cache: "hit" };
  }
  const disk = await readStrictDisk(key, expectedProvider);
  if (disk && disk.buffer.length > 0) {
    strictCache.set(key, disk);
    return { audio: disk, cache: "hit" };
  }

  const inflight = strictInflight.get(key);
  if (inflight) {
    return { audio: await inflight, cache: "miss" };
  }

  const work = (async () => {
    if (input.segments?.length) {
      const parts: Buffer[] = [];
      const manifest: string[] = [];
      for (const segment of input.segments) {
        const voice = escuchaVoiceForRole(segment.voiceId, segment.role);
        const single = await getStrictAudio({
          clipKey: segment.id,
          text: segment.text,
          voiceId: voice,
          role: segment.role,
        });
        parts.push(single.audio.buffer);
        manifest.push(...single.audio.manifest);
      }
      const uniqueManifest = [...new Set(manifest)].sort();
      if (uniqueManifest.join("+") !== expectedProvider) {
        throw new Error("VOICE_UNAVAILABLE: mismatched segment provider");
      }
      return {
        buffer: Buffer.concat(parts),
        contentType: "audio/mpeg",
        provider: expectedProvider,
        manifest: uniqueManifest,
      } satisfies StrictAudio;
    }

    if (!input.text) throw new Error("Text is required");
    const voice = escuchaVoiceForRole(input.voiceId ?? "svetlana", input.role ?? "dialogue");
    const result = await synthesizeStrict(input.text, voice);
    return {
      buffer: result.buffer,
      contentType: result.contentType,
      provider: result.provider,
      manifest: [result.provider],
    } satisfies StrictAudio;
  })();

  strictInflight.set(key, work);
  try {
    const entry = await work;
    strictCache.set(key, entry);
    if (strictCache.size > STRICT_MAX_CACHE_ENTRIES) {
      const oldest = strictCache.keys().next().value;
      if (oldest) strictCache.delete(oldest);
    }
    await writeStrictDisk(key, expectedProvider, entry);
    return { audio: entry, cache: "miss" };
  } finally {
    strictInflight.delete(key);
  }
}

function strictAudioResponse(
  entry: StrictAudio,
  cache: "hit" | "miss",
  startedAt: number
): NextResponse {
  return new NextResponse(new Uint8Array(entry.buffer), {
    status: 200,
    headers: {
      "Content-Type": entry.contentType,
      "Content-Length": entry.buffer.length.toString(),
      "Cache-Control": "no-store",
      "X-TTS-Cache": cache,
      "X-TTS-Provider": entry.provider,
      "X-TTS-Manifest": JSON.stringify(entry.manifest),
      "Server-Timing": `tts;dur=${Math.round(performance.now() - startedAt)}`,
    },
  });
}

function strictFailureResponse(message: string, startedAt: number, status = 502): NextResponse {
  const headers: Record<string, string> = {
    "Cache-Control": "no-store",
    "Server-Timing": `tts;dur=${Math.round(performance.now() - startedAt)}`,
  };
  if (status >= 500) headers["X-TTS-Failure"] = "VOICE_UNAVAILABLE";
  return NextResponse.json(
    { error: message, scope: "escucha-v3" },
    { status, headers }
  );
}

function parseStrictInput(body: Record<string, unknown>): StrictInput {
  const clipKey = String(body.clipKey ?? "").trim();
  if (!clipKey) throw new Error("clipKey is required");

  const rawSegments = Array.isArray(body.segments) ? body.segments : null;
  if (rawSegments) {
    const segments = rawSegments.map((value, index) => {
      const row = value as Record<string, unknown>;
      const voice = String(row.voiceId ?? "").trim();
      const role = String(row.role ?? "").trim();
      const text = String(row.text ?? "").trim();
      if (!STRICT_VOICES.has(voice as EscuchaVoiceId)) {
        throw new Error(`segment ${index}: invalid voiceId`);
      }
      if (!STRICT_ROLES.has(role as EscuchaRole)) {
        throw new Error(`segment ${index}: invalid role`);
      }
      if (!text) throw new Error(`segment ${index}: text is required`);
      return {
        id: String(row.id ?? `${clipKey}-${index}`),
        text,
        voiceId: voice as EscuchaVoiceId,
        speakerId: row.speakerId ? String(row.speakerId) : undefined,
        role: role as EscuchaRole,
      };
    });
    if (segments.length === 0) throw new Error("segments is empty");
    return { clipKey, segments };
  }

  const text = String(body.text ?? "").trim();
  if (!text) throw new Error("Text is required");
  const voice = String(body.voiceId ?? "tatyana").trim();
  const role = String(body.role ?? "dialogue").trim();
  if (!STRICT_VOICES.has(voice as EscuchaVoiceId)) {
    throw new Error("invalid voiceId");
  }
  if (!STRICT_ROLES.has(role as EscuchaRole)) {
    throw new Error("invalid role");
  }
  return { clipKey, text, voiceId: voice as EscuchaVoiceId, role: role as EscuchaRole };
}

// --- z-ai-web-dev-sdk fallback (lazy-loaded) ---
let zaiPromise: Promise<any> | null = null;
async function getZAI() {
  if (!zaiPromise) {
    const ZAI = (await import("z-ai-web-dev-sdk")).default;
    zaiPromise = ZAI.create();
  }
  return zaiPromise;
}

// --- Yandex SpeechKit synthesis ---
async function synthesizeWithYandex(text: string, voice: string, speed: number): Promise<{ buffer: Buffer; contentType: string }> {
  const yandexVoice = resolveYandexVoice(voice);
  // Clamp speed to Yandex range (0.1 to 3.0)
  const yandexSpeed = Math.max(0.1, Math.min(3.0, speed));

  const params = new URLSearchParams({
    text,
    lang: "ru-RU",
    voice: yandexVoice,
    format: "mp3",
    sampleRateHertz: "24000",
    speed: yandexSpeed.toFixed(2),
    emotion: "good",
  });

  const res = await fetch(YANDEX_ENDPOINT, {
    method: "POST",
    headers: {
      "Authorization": `Api-Key ${YANDEX_API_KEY}`,
      "x-folder-id": YANDEX_FOLDER_ID!,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: params.toString(),
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => "");
    throw new Error(`Yandex TTS error ${res.status}: ${errText.slice(0, 200)}`);
  }

  const arrayBuffer = await res.arrayBuffer();
  return {
    buffer: Buffer.from(new Uint8Array(arrayBuffer)),
    contentType: "audio/mp3",
  };
}

// --- z-ai-web-dev-sdk fallback synthesis (last resort) ---
async function synthesizeWithZAI(text: string, voice: string, speed: number): Promise<{ buffer: Buffer; contentType: string }> {
  const zaiVoice = resolveZaiVoice(voice);
  const zaiSpeed = Math.max(0.5, Math.min(2.0, speed)); // clamp to z-ai's 0.5-2.0 range
  const zai = await getZAI();
  const response = await zai.audio.tts.create({
    input: text,
    voice: zaiVoice,
    speed: zaiSpeed,
    response_format: "wav",
    stream: false,
  });
  const arrayBuffer = await response.arrayBuffer();
  return {
    buffer: Buffer.from(new Uint8Array(arrayBuffer)),
    contentType: "audio/wav",
  };
}

// --- Google Translate TTS synthesis (FREE, no API key, native Russian) ---
// Endpoint: https://translate.google.com/translate_tts
// Params: ie=UTF-8, q=TEXT, tl=ru, client=tw-ob
// Returns: MP3 (64kbps, 24kHz, mono)
// Limit: ~200 chars per request. We split longer texts into chunks and concatenate.
// Note: This is an unofficial endpoint. Quality is the same as Google Translate's "Listen" button.
function splitTextIntoChunks(text: string, maxLen = 200): string[] {
  if (text.length <= maxLen) return [text];
  // Split by sentence enders first
  const sentences = text.split(/(?<=[.!?])\s+/);
  const chunks: string[] = [];
  let current = "";
  for (const s of sentences) {
    if (s.length > maxLen) {
      // Hard-split very long sentences by commas or spaces
      if (current) { chunks.push(current.trim()); current = ""; }
      const parts = s.match(new RegExp(`[^\\s.]{1,${maxLen}}(\\s+|$)`, "g")) ?? [s];
      for (const p of parts) {
        if ((current + p).length > maxLen) {
          if (current) chunks.push(current.trim());
          current = p;
        } else {
          current += p;
        }
      }
    } else if ((current + " " + s).trim().length > maxLen) {
      if (current) chunks.push(current.trim());
      current = s;
    } else {
      current = (current + " " + s).trim();
    }
  }
  if (current) chunks.push(current.trim());
  return chunks.filter(Boolean);
}

async function synthesizeWithGoogle(text: string): Promise<{ buffer: Buffer; contentType: string }> {
  const chunks = splitTextIntoChunks(text, 200);
  const buffers: Buffer[] = [];
  for (const chunk of chunks) {
    const url = `https://translate.google.com/translate_tts?ie=UTF-8&q=${encodeURIComponent(chunk)}&tl=ru&client=tw-ob`;
    const res = await fetch(url, {
      headers: {
        // Google blocks requests without a user agent
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        "Referer": "https://translate.google.com/",
      },
    });
    if (!res.ok) {
      throw new Error(`Google TTS error ${res.status} for chunk: ${chunk.slice(0, 50)}...`);
    }
    const ab = await res.arrayBuffer();
    buffers.push(Buffer.from(new Uint8Array(ab)));
  }
  // Concatenate MP3 buffers (MP3 frames can be safely concatenated)
  const combined = Buffer.concat(buffers);
  return { buffer: combined, contentType: "audio/mp3" };
}

// --- ttsMP3 / Amazon Polly synthesis (FREE, no API key, male + female Russian) ---
// The public converter posts form data to /makemp3_new.php and returns JSON
// with a URL to the generated MP3. This is not a documented paid API, so it
// has a 3,000 char/day quota and no speed control.
async function synthesizeWithTtsMp3(
  text: string,
  voice: string
): Promise<{ buffer: Buffer; contentType: string }> {
  const speaker = POLLY_SPEAKER[voice];
  if (!speaker) throw new Error(`Unknown Polly voice: ${voice}`);
  if (text.length > 3000) throw new Error("ttsMP3 supports up to 3000 characters");

  const res = await fetch(TTSMP3_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      "User-Agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
      Origin: "https://ttsmp3.com",
      Referer: "https://ttsmp3.com/text-to-speech/Russian/",
    },
    body: new URLSearchParams({
      msg: text,
      lang: speaker,
      source: "ttsmp3",
    }).toString(),
  });
  if (!res.ok) {
    throw new Error(`ttsMP3 error ${res.status}`);
  }
  const data = (await res.json()) as {
    Error?: number;
    URL?: string;
    Speaker?: string;
  };
  if (data.Error !== 0 || !data.URL) {
    throw new Error(`ttsMP3 generation failed: ${JSON.stringify(data).slice(0, 200)}`);
  }

  const audioRes = await fetch(data.URL, {
    headers: {
      "User-Agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
      Referer: "https://ttsmp3.com/",
    },
  });
  if (!audioRes.ok) {
    throw new Error(`ttsMP3 audio download error ${audioRes.status}`);
  }
  return {
    buffer: Buffer.from(new Uint8Array(await audioRes.arrayBuffer())),
    contentType: "audio/mpeg",
  };
}

// --- Microsoft Edge TTS synthesis (FREE, no API key, neural Russian) ---
// The service is a WebSocket endpoint; the client yields MP3 chunks. We keep
// audio in memory only and retry the occasional 429 before giving up.
async function synthesizeWithEdge(
  text: string,
  voice: string,
  attempts = 3
): Promise<{ buffer: Buffer; contentType: string }> {
  const speaker = EDGE_SPEAKER[voice];
  if (!speaker) throw new Error(`Unknown Edge voice: ${voice}`);

  let lastError: unknown;
  for (let attempt = 1; attempt <= attempts; attempt++) {
    try {
      const { EdgeTTS } = await import("node-edge-tts");
      const tts = new EdgeTTS({
        voice: speaker,
        lang: "ru-RU",
        outputFormat: "audio-24khz-48kbitrate-mono-mp3",
        timeout: 30000,
      });
      const chunks: Buffer[] = [];
      for await (const chunk of tts.streamAudio(text)) {
        if (Buffer.isBuffer(chunk)) chunks.push(chunk);
      }
      if (chunks.length === 0) throw new Error("Edge TTS returned no audio");
      return {
        buffer: Buffer.concat(chunks),
        contentType: "audio/mpeg",
      };
    } catch (e) {
      lastError = e;
      const rateLimited = /429/i.test(e instanceof Error ? e.message : String(e));
      if (!rateLimited || attempt === attempts) break;
      await new Promise((resolve) => setTimeout(resolve, 700 * attempt));
    }
  }
  throw lastError instanceof Error ? lastError : new Error("Edge TTS failed");
}

export async function POST(req: NextRequest) {
  try {
    const startedAt = performance.now();
    const body = await req.json();

    if (body?.scope === "escucha-v3") {
      try {
        if (Number(body?.contentVersion ?? ESCUCHA_CONTENT_VERSION) !== ESCUCHA_CONTENT_VERSION) {
          return strictFailureResponse("Unsupported contentVersion", startedAt, 400);
        }
        const input = parseStrictInput(body as Record<string, unknown>);
        const { audio, cache } = await getStrictAudio(input);
        return strictAudioResponse(audio, cache, startedAt);
      } catch (error) {
        const message = error instanceof Error ? error.message : "TTS generation failed";
        console.error("Escucha v3 TTS error:", message);
        const status = /required|invalid|empty|Unsupported/i.test(message) ? 400 : 502;
        return strictFailureResponse(message, startedAt, status);
      }
    }

    const text = (body?.text ?? "").toString().trim();
    // Tatyana is the default voice requested by the app: Russian, free and
    // served without an API key. Yandex voices remain opt-in via env.
    const defaultVoice = "tatyana";
    const voice = (body?.voice ?? defaultVoice).toString().trim();
    const speed = Number(body?.speed ?? 1.0);

    if (!text) {
      return NextResponse.json({ error: "Text is required" }, { status: 400 });
    }
    if (text.length > 5000) {
      return NextResponse.json(
        { error: "Text exceeds 5000 chars max" },
        { status: 400 }
      );
    }
    if (speed < 0.1 || speed > 3.0) {
      return NextResponse.json(
        { error: "Speed must be between 0.1 and 3.0" },
        { status: 400 }
      );
    }

    // Explicit Polly/Edge voices win; Yandex is used only for its own voice ids.
    const useTtsMp3 = POLLY_VOICES.has(voice);
    const useEdge = EDGE_VOICES.has(voice);
    const isYandexVoice = YANDEX_VOICES.has(voice) || LEGACY_TO_YANDEX[voice];
    const useYandex = YANDEX_AVAILABLE && !useTtsMp3 && !useEdge && !!isYandexVoice;
    let provider: RouteProvider;
    let result: { buffer: Buffer; contentType: string };

    const preferredProvider = useTtsMp3
      ? "ttsmp3"
      : useEdge
        ? "edge"
        : useYandex
          ? "yandex"
          : "google";
    // The cached buffer may have been stored under the provider that actually
    // generated it, so check all likely keys before calling an external service.
    const cached = [
      preferredProvider,
      "google",
      "yandex",
      "ttsmp3",
      "edge",
      "zai",
    ]
      .map((name) => audioCache.get(`${name}|${text}|${voice}|${speed}`))
      .find((entry) => entry !== undefined);
    if (cached) {
      return new NextResponse(new Uint8Array(cached.buffer), {
        status: 200,
        headers: {
          "Content-Type": cached.contentType,
          "Content-Length": cached.buffer.length.toString(),
          "Cache-Control": "public, max-age=86400, immutable",
          "X-TTS-Provider": cached.provider,
        },
      });
    }

    if (useTtsMp3) {
      try {
        result = await synthesizeWithTtsMp3(text, voice);
        provider = "ttsmp3";
      } catch (e) {
        console.warn("ttsMP3 failed, falling back to Google:", e);
        result = await synthesizeWithGoogle(text);
        provider = "google";
      }
    } else if (useYandex) {
      try {
        result = await synthesizeWithYandex(text, voice, speed);
        provider = "yandex";
      } catch (e) {
        console.warn("Yandex failed, falling back to Google:", e);
        result = await synthesizeWithGoogle(text);
        provider = "google";
      }
    } else if (useEdge) {
      try {
        result = await synthesizeWithEdge(text, voice);
        provider = "edge";
      } catch (e) {
        console.warn("Edge failed, falling back to Polly Tatyana:", e);
        try {
          result = await synthesizeWithTtsMp3(text, "tatyana");
          provider = "ttsmp3";
        } catch (pollyError) {
          console.warn("Polly failed, falling back to Google:", pollyError);
          result = await synthesizeWithGoogle(text);
          provider = "google";
        }
      }
    } else {
      try {
        result = await synthesizeWithGoogle(text);
        provider = "google";
      } catch (e) {
        // Antes del fallback chino, probamos otra voz rusa gratuita.
        console.warn("Google failed, falling back to Polly Tatyana:", e);
        try {
          result = await synthesizeWithTtsMp3(text, "tatyana");
          provider = "ttsmp3";
        } catch (pollyError) {
          console.warn("Polly failed, falling back to z-ai:", pollyError);
          result = await synthesizeWithZAI(text, voice, speed);
          provider = "zai";
        }
      }
    }

    // Cache (evict oldest if full)
    const cacheProviderKey = `${provider}|${text}|${voice}|${speed}`;
    if (audioCache.size >= MAX_CACHE_ENTRIES) {
      const firstKey = audioCache.keys().next().value;
      if (firstKey) audioCache.delete(firstKey);
    }
    audioCache.set(cacheProviderKey, { ...result, provider });

    return new NextResponse(new Uint8Array(result.buffer), {
      status: 200,
      headers: {
        "Content-Type": result.contentType,
        "Content-Length": result.buffer.length.toString(),
        "Cache-Control": "public, max-age=86400, immutable",
        "X-TTS-Provider": provider,
      },
    });
  } catch (error) {
    console.error("TTS API Error:", error);
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "TTS generation failed",
      },
      { status: 500 }
    );
  }
}

// GET endpoint to check provider status (used by UI to show which TTS is active)
export async function GET() {
  return NextResponse.json({
    provider: YANDEX_AVAILABLE ? "yandex" : "google",
    yandexConfigured: YANDEX_AVAILABLE,
    pollyConfigured: true, // ttsMP3 web endpoint needs no API key
    defaultVoice: "tatyana",
    availableVoices: [
      ...(YANDEX_AVAILABLE ? Array.from(YANDEX_VOICES) : []),
      "google",
      ...Array.from(POLLY_VOICES), // Maxim (male) + Tatyana (female)
      ...Array.from(EDGE_VOICES), // Dmitry (male) + Svetlana (female), neural
    ],
  });
}
