"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Flashcard } from "@/lib/russian-data";
import type { TrkiLevel } from "@/lib/trki-exams";
import type { KalinkaOutcome, KalinkaProgressEntry } from "@/lib/kalinka/types";

// Voz rusa elegida por defecto para TTS (Amazon Polly servida sin clave).
const DEFAULT_TTS_VOICE = "tatyana";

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

// ============================================================
//  ERRORES / MISTAKES — para active recall
// ============================================================
export interface Mistake {
  id: string;          // unique mistake id
  gameId: string;      // which game
  questionRu: string;  // the Russian question/prompt
  questionLang: string;// translation (es/en)
  userAnswer: string;  // what the user picked (wrong)
  correctAnswer: string;
  explanation: string;
  caseId?: string;     // related case if applicable
  sourceKey?: string;  // PDF provenance: "A1-A2|p42|ex17|i3"
  timestamp: number;
  reviewed: boolean;   // has the user re-practiced this mistake
  reviewCount: number; // how many times attempted in mistakes mode
}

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
  // toggle de traducciones (default OFF = false = subtítulos apagados)
  showTranslations: boolean;
  // modo de entrada: "options" (selección múltiple), "typing" (escribir) o "voice" (hablar)
  inputMode: "options" | "typing" | "voice";
  // errores registrados
  mistakes: Mistake[];
  // voz TTS seleccionada por el usuario (default "tatyana" — Amazon Polly, free)
  ttsVoice: string;
  // velocidad TTS seleccionada por el usuario (default 0.9 — lento para aprendizaje)
  ttsSpeed: number;

  // ====== SESIONES DE JUEGO PERSISTENTES ======
  // Permite al usuario navegar a otra sección sin perder el progreso
  // del juego que tenía en curso. Al volver, se restaura exactamente donde lo dejó.
  // memoryGameProgress: keyed by stageId
  memoryGameProgress: Record<number, {
    phraseIdx: number;
    phaseIdx: number;
    score: number;
    attempts: number;
    done: boolean;
  }>;
  // grammarGameProgress: single session (the user only plays one at a time)
  grammarGameProgress: {
    modeId: string | null;
    topicFilter: string | null;
    questionIds: string[];  // ordered list of question IDs being answered
    currentIdx: number;
    score: number;
    phase: "menu" | "playing" | "results";
  } | null;

  // ====== TRKI EXAM SESSION (сертификационный симулятор) ======
  // Sesión persistente del nuevo motor ТРКИ: permite reanudar un examen
  // iniciado (simulacro o entrenamiento) tras navegar a otra sección.
  trkiExamSession: {
    mode: "simulacro" | "training";
    level: TrkiLevel;
    variant: number;
    subtestIds: string[];          // IDs de субтестs en cola
    currentSubtestIdx: number;     // índice del субтест activo
    currentQIdx: number;           // índice de pregunta dentro del субтест aplanado
    answers: Record<string, string>; // questionId → opción seleccionada
    timeLeftSec: number | null;    // tiempo restante (simulacro); null = sin timer
    phase: "running" | "results";
    configVersion?: number;        // Fase 1 = 1; descarta sesiones del banco anterior
    itemIdsBySubtest?: string[][]; // IDs exactos de cada sesión, en orden
  } | null;

  // ====== TRKI TRAINING BLOCKS — progreso por bloques de 20 ======
  // Тренировка se entrega en bloques de 20 preguntas (no todo el banco de golpe).
  // Cada bloque es corto y se completa en una sentada → no necesita
  // autoguardado de posición. Aquí solo registramos qué bloques terminó
  // el usuario y su mejor %, para mostrar el progreso por bloques.
  // Key = `${level}:${variant}:${subtestId}` → { completed: number[], bestPct: Record<blockIdx, pct> }
  trkiTrainingBlocks: Record<string, {
    completed: number[];            // índices de bloques completados (0-based)
    bestPct: Record<number, number>; // blockIdx → mejor % obtenido
  }>;

  // ====== RED KALINKA — progreso trazable por sourceKey ======
  // attempted: se activa con cualquier respuesta; mastered: solo acierto
  // limpio en el primer intento sin revelar la respuesta (outcome "self" no
  // cuenta como dominio).
  kalinkaProgress: Record<string, KalinkaProgressEntry>;

  // ====== SPELLING GAME — tracking de palabras practicadas ======
  // Permite saber cuántas palabras únicas ha practicado el usuario
  // (no solo cuántas en esta sesión) y priorizar las NO practicadas.
  spellingStats: {
    practicedWordIds: string[];          // unique word IDs ever practiced
    wordAttempts: Record<string, number>; // wordId -> total times attempted
    wordCorrect: Record<string, number>;  // wordId -> times answered correctly
  };

  // ====== GENERIC GAME STATS — tracking para TODOS los minijuegos ======
  // Estructura idéntica a spellingStats pero aplicada a cada juego.
  // Permite: coverage % real, priorizar items no vistos, smart difficulty.
  // Key = gameId (sin prefijo "game-"): "vocab", "conjug", "fill", etc.
  gameStats: Record<string, {
    practicedItemIds: string[];
    itemAttempts: Record<string, number>;
    itemCorrect: Record<string, number>;
  }>;

  // ====== CURRICULUM / LECCIONES ======
  // Progreso por lección: actividades completadas + nota del mini-examen
  lessonProgress: Record<string, {
    completedActivities: string[]; // ["theory", "vocab", "game", "reading", "exercises", "exam"]
    examScore?: number;            // 0..100 (porcentaje del mini-examen)
    passed: boolean;               // true si examScore >= 80
    startedAt?: number;
    completedAt?: number;
  }>;

  // acciones
  reviewCard: (id: string, answer: ReviewAnswer) => CardState;
  resetCard: (id: string) => void;
  getCard: (id: string) => CardState | undefined;
  getDueCards: (all: Flashcard[]) => Flashcard[];
  recordGame: (gameId: string, score: number) => void;
  resetAll: () => void;
  // traducciones
  toggleTranslations: () => void;
  setShowTranslations: (v: boolean) => void;
  // modo de entrada
  toggleInputMode: () => void;
  setInputMode: (v: "options" | "typing" | "voice") => void;
  // TTS voz y velocidad
  setTtsVoice: (v: string) => void;
  setTtsSpeed: (s: number) => void;
  // Sesiones persistentes de juegos
  saveMemoryGameProgress: (stageId: number, progress: { phraseIdx: number; phaseIdx: number; score: number; attempts: number; done: boolean }) => void;
  clearMemoryGameProgress: (stageId: number) => void;
  saveGrammarGameProgress: (progress: { modeId: string | null; topicFilter: string | null; questionIds: string[]; currentIdx: number; score: number; phase: "menu" | "playing" | "results" }) => void;
  clearGrammarGameProgress: () => void;
  // TRKI exam session
  saveTrkiExamSession: (session: {
    mode: "simulacro" | "training";
    level: TrkiLevel;
    variant: number;
    subtestIds: string[];
    currentSubtestIdx: number;
    currentQIdx: number;
    answers: Record<string, string>;
    timeLeftSec: number | null;
    phase: "running" | "results";
    configVersion?: number;
    itemIdsBySubtest?: string[][];
  }) => void;
  clearTrkiExamSession: () => void;
  // TRKI training blocks — registrar bloque completado con su mejor %
  markTrainingBlockCompleted: (
    key: string,
    blockIdx: number,
    pct: number,
  ) => void;
  clearTrainingBlocks: (key: string) => void;
  // Spelling game — tracking de palabras practicadas
  recordSpellingAttempt: (wordId: string, correct: boolean) => void;
  clearSpellingStats: () => void;
  // Generic game stats — tracking para todos los minijuegos
  recordGameAttempt: (gameId: string, itemId: string, correct: boolean) => void;
  clearGameStats: (gameId: string) => void;
  // Red Kalinka — progreso trazable por sourceKey
  recordKalinkaAttempt: (sourceKey: string, outcome: KalinkaOutcome, firstTryClean?: boolean) => void;
  resetKalinkaProgress: () => void;
  // errores
  recordMistake: (m: Omit<Mistake, "id" | "timestamp" | "reviewed" | "reviewCount">) => void;
  markMistakeReviewed: (id: string, correct: boolean) => void;
  clearMistakes: () => void;
  clearReviewedMistakes: () => void;
  // lecciones
  completeLessonActivity: (lessonId: string, activity: string) => void;
  setLessonExamScore: (lessonId: string, scorePct: number, passThreshold: number) => void;
  isLessonUnlocked: (lessonId: string, allLessonIds: string[]) => boolean;
  resetCurriculum: () => void;
  // exportar/importar progreso (backup)
  exportProgress: () => string;
  importProgress: (json: string) => boolean;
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
      showTranslations: false,
      inputMode: "options",
      mistakes: [],
      lessonProgress: {},
      kalinkaProgress: {},
      ttsVoice: DEFAULT_TTS_VOICE,
      ttsSpeed: 0.9,
      memoryGameProgress: {},
      grammarGameProgress: null,
      trkiExamSession: null,
      trkiTrainingBlocks: {},
      spellingStats: {
        practicedWordIds: [],
        wordAttempts: {},
        wordCorrect: {},
      },
      gameStats: {},

      // Red Kalinka — progreso trazable por sourceKey
      recordKalinkaAttempt: (sourceKey, outcome, firstTryClean) => {
        const state = get();
        const prev = state.kalinkaProgress[sourceKey];
        const attempts = (prev?.attempts ?? 0) + 1;
        const wasFirstTry = (prev?.attempts ?? 0) === 0;
        const mastered =
          outcome === "correct" && wasFirstTry && firstTryClean === true;
        const entry: KalinkaProgressEntry = {
          sourceKey,
          attempts,
          attempted: true,
          mastered: mastered || prev?.mastered === true,
          lastOutcome: outcome,
          updatedAt: NOW(),
        };
        set({
          kalinkaProgress: { ...state.kalinkaProgress, [sourceKey]: entry },
        });
      },

      resetKalinkaProgress: () => {
        set({ kalinkaProgress: {} });
      },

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

      // traducciones (default OFF)
      toggleTranslations: () => set((s) => ({ showTranslations: !s.showTranslations })),
      setShowTranslations: (v) => set({ showTranslations: v }),
      // modo de entrada
      toggleInputMode: () => set((s) => ({
        inputMode: s.inputMode === "options" ? "typing" : s.inputMode === "typing" ? "voice" : "options",
      })),
      setInputMode: (v) => set({ inputMode: v }),
      // TTS settings
      setTtsVoice: (v) => set({ ttsVoice: v }),
      setTtsSpeed: (s) => set({ ttsSpeed: Math.max(0.1, Math.min(3.0, s)) }),
      // Persistent game sessions
      saveMemoryGameProgress: (stageId, progress) => {
        const state = get();
        set({
          memoryGameProgress: {
            ...state.memoryGameProgress,
            [stageId]: progress,
          },
        });
      },
      clearMemoryGameProgress: (stageId) => {
        const state = get();
        const next = { ...state.memoryGameProgress };
        delete next[stageId];
        set({ memoryGameProgress: next });
      },
      saveGrammarGameProgress: (progress) => set({ grammarGameProgress: progress }),
      clearGrammarGameProgress: () => set({ grammarGameProgress: null }),
      saveTrkiExamSession: (session) => set({ trkiExamSession: session }),
      clearTrkiExamSession: () => set({ trkiExamSession: null }),
      // TRKI training blocks — registrar bloque completado
      markTrainingBlockCompleted: (key, blockIdx, pct) => {
        const state = get();
        const prev = state.trkiTrainingBlocks[key] ?? { completed: [], bestPct: {} };
        const completed = prev.completed.includes(blockIdx)
          ? prev.completed
          : [...prev.completed, blockIdx];
        const prevBest = prev.bestPct[blockIdx] ?? -1;
        const bestPct = {
          ...prev.bestPct,
          [blockIdx]: Math.max(prevBest, pct),
        };
        set({
          trkiTrainingBlocks: {
            ...state.trkiTrainingBlocks,
            [key]: { completed, bestPct },
          },
        });
      },
      clearTrainingBlocks: (key) => {
        const state = get();
        const next = { ...state.trkiTrainingBlocks };
        delete next[key];
        set({ trkiTrainingBlocks: next });
      },
      // Spelling game — track practiced words
      recordSpellingAttempt: (wordId, correct) => {
        const state = get();
        const prev = state.spellingStats;
        const alreadyPracticed = prev.practicedWordIds.includes(wordId);
        const newPracticed = alreadyPracticed
          ? prev.practicedWordIds
          : [...prev.practicedWordIds, wordId];
        const newAttempts = {
          ...prev.wordAttempts,
          [wordId]: (prev.wordAttempts[wordId] ?? 0) + 1,
        };
        const newCorrect = correct
          ? {
              ...prev.wordCorrect,
              [wordId]: (prev.wordCorrect[wordId] ?? 0) + 1,
            }
          : prev.wordCorrect;
        set({
          spellingStats: {
            practicedWordIds: newPracticed,
            wordAttempts: newAttempts,
            wordCorrect: newCorrect,
          },
        });
      },
      clearSpellingStats: () =>
        set({
          spellingStats: {
            practicedWordIds: [],
            wordAttempts: {},
            wordCorrect: {},
          },
        }),
      // Generic game stats — track practiced items per game
      recordGameAttempt: (gameId, itemId, correct) => {
        const state = get();
        const prev = state.gameStats[gameId] ?? {
          practicedItemIds: [],
          itemAttempts: {},
          itemCorrect: {},
        };
        const alreadyPracticed = prev.practicedItemIds.includes(itemId);
        const newPracticed = alreadyPracticed
          ? prev.practicedItemIds
          : [...prev.practicedItemIds, itemId];
        const newAttempts = {
          ...prev.itemAttempts,
          [itemId]: (prev.itemAttempts[itemId] ?? 0) + 1,
        };
        const newCorrect = correct
          ? {
              ...prev.itemCorrect,
              [itemId]: (prev.itemCorrect[itemId] ?? 0) + 1,
            }
          : prev.itemCorrect;
        set({
          gameStats: {
            ...state.gameStats,
            [gameId]: {
              practicedItemIds: newPracticed,
              itemAttempts: newAttempts,
              itemCorrect: newCorrect,
            },
          },
        });
      },
      clearGameStats: (gameId) => {
        const state = get();
        const next = { ...state.gameStats };
        delete next[gameId];
        set({ gameStats: next });
      },

      // errores / mistakes
      recordMistake: (m) => {
        const state = get();
        const existing = state.mistakes.find(
          (mk) => mk.gameId === m.gameId &&
                  mk.questionRu === m.questionRu &&
                  mk.correctAnswer === m.correctAnswer &&
                  !mk.reviewed
        );
        if (existing) return;
        const mistake: Mistake = {
          ...m,
          id: `mk-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
          timestamp: Date.now(),
          reviewed: false,
          reviewCount: 0,
        };
        const updated = [mistake, ...state.mistakes].slice(0, 200);
        set({ mistakes: updated });
      },

      markMistakeReviewed: (id, correct) => {
        const state = get();
        set({
          mistakes: state.mistakes.map((mk) =>
            mk.id === id
              ? { ...mk, reviewed: correct, reviewCount: mk.reviewCount + 1 }
              : mk
          ),
        });
      },

      clearMistakes: () => set({ mistakes: [] }),

      clearReviewedMistakes: () => {
        const state = get();
        set({ mistakes: state.mistakes.filter((mk) => !mk.reviewed) });
      },

      // ====== CURRICULUM / LECCIONES ======
      completeLessonActivity: (lessonId, activity) => {
        const state = get();
        const prev = state.lessonProgress[lessonId] ?? {
          completedActivities: [],
          passed: false,
          startedAt: NOW(),
        };
        if (prev.completedActivities.includes(activity)) return;
        set({
          lessonProgress: {
            ...state.lessonProgress,
            [lessonId]: {
              ...prev,
              completedActivities: [...prev.completedActivities, activity],
              startedAt: prev.startedAt ?? NOW(),
            },
          },
        });
      },

      setLessonExamScore: (lessonId, scorePct, passThreshold) => {
        const state = get();
        const prev = state.lessonProgress[lessonId] ?? {
          completedActivities: [],
          passed: false,
          startedAt: NOW(),
        };
        const passed = scorePct >= passThreshold;
        const allActivities = Array.from(new Set([...prev.completedActivities, "exam"]));
        set({
          lessonProgress: {
            ...state.lessonProgress,
            [lessonId]: {
              ...prev,
              completedActivities: allActivities,
              examScore: scorePct,
              passed,
              completedAt: passed ? NOW() : prev.completedAt,
            },
          },
        });
      },

      isLessonUnlocked: (lessonId, allLessonIds) => {
        const state = get();
        const idx = allLessonIds.indexOf(lessonId);
        if (idx <= 0) return true; // primera lección siempre desbloqueada
        const prevId = allLessonIds[idx - 1];
        const prev = state.lessonProgress[prevId];
        return !!prev && prev.passed;
      },

      resetCurriculum: () => {
        const state = get();
        set({ lessonProgress: {} });
        void state;
      },

      // Exportar progreso como JSON
      exportProgress: () => {
        const state = get();
        const data = {
          version: 2,
          exportedAt: new Date().toISOString(),
          cards: state.cards,
          stats: state.stats,
          gameRecords: state.gameRecords,
          mistakes: state.mistakes,
          lessonProgress: state.lessonProgress,
          kalinkaProgress: state.kalinkaProgress,
          showTranslations: state.showTranslations,
          inputMode: state.inputMode,
          ttsVoice: state.ttsVoice,
          ttsSpeed: state.ttsSpeed,
          memoryGameProgress: state.memoryGameProgress,
          grammarGameProgress: state.grammarGameProgress,
          trkiExamSession: state.trkiExamSession,
          trkiTrainingBlocks: state.trkiTrainingBlocks,
          spellingStats: state.spellingStats,
          gameStats: state.gameStats,
        };
        return JSON.stringify(data, null, 2);
      },

      // Importar progreso desde JSON
      importProgress: (json) => {
        try {
          const data = JSON.parse(json);
          if (!data || typeof data !== "object") return false;
          set({
            cards: data.cards ?? {},
            stats: data.stats ?? {
              totalReviewed: 0, correctCount: 0, streak: 0, bestStreak: 0, lastDay: null,
            },
            gameRecords: data.gameRecords ?? {},
            mistakes: data.mistakes ?? [],
            lessonProgress: data.lessonProgress ?? {},
            kalinkaProgress: data.kalinkaProgress ?? {},
            showTranslations: data.showTranslations ?? false,
            inputMode: data.inputMode ?? "options",
            ttsVoice: data.ttsVoice ?? DEFAULT_TTS_VOICE,
            ttsSpeed: data.ttsSpeed ?? 0.9,
            memoryGameProgress: data.memoryGameProgress ?? {},
            grammarGameProgress: data.grammarGameProgress ?? null,
            trkiExamSession: data.trkiExamSession ?? null,
            trkiTrainingBlocks: data.trkiTrainingBlocks ?? {},
            spellingStats: data.spellingStats ?? {
              practicedWordIds: [],
              wordAttempts: {},
              wordCorrect: {},
            },
            gameStats: data.gameStats ?? {},
          });
          return true;
        } catch {
          return false;
        }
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
          mistakes: [],
          lessonProgress: {},
          kalinkaProgress: {},
          ttsVoice: DEFAULT_TTS_VOICE,
          ttsSpeed: 0.9,
          memoryGameProgress: {},
          grammarGameProgress: null,
          trkiExamSession: null,
          trkiTrainingBlocks: {},
          spellingStats: {
            practicedWordIds: [],
            wordAttempts: {},
            wordCorrect: {},
          },
          gameStats: {},
        });
      },
    }),
    {
      name: "ruso-srs-store",
      version: 1,
      skipHydration: true,
      // La versión anterior guardaba Google como valor por defecto. Al
      // rehidratar, migramos ese valor heredado (y los antiguos browser:)
      // a Tatyana; cualquier otra voz elegida explícitamente se conserva.
      migrate: (persistedState) => {
        const state = (persistedState ?? {}) as Partial<SrsState>;
        const voice = state.ttsVoice;
        if (!voice || voice === "google" || voice.startsWith("browser:")) {
          return { ...state, ttsVoice: DEFAULT_TTS_VOICE };
        }
        return state;
      },
    }
  )
);
