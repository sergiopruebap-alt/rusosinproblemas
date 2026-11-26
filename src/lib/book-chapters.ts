// ============================================================
//  CAPÍTULOS DEL LIBRO 2 («Дорога в Россию», базовый уровень A2)
//  Cada Урок es un capítulo con foco gramatical y temático.
//  El ChapterPracticeView desarrolla los ejercicios de cada capítulo
//  en etapas secuenciales que se complementan entre sí.
// ============================================================

export interface BookChapter {
  book: number;
  lesson: number;
  titleEs: string;
  titleRu: string;
  grammarFocusEs: string;
  topicEs: string;
  // Qué drill de gramática corresponde a este capítulo (opcional)
  drill?: "motion" | "aspect" | "reflexive";
}

export const BOOK2_CHAPTERS: BookChapter[] = [
  {
    book: 2,
    lesson: 1,
    titleEs: "Iván sueña con un viaje interesante",
    titleRu: "Иван мечтает об интересном путешествии",
    grammarFocusEs: "Предложный падеж (objeto de pensamiento/habla, lugar, tiempo); «свой» en preposicional; «который» en preposicional; sistema de declinación singular con pronombre y adjetivo",
    topicEs: "Viajes, estudios, Moscú, Pushkin",
  },
  {
    book: 2,
    lesson: 2,
    titleEs: "Encontré a mi viejo amigo en el aeropuerto",
    titleRu: "Я встретил в аэропорту своего старого друга",
    grammarFocusEs: "Acusativo (objeto, «похож на кого», tiempo, dirección); «свой» en acusativo; verbos de movimiento (СВ: пойти/поехать, прийти/приехать, уйти/уехать; НСВ: идти/ходить, ехать/ездить); косвенная речь; «который» en acusativo",
    topicEs: "Amigos, aeropuerto, parecidos físicos, movimiento",
    drill: "motion",
  },
  {
    book: 2,
    lesson: 3,
    titleEs: "Mi hermano pequeño no tiene móvil",
    titleRu: "У моего младшего брата нет мобильного телефона",
    grammarFocusEs: "Родительный падеж (poseedor, negación de existencia, lugar, caracterización/pertenencia, tiempo, cantidad con numerales); «свой» en genitivo; «который» en genitivo; oraciones con «чтобы» (deseo, finalidad, necesidad)",
    topicEs: "Regalos, familia, museos, cartas al periódico",
  },
  {
    book: 2,
    lesson: 4,
    titleEs: "Le regalé una cámara a mi hermano mayor",
    titleRu: "Я подарил фотоаппарат своему старшему брату",
    grammarFocusEs: "Дательный падеж (destinatario, necesidad, estado/sentimiento, dirección, lugar de movimiento, definición de objeto); «свой» en dativo; косвенная речь (continuación); «который» en dativo",
    topicEs: "Regalos, profesiones, circo, cartas, Anna Ajmátova",
  },
  {
    book: 2,
    lesson: 5,
    titleEs: "Antón bailó con la chica más guapa",
    titleRu: "Антон танцевал с самой красивой девушкой",
    grammarFocusEs: "Творительный падеж (compañía, profesiones/ocupaciones, caracterización, definición, instrumento, lugar con под/над/перед/за/между/рядом с, tiempo); косвенная речь (continuación); «который» en instrumental",
    topicEs: "Baile, profesiones, arte, periódicos, biografías",
  },
  {
    book: 2,
    lesson: 6,
    titleEs: "Me gusta leer sobre las calles de Moscú",
    titleRu: "Я люблю читать об улицах, площадях и памятниках Москвы",
    grammarFocusEs: "Declinación en plural (sustantivos + pronombre + adjetivo); обобщённо-личное предложение; oraciones complejas: definicional «которые/которых», condicional «если…», concesivo «хотя…»",
    topicEs: "Moscú, metro, plazas, museos, historia",
  },
  {
    book: 2,
    lesson: 7,
    titleEs: "Examen del nivel básico",
    titleRu: "Тест базового уровня",
    grammarFocusEs: "Test de certificación (TRKI-B1). Repaso integral: casos 1-6, aspectos verbales, косвенная речь, «который»",
    topicEs: "Examen final de certificación",
  },
];

// ============================================================
//  CAPÍTULOS DEL LIBRO 1 («Дорога в Россию», элементарный уровень A1)
//  Los 15 Уроки del libro (1–15), extraídos de la СОДЕРЖАНИЕ del PDF
//  canon «Дорога в Россию_1_элементарный.pdf» (5ª ed. 2009, Златоуст,
//  ISBN 978-5-86547-469-2). Уроки 6 y 15 son lecciones de repaso
//  (повторительные). Los titleRu son los «Речевые образцы» verbatim
//  del libro; el foco gramatical es el «Грамматический материал» que
//  el propio libro asigna a cada Урок.
// ============================================================
export const BOOK1_CHAPTERS: BookChapter[] = [
  {
    book: 1,
    lesson: 1,
    titleEs: "Este es Iván. Él está aquí.",
    titleRu: "Это Иван. Он тут.",
    grammarFocusEs: "Конструкция с «Это»; местоимения 3.ª лица (он, она); alfabeto y sonidos",
    topicEs: "Alfabeto, sonidos, presentaciones básicas, saludos",
  },
  {
    book: 1,
    lesson: 2,
    titleEs: "¿Quién es? ¿Cuándo es la clase?",
    titleRu: "Кто это? Когда урок?",
    grammarFocusEs: "Род существительных; одушевл./неодушевл.; pregunta «Кто это?»",
    topicEs: "Género del sustantivo, animacidad, preguntas básicas",
  },
  {
    book: 1,
    lesson: 3,
    titleEs: "Este es mi amigo.",
    titleRu: "Это мой друг.",
    grammarFocusEs: "Притяжательные мой/твой/наш/ваш/его/её/их; местоимения personales; oración con «А»",
    topicEs: "Familia, posesivos, presentación de terceros",
  },
  {
    book: 1,
    lesson: 4,
    titleEs: "¿Es la farmacia? ¿Cuándo hace calor?",
    titleRu: "Это аптека? Когда жарко?",
    grammarFocusEs: "Negación (нет, это не); género; imperativo (Дай(те)!); pregunta «Где?»",
    topicEs: "Lugares, clima, negación, imperativo",
  },
  {
    book: 1,
    lesson: 5,
    titleEs: "¿Cómo se llama usted? Me llamo…",
    titleRu: "Как вас зовут? Меня зовут…",
    grammarFocusEs: "Множ. число; Чей?/Чья?/Чьё?/Чьи?; I спряжение (знать)",
    topicEs: "Plural, posesivos en plural, conjugación en presente",
  },
  {
    book: 1,
    lesson: 6,
    titleEs: "Repaso (уроки 1–5)",
    titleRu: "Повторение (уроки 1–5)",
    grammarFocusEs: "Lección de repaso y control de los уроки 1–5",
    topicEs: "Repaso y consolidación A1-inicial",
  },
  {
    book: 1,
    lesson: 7,
    titleEs: "¿Cuánto cuesta? Me gusta…",
    titleRu: "Сколько стоит? Мне нравится…",
    grammarFocusEs: "Прилагательное (согласование); этот/эта/это/эти; Мне нравится; Сколько стоит; ЧТО; ПОТОМУ ЧТО",
    topicEs: "Compras, precios, adjetivos, demostrativos, gustos",
  },
  {
    book: 1,
    lesson: 8,
    titleEs: "¿Qué hace usted? ¿Lee usted ruso?",
    titleRu: "Что вы делаете? Вы читаете по-русски?",
    grammarFocusEs: "I y II спряжение (presente); partículа -СЯ (учить/учиться); acusativo (objeto directo); НИКОГО/НИЧЕГО; ЛЮБИТЬ + infinitivo; ПОЭТОМУ; ГДЕ МОЖНО + inf",
    topicEs: "Rutina, actividades, presente, verbos reflexivos, acusativo",
  },
  {
    book: 1,
    lesson: 9,
    titleEs: "¿Habla usted ruso? ¿Qué compraste?",
    titleRu: "Вы говорите по-русски? Что ты купил?",
    grammarFocusEs: "Pasado м/ж (купил/купила); tú (ты) vs usted (вы)",
    topicEs: "Idiomas, compras en pasado",
  },
  {
    book: 1,
    lesson: 10,
    titleEs: "¿Leías? ¿Qué hacías?",
    titleRu: "Ты читал? Что делал?",
    grammarFocusEs: "Pasado imperfectivo НСВ (читал, делал)",
    topicEs: "Pasado imperfectivo, acciones durativas",
  },
  {
    book: 1,
    lesson: 11,
    titleEs: "¿Terminaste de leer? ¿Qué hora es?",
    titleRu: "Ты прочитал? Сколько сейчас?",
    grammarFocusEs: "Pasado perfectivo СВ (прочитал); la hora",
    topicEs: "Aspecto perfectivo en pasado, hora",
  },
  {
    book: 1,
    lesson: 12,
    titleEs: "Tengo un hermano. Víktor no tiene hermana.",
    titleRu: "У меня есть брат. У Виктора нет сестры.",
    grammarFocusEs: "Caso Genitivo; конструкция «У меня есть / нет»",
    topicEs: "Genitivo, posesión, existencia",
  },
  {
    book: 1,
    lesson: 13,
    titleEs: "¿Qué hará usted mañana?",
    titleRu: "Что вы будете делать завтра?",
    grammarFocusEs: "Futuro simple y compuesto (буду читать / прочитаю)",
    topicEs: "Futuro, planes",
  },
  {
    book: 1,
    lesson: 14,
    titleEs: "Cuando descanso, leo.",
    titleRu: "Когда я отдыхаю, я читаю.",
    grammarFocusEs: "Oraciones subordinadas (cuando…); presente habitual",
    topicEs: "Subordinadas temporales, rutina",
  },
  {
    book: 1,
    lesson: 15,
    titleEs: "Repaso (уроки 7–14)",
    titleRu: "Повторение (уроки 7–14)",
    grammarFocusEs: "Lección de repaso y control de los уроки 7–14",
    topicEs: "Repaso y consolidación A1-avanzado",
  },
];

// Ruta unificada Дорога: Libro 1 (Уроки 1-15) → Libro 2 (Уроки 1-7), secuencial.
export const DOROGA_CHAPTERS: BookChapter[] = [...BOOK1_CHAPTERS, ...BOOK2_CHAPTERS];
