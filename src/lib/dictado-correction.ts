// Corrección de Dictado: una sola normalización y alineación LCS.
// No se usa en SRS, errores, export/import ni resetAll.

export type DictadoRule =
  | "ignoreCaseAndPeriods"
  | "caseSensitive"
  | "caseAndPunctuationSensitive";

export const DICTADO_RULES: readonly DictadoRule[] = [
  "ignoreCaseAndPeriods",
  "caseSensitive",
  "caseAndPunctuationSensitive",
];

/**
 * Pipeline común: NFC, ё → е, sin guion blando, recorte y espacios colapsados.
 * Después, cada regla decide qué se conserva además de letras y dígitos.
 */
export function normalizeRussian(input: string, rule: DictadoRule): string {
  let value = input.normalize("NFC").replace(/[ёЁ]/g, (char) => (char === "ё" ? "е" : "Е"));
  value = value.replace(/\u00AD/g, "").trim().replace(/\s+/g, " ");

  if (rule === "caseAndPunctuationSensitive") return value;

  // `caseSensitive` conserva las mayúsculas; solo la regla permisiva baja a
  // minúsculas. En ambos casos se descarta la puntuación.
  if (rule === "ignoreCaseAndPeriods") value = value.toLowerCase();
  // Se conservan letras, dígitos y espacios. La puntuación se descarta
  // íntegramente, no solo el punto final.
  value = value.replace(/[^\p{L}\p{N}\s]/gu, " ").replace(/\s+/g, " ").trim();
  return value;
}

export function splitNormalized(value: string): string[] {
  return value ? value.split(" ") : [];
}

/**
 * Vocabulario sin repeticiones de uno o varios textos. Reutiliza la única
 * normalización de Dictado: minúsculas, ё → е y sin puntuación. Lo usan las
 * métricas del catálogo, nunca la corrección.
 */
export function getUniqueWords(
  texts: readonly { phrases: readonly { text: string }[] }[]
): string[] {
  const unique = new Set<string>();
  for (const text of texts) {
    for (const phrase of text.phrases) {
      for (const word of splitNormalized(normalizeRussian(phrase.text, "ignoreCaseAndPeriods"))) {
        unique.add(word);
      }
    }
  }
  return [...unique];
}

export type ReviewTokenKind = "correct" | "wrong" | "missing" | "extra";

export interface ReviewToken {
  kind: ReviewTokenKind;
  /** Forma normalizada del texto esperado; ausente en `extra`. */
  expected?: string;
  /** Forma normalizada de lo escrito; ausente en `missing`. */
  actual?: string;
  index: number;
}

/**
 * Alinea dos secuencias de palabras con LCS. `wrong` se usa cuando ambas
 * secuencias tienen una palabra sin consumir y no conviene borrar ninguna;
 * `missing` / `extra` cuando solo falta una palabra en un lado.
 */
export function alignWords(expected: string[], actual: string[]): ReviewToken[] {
  const n = expected.length;
  const m = actual.length;
  const dp: number[][] = Array.from({ length: n + 1 }, () => new Array<number>(m + 1).fill(0));

  for (let i = n - 1; i >= 0; i -= 1) {
    for (let j = m - 1; j >= 0; j -= 1) {
      dp[i][j] = expected[i] === actual[j]
        ? dp[i + 1][j + 1] + 1
        : Math.max(dp[i + 1][j], dp[i][j + 1]);
    }
  }

  const tokens: ReviewToken[] = [];
  let i = 0;
  let j = 0;
  while (i < n && j < m) {
    if (expected[i] === actual[j]) {
      tokens.push({ kind: "correct", expected: expected[i], actual: actual[j], index: tokens.length });
      i += 1;
      j += 1;
      continue;
    }
    const skipExpected = dp[i + 1][j];
    const skipActual = dp[i][j + 1];
    if (skipExpected > skipActual) {
      tokens.push({ kind: "missing", expected: expected[i], index: tokens.length });
      i += 1;
    } else if (skipActual > skipExpected) {
      tokens.push({ kind: "extra", actual: actual[j], index: tokens.length });
      j += 1;
    } else {
      tokens.push({ kind: "wrong", expected: expected[i], actual: actual[j], index: tokens.length });
      i += 1;
      j += 1;
    }
  }
  while (i < n) {
    tokens.push({ kind: "missing", expected: expected[i], index: tokens.length });
    i += 1;
  }
  while (j < m) {
    tokens.push({ kind: "extra", actual: actual[j], index: tokens.length });
    j += 1;
  }
  return tokens;
}

/**
 * Alinea las letras de una palabra ya alineada. Mantiene el mismo vocabulario
 * de estados que `alignWords` para reutilizar la leyenda de la revisión.
 */
export interface CharDiffToken {
  kind: ReviewTokenKind;
  /** Letra correcta; ausente cuando sobró una letra escrita. */
  expected?: string;
  /** Letra escrita; ausente cuando faltó una letra. */
  actual?: string;
  index: number;
}

export function alignChars(expected: string, actual: string): CharDiffToken[] {
  const left = Array.from(expected);
  const right = Array.from(actual);
  const n = left.length;
  const m = right.length;
  const dp: number[][] = Array.from({ length: n + 1 }, () => new Array<number>(m + 1).fill(0));

  for (let i = n - 1; i >= 0; i -= 1) {
    for (let j = m - 1; j >= 0; j -= 1) {
      dp[i][j] = left[i] === right[j]
        ? dp[i + 1][j + 1] + 1
        : Math.max(dp[i + 1][j], dp[i][j + 1]);
    }
  }

  const parts: CharDiffToken[] = [];
  let i = 0;
  let j = 0;
  while (i < n && j < m) {
    if (left[i] === right[j]) {
      parts.push({
        kind: "correct",
        expected: left[i],
        actual: right[j],
        index: parts.length,
      });
      i += 1;
      j += 1;
      continue;
    }
    const skipExpected = dp[i + 1][j];
    const skipActual = dp[i][j + 1];
    if (skipExpected > skipActual) {
      parts.push({ kind: "missing", expected: left[i], index: parts.length });
      i += 1;
    } else if (skipActual > skipExpected) {
      parts.push({ kind: "extra", actual: right[j], index: parts.length });
      j += 1;
    } else {
      parts.push({
        kind: "wrong",
        expected: left[i],
        actual: right[j],
        index: parts.length,
      });
      i += 1;
      j += 1;
    }
  }
  while (i < n) {
    parts.push({ kind: "missing", expected: left[i], index: parts.length });
    i += 1;
  }
  while (j < m) {
    parts.push({ kind: "extra", actual: right[j], index: parts.length });
    j += 1;
  }
  return parts;
}

export interface PhraseCorrection {
  correct: boolean;
  tokens: ReviewToken[];
  normalizedExpected: string;
  normalizedAnswer: string;
  correctWords: number;
  expectedWords: number;
}

export function checkPhrase(
  expectedText: string,
  answerText: string,
  rule: DictadoRule
): PhraseCorrection {
  const normalizedExpected = normalizeRussian(expectedText, rule);
  const normalizedAnswer = normalizeRussian(answerText, rule);
  const tokens = alignWords(splitNormalized(normalizedExpected), splitNormalized(normalizedAnswer));
  const correctWords = tokens.filter((token) => token.kind === "correct").length;
  return {
    correct: normalizedExpected.length > 0 && normalizedExpected === normalizedAnswer,
    tokens,
    normalizedExpected,
    normalizedAnswer,
    correctWords,
    expectedWords: splitNormalized(normalizedExpected).length,
  };
}
