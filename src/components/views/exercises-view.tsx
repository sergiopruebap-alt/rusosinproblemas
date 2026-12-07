"use client";

// Exercises category container. Since E5 the Red Kalinka category serves the
// traceable bank built from the PDFs (see docs/designs/red-kalinka-banco-trazable.md).
// The legacy hand-written bank (src/lib/redkalinka-data.ts) has been retired.

import { KalinkaView } from "@/components/views/kalinka/kalinka-view";

export function ExercisesView() {
  return <KalinkaView />;
}
