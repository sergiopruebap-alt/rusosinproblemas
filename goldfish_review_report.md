# Goldfish Annotated Review Report

**Status:** resolved — auto accept aplicado sobre los archivos de datos TRKI de A1/A2/B1/B2 en `src/lib` (`full file`) y sobre `src/components/games/trki-exam-runner.tsx` (`full file`). El informe anterior quedó conservado como `goldfish_review_report_conjugacion_resolved.md`.

**Target:** `src/lib/trki-*.ts` (33 archivos, `full file`) y `src/components/games/trki-exam-runner.tsx` (`full file`)

## Prioritized Findings & AI Suggestions

### [Textos sin separación de párrafos] [`egm-comprehension`] - Severity: Medium

*   **Affected Scope:** `src/lib/trki-*.ts` (full file), especialmente `passage`, `context`, `questionText`, `answer`, `explanation` y sus variantes `Es`/`En`, además de constantes largas como `PLUSHCHENKO_TEXT`; y `src/components/games/trki-exam-runner.tsx` (full file), puntos de renderizado en `1060`, `1073`, `1080`, `1128`, `1253`, `1613`, `1649`, `1865`, `1895` y `1950`.
*   **Discrepancy Description:** «Los textos que propones están bien, pero falta orden: todo está junto, no se distingue si es tipo párrafos y cosas así. Puedes corregirlos en todos.»
*   **Rationale:** Los textos largos se entregaban como una sola cadena continua. Aunque el componente ya aplicaba `whitespace-pre-line` al pasaje y al modelo de escritura, `context`, `questionText` y `explanation` no conservaban saltos, y la mayoría de los datos no tenía ningún separador. Un lector nuevo no podía distinguir bloques temáticos dentro de lecturas, modelos de respuesta ni explicaciones.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Es una laguna de comprensión real y verificable en datos y renderizado. La corrección no inventa ni suprime contenido: solo inserta `\n\n` entre bloques ya existentes y hace que el componente respete esos saltos en todos los puntos donde se muestran textos largos.
*   ***Proposed Edit:***
    *   Location: `src/lib/trki-*.ts`, campos largos de texto y constantes; `src/components/games/trki-exam-runner.tsx`, contenedores de `passage`, `context`, `questionText`, `answer` y `explanation`.
    *   Change: insertar `\n\n` entre frases agrupadas de textos largos (610 inserciones en 13 archivos) y añadir `whitespace-pre-line` a los contenedores de renderizado que aún no lo tenían.

## Resolution Summary

*   Accepted fixes applied: **1**
*   Contested items: **0**
*   Escalated items: **0**
*   Declined items: **0**
*   Remaining unaddressed issues: **0**

## Verification

*   Comparación contra `snapshot-trki-format-20261127-110057`: **0 diferencias de contenido** tras normalizar espacios, **0 cambios en ids**. La auditoría fresca confirmó los 10 puntos de renderizado; no pudo leer el snapshot externo por permisos (`external_directory`), pero la comparación local se ejecutó directamente sobre ambos directorios.
*   `npx.cmd tsc --noEmit -p tsconfig.json`: sin errores.
*   `npx.cmd next build`: OK (Next.js 16.4.6, Turbopack; `/`, `/_not-found`, `/api`, `/api/tts`).
