// Comparación de respuestas escritas a mano (test de lección y ejercicios de traducir).
// No se evalúa el aspecto: mayúsculas, espacios de más, comas, puntos, signos de cierre,
// comillas, paréntesis, guiones entre palabras, rayas de diálogo, puntos suspensivos. Lo que
// se evalúa son las letras de cada palabra: una palabra mal escrita (una letra menos o
// cambiada) no vale.

// Letras latinas idénticas a la vista a estas cirílicas. Si el alumno escribe una donde va
// la otra (una tecla se coló en la distribución latina, o teclea «por vista»), se da por la
// letra de la clave. Solo cuentan las que se ven igual en minúscula.
const LOOKS_CYRILLIC: Record<string, string> = { a: "а", c: "с", e: "е", k: "к", o: "о", p: "р", x: "х", y: "у" };
const LOOKS_LATIN: Record<string, string> = Object.fromEntries(Object.entries(LOOKS_CYRILLIC).map(([latin, cyrillic]) => [cyrillic, latin]));

// Palabras en las que cambiar «ё» por «е» da otra palabra. En ellas se exige la letra; en
// las demás («ещё» y «еще») valen igual.
export const YO_IS_ANOTHER_WORD: ReadonlySet<string> = new Set(["все", "небо"]);

// Normaliza una respuesta para comparar: minúsculas, sin espacios extra, sin puntuación.
// En las transcripciones fonéticas los corchetes y las tildes no cuentan («[iˈvan]» =
// «ivan») y «ː» alarga la letra que precede («[ˈanːa]» = «anna»).
export function normalizeAnswer(s: string): string {
  return s
    .toLowerCase()
    .trim()
    // Marca de acento y caracteres invisibles (espacio de ancho cero, guion suave) que a
    // veces trae lo copiado.
    .replace(/[\u0301\u00AD\u200B-\u200D\u2060\uFEFF]/g, "")
    // Los puntos suspensivos y las comillas separan, igual que un espacio.
    .replace(/[…«»„“”‘’']/g, " ")
    .replace(/[ˈˌ\[\]]/g, "")
    .replace(/[()]/g, " ")
    .replace(/(.)ː/g, "$1$1")
    // Separadores entre partes y frases: comas, punto y coma, barras, signos con
    // espacios alrededor.
    .replace(/\s*[/;,+|=]\s*/g, " ")
    // Puntuación de fin de frase o de pregunta, nunca dentro de una palabra.
    .replace(/[.?!:]+(?=\s|$)/g, " ")
    // Rayas de diálogo y guiones entre palabras separan, pegados o no a la palabra siguiente.
    // El guion dentro de una palabra (по-русски) va entre dos letras y se conserva.
    .replace(/(^|[^\p{L}\p{N}])[—–-]+|[—–-]+(?=[^\p{L}\p{N}]|$)/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/** ¿La respuesta del alumno coincide con la clave o con alguna variante aceptada? */
export function answerMatches(input: string, keys: readonly string[]): boolean {
  const u = normalizeAnswer(input);
  return !!u && keys.some((k) => sameWords(u, normalizeAnswer(k)));
}

// Palabra por palabra: iguales; o iguales cambiando una letra que se ve igual por la de la
// clave; o iguales cambiando «ё» por «е» en una palabra que no cambia de significado por eso.
function sameWords(a: string, b: string): boolean {
  const wa = a.split(" ");
  const wb = b.split(" ");
  return wa.length === wb.length && wa.every((x, i) => sameWord(x, wb[i]));
}

function sameWord(x: string, y: string): boolean {
  if (x === y) return true;
  // La letra se mira hacia el alfabeto de la clave (y).
  if (/\p{Script=Cyrillic}/u.test(y) && /\p{Script=Latin}/u.test(x)) {
    x = x.replace(/\p{Script=Latin}/gu, (ch) => LOOKS_CYRILLIC[ch] ?? ch);
  } else if (/\p{Script=Latin}/u.test(y) && /\p{Script=Cyrillic}/u.test(x)) {
    x = x.replace(/\p{Script=Cyrillic}/gu, (ch) => LOOKS_LATIN[ch] ?? ch);
  }
  if (x === y) return true;
  const e = x.replace(/ё/g, "е");
  return e === y.replace(/ё/g, "е") && !YO_IS_ANOTHER_WORD.has(e);
}
