// ============================================================
//  GRAMÁTICA · Дорога в Россию 3 (сертификационный уровень B2 / ТРКИ-2)
//  Fuente de verdad: PDF «Дорога в Россию_3» (первый уровень - II, 379 págs.).
//  Cada módulo = 1 урок del libro (9 уроков en total + тест ТРКИ-2).
//
//  Tipos compartidos: se importan de «./doroga1-grammar» (misma
//  interfaz DorogaModule, con `book: 1 | 2 | 3`). Así los módulos del
//  Libro 3 encajan en el mismo renderer (DorogaModuleView) sin tocar
//  los Libros 1 y 2.
//
//  Estructura por módulo = idéntica a Дорога 1 y 2:
//    1. subCards   — gramática pura: regla + porqué + tabla + ejemplos
//                    verbatim del PDF + micro-repaso (6 ítems) + link a teoría.
//    2. formulas   — Речевые образцы del урок.
//    3. synthesis  — algoritmo de decisión + fórmula coloreada + 3 cadenas.
//    4. exercises  — bloques temáticos con tipos variados (~18 ítems).
//    5. lessonTest — 35 preguntas progresivas (foco, solo escritura).
//
//  Saltos B1 → B2 que introduce el Libro 3 (mapeo por урок, verificado contra el PDF):
//    L1  переходные/непереходные глаголы + пассивные конструкции (НСВ -ся + СВ краткие
//        причастия) + 5 usos de -СЯ (собственно/взаимно-возвратные, непроизвольные, sin-par)
//    L2  действительные причастия наст. (от НСВ, -ущ-/-ющ-/-ащ-/-ящ-) + прош. (от НСВ/СВ, -вш-/-ш-)
//    L3  страдательные причастия наст. (от НСВ, -ем-/-им-) + прош. (от СВ, -нн-/-енн-/-т-) + краткая форма
//    L4  имя прилагательное: степени сравнения (сравн. simple -ее/-е + mutaciones + compuesta более;
//        превосх. simple -ейший/-айший + compuesta самый + наи-) + полная/краткая форма (predicado) +
//        определительные отношения (Таблица 3: 10 vías de «какой?» + relativas который/где/куда/откуда/когда)
//    L5  глаголы движения: без приставок (идти/ходить, ехать/ездить) + с приставками (I группа)
//    L6  глаголы движения (продолж.): сопоставление видов + II группа приставок + переносные значения
//    L7  числительные + деепричастия (НСВ/СВ) + выражение меры/степени в сложном предложении
//    L8  сложное предложение: временные отношения (+ деепричастный оборот) + условные (если / если бы)
//    L9  сложное предложение: причинно-следственные + целевые + уступительные отношения + тест ТРКИ-2
// ============================================================

// Re-export de los tipos compartidos para que los módulos del Libro 3
// puedan importarlos desde aquí si se prefiere (actualmente importan
// directamente de «./doroga1-grammar»).
export type {
  DorogaModule,
  Localized,
  Example,
  GrammarTable,
  GrammarSubCard,
  RuleStructured,
  RulePoint,
  MicroCheckItem,
  LinkTheory,
  FormulaCard,
  SynthesisCard,
  Algorithm,
  AlgorithmStep,
  AlgorithmBranch,
  FormulaBlock,
  FormulaSlot,
  FormulaPiece,
  FlowStage,
  BuildChain,
  ExerciseSet,
  ExerciseTheme,
  MixedExercise,
  ChoiceItem,
  FillItem,
  MatchItem,
  OrderItem,
  TranslateItem,
  ErrorItem,
  QaMatchItem,
  LessonTest,
  TestQuestion,
  TestCategory,
  ReviewDifficulty,
  Fase,
  Tone,
  GrammarRole,
} from "./doroga1-grammar";

import type { DorogaModule } from "./doroga1-grammar";
import { B3L1_MODULE } from "./doroga3-grammar-l1";
import { B3L2_MODULE } from "./doroga3-grammar-l2";
import { B3L3_MODULE } from "./doroga3-grammar-l3";
import { B3L4_MODULE } from "./doroga3-grammar-l4";
import { B3L5_MODULE } from "./doroga3-grammar-l5";
import { B3L6_MODULE } from "./doroga3-grammar-l6";
import { B3L7_MODULE } from "./doroga3-grammar-l7";
import { B3L8_MODULE } from "./doroga3-grammar-l8";
import { B3L9_MODULE } from "./doroga3-grammar-l9";

// Array ordenado por урок (1..9). Se va llenando a medida que se
// construyen los módulos. El selector de libro en grammar-view usa
// este array cuando book === 3.
export const DOROGA3_MODULES: DorogaModule[] = [
  B3L1_MODULE,
  B3L2_MODULE,
  B3L3_MODULE, // страдательные причастия (наст. от НСВ + прош. от СВ) + краткая форма
  B3L4_MODULE, // имя прилагательное: степени сравнения прил./наречий + полная/краткая форма + определительные отношения
  B3L5_MODULE, // глаголы движения: без приставок (8 parejas I/II) + с приставками I группа (12 espaciales: по-/при-/у-/вы-/в-/до-/про-/об-/под-/от-/пере-/за-)
  B3L6_MODULE, // глаголы движения (продолж.): сопоставление видов (НСВ приходил vs СВ пришёл) + 14 НСV приставки (Табл. 2) + 2 recíprocas (с-+-ся сходиться / рас-+-ся расходиться) + excepción по-+II=СВ + переносные значения (идти/везти/вести/носить)
  B3L7_MODULE, // числительные (7 grupos declinación cardinales + ordinales + fracciones полтора/половина/пол- + approx более/около+Р.2 + gobierno 1/2-4/5+) + деепричастия НСВ -а/-я (simultáneo) / СВ -в/-вши (anterior) + деепричастный оборот (4 funciones cuando/если/хотя/и + sujeto común) + выражение меры и степени (так...как/что, такой...как будто/что)
  B3L8_MODULE, // сложное предложение: временные отношения (простое: до/перед/накануне/во время/после/через/за...до + Р./Т./В.) + сложное: одновременность (когда/в то время как/пока + НСВ) + пока не + СВ (hasta que, «не» no niega) + последовательность (до того как/перед тем как/прежде чем + inf. antes; когда/после того как/как только + СВ después) + условные (реальное если + fut./pres. (то); ирреальное если бы + pasado + бы; при + П. / деепричастный оборот)
  B3L9_MODULE, // сложное предложение (cierre del Libro 3 + ТРКИ-2): причинно-следственные (простое: благодаря+Д. (+) / из-за+Р. (−) / в результате+Р. / от+Р. emoción-muerte + деепр.; сложное: потому что (DESPUÉS) / так как (ANTES-DESPUÉС) / благодаря-из-за-в результате того что; следствие: поэтому / в результате чего / так что) + целевые (простое: для+Р. / ради+Р. / с целью+Р.; сложное: чтобы + инф. mismo suj. / чтобы + pasado -л suj. dist. (=subjuntivo) / для того чтобы) + уступительные (простое: несмотря на+В. + деепр. рискуя; сложное: несмотря на то что / хотя siempre indicativo) + тест ТРКИ-2 (cierre B2)
  // Fin del Libro 3 (сертификационный B2). (тест ТРКИ-2 al final del Урока 9)
];

export const DOROGA3_BOOK_META = {
  book: 3 as const,
  titleRu: "Дорога в Россию 3",
  titleEs: "Дорога в Россию 3",
  levelRu: "сертификационный уровень (I)",
  levelEs: "Сертификационный (B2)",
  levelEn: "Certification (B2)",
  lessons: 9,
};
