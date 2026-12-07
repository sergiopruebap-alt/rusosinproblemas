"use client";

import { useMemo } from "react";
import {
  Sparkles,
  GraduationCap,
  Briefcase,
  Award,
  Trophy,
  BookOpen,
  Users,
  ArrowRight,
  ArrowLeft,
  Type,
  ListTree,
  Quote,
  PenLine,
  Palette,
  Laptop,
  Clock,
  AlertCircle,
  Lock,
  CheckCircle2,
  Circle,
  PlayCircle,
  Target,
  type LucideIcon,
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  CURRICULUM_MODULES,
  allLessonIds,
  totalLessons,
  type Module,
  type Lesson,
  type ModuleId,
} from "@/lib/curriculum-data";
import { useSrs } from "@/lib/store";
import { useLang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const ICONS: Record<string, LucideIcon> = {
  Sparkles,
  GraduationCap,
  Briefcase,
  Award,
  Trophy,
  BookOpen,
  Users,
  ArrowRight,
  Type,
  ListTree,
  Quote,
  PenLine,
  Palette,
  Laptop,
  Clock,
  AlertCircle,
  Lock,
  CheckCircle2,
  Circle,
  PlayCircle,
  Target,
};

const MODULE_ACCENT: Record<ModuleId, { ring: string; bg: string; text: string; bar: string; line: string }> = {
  a1: {
    ring: "border-amber-500/40",
    bg: "bg-amber-500/[0.08]",
    text: "text-amber-300",
    bar: "from-amber-400 to-orange-500",
    line: "bg-gradient-to-b from-amber-500/40 to-emerald-500/40",
  },
  a2: {
    ring: "border-emerald-500/40",
    bg: "bg-emerald-500/[0.08]",
    text: "text-emerald-300",
    bar: "from-emerald-400 to-teal-500",
    line: "bg-gradient-to-b from-emerald-500/40 to-sky-500/40",
  },
  b1: {
    ring: "border-sky-500/40",
    bg: "bg-sky-500/[0.08]",
    text: "text-sky-300",
    bar: "from-sky-400 to-indigo-500",
    line: "bg-gradient-to-b from-sky-500/40 to-violet-500/40",
  },
  b2: {
    ring: "border-violet-500/40",
    bg: "bg-violet-500/[0.08]",
    text: "text-violet-300",
    bar: "from-violet-400 to-fuchsia-500",
    line: "bg-gradient-to-b from-violet-500/40 to-rose-500/40",
  },
  exam: {
    ring: "border-rose-500/40",
    bg: "bg-rose-500/[0.08]",
    text: "text-rose-300",
    bar: "from-rose-400 to-red-500",
    line: "bg-gradient-to-b from-rose-500/40 to-amber-500/40",
  },
};

interface Props {
  onLaunchLesson: (lessonId: string) => void;
}

export function CurriculumView({ onLaunchLesson }: Props) {
  const { lang } = useLang();
  const { lessonProgress, isLessonUnlocked, resetCurriculum } = useSrs();
  const allIds = useMemo(() => allLessonIds(), []);
  const total = totalLessons();

  // Count completed lessons across all modules
  const completedCount = useMemo(
    () => Object.values(lessonProgress).filter((p) => p.passed).length,
    [lessonProgress]
  );
  const overallPct = total > 0 ? Math.round((completedCount / total) * 100) : 0;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Hero header */}
      <Card className="overflow-hidden glass-elevated border-white/[0.08] glow-soft">
        <div className="h-1.5 bg-gradient-to-r from-amber-400 via-emerald-400 via-sky-400 via-violet-400 to-rose-400" />
        <CardHeader>
          <div className="flex items-start justify-between gap-4 flex-wrap">
            <div className="min-w-0 flex-1">
              <Badge variant="outline" className="border-amber-500/30 bg-amber-500/15 text-amber-300 mb-2 w-fit">
                {lang === "es" ? "Ruta TRKI estructurada" : "Structured TRKI path"}
              </Badge>
              <CardTitle className="font-serif text-2xl md:text-3xl text-gradient-light">
                {lang === "es" ? "Tu ruta al examen TRKI" : "Your path to the TRKI exam"}
              </CardTitle>
              <CardDescription className="text-base mt-1.5">
                {lang === "es"
                  ? `${total} lecciones en 5 módulos (A1 → A2 → B1 → B2 → Examen). Cada lección: teoría + vocabulario + juego + lectura + 10 ejercicios + mini-examen. Necesitas 80% en el mini-examen para desbloquear la siguiente lección.`
                  : `${total} lessons across 5 modules (A1 → A2 → B1 → B2 → Exam). Each lesson: theory + vocab + game + reading + 10 exercises + mini-exam. You need 80% on the mini-exam to unlock the next lesson.`}
              </CardDescription>
            </div>
            <div className="text-center shrink-0">
              <div className="relative inline-flex items-center justify-center">
                <svg className="h-20 w-20 -rotate-90" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="42" fill="none" stroke="currentColor" strokeWidth="6" className="text-white/[0.06]" />
                  <circle
                    cx="50"
                    cy="50"
                    r="42"
                    fill="none"
                    stroke="url(#progressGradient)"
                    strokeWidth="6"
                    strokeLinecap="round"
                    strokeDasharray={`${2 * Math.PI * 42}`}
                    strokeDashoffset={`${2 * Math.PI * 42 * (1 - overallPct / 100)}`}
                  />
                  <defs>
                    <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#fbbf24" />
                      <stop offset="50%" stopColor="#38bdf8" />
                      <stop offset="100%" stopColor="#f43f5e" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute text-center">
                  <div className="text-xl font-bold text-amber-300 font-serif">{overallPct}%</div>
                  <div className="text-[9px] text-zinc-500 uppercase tracking-label">{completedCount}/{total}</div>
                </div>
              </div>
              <div className="text-[10px] text-zinc-500 mt-1 uppercase tracking-label">
                {lang === "es" ? "Completado" : "Completed"}
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-center">
            {CURRICULUM_MODULES.map((m) => {
              const modLessons = m.lessons;
              const modCompleted = modLessons.filter((l) => lessonProgress[l.id]?.passed).length;
              const pct = modLessons.length > 0 ? Math.round((modCompleted / modLessons.length) * 100) : 0;
              const accent = MODULE_ACCENT[m.id];
              return (
                <div key={m.id} className={cn("rounded-lg p-2.5 border", accent.bg, accent.ring)}>
                  <div className={cn("text-[10px] font-bold uppercase tracking-label", accent.text)}>{m.id.toUpperCase()}</div>
                  <div className={cn("text-xl font-bold font-serif", accent.text)}>{pct}%</div>
                  <div className="text-[9px] text-zinc-500">{modCompleted}/{modLessons.length}</div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Modules with lesson waypoints */}
      {CURRICULUM_MODULES.map((module, modIdx) => (
        <ModuleSection
          key={module.id}
          module={module}
          lang={lang}
          allIds={allIds}
          isLessonUnlocked={isLessonUnlocked}
          lessonProgress={lessonProgress}
          onLaunchLesson={onLaunchLesson}
          prevModuleCompleted={modIdx === 0 ? true : (() => {
            // Module is unlocked if ALL lessons in previous module are passed
            const prevMod = CURRICULUM_MODULES[modIdx - 1];
            return prevMod.lessons.every((l) => lessonProgress[l.id]?.passed);
          })()}
        />
      ))}

      {/* Reset button */}
      <div className="flex justify-center pt-2">
        <button
          onClick={() => {
            if (confirm(lang === "es" ? "¿Reiniciar todo el progreso de la ruta?" : "Reset all path progress?")) {
              resetCurriculum();
            }
          }}
          className="tap-area text-[10px] text-zinc-600 hover:text-rose-400 transition-colors"
        >
          {lang === "es" ? "Reiniciar progreso de la ruta" : "Reset path progress"}
        </button>
      </div>
    </div>
  );
}

interface ModuleSectionProps {
  module: Module;
  lang: "es" | "en";
  allIds: string[];
  isLessonUnlocked: (lessonId: string, allLessonIds: string[]) => boolean;
  lessonProgress: Record<string, { completedActivities: string[]; examScore?: number; passed: boolean }>;
  onLaunchLesson: (lessonId: string) => void;
  prevModuleCompleted: boolean;
}

function ModuleSection({
  module,
  lang,
  allIds,
  isLessonUnlocked,
  lessonProgress,
  onLaunchLesson,
  prevModuleCompleted,
}: ModuleSectionProps) {
  const accent = MODULE_ACCENT[module.id];
  const Icon = ICONS[module.icon] ?? Sparkles;

  const modCompleted = module.lessons.filter((l) => lessonProgress[l.id]?.passed).length;
  const modPct = module.lessons.length > 0 ? Math.round((modCompleted / module.lessons.length) * 100) : 0;
  const moduleUnlocked = prevModuleCompleted;

  return (
    <Card className={cn("overflow-hidden glass-elevated border-white/[0.08]", !moduleUnlocked && "opacity-60")}>
      <div className={cn("h-1 bg-gradient-to-r", accent.bar)} />
      <CardHeader className="pb-3">
        <div className="flex items-start gap-3">
          <div className={cn("flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border", accent.bg, accent.ring, accent.text)}>
            {moduleUnlocked ? <Icon className="h-6 w-6" /> : <Lock className="h-6 w-6" />}
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 mb-1">
              <Badge variant="outline" className={cn("text-[10px]", accent.ring, accent.bg, accent.text)}>
                {module.id.toUpperCase()} · {module.level}
              </Badge>
              <span className="text-[10px] text-zinc-500">
                {modCompleted} / {module.lessons.length} {lang === "es" ? "lecciones" : "lessons"}
              </span>
            </div>
            <CardTitle className="font-serif text-xl md:text-2xl text-gradient-light">
              {lang === "es" ? module.titleEs : module.titleEn}
            </CardTitle>
            <CardDescription className="text-sm mt-1">
              {lang === "es" ? module.descriptionEs : module.descriptionEn}
            </CardDescription>
            {module.book && (
              <p className="text-[10px] text-zinc-500 mt-1.5 font-serif italic">
                📕 {module.book.titleRu}
                {module.book.pages ? ` · ${module.book.pages} ${lang === "es" ? "págs." : "pp."}` : ""}
                {module.book.year ? ` · ${module.book.year}` : ""}
                {module.book.authors ? ` · ${module.book.authors}` : ""}
              </p>
            )}
          </div>
          <div className="text-right shrink-0">
            <div className={cn("text-2xl font-bold font-serif", accent.text)}>{modPct}%</div>
          </div>
        </div>
        <Progress value={modPct} className={cn("h-1.5 mt-2 bg-white/[0.06]")} />
      </CardHeader>
      <CardContent>
        {/* Lesson waypoints — a visual path */}
        <div className="relative">
          {/* Vertical connecting line */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-white/[0.08]" aria-hidden />

          <div className="space-y-2">
            {module.lessons.map((lesson, idx) => {
              const unlocked = moduleUnlocked && isLessonUnlocked(lesson.id, allIds);
              const progress = lessonProgress[lesson.id];
              const completed = progress?.passed;
              const inProgress = progress && !progress.passed && progress.completedActivities.length > 0;
              const score = progress?.examScore;
              return (
                <LessonWaypoint
                  key={lesson.id}
                  lesson={lesson}
                  lang={lang}
                  unlocked={unlocked}
                  completed={!!completed}
                  inProgress={!!inProgress}
                  examScore={score}
                  onClick={() => unlocked && onLaunchLesson(lesson.id)}
                  accent={accent}
                  isLast={idx === module.lessons.length - 1}
                />
              );
            })}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

interface LessonWaypointProps {
  lesson: Lesson;
  lang: "es" | "en";
  unlocked: boolean;
  completed: boolean;
  inProgress: boolean;
  examScore?: number;
  onClick: () => void;
  accent: { ring: string; bg: string; text: string };
  isLast: boolean;
}

function LessonWaypoint({
  lesson,
  lang,
  unlocked,
  completed,
  inProgress,
  examScore,
  onClick,
  accent,
  isLast,
}: LessonWaypointProps) {
  const LessonIcon = ICONS[lesson.icon] ?? BookOpen;
  return (
    <button
      onClick={onClick}
      disabled={!unlocked}
      className={cn(
        "relative w-full flex items-center gap-3 rounded-lg p-3 text-left transition-all group",
        unlocked
          ? "hover:bg-white/[0.05] cursor-pointer"
          : "cursor-not-allowed opacity-50",
        completed && "hover:bg-emerald-500/[0.06]"
      )}
    >
      {/* Waypoint circle */}
      <div className="relative shrink-0 z-10">
        <div
          className={cn(
            "flex h-12 w-12 items-center justify-center rounded-full border-2 transition-all",
            completed
              ? "bg-emerald-500/20 border-emerald-500/60 text-emerald-300"
              : inProgress
              ? cn("bg-amber-500/20 border-amber-500/60 text-amber-300")
              : unlocked
              ? cn("bg-white/[0.05] border-white/20 text-zinc-300 group-hover:", accent.text)
              : "bg-white/[0.02] border-white/[0.06] text-zinc-600"
          )}
        >
          {completed ? (
            <CheckCircle2 className="h-6 w-6" />
          ) : !unlocked ? (
            <Lock className="h-5 w-5" />
          ) : inProgress ? (
            <PlayCircle className="h-6 w-6" />
          ) : (
            <LessonIcon className="h-5 w-5" />
          )}
        </div>
      </div>

      {/* Lesson info */}
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2 mb-0.5 flex-wrap">
          <span className={cn("text-[10px] font-bold uppercase tracking-label", accent.text)}>
            {lesson.moduleId.toUpperCase()} · {lesson.order}
          </span>
          <Badge variant="outline" className="text-[9px] px-1.5 py-0 bg-white/[0.04] border-white/[0.08] text-zinc-400">
            {lesson.level}
          </Badge>
          {completed && examScore !== undefined && (
            <Badge variant="outline" className="text-[9px] px-1.5 py-0 bg-emerald-500/10 border-emerald-500/30 text-emerald-300">
              {examScore}%
            </Badge>
          )}
          {inProgress && (
            <Badge variant="outline" className="text-[9px] px-1.5 py-0 bg-amber-500/10 border-amber-500/30 text-amber-300">
              {lang === "es" ? "En progreso" : "In progress"}
            </Badge>
          )}
        </div>
        <h4 className="font-serif text-sm font-semibold text-zinc-100 leading-tight">
          {lang === "es" ? lesson.titleEs : lesson.titleEn}
        </h4>
        <p className="text-[11px] text-zinc-500 italic font-serif mt-0.5">{lesson.titleRu}</p>
      </div>

      {/* Right action */}
      {unlocked && !completed && (
        <div className={cn("text-xs opacity-50 group-hover:opacity-100 transition-opacity", accent.text)}>
          <ArrowRight className="h-4 w-4" />
        </div>
      )}
    </button>
  );
}
