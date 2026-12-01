// Tipos del corpus de Escucha. Los textos son adaptaciones originales de
// situaciones reales; no copian libros ni exámenes y se citan como inspiración.
// La versión 3 añade la historia continua por partes sin migrar la rama clásica.

export type EscuchaLevel = "A1" | "A2" | "B1" | "B2";

export const ESCUCHA_LEVELS: readonly EscuchaLevel[] = ["A1", "A2", "B1", "B2"];

export const ESCUCHA_CONTENT_VERSION = 3;

// Un contexto se aprueba con el 80 % y todos los ejercicios respondidos:
// 4/5, 5/6, 7/8, 8/9, 9/10, 10/11, 10/12, 11/13 o 15/18.
export const ESCUCHA_PASS_RATIO = 0.8;

export type EscuchaTrapKind =
  | "direccion"
  | "lugar"
  | "tiempo"
  | "numero"
  | "negacion"
  | "persona"
  | "caso"
  | "palabra";

export type EscuchaItemKind = "classic" | "part" | "final";
export type EscuchaRole = "dialogue" | "narrator" | "option";
export type EscuchaVoiceId = "svetlana" | "dmitry";
export type EscuchaExpectedProvider = "ttsmp3" | "edge";

export interface EscuchaText {
  es: string;
  en: string;
}

export interface EscuchaOption {
  id: string;
  // Texto de la rama clásica. En v3 se mantiene para no romper el validador
  // antiguo, pero la pantalla usa revealText.
  text: string;
  why: EscuchaText;
  // Campos exclusivos de v3: solo audio hasta responder.
  audioText?: string;
  revealText?: string;
  voiceId?: EscuchaVoiceId;
  role?: EscuchaRole;
  audioKey?: string;
}

export interface EscuchaMetrics {
  words: number;
  chars: number;
  clauses: number;
  newWords: number;
}

export interface EscuchaSource {
  label: string;
  reference: string;
}

export interface EscuchaSpeaker {
  id: string;
  displayNameRu: string;
  voiceId: EscuchaVoiceId;
  role: EscuchaRole;
  expectedProvider: EscuchaExpectedProvider;
}

export interface EscuchaPart {
  id: string;
  label: EscuchaText;
  segmentIds: readonly string[];
  audioKey: string;
}

// Un fragmento es una intervención reproducible dentro de una historia.
// En v3 speakerId resuelve la voz desde el registro; speaker se conserva
// solo para contextos clásicos que aún no se migran.
export interface EscuchaSegment {
  id: string;
  speaker?: string;
  speakerId?: string;
  text: string;
}

export interface EscuchaItem {
  id: string;
  level: EscuchaLevel;
  contextId: string;
  // En un ítem clásico es el texto reproducido. En v3 es la paráfrasis
  // correcta usada para métricas; la reproducción sale de audioKey.
  audio: string;
  options: readonly EscuchaOption[];
  answerId: string;
  trap: EscuchaTrapKind;
  source: EscuchaSource;
  metrics: EscuchaMetrics;
  // Solo en contextos con historia: pregunta y fragmentos que la responden.
  prompt?: EscuchaText;
  segmentIds?: readonly string[];
  // Campos de la rama v3.
  kind?: EscuchaItemKind;
  partId?: string;
  promptAudioId?: string;
  promptAudioText?: string;
  paraphrase?: boolean;
  audioKey?: string;
}

export interface EscuchaContext {
  id: string;
  level: EscuchaLevel;
  labelRu: string;
  title: EscuchaText;
  description: EscuchaText;
  requires: readonly string[];
  items: readonly EscuchaItem[];
  // Opcional: diálogo/relato continuo con 20 o más intervenciones.
  story?: readonly EscuchaSegment[];
  parts?: readonly EscuchaPart[];
  speakers?: readonly EscuchaSpeaker[];
}

export function countEscuchaWords(value: string): number {
  const trimmed = value.trim();
  return trimmed ? trimmed.split(/\s+/).length : 0;
}

export function countEscuchaClauses(value: string): number {
  const parts = value.split(/[.!?…]+/).filter((part) => part.trim().length > 0);
  return Math.max(1, parts.length);
}

export function isEscuchaV3Context(context: EscuchaContext): boolean {
  return (context.parts?.length ?? 0) > 0;
}

export function escuchaProviderForVoice(
  voiceId: EscuchaVoiceId
): EscuchaExpectedProvider {
  // Las dos voces canónicas de v3 salen de Microsoft Edge: no hay tope diario.
  return "edge";
}

export function escuchaVoiceForRole(
  voiceId: EscuchaVoiceId,
  role: EscuchaRole
): EscuchaVoiceId {
  return role === "narrator" || role === "option" ? "svetlana" : voiceId;
}

export function findEscuchaSpeaker(
  context: EscuchaContext,
  speakerId: string | undefined
): EscuchaSpeaker | undefined {
  if (!speakerId) return undefined;
  return context.speakers?.find((speaker) => speaker.id === speakerId);
}
