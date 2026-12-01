"use client";

import { Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { t, type Lang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type Tone = "sky" | "orange" | "emerald" | "violet";

const TONES: Record<Tone, { bar: string; box: string; badge: string }> = {
  sky: {
    bar: "bg-gradient-to-r from-sky-400 to-sky-500",
    box: "border-sky-500/30 bg-sky-500/10 text-sky-300",
    badge: "border-sky-500/30 bg-sky-500/10 text-sky-300",
  },
  orange: {
    bar: "bg-gradient-to-r from-orange-400 to-orange-500",
    box: "border-orange-500/30 bg-orange-500/10 text-orange-300",
    badge: "border-orange-500/30 bg-orange-500/10 text-orange-300",
  },
  emerald: {
    bar: "bg-gradient-to-r from-emerald-400 to-emerald-500",
    box: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
    badge: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
  },
  violet: {
    bar: "bg-gradient-to-r from-violet-400 to-violet-500",
    box: "border-violet-500/30 bg-violet-500/10 text-violet-300",
    badge: "border-violet-500/30 bg-violet-500/10 text-violet-300",
  },
};

/** Placeholder vacío para las nuevas secciones: sin datos ni ejercicios. */
export function BlankSectionView({
  title,
  lang,
  tone,
}: {
  title: string;
  lang: Lang;
  tone: Tone;
}) {
  const colors = TONES[tone];
  return (
    <div className="animate-fade-in">
      <Card className="glass-elevated border-white/[0.08] glow-soft overflow-hidden">
        <div className={cn("h-1.5", colors.bar)} />
        <CardHeader>
          <div className="flex items-start gap-3">
            <div className={cn("flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border", colors.box)}>
              <Sparkles className="h-6 w-6" />
            </div>
            <div className="min-w-0">
              <Badge variant="outline" className={cn("mb-2 w-fit text-[10px]", colors.badge)}>
                {t("blankBadge", lang)}
              </Badge>
              <CardTitle className="font-serif text-2xl md:text-3xl text-gradient-light">
                {title}
              </CardTitle>
              <CardDescription className="text-sm mt-1.5">
                {t("blankHint", lang)}
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-xl border border-dashed border-white/10 bg-white/[0.02] px-4 py-12 text-center">
            <p className="font-serif text-lg text-zinc-400">{title}</p>
            <p className="mt-1 text-xs text-zinc-600">{t("blankBadge", lang)}</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
