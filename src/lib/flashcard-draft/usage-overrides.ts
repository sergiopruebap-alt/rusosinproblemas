import type { DraftUsage } from "./types";

interface UsageFormula {
  /** Fórmula general: categoría del acompañante + caso o regla. */
  general: string;
  /** Aplicaciones concretas: combinación real + desenlace. */
  patterns: string[];
  /** Puntualizaciones bilingües bajo las aplicaciones (solo cuando aportan). */
  details?: DraftUsage["details"];
}

/**
 * Fórmulas y aplicaciones curadas para las tarjetas con nota de uso.
 * La clave es la forma literal en minúsculas; `ё` y `е` se mantienen distintos.
 * Todas las aplicaciones terminan en «→» para que se lea primero la regla y
 * después el ejemplo, y las formas verbales llevan su aspecto (нсв / св).
 */
export const USAGE_FORMULAS: Record<string, UsageFormula> = {
  алло: {
    general: "алло → interjección telefónica (invariable)",
    patterns: [
      "Алло! → responder al teléfono",
      "Алло, кто это? → preguntar quién llama",
    ],
  },
  анна: {
    general: "Анна + verbo → nominativo de nombre propio (f., sg.)",
    patterns: [
      "Анна + быть → nominativo (sin есть)",
      "здравствуй + Анна → saludo",
      "об Анне → preposicional",
    ],
  },
  был: {
    general: "был / была / было / были + sujeto → pasado нсв de быть",
    patterns: [
      "он был → masculino sg.",
      "она была → femenino sg.",
      "они были → plural",
    ],
  },
  вам: {
    general: "вам + verbo (нсв / св) → dativo",
    patterns: [
      "вам + позвонить (св) → dativo",
      "вам + сказать (св) → dativo",
      "вам + дать (св) → dativo",
    ],
    details: [
      {
        ru: "Вам позвонили.",
        es: "Dativo: la llamada se dirige a usted(es). El sujeto no se expresa.",
        en: "Dative: the call is addressed to you. The subject is not expressed.",
      },
      {
        ru: "Я дам вам фото.",
        es: "Dativo: «вам» es el destinatario que exige «дать».",
        en: "Dative: «вам» is the recipient required by «дать».",
      },
    ],
  },
  вода: {
    general: "вода + adjetivo / verbo → concordancia (f., sg.)",
    patterns: [
      "это вода → nominativo",
      "пить (нсв) + воду → acusativo",
      "водой → instrumental",
    ],
  },
  вот: {
    general: "вот + sustantivo → presentativo (aquí está)",
    patterns: [
      "Вот вода. → presentativo",
      "Вот она. → presentativo",
    ],
  },
  вы: {
    general: "вы + verbo (нсв / св) → nominativo cortés / plural",
    patterns: [
      "вы + быть → nominativo (sin есть)",
      "здравствуйте + вы → saludo formal",
    ],
  },
  где: {
    general: "где + verbo / sustantivo → interrogativo de lugar (invariable)",
    patterns: [
      "Где дом? → lugar",
      "где + находиться (нсв) → lugar",
    ],
  },
  дам: {
    general: "дам + sustantivo → futuro св de дать + dativo",
    patterns: [
      "дам + вам (dativo) → destinatario",
      "дам + фото → acusativo",
      "дам + лампу → acusativo",
    ],
  },
  дом: {
    general: "дом + adjetivo / verbo → concordancia (m., sg.)",
    patterns: [
      "это дом → nominativo",
      "новый дом → concordancia",
      "о доме → preposicional",
    ],
  },
  задайте: {
    general: "задайте + sustantivo → imperativo св (cortés / plural)",
    patterns: [
      "задайте + вопросы → acusativo",
      "задайте + друг другу → dativo recíproco",
    ],
  },
  какие: {
    general: "какие + sustantivo → interrogativo-adjetivo (pl., concuerda)",
    patterns: [
      "какие + вопросы → nominativo pl.",
      "какие + быть → concordancia",
    ],
  },
  кто: {
    general: "кто + verbo (нсв / св) → nominativo (persona)",
    patterns: [
      "Кто это? → nominativo",
      "кто + работать (нсв) → 3.ª persona",
      "кто + быть → nominativo (sin есть)",
    ],
  },
  ли: {
    general: "palabra + ли → pregunta indirecta (partícula)",
    patterns: [
      "узнать (св) + ли → pregunta indirecta",
      "дома ли Антон → pregunta indirecta",
    ],
    details: [
      {
        ru: "узнайте, дома ли Антон",
        es: "«Ли» va detrás de «дома», la palabra que se pregunta; «или» sería otra cosa.",
        en: "«Ли» follows «дома», the word being asked about; «или» is a different word.",
      },
    ],
  },
  мы: {
    general: "мы + verbo (нсв / св) → nominativo (pl.)",
    patterns: [
      "мы + быть → nominativo (sin есть)",
      "нам → dativo",
      "о нас → preposicional",
    ],
  },
  мягкий: {
    general: "мягкий + sustantivo → adjetivo (m., concuerda)",
    patterns: [
      "мягкий знак → nominativo m.",
      "мягкая буква → concordancia f.",
    ],
  },
  на: {
    general: "на + sustantivo → acusativo (dirección) / preposicional (lugar)",
    patterns: [
      "посмотреть (св) на рисунки → acusativo",
      "смотреть (нсв) на рисунки → acusativo",
      "быть (нсв) на рисунке → preposicional",
    ],
    details: [
      {
        ru: "посмотреть на рисунки",
        es: "Acusativo: dirección, la mirada va hacia los dibujos.",
        en: "Accusative: direction, the look moves towards the pictures.",
      },
      {
        ru: "на рисунке",
        es: "Preposicional: posición, el dibujo ya está ahí.",
        en: "Locative: position, the picture is already there.",
      },
    ],
  },
  он: {
    general: "он + verbo (нсв / св) → nominativo (m., sg.)",
    patterns: [
      "он + быть → nominativo (sin есть)",
      "ему → dativo",
      "о нём → preposicional",
    ],
  },
  она: {
    general: "она + verbo (нсв / св) → nominativo (f., sg.)",
    patterns: [
      "она + быть → nominativo (sin есть)",
      "ей → dativo",
      "о ней → preposicional",
    ],
  },
  от: {
    general: "от + sustantivo → genitivo (origen / separación)",
    patterns: [
      "от + дома → genitivo",
      "письмо от Анны → genitivo",
      "от + идти (нсв) → origen",
    ],
    details: [
      {
        ru: "От дома до лампы.",
        es: "Genitivo: «от» marca el punto de partida; «до» marca el límite.",
        en: "Genitive: «от» marks the starting point; «до» marks the limit.",
      },
      {
        ru: "письмо от Анны",
        es: "Genitivo: con sustantivos indica procedencia o remitente.",
        en: "Genitive: with nouns it marks origin or sender.",
      },
    ],
  },
  первый: {
    general: "первый + sustantivo → ordinal (m., concuerda)",
    patterns: [
      "первый урок → nominativo m.",
      "первая страница → concordancia f.",
    ],
  },
  там: {
    general: "там + verbo → adverbio de lugar (invariable)",
    patterns: [
      "Там дом? → lugar lejano",
      "там + быть → nominativo (sin есть)",
    ],
  },
  тут: {
    general: "тут + verbo → adverbio de lugar (invariable)",
    patterns: [
      "Тут папа? → lugar cercano",
      "тут + быть → nominativo (sin есть)",
    ],
  },
  ты: {
    general: "ты + verbo (нсв / св) → nominativo informal (sg.)",
    patterns: [
      "ты + быть → nominativo (sin есть)",
      "тебе → dativo",
      "о тебе → preposicional",
    ],
  },
  что: {
    general: "что + verbo → interrogativo de cosas / conjunción completiva",
    patterns: [
      "Что это? → nominativo",
      "знать (нсв) + что → conjunción",
      "говорить (нсв) + что → conjunción",
    ],
  },
  эти: {
    general: "эти + sustantivo → demostrativo (pl., concuerda)",
    patterns: [
      "эти слова → nominativo pl.",
      "этот / эта / это / эти → concordancia",
    ],
  },
  это: {
    general: "это + sustantivo / pronombre → identificación (sin cópula)",
    patterns: [
      "Это дом. → identificación",
      "Кто это? → pregunta por persona",
      "Что это? → pregunta por cosa",
    ],
  },
  вас: {
    general: "вас + verbo → acusativo / genitivo de вы",
    patterns: [
      "звать (нсв) + вас → acusativo",
      "видеть (нсв) + вас → acusativo",
      "нет + вас → genitivo",
    ],
    details: [
      {
        ru: "Как вас зовут?",
        es: "Acusativo: «вас» es la persona a la que se llama.",
        en: "Accusative: «вас» is the person being addressed.",
      },
      {
        ru: "Вас тут нет.",
        es: "Genitivo: «нет» exige genitivo, nunca acusativo.",
        en: "Genitive: «нет» requires the genitive, never the accusative.",
      },
    ],
  },
  вашего: {
    general: "вашего + sustantivo → genitivo posesivo (m. / n.)",
    patterns: [
      "вашего друга → genitivo m.",
      "вашего окна → genitivo n.",
    ],
  },
  второй: {
    general: "второй + sustantivo → ordinal (m., concuerda)",
    patterns: [
      "второй урок → nominativo m.",
      "вторая неделя → concordancia f.",
    ],
  },
  завтра: {
    general: "завтра + verbo / sustantivo → adverbio de tiempo (invariable)",
    patterns: [
      "завтра + урок → tiempo",
      "урок завтра утром → tiempo",
    ],
  },
  или: {
    general: "A или B → conjunción disyuntiva (opciones)",
    patterns: [
      "рисунки или фотографии → opciones",
      "друг или подруга → opciones",
    ],
    details: [
      {
        ru: "рисунки или фотографии",
        es: "Une dos alternativas y no varía. No es la partícula interrogativa «ли».",
        en: "It links two alternatives and never changes. It is not the interrogative particle «ли».",
      },
    ],
  },
  какой: {
    general: "какой + sustantivo → interrogativo-adjetivo (m., concuerda)",
    patterns: [
      "какой вопрос → nominativo m.",
      "какая страница → concordancia f.",
    ],
  },
  каком: {
    general: "о / на + каком → preposicional (m. / n.)",
    patterns: [
      "о каком рисунке → preposicional",
      "на каком столе → preposicional",
    ],
  },
  них: {
    general: "в / о / на + них → preposicional de они",
    patterns: [
      "в них → preposicional",
      "о них → preposicional",
      "на них → preposicional",
    ],
  },
  они: {
    general: "они + verbo (нсв / св) → nominativo (pl.)",
    patterns: [
      "они + быть → nominativo (sin есть)",
      "им → dativo",
      "о них → preposicional",
    ],
  },
  оно: {
    general: "оно + verbo (нсв / св) → nominativo neutro (sg.)",
    patterns: [
      "оно + быть → nominativo (sin есть)",
      "оно + молоко → concordancia n.",
    ],
  },
  своему: {
    general: "своему + sustantivo → dativo reflexivo (m. / n.)",
    patterns: [
      "своему другу → dativo",
      "звонить (нсв) + своему → dativo",
    ],
  },
  своим: {
    general: "своим + sustantivo → dativo / instrumental reflexivo",
    patterns: [
      "своим друзьям → dativo",
      "гордиться (нсв) + своим → instrumental",
    ],
  },
  спасибо: {
    general: "спасибо + за + acusativo → agradecimiento",
    patterns: [
      "спасибо + за урок → acusativo",
      "спасибо + пожалуйста → respuesta",
    ],
  },
  чём: {
    general: "о + чём → preposicional de что",
    patterns: [
      "о чём вопрос? → preposicional",
      "думать (нсв) + о чём → preposicional",
    ],
  },
  ваш: {
    general: "ваш + sustantivo → posesivo (m., concuerda)",
    patterns: [
      "ваш город → nominativo m.",
      "ваша мама → concordancia f.",
    ],
  },
  ваша: {
    general: "ваша + sustantivo → posesivo (f., concuerda)",
    patterns: [
      "ваша мама → nominativo f.",
      "ваши книги → concordancia pl.",
    ],
  },
  ваше: {
    general: "ваше + sustantivo → posesivo (n., concuerda)",
    patterns: [
      "ваше окно → nominativo n.",
      "ваши окна → concordancia pl.",
    ],
  },
  ваши: {
    general: "ваши + sustantivo → posesivo (pl., concuerda)",
    patterns: [
      "ваши карандаши → nominativo pl.",
      "ваш друг → concordancia sg.",
    ],
  },
  все: {
    general: "все + sustantivo → cuantificador / demostrativo (pl.)",
    patterns: [
      "все слова → nominativo pl.",
      "Все дома? → concordancia",
    ],
  },
  другим: {
    general: "другим + sustantivo → dativo / instrumental (pl.)",
    patterns: [
      "показывать (нсв) + другим → dativo",
      "другими словами → instrumental",
    ],
  },
  его: {
    general: "его + sustantivo / verbo → genitivo-acusativo de он",
    patterns: [
      "его комната → posesivo invariable",
      "видеть (нсв) + его → acusativo",
    ],
  },
  её: {
    general: "её + sustantivo / verbo → genitivo-acusativo de она",
    patterns: [
      "её мама → posesivo invariable",
      "письмо от неё → genitivo",
    ],
  },
  же: {
    general: "же + palabra → partícula de identidad / énfasis",
    patterns: [
      "тот же → identidad",
      "тот же самый → énfasis",
    ],
  },
  здравствуй: {
    general: "здравствуй + nombre → saludo informal",
    patterns: [
      "Здравствуй, Антон! → saludo informal",
      "Здравствуйте! → saludo formal / plural",
    ],
  },
  из: {
    general: "из + sustantivo → genitivo (procedencia)",
    patterns: [
      "Я из Москвы → genitivo",
      "слова из задания → genitivo",
    ],
    details: [
      {
        ru: "Я из Москвы.",
        es: "Genitivo: «из» indica el lugar de procedencia.",
        en: "Genitive: «из» indicates the place of origin.",
      },
      {
        ru: "слова из задания",
        es: "Genitivo: también indica procedencia de un conjunto.",
        en: "Genitive: it can also mark origin from a set.",
      },
    ],
  },
  их: {
    general: "их + sustantivo / verbo → genitivo-acusativo de они",
    patterns: [
      "их дом → posesivo invariable",
      "показывать (нсв) + их → acusativo",
    ],
  },
  которые: {
    general: "которые + sustantivo → pronombre relativo (pl., concuerda)",
    patterns: [
      "слова, которые вы знаете → relativo pl.",
      "который / которая / которое / которые → concordancia",
    ],
  },
  мой: {
    general: "мой + sustantivo → posesivo (m., concuerda)",
    patterns: [
      "мой дом → nominativo m.",
      "моя комната → concordancia f.",
    ],
  },
  моя: {
    general: "моя + sustantivo → posesivo (f., concuerda)",
    patterns: [
      "моя комната → nominativo f.",
      "Эта шапка моя. → predicativo",
    ],
  },
  моё: {
    general: "моё + sustantivo → posesivo (n., concuerda)",
    patterns: [
      "моё окно → nominativo n.",
      "Это моё. → predicativo",
    ],
  },
  нас: {
    general: "нас + verbo → acusativo / genitivo de мы",
    patterns: [
      "видеть (нсв) + нас → acusativo",
      "нас нет → genitivo",
    ],
  },
  наш: {
    general: "наш + sustantivo → posesivo (m., concuerda)",
    patterns: [
      "наш дом → nominativo m.",
      "наша комната → concordancia f.",
    ],
  },
  наша: {
    general: "наша + sustantivo → posesivo (f., concuerda)",
    patterns: [
      "наша комната → nominativo f.",
      "наше окно → concordancia n.",
    ],
  },
  наше: {
    general: "наше + sustantivo → posesivo (n., concuerda)",
    patterns: [
      "наше окно → nominativo n.",
      "наши окна → concordancia pl.",
    ],
  },
  пожалуйста: {
    general: "пожалуйста → fórmula invariable de cortesía",
    patterns: [
      "— Можно? — Пожалуйста. → permiso",
      "Спасибо — Пожалуйста. → respuesta",
      "Пожалуйста + imperativo → petición",
    ],
  },
  свои: {
    general: "свои + sustantivo → posesivo reflexivo (pl., concuerda)",
    patterns: [
      "свои рисунки → nominativo pl.",
      "показывать (нсв) + свои → acusativo",
    ],
  },
  свою: {
    general: "свою + sustantivo → posesivo reflexivo (f., concuerda)",
    patterns: [
      "свою страну → acusativo f.",
      "показывать (нсв) + свою → acusativo",
    ],
  },
  себе: {
    general: "себе + verbo (нсв / св) → reflexivo (dativo / acusativo)",
    patterns: [
      "взять (св) себе → dativo",
      "купить (св) себе → dativo",
      "сказать (св) себе → dativo",
    ],
    details: [
      {
        ru: "взять себе",
        es: "Dativo reflexivo: quien recibe la acción es el mismo sujeto.",
        en: "Reflexive dative: the receiver of the action is the subject itself.",
      },
      {
        ru: "себя / собой / о себе",
        es: "«Себе» es solo el dativo; el acusativo es «себя» y el instrumental «собой».",
        en: "«Себе» is only the dative; the accusative is «себя» and the instrumental «собой».",
      },
    ],
  },
  твой: {
    general: "твой + sustantivo → posesivo (m., concuerda)",
    patterns: [
      "твой стол → nominativo m.",
      "Этот шарф твой. → predicativo",
    ],
  },
  твоя: {
    general: "твоя + sustantivo → posesivo (f., concuerda)",
    patterns: [
      "твоя сумка → nominativo f.",
      "Эта шапка твоя. → predicativo",
    ],
  },
  твоё: {
    general: "твоё + sustantivo → posesivo (n., concuerda)",
    patterns: [
      "твоё фото → nominativo n.",
      "Это твоё. → predicativo",
    ],
  },
};

/**
 * Advertencias puntuales. No toda tarjeta lleva una: solo los términos con
 * una trampa real (lecturas defectuosas del PDF, fusiones por OCR o pares
 * que se confunden) reciben esta nota destacada.
 */
export const USAGE_NOTES: Record<string, DraftUsage["note"]> = {
  или: {
    es: "Ojo: «или» es la conjunción «o»; no confundir con la partícula «ли».",
    en: "Note: «или» is the conjunction «or»; do not confuse it with the particle «ли».",
  },
  ли: {
    es: "Ojo: «ли» marca pregunta indirecta; «или» une opciones.",
    en: "Note: «ли» marks an indirect question; «или» links alternatives.",
  },
};
