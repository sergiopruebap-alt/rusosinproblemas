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
//                lo practica al menos un ítem de micro-repaso.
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
const MEANS_OK = new Set(['doroga3-grammar-l5.ts|ex-ig-f1', 'doroga3-grammar-l6.ts|ex-fg-f1']);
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
const onFoot = (o) => ON_FOOT.test(o) && !BY_VEHICLE.test(o);
const byVehicle = (o) => BY_VEHICLE.test(o);
// Todo lo que ve el alumno antes de responder: etiqueta de contexto y paréntesis de la frase.
const cueFor = (it) => `${it.context?.es ?? ''} ${it.context?.en ?? ''} ${parenthetical(it.ruTemplate ?? '')} ${parenthetical(it.sentenceRu ?? '')}`;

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
    if (improved(mod, book)) {
      checkStyle(add, w, 'comentario', it.hint);
      checkStyle(add, w, 'comentario', it.explanation);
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
      if (cls && cls !== it.gender) add('matchAdjGender', w, `${quote(it.adjRu)} + ${quote(it.nounRu)}: la desinencia es de género «${cls}» pero la etiqueta dice «${it.gender}»`);
      const twins = matchPool.filter((a) => a !== it.adjRu && adjClass(a) && adjClass(a) === (cls ?? it.gender));
      if (twins.length) add('matchAmbiguousPool', w, `${quote(it.nounRu)} (${it.gender}): ${twins.map(quote).join(', ')} también concuerdan y pueden salir como distractores`);
      if (matchPool.length < 4) add('matchPoolTooSmall', w, `solo hay ${matchPool.length} adjetivo(s) en el módulo: no hay ${4 - matchPool.length} distractores`);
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
    if (improved(mod, book)) checkStyle(add, w, 'corrección', q.trap);
    const pEs = q.prompt?.es ?? '';
    const pEn = q.prompt?.en ?? '';
    if (!pEs.trim() || !pEn.trim()) add('testEmptyPrompt', w, 'enunciado vacío en ES o EN');

    for (const k of keys) {
      if (!k?.trim()) add('testEmptyAccept', w, 'variante aceptada vacía');
      if (hasStress(k)) add('testStress', w, `clave con tilde (el alumno no la teclea): ${quote(k)}`);
      for (const issue of scriptIssues(k)) add('testScript', w, `clave con ${issue} en ${quote(k)}`);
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

  // ================= Micro-repasos de las sub-tarjetas (lecciones mejoradas) =================
  for (const sc of mod.subCards ?? []) {
    if (!improved(mod, book)) continue;
    const points = sc.ruleStructured?.points ?? [];
    const micro = sc.microCheck ?? [];
    micro.forEach((m, i) => {
      const w = at(`${sc.id} · ítem ${i + 1}`);
      checkStyle(add, w, 'explicación', m.explanation);
      checkStyle(add, w, 'nota', m.trap);
      for (const l of ['es', 'en']) {
        if (/^(?:TRAMPA|Trampa|Trap)\b[^:]*:\s*/.test(m.trap?.[l] ?? '')) add('trapLabel', w, `la nota (${l}) empieza por «Trampa:»; el recuadro ámbar ya la distingue`);
      }
      if (points.length && !Number.isInteger(m.point)) add('microUntagged', w, 'ítem sin `point`: no se sabe qué punto de la regla practica');
      if (Number.isInteger(m.point) && (m.point < 1 || m.point > points.length)) add('microPointRange', w, `\`point\` ${m.point} fuera de 1..${points.length}`);
    });
    // Cada punto de la regla lo practica al menos un ítem.
    const covered = new Set(micro.map((m) => m.point));
    points.forEach((p, k) => {
      if (!covered.has(k + 1)) add('microPointUncovered', at(`${sc.id} · punto ${k + 1}`), `«${p.tag?.es ?? ''}» no lo practica ningún ítem`);
    });
  }
}

// ---- Comparador de respuestas escritas (src/lib/doroga-answer.ts) ----
// Con cada pregunta real: reescrituras equivalentes de la clave siguen aceptándose y
// una respuesta con una letra menos no vale.
{
  const { answerMatches } = loadTs('doroga-answer.ts');
  const same = (input, keys, want, why) => {
    if (answerMatches(input, keys) !== want) add('answerNormalizer', why, `«${input}» ${want ? 'no' : 'sí'} se acepta para la clave ${keys.map(quote).join(' / ')}`);
  };
  same('\u0069\u0076\u0061\u006e', ['[i\u02c8van]'], true, 'AFI sin corchetes ni tilde');
  same('[i\u02c8van]', ['[i\u02c8van]'], true, 'AFI tal cual');
  same('\u0061\u006e\u006e\u0061', ['[\u02c8an\u02d0a]'], true, 'AFI: \u00ab\u02d0\u00bb alarga la letra');
  same('\u0061\u006e\u0061', ['[\u02c8an\u02d0a]'], false, 'AFI: sin el alargamiento es otra palabra');
  for (const sep of [' / ', ', ', '; ', ' + ', ' | ', ' ']) same(`пока${sep}пока`, ['пока / пока'], true, 'separador entre partes');
  same('М.В. Ломоносовым', ['М.В. Ломоносовым'], true, 'abreviatura con puntos');
  same('по-русски', ['по-русски'], true, 'guion dentro de la palabra');
  same('по русски', ['по-русски'], false, 'el guion dentro de la palabra sí se evalúa');
  for (const { mod, file } of modules) {
    for (const q of mod.lessonTest?.questions ?? []) {
      const keys = [q.answer, ...(q.accept ?? [])].filter(Boolean);
      if (!keys.length) continue;
      const w = `${file} · ${mod.id} · ${q.id}`;
      const rewrites = [
        q.answer.toUpperCase(),
        `${q.answer}.`,
        q.answer.replace(/, /g, ' / '),
        q.answer.replace(/ \/ /g, ', '),
        q.answer.replace(/— /g, ''),
        q.answer.toLowerCase().replace(/ё/g, 'е'),
      ];
      for (const r of new Set(rewrites)) same(r, keys, true, `${w}: reescritura equivalente`);
      // El teclado en pantalla no tiene rayas de diálogo ni paréntesis: sin ellos también vale.
      for (const [re, to, why] of [[/—/g, '', 'diálogo sin rayas'], [/—/g, ' ', 'diálogo con rayas como espacios'], [/[()]/g, '', 'sin paréntesis']]) {
        const plain = q.answer.replace(re, to);
        if (plain !== q.answer) same(plain, keys, true, `${w}: ${why}`);
      }
      // Solo si la clave acaba en letra o cifra (quitar un signo final no la cambia) y la forma
      // recortada no es a su vez otra variante aceptada («presente» / «present»).
      const cut = q.answer.slice(0, -1);
      if ([...q.answer].length >= 3 && /[\p{L}\p{N}]$/u.test(q.answer) && !keys.some((k) => k !== q.answer && answerMatches(cut, [k]))) same(cut, keys, false, `${w}: falta la última letra`);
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
const CHECKS = {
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
