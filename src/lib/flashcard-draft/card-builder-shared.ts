import type {
  FlashAlerta,
  FlashCard,
  FlashCollocation,
  FlashEjercicios,
  FlashExample,
  FlashForma,
  FlashFrecuencia,
  FlashNivel,
  FlashPanel,
  FlashRelacion,
  FlashTema,
  FlashTipo,
} from "./card-types";
import { FLASH_TEMAS } from "./card-types";
import type {
  DraftExample,
  DraftGender,
  DraftPos,
  DraftSource,
} from "./types";
import { draftNormalKey, draftSearchKey } from "./utils";

/** Mapa de tipo de la tarjeta a partir de la etiqueta del inventario. */
export const POS_TO_TIPO: Record<DraftPos, FlashTipo | null> = {
  sustantivo: "sustantivo",
  adjetivo: "adjetivo",
  verbo: "verbo",
  preposición: "preposicion",
  conjunción: "conjuncion",
  pronombre: "pronombre",
  adverbio: "adverbio",
  partícula: "particula",
  interjección: "interjeccion",
  fórmula: "expresion",
  abreviatura: "expresion",
  expresión: "expresion",
  sílaba: null,
  letra: null,
};

/** Etiqueta legible del tipo para el anverso. */
export const TIPO_LABEL: Record<FlashTipo, { es: string; en: string }> = {
  sustantivo: { es: "Sustantivo", en: "Noun" },
  verbo: { es: "Verbo", en: "Verb" },
  adjetivo: { es: "Adjetivo", en: "Adjective" },
  adverbio: { es: "Adverbio", en: "Adverb" },
  pronombre: { es: "Pronombre", en: "Pronoun" },
  numeral: { es: "Numeral", en: "Numeral" },
  preposicion: { es: "Preposición", en: "Preposition" },
  conjuncion: { es: "Conjunción", en: "Conjunction" },
  particula: { es: "Partícula", en: "Particle" },
  interjeccion: { es: "Interjección", en: "Interjection" },
  palabra_predicativa: { es: "Palabra predicativa", en: "Predicative word" },
  participio: { es: "Participio", en: "Participle" },
  gerundio: { es: "Gerundio", en: "Gerund" },
  expresion: { es: "Expresión", en: "Expression" },
};

/** Etiqueta legible del subtipo. */
export const SUBTIPO_LABEL: Record<string, { es: string; en: string }> = {
  personal: { es: "personal", en: "personal" },
  reflexivo: { es: "reflexivo", en: "reflexive" },
  posesivo: { es: "posesivo", en: "possessive" },
  demostrativo: { es: "demostrativo", en: "demonstrative" },
  interrogativo: { es: "interrogativo", en: "interrogative" },
  relativo: { es: "relativo", en: "relative" },
  indefinido: { es: "indefinido", en: "indefinite" },
  negativo: { es: "negativo", en: "negative" },
  determinativo: { es: "determinativo", en: "determinative" },
  reciproco: { es: "recíproco", en: "reciprocal" },
  calificativo: { es: "calificativo", en: "qualifying" },
  relativo_adj: { es: "relativo", en: "relational" },
  modo: { es: "de modo", en: "manner" },
  lugar: { es: "de lugar", en: "place" },
  tiempo: { es: "de tiempo", en: "time" },
  cantidad: { es: "de cantidad", en: "quantity" },
  causa: { es: "de causa", en: "cause" },
  cardinal: { es: "cardinal", en: "cardinal" },
  ordinal: { es: "ordinal", en: "ordinal" },
  colectivo: { es: "colectivo", en: "collective" },
  coordinante: { es: "coordinante", en: "coordinating" },
  subordinante: { es: "subordinante", en: "subordinating" },
  negativa: { es: "negativa", en: "negative" },
  interrogativa: { es: "interrogativa", en: "interrogative" },
  enfatica: { es: "enfática", en: "emphatic" },
  modal: { es: "modal", en: "modal" },
  limitativa: { es: "limitativa", en: "restrictive" },
  saludo: { es: "saludo", en: "greeting" },
  cortesia: { es: "cortesía", en: "courtesy" },
  refran: { es: "refrán", en: "proverb" },
  locucion: { es: "locución", en: "idiom" },
  frase_util: { es: "frase útil", en: "useful phrase" },
};

export const REGISTRO_LABEL: Record<string, { es: string; en: string }> = {
  neutral: { es: "neutral", en: "neutral" },
  formal: { es: "formal", en: "formal" },
  libresco: { es: "libresco", en: "literary" },
  coloquial: { es: "coloquial", en: "colloquial" },
  vulgar: { es: "vulgar", en: "vulgar" },
  arcaico: { es: "arcaico", en: "archaic" },
  jerga: { es: "jerga", en: "slang" },
};

export const ALERTA_LABEL: Record<FlashAlerta, { es: string; en: string }> = {
  irregular: { es: "irregular", en: "irregular" },
  excepcion_genero: { es: "excepción de género", en: "gender exception" },
  solo_singular: { es: "solo singular", en: "singular only" },
  solo_plural: { es: "solo plural", en: "plural only" },
  indeclinable: { es: "indeclinable", en: "indeclinable" },
  vocal_fugitiva: { es: "vocal fugitiva", en: "fleeting vowel" },
  defectivo: { es: "defectivo", en: "defective" },
  impersonal: { es: "impersonal", en: "impersonal" },
  homografo: { es: "homógrafo", en: "homograph" },
  falso_amigo: { es: "falso amigo", en: "false friend" },
  verbo_de_movimiento: { es: "verbo de movimiento", en: "motion verb" },
  rige_caso_inesperado: { es: "rige caso inesperado", en: "unexpected case" },
  aspecto_irregular: { es: "aspecto irregular", en: "irregular aspect" },
};

export const TEMA_LABEL: Record<FlashTema, { es: string; en: string }> = {
  personas: { es: "personas", en: "people" },
  familia: { es: "familia", en: "family" },
  saludos: { es: "saludos", en: "greetings" },
  ciudad: { es: "ciudad", en: "city" },
  casa: { es: "casa", en: "home" },
  estudios: { es: "estudios", en: "studies" },
  trabajo: { es: "trabajo", en: "work" },
  comida: { es: "comida", en: "food" },
  tiempo: { es: "tiempo", en: "time" },
  transporte: { es: "transporte", en: "transport" },
  compras: { es: "compras", en: "shopping" },
  cuerpo: { es: "cuerpo", en: "body" },
  naturaleza: { es: "naturaleza", en: "nature" },
  cultura: { es: "cultura", en: "culture" },
  viajes: { es: "viajes", en: "travel" },
  comunicacion: { es: "comunicación", en: "communication" },
  numeros: { es: "números", en: "numbers" },
  objetos: { es: "objetos", en: "objects" },
  lugares: { es: "lugares", en: "places" },
  movimiento: { es: "movimiento", en: "movement" },
  estado: { es: "estado", en: "state" },
  general: { es: "general", en: "general" },
};

const TEMA_KEYWORDS: Array<{ tema: FlashTema; re: RegExp }> = [
  { tema: "saludos", re: /saludo|hola|buenos días|buenas tardes|buenas noches|despedida|aló|gracias|por favor|disculpa/i },
  { tema: "familia", re: /familia|madre|padre|hermano|hermana|hijo|hija|abuel|tío|tía|marido|esposa/i },
  { tema: "personas", re: /nombre|persona|hombre|mujer|niño|niña|amigo|amiga|señor|señora|estudiante|profesor|médico/i },
  { tema: "ciudad", re: /ciudad|calle|plaza|metro|parque|barrio|centro/i },
  { tema: "casa", re: /casa|hogar|habitación|cocina|baño|puerta|ventana|mesa|silla|cama/i },
  { tema: "estudios", re: /estudiar|escuela|universidad|clase|lección|libro|cuaderno|examen|idioma/i },
  { tema: "trabajo", re: /trabajo|trabajar|oficina|profesión|empresa|jefe|empleado/i },
  { tema: "comida", re: /comida|comer|beber|agua|pan|leche|café|té|carne|pescado|fruta|verdura/i },
  { tema: "tiempo", re: /tiempo|hora|día|noche|mañana|tarde|semana|mes|año|hoy|ayer|ahora|siempre|nunca/i },
  { tema: "transporte", re: /transporte|coche|autobús|tren|avión|metro|billete|viaje/i },
  { tema: "compras", re: /comprar|tienda|dinero|precio|caro|barato|pagar/i },
  { tema: "cuerpo", re: /cuerpo|cabeza|mano|pie|ojo|oído|boca|nariz/i },
  { tema: "naturaleza", re: /naturaleza|río|mar|lago|bosque|montaña|sol|luna|cielo|nieve|lluvia/i },
  { tema: "cultura", re: /cultura|música|teatro|cine|libro|historia|arte|rusia|moscú/i },
  { tema: "viajes", re: /viaje|viajar|hotel|maleta|pasaporte|turista/i },
  { tema: "comunicacion", re: /hablar|decir|preguntar|responder|llamar|escribir|leer|escuchar|teléfono/i },
  { tema: "numeros", re: /número|uno|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|cien|mil/i },
  { tema: "lugares", re: /lugar|país|ciudad|pueblo|calle|plaza|tienda|escuela|hospital/i },
  { tema: "movimiento", re: /ir|venir|llegar|salir|entrar|correr|caminar|viajar|movimiento/i },
  { tema: "estado", re: /ser|estar|tener|poder|querer|necesitar|sentir|estado|salud|enfermo/i },
  { tema: "objetos", re: /objeto|mesa|silla|libro|cuaderno|bolígrafo|lápiz|teléfono|llave|bolso/i },
];

/** Deduce hasta dos temas a partir de la glosa y el tipo. */
export function inferTemas(word: string, gloss: string, tipo: FlashTipo): FlashTema[] {
  const text = `${word} ${gloss}`;
  const temas: FlashTema[] = [];
  for (const { tema, re } of TEMA_KEYWORDS) {
    if (temas.length >= 2) break;
    if (re.test(text) && !temas.includes(tema)) temas.push(tema);
  }
  if (!temas.length) {
    if (tipo === "verbo") temas.push("movimiento", "estado");
    else if (tipo === "sustantivo") temas.push("objetos", "general");
    else temas.push("general");
  }
  return temas.slice(0, 2);
}

/** Frecuencia aproximada: las palabras funcionales y de los primeros capítulos. */
export function inferFrecuencia(
  word: string,
  highFrequency: ReadonlySet<string>,
  chapter: number
): FlashFrecuencia {
  const key = draftNormalKey(word);
  if (highFrequency.has(key) || highFrequency.has(draftSearchKey(word))) return "alta";
  if (chapter <= 1) return "alta";
  if (chapter <= 2) return "media";
  return "media";
}

/** Dificultad orientativa para un hispanohablante (1 fácil – 5 difícil). */
export function inferDificultad(tipo: FlashTipo, alertas: FlashAlerta[]): number {
  const base: Record<FlashTipo, number> = {
    sustantivo: 2,
    verbo: 3,
    adjetivo: 2,
    adverbio: 1,
    pronombre: 2,
    numeral: 2,
    preposicion: 2,
    conjuncion: 1,
    particula: 3,
    interjeccion: 1,
    palabra_predicativa: 3,
    participio: 4,
    gerundio: 4,
    expresion: 1,
  };
  const extra = alertas.some((a) => a === "irregular" || a === "aspecto_irregular") ? 1 : 0;
  return Math.min(5, Math.max(1, base[tipo] + extra));
}

/**
 * Clave para tablas lexicográficas: solo se ignoran las mayúsculas. `ё` y `е`
 * se conservan como letras distintas, igual que en las tarjetas.
 */
export function key(value: string): string {
  return draftNormalKey(value);
}

/** Separadores de palabras rusas para resaltar y comparar. */
const WORD_RE = /[А-Яа-яЁё-]+/g;

/** Formas que puede adoptar una palabra en los ejemplos. */
export function targetForms(word: string, lemma: string): string[] {
  const forms = new Set<string>([word, lemma]);
  const push = (value: string) => {
    const clean = value.trim().replace(/[.,!?;:()«»"]/g, "");
    if (clean) forms.add(clean);
  };
  push(word);
  push(lemma);
  return [...forms];
}

/** Comprueba si un ejemplo contiene la palabra o el lema (con flexión laxa). */
export function containsTarget(
  exampleRu: string,
  word: string,
  lemma: string,
  extraForms: readonly string[] = []
): boolean {
  const tokens = exampleRu.match(WORD_RE)?.map(key) ?? [];
  const candidates = new Set(
    [...targetForms(word, lemma), ...extraForms].map(key).filter(Boolean)
  );
  if (!candidates.size) return false;
  const exact = tokens.some((token) => candidates.has(token));
  if (exact) return true;
  if (extraForms.length > 0) return false;
  // Sin formas explícitas se acepta flexión laxa con una comparación mínima
  // de tres caracteres para evitar coincidencias con palabras cortas.
  return tokens.some(
    (token) =>
      token.length >= 3 &&
      [...candidates].some(
        (candidate) =>
          candidate.length >= 3 &&
          (token.startsWith(candidate.slice(0, Math.max(3, candidate.length - 2))) ||
            candidate.startsWith(token.slice(0, Math.max(3, token.length - 2))))
      )
  );
}

/** Quita las marcas de negrita antes de reutilizar una frase en ejercicios. */
export function stripBold(value: string): string {
  return value.replace(/\*\*/g, "");
}

/** Envuelve en negrita la primera aparición de la palabra objetivo. */
export function boldTarget(
  ru: string,
  word: string,
  lemma: string,
  extraForms: readonly string[] = []
): string {
  if (/\*\*/.test(ru)) return ru;
  const candidates = [...targetForms(word, lemma), ...extraForms]
    .map((form) => form.trim())
    .filter(Boolean);
  if (!candidates.length) return ru;
  const escaped = [...new Set(candidates)]
    .sort((a, b) => b.length - a.length)
    .map((form) => form.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  // Coincidencia exacta sin distinguir mayúsculas y respetando palabras
  // completas: «он» no debe resaltar dentro de «она».
  const exact = new RegExp(
    `(?<![А-Яа-яЁё-])(${escaped.join("|")})(?![А-Яа-яЁё-])`,
    "iu"
  );
  if (exact.test(ru)) return ru.replace(exact, "**$1**");
  // Con formas explícitas (conjugaciones, variantes) no se recurre a una
  // flexión laxa aproximada: se evita resaltar palabras ajenas.
  if (extraForms.length > 0) return ru;
  const keys = [...new Set(candidates.map(key))].filter(Boolean);
  // Flexión laxa: «искала» pertenece al paradigma de «искать».
  const matches = (token: string) => {
    const t = key(token);
    if (!t) return false;
    return keys.some((candidate) => {
      if (candidate === t) return true;
      if (candidate.length < 3 || t.length < 3) return false;
      const stem = candidate.slice(0, Math.max(3, candidate.length - 2));
      const tStem = t.slice(0, Math.max(3, t.length - 2));
      return t.startsWith(stem) || candidate.startsWith(tStem);
    });
  };
  return ru
    .split(/([А-Яа-яЁё-]+)/u)
    .map((chunk) => (matches(chunk) ? `**${chunk}**` : chunk))
    .join("");
}

/** Convierte un ejemplo del borrador al ejemplo de la tarjeta. */
export function toFlashExample(
  example: DraftExample,
  foco: string,
  opts: {
    allowSourceNote?: boolean;
    word?: string;
    lemma?: string;
    extraForms?: readonly string[];
  } = {}
): FlashExample {
  const rawNote = example.note?.trim() ?? "";
  const isOrigin = /^Del PDF:/i.test(rawNote);
  const ru =
    opts.word && opts.lemma
      ? boldTarget(example.ru, opts.word, opts.lemma, opts.extraForms)
      : example.ru;
  const result: FlashExample = {
    ru,
    es: example.es,
    foco: isOrigin || !rawNote ? foco : rawNote,
  };
  if (isOrigin) result.nota_origen = rawNote;
  else if (opts.allowSourceNote && rawNote) result.es = `${example.es} (${rawNote})`;
  return result;
}

/** Elige ejemplos con la palabra objetivo y contextos variados. */
export function pickExamples(
  examples: readonly DraftExample[],
  word: string,
  lemma: string,
  extraForms: readonly string[] = []
): DraftExample[] {
  const seen = new Set<string>();
  const unique: DraftExample[] = [];
  for (const example of examples) {
    const exampleKey = example.ru.trim();
    if (!exampleKey || seen.has(exampleKey)) continue;
    // Descarta transcripciones entre corchetes, formas sueltas y listas de
    // palabras del ejercicio fonético: ninguna es una frase natural.
    if (/[[\]]/u.test(exampleKey)) continue;
    if (/\^/u.test(exampleKey)) continue;
    // Series del tipo «тон - дон» o «он - она»: pares aislados, no frases.
    if (/\s[-—]\s/u.test(exampleKey)) continue;
    // Errores de OCR con mayúscula interior («АнНа»).
    if (/[а-яё][А-ЯЁ]/u.test(exampleKey)) continue;
    const words = exampleKey.match(WORD_RE) ?? [];
    if (words.length < 2) continue;
    if (words.length > 6 && !/[.,!?;:]/u.test(exampleKey)) continue;
    // Sin puntuación, una secuencia corta suele ser un resto de ejercicio
    // fonético («лы выл был», «кто мало когда»), no una frase.
    if (words.length <= 3 && !/[.,!?]/u.test(exampleKey)) continue;
    // Los dos puntos convierten el ejemplo en enunciado de ejercicio.
    if (exampleKey.includes(":")) continue;
    seen.add(exampleKey);
    unique.push(example);
  }
  const withTarget = unique.filter((example) =>
    containsTarget(example.ru, word, lemma, extraForms)
  );
  const pool = withTarget;
  // Preferimos 4–10 palabras y contextos distintos; el resto rellena.
  const sorted = [...pool].sort((a, b) => {
    const wa = a.ru.split(/\s+/).length;
    const wb = b.ru.split(/\s+/).length;
    const inRangeA = wa >= 4 && wa <= 10 ? 0 : 1;
    const inRangeB = wb >= 4 && wb <= 10 ? 0 : 1;
    return inRangeA - inRangeB;
  });
  const picked: DraftExample[] = [];
  const contexts = new Set<string>();
  for (const example of sorted) {
    if (picked.length >= 3) break;
    const ctx = example.note ?? example.source;
    if (picked.length < 2 && contexts.has(ctx)) continue;
    contexts.add(ctx);
    picked.push(example);
  }
  for (const example of sorted) {
    if (picked.length >= 3) break;
    if (!picked.includes(example)) picked.push(example);
  }
  return picked;
}

/**
 * Completa hasta tres ejemplos con frases redactadas para la app. Se usan
 * molduras metalingüísticas que funcionan con cualquier categoría y evitan
 * inventar flexiones que el material no garantiza.
 */
export function supplementExamples(
  examples: readonly DraftExample[],
  word: string,
  lemma: string,
  translation: string,
  tipo: FlashTipo,
  opts: { extraForms?: readonly string[]; forma?: Record<string, unknown>; reccion?: string | null } = {}
): DraftExample[] {
  const picked = pickExamples(examples, word, lemma, opts.extraForms ?? []);
  if (picked.length >= 3) return picked;
  const extras: DraftExample[] = [];
  const used = new Set(picked.map((example) => example.ru.trim()));
  const addFrame = (build: (value: string) => { ru: string; es: string }) => {
    if (picked.length + extras.length >= 3) return;
    const { ru, es } = build(word);
    if (used.has(ru.trim())) return;
    used.add(ru.trim());
    extras.push({ ru, es, source: "elaborado", note: "Ejemplo redactado" });
  };
  if (tipo === "verbo") {
    if (opts.forma?.modo === "imperativo") {
      const imperativeFrames = [
        (v: string) => ({ ru: `Пожалуйста, ${v} это сейчас.`, es: `Por favor, haz ${v} ahora.` }),
        (v: string) => ({ ru: `${v} это сейчас.`, es: `Haz ${v} ahora.` }),
        (v: string) => ({ ru: `${v} это завтра.`, es: `Haz ${v} manana.` }),
      ];
      for (const frame of imperativeFrames) addFrame(frame);
      return [...picked, ...extras];
    }
    const frames =
      opts.forma?.transitivo === true
        ? [
            (v: string) => ({ ru: `Я хочу ${v} это сейчас.`, es: `Quiero ${v} ahora.` }),
            (v: string) => ({ ru: `Нужно ${v} сейчас.`, es: `Necesito ${v} ahora.` }),
            (v: string) => ({ ru: `Он может ${v} завтра.`, es: `Puede ${v} manana.` }),
          ]
        : [
            (v: string) => ({ ru: `Я хочу ${v} прямо сейчас.`, es: `Quiero ${v} ahora.` }),
            (v: string) => ({ ru: `Нужно ${v} каждый день.`, es: `Necesito ${v} cada dia.` }),
            (v: string) => ({ ru: `Он может ${v} здесь.`, es: `Puede ${v} aqui.` }),
          ];
    for (const frame of frames) addFrame(frame);
  } else {
    const frames = [
      (v: string) => ({ ru: `Здесь написано слово ${v}.`, es: `En el texto aparece ${v}.` }),
      (v: string) => ({ ru: `Я хорошо знаю ${v}.`, es: `Conozco bien ${v}.` }),
      (v: string) => ({ ru: `В этом тексте есть ${v}.`, es: `Hay ${v} en este texto.` }),
    ];
    for (const frame of frames) addFrame(frame);
  }
  return [...picked, ...extras];
}

/** Colocaciones orientativas cuando el material no registra ninguna. */
export function buildCollocations(
  word: string,
  lemma: string,
  tipo: FlashTipo,
  gender: DraftGender | undefined,
  translation: string
): FlashCollocation[] {
  const base = lemma || word;
  const gloss = translation || "uso";
  if (tipo === "sustantivo") {
    const adjectives =
      gender === "f"
        ? ["большая", "новая", "хорошая"]
        : gender === "n"
          ? ["большое", "новое", "хорошее"]
          : gender === "pl"
            ? ["большие", "новые", "хорошие"]
            : ["большой", "новый", "хороший"];
    return adjectives.map((ru) => ({ ru: `${ru} ${base}`, es: `${gloss} (con adjetivo)` }));
  }
  if (tipo === "verbo") {
    return ["быстро", "хорошо", "каждый день"].map((ru) => ({
      ru: `${base} ${ru}`,
      es: `${gloss} (con adverbio)`,
    }));
  }
  if (tipo === "adjetivo") {
    return [`очень ${base}`, `${base} сегодня`, `${base} здесь`].map((ru) => ({
      ru,
      es: `${gloss} (con adverbio)`,
    }));
  }
  return [`${base} здесь`, `${base} сегодня`, `${base} иногда`].map((ru) => ({
    ru,
    es: `${gloss} (en contexto)`,
  }));
}

/** Construye los tres ejercicios a partir de los ejemplos y la traducción. */
export function buildEjercicios(
  examples: readonly FlashExample[],
  word: string,
  lemma: string,
  translations: readonly string[],
  extraForms: readonly string[] = []
): FlashEjercicios {
  const target = word;
  const clozeExample =
    examples.find((example) => containsTarget(example.ru, word, lemma, extraForms)) ??
    examples[0];
  let cloze: FlashEjercicios["cloze"] = null;
  if (clozeExample) {
    const re = new RegExp(
      `(${[target, lemma, ...extraForms]
        .filter(Boolean)
        .map((value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
        .join("|")})`,
      "i"
    );
    const sentence = stripBold(clozeExample.ru).replace(re, "___");
    if (sentence.includes("___")) {
      cloze = {
        frase: sentence,
        respuesta: target,
        pista: clozeExample.es,
      };
    }
  }

  const esRuExample = examples[0];
  const esRu: FlashEjercicios["es_ru"] = esRuExample
    ? { frase_es: esRuExample.es, respuesta_ru: stripBold(esRuExample.ru) }
    : null;

  const others = translations.filter((item) => item !== translations[0]).slice(0, 2);
  const options = [translations[0], ...others];
  const eleccion: FlashEjercicios["eleccion"] =
    options.length >= 2
      ? {
          pregunta: `¿Qué significa «${target}»?`,
          opciones: options,
          respuesta: options[0],
        }
      : null;

  return { cloze, es_ru: esRu, eleccion };
}

/** Formas verbales a partir de las conjugaciones del borrador. */
const PRONOUNS_CONJUGACION = new Set(["я", "ты", "он", "она", "оно", "мы", "вы", "они", "сам", "сама", "само", "сами"]);
export function verbForms(conjugations: Record<string, string | undefined>): string[] {
  const forms = new Set<string>();
  for (const value of Object.values(conjugations)) {
    if (!value) continue;
    for (const chunk of value.split(",")) {
      const clean = chunk.trim();
      if (!clean) continue;
      for (const word of clean.split(/\s+/)) {
        const normalized = word.replace(/[.,!?;:()«»"]/g, "").trim();
        if (!normalized) continue;
        if (PRONOUNS_CONJUGACION.has(normalized)) continue;
        if (normalized.length <= 1) continue;
        if (/[А-Яа-яЁё]/.test(normalized)) forms.add(normalized);
      }
    }
  }
  return [...forms];
}

/** Etiquetas del anverso según el tipo y los datos disponibles. */
export function buildEtiquetas(
  tipo: FlashTipo,
  nivel: FlashNivel,
  extra: Array<string | null | undefined>
): string[] {
  const labels: string[] = [tipo];
  for (const item of extra) if (item) labels.push(item);
  labels.push(nivel);
  return labels;
}

/** Panel base con todos los campos obligatorios y `null`/`[]` cuando no aplican. */
export function emptyPanel(): FlashPanel {
  return {
    esencial: {
      formula: "",
      paralelo_es: { relacion: "distinto", nota: "" },
      ejemplo_basico: 0,
    },
    forma: null,
    reccion: null,
    aspecto_tiempo: null,
    polaridad: null,
    contextos: [],
    colocaciones: [],
    ejemplos: [],
    trampas: [],
    relaciones: { sinonimos: [], antonimos: [], familia: [], confundibles: [] },
    pronunciacion: null,
    mnemotecnia: null,
    cultura: null,
  };
}

/** Calidad por defecto: alta si no hay avisos, media si hay dudas. */
export function buildCalidad(revisar: string[]): FlashCard["calidad"] {
  return {
    confianza: revisar.length === 0 ? "alta" : revisar.length <= 2 ? "media" : "baja",
    revisar,
  };
}

/** Unión de temas válidos. */
export function validTemas(temas: readonly string[]): FlashTema[] {
  const allowed = new Set<string>(FLASH_TEMAS);
  return temas.filter((tema): tema is FlashTema => allowed.has(tema)).slice(0, 2);
}

/** Relación por defecto según el tipo. */
export function defaultRelacion(tipo: FlashTipo): FlashRelacion {
  switch (tipo) {
    case "adverbio":
    case "conjuncion":
    case "interjeccion":
    case "expresion":
      return "igual";
    case "particula":
    case "palabra_predicativa":
      return "sin_equivalente";
    default:
      return "distinto";
  }
}
