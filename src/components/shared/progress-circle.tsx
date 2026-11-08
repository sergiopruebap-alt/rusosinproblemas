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

  const color = percentage >= 80 ? "#10b981" : percentage >= 50 ? "#f59e0b" : percentage > 0 ? "#ef4444" : "#d6d3d1";

  return (
    <div className={cn("relative inline-flex items-center justify-center", className)} style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#e7e5e4"
          strokeWidth={2.5}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={2.5}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="transition-all duration-500"
        />
      </svg>
      <span className="absolute text-[8px] font-bold text-stone-600">
        {percentage > 0 ? `${Math.round(percentage)}%` : ""}
      </span>
    </div>
  );
}
