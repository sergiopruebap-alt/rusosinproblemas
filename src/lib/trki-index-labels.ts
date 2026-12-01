import type { TrkiLevelInfo } from "./trki-exams";
import type { Lang } from "./i18n";

// Etiquetas para el ÍNDICE de «ТРКИ · Экзамены». No tocan los bancos ni el
// simulacro: solo muestran el nivel y su nombre. Los субтесты y sus cuotas
// viven en `TRKI_LEVELS` y se consultan en el tooltip de la entrada.
function taskWord(n: number, lang: Lang): string {
  if (lang === "en") return n === 1 ? "task" : "tasks";
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 === 1 && mod100 !== 11) return "задание";
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return "задания";
  return "заданий";
}

/** `ТЭУ — Elemental`, sin el prefijo `A1 ·` del título completo. */
export function trkiIndexName(info: TrkiLevelInfo, lang: Lang): string {
  const title = lang === "es" ? info.titleEs : info.titleEn;
  return title.replace(/^[^·]+·\s*/, "");
}

/** `ТЭУ/А1 · Вариант 2 · oficial · 124 заданий / 160 мин` */
export function trkiIndexTooltip(info: TrkiLevelInfo, lang: Lang): string {
  const variant = info.variants[0];
  const label = lang === "es" ? variant?.labelEs : variant?.labelEn;
  const tasks = variant?.subtests.reduce((n, s) => n + (s.simulacroCount ?? 0), 0) ?? 0;
  const minutes = variant?.subtests.reduce((n, s) => n + s.timeLimitMin, 0) ?? 0;
  const counts = `${tasks} ${taskWord(tasks, lang)} / ${minutes} ${lang === "es" ? "мин" : "min"}`;
  return `${info.cefrCode} · ${label ?? ""} · ${counts}`;
}
