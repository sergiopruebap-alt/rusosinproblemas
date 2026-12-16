// Auditoría de los ítems de Micro-repaso (bloques `microCheck` de src/lib/doroga*-grammar*.ts).
// Uso: npm run check:microcheck [-- doroga1]   → el filtro opcional limita a un libro.
// Sale con código 1 si hay hallazgos (sirve de guarda en CI). La sección «answerInExamples»
// es solo informativa: la frase resuelta aparece en los ejemplos de la misma tarjeta.
// Regla de fondo: antes de responder no se ve la respuesta ni en la premisa (ru), ni en el
// prompt, ni en las opciones; y el prompt no repite la premisa ni da la categoría que ella muestra.
import fs from 'fs';
import path from 'path';

const filter = process.argv[2] ?? '';
const dir = 'src/lib';
const files = fs
  .readdirSync(dir)
  .filter((f) => /^doroga\d-grammar(-l\d+)?\.ts$/.test(f) && f.includes(filter))
  .sort();

const STR = '"((?:[^"\\\\]|\\\\.)*)"';
const lineAt = (src, idx) => src.slice(0, idx).split('\n').length;
const escRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const stripEnd = (s) => s.trim().replace(/[.!?]+$/, '').toLowerCase();

// Índice de la comilla de cierre del string que empieza en src[i].
function skipString(src, i) {
  for (let j = i + 1; j < src.length; j++) {
    if (src[j] === '\\') j++;
    else if (src[j] === '"') return j;
  }
  return src.length - 1;
}

// Índice del ']' que cierra el '[' situado en src[open], ignorando corchetes dentro de strings.
function closeArray(src, open) {
  let depth = 0;
  for (let i = open; i < src.length; i++) {
    if (src[i] === '"') i = skipString(src, i);
    else if (src[i] === '[') depth++;
    else if (src[i] === ']' && --depth === 0) return i;
  }
  return src.length - 1;
}

// Strings del array declarado con `key: [ ... ]` dentro de `text` (p. ej. `options`).
function arrayOf(text, key) {
  const k = text.search(new RegExp(`\\b${key}:\\s*\\[`));
  if (k < 0) return [];
  const open = text.indexOf('[', k);
  return [...text.slice(open, closeArray(text, open) + 1).matchAll(new RegExp(STR, 'g'))].map((x) => x[1]);
}

// ¿`hay` contiene `needle` como palabra o frase completa (no dentro de otra palabra)?
function hasPhrase(hay, needle) {
  const n = needle.trim().toLowerCase();
  if (!n) return false;
  const h = hay.toLowerCase();
  if (/^\p{L}/u.test(n) && /\p{L}$/u.test(n)) {
    return new RegExp(`(^|[^\\p{L}\\p{N}])${escRe(n)}(?![\\p{L}\\p{N}])`, 'u').test(h);
  }
  return h.includes(n);
}

// Texto a buscar: si la respuesta termina en puntuación de frase se busca con ella
// en la comprobación estricta (`answerInRu`).
const needle = (s) => (/[.?!]$/.test(s.trim()) ? s.trim() : stripEnd(s)).toLowerCase();

// Normalización «holgada»: minúsculas, sin tildes rusas, solo letras, cifras y
// espacios. La puntuación no puede ocultar una respuesta: «Это Анна?» y
// «Это Анна.» son la misma frase vista.
const loose = (s) =>
  s.toLowerCase().normalize('NFC').replace(/[\u0300-\u036f]/g, '').replace(/ё/g, 'е').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
const hasLoose = (hay, target) => {
  const n = loose(target);
  return !!n && new RegExp(`(^| )${escRe(n)}( |$)`).test(loose(hay));
};

// Fragmentos en ruso escritos dentro del prompt (con sus huecos): es lo que el
// prompt repite de la línea `ru`.
const ruSegments = (prompt) =>
  (prompt.match(/[\p{Script=Cyrillic}_\s]{2,}/gu) ?? [])
    .map((s) => s.trim())
    .filter((s) => /\p{Script=Cyrillic}/u.test(s));
// El prompt repite la premisa cuando reproduce la frase entera, dos o más de
// sus palabras seguidas, o la parte con el hueco.
const promptRepeats = (prompt, ru) => {
  const ruLoose = loose(ru);
  return (
    !!ruLoose &&
    ruSegments(prompt).some((seg) => {
      const l = loose(seg);
      const words = l.split(' ').filter(Boolean);
      return l === ruLoose || (words.length >= 2 && ruLoose.includes(l)) || (/___/.test(seg) && ruLoose.includes(l));
    })
  );
};

// Excepciones revisadas a mano. Clave: archivo | ru | respuesta.
//  - l1: el hueco es la pregunta y la premisa muestra su respuesta; los
//    distractores difieren en FORMA (¿, ли, orden), no en palabras.
//  - l2 (dos ítems): la palabra «это» forma parte de la pregunta mostrada; no es la respuesta.
//  - l13: el ítem pregunta cuál de las dos formas mostradas es СВ; ambas deben verse.
//  - l5: el plural de un indeclinable es la misma palabra; el enunciado tiene que
//    mostrar el sustantivo, y la respuesta es forzosamente esa palabra.
//  - D3-L8: la posición de la segunda «бы» (en la principal); la primera («Если бы») es el modelo que da la premisa.
const ALLOW_ANSWER_IN_RU = new Set([
  'doroga1-grammar-l1.ts|— ___? — Да, это Иван.|Это Иван',
  'doroga1-grammar-l2.ts|Кто это? — ___ студент.|Это',
  'doroga1-grammar-l2.ts|___ Анна. / ___ книга.|Это',
  'doroga1-grammar-l13.ts|«Я буду читать» vs «Я прочитаю»|прочитаю',
  'doroga1-grammar-l5.ts|метро → ___|метро',
  'doroga3-grammar-l8.ts|Если бы я купил билеты, то мы ___ пошли на концерт.|бы',
]);

// Etiqueta gramatical en el prompt (ES ‖ EN). Dar el género, el número, el
// aspecto, el caso o la persona que la frase ya muestra es regalar la respuesta.
const LABEL =
  /(?<![\p{L}])(femenino|masculino|neutro|plural|singular|fem|masc|afirmativo|negativo|positivo|persona|cosa|varón|mujer|hombre|animad[oa]|inanimad[oa]|proceso|resultado|terminad[oa]|completad[oa]|habitual|rutina|costumbre|presente|pasado|futuro|perfectiv[oa]|imperfectiv[oa]|nominativo|genitivo|dativo|acusativo|instrumental|preposicional|feminine|masculine|neuter|present|past|future|perfective|imperfective|affirmative|negative|animate|inanimate|process|result|habit|routine|trampa|trap|[мжсfnpl])(?![\p{L}])|СВ|НСВ/iu;

// Prompts (texto ES) cuya etiqueta es necesaria porque la premisa NO la muestra:
// tiempo o número pedidos, aspecto cuando el español no lo decide, o preguntas
// de concepto. Cualquier otra etiqueta es un hallazgo.
const APPROVED_LABEL_PROMPTS = new Set([
  'Pasa a plural.',
  'Completa en presente.',
  'Completa con «знать» en presente.',
  'Completa con el verbo en presente.',
  'Completa con el verbo entre paréntesis, en presente.',
  'Completa con «быть» en pasado.',
  'Completa con el verbo entre paréntesis, en pasado.',
  'Completa con el verbo en pasado.',
  'Completa con el auxiliar «быть» en negativo.',
  'Completa: «Voy en autobús» (hábito).',
  'Completa: «Yo (mujer) estudié ruso».',
  '¿Es animado o inanimado?',
  '¿Qué persona del verbo es?',
  'Pregunta del Творительный (5):',
  '¿El verbo «приехать» es perfectivo o imperfectivo?',
  'Completa: «El ordenador se rompió, como resultado de lo cual se perdió la información».',
  'Un mismo español «leeré», dos formas rusas. ¿Cuál es la forma perfectiva?',
  'La regla dice que un prefijo sobre «ходить» da un verbo imperfectivo. ¿Por qué «походить» es perfectivo?',
  '¿Cuántas formas de presente tiene el ruso (como «sé» / «estoy sabiendo» en español)?',
]);
const usedApproved = new Set();

const CHECKS = {
  dupOptions: 'opciones repetidas (claves React duplicadas; dos botones correctos)',
  answerNotInOptions: 'answer no está en options (ítem irresoluble)',
  emptyOption: 'opción o respuesta vacía (botón en blanco)',
  answerInRu: 'la premisa (ru) ya muestra la respuesta',
  answerInRuLoose: 'la premisa (ru) ya muestra la respuesta aunque cambie la puntuación («Это Анна.» → «Это Анна?»)',
  answerInRuHint: 'la premisa (ru) lleva la respuesta escrita en un paréntesis («… (если бы + купил)»)',
  answerInPrompt: 'el prompt da la respuesta sin dar ningún distractor',
  promptRepeatsRu: 'el prompt vuelve a escribir la frase que ya se muestra en la premisa (información redundante)',
  promptLabel: 'el prompt da una etiqueta gramatical (género, número, aspecto, caso…) que la premisa ya muestra',
  staleApproval: 'excepción de la lista APPROVED_LABEL_PROMPTS que ya no corresponde a ningún prompt (errata o resto)',
  trampaInPrompt: 'el prompt avisa de que el ítem es una trampa (delata que la respuesta obvia es falsa)',
  dupItem: 'ítem repetido dentro del mismo micro-repaso (misma premisa, opciones y respuesta)',
  onlyAnsWithParen: 'solo la correcta lleva paréntesis o aclaración (destaca a la vista)',
  yesNoPrefix: 'la correcta empieza por «sí,/no,» (se adivina por polaridad)',
};

const found = Object.fromEntries(Object.keys(CHECKS).map((k) => [k, []]));
const inExamples = [];
let total = 0;

for (const f of files) {
  const src = fs.readFileSync(path.join(dir, f), 'utf8');
  const re = /microCheck:\s*\[/g;
  let m;
  while ((m = re.exec(src))) {
    const open = m.index + m[0].length - 1;
    const block = src.slice(open, closeArray(src, open));

    // Ejemplos de la misma sub-tarjeta (se pintan justo encima del micro-repaso).
    const exK = src.lastIndexOf('examples: [', open);
    const exOpen = src.indexOf('[', exK);
    const exRus = [...src.slice(exOpen, closeArray(src, exOpen)).matchAll(/\bru:\s*"((?:[^"\\]|\\.)*)"/g)].map((x) => x[1]);

    const starts = [...block.matchAll(/\{\s*prompt:\s*\{/g)];
    const seenItems = new Set();
    for (let k = 0; k < starts.length; k++) {
      total++;
      const it = block.slice(starts[k].index, starts[k + 1]?.index ?? block.length);
      const line = lineAt(src, open + block.indexOf('prompt:', starts[k].index));
      const ref = `${f}:${line}`;
      const ru = it.match(new RegExp(`\\bru:\\s*${STR}`))?.[1] ?? '';
      const options = arrayOf(it, 'options');
      const answer = it.match(new RegExp(`\\banswer:\\s*${STR}`))?.[1] ?? '';
      const promptEs = it.match(/prompt:\s*\{\s*es:\s*"((?:[^"\\]|\\.)*)"/)?.[1] ?? '';
      const prompt = it.match(/prompt:\s*\{\s*es:\s*"((?:[^"\\]|\\.)*)"\s*,\s*en:\s*"((?:[^"\\]|\\.)*)"/)?.slice(1).join(' ‖ ') ?? '';
      const show = `${ref} | ru="${ru}" | A="${answer}" | [${options.join(' | ')}]`;
      const others = options.filter((o) => o !== answer);

      const low = options.map((o) => o.toLowerCase());
      if (new Set(low).size !== low.length) found.dupOptions.push(show);

      if (!answer.trim() || !options.includes(answer)) found.answerNotInOptions.push(show);

      if (options.some((o) => !o.trim())) found.emptyOption.push(show);

      // La premisa no puede traer la respuesta escrita en un paréntesis. Una sola
      // palabra entre paréntesis es la forma de diccionario («(читать)», «(поезд)»)
      // y no delata nada; dos o más palabras con un trozo de la respuesta, sí.
      for (const p of ru.match(/\(([^()]*)\)/g) ?? []) {
        const inner = loose(p);
        if (inner.includes(' ') && loose(answer).split(' ').filter((w) => w.length >= 2).some((w) => hasLoose(p, w))) {
          found.answerInRuHint.push(show);
          break;
        }
      }

      if (answer.trim() && !ALLOW_ANSWER_IN_RU.has(`${f}|${ru}|${answer}`)) {
        // La premisa no debe contener la respuesta, salvo que la pregunta sea sobre formas
        // que necesariamente muestra (p. ej. «¿cuál de estas dos es СВ?»).
        if (hasPhrase(ru, needle(answer)) && !options.every((o) => hasPhrase(ru, needle(o)))) found.answerInRu.push(show);
        // El prompt puede nombrar la respuesta solo si también nombra algún distractor
        // (elección binaria del tipo «¿нравится o нравятся?»).
        if (hasPhrase(prompt, needle(answer)) && !others.some((o) => hasPhrase(prompt, needle(o)))) {
          found.answerInPrompt.push(`${ref} | A="${answer}" | prompt="${prompt}"`);
        }
        // Misma comprobación ignorando la puntuación: la respuesta no puede ser la
        // premisa con otro signo ni una palabra que la premisa ya enseña.
        if (hasLoose(ru, answer) && !options.every((o) => hasLoose(ru, o))) found.answerInRuLoose.push(show);
      }

      if (promptRepeats(prompt, ru)) found.promptRepeatsRu.push(`${ref} | ru="${ru}" | prompt="${prompt}"`);

      if (LABEL.test(prompt)) {
        if (APPROVED_LABEL_PROMPTS.has(promptEs)) usedApproved.add(promptEs);
        else found.promptLabel.push(`${ref} | ru="${ru}" | A="${answer}" | prompt="${prompt}"`);
      }

      // La trampa se explica DESPUÉS de responder (`trap`), nunca antes.
      if (/TRA(?:MPA|P)\b/i.test(prompt)) found.trampaInPrompt.push(`${ref} | prompt="${prompt}"`);

      const itemKey = `${ru}|${options.join('|')}|${answer}`;
      if (seenItems.has(itemKey)) found.dupItem.push(show);
      seenItems.add(itemKey);

      const marker = (o) => /\(|\)| — /.test(o);
      if (marker(answer) && !others.some(marker)) found.onlyAnsWithParen.push(show);

      if (/^(sí|no)\b/i.test(answer.trim())) found.yesNoPrefix.push(show);

      // Frase resuelta copiada literalmente de los ejemplos de la misma tarjeta.
      if (ru.split('___').length === 2) {
        const solved = ru.replace('___', answer).toLowerCase();
        if (solved !== ru.toLowerCase() && exRus.some((e) => e.toLowerCase().includes(solved))) inExamples.push(show);
      }
    }
  }
}

for (const p of APPROVED_LABEL_PROMPTS) if (!usedApproved.has(p)) found.staleApproval.push(p);

console.log(`ítems analizados: ${total} (${files.length} archivos)`);
let hard = 0;
for (const [k, rows] of Object.entries(found)) {
  if (!rows.length) continue;
  hard += rows.length;
  console.log(`\n## ${k} (${rows.length}) — ${CHECKS[k]}`);
  rows.forEach((r) => console.log(' - ' + r));
}
if (inExamples.length) {
  console.log(`\n## answerInExamples (${inExamples.length}) — la frase resuelta está literal en los ejemplos de la misma tarjeta`);
  inExamples.forEach((r) => console.log(' - ' + r));
}
console.log(hard ? `\nHALLAZGOS: ${hard}` : '\nOK: sin hallazgos');
process.exit(hard ? 1 : 0);
