# Escucha — práctica de comprensión auditiva A1–B2

* **Autor:** Sergio Grata
* **Fecha:** 2026-11-28
* **Modo:** RFC
* **Estado:** implementado y validado el 2026-11-28; enmendado el 2026-11-29 por el piloto v3 (D11). Las decisiones pendientes del brainstorm quedaron resueltas en «Implementación»; este documento es la referencia vigente de Escucha, con [escucha-v3-piloto.md](./escucha-v3-piloto.md) como diseño detallado del piloto.

## Visión general

«Escucha» era una sección vacía: `src/app/page.tsx` mostraba `BlankSectionView` y el menú la marcaba como borrador. Ahora es práctica de comprensión auditiva dentro del mismo `ViewId = "escucha"`, sin rutas nuevas: niveles A1, A2, B1 y B2; audio con botón manual y repeticiones; cinco opciones parecidas por ejercicio; feedback inmediato que explica la trampa; contextos de 5 a 13 ejercicios con etiqueta visible; desbloqueo al 80 % del bloque; progreso solo durante la sesión; sin store nuevo ni clave `localStorage` nueva. Las fuentes están adaptadas con crédito y las voces rusas son gratuitas.

La revisión inicial encontró nueve bloqueadores. El usuario cerró la dirección y luego se implementaron: umbral del 80 % por contexto con tabla por tamaño, etiqueta de contexto visible, voz rusa y audio terminado antes de responder, adaptación de fuentes con crédito, una sola vista y corpus validado para los cuatro niveles.

Este documento sustituye al anterior `concepts_brief.md` solo en lo que se refiere a Escucha. No cambia la regla vigente de Dictado. El análisis posterior describe el estado anterior y sirve como historial de las decisiones, no como estado actual.

## Ajustes decididos con el usuario

* Cinco opciones por ejercicio, con trampas de cambio mínimo y de comprensión; explicación inmediata de por qué cada opción es incorrecta.
* Umbral del 80 % del bloque: 4 aciertos de 5 y 11 de 13. Falta fijar si se cuenta el primer intento, el mejor intento o todos.
* Audio solo con botón y repeticiones libres. La voz debe ser rusa y la respuesta se abre solo cuando termina el audio. Se buscan voces rusas gratuitas masculinas o adicionales; sin servicios de pago.
* Fuentes adaptadas, no copiadas: lecciones de la app, capítulos de Sputnik y Дорога в Россию y material de internet, con crédito de inspiración y etiqueta de contenido no oficial.
* Cada ejercicio muestra una etiqueta de contexto («En la tienda», «En la universidad») sin numerar bloques. Se usa una sola vista de escucha.
* Progresión por palabras, extensión y vocabulario dentro de cada nivel y entre niveles; los últimos ejercicios de A1 piden audios mucho más largos que los primeros.
* Progreso solo en memoria durante la sesión, sin store ni clave nueva. Falta decidir si se reinicia al salir de la vista o al recargar.

## Análisis

### Estado real del proyecto

* La sección ya existe como id: `ViewId` incluye `"escucha"` (`src/app/page.tsx:121`), el menú la muestra (`:185`) y la única sustitución necesaria está en `:868`. La navegación es estado local de una sola página (`src/app/page.tsx:196-197`), no rutas.
* `BlankSectionView` es compartido por Escucha, Lectura y Flashcard (`src/components/views/blank-section-view.tsx:34-76`). No hay que modificarlo: hay que crear `src/components/views/escucha-view.tsx` y cambiar solo la rama `view === "escucha"`.
* Ya existe otro juego de escucha en `game-listening` (`src/app/page.tsx:170,885`). Tiene corpus propio (`src/lib/book1-data.ts`, `src/lib/book2-data.ts`, `src/lib/combined-exercises.ts`), reproduce audio automáticamente después de 350 ms (`src/components/games/listening-game.tsx:49-61`) y escribe en `gameStats` y `mistakes` (`:71-86`). No sirve como base sin cambios: contradice la regla de audio manual y crearía escritura en stores globales.
* Los documentos actuales dicen que Escucha sigue en borrador (`docs/designs/dictado.md:7`, `docs/designs/SITEMAP.md:6-9`). Habrá que actualizarlos o el estado visible será falso.
* El corpus existente no encaja: `ListeningTask` tiene 2 o 4 opciones, respuesta por índice y explicación solo en español (`src/lib/book1-data.ts:26-44,46-167`; `src/lib/book2-data.ts:35+`). Los bancos TRKI usan 3 opciones (`src/lib/trki-a1-listening-bank.ts:33`) y traen procedencia de examen. Ninguno tiene nivel Escucha, id de bloque, tipo de trampa ni métricas de dificultad.

### Riesgos y casos límite que aparecen primero

**Progresión y desbloqueo.** Falta una regla única. «Como Dictado» significa cadena fija por texto y puerta entre niveles; «bloques que comparten vocabulario o contexto» significa un grafo con varias aristas. Para un grafo hay que definir bloque inicial, vecinos declarados o calculados, sentido de las aristas, ciclos, empates, acceso desde cada bloque y qué pasa si un bloque se aprueba después con menos nota. Sin eso, un alumno puede terminar un bloque y no ver nada nuevo. La similitud se puede defender por motivos pedagógicos, pero sería una decisión nueva que sustituye el RFC de Dictado, no algo que se hereda al decir «igual que Dictado».

**Fórmula del 80 %.** El usuario fijó el umbral en 80 % del bloque: bastan 4 de 5 y 11 de 13. Falta fijar si se cuenta el primer intento, el mejor intento o todos; si una respuesta sin contestar cuenta como fallo; si las repeticiones cuentan; y si el audio inválido anula el intento. Conviene publicar una tabla de aciertos exigidos por tamaño de bloque y probarla con casos fijos.

**Duración del progreso.** La app desmonta la vista al cambiar de `view` (`src/app/page.tsx:867-870`). Si el progreso vive en `useState` dentro de `EscuchaView`, se pierde al salir, cambiar de nivel o recargar. Si vive en estado del padre, sobrevive a la navegación pero no a la recarga. `sessionStorage` sobreviviría a la recarga, pero es una clave nueva y hay que decidir si está permitida. Reutilizar la clave de Dictado mezclaría esquemas distintos. Hay que llamar a este estado «progreso de la sesión de la vista» y decir exactamente cuándo se reinicia.

**Audio válido y timing.** `useTTS` puede caer a un proveedor con voz china: marca `russian: provider !== "zai"` (`src/hooks/use-tts.ts:210`) y el servidor puede terminar en z-ai (`src/app/api/tts/route.ts:251-295`). El navegador también puede usar una voz no rusa (`:226-241`). Dictado ya trata `!info.russian` como audio inválido (`src/components/views/dictado-view.tsx:1400-1417`). Sin la misma guarda, un alumno podría responder contra una pronunciación incorrecta. Además, `play()` termina cuando empieza la reproducción, no cuando acaba (`src/hooks/use-tts.ts:201-211`), así que hoy se puede pulsar play y responder 100 ms después. Para una prueba de escucha hay que exigir voz rusa y reproducción terminada antes de permitir la respuesta.

**Las trampas pueden depender demasiado del TTS.** Los contrastes de dirección, tiempo, número, negación y persona solo funcionan si se oyen. El acento, la entonación y los turnos de una historia no son fiables con TTS, sobre todo si el usuario cambia voz y velocidad globales (`src/hooks/use-tts.ts:149-154`). Un contraste que solo se distingue por acento debe descartarse. Conviene usar frases como «в магазин» frente a «в магазине», «купил» frente a «купила», «не был» frente a «был», y revisar el audio de cada ítem antes de publicarlo. «Diálogos naturales» debe significar guion con registro adulto natural, no grabación humana.

**Feedback inmediato.** El componente compartido `AnswerFeedback` oculta la explicación si `showTranslations` está false (`src/components/games/_shared.tsx:230-238`), y el valor por defecto es false (`src/lib/store.ts:241`). Reutilizarlo sin cambios incumple la exigencia de explicación inmediata. Hay que mostrar la explicación siempre, con texto propio o con `FeedbackBar` (`src/components/views/chapter-practice-view.tsx:272-288`), y no depender del interruptor global de traducciones.

**Cinco opciones es un problema de contenido, no de interfaz.** No hay generador de distractores ni clasificación de trampas en el código. Generarlas de forma automática puede producir dos respuestas correctas, ruso antinatural o trampas que no aparecen en el audio. Cada opción incorrecta debe tener un tipo declarado y una explicación concreta de por qué es incorrecta. Una explicación genérica como «las demás no encajan» ya aparece en algunos bancos (`src/lib/trki-b2-listening-practice-extra.ts:14-15`) y no cumple la exigencia.

**Contexto visible.** El usuario eligió mostrar una etiqueta de contexto en cada ejercicio, sin numerar bloques. Queda comprobar que la etiqueta no se convierta en una tarjeta de bloque y que se acompañe de señales observables: mismos personajes, vocabulario repetido, una referencia a un ejercicio anterior y un aviso sencillo de por qué se abrió algo nuevo.

**Orden por longitud.** La longitud no mide por sí sola la dificultad de escuchar. Un diálogo corto con negación en pasado puede ser más difícil que un texto largo. La agrupación por contexto y el orden por longitud también pueden pelearse: en un mismo bloque de «tienda» puede haber los ítems más fáciles y más difíciles del nivel. Hay que declarar una banda por nivel (palabras, caracteres, frases, vocabulario nuevo y tipo de trampa) y validar que el orden no baje dentro del nivel. Dictado tiene métricas propias (`src/lib/dictado-texts.ts:62-72`) que no se pueden copiar tal cual porque allí el número de frases es constante.

**Coste y límites del TTS.** El caché del cliente guarda 50 audios (`src/hooks/use-tts.ts:34-35`) y el del servidor 200 (`src/app/api/tts/route.ts:94-96`). Google divide el texto en trozos de 200 caracteres y hay un límite de 5000 caracteres por petición (`:165-221,238-243`). No hay límite de peticiones ni control de cuota en `/api/tts`. Con cientos de ítems y repeticiones, el caché se vacía y aumentan las llamadas externas. Hay un fallo adicional: la búsqueda en caché usa la clave del proveedor preferido (`:261-265`) pero el guardado usa la clave del proveedor real (`:299-304`), así que una respuesta de reserva no se reutiliza. Conviene valorar audio TTS estático y versionado por id de ítem, generado una vez, en lugar de depender de la síntesis en vivo para ítems puntuables.

**Integridad de la nota.** Si se permite responder, leer la explicación y repetir el bloque, el porcentaje mide memoria de la respuesta, no comprensión. Hay que contar solo el primer intento de cada ítem dentro de la sesión, o marcar los demás como práctica sin efecto en el desbloqueo, y mezclar el orden de opciones para evitar que la respuesta quede siempre en la misma posición.

**Superficie duplicada.** Si Escucha empieza a funcionar pero `game-listening` sigue con otro audio y otra nota, habrá dos experiencias de escucha distintas. Además, el borrador seguirá visible si solo se cambia el componente (`src/app/page.tsx:645-658`). Hay que decidir si el juego se retira, se renombra o se queda como actividad rápida, y quitar el borrador solo de Escucha.

### Glosario de términos que hoy no están definidos

* **Bloque de contexto:** grupo de 5 a 13 ítems con id estable, situación compartida, personajes y vocabulario repetido. No se muestra como tarjeta, pero sus señales sí se muestran.
* **Trampa:** cambio pequeño entre la opción correcta y una incorrecta (dirección, tiempo, número, negación, persona, caso o palabra parecida) que el audio permite distinguir.
* **Sesión:** tiempo de vida del estado en memoria de la vista. Debe decirse si termina al salir de Escucha, al recargar o al cerrar la pestaña.
* **Exactitud:** aciertos del primer intento divididos por el número de ítems del bloque, con la fórmula y el redondeo escritos.
* **Nivel:** los ids A1, A2, B1 y B2 de esta vista. Hoy conviven `DictadoLevel` (`src/lib/dictado-corpus-types.ts:8-10`), `TrkiLevel` (`src/lib/trki-exams.ts:160`) y etiquetas de libro no siempre coherentes (`src/lib/book1-data.ts:2-3`, `src/lib/doroga2-grammar-l1.ts:22`). Hay que elegir una fuente y un mapa de libros a niveles.

### Lo que sí funciona como base

* Conservar `ViewId = "escucha"` y no crear rutas encaja con la navegación actual (`src/app/page.tsx:111-151,196-197`).
* `useTTS` ya ofrece `play`, `stop`, `loading`, `error` e información del proveedor (`src/hooks/use-tts.ts:143-261`), y `PlayButton` permite reproducción manual (`src/components/shared/play-button.tsx:22-40`). Reutilizarlos evita crear otro servicio de audio.
* El patrón de Dictado de lógica pura separada de la interfaz (`src/lib/dictado-progress.ts`) y su validador (`scripts/check-dictado.mjs:13-42,55-95`) sirven de modelo, no de código a copiar.
* Cinco opciones bien construidas y una explicación concreta mejoran la práctica actual, que mezcla traducciones, verdadero/falso y opciones de dos a cuatro. El contexto compartido puede ayudar a recordar vocabulario si se hace visible.

## Objetivos y no objetivos

### Objetivos

1. Sustituir solo la rama `view === "escucha"` por una vista propia, sin rutas ni `ViewId` nuevos.
2. Definir el esquema de un ítem con id estable, nivel, bloque, texto de audio, cinco opciones únicas, respuesta correcta, tipo de trampa, explicación, procedencia y métricas.
3. Servir ejercicios A1 a B2 con reproducción manual, repeticiones y sin audio automático.
4. Mostrar siempre la explicación de la trampa después de responder, en español e inglés.
5. Fijar una regla de desbloqueo verificable y una duración de sesión explícita.
6. Evitar escrituras en stores globales y claves nuevas de almacenamiento.
7. Añadir un validador propio del corpus y de las reglas de progresión.
8. Aclarar el estado de «Escucha» en la navegación y en los documentos de diseño.

### No objetivos

1. No crear rutas, ni cambiar `ViewId`, ni modificar `BlankSectionView`.
2. No reutilizar `ListeningGame` tal cual: reproduce audio solo, escribe en `gameStats` y `mistakes` y no garantiza cinco opciones.
3. No reutilizar la clave ni el esquema de progreso de Dictado.
4. No usar similitud de vocabulario como regla oculta de acceso.
5. No copiar texto de PDFs ni de internet de forma literal. Las fuentes sirven como inspiración; el corpus se escribe como material propio y se etiqueta como no oficial.
6. No añadir grabaciones humanas ni un nuevo servicio de audio.
7. No depender de la voz y velocidad globales para decidir la dificultad de un ítem.
8. No tocar Dictado, Lectura, Flashcard ni el juego `game-listening` sin una decisión explícita.
9. No publicar los cuatro niveles si no hay corpus validado para ellos; si se decide que los cuatro entran desde el principio, hay que decirlo y dimensionar el trabajo.

### Métrica de éxito

El validador debe confirmar que cada ítem tiene cinco opciones únicas, una sola respuesta correcta, tipo de trampa y explicación en los dos idiomas; que cada bloque tiene entre 5 y 13 ítems; que todas las reglas de desbloqueo son alcanzables; que el audio es manual; y que no hay importaciones de stores globales. En el navegador: no suena nada al entrar ni al cambiar de ítem; la explicación aparece siempre; el audio se detiene al salir; y recargar o navegar hace exactamente lo que diga la regla de sesión elegida.

## Alternativas y ponderación

| Alternativa | Resultado | Razón |
| --- | --- | --- |
| Crear `EscuchaView` bajo el `ViewId` actual | Elegida | Encaja con la navegación por estado y no toca otras vistas. |
| Crear ruta o `ViewId` nuevo | Rechazada | Añade superficie sin resolver ningún problema. |
| Usar `ListeningGame` sin cambios | Rechazada | Autoplay, escrituras en SRS, opciones variables y explicaciones ocultas. |
| Usar sus datos como semilla, copiados al formato nuevo | A considerar | Sirve para empezar, pero hay que retiquetar nivel, bloque, trampa e idiomas. |
| Reutilizar el progreso y la clave de Dictado | Rechazada | Persistencia y esquema distintos; además revive una regla ya descartada. |
| Desbloqueo por similitud implícita | Rechazada | No auditable y contradice el RFC vigente. Solo sería aceptable con grafo declarado y documento que sustituya al anterior. |
| Cadena por contextos relacionados, con etiqueta visible | Elegida | Es verificable y el alumno ve la situación compartida. Falta declarar las relaciones. |
| Bloques invisibles sin señal de contexto | Rechazada | El usuario eligió una etiqueta de contexto visible. |
| Grabaciones humanas | Rechazada | Añade grabación, almacenamiento y versionado de assets; sale del alcance. |
| Voces de pago | Rechazada | El usuario pidió voces gratuitas. |
| Voces rusas gratuitas de Google, Polly y Edge | Elegida | Cubren femenina y masculina sin clave; Edge aporta voces neuronales. |
| Modelos rusos locales (Silero, RHVoice, Piper) | Diferidos | No ofrecen API HTTP pública sin clave; exigen runtime, modelos y más huella. |
| Audio TTS estático y versionado por ítem | A considerar en etapa posterior | Resuelve cuota, fallos de proveedor y caché; coste de almacenamiento y de generación. |
| Generar distractores automáticamente | Rechazada | Puede crear ambigüedad y ruso antinatural; requiere revisión humana. |
| Copiar capítulos de PDF o textos de internet | Rechazada | Riesgo de derechos y procedencia no verificable. |
| Adaptar esas fuentes y citarlas como inspiración | Elegida | El usuario quiere muchos ejercicios de contexto real sin copiar textos. |
| Extender `ListeningTask` sin validador | Rechazada | Rompe supuestos del juego existente y no garantiza cinco opciones. |
| `sessionStorage` | Sin decidir | El progreso es de sesión en memoria por ahora; recargar puede reiniciarlo. |

## Decisiones clave y próximos pasos

### Decisiones congeladas y pendientes antes de programar

1. **D1 — Regla de desbloqueo (dirección cerrada):** desbloqueo por contextos relacionados por vocabulario o situación, con etiqueta visible. Falta declarar las relaciones, el contexto inicial, el orden y la prueba de alcance.
2. **D2 — Fórmula de acierto (umbral cerrado):** 80 % del bloque, con tabla por tamaño. Falta fijar primer intento frente a mejor intento, respuestas sin contestar, repeticiones y audio inválido.
3. **D3 — Duración de la sesión (parcial):** progreso solo en memoria, sin store ni clave nueva. Falta decidir si se reinicia al salir de la vista o al recargar.
4. **D4 — Esquema de datos (parcial):** cinco opciones únicas, tipo de trampa y explicación por ítem. Falta la forma exacta de bloque, procedencia y métricas, con ids estables y `contentVersion`.
5. **D5 — Política de fuentes (cerrada en dirección):** adaptar con crédito, sin copiar literalmente y sin etiqueta oficial. Falta el registro con referencia exacta, fecha y transformación aplicada.
6. **D6 — Política de audio (cerrada):** reproducción solo por clic, repeticiones libres, voz rusa obligatoria y respuesta solo al terminar el audio; `stop()` en cambio de ítem, nivel, salida y desmontaje. Se usan Google, Polly y Edge TTS, sin servicio de pago.
7. **D7 — Una sola vista (cerrada):** quitar el borrador de Escucha en `src/app/page.tsx:645-658` y actualizar `src/app/page.tsx:182`, `docs/designs/dictado.md:7` y `docs/designs/SITEMAP.md`. Falta decidir si `game-listening` se retira, se renombra o queda como actividad rápida.
8. **D8 — Alcance (parcial):** los cuatro niveles entran desde el principio, con entre 5 y 13 ejercicios por contexto y muchos contextos. Falta fijar el número total de bloques e ítems por nivel.
9. **D9 — Escrituras permitidas (confirmada):** Escucha no escribe en `useSrs`, `cards`, `mistakes`, `gameStats`, exportar/importar ni `resetAll`.

### Staging propuesto

**Etapa 0 — Decisiones y fixtures, sin código de aplicación.** Escribir `docs/designs/escucha.md` con el estado de D1 a D9, el glosario, la tabla del 80 % por tamaño de bloque y los casos de prueba (audio inválido, repetición y respuesta omitida).

**Etapa 1 — Corte vertical mínimo de A1.** Crear `src/lib/escucha-types.ts`, `src/lib/escucha-corpus-a1.ts`, `src/lib/escucha-session.ts`, `src/components/views/escucha-view.tsx` y `scripts/check-escucha.mjs`. Cambiar solo `src/app/page.tsx:868` y las claves de `src/lib/i18n.ts` con prefijo `esc*`. Dos bloques de 12 ítems es suficiente para validar el modelo. Sin A2, B1, B2, sin PDFs y sin grafo.

**Etapa 2 — Progresión y niveles.** Añadir A2, B1 y B2, el selector de nivel, las bandas de longitud y el validador de orden. Si D1 eligió grafo, incorporar aquí la prueba de alcance y el manejo de ciclos.

**Etapa 3 — Contenido y procedencia.** Ampliar el corpus hasta el número acordado de bloques, aplicar el registro de fuentes con crédito, revisar cada audio y cada explicación, y comprobar que no hay texto literal de PDF o web.

**Etapa 4 — Robustez.** Tratar el fallo de TTS, la velocidad y la voz, el coste por carácter, el caché y el fallo de clave entre proveedor preferido y proveedor real (`src/app/api/tts/route.ts:261-265,299-304`). Comprobar qué voces rusas gratuitas ofrece Google y el navegador y usar la masculina si existe, sin introducir pago. Valorar audio estático versionado. Revisar accesibilidad y que la interfaz funcione igual en español e inglés.

### Comandos y comprobación

* `node scripts/check-escucha.mjs`
* `npx.cmd tsc --noEmit -p tsconfig.json`
* ESLint limitado a los archivos nuevos y modificados
* `npx.cmd next build` — no `npm run build`, porque `package.json:7` incluye un paso `cp` que falla en Windows.

En el navegador: comprobar que no hay audio automático, que las repeticiones funcionan, que la explicación aparece sin depender de traducciones, que el audio se detiene al salir, que el desbloqueo sigue la regla congelada, que no aparecen claves nuevas de almacenamiento y que `game-listening` y Dictado siguen igual.

## Implementación

Estado real tras la implementación. Las secciones anteriores conservan el razonamiento del brainstorm; esta sección manda si hay contradicción.

### Decisiones resueltas

1. **D1 — Cadena de contextos.** `requires` declara el contexto previo. El primero de cada nivel está abierto; los demás se abren al aprobar el anterior al 80 %. No hay grafo implícito ni similitud calculada.
2. **D2 — 80 % por contexto, primer intento.** `getEscuchaContextStats` cuenta aciertos del primer intento de cada ítem; repetir un ítem después de responder no cambia la nota. Tabla: 4/5, 5/6, 6/7, 7/8, 15/18, 8/10, 9/11, 10/12 y 11/13. El validador comprueba todos los tamaños.
3. **D3 — Sesión de vista.** El progreso vive en `useState` de `EscuchaView`: se reinicia al salir de la vista, cambiar de nivel, pulsar «Reiniciar sesión» o recargar. No hay `localStorage` ni `sessionStorage` nuevos.
4. **D4 — Esquema cerrado.** `src/lib/escucha-types.ts` fija `contentVersion: 3`, niveles, enum de trampas y métricas. `EscuchaContext.story` permite una historia opcional de 20 o más `EscuchaSegment`; los ítems de historia añaden `prompt` y `segmentIds`, y su `audio` es la frase correcta para no inflar las métricas. La versión 3 añade `kind`, `parts`, `speakers`, `audioKey` y `paraphrase` sin migrar la rama clásica. `escucha-corpus-types.ts` calcula palabras, caracteres y cláusulas; `escucha-corpus.ts` expone el catálogo.
5. **D5 — Procedencia.** Cada ítem lleva `source.label` y `source.reference`: lecciones de la app (Дорога в Россию), PDF de Sputnik e internet. El texto es adaptado, no copiado, y la interfaz muestra «Contenido adaptado, no oficial».
6. **D6 — Audio.** No hay autoplay. `useTTS` expone `onEnded`, las voces server-side (Google, Maxim, Tatyana, Dmitry y Svetlana) admiten reproducción real y `stop()` invalida la reproducción en curso. La opción solo se habilita cuando `audioInfo.russian !== false` y ha terminado el audio; al fallar se muestra un error y no se puede responder. Se detiene al cambiar de ítem, contexto, nivel, voz, salir y desmontar.
7. **D7 — Una sola superficie.** La rama `view === "escucha"` renderiza `EscuchaView`; no tiene badge `borrador`. `game-listening` conserva su componente, pero se retiró de la navegación y de la portada para no duplicar la experiencia.
8. **D8 — Alcance.** 35 contextos y 630 ejercicios: A1 7, A2 8, B1 10 y B2 10 contextos, 18 ejercicios por contexto. Los contextos clásicos se ampliaron conservando su tema y se añadieron relatos nuevos inspirados en *Дорога в Россию* 1–3 y *Спутник*; ya no se exponen en el catálogo. Cada nivel crece en extensión media de audio —A1=9, A2=14, B1=20 y B2=26 palabras por paráfrasis correcta— y el último ítem de cada contexto aporta más vocabulario nuevo que el primero.
9. **D9 — Sin escrituras globales.** Escucha no importa la store: no toca SRS, flashcards, errores, estadísticas ni exportación/importación.
10. **D11 — Formato v3 de historia por partes, aplicado a los cuatro niveles.** `a1-tertrad` se rehízo como historia continua de 48 intervenciones en seis tramos visibles de ocho y sirve de modelo; los otros 34 contextos usan el mismo formato mediante `buildV3Context`. Anna y Dmitry participan en todas las historias, con narración en párrafos justificados y diálogos alineados en un único bloque continuo. Hay 18 ejercicios puntuables: seis pausas sin pregunta, que piden reconocer la paráfrasis del bloque recién oído, y 12 preguntas finales sobre toda la historia, con cinco opciones solo audio cada uno; las opciones y los fragmentos no muestran texto ruso hasta responder. Las correctas son paráfrasis; las incorrectas usan trampas fonéticas y semánticas con cambios mínimos. Voces fijas por registro: Anna/Svetlana, Dmitry/Dmitry Edge, narrador y opciones/Svetlana; el selector se oculta y el modo estricto `scope: "escucha-v3"` prohíbe fallbacks que cambien la voz. El presupuesto se trasladó por completo a Microsoft Edge, sin cuota diaria. La nota se escribe una sola vez, tras `ended` verificado, y la compuerta exige 18 respondidos y 15 aciertos; un fallo de parte no bloquea las finales. El «Modo práctica» muestra la transcripción antes de responder y no cuenta nota.

### Voces gratuitas

**Tatyana** (Amazon Polly) es la voz por defecto del selector global y de la rama normal de `/api/tts`: rusa, femenina y sin clave. Escucha v3 usa **Svetlana** (Edge) como voz femenina fija. La versión anterior guardaba Google como defecto; al rehidratar la store se migra ese valor heredado y los antiguos `browser:` a Tatyana, conservando cualquier otra voz elegida explícitamente. Google Translate TTS (`tl=ru&client=tw-ob`) sigue disponible como opción. Para la voz masculina están **Maxim** (Amazon Polly) y **Dmitry** (Edge neural); para variante femenina están **Svetlana** (Edge neural) y la propia Tatyana. `ttsmp3.com` (`POST /makemp3_new.php`) sirve las voces de Polly sin API key; es no oficial y tiene cuota diaria, por eso el servidor cachea el audio. Edge TTS usa el endpoint público de lectura de Microsoft mediante el cliente MIT `node-edge-tts`, también sin clave, y reintenta los 429 ocasionales antes de caer a Polly Tatyana y luego a Google **en la rama normal**. En el piloto v3 no hay cascada: `scope: "escucha-v3"` usa solo `svetlana → edge` y `dmitry → edge`, con caché de memoria y disco en `.escucha-cache/escucha-v3-cache-3`; serializa las síntesis Edge con un intervalo mínimo de 3 segundos porque el servicio limita ráfagas aunque no tenga cuota diaria, y si agota tres reintentos de la misma voz devuelve `502 VOICE_UNAVAILABLE` y la opción queda bloqueada. Las voces del navegador se retiraron del selector porque son desiguales; `useTTS` conserva `speechSynthesis` solo como respaldo local si falla el servidor, pero el hook `useEscuchaAudio` nunca lo usa. Yandex solo se usa si el entorno ya tenía credenciales; no se ha añadido ningún servicio de pago.

No se encontró una API HTTP rusa gratuita y sin clave que supere estas opciones. Silero, RHVoice y Piper tienen modelos rusos reales, pero requieren ejecutar inferencia local, descargar modelos y no son un proveedor HTTP listo para el navegador; quedan diferidos. Youdao solo respondió con frases cortas y Baidu devolvió error, así que se descartaron. Fish Speech es chino y de código abierto, pero su modelo local exige recurso pesado y la API pública es de pago.

### Verificación

* `node scripts/check-escucha.mjs` — 35 contextos, 630 ejercicios, medias A1=9, A2=14, B1=20, B2=26 palabras; los 35 contextos v3 tienen 48 intervenciones, seis partes de ocho, 18 ítems, 90 opciones y 126 claves declaradas cada uno.
* `node scripts/check-escucha-budget.mjs` — 0/6000 caracteres únicos para ttsMP3 (0 textos) y 236742 para Edge (5168 textos).
* `npx.cmd tsc --noEmit -p tsconfig.json` — sin errores.
* ESLint limitado a los archivos nuevos y modificados — sin errores.
* `npx.cmd next build` — correcto con Next.js 16.4.6.
* Smoke test en navegador: en los contextos clásicos, las voces de Google, Maxim, Tatyana, Dmitry y Svetlana terminan y habilitan las opciones; continuar vuelve a cerrar la compuerta hasta escuchar el siguiente audio. En el piloto v3 con 48 intervenciones, la parte compuesta habilita sus cinco opciones solo al terminar, la nota se escribe tras el `ended` de la opción y el avance es manual. El recorrido completo se verificó en navegador con audio real: 18/18 aciertos y también el límite 18/18 respondidas con 15/18 aciertos, en ambos casos con «Contexto superado». Con el corpus ampliado se corrigió el timeout del cliente (30 s por clip suelto, 90 s por parte de ocho fragmentos) porque una parte sin caché tarda ≈43 s en Edge; el aborto por timeout ahora muestra el error y permite reintentar la misma voz. Smoke en B1: la parte 2 sin caché terminó y abrió las cinco opciones. Las 12 finales exigieron el enunciado en ruso antes de abrir opciones y mostraron su numeración `f1`–`f12` en pantalla. El «Modo práctica» muestra la transcripción completa antes de responder, avisa «No cuenta nota», usa «Continuar» y deja el progreso en 0/18. Con el cambio a Edge no hay tope diario y el preheat alcanzó 156/156 clips. El fallo de voz bloqueó la opción con mensaje visible y «Reintentar voz», sin cambiar de proveedor ni escribir nota; el reintento repitió la misma voz `svetlana`/`edge` y desbloqueó la opción. La transcripción es un único bloque continuo con narración en párrafos justificados y diálogos alineados. Enmienda del 2026-11-30: el bloque se abre solo al acertar cada parte y permanece visible; en la fase final se retira la lista de partes, el relato se muestra completo, cada enunciado se lee en ruso con su traducción al español debajo y acertar una pregunta resalta en el relato los fragmentos donde está la respuesta, resaltado que se borra al pasar a la siguiente.
