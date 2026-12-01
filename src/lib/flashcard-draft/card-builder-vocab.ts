import type {
  FlashAlerta,
  FlashCard,
  FlashForma,
  FlashSubtipo,
  FlashTipo,
} from "./card-types";
import type { DraftGender, DraftVocabEntry } from "./types";
import {
  ALERTA_LABEL,
  POS_TO_TIPO,
  TIPO_LABEL,
  buildCalidad,
  buildCollocations,
  buildEjercicios,
  buildEtiquetas,
  defaultRelacion,
  emptyPanel,
  inferDificultad,
  inferFrecuencia,
  inferTemas,
  key,
  supplementExamples,
  toFlashExample,
  validTemas,
  verbForms,
} from "./card-builder-shared";
import {
  ADJECTIVE_COMPARATIVE,
  ADJECTIVE_RECCION,
  ADJECTIVE_SHORT,
  ANIMATE_NOUNS,
  CARDINAL_NUMERALS,
  FUGITIVE_VOWEL,
  INDECLINABLE,
  IRREGULAR_NOUNS,
  IRREGULAR_NOUN_FORMS,
  NUMERAL_AGREEMENT,
  PARTITIVE,
  PERSON_NAMES,
  PLACE_NAMES,
  SOLO_PLURAL,
  SOLO_SINGULAR,
  USUAL_PREPOSITION,
} from "./lexicon-nouns";
import {
  ADVERB_CANTIDAD,
  ADVERB_CAUSA,
  ADVERB_COMPARATIVE,
  ADVERB_LUGAR,
  ADVERB_MODO,
  ADVERB_TIEMPO,
  CONJUNCTIONS,
  EXPRESSIONS,
  HIGH_FREQUENCY,
  INTERROGATIVE_ADVERBS,
  PARTICLES,
  PREDICATIVES,
  PREDICATIVE_WORDS,
  PRONOUN_CASE,
  PRONOUN_N_FORM,
  PRONOUN_PERSON,
  PRONOUN_SUBTYPE,
  PREPOSITIONS,
  TIPO_OVERRIDE,
} from "./lexicon-grammar";
import {
  COLLOCATIONS,
  CULTURE,
  MNEMONICS,
  PARALLEL_BY_TIPO,
  PARALLEL_NOTES,
  PRONUNCIATION,
  REGISTER_OVERRIDE,
  TRAPS,
  TRAPS_BY_TIPO,
  inferExpressionSubtype,
} from "./lexicon-content";
import {
  ASPECT_PAIR,
  IMPERSONAL_VERBS,
  IRREGULAR_VERBS,
  MOVEMENT,
  NO_ASPECT_PAIR,
  SUPPLETIVE_PAIRS,
  VERB_RECCION,
  VOCAB_VERB_ASPECT,
} from "./lexicon-verbs";
import { analyzeForm, formatFormInfo, LEMMA_OVERRIDE } from "./form-analysis";
import { stressOf } from "./stress";
import { inferDraftGender } from "./utils";

const GENDER_TEXT: Record<DraftGender, string> = {
  m: "masculino",
  f: "femenino",
  n: "neutro",
  pl: "plural",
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

/** Etiqueta legible del tema. */
export const TEMA_LABEL: Record<string, { es: string; en: string }> = {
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

const GENDER_SHORT: Record<DraftGender, string> = {
  m: "m.",
  f: "f.",
  n: "n.",
  pl: "pl.",
};

/** Genitivo singular regular orientativo (se omite en irregulares). */
function deriveGenSg(word: string, gender: DraftGender): string | null {
  const lower = word.toLowerCase();
  if (gender === "pl") return null;
  if (lower.endsWith("а")) {
    const stem = lower.slice(0, -1);
    return word.slice(0, -1) + (/[гкхжчшщ]/.test(stem.slice(-1)) ? "и" : "ы");
  }
  if (lower.endsWith("я")) return word.slice(0, -1) + "и";
  if (lower.endsWith("о")) return word.slice(0, -1) + "а";
  if (lower.endsWith("е")) return word.slice(0, -1) + "я";
  if (lower.endsWith("й")) return word.slice(0, -1) + "я";
  if (lower.endsWith("ь")) return word.slice(0, -1) + (gender === "f" ? "и" : "я");
  if (gender === "m") return word + "а";
  return null;
}

/** Nominativo plural regular orientativo. */
function deriveNomPl(word: string, gender: DraftGender): string | null {
  const lower = word.toLowerCase();
  if (gender === "pl") return null;
  if (lower.endsWith("а")) {
    const stem = lower.slice(0, -1);
    return word.slice(0, -1) + (/[гкхжчшщ]/.test(stem.slice(-1)) ? "и" : "ы");
  }
  if (lower.endsWith("я")) return word.slice(0, -1) + "и";
  if (lower.endsWith("о")) return word.slice(0, -1) + "а";
  if (lower.endsWith("е")) return word.slice(0, -1) + "я";
  if (lower.endsWith("й")) return word.slice(0, -1) + "и";
  if (lower.endsWith("ь")) return word.slice(0, -1) + "и";
  if (gender === "m") return word + "ы";
  return null;
}

function declensionOf(word: string, gender: DraftGender): string | null {
  const lower = word.toLowerCase();
  if (INDECLINABLE.has(lower)) return "indeclinable";
  if (gender === "f" && (lower.endsWith("а") || lower.endsWith("я"))) return "1.ª";
  if (gender === "f" && lower.endsWith("ь")) return "3.ª";
  if (gender === "m" && (lower.endsWith("а") || lower.endsWith("я"))) return "1.ª";
  if (gender === "m") return "2.ª";
  if (gender === "n") return "2.ª";
  return null;
}

function tipoFor(entry: DraftVocabEntry): FlashTipo | null {
  const override = TIPO_OVERRIDE[key(entry.ru)];
  if (override) return override;
  return POS_TO_TIPO[entry.pos];
}

/** Busca primero por la forma y después por el lema. */
function pick<T>(
  formKey: string,
  lemmaKey: string,
  table: Record<string, T>
): T | undefined {
  return table[formKey] ?? table[lemmaKey];
}

function pickSet(
  formKey: string,
  lemmaKey: string,
  table: ReadonlySet<string>
): boolean {
  return table.has(formKey) || table.has(lemmaKey);
}

function subtipoFor(tipo: FlashTipo, word: string, lemma: string, gloss: string): FlashSubtipo | null {
  const k = key(word);
  const l = key(lemma);
  if (tipo === "pronombre") return pick(k, l, PRONOUN_SUBTYPE) ?? "personal";
  if (tipo === "adverbio") {
    if (pickSet(k, l, ADVERB_LUGAR)) return "lugar";
    if (pickSet(k, l, ADVERB_TIEMPO)) return "tiempo";
    if (pickSet(k, l, ADVERB_CANTIDAD)) return "cantidad";
    if (pickSet(k, l, ADVERB_CAUSA)) return "causa";
    if (pickSet(k, l, ADVERB_MODO)) return "modo";
    if (pickSet(k, l, INTERROGATIVE_ADVERBS)) return "lugar";
    return "modo";
  }
  if (tipo === "numeral") return pickSet(k, l, CARDINAL_NUMERALS) ? "cardinal" : null;
  if (tipo === "conjuncion") return pick(k, l, CONJUNCTIONS)?.subtipo ?? "coordinante";
  if (tipo === "particula") return pick(k, l, PARTICLES)?.subtipo ?? "modal";
  if (tipo === "adjetivo") return "calificativo";
  if (tipo === "expresion") return inferExpressionSubtype(word, gloss);
  return null;
}

function alertasFor(
  tipo: FlashTipo,
  formKey: string,
  lemmaKey: string,
  gender: DraftGender | undefined
): FlashAlerta[] {
  const alertas: FlashAlerta[] = [];
  if (pickSet(formKey, lemmaKey, SOLO_SINGULAR)) alertas.push("solo_singular");
  if (pickSet(formKey, lemmaKey, SOLO_PLURAL)) alertas.push("solo_plural");
  if (pickSet(formKey, lemmaKey, INDECLINABLE)) alertas.push("indeclinable");
  if (FUGITIVE_VOWEL[lemmaKey]) alertas.push("vocal_fugitiva");
  if (pickSet(formKey, lemmaKey, IRREGULAR_NOUNS)) alertas.push("irregular");
  if (gender === "m" && /[ая]$/.test(lemmaKey) && !PERSON_NAMES.has(lemmaKey)) {
    alertas.push("excepcion_genero");
  }
  if (tipo === "verbo") {
    if (pickSet(formKey, lemmaKey, IRREGULAR_VERBS)) alertas.push("irregular");
    if (pickSet(formKey, lemmaKey, SUPPLETIVE_PAIRS)) alertas.push("aspecto_irregular");
    if (MOVEMENT[lemmaKey]) alertas.push("verbo_de_movimiento");
    if (pickSet(formKey, lemmaKey, IMPERSONAL_VERBS)) alertas.push("impersonal");
  }
  return [...new Set(alertas)];
}

function formaFor(
  entry: DraftVocabEntry,
  tipo: FlashTipo,
  word: string,
  lemma: string,
  gender: DraftGender | undefined
): FlashForma {
  const k = key(word);
  const l = key(lemma);
  const esForma = k !== l;
  const formInfo = esForma ? analyzeForm(word, lemma, tipo) : null;
  switch (tipo) {
    case "sustantivo": {
      const g = gender ?? inferDraftGender(lemma, lemma) ?? "m";
      const animado = pickSet(k, l, ANIMATE_NOUNS) || PERSON_NAMES.has(l);
      const soloSg = pickSet(k, l, SOLO_SINGULAR);
      const soloPl = pickSet(k, l, SOLO_PLURAL);
      const irregular = pickSet(k, l, IRREGULAR_NOUNS);
      const irregularForms = IRREGULAR_NOUN_FORMS[l] ?? IRREGULAR_NOUN_FORMS[k];
      const genSg =
        FUGITIVE_VOWEL[l] ??
        irregularForms?.gen_sg ??
        (irregular || soloSg || soloPl ? null : deriveGenSg(lemma, g));
      const nomPl =
        irregularForms?.nom_pl ?? (irregular || soloSg || soloPl ? null : deriveNomPl(lemma, g));
      const base: Record<string, unknown> = {
        genero: GENDER_TEXT[g],
        animado,
        declinacion: declensionOf(lemma, g),
        nom_sg: esForma ? null : lemma,
      };
      if (!esForma) {
        if (genSg) base.gen_sg = genSg;
        if (nomPl) base.nom_pl = nomPl;
      }
      if (soloSg) base.solo_sg = true;
      if (soloPl) base.solo_pl = true;
      if (USUAL_PREPOSITION[l]) base.preposicion_habitual = `${USUAL_PREPOSITION[l]} + Prepos`;
      if (PARTITIVE[l]) base.genitivo_partitivo = PARTITIVE[l];
      if (irregular && !irregularForms) {
        base.irregularidades = "plural o genitivo irregular; revisar paradigma";
      }
      if (formInfo) {
        base.caso = formInfo.caso;
        base.numero = formInfo.numero;
        base.lema = lemma;
      }
      return base;
    }
    case "verbo": {
      const aspect =
        VOCAB_VERB_ASPECT[lemma] ?? VOCAB_VERB_ASPECT[l] ?? VOCAB_VERB_ASPECT[k] ?? "нсв";
      const pair = ASPECT_PAIR[lemma] ?? ASPECT_PAIR[l] ?? ASPECT_PAIR[k];
      const base: Record<string, unknown> = {
        aspecto: aspect,
        pareja_aspectual: pair ?? null,
        transitivo: (VERB_RECCION[lemma] ?? VERB_RECCION[l] ?? VERB_RECCION[k])?.includes("Acus") ?? null,
        reflexivo: lemma.endsWith("ся") || lemma.endsWith("сь"),
        conjugacion: null,
        movimiento: MOVEMENT[l] ?? null,
        defectivo: IMPERSONAL_VERBS.has(l),
        impersonal: IMPERSONAL_VERBS.has(l),
      };
      if (formInfo) {
        base.tiempo = formInfo.tiempo;
        base.persona = formInfo.persona;
        base.numero = formInfo.numero;
        base.modo = formInfo.modo;
        base.lema = lemma;
      }
      return base;
    }
    case "pronombre": {
      const person = PRONOUN_PERSON[k] ?? PRONOUN_PERSON[l];
      const base: Record<string, unknown> = {
        persona: formInfo?.persona ?? person?.persona ?? null,
        numero: formInfo?.numero ?? person?.numero ?? "singular",
        caso: formInfo?.caso ?? PRONOUN_CASE[k] ?? PRONOUN_CASE[l] ?? "nominativo",
        lema: lemma,
        forma_con_preposicion: PRONOUN_N_FORM[k] ?? PRONOUN_N_FORM[l] ?? null,
        paradigma: null,
      };
      return base;
    }
    case "adjetivo": {
      const short = ADJECTIVE_SHORT[l] ?? ADJECTIVE_SHORT[k];
      const base: Record<string, unknown> = {
        tipo: "calificativo",
        forma_corta: short ? `${short.m}, ${short.f}, ${short.n}, ${short.pl}` : null,
        comparativo: ADJECTIVE_COMPARATIVE[l] ?? ADJECTIVE_COMPARATIVE[k] ?? null,
        reccion: ADJECTIVE_RECCION[l] ?? ADJECTIVE_RECCION[k] ?? null,
      };
      if (formInfo) {
        base.caso = formInfo.caso;
        base.numero = formInfo.numero;
        base.genero = formInfo.genero;
        base.lema = lemma;
      }
      return base;
    }
    case "numeral":
      return {
        concordancia: NUMERAL_AGREEMENT[l] ?? NUMERAL_AGREEMENT[k] ?? null,
      };
    case "preposicion": {
      const info = PREPOSITIONS[k] ?? PREPOSITIONS[l];
      return info
        ? {
            casos_que_rige: info.casos.map(
              (caso) => `${caso.caso}: ${caso.significado} (${caso.ejemplo})`
            ),
            pares_contrastivos: info.pares ?? [],
            variantes: info.variantes ?? [],
          }
        : null;
    }
    case "conjuncion": {
      const info = CONJUNCTIONS[k] ?? CONJUNCTIONS[l];
      return info
        ? { subtipo: info.subtipo, coma_obligatoria: info.coma, modo_tiempo: info.modo }
        : null;
    }
    case "particula": {
      const info = PARTICLES[k] ?? PARTICLES[l];
      return info ? { subtipo: info.subtipo, posicion: info.posicion, efecto: info.efecto } : null;
    }
    case "palabra_predicativa": {
      const info = PREDICATIVES[k] ?? PREDICATIVES[l];
      return info
        ? {
            construccion: info.construccion,
            pasado_futuro: info.pasado_futuro,
            impersonal: info.impersonal,
          }
        : null;
    }
    case "adverbio": {
      const base: Record<string, unknown> = {
        subtipo: subtipoFor(tipo, word, lemma, ""),
        comparativo: ADVERB_COMPARATIVE[l] ?? ADVERB_COMPARATIVE[k] ?? null,
        diferencia_predicativa: pickSet(k, l, PREDICATIVE_WORDS)
          ? "También funciona como palabra predicativa con dativo."
          : null,
      };
      if (formInfo) {
        base.caso = formInfo.caso;
        base.numero = formInfo.numero;
        base.lema = lemma;
      }
      return base;
    }
    case "interjeccion": {
      const info = EXPRESSIONS[k] ?? EXPRESSIONS[l];
      return {
        situacion: info?.situacion ?? "Interjección de uso contextual",
        respuesta_habitual: info?.respuesta ?? null,
      };
    }
    case "expresion": {
      const info = EXPRESSIONS[k] ?? EXPRESSIONS[l];
      return info ? { situacion: info.situacion, respuesta_habitual: info.respuesta } : null;
    }
    default:
      return null;
  }
}

function datoClaveFor(
  tipo: FlashTipo,
  word: string,
  lemma: string,
  gender: DraftGender | undefined,
  reccion: string | null
): string {
  const k = key(word);
  const l = key(lemma);
  const esForma = k !== l;
  const formInfo = esForma ? analyzeForm(word, lemma, tipo) : null;
  const formLabel = formInfo ? formatFormInfo(formInfo, lemma) : null;

  switch (tipo) {
    case "sustantivo": {
      const g = gender ?? inferDraftGender(lemma, lemma) ?? "m";
      const animado = pickSet(k, l, ANIMATE_NOUNS) || PERSON_NAMES.has(l);
      const base = `${GENDER_TEXT[g]} · ${animado ? "animado" : "inanimado"}`;
      return esForma ? `${base} · ${formLabel}` : base;
    }
    case "verbo": {
      const aspect =
        VOCAB_VERB_ASPECT[lemma] ?? VOCAB_VERB_ASPECT[l] ?? VOCAB_VERB_ASPECT[k] ?? "нсв";
      const pair = ASPECT_PAIR[lemma] ?? ASPECT_PAIR[l] ?? ASPECT_PAIR[k];
      const noPair =
        NO_ASPECT_PAIR.has(lemma) || NO_ASPECT_PAIR.has(l) || NO_ASPECT_PAIR.has(k);
      const base = `${aspect}${pair ? ` · pareja: ${pair}` : noPair ? " · sin pareja simple" : ""}${reccion ? ` · ${reccion}` : ""}`;
      return esForma ? `${base} · ${formLabel}` : base;
    }
    case "pronombre": {
      const person = PRONOUN_PERSON[k] ?? PRONOUN_PERSON[l];
      const caso = formInfo?.caso ?? PRONOUN_CASE[k] ?? PRONOUN_CASE[l] ?? "nominativo";
      const numero = formInfo?.numero ?? person?.numero ?? "singular";
      const persona = formInfo?.persona ?? person?.persona;
      const parts = [
        persona ? `${persona} persona` : null,
        numero,
        caso,
        `lema: ${lemma}`,
      ].filter(Boolean);
      return parts.join(" · ");
    }
    case "adjetivo": {
      const short = ADJECTIVE_SHORT[l] ?? ADJECTIVE_SHORT[k];
      const base = `calificativo${short ? ` · forma corta: ${short.m}` : ""}`;
      return esForma ? `${base} · ${formLabel}` : base;
    }
    case "numeral":
      return `${
        pickSet(k, l, CARDINAL_NUMERALS) ? "cardinal" : "numeral"
      } · ${NUMERAL_AGREEMENT[l] ?? "concordancia pendiente"}`;
    case "preposicion": {
      const info = PREPOSITIONS[k] ?? PREPOSITIONS[l];
      return info
        ? `rige ${info.casos.map((caso) => caso.caso).join(" / ")}`
        : "preposición · casos pendientes";
    }
    case "conjuncion": {
      const info = CONJUNCTIONS[k] ?? CONJUNCTIONS[l];
      return `${info?.subtipo ?? "conjunción"}${info?.coma ? " · coma obligatoria" : ""}${
        info?.modo ? ` · ${info.modo}` : ""
      }`;
    }
    case "particula": {
      const info = PARTICLES[k] ?? PARTICLES[l];
      return `${info?.subtipo ?? "partícula"}${info?.posicion ? ` · ${info.posicion}` : ""}`;
    }
    case "palabra_predicativa": {
      const info = PREDICATIVES[k] ?? PREDICATIVES[l];
      return info?.construccion ?? "construcción predicativa pendiente";
    }
    case "adverbio": {
      const base = `${subtipoFor(tipo, word, lemma, "") ?? "adverbio"} · invariable`;
      return esForma ? `${base} · ${formLabel}` : base;
    }
    case "interjeccion":
      return (EXPRESSIONS[k] ?? EXPRESSIONS[l])?.situacion ?? "interjección de uso contextual";
    case "expresion": {
      const info = EXPRESSIONS[k] ?? EXPRESSIONS[l];
      return info
        ? `${info.situacion}${info.respuesta ? ` · respuesta: ${info.respuesta}` : ""}`
        : "expresión de uso contextual";
    }
    default:
      return "";
  }
}

function formulaFor(
  tipo: FlashTipo,
  word: string,
  lemma: string,
  gender: DraftGender | undefined,
  reccion: string | null,
  usageGeneral?: string
): string {
  if (usageGeneral) return usageGeneral;
  const k = key(word);
  const l = key(lemma);
  switch (tipo) {
    case "sustantivo": {
      const g = gender ?? inferDraftGender(lemma, lemma) ?? "m";
      return `${lemma} (${GENDER_SHORT[g]}, ${SOLO_PLURAL.has(l) ? "pl." : "sg."}) → acuerdo con adjetivo y verbo`;
    }
    case "verbo":
      return `${lemma} (${
        VOCAB_VERB_ASPECT[lemma] ?? VOCAB_VERB_ASPECT[l] ?? VOCAB_VERB_ASPECT[k] ?? "нсв"
      })${reccion ? ` · ${reccion}` : ""} → uso`;
    case "pronombre": {
      const person = PRONOUN_PERSON[k] ?? PRONOUN_PERSON[l];
      const parts = [
        person?.persona ? `${person.persona} persona` : null,
        person?.numero ?? "singular",
        PRONOUN_CASE[k] ?? PRONOUN_CASE[l] ?? "nominativo",
      ].filter(Boolean);
      return `${word} → ${parts.join(" ")}`;
    }
    case "adjetivo":
      return `${word} + sustantivo → concordancia en género, número y caso`;
    case "preposicion": {
      const info = PREPOSITIONS[k] ?? PREPOSITIONS[l];
      return info
        ? `${word} + ${info.casos.map((caso) => caso.caso).join(" / ")} → ${info.casos
            .map((caso) => caso.significado)
            .join(" / ")}`
        : `${word} + caso → significado`;
    }
    case "conjuncion": {
      const info = CONJUNCTIONS[k] ?? CONJUNCTIONS[l];
      return `${word} + frase → ${info?.subtipo ?? "conjunción"}${info?.coma ? " (coma)" : ""}`;
    }
    case "particula": {
      const info = PARTICLES[k] ?? PARTICLES[l];
      return `${word} + palabra → ${info?.efecto ?? "matiz"}`;
    }
    case "palabra_predicativa":
      return (PREDICATIVES[k] ?? PREDICATIVES[l])?.construccion ?? `[Dat + ${word} + infinitivo]`;
    case "adverbio":
      return `${word} + verbo / adjetivo → ${subtipoFor(tipo, word, lemma, "") ?? "adverbio"} (invariable)`;
    case "interjeccion":
      return `${word} → ${(EXPRESSIONS[k] ?? EXPRESSIONS[l])?.situacion ?? "interjección"}`;
    case "expresion":
      return `${word} → ${(EXPRESSIONS[k] ?? EXPRESSIONS[l])?.situacion ?? "expresión"}`;
    default:
      return `${word} → uso`;
  }
}

function contextosFor(entry: DraftVocabEntry, tipo: FlashTipo): string[] {
  const base: string[] = [];
  if (tipo === "sustantivo") base.push("Presentar personas y objetos", "Describir el entorno");
  else if (tipo === "verbo") base.push("Acciones cotidianas", "Narración breve");
  else if (tipo === "adjetivo") base.push("Describir cualidades", "Concordancia con el sustantivo");
  else if (tipo === "pronombre") base.push("Referir personas y cosas", "Evitar repeticiones");
  else if (tipo === "preposicion") base.push("Expresar lugar y dirección", "Expresar tiempo");
  else if (tipo === "conjuncion") base.push("Unir ideas", "Estructurar el discurso");
  else if (tipo === "particula") base.push("Negar", "Matizar la pregunta");
  else if (tipo === "palabra_predicativa")
    base.push("Expresar necesidad o estado", "Hablar del tiempo atmosférico");
  else if (tipo === "expresion") base.push("Saludar y despedirse", "Fórmulas de cortesía");
  else base.push("Uso en contexto");
  base.push(`Урок ${entry.chapter}`);
  return [...new Set(base)];
}

function relacionesFor(tipo: FlashTipo, lemma: string): FlashCard["panel"]["relaciones"] {
  const l = key(lemma);
  const sinonimos: string[] = [];
  const antonimos: string[] = [];
  const pairs: Array<[string, string]> = [
    ["хорошо", "плохо"],
    ["плохо", "хорошо"],
    ["большой", "маленький"],
    ["маленький", "большой"],
    ["новый", "старый"],
    ["старый", "новый"],
    ["дорого", "дешево"],
    ["дешево", "дорого"],
    ["далеко", "близко"],
    ["близко", "далеко"],
    ["много", "мало"],
    ["мало", "много"],
    ["здесь", "там"],
    ["там", "здесь"],
  ];
  for (const [from, to] of pairs) {
    if (l === from) antonimos.push(to);
  }
  return { sinonimos, antonimos, familia: [], confundibles: [] };
}

/** Convierte una entrada de vocabulario del borrador en una tarjeta canónica. */
export function buildVocabCard(entry: DraftVocabEntry): FlashCard | null {
  const tipo = tipoFor(entry);
  if (!tipo) return null;
  const word = entry.ru;
  const k = key(word);
  const lemma = LEMMA_OVERRIDE[k] ?? entry.lemma;
  const l = key(lemma);
  const esForma = k !== l;
  const gloss = entry.senses.map((sense) => sense.es).join("; ");
  const gender: DraftGender | undefined =
    entry.gender ?? (tipo === "sustantivo" ? inferDraftGender(lemma, lemma) : undefined);

  const alertas = alertasFor(tipo, k, l, gender);
  const forma = formaFor(entry, tipo, word, lemma, gender);
  const reccion =
    tipo === "verbo"
      ? VERB_RECCION[lemma] ?? VERB_RECCION[k] ?? VERB_RECCION[l] ?? null
      : tipo === "adjetivo"
        ? ADJECTIVE_RECCION[l] ?? ADJECTIVE_RECCION[k] ?? null
        : tipo === "preposicion"
          ? (PREPOSITIONS[k] ?? PREPOSITIONS[l])?.casos.map((caso) => caso.caso).join(" / ") ?? null
          : null;

  const traducciones = [
    ...new Set(
      entry.senses
        .map((sense) =>
          sense.es
            .replace(/\([^)]*\)/g, "")
            .replace(/\s*,\s*(nombre|forma|variante|mayúscula|minúscula|inicio de frase|del PDF).*$/i, "")
            .replace(/\s+/g, " ")
            .trim()
        )
        .filter(Boolean)
    ),
  ].slice(0, 3);

  const rawExamples = entry.senses.flatMap((sense) => sense.examples);
  const traduccionBase = traducciones[0] ?? gloss;
  const extraForms = tipo === "verbo" ? verbForms((entry as { conjugations?: Record<string, string | undefined> }).conjugations ?? {}) : [];
  const picked = supplementExamples(rawExamples, word, lemma, traduccionBase, tipo, {
    extraForms,
    forma: forma ?? undefined,
  });
  const ejemplos = picked.map((example) =>
    toFlashExample(example, "Uso en contexto", {
      allowSourceNote: false,
      word,
      lemma,
      extraForms,
    })
  );

  const usage = entry.usage;
  const panel = emptyPanel();
  panel.esencial = {
    formula: formulaFor(tipo, word, lemma, gender, reccion, usage?.general),
    paralelo_es:
      PARALLEL_NOTES[l] ??
      PARALLEL_NOTES[k] ??
      PARALLEL_BY_TIPO[tipo] ?? {
        relacion: defaultRelacion(tipo),
        nota: "Equivalencia orientativa; revisar el contexto.",
      },
    ejemplo_basico: 0,
  };
  panel.forma = forma;
  panel.reccion = reccion;
  panel.aspecto_tiempo =
    tipo === "verbo"
      ? `${VOCAB_VERB_ASPECT[l] ?? "нсв"} · presente / pasado / futuro según el contexto`
      : tipo === "palabra_predicativa"
        ? (PREDICATIVES[k] ?? PREDICATIVES[l])?.pasado_futuro ?? null
        : null;
  panel.polaridad =
    tipo === "particula"
      ? (PARTICLES[k] ?? PARTICLES[l])?.subtipo ?? null
      : l === "нет"
        ? "negativa"
        : null;
  panel.contextos = contextosFor(entry, tipo);
  const colocaciones = [...(COLLOCATIONS[l] ?? COLLOCATIONS[k] ?? [])];
  if (colocaciones.length < 3) {
    colocaciones.push(
      ...buildCollocations(word, lemma, tipo, gender, traduccionBase).slice(
        0,
        3 - colocaciones.length
      )
    );
  }
  panel.colocaciones = colocaciones.slice(0, 5);
  panel.ejemplos = ejemplos;
  panel.trampas = TRAPS[l] ?? TRAPS[k] ?? TRAPS_BY_TIPO[tipo] ?? [];
  panel.relaciones = relacionesFor(tipo, lemma);
  panel.pronunciacion = PRONUNCIATION[l] ?? PRONUNCIATION[k] ?? null;
  panel.mnemotecnia = MNEMONICS[l] ?? MNEMONICS[k] ?? null;
  panel.cultura = CULTURE[l] ?? CULTURE[k] ?? null;

  const revisar: string[] = [];
  const stress = stressOf(word) || stressOf(lemma);
  const aspectPair = ASPECT_PAIR[lemma] ?? ASPECT_PAIR[l] ?? ASPECT_PAIR[k];
  if (!stress) revisar.push("acento pendiente de revisar");
  if (ejemplos.length < 3) revisar.push(`faltan ejemplos (${ejemplos.length}/3)`);
  if (!panel.esencial.formula) revisar.push("fórmula de uso pendiente");
  if (
    tipo === "sustantivo" &&
    pickSet(k, l, IRREGULAR_NOUNS) &&
    !FUGITIVE_VOWEL[l] &&
    !(IRREGULAR_NOUN_FORMS[l] ?? IRREGULAR_NOUN_FORMS[k])
  ) {
    revisar.push("paradigma irregular: revisar genitivo y plural");
  }
  if (
    tipo === "verbo" &&
    !(ASPECT_PAIR[lemma] ?? ASPECT_PAIR[l] ?? ASPECT_PAIR[k]) &&
    !NO_ASPECT_PAIR.has(lemma) &&
    !NO_ASPECT_PAIR.has(l) &&
    !NO_ASPECT_PAIR.has(k) &&
    !IRREGULAR_VERBS.has(l) &&
    !IRREGULAR_VERBS.has(k)
  ) {
    revisar.push("pareja aspectual pendiente");
  }
  if (tipo === "verbo" && !reccion) revisar.push("rección pendiente de revisar");
  if (tipo === "preposicion" && !(PREPOSITIONS[k] ?? PREPOSITIONS[l])) {
    revisar.push("casos pendientes de revisar");
  }
  if (tipo === "expresion" && !(EXPRESSIONS[k] ?? EXPRESSIONS[l])) {
    revisar.push("situación de uso pendiente de revisar");
  }
  if (esForma && !forma?.caso && !forma?.tiempo && !forma?.modo) {
    revisar.push("análisis de la forma pendiente de revisar");
  }

  const enlaces: FlashCard["enlaces"] = {
    lema: esForma ? lemma : null,
    pareja_aspectual: tipo === "verbo" ? aspectPair ?? null : null,
    formas_relacionadas: usage?.forms ?? [],
  };

  return {
    id: entry.id,
    palabra: word,
    lema: lemma,
    es_forma: esForma,
    tipo,
    subtipo: subtipoFor(tipo, word, lemma, gloss),
    tema: validTemas(inferTemas(word, gloss, tipo)),
    nivel: entry.level,
    frecuencia: inferFrecuencia(word, HIGH_FREQUENCY, entry.chapter),
    registro: REGISTER_OVERRIDE[k] ?? REGISTER_OVERRIDE[l] ?? "neutral",
    dificultad_hispano: inferDificultad(tipo, alertas),
    alertas,
    acento_oculto: stress,
    anverso: {
      etiquetas: buildEtiquetas(tipo, entry.level, [
        tipo === "sustantivo" && gender ? GENDER_SHORT[gender] : null,
        tipo === "verbo" ? VOCAB_VERB_ASPECT[lemma] ?? VOCAB_VERB_ASPECT[l] ?? "нсв" : null,
      ]),
      dato_clave: datoClaveFor(tipo, word, lemma, gender, reccion),
    },
    reverso: {
      traducciones: traducciones.length ? traducciones : [gloss],
      forma_de: esForma ? `forma de ${lemma}` : null,
    },
    panel,
    ejercicios: buildEjercicios(ejemplos, word, lemma, traducciones),
    enlaces,
    calidad: buildCalidad(revisar),
  };
}

/** Etiquetas de alerta legibles. */
export function alertaText(alerta: FlashAlerta, lang: "es" | "en"): string {
  return ALERTA_LABEL[alerta][lang];
}

/** Etiqueta del tipo. */
export function tipoText(tipo: FlashTipo, lang: "es" | "en"): string {
  return TIPO_LABEL[tipo][lang];
}
