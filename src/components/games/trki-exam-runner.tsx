"use client";

import { useState, useEffect, useRef, useMemo } from "react";
import {
  GraduationCap,
  Trophy,
  Clock,
  CheckCircle2,
  XCircle,
  ArrowRight,
  ArrowLeft,
  Award,
  BookOpen,
  ListChecks,
  Lock,
  Sparkles,
  Timer,
  PlayCircle,
  Shuffle,
  Layers,
  Palette,
  Wind,
  Repeat,
  Users,
  MapPin,
  Type,
  ArrowLeftRight,
  Flame,
  MessageCircle,
  Megaphone,
  Lightbulb,
  FileText,
  Headphones,
  RotateCcw,
  Volume2,
  ChevronDown,
} from "lucide-react";
import { useTTS } from "@/hooks/use-tts";
import { VoiceInput } from "@/components/shared/voice-input";
import { PlayButton } from "@/components/shared/play-button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useSrs } from "@/lib/store";
import { useLang, t } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import {
  TRKI_LEVELS,
  getTrkiLevel,
  availableSubtests,
  subtestQuestionCount,
  flattenSubtest,
  samplePool,
  shuffledPool,
  buildSimulacroSession,
  chunkPool,
  getBlockCount,
  blockRangeLabel,
  TRAINING_BLOCK_SIZE,
  deriveTopic,
  deriveBlockTopics,
  readingModuleQuestions,
  READING_MODULES,
  type ReadingModule,
  groupTextUnits,
  type TextUnit,
  type TrkiLevel,
  type TrkiSubtest,
  type TrkiQuestion,
  type TrkiTopic,
} from "@/lib/trki-exams";

// Кириллические метки вариантов (как в официальной матрице ТРКИ).
const CYR_LABELS = ["А", "Б", "В", "Г", "Д", "Е"];

// Versión del contrato del simulacro oficial (Fase 1). Cambia cuando
// cambian cuotas, IDs o composición: las sesiones antiguas se descartan.
const TRKI_SESSION_CONFIG_VERSION = 1;

// Mapa de iconos por tema (deriveTopic devuelve el nombre; aquí lo resolvemos).
const TOPIC_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Layers,
  Palette,
  Wind,
  "MessageCircleQuestion": Sparkles,
  GraduationCap,
  Repeat,
  ArrowLeftRight,
  Clock,
  Users,
  MapPin,
  Type,
  BookOpen,
  Sparkles,
  MessageCircle,
  Megaphone,
  Lightbulb,
  FileText,
  "Headphones": Headphones,
  "Volume2": Volume2,
};

function TopicBadge({ topic, lang }: { topic: TrkiTopic; lang: "es" | "en" }) {
  const Icon = TOPIC_ICONS[topic.icon] ?? BookOpen;
  return (
    <span className="inline-flex items-center gap-1.5 rounded-md border border-sky-500/25 bg-sky-500/10 px-2 py-0.5 text-[10px] font-medium text-sky-200">
      <Icon className="h-3 w-3" />
      {lang === "es" ? topic.es : topic.en}
    </span>
  );
}

type Phase = "menu" | "running" | "results" | "review";
type Mode = "simulacro" | "training";

// Вопрос с перемешанным порядком опций для текущей сессии.
interface SessionQuestion extends TrkiQuestion {
  shuffledOptions: string[];
}

function shuffleArr<T>(arr: T[]): T[] {
  const c = [...arr];
  for (let i = c.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [c[i], c[j]] = [c[j], c[i]];
  }
  return c;
}

function fmtClock(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

// Построить сессию вопросов для субтеста:
//  Симулакро → Variante 2 oficial, cuotas por parte y orden del PDF (Fase 1).
//  Тренировка → banco etiquetado, orden de partes estable.
function buildSession(
  subtest: TrkiSubtest,
  mode: Mode,
  excludeIds: string[] = [],
): SessionQuestion[] {
  const base =
    mode === "simulacro"
      ? buildSimulacroSession(subtest, excludeIds)
      : shuffledPool(subtest.pool ?? flattenSubtest(subtest).map((f) => ({ ...f })));
  return base.map((q) => ({ ...q, shuffledOptions: shuffleArr(q.options) }));
}

// Выделение пропуска «___» в контексте вопроса.
function renderContext(sentence: string) {
  const parts: React.ReactNode[] = [];
  const re = /___/g;
  let last = 0;
  let key = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(sentence)) !== null) {
    if (m.index > last) parts.push(<span key={key++}>{sentence.slice(last, m.index)}</span>);
    parts.push(
      <span
        key={key++}
        className="inline-block min-w-[3.5rem] mx-1 border-b-2 border-amber-500/70 text-amber-400 text-center align-middle font-mono"
      >
        &nbsp;
      </span>
    );
    last = re.lastIndex;
  }
  if (last < sentence.length) parts.push(<span key={key++}>{sentence.slice(last)}</span>);
  return <>{parts}</>;
}

// ============================================================
//  ListeningPlayer — reproductor TTS para el субтест «Аудирование».
//  Reproduce el `passage` (texto ruso) por TTS al cargar la pregunta
//  y ofrece botones Escuchar / Repetir. El texto NO se muestra
//  durante el test (solo audio), como en el ТРКИ oficial.
// ============================================================
function ListeningPlayer({ text, lang }: { text: string; lang: "es" | "en" }) {
  const { play, stop, loading, error } = useTTS();
  const [attempted, setAttempted] = useState(false);

  // Auto-reproducir al montar / al cambiar el texto. El navegador
  // puede bloquear el autoplay hasta el primer gesto del usuario;
  // el botón «Escuchar» cubre ese caso.
  useEffect(() => {
    setAttempted(false);
    let active = true;
    play(text).finally(() => {
      if (active) setAttempted(true);
    });
    return () => {
      active = false;
      stop();
    };
  }, [text, play, stop]);

  return (
    <div className="rounded-lg glass-strong border border-sky-500/20 p-4 space-y-3">
      <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-label text-sky-300/80">
        <Headphones className="h-3 w-3" />
        {lang === "es" ? "Аудио · Escucha" : "Audio · Listen"}
      </div>
      <div className="flex items-center gap-2 flex-wrap">
        <button
          type="button"
          onClick={() => play(text)}
          disabled={loading}
          className={cn(
            "inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-all",
            "bg-sky-500/15 border border-sky-500/40 text-sky-100 hover:bg-sky-500/25 hover:border-sky-500/60",
            "disabled:opacity-60 disabled:cursor-wait"
          )}
        >
          {loading ? (
            <RotateCcw className="h-4 w-4 animate-spin" />
          ) : (
            <PlayCircle className="h-4 w-4" />
          )}
          {loading
            ? lang === "es" ? "Cargando…" : "Loading…"
            : lang === "es" ? "Escuchar" : "Listen"}
        </button>
        <button
          type="button"
          onClick={() => play(text)}
          disabled={loading}
          className={cn(
            "inline-flex items-center gap-1.5 rounded-lg px-3 py-2.5 text-sm font-medium transition-all",
            "bg-white/[0.04] border border-white/10 text-zinc-200 hover:bg-white/[0.08] hover:border-amber-500/30 hover:text-amber-300",
            "disabled:opacity-50"
          )}
        >
          <RotateCcw className="h-3.5 w-3.5" />
          {lang === "es" ? "Repetir" : "Replay"}
        </button>
        {attempted && !loading && !error && (
          <span className="text-[11px] text-zinc-500">
            {lang === "es"
              ? "Puedes repetir el audio cuantas veces quieras."
              : "You can replay the audio as many times as you need."}
          </span>
        )}
      </div>
      {error && (
        <p className="text-[11px] text-rose-300/80">
          {error === "AUTOPLAY_BLOCKED"
            ? lang === "es"
              ? "El navegador bloqueó la reproducción automática. Pulsa «Escuchar» para oírlo."
              : "The browser blocked autoplay. Press «Listen» to hear it."
            : lang === "es"
              ? "No se pudo generar el audio. Pulsa «Escuchar» para reintentar."
              : "Couldn't generate audio. Press «Listen» to retry."}
        </p>
      )}
    </div>
  );
}

export function TrkiExamRunner({ initialLevel = "A1" }: { initialLevel?: TrkiLevel }) {
  const { lang } = useLang();
  const {
    recordGame,
    recordMistake,
    showTranslations,
    trkiExamSession,
    saveTrkiExamSession,
    clearTrkiExamSession,
    trkiTrainingBlocks,
    markTrainingBlockCompleted,
    gameStats,
    recordGameAttempt,
  } = useSrs();

  // Preguntas del banco que el usuario ya ha visto/estudiado (gameStats "trki").
  const studiedIds = useMemo(
    () => new Set(gameStats.trki?.practicedItemIds ?? []),
    [gameStats],
  );
  function markStudied(questionId: string, correct: boolean) {
    recordGameAttempt("trki", questionId, correct);
  }

  const [phase, setPhase] = useState<Phase>("menu");
  const [mode, setMode] = useState<Mode>("simulacro");
  const [level, setLevel] = useState<TrkiLevel>(initialLevel);
  const [variant, setVariant] = useState<number>(2);
  const [queue, setQueue] = useState<TrkiSubtest[]>([]);
  const [sessions, setSessions] = useState<SessionQuestion[][]>([]);
  const [curSt, setCurSt] = useState(0);
  const [curQ, setCurQ] = useState(0);
  // Sub-módulo de Чтение en ejecución (null = flujo estándar). Solo
  // "texts" activa el split-view; "ads"/"dialogues" usan el running phase.
  const [readingModule, setReadingModule] = useState<ReadingModule | null>(null);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [timeLeft, setTimeLeft] = useState<number | null>(null);
  const [trainingFeedback, setTrainingFeedback] = useState<"correct" | "incorrect" | null>(null);
  const [hasResume, setHasResume] = useState(false);
  const [resumeNotice, setResumeNotice] = useState<string | null>(null);
  const [wrongCount, setWrongCount] = useState(0);
  // Métricas positivas en vivo (Тренировка): aciertos y racha actual.
  const [correctCount, setCorrectCount] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  // Bloque de Тренировка activo (0-based). -1 = no hay bloque (simulacro).
  const [trainingBlockIdx, setTrainingBlockIdx] = useState<number>(-1);
  // UI del menú: texto legal plegado y matriz de respuestas desplegable.
  const [showMenuDetails, setShowMenuDetails] = useState(false);
  const [showMatrix, setShowMatrix] = useState(false);

  // Accesos directos del menú: al cambiar el nivel solicitado volvemos al
  // menú de ese nivel (el `key` del componente también fuerza el remontaje).
  useEffect(() => {
    setLevel(initialLevel);
    setPhase("menu");
  }, [initialLevel]);

  // La matriz se cierra al cambiar de fase (evita quedar abierta al terminar).
  useEffect(() => {
    setShowMatrix(false);
  }, [phase]);

  const lv = getTrkiLevel(level);
  const currentSubtest = queue[curSt];
  const currentSession = sessions[curSt] ?? [];
  const q = currentSession[curQ];

  // ----- ВОССТАНОВЛЕНИЕ СЕССИИ -----
  // Solo Симулакро tiene autoguardado persistente; Тренировка se entrega en
  // bloques cortos de 20 y no guarda posición (cada bloque se reinicia al salir).
  useEffect(() => {
    if (trkiExamSession && trkiExamSession.mode === "simulacro") setHasResume(true);
  }, []);

  // ----- ПИСЬМО: estado del workspace (borrador + revelar modelo) -----
  const [writingDraft, setWritingDraft] = useState("");
  const [showModel, setShowModel] = useState(false);
  // Reset al cambiar de pregunta (borrador + modelo revelado).
  useEffect(() => {
    setWritingDraft("");
    setShowModel(false);
  }, [q?.id]);

  // ----- ПЕРСИСТЕНЦИЯ (solo Симулакро) -----
  // Тренировка NO autoguarda: los bloques de 20 son cortos y se completan
  // en una sentada; al salir y volver, el bloque se reinicia (intención del
  // usuario: evitar el bug de re-barajado que perdía la posición).
  useEffect(() => {
    if (phase === "running" && mode === "simulacro" && queue.length > 0) {
      saveTrkiExamSession({
        mode,
        level,
        variant,
        subtestIds: queue.map((s) => s.id),
        currentSubtestIdx: curSt,
        currentQIdx: curQ,
        answers,
        timeLeftSec: timeLeft,
        phase: "running",
        configVersion: TRKI_SESSION_CONFIG_VERSION,
        itemIdsBySubtest: sessions.map((sess) => sess.map((qq) => qq.id)),
      });
    }
  }, [phase, mode, level, variant, queue, sessions, curSt, curQ, answers, timeLeft, saveTrkiExamSession]);

  // ----- ТАЙМЕР (Симулакро) -----
  useEffect(() => {
    if (phase !== "running" || mode !== "simulacro" || timeLeft === null || timeLeft <= 0) return;
    const id = setTimeout(() => setTimeLeft((tt) => (tt === null ? null : tt - 1)), 1000);
    return () => clearTimeout(id);
  }, [phase, mode, timeLeft]);

  const finishRef = useRef<() => void>(() => {});
  // ids de la última muestra de «Симулакро» → el siguiente intento los evita
  // (variedad real, sin repetir las preguntas que acabas de ver).
  const lastSimulacroIds = useRef<string[]>([]);
  finishRef.current = () => {
    setPhase("results");
    clearTrkiExamSession();
  };
  useEffect(() => {
    if (phase === "running" && mode === "simulacro" && timeLeft === 0) {
      finishRef.current();
    }
  }, [timeLeft, phase, mode]);

  // ----- ATAJOS DE TECLADO (Тренировка) -----
  // 1-4 / А-Г → seleccionar opción; Enter → Comprobar (si no respondida)
  // o Continuar (si ya hay feedback). Hace el ritmo mucho más fluido.
  useEffect(() => {
    if (phase !== "running" || mode !== "training") return;
    function onKey(e: KeyboardEvent) {
      // No interferir si el foco está en un input/textarea.
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (!q) return;
      const opts = q.shuffledOptions;
      // Dígitos 1-9 o letras cirílicas/latinas А-Д / A-D → índice de opción.
      const map: Record<string, number> = {
        "1": 0, "2": 1, "3": 2, "4": 3, "5": 4, "6": 5,
        а: 0, б: 1, в: 2, г: 3, д: 4, е: 5,
        a: 0, b: 1, c: 2, d: 3, e: 4, f: 5,
      };
      const k = e.key.toLowerCase();
      if (map[k] !== undefined) {
        const idx = map[k];
        if (idx < opts.length && !trainingFeedback) {
          e.preventDefault();
          selectOption(opts[idx]);
        }
        return;
      }
      if (e.key === "Enter") {
        e.preventDefault();
        if (trainingFeedback) {
          nextQuestion();
        } else if (answers[q.id]) {
          checkTraining();
        }
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  // ----- ЗАПИСЬ РЕКОРДА + BLOQUE COMPLETADO -----
  useEffect(() => {
    if (phase === "results" && sessions.length > 0) {
      const { pct } = totalScore();
      recordGame("grammar-exam", pct);
      // Тренировка: registrar el bloque completado con su mejor %.
      if (mode === "training" && trainingBlockIdx >= 0 && queue[0]) {
        const key = `${level}:${variant}:${queue[0].id}`;
        markTrainingBlockCompleted(key, trainingBlockIdx, pct);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);

  // ============================================================
  //  ДЕЙСТВИЯ
  // ============================================================
  function startSimulacro(l: TrkiLevel, v: number) {
    const subs = availableSubtests(l, v);
    if (subs.length === 0) return;
    clearTrkiExamSession();
    setHasResume(false);
    setMode("simulacro");
    setReadingModule(null);
    setLevel(l);
    setVariant(v);
    setQueue(subs);
    const built = subs.map((s) => buildSession(s, "simulacro", lastSimulacroIds.current));
    lastSimulacroIds.current = built.flatMap((sess) => sess.map((qq) => qq.id));
    setSessions(built);
    setCurSt(0);
    setCurQ(0);
    setAnswers({});
    setTrainingFeedback(null);
    setWrongCount(0);
    const totalMin = subs.reduce((n, s) => n + s.timeLimitMin, 0);
    setTimeLeft(totalMin * 60);
    setPhase("running");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Construye una sesión de Тренировка para un BLOQUE concreto (20 preg.).
  // Pertenencia estable (chunkPool slice determinista) + orden y opciones
  // barajados (variedad por intento sin perder referencia del bloque).
  function buildBlockSession(subtest: TrkiSubtest, blockIdx: number): SessionQuestion[] {
    const pool: TrkiQuestion[] = subtest.pool ?? flattenSubtest(subtest).map((f) => ({ ...f }));
    const chunk = chunkPool(pool, blockIdx);
    const shuffled = samplePool(chunk, chunk.length); // baraja orden dentro del bloque
    return shuffled.map((q) => ({ ...q, shuffledOptions: shuffleArr(q.options) }));
  }

  function startTraining(l: TrkiLevel, v: number, subtest: TrkiSubtest, blockIdx: number) {
    // No tocamos trkiExamSession: un Симулакро guardado debe poder reanudarse.
    setHasResume(false);
    setMode("training");
    setReadingModule(null);
    setLevel(l);
    setVariant(v);
    setQueue([subtest]);
    setSessions([buildBlockSession(subtest, blockIdx)]);
    setTrainingBlockIdx(blockIdx);
    setCurSt(0);
    setCurQ(0);
    setAnswers({});
    setTrainingFeedback(null);
    setWrongCount(0);
    setCorrectCount(0);
    setStreak(0);
    setBestStreak(0);
    setTimeLeft(null);
    setPhase("running");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ---------- Чтение: sub-módulos ----------
  // Construye una sesión de Тренировка con SOLO las preguntas de un módulo
  // de lectura (dialogues / ads / texts), barajando orden y opciones.
  function buildReadingModuleSession(subtest: TrkiSubtest, module: ReadingModule): SessionQuestion[] {
    const qs = readingModuleQuestions(subtest, module);
    const shuffled = samplePool(qs, qs.length);
    return shuffled.map((q) => ({ ...q, shuffledOptions: shuffleArr(q.options) }));
  }

  function startReadingModule(l: TrkiLevel, v: number, subtest: TrkiSubtest, module: ReadingModule) {
    setHasResume(false);
    setMode("training");
    setReadingModule(module);
    setLevel(l);
    setVariant(v);
    setQueue([subtest]);
    setSessions([buildReadingModuleSession(subtest, module)]);
    setTrainingBlockIdx(-1); // sin progreso de bloque: sesión única por módulo
    setCurSt(0);
    setCurQ(0);
    setAnswers({});
    setTrainingFeedback(null);
    setWrongCount(0);
    setCorrectCount(0);
    setStreak(0);
    setBestStreak(0);
    setTimeLeft(null);
    setPhase("running");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Симулакро Чтение: solo el субтест de lectura, muestra oficial (40 min).
  function startReadingSimulacro(l: TrkiLevel, v: number, subtest: TrkiSubtest) {
    clearTrkiExamSession();
    setHasResume(false);
    setMode("simulacro");
    setReadingModule(null);
    setLevel(l);
    setVariant(v);
    setQueue([subtest]);
    const built = [buildSession(subtest, "simulacro", lastSimulacroIds.current)];
    lastSimulacroIds.current = built.flatMap((sess) => sess.map((qq) => qq.id));
    setSessions(built);
    setCurSt(0);
    setCurQ(0);
    setAnswers({});
    setTrainingFeedback(null);
    setWrongCount(0);
    setTimeLeft(subtest.timeLimitMin * 60);
    setPhase("running");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function resumeSession() {
    if (!trkiExamSession) return;
    const s = trkiExamSession;
    const subs = availableSubtests(s.level, s.variant).filter((st) => s.subtestIds.includes(st.id));
    const discard = (msg: string) => {
      clearTrkiExamSession();
      setHasResume(false);
      setResumeNotice(msg);
    };
    if (subs.length === 0) {
      discard(lang === "es"
        ? "La sesión guardada ya no es compatible. Se descartó; empieza un simulacro nuevo."
        : "The saved session is no longer compatible. It was discarded; start a new simulacro.");
      return;
    }
    const ids = s.itemIdsBySubtest;
    if (s.configVersion !== TRKI_SESSION_CONFIG_VERSION || !ids || ids.length !== subs.length) {
      discard(lang === "es"
        ? "La sesión guardada pertenece al banco anterior. Se descartó; empieza un simulacro nuevo."
        : "The saved session belongs to the old bank. It was discarded; start a new simulacro.");
      return;
    }
    // Reconstruye la MISMA sesión: ids guardados en orden, opciones barajadas de nuevo.
    const byId = new Map(
      subs.flatMap((sub) => sub.pool ?? flattenSubtest(sub).map((f) => ({ ...f })))
        .map((qq) => [qq.id, qq] as const),
    );
    const rebuilt = ids.map((list) =>
      list
        .map((id) => byId.get(id))
        .filter((qq): qq is TrkiQuestion => Boolean(qq))
        .map((qq) => ({ ...qq, shuffledOptions: shuffleArr(qq.options) })),
    );
    if (rebuilt.some((sess, i) => sess.length !== ids[i].length)) {
      discard(lang === "es"
        ? "Faltan preguntas de la sesión guardada. Se descartó; empieza un simulacro nuevo."
        : "Some questions from the saved session are missing. It was discarded; start a new simulacro.");
      return;
    }
    setResumeNotice(null);
    setMode(s.mode);
    setReadingModule(null);
    setLevel(s.level);
    setVariant(s.variant);
    setQueue(subs);
    setSessions(rebuilt);
    setCurSt(Math.min(s.currentSubtestIdx, subs.length - 1));
    setCurQ(Math.min(s.currentQIdx, Math.max(0, rebuilt[Math.min(s.currentSubtestIdx, subs.length - 1)].length - 1)));
    setAnswers(s.answers);
    setTimeLeft(s.timeLeftSec);
    setTrainingFeedback(null);
    setHasResume(false);
    setPhase(s.phase === "results" ? "results" : "running");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function discardSession() {
    clearTrkiExamSession();
    setHasResume(false);
  }

  function selectOption(opt: string) {
    if (!q) return;
    if (mode === "training" && trainingFeedback) return;
    setAnswers((a) => ({ ...a, [q.id]: opt }));
    // Toda respuesta (también en simulacro) pasa a formar parte del banco estudiado.
    markStudied(q.id, opt === q.answer);
  }

  // ПИСЬМО — autoevaluación: el usuario compara su texto con el modelo
  // (образец) y marca si lo logró. "Bien" → answers[q.id] = q.answer
  // (→ scoring lo cuenta correcto); "Mal" → su texto (→ incorrecto).
  // Reusa el scoring sin tocar totalScore/checkTraining.
  function markWriting(correct: boolean) {
    if (!q) return;
    if (mode === "training" && trainingFeedback) return;
    const val = correct ? q.answer : (writingDraft || "__no__");
    setAnswers((a) => ({ ...a, [q.id]: val }));
    markStudied(q.id, correct);
    if (mode !== "training") return;
    setTrainingFeedback(correct ? "correct" : "incorrect");
    if (correct) {
      setCorrectCount((c) => c + 1);
      setStreak((s) => {
        const ns = s + 1;
        setBestStreak((b) => Math.max(b, ns));
        return ns;
      });
    } else {
      setWrongCount((c) => c + 1);
      setStreak(0);
      recordMistake({
        gameId: "grammar-exam",
        questionRu: q.context,
        questionLang: lang === "es" ? q.contextEs : q.contextEn,
        userAnswer: writingDraft,
        correctAnswer: q.answer,
        explanation: lang === "es" ? q.explanation : q.explanationEn,
        caseId: "trki-" + level.toLowerCase(),
      });
    }
  }

  // ГОВОРЕНИЕ — VoiceInput transcribe y compara con q.answer (frase
  // objetivo). onResult(transcript, isCorrect) → marca como selectOption.
  function onVoiceResult(transcript: string, isCorrect: boolean) {
    if (!q) return;
    if (mode === "training" && trainingFeedback) return;
    const val = isCorrect ? q.answer : transcript;
    setAnswers((a) => ({ ...a, [q.id]: val }));
    markStudied(q.id, isCorrect);
    if (mode !== "training") return;
    setTrainingFeedback(isCorrect ? "correct" : "incorrect");
    if (isCorrect) {
      setCorrectCount((c) => c + 1);
      setStreak((s) => {
        const ns = s + 1;
        setBestStreak((b) => Math.max(b, ns));
        return ns;
      });
    } else {
      setWrongCount((c) => c + 1);
      setStreak(0);
      recordMistake({
        gameId: "grammar-exam",
        questionRu: q.context,
        questionLang: lang === "es" ? q.contextEs : q.contextEn,
        userAnswer: transcript,
        correctAnswer: q.answer,
        explanation: lang === "es" ? q.explanation : q.explanationEn,
        caseId: "trki-" + level.toLowerCase(),
      });
    }
  }

  function checkTraining() {
    if (!q || trainingFeedback) return;
    const sel = answers[q.id];
    if (!sel) return;
    const correct = sel === q.answer;
    setTrainingFeedback(correct ? "correct" : "incorrect");
    if (correct) {
      setCorrectCount((c) => c + 1);
      setStreak((s) => {
        const ns = s + 1;
        setBestStreak((b) => Math.max(b, ns));
        return ns;
      });
    } else {
      setWrongCount((c) => c + 1);
      setStreak(0);
      recordMistake({
        gameId: "grammar-exam",
        questionRu: q.context,
        questionLang: lang === "es" ? q.contextEs : q.contextEn,
        userAnswer: sel,
        correctAnswer: q.answer,
        explanation: lang === "es" ? q.explanation : q.explanationEn,
        caseId: "trki-" + level.toLowerCase(),
      });
    }
  }

  function nextQuestion() {
    if (!q) return;
    if (mode === "training") setTrainingFeedback(null);
    setShowMatrix(false);
    if (curQ + 1 < currentSession.length) {
      setCurQ((i) => i + 1);
    } else if (curSt + 1 < queue.length) {
      setCurSt((i) => i + 1);
      setCurQ(0);
    } else {
      finishRef.current();
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function prevQuestion() {
    setShowMatrix(false);
    if (curQ > 0) setCurQ((i) => i - 1);
  }

  function goToQuestion(idx: number) {
    if (mode === "training" && trainingFeedback) setTrainingFeedback(null);
    setCurQ(idx);
    setShowMatrix(false);
  }

  // Salto entre субтесты desde la matriz del симулакро.
  function goToSubtest(stIdx: number, qIdx = 0) {
    setCurSt(stIdx);
    setCurQ(qIdx);
    setShowMatrix(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function backToMenu() {
    clearTrkiExamSession();
    setPhase("menu");
    setQueue([]);
    setSessions([]);
    setAnswers({});
    setTrainingFeedback(null);
    setReadingModule(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function retrySame() {
    if (queue.length > 0) {
      if (mode === "training" && trainingBlockIdx >= 0) {
        // Re-bloque: mismas 20 preguntas, nuevo orden y opciones.
        setSessions([buildBlockSession(queue[0], trainingBlockIdx)]);
        setCurSt(0);
        setCurQ(0);
        setAnswers({});
        setTrainingFeedback(null);
        setWrongCount(0);
        setCorrectCount(0);
        setStreak(0);
        setBestStreak(0);
        setTimeLeft(null);
        setPhase("running");
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      // Симулакро: nueva muestra aleatoria que evita el intento anterior.
      const built = queue.map((s) =>
        buildSession(s, mode, mode === "simulacro" ? lastSimulacroIds.current : []),
      );
      if (mode === "simulacro") {
        lastSimulacroIds.current = built.flatMap((sess) => sess.map((qq) => qq.id));
      }
      setSessions(built);
      setCurSt(0);
      setCurQ(0);
      setAnswers({});
      setTrainingFeedback(null);
      setWrongCount(0);
      if (mode === "simulacro") {
        const totalMin = queue.reduce((n, s) => n + s.timeLimitMin, 0);
        setTimeLeft(totalMin * 60);
      } else {
        setTimeLeft(null);
      }
      setPhase("running");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  // Avanza al siguiente bloque de Тренировка (si existe).
  function goToNextBlock() {
    if (mode !== "training" || trainingBlockIdx < 0 || queue.length === 0) return;
    const sub = queue[0];
    const pool = sub.pool ?? flattenSubtest(sub).map((f) => ({ ...f }));
    const nextIdx = trainingBlockIdx + 1;
    if (nextIdx >= getBlockCount(pool)) return;
    startTraining(level, variant, sub, nextIdx);
  }

  // ----- РАСЧЁТ ОЦЕНОК -----
  function sessionScore(sess: SessionQuestion[]) {
    let correct = 0;
    for (const qq of sess) if (answers[qq.id] === qq.answer) correct++;
    const total = sess.length;
    const pct = total > 0 ? Math.round((correct / total) * 100) : 0;
    return { correct, total, pct };
  }
  function subtestScore(sub: TrkiSubtest, stIdx: number) {
    const sess = sessions[stIdx] ?? [];
    const sc = sessionScore(sess);
    return { ...sc, passed: sc.pct >= sub.passingPct };
  }
  function totalScore() {
    let correct = 0;
    let total = 0;
    sessions.forEach((sess) => {
      const s = sessionScore(sess);
      correct += s.correct;
      total += s.total;
    });
    const pct = total > 0 ? Math.round((correct / total) * 100) : 0;
    return { correct, total, pct };
  }

  // ============================================================
  //  МЕНЮ
  // ============================================================
  if (phase === "menu") {
    const levelStats = (l: (typeof TRKI_LEVELS)[number]) => {
      const subs = l.variants[0]?.subtests ?? [];
      return {
        sim: subs.reduce((n, s) => n + (s.simulacroCount ?? 0), 0),
        min: subs.reduce((n, s) => n + s.timeLimitMin, 0),
        pool: subs.reduce((n, s) => n + (s.pool?.length ?? subtestQuestionCount(s)), 0),
      };
    };
    const menuDetailText =
      lang === "es"
        ? "Preparación ТРКИ basada en los materiales abiertos del СПбГУ / «Златоуст». Cada nivel tiene su propio симулакро oficial de la Variante 2: A1 (ТЭУ) 124 заданий / 160 min, A2 (ТБУ) 160 / 205, B1 (ТРКИ-I) 221 / 265 y B2 (ТРКИ-II) 218 / 285, en el orden del PDF, con las cuotas de cada parte. El entrenamiento usa 947 ítems en A1, 820 en A2, 881 en B1 y 878 en B2 (150 ejercicios inspirados en los PDF por cada subtest de Чтение, Аудирование, Письмо y Говорение, NO oficiales) y no entra en el examen. Umbral 66%. Письмо / Говорение se autoevalúan; no sustituye al examen oficial."
        : "TRKI preparation based on open SPbSU / Zlatoust materials. Each level has its own official Variant 2 simulacro: A1 (TEU) 124 tasks / 160 min, A2 (TBU) 160 / 205, B1 (TRKI-I) 221 / 265 and B2 (TRKI-II) 218 / 285, in PDF order with each part's quota. Training uses 947 items in A1, 820 in A2, 881 in B1 and 878 in B2 (150 PDF-inspired exercises per Reading, Listening, Writing and Speaking subtest, not official) and never enters the exam. Threshold 66%. Writing / Speaking are self-assessed; it does not replace the official exam.";
    return (
      <div className="space-y-6 animate-fade-in">
        <Card className="overflow-hidden glass-elevated border-white/[0.08] glow-soft">
          <div className="h-1.5 bg-gradient-to-r from-amber-400 via-rose-500 to-violet-500" />
          <CardHeader>
            <div className="flex items-start gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-amber-500/30 bg-amber-500/15 text-amber-300">
                <GraduationCap className="h-6 w-6" />
              </div>
              <div className="min-w-0">
                <Badge variant="outline" className="border-amber-500/30 bg-amber-500/15 text-amber-300 mb-2 w-fit">
                  {lang === "es" ? "Экзамен сертификации · ТРКИ" : "Certification exam · TRKI"}
                </Badge>
                <CardTitle className="font-serif text-2xl md:text-3xl text-gradient-light">
                  ТРКИ · {lang === "es" ? "Экзамены" : "Exams"}
                </CardTitle>
                <CardDescription className="text-sm mt-1.5">
                  {lang === "es"
                    ? "Материалы СПбГУ / «Златоуст» · Вариант 2 официальный · порог 66%. La práctica NO oficial no entra en el симулакро."
                    : "SPbSU / Zlatoust materials · official Variant 2 · 66% threshold. Practice (not official) never enters the simulacro."}
                </CardDescription>
                <button
                  onClick={() => setShowMenuDetails((v) => !v)}
                  className="tap-area mt-2 inline-flex items-center gap-1 text-[11px] text-amber-300/80 hover:text-amber-200"
                  aria-expanded={showMenuDetails}
                >
                  <ChevronDown className={cn("h-3.5 w-3.5 transition-transform", showMenuDetails && "rotate-180")} />
                  {lang === "es" ? "Ver detalle" : "See details"}
                </button>
                {showMenuDetails && (
                  <p className="mt-2 text-xs text-zinc-400 leading-relaxed whitespace-pre-line max-w-3xl">
                    {menuDetailText}
                  </p>
                )}
              </div>
            </div>
          </CardHeader>
        </Card>

        {hasResume && trkiExamSession && (
          <Card className="glass border-sky-500/30 glow-soft">
            <CardContent className="pt-5 flex flex-col sm:flex-row items-start sm:items-center gap-4 justify-between">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-sky-500/30 bg-sky-500/15 text-sky-300">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-serif text-base font-semibold text-zinc-100">
                    {lang === "es" ? "У вас есть экзамен в curso" : "You have an exam in progress"}
                  </div>
                  <div className="text-xs text-zinc-400 mt-0.5">
                    {trkiExamSession.level} · {trkiExamSession.mode === "simulacro" ? (lang === "es" ? "Симулакро" : "Simulacro") : (lang === "es" ? "Тренировка" : "Training")}
                    {" · "}
                    {Object.keys(trkiExamSession.answers).length} {lang === "es" ? "отвечено" : "answered"}
                  </div>
                </div>
              </div>
              <div className="flex gap-2">
                <Button onClick={resumeSession} className="btn-amber border-transparent hover:btn-amber">
                  <PlayCircle className="h-4 w-4 mr-1" />
                  {lang === "es" ? "Продолжить" : "Resume"}
                </Button>
                <Button variant="outline" size="sm" onClick={discardSession}
                  className="bg-white/[0.04] border-white/10 text-zinc-200 hover:bg-white/[0.08] hover:text-rose-300 hover:border-rose-500/30">
                  {lang === "es" ? "Отмена" : "Discard"}
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        <div>
          <h2 className="font-serif text-lg font-semibold text-zinc-200 mb-3 flex items-center gap-2">
            <Trophy className="h-5 w-5 text-amber-400" />
            {lang === "es" ? "Выберите уровень" : "Choose level"}
          </h2>
          <div className="flex flex-wrap gap-2">
            {TRKI_LEVELS.map((l) => {
              const stats = levelStats(l);
              const active = level === l.level && l.available;
              return (
                <button
                  key={l.level}
                  onClick={() => l.available && setLevel(l.level)}
                  disabled={!l.available}
                  className={cn(
                    "min-w-[150px] rounded-lg glass border px-3 py-2 text-left transition-all",
                    active
                      ? "border-amber-500/40 bg-amber-500/[0.1] glow-soft"
                      : l.available
                      ? "border-white/[0.08] hover:border-amber-500/30 hover:bg-white/[0.04]"
                      : "border-white/[0.04] opacity-50 cursor-not-allowed"
                  )}
                >
                  <span className="flex items-center justify-between gap-2">
                    <span className="font-serif text-base font-bold text-zinc-100">{l.level}</span>
                    {!l.available ? (
                      <span className="text-[9px] text-zinc-500 flex items-center gap-0.5">
                        <Lock className="h-2.5 w-2.5" /> {lang === "es" ? "Скоро" : "Soon"}
                      </span>
                    ) : (
                      <span className="text-[9px] text-zinc-500">{l.cefrCode}</span>
                    )}
                  </span>
                  <span className="block text-[10px] text-zinc-500 mt-0.5">
                    {stats.sim} {lang === "es" ? "заданий" : "tasks"} / {stats.min} {lang === "es" ? "мин" : "min"}
                    {" · "}
                    {stats.pool} {lang === "es" ? "ítems" : "items"}
                  </span>
                </button>
              );
            })}
          </div>
          {lv && (
            <div className="mt-3 rounded-lg glass border border-white/[0.08] px-3 py-2 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-zinc-400">
              <span className="text-zinc-200 font-medium">{lang === "es" ? lv.titleEs : lv.titleEn}</span>
              <span>{lv.cefrCode}</span>
              <span>{levelStats(lv).pool} {lang === "es" ? "ítems etiquetados" : "labelled items"}</span>
              <span>{levelStats(lv).sim} {lang === "es" ? "заданий" : "tasks"} / {levelStats(lv).min} {lang === "es" ? "мин" : "min"}</span>
              <span className="text-emerald-300/80">66%</span>
            </div>
          )}
        </div>

        {resumeNotice && (
          <div className="rounded-lg border border-amber-500/30 bg-amber-500/[0.07] px-3 py-2 text-[11px] text-amber-200/90">
            {resumeNotice}
          </div>
        )}

        {lv?.available && (
          <ModePanel
            key={`${level}-${variant}`}
            level={level}
            variant={variant}
            onVariant={setVariant}
            onStartSimulacro={() => startSimulacro(level, variant)}
            onStartTraining={(sub, blockIdx) => startTraining(level, variant, sub, blockIdx)}
            onStartReadingModule={(sub, module) => startReadingModule(level, variant, sub, module)}
            onStartReadingSimulacro={(sub) => startReadingSimulacro(level, variant, sub)}
            trainingBlocks={trkiTrainingBlocks}
            lang={lang}
          />
        )}
      </div>
    );
  }

  // ============================================================
  //  RUNNING
  // ============================================================
  if (phase === "running") {
    if (!currentSubtest || !q) return null;
    // Модуль «Тексты»: split-view con texto fijo + preguntas por unidad.
    if (readingModule === "texts" && currentSession.length > 0) {
      return (
        <ReadingTextsRunner
          questions={currentSession}
          level={level}
          lang={lang}
          onExit={backToMenu}
          onRetry={() => startReadingModule(level, variant, currentSubtest, "texts")}
          onRecord={markStudied}
        />
      );
    }
    const totalQ = currentSession.length;
    const progressVal = (curQ / totalQ) * 100;
    const answered = currentSession.filter((f) => answers[f.id]).length;
    const isLastQ = curQ + 1 >= totalQ && curSt + 1 >= queue.length;
    const sel = answers[q.id];
    const lowTime = mode === "simulacro" && timeLeft !== null && timeLeft <= 60;

    return (
      <div className="space-y-4 animate-fade-in">
        <div className="sticky top-2 z-30 space-y-2 rounded-xl border border-white/[0.07] bg-zinc-950/90 p-2.5 shadow-xl backdrop-blur-xl">
        <div className="flex items-start justify-between gap-3 flex-wrap">
          <div className="min-w-0">
            <h2 className="font-serif text-xl md:text-2xl font-bold flex items-center gap-2 text-gradient-light">
              <GraduationCap className="h-5 w-5 text-amber-400" />
              {level} · {lang === "es" ? currentSubtest.titleEs : currentSubtest.titleEn}
            </h2>
            <p className="text-xs text-zinc-400 mt-0.5 flex items-center gap-2 flex-wrap">
              <Badge variant="outline" className={cn(
                "text-[10px]",
                mode === "simulacro"
                  ? "border-rose-500/30 bg-rose-500/10 text-rose-300"
                  : "border-sky-500/30 bg-sky-500/10 text-sky-300"
              )}>
                {mode === "simulacro" ? (lang === "es" ? "Симулакро" : "Simulacro") : (lang === "es" ? "Тренировка" : "Training")}
              </Badge>
              <span>
                {t("questionOf", lang)} <span className="font-semibold text-zinc-300">{curQ + 1}</span>{" "}
                {t("of2", lang)} {totalQ}
              </span>
              {queue.length > 1 && (
                <span className="text-zinc-600">· {lang === "es" ? "субтест" : "subtest"} {curSt + 1}/{queue.length}</span>
              )}
            </p>
          </div>
          <div className="flex items-center gap-2">
            {mode === "simulacro" && timeLeft !== null && (
              <div className={cn(
                "flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border font-mono text-sm font-semibold",
                lowTime
                  ? "border-rose-500/40 bg-rose-500/15 text-rose-300 animate-pulse"
                  : "border-amber-500/30 bg-amber-500/10 text-amber-300"
              )}>
                {lowTime ? <Timer className="h-4 w-4" /> : <Clock className="h-4 w-4" />}
                {fmtClock(timeLeft)}
              </div>
            )}
            {mode === "simulacro" && (
              <Button variant="outline" size="sm" onClick={() => setShowMatrix((v) => !v)} aria-expanded={showMatrix}
                className={cn(
                  "bg-white/[0.04] border-white/10 text-zinc-200 hover:bg-white/[0.08] hover:text-amber-300",
                  showMatrix && "border-amber-500/40 bg-amber-500/10 text-amber-200"
                )}>
                <ListChecks className="h-3.5 w-3.5 mr-1" />
                {lang === "es" ? "Матрица" : "Matrix"}
                <span className="ml-1.5 text-[10px] text-zinc-500">{answered}/{totalQ}</span>
              </Button>
            )}
            <Button variant="outline" size="sm" onClick={backToMenu}
              className="bg-white/[0.04] border-white/10 text-zinc-200 hover:bg-white/[0.08] hover:text-amber-300 hover:border-amber-500/30">
              <ArrowLeft className="h-3.5 w-3.5 mr-1" /> {lang === "es" ? "Меню" : "Menu"}
            </Button>
          </div>
        </div>

        <Progress value={progressVal} className="h-1.5 progress-premium bg-white/[0.06]" />

        {showMatrix && mode === "simulacro" && (
          <div className="rounded-lg border border-white/[0.08] bg-white/[0.03] p-3 shadow-inner">
            <div className="mb-2 flex items-center justify-between gap-2 flex-wrap">
              <span className="text-[11px] text-zinc-400">
                {lang === "es" ? "Respondidas / actual / pendientes" : "Answered / current / pending"}
              </span>
              <span className="flex items-center gap-2.5 text-[10px] text-zinc-500">
                <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-sm border border-emerald-500/40 bg-emerald-500/20" />{lang === "es" ? "respondida" : "answered"}</span>
                <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-sm border border-amber-400/60 bg-amber-500/25" />{lang === "es" ? "actual" : "current"}</span>
              </span>
            </div>
            <div className="max-h-[42vh] space-y-3 overflow-y-auto pr-1">
              {queue.map((st, stIdx) => {
                const sess = sessions[stIdx] ?? [];
                const stAnswered = sess.filter((f) => answers[f.id]).length;
                return (
                  <div key={`${st.id}-${stIdx}`}>
                    <button
                      onClick={() => goToSubtest(stIdx)}
                      className={cn(
                        "flex w-full items-center justify-between gap-2 rounded-md px-1.5 py-1 text-left text-[11px] transition-colors",
                        stIdx === curSt ? "text-amber-200" : "text-zinc-400 hover:text-zinc-200"
                      )}
                    >
                      <span className="flex items-center gap-1.5">
                        <span className="font-mono text-[10px] text-zinc-600">{stIdx + 1}</span>
                        {lang === "es" ? st.titleEs : st.titleEn}
                      </span>
                      <span className="font-mono text-[10px] text-zinc-500">{stAnswered}/{sess.length}</span>
                    </button>
                    <div className="mt-1 grid grid-cols-[repeat(auto-fill,minmax(26px,1fr))] gap-1">
                      {sess.map((f, qIdx) => {
                        const isCurrent = stIdx === curSt && qIdx === curQ;
                        const isAnswered = Boolean(answers[f.id]);
                        return (
                          <button
                            key={f.id}
                            onClick={() => goToSubtest(stIdx, qIdx)}
                            title={`${lang === "es" ? st.titleEs : st.titleEn} · ${qIdx + 1}`}
                            className={cn(
                              "h-6 rounded border font-mono text-[10px] transition-colors",
                              isCurrent
                                ? "border-amber-400/60 bg-amber-500/25 text-amber-100"
                                : isAnswered
                                ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20"
                                : "border-white/10 bg-white/[0.04] text-zinc-500 hover:border-amber-500/30 hover:text-amber-200"
                            )}
                          >
                            {qIdx + 1}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
        </div>

        <Card className="glass-elevated border-white/[0.08] glow-soft overflow-hidden">
          <div className="h-1 bg-gradient-to-r from-amber-400 via-sky-500 to-violet-500" />
          <CardContent className="pt-5 space-y-4">
            {mode === "training" && (
              <div className="flex items-center justify-between gap-2 flex-wrap -mt-1">
                <TopicBadge topic={deriveTopic(q)} lang={lang} />
                {/* Métricas positivas en vivo: aciertos y racha */}
                <div className="flex items-center gap-3 text-[11px]">
                  <span className="flex items-center gap-1 text-emerald-300/90">
                    <CheckCircle2 className="h-3 w-3" />
                    <span className="font-semibold">{correctCount}</span>
                    <span className="text-zinc-500">{lang === "es" ? "aciertos" : "correct"}</span>
                  </span>
                  {streak >= 2 && (
                    <span className="flex items-center gap-1 text-amber-300 animate-pulse">
                      <Flame className="h-3 w-3" />
                      <span className="font-semibold">×{streak}</span>
                      <span className="text-zinc-500">{lang === "es" ? "racha" : "streak"}</span>
                    </span>
                  )}
                </div>
              </div>
            )}
            {q.passage ? (
              <div className="space-y-3">
                {q.audio ? (
                  /* Аудирование: el pasaje se reproduce por TTS, no se muestra. */
                  <ListeningPlayer text={q.passage} lang={lang} />
                ) : (
                  /* Чтение: texto para leer. */
                  <>
                    <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-label text-sky-300/80">
                      <BookOpen className="h-3 w-3" />
                      {lang === "es" ? "Texto para leer" : "Reading text"}
                    </div>
                    <div className="rounded-lg glass-strong border border-white/[0.06] p-4 max-h-[260px] overflow-y-auto reading-pass">
                      <div className="font-serif text-[15px] md:text-base text-zinc-100 leading-relaxed whitespace-pre-line">
                        {q.passage}
                      </div>
                      {showTranslations && mode === "training" && q.passageEs && (
                        <div className="text-sm text-zinc-500 italic mt-2 pt-2 border-t border-white/[0.06]">
                          {lang === "es" ? q.passageEn : q.passageEs}
                        </div>
                      )}
                    </div>
                  </>
                )}
                {/* Pregunta al pasaje (en Чтение Часть 1-2 basta la instrucción de la parte) */}
                {q.questionText && (
                  <div className="font-serif text-lg text-amber-200/90 leading-relaxed whitespace-pre-line">
                    {q.questionText}
                  </div>
                )}
              </div>
            ) : (
              <div className="rounded-lg glass-strong border border-white/[0.06] p-3">
                <div className="font-serif text-lg text-zinc-100 leading-relaxed whitespace-pre-line">
                  {renderContext(q.context)}
                </div>
                {showTranslations && mode === "training" && (
                  <div className="text-sm text-zinc-500 italic mt-1.5">
                    {lang === "es" ? q.contextEn : q.contextEs}
                  </div>
                )}
              </div>
            )}

            {q.taskType === "writing" ? (
              <div className="space-y-3">
                <textarea
                  value={writingDraft}
                  onChange={(e) => setWritingDraft(e.target.value)}
                  disabled={!!trainingFeedback}
                  placeholder={lang === "es" ? "Escribe aquí tu respuesta en ruso…" : "Write your answer in Russian here…"}
                  aria-label={lang === "es" ? "Escribe aquí tu respuesta en ruso…" : "Write your answer in Russian here…"}
                  className="w-full min-h-[140px] rounded-lg glass-strong border border-white/[0.08] p-3 font-serif text-base text-zinc-100 leading-relaxed resize-y focus:outline-none focus:border-amber-500/40 disabled:opacity-70"
                />
                <div className="text-[11px] text-zinc-500">
                  {lang === "es" ? "Palabras" : "Words"}: {writingDraft.trim() ? writingDraft.trim().split(/\s+/).length : 0}
                </div>
                {!trainingFeedback && (
                  <div className="flex flex-wrap items-center gap-2">
                    <Button variant="outline" size="sm" onClick={() => setShowModel((v) => !v)}
                      className="bg-white/[0.04] border-white/10 text-zinc-200 hover:bg-white/[0.08] hover:text-sky-300 hover:border-sky-500/30">
                      {showModel ? (lang === "es" ? "Ocultar образец" : "Hide model") : (lang === "es" ? "Ver образец" : "Show model")}
                    </Button>
                    {showModel && (
                      <>
                        <Button size="sm" onClick={() => markWriting(true)} disabled={!writingDraft.trim()}
                          className="btn-amber border-transparent hover:btn-amber disabled:opacity-40 disabled:cursor-not-allowed">
                          <CheckCircle2 className="h-3.5 w-3.5 mr-1" /> {lang === "es" ? "Sí, lo logré" : "Yes, I did it"}
                        </Button>
                        <Button variant="outline" size="sm" onClick={() => markWriting(false)} disabled={!writingDraft.trim()}
                          className="bg-rose-500/10 border-rose-500/30 text-rose-200 hover:bg-rose-500/20 disabled:opacity-40 disabled:cursor-not-allowed">
                          <XCircle className="h-3.5 w-3.5 mr-1" /> {lang === "es" ? "No, repetiré" : "No, I'll retry"}
                        </Button>
                      </>
                    )}
                  </div>
                )}
                {showModel && (
                  <div className="rounded-lg glass border border-sky-500/20 p-3 space-y-2">
                    <div className="text-[10px] uppercase tracking-label text-sky-300/80">
                      {lang === "es" ? "Образец · Respuesta modelo" : "Model answer"}
                    </div>
                    <div className="font-serif text-[15px] text-zinc-100 leading-relaxed whitespace-pre-line">
                      {q.answer}
                    </div>
                    {q.checklist && q.checklist.length > 0 && (
                      <div className="pt-2 border-t border-white/[0.06]">
                        <div className="text-[10px] uppercase tracking-label text-zinc-500 mb-1">
                          {lang === "es" ? "Criterios de autoevaluación" : "Self-assessment criteria"}
                        </div>
                        <ul className="space-y-0.5">
                          {q.checklist.map((c, i) => (
                            <li key={i} className="text-xs text-zinc-300 flex items-start gap-1.5">
                              <span className="text-sky-400 mt-0.5">•</span>
                              {lang === "es" ? c.es : c.en}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ) : q.taskType === "speaking" ? (
              <div className="space-y-3">
                {q.part === 1 && (
                  <div className="rounded-lg glass-strong border border-white/[0.06] p-4">
                    <div className="font-serif text-lg text-zinc-100 leading-relaxed text-center">
                      {q.answer}
                    </div>
                  </div>
                )}
                <div className="flex justify-center">
                  <PlayButton
                    text={q.answer}
                    variant="pill"
                    labelEs={q.part === 1 ? "Escuchar pronunciación" : "Escuchar modelo"}
                    labelEn={q.part === 1 ? "Listen to pronunciation" : "Listen to model"}
                  />
                </div>
                <div className="rounded-lg glass-strong border border-amber-500/15 p-4 flex flex-col items-center gap-2">
                  <div className="text-[10px] uppercase tracking-label text-amber-300/80">
                    {lang === "es" ? "Говорите en voz alta" : "Speak aloud"}
                  </div>
                  <VoiceInput target={q.answer} onResult={onVoiceResult} resetKey={q.id} allowSelfAssessment />
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {q.shuffledOptions.map((opt, i) => {
                  const isSel = sel === opt;
                  const isCorrect = mode === "training" && trainingFeedback && opt === q.answer;
                  const isWrongSel = mode === "training" && trainingFeedback === "incorrect" && isSel && !isCorrect;
                  const label = CYR_LABELS[i] ?? String(i + 1);
                  return (
                    <button
                      key={i}
                      disabled={mode === "training" && !!trainingFeedback}
                      onClick={() => selectOption(opt)}
                      className={cn(
                        "flex items-center gap-2 rounded-lg glass border px-3 py-2.5 text-left transition-all",
                        "disabled:cursor-default",
                        isCorrect
                          ? "border-emerald-500/50 bg-emerald-500/15 text-emerald-100"
                          : isWrongSel
                          ? "border-rose-500/50 bg-rose-500/15 text-rose-100"
                          : isSel
                          ? "border-amber-500/40 bg-amber-500/15 text-amber-100"
                          : "border-white/[0.08] hover:border-amber-500/30 hover:bg-white/[0.06] text-zinc-100"
                      )}
                    >
                      <span className={cn(
                        "flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-xs font-bold border",
                        isCorrect ? "bg-emerald-500/30 border-emerald-500/40 text-emerald-200"
                        : isWrongSel ? "bg-rose-500/30 border-rose-500/40 text-rose-200"
                        : isSel ? "bg-amber-500/30 border-amber-500/40 text-amber-200"
                        : "bg-white/[0.05] border-white/[0.08] text-zinc-400"
                      )}>
                        {label}
                      </span>
                      <span className="font-serif text-base flex-1">{opt}</span>
                      {isCorrect && <CheckCircle2 className="h-4 w-4 text-emerald-400" />}
                      {isWrongSel && <XCircle className="h-4 w-4 text-rose-400" />}
                    </button>
                  );
                })}
              </div>
            )}

            {mode === "training" && trainingFeedback && (
              <div className={cn(
                "rounded-lg p-4 border backdrop-blur-sm animate-scale-in",
                trainingFeedback === "correct"
                  ? "bg-emerald-500/10 border-emerald-500/30"
                  : "bg-rose-500/10 border-rose-500/30"
              )}>
                <div className="flex items-start gap-3">
                  {trainingFeedback === "correct" ? (
                    <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-500/20 text-emerald-400 shrink-0 mt-0.5">
                      <CheckCircle2 className="h-5 w-5" />
                    </div>
                  ) : (
                    <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-rose-500/20 text-rose-400 shrink-0 mt-0.5">
                      <XCircle className="h-5 w-5" />
                    </div>
                  )}
                  <div className="flex-1 text-sm space-y-1.5">
                    {trainingFeedback === "incorrect" ? (
                      <>
                        {/* Cabecera dinámica: qué eligió el usuario y por qué es incorrecto */}
                        <div className="font-medium text-rose-200 leading-relaxed">
                          {lang === "es"
                            ? <>Elegiste «<span className="font-serif text-rose-100">{sel}</span>» — es incorrecto.</>
                            : <>You chose «<span className="font-serif text-rose-100">{sel}</span>» — it's incorrect.</>}
                        </div>
                        <div className="font-medium text-zinc-100">
                          {t("correct2", lang)}:{" "}
                          <span className="font-serif text-base text-emerald-300">{q.answer}</span>
                        </div>
                      </>
                    ) : (
                      <div className="font-medium text-emerald-200">
                        {lang === "es" ? "¡Correcto!" : "Correct!"}
                      </div>
                    )}
                    {/* Explicación SIEMPRE visible en Тренировка (no gated por subtítulos):
                        por qué la opción correcta lo es y por qué los distractores fallan. */}
                    <div className="text-zinc-300 leading-relaxed pt-1 whitespace-pre-line">
                      <span className="text-zinc-500 text-xs uppercase tracking-label">
                        {lang === "es" ? "Объяснение" : "Explanation"}:{" "}
                      </span>
                      {lang === "es" ? q.explanation : q.explanationEn}
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div className="flex items-center justify-between gap-2 pt-1">
              {mode === "simulacro" ? (
                <>
                  <Button variant="outline" size="sm" onClick={prevQuestion} disabled={curQ === 0}
                    className="bg-white/[0.04] border-white/10 text-zinc-200 hover:bg-white/[0.08] hover:text-amber-300 disabled:opacity-30">
                    <ArrowLeft className="h-3.5 w-3.5 mr-1" /> {lang === "es" ? "Назад" : "Prev"}
                  </Button>
                  <div className="text-[11px] text-zinc-500">
                    {answered}/{totalQ} {lang === "es" ? "отвечено" : "answered"}
                  </div>
                  {isLastQ ? (
                    <Button onClick={() => finishRef.current()} className="btn-amber border-transparent hover:btn-amber">
                      {lang === "es" ? "Завершить экзамен" : "Finish exam"}
                      <CheckCircle2 className="h-3.5 w-3.5 ml-1" />
                    </Button>
                  ) : (
                    <Button onClick={nextQuestion} className="btn-amber border-transparent hover:btn-amber">
                      {t("continue", lang)} <ArrowRight className="h-3.5 w-3.5 ml-1" />
                    </Button>
                  )}
                </>
              ) : (
                <>
                  <div className="text-[11px] text-zinc-500 flex items-center gap-3 flex-wrap">
                    <span>
                      {lang === "es" ? "Ошибки" : "Mistakes"}:{" "}
                      <span className="text-rose-300 font-semibold">{wrongCount}</span>
                    </span>
                    <span className="text-zinc-600">·</span>
                    <span>
                      {lang === "es" ? "Верные" : "Correct"}:{" "}
                      <span className="text-emerald-300 font-semibold">{correctCount}</span>
                    </span>
                    {!trainingFeedback && (
                      <span className="text-[10px] text-zinc-600 hidden sm:inline">
                        <kbd className="px-1 py-0.5 rounded bg-white/[0.06] border border-white/10 text-zinc-400">1-4</kbd>{" "}
                        {lang === "es" ? "выбор" : "select"}{" "}
                        <kbd className="px-1 py-0.5 rounded bg-white/[0.06] border border-white/10 text-zinc-400 ml-1">Enter</kbd>{" "}
                        {lang === "es" ? "проверить" : "check"}
                      </span>
                    )}
                  </div>
                  {trainingFeedback ? (
                    <Button onClick={nextQuestion} className="btn-amber border-transparent hover:btn-amber">
                      {isLastQ ? (lang === "es" ? "Результаты" : "Results") : t("continue", lang)}
                      <ArrowRight className="h-3.5 w-3.5 ml-1" />
                    </Button>
                  ) : q.taskType === "writing" || q.taskType === "speaking" ? (
                    <span className="text-[11px] text-zinc-500 italic">
                      {lang === "es" ? "Marca tu respuesta arriba ↑" : "Mark your answer above ↑"}
                    </span>
                  ) : (
                    <Button onClick={checkTraining} disabled={!sel}
                      className="btn-amber border-transparent hover:btn-amber disabled:opacity-40 disabled:cursor-not-allowed">
                      {t("check", lang)} <ArrowRight className="h-3.5 w-3.5 ml-1" />
                    </Button>
                  )}
                </>
              )}
            </div>
          </CardContent>
        </Card>

        {mode === "simulacro" && (
          <Card className="glass border-white/[0.08]">
            <CardContent className="pt-4">
              <div className="text-[11px] text-zinc-500 mb-2 flex items-center gap-1.5">
                <ListChecks className="h-3.5 w-3.5" />
                {lang === "es" ? "Матрица ответов" : "Answer matrix"}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {currentSession.map((fq, i) => {
                  const isAns = !!answers[fq.id];
                  const isCur = i === curQ;
                  return (
                    <button
                      key={fq.id}
                      onClick={() => goToQuestion(i)}
                      className={cn(
                        "h-7 w-7 rounded-md text-[11px] font-medium border transition-all",
                        isCur
                          ? "border-amber-500/50 bg-amber-500/25 text-amber-200 ring-1 ring-amber-500/40"
                          : isAns
                          ? "border-emerald-500/30 bg-emerald-500/15 text-emerald-200"
                          : "border-white/[0.08] bg-white/[0.04] text-zinc-500 hover:bg-white/[0.08]"
                      )}
                    >
                      {i + 1}
                    </button>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    );
  }

  // ============================================================
  //  RESULTS — ТРЕНИРОВКА (bloque de 20)
  // ============================================================
  if (phase === "results" && mode === "training") {
    const tot = totalScore();
    const sub = queue[0];
    const pool = sub?.pool ?? (sub ? flattenSubtest(sub).map((f) => ({ ...f })) : []);
    const blockCount = getBlockCount(pool);
    const isLastBlock = trainingBlockIdx + 1 >= blockCount;
    const blockKey = `${level}:${variant}:${sub?.id ?? "grammar"}`;
    const range = sub ? blockRangeLabel(pool, trainingBlockIdx) : { from: 0, to: 0 };
    const blockProgress = trkiTrainingBlocks[blockKey];
    const completedBlocks = blockProgress?.completed ?? [];
    const passed = tot.pct >= 66;

    return (
      <Card className="text-center py-8 glass-elevated border-white/[0.08] glow-soft-lg animate-scale-in overflow-hidden relative">
        <div className="absolute inset-0 mesh-amber opacity-25 pointer-events-none" />
        <CardContent className="pt-6 space-y-4 relative">
          <div className={cn(
            "inline-flex h-20 w-20 items-center justify-center rounded-full mx-auto border backdrop-blur-sm animate-pulse-glow",
            passed ? "bg-emerald-500/15 text-emerald-400 border-emerald-500/30"
            : "bg-amber-500/15 text-amber-400 border-amber-500/30"
          )}>
            {passed ? <Award className="h-10 w-10" /> : <Trophy className="h-10 w-10" />}
          </div>

          <div>
            <h3 className="font-serif text-2xl md:text-3xl font-bold mb-1 text-gradient-light">
              {lang === "es" ? "Блоко завершён" : "Block completed"}
            </h3>
            <p className="text-zinc-400 text-sm">
              {lang === "es"
                ? `Тренировка · ${sub ? sub.titleEs : ""} · Bloque ${trainingBlockIdx + 1} de ${blockCount} (preguntas ${range.from}–${range.to}).`
                : `Training · ${sub ? sub.titleEn : ""} · Block ${trainingBlockIdx + 1} of ${blockCount} (questions ${range.from}–${range.to}).`}
            </p>
          </div>

          <div className="text-4xl font-bold text-gradient-amber">
            {tot.correct} <span className="text-zinc-600">/</span> {tot.total}
          </div>
          <div className="text-sm text-zinc-500">
            ({tot.pct}% {lang === "es" ? "правильных" : "correct"}) ·{" "}
            <span className={passed ? "text-emerald-300 font-semibold" : "text-rose-300 font-semibold"}>
              {passed ? (lang === "es" ? "сдан (≥66%)" : "passed (≥66%)") : (lang === "es" ? "не сдан" : "not passed")}
            </span>
          </div>

          {/* Progreso global hacia las 211 */}
          <div className="max-w-md mx-auto rounded-lg glass border border-white/[0.08] p-3 text-left">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs text-zinc-400 flex items-center gap-1.5">
                <ListChecks className="h-3.5 w-3.5" />
                {lang === "es" ? "Прогресс по блокам" : "Block progress"}
              </span>
              <span className="text-xs text-zinc-300 font-semibold">
                {completedBlocks.length}/{blockCount}
              </span>
            </div>
            <Progress
              value={blockCount > 0 ? (completedBlocks.length / blockCount) * 100 : 0}
              className="h-1.5 bg-white/[0.06]"
            />
            <div className="text-[10px] text-zinc-500 mt-1.5">
              {lang === "es"
                ? `${completedBlocks.length * TRAINING_BLOCK_SIZE} de ${pool.length} preguntas cubiertas`
                : `${Math.min(completedBlocks.length * TRAINING_BLOCK_SIZE, pool.length)} of ${pool.length} questions covered`}
            </div>
          </div>

          <div className="pt-2 flex flex-wrap gap-2 justify-center">
            {!isLastBlock && (
              <Button onClick={goToNextBlock} className="btn-amber border-transparent hover:btn-amber">
                {lang === "es" ? "Следующий блок" : "Next block"}
                <ArrowRight className="h-4 w-4 ml-1" />
              </Button>
            )}
            <Button onClick={() => setPhase("review")} variant="outline"
              className="bg-white/[0.04] border-white/10 text-zinc-200 hover:bg-white/[0.08] hover:text-amber-300 hover:border-amber-500/30">
              <ListChecks className="h-4 w-4 mr-1" />
              {lang === "es" ? "Посмотреть ответы" : "Review answers"}
            </Button>
            <Button onClick={retrySame} variant="outline"
              className="bg-white/[0.04] border-white/10 text-zinc-200 hover:bg-white/[0.08] hover:text-amber-300 hover:border-amber-500/30">
              <Shuffle className="h-4 w-4 mr-1" />
              {lang === "es" ? "Повторить блок" : "Retry block"}
            </Button>
            <Button onClick={backToMenu} variant="outline"
              className="bg-white/[0.04] border-white/10 text-zinc-200 hover:bg-white/[0.08] hover:text-amber-300 hover:border-amber-500/30">
              <GraduationCap className="h-4 w-4 mr-1" />
              {lang === "es" ? "В меню" : "To menu"}
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  // ============================================================
  //  RESULTS — СИМУЛАКРО
  // ============================================================
  if (phase === "results") {
    const tot = totalScore();
    const scores = queue.map((s, i) => ({ s, ...subtestScore(s, i) }));
    const lowScores = scores.filter((sc) => sc.pct < 66);
    const tolerated = lowScores.length === 1 && lowScores[0].pct >= 60;
    const failedCount = lowScores.filter((sc) => sc.pct < 60).length;
    const simulacroPassed = scores.length > 0 && failedCount === 0 && (lowScores.length === 0 || tolerated);

    return (
      <Card className="text-center py-8 glass-elevated border-white/[0.08] glow-soft-lg animate-scale-in overflow-hidden relative">
        <div className="absolute inset-0 mesh-amber opacity-25 pointer-events-none" />
        <CardContent className="pt-6 space-y-4 relative">
          <div className={cn(
            "inline-flex h-20 w-20 items-center justify-center rounded-full mx-auto border backdrop-blur-sm animate-pulse-glow",
            simulacroPassed ? "bg-emerald-500/15 text-emerald-400 border-emerald-500/30"
            : "bg-amber-500/15 text-amber-400 border-amber-500/30"
          )}>
            {simulacroPassed ? <Award className="h-10 w-10" /> : <Trophy className="h-10 w-10" />}
          </div>

          <div>
            <h3 className="font-serif text-2xl md:text-3xl font-bold mb-1 text-gradient-light">
              {simulacroPassed
                ? (lang === "es" ? "Симулакро сдан" : "Simulacro passed")
                : failedCount > 0
                ? (lang === "es" ? "Симулакро не сдан" : "Simulacro not passed")
                : (lang === "es" ? "Готово" : "Done")}
            </h3>
            <p className="text-zinc-400 text-sm">
              {simulacroPassed
                ? (lang === "es"
                    ? `${level} · ${tolerated ? "Четыре субтеста ≥66%, один 60–65% — результат положительный. " : "Все субтесты ≥66%. "}Это практика: официальный сертификат выдаёт только экзаменационный центр.`
                    : `${level} · ${tolerated ? "Four subtests ≥66%, one 60–65% — result is positive. " : "All subtests ≥66%. "}This is practice: the official certificate is issued only by the exam centre.`)
                : (lang === "es"
                    ? `${failedCount} ${failedCount === 1 ? "субтест" : "субтеста"} ниже 60%. Порог: 66% по каждому (допускается 60% в одном).`
                    : `${failedCount} subtest${failedCount === 1 ? "" : "s"} below 60%. Threshold: 66% per subtest (60% tolerated in one).`)}
            </p>
          </div>

          <div className="text-4xl font-bold text-gradient-amber">
            {tot.correct} <span className="text-zinc-600">/</span> {tot.total}
          </div>
          <div className="text-sm text-zinc-500">({tot.pct}% {lang === "es" ? "правильных" : "correct"})</div>

          <div className="max-w-md mx-auto space-y-2 text-left">
            {queue.map((s, i) => {
              const sc = subtestScore(s, i);
              return (
                <div key={i} className="rounded-lg glass border border-white/[0.08] p-3">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-serif text-sm text-zinc-100">
                      {lang === "es" ? s.titleEs : s.titleEn}
                    </span>
                    <Badge variant="outline" className={cn(
                      "text-[10px]",
                      sc.pct >= 66
                        ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                        : sc.pct >= 60
                        ? "border-amber-500/30 bg-amber-500/10 text-amber-300"
                        : "border-rose-500/30 bg-rose-500/10 text-rose-300"
                    )}>
                      {sc.pct >= 66
                        ? (lang === "es" ? "Сдан" : "Passed")
                        : sc.pct >= 60
                        ? "60–65%"
                        : (lang === "es" ? "Не сдан" : "Failed")}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between text-xs text-zinc-400">
                    <span>{sc.correct}/{sc.total}</span>
                    <span className={cn(
                      "font-semibold",
                      sc.pct >= 66
                        ? "text-emerald-300"
                        : sc.pct >= 60
                        ? "text-amber-300"
                        : "text-rose-300"
                    )}>
                      {sc.pct}%
                    </span>
                  </div>
                  <Progress value={sc.pct} className="h-1 mt-1.5 bg-white/[0.06]" />
                </div>
              );
            })}
          </div>

          <div className="pt-2 flex flex-wrap gap-2 justify-center">
            <Button onClick={() => setPhase("review")} variant="outline"
              className="bg-white/[0.04] border-white/10 text-zinc-200 hover:bg-white/[0.08] hover:text-amber-300 hover:border-amber-500/30">
              <ListChecks className="h-4 w-4 mr-1" />
              {lang === "es" ? "Посмотреть ответы" : "Review answers"}
            </Button>
            <Button onClick={retrySame} variant="outline"
              className="bg-white/[0.04] border-white/10 text-zinc-200 hover:bg-white/[0.08] hover:text-amber-300 hover:border-amber-500/30">
              <Shuffle className="h-4 w-4 mr-1" />
              {lang === "es" ? "Повторить (новая выборка)" : "Retry (new sample)"}
            </Button>
            <Button onClick={backToMenu} className="btn-amber border-transparent hover:btn-amber">
              <GraduationCap className="h-4 w-4 mr-1" />
              {lang === "es" ? "В меню" : "To menu"}
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  // ============================================================
  //  REVIEW
  // ============================================================
  if (phase === "review") {
    const allQs: { sub: TrkiSubtest; sq: SessionQuestion }[] = [];
    queue.forEach((s, si) => {
      (sessions[si] ?? []).forEach((sq) => allQs.push({ sub: s, sq }));
    });

    return (
      <div className="space-y-4 animate-fade-in">
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <h2 className="font-serif text-xl md:text-2xl font-bold flex items-center gap-2 text-gradient-light">
            <ListChecks className="h-5 w-5 text-amber-400" />
            {lang === "es" ? "Просмотр ответов" : "Answer review"}
          </h2>
          <Button variant="outline" size="sm" onClick={() => setPhase("results")}
            className="bg-white/[0.04] border-white/10 text-zinc-200 hover:bg-white/[0.08] hover:text-amber-300 hover:border-amber-500/30">
            <ArrowLeft className="h-3.5 w-3.5 mr-1" /> {lang === "es" ? "К результатам" : "Back to results"}
          </Button>
        </div>

        <div className="space-y-3">
          {allQs.map(({ sub, sq }, i) => {
            const userAns = answers[sq.id];
            const correct = userAns === sq.answer;
            return (
              <Card key={sq.id} className={cn(
                "glass border overflow-hidden",
                correct ? "border-emerald-500/20" : userAns ? "border-rose-500/25" : "border-white/[0.08]"
              )}>
                <CardContent className="pt-4 space-y-2">
                  <div className="flex items-start gap-2">
                    <span className={cn(
                      "flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-xs font-bold border",
                      correct ? "bg-emerald-500/20 border-emerald-500/30 text-emerald-300"
                      : "bg-rose-500/20 border-rose-500/30 text-rose-300"
                    )}>
                      {i + 1}
                    </span>
                    <div className="flex-1 min-w-0">
                      <div className="font-serif text-sm text-zinc-100 leading-relaxed whitespace-pre-line">
                        {renderContext(sq.context)}
                      </div>
                      <div className="text-[10px] text-zinc-500 mt-0.5">
                        {lang === "es" ? sub.titleEs : sub.titleEn}
                      </div>
                    </div>
                    {correct ? <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                      : userAns ? <XCircle className="h-4 w-4 text-rose-400 shrink-0" />
                      : <span className="text-[10px] text-zinc-600">—</span>}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pl-8">
                    {sq.shuffledOptions.map((opt, j) => {
                      const isCorrectOpt = opt === sq.answer;
                      const isUserOpt = userAns === opt;
                      const label = CYR_LABELS[j] ?? String(j + 1);
                      return (
                        <div key={j} className={cn(
                          "flex items-center gap-2 rounded-md border px-2 py-1.5 text-sm",
                          isCorrectOpt
                            ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-100"
                            : isUserOpt
                            ? "border-rose-500/40 bg-rose-500/10 text-rose-100"
                            : "border-white/[0.06] bg-white/[0.02] text-zinc-400"
                        )}>
                          <span className="text-[10px] text-zinc-500 font-bold w-4">{label}</span>
                          <span className="font-serif flex-1">{opt}</span>
                          {isCorrectOpt && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />}
                          {isUserOpt && !isCorrectOpt && <XCircle className="h-3.5 w-3.5 text-rose-400" />}
                        </div>
                      );
                    })}
                  </div>

                  {/* Explicación SIEMPRE visible en el repaso (modo estudio). */}
                  <div className="pl-8 text-xs text-zinc-400 leading-relaxed border-l-2 border-amber-500/20 ml-1 whitespace-pre-line">
                    <span className="text-zinc-500 uppercase tracking-label">
                      {lang === "es" ? "Объяснение" : "Explanation"}:{" "}
                    </span>
                    {lang === "es" ? sq.explanation : sq.explanationEn}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="flex justify-center pt-2">
          <Button onClick={() => setPhase("results")} className="btn-amber border-transparent hover:btn-amber">
            <ArrowLeft className="h-4 w-4 mr-1" />
            {lang === "es" ? "К результатам" : "Back to results"}
          </Button>
        </div>
      </div>
    );
  }

  return null;
}

// ============================================================
//  SPLIT-VIEW «ТЕКСТЫ» — texto fijo (sticky) + todas sus preguntas
//  a la derecha, como en el examen real. Una unidad de lectura
//  (un pasaje + sus N preguntas) se comprueba de golpe.
// ============================================================
function ReadingTextsRunner({
  questions,
  level,
  lang,
  onExit,
  onRetry,
  onRecord,
}: {
  questions: SessionQuestion[];
  level: TrkiLevel;
  lang: "es" | "en";
  onExit: () => void;
  onRetry: () => void;
  onRecord: (questionId: string, correct: boolean) => void;
}) {
  const units = useMemo(() => groupTextUnits(questions), [questions]);
  const [unitIdx, setUnitIdx] = useState(0);
  const [sel, setSel] = useState<Record<string, number>>({}); // qId → índice en shuffledOptions
  const [checked, setChecked] = useState(false);
  const [showTra, setShowTra] = useState(false);
  const [finished, setFinished] = useState(false);
  const [stats, setStats] = useState<{ correct: number; total: number; perUnit: number[] }>({
    correct: 0,
    total: 0,
    perUnit: [],
  });
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);

  // Reset al cambiar de sesión (retry → nuevas preguntas barajadas).
  useEffect(() => {
    setUnitIdx(0);
    setSel({});
    setChecked(false);
    setFinished(false);
    setStats({ correct: 0, total: 0, perUnit: [] });
    setStreak(0);
    setBestStreak(0);
    setShowTra(false);
  }, [questions]);

  const unit = units[unitIdx];
  const unitQs = unit?.questions ?? [];
  const multi = unitQs.length >= 3; // split-view solo para textos con varias preguntas
  const allAnswered = unitQs.length > 0 && unitQs.every((q) => sel[q.id] !== undefined);
  const unitCorrect = stats.perUnit[unitIdx] ?? 0;
  const answeredCount = unitQs.filter((q) => sel[q.id] !== undefined).length;

  function selectOpt(qId: string, optIdx: number) {
    if (checked) return;
    setSel((s) => ({ ...s, [qId]: optIdx }));
  }

  function checkUnit() {
    if (!allAnswered || checked) return;
    let correct = 0;
    let runStreak = streak;
    for (const q of unitQs) {
      const chosen = q.shuffledOptions[sel[q.id]];
      const isCorrect = chosen === q.answer;
      onRecord(q.id, isCorrect);
      if (isCorrect) {
        correct++;
        runStreak++;
      } else {
        runStreak = 0;
      }
    }
    setStreak(runStreak);
    setBestStreak((b) => Math.max(b, runStreak));
    setStats((s) => ({
      correct: s.correct + correct,
      total: s.total + unitQs.length,
      perUnit: [...s.perUnit, correct],
    }));
    setChecked(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function nextUnit() {
    if (unitIdx + 1 >= units.length) {
      setFinished(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    setUnitIdx((i) => i + 1);
    setSel({});
    setChecked(false);
    setShowTra(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (finished) {
    const total = stats.total || 1;
    const pct = Math.round((stats.correct / total) * 100);
    const passed = pct >= 66;
    return (
      <div className="space-y-4 animate-fade-in max-w-2xl mx-auto">
        <Card className={cn("glass-elevated overflow-hidden", passed ? "border-emerald-500/30" : "border-rose-500/30")}>
          <div className={cn("h-1.5", passed ? "bg-gradient-to-r from-emerald-400 to-sky-500" : "bg-gradient-to-r from-rose-400 to-amber-500")} />
          <CardContent className="pt-6 space-y-5 text-center">
            <div className="inline-flex h-14 w-14 items-center justify-center rounded-full border bg-white/[0.04]">
              {passed ? <Trophy className="h-7 w-7 text-amber-300" /> : <RotateCcw className="h-7 w-7 text-rose-300" />}
            </div>
            <div>
              <h2 className="font-serif text-2xl font-bold text-gradient-light">
                {passed ? (lang === "es" ? "¡Aprobado!" : "Passed!") : (lang === "es" ? "Sigue practicando" : "Keep practicing")}
              </h2>
              <p className="text-xs text-zinc-500 mt-1">Чтение · Тексты · {lang === "es" ? "Тренировка" : "Training"}</p>
            </div>
            <div className="text-5xl font-bold font-mono">
              <span className={passed ? "text-emerald-300" : "text-rose-300"}>{pct}%</span>
            </div>
            <p className="text-sm text-zinc-400">
              {stats.correct} / {stats.total} {lang === "es" ? "correctas" : "correct"} · {lang === "es" ? "umbral 66%" : "threshold 66%"}
            </p>
            <div className="space-y-1.5 text-left rounded-lg glass border border-white/[0.06] p-3">
              {units.map((u, i) => (
                <div key={i} className="flex items-center justify-between text-xs">
                  <span className="text-zinc-300">
                    {lang === "es" ? "Текст" : "Text"} {i + 1} · {lang === "es" ? "Часть" : "Part"} {u.part}
                  </span>
                  <span className={cn("font-mono font-semibold", (stats.perUnit[i] ?? 0) / u.questions.length >= 0.66 ? "text-emerald-300" : "text-rose-300")}>
                    {stats.perUnit[i] ?? 0}/{u.questions.length}
                  </span>
                </div>
              ))}
            </div>
            <div className="flex items-center gap-2 justify-center pt-1">
              <Button onClick={onRetry} className="btn-amber border-transparent hover:btn-amber">
                <RotateCcw className="h-4 w-4 mr-1.5" /> {lang === "es" ? "Reintentar" : "Retry"}
              </Button>
              <Button variant="outline" onClick={onExit} className="bg-white/[0.04] border-white/10 text-zinc-200 hover:bg-white/[0.08]">
                <ArrowLeft className="h-4 w-4 mr-1.5" /> {lang === "es" ? "Меню" : "Menu"}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  const progressVal = ((unitIdx + (checked ? 1 : answeredCount / Math.max(1, unitQs.length))) / units.length) * 100;

  return (
    <div className="space-y-4 animate-fade-in">
      {/* Cabecera */}
      <div className="flex items-start justify-between gap-3 flex-wrap">
        <div className="min-w-0">
          <h2 className="font-serif text-xl md:text-2xl font-bold flex items-center gap-2 text-gradient-light">
            <GraduationCap className="h-5 w-5 text-amber-400" />
            {level} · {lang === "es" ? "Comprensión lectora · Тексты" : "Reading · Texts"}
          </h2>
          <p className="text-xs text-zinc-400 mt-0.5 flex items-center gap-2 flex-wrap">
            <Badge variant="outline" className="text-[10px] border-sky-500/30 bg-sky-500/10 text-sky-300">
              {lang === "es" ? "Тренировка" : "Training"}
            </Badge>
            <span>
              {lang === "es" ? "Текст" : "Text"} <span className="font-semibold text-zinc-300">{unitIdx + 1}</span> {lang === "es" ? "de" : "of"} {units.length}
            </span>
            <span className="text-zinc-600">· {unitQs.length} {lang === "es" ? "preguntas" : "questions"}</span>
            {bestStreak >= 2 && (
              <span className="flex items-center gap-1 text-amber-300">
                <Flame className="h-3 w-3" />×{bestStreak} {lang === "es" ? "mejor racha" : "best streak"}
              </span>
            )}
          </p>
        </div>
        <Button variant="outline" size="sm" onClick={onExit}
          className="bg-white/[0.04] border-white/10 text-zinc-200 hover:bg-white/[0.08] hover:text-amber-300 hover:border-amber-500/30">
          <ArrowLeft className="h-3.5 w-3.5 mr-1" /> {lang === "es" ? "Меню" : "Menu"}
        </Button>
      </div>

      <Progress value={progressVal} className="h-1.5 progress-premium bg-white/[0.06]" />

      {/* Split-view: pasaje (sticky en escritorio) + preguntas */}
      <div className={cn(multi ? "grid lg:grid-cols-2 gap-4 items-start" : "space-y-4")}>
        {/* Pasaje */}
        <div className={cn(multi && "lg:sticky lg:top-3 self-start")}>
          <div className="rounded-lg glass-strong border border-white/[0.06] p-4 max-h-[40vh] lg:max-h-[72vh] overflow-y-auto reading-pass">
            <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-label text-sky-300/80 mb-2">
              <BookOpen className="h-3 w-3" />
              {lang === "es" ? "Texto para leer" : "Reading text"}
              {unit && <TopicBadge topic={deriveTopic(unit.questions[0])} lang={lang} />}
            </div>
            <div className="font-serif text-[15px] md:text-base text-zinc-100 leading-relaxed whitespace-pre-line">
              {unit?.passage}
            </div>
            {showTra && unit?.questions[0]?.passageEn && (
              <div className="text-sm text-zinc-500 italic mt-3 pt-3 border-t border-white/[0.06]">
                {lang === "es" ? unit.questions[0].passageEn : unit.questions[0].passageEs}
              </div>
            )}
          </div>
          <button
            onClick={() => setShowTra((v) => !v)}
            className="tap-area mt-1.5 text-[11px] text-zinc-500 hover:text-amber-300 transition-colors"
          >
            {showTra ? (lang === "es" ? "Ocultar traducción" : "Hide translation") : (lang === "es" ? "Mostrar traducción" : "Show translation")}
          </button>
        </div>

        {/* Preguntas */}
        <div className="space-y-3">
          {multi && (
            <div className="text-[11px] uppercase tracking-label text-zinc-500">
              {lang === "es" ? "Вопросы к тексту" : "Questions about the text"}
            </div>
          )}
          {unitQs.map((q, qi) => (
            <Card key={q.id} className="glass border-white/[0.08]">
              <CardContent className="pt-3.5 space-y-2.5">
                <div className="flex items-start gap-2">
                  <span className="font-mono text-xs font-bold text-sky-300/80 mt-0.5 shrink-0">{qi + 1}.</span>
                  {q.questionText && (
                    <div className="font-serif text-[15px] md:text-base text-amber-200/90 leading-relaxed flex-1 whitespace-pre-line">
                      {q.questionText}
                    </div>
                  )}
                </div>
                <div className="flex flex-col gap-1.5">
                  {q.shuffledOptions.map((opt, i) => {
                    const isSel = sel[q.id] === i;
                    const isCorrectOpt = checked && opt === q.answer;
                    const isWrongSel = checked && isSel && !isCorrectOpt;
                    const label = CYR_LABELS[i] ?? String(i + 1);
                    return (
                      <button
                        key={i}
                        disabled={checked}
                        onClick={() => selectOpt(q.id, i)}
                        className={cn(
                          "flex items-center gap-2 rounded-lg glass border px-2.5 py-2 text-left transition-all disabled:cursor-default",
                          isCorrectOpt
                            ? "border-emerald-500/50 bg-emerald-500/15 text-emerald-100"
                            : isWrongSel
                            ? "border-rose-500/50 bg-rose-500/15 text-rose-100"
                            : isSel
                            ? "border-amber-500/40 bg-amber-500/15 text-amber-100"
                            : "border-white/[0.08] hover:border-amber-500/30 hover:bg-white/[0.06] text-zinc-100"
                        )}
                      >
                        <span className={cn(
                          "flex h-5 w-5 shrink-0 items-center justify-center rounded text-[10px] font-bold border",
                          isCorrectOpt ? "bg-emerald-500/30 border-emerald-500/40 text-emerald-200"
                          : isWrongSel ? "bg-rose-500/30 border-rose-500/40 text-rose-200"
                          : isSel ? "bg-amber-500/30 border-amber-500/40 text-amber-200"
                          : "bg-white/[0.05] border-white/[0.08] text-zinc-400"
                        )}>
                          {label}
                        </span>
                        <span className="font-serif text-sm md:text-[15px] flex-1">{opt}</span>
                        {isCorrectOpt && <CheckCircle2 className="h-4 w-4 text-emerald-400" />}
                        {isWrongSel && <XCircle className="h-4 w-4 text-rose-400" />}
                      </button>
                    );
                  })}
                </div>
                {checked && (
                  <div className={cn(
                    "rounded-md p-2.5 border text-xs animate-scale-in",
                    q.shuffledOptions[sel[q.id]] === q.answer
                      ? "bg-emerald-500/10 border-emerald-500/25 text-emerald-100/90"
                      : "bg-rose-500/10 border-rose-500/25 text-rose-100/90"
                  )}>
                    <div className="font-medium mb-0.5">
                      {q.shuffledOptions[sel[q.id]] === q.answer
                        ? (lang === "es" ? "✓ Correcto" : "✓ Correct")
                        : (lang === "es" ? "✗ Respuesta correcta: " : "✗ Correct answer: ") + q.answer}
                    </div>
                    <div className="text-zinc-400 leading-relaxed whitespace-pre-line">
                      {lang === "es" ? q.explanation : q.explanationEn}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}

          {/* Pie de unidad */}
          <div className="flex items-center justify-between gap-2 pt-1">
            {!checked ? (
              <>
                <span className="text-[11px] text-zinc-500">
                  {answeredCount}/{unitQs.length} {lang === "es" ? "respondidas" : "answered"}
                </span>
                <Button onClick={checkUnit} disabled={!allAnswered}
                  className="btn-amber border-transparent hover:btn-amber disabled:opacity-40">
                  <CheckCircle2 className="h-4 w-4 mr-1.5" />
                  {lang === "es" ? "Проверить" : "Check"}
                </Button>
              </>
            ) : (
              <>
                <span className={cn("text-xs font-semibold", unitCorrect / unitQs.length >= 0.66 ? "text-emerald-300" : "text-rose-300")}>
                  {unitCorrect}/{unitQs.length} {lang === "es" ? "correctas en este texto" : "correct in this text"}
                </span>
                <Button onClick={nextUnit} className="btn-amber border-transparent hover:btn-amber">
                  {unitIdx + 1 >= units.length ? (lang === "es" ? "К результатам" : "To results") : (lang === "es" ? "Следующий текст" : "Next text")}
                  <ArrowRight className="h-4 w-4 ml-1.5" />
                </Button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================
//  ПАНЕЛЬ ВЫБОРА РЕЖИМА
// ============================================================

// Sub-panel del субтест «Чтение»: 3 sub-módulos por tipo de tarea + Симулакро.
// Evita mezclar diálogos, anuncios y textos largos en un mismo grid.
function ReadingModulePanel({
  subtest,
  lang,
  onStartModule,
  onStartSimulacro,
}: {
  subtest: TrkiSubtest;
  lang: "es" | "en";
  onStartModule: (m: ReadingModule) => void;
  onStartSimulacro: () => void;
}) {
  const total = subtest.pool?.length ?? 0;
  const ModuleIcon = (name: string) => TOPIC_ICONS[name] ?? BookOpen;
  return (
    <Card className="glass border-sky-500/20">
      <div className="h-1 bg-gradient-to-r from-sky-400 via-cyan-500 to-emerald-500" />
      <CardContent className="pt-4 space-y-3">
        <div className="flex items-start justify-between gap-3 flex-wrap">
          <div className="min-w-0 flex-1">
            <div className="font-serif text-sm font-semibold text-zinc-100">
              {lang === "es" ? subtest.titleEs : subtest.titleEn}
            </div>
            <div className="text-[11px] text-zinc-500 mt-0.5 flex items-center gap-3">
              <span className="flex items-center gap-1"><BookOpen className="h-3 w-3" />{total} {lang === "es" ? "вопросов" : "questions"}</span>
              <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{subtest.timeLimitMin} {lang === "es" ? "мин" : "min"}</span>
            </div>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <Button
              onClick={onStartSimulacro}
              size="sm"
              className="btn-amber border-transparent hover:btn-amber"
            >
              <Trophy className="h-3.5 w-3.5 mr-1" />
              {lang === "es" ? "Симулакро Чтение" : "Reading Simulacro"}
            </Button>
          </div>
        </div>

        {/* 3 sub-módulos por tipo de tarea */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          {READING_MODULES.map((m) => {
            const count = readingModuleQuestions(subtest, m.id).length;
            const Icon = ModuleIcon(m.icon);
            return (
              <button
                key={m.id}
                onClick={() => onStartModule(m.id)}
                className="text-left rounded-lg glass border border-white/[0.08] hover:border-sky-500/40 hover:bg-sky-500/[0.06] px-3 py-2.5 transition-all group"
              >
                <div className="flex items-center gap-2 mb-1">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-sky-500/25 bg-sky-500/10 text-sky-300 group-hover:bg-sky-500/15">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="font-serif text-sm font-semibold text-zinc-100">
                    {m.titleRu}
                  </span>
                  <span className="ml-auto text-[10px] text-zinc-500">
                    {count} {lang === "es" ? "вопросов" : "questions"}
                  </span>
                </div>
                <div className="text-[11px] text-zinc-400 leading-snug">
                  {lang === "es" ? m.skillEs : m.skillEn}
                </div>
                <div className="mt-1.5 text-[11px] font-semibold text-amber-300/90 flex items-center gap-1">
                  <PlayCircle className="h-3 w-3" />
                  {lang === "es" ? "Empezar" : "Start"}
                </div>
              </button>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}

function ModePanel({
  level,
  variant,
  onVariant,
  onStartSimulacro,
  onStartTraining,
  onStartReadingModule,
  onStartReadingSimulacro,
  trainingBlocks,
  lang,
}: {
  level: TrkiLevel;
  variant: number;
  onVariant: (v: number) => void;
  onStartSimulacro: () => void;
  onStartTraining: (sub: TrkiSubtest, blockIdx: number) => void;
  onStartReadingModule: (sub: TrkiSubtest, module: ReadingModule) => void;
  onStartReadingSimulacro: (sub: TrkiSubtest) => void;
  trainingBlocks: Record<string, { completed: number[]; bestPct: Record<number, number> }>;
  lang: "es" | "en";
}) {
  const lv = getTrkiLevel(level)!;
  const v = lv.variants.find((vv) => vv.variant === variant) ?? lv.variants[0];
  const subs = v?.subtests ?? [];
  const [tab, setTab] = useState<"simulacro" | "training">("simulacro");
  const [activeSub, setActiveSub] = useState(subs[0]?.id ?? "");
  if (!v) return null;
  const poolTotal = subs.reduce((n, s) => n + (s.pool?.length ?? subtestQuestionCount(s)), 0);
  const totalMin = subs.reduce((n, s) => n + s.timeLimitMin, 0);
  // El simulacro no depende del banco de práctica: usa la Variante 2 oficial.
  const simCount = subs.reduce((n, s) => n + (s.simulacroCount ?? 0), 0);

  return (
    <div className="space-y-4">
      {lv.variants.length > 1 && (
        <div className="flex items-center gap-2">
          <span className="text-xs text-zinc-500">{lang === "es" ? "Вариант" : "Variant"}:</span>
          {lv.variants.map((vv) => (
            <button
              key={vv.variant}
              onClick={() => onVariant(vv.variant)}
              className={cn(
                "px-2.5 py-1 rounded-md text-xs border transition-colors",
                vv.variant === variant
                  ? "border-amber-500/40 bg-amber-500/15 text-amber-300"
                  : "border-white/[0.08] bg-white/[0.04] text-zinc-400 hover:bg-white/[0.08]"
              )}
            >
              {lang === "es" ? vv.labelEs : vv.labelEn}
            </button>
          ))}
        </div>
      )}

      <Tabs value={tab} onValueChange={(val) => setTab(val as "simulacro" | "training")}>
        <TabsList className="glass border-white/[0.08] p-1 grid w-full grid-cols-2">
          <TabsTrigger value="simulacro" className="text-xs md:text-sm data-[state=active]:bg-rose-500/15 data-[state=active]:text-rose-200 text-zinc-400 rounded-md transition-all">
            <Trophy className="h-3.5 w-3.5 mr-1" /> {lang === "es" ? "Симулакро" : "Simulacro"}
          </TabsTrigger>
          <TabsTrigger value="training" className="text-xs md:text-sm data-[state=active]:bg-sky-500/15 data-[state=active]:text-sky-200 text-zinc-400 rounded-md transition-all">
            <Sparkles className="h-3.5 w-3.5 mr-1" /> {lang === "es" ? "Тренировка" : "Training"}
          </TabsTrigger>
        </TabsList>
        <TabsContent value="simulacro" className="mt-4">
      <Card className="glass border-rose-500/25 overflow-hidden">
        <div className="h-1 bg-gradient-to-r from-rose-400 via-amber-500 to-violet-500" />
        <CardContent className="pt-5">
          <div className="flex items-start gap-3 mb-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-rose-500/30 bg-rose-500/15 text-rose-300">
              <Trophy className="h-5 w-5" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="font-serif text-base font-semibold text-zinc-100">
                  {lang === "es" ? "Симулакро" : "Simulacro"}
                </h3>
                <Badge variant="outline" className="border-rose-500/30 bg-rose-500/10 text-rose-300 text-[10px]">
                  {lang === "es" ? `Variante ${v.variant} oficial · ${level}` : `Official Variant ${v.variant} · ${level}`}
                </Badge>
              </div>
              <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                {lang === "es"
                  ? `${simCount} заданий · ${totalMin} мин · 66% por субтест (60% en uno si los otros cuatro llegan a 66%). Sin feedback, con temporizador y autoguardado. Письмо / Говорение se autoevalúan; claves orientativas, el PDF no publica solucionario. El banco NO oficial no entra aquí.`
                  : `${simCount} tasks · ${totalMin} min · 66% per subtest (60% in one if the other four reach 66%). No feedback, timed and auto-saved. Writing / Speaking are self-assessed; keys are orientative, the PDF has no answer key. The not-official bank is excluded.`}
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-1.5">
                {subs.map((s, i) => (
                  <span key={s.id} className="flex items-center gap-1.5">
                    <span className="rounded-full border border-rose-500/20 bg-rose-500/[0.06] px-2 py-0.5 text-[10px] text-rose-200/90">
                      {lang === "es" ? s.titleEs : s.titleEn}
                      <span className="ml-1 text-zinc-500">{s.simulacroCount}/{s.timeLimitMin}</span>
                    </span>
                    {i < subs.length - 1 && <ArrowRight className="h-3 w-3 text-zinc-600" />}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between gap-3 flex-wrap">
            <div className="flex items-center gap-3 text-[11px] text-zinc-500">
              <span className="flex items-center gap-1"><ListChecks className="h-3 w-3" />{simCount} {lang === "es" ? "заданий" : "tasks"}</span>
              <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{totalMin} {lang === "es" ? "мин" : "min"}</span>
              <span className="flex items-center gap-1"><Award className="h-3 w-3" />66%</span>
            </div>
            <Button onClick={onStartSimulacro} className="btn-amber border-transparent hover:btn-amber">
              <PlayCircle className="h-4 w-4 mr-1" />
              {lang === "es" ? "Начать симулакро" : "Start simulacro"}
            </Button>
          </div>
        </CardContent>
      </Card>
      </TabsContent>

      <TabsContent value="training" className="mt-4">
      {/* ===== ТРЕНИРОВКА POR BLOQUES DE 20 ===== */}
      <div>
        <h3 className="font-serif text-base font-semibold text-zinc-200 mb-1 flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-sky-400" />
          {lang === "es" ? "Тренировка por bloques de 20" : "Training in blocks of 20"}
        </h3>
        <p className="text-xs text-zinc-400 mb-3 leading-relaxed">
          {lang === "es"
            ? `Banco etiquetado de ${poolTotal} ítems (oficiales de la Variante 2 y 150 ejercicios inspirados en los PDF por subtest de Чтение, Аудирование, Письмо y Говорение, NO oficiales). Se reparte en bloques de ${TRAINING_BLOCK_SIZE}; cada respuesta muestra la explicación. Estos bloques NO entran en el симулакро. No hay autoguardado dentro del bloque: los ya terminados quedan marcados.`
            : `Labelled bank of ${poolTotal} items (official Variant 2 and 150 PDF-inspired exercises per Reading, Listening, Writing and Speaking subtest, not official), split into blocks of ${TRAINING_BLOCK_SIZE}. Every answer shows its explanation. These blocks never enter the simulacro. No in-block auto-save; finished blocks stay marked.`}
        </p>
        <div className="flex flex-wrap gap-1.5 mb-3">
          {subs.map((s) => {
            const blockKey = `${level}:${variant}:${s.id}`;
            const blockCount = getBlockCount(s.pool ?? []);
            const done = trainingBlocks[blockKey]?.completed.length ?? 0;
            const active = s.id === activeSub;
            return (
              <button
                key={s.id}
                onClick={() => setActiveSub(s.id)}
                className={cn(
                  "rounded-full border px-2.5 py-1 text-[11px] transition-colors",
                  active
                    ? "border-sky-500/40 bg-sky-500/15 text-sky-200"
                    : "border-white/[0.08] bg-white/[0.03] text-zinc-400 hover:text-sky-300 hover:bg-sky-500/[0.06]"
                )}
              >
                {lang === "es" ? s.titleEs : s.titleEn}
                <span className="ml-1 text-[9px] text-zinc-500">{done}/{blockCount}</span>
              </button>
            );
          })}
        </div>
        <div className="space-y-3">
          {subs.filter((s) => s.id === activeSub).map((s) => {
            const pool = s.pool ?? [];
            const pcount = pool.length;
            const blockCount = getBlockCount(pool);
            const blockKey = `${level}:${variant}:${s.id}`;
            const progress = trainingBlocks[blockKey];
            const completed = progress?.completed ?? [];
            const bestPct = progress?.bestPct ?? {};
            const nextIncomplete = Array.from({ length: blockCount }, (_, i) => i).find(
              (i) => !completed.includes(i),
            );
            // Чтение: en lugar del grid plano de bloques, mostrar 3 sub-módulos.
            if (s.id === "reading") {
              return (
                <ReadingModulePanel
                  key={s.id}
                  subtest={s}
                  lang={lang}
                  onStartModule={(m) => onStartReadingModule(s, m)}
                  onStartSimulacro={() => onStartReadingSimulacro(s)}
                />
              );
            }
            return (
              <Card key={s.id} className="glass border-sky-500/20">
                <CardContent className="pt-4 space-y-3">
                  <div className="flex items-start justify-between gap-3 flex-wrap">
                    <div className="min-w-0 flex-1">
                      <div className="font-serif text-sm font-semibold text-zinc-100">
                        {lang === "es" ? s.titleEs : s.titleEn}
                      </div>
                      <div className="text-[11px] text-zinc-500 mt-0.5 flex items-center gap-3">
                        <span className="flex items-center gap-1"><BookOpen className="h-3 w-3" />{pcount} {lang === "es" ? "вопросов" : "questions"}</span>
                        <span className="flex items-center gap-1">{blockCount} {lang === "es" ? "блоков по 20" : "blocks of 20"}</span>
                        <span className="flex items-center gap-1 text-emerald-400/80">
                          <CheckCircle2 className="h-3 w-3" />{completed.length}/{blockCount}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 flex-wrap">
                      {nextIncomplete !== undefined && (
                        <Button
                          onClick={() => onStartTraining(s, nextIncomplete)}
                          size="sm"
                          className="btn-amber border-transparent hover:btn-amber"
                        >
                          <Sparkles className="h-3.5 w-3.5 mr-1" />
                          {completed.length === 0
                            ? (lang === "es" ? "Empezar bloque 1" : "Start block 1")
                            : (lang === "es" ? `Continuar · bloque ${nextIncomplete + 1}` : `Continue · block ${nextIncomplete + 1}`)}
                        </Button>
                      )}
                    </div>
                  </div>

                  {/* Grid de bloques */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-1.5">
                    {Array.from({ length: blockCount }, (_, i) => {
                      const range = blockRangeLabel(pool, i);
                      const blockQs = chunkPool(pool, i);
                      const topics = deriveBlockTopics(blockQs, 2);
                      const isDone = completed.includes(i);
                      const best = bestPct[i];
                      const isNext = i === nextIncomplete;
                      return (
                        <button
                          key={i}
                          onClick={() => onStartTraining(s, i)}
                          className={cn(
                            "text-left rounded-lg glass border px-2.5 py-2 transition-all",
                            isNext
                              ? "border-amber-500/40 bg-amber-500/10 hover:bg-amber-500/15"
                              : isDone
                              ? "border-emerald-500/30 bg-emerald-500/10 hover:bg-emerald-500/15"
                              : "border-white/[0.08] hover:border-sky-500/30 hover:bg-white/[0.05]"
                          )}
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-[11px] font-semibold text-zinc-200">
                              {lang === "es" ? "Блок" : "Block"} {i + 1}
                            </span>
                            {isDone ? (
                              <CheckCircle2 className="h-3 w-3 text-emerald-400" />
                            ) : isNext ? (
                              <PlayCircle className="h-3 w-3 text-amber-400" />
                            ) : (
                              <Lock className="h-3 w-3 text-zinc-600" />
                            )}
                          </div>
                          <div className="text-[10px] text-zinc-500 mt-0.5">
                            {range.from}–{range.to}
                          </div>
                          {/* Temas dominantes del bloque */}
                          <div className="flex flex-wrap gap-1 mt-1">
                            {topics.map((tp) => (
                              <span key={tp.key} className="inline-block rounded border border-sky-500/20 bg-sky-500/5 px-1 py-px text-[9px] text-sky-300/80 leading-tight">
                                {lang === "es" ? tp.es.split(" · ")[0] : tp.en}
                              </span>
                            ))}
                          </div>
                          {isDone && best !== undefined && (
                            <div className={cn(
                              "text-[10px] font-semibold mt-0.5",
                              best >= 66 ? "text-emerald-300" : "text-rose-300"
                            )}>
                              {best}%
                            </div>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
      </TabsContent>
      </Tabs>
    </div>
  );
}
