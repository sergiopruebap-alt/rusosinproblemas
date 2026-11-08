"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Flashcard } from "@/lib/russian-data";

// ============================================================
//  ALGORITMO SRS (Spaced Repetition System) simplificado
//  similar a Anki: intervalo + factor de facilidad + repeticiones
// ============================================================

export interface CardState {
  id: string;
  reps: number;       // número de veces respondida bien seguidas
  interval: number;   // días hasta próxima revisión
  ease: number;       // factor de facilidad (1.3 - 3.0)
  due: number;        // timestamp próxima revisión
  lastReviewed: number | null;
  lapses: number;     // veces que se falló
  history: { t: number; correct: boolean }[];
}

export type ReviewAnswer = "again" | "hard" | "good" | "easy";

interface SrsState {
  cards: Record<string, CardState>;
  stats: {
    totalReviewed: number;
    correctCount: number;
    streak: number;       // racha actual
    bestStreak: number;   // mejor racha
    lastDay: string | null;
  };
  // por juego: registro de mejores resultados
  gameRecords: Record<string, { best: number; plays: number }>;

  // acciones
  reviewCard: (id: string, answer: ReviewAnswer) => CardState;
  resetCard: (id: string) => void;
  getCard: (id: string) => CardState | undefined;
  getDueCards: (all: Flashcard[]) => Flashcard[];
  recordGame: (gameId: string, score: number) => void;
  resetAll: () => void;
}

const DAY = 24 * 60 * 60 * 1000;
const NOW = () => Date.now();

function ensureCard(state: SrsState, id: string): CardState {
  return (
    state.cards[id] ?? {
      id,
      reps: 0,
      interval: 0,
      ease: 2.5,
      due: NOW(),
      lastReviewed: null,
      lapses: 0,
      history: [],
    }
  );
}

function todayStr() {
  return new Date().toISOString().slice(0, 10);
}

export const useSrs = create<SrsState>()(
  persist(
    (set, get) => ({
      cards: {},
      stats: {
        totalReviewed: 0,
        correctCount: 0,
        streak: 0,
        bestStreak: 0,
        lastDay: null,
      },
      gameRecords: {},

      reviewCard: (id, answer) => {
        const state = get();
        const prev = ensureCard(state, id);
        const now = NOW();
        const correct = answer !== "again";

        let { reps, interval, ease, lapses } = prev;
        if (!correct) {
          reps = 0;
          interval = 0;
          lapses += 1;
          ease = Math.max(1.3, ease - 0.2);
        } else {
          reps += 1;
          if (reps === 1) interval = 1;
          else if (reps === 2) interval = 3;
          else interval = Math.round(interval * ease);

          if (answer === "hard") ease = Math.max(1.3, ease - 0.15);
          else if (answer === "easy") ease = Math.min(3.0, ease + 0.15);
        }

        const due = now + interval * DAY;
        const newCard: CardState = {
          id,
          reps,
          interval,
          ease,
          due,
          lastReviewed: now,
          lapses,
          history: [...prev.history, { t: now, correct }].slice(-30),
        };

        // actualizar stats
        const newStreak = correct ? state.stats.streak + 1 : 0;
        const today = todayStr();
        const dayChanged = state.stats.lastDay !== today;

        set({
          cards: { ...state.cards, [id]: newCard },
          stats: {
            totalReviewed: state.stats.totalReviewed + 1,
            correctCount: state.stats.correctCount + (correct ? 1 : 0),
            streak: newStreak,
            bestStreak: Math.max(state.stats.bestStreak, newStreak),
            lastDay: today,
          },
        });

        // si cambió el día, no reseteamos nada extra (la racha continúa solo si acertó)
        void dayChanged;
        return newCard;
      },

      resetCard: (id) => {
        const state = get();
        const cards = { ...state.cards };
        delete cards[id];
        set({ cards });
      },

      getCard: (id) => get().cards[id],

      getDueCards: (all) => {
        const now = NOW();
        const cards = get().cards;
        return all.filter((c) => {
          const st = cards[c.id];
          if (!st) return true;
          return st.due <= now;
        });
      },

      recordGame: (gameId, score) => {
        const state = get();
        const prev = state.gameRecords[gameId] ?? { best: 0, plays: 0 };
        set({
          gameRecords: {
            ...state.gameRecords,
            [gameId]: {
              best: Math.max(prev.best, score),
              plays: prev.plays + 1,
            },
          },
        });
      },

      resetAll: () => {
        set({
          cards: {},
          stats: {
            totalReviewed: 0,
            correctCount: 0,
            streak: 0,
            bestStreak: 0,
            lastDay: null,
          },
          gameRecords: {},
        });
      },
    }),
    {
      name: "ruso-srs-store",
      skipHydration: true,
    }
  )
);
