import { NextRequest, NextResponse } from "next/server";

// ============================================================
//  TTS API — /api/tts
//  POST body: { text: string, voice?: string, speed?: number }
//  Returns: audio/wav binary
//
//  Uses z-ai-web-dev-sdk (server-side only).
//  Cache results in memory (Map text+voice+speed -> buffer)
//  to avoid regenerating the same audio repeatedly.
// ============================================================

// In-memory cache: simple Map keyed by `${text}|${voice}|${speed}`
const audioCache = new Map<string, Buffer>();
const MAX_CACHE_ENTRIES = 200;

let zaiPromise: Promise<any> | null = null;
async function getZAI() {
  if (!zaiPromise) {
    const ZAI = (await import("z-ai-web-dev-sdk")).default;
    zaiPromise = ZAI.create();
  }
  return zaiPromise;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const text = (body?.text ?? "").toString().trim();
    const voice = (body?.voice ?? "xiaochen").toString().trim();
    const speed = Number(body?.speed ?? 1.0);

    if (!text) {
      return NextResponse.json({ error: "Text is required" }, { status: 400 });
    }
    if (text.length > 1024) {
      return NextResponse.json(
        { error: "Text exceeds 1024 chars max" },
        { status: 400 }
      );
    }
    if (speed < 0.5 || speed > 2.0) {
      return NextResponse.json(
        { error: "Speed must be between 0.5 and 2.0" },
        { status: 400 }
      );
    }

    const cacheKey = `${text}|${voice}|${speed}`;
    const cached = audioCache.get(cacheKey);
    if (cached) {
      return new NextResponse(new Uint8Array(cached), {
        status: 200,
        headers: {
          "Content-Type": "audio/wav",
          "Content-Length": cached.length.toString(),
          "Cache-Control": "public, max-age=86400, immutable",
        },
      });
    }

    const zai = await getZAI();
    const response = await zai.audio.tts.create({
      input: text,
      voice,
      speed,
      response_format: "wav",
      stream: false,
    });

    const arrayBuffer = await response.arrayBuffer();
    const buffer = Buffer.from(new Uint8Array(arrayBuffer));

    // Cache (evict oldest if full)
    if (audioCache.size >= MAX_CACHE_ENTRIES) {
      const firstKey = audioCache.keys().next().value;
      if (firstKey) audioCache.delete(firstKey);
    }
    audioCache.set(cacheKey, buffer);

    return new NextResponse(new Uint8Array(buffer), {
      status: 200,
      headers: {
        "Content-Type": "audio/wav",
        "Content-Length": buffer.length.toString(),
        "Cache-Control": "public, max-age=86400, immutable",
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
