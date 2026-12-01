// Ayudas para escribir el corpus sin repetir métricas a mano.
// El validador calcula de nuevo los valores y comprueba que coinciden.
// `makeItem` y `makeStoryItem` siguen sirviendo a la rama clásica (A2-B2).

import {
  countEscuchaClauses,
  countEscuchaWords,
  type EscuchaItem,
  type EscuchaItemKind,
  type EscuchaLevel,
  type EscuchaOption,
  type EscuchaPart,
  type EscuchaRole,
  type EscuchaSegment,
  type EscuchaSource,
  type EscuchaSpeaker,
  type EscuchaText,
  type EscuchaTrapKind,
  type EscuchaVoiceId,
} from "./escucha-types";

export function opt(
  id: string,
  text: string,
  whyEs: string,
  whyEn: string
): EscuchaOption {
  return { id, text, why: { es: whyEs, en: whyEn } };
}

export function txt(es: string, en: string): EscuchaText {
  return { es, en };
}

export function src(label: string, reference: string): EscuchaSource {
  return { label, reference };
}

export interface EscuchaItemInput {
  id: string;
  level: EscuchaLevel;
  contextId: string;
  audio: string;
  options: readonly EscuchaOption[];
  answerId: string;
  trap: EscuchaTrapKind;
  source: EscuchaSource;
  newWords: number;
}

export function makeItem(input: EscuchaItemInput): EscuchaItem {
  return {
    id: input.id,
    level: input.level,
    contextId: input.contextId,
    audio: input.audio,
    options: input.options,
    answerId: input.answerId,
    trap: input.trap,
    source: input.source,
    metrics: {
      words: countEscuchaWords(input.audio),
      chars: input.audio.length,
      clauses: countEscuchaClauses(input.audio),
      newWords: input.newWords,
    },
  };
}

export interface EscuchaStoryItemInput extends Omit<EscuchaItemInput, "audio"> {
  segmentIds: readonly string[];
  prompt: EscuchaText;
}

// En una pregunta de historia el audio evaluado es la frase correcta: así
// las métricas siguen midiendo la dificultad de la respuesta, no la longitud
// total del relato. El texto reproducido se deriva de context.story.
export function makeStoryItem(input: EscuchaStoryItemInput): EscuchaItem {
  const answer = input.options.find((option) => option.id === input.answerId);
  if (!answer) throw new Error(`${input.id}: answerId no existe en las opciones`);
  return {
    id: input.id,
    level: input.level,
    contextId: input.contextId,
    audio: answer.text,
    options: input.options,
    answerId: input.answerId,
    trap: input.trap,
    source: input.source,
    prompt: input.prompt,
    segmentIds: input.segmentIds,
    metrics: {
      words: countEscuchaWords(answer.text),
      chars: answer.text.length,
      clauses: countEscuchaClauses(answer.text),
      newWords: input.newWords,
    },
  };
}

// ---------------------------------------------------------------------------
// Rama v3: clipKey explícito, texto oculto y audio por proveedor canónico.
// ---------------------------------------------------------------------------

export function makeAudioKey(...parts: readonly string[]): string {
  return parts.join("-");
}

export function v3speaker(
  id: string,
  displayNameRu: string,
  voiceId: EscuchaVoiceId,
  role: EscuchaRole,
  expectedProvider: "ttsmp3" | "edge"
): EscuchaSpeaker {
  return { id, displayNameRu, voiceId, role, expectedProvider };
}

export function v3part(
  id: string,
  label: EscuchaText,
  segmentIds: readonly string[],
  audioKey: string
): EscuchaPart {
  return { id, label, segmentIds, audioKey };
}

export function v3seg(
  id: string,
  speakerId: string,
  text: string
): EscuchaSegment {
  return { id, speakerId, text };
}

export interface EscuchaV3OptionInput {
  id: string;
  audioText: string;
  revealText: string;
  whyEs: string;
  whyEn: string;
  audioKey: string;
  role?: EscuchaRole;
  voiceId?: EscuchaVoiceId;
}

export function v3opt(input: EscuchaV3OptionInput): EscuchaOption {
  return {
    id: input.id,
    text: input.revealText,
    revealText: input.revealText,
    audioText: input.audioText,
    why: { es: input.whyEs, en: input.whyEn },
    role: input.role ?? "option",
    voiceId: input.voiceId ?? "svetlana",
    audioKey: input.audioKey,
  };
}

export interface EscuchaV3ItemInput {
  id: string;
  level: EscuchaLevel;
  contextId: string;
  kind: EscuchaItemKind;
  partId?: string;
  promptAudioId?: string;
  promptAudioText?: string;
  prompt: EscuchaText;
  segmentIds: readonly string[];
  options: readonly EscuchaOption[];
  answerId: string;
  trap: EscuchaTrapKind;
  source: EscuchaSource;
  newWords: number;
  audioKey: string;
}

export function makeV3Item(input: EscuchaV3ItemInput): EscuchaItem {
  const answer = input.options.find((option) => option.id === input.answerId);
  if (!answer) throw new Error(`${input.id}: answerId no existe en las opciones`);
  const measured = answer.audioText ?? answer.revealText ?? answer.text;
  return {
    id: input.id,
    level: input.level,
    contextId: input.contextId,
    audio: measured,
    options: input.options,
    answerId: input.answerId,
    trap: input.trap,
    source: input.source,
    prompt: input.prompt,
    segmentIds: input.segmentIds,
    metrics: {
      words: countEscuchaWords(measured),
      chars: measured.length,
      clauses: countEscuchaClauses(measured),
      newWords: input.newWords,
    },
    kind: input.kind,
    partId: input.partId,
    promptAudioId: input.promptAudioId,
    promptAudioText: input.promptAudioText,
    paraphrase: true,
    audioKey: input.audioKey,
  };
}
