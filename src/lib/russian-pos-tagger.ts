"use client";

// ============================================================
//  ETIQUETADOR POS RUSO — heurístico
//  Determina la categoría gramatical de cada palabra rusa
//  para aplicar color coding cognitivo en las frases.
// ============================================================

export type RussianPOS =
  | "noun"        // sustantivo — 🔵 azul
  | "verb"        // verbo — 🟢 verde
  | "adjective"   // adjetivo — 🟡 amarillo
  | "pronoun"     // pronombre — 🟣 morado
  | "preposition" // preposición — 🟠 naranja
  | "adverb"      // adverbio / partícula — 🔴 rojo
  | "conjunction" // conjunción — gris
  | "particle"    // partícula (же, ли, бы, не, ни) — rojo claro
  | "numeral"     // numeral — cian
  | "punctuation" // signos de puntuación — sin color
  | "unknown";    // no clasificado — gris claro

export interface TokenTag {
  word: string;       // texto tal cual (con mayúsculas/signos)
  stem: string;       // texto en minúsculas, sin signos finales
  pos: RussianPOS;
}

// ---------- DICCIONARIOS CERRADOS ----------

const PREPOSITIONS = new Set([
  "в", "во", "на", "у", "из", "от", "до", "без", "для", "после",
  "к", "по", "о", "об", "обо", "при", "с", "со", "под", "над",
  "между", "перед", "за", "про", "через", "сквозь", "около",
  "возле", "вокруг", "против", "ради", "благодаря", "из-за",
  "вместо", "вне", "внутри", "вдоль", "близ", "среди", "у",
  "несмотря", "исключая", "начиная", "cluding",
]);

const PRONOUNS = new Set([
  // personales
  "я", "ты", "он", "она", "оно", "мы", "вы", "они",
  "меня", "тебя", "его", "её", "нас", "вас", "их",
  "мне", "тебе", "ему", "ей", "нам", "вам", "им",
  "мной", "тобой", "им", "ей", "нами", "вами", "ими",
  "мне", "тебе", "нём", "ней", "нас", "вас", "них",
  // posesivos
  "мой", "моя", "моё", "мои", "моего", "моей", "моему", "моим", "мою", "моими", "моём",
  "твой", "твоя", "твоё", "твои", "твоего", "твоей", "твоему", "твоим", "твою", "твоими", "твоём",
  "наш", "наша", "наше", "наши", "нашего", "нашей", "нашему", "нашим", "нашу", "нашими", "нашем",
  "ваш", "ваша", "ваше", "ваши", "вашего", "вашей", "вашему", "вашим", "вашу", "вашими", "вашем",
  "свой", "своя", "своё", "свои", "своего", "своей", "своему", "своим", "свою", "своими", "своём",
  // demostrativos
  "этот", "эта", "это", "эти", "этого", "этой", "этому", "этим", "эту", "этими", "этом",
  "тот", "та", "то", "те", "того", "той", "тому", "тем", "ту", "теми", "том",
  "такой", "такая", "такое", "такие", "такого", "такой", "такому", "таким", "такую", "такими", "таком",
  "столько",
  // interrogativos
  "кто", "что", "какой", "какая", "какое", "какие", "чей", "чья", "чьё", "чьи",
  "кто", "кого", "кому", "кем", "ком",
  "что", "чего", "чему", "чем", "чём",
  "сколько",
  // relativos
  "который", "которая", "которое", "которые", "которого", "которой", "которому", "которым", "которую", "которыми", "котором",
  // indefinidos y negativos
  "кто-то", "что-то", "какой-то", "кто-нибудь", "что-нибудь", "какой-нибудь",
  "никто", "ничто", "никакой", "ничей", "некого", "нечего",
  "весь", "вся", "всё", "все", "всего", "всей", "всем", "всеми", "всю", "всеми",
  "сам", "сама", "само", "сами", "самого", "самой", "самому", "самим", "саму", "самими", "самом",
  "каждый", "каждая", "каждое", "каждые",
  "любой", "любая", "любое", "любые",
  "другой", "другая", "другое", "другие",
]);

const CONJUNCTIONS = new Set([
  "и", "а", "но", "или", "либо", "что", "как", "когда", "если",
  "хотя", "чтобы", "потому", "так", "зато", "также", "тоже",
  "поскольку", "ибо", "однако", "следовательно", "значит",
  "поэтому", "таки", "едва", "лишь", "только", "пока", "пока",
  "после", "до", "как", "будто", "словно", "точно",
  "ни", "не", "то", "так", "иначе",
  "несмотря",
]);

const PARTICLES = new Set([
  "бы", "б", "ли", "же", "ж", "-то", "ведь", "вот", "это",
  "даже", "уж", "ну", "только", "лишь", "хоть",
  "не", "ни",  // negaciones como partículas cuando no son parte de «ни...ни»
  "было", "бывало",
  "да", "нет",  // yes/no
]);

// Adverbios muy frecuentes (lista no exhaustiva — heurística cubre el resto)
const COMMON_ADVERBS = new Set([
  "очень", "хорошо", "плохо", "быстро", "медленно", "всегда", "никогда",
  "часто", "редко", "иногда", "обычно", "сейчас", "сегодня", "завтра",
  "вчера", "позавчера", "послезавтра", "утром", "днём", "вечером", "ночью",
  "здесь", "там", "тут", "туда", "сюда", "оттуда", "отсюда",
  "домой", "дома", "далеко", "близко", "вместе", "отдельно",
  "ещё", "уже", "потом", "сначала", "снова", "опять",
  "много", "мало", "немного", "достаточно", "слишком",
  "конечно", "обязательно", "действительно", "возможно", "вероятно",
  "кстати", "например", "наконец", "итак", "значит",
  "почему", "зачем", "как", "где", "куда", "откуда", "когда",
  "так", "также", "тоже", "по-русски", "по-английски", "по-испански",
  "всё", "всё-таки", "по-моему", "по-твоему",
  "вверх", "вниз", "вперёд", "назад", "налево", "направо", "прямо",
]);

const NUMERALS = new Set([
  "один", "одна", "одно", "одни", "одного", "одной", "одному", "одним", "одну", "одними", "одном",
  "два", "две", "двух", "двум", "двумя",
  "три", "трёх", "трём", "тремя",
  "четыре", "четырёх", "четырём", "четырьмя",
  "пять", "пяти", "пятью", "шесть", "шести", "шестью",
  "семь", "семи", "семью", "восемь", "восьми", "восьмью",
  "девять", "девяти", "девятью", "десять", "десяти", "десятью",
  "одиннадцать", "двенадцать", "тринадцать", "четырнадцать", "пятнадцать",
  "шестнадцать", "семнадцать", "восемнадцать", "девятнадцать", "двадцать",
  "тридцать", "сорок", "пятьдесят", "шестьдесят", "семьдесят", "восемьдесят", "девяносто",
  "сто", "двести", "триста", "четыреста", "пятьсот", "шестьсот", "семьсот", "восемьсот", "девятьсот",
  "тысяча", "тысячи", "тысячу", "тысячей", "тысячам", "тысячами", "тысячах",
  "миллион", "миллиона", "миллиону", "миллионом", "миллионе",
  // ordinales
  "первый", "первая", "первое", "первые",
  "второй", "вторая", "второе", "вторые",
  "третий", "третья", "третье", "третьи", "третьего", "третьей", "третьему",
  "четвёртый", "пятый", "шестой", "седьмой", "восьмой", "девятый", "десятый",
]);

// ---------- HEURÍSTICAS MORFOLÓGICAS ----------

// Adjetivos: terminaciones típicas (larga y corta, todos los casos)
const ADJ_ENDINGS = [
  // masculino
  "ый", "ий", "ой", "ого", "его", "ому", "ему", "ым", "им", "ом", "ем",
  // masculino breve
  "ок", "ек", "ен", "стен", "тор",
  // femenino
  "ая", "яя", "ой", "ей", "ую", "юю", "ыми", "ими", "ой", "ей",
  // femenino breve
  "а",
  // neutro
  "ое", "ее", "ого", "его", "ому", "ему", "ым", "им", "ом", "ем",
  // neutro breve
  "о", "е",
  // plural
  "ые", "ие", "ых", "их", "ым", "им", "ыми", "ими", "ых", "их",
  // plural breve
  "ы", "и",
];

// Verbos: terminaciones de conjugación
const VERB_ENDINGS = [
  // infinitivo
  "ть", "ти", "чь",
  // presente/futuro 1ª conj
  "у", "ю", "ешь", "ёшь", "ет", "ёт", "ем", "ём", "ете", "ёте", "ут", "ют",
  // presente/futuro 2ª conj
  "ишь", "ит", "им", "ите", "ат", "ят",
  // pasado
  "л", "ла", "ло", "ли",
  // imperativo
  "й", "ьте", "ите", "и",
  // condicional
  "бы", "б",
  // participios activos
  "ущий", "ющая", "ущее", "ущие", "ащий", "ащая", "аще", "ащие",
  "вший", "вшая", "вшее", "вшие",
  // participios pasivos
  "емый", "емая", "емое", "емые", "имый", "имая", "имое", "имые",
  "нный", "нная", "нное", "нные", "нного", "нной", "нному", "нным", "нную", "нными", "нном",
  "тый", "тая", "тое", "тые", "того", "той", "тому", "тым", "ту", "тыми", "том",
];

// Detectar si la palabra (en minúsculas, sin signos) acaba con una de las terminaciones
function endsWithAny(word: string, endings: string[]): boolean {
  // Solo aplicar si la palabra es lo suficientemente larga (la terminación no se confunde con la raíz)
  for (const e of endings) {
    if (word.length > e.length + 2 && word.endsWith(e)) return true;
  }
  return false;
}

// Limpieza: separar signos de puntuación finales y guardar mayúscula inicial
function cleanWord(raw: string): { stem: string; prefix: string; suffix: string } {
  // prefix guarda signos iniciales (¿, ¡, «, ", -, paréntesis)
  // suffix guarda signos finales (?, !, ., ,, ;, :, », ", -, paréntesis)
  let i = 0;
  while (i < raw.length && /[^а-яёА-ЯЁa-zA-Z]/.test(raw[i])) i++;
  let j = raw.length;
  while (j > i && /[^а-яёА-ЯЁa-zA-Z]/.test(raw[j - 1])) j--;
  return {
    prefix: raw.slice(0, i),
    stem: raw.slice(i, j),
    suffix: raw.slice(j),
  };
}

// Etiqueta una palabra rusa
export function tagPOS(word: string): RussianPOS {
  // Si es solo signos → puntuación
  if (!word || /^[^а-яёА-ЯЁa-zA-Z]+$/.test(word)) return "punctuation";

  // Si es solo dígitos → numeral
  if (/^\d+([.,]\d+)?$/.test(word)) return "numeral";

  const lower = word.toLowerCase();

  // 1. Preposiciones (set cerrado, sempre minúsculas)
  if (PREPOSITIONS.has(lower)) return "preposition";

  // 2. Pronombres
  if (PRONOUNS.has(lower)) return "pronoun";

  // 3. Conjunciones
  if (CONJUNCTIONS.has(lower)) return "conjunction";

  // 4. Partículas
  if (PARTICLES.has(lower)) return "particle";

  // 5. Numerales
  if (NUMERALS.has(lower)) return "numeral";

  // 6. Adverbios comunes
  if (COMMON_ADVERBS.has(lower)) return "adverb";

  // 7. Heurística: adjetivos por terminación
  if (endsWithAny(lower, ADJ_ENDINGS)) {
    // Pero ojo: algunas terminaciones de adjetivo coinciden con sustantivos (-ая como "in Asia"?).
    // Si la palabra empieza con mayúscula, probablemente es sustantivo propio → no adjetivo.
    if (word[0] === word[0].toUpperCase() && word[0] !== word[0].toLowerCase()) {
      // Probable nombre propio → sustantivo
      return "noun";
    }
    // Si no es un adverbio acabado en -о (que ya está en COMMON_ADVERBS) → adjetivo
    if (lower.endsWith("о") && !lower.endsWith("ого") && !lower.endsWith("его")) {
      // Podría ser adverbio en -о o neutro sustantivo. Heurística: si la raíz existe como adjetivo conocido...
      // Para simplificar, lo dejamos como adjetivo si acaba en -ое/-ее (claramente adjetivo neutro)
      if (lower.endsWith("ое") || lower.endsWith("ее")) return "adjective";
      // -о suelto → probable adverbio o neutro sustantivo. Por defecto adverbio.
      return "adverb";
    }
    return "adjective";
  }

  // 8. Heurística: verbos por terminación
  if (endsWithAny(lower, VERB_ENDINGS)) {
    // Cuidado: algunos sustantivos terminan en -л (дело) o -ла (свекла) — los descartamos porque
    // endsWithAny requiere longitud > terminación+2, así que "дело" (4 letras) no entra en -л (necesitaría >3).
    // Sin embargo "ла" (2) requiere palabra >4: свекла (6) entraría como verbo pasado. Aceptamos el riesgo.
    return "verb";
  }

  // 9. Si la palabra empieza con mayúscula (y no es la primera palabra de la frase)
  // → probable sustantivo propio
  if (word[0] === word[0].toUpperCase() && word[0] !== word[0].toLowerCase()) {
    return "noun";
  }

  // 10. Por defecto: sustantivo
  return "noun";
}

// Etiqueta una frase completa: devuelve array de {word, pos}
export function tagSentence(sentence: string): TokenTag[] {
  // Tokeniza por espacios, preservando signos pegados a las palabras
  return sentence.split(/\s+/).filter(Boolean).map((raw) => {
    const { prefix, stem, suffix } = cleanWord(raw);
    if (!stem) {
      return { word: raw, stem: raw, pos: "punctuation" as RussianPOS };
    }
    const pos = tagPOS(stem);
    // Reconstruir la palabra con prefijo y sufijo (signos)
    return {
      word: raw,
      stem: stem.toLowerCase(),
      pos,
    };
  });
}

// ---------- COLORES POR POS ----------

export interface POSColor {
  text: string;       // tailwind text color class
  bg: string;         // tailwind bg color class (light highlight)
  border: string;     // tailwind border color class
  label: string;      // nombre legible
  labelEn: string;    // nombre en inglés
  dot: string;        // emoji de círculo de color
}

export const POS_COLORS: Record<RussianPOS, POSColor> = {
  noun: {
    text: "text-sky-300",
    bg: "bg-sky-500/15",
    border: "border-sky-500/40",
    label: "Sustantivo",
    labelEn: "Noun",
    dot: "🔵",
  },
  verb: {
    text: "text-emerald-300",
    bg: "bg-emerald-500/15",
    border: "border-emerald-500/40",
    label: "Verbo",
    labelEn: "Verb",
    dot: "🟢",
  },
  adjective: {
    text: "text-amber-300",
    bg: "bg-amber-500/15",
    border: "border-amber-500/40",
    label: "Adjetivo",
    labelEn: "Adjective",
    dot: "🟡",
  },
  pronoun: {
    text: "text-fuchsia-300",
    bg: "bg-fuchsia-500/15",
    border: "border-fuchsia-500/40",
    label: "Pronombre",
    labelEn: "Pronoun",
    dot: "🟣",
  },
  preposition: {
    text: "text-orange-300",
    bg: "bg-orange-500/15",
    border: "border-orange-500/40",
    label: "Preposición",
    labelEn: "Preposition",
    dot: "🟠",
  },
  adverb: {
    text: "text-rose-300",
    bg: "bg-rose-500/15",
    border: "border-rose-500/40",
    label: "Adverbio",
    labelEn: "Adverb",
    dot: "🔴",
  },
  conjunction: {
    text: "text-zinc-300",
    bg: "bg-zinc-500/15",
    border: "border-zinc-500/40",
    label: "Conjunción",
    labelEn: "Conjunction",
    dot: "⚪",
  },
  particle: {
    text: "text-red-300",
    bg: "bg-red-500/15",
    border: "border-red-500/40",
    label: "Partícula",
    labelEn: "Particle",
    dot: "🔸",
  },
  numeral: {
    text: "text-cyan-300",
    bg: "bg-cyan-500/15",
    border: "border-cyan-500/40",
    label: "Numeral",
    labelEn: "Numeral",
    dot: "🔹",
  },
  punctuation: {
    text: "text-zinc-500",
    bg: "",
    border: "",
    label: "Puntuación",
    labelEn: "Punctuation",
    dot: "",
  },
  unknown: {
    text: "text-zinc-400",
    bg: "",
    border: "",
    label: "Desconocido",
    labelEn: "Unknown",
    dot: "⚪",
  },
};
