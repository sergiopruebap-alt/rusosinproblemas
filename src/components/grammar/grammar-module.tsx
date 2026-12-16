"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  BookText,
  ChevronRight,
  ChevronLeft,
  Sparkles,
  Layers,
  ArrowRight,
  CheckCircle2,
  XCircle,
  RefreshCw,
  RotateCcw,
  Link2,
  Map as MapIcon,
  Trophy,
  Lightbulb,
  Keyboard,
  FileText,
  EyeOff,
  Lock,
  Check,
  Play,
  X,
  CornerDownLeft,
  ListOrdered,
  GitBranch,
  Sigma,
  Flag,
  AlertTriangle,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { PlayButton } from "@/components/shared/play-button";
import { CyrillicKeyboard } from "@/components/shared/cyrillic-keyboard";
import { useLang } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import type {
  DorogaModule,
  GrammarSubCard,
  FormulaCard,
  Example,
  MicroCheckItem,
  MixedExercise,
  ExerciseTheme,
  FlowStage,
  BuildChain,
  LinkTheory,
  Tone,
  ChoiceItem,
  FillItem,
  MatchItem,
  OrderItem,
  TranslateItem,
  ErrorItem,
  QaMatchItem,
  Algorithm,
  AlgorithmStep,
  AlgorithmBranch,
  FormulaBlock,
  FormulaSlot,
  FormulaPiece,
  GrammarRole,
  DifficultyLevel,
  LessonTest,
  TestQuestion,
  TestCategory,
  ReviewDifficulty,
} from "@/lib/doroga1-grammar";
import { answerMatches } from "@/lib/doroga-answer";
import { ROLE_TONE } from "@/lib/doroga1-grammar";

// ---------- helpers ----------
function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Mezcla opciones manteniendo el valor correcto (comparación por string). */
function shuffleOptions(options: string[]): string[] {
  return shuffle(options);
}

/**
 * Mezcla palabras para una pregunta de «ordenar» garantizando que el resultado
 * NO coincida con el orden original (el correcto). Así el alumno debe
 * reconstruir la frase en lugar de copiar el orden que ve en pantalla.
 * Re-tira hasta 8 veces; si por azar siempre coincide, devuelve la última.
 */
function shuffleDistinct(words: string[]): string[] {
  if (words.length < 2) return [...words];
  const orig = words.join("\u0001");
  for (let attempt = 0; attempt < 8; attempt++) {
    const s = shuffle(words);
    if (s.join("\u0001") !== orig) return s;
  }
  return shuffle(words);
}

const FASE_LABEL: Record<string, { es: string; en: string }> = {
  I: { es: "Fase I · Fundamentos", en: "Phase I · Foundations" },
  II: { es: "Fase II · Descripción y tiempo", en: "Phase II · Description and time" },
  III: { es: "Fase III · Relación y casos finales", en: "Phase III · Relation and final cases" },
};

// Tonos para el diagrama de flujo de la síntesis.
const TONE_CLS: Record<Tone, { bg: string; border: string; text: string; dot: string; bar: string }> = {
  amber: { bg: "bg-amber-500/[0.10]", border: "border-amber-500/30", text: "text-amber-200", dot: "bg-amber-400", bar: "from-amber-400 to-amber-500" },
  sky: { bg: "bg-sky-500/[0.10]", border: "border-sky-500/30", text: "text-sky-200", dot: "bg-sky-400", bar: "from-sky-400 to-cyan-400" },
  emerald: { bg: "bg-emerald-500/[0.10]", border: "border-emerald-500/30", text: "text-emerald-200", dot: "bg-emerald-400", bar: "from-emerald-400 to-teal-400" },
  rose: { bg: "bg-rose-500/[0.10]", border: "border-rose-500/30", text: "text-rose-200", dot: "bg-rose-400", bar: "from-rose-400 to-pink-400" },
  violet: { bg: "bg-violet-500/[0.10]", border: "border-violet-500/30", text: "text-violet-200", dot: "bg-violet-400", bar: "from-violet-400 to-fuchsia-400" },
  cyan: { bg: "bg-cyan-500/[0.10]", border: "border-cyan-500/30", text: "text-cyan-200", dot: "bg-cyan-400", bar: "from-cyan-400 to-sky-400" },
  lime: { bg: "bg-lime-500/[0.10]", border: "border-lime-500/30", text: "text-lime-200", dot: "bg-lime-400", bar: "from-lime-400 to-emerald-400" },
  orange: { bg: "bg-orange-500/[0.10]", border: "border-orange-500/30", text: "text-orange-200", dot: "bg-orange-400", bar: "from-orange-400 to-amber-400" },
  fuchsia: { bg: "bg-fuchsia-500/[0.10]", border: "border-fuchsia-500/30", text: "text-fuchsia-200", dot: "bg-fuchsia-400", bar: "from-fuchsia-400 to-violet-400" },
};

// Paleta para las tarjetas-fórmula (Речевые образцы) — una por fórmula.
const FORMULA_ACCENTS: { bar: string; text: string; chipBg: string; chipBorder: string; patternText: string; ring: string }[] = [
  { bar: "from-sky-400 to-cyan-400", text: "text-sky-300", chipBg: "bg-sky-500/[0.10]", chipBorder: "border-sky-500/25", patternText: "text-sky-200", ring: "border-sky-500/20" },
  { bar: "from-rose-400 to-pink-400", text: "text-rose-300", chipBg: "bg-rose-500/[0.10]", chipBorder: "border-rose-500/25", patternText: "text-rose-200", ring: "border-rose-500/20" },
  { bar: "from-emerald-400 to-teal-400", text: "text-emerald-300", chipBg: "bg-emerald-500/[0.10]", chipBorder: "border-emerald-500/25", patternText: "text-emerald-200", ring: "border-emerald-500/20" },
  { bar: "from-violet-400 to-fuchsia-400", text: "text-violet-300", chipBg: "bg-violet-500/[0.10]", chipBorder: "border-violet-500/25", patternText: "text-violet-200", ring: "border-violet-500/20" },
];

// Niveles de dificultad para las cadenas de ensamblaje (tarea 5).
// Cada nivel tiene su etiqueta, color y badge visual.
const DIFFICULTY_CLS: Record<DifficultyLevel, { labelEs: string; labelEn: string; badge: string; text: string; border: string; bar: string }> = {
  basic:    { labelEs: "Básico",      labelEn: "Basic",       badge: "bg-emerald-500/15 text-emerald-200 border-emerald-500/30", text: "text-emerald-200", border: "border-emerald-500/25", bar: "from-emerald-400 to-teal-400" },
  medium:   { labelEs: "Intermedio",  labelEn: "Intermediate", badge: "bg-sky-500/15 text-sky-200 border-sky-500/30",          text: "text-sky-200",      border: "border-sky-500/25",      bar: "from-sky-400 to-cyan-400" },
  advanced: { labelEs: "Avanzado",    labelEn: "Advanced",     badge: "bg-rose-500/15 text-rose-200 border-rose-500/30",         text: "text-rose-200",     border: "border-rose-500/25",     bar: "from-rose-400 to-pink-400" },
};

// ============================================================
//  Main module view
// ============================================================
export function DorogaModuleView({
  module: mod,
  onLinkTheory,
  returnAnchor,
  onNextLesson,
}: {
  module: DorogaModule;
  onLinkTheory?: (link: LinkTheory, origin: { anchorId: string; cardTitle: string }) => void;
  // Ancla de retorno: al volver desde Teoría, abre la sub-tarjeta/sección
  // con este id y hace scroll a ella.
  returnAnchor?: string;
  // Al completar la checklist del mapa, el botón "Continuar" llama aquí
  // para navegar al урок siguiente (lo provee grammar-view).
  onNextLesson?: () => void;
}) {
  const { lang } = useLang();
  const loc = <T extends { es: string; en: string }>(x: T) => (lang === "es" ? x.es : x.en);

  // Checklist de skill (autoevaluación honesta, persistida por módulo).
  const { checked, toggle } = useSkillCheck(mod.id);
  const total = mod.subCards.length;
  const checkedCount = mod.subCards.filter((sc) => checked.has(sc.id)).length;
  const allDone = total > 0 && checkedCount === total;

  // Acordeón controlado: al montar, abre la tarjeta de retorno si su ancla
  // es el id de una sub-tarjeta; si no, abre la primera. El reset ante un
  // nuevo returnAnchor lo da el remount (la vista se desmonta al ir a
  // Teoría y se remonta al volver), así que no hace falta un effect con
  // setState.
  const firstId = mod.subCards[0]?.id;
  const [openId, setOpenId] = useState<string | undefined>(() => {
    if (returnAnchor && mod.subCards.some((s) => s.id === returnAnchor)) return returnAnchor;
    return firstId;
  });

  // Scroll suave a la sección/tarjeta de retorno (solo side-effect del DOM,
  // sin setState). Se retrasa un tick para esperar al montaje del contenido.
  useEffect(() => {
    if (!returnAnchor) return;
    const t = setTimeout(() => {
      const el = document.getElementById(returnAnchor);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 180);
    return () => clearTimeout(t);
  }, [returnAnchor]);

  return (
    <div className="space-y-6">
      {/* ---- Header / skill card ---- */}
      <ModuleHeader mod={mod} loc={loc} fase={FASE_LABEL[mod.fase]} checkedCount={checkedCount} total={total} />

      {/* ---- Sub-tarjetas de gramática pura ---- */}
      <section className="space-y-3">
        <SectionTitle
          icon={BookText}
          title={lang === "es" ? "Gramática por partes" : "Grammar by parts"}
          desc={lang === "es" ? "Cada pieza del урок: regla, porqué lógico, tabla, ejemplos y un micro-repaso de 6 ítems." : "Each piece of the lesson: rule, the why, table, examples and a 6-item micro-review."}
        />
        <Accordion
          type="single"
          value={openId}
          onValueChange={setOpenId}
          className="space-y-2"
        >
          {mod.subCards.map((sc) => (
            <SubCard key={sc.id} sc={sc} loc={loc} onLinkTheory={onLinkTheory} />
          ))}
        </Accordion>
      </section>

      {/* ---- Fórmulas · Речевые образцы ---- */}
      <section id="l7-formulas" className="space-y-3 scroll-mt-24">
        <SectionTitle
          icon={Sparkles}
          title={lang === "es" ? "Речевые образцы · patrones-fórmula" : "Speech patterns · formula cards"}
          desc={lang === "es" ? "Los patrones listos para usar que enseña este урок." : "The ready-to-use patterns this lesson teaches."}
        />
        <div className="grid gap-3 md:grid-cols-2">
          {mod.formulas.map((f, i) => (
            <FormulaCardView key={f.id} f={f} loc={loc} onLinkTheory={onLinkTheory} accent={FORMULA_ACCENTS[i % FORMULA_ACCENTS.length]} />
          ))}
        </div>
      </section>

      {/* ---- Síntesis ---- */}
      <SynthesisView mod={mod} loc={loc} />

      {/* ---- Ejercicios (bloques temáticos) ---- */}
      <ExerciseBlock mod={mod} loc={loc} />

      {/* ---- Test del урок · 35 preguntas progresivas (modo focus) ---- */}
      {mod.lessonTest && (
        <LessonTestBlock test={mod.lessonTest} lessonNum={mod.lesson} loc={loc} />
      )}

      {/* ---- Mapa de skill ---- */}
      <SkillMap mod={mod} loc={loc} checked={checked} toggle={toggle} checkedCount={checkedCount} total={total} allDone={allDone} onNextLesson={onNextLesson} />
    </div>
  );
}

// ============================================================
//  Skill checklist — autoevaluación honesta (persistida por módulo)
// ============================================================
const SKILLCHECK_KEY = "ru-doroga-skillcheck-v1";
function useSkillCheck(modId: string) {
  const [checked, setChecked] = useState<Set<string>>(new Set());
  useEffect(() => {
    try {
      const raw = localStorage.getItem(SKILLCHECK_KEY);
      if (raw) {
        const all = JSON.parse(raw) as Record<string, string[]>;
        setChecked(new Set(all[modId] ?? []));
      } else {
        setChecked(new Set());
      }
    } catch {
      setChecked(new Set());
    }
  }, [modId]);
  const toggle = (id: string) =>
    setChecked((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      try {
        const raw = localStorage.getItem(SKILLCHECK_KEY);
        const all = raw ? (JSON.parse(raw) as Record<string, string[]>) : {};
        all[modId] = [...next];
        localStorage.setItem(SKILLCHECK_KEY, JSON.stringify(all));
      } catch {}
      return next;
    });
  return { checked, toggle };
}

// ============================================================
//  Header
// ============================================================
function ModuleHeader({
  mod,
  loc,
  fase,
  checkedCount,
  total,
}: {
  mod: DorogaModule;
  loc: (x: { es: string; en: string }) => string;
  fase: { es: string; en: string };
  checkedCount: number;
  total: number;
}) {
  const { lang } = useLang();
  const [showDetail, setShowDetail] = useState(false);
  return (
    <Card className="overflow-hidden border-amber-500/20 bg-amber-500/[0.04]">
      <div className="h-1.5 bg-gradient-to-r from-amber-400 via-amber-500 to-rose-400" />
      <CardContent className="pt-6 space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <Badge className="bg-amber-500/15 text-amber-300 border-amber-500/30">
            {/* El número de libro sale del módulo: antes decía «1» también en los libros 2 y 3. */}
            {lang === "es" ? `Дорога в Россию ${mod.book} · Урок` : `Дорога в Россию ${mod.book} · Lesson`} {mod.lesson}
          </Badge>
          <Badge variant="outline" className="border-white/10 text-zinc-300">
            {lang === "es" ? fase.es : fase.en}
          </Badge>
          {mod.requires.length > 0 && (
            <Badge variant="outline" className="border-white/10 text-zinc-400">
              {lang === "es" ? "Requiere: " : "Requires: "}
              {mod.requires.join(", ")}
            </Badge>
          )}
        </div>
        <h2 className="font-serif text-2xl font-bold text-gradient-light">{mod.urokTitleRu}</h2>
        <p className="font-serif text-lg text-zinc-200">{mod.urokTitleEs}</p>
        <div className="rounded-lg border border-amber-500/15 bg-amber-500/[0.06] p-3">
          <div className="flex items-center gap-2">
            <Trophy className="h-4 w-4 text-amber-400 shrink-0" />
            <div className="flex-1 min-w-0">
              <div className="flex items-baseline justify-between gap-2">
                <div className="text-[10px] uppercase tracking-wide text-amber-300 font-semibold">
                  {lang === "es" ? "Skill que adquirís" : "Skill you gain"}
                </div>
                <div className="text-[11px] text-zinc-300 tabular-nums">
                  {checkedCount}/{total}
                </div>
              </div>
              <div className="mt-1.5 h-1.5 rounded-full bg-white/[0.08] overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-amber-400 to-rose-400 transition-all duration-500"
                  style={{ width: `${total > 0 ? (checkedCount / total) * 100 : 0}%` }}
                />
              </div>
              <div className="text-[10px] text-zinc-500 mt-1">
                {lang === "es"
                  ? "Marcá cada habilidad en el mapa al final del урок."
                  : "Tick each skill in the map at the end of the lesson."}
              </div>
            </div>
          </div>
          {/* Objetivos del урок (detalle plegable: lista concisa de metas) */}
          <div className="mt-2.5 pt-2.5 border-t border-amber-500/15">
            <button
              type="button"
              onClick={() => setShowDetail((v) => !v)}
              className="tap-area text-[11px] text-zinc-300 hover:text-amber-300 inline-flex items-center gap-1"
            >
              <ChevronRight className={"h-3 w-3 transition-transform " + (showDetail ? "rotate-90" : "")} />
              {lang === "es" ? "Objetivos del урок" : "Lesson objectives"}
            </button>
            {showDetail && (
              <ul className="mt-2 space-y-1">
                {loc(mod.skill).split("\n").map((line, i) => (
                  <li key={i} className="text-xs text-zinc-300 leading-relaxed flex gap-1.5">
                    <span className="text-amber-400 mt-px shrink-0">•</span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

// ============================================================
//  Section title
// ============================================================
function SectionTitle({
  icon: Icon,
  title,
  desc,
}: {
  icon: React.ElementType;
  title: string;
  desc: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <div className="mt-0.5 h-8 w-8 rounded-lg bg-white/[0.04] border border-white/10 flex items-center justify-center shrink-0">
        <Icon className="h-4 w-4 text-amber-400" />
      </div>
      <div>
        <h3 className="font-serif text-lg font-bold text-zinc-100">{title}</h3>
        <p className="text-xs text-zinc-500">{desc}</p>
      </div>
    </div>
  );
}

// ============================================================
//  Sub-card (grammar pure) with micro-check + deep link
// ============================================================
function SubCard({
  sc,
  loc,
  onLinkTheory,
}: {
  sc: GrammarSubCard;
  loc: (x: { es: string; en: string }) => string;
  onLinkTheory?: (link: LinkTheory, origin: { anchorId: string; cardTitle: string }) => void;
}) {
  const { lang } = useLang();
  return (
    <AccordionItem
      value={sc.id}
      id={sc.id}
      className="border border-white/10 rounded-xl bg-white/[0.02] overflow-hidden scroll-mt-24"
    >
      <AccordionTrigger className="px-4 py-3 hover:no-underline hover:bg-white/[0.02]">
        <div className="flex items-center gap-3 text-left">
          <span className="font-serif text-base font-semibold text-zinc-100">{loc(sc.title)}</span>
        </div>
      </AccordionTrigger>
      <AccordionContent className="px-4 pb-4 space-y-4">
        {/* regla */}
        <div>
          <div className="text-[10px] uppercase tracking-wide text-amber-300 font-semibold mb-1.5">
            {lang === "es" ? "Regla" : "Rule"}
          </div>
          {sc.ruleStructured ? (
            <div className="space-y-2.5">
              <p className="text-[13px] text-zinc-100 leading-relaxed font-medium">
                {loc(sc.ruleStructured.lead)}
              </p>
              <div className="grid gap-1.5">
                {sc.ruleStructured.points.map((pt, i) => (
                  <div
                    key={i}
                    className="flex flex-col gap-1.5 rounded-lg border border-white/[0.06] bg-white/[0.02] px-2.5 py-1.5 sm:flex-row sm:items-start sm:gap-2.5"
                  >
                    {/* Móvil: la etiqueta va encima y puede partir en varias líneas (en B2
                        hay etiquetas-regla de 60+ caracteres; con nowrap se cortaban). */}
                    <span className="self-start whitespace-normal text-left rounded-md bg-amber-500/15 text-amber-200 border border-amber-500/25 px-2 py-0.5 text-[11px] font-semibold leading-relaxed sm:shrink-0 sm:whitespace-nowrap">
                      {loc(pt.tag)}
                    </span>
                    <span className="text-[12.5px] text-zinc-300 leading-relaxed">{loc(pt.text)}</span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <p className="text-sm text-zinc-200 leading-relaxed">{loc(sc.rule)}</p>
          )}
        </div>
        {/* porqué */}
        <div className="rounded-lg border border-sky-500/15 bg-sky-500/[0.05] p-3">
          <div className="flex items-start gap-2">
            <Lightbulb className="h-4 w-4 mt-0.5 text-sky-400 shrink-0" />
            <div className="min-w-0 flex-1">
              <div className="text-[10px] uppercase tracking-wide text-sky-300 font-semibold">
                {lang === "es" ? "Por qué (la lógica)" : "Why (the logic)"}
              </div>
              {sc.whyStructured ? (
                <div className="mt-1 space-y-2.5">
                  <p className="text-[13px] text-zinc-100 leading-relaxed font-medium">
                    {loc(sc.whyStructured.lead)}
                  </p>
                  <div className="grid gap-1.5">
                    {sc.whyStructured.points.map((pt, i) => (
                      <div
                        key={i}
                        className="flex flex-col gap-1.5 rounded-lg border border-sky-500/15 bg-sky-500/[0.04] px-2.5 py-1.5 sm:flex-row sm:items-start sm:gap-2.5"
                      >
                        <span className="self-start whitespace-normal text-left rounded-md bg-sky-500/15 text-sky-200 border border-sky-500/25 px-2 py-0.5 text-[11px] font-semibold leading-relaxed sm:shrink-0 sm:whitespace-nowrap">
                          {loc(pt.tag)}
                        </span>
                        <span className="text-[12.5px] text-zinc-300 leading-relaxed">{loc(pt.text)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <p className="text-sm text-zinc-200 mt-0.5 leading-relaxed whitespace-pre-line">{loc(sc.why)}</p>
              )}
            </div>
          </div>
        </div>
        {/* tabla */}
        {sc.table && <GrammarTableView table={sc.table} loc={loc} />}
        {/* ejemplos */}
        <div>
          <div className="text-[10px] uppercase tracking-wide text-zinc-500 font-semibold mb-2">
            {lang === "es" ? "Ejemplos" : "Examples"}
          </div>
          <div className="space-y-1.5">
            {sc.examples.map((ex, i) => (
              <ExampleLine key={i} ex={ex} loc={loc} />
            ))}
          </div>
        </div>
        {/* micro-check */}
        <MicroCheck items={sc.microCheck} loc={loc} />
        {/* link a teoría (solo si existe: la tarjeta no re-explica lo que la teoría sí) */}
        {sc.linkTheory && (
          <Button
            variant="outline"
            size="sm"
            onClick={() => onLinkTheory?.(sc.linkTheory!, { anchorId: sc.id, cardTitle: loc(sc.title) })}
            className="h-auto py-2 max-w-full whitespace-normal text-left gap-1.5 border-amber-500/30 text-amber-300 hover:bg-amber-500/10 hover:text-amber-200"
          >
            <Link2 className="h-3.5 w-3.5 shrink-0" />
            {loc(sc.linkTheory.label)}
          </Button>
        )}
      </AccordionContent>
    </AccordionItem>
  );
}

function GrammarTableView({
  table,
  loc,
}: {
  table: NonNullable<GrammarSubCard["table"]>;
  loc: (x: { es: string; en: string }) => string;
}) {
  return (
    <div className="rounded-lg border border-white/10 overflow-hidden">
      <div className="px-3 py-1.5 bg-white/[0.03] text-[11px] text-zinc-400">{loc(table.caption)}</div>
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="border-white/10 hover:bg-transparent">
              {table.headers.map((h, i) => (
                <TableHead key={i} className="text-zinc-400 text-xs font-semibold">{loc(h)}</TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {table.rows.map((row, i) => (
              <TableRow key={i} className="border-white/[0.06]">
                <TableCell className="text-zinc-300 text-xs font-medium">{loc(row.label)}</TableCell>
                {row.cells.map((c, j) => (
                  <TableCell key={j} className="font-serif text-zinc-100 text-sm">{c}</TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

function ExampleLine({
  ex,
  loc,
}: {
  ex: Example;
  loc: (x: { es: string; en: string }) => string;
}) {
  return (
    <div className="flex items-center gap-2 rounded-md bg-white/[0.02] border border-white/[0.06] px-3 py-1.5">
      <PlayButton text={ex.ru} className="shrink-0" />
      <div className="min-w-0">
        <div className="font-serif text-sm text-zinc-100">{ex.ru}</div>
        <div className="text-[11px] text-zinc-500">{loc(ex)}</div>
      </div>
    </div>
  );
}

// ============================================================
//  Justification (lo que se ve al responder: qué pasó, la regla, el ojo)
// ============================================================
// Una justificación puede traer varias líneas separadas por salto de línea.
// La que empieza por una etiqueta («Regla:», «Así se ve:», «Ojo:») sale con la
// etiqueta en negrita, para que la estructura se lea de un vistazo. Sin saltos
// de línea se pinta igual que un texto plano.
const JUST_LABEL = /^(Regla|Así se ve|Ojo|Ejemplo|Rule|Like this|Watch out|Example):/;

function Justification({ text }: { text: string }) {
  const lines = text.split("\n");
  return (
    <>
      {lines.map((line, i) => {
        const m = line.match(JUST_LABEL);
        return (
          <span key={i} className={lines.length > 1 ? "block" : undefined}>
            {m ? (
              <>
                <span className="font-semibold">{m[1]}:</span>
                {line.slice(m[0].length)}
              </>
            ) : (
              line
            )}
          </span>
        );
      })}
    </>
  );
}

// Línea «qué pasó»: la opción elegida (o la palabra señalada) cuando no es la
// correcta. Va antes de la regla, así la justificación empieza por lo que hizo
// el alumno y no solo por la teoría.
function PickedLine({ picked, verb = "elegir" }: { picked: string; verb?: "elegir" | "señalar" }) {
  const { lang } = useLang();
  return (
    <p className="text-xs text-rose-300">
      {lang === "es" ? (verb === "elegir" ? "Elegiste" : "Señalaste") : (verb === "elegir" ? "You chose" : "You marked")}{" "}
      {lang === "es" ? "«" : "'"}
      <span className="font-serif">{picked}</span>
      {lang === "es" ? "»." : "'."}
    </p>
  );
}

// ============================================================
//  Micro-check (repaso constante, 6 ítems; opciones mezcladas)
// ============================================================
function MicroCheck({
  items,
  loc,
}: {
  items: MicroCheckItem[];
  loc: (x: { es: string; en: string }) => string;
}) {
  const { lang } = useLang();
  return (
    <div className="rounded-lg border border-emerald-500/15 bg-emerald-500/[0.04] p-3 space-y-3">
      <div className="text-[10px] uppercase tracking-wide text-emerald-300 font-semibold flex items-center gap-1.5">
        {lang === "es" ? "Micro-repaso" : "Micro-review"}
        <span className="text-zinc-500 font-normal normal-case tracking-normal">· {items.length} {lang === "es" ? "ítems" : "items"}</span>
      </div>
      {items.map((it, i) => (
        <MicroCheckItemView key={i} item={it} loc={loc} />
      ))}
    </div>
  );
}

function MicroCheckItemView({
  item,
  loc,
}: {
  item: MicroCheckItem;
  loc: (x: { es: string; en: string }) => string;
}) {
  // Mezclar las opciones una vez por montaje; el valor correcto es
  // `item.answer` (string), así la posición correcta nunca es fija.
  const [opts] = useState(() => shuffleOptions(item.options));
  const [picked, setPicked] = useState<string | null>(null);
  const done = picked !== null;
  const correct = picked === item.answer;
  return (
    <div className="space-y-1.5">
      <div className="text-xs text-zinc-300">{loc(item.prompt)}</div>
      <div className="font-serif text-sm text-zinc-100">{item.ru}</div>
      <div className="flex flex-wrap gap-1.5">
        {opts.map((opt) => {
          const isAnswer = opt === item.answer;
          const isPicked = opt === picked;
          return (
            <button
              key={opt}
              disabled={done}
              onClick={() => setPicked(opt)}
              className={cn(
                "rounded-md px-2.5 py-1 text-sm font-serif border transition-colors",
                !done && "border-white/10 bg-white/[0.03] text-zinc-200 hover:border-amber-500/30 hover:bg-amber-500/10",
                done && isAnswer && "border-emerald-500/40 bg-emerald-500/15 text-emerald-200",
                done && isPicked && !isAnswer && "border-rose-500/40 bg-rose-500/15 text-rose-200",
                done && !isAnswer && !isPicked && "border-white/10 bg-white/[0.02] text-zinc-500"
              )}
            >
              {opt}
            </button>
          );
        })}
      </div>
      {done && (
        <div className="space-y-1.5">
          {/* Qué pasó: la opción elegida cuando no es la correcta */}
          {!correct && picked !== null && <PickedLine picked={picked} />}
          {/* Veredicto + explicación */}
          <div className={cn("flex items-start gap-1.5 text-xs", correct ? "text-emerald-300" : "text-rose-300")}>
            {correct ? <CheckCircle2 className="h-3.5 w-3.5 mt-0.5 shrink-0" /> : <XCircle className="h-3.5 w-3.5 mt-0.5 shrink-0" />}
            <span><Justification text={loc(item.explanation)} /></span>
          </div>
          {/* Trampa ligera (tarea 7): nota aparte con icono Lightbulb */}
          {item.trap && (
            <div className="flex items-start gap-1.5 text-xs rounded-md border border-amber-500/20 bg-amber-500/[0.06] px-2 py-1.5">
              <Lightbulb className="h-3.5 w-3.5 mt-0.5 shrink-0 text-amber-300" />
              <span className="text-amber-200/90 leading-relaxed"><Justification text={loc(item.trap)} /></span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ============================================================
//  Formula card (Речевые образцы) con acento de color
// ============================================================
function FormulaCardView({
  f,
  loc,
  onLinkTheory,
  accent,
}: {
  f: FormulaCard;
  loc: (x: { es: string; en: string }) => string;
  onLinkTheory?: (link: LinkTheory, origin: { anchorId: string; cardTitle: string }) => void;
  accent: typeof FORMULA_ACCENTS[number];
}) {
  return (
    <Card className={cn("border bg-white/[0.02] overflow-hidden", accent.ring)}>
      <div className={cn("h-1 bg-gradient-to-r", accent.bar)} />
      <CardHeader className="pb-2">
        <CardTitle className={cn("text-sm font-serif", accent.text)}>{loc(f.title)}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2.5">
        <div className={cn("rounded-md border px-3 py-2", accent.chipBg, accent.chipBorder)}>
          <div className={cn("font-serif text-sm", accent.patternText)}>{f.patternRu}</div>
          <div className="text-[11px] text-zinc-400 mt-0.5">{loc(f.pattern)}</div>
        </div>
        <div className="flex flex-wrap gap-1">
          {f.slots.map((s, i) => (
            // `whitespace-normal`: las etiquetas de rol son a veces una frase larga y el
            // Badge (nowrap + tarjeta con overflow-hidden) la cortaba en móvil.
            <Badge key={i} variant="outline" className={cn("h-auto max-w-full whitespace-normal text-left text-[10px]", accent.chipBorder, accent.text, accent.chipBg)}>{loc(s)}</Badge>
          ))}
        </div>
        <div className="space-y-1">
          {f.examples.map((ex, i) => (
            <ExampleLine key={i} ex={ex} loc={loc} />
          ))}
        </div>
        {f.linkTheory && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onLinkTheory?.(f.linkTheory!, { anchorId: "l7-formulas", cardTitle: loc(f.title) })}
            className={cn("h-auto py-2 max-w-full whitespace-normal text-left gap-1.5 px-2 hover:bg-white/[0.04]", accent.text)}
          >
            <Link2 className="h-3.5 w-3.5 shrink-0" />
            {loc(f.linkTheory.label)}
          </Button>
        )}
      </CardContent>
    </Card>
  );
}

// ============================================================
//  Synthesis · diagrama de flujo visual + cadenas de ensamblaje
// ============================================================
function SynthesisView({
  mod,
  loc,
}: {
  mod: DorogaModule;
  loc: (x: { es: string; en: string }) => string;
}) {
  const { lang } = useLang();
  const s = mod.synthesis;
  return (
    <section className="space-y-3">
      <SectionTitle
        icon={Layers}
        title={lang === "es" ? "Урок completo · síntesis" : "Lesson as a whole · synthesis"}
        desc={lang === "es" ? "Cómo se entrelazan sustantivos, verbos y conectores de esta lección." : "How nouns, verbs and connectors of this lesson interweave."}
      />
      <Card className="border-rose-500/15 bg-rose-500/[0.03]">
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-serif text-zinc-100">{loc(s.title)}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          {/* párrafos */}
          {s.paragraphs.map((p, i) => (
            <p key={i} className="text-sm text-zinc-300 leading-relaxed">{loc(p)}</p>
          ))}

          {/* Algoritmo de decisión (5 pasos numerados con ramas y validación) — tarea 3 */}
          {s.algorithm && (
            <AlgorithmBlock algorithm={s.algorithm} loc={loc} />
          )}

          {/* Diagrama de ensamblaje en dos bloques — tarea 4.
              Si formulaBlock está presente lo usamos (Bloque A sin ejemplo +
              mensaje + Bloque B con ejemplo coloreado). Si no, caemos al
              pipeline legacy flowStages + flowNote. */}
          {s.formulaBlock ? (
            <FormulaBlockView block={s.formulaBlock} loc={loc} />
          ) : s.flowStages && s.flowStages.length > 0 ? (
            <div className="rounded-lg border border-white/10 bg-white/[0.02] p-4">
              <div className="text-[10px] uppercase tracking-wide text-zinc-500 font-semibold mb-3 flex items-center gap-1.5">
                <Layers className="h-3.5 w-3.5" />
                {lang === "es" ? "Diagrama de ensamblaje · cómo encajan las piezas" : "Assembly diagram · how the pieces fit"}
              </div>
              <div className="flex flex-col md:flex-row md:items-stretch gap-2">
                {s.flowStages.map((st, i) => (
                  <FlowStageBlock key={st.id} st={st} loc={loc} index={i} isLast={i === s.flowStages!.length - 1} />
                ))}
              </div>
              {s.flowNote && <p className="text-[11px] text-zinc-500 mt-3 leading-relaxed">{loc(s.flowNote)}</p>}
            </div>
          ) : null}

          {/* cadenas de ensamblaje por nivel de dificultad (básico/medio/avanzado) — tarea 5 */}
          <div className="space-y-3">
            <div className="text-[10px] uppercase tracking-wide text-zinc-500 font-semibold flex items-center gap-1.5">
              <ArrowRight className="h-3.5 w-3.5" />
              {lang === "es" ? "Cadenas de ensamblaje · 3 niveles" : "Assembly chains · 3 levels"}
            </div>
            {s.buildChains.map((chain, ci) => (
              <ChainBlock key={chain.id} chain={chain} loc={loc} index={ci} />
            ))}
          </div>
        </CardContent>
      </Card>
    </section>
  );
}

// ============================================================
//  Algorithm block · decisión numerada de 5 pasos con ramas y validación
// ============================================================
function AlgorithmBlock({
  algorithm,
  loc,
}: {
  algorithm: Algorithm;
  loc: (x: { es: string; en: string }) => string;
}) {
  return (
    <div className="rounded-lg border border-amber-500/20 bg-amber-500/[0.03] p-4">
      <div className="flex items-center gap-1.5 mb-1">
        <Sigma className="h-4 w-4 text-amber-300 shrink-0" />
        {/* `min-w-0 break-words`: títulos con tokens largos sin espacios
            («¿causa/consecuencia/propósito?») no encogen como ítem flex y desbordaban en móvil. */}
        <span className="min-w-0 break-words text-sm font-serif font-semibold text-amber-100">{loc(algorithm.title)}</span>
      </div>
      <p className="text-[11px] text-zinc-400 leading-relaxed mb-3">{loc(algorithm.intro)}</p>
      <div className="space-y-2.5">
        {algorithm.steps.map((step, i) => (
          <AlgorithmStepBlock
            key={step.id}
            step={step}
            loc={loc}
            isLast={i === algorithm.steps.length - 1}
          />
        ))}
      </div>
    </div>
  );
}

function AlgorithmStepBlock({
  step,
  loc,
  isLast,
}: {
  step: AlgorithmStep;
  loc: (x: { es: string; en: string }) => string;
  isLast: boolean;
}) {
  return (
    <div className="relative pl-9">
      {/* Línea conectora vertical hacia el siguiente paso */}
      {!isLast && (
        <span className="absolute left-[15px] top-7 bottom-0 w-px bg-amber-500/20" />
      )}
      {/* Nodo numerado */}
      <span className="absolute left-0 top-0 inline-flex items-center justify-center h-7 w-7 rounded-full border border-amber-500/40 bg-amber-500/15 text-amber-200 text-xs font-bold">
        {step.num}
      </span>
      <div className="rounded-md border border-white/10 bg-white/[0.02] p-2.5">
        {/* Pregunta */}
        <div className="text-sm font-semibold text-zinc-100 flex items-start gap-1.5">
          <ListOrdered className="h-3.5 w-3.5 mt-0.5 text-amber-300 shrink-0" />
          <span>{loc(step.question)}</span>
        </div>
        {/* Guía */}
        <p className="text-[11px] text-zinc-400 leading-relaxed mt-1">{loc(step.guidance)}</p>
        {/* Ramas condicionales */}
        {step.branches && step.branches.length > 0 && (
          <div className="mt-2 space-y-1">
            {step.branches.map((b) => (
              <AlgorithmBranchBlock key={b.id} branch={b} loc={loc} />
            ))}
          </div>
        )}
        {/* Validación */}
        <div className="mt-2 flex items-start gap-1.5 rounded bg-emerald-500/[0.08] border border-emerald-500/20 px-2 py-1">
          <CheckCircle2 className="h-3.5 w-3.5 mt-0.5 text-emerald-300 shrink-0" />
          <span className="text-[11px] text-emerald-200/90 leading-relaxed">{loc(step.validation)}</span>
        </div>
      </div>
    </div>
  );
}

function AlgorithmBranchBlock({
  branch,
  loc,
}: {
  branch: AlgorithmBranch;
  loc: (x: { es: string; en: string }) => string;
}) {
  return (
    <div className="flex items-start gap-1.5 text-[11px]">
      <GitBranch className="h-3.5 w-3.5 mt-0.5 text-sky-300 shrink-0" />
      <div className="min-w-0">
        <span className="font-medium text-sky-200">{loc(branch.label)}</span>
        <span className="text-zinc-500"> — {loc(branch.leadsTo)}</span>
      </div>
    </div>
  );
}

// ============================================================
//  Formula block · Bloque A (fórmula coloreada sin ejemplo) +
//  mensaje + Bloque B (ejemplo coloreado)
// ============================================================
function FormulaBlockView({
  block,
  loc,
}: {
  block: FormulaBlock;
  loc: (x: { es: string; en: string }) => string;
}) {
  return (
    <div className="space-y-3">
      {/* ── Bloque A: fórmula coloreada, SIN ejemplo ── */}
      <div className="rounded-lg border border-white/10 bg-white/[0.02] p-4">
        <div className="text-[10px] uppercase tracking-wide text-zinc-500 font-semibold mb-3 flex items-center gap-1.5">
          <Layers className="h-3.5 w-3.5" />
          {lang_es(loc) ? "Bloque A · fórmula de ensamblaje (solo roles)" : "Block A · assembly formula (roles only)"}
        </div>
        <div className="flex flex-wrap items-stretch gap-1.5">
          {block.slots.map((slot, i) => (
            <FormulaSlotChip key={i} slot={slot} loc={loc} />
          ))}
        </div>
      </div>

      {/* ── Mensaje intermedio ── */}
      <div className="rounded-md border-l-2 border-amber-500/40 bg-amber-500/[0.05] px-3 py-2">
        <p className="text-[12px] text-zinc-300 leading-relaxed">{loc(block.message)}</p>
      </div>

      {/* ── Bloque B: ejemplo coloreado que rellena la fórmula ── */}
      <div className="rounded-lg border border-white/10 bg-white/[0.02] p-4">
        <div className="text-[10px] uppercase tracking-wide text-zinc-500 font-semibold mb-3 flex items-center gap-1.5">
          <ArrowRight className="h-3.5 w-3.5" />
          {lang_es(loc) ? "Bloque B · ejemplo coloreado" : "Block B · colored example"}
        </div>
        {/* Piezas coloreadas en flujo */}
        <div className="flex flex-wrap items-center gap-1.5 mb-2">
          {block.example.map((piece, i) => (
            <FormulaPieceChip key={i} piece={piece} loc={loc} />
          ))}
        </div>
        <p className="text-[11px] text-zinc-400 italic leading-relaxed">{loc(block.exampleGloss)}</p>
        {/* Leyenda de colores por rol */}
        <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1 pt-2 border-t border-white/5">
          {(Object.keys(ROLE_TONE) as GrammarRole[]).map((r) => {
            const t = TONE_CLS[ROLE_TONE[r]];
            return (
              <span key={r} className="inline-flex items-center gap-1 text-[10px] text-zinc-500">
                <span className={cn("h-2 w-2 rounded-full", t.dot)} />
                {roleLabel(r, lang_es(loc))}
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function FormulaSlotChip({
  slot,
  loc,
}: {
  slot: FormulaSlot;
  loc: (x: { es: string; en: string }) => string;
}) {
  const tone = TONE_CLS[ROLE_TONE[slot.role]];
  return (
    <>
      {slot.symbol && (
        <span className="self-center text-zinc-500 text-sm font-semibold px-0.5">{slot.symbol}</span>
      )}
      <div className={cn("rounded-md border px-2.5 py-1.5 min-w-[80px] flex flex-col gap-0.5", tone.bg, tone.border)}>
        <div className="flex items-center gap-1">
          <span className={cn("h-1.5 w-1.5 rounded-full", tone.dot)} />
          <span className={cn("text-[9px] uppercase tracking-wide font-semibold", tone.text)}>{roleLabel(slot.role, lang_es(loc))}</span>
        </div>
        <span className="text-[11px] text-zinc-300 font-medium leading-tight">{loc(slot.label)}</span>
      </div>
    </>
  );
}

function FormulaPieceChip({
  piece,
  loc,
}: {
  piece: FormulaPiece;
  loc: (x: { es: string; en: string }) => string;
}) {
  const tone = TONE_CLS[ROLE_TONE[piece.role]];
  return (
    <div className={cn("rounded-md border px-2 py-1 flex flex-col gap-0.5", tone.bg, tone.border)}>
      <span className="font-serif text-sm text-zinc-50 leading-tight">{piece.ru}</span>
      <span className="text-[10px] italic text-zinc-500 leading-tight">{loc(piece.gloss)}</span>
    </div>
  );
}

// Helpers locales para FormulaBlockView
function lang_es(loc: (x: { es: string; en: string }) => string): boolean {
  // loc ya devuelva la cadena correcta según idioma; usamos useLang en su lugar.
  // Pero estos helpers se llaman fuera de hooks, así que leemos el idioma via
  // un truco: comprobamos si loc({"es":"es","en":"en"}) === "es".
  return loc({ es: "es", en: "en" }) === "es";
}

function roleLabel(role: GrammarRole, isEs: boolean): string {
  switch (role) {
    case "noun":      return isEs ? "Sustantivo"    : "Noun";
    case "adj":       return isEs ? "Adjetivo"      : "Adjective";
    case "dem":       return isEs ? "Demostrativo"  : "Demonstrative";
    case "verb":      return isEs ? "Verbo"         : "Verb";
    case "connector": return isEs ? "Conector"      : "Connector";
    case "pron":      return isEs ? "Pronombre"     : "Pronoun";
    case "num":       return isEs ? "Numeral"       : "Numeral";
    case "prep":      return isEs ? "Preposición"   : "Preposition";
    case "adv":       return isEs ? "Adverbio"      : "Adverb";
  }
}

function FlowStageBlock({
  st,
  loc,
  index,
  isLast,
}: {
  st: FlowStage;
  loc: (x: { es: string; en: string }) => string;
  index: number;
  isLast: boolean;
}) {
  const tone = TONE_CLS[st.tone];
  return (
    <>
      <div className={cn("flex-1 min-w-[160px] rounded-lg border p-3 flex flex-col gap-1.5", tone.bg, tone.border)}>
        <div className="flex items-center gap-2">
          <span className={cn("h-2 w-2 rounded-full", tone.dot)} />
          <span className={cn("text-[10px] uppercase tracking-wide font-semibold", tone.text)}>{loc(st.role)}</span>
        </div>
        <div className="font-serif text-base text-zinc-50 leading-tight">{st.ru}</div>
        <div className="text-[11px] text-zinc-400 italic">{loc(st.gloss)}</div>
        {st.note && <div className="text-[11px] text-zinc-500 leading-relaxed mt-1">{loc(st.note)}</div>}
      </div>
      {!isLast && (
        <div className="flex items-center justify-center text-zinc-600 shrink-0 md:rotate-0 rotate-90">
          <ArrowRight className="h-4 w-4" />
        </div>
      )}
    </>
  );
}

function ChainBlock({
  chain,
  loc,
  index,
}: {
  chain: BuildChain;
  loc: (x: { es: string; en: string }) => string;
  index: number;
}) {
  const { lang } = useLang();
  // Nivel de dificultad (tarea 5). Si la cadena no trae level, caemos a
  // "basic" por defecto y al tono legacy por índice.
  const level: DifficultyLevel = (chain as BuildChain & { level?: DifficultyLevel }).level ?? "basic";
  const diff = DIFFICULTY_CLS[level];
  const chainTones = Object.keys(TONE_CLS) as Tone[];
  const tone = TONE_CLS[chainTones[index % chainTones.length]];
  return (
    <div className={cn("rounded-lg border p-3", diff ? cn("bg-white/[0.02]", diff.border) : cn(tone.bg, tone.border))}>
      <div className="text-xs font-semibold mb-2 flex items-center gap-2 flex-wrap">
        {/* Badge de nivel de dificultad */}
        {diff && (
          <span className={cn("inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide", diff.badge)}>
            <span className={cn("h-1.5 w-1.5 rounded-full bg-current")} />
            {lang === "es" ? diff.labelEs : diff.labelEn}
          </span>
        )}
        <span className={cn(diff ? diff.text : tone.text, "flex-1 min-w-0")}>{loc(chain.title)}</span>
      </div>
      <div className="flex flex-col gap-1.5">
        {chain.steps.map((step, i) => (
          <div key={i} className="flex items-start gap-2">
            <span className={cn("h-5 w-5 rounded-full border text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5", diff ? cn(diff.border, "bg-white/[0.02]", diff.text) : cn(tone.border, tone.bg, tone.text))}>
              {i + 1}
            </span>
            <div className="flex-1 min-w-0">
              <span className="font-serif text-sm text-zinc-100">{step.ru}</span>
              <span className="text-[11px] text-zinc-500"> — {lang === "es" ? step.es : step.en}</span>
            </div>
          </div>
        ))}
      </div>
      {/* Ejemplo coloreado estilo Bloque B: la frase final descompuesta
          en piezas con su rol gramatical y color. */}
      {chain.coloredExample && chain.coloredExample.length > 0 && (
        <div className="mt-3 pt-3 border-t border-white/5">
          <div className="text-[9px] uppercase tracking-wide text-zinc-500 font-semibold mb-2 flex items-center gap-1.5">
            <ArrowRight className="h-3 w-3" />
            {lang_es(loc) ? "Ejemplo coloreado" : "Colored example"}
          </div>
          <div className="flex flex-wrap items-center gap-1.5 mb-2">
            {chain.coloredExample.map((piece, i) => (
              <FormulaPieceChip key={i} piece={piece} loc={loc} />
            ))}
          </div>
          {chain.coloredExampleGloss && (
            <p className="text-[11px] text-zinc-400 italic leading-relaxed">{loc(chain.coloredExampleGloss)}</p>
          )}
        </div>
      )}
    </div>
  );
}

// ============================================================
//  Lesson test block · 35 preguntas progresivas, solo escritura, modo focus
//  (cierra el piloto). Al entrar al test, un overlay fijo con backdrop-blur
//  nubla el resto del contenido para impedir hacer trampa. No se muestran
//  las respuestas durante el test; al final se entrega un diagnóstico con
//  puntaje, áreas a reforzar (por categoría) y correcciones por error.
// ============================================================
const TEST_DIFF_CLS: Record<ReviewDifficulty, { labelEs: string; labelEn: string; badge: string; text: string }> = {
  easy:   { labelEs: "Fácil",    labelEn: "Easy",   badge: "bg-emerald-500/15 text-emerald-200 border-emerald-500/30", text: "text-emerald-200" },
  medium: { labelEs: "Medio",    labelEn: "Medium", badge: "bg-sky-500/15 text-sky-200 border-sky-500/30",          text: "text-sky-200" },
  hard:   { labelEs: "Avanzado", labelEn: "Hard",   badge: "bg-rose-500/15 text-rose-200 border-rose-500/30",        text: "text-rose-200" },
};

const TEST_CATEGORY_CLS: Record<TestCategory, { labelEs: string; labelEn: string; badge: string }> = {
  adj:          { labelEs: "Adjetivos",      labelEn: "Adjectives",   badge: "bg-amber-500/15 text-amber-200 border-amber-500/25" },
  dem:          { labelEs: "Demostrativos",  labelEn: "Demonstratives",badge: "bg-emerald-500/15 text-emerald-200 border-emerald-500/25" },
  like:         { labelEs: "Gusto",          labelEn: "Liking",        badge: "bg-rose-500/15 text-rose-200 border-rose-500/25" },
  price:        { labelEs: "Precio",         labelEn: "Price",         badge: "bg-violet-500/15 text-violet-200 border-violet-500/25" },
  connector:    { labelEs: "Conectores",     labelEn: "Connectors",    badge: "bg-sky-500/15 text-sky-200 border-sky-500/25" },
  spelling:     { labelEs: "Ortografía",     labelEn: "Spelling",      badge: "bg-pink-500/15 text-pink-200 border-pink-500/25" },
  order:        { labelEs: "Orden",          labelEn: "Order",         badge: "bg-cyan-500/15 text-cyan-200 border-cyan-500/25" },
  conjugation:  { labelEs: "Conjugación",    labelEn: "Conjugation",   badge: "bg-indigo-500/15 text-indigo-200 border-indigo-500/25" },
  acc:          { labelEs: "Acusativo",      labelEn: "Accusative",    badge: "bg-orange-500/15 text-orange-200 border-orange-500/25" },
  sya:          { labelEs: "Reflexivos -СЯ", labelEn: "Reflexive -СЯ", badge: "bg-teal-500/15 text-teal-200 border-teal-500/25" },
  neg:          { labelEs: "Negación",       labelEn: "Negation",      badge: "bg-red-500/15 text-red-200 border-red-500/25" },
  love:         { labelEs: "Любить + inf.",  labelEn: "Любить + inf.", badge: "bg-fuchsia-500/15 text-fuchsia-200 border-fuchsia-500/25" },
  modal:        { labelEs: "Modalidad",      labelEn: "Modality",      badge: "bg-lime-500/15 text-lime-200 border-lime-500/25" },
  // ---- Урок 9 ----
  past:         { labelEs: "Pasado",         labelEn: "Past",          badge: "bg-amber-500/15 text-amber-200 border-amber-500/25" },
  motion:       { labelEs: "Movimiento",     labelEn: "Motion",        badge: "bg-teal-500/15 text-teal-200 border-teal-500/25" },
  dir:          { labelEs: "Dirección",      labelEn: "Direction",     badge: "bg-orange-500/15 text-orange-200 border-orange-500/25" },
  time:         { labelEs: "Tiempo del día", labelEn: "Time of day",   badge: "bg-cyan-500/15 text-cyan-200 border-cyan-500/25" },
  where:        { labelEs: "«Где был?»",     labelEn: "'Где был?'",    badge: "bg-violet-500/15 text-violet-200 border-violet-500/25" },
  // ---- Урок 10 ----
  instr:        { labelEs: "Instrumental",   labelEn: "Instrumental",  badge: "bg-sky-500/15 text-sky-200 border-sky-500/25" },
  transport:    { labelEs: "Transporte",     labelEn: "Transport",     badge: "bg-cyan-500/15 text-cyan-200 border-cyan-500/25" },
  company:      { labelEs: "Compañía «с»",   labelEn: "Company 'с'",   badge: "bg-emerald-500/15 text-emerald-200 border-emerald-500/25" },
  predicate:    { labelEs: "Predicado «был»",labelEn: "Predicate 'был'",badge: "bg-rose-500/15 text-rose-200 border-rose-500/25" },
  profession:   { labelEs: "Profesión",      labelEn: "Profession",    badge: "bg-amber-500/15 text-amber-200 border-amber-500/25" },
  // ---- Урок 11 ----
  aspect:       { labelEs: "Aspecto НСВ/СВ", labelEn: "Aspect НСВ/СВ", badge: "bg-violet-500/15 text-violet-200 border-violet-500/25" },
  perf:         { labelEs: "Perfectivo СВ",  labelEn: "Perfective СВ", badge: "bg-fuchsia-500/15 text-fuchsia-200 border-fuchsia-500/25" },
  clock:        { labelEs: "La hora",        labelEn: "The clock",     badge: "bg-cyan-500/15 text-cyan-200 border-cyan-500/25" },
  already:      { labelEs: "уже / ещё не",   labelEn: "уже / ещё не",  badge: "bg-lime-500/15 text-lime-200 border-lime-500/25" },
  // ---- Урок 12 ----
  gen:          { labelEs: "Genitivo",       labelEn: "Genitive",      badge: "bg-violet-500/15 text-violet-200 border-violet-500/25" },
  poss:         { labelEs: "«У меня есть/нет»", labelEn: "'У меня есть/нет'", badge: "bg-amber-500/15 text-amber-200 border-amber-500/25" },
  quant:        { labelEs: "Cantidad (2 окна)", labelEn: "Quantity (2 окна)", badge: "bg-teal-500/15 text-teal-200 border-teal-500/25" },
  // ---- Урок 13 ----
  future:       { labelEs: "Futuro (буду/прочитаю)", labelEn: "Future (буду/прочитаю)", badge: "bg-indigo-500/15 text-indigo-200 border-indigo-500/25" },
  age:          { labelEs: "Edad (Мне 20 лет)", labelEn: "Age (Мне 20 лет)", badge: "bg-rose-500/15 text-rose-200 border-rose-500/25" },
  // ---- Урок 14 ----
  subord:       { labelEs: "Subordinadas (когда)", labelEn: "Subordinate (когда)", badge: "bg-fuchsia-500/15 text-fuchsia-200 border-fuchsia-500/25" },
  routine:      { labelEs: "Rutina (обычно, по вечерам)", labelEn: "Routine (обычно, по вечерам)", badge: "bg-orange-500/15 text-orange-200 border-orange-500/25" },
  // ---- Урок 1 (Fase I) ----
  eto:          { labelEs: "Конструкция «Это»", labelEn: "«Это» construction", badge: "bg-teal-500/15 text-teal-200 border-teal-500/25" },
  pron3:        { labelEs: "Pronombres 3.ª (он/она)", labelEn: "3rd-person pronouns (он/она)", badge: "bg-cyan-500/15 text-cyan-200 border-cyan-500/25" },
  alphabet:     { labelEs: "Alfabeto y sonidos", labelEn: "Alphabet and sounds", badge: "bg-lime-500/15 text-lime-200 border-lime-500/25" },
  greeting:     { labelEs: "Saludos y presentación", labelEn: "Greetings and introduction", badge: "bg-emerald-500/15 text-emerald-200 border-emerald-500/25" },
  // ---- Урок 2 (Fase I) ----
  gender:       { labelEs: "Род (м/ж/с)", labelEn: "Gender (m/f/n)", badge: "bg-pink-500/15 text-pink-200 border-pink-500/25" },
  animacy:      { labelEs: "Одушевл./неодушевл. (Кто/Что)", labelEn: "Animate/inanimate (Кто/Что)", badge: "bg-amber-500/15 text-amber-200 border-amber-500/25" },
  // ---- Урок 3 (Fase I) ----
  posspron:     { labelEs: "Притяжательные (мой/его)", labelEn: "Possessives (мой/его)", badge: "bg-violet-500/15 text-violet-200 border-violet-500/25" },
  pron1:        { labelEs: "Pronombres 1./2.ª (я/ты)", labelEn: "1st/2nd-person pronouns (я/ты)", badge: "bg-sky-500/15 text-sky-200 border-sky-500/25" },
  conj:         { labelEs: "Союз А / И", labelEn: "Conjunction А / И", badge: "bg-rose-500/15 text-rose-200 border-rose-500/25" },
  // ---- Урок 4 (Fase I) ----
  imperative:   { labelEs: "Императив (Дай(те)!)", labelEn: "Imperative (Дай(те)!)", badge: "bg-orange-500/15 text-orange-200 border-orange-500/25" },
  // ---- Урок 5 (Fase I) ----
  plural:       { labelEs: "Множ. число", labelEn: "Plural", badge: "bg-emerald-500/15 text-emerald-200 border-emerald-500/25" },
  // ---- Дорога в Россию 2 (базовый, B1) ----
  prep:         { labelEs: "Предложный (о ком?)", labelEn: "Prepositional (о ком?)", badge: "bg-violet-500/15 text-violet-200 border-violet-500/25" },
  ord:          { labelEs: "Ordinales y años", labelEn: "Ordinals & years", badge: "bg-cyan-500/15 text-cyan-200 border-cyan-500/25" },
  comp:         { labelEs: "Comparación", labelEn: "Comparison", badge: "bg-yellow-500/15 text-yellow-200 border-yellow-500/25" },
  motionpref:   { labelEs: "Movim. con prefijos", labelEn: "Prefixed motion", badge: "bg-teal-500/15 text-teal-200 border-teal-500/25" },
  participle:   { labelEs: "Причастия", labelEn: "Participles", badge: "bg-blue-500/15 text-blue-200 border-blue-500/25" },
  gerund:       { labelEs: "Деепричастия", labelEn: "Gerunds", badge: "bg-pink-500/15 text-pink-200 border-pink-500/25" },
  cond:         { labelEs: "Condicional (если бы)", labelEn: "Conditional (если бы)", badge: "bg-purple-500/15 text-purple-200 border-purple-500/25" },
  reported:     { labelEs: "Косвенная речь", labelEn: "Reported speech", badge: "bg-orange-500/15 text-orange-200 border-orange-500/25" },
  // ---- Дорога в Россию 2 (базовый, B1) — categorías faltantes ----
  dat:          { labelEs: "Дательный (кому?)", labelEn: "Dative (кому?)", badge: "bg-lime-500/15 text-lime-200 border-lime-500/25" },
  kotoryj:      { labelEs: "«который» (relativo)", labelEn: "«который» (relative)", badge: "bg-indigo-500/15 text-indigo-200 border-indigo-500/25" },
  svoj:         { labelEs: "«свой» (reflexivo)", labelEn: "«свой» (reflexive)", badge: "bg-teal-500/15 text-teal-200 border-teal-500/25" },
  // ---- Дорога в Россию 3 (сертификационный, B2) ----
  passive:      { labelEs: "Актив/пассив (voz)", labelEn: "Active/passive (voice)", badge: "bg-blue-500/15 text-blue-200 border-blue-500/25" },
  // ---- B3-L4: adjetivo (grados, formas, relaciones) ----
  comparative:  { labelEs: "Сравнительная степень", labelEn: "Comparative degree", badge: "bg-amber-500/15 text-amber-200 border-amber-500/25" },
  superlative:  { labelEs: "Превосходная степень", labelEn: "Superlative degree", badge: "bg-yellow-500/15 text-yellow-200 border-yellow-500/25" },
  "full-short": { labelEs: "Полная/краткая форма", labelEn: "Full/short form", badge: "bg-teal-500/15 text-teal-200 border-teal-500/25" },
  attribute:    { labelEs: "Определительные отношения", labelEn: "Attributive relations", badge: "bg-fuchsia-500/15 text-fuchsia-200 border-fuchsia-500/25" },
  relative:     { labelEs: "Относительные (который)", labelEn: "Relative (который)", badge: "bg-indigo-500/15 text-indigo-200 border-indigo-500/25" },
  correlative:  { labelEs: "Чем...тем...", labelEn: "Чем...тем...", badge: "bg-purple-500/15 text-purple-200 border-purple-500/25" },
};

// La comparación de respuestas escritas (tolerancia a mayúsculas, espacios y puntuación,
// AFI, ё/е) vive en src/lib/doroga-answer.ts y la usan el test y los ejercicios de traducir;
// la guarda check:grammar-exercises la prueba contra el banco.
function checkAnswer(userInput: string, q: TestQuestion): boolean {
  return answerMatches(userInput, [q.answer, ...(q.accept ?? [])]);
}

// En las preguntas de elección, la corrección muestra la opción correcta en el idioma del
// alumno en vez de la clave interna (p. ej. «femenino» en vez de «ж»).
function correctOption(q: TestQuestion, lang: "es" | "en"): string | undefined {
  const options = q.options?.[lang];
  if (!options) return undefined;
  const keys = [q.answer, ...(q.accept ?? [])];
  return options.find((opt) => answerMatches(opt, keys));
}

type TestPhase = "intro" | "running" | "results";

interface CheckedAnswer {
  q: TestQuestion;
  userAns: string;
  correct: boolean;
}

function LessonTestBlock({
  test,
  lessonNum,
  loc,
}: {
  test: LessonTest;
  lessonNum: number;
  loc: (x: { es: string; en: string }) => string;
}) {
  const { lang } = useLang();
  const [phase, setPhase] = useState<TestPhase>("intro");
  const [idx, setIdx] = useState(0);
  // Respuestas del alumno indexadas por id de pregunta.
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState<CheckedAnswer[] | null>(null);
  // Teclado cirílico en pantalla: abierto por defecto (para quien no tiene
  // teclado ruso físico). El estado vive aquí para persistir entre preguntas
  // (el runner se remonta por pregunta, pero el toggle no se resetea).
  const [kbOpen, setKbOpen] = useState(true);

  // Accesibilidad (skill frontend-a11y, patrón Modal): al entrar al modo focus se
  // guarda el foco que abrió el overlay y se mueve dentro; al salir se restaura.
  const overlayRef = useRef<HTMLDivElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);
  // Al volver a «intro» el botón de inicio se re-monta (el overlay reemplaza el
  // árbol): enfocar por id, no por la referencia al nodo viejo (quedaría detached).
  useEffect(() => {
    if (phase === "intro") {
      document.getElementById(`focus-test-return-${lessonNum}`)?.focus();
      returnFocusRef.current = null;
    } else if (returnFocusRef.current === null) {
      returnFocusRef.current = document.activeElement as HTMLElement | null;
      overlayRef.current?.focus();
    }
  }, [phase, lessonNum]);

  const total = test.questions.length;
  // Preguntas de elección (con `options`): el resto se responde escribiendo.
  const hasOptions = test.questions.some((q) => q.options !== undefined);
  const easyCount = test.questions.filter((q) => q.difficulty === "easy").length;
  const medCount = test.questions.filter((q) => q.difficulty === "medium").length;
  const hardCount = test.questions.filter((q) => q.difficulty === "hard").length;
  // Preguntas sin responder (para el aviso de finalización anticipada).
  const unansweredCount = total - Object.values(answers).filter((a) => a.trim()).length;

  const start = () => {
    setAnswers({});
    setChecked(null);
    setIdx(0);
    setPhase("running");
  };
  const exit = () => {
    setPhase("intro");
    setAnswers({});
    setChecked(null);
    setIdx(0);
  };
  const finish = () => {
    const result: CheckedAnswer[] = test.questions.map((q) => {
      const userAns = answers[q.id] ?? "";
      return { q, userAns, correct: checkAnswer(userAns, q) };
    });
    setChecked(result);
    setPhase("results");
  };

  // ── Pantalla de entrada (inline, siempre visible como punto de acceso) ──
  if (phase === "intro") {
    return (
      <section className="space-y-3">
        <SectionTitle icon={Trophy} title={loc(test.title)} desc={loc(test.desc)} />
        <Card className="border-amber-500/20 bg-amber-500/[0.04]">
          <CardContent className="p-4 space-y-4">
            {/* Stats del test */}
            <div className="flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-semibold text-amber-200">
                <FileText className="h-3.5 w-3.5" />
                {total} {lang === "es" ? "preguntas" : "questions"}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-200">
                {easyCount} {lang === "es" ? "fáciles" : "easy"}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-500/30 bg-sky-500/10 px-3 py-1 text-xs font-semibold text-sky-200">
                {medCount} {lang === "es" ? "medios" : "medium"}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-rose-500/30 bg-rose-500/10 px-3 py-1 text-xs font-semibold text-rose-200">
                {hardCount} {lang === "es" ? "avanzados" : "hard"}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 text-xs font-semibold text-violet-200">
                <Keyboard className="h-3.5 w-3.5" />
                {lang === "es" ? (hasOptions ? "Escritura y opciones" : "Solo escritura") : (hasOptions ? "Writing and options" : "Write-only")}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.03] px-3 py-1 text-xs font-semibold text-zinc-300">
                <EyeOff className="h-3.5 w-3.5" />
                {lang === "es" ? "Modo focus" : "Focus mode"}
              </span>
            </div>
            {/* Reglas del test */}
            <div className="rounded-lg border border-white/10 bg-white/[0.02] p-3 text-xs text-zinc-400 space-y-1.5">
              <p className="flex items-start gap-1.5">
                <EyeOff className="h-3.5 w-3.5 mt-0.5 shrink-0 text-violet-300" />
                {lang === "es"
                  ? "Al entrar, el resto del contenido se nubla para que no puedas consultar la teoría mientras respondes."
                  : "When you enter, the rest of the content is blurred so you can't check the theory while answering."}
              </p>
              <p className="flex items-start gap-1.5">
                <Lock className="h-3.5 w-3.5 mt-0.5 shrink-0 text-amber-300" />
                {lang === "es"
                  ? "No se muestran las respuestas durante el test. Solo al final verás tu puntaje, las áreas a reforzar y las correcciones."
                  : "Answers are not shown during the test. Only at the end will you see your score, the areas to reinforce, and the corrections."}
              </p>
              <p className="flex items-start gap-1.5">
                <Check className="h-3.5 w-3.5 mt-0.5 shrink-0 text-emerald-300" />
                {lang === "es"
                  ? "Tolerancia: no importan mayúsculas, espacios ni puntuación (comas, puntos, signos, la raya de diálogo), y «ё» vale igual que «е». Las letras de cada palabra sí: una palabra mal escrita no cuenta."
                  : "Tolerance: capitalization, spaces and punctuation (commas, periods, signs, the dialogue dash) don't matter, and 'ё' counts the same as 'е'. The letters of each word do: a misspelled word doesn't count."}
              </p>
            </div>
            <Button id={`focus-test-return-${lessonNum}`} onClick={start} className="gap-2 btn-amber border-transparent w-full sm:w-auto">
              <Play className="h-4 w-4" />
              {lang === "es" ? `Empezar test del Урок ${lessonNum}` : `Start Lesson ${lessonNum} test`}
            </Button>
          </CardContent>
        </Card>
      </section>
    );
  }

  // ── Modo focus: overlay fijo que nubla el resto de la página ──
  const cur = test.questions[idx];
  // Posición de la pregunta actual dentro de su nivel (fácil / medio / avanzado).
  const sameLevel = cur ? test.questions.filter((q) => q.difficulty === cur.difficulty) : [];
  const levelPos = { n: sameLevel.indexOf(cur) + 1, total: sameLevel.length };

  return (
    <>
      {/* Overlay modo focus: fondo totalmente ocluido (negro 95% + blur 2xl).
          El resto del contenido NO se puede leer detrás — anti-trampa total.
          Diálogo accesible (skill frontend-a11y): role/aria-modal + título sr-only
          + Escape para salir (solo en resultados; en pleno test se usaría el
          botón Finalizar, que avisa de las preguntas sin responder). */}
      <div
        ref={overlayRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="focus-test-title"
        tabIndex={-1}
        onKeyDown={(e) => { if (e.key === "Escape" && phase === "results") exit(); }}
        className="fixed inset-0 z-50 bg-black/95 backdrop-blur-2xl flex items-start sm:items-center justify-center p-3 sm:p-6 overflow-y-auto"
      >
        <h2 id="focus-test-title" className="sr-only">
          {lang === "es" ? `Test del Урок ${lessonNum}` : `Lesson ${lessonNum} test`}
        </h2>
        <div className="w-full max-w-2xl my-auto">
          {phase === "running" && cur && (
            <TestRunner
              key={`runner-${idx}`}
              q={cur}
              idx={idx}
              total={total}
              levelPos={levelPos}
              value={answers[cur.id] ?? ""}
              onChange={(v) => setAnswers((a) => ({ ...a, [cur.id]: v }))}
              onPrev={() => idx > 0 && setIdx((n) => n - 1)}
              onNext={() => idx + 1 < total && setIdx((n) => n + 1)}
              onFinish={finish}
              unansweredCount={unansweredCount}
              kbOpen={kbOpen}
              onToggleKb={() => setKbOpen((o) => !o)}
              lang={lang}
              loc={loc}
            />
          )}
          {phase === "results" && checked && (
            <TestResults
              checked={checked}
              total={total}
              lessonNum={lessonNum}
              onRepeat={start}
              onExit={exit}
              lang={lang}
              loc={loc}
            />
          )}
        </div>
      </div>
    </>
  );
}

// ── Runner: una pregunta a la vez, solo input de texto, sin feedback ──
function TestRunner({
  q,
  idx,
  total,
  levelPos,
  value,
  onChange,
  onPrev,
  onNext,
  onFinish,
  unansweredCount,
  kbOpen,
  onToggleKb,
  lang,
  loc,
}: {
  q: TestQuestion;
  idx: number;
  total: number;
  levelPos: { n: number; total: number }; // pregunta n de su nivel, sobre total del nivel
  value: string;
  onChange: (v: string) => void;
  onPrev: () => void;
  onNext: () => void;
  onFinish: () => void;
  unansweredCount: number;
  kbOpen: boolean;
  onToggleKb: () => void;
  lang: "es" | "en";
  loc: (x: { es: string; en: string }) => string;
}) {
  const diff = TEST_DIFF_CLS[q.difficulty];
  const cat = TEST_CATEGORY_CLS[q.category];
  const isLast = idx + 1 >= total;
  // Confirmación de finalización anticipada (las no respondidas = incorrectas).
  const [confirmFinish, setConfirmFinish] = useState(false);
  // Mensaje de aviso según idioma y número de preguntas sin responder.
  const finishConfirmMsg =
    lang === "es"
      ? unansweredCount > 0
        ? `¿Finalizar el test ahora? Te quedan ${unansweredCount} ${unansweredCount === 1 ? "pregunta sin responder" : "preguntas sin responder"} y contarán como incorrectas en tu puntaje.`
        : "Has respondido todas las preguntas. ¿Finalizar y ver tu resultado?"
      : unansweredCount > 0
        ? `Finish the test now? You have ${unansweredCount} unanswered ${unansweredCount === 1 ? "question" : "questions"} left and they will count as incorrect in your score.`
        : "You have answered all questions. Finish and see your result?";
  // Auto-focus al montar / cambiar de pregunta.
  const inputRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    inputRef.current?.focus();
  }, [q.id]);
  // Enter → siguiente (o finalizar si es la última).
  const onKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      if (isLast) onFinish();
      else onNext();
    }
  };
  // Palabras barajadas para preguntas de «ordenar» (category: "order").
  // Inicializador perezoso: se calcula UNA vez por montaje. Como TestRunner
  // se remonta por pregunta (key={runner-${idx}}), la mezcla se renueva al
  // cambiar de pregunta y se mantiene estable entre re-renders (p. ej., al
  // teclear la respuesta). Nunca se muestra en el orden correcto.
  const [orderWords] = useState<string[]>(
    () => (q.words && q.words.length > 1 ? shuffleDistinct(q.words) : []),
  );
  // Opciones de las preguntas de elección, barajadas una sola vez por montaje: el orden del
  // dato (la correcta primero en varios) nunca se ve, y no se rebarajan al elegir.
  const [optionOrder] = useState<string[]>(() => (q.options ? shuffle(q.options[lang]) : []));

  // La tarjeta sigue el tema (`bg-background`): en tema claro el texto se reasigna a tonos
  // oscuros (globals.css), así que ahí no puede ser oscura como en el modo oscuro.
  return (
    <Card className="border-amber-500/25 bg-background dark:bg-zinc-950 shadow-2xl shadow-black/50">
      <CardContent className="p-4 sm:p-6 space-y-4">
        {/* Barra superior: salir + progreso + finalizar anticipado */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className={cn("inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide", diff.badge)}>
              {lang === "es" ? diff.labelEs : diff.labelEn}
            </span>
            <span className={cn("inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-semibold", cat.badge)}>
              {lang === "es" ? cat.labelEs : cat.labelEn}
            </span>
          </div>
          <div className="flex items-center gap-2">
            {/* Finalizar test antes de responder todas (con confirmación) */}
            {!isLast && !confirmFinish && (
              <button
                type="button"
                onClick={() => setConfirmFinish(true)}
                className="tap-area inline-flex items-center gap-1 rounded-md border border-white/20 bg-white/[0.04] px-2 py-0.5 text-[10px] font-semibold text-zinc-400 hover:text-rose-300 hover:border-rose-500/30 transition-colors"
                title={lang === "es" ? "Terminar el test ahora y ver tu resultado" : "End the test now and see your result"}
              >
                <Flag className="h-3 w-3" />
                {lang === "es" ? "Finalizar" : "Finish"}
              </button>
            )}
            <span className="text-xs font-mono text-zinc-400 tabular-nums">
              {idx + 1} / {total}
            </span>
          </div>
        </div>
        {/* Barra de progreso + nivel: en qué nivel va y en qué pregunta de ese nivel */}
        <div className="space-y-1.5">
          <div className="h-1.5 w-full rounded-full bg-white/[0.08] overflow-hidden">
            <div
              className="h-full bg-amber-500/70 transition-all duration-300"
              style={{ width: `${((idx + 1) / total) * 100}%` }}
            />
          </div>
          <p className="text-[11px] text-zinc-500 tabular-nums">
            {lang === "es"
              ? `Nivel ${diff.labelEs.toLowerCase()} · pregunta ${levelPos.n} de ${levelPos.total}`
              : `${diff.labelEn} level · question ${levelPos.n} of ${levelPos.total}`}
          </p>
        </div>
        {/* Enunciado */}
        <div className="space-y-2">
          <p className="text-sm text-zinc-300 leading-relaxed">{loc(q.prompt)}</p>
          {orderWords.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {orderWords.map((w, i) => (
                <span
                  key={`${q.id}-w${i}`}
                  className="rounded-md border border-amber-500/25 bg-amber-500/[0.08] px-2 py-1 text-sm font-serif text-amber-100"
                >
                  {w}
                </span>
              ))}
            </div>
          )}
        </div>
        {/* Respuesta: opciones (preguntas de elección) o texto escrito con el teclado cirílico */}
        <div className="space-y-1.5">
          {optionOrder.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {optionOrder.map((opt) => {
                const selected = value === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    // Volver a tocar la opción elegida la desmarca.
                    onClick={() => onChange(selected ? "" : opt)}
                    aria-pressed={selected}
                    className={cn(
                      "tap-area min-h-[40px] rounded-lg border px-3 py-2 text-sm font-medium transition-colors",
                      selected
                        ? "border-amber-500/60 bg-amber-500/15 text-amber-100"
                        : "border-white/15 bg-white/[0.04] text-zinc-200 hover:border-amber-500/40 hover:bg-amber-500/[0.08]"
                    )}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          ) : (
            <input
              ref={inputRef}
              type="text"
              value={value}
              onChange={(e) => onChange(e.target.value)}
              onKeyDown={onKey}
              autoComplete="off"
              autoCorrect="off"
              spellCheck={false}
              placeholder={lang === "es" ? "Escribe tu respuesta en ruso…" : "Write your answer in Russian…"}
              aria-label={lang === "es" ? "Escribe tu respuesta en ruso…" : "Write your answer in Russian…"}
              className="w-full rounded-lg border border-white/20 bg-white/[0.04] px-3 py-2.5 font-serif text-base text-zinc-100 outline-none focus:border-amber-500/50 focus:bg-white/[0.06] transition-colors"
            />
          )}
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <p className="text-[10px] text-zinc-500">
              {optionOrder.length > 0
                ? (lang === "es" ? "Elige una opción · sin feedback hasta el final" : "Pick an option · no feedback until the end")
                : (lang === "es"
                    ? "Enter para avanzar · sin feedback hasta el final"
                    : "Enter to advance · no feedback until the end")}
            </p>
            {/* Toggle del teclado cirílico en pantalla */}
            {optionOrder.length === 0 && (
            <button
              type="button"
              onClick={onToggleKb}
              className={cn(
                "tap-area inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[10px] font-semibold transition-colors",
                kbOpen
                  ? "border-amber-500/40 bg-amber-500/15 text-amber-200"
                  : "border-white/20 bg-white/[0.04] text-zinc-400 hover:text-zinc-200",
              )}
              aria-pressed={kbOpen}
            >
              <Keyboard className="h-3 w-3" />
              {lang === "es" ? "Teclado cirílico" : "Cyrillic keyboard"}
            </button>
            )}
          </div>
        </div>
        {/* Teclado cirílico en pantalla (componente compartido de la app,
            para quien no tiene teclado ruso físico). API de callbacks:
            append-only + retroceso + Enter=avanzar + X=ocultar. */}
        {kbOpen && optionOrder.length === 0 && (
          <CyrillicKeyboard
            onInput={(ch) => onChange(value + ch)}
            onBackspace={() => onChange(value.slice(0, -1))}
            onEnter={isLast ? onFinish : onNext}
            onClose={onToggleKb}
          />
        )}
        {/* Navegación — o panel de confirmación de finalización anticipada */}
        {confirmFinish ? (
          <div className="rounded-lg border border-rose-500/30 bg-rose-500/[0.07] p-3 space-y-2.5">
            <div className="flex items-start gap-2">
              <AlertTriangle className="h-4 w-4 mt-0.5 shrink-0 text-rose-300" />
              <p className="text-xs leading-relaxed text-zinc-200">
                {finishConfirmMsg}
              </p>
            </div>
            <div className="flex items-center justify-end gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setConfirmFinish(false)}
                className="gap-1.5 text-zinc-300 hover:text-zinc-100"
              >
                {lang === "es" ? "Cancelar" : "Cancel"}
              </Button>
              <Button
                size="sm"
                onClick={onFinish}
                className="gap-1.5 btn-amber border-transparent"
              >
                <Trophy className="h-4 w-4" />
                {lang === "es" ? "Sí, finalizar" : "Yes, finish"}
              </Button>
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-between gap-2 pt-1">
            <Button
              variant="ghost"
              size="sm"
              onClick={onPrev}
              disabled={idx === 0}
              className="gap-1.5 text-zinc-400 hover:text-zinc-200"
            >
              <ChevronLeft className="h-4 w-4" />
              {lang === "es" ? "Anterior" : "Previous"}
            </Button>
            {isLast ? (
              <Button size="sm" onClick={onFinish} className="gap-1.5 btn-amber border-transparent">
                <Trophy className="h-4 w-4" />
                {lang === "es" ? "Finalizar y ver resultado" : "Finish and see result"}
              </Button>
            ) : (
              <Button size="sm" onClick={onNext} className="gap-1.5 btn-amber border-transparent">
                {lang === "es" ? "Siguiente" : "Next"}
                <ChevronRight className="h-4 w-4" />
              </Button>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

// ── Resultados: puntaje + áreas a reforzar + correcciones ──
function TestResults({
  checked,
  total,
  lessonNum,
  onRepeat,
  onExit,
  lang,
  loc,
}: {
  checked: CheckedAnswer[];
  total: number;
  lessonNum: number;
  onRepeat: () => void;
  onExit: () => void;
  lang: "es" | "en";
  loc: (x: { es: string; en: string }) => string;
}) {
  const correctCount = checked.filter((c) => c.correct).length;
  const wrongCount = total - correctCount;
  const pct = Math.round((correctCount / total) * 100);

  // Mensaje según desempeño
  let msgEs = "", msgEn = "";
  if (pct >= 90) { msgEs = `¡Excelente! Dominaste el Урок ${lessonNum}.`; msgEn = `Excellent! You mastered Lesson ${lessonNum}.`; }
  else if (pct >= 70) { msgEs = "Buen nivel. Pulí los detalles de abajo."; msgEn = "Good level. Polish the details below."; }
  else if (pct >= 50) { msgEs = "Vas por buen camino, pero hay bases que reforzar."; msgEn = "You're on the right track, but some basics need reinforcement."; }
  else { msgEs = "Conviene repasar la teoría del урок antes de repetir."; msgEn = "Best to review the lesson theory before retaking."; }

  // Áreas a reforzar: agrupar fallos por categoría, ordenar de más a menos
  const byCategory: Record<string, { wrong: number; total: number }> = {};
  for (const c of checked) {
    const key = c.q.category;
    if (!byCategory[key]) byCategory[key] = { wrong: 0, total: 0 };
    byCategory[key].total += 1;
    if (!c.correct) byCategory[key].wrong += 1;
  }
  const weakAreas = Object.entries(byCategory)
    .filter(([, v]) => v.wrong > 0)
    .sort((a, b) => b[1].wrong - a[1].wrong);

  const wrongItems = checked.filter((c) => !c.correct);

  return (
    <Card className="border-amber-500/25 bg-background dark:bg-zinc-950 shadow-2xl shadow-black/50 max-h-[90vh] overflow-y-auto">
      <CardContent className="p-4 sm:p-6 space-y-5">
        {/* Puntaje */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center gap-2 text-4xl sm:text-5xl font-bold tabular-nums">
            <span className="text-emerald-400">{correctCount}</span>
            <span className="text-zinc-600 text-2xl">/</span>
            <span className="text-zinc-400 text-2xl">{total}</span>
          </div>
          <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-sm font-bold text-amber-200">
            {pct}%
          </div>
          <p className="text-sm text-zinc-300">{lang === "es" ? msgEs : msgEn}</p>
        </div>

        {/* Resumen rápido correctos/incorrectos */}
        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-lg border border-emerald-500/25 bg-emerald-500/[0.06] p-2.5 text-center">
            <div className="text-xl font-bold text-emerald-300 tabular-nums">{correctCount}</div>
            <div className="text-[10px] uppercase tracking-wide text-emerald-200/70">{lang === "es" ? "Correctas" : "Correct"}</div>
          </div>
          <div className="rounded-lg border border-rose-500/25 bg-rose-500/[0.06] p-2.5 text-center">
            <div className="text-xl font-bold text-rose-300 tabular-nums">{wrongCount}</div>
            <div className="text-[10px] uppercase tracking-wide text-rose-200/70">{lang === "es" ? "Incorrectas" : "Wrong"}</div>
          </div>
        </div>

        {/* Áreas a reforzar */}
        {weakAreas.length > 0 && (
          <div className="space-y-2">
            <h4 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-amber-300">
              <Lightbulb className="h-3.5 w-3.5" />
              {lang === "es" ? "Áreas a reforzar" : "Areas to reinforce"}
            </h4>
            <div className="space-y-1.5">
              {weakAreas.map(([catKey, v]) => {
                const cat = TEST_CATEGORY_CLS[catKey as TestCategory];
                const ratio = Math.round((v.wrong / v.total) * 100);
                return (
                  <div key={catKey} className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.02] px-2.5 py-2">
                    <span className={cn("inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-semibold", cat.badge)}>
                      {lang === "es" ? cat.labelEs : cat.labelEn}
                    </span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between text-[11px] text-zinc-400 mb-0.5">
                        <span>{v.wrong} / {v.total} {lang === "es" ? "falladas" : "missed"}</span>
                        <span className="tabular-nums text-rose-300 font-semibold">{ratio}%</span>
                      </div>
                      <div className="h-1.5 w-full rounded-full bg-white/[0.08] overflow-hidden">
                        <div className="h-full bg-rose-500/70" style={{ width: `${ratio}%` }} />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Correcciones detalle */}
        {wrongItems.length > 0 && (
          <div className="space-y-2">
            <h4 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-rose-300">
              <XCircle className="h-3.5 w-3.5" />
              {lang === "es" ? `Correcciones (${wrongItems.length})` : `Corrections (${wrongItems.length})`}
            </h4>
            <div className="space-y-2">
              {wrongItems.map((c, i) => {
                const cat = TEST_CATEGORY_CLS[c.q.category];
                const origIdx = checked.indexOf(c) + 1;
                return (
                  <div key={c.q.id} className="rounded-lg border border-rose-500/20 bg-rose-500/[0.04] p-3 space-y-1.5">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-[10px] font-mono text-zinc-500">#{origIdx}</span>
                      <span className={cn("inline-flex items-center rounded-full border px-1.5 py-0.5 text-[9px] font-semibold", cat.badge)}>
                        {lang === "es" ? cat.labelEs : cat.labelEn}
                      </span>
                    </div>
                    <p className="text-xs text-zinc-300">{loc(c.q.prompt)}</p>
                    <div className="text-xs space-y-0.5 pl-2 border-l-2 border-rose-500/30">
                      <p className="text-rose-300/90">
                        <span className="text-zinc-500">{lang === "es" ? "Tu respuesta: " : "Your answer: "}</span>
                        <span className="line-through">{c.userAns || (lang === "es" ? "(en blanco)" : "(blank)")}</span>
                      </p>
                      <p className="text-emerald-300">
                        <span className="text-zinc-500">{lang === "es" ? "Correcto: " : "Correct: "}</span>
                        <span className="font-serif font-semibold">{correctOption(c.q, lang) ?? c.q.answer}</span>
                      </p>
                    </div>
                    {c.q.trap && (
                      <p className="text-[11px] text-amber-200/80 italic leading-relaxed flex items-start gap-1.5 pt-0.5">
                        <Lightbulb className="h-3 w-3 mt-0.5 shrink-0 text-amber-400" />
                        <Justification text={loc(c.q.trap)} />
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {wrongItems.length === 0 && (
          <div className="rounded-lg border border-emerald-500/25 bg-emerald-500/[0.06] p-4 text-center text-sm text-emerald-200">
            {lang === "es" ? "¡Sin errores! Todas las respuestas correctas. 🎯" : "No errors! All answers correct. 🎯"}
          </div>
        )}

        {/* Botones finales */}
        <div className="flex flex-col sm:flex-row gap-2 pt-1">
          <Button onClick={onRepeat} className="gap-1.5 btn-amber border-transparent flex-1">
            <RotateCcw className="h-4 w-4" />
            {lang === "es" ? "Repetir test" : "Retake test"}
          </Button>
          <Button variant="ghost" onClick={onExit} className="gap-1.5 text-zinc-400 hover:text-zinc-200 border border-white/10">
            <X className="h-4 w-4" />
            {lang === "es" ? "Salir del modo focus" : "Exit focus mode"}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

// ============================================================
//  Exercises block · bloques temáticos con tipos mixtos
// ============================================================
function ExerciseBlock({
  mod,
  loc,
}: {
  mod: DorogaModule;
  loc: (x: { es: string; en: string }) => string;
}) {
  const { lang } = useLang();
  const themes = mod.exercises.themes;
  const [themeId, setThemeId] = useState<string>(themes[0]?.id ?? "");
  const theme = themes.find((t) => t.id === themeId) ?? themes[0];

  // Pools de distractores a nivel módulo (para match y qa, que necesitan
  // más opciones de las que un solo tema provee).
  const matchPool = useMemo(
    () =>
      Array.from(
        new Set(
          themes.flatMap((t) => t.items).filter((i) => i.kind === "match").map((i) => i.adjRu)
        )
      ),
    [themes]
  );
  const qaPool = useMemo(
    () =>
      Array.from(
        new Set(
          themes.flatMap((t) => t.items).filter((i) => i.kind === "qa").map((i) => i.aRu)
        )
      ),
    [themes]
  );

  const totalItems = themes.reduce((n, t) => n + t.items.length, 0);

  return (
    <section className="space-y-3">
      <SectionTitle
        icon={Sparkles}
        title={lang === "es" ? "Repasos · ejercicios del урок" : "Reviews · lesson exercises"}
        desc={lang === "es"
          ? `${totalItems} ejercicios en ${themes.length} bloques temáticos. Variedad de tipos: elegir, rellenar, concordar, ordenar, traducir, corregir y emparejar. Repetí cuantas veces quieras.`
          : `${totalItems} exercises across ${themes.length} thematic blocks. Mixed types: choose, fill, agree, order, translate, correct and match. Repeat as much as you want.`}
      />
      <div className="flex flex-wrap gap-1.5">
        {themes.map((tb) => (
          <button
            key={tb.id}
            onClick={() => setThemeId(tb.id)}
            className={cn(
              "rounded-md px-3 py-1.5 text-sm font-medium border transition-colors",
              themeId === tb.id
                ? "bg-amber-500/15 text-amber-300 border-amber-500/30"
                : "bg-white/[0.02] text-zinc-400 border-white/10 hover:bg-white/[0.05] hover:text-zinc-200"
            )}
          >
            {loc(tb.title)} <span className="text-[10px] opacity-60">({tb.items.length})</span>
          </button>
        ))}
      </div>
      {theme && (
        <Card className="border-white/10 bg-white/[0.02]">
          <CardContent className="p-4">
            <p className="text-xs text-zinc-400 mb-3 break-words">{loc(theme.desc)}</p>
            <ThemeRunner key={theme.id} items={theme.items} matchPool={matchPool} qaPool={qaPool} loc={loc} />
          </CardContent>
        </Card>
      )}
    </section>
  );
}

// ---- Runner: secuencia los ítems de un tema, uno a la vez ----
function ThemeRunner({
  items,
  matchPool,
  qaPool,
  loc,
}: {
  items: MixedExercise[];
  matchPool: string[];
  qaPool: string[];
  loc: (x: { es: string; en: string }) => string;
}) {
  const { lang } = useLang();
  const [order, setOrder] = useState(() => shuffle(items));
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [lastCorrect, setLastCorrect] = useState(false);
  const [done, setDone] = useState(false);
  // `round` fuerza el remount del ItemRenderer al reiniciar, para resetear
  // el estado interno (input, placed/pool, picked) sin effects con setState.
  const [round, setRound] = useState(0);

  const cur = order[idx];

  const onAnswer = (correct: boolean) => {
    if (answered) return;
    setAnswered(true);
    setLastCorrect(correct);
    if (correct) setScore((s) => s + 1);
  };
  const next = () => {
    if (idx + 1 >= order.length) setDone(true);
    else {
      setIdx((n) => n + 1);
      setAnswered(false);
      setLastCorrect(false);
    }
  };
  const reset = () => {
    setOrder(shuffle(items));
    setIdx(0);
    setScore(0);
    setAnswered(false);
    setLastCorrect(false);
    setDone(false);
    setRound((r) => r + 1);
  };

  if (done) {
    return <FinishCard score={score} total={order.length} onReset={reset} loc={loc} />;
  }
  if (!cur) return null;

  return (
    <div className="space-y-3">
      <ProgressLine idx={idx} total={order.length} score={score} />
      <ItemRenderer
        key={`${cur.id}-${idx}-${round}`}
        item={cur}
        answered={answered}
        lastCorrect={lastCorrect}
        onAnswer={onAnswer}
        matchPool={matchPool}
        qaPool={qaPool}
        loc={loc}
      />
      {answered && (
        <div className="space-y-2">
          <div className={cn("flex items-start gap-1.5 text-xs", lastCorrect ? "text-emerald-300" : "text-rose-300")}>
            {lastCorrect ? <CheckCircle2 className="h-3.5 w-3.5 mt-0.5 shrink-0" /> : <XCircle className="h-3.5 w-3.5 mt-0.5 shrink-0" />}
            <span>{lang === "es" ? (lastCorrect ? "¡Correcto!" : "Casi. Mirá la solución abajo.") : (lastCorrect ? "Correct!" : "Almost. See the solution below.")}</span>
          </div>
          <Button size="sm" onClick={next} className="gap-1.5 btn-amber border-transparent">
            {idx + 1 >= order.length ? (lang === "es" ? "Terminar bloque" : "Finish block") : (lang === "es" ? "Siguiente" : "Next")}
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      )}
    </div>
  );
}

// ---- Dispatcher por tipo ----
function ItemRenderer({
  item,
  answered,
  lastCorrect,
  onAnswer,
  matchPool,
  qaPool,
  loc,
}: {
  item: MixedExercise;
  answered: boolean;
  lastCorrect: boolean;
  onAnswer: (correct: boolean) => void;
  matchPool: string[];
  qaPool: string[];
  loc: (x: { es: string; en: string }) => string;
}) {
  switch (item.kind) {
    case "choice":
      return <ChoiceItemView item={item} answered={answered} onAnswer={onAnswer} loc={loc} />;
    case "fill":
      return <FillItemView item={item} answered={answered} onAnswer={onAnswer} loc={loc} />;
    case "match":
      return <MatchItemView item={item} answered={answered} onAnswer={onAnswer} pool={matchPool} loc={loc} />;
    case "order":
      return <OrderItemView item={item} answered={answered} onAnswer={onAnswer} loc={loc} />;
    case "translate":
      return <TranslateItemView item={item} answered={answered} lastCorrect={lastCorrect} onAnswer={onAnswer} loc={loc} />;
    case "error":
      return <ErrorItemView item={item} answered={answered} onAnswer={onAnswer} loc={loc} />;
    case "qa":
      return <QaItemView item={item} answered={answered} onAnswer={onAnswer} pool={qaPool} loc={loc} />;
    default:
      return null;
  }
}

// ---- Choice ----
function ChoiceItemView({
  item,
  answered,
  onAnswer,
  loc,
}: {
  item: ChoiceItem;
  answered: boolean;
  onAnswer: (correct: boolean) => void;
  loc: (x: { es: string; en: string }) => string;
}) {
  const [opts] = useState(() => shuffleOptions(item.options));
  const [picked, setPicked] = useState<string | null>(null);
  const choose = (opt: string) => {
    if (answered) return;
    setPicked(opt);
    onAnswer(opt === item.answer);
  };
  return (
    <div className="space-y-2">
      <div className="text-[11px] text-amber-300/80 uppercase tracking-wide">{loc(item.context)}</div>
      <div className="font-serif text-lg text-zinc-100">{item.sentenceRu}</div>
      <div className="text-[11px] text-zinc-500">{loc(item.sentence)}</div>
      <div className="flex flex-wrap gap-2">
        {opts.map((opt) => {
          const isAnswer = opt === item.answer;
          const isPicked = opt === picked;
          return (
            <button
              key={opt}
              disabled={answered}
              onClick={() => choose(opt)}
              className={cn(
                "rounded-md px-3 py-1.5 text-sm font-serif border transition-colors",
                !answered && "border-white/10 bg-white/[0.03] text-zinc-200 hover:border-amber-500/30 hover:bg-amber-500/10",
                answered && isAnswer && "border-emerald-500/40 bg-emerald-500/15 text-emerald-200",
                answered && isPicked && !isAnswer && "border-rose-500/40 bg-rose-500/15 text-rose-200",
                answered && !isAnswer && !isPicked && "border-white/10 bg-white/[0.02] text-zinc-500"
              )}
            >
              {opt}
            </button>
          );
        })}
      </div>
      {/* Qué pasó: la opción elegida cuando no es la correcta, y luego la regla */}
      {answered && picked !== null && picked !== item.answer && <PickedLine picked={picked} />}
      {answered && <p className="text-xs text-zinc-400 leading-relaxed"><Justification text={loc(item.explanation)} /></p>}
    </div>
  );
}

// ---- Fill ----
function FillItemView({
  item,
  answered,
  onAnswer,
  loc,
}: {
  item: FillItem;
  answered: boolean;
  onAnswer: (correct: boolean) => void;
  loc: (x: { es: string; en: string }) => string;
}) {
  const [opts] = useState(() => shuffleOptions(item.options));
  const [picked, setPicked] = useState<string | null>(null);
  const parts = item.ruTemplate.split("___");
  const choose = (opt: string) => {
    if (answered) return;
    setPicked(opt);
    onAnswer(opt === item.answer);
  };
  return (
    <div className="space-y-2">
      <div className="font-serif text-lg text-zinc-100 flex flex-wrap items-center gap-1">
        <span>{parts[0]}</span>
        {picked ? (
          <span className={cn("rounded px-1.5 py-0.5 border", answered && picked === item.answer ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-200" : answered ? "border-rose-500/40 bg-rose-500/15 text-rose-200" : "border-amber-500/40 bg-amber-500/15 text-amber-100")}>
            {picked}
          </span>
        ) : (
          <span className="inline-block w-16 border-b border-dashed border-zinc-500">&nbsp;</span>
        )}
        <span>{parts[1]}</span>
      </div>
      <div className="flex flex-wrap gap-2">
        {opts.map((opt) => {
          const isAnswer = opt === item.answer;
          const isPicked = opt === picked;
          return (
            <button
              key={opt}
              disabled={answered}
              onClick={() => choose(opt)}
              className={cn(
                "rounded-md px-3 py-1.5 text-sm font-serif border transition-colors",
                !answered && "border-white/10 bg-white/[0.03] text-zinc-200 hover:border-amber-500/30 hover:bg-amber-500/10",
                answered && isAnswer && "border-emerald-500/40 bg-emerald-500/15 text-emerald-200",
                answered && isPicked && !isAnswer && "border-rose-500/40 bg-rose-500/15 text-rose-200",
                answered && !isAnswer && !isPicked && "border-white/10 bg-white/[0.02] text-zinc-500"
              )}
            >
              {opt}
            </button>
          );
        })}
      </div>
      {/* Qué pasó: la opción elegida cuando no es la correcta, y luego la regla */}
      {answered && picked !== null && picked !== item.answer && <PickedLine picked={picked} />}
      {answered && <p className="text-xs text-zinc-400 leading-relaxed"><Justification text={loc(item.hint)} /></p>}
    </div>
  );
}

// ---- Match (elige la palabra que completa el par) ----
// Tapa la palabra correcta dentro de un texto: la glosa del par puede citarla.
function maskAnswer(text: string, answer: string): string {
  const esc = answer.trim().split("").map((ch) => (ch === "ё" || ch === "е" ? "[ееё]" : ch.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))).join("");
  return esc ? text.replace(new RegExp(esc, "gi"), "____") : text;
}

function MatchItemView({
  item,
  answered,
  onAnswer,
  pool,
  loc,
}: {
  item: MatchItem;
  answered: boolean;
  onAnswer: (correct: boolean) => void;
  pool: string[];
  loc: (x: { es: string; en: string }) => string;
}) {
  const { lang } = useLang();
  const [opts] = useState(() => {
    // Distractores propios del ítem cuando los tiene (dos o tres); si no, el pool de toda la lección.
    const source = item.distractors && item.distractors.length >= 2 ? item.distractors : pool;
    const distractors = shuffle(Array.from(new Set(source.filter((a) => a !== item.adjRu)))).slice(0, 3);
    return shuffleOptions([item.adjRu, ...distractors]);
  });
  const [picked, setPicked] = useState<string | null>(null);
  const choose = (opt: string) => {
    if (answered) return;
    setPicked(opt);
    onAnswer(opt === item.adjRu);
  };
  return (
    <div className="space-y-2">
      <div className="text-xs text-zinc-400">
        {lang === "es" ? "Elegí la palabra que completa el par" : "Pick the word that completes the pair"}
      </div>
      <div className="font-serif text-lg text-zinc-100">{item.nounRu}</div>
      <div className="text-[11px] text-zinc-500">{answered ? loc(item.gloss) : maskAnswer(loc(item.gloss), item.adjRu)}</div>
      <div className="flex flex-wrap gap-2">
        {opts.map((opt) => {
          const isAnswer = opt === item.adjRu;
          const isPicked = opt === picked;
          return (
            <button
              key={opt}
              disabled={answered}
              onClick={() => choose(opt)}
              className={cn(
                "rounded-md px-3 py-1.5 text-sm font-serif border transition-colors",
                !answered && "border-white/10 bg-white/[0.03] text-zinc-200 hover:border-amber-500/30 hover:bg-amber-500/10",
                answered && isAnswer && "border-emerald-500/40 bg-emerald-500/15 text-emerald-200",
                answered && isPicked && !isAnswer && "border-rose-500/40 bg-rose-500/15 text-rose-200",
                answered && !isAnswer && !isPicked && "border-white/10 bg-white/[0.02] text-zinc-500"
              )}
            >
              {opt}
            </button>
          );
        })}
      </div>
      {/* Qué pasó: la opción elegida cuando no es la correcta */}
      {answered && picked !== null && picked !== item.adjRu && <PickedLine picked={picked} />}
    </div>
  );
}

// ---- Order ----
function OrderItemView({
  item,
  answered,
  onAnswer,
  loc,
}: {
  item: OrderItem;
  answered: boolean;
  onAnswer: (correct: boolean) => void;
  loc: (x: { es: string; en: string }) => string;
}) {
  const { lang } = useLang();
  const [pool, setPool] = useState<string[]>(() => shuffleDistinct(item.words));
  const [placed, setPlaced] = useState<string[]>([]);
  const placeWord = (w: string) => {
    if (answered) return;
    const newPlaced = [...placed, w];
    setPlaced(newPlaced);
    setPool((pp) => {
      const i = pp.indexOf(w);
      if (i === -1) return pp;
      return pp.filter((_, j) => j !== i);
    });
    // Auto-check al colocar la última palabra (sin effect: va en el handler).
    if (newPlaced.length === item.words.length) {
      onAnswer(newPlaced.join(" ") === item.words.join(" "));
    }
  };
  const unplace = (i: number) => {
    if (answered) return;
    const w = placed[i];
    setPlaced((p) => p.filter((_, j) => j !== i));
    setPool((pp) => [...pp, w]);
  };
  const isCorrect = answered && placed.join(" ") === item.words.join(" ");
  return (
    <div className="space-y-2">
      <div className="text-xs text-zinc-400">{loc(item.sentence)}</div>
      <div className="min-h-[2.75rem] rounded-lg border border-dashed border-white/15 bg-white/[0.02] p-2 flex flex-wrap gap-1.5 items-center">
        {placed.length === 0 && <span className="text-[11px] text-zinc-600 px-1">{lang === "es" ? "Tocá las palabras de abajo para ordenarlas" : "Tap words below to order them"}</span>}
        {placed.map((w, i) => (
          <button
            key={i}
            disabled={answered}
            onClick={() => unplace(i)}
            className={cn(
              "rounded-md px-2.5 py-1 text-sm font-serif border",
              answered
                ? (isCorrect ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-200" : "border-rose-500/40 bg-rose-500/15 text-rose-200")
                : "border-amber-500/30 bg-amber-500/10 text-amber-100 hover:bg-amber-500/15"
            )}
          >
            {w}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap gap-1.5">
        {pool.map((w, i) => (
          <button
            key={i}
            disabled={answered}
            onClick={() => placeWord(w)}
            className="rounded-md px-2.5 py-1 text-sm font-serif border border-white/10 bg-white/[0.03] text-zinc-200 hover:border-amber-500/30 hover:bg-amber-500/10"
          >
            {w}
          </button>
        ))}
      </div>
      {answered && (
        <div className={cn("flex items-start gap-1.5 text-xs", isCorrect ? "text-emerald-300" : "text-rose-300")}>
          {isCorrect ? <CheckCircle2 className="h-3.5 w-3.5 mt-0.5 shrink-0" /> : <XCircle className="h-3.5 w-3.5 mt-0.5 shrink-0" />}
          <span className="font-serif">{item.words.join(" ")}</span>
        </div>
      )}
    </div>
  );
}

// ---- Translate (ES → RU) con teclado cirílico ----
function TranslateItemView({
  item,
  answered,
  lastCorrect,
  onAnswer,
  loc,
}: {
  item: TranslateItem;
  answered: boolean;
  lastCorrect: boolean;
  onAnswer: (correct: boolean) => void;
  loc: (x: { es: string; en: string }) => string;
}) {
  const { lang } = useLang();
  const [input, setInput] = useState("");
  const [showKb, setShowKb] = useState(false);
  // El reset de input/showKb al cambiar de ítem lo da el `key` que
  // ThemeRunner pone sobre ItemRenderer (remount → useState se reinicia).
  const accept = [item.answer, ...(item.accept ?? [])];
  const submit = () => {
    if (answered) return;
    const ok = answerMatches(input, accept);
    onAnswer(ok);
  };
  return (
    <div className="space-y-2">
      <div className="text-[11px] text-amber-300/80 uppercase tracking-wide">{lang === "es" ? "Traducí al ruso" : "Translate into Russian"}</div>
      <div className="font-serif text-lg text-zinc-100">{lang === "es" ? item.es : (item.en ?? item.es)}</div>
      {/* En móvil la casilla va sola en su fila: junto al botón quedaba en ~190 px. */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          disabled={answered}
          onKeyDown={(e) => { if (e.key === "Enter") submit(); }}
          placeholder={lang === "es" ? "Escribí la frase en ruso…" : "Type the Russian sentence…"}
          aria-label={lang === "es" ? "Escribí la frase en ruso…" : "Type the Russian sentence…"}
          className="w-full min-w-0 rounded-md bg-white/[0.03] border border-white/10 px-3 py-2 font-serif text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-amber-500/40 sm:flex-1"
        />
        {!answered && (
          <Button size="sm" onClick={submit} className="gap-1.5 btn-amber border-transparent sm:self-auto">
            <CornerDownLeft className="h-4 w-4" />
            {lang === "es" ? "Comprobar" : "Check"}
          </Button>
        )}
      </div>
      {!answered && (
        <div className="space-y-2">
          <button
            onClick={() => setShowKb((s) => !s)}
            className="tap-area inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-amber-300 transition-colors"
          >
            <Keyboard className="h-3.5 w-3.5" />
            {showKb ? (lang === "es" ? "Ocultar teclado cirílico" : "Hide Cyrillic keyboard") : (lang === "es" ? "Mostrar teclado cirílico" : "Show Cyrillic keyboard")}
          </button>
          {showKb && (
            <CyrillicKeyboard
              onInput={(ch) => setInput((s) => s + ch)}
              onBackspace={() => setInput((s) => s.slice(0, -1))}
              onEnter={submit}
              onClose={() => setShowKb(false)}
            />
          )}
        </div>
      )}
      {answered && (
        <div className="space-y-1">
          <div className={cn("flex items-start gap-1.5 text-xs", lastCorrect ? "text-emerald-300" : "text-rose-300")}>
            {lastCorrect ? <CheckCircle2 className="h-3.5 w-3.5 mt-0.5 shrink-0" /> : <XCircle className="h-3.5 w-3.5 mt-0.5 shrink-0" />}
            <span className="font-serif">{item.answer}</span>
          </div>
          {!lastCorrect && input && (
            <div className="text-[11px] text-zinc-500">
              {lang === "es" ? "Tu respuesta: " : "Your answer: "}<span className="font-serif text-zinc-300">{input}</span>
            </div>
          )}
          {item.hint && <p className="text-[11px] text-zinc-400 leading-relaxed"><Justification text={loc(item.hint)} /></p>}
        </div>
      )}
    </div>
  );
}

// ---- Error (identificar la palabra incorrecta) ----
// Palabra sin la puntuación de borde (., !, «»…) ni mayúsculas, para comparar.
const cleanWord = (t: string) => t.replace(/[.,!?;:"«»()]+$/g, "").replace(/^[.,!?;:"«»()]+/g, "").toLowerCase();

// Índices de las palabras de la frase que forman la palabra incorrecta. El error
// puede abarcar varias palabras («буду прочитаю», «в театр»): se busca como tramo
// de palabras contiguas, sin distinguir mayúsculas. Vacío si no aparece.
function errorSpan(tokens: string[], errorWord: string): number[] {
  const parts = errorWord.split(/\s+/).map(cleanWord).filter(Boolean);
  const words = tokens.map(cleanWord);
  const at = words.findIndex((_, i) => parts.every((p, k) => words[i + k] === p));
  return at === -1 ? [] : parts.map((_, k) => at + k);
}

function ErrorItemView({
  item,
  answered,
  onAnswer,
  loc,
}: {
  item: ErrorItem;
  answered: boolean;
  onAnswer: (correct: boolean) => void;
  loc: (x: { es: string; en: string }) => string;
}) {
  const { lang } = useLang();
  const [picked, setPicked] = useState<number | null>(null);
  const tokens = item.sentenceRu.split(/\s+/);
  // Señalar cualquier palabra del tramo incorrecto cuenta como acierto.
  const errorAt = errorSpan(tokens, item.errorWord);
  const choose = (i: number) => {
    if (answered) return;
    setPicked(i);
    onAnswer(errorAt.includes(i));
  };
  return (
    <div className="space-y-2">
      <div className="text-[11px] text-amber-300/80 uppercase tracking-wide">{lang === "es" ? "Hay un error: señalá la palabra incorrecta" : "There's an error: spot the wrong word"}</div>
      <div className="font-serif text-lg text-zinc-100 flex flex-wrap gap-1.5 items-center">
        {tokens.map((tok, i) => {
          const isError = errorAt.includes(i);
          const isPicked = i === picked;
          return (
            <button
              key={i}
              disabled={answered}
              onClick={() => choose(i)}
              className={cn(
                "rounded-md px-2 py-1 text-sm font-serif border transition-colors",
                !answered && "border-white/10 bg-white/[0.03] text-zinc-100 hover:border-amber-500/30 hover:bg-amber-500/10",
                answered && isError && "border-rose-500/40 bg-rose-500/15 text-rose-200",
                answered && isPicked && !isError && "border-amber-500/40 bg-amber-500/15 text-amber-100",
                answered && !isError && !isPicked && "border-white/10 bg-white/[0.02] text-zinc-400"
              )}
            >
              {tok}
            </button>
          );
        })}
      </div>
      {/* Qué pasó: la palabra señalada cuando no es la incorrecta */}
      {answered && picked !== null && !errorAt.includes(picked) && <PickedLine picked={tokens[picked]} verb="señalar" />}
      {answered && (
        <div className="rounded-md border border-white/10 bg-white/[0.02] p-2.5 space-y-1">
          <div className="text-xs text-zinc-300">
            <span className="text-rose-300 font-serif line-through">{item.errorWord}</span>
            <span className="mx-1.5 text-zinc-500">→</span>
            <span className="text-emerald-300 font-serif">{item.fixWord || (lang === "es" ? "(quitar)" : "(delete)")}</span>
          </div>
          <p className="text-xs text-zinc-400 leading-relaxed"><Justification text={loc(item.explanation)} /></p>
        </div>
      )}
    </div>
  );
}

// ---- QA (emparejar pregunta → respuesta) ----
function QaItemView({
  item,
  answered,
  onAnswer,
  pool,
  loc,
}: {
  item: QaMatchItem;
  answered: boolean;
  onAnswer: (correct: boolean) => void;
  pool: string[];
  loc: (x: { es: string; en: string }) => string;
}) {
  const { lang } = useLang();
  // Distractores genéricos (precios): solo tienen sentido si la respuesta es un precio.
  const generic = /рубл/.test(item.aRu) ? ["20 рублей", "200 рублей", "50 рублей", "10 рублей", "5 рублей", "500 рублей"] : [];
  const [opts] = useState(() => {
    // Distractores propios del ítem cuando los tiene (dos o tres); si no, el pool de toda la lección.
    const source = item.distractors && item.distractors.length >= 2 ? item.distractors : [...pool, ...generic];
    const distract = Array.from(new Set(source.filter((a) => a !== item.aRu)));
    return shuffleOptions([item.aRu, ...shuffle(distract).slice(0, 3)]);
  });
  const [picked, setPicked] = useState<string | null>(null);
  const choose = (opt: string) => {
    if (answered) return;
    setPicked(opt);
    onAnswer(opt === item.aRu);
  };
  return (
    <div className="space-y-2">
      <div className="text-[11px] text-amber-300/80 uppercase tracking-wide">{lang === "es" ? "Emparejá pregunta y respuesta" : "Match the question and the answer"}</div>
      <div className="flex items-center gap-2">
        <PlayButton text={item.qRu} size="sm" variant="icon" labelEs="Escuchar pregunta" labelEn="Listen to question" />
        <div>
          <div className="font-serif text-lg text-zinc-100">{item.qRu}</div>
          <div className="text-[11px] text-zinc-500 italic">{loc(item.qGloss)}</div>
        </div>
      </div>
      <div className="flex flex-wrap gap-2">
        {opts.map((opt) => {
          const isAnswer = opt === item.aRu;
          const isPicked = opt === picked;
          return (
            <button
              key={opt}
              disabled={answered}
              onClick={() => choose(opt)}
              className={cn(
                "rounded-md px-3 py-1.5 text-sm font-serif border transition-colors",
                !answered && "border-white/10 bg-white/[0.03] text-zinc-200 hover:border-amber-500/30 hover:bg-amber-500/10",
                answered && isAnswer && "border-emerald-500/40 bg-emerald-500/15 text-emerald-200",
                answered && isPicked && !isAnswer && "border-rose-500/40 bg-rose-500/15 text-rose-200",
                answered && !isAnswer && !isPicked && "border-white/10 bg-white/[0.02] text-zinc-500"
              )}
            >
              {opt}
            </button>
          );
        })}
      </div>
      {/* Qué pasó: la respuesta elegida cuando no es la correcta */}
      {answered && picked !== null && picked !== item.aRu && <PickedLine picked={picked} />}
      {answered && (
        <div className="text-[11px] text-zinc-500 italic">{loc(item.aGloss)}</div>
      )}
    </div>
  );
}

// ---- shared bits ----
function ProgressLine({ idx, total, score }: { idx: number; total: number; score: number }) {
  return (
    <div className="flex items-center justify-between text-[11px] text-zinc-500">
      <span>{idx + 1} / {total}</span>
      <span className="flex items-center gap-1"><Trophy className="h-3 w-3 text-amber-400" /> {score}</span>
    </div>
  );
}

function FinishCard({
  score,
  total,
  onReset,
  loc,
}: {
  score: number;
  total: number;
  onReset: () => void;
  loc: (x: { es: string; en: string }) => string;
}) {
  const { lang } = useLang();
  const pct = total > 0 ? Math.round((score / total) * 100) : 0;
  return (
    <div className="text-center py-6 space-y-3">
      <div className="text-4xl font-serif font-bold text-gradient-light">{pct}%</div>
      <div className="text-sm text-zinc-300">
        {score} / {total} {lang === "es" ? "correctas" : "correct"}
      </div>
      <p className="text-xs text-zinc-500 max-w-sm mx-auto">
        {pct >= 80
          ? (lang === "es" ? "¡Excelente! Tenés este bloque bien fijado." : "Excellent! This block is well fixed.")
          : pct >= 50
          ? (lang === "es" ? "Vas bien. Repasá las sub-tarjetas y volvé a intentarlo." : "You're on track. Review the sub-cards and try again.")
          : (lang === "es" ? "Conviene repasar la teoría del bloque antes de seguir." : "Best to review the block theory before continuing.")}
      </p>
      <Button size="sm" onClick={onReset} className="gap-1.5 btn-amber border-transparent">
        <RefreshCw className="h-4 w-4" />
        {lang === "es" ? "Otra vez" : "Again"}
      </Button>
    </div>
  );
}

// ============================================================
//  Skill map
// ============================================================
function SkillMap({
  mod,
  loc,
  checked,
  toggle,
  checkedCount,
  total,
  allDone,
  onNextLesson,
}: {
  mod: DorogaModule;
  loc: (x: { es: string; en: string }) => string;
  checked: Set<string>;
  toggle: (id: string) => void;
  checkedCount: number;
  total: number;
  allDone: boolean;
  onNextLesson?: () => void;
}) {
  const { lang } = useLang();
  const skills = mod.subCards.map((sc) => ({ id: sc.id, label: loc(sc.title) }));
  const pct = total > 0 ? Math.round((checkedCount / total) * 100) : 0;
  return (
    <section className="space-y-3">
      <SectionTitle
        icon={MapIcon}
        title={lang === "es" ? "Mapa de skill del módulo" : "Module skill map"}
        desc={
          lang === "es"
            ? "Marcá cada habilidad solo cuando de verdad la entiendas. Al completarlas todas se habilita el Урок siguiente."
            : "Tick each skill only when you truly understand it. Completing all of them unlocks the next lesson."
        }
      />
      <Card className="border-white/10 bg-white/[0.02]">
        <CardContent className="p-4 space-y-4">
          {/* Progreso */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="text-zinc-300">
                {lang === "es" ? "Habilidades entendidas" : "Skills understood"}
              </span>
              <span className="text-amber-300 font-semibold tabular-nums">
                {checkedCount}/{total}
              </span>
            </div>
            <div className="h-2 rounded-full bg-white/[0.08] overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-amber-400 via-amber-500 to-rose-400 transition-all duration-500"
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>

          {/* Checklist honesta */}
          <div>
            <div className="text-[11px] text-zinc-500 mb-2">
              {lang === "es"
                ? "Honesto: marcá solo si podés explicar la regla con tus palabras y resolver los ejemplos."
                : "Be honest: tick only if you can explain the rule in your own words and solve the examples."}
            </div>
            <div className="grid gap-1.5 sm:grid-cols-2">
              {skills.map((s) => {
                const on = checked.has(s.id);
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => toggle(s.id)}
                    className={
                      "flex items-center gap-2 rounded-md border px-3 py-2 text-left transition-colors " +
                      (on
                        ? "bg-amber-500/15 border-amber-500/40"
                        : "bg-white/[0.02] border-white/[0.06] hover:border-amber-500/25")
                    }
                    aria-pressed={on}
                  >
                    <span
                      className={
                        "h-5 w-5 rounded-md border flex items-center justify-center shrink-0 transition-colors " +
                        (on
                          ? "bg-amber-500 border-amber-500 text-zinc-900"
                          : "border-white/20 text-transparent")
                      }
                    >
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    <span className={"text-xs " + (on ? "text-zinc-100" : "text-zinc-300")}>
                      {s.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Gate: al marcar todas, aparece el botón Continuar al Урок siguiente */}
          {allDone ? (
            onNextLesson ? (
              <button
                type="button"
                onClick={onNextLesson}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-amber-500 to-rose-500 px-4 py-2.5 text-sm font-semibold text-zinc-900 hover:from-amber-400 hover:to-rose-400 transition-colors"
              >
                {lang === "es" ? `Continuar al Урок ${mod.lesson + 1}` : `Continue to Lesson ${mod.lesson + 1}`}
                <ArrowRight className="h-4 w-4" />
              </button>
            ) : (
              <div className="rounded-lg border border-amber-500/30 bg-amber-500/[0.08] px-4 py-2.5 text-sm text-amber-200 text-center">
                {lang === "es"
                  ? "¡Completaste todos los skills del Libro 1! Elegí el próximo libro desde el índice."
                  : "You completed all skills of Book 1! Pick the next book from the index."}
              </div>
            )
          ) : (
            <div className="text-[11px] text-zinc-500">
              {lang === "es"
                ? `Marcá las ${total} habilidades para habilitar el Урок siguiente.`
                : `Tick all ${total} skills to unlock the next lesson.`}
            </div>
          )}
        </CardContent>
      </Card>
    </section>
  );
}
