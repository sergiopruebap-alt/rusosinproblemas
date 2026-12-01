// Tipos del corpus de Lectura. Los textos son adaptaciones de las biografías
// que aparecen en «Дорога в Россию» y «Спутник»; se citan como inspiración y
// no se presentan como transcripción literal ni oficial.

export type LecturaLevel = "A1" | "A2" | "B1" | "B2";

export const LECTURA_LEVELS: readonly LecturaLevel[] = ["A1", "A2", "B1", "B2"];

export const LECTURA_CONTENT_VERSION = 1;

// 18 preguntas: 6 de comprensión directa y 12 de criterio (6 de inferencia y
// 6 de evidencia). Se aprueba con el 80 % y todas respondidas: 15/18.
export const LECTURA_PASS_RATIO = 0.8;
export const LECTURA_QUESTIONS = 18;
export const LECTURA_PASS_MARK = 15;

export type LecturaTrapKind =
  | "persona"
  | "lugar"
  | "tiempo"
  | "numero"
  | "causa"
  | "negacion"
  | "inferencia"
  | "evidencia";

export type LecturaPhase = "comprension" | "inferencia" | "evidencia";

export interface LecturaText {
  es: string;
  en: string;
}

export interface LecturaSource {
  label: string;
  reference: string;
  // Enlace público a la fuente original; opcional en el catálogo inicial.
  url?: string;
}

export interface LecturaOption {
  id: string;
  ru: string;
  // Las incorrectas explican por qué no sirven; la correcta va vacía.
  why: LecturaText;
}

export interface LecturaMetrics {
  words: number;
  chars: number;
  clauses: number;
  newWords: number;
}

export interface LecturaItem {
  id: string;
  level: LecturaLevel;
  contextId: string;
  number: number;
  kind: "directa" | "criterio";
  phase: LecturaPhase;
  trap: LecturaTrapKind;
  promptRu: string;
  prompt: LecturaText;
  options: readonly LecturaOption[];
  answerId: string;
  evidenceIndex: number;
  // Hecho literal del párrafo citado; la respuesta correcta es su paráfrasis.
  evidenceRu: string;
  source: LecturaSource;
  metrics: LecturaMetrics;
}

export interface LecturaContext {
  id: string;
  level: LecturaLevel;
  labelRu: string;
  title: LecturaText;
  description: LecturaText;
  requires: readonly string[];
  source: LecturaSource;
  // Texto completo y ordenado. La vista lo muestra íntegro antes de ocultarlo.
  paragraphs: readonly string[];
  items: readonly LecturaItem[];
}

export function countLecturaWords(value: string): number {
  const trimmed = value.trim();
  return trimmed ? trimmed.split(/\s+/).length : 0;
}

export function countLecturaClauses(value: string): number {
  return Math.max(1, value.split(/[.!?…]+/).filter((part) => part.trim()).length);
}
