import { writeFile } from "node:fs/promises";
const url = process.argv[2];
const out = process.argv[3];
const response = await fetch(url, { headers: { "User-Agent": "LecturaApp/1.0" } });
const text = await response.text();
await writeFile(out, text, "utf8");
console.log(`${response.status} ${text.length} -> ${out}`);