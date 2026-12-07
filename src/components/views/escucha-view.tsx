"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type MouseEvent } from "react";
import {
  Check,
  ChevronRight,
  Headphones,
  Lock,
  Play,
  RotateCcw,
  Volume2,
  X,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useEscuchaAudio, type EscuchaClipRequest, type EscuchaSegmentRequest } from "@/hooks/use-escucha-audio";
import { useTTS } from "@/hooks/use-tts";
import { t, type Lang } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import {
  ESCUCHA_LEVELS,
  escuchaProviderForVoice,
  escuchaVoiceForRole,
  findEscuchaSpeaker,
  isEscuchaV3Context,
  type EscuchaContext,
  type EscuchaItem,
  type EscuchaLevel,
  type EscuchaOption,
  type EscuchaPart,
  type EscuchaSegment,
} from "@/lib/escucha-types";
import { getEscuchaContextsForLevel } from "@/lib/escucha-corpus";
import {
  createEscuchaSession,
  getEscuchaContextStats,
  getUnlockedEscuchaContextIds,
  recordEscuchaAttempt,
  resetEscuchaContextAttempts,
} from "@/lib/escucha-session";

interface EscuchaViewProps {
  lang: Lang;
}

const VOICE_GOOGLE = "google";
const VOICE_POLLY_MALE = "maxim";
const VOICE_POLLY_FEMALE = "tatyana";
const VOICE_EDGE_MALE = "dmitry";
const VOICE_EDGE_FEMALE = "svetlana";

const NO_AUDIO_STATE = {
  status: "idle" as const,
  ttfaMs: 0,
  provider: null,
  cache: null,
  audioRetryCount: 0,
  error: null,
};

function finalQuestionNumber(itemId: string): number {
  const match = itemId.match(/f(\d+)$/);
  return match ? Number(match[1]) : 0;
}

function partSegments(
  context: EscuchaContext,
  part: EscuchaPart
): EscuchaSegmentRequest[] {
  return part.segmentIds.flatMap((id) => {
    const segment = context.story?.find((entry) => entry.id === id);
    if (!segment) return [];
    const speaker = findEscuchaSpeaker(context, segment.speakerId);
    const voiceId = speaker?.voiceId ?? "svetlana";
    return [{
      id: segment.id,
      text: segment.text,
      voiceId,
      speakerId: segment.speakerId,
      role: speaker?.role ?? ("dialogue" as const),
    }];
  });
}

function expectedForSegments(segments: readonly EscuchaSegmentRequest[]): string[] {
  return [...new Set(
    segments.map((segment) =>
      escuchaProviderForVoice(escuchaVoiceForRole(segment.voiceId, segment.role))
    )
  )].sort();
}

function partRequest(context: EscuchaContext, part: EscuchaPart): EscuchaClipRequest {
  const segments = partSegments(context, part);
  return {
    clipKey: part.audioKey,
    segments,
    expectedProvider: expectedForSegments(segments),
  };
}

function optionRequest(item: EscuchaItem, option: EscuchaOption): EscuchaClipRequest {
  const voiceId = option.voiceId ?? "svetlana";
  const role = option.role ?? "option";
  return {
    clipKey: option.audioKey ?? `${item.id}-${option.id}`,
    text: option.audioText ?? option.revealText ?? option.text,
    voiceId,
    role,
    expectedProvider: [escuchaProviderForVoice(escuchaVoiceForRole(voiceId, role))],
  };
}

function promptRequest(item: EscuchaItem): EscuchaClipRequest {
  const voiceId = "svetlana";
  const role = "narrator";
  return {
    clipKey: item.promptAudioId ?? `${item.id}-prompt`,
    text: item.promptAudioText ?? "",
    voiceId,
    role,
    expectedProvider: [escuchaProviderForVoice(escuchaVoiceForRole(voiceId, role))],
  };
}

export function EscuchaView({ lang }: EscuchaViewProps) {
  const { play, stop: stopTTS, loading, error } = useTTS();
  const {
    states: audioStates,
    ensureClip,
    playClip,
    retryClip,
    stop: stopEscuchaAudio,
  } = useEscuchaAudio();
  const [level, setLevel] = useState<EscuchaLevel>("A1");
  const [session, setSession] = useState(() => createEscuchaSession("A1"));
  const [contextId, setContextId] = useState<string | null>(null);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [heard, setHeard] = useState<Record<string, boolean>>({});
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [storyHeard, setStoryHeard] = useState<Record<string, boolean>>({});
  const [playingSegmentId, setPlayingSegmentId] = useState<string | null>(null);
  const [playingStory, setPlayingStory] = useState(false);
  const [audioError, setAudioError] = useState<string | null>(null);
  const [voice, setVoice] = useState<string>(VOICE_EDGE_FEMALE);
  const [practiceMode, setPracticeMode] = useState(false);
  const [partHeard, setPartHeard] = useState<Record<string, boolean>>({});
  const [promptHeard, setPromptHeard] = useState<Record<string, boolean>>({});
  const [pendingChoice, setPendingChoice] = useState<string | null>(null);
  const pendingChoiceRef = useRef<string | null>(null);
  const [heardChoice, setHeardChoice] = useState<string | null>(null);
  const heardChoiceRef = useRef<string | null>(null);
  // Fragmento(s) del relato que contienen la respuesta de una final acertada.
  // Se limpia al pasar a la pregunta siguiente.
  const [highlightSegmentIds, setHighlightSegmentIds] = useState<readonly string[]>([]);

  const contexts = useMemo(() => getEscuchaContextsForLevel(level), [level]);
  const unlockedIds = useMemo(
    () => getUnlockedEscuchaContextIds(contexts, session),
    [contexts, session]
  );
  const unlockedSet = useMemo(() => new Set(unlockedIds), [unlockedIds]);

  const activeContext: EscuchaContext | null =
    (contextId && contexts.find((context) => context.id === contextId)) ||
    contexts.find((context) => unlockedSet.has(context.id)) ||
    null;
  const activeItem = activeContext && index < activeContext.items.length
    ? activeContext.items[index]
    : null;
  const stats = activeContext ? getEscuchaContextStats(session, activeContext) : null;
  const finished = !!activeContext && index >= activeContext.items.length;
  const story = activeContext?.story ?? [];
  const isStoryContext = story.length > 0;
  const heardSegments = story.filter((segment) => storyHeard[segment.id]).length;
  const storyComplete = isStoryContext && heardSegments === story.length;
  const canAnswer = isStoryContext ? storyComplete : !!activeItem && !!heard[activeItem.id];

  const v3Context = !!activeContext && isEscuchaV3Context(activeContext);
  const v3Item = v3Context && activeItem?.kind && activeItem.kind !== "classic"
    ? activeItem
    : null;
  const v3Part = activeContext?.parts?.find((part) => part.id === v3Item?.partId);
  const v3PartRequest = activeContext && v3Part ? partRequest(activeContext, v3Part) : null;
  const v3Prompt = v3Item?.kind === "final" ? promptRequest(v3Item) : null;
  const v3GateHeard = v3Item
    ? v3Item.kind === "part"
      ? !!partHeard[v3Item.id]
      : !!promptHeard[v3Item.id]
    : false;
  const canAnswerV3 = !!v3Item && (practiceMode || v3GateHeard);

  const answeredPartIds = useMemo(
    () =>
      new Set(
        activeContext?.items
          .filter((item) => item.kind === "part" && item.id in session.firstAttempts)
          .map((item) => item.partId)
          .filter((id): id is string => !!id)
      ),
    [activeContext, session.firstAttempts]
  );
  const correctPartIds = useMemo(
    () =>
      new Set(
        activeContext?.items
          .filter(
            (item) =>
              item.kind === "part" &&
              session.firstAttempts[item.id] === true
          )
          .map((item) => item.partId)
          .filter((id): id is string => !!id)
      ),
    [activeContext, session.firstAttempts]
  );
  const currentPartIndex = activeContext?.parts?.findIndex(
    (part) => part.id === v3Item?.partId
  ) ?? -1;
  const partCount = activeContext?.parts?.length ?? 0;
  // En las finales la lista de partes se retira y el relato queda completo:
  // así se puede señalar el fragmento que contiene cada respuesta.
  const isFinalPhase = !!v3Context && partCount > 0 && index >= partCount;
  const nextUnansweredPartId = activeContext?.parts
    ?.slice(currentPartIndex + 1)
    .find((part) => !answeredPartIds.has(part.id))?.id;
  const orderedParts = useMemo(() => {
    if (!activeContext?.parts) return [];
    const parts = activeContext.parts;
    const rank = (partId: string) => {
      if (v3Item?.kind === "part" && v3Item.partId === partId) return 0;
      if (partId === nextUnansweredPartId) return 1;
      if (answeredPartIds.has(partId)) return 3;
      return 2;
    };
    return [...parts].sort((a, b) => rank(a.id) - rank(b.id) || parts.indexOf(a) - parts.indexOf(b));
  }, [activeContext, answeredPartIds, nextUnansweredPartId, v3Item]);

  // Un solo bloque de texto para toda la historia. En modo normal solo se
  // revelan las partes acertadas; en práctica y durante las finales se muestra
  // el relato completo para poder localizar la respuesta.
  const revealedStory = useMemo(() => {
    if (!v3Context || !activeContext) return [];
    if (practiceMode || isFinalPhase) return story;
    const revealedIds = new Set(
      (activeContext.parts ?? [])
        .filter((part) => correctPartIds.has(part.id))
        .flatMap((part) => part.segmentIds)
    );
    return story.filter((segment) => revealedIds.has(segment.id));
  }, [activeContext, correctPartIds, isFinalPhase, practiceMode, story, v3Context]);

  const highlightedSegments = useMemo(
    () => new Set(highlightSegmentIds),
    [highlightSegmentIds]
  );

  // Compone el relato como prosa corrida: la narración consecutiva se une en
  // párrafos justificados y cada intervención de personaje va en su propia
  // línea, con el nombre alineado en una columna fija.
  type StoryBlock =
    | {
        kind: "narration";
        key: string;
        segments: { id: string; text: string }[];
      }
    | {
        kind: "dialogue";
        key: string;
        speaker: string;
        segmentId: string;
        text: string;
      };

  const storyBlocks = useMemo<StoryBlock[]>(() => {
    if (!activeContext) return [];
    const blocks: StoryBlock[] = [];
    let narration: StoryBlock & { kind: "narration" } | null = null;
    for (const segment of revealedStory) {
      const speaker = findEscuchaSpeaker(activeContext, segment.speakerId);
      if (!speaker || speaker.role === "narrator") {
        if (narration) {
          narration.segments.push({ id: segment.id, text: segment.text });
        } else {
          narration = {
            kind: "narration",
            key: segment.id,
            segments: [{ id: segment.id, text: segment.text }],
          };
          blocks.push(narration);
        }
      } else {
        narration = null;
        blocks.push({
          kind: "dialogue",
          key: segment.id,
          speaker:
            speaker.displayNameRu ?? segment.speaker ?? segment.speakerId ?? "",
          segmentId: segment.id,
          text: segment.text,
        });
      }
    }
    return blocks;
  }, [activeContext, revealedStory]);

  const voiceIsRussian =
    voice === VOICE_GOOGLE ||
    voice === VOICE_POLLY_MALE ||
    voice === VOICE_POLLY_FEMALE ||
    voice === VOICE_EDGE_MALE ||
    voice === VOICE_EDGE_FEMALE;

  const clearHeardChoice = useCallback(() => {
    heardChoiceRef.current = null;
    setHeardChoice(null);
  }, []);

  useEffect(() => {
    return () => {
      stopTTS();
      stopEscuchaAudio();
    };
  }, [stopEscuchaAudio, stopTTS]);

  const resetSession = useCallback((nextLevel: EscuchaLevel) => {
    stopTTS();
    stopEscuchaAudio();
    setLevel(nextLevel);
    setSession(createEscuchaSession(nextLevel));
    setContextId(null);
    setIndex(0);
    setSelected(null);
    setHeard({});
    setPlayingId(null);
    setStoryHeard({});
    setPlayingSegmentId(null);
    setPlayingStory(false);
    setAudioError(null);
    setPracticeMode(false);
    setPartHeard({});
    setPromptHeard({});
    setHighlightSegmentIds([]);
    setPendingChoice(null);
    pendingChoiceRef.current = null;
    clearHeardChoice();
  }, [clearHeardChoice, stopEscuchaAudio, stopTTS]);

  const handlePlay = useCallback(async () => {
    if (!activeItem) return;
    const itemId = activeItem.id;
    setAudioError(null);
    setPlayingId(itemId);
    setHeard((current) => ({ ...current, [itemId]: false }));

    const info = await play(activeItem.audio, {
      voice,
      onEnded: () => {
        if (!voiceIsRussian) return;
        setHeard((current) =>
          current[itemId] ? current : { ...current, [itemId]: true }
        );
      },
    });
    setPlayingId(null);
    if (!info || info.russian === false) {
      setHeard((current) => {
        const next = { ...current };
        delete next[itemId];
        return next;
      });
      setAudioError(t("escuchaAudioError", lang));
    }
  }, [activeItem, lang, play, voice, voiceIsRussian]);

  const handlePlayStory = useCallback(async () => {
    if (!story.length) return;
    setAudioError(null);
    setPlayingStory(true);
    setPlayingSegmentId(null);
    setStoryHeard({});
    const text = story.map((segment) => segment.text).join(" ");
    const info = await play(text, {
      voice,
      onEnded: () => {
        if (!voiceIsRussian) return;
        setStoryHeard(Object.fromEntries(story.map((segment) => [segment.id, true])));
      },
    });
    setPlayingStory(false);
    if (!info || info.russian === false) {
      setStoryHeard({});
      setAudioError(t("escuchaAudioError", lang));
    }
  }, [lang, play, story, voice, voiceIsRussian]);

  const handlePlaySegment = useCallback(async (segment: EscuchaSegment) => {
    setAudioError(null);
    setPlayingSegmentId(segment.id);
    setPlayingStory(false);
    setStoryHeard((current) => ({ ...current, [segment.id]: false }));
    const info = await play(segment.text, {
      voice,
      onEnded: () => {
        if (!voiceIsRussian) return;
        setStoryHeard((current) =>
          current[segment.id] ? current : { ...current, [segment.id]: true }
        );
      },
    });
    setPlayingSegmentId(null);
    if (!info || info.russian === false) {
      setStoryHeard((current) => {
        const next = { ...current };
        delete next[segment.id];
        return next;
      });
      setAudioError(t("escuchaAudioError", lang));
    }
  }, [lang, play, voice, voiceIsRussian]);

  const resetStory = useCallback(() => {
    stopTTS();
    setStoryHeard({});
    setPlayingSegmentId(null);
    setPlayingStory(false);
    setAudioError(null);
  }, [stopTTS]);

  const choose = useCallback((option: EscuchaOption) => {
    if (!activeItem || !canAnswer || selected) return;
    stopTTS();
    const correct = option.id === activeItem.answerId;
    setSelected(option.id);
    setSession((current) =>
      recordEscuchaAttempt(current, activeItem.id, correct).session
    );
  }, [activeItem, canAnswer, selected, stopTTS]);

  const playPartClip = useCallback(
    async (part: EscuchaPart, onEnded?: () => void) => {
      if (!activeContext) return;
      stopEscuchaAudio();
      setAudioError(null);
      const ok = await playClip({
        ...partRequest(activeContext, part),
        onEnded,
      });
      if (!ok) setAudioError(t("escuchaAudioErrorV3", lang));
    },
    [activeContext, lang, playClip, stopEscuchaAudio]
  );

  const handlePlayV3Part = useCallback(async () => {
    if (!v3Item || !v3Part) return;
    const itemId = v3Item.id;
    setPendingChoice(null);
    pendingChoiceRef.current = null;
    clearHeardChoice();
    await playPartClip(v3Part, () => {
      setPartHeard((current) => ({ ...current, [itemId]: true }));
    });
  }, [clearHeardChoice, playPartClip, v3Item, v3Part]);

  const handlePlayV3Prompt = useCallback(async () => {
    if (!v3Item || !v3Prompt) return;
    const itemId = v3Item.id;
    stopEscuchaAudio();
    setAudioError(null);
    setPendingChoice(null);
    pendingChoiceRef.current = null;
    clearHeardChoice();
    const ok = await playClip({
      ...v3Prompt,
      onEnded: () => setPromptHeard((current) => ({ ...current, [itemId]: true })),
    });
    if (!ok) setAudioError(t("escuchaAudioErrorV3", lang));
  }, [clearHeardChoice, lang, playClip, stopEscuchaAudio, v3Item, v3Prompt]);

  const chooseV3 = useCallback((event: MouseEvent<HTMLButtonElement>) => {
    if (!v3Item || !canAnswerV3 || selected) return;
    const optionId = event.currentTarget.dataset.optionId;
    if (!optionId) return;
    const option = v3Item.options.find((entry) => entry.id === optionId);
    if (!option) return;
    stopEscuchaAudio();
    setAudioError(null);
    setPendingChoice(optionId);
    pendingChoiceRef.current = optionId;
    clearHeardChoice();
    const request = optionRequest(v3Item, option);
    // El modo práctica es la vía accesible: la transcripción ya está visible y
    // la respuesta no depende de que el navegador pueda reproducir el clip.
    // Se ofrece el audio como cortesía, pero un fallo no bloquea la elección.
    if (practiceMode) {
      setPendingChoice(null);
      pendingChoiceRef.current = null;
      heardChoiceRef.current = optionId;
      setHeardChoice(optionId);
      void playClip(request);
      return;
    }
    void playClip({
      ...request,
      onEnded: () => {
        if (pendingChoiceRef.current !== optionId) return;
        pendingChoiceRef.current = null;
        setPendingChoice(null);
        heardChoiceRef.current = optionId;
        setHeardChoice(optionId);
      },
    }).then((ok) => {
      if (!ok && pendingChoiceRef.current === optionId) {
        pendingChoiceRef.current = null;
        setPendingChoice(null);
        clearHeardChoice();
        setAudioError(t("escuchaAudioErrorV3", lang));
      }
    });
  }, [canAnswerV3, clearHeardChoice, lang, playClip, practiceMode, selected, stopEscuchaAudio, v3Item]);

  const confirmV3 = useCallback(() => {
    if (!v3Item || !heardChoice || selected || !canAnswerV3) return;
    if (heardChoiceRef.current !== heardChoice) return;
    const option = v3Item.options.find((entry) => entry.id === heardChoice);
    if (!option) return;
    const correct = option.id === v3Item.answerId;
    setSelected(option.id);
    clearHeardChoice();
    if (!practiceMode) {
      setSession((current) =>
        recordEscuchaAttempt(current, v3Item.id, correct).session
      );
    }
    // Solo una final acertada señala en el relato los fragmentos que
    // contienen la respuesta; un fallo deja el texto sin marcar.
    setHighlightSegmentIds(
      v3Item.kind === "final" && correct ? (v3Item.segmentIds ?? []) : []
    );
  }, [canAnswerV3, clearHeardChoice, heardChoice, practiceMode, selected, v3Item]);

  const replayV3Option = useCallback((option: EscuchaOption) => {
    if (!v3Item) return;
    const request = optionRequest(v3Item, option);
    stopEscuchaAudio();
    setAudioError(null);
    void playClip(request).then((ok) => {
      if (!ok) setAudioError(t("escuchaAudioErrorV3", lang));
    });
  }, [lang, playClip, stopEscuchaAudio, v3Item]);

  const retryV3 = useCallback((request: EscuchaClipRequest) => {
    setAudioError(null);
    void retryClip(request).then((ok) => {
      if (!ok) setAudioError(t("escuchaAudioErrorV3", lang));
    });
  }, [lang, retryClip]);

  useEffect(() => {
    if (!v3Item || !canAnswerV3 || practiceMode) return;
    let cancelled = false;
    void (async () => {
      for (const option of v3Item.options) {
        if (cancelled) return;
        const request = optionRequest(v3Item, option);
        const ok = await ensureClip(request);
        if (!ok) return;
      }
    })();
    return () => { cancelled = true; };
  }, [canAnswerV3, ensureClip, practiceMode, v3Item]);

  const advance = useCallback(() => {
    if (!activeContext) return;
    stopTTS();
    stopEscuchaAudio();
    setSelected(null);
    setAudioError(null);
    setPlayingId(null);
    setPlayingStory(false);
    setPlayingSegmentId(null);
    setPendingChoice(null);
    pendingChoiceRef.current = null;
    setHighlightSegmentIds([]);
    clearHeardChoice();
    setIndex((current) => Math.min(current + 1, activeContext.items.length));
  }, [activeContext, clearHeardChoice, stopEscuchaAudio, stopTTS]);

  const openContext = useCallback((id: string) => {
    if (!unlockedSet.has(id)) return;
    stopTTS();
    stopEscuchaAudio();
    setContextId(id);
    setIndex(0);
    setSelected(null);
    setAudioError(null);
    setPlayingId(null);
    setStoryHeard({});
    setPlayingStory(false);
    setPlayingSegmentId(null);
    setPracticeMode(false);
    setPartHeard({});
    setPromptHeard({});
    setHighlightSegmentIds([]);
    setPendingChoice(null);
    pendingChoiceRef.current = null;
    clearHeardChoice();
  }, [clearHeardChoice, stopEscuchaAudio, stopTTS, unlockedSet]);

  const newAttempt = useCallback(() => {
    if (!activeContext) return;
    stopTTS();
    stopEscuchaAudio();
    setSession((current) =>
      resetEscuchaContextAttempts(current, activeContext.id, activeContext.items)
    );
    setIndex(0);
    setSelected(null);
    setAudioError(null);
    setPartHeard({});
    setPromptHeard({});
    setHighlightSegmentIds([]);
    setPendingChoice(null);
    pendingChoiceRef.current = null;
    clearHeardChoice();
  }, [activeContext, clearHeardChoice, stopEscuchaAudio, stopTTS]);

  const selectedOption = activeItem?.options.find((option) => option.id === selected);
  const correctOption = activeItem?.options.find((option) => option.id === activeItem.answerId);
  const nextContext = contexts.find(
    (context) => unlockedSet.has(context.id) && !getEscuchaContextStats(session, context).passed
  );

  const showPracticeToggle = v3Context;
  const currentRequest = v3Item
    ? v3PartRequest ?? v3Prompt ?? (selected ? optionRequest(v3Item, selectedOption ?? v3Item.options[0]) : null)
    : null;
  const currentAudioError =
    (currentRequest && audioStates[currentRequest.clipKey]?.error) || audioError;

  const renderV3Exercise = () => {
    if (!activeContext || !v3Item) return null;
    // Las finales deben mostrar siempre su botón de enunciado: es la única
    // forma de marcarlo como escuchado y abrir las opciones.
    if (
      !practiceMode &&
      !canAnswerV3 &&
      !selected &&
      !currentAudioError &&
      v3Item.kind !== "final"
    ) return null;
    const isFinal = v3Item.kind === "final";
    const requestError = currentRequest
      ? audioStates[currentRequest.clipKey]?.status === "error"
      : false;
    const body = (
      <div
        className={cn(
          "space-y-3 rounded-xl border p-3",
          isFinal
            ? "border-sky-500/20 bg-sky-500/[0.03]"
            : "border-amber-400/20 bg-amber-500/[0.025]"
        )}
      >
        {isFinal && (
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[10px] uppercase tracking-label text-zinc-500">
              {t("escuchaFinalQuestion", lang)} {finalQuestionNumber(v3Item.id)}
              {" · "}
              {t("escuchaExercise", lang)} {index + 1} {t("escuchaOf", lang)}{" "}
              {activeContext.items.length}
            </span>
            <Button size="sm" onClick={handlePlayV3Prompt} className="gap-2">
              <Play className="h-4 w-4" />
              {t("escuchaListen", lang)}
            </Button>
          </div>
        )}

        {v3Item.prompt && (practiceMode || canAnswerV3 || selected || isFinal) && (
          <div className="rounded-md border border-amber-500/20 bg-amber-500/[0.06] px-3 py-2">
            <div className="text-[9px] uppercase tracking-label text-amber-300/70">
              {t(isFinal ? "escuchaQuestion" : "escuchaParaphraseInstruction", lang)}
            </div>
            {isFinal && v3Item.promptAudioText && (
              <div className="mt-0.5 font-serif text-sm text-amber-100">
                {v3Item.promptAudioText}
              </div>
            )}
            <div
              className={
                isFinal && v3Item.promptAudioText
                  ? "mt-1 text-[11px] text-amber-200/60"
                  : "mt-0.5 text-sm text-amber-100"
              }
            >
              {v3Item.prompt[lang]}
            </div>
          </div>
        )}

        {canAnswerV3 && !selected && !isFinal && (
          <div className="flex items-center gap-2 text-[10px] text-emerald-200/80">
            <Check className="h-3 w-3" />
            {t("escuchaReady", lang)}
          </div>
        )}

        {currentAudioError && (
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-rose-500/25 bg-rose-500/[0.07] px-3 py-2 text-xs text-rose-200">
            <span>{currentAudioError}</span>
            {requestError && currentRequest && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => retryV3(currentRequest)}
                className="h-6 px-2 text-[10px] text-rose-200"
              >
                {t("escuchaRetryVoice", lang)}
              </Button>
            )}
          </div>
        )}

        {(canAnswerV3 || selected) && (
          <div className="grid gap-2.5">
            {v3Item.options.map((option, optionIndex) => {
              const request = optionRequest(v3Item, option);
              const state = audioStates[request.clipKey] ?? NO_AUDIO_STATE;
              const isAnswer = option.id === v3Item.answerId;
              const isSelected = option.id === selected;
              const isPending = option.id === pendingChoice;
              const isHeard = option.id === heardChoice;
              const answered = !!selected;
              const statusText = answered
                ? isAnswer
                  ? t("escuchaCorrectAnswer", lang)
                  : isSelected
                    ? t("escuchaYourAnswer", lang)
                    : t("escuchaNotChosen", lang)
                : isPending
                  ? t("escuchaPlaying", lang)
                  : state.status === "loading"
                    ? t("escuchaLoading", lang)
                    : isHeard
                      ? t("escuchaReady", lang)
                      : t("escuchaListenOption", lang);
              const tileClass = answered && isAnswer
                ? "border-emerald-400/50 bg-gradient-to-br from-emerald-400/25 to-emerald-700/15 text-emerald-50 shadow-[0_8px_22px_-10px_rgba(16,185,129,0.9)]"
                : answered && isSelected
                  ? "border-rose-400/50 bg-gradient-to-br from-rose-400/25 to-rose-700/15 text-rose-50 shadow-[0_8px_22px_-10px_rgba(244,63,94,0.9)]"
                  : isPending
                    ? "border-amber-400/50 bg-gradient-to-br from-amber-400/25 to-amber-700/15 text-amber-50 shadow-[0_8px_22px_-10px_rgba(251,191,36,0.9)]"
                    : isHeard
                      ? "border-sky-400/50 bg-gradient-to-br from-sky-400/25 to-sky-700/15 text-sky-50 shadow-[0_8px_22px_-10px_rgba(56,189,248,0.9)]"
                      : "border-white/10 bg-gradient-to-br from-white/[0.09] to-white/[0.02] text-zinc-300 group-hover:border-sky-400/40 group-hover:text-sky-100";
              const statusClass = answered && isAnswer
                ? "text-emerald-200/80"
                : answered && isSelected
                  ? "text-rose-200/80"
                  : isPending
                    ? "text-amber-200/80"
                    : isHeard
                      ? "text-sky-200/80"
                      : "text-zinc-500";
              const dotClass = answered && isAnswer
                ? "bg-emerald-400"
                : answered && isSelected
                  ? "bg-rose-400"
                  : isHeard
                    ? "bg-sky-400"
                    : isPending
                      ? "bg-amber-400"
                      : "bg-zinc-600";
              return (
                <div
                  key={option.id}
                  className={cn(
                    "group relative overflow-hidden rounded-2xl border px-3 py-3 transition-all duration-200",
                    answered && isAnswer
                      ? "border-emerald-500/50 bg-gradient-to-r from-emerald-500/[0.12] via-emerald-500/[0.05] to-transparent"
                      : answered && isSelected
                        ? "border-rose-500/50 bg-gradient-to-r from-rose-500/[0.12] via-rose-500/[0.05] to-transparent"
                        : isHeard
                          ? "border-sky-400/40 bg-sky-500/[0.08] shadow-[0_0_0_1px_rgba(56,189,248,0.10)]"
                          : isPending
                            ? "border-amber-400/40 bg-amber-500/[0.08]"
                            : "border-white/[0.07] bg-white/[0.025] hover:-translate-y-0.5 hover:border-sky-400/30 hover:bg-sky-500/[0.06] hover:shadow-lg hover:shadow-sky-950/20"
                  )}
                >
                  <span
                    className={cn(
                      "pointer-events-none absolute -right-10 -top-10 h-24 w-24 rounded-full blur-2xl transition-opacity duration-300",
                      answered && isAnswer
                        ? "bg-emerald-400/10 opacity-100"
                        : answered && isSelected
                          ? "bg-rose-400/10 opacity-100"
                          : isHeard
                            ? "bg-sky-400/10 opacity-100"
                            : isPending
                              ? "bg-amber-400/10 opacity-100"
                              : "bg-sky-400/0 opacity-0 group-hover:bg-sky-400/10 group-hover:opacity-100"
                    )}
                  />
                  <button
                    type="button"
                    aria-label={`${t("escuchaOption", lang)} ${optionIndex + 1}, ${t("escuchaListenOption", lang)}`}
                    onClick={chooseV3}
                    data-option-id={option.id}
                    disabled={!canAnswerV3 || answered || isPending || state.status === "error"}
                    className={cn(
                      "relative z-10 flex w-full items-center gap-3 text-left",
                      answered && "cursor-default"
                    )}
                  >
                    <span
                      className={cn(
                        "relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-all duration-200",
                        tileClass
                      )}
                    >
                      <span className="pointer-events-none absolute inset-0 rounded-xl bg-gradient-to-br from-white/15 to-transparent" />
                      {answered && isAnswer ? (
                        <Check className="relative h-5 w-5 drop-shadow-[0_1px_3px_rgba(0,0,0,0.45)]" />
                      ) : answered && isSelected ? (
                        <X className="relative h-5 w-5 drop-shadow-[0_1px_3px_rgba(0,0,0,0.45)]" />
                      ) : isPending || state.status === "loading" ? (
                        <Volume2 className="relative h-5 w-5 animate-pulse drop-shadow-[0_1px_3px_rgba(0,0,0,0.45)]" />
                      ) : isHeard ? (
                        <Volume2 className="relative h-5 w-5 drop-shadow-[0_1px_3px_rgba(0,0,0,0.45)]" />
                      ) : (
                        <Play className="relative h-5 w-5 fill-current drop-shadow-[0_1px_3px_rgba(0,0,0,0.45)]" />
                      )}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-medium text-zinc-100">
                        {t("escuchaOption", lang)} {optionIndex + 1}
                      </span>
                      <span className={cn("mt-1 flex items-center gap-1.5 text-[10px]", statusClass)}>
                        <span className={cn("h-1.5 w-1.5 rounded-full shadow-[0_0_6px_currentColor]", dotClass)} />
                        {statusText}
                      </span>
                    </span>
                  </button>
                  {isHeard && !answered && (
                    <div className="relative z-10 mt-3">
                      <Button
                        type="button"
                        onClick={confirmV3}
                        className="flex w-full justify-center gap-2 rounded-xl border-0 bg-gradient-to-r from-sky-500 to-emerald-500 text-white shadow-[0_10px_26px_-10px_rgba(56,189,248,0.85)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-10px_rgba(56,189,248,0.95)]"
                      >
                        <Check className="h-4 w-4" />
                        {t("escuchaConfirmChoice", lang)}
                      </Button>
                    </div>
                  )}
                  {state.status === "error" && !answered && (
                    <div className="relative z-10 mt-2 flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[10px] text-rose-300">
                        {t("escuchaAudioErrorV3", lang)}
                      </span>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => retryV3(request)}
                        className="h-5 px-1 text-[9px] text-rose-300"
                      >
                        {t("escuchaRetryVoice", lang)}
                      </Button>
                    </div>
                  )}
                  {answered && (
                    <div
                      className={cn(
                        "relative z-10 mt-2 rounded-lg border-l-2 px-2.5 py-2 text-[11px] leading-snug",
                        isAnswer
                          ? "border-emerald-400/50 bg-emerald-500/[0.06]"
                          : "border-rose-400/50 bg-rose-500/[0.05]"
                      )}
                    >
                      <div className="font-serif text-zinc-100">
                        {option.revealText ?? option.text}
                      </div>
                      {option.id !== v3Item.answerId && option.why[lang] && (
                        <div className="mt-1 text-zinc-400">
                          <span className="text-zinc-500">{t("escuchaWhyWrong", lang)}: </span>
                          {option.why[lang]}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {selected && (
          <div className="space-y-2.5 rounded-lg border border-white/[0.07] bg-white/[0.02] p-3">
            <div className="flex flex-wrap items-center gap-2">
              {selected === v3Item.answerId ? (
                <Badge variant="outline" className="border-emerald-500/30 bg-emerald-500/10 text-emerald-300">
                  <Check className="h-3 w-3 mr-1" />
                  {t("escuchaCorrect", lang)}
                </Badge>
              ) : (
                <Badge variant="outline" className="border-rose-500/30 bg-rose-500/10 text-rose-300">
                  <X className="h-3 w-3 mr-1" />
                  {t("escuchaIncorrect", lang)}
                </Badge>
              )}
              {correctOption && (
                <span className="text-[11px] text-zinc-400 font-serif">
                  {t("escuchaCorrectAnswer", lang)}: {correctOption.revealText ?? correctOption.text}
                </span>
              )}
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {selectedOption && (
                <Button variant="outline" size="sm" onClick={() => replayV3Option(selectedOption)} className="gap-2">
                  <Volume2 className="h-4 w-4" />
                  {t("escuchaReplay", lang)}
                </Button>
              )}
              <Button onClick={advance} className="gap-2">
                {t(practiceMode ? "escuchaContinue" : "escuchaPartNext", lang)}
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        )}

      </div>
    );
    return isFinal ? body : (
      <div className="ml-3 border-l-2 border-amber-400/30 pl-3">{body}</div>
    );
  };

  const finalExercise = v3Item?.kind === "final" ? renderV3Exercise() : null;

  return (
    <div className="space-y-5">
      <Card className="border-white/[0.06] bg-white/[0.02]">
        <CardHeader className="pb-3">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="flex items-start gap-3">
              <div className="relative rounded-xl border border-sky-400/30 bg-gradient-to-br from-sky-400/20 to-sky-700/10 p-2.5 text-sky-100 shadow-[0_8px_24px_-12px_rgba(56,189,248,0.9)]">
                <span className="pointer-events-none absolute inset-0 rounded-xl bg-gradient-to-br from-white/15 to-transparent" />
                <Headphones className="relative h-5 w-5 drop-shadow-[0_1px_3px_rgba(0,0,0,0.45)]" />
              </div>
              <div>
                <CardTitle className="font-serif text-xl text-zinc-100">
                  {t("escuchaTitle", lang)}
                </CardTitle>
                <p className="text-xs text-zinc-400 mt-1 max-w-2xl">
                  {t("escuchaSubtitle", lang)}
                </p>
                <p className="text-[10px] text-zinc-500 mt-1">
                  {t("escuchaSessionOnly", lang)}
                </p>
              </div>
            </div>
            {!showPracticeToggle && (
              <div className="min-w-[190px]">
                <label htmlFor="escucha-voice-select" className="block text-[10px] uppercase tracking-label text-zinc-500 mb-1">
                  {t("escuchaVoice", lang)}
                </label>
                <select
                  id="escucha-voice-select"
                  value={voice}
                  onChange={(event) => {
                    stopTTS();
                    setVoice(event.target.value);
                    setStoryHeard({});
                    setPlayingStory(false);
                    setPlayingSegmentId(null);
                  }}
                  className="w-full rounded-md border border-white/10 bg-zinc-900/80 px-2 py-1.5 text-xs text-zinc-200"
                >
                  <option value={VOICE_EDGE_FEMALE}>{t("escuchaVoiceSvetlana", lang)}</option>
                  <option value={VOICE_GOOGLE}>{t("escuchaVoiceGoogle", lang)}</option>
                  <option value={VOICE_EDGE_MALE}>{t("escuchaVoiceDmitry", lang)}</option>
                  <option value={VOICE_POLLY_FEMALE}>{t("escuchaVoiceTatyana", lang)}</option>
                  <option value={VOICE_POLLY_MALE}>{t("escuchaVoiceMaxim", lang)}</option>
                </select>
                <p className="text-[9px] text-zinc-500 mt-1 leading-snug">
                  {t("escuchaVoiceHint", lang)}
                </p>
              </div>
            )}
          </div>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[10px] uppercase tracking-label text-zinc-500">
              {t("escuchaLevel", lang)}
            </span>
            {ESCUCHA_LEVELS.map((item) => (
              <button
                key={item}
                onClick={() => resetSession(item)}
                className={cn(
                  "rounded-full border px-3 py-1 text-xs font-medium transition-colors",
                  item === level
                    ? "border-sky-500/40 bg-sky-500/15 text-sky-200"
                    : "border-white/[0.08] bg-white/[0.03] text-zinc-400 hover:text-zinc-200"
                )}
              >
                {item}
              </button>
            ))}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => resetSession(level)}
              className="ml-auto h-7 text-[10px] text-zinc-500 hover:text-amber-300"
            >
              <RotateCcw className="h-3 w-3 mr-1" />
              {t("escuchaRestart", lang)}
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card className="border-white/[0.06] bg-white/[0.02]">
        <CardContent className="flex flex-wrap items-center gap-2 py-3">
          <span className="text-[10px] uppercase tracking-label text-zinc-500">
            {t("escuchaContexts", lang)}
          </span>
        {contexts.map((context) => {
          const contextStats = getEscuchaContextStats(session, context);
          const open = unlockedSet.has(context.id);
          return (
            <button
              key={context.id}
              onClick={() => openContext(context.id)}
              disabled={!open}
              className={cn(
                "rounded-md border px-2.5 py-1.5 text-xs transition-colors",
                context.id === activeContext?.id
                  ? "border-amber-500/40 bg-amber-500/10 text-amber-200"
                  : open
                    ? "border-white/[0.08] bg-white/[0.03] text-zinc-300 hover:text-zinc-100"
                    : "border-white/[0.05] bg-white/[0.01] text-zinc-600"
              )}
            >
              <span className="font-serif">{context.labelRu}</span>
              <span className="ml-2 text-[9px] opacity-70">
                {open ? `${contextStats.pct}%` : t("escuchaLocked", lang)}
              </span>
              {!open && <Lock className="inline h-3 w-3 ml-1" />}
            </button>
          );
        })}
        </CardContent>
      </Card>

      {!activeContext && (
        <Card className="border-white/[0.06] bg-white/[0.02]">
          <CardContent className="p-6 text-sm text-zinc-400">
            {t("escuchaUnlockHint", lang)}
          </CardContent>
        </Card>
      )}

      {activeContext && stats && (
        <Card className="border-white/[0.06] bg-white/[0.02]">
          <CardHeader className="pb-3">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="border-sky-500/25 bg-sky-500/10 text-sky-200 font-serif">
                    {activeContext.labelRu}
                  </Badge>
                  {stats.passed && (
                    <Badge variant="outline" className="border-emerald-500/25 bg-emerald-500/10 text-emerald-300">
                      <Check className="h-3 w-3 mr-1" />
                      {t("escuchaContextPassed", lang)}
                    </Badge>
                  )}
                </div>
                <CardTitle className="font-serif text-lg text-zinc-100 mt-2">
                  {activeContext.title[lang]}
                </CardTitle>
                <p className="text-xs text-zinc-400 mt-1">{activeContext.description[lang]}</p>
              </div>
              <div className="w-44 shrink-0 space-y-1.5">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-[9px] uppercase tracking-label text-zinc-500">
                    {t("escuchaProgress", lang)}
                  </span>
                  <span className="font-mono text-xs text-sky-300">{stats.pct}%</span>
                </div>
                <div className="h-1 overflow-hidden rounded-full bg-white/[0.06]">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-sky-500 to-emerald-400 transition-all duration-300"
                    style={{ width: `${stats.pct}%` }}
                  />
                </div>
                <div className="flex justify-between gap-2 text-[9px] uppercase tracking-label text-zinc-500">
                  <span>
                    {t("escuchaAnswered", lang)} {stats.answered}/{stats.total}
                  </span>
                  <span className="text-emerald-300/80">
                    {t("escuchaHits", lang)} {stats.correct}/{stats.total}
                  </span>
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {finished ? (
              <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-5 text-center space-y-3">
                <div className="text-lg font-serif text-zinc-100">
                  {stats.passed ? t("escuchaContextPassed", lang) : t("escuchaContextPending", lang)}
                </div>
                <div className="text-3xl font-mono text-sky-300">{stats.pct}%</div>
                <p className="text-xs text-zinc-400">
                  {stats.correct}/{stats.total} ·{" "}
                  {v3Context ? t("escuchaGateHint", lang) : t("escuchaGateHintGeneric", lang)}
                </p>
                <div className="flex flex-wrap justify-center gap-2">
                  {nextContext && (
                    <Button onClick={() => openContext(nextContext.id)} className="gap-2">
                      {t("escuchaNextContext", lang)}
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  )}
                  <Button
                    variant="outline"
                    onClick={() => {
                      stopTTS();
                      stopEscuchaAudio();
                      setIndex(0);
                      setSelected(null);
                      setHighlightSegmentIds([]);
                    }}
                    className="gap-2"
                  >
                    <RotateCcw className="h-4 w-4" />
                    {t("escuchaRepeatContext", lang)}
                  </Button>
                  {v3Context && (
                    <Button variant="ghost" onClick={newAttempt} className="gap-2">
                      <RotateCcw className="h-4 w-4" />
                      {t("escuchaNewAttempt", lang)}
                    </Button>
                  )}
                </div>
                {v3Context && (
                  <p className="text-[10px] text-zinc-500">{t("escuchaNewAttemptHint", lang)}</p>
                )}
              </div>
            ) : v3Context && activeContext.parts ? (
              <>
                <div className="rounded-lg border border-sky-500/15 bg-sky-500/[0.04] p-3 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-medium text-sky-200">{t("escuchaStory", lang)}</span>
                    {showPracticeToggle && (
                      <button
                        role="switch"
                        aria-checked={practiceMode}
                        onClick={() => {
                          stopEscuchaAudio();
                          setPracticeMode((current) => !current);
                          setHighlightSegmentIds([]);
                          setPendingChoice(null);
                          pendingChoiceRef.current = null;
                        }}
                        className={cn(
                          "rounded-full border px-3 py-1 text-[10px] transition-colors",
                          practiceMode
                            ? "border-amber-500/40 bg-amber-500/10 text-amber-200"
                            : "border-white/[0.08] bg-white/[0.03] text-zinc-400 hover:text-zinc-200"
                        )}
                      >
                        {t("escuchaPracticeMode", lang)}
                      </button>
                    )}
                  </div>
                  {practiceMode && (
                    <p className="text-[10px] text-amber-200/70">
                      {t("escuchaPracticeHint", lang)}
                    </p>
                  )}

                  {revealedStory.length > 0 && (
                    <div className="rounded-lg border border-white/[0.06] bg-black/10 px-3 py-2">
                      <div className="text-[10px] uppercase tracking-label text-sky-300/80">
                        {t("escuchaStoryTranscript", lang)} · {revealedStory.length}{" "}
                        {revealedStory.length === 1
                          ? t("escuchaSegment", lang)
                          : t("escuchaSegments", lang)}
                      </div>
                      <div className="mt-3 space-y-3 border-l-2 border-sky-500/25 pl-4">
                        {storyBlocks.map((block) =>
                          block.kind === "narration" ? (
                            <p
                              key={block.key}
                              className="font-serif text-[12px] leading-[1.75] text-zinc-300 text-justify"
                            >
                              {block.segments.map((segment, index) => (
                                <span
                                  key={segment.id}
                                  className={
                                    highlightedSegments.has(segment.id)
                                      ? "-mx-0.5 rounded bg-amber-300/25 px-0.5 text-amber-50"
                                      : undefined
                                  }
                                >
                                  {index > 0 ? " " : ""}
                                  {segment.text}
                                </span>
                              ))}
                            </p>
                          ) : (
                            <div
                              key={block.key}
                              className="grid grid-cols-[5.5rem_1fr] items-baseline gap-x-3"
                            >
                              <span className="text-right text-[10px] font-medium uppercase tracking-wider text-sky-300/75">
                                {block.speaker}:
                              </span>
                              <p
                                className={cn(
                                  "font-serif text-[12px] leading-[1.7] text-zinc-200",
                                  highlightedSegments.has(block.segmentId) &&
                                    "-mx-1 rounded bg-amber-300/25 px-1 text-amber-50"
                                )}
                              >
                                {block.text}
                              </p>
                            </div>
                          )
                        )}
                      </div>
                    </div>
                  )}

                  {!isFinalPhase && (
                  <div className="space-y-2">
                    {orderedParts.map((part) => {
                      const partItem = activeContext.items.find(
                        (item) => item.kind === "part" && item.partId === part.id
                      );
                      const answered = !!partItem && partItem.id in session.firstAttempts;
                      const isCurrent = v3Item?.partId === part.id;
                      const isNext = part.id === nextUnansweredPartId && !isCurrent;
                      const state = audioStates[part.audioKey] ?? NO_AUDIO_STATE;
                      const segments = part.segmentIds.flatMap(
                        (id) => story.find((entry) => entry.id === id) ?? []
                      );
                      return (
                        <div key={part.id} className="space-y-2">
                        <div
                          className={cn(
                            "group rounded-xl border p-3 transition-all duration-200",
                            isCurrent
                              ? "border-amber-400/40 bg-gradient-to-br from-amber-500/[0.10] via-amber-500/[0.04] to-transparent shadow-[0_0_0_1px_rgba(251,191,36,0.06)]"
                              : isNext
                                ? "border-sky-400/30 bg-gradient-to-br from-sky-500/[0.08] to-transparent"
                                : answered
                                  ? "border-emerald-500/15 bg-emerald-500/[0.03] opacity-90"
                                  : "border-white/[0.06] bg-white/[0.02]"
                          )}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex min-w-0 items-center gap-2">
                              <span
                                className={cn(
                                  "flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border font-mono text-[10px] transition-colors",
                                  isCurrent
                                    ? "border-amber-400/40 bg-amber-400/15 text-amber-100"
                                    : answered
                                      ? "border-emerald-400/30 bg-emerald-400/10 text-emerald-200"
                                      : "border-white/10 bg-white/[0.04] text-zinc-400"
                                )}
                              >
                                {answered ? <Check className="h-3.5 w-3.5" /> : part.id.slice(-1)}
                              </span>
                              <div className="min-w-0">
                                <div className="truncate text-[11px] font-medium text-zinc-200">
                                  {part.label[lang]}
                                </div>
                                {isCurrent && (
                                  <div className="mt-0.5 text-[9px] uppercase tracking-label text-amber-300/80">
                                    {t("escuchaExercise", lang)} {index + 1}
                                  </div>
                                )}
                                {isNext && (
                                  <div className="mt-0.5 text-[9px] uppercase tracking-label text-sky-300/80">
                                    {t("escuchaPartNext", lang)}
                                  </div>
                                )}
                                {answered && !isCurrent && !isNext && (
                                  <div className="mt-0.5 text-[9px] uppercase tracking-label text-emerald-300/70">
                                    {t("escuchaPartDone", lang)}
                                  </div>
                                )}
                              </div>
                            </div>
                            {(isCurrent || answered) && (
                              <Button
                                size="sm"
                                variant={isCurrent ? "default" : "outline"}
                                onClick={() => {
                                  if (isCurrent) void handlePlayV3Part();
                                  else void playPartClip(part);
                                }}
                                className={cn(
                                  "h-8 shrink-0 gap-1.5 rounded-xl px-3 text-[10px]",
                                  isCurrent
                                    ? "border-0 bg-gradient-to-r from-amber-400 to-amber-500 text-amber-950 shadow-[0_8px_22px_-10px_rgba(251,191,36,0.9)] hover:from-amber-300 hover:to-amber-400"
                                    : "border-emerald-500/20 text-emerald-200/80"
                                )}
                              >
                                {state.status === "loading" || state.status === "playing" ? (
                                  <Volume2 className="relative h-3.5 w-3.5 animate-pulse drop-shadow-[0_1px_3px_rgba(0,0,0,0.4)]" />
                                ) : (
                                  <Play className="relative h-3.5 w-3.5 fill-current drop-shadow-[0_1px_3px_rgba(0,0,0,0.4)]" />
                                )}
                                {state.status === "loading"
                                  ? t("escuchaLoading", lang)
                                  : state.status === "playing"
                                    ? t("escuchaPlaying", lang)
                                    : answered || state.status === "played"
                                      ? t("escuchaReplay", lang)
                                      : t("escuchaListen", lang)}
                              </Button>
                            )}
                          </div>
                          <div className="mt-2 text-[10px] text-zinc-500">
                            {segments.length}{" "}
                            {segments.length === 1
                              ? t("escuchaSegment", lang)
                              : t("escuchaSegments", lang)}
                          </div>
                        </div>
                        {isCurrent && v3Item?.kind === "part" && renderV3Exercise()}
                        </div>
                      );
                    })}
                  </div>
                  )}
                </div>

                {finalExercise && <div className="mt-3">{finalExercise}</div>}

                <div className="border-t border-white/[0.06] pt-3 text-[10px] text-zinc-500">
                  {t("escuchaNonOfficial", lang)}
                </div>
              </>
            ) : activeItem ? (
              <>
                {isStoryContext && (
                  <div className="rounded-lg border border-sky-500/15 bg-sky-500/[0.04] p-3 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <div className="text-xs font-medium text-sky-200">
                          {t("escuchaStory", lang)} · {story.length}{" "}
                          {story.length === 1
                            ? t("escuchaSegment", lang)
                            : t("escuchaSegments", lang)}
                        </div>
                        <p className="text-[10px] text-zinc-500 mt-0.5 max-w-lg">
                          {t(v3Context ? "escuchaStoryHelpV3" : "escuchaStoryHelp", lang)}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button size="sm" onClick={handlePlayStory} disabled={loading} className="gap-2">
                          {loading && playingStory ? (
                            <Volume2 className="h-4 w-4 animate-pulse" />
                          ) : (
                            <Play className="h-4 w-4" />
                          )}
                          {loading && playingStory
                            ? t("escuchaPlayingStory", lang)
                            : t("escuchaPlayStory", lang)}
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={resetStory}
                          className="h-7 text-[10px] text-zinc-500 hover:text-amber-300"
                        >
                          <RotateCcw className="h-3 w-3 mr-1" />
                          {t("escuchaResetStory", lang)}
                        </Button>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-[10px] text-zinc-500">
                      <span>{t("escuchaSegmentsHeard", lang)}</span>
                      <span className="font-mono text-sky-300">{heardSegments}/{story.length}</span>
                    </div>
                    {!storyComplete && (
                      <div className="text-[10px] text-zinc-500">{t("escuchaTextLater", lang)}</div>
                    )}
                    <div className="grid gap-1.5 sm:grid-cols-2">
                      {story.map((segment, segmentIndex) => (
                        <button
                          key={segment.id}
                          onClick={() => handlePlaySegment(segment)}
                          disabled={loading}
                          className={cn(
                            "rounded-md border px-2 py-1.5 text-left text-[11px] transition-colors",
                            playingSegmentId === segment.id
                              ? "border-amber-500/40 bg-amber-500/10"
                              : storyHeard[segment.id]
                                ? "border-sky-500/25 bg-sky-500/[0.06]"
                                : "border-white/[0.06] bg-white/[0.02] hover:border-sky-500/25"
                          )}
                        >
                          <span className="flex items-center gap-2">
                            <span className="font-mono text-[9px] text-zinc-500">
                              {segmentIndex + 1}
                            </span>
                            <span className="font-serif text-zinc-200">{segment.speaker}</span>
                            {storyHeard[segment.id] && (
                              <Check className="h-3 w-3 text-sky-300" />
                            )}
                            {playingSegmentId === segment.id && (
                              <Volume2 className="h-3 w-3 animate-pulse text-amber-300" />
                            )}
                          </span>
                          {(storyComplete || !!selected) && (
                            <span className="mt-1 block font-serif text-zinc-400">
                              {segment.text}
                            </span>
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[10px] uppercase tracking-label text-zinc-500">
                    {isStoryContext ? t("escuchaQuestion", lang) : t("escuchaExercise", lang)}{" "}
                    {index + 1} {t("escuchaOf", lang)} {activeContext.items.length}
                  </span>
                  <div className="flex items-center gap-2">
                    {!isStoryContext && (
                      <Button
                        size="sm"
                        variant={heard[activeItem.id] ? "outline" : "default"}
                        onClick={handlePlay}
                        disabled={loading}
                        className="gap-2"
                      >
                        {loading && playingId === activeItem.id ? (
                          <Volume2 className="h-4 w-4 animate-pulse" />
                        ) : (
                          <Play className="h-4 w-4" />
                        )}
                        {loading && playingId === activeItem.id
                          ? t("escuchaPlaying", lang)
                          : heard[activeItem.id]
                            ? t("escuchaReplay", lang)
                            : t("escuchaListen", lang)}
                      </Button>
                    )}
                    {storyComplete && (
                      <Badge variant="outline" className="border-sky-500/25 bg-sky-500/10 text-[9px] text-sky-300">
                        <Check className="h-3 w-3 mr-1" />
                        {t("escuchaStoryReady", lang)}
                      </Badge>
                    )}
                  </div>
                </div>

                {!canAnswer && (
                  <div className="rounded-md border border-sky-500/20 bg-sky-500/[0.06] px-3 py-2 text-xs text-sky-200/90">
                    {isStoryContext
                      ? t("escuchaPlayStoryFirst", lang)
                      : t("escuchaPlayFirst", lang)}
                  </div>
                )}
                {isStoryContext && activeItem.prompt && (
                  <div className="rounded-md border border-amber-500/20 bg-amber-500/[0.06] px-3 py-2">
                    <div className="text-[9px] uppercase tracking-label text-amber-300/70">
                      {t("escuchaQuestion", lang)}
                    </div>
                    <div className="text-sm text-amber-100 mt-0.5">
                      {activeItem.prompt[lang]}
                    </div>
                  </div>
                )}
                {currentAudioError && (
                  <div className="rounded-md border border-rose-500/25 bg-rose-500/[0.07] px-3 py-2 text-xs text-rose-200">
                    {currentAudioError}
                  </div>
                )}
                {error && !currentAudioError && (
                  <div className="rounded-md border border-amber-500/25 bg-amber-500/[0.07] px-3 py-2 text-xs text-amber-200">
                    {error}
                  </div>
                )}

                <div className="grid gap-2">
                  {activeItem.options.map((option) => {
                    const isAnswer = option.id === activeItem.answerId;
                    const isSelected = option.id === selected;
                    const showCorrect = !!selected && isAnswer;
                    const showWrong = !!selected && isSelected && !isAnswer;
                    return (
                      <button
                        key={option.id}
                        onClick={() => choose(option)}
                        disabled={!canAnswer || !!selected}
                        className={cn(
                          "w-full flex items-start gap-2 rounded-md border px-3 py-2.5 text-left text-sm font-serif transition-colors",
                          showCorrect
                            ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-100"
                            : showWrong
                              ? "border-rose-500/40 bg-rose-500/10 text-rose-100"
                              : !canAnswer || selected
                                ? "border-white/[0.05] bg-white/[0.01] text-zinc-500"
                                : "border-white/[0.08] bg-white/[0.03] text-zinc-200 hover:border-amber-500/30 hover:bg-amber-500/[0.06]"
                        )}
                      >
                        <span className="mt-0.5 shrink-0">
                          {showCorrect ? (
                            <Check className="h-4 w-4 text-emerald-300" />
                          ) : showWrong ? (
                            <X className="h-4 w-4 text-rose-300" />
                          ) : (
                            <span className="block h-4 w-4 rounded-full border border-white/15" />
                          )}
                        </span>
                        <span>{option.text}</span>
                      </button>
                    );
                  })}
                </div>

                {selected && (
                  <div className="space-y-3 rounded-lg border border-white/[0.07] bg-white/[0.02] p-3">
                    <div className="flex items-center gap-2">
                      {selected === activeItem.answerId ? (
                        <Badge variant="outline" className="border-emerald-500/30 bg-emerald-500/10 text-emerald-300">
                          <Check className="h-3 w-3 mr-1" />
                          {t("escuchaCorrect", lang)}
                        </Badge>
                      ) : (
                        <Badge variant="outline" className="border-rose-500/30 bg-rose-500/10 text-rose-300">
                          <X className="h-3 w-3 mr-1" />
                          {t("escuchaIncorrect", lang)}
                        </Badge>
                      )}
                      {correctOption && (
                        <span className="text-[11px] text-zinc-400 font-serif">
                          {t("escuchaCorrectAnswer", lang)}: {correctOption.text}
                        </span>
                      )}
                    </div>
                    {selectedOption && selectedOption.why[lang] && (
                      <div className="text-xs text-zinc-300">
                        <span className="text-zinc-500">{t("escuchaWhyWrong", lang)}: </span>
                        {selectedOption.why[lang]}
                      </div>
                    )}
                    <details className="text-xs text-zinc-400">
                      <summary className="cursor-pointer text-zinc-500 hover:text-zinc-300">
                        {t("escuchaWhyWrong", lang)}
                      </summary>
                      <ul className="mt-2 space-y-1 pl-4 list-disc">
                        {activeItem.options
                          .filter((option) => option.id !== activeItem.answerId && option.why[lang])
                          .map((option) => (
                            <li key={option.id}>
                              <span className="font-serif">{option.text}</span> — {option.why[lang]}
                            </li>
                          ))}
                      </ul>
                    </details>
                    <Button onClick={advance} className="gap-2">
                      {t("escuchaContinue", lang)}
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>
                )}

                <div className="border-t border-white/[0.06] pt-3 text-[10px] text-zinc-500">
                  {t("escuchaNonOfficial", lang)}
                </div>
              </>
            ) : null}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
