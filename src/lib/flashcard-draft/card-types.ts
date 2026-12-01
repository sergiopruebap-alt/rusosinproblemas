/**
 * Modelo lexicográfico de la tarjeta Flashcard.
 *
 * Reproduce el esquema cerrado del generador de tarjetas: una entrada por
 * palabra, forma o expresión, con anverso, reverso, panel de uso, ejercicios,
 * enlaces y control de calidad. Los campos que no aplican son `null` o `[]`;
 * nunca se rellenan con texto genérico.
 */

export type FlashTipo =
  | "sustantivo"
  | "verbo"
  | "adjetivo"
  | "adverbio"
  | "pronombre"
  | "numeral"
  | "preposicion"
  | "conjuncion"
  | "particula"
  | "interjeccion"
  | "palabra_predicativa"
  | "participio"
  | "gerundio"
  | "expresion";

export type FlashSubtipo =
  // pronombre
  | "personal"
  | "reflexivo"
  | "posesivo"
  | "demostrativo"
  | "interrogativo"
  | "relativo"
  | "indefinido"
  | "negativo"
  | "determinativo"
  | "reciproco"
  // adjetivo
  | "calificativo"
  | "relativo"
  | "posesivo"
  // adverbio
  | "modo"
  | "lugar"
  | "tiempo"
  | "cantidad"
  | "causa"
  // numeral
  | "cardinal"
  | "ordinal"
  | "colectivo"
  // conjunción
  | "coordinante"
  | "subordinante"
  // partícula
  | "negativa"
  | "interrogativa"
  | "enfatica"
  | "modal"
  | "limitativa"
  // expresión
  | "saludo"
  | "cortesia"
  | "refran"
  | "locucion"
  | "frase_util";

export type FlashAlerta =
  | "irregular"
  | "excepcion_genero"
  | "solo_singular"
  | "solo_plural"
  | "indeclinable"
  | "vocal_fugitiva"
  | "defectivo"
  | "impersonal"
  | "homografo"
  | "falso_amigo"
  | "verbo_de_movimiento"
  | "rige_caso_inesperado"
  | "aspecto_irregular";

export type FlashRegistro =
  | "neutral"
  | "formal"
  | "libresco"
  | "coloquial"
  | "vulgar"
  | "arcaico"
  | "jerga";

export type FlashNivel = "A1" | "A2" | "B1" | "B2" | "C1" | "C2";

export type FlashRelacion =
  | "igual"
  | "distinto"
  | "falso_amigo"
  | "sin_equivalente";

export type FlashFrecuencia = "alta" | "media" | "baja";
export type FlashConfianza = "alta" | "media" | "baja";

/** Lista cerrada de temas de la app. Máximo dos por tarjeta. */
export const FLASH_TEMAS = [
  "personas",
  "familia",
  "saludos",
  "ciudad",
  "casa",
  "estudios",
  "trabajo",
  "comida",
  "tiempo",
  "transporte",
  "compras",
  "cuerpo",
  "naturaleza",
  "cultura",
  "viajes",
  "comunicacion",
  "numeros",
  "objetos",
  "lugares",
  "movimiento",
  "estado",
  "general",
] as const;

export type FlashTema = (typeof FLASH_TEMAS)[number];

export interface FlashExample {
  ru: string;
  es: string;
  foco: string;
  /** Lectura literal del PDF cuando el OCR exigió corrección. */
  nota_origen?: string;
}

export interface FlashCollocation {
  ru: string;
  es: string;
}

export interface FlashConfusable {
  palabra: string;
  diferencia: string;
}

export interface FlashRelaciones {
  sinonimos: string[];
  antonimos: string[];
  familia: string[];
  confundibles: FlashConfusable[];
}

export interface FlashEsencial {
  formula: string;
  paralelo_es: {
    relacion: FlashRelacion;
    nota: string;
  };
  /** Índice 0–2 del ejemplo que se muestra en modo básico. */
  ejemplo_basico: number;
}

/**
 * Objeto de forma variable según el tipo. Las claves siguen el esquema
 * (genero, aspecto, casos_que_rige…) y el renderizador las etiqueta.
 */
export type FlashForma = Record<string, unknown> | null;

export interface FlashPanel {
  esencial: FlashEsencial;
  forma: FlashForma;
  reccion: string | null;
  aspecto_tiempo: string | null;
  polaridad: string | null;
  contextos: string[];
  colocaciones: FlashCollocation[];
  ejemplos: FlashExample[];
  trampas: string[];
  relaciones: FlashRelaciones;
  pronunciacion: string | null;
  mnemotecnia: string | null;
  cultura: string | null;
}

export interface FlashCloze {
  frase: string;
  respuesta: string;
  pista: string;
}

export interface FlashEsRu {
  frase_es: string;
  respuesta_ru: string;
}

export interface FlashEleccion {
  pregunta: string;
  opciones: string[];
  respuesta: string;
}

export interface FlashEjercicios {
  cloze: FlashCloze | null;
  es_ru: FlashEsRu | null;
  eleccion: FlashEleccion | null;
}

export interface FlashEnlaces {
  lema: string | null;
  pareja_aspectual: string | null;
  formas_relacionadas: string[];
}

export interface FlashCalidad {
  confianza: FlashConfianza;
  revisar: string[];
}

export interface FlashCard {
  id: string;
  palabra: string;
  lema: string;
  es_forma: boolean;
  tipo: FlashTipo;
  subtipo: FlashSubtipo | null;
  tema: FlashTema[];
  nivel: FlashNivel;
  frecuencia: FlashFrecuencia;
  registro: FlashRegistro;
  /** 1 = fácil, 5 = muy difícil para un hispanohablante. */
  dificultad_hispano: number;
  alertas: FlashAlerta[];
  /** Sílaba tónica en notación técnica; nunca se muestra en la interfaz. */
  acento_oculto: string;
  anverso: {
    etiquetas: string[];
    dato_clave: string;
  };
  reverso: {
    traducciones: string[];
    forma_de: string | null;
  };
  panel: FlashPanel;
  ejercicios: FlashEjercicios;
  enlaces: FlashEnlaces;
  calidad: FlashCalidad;
}

/** Etiquetas legibles para las claves de `panel.forma`. */
export const FLASH_FORMA_LABELS: Record<
  string,
  { es: string; en: string }
> = {
  // sustantivo
  genero: { es: "Género", en: "Gender" },
  animado: { es: "Animado", en: "Animate" },
  declinacion: { es: "Declinación", en: "Declension" },
  formas_clave: { es: "Formas clave", en: "Key forms" },
  nom_sg: { es: "Nominativo sg.", en: "Nominative sg." },
  gen_sg: { es: "Genitivo sg.", en: "Genitive sg." },
  nom_pl: { es: "Nominativo pl.", en: "Nominative pl." },
  gen_pl: { es: "Genitivo pl.", en: "Genitive pl." },
  irregularidades: { es: "Irregularidades", en: "Irregularities" },
  solo_sg: { es: "Solo singular", en: "Singular only" },
  solo_pl: { es: "Solo plural", en: "Plural only" },
  preposicion_habitual: { es: "Preposición habitual", en: "Usual preposition" },
  locativo: { es: "Locativo", en: "Locative" },
  genitivo_partitivo: { es: "Genitivo partitivo", en: "Partitive genitive" },
  explicacion: { es: "Explicación", en: "Explanation" },
  // verbo
  aspecto: { es: "Aspecto", en: "Aspect" },
  pareja_aspectual: { es: "Pareja aspectual", en: "Aspectual pair" },
  transitivo: { es: "Transitivo", en: "Transitive" },
  reflexivo: { es: "Reflexivo", en: "Reflexive" },
  conjugacion: { es: "Conjugación", en: "Conjugation" },
  ya: { es: "я", en: "я" },
  ty: { es: "ты", en: "ты" },
  oni: { es: "они", en: "они" },
  presente: { es: "Presente", en: "Present" },
  futuro: { es: "Futuro", en: "Future" },
  pasado: { es: "Pasado", en: "Past" },
  m: { es: "masculino", en: "masculine" },
  f: { es: "femenino", en: "feminine" },
  mn: { es: "plural", en: "plural" },
  imperativo: { es: "Imperativo", en: "Imperative" },
  infinitivo_acompanante: {
    es: "Infinitivo acompañante",
    en: "Accompanying infinitive",
  },
  movimiento: { es: "Movimiento", en: "Motion" },
  marcadores_aspectuales: {
    es: "Marcadores aspectuales",
    en: "Aspect markers",
  },
  defectivo: { es: "Defectivo", en: "Defective" },
  impersonal: { es: "Impersonal", en: "Impersonal" },
  // pronombre
  persona: { es: "Persona", en: "Person" },
  numero: { es: "Número", en: "Number" },
  caso: { es: "Caso", en: "Case" },
  lema: { es: "Lema", en: "Lemma" },
  paradigma: { es: "Paradigma", en: "Paradigm" },
  forma_con_preposicion: {
    es: "Forma con preposición",
    en: "Form with preposition",
  },
  usos_caso: { es: "Usos del caso", en: "Case uses" },
  negacion: { es: "En negación", en: "In negation" },
  // adjetivo
  forma_corta: { es: "Forma corta", en: "Short form" },
  comparativo: { es: "Comparativo", en: "Comparative" },
  superlativo: { es: "Superlativo", en: "Superlative" },
  reccion: { es: "Rección", en: "Government" },
  // numeral
  concordancia: { es: "Concordancia", en: "Agreement" },
  // adverbio / preposición / conjunción / partícula
  subtipo: { es: "Subtipo", en: "Subtype" },
  diferencia_predicativa: {
    es: "Frente a palabra predicativa",
    en: "Vs. predicative word",
  },
  casos_que_rige: { es: "Casos que rige", en: "Cases governed" },
  pares_contrastivos: { es: "Pares contrastivos", en: "Contrasting pairs" },
  variantes: { es: "Variantes", en: "Variants" },
  coma_obligatoria: { es: "Coma obligatoria", en: "Mandatory comma" },
  modo_tiempo: { es: "Modo o tiempo", en: "Mood or tense" },
  posicion: { es: "Posición", en: "Position" },
  efecto: { es: "Efecto", en: "Effect" },
  // palabra predicativa / participio / gerundio / expresión
  construccion: { es: "Construcción", en: "Construction" },
  pasado_futuro: { es: "Pasado y futuro", en: "Past and future" },
  verbo_base: { es: "Verbo base", en: "Base verb" },
  voz: { es: "Voz", en: "Voice" },
  tiempo: { es: "Tiempo", en: "Tense" },
  formacion: { es: "Formación", en: "Formation" },
  situacion: { es: "Situación de uso", en: "Usage situation" },
  respuesta_habitual: { es: "Respuesta habitual", en: "Usual reply" },
};
