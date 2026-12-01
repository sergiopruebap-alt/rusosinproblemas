import { readFile } from "node:fs/promises";
const rows = JSON.parse(await readFile("extract/lectura_web/_audit.json", "utf8"));
for (const r of rows) {
  console.log(
    `${r.file.padEnd(34)} p=${String(r.paragraphs).padStart(2)} w=${String(r.words).padStart(5)} f=${(r.flags || "-").padEnd(16)} ${r.first.slice(0, 70)}`
  );
}