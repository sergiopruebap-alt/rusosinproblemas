import { readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const DIR = path.resolve("extract/lectura_web");
const files = (await readdir(DIR)).filter((f) => f.endsWith(".txt")).sort();
const rows = [];
for (const file of files) {
  const raw = await readFile(path.join(DIR, file), "utf8");
  const marker = raw.indexOf("\n\n");
  const body = marker === -1 ? "" : raw.slice(marker + 2).trim();
  const paragraphs = body.split(/\n\s*\n/).filter((p) => p.trim());
  const flags = [];
  if (body.includes("&nbsp;")) flags.push("nbsp");
  if (body.includes("Категория:")) flags.push("cat");
  if (/^==+|\s==+/.test(body)) flags.push("heading");
  if (body.includes("* ")) flags.push("bullet");
  if (body.includes("№")) flags.push("num");
  if (body.includes("Неоднозначно") || body.includes("неоднозначност")) flags.push("disambig");
  if (paragraphs.some((p) => p.length > 1500)) flags.push("longpara");
  rows.push({
    file,
    paragraphs: paragraphs.length,
    chars: body.length,
    words: body.split(/\s+/).length,
    flags: flags.join(","),
    first: body.slice(0, 140).replace(/\s+/g, " "),
    last: body.slice(-90).replace(/\s+/g, " "),
  });
}
await writeFile("extract/lectura_web/_audit.json", JSON.stringify(rows, null, 2), "utf8");
console.log(`audit: ${rows.length} fuentes`);