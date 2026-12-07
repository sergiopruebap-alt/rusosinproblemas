import { CheckCircle2, Info, XCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { t } from "@/lib/i18n";
import { renderRu } from "@/lib/kalinka/normalize";
import type { KalinkaItem, KalinkaOutcome } from "@/lib/kalinka/types";

export function ItemFeedback({
  item,
  outcome,
  lang,
  focus,
  hideKey,
  userAnswer,
  change,
  selfOk,
}: {
  item: KalinkaItem;
  outcome: KalinkaOutcome;
  lang: "es" | "en";
  /** Justificación del ejercicio (regla/excepción), según el idioma activo. */
  focus?: string;
  /** La clave ya se explica en la propia tarea (p. ej. el resumen de clasificación). */
  hideKey?: boolean;
  /** Lo que respondió el usuario; se muestra tachado cuando es incorrecto. */
  userAnswer?: string;
  /** Cambio concreto de forma de la respuesta («газета → газету (-а → +у)»). */
  change?: string;
  /** En autoevaluación, si el usuario dijo que lo hizo bien. */
  selfOk?: boolean;
}) {
  const isCorrect = outcome === "correct";
  const isSelf = outcome === "self";
  const review = isSelf && !selfOk; // autoevaluado «para repasar»
  const wrong = !isCorrect && !isSelf;
  const Icon = isCorrect || (isSelf && selfOk) ? CheckCircle2 : review ? Info : XCircle;
  const tone = isCorrect || (isSelf && selfOk)
    ? "border-emerald-500/40 bg-emerald-500/[0.08]"
    : review
      ? "border-amber-500/35 bg-amber-500/[0.07]"
      : "border-red-500/40 bg-red-500/[0.08]";
  const toneText = isCorrect || (isSelf && selfOk) ? "text-emerald-200" : review ? "text-amber-200" : "text-red-200";
  const title = isCorrect
    ? (lang === "es" ? "Correcto" : "Correct")
    : isSelf
      ? selfOk
        ? (lang === "es" ? "Bien (autoevaluación)" : "Good (self-evaluation)")
        : (lang === "es" ? "Para repasar (autoevaluación)" : "To review (self-evaluation)")
      : (lang === "es" ? "Incorrecto" : "Incorrect");
  return (
    <div className={cn("rounded-lg border p-4 space-y-2.5", tone)} aria-live="polite">
      <div className={cn("flex items-center gap-2 text-base font-semibold", toneText)}>
        <Icon className="h-5 w-5 shrink-0" />
        {title}
      </div>
      {wrong && userAnswer && (
        <div className="text-sm">
          <span className="text-zinc-400">{lang === "es" ? "Tu respuesta:" : "Your answer:"} </span>
          <span className="text-zinc-100 line-through decoration-red-400/70">{renderRu(userAnswer)}</span>
        </div>
      )}
      {wrong && !hideKey && (
        <div className="text-sm">
          <span className="text-zinc-400">{lang === "es" ? "Correcto:" : "Correct:"} </span>
          <span className="font-medium text-emerald-200">{renderRu(item.keyAnswer)}</span>
        </div>
      )}
      {change && (
        <div className="text-sm">
          <span className="text-zinc-400">{lang === "es" ? "Forma:" : "Form:"} </span>
          <span className="font-medium text-zinc-100">{change}</span>
        </div>
      )}
      {focus && (
        <div className="text-sm leading-relaxed rounded-md border border-sky-500/25 bg-sky-500/[0.08] px-3 py-2 text-zinc-100">
          <span className="text-sky-300 font-semibold">{lang === "es" ? "¿Por qué? " : "Why? "}</span>
          {renderRu(focus)}
        </div>
      )}
      {(item.noteEs || item.noteEn) && (
        <div className="text-sm leading-relaxed rounded-md border border-amber-500/25 bg-amber-500/[0.08] px-3 py-2 text-amber-200">
          <span className="font-semibold">{t("kalinkaNote", lang)}: </span>
          <span>{renderRu(lang === "es" ? item.noteEs ?? "" : item.noteEn ?? "")}</span>
        </div>
      )}
      <div className="text-[10px] text-zinc-600 font-mono">{item.ruleRef}</div>
    </div>
  );
}
