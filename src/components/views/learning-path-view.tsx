"use client";

import { useMemo } from "react";
import {
  Users,
  Heart,
  GraduationCap,
  Building,
  ShoppingCart,
  Coffee,
  Cloud,
  Stethoscope,
  Plane,
  Music,
  Palette,
  Home,
  Laptop,
  Briefcase,
  Clock,
  ArrowRight,
  Trophy,
  Lock,
  type LucideIcon,
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { LEARNING_STAGES, totalPhraseCount } from "@/lib/learning-path-data";
import { useSrs } from "@/lib/store";
import { useLang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

// Map icon names to lucide components
const ICONS: Record<string, LucideIcon> = {
  Users,
  Heart,
  GraduationCap,
  Building,
  ShoppingCart,
  Coffee,
  Cloud,
  Stethoscope,
  Plane,
  Music,
  Palette,
  Home,
  Laptop,
  Briefcase,
  Lock,
};

// Map accent string to tailwind classes
function accentClasses(accent: string) {
  return {
    ring: `border-${accent}-500/30`,
    bg: `bg-${accent}-500/[0.08]`,
    text: `text-${accent}-300`,
    bar: `from-${accent}-400 via-${accent}-500 to-${accent}-600`,
    chipBg: `bg-${accent}-500/15`,
    chipText: `text-${accent}-300`,
    chipBorder: `border-${accent}-500/30`,
  };
}

interface Props {
  onLaunchStage: (stageId: number) => void;
}

export function LearningPathView({ onLaunchStage }: Props) {
  const { lang } = useLang();
  const { stats } = useSrs();
  const total = totalPhraseCount();

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Hero header */}
      <Card className="overflow-hidden glass-elevated border-white/[0.08] glow-soft">
        <div className="h-1.5 bg-gradient-to-r from-amber-400 via-rose-400 to-violet-400" />
        <CardHeader>
          <div className="flex items-start gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-amber-500/30 bg-amber-500/15 text-amber-300">
              <Trophy className="h-6 w-6" />
            </div>
            <div className="min-w-0 flex-1">
              <Badge variant="outline" className="border-amber-500/30 bg-amber-500/15 text-amber-300 mb-2 w-fit">
                {lang === "es" ? "Práctica de frases" : "Phrase practice"}
              </Badge>
              <CardTitle className="font-serif text-2xl md:text-3xl text-gradient-light">
                {lang === "es"
                  ? "Memoria productiva · 15 etapas temáticas"
                  : "Productive memory · 15 themed stages"}
              </CardTitle>
              <CardDescription className="text-base mt-1.5">
                {lang === "es"
                  ? `Recorre ${LEARNING_STAGES.length} etapas temáticas con ${total} frases en total. Cada frase pasa por un ciclo de memoria fading: estudio → copia difuminada → copia muy difuminada → producción desde la traducción → dictado. Las palabras se colorean por categoría gramatical para impacto cognitivo.`
                  : `Travel through ${LEARNING_STAGES.length} themed stages with ${total} phrases total. Each phrase goes through a fading memory cycle: study → blurred copy → very blurred copy → production from translation → dictation. Words are colored by part of speech for cognitive impact.`}
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center mb-4">
            <div>
              <div className="text-2xl font-bold text-amber-300 font-serif">{LEARNING_STAGES.length}</div>
              <div className="text-[10px] tracking-label text-zinc-500 uppercase mt-1">
                {lang === "es" ? "Etapas" : "Stages"}
              </div>
            </div>
            <div>
              <div className="text-2xl font-bold text-emerald-300 font-serif">{total}</div>
              <div className="text-[10px] tracking-label text-zinc-500 uppercase mt-1">
                {lang === "es" ? "Frases" : "Phrases"}
              </div>
            </div>
            <div>
              <div className="text-2xl font-bold text-sky-300 font-serif">4</div>
              <div className="text-[10px] tracking-label text-zinc-500 uppercase mt-1">
                {lang === "es" ? "Niveles" : "Levels"}
              </div>
            </div>
            <div>
              <div className="text-2xl font-bold text-fuchsia-300 font-serif">5</div>
              <div className="text-[10px] tracking-label text-zinc-500 uppercase mt-1">
                {lang === "es" ? "Pasos por frase" : "Steps per phrase"}
              </div>
            </div>
          </div>

          {/* Methodology quick legend */}
          <div className="rounded-lg glass border-white/[0.08] p-3 text-xs text-zinc-400 leading-relaxed">
            <div className="font-medium text-zinc-200 mb-1">
              {lang === "es" ? "Metodología:" : "Methodology:"}
            </div>
            {lang === "es"
              ? "1) Estudio con colores y audio · 2) Copia la frase difuminada · 3) Copia muy difuminada · 4) Escribe la frase en ruso desde la traducción · 5) Dictado: escucha y escribe."
              : "1) Study with colors and audio · 2) Copy the blurred phrase · 3) Copy the very blurred phrase · 4) Write the Russian from the translation · 5) Dictation: listen and write."}
          </div>
        </CardContent>
      </Card>

      {/* Stage grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {LEARNING_STAGES.map((stage, idx) => {
          const Icon = ICONS[stage.icon] ?? Trophy;
          const accent = accentClasses(stage.accent);
          return (
            <button
              key={stage.id}
              onClick={() => onLaunchStage(stage.id)}
              className={cn(
                "group relative text-left rounded-xl glass border p-5 transition-all lift-on-hover",
                "hover:glow-soft hover:-translate-y-0.5",
                accent.ring
              )}
            >
              <div className={cn("absolute top-0 left-0 right-0 h-1 rounded-t-xl bg-gradient-to-r opacity-70 group-hover:opacity-100 transition-opacity", accent.bar)} />
              <div className="flex items-start gap-3 mb-3">
                <div className={cn("flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border", accent.bg, accent.ring, accent.text)}>
                  <Icon className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className={cn("font-serif text-sm font-bold", accent.text)}>
                      {lang === "es" ? "Etapa" : "Stage"} {stage.id}
                    </span>
                    <Badge variant="outline" className={cn("text-[9px] px-1.5 py-0", accent.chipBorder, accent.chipText, accent.chipBg)}>
                      {stage.level}
                    </Badge>
                  </div>
                  <h3 className="font-serif text-base font-semibold text-zinc-100 leading-tight">
                    {lang === "es" ? stage.themeEs : stage.themeEn}
                  </h3>
                  <p className="text-[11px] text-zinc-500 mt-0.5 font-serif italic">
                    {stage.themeRu}
                  </p>
                </div>
              </div>
              <p className="text-xs text-zinc-400 line-clamp-3 leading-relaxed mb-3">
                {lang === "es" ? stage.descriptionEs : stage.descriptionEn}
              </p>
              <div className="flex items-center justify-between text-[10px] text-zinc-500">
                <span className="inline-flex items-center gap-1 rounded-full bg-white/[0.04] border border-white/[0.06] px-2 py-0.5">
                  <Clock className="h-3 w-3" /> {stage.phrases.length} {lang === "es" ? "frases" : "phrases"}
                </span>
                <span className={cn("inline-flex items-center gap-1 font-medium opacity-70 group-hover:opacity-100 transition-opacity", accent.text)}>
                  {lang === "es" ? "Empezar" : "Start"}
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
