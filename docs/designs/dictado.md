# Dictado · diseño actual

## Alcance

`Dictado` es una sola vista (`ViewId = "dictado"`) con tres estados internos: catálogo, ejercicio y revisión. No hay rutas nuevas. La misma pantalla de ejercicio sirve para A1, A2, B1 y B2; solo cambian el nivel, la unidad, las frases y el foco.

La UI está en español primero, con textos ES/EN en `src/lib/i18n.ts`. Las frases rusas se muestran sin traducir. `Lectura` y `Flashcard` conservan su badge `borrador`; `Dictado` y `Escucha` no lo muestran.

## Corpus

El corpus es **contenido didáctico original**, creado para practicar escucha y ortografía. No copia libros ni exámenes y no aplica la antigua política de fidelidad a PDFs. Los niveles son pedagógicos: agrupan vocabulario, gramática y dificultad, no procedencia.

- 124 unidades con IDs estables: 34 en A1 y 30 en A2, B1 y B2.
- 1172 frases en total, con extensión creciente por nivel: A1 8, A2 9, B1 10 y B2 11 por unidad.
- El número de palabras dentro de cada frase no cambia; lo que crece es el número de casillas del dictado.
- Vocabulario objetivo acumulado por nivel: A1 520, A2 550, B1 580 y B2 600 palabras nuevas, sin repetirse entre niveles. Cada palabra tiene traducción `es`/`en` y categoría pedagógica.
- Un `focus` gramatical u ortográfico por unidad.
- Orden de estudio declarado en `DICTADO_PROGRESS_ORDER`, sin cambiar los IDs.

`DICTADO_PHRASE_TARGETS` en `src/lib/dictado-corpus-types.ts` fija la extensión de cada nivel. `makeText()` recorta las unidades al presupuesto del nivel y añade frases de cierre deterministas cuando faltan casillas; esas frases refuerzan el foco de la unidad sin modificar `targetWords`. El catálogo y la pantalla de ejercicio muestran el número real de frases.

Archivos:

| Archivo | Contenido |
| --- | --- |
| `src/lib/dictado-corpus-types.ts` | Tipos, categorías, focos, etiqueta de origen y factorías `w()` / `makeText()`. |
| `src/lib/dictado-corpus-a1.ts` | 34 unidades A1: saludos, familia, presente, casos básicos y ortografía. |
| `src/lib/dictado-corpus-a2.ts` | 30 unidades A2: transporte, planes, trabajo, pasado y comparaciones. |
| `src/lib/dictado-corpus-b1.ts` | 30 unidades B1: opinión, causa, narración, condiciones y participios. |
| `src/lib/dictado-corpus-b2.ts` | 30 unidades B2: discusión, economía, derecho, medios y análisis. |
| `src/lib/dictado-vocab-a1.ts` … `dictado-vocab-b2.ts` | Bancos de vocabulario nuevo por nivel; más de 500 candidatos cada uno. |
| `src/lib/dictado-vocab-bank.ts` | Reparto del banco entre unidades, con filtro global de duplicados y objetivo por nivel. |
| `src/lib/dictado-texts.ts` | Ensamblado público, helpers de progreso, vocabulario y validación. |

La etiqueta visible de origen es `Contenido didáctico original · <nivel>`. El tooltip de `Origen` añade `creado para práctica` y la nota de procedencia. La UI no muestra IDs internos, número de página, badge de libro ni nota de limpieza. La antigua etiqueta `<libro> · NO oficial` queda supersedida.

## Catálogo

El selector `Niveles` muestra A1, A2, B1 y B2 con contadores `aprobados/total`. Cada nivel muestra sus unidades en orden progresivo con:

- título, estado (`Disponible`, `Bloqueado`, `No aprobado`, `Aprobado`), foco y número de palabras objetivo de la unidad;
- barra viva de precisión de palabras: aciertos consecutivos sobre las palabras presentes en las frases;
- frases, palabras únicas y duración estimada;
- regla de corrección exigida;
- botón para empezar y, si está aprobada, botón de repetición sin escribir progreso.

La interfaz es compacta: las notas explicativas se agrupan en `Cómo funciona` y solo se despliegan al abrirlo; la explicación de la precisión y de la cadena vive en tooltips. La regla de corrección queda fija a la exigida por la unidad y se muestra como texto, sin selector. La revisión conserva las dos caras de la corrección y elimina etiquetas redundantes. Reiniciar el ejercicio o borrar el progreso también pone la barra de precisión a cero.

`a1-07` es el iniciador siempre abierto. `a2-01`, `b1-01` y `b2-01` son los iniciadores de los niveles posteriores. Completar todos los textos de un nivel habilita el siguiente.

## Precisión viva de palabras

En lugar de la métrica estática de vocabulario objetivo, el catálogo y el ejercicio muestran una barra en tiempo real sobre las palabras que aparecen en las frases del nivel. El total se calcula del corpus vigente. Cada acierto consecutivo aporta un tercio al porcentaje; al tercero la palabra cuenta como fijada. Un error reinicia su contador a 0 y el porcentaje baja. `WORD_MASTERY_GOAL = 3` y `applyWordResults()` viven en `src/components/views/dictado-view.tsx`. El estado es solo de la sesión: no escribe en ninguna store, coherente con el modo refuerzo.

## Ejercicio y revisión

- TTS manual con `useTTS`, frase por frase, sin autoplay. `play()` resuelve al iniciar el audio; una voz no rusa se marca como audio inválido y esa frase no puntúa.
- `stop()` se llama al cambiar de frase, salir, revisar, reiniciar y desmontar.
- `Texto completo` permanece bloqueado hasta pulsar `Revisar dictado`.
- `Cómo escribir` abre un teclado cirílico contextual, sin voice input.
- Corrección con una sola `normalizeRussian` de `src/lib/dictado-correction.ts`, tres reglas enum (`ignoreCaseAndPeriods`, `caseSensitive`, `caseAndPunctuationSensitive`), alineación LCS y `alignChars` para el desglose carácter a carácter.
- En la revisión, lo escrito bien aparece en gris, los errores en rojo, el original en verde y la letra faltante en rojo tachado en su posición.
- La revisión es siempre completa: muestra todas las frases y las dos caras de la corrección, sin filtros ni interruptores.

## Progreso

`Dictado` escribe solo `dictado-progress:v1:local-default`. No escribe en `useSrs`, `cards`, `mistakes`, `gameStats`, export/import ni `resetAll`.

La aprobación exige `correct * 100 >= 85 * total`, sin palabras extra y sin frase con audio inválido. Al aprobar una unidad se consolidan sus palabras objetivo, incluidas las incorporadas desde el banco de vocabulario; esa consolidación se deriva de las aprobaciones, sin store nuevo. Un intento por debajo del 85 % rebloquea la unidad, pero conserva el nivel alcanzado.

El desbloqueo secuencial está restaurado: `TEMP_UNLOCK_ALL_LEVELS = false` en `src/components/views/dictado-view.tsx`. Los niveles y textos se abren solo al aprobar el anterior con 85 % y los intentos guardan progreso en la cadena. `renderCard` y `start()` usan la misma decisión `canStartDictadoText`. Cambiar la constante a `true` reactivaría el modo revisión temporal: abre todo y fuerza `reinforcement` sin escribir store.

## Panel de vocabulario y práctica de palabras · guardado para después

`SHOW_DICTADO_VOCAB_PANEL = false` en `src/components/views/dictado-view.tsx` mantiene fuera de la UI el botón `Panel de vocabulario`, la pantalla de palabras y su práctica. El componente `DictadoVocabPanel`, los bancos y las palabras objetivo siguen en el código y en las unidades; cambiar la constante a `true` reactiva todo sin rutas ni stores nuevos.

Diseño guardado, dentro de `Dictado`:

- Panel por niveles con filtro por categoría: sustantivos, verbos, adjetivos, preposiciones, conectores, pronombres, tiempo/números, gramática, ortografía y funciones comunicativas.
- El panel sirve 520/550/580/600 palabras nuevas por nivel, repartidas entre las unidades y consolidadas al aprobarlas.
- Cada palabra muestra el ruso sin traducir en la frase, su traducción ES/EN, la categoría y si está consolidada o pendiente.
- La lista de focos del nivel muestra los puntos gramaticales y ortográficos trabajados.
- Práctica de palabras: escucha manual, escritura de la palabra, comprobación con la misma normalización y navegación. No escribe progreso.
- El audio se detiene al cambiar de palabra, categoría, nivel, salir o desmontar.

## Validación

`node scripts/check-dictado.mjs` comprueba 124 textos y 1172 frases, cuatro niveles, IDs y `phraseId` estables, extensión exacta por nivel (8/9/10/11), etiqueta didáctica, focos, vocabulario objetivo por categoría, mínimo de 500 palabras nuevas por nivel, crecimiento entre niveles, orden progresivo, alcance de la cadena y fixtures de progreso. También se ejecutan `npx.cmd tsc --noEmit -p tsconfig.json`, ESLint scoped y `npx.cmd next build`.

## Decisiones supersedidas

- Ya no se exige fidelidad a PDFs ni ausencia de frases inventadas en Dictado.
- Ya no se muestran páginas PDF, badges de libro ni la nota de limpieza en la UI.
- La similitud de vocabulario solo genera ramas informativas; el acceso sigue la cadena fija.
- Las extensiones 4/5/6/8 y 6/7/8/9 quedan supersedidas por 8/9/10/11; el vocabulario de menos de 100 palabras por nivel queda supersedido por 520/550/580/600.
