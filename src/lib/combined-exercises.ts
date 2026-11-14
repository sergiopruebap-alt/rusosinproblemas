// ============================================================
//  EJERCICIOS COMBINADOS — Libro 1 (элементарный, A1) + Libro 2 (базовый, A2)
//  Cada juego existente importa de aquí para servir contenido de ambos libros.
//  Los items del Libro 1 se etiquetan con book:1; los del Libro 2 ya traen book:2.
// ============================================================

import {
  LISTENING_TASKS,
  READING_COMP_TEXTS,
  NARRATE_TASKS,
  WRITE_TASKS,
  DESCRIBE_TASKS,
  DIALOGUE_TASKS,
  PICTURE_TASKS,
} from "./book1-data";
import {
  LISTENING_TASKS_B2,
  READING_COMP_TEXTS_B2,
  NARRATE_TASKS_B2,
  WRITE_TASKS_B2,
  DESCRIBE_TASKS_B2,
  DIALOGUE_TASKS_B2,
  PICTURE_TASKS_B2,
} from "./book2-data";

// Tag de libro: los items del Libro 1 reciben book = 1
const tag1 = <T extends object>(arr: T[]): (T & { book: number })[] =>
  arr.map((x) => ({ ...x, book: 1 }));

export const ALL_LISTENING = [...tag1(LISTENING_TASKS), ...LISTENING_TASKS_B2];
export const ALL_READING_COMP = [...tag1(READING_COMP_TEXTS), ...READING_COMP_TEXTS_B2];
export const ALL_NARRATE = [...tag1(NARRATE_TASKS), ...NARRATE_TASKS_B2];
export const ALL_WRITE = [...tag1(WRITE_TASKS), ...WRITE_TASKS_B2];
export const ALL_DESCRIBE = [...tag1(DESCRIBE_TASKS), ...DESCRIBE_TASKS_B2];
export const ALL_DIALOGUE = [...tag1(DIALOGUE_TASKS), ...DIALOGUE_TASKS_B2];
export const ALL_PICTURE = [...tag1(PICTURE_TASKS), ...PICTURE_TASKS_B2];
