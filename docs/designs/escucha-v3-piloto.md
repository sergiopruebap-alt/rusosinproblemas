# Mejora de Escucha — historia continua con paráfrasis en audio

* **Autor:** Sergio Grata / Síntesis EGM
* **Estado:** Implementado y verificado el 2026-11-29. Comprobaciones de corpus, presupuesto, tipos, lint y build correctas; recorrido completo de 18 ejercicios, compuerta 18/15, 12 finales en pantalla, modo práctica y bloqueo por fallo de voz verificados en navegador con Edge.
* **Fecha:** 2026-11-28 (implementación 2026-11-29)

--------------------------------------------------------------------------------

## Overview

El piloto se limita a `a1-tertrad`, dentro de la vista única `escucha`. El contexto deja de ser cinco frases sueltas y pasa a ser un historia continua de 48 intervenciones —como una sola historia continua—, repartido en seis partes visibles de ocho turnos. Cada parte termina en una pausa con una instrucción breve y cinco opciones reproducidas solo en audio; la pausa no formula pregunta. Después de las seis partes aparecen 12 preguntas finales sobre el historia completa, con el mismo formato de opciones en audio.

La finalidad es medir comprensión auditiva, no reconocimiento de palabras sueltas. En las pausas, la correcta parafrasea el bloque recién oído. En las finales, la correcta parafrasea información repartida por toda la historia. Las incorrectas usan términos parecidos en sonido o sentido, cambios de caso, negaciones y contradicciones mínimas. El texto ruso de la historia y de las opciones no se muestra hasta después de responder.

El audio se sintetiza en vivo con `/api/tts` en modo estricto. No se generan MP3 versionados antes de la clase. La caché de memoria y disco evita repetir llamadas cuando el clip ya existe. Todas las voces salen de Microsoft Edge: Anna, María, narrador y opciones usan Svetlana, y Dmitry usa Dmitry. Así no hay cuota diaria. Si la voz asignada falla, se muestra un error y la opción queda bloqueada; no se cambia de voz.

## The Problem

El ejercicio actual de Escucha permite marcar una frase porque contiene una palabra familiar. Las opciones están escritas en pantalla y la correcta repite de forma literal el audio. Eso premia el reconocimiento superficial y no obliga a entender lo dicho.

El formato tampoco sostiene una historia. Una sola petición TTS admite una voz, por lo que Anna y Dmitry suenan igual si se unen los 48 turnos en una cadena. Los fallbacks cambian además la voz por Google, Polly o z-ai, y el respaldo del navegador puede sonar en otro idioma. La nota depende entonces del proveedor que estuviera disponible, no de la comprensión.

La compuerta actual solo comprueba aciertos sobre respondidos. Con ocho respuestas correctas de ocho ejercicios respondidos abre el siguiente contexto, aunque falte un ejercicio por responder. Además, la nota se escribe al hacer clic, antes de que termine el audio de la opción. Un reintento de síntesis o una precarga pueden contaminar el primer intento.

La paráfrasis exigida contradice el validador vigente, que pide que la respuesta correcta aparezca literalmente en los fragmentos citados. Sin separar la rama nueva de la rama clásica, el corpus A1 no pasaría las comprobaciones y A2-B2 quedarían expuestos a una regla que no les corresponde.

## Goals

1. Convertir `a1-tertrad` en 48 intervenciones de audio repartidas en seis partes visibles de ocho turnos, sin fragmentación artificial.
2. Crear 18 ejercicios puntuables: seis pausas de paráfrasis sin pregunta y 12 preguntas finales. Cada ejercicio tiene cinco opciones; las 90 opciones no se puntúan por separado.
3. Reproducir las opciones solo en audio hasta que el alumno responda. El texto ruso aparece después.
4. Escribir respuestas correctas como paráfrasis rusas con evidencia declarada, e incorrectas con trampas de contexto y cambios mínimos. Revisar el sentido a mano.
5. Asignar voces desde un registro de hablantes: Anna/Svetlana, Dmitry/Dmitry, narrador/Svetlana y opciones/Svetlana. El selector de voz queda oculto en este contexto.
6. Sintetizar en vivo con modo estricto `escucha-v3`, caché de memoria y disco, y cero fallbacks que cambien la voz.
7. Abrir el siguiente contexto solo con 18 ejercicios respondidos y 15 aciertos de primer intento. Un fallo en una parte no bloquea las preguntas finales.
8. Separar reintento de audio, repetición de audio y nuevo intento de nota. La nota se escribe solo tras un `ended` válido y un proveedor verificado.
9. Mantener español primero e inglés en `src/lib/i18n.ts`. Las frases rusas no se traducen.
10. No crear rutas nuevas, no importar la store global desde Escucha y no escribir en `localStorage`, `sessionStorage`, SRS, flashcards, errores ni estadísticas.
11. Dar una vía de práctica accesible no puntuable con transcripción previa, para que un lector de pantalla o una persona sin audífonos pueda participar sin alterar la nota.
12. Ampliar a 6.000 caracteres únicos el presupuesto de ttsMP3 para sostener las 48 intervenciones y las 90 opciones parafraseadas sin cambiar de proveedor.

## Non-Goals

1. No migrar A2, B1 ni B2 al formato de diálogo en este cambio.
2. No generar ni versionar MP3 como contenido previo a la clase.
3. No quitar Google, Maxim ni Svetlana de las demás vistas. Solo se oculta el selector dentro de este contexto.
4. No aceptar un proveedor distinto del canónico en la rama puntuable.
5. No usar `speechSynthesis`, z-ai, Yandex ni la voz `tatiana` en el ejercicio puntuable.
6. No contar las 90 opciones como 45 respuestas puntuables.
7. No mostrar la transcripción rusa antes de responder en la versión puntuable.
8. No depender de la velocidad global de la store. Toda llamada usa velocidad `1`.
9. No registrar nota durante carga, reintento de voz, precarga de opciones ni error de audio.
10. No añadir servicios de pago ni rutas nuevas.

## Open Questions

* **Persistencia real del disco:** el directorio `.escucha-cache/escucha-v3-cache-3` se crea en ejecución y está excluido de Git. Hay que confirmar que sobrevive al reinicio en el entorno de despliegue; si no sobrevive, `npm run preheat:escucha` pasa a ser obligatorio antes de cada sesión.
* **Presupuesto de caracteres:** resuelto por decisión del usuario. El guion definitivo usa 5.363 caracteres únicos para ttsMP3, por debajo del límite ampliado a 6.000; `node scripts/check-escucha-budget.mjs` lo comprueba.
* **Umbral del circuit breaker:** resuelto en la implementación: dos respuestas 429 de Edge abren el corte durante 15 segundos. La regla cerrada sigue siendo que nunca se cambia a otra voz.

## Critical User Journeys (CUJs)

### CUJ 1: Escuchar una parte y responder

* **Given**: `a1-tertrad` usa el esquema v3, tiene seis partes, el modo TTS es estricto y todavía no hay nota para esa parte.
* **When**: el alumno pulsa el audio de la parte 1, espera a que termine, reproduce una o varias opciones y pulsa «Confirmar respuesta» cuando decide su respuesta final.
* **Then**: los cinco botones se habilitan solo al `ended` de la parte; cada clic en una opción reproduce su clip sin escribir nota y marca esa opción como «Listo» al terminar; solo «Confirmar respuesta» escribe la nota una sola vez y revela el texto ruso, la correcta y la explicación; `heardParts` queda marcado.

### CUJ 2: Completar el contexto y abrir el siguiente

* **Given**: el contexto tiene 18 ítems y una parte puede haber fallado.
* **When**: el alumno responde los 18 ítems con 15 aciertos.
* **Then**: el contexto siguiente se abre; el mensaje dice «18 respondidos y 15 aciertos; permites 3 fallos»; con 17 respondidos y 15 aciertos el siguiente sigue cerrado; un fallo de parte no impide acceder a las finales.

### CUJ 3: Fallo de la voz asignada

* **Given**: ttsMP3 devuelve error o Edge devuelve 429.
* **When**: se pide un clip de parte, opción o enunciado.
* **Then**: un `cache hit` canónico se reproduce sin llamar al proveedor; si no hay hit, se reintenta solo la voz asignada hasta tres veces; si agota, la respuesta es `502 VOICE_UNAVAILABLE`, la opción queda bloqueada, no se usa Google/Polly/z-ai/Yandex ni `speechSynthesis`, y no se escribe nota.

### CUJ 4: Modo práctica accesible

* **Given**: el alumno usa lector de pantalla o no tiene audífonos.
* **When**: activa el interruptor «Modo práctica» en el bloque de la historia.
* **Then**: la transcripción rusa se muestra antes de responder, queda visible el aviso de que la nota no cuenta, no se escribe `firstAttempts` y no se abre el siguiente contexto.

### CUJ 5: Cambio de actividad con audio en curso

* **Given**: suena un clip de parte, opción o enunciado.
* **When**: el alumno cambia de opción, parte, ejercicio, contexto o nivel, cambia la voz global, sale de la vista o se desmonta el componente.
* **Then**: `stop()` aborta la petición y el audio, se ignora el `ended` tardío, se limpia `pendingChoice`, y se conservan `heardParts` y la nota ya registrada.

## Technical Plan (Architecture)

La vista sigue siendo la única superficie de Escucha. No se crea una ruta nueva y no se toca la store global. El cambio se reparte entre el corpus, el endpoint TTS existente, un hook nuevo de audio y la vista.

```text
corpus v3 (a1-tertrad)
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

El contexto `a1-tertrad` lleva tres bloques nuevos:

* `parts`: seis entradas con `id`, etiqueta localizada y los ocho `segmentIds` que las forman.
* `speakers`: registro con `id`, `displayNameRu`, `voiceId`, `role` y `expectedProvider`. Los personajes son `anna` y `dmitry`; los roles `narrator` y `option` también se declaran aquí aunque no aparezcan como hablantes de la historia.
* `segments`: cada intervención guarda `speakerId`, no un nombre libre. La voz se resuelve desde `speakers`, nunca por inferencia del texto.

Los ítems nuevos declaran `partId` o `promptAudioId`, `segmentIds` como evidencia, `paraphrase: true`, `audioKey` y `answerId`. Cada opción guarda `audioText` para sintetizar, `revealText` para mostrar después y `audioKey`. El campo `audio` de la rama clásica no se reutiliza para medir la paráfrasis.

### 2. Endpoint TTS en modo estricto

Se amplía `POST /api/tts` sin crear una ruta nueva. El cuerpo acepta `scope: "escucha-v3"`. Dentro de ese modo:

* Se ignoran las preferencias globales de voz y velocidad; toda petición usa `speed: 1`.
* La voz declarada se traduce a un único proveedor: `svetlana → edge`, `dmitry → edge`. Quedan prohibidos Google, Yandex, z-ai, ttsMP3, la voz `tatiana` y `speechSynthesis`.
* Las cascadas de fallback existentes solo se aplican cuando no está activo este modo. En modo estricto, un fallo agota como máximo tres intentos de la misma voz con backoff acotado y devuelve `502` con `X-TTS-Failure: VOICE_UNAVAILABLE`. Las síntesis Edge se serializan con un intervalo mínimo de 3 segundos —el servicio limita ráfagas aunque no tenga cuota diaria— y un 429 aumenta el intervalo hasta 10 segundos.
* El cuerpo puede traer `segments[]` con `id`, `text`, `voiceId`, `speakerId` y `role`. El servidor resuelve cada segmento desde caché o proveedor, comprueba su manifiesto y compone el clip de la parte en orden. La clave de la parte es el hash de su `clipKey`, la versión de contenido y la secuencia ordenada de sus ocho segmentos.
* Un segmento servido por un proveedor distinto del canónico invalida la parte completa. No se publica audio compuesto con manifiesto sucio.
* Las respuestas llevan `Cache-Control: no-store` y las cabeceras `X-TTS-Cache`, `X-TTS-Provider`, `X-TTS-Failure` y `Server-Timing`. El `immutable` de 24 horas actual no se aplica a este modo.

El modo normal de `/api/tts` queda intacto para Dictado, Lectura y las demás vistas.

### 3. Caché de clips

La caché nueva usa el namespace `escucha-v3-cache-3` y no reutiliza entradas anteriores. La clave incluye versión de caché, `contentVersion`, `clipKey`, `voiceId`, `role`, texto, velocidad fija `1` y proveedor esperado. El proveedor real se comprueba al leer: una entrada distinta del canónico cuenta como `miss` y se descarta.

La caché tiene dos capas:

* Memoria del servidor, con sitio garantizado para 156 clips y deduplicación de peticiones en vuelo. Cinco opciones que llegan a la vez comparten una sola llamada.
* Disco local del servidor bajo `.escucha-cache/escucha-v3-cache-3`, con escritura atómica, comprobación de tipo y tamaño, y lectura preferida antes de llamar al proveedor.

El cliente guarda los blobs en el hook nuevo, también con capacidad para 90 y clave por `clipKey`. Un `cache hit` reconstruye el proveedor y el manifiesto desde las cabeceras `X-TTS-Provider` y `X-TTS-Manifest` y los verifica contra el proveedor canónico antes de reproducir; un hit con otro proveedor se descarta y vuelve a pedirse.

Si el despliegue es efímero o serverless, la frase «después de reinicio» no es cierta. En ese caso el precalentamiento antes de clase pasa a ser obligatorio y el riesgo queda documentado en `Open Questions`.

### 4. Hook `useEscuchaAudio`

Se crea `src/hooks/use-escucha-audio.ts` para dejar fuera de `useTTS` las reglas del piloto. Expone una función por `clipKey` y un estado por clip:

`idle | loading | ready | playing | played | error`, con `ttfaMs`, `provider`, `cache` y `audioRetryCount` como datos adjuntos.

Responsabilidades del hook:

* Llamar a `/api/tts` con `scope: "escucha-v3"` y al body que corresponda: texto simple, `segments[]` de parte o enunciado.
* Medir desde el inicio de `fetch` hasta `canplay`. La duración de la reproducción se mide por separado hasta `ended`.
* Verificar `X-TTS-Provider` contra el proveedor canónico antes de reproducir el blob.
* Mantener un token de reproducción por clip. Un `ended` tardío que llega después de un `stop()` se ignora.
* Asociar un `AbortController` a cada petición. Cambiar de opción, parte, ejercicio, contexto, nivel, salir o desmontar aborta la petición, descarta la escritura en caché y borra el estado temporal.
* Permitir un reintento manual por clip tras `VOICE_UNAVAILABLE`. El reintento llama al endpoint, nunca a la sesión de notas.
* No importar la store. No usar `speechSynthesis`. No aplicar la velocidad global.

El objetivo de latencia es p95 ≤ 2 s en `hit` y ≤ 6 s en frío, con timeout de 8 s y error visible. No es una puerta de nota.

### 5. Flujo de la vista

`src/components/views/escucha-view.tsx` pasa de una compuerta única a compuertas por fase.

* **Parte:** al entrar, solo se puede reproducir `part-N`. Cuando termina ese clip, se habilitan sus cinco botones de opción y se precargan los clips en concurrencia 1.
* **Elección:** el clic pone `pendingChoice`, reproduce el clip de esa opción y deja los botones bloqueados hasta el `ended`. No escribe nota. Al terminar, la opción queda marcada como «Listo» y aparece «Confirmar respuesta»; se pueden escuchar otras opciones y la última escuchada pasa a ser la candidata. Solo «Confirmar respuesta» registra el primer intento del ejercicio y muestra texto ruso, respuesta correcta y explicación.
* **Secuencia:** las seis partes se responden en orden. Las 12 preguntas finales se abren cuando las seis partes están respondidas, no cuando están aprobadas. Un fallo cuenta como intento, pero no bloquea.
* **Finales:** cada pregunta tiene un enunciado en ruso con voz Svetlana. El enunciado termina antes de habilitar sus cinco opciones. El resto del flujo es igual al de las partes.
* **Texto:** los fragmentos y las opciones muestran solo el hablante o el número hasta responder. Después se revela `revealText`. En modo práctica se muestra la transcripción desde el inicio y no se escribe `firstAttempts`.
* **Parada:** cualquier cambio de opción, parte, ejercicio, contexto, nivel, voz global, salida o desmontaje llama a `stop()` del hook y limpia `pendingChoice`. No limpia `heardParts` ni la nota.
* **Selector:** el selector de voz se oculta en este contexto. Las demás vistas conservan Google, Maxim, Tatyana, Dmitry y Svetlana.

### 6. Sesión y puerta

`src/lib/escucha-session.ts` mantiene `firstAttempts` y los contadores. El cambio principal es que `passed` exige dos condiciones: 15 aciertos y 18 ejercicios respondidos. Con ocho de ocho respondidos no abre.

El texto visible dice «18 respondidos y 15 aciertos; permites 3 fallos». No se muestra `8/?`.

Se separan tres acciones que hoy se mezclan:

| Acción | Efecto |
| --- | --- |
| Repetir audio | Solo reproduce de nuevo. No toca nota. |
| Reintentar voz | Solo vuelve a pedir el clip. No toca nota. |
| Nuevo intento | Borra los `firstAttempts` de este contexto en memoria y avisa de que borra la nota. |

Un ítem sin audio válido queda sin responder. La puerta no se abre aunque haya 15 aciertos.

### 7. Validador y presupuesto

`scripts/check-escucha.mjs` valida la rama v3 de todos los contextos con `parts` (inicialmente solo `a1-tertrad`; desde la ampliación, los 35 contextos del catálogo). La rama v3 comprueba:

* Exactamente 48 intervenciones, seis partes de ocho, 18 ítems y cinco opciones únicas por ítem. Las pausas no contienen signos de interrogación en `prompt`; las finales sí.
* Un solo `answerId`, explicaciones en español e inglés para cada incorrecta, `paraphrase: true` y evidencia declarada por `segmentIds`.
* Registro `speakers` con `role`, `voiceId` y `expectedProvider` válidos; `speakerId` existente en cada segmento.
* Claves de audio declaradas por parte, opción y enunciado. No comprueba archivos, porque no hay assets versionados.
* La regla de longitud creciente se aplica a las medias de paráfrasis correctas de los cuatro niveles: A1 < A2 < B1 < B2.

Se añade un script de presupuesto que suma caracteres únicos por proveedor y falla si aparece texto fuera de Edge. Se añade un script de precalentamiento que llama al modo estricto y guarda un manifiesto con proveedor real por `clipKey`. Ninguno de los dos crea rutas nuevas.

### 8. Textos de interfaz y documentación

`src/lib/i18n.ts` incorpora las claves nuevas en español primero y con espejo en inglés: parte, pregunta final, opción, escuchar opción, cargando, lista, latencia, reintentar voz, voz no disponible, sin fallback, texto disponible, nuevo intento, modo práctica y aviso de modo práctica. Se retira «Prueba otra voz» de la rama puntuable.

`docs/designs/escucha.md` pasa a enmienda del piloto D11. Refleja 18 ejercicios por contexto, 630 ejercicios totales, modo TTS estricto, caché, voces por registro y política de cuota. El sitemap conserva la entrada y añade la referencia al diseño final.

## Alternatives Considered

Las opciones siguientes salen de la sección «Alternativas consideradas» de `concepts_brief.md`. Se conservan aquí con su razón para que una sesión posterior no vuelva a abrirlas sin contexto.

### Opciones seleccionadas

| Opción | Razón de selección |
| --- | --- |
| Síntesis en vivo con caché de memoria y disco | Mantiene un solo contenido versionado en el corpus. Evita repetir llamadas cuando el clip ya está caliente. |
| Parte compuesta en servidor desde segmentos cacheados | Permite seis clips de parte con dos voces y sostiene el mínimo de 108 lecturas en caliente. |
| Opciones y enunciados con Svetlana como narrador | Usa la misma regla estricta, mantiene todo el audio en Edge sin cuota diaria y deja un manifiesto verificable. |

### MP3 versionados generados antes de clase

* **Pros:** coste de ejecución cero y voz revisada antes de publicar.
* **Cons:** obliga a generar y versionar 90 archivos; el usuario rechazó crear assets previos.
* **Reason for Rejection:** la decisión vigente es síntesis en vivo.

### Caché solo en memoria

* **Pros:** implementación pequeña y sin disco.
* **Cons:** 140 blobs en cliente y 140 en servidor no bastan para 108-156 clips; todo se pierde al reiniciar.
* **Reason for Rejection:** no cubre el recorrido completo ni la segunda pasada.

### Caché en disco sin el proveedor esperado en la clave

* **Pros:** menos campos en la clave.
* **Cons:** una entrada de Google o Polly guardada como Tatyana se puede servir como si fuera la voz canónica.
* **Reason for Rejection:** rompe la voz fija y la comprobación de proveedor.

### Buscar cualquier proveedor guardado para una clave

* **Pros:** aprovecha más entradas de caché.
* **Cons:** es el comportamiento actual; un fallback queda permanente.
* **Reason for Rejection:** la búsqueda solo puede aceptar el proveedor canónico.

### Fallback en la rama normal, prohibido en v3

* **Pros:** el ejercicio sigue aunque falle el proveedor principal.
* **Cons:** cambia timbre y fuente; la nota deja de medir la historia previsto.
* **Reason for Rejection:** en la rama puntuable, un cambio de voz es error visible, no sustitución.

### Playlist de ocho fragmentos en vivo por parte

* **Pros:** no necesita composición en servidor.
* **Cons:** 156 llamadas frías en lugar de 108; el estado de «parte oída» se reparte entre ocho clips.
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
* **Cons:** con primer intento inmutable, un fallo hace imposible llegar a 15/18.
* **Reason for Rejection:** la parte fallada cuenta, pero no bloquea.

## Non-Functional Requirements

### Performance & Latency

* p95 ≤ 2 s en `cache hit` y ≤ 6 s en frío; timeout de 8 s con error visible.
* Precarga de cinco opciones en concurrencia 1 y deduplicación de peticiones en vuelo.
* El indicador de latencia no entra en la nota. `pendingChoice` no se registra durante carga ni medición.

### Cost & Quota

* Recorrido frío: 156 solicitudes, 149 de texto con Svetlana/Edge y 7 con Dmitry/Edge; las seis partes se componen desde esos segmentos. No hay límite diario de caracteres.
* Recorrido caliente: 108 lecturas de partes, enunciados y opciones; hasta 156 si se reproducen también las 48 intervenciones sueltas.
* Precalentamiento obligatorio si el disco de caché no es persistente.

### Security & Privacy

* No hay datos personales. No se escriben claves nuevas en la store ni en almacenamiento del navegador.
* El endpoint estricto no acepta claves de API nuevas y no expone secretos al cliente.
* Los archivos de caché contienen solo audio sintético con nombre por `clipKey`.

### Rollout & Rollback

* El cambio queda limitado a `a1-tertrad` mediante `contentVersion: 3` y `kind`.
* A2-B2 conservan la rama `classic` y no requieren migración: el progreso es solo de sesión.
* El parámetro `scope: "escucha-v3"` aísla el modo estricto; las demás llamadas a `/api/tts` mantienen su comportamiento.
* Rollback: revertir el corpus del piloto y dejar el modo estricto sin uso. No hay datos persistentes que limpiar.

### Accessibility

* Botones numerados con nombre accesible «Opción 1, escuchar» y estados no dependientes solo de color.
* Tabulación y Enter para reproducir y elegir; foco guiado al feedback.
* Modo práctica con transcripción previa y aviso visible, separado de la nota.

## Additional Resources

* [concepts_brief.md](../concepts_brief.md) — brief de ideación con decisiones D1-D17 y alternativas originales.
* [escucha.md](./escucha.md) — RFC vigente que este diseño enmienda en el piloto D11.
* [SITEMAP.md](./SITEMAP.md) — índice de documentos de diseño.
* `src/lib/i18n.ts` — espejo de etiquetas ES/EN.
* `src/app/api/tts/route.ts` y `src/hooks/use-escucha-audio.ts` — implementación del modo estricto y del reproductor por clip. `src/hooks/use-tts.ts` sigue sirviendo a la rama clásica y a las demás vistas.

## Future Improvements

* Llevar el formato de historia por partes a A2, B1 y B2 después de validar el piloto.
* Añadir más personajes al registro `speakers` sin tocar la vista.
* Revisar la persistencia de progreso entre sesiones solo si el usuario lo pide; hoy está excluida.

--------------------------------------------------------------------------------

## Detailed Implementation Plan

Esta sección no contiene código de implementación. Describe contratos, archivos y comprobaciones. La activación del modo práctica queda confirmada: un interruptor visible en el bloque de la historia, con aviso permanente de que no escribe nota.

### Target Files to Create/Modify

#### 1. `src/hooks/use-escucha-audio.ts` (Create)

* **Type / Scope:** Hook de React, estado de audio por clip.
* **Proposed Changes:** Crear el hook elegido en el plan técnico. Debe ofrecer operaciones para pedir un clip simple, un clip de parte con `segments[]`, un enunciado, precargar las cinco opciones, reintentar una voz y detener toda reproducción. El estado se guarda por `clipKey` con `idle | loading | ready | playing | played | error`, `ttfaMs`, `provider`, `cache` y `audioRetryCount`. Toda petición usa `scope: "escucha-v3"` y velocidad `1`. El hook verifica `X-TTS-Provider`, mide hasta `canplay` y hasta `ended`, usa un token por reproducción y un `AbortController` por petición. No importa la store ni usa `speechSynthesis`. Su capacidad de caché en cliente es de 140 blobs.
* **Rationale:** Aísla las reglas del piloto del hook global `useTTS`, que sirve a las demás vistas y no puede manejar cinco clips independientes ni modo estricto.

#### 2. `src/app/api/tts/route.ts` (Modify)

* **Type / Scope:** Ruta existente `POST /api/tts`.
* **Proposed Changes:** Añadir la rama `scope: "escucha-v3"` sin crear otra ruta. En esa rama se desactivan todos los fallbacks, se fija `speed: 1`, se mapean `svetlana → edge` y `dmitry → edge`, se acepta `segments[]` para composición ordenada y se devuelve el manifiesto de proveedores. Se implementa caché de memoria y disco bajo `.escucha-cache/escucha-v3-cache-3`, con clave que incluye proveedor esperado y real, escritura atómica y deduplicación de peticiones en vuelo. Las respuestas llevan `Cache-Control: no-store`, `X-TTS-Cache`, `X-TTS-Provider`, `X-TTS-Failure` y `Server-Timing`. Un fallo agota tres intentos de la misma voz y devuelve `502` con `VOICE_UNAVAILABLE`. La rama normal queda intacta.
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
* **Proposed Changes:** Sustituir el contenido actual de `a1-tertrad` por: registro de hablantes y roles, 48 segmentos en seis partes de ocho, seis ítems `part` sin pregunta y 12 ítems `final` con cinco opciones cada uno. Las opciones llevan texto para sintetizar y texto para revelar. La correcta es paráfrasis; las incorrectas declaran trampa y explicación en español e inglés. Los enunciados finales declaran `promptAudioId` con voz Svetlana. La procedencia sigue marcada como adaptada, no oficial.
* **Rationale:** Es el contenido que materializa el cambio y sirve de ejemplo para futuros contextos.

#### 6. `src/lib/escucha-session.ts` (Modify)

* **Type / Scope:** Progreso en memoria.
* **Proposed Changes:** `getEscuchaContextStats` debe exigir `answered === total` además del 80 %. Añadir una operación para borrar solo los `firstAttempts` de un contexto al pulsar «Nuevo intento». No añadir persistencia. Mantener `recordEscuchaAttempt` como escritura única del primer intento.
* **Rationale:** Cierra el caso de 15 aciertos con ocho respondidos que hoy abre el contexto, y separa el nuevo intento de la repetición de audio.

#### 7. `src/components/views/escucha-view.tsx` (Modify)

* **Type / Scope:** Vista existente de Escucha.
* **Proposed Changes:** Sustituir el uso de `useTTS` por `useEscuchaAudio`. Mostrar seis partes con su audio compuesto; cada parte habilita cinco botones numerados solo después de `ended`. Precargar opciones en concurrencia 1. Registrar `pendingChoice` al clic y llamar a `recordEscuchaAttempt` solo cuando termine el clip elegido con proveedor verificado. Mostrar texto ruso y explicación después de responder. Abrir las cinco finales cuando las seis partes estén respondidas. Ocultar el selector de voz en este contexto. Añadir el interruptor «Modo práctica» con aviso de que no cuenta nota; en ese modo se muestra la transcripción antes de responder y no se escribe sesión. Llamar a `stop()` al cambiar de opción, parte, ejercicio, contexto, nivel, salida o desmontar.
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
* **Proposed Changes:** Importar el loader nuevo. Subir la aserción de versión a `3`. Mantener intacta la rama clásica. Añadir la rama v3 con comprobaciones de 48 segmentos, seis partes de ocho, cobertura única de cada intervención, 18 ítems, cinco opciones únicas, una sola correcta, explicaciones en ambos idiomas, `paraphrase: true`, evidencia por `segmentIds`, roles y proveedores canónicos, y claves de audio declaradas. Las pausas no pueden formular pregunta y sus opciones deben pertenecer a su parte; las finales sí deben formular pregunta. Eliminar para la rama v3 la exigencia de coincidencia literal y la regla de longitud creciente. Comprobar que `passed` requiere 18 respondidos y 15 aciertos.
* **Rationale:** Impide que el contenido nuevo incumpla el contrato sin romper A2-B2.

#### 11. `scripts/check-escucha-budget.mjs` (Create)

* **Type / Scope:** Script de presupuesto de cuota.
* **Proposed Changes:** Cargar el corpus con el loader, separar caracteres únicos por proveedor canónico y fallar si ttsMP3 supera 6.000 caracteres. Imprimir el desglose por rol: 35 fragmentos con Svetlana, 90 opciones y 12 enunciados como Svetlana; 13 fragmentos de Dmitry. Todo sale por Edge.
* **Rationale:** Cierra el riesgo de cuota antes de escribir o grabar contenido, no después.

#### 12. `scripts/preheat-escucha.mjs` (Create)

* **Type / Scope:** Script de precalentamiento de caché.
* **Proposed Changes:** Cargar el corpus con el loader, recorrer las 156 solicitudes del piloto (48 segmentos, 6 partes, 12 enunciados y 90 opciones) en modo estricto contra un servidor en ejecución y guardar un manifiesto en `.escucha-cache/escucha-v3-cache-3/manifest.json` con `clipKey`, proveedor real y estado de caché. Fallar si aparece un proveedor distinto del canónico. No crear assets versionados ni nueva ruta.
* **Rationale:** Hace verificable la afirmación de que la segunda pasada no llama a proveedores, y deja constancia si el disco es efímero.

#### 13. `package.json` (Modify)

* **Type / Scope:** Scripts de desarrollo.
* **Proposed Changes:** Añadir `check:escucha`, `check:escucha-budget` y `preheat:escucha` apuntando a los tres scripts. No cambiar dependencias.
* **Rationale:** Hace repetibles las tres comprobaciones sin depender de comandos memorizados.

#### 14. `docs/designs/escucha.md` (Modify)

* **Type / Scope:** RFC vigente.
* **Proposed Changes:** Convertir la sección del piloto en enmienda D11 con estado, conteo de 18 ejercicios y 100 totales, modo TTS estricto, caché, voces por registro, política de cuota y práctica accesible. Actualizar la lista de decisiones para que no contradiga el diseño final.
* **Rationale:** El documento anterior describía cinco preguntas, voz global y texto revelado al terminar la historia; esa descripción deja de ser cierta.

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
* **Corpus:** `node scripts/check-escucha.mjs` debe pasar con A1 v3 y A2-B2 clásicos sin cambios de regla.
* **Presupuesto:** `node scripts/check-escucha-budget.mjs` debe imprimir menos de 6.000 caracteres únicos para ttsMP3.
* **Build:** `npx.cmd next build`.
* **Smoke de caché:** repetir una parte y cinco opciones; la segunda respuesta debe traer `X-TTS-Cache: hit` y no registrar llamadas al proveedor.
* **Smoke de voz:** forzar fallo de ttsMP3 y 429 de Edge; la respuesta debe ser `502 VOICE_UNAVAILABLE`, sin Google, Polly, z-ai, Yandex ni `speechSynthesis`. La opción queda bloqueada y `firstAttempts` no cambia.
* **Smoke de nota:** reproducir y elegir una opción incorrecta, repetir audio y reintentar voz; debe existir un solo `firstAttempts` para ese ítem.
* **Smoke de compuerta:** responder 17 ítems con 15 aciertos; el contexto siguiente no se abre. Responder los 18 con 15 aciertos; sí se abre. Fallar una parte; las finales siguen disponibles.
* **Smoke de texto:** antes de responder, el DOM no contiene `revealText` ni el texto de los fragmentos. Después de responder, aparecen texto ruso, correcta y explicación ES/EN.
* **Smoke de accesibilidad:** los cinco botones se anuncian como «Opción 1, escuchar» y así sucesivamente; tabulación y Enter funcionan; el interruptor de modo práctica muestra aviso visible y no escribe nota.

### Resultados de verificación (2026-11-29)

* `node scripts/check-escucha.mjs`: `Escucha OK: 12 contextos, 109 ejercicios, v3=48 fragmentos/6 partes de 8/18 ejercicios/90 opciones, A1=8 A2=15 B1=20 B2=23 palabras media`. El validador exige 48 intervenciones, seis partes de ocho que cubren cada intervención una sola vez, 126 clips declarados, ausencia de `?` en las pausas y la compuerta `18 → 15`.
* `node scripts/check-escucha-budget.mjs`: ttsMP3 0/6000 caracteres únicos (0 textos); Edge 5610 caracteres únicos en 150 textos. El narrador asume 31 de las 48 intervenciones y los personajes quedan en 17 diálogos breves; el texto ruso se presenta en un único bloque continuo de 48 fragmentos, sin transcripciones separadas por parte.
* `npx.cmd tsc --noEmit -p tsconfig.json`, ESLint scoped a Escucha/TTS/scripts y `npx.cmd next build`: correctos. La compilación standalone requirió copiar `.next/static` y `public` a `.next/standalone`.
* Interfaz: las partes se muestran en lista vertical con el audio de la parte actual y sus opciones justo debajo; cada tarjeta conserva solo su número de fragmentos. El texto ruso se ha unificado en un único bloque «Relato completo · texto continuo» que respeta el orden de las 48 intervenciones. La narración consecutiva se compone en párrafos de prosa justificada y cada intervención de personaje se imprime en su propia línea, con el nombre en columna fija alineada a la derecha; así el relato se lee como un texto compuesto y no como una lista de frases sueltas. En modo normal el bloque aparece vacío hasta la primera respuesta confirmada y crece con las partes respondidas; en modo práctica muestra el relato completo desde el inicio. «Confirmar respuesta» solo se habilita dentro de la opción ya escuchada; el avance es manual con «Siguiente» en modo calificado y «Continuar» en modo práctica. El selector global de voz queda fuera del bloque de la historia.
* `node scripts/preheat-escucha.mjs http://127.0.0.1:3100` con la antigua namespace `escucha-v3-cache-2`: 43/156 clips y 113 fallos externos de ttsMP3 por cuota agotada. Tras migrar a `escucha-v3-cache-3` y a Edge, la primera pasada completa terminó en `156 correctos, 0 hits, 156 misses, 0 fallos`. Importante: el servidor standalone hace `process.chdir(__dirname)`, por lo que la caché de audio vive en `.next/standalone/.escucha-cache/escucha-v3-cache-3`; `next build` la borra, así que el preheat debe ejecutarse siempre después de la compilación final.
* Smoke de UI en `node .next/standalone/server.js`: la vista muestra `RESPONDIDAS 0/18` y `ACIERTOS 0/18`, seis partes de ocho fragmentos y ningún texto ruso en el DOM antes de responder. Al activar «Modo práctica» aparece un solo bloque abierto con 14 párrafos de narración justificada y 17 líneas de diálogo con el nombre en columna fija, sin transcripciones por parte. El recorrido real audio de la parte 1 → opción 3 → «Confirmar respuesta» → «Siguiente» terminó en `RESPONDIDAS 1/18 ACIERTOS 1/18`: el texto ruso siguió oculto hasta la confirmación, el bloque reveló solo los 8 fragmentos de la parte, el feedback apareció sin avanzar solo y «Siguiente» abrió la parte 2 de forma manual. No hubo errores en consola.
* Durante el recorrido completo se detectó y corrigió un bloqueo real: la tarjeta de pregunta final se ocultaba hasta que el enunciado estuviera oído, pero el único botón para oírlo estaba dentro de esa tarjeta. Ahora las finales se renderizan siempre y muestran «Escuchar»; las opciones siguen cerradas hasta el `ended` del enunciado.
* Recorrido completo en navegador: las seis partes se respondieron con audio real → opción → «Confirmar respuesta» → «Siguiente», sin avance automático. Las doce finales aparecieron como «PREGUNTA FINAL 1…12 · EJERCICIO 7…18 DE 18» —incluidas `f10`, `f11` y `f12` en pantalla— y cada una abrió sus opciones solo después del `ended` de su enunciado. El recorrido terminó en `RESPONDIDAS 18/18 ACIERTOS 18/18`, «Contexto superado 100 %» y los botones «Siguiente contexto», «Repetir contexto» y «Nuevo intento».
* Compuerta en el límite: un segundo recorrido con tres fallos terminó en `RESPONDIDAS 18/18 ACIERTOS 15/18`, «Contexto superado 83 % · 18 respondidas y 15 aciertos; permites 3 fallos». Con 17 respondidas y 15 aciertos el contexto siguiente permanece cerrado, según la regla validada por `check-escucha.mjs`.
* Modo práctica verificado en navegador: aviso «Muestra la transcripción antes de responder. No cuenta nota.», relato completo de 48 fragmentos visible desde el inicio, opciones abiertas sin escuchar el enunciado, feedback inmediato, botón «Continuar» —nunca «Siguiente»— y progreso inalterado en `0/18` tras responder. `confirmV3` solo llama a `recordEscuchaAttempt` cuando `!practiceMode`, así que no se escribe `firstAttempts`.
* Bloqueo por fallo de voz verificado con el corpus nuevo: al interceptar `/api/tts` para `a1-tertrad-p1-opt-a`, la petición llegó con `voiceId: "svetlana"` y `expectedProvider: ["edge"]`, la opción quedó deshabilitada con el mensaje «No se pudo sintetizar la voz asignada» y el botón «Reintentar voz», y el progreso siguió en `0/18`. Al habilitar el endpoint, «Reintentar voz» repitió la misma voz y el mismo proveedor, desbloqueó la opción y no escribió nota. No se invocaron otros proveedores ni `speechSynthesis`.
* Enmienda de UX del 2026-11-30: el relato se revela y queda abierto solo con las partes acertadas —ya no hay que desplegar «8 Fragmentos»—; un fallo deja esa parte oculta. En las finales la lista de las seis partes se retira, pero el relato pasa a estar completo para poder localizar respuestas. Cada final muestra su enunciado en ruso con la traducción al español debajo. Al acertar una final se resaltan en el relato los fragmentos declarados en `segmentIds`; al avanzar a la siguiente pregunta el resaltado se limpia, y un fallo nunca resalta. El resaltado también se limpia al cambiar de contexto, nivel, modo práctica o intento. El rótulo del bloque pasa a «Relato · texto continuo» porque durante las partes puede contener menos de 48 fragmentos.
* Después del smoke se añadió el par de sonido parecido `в музее` / `у музея` en la final 5 y se declararon tipos de trampa distintos entre las 12 finales (`lugar`, `persona`, `tiempo`, `caso`, `direccion`, `numero`, `negacion`, `palabra`). El validador y el presupuesto se recalcularon (5610 caracteres en Edge); la opción modificada no se pudo volver a sintetizar por la cuota. Después se reescribió el guion para que el narrador sostenga la historia y los diálogos sean breves, y se unificó la transcripción en un solo bloque; el presupuesto volvió a calcularse con el texto nuevo.
* Negativos de API verificados en el piloto anterior: `voiceId: "tatiana"` → 400 `invalid voiceId`; `contentVersion: 2` → 400 `Unsupported contentVersion`; petición sin `clipKey` → 400 `clipKey is required`.

### Ampliación a los cuatro niveles (2026-11-30)

El formato del piloto se aplicó a todo el corpus. Los contextos clásicos se ampliaron conservando su tema original y se añadieron relatos nuevos inspirados en *Дорога в Россию* 1–3 y *Спутник*, siempre como adaptaciones originales citadas en `source`. Estado final:

| Nivel | Contextos | Ejercicios | Palabras media | Temas de los relatos |
|---|---:|---:|---:|---|
| A1 | 7 | 126 | 8 | libreta, tienda, camino, biblioteca, cosmos, ciudad, regalo |
| A2 | 8 | 144 | 14 | universidad, correos, café, deporte, familia, fiesta, libro, mudanza |
| B1 | 10 | 180 | 20 | piso, policlínica, tren, teatro, viaje, exámenes, internet, reforma, vecinos, parque |
| B2 | 10 | 180 | 26 | hospital, trabajo, ciudad, Chejov, universidad, Urales, música, Suiza, San Petersburgo, cosmos |

Total: **35 contextos y 630 ejercicios**. `Тетрадь у метро` permanece en A1 como modelo; ningún contexto clásico sigue expuesto en el catálogo. Cada contexto repite la estructura verificada: 48 intervenciones, 6 partes de 8, 18 ejercicios, 90 opciones, 12 finales y 126 claves de audio declaradas.

Se introduce `src/lib/escucha-v3-builder.ts` para derivar todos los identificadores, clips y métricas desde una especificación de datos; `src/lib/escucha-v3-contexts/` contiene un archivo por contexto. El catálogo `escucha-corpus.ts` conserva el piloto original y agrega los 34 contextos generados. `check-escucha.mjs` valida ahora **todos** los contextos con `parts` (antes solo validaba el id literal `a1-tertrad`), exige los recuentos 7/8/10/10 por nivel y mantiene la progresión estricta de palabras medias. `check-escucha-budget.mjs` suma los textos únicos de los 35 contextos. `preheat-escucha.mjs` acepta un segundo argumento opcional con el `id` de un contexto para generaciones por tanda y escribe un manifiesto por contexto además del general.

* `node scripts/check-escucha.mjs`: `Escucha OK: 35 contextos, 630 ejercicios, v3=48 fragmentos/6 partes de 8/18 ejercicios/90 opciones, A1=9 A2=14 B1=20 B2=26 palabras media`.
* `node scripts/check-escucha-budget.mjs`: ttsMP3 0/6000 caracteres únicos (0 textos); Edge 236742 caracteres únicos en 5168 textos. Todo el audio sigue saliendo de Edge.
* Smoke de UI en el servidor standalone: A1 muestra 7 contextos, A2 8, B1 10 y B2 10; cada nivel abre solo su primer contexto y encadena el resto mediante `requires`. Sin errores de render.
* El preheat completo son 5460 clips (35 × 156). Como `next build` borra `.next/standalone`, debe ejecutarse siempre después de la compilación final; si ya hay caché generada, se respalda `.next/standalone/.escucha-cache` antes de compilar y se restaura después para no repetir clips.
* Corrección de audio en frío detectada en B1: una parte reúne ocho fragmentos que Edge sintetiza en serie con al menos 3 s entre ellos, así que sin caché tarda ≈43 s. El cliente abortaba a los 8 s y dejaba el botón en «Cargando…» sin mensaje. Ahora `useEscuchaAudio` usa 30 s para un clip suelto y 90 s para una parte, y un aborto por timeout marca `VOICE_UNAVAILABLE` para mostrar «Reintentar voz» sin cambiar de proveedor ni escribir nota. Smoke en B1 `b1-kvartira`: la parte 2 sin caché reprodujo 30,4 s de audio, terminó con `ended` y habilitó las cinco opciones; progreso 1/18, sin errores de consola.

--------------------------------------------------------------------------------

*Drafted with EGM*
