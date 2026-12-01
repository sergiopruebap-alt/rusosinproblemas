import type { FlashAlerta, FlashCard, FlashForma, FlashNivel } from "./card-types";
import type { DraftVerbEntry } from "./types";
import {
  ASPECT_PAIR,
  IMPERSONAL_VERBS,
  IRREGULAR_VERBS,
  MOVEMENT,
  NO_ASPECT_PAIR,
  SUPPLETIVE_PAIRS,
  VERB_RECCION,
} from "./lexicon-verbs";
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
} from "./lexicon-content";
import { HIGH_FREQUENCY } from "./lexicon-grammar";
import {
  buildCalidad,
  buildCollocations,
  buildEjercicios,
  buildEtiquetas,
  emptyPanel,
  inferDificultad,
  inferTemas,
  key,
  supplementExamples,
  toFlashExample,
  validTemas,
  verbForms,
} from "./card-builder-shared";
import { stressOf } from "./stress";

/** Frecuencia orientativa a partir del puesto en la lista de 1000. */
function verbFrecuencia(rank: number): FlashCard["frecuencia"] {
  if (rank <= 30) return "alta";
  if (rank <= 70) return "media";
  return "baja";
}

/** Forma del verbo: aspecto, pareja, rección y paradigma mínimo. */
function verbForma(entry: DraftVerbEntry): FlashForma {
  const k = key(entry.ru);
  const aspectPair = ASPECT_PAIR[k] ?? null;
  const present = entry.conjugations.presente?.trim() || null;
  const future = entry.conjugations.futuro?.trim() || null;
  const past = entry.conjugations.pasado?.trim() || null;
  const imperative = entry.conjugations.imperativo?.trim() || null;
  const reccion = VERB_RECCION[k] ?? null;
  return {
    aspecto: entry.aspect,
    pareja_aspectual: aspectPair,
    transitivo: reccion?.includes("Acus") ?? null,
    reflexivo: k.endsWith("ся") || k.endsWith("сь"),
    presente: present,
    futuro: future,
    pasado: past,
    imperativo: imperative,
    movimiento: MOVEMENT[k] ?? null,
    defectivo: IMPERSONAL_VERBS.has(k),
    impersonal: IMPERSONAL_VERBS.has(k),
  };
}

function verbAlertas(entry: DraftVerbEntry): FlashAlerta[] {
  const k = key(entry.ru);
  const alertas: FlashAlerta[] = [];
  if (IRREGULAR_VERBS.has(k)) alertas.push("irregular");
  if (SUPPLETIVE_PAIRS.has(k)) alertas.push("aspecto_irregular");
  if (MOVEMENT[k]) alertas.push("verbo_de_movimiento");
  if (IMPERSONAL_VERBS.has(k)) alertas.push("impersonal");
  if (!ASPECT_PAIR[k] && !NO_ASPECT_PAIR.has(k)) alertas.push("aspecto_irregular");
  return [...new Set(alertas)];
}

/** Convierte un verbo de frecuencia en una tarjeta canónica. */
export function buildVerbCard(entry: DraftVerbEntry): FlashCard {
  const k = key(entry.ru);
  const reccion = VERB_RECCION[k] ?? null;
  const aspectPair = ASPECT_PAIR[k] ?? null;
  const alertas = verbAlertas(entry);
  const forma = verbForma(entry);

  const rawExamples = entry.examples;
  const extraForms = verbForms(entry.conjugations);
  const picked = supplementExamples(rawExamples, entry.ru, entry.ru, entry.translation, "verbo", {
    extraForms,
    forma: forma ?? undefined,
  });
  const ejemplos = picked.map((example) =>
    toFlashExample(example, example.note ?? "Uso en contexto", {
      allowSourceNote: false,
      word: entry.ru,
      lemma: entry.ru,
      extraForms,
    })
  );

  const translations = [entry.translation].filter(Boolean);

  const panel = emptyPanel();
  panel.esencial = {
    formula: `${entry.ru} (${entry.aspect})${
      reccion ? ` + ${reccion}` : " + complemento"
    }`,
    paralelo_es:
      PARALLEL_NOTES[k] ??
      PARALLEL_BY_TIPO["verbo"] ?? {
        relacion: "distinto",
        nota: "El aspecto ruso no tiene equivalencia sistemática en español.",
      },
    ejemplo_basico: 0,
  };
  panel.forma = forma;
  panel.reccion = reccion;
  panel.aspecto_tiempo = `${entry.aspect}${
    aspectPair
      ? ` · pareja: ${aspectPair}`
      : NO_ASPECT_PAIR.has(k)
        ? " · sin pareja simple"
        : ""
  } · presente / pasado / futuro según el contexto`;
  panel.polaridad = null;
  panel.contextos = [`Гл.${String(entry.rank).padStart(4, "0")}`, "Discurso cotidiano", "Narración"];
  const colocaciones = [...(COLLOCATIONS[k] ?? [])];
  if (colocaciones.length < 3) {
    colocaciones.push(
      ...buildCollocations(entry.ru, entry.ru, "verbo", undefined, entry.translation).slice(
        0,
        3 - colocaciones.length
      )
    );
  }
  panel.colocaciones = colocaciones.slice(0, 5);
  panel.ejemplos = ejemplos;
  panel.trampas = TRAPS[k] ?? TRAPS_BY_TIPO["verbo"] ?? [];
  panel.relaciones = {
    sinonimos: [],
    antonimos: [],
    familia: [],
    confundibles: [],
  };
  panel.pronunciacion = PRONUNCIATION[k] ?? null;
  panel.mnemotecnia = MNEMONICS[k] ?? null;
  panel.cultura = CULTURE[k] ?? null;

  const revisar: string[] = [];
  const stress = stressOf(entry.ru);
  if (!stress) revisar.push("acento pendiente de revisar");
  if (picked.length < 3) revisar.push(`faltan ejemplos (${picked.length}/3)`);
  if (!aspectPair && !NO_ASPECT_PAIR.has(k)) revisar.push("pareja aspectual pendiente");
  if (!reccion) revisar.push("rección pendiente de revisar");
  if (!panel.colocaciones.length) revisar.push("colocaciones pendientes");

  return {
    id: entry.id,
    palabra: entry.ru,
    lema: entry.ru,
    es_forma: false,
    tipo: "verbo",
    subtipo: null,
    tema: validTemas(inferTemas(entry.ru, entry.translation, "verbo")),
    nivel: "A1" as FlashNivel,
    frecuencia: verbFrecuencia(entry.rank),
    registro: REGISTER_OVERRIDE[k] ?? "neutral",
    dificultad_hispano: inferDificultad("verbo", alertas),
    alertas,
    acento_oculto: stress,
    anverso: {
      etiquetas: buildEtiquetas("verbo", "A1", [entry.aspect]),
      dato_clave: `${entry.aspect}${aspectPair ? ` · pareja: ${aspectPair}` : ""}${
        reccion ? ` · ${reccion}` : ""
      }`,
    },
    reverso: {
      traducciones: translations.length ? translations : [entry.translation],
      forma_de: null,
    },
    panel,
    ejercicios: buildEjercicios(ejemplos, entry.ru, entry.ru, translations),
    enlaces: {
      lema: null,
      pareja_aspectual: aspectPair,
      formas_relacionadas: verbForms(entry.conjugations),
    },
    calidad: buildCalidad(revisar),
  };
}

/** Palabra de alta frecuencia del piloto (para el resto de tipos). */
export const VERB_HIGH_FREQUENCY = HIGH_FREQUENCY;
