// Reproducible red/green test for scripts/check-kalinka.mjs.
//
// Runs the audit against throw-away fixtures so every failure code is proven
// without touching the real manifest or bank. Run with:
//   node scripts/kalinka-selftest.mjs

import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const ROOT = process.cwd();
const CHECK = path.join(ROOT, "scripts/check-kalinka.mjs");

function manifestRow(index) {
  return {
    sourceKey: `A1-A2|p11|ex1|i${index}`,
    book: "A1-A2",
    chapter: "nominative",
    page: 11,
    exercise: 1,
    itemNumber: index,
    rawHash: `hash${index}`,
    caseIds: ["nominative"],
    taskType: "fill",
    taskSource: "instruction",
    instruction: "Put the words in the correct column",
    sourceKind: "numbered",
  };
}

function rule(expectedItems = 2) {
  return {
    ruleRef: "A1-A2|nominative|ex1",
    book: "A1-A2",
    chapter: "nominative",
    exercise: 1,
    titleEs: "Nominativo — Ejercicio 1",
    titleEn: "Nominative — Exercise 1",
    instructionEs: "Coloca las palabras en la columna correcta",
    instructionEn: "Put the words in the correct column",
    expectedItems,
    caseIds: ["nominative"],
  };
}

function item(index, overrides = {}) {
  return {
    sourceKey: `A1-A2|p11|ex1|i${index}`,
    book: "A1-A2",
    chapter: "nominative",
    page: 11,
    exercise: 1,
    itemNumber: index,
    caseIds: ["nominative"],
    taskType: "fill",
    promptRu: `сло́во ${index}`,
    keyAnswer: `сло́ва ${index}`,
    acceptedAnswers: [`сло́ва ${index}`],
    ruleRef: "A1-A2|nominative|ex1",
    verification: "verified",
    sourceHash: `hash${index}`,
    ...overrides,
  };
}

function writeFixture(dir, { manifest, rules, items, conflicts }) {
  const extract = path.join(dir, "extract");
  const bank = path.join(dir, "bank");
  fs.mkdirSync(extract, { recursive: true });
  fs.mkdirSync(path.join(bank, "A1-A2"), { recursive: true });
  fs.writeFileSync(
    path.join(extract, "manifest.jsonl"),
    manifest.map((row) => JSON.stringify(row)).join("\n") + "\n",
    "utf8"
  );
  fs.writeFileSync(
    path.join(extract, "conflicts.csv"),
    `sourceKey,keyFromPdf,canonicalCandidate,evidencePage,reason,reviewer,resolution\n${conflicts ?? ""}`,
    "utf8"
  );
  fs.writeFileSync(path.join(bank, "rules.json"), JSON.stringify(rules, null, 2), "utf8");
  fs.writeFileSync(
    path.join(bank, "A1-A2", "nominative.json"),
    JSON.stringify(
      { book: "A1-A2", chapter: "nominative", exercises: [{ rule: rules[0], items }] },
      null,
      2
    ),
    "utf8"
  );
  return { extract, bank };
}

function runCheck({ extract, bank }) {
  const result = spawnSync(process.execPath, [CHECK, "--write"], {
    cwd: ROOT,
    encoding: "utf8",
    env: {
      ...process.env,
      KALINKA_EXTRACT_DIR: extract,
      KALINKA_BANK_DIR: bank,
      KALINKA_REPORT: path.join(extract, "audit-report.json"),
      KALINKA_SKIP_HASHES: "1",
    },
  });
  let report = null;
  const reportPath = path.join(extract, "audit-report.json");
  if (fs.existsSync(reportPath)) {
    report = JSON.parse(fs.readFileSync(reportPath, "utf8"));
  }
  return { status: result.status, report, stdout: result.stdout, stderr: result.stderr };
}

const cases = [];

cases.push({
  name: "baseline is green",
  expectCode: null,
  fixture: {
    manifest: [manifestRow(1), manifestRow(2)],
    rules: [rule(2)],
    items: [item(1), item(2)],
  },
});

cases.push({
  name: "missing bank item",
  expectCode: "MISSING_ITEM",
  fixture: {
    manifest: [manifestRow(1), manifestRow(2)],
    rules: [rule(2)],
    items: [item(1)],
  },
  mutate: (parts) => parts,
});

cases.push({
  name: "duplicate manifest key",
  expectCode: "DUPLICATE_KEY",
  fixture: {
    manifest: [manifestRow(1), manifestRow(1)],
    rules: [rule(2)],
    items: [item(1)],
  },
});

cases.push({
  name: "open conflict",
  expectCode: "OPEN_CONFLICT",
  fixture: {
    manifest: [manifestRow(1), manifestRow(2)],
    rules: [rule(2)],
    items: [item(1), item(2)],
    conflicts: "A1-A2|p11|ex1|i1,ключ,кандидат,11,duda,revisor,\n",
  },
});

cases.push({
  name: "rule count mismatch",
  expectCode: "RULE_COUNT_MISMATCH",
  fixture: {
    manifest: [manifestRow(1), manifestRow(2)],
    rules: [rule(3)],
    items: [item(1), item(2)],
  },
});

cases.push({
  name: "two correct options",
  expectCode: "MULTIPLE_CORRECT_OPTIONS",
  fixture: {
    manifest: [manifestRow(1), manifestRow(2)],
    rules: [rule(2)],
    items: [
      item(1, {
        taskType: "choice",
        options: [
          { value: "сло́ва 1", correct: true, origin: "curated" },
          { value: "сло́во 1", correct: true, origin: "curated" },
        ],
      }),
      item(2),
    ],
  },
});

cases.push({
  name: "answer not accepted",
  expectCode: "ANSWER_NOT_ACCEPTED",
  fixture: {
    manifest: [manifestRow(1), manifestRow(2)],
    rules: [rule(2)],
    items: [item(1, { acceptedAnswers: ["друго́е"] }), item(2)],
  },
});

cases.push({
  name: "incomplete note",
  expectCode: "INCOMPLETE_NOTE",
  fixture: {
    manifest: [manifestRow(1), manifestRow(2)],
    rules: [rule(2)],
    items: [item(1, { noteEs: "Solo español" }), item(2)],
  },
});

cases.push({
  name: "pdf watermark in a key",
  expectCode: "PDF_WATERMARK",
  fixture: {
    manifest: [manifestRow(1), manifestRow(2)],
    rules: [rule(2)],
    items: [
      item(1, { keyAnswer: "клю́ч Click here for more info", acceptedAnswers: ["клю́ч Click here for more info"] }),
      item(2),
    ],
  },
});

cases.push({
  name: "orphan bank item",
  expectCode: "ORPHAN_ITEM",
  fixture: {
    manifest: [manifestRow(1)],
    rules: [rule(1)],
    items: [item(1), item(2)],
  },
});

let failed = 0;
const tempRoots = [];
for (const testCase of cases) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "kalinka-selftest-"));
  tempRoots.push(dir);
  const parts = writeFixture(dir, testCase.fixture);
  const result = runCheck(parts);
  const codes = new Set((result.report?.failures ?? []).map((failure) => failure.code));

  if (testCase.expectCode === null) {
    if (result.status !== 0 || result.report?.status !== "green") {
      failed += 1;
      console.error(`FAIL ${testCase.name}: expected green, got ${result.report?.status}`);
      console.error(result.stdout, result.stderr);
    } else {
      console.log(`ok   ${testCase.name}`);
    }
    continue;
  }

  if (result.status !== 1 || !codes.has(testCase.expectCode)) {
    failed += 1;
    console.error(
      `FAIL ${testCase.name}: expected exit 1 with ${testCase.expectCode}, got exit ${result.status} and ${[...codes]}`
    );
    console.error(result.stdout, result.stderr);
  } else {
    console.log(`ok   ${testCase.name} -> ${testCase.expectCode}`);
  }
}

for (const dir of tempRoots) {
  fs.rmSync(dir, { recursive: true, force: true });
}

if (failed > 0) {
  console.error(`\n${failed} self-test case(s) failed`);
  process.exit(1);
}
console.log(`\nall ${cases.length} self-test cases passed`);
