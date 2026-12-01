"use client";

import { useMemo, useState, type ReactNode } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Layers,
  Search,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { FLASHCARD_DRAFT_CARDS } from "@/lib/flashcard-draft";
import { ALERTA_LABEL, TIPO_LABEL } from "@/lib/flashcard-draft/card-builder-shared";
import { REGISTRO_LABEL, SUBTIPO_LABEL, TEMA_LABEL } from "@/lib/flashcard-draft/card-builder-vocab";
import { FLASH_FORMA_LABELS } from "@/lib/flashcard-draft/card-types";
import type { FlashCard, FlashExample } from "@/lib/flashcard-draft/card-types";
import { draftSearchKey } from "@/lib/flashcard-draft/utils";
import { t, type Lang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

interface FlashcardDraftViewProps {
  lang: Lang;
}

type Tab = "vocab" | "verbs";
type CardSide = "front" | "translation";
type Verdict = "ok" | "corregir" | "rechazar";

const SIDE_INDEX: Record<CardSide, number> = {
  front: 0,
  translation: 1,
};

const LEVELS = ["A1", "A2", "B1", "B2"] as const;

function renderBold(text: string): ReactNode {
  if (!text) return null;
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, index) => {
    const match = part.match(/^\*\*(.+)\*\*$/);
    if (match) {
      return (
        <strong key={index} className="font-semibold text-zinc-50">
          {match[1]}
        </strong>
      );
    }
    return <span key={index}>{part}</span>;
  });
}
const RANGE_SIZE = 25;

function chapterOf(card: FlashCard): number | null {
  const match = card.id.match(/-d1c(\d{3})-/);
  return match ? Number(match[1]) : null;
}

function rankOf(card: FlashCard): number | null {
  const match = card.id.match(/^verb-(\d{4})-/);
  return match ? Number(match[1]) : null;
}

function isFrequencyVerb(card: FlashCard): boolean {
  return rankOf(card) !== null;
}

function rangesFromCards(cards: readonly FlashCard[]) {
  const ranks = cards
    .map(rankOf)
    .filter((rank): rank is number => rank !== null)
    .sort((a, b) => a - b);
  const ranges: Array<{ start: number; end: number }> = [];
  for (const rank of ranks) {
    const start = Math.floor((rank - 1) / RANGE_SIZE) * RANGE_SIZE + 1;
    const last = ranges[ranges.length - 1];
    if (last && last.start === start) last.end = rank;
    else ranges.push({ start, end: rank });
  }
  return ranges;
}

function verdictOf(card: FlashCard): Verdict {
  if (card.calidad.revisar.length === 0) return "ok";
  return card.calidad.confianza === "baja" ? "rechazar" : "corregir";
}

const VERDICT_STYLE: Record<Verdict, string> = {
  ok: "border-emerald-500/40 bg-emerald-500/10 text-emerald-200",
  corregir: "border-amber-500/40 bg-amber-500/10 text-amber-200",
  rechazar: "border-rose-500/40 bg-rose-500/10 text-rose-200",
};

function label(value: string, lang: Lang): string {
  return t(value as Parameters<typeof t>[0], lang);
}

function Section({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="space-y-2">
      <h4 className="text-[10px] uppercase tracking-label text-violet-300/70">{title}</h4>
      {children}
    </section>
  );
}

function ChipList({ items }: { items: readonly string[] }) {
  if (!items.length) return null;
  return (
    <div className="flex flex-wrap gap-1.5">
      {items.map((item) => (
        <span
          key={item}
          className="rounded border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 text-xs text-zinc-300"
        >
          {item}
        </span>
      ))}
    </div>
  );
}

function FormaGrid({ forma, lang }: { forma: FlashCard["panel"]["forma"]; lang: Lang }) {
  if (!forma) return null;
  const entries = Object.entries(forma).filter(([, value]) => {
    if (value === null || value === undefined || value === "") return false;
    if (Array.isArray(value) && value.length === 0) return false;
    return true;
  });
  if (!entries.length) return null;
  return (
    <dl className="grid gap-2 sm:grid-cols-2">
      {entries.map(([key, value]) => {
        let rendered: string;
        if (Array.isArray(value)) rendered = value.join(" · ");
        else if (typeof value === "boolean") rendered = value ? label("flashDraftYes", lang) : label("flashDraftNo", lang);
        else rendered = String(value);
        return (
          <div key={key} className="rounded-lg border border-white/[0.06] bg-white/[0.02] px-2.5 py-1.5">
            <dt className="text-[9px] uppercase tracking-label text-zinc-500">
              {FLASH_FORMA_LABELS[key]?.[lang] ?? key}
            </dt>
            <dd className="mt-0.5 font-serif text-xs leading-relaxed text-zinc-200">{rendered}</dd>
          </div>
        );
      })}
    </dl>
  );
}

function ExampleCard({ example, lang }: { example: FlashExample; lang: Lang }) {
  return (
    <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] px-3 py-2">
      <div className="font-serif text-sm text-zinc-100">{renderBold(example.ru)}</div>
      <div className="mt-0.5 text-xs text-zinc-400">{renderBold(example.es)}</div>
      {example.foco && example.foco !== "Uso en contexto" && example.foco !== "Ejemplo redactado" ? (
        <div className="mt-1 text-[10px] leading-relaxed text-zinc-500">{example.foco}</div>
      ) : null}
      {example.nota_origen ? (
        <div className="mt-1 rounded border border-amber-400/25 bg-amber-400/[0.06] px-2 py-1 text-[10px] leading-relaxed text-amber-200/80">
          {t("flashDraftOriginNote", lang)}: {example.nota_origen}
        </div>
      ) : null}
    </div>
  );
}

function ExerciseBlock({ card, lang }: { card: FlashCard; lang: Lang }) {
  const [revealed, setRevealed] = useState(false);
  const { cloze, es_ru, eleccion } = card.ejercicios;
  if (!cloze && !es_ru && !eleccion) return null;
  return (
    <Section title={t("flashDraftExercises", lang)}>
      <div className="space-y-2 rounded-lg border border-white/[0.06] bg-white/[0.02] p-3">
        {cloze ? (
          <div className="space-y-1">
            <div className="text-[9px] uppercase tracking-label text-zinc-500">
              {t("flashDraftExerciseCloze", lang)}
            </div>
            <div className="font-serif text-sm text-zinc-100">{renderBold(cloze.frase)}</div>
            <div className="text-[10px] text-zinc-500">{t("flashDraftHint", lang)}: {cloze.pista}</div>
            {revealed ? (
              <div className="text-xs text-emerald-200">
                {t("flashDraftAnswer", lang)}: <span className="font-serif">{cloze.respuesta}</span>
              </div>
            ) : null}
          </div>
        ) : null}
        {es_ru ? (
          <div className="space-y-1 border-t border-white/[0.06] pt-2">
            <div className="text-[9px] uppercase tracking-label text-zinc-500">
              {t("flashDraftExerciseEsRu", lang)}
            </div>
            <div className="text-sm text-zinc-200">{renderBold(es_ru.frase_es)}</div>
            {revealed ? (
              <div className="font-serif text-sm text-emerald-200">{renderBold(es_ru.respuesta_ru)}</div>
            ) : null}
          </div>
        ) : null}
        {eleccion ? (
          <div className="space-y-1 border-t border-white/[0.06] pt-2">
            <div className="text-[9px] uppercase tracking-label text-zinc-500">
              {t("flashDraftExerciseChoice", lang)}
            </div>
            <div className="text-sm text-zinc-200">{eleccion.pregunta}</div>
            <ul className="ml-4 list-disc text-xs text-zinc-400">
              {eleccion.opciones.map((option) => (
                <li key={option}>{option}</li>
              ))}
            </ul>
            {revealed ? (
              <div className="text-xs text-emerald-200">
                {t("flashDraftAnswer", lang)}: {eleccion.respuesta}
              </div>
            ) : null}
          </div>
        ) : null}
        <Button
          size="sm"
          variant="outline"
          onClick={() => setRevealed((current) => !current)}
          className="h-7 text-[11px]"
        >
          {revealed ? t("flashDraftHideAnswers", lang) : t("flashDraftShowAnswers", lang)}
        </Button>
      </div>
    </Section>
  );
}

function DetailsPanel({
  card,
  lang,
  reviewer,
}: {
  card: FlashCard;
  lang: Lang;
  reviewer: boolean;
}) {
  const verdict = verdictOf(card);
  const { panel } = card;
  const relations = panel.relaciones;
  const hasRelations =
    relations.sinonimos.length ||
    relations.antonimos.length ||
    relations.familia.length ||
    relations.confundibles.length;

  return (
    <section
      aria-label={t("flashDraftDetails", lang)}
      className="space-y-4 rounded-xl border border-white/[0.06] bg-white/[0.02] px-4 py-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-[10px] uppercase tracking-label text-violet-300/70">
          {t("flashDraftDetails", lang)}
        </h3>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="border-white/[0.08] text-zinc-400">
            {t("flashDraftConfidence", lang)}: {card.calidad.confianza}
          </Badge>
          <Badge variant="outline" className={cn("border", VERDICT_STYLE[verdict])}>
            {t("flashDraftVerdict", lang)}:{" "}
            {verdict === "ok"
              ? t("flashDraftVerdictOk", lang)
              : verdict === "corregir"
                ? t("flashDraftVerdictFix", lang)
                : t("flashDraftVerdictReject", lang)}
          </Badge>
        </div>
      </div>

      {reviewer || card.calidad.revisar.length ? (
        <div
          className={cn(
            "rounded-lg border px-3 py-2",
            card.calidad.revisar.length
              ? "border-amber-400/25 bg-amber-400/[0.06]"
              : "border-emerald-500/25 bg-emerald-500/[0.06]"
          )}
        >
          <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-label text-zinc-400">
            {card.calidad.revisar.length ? (
              <AlertTriangle className="h-3 w-3 text-amber-300" />
            ) : (
              <CheckCircle2 className="h-3 w-3 text-emerald-300" />
            )}
            {t("flashDraftReview", lang)}
          </div>
          {card.calidad.revisar.length ? (
            <ul className="mt-1 ml-4 list-disc text-xs text-amber-100/90">
              {card.calidad.revisar.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          ) : (
            <p className="mt-1 text-xs text-emerald-200/90">{t("flashDraftNoReview", lang)}</p>
          )}
        </div>
      ) : null}

      <div className="grid gap-2 text-xs text-zinc-300 sm:grid-cols-2">
        <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] px-2.5 py-1.5">
          <div className="text-[9px] uppercase tracking-label text-zinc-500">{t("flashDraftType", lang)}</div>
          <div className="mt-0.5">
            {TIPO_LABEL[card.tipo][lang]}
            {card.subtipo ? ` · ${SUBTIPO_LABEL[card.subtipo]?.[lang] ?? card.subtipo}` : ""}
          </div>
        </div>
        <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] px-2.5 py-1.5">
          <div className="text-[9px] uppercase tracking-label text-zinc-500">{t("flashDraftKeyData", lang)}</div>
          <div className="mt-0.5 font-serif text-zinc-100">{card.anverso.dato_clave}</div>
        </div>
        <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] px-2.5 py-1.5">
          <div className="text-[9px] uppercase tracking-label text-zinc-500">{t("flashDraftFrequency", lang)}</div>
          <div className="mt-0.5">{card.frecuencia}</div>
        </div>
        <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] px-2.5 py-1.5">
          <div className="text-[9px] uppercase tracking-label text-zinc-500">{t("flashDraftRegister", lang)}</div>
          <div className="mt-0.5">{REGISTRO_LABEL[card.registro]?.[lang] ?? card.registro}</div>
        </div>
        <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] px-2.5 py-1.5">
          <div className="text-[9px] uppercase tracking-label text-zinc-500">{t("flashDraftTheme", lang)}</div>
          <div className="mt-0.5">{card.tema.map((tema) => TEMA_LABEL[tema]?.[lang] ?? tema).join(" · ")}</div>
        </div>
        <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] px-2.5 py-1.5">
          <div className="text-[9px] uppercase tracking-label text-zinc-500">{t("flashDraftDifficulty", lang)}</div>
          <div className="mt-0.5">{card.dificultad_hispano}/5</div>
        </div>
      </div>

      {card.alertas.length ? (
        <Section title={t("flashDraftAlerts", lang)}>
          <ChipList items={card.alertas.map((alerta) => ALERTA_LABEL[alerta][lang])} />
        </Section>
      ) : null}

      <Section title={t("flashDraftFormula", lang)}>
        <div className="rounded-lg border border-violet-500/25 bg-violet-500/[0.07] px-3 py-2 font-serif text-xs text-violet-50">
          {renderBold(panel.esencial.formula)}
        </div>
        <p className="text-xs leading-relaxed text-zinc-400">
          <span className="text-zinc-500">{t("flashDraftParallel", lang)}: </span>
          {renderBold(panel.esencial.paralelo_es.nota)}
        </p>
      </Section>

      {panel.forma ? (
        <Section title={t("flashDraftForma", lang)}>
          <FormaGrid forma={panel.forma} lang={lang} />
        </Section>
      ) : null}

      {panel.reccion || panel.aspecto_tiempo || panel.polaridad ? (
        <div className="grid gap-2 text-xs sm:grid-cols-2">
          {panel.reccion ? (
            <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] px-2.5 py-1.5">
              <div className="text-[9px] uppercase tracking-label text-zinc-500">{t("flashDraftReccion", lang)}</div>
              <div className="mt-0.5 font-serif text-zinc-200">{panel.reccion}</div>
            </div>
          ) : null}
          {panel.aspecto_tiempo ? (
            <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] px-2.5 py-1.5">
              <div className="text-[9px] uppercase tracking-label text-zinc-500">{t("flashDraftAspectTense", lang)}</div>
              <div className="mt-0.5 text-zinc-200">{panel.aspecto_tiempo}</div>
            </div>
          ) : null}
          {panel.polaridad ? (
            <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] px-2.5 py-1.5">
              <div className="text-[9px] uppercase tracking-label text-zinc-500">{t("flashDraftPolarity", lang)}</div>
              <div className="mt-0.5 text-zinc-200">{panel.polaridad}</div>
            </div>
          ) : null}
        </div>
      ) : null}

      {panel.contextos.length ? (
        <Section title={t("flashDraftContexts", lang)}>
          <ChipList items={panel.contextos} />
        </Section>
      ) : null}

      {panel.colocaciones.length ? (
        <Section title={t("flashDraftCollocations", lang)}>
          <div className="space-y-1">
            {panel.colocaciones.map((item) => (
              <div key={item.ru} className="rounded-lg border border-white/[0.06] bg-white/[0.02] px-2.5 py-1.5 text-xs">
                <span className="font-serif text-zinc-100">{renderBold(item.ru)}</span>
                <span className="ml-2 text-zinc-400">{renderBold(item.es)}</span>
              </div>
            ))}
          </div>
        </Section>
      ) : null}

      {panel.ejemplos.length ? (
        <Section title={t("flashDraftExample", lang)}>
          <div className="space-y-2">
            {panel.ejemplos.map((example, index) => (
              <ExampleCard key={`${example.ru}-${index}`} example={example} lang={lang} />
            ))}
          </div>
        </Section>
      ) : null}

      {panel.trampas.length ? (
        <Section title={t("flashDraftTraps", lang)}>
          <ul className="ml-4 list-disc text-xs leading-relaxed text-amber-100/85">
            {panel.trampas.map((trap) => (
              <li key={trap}>{renderBold(trap)}</li>
            ))}
          </ul>
        </Section>
      ) : null}

      {hasRelations ? (
        <Section title={t("flashDraftRelations", lang)}>
          <div className="space-y-2 text-xs">
            {relations.sinonimos.length ? (
              <div>
                <span className="text-zinc-500">{t("flashDraftSynonyms", lang)}: </span>
                <span className="font-serif text-zinc-200">{relations.sinonimos.join(" · ")}</span>
              </div>
            ) : null}
            {relations.antonimos.length ? (
              <div>
                <span className="text-zinc-500">{t("flashDraftAntonyms", lang)}: </span>
                <span className="font-serif text-zinc-200">{relations.antonimos.join(" · ")}</span>
              </div>
            ) : null}
            {relations.familia.length ? (
              <div>
                <span className="text-zinc-500">{t("flashDraftFamily", lang)}: </span>
                <span className="font-serif text-zinc-200">{relations.familia.join(" · ")}</span>
              </div>
            ) : null}
            {relations.confundibles.length ? (
              <div>
                <span className="text-zinc-500">{t("flashDraftConfusables", lang)}: </span>
                {relations.confundibles.map((item) => (
                  <div key={item.palabra} className="mt-0.5">
                    <span className="font-serif text-zinc-200">{item.palabra}</span> — {item.diferencia}
                  </div>
                ))}
              </div>
            ) : null}
          </div>
        </Section>
      ) : null}

      {panel.pronunciacion ? (
        <Section title={t("flashDraftPronunciation", lang)}>
          <p className="text-xs leading-relaxed text-zinc-300">{panel.pronunciacion}</p>
        </Section>
      ) : null}

      {panel.mnemotecnia ? (
        <Section title={t("flashDraftMnemonic", lang)}>
          <p className="text-xs leading-relaxed text-zinc-300">{panel.mnemotecnia}</p>
        </Section>
      ) : null}

      {panel.cultura ? (
        <Section title={t("flashDraftCulture", lang)}>
          <p className="text-xs leading-relaxed text-zinc-300">{panel.cultura}</p>
        </Section>
      ) : null}

      <ExerciseBlock card={card} lang={lang} />

      {card.enlaces.lema || card.enlaces.pareja_aspectual || card.enlaces.formas_relacionadas.length ? (
        <Section title={t("flashDraftLinks", lang)}>
          <div className="space-y-1 text-xs">
            {card.enlaces.lema ? (
              <div>
                <span className="text-zinc-500">{t("flashDraftLemma", lang)}: </span>
                <span className="font-serif text-zinc-200">{card.enlaces.lema}</span>
              </div>
            ) : null}
            {card.enlaces.pareja_aspectual ? (
              <div>
                <span className="text-zinc-500">{t("flashDraftAspectPair", lang)}: </span>
                <span className="font-serif text-zinc-200">{card.enlaces.pareja_aspectual}</span>
              </div>
            ) : null}
            {card.enlaces.formas_relacionadas.length ? (
              <div>
                <span className="text-zinc-500">{t("flashDraftRelatedForms", lang)}: </span>
                <span className="font-serif text-zinc-200">{card.enlaces.formas_relacionadas.join(" · ")}</span>
              </div>
            ) : null}
          </div>
        </Section>
      ) : null}
    </section>
  );
}

export function FlashcardDraftView({ lang }: FlashcardDraftViewProps) {
  const [tab, setTab] = useState<Tab>("vocab");
  const [level, setLevel] = useState<(typeof LEVELS)[number]>("A1");
  const [rangeStart, setRangeStart] = useState<number | null>(null);
  const [index, setIndex] = useState(0);
  const [side, setSide] = useState<CardSide>("front");
  const [showDetails, setShowDetails] = useState(false);
  const [reviewer, setReviewer] = useState(false);
  const [query, setQuery] = useState("");
  const [seen, setSeen] = useState<Set<string>>(new Set());

  const ranges = useMemo(() => rangesFromCards(FLASHCARD_DRAFT_CARDS), []);

  const activeRange =
    rangeStart !== null && ranges.some((item) => item.start === rangeStart)
      ? ranges.find((item) => item.start === rangeStart) ?? null
      : ranges[0] ?? null;

  const cards = useMemo(() => {
    const normalized = draftSearchKey(query.trim());
    const matches = (card: FlashCard) =>
      !normalized ||
      draftSearchKey(card.palabra).includes(normalized) ||
      draftSearchKey(card.lema).includes(normalized) ||
      card.reverso.traducciones.some((value) => draftSearchKey(value).includes(normalized));

    if (tab === "vocab") {
      return FLASHCARD_DRAFT_CARDS.filter(
        (card) => !isFrequencyVerb(card) && card.nivel === level && matches(card)
      );
    }
    return FLASHCARD_DRAFT_CARDS.filter((card) => {
      const rank = rankOf(card);
      return (
        rank !== null &&
        !!activeRange &&
        rank >= activeRange.start &&
        rank <= activeRange.end &&
        matches(card)
      );
    });
  }, [tab, level, activeRange, query]);

  const activeCard = cards[Math.min(index, Math.max(cards.length - 1, 0))] ?? null;

  const resetCardState = () => {
    setIndex(0);
    setSide("front");
    setShowDetails(false);
  };

  const goToTab = (next: Tab) => {
    setTab(next);
    setQuery("");
    resetCardState();
  };

  const goToRange = (next: number) => {
    setRangeStart(next);
    resetCardState();
  };

  const changeLevel = (next: (typeof LEVELS)[number]) => {
    setLevel(next);
    resetCardState();
  };

  const changeQuery = (value: string) => {
    setQuery(value);
    resetCardState();
  };

  const markSeen = () => {
    if (!activeCard) return;
    setSeen((current) => new Set(current).add(activeCard.id));
  };

  // Un clic en la tarjeta la gira: ruso → traducción. Los detalles aparecen
  // debajo de la tarjeta, en el flujo de la página, no en otra cara del giro.
  const flipCard = () => {
    if (!activeCard) return;
    markSeen();
    const next = side === "front" ? "translation" : "front";
    setSide(next);
    setShowDetails(next === "translation");
  };

  const advance = () => {
    if (side === "front") flipCard();
    else step(1);
  };

  const step = (delta: number) => {
    if (!activeCard || cards.length === 0) return;
    markSeen();
    const next = index + delta;
    if (next < 0 || next >= cards.length) return;
    setIndex(next);
    setSide("front");
    setShowDetails(false);
  };

  const origin = activeCard
    ? isFrequencyVerb(activeCard)
      ? `Гл.${String(rankOf(activeCard)).padStart(4, "0")}`
      : `Д1.${String(chapterOf(activeCard) ?? 1).padStart(2, "0")}`
    : "";

  return (
    <div className="space-y-5">
      <Card className="border-violet-500/20 bg-gradient-to-br from-violet-500/[0.08] to-transparent">
        <CardHeader className="pb-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <CardTitle className="flex items-center gap-2 text-lg">
              <Layers className="h-5 w-5 text-violet-300" />
              {t("flashDraftTitle", lang)}
            </CardTitle>
            <div className="flex items-center gap-2">
              <Button
                size="sm"
                variant={reviewer ? "default" : "outline"}
                onClick={() => setReviewer((current) => !current)}
                className={cn(
                  "h-7 text-[11px]",
                  reviewer && "border-amber-400/40 bg-amber-500/15 text-amber-100"
                )}
              >
                {t("flashDraftReviewer", lang)}
              </Button>
              <Badge variant="outline" className="border-violet-500/30 text-violet-300">
                {t("flashDraftPilot", lang)}
              </Badge>
            </div>
          </div>
          <p className="text-sm leading-relaxed text-zinc-400">{t("flashDraftIntro", lang)}</p>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex flex-wrap gap-2">
            <Button
              size="sm"
              variant={tab === "vocab" ? "default" : "outline"}
              onClick={() => goToTab("vocab")}
              className={cn(tab === "vocab" && "border-violet-400/40 bg-violet-500/20 text-violet-100")}
            >
              {t("flashDraftTabVocab", lang)}
            </Button>
            <Button
              size="sm"
              variant={tab === "verbs" ? "default" : "outline"}
              onClick={() => goToTab("verbs")}
              className={cn(tab === "verbs" && "border-violet-400/40 bg-violet-500/20 text-violet-100")}
            >
              {t("flashDraftTabVerbs", lang)}
            </Button>
          </div>
          <p className="text-xs leading-relaxed text-zinc-500">
            {t(tab === "vocab" ? "flashDraftVocabIntro" : "flashDraftVerbsIntro", lang)}
          </p>
          <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] text-zinc-500">
            <span>
              {t("flashDraftProgress", lang)}: {seen.size}
            </span>
            <span>{t("flashDraftSessionOnly", lang)}</span>
          </div>
        </CardContent>
      </Card>

      <Card className="border-white/[0.06] bg-white/[0.02]">
        <CardContent className="space-y-3 pt-5">
          {tab === "vocab" ? (
            <div className="flex flex-wrap gap-2">
              {LEVELS.map((item) => (
                <Button
                  key={item}
                  size="sm"
                  variant={item === level ? "default" : "outline"}
                  onClick={() => changeLevel(item)}
                  className={cn(
                    "min-w-[52px]",
                    item === level && "border-violet-400/40 bg-violet-500/20 text-violet-100"
                  )}
                >
                  {item}
                </Button>
              ))}
            </div>
          ) : (
            <div className="flex flex-wrap gap-2">
              {ranges.map((item) => (
                <Button
                  key={item.start}
                  size="sm"
                  variant={item.start === activeRange?.start ? "default" : "outline"}
                  onClick={() => goToRange(item.start)}
                  className={cn(
                    item.start === activeRange?.start &&
                      "border-violet-400/40 bg-violet-500/20 text-violet-100"
                  )}
                >
                  {item.start}–{item.end}
                </Button>
              ))}
            </div>
          )}

          <div className="relative max-w-sm">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-500" />
            <Input
              value={query}
              onChange={(event) => changeQuery(event.target.value)}
              placeholder={t("flashDraftSearch", lang)}
              className="h-8 pl-8 text-xs"
            />
          </div>
        </CardContent>
      </Card>

      {cards.length === 0 ? (
        <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] px-4 py-6 text-center text-sm text-zinc-500">
          {query.trim() ? t("flashDraftNoResults", lang) : t("flashDraftEmpty", lang)}
        </div>
      ) : (
        activeCard && (
          <Card className="border-violet-500/20 bg-white/[0.02]">
            <CardContent className="space-y-4 pt-5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] uppercase tracking-label text-zinc-500">
                <span>{origin}</span>
                <span>
                  {Math.min(index, cards.length - 1) + 1} {t("flashDraftOf", lang)} {cards.length}{" "}
                  {t(tab === "vocab" ? "flashDraftCards" : "flashDraftVerbsLabel", lang)}
                </span>
              </div>

              <div
                role="button"
                tabIndex={0}
                aria-label={
                  side === "front" ? t("flashDraftFlip", lang) : t("flashDraftBackToRussian", lang)
                }
                onClick={flipCard}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    flipCard();
                  }
                }}
                className="h-[360px] w-full cursor-pointer rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-violet-400/60"
                style={{ perspective: 1200 }}
              >
                <div
                  className="preserve-3d relative h-full w-full transition-transform duration-500 ease-out will-change-transform"
                  style={{ transform: `rotateY(${-SIDE_INDEX[side] * 180}deg)` }}
                >
                  <section
                    aria-hidden={side !== "front"}
                    className={cn(
                      "backface-hidden absolute inset-0 flex flex-col items-center justify-center overflow-hidden rounded-xl border border-violet-500/20 bg-gradient-to-br from-violet-500/[0.10] to-white/[0.02] px-5 text-center",
                      side !== "front" && "pointer-events-none"
                    )}
                  >
                    <div className="text-[10px] uppercase tracking-label text-violet-300/70">{origin}</div>
                    <div className="mt-2 font-serif text-3xl text-violet-50">{activeCard.palabra}</div>
                    {activeCard.es_forma ? (
                      <div className="mt-1 text-sm text-violet-200/70">
                        {t("flashDraftFormaDe", lang)} {activeCard.lema}
                      </div>
                    ) : null}
                    <div className="mt-4 flex flex-wrap justify-center gap-1.5">
                      {activeCard.anverso.etiquetas.map((etiqueta) => {
                        const tipoLabel = (
                          TIPO_LABEL as Record<
                            string,
                            { es: string; en: string } | undefined
                          >
                        )[etiqueta];
                        return (
                          <Badge
                            key={etiqueta}
                            variant="outline"
                            className="border-violet-400/30 bg-violet-500/10 text-violet-200"
                          >
                            {tipoLabel ? tipoLabel[lang] : etiqueta}
                          </Badge>
                        );
                      })}
                    </div>
                    <p className="mt-4 max-w-md font-serif text-xs leading-relaxed text-violet-100/80">
                      {activeCard.anverso.dato_clave}
                    </p>
                    <p className="mt-6 text-[10px] uppercase tracking-label text-zinc-600">
                      {t("flashDraftFlipHint", lang)}
                    </p>
                  </section>

                  <section
                    aria-hidden={side !== "translation"}
                    className={cn(
                      "backface-hidden rotate-y-180 absolute inset-0 overflow-y-auto rounded-xl border border-violet-500/20 bg-[#0f0f12] px-5 py-5",
                      side !== "translation" && "pointer-events-none"
                    )}
                  >
                    <div className="text-[10px] uppercase tracking-label text-violet-300/70">
                      {t("flashDraftTranslation", lang)}
                    </div>
                    <div className="mt-1 font-serif text-lg text-zinc-300">{activeCard.palabra}</div>
                    <div className="mt-4 space-y-2">
                      {activeCard.reverso.traducciones.map((translation) => (
                        <div
                          key={translation}
                          className="rounded-lg border border-white/[0.06] bg-white/[0.02] px-3 py-2 text-base leading-relaxed text-zinc-100"
                        >
                          {translation}
                        </div>
                      ))}
                    </div>
                    {activeCard.reverso.forma_de ? (
                      <div className="mt-3 text-xs text-violet-200/70">
                        {t("flashDraftFormaDe", lang)} {activeCard.lema}
                      </div>
                    ) : null}
                    <div className="mt-4 rounded-lg border border-violet-500/20 bg-violet-500/[0.06] px-3 py-2">
                      <div className="text-[9px] uppercase tracking-label text-violet-300/70">
                        {t("flashDraftFormula", lang)}
                      </div>
                      <div className="mt-1 font-serif text-xs leading-relaxed text-violet-50">
                        {renderBold(activeCard.panel.esencial.formula)}
                      </div>
                    </div>
                  </section>
                </div>
              </div>

              {showDetails || reviewer ? (
                <DetailsPanel card={activeCard} lang={lang} reviewer={reviewer} />
              ) : null}

              <div className="flex flex-wrap items-center justify-between gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => step(-1)}
                  disabled={index === 0}
                  className="gap-2"
                >
                  <ArrowLeft className="h-4 w-4" />
                  {t("flashDraftPrevious", lang)}
                </Button>
                <div className="flex flex-wrap items-center gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={flipCard}
                    disabled={side === "front"}
                    className="gap-2"
                  >
                    <EyeOff className="h-4 w-4" />
                    {t("flashDraftBackToRussian", lang)}
                  </Button>
                  <Button size="sm" onClick={advance} className="gap-2">
                    {side === "front" ? (
                      <>
                        <Eye className="h-4 w-4" />
                        {t("flashDraftFlip", lang)}
                      </>
                    ) : (
                      <>
                        {t("flashDraftNext", lang)}
                        <ArrowRight className="h-4 w-4" />
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )
      )}
    </div>
  );
}
