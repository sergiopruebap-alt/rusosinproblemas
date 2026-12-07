// Comparación de respuestas escritas a mano (test de lección de Gramática).
// El teclado cirílico en pantalla solo tiene letras y espacio: la puntuación interna
// (comas, punto y coma, barras, paréntesis, guiones entre palabras, rayas de diálogo)
// separa partes pero no se evalúa, y la puntuación de fin de frase tampoco.

// Normaliza una respuesta para comparar: minúsculas, sin espacios extra, ё→е, sin
// puntuación. En las transcripciones fonéticas los corchetes y las tildes no
// cuentan («[iˈvan]» = «ivan») y «ː» alarga la letra que precede («[ˈanːa]» = «anna»).
export function normalizeAnswer(s: string): string {
  return s
    .trim()
    .toLowerCase()
    .replace(/ё/g, "е")
    .replace(/[ˈˌ\[\]]/g, "")
    .replace(/[()]/g, " ")
    .replace(/(.)ː/g, "$1$1")
    // Separadores entre partes y frases: comas, punto y coma, barras, signos con
    // espacios alrededor. El guion dentro de una palabra (по-русски) se conserva.
    .replace(/\s*[/;,+|=]\s*/g, " ")
    // Puntuación de fin de frase o de pregunta, nunca dentro de una palabra.
    .replace(/[.?!:]+(?=\s|$)/g, " ")
    .replace(/\s+[—–-]\s+/g, " ")
    // Raya de diálogo pegada a la primera palabra (—Здравствуйте) o a la última.
    .replace(/(^|\s)[—–-]+(?=\S)/g, "$1")
    .replace(/(?<=\S)[—–-]+(?=\s|$)/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

/** ¿La respuesta del alumno coincide con la clave o con alguna variante aceptada? */
export function answerMatches(input: string, keys: readonly string[]): boolean {
  const u = normalizeAnswer(input);
  return !!u && keys.some((k) => normalizeAnswer(k) === u);
}
