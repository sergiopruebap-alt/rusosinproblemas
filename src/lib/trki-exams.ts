// ============================================================
//  ТРКИ · ЭКЗАМЕНЫ — Сертификационный симулятор
//  Данные экзаменов по уровням (A1 / A2 / B1 / B2) и субтестам.
//  Формат воспроизводит официальный ТРКИ (СПбГУ / «Златоуст»).
//  Вопросы A1 — транскрибированы из открытых экзаменационных
//  материалов СПбГУ (Варианты 1 и 2) + оригинальный банк автора.
//
//  Порог сдачи официального ТРКИ: 66% по каждому субтесту.
//  Сертификат выдаётся, если все субтесты ≥ 66% (или 4 ≥ 66% + 1 ≥ 60%).
// ============================================================

import { A1_REAL_V1_POOL } from "@/lib/trki-a1-bank";
import { A1_REAL_V2_POOL } from "@/lib/trki-a1-bank-v2";
import { A1_SPUTNIK_POOL } from "@/lib/trki-a1-bank-sputnik";
import { A1_READING_POOL } from "@/lib/trki-a1-reading-bank";
import { A1_READING_V2_POOL } from "@/lib/trki-a1-reading-bank-v2";
import { A1_LISTENING_POOL } from "@/lib/trki-a1-listening-bank";
import { A1_LISTENING_V2_POOL } from "@/lib/trki-a1-listening-bank-v2";
import { A1_WRITING_POOL } from "@/lib/trki-a1-writing-bank";
import { A1_SPEAKING_POOL } from "@/lib/trki-a1-speaking-bank";
import { A1_SPEAKING_V2_POOL } from "@/lib/trki-a1-speaking-bank-v2";
import { A1_READING_PRACTICE_EXTRA_POOL } from "@/lib/trki-a1-reading-practice-extra";
import { A1_LISTENING_PRACTICE_EXTRA_POOL } from "@/lib/trki-a1-listening-practice-extra";
import { A1_WRITING_PRACTICE_EXTRA_POOL } from "@/lib/trki-a1-writing-practice-extra";
import { A1_SPEAKING_PRACTICE_EXTRA_POOL } from "@/lib/trki-a1-speaking-practice-extra";
import { A2_OFFICIAL_V2 } from "@/lib/trki-a2-official-v2";
import { A2_GRAMMAR_PRACTICE_POOL } from "@/lib/trki-a2-grammar-practice";
import { A2_READING_PRACTICE_EXTRA_POOL } from "@/lib/trki-a2-reading-practice-extra";
import { A2_LISTENING_PRACTICE_EXTRA_POOL } from "@/lib/trki-a2-listening-practice-extra";
import { A2_WRITING_PRACTICE_EXTRA_POOL } from "@/lib/trki-a2-writing-practice-extra";
import { A2_SPEAKING_PRACTICE_EXTRA_POOL } from "@/lib/trki-a2-speaking-practice-extra";
import { B1_OFFICIAL_V2 } from "@/lib/trki-b1-official-v2";
import { B1_GRAMMAR_PRACTICE_POOL } from "@/lib/trki-b1-grammar-practice";
import { B1_READING_PRACTICE_EXTRA_POOL } from "@/lib/trki-b1-reading-practice-extra";
import { B1_LISTENING_PRACTICE_EXTRA_POOL } from "@/lib/trki-b1-listening-practice-extra";
import { B1_WRITING_PRACTICE_EXTRA_POOL } from "@/lib/trki-b1-writing-practice-extra";
import { B1_SPEAKING_PRACTICE_EXTRA_POOL } from "@/lib/trki-b1-speaking-practice-extra";
import { B2_OFFICIAL_V2 } from "@/lib/trki-b2-official-v2";
import { B2_GRAMMAR_PRACTICE_POOL } from "@/lib/trki-b2-grammar-practice";
import { B2_READING_PRACTICE_EXTRA_POOL } from "@/lib/trki-b2-reading-practice-extra";
import { B2_LISTENING_PRACTICE_EXTRA_POOL } from "@/lib/trki-b2-listening-practice-extra";
import { B2_WRITING_PRACTICE_EXTRA_POOL } from "@/lib/trki-b2-writing-practice-extra";
import { B2_SPEAKING_PRACTICE_EXTRA_POOL } from "@/lib/trki-b2-speaking-practice-extra";

const byPart = (a: TrkiQuestion, b: TrkiQuestion) => (a.part ?? 0) - (b.part ?? 0);

// Procedencia obligatoria: el simulacro oficial solo lee `officialPool`.
// La práctica inspirada en el PDF queda marcada y nunca entra en el examen.
interface TagOpts {
  prefix: string;
  kind: "official" | "practice";
  variant?: 1 | 2;
  answerKeySource: "expert" | "pdf-matrix";
  sourcePage?: number;
}
function tagPool(pool: TrkiQuestion[], opts: TagOpts): TrkiQuestion[] {
  return pool.map((q, idx) => ({
    ...q,
    id: `a1-${opts.prefix}-${String(idx + 1).padStart(3, "0")}`,
    originalId: q.id,
    sourceKind: opts.kind,
    variant: opts.variant,
    answerKeySource: opts.answerKeySource,
    sourcePage: opts.sourcePage,
  }));
}

// Variante 2 — única fuente del simulacro oficial A1 (Fase 1).
const A1_OFFICIAL_V2: Record<string, TrkiQuestion[]> = {
  grammar: tagPool(A1_REAL_V2_POOL, { prefix: "of-v2-g", kind: "official", variant: 2, answerKeySource: "expert" }),
  reading: tagPool(A1_READING_V2_POOL, { prefix: "of-v2-rd", kind: "official", variant: 2, answerKeySource: "expert" }),
  listening: tagPool(A1_LISTENING_V2_POOL, { prefix: "of-v2-l", kind: "official", variant: 2, answerKeySource: "expert" }),
  writing: tagPool(A1_WRITING_POOL.filter((q) => q.id === "a1-w-011"), { prefix: "of-v2-w", kind: "official", variant: 2, answerKeySource: "expert", sourcePage: 70 }),
  speaking: tagPool(A1_SPEAKING_V2_POOL, { prefix: "of-v2-s", kind: "official", variant: 2, answerKeySource: "expert", sourcePage: 74 }),
};

// Banco de práctica (V1, Спутник, originales y 150 ítems extra por subtest).
// Los cuatro pools `*_PRACTICE_EXTRA` son práctica inspirada en los PDF:
// llevan `sourceKind: "practice"` y NUNCA alimentan `officialPool`.
const A1_PRACTICE: Record<string, TrkiQuestion[]> = {
  grammar: [
    ...tagPool(A1_REAL_V1_POOL, { prefix: "of-v1-g", kind: "official", variant: 1, answerKeySource: "expert" }),
    ...tagPool(A1_SPUTNIK_POOL, { prefix: "pr-sp", kind: "practice", answerKeySource: "expert" }),
  ],
  reading: [
    ...tagPool(A1_READING_POOL, { prefix: "of-v1-rd", kind: "official", variant: 1, answerKeySource: "expert" }),
    ...tagPool(A1_READING_PRACTICE_EXTRA_POOL, { prefix: "pr-x-rd", kind: "practice", answerKeySource: "expert" }),
  ],
  listening: [
    ...tagPool(A1_LISTENING_POOL, { prefix: "pr-l", kind: "practice", answerKeySource: "expert" }),
    ...tagPool(A1_LISTENING_PRACTICE_EXTRA_POOL, { prefix: "pr-x-l", kind: "practice", answerKeySource: "expert" }),
  ],
  writing: [
    ...tagPool(A1_WRITING_POOL.filter((q) => q.id !== "a1-w-011"), { prefix: "pr-w", kind: "practice", answerKeySource: "expert" }),
    ...tagPool(A1_WRITING_PRACTICE_EXTRA_POOL, { prefix: "pr-x-w", kind: "practice", answerKeySource: "expert" }),
  ],
  speaking: [
    ...tagPool(A1_SPEAKING_POOL, { prefix: "pr-s", kind: "practice", answerKeySource: "expert" }),
    ...tagPool(A1_SPEAKING_PRACTICE_EXTRA_POOL, { prefix: "pr-x-s", kind: "practice", answerKeySource: "expert" }),
  ],
};

const A1_READING_ALL_POOL: TrkiQuestion[] = [...A1_OFFICIAL_V2.reading, ...A1_PRACTICE.reading].sort(byPart);
const A1_LISTENING_ALL_POOL: TrkiQuestion[] = [...A1_OFFICIAL_V2.listening, ...A1_PRACTICE.listening].sort(byPart);
const A1_WRITING_ALL_POOL: TrkiQuestion[] = [...A1_OFFICIAL_V2.writing, ...A1_PRACTICE.writing].sort(byPart);
const A1_SPEAKING_ALL_POOL: TrkiQuestion[] = [...A1_OFFICIAL_V2.speaking, ...A1_PRACTICE.speaking].sort(byPart);

// ============================================================
//  A2 · ТБУ/А2 — Variante 2 del PDF СПбГУ/Златоуст (2020).
//  Mismo contrato que A1: `officialPool` es la ÚNICA fuente del
//  симулакро; la práctica inspirada en el PDF queda marcada y
//  nunca entra en el examen oficial.
// ============================================================
interface A2TagOpts {
  prefix: string;
  kind: "official" | "practice";
  variant?: 1 | 2;
  answerKeySource: "expert" | "pdf-matrix";
  sourcePage?: number;
}
function tagA2(pool: TrkiQuestion[], opts: A2TagOpts): TrkiQuestion[] {
  return pool.map((q, idx) => ({
    ...q,
    id: `a2-${opts.prefix}-${String(idx + 1).padStart(3, "0")}`,
    originalId: q.id,
    sourceKind: opts.kind,
    variant: opts.variant,
    answerKeySource: opts.answerKeySource,
    sourcePage: opts.sourcePage,
  }));
}

const A2_OFFICIAL_BY_ID = (prefix: string) =>
  A2_OFFICIAL_V2.filter((q) => q.id.startsWith(`a2-of-v2-${prefix}-`));

const A2_OFFICIAL_V2_POOLS: Record<string, TrkiQuestion[]> = {
  grammar: tagA2(A2_OFFICIAL_BY_ID("g"), { prefix: "of-v2-g", kind: "official", variant: 2, answerKeySource: "expert", sourcePage: 61 }),
  reading: tagA2(A2_OFFICIAL_BY_ID("rd"), { prefix: "of-v2-rd", kind: "official", variant: 2, answerKeySource: "expert", sourcePage: 49 }),
  listening: tagA2(A2_OFFICIAL_BY_ID("l"), { prefix: "of-v2-l", kind: "official", variant: 2, answerKeySource: "expert", sourcePage: 73 }),
  writing: tagA2(A2_OFFICIAL_BY_ID("w"), { prefix: "of-v2-w", kind: "official", variant: 2, answerKeySource: "expert", sourcePage: 81 }),
  speaking: tagA2(A2_OFFICIAL_BY_ID("s"), { prefix: "of-v2-s", kind: "official", variant: 2, answerKeySource: "expert", sourcePage: 85 }),
};

// Práctica A2: la Variante 2 NO se reutiliza aquí. Los 150 ítems
// extra por subtest son «práctica inspirada en el PDF, NO oficial».
const A2_PRACTICE: Record<string, TrkiQuestion[]> = {
  grammar: tagA2(A2_GRAMMAR_PRACTICE_POOL, { prefix: "pr-g", kind: "practice", answerKeySource: "expert" }),
  reading: tagA2(A2_READING_PRACTICE_EXTRA_POOL, { prefix: "pr-x-rd", kind: "practice", answerKeySource: "expert" }),
  listening: tagA2(A2_LISTENING_PRACTICE_EXTRA_POOL, { prefix: "pr-x-l", kind: "practice", answerKeySource: "expert" }),
  writing: tagA2(A2_WRITING_PRACTICE_EXTRA_POOL, { prefix: "pr-x-w", kind: "practice", answerKeySource: "expert" }),
  speaking: tagA2(A2_SPEAKING_PRACTICE_EXTRA_POOL, { prefix: "pr-x-s", kind: "practice", answerKeySource: "expert" }),
};

const A2_GRAMMAR_ALL_POOL: TrkiQuestion[] = [...A2_OFFICIAL_V2_POOLS.grammar, ...A2_PRACTICE.grammar].sort(byPart);
const A2_READING_ALL_POOL: TrkiQuestion[] = [...A2_OFFICIAL_V2_POOLS.reading, ...A2_PRACTICE.reading].sort(byPart);
const A2_LISTENING_ALL_POOL: TrkiQuestion[] = [...A2_OFFICIAL_V2_POOLS.listening, ...A2_PRACTICE.listening].sort(byPart);
const A2_WRITING_ALL_POOL: TrkiQuestion[] = [...A2_OFFICIAL_V2_POOLS.writing, ...A2_PRACTICE.writing].sort(byPart);
const A2_SPEAKING_ALL_POOL: TrkiQuestion[] = [...A2_OFFICIAL_V2_POOLS.speaking, ...A2_PRACTICE.speaking].sort(byPart);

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
  // ---- PROCEDENCIA (Fase 1) ----
  // `id` es único en todo el producto. `originalId` conserva el ID del banco
  // de origen para poder migrar/auditar respuestas antiguas.
  originalId?: string;
  sourceKind?: "official" | "practice";
  variant?: 1 | 2;
  // Las matrices del PDF están vacías: las claves son derivadas por experto.
  answerKeySource?: "expert" | "pdf-matrix";
  sourcePage?: number;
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
  // Partes 4–5 del ТБУ/А2: диалог с заданиями и сообщение/объявление.
  4: { key: "listening-dialogue", es: "Диалог · Comprensión oral", en: "Listening: dialogue", icon: "Headphones" },
  5: { key: "listening-notices", es: "Сообщение · Anuncio oral", en: "Listening: announcement", icon: "Megaphone" },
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

// Распределение заданий по частям ОФИЦИАЛЬНОГО варианта (СПбГУ, ТЭУ/А1).
// Симулаacro повторяет это распределение, а не берёт n случайных вопросов:
//   Чтение 4+4+4+8+10=30 · Лексика.Грамматика 16+7+19+12+8+8=70
//   Аудирование 4+4+6+6=20 · Письмо 1 · Говорение 3
export interface TrkiOfficialPart {
  part: number;
  count: number;
  // Si el banco tiene la tarea oficial del PDF, se prefiere sobre la práctica.
  preferredIds?: string[];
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
  // Полный банк вопросов уровня, отсортированный по официальным частям.
  // «Симулакро» берёт officialParts (estructura real del examen), «Тренировка»
  // проходит весь pool en orden de partes, sin mezclar las fuentes.
  pool?: TrkiQuestion[];             // entrenamiento (oficial V2 + práctica, etiquetado)
  officialPool?: TrkiQuestion[];     // ÚNICA fuente permitida en el симулакро oficial
  simulacroCount?: number;           // заданий en el «Симулакро» (como en el examen)
  officialParts?: TrkiOfficialPart[]; // квоты по частям oficiales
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
//  6 частей · 70 заданий · 40 минут (данные СПбГУ, 2023)
//  Грамматический минимум ТРКИ ТЭУ/А1: падежи (ном./ген./акк./дат./твор./предл.),
//  род и согласование, спряжение глаголов (1 и 2 спр.), числительные, конструкции.
// ============================================================

const A1_GRAMMAR_SUBTEST: TrkiSubtest = {
  id: "grammar",
  title: "Лексика. Грамматика",
  titleEs: "Léxico. Gramática",
  titleEn: "Vocabulary. Grammar",
  descEs:
    "Субтест oficial del ТРКИ ТЭУ/A1 (СПбГУ): 6 partes, 70 заданий, 40 minutos, formato А/Б/В/Г. El симулакро reproduce las cuotas oficiales 16+7+19+12+8+8 y evita repetir el intento anterior. Banco de 211 preguntas: Variante 1 (70) + Variante 2 (70) + Спутник A1 (29) + 42 originales, ordenadas por parte.",
  descEn:
    "Official TRKI TEU/A1 subtest (SPbSU): 6 parts, 70 tasks, 40 minutes, format А/Б/В/Г. The simulacro reproduces the official quotas 16+7+19+12+8+8 and avoids repeating the previous attempt. Bank of 211 questions: Variant 1 (70) + Variant 2 (70) + Sputnik A1 (29) + 42 original, ordered by part.",
  timeLimitMin: 40,
  passingPct: 66,
  officialParts: [
    { part: 1, count: 16 }, { part: 2, count: 7 }, { part: 3, count: 19 },
    { part: 4, count: 12 }, { part: 5, count: 8 }, { part: 6, count: 8 },
  ],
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

// Las 42 preguntas originales viven en `parts`; se etiquetan como práctica
// aquí, después de declarar el субтест, para que tengan ID único.
A1_PRACTICE.grammar.push(
  ...tagPool(
    A1_GRAMMAR_SUBTEST.parts.flatMap((part, idx) =>
      part.questions.map((qq) => ({ ...qq, part: qq.part ?? idx + 1 })),
    ),
    { prefix: "pr-g", kind: "practice", answerKeySource: "expert" },
  ),
);

// ============================================================
//  БАНК ВОПРОСОВ A1 «Лексика. Грамматика»
//  Объединяет 42 оригинальных вопроса (из parts выше) + 70 реальных
//  Вопросы: СПбГУ А1 Вариант 1 (70) + Вариант 2 (70) + Спутник v1.0
//  A1 — УРОК 2,7,8,9 (29) + оригинальный банк автора (42) = 211 вопросов.
//  «Симулакро» берёт 70 заданий по квотам официальных частей, SIN repetir
//  respecto al intento anterior (cada «Повторить» da otros);
//  «Тренировка» recorre el banco ordenado por parte (211).
// ============================================================
export const A1_GRAMMAR_POOL: TrkiQuestion[] = [
  ...A1_OFFICIAL_V2.grammar,
  ...A1_PRACTICE.grammar,
].sort(byPart);
A1_GRAMMAR_SUBTEST.officialPool = A1_OFFICIAL_V2.grammar;
A1_GRAMMAR_SUBTEST.pool = A1_GRAMMAR_POOL;
A1_GRAMMAR_SUBTEST.simulacroCount = 70;

// ============================================================
//  СУБТЕСТ «ЧТЕНИЕ» (Comprensión lectora) — ТРКИ ТЭУ/А1
//  5 частей · 30 заданий · 40 минут · formato А/Б/В (3 opciones).
//  Banco: Variante 1 oficial + Variante 2 oficial (СПбГУ, Златоуст 2023).
//  210 ítems en total; el симулакро toma 30 como en la variante oficial.
// ============================================================
const A1_READING_SUBTEST: TrkiSubtest = {
  id: "reading",
  title: "Чтение",
  titleEs: "Comprensión lectora",
  titleEn: "Reading",
  descEs: "Субтест del ТРКИ ТЭУ/A1 (СПбГУ, 2023): 5 partes, 30 заданий, 40 minutos. El симулакро usa SOLO la Variante 2 oficial y sus cuotas 4+4+4+8+10. Parte 1: pregunta→respuesta; Parte 2: anuncio; Parte 3: artículo→tema; Partes 4–5: texto largo.\n\nEntrenamiento: 210 ítems etiquetados (30 oficiales V2, 30 oficiales V1 y 150 de práctica inspirada en los PDF, NO oficiales), ordenados por parte.",
  descEn: "TRKI TEU/A1 subtest (SPbSU, 2023): 5 parts, 30 tasks, 40 minutes. The simulacro uses ONLY official Variant 2 with quotas 4+4+4+8+10. Part 1: question→answer; Part 2: notice; Part 3: article→topic; Parts 4–5: long text.\n\nTraining: 210 labelled items (30 official V2, 30 official V1 and 150 PDF-inspired practice, not official), ordered by part.",
  timeLimitMin: 40,
  passingPct: 66,
  officialParts: [
    { part: 1, count: 4 }, { part: 2, count: 4 }, { part: 3, count: 4 },
    { part: 4, count: 8 }, { part: 5, count: 10 },
  ],
  parts: [
    {
      instruction: "Прочитайте вопросы. Найдите логический ответ (А, Б, В).",
      instructionEs: "Lee las preguntas. Encuentra la respuesta lógica (А, Б, В).",
      instructionEn: "Read the questions. Find the logical answer (А, Б, В).",
      questions: A1_READING_ALL_POOL.filter((q) => q.part === 1),
    },
    {
      instruction: "Прочитайте объявление и выполните задание после него.",
      instructionEs: "Lee el anuncio y realiza la tarea que viene después.",
      instructionEn: "Read the notice and do the task after it.",
      questions: A1_READING_ALL_POOL.filter((q) => q.part === 2),
    },
    {
      instruction: "Прочитайте фрагменты статей и выполните задания.",
      instructionEs: "Lee los fragmentos de artículos y realiza las tareas.",
      instructionEn: "Read the article fragments and do the tasks.",
      questions: A1_READING_ALL_POOL.filter((q) => q.part === 3),
    },
    {
      instruction: "Прочитайте текст и выполните задания.",
      instructionEs: "Lee el texto y realiza las tareas.",
      instructionEn: "Read the text and do the tasks.",
      questions: A1_READING_ALL_POOL.filter((q) => q.part === 4),
    },
    {
      instruction: "Прочитайте текст и выполните задания.",
      instructionEs: "Lee el texto y realiza las tareas.",
      instructionEn: "Read the text and do the tasks.",
      questions: A1_READING_ALL_POOL.filter((q) => q.part === 5),
    },
  ],
  officialPool: A1_OFFICIAL_V2.reading,
  pool: A1_READING_ALL_POOL,
  simulacroCount: 30,
};

// ============================================================
//  СУБТЕСТ «АУДИРОВАНИЕ» (Comprensión auditiva) — ТРКИ ТЭУ/А1
//  Variante oficial: 4 части · 20 заданий · 30 минут · formato А/Б/В.
//  Banco: práctica original (30 tareas, 3 partes) + Variante 2 oficial
//  (20 tareas, 4 partes, con guion del propio PDF) + 150 tareas extra
//  inspiradas en los PDF (NO oficiales, solo entrenamiento).
//  Partes 1–2: диалоги/высказывания; parte 3: диалог; parte 4: сообщение.
//  El pasaje se REPRODUCE por TTS (no se muestra durante el test).
//  Симулакро: 20 preguntas en 30 min; Тренировка recorre las 200 del banco.
// ============================================================
const A1_LISTENING_SUBTEST: TrkiSubtest = {
  id: "listening",
  title: "Аудирование",
  titleEs: "Comprensión auditiva",
  titleEn: "Listening",
  descEs:
    "Субтест del ТРКИ ТЭУ/А1 (СПбГУ): 4 partes, 20 заданий, 30 минут. El симулакро usa SOLO la Variante 2 oficial (cuotas 4+4+6+6, guion del PDF por TTS, sin transcripción). Entrenamiento: 200 tareas etiquetadas (20 oficiales V2, 30 de práctica original y 150 inspiradas en los PDF, NO oficiales), ordenadas por parte.",
  descEn:
    "TRKI TEU/A1 subtest (SPbSU): 4 parts, 20 tasks, 30 minutes. The simulacro uses ONLY official Variant 2 (quotas 4+4+6+6, PDF script via TTS, no transcript). Training: 200 labelled tasks (20 official V2, 30 original practice and 150 PDF-inspired, not official), ordered by part.",
  timeLimitMin: 30,
  passingPct: 66,
  officialParts: [
    { part: 1, count: 4 }, { part: 2, count: 4 },
    { part: 3, count: 6 }, { part: 4, count: 6 },
  ],
  parts: [
    {
      instruction: "Послушайте диалог и ответьте на вопрос (А, Б, В).",
      instructionEs: "Escucha el diálogo y responde la pregunta (А, Б, В).",
      instructionEn: "Listen to the dialogue and answer the question (А, Б, В).",
      questions: A1_LISTENING_ALL_POOL.filter((q) => q.part === 1),
    },
    {
      instruction: "Послушайте объявление и выполните задание.",
      instructionEs: "Escucha el anuncio y realiza la tarea.",
      instructionEn: "Listen to the notice and do the task.",
      questions: A1_LISTENING_ALL_POOL.filter((q) => q.part === 2),
    },
    {
      instruction: "Послушайте текст и выполните задания.",
      instructionEs: "Escucha el texto y realiza las tareas.",
      instructionEn: "Listen to the text and do the tasks.",
      questions: A1_LISTENING_ALL_POOL.filter((q) => q.part === 3),
    },
    {
      instruction: "Послушайте сообщение и выполните задания (Вариант 2).",
      instructionEs: "Escucha el mensaje y realiza las tareas (Variante 2).",
      instructionEn: "Listen to the message and do the tasks (Variant 2).",
      questions: A1_LISTENING_ALL_POOL.filter((q) => q.part === 4),
    },
  ],
  officialPool: A1_OFFICIAL_V2.listening,
  pool: A1_LISTENING_ALL_POOL,
  simulacroCount: 20,
};

// ============================================================
//  СУБТЕСТ «ПИСЬМО» (Expresión escrita) — ТРКИ ТЭУ/А1
//  Variante oficial: 1 задание · 30 минут · producción libre (no А/Б/В).
//  Banco de práctica: trki-a1-writing-bank.ts (10 tareas A1 en 2 partes)
//  + 150 tareas extra inspiradas en los PDF (NO oficiales).
//  Parte 1: анкета (datos personales); Parte 2: текст corto.
//  Sin LLM de corrección: el usuario escribe, revela la respuesta
//  modelo (образец) y se autoevalúa con el checklist.
// ============================================================
const A1_WRITING_SUBTEST: TrkiSubtest = {
  id: "writing",
  title: "Письмо",
  titleEs: "Expresión escrita",
  titleEn: "Writing",
  descEs:
    "Субтест del ТРКИ ТЭУ/А1 (СПбГУ): 1 задание, 30 минут, producción libre. El симулакро usa SOLO la carta oficial de la Variante 2 (>=12 frases) con modelo y checklist; es autoevaluación, no nota oficial. Entrenamiento: 161 tareas etiquetadas en 2 partes (1 oficial V2, 10 originales y 150 inspiradas en los PDF, NO oficiales); autoevaluación con modelo y checklist.",
  descEn:
    "TRKI TEU/A1 subtest (SPbSU): 1 task, 30 minutes, free production. The simulacro uses ONLY the official Variant 2 letter (>=12 sentences) with model and checklist; it is self-assessment, not an official score. Training: 161 labelled tasks in 2 parts (1 official V2, 10 original and 150 PDF-inspired, not official); self-assessment with model and checklist.",
  timeLimitMin: 30,
  passingPct: 66,
  officialParts: [
    { part: 2, count: 1, preferredIds: ["a1-of-v2-w-001"] },
  ],
  parts: [
    {
      instruction: "Заполните анкету. Напишите ответы на вопросы.",
      instructionEs: "Rellena el formulario. Escribe las respuestas.",
      instructionEn: "Fill in the form. Write your answers.",
      questions: A1_WRITING_ALL_POOL.filter((q) => q.part === 1),
    },
    {
      instruction: "Напишите небольшой текст (5–7 предложений) на заданную тему.",
      instructionEs: "Escribe un texto corto (5–7 frases) sobre el tema propuesto.",
      instructionEn: "Write a short text (5–7 sentences) on the given topic.",
      questions: A1_WRITING_ALL_POOL.filter((q) => q.part === 2),
    },
  ],
  officialPool: A1_OFFICIAL_V2.writing,
  pool: A1_WRITING_ALL_POOL,
  simulacroCount: 1,
};

// ============================================================
//  СУБТЕСТ «ГОВОРЕНИЕ» (Expresión oral) — ТРКИ ТЭУ/А1
//  Variante oficial: 3 задания · 20 минут · producción oral.
//  Banco de práctica: trki-a1-speaking-bank.ts (12 tareas A1 en 2 partes)
//  + 150 tareas extra inspiradas en los PDF (NO oficiales).
//  Parte 1: чтение вслух; Parte 2: ответьте на вопрос.
//  `answer` = frase objetivo; la gradúa VoiceInput (Web Speech
//  API, ru-RU) comparando la transcripción con la frase objetivo.
// ============================================================
const A1_SPEAKING_SUBTEST: TrkiSubtest = {
  id: "speaking",
  title: "Говорение",
  titleEs: "Expresión oral",
  titleEn: "Speaking",
  descEs:
    "Субтест del ТРКИ ТЭУ/А1 (СПбГУ): 3 задания, 20 минут, producción oral. El симулакро usa SOLO las 3 tareas oficiales de la Variante 2 (diálogo 1–5, situaciones 6–10 y монолог 10–12 frases); VoiceInput (ru-RU) da autoevaluación, no nota oficial. Entrenamiento: 165 tareas etiquetadas en 3 partes (3 oficiales V2, 12 originales y 150 inspiradas en los PDF, NO oficiales); autoevaluación con modelo y checklist.",
  descEn:
    "TRKI TEU/A1 subtest (SPbSU): 3 tasks, 20 minutes, oral production. The simulacro uses ONLY the 3 official Variant 2 tasks (dialogue 1–5, situations 6–10 and a 10–12 sentence monologue); VoiceInput (ru-RU) gives self-assessment, not an official score. Training: 165 labelled tasks in 3 parts (3 official V2, 12 original and 150 PDF-inspired, not official); self-assessment with model and checklist.",
  timeLimitMin: 20,
  passingPct: 66,
  officialParts: [
    { part: 1, count: 1 },
    { part: 2, count: 1 },
    { part: 3, count: 1 },
  ],
  parts: [
    {
      instruction: "Прочитайте вслух следующие фразы.",
      instructionEs: "Lee en voz alta las siguientes frases.",
      instructionEn: "Read the following phrases aloud.",
      questions: A1_SPEAKING_ALL_POOL.filter((q) => q.part === 1),
    },
    {
      instruction: "Ответьте на вопросы устно.",
      instructionEs: "Responde a las preguntas en voz alta.",
      instructionEn: "Answer the questions aloud.",
      questions: A1_SPEAKING_ALL_POOL.filter((q) => q.part === 2),
    },
    {
      instruction: "Подготовьте сообщение и расскажите его устно (10–12 предложений).",
      instructionEs: "Prepara un mensaje y expónlo en voz alta (10–12 frases).",
      instructionEn: "Prepare a talk and say it aloud (10–12 sentences).",
      questions: A1_SPEAKING_ALL_POOL.filter((q) => q.part === 3),
    },
  ],
  officialPool: A1_OFFICIAL_V2.speaking,
  pool: A1_SPEAKING_ALL_POOL,
  simulacroCount: 3,
};

// ============================================================
//  A2 · ТБУ/А2 — субтесты del PDF СПбГУ/Златоуст, Вариант 2.
//  Cuotas oficiales del PDF: Чтение 5+5+15+5=30 (50 min),
//  Лексика.Грамматика 29+30+12+13+16=100 (50 min),
//  Аудирование 5+4+4+6+6=25 (30 min), Письмо 2 (50 min),
//  Говорение 3 (25 min). Total 160 заданий / 205 min.
//  `officialPool` = SOLO Variante 2; la práctica inspirada en el
//  PDF (150 ítems por subtest excepto gramática) queda en `pool`.
// ============================================================

const A2_GRAMMAR_SUBTEST: TrkiSubtest = {
  id: "grammar",
  title: "Лексика. Грамматика",
  titleEs: "Léxico. Gramática",
  titleEn: "Vocabulary. Grammar",
  descEs:
    "Субтест oficial del ТРКИ ТБУ/A2 (СПбГУ/Златоуст): 5 partes, 100 заданий, 50 minutos, formato А/Б/В/Г. El симулакро usa SOLO la Variante 2 y sus cuotas 29+30+12+13+16. Entrenamiento: 160 ítems etiquetados (100 oficiales V2 y 60 de práctica inspirada en el PDF, NO oficiales), ordenados por parte. Las claves son orientativas: las matrices del PDF están vacías.",
  descEn:
    "Official TRKI TBU/A2 subtest (SPbSU/Zlatoust): 5 parts, 100 tasks, 50 minutes, format А/Б/В/Г. The simulacro uses ONLY Variant 2 with quotas 29+30+12+13+16. Training: 160 labelled items (100 official V2 and 60 PDF-inspired practice, not official), ordered by part. Keys are orientative: the PDF matrices are empty.",
  timeLimitMin: 50,
  passingPct: 66,
  officialParts: [
    { part: 1, count: 29 }, { part: 2, count: 30 }, { part: 3, count: 12 },
    { part: 4, count: 13 }, { part: 5, count: 16 },
  ],
  parts: [
    {
      instruction: "Прочитайте пары предложений. Выберите один вариант ответа. Задания 1–29.",
      instructionEs: "Lee las parejas de frases. Elige una opción. Tareas 1–29.",
      instructionEn: "Read the sentence pairs. Choose one option. Tasks 1–29.",
      questions: A2_GRAMMAR_ALL_POOL.filter((q) => q.part === 1),
    },
    {
      instruction: "Выберите один вариант ответа. Задания 30–59.",
      instructionEs: "Elige una opción. Tareas 30–59.",
      instructionEn: "Choose one option. Tasks 30–59.",
      questions: A2_GRAMMAR_ALL_POOL.filter((q) => q.part === 2),
    },
    {
      instruction: "Прочитайте текст. Выберите один вариант ответа. Задания 60–71.",
      instructionEs: "Lee el texto. Elige una opción. Tareas 60–71.",
      instructionEn: "Read the text. Choose one option. Tasks 60–71.",
      questions: A2_GRAMMAR_ALL_POOL.filter((q) => q.part === 3),
    },
    {
      instruction: "Прочитайте текст. Выберите один вариант ответа. Задания 72–84.",
      instructionEs: "Lee el texto. Elige una opción. Tareas 72–84.",
      instructionEn: "Read the text. Choose one option. Tasks 72–84.",
      questions: A2_GRAMMAR_ALL_POOL.filter((q) => q.part === 4),
    },
    {
      instruction: "Прочитайте диалоги. Выберите один вариант ответа. Задания 85–100.",
      instructionEs: "Lee los diálogos. Elige una opción. Tareas 85–100.",
      instructionEn: "Read the dialogues. Choose one option. Tasks 85–100.",
      questions: A2_GRAMMAR_ALL_POOL.filter((q) => q.part === 5),
    },
  ],
  officialPool: A2_OFFICIAL_V2_POOLS.grammar,
  pool: A2_GRAMMAR_ALL_POOL,
  simulacroCount: 100,
};

const A2_READING_SUBTEST: TrkiSubtest = {
  id: "reading",
  title: "Чтение",
  titleEs: "Comprensión lectora",
  titleEn: "Reading",
  descEs:
    "Субтест del ТРКИ ТБУ/A2 (СПбГУ/Златоуст): 4 partes, 30 заданий, 50 minutos. El симулакро usa SOLO la Variante 2 oficial y sus cuotas 5+5+15+5. Entrenamiento: 180 ítems etiquetados (30 oficiales V2 y 150 de práctica inspirada en los PDF, NO oficiales), ordenados por parte.",
  descEn:
    "TRKI TBU/A2 subtest (SPbSU/Zlatoust): 4 parts, 30 tasks, 50 minutes. The simulacro uses ONLY official Variant 2 with quotas 5+5+15+5. Training: 180 labelled items (30 official V2 and 150 PDF-inspired practice, not official), ordered by part.",
  timeLimitMin: 50,
  passingPct: 66,
  officialParts: [
    { part: 1, count: 5 }, { part: 2, count: 5 },
    { part: 3, count: 15 }, { part: 4, count: 5 },
  ],
  parts: [
    {
      instruction: "Прочитайте фрагменты. Выберите логическое продолжение. Задания 1–5.",
      instructionEs: "Lee los fragmentos. Elige la continuación lógica. Tareas 1–5.",
      instructionEn: "Read the fragments. Choose the logical continuation. Tasks 1–5.",
      questions: A2_READING_ALL_POOL.filter((q) => q.part === 1),
    },
    {
      instruction: "Прочитайте тексты. Выберите соответствующий вариант. Задания 6–10.",
      instructionEs: "Lee los textos. Elige la opción correspondiente. Tareas 6–10.",
      instructionEn: "Read the texts. Choose the matching option. Tasks 6–10.",
      questions: A2_READING_ALL_POOL.filter((q) => q.part === 2),
    },
    {
      instruction: "Прочитайте текст и выполните задания. Задания 11–25.",
      instructionEs: "Lee el texto y realiza las tareas. Tareas 11–25.",
      instructionEn: "Read the text and do the tasks. Tasks 11–25.",
      questions: A2_READING_ALL_POOL.filter((q) => q.part === 3),
    },
    {
      instruction: "Прочитайте текст и выполните задания. Задания 26–30.",
      instructionEs: "Lee el texto y realiza las tareas. Tareas 26–30.",
      instructionEn: "Read the text and do the tasks. Tasks 26–30.",
      questions: A2_READING_ALL_POOL.filter((q) => q.part === 4),
    },
  ],
  officialPool: A2_OFFICIAL_V2_POOLS.reading,
  pool: A2_READING_ALL_POOL,
  simulacroCount: 30,
};

const A2_LISTENING_SUBTEST: TrkiSubtest = {
  id: "listening",
  title: "Аудирование",
  titleEs: "Comprensión auditiva",
  titleEn: "Listening",
  descEs:
    "Субтест del ТРКИ ТБУ/A2 (СПбГУ/Златоуст): 5 partes, 25 заданий, 30 минут. El симулакро usa SOLO la Variante 2 oficial (cuotas 5+4+4+6+6, guion del PDF por TTS, sin transcripción). Entrenamiento: 175 tareas etiquetadas (25 oficiales V2 y 150 inspiradas en los PDF, NO oficiales), ordenadas por parte.",
  descEn:
    "TRKI TBU/A2 subtest (SPbSU/Zlatoust): 5 parts, 25 tasks, 30 minutes. The simulacro uses ONLY official Variant 2 (quotas 5+4+4+6+6, PDF script via TTS, no transcript). Training: 175 labelled tasks (25 official V2 and 150 PDF-inspired, not official), ordered by part.",
  timeLimitMin: 30,
  passingPct: 66,
  officialParts: [
    { part: 1, count: 5 }, { part: 2, count: 4 }, { part: 3, count: 4 },
    { part: 4, count: 6 }, { part: 5, count: 6 },
  ],
  parts: [
    {
      instruction: "Прослушайте сообщения. Выберите соответствующий вариант. Задания 1–5.",
      instructionEs: "Escucha los mensajes. Elige la opción correspondiente. Tareas 1–5.",
      instructionEn: "Listen to the messages. Choose the matching option. Tasks 1–5.",
      questions: A2_LISTENING_ALL_POOL.filter((q) => q.part === 1),
    },
    {
      instruction: "Прослушайте диалоги и выполните задания. Задания 6–9.",
      instructionEs: "Escucha los diálogos y realiza las tareas. Tareas 6–9.",
      instructionEn: "Listen to the dialogues and do the tasks. Tasks 6–9.",
      questions: A2_LISTENING_ALL_POOL.filter((q) => q.part === 2),
    },
    {
      instruction: "Прослушайте диалоги и выполните задания. Задания 10–13.",
      instructionEs: "Escucha los diálogos y realiza las tareas. Tareas 10–13.",
      instructionEn: "Listen to the dialogues and do the tasks. Tasks 10–13.",
      questions: A2_LISTENING_ALL_POOL.filter((q) => q.part === 3),
    },
    {
      instruction: "Прослушайте диалог и выполните задания. Задания 14–19.",
      instructionEs: "Escucha el diálogo y realiza las tareas. Tareas 14–19.",
      instructionEn: "Listen to the dialogue and do the tasks. Tasks 14–19.",
      questions: A2_LISTENING_ALL_POOL.filter((q) => q.part === 4),
    },
    {
      instruction: "Прослушайте сообщение и выполните задания. Задания 20–25.",
      instructionEs: "Escucha el mensaje y realiza las tareas. Tareas 20–25.",
      instructionEn: "Listen to the message and do the tasks. Tasks 20–25.",
      questions: A2_LISTENING_ALL_POOL.filter((q) => q.part === 5),
    },
  ],
  officialPool: A2_OFFICIAL_V2_POOLS.listening,
  pool: A2_LISTENING_ALL_POOL,
  simulacroCount: 25,
};

const A2_WRITING_SUBTEST: TrkiSubtest = {
  id: "writing",
  title: "Письмо",
  titleEs: "Expresión escrita",
  titleEn: "Writing",
  descEs:
    "Субтест del ТРКИ ТБУ/A2 (СПбГУ/Златоуст): 2 задания, 50 minutos, producción libre. El симулакро usa SOLO las 2 tareas oficiales de la Variante 2 (carta sobre deporte ≥12 frases y mensaje sobre entradas de concierto ≥5 frases), con modelo y checklist; es autoevaluación, no nota oficial. Entrenamiento: 152 tareas etiquetadas en 2 partes (2 oficiales V2 y 150 inspiradas en los PDF, NO oficiales).",
  descEn:
    "TRKI TBU/A2 subtest (SPbSU/Zlatoust): 2 tasks, 50 minutes, free production. The simulacro uses ONLY the 2 official Variant 2 tasks (letter about a sport ≥12 sentences and message about concert tickets ≥5 sentences), with model and checklist; it is self-assessment, not an official score. Training: 152 labelled tasks in 2 parts (2 official V2 and 150 PDF-inspired, not official).",
  timeLimitMin: 50,
  passingPct: 66,
  officialParts: [
    { part: 1, count: 1 }, { part: 2, count: 1 },
  ],
  parts: [
    {
      instruction: "Напишите письмо другу о любимом виде спорта (не менее 12 предложений).",
      instructionEs: "Escribe una carta a un amigo sobre tu deporte favorito (mínimo 12 frases).",
      instructionEn: "Write a letter to a friend about your favourite sport (at least 12 sentences).",
      questions: A2_WRITING_ALL_POOL.filter((q) => q.part === 1),
    },
    {
      instruction: "Напишите сообщение о концерте: дата, время и место (не менее 5 предложений).",
      instructionEs: "Escribe un mensaje sobre un concierto: fecha, hora y lugar (mínimo 5 frases).",
      instructionEn: "Write a message about a concert: date, time and place (at least 5 sentences).",
      questions: A2_WRITING_ALL_POOL.filter((q) => q.part === 2),
    },
  ],
  officialPool: A2_OFFICIAL_V2_POOLS.writing,
  pool: A2_WRITING_ALL_POOL,
  simulacroCount: 2,
};

const A2_SPEAKING_SUBTEST: TrkiSubtest = {
  id: "speaking",
  title: "Говорение",
  titleEs: "Expresión oral",
  titleEn: "Speaking",
  descEs:
    "Субтест del ТРКИ ТБУ/A2 (СПбГУ/Златоуст): 3 задания, 25 минут, producción oral. El симулакро usa SOLO las 3 tareas oficiales de la Variante 2 (диалог 1–5, ситуациях 6–10 y монолог «Изучение иностранных языков» 12–15 frases); VoiceInput (ru-RU) da autoevaluación, no nota oficial. Entrenamiento: 153 tareas etiquetadas en 3 partes (3 oficiales V2 y 150 inspiradas en los PDF, NO oficiales).",
  descEn:
    "TRKI TBU/A2 subtest (SPbSU/Zlatoust): 3 tasks, 25 minutes, oral production. The simulacro uses ONLY the 3 official Variant 2 tasks (dialogue 1–5, situations 6–10 and a 12–15 sentence monologue on «Studying foreign languages»); VoiceInput (ru-RU) gives self-assessment, not an official score. Training: 153 labelled tasks in 3 parts (3 official V2 and 150 PDF-inspired, not official).",
  timeLimitMin: 25,
  passingPct: 66,
  officialParts: [
    { part: 1, count: 1 }, { part: 2, count: 1 }, { part: 3, count: 1 },
  ],
  parts: [
    {
      instruction: "Примите участие в диалоге: страна, город, профессия, выходные, животное (задания 1–5).",
      instructionEs: "Participa en el diálogo: país, ciudad, profesión, fin de semana, mascota (tareas 1–5).",
      instructionEn: "Take part in the dialogue: country, city, profession, weekend, pet (tasks 1–5).",
      questions: A2_SPEAKING_ALL_POOL.filter((q) => q.part === 1),
    },
    {
      instruction: "Начните диалог в пяти ситуациях (задания 6–10).",
      instructionEs: "Inicia el diálogo en cinco situaciones (tareas 6–10).",
      instructionEn: "Start the dialogue in five situations (tasks 6–10).",
      questions: A2_SPEAKING_ALL_POOL.filter((q) => q.part === 2),
    },
    {
      instruction: "Подготовьте сообщение «Изучение иностранных языков» (12–15 предложений).",
      instructionEs: "Prepara un mensaje sobre «El estudio de idiomas extranjeros» (12–15 frases).",
      instructionEn: "Prepare a talk on «Studying foreign languages» (12–15 sentences).",
      questions: A2_SPEAKING_ALL_POOL.filter((q) => q.part === 3),
    },
  ],
  officialPool: A2_OFFICIAL_V2_POOLS.speaking,
  pool: A2_SPEAKING_ALL_POOL,
  simulacroCount: 3,
};

// ============================================================
//  B1 / B2 · ТРКИ-I/II — Variante 2 de los PDF СПбГУ/Златоуст.
//  Mismo contrato que A1/A2: `officialPool` es la ÚNICA fuente del
//  симулакро; la práctica inspirada en el PDF queda marcada y nunca
//  entra en el examen oficial. Las «КОНТРОЛЬНЫЕ МАТРИЦЫ» de estos
//  PDF están vacías → `answerKeySource: "expert"`.
// ============================================================
interface BTagOpts {
  prefix: string;
  kind: "official" | "practice";
  variant?: 1 | 2;
  answerKeySource: "expert" | "pdf-matrix";
  sourcePage?: number;
}
function tagB(level: "B1" | "B2", pool: TrkiQuestion[], opts: BTagOpts): TrkiQuestion[] {
  const low = level.toLowerCase();
  return pool.map((q, idx) => ({
    ...q,
    id: q.id.startsWith(`${low}-`) ? q.id : `${low}-${opts.prefix}-${String(idx + 1).padStart(3, "0")}`,
    originalId: q.id,
    sourceKind: opts.kind,
    variant: opts.variant,
    answerKeySource: opts.answerKeySource,
    sourcePage: opts.sourcePage,
  }));
}

const B1_OFFICIAL_V2_POOLS: Record<string, TrkiQuestion[]> = (() => {
  const by = (prefix: string) => B1_OFFICIAL_V2.filter((q) => q.id.startsWith(`b1-of-v2-${prefix}-`));
  const tag = (prefix: string, pool: TrkiQuestion[], sourcePage: number) =>
    tagB("B1", pool, { prefix: `of-v2-${prefix}`, kind: "official", variant: 2, answerKeySource: "expert", sourcePage });
  return {
    grammar: tag("g", by("g"), 61),
    reading: tag("rd", by("rd"), 54),
    listening: tag("l", by("l"), 82),
    writing: tag("w", by("w"), 87),
    speaking: tag("s", by("s"), 87),
  };
})();

const B2_OFFICIAL_V2_POOLS: Record<string, TrkiQuestion[]> = (() => {
  const by = (prefix: string) => B2_OFFICIAL_V2.filter((q) => q.id.startsWith(`b2-of-v2-${prefix}-`));
  const tag = (prefix: string, pool: TrkiQuestion[], sourcePage: number) =>
    tagB("B2", pool, { prefix: `of-v2-${prefix}`, kind: "official", variant: 2, answerKeySource: "expert", sourcePage });
  return {
    grammar: tag("g", by("g"), 70),
    reading: tag("rd", by("rd"), 61),
    listening: tag("l", by("l"), 97),
    writing: tag("w", by("w"), 108),
    speaking: tag("s", by("s"), 111),
  };
})();

const B1_PRACTICE: Record<string, TrkiQuestion[]> = {
  grammar: tagB("B1", B1_GRAMMAR_PRACTICE_POOL, { prefix: "pr-g", kind: "practice", answerKeySource: "expert" }),
  reading: tagB("B1", B1_READING_PRACTICE_EXTRA_POOL, { prefix: "pr-x-rd", kind: "practice", answerKeySource: "expert" }),
  listening: tagB("B1", B1_LISTENING_PRACTICE_EXTRA_POOL, { prefix: "pr-x-l", kind: "practice", answerKeySource: "expert" }),
  writing: tagB("B1", B1_WRITING_PRACTICE_EXTRA_POOL, { prefix: "pr-x-w", kind: "practice", answerKeySource: "expert" }),
  speaking: tagB("B1", B1_SPEAKING_PRACTICE_EXTRA_POOL, { prefix: "pr-x-s", kind: "practice", answerKeySource: "expert" }),
};

const B2_PRACTICE: Record<string, TrkiQuestion[]> = {
  grammar: tagB("B2", B2_GRAMMAR_PRACTICE_POOL, { prefix: "pr-g", kind: "practice", answerKeySource: "expert" }),
  reading: tagB("B2", B2_READING_PRACTICE_EXTRA_POOL, { prefix: "pr-x-rd", kind: "practice", answerKeySource: "expert" }),
  listening: tagB("B2", B2_LISTENING_PRACTICE_EXTRA_POOL, { prefix: "pr-x-l", kind: "practice", answerKeySource: "expert" }),
  writing: tagB("B2", B2_WRITING_PRACTICE_EXTRA_POOL, { prefix: "pr-x-w", kind: "practice", answerKeySource: "expert" }),
  speaking: tagB("B2", B2_SPEAKING_PRACTICE_EXTRA_POOL, { prefix: "pr-x-s", kind: "practice", answerKeySource: "expert" }),
};

const B1_GRAMMAR_ALL_POOL = [...B1_OFFICIAL_V2_POOLS.grammar, ...B1_PRACTICE.grammar].sort(byPart);
const B1_READING_ALL_POOL = [...B1_OFFICIAL_V2_POOLS.reading, ...B1_PRACTICE.reading].sort(byPart);
const B1_LISTENING_ALL_POOL = [...B1_OFFICIAL_V2_POOLS.listening, ...B1_PRACTICE.listening].sort(byPart);
const B1_WRITING_ALL_POOL = [...B1_OFFICIAL_V2_POOLS.writing, ...B1_PRACTICE.writing].sort(byPart);
const B1_SPEAKING_ALL_POOL = [...B1_OFFICIAL_V2_POOLS.speaking, ...B1_PRACTICE.speaking].sort(byPart);
const B2_GRAMMAR_ALL_POOL = [...B2_OFFICIAL_V2_POOLS.grammar, ...B2_PRACTICE.grammar].sort(byPart);
const B2_READING_ALL_POOL = [...B2_OFFICIAL_V2_POOLS.reading, ...B2_PRACTICE.reading].sort(byPart);
const B2_LISTENING_ALL_POOL = [...B2_OFFICIAL_V2_POOLS.listening, ...B2_PRACTICE.listening].sort(byPart);
const B2_WRITING_ALL_POOL = [...B2_OFFICIAL_V2_POOLS.writing, ...B2_PRACTICE.writing].sort(byPart);
const B2_SPEAKING_ALL_POOL = [...B2_OFFICIAL_V2_POOLS.speaking, ...B2_PRACTICE.speaking].sort(byPart);

// ---------- B1 · ТРКИ-I (221 заданий / 265 мин) ----------
const B1_GRAMMAR_SUBTEST: TrkiSubtest = {
  id: "grammar",
  title: "Лексика. Грамматика",
  titleEs: "Léxico. Gramática",
  titleEn: "Vocabulary. Grammar",
  descEs: "Субтест oficial del ТРКИ-I/B1 (СПбГУ/Златоуст, Вариант 2): 4 partes, 165 заданий, 60 minutos. El симулакро usa SOLO la Variante 2 con cuotas 25+52+51+37. Entrenamiento: 225 ítems etiquetados (165 oficiales V2 y 60 de práctica inspirada en el PDF, NO oficiales).\n\nClaves orientativas: las matrices del PDF están vacías.",
  descEn: "Official TRKI-I/B1 subtest (SPbSU/Zlatoust, Variant 2): 4 parts, 165 tasks, 60 minutes. The simulacro uses ONLY Variant 2 with quotas 25+52+51+37. Training: 225 labelled items (165 official V2 and 60 PDF-inspired practice, not official).\n\nKeys are orientative: the PDF matrices are empty.",
  timeLimitMin: 60,
  passingPct: 66,
  officialParts: [
    { part: 1, count: 25 }, { part: 2, count: 52 },
    { part: 3, count: 51 }, { part: 4, count: 37 },
  ],
  parts: [1, 2, 3, 4].map((part) => ({
    instruction: `Выберите один вариант ответа. Часть ${part}.`,
    instructionEs: `Elige una opción. Parte ${part}.`,
    instructionEn: `Choose one option. Part ${part}.`,
    questions: B1_GRAMMAR_ALL_POOL.filter((q) => q.part === part),
  })),
  officialPool: B1_OFFICIAL_V2_POOLS.grammar,
  pool: B1_GRAMMAR_ALL_POOL,
  simulacroCount: 165,
};

const B1_READING_SUBTEST: TrkiSubtest = {
  id: "reading",
  title: "Чтение",
  titleEs: "Comprensión lectora",
  titleEn: "Reading",
  descEs:
    "Субтест del ТРКИ-I/B1 (СПбГУ/Златоуст, Вариант 2): 3 partes, 20 заданий, 50 minutos. El симулакро usa SOLO la Variante 2 oficial (cuotas 6+10+4). Entrenamiento: 170 ítems etiquetados (20 oficiales V2 y 150 inspirados en los PDF, NO oficiales), ordenados por parte.",
  descEn:
    "TRKI-I/B1 subtest (SPbSU/Zlatoust, Variant 2): 3 parts, 20 tasks, 50 minutes. The simulacro uses ONLY official Variant 2 (quotas 6+10+4). Training: 170 labelled items (20 official V2 and 150 PDF-inspired, not official), ordered by part.",
  timeLimitMin: 50,
  passingPct: 66,
  officialParts: [
    { part: 1, count: 6 }, { part: 2, count: 10 }, { part: 3, count: 4 },
  ],
  parts: [
    {
      instruction: "Прочитайте фрагменты. Выберите логическое продолжение. Задания 1–6.",
      instructionEs: "Lee los fragmentos. Elige la continuación lógica. Tareas 1–6.",
      instructionEn: "Read the fragments. Choose the logical continuation. Tasks 1–6.",
      questions: B1_READING_ALL_POOL.filter((q) => q.part === 1),
    },
    {
      instruction: "Прочитайте текст. Выберите соответствующий вариант. Задания 7–16.",
      instructionEs: "Lee el texto. Elige la opción correspondiente. Tareas 7–16.",
      instructionEn: "Read the text. Choose the matching option. Tasks 7–16.",
      questions: B1_READING_ALL_POOL.filter((q) => q.part === 2),
    },
    {
      instruction: "Прочитайте текст и выполните задания. Задания 17–20.",
      instructionEs: "Lee el texto y realiza las tareas. Tareas 17–20.",
      instructionEn: "Read the text and do the tasks. Tasks 17–20.",
      questions: B1_READING_ALL_POOL.filter((q) => q.part === 3),
    },
  ],
  officialPool: B1_OFFICIAL_V2_POOLS.reading,
  pool: B1_READING_ALL_POOL,
  simulacroCount: 20,
};

const B1_LISTENING_SUBTEST: TrkiSubtest = {
  id: "listening",
  title: "Аудирование",
  titleEs: "Comprensión auditiva",
  titleEn: "Listening",
  descEs:
    "Субтест del ТРКИ-I/B1 (СПбГУ/Златоуст, Вариант 2): 6 текстов, 30 заданий, 35 минут. El симулакро usa SOLO la Variante 2 oficial (5 preguntas por texto, guion del PDF por TTS, sin transcripción). Entrenamiento: 180 tareas etiquetadas (30 oficiales V2 y 150 inspiradas en los PDF, NO oficiales).",
  descEn:
    "TRKI-I/B1 subtest (SPbSU/Zlatoust, Variant 2): 6 texts, 30 tasks, 35 minutes. The simulacro uses ONLY official Variant 2 (5 questions per text, PDF script via TTS, no transcript). Training: 180 labelled tasks (30 official V2 and 150 PDF-inspired, not official).",
  timeLimitMin: 35,
  passingPct: 66,
  officialParts: [1, 2, 3, 4, 5, 6].map((part) => ({ part, count: 5 })),
  parts: [1, 2, 3, 4, 5, 6].map((part) => ({
    instruction: `Прослушайте текст ${part} и выполните задания ${(part - 1) * 5 + 1}–${part * 5}.`,
    instructionEs: `Escucha el texto ${part} y realiza las tareas ${(part - 1) * 5 + 1}–${part * 5}.`,
    instructionEn: `Listen to text ${part} and do tasks ${(part - 1) * 5 + 1}–${part * 5}.`,
    questions: B1_LISTENING_ALL_POOL.filter((q) => q.part === part),
  })),
  officialPool: B1_OFFICIAL_V2_POOLS.listening,
  pool: B1_LISTENING_ALL_POOL,
  simulacroCount: 30,
};

const B1_WRITING_SUBTEST: TrkiSubtest = {
  id: "writing",
  title: "Письмо",
  titleEs: "Expresión escrita",
  titleEn: "Writing",
  descEs:
    "Субтест del ТРКИ-I/B1 (СПбГУ/Златоуст, Вариант 2): 2 tareas, 60 minutos, producción libre con modelo y checklist. Es autoevaluación, no nota oficial. Entrenamiento: 152 tareas etiquetadas (2 oficiales V2 y 150 inspiradas en los PDF, NO oficiales).",
  descEn:
    "TRKI-I/B1 subtest (SPbSU/Zlatoust, Variant 2): 2 tasks, 60 minutes, free production with model and checklist. Self-assessment, not an official score. Training: 152 labelled tasks (2 official V2 and 150 PDF-inspired, not official).",
  timeLimitMin: 60,
  passingPct: 66,
  officialParts: [{ part: 1, count: 1 }, { part: 2, count: 1 }],
  parts: [
    {
      instruction: "Напишите комментарий в блог о взаимоотношениях людей в современном обществе.",
      instructionEs: "Escribe un comentario en un blog sobre las relaciones humanas en la sociedad actual.",
      instructionEn: "Write a blog comment about human relationships in modern society.",
      questions: B1_WRITING_ALL_POOL.filter((q) => q.part === 1),
    },
    {
      instruction: "Напишите письмо другу о климате вашей страны и о том, что взять с собой.",
      instructionEs: "Escribe una carta a un amigo sobre el clima de tu país y qué llevar.",
      instructionEn: "Write a letter to a friend about your country's climate and what to bring.",
      questions: B1_WRITING_ALL_POOL.filter((q) => q.part === 2),
    },
  ],
  officialPool: B1_OFFICIAL_V2_POOLS.writing,
  pool: B1_WRITING_ALL_POOL,
  simulacroCount: 2,
};

const B1_SPEAKING_SUBTEST: TrkiSubtest = {
  id: "speaking",
  title: "Говорение",
  titleEs: "Expresión oral",
  titleEn: "Speaking",
  descEs:
    "Субтест del ТРКИ-I/B1 (СПбГУ/Златоуст, Вариант 2): 4 задания, 60 минут. VoiceInput (ru-RU) ofrece autoevaluación, no nota oficial. Entrenamiento: 154 tareas etiquetadas (4 oficiales V2 y 150 inspiradas en los PDF, NO oficiales).",
  descEn:
    "TRKI-I/B1 subtest (SPbSU/Zlatoust, Variant 2): 4 tasks, 60 minutes. VoiceInput (ru-RU) gives self-assessment, not an official score. Training: 154 labelled tasks (4 official V2 and 150 PDF-inspired, not official).",
  timeLimitMin: 60,
  passingPct: 66,
  officialParts: [1, 2, 3, 4].map((part) => ({ part, count: 1 })),
  parts: [
    {
      instruction: "Примите участие в диалоге с тестером (задание 1).",
      instructionEs: "Participa en un diálogo con el examinador (tarea 1).",
      instructionEn: "Take part in a dialogue with the examiner (task 1).",
      questions: B1_SPEAKING_ALL_POOL.filter((q) => q.part === 1),
    },
    {
      instruction: "Примите участие в пяти диалогах (задание 2).",
      instructionEs: "Participa en cinco diálogos (tarea 2).",
      instructionEn: "Take part in five dialogues (task 2).",
      questions: B1_SPEAKING_ALL_POOL.filter((q) => q.part === 2),
    },
    {
      instruction: "Кратко передайте содержание прочитанного рассказа (задание 3).",
      instructionEs: "Resume brevemente el relato leído (tarea 3).",
      instructionEn: "Briefly retell the story you read (task 3).",
      questions: B1_SPEAKING_ALL_POOL.filter((q) => q.part === 3),
    },
    {
      instruction: "Подготовьте сообщение «Моя одежда» (задание 4).",
      instructionEs: "Prepara una charla sobre «Mi ropa» (tarea 4).",
      instructionEn: "Prepare a talk on «My clothes» (task 4).",
      questions: B1_SPEAKING_ALL_POOL.filter((q) => q.part === 4),
    },
  ],
  officialPool: B1_OFFICIAL_V2_POOLS.speaking,
  pool: B1_SPEAKING_ALL_POOL,
  simulacroCount: 4,
};

// ---------- B2 · ТРКИ-II (218 заданий / 285 мин) ----------
const B2_GRAMMAR_SUBTEST: TrkiSubtest = {
  id: "grammar",
  title: "Лексика. Грамматика",
  titleEs: "Léxico. Gramática",
  titleEn: "Vocabulary. Grammar",
  descEs: "Субтест oficial del ТРКИ-II/B2 (СПбГУ/Златоуст, Вариант 2): 6 частей, 150 заданий, 90 минут. El симулакро usa SOLO la Variante 2 con cuotas de 25 por parte. Entrenamiento: 210 ítems etiquetados (150 oficiales V2 y 60 de práctica inspirada en el PDF, NO oficiales).\n\nClaves orientativas: las matrices del PDF están vacías.",
  descEn: "Official TRKI-II/B2 subtest (SPbSU/Zlatoust, Variant 2): 6 parts, 150 tasks, 90 minutes. The simulacro uses ONLY Variant 2 with 25 tasks per part. Training: 210 labelled items (150 official V2 and 60 PDF-inspired practice, not official).\n\nKeys are orientative: the PDF matrices are empty.",
  timeLimitMin: 90,
  passingPct: 66,
  officialParts: [1, 2, 3, 4, 5, 6].map((part) => ({ part, count: 25 })),
  parts: [1, 2, 3, 4, 5, 6].map((part) => ({
    instruction: `Выберите один вариант ответа. Часть ${part}.`,
    instructionEs: `Elige una opción. Parte ${part}.`,
    instructionEn: `Choose one option. Part ${part}.`,
    questions: B2_GRAMMAR_ALL_POOL.filter((q) => q.part === part),
  })),
  officialPool: B2_OFFICIAL_V2_POOLS.grammar,
  pool: B2_GRAMMAR_ALL_POOL,
  simulacroCount: 150,
};

const B2_READING_SUBTEST: TrkiSubtest = {
  id: "reading",
  title: "Чтение",
  titleEs: "Comprensión lectora",
  titleEn: "Reading",
  descEs:
    "Субтест del ТРКИ-II/B2 (СПбГУ/Златоуст, Вариант 2): 3 текста, 25 заданий, 60 minutos. El симулакро usa SOLO la Variante 2 oficial (cuotas 8+7+10). Entrenamiento: 175 ítems etiquetados (25 oficiales V2 y 150 inspirados en los PDF, NO oficiales), ordenados por parte.",
  descEn:
    "TRKI-II/B2 subtest (SPbSU/Zlatoust, Variant 2): 3 texts, 25 tasks, 60 minutes. The simulacro uses ONLY official Variant 2 (quotas 8+7+10). Training: 175 labelled items (25 official V2 and 150 PDF-inspired, not official), ordered by part.",
  timeLimitMin: 60,
  passingPct: 66,
  officialParts: [
    { part: 1, count: 8 }, { part: 2, count: 7 }, { part: 3, count: 10 },
  ],
  parts: [
    {
      instruction: "Прочитайте тексты 1–2 и выполните задания 1–8.",
      instructionEs: "Lee los textos 1–2 y realiza las tareas 1–8.",
      instructionEn: "Read texts 1–2 and do tasks 1–8.",
      questions: B2_READING_ALL_POOL.filter((q) => q.part === 1),
    },
    {
      instruction: "Прочитайте текст и выполните задания 9–15.",
      instructionEs: "Lee el texto y realiza las tareas 9–15.",
      instructionEn: "Read the text and do tasks 9–15.",
      questions: B2_READING_ALL_POOL.filter((q) => q.part === 2),
    },
    {
      instruction: "Прочитайте текст 3 и выполните задания 16–25.",
      instructionEs: "Lee el texto 3 y realiza las tareas 16–25.",
      instructionEn: "Read text 3 and do tasks 16–25.",
      questions: B2_READING_ALL_POOL.filter((q) => q.part === 3),
    },
  ],
  officialPool: B2_OFFICIAL_V2_POOLS.reading,
  pool: B2_READING_ALL_POOL,
  simulacroCount: 25,
};

const B2_LISTENING_SUBTEST: TrkiSubtest = {
  id: "listening",
  title: "Аудирование",
  titleEs: "Comprensión auditiva",
  titleEn: "Listening",
  descEs:
    "Субтест del ТРКИ-II/B2 (СПбГУ/Златоуст, Вариант 2): 5 текстов, 25 заданий, 35 минут. El симулакро usa SOLO la Variante 2 oficial (5 preguntas por texto, guion del PDF por TTS, sin transcripción). Entrenamiento: 175 tareas etiquetadas (25 oficiales V2 y 150 inspiradas en los PDF, NO oficiales).",
  descEn:
    "TRKI-II/B2 subtest (SPbSU/Zlatoust, Variant 2): 5 texts, 25 tasks, 35 minutes. The simulacro uses ONLY official Variant 2 (5 questions per text, PDF script via TTS, no transcript). Training: 175 labelled tasks (25 official V2 and 150 PDF-inspired, not official).",
  timeLimitMin: 35,
  passingPct: 66,
  officialParts: [1, 2, 3, 4, 5].map((part) => ({ part, count: 5 })),
  parts: [1, 2, 3, 4, 5].map((part) => ({
    instruction: `Прослушайте текст ${part} и выполните задания ${(part - 1) * 5 + 1}–${part * 5}.`,
    instructionEs: `Escucha el texto ${part} y realiza las tareas ${(part - 1) * 5 + 1}–${part * 5}.`,
    instructionEn: `Listen to text ${part} and do tasks ${(part - 1) * 5 + 1}–${part * 5}.`,
    questions: B2_LISTENING_ALL_POOL.filter((q) => q.part === part),
  })),
  officialPool: B2_OFFICIAL_V2_POOLS.listening,
  pool: B2_LISTENING_ALL_POOL,
  simulacroCount: 25,
};

const B2_WRITING_SUBTEST: TrkiSubtest = {
  id: "writing",
  title: "Письмо",
  titleEs: "Expresión escrita",
  titleEn: "Writing",
  descEs:
    "Субтест del ТРКИ-II/B2 (СПбГУ/Златоуст, Вариант 2): 3 tareas, 55 minutos, producción libre con modelo y checklist. Es autoevaluación, no nota oficial. Entrenamiento: 153 tareas etiquetadas (3 oficiales V2 y 150 inspiradas en los PDF, NO oficiales).",
  descEn:
    "TRKI-II/B2 subtest (SPbSU/Zlatoust, Variant 2): 3 tasks, 55 minutes, free production with model and checklist. Self-assessment, not an official score. Training: 153 labelled tasks (3 official V2 and 150 PDF-inspired, not official).",
  timeLimitMin: 55,
  passingPct: 66,
  officialParts: [
    { part: 1, count: 1 }, { part: 2, count: 1 }, { part: 3, count: 1 },
  ],
  parts: [
    {
      instruction: "Напишите личное письмо рекомендательного характера (50–70 слов).",
      instructionEs: "Escribe una carta personal de recomendación (50–70 palabras).",
      instructionEn: "Write a personal letter of recommendation (50–70 words).",
      questions: B2_WRITING_ALL_POOL.filter((q) => q.part === 1),
    },
    {
      instruction: "Напишите деловое письмо коллегам о командировке (30–50 слов).",
      instructionEs: "Escribe una carta comercial a tus colegas sobre un viaje de trabajo (30–50 palabras).",
      instructionEn: "Write a business letter to colleagues about a work trip (30–50 words).",
      questions: B2_WRITING_ALL_POOL.filter((q) => q.part === 2),
    },
    {
      instruction: "Напишите письмо другу с характеристикой знакомого (100–150 слов).",
      instructionEs: "Escribe a un amigo describiendo a un conocido (100–150 palabras).",
      instructionEn: "Write to a friend describing an acquaintance (100–150 words).",
      questions: B2_WRITING_ALL_POOL.filter((q) => q.part === 3),
    },
  ],
  officialPool: B2_OFFICIAL_V2_POOLS.writing,
  pool: B2_WRITING_ALL_POOL,
  simulacroCount: 3,
};

const B2_SPEAKING_SUBTEST: TrkiSubtest = {
  id: "speaking",
  title: "Говорение",
  titleEs: "Expresión oral",
  titleEn: "Speaking",
  descEs:
    "Субтест del ТРКИ-II/B2 (СПбГУ/Златоуст, Вариант 2): 15 заданий en 6 bloques (4+4+4+1+1+1), 45 минут. VoiceInput (ru-RU) ofrece autoevaluación, no nota oficial. Entrenamiento: 165 tareas etiquetadas (15 oficiales V2 y 150 inspiradas en los PDF, NO oficiales).",
  descEn:
    "TRKI-II/B2 subtest (SPbSU/Zlatoust, Variant 2): 15 tasks in 6 blocks (4+4+4+1+1+1), 45 minutes. VoiceInput (ru-RU) gives self-assessment, not an official score. Training: 165 labelled tasks (15 official V2 and 150 PDF-inspired, not official).",
  timeLimitMin: 45,
  passingPct: 66,
  officialParts: [
    { part: 1, count: 4 }, { part: 2, count: 4 }, { part: 3, count: 4 },
    { part: 4, count: 1 }, { part: 5, count: 1 }, { part: 6, count: 1 },
  ],
  parts: [1, 2, 3, 4, 5, 6].map((part) => ({
    instruction: `Выполните задания по ситуации. Блок ${part}.`,
    instructionEs: `Realiza las tareas según la situación. Bloque ${part}.`,
    instructionEn: `Do the tasks for the situation. Block ${part}.`,
    questions: B2_SPEAKING_ALL_POOL.filter((q) => q.part === part),
  })),
  officialPool: B2_OFFICIAL_V2_POOLS.speaking,
  pool: B2_SPEAKING_ALL_POOL,
  simulacroCount: 15,
};


// ============================================================
//  CONSTRUCTOR OFICIAL (Fase 1)
//  Una sola variante, en el orden del PDF y con sus cuotas por parte.
//  Nunca toma ítems del banco de entrenamiento: `officialPool` es la
//  única fuente. Si una parte no tiene stock, se usa esa misma parte
//  sin excluir el intento anterior antes que mezclar práctica.
// ============================================================
export function buildOfficialSession(
  subtest: TrkiSubtest,
  excludeIds: string[] = [],
): TrkiQuestion[] {
  const official = subtest.officialPool ?? [];
  const quotas = subtest.officialParts ?? [];
  if (official.length === 0 || quotas.length === 0) return [];
  const ex = new Set(excludeIds);
  const out: TrkiQuestion[] = [];
  for (const quota of quotas) {
    const inPart = official.filter((qq) => (qq.part ?? 0) === quota.part);
    const preferred = (quota.preferredIds ?? [])
      .map((id) => inPart.find((qq) => qq.id === id))
      .filter((qq): qq is TrkiQuestion => Boolean(qq));
    const preferredIds = new Set(preferred.map((qq) => qq.id));
    const ordered = [...preferred, ...inPart.filter((qq) => !preferredIds.has(qq.id))];
    const fresh = ordered.filter((qq) => !ex.has(qq.id));
    out.push(...(fresh.length >= quota.count ? fresh : ordered).slice(0, quota.count));
  }
  return out;
}

// Punto de entrada único del motor para el modo «Симулакро».
// Los niveles sin `officialPool` conservan el muestreo anterior.
export function buildSimulacroSession(
  subtest: TrkiSubtest,
  excludeIds: string[] = [],
): TrkiQuestion[] {
  if (subtest.officialPool && subtest.officialPool.length > 0) {
    return buildOfficialSession(subtest, excludeIds);
  }
  const pool = subtest.pool ?? flattenSubtest(subtest).map((f) => ({ ...f }));
  return samplePoolAvoiding(pool, subtest.simulacroCount ?? Math.min(70, pool.length), excludeIds);
}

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
// se completa con el resto (caso raro con el banco de práctica ampliado).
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
//  Disponibles los cuatro niveles (A1, A2, B1, B2), todos con la Variante 2 oficial.
// ============================================================

export const TRKI_LEVELS: TrkiLevelInfo[] = [
  {
    level: "A1",
    cefrCode: "ТЭУ/А1",
    titleEs: "A1 · ТЭУ — Elemental",
    titleEn: "A1 · TEU — Elementary",
    descEs: "Nivel elemental del ТРКИ. Certificado ТЭУ/А1 (válido 5 años). Симулакро oficial: Variante 2 del PDF СПбГУ/Златоуст, 124 заданий y 160 min en el orden Чтение (30/40), Лексика.Грамматика (70/40), Аудирование (20/30), Письмо (1/30), Говорение (3/20), con las cuotas de cada parte.\n\nLa práctica por categoría usa 947 ítems etiquetados (211 Лексика.Грамматика, 210 Чтение, 200 Аудирование, 161 Письмо, 165 Говорение; 150 ejercicios inspirados en los PDF por cada uno de los cuatro últimos, NO oficiales) y nunca entra en el симулакро. Las claves son orientativas: las matrices del PDF están vacías. Umbral 66% (60% en uno si los otros cuatro llegan a 66%).\n\nПисьмо/Говорение se autoevalúan.",
    descEn: "Elementary TRKI level. TEU/A1 certificate (valid 5 years). Official simulacro: SPbSU/Zlatoust PDF Variant 2, 124 tasks and 160 min in the order Reading (30/40), Vocabulary.Grammar (70/40), Listening (20/30), Writing (1/30), Speaking (3/20), with each part's quota.\n\nCategory practice uses 947 labelled items (211 Vocabulary.Grammar, 210 Reading, 200 Listening, 161 Writing, 165 Speaking; 150 PDF-inspired exercises for each of the last four, not official) and never enters the simulacro. Keys are orientative: the PDF answer matrices are empty. Threshold 66% per subtest (60% tolerated in one if the other four reach 66%).\n\nWriting/Speaking are self-assessed.",
    available: true,
    variants: [
      {
        variant: 2,
        labelEs: "Вариант 2 · oficial",
        labelEn: "Variant 2 · official",
        subtests: [A1_READING_SUBTEST, A1_GRAMMAR_SUBTEST, A1_LISTENING_SUBTEST, A1_WRITING_SUBTEST, A1_SPEAKING_SUBTEST],
      },
    ],
  },
  {
    level: "A2",
    cefrCode: "ТБУ/А2",
    titleEs: "A2 · ТБУ — Básico",
    titleEn: "A2 · TBU — Basic",
    descEs: "Nivel básico del ТРКИ (ТБУ/А2). Симулакро oficial: Variante 2 del PDF СПбГУ/Златоуст, 160 заданий y 205 min en el orden Чтение (30/50), Лексика.Грамматика (100/50), Аудирование (25/30), Письмо (2/50), Говорение (3/25), con las cuotas de cada parte. La práctica por categoría usa 820 ítems etiquetados (160 Лексика.Грамматика, 180 Чтение, 175 Аудирование, 152 Письмо, 153 Говорение; 150 ejercicios inspirados en los PDF por cada uno de los cuatro últimos, NO oficiales) y nunca entra en el симулакро.\n\nLas claves son orientativas: las matrices del PDF están vacías. Umbral 66% (60% en uno si los otros cuatro llegan a 66%). Certificado sin caducidad.\n\nПисьмо/Говорение se autoevalúan.",
    descEn: "Basic TRKI level (TBU/A2). Official simulacro: SPbSU/Zlatoust PDF Variant 2, 160 tasks and 205 min in the order Reading (30/50), Vocabulary.Grammar (100/50), Listening (25/30), Writing (2/50), Speaking (3/25), with each part's quota. Category practice uses 820 labelled items (160 Vocabulary.Grammar, 180 Reading, 175 Listening, 152 Writing, 153 Speaking; 150 PDF-inspired exercises for each of the last four, not official) and never enters the simulacro.\n\nKeys are orientative: the PDF answer matrices are empty. Threshold 66% per subtest (60% tolerated in one if the other four reach 66%). Certificate valid indefinitely.\n\nWriting/Speaking are self-assessed.",
    available: true,
    variants: [
      {
        variant: 2,
        labelEs: "Вариант 2 · oficial",
        labelEn: "Variant 2 · official",
        subtests: [A2_READING_SUBTEST, A2_GRAMMAR_SUBTEST, A2_LISTENING_SUBTEST, A2_WRITING_SUBTEST, A2_SPEAKING_SUBTEST],
      },
    ],
  },
  {
    level: "B1",
    cefrCode: "ТРКИ-I/B1",
    titleEs: "B1 · ТРКИ-I — Certificación I",
    titleEn: "B1 · TRKI-I — Certification I",
    descEs: "Primer nivel de certificación (ТРКИ-I/B1). Симулакро oficial: Variante 2 del PDF СПбГУ/Златоуст, 221 заданий y 265 min en el orden Чтение (20/50), Лексика.Грамматика (165/60), Аудирование (30/35), Письмо (2/60), Говорение (4/60), con las cuotas de cada parte. La práctica por categoría usa 881 ítems etiquetados (225 Лексика.Грамматика, 170 Чтение, 180 Аудирование, 152 Письмо, 154 Говорение; 150 ejercicios inspirados en los PDF por cada uno de los cuatro últimos, NO oficiales) y nunca entra en el симулакро.\n\nLas claves son orientativas: las matrices del PDF están vacías. Umbral 66% (60% en uno si los otros cuatro llegan a 66%). Certificado sin caducidad.\n\nПисьмо/Говорение se autoevalúan.",
    descEn: "First TRKI certification level (TRKI-I/B1). Official simulacro: SPbSU/Zlatoust PDF Variant 2, 221 tasks and 265 min in the order Reading (20/50), Vocabulary.Grammar (165/60), Listening (30/35), Writing (2/60), Speaking (4/60), with each part's quota. Category practice uses 881 labelled items (225 Vocabulary.Grammar, 170 Reading, 180 Listening, 152 Writing, 154 Speaking; 150 PDF-inspired exercises for each of the last four, not official) and never enters the simulacro.\n\nKeys are orientative: the PDF answer matrices are empty. Threshold 66% per subtest (60% tolerated in one if the other four reach 66%). Certificate valid indefinitely.\n\nWriting/Speaking are self-assessed.",
    available: true,
    variants: [
      {
        variant: 2,
        labelEs: "Вариант 2 · oficial",
        labelEn: "Variant 2 · official",
        subtests: [B1_READING_SUBTEST, B1_GRAMMAR_SUBTEST, B1_LISTENING_SUBTEST, B1_WRITING_SUBTEST, B1_SPEAKING_SUBTEST],
      },
    ],
  },
  {
    level: "B2",
    cefrCode: "ТРКИ-II/B2",
    titleEs: "B2 · ТРКИ-II — Certificación II",
    titleEn: "B2 · TRKI-II — Certification II",
    descEs: "Segundo nivel de certificación (ТРКИ-II/B2). Симулакро oficial: Variante 2 del PDF СПбГУ/Златоуст, 218 заданий y 285 min en el orden Чтение (25/60), Лексика.Грамматика (150/90), Аудирование (25/35), Письмо (3/55), Говорение (15/45), con las cuotas de cada parte. La práctica por categoría usa 878 ítems etiquetados (210 Лексика.Грамматика, 175 Чтение, 175 Аудирование, 153 Письмо, 165 Говорение; 150 ejercicios inspirados en los PDF por cada uno de los cuatro últimos, NO oficiales) y nunca entra en el симулакро.\n\nLas claves son orientativas: las matrices del PDF están vacías. Umbral 66% (60% en uno si los otros cuatro llegan a 66%). Certificado sin caducidad.\n\nПисьмо/Говорение se autoevalúan.",
    descEn: "Second TRKI certification level (TRKI-II/B2). Official simulacro: SPbSU/Zlatoust PDF Variant 2, 218 tasks and 285 min in the order Reading (25/60), Vocabulary.Grammar (150/90), Listening (25/35), Writing (3/55), Speaking (15/45), with each part's quota. Category practice uses 878 labelled items (210 Vocabulary.Grammar, 175 Reading, 175 Listening, 153 Writing, 165 Speaking; 150 PDF-inspired exercises for each of the last four, not official) and never enters the simulacro.\n\nKeys are orientative: the PDF answer matrices are empty. Threshold 66% per subtest (60% tolerated in one if the other four reach 66%). Certificate valid indefinitely.\n\nWriting/Speaking are self-assessed.",
    available: true,
    variants: [
      {
        variant: 2,
        labelEs: "Вариант 2 · oficial",
        labelEn: "Variant 2 · official",
        subtests: [B2_READING_SUBTEST, B2_GRAMMAR_SUBTEST, B2_LISTENING_SUBTEST, B2_WRITING_SUBTEST, B2_SPEAKING_SUBTEST],
      },
    ],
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
