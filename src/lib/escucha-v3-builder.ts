// Constructor común de los contextos largos v3 de Escucha.
// Cada contexto aporta solo sus datos: el builder deriva los 126 clip keys,
// las métricas y la estructura de 48 intervenciones / 6 partes / 18 ejercicios.

import {
  makeAudioKey,
  makeV3Item,
  src,
  txt,
  v3opt,
  v3part,
  v3seg,
  v3speaker,
} from "./escucha-corpus-types";
import type {
  EscuchaContext,
  EscuchaLevel,
  EscuchaOption,
  EscuchaSegment,
  EscuchaSource,
  EscuchaSpeaker,
  EscuchaText,
  EscuchaTrapKind,
} from "./escucha-types";

export const V3_PARAPHRASE_INSTRUCTION = txt(
  "Elige la opción que parafrasea lo que acabas de escuchar.",
  "Choose the option that paraphrases what you have just heard."
);

export const V3_DEFAULT_SPEAKERS: readonly EscuchaSpeaker[] = [
  v3speaker("narrator", "Рассказчик", "svetlana", "narrator", "edge"),
  v3speaker("anna", "Анна", "svetlana", "dialogue", "edge"),
  v3speaker("dmitry", "Дмитрий", "dmitry", "dialogue", "edge"),
  v3speaker("maria", "Мария", "svetlana", "dialogue", "edge"),
  v3speaker("option", "Вариант", "svetlana", "option", "edge"),
];

export type V3SegmentRow = readonly [suffix: string, speakerId: string, text: string];
export type V3PartLabel = readonly [es: string, en: string];
export type V3AnswerKey = "a" | "b" | "c" | "d" | "e";

// Fila de opción: texto ruso que se sintetiza y se revela, y por qué las
// incorrectas no sirven. La respuesta correcta debe dejar vacías las dos
// explicaciones; el builder las fuerza a cadena vacía.
export type V3OptionRow = readonly [
  key: V3AnswerKey,
  ru: string,
  whyEs: string,
  whyEn: string
];

export interface V3ExerciseSpec {
  answer: V3AnswerKey;
  newWords: number;
  options: readonly V3OptionRow[];
}

export interface V3FinalSpec extends V3ExerciseSpec {
  ru: string;
  es: string;
  en: string;
  evidence: readonly string[];
  trap: EscuchaTrapKind;
}

export interface V3ContextSpec {
  id: string;
  level: EscuchaLevel;
  labelRu: string;
  title: V3PartLabel;
  description: V3PartLabel;
  requires: readonly string[];
  sourceLabel: string;
  sourceReference: string;
  story: readonly V3SegmentRow[];
  // Etiquetas de las seis partes; los fragmentos se reparten de ocho en ocho.
  parts: readonly V3PartLabel[];
  partExercises: readonly V3ExerciseSpec[];
  finals: readonly V3FinalSpec[];
  // Hablantes adicionales además del registro canónico.
  extraSpeakers?: readonly EscuchaSpeaker[];
}

const ANSWER_KEYS: readonly V3AnswerKey[] = ["a", "b", "c", "d", "e"];

function optionsFrom(
  itemId: string,
  rows: readonly V3OptionRow[],
  answer: V3AnswerKey
): EscuchaOption[] {
  return rows.map(([key, ru, whyEs, whyEn]) =>
    v3opt({
      id: `${itemId}-opt-${key}`,
      audioText: ru,
      revealText: ru,
      whyEs: key === answer ? "" : whyEs,
      whyEn: key === answer ? "" : whyEn,
      audioKey: makeAudioKey(itemId, "opt", key),
    })
  );
}

function assertSpec(spec: V3ContextSpec): void {
  const fail = (message: string) => {
    throw new Error(`${spec.id}: ${message}`);
  };
  if (spec.story.length !== 48) fail(`la historia debe tener 48 intervenciones (${spec.story.length})`);
  if (new Set(spec.story.map((row) => row[0])).size !== 48) fail("sufijos de fragmentos duplicados");
  if (spec.parts.length !== 6) fail("deben ser 6 partes");
  if (spec.partExercises.length !== 6) fail("deben ser 6 ejercicios de parte");
  if (spec.finals.length !== 12) fail("deben ser 12 preguntas finales");
  for (const [key, , ,] of spec.story) {
    if (!/^s\d{2}$/.test(key)) fail(`sufijo de fragmento inválido ${key}`);
  }
  for (const exercise of [...spec.partExercises, ...spec.finals]) {
    if (exercise.options.length !== 5) fail("cada ejercicio debe tener 5 opciones");
    if (new Set(exercise.options.map((row) => row[0])).size !== 5) fail("opciones duplicadas");
    if (!ANSWER_KEYS.includes(exercise.answer)) fail(`respuesta inválida ${exercise.answer}`);
    if (!exercise.options.some((row) => row[0] === exercise.answer)) fail("answerId no existe");
    for (const [key, , whyEs, whyEn] of exercise.options) {
      if (key !== exercise.answer && (!whyEs.trim() || !whyEn.trim())) {
        fail(`falta explicación en la opción ${key}`);
      }
    }
  }
  for (const final of spec.finals) {
    if (!final.ru.includes("?")) fail(`el enunciado ruso debe llevar ? (${final.ru})`);
    if (!final.es.includes("?") || !final.en.includes("?")) fail("enunciado sin ? en las dos idiomas");
    if (final.evidence.length === 0) fail("una final necesita fragmentos de evidencia");
  }
}

export function buildV3Context(spec: V3ContextSpec): EscuchaContext {
  assertSpec(spec);
  const id = spec.id;
  const source: EscuchaSource = src(spec.sourceLabel, spec.sourceReference);
  const story: readonly EscuchaSegment[] = spec.story.map(([suffix, speakerId, text]) =>
    v3seg(`${id}-${suffix}`, speakerId, text)
  );
  const speakerIds = new Set([
    ...V3_DEFAULT_SPEAKERS.map((speaker) => speaker.id),
    ...(spec.extraSpeakers ?? []).map((speaker) => speaker.id),
  ]);
  for (const [, speakerId] of spec.story) {
    if (!speakerIds.has(speakerId)) throw new Error(`${id}: hablante ${speakerId} no registrado`);
  }
  const speakers = [...V3_DEFAULT_SPEAKERS, ...(spec.extraSpeakers ?? [])];

  const parts = spec.parts.map(([es, en], index) => {
    const number = index + 1;
    const first = index * 8 + 1;
    const last = first + 7;
    const segmentIds = spec.story
      .slice(index * 8, last)
      .map(([suffix]) => `${id}-${suffix}`);
    return v3part(`${id}-p${number}`, txt(es, en), segmentIds, `${id}-part-${number}`);
  });
  if (parts.some((part) => part.segmentIds.length !== 8)) {
    throw new Error(`${id}: cada parte debe cubrir 8 fragmentos`);
  }

  const partItems = spec.partExercises.map((exercise, index) => {
    const number = index + 1;
    const itemId = `${id}-p${number}`;
    return makeV3Item({
      id: itemId,
      level: spec.level,
      contextId: id,
      kind: "part",
      partId: `${id}-p${number}`,
      prompt: V3_PARAPHRASE_INSTRUCTION,
      segmentIds: parts[index].segmentIds,
      options: optionsFrom(itemId, exercise.options, exercise.answer),
      answerId: `${itemId}-opt-${exercise.answer}`,
      trap: "palabra",
      source,
      newWords: exercise.newWords,
      audioKey: itemId,
    });
  });

  const finalItems = spec.finals.map((final, index) => {
    const number = index + 1;
    const itemId = `${id}-f${number}`;
    return makeV3Item({
      id: itemId,
      level: spec.level,
      contextId: id,
      kind: "final",
      prompt: txt(final.es, final.en),
      promptAudioId: makeAudioKey(itemId, "prompt"),
      promptAudioText: final.ru,
      segmentIds: final.evidence.map((suffix) => `${id}-${suffix}`),
      options: optionsFrom(itemId, final.options, final.answer),
      answerId: `${itemId}-opt-${final.answer}`,
      trap: final.trap,
      source,
      newWords: final.newWords,
      audioKey: itemId,
    });
  });

  return {
    id,
    level: spec.level,
    labelRu: spec.labelRu,
    title: txt(spec.title[0], spec.title[1]),
    description: txt(spec.description[0], spec.description[1]),
    requires: spec.requires,
    story,
    speakers,
    parts,
    items: [...partItems, ...finalItems],
  };
}
