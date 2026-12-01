import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const evidencePath = path.join(root, "conjugation-evidence.md");
const dataPath = path.join(root, "src", "lib", "russian-data.ts");
const errors = [];

function readFile(file) {
  if (!fs.existsSync(file)) {
    errors.push(`Missing file: ${path.relative(root, file)}`);
    return "";
  }
  return fs.readFileSync(file, "utf8");
}

function normalize(infinitive) {
  return String(infinitive)
    .toLowerCase()
    .replace(/ё/g, "е")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/сь$/u, "ся")
    .trim();
}

function unescapeString(value) {
  return value.replace(/\\"/g, '"').replace(/\\\\/g, "\\");
}

function stringField(objectText, name) {
  const match = objectText.match(new RegExp(`\\b${name}:\\s*"((?:\\\\.|[^"\\\\])*)"`));
  return match ? unescapeString(match[1]) : null;
}

function numberField(objectText, name) {
  const match = objectText.match(new RegExp(`\\b${name}:\\s*(\\d+)`));
  return match ? Number(match[1]) : null;
}

function scanBalanced(text, openIndex, openChar, closeChar) {
  let depth = 0;
  let quote = null;
  let escaped = false;
  for (let i = openIndex; i < text.length; i += 1) {
    const ch = text[i];
    if (escaped) {
      escaped = false;
      continue;
    }
    if (quote) {
      if (ch === "\\") escaped = true;
      else if (ch === quote) quote = null;
      continue;
    }
    if (ch === '"' || ch === "'" || ch === "`") {
      quote = ch;
      continue;
    }
    if (ch === openChar) depth += 1;
    else if (ch === closeChar) {
      depth -= 1;
      if (depth === 0) return text.slice(openIndex, i + 1);
    }
  }
  return null;
}

function topLevelObjects(arrayText) {
  const objects = [];
  let depth = 0;
  let quote = null;
  let escaped = false;
  let start = -1;
  for (let i = 0; i < arrayText.length; i += 1) {
    const ch = arrayText[i];
    if (escaped) {
      escaped = false;
      continue;
    }
    if (quote) {
      if (ch === "\\") escaped = true;
      else if (ch === quote) quote = null;
      continue;
    }
    if (ch === '"' || ch === "'" || ch === "`") {
      quote = ch;
      continue;
    }
    if (ch === "{") {
      if (depth === 0) start = i;
      depth += 1;
    } else if (ch === "}") {
      depth -= 1;
      if (depth === 0 && start >= 0) {
        objects.push(arrayText.slice(start, i + 1));
        start = -1;
      }
    }
  }
  return objects;
}

const evidence = readFile(evidencePath);
const data = readFile(dataPath);

const sourceRows = [];
for (const line of evidence.split(/\r?\n/)) {
  if (!line.trim().startsWith("|")) continue;
  const cells = line
    .split("|")
    .slice(1, -1)
    .map((cell) => cell.trim());
  if (cells.length < 6) continue;
  const [sourcePath, book, lesson, isLesson, countsForInventory, reason] = cells;
  if (!/^\d+$/.test(book) || !/^\d+$/.test(lesson)) continue;
  sourceRows.push({
    sourcePath,
    book: Number(book),
    lesson: Number(lesson),
    isLesson: isLesson === "true",
    countsForInventory: countsForInventory === "true",
    reason,
  });
}

const jsonBlock = evidence.match(/```json\s*\n([\s\S]*?)\n```/);
let candidates = [];
if (!jsonBlock) {
  errors.push("conjugation-evidence.md has no ```json candidate block");
} else {
  try {
    candidates = JSON.parse(jsonBlock[1]);
    if (!Array.isArray(candidates)) errors.push("Candidate block is not an array");
  } catch (error) {
    errors.push(`Candidate block is not valid JSON: ${error.message}`);
  }
}

const includedLessons = new Set(
  sourceRows
    .filter((row) => row.isLesson && row.countsForInventory)
    .map((row) => `${row.book}:${row.lesson}`),
);
const accepted = candidates.filter((candidate) => candidate.status === "accepted");
const acceptedMap = new Map();

for (const candidate of accepted) {
  const key = normalize(candidate.infinitive);
  if (!key) {
    errors.push("Accepted candidate with empty infinitive");
    continue;
  }
  if (acceptedMap.has(key)) {
    errors.push(`Accepted evidence duplicated: ${candidate.infinitive}`);
  }
  acceptedMap.set(key, candidate);
  const lessonKey = `${candidate.book}:${candidate.lesson}`;
  if (!includedLessons.has(lessonKey)) {
    errors.push(`${candidate.infinitive}: lesson ${lessonKey} is not an included lesson`);
  }
  const sourceMatch = sourceRows.some(
    (row) =>
      row.sourcePath === candidate.sourcePath &&
      row.book === candidate.book &&
      row.lesson === candidate.lesson &&
      row.isLesson &&
      row.countsForInventory,
  );
  if (!sourceMatch) {
    errors.push(`${candidate.infinitive}: source ${candidate.sourcePath} is excluded or unmapped`);
  }
}

const verbsMarker = data.indexOf("verbs: [");
if (verbsMarker < 0) {
  errors.push("russian-data.ts has no `verbs: [` block");
} else {
  const arrayStart = data.indexOf("[", verbsMarker);
  const arrayText = scanBalanced(data, arrayStart, "[", "]");
  if (!arrayText) {
    errors.push("Unbalanced `verbs: [` block");
  } else {
    const appRows = [];
    for (const objectText of topLevelObjects(arrayText)) {
      const infinitive = stringField(objectText, "infinitive");
      const book = numberField(objectText, "book");
      const lesson = numberField(objectText, "lesson");
      if (!infinitive || !book || !lesson) {
        errors.push(`Verb entry missing infinitive/book/lesson: ${objectText.slice(0, 60)}`);
        continue;
      }
      appRows.push({ infinitive, book, lesson, key: normalize(infinitive) });
    }

    const appMap = new Map();
    for (const row of appRows) {
      if (appMap.has(row.key)) {
        errors.push(`App duplicates normalized infinitive: ${row.infinitive}`);
      }
      appMap.set(row.key, row);
      const lessonKey = `${row.book}:${row.lesson}`;
      if (!includedLessons.has(lessonKey)) {
        errors.push(`${row.infinitive}: app lesson ${lessonKey} is not included`);
      }
    }

    for (const [key, row] of appMap) {
      const expected = acceptedMap.get(key);
      if (!expected) {
        errors.push(`${row.infinitive}: app row has no accepted evidence row`);
        continue;
      }
      if (Number(expected.book) !== row.book || Number(expected.lesson) !== row.lesson) {
        errors.push(
          `${row.infinitive}: app ${row.book}/${row.lesson} differs from evidence ${expected.book}/${expected.lesson}`,
        );
      }
    }
    for (const [key, expected] of acceptedMap) {
      if (!appMap.has(key)) {
        errors.push(`${expected.infinitive}: accepted evidence has no app row`);
      }
    }

    console.log(`included lessons: ${includedLessons.size}`);
    console.log(`accepted evidence rows: ${acceptedMap.size}`);
    console.log(`app verb rows: ${appMap.size}`);
  }
}

if (errors.length) {
  console.error(`FAILED: ${errors.length} problem(s)`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log("OK: inventory check passed");
