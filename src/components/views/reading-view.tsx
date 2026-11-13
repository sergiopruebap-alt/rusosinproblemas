"use client";

import { useState } from "react";
import { BookText, ArrowRight, BookOpen } from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { READING_TEXTS } from "@/lib/russian-data";
import { useLang, t } from "@/lib/i18n";
import { pickReading } from "@/lib/i18n-data";
import { PlayButton } from "@/components/shared/play-button";
import { cn } from "@/lib/utils";

export function ReadingView() {
  const { lang } = useLang();
  const [selected, setSelected] = useState(0);
  const [showTranslation, setShowTranslation] = useState(true);
  const [showVocab, setShowVocab] = useState(true);

  const text = READING_TEXTS[selected];
  const loc = pickReading(text, lang);
  const ruSentences = text.textRu.split("||").map((s) => s.trim()).filter(Boolean);
  const langSentences = loc.text.split("||").map((s) => s.trim()).filter(Boolean);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-serif text-2xl font-bold flex items-center gap-2 text-zinc-100">
          <BookText className="h-6 w-6 text-amber-400" /> {t("readingTitle", lang)}
        </h2>
        <p className="text-sm text-zinc-400 mt-1">
          {t("readingDesc", lang)}
        </p>
      </div>

      {/* Selector de texto */}
      <div className="flex flex-wrap gap-2">
        {READING_TEXTS.map((tx, i) => (
          <button
            key={tx.id}
            onClick={() => setSelected(i)}
            className={cn(
              "rounded-lg border px-3 py-2 text-left transition-all",
              i === selected
                ? "bg-amber-500 text-zinc-900 border-amber-500"
                : "bg-white/[0.03] border-white/[0.08] hover:border-amber-500/40 hover:bg-white/[0.06]"
            )}
          >
            <div className="text-sm font-medium font-serif">{tx.title}</div>
            <div className={cn("text-xs", i === selected ? "text-zinc-800" : "text-zinc-500")}>
              {tx.level}
            </div>
          </button>
        ))}
      </div>

      {/* Controles */}
      <div className="flex flex-wrap gap-2">
        <Button
          variant={showTranslation ? "default" : "outline"}
          size="sm"
          onClick={() => setShowTranslation((s) => !s)}
        >
          {showTranslation ? t("hideTranslation", lang) : t("showTranslation", lang)}
        </Button>
        <Button
          variant={showVocab ? "default" : "outline"}
          size="sm"
          onClick={() => setShowVocab((s) => !s)}
        >
          {showVocab ? t("hideVocab", lang) : t("showVocab", lang)}
        </Button>
      </div>

      {/* Texto */}
      <Card className="overflow-hidden glass-elevated border-white/[0.08] glow-soft">
        <CardHeader>
          <div className="flex items-start justify-between gap-3 flex-wrap">
            <div className="min-w-0 flex-1">
              <CardTitle className="font-serif text-xl text-zinc-100">{text.title}</CardTitle>
              <CardDescription className="mt-1">{text.level}</CardDescription>
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              {/* Full audio button — plays the entire text at once */}
              <PlayButton
                text={ruSentences.join(" ")}
                size="sm"
                variant="pill"
                labelEs="Escuchar lectura completa"
                labelEn="Play full audio"
              />
              <Badge variant="outline" className="border-amber-500/30 bg-amber-500/15 text-amber-300">
                <BookOpen className="h-3 w-3 mr-1" /> {t("readingBadge", lang)}
              </Badge>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Frases */}
          <div className="space-y-3">
            {ruSentences.map((ru, i) => (
              <div key={i} className="border-l-2 border-white/[0.12] pl-4 py-1 flex items-start gap-2">
                {/* Play button for this sentence */}
                <PlayButton
                  text={ru}
                  size="md"
                  variant="icon"
                  className="mt-0.5"
                  labelEs="Escuchar esta frase"
                  labelEn="Listen to this sentence"
                />
                <div className="flex-1 min-w-0">
                  <p className="font-serif text-lg text-zinc-100 leading-relaxed">
                    {ru}
                  </p>
                  {showTranslation && langSentences[i] && (
                    <p className="text-sm text-zinc-400 italic mt-1">
                      {langSentences[i]}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Vocabulario */}
          {showVocab && (
            <div className="mt-6 pt-4 border-t border-white/[0.08]">
              <h3 className="text-sm font-medium text-zinc-100 mb-3 flex items-center gap-2">
                <BookText className="h-4 w-4 text-amber-400" /> {t("textVocabTitle", lang)}
              </h3>
              <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-2">
                {loc.vocab.map((v) => (
                  <div
                    key={v.ru}
                    className="flex items-center justify-between rounded-md border border-white/[0.08] bg-white/[0.03] px-3 py-2"
                  >
                    <div className="flex items-center gap-1.5 min-w-0">
                      <PlayButton
                        text={v.ru}
                        size="sm"
                        variant="icon"
                        labelEs="Escuchar palabra"
                        labelEn="Listen to word"
                      />
                      <span className="font-serif text-base text-zinc-100 truncate">
                        {v.ru}
                      </span>
                    </div>
                    <span className="text-xs text-zinc-500 shrink-0">{v.lang}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Navegación entre textos */}
      <div className="flex items-center justify-between">
        <Button
          variant="outline"
          disabled={selected === 0}
          onClick={() => setSelected((s) => Math.max(0, s - 1))}
        >
          {t("prevBtn", lang)}
        </Button>
        <span className="text-xs text-zinc-500">
          {t("textLabel", lang)} {selected + 1} {t("of", lang)} {READING_TEXTS.length}
        </span>
        <Button
          variant="outline"
          disabled={selected === READING_TEXTS.length - 1}
          onClick={() => setSelected((s) => Math.min(READING_TEXTS.length - 1, s + 1))}
        >
          {t("nextBtn", lang)} <ArrowRight className="h-4 w-4 ml-1" />
        </Button>
      </div>
    </div>
  );
}
