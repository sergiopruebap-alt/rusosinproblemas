import { LECTURA_DRAFT_A1_D1C001 } from "./vocab-a1-doroga1-cap001";
import { LECTURA_DRAFT_A1_D1C002 } from "./vocab-a1-doroga1-cap002";
import { LECTURA_DRAFT_A1_D1C003 } from "./vocab-a1-doroga1-cap003";
import { LECTURA_DRAFT_A2_D2C001 } from "./vocab-a2-doroga2-cap001";
import { LECTURA_DRAFT_A2_D2C002 } from "./vocab-a2-doroga2-cap002";
import { LECTURA_DRAFT_A2_D2C003 } from "./vocab-a2-doroga2-cap003";
import { LECTURA_DRAFT_A2_D2C004 } from "./vocab-a2-doroga2-cap004";
import { LECTURA_DRAFT_A2_D2C005 } from "./vocab-a2-doroga2-cap005";
import { LECTURA_DRAFT_A2_D2C006 } from "./vocab-a2-doroga2-cap006";
import { LECTURA_DRAFT_VERBS_001_025 } from "./verbs-001-025";
import { LECTURA_DRAFT_VERBS_026_050 } from "./verbs-026-050";
import { LECTURA_DRAFT_VERBS_051_075 } from "./verbs-051-075";
import { LECTURA_DRAFT_VERBS_076_100 } from "./verbs-076-100";
import { findOcrFix, OCR_FIXES, ocrExampleNote } from "./ocr-fixes";
import { PRONOUN_USAGE } from "./pronoun-usage";
import { SAMPLE_USAGE } from "./sample-usage";
import { USAGE_FORMULAS, USAGE_NOTES } from "./usage-overrides";
import type { FlashCard } from "./card-types";
import { buildVerbCard } from "./card-builder-verb";
import { buildVocabCard } from "./card-builder-vocab";
import type {
  DraftSense,
  DraftSource,
  DraftUsage,
  DraftVerbEntry,
  DraftVocabEntry,
} from "./types";
import {
  draftNormalKey,
  inferDraftGender,
  vocabId,
} from "./utils";

const RAW_VOCAB: readonly DraftVocabEntry[] = [
  ...LECTURA_DRAFT_A1_D1C001,
  ...LECTURA_DRAFT_A1_D1C002,
  ...LECTURA_DRAFT_A1_D1C003,
  ...LECTURA_DRAFT_A2_D2C001,
  ...LECTURA_DRAFT_A2_D2C002,
  ...LECTURA_DRAFT_A2_D2C003,
  ...LECTURA_DRAFT_A2_D2C004,
  ...LECTURA_DRAFT_A2_D2C005,
  ...LECTURA_DRAFT_A2_D2C006,
];

/**
 * Los ejercicios fonéticos (letras sueltas y sílabas) no son vocabulario:
 * se excluyen de Flashcard para que solo aparezcan palabras y términos.
 */
const DRILL_POS = new Set<DraftVocabEntry["pos"]>(["letra", "sílaba"]);

/**
 * Formas excluidas, normalizadas, para auditar la cobertura del inventario.
 * `до` y `ка` también aparecen como preposición y partícula: esas tarjetas se
 * conservan, por eso solo se excluye un token si TODAS sus entradas son drill.
 */
export const FLASHCARD_DRAFT_EXCLUDED_TOKENS: ReadonlySet<string> = (() => {
  const grouped = new Map<string, DraftVocabEntry[]>();
  for (const entry of RAW_VOCAB) {
    const key = draftNormalKey(entry.ru);
    const group = grouped.get(key);
    if (group) group.push(entry);
    else grouped.set(key, [entry]);
  }
  return new Set(
    [...grouped]
      .filter(([, group]) => group.every((entry) => DRILL_POS.has(entry.pos)))
      .map(([key]) => key)
  );
})();

const CASE_ANNOTATION =
  /(mayúscul|minúscul|inicio de frase|variante|forma del pdf)/i;
const USEFUL_ANNOTATION =
  /(respuesta|agradecimiento|cierre|confirmación|afirmación|saludo|imperativo|predicativo|neutro)/i;

function senseSignature(es: string): { base: string; qualifier: string } {
  const cleaned = es
    .replace(/\(([^)]*)\)/g, (_, inner: string) =>
      CASE_ANNOTATION.test(inner) && !USEFUL_ANNOTATION.test(inner) ? "" : `(${inner})`
    )
    .replace(/,\s*[^,]*(?:mayúscul|minúscul|inicio de frase|variante|forma del pdf)[^,]*$/i, "")
    .trim();
  const match = cleaned.match(/^([^,(]+)\s*(?:,\s*([^,]+)|\(([^)]+)\))?/);
  return {
    base: (match?.[1] ?? cleaned).trim().toLowerCase(),
    qualifier: (match?.[2] ?? match?.[3] ?? "").trim().toLowerCase(),
  };
}

function hasCaseAnnotation(es: string): boolean {
  return /mayúscul|minúscul|inicio de frase|variante/i.test(es);
}

function mergeSense(target: DraftSense, source: DraftSense): void {
  for (const example of source.examples) {
    const duplicate = target.examples.some(
      (item) => item.ru === example.ru && item.es === example.es
    );
    if (!duplicate) target.examples.push(example);
  }
  if (hasCaseAnnotation(target.es) && !hasCaseAnnotation(source.es)) target.es = source.es;
  else if (
    !hasCaseAnnotation(target.es) &&
    !hasCaseAnnotation(source.es) &&
    source.es.length > target.es.length
  ) {
    target.es = source.es;
  }
}

/**
 * Los ejercicios de sílabas también se colaron como «usos» de palabras reales
 * (`на а - на`, `за - аз`). Se descartan esos sentidos, no las tarjetas: `на`,
 * `да` o `ну` tienen otros usos léxicos perfectamente válidos.
 * Aceptamos la «а» cirílica que dejó el OCR en «sílabа».
 */
const DRILL_SENSE = /s[ií]lab[аa]/i;

function isDrillSense(sense: DraftSense): boolean {
  return DRILL_SENSE.test(sense.es);
}

/** Aplica la fórmula general y las aplicaciones curadas a una nota de uso. */
function completeUsage(
  entry: DraftVocabEntry,
  usage: DraftUsage | undefined
): DraftUsage | undefined {
  if (!usage) return undefined;
  const key = draftNormalKey(entry.ru);
  const formula = USAGE_FORMULAS[key];
  return {
    ...usage,
    general:
      usage.general ??
      formula?.general ??
      `${entry.ru} + complemento → regla de uso`,
    patterns:
      usage.patterns ??
      formula?.patterns ??
      usage.with.map((word) => `${entry.ru} + ${word} → uso`),
    details: usage.details ?? formula?.details,
    note: usage.note ?? USAGE_NOTES[key],
  };
}

/**
 * Corrige y fusiona las lecturas defectuosas del PDF antes de unificar. Cada
 * forma normativa se integra en la tarjeta canónica; la lectura literal queda
 * como nota de origen del ejemplo para no perder la trazabilidad.
 */
function applyOcrFixes(entries: readonly DraftVocabEntry[]): DraftVocabEntry[] {
  const corrected: DraftVocabEntry[] = [];
  for (const entry of entries) {
    const fix = findOcrFix(entry);
    if (!fix) {
      corrected.push(entry);
      continue;
    }

    const source = `doroga1-cap${String(entry.chapter).padStart(3, "0")}` as DraftSource;
    const movedSenses = fix.splitSense
      ? entry.senses.filter((sense) => fix.splitSense?.test(sense.es))
      : entry.senses;
    const keptSenses = fix.splitSense
      ? entry.senses.filter((sense) => !fix.splitSense?.test(sense.es))
      : [];
    if (keptSenses.length) {
      corrected.push({
        ...entry,
        ...(fix.keepAs ? { ru: fix.keepAs, lemma: fix.keepAs } : {}),
        senses: keptSenses,
      });
    }
    if (!movedSenses.length) continue;

    for (const target of fix.targets) {
      corrected.push({
        ...entry,
        id: vocabId(entry.level, entry.chapter, target.ru),
        ru: target.ru,
        lemma: target.ru,
        pos: target.pos ?? entry.pos,
        senses: [
          {
            es: target.sense,
            examples: [
              {
                ru: target.ru,
                es: target.sense,
                source,
                note: ocrExampleNote(fix.es, fix.en),
              },
            ],
          },
        ],
      });
    }
  }
  return corrected;
}

/** Unifica variantes que solo difieren en mayúsculas (Анна / АнНа / анна). */
function mergeCaseVariants(entries: readonly DraftVocabEntry[]): DraftVocabEntry[] {
  const groups = new Map<string, DraftVocabEntry[]>();
  for (const entry of entries) {
    const key = `${entry.level}::${draftNormalKey(entry.ru)}`;
    const group = groups.get(key);
    if (group) group.push(entry);
    else groups.set(key, [entry]);
  }

  const merged: DraftVocabEntry[] = [];
  for (const group of groups.values()) {
    // La tarjeta hereda el capítulo más temprano donde aparece el token.
    const firstChapter = Math.min(...group.map((entry) => entry.chapter));
    const candidates = group.filter((entry) => entry.chapter === firstChapter);
    const preferred =
      candidates.find((entry) => draftNormalKey(entry.ru) === draftNormalKey(entry.lemma)) ??
      candidates.find((entry) => entry.ru === entry.ru.toLowerCase()) ??
      candidates[0];

    const senses: DraftSense[] = [];
    for (const entry of group) {
      for (const sense of entry.senses) {
        if (isDrillSense(sense)) continue;
        const signature = senseSignature(sense.es);
        const existing = senses.find((item) => {
          const candidate = senseSignature(item.es);
          return (
            candidate.base === signature.base &&
            (!candidate.qualifier || !signature.qualifier || candidate.qualifier === signature.qualifier)
          );
        });
        if (existing) mergeSense(existing, sense);
        else senses.push({ es: sense.es, examples: [...sense.examples] });
      }
    }

    const relatedTo: DraftVocabEntry["relatedTo"] = [];
    for (const entry of group) {
      for (const related of entry.relatedTo) {
        const duplicate = relatedTo.some(
          (item) => item.module === related.module && item.id === related.id
        );
        if (!duplicate) relatedTo.push(related);
      }
    }

    const gender =
      preferred.gender ??
      (preferred.pos === "sustantivo"
        ? inferDraftGender(preferred.ru, preferred.lemma)
        : undefined);
    // La nota de uso puede estar en cualquier variante de mayúsculas (МОЙ / мой).
    // Después se aplica la tabla de pronombres y, por último, la muestra de
    // calibración que cubre todas las etiquetas gramaticales del piloto.
    const key = draftNormalKey(preferred.ru);
    const baseUsage =
      group.find((entry) => entry.usage)?.usage ??
      (preferred.pos === "pronombre" ? PRONOUN_USAGE[key] : undefined) ??
      SAMPLE_USAGE[key];
    const usage = completeUsage(preferred, baseUsage);

    merged.push({
      ...preferred,
      id: vocabId(preferred.level, preferred.chapter, preferred.ru),
      ru: preferred.ru,
      senses,
      relatedTo,
      ...(gender ? { gender } : {}),
      ...(usage ? { usage } : {}),
    });
  }
  return merged;
}

/** Tokens corregidos por OCR: cada forma literal y sus formas normativas. */
export const FLASHCARD_DRAFT_OCR_TOKENS: readonly { from: string; to: string }[] =
  OCR_FIXES.flatMap(({ from, targets }) =>
    targets.map((target) => ({ from, to: target.ru.toLowerCase() }))
  );

export const FLASHCARD_DRAFT_VOCAB: readonly DraftVocabEntry[] = mergeCaseVariants(
  applyOcrFixes(RAW_VOCAB.filter((entry) => !DRILL_POS.has(entry.pos)))
);

export const FLASHCARD_DRAFT_VERBS: readonly DraftVerbEntry[] = [
  ...LECTURA_DRAFT_VERBS_001_025,
  ...LECTURA_DRAFT_VERBS_026_050,
  ...LECTURA_DRAFT_VERBS_051_075,
  ...LECTURA_DRAFT_VERBS_076_100,
];

/**
 * Tarjetas canónicas del piloto: vocabulario en contexto + verbos de
 * frecuencia, ya adaptados al esquema lexicográfico cerrado.
 */
export const FLASHCARD_DRAFT_CARDS: readonly FlashCard[] = [
  ...FLASHCARD_DRAFT_VOCAB.map((entry) => buildVocabCard(entry)).filter(
    (card): card is FlashCard => card !== null
  ),
  ...FLASHCARD_DRAFT_VERBS.map((entry) => buildVerbCard(entry)),
];
