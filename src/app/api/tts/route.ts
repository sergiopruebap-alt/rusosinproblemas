import { NextRequest, NextResponse } from "next/server";

// ============================================================
//  TTS API — /api/tts
//  POST body: { text: string, voice?: string, speed?: number }
//  Returns: audio/mp3 (Yandex) or audio/wav (fallback) binary
//
//  Provider priority:
//   1. Yandex SpeechKit (if YANDEX_FOLDER_ID + YANDEX_API_KEY set in env)
//      — Native Russian voices (Ольга, Захар, Эрмиль, Татьяна...)
//      — Standard voices are free-tier friendly (welcome credits)
//   2. z-ai-web-dev-sdk fallback (always available, Chinese voices)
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

// --- In-memory cache ---
const audioCache = new Map<string, { buffer: Buffer; contentType: string }>();
const MAX_CACHE_ENTRIES = 200;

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

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const text = (body?.text ?? "").toString().trim();
    // Default voice depends on provider availability:
    // - If Yandex is configured: default to "olga" (Russian native standard)
    // - Else: default to "google" (Google Translate TTS — free, no API key)
    const defaultVoice = YANDEX_AVAILABLE ? "olga" : "google";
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

    // Provider priority:
    //   1. Yandex SpeechKit (if credentials configured AND voice is a Yandex voice)
    //   2. Google Translate TTS (always available, free, no API key, native Russian)
    //   3. z-ai-web-dev-sdk (last resort if Google fails — Chinese voices)
    const isYandexVoice = YANDEX_VOICES.has(voice) || LEGACY_TO_YANDEX[voice];
    const useYandex = YANDEX_AVAILABLE && isYandexVoice;
    // We try Google first when no Yandex — fall back to z-ai only if Google throws
    let provider: "yandex" | "google" | "zai";
    let result: { buffer: Buffer; contentType: string };

    const cacheKey = `${"__"}|${text}|${voice}|${speed}`;
    // Provider-aware cache key
    const preferredProvider = useYandex ? "yandex" : "google";
    const fullCacheKey = `${preferredProvider}|${text}|${voice}|${speed}`;
    const cached = audioCache.get(fullCacheKey);
    if (cached) {
      return new NextResponse(new Uint8Array(cached.buffer), {
        status: 200,
        headers: {
          "Content-Type": cached.contentType,
          "Content-Length": cached.buffer.length.toString(),
          "Cache-Control": "public, max-age=86400, immutable",
          "X-TTS-Provider": preferredProvider,
        },
      });
    }

    if (useYandex) {
      try {
        result = await synthesizeWithYandex(text, voice, speed);
        provider = "yandex";
      } catch (e) {
        console.warn("Yandex failed, falling back to Google:", e);
        result = await synthesizeWithGoogle(text);
        provider = "google";
      }
    } else {
      try {
        result = await synthesizeWithGoogle(text);
        provider = "google";
      } catch (e) {
        console.warn("Google failed, falling back to z-ai:", e);
        result = await synthesizeWithZAI(text, voice, speed);
        provider = "zai";
      }
    }

    // Cache (evict oldest if full)
    const cacheProviderKey = `${provider}|${text}|${voice}|${speed}`;
    if (audioCache.size >= MAX_CACHE_ENTRIES) {
      const firstKey = audioCache.keys().next().value;
      if (firstKey) audioCache.delete(firstKey);
    }
    audioCache.set(cacheProviderKey, result);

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
    availableVoices: YANDEX_AVAILABLE
      ? Array.from(YANDEX_VOICES)
      : ["google"],  // Google Translate TTS only has one Russian voice
    defaultVoice: YANDEX_AVAILABLE ? "olga" : "google",
  });
}
