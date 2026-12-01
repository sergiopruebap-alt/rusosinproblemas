# Mejora de Escucha — diálogo por partes con opciones en audio
* Autor: Síntesis de revisión multi-lente EGM
* Fecha: 2026-11-28

## Resumen

Iteración 2. El usuario rechaza los MP3 versionados generados antes de clase. La decisión vigente es **síntesis en vivo con `/api/tts` y caché de memoria y disco**. Esto elimina la generación previa de assets, pero no elimina la dependencia externa: en `cache miss` el proveedor canónico recibe una llamada real. La frase «cero proveedores externos» del brief anterior queda eliminada. La frase correcta es: **cero llamadas externas solo en `cache hit`; sin cambio de voz, sin `speechSynthesis`, sin z-ai y sin Yandex en el ejercicio puntuable**.

El conteo vigente es: 24 turnos en 4 partes de 6, 9 ejercicios, 45 opciones de audio y 5 enunciados finales en ruso con Tatyana. El número de clips declarado por el usuario es **hasta 78** (4 partes + 24 fragmentos sueltos + 45 opciones + 5 enunciados) y **54 en uso mínimo** (4 partes + 45 opciones + 5 enunciados). Ese mínimo solo es cierto si las 4 partes se sirven como clips compuestos desde caché. Con el endpoint actual, una petición admite una sola voz; sin composición en servidor, el recorrido frío son 74 llamadas de proveedor y el mínimo de 54 no existe.

El riesgo principal ya no es dónde guardar los archivos, sino la primera pasada: 62 textos pasan por Tatyana/ttsMP3 (12 fragmentos de Anna + 45 opciones + 5 enunciados) y el límite declarado es de unas 3.000 caracteres/día por IP compartida. La caché en disco sirve para la segunda pasada y para el reinicio solo si el disco es persistente; no arregla el primer miss ni un 429 de Edge.

Los otros bloqueos se mantienen: la correcta parafraseada rompe el validador actual; el texto ruso se revela hoy antes de responder; el reintento de voz puede contaminar la nota si se cablea sobre `choose()`; y la latencia de 5 opciones no se puede medir con el `loading` global actual.

Decisiones cerradas en esta iteración:

* **Audio**: `/api/tts` en vivo con caché de memoria y disco. Sin assets MP3 versionados.
* **Fallo de voz**: buscar en caché, reintentar solo la voz asignada y, si sigue fallando, mostrar error visible y dejar la opción bloqueada. Sin fallback de voz, sin navegador y sin z-ai.
* **Enunciados finales**: 5 clips en ruso con Tatyana. Total declarado: hasta 78 clips; mínimo caliente: 54.
* **Nota**: 9 ejercicios respondidos y 8 aciertos de primer intento. Un fallo de parte no bloquea las finales.
* **Contenido**: 4 partes de 6 turnos, paráfrasis correctas, texto ruso oculto hasta responder y práctica accesible no puntuable.
* **Esquema**: `contentVersion: 3` con rama `classic` para A2-B2. Voces en registro `speakers`. Selector oculto en esta vista y velocidad fija `1`.

Lentes de esta iteración:

| Lente | Estado |
| --- | --- |
| `egm-design` | completed |
| `egm-codebase-details` | completed |
| `egm-implementation-readiness` | completed |

Las lentes `egm-zoom-out`, `egm-comprehension` y `egm-structural` quedan completed de la iteración anterior; no se han vuelto a ejecutar porque el cambio afecta a audio, código y ejecutabilidad.

## Análisis

### Conteo, topología y puerta

La unidad de nota es el ejercicio, no la opción. Hay 9 ejercicios: P1-P4 y F1-F5. Cada ejercicio tiene 5 opciones de audio. Las 45 opciones no se cuentan como 45 respuestas puntuables.

| Fase | Fragmentos | Audio de entrada | Ejercicio | Opciones | Voz |
| --- | --- | --- | --- | --- | --- |
| Parte 1 | `s01`-`s06` | clip compuesto `part-1` | P1 | 5 clips | Anna/Tatyana y Dmitry/Edge según segmento |
| Parte 2 | `s07`-`s12` | clip compuesto `part-2` | P2 | 5 clips | ídem |
| Parte 3 | `s13`-`s18` | clip compuesto `part-3` | P3 | 5 clips | ídem |
| Parte 4 | `s19`-`s24` | clip compuesto `part-4` | P4 | 5 clips | ídem |
| Cierre | todo el diálogo | 5 enunciados | F1-F5 | 25 clips | Tatyana como narrador |

Los 9 ítems viven en un solo contexto `a1-znakomstvo`. No se crea un contexto nuevo para las finales. Las finales se abren cuando están respondidas las 4 partes, no cuando están aprobadas. `getUnlockedEscuchaContextIds` no interviene aquí; el bloqueo es interno de la vista.

La puerta es **9 respondidos y 8 aciertos de primer intento**. Hoy `src/lib/escucha-session.ts:41-59` solo mira `correct / total >= 0.8`, así que 8 aciertos con 8 respondidos abren el contexto. Eso debe cambiar: `passed` exige `answered === total`. Mensaje visible: «9 respondidos y 8 aciertos; permites 1 fallo». No mostrar `8/?`.

`canAnswer` también cambia: hoy exige haber oído los 24 fragmentos antes de cualquier pregunta (`src/components/views/escucha-view.tsx:79-81`). La regla nueva es por fase: terminar el clip de la parte habilita P1-P4; terminar el enunciado habilita F1-F5.

### Audio en vivo, proveedores y cuota

Proveedores canónicos del piloto:

| Voz declarada | Rol | Proveedor canónico | Uso |
| --- | --- | --- | --- |
| `tatyana` | `speaker` | ttsMP3 | Anna, 12 fragmentos |
| `dmitry` | `speaker` | Microsoft Edge | Dmitry, 12 fragmentos |
| `tatyana` | `narrator` | ttsMP3 | 5 enunciados finales |
| `tatyana` | `option` | ttsMP3 | 45 opciones |

`Google`, `z-ai`, `Yandex` y la voz `tatiana` quedan fuera de `scope: "escucha-v3"`. Google, Maxim y Svetlana siguen disponibles en otras vistas. `tatyana` y `tatiana` no son la misma voz: `tatiana` pertenece al proveedor Yandex y debe fallar la validación.

Presupuesto declarado:

* Recorrido frío: 24 fragmentos + 45 opciones + 5 enunciados = **74 llamadas de proveedor**. Las 4 partes se componen desde la caché de fragmentos; no añaden proveedor.
* Recorrido caliente: 4 clips de parte + 45 opciones + 5 enunciados = **54 lecturas de clip**. Si además se reproducen sueltos los 24 fragmentos, el total sube a **78**.
* 62 de los 74 textos fríos pasan por ttsMP3. El límite es por IP del servidor, no por alumno, y la voz por defecto del store también es Tatyana (`src/lib/store.ts:9`). Otra vista puede consumir el mismo cupo.
* Aprobación del guion: suma de caracteres únicos por proveedor con límite de **2.500 caracteres/día para ttsMP3**, margen sobre el tope de ~3.000. Si el guion final pasa de 2.500, se bloquea el release o se cambia la voz/proveedor antes de programar. No se decide después de grabar.

La caché actual no cumple lo decidido: `src/app/api/tts/route.ts:119-125` es un `Map` de 200 entradas en memoria y `src/hooks/use-tts.ts:35-36` un `Map` de 50 blob URLs. 50 es menor que 54 y mucho menor que 78. No hay disco, ni ruta, ni namespace. Además `src/app/api/tts/route.ts:390-399` busca cualquier proveedor guardado para una clave, por lo que un fallback Google guardado como Tatyana se puede reutilizar como si fuera válido.

Contrato de caché que debe escribirse antes de implementar:

* Namespace nuevo `escucha-v3-cache-1`. No reutilizar entradas de la versión anterior.
* Clave: hash de `cacheVersion | contentVersion | voiceId | role | texto | speed=1 | proveedor esperado | proveedor real`. En modo estricto, proveedor real debe ser igual al canónico; cualquier otra entrada se trata como `miss` y se borra.
* Las respuestas de fallback nunca se escriben en caché. Las respuestas 429/500 tampoco.
* Escritura atómica en disco (temporal + renombrado), verificación de `Content-Type` y tamaño mínimo. Ruta de caché propuesta: directorio local del servidor bajo `escucha-v3-cache-1`. Si el despliegue es serverless o efímero, «tras reinicio» no es cierto; el riesgo queda escrito y el precalentamiento pasa a ser obligatorio antes de clase.
* Capacidad mínima garantizada para 78 clips. El límite del cliente sube de 50 a 78 y usa namespace propio. En `cache hit`, el cliente debe reconstruir `audioInfo.provider` desde la respuesta o desde la entrada guardada; hoy un hit deja `audioInfo = null` y dispara error (`src/hooks/use-tts.ts:181,197,244`).
* Si dos peticiones piden la misma clave a la vez, comparten una sola llamada en vuelo. Sin esto, cinco opciones iguales pueden consumir cinco llamadas.
* Respuesta estricta con `Cache-Control: no-store` y cabeceras `X-TTS-Cache: hit|miss`, `X-TTS-Provider`, `X-TTS-Failure` y `Server-Timing`. El `immutable` de 24 h actual congelaría una voz equivocada durante un día.
* Precalentamiento: llamadas al endpoint en modo estricto antes de la sesión para llenar caché. No crea assets versionados ni cambia el corpus. Se verifica con reporte de proveedor por clave.

Respuesta directa a la pregunta de caché: la clave por texto+voz+velocidad+proveedor real evita repetir ttsMP3 en una segunda pasada o tras reinicio **solo si** el disco es persistente, la búsqueda acepta únicamente el proveedor canónico y la entrada no fue expulsada. No evita el primer miss. Con Edge 429 no hay entrada que reutilizar: se reintenta la misma voz con backoff acotado y, si agota, se muestra error; no se cambia a Tatyana ni a Google.

### Partes multivoz y composición

`src/components/views/escucha-view.tsx:134-153` une los 24 fragmentos en una sola cadena y llama a `play()` con una voz. `/api/tts` resuelve una voz por petición (`src/app/api/tts/route.ts:347-355`). No hay SSML multi-voz: `node-edge-tts` escapa etiquetas y envía un único elemento de voz.

Para conservar los 4 clips de parte sin assets pregenerados se cierra este contrato:

* `POST /api/tts` acepta `scope: "escucha-v3"` con `segments: [{ id, text, voiceId, speakerId, role }]`, `speed: 1`.
* El servidor sintetiza o reutiliza cada segmento desde caché, composición en orden y devuelve el clip de parte con un manifiesto `[{ segmentId, provider, cache: hit|miss }]`.
* La clave de la parte es el hash de la secuencia ordenada de claves de audio de sus 6 segmentos.
* Un segmento con proveedor distinto del canónico invalida la parte completa. No se publica audio compuesto con manifiesto sucio.

Si no se implementa esta composición, la alternativa es una playlist de 6 fragmentos en vivo por parte. Esa alternativa queda rechazada: el mínimo pasa de 54 a 74 y el estado de «parte oída» se reparte entre 6 clips, con más puntos de fallo.

### Modo estricto y fallo de voz

Hoy los fallbacks están activos: Tatyana cae a Google (`src/app/api/tts/route.ts:412-419`), Dmitry cae a Polly Tatyana y Google (`:430-443`), Google puede caer a z-ai (`:445-459`) y `useTTS` cae a `speechSynthesis` (`src/hooks/use-tts.ts:260-275`). La guarda actual es falsa: `russian` vale `provider !== "zai"` (`:244`) y `voiceIsRussian` se calcula con la voz pedida, no con la real (`src/components/views/escucha-view.tsx:83-88`).

Modo estricto de la rama puntuable `a1-znakomstvo`:

1. Buscar caché canónica por clave. Si existe, reproducir. El proveedor puede estar caído y el clip sigue sirviendo.
2. Si no hay hit, llamar solo al proveedor canónico de la voz declarada. El servidor hace como máximo 3 intentos totales con backoff y jitter. Un 429 de Edge se reintenta con la misma voz; nunca cambia a Tatyana.
3. Si agota, responder `502` con `X-TTS-Failure: VOICE_UNAVAILABLE`, voz solicitada y `clipId`. Sin Google, sin z-ai, sin Yandex y sin navegador.
4. El alumno ve «Voz asignada no disponible; opción bloqueada. Reintentar voz». El botón repite la misma secuencia una vez por clip (`audioRetryCount <= 1`). Si vuelve a fallar, la opción sigue bloqueada, no se revela texto y no se escribe nota.
5. Circuit breaker para Edge tras 429 repetidos: deja de llamar y muestra el mismo error para Dmitry.

La comprobación de `X-TTS-Provider` contra la voz declarada es condición de desbloqueo. No es cosmética. Si el proveedor real no es el esperado, el blob no se reproduce y no entra en caché.

Regla de voces para enunciados y opciones:

* **Sí a la regla**: enunciados Tatyana y opciones parafraseadas pasan por la misma allowlist, el mismo retry de voz, el mismo error visible y la misma prohibición de fallback que Anna. Comparten endpoint, caché y cuota.
* **No a la identidad**: el narrador no es Anna. Anna es `speaker`; los enunciados y las opciones son `narrator`/`option` con `voiceId: tatyana`. Declararlas como Anna falsea la evidencia de las trampas de persona.
* El texto de la paráfrasis no decide la voz. Si una opción citara a Dmitry y se le diera su voz, harían falta 45 clips de Edge y el riesgo de 429 haría inviable la latencia. Se rechaza.
* `speakers` lleva `role`, `voiceId` y proveedor esperado. El validador comprueba los tres roles: `speaker`, `narrator` y `option`.

### Latencia y estados de las 5 opciones

`useTTS` tiene un único `loading`, un único `audioRef` y `play()` resuelve cuando empieza la reproducción (`src/hooks/use-tts.ts:158,161,243`). Eso no sirve para 5 clips. Medir con esa promesa mide el inicio y limpia `playingId` mientras el audio sigue sonando (`src/components/views/escucha-view.tsx:123`).

Estado por clip, guardado por `clipKey`, no global:

`idle | loading | ready | playing | played | error`, con `ttfaMs`, `provider` y `cache` como metadata.

* Medición: `performance.now()` desde el inicio de `fetch("/api/tts")` hasta el evento `canplay`. La duración de reproducción se mide por separado hasta `ended`.
* SLO propuesto: p95 ≤ 2 s en `hit`, ≤ 6 s en frío, timeout 8 s → error visible.
* Presentación por opción: «Cargando…», «Lista 0,84 s» o «Error, reintentar voz». Resumen: «5/5 listas · máx. 1,4 s». Sin `loading` global que borre el estado de otra opción.
* Precarga de las 5 opciones tras `onEnded` del clip de parte, concurrencia 1. En frío, generación bajo clic con indicador.
* `AbortController` ligado a `stop()`: al cambiar de opción, parte, ejercicio, contexto, nivel, salida o desmontar, se aborta la petición, se descarta la escritura en caché y se ignora el `onEnded` tardío.
* `heardParts`, `selected`, `answered` y `firstAttempts` no se tocan al precargar ni al medir latencia. La latencia nunca entra en la nota.

### Reintento de audio frente a intento de nota

`choose()` registra la nota al hacer clic (`src/components/views/escucha-view.tsx:188-196`). Ese cableado debe desaparecer. Tres conceptos separados:

| Concepto | Dónde vive | Qué hace |
| --- | --- | --- |
| `audioRetryCount[clipKey]` | estado de reproducción | Cuenta reintentos de síntesis. Máximo 1 tras el error. No toca nota. |
| `pendingChoice` | estado de reproducción | Opción elegida mientras suena el clip. Aún no es respuesta. |
| `firstAttempts[itemId]` | sesión | Se escribe una sola vez, solo tras `ended` válido y proveedor verificado. |

El reintento de voz llama a `requestClip`/`playClip`, nunca a `recordEscuchaAttempt`. Se reutiliza el token de reproducción de `src/hooks/use-tts.ts:163,175-179,285-294` y se añade un `clipAttemptId` explícito en el callback. Dos reintentos de audio no producen dos intentos de nota. Si un ítem queda sin audio, queda sin responder y la puerta no se abre, aunque haya 8 aciertos.

### Esquema, validador y texto oculto

`contentVersion: 3` con `kind?: "classic" | "part" | "final"`. La ausencia de `kind` se trata como `classic`. A2-B2 no se migran.

Campos nuevos para la rama v3:

* `EscuchaContext.parts`: 4 partes con `id`, `label` y `segmentIds`.
* `EscuchaContext.speakers`: `id`, `displayNameRu`, `role`, `voiceId`, `expectedProvider`.
* `EscuchaSegment.speakerId`: referencia al registro; sin inferencia por nombre.
* `EscuchaOption`: `audioText`, `revealText`, `voiceId`/`role`, `audioKey`. El texto revelado no se envía al DOM antes de responder.
* `EscuchaItem`: `partId?`, `segmentIds` como evidencia, `answerId`, `paraphrase: true`, `audioKey`, `promptAudioId` para F1-F5.

El validador deja de exigir `item.audio === correct.text` y la coincidencia literal de `scripts/check-escucha.mjs:151-157` solo para `kind: "part"|"final"`. En su lugar comprueba evidencia declarada, una sola correcta, 5 opciones, paráfrasis marcada, roles y proveedores canónicos, y claves declaradas. No comprueba archivos, porque no hay assets. La comprobación «último audio más largo que el primero» (`:108-117`) se aplica solo a la rama clásica. Un script separado de precalentamiento verifica las respuestas reales de `/api/tts`.

Texto oculto: el botón de opción muestra solo `1..5` con `aria-label` localizado. El texto ruso de diálogo y opciones aparece después de responder. La práctica accesible no puntuable puede mostrar transcripción antes, no escribe `firstAttempts`, no abre puerta y lleva texto propio. Sin esta vía, un lector de pantalla queda fuera del ejercicio puntuable.

### Documentación

`docs/designs/escucha.md:6,173-180` describe el piloto anterior con 5 preguntas, voz global y texto revelado al terminar. Debe pasar a enmienda del piloto D11 con estado, conteo 9, modo TTS estricto, caché y política de cuota. El total documentado pasa de 96 a 100 ejercicios.

## Objetivos y no objetivos

### Objetivos

1. Convertir `a1-znakomstvo` en 24 turnos repartidos en 4 partes visibles de 6 turnos.
2. Convertir cada parte en un ejercicio con 5 opciones de audio y añadir 5 preguntas finales. Total: 9 ejercicios, 45 opciones y 5 enunciados.
3. Sintetizar en vivo con `/api/tts`, caché de memoria y disco, y modo estricto sin cambio de voz.
4. Fijar voces por registro: Anna/Tatyana, Dmitry/Edge, narrador y opciones/Tatyana.
5. Ocultar el texto ruso del diálogo, enunciados y opciones hasta después de responder.
6. Usar correctas parafraseadas con evidencia declarada; revisar el sentido a mano.
7. Mantener la puerta de 9 respondidos y 8 aciertos de primer intento, sin bloqueo por parte fallida.
8. Separar reintento de audio, repetición de audio y nuevo intento de nota.
9. Medir y mostrar latencia por opción sin perder el estado de la parte.
10. Añadir claves nuevas en `src/lib/i18n.ts` con español primero y espejo en inglés. Las frases rusas no se traducen.
11. Ampliar el validador sin romper A2-B2 y cerrar el presupuesto de caracteres antes de escribir el guion.

### No objetivos

1. No crear rutas ni cambiar `ViewId = "escucha"`.
2. No importar la store global desde Escucha ni escribir en SRS, flashcards, errores, estadísticas, `localStorage` ni `sessionStorage`.
3. No generar ni versionar MP3 como contenido previo a la clase.
4. No cambiar voces ni quitar Google, Maxim o Svetlana de otras vistas. Solo se oculta el selector en este contexto.
5. No usar `speechSynthesis`, z-ai, Yandex ni `tatiana` en la rama puntuable.
6. No aceptar un proveedor distinto del canónico como reintento o fallback.
7. No convertir las 45 opciones en 45 ejercicios puntuables.
8. No mostrar la transcripción rusa antes de responder en la versión puntuable.
9. No migrar A2-B2 al formato v3 en este cambio.
10. No depender de la velocidad global del store. Toda llamada usa `speed: 1`.
11. No registrar nota durante carga, reintento de voz o error de audio.

## Alternativas consideradas

| Alternativa | Resultado | Razón |
| --- | --- | --- |
| MP3 versionados generados antes de clase | Rechazada por el usuario | La decisión vigente es síntesis en vivo. |
| Síntesis en vivo con caché de memoria y disco | Elegida | Mantiene un solo contenido versionado en el corpus; la caché evita repetir llamadas cuando está caliente. |
| Caché solo en memoria | Rechazada | 50 blobs en cliente y 200 en servidor no bastan para 54-78 clips y no sobreviven al reinicio. |
| Caché en disco sin proveedor esperado en la clave | Rechazada | Puede servir Google o Polly como si fuera Tatyana o Dmitry. |
| Buscar cualquier proveedor guardado para una clave | Rechazada | Es el comportamiento actual y rompe la voz fija. La búsqueda solo acepta el proveedor canónico. |
| Fallback Tatyana → Google, Dmitry → Polly → Google | Rechazada | Cambia timbre y fuente; la nota dejaría de medir el diálogo previsto. |
| Parte compuesta en servidor desde segmentos cacheados | Elegida | Permite 4 clips de parte con dos voces y sostiene el mínimo de 54. |
| Playlist de 6 fragmentos en vivo por parte | Rechazada | 74 clips fríos y más pérdidas de estado; el mínimo 54 desaparece. |
| SSML multi-voz en una petición | Rechazada | La ruta envía texto plano y la librería escapa etiquetas. |
| Una sola petición para toda la historia | Rechazada | Una petición admite una sola voz. Anna y Dmitry sonarían igual. |
| Opciones con la voz del hablante citado | Rechazada | 45 clips de Edge y riesgo de 429; la latencia de 5 opciones se vuelve inmanejable. |
| Opciones y enunciados como narrador Tatyana | Elegida | Misma regla estricta, cuota concentrada y manifiesto verificable. |
| Reintento de voz sobre `choose()` | Rechazada | Escribe `firstAttempts` y convierte un fallo de audio en intento de nota. |
| `loading` global de `useTTS` | Rechazada | No sirve para 5 clips y limpia el estado al empezar la reproducción. |
| Respuesta correcta literal | Rechazada | Es el comportamiento actual y contradice la hipótesis. |
| Fallo de parte bloquea finales | Rechazada | Con primer intento inmutable puede hacer imposible 8/9. |

## Decisiones clave y próximos pasos

### Decisiones cerradas

* **D1 — Conteo.** 9 ejercicios: P1-P4 y F1-F5. 45 opciones. Las opciones no se puntúan por separado.
* **D2 — Audio.** `/api/tts` en vivo con caché de memoria y disco. Sin assets MP3 versionados. Cero llamadas externas solo en `cache hit`.
* **D3 — Clips.** Hasta 78 clips declarados; 74 llamadas de proveedor en frío; 54 lecturas en caliente si hay composición. Sin composición, el plan se rechaza.
* **D4 — Caché.** Namespace `escucha-v3-cache-1`, clave con `contentVersion`, voz, rol, texto, velocidad `1`, proveedor esperado y proveedor real. Búsqueda solo canónica. Sin entradas de fallback. Capacidad para 78. In-flight compartido. Disco persistente o precalentamiento obligatorio.
* **D5 — Proveedores.** `tatyana → ttsmp3`, `dmitry → edge`. Prohibidos Google, z-ai, Yandex, `tatiana` y `speechSynthesis` en la rama puntuable. Otras vistas no cambian.
* **D6 — Fallo de voz.** Caché → reintento de la misma voz (máximo 3 intentos de proveedor por petición) → error visible → opción bloqueada → un reintento manual por clip. Sin cambio de voz y sin nota.
* **D7 — Edge 429.** Backoff con jitter, circuit breaker y error visible. Nunca caer a Tatyana ni a Google.
* **D8 — Partes multivoz.** Contrato con `segments[]`, composición ordenada en servidor y manifiesto de proveedores. Clave de parte basada en la secuencia de claves de segmentos.
* **D9 — Puerta.** 9 respondidos y 8 aciertos de primer intento. Un fallo permitido. Un ítem sin responder cierra la puerta.
* **D10 — Secuencia.** Un contexto con 9 ítems. Finales abiertas al responder 4 partes, no al aprobarlas. Sin bloqueo por parte fallida.
* **D11 — Nota.** `firstAttempts` se escribe solo tras `ended` válido y proveedor verificado. `audioRetryCount` y `pendingChoice` viven fuera de la sesión.
* **D12 — Latencia.** Estado por `clipKey`, medición `fetch → canplay`, indicador por opción y resumen de lista. Sin `loading` global. `AbortController` en cada cambio.
* **D13 — Voces y roles.** Anna=`speaker/tatyana`, Dmitry=`speaker/dmitry`, enunciados=`narrator/tatyana`, opciones=`option/tatyana`. Misma regla estricta; identidades distintas. La voz sale del registro, no del texto.
* **D14 — Esquema.** `contentVersion: 3`, `kind?: classic|part|final`, ausencia = `classic`. A2-B2 quedan intactos.
* **D15 — Validador.** Rama v3 sin coincidencia literal y sin comprobación de archivos. Script de presupuesto con límite de 2.500 caracteres/día para ttsMP3 y script de precalentamiento con manifiesto.
* **D16 — Accesibilidad.** Botones 1-5 con nombre accesible, práctica no puntuable con transcripción previa y texto ruso oculto hasta responder en la versión puntuable.
* **D17 — Documento.** Este brief enmienda el piloto D11 de `docs/designs/escucha.md`.

### Próximos pasos

1. Escribir el guion final de 24 turnos, 4 paráfrasis de parte y 5 preguntas finales. Revisar a mano que cada correcta cambie el sentido y cada incorrecta tenga una trampa declarada.
2. Ejecutar el presupuesto de caracteres por proveedor antes de grabar. Si ttsMP3 supera 2.500 caracteres únicos/día incluido el consumo de otras vistas, bloquear el release o cambiar la voz/proveedor en el documento.
3. Definir el contrato de `/api/tts` en modo `scope: "escucha-v3"`: clave de caché, `segments[]`, composición, manifiesto, `no-store` y cabeceras. Verificación: mismo texto y voz repetidos devuelven `X-TTS-Cache: hit` y cero llamadas externas.
4. Implementar caché en disco con namespace nuevo, escritura atómica, in-flight compartido y capacidad para 78. Verificación: segunda pasada sin proveedor; si se borra el disco, se recalcula y se reporta.
5. Implementar modo estricto y desactivar cascadas para esta rama. Verificación: simular fallo de ttsMP3 y 429 de Edge; no se llama a Google/Polly/z-ai/Yandex ni a `speechSynthesis`; la opción queda bloqueada.
6. Separar reintento de audio de nota. Verificación: fallo TTS → retry → éxito deja `firstAttempts` intacto hasta `onEnded` de la opción elegida; dos reintentos no producen dos intentos.
7. Implementar estado por clip y latencia. Verificación: con `/api/tts` retardado y 5 opciones cargando, `heardParts`, `selected`, `answered` y `firstAttempts` no cambian; la UI muestra `n/5` y milisegundos por opción.
8. Actualizar esquema y validador v3. Verificación: `node scripts/check-escucha.mjs` pasa con A1 v3 y A2-B2 `classic`; falla si falta `speakerId`, `voiceId`, `audioText`, `revealText`, `promptAudioId` o si la correcta es copia literal.
9. Precalentar la caché antes de clase y guardar el manifiesto de proveedores. Verificación: los 74 clips fríos quedan con proveedor canónico; las 4 partes se componen sin manifiesto sucio.
10. Añadir claves i18n para carga, lista, latencia, reintento de voz, voz no disponible, sin fallback, parte, pregunta final y nuevo intento. Eliminar «Prueba otra voz» de la rama puntuable.
11. Actualizar `docs/designs/escucha.md` y ejecutar `node scripts/check-escucha.mjs`, `npx.cmd tsc --noEmit -p tsconfig.json`, `npx.cmd eslint src/app/api/tts/route.ts src/hooks/use-tts.ts src/components/views/escucha-view.tsx src/lib/escucha-types.ts src/lib/i18n.ts scripts/check-escucha.mjs` y `npx.cmd next build`.

### Criterio de éxito

El piloto está listo cuando el validador pase con A1 v3 y A2-B2 sin cambios de regla; cuando el presupuesto de ttsMP3 quede por debajo de 2.500 caracteres; cuando la segunda pasada y el reinicio con disco persistente hagan cero llamadas externas; cuando cada clip suene con el proveedor esperado para su voz declarada; cuando no aparezcan Google, z-ai, Yandex ni `speechSynthesis` en la rama puntuable; cuando un fallo de voz deje el ítem sin nota; y cuando 9 respondidos con 8 aciertos abran el contexto siguiente aunque uno de esos aciertos venga después de una parte fallada.
