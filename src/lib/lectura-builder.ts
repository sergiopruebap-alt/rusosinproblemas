// Constructor común de los contextos de Lectura. Cada fichero de biografía
// aporta el texto completo y doce tarjetas: seis de comprensión directa y seis
// de criterio. El builder deriva las 18 preguntas, las 90 opciones y las
// explicaciones ES/EN sin repetir código en cada biografía.

import {
  countLecturaClauses,
  countLecturaWords,
  LECTURA_QUESTIONS,
  type LecturaContext,
  type LecturaItem,
  type LecturaLevel,
  type LecturaOption,
  type LecturaPhase,
  type LecturaSource,
  type LecturaText,
  type LecturaTrapKind,
} from "./lectura-types";

export { card } from "./lectura-spec";
export type { LecturaCard, LecturaContextSpec } from "./lectura-spec";

const ANSWER_KEYS = ["a", "b", "c", "d", "e"] as const;
export type LecturaAnswerKey = (typeof ANSWER_KEYS)[number];

const NEW_WORDS_BY_LEVEL: Record<LecturaLevel, number> = {
  A1: 3,
  A2: 5,
  B1: 7,
  B2: 9,
};

export function lecturaText(es: string, en: string): LecturaText {
  return { es, en };
}

function itemsFromCards(
  spec: import("./lectura-spec").LecturaContextSpec
): readonly LecturaItem[] {
  const source: LecturaSource = {
    label: spec.sourceLabel,
    reference: spec.sourceReference,
    ...(spec.sourceUrl ? { url: spec.sourceUrl } : {}),
  };
  const items: LecturaItem[] = [];

  const pushItem = (
    number: number,
    kind: "directa" | "criterio",
    phase: LecturaPhase,
    trap: LecturaTrapKind,
    promptRu: string,
    prompt: LecturaText,
    correctRu: string,
    wrong: readonly string[],
    evidenceIndex: number,
    evidenceRu: string
  ) => {
    const keyIndex = (number - 1) % ANSWER_KEYS.length;
    const correctKey = ANSWER_KEYS[keyIndex];
    const remaining = [...ANSWER_KEYS.filter((key) => key !== correctKey)];
    const byKey = new Map<LecturaAnswerKey, string>();
    byKey.set(correctKey, correctRu);
    wrong.forEach((value, index) => byKey.set(remaining[index], value));

    const options: LecturaOption[] = ANSWER_KEYS.map((key) => {
      const ru = byKey.get(key)!;
      return {
        id: `${spec.id}-q${number}-opt-${key}`,
        ru,
        why:
          key === correctKey
            ? lecturaText("", "")
            : lecturaText(
                `No se deduce del pasaje señalado. El texto permite afirmar «${correctRu}» porque «${evidenceRu}».`,
                `It is not supported by the cited passage. The text supports “${correctRu}” because “${evidenceRu}”.`
              ),
      };
    });

    const levelBase = NEW_WORDS_BY_LEVEL[spec.level];
    items.push({
      id: `${spec.id}-q${number}`,
      level: spec.level,
      contextId: spec.id,
      number,
      kind,
      phase,
      trap,
      promptRu,
      prompt,
      options,
      answerId: `${spec.id}-q${number}-opt-${correctKey}`,
      evidenceIndex,
      evidenceRu,
      source,
      metrics: {
        words: countLecturaWords(correctRu),
        chars: correctRu.length,
        clauses: countLecturaClauses(correctRu),
        newWords: levelBase + (phase === "comprension" ? 0 : phase === "inferencia" ? 1 : 2),
      },
    });
  };

  spec.direct.forEach((row, index) => {
    pushItem(
      index + 1,
      "directa",
      "comprension",
      row[7],
      row[0],
      lecturaText(row[1], row[2]),
      row[3],
      row[4],
      row[6],
      row[5]
    );
  });

  spec.criterion.forEach((row, index) => {
    pushItem(
      index + 7,
      "criterio",
      "inferencia",
      row[7],
      row[0],
      lecturaText(row[1], row[2]),
      row[3],
      row[4],
      row[6],
      row[5]
    );
  });

  const evidenceAnswers = spec.criterion.map((row) => row[5]);
  spec.criterion.forEach((row, index) => {
    pushItem(
      index + 13,
      "criterio",
      "evidencia",
      "evidencia",
      `Какой факт текста подтверждает вывод: «${row[3]}»?`,
      lecturaText(
        `¿Qué dato del texto permite afirmar: «${row[3]}»?`,
        `Which fact in the text supports the conclusion “${row[3]}”?`
      ),
      row[5],
      evidenceAnswers.filter((_, other) => other !== index),
      row[6],
      row[5]
    );
  });

  return items;
}

export function buildLecturaContext(
  spec: import("./lectura-spec").LecturaContextSpec
): LecturaContext {
  const fail = (message: string) => {
    throw new Error(`${spec.id}: ${message}`);
  };
  if (spec.paragraphs.length < 6 || spec.paragraphs.length > 12) {
    fail("el texto debe tener entre 6 y 12 párrafos");
  }
  if (spec.direct.length !== 6) fail("deben ser 6 preguntas de comprensión directa");
  if (spec.criterion.length !== 6) fail("deben ser 6 tarjetas de criterio");
  if (new Set(spec.criterion.map((row) => row[5])).size !== 6) {
    fail("los hechos de evidencia deben ser distintos");
  }
  for (const row of [...spec.direct, ...spec.criterion]) {
    if (row[4].length !== 4 || new Set([row[3], ...row[4]]).size !== 5) {
      fail("cada tarjeta necesita una respuesta correcta y cuatro incorrectas distintas");
    }
    if (!row[5].trim()) fail("falta el hecho que justifica la respuesta");
    if (!row[0].includes("?")) fail(`la pregunta en ruso debe llevar ? (${row[0]})`);
    if (!row[1].includes("?") || !row[2].includes("?")) {
      fail("la pregunta debe llevar ? en español e inglés");
    }
    if (row[6] < 1 || row[6] > spec.paragraphs.length) {
      fail(`índice de párrafo fuera de rango: ${row[6]}`);
    }
  }
  const items = itemsFromCards(spec);
  if (items.length !== LECTURA_QUESTIONS) fail("el contexto debe tener 18 preguntas");

  return {
    id: spec.id,
    level: spec.level,
    labelRu: spec.labelRu,
    title: lecturaText(spec.title[0], spec.title[1]),
    description: lecturaText(spec.description[0], spec.description[1]),
    requires: spec.requires,
    source: {
      label: spec.sourceLabel,
      reference: spec.sourceReference,
      ...(spec.sourceUrl ? { url: spec.sourceUrl } : {}),
    },
    paragraphs: spec.paragraphs,
    items,
  };
}
