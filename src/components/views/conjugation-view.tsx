"use client";

import {
  Sparkles,
  ArrowRight,
  BookOpen,
  ListTree,
  HelpCircle,
  AlertTriangle,
  Repeat,
  type LucideIcon,
} from "lucide-react";
import { CONJUGATION_THEORY } from "@/lib/russian-data";
import type { ConjClass, ConjugationClassInfo, ConjugationVerb } from "@/lib/russian-data";
import { PlayButton } from "@/components/shared/play-button";
import { useLang } from "@/lib/i18n";

/* ──────────────────────────────────────────────────────────────────────────
 * Sistema tricolor semántico — sky = I спряжение (mayoría -ать/-еть),
 * violet = II спряжение (-ить y las 11 excepciones), rosa = irregulares
 * (разноспрягаемые / defectivos). Mismo token en todo el panel claro.
 * ──────────────────────────────────────────────────────────────────────── */
const C1 = {
  tint: "#eaf2fb",
  border: "#a9c8e6",
  badge: "#bcd4ee",
  badgeText: "#1d4a7a",
  accent: "#2a5d9a",
  strip: "#eef4fa",
};
const C2 = {
  tint: "#f1eafb",
  border: "#c4b0e6",
  badge: "#d6c6ee",
  badgeText: "#4a2a7a",
  accent: "#5a2d9a",
  strip: "#f3eefa",
};
const CIR = {
  tint: "#fcecec",
  border: "#eab8b8",
  badge: "#e9b7c0",
  badgeText: "#8f1d2e",
  accent: "#a32035",
  strip: "#f7e9ea",
};
const NEUTRAL = { strip: "#f7f5f2", accent: "#c9c2b5" };

type Tone = typeof C1;

function toneOf(cls: ConjClass): Tone {
  if (cls === 1) return C1;
  if (cls === 2) return C2;
  return CIR;
}

function classLabelRu(cls: ConjClass): string {
  if (cls === 1) return "I";
  if (cls === 2) return "II";
  return "↯";
}

export function ConjugationView() {
  const { lang } = useLang();
  const T = CONJUGATION_THEORY;
  return (
    <div className="space-y-6">
      {/* ── Panel principal claro ──────────────────────────────────────── */}
      <section className="rounded-3xl bg-[#faf9f7] text-[#2b2b2b] shadow-xl overflow-hidden">
        <div className="h-1.5 bg-gradient-to-r from-[#a9c8e6] via-[#c4b0e6] to-[#eab8b8]" />
        <div className="p-6 md:p-10 space-y-9">
          {/* Título */}
          <header>
            <span className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold mb-3"
              style={{ background: C1.tint, borderColor: C1.border, color: C1.badgeText }}>
              <Sparkles className="h-3.5 w-3.5" />
              {lang === "es" ? "Teoría · Verbos" : "Theory · Verbs"}
            </span>
            <h1 className="font-serif text-3xl md:text-4xl font-bold leading-tight">{T.title}</h1>
            <p className="mt-2 text-[#6b6b6b] text-base md:text-lg">
              <span className="font-semibold text-[#2b2b2b]">{T.titleEs}</span>
            </p>
            <p className="mt-3 text-[#3a3a3a] leading-relaxed max-w-3xl">{lang === "es" ? T.intro.es : T.intro.en}</p>
          </header>

          {/* Tarjetas comparativas I / II / irregulares */}
          <div className="grid md:grid-cols-3 gap-4">
            {T.classes.map((c) => (
              <ClassCard key={c.id} cls={c} lang={lang} />
            ))}
          </div>

          {/* Reglas de identificación */}
          <div id="conj-rules">
            <h2 className="font-semibold text-xl flex items-center gap-2 mb-1">
              <ListTree className="h-5 w-5" style={{ color: C1.accent }} />
              {lang === "es" ? "Cómo identificar la clase" : "How to identify the class"}
            </h2>
            <p className="text-[#6b6b6b] text-sm mb-4">
              {lang === "es"
                ? "Preguntas frecuentes que resuelven la duda «¿I o II?» antes de conjugar."
                : "Frequent questions that settle the 'I or II?' doubt before conjugating."}
            </p>
            <div className="space-y-3">
              {T.rules.map((r, i) => (
                <div key={i} className="rounded-xl border border-[#e5e3df] bg-white p-4">
                  <div className="flex items-start gap-2">
                    <HelpCircle className="h-4 w-4 mt-0.5 shrink-0" style={{ color: C1.accent }} />
                    <div>
                      <div className="font-semibold text-sm text-[#2b2b2b]">{lang === "es" ? r.q.es : r.q.en}</div>
                      <p className="text-sm text-[#3a3a3a] leading-relaxed mt-1">{lang === "es" ? r.a.es : r.a.en}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Verbos de Дорога 1, por clase */}
          <div>
            <h2 className="font-semibold text-xl flex items-center gap-2 mb-1">
              <BookOpen className="h-5 w-5" style={{ color: C1.accent }} />
              {lang === "es" ? "Verbos de Дорога в Россию 1" : "Verbs of Дорога в Россию 1"}
            </h2>
            <p className="text-[#6b6b6b] text-sm mb-4">
              {lang === "es"
                ? "Los verbos elementales agrupados por conjugación, con sus seis formas de presente y notas de mutación cuando las hay."
                : "The elementary verbs grouped by conjugation, with their six present forms and mutation notes where relevant."}
            </p>
            <div className="space-y-6">
              {([1, 2, "irregular"] as ConjClass[]).map((cls) => {
                const verbs = T.verbs.filter((v) => v.cls === cls);
                if (!verbs.length) return null;
                return (
                  <VerbGroup key={cls} cls={cls} verbs={verbs} lang={lang} />
                );
              })}
            </div>
          </div>

          {/* Irregulares (resumen) */}
          <div id="conj-irregular">
            <h2 className="font-semibold text-xl flex items-center gap-2 mb-1">
              <AlertTriangle className="h-5 w-5" style={{ color: CIR.accent }} />
              {lang === "es" ? "Irregulares y defectivos (chuleta)" : "Irregular and defective (cheat sheet)"}
            </h2>
            <p className="text-[#6b6b6b] text-sm mb-4">
              {lang === "es"
                ? "Los verbos que no siguen un paradigma limpio. Conviene tenerlos a mano."
                : "Verbs that don't follow a clean paradigm. Handy to keep close."}
            </p>
            <div className="grid sm:grid-cols-2 gap-3">
              {T.irregulars.map((ir) => (
                <div key={ir.infinitive}
                  className="rounded-lg border p-3"
                  style={{ background: CIR.tint, borderColor: CIR.border }}>
                  <div className="font-serif text-base font-semibold text-[#2b2b2b]">{ir.infinitive}</div>
                  <p className="text-xs text-[#5a5a5a] mt-1">{lang === "es" ? ir.reason.es : ir.reason.en}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
 * Tarjeta de clase — badge squircle con la marca I / II / ↯, terminaciones
 * en fila, ejemplo paradigmático conjugado y nota del tema.
 * ──────────────────────────────────────────────────────────────────────── */
function ClassCard({ cls, lang }: { cls: ConjugationClassInfo; lang: "es" | "en" }) {
  const c = toneOf(cls.id);
  const Icon: LucideIcon = cls.id === "irregular" ? Repeat : ArrowRight;
  return (
    <div className="rounded-2xl border p-5" style={{ background: c.tint, borderColor: c.border }}>
      <div className="flex items-center gap-3 mb-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl font-serif text-lg font-bold"
          style={{ background: c.badge, color: c.badgeText }}>
          {classLabelRu(cls.id)}
        </div>
        <div>
          <div className="font-semibold text-base leading-tight text-[#2b2b2b]">{cls.labelRu}</div>
          <div className="text-sm italic text-[#6b6b6b] font-serif">{lang === "es" ? cls.label.es : cls.label.en}</div>
        </div>
      </div>
      <p className="text-sm text-[#3a3a3a] mb-3 leading-relaxed">{lang === "es" ? cls.desc.es : cls.desc.en}</p>

      {/* terminaciones */}
      <div className="rounded-lg p-2.5 mb-3" style={{ background: c.strip }}>
        <div className="text-[11px] font-bold uppercase tracking-wide mb-1.5" style={{ color: c.accent }}>
          {lang === "es" ? "Terminaciones" : "Endings"}
        </div>
        <div className="grid grid-cols-3 gap-1.5">
          {cls.endings.map((e, i) => (
            <div key={i} className="text-center rounded border px-1 py-1 font-mono text-xs"
              style={{ background: "#fff", borderColor: c.border, color: "#2b2b2b" }}>
              <div className="text-[9px] text-[#8a8a8a]">{["я", "ты", "он/она", "мы", "вы", "они"][i]}</div>
              <div className="font-semibold">{e}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ejemplo conjugado */}
      <div className="rounded-lg p-2.5" style={{ background: c.strip, borderLeft: `3px solid ${c.accent}` }}>
        <div className="text-[11px] font-bold uppercase tracking-wide mb-1" style={{ color: c.accent }}>
          {lang === "es" ? `Ejemplo: ${cls.exampleVerb}` : `Example: ${cls.exampleVerb}`}
        </div>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          {cls.exampleForms.map((f, i) => (
            <span key={i} className="font-serif text-sm text-[#2b2b2b]">
              <span className="text-[10px] text-[#8a8a8a]">{["я", "ты", "он/она", "мы", "вы", "они"][i]} </span>
              {f}
            </span>
          ))}
        </div>
        <p className="text-[11px] italic text-[#6b6b6b] mt-2">{lang === "es" ? cls.stemNote.es : cls.stemNote.en}</p>
      </div>
      <div className="mt-3 flex items-center gap-1.5 text-[11px]" style={{ color: c.accent }}>
        <Icon className="h-3 w-3" />
        <span className="font-medium">
          {cls.id === 1
            ? (lang === "es" ? "-ать / -ять / -еть (regular)" : "-ать / -ять / -еть (regular)")
            : cls.id === 2
            ? (lang === "es" ? "-ить + 11 excepciones" : "-ить + 11 exceptions")
            : (lang === "es" ? "mezclan I y II" : "mix I and II")}
        </span>
      </div>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
 * Grupo de verbos por clase — cabecera coloreada + grid compacto.
 * Cada verbo se renderiza como tarjeta estrecha (chips inline en vez
 * de tabla de 6 filas) y el grupo se dispone en 2 columnas en
 * pantallas sm+ para ahorrar espacio vertical (~5× menos alto).
 * ──────────────────────────────────────────────────────────────────────── */
function VerbGroup({
  cls,
  verbs,
  lang,
}: {
  cls: ConjClass;
  verbs: ConjugationVerb[];
  lang: "es" | "en";
}) {
  const c = toneOf(cls);
  return (
    <div>
      <div className="flex items-center gap-2 mb-2">
        <span className="rounded-md px-2 py-0.5 text-xs font-bold"
          style={{ background: c.badge, color: c.badgeText }}>
          {classLabelRu(cls)} · {cls === 1 ? (lang === "es" ? "I спряжение" : "I conjugation") : cls === 2 ? (lang === "es" ? "II спряжение" : "II conjugation") : (lang === "es" ? "irregulares" : "irregular")}
        </span>
        <span className="text-xs text-[#6b6b6b]">{verbs.length} {lang === "es" ? "verbos" : "verbs"}</span>
      </div>
      {/* Grid 2 columnas en sm+; 1 columna en móvil. Chip por verbo. */}
      <div className="grid sm:grid-cols-2 gap-2">
        {verbs.map((v) => (
          <VerbRow key={v.infinitive} v={v} lang={lang} />
        ))}
      </div>
    </div>
  );
}

function VerbRow({
  v,
  lang,
}: {
  v: ConjugationVerb;
  lang: "es" | "en";
}) {
  const c = toneOf(v.cls);
  return (
    <div className="rounded-lg border bg-white overflow-hidden"
      style={{ borderColor: c.border }}>
      {/* Cabecera compacta inline: ▷ infinitivo + traducción */}
      <div className="flex items-center justify-between gap-1.5 px-2.5 py-1.5"
        style={{ background: c.strip }}>
        <div className="flex items-center gap-1.5 min-w-0">
          <PlayButton text={v.infinitive} size="sm" variant="icon"
            labelEs="Escuchar infinitivo" labelEn="Listen to infinitive" />
          <span className="font-serif text-sm font-semibold text-[#2b2b2b] truncate">{v.infinitive}</span>
        </div>
        <span className="text-[10px] text-[#6b6b6b] italic truncate text-right shrink-0 max-w-[55%]">
          {lang === "es" ? v.translation.es : v.translation.en}
        </span>
      </div>
      {/* Formas en chips inline (flex-wrap): se ajustan solas según ancho.
          Sustituyen a la tabla de 6 filas por un bloque de 1-2 líneas. */}
      <div className="px-2.5 py-1.5 flex flex-wrap gap-x-2.5 gap-y-1">
        {v.presentForms.map((f, i) => (
          <div key={i} className="flex items-center gap-0.5 min-w-0">
            <span className="text-[10px] text-[#8a8a8a] shrink-0">{f.pronounRu}</span>
            {f.form !== "—" ? (
              <>
                <PlayButton text={f.form} size="sm" variant="icon"
                  labelEs="Escuchar forma" labelEn="Listen to form" />
                <span className="font-serif text-xs text-[#2b2b2b] whitespace-nowrap">{f.form}</span>
              </>
            ) : (
              <span className="text-xs text-[#9a9a9a]">—</span>
            )}
          </div>
        ))}
      </div>
      {/* Nota inline (sin caja separada) */}
      {v.note && (
        <p className="px-2.5 pb-2 pt-0.5 text-[10px] italic text-[#6b6b6b] leading-snug">
          <span className="font-semibold not-italic" style={{ color: c.accent }}>
            {lang === "es" ? "Nota: " : "Note: "}
          </span>
          {lang === "es" ? v.note.es : v.note.en}
        </p>
      )}
    </div>
  );
}
