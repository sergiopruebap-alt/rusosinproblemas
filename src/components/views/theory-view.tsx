"use client";

import { useState } from "react";
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  Table as TableIcon,
  ListTree,
  Quote,
  ArrowRight,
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
import { CASES, CaseId } from "@/lib/russian-data";
import { HighlightText, HighlightEnding } from "@/components/shared/highlight";
import { PlayButton } from "@/components/shared/play-button";
import { useLang, t } from "@/lib/i18n";
import { pickCase } from "@/lib/i18n-data";
import { cn } from "@/lib/utils";

interface Props {
  caseId: string;
  onSelectCase: (id: string) => void;
}

export function TheoryView({ caseId, onSelectCase }: Props) {
  const { lang } = useLang();
  const idx = Math.max(
    0,
    CASES.findIndex((c) => c.id === caseId)
  );
  const caso = CASES[idx];
  const [tab, setTab] = useState("usos");

  // Get localized version of the case
  const loc = pickCase(caso, lang);

  const prev = idx > 0 ? CASES[idx - 1] : null;
  const next = idx < CASES.length - 1 ? CASES[idx + 1] : null;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Selector de caso */}
      <div className="flex flex-wrap gap-2">
        {CASES.map((c, i) => (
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
            <span className="font-serif text-base">{i + 1}</span>
            <span>{pickCase(c, lang).name.replace(lang === "es" ? "Caso " : " Case", "")}</span>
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
                {t("caseOf", lang)} {idx + 1} {t("of6", lang)}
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
            <TabsList className="glass border-white/[0.08] p-1 grid w-full grid-cols-3 sm:grid-cols-4 lg:grid-cols-7">
              <TabsTrigger value="usos" className="text-xs md:text-sm data-[state=active]:bg-amber-500/[0.15] data-[state=active]:text-amber-300 text-zinc-400 hover:text-zinc-100 rounded-md transition-all">
                <BookOpen className="h-3.5 w-3.5 mr-1" /> {t("tabUsos", lang)}
              </TabsTrigger>
              <TabsTrigger value="terminaciones" className="text-xs md:text-sm data-[state=active]:bg-amber-500/[0.15] data-[state=active]:text-amber-300 text-zinc-400 hover:text-zinc-100 rounded-md transition-all">
                <TableIcon className="h-3.5 w-3.5 mr-1" /> {t("tabEndings", lang)}
              </TabsTrigger>
              <TabsTrigger value="adjetivos" className="text-xs md:text-sm data-[state=active]:bg-amber-500/[0.15] data-[state=active]:text-amber-300 text-zinc-400 hover:text-zinc-100 rounded-md transition-all">
                <Type className="h-3.5 w-3.5 mr-1" /> {t("tabAdjectives", lang)}
              </TabsTrigger>
              <TabsTrigger value="pronombres" className="text-xs md:text-sm data-[state=active]:bg-amber-500/[0.15] data-[state=active]:text-amber-300 text-zinc-400 hover:text-zinc-100 rounded-md transition-all">
                <Users className="h-3.5 w-3.5 mr-1" /> {t("tabPronouns", lang)}
              </TabsTrigger>
              <TabsTrigger value="verbos" className="text-xs md:text-sm data-[state=active]:bg-amber-500/[0.15] data-[state=active]:text-amber-300 text-zinc-400 hover:text-zinc-100 rounded-md transition-all">
                <ListTree className="h-3.5 w-3.5 mr-1" /> {t("tabVerbs", lang)}
              </TabsTrigger>
              <TabsTrigger value="reglas" className="text-xs md:text-sm data-[state=active]:bg-amber-500/[0.15] data-[state=active]:text-amber-300 text-zinc-400 hover:text-zinc-100 rounded-md transition-all">
                <AlertCircle className="h-3.5 w-3.5 mr-1" /> {t("tabRules", lang)}
              </TabsTrigger>
              <TabsTrigger value="ejemplos" className="text-xs md:text-sm data-[state=active]:bg-amber-500/[0.15] data-[state=active]:text-amber-300 text-zinc-400 hover:text-zinc-100 rounded-md transition-all">
                <Quote className="h-3.5 w-3.5 mr-1" /> {t("tabExamples", lang)}
              </TabsTrigger>
            </TabsList>

            {/* Usos */}
            <TabsContent value="usos" className="space-y-3 mt-4">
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
            <TabsContent value="terminaciones" className="mt-4">
              <div className="rounded-xl glass border-white/[0.08] overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow className="border-white/[0.08] hover:bg-transparent">
                      <TableHead className="font-medium text-zinc-400 bg-white/[0.02]">{t("typeCol", lang)}</TableHead>
                      <TableHead className="font-medium text-zinc-400 bg-white/[0.02]">{t("singularCol", lang)}</TableHead>
                      <TableHead className="font-medium text-zinc-400 bg-white/[0.02]">{t("pluralCol", lang)}</TableHead>
                      <TableHead className="font-medium text-zinc-400 bg-white/[0.02]">{t("exampleCol", lang)}</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {caso.endings.map((e, i) => (
                      <TableRow key={i} className="border-white/[0.06] hover:bg-amber-500/[0.04]">
                        <TableCell className="text-xs text-zinc-400">
                          {e.gender}
                        </TableCell>
                        <TableCell className="font-mono text-amber-300">
                          {e.singular}
                        </TableCell>
                        <TableCell className="font-mono text-amber-300">
                          {e.plural}
                        </TableCell>
                        <TableCell>
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-sm">
                            <span className="text-zinc-500">{e.exampleWord}</span>
                            <ArrowRight className="h-3 w-3 text-zinc-600" />
                            <span className="font-serif text-zinc-100">
                              <HighlightEnding
                                word={e.exampleSingular}
                                base={e.exampleWord}
                              />
                            </span>
                            <span className="text-zinc-700">·</span>
                            <span className="font-serif text-zinc-100">
                              <HighlightEnding
                                word={e.examplePlural}
                                base={e.exampleWord}
                              />
                            </span>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
              <p className="text-xs text-zinc-500 mt-3">
                {t("noteEnding", lang)}
              </p>
            </TabsContent>

            {/* Adjetivos */}
            <TabsContent value="adjetivos" className="mt-4 space-y-3">
              {loc.adjectiveEndings && loc.adjectiveEndings.length > 0 ? (
                <>
                  <div className="rounded-xl glass border-white/[0.08] overflow-hidden">
                    <Table>
                      <TableHeader>
                        <TableRow className="border-white/[0.08] hover:bg-transparent">
                          <TableHead className="font-medium text-zinc-400 bg-white/[0.02]">{t("typeCol", lang)}</TableHead>
                          <TableHead className="font-medium text-zinc-400 bg-white/[0.02]">{t("endingCol", lang)}</TableHead>
                          <TableHead className="font-medium text-zinc-400 bg-white/[0.02]">{t("combinedCol", lang)}</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {loc.adjectiveEndings.map((a, i) => (
                          <TableRow key={i} className="border-white/[0.06] hover:bg-amber-500/[0.04]">
                            <TableCell className="text-xs text-zinc-400 whitespace-nowrap">
                              {a.type}
                            </TableCell>
                            <TableCell className="font-mono text-amber-300 whitespace-nowrap">
                              {a.singular}
                            </TableCell>
                            <TableCell>
                              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-sm">
                                <span className="font-serif text-zinc-100">{a.exampleAdj}</span>
                                <span className="text-zinc-600">+</span>
                                <span className="font-serif text-zinc-100">{a.exampleNoun}</span>
                                <ArrowRight className="h-3 w-3 text-zinc-600" />
                                <span className="font-serif text-amber-200">{a.combined}</span>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                  <p className="text-xs text-zinc-500">
                    {t("noteAdjective", lang)}
                  </p>
                </>
              ) : null}
            </TabsContent>

            {/* Pronombres */}
            <TabsContent value="pronombres" className="mt-4 space-y-4">
              {loc.pronounTable && loc.pronounTable.length > 0 ? (
                <div className="rounded-xl glass border-white/[0.08] overflow-hidden">
                  <div className="max-h-96 overflow-y-auto custom-scroll">
                    <Table>
                      <TableHeader className="sticky top-0 z-10">
                        <TableRow className="border-white/[0.08] hover:bg-transparent">
                          <TableHead className="font-medium text-zinc-400 bg-zinc-950/95 backdrop-blur-sm">{t("typeCol", lang)}</TableHead>
                          <TableHead className="font-medium text-zinc-400 bg-zinc-950/95 backdrop-blur-sm">{t("pronounCol", lang)}</TableHead>
                          <TableHead className="font-medium text-zinc-400 bg-zinc-950/95 backdrop-blur-sm">{t("formCol", lang)}</TableHead>
                          <TableHead className="font-medium text-zinc-400 bg-zinc-950/95 backdrop-blur-sm">{t("translationCol", lang)}</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {loc.pronounTable.map((p, i) => (
                          <TableRow key={i} className="border-white/[0.06] hover:bg-amber-500/[0.04]">
                            <TableCell className="text-xs text-zinc-400 whitespace-nowrap">{p.type}</TableCell>
                            <TableCell className="font-serif text-base text-zinc-100 whitespace-nowrap">{p.pronoun}</TableCell>
                            <TableCell className="font-serif text-base text-amber-300 whitespace-nowrap">{p.form}</TableCell>
                            <TableCell className="text-xs text-zinc-400 italic">{p.translation}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </div>
              ) : null}

              {loc.demonstrative && (
                <div>
                  <h4 className="font-medium text-zinc-100 mb-2 flex items-center gap-2">
                    <Users className="h-4 w-4 text-amber-400" />
                    {t("demonstrativeTitle", lang)}
                  </h4>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {[
                      { label: t("masculineLabel", lang), form: loc.demonstrative.masculine },
                      { label: t("feminineLabel", lang), form: loc.demonstrative.feminine },
                      { label: t("neuterLabel", lang), form: loc.demonstrative.neuter },
                      { label: t("pluralLabel", lang), form: loc.demonstrative.plural },
                    ].map((d) => (
                      <div key={d.label} className="rounded-lg glass border-white/[0.08] p-3 text-center lift-on-hover">
                        <div className="text-[10px] tracking-label text-zinc-500 mb-1">{d.label}</div>
                        <div className="font-serif text-lg text-amber-300">{d.form}</div>
                      </div>
                    ))}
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
                        <h4 className="font-medium text-zinc-100 mb-1">
                          {r.title}
                        </h4>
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
