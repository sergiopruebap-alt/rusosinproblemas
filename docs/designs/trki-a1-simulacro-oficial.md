# Simulacro A1 «ТРКИ · Экзамены» — concept brief (BRAINSTORM)

* Fecha: 2026-11-27
* Modo: BRAINSTORM, síntesis de seis lentes completadas: `egm-design`, `egm-codebase-details`, `egm-zoom-out`, `egm-comprehension`, `egm-implementation-readiness`, `egm-structural`. Ninguna lente quedó sin ejecutar.
* Alcance: A1 únicamente. A2/B1/B2 permanecen desactivados.

## Overview

La hipótesis **no debe aprobarse tal como está formulada**. Los números del PDF son correctos como anclaje —Чтение 30/40, Лексика.Грамматика 70/40, Аудирование 20/30, Письмо 1/30, Говорение 3/20; 124 tareas y 160 minutos, con cuotas 4+4+4+8+10, 16+7+19+12+8+8, 4+4+6+6, 1 y 3—, pero el concepto actual deja decisiones críticas sin cerrar y contiene supuestos que el código no sostiene.

Los bloqueos concretos que aparecen de forma repetida en las seis lentes son:

1. **No hay dos variantes oficiales separadas en el producto.** A1 registra una sola `variant: 1` en `src/lib/trki-exams.ts:1242-1249`; los bancos mezclan V1, V2, Спутник y ejercicios originales, y el selector de variante ni se muestra porque exige `variants.length > 1` en `src/components/games/trki-exam-runner.tsx:2274-2292`.
2. **Las cuotas y preferencias oficiales están declaradas pero no se ejecutan.** `officialParts` y `preferredIds` viven en `src/lib/trki-exams.ts:318-342`, `:380-383`, `:978-981`, `:1038-1041`, `:1091-1092`, `:1131-1134`, pero `buildSession()` usa `samplePoolAvoiding()` sobre el pool completo en `trki-exam-runner.tsx:135-154`. El orden vigente es gramática → lectura → audio → escritura → habla (`trki-exams.ts:1247`), no el orden oficial.
3. **La identidad de preguntas no es única.** `a1-r-001` existe en gramática (`src/lib/trki-a1-bank.ts:16`) y en lectura (`src/lib/trki-a1-reading-bank.ts:16`); `a1-s-001` existe en Спутник y en habla. `answers` y `gameStats.trki` se indexan solo por ID, por lo que responder una pregunta puede sobrescribir otra y contaminar cualquier métrica de dominio.
4. **Reanudar no reproduce la sesión.** `trkiExamSession` guarda índices y respuestas pero no los `itemIds` ni el orden de opciones (`src/lib/store.ts:89-99`); `resumeSession()` reconstruye con `buildSession()` (`trki-exam-runner.tsx:569-592`) y puede mostrar otra pregunta bajo una respuesta guardada.
5. **“Oficial” no significa hoy lo mismo que el PDF.** Las matrices de respuestas del PDF están vacías; las claves son derivadas por experto y así lo reconocen comentarios como `trki-a1-bank.ts:5-7`, mientras la interfaz habla de variantes oficiales. `extract/SOURCES.md:37` además afirma que las matrices contienen claves, lo cual debe corregirse.
6. **Faltan ítems oficiales transcritos para cubrir dos variantes completas.** Lectura y gramática tienen V1/V2; audio tiene 30 prácticos originales más V2 (`src/lib/trki-a1-listening-bank.ts:1-17`), escritura solo_un ítem oficial (`a1-w-011`), y habla tiene tareas originales sin variante oficial clara (`src/lib/trki-a1-speaking-bank.ts:1-15`). El PDF sí contiene las partes faltantes, pero el código no puede afirmar “exclusivamente oficial” sin transcribirlas y mapearlas.
7. **Producción no tiene scoring verificable.** Escritura es 1 tarea con autoevaluación binaria y habla usa coincidencia por subcadena con Web Speech; con 1/1 el umbral 66% es 0% o 100%, y con 3 habladas 2/3 ya es 67%. Esto no puede convivir sin matiz con una precisión “global” presentada como examen oficial.
8. **La barra verde actual mide posición o cobertura, no dominio.** `progressVal = curQ/totalQ` en `trki-exam-runner.tsx:1118-1120`; los círculos y bloques cuentan ítems vistos. `itemAttempts`/`itemCorrect` ya existen en `store.ts:125-129`, `:433-463`, pero no se consumen con una fórmula de maestría.
9. **La migración de estado es inexistente.** `persist` no declara versión ni `migrate`; las sesiones, `trkiTrainingBlocks`, `practicedItemIds` y las estadísticas quedarán huérfanas al cambiar IDs, cuotas y tamaño de bancos. No hay git: solo snapshots en `%TEMP%\opencode\snapshot-trki*`.
10. **La hipótesis es ambigua en el punto más importante.** “Usar exclusivamente las dos variantes” puede significar elegir V1 o V2, o concatenarlas. La lectura segura es **un simulacro por variante**, 124/160 cada uno; concatenar daría 248/320 y contradice el anclaje.

Nota de línea base: el enunciado recibido describe el simulacro actual como 45/30/20/6/8, pero varios revisores leyeron que `simulacroCount` ya declara 70/30/20/1/3 en `trki-exams.ts:959`, `:1015`, `:1069`, `:1109`, `:1150`. Antes de implementar hay que confirmar qué snapshot es el vigente. En ambos casos el defecto sigue siendo el mismo: la composición se hace con muestreo plano y mixto, no con cuotas oficiales.

El objetivo del concepto debe reformularse así: **convertir el simulacro en un constructor verificable de una variante oficial concreta, con procedencia explícita, cuotas aplicadas, sesión reproducible y métricas honestamente etiquetadas; ampliar la práctica solo como contenido claramente no oficial.**

## Analysis

### 1. Proveniencia: el modelo de datos no puede demostrar “oficial”

`TrkiQuestion` en `trki-exams.ts:34-67` tiene `part`, `audio`, `taskType` y `checklist`, pero no `source`, `variant`, `taskNo`, `isOfficial`, `answerKeySource` ni página del PDF. La procedencia vive en nombres de archivo y comentarios. Como consecuencia:

- La práctica inspirada en los PDF puede filtrarse al simulacro sin que el código lo detecte.
- La interfaz no puede mostrar “Oficial V1/V2 · СПбГУ/Златоуст” frente a “Práctica inspirada en PDF, no oficial”.
- Las claves derivadas por experto se presentan bajo una etiqueta que sugiere autoría oficial.

La corrección mínima no es solo un boolean: hace falta una tabla de mapeo `variante · subtest · parte · número de tarea · ID estable · respuesta · autoridad de clave · página`. El campo de procedencia debe ser obligatorio y el simulacro debe filtrar exclusivamente por `isOfficial === true` y la variante elegida.

### 2. Cuotas, orden y tiempo: hoy son metadatos decorativos

`officialParts` contiene las cuotas correctas, pero nadie las consume. `buildSession()` toma `simulacroCount` ítems al azar del pool mezclado. Eso rompe:

- Las unidades de lectura y audio: las preguntas de un mismo pasaje pueden separarse.
- Las cuotas por parte: no hay preflight de `available[part] >= quota[part]`.
- El orden oficial: el registro de subtests empieza por gramática.
- `preferredIds`, en particular `a1-w-011` para la carta oficial.
- La semántica de tiempos: el runner usa un contador global de 160 min (`trki-exam-runner.tsx:363-382`, `:465-466`), muestra `160:00` en vez de `02:40:00` y pausa el reloj al salir al menú. Los límites 40/40/30/30/20 solo existen en metadatos.

Debe existir un único `buildOfficialVariantSession(level, variant)` que itere el orden oficial, aplique cada cuota, conserve la integridad de pasajes, respete `preferredIds` y devuelva un manifiesto verificable. Si falta stock en una parte, debe fallar cerrado con un mensaje accionable; nunca completar con práctica.

### 3. IDs colisionados: la métrica de dominio sería falsa

Las colisiones de IDs no son teóricas:

- `a1-r-001…` gramática frente a `a1-r-001…` lectura.
- `a1-s-001…` Спутник frente a `a1-s-001…` speaking.

`answers` se indexa por `q.id` en `trki-exam-runner.tsx:602` y `recordGameAttempt("trki", id, …)` usa el mismo ID en `store.ts:433-463`. Dentro de un mismo simulacro, responder lectura puede sobrescribir gramática. Además `recordGame("grammar-exam", pct)` mezcla todos los subtests y modos bajo un mismo récord (`trki-exam-runner.tsx:424-432`).

Sin namespacing (`a1-g-v1-*`, `a1-rd-v1-*`, `a1-l-v2-*`, etc.) o una clave compuesta `level:variant:subtest:source:id`, no se puede afirmar “≥80% de aciertos por pregunta”, ni separar oficial de práctica, ni auditar aciertos por parte. La migración debe publicar aliases de IDs antiguos o descartar los ambiguos.

### 4. Sesión persistente: resume debe restaurar, no reconstruir

La sesión guarda `subtestIds`, `currentQIdx`, `answers` y `timeLeftSec`, pero no guarda los 124 `itemIds`, el orden de opciones ni una huella de la configuración. `resumeSession()` vuelve a invocar el sampler aleatorio; si la nueva sesión es más corta, `q` puede ser `undefined` y la vista devuelve `null`.

El contrato mínimo de sesión debe incluir: `schemaVersion`, `examConfigVersion`, `bankHash`, `quotaPlanHash`, `variant`, `itemIds` por subtest, orden de opciones, huella de cada pregunta, temporizadores por parte o `endsAt`, y respuestas. Si el manifiesto guardado no coincide con el código actual, la sesión se descarta con aviso explícito; no se “repara” inventando preguntas.

### 5. Escritura y habla: separar examen de autoevaluación

El código actual:

- Asigna la respuesta modelo cuando el alumno marca “Sí, lo logré” en escritura (`markWriting`, `trki-exam-runner.tsx:611-618`).
- Muestra modelos durante el examen (`trki-exam-runner.tsx:1251-1268`).
- Usa `VoiceInput target={q.answer}` y coincidencia por `includes` en ambos sentidos (`src/components/shared/voice-input.tsx:121-129`).
- Describe Parte 3 como monólogo, pero `officialParts` y el banco cubren partes 1–2.

Con una sola tarea de escritura, cualquier umbral numérico es engañoso; con habla, 2/3 ya supera 66%. La decisión recomendada es mantener el contrato sin corrección LLM, pero separar `officialScore` de `selfAssessedProduction`: producción con checklist y créditos parciales, excluida de la precisión global y de la barra de dominio, o claramente rotulada como autoevaluación. Los modelos deben mostrarse después del intento, no durante.

### 6. Dominio y precisión global: definir antes de pintar la barra

La barra actual es posición/cobertura. En paralelo existen cuatro nociones que comparten color y lenguaje: vistas, cobertura, maestría ≥80% por pregunta y precisión global. El concepto debe fijar:

- `seen`: pregunta mostrada.
- `practiced`: pregunta respondida, con contexto `exam | practice | legacy-study`.
- `mastered`: por ejemplo `attempts >= N && correct/attempts >= 0.8`. Debe decidirse `N`, si la ventana es acumulativa o reciente y si hay decaimiento; un solo acierto no puede significar 100% de dominio.
- `globalAccuracy`: `Σcorrect / Σattempts` sobre un conjunto explícito de IDs, separando oficial V1, oficial V2 y práctica.

También debe distinguirse la aprobación del simulacro —regla actual 66%, con una excepción 60%— de la maestría de estudio. Las marcas falsas por ver pasivamente una ficha (`markStudied(id, false)` en `trki-exam-runner.tsx:326-332`) deben excluirse del denominador. La UI necesita textos ES/EN nuevos en `src/lib/i18n.ts`, no ternarias dispersas.

### 7. “Estudiar banco”: quitar el botón no basta

Responder ya cuenta como estudiar, pero la fase `study` (`trki-exam-runner.tsx:109-110`), `startStudy` (`:471-481`), los botones (`:2164-2172`, `:2429-2437`), el filtro “Solo lo estudiado” (`:143-148`, `:2318-2360`) y el copy que invita a pulsar el botón (`:834-835`, `:2311-2313`, `:2347-2352`, `i18n.ts:92-93`) forman un sistema. Si se eliminan solo los botones:

- Queda una fase inalcanzable.
- El filtro puede reducir el pool y afterward completar con el banco completo, metiendo práctica en el simulacro oficial.
- Los `studiedIds` históricos, incluidas visualizaciones pasivas, siguen contaminando la métrica futura.

La migración debe reclasificar el legado como `seenLegacy`, no como `mastered`, y convertir las sesiones con `phase="study"` a `menu` o entrenamiento.

### 8. Práctica nueva: contenido, no una línea de filtro

La petición de “ejercicios nuevos inspirados en los PDF” es la trampa de alcance más grande. No hay gancho de código para “nuevos”, ya existe práctica no oficial (Спутник y originales), y producir ítems verificables con claves expertas es caro. Primero debe relabelse lo existente con procedencia clara; después pueden crearse ejercicios nuevos como `practice`, nunca como `official`. Si no se hace, el usuario no podrá distinguir una carta oficial de una inspirada.

### 9. Riesgos operativos y de experiencia

- **Audio:** el listening se sintetiza por endpoint HTTP con fragmentación y repeticiones ilimitadas (`trki-exam-runner.tsx:185-260`, `use-tts.ts`, `app/api/tts/route.ts`). En modo estricto conviene audio estático o caché, límite de repeticiones y fallback visible.
- **Usabilidad de 160 min:** 124 preguntas de una en una, revisión larga y borrador de writing que se pierde al cambiar de pregunta hacen poco práctico el modo completo. Conviene modo completo como opción avanzada y micro-simulacros por subtest por defecto.
- **Repetición:** `lastSimulacroIds` solo recuerda el intento anterior y no es persistente. Con 1 writing y 3 speaking por variante, hay que decidir si “repetir” reutiliza ítems, cambia de variante o avisa.
- **Observabilidad:** no hay eventos de sesión, cuotas ni progreso. Si se instrumenta, debe hacerlo con `sessionId`, `variant`, `quotaPlan`, `expectedCounts`, `actualCounts`, `source`, `mastery`, `accuracy` y `configVersion`, sin registrar texto libre de writing ni transcripciones de voz.
- **Migración y rollback:** añadir práctica cambia los slices de bloques por índice (`trki-exams.ts:1192-1205`), por lo que checkmarks y `bestPct` quedarán falsos. Al no existir git, cualquier rollback debe restaurar snapshots y decidir qué hacer con `ruso-srs-store` en `localStorage`.

## Goals vs Non-Goals

**Goals**

- Fijar que una sesión oficial es una variante elegida manualmente: 124 tareas / 160 min con el orden oficial y las cuotas exactas.
- Crear la tabla de mapeo PDF → ID por `variante · subtest · parte · tarea`, con autoridad de clave y página.
- Añadir procedencia obligatoria y unique IDs a `TrkiQuestion`.
- Implementar un único constructor oficial con validación de stock, cuotas, orden, tiempos y `preferredIds`.
- Persistir un manifiesto de sesión reproducible y migrar o descartar sesiones legadas.
- Separar `officialScore` de autoevaluación de escritura/habla.
- Definir `seen`, `practiced`, `mastered` y `globalAccuracy`, con denominadores explícitos.
- Eliminar fase, botones y copy de “Estudiar banco” de forma coherente; reclasificar legado.
- Etiquetar toda práctica inspirada como no oficial antes de crear nuevos ejercicios.
- Añadir aserciones verificables y ejecutar `npx.cmd tsc --noEmit -p tsconfig.json` y `npx.cmd next build`.

**Non-Goals**

- No concatenar Variante 1 y Variante 2 en un solo simulacro.
- No presentar claves derivadas por experto como claves oficiales.
- No introducir corrección LLM de writing/speaking en esta iteración.
- No habilitar A2/B1/B2 ni migrar su scaffolding vacío.
- No redactar un gran corpus nuevo de práctica en la primera fase; primero relabel y filtros.
- No construir historial temporal complejo ni ventanas móviles si una fórmula acumulativa con mínimo de intentos resuelve la barra.
- No reemplazar el simulacro completo por micro-simulacros como única opción; solo ofrecerlos como alternativa.
- No confundir aprobación 66% del examen con maestría ≥80% de estudio.

## Alternatives Weighed

**A. Implementar la hipótesis literalmente en un solo cambio.** Rechazar. Mezcla cinco migraciones distintas: contenido, procedencia, IDs, sesión y métricas. Cualquier regresión sería difícil de aislar.

**B. Cablear `officialParts` y registrar V2 con el mínimo código.** Buena primera fase, pero insuficiente por sí sola. Sin IDs únicos ni procedencia, el constructor seguiría sin poder probar que todos los ítems son oficiales.

**C. Separar `officialVariants[1|2].subtests` de `practicePools[subtestId]`.** La opción estructuralmente correcta. Evita que la práctica pueda entrar al simulacro y hace auditable cada cuota. Coste: migración de bancos y sesiones; por eso conviene staging.

**D. Añadir un campo `source` a `TrkiQuestion` y mantener un solo banco.** Aceptable como fase transitoria solo si incluye `variant`, `taskNo`, `isOfficial`, `answerKeySource` y se combina con namespacing de IDs. Un simple flag `practice | official` es demasiado débil.

**E. Autorizar muchos ejercicios nuevos ahora.** Diferir. Primero deben existir etiquetas y unicidad; después puede producirse contenido con plantilla y evidencia.

**F. Usar ASR/LLM para corregir producción.** Rechazar. Rompe el contrato actual sin LLM y no resuelve la autoridad de la clave.

**G. “Dos variantes” como concatenación.** Rechazar. Produce 248/320 y contradice el anclaje del PDF.

**H. Quitar solo los botones de estudio.** Rechazar. Deja fase huérfana, filtro peligroso y estadísticas contaminadas.

**I. Completar una parte con práctica si faltan ítems oficiales.** Rechazar en modo oficial. Debe fallar cerrado o reducir el alcance del reclamo de oficialidad.

## Key Decisions & Staging for Next Steps

**Decisiones que deben congelarse antes de editar código**

| ID | Decisión requerida |
| --- | --- |
| D1 | Una sesión oficial = una variante elegida manualmente; nunca dos variantes juntas. Cada sesión: 124/160. |
| D2 | La fuente “oficial” cubre el texto/tarea del PDF; las respuestas son orientativas derivadas por experto. Copy ES/EN exacto y aviso en revisión. |
| D3 | Tabla de mapeo completa por variante, subtest, parte, tarea, ID, clave, autoridad y página. Si V1 de audio/escritura/habla o la Parte 3 no están transcritas, no habilitar reclamo completo para esa variante. |
| D4 | Esquema de procedencia: `source.kind`, `variant`, `taskNo`, `isOfficial`, `answerKeySource`, `rubricVersion`. Simulacro filtra solo oficial de la variante elegida. |
| D5 | IDs únicos con namespace por submódulo/variante/fuente; tabla de aliases para migrar o borrar IDs ambiguos. |
| D6 | `buildOfficialVariantSession(level, variant)` es el único constructor oficial; usa `OFFICIAL_SUBTEST_ORDER` y falla cerrado si una cuota no puede satisfacerse. |
| D7 | Orden interno de tareas y opciones: conservar el del PDF en modo examen; si se reordena en práctica, rotularlo. |
| D8 | Temporizadores: elegir modo estricto por subtest o contador global con aviso explícito. Guardar `endsAt`; definir expiración en Writing/Speaking. |
| D9 | Sesión: persistir manifiesto con IDs y orden de opciones; invalidar con aviso si hay divergencia de `bankHash`/`configVersion`. |
| D10 | Producción: `officialScore` separado de `selfAssessedProduction`; checklists con créditos parciales y modelos después del intento. |
| D11 | Métricas: fijar `N` mínimo de intentos, ventana, redondeo y conjuntos de IDs para maestría y precisión global; excluir vistas pasivas y autoevaluación. |
| D12 | “Estudiar banco”: eliminar fase y textos, desactivar “Solo lo estudiado” en simulacro oficial y migrar legado a `seenLegacy`. |
| D13 | Práctica nueva: primero relabel; cualquier ítem nuevo se etiqueta “inspirado en PDF, no oficial”. |
| D14 | Repetir intento y audio: definir política de reutilización de ítems, cambio de variante, repeticiones permitidas y fallback TTS. |
| D15 | Validación: aserciones de 124/160, cuotas, orden, procedencia, IDs únicos, resume determinista, fórmula de maestría y ausencia de botones de estudio. |

**Staging propuesto**

0. **Snapshot y línea base.** Copiar todos los archivos que se tocarán antes del primer cambio; confirmar si el simulacro actual es 45/30/20/6/8 o 70/30/20/1/3. Decidir qué se hace con `ruso-srs-store` al revertir.
1. **Contrato y mapeo.** Cerrar D1–D7. Producir la tabla PDF → ID; transcribir las partes oficiales que falten o acotar el texto de producto.
2. **Modelo e IDs.** Extender `TrkiQuestion`, namespacéar IDs y añadir `examConfigVersion`, `bankHash` y `quotaPlanHash`.
3. **Constructor oficial.** Crear `buildOfficialVariantSession`, consumir cuotas y `preferredIds`, registrar Variante 2 y hacer visible el selector. Sin fallback a práctica.
4. **Sesión y migración.** Persistir manifiesto completo; invalidar sesiones incompatibles; migrar `phase="study"`, `studiedIds`, bloques por índice y export/import.
5. **Runner y scoring.** Aplicar orden oficial, tiempos, matriz global por partes, separación de producción y textos ES/EN centralizados en `i18n.ts`.
6. **Métricas.** Implementar `seen/practiced/mastered` y precisión global con la fórmula congelada; renombrar la barra de posición para que ya no se confunda con dominio.
7. **Práctica.** Relabel de ítems existentes como práctica; eliminar fase y botones de estudio; solo después crear ejercicios nuevos etiquetados.
8. **Observabilidad y_usabilidad opcionales.** Eventos sin texto libre, audio estático o caché, micro-simulacros, revisión paginada y guardado de borradores.
9. **Cierre.** Ejecutar comprobaciones de invariantes y después `npx.cmd tsc --noEmit -p tsconfig.json` y `npx.cmd next build`.

**Definición de terminado**

El cambio puede llamarse “simulacro oficial A1” solo si, para cada variante seleccionada, el manifiesto demuestra 30/70/20/1/3 tareas, 40/40/30/30/20 minutos, orden Чтение → Лексика.Грамматика → Аудирование → Письмо → Говорение, cuotas exactas, 124 IDs únicos y procedencia oficial; la reanudación reproduce la misma sesión; la práctica está etiquetada como no oficial; la producción aparece como autoevaluación; y las migraciones dejan estadísticas coherentes. Sin esas condiciones, debe denominarse “simulacro inspirado en el PDF”, no examen oficial.

## Decisión de entrega

* Alcance elegido: **Fase 1 — simulacro oficial de la Variante 2**.
* La Variante 2 del PDF es la sesión oficial: 30/70/20/1/3 tareas, 124 en total, 160 minutos, orden oficial y cuotas por parte.
* La práctica de otras fuentes queda claramente separada del simulacro y etiquetada como no oficial.
* Se corrigen los IDs duplicados antes de usar cualquier métrica de precisión.
* La barra de dominio y precisión, la migración completa de sesiones y el scoring de producción quedan para una fase posterior; mientras tanto el producto debe decir «simulacro inspirado en el PDF» donde aún no cumpla las condiciones anteriores.
* A2/B1/B2 siguen desactivados.

## Estado de implementación (2026-11-27)

* **Fase 1 completada.** El simulacro A1 usa exclusivamente la Variante 2 del PDF: 124 tareas, 160 min, orden Чтение → Лексика.Грамматика → Аудирование → Письмо → Говорение y cuotas por parte 4+4+4+8+10, 16+7+19+12+8+8, 4+4+6+6, 1 y 3.
* `TrkiQuestion` incorpora procedencia (`originalId`, `sourceKind`, `variant`, `answerKeySource`, `sourcePage`). Los 347 IDs del banco de entrenamiento son únicos; los 124 IDs del simulacro también.
* `buildOfficialSession` / `buildSimulacroSession` son el único constructor del modo examen; la práctica (Variante 1, Спутник, originales y tareas inspiradas) queda fuera y aparece etiquetada en el entrenamiento.
* Se eliminaron la fase «Estudiar banco», sus botones y el filtro «Solo lo estudiado», que podían mezclar práctica en el simulacro. Responder en entrenamiento sigue registrando intentos.
* Las sesiones guardadas incluyen `configVersion` y los IDs exactos; una sesión del banco anterior se descarta con aviso en lugar de reconstruirse con otras preguntas.
* Verificación: `npx.cmd tsc --noEmit -p tsconfig.json` y `npx.cmd next build` sin errores. En `http://localhost:3000` el simulacro A1 arranca en Чтение «Pregunta 1 de 30 · субтест 1/5» con 159:59 y consola sin errores.
* **Pendiente para fases posteriores:** barra de dominio/precisión ≥80% con `itemAttempts`/`itemCorrect`, separación formal de `officialScore` y autoevaluación de producción, y migración de estadísticas legadas con aliases de IDs.
