"use client";

import { useState } from "react";
import { Layers, CheckCircle2, Link2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { VOCAB, VocabWord } from "@/lib/russian-data";
import { GameShell, GameResults, shuffle } from "./_shared";
import { useSrs } from "@/lib/store";
import { useLang, t } from "@/lib/i18n";
import { pickVocab } from "@/lib/i18n-data";
import { cn } from "@/lib/utils";

const PER_ROUND = 5;
const ROUNDS = 3;
const TOTAL = PER_ROUND * ROUNDS;

interface Pair {
  ru: string;
  base: string; // nominativo para resaltar endings (igual que ru en este juego)
  word: VocabWord; // referencia para obtener la traducción localizada
}

interface Round {
  pairs: Pair[]; // correctos (en el orden mostrado a la izquierda)
  shuffledWords: VocabWord[]; // traducciones desordenadas (lado derecho)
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
      word: v,
    }));
    rounds.push({
      pairs: shuffle(pairs),
      shuffledWords: shuffle(pairs.map((p) => p.word)),
    });
  }
  return rounds;
}

export function MatchGame() {
  const { recordGame } = useSrs();
  const { lang } = useLang();
  const [rounds, setRounds] = useState<Round[]>(() => makeRounds());
  const [roundIdx, setRoundIdx] = useState(0);
  const [selectedRu, setSelectedRu] = useState<string | null>(null);
  const [matched, setMatched] = useState<Record<string, string>>({}); // ru -> wordId
  const [wrongPair, setWrongPair] = useState<{ ru: string; wordId: string } | null>(null);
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
    return <div className="text-center py-12 text-zinc-500">{t("loading", lang)}</div>;
  }

  const round = rounds[roundIdx];

  const handleEsClick = (wordId: string) => {
    if (!selectedRu) return;
    if (matched[selectedRu]) return;

    setAttempts((a) => a + 1);

    // ¿Es el match correcto?
    const correctPair = round.pairs.find((p) => p.ru === selectedRu);
    if (correctPair && correctPair.word.id === wordId) {
      setMatched((m) => ({ ...m, [selectedRu]: wordId }));
      setScore((s) => s + 1);
      setSelectedRu(null);
    } else {
      setWrongPair({ ru: selectedRu, wordId });
      setTimeout(() => {
        setWrongPair(null);
        setSelectedRu(null);
      }, 600);
    }
  };

  const matchedIds = new Set(Object.values(matched));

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
        title={t("matchTitle", lang)}
        description={t("matchDesc", lang)}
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
          feedback={`${t("matchFeedback", lang)} ${attempts} ${t("attempts", lang)} ${t("attemptsTotal", lang)}`}
        />
      </GameShell>
    );
  }

  const matchedCount = Object.keys(matched).length;

  return (
    <GameShell
      gameId="match"
      title={t("matchTitle", lang)}
      description={t("matchDesc", lang)}
      icon={Layers}
      totalQuestions={TOTAL}
      currentQuestion={roundIdx * PER_ROUND + matchedCount}
      score={score}
      onRestart={restart}
    >
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <Badge variant="outline" className="text-zinc-300 border-white/[0.08]">
            {t("round", lang)} {roundIdx + 1} {t("of4", lang)} {rounds.length}
          </Badge>
          <span className="text-xs text-zinc-500">
            {matchedCount}/{PER_ROUND} {t("matched", lang)}
          </span>
        </div>

        <div className="text-center text-sm text-zinc-400">
          {selectedRu ? (
            <span>
              {t("selected", lang)}{" "}
              <span className="font-serif font-bold text-amber-400">
                {selectedRu}
              </span>
              . {t("tapTranslation", lang)}
            </span>
          ) : (
            <span>{t("selectStart", lang)}</span>
          )}
        </div>

        <div className="grid grid-cols-2 gap-4">
          {/* Ruso */}
          <div className="space-y-2">
            <div className="text-xs font-medium text-zinc-500 uppercase tracking-wide text-center mb-2">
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
                    isMatched && "border-emerald-500/40 bg-emerald-500/10 text-emerald-300 opacity-75",
                    !isMatched && isSelected && "border-amber-500/50 bg-amber-500/[0.15] text-amber-200 ring-2 ring-amber-500/30",
                    !isMatched && !isSelected && isWrong && "border-rose-500/50 bg-rose-500/10",
                    !isMatched && !isSelected && !isWrong && "border-white/[0.08] bg-white/[0.03] text-zinc-100 hover:border-amber-500/40 hover:bg-amber-500/[0.08]"
                  )}
                >
                  <span>{p.ru}</span>
                  {isMatched && (
                    <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Traducción */}
          <div className="space-y-2">
            <div className="text-xs font-medium text-zinc-500 uppercase tracking-wide text-center mb-2">
              {lang === "es" ? "Español" : "English"}
            </div>
            {round.shuffledWords.map((w) => {
              const translation = pickVocab(w, lang);
              const isUsed = matchedIds.has(w.id);
              const isWrong = wrongPair?.wordId === w.id;
              return (
                <button
                  key={w.id}
                  onClick={() => handleEsClick(w.id)}
                  disabled={isUsed || !selectedRu}
                  className={cn(
                    "w-full rounded-md border-2 p-3 text-base transition-all flex items-center justify-between gap-2",
                    isUsed && "border-emerald-500/40 bg-emerald-500/10 text-emerald-300 opacity-75",
                    !isUsed && isWrong && "border-rose-500/50 bg-rose-500/10",
                    !isUsed && !isWrong && selectedRu && "border-white/[0.08] bg-white/[0.03] text-zinc-100 hover:border-amber-500/40 hover:bg-amber-500/[0.08]",
                    !isUsed && !isWrong && !selectedRu && "border-white/[0.08] bg-white/[0.03] opacity-60 cursor-not-allowed"
                  )}
                >
                  <span className="italic">{translation}</span>
                  {!isUsed && selectedRu && (
                    <Link2 className="h-4 w-4 text-zinc-500 shrink-0" />
                  )}
                  {isUsed && (
                    <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {roundDone && (
          <div className="rounded-md bg-emerald-500/10 border border-emerald-500/30 p-4 text-center">
            <div className="text-sm text-emerald-300 mb-2">
              {t("roundComplete", lang)} {PER_ROUND} {t("words", lang)}.
            </div>
            <button
              onClick={nextRound}
              className="rounded-md bg-emerald-500 px-4 py-2 text-sm text-zinc-900 hover:bg-emerald-400 transition-colors"
            >
              {roundIdx + 1 < rounds.length ? t("nextRound", lang) : t("seeResults", lang)}
            </button>
          </div>
        )}
      </div>
    </GameShell>
  );
}
