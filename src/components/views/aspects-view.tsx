"use client";

import {
  Sparkles,
  Repeat,
  CheckCircle2,
  GitCompare,
  ListTree,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ASPECT_PAIRS, ASPECT_THEORY } from "@/lib/russian-data";
import { HighlightText } from "@/components/shared/highlight";
import { useLang, t } from "@/lib/i18n";
import { pickAspect } from "@/lib/i18n-data";

export function AspectsView() {
  const { lang } = useLang();
  return (
    <div className="space-y-6">
      {/* Hero teoría */}
      <Card className="overflow-hidden">
        <div className="h-1.5 bg-gradient-to-r from-amber-400 via-orange-400 to-rose-400" />
        <CardHeader>
          <Badge variant="outline" className="border-amber-200 bg-amber-50 text-amber-800 mb-2 w-fit">
            {lang === "es" ? "Teoría · Verbos" : "Theory · Verbs"}
          </Badge>
          <CardTitle className="font-serif text-2xl md:text-3xl">
            {ASPECT_THEORY.title}
          </CardTitle>
          <CardDescription className="text-base">
            {ASPECT_THEORY.titleEs} — {t("aspectsIntro", lang)}
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          {/* Tarjetas comparativas */}
          <div className="grid md:grid-cols-2 gap-4">
            {/* НСВ */}
            <div className="rounded-xl border-2 p-4 border-amber-200 bg-amber-50">
              <div className="flex items-center gap-2 mb-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg font-serif text-lg font-bold bg-amber-200 text-amber-800">
                  {ASPECT_THEORY.cards[0].label}
                </div>
                <div>
                  <div className="font-medium text-stone-900">
                    {t("aspectsNSV", lang)}
                  </div>
                  <div className="text-xs text-stone-600 italic">
                    {ASPECT_THEORY.cards[0].full}
                  </div>
                </div>
              </div>
              <p className="text-sm text-stone-700 mb-3">{t("aspectsNSVidea", lang)}</p>
              <div className="space-y-1.5">
                {[t("aspectsNSVwhen1", lang), t("aspectsNSVwhen2", lang), t("aspectsNSVwhen3", lang)].map((w, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs text-stone-700">
                    <Repeat className="h-3.5 w-3.5 mt-0.5 text-amber-700 shrink-0" />
                    <span>{w}</span>
                  </div>
                ))}
              </div>
              <div className="mt-3 rounded-md bg-white/70 p-2 text-sm font-serif border-l-4 border-stone-300">
                <div className="text-[11px] font-semibold text-amber-700 mb-0.5 uppercase tracking-wide">
                  {lang === "es" ? "Ejemplo НСВ:" : "Example НСВ:"}
                </div>
                {ASPECT_THEORY.cards[0].example}
              </div>
            </div>
            {/* СВ */}
            <div className="rounded-xl border-2 p-4 border-rose-200 bg-rose-50">
              <div className="flex items-center gap-2 mb-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg font-serif text-lg font-bold bg-rose-200 text-rose-800">
                  {ASPECT_THEORY.cards[1].label}
                </div>
                <div>
                  <div className="font-medium text-stone-900">
                    {t("aspectsSV", lang)}
                  </div>
                  <div className="text-xs text-stone-600 italic">
                    {ASPECT_THEORY.cards[1].full}
                  </div>
                </div>
              </div>
              <p className="text-sm text-stone-700 mb-3">{t("aspectsSVidea", lang)}</p>
              <div className="space-y-1.5">
                {[t("aspectsSVwhen1", lang), t("aspectsSVwhen2", lang), t("aspectsSVwhen3", lang)].map((w, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs text-stone-700">
                    <CheckCircle2 className="h-3.5 w-3.5 mt-0.5 text-rose-700 shrink-0" />
                    <span>{w}</span>
                  </div>
                ))}
              </div>
              <div className="mt-3 rounded-md bg-white/70 p-2 text-sm font-serif border-l-4 border-stone-300">
                <div className="text-[11px] font-semibold text-rose-700 mb-0.5 uppercase tracking-wide">
                  {lang === "es" ? "Ejemplo СВ:" : "Example СВ:"}
                </div>
                {ASPECT_THEORY.cards[1].example}
              </div>
            </div>
          </div>

          {/* Formación */}
          <div>
            <h3 className="font-medium text-stone-900 mb-2 flex items-center gap-2">
              <ListTree className="h-4 w-4" />
              {t("formationTitle", lang)}
            </h3>
            <div className="grid sm:grid-cols-2 gap-2">
              {ASPECT_THEORY.formation.map((f, i) => (
                <div
                  key={i}
                  className="rounded-md border border-stone-200 p-3 bg-white"
                >
                  <div className="font-medium text-sm text-stone-900 mb-1">
                    {f.rule}
                  </div>
                  <div className="text-xs text-stone-500 font-mono mb-1">
                    {f.pattern}
                  </div>
                  <div className="text-xs text-stone-700 font-serif">
                    {f.example}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Pares aspectuales con conjugaciones */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <GitCompare className="h-5 w-5" /> {t("pairsTitle", lang)}
          </CardTitle>
          <CardDescription>
            {t("pairsDesc", lang)}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {ASPECT_PAIRS.map((p) => {
            const loc = pickAspect(p, lang);
            return (
              <div
                key={p.nsv}
                className="rounded-lg border border-stone-200 overflow-hidden"
              >
                <div className="bg-stone-50 px-4 py-2 flex items-center justify-between flex-wrap gap-2">
                  <div className="flex items-center gap-3">
                    <span className="font-serif text-lg text-amber-700">
                      {p.nsv}
                    </span>
                    <Sparkles className="h-3 w-3 text-stone-400" />
                    <span className="font-serif text-lg text-rose-700">
                      {p.sv}
                    </span>
                  </div>
                  <Badge variant="outline" className="text-xs">
                    {loc.translation}
                  </Badge>
                </div>

                <div className="grid md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-stone-200">
                  {/* НСВ */}
                  <div className="p-3">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge className="bg-amber-100 text-amber-800 border-0 hover:bg-amber-100">
                        НСВ
                      </Badge>
                      <span className="text-xs text-stone-500">
                        {t("nsvLabel", lang)}
                      </span>
                    </div>
                    <div className="rounded-md bg-amber-50/50 p-2 mb-3 border-l-4 border-amber-300">
                      <div className="text-[11px] font-semibold text-amber-700 mb-0.5 uppercase tracking-wide">
                        {lang === "es" ? "Ejemplo НСВ:" : "Example НСВ:"}
                      </div>
                      <div className="font-serif text-sm">
                        {p.exampleNsv.ru}
                      </div>
                      <div className="text-xs text-stone-600 italic mt-1">
                        {loc.exampleNsv}
                      </div>
                    </div>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="text-xs">{t("pronoun", lang)}</TableHead>
                          <TableHead className="text-xs">{t("form", lang)}</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {Object.entries(p.conjugationNsv).map(([k, v]) => (
                          <TableRow key={k}>
                            <TableCell className="text-xs text-stone-500">
                              {pronEs(k)}
                            </TableCell>
                            <TableCell className="font-serif font-medium">
                              {v}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>

                  {/* СВ */}
                  <div className="p-3">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge className="bg-rose-100 text-rose-800 border-0 hover:bg-rose-100">
                        СВ
                      </Badge>
                      <span className="text-xs text-stone-500">
                        {t("svLabel", lang)}
                      </span>
                    </div>
                    <div className="rounded-md bg-rose-50/50 p-2 mb-3 border-l-4 border-rose-300">
                      <div className="text-[11px] font-semibold text-rose-700 mb-0.5 uppercase tracking-wide">
                        {lang === "es" ? "Ejemplo СВ:" : "Example СВ:"}
                      </div>
                      <div className="font-serif text-sm">
                        {p.exampleSv.ru}
                      </div>
                      <div className="text-xs text-stone-600 italic mt-1">
                        {loc.exampleSv}
                      </div>
                    </div>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="text-xs">{t("pronoun", lang)}</TableHead>
                          <TableHead className="text-xs">{t("form", lang)}</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {Object.entries(p.conjugationSv).map(([k, v]) => (
                          <TableRow key={k}>
                            <TableCell className="text-xs text-stone-500">
                              {pronEs(k)}
                            </TableCell>
                            <TableCell className="font-serif font-medium">
                              {v}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </div>
              </div>
            );
          })}
        </CardContent>
      </Card>
    </div>
  );
}

function pronEs(k: string): string {
  return (
    {
      yo: "я",
      tu: "ты",
      el: "он/она",
      nosotros: "мы",
      ellos: "они",
    }[k] ?? k
  );
}
