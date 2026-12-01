import { createEscuchaLoader } from "./escucha-loader.mjs";
const loadModule = createEscuchaLoader();
const { LECTURA_CORPUS } = loadModule("src/lib/lectura-corpus.ts");
const byLevel = {};
for (const context of LECTURA_CORPUS) {
  const words = context.items.map((item) => item.metrics.words);
  const mean = words.reduce((a, b) => a + b, 0) / words.length;
  const evidence = context.items.filter((item) => item.phase === "evidencia").map((item) => item.metrics.words);
  const evidenceMean = evidence.reduce((a, b) => a + b, 0) / evidence.length;
  (byLevel[context.level] ??= []).push({ id: context.id, mean, evidenceMean });
}
for (const [level, rows] of Object.entries(byLevel)) {
  const overall = rows.reduce((a, r) => a + r.mean, 0) / rows.length;
  console.log(`${level} overall=${overall.toFixed(2)}`);
  for (const row of rows) console.log(`  ${row.id.padEnd(34)} all=${row.mean.toFixed(1)} evidence=${row.evidenceMean.toFixed(1)}`);
}