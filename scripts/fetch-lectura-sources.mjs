// Descarga de fuentes públicas para la ampliación de Lectura.
// Fuentes: Wikisource (dominio público) y Wikipedia (CC BY-SA).
// Guarda texto limpio y completo en extract/lectura_web/<id>.txt.

import { access, mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const OUT_DIR = path.resolve("extract/lectura_web");
const UA = { "User-Agent": "LecturaApp/1.0 (educational corpus build)" };

const SOURCES = [
  // A1 · cuentos populares y relatos breves
  ["a1-kolobok", "A1", "cuento popular", "Колобок", "Народные русские сказки (Афанасьев)", "wikisource", ["Народные русские сказки (Афанасьев)/Колобок", "Колобок (Сказки Терского берега Белого моря. № 115)", "Колобок (сказка)"], "Dominio público"],
  ["a1-teremok", "A1", "cuento popular", "Теремок", "Воронежские народные сказки", "wikisource", ["Теремок/Воронежские народные сказки и предания", "Терем-теремок", "Теремок"], "Dominio público"],
  ["a1-repka", "A1", "cuento popular", "Репка", "Народная русская сказка", "wikisource", ["Репка", "Репка (Гатцук)", "Народные русские сказки (Афанасьев)/Репка"], "Dominio público"],
  ["a1-kurochka", "A1", "cuento popular", "Курочка Ряба", "Народные русские сказки (Афанасьев)", "wikisource", ["Народные русские сказки (Афанасьев)/Курочка", "Курочка Ряба"], "Dominio público"],
  ["a1-gusi", "A1", "cuento popular", "Гуси-лебеди", "Народные русские сказки (Афанасьев)", "wikisource", ["Народные русские сказки (Афанасьев)/Гуси-лебеди", "Гуси-лебеди (Неверов)", "Гуси-лебеди"], "Dominio público"],
  ["a1-bychok", "A1", "cuento popular", "Бычок смоляной бочок", "И. П. Перхина", "wikisource", ["Бычок смоляной бочок (Перхина И. П.)"], "Dominio público"],
  ["a1-kot-petuh", "A1", "cuento popular", "Кот, петух и лиса", "Народные русские сказки (Афанасьев)", "wikisource", ["Народные русские сказки (Афанасьев)/Кот, петух и лиса", "Кот, петух и лиса"], "Dominio público"],
  ["a1-lisa-zayats", "A1", "cuento popular", "Лиса, заяц и петух", "Народные русские сказки (Афанасьев)", "wikisource", ["Народные русские сказки (Афанасьев)/Лиса, заяц и петух"], "Dominio público"],
  ["a1-lev-sobachka", "A1", "relato breve", "Лев и собачка", "Л. Н. Толстой", "wikisource", ["Лев и собачка (Толстой)"], "Dominio público"],
  ["a1-prozhorlivyy-bashmak", "A1", "relato breve", "Прожорливый башмак", "Л. Н. Толстой", "wikisource", ["Прожорливый башмак (Толстой)"], "Dominio público"],
  ["a1-sluchay-basseynoy", "A1", "anécdota", "Случай на Бассейной улице", "Л. Н. Толстой", "wikisource", ["Случай на Бассейной улице (Толстой)"], "Dominio público"],
  ["a1-vorona-lisitsa", "A1", "fábula", "Ворона и Лисица", "И. А. Крылов", "wikisource", ["Ворона и Лисица (Крылов)", "Ворона и Лисица"], "Dominio público"],
  ["a1-strekoza", "A1", "fábula", "Стрекоза и Муравей", "И. А. Крылов", "wikisource", ["Стрекоза и Муравей (Крылов)", "Стрекоза и Муравей"], "Dominio público"],

  // A2 · fábulas, poemas breves y relatos infantiles
  ["a2-kvartet", "A2", "fábula", "Квартет", "И. А. Крылов", "wikisource", ["Квартет (Крылов)"], "Dominio público"],
  ["a2-parus", "A2", "poesía", "Парус", "М. Ю. Лермонтов", "wikisource", ["Парус (Лермонтов)", "Парус"], "Dominio público"],
  ["a2-ya-vas-lyubil", "A2", "poesía", "Я вас любил…", "А. С. Пушкин", "wikisource", ["Я вас любил: любовь ещё, быть может (Пушкин)", "Я вас любил… (Пушкин)", "Я вас любил"], "Dominio público"],
  ["a2-zimniy-vecher", "A2", "poesía", "Зимний вечер", "А. С. Пушкин", "wikisource", ["Зимний вечер (Пушкин)", "Зимний вечер"], "Dominio público"],
  ["a2-ya-ochi-znal", "A2", "poesía", "Я очи знал", "Ф. И. Тютчев", "wikisource", ["Я очи знал, — о, эти очи! (Тютчев)/ПСС 2002 (СО)", "Я очи знал, — о, эти очи! (Тютчев)/ПСС 1913 (ДО)", "Я очи знал, — о, эти очи! (Тютчев)"], "Dominio público"],
  ["a2-vesennie-vody", "A2", "poesía", "Весенние воды", "Ф. И. Тютчев", "wikisource", ["Весенние воды (Тютчев)/ПСС 2002 (СО)", "Весенние воды (Тютчев)/ПСС 1987 (СО)", "Весенние воды (Тютчев)"], "Dominio público"],
  ["a2-lebed-rak-shchuka", "A2", "fábula", "Демьянова уха", "И. А. Крылов", "wikisource", ["Демьянова уха (Крылов)"], "Dominio público"],
  ["a2-osel-solovey", "A2", "fábula", "Осёл и Соловей", "И. А. Крылов", "wikisource", ["Осёл и Соловей (Крылов)", "Осел и Соловей (Крылов)"], "Dominio público"],
  ["a2-chizh-golub", "A2", "fábula", "Чиж и Голубь", "И. А. Крылов", "wikisource", ["Чиж и Голубь (Крылов)", "Чиж и голубь (Крылов)"], "Dominio público"],
  ["a2-rybak-rybka", "A2", "cuento en verso", "Сказка о рыбаке и рыбке", "А. С. Пушкин", "wikisource", ["Сказка о рыбаке и рыбке (Пушкин)", "Сказка о рыбаке и рыбке"], "Dominio público"],
  ["a2-pismo-maykova", "A2", "epístola", "Письмо к сыновьям", "А. Н. Майков", "wikisource", ["Письмо А. Н. Майкова к сыновьям с воспоминаниями о И. А. Гончарове (Майков)"], "Dominio público"],

  // B1 · relatos de Chejov, cuento en verso y divulgación CC
  ["b1-hameleon", "B1", "relato", "Хамелеон", "А. П. Чехов", "wikisource", ["Хамелеон (Чехов)/Версия 2", "Хамелеон (Чехов)/Вариант журнала «Осколки»"], "Dominio público"],
  ["b1-tolstyi-tonkiy", "B1", "relato", "Толстый и тонкий", "А. П. Чехов", "wikisource", ["Толстый и тонкий (Чехов)/ПСС 1975", "Толстый и тонкий (Чехов)/ПСС 1903 (ВТ)"], "Dominio público"],
  ["b1-smert-chinovnika", "B1", "relato", "Смерть чиновника", "А. П. Чехов", "wikisource", ["Смерть чиновника (Чехов)", "Смерть чиновника"], "Dominio público"],
  ["b1-zloumyshlennik", "B1", "relato", "Злоумышленник", "А. П. Чехов", "wikisource", ["Злоумышленник (Чехов)", "Злоумышленник"], "Dominio público"],
  ["b1-unter-prishibeev", "B1", "relato", "Унтер Пришибеев", "А. П. Чехов", "wikisource", ["Унтер Пришибеев (Чехов)", "Унтер Пришибеев"], "Dominio público"],
  ["b1-vanka", "B1", "relato", "Ванька", "А. П. Чехов", "wikisource", ["Ванька (Чехов, 1886)", "Ванька (Чехов, 1884)"], "Dominio público"],
  ["b1-saltan", "B1", "cuento en verso", "Сказка о царе Салтане", "А. С. Пушкин", "wikisource", ["Сказка о царе Салтане (Пушкин)", "Сказка о царе Салтане"], "Dominio público"],
  ["b1-khirurgiya", "B1", "relato", "Хирургия", "А. П. Чехов", "wikisource", ["Хирургия (Чехов)", "Хирургия"], "Dominio público"],
  ["b1-bakteriya", "B1", "artículo científico", "Бактерии", "Википедия", "wikipedia", ["Бактерии", "Бактерия"], "CC BY-SA 4.0"],
  ["b1-virus", "B1", "artículo científico", "Вирусы", "Википедия", "wikipedia", ["Вирусы", "Вирус"], "CC BY-SA 4.0"],
  ["b1-solntse", "B1", "artículo científico", "Солнце", "Википедия", "wikipedia", ["Солнце"], "CC BY-SA 4.0"],

  // B2 · relatos y novelas cortas clásicas, divulgación CC
  ["b2-dama-sobachkoy", "B2", "relato", "Дама с собачкой", "А. П. Чехов", "wikisource", ["Дама с собачкой (Чехов)"], "Dominio público"],
  ["b2-pikovaya-dama", "B2", "novela corta", "Пиковая дама", "А. С. Пушкин", "wikisource", ["Пиковая дама (Пушкин)", "Пиковая дама"], "Dominio público"],
  ["b2-nos", "B2", "relato", "Нос", "Н. В. Гоголь", "wikisource", ["Нос (Гоголь)/Глава I|Нос (Гоголь)/Глава II|Нос (Гоголь)/Глава III"], "Dominio público"],
  ["b2-shinel", "B2", "relato", "Шинель", "Н. В. Гоголь", "wikisource", ["Шинель (Гоголь)/СС 1967 (СО)", "Шинель (Гоголь)/ПСС 1938 (СО)"], "Dominio público"],
  ["b2-malchik-yolka", "B2", "relato", "Мальчик у Христа на ёлке", "Ф. М. Достоевский", "wikisource", ["Мальчик у Христа на ёлке (Достоевский)"], "Dominio público"],
  ["b2-futlyar", "B2", "relato", "Человек в футляре", "А. П. Чехов", "wikisource", ["Человек в футляре (Чехов)", "Человек в футляре"], "Dominio público"],
  ["b2-ionych", "B2", "relato", "Ионыч", "А. П. Чехов", "wikisource", ["Ионыч (Чехов)", "Ионыч"], "Dominio público"],
  ["b2-kryzhovnik", "B2", "relato", "Крыжовник", "А. П. Чехов", "wikisource", ["Крыжовник (Чехов)", "Крыжовник"], "Dominio público"],
  ["b2-belye-nochi", "B2", "novela corta", "Белые ночи", "Ф. М. Достоевский", "wikisource", ["Белые ночи (Достоевский)", "Белые ночи"], "Dominio público"],
  ["b2-taman", "B2", "relato", "Тамань", "М. Ю. Лермонтов", "wikisource", ["Герой нашего времени (Лермонтов)/СО/Тамань", "Тамань (Лермонтов)", "Герой нашего времени/Тамань", "Тамань"], "Dominio público"],
  ["b2-mtsyri", "B2", "poema", "Мцыри", "М. Ю. Лермонтов", "wikisource", ["Мцыри (Лермонтов)", "Мцыри"], "Dominio público"],
  ["b2-fotosintez", "B2", "artículo científico", "Фотосинтез", "Википедия", "wikipedia", ["Фотосинтез"], "CC BY-SA 4.0"],
  ["b2-kvantovaya-teleportatsiya", "B2", "artículo científico", "Квантовая телепортация", "Википедия", "wikipedia", ["Квантовая телепортация"], "CC BY-SA 4.0"],
  ["b2-genetika", "B2", "artículo científico", "Генетика", "Википедия", "wikipedia", ["Генетика"], "CC BY-SA 4.0"],
];

const HOST = {
  wikisource: "https://ru.wikisource.org/wiki/",
  wikipedia: "https://ru.wikipedia.org/wiki/",
};

function rawUrl(site, title) {
  return `${HOST[site]}${encodeURIComponent(title.replace(/ /g, "_"))}?action=raw`;
}

function clean(raw) {
  let text = raw;
  // Encabezado {{Отексте …}} de Wikisource.
  text = text.replace(/^\{\{Отексте[\s\S]*?\n\}\}\s*/i, "");
  // Plantillas de verso: conservan el poema íntegro.
  text = text.replace(/\{\{(?:v|f1|poem|poemx|Стихотворение|Стихи)\|[^{}]*\}\}/gi, (block) => {
    const body = block.slice(2, -2).replace(/^[^{|]*\|*/, "").replace(/\|$/, "");
    const parts = body.split("|").map((part) => part.trim()).filter(Boolean);
    return parts.sort((a, b) => b.length - a.length)[0] ?? "";
  });
  // Plantillas y etiquetas de nombre de usuario.
  text = text.replace(/\{\{[^{}]*\}\}/g, "");
  text = text.replace(/<ref[^>]*>[\s\S]*?<\/ref>/gi, "");
  text = text.replace(/<[^>]+>/g, "");
  // Enlaces wiki: conserva solo el texto visible.
  text = text.replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g, "$2");
  text = text.replace(/\[\[([^\]]+)\]\]/g, "$1");
  text = text.replace(/\[https?:\/\/\S+\s+([^\]]+)\]/g, "$1");
  text = text.replace(/'''|''/g, "");
  text = text.replace(/^\s*----+\s*$/gm, "");
  text = text.replace(/^\s*<!--[\s\S]*?-->\s*$/gm, "");
  text = text.split("\n").map((line) => line.trimEnd()).join("\n");
  text = text.replace(/\n{3,}/g, "\n\n").trim();
  return text;
}

function toParagraphs(text) {
  return text
    .split(/\n\s*\n/)
    .map((p) => p.replace(/\s*\n\s*/g, " ").replace(/\s+/g, " ").trim())
    .filter((p) => p.length > 0);
}

// Redistribuye el mismo texto en 6-12 párrafos sin añadir ni quitar palabras.
function ensureParagraphs(text, min = 6, max = 12) {
  let parts = toParagraphs(text);
  if (parts.length < min) {
    const expanded = [];
    for (const part of parts) {
      if (part.length > 420 / 2 && /[.!?…]/.test(part)) {
        const sentences = part.match(/[^.!?…]+[.!?…]+/g) ?? [part];
        let chunk = "";
        for (const sentence of sentences) {
          if (chunk && (chunk + " " + sentence).length > 260) {
            expanded.push(chunk.trim());
            chunk = "";
          }
          chunk += `${chunk ? " " : ""}${sentence.trim()}`;
        }
        if (chunk) expanded.push(chunk.trim());
      } else {
        expanded.push(part);
      }
    }
    parts = expanded;
  }
  if (parts.length < min) {
    const lines = parts.flatMap((part) => part.split(/\n+/)).filter(Boolean);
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

async function fetchRaw(site, title) {
  const url = rawUrl(site, title);
  let response = await fetch(url, { headers: UA });
  for (let retry = 0; retry < 3 && response.status === 429; retry += 1) {
    await new Promise((resolve) => setTimeout(resolve, 2500 * (retry + 1)));
    response = await fetch(url, { headers: UA });
  }
  if (!response.ok) return null;
  const raw = await response.text();
  if (/^#REDIRECT/i.test(raw.trim())) return null;
  return { url: url.replace("?action=raw", ""), text: clean(raw) };
}

async function fetchFirst(site, candidates) {
  for (const candidate of candidates) {
    try {
      const parts = candidate.split("|");
      const fetched = [];
      for (const part of parts) {
        const result = await fetchRaw(site, part);
        if (!result) {
          fetched.length = 0;
          break;
        }
        fetched.push(result);
      }
      if (!fetched.length) continue;
      const rawText = fetched.map((item) => item.text).join("\n\n");
      const paragraphs = ensureParagraphs(rawText);
      if (paragraphs.length < 6) continue;
      if (rawText.length < 350) continue;
      return {
        title: parts.length > 1 ? parts.join(" + ") : parts[0],
        url: fetched[0].url,
        text: paragraphs.join("\n\n"),
        paragraphs,
      };
    } catch {
      // Prueba el siguiente candidato.
    }
  }
  return null;
}

await mkdir(OUT_DIR, { recursive: true });
const report = [];

const ONLY = process.env.ONLY ? new Set(process.env.ONLY.split(",")) : null;

for (const [id, level, genre, label, author, site, candidates, license] of SOURCES) {
  if (ONLY && !ONLY.has(id)) continue;
  const target = path.join(OUT_DIR, `${id}.txt`);
  if (!process.env.FORCE) {
    try {
      await access(target);
      report.push({ id, level, ok: true, cached: true });
      continue;
    } catch {
      // No hay caché: hay que descargarlo.
    }
  }
  const found = await fetchFirst(site, candidates);
  if (!found) {
    report.push({ id, level, ok: false, tried: candidates });
    continue;
  }
  const header = [
    `# ${label}`,
    `- id: ${id}`,
    `- level: ${level}`,
    `- genre: ${genre}`,
    `- author: ${author}`,
    `- source: ${found.url}`,
    `- license: ${license}`,
    "- note: texto original íntegro; solo se ha limpiado el marcado wiki y se ha redistribuido en párrafos.",
    "",
  ].join("\n");
  await writeFile(target, `${header}\n${found.text}\n`, "utf8");
  report.push({
    id,
    level,
    ok: true,
    title: found.title,
    chars: found.text.length,
    paragraphs: found.paragraphs.length,
  });
  await new Promise((resolve) => setTimeout(resolve, 900));
}

await writeFile(path.join(OUT_DIR, "_report.json"), JSON.stringify(report, null, 2), "utf8");
const failed = report.filter((item) => !item.ok);
console.log(`Fuentes descargadas: ${report.length - failed.length}/${report.length}`);
for (const item of report) {
  console.log(
    item.ok
      ? `${item.id.padEnd(30)} ${String(item.chars).padStart(6)} chars · ${String(item.paragraphs).padStart(3)} párrafos · ${item.title}`
      : `${item.id.padEnd(30)} FALLÓ · ${item.tried.join(" / ")}`
  );
}
