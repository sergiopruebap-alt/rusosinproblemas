"use client";

import type { CaseId } from "./russian-data";
import type { ExamLevel } from "./exam-data";

// ============================================================
//  CURRÍCULUM ESTRUCTURADO — Ruta TRKI
//  5 módulos: A1, A2, B1, B2, EXAMEN
//  10 lecciones por módulo (40 lecciones) + 5 simulacros = 45 waypoints
//  Cada lección: teoría + vocabulario + minijuego + lectura + 10 ejercicios + mini-examen
//  Umbral 80% en mini-examen para desbloquear la siguiente lección
// ============================================================

export type ModuleId = "a1" | "a2" | "b1" | "b2" | "exam";

export type TheoryRef =
  | { kind: "case"; caseId: CaseId }
  | { kind: "grammar"; sectionId: string }
  | { kind: "aspects" }
  | { kind: "memory-stage"; stageId: number }
  | { kind: "exam-simulation"; level: ExamLevel };

export type GameType =
  | "vocab"
  | "conjug"
  | "fill"
  | "order"
  | "case"
  | "spelling"
  | "match"
  | "aspect"
  | "question"
  | "question-form";

export interface Lesson {
  id: string;             // "a1-l1", "a1-l2", ..., "exam-l5"
  moduleId: ModuleId;
  order: number;          // 1..10 within module
  titleEs: string;
  titleEn: string;
  titleRu: string;
  icon: string;           // lucide icon name
  level: ExamLevel;

  // Theory reference: what to study
  theoryRef: TheoryRef;

  // Reading text ID (from READING_TEXTS) — optional
  readingTextId?: string;

  // Memory game stage reference (optional)
  memoryStageId?: number;

  // EXAM_QUESTIONS topicIds that match this lesson
  examTopicIds: string[];

  // Red Kalinka case filter (if applicable)
  redKalinkaCase?: CaseId;

  // Vocab category filter (Personas, Estudio, Comida, etc.)
  vocabCategory?: string;

  // Game assignment for practice
  gameType: GameType;
  gameFilter?: { caseId?: CaseId };

  // Pass threshold (80% default)
  passThreshold: number;
}

export interface Module {
  id: ModuleId;
  titleEs: string;
  titleEn: string;
  titleRu: string;
  descriptionEs: string;
  descriptionEn: string;
  icon: string;           // lucide icon
  accent: string;         // tailwind color base
  level: ExamLevel | "MIX";
  lessons: Lesson[];
  // Textbook metadata — makes the book→lesson structure explicit.
  // Each module maps to a volume of "Дорога в Россию" so the user sees
  // which book they are working through.
  book?: BookInfo;
}

export interface BookInfo {
  titleRu: string;        // "Дорога в Россию 1"
  titleEs: string;        // "Camino a Rusia 1"
  authors: string;        // "В.Е. Антонова, М.М. Нахабина, М.В. Сафронова, А.А. Толстых"
  publisher: string;      // "Златуст / ЦМО МГУ"
  level: string;          // "A1", "A2", "B1"
  isbn?: string;          // ISBN del libro
  pages?: number;         // número de páginas
  year?: number;          // año de edición
}

// ============================================================
//  CURRÍCULUM COMPLETO
// ============================================================

export const CURRICULUM_MODULES: Module[] = [
  // ============== MÓDULO A1 — ELEMENTAL ==============
  {
    id: "a1",
    titleEs: "Дорога в Россию 1 — Básico",
    titleEn: "Road to Russia 1 — Basic",
    titleRu: "Дорога в Россию 1 (базовый уровень)",
    descriptionEs: "Alfabeto, saludos, caso nominativo, conjugación verbal básica y primeras frases. Equivalente a Дорога в Россию 1 (lecciones 1-5).",
    descriptionEn: "Alphabet, greetings, nominative case, basic verb conjugation and first phrases. Equivalent to Дорога в Россию 1 (lessons 1-5).",
    icon: "Sparkles",
    accent: "amber",
    level: "A2",
    book: {
      titleRu: "Дорога в Россию 1",
      titleEs: "Camino a Rusia 1",
      authors: "В.Е. Антонова, М.М. Нахабина, А.А. Толстых",
      publisher: "Златуст",
      level: "A1",
      isbn: "9785907123373",
      pages: 256,
      year: 2009,
    },
    lessons: [
      {
        id: "a1-l1",
        moduleId: "a1",
        order: 1,
        titleEs: "Saludos y alfabeto",
        titleEn: "Greetings and alphabet",
        titleRu: "Приветствия и алфавит",
        icon: "Users",
        level: "A2",
        theoryRef: { kind: "memory-stage", stageId: 1 },
        readingTextId: "t1",
        memoryStageId: 1,
        examTopicIds: ["basic-conjunctions", "verb-conjugation"],
        vocabCategory: "Personas",
        gameType: "spelling",
        passThreshold: 80,
      },
      {
        id: "a1-l2",
        moduleId: "a1",
        order: 2,
        titleEs: "Caso Nominativo",
        titleEn: "Nominative Case",
        titleRu: "Именительный падеж",
        icon: "BookOpen",
        level: "A2",
        theoryRef: { kind: "case", caseId: "nominative" },
        readingTextId: "t2",
        memoryStageId: 2,
        examTopicIds: ["basic-conjunctions", "verb-conjugation", "short-adjectives"],
        redKalinkaCase: "nominative",
        vocabCategory: "Personas",
        gameType: "vocab",
        gameFilter: { caseId: "nominative" },
        passThreshold: 80,
      },
      {
        id: "a1-l3",
        moduleId: "a1",
        order: 3,
        titleEs: "Sistema pronominal",
        titleEn: "Pronoun system",
        titleRu: "Система местоимений",
        icon: "Users",
        level: "A2",
        theoryRef: { kind: "grammar", sectionId: "pronoun-system" },
        readingTextId: "t3",
        examTopicIds: ["pronoun-system", "basic-conjunctions"],
        vocabCategory: "Personas",
        gameType: "match",
        passThreshold: 80,
      },
      {
        id: "a1-l4",
        moduleId: "a1",
        order: 4,
        titleEs: "Conjugación verbal",
        titleEn: "Verb conjugation",
        titleRu: "Спряжение глаголов",
        icon: "Sparkles",
        level: "A2",
        theoryRef: { kind: "grammar", sectionId: "verb-conjugation" },
        readingTextId: "t4",
        memoryStageId: 3,
        examTopicIds: ["verb-conjugation", "verb-tenses"],
        vocabCategory: "Estudio",
        gameType: "conjug",
        passThreshold: 80,
      },
      {
        id: "a1-l5",
        moduleId: "a1",
        order: 5,
        titleEs: "Tiempos verbales",
        titleEn: "Verb tenses",
        titleRu: "Времена глагола",
        icon: "ArrowRight",
        level: "A2",
        theoryRef: { kind: "grammar", sectionId: "verb-tenses" },
        readingTextId: "t5",
        examTopicIds: ["verb-tenses", "verb-conjugation"],
        vocabCategory: "Tiempo",
        gameType: "fill",
        passThreshold: 80,
      },
      {
        id: "a1-l6",
        moduleId: "a1",
        order: 6,
        titleEs: "Modo imperativo",
        titleEn: "Imperative mood",
        titleRu: "Повелительное наклонение",
        icon: "Sparkles",
        level: "A2",
        theoryRef: { kind: "grammar", sectionId: "imperative-mood" },
        readingTextId: "t6",
        examTopicIds: ["imperative-mood", "verb-conjugation"],
        vocabCategory: "Estudio",
        gameType: "order",
        passThreshold: 80,
      },
      {
        id: "a1-l7",
        moduleId: "a1",
        order: 7,
        titleEs: "Adjetivos y forma breve",
        titleEn: "Adjectives and short form",
        titleRu: "Прилагательные и краткая форма",
        icon: "Type",
        level: "A2",
        theoryRef: { kind: "grammar", sectionId: "short-adjectives" },
        readingTextId: "t7",
        examTopicIds: ["short-adjectives", "aspect-formation"],
        vocabCategory: "Lugares",
        gameType: "match",
        passThreshold: 80,
      },
      {
        id: "a1-l8",
        moduleId: "a1",
        order: 8,
        titleEs: "Numerales 1-100",
        titleEn: "Numerals 1-100",
        titleRu: "Числительные 1-100",
        icon: "Trophy",
        level: "A2",
        theoryRef: { kind: "grammar", sectionId: "numerals-system" },
        readingTextId: "t8",
        examTopicIds: ["numerals-system", "numbers-time"],
        vocabCategory: "Tiempo",
        gameType: "spelling",
        passThreshold: 80,
      },
      {
        id: "a1-l9",
        moduleId: "a1",
        order: 9,
        titleEs: "Negación (не, нет, ни)",
        titleEn: "Negation",
        titleRu: "Отрицание",
        icon: "AlertCircle",
        level: "A2",
        theoryRef: { kind: "grammar", sectionId: "negation" },
        readingTextId: "t9",
        examTopicIds: ["negation", "basic-conjunctions"],
        vocabCategory: "Personas",
        gameType: "fill",
        passThreshold: 80,
      },
      {
        id: "a1-l10",
        moduleId: "a1",
        order: 10,
        titleEs: "Conjunciones básicas",
        titleEn: "Basic conjunctions",
        titleRu: "Базовые союзы",
        icon: "BookText",
        level: "A2",
        theoryRef: { kind: "grammar", sectionId: "basic-conjunctions" },
        readingTextId: "t10",
        examTopicIds: ["basic-conjunctions", "compound-conjunctions"],
        vocabCategory: "Estudio",
        gameType: "order",
        passThreshold: 80,
      },
    ],
  },

  // ============== MÓDULO A2 — BÁSICO ==============
  {
    id: "a2",
    titleEs: "Дорога в Россию 2 — Intermedio",
    titleEn: "Road to Russia 2 — Intermediate",
    titleRu: "Дорога в Россию 2 (базовый уровень)",
    descriptionEs: "Los 5 casos restantes (preposicional, acusativo, dativo, genitivo, instrumental), verbos reflexivos y verbos de movimiento básicos. Дорога в Россию 1 final + Дорога в Россию 2 inicio.",
    descriptionEn: "The 5 remaining cases (prepositional, accusative, dative, genitive, instrumental), reflexive verbs and basic motion verbs. Дорога в Россию 1 final + Дорога в Россию 2 start.",
    icon: "GraduationCap",
    accent: "emerald",
    level: "A2",
    book: {
      titleRu: "Дорога в Россию 2",
      titleEs: "Camino a Rusia 2",
      authors: "В.Е. Антонова, М.М. Нахабина, М.В. Сафронова, А.А. Толстых",
      publisher: "Златуст / ЦМО МГУ",
      level: "A2",
      isbn: "9785865473503",
      pages: 343,
      year: 2009,
    },
    lessons: [
      {
        id: "a2-l1",
        moduleId: "a2",
        order: 1,
        titleEs: "Caso Preposicional",
        titleEn: "Prepositional Case",
        titleRu: "Предложный падеж",
        icon: "BookOpen",
        level: "A2",
        theoryRef: { kind: "case", caseId: "prepositional" },
        readingTextId: "t11",
        memoryStageId: 4,
        examTopicIds: ["basic-conjunctions"],
        redKalinkaCase: "prepositional",
        vocabCategory: "Lugares",
        gameType: "vocab",
        gameFilter: { caseId: "prepositional" },
        passThreshold: 80,
      },
      {
        id: "a2-l2",
        moduleId: "a2",
        order: 2,
        titleEs: "Caso Acusativo (inanimado)",
        titleEn: "Accusative Case (inanimate)",
        titleRu: "Винительный падеж",
        icon: "BookOpen",
        level: "A2",
        theoryRef: { kind: "case", caseId: "accusative" },
        readingTextId: "t12",
        memoryStageId: 5,
        examTopicIds: ["basic-conjunctions", "verb-conjugation"],
        redKalinkaCase: "accusative",
        vocabCategory: "Comida",
        gameType: "vocab",
        gameFilter: { caseId: "accusative" },
        passThreshold: 80,
      },
      {
        id: "a2-l3",
        moduleId: "a2",
        order: 3,
        titleEs: "Acusativo animado + movimiento",
        titleEn: "Animate accusative + motion",
        titleRu: "Одушевлённый винительный",
        icon: "ArrowRight",
        level: "A2",
        theoryRef: { kind: "case", caseId: "accusative" },
        readingTextId: "t13",
        memoryStageId: 4,
        examTopicIds: ["verbs-motion"],
        redKalinkaCase: "accusative",
        vocabCategory: "Transporte",
        gameType: "case",
        passThreshold: 80,
      },
      {
        id: "a2-l4",
        moduleId: "a2",
        order: 4,
        titleEs: "Caso Dativo",
        titleEn: "Dative Case",
        titleRu: "Дательный падеж",
        icon: "BookOpen",
        level: "A2",
        theoryRef: { kind: "case", caseId: "dative" },
        readingTextId: "t14",
        memoryStageId: 8,
        examTopicIds: ["basic-conjunctions", "pronoun-system"],
        redKalinkaCase: "dative",
        vocabCategory: "Personas",
        gameType: "vocab",
        gameFilter: { caseId: "dative" },
        passThreshold: 80,
      },
      {
        id: "a2-l5",
        moduleId: "a2",
        order: 5,
        titleEs: "Caso Genitivo (posesión)",
        titleEn: "Genitive Case (possession)",
        titleRu: "Родительный падеж",
        icon: "BookOpen",
        level: "A2",
        theoryRef: { kind: "case", caseId: "genitive" },
        readingTextId: "t15",
        memoryStageId: 2,
        examTopicIds: ["numerals-system", "pronoun-system"],
        redKalinkaCase: "genitive",
        vocabCategory: "Familia",
        gameType: "vocab",
        gameFilter: { caseId: "genitive" },
        passThreshold: 80,
      },
      {
        id: "a2-l6",
        moduleId: "a2",
        order: 6,
        titleEs: "Caso Instrumental",
        titleEn: "Instrumental Case",
        titleRu: "Творительный падеж",
        icon: "BookOpen",
        level: "A2",
        theoryRef: { kind: "case", caseId: "instrumental" },
        readingTextId: "t16",
        memoryStageId: 7,
        examTopicIds: ["pronoun-system", "basic-conjunctions"],
        redKalinkaCase: "instrumental",
        vocabCategory: "Profesiones",
        gameType: "vocab",
        gameFilter: { caseId: "instrumental" },
        passThreshold: 80,
      },
      {
        id: "a2-l7",
        moduleId: "a2",
        order: 7,
        titleEs: "Verbos reflexivos (-ся)",
        titleEn: "Reflexive verbs",
        titleRu: "Возвратные глаголы",
        icon: "Users",
        level: "A2",
        theoryRef: { kind: "grammar", sectionId: "reflexive-verbs" },
        readingTextId: "t17",
        examTopicIds: ["reflexive-verbs", "verb-conjugation"],
        vocabCategory: "Personas",
        gameType: "conjug",
        passThreshold: 80,
      },
      {
        id: "a2-l8",
        moduleId: "a2",
        order: 8,
        titleEs: "Verbos de movimiento básicos",
        titleEn: "Basic motion verbs",
        titleRu: "Базовые глаголы движения",
        icon: "ArrowRight",
        level: "A2",
        theoryRef: { kind: "grammar", sectionId: "verbs-motion" },
        readingTextId: "t18",
        memoryStageId: 4,
        examTopicIds: ["verbs-motion"],
        vocabCategory: "Transporte",
        gameType: "fill",
        passThreshold: 80,
      },
      {
        id: "a2-l9",
        moduleId: "a2",
        order: 9,
        titleEs: "Posesivo «свой»",
        titleEn: "Possessive «свой»",
        titleRu: "Местоимение «свой»",
        icon: "Users",
        level: "A2",
        theoryRef: { kind: "grammar", sectionId: "possessive-svoy" },
        readingTextId: "t19",
        examTopicIds: ["possessive-svoy", "pronoun-system"],
        vocabCategory: "Familia",
        gameType: "case",
        passThreshold: 80,
      },
      {
        id: "a2-l10",
        moduleId: "a2",
        order: 10,
        titleEs: "Tiempo y fechas",
        titleEn: "Time and dates",
        titleRu: "Время и даты",
        icon: "Clock",
        level: "A2",
        theoryRef: { kind: "grammar", sectionId: "numbers-time" },
        readingTextId: "t20",
        memoryStageId: 7,
        examTopicIds: ["numbers-time", "numerals-system"],
        vocabCategory: "Tiempo",
        gameType: "spelling",
        passThreshold: 80,
      },
    ],
  },

  // ============== MÓDULO B1 — INTERMEDIO ==============
  {
    id: "b1",
    titleEs: "Дорога в Россию 3 — Avanzado",
    titleEn: "Road to Russia 3 — Advanced",
    titleRu: "Дорога в Россию 3 (средний уровень)",
    descriptionEs: "Aspectos НСВ/СВ, verbos de movimiento con prefijos, oraciones complejas, participios, gerundios y modo condicional. Дорога в Россию 3.",
    descriptionEn: "Aspects НСВ/СВ, prefixed motion verbs, complex sentences, participles, gerunds and conditional mood. Дорога в Россию 3.",
    icon: "Briefcase",
    accent: "sky",
    level: "B1",
    book: {
      titleRu: "Дорога в Россию 3",
      titleEs: "Camino a Rusia 3",
      authors: "В.Е. Антонова, М.М. Нахабина, М.В. Сафронова, А.А. Толстых",
      publisher: "Златуст / ЦМО МГУ",
      level: "B1",
      pages: 182,
      year: 2012,
    },
    lessons: [
      {
        id: "b1-l1",
        moduleId: "b1",
        order: 1,
        titleEs: "Aspectos НСВ/СВ",
        titleEn: "Aspects НСВ/СВ",
        titleRu: "Виды глагола",
        icon: "Sparkles",
        level: "B1",
        theoryRef: { kind: "aspects" },
        readingTextId: "t21",
        examTopicIds: ["aspect-formation"],
        vocabCategory: "Estudio",
        gameType: "aspect",
        passThreshold: 80,
      },
      {
        id: "b1-l2",
        moduleId: "b1",
        order: 2,
        titleEs: "Formación de pares aspectuales",
        titleEn: "Aspect pair formation",
        titleRu: "Образование видовых пар",
        icon: "Sparkles",
        level: "B1",
        theoryRef: { kind: "grammar", sectionId: "aspect-formation" },
        readingTextId: "t21",
        examTopicIds: ["aspect-formation", "verb-tenses"],
        vocabCategory: "Estudio",
        gameType: "aspect",
        passThreshold: 80,
      },
      {
        id: "b1-l3",
        moduleId: "b1",
        order: 3,
        titleEs: "Verbos de movimiento con prefijos",
        titleEn: "Prefixed motion verbs",
        titleRu: "Префиксальные глаголы движения",
        icon: "ArrowRight",
        level: "B1",
        theoryRef: { kind: "grammar", sectionId: "verbs-motion" },
        readingTextId: "t22",
        memoryStageId: 9,
        examTopicIds: ["verbs-motion", "word-formation"],
        vocabCategory: "Transporte",
        gameType: "fill",
        passThreshold: 80,
      },
      {
        id: "b1-l4",
        moduleId: "b1",
        order: 4,
        titleEs: "Oraciones con «который»",
        titleEn: "Sentences with «который»",
        titleRu: "Предложения с «который»",
        icon: "BookText",
        level: "B1",
        theoryRef: { kind: "grammar", sectionId: "complex-sentences" },
        readingTextId: "t23",
        examTopicIds: ["complex-sentences", "pronoun-system"],
        vocabCategory: "Personas",
        gameType: "order",
        passThreshold: 80,
      },
      {
        id: "b1-l5",
        moduleId: "b1",
        order: 5,
        titleEs: "Condicionales y concesivas",
        titleEn: "Conditional and concessive",
        titleRu: "Условные и уступительные",
        icon: "BookText",
        level: "B1",
        theoryRef: { kind: "grammar", sectionId: "conditional-mood" },
        readingTextId: "t24",
        examTopicIds: ["conditional-mood", "complex-sentences"],
        vocabCategory: "Estudio",
        gameType: "fill",
        passThreshold: 80,
      },
      {
        id: "b1-l6",
        moduleId: "b1",
        order: 6,
        titleEs: "Participios activos",
        titleEn: "Active participles",
        titleRu: "Действительные причастия",
        icon: "Sparkles",
        level: "B1",
        theoryRef: { kind: "grammar", sectionId: "participles" },
        readingTextId: "t25",
        examTopicIds: ["participles"],
        vocabCategory: "Personas",
        gameType: "case",
        passThreshold: 80,
      },
      {
        id: "b1-l7",
        moduleId: "b1",
        order: 7,
        titleEs: "Participios pasivos",
        titleEn: "Passive participles",
        titleRu: "Страдательные причастия",
        icon: "Sparkles",
        level: "B1",
        theoryRef: { kind: "grammar", sectionId: "participles" },
        readingTextId: "t25",
        examTopicIds: ["participles", "reflexive-verbs"],
        vocabCategory: "Lugares",
        gameType: "case",
        passThreshold: 80,
      },
      {
        id: "b1-l8",
        moduleId: "b1",
        order: 8,
        titleEs: "Gerundios (деепричастия)",
        titleEn: "Gerunds",
        titleRu: "Деепричастия",
        icon: "ArrowRight",
        level: "B1",
        theoryRef: { kind: "grammar", sectionId: "gerunds" },
        readingTextId: "t23",
        examTopicIds: ["gerunds", "participles"],
        vocabCategory: "Estudio",
        gameType: "fill",
        passThreshold: 80,
      },
      {
        id: "b1-l9",
        moduleId: "b1",
        order: 9,
        titleEs: "Estilo indirecto",
        titleEn: "Reported speech",
        titleRu: "Косвенная речь",
        icon: "Quote",
        level: "B1",
        theoryRef: { kind: "grammar", sectionId: "reported-speech" },
        readingTextId: "t24",
        examTopicIds: ["reported-speech", "complex-sentences"],
        vocabCategory: "Personas",
        gameType: "order",
        passThreshold: 80,
      },
      {
        id: "b1-l10",
        moduleId: "b1",
        order: 10,
        titleEs: "Repaso y consolidación B1",
        titleEn: "Review and consolidation B1",
        titleRu: "Повторение В1",
        icon: "Trophy",
        level: "B1",
        theoryRef: { kind: "grammar", sectionId: "complex-sentences" },
        readingTextId: "t25",
        memoryStageId: 10,
        examTopicIds: ["complex-sentences", "conditional-mood", "participles", "gerunds"],
        vocabCategory: "Estudio",
        gameType: "question",
        passThreshold: 80,
      },
    ],
  },

  // ============== MÓDULO B2 — INTERMEDIO-ALTO ==============
  {
    id: "b2",
    titleEs: "Ruso avanzado B2 + TRKI-II",
    titleEn: "Advanced Russian B2 + TRKI-II",
    titleRu: "Продвинутый уровень В2",
    descriptionEs: "Formación de palabras, conjunciones compuestas formales, registro culto, ruso de negocios. Дорога в Россию 3 final + preparación TRKI-II.",
    descriptionEn: "Word formation, compound formal conjunctions, formal register, business Russian. Дорога в Россию 3 final + TRKI-II preparation.",
    icon: "Award",
    accent: "violet",
    level: "B2",
    book: {
      titleRu: "Дорога в Россию 3 (final) + TRKI-II",
      titleEs: "Camino a Rusia 3 (final) + TRKI-II",
      authors: "В.Е. Антонова и др. / Минобрнауки РФ",
      publisher: "Златуст / ЦМО МГУ",
      level: "B2",
      year: 2012,
    },
    lessons: [
      {
        id: "b2-l1",
        moduleId: "b2",
        order: 1,
        titleEs: "Formación de palabras",
        titleEn: "Word formation",
        titleRu: "Словообразование",
        icon: "ListTree",
        level: "B2",
        theoryRef: { kind: "grammar", sectionId: "word-formation" },
        readingTextId: "t25",
        memoryStageId: 12,
        examTopicIds: ["word-formation", "verbs-motion"],
        vocabCategory: "Estudio",
        gameType: "spelling",
        passThreshold: 80,
      },
      {
        id: "b2-l2",
        moduleId: "b2",
        order: 2,
        titleEs: "Conjunciones compuestas formales",
        titleEn: "Compound formal conjunctions",
        titleRu: "Составные союзы",
        icon: "BookText",
        level: "B2",
        theoryRef: { kind: "grammar", sectionId: "compound-conjunctions" },
        readingTextId: "t24",
        examTopicIds: ["compound-conjunctions", "complex-sentences"],
        vocabCategory: "Estudio",
        gameType: "fill",
        passThreshold: 80,
      },
      {
        id: "b2-l3",
        moduleId: "b2",
        order: 3,
        titleEs: "Discurso indirecto avanzado",
        titleEn: "Advanced reported speech",
        titleRu: "Косвенная речь (продвинутый)",
        icon: "Quote",
        level: "B2",
        theoryRef: { kind: "grammar", sectionId: "reported-speech" },
        readingTextId: "t23",
        examTopicIds: ["reported-speech", "complex-sentences"],
        vocabCategory: "Personas",
        gameType: "order",
        passThreshold: 80,
      },
      {
        id: "b2-l4",
        moduleId: "b2",
        order: 4,
        titleEs: "Estilo formal y cortesía",
        titleEn: "Formal register and politeness",
        titleRu: "Формальный стиль и вежливость",
        icon: "PenLine",
        level: "B2",
        theoryRef: { kind: "grammar", sectionId: "compound-conjunctions" },
        readingTextId: "t25",
        memoryStageId: 11,
        examTopicIds: ["compound-conjunctions", "conditional-mood"],
        vocabCategory: "Personas",
        gameType: "order",
        passThreshold: 80,
      },
      {
        id: "b2-l5",
        moduleId: "b2",
        order: 5,
        titleEs: "Vocabulario cultural ruso",
        titleEn: "Russian cultural vocabulary",
        titleRu: "Русская культура",
        icon: "Palette",
        level: "B2",
        theoryRef: { kind: "grammar", sectionId: "word-formation" },
        readingTextId: "t22",
        memoryStageId: 12,
        examTopicIds: ["word-formation", "compound-conjunctions"],
        vocabCategory: "Lugares",
        gameType: "match",
        passThreshold: 80,
      },
      {
        id: "b2-l6",
        moduleId: "b2",
        order: 6,
        titleEs: "Tecnología e internet",
        titleEn: "Technology and internet",
        titleRu: "Технологии и интернет",
        icon: "Laptop",
        level: "B2",
        theoryRef: { kind: "memory-stage", stageId: 14 },
        readingTextId: "t21",
        memoryStageId: 14,
        examTopicIds: ["word-formation", "compound-conjunctions"],
        vocabCategory: "Estudio",
        gameType: "spelling",
        passThreshold: 80,
      },
      {
        id: "b2-l7",
        moduleId: "b2",
        order: 7,
        titleEs: "Ruso de negocios (formal)",
        titleEn: "Business Russian (formal)",
        titleRu: "Деловой русский",
        icon: "Briefcase",
        level: "B2",
        theoryRef: { kind: "memory-stage", stageId: 15 },
        readingTextId: "t25",
        memoryStageId: 15,
        examTopicIds: ["compound-conjunctions", "reported-speech", "conditional-mood"],
        vocabCategory: "Profesiones",
        gameType: "order",
        passThreshold: 80,
      },
      {
        id: "b2-l8",
        moduleId: "b2",
        order: 8,
        titleEs: "Repaso participios y gerundios",
        titleEn: "Review: participles and gerunds",
        titleRu: "Повторение: причастия и деепричастия",
        icon: "Sparkles",
        level: "B2",
        theoryRef: { kind: "grammar", sectionId: "participles" },
        readingTextId: "t24",
        examTopicIds: ["participles", "gerunds"],
        vocabCategory: "Estudio",
        gameType: "fill",
        passThreshold: 80,
      },
      {
        id: "b2-l9",
        moduleId: "b2",
        order: 9,
        titleEs: "Repaso casos y conjugación",
        titleEn: "Review: cases and conjugation",
        titleRu: "Повторение: падежи и спряжение",
        icon: "BookOpen",
        level: "B2",
        theoryRef: { kind: "case", caseId: "instrumental" },
        readingTextId: "t22",
        examTopicIds: ["verb-conjugation", "verb-tenses", "pronoun-system"],
        vocabCategory: "Profesiones",
        gameType: "case",
        passThreshold: 80,
      },
      {
        id: "b2-l10",
        moduleId: "b2",
        order: 10,
        titleEs: "Simulacro B2 — preparación final",
        titleEn: "B2 mock — final prep",
        titleRu: "Пробный экзамен В2",
        icon: "Trophy",
        level: "B2",
        theoryRef: { kind: "grammar", sectionId: "complex-sentences" },
        readingTextId: "t25",
        memoryStageId: 15,
        examTopicIds: ["compound-conjunctions", "reported-speech", "conditional-mood", "participles", "gerunds", "word-formation"],
        vocabCategory: "Profesiones",
        gameType: "question",
        passThreshold: 80,
      },
    ],
  },

  // ============== MÓDULO EXAMEN — SIMULACROS TRKI ==============
  {
    id: "exam",
    titleEs: "Simulacros TRKI",
    titleEn: "TRKI mock exams",
    titleRu: "Пробные экзамены ТРКИ",
    descriptionEs: "5 simulacros completos estilo TRKI para llegar al examen real relajado y bien preparado. Cada simulacro es un examen de 20 preguntas con tiempo límite y puntuación oficial.",
    descriptionEn: "5 full TRKI-style mock exams to arrive at the real exam relaxed and well prepared. Each mock is a 20-question exam with time limit and official scoring.",
    icon: "Trophy",
    accent: "rose",
    level: "MIX",
    lessons: [
      {
        id: "exam-l1",
        moduleId: "exam",
        order: 1,
        titleEs: "Simulacro A1",
        titleEn: "A1 mock exam",
        titleRu: "Пробный А1",
        icon: "Award",
        level: "A2",
        theoryRef: { kind: "exam-simulation", level: "A2" },
        examTopicIds: ["verb-conjugation", "verb-tenses", "basic-conjunctions", "pronoun-system", "short-adjectives", "numerals-system"],
        gameType: "spelling",
        passThreshold: 80,
      },
      {
        id: "exam-l2",
        moduleId: "exam",
        order: 2,
        titleEs: "Simulacro A2",
        titleEn: "A2 mock exam",
        titleRu: "Пробный А2",
        icon: "Award",
        level: "A2",
        theoryRef: { kind: "exam-simulation", level: "A2" },
        examTopicIds: ["verb-conjugation", "verb-tenses", "basic-conjunctions", "pronoun-system", "numerals-system", "negation", "reflexive-verbs", "imperative-mood"],
        gameType: "spelling",
        passThreshold: 80,
      },
      {
        id: "exam-l3",
        moduleId: "exam",
        order: 3,
        titleEs: "Simulacro B1",
        titleEn: "B1 mock exam",
        titleRu: "Пробный В1",
        icon: "Award",
        level: "B1",
        theoryRef: { kind: "exam-simulation", level: "B1" },
        examTopicIds: ["aspect-formation", "verbs-motion", "complex-sentences", "conditional-mood", "participles", "gerunds", "reported-speech"],
        gameType: "spelling",
        passThreshold: 80,
      },
      {
        id: "exam-l4",
        moduleId: "exam",
        order: 4,
        titleEs: "Simulacro B2",
        titleEn: "B2 mock exam",
        titleRu: "Пробный В2",
        icon: "Award",
        level: "B2",
        theoryRef: { kind: "exam-simulation", level: "B2" },
        examTopicIds: ["compound-conjunctions", "reported-speech", "conditional-mood", "participles", "gerunds", "word-formation", "complex-sentences"],
        gameType: "spelling",
        passThreshold: 80,
      },
      {
        id: "exam-l5",
        moduleId: "exam",
        order: 5,
        titleEs: "Examen final TRKI",
        titleEn: "Final TRKI exam",
        titleRu: "Финальный экзамен ТРКИ",
        icon: "Trophy",
        level: "B2",
        theoryRef: { kind: "exam-simulation", level: "B2" },
        examTopicIds: ["compound-conjunctions", "reported-speech", "conditional-mood", "participles", "gerunds", "word-formation", "complex-sentences", "aspect-formation", "verbs-motion", "verb-conjugation", "verb-tenses", "pronoun-system", "numerals-system", "basic-conjunctions", "negation", "reflexive-verbs", "imperative-mood", "short-adjectives", "possessive-svoy"],
        gameType: "spelling",
        passThreshold: 80,
      },
    ],
  },
];

// ============================================================
//  HELPERS
// ============================================================

export function allLessonIds(): string[] {
  return CURRICULUM_MODULES.flatMap((m) => m.lessons.map((l) => l.id));
}

export function findLesson(lessonId: string): Lesson | undefined {
  for (const m of CURRICULUM_MODULES) {
    const l = m.lessons.find((x) => x.id === lessonId);
    if (l) return l;
  }
  return undefined;
}

export function findModule(moduleId: ModuleId): Module | undefined {
  return CURRICULUM_MODULES.find((m) => m.id === moduleId);
}

export function totalLessons(): number {
  return CURRICULUM_MODULES.reduce((acc, m) => acc + m.lessons.length, 0);
}

// Get the next lesson in the curriculum sequence (across modules)
export function nextLessonId(lessonId: string): string | null {
  const ids = allLessonIds();
  const idx = ids.indexOf(lessonId);
  if (idx < 0 || idx + 1 >= ids.length) return null;
  return ids[idx + 1];
}
