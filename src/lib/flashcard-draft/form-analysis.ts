import type { FlashTipo } from "./card-types";
import { draftNormalKey, draftSearchKey } from "./utils";

/** Análisis morfológico mínimo de una forma flexionada del piloto. */
export interface FormInfo {
  caso: string | null;
  numero: string | null;
  genero: string | null;
  persona: string | null;
  tiempo: string | null;
  modo: string | null;
}

const EMPTY: FormInfo = {
  caso: null,
  numero: null,
  genero: null,
  persona: null,
  tiempo: null,
  modo: null,
};

/** Lemas corregidos para formas que el OCR dejó sin infinitivo. */
export const LEMMA_OVERRIDE: Record<string, string> = {
  пишите: "писать",
  слушайте: "слушать",
  какие: "какой",
  каком: "какой",
  чём: "что",
  кто: "кто",
  что: "что",
  вы: "вы",
  эти: "этот",
  это: "это",
  его: "он",
  её: "она",
  их: "они",
  // Formas verbales que el inventario dejó como lema.
  был: "быть",
  выл: "выть",
  задайте: "задать",
  задал: "задать",
  позвонили: "позвонить",
  позвоните: "позвонить",
  поставьте: "поставить",
  скажите: "сказать",
  сравните: "сравнить",
  узнайте: "узнать",
  зовут: "звать",
  идёт: "идти",
  изображено: "изобразить",
  используйте: "использовать",
  нарисуйте: "нарисовать",
  покажите: "показать",
  послушайте: "послушать",
  прочитайте: "прочитать",
  прочитали: "прочитать",
  распределите: "распределить",
  уточните: "уточнить",
  заполните: "заполнить",
  знаете: "знать",
  нарисовали: "нарисовать",
  находятся: "находиться",
  отдадите: "отдать",
  повторяйте: "повторять",
  поиграем: "поиграть",
  расскажите: "рассказать",
  составьте: "составить",
  сделайте: "сделать",
};

const ADJECTIVE_CASES: Array<[RegExp, string, string, string]> = [
  [/ыми$/u, "instrumental", "plural", ""],
  [/ими$/u, "instrumental", "plural", ""],
  [/ых$/u, "genitivo", "plural", ""],
  [/их$/u, "genitivo", "plural", ""],
  [/ому$/u, "dativo", "singular", "masculino"],
  [/ему$/u, "dativo", "singular", "masculino"],
  [/ого$/u, "genitivo", "singular", "masculino"],
  [/его$/u, "genitivo", "singular", "masculino"],
  [/ым$/u, "instrumental", "singular", "masculino"],
  [/им$/u, "instrumental", "singular", "masculino"],
  [/ом$/u, "preposicional", "singular", "masculino"],
  [/ем$/u, "preposicional", "singular", "masculino"],
  [/ую$/u, "acusativo", "singular", "femenino"],
  [/юю$/u, "acusativo", "singular", "femenino"],
  [/ой$/u, "genitivo", "singular", "femenino"],
  [/ей$/u, "genitivo", "singular", "femenino"],
  [/ые$/u, "nominativo", "plural", ""],
  [/ие$/u, "nominativo", "plural", ""],
  [/ая$/u, "nominativo", "singular", "femenino"],
  [/яя$/u, "nominativo", "singular", "femenino"],
  [/ое$/u, "nominativo", "singular", "neutro"],
  [/ее$/u, "nominativo", "singular", "neutro"],
  [/ый$/u, "nominativo", "singular", "masculino"],
  [/ий$/u, "nominativo", "singular", "masculino"],
  [/ой$/u, "nominativo", "singular", "masculino"],
];

const PRONOUN_CASES: Record<string, Partial<FormInfo>> = {
  меня: { caso: "genitivo / acusativo", numero: "singular", persona: "1.ª" },
  тебя: { caso: "genitivo / acusativo", numero: "singular", persona: "2.ª" },
  его: { caso: "genitivo / acusativo", numero: "singular", persona: "3.ª" },
  её: { caso: "genitivo / acusativo", numero: "singular", persona: "3.ª" },
  нас: { caso: "genitivo / acusativo", numero: "plural", persona: "1.ª" },
  вас: { caso: "genitivo / acusativo", numero: "plural", persona: "2.ª" },
  их: { caso: "genitivo / acusativo", numero: "plural", persona: "3.ª" },
  них: { caso: "genitivo / acusativo", numero: "plural", persona: "3.ª" },
  мне: { caso: "dativo", numero: "singular", persona: "1.ª" },
  тебе: { caso: "dativo", numero: "singular", persona: "2.ª" },
  ему: { caso: "dativo", numero: "singular", persona: "3.ª" },
  ей: { caso: "dativo", numero: "singular", persona: "3.ª" },
  нам: { caso: "dativo", numero: "plural", persona: "1.ª" },
  вам: { caso: "dativo", numero: "plural", persona: "2.ª" },
  им: { caso: "dativo", numero: "plural", persona: "3.ª" },
  мной: { caso: "instrumental", numero: "singular", persona: "1.ª" },
  тобой: { caso: "instrumental", numero: "singular", persona: "2.ª" },
  нами: { caso: "instrumental", numero: "plural", persona: "1.ª" },
  вами: { caso: "instrumental", numero: "plural", persona: "2.ª" },
  ими: { caso: "instrumental", numero: "plural", persona: "3.ª" },
  себе: { caso: "dativo / preposicional", numero: null },
  себя: { caso: "genitivo / acusativo", numero: null },
  собой: { caso: "instrumental", numero: null },
  каком: { caso: "preposicional", numero: "singular", genero: "masculino" },
  чём: { caso: "preposicional", numero: "singular", genero: "neutro" },
  вашего: { caso: "genitivo", numero: "singular", genero: "masculino" },
  своему: { caso: "dativo", numero: "singular", genero: "masculino" },
  своим: { caso: "instrumental", numero: "singular", genero: "masculino" },
  другим: { caso: "instrumental", numero: "singular", genero: "masculino" },
  эти: { caso: "nominativo", numero: "plural" },
  какие: { caso: "nominativo", numero: "plural" },
  которые: { caso: "nominativo", numero: "plural" },
  моя: { caso: "nominativo", numero: "singular", genero: "femenino" },
  моё: { caso: "nominativo", numero: "singular", genero: "neutro" },
  твоя: { caso: "nominativo", numero: "singular", genero: "femenino" },
  твоё: { caso: "nominativo", numero: "singular", genero: "neutro" },
  наша: { caso: "nominativo", numero: "singular", genero: "femenino" },
  наше: { caso: "nominativo", numero: "singular", genero: "neutro" },
  ваша: { caso: "nominativo", numero: "singular", genero: "femenino" },
  ваше: { caso: "nominativo", numero: "singular", genero: "neutro" },
  ваши: { caso: "nominativo", numero: "plural" },
  свои: { caso: "nominativo", numero: "plural" },
  свою: { caso: "acusativo", numero: "singular", genero: "femenino" },
};

/** Formas verbales que las reglas de terminación no resuelven con seguridad. */
const VERB_OVERRIDES: Record<string, Partial<FormInfo>> = {
  дам: { tiempo: "presente", persona: "1.ª", numero: "singular" },
  зовут: { tiempo: "presente", persona: "3.ª", numero: "plural" },
  идёт: { tiempo: "presente", persona: "3.ª", numero: "singular" },
  изображено: { tiempo: "pasado", persona: null, numero: "singular", genero: "neutro" },
  возьмёте: { tiempo: "futuro", persona: "2.ª", numero: "plural" },
  ответите: { tiempo: "futuro", persona: "2.ª", numero: "plural" },
  отдадите: { tiempo: "futuro", persona: "2.ª", numero: "plural" },
  поиграем: { tiempo: "futuro", persona: "1.ª", numero: "plural" },
  находятся: { tiempo: "presente", persona: "3.ª", numero: "plural" },
  знаете: { tiempo: "presente", persona: "2.ª", numero: "plural" },
  читаете: { tiempo: "presente", persona: "2.ª", numero: "plural" },
};

function nounInfo(word: string): FormInfo {
  const w = draftSearchKey(word);
  const info = { ...EMPTY };
  if (/(ами|ями)$/u.test(w)) {
    info.caso = "instrumental";
    info.numero = "plural";
  } else if (/(ах|ях)$/u.test(w)) {
    info.caso = "preposicional";
    info.numero = "plural";
  } else if (/(ам|ям)$/u.test(w)) {
    info.caso = "dativo";
    info.numero = "plural";
  } else if (/(ов|ев|ёв|ей)$/u.test(w)) {
    info.caso = "genitivo";
    info.numero = "plural";
  } else if (/(ом|ем|ой|ей)$/u.test(w)) {
    info.caso = "instrumental";
    info.numero = "singular";
  } else if (/(ах|ях)$/u.test(w)) {
    info.caso = "preposicional";
    info.numero = "plural";
  } else if (/(е|и)$/u.test(w)) {
    info.caso = "dativo / preposicional";
    info.numero = "singular";
  } else if (/(у|ю)$/u.test(w)) {
    info.caso = "dativo";
    info.numero = "singular";
  } else if (/(ы|и)$/u.test(w)) {
    info.caso = "nominativo / acusativo";
    info.numero = "plural";
  } else if (/(а|я)$/u.test(w)) {
    info.caso = "nominativo";
    info.numero = "singular";
  }
  return info;
}

function verbInfo(word: string): FormInfo {
  const w = draftSearchKey(word);
  const override = VERB_OVERRIDES[w];
  if (override) return { ...EMPTY, ...override };
  const info = { ...EMPTY };
  if (/(л|ла|ло|ли)$/u.test(w)) {
    info.tiempo = "pasado";
    if (/ла$/u.test(w)) {
      info.numero = "singular";
      info.genero = "femenino";
    } else if (/ло$/u.test(w)) {
      info.numero = "singular";
      info.genero = "neutro";
    } else if (/ли$/u.test(w)) {
      info.numero = "plural";
    } else {
      info.numero = "singular";
      info.genero = "masculino";
    }
  } else if (/(йте|ите|ьте)$/u.test(w)) {
    info.modo = "imperativo";
    info.numero = "plural";
  } else if (/(ай|яй|уй|и|ь)$/u.test(w)) {
    info.modo = "imperativo";
    info.numero = "singular";
  } else if (/(ут|ют|ат|ят)$/u.test(w)) {
    info.tiempo = "presente";
    info.persona = "3.ª";
    info.numero = "plural";
  } else if (/(ет|ит)$/u.test(w)) {
    info.tiempo = "presente";
    info.persona = "3.ª";
    info.numero = "singular";
  } else if (/(ешь|ишь)$/u.test(w)) {
    info.tiempo = "presente";
    info.persona = "2.ª";
    info.numero = "singular";
  } else if (/(ем|им)$/u.test(w)) {
    info.tiempo = "presente";
    info.persona = "1.ª";
    info.numero = "plural";
  } else if (/(ете|ите)$/u.test(w)) {
    info.tiempo = "presente";
    info.persona = "2.ª";
    info.numero = "plural";
  } else if (/(у|ю)$/u.test(w)) {
    info.tiempo = "presente";
    info.persona = "1.ª";
    info.numero = "singular";
  }
  return info;
}

function adjectiveInfo(word: string): FormInfo {
  const w = draftSearchKey(word);
  for (const [re, caso, numero, genero] of ADJECTIVE_CASES) {
    if (re.test(w)) {
      return { ...EMPTY, caso, numero, genero: genero || null };
    }
  }
  return { ...EMPTY };
}

/**
 * Analiza una forma flexionada. Devuelve `null` si la palabra coincide con su
 * lema (no es una forma) o si el tipo no admite análisis.
 */
export function analyzeForm(
  word: string,
  lemma: string,
  tipo: FlashTipo
): FormInfo | null {
  if (draftNormalKey(word) === draftNormalKey(lemma)) return null;
  const w = draftSearchKey(word);
  const n = draftNormalKey(word);
  if (tipo === "pronombre") {
    const explicit = PRONOUN_CASES[n] ?? PRONOUN_CASES[w];
    if (explicit) return { ...EMPTY, ...explicit };
    return adjectiveInfo(word);
  }
  if (tipo === "sustantivo" || tipo === "adverbio") return nounInfo(word);
  if (tipo === "verbo") {
    const override = VERB_OVERRIDES[n] ?? VERB_OVERRIDES[w];
    if (override) return { ...EMPTY, ...override };
    return verbInfo(word);
  }
  if (tipo === "adjetivo") return adjectiveInfo(word);
  if (tipo === "numeral") return adjectiveInfo(word);
  return null;
}

/** Etiqueta compacta de la forma: caso · número · lema. */
export function formatFormInfo(info: FormInfo, lemma: string): string {
  const parts: string[] = [];
  if (info.caso) parts.push(info.caso);
  if (info.numero) parts.push(info.numero);
  if (info.genero) parts.push(info.genero);
  if (info.persona) parts.push(`${info.persona} persona`);
  if (info.tiempo) parts.push(info.tiempo);
  if (info.modo) parts.push(info.modo);
  parts.push(`lema: ${lemma}`);
  return parts.join(" · ");
}
