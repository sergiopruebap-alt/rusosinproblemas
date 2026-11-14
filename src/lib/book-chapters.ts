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
