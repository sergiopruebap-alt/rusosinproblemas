// Presupuesto de caracteres de todos los contextos v3 de Escucha.
// Todas las voces canónicas salen de Microsoft Edge, sin tope diario.
// Cuenta una sola vez cada texto sintetizado; los clips compuestos de las
// partes no añaden caracteres nuevos porque reúnen los segmentos.

import { createEscuchaLoader } from "./escucha-loader.mjs";

const loadModule = createEscuchaLoader();
const types = loadModule("src/lib/escucha-types.ts");
const corpus = loadModule("src/lib/escucha-corpus.ts");
const { isEscuchaV3Context, escuchaProviderForVoice, escuchaVoiceForRole } = types;
const { ESCUCHA_CONTEXTS } = corpus;

const contexts = ESCUCHA_CONTEXTS.filter(isEscuchaV3Context);
if (contexts.length === 0) {
  console.error("Escucha presupuesto: no se encontraron contextos v3");
  process.exit(1);
}

const byProvider = new Map([
  ["ttsmp3", new Set()],
  ["edge", new Set()],
]);

function add(provider, text) {
  if (!text) return;
  const bucket = byProvider.get(provider);
  if (!bucket) throw new Error(`Proveedor desconocido ${provider}`);
  bucket.add(text);
}

function roleForItem(item) {
  return item.kind === "final" ? "option" : "narrator";
}

for (const context of contexts) {
  for (const segment of context.story ?? []) {
    const speaker = (context.speakers ?? []).find((entry) => entry.id === segment.speakerId);
    if (!speaker) throw new Error(`${segment.id}: falta hablante en el registro`);
    const voice = escuchaVoiceForRole(speaker.voiceId, speaker.role);
    add(escuchaProviderForVoice(voice), segment.text);
  }

  for (const item of context.items) {
    const voice = escuchaVoiceForRole(item.voiceId ?? "svetlana", roleForItem(item));
    add(escuchaProviderForVoice(voice), item.promptAudioText);
    for (const option of item.options) {
      const optionVoice = escuchaVoiceForRole(option.voiceId ?? "svetlana", option.role ?? "option");
      add(escuchaProviderForVoice(optionVoice), option.audioText ?? option.revealText ?? option.text);
    }
  }
}

const ttsChars = [...byProvider.get("ttsmp3")].reduce((sum, text) => sum + text.length, 0);
const edgeChars = [...byProvider.get("edge")].reduce((sum, text) => sum + text.length, 0);
const ttsLimit = 6000;

console.log(
  `Escucha presupuesto v3 (${contexts.length} contextos): ttsMP3 ${ttsChars}/${ttsLimit} caracteres únicos ` +
    `(${byProvider.get("ttsmp3").size} textos), Edge ${edgeChars} caracteres únicos ` +
    `(${byProvider.get("edge").size} textos).`
);

if (ttsChars > ttsLimit) {
  console.error(`Escucha presupuesto: ttsMP3 supera el límite de ${ttsLimit} caracteres.`);
  process.exit(1);
}

if (edgeChars === 0) {
  console.error("Escucha presupuesto: no hay textos asignados a Edge");
  process.exit(1);
}
