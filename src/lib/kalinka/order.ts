// Orden de PRESENTACIÓN de los ejercicios. El orden del banco es el del PDF
// (trazable), pero mostrarlo tal cual delata la respuesta: en «clasificar»
// salen todos los masculinos, luego los femeninos…; en «elegir» la posición de
// la opción correcta se memoriza. La vista baraja una vez por montaje.

/** Copia barajada (Fisher–Yates). */
export function shuffle<T>(values: readonly T[]): T[] {
  const out = [...values];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** Racha más larga de valores iguales seguidos. */
export function longestRun(seq: readonly number[]): number {
  let best = 0;
  let cur = 0;
  for (let i = 0; i < seq.length; i++) {
    cur = i > 0 && seq[i] === seq[i - 1] ? cur + 1 : 1;
    best = Math.max(best, cur);
  }
  return best;
}

// Racha mínima que admite un reparto: 1 (ninguna repetida) si la columna más
// larga no pasa de las demás más una; si no, por parejas, tríos…
function minRun(counts: readonly number[]): number {
  const total = counts.reduce((a, b) => a + b, 0);
  const max = Math.max(...counts);
  return Math.max(1, Math.ceil(max / (total - max + 1)));
}

/** Orden de presentación de un ítem de clasificar: una permutación aleatoria
 * de los índices de palabra en la que la racha de una misma columna nunca
 * supera la mínima que admite el reparto (con 16·12·8 palabras, nunca dos
 * seguidas de la misma columna; con 12·7, alguna pareja inevitable). */
export function sortOrder(columnByToken: readonly number[]): number[] {
  const n = columnByToken.length;
  if (n < 3) return shuffle(columnByToken.map((_, i) => i));
  const buckets: number[][] = [];
  columnByToken.forEach((c, i) => (buckets[c] ??= []).push(i));
  buckets.forEach((b, c) => (buckets[c] = shuffle(b)));
  const limit = minRun(buckets.map((b) => b.length));

  const order: number[] = [];
  let prev = -1;
  while (order.length < n) {
    const left = buckets.map((b) => b.length);
    // Tras sacar una palabra de la columna c, lo que queda debe poder repartirse
    // en rachas de como mucho `limit`.
    const keepsRun = (c: number) => {
      const restTotal = n - order.length - 1;
      const max = Math.max(...left.map((x, i) => x - (i === c ? 1 : 0)));
      return max <= limit * (restTotal - max + 1);
    };
    const viable = left.map((_, c) => c).filter((c) => left[c] > 0 && keepsRun(c));
    const noRepeat = viable.filter((c) => c !== prev);
    const pool = noRepeat.length ? noRepeat : viable.length ? viable : left.map((_, c) => c).filter((c) => left[c] > 0);
    // Elección proporcional a las palabras que quedan en cada columna.
    let r = Math.random() * pool.reduce((a, c) => a + left[c], 0);
    let pick = pool[pool.length - 1];
    for (const c of pool) {
      r -= left[c];
      if (r < 0) {
        pick = c;
        break;
      }
    }
    order.push(buckets[pick].pop() as number);
    prev = pick;
  }
  return order;
}

/** Orden de presentación de las opciones de elección: barajado. */
export function optionOrder<T>(options: readonly T[]): T[] {
  return shuffle(options);
}

/** Palabras de un ítem de ordenar, nunca en el orden correcto. */
export function scrambledOrder(
  tokens: readonly string[],
  isCorrect: (order: readonly string[]) => boolean,
): string[] {
  let out = shuffle(tokens);
  for (let tries = 0; tries < 30 && tokens.length > 1 && isCorrect(out); tries++) out = shuffle(tokens);
  return out;
}
