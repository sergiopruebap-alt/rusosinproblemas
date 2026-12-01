// Precalentamiento manual del piloto v3 de Escucha.
// No crea assets de audio versionados: solo pide los clips al endpoint
// existente y guarda un manifiesto JSON con el proveedor real de cada clip.

import fs from "node:fs/promises";
import path from "node:path";
import { createEscuchaLoader } from "./escucha-loader.mjs";

const loadModule = createEscuchaLoader();
const types = loadModule("src/lib/escucha-types.ts");
const corpus = loadModule("src/lib/escucha-corpus.ts");
const {
  ESCUCHA_CONTENT_VERSION,
  isEscuchaV3Context,
  escuchaProviderForVoice,
  escuchaVoiceForRole,
} = types;
const { ESCUCHA_CONTEXTS } = corpus;

const baseUrl = (process.argv[2] ?? process.env.ESCUCHA_BASE_URL ?? "http://127.0.0.1:3000").replace(/\/$/, "");
const contextFilter = process.argv[3] ?? "";
const cacheNamespace = "escucha-v3-cache-3";
const timeoutMs = 30000;
const allContexts = ESCUCHA_CONTEXTS.filter(isEscuchaV3Context);
const contexts = contextFilter
  ? allContexts.filter((context) => context.id === contextFilter)
  : allContexts;

if (contexts.length === 0) {
  console.error(`Escucha preheat: no se encontraron contextos v3${contextFilter ? ` para ${contextFilter}` : ""}`);
  process.exit(1);
}

const expectedList = (providers) => [...new Set(providers)].sort();

function providerFor(voiceId, role) {
  return escuchaProviderForVoice(escuchaVoiceForRole(voiceId, role));
}

function requestsFor(context) {
  const requests = [];
  const speakerById = new Map((context.speakers ?? []).map((speaker) => [speaker.id, speaker]));

  for (const segment of context.story ?? []) {
    const speaker = speakerById.get(segment.speakerId);
    if (!speaker) throw new Error(`${segment.id}: falta hablante en el registro`);
    requests.push({
      kind: "segment",
      clipKey: segment.id,
      text: segment.text,
      voiceId: speaker.voiceId,
      role: speaker.role,
      expectedProvider: [providerFor(speaker.voiceId, speaker.role)],
    });
  }

  for (const part of context.parts ?? []) {
    const segments = part.segmentIds.map((id) => {
      const segment = (context.story ?? []).find((entry) => entry.id === id);
      if (!segment) throw new Error(`${part.id}: falta el fragmento ${id}`);
      const speaker = speakerById.get(segment.speakerId);
      if (!speaker) throw new Error(`${segment.id}: falta hablante en el registro`);
      return {
        id: segment.id,
        text: segment.text,
        voiceId: speaker.voiceId,
        speakerId: segment.speakerId,
        role: speaker.role,
      };
    });
    requests.push({
      kind: "part",
      clipKey: part.audioKey,
      segments,
      expectedProvider: expectedList(segments.map((segment) => providerFor(segment.voiceId, segment.role))),
    });
  }

  for (const item of context.items) {
    if (item.kind === "final") {
      requests.push({
        kind: "prompt",
        clipKey: item.promptAudioId,
        text: item.promptAudioText,
        voiceId: "svetlana",
        role: "narrator",
        expectedProvider: ["edge"],
      });
    }
    for (const option of item.options) {
      requests.push({
        kind: "option",
        clipKey: option.audioKey,
        text: option.audioText ?? option.revealText ?? option.text,
        voiceId: option.voiceId ?? "svetlana",
        role: option.role ?? "option",
        expectedProvider: [providerFor(option.voiceId ?? "svetlana", option.role ?? "option")],
      });
    }
  }
  return requests;
}

const requests = contexts.flatMap(requestsFor);

function verifiedProvider(header, manifest, expected) {
  if (!header) return false;
  const fromHeader = header.split("+").filter(Boolean).sort();
  const fromManifest = Array.isArray(manifest) ? manifest.slice().sort() : [];
  const allowed = expectedList(expected);
  return (
    fromHeader.length > 0 &&
    fromHeader.every((provider) => allowed.includes(provider)) &&
    fromManifest.every((provider) => allowed.includes(provider))
  );
}

async function requestClip(request) {
  const body = {
    scope: "escucha-v3",
    contentVersion: ESCUCHA_CONTENT_VERSION,
    clipKey: request.clipKey,
    expectedProvider: expectedList(request.expectedProvider),
  };
  if (request.segments) {
    body.segments = request.segments;
  } else {
    body.text = request.text;
    body.voiceId = request.voiceId;
    body.role = request.role;
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(`${baseUrl}/api/tts`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: controller.signal,
    });
    if (!response.ok) {
      const payload = await response.text().catch(() => "");
      throw new Error(`HTTP ${response.status}: ${payload.slice(0, 180)}`);
    }
    const provider = response.headers.get("X-TTS-Provider");
    let manifest = [];
    try {
      const raw = response.headers.get("X-TTS-Manifest");
      if (raw) manifest = JSON.parse(raw);
    } catch {
      manifest = [];
    }
    if (!verifiedProvider(provider, manifest, request.expectedProvider)) {
      throw new Error(`proveedor no verificado: ${provider ?? "sin cabecera"}`);
    }
    const buffer = Buffer.from(await response.arrayBuffer());
    if (buffer.length === 0) throw new Error("audio vacío");
    return {
      clipKey: request.clipKey,
      kind: request.kind,
      expectedProvider: expectedList(request.expectedProvider),
      provider,
      manifest,
      cache: response.headers.get("X-TTS-Cache") ?? "miss",
      bytes: buffer.length,
    };
  } finally {
    clearTimeout(timer);
  }
}

async function main() {
  const results = [];
  const failures = [];
  let hits = 0;
  let misses = 0;

  console.log(`Escucha preheat: ${requests.length} clips en ${baseUrl}`);
  for (const [index, request] of requests.entries()) {
    let lastError;
    let result;
    for (let attempt = 1; attempt <= 3; attempt += 1) {
      try {
        result = await requestClip(request);
        break;
      } catch (error) {
        lastError = error;
        if (attempt < 3) {
          await new Promise((resolve) => setTimeout(resolve, 3000 * attempt));
        }
      }
    }
    if (result) {
      results.push(result);
      if (result.cache === "hit") hits += 1;
      else misses += 1;
      console.log(`  [${index + 1}/${requests.length}] ${request.kind} ${request.clipKey} → ${result.provider} (${result.cache})`);
    } else {
      failures.push({
        clipKey: request.clipKey,
        kind: request.kind,
        error: lastError instanceof Error ? lastError.message : String(lastError),
      });
      console.error(`  [${index + 1}/${requests.length}] FALLO ${request.kind} ${request.clipKey}: ${failures.at(-1).error}`);
    }
  }

  const cacheDir = path.join(process.cwd(), ".escucha-cache", cacheNamespace);
  await fs.mkdir(cacheDir, { recursive: true });
  const payload = {
    cacheNamespace,
    contentVersion: ESCUCHA_CONTENT_VERSION,
    baseUrl,
    generatedAt: new Date().toISOString(),
    contextIds: contexts.map((context) => context.id),
    total: requests.length,
    hits,
    misses,
    clips: results,
    failures,
  };
  for (const context of contexts) {
    const contextManifest = path.join(cacheDir, `${context.id}.json`);
    await fs.writeFile(
      contextManifest,
      JSON.stringify({ ...payload, contextIds: [context.id] }, null, 2),
      "utf8"
    );
  }
  const manifestPath = path.join(cacheDir, "manifest.json");
  await fs.writeFile(manifestPath, JSON.stringify(payload, null, 2), "utf8");

  console.log(`Escucha preheat: ${results.length} correctos, ${hits} hits, ${misses} misses, ${failures.length} fallos.`);
  console.log(`Manifiesto: ${manifestPath}`);
  if (failures.length) process.exit(1);
}

main().catch((error) => {
  console.error("Escucha preheat: error fatal", error);
  process.exit(1);
});
