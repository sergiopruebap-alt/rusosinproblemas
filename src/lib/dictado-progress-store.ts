// Almacenamiento propio de Dictado. No importa la store de SRS ni comparte
// claves con el resto de la aplicación. Solo se lee y escribe en el cliente.

import { emptyProgressState, type ProgressState } from "./dictado-progress";

export const PROGRESS_KEY = "dictado-progress:v1:local-default";

function isProgressState(value: unknown): value is ProgressState {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return false;
  const candidate = value as Partial<ProgressState>;
  return (
    candidate.schemaVersion === 1 &&
    typeof candidate.profileId === "string" &&
    typeof candidate.approvals === "object" &&
    candidate.approvals !== null &&
    !Array.isArray(candidate.approvals) &&
    typeof candidate.history === "object" &&
    candidate.history !== null &&
    !Array.isArray(candidate.history)
  );
}

export function loadProgress(): ProgressState {
  if (typeof window === "undefined") return emptyProgressState();
  try {
    const raw = window.localStorage.getItem(PROGRESS_KEY);
    if (!raw) return emptyProgressState();
    const parsed: unknown = JSON.parse(raw);
    if (!isProgressState(parsed)) return emptyProgressState();
    return parsed;
  } catch {
    return emptyProgressState();
  }
}

export function saveProgress(state: ProgressState): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(PROGRESS_KEY, JSON.stringify(state));
  } catch {
    // Almacenamiento lleno o bloqueado: el ejercicio sigue funcionando en memoria.
  }
}

export function clearProgress(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(PROGRESS_KEY);
  } catch {
    // Nada que limpiar si el navegador bloquea el almacenamiento.
  }
}
