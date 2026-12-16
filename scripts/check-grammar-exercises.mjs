// Guarda de consistencia de los ejercicios y el test de Gramática (Дорога в Россию 1/2/3).
// Carga los módulos REALES (transpilados con typescript, sin escribir archivos) y
// comprueba, con las mismas reglas que usan los renderers de grammar-module.tsx, que cada
// respuesta sea alcanzable y única, y que no venga escrita en la propia consigna:
//   fill       · exactamente un hueco «___»; si el hueco va pegado a una raíz («нов___») las
//                opciones tienen que ser terminaciones, no palabras completas (el renderer
//                pinta la opción tal cual: «нов___» + «новый» → «новновый»); la respuesta está
//                entre las opciones, sin repetidas, y no está escrita en la frase;
//   choice     · la respuesta está entre las opciones, sin repetidas; el hueco no va pegado a
//                una raíz si las opciones son palabras completas; la frase no la contiene;
//   match      · adjetivo, sustantivo y etiqueta de género concuerden; ningún otro adjetivo
//                del módulo concuerde igual con el sustantivo (sería una segunda opción
//                correcta); al menos 4 adjetivos en el módulo (con menos, sobran opciones);
//   order      · al menos 3 palabras, sin espacios ni huecos sueltos;
//   translate  · claves rusas tipoables (sin tildes, sin letras latinas coladas) y el
//                enunciado que se ve antes de responder no trae palabras de la respuesta;
//   error      · la palabra incorrecta está en la frase (una sola vez, para que no haya dos
//                palabras que señalar) y la corrección la cambia;
//   qa         · la respuesta no choca con los distractores genéricos ni con otra pregunta igual;
//   lessonTest · (escritura libre) ids únicos; claves tipoables; el hueco pegado a una raíz no
//                exige la palabra entera; «ordenar» muestra las mismas palabras que la clave;
//                ES y EN piden la misma frase; la clave no está escrita en el enunciado ni se
//                avisa de trampa;
//   mejoradas  · en las lecciones del libro 1 de la lista IMPROVED (entra una a una, con
//                el contenido que las cumple): los niveles del test van de fácil a avanzado y
//                el último de cada nivel es una frase para componer; ninguna pregunta sin
//                justificación; lo que se ve al responder no lleva siglas que haya que
//                descifrar (НСВ, СВ, I спр.) ni la etiqueta «Trampa:»; cada punto de la regla
//                lo practica al menos un ítem de micro-repaso;
//   estilo 2-3 · en las lecciones de los libros 2 y 3 de la lista STYLE_DONE_B23 (entra una a una, con su
//                reescritura): lo que se ve antes y después de responder no lleva siglas de caso, de grupo
//                ni abreviaturas de gramática («П. m», «instr.», «Traduce (pasiva НСВ)», «3.ª»), y ningún
//                ítem de traducir se queda sin su frase en inglés.
// Al final prueba el comparador de respuestas escritas (src/lib/doroga-answer.ts) contra
// las claves reales.
// Uso:  npm run check:grammar-exercises                → sale con código 1 si hay hallazgos
//       node scripts/check-grammar-exercises.mjs --show <regex> <archivo>   → vuelca ítems
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const root = process.cwd();
const require = createRequire(path.join(root, 'package.json'));
const ts = require('typescript');
const libDir = path.join(root, 'src/lib');

// ---- Cargador de los módulos TS (mismo criterio que scripts/escucha-loader.mjs) ----
const cache = new Map();
function loadTs(file) {
  if (cache.has(file)) return cache.get(file).exports;
  const full = path.join(libDir, file);
  const { outputText } = ts.transpileModule(fs.readFileSync(full, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
    fileName: full,
  });
  const mod = { exports: {} };
  cache.set(file, mod);
  const localRequire = (spec) => (spec.startsWith('.') ? loadTs(`${spec.replace(/^\.\//, '')}.ts`) : require(spec));
  new Function('exports', 'module', 'require', outputText)(mod.exports, mod, localRequire);
  return mod.exports;
}

// ---- Utilidades de texto ----
const CYR = /\p{Script=Cyrillic}/u;
const LAT = /\p{Script=Latin}/u;
const noStress = (s) => s.normalize('NFC').replace(/\u0301/g, '');
const loose = (s) => noStress(s).toLowerCase().replace(/ё/g, 'е').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
const cleanTok = (t) => t.replace(/[.,!?;:"«»()]+$/g, '').replace(/^[.,!?;:"«»()]+/g, '');
const quote = (s) => `«${s}»`;
const parenthetical = (s) => (s.match(/\([^)]*\)/g) ?? []).join(' ');
const keyParts = (k) => k.split(/\s*\/\s*|\s*;\s*|\s*\+\s*/).map(loose).filter(Boolean);

// Mezcla de alfabetos o letras que no son del ruso dentro de un campo que debería ser ruso.
function scriptIssues(s) {
  const out = [];
  for (const w of s.match(/[\p{L}]+/gu) ?? []) {
    if (CYR.test(w) && LAT.test(w)) out.push(`mezcla de alfabetos en «${w}»`);
    else if (CYR.test(w) && /[ѵґєії]/.test(w)) out.push(`letra no rusa en «${w}»`);
    else if (CYR.test(w) && /\p{M}/u.test(w)) out.push(`diacrítico en «${w}»`);
  }
  return out;
}
// En un set de opciones puede haber español (preguntas de concepto) o AFI: ahí no se mira.
const optionScriptIssues = (opts) => opts.filter((o) => CYR.test(o)).flatMap((o) => scriptIssues(o));
const hasStress = (s) => /\u0301/.test(s.normalize('NFC'));

// Huecos de un texto: «___» completo, o pegado a una raíz («нов___») o a un sufijo («___ла»).
function blanks(text) {
  const out = [];
  for (const m of text.matchAll(/_+/g)) {
    const isL = (c) => !!c && /\p{L}/u.test(c);
    let stem = '';
    if (isL(text[m.index - 1])) {
      let i = m.index;
      while (i > 0 && /\p{L}/u.test(text[i - 1])) i--;
      stem = text.slice(i, m.index);
    }
    let suffix = '';
    const end = m.index + m[0].length;
    if (isL(text[end])) {
      let j = end;
      while (j < text.length && /\p{L}/u.test(text[j])) j++;
      suffix = text.slice(end, j);
    }
    out.push({ stem, suffix });
  }
  return out;
}
// Clase de concordancia de una desinencia adjetival (por las dos últimas letras).
const ADJ_CLASS = { ый: 'm', ой: 'm', ий: 'm', ая: 'f', яя: 'f', ое: 'n', ее: 'n', ые: 'pl', ие: 'pl' };
const adjClass = (adj) => ADJ_CLASS[noStress(adj.trim()).toLowerCase().replace(/ё/g, 'е').slice(-2)] ?? null;

// Dónde está la palabra incorrecta dentro de la frase (misma regla que ErrorItemView):
// se comparan palabras limpias de puntuación de borde, sin distinguir mayúsculas.
function errorSpans(sentenceRu, errorWord) {
  const tokens = sentenceRu.split(/\s+/).map((t) => cleanTok(t).toLowerCase());
  const parts = errorWord.split(/\s+/).map((t) => cleanTok(t).toLowerCase()).filter(Boolean);
  if (!parts.length) return [];
  const hits = [];
  for (let i = 0; i + parts.length <= tokens.length; i++) {
    if (parts.every((p, k) => tokens[i + k] === p)) hits.push(i);
  }
  return hits;
}

// ---- Carga de módulos ----
const modules = [];
for (const book of [1, 2, 3]) {
  for (const mod of loadTs(`doroga${book}-grammar.ts`)[`DOROGA${book}_MODULES`]) {
    modules.push({
      mod,
      book,
      file: book === 1 && mod.lesson === 7 ? 'doroga1-grammar.ts' : `doroga${book}-grammar-l${mod.lesson}.ts`,
    });
  }
}

const findings = [];
const add = (check, where, detail) => findings.push({ check, where, detail });
const stat = {};
const bump = (key) => (stat[key] = (stat[key] ?? 0) + 1);
// Pistas legítimas: el enunciado da la palabra en su forma de diccionario (apoyo de
// vocabulario) y lo que se evalúa es la flexión.
const ALLOW_ANSWER_IN_CUE = new Set([
  'doroga1-grammar-l12.ts|l12-d4|translate', // «(словарь, студент)»: solo se evalúa el genitivo
  'doroga1-grammar-l13.ts|l13-n4|translate', // «(мы + жить, НСВ)»
  'doroga1-grammar-l13.ts|l13-x4|translate', // «(скоро + я + говорить, НСВ)»
  'doroga2-grammar-l4.ts|ex-di-f1|fill', // «(Ростов, В. m)»: topónimo inanimado, acusativo = nominativo
  'doroga2-grammar-l4.ts|t3|test', //     ídem en el test
]);
const GENERIC_QA = ['20 рублей', '200 рублей', '50 рублей', '10 рублей', '5 рублей', '500 рублей'];
// Conectores que caben en el mismo hueco: si aparecen los dos, hay dos opciones correctas.
const INTERCHANGEABLE = [['чтобы', 'для того чтобы']];
// Texto que queda en el enunciado después de la última frase rusa citada.
const lastRuEnd = (p) => [...p.matchAll(/[«']([^«»']*[\p{Script=Cyrillic}][^«»']*)[»']/gu)].reduce((end, m) => m.index + m[0].length, -1);
const hasCue = (t) => /\([^()]*[\p{L}\p{N}]+[^()]*\)/u.test(t);
// Verbos de movimiento: sin decir «a pie» o «en vehículo» caben dos respuestas.
const ON_FOOT = /^(?:ид|ш|шл|ход|бег|приш|уш|выш|вош|переш|заш|подош|обош|дош|пош|приход|уход|выход|вход|прибег)/;
const BY_VEHICLE = /^(?:ед|еха|езд|поезд|приез|уез|вез|привез|заез|выез|объез|проез|доез|подъез|разъез|съез|поезд|поезж)/;
const MEANS = /a pie|en vehículo|en tren|en coche|en autobús|de la mano|transporte|transport|on foot|by vehicle|by car|by train|by bus|by hand|ходить|идти|ездить|ехать/;
// Repasados a mano: entre las opciones hay un verbo del otro medio, pero no encaja en la frase.
const MEANS_OK = new Set(['doroga3-grammar-l5.ts|ex-ig-f1', 'doroga3-grammar-l6.ts|ex-fg-f1', 'doroga3-grammar-l6.ts|ex-fg-c1']);
// Lecciones del libro 1 ya trabajadas con la mejora de tests, micro-repasos y
// justificaciones. Cada lección entra en una lista junto con el contenido que la
// cumple, así la guarda está verde en cada paso: en TESTS_DONE cuando su test ya
// cierra cada nivel con una frase y no deja preguntas sin justificar; en
// IMPROVED, además, cuando sus micro-repasos, ejercicios y justificaciones están.
const TESTS_DONE = new Set([
  'l1',
  'l2',
  'l3',
  'l4',
  'l5',
  'l6',
  'l7',
  'l8',
  'l9',
  'l10',
  'l11',
  'l12',
  'l13',
  'l14',
  'l15',
]);
const IMPROVED = new Set([
  'l1',
  'l2',
  'l3',
  'l4',
  'l5',
  'l6',
  'l7',
  'l8',
  'l9',
  'l10',
  'l11',
  'l12',
  'l13',
  'l14',
  'l15',
]);
const testDone = (mod, book) => book === 1 && (TESTS_DONE.has(mod.id) || IMPROVED.has(mod.id));
const improved = (mod, book) => book === 1 && IMPROVED.has(mod.id);
// Lecciones del libro 1 cuyas opciones (micro-repasos, elección, rellenar, emparejar y
// pregunta-respuesta) pasaron la revisión de distractores. Cada lección entra junto con el
// contenido que cumple la sección «Opciones revisadas», así la guarda está verde en cada paso.
const OPTIONS_DONE = new Set(['l1', 'l2', 'l3', 'l4', 'l5', 'l6', 'l7', 'l8', 'l9', 'l10', 'l11', 'l12', 'l13', 'l14', 'l15']);
// Libros 2 y 3 con la misma revisión. La clave lleva el número de lección (no el id: allí los ids son
// «b2-l1», «b3-l1»…) y por eso el libro delante.
const OPTIONS_DONE_B23 = new Set(['2:l1', '2:l2', '2:l3', '2:l4', '2:l5', '2:l6', '2:l7', '3:l1', '3:l2', '3:l3', '3:l4', '3:l5', '3:l6', '3:l7', '3:l8', '3:l9']);
// El 2026-12-16 esta lista estuvo un rato con claves que nunca casaban («2:l1» frente a ids «b2-l1»): la
// guarda salía verde sin mirar esas lecciones. Por eso la clave se calcula en un solo sitio y, al final, cada
// clave de cada lista tiene que haber comprobado al menos un ítem (hallazgo `staleGate`).
const gateKey = (mod, book) => (book === 1 ? mod.id : `${book}:l${mod.lesson}`);
const gateRuns = new Map();
const ran = (list, key) => gateRuns.set(`${list}|${key}`, (gateRuns.get(`${list}|${key}`) ?? 0) + 1);
const optionsDone = (mod, book) => (book === 1 ? OPTIONS_DONE : OPTIONS_DONE_B23).has(gateKey(mod, book));
// Libros 2 y 3 cuyas justificaciones (micro-repaso, ejercicio y test) y enunciados ya van en el estilo del
// libro 1: regla en palabras completas, ejemplo y nota «Ojo:», sin siglas. Entra una a una, con su reescritura.
// `styled` activa las reglas de estilo; `styledB23` las que todavía no cumple el libro 1 (letras de género
// entre paréntesis en las lecciones del alfabeto). Los puntos de la regla (`point`) siguen siendo solo del libro 1.
const STYLE_DONE_B23 = new Set(['2:l1', '2:l2', '2:l3', '2:l4', '2:l5', '2:l6', '2:l7']);
const styledB23 = (mod, book) => book !== 1 && STYLE_DONE_B23.has(gateKey(mod, book));
const styled = (mod, book) => improved(mod, book) || styledB23(mod, book);
// Siglas que el alumno tiene que descifrar en lo que se ve al responder. La de
// aspecto solo se admite cuando va detrás de la palabra entera, entre paréntesis:
// «imperfectivo (НСВ)».
const SIGLA = /(?<![\p{L}])(?:НСВ|СВ|I спр|II спр|I conj|II conj)(?![\p{L}])/gu;
const siglaHits = (t) => {
  if (typeof t !== 'string') return [];
  return [...t.matchAll(SIGLA)].filter((m) => !/perfectiv\p{L}*\s*\($/iu.test(t.slice(0, m.index))).map((m) => m[0]);
};
const checkStyle = (add, w, name, obj) => {
  for (const l of ['es', 'en']) {
    const hits = siglaHits(obj?.[l]);
    if (hits.length) add('commentSigla', w, `${name}.${l} con siglas que hay que descifrar: ${hits.map(quote).join(', ')}`);
  }
};
// Siglas de género/número sueltas en comentarios: el principiante no sabe qué es «m» o «pl».
// No cuentan el «'s» posesivo inglés ni las transcripciones IPA [ ... ].
const stripIPA = (s) => s.replace(/\[[^\]\n]*\]/g, ' ');
const BARE_ABBR = /(?:^|[^\p{L}\p{N}'])(pl|sg|[mfn])(?![\p{L}\p{N}])/gu;
const abbrHits = (t) => (typeof t === 'string' ? [...stripIPA(t).matchAll(BARE_ABBR)].map((m) => m[1]) : []);
const checkComment = (add, w, name, obj) => {
  for (const l of ['es', 'en']) {
    const hits = abbrHits(obj?.[l]);
    if (hits.length) add('commentAbbrev', w, `${name}.${l} con siglas de género/número: ${hits.map(quote).join(', ')}`);
  }
};
// Abreviaturas de gramática en enunciados y justificaciones de los libros 2 y 3: caso («П.», «Р.2», «instr.»,
// «Gen.(2)»), grupo y conjugación («II grupo», «по-+I», «(I)»), persona («3.ª») y técnicos («прич.», «деепр.»,
// «part.», «pres.»), además del género y el número sueltos. La letra de caso sola no cuenta: «в» y «к» son
// preposiciones; hace falta el punto o el número. En inglés «(I)» no cuenta: es el pronombre.
const SHORTCUT = {
  es: /(?<![\p{L}])(?:[ИРДВТПК]\.\s*\(?\d\)?|[ИРДВТПК]\s*\(\d\)|I{1,2}\s*(?:grupo|групп|спр|conj)|по-\+I{1,2}|\(I{1,2}\)|[123]\.ª)|\b(?:nom|gen|dat|acc|accus|instr|inst|prep|cond|or|def|superl|part|pres|obj|subj|neg|poss|anim|inanim|прич|прош|наст|деепр|страд|определит|буд)\./gu,
  en: /\b(?:nom|gen|dat|acc|accus|instr|inst|prep|voc|part|pres|subj|obj|anim|inanim|neg|poss|recip|attr|def|cond|perf|impf|irreal|superl|pron|deg)\.|\bNSV\b|\bI{1,2}\s*(?:group|grupo)|по-\+I{1,2}/gi,
};
const shortcutHits = (t, l) => {
  if (typeof t !== 'string' || !SHORTCUT[l]) return [];
  const s = stripIPA(t);
  return [...new Set([...s.matchAll(SHORTCUT[l]), ...s.matchAll(BARE_ABBR)].map((m) => m[0].trim()))];
};
const checkShortcut = (add, w, name, obj) => {
  for (const l of ['es', 'en']) {
    const hits = shortcutHits(obj?.[l], l);
    if (hits.length) add('grammarShortcut', w, `${name}.${l} con abreviaturas de gramática que hay que escribir con todas las letras: ${hits.map(quote).join(', ')}`);
  }
};
const onFoot = (o) => ON_FOOT.test(o) && !BY_VEHICLE.test(o);
const byVehicle = (o) => BY_VEHICLE.test(o);
// Todo lo que ve el alumno antes de responder: etiqueta de contexto y paréntesis de la frase.
const cueFor = (it) => `${it.context?.es ?? ''} ${it.context?.en ?? ''} ${parenthetical(it.ruTemplate ?? '')} ${parenthetical(it.sentenceRu ?? '')}`;

// ---- Opciones revisadas (lecciones en OPTIONS_DONE) ----
// Paréntesis del enunciado que nombran la categoría que el ítem evalúa: con eso no hace falta saber la regla.
// Con el flag «u»: sin él, «\p{L}» no es «una letra» y la categoría casaba dentro de otra palabra («cosa» en «cosas»).
const CATEGORY_IN_CUE = /(?<![\p{L}])(?:neutr\w*|masculin\w*|mascul\w*|femenin\w*|femen\w*|plurales|plural|singulares|singular|animad\w*|inanimad\w*|cosa|genitiv\w*|acusativ\w*|dativ\w*|instrumental|preposicion\w*|perfectiv\w*|imperfectiv\w*|presente|pasado|futuro|neuter|masculine|feminine|animate|inanimate|genitive|accusative|dative|prepositional|affirmative|negative)(?![\p{L}])/u;
// Enunciados mirados a mano en los que el paréntesis describe la frase y no responde la pregunta.
const ALLOW_CATEGORY_CUE = new Set(['doroga1-grammar-l1.ts · l1 · l1-c1|es', 'doroga1-grammar-l1.ts · l1 · l1-c1|en']);
// Opciones miradas a mano donde una letra latina sola es la respuesta legítima (a qué letra se parece).
const ALLOW_OPTIONS_ABBREV = new Set(['doroga1-grammar-l1.ts · l1 · l1-alphabet · ítem 9']);
// Ítems mirados a mano cuyas opciones son signos de puntuación: ahí las opciones solo pueden
// diferir en el signo, que es justo lo que se elige (con el enunciado limpio, sin decir cuál).
const ALLOW_PUNCTUATION_OPTIONS = new Set(['doroga1-grammar-l14.ts · l14 · l14-kogda · ítem 4', 'doroga1-grammar-l14.ts · l14 · l14-connectives · ítem 4']);
// Opciones miradas a mano que se distinguen solo en la ё: la lección enseña justo esa grafía (libro 3: «нёсшая»
// frente a «несшая», «легче» frente a «лёгче»), así que la pareja casi igual es el ejercicio y no un descuido.
const ALLOW_SPELLING_TWINS = new Set(['doroga3-grammar-l2.ts · b3-l2 · b3l2-part-past · ítem 2', 'doroga3-grammar-l2.ts · b3-l2 · ex-past-c2', 'doroga3-grammar-l4.ts · b3-l4 · b3l4-comparative-simple · ítem 1', 'doroga3-grammar-l4.ts · b3-l4 · ex-co-c1']);
// Formato de una opción: paréntesis, flecha o corchetes. En un mismo ítem todas van igual.
const optionShape = (o) => `${/\([^)]*\)/.test(o) ? '()' : ''}${/→/.test(o) ? '→' : ''}${/\[[^\]]*\]/.test(o) ? '[]' : ''}`;
const cyrWords = (s) => String(s).toLowerCase().split(/[^\p{Script=Cyrillic}]+/u).filter((x) => x.length >= 2);
// Tapa en un texto la respuesta exacta, como hace la pantalla de emparejar antes de responder.
function maskAnswer(text, answer) {
  const esc = answer.trim().split('').map((ch) => (ch === 'ё' || ch === 'е' ? '[ееё]' : ch.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))).join('');
  return esc ? text.replace(new RegExp(esc, 'gi'), '____') : text;
}
// Palabras de la respuesta que la distinguen de todos los distractores: son las que delatan si se ven antes.
const telltaleWords = (answer, distractors) => cyrWords(answer).filter((word) => !distractors.every((d) => cyrWords(d).includes(word)));

for (const { mod, book, file } of modules) {
  const at = (id) => `${file} · ${mod.id} · ${id}`;

  // ================= Ejercicios temáticos =================
  const allItems = mod.exercises.themes.flatMap((t) => t.items);
  const matchPool = [...new Set(allItems.filter((i) => i.kind === 'match').map((i) => i.adjRu))];
  const qaSeen = new Map();
  const idCount = allItems.reduce((m, i) => ((m[i.id] = (m[i.id] ?? 0) + 1), m), {});

  for (const it of allItems) {
    const w = at(it.id);
    bump(`ex.${book}.${it.kind}`);
    if (!it.id) add('idMissing', w, 'ítem sin id');
    if (idCount[it.id] > 1) add('dupId', w, 'id repetido dentro del módulo');
    checkComment(add, w, 'comentario', it.hint);
    checkComment(add, w, 'comentario', it.explanation);
    if (styled(mod, book)) {
      checkStyle(add, w, 'comentario', it.hint);
      checkStyle(add, w, 'comentario', it.explanation);
    }
    if (styledB23(mod, book)) {
      ran('estilo', gateKey(mod, book));
      checkShortcut(add, w, 'comentario', it.hint);
      checkShortcut(add, w, 'comentario', it.explanation);
      checkShortcut(add, w, 'etiqueta', it.context);
      checkShortcut(add, w, 'traducción', it.sentence);
      if (it.kind === 'translate') {
        checkShortcut(add, w, 'enunciado', { es: it.es, en: it.en });
        if (!it.en?.trim()) add('translateWithoutEn', w, 'ítem de traducir sin su frase en inglés: con la interfaz en inglés el enunciado se ve en español');
      }
    }

    if (it.kind === 'fill') {
      const bs = blanks(it.ruTemplate);
      const opts = it.options ?? [];
      if (bs.length !== 1) add('fillBlankCount', w, `${bs.length} huecos en ${quote(it.ruTemplate)} (el renderer solo pinta uno)`);
      for (const b of bs) {
        if (b.stem) {
          const glued = opts.filter((o) => noStress(o).toLowerCase().startsWith(b.stem.toLowerCase()));
          if (glued.length) add('fillStemGlue', w, `${quote(it.ruTemplate)} → al elegir ${glued.map(quote).join(', ')} se pinta ${quote(b.stem + glued[0])}`);
        }
        if (b.suffix) {
          const glued = opts.filter((o) => noStress(o).toLowerCase().endsWith(b.suffix.toLowerCase()));
          if (glued.length) add('fillSuffixGlue', w, `${quote(it.ruTemplate)} → al elegir ${glued.map(quote).join(', ')} se pinta ${quote(glued[0] + b.suffix)}`);
        }
      }
      if (!opts.includes(it.answer)) add('fillAnswerNotInOptions', w, `la respuesta ${quote(it.answer)} no está entre las opciones`);
      if (new Set(opts).size !== opts.length) add('fillDupOptions', w, `opciones repetidas en ${quote(it.ruTemplate)}`);
      if (opts.length < 2) add('fillFewOptions', w, `${opts.length} opción(es) en ${quote(it.ruTemplate)}`);
      const lowerF = opts.map((o) => noStress(o).toLowerCase());
      if (lowerF.some((o) => onFoot(o) && !byVehicle(o)) && lowerF.some(byVehicle) && !MEANS.test(cueFor(it)) && !MEANS_OK.has(`${file}|${it.id}`)) add('choiceMeansAmbiguous', w, `caben un verbo a pie y otro en vehículo sin decir el medio: ${quote(it.ruTemplate)}`);
      // La respuesta escrita en la propia consigna (fuera del hueco).
      const outside = it.ruTemplate.split(/_+/).join(' ');
      if (loose(it.answer) && loose(parenthetical(outside)).includes(loose(it.answer)) && !ALLOW_ANSWER_IN_CUE.has(`${file}|${it.id}|fill`))
        add('fillAnswerInCue', w, `la respuesta ${quote(it.answer)} está escrita en la frase: ${quote(it.ruTemplate)}`);
      for (const [name, s] of [['respuesta', it.answer], ...opts.map((o) => ['opción', o])]) {
        if (hasStress(s)) add('fillStress', w, `${name} con tilde: ${quote(s)}`);
      }
      for (const issue of optionScriptIssues(opts)) add('fillScript', w, `opciones con ${issue}`);
      for (const issue of scriptIssues(it.ruTemplate.replace(/\([^)]*\)/g, ''))) add('fillScript', w, `frase con ${issue}`);
    }

    if (it.kind === 'choice') {
      const opts = it.options ?? [];
      if (!opts.includes(it.answer)) add('choiceAnswerNotInOptions', w, `la respuesta ${quote(it.answer)} no está entre las opciones`);
      if (new Set(opts).size !== opts.length) add('choiceDupOptions', w, `opciones repetidas en ${quote(it.sentenceRu)}`);
      if (opts.length < 2) add('choiceFewOptions', w, `${opts.length} opción(es) en ${quote(it.sentenceRu)}`);
      // Dos conectores intercambiables entre las opciones: las dos valen como respuesta.
      const lower = opts.map((o) => noStress(o).toLowerCase());
      for (const [a, b] of INTERCHANGEABLE) if (lower.includes(a) && lower.includes(b)) add('choiceInterchangeable', w, `${quote(a)} y ${quote(b)} valen los dos: ${quote(it.sentenceRu)}`);
      if (lower.some((o) => onFoot(o) && !byVehicle(o)) && lower.some(byVehicle) && !MEANS.test(cueFor(it)) && !MEANS_OK.has(`${file}|${it.id}`)) add('choiceMeansAmbiguous', w, `caben un verbo a pie y otro en vehículo sin decir el medio: ${quote(it.sentenceRu)}`);
      for (const b of blanks(it.sentenceRu)) {
        if (b.stem && opts.some((o) => noStress(o).toLowerCase().startsWith(b.stem.toLowerCase())))
          add('choiceStemFullWord', w, `${quote(it.sentenceRu)}: hueco pegado a «${b.stem}» pero las opciones son palabras completas`);
      }
      // La respuesta (o alguna de sus partes) escrita en la frase o en la etiqueta de contexto.
      const cue = `${it.sentenceRu} ‖ ${it.context?.es ?? ''} ‖ ${it.context?.en ?? ''}`;
      const words = (s) => loose(s.replace(/«[^»]*»/g, (m) => (/_/.test(m) ? m : '')).replace(/\([^)]*\)/g, ' $& ')).split(' ');
      const inCue = keyParts(it.answer).filter((p) => p.length >= 2 && words(cue).includes(p));
      const inSentence = keyParts(it.answer).filter((p) => p.length >= 2 && words(it.sentenceRu).includes(p));
      if (inSentence.length && !blanks(it.sentenceRu).length) add('choiceAnswerVisible', w, `la frase ${quote(it.sentenceRu)} ya contiene la respuesta ${quote(it.answer)}`);
      else if (inCue.length && inCue.some((p) => loose(parenthetical(cue)).split(' ').includes(p)))
        add('choiceAnswerInCue', w, `la respuesta está escrita en un paréntesis de la consigna: ${quote(parenthetical(cue).trim())}`);
      // La opción correcta es la única que lleva aclaración: la delata.
      if (opts.filter((o) => /[()]/.test(o)).length === 1 && /[()]/.test(it.answer)) add('choiceAnnotatedAnswer', w, `solo la respuesta lleva aclaración: ${quote(it.answer)}`);
      for (const [name, s] of [['respuesta', it.answer], ...opts.map((o) => ['opción', o])]) {
        if (hasStress(s)) add('choiceStress', w, `${name} con tilde: ${quote(s)}`);
      }
      for (const issue of optionScriptIssues(opts)) add('choiceScript', w, `opciones con ${issue}`);
      for (const issue of scriptIssues(it.sentenceRu.replace(/\([^)]*\)/g, ''))) add('choiceScript', w, `frase con ${issue}`);
      if (/TRA(?:MPA|P)\b/i.test(`${it.context?.es ?? ''} ${it.context?.en ?? ''}`)) add('choiceTrampaLabel', w, 'la etiqueta avisa de «TRAMPA» antes de responder');
    }

    if (it.kind === 'match') {
      const cls = adjClass(it.adjRu);
      if (!['m', 'f', 'n', 'pl'].includes(it.gender)) add('matchGenderLabel', w, `etiqueta de género desconocida: ${quote(String(it.gender))}`);
      // Con distractores propios el pool ya no se usa: la etiqueta de género solo sirve para sacar
      // distractores de él, así que su concordancia con la respuesta deja de importar (y la respuesta
      // puede no ser un adjetivo: un pronombre, un numeral, una forma de verbo).
      const ownDistractors = (it.distractors?.length ?? 0) >= 2;
      if (cls && cls !== it.gender && !ownDistractors) add('matchAdjGender', w, `${quote(it.adjRu)} + ${quote(it.nounRu)}: la desinencia es de género «${cls}» pero la etiqueta dice «${it.gender}»`);
      const twins = matchPool.filter((a) => a !== it.adjRu && adjClass(a) && adjClass(a) === (cls ?? it.gender));
      if (!ownDistractors && twins.length) add('matchAmbiguousPool', w, `${quote(it.nounRu)} (${it.gender}): ${twins.map(quote).join(', ')} también concuerdan y pueden salir como distractores`);
      if (!ownDistractors && matchPool.length < 4) add('matchPoolTooSmall', w, `solo hay ${matchPool.length} adjetivo(s) en el módulo: no hay ${4 - matchPool.length} distractores`);
      for (const [name, s] of [['adjetivo', it.adjRu], ['sustantivo', it.nounRu]]) {
        if (hasStress(s)) add('matchStress', w, `${name} con tilde: ${quote(s)}`);
      }
      for (const issue of scriptIssues(it.adjRu)) add('matchScript', w, `adjetivo con ${issue}`);
    }

    if (it.kind === 'order') {
      const ws = it.words ?? [];
      if (ws.length < 3) add('orderShort', w, `${ws.length} palabras: nada que ordenar`);
      if (ws.some((x) => x !== x.trim() || /\s{2,}/.test(x) || /_/.test(x))) add('orderDirty', w, `palabras con espacios de más o huecos: ${ws.map(quote).join(' ')}`);
      if (!it.sentence?.es?.trim() || !it.sentence?.en?.trim()) add('orderNoGloss', w, 'falta la traducción');
      for (const x of ws) for (const issue of scriptIssues(x)) add('orderScript', w, `palabra con ${issue}`);
    }

    if (it.kind === 'translate') {
      const keys = [it.answer, ...(it.accept ?? [])];
      if (!it.es?.trim()) add('translateEmpty', w, 'frase origen vacía');
      for (const k of keys) {
        if (!k?.trim()) add('translateEmptyAccept', w, 'variante aceptada vacía');
        if (hasStress(k)) add('translateStress', w, `clave con tilde: ${quote(k)}`);
        for (const issue of scriptIssues(k)) add('translateScript', w, `clave con ${issue}`);
      }
      // Palabras de la clave (de 3+ letras) escritas en el enunciado que se ve antes de responder.
      const cueWords = new Set(loose((it.es ?? '').replace(/\([^)]*\)/g, ' $& ')).split(' ').filter(Boolean));
      const shown = [...new Set(loose(it.answer).split(' ').filter((p) => p.length >= 3 && CYR.test(p) && cueWords.has(p)))];
      if (shown.length && !ALLOW_ANSWER_IN_CUE.has(`${file}|${it.id}|translate`)) add('translateAnswerInCue', w, `el enunciado ya contiene ${shown.map(quote).join(', ')} de la respuesta`);
    }

    if (it.kind === 'error') {
      const spans = errorSpans(it.sentenceRu, it.errorWord);
      if (!spans.length) add('errorWordNotInSentence', w, `${quote(it.errorWord)} no está tal cual en ${quote(it.sentenceRu)}: imposible acertar`);
      if (spans.length > 1) add('errorAmbiguousWord', w, `${quote(it.errorWord)} aparece ${spans.length} veces en ${quote(it.sentenceRu)}: dos palabras que valen como respuesta`);
      if (it.errorWord === it.fixWord) add('errorNoChange', w, `la corrección es igual a la palabra marcada: ${quote(it.errorWord)}`);
      for (const [name, s] of [['frase', it.sentenceRu.replace(/\([^)]*\)/g, '')], ['palabra incorrecta', it.errorWord], ['corrección', it.fixWord]]) {
        if (s && hasStress(s)) add('errorStress', w, `${name} con tilde: ${quote(s)}`);
      }
      for (const [name, s] of [['palabra incorrecta', it.errorWord], ['corrección', it.fixWord]]) {
        for (const issue of scriptIssues(s)) add('errorScript', w, `${name} con ${issue}`);
      }
      for (const issue of scriptIssues(it.sentenceRu.replace(/\([^)]*\)/g, ''))) add('errorScript', w, `frase con ${issue}`);
    }

    if (it.kind === 'qa') {
      const bare = it.aRu.replace(/[.!?]+$/, '');
      if (GENERIC_QA.includes(bare)) add('qaGenericClash', w, `${quote(it.aRu)} coincide con un distractor genérico`);
      if (qaSeen.has(it.qRu)) add('qaDupQuestion', w, `${quote(it.qRu)} aparece con dos respuestas: ${quote(qaSeen.get(it.qRu))} y ${quote(it.aRu)}`);
      else qaSeen.set(it.qRu, it.aRu);
      for (const [name, s] of [['pregunta', it.qRu], ['respuesta', it.aRu]]) {
        if (hasStress(s)) add('qaStress', w, `${name} con tilde: ${quote(s)}`);
      }
      for (const issue of scriptIssues(it.aRu.replace(/\[[^\]]*\]/g, ''))) add('qaScript', w, `respuesta con ${issue}`);
    }
  }

  // ================= Micro-repaso: sus pistas también son comentarios =================
  for (const m of mod.microCheck ?? []) {
    const w = at(m.id ?? '(sin id)');
    checkComment(add, w, 'pista', m.hint);
  }

  // ================= Test de la lección (escritura libre) =================
  const qs = mod.lessonTest?.questions ?? [];
  const qById = new Map();
  const qByPrompt = new Map();
  for (const q of qs) {
    const w = at(q.id ?? '(sin id)');
    bump(`test.${book}`);
    if (!q.id) add('testIdMissing', w, 'pregunta sin id');
    if (qById.has(q.id)) add('testDupId', w, `id repetido: ambas preguntas comparten la casilla de respuesta (la otra es la nº ${qById.get(q.id)})`);
    else qById.set(q.id, qs.indexOf(q) + 1);

    const keys = [q.answer, ...(q.accept ?? [])];
    if (!q.answer?.trim()) add('testEmptyAnswer', w, 'respuesta vacía');
    else if (!/[\p{L}\p{N}]/u.test(q.answer)) add('testKeyUntypeable', w, `clave sin letras ni cifras (no se puede teclear): ${quote(q.answer)}`);
    checkComment(add, w, 'corrección', q.trap);
    // Sin justificación: en cuanto el test de la lección está cerrado. Siglas: cuando la
    // lección entra en IMPROVED, junto con la reescritura de sus justificaciones.
    if (testDone(mod, book) && (!q.trap?.es?.trim() || !q.trap?.en?.trim())) add('testTrapMissing', w, 'sin justificación en ES o EN: al fallarla, el resultado no explica nada');
    if (styled(mod, book)) checkStyle(add, w, 'corrección', q.trap);
    if (styledB23(mod, book)) {
      ran('estilo', gateKey(mod, book));
      checkShortcut(add, w, 'corrección', q.trap);
      checkShortcut(add, w, 'enunciado', q.prompt);
      if (!q.trap?.es?.trim() || !q.trap?.en?.trim()) add('testTrapMissing', w, 'sin justificación en ES o EN: al fallarla, el resultado no explica nada');
    }
    const pEs = q.prompt?.es ?? '';
    const pEn = q.prompt?.en ?? '';
    if (!pEs.trim() || !pEn.trim()) add('testEmptyPrompt', w, 'enunciado vacío en ES o EN');

    for (const k of keys) {
      if (!k?.trim()) add('testEmptyAccept', w, 'variante aceptada vacía');
      if (hasStress(k)) add('testStress', w, `clave con tilde (el alumno no la teclea): ${quote(k)}`);
      for (const issue of scriptIssues(k)) add('testScript', w, `clave con ${issue} en ${quote(k)}`);
    }

    // Preguntas de elección (`options`): en cada idioma, una de las opciones tiene que ser la
    // clave; si no, elegirla bien cuenta como fallo. Y ninguna repetida.
    if (q.options) {
      const optNorm = (s) => (s ?? '').toLowerCase().replace(/[.,!?;:]+/g, '').replace(/\s+/g, ' ').trim();
      for (const lang of ['es', 'en']) {
        const opts = q.options[lang];
        if (!Array.isArray(opts) || opts.length < 2) add('testOptionsFew', w, `options.${lang} necesita dos o más opciones`);
        else {
          if (new Set(opts).size !== opts.length) add('testOptionsDup', w, `options.${lang} con opciones repetidas`);
          if (!opts.some((o) => keys.some((k) => optNorm(o) === optNorm(k)))) add('testOptionsKeyMissing', w, `ninguna opción de ${lang} coincide con la clave ${quote(q.answer ?? '')}: la respuesta correcta no se puede elegir`);
        }
      }
    }

    // Mismo enunciado y mismas palabras, otra clave → dos claves válidas para lo mismo.
    const pk = `${loose(pEs)}¦${(q.words ?? []).join(' ')}`;
    if (pk) {
      if (qByPrompt.has(pk)) {
        const other = qByPrompt.get(pk);
        if (loose(other.answer) !== loose(q.answer ?? '')) add('testConflictingPrompt', w, `mismo enunciado que ${other.id}: claves ${quote(other.answer)} y ${quote(q.answer ?? '')}`);
      } else qByPrompt.set(pk, { id: q.id, answer: q.answer ?? '' });
    }

    // ES y EN tienen que citar las mismas frases rusas (ES con «…», EN con «…» o '…').
    const quoted = (p) => (p.match(/[«']([^«»']*)[»']/g) ?? []).map((s) => loose(s.slice(1, -1))).filter((s) => CYR.test(s));
    if (JSON.stringify(quoted(pEs)) !== JSON.stringify(quoted(pEn))) add('testEsEnMismatch', w, `ES y EN no citan las mismas frases rusas: ES ${quote(quoted(pEs).join(' | '))} · EN ${quote(quoted(pEn).join(' | '))}`);

    // Huecos y claves.
    const bs = blanks(pEs);
    const bsEn = blanks(pEn);
    if (bs.length !== bsEn.length) add('testBlankMismatch', w, `ES tiene ${bs.length} hueco(s) y EN ${bsEn.length}`);

    // Aclaración final: si ES precisa algo entre paréntesis tras la última frase rusa
    // («(сейчас, a pie)»), EN también tiene que traerlo; si no, en inglés la pregunta admite
    // otra respuesta.
    const tailEs = lastRuEnd(pEs) < 0 ? '' : pEs.slice(lastRuEnd(pEs));
    const tailEn = lastRuEnd(pEn) < 0 ? '' : pEn.slice(lastRuEnd(pEn));
    if (hasCue(tailEs) && !hasCue(tailEn)) add('testEnTailMissing', w, `EN no trae la aclaración final de ES: ${quote(tailEs.trim())}`);
    const keyList = keys.filter(Boolean);
    for (const b of bs) {
      if (b.stem) {
        const whole = keyList.filter((k) => noStress(k).toLowerCase().startsWith(b.stem.toLowerCase()));
        if (whole.length) add('testStemGlue', w, `${quote(b.stem + '___')} pero la clave es la palabra entera: ${whole.map(quote).join(', ')}`);
      }
      if (b.suffix) {
        const whole = keyList.filter((k) => noStress(k).toLowerCase().endsWith(b.suffix.toLowerCase()));
        if (whole.length) add('testSuffixGlue', w, `${quote('___' + b.suffix)} pero la clave es la palabra entera: ${whole.map(quote).join(', ')}`);
      }
    }
    if (bs.length && keyList.every((k) => (k.match(/[\p{L}\p{N}]+/gu) ?? []).length < bs.length))
      add('testFewerWordsThanBlanks', w, `${bs.length} huecos pero la clave tiene menos palabras: ${quote(q.answer ?? '')}`);

    // La clave escrita en el enunciado. No cuenta cuando la clave ES es la frase rusa
    // ya citada con otra puntuación (p. ej. «Esto Анна.» → «Это Анна?»), ni cuando el
    // enunciado lista alternativas («¿Кто? o Что?», «м/ж/с») y hay que escribir la correcta.
    for (const k of keyList) {
      const lk = loose(k);
      if (!lk) continue;
      const cited = quoted(pEs).some((s) => s === lk);
      const listed = /(\s[ou]\s|\bor\b|[/|])/.test(pEs) && lk.split(' ').length <= 4;
      const tokens = ` ${loose(pEs)} `;
      if (!cited && !listed && tokens.includes(` ${lk} `) && !ALLOW_ANSWER_IN_CUE.has(`${file}|${q.id}|test`)) add('testAnswerInPrompt', w, `la clave ya está en el enunciado: ${quote(k)}`);
      // Clave de varios elementos (uno por hueco): ninguno de ellos escrito en el enunciado.
      const parts = bs.length > 1 ? k.split(/\s*\/\s*|\s*,\s*/).map(loose).filter(Boolean) : [];
      if (parts.length === bs.length && parts.length > 1 && !ALLOW_ANSWER_IN_CUE.has(`${file}|${q.id}|test`)) {
        const shown = parts.filter((p) => !cited && !listed && tokens.includes(` ${p} `));
        if (shown.length) add('testAnswerInPrompt', w, `elemento de la clave ya escrito en el enunciado: ${shown.map(quote).join(', ')}`);
      }
    }
    if (/TRA(?:MPA|P)\s*:/i.test(pEs) || /TRAP\s*:/i.test(pEn)) add('testTrampaLabel', w, 'el enunciado avisa de «TRAMPA» antes de responder');

    // Preguntas de ordenar: las palabras mostradas son las de la clave.
    if (q.words?.length) {
      if (loose(q.words.join(' ')) !== loose(q.answer ?? '')) add('testOrderMismatch', w, `palabras mostradas ${q.words.map(quote).join(' ')} ≠ clave ${quote(q.answer ?? '')}`);
      for (const x of q.words) for (const issue of scriptIssues(x)) add('testScript', w, `palabra mostrada con ${issue}`);
    }
  }

  if (testDone(mod, book)) {
    // Niveles del test: de fácil a avanzado, sin volver atrás, y el cierre de cada
    // nivel es una frase para componer (tiene `words`).
    const RANK = { easy: 0, medium: 1, hard: 2 };
    qs.forEach((q, i) => {
      if (i && RANK[q.difficulty] < RANK[qs[i - 1].difficulty]) add('testLevelCloser', at(q.id), 'la dificultad vuelve atrás: los niveles van de fácil a avanzado, sin repetirse');
      const lastOfLevel = i === qs.length - 1 || qs[i + 1].difficulty !== q.difficulty;
      if (lastOfLevel && !q.words?.length) add('testLevelCloser', at(q.id), `última pregunta del nivel ${q.difficulty} sin palabras para ordenar`);
    });
  }

  // ================= Micro-repasos de las sub-tarjetas (lecciones con el estilo del libro 1) =================
  for (const sc of mod.subCards ?? []) {
    if (!styled(mod, book)) continue;
    const points = sc.ruleStructured?.points ?? [];
    const micro = sc.microCheck ?? [];
    micro.forEach((m, i) => {
      const w = at(`${sc.id} · ítem ${i + 1}`);
      checkStyle(add, w, 'explicación', m.explanation);
      checkStyle(add, w, 'nota', m.trap);
      for (const l of ['es', 'en']) {
        if (/^(?:TRAMPA|Trampa|Trap)\b[^:]*:\s*/.test(m.trap?.[l] ?? '')) add('trapLabel', w, `la nota (${l}) empieza por «Trampa:»; el recuadro ámbar ya la distingue`);
      }
      if (styledB23(mod, book)) {
        ran('estilo', gateKey(mod, book));
        checkShortcut(add, w, 'explicación', m.explanation);
        checkShortcut(add, w, 'nota', m.trap);
        checkShortcut(add, w, 'pregunta', m.prompt);
      }
      // Los puntos de la regla solo están etiquetados en el libro 1.
      if (!improved(mod, book)) return;
      if (points.length && !Number.isInteger(m.point)) add('microUntagged', w, 'ítem sin `point`: no se sabe qué punto de la regla practica');
      if (Number.isInteger(m.point) && (m.point < 1 || m.point > points.length)) add('microPointRange', w, `\`point\` ${m.point} fuera de 1..${points.length}`);
    });
    // Cada punto de la regla lo practica al menos un ítem.
    if (!improved(mod, book)) continue;
    const covered = new Set(micro.map((m) => m.point));
    points.forEach((p, k) => {
      if (!covered.has(k + 1)) add('microPointUncovered', at(`${sc.id} · punto ${k + 1}`), `«${p.tag?.es ?? ''}» no lo practica ningún ítem`);
    });
  }

  // ================= Opciones revisadas: lo que se ve antes de responder no delata la respuesta =================
  if (optionsDone(mod, book)) {
    ran('opciones', gateKey(mod, book));
    const withOptions = [
      ...(mod.subCards ?? []).flatMap((sc) => (sc.microCheck ?? []).map((m, i) => [at(`${sc.id} · ítem ${i + 1}`), m.options ?? [], { es: `${m.ru ?? ''} ${m.prompt?.es ?? ''}`, en: `${m.ru ?? ''} ${m.prompt?.en ?? ''}` }])),
      ...allItems.filter((i) => i.kind === 'choice' || i.kind === 'fill').map((i) => [at(i.id), i.options ?? [], i.kind === 'choice' ? { es: `${i.context?.es ?? ''} ${parenthetical(i.sentenceRu ?? '')}`, en: i.context?.en ?? '' } : { es: parenthetical(i.ruTemplate ?? ''), en: '' }]),
    ];
    for (const [w, opts, cue] of withOptions) {
      const shapes = new Set(opts.map(optionShape));
      if (shapes.size > 1) add('optionsUnevenFormat', w, `no todas llevan el mismo formato: ${opts.map((o) => `${quote(o)} (${optionShape(o) || 'sin etiqueta'})`).join(', ')}`);
      if (!ALLOW_PUNCTUATION_OPTIONS.has(w) && !ALLOW_SPELLING_TWINS.has(w) && new Set(opts.map(loose)).size !== opts.length) add('optionsPunctuationTwins', w, `dos opciones solo se diferencian en los signos: ${opts.map(quote).join(', ')}`);
      if (!ALLOW_OPTIONS_ABBREV.has(w)) {
        for (const o of opts) {
          const hits = abbrHits(o);
          if (hits.length) add('optionsAbbrev', w, `la opción ${quote(o)} lleva siglas de género o número sueltas: ${hits.map(quote).join(', ')}`);
        }
      }
      for (const l of ['es', 'en']) {
        const cats = (cue[l].match(/\([^)]*\)/g) ?? []).map((p) => p.slice(1, -1)).filter((c) => CATEGORY_IN_CUE.test(c.toLowerCase()));
        if (cats.length && !ALLOW_CATEGORY_CUE.has(`${w}|${l}`)) add('cueNamesCategory', w, `el enunciado (${l}) nombra la categoría que se evalúa: ${cats.map((c) => `(${c})`).join(' ')}`);
      }
      // Una pista entre paréntesis no queda vacía ni con la coma pegada al cierre: es el resto de un recorte mal hecho.
      if (/,\s*\)|\(\s*\)|\(\s*,/.test(cue.es)) add('cueBrokenParenthesis', w, `paréntesis roto en el enunciado: ${quote(cue.es.match(/.{0,30}(?:,\s*\)|\(\s*\)|\(\s*,).{0,20}/)?.[0] ?? '')}`);
    }
    for (const it of allItems) {
      if (it.kind !== 'match' && it.kind !== 'qa') continue;
      const w = at(it.id);
      const d = it.distractors ?? [];
      const answer = it.kind === 'match' ? it.adjRu : it.aRu;
      if (d.length < 2) add(`${it.kind}NoDistractors`, w, 'sin distractores propios: las opciones falsas salen al azar del pool de la lección');
      if (new Set(d).size !== d.length) add('distractorsRepeated', w, `distractores repetidos: ${d.map(quote).join(', ')}`);
      if (d.some((x) => !x?.trim())) add('distractorsEmpty', w, 'distractor vacío');
      if (d.some((x) => loose(x) === loose(answer))) add('distractorsHoldAnswer', w, `la respuesta ${quote(answer)} figura entre los distractores`);
      if (it.kind === 'match') {
        const tells = telltaleWords(it.adjRu, d);
        const left = cyrWords(it.nounRu);
        if (!/_/.test(it.nounRu ?? '') && tells.some((word) => left.includes(word))) add('matchLeftShowsAnswer', w, `la izquierda ${quote(it.nounRu)} ya contiene ${tells.filter((word) => left.includes(word)).map(quote).join(', ')} de la respuesta ${quote(it.adjRu)}`);
        const shown = maskAnswer(`${it.gloss?.es ?? ''} ${it.gloss?.en ?? ''}`.toLowerCase(), it.adjRu.toLowerCase());
        const cited = tells.filter((word) => shown.includes(word));
        if (cited.length) add('matchGlossTellsAnswer', w, `la glosa, aun con la respuesta tapada, cita ${cited.map(quote).join(', ')}`);
      }
      // Una sola respuesta: dos variantes pegadas («sí… / no…», «o: …») dejan dos opciones válidas.
      if (it.kind === 'qa' && /\s\/\s(?=Да|Нет)|\(или:/.test(it.aRu)) add('qaTwoAnswers', w, `la respuesta trae dos variantes pegadas: ${quote(it.aRu)}`);
    }
  }
}

// ---- Comparador de respuestas escritas (src/lib/doroga-answer.ts) ----
// Con cada pregunta real del test y cada ejercicio de traducir: reescrituras equivalentes de
// la clave siguen aceptándose y una respuesta con una letra menos no vale.
{
  const { answerMatches, YO_IS_ANOTHER_WORD } = loadTs('doroga-answer.ts');
  const same = (input, keys, want, why) => {
    if (answerMatches(input, keys) !== want) add('answerNormalizer', why, `«${input}» ${want ? 'no' : 'sí'} se acepta para la clave ${keys.map(quote).join(' / ')}`);
  };
  same('\u0069\u0076\u0061\u006e', ['[i\u02c8van]'], true, 'AFI sin corchetes ni tilde');
  same('[i\u02c8van]', ['[i\u02c8van]'], true, 'AFI tal cual');
  same('\u0061\u006e\u006e\u0061', ['[\u02c8an\u02d0a]'], true, 'AFI: \u00ab\u02d0\u00bb alarga la letra');
  same('\u0061\u006e\u006e', ['[\u02c8an\u02d0a]'], false, 'AFI: sin el alargamiento es otra palabra');
  for (const sep of [' / ', ', ', '; ', ' + ', ' | ', ' ']) same(`пока${sep}пока`, ['пока / пока'], true, 'separador entre partes');
  same('М.В. Ломоносовым', ['М.В. Ломоносовым'], true, 'abreviatura con puntos');
  same('по-русски', ['по-русски'], true, 'guion dentro de la palabra');
  same('по русски', ['по-русски'], false, 'el guion dentro de la palabra sí se evalúa');
  // Lo que escribe el alumno: mayúsculas, espacios y signos no cuentan; las letras sí.
  same('  ПРИВЕТ,   как  дела? ', ['привет как дела'], true, 'mayúsculas, espacios de más y signos de cierre');
  same('— Привет… — сказала она.', ['Привет, сказала она'], true, 'raya de diálogo y puntos suspensivos');
  same('— Привет', ['Привет'], true, 'raya de diálogo al principio de la frase');
  same('Привет', ['— Привет'], true, 'raya de diálogo al principio de la clave');
  same('по-русски - хорошо', ['по-русски, хорошо'], true, 'guion entre palabras y coma: separan igual');
  same('кто-то', ['кто-то'], true, 'guion dentro de la palabra');
  same('кто то', ['кто-то'], false, 'el guion dentro de la palabra sí se evalúa');
  same('«Дом»', ['дом'], true, 'comillas');
  same('м\u0065ня', ['меня'], true, 'letra latina idéntica a la vista dentro de una palabra rusa');
  same('kнига', ['книга'], true, 'letra latina idéntica a la vista dentro de una palabra rusa');
  same('k', ['к'], true, 'letra suelta escrita con la latina idéntica a la vista');
  same('кн\u0069га', ['книга'], false, 'una letra que no es idéntica a la vista sí es un fallo');
  same('kniga', ['книга'], false, 'una palabra con letras que no se ven igual no vale');
  same('iv\u0430n', ['ivan'], true, 'cirílica idéntica a la vista en una respuesta latina (AFI)');
  same('книгу', ['книга'], false, 'una letra cambiada');
  // La «ё» vale como «е», menos donde cambia la palabra.
  for (const [a, b] of [['ещё', 'еще'], ['ёжик', 'ежик']]) {
    same(a, [b], true, '«ё» y «е» valen igual');
    same(b, [a], true, '«ё» y «е» valen igual');
  }
  for (const [a, b] of [['все', 'всё'], ['небо', 'нёбо'], ['Все хорошо', 'Всё хорошо']]) {
    same(a, [b], false, 'donde la «ё» cambia la palabra, se exige la letra');
    same(b, [a], false, 'donde la «ё» cambia la palabra, se exige la letra');
  }
  // ¿Alguna palabra del texto cambia de significado al quitar la «ё»?
  const changesWord = (text) => text.toLowerCase().split(/[^\p{Script=Cyrillic}]+/u).some((t) => YO_IS_ANOTHER_WORD.has(t.replace(/ё/g, 'е')));
  const checkTyped = (answer, accept, w) => {
    const keys = [answer, ...(accept ?? [])].filter(Boolean);
    if (!keys.length) return;
    const rewrites = [
      answer.toUpperCase(),
      `${answer}.`,
      answer.replace(/, /g, ' / '),
      answer.replace(/ \/ /g, ', '),
      answer.replace(/— /g, ''),
    ];
    if (!changesWord(answer)) rewrites.push(answer.toLowerCase().replace(/ё/g, 'е'));
    for (const r of new Set(rewrites)) same(r, keys, true, `${w}: reescritura equivalente`);
    // Con una raya de diálogo delante, como en los diálogos del libro, también vale.
    if (!/[—–-]/.test(answer[0])) same(`— ${answer}`, keys, true, `${w}: raya de diálogo delante`);
    // Sin la raya de diálogo, los paréntesis o los puntos suspensivos también vale.
    for (const [re, to, why] of [[/—/g, '', 'diálogo sin rayas'], [/—/g, ' ', 'diálogo con rayas como espacios'], [/[()]/g, '', 'sin paréntesis'], [/…/g, '.', 'puntos suspensivos con tres puntos']]) {
      const plain = answer.replace(re, to);
      if (plain !== answer) same(plain, keys, true, `${w}: ${why}`);
    }
    // Solo si la clave acaba en letra o cifra (quitar un signo final no la cambia) y la forma
    // recortada no es a su vez otra variante aceptada («presente» / «present»).
    const cut = answer.slice(0, -1);
    if ([...answer].length >= 3 && /[\p{L}\p{N}]$/u.test(answer) && !keys.some((k) => k !== answer && answerMatches(cut, [k]))) same(cut, keys, false, `${w}: falta la última letra`);
  };
  for (const { mod, file } of modules) {
    for (const q of mod.lessonTest?.questions ?? []) checkTyped(q.answer, q.accept, `${file} · ${mod.id} · ${q.id}`);
    for (const it of mod.exercises.themes.flatMap((t) => t.items)) {
      if (it.kind === 'translate') checkTyped(it.answer, it.accept, `${file} · ${mod.id} · ${it.id} (traducir)`);
    }
  }
}

// ---- Modo investigación: --show <regex> <archivo> vuelca los ítems que coincidan ----
const showAt = process.argv.indexOf('--show');
if (showAt > -1) {
  const re = new RegExp(process.argv[showAt + 1], 'i');
  const es = (x) => (typeof x === 'string' ? x : (x?.es ?? ''));
  const compact = {
    fill: (i) => `${i.ruTemplate} => ${i.answer} | ${i.options?.join(', ')} | pista: ${es(i.hint)}`,
    choice: (i) => `${es(i.context)} | ${i.sentenceRu} => ${i.answer} | ${i.options?.join(', ')} | ${es(i.sentence)}`,
    match: (i) => `${i.adjRu} + ${i.nounRu} [${i.gender}] | ${es(i.gloss)}`,
    order: (i) => `${i.words?.join(' ')} | ${es(i.sentence)}`,
    translate: (i) => `${i.es} => ${i.answer}${i.accept?.length ? ` (+${i.accept.join(' | ')})` : ''}${i.hint ? ` | pista: ${es(i.hint)}` : ''}`,
    error: (i) => `${i.sentenceRu} | ${i.errorWord} → ${i.fixWord} | ${es(i.explanation)}`,
    qa: (i) => `${i.qRu} => ${i.aRu} | ${es(i.qGloss)}`,
  };
  const rows = [];
  for (const { mod, book, file } of modules) {
    const tag = `L${book} ${file.replace(/^doroga\d-grammar/, '').replace(/\.ts$/, '') || '(base)'}`;
    for (const it of mod.exercises.themes.flatMap((t) => t.items)) {
      const line = `${tag} · ${it.id} [${it.kind}] ${(compact[it.kind] ?? ((i) => JSON.stringify(i)))(it)}`;
      if (re.test(line)) rows.push(line);
    }
    for (const q of mod.lessonTest?.questions ?? []) {
      const line = `${tag} · ${q.id} [${q.category}/${q.difficulty}] ES: ${q.prompt.es} ‖ EN: ${q.prompt.en} => ${q.answer}${q.accept?.length ? ` + ${q.accept.join(' | ')}` : ''}${q.words?.length ? ` words: ${q.words.join(' ')}` : ''}${q.trap ? ` TRAP: ${es(q.trap)}` : ''}`;
      if (re.test(line)) rows.push(line);
    }
  }
  fs.writeFileSync(process.argv[showAt + 2], rows.join('\n') + '\n', 'utf8');
  console.log(`volcados: ${rows.length}`);
  process.exit(0);
}

// ---- Informe ----
// Una clave de una lista que no corresponde a ninguna lección deja la guarda verde sin mirar nada.
for (const [list, set] of [['opciones', OPTIONS_DONE], ['opciones', OPTIONS_DONE_B23], ['estilo', STYLE_DONE_B23]]) {
  for (const key of set) if (!gateRuns.has(`${list}|${key}`)) add('staleGate', 'scripts/check-grammar-exercises.mjs', `lista «${list}»: la clave «${key}» no corresponde a ninguna lección o su regla no comprobó ni un solo ítem`);
}
const CHECKS = {
  staleGate: 'la guarda: una clave de una lista de lecciones «ya revisadas» no corresponde a ninguna lección (la regla estaba activa sin mirar nada)',
  fillBlankCount: 'fill: la plantilla no tiene exactamente un hueco',
  fillStemGlue: 'fill: hueco pegado a la raíz con opciones de palabra completa (pinta «новновый»)',
  fillSuffixGlue: 'fill: hueco pegado a un sufijo con opciones de palabra completa',
  fillAnswerNotInOptions: 'fill: la respuesta no está entre las opciones (imposible acertar)',
  fillDupOptions: 'fill: opciones repetidas',
  fillFewOptions: 'fill: menos de 2 opciones',
  fillAnswerInCue: 'fill: la respuesta está escrita en la frase',
  fillScript: 'fill: letras de otro alfabeto coladas',
  fillStress: 'fill: tilde rusa en la respuesta o las opciones',
  choiceAnswerNotInOptions: 'choice: la respuesta no está entre las opciones (imposible acertar)',
  choiceDupOptions: 'choice: opciones repetidas',
  choiceFewOptions: 'choice: menos de 2 opciones',
  choiceAnswerVisible: 'choice: la frase ya contiene la respuesta',
  choiceAnswerInCue: 'choice: la respuesta está escrita en un paréntesis de la consigna',
  choiceAnnotatedAnswer: 'choice: solo la opción correcta lleva aclaración (la delata)',
  choiceInterchangeable: 'choice: dos opciones son intercambiables (las dos valen)',
  choiceMeansAmbiguous: 'ejercicio con opciones: cabe un verbo a pie y otro en vehículo y no se dice el medio',
  commentAbbrev: 'comentario que se ve al responder con siglas de género/número («m», «pl»…) que el principiante no interpreta',
  commentSigla: 'comentario que se ve al responder con una sigla que hay que descifrar (НСВ, СВ, I спр.): solo vale detrás de la palabra entera, «imperfectivo (НСВ)»',
  grammarShortcut: 'libros 2 y 3: enunciado o justificación con abreviaturas de gramática que hay que escribir con todas las letras («П. m», «instr.», «II grupo», «Traduce (pasiva НСВ)», «прич.»)',
  translateWithoutEn: 'libros 2 y 3: ítem de traducir sin su frase en inglés (con la interfaz en inglés el enunciado se ve en español)',
  trapLabel: 'micro-repaso: la nota ámbar empieza por «Trampa:»',
  microUntagged: 'micro-repaso: ítem sin `point` (no se sabe qué punto de la regla practica)',
  microPointRange: 'micro-repaso: `point` fuera de la cantidad de puntos de la regla',
  microPointUncovered: 'micro-repaso: punto de la regla que ningún ítem practica',
  testLevelCloser: 'test: los niveles no van de fácil a avanzado, o la última pregunta de un nivel no es una frase para componer',
  testTrapMissing: 'test: pregunta sin justificación en ES o EN (al fallarla, el resultado no explica nada)',
  choiceStemFullWord: 'choice: hueco pegado a la raíz con opciones de palabra completa',
  choiceTrampaLabel: 'choice: la etiqueta avisa de «TRAMPA» antes de responder',
  choiceScript: 'choice: letras de otro alfabeto coladas',
  choiceStress: 'choice: tilde rusa',
  matchGenderLabel: 'match: etiqueta de género desconocida',
  matchAdjGender: 'match: el adjetivo no concuerda con la etiqueta de género',
  matchAmbiguousPool: 'match: otro adjetivo del módulo concuerda igual (dos opciones correctas)',
  matchPoolTooSmall: 'match: el módulo no tiene adjetivos suficientes para distractores',
  matchScript: 'match: letras de otro alfabeto coladas',
  matchStress: 'match: tilde rusa',
  orderShort: 'order: menos de 3 palabras',
  orderDirty: 'order: palabras con espacios o huecos sueltos',
  orderNoGloss: 'order: falta la traducción',
  orderScript: 'order: letras de otro alfabeto coladas',
  translateEmpty: 'translate: enunciado vacío',
  translateEmptyAccept: 'translate: variante aceptada vacía',
  translateStress: 'translate: tilde rusa en la clave',
  translateScript: 'translate: letras de otro alfabeto coladas en la clave',
  translateAnswerInCue: 'translate: palabras de la respuesta escritas en el enunciado que se ve antes de responder',
  errorWordNotInSentence: 'error: la palabra incorrecta no está en la frase (imposible acertar)',
  errorAmbiguousWord: 'error: la palabra incorrecta aparece dos veces (dos palabras que valen como respuesta)',
  errorNoChange: 'error: la corrección no cambia nada',
  errorScript: 'error: letras de otro alfabeto coladas',
  errorStress: 'error: tilde rusa',
  qaGenericClash: 'qa: la respuesta coincide con un distractor genérico (dos opciones correctas)',
  qaDupQuestion: 'qa: la misma pregunta con dos respuestas',
  qaScript: 'qa: letras de otro alfabeto coladas',
  qaStress: 'qa: tilde rusa',
  dupId: 'ejercicio: id repetido en el módulo',
  idMissing: 'ejercicio: sin id',
  testIdMissing: 'test: pregunta sin id',
  testDupId: 'test: id repetido (dos preguntas comparten la casilla de respuesta)',
  testEmptyAnswer: 'test: respuesta vacía',
  testKeyUntypeable: 'test: clave sin letras ni cifras (no se puede teclear)',
  testEmptyAccept: 'test: variante aceptada vacía',
  testEmptyPrompt: 'test: enunciado vacío',
  testStress: 'test: tilde rusa en la clave (el alumno no la teclea)',
  testScript: 'test: letras de otro alfabeto coladas en la clave',
  testConflictingPrompt: 'test: mismo enunciado con dos claves distintas',
  testEsEnMismatch: 'test: ES y EN no citan las mismas frases rusas',
  testBlankMismatch: 'test: distinto número de huecos en ES y EN',
  testEnTailMissing: 'test: EN pierde la aclaración final de ES (la pregunta admite otra respuesta)',
  testStemGlue: 'test: hueco pegado a la raíz pero la clave es la palabra entera',
  testSuffixGlue: 'test: hueco pegado a un sufijo pero la clave es la palabra entera',
  testFewerWordsThanBlanks: 'test: menos palabras en la clave que huecos',
  testAnswerInPrompt: 'test: la clave ya está escrita en el enunciado',
  testTrampaLabel: 'test: el enunciado avisa de «TRAMPA» antes de responder',
  testOrderMismatch: 'test: «ordenar» muestra otras palabras que la clave',
  answerNormalizer: 'respuestas escritas: el comparador acepta o rechaza lo que no debe',
  optionsUnevenFormat: 'opciones revisadas: no todas las opciones llevan el mismo formato (paréntesis, flecha, corchetes): la que lleva etiqueta se distingue a simple vista',
  optionsPunctuationTwins: 'opciones revisadas: dos opciones solo se diferencian en los signos de puntuación',
  optionsAbbrev: 'opciones revisadas: una opción lleva siglas de género o número sueltas (m, f, n, pl, sg)',
  cueNamesCategory: 'opciones revisadas: el enunciado nombra en un paréntesis la categoría que el ítem evalúa',
  matchNoDistractors: 'match revisado: sin distractores propios (las opciones falsas salen al azar del pool de la lección)',
  qaNoDistractors: 'pregunta-respuesta revisada: sin distractores propios',
  distractorsRepeated: 'distractores repetidos',
  distractorsEmpty: 'distractor vacío',
  distractorsHoldAnswer: 'distractores: la respuesta correcta figura entre ellos',
  matchLeftShowsAnswer: 'match revisado: la izquierda ya contiene la palabra que se busca',
  matchGlossTellsAnswer: 'match revisado: la glosa, aun con la respuesta tapada, cita la palabra que se busca',
  qaTwoAnswers: 'pregunta-respuesta revisada: la respuesta trae dos variantes pegadas (sí y no, o «o: …»)',
};

const dumpAt = process.argv.indexOf('--dump');
const dump = dumpAt > -1 ? process.argv[dumpAt + 1] : null;
const byCheck = new Map();
for (const f of findings) {
  if (!byCheck.has(f.check)) byCheck.set(f.check, []);
  byCheck.get(f.check).push(f);
}

const kinds = ['fill', 'choice', 'match', 'order', 'translate', 'error', 'qa'];
const lines = [];
for (const book of [1, 2, 3]) {
  lines.push(`libro ${book}: ${kinds.map((k) => `${k} ${stat[`ex.${book}.${k}`] ?? 0}`).join(' · ')} · test ${stat[`test.${book}`] ?? 0}`);
}
lines.push(`ejercicios: ${Object.entries(stat).filter(([k]) => k.startsWith('ex.')).reduce((n, [, v]) => n + v, 0)} · preguntas de test: ${Object.entries(stat).filter(([k]) => k.startsWith('test.')).reduce((n, [, v]) => n + v, 0)}`);
for (const check of Object.keys(CHECKS)) {
  const rows = byCheck.get(check);
  if (!rows) continue;
  const perBook = [1, 2, 3].map((b) => `L${b} ${rows.filter((r) => r.where.includes(`doroga${b}`)).length}`).join(' · ');
  lines.push(`\n## ${check} (${rows.length}) — ${CHECKS[check]} [${perBook}]`);
  for (const r of rows) lines.push(` - ${r.where} — ${r.detail}`);
}
const left = [...new Set(findings.filter((f) => !CHECKS[f.check]).map((f) => f.check))];
if (left.length) lines.push(`\n## sin descripción: ${left.join(', ')}`);
const out = lines.join('\n');
if (dump) fs.writeFileSync(dump, out + '\n', 'utf8');
else console.log(out);
const hard = findings.length;
console.log(hard ? `HALLAZGOS: ${hard}` : 'OK: sin hallazgos');
process.exit(hard ? 1 : 0);
