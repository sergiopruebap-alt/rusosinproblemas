"use client";

import { Fragment, useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Info,
  Keyboard,
  Lock,
  PenLine,
  Play,
  RotateCcw,
  X,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { useTTS } from "@/hooks/use-tts";
import {
  DICTADO_FOCUS_LABELS,
  t,
  type Lang,
  type UIKey,
} from "@/lib/i18n";
import { cn } from "@/lib/utils";
import {
  alignChars,
  checkPhrase,
  getUniqueWords,
  normalizeRussian,
  splitNormalized,
  type CharDiffToken,
  type DictadoRule,
  type PhraseCorrection,
  type ReviewToken,
  type ReviewTokenKind,
} from "@/lib/dictado-correction";
import {
  DICTADO_LEVELS,
  DICTADO_VOCAB_CATEGORIES,
  getDictadoMetrics,
  getDictadoText,
  getDictadoTextsForLevel,
  getLevelFocusKeys,
  getLevelVocabulary,
  type DictadoFocusKey,
  type DictadoLevel,
  type DictadoText,
  type DictadoVocabCategory,
  type DictadoVocabItem,
} from "@/lib/dictado-texts";
import {
  applyAttempt,
  deriveProgress,
  emptyProgressState,
  getAttemptFacts,
  nextBranchTextId,
  PROGRESS_RULE_NAMES,
  recomputeAfterInvalidation,
  type AttemptFacts,
  type AttemptMode,
  type AttemptRow,
  type ProgressDeps,
  type ProgressModel,
  type ProgressState,
} from "@/lib/dictado-progress";
import { clearProgress, loadProgress, saveProgress } from "@/lib/dictado-progress-store";

const LEVEL_TEXTS = Object.fromEntries(
  DICTADO_LEVELS.map((level) => [level, getDictadoTextsForLevel(level)])
) as Record<DictadoLevel, DictadoText[]>;

const ALL_TEXTS = DICTADO_LEVELS.flatMap((level) => LEVEL_TEXTS[level]);

function makeProgressDeps(texts: DictadoText[]): ProgressDeps {
  return {
    texts,
    rules: PROGRESS_RULE_NAMES,
    getUniqueWords,
    normalize: (value, rule) => normalizeRussian(value, rule),
    split: splitNormalized,
  };
}

const LEVEL_PROGRESS_DEPS = Object.fromEntries(
  DICTADO_LEVELS.map((level) => [level, makeProgressDeps(LEVEL_TEXTS[level])])
) as Record<DictadoLevel, ProgressDeps>;

const ALL_PROGRESS_DEPS = makeProgressDeps(ALL_TEXTS);

const LEVEL_STARTERS = Object.fromEntries(
  DICTADO_LEVELS.map((level) => [level, LEVEL_TEXTS[level][0]?.id ?? ""])
) as Record<DictadoLevel, string>;

const LEVEL_LABEL_KEYS: Record<DictadoLevel, UIKey> = {
  A1: "dictLevelA1",
  A2: "dictLevelA2",
  B1: "dictLevelB1",
  B2: "dictLevelB2",
};

const VOCAB_CATEGORY_KEYS: Record<DictadoVocabCategory, UIKey> = {
  sustantivos: "dictCatSustantivos",
  verbos: "dictCatVerbos",
  adjetivos: "dictCatAdjetivos",
  preposiciones: "dictCatPreposiciones",
  conectores: "dictCatConectores",
  pronombres: "dictCatPronombres",
  tiempo: "dictCatTiempo",
  gramatica: "dictCatGramatica",
  ortografia: "dictCatOrtografia",
  funciones: "dictCatFunciones",
};

function vocabKey(word: string): string {
  return word.trim().toLocaleLowerCase("ru").replaceAll("ё", "е");
}

type WordResult = { word: string; correct: boolean };
type WordMastery = { secured: number; total: number; pct: number };

// Tres aciertos consecutivos fijan una palabra; un error devuelve su contador a 0.
const WORD_MASTERY_GOAL = 3;

function masteryKey(level: DictadoLevel, word: string): string {
  return `${level}:${word}`;
}

function focusLabel(focus: DictadoFocusKey, lang: Lang): string {
  return DICTADO_FOCUS_LABELS[focus][lang];
}

// DESBLOQUEO SECUENCIAL RESTAURADO.
// false respeta la cadena por aprobaciones y guarda progreso; true reactiva el
// modo revisión temporal: abre todo y fuerza reinforcement sin escribir store.
const TEMP_UNLOCK_ALL_LEVELS = false;

// PANEL DE VOCABULARIO GUARDADO PARA DESPUÉS.
// La UI del panel y la práctica de palabras quedan fuera de servicio, pero el
// componente y el banco siguen en el código. Cambiar a true para reactivarlos.
const SHOW_DICTADO_VOCAB_PANEL = false;

function previousLevel(level: DictadoLevel): DictadoLevel | null {
  const index = DICTADO_LEVELS.indexOf(level);
  return index > 0 ? DICTADO_LEVELS[index - 1] : null;
}

function isLevelUnlocked(
  level: DictadoLevel,
  models: Record<DictadoLevel, ProgressModel>
): boolean {
  if (TEMP_UNLOCK_ALL_LEVELS) return true;
  const previous = previousLevel(level);
  if (!previous) return true;
  const previousTexts = LEVEL_TEXTS[previous];
  return previousTexts.every((text) => Boolean(models[previous].approvals[text.id]));
}

function canStartDictadoText(
  id: string,
  nextMode: AttemptMode,
  tempUnlock: boolean,
  levelUnlocked: boolean,
  unlockedIds: ReadonlySet<string>,
  approvals: ProgressModel["approvals"]
): boolean {
  if (tempUnlock) return true;
  if (nextMode === "reinforcement") return Boolean(approvals[id]);
  return levelUnlocked && unlockedIds.has(id);
}

type ExerciseTab = "phrase" | "full";

const RULE_KEYS: Record<DictadoRule, UIKey> = {
  ignoreCaseAndPeriods: "dictRuleIgnore",
  caseSensitive: "dictRuleCase",
  caseAndPunctuationSensitive: "dictRuleFull",
};

function fillTemplate(value: string, values: Record<string, string>): string {
  return value.replace(/\{(\w+)\}/g, (_match, key: string) => values[key] ?? "");
}

const CYRILLIC_ROWS = [
  ["й", "ц", "у", "к", "е", "н", "г", "ш", "щ", "з", "х", "ъ"],
  ["ф", "ы", "в", "а", "п", "р", "о", "л", "д", "ж", "э"],
  ["я", "ч", "с", "м", "и", "т", "ь", "б", "ю", "ё"],
] as const;

const CYRILLIC_PUNCTUATION = [",", ".", "?", "!", "-"] as const;

const KEY_BASE =
  "flex h-9 items-center justify-center rounded-md border border-white/[0.10] bg-gradient-to-b from-white/[0.10] to-white/[0.03] font-mono text-xs text-zinc-100 shadow-[0_2px_0_rgba(0,0,0,0.35)] transition-all hover:-translate-y-px hover:border-sky-500/40 hover:bg-sky-500/10 active:translate-y-px active:shadow-none md:text-sm";

const KEY_MODIFIER =
  "flex h-9 items-center justify-center rounded-md border border-sky-500/20 bg-gradient-to-b from-sky-500/15 to-sky-500/[0.05] font-mono text-xs text-sky-100 shadow-[0_2px_0_rgba(0,0,0,0.35)] transition-all hover:-translate-y-px hover:border-sky-500/40 active:translate-y-px active:shadow-none md:text-sm";

function formatTime(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function Metric({
  value,
  label,
  hint,
}: {
  value: number | string;
  label: string;
  hint?: string;
}) {
  return (
    <div
      title={hint}
      className="rounded-lg border border-white/[0.06] bg-white/[0.02] px-3 py-2 text-center"
    >
      <p className="font-mono text-lg text-sky-200">{value}</p>
      <p className="text-[10px] uppercase tracking-wide text-zinc-500">{label}</p>
    </div>
  );
}

function countWords(value: string) {
  const trimmed = value.trim();
  return trimmed ? trimmed.split(/\s+/).length : 0;
}

function InstructionBanner({ lang }: { lang: Lang }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="rounded-lg border border-white/[0.06] bg-white/[0.02]">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        className="flex w-full items-center gap-2 px-3 py-2 text-left text-[11px] text-zinc-400 transition-colors hover:text-zinc-200"
      >
        <Info className="h-3.5 w-3.5 shrink-0 text-sky-300" />
        {t("dictHowItWorks", lang)}
        <ChevronRight
          className={cn("ml-auto h-3.5 w-3.5 transition-transform", open && "rotate-90")}
        />
      </button>
      {open ? (
        <div className="space-y-1 border-t border-white/[0.06] px-3 py-2.5">
          <p className="text-xs leading-relaxed text-sky-100">{t("dictInstructions", lang)}</p>
          <p className="text-[11px] text-zinc-400">{t("dictFidelityNote", lang)}</p>
          <p className="text-[11px] text-zinc-500">{t("dictAllLevelsNote", lang)}</p>
          <p className="text-[11px] text-zinc-500">{t("dictLengthProgression", lang)}</p>
        </div>
      ) : null}
    </div>
  );
}

interface LevelSummary {
  level: DictadoLevel;
  approved: number;
  total: number;
  unlocked: boolean;
}

function DictadoCatalog({
  lang,
  level,
  levelTexts,
  levelSummaries,
  levelUnlocked,
  model,
  hydrated,
  notice,
  mastery,
  onLevelChange,
  onStart,
  onOpenVocabPanel,
  onClear,
}: {
  lang: Lang;
  level: DictadoLevel;
  levelTexts: DictadoText[];
  levelSummaries: LevelSummary[];
  levelUnlocked: boolean;
  model: ProgressModel;
  hydrated: boolean;
  mastery: WordMastery;
  notice: string | null;
  onLevelChange: (level: DictadoLevel) => void;
  onStart: (id: string, mode: AttemptMode) => void;
  onOpenVocabPanel: () => void;
  onClear: () => void;
}) {
  const [confirmClear, setConfirmClear] = useState(false);
  const totals = useMemo(() => {
    const wordsByText = new Map(
      levelTexts.map((text) => [text.id, new Set(getUniqueWords([text]))] as const)
    );
    return {
      sentences: levelTexts.reduce((sum, text) => sum + getDictadoMetrics(text).sentenceCount, 0),
      // Vocabulario del nivel: cada palabra cuenta una sola vez aunque aparezca en varios textos.
      uniqueWords: getUniqueWords(levelTexts).length,
      wordsByText,
    };
  }, [levelTexts]);

  const approvedCount = levelTexts.filter((text) => Boolean(model.approvals[text.id])).length;
  const currentIndex = levelTexts.findIndex(
    (text) => !model.approvals[text.id] && model.unlocked.has(text.id)
  );
  const focusIndex = currentIndex >= 0 ? currentIndex : levelTexts.length - 1;
  const focusTitle = levelTexts[focusIndex]?.title ?? levelTexts[0]?.title ?? "";
  const chainPct = levelTexts.length
    ? Math.round((approvedCount / levelTexts.length) * 100)
    : 0;
  const title = fillTemplate(t("dictTitleLevel", lang), { level });

  const renderCard = (text: DictadoText, index: number) => {
    const metrics = getDictadoMetrics(text);
    const unlocked = canStartDictadoText(
      text.id,
      "progress",
      TEMP_UNLOCK_ALL_LEVELS,
      levelUnlocked,
      model.unlocked,
      model.approvals
    );
    const approved = Boolean(model.approvals[text.id]);
    const requiredRule = model.requiredRuleByText[text.id] ?? "ignoreCaseAndPeriods";
    const relocked = Boolean(model.history[text.id]);
    const statusKey = !unlocked
      ? "dictStatusLocked"
      : approved
        ? "dictStatusApproved"
        : relocked
          ? "dictStatusNotApproved"
          : "dictStatusAvailable";
    const statusClass = !unlocked
      ? "border-zinc-600 bg-zinc-500/10 text-zinc-300"
      : approved
        ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
        : relocked
          ? "border-amber-500/30 bg-amber-500/10 text-amber-300"
          : "border-sky-500/30 bg-sky-500/10 text-sky-300";
    const ownWords = totals.wordsByText.get(text.id)?.size ?? 0;
    const seenHere = totals.wordsByText.get(text.id)
      ? [...(totals.wordsByText.get(text.id) as Set<string>)].filter((word) =>
          model.seenWords.has(word)
        ).length
      : 0;

    return (
      <Card
        key={text.id}
        className={cn(
          "glass-elevated gap-0 border-white/[0.08] py-0 transition-colors",
          unlocked ? "hover:border-sky-500/40" : "opacity-70"
        )}
      >
        <CardContent className="p-3.5">
          <div className="flex flex-wrap items-start gap-3">
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={cn(
                    "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border font-mono text-[11px]",
                    statusClass
                  )}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="truncate font-serif text-lg text-zinc-100">{text.title}</h3>
                <span className={cn("rounded-full border px-2 py-0.5 text-[10px]", statusClass)}>
                  {t(statusKey, lang)}
                </span>
              </div>
              <p
                className="mt-1.5 truncate text-[11px] text-zinc-500"
                title={`${text.provenanceNote} · ${t("dictProvenanceLabel", lang)}`}
              >
                <span className="text-zinc-400">{t("dictSource", lang)}:</span> {text.sourceLabel}
              </p>
              <p className="mt-1 truncate text-[11px] text-zinc-500">
                {fillTemplate(t("dictVocabFocusLabel", lang), {
                  focus: focusLabel(text.focus, lang),
                })}{" "}
                ·{" "}
                {fillTemplate(t("dictVocabTargetWords", lang), {
                  count: String(text.targetWords.length),
                })}
              </p>
              {!unlocked ? (
                <p className="mt-1 text-[11px] text-amber-300/80">{t("dictLockedReason", lang)}</p>
              ) : null}
            </div>
            {/* En móvil los botones bajan a su propia fila: al lado del texto dejaban el
                título y los datos en ~150 px y se cortaban con puntos suspensivos. */}
            <div className="flex basis-full shrink-0 flex-row flex-wrap gap-1.5 sm:basis-auto sm:flex-col">
              <Button
                type="button"
                size="sm"
                disabled={!hydrated || !unlocked}
                onClick={() => onStart(text.id, "progress")}
                className="bg-sky-500/90 text-white hover:bg-sky-500 disabled:opacity-40"
              >
                {t("dictAction", lang)}
              </Button>
              {approved ? (
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  disabled={!hydrated}
                  onClick={() => onStart(text.id, "reinforcement")}
                  className="border border-amber-500/30 text-[11px] text-amber-300 hover:bg-amber-500/10"
                >
                  {t("dictRepeatPractice", lang)}
                </Button>
              ) : null}
            </div>
          </div>

          <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-white/[0.06] pt-2 text-[11px] text-zinc-500">
            <span>
              <span className="font-mono text-zinc-200">{metrics.sentenceCount}</span>{" "}
              {t("dictSentences", lang)}
            </span>
            <span className="h-3 w-px bg-white/10" />
            <span title={t("dictUniqueWordsHint", lang)}>
              <span className="font-mono text-zinc-200">{ownWords}</span>{" "}
              {t("dictUniqueWords", lang)}
            </span>
            <span className="h-3 w-px bg-white/10" />
            <span>
              <span className="font-mono text-zinc-200">
                {Math.ceil(metrics.durationSec / 60)}
              </span>{" "}
              {t("dictMinApprox", lang)}
            </span>
            <span className="h-3 w-px bg-white/10" />
            <span title={t("dictHelpSeen", lang)}>
              {fillTemplate(t("dictSeenProgress", lang), {
                seen: String(seenHere),
                total: String(ownWords),
              })}
            </span>
            <span className="h-3 w-px bg-white/10" />
            <span>
              {t("dictRuleRequired", lang)}: {t(RULE_KEYS[requiredRule], lang)}
            </span>
          </div>
        </CardContent>
      </Card>
    );
  };

  return (
    <div className="animate-fade-in space-y-5">
      <p className="text-xs text-zinc-500">
        {t("dictBreadcrumbAll", lang)} / {title}
      </p>

      <Card className="glass-elevated border-white/[0.08] glow-soft overflow-hidden">
        <div className="h-1.5 bg-gradient-to-r from-sky-400 to-sky-500" />
        <CardHeader>
          <div className="flex items-start gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-sky-500/30 bg-sky-500/10 text-sky-300">
              <PenLine className="h-7 w-7" />
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <CardTitle className="font-serif text-3xl text-gradient-light md:text-4xl">
                  {title}
                </CardTitle>
                <Badge className="border-sky-500/30 bg-sky-500/15 text-sky-200">{level}</Badge>
                <span className="text-sm text-zinc-400">{t(LEVEL_LABEL_KEYS[level], lang)}</span>
              </div>
              <CardDescription className="mt-2 text-sm">
                {fillTemplate(t("dictCatalogDesc", lang), { level })}
              </CardDescription>
            </div>
          </div>
        </CardHeader>
      </Card>

      <section className="space-y-2">
        <h2 className="text-sm font-medium text-zinc-200">{t("dictLevels", lang)}</h2>
        <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
          {levelSummaries.map((summary) => {
            const active = summary.level === level;
            return (
              <button
                key={summary.level}
                type="button"
                aria-pressed={active}
                disabled={!summary.unlocked || !hydrated}
                onClick={() => onLevelChange(summary.level)}
                className={cn(
                  "rounded-xl border px-3 py-2.5 text-left transition-colors disabled:cursor-not-allowed disabled:opacity-50",
                  active
                    ? "border-sky-500/50 bg-sky-500/15 text-sky-100"
                    : "border-white/[0.08] bg-white/[0.02] text-zinc-300 hover:border-sky-500/30"
                )}
              >
                <span className="flex items-center gap-2">
                  <span className="font-mono text-sm font-semibold">{summary.level}</span>
                  <span className="truncate text-[11px] text-zinc-400">
                    {t(LEVEL_LABEL_KEYS[summary.level], lang)}
                  </span>
                  {!summary.unlocked ? <Lock className="ml-auto h-3.5 w-3.5" /> : null}
                </span>
                <span className="mt-1 block text-[10px] text-zinc-500">
                  {fillTemplate(t("dictLevelProgress", lang), {
                    done: String(summary.approved),
                    total: String(summary.total),
                  })}
                </span>
              </button>
            );
          })}
        </div>
        {!levelUnlocked ? (
          <p className="rounded-lg border border-amber-500/25 bg-amber-500/[0.07] px-3 py-2 text-[11px] text-amber-200">
            {t("dictLevelLocked", lang)}
          </p>
        ) : null}
      </section>

      <div className="grid grid-cols-2 gap-2 md:grid-cols-3">
        <Metric value={levelTexts.length} label={t("dictTextCount", lang)} />
        <Metric value={totals.sentences} label={t("dictSentences", lang)} />
        <Metric
          value={totals.uniqueWords}
          label={t("dictUniqueWords", lang)}
          hint={t("dictUniqueWordsTotalHint", lang)}
        />
      </div>

      <div className="space-y-2 rounded-lg border border-sky-500/20 bg-sky-500/[0.05] px-3 py-2.5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <span className="text-xs font-medium text-sky-100" title={t("dictMasteryHint", lang)}>
            {t("dictMasteryTitle", lang)}
          </span>
          <span className="font-mono text-sm text-sky-200">
            {mastery.secured}/{mastery.total} · {mastery.pct}%
          </span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-white/[0.08]">
          <div
            className="h-full rounded-full bg-gradient-to-r from-sky-400 to-emerald-400 transition-[width]"
            style={{ width: `${mastery.pct}%` }}
          />
        </div>
      </div>

      <Card className="glass-elevated border-sky-500/20 bg-sky-500/[0.05] py-0">
        <CardContent className="p-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm font-medium text-sky-100" title={t("dictChainHint", lang)}>
              {t("dictChainTitle", lang)}
            </span>
            <span className="rounded-full border border-sky-500/30 bg-sky-500/10 px-2 py-0.5 text-[10px] text-sky-200">
              {fillTemplate(t("dictChainStep", lang), {
                current: String(focusIndex + 1),
                total: String(levelTexts.length),
              })}
            </span>
            <span className="ml-auto text-[11px] text-zinc-400">
              {fillTemplate(t("dictChainProgress", lang), {
                done: String(approvedCount),
                total: String(levelTexts.length),
              })}
            </span>
          </div>
          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-sky-400 to-emerald-400 transition-[width]"
              style={{ width: `${chainPct}%` }}
            />
          </div>
          <p className="mt-2 text-[11px] text-sky-200/80">
            {fillTemplate(t("dictChainNext", lang), { title: focusTitle })}
          </p>
        </CardContent>
      </Card>

      <InstructionBanner lang={lang} />

      <div className="flex flex-wrap items-center gap-2 rounded-lg border border-white/[0.06] bg-white/[0.02] px-3 py-2 text-[11px] text-zinc-400">
        <span title={t("dictHelpSeen", lang)}>
          {fillTemplate(t("dictSeenProgress", lang), {
            seen: String(model.seenWords.size),
            total: String(totals.uniqueWords),
          })}
        </span>
        <div className="ml-auto flex flex-wrap items-center gap-2">
          {confirmClear ? (
            <>
              <span className="text-amber-300">{t("dictClearConfirm", lang)}</span>
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => {
                  onClear();
                  setConfirmClear(false);
                }}
                className="border-amber-500/40 text-amber-300 hover:bg-amber-500/10"
              >
                {t("dictClearAction", lang)}
              </Button>
              <Button
                type="button"
                size="sm"
                variant="ghost"
                onClick={() => setConfirmClear(false)}
                className="text-zinc-400"
              >
                {t("dictBackToList", lang)}
              </Button>
            </>
          ) : (
            <Button
              type="button"
              size="sm"
              variant="ghost"
              onClick={() => setConfirmClear(true)}
              title={t("dictClearNotice", lang)}
              className="text-zinc-400 hover:text-amber-300"
            >
              {t("dictClearAction", lang)}
            </Button>
          )}
        </div>
      </div>

      {TEMP_UNLOCK_ALL_LEVELS ? (
        <div className="rounded-lg border border-amber-500/25 bg-amber-500/[0.07] px-3 py-2 text-xs text-amber-200">
          {t("dictTempUnlockNotice", lang)}
        </div>
      ) : null}

      {notice ? (
        <div className="rounded-lg border border-sky-500/25 bg-sky-500/[0.07] px-3 py-2 text-xs text-sky-200">
          {notice}
        </div>
      ) : null}

      <section className="space-y-2">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-sm font-medium text-zinc-200">{title}</h2>
          <span className="text-xs text-zinc-500">
            {levelTexts.length} {t("dictTextCount", lang)}
          </span>
        </div>
        <div className="grid gap-2 md:grid-cols-2">
          {levelTexts.map((text, index) => renderCard(text, index))}
        </div>
      </section>
    </div>
  );
}

type VocabFilter = DictadoVocabCategory | "all";

/** Panel de vocabulario y práctica de palabras; nunca escribe progreso. */
function DictadoVocabPanel({
  lang,
  level,
  consolidated,
  onLevelChange,
  onBack,
}: {
  lang: Lang;
  level: DictadoLevel;
  consolidated: ReadonlySet<string>;
  onLevelChange: (level: DictadoLevel) => void;
  onBack: () => void;
}) {
  const [category, setCategory] = useState<VocabFilter>("all");
  const [practicing, setPracticing] = useState(false);
  const [wordIndex, setWordIndex] = useState(0);
  const [answer, setAnswer] = useState("");
  const [checked, setChecked] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [audioError, setAudioError] = useState(false);
  const aliveRef = useRef(true);
  const { play, stop, loading } = useTTS();

  const vocabulary = useMemo(() => getLevelVocabulary(level), [level]);
  const focusKeys = useMemo(() => getLevelFocusKeys(level), [level]);
  const categories = useMemo(
    () =>
      DICTADO_VOCAB_CATEGORIES.filter((item) =>
        vocabulary.some((word) => word.category === item)
      ),
    [vocabulary]
  );
  const filtered = useMemo(
    () => (category === "all" ? vocabulary : vocabulary.filter((item) => item.category === category)),
    [category, vocabulary]
  );
  const consolidatedCount = useMemo(
    () => vocabulary.filter((item) => consolidated.has(vocabKey(item.word))).length,
    [consolidated, vocabulary]
  );
  const current: DictadoVocabItem | null =
    filtered[Math.min(wordIndex, Math.max(0, filtered.length - 1))] ?? null;

  useEffect(() => {
    aliveRef.current = true;
    return () => {
      aliveRef.current = false;
      stop();
    };
  }, [stop]);

  const resetWordState = () => {
    setWordIndex(0);
    setAnswer("");
    setChecked(false);
    setIsCorrect(false);
    setAudioError(false);
  };

  const selectCategory = (next: VocabFilter) => {
    stop();
    setCategory(next);
    resetWordState();
  };

  const startPractice = () => {
    stop();
    resetWordState();
    setPracticing(true);
  };

  const leavePractice = () => {
    stop();
    resetWordState();
    setPracticing(false);
  };

  const exit = () => {
    stop();
    onBack();
  };

  const listen = async (word: string) => {
    stop();
    setAudioError(false);
    const info = await play(word);
    if (!aliveRef.current) return;
    if (!info || !info.russian) setAudioError(true);
  };

  const move = (nextIndex: number) => {
    stop();
    setWordIndex(Math.max(0, Math.min(filtered.length - 1, nextIndex)));
    setAnswer("");
    setChecked(false);
    setIsCorrect(false);
    setAudioError(false);
  };

  const check = () => {
    if (!current) return;
    const expected = normalizeRussian(current.word, "ignoreCaseAndPeriods");
    const given = normalizeRussian(answer, "ignoreCaseAndPeriods");
    setIsCorrect(expected === given);
    setChecked(true);
  };

  const visibleCategories = category === "all" ? categories : [category];
  const position = filtered.length ? Math.min(wordIndex, filtered.length - 1) + 1 : 0;

  return (
    <div className="animate-fade-in space-y-5">
      <div className="flex flex-wrap items-center gap-3">
        <Button type="button" variant="ghost" size="sm" onClick={exit} className="text-zinc-400">
          <ArrowLeft className="h-4 w-4" />
          {t("dictVocabBack", lang)}
        </Button>
        <span className="text-xs text-zinc-500">
          {t("dictBreadcrumbAll", lang)} / {t("dictVocabPanelTitle", lang)}
        </span>
      </div>

      <Card className="glass-elevated border-white/[0.08] glow-soft overflow-hidden">
        <div className="h-1.5 bg-gradient-to-r from-sky-400 to-sky-500" />
        <CardHeader>
          <div className="flex items-start gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-sky-500/30 bg-sky-500/10 text-sky-300">
              <BookOpen className="h-7 w-7" />
            </div>
            <div className="min-w-0">
              <CardTitle className="font-serif text-3xl text-gradient-light md:text-4xl">
                {t("dictVocabPanelTitle", lang)}
              </CardTitle>
              <CardDescription className="mt-2 text-sm">
                {t("dictVocabPanelDesc", lang)}
              </CardDescription>
              <p className="mt-2 text-[11px] text-zinc-500" title={t("dictVocabConsolidatedHint", lang)}>
                {fillTemplate(t("dictSeenProgress", lang), {
                  seen: String(consolidatedCount),
                  total: String(vocabulary.length),
                })}
              </p>
            </div>
          </div>
        </CardHeader>
      </Card>

      <section className="space-y-2">
        <h2 className="text-sm font-medium text-zinc-200">{t("dictLevels", lang)}</h2>
        <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
          {DICTADO_LEVELS.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={item === level}
              onClick={() => onLevelChange(item)}
              className={cn(
                "rounded-xl border px-3 py-2 text-left text-sm transition-colors",
                item === level
                  ? "border-sky-500/50 bg-sky-500/15 text-sky-100"
                  : "border-white/[0.08] bg-white/[0.02] text-zinc-300 hover:border-sky-500/30"
              )}
            >
              <span className="font-mono">{item}</span>{" "}
              <span className="text-[11px] text-zinc-400">{t(LEVEL_LABEL_KEYS[item], lang)}</span>
            </button>
          ))}
        </div>
      </section>

      {practicing ? (
        <Card className="glass-elevated border-sky-500/20 bg-sky-500/[0.05]">
          <CardContent className="space-y-4 p-4">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-sm font-medium text-sky-100">
                {t("dictVocabPracticeTitle", lang)}
              </h2>
              <span className="font-mono text-xs text-zinc-400">
                {position} / {filtered.length}
              </span>
              <Button
                type="button"
                size="sm"
                variant="ghost"
                onClick={leavePractice}
                className="ml-auto text-zinc-400 hover:text-sky-300"
              >
                {t("dictVocabPracticeExit", lang)}
              </Button>
            </div>
            <p className="text-[11px] text-zinc-400">{t("dictVocabPracticeHint", lang)}</p>

            {current ? (
              <>
                <div className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-4 text-center">
                  <p className="text-[10px] uppercase tracking-wide text-zinc-500">
                    {t("dictVocabTranslation", lang)}
                  </p>
                  <p className="mt-1 font-serif text-2xl text-zinc-100">
                    {lang === "es" ? current.es : current.en}
                  </p>
                  <p className="mt-1 text-[11px] text-zinc-500">
                    {t(VOCAB_CATEGORY_KEYS[current.category], lang)}
                  </p>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    disabled={loading}
                    onClick={() => listen(current.word)}
                    className="mt-3 border-sky-500/30 text-sky-200 hover:bg-sky-500/10"
                  >
                    <Play className="h-3.5 w-3.5" />
                    {t("dictListen", lang)}
                  </Button>
                </div>

                {audioError ? (
                  <p className="text-[11px] text-red-300">{t("dictAudioError", lang)}</p>
                ) : null}

                <div className="flex flex-wrap gap-2">
                  <Input
                    value={answer}
                    onChange={(event) => setAnswer(event.target.value)}
                    onKeyDown={(event) => {
                      if (event.key !== "Enter") return;
                      event.preventDefault();
                      if (checked) move(wordIndex + 1);
                      else check();
                    }}
                    placeholder={t("dictVocabTypeWord", lang)}
                    aria-label={t("dictVocabTypeWord", lang)}
                    className="min-w-0 flex-1"
                  />
                  <Button
                    type="button"
                    onClick={check}
                    disabled={!answer.trim() || checked}
                    className="bg-sky-500/90 text-white hover:bg-sky-500 disabled:opacity-40"
                  >
                    {t("dictVocabCheck", lang)}
                  </Button>
                </div>

                {checked ? (
                  <div
                    className={cn(
                      "rounded-lg border px-3 py-2 text-sm",
                      isCorrect
                        ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                        : "border-red-500/30 bg-red-500/10 text-red-300"
                    )}
                  >
                    <p className="font-medium">
                      {t(isCorrect ? "dictVocabCorrect" : "dictVocabIncorrect", lang)}
                    </p>
                    <p className="mt-1 font-serif text-lg">{current.word}</p>
                  </div>
                ) : null}

                <div className="flex flex-wrap gap-2">
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    disabled={position <= 1}
                    onClick={() => move(wordIndex - 1)}
                    className="text-zinc-400"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    {t("dictVocabPrev", lang)}
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    disabled={position >= filtered.length}
                    onClick={() => move(wordIndex + 1)}
                    className="ml-auto text-zinc-400"
                  >
                    {t("dictVocabNext", lang)}
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              </>
            ) : (
              <p className="text-sm text-zinc-400">{t("dictVocabNoWords", lang)}</p>
            )}
          </CardContent>
        </Card>
      ) : (
        <>
          <section className="space-y-2">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="text-sm font-medium text-zinc-200">
                {t("dictVocabCategories", lang)}
              </h2>
              <Button
                type="button"
                size="sm"
                disabled={!vocabulary.length}
                onClick={startPractice}
                className="bg-sky-500/90 text-white hover:bg-sky-500 disabled:opacity-40"
              >
                {t("dictVocabPractice", lang)}
              </Button>
            </div>
            <div className="flex flex-wrap gap-2">
              {(["all", ...categories] as VocabFilter[]).map((item) => (
                <button
                  key={item}
                  type="button"
                  aria-pressed={item === category}
                  onClick={() => selectCategory(item)}
                  className={cn(
                    "rounded-full border px-3 py-1 text-[11px] transition-colors",
                    item === category
                      ? "border-sky-500/50 bg-sky-500/15 text-sky-200"
                      : "border-white/[0.08] bg-white/[0.02] text-zinc-400 hover:border-sky-500/30"
                  )}
                >
                  {t(item === "all" ? "dictVocabAllCategories" : VOCAB_CATEGORY_KEYS[item], lang)}
                </button>
              ))}
            </div>
          </section>

          <section className="space-y-2">
            <h2 className="text-sm font-medium text-zinc-200">{t("dictVocabFocus", lang)}</h2>
            <div className="flex flex-wrap gap-2">
              {focusKeys.map((key) => (
                <span
                  key={key}
                  className="rounded-full border border-white/[0.08] bg-white/[0.02] px-2.5 py-1 text-[11px] text-zinc-400"
                >
                  {focusLabel(key, lang)}
                </span>
              ))}
            </div>
          </section>

          <section className="space-y-4">
            {visibleCategories.map((item) => {
              const items = vocabulary.filter((word) => word.category === item);
              if (!items.length) return null;
              return (
                <div key={item} className="space-y-2">
                  <h3 className="text-xs font-medium uppercase tracking-wide text-zinc-500">
                    {t(VOCAB_CATEGORY_KEYS[item], lang)}
                  </h3>
                  <div className="grid gap-2 md:grid-cols-2">
                    {items.map((word) => {
                      const done = consolidated.has(vocabKey(word.word));
                      return (
                        <div
                          key={vocabKey(word.word)}
                          className="flex flex-wrap items-center gap-2 rounded-lg border border-white/[0.08] bg-white/[0.02] px-3 py-2"
                        >
                          <span className="font-serif text-base text-zinc-100">{word.word}</span>
                          <span className="min-w-0 flex-1 truncate text-xs text-zinc-400">
                            {lang === "es" ? word.es : word.en}
                          </span>
                          <span
                            className={cn(
                              "rounded-full border px-2 py-0.5 text-[10px]",
                              done
                                ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                                : "border-zinc-600/50 bg-zinc-500/10 text-zinc-400"
                            )}
                          >
                            {t(done ? "dictVocabConsolidated" : "dictVocabPending", lang)}
                          </span>
                          <Button
                            type="button"
                            size="icon"
                            variant="ghost"
                            disabled={loading}
                            title={t("dictVocabListenWord", lang)}
                            aria-label={t("dictVocabListenWord", lang)}
                            onClick={() => listen(word.word)}
                            className="h-7 w-7 text-sky-300 hover:bg-sky-500/10"
                          >
                            <Play className="h-3.5 w-3.5" />
                          </Button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </section>

          {audioError ? (
            <p className="text-[11px] text-red-300">{t("dictAudioError", lang)}</p>
          ) : null}
        </>
      )}
    </div>
  );
}

interface ReviewRow {
  phrase: DictadoText["phrases"][number];
  correction: PhraseCorrection;
  invalidAudio: boolean;
}

/** Una letra dentro de la comparación carácter a carácter de una palabra. */
function CharDiffView({
  parts,
  side,
}: {
  parts: CharDiffToken[];
  side: "actual" | "expected";
}) {
  return (
    <>
      {parts.map((part) => {
        if (side === "actual") {
          if (part.kind === "missing") {
            return (
              <span
                key={part.index}
                className="mx-px rounded bg-red-500/10 text-red-300 line-through decoration-red-400/70 underline-offset-2"
              >
                {part.expected}
              </span>
            );
          }
          const cls =
            part.kind === "correct"
              ? "text-zinc-300"
              : "rounded bg-red-500/15 text-red-300 underline decoration-red-400/70 underline-offset-2";
          return (
            <span key={part.index} className={cls}>
              {part.actual}
            </span>
          );
        }

        if (part.kind === "extra") return null;
        const cls =
          part.kind === "correct"
            ? "text-emerald-300"
            : "rounded font-semibold text-emerald-200 underline decoration-emerald-400/60 underline-offset-2";
        return (
          <span key={part.index} className={cls}>
            {part.expected}
          </span>
        );
      })}
    </>
  );
}

/** Una palabra coloreada dentro de una línea de la revisión. */
function ReviewTokenView({ token, side }: { token: ReviewToken; side: "actual" | "expected" }) {
  if (token.kind === "wrong" && token.expected && token.actual) {
    return <CharDiffView parts={alignChars(token.expected, token.actual)} side={side} />;
  }

  if (side === "actual") {
    if (token.kind === "missing") {
      return (
        <span className="rounded px-0.5 text-red-300/60 line-through">{token.expected}</span>
      );
    }
    const cls =
      token.kind === "correct"
        ? "text-zinc-300"
        : "rounded bg-red-500/15 text-red-300";
    return <span className={cls}>{token.actual}</span>;
  }

  if (token.kind === "extra") return null;
  const cls =
    token.kind === "correct"
      ? "text-emerald-300"
      : "rounded font-semibold text-emerald-200 underline decoration-emerald-400/60 underline-offset-2";
  return <span className={cls}>{token.expected}</span>;
}

const STATUS_KEYS: Record<ReviewTokenKind, UIKey> = {
  correct: "dictTokenCorrect",
  wrong: "dictTokenWrong",
  missing: "dictTokenMissing",
  extra: "dictTokenExtra",
};

const TOKEN_DOT: Record<ReviewTokenKind, string> = {
  correct: "bg-emerald-400",
  wrong: "bg-red-400",
  missing: "bg-amber-400",
  extra: "bg-violet-400",
};
const TOKEN_KINDS: ReviewTokenKind[] = ["correct", "wrong", "missing", "extra"];

/** Teclado cirílico contextual: se monta debajo de la frase activa. */
function CyrillicKeyboard({
  lang,
  upper,
  onToggleUpper,
  onInsert,
  onBackspace,
  onClose,
}: {
  lang: Lang;
  upper: boolean;
  onToggleUpper: () => void;
  onInsert: (char: string) => void;
  onBackspace: () => void;
  onClose: () => void;
}) {
  return (
    <div className="rounded-lg border border-sky-500/20 bg-sky-500/[0.04] p-3">
      <div className="flex items-start gap-2">
        <div className="min-w-0 flex-1">
          <p className="font-medium text-sky-100">{t("dictKeyboardTitle", lang)}</p>
          <p className="mt-0.5 text-[11px] text-zinc-500">{t("dictKeyboardHint", lang)}</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label={t("dictKeyboardClose", lang)}
          className="rounded p-1 text-zinc-500 transition-colors hover:text-zinc-200"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="mx-auto mt-3 max-w-xl rounded-xl border border-white/[0.10] bg-zinc-950/30 p-2 shadow-inner">
        <div className="mb-1.5 flex items-center gap-1 px-1">
          <span className="h-1.5 w-1.5 rounded-full bg-red-400/60" />
          <span className="h-1.5 w-1.5 rounded-full bg-amber-400/60" />
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/60" />
          <span className="ml-auto font-mono text-[9px] uppercase tracking-widest text-zinc-500">
            RU · ЙЦУКЕН
          </span>
        </div>

        <div className="space-y-1.5">
          {CYRILLIC_ROWS.map((row, rowIndex) => (
            <div key={rowIndex} className="grid grid-cols-[repeat(24,minmax(0,1fr))]">
              {row.map((char, keyIndex) => {
                const shown = upper ? char.toUpperCase() : char;
                const stagger =
                  rowIndex === 1 && keyIndex === 0
                    ? "col-start-2"
                    : rowIndex === 2 && keyIndex === 0
                      ? "col-start-3"
                      : "";
                return (
                  <button
                    key={char}
                    type="button"
                    onMouseDown={(event) => event.preventDefault()}
                    onClick={() => onInsert(shown)}
                    className={cn(KEY_BASE, "col-span-2 mx-[2px]", stagger)}
                  >
                    {shown}
                  </button>
                );
              })}
            </div>
          ))}

          <div className="grid grid-cols-[repeat(24,minmax(0,1fr))]">
            {CYRILLIC_PUNCTUATION.map((char, index) => (
              <button
                key={char}
                type="button"
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => onInsert(char)}
                className={cn(
                  KEY_BASE,
                  "col-span-2 mx-[2px]",
                  index === 0 && "col-start-8"
                )}
              >
                {char}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-[repeat(24,minmax(0,1fr))]">
            <button
              type="button"
              onMouseDown={(event) => event.preventDefault()}
              aria-label={t("dictKeyboardShift", lang)}
              aria-pressed={upper}
              onClick={onToggleUpper}
              className={cn(
                KEY_MODIFIER,
                "col-span-4 col-start-2 mx-[2px]",
                upper && "border-sky-500/50 bg-sky-500/25"
              )}
            >
              ⇧
            </button>
            <button
              type="button"
              onMouseDown={(event) => event.preventDefault()}
              aria-label={t("dictKeyboardSpace", lang)}
              onClick={() => onInsert(" ")}
              className={cn(KEY_MODIFIER, "col-span-14 mx-[2px]")}
            >
              ␣
            </button>
            <button
              type="button"
              onMouseDown={(event) => event.preventDefault()}
              aria-label={t("dictKeyboardBackspace", lang)}
              onClick={onBackspace}
              className={cn(KEY_MODIFIER, "col-span-4 mx-[2px]")}
            >
              ⌫
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function getPhraseStatus(row: ReviewRow): ReviewTokenKind {
  if (row.correction.correct && !row.invalidAudio) return "correct";
  if (row.correction.tokens.some((token) => token.kind === "wrong" || token.kind === "extra")) {
    return "wrong";
  }
  return "missing";
}

function DictadoExercise({
  text,
  lang,
  mode,
  requiredRule,
  notice,
  nextId,
  mastery,
  onExit,
  onNext,
  onAttempt,
  onWordResults,
  onResetMastery,
}: {
  text: DictadoText;
  lang: Lang;
  mode: AttemptMode;
  requiredRule: DictadoRule;
  notice: string | null;
  nextId: string | null;
  mastery: WordMastery;
  onExit: () => void;
  onNext: () => void;
  onAttempt: (facts: AttemptFacts, rule: DictadoRule, mode: AttemptMode) => void;
  onWordResults: (results: WordResult[]) => void;
  onResetMastery: () => void;
}) {
  const rule = requiredRule;
  const nextTitle = nextId ? getDictadoText(nextId)?.title ?? null : null;
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [index, setIndex] = useState(0);
  const [tab, setTab] = useState<ExerciseTab>("phrase");
  const [helpOpen, setHelpOpen] = useState(false);
  const [cyrillicUpper, setCyrillicUpper] = useState(false);
  const [reviewed, setReviewed] = useState(false);
  const [startedAt, setStartedAt] = useState(() => Date.now());
  const [elapsed, setElapsed] = useState(0);
  const [invalidPhraseIds, setInvalidPhraseIds] = useState<string[]>([]);
  const [audioError, setAudioError] = useState(false);
  const [heardPhraseIds, setHeardPhraseIds] = useState<string[]>([]);
  const aliveRef = useRef(true);
  const focusNextInputRef = useRef(false);
  const inputRefs = useRef<Record<string, HTMLInputElement | null>>({});
  const lastFocusedIdRef = useRef<string | null>(null);
  const pendingCaretRef = useRef<{ phraseId: string; caret: number } | null>(null);
  const { play, stop, loading, audioInfo } = useTTS();

  const metrics = useMemo(() => getDictadoMetrics(text), [text]);
  const phrase = text.phrases[index];

  useEffect(() => {
    aliveRef.current = true;
    return () => {
      aliveRef.current = false;
      stop();
    };
  }, [stop]);

  useEffect(() => {
    if (reviewed) return;
    const timer = window.setInterval(() => {
      setElapsed(Math.floor((Date.now() - startedAt) / 1000));
    }, 250);
    return () => window.clearInterval(timer);
  }, [reviewed, startedAt]);

  useEffect(() => {
    if (!focusNextInputRef.current || reviewed || tab !== "phrase") return;
    focusNextInputRef.current = false;
    const active = text.phrases[index];
    if (active) {
      lastFocusedIdRef.current = active.phraseId;
      inputRefs.current[active.phraseId]?.focus({ preventScroll: true });
    }
  }, [index, reviewed, tab, text.phrases]);

  useEffect(() => {
    const pending = pendingCaretRef.current;
    if (!pending) return;
    pendingCaretRef.current = null;
    const node = inputRefs.current[pending.phraseId];
    if (!node) return;
    node.focus({ preventScroll: true });
    node.setSelectionRange(pending.caret, pending.caret);
  }, [answers]);

  const goToPhrase = useCallback(
    (nextIndex: number) => {
      stop();
      setAudioError(false);
      focusNextInputRef.current = true;
      setIndex(Math.max(0, Math.min(text.phrases.length - 1, nextIndex)));
    },
    [stop, text.phrases.length]
  );

  const listen = async (targetIndex: number = index) => {
    stop();
    setAudioError(false);
    const target = text.phrases[targetIndex];
    if (!target) return;
    const info = await play(target.text);
    if (!aliveRef.current) return;
    if (!info) {
      setAudioError(true);
      return;
    }
    if (!info.russian) {
      setAudioError(true);
      setInvalidPhraseIds((prev) =>
        prev.includes(target.phraseId) ? prev : [...prev, target.phraseId]
      );
      return;
    }
    setHeardPhraseIds((prev) =>
      prev.includes(target.phraseId) ? prev : [...prev, target.phraseId]
    );
    lastFocusedIdRef.current = target.phraseId;
    inputRefs.current[target.phraseId]?.focus({ preventScroll: true });
  };

  const editAnswer = (phraseId: string, action: "insert" | "backspace", char?: string) => {
    const current = answers[phraseId] ?? "";
    const node = inputRefs.current[phraseId];
    const start = node?.selectionStart ?? current.length;
    const end = node?.selectionEnd ?? current.length;
    let next = current;
    let caret = start;

    if (action === "insert") {
      const inserted = char ?? "";
      next = current.slice(0, start) + inserted + current.slice(end);
      caret = start + inserted.length;
    } else if (start !== end) {
      next = current.slice(0, start) + current.slice(end);
    } else if (start > 0) {
      next = current.slice(0, start - 1) + current.slice(start);
      caret = start - 1;
    }

    setAnswers((prev) => ({ ...prev, [phraseId]: next }));
    lastFocusedIdRef.current = phraseId;
    pendingCaretRef.current = { phraseId, caret };
  };

  const restart = () => {
    stop();
    onResetMastery();
    setAnswers({});
    setIndex(0);
    setTab("phrase");
    setHelpOpen(false);
    setCyrillicUpper(false);
    lastFocusedIdRef.current = null;
    setReviewed(false);
    setInvalidPhraseIds([]);
    setAudioError(false);
    setHeardPhraseIds([]);
    focusNextInputRef.current = false;
    pendingCaretRef.current = null;
    setStartedAt(Date.now());
    setElapsed(0);
  };

  const exit = () => {
    stop();
    onExit();
  };

  const goNext = () => {
    stop();
    onNext();
  };

  const pendingWords = useMemo(
    () =>
      text.phrases.reduce(
        (sum, item) =>
          sum + Math.max(0, countWords(item.text) - countWords(answers[item.phraseId] ?? "")),
        0
      ),
    [answers, text.phrases]
  );

  const answeredCount = text.phrases.filter((item) => (answers[item.phraseId] ?? "").trim()).length;
  const progressPct = Math.round((answeredCount / text.phrases.length) * 100);

  const reviewRows: ReviewRow[] = useMemo(
    () =>
      text.phrases.map((item) => ({
        phrase: item,
        correction: checkPhrase(item.text, answers[item.phraseId] ?? "", rule),
        invalidAudio: invalidPhraseIds.includes(item.phraseId),
      })),
    [answers, invalidPhraseIds, rule, text.phrases]
  );

  const score = useMemo(() => {
    const valid = reviewRows.filter((row) => !row.invalidAudio);
    const correct = valid.reduce((sum, row) => sum + row.correction.correctWords, 0);
    const total = valid.reduce((sum, row) => sum + row.correction.expectedWords, 0);
    return { correct, total, pct: total ? Math.round((correct / total) * 100) : 0 };
  }, [reviewRows]);

  const tokenStats = useMemo(
    () =>
      reviewRows
        .filter((row) => !row.invalidAudio)
        .reduce(
          (acc, row) => {
            for (const token of row.correction.tokens) {
              if (token.kind === "correct") acc.correct += 1;
              else if (token.kind === "missing") acc.omitted += 1;
              else acc.incorrect += 1;
            }
            return acc;
          },
          { correct: 0, incorrect: 0, omitted: 0 }
        ),
    [reviewRows]
  );

  const exactPhrases = reviewRows.filter(
    (row) => row.correction.correct && !row.invalidAudio
  ).length;

  const beginReview = () => {
    if (reviewed) return;
    stop();
    const attemptRows: AttemptRow[] = reviewRows.map((row) => ({
      expected: row.phrase.text,
      answer: answers[row.phrase.phraseId] ?? "",
      correctWords: row.correction.correctWords,
      expectedWords: row.correction.expectedWords,
      extraWords: row.correction.tokens.filter((token) => token.kind === "extra").length,
      invalidAudio: row.invalidAudio,
    }));
    const wordResults = new Map<string, boolean>();
    for (const row of reviewRows) {
      if (row.invalidAudio) continue;
      for (const token of row.correction.tokens) {
        if (!token.expected) continue;
        if (token.kind !== "correct" || !wordResults.has(token.expected)) {
          wordResults.set(token.expected, token.kind === "correct");
        }
      }
      // Una palabra añadida también es un error: reinicia las palabras de esa frase.
      if (row.correction.tokens.some((token) => token.kind === "extra")) {
        for (const token of row.correction.tokens) {
          if (token.expected) wordResults.set(token.expected, false);
        }
      }
    }
    onWordResults(
      [...wordResults].map(([word, correct]) => ({ word, correct }))
    );
    onAttempt(getAttemptFacts(attemptRows, rule, ALL_PROGRESS_DEPS), rule, mode);
    setElapsed(Math.floor((Date.now() - startedAt) / 1000));
    setReviewed(true);
    setTab("full");
  };

  return (
    <div className="animate-fade-in space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <Button type="button" variant="ghost" size="sm" onClick={exit} className="text-zinc-400">
          <ArrowLeft className="h-4 w-4" />
          {t("dictBackToList", lang)}
        </Button>
        <button
          type="button"
          onClick={exit}
          className="tap-area text-xs text-zinc-500 hover:text-sky-300"
        >
          {fillTemplate(t("dictBreadcrumbLevel", lang), { level: text.level })}
        </button>
        <Badge
          variant="outline"
          className="border-sky-500/30 bg-sky-500/10 text-[10px] text-sky-300"
        >
          {text.level}
        </Badge>
        <h1 className="font-serif text-2xl text-zinc-100 md:text-3xl">{text.title}</h1>
        <div className="ml-auto flex items-center gap-2 text-xs text-zinc-500">
          <Clock className="h-4 w-4" />
          <span>{t("dictTimer", lang)}</span>
          <Tooltip>
            <TooltipTrigger asChild>
              <span tabIndex={0} className="cursor-help font-mono text-base text-sky-200">
                {formatTime(elapsed)} / {formatTime(metrics.durationSec)}
              </span>
            </TooltipTrigger>
            <TooltipContent className="bg-zinc-900 text-zinc-100 dark:bg-zinc-800">
              {t("dictEstimated", lang)}
            </TooltipContent>
          </Tooltip>
        </div>
      </div>

      <InstructionBanner lang={lang} />

      <div className="flex flex-wrap items-center gap-3 rounded-lg border border-sky-500/20 bg-sky-500/[0.05] px-3 py-2">
        <span className="text-[11px] text-sky-100">{t("dictMasteryTitle", lang)}</span>
        <div className="h-1.5 w-24 flex-1 overflow-hidden rounded-full bg-white/[0.08] sm:w-44">
          <div
            className="h-full rounded-full bg-gradient-to-r from-sky-400 to-emerald-400 transition-[width]"
            style={{ width: `${mastery.pct}%` }}
          />
        </div>
        <span className="font-mono text-xs text-sky-200">
          {mastery.pct}% · {mastery.secured}/{mastery.total}
        </span>
      </div>

      {mode === "reinforcement" ? (
        <div className="rounded-lg border border-amber-500/25 bg-amber-500/[0.07] px-3 py-2 text-xs text-amber-200">
          {t("dictPracticeNotice", lang)}
        </div>
      ) : null}
      {notice ? (
        <div className="rounded-lg border border-sky-500/25 bg-sky-500/[0.07] px-3 py-2 text-xs text-sky-200">
          {notice}
        </div>
      ) : null}

      <Card className="glass-elevated border-white/[0.08] glow-soft overflow-hidden">
        <div className="h-1 bg-gradient-to-r from-sky-400 to-sky-500" />
        <CardContent className="space-y-4 p-4 md:p-6">
          <div className="flex flex-wrap gap-1 border-b border-white/[0.06] pb-2">
            <button
              type="button"
              onClick={() => setTab("phrase")}
              className={cn(
                "rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
                tab === "phrase"
                  ? "bg-sky-500/15 text-sky-300"
                  : "text-zinc-500 hover:text-zinc-300"
              )}
            >
              {t("dictTabPhrase", lang)}
            </button>
            <button
              type="button"
              disabled={!reviewed}
              onClick={() => setTab("full")}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50",
                tab === "full" ? "bg-sky-500/15 text-sky-300" : "text-zinc-500 hover:text-zinc-300"
              )}
              title={!reviewed ? t("dictTabLocked", lang) : undefined}
            >
              {reviewed ? null : <Lock className="h-3 w-3" />}
              {t("dictTabFull", lang)}
            </button>
          </div>

          {tab === "phrase" ? (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <p className="text-sm font-semibold text-zinc-100">
                  {t("dictPhrase", lang)} {index + 1} {t("dictOf", lang)} {text.phrases.length}
                </p>
                <p className="text-xs text-zinc-500">
                  {pendingWords} {t("dictPending", lang)}
                </p>
                <div className="ml-auto flex w-full items-center gap-2 sm:w-44">
                  <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/[0.06]">
                    <div
                      className="h-full bg-gradient-to-r from-sky-400 to-sky-500 transition-[width]"
                      style={{ width: `${progressPct}%` }}
                    />
                  </div>
                  <span className="font-mono text-xs text-zinc-400">
                    {answeredCount}/{text.phrases.length}
                  </span>
                </div>
              </div>

              <div className="rounded-xl border border-sky-500/30 bg-sky-500/[0.07] p-3">
                <div className="flex flex-wrap items-center gap-3">
                  <Button
                    type="button"
                    onClick={() => void listen()}
                    disabled={loading}
                    aria-label={`${t("dictListenPhrase", lang)} ${index + 1}`}
                    aria-keyshortcuts="Control+Enter Meta+Enter"
                    title={t("dictAudioShortcut", lang)}
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-sky-500 p-0 text-white shadow-lg shadow-sky-500/20 hover:bg-sky-400 disabled:opacity-70"
                  >
                    <Play className="h-5 w-5 fill-current" />
                  </Button>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-sm font-semibold text-sky-100" aria-live="polite">
                        {loading
                          ? t("dictListening", lang)
                          : `${t("dictListenPhrase", lang)} ${index + 1}`}
                      </p>
                      {heardPhraseIds.includes(phrase.phraseId) && !loading ? (
                        <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[10px] text-emerald-300">
                          <Check className="h-3 w-3" />
                          {t("dictHeard", lang)}
                        </span>
                      ) : null}
                    </div>
                    <p className="mt-0.5 text-[11px] text-zinc-400">
                      {heardPhraseIds.includes(phrase.phraseId)
                        ? t("dictAudioHintHeard", lang)
                        : t("dictAudioHint", lang)}
                    </p>
                    <p className="mt-0.5 text-[10px] text-zinc-600">
                      {t("dictAudioShortcut", lang)}
                    </p>
                  </div>
                  <span className="rounded-full border border-sky-500/30 bg-sky-500/10 px-2.5 py-1 font-mono text-xs text-sky-300">
                    #{index + 1}
                  </span>
                </div>
                {audioError ? (
                  <div className="mt-3 rounded-lg border border-red-500/25 bg-red-500/[0.08] px-3 py-2 text-xs text-red-300">
                    {audioInfo && !audioInfo.russian
                      ? t("dictAudioVoiceError", lang)
                      : t("dictAudioError", lang)}
                  </div>
                ) : null}
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between gap-2">
                  <p className="text-[10px] uppercase tracking-wide text-zinc-500">
                    {t("dictYourAnswers", lang)}
                  </p>
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    aria-expanded={helpOpen}
                    onClick={() => {
                      setHelpOpen((open) => !open);
                      inputRefs.current[phrase.phraseId]?.focus({ preventScroll: true });
                    }}
                    className={cn(
                      "h-7 px-2 text-xs",
                      helpOpen
                        ? "border border-sky-500/40 bg-sky-500/15 text-sky-200"
                        : "text-zinc-400 hover:text-zinc-200"
                    )}
                  >
                    <Keyboard className="h-3.5 w-3.5" />
                    {t("dictHowToWrite", lang)}
                  </Button>
                </div>
                <div className="space-y-1.5">
                  {text.phrases.map((item, phraseIndex) => {
                    const answer = answers[item.phraseId] ?? "";
                    const answered = Boolean(answer.trim());
                    const active = phraseIndex === index;
                    const remaining = Math.max(0, countWords(item.text) - countWords(answer));
                    return (
                      <div
                        key={item.phraseId}
                        className={cn(
                          "overflow-hidden rounded-lg border transition-colors",
                          active
                            ? "border-sky-500/40 bg-sky-500/[0.07]"
                            : answered
                              ? "border-emerald-500/25 bg-emerald-500/[0.04]"
                              : "border-white/[0.06] bg-white/[0.02]"
                        )}
                      >
                        <div className="flex items-center gap-2.5 px-2.5 py-1.5">
                          <span
                            title={answered && !active ? t("dictAnswered", lang) : undefined}
                            className={cn(
                              "flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-mono text-xs",
                              active
                                ? "bg-sky-500 text-white"
                                : answered
                                  ? "bg-emerald-500/15 text-emerald-300"
                                  : "bg-white/[0.06] text-zinc-400"
                            )}
                          >
                            {answered && !active ? <Check className="h-3.5 w-3.5" /> : phraseIndex + 1}
                          </span>
                          <Input
                            ref={(node) => {
                              inputRefs.current[item.phraseId] = node;
                            }}
                            value={answers[item.phraseId] ?? ""}
                            onChange={(event) =>
                              setAnswers((prev) => ({ ...prev, [item.phraseId]: event.target.value }))
                            }
                            onFocus={() => {
                              lastFocusedIdRef.current = item.phraseId;
                              if (phraseIndex !== index) goToPhrase(phraseIndex);
                            }}
                            onKeyDown={(event) => {
                              if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
                                event.preventDefault();
                                void listen(phraseIndex);
                              } else if (event.altKey && event.key === "ArrowRight") {
                                event.preventDefault();
                                goToPhrase(phraseIndex + 1);
                              } else if (event.altKey && event.key === "ArrowLeft") {
                                event.preventDefault();
                                goToPhrase(phraseIndex - 1);
                              }
                            }}
                            placeholder={t("typeHere", lang)}
                            lang="ru"
                            spellCheck={false}
                            autoComplete="off"
                            className="min-h-9 border-0 bg-transparent text-sm focus-visible:ring-0"
                          />
                          <span
                            className={cn(
                              "shrink-0 whitespace-nowrap text-right text-[10px] tabular-nums",
                              active
                                ? "text-sky-300"
                                : remaining === 0
                                  ? "text-emerald-300"
                                  : "text-zinc-600"
                            )}
                          >
                            {remaining === 0
                              ? t("dictLineComplete", lang)
                              : `${remaining} ${t(remaining === 1 ? "dictWordLeft" : "dictWordsLeft", lang)}`}
                          </span>
                        </div>
                        {active && helpOpen ? (
                          <div className="border-t border-sky-500/20 px-2.5 pb-2.5 pt-2">
                            <CyrillicKeyboard
                              lang={lang}
                              upper={cyrillicUpper}
                              onToggleUpper={() => setCyrillicUpper((value) => !value)}
                              onInsert={(char) => editAnswer(item.phraseId, "insert", char)}
                              onBackspace={() => editAnswer(item.phraseId, "backspace")}
                              onClose={() => setHelpOpen(false)}
                            />
                          </div>
                        ) : null}
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 border-t border-white/[0.06] pt-3">
                <div className="flex items-center gap-2">
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() => goToPhrase(index - 1)}
                    disabled={index === 0}
                  >
                    <ChevronLeft className="h-4 w-4" />
                    {t("dictPrevious", lang)}
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() => goToPhrase(index + 1)}
                    disabled={index === text.phrases.length - 1}
                  >
                    {t("dictNext", lang)}
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
                <span className="ml-auto text-[11px] text-zinc-500">
                  {t("dictRuleRequired", lang)}: {t(RULE_KEYS[requiredRule], lang)}
                </span>
                <Button
                  type="button"
                  size="sm"
                  onClick={beginReview}
                  disabled={reviewed}
                  className="bg-sky-500/90 text-white hover:bg-sky-500 disabled:opacity-50"
                >
                  {t("dictCorrection", lang)}
                </Button>
              </div>

              <div className="flex flex-wrap items-center gap-2 border-t border-white/[0.06] pt-3">
                <Button type="button" size="sm" variant="ghost" onClick={restart} className="text-zinc-400">
                  <RotateCcw className="h-4 w-4" />
                  {t("dictRestart", lang)}
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  className="ml-auto"
                  disabled={!nextId}
                  onClick={goNext}
                >
                  {nextTitle
                    ? fillTemplate(t("dictNextTitle", lang), { title: nextTitle })
                    : t("dictNoNextText", lang)}
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-2 md:grid-cols-5">
                <Metric value={tokenStats.correct} label={t("dictCorrectWords", lang)} />
                <Metric value={tokenStats.incorrect} label={t("dictIncorrectWords", lang)} />
                <Metric value={tokenStats.omitted} label={t("dictOmitted", lang)} />
                <Metric value={`${exactPhrases}/${text.phrases.length}`} label={t("dictExactPhrases", lang)} />
                <Metric value={score.pct} label="%" />
              </div>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 rounded-lg border border-white/[0.06] bg-white/[0.02] px-4 py-2.5">
                <span className="rounded-full border border-sky-500/30 bg-sky-500/10 px-2 py-0.5 text-[10px] text-sky-200">
                  {t("dictFullReview", lang)}
                </span>
                <span className="font-mono text-xl text-emerald-300">
                  {tokenStats.correct}
                  <span className="text-sm text-zinc-500">/{score.total}</span>
                </span>
                <span className="text-[11px] text-zinc-500">
                  {t("dictRuleRequired", lang)}: {t(RULE_KEYS[requiredRule], lang)}
                </span>
                <span className="ml-auto font-mono text-xs text-zinc-400">{score.pct}%</span>
              </div>

              <div className="flex flex-wrap gap-x-4 gap-y-1 text-[10px] text-zinc-500">
                {TOKEN_KINDS.map((kind) => (
                  <span key={kind} className="inline-flex items-center gap-1.5">
                    <span className={cn("h-2 w-2 rounded-full", TOKEN_DOT[kind])} />
                    {t(STATUS_KEYS[kind], lang)}
                  </span>
                ))}
              </div>

              <div className="space-y-2">
                {reviewRows.map((row, originalIndex) => {
                    const status = getPhraseStatus(row);
                    const statusStyle =
                      status === "correct"
                        ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                        : status === "wrong"
                          ? "border-red-500/30 bg-red-500/10 text-red-300"
                          : "border-amber-500/30 bg-amber-500/10 text-amber-300";
                    return (
                      <div
                        key={row.phrase.phraseId}
                        className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-3"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.06] pb-2 text-[11px] text-zinc-500">
                          <span className="font-mono text-xs text-zinc-400">#{originalIndex + 1}</span>
                          <div className="flex flex-wrap items-center gap-2">
                            {row.invalidAudio ? (
                              <span className="text-red-300">{t("dictAudioVoiceError", lang)}</span>
                            ) : null}
                            <span
                              className={cn("rounded-full border px-2 py-0.5 text-[10px]", statusStyle)}
                            >
                              {t(STATUS_KEYS[status], lang)}
                            </span>
                          </div>
                        </div>
                        <div className="mt-3 grid gap-3 md:grid-cols-2">
                          <div>
                            <p className="mb-1 text-[10px] uppercase tracking-wide text-zinc-500">
                              {t("dictWritten", lang)}
                            </p>
                            <p className="text-base leading-relaxed text-zinc-100">
                              {row.correction.tokens.length === 0 ? (
                                <span className="text-zinc-600">{t("dictNoAnswer", lang)}</span>
                              ) : (
                                row.correction.tokens.map((token, tokenIndex) => (
                                  <Fragment key={token.index}>
                                    {tokenIndex > 0 ? " " : null}
                                    <ReviewTokenView token={token} side="actual" />
                                  </Fragment>
                                ))
                              )}
                            </p>
                          </div>
                          <div className="md:border-l md:border-white/[0.06] md:pl-3">
                            <p className="mb-1 text-[10px] uppercase tracking-wide text-zinc-500">
                              {t("dictOriginal", lang)}
                            </p>
                            <p className="mb-2 text-sm leading-relaxed text-emerald-300">
                              {row.phrase.text}
                            </p>
                            <p className="mb-1 border-t border-white/[0.06] pt-2 text-[10px] uppercase tracking-wide text-zinc-500">
                              {t("dictBreakdown", lang)}
                            </p>
                            <p className="text-sm leading-relaxed text-zinc-100">
                              {row.correction.tokens.map((token, tokenIndex) => (
                                <Fragment key={token.index}>
                                  {tokenIndex > 0 ? " " : null}
                                  <ReviewTokenView token={token} side="expected" />
                                </Fragment>
                              ))}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-2 border-t border-white/[0.06] pt-3">
                <Button type="button" size="sm" variant="outline" onClick={() => setTab("phrase")}>
                  <ChevronLeft className="h-4 w-4" />
                  {t("dictTabPhrase", lang)}
                </Button>
                <Button type="button" size="sm" variant="ghost" onClick={restart} className="text-zinc-400">
                  <RotateCcw className="h-4 w-4" />
                  {t("dictRestart", lang)}
                </Button>
                <Button
                  type="button"
                  size="sm"
                  className="ml-auto"
                  disabled={!nextId}
                  onClick={goNext}
                >
                  {nextTitle
                    ? fillTemplate(t("dictNextTitle", lang), { title: nextTitle })
                    : t("dictNoNextText", lang)}
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

/** Vista de Dictado: catálogo → ejercicio → revisión, sin rutas nuevas. */
export function DictadoView({ lang }: { lang: Lang }) {
  const [progress, setProgress] = useState<ProgressState>(() => emptyProgressState());
  const [hydrated, setHydrated] = useState(false);
  const [activeLevel, setActiveLevel] = useState<DictadoLevel>("A1");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [mode, setMode] = useState<AttemptMode>("progress");
  const [panelOpen, setPanelOpen] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  const levelModels = useMemo(
    () =>
      Object.fromEntries(
        DICTADO_LEVELS.map((level) => [
          level,
          deriveProgress(progress, LEVEL_PROGRESS_DEPS[level], LEVEL_STARTERS[level]),
        ])
      ) as Record<DictadoLevel, ProgressModel>,
    [progress]
  );

  const level = activeLevel;
  const model = levelModels[level];
  const levelTexts = LEVEL_TEXTS[level];
  const levelUnlocked = isLevelUnlocked(level, levelModels);

  const levelSummaries = useMemo<LevelSummary[]>(
    () =>
      DICTADO_LEVELS.map((item) => ({
        level: item,
        approved: LEVEL_TEXTS[item].filter((text) => Boolean(levelModels[item].approvals[text.id]))
          .length,
        total: LEVEL_TEXTS[item].length,
        unlocked: isLevelUnlocked(item, levelModels),
      })),
    [levelModels]
  );

  // El 85 % de una unidad consolida sus palabras objetivo. Derivado, nunca guardado.
  const consolidatedWords = useMemo(() => {
    const approvedIds = new Set(
      DICTADO_LEVELS.flatMap((item) => Object.keys(levelModels[item].approvals))
    );
    const words = new Set<string>();
    for (const item of ALL_TEXTS) {
      if (!approvedIds.has(item.id)) continue;
      for (const word of item.targetWords) words.add(vocabKey(word.word));
    }
    return words;
  }, [levelModels]);

  // Precisión viva: palabras de las frases con 3 aciertos consecutivos.
  // Estado solo de sesión: no escribe en la store de progreso.
  const [wordStreaks, setWordStreaks] = useState<Record<string, number>>({});
  const levelWords = useMemo(() => getUniqueWords(levelTexts), [levelTexts]);
  const mastery = useMemo<WordMastery>(() => {
    let streakSum = 0;
    let secured = 0;
    for (const word of levelWords) {
      const streak = Math.min(WORD_MASTERY_GOAL, wordStreaks[masteryKey(level, word)] ?? 0);
      streakSum += streak;
      if (streak >= WORD_MASTERY_GOAL) secured += 1;
    }
    return {
      secured,
      total: levelWords.length,
      pct: levelWords.length
        ? Math.round((streakSum / (levelWords.length * WORD_MASTERY_GOAL)) * 100)
        : 0,
    };
  }, [level, levelWords, wordStreaks]);

  const applyWordResults = useCallback(
    (results: WordResult[]) => {
      setWordStreaks((current) => {
        const next = { ...current };
        for (const { word, correct } of results) {
          const key = masteryKey(level, word);
          next[key] = correct ? Math.min(WORD_MASTERY_GOAL, (next[key] ?? 0) + 1) : 0;
        }
        return next;
      });
    },
    [level]
  );

  useEffect(() => {
    const loaded = loadProgress();
    const cleaned = recomputeAfterInvalidation(
      loaded,
      ALL_PROGRESS_DEPS,
      LEVEL_STARTERS.A1
    ).state;
    if (JSON.stringify(cleaned) !== JSON.stringify(loaded)) {
      saveProgress(cleaned);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setProgress(cleaned);
    } else {
      setProgress(loaded);
    }
    setHydrated(true);
  }, []);

  const text = getDictadoText(selectedId);

  const changeLevel = (nextLevel: DictadoLevel) => {
    setActiveLevel(nextLevel);
    setSelectedId(null);
    setMode("progress");
    setPanelOpen(false);
    setNotice(null);
  };

  const candidates = useMemo(() => {
    if (TEMP_UNLOCK_ALL_LEVELS) {
      return new Set(levelTexts.map((item) => item.id));
    }
    if (mode === "reinforcement") {
      const sourceTexts = text ? LEVEL_TEXTS[text.level] : levelTexts;
      return new Set(
        sourceTexts.filter((item) => Boolean(model.approvals[item.id])).map((item) => item.id)
      );
    }
    return model.unlocked;
  }, [levelTexts, mode, model, text]);

  const nextId = useMemo(() => {
    if (!text || !hydrated) return null;
    if (mode === "reinforcement" && candidates.size < 2) return null;
    return nextBranchTextId(model.order, text.id, candidates);
  }, [candidates, hydrated, mode, model.order, text]);

  const start = (id: string, nextMode: AttemptMode) => {
    if (!hydrated) return;
    const allowed = canStartDictadoText(
      id,
      nextMode,
      TEMP_UNLOCK_ALL_LEVELS,
      levelUnlocked,
      model.unlocked,
      model.approvals
    );
    if (!allowed) {
      const lockedKey = !levelUnlocked ? "dictLevelLocked" : "dictLockedReason";
      setNotice(
        t(nextMode === "reinforcement" ? "dictPracticeUnavailable" : lockedKey, lang)
      );
      return;
    }
    setSelectedId(id);
    setPanelOpen(false);
    // Con el desbloqueo secuencial se respeta el modo pedido; solo el modo
    // revisión temporal fuerza refuerzo para no escribir progreso.
    setMode(TEMP_UNLOCK_ALL_LEVELS ? "reinforcement" : nextMode);
    setNotice(null);
  };

  const goNext = () => {
    if (!nextId) return;
    setSelectedId(nextId);
    setNotice(null);
  };

  const clear = () => {
    clearProgress();
    setProgress(emptyProgressState());
    setWordStreaks({});
    setSelectedId(null);
    setMode("progress");
    setPanelOpen(false);
    setNotice(t("dictClearNotice", lang));
  };

  const handleAttempt = (facts: AttemptFacts, rule: DictadoRule, attemptMode: AttemptMode) => {
    // En refuerzo el propio ejercicio ya muestra el aviso permanente de modo.
    if (attemptMode === "reinforcement") return;
    if (!text) return;

    // Relectura inmediata: una pestaña antigua no sobrescribe progreso reciente.
    const current = loadProgress();
    const result = applyAttempt(
      current,
      facts,
      { textId: text.id, ruleName: rule },
      attemptMode,
      ALL_PROGRESS_DEPS
    );
    const cleaned = recomputeAfterInvalidation(
      result.state,
      ALL_PROGRESS_DEPS,
      LEVEL_STARTERS[text.level]
    ).state;

    if (result.state !== current) {
      saveProgress(cleaned);
      setProgress(cleaned);
    }

    if (result.outcome === "extra-words") {
      setNotice(t("dictExtraWords", lang));
      return;
    }
    if (result.outcome === "relocked") {
      const after = deriveProgress(
        cleaned,
        LEVEL_PROGRESS_DEPS[text.level],
        LEVEL_STARTERS[text.level]
      );
      const parts = [
        fillTemplate(t("dictRelockNotice", lang), { title: text.title }),
        t("dictRelockKeptLevel", lang),
      ];
      if (text.id !== LEVEL_STARTERS[text.level] && after.unlocked.has(text.id)) {
        parts.push(t("dictStillUnlocked", lang));
      }
      setNotice(parts.join(" "));
      return;
    }
    setNotice(null);
  };

  if (!text) {
    if (SHOW_DICTADO_VOCAB_PANEL && panelOpen) {
      return (
        <DictadoVocabPanel
          key={level}
          lang={lang}
          level={level}
          consolidated={consolidatedWords}
          onLevelChange={setActiveLevel}
          onBack={() => setPanelOpen(false)}
        />
      );
    }
    return (
      <DictadoCatalog
        lang={lang}
        level={level}
        levelTexts={levelTexts}
        levelSummaries={levelSummaries}
        levelUnlocked={levelUnlocked}
        model={model}
        hydrated={hydrated}
        notice={notice}
        mastery={mastery}
        onLevelChange={changeLevel}
        onStart={start}
        onOpenVocabPanel={() => setPanelOpen(true)}
        onClear={clear}
      />
    );
  }

  const requiredRule: DictadoRule =
    model.requiredRuleByText[text.id] ?? "ignoreCaseAndPeriods";

  return (
    <DictadoExercise
      key={`${text.id}:${mode}`}
      text={text}
      lang={lang}
      mode={mode}
      requiredRule={requiredRule}
      notice={notice}
      nextId={nextId}
      mastery={mastery}
      onExit={() => setSelectedId(null)}
      onNext={goNext}
      onAttempt={handleAttempt}
      onWordResults={applyWordResults}
      onResetMastery={() => setWordStreaks({})}
    />
  );
}
