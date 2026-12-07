"use client";

import { useState, useRef } from "react";
import { PenLine, Delete } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { WriteTask, WriteTransform } from "@/lib/book1-data";
import { ALL_WRITE as WRITE_TASKS } from "@/lib/combined-exercises";
import { GameShell, GameResults, AnswerFeedback, shuffle } from "./_shared";
import { useSrs } from "@/lib/store";
import { useLang } from "@/lib/i18n";
import { PlayButton } from "@/components/shared/play-button";
import { cn } from "@/lib/utils";

const TRANSFORM_LABEL: Record<WriteTransform, { es: string; en: string }> = {
  antonym: { es: "Antónimo", en: "Antonym" },
  "person-1-to-2": { es: "1ª → 2ª persona", en: "1st → 2nd person" },
  "person-1-to-3": { es: "1ª → 3ª persona", en: "1st → 3rd person" },
  "person-3-to-1": { es: "3ª → 1ª persona", en: "3rd → 1st person" },
  negate: { es: "Negación", en: "Negation" },
  plural: { es: "Plural", en: "Plural" },
};

// Alfabeto cirílico ruso para el teclado en pantalla
const CYRILLIC = "абвгдежзийклмнопрстуфхцчшщъыьэюяё".split("");

function normalize(s: string): string {
  return s
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ")
    .replace(/[,.;!?]+$/g, "")
    .replace(/-/g, " ")
    .trim();
}

function makeQueue(stats: { practicedItemIds: string[]; itemAttempts: Record<string, number> }): WriteTask[] {
  return shuffle(WRITE_TASKS).sort((a, b) => {
    const aSeen = stats.practicedItemIds.includes(a.id);
    const bSeen = stats.practicedItemIds.includes(b.id);
    if (aSeen !== bSeen) return aSeen ? 1 : -1;
    return (stats.itemAttempts[a.id] ?? 0) - (stats.itemAttempts[b.id] ?? 0);
  });
}

export function WriteGame() {
  const { recordGame, gameStats, recordGameAttempt, recordMistake } = useSrs();
  const { lang } = useLang();
  const stats = gameStats["write"] ?? { practicedItemIds: [], itemAttempts: {}, itemCorrect: {} };

  const [queue, setQueue] = useState<WriteTask[]>(() => makeQueue(stats));
  const [idx, setIdx] = useState(0);
  const [answer, setAnswer] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [wasCorrect, setWasCorrect] = useState(false);
  const [showKeyboard, setShowKeyboard] = useState(true);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const current = queue[idx];

  const restart = () => {
    const q = makeQueue(stats);
    setQueue(q);
    setIdx(0);
    setAnswer("");
    setSubmitted(false);
    setWasCorrect(false);
    setScore(0);
    setFinished(false);
  };

  const check = () => {
    if (submitted) return;
    const norm = normalize(answer);
    const accepted = [current.targetRu, ...current.accepted].map(normalize);
    const isCorrect = accepted.includes(norm);
    setSubmitted(true);
    setWasCorrect(isCorrect);
    if (isCorrect) setScore((s) => s + 1);
    else {
      recordMistake({
        gameId: "write",
        questionRu: current.sourceRu,
        questionLang: current.promptEs,
        userAnswer: answer,
        correctAnswer: current.targetRu,
        explanation: current.explanation,
      });
    }
    recordGameAttempt("write", current.id, isCorrect);
  };

  const next = () => {
    if (idx + 1 >= queue.length) {
      recordGame("write", score);
      setFinished(true);
    } else {
      setIdx(idx + 1);
      setAnswer("");
      setSubmitted(false);
      setWasCorrect(false);
    }
  };

  const typeChar = (ch: string) => {
    if (submitted) return;
    setAnswer((a) => a + ch);
    inputRef.current?.focus();
  };
  const backspace = () => {
    if (submitted) return;
    setAnswer((a) => a.slice(0, -1));
    inputRef.current?.focus();
  };

  if (finished) {
    return (
      <GameShell gameId="write"
        title={lang === "es" ? "Escribir" : "Write"}
        description={lang === "es" ? "Напишите — escribe la versión transformada" : "Write the transformed version"}
        icon={PenLine} totalQuestions={queue.length} currentQuestion={queue.length} score={score} onRestart={restart}>
        <GameResults score={score} total={queue.length} onRestart={restart}
          feedback={lang === "es" ? "Transformar oraciones (antónimos, persona, negación) entrena la producción activa." : "Transforming sentences trains active production."} />
      </GameShell>
    );
  }

  const status = submitted ? (wasCorrect ? "correct" : "incorrect") : null;
  const tl = TRANSFORM_LABEL[current.transform];

  return (
    <GameShell gameId="write"
      title={lang === "es" ? "Escribir" : "Write"}
      description={lang === "es" ? "Напишите — escribe la versión transformada (Libro 1)" : "Write the transformed version (Book 1)"}
      icon={PenLine} totalQuestions={queue.length} currentQuestion={idx} score={score} onRestart={restart}>
      <div className="space-y-4">
        {/* Frase original */}
        <div className="rounded-md bg-white/[0.02] border border-white/[0.08] p-3">
          <div className="flex items-center justify-between gap-2 mb-1">
            <div className="text-[10px] uppercase tracking-wide text-zinc-500">
              {lang === "es" ? "Frase original" : "Source sentence"}
            </div>
            <Badge variant="outline" className="bg-amber-500/10 text-amber-300 border-amber-500/30 text-[10px]">
              Урок {current.lesson} · {lang === "es" ? tl.es : tl.en} · Книга {current.book ?? 1}
            </Badge>
          </div>
          <div className="flex items-start justify-between gap-2">
            <p className="font-serif text-lg text-zinc-100 leading-snug">{current.sourceRu}</p>
            <PlayButton text={current.sourceRu} size="sm" variant="icon" labelEs="Escuchar" labelEn="Listen" />
          </div>
          <p className="text-xs text-zinc-500 italic mt-1">{current.sourceEs}</p>
        </div>

        {/* Instrucción */}
        <div className="rounded-md bg-amber-500/[0.06] border border-amber-500/20 p-3">
          <p className="text-sm text-amber-100">{current.promptEs}</p>
        </div>

        {/* Campo de respuesta */}
        <div className="space-y-2">
          <input
            ref={inputRef}
            value={answer}
            onChange={(e) => !submitted && setAnswer(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter" && !submitted && answer.trim()) check(); }}
            disabled={submitted}
            placeholder={lang === "es" ? "Escribe aquí en ruso…" : "Type here in Russian…"}
            aria-label={lang === "es" ? "Escribe aquí en ruso…" : "Type here in Russian…"}
            dir="auto"
            className={cn(
              "w-full rounded-lg px-4 py-3 font-serif text-lg bg-white/[0.04] border-2 outline-none transition-colors",
              !submitted && "border-white/[0.12] text-zinc-100 focus:border-amber-500/40",
              submitted && wasCorrect && "border-emerald-500/40 bg-emerald-500/10 text-emerald-200",
              submitted && !wasCorrect && "border-rose-500/40 bg-rose-500/10 text-rose-200"
            )}
          />

          {/* Teclado cirílico en pantalla */}
          {!submitted && (
            <div className="space-y-2">
              <button onClick={() => setShowKeyboard((s) => !s)}
                className="tap-area text-xs text-zinc-500 hover:text-amber-300 underline underline-offset-2">
                {showKeyboard
                  ? (lang === "es" ? "Ocultar teclado cirílico" : "Hide Cyrillic keyboard")
                  : (lang === "es" ? "Mostrar teclado cirílico" : "Show Cyrillic keyboard")}
              </button>
              {showKeyboard && (
                <div className="rounded-lg bg-white/[0.02] border border-white/[0.08] p-2">
                  <div className="flex flex-wrap gap-1">
                    {CYRILLIC.map((ch) => (
                      <button key={ch} onClick={() => typeChar(ch)}
                        className="h-8 w-8 rounded font-serif text-sm bg-white/[0.05] border border-white/[0.08] text-zinc-200 hover:bg-amber-500/15 hover:border-amber-500/30 hover:text-amber-200 transition-colors">
                        {ch}
                      </button>
                    ))}
                    <button onClick={() => typeChar(" ")}
                      className="h-8 px-3 rounded font-serif text-xs bg-white/[0.05] border border-white/[0.08] text-zinc-300 hover:bg-amber-500/15 hover:border-amber-500/30 transition-colors">
                      ␣
                    </button>
                    <button onClick={backspace}
                      className="h-8 px-3 rounded text-sm bg-white/[0.05] border border-white/[0.08] text-zinc-300 hover:bg-rose-500/15 hover:border-rose-500/30 transition-colors flex items-center">
                      <Delete className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {submitted && !wasCorrect && answer && (
            <div className="text-xs text-zinc-500 italic">
              {lang === "es" ? "Tu respuesta" : "Your answer"}: <span className="text-rose-300/80 font-serif">{answer}</span>
            </div>
          )}
        </div>

        {/* Botón comprobar */}
        {!submitted && (
          <div className="flex justify-center">
            <Button onClick={check} disabled={!answer.trim()} className="btn-amber border-transparent">
              {lang === "es" ? "Comprobar" : "Check"}
            </Button>
          </div>
        )}

        {/* Pista (visible solo antes de responder) */}
        {!submitted && (
          <div className="text-center text-xs text-zinc-500 italic">{current.hint}</div>
        )}

        {status && (
          <AnswerFeedback status={status} correctAnswer={current.targetRu}
            explanation={current.explanation} onNext={next} />
        )}
      </div>
    </GameShell>
  );
}
