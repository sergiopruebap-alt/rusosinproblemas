export type DraftLevel = "A1" | "A2" | "B1" | "B2";

export type DraftPos =
  | "sustantivo"
  | "adjetivo"
  | "verbo"
  | "preposición"
  | "conjunción"
  | "pronombre"
  | "adverbio"
  | "partícula"
  | "interjección"
  | "fórmula"
  | "abreviatura"
  | "expresión"
  | "sílaba"
  | "letra";

export type DraftSource =
  | "doroga1-cap001"
  | "doroga1-cap002"
  | "doroga1-cap003"
  | "doroga2-cap001"
  | "doroga2-cap002"
  | "doroga2-cap003"
  | "doroga2-cap004"
  | "doroga2-cap005"
  | "doroga2-cap006"
  | "sputnik-cap001"
  | "sputnik-cap002"
  | "glagoly-1000"
  | "trki-a1"
  | "trki-a2"
  | "trki-b1"
  | "trki-b2"
  | "dictado"
  | "escucha"
  | "lectura"
  | "elaborado";

export interface DraftExample {
  ru: string;
  es: string;
  source: DraftSource;
  /** Matiz de uso, contexto situacional o registro. */
  note?: string;
}

export interface DraftSense {
  es: string;
  examples: DraftExample[];
}

/** Puntualización de uso: ejemplo ruso y explicación en ambos idiomas. */
export interface DraftUsageDetail {
  ru: string;
  es: string;
  en: string;
}

/** Nota de uso para pronombres y otras palabras con mecánica cerrada. */
export interface DraftUsage {
  /** Lista cerrada de formas o patrones rusos válidos. */
  forms: string[];
  /** Infinitivos o palabras que lo acompañan de forma habitual. */
  with: string[];
  /**
   * Fórmula general, de lo abstracto a lo concreto: categoría + caso/regla.
   * Ejemplo: «вам + verbo (нсв / св) → dativo».
   */
  general?: string;
  /**
   * Aplicaciones concretas de la fórmula, con su desenlace.
   * Ejemplo: «вам + позвонить (св) → dativo».
   */
  patterns?: string[];
  /** Puntualizaciones bilingües bajo las aplicaciones; no siempre existen. */
  details?: DraftUsageDetail[];
  /** Explicación del contexto de uso en español. */
  es: string;
  /** Explicación del contexto de uso en inglés. */
  en: string;
  /** Advertencia puntual: solo se añade cuando el término lo amerita. */
  note?: { es: string; en: string };
}

export interface DraftRelated {
  module: string;
  id: string;
}

export interface DraftVocabEntry {
  id: string;
  /** Forma literal extraída del capítulo. */
  ru: string;
  lemma: string;
  pos: DraftPos;
  gender?: DraftGender;
  level: DraftLevel;
  book: "Дорога в Россию 1" | "Дорога в Россию 2" | "Дорога в Россию 3" | "Sputnik";
  chapter: number;
  senses: DraftSense[];
  relatedTo: DraftRelated[];
  usage?: DraftUsage;
}

export type DraftGender = "m" | "f" | "n" | "pl";

export type VerbAspect = "нсв" | "св";

export interface DraftVerbEntry {
  id: string;
  /** Puesto del PDF Глаголы.pdf, del 1 al 1000. */
  rank: number;
  ru: string;
  translation: string;
  aspect: VerbAspect;
  /** Solo las formas generales o más usadas; no se exige el paradigma completo. */
  conjugations: {
    presente?: string;
    futuro?: string;
    pasado?: string;
    imperativo?: string;
  };
  examples: DraftExample[];
  relatedTo: DraftRelated[];
}
