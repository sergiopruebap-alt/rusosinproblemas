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
import { cn } from "@/lib/utils";

export function ReadingView() {
  const [selected, setSelected] = useState(0);
  const [showTranslation, setShowTranslation] = useState(true);
  const [showVocab, setShowVocab] = useState(true);

  const text = READING_TEXTS[selected];
  const ruSentences = text.textRu.split("||").map((s) => s.trim()).filter(Boolean);
  const esSentences = text.textEs.split("||").map((s) => s.trim()).filter(Boolean);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-serif text-2xl font-bold flex items-center gap-2">
          <BookText className="h-6 w-6 text-red-700" /> Lectura
        </h2>
        <p className="text-sm text-stone-600 mt-1">
          Textos cortos en ruso con traducción al español frase por frase.
          Familiarízate con la lectura del alfabeto cirílico y los casos en
          contexto real.
        </p>
      </div>

      {/* Selector de texto */}
      <div className="flex flex-wrap gap-2">
        {READING_TEXTS.map((t, i) => (
          <button
            key={t.id}
            onClick={() => setSelected(i)}
            className={cn(
              "rounded-lg border px-3 py-2 text-left transition-colors",
              i === selected
                ? "bg-red-700 text-white border-red-700"
                : "bg-white border-stone-200 hover:border-red-300"
            )}
          >
            <div className="text-sm font-medium">{t.title}</div>
            <div className={cn("text-xs", i === selected ? "text-red-100" : "text-stone-500")}>
              {t.level}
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
          {showTranslation ? "Ocultar traducción" : "Mostrar traducción"}
        </Button>
        <Button
          variant={showVocab ? "default" : "outline"}
          size="sm"
          onClick={() => setShowVocab((s) => !s)}
        >
          {showVocab ? "Ocultar vocabulario" : "Mostrar vocabulario"}
        </Button>
      </div>

      {/* Texto */}
      <Card className="overflow-hidden">
        <CardHeader>
          <div className="flex items-start justify-between gap-3 flex-wrap">
            <div>
              <CardTitle className="font-serif text-xl">{text.title}</CardTitle>
              <CardDescription className="mt-1">{text.level}</CardDescription>
            </div>
            <Badge variant="outline" className="border-red-200 bg-red-50 text-red-700">
              <BookOpen className="h-3 w-3 mr-1" /> Lectura
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Frases */}
          <div className="space-y-3">
            {ruSentences.map((ru, i) => (
              <div key={i} className="border-l-2 border-stone-200 pl-4 py-1">
                <p className="font-serif text-lg text-stone-900 leading-relaxed">
                  {ru}
                </p>
                {showTranslation && esSentences[i] && (
                  <p className="text-sm text-stone-600 italic mt-1">
                    {esSentences[i]}
                  </p>
                )}
              </div>
            ))}
          </div>

          {/* Vocabulario */}
          {showVocab && (
            <div className="mt-6 pt-4 border-t border-stone-200">
              <h3 className="text-sm font-medium text-stone-900 mb-3 flex items-center gap-2">
                <BookText className="h-4 w-4" /> Vocabulario del texto
              </h3>
              <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-2">
                {text.vocab.map((v) => (
                  <div
                    key={v.ru}
                    className="flex items-center justify-between rounded-md border border-stone-200 bg-white px-3 py-2"
                  >
                    <span className="font-serif text-base text-stone-900">
                      {v.ru}
                    </span>
                    <span className="text-xs text-stone-500">{v.es}</span>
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
          Anterior
        </Button>
        <span className="text-xs text-stone-500">
          Texto {selected + 1} de {READING_TEXTS.length}
        </span>
        <Button
          variant="outline"
          disabled={selected === READING_TEXTS.length - 1}
          onClick={() => setSelected((s) => Math.min(READING_TEXTS.length - 1, s + 1))}
        >
          Siguiente <ArrowRight className="h-4 w-4 ml-1" />
        </Button>
      </div>
    </div>
  );
}
