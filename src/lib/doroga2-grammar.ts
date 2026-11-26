// ============================================================
//  GRAMÁTICA · Дорога в Россию 2 (базовый уровень B1)
//  Fuente de verdad: PDF «Дорога в Россию_2» (texto limpio, 256 págs.).
//  Cada módulo = 1 урок del libro (7 уроков en total).
//
//  Tipos compartidos: se importan de «./doroga1-grammar» (misma
//  interfaz DorogaModule, con `book: 1 | 2`). Así los módulos del
//  Libro 2 encajan en el mismo renderer (DorogaModuleView) sin tocar
//  el Libro 1.
//
//  Estructura por módulo = idéntica a Дорога 1:
//    1. subCards   — gramática pura: regla + porqué + tabla + ejemplos
//                    verbatim del PDF + micro-repaso (6 ítems) + link a teoría.
//    2. formulas   — Речевые образцы del урок.
//    3. synthesis  — algoritmo de decisión + fórmula coloreada + 3 cadenas.
//    4. exercises  — bloques temáticos con tipos variados (~18 ítems).
//    5. lessonTest — 35 preguntas progresivas (foco, solo escritura).
// ============================================================

// Re-export de los tipos compartidos para que los módulos del Libro 2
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
import { B2L1_MODULE } from "./doroga2-grammar-l1";
import { B2L2_MODULE } from "./doroga2-grammar-l2";
import { B2L3_MODULE } from "./doroga2-grammar-l3";
import { B2L4_MODULE } from "./doroga2-grammar-l4";
import { B2L5_MODULE } from "./doroga2-grammar-l5";
import { B2L6_MODULE } from "./doroga2-grammar-l6";
import { B2L7_MODULE } from "./doroga2-grammar-l7";

// Array ordenado por урок (1..7). Se va llenando a medida que se
// construyen los módulos. El selector de libro en grammar-view usa
// este array cuando book === 2.
export const DOROGA2_MODULES: DorogaModule[] = [
  B2L1_MODULE,
  B2L2_MODULE,
  B2L3_MODULE,
  B2L4_MODULE,
  B2L5_MODULE,
  B2L6_MODULE,
  B2L7_MODULE,
  // Fin del Libro 2 (базовый B1). (тест сертификационный)
];

export const DOROGA2_BOOK_META = {
  book: 2 as const,
  titleRu: "Дорога в Россию 2",
  titleEs: "Дорога в Россию 2",
  levelRu: "базовый уровень",
  levelEs: "Базовый (B1)",
  levelEn: "Basic (B1)",
  lessons: 7,
};
