"use client";

import { cn } from "@/lib/utils";

interface ProgressCircleProps {
  percentage: number;  // 0-100
  size?: number;       // default 28
  className?: string;
}

export function ProgressCircle({ percentage, size = 28, className }: ProgressCircleProps) {
  const radius = (size - 4) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;

  // Color coding with premium amber/emerald/red palette
  const color =
    percentage >= 80 ? "#10b981" :
    percentage >= 50 ? "#f59e0b" :
    percentage > 0   ? "#ef4444" :
    "#3f3f46";

  // Unique gradient id per instance to avoid SVG conflicts
  const gradId = `pc-grad-${size}-${Math.round(percentage)}`;

  return (
    <div className={cn("relative inline-flex items-center justify-center", className)} style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={color} stopOpacity="1" />
            <stop offset="100%" stopColor={color} stopOpacity="0.55" />
          </linearGradient>
          <filter id={`${gradId}-glow`} x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="1.2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth={2.5}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={`url(#${gradId})`}
          strokeWidth={2.5}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          filter={`url(#${gradId}-glow)`}
          className="transition-all duration-500"
        />
      </svg>
      {percentage > 0 && (
        <span className="absolute font-bold text-zinc-200" style={{ fontSize: size <= 22 ? 7 : 8 }}>
          {Math.round(percentage)}%
        </span>
      )}
    </div>
  );
}
