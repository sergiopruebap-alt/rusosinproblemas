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
    titleEs: "Profesiones y caso instrumental",
    titleRu: "Профессии. Инструментальный падеж",
    grammarFocusEs: "Instrumental (кем? чем?): «работает врачом», «быть инженером», «я буду врачом»",
    topicEs: "Profesiones, presentación personal",
    drill: "reflexive",
  },
  {
    book: 2,
    lesson: 2,
    titleEs: "Ciudades y biografía",
    titleRu: "Города. Биография",
    grammarFocusEs: "Edad con dativo («Сколько лет городу?»), acusativo animado = genitivo, pasado «жил и работал»",
    topicEs: "Ciudades rusas, historia, personajes",
  },
  {
    book: 2,
    lesson: 3,
    titleEs: "Transporte y verbos de movimiento",
    titleRu: "Транспорт. Глаголы движения",
    grammarFocusEs: "Verbos de movimiento: идти/ехать (unidireccional) vs ходить/ездить (multidireccional/habitual)",
    topicEs: "Transporte urbano, excursiones",
    drill: "motion",
  },
  {
    book: 2,
    lesson: 4,
    titleEs: "Aspectos verbales НСВ/СВ",
    titleRu: "Виды глагола",
    grammarFocusEs: "Aspecto НСВ (proceso/repetido) vs СВ (resultado/único); futuro compuesto y simple",
    topicEs: "Acciones, fin de semana, tiempo",
    drill: "aspect",
  },
  {
    book: 2,
    lesson: 5,
    titleEs: "Compras, cantidades y adjetivos",
    titleRu: "Покупки. Прилагательные",
    grammarFocusEs: "Acusativo inanimado, declinación de adjetivos, «Сколько стоит?», cantidades",
    topicEs: "Tiendas, ropa, precios",
  },
  {
    book: 2,
    lesson: 6,
    titleEs: "Comida, clima y verbos reflexivos",
    titleRu: "Еда. Погода. Возвратные глаголы",
    grammarFocusEs: "Verbos reflexivos (-ся/-сь), clima impersonal («тепло»), instrumental de medio",
    topicEs: "Café, restaurante, clima",
    drill: "reflexive",
  },
  {
    book: 2,
    lesson: 7,
    titleEs: "Viaje y repaso",
    titleRu: "Путешествие. Повторение",
    grammarFocusEs: "Movimiento perfectivo (поехать/приехать), futuro, repaso de casos y aspectos",
    topicEs: "Viaje, turismo, repaso A2",
    drill: "reflexive",
  },
];

// ============================================================
//  CAPÍTULOS DEL LIBRO 1 («Дорога в Россию», элементарный уровень A1)
//  Уроки 2-11 (el Урок 1 = alfabeto/sonidos y el Урок 6 = повторение
//  no tienen ejercicios generados). Los titleRu son los «Речевые
//  образцы» reales del libro (verbatim del análisis del PDF en
//  book1-data); el foco gramatical es el tema que el propio libro
//  asigna a cada Урок.
// ============================================================
export const BOOK1_CHAPTERS: BookChapter[] = [
  {
    book: 1,
    lesson: 2,
    titleEs: "¿Quién es? ¿Qué? ¿Cuándo es la clase?",
    titleRu: "Кто это? Что? Когда урок?",
    grammarFocusEs: "Presentaciones; objetos; «Это» + sustantivo; la hora",
    topicEs: "Saludos, presentación de personas, objetos del aula, hora",
  },
  {
    book: 1,
    lesson: 3,
    titleEs: "Este es mi amigo.",
    titleRu: "Это мой друг.",
    grammarFocusEs: "Familia; posesivos мой/твой/наш/ваш; «У меня есть…»",
    topicEs: "Familia, posesivos, presentación de terceros",
  },
  {
    book: 1,
    lesson: 4,
    titleEs: "¿Es la farmacia? ¿Cuándo hace calor?",
    titleRu: "Это аптека? Когда жарко?",
    grammarFocusEs: "Lugares de la ciudad; clima y estaciones; interrogativas",
    topicEs: "Lugares, clima, temperatura",
  },
  {
    book: 1,
    lesson: 5,
    titleEs: "¿Cómo se llama usted? Me llamo…",
    titleRu: "Как вас зовут? Меня зовут…",
    grammarFocusEs: "Nombres; «Меня зовут…»; presentación formal (вы)",
    topicEs: "Nombre, presentación personal formal",
  },
  {
    book: 1,
    lesson: 7,
    titleEs: "¿Cuánto cuesta?",
    titleRu: "Сколько стоит?",
    grammarFocusEs: "Compras y precios; demostrativos этот/эта/это; numerales cardinales",
    topicEs: "Tiendas, precios, objetos, dinero",
  },
  {
    book: 1,
    lesson: 8,
    titleEs: "¿Qué hace usted?",
    titleRu: "Что вы делаете?",
    grammarFocusEs: "Actividades diarias; conjugación presente; rutina",
    topicEs: "Actividades cotidianas, rutina, presente",
  },
  {
    book: 1,
    lesson: 9,
    titleEs: "¿Habla usted ruso? ¿Qué compraste?",
    titleRu: "Вы говорите по-русски? Что ты купил?",
    grammarFocusEs: "Hablar idiomas; pasado м/ж (купил/купила); tú (ты) vs usted (вы)",
    topicEs: "Idiomas, compras en pasado",
  },
  {
    book: 1,
    lesson: 10,
    titleEs: "¿Leías? ¿Qué hacías?",
    titleRu: "Ты читал? Что делал?",
    grammarFocusEs: "Pasado imperfectivo НСВ (читал, делал); marcadores (вчера, сегодня)",
    topicEs: "Pasado imperfectivo, acciones durativas",
  },
  {
    book: 1,
    lesson: 11,
    titleEs: "¿Terminaste de leer? ¿Qué hora es?",
    titleRu: "Ты прочитал? Сколько сейчас?",
    grammarFocusEs: "Pasado perfectivo СВ (прочитал); la hora; repaso del libro",
    topicEs: "Aspecto perfectivo en pasado, hora, repaso A1",
  },
];

// Ruta unificada Дорога: Libro 1 (Уроки 2-11) → Libro 2 (Уроки 1-7), secuencial.
export const DOROGA_CHAPTERS: BookChapter[] = [...BOOK1_CHAPTERS, ...BOOK2_CHAPTERS];
