// Segunda limpieza de las fuentes ya descargadas. Conserva íntegramente el
// texto literario; elimina aparato crítico, categorías, plantillas, entidades y
// marcado wiki, y redistribuye el resultado en 6-12 párrafos legibles.

import { readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const DIR = path.resolve("extract/lectura_web");
const POEM_TEMPLATES = /^(poem|poemx|стихотворение|стихи|v|f1)$/i;

function replaceBalancedTemplates(text, handler) {
  let out = "";
  let i = 0;
  while (i < text.length) {
    if (text.startsWith("{{", i)) {
      let depth = 0;
      let j = i;
      while (j < text.length) {
        if (text.startsWith("{{", j)) {
          depth += 1;
          j += 2;
        } else if (text.startsWith("}}", j)) {
          depth -= 1;
          j += 2;
          if (depth === 0) break;
        } else {
          j += 1;
        }
      }
      out += handler(text.slice(i, j));
      i = j;
      continue;
    }
    out += text[i];
    i += 1;
  }
  return out;
}

function decodeEntities(text) {
  return text
    .replace(/&nbsp;|&#160;/gi, " ")
    .replace(/&mdash;/gi, "—")
    .replace(/&ndash;/gi, "–")
    .replace(/&laquo;/gi, "«")
    .replace(/&raquo;/gi, "»")
    .replace(/&quot;/gi, '"')
    .replace(/&amp;/gi, "&")
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)));
}

function clean(raw) {
  let text = raw.replace(/<!--[\s\S]*?-->/g, "");
  text = replaceBalancedTemplates(text, (block) => {
    const inner = block.slice(2, -2);
    const firstPipe = inner.indexOf("|");
    const name = (firstPipe === -1 ? inner : inner.slice(0, firstPipe)).trim();
    if (POEM_TEMPLATES.test(name) && firstPipe !== -1) {
      let body = inner
        .slice(firstPipe + 1)
        .replace(/^\|+/, "")
        .replace(/\|$/, "");
      body = body.replace(/\{\{№\|[^}]*\}\}/g, "");
      const segments = body
        .split("|")
        .map((segment) => segment.trim())
        .filter(Boolean);
      body = segments.sort((a, b) => b.length - a.length)[0] ?? "";
      return `\n\n${body.trim()}\n\n`;
    }
    return " ";
  });
  text = text.replace(/\{\|[\s\S]*?\|\}/g, " ");
  text = text.replace(/<ref[^>]*\/>|<ref[^>]*>[\s\S]*?<\/ref>/gi, "");
  text = text.replace(/<[^>]+>/g, "");
  text = decodeEntities(text);
  text = text.replace(/\[\[(?:File|Файл|Изображение):[^\]]+\]\]/gi, "");
  text = text.replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g, "$2");
  text = text.replace(/\[\[([^\]]+)\]\]/g, "$1");
  text = text.replace(/\[https?:\/\/\S+\s+([^\]]+)\]/g, "$1");
  text = text.replace(/&[a-zA-Z#0-9]+;/g, " ");
  text = text.replace(/\s*\|\s*/g, " ");
  text = text.replace(/^\s*\*+\s*/gm, "");
  text = text.replace(/\s+:+\s*/g, " ");

  // Aparato crítico y metadatos que no pertenecen al texto de lectura.
  text = text.replace(/__(?:NOTOC|NOEDITSECTION|TOC|NOINDEX)__/g, " ");
  text = text.replace(
    /\n\s*={2,}\s*(?:См\. также|Примечания|Литература|Ссылки|Комментарии|Источники|Варианты|Редакции|Содержание|О тексте)\s*={2,}[\s\S]*$/i,
    ""
  );
  text = text.replace(/={2,}[^=\n]{1,100}={2,}\s*/g, " ");
  text = text.replace(/^\s*(?:\w+\|)*(?:thumb|мини)[^\n]*$/gim, "");
  text = text.replace(/^\s*(?:center|thumb|\d+px)[^\n]*$/gim, "");
  text = text.replace(/\*+/g, " ");
  text = text.replace(/^\s*(?:[a-z]{2,3}|be|ru|en|fr|pl|hu|uk|eo|sl|zh|vi|no|da|it|de):[^\s|]+(?:\|[^\n]*)?$/gim, "");
  text = text.replace(/Категория:[^\s|]+/g, " ");
  text = text.replace(/'''|''/g, "");

  // Listas de desambiguación y encabezados de índice.
  text = text.replace(/^\s*\*\s+[^\n]*(?:— из сборника|из сборника)[^\n]*$/gim, "");
  text = text.replace(/^\s*\*\s*#{1,4}\s*[^\n]*$/gim, "");
  text = text.replace(/^\s*(?:Народные сказки на сюжет|Сказочный сюжет[^\n]*|№\s*\d+\s*\*[^\n]*)[^\n]*$/gim, "");
  text = text.replace(/^\s*(?:Полное собрание сочинений[^\n]*|Сочинения в [^\n]*|М\., «Наука»[^\n]*|Scan:[^\n]*|Read&Che[^\n]*)[^\n]*$/gim, "");

  // Marcado de verso y sangrías.
  text = text.replace(/^\s*:{2,}\s*/gm, "");
  text = text.replace(/^\s*\|+\s*/gm, "");
  text = text.replace(/\|+\s*$/gm, "");
  text = text.replace(/^\s*-{4,}\s*$/gm, "");

  text = text.replace(/[ \t]+\n/g, "\n");
  text = text.replace(/\n{3,}/g, "\n\n");
  return text.trim();
}

function splitSentences(text) {
  return text.match(/[^.!?…]+(?:[.!?…]+|$)/g)?.map((s) => s.trim()).filter(Boolean) ?? [text];
}

function toParagraphs(text, min = 6, max = 12) {
  let parts = text
    .split(/\n\s*\n/)
    .map((p) => p.replace(/\s*\n\s*/g, " ").replace(/\s+/g, " ").trim())
    .filter(Boolean);

  // Divide párrafos excesivamente largos en fragmentos de hasta ~520 chars.
  const expanded = [];
  for (const part of parts) {
    if (part.length <= 650) {
      expanded.push(part);
      continue;
    }
    let chunk = "";
    for (const sentence of splitSentences(part)) {
      if (chunk && (chunk + " " + sentence).length > 520) {
        expanded.push(chunk);
        chunk = "";
      }
      chunk += `${chunk ? " " : ""}${sentence}`;
    }
    if (chunk) expanded.push(chunk);
  }
  parts = expanded;

  if (parts.length < min) {
    const lines = parts.flatMap((part) => splitSentences(part));
    const perPart = Math.max(1, Math.ceil(lines.length / min));
    parts = [];
    for (let i = 0; i < lines.length; i += perPart) {
      parts.push(lines.slice(i, i + perPart).join(" "));
    }
  }
  if (parts.length > max) {
    const groupSize = Math.ceil(parts.length / max);
    const merged = [];
    for (let i = 0; i < parts.length; i += groupSize) {
      merged.push(parts.slice(i, i + groupSize).join(" "));
    }
    parts = merged;
  }
  return parts;
}

const files = (await readdir(DIR)).filter((file) => file.endsWith(".txt"));
for (const file of files) {
  const raw = await readFile(path.join(DIR, file), "utf8");
  const marker = raw.indexOf("\n\n");
  if (marker === -1) continue;
  const header = raw.slice(0, marker);
  const body = raw.slice(marker + 2);
  const paragraphs = toParagraphs(clean(body));
  const next = `${header}\n\n${paragraphs.join("\n\n")}\n`;
  if (next !== raw) await writeFile(path.join(DIR, file), next, "utf8");
}
console.log(`Fuentes limpias: ${files.length}`);