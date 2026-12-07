# Red Kalinka — banco de ítems trazable y auditable

*   **Author:** Sergio Grata
*   **Status:** In Review
*   **Date:** 2026-12-04

--------------------------------------------------------------------------------

## Overview

La categoría «Red Kalinka» debe dejar de ser una colección parcial de 559 preguntas y convertirse en un banco que cubra **cada ítem o hueco** de los dos PDF de casos rusos: A1–A2 y B1–B2. El banco conservará la mecánica original de cada tarea, la respuesta de la clave, la página y el número de ejercicio, y una auditoría independiente comprobará que no falta ningún ítem ni sobra ninguno.

El objetivo no es solo tener más preguntas. Es poder responder, con evidencia, qué parte del PDF está cubierta, qué parte está verificada y qué parte sigue pendiente. Sin ese denominador independiente, un número grande en la interfaz no demuestra nada.

La estimación inicial es de 2.500–3.000 ítems, pero el número real se fija en la fase de inventario. A1–A2 tiene una extracción usable y clave de respuestas: 91 ejercicios y 1.077 ítems esperados. B1–B2 tiene el texto entrelazado en dos columnas y necesitará extracción por coordenadas o transcripción manual.

## The Problem

La app actual contiene 559 ejercicios de Red Kalinka repartidos en cinco casos: preposicional, acusativo, genitivo, dativo e instrumental. El nominativo no existe en la categoría, aunque sí está en el PDF A1–A2. Tampoco existen los ejercicios mixtos ni las tareas que no consisten en elegir una forma.

Cada pregunta actual guarda una frase, una palabra en nominativo, una respuesta y cuatro opciones. No guarda libro, página, número de ejercicio, número de ítem, tipo de tarea ni estado de revisión. Por eso no se puede demostrar cobertura: si el OCR pierde una frase, esa frase simplemente no existe para la app y el porcentaje sigue pareciendo completo.

Las opciones actuales tampoco son trampas útiles. En muchos casos tres opciones son formas imposibles, así que se acierta por descarte. El usuario quiere opciones que obliguen a pensar: formas rusas reales que cambian caso, número, género, aspecto o preposición, sin introducir faltas de ortografía inventadas fuera de las tareas de corrección.

La interfaz solo distingue entre elegir una opción y escribir una respuesta. No puede clasificar palabras en columnas, corregir un error, ordenar elementos ni evaluar una frase abierta. El progreso es de sesión: no hay estado por ítem, no se sabe qué falta, qué se intentó y qué se domina.

El PDF A1–A2 tiene 91 ejercicios únicos y una clave de respuestas utilizable, aunque el OCR inserta espacios dentro de palabras acentuadas. Cada página aparece duplicada en el archivo, de ahí el recuento engañoso de 182. El PDF B1–B2 tiene al menos 94 encabezados detectados con ruido, columnas entrelazadas y duplicados; su clave no se puede mapear con la extracción lineal actual.

## Goals

1.  **Cobertura trazable por ítem.** Todo ítem publicado tendrá `sourceKey`, libro, nivel, caso o casos, número de ejercicio, número de ítem, página, tipo de tarea, respuesta y estado de revisión.
2.  **Auditoría con denominador independiente.** El manifiesto se construye aparte del banco. La auditoría falla si falta un ítem del manifiesto, si sobra un ítem que no está en el manifiesto, si hay duplicados o si queda un conflicto abierto.
3.  **Fidelidad de mecánica.** Cada ítem usa el arquetipo que corresponde a su tarea original: elección, hueco, clasificación, corrección de error, orden o respuesta abierta. No se convierte todo a opción múltiple.
4.  **Distractores válidos y exigentes.** Las opciones son formas rusas reales. Las opciones inválidas que ya existen en el PDF se reescriben con formas reales y la original se conserva como evidencia en el manifiesto.
5.  **Corrección honesta.** Las tareas abiertas muestran una respuesta modelo y se autoevalúan; la autoevaluación nunca incrementa el contador de dominio objetivo.
6.  **Progreso útil.** La app muestra dos contadores separados, intentado y dominado, por libro, caso y ejercicio, y conserva el estado entre sesiones.
7.  **Retiro seguro del banco viejo.** Los 559 ítems actuales se congelan y se retiran solo después de una auditoría global en verde y una release de convivencia con el banco nuevo.
8.  **Uso privado con atribución.** El contenido se usa para estudio personal, con atribución a Red Kalinka; la publicación pública queda bloqueada hasta aclarar la licencia.

## Non-Goals

*   Generar distractores o explicaciones con IA.
*   Introducir Prisma, base de datos remota o sincronización multidispositivo en la primera versión.
*   Construir un CMS o editor de contenido; el banco se revisa como datos versionados.
*   Implementar un SRS completo, audio por ítem, visor de PDF embebido o animaciones.
*   Crear una interfaz distinta por cada etiqueta del PDF; se consolidan en un máximo de seis arquetipos.
*   Publicar el contenido de los PDF en internet sin permiso.
*   Migrar los 559 ítems actuales en bloque; sin `sourceKey` no cuentan para la cobertura.
*   Reescribir las tablas teóricas de los PDF como parte de esta categoría.

## Open Questions

Dos hechos siguen sin medir y condicionan el esfuerzo, pero no bloquean el diseño:

*   **Q1. Resultado del spike B1–B2.** La extracción por coordenadas puede funcionar o puede obligar a transcripción manual. El diseño sobrevive a ambos, pero E4 cambia de días a semanas.
*   **Q2. Número real de ítems de B1–B2.** A1–A2 ya está medido: 91 ejercicios y 1.077 ítems esperados (1.074 numerados más 3 tareas sin numerar). Falta cerrar el inventario de B1–B2.

Resueltas en este diseño: unidad de cobertura por tipo (Detailed Implementation), persistencia local con Zustand (Progreso), normalización de respuestas (E3.3), definición de «fallado» como último intento y política de autoevaluación.

## Critical User Journeys (CUJs)

### CUJ 1: Recorrer la cobertura por libro y caso

*   **Given:** el banco nuevo está cargado y auditado para al menos un libro.
*   **When:** el usuario abre «Red Kalinka» y elige un libro y un caso.
*   **Then:** ve el total de ítems, cuántos están intentados, cuántos dominados y cuántos pendientes; también ve qué ejercicios están verificados y cuáles no.

### CUJ 2: Resolver un ítem de opción múltiple

*   **Given:** el usuario entra en un ejercicio de elegir la forma correcta.
*   **When:** selecciona una de las opciones.
*   **Then:** la app marca la respuesta, explica la regla del ejercicio y, si falló, guarda el error sin revelar la respuesta antes de tiempo.

### CUJ 3: Resolver un ítem de escritura o hueco

*   **Given:** el usuario entra en un ejercicio que exige escribir una forma.
*   **When:** escribe la respuesta con el teclado cirílico y confirma.
*   **Then:** la app normaliza la respuesta según las variantes aceptadas, muestra si coincide con la clave y explica la diferencia cuando no coincide.

### CUJ 4: Clasificar, corregir u ordenar

*   **Given:** el usuario entra en una tarea de clasificación, corrección de error u ordenación.
*   **When:** asigna cada elemento a su columna, corrige el fragmento erróneo o reordena la secuencia.
*   **Then:** la app valida la estructura completa, señala el primer error y conserva el intento para el contador de intentados.

### CUJ 5: Responder una tarea abierta

*   **Given:** el usuario entra en una tarea de componer una frase o una pregunta.
*   **When:** escribe su respuesta y pulsa «ver respuesta modelo».
*   **Then:** ve la respuesta modelo, puede autoevaluarse como correcta o para repasar, y la autoevaluación no incrementa el contador de dominados.

### CUJ 6: Retomar el progreso

*   **Given:** el usuario ya intentó parte de un libro en una sesión anterior.
*   **When:** vuelve a abrir la categoría.
*   **Then:** ve los mismos contadores, los ítems pendientes y los fallados, y puede continuar desde donde lo dejó.

### CUJ 7: Auditar antes de publicar un cambio de contenido

*   **Given:** un revisor añade o modifica ítems del banco.
*   **When:** se ejecuta la auditoría.
*   **Then:** el proceso falla si falta un ítem del manifiesto, sobra uno, hay un duplicado o queda un conflicto abierto; el reporte queda versionado y la interfaz no puede mostrar «verificado» si el reporte no está en verde.

--------------------------------------------------------------------------------

## Technical Plan

### Forma general

El trabajo se divide en dos cadenas que solo se unen en la auditoría: una cadena de **evidencia** (PDF → texto normalizado → manifiesto independiente) y una cadena de **contenido** (manifiesto + clave + reglas + distractores curados → banco de ítems). La interfaz consume solo el banco; el indicador «verificado» consume solo el reporte de auditoría. Mantenerlas separadas evita que un ítem perdido por OCR desaparezca también del denominador.

```text
PDF A1–A2 ─┐
           ├─► pypdf (layout / visitor por coordenadas) ─► extract/kalinka/raw/*.txt
PDF B1–B2 ─┘            │  (B1–B2: spike de columnas; si falla, transcripción manual)
                        ▼
              extract/kalinka/manifest.jsonl   ← inventario independiente, 1 fila por ítem esperado
              extract/kalinka/source-hashes.json
                        │
      clave PDF ────────┤
      reglas ───────────┤
      distractores ─────┤
                        ▼
              scripts/build-kalinka-bank.mjs
                        ▼
              src/data/kalinka/rules.json + <libro>/<caso>.json
                 │                       │
                 ▼                       ▼
     scripts/check-kalinka.mjs      src/lib/kalinka/{types,normalize,coverage,config}.ts
     → audit-report.json                       │
     (exit 1 si hay fallo)                     ▼
                                 src/components/views/kalinka/*
                                 (selector + 6 renderers + feedback + progreso)
                                       │
                                       ▼
                                 src/lib/store.ts → kalinkaProgress (zustand persist)
```

Las decisiones ya cerradas que fijan esta arquitectura son: sin base de datos en la primera versión, progreso persistente local con el mismo mecanismo que el resto de la app, máximo seis arquetipos de interfaz, y ningún contenido generado en tiempo de ejecución. No se reabren aquí.

### Modelo de datos

`src/lib/kalinka/types.ts` define la forma canónica. Esquema en pseudocódigo:

```ts
type Book = "A1-A2" | "B1-B2";
type TaskType = "choice" | "fill" | "sort" | "correct_error" | "order" | "open";
type VerifyState = "unverified" | "verified" | "conflict";
type ErrorTag = "case" | "number" | "gender" | "aspect" | "preposition";

interface KalinkaRule {
  ruleRef: string;              // "A1-A2|prepositional|ex10"
  book: Book;
  exercise: number;
  titleEs: string; titleEn: string;
  instructionEs: string; instructionEn: string;
  expectedItems: number;        // denominador de ese ejercicio
}

interface KalinkaOption {
  value: string;
  correct: boolean;
  origin: "pdf" | "curated";
  sourceOption?: string;        // opción inválida del PDF, conservada como evidencia
  errorTag?: ErrorTag;
  verifiedBy?: string;
}

interface KalinkaItem {
  sourceKey: string;            // "A1-A2|p42|ex17|i3"
  book: Book;
  page: number;
  exercise: number;
  itemNumber: number;
  caseIds: CaseId[];            // nominativo incluido; array para ejercicios mixtos
  taskType: TaskType;
  promptRu: string;
  promptEs?: string; promptEn?: string;
  blankIndex?: number;          // fill
  tokens?: string[];            // sort / order / correct_error
  columns?: string[];            // sort: etiquetas de columna
  columnByToken?: number[];      // sort: columna correcta de cada token
  errorTokenIndex?: number;     // correct_error: índice del token erróneo
  options?: KalinkaOption[];    // choice
  keyAnswer: string;            // respuesta literal de la clave del PDF
  acceptedAnswers: string[];    // variantes normalizadas aceptadas
  modelAnswer?: string;         // open
  ruleRef: string;
  noteEs?: string; noteEn?: string;   // solo trampa, excepción o error frecuente
  verification: VerifyState;
  sourceHash: string;
}
```

Invariantes que comprueba la auditoría: `sourceKey` único; un solo `correct` por ítem `choice`; `keyAnswer` pertenece a `acceptedAnswers` tras normalizar; `noteEs` y `noteEn` aparecen juntos o no aparecen; `sourceOption` solo si `origin:"curated"`; faltas de ortografía deliberadas solo si `taskType:"correct_error"`.

### Manifiesto y auditoría

`extract/kalinka/manifest.jsonl` se produce con una pasada independiente sobre el PDF y revisión humana. Nunca se deriva del banco: si el banco pierde un ítem, el manifiesto lo sigue reclamando. `source-hashes.json` guarda el SHA-256 de ambos PDF y de los archivos `raw/`; si un hash cambia, la auditoría exige regenerar el manifiesto antes de seguir.

`scripts/check-kalinka.mjs` ejecuta, en este orden:

1. Manifiesto → banco: cada `sourceKey` esperado existe.
2. Banco → manifiesto: ningún `sourceKey` huérfano.
3. Unicidad de `sourceKey`, opciones y reglas.
4. `expectedItems` de cada regla contra el número real de ítems.
5. Invariantes del modelo de datos y conflictos abiertos.

Escribe `extract/kalinka/audit-report.json` con contadores por libro, caso y ejercicio. Termina con código de salida 1 ante cualquier fallo. `package.json` añade `check:kalinka`. La interfaz muestra «verificado» solo si el informe está en verde y los hashes coinciden; en cualquier otro caso muestra «sin verificar».

### Extracción y normalización

**A1–A2.** El texto de `extract/extra/text.txt` es usable. Se extraen los encabezados `Exercise N` y la sección «Answers to the exercises» (desde la línea ~3259). Normalización: unir palabras partidas por el acento (`го́ род` → `го́род`), eliminar guiones blandos U+00AD, colapsar espacios, conservar `ё` y U+0301. Cada línea de respuesta se asocia a un `sourceKey` con página y número de ítem.

**B1–B2.** El texto lineal está entrelazado en dos columnas y duplicado. El spike usa el callback `visitor_text(text, cm, tm, fontDict, fontSize)` de pypdf para capturar posición x/y, reconstruir columnas y descartar líneas duplicadas por `(página, y)`. Si el spike no produce límites de ejercicio limpios, se activa la transcripción manual desde las páginas renderizadas, sin instalar herramientas nuevas. Las filas transcritas entran en `raw/` con el mismo esquema que las extraídas, para que el manifiesto no distinga su origen.

Las respuestas que no se puedan mapear se escriben en `extract/kalinka/conflicts.csv` con columnas `sourceKey, keyFromPdf, canonicalCandidate, evidencePage, reason, reviewer, resolution`. Ninguna respuesta se adivina: un conflicto abierto bloquea el estado «verificado» de ese ítem.

### Contenido y distractores

No hay generación en runtime. Cada distractor se cura a mano con `origin`, `errorTag` y `verifiedBy`. Las opciones inválidas que ya trae el PDF se reescriben con formas rusas reales y la original se guarda en `sourceOption`. Regla de oro: una sola respuesta correcta, sin duplicados tras normalizar, sin variantes aceptadas como distractor, sin faltas de ortografía salvo `correct_error`. Si no hay tres distractores verificados, se reduce el número de opciones o se convierte el ítem en `fill`.

Las reglas y las instrucciones viven en `src/data/kalinka/rules.json`. La nota por ítem se escribe solo cuando hay una trampa, una excepción o un error frecuente; no se redacta una explicación nueva para cada uno de los ~1.077 ítems de A1–A2.

### Interfaz

`src/components/views/exercises-view.tsx` pasa a ser un contenedor delgado que elige entre el banco legacy y la vista nueva, y deja de filtrar el nominativo. La vista nueva se organiza así:

- `kalinka-view.tsx`: selector por libro, caso y ejercicio, con totales de intentados, dominados, pendientes y verificados.
- `choice-item.tsx`: una respuesta correcta y distractores; selección simple.
- `fill-item.tsx`: hueco con teclado cirílico existente y normalización de respuesta.
- `sort-item.tsx`: asignar cada token a su columna o categoría.
- `correct-error-item.tsx`: localizar y corregir el fragmento erróneo.
- `order-item.tsx`: reordenar una secuencia con botones de subir/bajar y teclado, sin arrastrar.
- `open-item.tsx`: respuesta libre, botón «ver respuesta modelo» y autoevaluación.
- `item-feedback.tsx`: regla del ejercicio, nota opcional, respuesta de la clave y registro de error.
- `progress-summary.tsx`: dos contadores y estado de verificación por libro/caso/ejercicio.

Se reutilizan `Card`, `Badge`, `Progress`, `CyrillicKeyboard`, `PlayButton` y `recordMistake`. No se añade librería de UI ni de drag-and-drop: @dnd-kit ya está instalada, pero los botones de movimiento son más accesibles y funcionan igual en móvil.

### Progreso

`src/lib/store.ts` añade un slice persistido `kalinkaProgress`:

```ts
Record<string, {
  attempts: number;
  attempted: boolean;
  mastered: boolean;
  lastOutcome: "correct" | "wrong" | "self";
  updatedAt: number;
}>
```

Acciones: `recordKalinkaAttempt(sourceKey, outcome)` y `resetKalinkaProgress()`. El store ya usa `persist`; se añade `version: 1` y `migrate` para no mezclar con estados antiguos. `attempted` se activa con cualquier respuesta; `mastered` solo con acierto a la primera y sin revelar la respuesta; la autoevaluación de `open` deja `lastOutcome:"self"` y nunca activa `mastered`. Los contadores se derivan en `src/lib/kalinka/coverage.ts` con `selectKalinkaCoverage(bank, progress)`. El tipo `Mistake` recibe un campo opcional `sourceKey` para trazar los fallos hasta el PDF.

`recordMistake` sigue usándose con `gameId: "kalinka"`. No se introduce SRS: eso pertenece a Flashcards y queda fuera de esta categoría.

### i18n

`src/lib/i18n.ts` recibe las claves nuevas: títulos, etiquetas de los dos contadores, estados de verificación, nombres de los seis arquetipos, «ver respuesta modelo», «correcto», «para repasar», «regla» y «nota». El texto español se escribe primero y la traducción inglesa se añade en el mismo archivo. Los textos de `rules.json` y de las notas llevan ambas variantes desde el momento de la carga.

### Transición del banco viejo

`src/lib/redkalinka-data.ts` queda congelado y marcado como obsoleto; no se le añaden ítems. `src/lib/kalinka/config.ts` expone una constante de selección de banco. Solo después de auditoría en verde para los dos libros y una versión de convivencia se eliminan el archivo viejo y la constante. Los 559 ítems actuales no se migran: sin `sourceKey` no cuentan para la cobertura.

### Pruebas y verificación

Orden de ejecución: `npx tsc --noEmit`, `npm run check:kalinka`, `npm run lint`, y comprobación manual de un ítem de cada arquetipo por libro. Casos manuales obligatorios: normalización de `ё`/acento/mayúsculas en `fill`; autoevaluación que no incrementa dominados; persistencia tras recargar; y auditoría en rojo al eliminar una fila del manifiesto. Antes de escribir código se leen las guías relevantes de `node_modules/next/dist/docs/`, como exige `AGENTS.md` para esta versión de Next.js.

### Entregas por etapas

| Etapa | Entregable | Criterio de salida |
| --- | --- | --- |
| E0 | Spike de extracción, hashes, inventario preliminar | Número real de ítems y decisión spike/manual para B1–B2 |
| E1 | Tipos, manifiesto y `check:kalinka` | Auditoría falla con manifiesto, banco o conflictos incompletos |
| E2 | Banco A1–A2 verificado | Auditoría A1–A2 en verde, 0 conflictos abiertos |
| E3 | Renderers, feedback y progreso | Seis arquetipos resolubles; dos contadores persistidos |
| E4 | Banco B1–B2 verificado | Auditoría B1–B2 en verde por extracción o transcripción |
| E5 | Conmutación y retiro del legacy | Una versión de convivencia sin regresiones; banco viejo eliminado |

### Archivos que se tocan

| Archivo | Acción | Motivo |
| --- | --- | --- |
| `scripts/kalinka_extract_spike.py` | crear | Spike de columnas por coordenadas en B1–B2. |
| `scripts/kalinka_extract.py` | crear | Extracción y normalización de ambos PDF. |
| `scripts/build-kalinka-bank.mjs` | crear | Unir manifiesto, clave, reglas y distractores en el banco. |
| `scripts/check-kalinka.mjs` | crear | Auditoría fail-closed y reporte versionado. |
| `scripts/kalinka-selftest.mjs` | crear | Prueba reproducible de rojo/verde para cada código de fallo. |
| `extract/kalinka/raw/*.txt` | crear | Texto normalizado con página y columna. |
| `extract/kalinka/manifest.jsonl` | crear | Denominador independiente de cobertura. |
| `extract/kalinka/source-hashes.json` | crear | Detecta cambios en las fuentes. |
| `extract/kalinka/conflicts.csv` | crear | Discrepancias clave vs respuesta canónica. |
| `extract/kalinka/audit-report.json` | crear | Resultado de la auditoría; lo lee la UI. |
| `extract/kalinka/key-overrides.jsonl` | crear | Respuestas derivadas de las tablas del PDF para claves truncadas. |
| `extract/kalinka/content/A1-A2/<caso>/ex<NN>.json` | crear | Contenido autorado por ejercicio del primer libro. |
| `src/data/kalinka/a1-a2/<caso>.json` | crear | Banco verificado del primer libro, partido por caso. |
| `src/data/kalinka/b1-b2/<caso>.json` | crear | Banco verificado del segundo libro, partido por caso. |
| `src/data/kalinka/rules.json` | crear | Reglas e instrucciones por ejercicio. |
| `src/lib/kalinka/types.ts` | crear | Forma canónica del ítem, opción, regla y auditoría. |
| `src/lib/kalinka/normalize.ts` | crear | Normalización compartida de respuestas escritas. |
| `src/lib/kalinka/coverage.ts` | crear | Cálculo de intentados, dominados y pendientes. |
| `src/lib/kalinka/config.ts` | crear | Selección de banco y umbral de «verificado». |
| `src/components/views/kalinka/kalinka-view.tsx` | crear | Selector y navegación por libro/caso/ejercicio. |
| `src/components/views/kalinka/choice-item.tsx` | crear | Renderer de opción múltiple. |
| `src/components/views/kalinka/fill-item.tsx` | crear | Renderer de hueco con teclado cirílico. |
| `src/components/views/kalinka/sort-item.tsx` | crear | Renderer de clasificación. |
| `src/components/views/kalinka/correct-error-item.tsx` | crear | Renderer de corrección de errores. |
| `src/components/views/kalinka/order-item.tsx` | crear | Renderer de ordenación. |
| `src/components/views/kalinka/open-item.tsx` | crear | Renderer de respuesta abierta y autoevaluación. |
| `src/components/views/kalinka/item-feedback.tsx` | crear | Regla, nota, clave y registro de error. |
| `src/components/views/kalinka/progress-summary.tsx` | crear | Contadores y estado de verificación. |
| `src/components/views/exercises-view.tsx` | modificar | Contenedor delgado; incluye nominativo y elige banco. |
| `src/lib/store.ts` | modificar | Añadir `kalinkaProgress`, versión, migración y `sourceKey` en `Mistake`. |
| `src/lib/i18n.ts` | modificar | Claves nuevas en español e inglés. |
| `src/lib/redkalinka-data.ts` | modificar, después eliminar | Marcar obsoleto; retirar tras E5. |
| `package.json` | modificar | Script `check:kalinka`. |
| `extract/SOURCES.md` | modificar | Sustituir «integrado» por cobertura auditada. |
| `docs/designs/SITEMAP.md` | modificar | Registrar el diseño final derivado de este borrador. |
| `prisma/schema.prisma` | sin cambios | La primera versión no usa base de datos. |
| `src/hooks/use-tts.ts` | sin cambios | Se reutiliza el TTS existente. |

--------------------------------------------------------------------------------

## Alternativas consideradas

Cada alternativa se evaluó contra la promesa central: cobertura demostrable de cada ítem, mecánica fiel y progreso que no se infle. Se rechazan por el motivo indicado, no por preferencia estética.

### 1. Parser regex sobre `extract/kalinka_b/text.txt`

**Qué resolvía:** era la vía barata para B1–B2, sin herramientas nuevas.

**Por qué se rechaza:** el texto está entrelazado en dos columnas y duplicado. Un parser regex puede producir un banco que parece completo mientras pierde o mezcla ítems. El fallo sería silencioso y la auditoría sería circular si el manifiesto saliera del mismo parser.

**Se reconsidera si:** se obtiene una extracción limpia y verificable del PDF, con límites de ejercicio estables y sin duplicados.

### 2. Migrar los 559 ítems actuales y parchearlos

**Qué resolvía:** reutilizaba trabajo ya hecho y evitaba empezar de cero.

**Por qué se rechaza:** los ítems actuales no guardan libro, página, ejercicio, número de ítem ni tipo de tarea. Sin `sourceKey` no se pueden auditar contra el PDF. Arrastrarían además los defectos actuales: opciones imposibles, falta de nominativo y ejercicios convertidos a hueco.

**Se reconsidera si:** existe un cruce manual ítem a ítem con ancla verificada en el manifiesto. Ese cruce es más caro que extraer de nuevo.

### 3. Convertir todo a opción múltiple

**Qué resolvía:** una sola interfaz y menos código.

**Por qué se rechaza:** borra la diferencia entre clasificar, corregir, ordenar y componer. El usuario pidió conservar el tipo original; convertir todo a elección convierte tareas de producción en tareas de reconocimiento y cambia lo que se aprende.

**Se reconsidera si:** nunca como opción por defecto. Solo como modo de práctica etiquetado, nunca como sustituto de la mecánica original.

### 4. Generar distractores con reglas o en runtime

**Qué resolvía:** escalaba a miles de ítems sin revisión manual.

**Por qué se rechaza:** no hay léxico morfológico ni validador de formas rusas en el proyecto. Una regla simple produce no-palabras o formas válidas en otro contexto, y la app las presentaría como opciones legítimas. El usuario exige formas reales casi correctas.

**Se reconsidera si:** existe un validador morfológico con revisión humana detrás, capaz de demostrar que cada distractor es una forma real y que no compite con la respuesta correcta.

### 5. Contar la autoevaluación como acierto

**Qué resolvía:** simplificaba la máquina de estados del progreso.

**Por qué se rechaza:** infla el contador de dominio. El usuario puede marcar «correcto» sin haber producido la respuesta. El diseño separa intentado de dominado y deja la autoevaluación como señal de repaso, no como evidencia de dominio.

**Se reconsidera si:** nunca para el contador de dominado. Como mucho, para un contador aparte de «revisado».

### 6. Una única interfaz genérica para todos los tipos

**Qué resolvía:** menos componentes y menos superficie de mantenimiento.

**Por qué se rechaza:** una caja de texto no representa una clasificación en columnas ni una ordenación, y una lista de opciones no representa una corrección de error. La fidelidad exige seis arquetipos, no doce.

**Se reconsidera si:** un tipo raro no encaja en ninguno de los seis; en ese caso se usa respuesta modelo con autoevaluación y se documenta la excepción, sin inventar una séptima interfaz.

### 7. Introducir Prisma o base de datos desde la v1

**Qué resolvía:** centralización y sincronización futura.

**Por qué se rechaza:** la app ya persiste el progreso con Zustand y no hay requisito multidispositivo. Añadir base de datos multiplica la infraestructura, las migraciones y las pruebas sin mejorar la cobertura.

**Se reconsidera si:** aparece un requisito real de sincronización entre dispositivos o de varias personas usando el mismo banco.

### 8. Mostrar «100% del PDF» como afirmación de la interfaz

**Qué resolvía:** un mensaje simple y atractivo.

**Por qué se rechaza:** no es demostrable mientras el denominador dependa de la misma extracción que produce el banco. La interfaz mostrará «verificado por versión y por libro», con el estado real de la auditoría, no un porcentaje global sin evidencia.

**Se reconsidera si:** nunca como afirmación sin manifiesto y auditoría en verde. El número puede mostrarse, pero acompañado de su estado de verificación.

### 9. Dejar B1–B2 fuera de la v1

**Qué resolvía:** reducía el alcance y permitía entregar antes.

**Por qué se rechaza:** el usuario eligió cobertura total. Dejar B1–B2 fuera convierte «todos los ejercicios sin excepción» en una promesa parcial. El diseño asume transcripción manual si el spike de coordenadas falla.

**Se reconsidera si:** el propietario decide recortar el alcance de forma explícita. Mientras no lo haga, B1–B2 es parte de la v1.

### 10. Doce interfaces a medida, arrastrar y soltar pulido, audio por ítem y SRS completo

**Qué resolvía:** máxima fidelidad y comodidad.

**Por qué se rechaza:** el coste supera el valor en la primera versión. Seis arquetipos cubren las tareas; los botones de movimiento son suficientes para ordenar; el TTS existente se reutiliza donde aporta; el SRS pertenece a Flashcards y no a esta categoría.

**Se reconsidera si:** la auditoría y los seis arquetipos ya están en verde y el uso real demuestra que una interacción concreta se queda corta.

--------------------------------------------------------------------------------

## Detailed Implementation

Esta sección ordena el trabajo para que pueda ejecutarse sin decisiones de diseño abiertas. Cada etapa produce un artefacto verificable y no avanza si su criterio de salida no se cumple. El banco se parte por libro y caso desde el primer día; el Technical Plan nombraba dos archivos por libro y aquí se concreta en `src/data/kalinka/<libro>/<caso>.json` para no cargar todo el banco en el bundle del cliente. El contrato de datos no cambia.

### Reglas de ejecución

1.  Antes de escribir código de la app, leer las guías relevantes de `node_modules/next/dist/docs/` (Next.js 16.1.1) como exige `AGENTS.md`. Si una guía contradice este plan, se anota la discrepancia y se resuelve antes de tocar el archivo afectado.
2.  Ninguna etapa se da por terminada sin ejecutar `npx tsc --noEmit`, `npm run check:kalinka` y `npm run lint`.
3.  La auditoría es fail-closed: cualquier fallo detiene la etapa. No se acepta «lo arreglamos luego» para un ítem perdido, duplicado o en conflicto.
4.  Los archivos de `extract/kalinka/` son evidencia versionada. No se editan a mano salvo `conflicts.csv` (resolución) y `content/` (autoría).
5.  Ningún texto generado por IA entra en el banco. La curación es humana y queda marcada con `verifiedBy`.

### E0 — Inventario y spike

**E0.1. Herramienta de extracción.** Crear `scripts/kalinka_extract.py` con la CLI:

```text
python scripts/kalinka_extract.py --book a1a2|b1b2|all \
  --mode text|layout|visitor \
  --out extract/kalinka/raw
```

Salida: un JSONL por libro, una fila por línea física, con esta forma:

```json
{"book":"A1-A2","page":42,"column":"full","x":0,"y":0,"exercise":17,"item":3,"text":"...","method":"text"}
```

`method` vale `text`, `layout`, `visitor` o `manual`. La normalización se aplica antes de escribir: NFC, unir palabras partidas por el acento, eliminar guiones blandos U+00AD, colapsar espacios, conservar `ё` y U+0301.

**E0.2. Extracción A1–A2.** Ejecutar en modo `text` y, si la versión de pypdf lo soporta, comparar con `layout`. Detectar encabezados `Exercise N` y la sección «Answers to the exercises». Guardar `extract/kalinka/raw/a1a2.items.jsonl` y `extract/kalinka/raw/a1a2.exercises.jsonl`. Criterio: 91 ejercicios detectados, numeración continua por caso (1..N sin huecos) y 1.074 ítems numerados, más 3 tareas sin numerar, para 1.077 ítems esperados; si falta un número, se registra y se revisa la página antes de continuar.

**E0.3. Spike B1–B2.** Ejecutar en modo `visitor`, capturando `(x, y, texto)` con `visitor_text`. Reconstruir dos columnas por el gutter de la página, ordenar por columna y luego por `y`, y deduplicar líneas con el mismo `(página, y)` y texto normalizado. Criterio de corte: tres ejercicios consecutivos (unos 60 ítems) con cero duplicados, numeración 1..N recuperable y menos del 2% de error en una revisión de un día. Si no se cumple, se activa E0.4.

**E0.4. Transcripción manual de B1–B2.** Transcribir desde las páginas renderizadas, sin instalar herramientas nuevas. Cada fila manual usa el mismo esquema JSONL y `method:"manual"`. Se transcribe por ejercicio completo, nunca por fragmentos sueltos. El transcriptor anota la página y el número de ejercicio al inicio de cada bloque. Criterio: cada ejercicio tiene su bloque cerrado y su número de ítems declarado.

**E0.5. Manifiesto independiente.** Crear `scripts/kalinka_build_manifest.py`. Lee `raw/*.jsonl`, agrupa por `(book, page, exercise)` y escribe `extract/kalinka/manifest.jsonl` con una fila por ítem esperado:

```json
{"sourceKey":"A1-A2|p42|ex17|i3","book":"A1-A2","page":42,"exercise":17,"itemNumber":3,"rawHash":"...","caseIds":["prepositional"],"taskType":"fill"}
```

El script no importa ni lee `src/data/kalinka/`. Si un ítem no se puede numerar, se escribe una fila `unresolved` y la etapa no se cierra.

**E0.6. Hashes.** Crear `extract/kalinka/source-hashes.json` con SHA-256 de los dos PDF y de cada archivo `raw/*.jsonl`. Cualquier cambio posterior en un hash obliga a regenerar el manifiesto antes de auditar.

**E0.7. Primer barrido de conflictos.** Mapear la clave de respuestas a `sourceKey`. Las respuestas que no encajen se escriben en `extract/kalinka/conflicts.csv` con `sourceKey, keyFromPdf, canonicalCandidate, evidencePage, reason, reviewer, resolution`. No se adivina ninguna.

**Salida E0:** número real de ítems por libro, decisión documentada `visitor` o `manual` para B1–B2, manifiesto completo y lista inicial de conflictos.

### E1 — Tipos, banco y auditoría

**E1.1. Tipos.** Crear `src/lib/kalinka/types.ts` con las interfaces del Technical Plan (`Book`, `TaskType`, `VerifyState`, `ErrorTag`, `KalinkaRule`, `KalinkaOption`, `KalinkaItem`, `AuditReport`). `CaseId` se importa de `src/lib/russian-data.ts`; no se duplica. Añadir `errorTokenIndex?: number` a `KalinkaItem` para `correct_error`.

**E1.2. Reglas.** Crear `src/data/kalinka/rules.json` con una entrada por ejercicio:

```json
{"ruleRef":"A1-A2|prepositional|ex10","book":"A1-A2","exercise":10,
 "titleEs":"...","titleEn":"...","instructionEs":"...","instructionEn":"...",
 "expectedItems":10,"caseIds":["prepositional"]}
```

`expectedItems` es el denominador de ese ejercicio y debe coincidir con el manifiesto. Las reglas se escriben una vez por ejercicio, no por ítem.

**E1.3. Autoría de contenido.** Crear `extract/kalinka/content/<libro>/<caso>/ex<NN>.json` por ejercicio:

```json
{"ruleRef":"A1-A2|prepositional|ex10","items":[{"sourceKey":"...","promptRu":"...","keyAnswer":"...","acceptedAnswers":["..."],"taskType":"fill","caseIds":["prepositional"],"options":[],"noteEs":null,"noteEn":null}]}
```

El autor no escribe `page`, `exercise`, `itemNumber` ni `sourceHash`: los inyecta el build desde el manifiesto. Esto evita que el contenido y la evidencia se desincronicen.

**E1.4. Build.** Crear `scripts/build-kalinka-bank.mjs`. Entradas: manifiesto, reglas, `content/` y `conflicts.csv`. Salidas: `src/data/kalinka/<libro>/<caso>.json` más `src/data/kalinka/index.json` (índice de cargas). El script:

1. Cruza cada `sourceKey` del manifiesto con su ítem de contenido.
2. Inyecta página, ejercicio, número de ítem y hash.
3. Valida el esquema con Zod (`zod` ya es dependencia).
4. Falla si falta un ítem, sobra uno, hay dos correctas, hay opciones duplicadas, `keyAnswer` no está en `acceptedAnswers` o una nota está incompleta.
5. No escribe nada si hay un error; deja el banco anterior intacto.

**E1.5. Auditoría.** Crear `scripts/check-kalinka.mjs` con los cinco controles del Technical Plan. Códigos de fallo: `MISSING_ITEM`, `ORPHAN_ITEM`, `DUPLICATE_KEY`, `RULE_COUNT_MISMATCH`, `NO_CORRECT_OPTION`, `MULTIPLE_CORRECT_OPTIONS`, `DUPLICATE_OPTIONS`, `ANSWER_NOT_ACCEPTED`, `INCOMPLETE_NOTE`, `INVALID_SOURCE_OPTION`, `OPEN_CONFLICT`, `STALE_HASH`, `INVALID_TASK_TYPE`. Salida `extract/kalinka/audit-report.json`:

```json
{"generatedAt":"...","status":"green|red","sourceHashes":{},
 "totals":{"byBook":{},"byCase":{},"byExercise":{}},
 "failures":[{"code":"MISSING_ITEM","sourceKey":"...","message":"..."}]}
```

Exige `--write` para escribir el informe y sin ese flag solo valida. Código de salida 1 si `status:"red"`.

**E1.6. Script npm.** Añadir a `package.json`: `"check:kalinka": "node scripts/check-kalinka.mjs --write"`.

**E1.7. Prueba de fallo.** Quitar temporalmente una fila del manifiesto y comprobar que la auditoría devuelve `MISSING_ITEM` y sale con código 1. Restaurar la fila. Repetir con un `sourceKey` duplicado y con un conflicto abierto.

**Salida E1:** esquema, build reproducible, auditoría fail-closed y prueba de que el rojo funciona.

### E2 — Contenido A1–A2 verificado

**E2.1. Por ejercicio.** Para cada uno de los 91 ejercicios: transcribir los enunciados, asignar `taskType`, mapear la clave y escribir `acceptedAnswers`. Los ejercicios mixtos llevan varios `caseIds`; el nominativo se incluye sin filtro.

**E2.2. Distractores.** Para cada ítem `choice`, curar hasta tres distractores con `errorTag`. Si el PDF trae una opción inválida, se reescribe con una forma real y la original se guarda en `sourceOption`. Si no hay tres distractores verificados, se reduce el número de opciones o se convierte el ítem en `fill`.

**E2.3. Notas.** Escribir `noteEs`/`noteEn` solo cuando haya trampa, excepción o error frecuente. Si no hay nota, ambos campos quedan fuera; nunca uno solo.

**E2.4. Conflictos.** Resolver cada fila de `conflicts.csv` con evidencia de página. Un conflicto sin resolver impide el verde de A1–A2.

**E2.5. Auditoría.** Ejecutar build y auditoría hasta `status:"green"` para A1–A2. Revisar manualmente una muestra de 20 ítems contra el PDF, cinco por tipo de tarea.

**Salida E2:** A1–A2 completo, auditado y sin conflictos abiertos.

**E2 — Resultado (2026-12-04).** Contenido generado para los 91 ejercicios de A1–A2 por `scripts/kalinka_generate_content.py`, que transcribe enunciados de la extracción y respuestas de la clave. `extract/kalinka/key-overrides.jsonl` registra las respuestas derivadas de las tablas del PDF (plurals del nominativo en la p. 9, pronombres en dativo en la p. 41) para las claves truncadas del PDF. Build en verde con 1.077 ítems y auditoría sin conflictos abiertos; queda pendiente el muestreo manual de 20 ítems (cinco por tipo de tarea) descrito en E2.5.

**E2 — Resultado (2026-12-05).** El generador corrigio tres puntos del borrador mecanico y la cadena completa pasa verde: los `fill` obtienen `blankIndex` detectado en el enunciado (tokens de puntos/guiones y palabras pegadas al hueco); los `sort` resuelven columnas y `columnByToken` desde las claves; los `choice` dejan un unico opción correcta con `errorTag` ausente y los distractores con `errorTag` válido. Build, auditoría (`status: "green"`, 0 conflictos abiertos, 0 failures) y selftest (9/9) en verde; `tsc --noEmit` y eslint limpios en los archivos tocados. Pendiente el muestreo manual de 20 ítems contra el PDF (E2.5).

**E2 — Correcciones sobre el banco (2026-12-06).** Validar ítem a ítem contra el PDF sacó a la luz cuatro defectos del contenido generado. Todos se corrigen en el origen y en los datos, sin regenerar el contenido curado:

1. **Palabras pegadas por el extractor.** `kalinka_extract.py` borraba el espacio posterior a una tilde (regla pensada para el modo texto de pypdf, que parte «го́ род»); en la extracción por coordenadas ese espacio es el límite entre palabras. Se eliminó la regla y se re-extrajeron `raw/a1a2.items.jsonl` y `exercises.jsonl` (1.799 filas, mismas claves, 367 filas recuperan espacio, 214 → 0 palabras pegadas); el manifiesto se regeneró y solo cambia `rawHash` en 295 filas. En `content/` se trasplantaron los espacios desde la extracción limpia exigiendo que las letras no cambiaran: 251 enunciados, 62 claves (`моегобрата` → `моего брата`; con la clave pegada, la respuesta correcta se marcaba como error), 62 variantes aceptadas, 23 respuestas modelo y 153 posiciones de hueco. Las claves de las filas pares (la extracción de la clave de respuestas solo captura las impares) se separaron con un mapa revisado a mano.
2. **Erratas de la clave impresa.** `p57|ex4|i7` («официанкой», sin la т) y `p79|ex3|i24` («кварти», truncada): respuesta canónica con evidencia en `conflicts.csv` (tabla 1 de las pp. 53 y 65), nota `noteEs`/`noteEn` en el ítem y `verification: "verified"`. Solo se acepta la forma correcta.
3. **Frases perdidas en `choice` y `open`.** El generador solo extraía la frase cuando las opciones iban al final: 20 `choice` (Nominativo ex7 y Dativo ex4) perdieron el sustantivo y los 81 `open` guardaban la instrucción como enunciado. El generador escribe ahora el hueco donde el PDF imprime las opciones y usa el texto del ítem en `open`; en `content/` se restauraron las 20 frases y los 80 enunciados desde la extracción limpia.
4. **Posición del error en `correct_error`.** `errorTokenIndex` se calculaba con un prefijo de dos letras y señalaba la palabra equivocada en 10 de 40 ítems («Дети» en vez de «на»). Ahora lo calcula `locateCorrection()` en `src/lib/kalinka/explain.ts`, alineando el enunciado con su forma corregida; el dato del banco está sincronizado con ese cálculo.

Verificación: build y auditoría en verde (1.077 ítems, 0 fallos), selftest 9/9, comparación con la copia de seguridad sin cambios de letras ni de campos no textales, y recorrido completo del capítulo Nominativo en la app (12 ejercicios, acierto y fallo en cada tipo de tarea).

**E2 — Orden de presentación, rayón y marca de agua (2026-12-06).** El banco conserva el orden del PDF (trazable), pero mostrarlo tal cual delataba la respuesta. Medido sobre los 1.077 ítems:

1. **Orden que delata.** Los dos ítems `sort` traen las palabras agrupadas por columna (género: racha de 16 masculinos, luego 12 femeninos y 8 neutros; animado/inanimado: 12 y 7) y los 41 `choice` pintan las opciones siempre en el mismo orden (la correcta sale 14 veces primera, 12 segunda, 9 tercera y 6 cuarta). `src/lib/kalinka/order.ts` baraja una vez por montaje: `sortOrder()` evita que se repite columna seguida mientras el reparto lo admite, `optionOrder()` mezcla las opciones y `scrambledOrder()` impide que un ítem `order` empiece resuelto. Completar (913) y abierto (81) se teclean: solo 13 de 913 van detrás de otra con la misma respuesta. En `correct_error` el error nunca está en la última palabra (0 de 40): sesgo propio del PDF, no corregible sin reescribir la frase.
2. **Rayón.** Las series de puntos del PDF no guardan proporción con la respuesta (17 puntos tanto para «в» como para respuestas de 14 letras). `blankWidth()` dimensiona el rayón por tramos según la longitud de la respuesta —5, 8, 12 o 18 rayas para ≤4, 5–9, 10–16 y 17+ letras— para que no sea exagerado sin revelar la longitud exacta. Reparto en el banco: 213 / 521 / 300 / 81 huecos.
3. **Marca de agua en una clave.** `A1-A2|p79|ex4|i24` tenía como respuesta «ва́шего экономи́ста Click here for more info … All rights reserved»: el parser de la clave tomaba la marca de agua y el pie legal de la página como continuación de la última respuesta, así que lo correcto se marcaba como error. `kalinka_extract_answers.py` salta ahora esas líneas (re-extraída la clave: solo cambia esa fila); en `content/` la clave queda limpia y se corrige además la errata del cuerpo «эконими́ст» (registrada en `conflicts.csv`).

Guardas: `npm run check:kalinka-order` demuestra el barajado contra el banco real (400 montajes por ítem: racha máxima 1 en género y 2 en animado/inanimado, la mínima alcanzable; todas las posiciones reciben la opción correcta) y la auditoría falla con `PDF_WATERMARK` si texto de la marca de agua llega a un ítem (selftest 10/10).

### E3 — Interfaz y progreso

**E3.1. Store.** Modificar `src/lib/store.ts`:

- Añadir `kalinkaProgress: Record<string, KalinkaProgressEntry>` con `attempts`, `attempted`, `mastered`, `lastOutcome`, `updatedAt`.
- Añadir `recordKalinkaAttempt(sourceKey, outcome)` y `resetKalinkaProgress()`.
- Añadir `version: 1` y `migrate` al `persist` existente, conservando el estado de las demás categorías.
- Añadir `sourceKey?: string` a `Mistake`.

Regla de dominio: `attempted` se activa con cualquier envío; `mastered` solo con acierto al primer intento y sin haber revelado la respuesta; `lastOutcome:"self"` nunca activa `mastered`.

**E3.2. Cobertura.** Crear `src/lib/kalinka/coverage.ts` con `selectKalinkaCoverage(items, progress)` que devuelve `{total, attempted, mastered, pending, failed}`. `pending = total - attempted`; `failed` cuenta `lastOutcome:"wrong"`. La función es pura y se prueba con un objeto de progreso fijo.

**E3.3. Normalización.** Crear `src/lib/kalinka/normalize.ts` con `normalizeAnswer(value)`: NFC, quitar U+0301 y U+00B4, `ё`→`е` solo para comparar, minúsculas, colapsar espacios, quitar puntuación final `.,!?;:`. No se transliteran letras latinas a cirílicas: el teclado cirílico ya está en la app. `isAcceptedAnswer(input, acceptedAnswers)` compara la entrada normalizada contra cada variante normalizada.

**E3.4. Configuración.** Crear `src/lib/kalinka/config.ts` con `KALINKA_BANK_VERSION: "legacy" | "v1"`, `KALINKA_REQUIRE_GREEN_AUDIT: boolean` y la ruta del informe. En E3 el valor por defecto sigue siendo `legacy`; el cambio ocurre en E5.

**E3.5. Vista principal.** Crear `src/components/views/kalinka/kalinka-view.tsx`:

- Pestañas de libro (A1–A2, B1–B2).
- Filas por caso, incluido nominativo y un grupo «Mixto».
- Cada ejercicio muestra `intentados/total`, `dominados/total` y un badge `verificado` o `sin verificar` leído de `audit-report.json`.
- Carga el fragmento `<libro>/<caso>.json` con `import()` dinámico al seleccionar; no precarga todos los casos.
- Si el JSON no valida o el informe falta, muestra un estado de error con el motivo; no rompe la vista.

**E3.6. Renderers.** Crear un componente por arquetipo con el mismo contrato: `{item, onAnswer(outcome, payload), disabled}`.

- `choice-item.tsx`: botones de opción; al enviar, marca acierto o error y llama a `onAnswer`.
- `fill-item.tsx`: input controlado, Enter para enviar, botón de teclado cirílico; usa `isAcceptedAnswer`.
- `sort-item.tsx`: tokens y columnas; el usuario asigna cada token; al enviar valida el mapa completo y señala el primer error.
- `correct-error-item.tsx`: tokens clicables; el usuario selecciona `errorTokenIndex` y escribe la corrección; se compara con `keyAnswer`.
- `order-item.tsx`: lista con botones subir/bajar y soporte de teclado; al enviar compara la secuencia exacta con `tokens` correctos.
- `open-item.tsx`: textarea, botón «ver respuesta modelo», y dos botones de autoevaluación que emiten `outcome:"self"`.

**E3.7. Feedback.** Crear `src/components/views/kalinka/item-feedback.tsx`: muestra la regla del ejercicio, la instrucción, la respuesta de la clave y la nota si existe. En `open`, muestra `modelAnswer`. Usa `aria-live="polite"` para anunciar el resultado.

**E3.8. Progreso visible.** Crear `src/components/views/kalinka/progress-summary.tsx` con los dos contadores y el estado de verificación, por libro, caso y ejercicio.

**E3.9. Contenedor.** Modificar `src/components/views/exercises-view.tsx` para que sea un contenedor delgado: si `KALINKA_BANK_VERSION === "legacy"` renderiza el comportamiento actual; si es `v1`, renderiza `KalinkaView`. Eliminar el filtro `CASES.filter((c) => c.id !== "nominative")` de la ruta nueva. Mantener `recordMistake` con `gameId:"kalinka"` y `sourceKey`.

**E3.10. i18n.** Añadir a `src/lib/i18n.ts` las claves: `kalinkaTitle`, `kalinkaDesc`, `kalinkaBookA1A2`, `kalinkaBookB1B2`, `kalinkaCaseNominative`, `kalinkaCaseMixed`, `kalinkaAttempted`, `kalinkaMastered`, `kalinkaPending`, `kalinkaFailed`, `kalinkaVerified`, `kalinkaUnverified`, `kalinkaTaskChoice`, `kalinkaTaskFill`, `kalinkaTaskSort`, `kalinkaTaskCorrectError`, `kalinkaTaskOrder`, `kalinkaTaskOpen`, `kalinkaShowModel`, `kalinkaSelfCorrect`, `kalinkaSelfReview`, `kalinkaRule`, `kalinkaNote`, `kalinkaCheck`, `kalinkaNext`, `kalinkaExit`, `kalinkaContentError`. Español primero, inglés en el mismo archivo.

**E3.11. Pruebas manuales.** Un ítem de cada arquetipo; `ё`/acento/mayúsculas en `fill`; autoevaluación que no sube dominados; persistencia tras recargar; badge «sin verificar» cuando el informe está en rojo.

**Salida E3:** los seis arquetipos funcionan, el progreso persiste y la UI no miente sobre la verificación.

### E4 — Contenido B1–B2 verificado

**E4.1. Misma tubería.** Usar el resultado de E0 (`visitor` o `manual`) y repetir E2 para B1–B2. No se crea un banco paralelo ni un formato distinto.

**E4.2. Conflictos.** Resolver `conflicts.csv` con evidencia de página. Si la clave del PDF no se puede reconstruir para un ejercicio, ese ejercicio queda `unverified` y la etapa no se cierra.

**E4.3. Auditoría.** `status:"green"` para B1–B2 y muestra manual de 20 ítems contra el PDF.

**Salida E4:** B1–B2 completo y auditado, por extracción o por transcripción manual.

### E5 — Conmutación y retiro del legacy

**E5.1. Cambio de banco.** Poner `KALINKA_BANK_VERSION = "v1"` en `src/lib/kalinka/config.ts`.

**E5.2. Convivencia.** Mantener una versión con el archivo legacy presente pero sin usarse, para poder revertir con un cambio de constante. No se borra nada todavía.

**E5.3. Retiro.** Tras una versión sin regresiones: eliminar `src/lib/redkalinka-data.ts`, quitar sus imports y borrar la constante de selección si ya no aporta. Actualizar `extract/SOURCES.md` con el resultado de la auditoría y `docs/designs/SITEMAP.md` con el diseño final.

**E5.4. Cierre.** Ejecutar la batería completa y adjuntar `audit-report.json` en verde.

**Salida E5:** un solo banco, trazable, sin legacy.

### Matriz de verificación

| Comprobación | Comando o acción | Esperado |
| --- | --- | --- |
| Tipos | `npx tsc --noEmit` | Sin errores |
| Auditoría | `npm run check:kalinka` | `status:"green"`, código 0 |
| Lint | `npm run lint` | Sin errores nuevos |
| Cobertura | Quitar una fila del manifiesto | `MISSING_ITEM`, código 1 |
| Duplicados | Duplicar un `sourceKey` | `DUPLICATE_KEY`, código 1 |
| Conflicto | Dejar una fila abierta | `OPEN_CONFLICT`, código 1 |
| Opciones | Dos `correct:true` | `MULTIPLE_CORRECT_OPTIONS`, código 1 |
| Fill | `ё` vs `е`, acento y mayúsculas | Acepta la variante normalizada |
| Progreso | Fallar y luego acertar | `attempted` sube; `mastered` solo con el acierto limpio |
| Autoevaluación | Marcar «correcto» en `open` | No sube `mastered` |
| Persistencia | Recargar tras avanzar | Contadores intactos |
| Verificación | Informe en rojo | Badge «sin verificar» |

### Riesgos de implementación y mitigación

| Riesgo | Mitigación |
| --- | --- |
| El spike B1–B2 no reconstruye columnas | Activación inmediata de transcripción manual; el esquema no cambia. |
| El manifiesto hereda el mismo error que el banco | El manifiesto se genera desde `raw/` con hash y revisión humana; nunca desde `src/data`. |
| El bundle crece con el banco | Carga dinámica por libro y caso; un caso como máximo en memoria. |
| El progreso viejo se corrompe al añadir el slice | `version: 1` + `migrate` que conserva el resto del estado. |
| Notas y reglas se desincronizan del ejercicio | `ruleRef` obligatorio y auditoría de `expectedItems`. |
| Una opción reescrita cambia el sentido del ítem | `sourceOption` conserva la original y la revisión humana firma con `verifiedBy`. |

### Definición de terminado

- [ ] Manifiesto independiente con hash y revisión humana.
- [ ] Auditoría bidireccional en verde para A1–A2 y B1–B2.
- [ ] Cero conflictos abiertos.
- [ ] Seis arquetipos resolubles y accesibles por teclado.
- [ ] `attempted` y `mastered` separados y persistentes.
- [ ] Autoevaluación sin efecto sobre `mastered`.
- [ ] Legacy retirado solo tras convivencia sin regresiones.
- [ ] `extract/SOURCES.md` y `docs/designs/SITEMAP.md` actualizados.

--------------------------------------------------------------------------------

## Reconciliación con el RFC

Comparación entre `docs/designs/red-kalinka-cobertura-total.md` (predecesor) y este borrador. Las diferencias se listan antes de guardar el diseño; ninguna se aplica sin decisión del propietario.

| # | Punto | El RFC dice | El borrador dice | Tipo | Estado |
| --- | --- | --- | --- | --- | --- |
| R1 | Crosswalk del legacy | E2: «crosswalk legacy»; E5: «crosswalk completo» | «Los 559 ítems actuales no se migran: sin `sourceKey` no cuentan para la cobertura» | Contradicción interna del RFC | Cerrada: se mantiene el borrador |
| R2 | B1–B2 en la v1 | Riesgo: «B1–B2 fuera de v1 si falla»; D4: transcripción manual aprobada | B1–B2 obligatorio en la v1, manual si falla el spike | Contradicción interna resuelta por D4 | Cerrada por el usuario |
| R3 | Artefacto de reglas de cobertura | D1: salida `coverage-rules.md` | Reglas de unidad inline en el plan; no se crea el archivo | Omisión | Cerrada: se mantiene el borrador |
| R4 | Pruebas de normalización | D8: `normalizeRu()` + tests | `normalizeAnswer()` + pruebas manuales | Divergencia | Cerrada: se mantiene el borrador |
| R5 | Lookalikes latinos en extracción | §3: «normalizar lookalikes latinos→cirílicos» | No se menciona en E0 | Omisión | Cerrada: se mantiene el borrador |
| R6 | Modelo de datos | `Exercise` + `Item`, `canonicalAnswer`, `answerStatus`, 7 estados | `KalinkaRule` + `KalinkaItem`, `acceptedAnswers[]`, `verification`, 3 campos | Refinamiento | Cerrada: se mantiene el borrador |

Notas de lectura:

- **R1.** El RFC se contradice: el no-objetivo prohíbe migrar el legacy en bloque, pero las etapas E2/E5 piden un crosswalk. El borrador sigue el no-objetivo. **Decisión:** se mantiene; el crosswalk no forma parte del alcance y el legacy se retira sin mapeo.
- **R3.** El RFC exige `coverage-rules.md` antes de E1. El borrador define la unidad por tipo dentro del plan, pero no produce ese archivo. **Decisión:** se mantiene; la regla queda en el diseño y no como artefacto separado.
- **R4.** El RFC pide `normalizeRu()` con tests. El borrador define `normalizeAnswer()` y verifica con la matriz manual. **Decisión:** se mantiene; no hay test automatizado de normalización y la matriz manual es la única verificación.
- **R5.** El RFC indica normalizar lookalikes latinos a cirílicos durante la extracción de B1–B2. El borrador no lo incluye. **Decisión:** se mantiene; el OCR puede dejar palabras con letras latinas, la auditoría no las convierte y la revisión manual debe detectarlas.
- **R6.** El borrador simplifica el modelo: reglas separadas del ítem, `acceptedAnswers[]` en lugar de `canonicalAnswer` único, `verification` en lugar de `answerStatus`, y tres campos de progreso en lugar de siete estados. **Decisión:** se mantiene; el comportamiento externo es el mismo y el esquema interno queda simplificado.
