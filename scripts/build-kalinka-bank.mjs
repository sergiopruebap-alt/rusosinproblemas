// Build the traceable Red Kalinka bank from independent evidence.
//
// Inputs:  extract/kalinka/manifest.jsonl (independent PDF inventory)
//          src/data/kalinka/rules.json (one rule per exercise)
//          extract/kalinka/content/<book>/<chapter>/ex<NN>.json (authored items)
//          extract/kalinka/conflicts.csv (unresolved key conflicts)
// Outputs: src/data/kalinka/<book>/<chapter>.json
//          src/data/kalinka/index.json
//
// It never reads src/lib/redkalinka-data.ts or any previous bank. If anything
// is missing or invalid it exits non-zero and writes nothing.

import fs from "node:fs";
import path from "node:path";
import { z } from "zod";

const ROOT = process.cwd();
const MANIFEST = path.join(ROOT, "extract/kalinka/manifest.jsonl");
const RULES = path.join(ROOT, "src/data/kalinka/rules.json");
const CONTENT = path.join(ROOT, "extract/kalinka/content");
const CONFLICTS = path.join(ROOT, "extract/kalinka/conflicts.csv");
const OUT = path.join(ROOT, "src/data/kalinka");

const BOOKS = ["A1-A2", "B1-B2"];
const CHAPTERS = [
  "nominative",
  "genitive",
  "dative",
  "accusative",
  "instrumental",
  "prepositional",
  "revision",
];
const CASES = [
  "nominative",
  "genitive",
  "dative",
  "accusative",
  "instrumental",
  "prepositional",
];
const TASKS = ["choice", "fill", "sort", "correct_error", "order", "open"];
const VERIFY = ["unverified", "verified", "conflict"];
const ERROR_TAGS = ["case", "number", "gender", "aspect", "preposition"];

const optionSchema = z.object({
  value: z.string().min(1),
  correct: z.boolean(),
  origin: z.enum(["pdf", "curated"]),
  sourceOption: z.string().min(1).optional(),
  errorTag: z.enum(ERROR_TAGS).optional(),
  verifiedBy: z.string().min(1).optional(),
});

const contentItemSchema = z.object({
  sourceKey: z.string().min(1),
  promptRu: z.string().min(1),
  promptEs: z.string().optional(),
  promptEn: z.string().optional(),
  blankIndex: z.number().int().nonnegative().optional(),
  tokens: z.array(z.string().min(1)).optional(),
  columns: z.array(z.string().min(1)).min(2).optional(),
  columnByToken: z.array(z.number().int().nonnegative()).optional(),
  errorTokenIndex: z.number().int().nonnegative().optional(),
  options: z.array(optionSchema).optional(),
  keyAnswer: z.string().min(1),
  acceptedAnswers: z.array(z.string().min(1)).min(1),
  modelAnswer: z.string().optional(),
  taskType: z.enum(TASKS),
  caseIds: z.array(z.enum(CASES)).min(1),
  noteEs: z.string().min(1).nullable().optional(),
  noteEn: z.string().min(1).nullable().optional(),
  verification: z.enum(VERIFY).optional(),
});

const contentFileSchema = z.object({
  ruleRef: z.string().min(1),
  items: z.array(contentItemSchema),
});

function readJsonl(file) {
  if (!fs.existsSync(file)) return [];
  return fs
    .readFileSync(file, "utf8")
    .split(/\r?\n/)
    .filter((line) => line.trim())
    .map((line) => JSON.parse(line));
}

function walk(dir) {
  if (!fs.existsSync(dir)) return [];
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full));
    else out.push(full);
  }
  return out;
}

function fail(message, code = "BUILD") {
  console.error(`[${code}] ${message}`);
  process.exit(1);
}

function normalise(value) {
  return value
    .normalize("NFC")
    .replace(/[\u0301\u00b4]/g, "")
    .replace(/ё/g, "е")
    .replace(/Ё/g, "Е")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .replace(/[.,!?;:]+$/, "")
    .trim();
}

function main() {
  const manifest = readJsonl(MANIFEST);
  if (manifest.length === 0) fail(`Manifest is empty: ${MANIFEST}`, "MISSING_MANIFEST");

  if (!fs.existsSync(RULES)) fail(`Missing rules: ${RULES}`, "MISSING_RULES");
  const rules = JSON.parse(fs.readFileSync(RULES, "utf8"));
  const ruleByRef = new Map();
  for (const rule of rules) {
    if (ruleByRef.has(rule.ruleRef)) {
      fail(`Duplicate ruleRef: ${rule.ruleRef}`, "DUPLICATE_RULE");
    }
    ruleByRef.set(rule.ruleRef, rule);
  }

  const failures = [];
  const contentByKey = new Map();
  const contentFiles = walk(CONTENT).filter((file) => file.endsWith(".json"));

  for (const file of contentFiles) {
    let parsed;
    try {
      parsed = JSON.parse(fs.readFileSync(file, "utf8"));
    } catch (error) {
      failures.push({ code: "INVALID_JSON", message: `${file}: ${error.message}` });
      continue;
    }
    const result = contentFileSchema.safeParse(parsed);
    if (!result.success) {
      failures.push({
        code: "INVALID_CONTENT",
        message: `${file}: ${result.error.issues
          .map((issue) => `${issue.path.join(".")} ${issue.message}`)
          .join("; ")}`,
      });
      continue;
    }
    const { ruleRef, items } = result.data;
    if (!ruleByRef.has(ruleRef)) {
      failures.push({ code: "UNKNOWN_RULE", message: `${file}: ${ruleRef}` });
      continue;
    }
    for (const item of items) {
      if (contentByKey.has(item.sourceKey)) {
        failures.push({
          code: "DUPLICATE_CONTENT_KEY",
          sourceKey: item.sourceKey,
          message: "Authored twice",
        });
        continue;
      }
      contentByKey.set(item.sourceKey, { ...item, ruleRef });
    }
  }

  const manifestByKey = new Map();
  for (const row of manifest) {
    if (manifestByKey.has(row.sourceKey)) {
      failures.push({
        code: "DUPLICATE_KEY",
        sourceKey: row.sourceKey,
        message: "Duplicate sourceKey in manifest",
      });
      continue;
    }
    manifestByKey.set(row.sourceKey, row);
  }

  const built = [];
  for (const row of manifest) {
    const content = contentByKey.get(row.sourceKey);
    if (!content) {
      failures.push({
        code: "MISSING_CONTENT",
        sourceKey: row.sourceKey,
        message: `No authored item for ${row.chapter} ex${row.exercise} i${row.itemNumber}`,
      });
      continue;
    }

    const noteEs = content.noteEs ?? undefined;
    const noteEn = content.noteEn ?? undefined;
    if (Boolean(noteEs) !== Boolean(noteEn)) {
      failures.push({
        code: "INCOMPLETE_NOTE",
        sourceKey: row.sourceKey,
        message: "noteEs and noteEn must appear together",
      });
    }

    const accepted = content.acceptedAnswers.map(normalise);
    if (!accepted.includes(normalise(content.keyAnswer))) {
      failures.push({
        code: "ANSWER_NOT_ACCEPTED",
        sourceKey: row.sourceKey,
        message: `keyAnswer ${JSON.stringify(content.keyAnswer)} is not in acceptedAnswers`,
      });
    }

    const options = content.options ?? [];
    if (content.taskType === "choice") {
      const correct = options.filter((option) => option.correct);
      if (correct.length === 0) {
        failures.push({
          code: "NO_CORRECT_OPTION",
          sourceKey: row.sourceKey,
          message: "choice item has no correct option",
        });
      }
      if (correct.length > 1) {
        failures.push({
          code: "MULTIPLE_CORRECT_OPTIONS",
          sourceKey: row.sourceKey,
          message: `choice item has ${correct.length} correct options`,
        });
      }
      const values = options.map((option) => normalise(option.value));
      if (new Set(values).size !== values.length) {
        failures.push({
          code: "DUPLICATE_OPTIONS",
          sourceKey: row.sourceKey,
          message: "choice item has duplicate options after normalisation",
        });
      }
    }

    for (const option of options) {
      if (option.sourceOption && option.origin !== "curated") {
        failures.push({
          code: "INVALID_SOURCE_OPTION",
          sourceKey: row.sourceKey,
          message: "sourceOption is only valid for curated options",
        });
      }
    }

    if (!CASES.includes(row.caseIds?.[0]) && row.chapter !== "revision") {
      failures.push({
        code: "INVALID_TASK_TYPE",
        sourceKey: row.sourceKey,
        message: `Unknown chapter ${row.chapter}`,
      });
    }

    built.push({
      sourceKey: row.sourceKey,
      book: row.book,
      chapter: row.chapter,
      page: row.page,
      exercise: row.exercise,
      itemNumber: row.itemNumber,
      caseIds: content.caseIds,
      taskType: content.taskType,
      promptRu: content.promptRu,
      promptEs: content.promptEs,
      promptEn: content.promptEn,
      blankIndex: content.blankIndex,
      tokens: content.tokens,
      columns: content.columns,
      columnByToken: content.columnByToken,
      errorTokenIndex: content.errorTokenIndex,
      options: content.options,
      keyAnswer: content.keyAnswer,
      acceptedAnswers: content.acceptedAnswers,
      modelAnswer: content.modelAnswer,
      ruleRef: content.ruleRef,
      noteEs,
      noteEn,
      verification: content.verification ?? "unverified",
      sourceHash: row.rawHash,
    });
  }

  for (const key of contentByKey.keys()) {
    if (!manifestByKey.has(key)) {
      failures.push({
        code: "ORPHAN_ITEM",
        sourceKey: key,
        message: "Authored item is not in the manifest",
      });
    }
  }

  if (fs.existsSync(CONFLICTS)) {
    const lines = fs
      .readFileSync(CONFLICTS, "utf8")
      .split(/\r?\n/)
      .filter((line) => line.trim());
    const header = lines.shift()?.split(",") ?? [];
    const resolution = header.indexOf("resolution");
    for (const line of lines) {
      const cells = line.split(",");
      if (resolution === -1 || !cells[resolution]?.trim()) {
        failures.push({
          code: "OPEN_CONFLICT",
          message: `Unresolved conflict: ${line}`,
        });
      }
    }
  }

  if (failures.length > 0) {
    console.error(JSON.stringify({ status: "red", failures: failures.slice(0, 50) }, null, 2));
    console.error(`Build aborted: ${failures.length} failure(s). Nothing was written.`);
    process.exit(1);
  }

  const byCase = new Map();
  for (const item of built) {
    const key = `${item.book}/${item.chapter}`;
    if (!byCase.has(key)) byCase.set(key, new Map());
    const ruleMap = byCase.get(key);
    if (!ruleMap.has(item.ruleRef)) {
      ruleMap.set(item.ruleRef, { rule: ruleByRef.get(item.ruleRef), items: [] });
    }
    ruleMap.get(item.ruleRef).items.push(item);
  }

  const entries = [];
  for (const [key, ruleMap] of byCase) {
    const [book, chapter] = key.split("/");
    const exercises = [...ruleMap.values()].sort(
      (a, b) => a.rule.exercise - b.rule.exercise
    );
    const target = path.join(OUT, book, `${chapter}.json`);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(
      target,
      `${JSON.stringify({ book, chapter, exercises }, null, 2)}\n`,
      "utf8"
    );
    entries.push({
      book,
      chapter,
      path: `${book}/${chapter}.json`,
      ruleRefs: exercises.map((exercise) => exercise.rule.ruleRef),
      itemCount: exercises.reduce((sum, exercise) => sum + exercise.items.length, 0),
    });
  }

  entries.sort(
    (a, b) =>
      BOOKS.indexOf(a.book) - BOOKS.indexOf(b.book) ||
      CHAPTERS.indexOf(a.chapter) - CHAPTERS.indexOf(b.chapter)
  );
  fs.writeFileSync(
    path.join(OUT, "index.json"),
    `${JSON.stringify(
      {
        generatedAt: new Date().toISOString(),
        bankVersion: "v1",
        entries,
      },
      null,
      2
    )}\n`,
    "utf8"
  );

  console.log(
    JSON.stringify(
      {
        status: "green",
        items: built.length,
        rules: rules.length,
        files: entries.length,
      },
      null,
      2
    )
  );
}

main();
