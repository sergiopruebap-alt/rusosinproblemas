// Normalisation for Russian answers, used to compare user input with the
// accepted answers coming from the PDF key.

/** Normalise a Russian answer for comparison: accents folded, lowercase,
 *  spaces collapsed, trailing punctuation removed. Cyrillic is NOT
 *  transliterated: the app already has a Cyrillic keyboard. */
export function normalizeAnswer(value: string): string {
  if (!value) return "";
  let v = value.normalize("NFC").replace(/[\u0300-\u036f]/g, "").replace(/\u00b4/g, "");
  v = v.toLowerCase().replace(/ё/g, "е");
  v = v.replace(/\s+/g, " ").trim();
  v = v.replace(/[.,!?;:]+$/, "");
  return v;
}

export function isAcceptedAnswer(
  input: string,
  acceptedAnswers: string[],
): boolean {
  const normalized = normalizeAnswer(input);
  if (!normalized) return false;
  return acceptedAnswers.some((accepted) => normalizeAnswer(accepted) === normalized);
}

/** Quita las marcas de acento (tildes rusas) para PRESENTACIÓN: el banco las
 *  conserva por trazabilidad, pero la vista no las muestra. */
export function stripStress(value: string): string {
  if (!value) return value;
  return value.replace(/\u0301/g, "").replace(/\u00b4/g, "");
}

/** Anchura del rayón, por TRAMOS según la longitud de la respuesta: un rayón
 *  fijo de 14 era exagerado para «в» y corto para una frase entera, y ajustarlo
 *  a la letra exacta delataría cuánto hay que escribir. */
export function blankWidth(answerLength: number): number {
  if (answerLength <= 4) return 5;
  if (answerLength <= 9) return 8;
  if (answerLength <= 16) return 12;
  return 18;
}

/** Presentación de texto ruso del banco: sin tildes y con las series de
 *  puntos del PDF (huecos) convertidas en un rayón de la anchura dada. */
export function renderRu(value: string, width = 14): string {
  if (!value) return value;
  return stripStress(value).replace(/\.{3,}/g, "_".repeat(width));
}

/** Enunciado de un ítem con sus huecos dimensionados por la longitud de la
 *  respuesta (repartida entre los huecos si hay varios). */
export function renderPrompt(item: { promptRu: string; keyAnswer?: string }): string {
  const blanks = Math.max(1, (item.promptRu.match(/\.{3,}/g) ?? []).length);
  const length = Math.ceil(stripStress(item.keyAnswer ?? "").length / blanks);
  return renderRu(item.promptRu, blankWidth(length));
}
