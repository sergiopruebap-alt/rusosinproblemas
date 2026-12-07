// Fail-closed audit for the traceable Red Kalinka bank.
//
// Five controls, in order:
//   1. manifest -> bank: every expected sourceKey exists.
//   2. bank -> manifest: no orphan sourceKey.
//   3. uniqueness of sourceKey, options and rules.
//   4. each rule expectedItems against the real item count.
//   5. model invariants plus open conflicts.
//
// Also verifies that the recorded source hashes still match the files on disk.
// Writes extract/kalinka/audit-report.json only with --write.
// Exits 1 whenever status is red.

import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const EXTRACT = process.env.KALINKA_EXTRACT_DIR
  ? path.resolve(ROOT, process.env.KALINKA_EXTRACT_DIR)
  : path.join(ROOT, "extract/kalinka");
const BANK = process.env.KALINKA_BANK_DIR
  ? path.resolve(ROOT, process.env.KALINKA_BANK_DIR)
  : path.join(ROOT, "src/data/kalinka");
const REPORT = process.env.KALINKA_REPORT
  ? path.resolve(ROOT, process.env.KALINKA_REPORT)
  : path.join(EXTRACT, "audit-report.json");
const MANIFEST = path.join(EXTRACT, "manifest.jsonl");
const RULES = path.join(BANK, "rules.json");
const HASHES = path.join(EXTRACT, "source-hashes.json");
const CONFLICTS = path.join(EXTRACT, "conflicts.csv");
const WRITE = process.argv.includes("--write");
const SKIP_HASHES = process.env.KALINKA_SKIP_HASHES === "1";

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
const TASKS = ["choice", "fill", "sort", "correct_error", "order", "open"];
// Watermark / legal footer printed on every page of the source PDF.
const WATERMARK_RE = /click here for more info|we are red kalinka|all rights reserved|redkalinka\.com|no part of this publication/i;

const failures = [];

function fail(code, message, extra = {}) {
  failures.push({ code, message, ...extra });
}

function readJsonl(file) {
  if (!fs.existsSync(file)) return [];
  return fs
    .readFileSync(file, "utf8")
    .split(/\r?\n/)
    .filter((line) => line.trim())
    .map((line) => JSON.parse(line));
}

function sha256(file) {
  return crypto.createHash("sha256").update(fs.readFileSync(file)).digest("hex");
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

// ---------------------------------------------------------------- sources
if (!fs.existsSync(MANIFEST)) {
  fail("MISSING_ITEM", `Manifest not found: ${MANIFEST}`);
}
const manifest = readJsonl(MANIFEST);
if (manifest.length === 0) {
  fail("MISSING_ITEM", "Manifest is empty");
}

let rules = [];
if (!fs.existsSync(RULES)) {
  fail("RULE_COUNT_MISMATCH", `Rules file not found: ${RULES}`);
} else {
  rules = JSON.parse(fs.readFileSync(RULES, "utf8"));
}

// ---------------------------------------------------------------- hashes
const recordedHashes = {};
if (!SKIP_HASHES) {
  if (!fs.existsSync(HASHES)) {
    fail("STALE_HASH", `Source hashes not found: ${HASHES}`);
  } else {
    const recorded = JSON.parse(fs.readFileSync(HASHES, "utf8"));
    for (const [relative, expected] of Object.entries(recorded.files ?? {})) {
      const absolute = path.join(ROOT, relative);
      if (!fs.existsSync(absolute)) {
        fail("STALE_HASH", `Hashed source is missing: ${relative}`);
        continue;
      }
      const actual = sha256(absolute);
      recordedHashes[relative] = actual;
      if (actual !== expected) {
        fail("STALE_HASH", `Hash changed, regenerate the manifest: ${relative}`, {
          sourceKey: relative,
        });
      }
    }
    if (Object.keys(recorded.files ?? {}).length === 0) {
      fail("STALE_HASH", "source-hashes.json has no file hashes");
    }
  }
}

// ---------------------------------------------------------------- bank
const bankItems = [];
const bankKeys = new Map();
const caseFiles = walk(BANK).filter((file) => {
  const parts = path.relative(BANK, file).split(path.sep);
  return (
    parts.length === 2 &&
    BOOKS.includes(parts[0]) &&
    CHAPTERS.includes(parts[1].replace(/\.json$/, "")) &&
    file.endsWith(".json")
  );
});

for (const file of caseFiles) {
  let parsed;
  try {
    parsed = JSON.parse(fs.readFileSync(file, "utf8"));
  } catch (error) {
    fail("INVALID_TASK_TYPE", `${file}: invalid JSON (${error.message})`);
    continue;
  }
  for (const exercise of parsed.exercises ?? []) {
    for (const item of exercise.items ?? []) {
      if (bankKeys.has(item.sourceKey)) {
        fail("DUPLICATE_KEY", `Duplicate sourceKey in bank: ${item.sourceKey}`, {
          sourceKey: item.sourceKey,
        });
        continue;
      }
      bankKeys.set(item.sourceKey, item);
      bankItems.push(item);
    }
  }
}

// ------------------------------------------------- 1. manifest -> bank
const manifestKeys = new Map();
for (const row of manifest) {
  if (manifestKeys.has(row.sourceKey)) {
    fail("DUPLICATE_KEY", `Duplicate sourceKey in manifest: ${row.sourceKey}`, {
      sourceKey: row.sourceKey,
    });
    continue;
  }
  manifestKeys.set(row.sourceKey, row);
  if (!bankKeys.has(row.sourceKey)) {
    fail(
      "MISSING_ITEM",
      `Expected item is missing from the bank: ${row.sourceKey}`,
      { sourceKey: row.sourceKey }
    );
  }
}

// ------------------------------------------------- 2. bank -> manifest
for (const item of bankItems) {
  if (!manifestKeys.has(item.sourceKey)) {
    fail("ORPHAN_ITEM", `Bank item is not in the manifest: ${item.sourceKey}`, {
      sourceKey: item.sourceKey,
    });
  }
}

// ------------------------------------------------- 3. uniqueness of rules
const ruleByRef = new Map();
for (const rule of rules) {
  if (ruleByRef.has(rule.ruleRef)) {
    fail("DUPLICATE_KEY", `Duplicate ruleRef: ${rule.ruleRef}`, {
      ruleRef: rule.ruleRef,
    });
    continue;
  }
  ruleByRef.set(rule.ruleRef, rule);
}

// ------------------------------------------------- 3b. no bare gender/number abbreviations
// El «¿Por qué?» que se ve al responder debe decir «masculino/femenino/neutro/plural»,
// no «m/f/n/pl»: un principiante no puede interpretar las siglas. El «'s» posesivo
// inglés y las transcripciones IPA [ ... ] no cuentan.
const ABBR_RE = /(?:^|[^\p{L}\p{N}'])(?:pl|sg|[mfn])(?![\p{L}\p{N}])/u;
const stripIPA = (value) => value.replace(/\[[^\]\n]*\]/g, " ");
for (const rule of rules) {
  for (const key of ["focusEs", "focusEn"]) {
    const value = rule[key];
    if (typeof value === "string" && ABBR_RE.test(stripIPA(value))) {
      fail("ABBREVIATION", `Rule ${rule.ruleRef} ${key} uses bare gender/number abbreviations`, {
        ruleRef: rule.ruleRef,
        field: key,
      });
    }
  }
}

// ------------------------------------------------- 4. rule counts
const manifestByRule = new Map();
for (const row of manifest) {
  const ruleRef = `${row.book}|${row.chapter}|ex${row.exercise}`;
  manifestByRule.set(ruleRef, (manifestByRule.get(ruleRef) ?? 0) + 1);
}
const bankByRule = new Map();
for (const item of bankItems) {
  bankByRule.set(item.ruleRef, (bankByRule.get(item.ruleRef) ?? 0) + 1);
}

for (const [ruleRef, rule] of ruleByRef) {
  const expected = manifestByRule.get(ruleRef) ?? 0;
  if (rule.expectedItems !== expected) {
    fail(
      "RULE_COUNT_MISMATCH",
      `Rule ${ruleRef} declares ${rule.expectedItems} but the manifest has ${expected}`,
      { ruleRef }
    );
  }
  const actual = bankByRule.get(ruleRef) ?? 0;
  if (bankByRule.has(ruleRef) && actual !== rule.expectedItems) {
    fail(
      "RULE_COUNT_MISMATCH",
      `Rule ${ruleRef} declares ${rule.expectedItems} but the bank has ${actual}`,
      { ruleRef }
    );
  }
}

for (const ruleRef of manifestByRule.keys()) {
  if (!ruleByRef.has(ruleRef)) {
    fail("RULE_COUNT_MISMATCH", `No rule for ${ruleRef}`, { ruleRef });
  }
}
for (const ruleRef of bankByRule.keys()) {
  if (!ruleByRef.has(ruleRef)) {
    fail("ORPHAN_ITEM", `Bank items use unknown rule ${ruleRef}`, { ruleRef });
  }
}

// ------------------------------------------------- 5. model invariants
for (const item of bankItems) {
  if (!TASKS.includes(item.taskType)) {
    fail("INVALID_TASK_TYPE", `Invalid taskType ${item.taskType}`, {
      sourceKey: item.sourceKey,
    });
  }

  const accepted = (item.acceptedAnswers ?? []).map(normalise);
  if (!accepted.includes(normalise(item.keyAnswer ?? ""))) {
    fail(
      "ANSWER_NOT_ACCEPTED",
      `keyAnswer is not accepted for ${item.sourceKey}`,
      { sourceKey: item.sourceKey }
    );
  }

  if (Boolean(item.noteEs) !== Boolean(item.noteEn)) {
    fail("INCOMPLETE_NOTE", `noteEs/noteEn mismatch for ${item.sourceKey}`, {
      sourceKey: item.sourceKey,
    });
  }

  // Page furniture of the PDF must never reach an item: the last answer of a
  // page once absorbed the watermark («… экономи́ста Click here for more info …»).
  const options = item.options ?? [];
  const texts = [item.promptRu, item.keyAnswer, item.modelAnswer, ...(item.acceptedAnswers ?? []), ...(item.tokens ?? []), ...options.map((option) => option.value)];
  if (texts.some((text) => typeof text === "string" && WATERMARK_RE.test(text))) {
    fail("PDF_WATERMARK", `PDF watermark/footer text inside ${item.sourceKey}`, {
      sourceKey: item.sourceKey,
    });
  }

  for (const option of options) {
    if (option.sourceOption && option.origin !== "curated") {
      fail(
        "INVALID_SOURCE_OPTION",
        `sourceOption on a non-curated option for ${item.sourceKey}`,
        { sourceKey: item.sourceKey }
      );
    }
  }

  if (item.taskType === "choice") {
    const correct = options.filter((option) => option.correct);
    if (correct.length === 0) {
      fail("NO_CORRECT_OPTION", `No correct option for ${item.sourceKey}`, {
        sourceKey: item.sourceKey,
      });
    }
    if (correct.length > 1) {
      fail(
        "MULTIPLE_CORRECT_OPTIONS",
        `${correct.length} correct options for ${item.sourceKey}`,
        { sourceKey: item.sourceKey }
      );
    }
    const values = options.map((option) => normalise(option.value));
    if (new Set(values).size !== values.length) {
      fail("DUPLICATE_OPTIONS", `Duplicate options for ${item.sourceKey}`, {
        sourceKey: item.sourceKey,
      });
    }
  }
}

// ------------------------------------------------- open conflicts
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
      fail("OPEN_CONFLICT", `Unresolved conflict: ${line}`);
    }
  }
}

// ------------------------------------------------- totals and report
const totals = { items: manifest.length, byBook: {}, byCase: {}, byExercise: {} };
for (const row of manifest) {
  totals.byBook[row.book] = (totals.byBook[row.book] ?? 0) + 1;
  totals.byCase[row.chapter] = (totals.byCase[row.chapter] ?? 0) + 1;
  const key = `${row.book}|${row.chapter}|ex${row.exercise}`;
  totals.byExercise[key] = (totals.byExercise[key] ?? 0) + 1;
}

const report = {
  generatedAt: new Date().toISOString(),
  status: failures.length === 0 ? "green" : "red",
  sourceHashes: recordedHashes,
  totals,
  failures,
};

if (WRITE) {
  fs.mkdirSync(path.dirname(REPORT), { recursive: true });
  fs.writeFileSync(REPORT, `${JSON.stringify(report, null, 2)}\n`, "utf8");
}

const summary = {
  status: report.status,
  items: totals.items,
  bankItems: bankItems.length,
  rules: rules.length,
  failures: failures.length,
  byCode: failures.reduce((acc, failure) => {
    acc[failure.code] = (acc[failure.code] ?? 0) + 1;
    return acc;
  }, {}),
};
console.log(JSON.stringify(summary, null, 2));
process.exit(report.status === "green" ? 0 : 1);
