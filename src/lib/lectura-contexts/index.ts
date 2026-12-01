// Catálogo ordenado de textos de Lectura, por nivel y dificultad.

import { LECTURA_A1 } from "./a1";
import { LECTURA_A1_EXTRA_1 } from "./a1-extra-1";
import { LECTURA_A1_EXTRA_2 } from "./a1-extra-2";
import { LECTURA_A2 } from "./a2";
import { LECTURA_A2_EXTRA_1 } from "./a2-extra-1";
import { LECTURA_A2_EXTRA_2 } from "./a2-extra-2";
import { LECTURA_B1 } from "./b1";
import { LECTURA_B1_EXTRA_1 } from "./b1-extra-1";
import { LECTURA_B1_EXTRA_2 } from "./b1-extra-2";
import { LECTURA_B2 } from "./b2";
import { LECTURA_B2_EXTRA_1 } from "./b2-extra-1";
import { LECTURA_B2_EXTRA_2 } from "./b2-extra-2";

export const LECTURA_CONTEXTS = [
  ...LECTURA_A1,
  ...LECTURA_A1_EXTRA_1,
  ...LECTURA_A1_EXTRA_2,
  ...LECTURA_A2,
  ...LECTURA_A2_EXTRA_1,
  ...LECTURA_A2_EXTRA_2,
  ...LECTURA_B1,
  ...LECTURA_B1_EXTRA_1,
  ...LECTURA_B1_EXTRA_2,
  ...LECTURA_B2,
  ...LECTURA_B2_EXTRA_1,
  ...LECTURA_B2_EXTRA_2,
] as const;
