// Formato compacto de entrada para las biografías de Lectura.

import type { LecturaLevel, LecturaTrapKind } from "./lectura-types";

export type LecturaCard = readonly [
  preguntaRu: string,
  preguntaEs: string,
  preguntaEn: string,
  respuestaCorrectaRu: string,
  incorrectas: readonly [string, string, string, string],
  hechoQueLaJustificaRu: string,
  parrafo: number,
  trampa: LecturaTrapKind
];

export function card(
  preguntaRu: string,
  preguntaEs: string,
  preguntaEn: string,
  respuestaCorrectaRu: string,
  incorrectas: readonly [string, string, string, string],
  hechoQueLaJustificaRu: string,
  parrafo: number,
  trampa: LecturaTrapKind
): LecturaCard {
  return [
    preguntaRu,
    preguntaEs,
    preguntaEn,
    respuestaCorrectaRu,
    incorrectas,
    hechoQueLaJustificaRu,
    parrafo,
    trampa,
  ];
}

export interface LecturaContextSpec {
  id: string;
  level: LecturaLevel;
  labelRu: string;
  title: readonly [es: string, en: string];
  description: readonly [es: string, en: string];
  requires: readonly string[];
  sourceLabel: string;
  sourceReference: string;
  sourceUrl?: string;
  paragraphs: readonly string[];
  direct: readonly LecturaCard[];
  criterion: readonly LecturaCard[];
}
