import { createEscuchaLoader } from "./escucha-loader.mjs";
const loadModule = createEscuchaLoader();
const { LECTURA_CORPUS } = loadModule("src/lib/lectura-corpus.ts");
const allowed = /^[\p{Script=Cyrillic}\p{Script=Latin}\p{Script=Greek}\p{N}\p{M}\s\p{P}\p{S}]+$/u;
for (const context of LECTURA_CORPUS) {
  context.paragraphs.forEach((value, i) => {
    const bad = [...value].filter((ch) => !allowed.test(ch));
    if (bad.length) console.log(`${context.id} p${i + 1}: ${JSON.stringify([...new Set(bad)])} :: ${value.slice(0, 200)}`);
  });
  for (const item of context.items) {
    for (const option of item.options) {
      const bad = [...option.ru].filter((ch) => !allowed.test(ch));
      if (bad.length) console.log(`${option.id}: ${JSON.stringify([...new Set(bad)])} :: ${option.ru}`);
    }
  }
}
