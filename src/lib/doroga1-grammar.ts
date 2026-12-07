// ============================================================
//  GRAMÁTICA · Дорога в Россию 1 (элементарный уровень A1)
//  Fuente de verdad: PDF «Дорога в Россию_1_элементарный»
//  (OCR limpio del 18 nov). Cada módulo = 1 урок del libro.
//
//  Estructura por módulo (progresiva, "por parte y luego por completo"):
//    1. subCards   — gramática pura: regla + porqué lógico + tabla + ejemplos
//                    verbatim del PDF + micro-repaso (6 ítems) + hipervínculo
//                    profundo a la teoría de Casos/Aspecto/Conjugación cuando
//                    aporta más que la mini-tabla de la tarjeta (no se re-explica).
//    2. formulas   — Речевые образцы del урок (patrones-fórmula explicados).
//    3. synthesis  — diagrama de flujo visual + 3 cadenas de ensamblaje.
//    4. exercises  — bloques temáticos con tipos variados (choice/fill/match/
//                    order/translate/error/qa), ~18-23 ítems en total.
//
//  Tests/exámenes NO van por урок: van por hito de skill acumulado
//  (al cerrar cada fase). Aquí solo repasos constantes.
//
//  Convención de respuesta: `answer` es el VALOR (string) de la opción
//  correcta, no un índice. El renderer mezcla (shuffle) las opciones en
//  cada montaje, así la posición correcta nunca es fija.
// ============================================================

import { L8_MODULE } from "./doroga1-grammar-l8";
import { L9_MODULE } from "./doroga1-grammar-l9";
import { L10_MODULE } from "./doroga1-grammar-l10";
import { L11_MODULE } from "./doroga1-grammar-l11";
import { L12_MODULE } from "./doroga1-grammar-l12";
import { L13_MODULE } from "./doroga1-grammar-l13";
import { L14_MODULE } from "./doroga1-grammar-l14";
import { L15_MODULE } from "./doroga1-grammar-l15";
import { L1_MODULE } from "./doroga1-grammar-l1";
import { L2_MODULE } from "./doroga1-grammar-l2";
import { L3_MODULE } from "./doroga1-grammar-l3";
import { L4_MODULE } from "./doroga1-grammar-l4";
import { L5_MODULE } from "./doroga1-grammar-l5";
import { L6_MODULE } from "./doroga1-grammar-l6";

export type Fase = "I" | "II" | "III";

export interface Localized {
  es: string;
  en: string;
}

export interface Example {
  ru: string;
  es: string;
  en: string;
}

export interface TableCell {
  label: Localized;
  cells: string[]; // russian forms, one per column
}

export interface GrammarTable {
  caption: Localized;
  headers: Localized[]; // e.g. [Masculino, Femenino, Neutro, Plural]
  rows: TableCell[];
}

export interface MicroCheckItem {
  prompt: Localized;
  ru: string; // sentence with ___
  options: string[];
  answer: string; // correct option VALUE (renderer shuffles order)
  explanation: Localized;
  // Trampa ligera (tarea 7): por qué un distractor es tentador.
  // Se muestra aparte de la explicación, con icono Lightbulb, para
  // que el alumno reconozca el error frecuente que el ítem caza.
  trap?: Localized;
}

// Hipervínculo profundo a una vista de teoría existente.
// kind: "case" (Casos) | "aspect" (Aspectos) | "conjugation" (Conjugación).
// targetId: id del caso / clave de aspecto / ancla de conjugación.
// tab: (solo case) pestaña a abrir dentro de TheoryView.
// anchor: id del bloque al que hacer scroll dentro de la vista.
export interface LinkTheory {
  kind: "case" | "aspect" | "conjugation";
  targetId: string;
  tab?: string;
  anchor?: string;
  label: Localized;
}

// ---- Regla estructurada (escaneable): frase-clave + puntos etiquetados ----
// Sustituye al muro de texto de `rule`: una esencia de una línea y una lista
// de puntos con etiqueta corta (chip de color) + detalle. El renderer prefiere
// `ruleStructured` cuando existe; si no, cae al `rule` plano.
export interface RulePoint {
  tag: Localized; // etiqueta corta: "I спр.", "femenino", "excepción"...
  text: Localized; // detalle conciso: "-ать → -ю -ешь -ет -ем -ете -ют"
}

export interface RuleStructured {
  lead: Localized; // la esencia en una frase
  points: RulePoint[]; // puntos etiquetados (3-6)
}

export interface GrammarSubCard {
  id: string;
  title: Localized;
  rule: Localized; // the rule, plain (fallback si no hay ruleStructured)
  ruleStructured?: RuleStructured; // regla escaneable: frase-clave + puntos etiquetados
  why: Localized; // the logical reason (texto plano, fallback)
  whyStructured?: RuleStructured; // "Por qué" escaneable: esencia (lead) + puntos
    // etiquetados (Patrón / Lógica / Trampa). El renderer prefiere esto sobre
    // el `why` plano cuando existe; condensa el muro de texto en bloques.
  table?: GrammarTable;
  examples: Example[];
  microCheck: MicroCheckItem[];
  // Hipervínculo a teoría existente. Solo cuando la teoría aporta MÁS
  // que la mini-tabla de la tarjeta (declinación completa, excepciones,
  // conjugación de todos los verbos...). Si la tarjeta ya lo muestra,
  // NO se pone link (sería redundante).
  linkTheory?: LinkTheory;
}

export interface FormulaCard {
  id: string;
  title: Localized;
  patternRu: string; // e.g. "Мне нравится + {что? sg}"
  pattern: Localized;
  slots: Localized[]; // what each slot expects
  examples: Example[];
  linkTheory?: LinkTheory;
}

// ---- Synthesis: diagrama de flujo visual + cadenas de ensamblaje ----
export type Tone = "amber" | "sky" | "emerald" | "rose" | "violet" | "cyan" | "lime" | "orange" | "fuchsia";

export interface FlowStage {
  id: string;
  role: Localized; // "Sustantivo (base)"
  ru: string; // "дом"
  gloss: Localized; // "casa"
  note?: Localized; // aclaración lateral
  tone: Tone;
}

// Rol gramatical para la fórmula coloreada (Bloque A) y el ejemplo
// coloreado (Bloque B). Cada rol se mapea a un Tone existente, así
// reutilizamos la paleta TONE_CLS del grammar-module.
export type GrammarRole = "noun" | "adj" | "dem" | "verb" | "connector" | "pron" | "num" | "prep" | "adv";

export const ROLE_TONE: Record<GrammarRole, Tone> = {
  noun: "amber",
  adj: "sky",
  dem: "emerald",
  verb: "rose",
  connector: "violet",
  pron: "cyan",
  num: "lime",
  prep: "orange",
  adv: "fuchsia",
};

// ---- Algoritmo de decisión (5 pasos numerados con ramas y validación) ----
export interface AlgorithmBranch {
  id: string;
  label: Localized;            // "Gusto" / "Precio"
  leadsTo: Localized;          // "→ paso 3 con verbo «нравиться»"
}

export interface AlgorithmStep {
  id: string;
  num: number;                 // 1..5
  question: Localized;         // "¿Qué quiero expresar?"
  guidance: Localized;         // explicación del paso
  branches?: AlgorithmBranch[];// ramas condicionales (opcional)
  validation: Localized;       // "✓ Si la cosa es plural → нравятся"
}

export interface Algorithm {
  title: Localized;
  intro: Localized;            // caption breve bajo el título
  steps: AlgorithmStep[];      // 5 pasos
}

// ---- Bloque A (fórmula coloreada, SIN ejemplo) + Bloque B (ejemplo coloreado) ----
export interface FormulaSlot {
  role: GrammarRole;
  label: Localized;            // "Sustantivo" — solo rol, sin palabra
  symbol?: string;             // "+" o "→" entre piezas
}

export interface FormulaPiece {
  role: GrammarRole;
  ru: string;                  // "дом" / "новый" / "этот" / "нравится" / "потому что"
  gloss: Localized;            // glosa corta
}

export interface FormulaBlock {
  slots: FormulaSlot[];        // Bloque A: fórmula coloreada sin ejemplo
  message: Localized;          // "Cada pieza encaja con la anterior por…"
  example: FormulaPiece[];     // Bloque B: ejemplo coloreado que rellena la fórmula
  exampleGloss: Localized;     // traducción completa del ejemplo
}

// ---- Cadena de ensamblaje con nivel de dificultad ----
export type DifficultyLevel = "basic" | "medium" | "advanced";

export interface BuildChain {
  id: string;
  title: Localized;
  level: DifficultyLevel;      // nivel de dificultad (badge visible)
  steps: { ru: string; es: string; en: string }[];
  // Ejemplo coloreado estilo Bloque B: la frase final de la cadena
  // descompuesta en piezas con su rol gramatical y color. Opcional.
  coloredExample?: FormulaPiece[];
  coloredExampleGloss?: Localized; // traducción del ejemplo coloreado
}

export interface SynthesisCard {
  title: Localized;
  paragraphs: Localized[]; // each = one idea (3-5 frases)
  // Algoritmo de decisión numerado (tarea 3). Opcional para módulos
  // donde no aplique un árbol de decisión explícito.
  algorithm?: Algorithm;
  // Fórmula coloreada en dos bloques (tarea 4): Bloque A sin ejemplo +
  // mensaje + Bloque B con ejemplo coloreado. Sustituye a flowStages/flowNote
  // cuando está presente.
  formulaBlock?: FormulaBlock;
  // Legacy: pipeline lineal con ejemplo incluido. Se conserva para módulos
  // que aún no migran a formulaBlock.
  flowStages?: FlowStage[];
  flowNote?: Localized;
  buildChains: BuildChain[]; // 3 niveles: básico / intermedio / avanzado
}

// ---- Exercises: bloques temáticos con tipos mixtos ----
export interface ChoiceItem {
  id: string;
  context: Localized;
  sentenceRu: string; // with ___
  sentence: Localized;
  options: string[];
  answer: string; // correct option VALUE
  explanation: Localized;
}

export interface FillItem {
  id: string;
  ruTemplate: string; // with ___
  answer: string;
  hint: Localized;
  options: string[]; // selectable bank
}

export interface MatchItem {
  id: string;
  adjRu: string; // base form shown
  nounRu: string;
  gender: "m" | "f" | "n" | "pl";
  gloss: Localized;
}

export interface OrderItem {
  id: string;
  words: string[];
  sentence: Localized;
}

export interface TranslateItem {
  id: string;
  es: string; // prompt
  answer: string; // correct Russian
  accept?: string[]; // alternative accepted forms
  hint?: Localized;
}

export interface ErrorItem {
  id: string;
  sentenceRu: string; // contains the error
  errorWord: string; // wrong word
  fixWord: string; // correct word
  explanation: Localized;
}

export interface QaMatchItem {
  id: string;
  qRu: string;
  aRu: string;
  qGloss: Localized;
  aGloss: Localized;
}

export type MixedExercise =
  | ({ kind: "choice" } & ChoiceItem)
  | ({ kind: "fill" } & FillItem)
  | ({ kind: "match" } & MatchItem)
  | ({ kind: "order" } & OrderItem)
  | ({ kind: "translate" } & TranslateItem)
  | ({ kind: "error" } & ErrorItem)
  | ({ kind: "qa" } & QaMatchItem);

export interface ExerciseTheme {
  id: string;
  title: Localized;
  desc: Localized;
  items: MixedExercise[];
}

export interface ExerciseSet {
  themes: ExerciseTheme[];
}

// ---- Repaso del урок · 10 ejercicios progresivos con trampas ----
// Estandarizado: cada урок lleva un repaso de exactamente 10 ítems
// ---- Test del урок · 35 preguntas progresivas, solo escritura ----
// Mini-test cerrado: 35 ítems de respuesta libre (teclado, sin opciones),
// ordenados por dificultad creciente. Al entrar, el resto del contenido
// se nubla (modo focus) para impedir hacer trampa. No se muestran las
// respuestas durante el test; al final se entrega un diagnóstico con
// puntaje, áreas a reforzar (por categoría) y correcciones por error.
export type ReviewDifficulty = "easy" | "medium" | "hard";

// Categoría gramatical que cada pregunta evalúa. Sirve para agrupar los
// fallos al final y decirle al alumno qué reforzar.
export type TestCategory =
  | "adj"          // adjetivo: concordancia género/número
  | "dem"          // demostrativo: этот/эта/это/эти
  | "like"         // gusto: Мне нравится/нравятся
  | "price"        // precio: Сколько стоит/стоят
  | "connector"    // что / потому что / поэтому
  | "spelling"     // regla ortográfica ш→ий, -ой tras ш/ж/щ/ч/к/г/х; II спряжение -ишь/-ит
  | "order"        // orden de palabras (atributivo vs predicativo, principal+subordinada)
  | "conjugation"  // conjugación verbal (I/II спряжение, presente)
  | "acc"          // L8: acusativo (objeto directo, sustantivos y pronombres)
  | "sya"          // L8: partícula -СЯ (reflexivos, учить/учиться)
  | "neg"          // L8: pronombres negativos НИКОГО / НИЧЕГО
  | "love"         // L8: ЛЮБИТЬ + infinitivo
  | "modal"        // L8: ГДЕ МОЖНО / НЕЛЬЗЯ + infinitivo
  // ---- Урок 9 ----
  | "past"         // L9: pasado (был/была/было/были, verbos en -л)
  | "motion"       // L9: verbos de movimiento идти/ехать/ходить/ездить
  | "dir"          // L9: acusativo de dirección (В/НА + acusativo)
  | "time"         // L9: tiempos del día (утром/днём/вечером/ночью) y la hora
  | "where"        // L9: «Где ты был?» — pasado de БЫТЬ + lugar
  // ---- Урок 10 ----
  | "instr"        // L10: declinación del instrumental (formas aisladas, -ом/-ой/-ем/-ей)
  | "transport"    // L10: НА + instrumental (transporte: на автобусе, на метро)
  | "company"      // L10: С + instrumental (compañía: с другом, с сестрой)
  | "predicate"    // L10: БЫТЬ en pasado + instrumental (был студентом)
  | "profession"   // L10: РАБОТАТЬ + instrumental (работает врачом)
  // ---- Урок 11 ----
  | "aspect"       // L11: elección НСВ vs СВ (proceso vs resultado)
  | "perf"         // L11: pasado perfectivo СВ (прочитал / прочитала / написала)
  | "clock"        // L11: la hora (час / часа / часов, половина, четверть, без)
  | "already"      // L11: уже / ещё не (con perfectivo)
  // ---- Урок 12 ----
  | "gen"          // L12: caso genitivo (родительный падеж): declinación m/f/n
  | "poss"         // L12: posesión «У меня есть / нет» (+ pronombres genitivos)
  | "quant"        // L12: cantidad con numerales (2 окна, 5 окон) + много/мало/сколько
  // ---- Урок 13 ----
  | "future"       // L13: futuro (НСВ буду+inf / СВ simple прочитаю)
  | "age"          // L13: edad «Мне 20 лет» (dativo + numeral + год/года/лет)
  | "dat"          // B2-L4: дательный падеж (destinatario, necesidad, dirección к кому?, lugar по + Д., tema)
  // ---- Урок 14 ----
  | "subord"       // L14: subordinadas temporales «когда» + «если/потому что»
  | "routine"      // L14: presente habitual + rutina (обычно, каждый день, по вечерам)
  // ---- Урок 1 (Fase I) ----
  | "eto"          // L1: конструкция «Это» (Это Иван / Это Анна? / Это не...)
  | "pron3"        // L1: местоимения 3.ª лица (он/она/оно/они)
  | "alphabet"     // L1: alfabeto cirílico, letras y sonidos (гласные, согласные, ИК-1/ИК-3)
  | "greeting"     // L1: saludos, presentación, fórmulas sociales (Здравствуйте, Привет, Меня зовут)
  // ---- Урок 2 (Fase I) ----
  | "gender"       // L2: род существительных (m/f/n por terminación: cons/-й→m, -а/-я→f, -о/-е/-мя→n)
  | "animacy"      // L2: одушевл./неодушевл.; pregunta «Кто?» (animados) vs «Что?» (inanimados)
  // ---- Урок 3 (Fase I) ----
  | "posspron"     // L3: притяжательные местоимения (мой/твой/наш/ваш declinables + его/её/их invariables)
  | "pron1"        // L3: личные местоимения 1./2.ª лица (я/ты/мы/вы) + oposición tú/usted (ты/вы)
  | "conj"         // L3: союз «А» (contrastivo/secuencial) vs «И» (copulativo)
  // ---- Урок 4 (Fase I) ----
  | "imperative"   // L4: императив (Дай(те)! / Скажи(те)!); -й/-йте, oposición tú/usted
  // ---- Урок 5 (Fase I) ----
  | "plural"       // L5: множ. число существительных (-ы/-и/-а/-я) + правило после к,г,х,ж,ш,щ,ч
  // ---- Дорога в Россию 2 (базовый, B1) ----
  | "prep"         // B2-L1: предложный падеж (О ком?/О чём? — рассказывать о, мечтать об, помнить о)
  | "ord"          // B2-L1: порядковые числительные + годы (в 1985 году, какой год?)
  | "kotoryj"      // B2-L1..L5: относительное «который» (declinado por función: в/на/о + котором/которой/которых)
  | "svoj"         // B2-L1..L5: reflexivo «свой» (3.ª persona: о своём/о своей/о своих; vs его/её/их)
  | "comp"         // B2-L3: степени сравнения (быстрее, самый быстрый, более интересный)
  | "motionpref"   // B2-L4: приставки движения (прийти, уйти, войти, выйти, прилететь...)
  | "participle"   // B2-L5: причастия действительные/страдательные (читающий, прочитанный)
  | "gerund"       // B2-L5: деепричастия НСВ/СВ (читая, прочитав)
  | "cond"         // B2-L6: условное наклонение (если бы + прошл., хотелось бы)
  | "reported"     // B2-L6: косвенная речь (Он сказал, что…)
  // ---- Дорога в Россию 3 (сертификационный, B2 / ТРКИ-2) ----
  | "passive"      // B3-L1: актив/пассив конструкции (НСВ -ся «изучается» + СВ краткие причастия «был основан» + агент Т.(5))
  // ---- Урок 4 (Fase III) ----
  | "comparative"  // B3-L4: сравнительная степень (-ее/-е + mutaciones consonánticas + более + irregulares лучше/хуже)
  | "superlative"  // B3-L4: превосходная степень (simple -ейший/-айший + compuesta самый + наи-)
  | "full-short"   // B3-L4: полная/краткая форма (определение vs сказуемое + régimen чем?5/кому?3)
  | "attribute"    // B3-L4: определительные отношения (Таблица 3: 10 vías de «какой?» + casos/preposiciones)
  | "relative"     // B3-L4: relativas который (caso por función) + где/куда/откуда/когда
  | "correlative"; // B3-L4: конструкция чем...тем... (proporcionalidad en сложное предложение)

export interface TestQuestion {
  id: string;
  difficulty: ReviewDifficulty;
  category: TestCategory;
  prompt: Localized;        // enunciado (es/en): qué escribir
  answer: string;           // respuesta correcta en ruso
  accept?: string[];        // variantes aceptadas (normalizadas: minúsculas, sin puntuación final, ё→е)
  trap?: Localized;         // corrección que se muestra al final si se falla
  // Para preguntas de «ordenar» (category: "order"): lista de palabras en el
  // orden CORRECTO. El renderer las muestra BARAJADAS (nunca en este orden),
  // para que el alumno deba reconstruir la frase en lugar de copiarla.
  words?: string[];
}

export interface LessonTest {
  title: Localized;
  desc: Localized;
  questions: TestQuestion[]; // 35, ordenadas por dificultad
}

export interface DorogaModule {
  id: string; // "l7" / "b2-l1" / "b3-l1"
  book: 1 | 2 | 3; // 1 = Дорога в Россию 1 (элементарный A1); 2 = Дорога в Россию 2 (базовый B1); 3 = Дорога в Россию 3 (сертификационный B2 / ТРКИ-2)
  lesson: number; // 7
  fase: Fase;
  urokTitleRu: string; // verbatim «Речевые образцы» heading from the PDF (título, solo ruso)
  urokTitleEs: string; // traducción al español del речевой образец (subtítulo)
  skill: Localized; // skill acquired
  requires: string[]; // module ids (prerrequisitos)
  subCards: GrammarSubCard[];
  formulas: FormulaCard[];
  synthesis: SynthesisCard;
  exercises: ExerciseSet;
  // Test del урок (35 preguntas progresivas, solo escritura, modo focus).
  // Opcional: los módulos que aún no lo tengan caen al ExerciseBlock temático.
  lessonTest?: LessonTest;
}

// ============================================================
//  FASE II · УРОК 7 — «Сколько стоит? Мне нравится…»
//  PDF: «Дорога в Россию 1», Урок 7 (págs. 96–144 del libro).
//  Грамматический материал del урок (verbatim del índice del PDF):
//    • Имя прилагательное, согласование прилагательных с существительными
//      в роде и числе.
//    • Указательные местоимения (этот, эта, это, эти).
//    • Конструкция «Мне (тебе, вам) нравится…». «Сколько стоит…?»
//    • Сложное предложение с придаточным изъяснительным и с союзом ЧТО.
//    • Сложное предложение с союзом ПОТОМУ ЧТО.
// ============================================================

export const L7_MODULE: DorogaModule = {
  id: "l7",
  book: 1,
  lesson: 7,
  fase: "II",
  urokTitleRu: "Сколько стоит? Мне нравится…",
  urokTitleEs: "¿Cuánto cuesta? Me gusta…",
  skill: {
    es: "Describir con adjetivos concordando género y número: новый/новая/новое/новые (-ый/-ая/-ое/-ые), y preguntar qué tipo con какой?/какая?.\nSeñalar con el demostrativo этот/эта/это/эти.\nExpresar gustos con la estructura dativa «Мне нравится…» (y negativo «Мне не нравится»).\nPreguntar y decir el precio: «Сколько стоит?» + numerales.\nConectar ideas con «что» (que) y «потому что» (porque).",
    en: "Describe with adjectives agreeing in gender and number: новый/новая/новое/новые (-ый/-ая/-ое/-ые), and ask what kind with какой?/какая?.\nPoint with the demonstrative этот/эта/это/эти.\nExpress likes with the dative structure «Мне нравится…» (and negative «Мне не нравится»).\nAsk and state the price: «Сколько стоит?» + numerals.\nLink ideas with «что» (that) and «потому что» (because).",
  },
  requires: ["l2", "l5"], // género/animacidad (L2) + plural & I спряжение (L5)

  // ---------- 1. SUB-TARJETAS DE GRAMÁTICA PURA ----------
  subCards: [
    // ---- 1.1 Adjetivos: concordancia género/número ----
    {
      id: "l7-adj",
      ruleStructured: {
        lead: { es: "El adjetivo copia el género y el número del sustantivo.", en: "The adjective copies the noun's gender and number." },
        points: [
          { tag: { es: "masculino", en: "masculine" }, text: { es: "-ый / -ой (raíz dura: новый)", en: "-ый / -ой (hard stem: новый)" } },
          { tag: { es: "femenino", en: "feminine" }, text: { es: "-ая (новая)", en: "-ая (новая)" } },
          { tag: { es: "neutro", en: "neuter" }, text: { es: "-ое (новое)", en: "-ое (новое)" } },
          { tag: { es: "plural", en: "plural" }, text: { es: "-ые (новые)", en: "-ые (новые)" } },
          { tag: { es: "raíz blanda", en: "soft stem" }, text: { es: "-ий / -яя / -ее / -ие (синий, синяя...)", en: "-ий / -яя / -ее / -ие (синий, синяя...)" } },
          { tag: { es: "tras ш/ж/щ/ч/г/к/х", en: "after ш/ж/щ/ч/г/к/х" }, text: { es: "-ий / -ая / -ое / -ие (хороший)", en: "-ий / -ая / -ое / -ие (хороший)" } },
        ],
      },
      title: {
        es: "Adjetivos: concordancia en género y número",
        en: "Adjectives: gender and number agreement",
      },
      rule: {
        es: "El adjetivo ruso concuerda en género y número con el sustantivo al que modifica. Para el masculino, femenino, neutro y plural hay terminaciones propias: en nominativo son -ый/-ой (m), -ая (f), -ое (n), -ые (pl) para raíz dura; -ий (m), -яя (f), -ее (n), -ие (pl) para raíz blanda.",
        en: "A Russian adjective agrees in gender and number with the noun it modifies. Each gender/number has its own ending: in the nominative, hard-stem endings are -ый/-ой (m), -ая (f), -ое (n), -ые (pl); soft-stem endings are -ий (m), -яя (f), -ее (n), -ие (pl).",
      },
      why: {
        es: "La concordancia del adjetivo ruso es tu concordancia del adjetivo español, sin más. Tú dices «estoy cansado» si eres hombre y «estoy cansada» si eres mujer; «un libro nuevo» y «una casa nueva»; «buenos amigos» y «buenas amigas». El adjetivo español cambia de terminación con el género y el número del sustantivo. El ruso hace exactamente lo mismo: «новый дом» (m), «новая машина» (f), «новое пальто» (n), «новые дома» (pl). Mismo trabajo cognitivo, cuatro terminaciones, mismas preguntas «какой? какая? какое? какие?».\n\nLo inevitable es que el ruso, al carecer de artículos, le da al adjetivo el peso que en español comparte con «el/la/los/las». En español «la casa nueva» marca el femenino dos veces: en «la» y en «nueva». El ruso no tiene «la», así que la marca vive solo en la terminación del adjetivo. Y por eso necesita el neutro: donde el español dice «lo nuevo» con artículo neutro, el ruso usa la terminación -ое («новое пальто»). Tu «cansado/cansada» promocionado a sistema de cuatro formas.",
        en: "Russian adjective agreement is your Spanish adjective agreement, nothing more. You say 'estoy cansado' if you're a man and 'estoy cansada' if you're a woman; 'un libro nuevo' and 'una casa nueva'; 'buenos amigos' and 'buenas amigas'. The Spanish adjective changes its ending with the noun's gender and number. Russian does exactly the same: 'новый дом' (m), 'новая машина' (f), 'новое пальто' (n), 'новые дома' (pl). Same cognitive job, four endings, same questions 'какой? какая? какое? какие?'.\n\nThe inevitable part is that Russian, lacking articles, gives the adjective the weight Spanish shares with 'el/la/los/las'. In Spanish 'la casa nueva' marks feminine twice: in 'la' and in 'nueva'. Russian has no 'la', so the mark lives only in the adjective's ending. And that is why it needs the neuter: where Spanish says 'lo nuevo' with a neuter article, Russian uses the ending -ое ('новое пальто'). Your 'cansado/cansada' promoted to a four-form system.",
      },
      table: {
        caption: {
          es: "Paradigma del adjetivo en nominativo (raíz dura y blanda)",
          en: "Adjective paradigm in the nominative (hard and soft stems)",
        },
        headers: [
          { es: "Pregunta", en: "Question" },
          { es: "Masculino", en: "Masculine" },
          { es: "Femenino", en: "Feminine" },
          { es: "Neutro", en: "Neuter" },
          { es: "Plural", en: "Plural" },
        ],
        rows: [
          {
            label: { es: "Interrogativo", en: "Interrogative" },
            cells: ["какой?", "какая?", "какое?", "какие?"],
          },
          {
            label: { es: "Raíz dura", en: "Hard stem" },
            cells: ["новый", "новая", "новое", "новые"],
          },
          {
            label: { es: "Raíz blanda", en: "Soft stem" },
            cells: ["синий", "синяя", "синее", "синие"],
          },
          {
            label: { es: "Tras г/к/х, ж/ш/щ/ч", en: "After г/к/х, ж/ш/щ/ч" },
            cells: ["хороший", "хорошая", "хорошее", "хорошие"],
          },
          {
            label: { es: "Acento en la desinencia", en: "Stress on ending" },
            cells: ["большой", "большая", "большое", "большие"],
          },
        ],
      },
      examples: [
        { ru: "Это новый дом.", es: "Esta es una casa nueva.", en: "This is a new house." },
        { ru: "Это новая машина.", es: "Este es un coche nuevo.", en: "This is a new car." },
        { ru: "Это новое пальто.", es: "Este es un abrigo nuevo.", en: "This is a new coat." },
        { ru: "Это новые друзья.", es: "Estos son amigos nuevos.", en: "These are new friends." },
        { ru: "— Какой это дом? — Это большой новый дом.", es: "— ¿Qué casa es? — Es una casa nueva y grande.", en: "— What kind of house is it? — It's a big new house." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa con el sustantivo.", en: "Complete with the noun." },
          ru: "Это новое ___.",
          options: ["письмо", "письма", "письму", "письмом"],
          answer: "письмо",
          explanation: {
            es: "«письмо» es neutro, sing.; «новое» ya está en neutro, así que el sustantivo concuerda en neutro sing. → «новое письмо».",
            en: "'письмо' is neuter, singular; 'новое' is already neuter, so the noun agrees in neut. sg. → 'новое письмо'.",
          },
          trap: {
            es: "Trampa: «письма» es el PLURAL (las cartas), «письму» es dativo, «письмом» es instrumental. Solo «письмо» es nominativo neutro sing.",
            en: "Trap: 'письма' is the PLURAL (the letters), 'письму' is dative, 'письмом' is instrumental. Only 'письмо' is neuter singular nominative.",
          },
        },
        {
          prompt: { es: "Elige el adjetivo que concuerda.", en: "Pick the adjective that agrees." },
          ru: "Это ___ книга.",
          options: ["интересная", "интересный", "интересное", "интересные"],
          answer: "интересная",
          explanation: {
            es: "«книга» es femenino sing. → terminación -ая: «интересная книга».",
            en: "'книга' is feminine sg. → ending -ая: 'интересная книга'.",
          },
          trap: {
            es: "Trampa: «интересный» (-ый) es masculino; «интересное» (-ое) es neutro. Para femenino solo sirve -ая. El adjetivo copia el género del sustantivo.",
            en: "Trap: 'интересный' (-ый) is masculine; 'интересное' (-ое) is neuter. For feminine only -ая works. The adjective copies the noun's gender.",
          },
        },
        {
          prompt: { es: "Elige el adjetivo que concuerda.", en: "Pick the adjective that agrees." },
          ru: "Это ___ журналы.",
          options: ["новые", "новый", "новая", "новое"],
          answer: "новые",
          explanation: {
            es: "Plural → terminación -ые: «новые журналы».",
            en: "Plural → ending -ые: 'новые журналы'.",
          },
          trap: {
            es: "Trampa: «новый» es m sg., «новая» es f sg., «новое» es n sg. El plural SIEMPRE es -ые sin importar el género del singular.",
            en: "Trap: 'новый' is m sg., 'новая' is f sg., 'новое' is n sg. The plural is ALWAYS -ые regardless of the singular gender.",
          },
        },
        {
          prompt: { es: "Elige el adjetivo que concuerda.", en: "Pick the adjective that agrees." },
          ru: "Это ___ словарь.",
          options: ["новый", "новая", "новое", "новые"],
          answer: "новый",
          explanation: {
            es: "«словарь» es masc. sing. → -ый: «новый словарь».",
            en: "'словарь' is masc. sg. → -ый: 'новый словарь'.",
          },
          trap: {
            es: "Trampa: «словарь» acaba en -рь (signo blando) pero es MASCULINO, no femenino. El signo blando no implica género: «словарь» (m), «дверь» (f), «мышь» (f). Hay que memorizarlo.",
            en: "Trap: 'словарь' ends in -рь (soft sign) but is MASCULINE, not feminine. The soft sign doesn't imply gender: 'словарь' (m), 'дверь' (f), 'мышь' (f). It must be memorized.",
          },
        },
        {
          prompt: { es: "Elige el adjetivo que concuerda.", en: "Pick the adjective that agrees." },
          ru: "Это ___ журнал.",
          options: ["хороший", "хорошый", "хорошая", "хорошие"],
          answer: "хороший",
          explanation: {
            es: "Raíz con «ш»: el m no lleva -ый sino -ий → «хороший журнал».",
            en: "Stem with 'ш': m takes -ий not -ый → 'хороший журнал'.",
          },
          trap: {
            es: "TRAMPA ORTOGRÁFICA: «хорошый» NO existe — tras ш, щ, ж, ч, к, г, х la -ый masculina se escribe -ий (aunque suene igual). Es un error visual muy frecuente.",
            en: "SPELLING TRAP: 'хорошый' does NOT exist — after ш, щ, ж, ч, к, г, х the masculine -ый is written -ий (though it sounds the same). It's a very common visual error.",
          },
        },
        {
          prompt: { es: "Elige el adjetivo que concuerda.", en: "Pick the adjective that agrees." },
          ru: "Это ___ город.",
          options: ["большой", "большый", "большая", "большие"],
          answer: "большой",
          explanation: {
            es: "Acento en la desinencia → el m. duro acaba en -ой (no -ый): «большой город».",
            en: "Stress on the ending → masc. hard ends in -ой (not -ый): 'большой город'.",
          },
          trap: {
            es: "Trampa doble: (1) «большый» no existe (misma regla que «хороший»: ш → -ий/-ой). (2) Cuando el acento cae en la desinencia, el masculino duro es -ой, no -ый. «большой» junta las dos reglas.",
            en: "Double trap: (1) 'большый' doesn't exist (same rule as 'хороший': ш → -ий/-ой). (2) When stress falls on the ending, the hard masculine is -ой, not -ый. 'большой' combines both rules.",
          },
        },
      ],
      linkTheory: {
        kind: "case",
        targetId: "nominative",
        tab: "adjetivos",
        anchor: "adj-endings-nominative",
        label: { es: "Ver tabla completa de adjetivos en Teoría", en: "See full adjective table in Theory" },
      },
    },

    // ---- 1.2 Demostrativos этот/эта/это/эти ----
    {
      id: "l7-dem",
      ruleStructured: {
        lead: { es: "«этот / эта / это / эти» concuerda en género y número con el sustantivo, como el adjetivo.", en: "'этот / эта / это / эти' agrees with the noun in gender and number, like the adjective." },
        points: [
          { tag: { es: "masculino", en: "masculine" }, text: { es: "этот дом", en: "этот дом" } },
          { tag: { es: "femenino", en: "feminine" }, text: { es: "эта машина", en: "эта машина" } },
          { tag: { es: "neutro", en: "neuter" }, text: { es: "это окно", en: "это окно" } },
          { tag: { es: "plural", en: "plural" }, text: { es: "эти дома", en: "эти дома" } },
          { tag: { es: "ojo", en: "note" }, text: { es: "«Это Иван» (presentación) es fijo; «этот парк» señala un objeto concreto.", en: "'Это Иван' (presentation) is fixed; 'этот парк' points to a specific object." } },
        ],
      },
      title: {
        es: "Pronombres demostrativos: этот / эта / это / эти",
        en: "Demonstrative pronouns: этот / эта / это / эти",
      },
      rule: {
        es: "El demostrativo «este/esta/esto/estos» concuerda en género y número con el sustantivo, igual que el adjetivo: этот (m), эта (f), это (n), эти (pl).",
        en: "The demonstrative 'this/these' agrees in gender and number with the noun, just like an adjective: этот (m), эта (f), это (n), эти (pl).",
      },
      why: {
        es: "Los demostrativos rusos funcionan como los españoles, terminación por terminación: «этот» = «este» (m), «эта» = «esta» (f), «это» = «esto» (n), «эти» = «estos» (pl). Tú dices «este parque», «esta chica», «estos amigos» y el demostrativo copia el género y el número del sustantivo; el ruso hace lo mismo: «этот парк», «эта девушка», «эти друзья». Mismo mecanismo, mismas cuatro formas, misma concordancia.\n\nLo inevitable es el doble rostro de «это». En español tienes «esto» invariable para presentar («esto es una casa», «este es Juan»), sin concordar. El ruso tiene exactamente eso: «Это Иван» es fijo, presenta, no concuerda. Pero cuando SEÑALAS un objeto concreto, el español pasa a «este parque» (concordando) y el ruso a «этот парк» (concordando). La trampa es decir «это парк» cuando querés «этот парк»: como decir «esto parque» en vez de «este parque». Misma frontera presentación/señal en las dos lenguas.",
        en: "Russian demonstratives work like the Spanish ones, ending by ending: 'этот' = 'este' (m), 'эта' = 'esta' (f), 'это' = 'esto' (n), 'эти' = 'estos' (pl). You say 'este parque', 'esta chica', 'estos amigos' and the demonstrative copies the noun's gender and number; Russian does the same: 'этот парк', 'эта девушка', 'эти друзья'. Same mechanism, same four forms, same agreement.\n\nThe inevitable part is the double face of 'это'. In Spanish you have invariable 'esto' to present ('esto es una casa', 'este es Juan'), with no agreement. Russian has exactly that: 'Это Иван' is fixed, it presents, it doesn't agree. But when you POINT at a concrete object, Spanish switches to 'este parque' (agreeing) and Russian to 'этот парк' (agreeing). The trap is saying 'это парк' when you mean 'этот парк': like saying 'esto parque' instead of 'este parque'. Same presentation/pointing frontier in both languages.",
      },
      table: {
        caption: {
          es: "Demostrativo en nominativo + sustantivo + adjetivo",
          en: "Demonstrative in the nominative + noun + adjective",
        },
        headers: [
          { es: "Género/Número", en: "Gender/Number" },
          { es: "Demostrativo", en: "Demonstrative" },
          { es: "Ejemplo", en: "Example" },
        ],
        rows: [
          { label: { es: "Masculino", en: "Masculine" }, cells: ["этот", "этот старый парк"] },
          { label: { es: "Femenino", en: "Feminine" }, cells: ["эта", "эта красивая девушка"] },
          { label: { es: "Neutro", en: "Neuter" }, cells: ["это", "это хорошее письмо"] },
          { label: { es: "Plural", en: "Plural" }, cells: ["эти", "эти новые дома"] },
        ],
      },
      examples: [
        { ru: "Мне нравится этот синий карандаш.", es: "Me gusta este lápiz azul.", en: "I like this blue pencil." },
        { ru: "Мне нравится эта хорошая книга.", es: "Me gusta este buen libro.", en: "I like this good book." },
        { ru: "Мне нравятся эти дорогие часы.", es: "Me gustan estos relojes caros.", en: "I like these expensive watches." },
        { ru: "Это дешёвое пальто.", es: "Este es un abrigo barato.", en: "This is a cheap coat." },
      ],
      microCheck: [
        {
          prompt: { es: "Elige el demostrativo que concuerda.", en: "Pick the demonstrative that agrees." },
          ru: "Мне нравится ___ большая комната.",
          options: ["эта", "этот", "это", "эти"],
          answer: "эта",
          explanation: {
            es: "«комната» es femenino → «эта большая комната».",
            en: "'комната' is feminine → 'эта большая комната'.",
          },
          trap: {
            es: "Trampa: «комната» acaba en -а → podría confundirse con neutro «это», pero los sustantivos en -а son FEMENINOS. El demostrativo copia el género: «эта».",
            en: "Trap: 'комната' ends in -а → could be confused with neuter 'это', but nouns in -а are FEMININE. The demonstrative copies the gender: 'эта'.",
          },
        },
        {
          prompt: { es: "Elige el demostrativo que concuerda.", en: "Pick the demonstrative that agrees." },
          ru: "Мне нравятся ___ интересные люди.",
          options: ["эти", "этот", "эта", "это"],
          answer: "эти",
          explanation: {
            es: "«люди» es plural → «эти интересные люди».",
            en: "'люди' is plural → 'эти интересные люди'.",
          },
          trap: {
            es: "Trampa: «люди» es el plural irregular de «человек» (persona). No aparece en singular aquí: va siempre con «эти» + adjetivo en -ые.",
            en: "Trap: 'люди' is the irregular plural of 'человек' (person). It doesn't appear in singular here: it always goes with 'эти' + adjective in -ые.",
          },
        },
        {
          prompt: { es: "Elige el demostrativo que concuerda.", en: "Pick the demonstrative that agrees." },
          ru: "Мне нравится ___ синий карандаш.",
          options: ["этот", "эта", "это", "эти"],
          answer: "этот",
          explanation: {
            es: "«карандаш» es masculino → «этот синий карандаш».",
            en: "'карандаш' is masculine → 'этот синий карандаш'.",
          },
          trap: {
            es: "Trampa: «карандаш» acaba en -ш (consonante con signo blando) y podría parecer neutro «это», pero es MASCULINO. Los sustantivos en consonante + ш/ж/ч/щ suelen ser masculinos.",
            en: "Trap: 'карандаш' ends in -ш (consonant with soft sign) and might seem neuter 'это', but it's MASCULINE. Nouns ending in consonant + ш/ж/ч/щ are usually masculine.",
          },
        },
        {
          prompt: { es: "Elige el demostrativo que concuerda.", en: "Pick the demonstrative that agrees." },
          ru: "Мне нравится ___ новое пальто.",
          options: ["это", "этот", "эта", "эти"],
          answer: "это",
          explanation: {
            es: "«пальто» es neutro → «это новое пальто».",
            en: "'пальто' is neuter → 'это новое пальто'.",
          },
          trap: {
            es: "Trampa: «пальто» es un extranjerismo indeclinable (no cambia de forma). Acaba en -о, así que es NEUTRO, no masculino «этот». El demostrativo sí declina: «это пальто», «нет этого пальто».",
            en: "Trap: 'пальто' is an indeclinable loanword (doesn't change form). It ends in -о, so it's NEUTER, not masculine 'этот'. The demonstrative does decline: 'это пальто', 'нет этого пальто'.",
          },
        },
        {
          prompt: { es: "Elige el demostrativo que concuerda.", en: "Pick the demonstrative that agrees." },
          ru: "___ красивая девушка — моя подруга.",
          options: ["эта", "этот", "это", "эти"],
          answer: "эта",
          explanation: {
            es: "«девушка» es femenino → «эта красивая девушка».",
            en: "'девушка' is feminine → 'эта красивая девушка'.",
          },
          trap: {
            es: "Trampa: por ser una persona podría tentar «этот» (masculino), pero «девушка» acaba en -а → FEMENINO. El género gramatical no depende del sexo: sigue la terminación del sustantivo.",
            en: "Trap: being a person might tempt 'этот' (masculine), but 'девушка' ends in -а → FEMININE. Grammatical gender doesn't depend on sex: it follows the noun's ending.",
          },
        },
        {
          prompt: { es: "Elige el demostrativo que concuerda.", en: "Pick the demonstrative that agrees." },
          ru: "Сколько стоят ___ дорогие часы?",
          options: ["эти", "этот", "эта", "это"],
          answer: "эти",
          explanation: {
            es: "«часы» es plural (solo plural) → «эти дорогие часы».",
            en: "'часы' is plural (pluralia tantum) → 'эти дорогие часы'.",
          },
          trap: {
            es: "Trampa: «часы» (reloj) es pluralia tantum como «очки» (gafas) y «ножницы» (tijeras): solo existen en plural. Aunque hables de un solo reloj, va en plural: «эти часы», «стоят».",
            en: "Trap: 'часы' (watch) is a pluralia tantum like 'очки' (glasses) and 'ножницы' (scissors): they only exist in plural. Even if you mean one watch, it goes in plural: 'эти часы', 'стоят'.",
          },
        },
      ],
      // Sin linkTheory: la mini-tabla de la tarjeta ya muestra todo el
      // paradigma del demostrativo en nominativo. Ir a Teoría sería ver
      // lo mismo otra vez (redundante).
    },

    // ---- 1.3 Мне нравится / Сколько стоит ----
    {
      id: "l7-likes",
      ruleStructured: {
        lead: { es: "Gusto: la persona va en dativo; «нравится / нравятся» concuerda con la COSA. Precio: «Сколько стоит / стоят?».", en: "Liking: the person goes in the dative; 'нравится / нравятся' agrees with the THING. Price: 'Сколько стоит / стоят?'." },
        points: [
          { tag: { es: "gusto sg.", en: "like sg." }, text: { es: "Мне + нравится + cosa sg. (Мне нравится парк)", en: "Мне + нравится + thing sg. (Мне нравится парк)" } },
          { tag: { es: "gusto pl.", en: "like pl." }, text: { es: "Мне + нравятся + cosa pl. (Мне нравятся цветы)", en: "Мне + нравятся + thing pl. (Мне нравятся цветы)" } },
          { tag: { es: "precio sg.", en: "price sg." }, text: { es: "Сколько стоит? — Стоит + número + рублей", en: "Сколько стоит? — Стоит + number + рублей" } },
          { tag: { es: "precio pl.", en: "price pl." }, text: { es: "Сколько стоят? — Стоят + число + рублей", en: "Сколько стоят? — Стоят + number + рублей" } },
        ],
      },
      title: {
        es: "Gustos y precio: «Мне нравится…» / «Сколько стоит…?»",
        en: "Likes and price: 'Мне нравится…' / 'Сколько стоит…?'",
      },
      rule: {
        es: "Para gustar: la persona que gusta va en dativo (мне, тебе, Вам…), y el verbo «нравиться» concuerda con la COSA que gusta, no con la persona. Singular → «Мне нравится парк»; plural → «Мне нравятся цветы». Para precio: «Сколько стоит…?» (singular) / «Сколько стоят…?» (plural); la respuesta «стоит / стоят + número + рублей».",
        en: "For liking: the person who likes is in the dative (мне, тебе, Вам…), and the verb 'нравиться' agrees with the THING liked, not the person. Singular → 'Мне нравится парк'; plural → 'Мне нравятся цветы'. For price: 'Сколько стоит…?' (singular) / 'Сколько стоят…?' (plural); the answer 'стоит / стоят + number + рублей'.",
      },
      why: {
        es: "La buena noticia es que el ruso no inventa nada aquí: tu español ya construye «me gusta» al revés. En «me gusta el parque», «el parque» es el sujeto y «me» es el dativo (objeto indirecto). Por eso dices «me gustan las flores» en plural: el verbo concuerda con lo que gusta, no con quien lo siente. El ruso hace lo mismo: «Мне нравится парк» (парк es sujeto, мне es dativo) y «Мне нравятся цветы» (plural). Tu «me gusta» y «мне нравится» son el mismo dibujo; el ruso solo marca el dativo en la forma del pronombre.\n\nLo inevitable es el contraste con «tener». En español «me gusta» y «tengo» son dos arquitecturas: «gustar» ya es dativo, «tener» es transitivo con sujeto «yo». El ruso lleva la lógica del dativo más lejos y la usa también para la edad: «Мне 20 лет» (a mí hay 20 años), donde el español sigue con «tengo». Por eso «мне» aparece tantas veces en ruso: gusto, edad y receptor comparten el dativo, porque son papeles de «experimentador», no de sujeto. Tu «me gusta» es la puerta de entrada a toda esa familia.",
        en: "The good news is that Russian invents nothing here: your Spanish already builds 'me gusta' backwards. In 'me gusta el parque', 'el parque' is the subject and 'me' is the dative (indirect object). That is why you say 'me gustan las flores' in the plural: the verb agrees with what is pleasing, not with the one who feels it. Russian does the same: 'Мне нравится парк' (парк is the subject, мне is the dative) and 'Мне нравятся цветы' (plural). Your 'me gusta' and 'мне нравится' are the same picture; Russian just marks the dative on the pronoun's form.\n\nThe inevitable part is the contrast with 'tener'. In Spanish 'me gusta' and 'tengo' are two architectures: 'gustar' is already dative, 'tener' is transitive with subject 'yo'. Russian takes the dative logic further and uses it for age too: 'Мне 20 лет' (to me there are 20 years), where Spanish keeps 'tengo'. That is why 'мне' appears so often in Russian: liking, age and recipient share the dative, because they are 'experiencer' roles, not subject roles. Your 'me gusta' is the door to that whole family.",
      },
      examples: [
        { ru: "Мне нравится этот старый парк.", es: "Me gusta este parque viejo.", en: "I like this old park." },
        { ru: "Мне нравятся эти цветы.", es: "Me gustan estas flores.", en: "I like these flowers." },
        { ru: "— Сколько стоит этот зонт? — 55 рублей.", es: "— ¿Cuánto cuesta este paraguas? — 55 rublos.", en: "— How much is this umbrella? — 55 rubles." },
        { ru: "— Сколько стоят эти матрёшки? — 100 рублей.", es: "— ¿Cuánto cuestan estas matrioshkas? — 100 rublos.", en: "— How much are these matryoshkas? — 100 rubles." },
        { ru: "Эта книга стоит 20 рублей.", es: "Este libro cuesta 20 rublos.", en: "This book costs 20 rubles." },
      ],
      microCheck: [
        {
          prompt: { es: "¿«нравится» o «нравятся»?", en: "'нравится' or 'нравятся'?" },
          ru: "Мне ___ этот журнал.",
          options: ["нравится", "нравятся"],
          answer: "нравится",
          explanation: {
            es: "«журнал» es una cosa (sing.) → «Мне нравится этот журнал».",
            en: "'журнал' is one thing (sg.) → 'Мне нравится этот журнал'.",
          },
          trap: {
            es: "TRAMPA CLÁSICA: «мне» es singular, pero el verbo mira a la COSA («журнал», sg), no a «мне». Por eso «нравится», no «нравятся».",
            en: "CLASSIC TRAP: 'мне' is singular, but the verb looks at the THING ('журнал', sg), not 'мне'. Hence 'нравится', not 'нравятся'.",
          },
        },
        {
          prompt: { es: "¿«стоит» o «стоят»?", en: "'стоит' or 'стоят'?" },
          ru: "Сколько ___ эти очки?",
          options: ["стоят", "стоит"],
          answer: "стоят",
          explanation: {
            es: "«очки» es plural → «Сколько стоят эти очки?».",
            en: "'очки' is plural → 'Сколько стоят эти очки?'.",
          },
          trap: {
            es: "Trampa: «очки» (gafas) es un pluralia tantum — solo existe en plural. Aunque parezca un objeto único, el verbo va en plural: «стоят».",
            en: "Trap: 'очки' (glasses) is a pluralia tantum — it only exists in plural. Even though it seems like one object, the verb is plural: 'стоят'.",
          },
        },
        {
          prompt: { es: "¿«нравится» o «нравятся»?", en: "'нравится' or 'нравятся'?" },
          ru: "Мне ___ эти цветы.",
          options: ["нравятся", "нравится"],
          answer: "нравятся",
          explanation: {
            es: "«цветы» es plural → «Мне нравятся эти цветы».",
            en: "'цветы' is plural → 'Мне нравятся эти цветы'.",
          },
          trap: {
            es: "TRAMPA INVERSA: aquí «цветы» es plural → «нравятся», aunque «мне» siga siendo singular. Es el error opuesto al ítem 1: el verbo siempre mira a la cosa.",
            en: "REVERSE TRAP: here 'цветы' is plural → 'нравятся', even though 'мне' is still singular. It's the opposite error of item 1: the verb always looks at the thing.",
          },
        },
        {
          prompt: { es: "¿«стоит» o «стоят»?", en: "'стоит' or 'стоят'?" },
          ru: "Сколько ___ этот зонт?",
          options: ["стоит", "стоят"],
          answer: "стоит",
          explanation: {
            es: "«зонт» es singular → «Сколько стоит этот зонт?».",
            en: "'зонт' is singular → 'Сколько стоит этот зонт?'.",
          },
          trap: {
            es: "Trampa: «Сколько» podría sugerir plural (¿cuántos?), pero el verbo concuerda con la COSA preguntada. «зонт» es una cosa (sg) → «стоит».",
            en: "Trap: 'Сколько' might suggest plural (how many?), but the verb agrees with the THING asked about. 'зонт' is one thing (sg) → 'стоит'.",
          },
        },
        {
          prompt: { es: "Completa con el verbo correcto.", en: "Complete with the correct verb." },
          ru: "Этот словарь ___ 300 рублей.",
          options: ["стоит", "стоят", "нравится", "нравятся"],
          answer: "стоит",
          explanation: {
            es: "«словарь» sing. → «стоит» + número + рублей.",
            en: "'словарь' sg. → 'стоит' + number + рублей.",
          },
          trap: {
            es: "Trampa doble: (1) «нравится/нравятся» son para GUSTO, no para PRECIO — aquí va «стоит/стоят». (2) «словарь» es sg → «стоит», no «стоят».",
            en: "Double trap: (1) 'нравится/нравятся' are for LIKING, not PRICE — here goes 'стоит/стоят'. (2) 'словарь' is sg → 'стоит', not 'стоят'.",
          },
        },
        {
          prompt: { es: "Completa con el verbo correcto.", en: "Complete with the correct verb." },
          ru: "Мне ___ этот красивый город.",
          options: ["нравится", "нравятся", "стоит", "стоят"],
          answer: "нравится",
          explanation: {
            es: "«город» sing. → «Мне нравится этот красивый город».",
            en: "'город' sg. → 'Мне нравится этот красивый город'.",
          },
          trap: {
            es: "Trampa doble: (1) «стоит/стоят» son para PRECIO, no para GUSTO — aquí va «нравится/нравятся». (2) «город» es sg → «нравится», no «нравятся».",
            en: "Double trap: (1) 'стоит/стоят' are for PRICE, not LIKING — here goes 'нравится/нравятся'. (2) 'город' is sg → 'нравится', not 'нравятся'.",
          },
        },
      ],
      linkTheory: {
        kind: "case",
        targetId: "dative",
        tab: "usos",
        anchor: "dative-uses",
        label: { es: "Ver caso Dativo en Teoría", en: "See Dative case in Theory" },
      },
    },

    // ---- 1.4 Oración compleja с ЧТО ----
    {
      id: "l7-chto",
      ruleStructured: {
        lead: { es: "«что» = «que»: introduce una subordinada tras verbos de pensamiento y saber.", en: "'что' = 'that': introduces a subordinate clause after verbs of thought and knowing." },
        points: [
          { tag: { es: "función", en: "function" }, text: { es: "subordinada completiva (añade QUÉ)", en: "completive clause (adds WHAT)" } },
          { tag: { es: "patrón", en: "pattern" }, text: { es: "Principal + что + subordinada", en: "Main + что + subordinate" } },
          { tag: { es: "verbos", en: "verbs" }, text: { es: "думать, знать, видеть, говорить", en: "думать, знать, видеть, говорить" } },
          { tag: { es: "ejemplo", en: "example" }, text: { es: "Я думаю, что сегодня хорошая погода.", en: "Я думаю, что сегодня хорошая погода." } },
        ],
      },
      title: {
        es: "Oración compleja con «что» (que)",
        en: "Complex sentence with 'что' (that)",
      },
      rule: {
        es: "«Что» introduce una subordinada completiva (equivale al «que» español/english 'that'): va después de verbos de pensamiento/saber como «думать», «знать». «Я думаю, что сегодня хорошая погода».",
        en: "'Что' introduces a completive subordinate clause (English 'that'): it follows verbs of thought/knowledge such as 'думать', 'знать'. 'Я думаю, что сегодня хорошая погода'.",
      },
      why: {
        es: "Aquí el ruso y el español usan la misma palabra para el mismo trabajo. Tú dices «pienso que hoy hace bueno», «sé que esto es Moscú», «dice que mañana hay excursión»: «que» introduce una idea entera debajo de «pensar/saber/decir», sin flexionar. El ruso hace lo mismo con «что»: «Я думаю, что сегодня хорошая погода», «Я знаю, что это Москва». Una sola palabra invariable que pega una cláusula completa debajo del verbo de pensamiento. Es el «que» español calcado, letra por letra.\n\nLo inevitable es el contraste con los otros «que» del español. El «que» completivo solo añade QUÉ pienso o sé; pero el español tiene otros: el «que» causal («porque»), el «que» consecutivo («para que»). El ruso los separa en palabras distintas: «что» para el contenido del pensamiento, «потому что» para la causa, «чтобы» para el propósito. Así «что» queda reservado y limpio: siempre informa el QUÉ, nunca el POR QUÉ. La coma antes de «что» es la pausa que en español separas al hablar.",
        en: "Here Russian and Spanish use the same word for the same job. You say 'pienso que hoy hace bueno', 'sé que esto es Moscú', 'dice que mañana hay excursión': 'que' introduces a whole idea under 'pensar/saber/decir', without inflecting. Russian does the same with 'что': 'Я думаю, что сегодня хорошая погода', 'Я знаю, что это Москва'. A single invariable word that attaches a whole clause under the verb of thought. It is the Spanish 'que' copied letter for letter.\n\nThe inevitable part is the contrast with the other Spanish 'que's. The completive 'que' only adds WHAT I think or know; but Spanish has others: the causal 'que' ('porque'), the consecutive 'que' ('para que'). Russian splits them into distinct words: 'что' for the thought's content, 'потому что' for the cause, 'чтобы' for the purpose. So 'что' stays reserved and clean: it always reports the WHAT, never the WHY. The comma before 'что' is the pause you mark in speech in Spanish.",
      },
      examples: [
        { ru: "Я думаю, что это красивый город.", es: "Pienso que esta es una ciudad bonita.", en: "I think that this is a beautiful city." },
        { ru: "Я знаю, что это Москва.", es: "Sé que esto es Moscú.", en: "I know that this is Moscow." },
        { ru: "Ты знаешь, что завтра экскурсия?", es: "¿Sabes que mañana hay excursión?", en: "Do you know that tomorrow there's an excursion?" },
      ],
      microCheck: [
        {
          prompt: { es: "Completa con el conector correcto.", en: "Complete with the right connector." },
          ru: "Я думаю, ___ сегодня хорошая погода.",
          options: ["что", "потому что", "а", "но"],
          answer: "что",
          explanation: {
            es: "Subordinada completiva tras «думаю» → «что».",
            en: "Completive clause after 'думаю' → 'что'.",
          },
          trap: {
            es: "Trampa: «потому что» es para CAUSA (por qué pienso), no para QUÉ pienso. Tras «думаю/знаю/вижу» va siempre «что» (informa del contenido del pensamiento).",
            en: "Trap: 'потому что' is for CAUSE (why I think), not for WHAT I think. After 'думаю/знаю/вижу' always goes 'что' (reports the thought's content).",
          },
        },
        {
          prompt: { es: "Completa tras «знать».", en: "Complete after 'знать'." },
          ru: "Я знаю, ___ это Москва.",
          options: ["что", "потому что", "а", "но"],
          answer: "что",
          explanation: {
            es: "Subordinada completiva tras «знаю» → «что».",
            en: "Completive clause after 'знаю' → 'что'.",
          },
          trap: {
            es: "Trampa: «а» y «но» son conjunciones adversativas (pero/sino); no sirven aquí. «что» introduce lo que sé; «потому что» introduciría por qué lo sé.",
            en: "Trap: 'а' and 'но' are adversative conjunctions (but/rather); they don't fit here. 'что' introduces what I know; 'потому что' would introduce why I know it.",
          },
        },
        {
          prompt: { es: "Distingue «что» de «потому что».", en: "Tell 'что' from 'потому что'." },
          ru: "Я знаю, ___ ты прав.",
          options: ["что", "потому что"],
          answer: "что",
          explanation: {
            es: "Añade información (qué sé), no causa → «что».",
            en: "Adds information (what I know), not cause → 'что'.",
          },
          trap: {
            es: "Trampa clave del урок: «что» = QUÉ (información); «потому что» = POR QUÉ (causa). Si puedes sustituir por «el hecho de que» → «что»; si por «ya que» → «потому что».",
            en: "Key lesson trap: 'что' = WHAT (information); 'потому что' = WHY (cause). If you can substitute 'the fact that' → 'что'; if 'since' → 'потому что'.",
          },
        },
        {
          prompt: { es: "Elige el adjetivo que concuerda.", en: "Pick the adjective that agrees." },
          ru: "Я думаю, что это ___ город.",
          options: ["красивый", "красивая", "красивое", "красивые"],
          answer: "красивый",
          explanation: {
            es: "«город» masc. sing. → -ый: «красивый город».",
            en: "'город' masc. sg. → -ый: 'красивый город'.",
          },
          trap: {
            es: "Trampa: aunque la frase es larga (con «что»), la concordancia del adjetivo solo mira al sustantivo: «город» (m sg) → «красивый». La subordinada no cambia la regla.",
            en: "Trap: even though the sentence is long (with 'что'), the adjective agreement only looks at the noun: 'город' (m sg) → 'красивый'. The subordinate doesn't change the rule.",
          },
        },
        {
          prompt: { es: "Completa con el verbo en presente.", en: "Complete with the verb in the present." },
          ru: "Я знаю, что Анна ___ в Москве.",
          options: ["живёт", "живу", "живёшь", "живут"],
          answer: "живёт",
          explanation: {
            es: "Sujeto «Анна» (3ª sg.) → «живёт». (Verbo жить, 1ª спряжение.)",
            en: "Subject 'Анна' (3rd sg.) → 'живёт'. (Verb жить, 1st conjugation.)",
          },
          trap: {
            es: "Trampa: el sujeto de «живёт» es «Анна» (3ª sg), NO «я». Aunque «Я знаю» está al principio, el verbo de la subordinada concuerda con su propio sujeto. «живу» sería 1ª sg (yo).",
            en: "Trap: the subject of 'живёт' is 'Анна' (3rd sg), NOT 'I'. Even though 'Я знаю' is at the start, the subordinate's verb agrees with its own subject. 'живу' would be 1st sg (I).",
          },
        },
        {
          prompt: { es: "Distingue «что» de «потому что».", en: "Tell 'что' from 'потому что'." },
          ru: "Я думаю, что Анна ___ этот город.",
          options: ["любит", "люблю", "любишь", "любят"],
          answer: "любит",
          explanation: {
            es: "Sujeto «Анна» (3ª sg.) → «любит». (Verbo любить, 2ª спряжение.)",
            en: "Subject 'Анна' (3rd sg.) → 'любит'. (Verb любить, 2nd conjugation.)",
          },
          trap: {
            es: "Trampa doble: (1) sujeto «Анна» → 3ª sg «любит», no «люблю» (yo). (2) «любить» es II спряжение (-ит), así que la 3ª sg es «любит» (no *любёт). La persona y la conjugación son dos comprobaciones distintas.",
            en: "Double trap: (1) subject 'Анна' → 3rd sg 'любит', not 'люблю' (I). (2) 'любить' is II conjugation (-ит), so 3rd sg is 'любит' (not *любёт). Person and conjugation are two separate checks.",
          },
        },
      ],
      linkTheory: {
        kind: "conjugation",
        targetId: "conjugation",
        anchor: "conj-irregular",
        label: { es: "Ver conjugación de жить / любить", en: "See conjugation of жить / любить" },
      },
    },

    // ---- 1.5 Oración compleja с ПОТОМУ ЧТО ----
    {
      id: "l7-potomu",
      ruleStructured: {
        lead: { es: "«потому что» = «porque»: responde a «¿por qué?» y va DESPUÉS de la principal.", en: "'потому что' = 'because': answers 'why?' and goes AFTER the main clause." },
        points: [
          { tag: { es: "función", en: "function" }, text: { es: "causa (¿почему? / ¿por qué?)", en: "cause (почему? / why?)" } },
          { tag: { es: "posición", en: "position" }, text: { es: "siempre tras la principal", en: "always after the main clause" } },
          { tag: { es: "patrón", en: "pattern" }, text: { es: "Principal + потому что + causa", en: "Main + потому что + cause" } },
          { tag: { es: "ejemplo", en: "example" }, text: { es: "Мне нравится Петербург, потому что это мой родной город.", en: "Мне нравится Петербург, потому что это мой родной город." } },
        ],
      },
      title: {
        es: "Oración compleja con «потому что» (porque)",
        en: "Complex sentence with 'потому что' (because)",
      },
      rule: {
        es: "«Потому что» introduce una subordinada causal: responde a «¿por qué?». Va siempre DESPUÉS de la principal. «Мне нравится Петербург, потому что это мой родной город».",
        en: "'Потому что' introduces a causal clause: it answers 'why?'. It always comes AFTER the main clause. 'Мне нравится Петербург, потому что это мой родной город'.",
      },
      why: {
        es: "El ruso y el español usan «porque» de la misma manera: para explicar la causa de lo que acabas de afirmar, justo después. Tú dices «leo porque me gustan los libros», «me gusta San Petersburgo porque es mi ciudad»: la causa va detrás, pegada a lo que justifica. El ruso hace lo mismo con «потому что»: «Я читаю, потому что я люблю книги», «Мне нравится Петербург, потому что это мой родной город». Misma palabra, misma posición, misma función de responder «¿por qué?». La pregunta rusa «почему?» es exactamente tu «¿por qué?».\n\nLo inevitable es el par con «поэтому», que es tu «por eso». En español opones «leo porque me gusta» (causa detrás) a «me gusta, por eso leo» (causa delante, consecuencia detrás): dos órdenes para la misma lógica. El ruso los separa igual: «потому что» pone la causa detrás, «поэтому» la pone delante. Y la coma antes de «потому что» es obligatoria en ruso escrito, porque la conjunción marca sola la subordinada — lo que en español también señalas con pausa al hablar.",
        en: "Russian and Spanish use 'porque' the same way: to explain the cause of what you just stated, right after. You say 'leo porque me gustan los libros', 'me gusta San Petersburgo porque es mi ciudad': the cause follows, attached to what it justifies. Russian does the same with 'потому что': 'Я читаю, потому что я люблю книги', 'Мне нравится Петербург, потому что это мой родной город'. Same word, same position, same function of answering 'why?'. The Russian question 'почему?' is exactly your '¿por qué?'.\n\nThe inevitable part is the pair with 'поэтому', which is your 'por eso'. In Spanish you oppose 'leo porque me gusta' (cause after) to 'me gusta, por eso leo' (cause first, consequence after): two orders for the same logic. Russian splits them the same way: 'потому что' puts the cause after, 'поэтому' puts it first. And the comma before 'потому что' is obligatory in written Russian, because the conjunction alone marks the subordinate — what in Spanish you also signal with a pause in speech.",
      },
      examples: [
        { ru: "Мне нравится Петербург, потому что это мой родной город.", es: "Me gusta San Petersburgo porque es mi ciudad natal.", en: "I like St. Petersburg because it's my home city." },
        { ru: "Мне нравятся эти стихи, потому что это красивые стихи.", es: "Me gustan estos poemas porque son poemas bonitos.", en: "I like these poems because they're beautiful poems." },
        { ru: "Мне не нравятся эти перчатки, потому что это очень дорогие перчатки.", es: "No me gustan estos guantes porque son guantes muy caros.", en: "I don't like these gloves because they're very expensive gloves." },
      ],
      microCheck: [
        {
          prompt: { es: "¿«что» o «потому что»?", en: "'что' or 'потому что'?" },
          ru: "Мне нравится этот парк, ___ это мой родной парк.",
          options: ["потому что", "что"],
          answer: "потому что",
          explanation: {
            es: "Justifica la causa → «потому что».",
            en: "Justifies a cause → 'потому что'.",
          },
          trap: {
            es: "Trampa: «это мой родной парк» es la RAZÓN por la que te gusta, no información adicional. Si puedes sustituir por «ya que» o «pues» → «потому что».",
            en: "Trap: 'это мой родной парк' is the REASON you like it, not extra information. If you can substitute 'since' or 'because' → 'потому что'.",
          },
        },
        {
          prompt: { es: "¿«что» o «потому что»?", en: "'что' or 'потому что'?" },
          ru: "Мне нравится Москва, ___ это мой родной город.",
          options: ["потому что", "что"],
          answer: "потому что",
          explanation: {
            es: "Explica por qué gusta → «потому что».",
            en: "Explains why one likes it → 'потому что'.",
          },
          trap: {
            es: "Trampa: es la frase del libro (Урок 7). «это мой родной город» responde a «por qué te gusta», no a «qué te gusta». Por eso «потому что», no «что».",
            en: "Trap: it's the book's sentence (Lesson 7). 'это мой родной город' answers 'why do you like it', not 'what do you like'. Hence 'потому что', not 'что'.",
          },
        },
        {
          prompt: { es: "¿«что» o «потому что»?", en: "'что' or 'потому что'?" },
          ru: "Я знаю, ___ ты прав.",
          options: ["что", "потому что"],
          answer: "что",
          explanation: {
            es: "Añade QUÉ sé, no POR QUÉ → «что».",
            en: "Adds WHAT I know, not WHY → 'что'.",
          },
          trap: {
            es: "Trampa: «ты прав» es lo que sé (información), no la causa. Si dijera «Я знаю, потому что ты прав» significaría «sé [algo] porque tienes razón» — otro sentido.",
            en: "Trap: 'ты прав' is what I know (information), not the cause. If you said 'Я знаю, потому что ты прав' it would mean 'I know [something] because you're right' — a different sense.",
          },
        },
        {
          prompt: { es: "Completa con la conjunción.", en: "Complete with the conjunction." },
          ru: "Мне не нравятся эти очки, ___ они дорогие.",
          options: ["потому что", "что", "а", "но"],
          answer: "потому что",
          explanation: {
            es: "Justifica por qué NO gustan → «потому что».",
            en: "Justifies why one does NOT like them → 'потому что'.",
          },
          trap: {
            es: "Trampa doble: (1) «очки» es pluralia tantum → «нравятся» (aunque sea un objeto). (2) «они дорогие» es la causa del rechazo → «потому что». Fíjate en que «не нравятся» (negativo) no cambia la regla del conector.",
            en: "Double trap: (1) 'очки' is pluralia tantum → 'нравятся' (even for one object). (2) 'они дорогие' is the cause of rejection → 'потому что'. Note that 'не нравятся' (negative) doesn't change the connector rule.",
          },
        },
        {
          prompt: { es: "Completa con la conjunción.", en: "Complete with the conjunction." },
          ru: "Анна любит Москву, ___ это красивый город.",
          options: ["потому что", "что", "а", "но"],
          answer: "потому что",
          explanation: {
            es: "Justifica por qué le gusta → «потому что».",
            en: "Justifies why she likes it → 'потому что'.",
          },
          trap: {
            es: "Trampa: «это красивый город» explica POR QUÉ Ana quiere Moscú, no qué quiere. Ojo: aquí el verbo es «любит» (amar/querer, regular), no «нравится» (gustar, dativo). No los mezcles.",
            en: "Trap: 'это красивый город' explains WHY Anna loves Moscow, not what she loves. Note: the verb here is 'любит' (to love, regular), not 'нравится' (to like, dative). Don't mix them.",
          },
        },
        {
          prompt: { es: "Distingue información vs causa.", en: "Tell information from cause." },
          ru: "Я думаю, ___ Анна любит этот город.",
          options: ["что", "потому что"],
          answer: "что",
          explanation: {
            es: "Añade QUÉ pienso → «что» (no causa aquí).",
            en: "Adds WHAT I think → 'что' (no cause here).",
          },
          trap: {
            es: "Trampa: «Анна любит этот город» es lo que pienso (información), no la causa de mi pensamiento. Si fuera la causa, iría «потому что» y la frase significaría «pienso [algo] porque Ana quiere esta ciudad».",
            en: "Trap: 'Анна любит этот город' is what I think (information), not the cause of my thought. If it were the cause, it would take 'потому что' and the sentence would mean 'I think [something] because Anna loves this city'.",
          },
        },
      ],
      // Sin linkTheory: la regla y los ejemplos son autocontenidos.
    },
  ],

  // ---------- 2. FÓRMULAS · Речевые образцы del урок ----------
  formulas: [
    {
      id: "l7-f-price",
      title: { es: "Preguntar el precio", en: "Asking the price" },
      patternRu: "Сколько стоит + {cosa sg}? / Сколько стоят + {cosas pl}?",
      pattern: {
        es: "¿Cuánto cuesta + {cosa sg}? / ¿Cuánto cuestan + {cosas pl}?",
        en: "How much is + {sg thing}? / How much are + {pl things}?",
      },
      slots: [
        { es: "cosa (singular) → стоит", en: "thing (singular) → стоит" },
        { es: "cosas (plural) → стоят", en: "things (plural) → стоят" },
      ],
      examples: [
        { ru: "— Сколько стоит этот зонт? — 55 рублей.", es: "— ¿Cuánto cuesta este paraguas? — 55 rublos.", en: "— How much is this umbrella? — 55 rubles." },
        { ru: "— Сколько стоят эти матрёшки? — 100 рублей.", es: "— ¿Cuánto cuestan estas matrioshkas? — 100 rublos.", en: "— How much are these matryoshkas? — 100 rubles." },
      ],
    },
    {
      id: "l7-f-like",
      title: { es: "Expresar gustos", en: "Expressing likes" },
      patternRu: "Мне нравится + {sg} / Мне нравятся + {pl}",
      pattern: {
        es: "Me gusta + {sg} / Me gustan + {pl}",
        en: "I like + {sg} / I like + {pl}",
      },
      slots: [
        { es: "cosa (sg) → нравится", en: "thing (sg) → нравится" },
        { es: "cosas (pl) → нравятся", en: "things (pl) → нравятся" },
      ],
      examples: [
        { ru: "Мне нравятся эти цветы.", es: "Me gustan estas flores.", en: "I like these flowers." },
        { ru: "Мне нравится этот журнал.", es: "Me gusta esta revista.", en: "I like this magazine." },
      ],
      linkTheory: {
        kind: "case",
        targetId: "dative",
        tab: "usos",
        anchor: "dative-uses",
        label: { es: "Ver Dativo en Teoría", en: "See Dative in Theory" },
      },
    },
    {
      id: "l7-f-think",
      title: { es: "Opinar / informar", en: "Opining / reporting" },
      patternRu: "Я думаю, что + {oración}",
      pattern: {
        es: "Pienso que + {oración}",
        en: "I think that + {clause}",
      },
      slots: [{ es: "oración completa", en: "full clause" }],
      examples: [
        { ru: "Я думаю, что сегодня хорошая погода.", es: "Pienso que hoy hace buen tiempo.", en: "I think the weather is good today." },
        { ru: "Я знаю, что это Москва.", es: "Sé que esto es Moscú.", en: "I know that this is Moscow." },
      ],
    },
    {
      id: "l7-f-whatkind",
      title: { es: "Preguntar qué tipo", en: "Asking what kind" },
      patternRu: "Какой/Какая/Какое/Какие + это + {sust}?",
      pattern: {
        es: "¿Qué tipo de + {sust} es?",
        en: "What kind of + {noun} is it?",
      },
      slots: [
        { es: "Какой (m) / Какая (f) / Какое (n) / Какие (pl)", en: "Какой (m) / Какая (f) / Какое (n) / Какие (pl)" },
      ],
      examples: [
        { ru: "— Какой это журнал? — Это интересный журнал.", es: "— ¿Qué tipo de revista es? — Es una revista interesante.", en: "— What kind of magazine is it? — It's an interesting magazine." },
        { ru: "— Какая это улица? — Это улица Чехова.", es: "— ¿Qué calle es? — Es la calle Chéjov.", en: "— What street is it? — It's Chekhov Street." },
      ],
    },
  ],

  // ---------- 3. SÍNTESIS · algoritmo + fórmula coloreada + cadenas por nivel ----------
  synthesis: {
    title: {
      es: "Урок 7 completo: cómo se ensambla",
      en: "Lesson 7 as a whole: how it assembles",
    },
    paragraphs: [
      {
        es: "Урок 7 te da cinco piezas que encajan entre sí. La pieza base es el ADJETIVO que concuerda en género y número con el sustantivo (новый дом, новая машина). Sobre esa concordancia se monta el DEMOSTRATIVO este/esta/esto (этот новый дом), porque el demostrativo se comporta como un adjetivo y replica sus terminaciones. Así, señalar y describir son el mismo mecanismo.",
        en: "Lesson 7 gives you five pieces that fit together. The base piece is the ADJECTIVE that agrees in gender and number with the noun (новый дом, новая машина). On top of that agreement rides the DEMONSTRATIVE this (этот новый дом), because the demonstrative behaves like an adjective and copies its endings. Pointing and describing are the same mechanism.",
      },
      {
        es: "Con objetos ya descritos, el VERBO entra con dos construcciones: gustar (Мне нравится/нравятся, donde el dativo «мне» es quien siente y el verbo mira al objeto) y precio (Сколько стоит/стоят). Ambas comparten una regla mental: el verbo concuerda con la COSA, no con «мне». Por eso «мне нравятся эти цветы» aunque «мне» sea singular.",
        en: "With objects now described, the VERB enters with two constructions: liking (Мне нравится/нравятся, where the dative 'мне' is the experiencer and the verb looks at the object) and price (Сколько стоит/стоят). Both share one mental rule: the verb agrees with the THING, not with 'мне'. Hence 'мне нравятся эти цветы' even though 'мне' is singular.",
      },
      {
        es: "Por último, dos CONECTORES pegan subordinadas debajo de lo que ya construiste: «что» añade información (qué pienso/sé) y «потому что» añade causa (por qué me gusta). El orden ruso es rígido: principal + conector + subordinada. Así llegás a la frase del libro: «Мне нравится este старый парк, потому что это мой родной город» — gustos (dativo) + demostrativo+adjetivo (concordancia) + causa (потому что), todo encadenado.",
        en: "Lastly, two CONNECTORS glue subordinate clauses beneath what you've built: 'что' adds information (what I think/know) and 'потому что' adds cause (why I like it). Russian order is rigid: main + connector + subordinate. Thus you reach the book's sentence: 'Мне нравится этот старый парк, потому что это мой родной город' — liking (dative) + demonstrative+adjective (agreement) + cause (потому что), all chained.",
      },
    ],
    // ---- Algoritmo «Gustos y precios» (5 pasos con ramas y validación) ----
    algorithm: {
      title: {
        es: "Algoritmo · Gustos y precios",
        en: "Algorithm · Likes and prices",
      },
      intro: {
        es: "Decisión numerada de 5 pasos: en cada nodo preguntas, eliges rama y verificas antes de avanzar. Pensado para que no titubees entre «нравится / нравятся» ni entre «стоит / стоят».",
        en: "Numbered 5-step decision: at each node you ask, pick a branch and verify before moving on. Designed so you never hesitate between 'нравится / нравятся' or 'стоит / стоят'.",
      },
      steps: [
        {
          id: "step-1",
          num: 1,
          question: {
            es: "¿Qué quiero expresar?",
            en: "What do I want to express?",
          },
          guidance: {
            es: "Primero separa las dos construcciones del урок: GUSTO (Мне нравится…) o PRECIO (Сколько стоит…?). No se mezclan: el gusto lleva dativo + verbo «нравиться»; el precio lleva interrogativo «Сколько» + verbo «стоить».",
            en: "First separate the lesson's two constructions: LIKE (Мне нравится…) or PRICE (Сколько стоит…?). They don't mix: liking takes dative + verb 'нравиться'; price takes interrogative 'Сколько' + verb 'стоить'.",
          },
          branches: [
            {
              id: "br-gusto",
              label: { es: "Gusto → Мне нравится/нравятся", en: "Like → Мне нравится/нравятся" },
              leadsTo: { es: "Paso 2 con verbo «нравиться»", en: "Step 2 with verb 'нравиться'" },
            },
            {
              id: "br-precio",
              label: { es: "Precio → Сколько стоит/стоят", en: "Price → Сколько стоит/стоят" },
              leadsTo: { es: "Paso 2 con verbo «стоить»", en: "Step 2 with verb 'стоить'" },
            },
          ],
          validation: {
            es: "✓ Si elegiste gusto, ya sabes que el sujeto gramatical es la COSA, no «я».",
            en: "✓ If you chose 'like', the grammatical subject is the THING, not 'I'.",
          },
        },
        {
          id: "step-2",
          num: 2,
          question: {
            es: "¿Sobre qué objeto hablo? ¿Una cosa o varias?",
            en: "What object am I talking about? One thing or several?",
          },
          guidance: {
            es: "Cuenta la COSA que gusta o cuyo precio preguntas. El número del objeto es lo que decide la terminación del verbo, no el número de «мне». «Мне» siempre es singular (a mí), pero el verbo mira al objeto.",
            en: "Count the THING you like or whose price you ask. The object's number decides the verb ending, not the number of 'мне'. 'Мне' is always singular (to me), but the verb looks at the object.",
          },
          branches: [
            {
              id: "br-sg",
              label: { es: "Una cosa (singular) → парк, зонт, журнал", en: "One thing (singular) → парк, зонт, журнал" },
              leadsTo: { es: "Paso 3 con concordancia singular", en: "Step 3 with singular agreement" },
            },
            {
              id: "br-pl",
              label: { es: "Varias cosas (plural) → цветы, книги, карандаши", en: "Several things (plural) → цветы, книги, карандаши" },
              leadsTo: { es: "Paso 3 con concordancia plural", en: "Step 3 with plural agreement" },
            },
          ],
          validation: {
            es: "✓ Trampa típica: «мне нравятся эти цветы» lleva «нравятся» (plural) aunque «мне» sea singular.",
            en: "✓ Classic trap: 'мне нравятся эти цветы' takes 'нравятся' (plural) even though 'мне' is singular.",
          },
        },
        {
          id: "step-3",
          num: 3,
          question: {
            es: "¿Cómo aplico la concordancia al adjetivo y al demostrativo?",
            en: "How do I apply agreement to the adjective and demonstrative?",
          },
          guidance: {
            es: "El sustantivo fija género y número; el adjetivo y el demostrativo los copian. Terminaciones duras: -ый/-ая/-ое/-ые (m/f/n/pl). Regla ortográfica: tras к, г, х, ш, щ, ж, ч → -ий/-ая/-ое/-ие (escritura), aunque suene igual.",
            en: "The noun fixes gender and number; the adjective and demonstrative copy them. Hard endings: -ый/-ая/-ое/-ые (m/f/n/pl). Spelling rule: after к, г, х, ш, щ, ж, ч → -ий/-ая/-ое/-ие (spelling), though it sounds the same.",
          },
          validation: {
            es: "✓ Comprueba: этот (m) / эта (f) / это (n) / эти (pl) replica exactamente las terminaciones del adjetivo. Señalar = describir.",
            en: "✓ Check: этот (m) / эта (f) / это (n) / эти (pl) copies exactly the adjective endings. Pointing = describing.",
          },
        },
        {
          id: "step-4",
          num: 4,
          question: {
            es: "¿Qué forma del verbo selecciono?",
            en: "Which verb form do I pick?",
          },
          guidance: {
            es: "Para GUSTO: dativo (мне/тебе/Вам/ему…) + «нравится» (cosa sg) / «нравятся» (cosa pl). Para PRECIO: «Сколько» + «стоит» (cosa sg) / «стоят» (cosa pl); la respuesta repite «стоит/стоят + número + рублей».",
            en: "For LIKE: dative (мне/тебе/Вам/ему…) + 'нравится' (thing sg) / 'нравятся' (thing pl). For PRICE: 'Сколько' + 'стоит' (thing sg) / 'стоят' (thing pl); the answer repeats 'стоит/стоят + number + рублей'.",
          },
          branches: [
            {
              id: "br-verb-sg",
              label: { es: "Cosa sg → нравится / стоит", en: "Thing sg → нравится / стоит" },
              leadsTo: { es: "Paso 5 con frase singular", en: "Step 5 with singular phrase" },
            },
            {
              id: "br-verb-pl",
              label: { es: "Cosa pl → нравятся / стоят", en: "Thing pl → нравятся / стоят" },
              leadsTo: { es: "Paso 5 con frase plural", en: "Step 5 with plural phrase" },
            },
          ],
          validation: {
            es: "✓ El verbo SIEMPRE mira a la COSA, nunca a «мне». Si dices «мне нравятся», el plural es de la cosa, no de ti.",
            en: "✓ The verb ALWAYS looks at the THING, never at 'мне'. If you say 'мне нравятся', the plural is of the thing, not of you.",
          },
        },
        {
          id: "step-5",
          num: 5,
          question: {
            es: "¿Cierro la frase o añado un conector?",
            en: "Do I close the sentence or add a connector?",
          },
          guidance: {
            es: "Orden ruso rígido: principal + conector + subordinada. «потому что» añade POR QUÉ me gusta/cuesta; «что» añade QUÉ pienso/sé. Tras el conector, la subordinada lleva su propio verbo conjugado.",
            en: "Rigid Russian order: main + connector + subordinate. 'потому что' adds WHY I like/it costs; 'что' adds WHAT I think/know. After the connector, the subordinate carries its own conjugated verb.",
          },
          branches: [
            {
              id: "br-close",
              label: { es: "Cerrar aquí → frase simple", en: "Close here → simple sentence" },
              leadsTo: { es: "Fin: «Мне нравится этот новый дом.»", en: "End: 'Мне нравится этот новый дом.'" },
            },
            {
              id: "br-cause",
              label: { es: "+ porque → «потому что…»", en: "+ because → «потому что…»" },
              leadsTo: { es: "Fin: «…, потому что он красивый.»", en: "End: '…, потому что он красивый.'" },
            },
            {
              id: "br-info",
              label: { es: "+ que → «что…»", en: "+ that → «что…»" },
              leadsTo: { es: "Fin: «Я знаю, что этот дом новый.»", en: "End: 'Я знаю, что этот дом новый.'" },
            },
          ],
          validation: {
            es: "✓ Frase del libro: «Мне нравится этот старый парк, потому что это мой родной город.» — dativo + concordancia + causa, todo encadenado.",
            en: "✓ Book sentence: 'Мне нравится этот старый парк, потому что это мой родной город.' — dative + agreement + cause, all chained.",
          },
        },
      ],
    },
    // ---- Diagrama de ensamblaje en dos bloques (tarea 4) ----
    // Bloque A: fórmula coloreada con roles, SIN ejemplo.
    // Mensaje intermedio: «cada pieza encaja…».
    // Bloque B: ejemplo coloreado que rellena la fórmula.
    formulaBlock: {
      // Bloque A — solo roles, orden de ensamblaje
      slots: [
        { role: "noun", label: { es: "Sustantivo (base)", en: "Noun (base)" } },
        { role: "adj", label: { es: "+ Adjetivo", en: "+ Adjective" }, symbol: "+" },
        { role: "dem", label: { es: "+ Demostrativo", en: "+ Demonstrative" }, symbol: "+" },
        { role: "verb", label: { es: "+ Verbo (gusto/precio)", en: "+ Verb (like/price)" }, symbol: "+" },
        { role: "connector", label: { es: "+ Conector (causa/info)", en: "+ Connector (cause/info)" }, symbol: "+" },
      ],
      message: {
        es: "Cada pieza encaja con la anterior por CONCORDANCIA (género/número) o por APEGO (conector tras la principal). No hay artículos: la terminación del adjetivo/demostrativo hace ese trabajo.",
        en: "Each piece fits the previous one by AGREEMENT (gender/number) or by ATTACHMENT (connector after the main clause). There are no articles: the adjective/demonstrative ending does that job.",
      },
      // Bloque B — frase completa del libro descompuesta en piezas coloreadas
      example: [
        { role: "pron", ru: "Мне", gloss: { es: "me (dativo)", en: "me (dative)" } },
        { role: "verb", ru: "нравится", gloss: { es: "gusta (sg)", en: "is pleasing (sg)" } },
        { role: "dem", ru: "этот", gloss: { es: "este", en: "this" } },
        { role: "adj", ru: "старый", gloss: { es: "viejo", en: "old" } },
        { role: "noun", ru: "парк", gloss: { es: "parque", en: "park" } },
        { role: "connector", ru: "потому что", gloss: { es: "porque", en: "because" } },
        { role: "dem", ru: "это", gloss: { es: "es", en: "it is" } },
        { role: "pron", ru: "мой", gloss: { es: "mi (m)", en: "my (m)" } },
        { role: "adj", ru: "родной", gloss: { es: "natal", en: "native" } },
        { role: "noun", ru: "город", gloss: { es: "ciudad", en: "city" } },
      ],
      exampleGloss: {
        es: "«Me gusta este parque viejo, porque es mi ciudad natal.» — verbo (dativo) + demostrativo + adjetivo + sustantivo + conector + subordinada.",
        en: "'I like this old park, because it is my native city.' — verb (dative) + demonstrative + adjective + noun + connector + subordinate.",
      },
    },
    // ---- Cadenas de ensamblaje por nivel de dificultad (tarea 5) ----
    buildChains: [
      {
        id: "chain-basic",
        level: "basic",
        title: { es: "Nivel básico · Señalar y describir un objeto", en: "Basic level · Point at and describe an object" },
        steps: [
          { ru: "парк", es: "sustantivo (m)", en: "noun (m)" },
          { ru: "старый парк", es: "+ adjetivo (m, -ый)", en: "+ adjective (m, -ый)" },
          { ru: "этот старый парк", es: "+ demostrativo (m)", en: "+ demonstrative (m)" },
          { ru: "— Какой это парк? — Этот парк старый.", es: "+ pregunta qué tipo (какой?) y respuesta predicativa", en: "+ what-kind question (какой?) and predicative answer" },
        ],
        // Ejemplo coloreado (frase final descompuesta por rol gramatical).
        // La respuesta usa ORDEN PREDICATIVO (dem + sust + adj): el adjetivo
        // va después del sustantivo, sin cópula en presente. Así evitamos la
        // redundancia «Это этот…» (dos demostrativos seguidos) y mostramos un
        // orden distinto al atributivo del paso 3 («этот старый парк»).
        coloredExample: [
          { role: "dem", ru: "Этот", gloss: { es: "este", en: "this" } },
          { role: "noun", ru: "парк", gloss: { es: "parque", en: "park" } },
          { role: "adj", ru: "старый", gloss: { es: "viejo", en: "old" } },
        ],
        coloredExampleGloss: {
          es: "«— ¿Qué tipo de parque es? — Este parque es viejo.» — la respuesta pone el adjetivo DESPUÉS del sustantivo (orden predicativo, sin cópula «es» en presente), a diferencia del paso 3 «этот старый парк» (orden atributivo: adjetivo antes del sustantivo). Misma concordancia masculina singular: этот/парк/старый.",
          en: "'— What kind of park is it? — This park is old.' — the answer puts the adjective AFTER the noun (predicative order, no copula 'is' in present), unlike step 3 'этот старый парк' (attributive order: adjective before noun). Same masculine singular agreement: этот/парк/старый.",
        },
      },
      {
        id: "chain-medium",
        level: "medium",
        title: { es: "Nivel intermedio · Expresar un gusto (plural)", en: "Intermediate level · Express a like (plural)" },
        steps: [
          { ru: "цветы", es: "sustantivo (pl)", en: "noun (pl)" },
          { ru: "красивые цветы", es: "+ adjetivo (pl, -ые)", en: "+ adjective (pl, -ые)" },
          { ru: "эти красивые цветы", es: "+ demostrativo (pl)", en: "+ demonstrative (pl)" },
          { ru: "Мне нравятся эти красивые цветы.", es: "+ gusto (dativo мне, verbo→cosa pl)", en: "+ like (dative мне, verb→thing pl)" },
          { ru: "Мне нравятся эти красивые цветы, потому что они красивые.", es: "+ causa (потому что) con subordinada", en: "+ cause (потому что) with subordinate" },
        ],
        coloredExample: [
          { role: "pron", ru: "Мне", gloss: { es: "me (dativo)", en: "me (dative)" } },
          { role: "verb", ru: "нравятся", gloss: { es: "gustan (pl)", en: "are pleasing (pl)" } },
          { role: "dem", ru: "эти", gloss: { es: "estas", en: "these" } },
          { role: "adj", ru: "красивые", gloss: { es: "bonitas", en: "beautiful" } },
          { role: "noun", ru: "цветы", gloss: { es: "flores", en: "flowers" } },
          { role: "connector", ru: "потому что", gloss: { es: "porque", en: "because" } },
          { role: "pron", ru: "они", gloss: { es: "ellas", en: "they" } },
          { role: "adj", ru: "красивые", gloss: { es: "bonitas", en: "beautiful" } },
        ],
        coloredExampleGloss: {
          es: "«Me gustan estas bonitas flores, porque son bonitas.» — verbo en plural (нравятся, mira a «цветы» pl) + demostrativo+adjetivo pl (-ые) + conector causal + subordinada con su propio adjetivo pl.",
          en: "'I like these beautiful flowers, because they are beautiful.' — verb in plural (нравятся, looks at 'цветы' pl) + demonstrative+adjective pl (-ые) + causal connector + subordinate with its own adjective pl.",
        },
      },
      {
        id: "chain-advanced",
        level: "advanced",
        title: { es: "Nivel avanzado · Oración compleja con что + потому что", en: "Advanced level · Complex sentence with что + потому что" },
        steps: [
          { ru: "магазин", es: "sustantivo (m, sg)", en: "noun (m, sg)" },
          { ru: "новый магазин", es: "+ adjetivo (m, -ый)", en: "+ adjective (m, -ый)" },
          { ru: "этот новый магазин", es: "+ demostrativo (m)", en: "+ demonstrative (m)" },
          { ru: "Мне нравится этот новый магазин.", es: "+ gusto (dativo мне, verbo→cosa sg → нравится)", en: "+ like (dative мне, verb→thing sg → нравится)" },
          { ru: "Я знаю, что мне нравится этот новый магазин.", es: "+ conector что (info) + subordinada", en: "+ connector что (info) + subordinate" },
          { ru: "Я знаю, что мне нравится этот новый магазин, потому что он хороший.", es: "+ conector porque que (causa) + 2ª subordinada encadenada", en: "+ connector потому что (cause) + 2nd subordinate chained" },
        ],
        coloredExample: [
          { role: "pron", ru: "Я", gloss: { es: "yo", en: "I" } },
          { role: "verb", ru: "знаю", gloss: { es: "sé", en: "know" } },
          { role: "connector", ru: "что", gloss: { es: "que", en: "that" } },
          { role: "pron", ru: "мне", gloss: { es: "me (dativo)", en: "me (dative)" } },
          { role: "verb", ru: "нравится", gloss: { es: "gusta (sg)", en: "is pleasing (sg)" } },
          { role: "dem", ru: "этот", gloss: { es: "este", en: "this" } },
          { role: "adj", ru: "новый", gloss: { es: "nuevo", en: "new" } },
          { role: "noun", ru: "магазин", gloss: { es: "tienda", en: "shop" } },
          { role: "connector", ru: "потому что", gloss: { es: "porque", en: "because" } },
          { role: "pron", ru: "он", gloss: { es: "él", en: "he/it" } },
          { role: "adj", ru: "хороший", gloss: { es: "bueno", en: "good" } },
        ],
        coloredExampleGloss: {
          es: "«Sé que me gusta esta tienda nueva, porque es buena.» — verbo principal (я знаю) + conector что + subordinada con gusto (мне нравится → sg, mira a «магазин») + conector porque que + 2ª subordinada con su propio verbo y adjetivo. Dos conectores encadenados: la frase crece hacia la derecha.",
          en: "'I know that I like this new shop, because it is good.' — main verb (я знаю) + connector что + subordinate with liking (мне нравится → sg, looks at 'магазин') + connector потому что + 2nd subordinate with its own verb and adjective. Two connectors chained: the sentence grows to the right.",
        },
      },
    ],
  },


  // ---------- 4. EJERCICIOS · bloques temáticos (tipos mixtos) ----------
  exercises: {
    themes: [
      // ---- Tema 1 · Adjetivos: concordancia ----
      {
        id: "theme-adj",
        title: { es: "Adjetivos · concordancia", en: "Adjectives · agreement" },
        desc: { es: "Género, número, raíz dura/blanda y reglas ortográficas.", en: "Gender, number, hard/soft stems and spelling rules." },
        items: [
          {
            kind: "choice",
            id: "l7-c1",
            context: { es: "Género masculino", en: "Masculine gender" },
            sentenceRu: "Это ___ словарь.",
            sentence: { es: "Este es un diccionario grande.", en: "This is a big dictionary." },
            options: ["большой", "большая", "большое", "большие"],
            answer: "большой",
            explanation: { es: "«словарь» es masculino → -ой (acento en desinencia): «большой словарь».", en: "'словарь' is masculine → -ой (stressed ending): 'большой словарь'." },
          },
          {
            kind: "choice",
            id: "l7-c2",
            context: { es: "Género femenino", en: "Feminine gender" },
            sentenceRu: "Это ___ гостиница.",
            sentence: { es: "Este es un hotel grande.", en: "This is a big hotel." },
            options: ["большая", "большой", "большое", "большие"],
            answer: "большая",
            explanation: { es: "«гостиница» es femenino → -ая: «большая гостиница».", en: "'гостиница' is feminine → -ая: 'большая гостиница'." },
          },
          {
            kind: "choice",
            id: "l7-c3",
            context: { es: "Tras К/Ш (regla ortográfica)", en: "After К/Ш (spelling rule)" },
            sentenceRu: "Это ___ журнал.",
            sentence: { es: "Esta es una revista buena.", en: "This is a good magazine." },
            options: ["хороший", "хорошый", "хорошая", "хорошие"],
            answer: "хороший",
            explanation: { es: "Raíz con «ш»: el masculino no lleva -ый sino -ий → «хороший журнал».", en: "Stem with 'ш': masculine takes -ий not -ый → 'хороший журнал'." },
          },
          {
            kind: "fill",
            id: "l7-f1",
            ruTemplate: "Это ___ дом. (nuevo)",
            answer: "новый",
            hint: { es: "«дом» es masculino singular: adjetivo en -ый → «новый».", en: "'дом' is masculine singular: adjective in -ый → 'новый'." },
            options: ["новый", "новая", "новое", "новые"],
          },
          {
            kind: "error",
            id: "l7-e1",
            sentenceRu: "Это новый машина.",
            errorWord: "новый",
            fixWord: "новая",
            explanation: { es: "«машина» es femenino → el adjetivo debe ser «новая», no «новый».", en: "'машина' is feminine → the adjective must be 'новая', not 'новый'." },
          },
          {
            kind: "match",
            id: "l7-m1",
            adjRu: "красивый",
            nounRu: "парк",
            gender: "m",
            gloss: { es: "parque bonito", en: "beautiful park" },
          },
          {
            kind: "match",
            id: "l7-m3",
            adjRu: "новое",
            nounRu: "окно",
            gender: "n",
            gloss: { es: "ventana nueva", en: "new window" },
          },
        ],
      },

      // ---- Tema 2 · Demostrativos ----
      {
        id: "theme-dem",
        title: { es: "Demostrativos · этот/эта/это/эти", en: "Demonstratives · этот/эта/это/эти" },
        desc: { es: "Señalar concreto: concordancia con el sustantivo.", en: "Pointing concretely: agreement with the noun." },
        items: [
          {
            kind: "choice",
            id: "l7-c4",
            context: { es: "Demostrativo femenino", en: "Feminine demonstrative" },
            sentenceRu: "Мне нравится ___ большая комната.",
            sentence: { es: "Me gusta esta habitación grande.", en: "I like this big room." },
            options: ["эта", "этот", "это", "эти"],
            answer: "эта",
            explanation: { es: "«комната» es femenino → «эта большая комната».", en: "'комната' is feminine → 'эта большая комната'." },
          },
          {
            kind: "fill",
            id: "l7-f5",
            ruTemplate: "Мне нравится ___ хорошая книга.",
            answer: "эта",
            hint: { es: "«книга» es femenino singular → demostrativo «эта».", en: "'книга' is feminine singular → demonstrative 'эта'." },
            options: ["этот", "эта", "это", "эти"],
          },
          {
            kind: "fill",
            id: "l7-f6",
            ruTemplate: "Мне нравятся ___ интересные люди.",
            answer: "эти",
            hint: { es: "«люди» es plural → demostrativo «эти».", en: "'люди' is plural → demonstrative 'эти'." },
            options: ["этот", "эта", "это", "эти"],
          },
          {
            kind: "error",
            id: "l7-e2",
            sentenceRu: "Мне нравится этот большая комната.",
            errorWord: "этот",
            fixWord: "эта",
            explanation: { es: "«комната» es femenino → el demostrativo debe ser «эта», no «этот».", en: "'комната' is feminine → the demonstrative must be 'эта', not 'этот'." },
          },
        ],
      },

      // ---- Tema 3 · Gustos y precio ----
      {
        id: "theme-likes",
        title: { es: "Gustos y precio · нравится / стоит", en: "Likes and price · нравится / стоит" },
        desc: { es: "El verbo concuerda con la COSA, no con «мне».", en: "The verb agrees with the THING, not 'мне'." },
        items: [
          {
            kind: "choice",
            id: "l7-c5",
            context: { es: "Gusto: una cosa", en: "Like: one thing" },
            sentenceRu: "Мне ___ этот журнал.",
            sentence: { es: "Me gusta esta revista.", en: "I like this magazine." },
            options: ["нравится", "нравятся"],
            answer: "нравится",
            explanation: { es: "«журнал» singular → «нравится».", en: "'журнал' singular → 'нравится'." },
          },
          {
            kind: "choice",
            id: "l7-c6",
            context: { es: "Gusto: varias cosas", en: "Like: several things" },
            sentenceRu: "Мне ___ эти цветы.",
            sentence: { es: "Me gustan estas flores.", en: "I like these flowers." },
            options: ["нравятся", "нравится"],
            answer: "нравятся",
            explanation: { es: "«цветы» plural → «нравятся».", en: "'цветы' plural → 'нравятся'." },
          },
          {
            kind: "choice",
            id: "l7-c7",
            context: { es: "Precio: varias cosas", en: "Price: several things" },
            sentenceRu: "Сколько ___ эти очки?",
            sentence: { es: "¿Cuánto cuestan estas gafas?", en: "How much are these glasses?" },
            options: ["стоят", "стоит"],
            answer: "стоят",
            explanation: { es: "«очки» plural → «стоят».", en: "'очки' plural → 'стоят'." },
          },
          {
            kind: "translate",
            id: "l7-t1",
            es: "Me gusta este parque viejo.",
            answer: "Мне нравится этот старый парк.",
            accept: ["Мне нравится этот старый парк"],
            hint: { es: "gusto (singular) + demostrativo (masculino) + adjetivo (masculino)", en: "like (singular) + demonstrative (masculine) + adjective (masculine)" },
          },
          {
            kind: "qa",
            id: "l7-qa1",
            qRu: "Сколько стоит этот зонт?",
            aRu: "55 рублей.",
            qGloss: { es: "¿Cuánto cuesta este paraguas?", en: "How much is this umbrella?" },
            aGloss: { es: "55 rublos.", en: "55 rubles." },
          },
        ],
      },

      // ---- Tema 4 · Conectores что / потому что ----
      {
        id: "theme-conn",
        title: { es: "Conectores · что / потому что", en: "Connectors · что / потому что" },
        desc: { es: "«что» añade QUÉ; «потому что» añade POR QUÉ.", en: "'что' adds WHAT; 'потому что' adds WHY." },
        items: [
          {
            kind: "choice",
            id: "l7-c8",
            context: { es: "Conector causal", en: "Causal connector" },
            sentenceRu: "Мне нравится Москва, ___ это мой родной город.",
            sentence: { es: "Me gusta Moscú porque es mi ciudad natal.", en: "I like Moscow because it's my home city." },
            options: ["потому что", "что", "а", "но"],
            answer: "потому что",
            explanation: { es: "Justifica la causa → «потому что».", en: "Justifies a cause → 'потому что'." },
          },
          {
            kind: "choice",
            id: "l7-c9",
            context: { es: "Conector completivo", en: "Completive connector" },
            sentenceRu: "Я знаю, ___ это Москва.",
            sentence: { es: "Sé que esto es Moscú.", en: "I know that this is Moscow." },
            options: ["что", "потому что", "а", "но"],
            answer: "что",
            explanation: { es: "Subordinada completiva tras «знаю» → «что».", en: "Completive clause after 'знаю' → 'что'." },
          },
          {
            kind: "order",
            id: "l7-o4",
            words: ["Я", "думаю", "что", "это", "Москва"],
            sentence: { es: "Pienso que esto es Moscú.", en: "I think that this is Moscow." },
          },
          {
            kind: "order",
            id: "l7-o5",
            words: ["Мне", "нравятся", "эти", "цветы,", "потому", "что", "они", "красивые"],
            sentence: { es: "Me gustan estas flores porque son bonitas.", en: "I like these flowers because they're beautiful." },
          },
        ],
      },

      // ---- Tema 5 · Mixto final ----
      {
        id: "theme-mix",
        title: { es: "Mixto final · integra todo el урок", en: "Mixed final · integrate the whole lesson" },
        desc: { es: "Adjetivos + demostrativos + gustos + precio + conectores, combinados.", en: "Adjectives + demonstratives + likes + price + connectors, combined." },
        items: [
          {
            kind: "fill",
            id: "l7-f2",
            ruTemplate: "Это ___ машина. (nuevo)",
            answer: "новая",
            hint: { es: "«машина» es femenino singular: adjetivo en -ая → «новая».", en: "'машина' is feminine singular: adjective in -ая → 'новая'." },
            options: ["новый", "новая", "новое", "новые"],
          },
          {
            kind: "fill",
            id: "l7-f4",
            ruTemplate: "Это ___ друзья. (nuevos)",
            answer: "новые",
            hint: { es: "«друзья» es plural: adjetivo en -ые → «новые».", en: "'друзья' is plural: adjective in -ые → 'новые'." },
            options: ["новый", "новая", "новое", "новые"],
          },
          {
            kind: "match",
            id: "l7-m2",
            adjRu: "новая",
            nounRu: "машина",
            gender: "f",
            gloss: { es: "coche nuevo", en: "new car" },
          },
          {
            kind: "match",
            id: "l7-m4",
            adjRu: "интересные",
            nounRu: "журналы",
            gender: "pl",
            gloss: { es: "revistas interesantes", en: "interesting magazines" },
          },
          {
            kind: "order",
            id: "l7-o1",
            words: ["Это", "большой", "новый", "дом"],
            sentence: { es: "Esta es una casa nueva y grande.", en: "This is a big new house." },
          },
          {
            kind: "translate",
            id: "l7-t2",
            es: "¿Cuánto cuestan estas matrioshkas?",
            answer: "Сколько стоят эти матрёшки?",
            accept: ["Сколько стоят эти матрёшки", "Сколько стоят эти матрешки"],
            hint: { es: "precio plural + demostrativo plural", en: "price plural + demonstrative plural" },
          },
          {
            kind: "qa",
            id: "l7-qa2",
            qRu: "Сколько стоят эти матрёшки?",
            aRu: "100 рублей.",
            qGloss: { es: "¿Cuánto cuestan estas matrioshkas?", en: "How much are these matryoshkas?" },
            aGloss: { es: "100 rublos.", en: "100 rubles." },
          },
        ],
      },
    ],
  },

  // ---------- 5. TEST DEL УРОК · 35 preguntas progresivas (solo escritura) ----------
  // Mini-test cerrado en modo focus. 35 ítems de respuesta libre, ordenados
  // por dificultad creciente (10 fáciles + 15 medios + 10 avanzados), con
  // categoría y trampa. Al final se entrega un diagnóstico: puntaje, áreas
  // a reforzar (por categoría) y correcciones por cada error.
  lessonTest: {
    title: { es: "Test del Урок 7", en: "Lesson 7 Test" },
    desc: {
      es: "35 preguntas de respuesta libre en orden de dificultad creciente (10 fáciles + 15 medios + 10 avanzados). Modo focus: al entrar, el resto del contenido se nubla. No se muestran las respuestas durante el test; al final recibes tu puntaje, las áreas a reforzar y las correcciones de cada error.",
      en: "35 free-answer questions in increasing difficulty (10 easy + 15 medium + 10 advanced). Focus mode: when you enter, the rest of the content is blurred. No answers are shown during the test; at the end you get your score, the areas to reinforce, and the corrections for each error.",
    },
    questions: [
      // ════════════════════════════════════════════════════════════
      //  1-10 · FÁCIL (un solo concepto, respuesta corta)
      // ════════════════════════════════════════════════════════════
      {
        id: "t1", difficulty: "easy", category: "dem",
        prompt: { es: "Escribe el demostrativo (femenino). «___ книга интересная.»", en: "Write the demonstrative (feminine). '___ книга интересная.'" },
        answer: "эта",
        trap: { es: "«книга» es femenino (acaba en -а) → «эта», no «этот» (masculino) ni «это» (neutro).", en: "'книга' is feminine (ends in -а) → 'эта', not 'этот' (masculine) or 'это' (neuter)." },
      },
      {
        id: "t2", difficulty: "easy", category: "adj",
        prompt: { es: "Escribe la terminación del adjetivo masculino. «нов___ дом»", en: "Write the masculine adjective ending. 'нов___ дом'" },
        answer: "ый",
        trap: { es: "«дом» es masculino singular → -ый. No -ая (femenino), -ое (neutro) ni -ые (plural).", en: "'дом' is masculine singular → -ый. Not -ая (feminine), -ое (neuter), or -ые (plural)." },
      },
      {
        id: "t3", difficulty: "easy", category: "dem",
        prompt: { es: "Escribe el demostrativo (neutro). «___ письмо новое.»", en: "Write the demonstrative (neuter). '___ письмо новое.'" },
        answer: "это",
        trap: { es: "«письмо» es neutro (acaba en -о) → «это».", en: "'письмо' is neuter (ends in -о) → 'это'." },
      },
      {
        id: "t4", difficulty: "easy", category: "dem",
        prompt: { es: "Escribe el demostrativo plural. «___ цветы красивые.»", en: "Write the plural demonstrative. '___ цветы красивые.'" },
        answer: "эти",
        trap: { es: "«цветы» es plural → «эти», no «этот» ni «эта» (singulares).", en: "'цветы' is plural → 'эти', not 'этот' or 'эта' (singulars)." },
      },
      {
        id: "t5", difficulty: "easy", category: "adj",
        prompt: { es: "Escribe el adjetivo masculino para «город». «Это ___ город.» (usa: nuevo)", en: "Write the masculine adjective for 'город'. 'Это ___ город.' (use: новый/nuevo)" },
        answer: "новый",
        trap: { es: "«город» (masculino singular) → «новый» (-ый). No «новая» (femenino) ni «новое» (neutro).", en: "'город' (masculine singular) → 'новый' (-ый). Not 'новая' (feminine) or 'новое' (neuter)." },
      },
      {
        id: "t6", difficulty: "easy", category: "like",
        prompt: { es: "Escribe el verbo (una cosa). «Мне ___ этот журнал.»", en: "Write the verb (one thing). 'Мне ___ этот журнал.'" },
        answer: "нравится",
        trap: { es: "«журнал» es una cosa (singular) → «нравится». El verbo mira a la COSA, no a «мне».", en: "'журнал' is one thing (singular) → 'нравится'. The verb looks at the THING, not 'мне'." },
      },
      {
        id: "t7", difficulty: "easy", category: "price",
        prompt: { es: "Escribe el verbo del precio (una cosa). «Сколько ___ этот зонт?»", en: "Write the price verb (one thing). 'Сколько ___ этот зонт?'" },
        answer: "стоит",
        trap: { es: "«зонт» es singular → «стоит», no «стоят» (plural).", en: "'зонт' is singular → 'стоит', not 'стоят' (plural)." },
      },
      {
        id: "t8", difficulty: "easy", category: "like",
        prompt: { es: "Escribe el verbo (varias cosas). «Мне ___ эти цветы.»", en: "Write the verb (several things). 'Мне ___ эти цветы.'" },
        answer: "нравятся",
        trap: { es: "«цветы» es plural → «нравятся», aunque «мне» sea singular.", en: "'цветы' is plural → 'нравятся', even though 'мне' is singular." },
      },
      {
        id: "t9", difficulty: "easy", category: "price",
        prompt: { es: "Escribe el verbo del precio (varias cosas). «Сколько ___ эти очки?»", en: "Write the price verb (several things). 'Сколько ___ эти очки?'" },
        answer: "стоят",
        trap: { es: "«очки» es pluralia tantum (solo plural) → «стоят».", en: "'очки' is pluralia tantum (only plural) → 'стоят'." },
      },
      {
        id: "t10", difficulty: "easy", category: "connector",
        prompt: { es: "Escribe el conector de información. «Я знаю, ___ ты прав.»", en: "Write the information connector. 'Я знаю, ___ ты прав.'" },
        answer: "что",
        trap: { es: "Tras «знаю» va «что» (qué sé), no «потому что» (por qué lo sé).", en: "After 'знаю' goes 'что' (what I know), not 'потому что' (why I know it)." },
      },

      // ════════════════════════════════════════════════════════════
      //  11-25 · MEDIO (combina 2 conceptos, frases cortas)
      // ════════════════════════════════════════════════════════════
      {
        id: "t11", difficulty: "medium", category: "dem",
        prompt: { es: "Escribe el demostrativo (femenino, persona). «___ красивая девушка»", en: "Write the demonstrative (feminine, person). '___ красивая девушка'" },
        answer: "эта",
        trap: { es: "«девушка» acaba en -а → femenino → «эта», aunque sea persona masculina conceptualmente no: el género sigue la terminación.", en: "'девушка' ends in -а → feminine → 'эта', even though it's a person: gender follows the ending." },
      },
      {
        id: "t12", difficulty: "medium", category: "adj",
        prompt: { es: "Escribe el adjetivo masculino para «словарь» (termina en -рь). «Это ___ словарь.» (usa: nuevo)", en: "Write the masculine adjective for 'словарь' (ends in -рь). 'Это ___ словарь.' (use: новый)" },
        answer: "новый",
        trap: { es: "«словарь» acaba en signo blando (-рь) pero es MASCULINO → «новый». El signo blando no implica género.", en: "'словарь' ends in soft sign (-рь) but is MASCULINE → 'новый'. The soft sign doesn't imply gender." },
      },
      {
        id: "t13", difficulty: "medium", category: "spelling",
        prompt: { es: "Escribe el adjetivo tras «ш» (masculino, forma completa). «Это ___ журнал.» («bueno»)", en: "Write the adjective after 'ш' (masculine, full form). 'Это ___ журнал.' ('good')" },
        answer: "хороший",
        trap: { es: "TRAMPA ORTOGRÁFICA: tras ш la -ый masculina se escribe -ий. «хорошый» NO existe.", en: "SPELLING TRAP: after ш the masculine -ый is written -ий. 'хорошый' does NOT exist." },
      },
      {
        id: "t14", difficulty: "medium", category: "spelling",
        prompt: { es: "Escribe el adjetivo con acento en la desinencia (masculino, tras ш). «Это ___ город.» («grande»)", en: "Write the adjective with stress on the ending (masculine, after ш). 'Это ___ город.' ('big')" },
        answer: "большой",
        trap: { es: "Doble regla: tras ш + acento en desinencia → -ой (no -ый, no -ий). «большый» no existe.", en: "Double rule: after ш + stress on ending → -ой (not -ый, not -ий). 'большый' doesn't exist." },
      },
      {
        id: "t15", difficulty: "medium", category: "dem",
        prompt: { es: "Escribe el demostrativo (masculino). «Мне нравится ___ синий карандаш.»", en: "Write the demonstrative (masculine). 'Мне нравится ___ синий карандаш.'" },
        answer: "этот",
        trap: { es: "«карандаш» (masculino, acaba en -ш) → «этот». No «это» (neutro).", en: "'карандаш' (masculine, ends in -ш) → 'этот'. Not 'это' (neuter)." },
      },
      {
        id: "t16", difficulty: "medium", category: "dem",
        prompt: { es: "Escribe el demostrativo plural. «Мне нравятся ___ интересные люди.»", en: "Write the plural demonstrative. 'Мне нравятся ___ интересные люди.'" },
        answer: "эти",
        trap: { es: "«люди» es el plural irregular de «человек» → «эти».", en: "'люди' is the irregular plural of 'человек' → 'эти'." },
      },
      {
        id: "t17", difficulty: "medium", category: "dem",
        prompt: { es: "Escribe el demostrativo plural. «Сколько стоят ___ дорогие часы?»", en: "Write the plural demonstrative. 'Сколько стоят ___ дорогие часы?'" },
        answer: "эти",
        trap: { es: "«часы» (reloj) es pluralia tantum → «эти» aunque hables de un solo reloj.", en: "'часы' (watch) is pluralia tantum → 'эти' even if you mean one watch." },
      },
      {
        id: "t18", difficulty: "medium", category: "adj",
        prompt: { es: "Traduce: «esta habitación grande» (femenino).", en: "Translate: 'this big room' (feminine)." },
        answer: "эта большая комната",
        accept: ["эта большая комната", "эта большая комната."],
        trap: { es: "«комната» (femenino) → «эта» + «большая» (-ая fem) + «комната». Concuerdan los tres en fem singular.", en: "'комната' (feminine) → 'эта' + 'большая' (-ая fem) + 'комната'. All three agree in fem singular." },
      },
      {
        id: "t19", difficulty: "medium", category: "like",
        prompt: { es: "Traduce: «Me gusta este parque.»", en: "Translate: 'I like this park.'" },
        answer: "Мне нравится этот парк.",
        accept: ["мне нравится этот парк", "мне нравится этот парк."],
        trap: { es: "«парк» (una cosa, singular) → «нравится» + «этот» (masculino). No «нравятся».", en: "'парк' (one thing, singular) → 'нравится' + 'этот' (masculine). Not 'нравятся'." },
      },
      {
        id: "t20", difficulty: "medium", category: "like",
        prompt: { es: "Traduce: «Me gustan estas flores.»", en: "Translate: 'I like these flowers.'" },
        answer: "Мне нравятся эти цветы.",
        accept: ["мне нравятся эти цветы", "мне нравятся эти цветы."],
        trap: { es: "«цветы» (varias cosas, plural) → «нравятся» + «эти». El plural es de la cosa, no de «мне».", en: "'цветы' (several things, plural) → 'нравятся' + 'эти'. The plural is of the thing, not 'мне'." },
      },
      {
        id: "t21", difficulty: "medium", category: "price",
        prompt: { es: "Traduce: «¿Cuánto cuesta este paraguas?» (m sg)", en: "Translate: 'How much is this umbrella?' (m sg)" },
        answer: "Сколько стоит этот зонт?",
        accept: ["сколько стоит этот зонт", "сколько стоит этот зонт?"],
        trap: { es: "«зонт» (masculino singular) → «стоит» + «этот». No «стоят» (plural).", en: "'зонт' (masculine singular) → 'стоит' + 'этот'. Not 'стоят' (plural)." },
      },
      {
        id: "t22", difficulty: "medium", category: "price",
        prompt: { es: "Traduce: «¿Cuánto cuestan estos libros?» (pl)", en: "Translate: 'How much are these books?' (pl)" },
        answer: "Сколько стоят эти книги?",
        accept: ["сколько стоят эти книги", "сколько стоят эти книги?"],
        trap: { es: "«книги» (plural) → «стоят» + «эти». No «стоит» (singular).", en: "'книги' (plural) → 'стоят' + 'эти'. Not 'стоит' (singular)." },
      },
      {
        id: "t23", difficulty: "medium", category: "connector",
        prompt: { es: "Escribe el conector de causa. «Анна любит Москву, ___ это красивый город.»", en: "Write the cause connector. 'Анна любит Москву, ___ это красивый город.'" },
        answer: "потому что",
        trap: { es: "«это красивый город» justifica POR QUÉ le gusta → «потому что», no «что».", en: "'это красивый город' justifies WHY she likes it → 'потому что', not 'что'." },
      },
      {
        id: "t24", difficulty: "medium", category: "conjugation",
        prompt: { es: "Escribe el verbo (3ª sg, vivir). «Я знаю, что Анна ___ в Москве.»", en: "Write the verb (3rd sg, to live). 'Я знаю, что Анна ___ в Москве.'" },
        answer: "живёт",
        trap: { es: "El sujeto de «живёт» es «Анна» (3ª singular), NO «я». «живу» sería 1ª singular (yo).", en: "The subject of 'живёт' is 'Анна' (3rd persona singular), NOT 'I'. 'живу' would be 1st persona singular (I)." },
      },
      {
        id: "t25", difficulty: "medium", category: "conjugation",
        prompt: { es: "Escribe el verbo (3ª sg, amar). «Я думаю, что Анна ___ этот город.»", en: "Write the verb (3rd sg, to love). 'Я думаю, что Анна ___ этот город.'" },
        answer: "любит",
        trap: { es: "«любить» es II спряжение → 3ª singular «любит» (-ит). Sujeto «Анна», no «я».", en: "'любить' is II conjugation → 3rd persona singular 'любит' (-ит). Subject 'Анна', not 'I'." },
      },

      // ════════════════════════════════════════════════════════════
      //  26-35 · AVANZADO (3+ conceptos, ortografía, conectores encadenados)
      // ════════════════════════════════════════════════════════════
      {
        id: "t26", difficulty: "hard", category: "spelling",
        prompt: { es: "Traduce: «Es un buen parque.» (masculino, usa хороший)", en: "Translate: 'It's a good park.' (masculine, use хороший)" },
        answer: "Это хороший парк.",
        accept: ["это хороший парк", "это хороший парк."],
        trap: { es: "Tras ш en «хорош-» → -ий, no -ый. «хорошый» no existe. + «парк» (masculino) concuerda.", en: "After ш in 'хорош-' → -ий, not -ый. 'хорошый' doesn't exist. + 'парк' (masculine) agrees." },
      },
      {
        id: "t27", difficulty: "hard", category: "like",
        prompt: { es: "Traduce: «Me gustan estos libros nuevos.»", en: "Translate: 'I like these new books.'" },
        answer: "Мне нравятся эти новые книги.",
        accept: ["мне нравятся эти новые книги", "мне нравятся эти новые книги."],
        trap: { es: "Cuatro elementos en plural: «нравятся» (cosa plural) + «эти» (dem plural) + «новые» (adjetivo plural -ые) + «книги» (sustantivo plural). Orden: dem + adjetivo + sustantivo.", en: "Four elements in plural: 'нравятся' (thing plural) + 'эти' (dem plural) + 'новые' (adjective plural -ые) + 'книги' (noun plural). Order: dem + adjective + noun." },
      },
      {
        id: "t28", difficulty: "hard", category: "order",
        prompt: { es: "Ordena las palabras y escribe la frase:", en: "Order the words and write the sentence:" },
        answer: "Мне нравится этот красивый парк.",
        accept: ["мне нравится этот красивый парк", "мне нравится этот красивый парк."],
        words: ["Мне", "нравится", "этот", "красивый", "парк"],
        trap: { es: "Orden atributivo ruso: dem + adjetivo + sustantivo («этот красивый парк»). El adjetivo va ANTES del sustantivo, el demostrativo antes del adjetivo.", en: "Russian attributive order: dem + adjective + noun ('этот красивый парк'). The adjective goes BEFORE the noun, the demonstrative before the adjective." },
      },
      {
        id: "t29", difficulty: "hard", category: "connector",
        prompt: { es: "Traduce: «Me gusta este parque porque es viejo.»", en: "Translate: 'I like this park because it is old.'" },
        answer: "Мне нравится этот парк, потому что он старый.",
        accept: ["мне нравится этот парк, потому что он старый", "мне нравится этот парк, потому что он старый."],
        trap: { es: "«потому что» va DESPUÉS de la principal. La subordinada lleva su propio sujeto+verbo: «он старый» (él es viejo, sin cópula en presente).", en: "'потому что' goes AFTER the main clause. The subordinate carries its own subject+verb: 'он старый' (it is old, no copula in present)." },
      },
      {
        id: "t30", difficulty: "hard", category: "connector",
        prompt: { es: "Traduce: «Sé que me gusta esta tienda nueva.»", en: "Translate: 'I know that I like this new shop.'" },
        answer: "Я знаю, что мне нравится этот новый магазин.",
        accept: ["я знаю, что мне нравится этот новый магазин", "я знаю, что мне нравится этот новый магазин."],
        trap: { es: "«Sé que…» → «Я знаю, что…» (verbo + conector QUÉ, no «потому что»). + «мне нравится» (cosa singular «магазин») + «этот новый магазин» (dem masculino + adjetivo masculino + sustantivo masculino).", en: "'I know that…' → 'Я знаю, что…' (verb + WHAT connector, not 'потому что'). + 'мне нравится' (thing singular 'магазин') + 'этот новый магазин' (dem masculine + adjective masculine + noun masculine)." },
      },
      {
        id: "t31", difficulty: "hard", category: "spelling",
        prompt: { es: "Traduce: «Me gusta este buen parque.» (usa хороший)", en: "Translate: 'I like this good park.' (use хороший)" },
        answer: "Мне нравится этот хороший парк.",
        accept: ["мне нравится этот хороший парк", "мне нравится этот хороший парк."],
        trap: { es: "Trampa doble: (1) «хороший» (-ий tras ш, no -ый). (2) «парк» (cosa singular) → «нравится» + «этот» (masculino).", en: "Double trap: (1) 'хороший' (-ий after ш, not -ый). (2) 'парк' (thing singular) → 'нравится' + 'этот' (masculine)." },
      },
      {
        id: "t32", difficulty: "hard", category: "price",
        prompt: { es: "Traduce: «¿Cuánto cuestan estos grandes relojes?» (часы es pluralia tantum)", en: "Translate: 'How much are these big watches?' (часы is pluralia tantum)" },
        answer: "Сколько стоят эти большие часы?",
        accept: ["сколько стоят эти большие часы", "сколько стоят эти большие часы?"],
        trap: { es: "«часы» (pluralia tantum, plural) → «стоят» + «эти» + «большие» (-ые plural, tras ш con acento en raíz → -ие). Cuatro elementos en plural.", en: "'часы' (pluralia tantum, plural) → 'стоят' + 'эти' + 'большие' (-ые plural, after ш with root stress → -ие). Four elements in plural." },
      },
      {
        id: "t33", difficulty: "hard", category: "conjugation",
        prompt: { es: "Traduce: «Sé que Anna vive en Moscú.»", en: "Translate: 'I know that Anna lives in Moscow.'" },
        answer: "Я знаю, что Анна живёт в Москве.",
        accept: ["я знаю, что анна живёт в москве", "я знаю, что анна живёт в москве."],
        trap: { es: "«Я знаю, что…» + sujeto de la subordinada es «Анна» (3ª singular) → «живёт» (I спряжение). «в Москве» (preposicional, locativo).", en: "'Я знаю, что…' + the subordinate's subject is 'Анна' (3rd persona singular) → 'живёт' (I conjugation). 'в Москве' (prepositional, locative)." },
      },
      {
        id: "t34", difficulty: "hard", category: "connector",
        prompt: { es: "Traduce: «Me gustan estas flores bonitas, porque son bonitas.»", en: "Translate: 'I like these beautiful flowers, because they are beautiful.'" },
        answer: "Мне нравятся эти красивые цветы, потому что они красивые.",
        accept: ["мне нравятся эти красивые цветы, потому что они красивые", "мне нравятся эти красивые цветы, потому что они красивые."],
        trap: { es: "Todo en plural: «нравятся» + «эти красивые цветы» + «потому что» + «они красивые» (subordinada con sujeto+predicado, sin cópula). Dos cláusulas encadenadas por «потому что».", en: "Everything in plural: 'нравятся' + 'эти красивые цветы' + 'потому что' + 'они красивые' (subordinate with subject+predicate, no copula). Two clauses chained by 'потому что'." },
      },
      {
        id: "t35", difficulty: "hard", category: "connector",
        prompt: { es: "Traduce: «Sé que me gusta este parque viejo.»", en: "Translate: 'I know that I like this old park.'" },
        answer: "Я знаю, что мне нравится этот старый парк.",
        accept: ["я знаю, что мне нравится этот старый парк", "я знаю, что мне нравится этот старый парк."],
        trap: { es: "Estructura completa del урок: «Я знаю, что» (verbo+QUÉ) + «мне нравится» (gusto singular) + «этот старый парк» (dem masculino + adjetivo masculino + sustantivo masculino). Dos conectores NO: aquí solo «что».", en: "Full lesson structure: 'Я знаю, что' (verb+WHAT) + 'мне нравится' (like singular) + 'этот старый парк' (dem masculine + adjective masculine + noun masculine). Not two connectors: here only 'что'." },
      },
    ],
  },
};

// Catálogo de módulos (por ahora solo el piloto L7; las demás lecciones se añaden tras validar)
export const DOROGA1_MODULES: DorogaModule[] = [L1_MODULE, L2_MODULE, L3_MODULE, L4_MODULE, L5_MODULE, L6_MODULE, L7_MODULE, L8_MODULE, L9_MODULE, L10_MODULE, L11_MODULE, L12_MODULE, L13_MODULE, L14_MODULE, L15_MODULE];
