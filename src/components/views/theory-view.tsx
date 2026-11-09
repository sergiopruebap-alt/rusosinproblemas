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
    <div className="space-y-6">
      {/* Selector de caso */}
      <div className="flex flex-wrap gap-2">
        {CASES.map((c, i) => (
          <button
            key={c.id}
            onClick={() => onSelectCase(c.id)}
            className={cn(
              "flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-colors",
              c.id === caso.id
                ? "bg-red-700 text-white border-red-700"
                : "bg-white text-stone-700 border-stone-200 hover:border-red-300"
            )}
          >
            <span className="font-serif text-base">{i + 1}</span>
            <span>{pickCase(c, lang).name.replace(lang === "es" ? "Caso " : " Case", "")}</span>
          </button>
        ))}
      </div>

      {/* Header del caso */}
      <Card className="overflow-hidden border-red-200">
        <div className={cn("h-1.5", colorBar(caso.id))} />
        <CardHeader>
          <div className="flex items-start justify-between gap-4 flex-wrap">
            <div>
              <Badge variant="outline" className={cn("mb-2", colorBadge(caso.id))}>
                {t("caseOf", lang)} {idx + 1} {t("of6", lang)}
              </Badge>
              <CardTitle className="font-serif text-2xl md:text-3xl">
                {caso.nameRu}
              </CardTitle>
              <CardDescription className="text-base mt-1">
                <span className="font-medium text-stone-700">{loc.name}</span>{" "}
                · {loc.short}
              </CardDescription>
            </div>
            <div className="rounded-lg bg-stone-50 border border-stone-200 p-3 min-w-[180px]">
              <div className="text-xs text-stone-500 mb-1 flex items-center gap-1">
                <HelpCircle className="h-3 w-3" /> {t("answersTo", lang)}
              </div>
              <div className="space-y-1">
                {loc.questions.map((q) => (
                  <div key={q.ru} className="text-sm">
                    <span className="font-serif text-base text-stone-900">
                      {q.ru}
                    </span>
                    <span className="text-stone-500 ml-2">{q.lang}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </CardHeader>

        <CardContent>
          <Tabs value={tab} onValueChange={setTab}>
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-4">
              <TabsTrigger value="usos" className="text-xs md:text-sm">
                <BookOpen className="h-3.5 w-3.5 mr-1" /> {t("tabUsos", lang)}
              </TabsTrigger>
              <TabsTrigger value="terminaciones" className="text-xs md:text-sm">
                <TableIcon className="h-3.5 w-3.5 mr-1" /> {t("tabEndings", lang)}
              </TabsTrigger>
              <TabsTrigger value="verbos" className="text-xs md:text-sm">
                <ListTree className="h-3.5 w-3.5 mr-1" /> {t("tabVerbs", lang)}
              </TabsTrigger>
              <TabsTrigger value="ejemplos" className="text-xs md:text-sm">
                <Quote className="h-3.5 w-3.5 mr-1" /> {t("tabExamples", lang)}
              </TabsTrigger>
            </TabsList>

            {/* Usos */}
            <TabsContent value="usos" className="space-y-4 mt-4">
              {loc.uses.map((u, i) => (
                <div
                  key={i}
                  className="rounded-lg border border-stone-200 p-4 bg-white"
                >
                  <div className="flex items-start gap-3">
                    <div className={cn("flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-sm font-bold", colorNum(caso.id))}>
                      {i + 1}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-stone-900 mb-1">
                        {u.title}
                      </h4>
                      <p className="text-sm text-stone-600 leading-relaxed mb-3">
                        {u.explanation}
                      </p>
                      <div className="rounded-md bg-stone-50 p-3 border-l-4 border-red-300">
                        <div className="font-serif text-lg">
                          <HighlightText text={u.example.ru} highlight={u.example.highlight} />
                        </div>
                        <div className="text-sm text-stone-600 italic mt-1">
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
              <div className="rounded-lg border border-stone-200 overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-stone-50">
                      <TableHead className="font-medium">{t("typeCol", lang)}</TableHead>
                      <TableHead className="font-medium">{t("singularCol", lang)}</TableHead>
                      <TableHead className="font-medium">{t("pluralCol", lang)}</TableHead>
                      <TableHead className="font-medium">{t("exampleCol", lang)}</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {caso.endings.map((e, i) => (
                      <TableRow key={i}>
                        <TableCell className="text-xs text-stone-700">
                          {e.gender}
                        </TableCell>
                        <TableCell className="font-mono text-stone-900">
                          {e.singular}
                        </TableCell>
                        <TableCell className="font-mono text-stone-900">
                          {e.plural}
                        </TableCell>
                        <TableCell>
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-sm">
                            <span className="text-stone-400">{e.exampleWord}</span>
                            <ArrowRight className="h-3 w-3 text-stone-400" />
                            <span className="font-serif">
                              <HighlightEnding
                                word={e.exampleSingular}
                                base={e.exampleWord}
                              />
                            </span>
                            <span className="text-stone-400">·</span>
                            <span className="font-serif">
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
              <p className="text-xs text-stone-500 mt-3">
                {t("noteEnding", lang)}
              </p>
            </TabsContent>

            {/* Verbos y preposiciones */}
            <TabsContent value="verbos" className="mt-4 space-y-4">
              <div>
                <h4 className="font-medium text-stone-900 mb-2">
                  {t("triggerVerbsTitle", lang)}
                </h4>
                <div className="grid sm:grid-cols-2 gap-2">
                  {caso.triggerVerbs.map((v) => (
                    <div
                      key={v.infinitive}
                      className="flex items-center justify-between rounded-md border border-stone-200 bg-white px-3 py-2"
                    >
                      <span className="font-serif text-base text-stone-900">
                        {v.infinitive}
                      </span>
                      <span className="text-xs text-stone-500">
                        {v.translation}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              {caso.triggerPrepositions && caso.triggerPrepositions.length > 0 && (
                <div>
                  <h4 className="font-medium text-stone-900 mb-2">
                    {t("triggerPrepsTitle", lang)}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {caso.triggerPrepositions.map((p) => (
                      <Badge
                        key={p}
                        variant="secondary"
                        className="bg-stone-100 text-stone-800"
                      >
                        {p}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </TabsContent>

            {/* Ejemplos */}
            <TabsContent value="ejemplos" className="mt-4 space-y-2">
              {loc.exampleSentences.map((s, i) => (
                <div
                  key={i}
                  className="rounded-md border border-stone-200 p-3 bg-white"
                >
                  <div className="font-serif text-lg">
                    <HighlightText text={s.ru} highlight={s.highlight} />
                  </div>
                  <div className="text-sm text-stone-600 italic mt-1">
                    {s.lang}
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
        >
          <ChevronLeft className="h-4 w-4 mr-1" /> {prev ? pickCase(prev, lang).name : t("prevBtn", lang)}
        </Button>
        <Button
          variant="outline"
          disabled={!next}
          onClick={() => next && onSelectCase(next.id)}
        >
          {next ? pickCase(next, lang).name : t("nextBtn", lang)} <ChevronRight className="h-4 w-4 ml-1" />
        </Button>
      </div>
    </div>
  );
}

function colorBar(id: CaseId): string {
  const m: Record<CaseId, string> = {
    nominative: "bg-amber-400",
    genitive: "bg-rose-400",
    dative: "bg-emerald-400",
    accusative: "bg-violet-400",
    instrumental: "bg-sky-400",
    prepositional: "bg-teal-400",
  };
  return m[id];
}
function colorBadge(id: CaseId): string {
  const m: Record<CaseId, string> = {
    nominative: "border-amber-200 bg-amber-50 text-amber-800",
    genitive: "border-rose-200 bg-rose-50 text-rose-800",
    dative: "border-emerald-200 bg-emerald-50 text-emerald-800",
    accusative: "border-violet-200 bg-violet-50 text-violet-800",
    instrumental: "border-sky-200 bg-sky-50 text-sky-800",
    prepositional: "border-teal-200 bg-teal-50 text-teal-800",
  };
  return m[id];
}
function colorNum(id: CaseId): string {
  const m: Record<CaseId, string> = {
    nominative: "bg-amber-100 text-amber-800",
    genitive: "bg-rose-100 text-rose-800",
    dative: "bg-emerald-100 text-emerald-800",
    accusative: "bg-violet-100 text-violet-800",
    instrumental: "bg-sky-100 text-sky-800",
    prepositional: "bg-teal-100 text-teal-800",
  };
  return m[id];
}
