"use client";

import {
  Sparkles,
  Repeat,
  CheckCircle2,
  ListTree,
  BookOpen,
  GitCompare,
  ArrowRight,
} from "lucide-react";
import { ASPECT_PAIRS, ASPECT_THEORY } from "@/lib/russian-data";
import { PlayButton } from "@/components/shared/play-button";
import { useLang, t, type Lang } from "@/lib/i18n";
import { pickAspect } from "@/lib/i18n-data";

/* ──────────────────────────────────────────────────────────────────────────
 * Sistema bicolor semántico — ámbar = НСВ (proceso/repetición),
 * rosa = СВ (resultado/completado). Mismo token en todo el panel claro.
 * ──────────────────────────────────────────────────────────────────────── */
const NSV = {
  tint: "#fdf3e3",
  border: "#e8c88a",
  badge: "#ecd3a4",
  badgeText: "#8a5a00",
  accent: "#a06a10",
  strip: "#f6f1ea",
};
const SV = {
  tint: "#fcecec",
  border: "#eab8b8",
  badge: "#e9b7c0",
  badgeText: "#8f1d2e",
  accent: "#a32035",
  strip: "#f7e9ea",
};
const NEUTRAL = { strip: "#f7f5f2", accent: "#c9c2b5" };

type Tone = typeof NSV;

/** Detecta si un texto menciona НСВ y/o СВ (СВ sin contar el de НСВ). */
function aspectFlag(s: string) {
  const hasN = /НСВ/.test(s);
  const hasS = /СВ/.test(s.replace(/НСВ/g, ""));
  return { nsv: hasN, sv: hasS };
}

function toneOf(s: string): Tone | null {
  const { nsv, sv } = aspectFlag(s);
  if (nsv && !sv) return NSV;
  if (sv && !nsv) return SV;
  return null;
}

/** Divide "Ruso. (glosa)" en ruso + glosa. */
function splitGloss(ex: string) {
  const m = ex.match(/^(.*?)\s*\((.*)\)\s*$/);
  return m ? { ru: m[1], gloss: m[2] } : { ru: ex, gloss: null };
}

type Block = (typeof ASPECT_THEORY.sections)[number];
type Pair = (typeof ASPECT_PAIRS)[number];
type TableData = NonNullable<Block["table"]>;

export function AspectsView() {
  const { lang } = useLang();
  return (
    <div className="space-y-6">
      {/* ── Panel lección claro ─────────────────────────────────────────── */}
      <section className="rounded-3xl bg-[#faf9f7] text-[#2b2b2b] shadow-xl overflow-hidden">
        <div className="h-1.5 bg-gradient-to-r from-[#e8c88a] via-[#d9b06a] to-[#eab8b8]" />
        <div className="p-6 md:p-10 space-y-9">
          {/* Título */}
          <header>
            <span className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold mb-3"
              style={{ background: NSV.tint, borderColor: NSV.border, color: NSV.badgeText }}>
              <Sparkles className="h-3.5 w-3.5" />
              {lang === "es" ? "Teoría · Verbos" : "Theory · Verbs"}
            </span>
            <h1 className="font-serif text-3xl md:text-4xl font-bold leading-tight">
              {ASPECT_THEORY.title}
            </h1>
            <p className="mt-2 text-[#6b6b6b] text-base md:text-lg">
              <span className="font-semibold text-[#2b2b2b]">{ASPECT_THEORY.titleEs}</span>
              {" — "}
              {t("aspectsIntro", lang)}
            </p>
          </header>

          {/* Comparativa НСВ / СВ */}
          <div className="grid md:grid-cols-2 gap-6">
            <AspectCard side="nsv" lang={lang} />
            <AspectCard side="sv" lang={lang} />
          </div>

          {/* Formación de pares */}
          <div>
            <h2 className="font-semibold text-xl flex items-center gap-2 mb-4">
              <ListTree className="h-5 w-5" style={{ color: NSV.accent }} />
              {t("formationTitle", lang)}
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {ASPECT_THEORY.formation.map((f, i) => (
                <div key={i} className="rounded-xl border border-[#e5e3df] bg-[#f2f1ef] p-4">
                  <div className="font-semibold text-sm mb-1 text-[#2b2b2b]">{f.rule}</div>
                  <div className="font-mono text-xs text-[#6b6b6b] mb-2">{f.pattern}</div>
                  <div className="font-serif text-sm text-[#3a3a3a]">{f.example}</div>
                </div>
              ))}
            </div>
          </div>

          {/* El aspecto en uso */}
          <div>
            <h2 className="font-semibold text-xl flex items-center gap-2 mb-1">
              <BookOpen className="h-5 w-5" style={{ color: NSV.accent }} />
              {lang === "es" ? "El aspecto en uso" : "Aspect in use"}
            </h2>
            <p className="text-[#6b6b6b] text-sm mb-5">
              {lang === "es"
                ? "Tiempos, contextos de uso y excepciones que complementan a las tarjetas НСВ/СВ y a la formación de pares."
                : "Tenses, usage contexts and exceptions that complement the НСВ/СВ cards and pair formation."}
            </p>
            <div className="space-y-4">
              {ASPECT_THEORY.sections.map((blk, i) => (
                <TheoryBlock key={i} blk={blk} lang={lang} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Pares aspectuales (mismo panel claro) ───────────────────────── */}
      <section className="rounded-3xl bg-[#faf9f7] text-[#2b2b2b] shadow-xl overflow-hidden">
        <div className="h-1.5 bg-gradient-to-r from-[#e8c88a] via-[#d9b06a] to-[#eab8b8]" />
        <div className="p-6 md:p-10 space-y-5">
          <header>
            <h2 className="font-semibold text-xl flex items-center gap-2">
              <GitCompare className="h-5 w-5" style={{ color: NSV.accent }} />
              {t("pairsTitle", lang)}
            </h2>
            <p className="text-[#6b6b6b] text-sm mt-1">{t("pairsDesc", lang)}</p>
          </header>
          <div className="space-y-4">
            {ASPECT_PAIRS.map((p) => (
              <PairRow key={p.nsv} p={p} lang={lang} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
 * Tarjeta comparativa НСВ / СВ — badge squircle, icono semántico,
 * lista de usos y tira de ejemplo con borde de acento.
 * ──────────────────────────────────────────────────────────────────────── */
function AspectCard({ side, lang }: { side: "nsv" | "sv"; lang: Lang }) {
  const c = side === "nsv" ? NSV : SV;
  const card = ASPECT_THEORY.cards[side === "nsv" ? 0 : 1];
  const label = side === "nsv" ? t("aspectsNSV", lang) : t("aspectsSV", lang);
  const idea = side === "nsv" ? t("aspectsNSVidea", lang) : t("aspectsSVidea", lang);
  const whens =
    side === "nsv"
      ? [t("aspectsNSVwhen1", lang), t("aspectsNSVwhen2", lang), t("aspectsNSVwhen3", lang)]
      : [t("aspectsSVwhen1", lang), t("aspectsSVwhen2", lang), t("aspectsSVwhen3", lang)];
  const Icon = side === "nsv" ? Repeat : CheckCircle2;
  const { ru, gloss } = splitGloss(card.example);

  return (
    <div
      className="rounded-2xl border p-6"
      style={{ background: c.tint, borderColor: c.border }}
    >
      <div className="flex items-center gap-3 mb-3">
        <div
          className="flex h-14 w-14 items-center justify-center rounded-2xl font-serif text-xl font-bold"
          style={{ background: c.badge, color: c.badgeText }}
        >
          {card.label}
        </div>
        <div>
          <div className="font-semibold text-lg leading-tight text-[#2b2b2b]">{label}</div>
          <div className="text-sm italic text-[#6b6b6b] font-serif">{card.full}</div>
        </div>
      </div>

      <p className="text-sm text-[#3a3a3a] mb-3">{idea}</p>

      <ul className="space-y-2 mb-4">
        {whens.map((w, i) => (
          <li key={i} className="flex items-start gap-2 text-sm text-[#3a3a3a]">
            <Icon className="h-4 w-4 mt-0.5 shrink-0" style={{ color: c.accent }} />
            <span>{w}</span>
          </li>
        ))}
      </ul>

      <div
        className="rounded-lg p-3"
        style={{ background: c.strip, borderLeft: `3px solid ${c.accent}` }}
      >
        <div
          className="text-[11px] font-bold uppercase tracking-wide mb-1"
          style={{ color: c.accent }}
        >
          {lang === "es" ? `Ejemplo ${card.label}:` : `Example ${card.label}:`}
        </div>
        <div className="font-serif text-[15px] text-[#2b2b2b] leading-snug">{ru}</div>
        {gloss && <div className="text-xs italic text-[#6b6b6b] mt-0.5">{gloss}</div>}
      </div>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
 * Bloque de teoría — ejemplos coloreados por aspecto y tablas con
 * cabeceras НСВ (ámbar) / СВ (rosa).
 * ──────────────────────────────────────────────────────────────────────── */
function TheoryBlock({ blk, lang }: { blk: Block; lang: Lang }) {
  return (
    <div className="rounded-xl border border-[#e5e3df] bg-white p-5">
      <h3 className="font-serif text-lg font-semibold text-[#2b2b2b] mb-1.5 flex items-center gap-2">
        <span className="inline-block h-4 w-1.5 rounded-full bg-[#d9b06a]" />
        {blk.subtitle}
      </h3>
      <p className="text-sm text-[#3a3a3a] leading-relaxed mb-3">{blk.explanation}</p>

      {blk.examples && blk.examples.length > 0 && (
        <ul className="space-y-2">
          {blk.examples.map((ex, j) => {
            const tone = toneOf(`${ex.es} ${ex.ru}`);
            const stripBg = tone ? tone.strip : NEUTRAL.strip;
            const accent = tone ? tone.accent : NEUTRAL.accent;
            return (
              <li
                key={j}
                className="rounded-lg px-3 py-2"
                style={{
                  background: stripBg,
                  borderLeft: `3px solid ${accent}`,
                }}
              >
                <div className="font-serif text-sm text-[#2b2b2b]">
                  {ex.ru}
                  {tone && (
                    <span
                      className="ml-2 rounded px-1.5 py-0.5 text-[10px] font-bold align-middle"
                      style={{ background: tone.badge, color: tone.badgeText }}
                    >
                      {tone === NSV ? "НСВ" : "СВ"}
                    </span>
                  )}
                </div>
                <div className="text-xs italic text-[#6b6b6b] mt-0.5">{ex.es}</div>
              </li>
            );
          })}
        </ul>
      )}

      {blk.table && <ColoredTable table={blk.table} />}
    </div>
  );
}

function ColoredTable({ table }: { table: TableData }) {
  return (
    <div className="overflow-x-auto rounded-lg border border-[#e5e3df] mt-3">
      <table className="w-full text-sm border-collapse">
        <thead>
          <tr>
            {table.headers.map((h, k) => {
              const tone = toneOf(h);
              return (
                <th
                  key={k}
                  className="px-3 py-2 text-left font-semibold whitespace-nowrap"
                  style={
                    tone
                      ? { background: tone.badge, color: tone.badgeText }
                      : { background: "#efece6", color: "#2b2b2b" }
                  }
                >
                  {h}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, r) => (
            <tr key={r} className={r % 2 ? "bg-[#f7f5f2]" : "bg-white"}>
              {row.map((cell, c) => (
                <td
                  key={c}
                  className={
                    c === 0
                      ? "px-3 py-2 text-[#6b6b6b] whitespace-nowrap"
                      : "px-3 py-2 font-serif text-[#2b2b2b]"
                  }
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
 * Par aspectual — НСВ (ámbar) | СВ (rosa) con ejemplo, conjugación y audio.
 * ──────────────────────────────────────────────────────────────────────── */
function PairRow({ p, lang }: { p: Pair; lang: Lang }) {
  const loc = pickAspect(p, lang);
  return (
    <div className="rounded-xl border border-[#e5e3df] overflow-hidden bg-white">
      <div className="bg-[#f2f1ef] px-4 py-2.5 flex items-center justify-between flex-wrap gap-2">
        {/* `flex-wrap`: verbos largos (фотографировать → сфотографировать) no caben
            en una fila de móvil y el `overflow-hidden` de la tarjeta los cortaba. */}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="font-serif text-lg font-semibold" style={{ color: NSV.accent }}>
            {p.nsv}
          </span>
          <ArrowRight className="h-3.5 w-3.5 text-[#9a9a9a]" />
          <span className="font-serif text-lg font-semibold" style={{ color: SV.accent }}>
            {p.sv}
          </span>
        </div>
        <span className="rounded-full border border-[#e5e3df] px-2.5 py-0.5 text-xs text-[#6b6b6b]">
          {loc.translation}
        </span>
      </div>

      <div className="grid md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#e5e3df]">
        {/* НСВ */}
        <div className="p-4">
          <div className="flex items-center gap-2 mb-2">
            <span
              className="rounded-md px-2 py-0.5 text-xs font-bold"
              style={{ background: NSV.badge, color: NSV.badgeText }}
            >
              НСВ
            </span>
            <span className="text-xs text-[#6b6b6b]">{t("nsvLabel", lang)}</span>
          </div>
          <div
            className="rounded-lg p-2.5 mb-3"
            style={{ background: NSV.strip, borderLeft: `3px solid ${NSV.accent}` }}
          >
            <div
              className="text-[11px] font-bold uppercase tracking-wide mb-0.5"
              style={{ color: NSV.accent }}
            >
              {lang === "es" ? "Ejemplo НСВ:" : "Example НСВ:"}
            </div>
            <div className="font-serif text-sm text-[#2b2b2b] flex items-start gap-1.5">
              <PlayButton
                text={p.exampleNsv.ru}
                size="sm"
                variant="icon"
                className="mt-0.5"
                labelEs="Escuchar НСВ"
                labelEn="Listen to НСВ"
              />
              <span className="flex-1">{p.exampleNsv.ru}</span>
            </div>
            <div className="text-xs italic text-[#6b6b6b] mt-1">{loc.exampleNsv}</div>
          </div>
          <ConjTable conj={p.conjugationNsv} lang={lang} />
        </div>

        {/* СВ */}
        <div className="p-4">
          <div className="flex items-center gap-2 mb-2">
            <span
              className="rounded-md px-2 py-0.5 text-xs font-bold"
              style={{ background: SV.badge, color: SV.badgeText }}
            >
              СВ
            </span>
            <span className="text-xs text-[#6b6b6b]">{t("svLabel", lang)}</span>
          </div>
          <div
            className="rounded-lg p-2.5 mb-3"
            style={{ background: SV.strip, borderLeft: `3px solid ${SV.accent}` }}
          >
            <div
              className="text-[11px] font-bold uppercase tracking-wide mb-0.5"
              style={{ color: SV.accent }}
            >
              {lang === "es" ? "Ejemplo СВ:" : "Example СВ:"}
            </div>
            <div className="font-serif text-sm text-[#2b2b2b] flex items-start gap-1.5">
              <PlayButton
                text={p.exampleSv.ru}
                size="sm"
                variant="icon"
                className="mt-0.5"
                labelEs="Escuchar СВ"
                labelEn="Listen to СВ"
              />
              <span className="flex-1">{p.exampleSv.ru}</span>
            </div>
            <div className="text-xs italic text-[#6b6b6b] mt-1">{loc.exampleSv}</div>
          </div>
          <ConjTable conj={p.conjugationSv} lang={lang} />
        </div>
      </div>
    </div>
  );
}

function ConjTable({ conj, lang }: { conj: Record<string, string>; lang: Lang }) {
  return (
    <table className="w-full text-sm border-collapse">
      <thead>
        <tr>
          <th className="px-2 py-1 text-left text-xs font-semibold bg-[#efece6] text-[#2b2b2b]">
            {t("pronoun", lang)}
          </th>
          <th className="px-2 py-1 text-left text-xs font-semibold bg-[#efece6] text-[#2b2b2b]">
            {t("form", lang)}
          </th>
        </tr>
      </thead>
      <tbody>
        {Object.entries(conj).map(([k, v]) => (
          <tr key={k} className="border-t border-[#efece6]">
            <td className="px-2 py-1 text-xs text-[#6b6b6b]">{pronEs(k)}</td>
            <td className="px-2 py-1 font-serif text-[#2b2b2b]">{v}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function pronEs(k: string): string {
  return (
    ({
      yo: "я",
      tu: "ты",
      el: "он/она",
      nosotros: "мы",
      ellos: "они",
    } as Record<string, string>)[k] ?? k
  );
}
