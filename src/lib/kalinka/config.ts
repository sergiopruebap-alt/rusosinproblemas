// Red Kalinka bank switch. "v1" = traceable bank built from the Red Kalinka
// PDFs (A1-A2 available; B1-B2 pending extraction). The legacy hand-written
// bank has been retired (E5).

import type { Book } from "@/lib/kalinka/types";

export const KALINKA_BANK_VERSION: "legacy" | "v1" = "v1";

export const KALINKA_REQUIRE_GREEN_AUDIT = false;

export const KALINKA_AUDIT_REPORT_PATH = "/extract/kalinka/audit-report.json";

export const KALINKA_BOOKS: Record<Book, string> = {
  "A1-A2": "A1–A2",
  "B1-B2": "B1–B2",
};
