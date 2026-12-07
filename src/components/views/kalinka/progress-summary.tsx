"use client";

import { cn } from "@/lib/utils";
import { t } from "@/lib/i18n";
import type { KalinkaCoverage } from "@/lib/kalinka/coverage";

export function ProgressSummary({
  coverage,
  label,
  lang,
  compact,
}: {
  coverage: KalinkaCoverage;
  label?: string;
  lang: "es" | "en";
  compact?: boolean;
}) {
  const stats = [
    { key: "attempted", label: t("kalinkaAttempted", lang), value: coverage.attempted, tone: "text-sky-300" },
    { key: "mastered", label: t("kalinkaMastered", lang), value: coverage.mastered, tone: "text-emerald-300" },
    { key: "pending", label: t("kalinkaPending", lang), value: coverage.pending, tone: "text-zinc-300" },
    { key: "failed", label: t("kalinkaFailed", lang), value: coverage.failed, tone: "text-red-300" },
  ];
  return (
    <div className={cn("rounded-lg border border-white/[0.08] bg-white/[0.02]", compact ? "p-2.5" : "p-3") }>
      {label && <div className="text-xs text-zinc-500 mb-2">{label}</div>}
      <div className={cn("grid gap-2", compact ? "grid-cols-4" : "grid-cols-2 sm:grid-cols-4") }>
        {stats.map((s) => (
          <div key={s.key} className="min-w-0">
            <div className={cn("text-sm font-semibold", s.tone)}>{s.value}<span className="text-zinc-500 font-normal">/{coverage.total}</span></div>
            <div className="text-[11px] text-zinc-500 truncate">{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
