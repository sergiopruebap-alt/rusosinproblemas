// Pure coverage derivation for the Red Kalinka traceable bank.
// Progress is keyed by sourceKey; the caller passes the resolved item list.

import type { KalinkaItem, KalinkaProgressEntry } from "@/lib/kalinka/types";

export interface KalinkaCoverage {
  total: number;
  attempted: number;
  mastered: number;
  pending: number;
  failed: number;
}

export function selectKalinkaCoverage(
  items: KalinkaItem[],
  progress: Record<string, KalinkaProgressEntry>,
): KalinkaCoverage {
  let attempted = 0;
  let mastered = 0;
  let failed = 0;

  for (const item of items) {
    const entry = progress[item.sourceKey];
    if (!entry || !entry.attempted) continue;
    attempted += 1;
    if (entry.mastered) mastered += 1;
    if (entry.lastOutcome === "wrong") failed += 1;
  }

  return {
    total: items.length,
    attempted,
    mastered,
    pending: items.length - attempted,
    failed,
  };
}
