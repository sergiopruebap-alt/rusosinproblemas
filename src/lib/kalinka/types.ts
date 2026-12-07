// Canonical shape of the Red Kalinka traceable bank.
// Coverage is measured against extract/kalinka/manifest.jsonl, never against
// this bank: the manifest is independent evidence from the source PDF.

import type { CaseId } from "@/lib/russian-data";

export type Book = "A1-A2" | "B1-B2";

/** Case chapters plus the mixed revision exercises at the end of a book. */
export type KalinkaChapter = CaseId | "revision";

export type TaskType =
  | "choice"
  | "fill"
  | "sort"
  | "correct_error"
  | "order"
  | "open";

export type VerifyState = "unverified" | "verified" | "conflict";

/** Outcome of a single answer inside a Kalinka exercise. */
export type KalinkaOutcome = "correct" | "wrong" | "self";

/** Per source item progress: one entry per `sourceKey`. */
export interface KalinkaProgressEntry {
  sourceKey: string;
  attempts: number;
  attempted: boolean;
  mastered: boolean;
  lastOutcome: KalinkaOutcome;
  updatedAt: number;
}

export type ErrorTag =
  | "case"
  | "number"
  | "gender"
  | "aspect"
  | "preposition";

export interface KalinkaRule {
  ruleRef: string; // "A1-A2|prepositional|ex10"
  book: Book;
  chapter: KalinkaChapter;
  exercise: number;
  titleEs: string;
  titleEn: string;
  instructionEs: string;
  instructionEn: string;
  expectedItems: number; // denominator of this exercise
  caseIds: CaseId[];
  focusEs?: string; // regla/excepción que ejercita (justificación en el feedback)
  focusEn?: string;
}

export interface KalinkaOption {
  value: string;
  correct: boolean;
  origin: "pdf" | "curated";
  /** Invalid option kept from the PDF as evidence. Only for curated options. */
  sourceOption?: string;
  errorTag?: ErrorTag;
  verifiedBy?: string;
}

export interface KalinkaItem {
  sourceKey: string; // "A1-A2|p42|ex17|i3"
  book: Book;
  chapter: KalinkaChapter;
  page: number;
  exercise: number;
  itemNumber: number;
  caseIds: CaseId[]; // nominative included; array for mixed exercises
  taskType: TaskType;
  promptRu: string;
  promptEs?: string;
  promptEn?: string;
  blankIndex?: number; // fill
  tokens?: string[]; // sort / order / correct_error
  columns?: string[]; // sort: column labels
  columnByToken?: number[]; // sort: index into columns per token
  errorTokenIndex?: number; // correct_error
  options?: KalinkaOption[]; // choice
  keyAnswer: string; // literal answer from the PDF key
  acceptedAnswers: string[]; // normalised accepted variants
  modelAnswer?: string; // open
  ruleRef: string;
  noteEs?: string;
  noteEn?: string; // only a trap, exception or frequent error
  verification: VerifyState;
  sourceHash: string;
}

/** One authored item before the build injects manifest provenance. */
export type KalinkaContentItem = Omit<
  KalinkaItem,
  | "book"
  | "chapter"
  | "page"
  | "exercise"
  | "itemNumber"
  | "sourceKey"
  | "sourceHash"
  | "verification"
> & { sourceKey: string; verification?: VerifyState };

export interface KalinkaContentFile {
  ruleRef: string;
  items: KalinkaContentItem[];
}

/** A rule with its resolved items, as emitted per case by the build. */
export interface KalinkaExercise {
  rule: KalinkaRule;
  items: KalinkaItem[];
}

export interface KalinkaCaseFile {
  book: Book;
  chapter: KalinkaChapter;
  exercises: KalinkaExercise[];
}

export interface KalinkaIndexEntry {
  book: Book;
  chapter: KalinkaChapter;
  path: string;
  ruleRefs: string[];
  itemCount: number;
}

export interface KalinkaIndex {
  generatedAt: string;
  bankVersion: string;
  entries: KalinkaIndexEntry[];
}

export type AuditFailureCode =
  | "MISSING_ITEM"
  | "ORPHAN_ITEM"
  | "DUPLICATE_KEY"
  | "RULE_COUNT_MISMATCH"
  | "NO_CORRECT_OPTION"
  | "MULTIPLE_CORRECT_OPTIONS"
  | "DUPLICATE_OPTIONS"
  | "ANSWER_NOT_ACCEPTED"
  | "INCOMPLETE_NOTE"
  | "INVALID_SOURCE_OPTION"
  | "OPEN_CONFLICT"
  | "STALE_HASH"
  | "INVALID_TASK_TYPE";

export interface AuditFailure {
  code: AuditFailureCode;
  sourceKey?: string;
  ruleRef?: string;
  message: string;
}

export interface AuditTotals {
  items: number;
  byBook: Record<string, number>;
  byCase: Record<string, number>;
  byExercise: Record<string, number>;
}

export interface AuditReport {
  generatedAt: string;
  status: "green" | "red";
  sourceHashes: Record<string, string>;
  totals: AuditTotals;
  failures: AuditFailure[];
}
