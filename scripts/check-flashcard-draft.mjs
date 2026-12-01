// Validador del piloto de Flashcard borrador:
// cobertura literal de los capítulos y progresión de frecuencia de los verbos.

import { readFile } from "node:fs/promises";
import { createEscuchaLoader } from "./escucha-loader.mjs";

const loadModule = createEscuchaLoader();
const {
  FLASHCARD_DRAFT_VOCAB,
  FLASHCARD_DRAFT_VERBS,
  FLASHCARD_DRAFT_CARDS,
  FLASHCARD_DRAFT_EXCLUDED_TOKENS,
  FLASHCARD_DRAFT_OCR_TOKENS,
} = loadModule("src/lib/flashcard-draft");
const { FLASH_TEMAS } = loadModule("src/lib/flashcard-draft/card-types");
const errors = [];

function assert(condition, message) {
  if (!condition) errors.push(message);
}

const EXPECTED_CHAPTER_COUNTS = { 1: 195, 2: 173, 3: 149 };
const EXPECTED_VERB_RANGES = [1, 100];
const VALID_SOURCES = new Set([
  "doroga1-cap001",
  "doroga1-cap002",
  "doroga1-cap003",
  "glagoly-1000",
  "trki-a1",
  "trki-a2",
  "trki-b1",
  "trki-b2",
  "dictado",
  "escucha",
  "lectura",
  "elaborado",
]);
const VALID_ASPECTS = new Set(["нсв", "св"]);

// Solo se unifican mayúsculas: ё y е son letras distintas (Ёё ≠ её).
const normalize = (value) => value.toLowerCase();
const inventoryTokens = new Set();
const inventoryPerChapter = new Map();
for (const [chapter, expected] of Object.entries(EXPECTED_CHAPTER_COUNTS)) {
  const data = JSON.parse(
    await readFile(
      `extract/flashcard_draft/inventory-cap${String(chapter).padStart(3, "0")}.json`,
      "utf8"
    )
  );
  assert(data.length === expected, `cap0${chapter}: ${data.length} tokens, esperados ${expected}`);
  const tokens = new Set();
  for (const entry of data) {
    const key = normalize(entry.ru);
    // Letras y sílabas de los ejercicios fonéticos están documentadas en el
    // inventario, pero no se convierten en tarjetas de vocabulario.
    if (FLASHCARD_DRAFT_EXCLUDED_TOKENS.has(key)) continue;
    tokens.add(key);
    inventoryTokens.add(key);
  }
  inventoryPerChapter.set(Number(chapter), tokens);
}

const verbSource = JSON.parse(
  await readFile("extract/flashcard_draft/verbs-1000.json", "utf8")
);
const verbByRank = new Map(verbSource.map((entry) => [entry.rank, entry.ru]));

const ids = new Set();
const vocabCounts = { 1: 0, 2: 0, 3: 0 };
const coveredTokens = new Set();
const posWithUsage = new Set();
let vocabExamples = 0;

for (const entry of FLASHCARD_DRAFT_VOCAB) {
  assert(!ids.has(entry.id), `${entry.id}: id de tarjeta duplicado`);
  ids.add(entry.id);
  assert(
    !["letra", "sílaba"].includes(entry.pos),
    `${entry.id}: ${entry.pos} no es vocabulario`
  );
  assert(!!entry.ru && !!entry.lemma, `${entry.id}: falta ruso o lema`);
  assert(entry.senses.length > 0, `${entry.id}: sin sentidos`);
  if (entry.level !== "A1") {
    // Niveles A2/B1/B2: validación estructural mínima (el curado completo
    // se audita por capítulo cuando se cierre cada nivel).
    if (entry.pos === "sustantivo") {
      assert(
        ["m", "f", "n", "pl"].includes(entry.gender),
        `${entry.id}: falta género para ${entry.pos}`
      );
    }
    continue;
  }
  assert(entry.level === "A1", `${entry.id}: nivel incorrecto`);
  assert(entry.book === "Дорога в Россию 1", `${entry.id}: libro incorrecto`);
  assert([1, 2, 3].includes(entry.chapter), `${entry.id}: capítulo fuera del piloto`);
  const key = normalize(entry.ru);
  assert(!coveredTokens.has(key), `${entry.id}: variante de mayúsculas duplicada ${entry.ru}`);
  coveredTokens.add(key);
  if (entry.pos === "sustantivo") {
    assert(
      ["m", "f", "n", "pl"].includes(entry.gender),
      `${entry.id}: falta género para ${entry.pos}`
    );
  }
  if (entry.pos === "pronombre") {
    assert(!!entry.usage, `${entry.id}: falta nota de uso para pronombre`);
  }
  if (entry.usage) {
    posWithUsage.add(entry.pos);
    assert(
      entry.usage.forms.length > 0 &&
        entry.usage.with.length > 0 &&
        !!entry.usage.general &&
        entry.usage.patterns.length > 0 &&
        !!entry.usage.es &&
        !!entry.usage.en,
      `${entry.id}: nota de uso incompleta`
    );
    assert(
      entry.usage.general.includes("→"),
      `${entry.id}: la fórmula general no muestra la regla (→)`
    );
    assert(
      entry.usage.patterns.every((pattern) => pattern.includes("→")),
      `${entry.id}: alguna aplicación no muestra su desenlace (→)`
    );
    if (entry.usage.note) {
      assert(
        !!entry.usage.note.es && !!entry.usage.note.en,
        `${entry.id}: nota puntual incompleta`
      );
    }
    if (entry.usage.details) {
      assert(
        entry.usage.details.length > 0 &&
          entry.usage.details.every(
            (detail) => !!detail.ru && !!detail.es && !!detail.en
          ),
        `${entry.id}: detalle bilingüe incompleto`
      );
    }
  }
  for (const sense of entry.senses) {
    assert(!!sense.es, `${entry.id}: glosa vacía`);
    assert(
      !/s[ií]lab[аa]/i.test(sense.es),
      `${entry.id}: sentido fonético en una tarjeta de vocabulario: ${sense.es}`
    );
    assert(sense.examples.length > 0, `${entry.id}: sentido sin ejemplos`);
    for (const example of sense.examples) {
      assert(!!example.ru && !!example.es, `${entry.id}: ejemplo incompleto`);
      assert(VALID_SOURCES.has(example.source), `${entry.id}: fuente desconocida ${example.source}`);
      vocabExamples += 1;
    }
  }
  assert(
    entry.relatedTo.some(
      (item) => item.module === "doroga1" && item.id === `cap00${entry.chapter}`
    ),
    `${entry.id}: falta referencia doroga1/cap00${entry.chapter}`
  );
  assert(
    inventoryPerChapter.get(entry.chapter).has(key) ||
      [...FLASHCARD_DRAFT_OCR_TOKENS].some(
        (token) =>
          normalize(token.to) === key &&
          inventoryPerChapter.get(entry.chapter).has(token.from)
      ),
    `${entry.id}: ${entry.ru} no aparece en el capítulo ${entry.chapter}`
  );
  vocabCounts[entry.chapter] = (vocabCounts[entry.chapter] ?? 0) + 1;
}

for (const pos of new Set(FLASHCARD_DRAFT_VOCAB.map((entry) => entry.pos))) {
  assert(posWithUsage.has(pos), `la etiqueta ${pos} no tiene ninguna nota de uso de muestra`);
}

const correctedTokens = new Set(
  [...FLASHCARD_DRAFT_OCR_TOKENS].map((token) => token.from)
);
for (const token of inventoryTokens) {
  assert(
    coveredTokens.has(token) || correctedTokens.has(token),
    `falta tarjeta para ${token}`
  );
}
for (const token of coveredTokens) {
  assert(
    inventoryTokens.has(token) ||
      [...FLASHCARD_DRAFT_OCR_TOKENS].some((fix) => fix.to === token),
    `tarjeta sobrante ${token}`
  );
}

let verbExamples = 0;
FLASHCARD_DRAFT_VERBS.forEach((verb, position) => {
  const expectedRank = position + 1;
  assert(verb.rank === expectedRank, `puesto ${position + 1}: rango ${verb.rank} fuera de orden`);
  assert(expectedRank <= EXPECTED_VERB_RANGES[1], `rango ${verb.rank} fuera del piloto`);
  assert(!ids.has(verb.id), `${verb.id}: id de tarjeta duplicado`);
  ids.add(verb.id);
  assert(verb.ru === verbByRank.get(expectedRank), `rango ${expectedRank}: infinitivo ${verb.ru} incorrecto`);
  assert(!!verb.translation, `rango ${expectedRank}: falta traducción`);
  assert(VALID_ASPECTS.has(verb.aspect), `rango ${expectedRank}: aspecto ${verb.aspect} inválido`);
  assert(
    Object.values(verb.conjugations).some((value) => !!value),
    `rango ${expectedRank}: sin conjugaciones`
  );
  assert(verb.examples.length >= 2, `rango ${expectedRank}: menos de 2 ejemplos`);
  for (const example of verb.examples) {
    assert(!!example.ru && !!example.es, `rango ${expectedRank}: ejemplo incompleto`);
    assert(VALID_SOURCES.has(example.source), `rango ${expectedRank}: fuente desconocida`);
    verbExamples += 1;
  }
  assert(
    verb.relatedTo.some(
      (item) => item.module === "glagoly-1000" && item.id === `rank-${String(expectedRank).padStart(4, "0")}`
    ),
    `rango ${expectedRank}: referencia de frecuencia incorrecta`
  );
});
assert(
  FLASHCARD_DRAFT_VERBS.length === EXPECTED_VERB_RANGES[1],
  `${FLASHCARD_DRAFT_VERBS.length} verbos, esperados ${EXPECTED_VERB_RANGES[1]}`
);

// ---------------------------------------------------------------------------
// Esquema lexicográfico canónico de cada FlashCard.
// ---------------------------------------------------------------------------

const VALID_TIPOS = new Set([
  "sustantivo",
  "verbo",
  "adjetivo",
  "adverbio",
  "pronombre",
  "numeral",
  "preposicion",
  "conjuncion",
  "particula",
  "interjeccion",
  "palabra_predicativa",
  "participio",
  "gerundio",
  "expresion",
]);
const VALID_SUBTIPOS = new Set([
  "personal",
  "reflexivo",
  "posesivo",
  "demostrativo",
  "interrogativo",
  "relativo",
  "indefinido",
  "negativo",
  "determinativo",
  "reciproco",
  "calificativo",
  "relativo",
  "posesivo",
  "modo",
  "lugar",
  "tiempo",
  "cantidad",
  "causa",
  "cardinal",
  "ordinal",
  "colectivo",
  "coordinante",
  "subordinante",
  "negativa",
  "interrogativa",
  "enfatica",
  "modal",
  "limitativa",
  "saludo",
  "cortesia",
  "refran",
  "locucion",
  "frase_util",
]);
const VALID_ALERTAS = new Set([
  "irregular",
  "excepcion_genero",
  "solo_singular",
  "solo_plural",
  "indeclinable",
  "vocal_fugitiva",
  "defectivo",
  "impersonal",
  "homografo",
  "falso_amigo",
  "verbo_de_movimiento",
  "rige_caso_inesperado",
  "aspecto_irregular",
]);
const VALID_REGISTROS = new Set([
  "neutral",
  "formal",
  "libresco",
  "coloquial",
  "vulgar",
  "arcaico",
  "jerga",
]);
const VALID_NIVELES = new Set(["A1", "A2", "B1", "B2", "C1", "C2"]);
const VALID_RELACIONES = new Set(["igual", "distinto", "falso_amigo", "sin_equivalente"]);
const VALID_FRECUENCIAS = new Set(["alta", "media", "baja"]);
const VALID_CONFIANZAS = new Set(["alta", "media", "baja"]);
const VALID_TEMAS = new Set(FLASH_TEMAS);
const COMBINING_ACUTE = /\u0301/u;
// Apóstrofo usado como acento tras una vocal rusa; las comillas tipográficas
// que rodean una palabra no cuentan.
const STRESS_APOSTROPHE = /[АЕЁИОУЫЭЮЯаеёиоуыэюя]['’`´]/u;
const RUSSIAN = /[А-Яа-яЁё]/u;

const FORMA_REQUIRED = {
  sustantivo: ["genero"],
  verbo: ["aspecto"],
  pronombre: ["caso", "numero", "lema"],
  adjetivo: ["tipo"],
  numeral: [],
  adverbio: ["subtipo"],
  preposicion: ["casos_que_rige"],
  conjuncion: ["subtipo"],
  particula: ["subtipo"],
  interjeccion: ["situacion"],
  palabra_predicativa: ["construccion"],
  participio: ["verbo_base"],
  gerundio: ["verbo_base"],
  expresion: ["situacion"],
};

const cardIds = new Set();
const cardsWithYo = FLASHCARD_DRAFT_CARDS.filter((card) =>
  /[Ёё]/u.test(`${card.palabra}${card.lema}${card.acento_oculto}`)
).length;

function collectStrings(value, path, out) {
  if (typeof value === "string") {
    out.push([path, value]);
  } else if (Array.isArray(value)) {
    value.forEach((item, index) => collectStrings(item, `${path}[${index}]`, out));
  } else if (value && typeof value === "object") {
    for (const [key, item] of Object.entries(value)) {
      if (key === "acento_oculto") continue;
      collectStrings(item, path ? `${path}.${key}` : key, out);
    }
  }
  return out;
}

function wordCount(value) {
  return (value.replace(/\*\*/g, "").match(/[А-Яа-яЁё-]+/gu) ?? []).length;
}

for (const card of FLASHCARD_DRAFT_CARDS) {
  const id = card.id || "(sin id)";
  assert(!!card.id && !cardIds.has(card.id), `${id}: id vacío o duplicado`);
  cardIds.add(card.id);
  assert(!!card.palabra && !!card.lema, `${id}: falta palabra o lema`);
  assert(VALID_TIPOS.has(card.tipo), `${id}: tipo fuera de la lista cerrada`);
  assert(
    card.subtipo === null || VALID_SUBTIPOS.has(card.subtipo),
    `${id}: subtipo fuera de la lista cerrada`
  );
  assert(Array.isArray(card.tema) && card.tema.length >= 1, `${id}: sin tema`);
  assert(card.tema.length <= 2, `${id}: más de dos temas`);
  assert(card.tema.every((tema) => VALID_TEMAS.has(tema)), `${id}: tema desconocido`);
  assert(VALID_NIVELES.has(card.nivel), `${id}: nivel inválido`);
  assert(VALID_FRECUENCIAS.has(card.frecuencia), `${id}: frecuencia inválida`);
  assert(VALID_REGISTROS.has(card.registro), `${id}: registro inválido`);
  assert(
    Number.isInteger(card.dificultad_hispano) &&
      card.dificultad_hispano >= 1 &&
      card.dificultad_hispano <= 5,
    `${id}: dificultad fuera de 1–5`
  );
  assert(card.alertas.every((alerta) => VALID_ALERTAS.has(alerta)), `${id}: alerta desconocida`);
  assert(!!card.acento_oculto && RUSSIAN.test(card.acento_oculto), `${id}: falta acento_oculto`);
  const accentVowels = (card.acento_oculto.match(/[АЕЁИОУЫЭЮЯаеёиоуыэюя]/gu) ?? []).length;
  const accentMarks = (card.acento_oculto.match(/\u0301/gu) ?? []).length;
  const yoCount = (card.acento_oculto.match(/[Ёё]/gu) ?? []).length;
  assert(
    accentVowels <= 1 ? accentMarks <= 1 : accentMarks === 1 || yoCount >= 1,
    `${id}: acento_oculto incoherente con el número de sílabas`
  );
  assert(
    /[Ёё]/u.test(card.palabra) === /[Ёё]/u.test(card.acento_oculto),
    `${id}: ё no coincide entre palabra y acento_oculto`
  );
  assert(
    !card.alertas.includes("solo_singular") || card.panel.forma?.solo_sg === true,
    `${id}: alerta de solo singular sin dato en forma`
  );
  assert(
    !card.alertas.includes("solo_plural") || card.panel.forma?.solo_pl === true,
    `${id}: alerta de solo plural sin dato en forma`
  );

  assert(Array.isArray(card.anverso.etiquetas) && card.anverso.etiquetas.length > 0, `${id}: sin etiquetas`);
  assert(!!card.anverso.dato_clave, `${id}: falta dato_clave`);
  switch (card.tipo) {
    case "sustantivo":
      assert(
        /(masculino|femenino|neutro|plural)/u.test(card.anverso.dato_clave) &&
          /(animado|inanimado)/u.test(card.anverso.dato_clave),
        `${id}: dato_clave de sustantivo sin género y animacidad`
      );
      break;
    case "verbo":
      assert(
        /(нсв|св)/u.test(card.anverso.dato_clave),
        `${id}: dato_clave de verbo sin aspecto`
      );
      break;
    case "pronombre":
      assert(
        /lema:/u.test(card.anverso.dato_clave) && /(caso|singular|plural)/u.test(card.anverso.dato_clave),
        `${id}: dato_clave de pronombre sin caso, número o lema`
      );
      break;
    case "preposicion":
      assert(
        /(Nom|Gen|Dat|Acus|Instr|Prepos|nominativo|genitivo|dativo|acusativo|instrumental|preposicional)/u.test(
          card.anverso.dato_clave
        ),
        `${id}: dato_clave de preposición sin casos`
      );
      break;
    case "adjetivo":
      assert(
        /adjetivo|calificativo|relativo|posesivo/u.test(card.anverso.dato_clave),
        `${id}: dato_clave de adjetivo sin tipo`
      );
      break;
    case "palabra_predicativa":
      assert(
        card.anverso.dato_clave.length > 3,
        `${id}: dato_clave de palabra predicativa sin construcción`
      );
      break;
    default:
      break;
  }

  assert(
    card.reverso.traducciones.length >= 1 && card.reverso.traducciones.length <= 3,
    `${id}: entre 1 y 3 traducciones`
  );
  assert(
    card.es_forma ? !!card.reverso.forma_de : card.reverso.forma_de === null,
    `${id}: forma_de incoherente con es_forma`
  );
  assert(
    card.es_forma ? !!card.enlaces.lema : card.enlaces.lema === null,
    `${id}: enlaces.lema incoherente con es_forma`
  );

  assert(!!card.panel.forma, `${id}: falta panel.forma`);
  for (const key of FORMA_REQUIRED[card.tipo] ?? []) {
    assert(
      card.panel.forma && card.panel.forma[key] != null,
      `${id}: panel.forma.${key} obligatorio para ${card.tipo}`
    );
  }
  assert(!!card.panel.esencial.formula, `${id}: falta fórmula de uso`);
  assert(
    VALID_RELACIONES.has(card.panel.esencial.paralelo_es.relacion),
    `${id}: relación con el español inválida`
  );
  assert(!!card.panel.esencial.paralelo_es.nota, `${id}: falta nota de paralelo`);
  assert(
    card.panel.esencial.ejemplo_basico >= 0 && card.panel.esencial.ejemplo_basico <= 2,
    `${id}: ejemplo_basico fuera de 0–2`
  );
  assert(
    card.panel.colocaciones.length >= 3 && card.panel.colocaciones.length <= 5,
    `${id}: entre 3 y 5 colocaciones`
  );
  assert(card.panel.ejemplos.length === 3, `${id}: deben ser tres ejemplos`);
  card.panel.ejemplos.forEach((example, index) => {
    assert(!!example.ru && !!example.es && !!example.foco, `${id}: ejemplo ${index + 1} incompleto`);
    assert(/\*\*.+\*\*/u.test(example.ru), `${id}: ejemplo ${index + 1} sin palabra objetivo en negrita`);
    assert(!/[[\]]/u.test(example.ru), `${id}: ejemplo ${index + 1} con transcripción`);
    assert(!/:\s/u.test(example.ru), `${id}: ejemplo ${index + 1} es un enunciado de ejercicio`);
    assert(!/\s[-—]\s/u.test(example.ru), `${id}: ejemplo ${index + 1} es una lista de palabras`);
    assert(wordCount(example.ru) >= 2, `${id}: ejemplo ${index + 1} sin frase`);
    const target = example.ru.match(/\*\*(.+?)\*\*/u)?.[1] ?? "";
    assert(
      RUSSIAN.test(target),
      `${id}: ejemplo ${index + 1} no resalta una forma rusa`
    );
  });
  const basicExamples = card.anverso.etiquetas.filter((etiqueta) => etiqueta === "A1").length;
  assert(basicExamples <= 1, `${id}: nivel A1 duplicado en etiquetas`);

  assert(
    !!card.ejercicios.es_ru || !!card.ejercicios.cloze || !!card.ejercicios.eleccion,
    `${id}: sin ningún ejercicio`
  );
  if (card.ejercicios.es_ru) {
    assert(
      !!card.ejercicios.es_ru.frase_es && !!card.ejercicios.es_ru.respuesta_ru,
      `${id}: ejercicio ES→RU incompleto`
    );
  }
  if (card.ejercicios.cloze) {
    assert(
      !!card.ejercicios.cloze.frase &&
        !!card.ejercicios.cloze.respuesta &&
        !!card.ejercicios.cloze.pista,
      `${id}: cloze incompleto`
    );
    assert(/___/u.test(card.ejercicios.cloze.frase), `${id}: cloze sin hueco`);
  }
  if (card.ejercicios.eleccion) {
    assert(
      card.ejercicios.eleccion.opciones.length >= 2 &&
        card.ejercicios.eleccion.opciones.includes(card.ejercicios.eleccion.respuesta),
      `${id}: elección sin opciones válidas`
    );
  }

  assert(VALID_CONFIANZAS.has(card.calidad.confianza), `${id}: confianza inválida`);
  assert(Array.isArray(card.calidad.revisar), `${id}: revisar no es lista`);
  assert(
    card.calidad.revisar.length > 0 || card.calidad.confianza === "alta",
    `${id}: una tarjeta sin avisos debe tener confianza alta`
  );

  for (const [path, text] of collectStrings(card, "", [])) {
    assert(!COMBINING_ACUTE.test(text), `${id}: acento visible fuera de acento_oculto (${path})`);
    assert(!STRESS_APOSTROPHE.test(text), `${id}: apóstrofo de acento en texto ruso (${path})`);
  }
}
assert(cardsWithYo > 0, "el piloto debe conservar palabras con ё");

const reviewMode = process.argv.includes("--review");
const verdict = errors.some((error) => /\((sin id)\)|id vacío|falta palabra/.test(error))
  ? "rechazar"
  : errors.length
    ? "corregir"
    : "ok";
if (reviewMode) {
  console.log(JSON.stringify({ veredicto: verdict, errores: errors }, null, 2));
  process.exit(verdict === "ok" ? 0 : 1);
}

if (errors.length) {
  console.error(`ERRORES (${errors.length}):`);
  const limit = process.argv.includes("--all") ? errors.length : 40;
  for (const error of errors.slice(0, limit)) console.error(`- ${error}`);
  if (errors.length > limit) console.error(`- … y ${errors.length - limit} más`);
  process.exit(1);
}

const vocabTotal = Object.values(vocabCounts).reduce((sum, count) => sum + count, 0);
console.log(
  `OK · ${vocabTotal} tarjetas de vocabulario (cap001 ${vocabCounts[1]} · cap002 ${vocabCounts[2]} · cap003 ${vocabCounts[3]}) · ${vocabExamples} ejemplos`
);
console.log(
  `OK · ${FLASHCARD_DRAFT_VERBS.length} verbos por frecuencia (1–${EXPECTED_VERB_RANGES[1]}) · ${verbExamples} ejemplos`
);
console.log(
  `OK · ${FLASHCARD_DRAFT_CARDS.length} tarjetas canónicas · esquema lexicográfico · ${cardsWithYo} con ё`
);
