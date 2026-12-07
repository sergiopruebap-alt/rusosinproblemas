// Justificaciones automáticas de Red Kalinka: la regla —o la excepción— que
// decide cada respuesta. Se muestran tanto al acertar como al fallar.

import type { KalinkaItem } from "@/lib/kalinka/types";

type Lang = "es" | "en";
type Gender = "masculine" | "feminine" | "neuter";

const GENDER: Record<Gender, { es: string; en: string; pron: string }> = {
  masculine: { es: "masculino", en: "masculine", pron: "он" },
  feminine: { es: "femenino", en: "feminine", pron: "она" },
  neuter: { es: "neutro", en: "neuter", pron: "оно" },
};

// Terminación → género que anuncia. gender null: no se deduce de la forma.
const ENDINGS: Array<{ re: RegExp; gender: Gender | null }> = [
  { re: /мя$/, gender: "neuter" },
  { re: /[ая]$/, gender: "feminine" },
  { re: /[оеё]$/, gender: "neuter" },
  { re: /й$/, gender: "masculine" },
  { re: /[бвгджзклмнпрстфхцчшщ]$/, gender: "masculine" },
  { re: /[ьъ]$/, gender: null },
];

const strip = (s: string) => s.replace(/[\u0301\u00b4]/g, "");
/** Minúsculas, sin tildes y con ё = е: solo para comparar. */
const eq = (s: string) => strip(s).toLowerCase().replace(/ё/g, "е");

function endingLabel(w: string, lang: Lang): string {
  if (w.endsWith("мя")) return "-мя";
  const last = w.slice(-1);
  return "аеёиоуыэюяйьъ".includes(last) ? `-${last}` : lang === "es" ? "consonante" : "a consonant";
}

function sortKind(columns: string[]): "gender" | "animacy" | null {
  const c = columns.map(eq);
  if (c.includes("masculine") && c.includes("feminine") && c.includes("neuter")) return "gender";
  if (c.includes("animate") && c.includes("inanimate")) return "animacy";
  return null;
}

/** Clasificación: por qué la palabra «tokenIndex» va a su columna, o null si
 *  la clasificación no es una que sepamos explicar. */
export function explainSortToken(item: KalinkaItem, tokenIndex: number, lang: Lang): string | null {
  const columns = item.columns ?? [];
  const tokens = item.tokens ?? [];
  const key = item.columnByToken ?? [];
  const label = columns[key[tokenIndex]];
  const token = tokens[tokenIndex];
  if (token === undefined || label === undefined) return null;
  // El asterisco remite a una nota del PDF; la excepción se explica aquí.
  const w = strip(token).toLowerCase().replace(/\*$/, "");
  const es = lang === "es";
  const kind = sortKind(columns);

  if (kind === "gender") {
    const g = GENDER[eq(label) as Gender];
    if (!g) return null;
    const goal = `→ ${es ? g.es : g.en} (${g.pron})`;
    const ending = ENDINGS.find((e) => e.re.test(eq(w)));
    if (!ending) return null;
    if (ending.gender === eq(label)) {
      return es ? `«${w}» termina en ${endingLabel(w, lang)} ${goal}.` : `«${w}» ends in ${endingLabel(w, lang)} ${goal}.`;
    }
    if (ending.gender === null) {
      return es
        ? `«${w}» termina en ${endingLabel(w, lang)}: el género no se deduce de la terminación, se memoriza ${goal}.`
        : `«${w}» ends in ${endingLabel(w, lang)}: the gender is not deduced from the ending, it is memorized ${goal}.`;
    }
    // «Nombra a un varón» solo explica las excepciones en -а/-я (дедушка, дядя).
    const malePerson = ending.gender === "feminine" && g.pron === "он";
    return es
      ? `Excepción: «${w}» termina en ${endingLabel(w, lang)}, pero es ${g.es} (${g.pron})${malePerson ? ": nombra a un varón" : ""}.`
      : `Exception: «${w}» ends in ${endingLabel(w, lang)} but is ${g.en} (${g.pron})${malePerson ? ": it names a male person" : ""}.`;
  }

  if (kind === "animacy") {
    if (eq(label) === "animate") {
      return es ? `«${w}» responde a Кто? → animado.` : `«${w}» answers Кто? → animate.`;
    }
    if (token.includes("*")) {
      return es
        ? `Excepción: «${w}» nombra un ser vivo, pero en ruso es gramaticalmente inanimado (responde a Что?).`
        : `Exception: «${w}» names a living thing, but in Russian it is grammatically inanimate (answers Что?).`;
    }
    return es ? `«${w}» responde a Что? → inanimado.` : `«${w}» answers Что? → inanimate.`;
  }

  return null;
}

// --- Palabras de un texto ------------------------------------------------------
// Se parte por espacios y se recorta la puntuación de los extremos: las mismas
// posiciones que ve el usuario.
const words = (s: string) =>
  s.split(/\s+/).map((w) => w.replace(/^[\u0300-\u036f]+|[\u0300-\u036f]+$/g, "").replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, "")).filter(Boolean);

// --- Cambio de forma en las tareas de rellenar --------------------------------
// La forma base viene entre paréntesis en el enunciado («(газета)») o en listas
// del tipo «я - ______». Se compara con la respuesta correcta para explicar el
// cambio concreto: «газета → газету (-а → +у)».

// Terminaciones de sustantivo, adjetivo y posesivo que enseña el libro. Un
// cambio es regular cuando ambas formas comparten raíz y lo que cambia entra
// en esta lista; el resto son raíces que cambian y se memorizan.
const INFLECTIONS = new Set([
  "", "а", "я", "о", "е", "ё", "ы", "и", "у", "ю", "й", "ь",
  "ов", "ев", "ей", "ём", "ом", "ем", "ой", "ым", "им", "ью", "их", "ях", "ах", "ам", "ям", "ами", "ями", "ыми", "ими", "ех",
  "ый", "ий", "ая", "яя", "ое", "ее", "ие", "ые", "ого", "его", "ому", "ему", "ую", "юю",
]);
// Los pronombres personales no siguen el patrón de los sustantivos.
const PERSONAL_PRONOUNS = new Set(["я", "ты", "он", "она", "оно", "мы", "вы", "они", "кто", "что", "себя"]);

function startsWith(word: string, stem: string): boolean {
  return word.length >= stem.length && eq(word.slice(0, stem.length)) === eq(stem);
}

function commonPrefix(a: string, b: string): number {
  let k = 0;
  while (k < a.length && k < b.length && eq(a[k]) === eq(b[k])) k++;
  return k;
}

// Empareja cada palabra de la lista corta con la de la larga que más se parece;
// las palabras sobrantes son cifras o preposiciones y se ignoran.
function align(base: string[], answer: string[]): Array<[string, string]> | null {
  if (base.length === answer.length) return base.map((b, i) => [b, answer[i]]);
  const [short, long] = base.length < answer.length ? [base, answer] : [answer, base];
  if (long.length - short.length > 2) return null;
  const pairs: Array<[string, string]> = [];
  const used = new Set<number>();
  for (const s of short) {
    let best = -1;
    let bestLen = 0;
    long.forEach((l, i) => {
      if (used.has(i)) return;
      const k = commonPrefix(s, l);
      if (k > bestLen) { bestLen = k; best = i; }
    });
    if (best < 0 || bestLen < Math.min(3, s.length)) return null;
    used.add(best);
    pairs.push(short === base ? [s, long[best]] : [long[best], s]);
  }
  return pairs;
}

function wordChange(base: string, answer: string, lang: Lang): string {
  const es = lang === "es";
  const memorize = es ? "se memoriza" : "memorize it";
  const show = `${base} → ${answer}`;
  if (eq(base) === eq(answer)) return `${show} (${es ? "no cambia" : "unchanged"})`;
  if (PERSONAL_PRONOUNS.has(eq(base)) || PERSONAL_PRONOUNS.has(eq(answer))) {
    return `${show} (${es ? "pronombre" : "pronoun"}: ${memorize})`;
  }
  if (eq(base).endsWith("мя")) return `${show} (${es ? "sustantivo en -мя" : "-мя noun"}: ${memorize})`;
  // La raíz más larga con terminaciones válidas a ambos lados.
  for (let cut = base.length; cut > 0; cut--) {
    const stem = base.slice(0, cut);
    const from = base.slice(cut);
    if (!INFLECTIONS.has(eq(from)) || !startsWith(answer, stem)) continue;
    const to = answer.slice(stem.length);
    if (!INFLECTIONS.has(eq(to))) continue;
    const delta = !from ? `+${to}` : !to ? `-${from}` : `-${from} → +${to}`;
    return `${show} (${delta})`;
  }
  return `${show} (${es ? "cambia la raíz" : "stem changes"}: ${memorize})`;
}

function explainFillChange(item: KalinkaItem, lang: Lang): string | null {
  const prompt = strip(item.promptRu);
  const brackets = [...prompt.matchAll(/\(([^()]+)\)/g)].map((m) => m[1]).filter((b) => !b.includes("/"));
  const dash = /^\s*([а-яё\s]+?)\s+[-–—]\s*\.{3,}/iu.exec(prompt);
  const bases = brackets.length ? brackets : dash ? [dash[1]] : [];
  const answers = strip(item.keyAnswer ?? "").split(/,\s+|;\s+/);
  if (!bases.length || bases.length !== answers.length) return null;

  const parts = bases.map((base, i) => {
    const pairs = align(words(base), words(answers[i]));
    if (!pairs) return null;
    // Si algo cambia, solo se enseña lo que cambia; las conjunciones no.
    const changed = pairs.filter(([b, a]) => eq(b) !== eq(a));
    const shown = changed.length ? changed : [pairs[0]];
    return shown.map(([b, a]) => wordChange(b, a, lang)).join(", ");
  });
  return parts.every(Boolean) ? parts.join(" · ") : null;
}

// --- «Corrige el error»: qué palabra estaba mal y por cuál se cambia ---------

function editDistance(a: string, b: string): number {
  const s = eq(a);
  const t = eq(b);
  let prev = Array.from({ length: t.length + 1 }, (_, j) => j);
  for (let i = 1; i <= s.length; i++) {
    const cur = [i];
    for (let j = 1; j <= t.length; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (s[i - 1] === t[j - 1] ? 0 : 1));
    }
    prev = cur;
  }
  return prev[t.length];
}

// Distancia relativa: con empates favorece la palabra que más se parece a la
// clave («дочерю → дочь» y no «мою → дочь»).
function distance(a: string, b: string): number {
  return editDistance(a, b) / Math.max(a.length, b.length, 1);
}

export type Correction = {
  /** Posiciones de las palabras equivocadas (o que sobran) en el enunciado. */
  wrong: number[];
  /** Palabras que se sustituyen: [equivocada, correcta]. */
  changes: Array<[string, string]>;
  /** Palabras que sobran. */
  removed: string[];
};

/** Localiza el error de una tarea de «corrige el error» comparando el
 *  enunciado con su forma corregida (la clave). */
export function locateCorrection(item: KalinkaItem): Correction | null {
  if (item.taskType !== "correct_error") return null;
  // Sin la línea de puntos con la que el PDF deja sitio para escribir.
  const sentence = words(strip(item.promptRu).replace(/\.{3,}/g, " "));
  const key = words(strip(item.keyAnswer));
  if (!sentence.length || !key.length || key.length > sentence.length) return null;
  const n = key.length;

  // La frase corregida es la misma sin una palabra: esa palabra sobra.
  if (n < sentence.length) {
    for (let i = 0; i < sentence.length; i++) {
      const rest = sentence.filter((_, j) => j !== i);
      if (rest.length === n && rest.every((w, j) => eq(w) === eq(key[j]))) {
        return { wrong: [i], changes: [], removed: [sentence[i]] };
      }
    }
  }

  // Sustitución: la ventana contigua del enunciado que más se parece a la clave.
  let best: { cost: number; changes: Array<[string, string]>; wrong: number[] } | null = null;
  for (let start = 0; start + n <= sentence.length; start++) {
    const changes: Array<[string, string]> = [];
    const wrong: number[] = [];
    let cost = 0;
    for (let j = 0; j < n; j++) {
      const w = sentence[start + j];
      const right = key[j];
      if (eq(w) === eq(right)) continue;
      cost += distance(w, right);
      changes.push([w, right]);
      wrong.push(start + j);
    }
    // Una ventana idéntica a la clave no es el error. Empate: menos palabras
    // cambiadas y, después, la primera ventana.
    if (!changes.length) continue;
    if (best && !(cost < best.cost || (cost === best.cost && changes.length < best.changes.length))) continue;
    best = { cost, changes, wrong };
  }
  return best ? { wrong: best.wrong, changes: best.changes, removed: [] } : null;
}

function explainCorrectError(item: KalinkaItem, lang: Lang): string | null {
  const c = locateCorrection(item);
  if (!c) return null;
  const parts = c.changes.map(([wrong, right]) => `${wrong} → ${right}`);
  for (const w of c.removed) parts.push(lang === "es" ? `«${w}» sobra` : `«${w}» is extra`);
  return parts.length ? parts.join(", ") : null;
}

// --- Elección con una sola palabra de base -----------------------------------
// «подру́га - (подру́гы / друзья́ / подру́ги)»: la base es el enunciado y la
// respuesta, la opción correcta. Con frases no hay base única: la regla basta.
function explainChoiceChange(item: KalinkaItem, lang: Lang): string | null {
  const base = strip(item.promptRu ?? "").trim();
  const right = (item.options ?? []).find((o) => o.correct)?.value;
  if (!base || !right || /[\s\d.]/.test(base)) return null;
  return wordChange(base, strip(right).trim(), lang);
}

/** Cambio concreto que explica la respuesta de un ítem («газета → газету»), o
 *  null si la tarea no tiene una base que transformar. */
export function explainChange(item: KalinkaItem, lang: Lang): string | null {
  if (item.taskType === "fill") return explainFillChange(item, lang);
  if (item.taskType === "correct_error") return explainCorrectError(item, lang);
  if (item.taskType === "choice") return explainChoiceChange(item, lang);
  return null;
}
