## trki-a1-simulacro-oficial.md

- El estado de implementación afirma «Los 347 IDs del banco de entrenamiento son únicos» (`docs/designs/trki-a1-simulacro-oficial.md:210`), pero el recuento vigente en `src/lib/trki-exams.ts`, `src/components/games/trki-exam-runner.tsx` y `src/lib/i18n.ts` es 947 ítems (211 + 210 + 200 + 161 + 165), con 150 ejercicios extra por cada uno de los cuatro subtests ampliados.
- La decisión D14 (`Repetir intento y audio: definir política de reutilización de ítems, cambio de variante, repeticiones permitidas y fallback TTS`, `:178`) sigue sin cerrarse en el RFC, mientras que el código ya incorpora un fallback TTS local (`speechSynthesis`) en `src/hooks/use-tts.ts` y un watchdog de reconocimiento en `src/components/shared/voice-input.tsx`. El documento no describe esa política ni el nuevo comportamiento.
- El RFC recomienda «límite de repeticiones y fallback visible» para audio en modo estricto (`:107`). El fallback de voz del navegador se activa en silencio y no hay límite de repeticiones; la UI solo muestra el error cuando falla la generación del servidor.
- La nota «mientras tanto el producto debe decir «simulacro inspirado en el PDF» donde aún no cumpla las condiciones anteriores» (`:204`) no se refleja en el copy: la tarjeta A1 y el simulacro se presentan como «Variante 2 oficial» aunque la separación formal de `officialScore` y autoevaluación de producción y la barra de dominio siguen pendientes (`:215`).

- El RFC declara «Alcance: A1 únicamente. A2/B1/B2 permanecen desactivados» y «No habilitar A2/B1/B2» (`docs/designs/trki-a1-simulacro-oficial.md:5,133,205`), pero el producto ya habilita los cuatro niveles con Variante 2 oficial: A1 124/160, A2 160/205, B1 221/265 y B2 218/285. B1/B2 se construyen desde los PDF locales de ТРКИ-I/II con `officialPool` aislado, 150 ejercicios de práctica no oficiales por subtest excepto gramática, y claves orientativas (`answerKeySource: "expert"`) porque las «КОНТРОЛЬНЫЕ МАТРИЦЫ» están vacías.

## SITEMAP.md

No drift detected.
