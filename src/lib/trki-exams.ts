// ============================================================
//  ТРКИ · ЭКЗАМЕНЫ — Сертификационный симулятор
//  Данные экзаменов по уровням (A1 / A2 / B1 / B2) и субтестам.
//  Формат воспроизводит официальный ТРКИ (СПбГУ / «Златоуст»).
//  Вопросы A1 — транскрибированы из открытых экзаменационных
//  материалов СПбГУ (Вариант 1) + оригинальный банк автора.
//
//  Порог сдачи официального ТРКИ: 66% по каждому субтесту.
//  Сертификат выдаётся, если все субтесты ≥ 66% (или 4 ≥ 66% + 1 ≥ 60%).
// ============================================================

import { A1_REAL_V1_POOL } from "@/lib/trki-a1-bank";
import { A1_REAL_V2_POOL } from "@/lib/trki-a1-bank-v2";
import { A1_SPUTNIK_POOL } from "@/lib/trki-a1-bank-sputnik";
import { A1_READING_POOL } from "@/lib/trki-a1-reading-bank";
import { A1_LISTENING_POOL } from "@/lib/trki-a1-listening-bank";
import { A1_WRITING_POOL } from "@/lib/trki-a1-writing-bank";
import { A1_SPEAKING_POOL } from "@/lib/trki-a1-speaking-bank";

export type TrkiLevel = "A1" | "A2" | "B1" | "B2";
export type TrkiSubtestId = "grammar" | "reading" | "listening" | "writing" | "speaking";

// Все вопросы — формат «Выберите правильный вариант» (А/Б/В/Г),
// как в официальной матрице ТРКИ. «___» в context = пропуск.
export interface TrkiQuestion {
  id: string;
  part?: number;            // номер части (1–6) для возможной группировки
  context: string;          // ru — предложение/определение с пропуском ___
  contextEs: string;
  contextEn: string;
  options: string[];        // 3–4 варианта (А/Б/В[/Г])
  answer: string;           // правильный вариант (точное совпадение с одним из options)
  explanation: string;      // es
  explanationEn: string;    // en
  // ---- SUBTEST «Чтение» (comprensión lectora) ----
  // `passage` = текст для чтения (анонс, статья, длинный текст). Для grammar пусто.
  passage?: string;
  passageEs?: string;
  passageEn?: string;
  // `questionText` = сам вопрос к тексту (p. ej. «Эта статья о/об …»). Для Part 1
  // (вопрос-ответ) passage = сам вопрос, questionText не нужен.
  questionText?: string;
  questionTextEs?: string;
  questionTextEn?: string;
  // ---- SUBTEST «Аудирование» (comprensión auditiva) ----
  // `audio: true` marca que `passage` debe REPRODUCIRSE por TTS,
  // no mostrarse como texto durante el test. La transcripción
  // (passage) se muestra solo en revisión / resultados.
  audio?: boolean;
  // ---- SUBTEST «Письмо» / «Говорение» (producción libre) ----
  // `taskType` distingue selección múltiple ("mc", default) de
  // producción. Para "writing": `answer` = respuesta modelo (образец)
  // y `checklist` = criterios de autoevaluación (sin LLM de corrección).
  // Para "speaking": `answer` = frase objetivo que el usuario debe
  // decir; la gradúa VoiceInput (Web Speech API, ru-RU) por similitud.
  taskType?: "mc" | "writing" | "speaking";
  checklist?: { es: string; en: string }[];
}

// ============================================================
//  ТЕМА ГРАММАТИКИ — derivación por palabras clave
//  El banco no etiqueta cada pregunta con su tema, así que lo inferimos
//  del texto de la explicación (es + en) y del contexto. Esto permite
//  mostrar al usuario QUÉ está practicando (durante la pregunta y en el
//  grid de bloques) y luego desglosar resultados por tema.
// ============================================================
export interface TrkiTopic {
  key: string;
  es: string;
  en: string;
  icon: string;          // nombre de icono lucide para el badge
}

// Reglas ordenadas por especificidad: las más concretas primero
// (para que «спросить/попросить» no caiga en «verbos» genérico).
const TOPIC_RULES: { keys: string[]; topic: TrkiTopic }[] = [
  // Casos (declinación) — el tema más frecuente del ТРКИ A1
  {
    keys: ["падеж", "caso ", "casos", "acusativo", "acusat", "dativo", "dativ",
      "genitivo", "genitiv", "preposicional", "preposic", "instrumental", "instrument",
      "nominativo", "nominat", "винительн", "родительн", "дательн", "предложн",
      "творительн", "+ dativ", "+ preposic", "+ acusat", "+ genit", "+ instr"],
    topic: { key: "cases", es: "Падежи · Casos", en: "Cases", icon: "Layers" },
  },
  // Adjetivos / concordancia
  {
    keys: ["прилагательн", "adjetivo", "adject", "concuerda", "concordancia", "согласование"],
    topic: { key: "adjectives", es: "Прилагательные · Adjetivos", en: "Adjectives", icon: "Palette" },
  },
  // Adverbios
  {
    keys: ["наречи", "adverbio", "adverb", "-ски", "нареч"],
    topic: { key: "adverbs", es: "Наречия · Adverbios", en: "Adverbs", icon: "Wind" },
  },
  // Verbos de pregunta/petición (parecidos)
  {
    keys: ["спросить", "попросить", "preguntar", "pedir un", "pedir a", "pregunta directa"],
    topic: { key: "ask-verbs", es: "Спросить / Попросить", en: "Ask / Request verbs", icon: "MessageCircleQuestion" },
  },
  // Учить / учиться
  {
    keys: ["учить", "учиться", "aprender", "estudiar algo", "ser alumno", "memoriz"],
    topic: { key: "learn-verbs", es: "Учить / Учиться", en: "Learn / Study verbs", icon: "GraduationCap" },
  },
  // Aspectos НСВ/СВ
  {
    keys: ["нсв", "св", "аспект", "вид глагол", "perfectivo", "imperfectivo", "aspecto", "aspect"],
    topic: { key: "aspects", es: "НСВ / СВ · Aspectos", en: "Aspects", icon: "Repeat" },
  },
  // Verbos de movimiento
  {
    keys: ["движени", "motion", "ехать", "идти пешком", "verbs of motion"],
    topic: { key: "motion", es: "Глаголы движения", en: "Verbs of motion", icon: "ArrowLeftRight" },
  },
  // Tiempo / expresiones temporales
  {
    keys: ["наречие времени", "когда?", "cuando?", "времен", "tiempo (cuando", "летом", "зимой", "весной", "осенью"],
    topic: { key: "time", es: "Время · Expresiones temporales", en: "Time expressions", icon: "Clock" },
  },
  // Profesiones / personas
  {
    keys: ["професс", "profesi", "писатель", "escritor", "persona (", "лицо"],
    topic: { key: "people", es: "Профессии · Personas", en: "Professions / people", icon: "Users" },
  },
  // Preposiciones
  {
    keys: ["предлог", "preposición", "preposition", "к другу", "на вокзал", "в школ"],
    topic: { key: "prepositions", es: "Предлоги · Preposiciones", en: "Prepositions", icon: "MapPin" },
  },
  // Verbos (genérico)
  {
    keys: ["глагол", "verbo ", "verb ", "infinitivo", "infinitive"],
    topic: { key: "verbs", es: "Глаголы · Verbos", en: "Verbs", icon: "Type" },
  },
  // Sustantivos (genérico)
  {
    keys: ["существительн", "sustantivo", "noun "],
    topic: { key: "nouns", es: "Существительные · Sustantivos", en: "Nouns", icon: "BookOpen" },
  },
];

const FALLBACK_TOPIC: TrkiTopic = {
  key: "vocab",
  es: "Лексика · Vocabulario",
  en: "Vocabulary",
  icon: "Sparkles",
};

// Temas del субтест «Чтение»: derivados por parte (las preguntas de lectura
// llevan `passage`). Cada parte del Чтение entrena una destreza distinta.
const READING_TOPIC_BY_PART: Record<number, TrkiTopic> = {
  1: { key: "reading-dialogue", es: "Диалог · Respuesta lógica", en: "Logical answer / dialogue", icon: "MessageCircle" },
  2: { key: "reading-notices", es: "Объявления · Anuncios", en: "Notices / ads", icon: "Megaphone" },
  3: { key: "reading-main-idea", es: "Главная мысль · Idea principal", en: "Main idea / topic", icon: "Lightbulb" },
  4: { key: "reading-detail", es: "Текст · Comprensión literal", en: "Text comprehension", icon: "FileText" },
  5: { key: "reading-detail", es: "Текст · Comprensión literal", en: "Text comprehension", icon: "FileText" },
};

// Temas del субтест «Аудирование»: derivados por parte. Cada parte
// del Аудирование entrena una destreza auditiva distinta. Se usa
// cuando la pregunta lleva `audio: true`.
const LISTENING_TOPIC_BY_PART: Record<number, TrkiTopic> = {
  1: { key: "listening-dialogue", es: "Диалог · Comprensión oral", en: "Listening: dialogue", icon: "Headphones" },
  2: { key: "listening-notices", es: "Объявления · Anuncios orales", en: "Listening: notices", icon: "Megaphone" },
  3: { key: "listening-text", es: "Монолог · Texto oral", en: "Listening: short text", icon: "Volume2" },
};

// ============================================================
//  SUB-MÓDULOS del Чтение — el субтест se divide en 3 tipos de
//  tarea con destrezas distintas, para no mezclar formatos.
//    dialogues (Часть 1) — pregunta → respuesta lógica
//    ads       (Часть 2) — anuncio → interpretación correcta
//    texts     (Части 3-5) — artículo/texto → comprensión
// ============================================================
export type ReadingModule = "dialogues" | "ads" | "texts";

export interface ReadingModuleInfo {
  id: ReadingModule;
  titleRu: string;
  titleEs: string;
  titleEn: string;
  skillEs: string;
  skillEn: string;
  icon: string; // nombre de icono lucide (resuelto en TOPIC_ICONS)
  parts: number[]; // partes oficiales que agrupa
}

export const READING_MODULES: ReadingModuleInfo[] = [
  {
    id: "dialogues",
    titleRu: "Диалоги",
    titleEs: "Diálogos",
    titleEn: "Dialogues",
    skillEs: "Seguir el flujo conversacional y elegir la respuesta lógica.",
    skillEn: "Follow the conversational flow and pick the logical reply.",
    icon: "MessageCircle",
    parts: [1],
  },
  {
    id: "ads",
    titleRu: "Объявления",
    titleEs: "Anuncios",
    titleEn: "Notices",
    skillEs: "Lectura rápida de anuncios y deducción de la información correcta.",
    skillEn: "Fast reading of notices and deducing the correct information.",
    icon: "Megaphone",
    parts: [2],
  },
  {
    id: "texts",
    titleRu: "Тексты",
    titleEs: "Textos",
    titleEn: "Texts",
    skillEs: "Comprensión literal, idea principal y detalles de artículos y textos largos.",
    skillEn: "Literal comprehension, main idea and details of articles and long texts.",
    icon: "FileText",
    parts: [3, 4, 5],
  },
];

// Devuelve el módulo de lectura al que pertenece una pregunta (por su parte).
export function readingModuleOfPart(part?: number): ReadingModule {
  if (part === 1) return "dialogues";
  if (part === 2) return "ads";
  return "texts";
}

// Preguntas del субтест Чтение pertenecientes a un módulo concreto.
export function readingModuleQuestions(subtest: TrkiSubtest, module: ReadingModule): TrkiQuestion[] {
  const pool: TrkiQuestion[] = subtest.pool ?? flattenSubtest(subtest).map((f) => ({ ...f }));
  return pool.filter((q) => readingModuleOfPart(q.part) === module);
}

// ============================================================
//  AGRUPACIÓN POR TEXTO — para el split-view del módulo «Тексты».
//  Las preguntas que comparten el mismo `passage` forman una unidad
//  de lectura (un texto + sus N preguntas). Se ordenan por parte y
//  por id para una progresión estable (Часть 3 → 4 → 5).
// ============================================================
export interface TextUnit<T extends TrkiQuestion = TrkiQuestion> {
  passage: string;
  questions: T[];
  part: number;
}

export function groupTextUnits<T extends TrkiQuestion>(questions: T[]): TextUnit<T>[] {
  const sorted = [...questions].sort((a, b) => {
    const pa = a.part ?? 99;
    const pb = b.part ?? 99;
    if (pa !== pb) return pa - pb;
    return (a.id ?? "").localeCompare(b.id ?? "", undefined, { numeric: true });
  });
  const map = new Map<string, TextUnit<T>>();
  const order: string[] = [];
  for (const q of sorted) {
    const key = q.passage ?? q.id ?? "";
    if (!map.has(key)) {
      map.set(key, { passage: q.passage ?? "", questions: [] as T[], part: q.part ?? 0 });
      order.push(key);
    }
    map.get(key)!.questions.push(q);
  }
  return order.map((k) => map.get(k)!);
}



// Devuelve el tema de una pregunta. Para Чтение (con passage) se usa la parte;
// para Грамматика se escanea la explicación y el contexto por palabras clave.
export function deriveTopic(q: TrkiQuestion): TrkiTopic {
  if (q.audio && q.part && LISTENING_TOPIC_BY_PART[q.part]) {
    return LISTENING_TOPIC_BY_PART[q.part];
  }
  if (q.passage && q.part && READING_TOPIC_BY_PART[q.part]) {
    return READING_TOPIC_BY_PART[q.part];
  }
  const haystack = `${q.explanation} ${q.explanationEn} ${q.context} ${q.contextEs} ${q.contextEn}`.toLowerCase();
  for (const rule of TOPIC_RULES) {
    if (rule.keys.some((k) => haystack.includes(k.toLowerCase()))) return rule.topic;
  }
  return FALLBACK_TOPIC;
}

// Tema dominante(s) de un bloque: devuelve hasta 2 temas más frecuentes.
export function deriveBlockTopics(questions: TrkiQuestion[], max = 2): TrkiTopic[] {
  const counts: Record<string, { topic: TrkiTopic; n: number }> = {};
  for (const q of questions) {
    const t = deriveTopic(q);
    if (!counts[t.key]) counts[t.key] = { topic: t, n: 0 };
    counts[t.key].n += 1;
  }
  return Object.values(counts)
    .sort((a, b) => b.n - a.n)
    .slice(0, max)
    .map((c) => c.topic);
}

export interface TrkiSubtestPart {
  instruction: string;      // ru — инструкция к части
  instructionEs: string;
  instructionEn: string;
  questions: TrkiQuestion[];
}

export interface TrkiSubtest {
  id: TrkiSubtestId;
  title: string;            // ru «Лексика. Грамматика»
  titleEs: string;
  titleEn: string;
  descEs: string;
  descEn: string;
  timeLimitMin: number;     // официальный лимит времени (для режима «Симулакро»)
  passingPct: number;       // 66
  parts: TrkiSubtestPart[];
  // ===== БАНК ВОПРОСОВ (pool-based) =====
  // Полный банк вопросов уровня. «Симулакро» берёт случайную выборку
  // simulacroCount из pool (каждый раз другую), «Тренировка» проходит весь pool.
  pool?: TrkiQuestion[];
  simulacroCount?: number;  // сколько вопросов брать в «Симулакро» (45 для A1)
}

export interface TrkiVariant {
  variant: number;          // 1, 2, ...
  labelEs: string;
  labelEn: string;
  subtests: TrkiSubtest[];  // доступные субтесты варианта
}

export interface TrkiLevelInfo {
  level: TrkiLevel;
  cefrCode: string;         // «ТЭУ/А1», «ТБУ/А2», ...
  titleEs: string;
  titleEn: string;
  descEs: string;
  descEn: string;
  available: boolean;       // false = «скоро»
  variants: TrkiVariant[];
}

// ============================================================
//  A1 — Лексика. Грамматика (Вариант 1)
//  6 частей · 42 задания · ~30 минут
//  Грамматический минимум ТРКИ ТЭУ/А1: падежи (ном./ген./акуз./дат./твор./предл.),
//  род и согласование, спряжение глаголов (1 и 2 спр.), числительные, constructions.
// ============================================================

const A1_GRAMMAR_SUBTEST: TrkiSubtest = {
  id: "grammar",
  title: "Лексика. Грамматика",
  titleEs: "Léxico. Gramática",
  titleEn: "Vocabulary. Grammar",
  descEs:
    "Субтест oficial del ТРКИ ТЭУ/A1 (СПбГУ). 6 частей, 40 минут. Formato oficial: А/Б/В/Г. Banco de 211 preguntas: СПб А1 Вариант 1 (70) + Вариант 2 (70) + Спутник v1.0 A1 (29) + 42 originales. Симулакро muestrea 45 aleatorias, sin repetir respecto al intento anterior; Тренировка recorre las 211.",
  descEn:
    "Official TRKI TEU/A1 subtest (SPbSU). 6 parts, 40 minutes. Official format: А/Б/В/Г. Bank of 211 questions: SPb A1 Variant 1 (70) + Variant 2 (70) + Sputnik v1.0 A1 (29) + 42 original. Simulacro samples 45 random, with no repeat vs the previous attempt; Training runs all 211.",
  timeLimitMin: 40,
  passingPct: 66,
  parts: [
    // ---------- ЧАСТЬ 1: Спряжение глаголов в настоящем времени ----------
    {
      instruction: "Прочитайте предложения. Выберите правильную форму глагола.",
      instructionEs: "Lee las frases. Elige la forma verbal correcta.",
      instructionEn: "Read the sentences. Choose the correct verb form.",
      questions: [
        {
          id: "a1-g-001",
          context: "Мой брат ___ в Санкт-Петербурге.",
          contextEs: "Mi hermano ___ en San Petersburgo.",
          contextEn: "My brother ___ in Saint Petersburg.",
          options: ["живёт", "живёшь", "живим", "живём"],
          answer: "живёт",
          explanation:
            "Con «мой брат» (3ª persona del singular) se usa живёт. Жить es 2ª conjugación: живу, живёшь, живёт, живём, живёте, живут (con alternancia в→вл en la raíz). «живим» no existe; la 1ª persona del plural es живём.",
          explanationEn:
            "With «мой брат» (3rd person singular) use живёт. Жить is 2nd conjugation: живу, живёшь, живёт, живём, живёте, живут. «живим» does not exist; 1st plural is живём.",
        },
        {
          id: "a1-g-002",
          context: "Я ___ русский язык каждый день.",
          contextEs: "Yo ___ ruso todos los días.",
          contextEn: "I ___ Russian every day.",
          options: ["учу", "учишь", "учит", "учат"],
          answer: "учу",
          explanation:
            "Con «я» (1ª singular) → учу. Учить, 2ª conjugación: учу, учишь, учит, учим, учите, учат. Los distractores son las otras personas.",
          explanationEn:
            "With «я» (1st singular) → учу. Учить, 2nd conjugation: учу, учишь, учит, учим, учите, учат. The distractors are the other persons.",
        },
        {
          id: "a1-g-003",
          context: "Мы ___ в университет на метро.",
          contextEs: "Nosotros ___ a la universidad en metro.",
          contextEn: "We ___ to the university by metro.",
          options: ["едем", "едешь", "едет", "еду"],
          answer: "едем",
          explanation:
            "Con «мы» (1ª plural) → едем. Ехать es 1ª conjugación defectiva (solo formas con е-): еду, едешь, едет, едем, едете, едут.",
          explanationEn:
            "With «мы» (1st plural) → едем. Ехать is a 1st conjugation defective verb (only е- forms): еду, едешь, едет, едем, едете, едут.",
        },
        {
          id: "a1-g-004",
          context: "Ты ___ по-русски хорошо?",
          contextEs: "¿Tú ___ ruso bien?",
          contextEn: "Do you ___ Russian well?",
          options: ["говоришь", "говорите", "говорит", "говорю"],
          answer: "говоришь",
          explanation:
            "Con «ты» (2ª singular) → говоришь. Говорить, 2ª conjugación (-ишь). «говорите» sería para «вы» (formal/plural).",
          explanationEn:
            "With «ты» (2nd singular) → говоришь. Говорить, 2nd conjugation (-ишь). «говорите» would be for «вы» (formal/plural).",
        },
        {
          id: "a1-g-005",
          context: "Моя сестра ___ в школе.",
          contextEs: "Mi hermana ___ en una escuela.",
          contextEn: "My sister ___ in a school.",
          options: ["работает", "работаю", "работаете", "работают"],
          answer: "работает",
          explanation:
            "Con «моя сестра» (3ª singular) → работает. Работать, 1ª conjugación (-ает). Los distractores: работаю (yo), работаете (vosotros), работают (ellos).",
          explanationEn:
            "With «моя сестра» (3rd singular) → работает. Работать, 1st conjugation (-ает). Distractors: работаю (I), работаете (you pl.), работают (they).",
        },
        {
          id: "a1-g-006",
          context: "Студенты ___ новый текст.",
          contextEs: "Los estudiantes ___ un texto nuevo.",
          contextEn: "The students ___ a new text.",
          options: ["читают", "читаю", "читаешь", "читает"],
          answer: "читают",
          explanation:
            "Con «студенты» (3ª plural) → читают. Читать, 1ª conjugación: -у/-ют. La 3ª plural termina en -ют.",
          explanationEn:
            "With «студенты» (3rd plural) → читают. Читать, 1st conjugation: -у/-ют. The 3rd plural ends in -ют.",
        },
        {
          id: "a1-g-007",
          context: "Я ___ чай каждое утро.",
          contextEs: "Yo ___ té cada mañana.",
          contextEn: "I ___ tea every morning.",
          options: ["пью", "пьёшь", "пьёт", "пьют"],
          answer: "пью",
          explanation:
            "Con «я» → пью. Пить (1ª conjugación con raíz irregular): пью, пьёшь, пьёт, пьём, пьёте, пьют. Alternancia й tras la consonante.",
          explanationEn:
            "With «я» → пью. Пить (1st conjugation, irregular root): пью, пьёшь, пьёт, пьём, пьёте, пьют. й alternation after the consonant.",
        },
        {
          id: "a1-g-008",
          context: "Мама ___ вкусный обед.",
          contextEs: "Mamá ___ una comida sabrosa.",
          contextEn: "Mom ___ a tasty lunch.",
          options: ["готовит", "готовлю", "готовишь", "готовят"],
          answer: "готовит",
          explanation:
            "Con «мама» (3ª singular) → готовит. Готовить, 2ª conjugación (-ит). Los distractores: готовлю (yo), готовишь (tú), готовят (ellos).",
          explanationEn:
            "With «мама» (3rd singular) → готовит. Готовить, 2nd conjugation (-ит). Distractors: готовлю (I), готовишь (you), готовят (they).",
        },
      ],
    },
    // ---------- ЧАСТЬ 2: Падежи существительных ----------
    {
      instruction: "Прочитайте предложения. Выберите нужную форму существительного.",
      instructionEs: "Lee las frases. Elige la forma correcta del sustantivo.",
      instructionEn: "Read the sentences. Choose the correct noun form.",
      questions: [
        {
          id: "a1-g-009",
          context: "У ___ есть собака.",
          contextEs: "Yo ___ un perro. (literal: En ___ hay un perro.)",
          contextEn: "I ___ a dog. (literal: At ___ there is a dog.)",
          options: ["меня", "мне", "я", "мной"],
          answer: "меня",
          explanation:
            "Después de «у» se usa el genitivo: у меня (у + genitivo). «У меня есть» = tengo. Мне = dativo, мной = instrumental.",
          explanationEn:
            "After «у» use the genitive: у меня (у + genitive). «У меня есть» = I have. Мне = dative, мной = instrumental.",
        },
        {
          id: "a1-g-010",
          context: "Я живу в ___ .",
          contextEs: "Vivo en ___ .",
          contextEn: "I live in ___ .",
          options: ["Москве", "Москва", "Москву", "Москвой"],
          answer: "Москве",
          explanation:
            "«жить в + preposicional» indica lugar (¿dónde?): в Москве (en Moscú). Москву = acusativo (¿a dónde?, dirección), Москвой = instrumental.",
          explanationEn:
            "«жить в + prepositional» indicates location (where?): в Москве (in Moscow). Москву = accusative (where to?, direction), Москвой = instrumental.",
        },
        {
          id: "a1-g-011",
          context: "Я люблю ___ .",
          contextEs: "Yo quiero a ___ .",
          contextEn: "I love ___ .",
          options: ["маму", "мама", "маме", "мамой"],
          answer: "маму",
          explanation:
            "Después de «любить» se usa el acusativo. «мама» es animado (persona), por eso el acusativo ≠ nominativo: маму. Маме = dativo, мамой = instrumental.",
          explanationEn:
            "After «любить» use the accusative. «мама» is animate (person), so accusative ≠ nominative: маму. Маме = dative, мамой = instrumental.",
        },
        {
          id: "a1-g-012",
          context: "Я звоню ___ каждый день.",
          contextEs: "Yo llamo a ___ cada día.",
          contextEn: "I call ___ every day.",
          options: ["маме", "мама", "маму", "мамой"],
          answer: "маме",
          explanation:
            "El verbo «звонить» rige dativo: звонить кому? — маме (a mamá). El dativo marca el destinatario de la llamada.",
          explanationEn:
            "The verb «звонить» governs the dative: звонить кому? — маме (to mom). The dative marks the recipient of the call.",
        },
        {
          id: "a1-g-013",
          context: "У меня нет ___ .",
          contextEs: "No tengo ___ . (Yo no tengo hermano.)",
          contextEn: "I don't have ___ . (I have no brother.)",
          options: ["брата", "брат", "брату", "братом"],
          answer: "брата",
          explanation:
            "La negación «нет» rige genitivo: нет кого? — брата (no hay / no tengo hermano). Es la negación de «у меня есть брат».",
          explanationEn:
            "The negation «нет» governs the genitive: нет кого? — брата (there is no / I have no brother). It is the negation of «у меня есть брат».",
        },
        {
          id: "a1-g-014",
          context: "Я иду в школу с ___ .",
          contextEs: "Voy a la escuela con ___ .",
          contextEn: "I go to school with ___ .",
          options: ["другом", "друг", "друга", "другу"],
          answer: "другом",
          explanation:
            "«с + instrumental» = compañía: с другом (con un amigo). Otros casos: друга (gen), другу (dat) no sirven tras «с».",
          explanationEn:
            "«с + instrumental» = company: с другом (with a friend). Other cases: друга (gen), другу (dat) don't work after «с».",
        },
        {
          id: "a1-g-015",
          context: "Книга лежит на ___ .",
          contextEs: "El libro está sobre ___ .",
          contextEn: "The book is lying on ___ .",
          options: ["столе", "стол", "столу", "столом"],
          answer: "столе",
          explanation:
            "«на + preposicional» = lugar (¿dónde?): на столе (sobre la mesa). На + acusativo sería dirección (на стол = onto the table).",
          explanationEn:
            "«на + prepositional» = location (where?): на столе (on the table). На + accusative would be direction (на стол = onto the table).",
        },
        {
          id: "a1-g-016",
          context: "Я иду в ___ .",
          contextEs: "Voy a ___ . (dirección)",
          contextEn: "I am going to ___ . (direction)",
          options: ["школу", "школа", "школе", "школой"],
          answer: "школу",
          explanation:
            "«идти в + acusativo» = dirección (¿a dónde?): в школу (a la escuela). «в + preposicional» sería ubicación: в школе (en la escuela).",
          explanationEn:
            "«идти в + accusative» = direction (where to?): в школу (to school). «в + prepositional» would be location: в школе (in the school).",
        },
      ],
    },
    // ---------- ЧАСТЬ 3: Род и согласование ----------
    {
      instruction: "Выберите правильное слово (род и согласование).",
      instructionEs: "Elige la palabra correcta (género y concordancia).",
      instructionEn: "Choose the correct word (gender and agreement).",
      questions: [
        {
          id: "a1-g-017",
          context: "Это ___ книга.",
          contextEs: "Esta es ___ libro. (libro = fem. en ruso)",
          contextEn: "This is ___ book. (book = fem. in Russian)",
          options: ["моя", "мой", "моё", "мои"],
          answer: "моя",
          explanation:
            "«книга» es femenino → моя (mi). Мой = masculino, моё = neutro, мои = plural. El posesivo concuerda en género con el sustantivo.",
          explanationEn:
            "«книга» is feminine → моя (my). Мой = masculine, моё = neuter, мои = plural. The possessive agrees in gender with the noun.",
        },
        {
          id: "a1-g-018",
          context: "___ студент учится здесь.",
          contextEs: "___ estudiante estudia aquí.",
          contextEn: "___ student studies here.",
          options: ["Этот", "Эта", "Это", "Эти"],
          answer: "Этот",
          explanation:
            "«студент» es masculino → Этот (este). Эта = fem, Это = neuter, Эти = plural. El demostrativo concuerda en género.",
          explanationEn:
            "«студент» is masculine → Этот (this). Эта = fem, Это = neuter, Эти = plural. The demonstrative agrees in gender.",
        },
        {
          id: "a1-g-019",
          context: "Это ___ окно.",
          contextEs: "Esta es ___ ventana.",
          contextEn: "This is ___ window.",
          options: ["моё", "мой", "моя", "мои"],
          answer: "моё",
          explanation:
            "«окно» es neutro → моё. Las palabras en -о son neutras. El posesivo concuerda: моё окно.",
          explanationEn:
            "«окно» is neuter → моё. Words in -о are neuter. The possessive agrees: моё окно.",
        },
        {
          id: "a1-g-020",
          context: "Какой ___ день сегодня!",
          contextEs: "¡Qué ___ día hoy!",
          contextEn: "What a ___ day today!",
          options: ["красивый", "красивая", "красивое", "красивые"],
          answer: "красивый",
          explanation:
            "«день» es masculino → красивый. Los adjetivos concuerdan en género, número y caso con el sustantivo. Красивая = fem, красивое = neuter.",
          explanationEn:
            "«день» is masculine → красивый. Adjectives agree in gender, number and case with the noun. Красивая = fem, красивое = neuter.",
        },
        {
          id: "a1-g-021",
          context: "Я знаю ___ девушку.",
          contextEs: "Conozco a ___ chica.",
          contextEn: "I know ___ girl.",
          options: ["хорошую", "хороший", "хорошее", "хорошие"],
          answer: "хорошую",
          explanation:
            "«девушку» es acusativo femenino animado → хорошую. El adjetivo concuerda en caso: acusativo fem. = -ую. Хороший sería nominativo masculino.",
          explanationEn:
            "«девушку» is accusative feminine animate → хорошую. The adjective agrees in case: acc. fem. = -ую. Хороший would be nominative masculine.",
        },
        {
          id: "a1-g-022",
          context: "___ билет лежит на столе.",
          contextEs: "___ billete está sobre la mesa.",
          contextEn: "___ ticket is lying on the table.",
          options: ["Мой", "Моя", "Моё", "Мои"],
          answer: "Мой",
          explanation:
            "«билет» es masculino → Мой. Concordanza del posesivo con un sustantivo masculino inanimado en nominativo.",
          explanationEn:
            "«билет» is masculine → Мой. Possessive agreement with a masculine inanimate noun in the nominative.",
        },
        {
          id: "a1-g-023",
          context: "Это ___ университет.",
          contextEs: "Este es ___ universidad.",
          contextEn: "This is ___ university.",
          options: ["новый", "новая", "новое", "новые"],
          answer: "новый",
          explanation:
            "«университет» es masculino → новый. Concordanza del adjetivo en nominativo masculino (-ый/-ий).",
          explanationEn:
            "«университет» is masculine → новый. Adjective agreement in masculine nominative (-ый/-ий).",
        },
      ],
    },
    // ---------- ЧАСТЬ 4: Числительные и время ----------
    {
      instruction: "Выберите правильную форму числительного.",
      instructionEs: "Elige la forma correcta del numeral.",
      instructionEn: "Choose the correct numeral form.",
      questions: [
        {
          id: "a1-g-024",
          context: "Сегодня ___ октября.",
          contextEs: "Hoy es ___ de octubre.",
          contextEn: "Today is October ___.",
          options: ["пятое", "пятый", "пятая", "пятых"],
          answer: "пятое",
          explanation:
            "Las fechas se expresan con el ordinal en neutro, nominativo: пятое октября (el 5 de octubre). Пятый = masc, пятая = fem.",
          explanationEn:
            "Dates use the neuter nominative ordinal: пятое октября (October 5th). Пятый = masc, пятая = fem.",
        },
        {
          id: "a1-g-025",
          context: "Мне двадцать один ___ .",
          contextEs: "Tengo veintiún ___ . (años)",
          contextEn: "I am twenty-one ___ old.",
          options: ["год", "года", "лет", "годы"],
          answer: "год",
          explanation:
            "Edad: «Мне + numeral + год/года/лет». Con números terminados en 1 (excepto 11): nominativo singular → год. 2-4 → года. 5+ → лет.",
          explanationEn:
            "Age: «Мне + numeral + год/года/лет». With numbers ending in 1 (except 11): nominative singular → год. 2-4 → года. 5+ → лет.",
        },
        {
          id: "a1-g-026",
          context: "Сейчас три ___ .",
          contextEs: "Ahora son las tres ___ .",
          contextEn: "It is three ___ now.",
          options: ["часа", "час", "часов", "часу"],
          answer: "часа",
          explanation:
            "Después de 2, 3, 4 → genitivo singular: три часа (3 horas). Después de 5+ → genitivo plural: пять часов.",
          explanationEn:
            "After 2, 3, 4 → genitive singular: три часа (3 hours). After 5+ → genitive plural: пять часов.",
        },
        {
          id: "a1-g-027",
          context: "В классе пятнадцать ___ .",
          contextEs: "En la clase hay quince ___ . (estudiantes)",
          contextEn: "There are fifteen ___ in the classroom. (students)",
          options: ["студентов", "студент", "студента", "студенту"],
          answer: "студентов",
          explanation:
            "Después de 5-20 → genitivo plural: пятнадцать студентов (15 estudiantes). El numeral va en nominativo; el sustantivo, en gen. plural.",
          explanationEn:
            "After 5-20 → genitive plural: пятнадцать студентов (15 students). The numeral is nominative; the noun is gen. plural.",
        },
        {
          id: "a1-g-028",
          context: "Сейчас ровно восемь ___ .",
          contextEs: "Ahora son exactamente las ocho ___ .",
          contextEn: "It is exactly eight ___ now.",
          options: ["часов", "час", "часа", "часу"],
          answer: "часов",
          explanation:
            "Después de 5+ → genitivo plural: восемь часов (8 horas). Frente a «три часа» (2-4 → gen. sg), aquí 8 → gen. plural.",
          explanationEn:
            "After 5+ → genitive plural: восемь часов (8 hours). Unlike «три часа» (2-4 → gen. sg), here 8 → gen. plural.",
        },
        {
          id: "a1-g-029",
          context: "Эта книга стоит ___ рублей.",
          contextEs: "Este libro cuesta ___ rublos.",
          contextEn: "This book costs ___ rubles.",
          options: ["сто", "ста", "стом", "стами"],
          answer: "сто",
          explanation:
            "«сто» (100) es indeclinable: сто рублей (cien rublos). После de 5+ el sustantivo va en gen. plural, pero «сто» no cambia de forma.",
          explanationEn:
            "«сто» (100) is indeclinable: сто рублей (one hundred rubles). After 5+ the noun is gen. plural, but «сто» doesn't change form.",
        },
        {
          id: "a1-g-030",
          context: "Я учу русский один ___ .",
          contextEs: "Estudio ruso un ___ . (mes)",
          contextEn: "I have been studying Russian for one ___ . (month)",
          options: ["месяц", "месяца", "месяцем", "месяцу"],
          answer: "месяц",
          explanation:
            "Con «один» + sustantivo inanimado masculino: acusativo = nominativo → один месяц (un mes). La duración usa el acusativo.",
          explanationEn:
            "With «один» + inanimate masculine noun: accusative = nominative → один месяц (one month). Duration uses the accusative.",
        },
      ],
    },
    // ---------- ЧАСТЬ 5: Лексика ----------
    {
      instruction: "Прочитайте. Выберите нужное слово.",
      instructionEs: "Lee y elige la palabra adecuada.",
      instructionEn: "Read and choose the right word.",
      questions: [
        {
          id: "a1-g-031",
          context: "Человек, который учится в университете, — это ___ .",
          contextEs: "Una persona que estudia en la universidad es ___ .",
          contextEn: "A person who studies at the university is ___ .",
          options: ["студент", "ученик", "учитель", "врач"],
          answer: "студент",
          explanation:
            "Estudiante universitario = студент. Ученик = alumno de escuela, учитель = profesor, врач = médico. Confusión típica: estudiante de escuela ≠ universitario.",
          explanationEn:
            "University student = студент. Ученик = school pupil, учитель = teacher, врач = doctor. Typical confusion: school pupil ≠ university student.",
        },
        {
          id: "a1-g-032",
          context: "Место, где продают лекарства, — это ___ .",
          contextEs: "El lugar donde venden medicinas es ___ .",
          contextEn: "The place where they sell medicine is ___ .",
          options: ["аптека", "магазин", "больница", "банк"],
          answer: "аптека",
          explanation:
            "«аптека» = farmacia (donde venden medicamentos). Магазин = tienda (general), больница = hospital, банк = banco.",
          explanationEn:
            "«аптека» = pharmacy (where medicine is sold). Магазин = shop (general), больница = hospital, банк = bank.",
        },
        {
          id: "a1-g-033",
          context: "То, что мы едим утром, — это ___ .",
          contextEs: "Lo que comemos por la mañana es ___ .",
          contextEn: "What we eat in the morning is ___ .",
          options: ["завтрак", "обед", "ужин", "полдник"],
          answer: "завтрак",
          explanation:
            "Comida de la mañana = завтрак (desayuno). Обед = comida del mediodía, ужин = cena, полдник = merienda.",
          explanationEn:
            "Morning meal = завтрак (breakfast). Обед = lunch, ужин = dinner, полдник = afternoon snack.",
        },
        {
          id: "a1-g-034",
          context: "Если человек хочет спать, он идёт ___ .",
          contextEs: "Si una persona tiene sueño, va ___ .",
          contextEn: "If a person is sleepy, they go ___ .",
          options: ["спать", "есть", "работать", "гулять"],
          answer: "спать",
          explanation:
            "«хотеть спать» → «идти спать» (ir a dormir). Expresión fija: спать (verbo) sin preposición. Los demás no responden a «quiero dormir».",
          explanationEn:
            "«хотеть спать» → «идти спать» (go to sleep). Fixed expression: спать (verb) without preposition. The others don't answer «I'm sleepy».",
        },
        {
          id: "a1-g-035",
          context: "Сегодня хорошая ___ .",
          contextEs: "Hoy hace buen ___ . (tiempo/clima)",
          contextEn: "Today the ___ is good. (weather)",
          options: ["погода", "время", "день", "человек"],
          answer: "погода",
          explanation:
            "«хорошая погода» = buen tiempo/clima. Погода es femenino, concuerda con хорошая. Время/день/человек no encajan semántica ni gramaticalmente.",
          explanationEn:
            "«хорошая погода» = good weather. Погода is feminine, agrees with хорошая. Время/день/человек don't fit semantically or grammatically.",
        },
        {
          id: "a1-g-036",
          context: "Документ для поездки в другую страну — это ___ .",
          contextEs: "El documento para viajar a otro país es ___ .",
          contextEn: "The document for traveling to another country is ___ .",
          options: ["паспорт", "билет", "деньги", "виза"],
          answer: "паспорт",
          explanation:
            "«паспорт» = documento de identidad para viajar. Билет = billete (para un transporte/concierto), деньги = dinero, виза = visa (documento aparte, pegado en el pasaporte).",
          explanationEn:
            "«паспорт» = identity document for travel. Билет = ticket (for transport/concert), деньги = money, виза = visa (separate document, stamped in the passport).",
        },
      ],
    },
    // ---------- ЧАСТЬ 6: Конструкции и местоимения ----------
    {
      instruction: "Выберите правильный вариант (конструкции и местоимения).",
      instructionEs: "Elige la opción correcta (construcciones y pronombres).",
      instructionEn: "Choose the correct option (constructions and pronouns).",
      questions: [
        {
          id: "a1-g-037",
          context: "___ меня есть собака.",
          contextEs: "Yo ___ un perro. (¿qué preposición?)",
          contextEn: "I ___ a dog. (which preposition?)",
          options: ["У", "В", "На", "С"],
          answer: "У",
          explanation:
            "«У меня есть» = tengo. Construcción: У + genitivo + есть. В/На/С no sirven aquí. Es la forma estándar rusa de expresar posesión.",
          explanationEn:
            "«У меня есть» = I have. Construction: У + genitive + есть. В/На/С don't work here. It is the standard Russian way to express possession.",
        },
        {
          id: "a1-g-038",
          context: "___ зовут Анна.",
          contextEs: "Me ___ Ana. (¿qué pronombre?)",
          contextEn: "My ___ is Anna. (which pronoun?)",
          options: ["Меня", "Я", "Мне", "Мной"],
          answer: "Меня",
          explanation:
            "«Меня зовут Анна» = me llamo Ana. Construcción: (Меня/Его/Её) зовут + nombre. «Меня» es acusativo, sujeto lógico de «зовут».",
          explanationEn:
            "«Меня зовут Анна» = my name is Anna. Construction: (Меня/Его/Её) зовут + name. «Меня» is accusative, the logical subject of «зовут».",
        },
        {
          id: "a1-g-039",
          context: "— ___ тебя зовут? — Меня зовут Иван.",
          contextEs: "— ¿___ te llamas? — Me llamo Iván.",
          contextEn: "— ___ is your name? — My name is Ivan.",
          options: ["Как", "Что", "Кто", "Где"],
          answer: "Как",
          explanation:
            "«Как тебя зовут?» = ¿cómo te llamas? Palabra interrogativa Как. «Что» = qué, «Кто» = quién, «Где» = dónde — no preguntan el nombre.",
          explanationEn:
            "«Как тебя зовут?» = what is your name? Question word Как. «Что» = what, «Кто» = who, «Где» = where — they don't ask the name.",
        },
        {
          id: "a1-g-040",
          context: "Я говорю по-русски, а ___ по-английски.",
          contextEs: "Yo hablo ruso, y ___ habla inglés.",
          contextEn: "I speak Russian, and ___ speaks English.",
          options: ["он", "его", "ему", "им"],
          answer: "он",
          explanation:
            "Sujeto de la segunda cláusula: «а он (говорит) по-английски» (y él habla inglés). Он = nominativo, sujeto. Его/ему/им son casos oblicuos.",
          explanationEn:
            "Subject of the second clause: «а он (говорит) по-английски» (and he speaks English). Он = nominative, subject. Его/ему/им are oblique cases.",
        },
        {
          id: "a1-g-041",
          context: "— ___ там? — Там магазин.",
          contextEs: "— ¿___ hay ahí? — Allí hay una tienda.",
          contextEn: "— ___ is there? — There is a shop.",
          options: ["Что", "Кто", "Как", "Когда"],
          answer: "Что",
          explanation:
            "«Что там?» = ¿qué hay ahí? La respuesta «там магазин» indica una cosa (no persona). Para persona sería «Кто там?».",
          explanationEn:
            "«Что там?» = what is there? The answer «там магазин» indicates a thing (not a person). For a person it would be «Кто там?».",
        },
        {
          id: "a1-g-042",
          context: "— ___ это стоит? — Сто рублей.",
          contextEs: "— ¿___ cuesta esto? — Cien rublos.",
          contextEn: "— ___ does this cost? — One hundred rubles.",
          options: ["Сколько", "Что", "Как", "Где"],
          answer: "Сколько",
          explanation:
            "«Сколько это стоит?» = ¿cuánto cuesta? La respuesta da un precio. Сколько pregunta cantidad/precio. Что/Как/Где no piden precio.",
          explanationEn:
            "«Сколько это стоит?» = how much does it cost? The answer gives a price. Сколько asks quantity/price. Что/Как/Где don't ask for price.",
        },
      ],
    },
  ],
};

// ============================================================
//  БАНК ВОПРОСОВ A1 «Лексика. Грамматика»
//  Объединяет 42 оригинальных вопроса (из parts выше) + 70 реальных
//  Вопросы: СПбГУ А1 Вариант 1 (70) + Вариант 2 (70) + Спутник v1.0
//  A1 — УРОК 2,7,8,9 (29) + оригинальный банк автора (42) = 211 вопросов.
//  «Симулакро» берёт случайную выборку 45 из этого пула, SIN repetir
//  respecto al intento anterior (cada «Повторить» da otras preguntas);
//  «Тренировка» проходит весь пул (211).
// ============================================================
export const A1_GRAMMAR_POOL: TrkiQuestion[] = [
  ...A1_REAL_V1_POOL,
  ...A1_REAL_V2_POOL,
  ...A1_SPUTNIK_POOL,
  ...A1_GRAMMAR_SUBTEST.parts.flatMap((p) => p.questions),
];
A1_GRAMMAR_SUBTEST.pool = A1_GRAMMAR_POOL;
A1_GRAMMAR_SUBTEST.simulacroCount = 45;

// ============================================================
//  СУБТЕСТ «ЧТЕНИЕ» (Comprensión lectora) — ТРКИ ТЭУ/А1
//  5 частей · 30 заданий · 30 минут · formato А/Б/В (3 opciones).
//  Variante 1 oficial (СПбГУ). Banco: trki-a1-reading-bank.ts.
// ============================================================
const A1_READING_SUBTEST: TrkiSubtest = {
  id: "reading",
  title: "Чтение",
  titleEs: "Comprensión lectora",
  titleEn: "Reading",
  descEs:
    "Субтест oficial del ТРКИ ТЭУ/A1 (СПбГУ). 5 частей, 30 минут. Formato oficial: А/Б/В. Banco: Variante 1 oficial (30 preguntas). Часть 1: pregunta→respuesta lógica; Часть 2: anuncio→interpretación; Часть 3: artículo→tema; Часть 4-5: texto largo→comprensión. Симулакро: 30 preguntas en 30 min; Тренировка recorre las 30 en 2 bloques (1-20, 21-30).",
  descEn:
    "Official TRKI TEU/A1 subtest (SPbSU). 5 parts, 30 minutes. Official format: А/Б/В. Bank: official Variant 1 (30 questions). Part 1: question→logical answer; Part 2: notice→interpretation; Part 3: article→topic; Part 4-5: long text→comprehension. Simulacro: 30 questions in 30 min; Training runs all 30 in 2 blocks (1-20, 21-30).",
  timeLimitMin: 30,
  passingPct: 66,
  parts: [
    {
      instruction: "Прочитайте вопросы. Найдите логический ответ (А, Б, В).",
      instructionEs: "Lee las preguntas. Encuentra la respuesta lógica (А, Б, В).",
      instructionEn: "Read the questions. Find the logical answer (А, Б, В).",
      questions: A1_READING_POOL.filter((q) => q.part === 1),
    },
    {
      instruction: "Прочитайте объявление и выполните задание после него.",
      instructionEs: "Lee el anuncio y realiza la tarea que viene después.",
      instructionEn: "Read the notice and do the task after it.",
      questions: A1_READING_POOL.filter((q) => q.part === 2),
    },
    {
      instruction: "Прочитайте фрагменты статей и выполните задания.",
      instructionEs: "Lee los fragmentos de artículos y realiza las tareas.",
      instructionEn: "Read the article fragments and do the tasks.",
      questions: A1_READING_POOL.filter((q) => q.part === 3),
    },
    {
      instruction: "Прочитайте текст и выполните задания.",
      instructionEs: "Lee el texto y realiza las tareas.",
      instructionEn: "Read the text and do the tasks.",
      questions: A1_READING_POOL.filter((q) => q.part === 4),
    },
    {
      instruction: "Прочитайте текст и выполните задания.",
      instructionEs: "Lee el texto y realiza las tareas.",
      instructionEn: "Read the text and do the tasks.",
      questions: A1_READING_POOL.filter((q) => q.part === 5),
    },
  ],
  pool: A1_READING_POOL,
  simulacroCount: 30,
};

// ============================================================
//  СУБТЕСТ «АУДИРОВАНИЕ» (Comprensión auditiva) — ТРКИ ТЭУ/А1
//  3 части · 30 заданий · 30 минут · formato А/Б/В (3 opciones).
//  Banco: trki-a1-listening-bank.ts (30 preguntas originales A1).
//  Часть 1: диálogos; Часть 2: anuncios; Часть 3: textos cortos.
//  El pasaje se REPRODUCE por TTS (no se muestra durante el test).
//  Симулакро: 30 preguntas en 30 min; Тренировка recorre las 30.
// ============================================================
const A1_LISTENING_SUBTEST: TrkiSubtest = {
  id: "listening",
  title: "Аудирование",
  titleEs: "Comprensión auditiva",
  titleEn: "Listening",
  descEs:
    "Субтест oficial del ТРКИ ТЭУ/A1 (СПбГУ). 3 части, 30 минут. Formato oficial: А/Б/В. Banco: 30 preguntas originales A1. Часть 1: diálogos; Часть 2: anuncios; Часть 3: textos cortos. El pasaje se reproduce por TTS (no se muestra durante el test). Симулакро: 30 preguntas en 30 min; Тренировка recorre las 30 en 2 bloques.",
  descEn:
    "Official TRKI TEU/A1 subtest (SPbSU). 3 parts, 30 minutes. Official format: А/Б/В. Bank: 30 original A1 questions. Part 1: dialogues; Part 2: notices; Part 3: short texts. The passage is played via TTS (not shown during the test). Simulacro: 30 questions in 30 min; Training runs all 30 in 2 blocks.",
  timeLimitMin: 30,
  passingPct: 66,
  parts: [
    {
      instruction: "Послушайте диалог и ответьте на вопрос (А, Б, В).",
      instructionEs: "Escucha el diálogo y responde la pregunta (А, Б, В).",
      instructionEn: "Listen to the dialogue and answer the question (А, Б, В).",
      questions: A1_LISTENING_POOL.filter((q) => q.part === 1),
    },
    {
      instruction: "Послушайте объявление и выполните задание.",
      instructionEs: "Escucha el anuncio y realiza la tarea.",
      instructionEn: "Listen to the notice and do the task.",
      questions: A1_LISTENING_POOL.filter((q) => q.part === 2),
    },
    {
      instruction: "Послушайте текст и выполните задания.",
      instructionEs: "Escucha el texto y realiza las tareas.",
      instructionEn: "Listen to the text and do the tasks.",
      questions: A1_LISTENING_POOL.filter((q) => q.part === 3),
    },
  ],
  pool: A1_LISTENING_POOL,
  simulacroCount: 30,
};

// ============================================================
//  СУБТЕСТ «ПИСЬМО» (Expresión escrita) — ТРКИ ТЭУ/А1
//  2 части · 10 заданий · 30 минут · producción libre (no А/Б/В).
//  Banco: trki-a1-writing-bank.ts (10 tareas originales A1).
//  Часть 1: анкета (datos personales); Часть 2: текст corto.
//  Sin LLM de corrección: el usuario escribe, revela la respuesta
//  modelo (образец) y se autoevalúa con el checklist.
// ============================================================
const A1_WRITING_SUBTEST: TrkiSubtest = {
  id: "writing",
  title: "Письмо",
  titleEs: "Expresión escrita",
  titleEn: "Writing",
  descEs:
    "Субтест oficial del ТРКИ ТЭУ/A1 (СПбГУ). 2 части, 30 минут. Producción libre (no А/Б/В). Часть 1: анкета (datos personales); Часть 2: текст corto (5–7 frases). El usuario escribe su respuesta, revela la respuesta modelo (образец) y se autoevalúa con el checklist de criterios. Симулакро: 6 tareas en 30 min; Тренировка recorre las 10.",
  descEn:
    "Official TRKI TEU/A1 subtest (SPbSU). 2 parts, 30 minutes. Free production (not А/Б/В). Part 1: form (personal data); Part 2: short text (5–7 sentences). The user writes their answer, reveals the model answer (образец) and self-assesses with the criteria checklist. Simulacro: 6 tasks in 30 min; Training runs all 10.",
  timeLimitMin: 30,
  passingPct: 66,
  parts: [
    {
      instruction: "Заполните анкету. Напишите ответы на вопросы.",
      instructionEs: "Rellena el formulario. Escribe las respuestas.",
      instructionEn: "Fill in the form. Write your answers.",
      questions: A1_WRITING_POOL.filter((q) => q.part === 1),
    },
    {
      instruction: "Напишите небольшой текст (5–7 предложений) на заданную тему.",
      instructionEs: "Escribe un texto corto (5–7 frases) sobre el tema propuesto.",
      instructionEn: "Write a short text (5–7 sentences) on the given topic.",
      questions: A1_WRITING_POOL.filter((q) => q.part === 2),
    },
  ],
  pool: A1_WRITING_POOL,
  simulacroCount: 6,
};

// ============================================================
//  СУБТЕСТ «ГОВОРЕНИЕ» (Expresión oral) — ТРКИ ТЭУ/А1
//  2 части · 12 заданий · 15 минут · producción oral.
//  Banco: trki-a1-speaking-bank.ts (12 tareas originales A1).
//  Часть 1: чтение вслух; Часть 2: ответьте на вопрос.
//  `answer` = frase objetivo; la gradúa VoiceInput (Web Speech
//  API, ru-RU) comparando la transcripción con la frase objetivo.
// ============================================================
const A1_SPEAKING_SUBTEST: TrkiSubtest = {
  id: "speaking",
  title: "Говорение",
  titleEs: "Expresión oral",
  titleEn: "Speaking",
  descEs:
    "Субтест oficial del ТРКИ ТЭУ/A1 (СПбГУ). 2 части, 15 минут. Producción oral. Часть 1: чтение вслух (leer en voz alta); Часть 2: ответьте (responder). El usuario dice la frase objetivo en voz alta; VoiceInput (Web Speech API, ru-RU) transcribe y compara con el modelo → auto-evaluación. Симулакро: 8 tareas en 15 min; Тренировка recorre las 12.",
  descEn:
    "Official TRKI TEU/A1 subtest (SPbSU). 2 parts, 15 minutes. Oral production. Part 1: read aloud; Part 2: answer. The user says the target phrase aloud; VoiceInput (Web Speech API, ru-RU) transcribes and compares with the model → auto-grading. Simulacro: 8 tasks in 15 min; Training runs all 12.",
  timeLimitMin: 15,
  passingPct: 66,
  parts: [
    {
      instruction: "Прочитайте вслух следующие фразы.",
      instructionEs: "Lee en voz alta las siguientes frases.",
      instructionEn: "Read the following phrases aloud.",
      questions: A1_SPEAKING_POOL.filter((q) => q.part === 1),
    },
    {
      instruction: "Ответьте на вопросы устно.",
      instructionEs: "Responde a las preguntas en voz alta.",
      instructionEn: "Answer the questions aloud.",
      questions: A1_SPEAKING_POOL.filter((q) => q.part === 2),
    },
  ],
  pool: A1_SPEAKING_POOL,
  simulacroCount: 8,
};


// Случайная выборка n вопросов из пула (без повторов), порядок перемешан.
export function samplePool(pool: TrkiQuestion[], n: number): TrkiQuestion[] {
  const copy = [...pool];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, Math.min(n, copy.length));
}

// Выборка n вопросов, избегая id из excludeIds — чтобы «Повторить» не давал
// те же вопросы, что в предыдущей попытке. Si quedan menos disponibles que n,
// se completa con el resto (caso muy raro con 211 preguntas).
export function samplePoolAvoiding(
  pool: TrkiQuestion[],
  n: number,
  excludeIds: string[] = [],
): TrkiQuestion[] {
  const ex = new Set(excludeIds);
  const avail = pool.filter((q) => !ex.has(q.id));
  const pickFrom = avail.length >= n ? avail : pool;
  return samplePool(pickFrom, n);
}

// Полный пул перемешанный (для «Тренировки» — все вопросы, порядок случайный).
export function shuffledPool(pool: TrkiQuestion[]): TrkiQuestion[] {
  return samplePool(pool, pool.length);
}

// ============================================================
//  БЛОКИ ТРЕНИРОВКИ (20 вопросов в каждом)
//  Тренировка se entrega en bloques de 20 preguntas: cada bloque es
//  corto (se completa en una sentada) → no necesita autoguardado de
//  posición. La pertenencia al bloque es ESTABLE (slice determinista
//  del pool en su orden natural) para que el bloque N siempre contenga
//  las mismas preguntas; el ORDEN dentro del bloque y el de opciones
//  sí se barajan en cada intento (variedad sin perder referencia).
// ============================================================
export const TRAINING_BLOCK_SIZE = 20;

// Número total de bloques para un pool dado (último bloque puede ser < 20).
export function getBlockCount(pool: TrkiQuestion[]): number {
  return Math.max(1, Math.ceil(pool.length / TRAINING_BLOCK_SIZE));
}

// Devuelve el slice ESTABLE del pool correspondiente al bloque blockIdx.
// No baraja: la pertenencia es fija. (El barajado de orden/opciones lo hace
// buildSessionForBlock en el runner.)
export function chunkPool(pool: TrkiQuestion[], blockIdx: number): TrkiQuestion[] {
  const start = blockIdx * TRAINING_BLOCK_SIZE;
  return pool.slice(start, start + TRAINING_BLOCK_SIZE);
}

// Construye una sesión de entrenamiento para un bloque concreto:
// pertenencia estable + orden y opciones barajados (variedad por intento).
export function buildSessionForBlock(
  pool: TrkiQuestion[],
  blockIdx: number,
  shuffle: <T>(arr: T[]) => T[] = samplePool as <T>(arr: T[]) => T[],
): TrkiQuestion[] {
  const chunk = chunkPool(pool, blockIdx);
  return shuffle(chunk);
}

// Rango legible de preguntas de un bloque (1-based, inclusivo).
export function blockRangeLabel(pool: TrkiQuestion[], blockIdx: number): { from: number; to: number } {
  const from = blockIdx * TRAINING_BLOCK_SIZE + 1;
  const to = Math.min(from + TRAINING_BLOCK_SIZE - 1, pool.length);
  return { from, to };
}

// ============================================================
//  РЕЕСТР УРОВНЕЙ ТРКИ
//  Сейчас доступен только A1 (Вариант 1, субтест «Лексика. Грамматика»).
//  A2 / B1 / B2 — «скоро»: добавляются аналогично.
// ============================================================

export const TRKI_LEVELS: TrkiLevelInfo[] = [
  {
    level: "A1",
    cefrCode: "ТЭУ/А1",
    titleEs: "A1 · ТЭУ — Elemental",
    titleEn: "A1 · TEU — Elementary",
    descEs:
      "Nivel elemental del ТРКИ. Certificado ТЭУ/А1 (válido 5 años). 5 субтестов: Лексика.Грамматика, Чтение, Аудирование, Письмо, Говорение. Disponibles: los 5 субтестов (Вариант 1). Письмо se autoevalúa contra el modelo; Говорение se auto-gradúa con Web Speech API.",
    descEn:
      "Elementary TRKI level. TEU/A1 certificate (valid 5 years). 5 subtests: Vocabulary.Grammar, Reading, Listening, Writing, Speaking. Available: all 5 subtests (Variant 1). Writing is self-assessed against the model; Speaking is auto-graded with the Web Speech API.",
    available: true,
    variants: [
      {
        variant: 1,
        labelEs: "Вариант 1",
        labelEn: "Variant 1",
        subtests: [A1_GRAMMAR_SUBTEST, A1_READING_SUBTEST, A1_LISTENING_SUBTEST, A1_WRITING_SUBTEST, A1_SPEAKING_SUBTEST],
      },
    ],
  },
  {
    level: "A2",
    cefrCode: "ТБУ/А2",
    titleEs: "A2 · ТБУ — Básico",
    titleEn: "A2 · TBU — Basic",
    descEs: "Nivel básico del ТРКИ. Próximamente.",
    descEn: "Basic TRKI level. Coming soon.",
    available: false,
    variants: [],
  },
  {
    level: "B1",
    cefrCode: "ТРКИ-I/B1",
    titleEs: "B1 · ТРКИ-I — Certificación I",
    titleEn: "B1 · TRKI-I — Certification I",
    descEs: "Primer nivel de certificación ТРКИ. Próximamente.",
    descEn: "First TRKI certification level. Coming soon.",
    available: false,
    variants: [],
  },
  {
    level: "B2",
    cefrCode: "ТРКИ-II/B2",
    titleEs: "B2 · ТРКИ-II — Certificación II",
    titleEn: "B2 · TRKI-II — Certification II",
    descEs: "Segundo nivel de certificación ТРКИ. Próximamente.",
    descEn: "Second TRKI certification level. Coming soon.",
    available: false,
    variants: [],
  },
];

// ============================================================
//  ХЕЛПЕРЫ
// ============================================================

export function getTrkiLevel(level: TrkiLevel): TrkiLevelInfo | undefined {
  return TRKI_LEVELS.find((l) => l.level === level);
}

export function getTrkiVariant(
  level: TrkiLevel,
  variant: number
): TrkiVariant | undefined {
  const lvl = getTrkiLevel(level);
  return lvl?.variants.find((v) => v.variant === variant);
}

// Список субтестов, доступных для уровня/варианта.
export function availableSubtests(level: TrkiLevel, variant: number): TrkiSubtest[] {
  return getTrkiVariant(level, variant)?.subtests ?? [];
}

// Общее число заданий в субтесте.
export function subtestQuestionCount(subtest: TrkiSubtest): number {
  return subtest.parts.reduce((n, p) => n + p.questions.length, 0);
}

// Плоский список вопросов субтеста (с маркером начала части).
export interface FlatQuestion extends TrkiQuestion {
  partIdx: number;
  globalIdx: number; // 0-based позиция в субтесте
  partInstructionEs: string;
  partInstructionEn: string;
}

export function flattenSubtest(subtest: TrkiSubtest): FlatQuestion[] {
  const out: FlatQuestion[] = [];
  let gi = 0;
  subtest.parts.forEach((p, pi) => {
    p.questions.forEach((q) => {
      out.push({
        ...q,
        partIdx: pi,
        globalIdx: gi,
        partInstructionEs: p.instructionEs,
        partInstructionEn: p.instructionEn,
      });
      gi += 1;
    });
  });
  return out;
}
