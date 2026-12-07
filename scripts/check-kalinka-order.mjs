// Comprueba que el ORDEN con que se muestran los ejercicios Red Kalinka no
// delata la respuesta. El banco conserva el orden del PDF (trazable); la vista
// lo baraja con src/lib/kalinka/order.ts, y esto demuestra que ese barajado
// basta contra el banco real:
//   - clasificar: nunca dos palabras de la misma columna seguidas (salvo pareja
//     inevitable cuando una columna es más larga que las demás juntas);
//   - elección: la opción correcta no tiene posición fija;
//   - ordenar: las palabras nunca empiezan ya en el orden correcto.
// Sale con código 1 si algo falla.   npm run check:kalinka-order
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const root = process.cwd();
const require = createRequire(path.join(root, 'package.json'));
const ts = require('typescript');
const src = fs.readFileSync(path.join(root, 'src/lib/kalinka/order.ts'), 'utf8');
const js = ts.transpileModule(src, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText;
const mod = { exports: {} };
new Function('module', 'exports', 'require', js)(mod, mod.exports, require);
const { longestRun, optionOrder, scrambledOrder, sortOrder } = mod.exports;

const dataRoot = path.join(root, 'src/data/kalinka');
const items = [];
for (const book of fs.readdirSync(dataRoot, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name)) {
  const dir = path.join(dataRoot, book);
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.json'))) {
    for (const ex of JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')).exercises ?? []) {
      for (const it of ex.items ?? []) items.push(it);
    }
  }
}

const TRIALS = 400;
const failures = [];
const minRun = (counts) => {
  const total = counts.reduce((a, b) => a + b, 0);
  const max = Math.max(...counts);
  return Math.max(1, Math.ceil(max / (total - max + 1)));
};
const sorted = (xs) => [...xs].sort((a, b) => a - b).join(',');

// --- Clasificar ---
const sorts = items.filter((it) => it.taskType === 'sort');
for (const it of sorts) {
  const key = it.columnByToken ?? [];
  const limit = minRun(Object.values(key.reduce((a, c) => ((a[c] = (a[c] ?? 0) + 1), a), {})));
  const firsts = new Set();
  let worst = 0;
  for (let t = 0; t < TRIALS; t++) {
    const order = sortOrder(key);
    if (sorted(order) !== sorted(key.map((_, i) => i))) failures.push(`${it.sourceKey}: el orden mostrado no es una permutación`);
    worst = Math.max(worst, longestRun(order.map((i) => key[i])));
    firsts.add(order[0]);
  }
  console.log(
    `clasificar ${it.sourceKey}: ${key.length} palabras · racha en el orden del PDF: ${longestRun(key)} · racha máxima al mostrar (400 montajes): ${worst} · palabras distintas que abren: ${firsts.size}`,
  );
  if (worst > limit) failures.push(`${it.sourceKey}: racha ${worst} > mínima alcanzable ${limit}`);
  if (firsts.size < 3) failures.push(`${it.sourceKey}: casi siempre empieza por la misma palabra (${firsts.size})`);
}

// --- Elección ---
const choices = items.filter((it) => it.taskType === 'choice' && it.options?.length);
const bankPos = {};
for (const it of choices) {
  const correctAt = it.options.findIndex((o) => o.correct);
  if (it.options.filter((o) => o.correct).length !== 1) failures.push(`${it.sourceKey}: no tiene exactamente una opción correcta`);
  const seen = new Set();
  for (let t = 0; t < TRIALS; t++) seen.add(optionOrder(it.options).findIndex((o) => o.correct));
  if (seen.size !== it.options.length) failures.push(`${it.sourceKey}: alguna posición nunca recibe la opción correcta (${[...seen].join(',')})`);
  const ex = it.sourceKey.split('|').slice(0, 3).join('|');
  (bankPos[ex] ??= []).push(correctAt + 1);
}
const dist = Object.values(bankPos).flat().reduce((a, p) => ((a[p] = (a[p] ?? 0) + 1), a), {});
console.log(`elección: ${choices.length} ítems · posición de la correcta en el orden del PDF: ${JSON.stringify(dist)} · al mostrar, las ${Math.max(...choices.map((c) => c.options.length))} posiciones salen en los 400 montajes`);

// --- Ordenar ---
const keyTokens = ['А', 'Б', 'В'];
for (let t = 0; t < 2000; t++) {
  const out = scrambledOrder(keyTokens, (o) => o.join(' ') === keyTokens.join(' '));
  if (out.join(' ') === keyTokens.join(' ')) {
    failures.push('ordenar: las palabras pueden empezar ya en el orden correcto');
    break;
  }
}
console.log(`ordenar: ${items.filter((it) => it.taskType === 'order').length} ítems en el banco · 2000 montajes de prueba, ninguno empieza resuelto`);

if (failures.length) {
  console.error('\nFALLOS:');
  for (const f of failures) console.error(' - ' + f);
  process.exit(1);
}
console.log('\nOK: el orden de presentación no delata la respuesta');
