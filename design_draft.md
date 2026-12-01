# Mejora de Escucha — diálogo por partes con opciones en audio

* **Autor:** Síntesis EGM / Sergio Grata
* **Estado:** Borrador
* **Fecha:** 2026-11-28

--------------------------------------------------------------------------------

## Overview

El piloto se limita a `a1-znakomstvo`, dentro de la vista única `escucha`. El contexto deja de ser cinco frases sueltas y pasa a ser un diálogo continuo de 24 intervenciones, repartido en cuatro partes visibles de seis turnos. Cada parte termina en un ejercicio con cinco opciones reproducidas solo en audio. Después de las cuatro partes aparecen cinco preguntas finales sobre el diálogo completo, con el mismo formato de opciones en audio.

La finalidad es medir comprensión auditiva, no reconocimiento de palabras sueltas. Las respuestas correctas son paráfrasis rusas de lo escuchado. Las incorrectas se parecen a lo escuchado y usan cambios mínimos para que el alumno tenga que apoyarse en el contexto. El texto ruso del diálogo y de las opciones no se muestra hasta después de responder.

El audio se sintetiza en vivo con `/api/tts` en modo estricto. No se generan MP3 versionados antes de la clase. La caché de memoria y disco evita repetir llamadas cuando el clip ya existe. Cada personaje tiene una voz asignada en los datos: Anna usa Tatyana, Dmitry usa Dmitry de Edge, y el narrador y las opciones usan Tatyana. Si la voz asignada falla, se muestra un error y la opción queda bloqueada; no se cambia de voz.

## The Problem

El ejercicio actual de Escucha permite marcar una frase porque contiene una palabra familiar. Las opciones están escritas en pantalla y la correcta repite de forma literal el audio. Eso premia el reconocimiento superficial y no obliga a entender lo dicho.

El formato tampoco sostiene un diálogo. Una sola petición TTS admite una voz, por lo que Anna y Dmitry suenan igual si se unen los 24 turnos en una cadena. Los fallbacks cambian además la voz por Google, Polly o z-ai, y el respaldo del navegador puede sonar en otro idioma. La nota depende entonces del proveedor que estuviera disponible, no de la comprensión.

La compuerta actual solo comprueba aciertos sobre respondidos. Con ocho respuestas correctas de ocho ejercicios respondidos abre el siguiente contexto, aunque falte un ejercicio por responder. Además, la nota se escribe al hacer clic, antes de que termine el audio de la opción. Un reintento de síntesis o una precarga pueden contaminar el primer intento.

La paráfrasis exigida contradice el validador vigente, que pide que la respuesta correcta aparezca literalmente en los fragmentos citados. Sin separar la rama nueva de la rama clásica, el corpus A1 no pasaría las comprobaciones y A2-B2 quedarían expuestos a una regla que no les corresponde.

## Goals

1. Convertir `a1-znakomstvo` en 24 turnos repartidos en cuatro partes visibles de seis turnos.
2. Crear nueve ejercicios puntuables: cuatro de parte y cinco finales. Cada ejercicio tiene cinco opciones; las 45 opciones no se puntúan por separado.
3. Reproducir las opciones solo en audio hasta que el alumno responda. El texto ruso aparece después.
4. Escribir respuestas correctas como paráfrasis rusas con evidencia declarada, e incorrectas con trampas de contexto y cambios mínimos. Revisar el sentido a mano.
5. Asignar voces desde un registro de hablantes: Anna/Tatyana, Dmitry/Dmitry, narrador/Tatyana y opciones/Tatyana. El selector de voz queda oculto en este contexto.
6. Sintetizar en vivo con modo estricto `escucha-v3`, caché de memoria y disco, y cero fallbacks que cambien la voz.
7. Abrir el siguiente contexto solo con nueve ejercicios respondidos y ocho aciertos de primer intento. Un fallo en una parte no bloquea las preguntas finales.
8. Separar reintento de audio, repetición de audio y nuevo intento de nota. La nota se escribe solo tras un `ended` válido y un proveedor verificado.
9. Mantener español primero e inglés en `src/lib/i18n.ts`. Las frases rusas no se traducen.
10. No crear rutas nuevas, no importar la store global desde Escucha y no escribir en `localStorage`, `sessionStorage`, SRS, flashcards, errores ni estadísticas.
11. Dar una vía de práctica accesible no puntuable con transcripción previa, para que un lector de pantalla o una persona sin audífonos pueda participar sin alterar la nota.

## Non-Goals

1. No migrar A2, B1 ni B2 al formato de diálogo en este cambio.
2. No generar ni versionar MP3 como contenido previo a la clase.
3. No quitar Google, Maxim ni Svetlana de las demás vistas. Solo se oculta el selector dentro de este contexto.
4. No aceptar un proveedor distinto del canónico en la rama puntuable.
5. No usar `speechSynthesis`, z-ai, Yandex ni la voz `tatiana` en el ejercicio puntuable.
6. No contar las 45 opciones como 45 respuestas puntuables.
7. No mostrar la transcripción rusa antes de responder en la versión puntuable.
8. No depender de la velocidad global de la store. Toda llamada usa velocidad `1`.
9. No registrar nota durante carga, reintento de voz, precarga de opciones ni error de audio.
10. No añadir servicios de pago ni rutas nuevas.

--------------------------------------------------------------------------------

## Technical Plan (Architecture)

La vista sigue siendo la única superficie de Escucha. No se crea una ruta nueva y no se toca la store global. El cambio se reparte entre el corpus, el endpoint TTS existente, un hook nuevo de audio y la vista.

```text
corpus v3 (a1-znakomstvo)
  ├─ parts[]       4 partes × 6 segmentos
  ├─ speakers[]    id, voiceId, role, expectedProvider
  └─ items[]       4 de parte + 5 finales, 5 opciones cada una
          │
          ▼
EscuchaView  →  useEscuchaAudio  →  POST /api/tts?scope=escucha-v3
          │            │                  ├─ caché memoria/disco (solo canónica)
          │            │                  ├─ proveedor canónico por voz
          │            │                  └─ composición ordenada de segmentos
          │            ▼
          │      clip por clipKey + manifiesto
          │      X-TTS-Cache / X-TTS-Provider / X-TTS-Failure
          ▼
   ended verificado  →  session.firstAttempts  →  feedback y texto revelado
```

### 1. Fuente de datos

`src/lib/escucha-types.ts` pasa a `contentVersion: 3`. La rama antigua se conserva con `kind?: "classic" | "part" | "final"`; si falta `kind`, el ítem es `classic`. A2-B2 siguen compilando sin cambios.

El contexto `a1-znakomstvo` lleva tres bloques nuevos:

* `parts`: cuatro entradas con `id`, etiqueta localizada y los seis `segmentIds` que las forman.
* `speakers`: registro con `id`, `displayNameRu`, `voiceId`, `role` y `expectedProvider`. Los personajes son `anna` y `dmitry`; los roles `narrator` y `option` también se declaran aquí aunque no aparezcan como hablantes del diálogo.
* `segments`: cada intervención guarda `speakerId`, no un nombre libre. La voz se resuelve desde `speakers`, nunca por inferencia del texto.

Los ítems nuevos declaran `partId` o `promptAudioId`, `segmentIds` como evidencia, `paraphrase: true`, `audioKey` y `answerId`. Cada opción guarda `audioText` para sintetizar, `revealText` para mostrar después y `audioKey`. El campo `audio` de la rama clásica no se reutiliza para medir la paráfrasis.

### 2. Endpoint TTS en modo estricto

Se amplía `POST /api/tts` sin crear una ruta nueva. El cuerpo acepta `scope: "escucha-v3"`. Dentro de ese modo:

* Se ignoran las preferencias globales de voz y velocidad; toda petición usa `speed: 1`.
* La voz declarada se traduce a un único proveedor: `tatyana → ttsmp3`, `dmitry → edge`. Quedan prohibidos Google, Yandex, z-ai, la voz `tatiana` y `speechSynthesis`.
* Las cascadas de fallback existentes solo se aplican cuando no está activo este modo. En modo estricto, un fallo agota como máximo tres intentos de la misma voz con backoff acotado y devuelve `502` con `X-TTS-Failure: VOICE_UNAVAILABLE`.
* El cuerpo puede traer `segments[]` con `id`, `text`, `voiceId`, `speakerId` y `role`. El servidor resuelve cada segmento desde caché o proveedor, comprueba su manifiesto y compone el clip de la parte en orden. La clave de la parte es el hash de la secuencia ordenada de claves de sus seis segmentos.
* Un segmento servido por un proveedor distinto del canónico invalida la parte completa. No se publica audio compuesto con manifiesto sucio.
* Las respuestas llevan `Cache-Control: no-store` y las cabeceras `X-TTS-Cache`, `X-TTS-Provider`, `X-TTS-Failure` y `Server-Timing`. El `immutable` de 24 horas actual no se aplica a este modo.

El modo normal de `/api/tts` queda intacto para Dictado, Lectura y las demás vistas.

### 3. Caché de clips

La caché nueva usa el namespace `escucha-v3-cache-1` y no reutiliza entradas anteriores. La clave incluye versión de caché, `contentVersion`, `voiceId`, `role`, texto, velocidad fija `1`, proveedor esperado y proveedor real. En modo estricto, una entrada con proveedor real distinto del canónico cuenta como `miss` y se descarta.

La caché tiene dos capas:

* Memoria del servidor, con sitio garantizado para 78 clips y deduplicación de peticiones en vuelo. Cinco opciones que llegan a la vez comparten una sola llamada.
* Disco local del servidor bajo el namespace indicado, con escritura atómica, comprobación de tipo y tamaño, y lectura preferida antes de llamar al proveedor.

El cliente guarda los blobs en el hook nuevo, también con capacidad para 78 y clave por `clipKey`. Un `cache hit` debe reconstruir `audioInfo` a partir de la cabecera `X-TTS-Provider`; el comportamiento actual deja `audioInfo` en `null` y dispara un error falso.

Si el despliegue es efímero o serverless, la frase «después de reinicio» no es cierta. En ese caso el precalentamiento antes de clase pasa a ser obligatorio y el riesgo queda documentado como open question.

### 4. Hook `useEscuchaAudio`

Se crea `src/hooks/use-escucha-audio.ts` para dejar fuera de `useTTS` las reglas del piloto. Expone una función por `clipKey` y un estado por clip:

`idle | loading | ready | playing | played | error`, con `ttfaMs`, `provider`, `cache` y `audioRetryCount` como datos adjuntos.

Responsabilidades del hook:

* Llamar a `/api/tts` con `scope: "escucha-v3"` y al body que corresponda: texto simple, `segments[]` de parte o enunciado.
* Medir desde el inicio de `fetch` hasta `canplay`. La duración de la reproducción se mide por separado hasta `ended`.
* Verificar `X-TTS-Provider` contra el proveedor canónico antes de reproducir el blob.
* Mantener un token de reproducción por clip. Un `ended` tardío llega después de un `stop()` se ignora.
* Asociar un `AbortController` a cada petición. Cambiar de opción, parte, ejercicio, contexto, nivel, salir o desmontar aborta la petición, descarta la escritura en caché y borra el estado temporal.
* Permitir un reintento manual por clip tras `VOICE_UNAVAILABLE`. El reintento llama al endpoint, nunca a la sesión de notas.
* No importar la store. No usar `speechSynthesis`. No aplicar la velocidad global.

El objetivo de latencia es p95 ≤ 2 s en `hit` y ≤ 6 s en frío, con timeout de 8 s y error visible. No es una puerta de nota.

### 5. Flujo de la vista

`src/components/views/escucha-view.tsx` pasa de una compuerta única a compuertas por fase.

* **Parte:** al entrar, solo se puede reproducir `part-N`. Cuando termina ese clip, se habilitan sus cinco botones de opción y se precargan los clips en concurrencia 1.
* **Elección:** el clic pone `pendingChoice` y reproduce el clip de esa opción. No escribe nota. Cuando termina el clip con proveedor verificado, se registra el primer intento del ejercicio y se muestran texto ruso, respuesta correcta y explicación.
* **Secuencia:** las cuatro partes se responden en orden. Las cinco preguntas finales se abren cuando las cuatro partes están respondidas, no cuando están aprobadas. Un fallo cuenta como intento, pero no bloquea.
* **Finales:** cada pregunta tiene un enunciado en ruso con voz Tatyana. El enunciado termina antes de habilitar sus cinco opciones. El resto del flujo es igual al de las partes.
* **Texto:** los fragmentos y las opciones muestran solo el hablante o el número hasta responder. Después se revela `revealText`. La práctica no puntuable puede mostrar la transcripción desde el inicio, con aviso propio y sin escribir `firstAttempts`.
* **Parada:** cualquier cambio de opción, parte, ejercicio, contexto, nivel, voz global, salida o desmontaje llama a `stop()` del hook y limpia `pendingChoice`. No limpia `heardParts` ni la nota.
* **Selector:** el selector de voz se oculta en este contexto. Las demás vistas conservan Google, Maxim, Tatyana, Dmitry y Svetlana.

### 6. Sesión y puerta

`src/lib/escucha-session.ts` mantiene `firstAttempts` y los contadores. El cambio principal es que `passed` exige dos condiciones: ocho aciertos y nueve ejercicios respondidos. Con ocho de ocho respondidos no abre.

El texto visible dice «9 respondidos y 8 aciertos; permites 1 fallo». No se muestra `8/?`.

Se separan tres acciones que hoy se mezclan:

| Acción | Efecto |
| --- | --- |
| Repetir audio | Solo reproduce de nuevo. No toca nota. |
| Reintentar voz | Solo vuelve a pedir el clip. No toca nota. |
| Nuevo intento | Borra los `firstAttempts` de este contexto en memoria y avisa de que borra la nota. |

Un ítem sin audio válido queda sin responder. La puerta no se abre aunque haya ocho aciertos.

### 7. Validador y presupuesto

`scripts/check-escucha.mjs` mantiene la rama clásica para A2-B2 y añade una rama v3 para `a1-znakomstvo`. La rama v3 comprueba:

* 24 fragmentos, cuatro partes de seis, nueve ítems y cinco opciones únicas por ítem.
* Un solo `answerId`, explicaciones en español e inglés para cada incorrecta, `paraphrase: true` y evidencia declarada por `segmentIds`.
* Registro `speakers` con `role`, `voiceId` y `expectedProvider` válidos; `speakerId` existente en cada segmento.
* Claves de audio declaradas por parte, opción y enunciado. No comprueba archivos, porque no hay assets versionados.
* La regla de longitud creciente se aplica solo a la rama clásica.

Se añade un script de presupuesto que suma caracteres únicos por proveedor y falla si ttsMP3 supera 2.500 caracteres. Se añade un script de precalentamiento que llama al modo estricto y guarda un manifiesto con proveedor real por `clipKey`. Ninguno de los dos crea rutas nuevas.

### 8. Textos de interfaz y documentación

`src/lib/i18n.ts` incorpora las claves nuevas en español primero y con espejo en inglés: parte, pregunta final, opción, escuchar opción, cargando, lista, latencia, reintentar voz, voz no disponible, sin fallback, texto disponible, nuevo intento y error de audio. Se retira «Prueba otra voz» de la rama puntuable.

`docs/designs/escucha.md` pasa a enmienda del piloto D11. Debe reflejar conteo de nueve ejercicios, 100 ejercicios totales, modo TTS estricto, caché, voces por registro y política de cuota. El sitemap conserva la entrada y añade la referencia al diseño final cuando se publique.

### Open Questions

* **Persistencia real del disco:** el servidor actual corre con configuración `output: standalone`. Hay que confirmar que el directorio de caché sobrevive al reinicio en el entorno de despliegue. Si no sobrevive, el precalentamiento es obligatorio antes de cada sesión.
* **Presupuesto de caracteres:** el guion definitivo todavía no está escrito. El límite de 2.500 caracteres únicos para ttsMP3 puede obligar a acortar paráfrasis o a cambiar la asignación de voces antes de implementar.
* **Umbral del circuit breaker:** el número de 429 de Edge que abre el corte y el tiempo de espera se fijan durante la implementación. La regla cerrada es que nunca se cambia a otra voz.

--------------------------------------------------------------------------------

## Alternatives Considered

Las opciones siguientes salen de la sección «Alternativas consideradas» de `concepts_brief.md`. Se conservan aquí con su razón para que una sesión posterior no vuelva a abrirlas sin contexto.

### Opciones seleccionadas

| Opción | Razón de selección |
| --- | --- |
| Síntesis en vivo con caché de memoria y disco | Mantiene un solo contenido versionado en el corpus. Evita repetir llamadas cuando el clip ya está caliente. |
| Parte compuesta en servidor desde segmentos cacheados | Permite cuatro clips de parte con dos voces y sostiene el mínimo de 54 lecturas en caliente. |
| Opciones y enunciados con Tatyana como narrador | Usa la misma regla estricta, concentra la cuota en un proveedor y deja un manifiesto verificable. |

### MP3 versionados generados antes de clase

* **Pros:** coste de ejecución cero y voz revisada antes de publicar.
* **Cons:** obliga a generar y versionar 78 archivos; el usuario rechazó crear assets previos.
* **Reason for Rejection:** la decisión vigente es síntesis en vivo.

### Caché solo en memoria

* **Pros:** implementación pequeña y sin disco.
* **Cons:** 50 blobs en cliente y 200 en servidor no bastan para 54-78 clips; todo se pierde al reiniciar.
* **Reason for Rejection:** no cubre el recorrido completo ni la segunda pasada.

### Caché en disco sin el proveedor esperado en la clave

* **Pros:** menos campos en la clave.
* **Cons:** una entrada de Google o Polly guardada como Tatyana se puede servir como si fuera la voz canónica.
* **Reason for Rejection:** rompe la voz fija y la comprobación de proveedor.

### Buscar cualquier proveedor guardado para una clave

* **Pros:** aprovecha más entradas de caché.
* **Cons:** es el comportamiento actual; un fallback queda permanente.
* **Reason for Rejection:** la búsqueda solo puede aceptar el proveedor canónico.

### Fallback Tatyana → Google, Dmitry → Polly → Google

* **Pros:** el ejercicio sigue aunque falle el proveedor principal.
* **Cons:** cambia timbre y fuente; la nota deja de medir el diálogo previsto.
* **Reason for Rejection:** en la rama puntuable, un cambio de voz es error visible, no sustitución.

### Playlist de seis fragmentos en vivo por parte

* **Pros:** no necesita composición en servidor.
* **Cons:** 74 llamadas frías en lugar de 54; el estado de «parte oída» se reparte entre seis clips.
* **Reason for Rejection:** más llamadas, más puntos de fallo y desaparece el mínimo de 54.

### SSML multi-voz en una petición

* **Pros:** una sola respuesta con dos voces.
* **Cons:** la ruta envía texto plano y `node-edge-tts` escapa las etiquetas; el resultado es un único elemento de voz.
* **Reason for Rejection:** no produce el contraste Anna/Dmitry con la librería instalada.

### Una sola petición para toda la historia

* **Pros:** mínimas peticiones y una sola cadena.
* **Cons:** una petición admite una voz; Anna y Dmitry suenan igual.
* **Reason for Rejection:** contradice la voz fija por personaje.

### Opciones con la voz del hablante citado

* **Pros:** mayor realismo cuando una opción nombra a un personaje.
* **Cons:** 45 clips de Edge y riesgo de 429; la latencia de cinco opciones se vuelve inmanejable.
* **Reason for Rejection:** el coste y la latencia no compensan el realismo.

### Reintento de voz cableado sobre `choose()`

* **Pros:** una sola función para elegir y reintentar.
* **Cons:** escribe `firstAttempts` y convierte un fallo de audio en intento de nota.
* **Reason for Rejection:** el reintento de audio debe vivir fuera de la sesión de notas.

### `loading` global de `useTTS`

* **Pros:** no requiere un hook nuevo.
* **Cons:** no sirve para cinco clips y limpia el estado al empezar la reproducción, no al terminarla.
* **Reason for Rejection:** impide medir latencia por opción y conservar `played`.

### Respuesta correcta literal

* **Pros:** encaja con el validador actual y es fácil de comprobar.
* **Cons:** premia el reconocimiento de una frase oída, justo el problema que se quiere corregir.
* **Reason for Rejection:** contradice la hipótesis de paráfrasis y trampas de contexto.

### Fallo de parte que bloquea las finales

* **Pros:** obliga a aprobar cada parte antes de seguir.
* **Cons:** con primer intento inmutable, un fallo hace imposible llegar a 8/9.
* **Reason for Rejection:** la parte fallada cuenta, pero no bloquea.

--------------------------------------------------------------------------------

## Detailed Implementation Plan

Esta sección no contiene código de implementación. Describe contratos, archivos y comprobaciones. La decisión de interfaz que faltaba se cierra aquí: el modo práctica accesible se activa con un interruptor visible en el bloque de la historia, con aviso permanente de que no escribe nota.

### Target Files to Create/Modify

#### 1. `src/hooks/use-escucha-audio.ts` (Create)

* **Type / Scope:** Hook de React, estado de audio por clip.
* **Proposed Changes:** Crear el hook elegido en el plan técnico. Debe ofrecer operaciones para pedir un clip simple, un clip de parte con `segments[]`, un enunciado, precargar las cinco opciones, reintentar una voz y detener toda reproducción. El estado se guarda por `clipKey` con `idle | loading | ready | playing | played | error`, `ttfaMs`, `provider`, `cache` y `audioRetryCount`. Toda petición usa `scope: "escucha-v3"` y velocidad `1`. El hook verifica `X-TTS-Provider`, mide hasta `canplay` y hasta `ended`, usa un token por reproducción y un `AbortController` por petición. No importa la store ni usa `speechSynthesis`. Su capacidad de caché en cliente es de 78 blobs.
* **Rationale:** Aísla las reglas del piloto del hook global `useTTS`, que sirve a las demás vistas y no puede manejar cinco clips independientes ni modo estricto.

#### 2. `src/app/api/tts/route.ts` (Modify)

* **Type / Scope:** Ruta existente `POST /api/tts`.
* **Proposed Changes:** Añadir la rama `scope: "escucha-v3"` sin crear otra ruta. En esa rama se desactivan todos los fallbacks, se fija `speed: 1`, se mapean `tatyana → ttsmp3` y `dmitry → edge`, se acepta `segments[]` para composición ordenada y se devuelve el manifiesto de proveedores. Se implementa caché de memoria y disco bajo `.escucha-cache/escucha-v3-cache-1`, con clave que incluye proveedor esperado y real, escritura atómica y deduplicación de peticiones en vuelo. Las respuestas llevan `Cache-Control: no-store`, `X-TTS-Cache`, `X-TTS-Provider`, `X-TTS-Failure` y `Server-Timing`. Un fallo agota tres intentos de la misma voz y devuelve `502` con `VOICE_UNAVAILABLE`. La rama normal queda intacta.
* **Rationale:** Es el punto único donde se puede garantizar la voz canónica, la composición multivoz y la política de cuota. El directorio de caché se crea en tiempo de ejecución y no se versiona.

#### 3. `src/lib/escucha-types.ts` (Modify)

* **Type / Scope:** Contrato del corpus.
* **Proposed Changes:** Subir `ESCUCHA_CONTENT_VERSION` a `3`. Añadir `kind?: "classic" | "part" | "final"` a `EscuchaItem`; campos opcionales `partId`, `promptAudioId`, `paraphrase`, `audioKey` y `segmentIds` ampliados. Ampliar `EscuchaOption` con `audioText`, `revealText`, `role`, `voiceId` y `audioKey`, manteniendo `text` para la rama clásica. Sustituir el campo libre `speaker` de `EscuchaSegment` por `speakerId`, manteniendo compatibilidad con la rama clásica si hace falta. Añadir `EscuchaSpeaker`, `EscuchaPart` y `EscuchaRole`. `EscuchaContext` gana `parts?` y `speakers?`.
* **Rationale:** Separa formalmente el formato viejo del nuevo y permite que A2-B2 sigan compilando sin migración.

#### 4. `src/lib/escucha-corpus-types.ts` (Modify)

* **Type / Scope:** Helpers de construcción del corpus.
* **Proposed Changes:** Conservar `makeItem`, `opt`, `src` y `txt` para la rama clásica. Añadir helpers para construir hablantes, partes, opciones v3, ítems de parte y ítems finales. Estos helpers calculan métricas sobre `audioText`, exigen que `answerId` exista y marcan `paraphrase: true`. No infieren voces por nombre.
* **Rationale:** Evita que el corpus repita claves y deja comprobaciones centralizadas para el validador.

#### 5. `src/lib/escucha-corpus-a1.ts` (Modify)

* **Type / Scope:** Corpus del piloto.
* **Proposed Changes:** Sustituir el contenido actual de `a1-znakomstvo` por: registro de hablantes y roles, 24 segmentos en cuatro partes de seis, cuatro ítems `part` y cinco ítems `final` con cinco opciones cada uno. Las opciones llevan texto para sintetizar y texto para revelar. La correcta es paráfrasis; las incorrectas declaran trampa y explicación en español e inglés. Los enunciados finales declaran `promptAudioId` con voz Tatyana. La procedencia sigue marcada como adaptada, no oficial.
* **Rationale:** Es el contenido que materializa el cambio y sirve de ejemplo para futuros contextos.

#### 6. `src/lib/escucha-session.ts` (Modify)

* **Type / Scope:** Progreso en memoria.
* **Proposed Changes:** `getEscuchaContextStats` debe exigir `answered === total` además del 80 %. Añadir una operación para borrar solo los `firstAttempts` de un contexto al pulsar «Nuevo intento». No añadir persistencia. Mantener `recordEscuchaAttempt` como escritura única del primer intento.
* **Rationale:** Cierra el caso de ocho aciertos con ocho respondidos que hoy abre el contexto, y separa el nuevo intento de la repetición de audio.

#### 7. `src/components/views/escucha-view.tsx` (Modify)

* **Type / Scope:** Vista existente de Escucha.
* **Proposed Changes:** Sustituir el uso de `useTTS` por `useEscuchaAudio`. Mostrar cuatro partes con su audio compuesto; cada parte habilita cinco botones numerados solo después de `ended`. Precargar opciones en concurrencia 1. Registrar `pendingChoice` al clic y llamar a `recordEscuchaAttempt` solo cuando termine el clip elegido con proveedor verificado. Mostrar texto ruso y explicación después de responder. Abrir las cinco finales cuando las cuatro partes estén respondidas. Ocultar el selector de voz en este contexto. Añadir el interruptor «Modo práctica» con aviso de que no cuenta nota; en ese modo se muestra la transcripción antes de responder y no se escribe sesión. Llamar a `stop()` al cambiar de opción, parte, ejercicio, contexto, nivel, salida o desmontar.
* **Rationale:** Es la superficie donde se aplican las compuertas por fase, la revelación posterior y la separación entre audio y nota.

#### 8. `src/lib/i18n.ts` (Modify)

* **Type / Scope:** Diccionario de interfaz.
* **Proposed Changes:** Añadir claves nuevas en español primero y espejo en inglés para parte, pregunta final, opción, escuchar opción, cargando, lista, latencia, reintentar voz, voz no disponible, sin fallback, texto disponible, nuevo intento, modo práctica y aviso de modo práctica. Retirar de la rama puntuable el texto «Prueba otra voz».
* **Rationale:** Mantiene la regla de español primero e inglés en el mismo archivo, sin traducir frases rusas.

#### 9. `scripts/escucha-loader.mjs` (Create)

* **Type / Scope:** Utilidad de scripts.
* **Proposed Changes:** Extraer de `scripts/check-escucha.mjs` la función que transpila módulos TypeScript con el compilador instalado y resuelve imports relativos. Exportarla para los tres scripts siguientes. No toca la store ni escribe archivos.
* **Rationale:** Evita tres copias de la misma lógica de carga entre validación, presupuesto y precalentamiento.

#### 10. `scripts/check-escucha.mjs` (Modify)

* **Type / Scope:** Validador reproducible.
* **Proposed Changes:** Importar el loader nuevo. Subir la aserción de versión a `3`. Mantener intacta la rama clásica. Añadir la rama v3 con comprobaciones de 24 segmentos, cuatro partes de seis, nueve ítems, cinco opciones únicas, una sola correcta, explicaciones en ambos idiomas, `paraphrase: true`, evidencia por `segmentIds`, roles y proveedores canónicos, y claves de audio declaradas. Eliminar para la rama v3 la exigencia de coincidencia literal y la regla de longitud creciente. Comprobar que `passed` requiere nueve respondidos y ocho aciertos.
* **Rationale:** Impide que el contenido nuevo incumpla el contrato sin romper A2-B2.

#### 11. `scripts/check-escucha-budget.mjs` (Create)

* **Type / Scope:** Script de presupuesto de cuota.
* **Proposed Changes:** Cargar el corpus con el loader, separar caracteres únicos por proveedor canónico y fallar si ttsMP3 supera 2.500 caracteres. Imprimir el desglose por rol: doce fragmentos de Anna, 45 opciones y cinco enunciados como Tatyana; doce fragmentos de Dmitry como Edge.
* **Rationale:** Cierra el riesgo de cuota antes de escribir o grabar contenido, no después.

#### 12. `scripts/preheat-escucha.mjs` (Create)

* **Type / Scope:** Script de precalentamiento de caché.
* **Proposed Changes:** Cargar el corpus con el loader, recorrer los 74 clips fríos en modo estricto contra un servidor en ejecución y guardar un manifiesto con `clipKey`, proveedor real y estado de caché. Fallar si aparece un proveedor distinto del canónico. No crear assets versionados ni nueva ruta.
* **Rationale:** Hace verificable la afirmación de que la segunda pasada no llama a proveedores, y deja constancia si el disco es efímero.

#### 13. `package.json` (Modify)

* **Type / Scope:** Scripts de desarrollo.
* **Proposed Changes:** Añadir `check:escucha`, `check:escucha-budget` y `preheat:escucha` apuntando a los tres scripts. No cambiar dependencias.
* **Rationale:** Hace repetibles las tres comprobaciones sin depender de comandos memorizados.

#### 14. `docs/designs/escucha.md` (Modify)

* **Type / Scope:** RFC vigente.
* **Proposed Changes:** Convertir la sección del piloto en enmienda D11 con estado, conteo de nueve ejercicios y 100 totales, modo TTS estricto, caché, voces por registro, política de cuota y práctica accesible. Actualizar la lista de decisiones para que no contradiga el diseño final.
* **Rationale:** El documento actual describe cinco preguntas, voz global y texto revelado al terminar la historia; esa descripción deja de ser cierta.

#### 15. `docs/designs/SITEMAP.md` (Modify)

* **Type / Scope:** Índice de documentos de diseño.
* **Proposed Changes:** Añadir la entrada del diseño final con fecha, estado, componentes y descripción. Mantener la entrada de `escucha.md`.
* **Rationale:** Deja localizable el nuevo diseño junto al RFC anterior.

### Archivos que NO se modifican

* `src/hooks/use-tts.ts`: sigue sirviendo a Dictado, Lectura y las demás vistas. El modo estricto vive en el hook nuevo.
* `src/lib/escucha-corpus.ts`: el catálogo agrega contextos sin conocer los campos nuevos.
* `src/app/page.tsx`: la vista `escucha` ya está cableada; no se crea ruta ni `ViewId`.
* `src/lib/store.ts`: no se añaden claves ni se cambia la voz por defecto global.
* `src/components/shared/voice-selector.tsx`: solo se oculta su uso dentro de `EscuchaView`.
* Dependencias de TTS: no se añade ni se sustituye ningún paquete.

### Verification Plan

* **Compilación:** `npx.cmd tsc --noEmit -p tsconfig.json`.
* **Lint:** `npx.cmd eslint src/hooks/use-escucha-audio.ts src/app/api/tts/route.ts src/lib/escucha-types.ts src/lib/escucha-corpus-types.ts src/lib/escucha-corpus-a1.ts src/lib/escucha-session.ts src/components/views/escucha-view.tsx src/lib/i18n.ts scripts/escucha-loader.mjs scripts/check-escucha.mjs scripts/check-escucha-budget.mjs scripts/preheat-escucha.mjs`.
* **Corpus:** `node scripts/check-escucha.mjs` debe pass con A1 v3 y A2-B2 clásicos sin cambios de regla.
* **Presupuesto:** `node scripts/check-escucha-budget.mjs` debe imprimir menos de 2.500 caracteres únicos para ttsMP3.
* **Build:** `npx.cmd next build`.
* **Smoke de caché:** repetir una parte y cinco opciones; la segunda respuesta debe traer `X-TTS-Cache: hit` y no registrar llamadas al proveedor.
* **Smoke de voz:** forzar fallo de ttsMP3 y 429 de Edge; la respuesta debe ser `502 VOICE_UNAVAILABLE`, sin Google, Polly, z-ai, Yandex ni `speechSynthesis`. La opción queda bloqueada y `firstAttempts` no cambia.
* **Smoke de nota:** reproducir y elegir una opción incorrecta, repetir audio y reintentar voz; debe existir un solo `firstAttempts` para ese ítem.
* **Smoke de compuerta:** responder ocho aciertos de ocho ítems; el contexto siguiente no se abre. Responder todos con ocho aciertos; sí se abre. Fallar una parte; las finales siguen disponibles.
* **Smoke de texto:** antes de responder, el DOM no contiene `revealText` ni el texto de los fragmentos. Después de responder, aparecen texto ruso, correcta y explicación ES/EN.
* **Smoke de accesibilidad:** los cinco botones se anuncian como «Opción 1, escuchar» y así sucesivamente; tabulación y Enter funcionan; el interruptor de modo práctica muestra aviso visible y no escribe nota.
