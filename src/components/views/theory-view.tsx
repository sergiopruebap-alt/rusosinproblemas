"use client";

import { useState, useEffect, Fragment } from "react";
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  Table as TableIcon,
  ListTree,
  Quote,
  Type,
  Users,
  AlertCircle,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CASES, CaseId } from "@/lib/russian-data";
import { HighlightText, HighlightEnding } from "@/components/shared/highlight";
import { PlayButton } from "@/components/shared/play-button";
import { useLang, t, type Lang } from "@/lib/i18n";
import { pickCase } from "@/lib/i18n-data";
import { caseIndexMeta, caseIndexName, caseIndexTag } from "@/lib/case-index-labels";
import { cn } from "@/lib/utils";

interface Props {
  caseId: string;
  onSelectCase: (id: string) => void;
  // Deep-linking: abrir una pestaña concreta y/o hacer scroll a un ancla.
  initialTab?: string;
  scrollAnchor?: string;
}

export function TheoryView({ caseId, onSelectCase, initialTab, scrollAnchor }: Props) {
  const { lang } = useLang();
  const idx = Math.max(
    0,
    CASES.findIndex((c) => c.id === caseId)
  );
  const caso = CASES[idx];
  // Tab inicial: si llega un initialTab (deep-link desde un hipervínculo de
  // Gramática), abrir esa pestaña al montar; si no, "usos". El reset al
  // navegar entre casos lo da el `key` que page.tsx pone sobre TheoryView.
  const [tab, setTab] = useState(initialTab ?? "usos");

  // Scroll al ancla profunda tras montar la pestaña (side-effect del DOM,
  // sin setState). Reintenta tras un tick por si el contenido tarda en montar.
  useEffect(() => {
    if (!scrollAnchor) return;
    const t = setTimeout(() => {
      const el = document.getElementById(scrollAnchor);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 140);
    return () => clearTimeout(t);
  }, [scrollAnchor, tab, caseId]);

  // Get localized version of the case
  const loc = pickCase(caso, lang);
  const pronounTable = loc.pronounTable;

  const prev = idx > 0 ? CASES[idx - 1] : null;
  const next = idx < CASES.length - 1 ? CASES[idx + 1] : null;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Selector de caso */}
      <div className="flex flex-wrap gap-2">
        {CASES.map((c) => (
          <button
            key={c.id}
            onClick={() => onSelectCase(c.id)}
            className={cn(
              "flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium border transition-all",
              c.id === caso.id
                ? "chip-active"
                : "bg-white/[0.04] text-zinc-400 border-white/[0.08] hover:border-amber-500/30 hover:text-zinc-100"
            )}
          >
            <span className="font-mono text-[11px]">{caseIndexTag(c)}</span>
            <span>{caseIndexName(c)}</span>
          </button>
        ))}
      </div>

      {/* Header del caso */}
      <Card className="overflow-hidden glass-elevated border-white/[0.08] glow-soft">
        <div className={cn("h-1.5", colorBar(caso.id))} />
        <CardHeader>
          <div className="flex items-start justify-between gap-4 flex-wrap">
            <div>
              <Badge variant="outline" className={cn("mb-2 border", colorBadge(caso.id))}>
                {caseIndexMeta(caso).number} · {caseIndexMeta(caso).abbr} · {t("caseOf", lang)} {idx + 1} {t("of6", lang)}
              </Badge>
              <CardTitle className="font-serif text-2xl md:text-4xl text-gradient-light">
                {caso.nameRu}
              </CardTitle>
              <CardDescription className="text-base mt-1.5 text-zinc-400">
                <span className="font-medium text-amber-300">{loc.name}</span>{" "}
                · <span className="text-zinc-400">{loc.short}</span>
              </CardDescription>
            </div>
            <div className="rounded-xl glass border-white/[0.08] p-3 min-w-[180px]">
              <div className="text-[10px] tracking-label text-zinc-500 mb-1.5 flex items-center gap-1">
                <HelpCircle className="h-3 w-3" /> {t("answersTo", lang)}
              </div>
              <div className="space-y-1">
                {loc.questions.map((q) => (
                  <div key={q.ru} className="text-sm flex items-baseline gap-2">
                    <span className="font-serif text-base text-zinc-100">
                      {q.ru}
                    </span>
                    <span className="text-zinc-500 text-xs italic">{q.lang}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </CardHeader>

        <CardContent>
          <Tabs value={tab} onValueChange={setTab}>
            {/* `h-auto`: en móvil son 3 filas de pestañas; con la altura fija (h-9) del componente
                base, la 3.ª fila («Ejemplos») quedaba fuera del recuadro, bajo la primera tarjeta. */}
            <TabsList className="glass border-white/[0.08] p-1 grid w-full grid-cols-3 sm:grid-cols-4 lg:grid-cols-7 gap-1 h-auto lg:h-9">
              <TabsTrigger value="usos" className="min-h-10 sm:min-h-0 text-xs md:text-sm data-[state=active]:bg-amber-500/[0.15] data-[state=active]:text-amber-300 text-zinc-400 hover:text-zinc-100 rounded-md transition-all">
                <BookOpen className="hidden h-3.5 w-3.5 mr-1 sm:block" /> {t("tabUsos", lang)}
              </TabsTrigger>
              <TabsTrigger value="terminaciones" className="min-h-10 sm:min-h-0 text-xs md:text-sm data-[state=active]:bg-amber-500/[0.15] data-[state=active]:text-amber-300 text-zinc-400 hover:text-zinc-100 rounded-md transition-all">
                <TableIcon className="hidden h-3.5 w-3.5 mr-1 sm:block" /> {t("tabEndings", lang)}
              </TabsTrigger>
              <TabsTrigger value="adjetivos" className="min-h-10 sm:min-h-0 text-xs md:text-sm data-[state=active]:bg-amber-500/[0.15] data-[state=active]:text-amber-300 text-zinc-400 hover:text-zinc-100 rounded-md transition-all">
                <Type className="hidden h-3.5 w-3.5 mr-1 sm:block" /> {t("tabAdjectives", lang)}
              </TabsTrigger>
              <TabsTrigger value="pronombres" className="min-h-10 sm:min-h-0 text-xs md:text-sm data-[state=active]:bg-amber-500/[0.15] data-[state=active]:text-amber-300 text-zinc-400 hover:text-zinc-100 rounded-md transition-all">
                <Users className="hidden h-3.5 w-3.5 mr-1 sm:block" /> {t("tabPronouns", lang)}
              </TabsTrigger>
              <TabsTrigger value="verbos" className="min-h-10 sm:min-h-0 text-xs md:text-sm data-[state=active]:bg-amber-500/[0.15] data-[state=active]:text-amber-300 text-zinc-400 hover:text-zinc-100 rounded-md transition-all">
                <ListTree className="hidden h-3.5 w-3.5 mr-1 sm:block" /> {t("tabVerbs", lang)}
              </TabsTrigger>
              <TabsTrigger value="reglas" className="min-h-10 sm:min-h-0 text-xs md:text-sm data-[state=active]:bg-amber-500/[0.15] data-[state=active]:text-amber-300 text-zinc-400 hover:text-zinc-100 rounded-md transition-all">
                <AlertCircle className="hidden h-3.5 w-3.5 mr-1 sm:block" /> {t("tabRules", lang)}
              </TabsTrigger>
              <TabsTrigger value="ejemplos" className="min-h-10 sm:min-h-0 text-xs md:text-sm data-[state=active]:bg-amber-500/[0.15] data-[state=active]:text-amber-300 text-zinc-400 hover:text-zinc-100 rounded-md transition-all">
                <Quote className="hidden h-3.5 w-3.5 mr-1 sm:block" /> {t("tabExamples", lang)}
              </TabsTrigger>
            </TabsList>

            {/* Usos */}
            <TabsContent value="usos" id={`${caso.id}-uses`} className="space-y-3 mt-4 scroll-mt-24">
              {loc.uses.map((u, i) => (
                <div
                  key={i}
                  className="rounded-xl glass border-white/[0.08] p-4 lift-on-hover"
                >
                  <div className="flex items-start gap-3">
                    <div className={cn("flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-sm font-bold border", colorNum(caso.id))}>
                      {i + 1}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-zinc-100 mb-1">
                        {u.title}
                      </h4>
                      <p className="text-sm text-zinc-400 leading-relaxed mb-3">
                        {u.explanation}
                      </p>
                      <div className="rounded-lg glass-strong border-l-2 border-amber-500/50 p-3">
                        <div className="font-serif text-lg text-zinc-50 flex items-start gap-2">
                          <PlayButton
                            text={u.example.ru}
                            size="sm"
                            variant="icon"
                            className="mt-1"
                            labelEs="Escuchar ejemplo"
                            labelEn="Listen to example"
                          />
                          <span className="flex-1">
                            <HighlightText text={u.example.ru} highlight={u.example.highlight} />
                          </span>
                        </div>
                        <div className="text-sm text-zinc-400 italic mt-1">
                          {u.example.lang}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </TabsContent>

            {/* Terminaciones */}
            <TabsContent value="terminaciones" className="mt-4 space-y-3">
              <div className="rounded-xl glass border-white/[0.08] overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow className="border-white/[0.08] hover:bg-transparent">
                      <TableHead className="font-medium text-zinc-400 bg-white/[0.02] w-[26%]">{t("typeCol", lang)}</TableHead>
                      <TableHead className="font-medium text-zinc-400 bg-white/[0.02]">{t("singularCol", lang)}</TableHead>
                      <TableHead className="font-medium text-zinc-400 bg-white/[0.02]">{t("pluralCol", lang)}</TableHead>
                      <TableHead className="font-medium text-zinc-400 bg-white/[0.02]">{t("exampleCol", lang)}</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {groupEndings(caso.endings).map(({ key, items }) => {
                      const meta = GENDER_META[key];
                      return (
                        <Fragment key={key}>
                          <TableRow className="border-white/[0.06] hover:bg-transparent">
                            <TableCell colSpan={4} className={cn("py-2", meta.band)}>
                              <span className="flex items-center gap-2 text-sm font-semibold text-zinc-200">
                                <span className={cn("h-2 w-2 rounded-full", meta.dot)} />
                                {lang === "es" ? meta.labelEs : meta.labelEn}
                              </span>
                            </TableCell>
                          </TableRow>
                          {items.map((e, i) => (
                            <TableRow key={i} className="border-white/[0.06] hover:bg-amber-500/[0.04]">
                              <TableCell className="text-xs text-zinc-400">{variantOf(e.gender)}</TableCell>
                              <TableCell className="font-mono text-sm text-amber-300">{e.singular}</TableCell>
                              <TableCell className="font-mono text-sm text-amber-300">{e.plural}</TableCell>
                              <TableCell className="text-sm">
                                <span className="font-serif text-zinc-100">
                                  <HighlightEnding word={e.exampleSingular} base={e.exampleWord} />
                                </span>
                                <span className="text-zinc-600 mx-1.5">·</span>
                                <span className="font-serif text-zinc-100">
                                  <HighlightEnding word={e.examplePlural} base={e.exampleWord} />
                                </span>
                              </TableCell>
                            </TableRow>
                          ))}
                        </Fragment>
                      );
                    })}
                  </TableBody>
                </Table>
              </div>
              <p className="text-xs text-zinc-500">
                {caso.id === "nominative"
                  ? lang === "es"
                    ? "El nominativo es la forma básica del diccionario: la columna «Singular» muestra la forma base y «Plural», la terminación del plural."
                    : "The nominative is the dictionary base form: the «Singular» column shows the base form and «Plural» the plural ending."
                  : t("noteEnding", lang)}
              </p>
              {caso.id === "nominative" && (
                <div className="rounded-xl glass border-white/[0.08] overflow-hidden">
                  <div className="px-4 py-2 border-b border-white/[0.08] bg-amber-500/[0.06] flex items-center gap-2">
                    <AlertCircle className="h-4 w-4 text-amber-400" />
                    <h4 className="font-medium text-zinc-100 text-sm">
                      {lang === "es" ? "Plurales irregulares" : "Irregular plurals"}
                    </h4>
                  </div>
                  <p className="px-4 py-2 text-xs text-zinc-400 leading-relaxed">
                    {lang === "es"
                      ? "Estos sustantivos no siguen las terminaciones de la tabla; se agrupan por tipo de irregularidad (lista completa que presentan los manuales)."
                      : "These nouns do not follow the endings in the table, grouped by type of irregularity (the full list given in textbooks)."}
                  </p>
                  <Table>
                    <TableHeader>
                      <TableRow className="border-white/[0.08] hover:bg-transparent">
                        <TableHead className="font-medium text-zinc-400 bg-white/[0.02] w-[42%]">{lang === "es" ? "Singular" : "Singular"}</TableHead>
                        <TableHead className="font-medium text-zinc-400 bg-white/[0.02]">{lang === "es" ? "Plural" : "Plural"}</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {IRREG_PLURALS.map((g, gi) => (
                        <Fragment key={gi}>
                          <TableRow className="border-white/[0.06] hover:bg-transparent">
                            <TableCell colSpan={2} className="py-2 bg-amber-500/[0.06]">
                              <span className="text-xs font-semibold text-amber-300">{lang === "es" ? g.labelEs : g.labelEn}</span>
                            </TableCell>
                          </TableRow>
                          {g.items.map(([sg, pl], i) => (
                            <TableRow key={i} className="border-white/[0.06] hover:bg-amber-500/[0.04]">
                              <TableCell className="font-serif text-sm text-zinc-100">{sg}</TableCell>
                              <TableCell className="font-serif text-sm text-amber-300">{pl}</TableCell>
                            </TableRow>
                          ))}
                        </Fragment>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              )}
              {caso.id === "genitive" && (
                <div className="rounded-xl glass border-white/[0.08] overflow-hidden">
                  <div className="px-4 py-2 border-b border-white/[0.08] bg-amber-500/[0.06] flex items-center gap-2">
                    <AlertCircle className="h-4 w-4 text-amber-400" />
                    <h4 className="font-medium text-zinc-100 text-sm">
                      {lang === "es" ? "Genitivos plurales irregulares" : "Irregular genitive plurals"}
                    </h4>
                  </div>
                  <p className="px-4 py-2 text-xs text-zinc-400 leading-relaxed">
                    {lang === "es"
                      ? "El genitivo plural de estos sustantivos no sigue las terminaciones de la tabla; se agrupan por tipo de irregularidad (lista completa que presentan los manuales)."
                      : "The genitive plural of these nouns does not follow the endings in the table, grouped by type of irregularity (the full list given in textbooks)."}
                  </p>
                  <Table>
                    <TableHeader>
                      <TableRow className="border-white/[0.08] hover:bg-transparent">
                        <TableHead className="font-medium text-zinc-400 bg-white/[0.02] w-[42%]">{lang === "es" ? "Singular (dicc.)" : "Singular (dict.)"}</TableHead>
                        <TableHead className="font-medium text-zinc-400 bg-white/[0.02]">{lang === "es" ? "Genitivo plural" : "Genitive plural"}</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {GEN_IRREG.map((g, gi) => (
                        <Fragment key={gi}>
                          <TableRow className="border-white/[0.06] hover:bg-transparent">
                            <TableCell colSpan={2} className="py-2 bg-amber-500/[0.06]">
                              <span className="text-xs font-semibold text-amber-300">{lang === "es" ? g.labelEs : g.labelEn}</span>
                            </TableCell>
                          </TableRow>
                          {g.items.map(([sg, pl], i) => (
                            <TableRow key={i} className="border-white/[0.06] hover:bg-amber-500/[0.04]">
                              <TableCell className="font-serif text-sm text-zinc-100">{sg}</TableCell>
                              <TableCell className="font-serif text-sm text-amber-300">{pl}</TableCell>
                            </TableRow>
                          ))}
                        </Fragment>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              )}
            </TabsContent>

            {/* Adjetivos */}
            <TabsContent value="adjetivos" id={`adj-endings-${caso.id}`} className="mt-4 space-y-3 scroll-mt-24">
              {loc.adjectiveEndings && loc.adjectiveEndings.length > 0 ? (
                <>
                  <div className="flex items-center justify-end">
                    <HardSoftNote lang={lang} />
                  </div>
                  <div className="rounded-xl glass border-white/[0.08] overflow-hidden">
                    <Table>
                      <TableHeader>
                        <TableRow className="border-white/[0.08] hover:bg-transparent">
                          <TableHead className="font-medium text-zinc-400 bg-white/[0.02] w-[20%]">{t("typeCol", lang)}</TableHead>
                          <TableHead className="font-medium text-zinc-400 bg-white/[0.02]">{lang === "es" ? "Duro" : "Hard"}</TableHead>
                          <TableHead className="font-medium text-zinc-400 bg-white/[0.02]">{lang === "es" ? "Blando" : "Soft"}</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {groupAdj(loc.adjectiveEndings).map(({ key, items }) => {
                          const meta = GENDER_META[key];
                          const duro = items.find((a) => !/blando|soft/i.test(a.type));
                          const blando = items.find((a) => /blando|soft/i.test(a.type));
                          return (
                            <TableRow key={key} className="border-white/[0.06] hover:bg-amber-500/[0.04]">
                              <TableCell className="text-sm text-zinc-200">
                                <span className="flex items-center gap-2">
                                  <span className={cn("h-2 w-2 rounded-full", meta.dot)} />
                                  {lang === "es" ? meta.labelEs : meta.labelEn}
                                </span>
                              </TableCell>
                              <TableCell>
                                {duro ? (
                                  <div className="space-y-0.5">
                                    <div className="font-mono text-xs text-amber-300">{duro.singular}</div>
                                    <div className="font-serif text-sm text-zinc-100">{duro.combined}</div>
                                  </div>
                                ) : (
                                  <span className="text-zinc-600">—</span>
                                )}
                              </TableCell>
                              <TableCell>
                                {blando ? (
                                  <div className="space-y-0.5">
                                    <div className="font-mono text-xs text-amber-300">{blando.singular}</div>
                                    <div className="font-serif text-sm text-zinc-100">{blando.combined}</div>
                                  </div>
                                ) : (
                                  <span className="text-zinc-600">—</span>
                                )}
                              </TableCell>
                            </TableRow>
                          );
                        })}
                      </TableBody>
                    </Table>
                  </div>
                  <p className="text-xs text-zinc-500">{t("noteAdjective", lang)}</p>
                  {caso.id === "nominative" && (
                    <div className="rounded-lg border border-amber-500/20 bg-amber-500/[0.05] p-3 space-y-1.5">
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-300">
                        <AlertCircle className="h-3.5 w-3.5" />
                        {lang === "es" ? "Excepción ortográfica: guturales y sibilantes" : "Spelling rule: gutturals & sibilants"}
                      </div>
                      <p className="text-xs text-zinc-300 leading-relaxed">
                        {lang === "es" ? (
                          <>Tras <span className="font-serif text-zinc-100">к г х ж ш щ ч</span> el adjetivo duro usa <span className="font-mono text-amber-300">-ий</span> (no <span className="font-mono text-zinc-400">-ый</span>) y el plural <span className="font-mono text-amber-300">-ие</span> (no <span className="font-mono text-zinc-400">-ые</span>): <span className="font-serif text-zinc-100">русский, большой, хороший</span>; pl. <span className="font-serif text-zinc-100">русские</span>. Con acento en la terminación, el masc. duro es <span className="font-mono text-amber-300">-ой</span>: <span className="font-serif text-zinc-100">большой, чужой</span>.</>
                        ) : (
                          <>After <span className="font-serif text-zinc-100">к г х ж ш щ ч</span> a hard adjective takes <span className="font-mono text-amber-300">-ий</span> (not <span className="font-mono text-zinc-400">-ый</span>) and the plural <span className="font-mono text-amber-300">-ие</span> (not <span className="font-mono text-zinc-400">-ые</span>): <span className="font-serif text-zinc-100">русский, большой, хороший</span>; pl. <span className="font-serif text-zinc-100">русские</span>. With stress on the ending, the masc. hard ending is <span className="font-mono text-amber-300">-ой</span>: <span className="font-serif text-zinc-100">большой, чужой</span>.</>
                        )}
                      </p>
                    </div>
                  )}
                </>
              ) : null}
            </TabsContent>

            {/* Pronombres */}
            <TabsContent value="pronombres" className="mt-4 space-y-4">
              {pronounTable && pronounTable.length > 0 ? (
                <div className="space-y-4">
                  {PRONOUN_TYPES.map((typeKey) => {
                    const items = pronounTable.filter((p) => p.type === typeKey);
                    if (!items.length) return null;
                    const hasForm = items.some((p) => p.form !== p.pronoun);
                    const byPerson = [1, 2, 3]
                      .map((n) => ({ n, items: items.filter((p) => personOf(p.type, p.pronoun) === n) }))
                      .filter((g) => g.items.length);
                    return (
                      <div key={typeKey} className="rounded-xl glass border-white/[0.08] overflow-hidden">
                        <div className="px-4 py-2 border-b border-white/[0.08] bg-white/[0.02] flex items-center gap-2">
                          <Users className="h-4 w-4 text-amber-400" />
                          <h4 className="font-medium text-zinc-100 text-sm">
                            {typeKey === "Personal"
                              ? lang === "es" ? "Pronombres personales" : "Personal pronouns"
                              : lang === "es" ? "Pronombres posesivos" : "Possessive pronouns"}
                          </h4>
                        </div>
                        <Table>
                          <TableHeader>
                            <TableRow className="border-white/[0.08] hover:bg-transparent">
                              <TableHead className="font-medium text-zinc-400 bg-white/[0.02] w-[20%]">{lang === "es" ? "Persona" : "Person"}</TableHead>
                              <TableHead className="font-medium text-zinc-400 bg-white/[0.02]">{t("pronounCol", lang)}</TableHead>
                              {hasForm && <TableHead className="font-medium text-zinc-400 bg-white/[0.02]">{t("formCol", lang)}</TableHead>}
                              <TableHead className="font-medium text-zinc-400 bg-white/[0.02]">{t("translationCol", lang)}</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {byPerson.map(({ n, items }) => (
                              <Fragment key={n}>
                                {items.map((p, i) => (
                                  <TableRow key={i} className="border-white/[0.06] hover:bg-amber-500/[0.04]">
                                    {i === 0 && (
                                      <TableCell rowSpan={items.length} className="align-top">
                                        <span className={cn("inline-block rounded border px-2 py-0.5 text-[11px] font-semibold", PERSON_META[n].bg, PERSON_META[n].color, PERSON_META[n].border)}>
                                          {lang === "es" ? PERSON_META[n].labelEs : PERSON_META[n].labelEn}
                                        </span>
                                      </TableCell>
                                    )}
                                    <TableCell className="font-serif text-base text-zinc-100">{p.pronoun}</TableCell>
                                    {hasForm && <TableCell className="font-serif text-base text-amber-300">{p.form}</TableCell>}
                                    <TableCell className="text-xs text-zinc-400 italic">{p.translation}</TableCell>
                                  </TableRow>
                                ))}
                              </Fragment>
                            ))}
                          </TableBody>
                        </Table>
                      </div>
                    );
                  })}
                </div>
              ) : null}

              {loc.demonstrative && (
                <div className="rounded-xl glass border-white/[0.08] overflow-hidden">
                  <div className="px-4 py-2 border-b border-white/[0.08] bg-white/[0.02] flex items-center gap-2">
                    <Users className="h-4 w-4 text-amber-400" />
                    <h4 className="font-medium text-zinc-100 text-sm">{t("demonstrativeTitle", lang)}</h4>
                  </div>
                  <Table>
                    <TableHeader>
                      <TableRow className="border-white/[0.08] hover:bg-transparent">
                        <TableHead className="font-medium text-zinc-400 bg-white/[0.02]">{t("masculineLabel", lang)}</TableHead>
                        <TableHead className="font-medium text-zinc-400 bg-white/[0.02]">{t("feminineLabel", lang)}</TableHead>
                        <TableHead className="font-medium text-zinc-400 bg-white/[0.02]">{t("neuterLabel", lang)}</TableHead>
                        <TableHead className="font-medium text-zinc-400 bg-white/[0.02]">{t("pluralLabel", lang)}</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      <TableRow className="border-white/[0.06] hover:bg-amber-500/[0.04]">
                        <TableCell className="font-serif text-base text-amber-300">{loc.demonstrative.masculine}</TableCell>
                        <TableCell className="font-serif text-base text-amber-300">{loc.demonstrative.feminine}</TableCell>
                        <TableCell className="font-serif text-base text-amber-300">{loc.demonstrative.neuter}</TableCell>
                        <TableCell className="font-serif text-base text-amber-300">{loc.demonstrative.plural}</TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </div>
              )}
              {caso.id === "nominative" && (
                <div className="rounded-lg border border-white/[0.08] bg-white/[0.02] p-3 space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-zinc-200">
                    <Users className="h-3.5 w-3.5 text-amber-400" />
                    {lang === "es" ? "Otros pronombres frecuentes" : "Other common pronouns"}
                  </div>
                  <div className="grid sm:grid-cols-3 gap-2 text-xs">
                    <div className="space-y-0.5">
                      <div className="text-[10px] uppercase tracking-wide text-zinc-500">{lang === "es" ? "Demostrativo (aquel)" : "Demonstrative (that)"}</div>
                      <div className="font-serif text-sm text-amber-300">тот / та / то / те</div>
                    </div>
                    <div className="space-y-0.5">
                      <div className="text-[10px] uppercase tracking-wide text-zinc-500">{lang === "es" ? "Interrogativo (¿de quién?)" : "Interrogative (whose?)"}</div>
                      <div className="font-serif text-sm text-amber-300">чей / чья / чьё / чьи</div>
                    </div>
                    <div className="space-y-0.5">
                      <div className="text-[10px] uppercase tracking-wide text-zinc-500">{lang === "es" ? "Determinativo (todo)" : "Determinative (all/every)"}</div>
                      <div className="font-serif text-sm text-amber-300">весь / вся / всё / все</div>
                    </div>
                  </div>
                </div>
              )}
            </TabsContent>

            {/* Verbos y preposiciones */}
            <TabsContent value="verbos" className="mt-4 space-y-4">
              <div>
                <h4 className="font-medium text-zinc-100 mb-2 flex items-center gap-2">
                  <ListTree className="h-4 w-4 text-amber-400" />
                  {t("triggerVerbsTitle", lang)}
                </h4>
                <div className="grid sm:grid-cols-2 gap-2">
                  {caso.triggerVerbs.map((v) => (
                    <div
                      key={v.infinitive}
                      className="flex items-center justify-between rounded-lg glass border-white/[0.08] px-3 py-2 lift-on-hover"
                    >
                      <span className="font-serif text-base text-zinc-100">
                        {v.infinitive}
                      </span>
                      <span className="text-xs text-zinc-500 italic">
                        {v.translation}
                      </span>
                    </div>
                  ))}
                  </div>
                </div>
                {caso.id === "nominative" && (
                  <p className="text-xs text-zinc-500 leading-relaxed">
                    {lang === "es"
                      ? "El nominativo no se «dispara» por preposiciones: es el caso por defecto del sujeto. Cualquier verbo conjugado lleva su sujeto en nominativo, y «быть»/«звать» unen dos nominativos (Москва — столица; меня зовут Анна)."
                      : "The nominative is not \"triggered\" by prepositions: it is the default case of the subject. Any conjugated verb takes its subject in the nominative, and «быть»/«звать» link two nominatives (Москва — столица; меня зовут Анна)."}
                  </p>
                )}
                {caso.triggerPrepositions && caso.triggerPrepositions.length > 0 && (
                <div>
                  <h4 className="font-medium text-zinc-100 mb-2 flex items-center gap-2">
                    <ListTree className="h-4 w-4 text-amber-400" />
                    {t("triggerPrepsTitle", lang)}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {caso.triggerPrepositions.map((p) => (
                      <Badge
                        key={p}
                        variant="secondary"
                        className="bg-amber-500/10 text-amber-300 border border-amber-500/20 hover:bg-amber-500/15"
                      >
                        {p}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </TabsContent>

            {/* Reglas especiales */}
            <TabsContent value="reglas" className="mt-4 space-y-3">
              {loc.specialRules && loc.specialRules.length > 0 ? (
                loc.specialRules.map((r, i) => (
                  <div
                    key={i}
                    className="rounded-xl glass border-white/[0.08] p-4 lift-on-hover"
                  >
                    <div className="flex items-start gap-3">
                      <div className={cn("flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-sm font-bold border", colorNum(caso.id))}>
                        {i + 1}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <h4 className="font-medium text-zinc-100">
                            {r.title}
                          </h4>
                          <span
                            className={
                              r.question
                                ? "rounded-full border border-amber-500/25 bg-amber-500/10 px-2 py-0.5 font-serif text-xs text-amber-300"
                                : "rounded-full border border-white/10 bg-white/[0.03] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-zinc-500"
                            }
                          >
                            {r.question ?? (lang === "es" ? "Forma" : "Form")}
                          </span>
                        </div>
                        {r.qa && (
                          <div className="mb-3 flex flex-wrap items-center gap-2 rounded-md border border-white/[0.06] bg-white/[0.02] px-2.5 py-1.5">
                            <span className="font-serif text-sm italic text-zinc-300">{r.qa.q}</span>
                            <span className="text-amber-400/70">→</span>
                            <span className="font-serif text-sm text-amber-300">{r.qa.a}</span>
                          </div>
                        )}
                        <p className="text-sm text-zinc-400 leading-relaxed mb-3">
                          {r.explanation}
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {r.examples.map((ex, j) => (
                            <Badge
                              key={j}
                              variant="secondary"
                              className="bg-amber-500/10 text-amber-300 border border-amber-500/20 font-serif text-sm"
                            >
                              {ex}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              ) : null}
            </TabsContent>

            {/* Ejemplos */}
            <TabsContent value="ejemplos" className="mt-4 space-y-2">
              {loc.exampleSentences.map((s, i) => (
                <div
                  key={i}
                  className="rounded-lg glass border-white/[0.08] p-3 lift-on-hover flex items-start gap-2"
                >
                  <PlayButton
                    text={s.ru}
                    size="sm"
                    variant="icon"
                    className="mt-1"
                    labelEs="Escuchar ejemplo"
                    labelEn="Listen to example"
                  />
                  <div className="flex-1 min-w-0">
                    {s.tag && (
                      <span className="mb-1 inline-block rounded border border-amber-500/20 bg-amber-500/10 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-amber-300">
                        {lang === "es" ? s.tag.es : s.tag.en}
                      </span>
                    )}
                    <div className="font-serif text-lg text-zinc-100">
                      <HighlightText text={s.ru} highlight={s.highlight} />
                    </div>
                    <div className="text-sm text-zinc-400 italic mt-1">
                      {s.lang}
                    </div>
                  </div>
                </div>
              ))}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Navegación */}
      <div className="flex items-center justify-between gap-2">
        <Button
          variant="outline"
          disabled={!prev}
          onClick={() => prev && onSelectCase(prev.id)}
          className="bg-white/[0.04] border-white/10 text-zinc-200 hover:bg-white/[0.08] hover:text-amber-300 hover:border-amber-500/30 disabled:opacity-30"
        >
          <ChevronLeft className="h-4 w-4 mr-1" /> {prev ? pickCase(prev, lang).name : t("prevBtn", lang)}
        </Button>
        <Button
          variant="outline"
          disabled={!next}
          onClick={() => next && onSelectCase(next.id)}
          className="bg-white/[0.04] border-white/10 text-zinc-200 hover:bg-white/[0.08] hover:text-amber-300 hover:border-amber-500/30 disabled:opacity-30"
        >
          {next ? pickCase(next, lang).name : t("nextBtn", lang)} <ChevronRight className="h-4 w-4 ml-1" />
        </Button>
      </div>
    </div>
  );
}

function colorBar(id: CaseId): string {
  const m: Record<CaseId, string> = {
    nominative: "bg-gradient-to-r from-amber-400 to-amber-500",
    genitive: "bg-gradient-to-r from-rose-400 to-rose-500",
    dative: "bg-gradient-to-r from-emerald-400 to-emerald-500",
    accusative: "bg-gradient-to-r from-violet-400 to-violet-500",
    instrumental: "bg-gradient-to-r from-sky-400 to-sky-500",
    prepositional: "bg-gradient-to-r from-teal-400 to-teal-500",
  };
  return m[id];
}
function colorBadge(id: CaseId): string {
  const m: Record<CaseId, string> = {
    nominative: "border-amber-500/30 bg-amber-500/10 text-amber-300",
    genitive: "border-rose-500/30 bg-rose-500/10 text-rose-300",
    dative: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
    accusative: "border-violet-500/30 bg-violet-500/10 text-violet-300",
    instrumental: "border-sky-500/30 bg-sky-500/10 text-sky-300",
    prepositional: "border-teal-500/30 bg-teal-500/10 text-teal-300",
  };
  return m[id];
}
function colorNum(id: CaseId): string {
  const m: Record<CaseId, string> = {
    nominative: "bg-amber-500/15 text-amber-300 border-amber-500/30",
    genitive: "bg-rose-500/15 text-rose-300 border-rose-500/30",
    dative: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
    accusative: "bg-violet-500/15 text-violet-300 border-violet-500/30",
    instrumental: "bg-sky-500/15 text-sky-300 border-sky-500/30",
    prepositional: "bg-teal-500/15 text-teal-300 border-teal-500/30",
  };
  return m[id];
}

/* ── Agrupación por género / persona para las tablas ──────────────────── */
// Plurales irregulares del nominativo (lista completa que presentan los manuales)
const IRREG_PLURALS: { labelEs: string; labelEn: string; items: [string, string][] }[] = [
  { labelEs: "Sufijo -ья (mutación)", labelEn: "Suffix -ья (mutation)", items: [["друг", "друзья"], ["сын", "сыновья"], ["брат", "братья"], ["стул", "стулья"], ["дерево", "деревья"], ["перо", "перья"], ["крыло", "крылья"], ["лист", "листья"]] },
  { labelEs: "Supletivos (otra raíz)", labelEn: "Suppletive (other stem)", items: [["ребёнок", "дети"], ["человек", "люди"]] },
  { labelEs: "Con -ери (fem. en -ерь)", labelEn: "With -ери (fem. -ерь)", items: [["мать", "матери"], ["дочь", "дочери"]] },
  { labelEs: "Pérdida de vocal (-ец)", labelEn: "Vowel loss (-ец)", items: [["китаец", "китайцы"], ["немец", "немцы"], ["американец", "американцы"], ["украинец", "украинцы"]] },
  { labelEs: "Pérdida de -ин/-анин", labelEn: "Loss of -ин/-анин", items: [["господин", "господа"], ["хозяин", "хозяева"], ["гражданин", "граждане"], ["славянин", "славяне"]] },
];

// Genitivos plurales irregulares (lista completa que presentan los manuales)
const GEN_IRREG: { labelEs: string; labelEn: string; items: [string, string][] }[] = [
  { labelEs: "Supletivos (otra raíz)", labelEn: "Suppletive (other stem)", items: [["ребёнок", "детей"], ["человек", "людей"]] },
  { labelEs: "De plurales en -ья (-ей/-ев)", labelEn: "From -ья plurals (-ей/-ев)", items: [["друг", "друзей"], ["брат", "братьев"], ["сын", "сыновей"], ["стул", "стульев"], ["дерево", "деревьев"], ["перо", "перьев"]] },
  { labelEs: "Vocal fugaz (-ок/-ец/-ло)", labelEn: "Fleeting vowel (-ок/-ец/-ло)", items: [["отец", "отцов"], ["кусок", "кусков"], ["конец", "концов"], ["американец", "американцев"], ["письмо", "писем"]] },
  { labelEs: "мать / дочь", labelEn: "мать / дочь", items: [["мать", "матерей"], ["дочь", "дочерей"]] },
  { labelEs: "Otros frecuentes", labelEn: "Other common", items: [["деньги", "денег"], ["раз", "раз"], ["глаз", "глаз"]] },
];

const GENDER_META: Record<string, { labelEs: string; labelEn: string; dot: string; ring: string; band: string }> = {
  masc: { labelEs: "Masculino", labelEn: "Masculine", dot: "bg-sky-400", ring: "border-sky-500/30", band: "bg-sky-500/[0.08]" },
  fem: { labelEs: "Femenino", labelEn: "Feminine", dot: "bg-rose-400", ring: "border-rose-500/30", band: "bg-rose-500/[0.08]" },
  neut: { labelEs: "Neutro", labelEn: "Neuter", dot: "bg-emerald-400", ring: "border-emerald-500/30", band: "bg-emerald-500/[0.08]" },
  plural: { labelEs: "Plural", labelEn: "Plural", dot: "bg-amber-400", ring: "border-amber-500/30", band: "bg-amber-500/[0.08]" },
};

const PERSON_META: Record<number, { labelEs: string; labelEn: string; color: string; bg: string; border: string }> = {
  1: { labelEs: "1ª persona", labelEn: "1st person", color: "text-emerald-300", bg: "bg-emerald-500/10", border: "border-emerald-500/25" },
  2: { labelEs: "2ª persona", labelEn: "2nd person", color: "text-sky-300", bg: "bg-sky-500/10", border: "border-sky-500/25" },
  3: { labelEs: "3ª persona", labelEn: "3rd person", color: "text-amber-300", bg: "bg-amber-500/10", border: "border-amber-500/25" },
};

const PRONOUN_TYPES = ["Personal", "Posesivo"] as const;

function nounGender(g: string): "masc" | "fem" | "neut" {
  if (/masculino|masc/i.test(g)) return "masc";
  if (/femenino|fem/i.test(g)) return "fem";
  return "neut";
}

function variantOf(g: string): string {
  const m = g.match(/\(([^)]+)\)/);
  return m ? m[1] : g.replace(/^(Masculino|Femenino|Neutro|Plural)\s*/i, "").trim();
}

function groupEndings<T extends { gender: string }>(endings: T[]) {
  const order = ["masc", "fem", "neut"] as const;
  const groups: Record<string, T[]> = { masc: [], fem: [], neut: [] };
  endings.forEach((e) => groups[nounGender(e.gender)].push(e));
  return order.map((k) => ({ key: k, items: groups[k] }));
}

function adjGender(t: string): string {
  if (/plural/i.test(t)) return "plural";
  if (/masc/i.test(t)) return "masc";
  if (/fem/i.test(t)) return "fem";
  if (/neut/i.test(t)) return "neut";
  return "masc";
}

function groupAdj<T extends { type: string }>(arr: T[]) {
  const order = ["masc", "fem", "neut", "plural"];
  const groups: Record<string, T[]> = {};
  arr.forEach((a) => {
    const k = adjGender(a.type);
    (groups[k] ||= []).push(a);
  });
  return order.map((k) => ({ key: k, items: groups[k] || [] }));
}

function personOf(type: string, pron: string): number {
  const p = pron.split(/[\s/]+/)[0];
  if (type === "Personal") {
    if (p === "я" || p === "мы") return 1;
    if (p === "ты" || p === "вы") return 2;
    return 3;
  }
  if (p === "мой" || p === "наш") return 1;
  if (p === "твой" || p === "ваш") return 2;
  return 3;
}

/* ── Chuleta duro/blando (botón en la pestaña Adjetivos) ──────────────── */
const PAIRED_CONSONANTS: [string, string][] = [
  ["б", "бь"], ["в", "вь"], ["г", "гь"], ["д", "дь"], ["з", "зь"], ["к", "кь"],
  ["л", "ль"], ["м", "мь"], ["н", "нь"], ["п", "пь"], ["р", "рь"], ["с", "сь"],
  ["т", "ть"], ["ф", "фь"], ["х", "хь"],
];

function ConsonantChip({ ch, soft }: { ch: string; soft?: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex items-center justify-center rounded-md border px-2 py-0.5 font-serif text-sm min-w-[1.9rem]",
        soft
          ? "border-sky-500/30 bg-sky-500/10 text-sky-300"
          : "border-amber-500/30 bg-amber-500/10 text-amber-200"
      )}
    >
      {ch}
    </span>
  );
}

function HardSoftNote({ lang }: { lang: Lang }) {
  const es = lang === "es";
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          className="h-7 gap-1.5 text-xs bg-white/[0.04] border-white/10 text-zinc-300 hover:text-amber-300 hover:border-amber-500/30"
        >
          <HelpCircle className="h-3.5 w-3.5" />
          {es ? "¿Duro o blando?" : "Hard or soft?"}
        </Button>
      </PopoverTrigger>
      <PopoverContent
        align="end"
        sideOffset={6}
        className="w-[360px] max-w-[92vw] rounded-xl border-white/[0.08] p-4 pb-5 text-zinc-200 shadow-2xl"
      >
        <div className="mb-3 flex items-center gap-2">
          <HelpCircle className="h-4 w-4 text-amber-400" />
          <h5 className="font-medium text-sm text-zinc-100">
            {es ? "Consonantes duras y blandas" : "Hard and soft consonants"}
          </h5>
        </div>

        <div className="mb-2.5">
          <div className="text-[11px] text-zinc-400 mb-1.5">{es ? "Siempre duras" : "Always hard"}</div>
          <div className="flex flex-wrap gap-1.5">
            {["ж", "ш", "ц"].map((c) => <ConsonantChip key={c} ch={c} />)}
          </div>
        </div>

        <div className="mb-2.5">
          <div className="text-[11px] text-zinc-400 mb-1.5">{es ? "Siempre blandas" : "Always soft"}</div>
          <div className="flex flex-wrap gap-1.5">
            {["ч", "щ", "й"].map((c) => <ConsonantChip key={c} ch={c} soft />)}
          </div>
        </div>

        <div className="mb-2.5">
          <div className="text-[11px] text-zinc-400 mb-1.5">
            {es ? "Pareadas: dura · blanda (según la vocal siguiente)" : "Paired: hard · soft (by the following vowel)"}
          </div>
          <div className="flex flex-wrap gap-1.5 font-serif text-sm">
            {PAIRED_CONSONANTS.map(([h, s]) => (
              <span key={h} className="inline-flex items-center rounded border border-white/[0.08] bg-white/[0.03] px-1.5 py-0.5">
                <span className="text-amber-200">{h}</span>
                <span className="text-zinc-600 mx-1">·</span>
                <span className="text-sky-300">{s}</span>
              </span>
            ))}
          </div>
        </div>

        <div className="mb-2.5 grid grid-cols-2 gap-2">
          <div className="rounded-lg border border-amber-500/20 bg-amber-500/[0.06] p-2">
            <div className="text-[10px] text-amber-300 mb-1 font-medium uppercase tracking-wide">
              {es ? "Vocales duras" : "Hard vowels"}
            </div>
            <div className="font-serif text-base text-zinc-50 tracking-[0.15em]">а о у ы э</div>
          </div>
          <div className="rounded-lg border border-sky-500/20 bg-sky-500/[0.06] p-2">
            <div className="text-[10px] text-sky-300 mb-1 font-medium uppercase tracking-wide">
              {es ? "Vocales blandas" : "Soft vowels"}
            </div>
            <div className="font-serif text-base text-zinc-50 tracking-[0.15em]">я ё ю и е</div>
          </div>
        </div>

        <div className="text-[11px] text-zinc-400 space-y-1">
          <div>
            <span className="font-serif text-base text-zinc-100">ь</span>
            <span className="mx-1 text-zinc-500">—</span>
            {es ? "signo blando: ablanda la consonante anterior" : "soft sign: softens the preceding consonant"}
          </div>
          <div>
            <span className="font-serif text-base text-zinc-100">ъ</span>
            <span className="mx-1 text-zinc-500">—</span>
            {es ? "signo duro: separa y mantiene dura" : "hard sign: separates and keeps hard"}
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}
