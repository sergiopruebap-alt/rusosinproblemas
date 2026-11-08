"use client";

import { useState } from "react";
import { Layers, CheckCircle2, Link2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { VOCAB } from "@/lib/russian-data";
import { GameShell, GameResults, shuffle } from "./_shared";
import { useSrs } from "@/lib/store";
import { cn } from "@/lib/utils";

const PER_ROUND = 5;
const ROUNDS = 3;
const TOTAL = PER_ROUND * ROUNDS;

interface Pair {
  ru: string;
  base: string; // nominativo para resaltar endings (igual que ru en este juego)
  es: string;
}

interface Round {
  pairs: Pair[]; // correctos
  shuffledEs: string[]; // traducciones desordenadas
}

function makeRounds(): Round[] {
  const rounds: Round[] = [];
  const used = new Set<string>();
  for (let r = 0; r < ROUNDS; r++) {
    const avail = VOCAB.filter((v) => !used.has(v.id));
    const picked = shuffle(avail).slice(0, PER_ROUND);
    picked.forEach((p) => used.add(p.id));
    const pairs: Pair[] = picked.map((v) => ({
      ru: v.nominative,
      base: v.nominative,
      es: v.translation,
    }));
    rounds.push({
      pairs: shuffle(pairs),
      shuffledEs: shuffle(pairs.map((p) => p.es)),
    });
  }
  return rounds;
}

export function MatchGame() {
  const { recordGame } = useSrs();
  const [rounds, setRounds] = useState<Round[]>(() => makeRounds());
  const [roundIdx, setRoundIdx] = useState(0);
  const [selectedRu, setSelectedRu] = useState<string | null>(null);
  const [matched, setMatched] = useState<Record<string, string>>({}); // ru -> es
  const [wrongPair, setWrongPair] = useState<{ ru: string; es: string } | null>(null);
  const [score, setScore] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const [finished, setFinished] = useState(false);

  const restart = () => {
    setRounds(makeRounds());
    setRoundIdx(0);
    setSelectedRu(null);
    setMatched({});
    setWrongPair(null);
    setScore(0);
    setAttempts(0);
    setFinished(false);
  };

  if (rounds.length === 0) {
    return <div className="text-center py-12 text-stone-500">Cargando…</div>;
  }

  const round = rounds[roundIdx];

  const handleEsClick = (es: string) => {
    if (!selectedRu) return;
    if (matched[selectedRu]) return;

    setAttempts((a) => a + 1);

    // ¿Es el match correcto?
    const correctEs = round.pairs.find((p) => p.ru === selectedRu)?.es;
    if (correctEs === es) {
      setMatched((m) => ({ ...m, [selectedRu]: es }));
      setScore((s) => s + 1);
      setSelectedRu(null);
    } else {
      setWrongPair({ ru: selectedRu, es });
      setTimeout(() => {
        setWrongPair(null);
        setSelectedRu(null);
      }, 600);
    }
  };

  const roundDone =
    Object.keys(matched).length === round.pairs.length && round.pairs.length > 0;

  const nextRound = () => {
    if (roundIdx + 1 >= rounds.length) {
      recordGame("match", score);
      setFinished(true);
    } else {
      setRoundIdx((i) => i + 1);
      setMatched({});
      setSelectedRu(null);
      setWrongPair(null);
    }
  };

  if (finished) {
    return (
      <GameShell
        gameId="match"
        title="Relacionar palabras"
        description="Empareja cada palabra rusa con su traducción al español."
        icon={Layers}
        totalQuestions={TOTAL}
        currentQuestion={TOTAL}
        score={score}
        onRestart={restart}
      >
        <GameResults
          score={score}
          total={TOTAL}
          onRestart={restart}
          feedback={`Hiciste ${attempts} intentos en total. Cuantos menos intentos, mejor. Pregunta todas las tarjetas del nominativo hasta que las domines.`}
        />
      </GameShell>
    );
  }

  const matchedCount = Object.keys(matched).length;

  return (
    <GameShell
      gameId="match"
      title="Relacionar palabras"
      description="Empareja cada palabra rusa con su traducción al español."
      icon={Layers}
      totalQuestions={TOTAL}
      currentQuestion={roundIdx * PER_ROUND + matchedCount}
      score={score}
      onRestart={restart}
    >
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <Badge variant="outline">
            Ronda {roundIdx + 1} de {rounds.length}
          </Badge>
          <span className="text-xs text-stone-500">
            {matchedCount}/{PER_ROUND} emparejados
          </span>
        </div>

        <div className="text-center text-sm text-stone-600">
          {selectedRu ? (
            <span>
              Has seleccionado{" "}
              <span className="font-serif font-bold text-red-700">
                {selectedRu}
              </span>
              . Ahora toca su traducción.
            </span>
          ) : (
            <span>Toca una palabra rusa para empezar a emparejar.</span>
          )}
        </div>

        <div className="grid grid-cols-2 gap-4">
          {/* Ruso */}
          <div className="space-y-2">
            <div className="text-xs font-medium text-stone-500 uppercase tracking-wide text-center mb-2">
              Русский
            </div>
            {round.pairs.map((p) => {
              const isMatched = !!matched[p.ru];
              const isSelected = selectedRu === p.ru;
              const isWrong = wrongPair?.ru === p.ru;
              return (
                <button
                  key={p.ru}
                  onClick={() => !isMatched && setSelectedRu(p.ru)}
                  disabled={isMatched}
                  className={cn(
                    "w-full rounded-md border-2 p-3 font-serif text-lg transition-all flex items-center justify-between gap-2",
                    isMatched && "border-emerald-300 bg-emerald-50 text-emerald-700 opacity-75",
                    !isMatched && isSelected && "border-red-400 bg-red-50 text-red-900 ring-2 ring-red-200",
                    !isMatched && !isSelected && isWrong && "border-rose-400 bg-rose-50",
                    !isMatched && !isSelected && !isWrong && "border-stone-200 bg-white hover:border-red-300 hover:bg-red-50"
                  )}
                >
                  <span>{p.ru}</span>
                  {isMatched && (
                    <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Español */}
          <div className="space-y-2">
            <div className="text-xs font-medium text-stone-500 uppercase tracking-wide text-center mb-2">
              Español
            </div>
            {round.shuffledEs.map((es) => {
              const isUsed = Object.values(matched).includes(es);
              const isWrong = wrongPair?.es === es;
              return (
                <button
                  key={es}
                  onClick={() => handleEsClick(es)}
                  disabled={isUsed || !selectedRu}
                  className={cn(
                    "w-full rounded-md border-2 p-3 text-base transition-all flex items-center justify-between gap-2",
                    isUsed && "border-emerald-300 bg-emerald-50 text-emerald-700 opacity-75",
                    !isUsed && isWrong && "border-rose-400 bg-rose-50",
                    !isUsed && !isWrong && selectedRu && "border-stone-200 bg-white hover:border-red-300 hover:bg-red-50",
                    !isUsed && !isWrong && !selectedRu && "border-stone-200 bg-white opacity-60 cursor-not-allowed"
                  )}
                >
                  <span className="italic">{es}</span>
                  {!isUsed && selectedRu && (
                    <Link2 className="h-4 w-4 text-stone-400 shrink-0" />
                  )}
                  {isUsed && (
                    <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {roundDone && (
          <div className="rounded-md bg-emerald-50 border border-emerald-200 p-4 text-center">
            <div className="text-sm text-emerald-800 mb-2">
              ¡Ronda {roundIdx + 1} completada! Has acertado{" "}
              {PER_ROUND} palabras.
            </div>
            <button
              onClick={nextRound}
              className="rounded-md bg-emerald-600 px-4 py-2 text-sm text-white hover:bg-emerald-700 transition-colors"
            >
              {roundIdx + 1 < rounds.length ? "Siguiente ronda" : "Ver resultados"}
            </button>
          </div>
        )}
      </div>
    </GameShell>
  );
}
