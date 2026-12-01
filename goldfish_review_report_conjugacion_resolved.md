# Goldfish Annotated Review Report

**Status:** resolved — auto accept aplicado sobre `src/lib/russian-data.ts` (`9300–18519`).

**Target:** `src/lib/russian-data.ts` (`9300–18519`)

> Los hallazgos de los revisores usan *Major / Medium / Nit*. Se conserva la severidad original y se mapea a la plantilla como High / Medium / Low.

## Prioritized Findings & AI Suggestions

### [Formas incorrectas de «помочь»] [`egm-codebase-details`] - Severity: High
*   **Affected Scope:** Lines 12045–12060 (`помочь`, book 2)
*   **Discrepancy Description:** Las formas de `12050–12053` — `поможёшь`, `поможёт`, `поможём`, `поможёте` — son incorrectas en ruso: la conjugación correcta es `поможешь / поможет / поможем / поможете` (la `е` no se convierte en `ё` tras `ж` en este verbo). El propio archivo contradice el bloque en `1398`, `1896` y `10365–10366`, donde `помочь` aparece como `помогу/поможешь/поможет/поможем/помогут`; la vista `conjugation-view.tsx` envía cada `presentForms[].form` a `PlayButton`, por lo que el error se reproduce en audio.
*   **Rationale:** Forma verificable en el propio archivo y coherente con la norma rusa; el audio expone la forma errónea al estudiante.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Es un error factual en las seis formas y afecta a la pronunciación. No hay evidencia en el archivo que justifique `ё` después de `ж` en este paradigma.
*   ***Proposed Edit:***
    *   Location: `12050–12053`
    *   Change: `поможёшь→поможешь`, `поможёт→поможет`, `поможём→поможем`, `поможёте→поможете`.

### [Nota de mutación falsa en «помочь»] [`egm-codebase-details`] - Severity: High
*   **Affected Scope:** Lines 12056–12058 (`помочь`)
*   **Discrepancy Description:** La nota afirma «Mutación «м → г» en la raíz», que no existe: la alternancia real de ` помочь` es `г/ж` en la raíz (`помог-` / `мож-` → `помогу`, `поможешь`). El propio bloque de reglas (`18500–18501`) define la mutación como cambio de consonante de raíz, y aquí `м` permanece en todas las formas listadas.
*   **Rationale:** La nota contradice tanto las formas listadas como la definición de mutación del mismo bloque.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** El estudiante intentaría aplicar `м → г` y no obtendría ninguna forma del paradigma.
*   ***Proposed Edit:***
    *   Location: `12057–12058`
    *   Change: sustituir `Mutación «м → г» en la raíz.` / `Consonant mutation 'м → г' in the stem.` por `Tema supletivo «помог-/помож-»; terminaciones de I спряжение.` / `Suppletive stem «помог-/помож-»; first-conjugation endings.`

### [Formas inexistentes en «причесаться»] [`egm-codebase-details`] - Severity: High
*   **Affected Scope:** Lines 16689–16704 (`причесаться`, book 3)
*   **Discrepancy Description:** `16695` `причется` y `16698` `причутся` son formas rusas inexistentes; deben ser `причешется` y `причешутся` (tema `причеш-`). El propio paradigma en `16693–16697` conserva `-еш-` (`причешусь`, `причешешься`, `причешемся`, `причешетесь`) y el vecino `причёсывать` (`16711–16716`) confirma la raíz.
*   **Rationale:** Las formas se contradicen internamente y no aparecen en ninguna otra fuente del workspace.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Error factual con impacto en audio y en la tabla de seis formas.
*   ***Proposed Edit:***
    *   Location: `16695`, `16698`
    *   Change: `причется→причешется`, `причутся→причешутся`.

### [«Memorizar seis formas» en «быть» con cuatro guiones] [`egm-codebase-details`] - Severity: Medium
*   **Affected Scope:** Lines 11219–11232 y 12837–12852 (`быть`, books 2 y 3)
*   **Discrepancy Description:** Las notas «memorize las seis formas» mientras cuatro de las seis entradas son `—`. Además presentan `суть` como 3.ª pl sin la salvedad «libresca» que sí se da en `9623–9624`.
*   **Rationale:** La vista oculta los guiones, de modo que no hay seis formas que memorizar.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Instrucción engañosa en un verbo defectivo.
*   ***Proposed Edit:***
    *   Location: `11229–11230`, `12849–12850`
    *   Change: `Verbo defectivo: solo «есть» y «суть» (libresca) aparecen; las demás personas no tienen forma de presente.`

### [Mutación falsa en «беседовать»] [`egm-codebase-details`] - Severity: Medium
*   **Affected Scope:** Lines 11157–11158 (`беседовать`)
*   **Discrepancy Description:** La nota «Mutación «в → д» en la raíz» es falsa: `беседовать → беседую` pierde el sufijo `-ова-`; la `д` ya está en la raíz `бесед-`.
*   **Rationale:** El cambio real es de sufijo, no de consonante radical.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Enseña una regla que no genera la forma mostrada.
*   ***Proposed Edit:***
    *   Location: `11157–11158`
    *   Change: `Sufijo «-ова- → -у-» en el presente: беседова-ть → беседую.`

### [Notas de mutación falsas en «ехать/выехать/заехать»] [`egm-codebase-details`] - Severity: Medium
*   **Affected Scope:** Lines 11337–11338, 11517–11518, 14127–14128
*   **Discrepancy Description:** Las notas afirman «Mutación «х → д» en la raíz», pero las formas son supletivas del tema `ед-`; no hay ninguna `х` en las formas.
*   **Rationale:** El paradigma listado contradice la nota.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Mismo problema que el hallazgo de «помочь»: mutación inexistente.
*   ***Proposed Edit:***
    *   Location: las tres notas
    *   Change: `Tema supletivo «ед-» en el presente; terminaciones de I спряжение.`

### [Notas de mutación falsas en «дать/сдать»] [`egm-codebase-details`] - Severity: Medium
*   **Affected Scope:** Lines 11409–11410, 17385–17386
*   **Discrepancy Description:** Las notas afirman «Mutación «д → м»», pero `дам` es una terminación irregular; la `д` se mantiene en `дадим/дадите/дадут` y `сдадим/сдадите/сдадут`.
*   **Rationale:** La nota contradice las propias formas.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Error de regla pedagógica.
*   ***Proposed Edit:***
    *   Location: las dos notas
    *   Change: `Paradigma irregular: дам/дашь/даст…; la raíz «да-» no sufre mutación.`

### [Nota de mutación falsa en «есть»] [`egm-codebase-details`] - Severity: Medium
*   **Affected Scope:** Lines 11499–11500
*   **Discrepancy Description:** La nota «Mutación «с → м» en la raíz» es falsa: `ем/ешь/ест/едим/едите/едят` son formas irregulares/arcaicas.
*   **Rationale:** `18517` describe el verbo como «Arcaico», sin mutación.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** No hay sustitución `с → м` en ninguna forma.
*   ***Proposed Edit:***
    *   Location: `11499–11500`
    *   Change: `Formas arcaicas irregulares;.no hay mutación consonántica.`

### [Nota de mutación falsa en «давать»] [`egm-codebase-details`] - Severity: Low
*   **Affected Scope:** Lines 11391–11392
*   **Discrepancy Description:** «Mutación «в → д»» no se corresponde con `даю/даёшь/даёт…`: la `в` pertenece al sufijo `-ва-`, que cae.
*   **Rationale:** Cambio de sufijo, no de consonante radical.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Vale corregir porque invalida la regla de mutación aprendida.
*   ***Proposed Edit:***
    *   Location: `11391–11392`
    *   Change: `Sufijo «-ва-» se reduce ante «-у-»: дава-ть → даю.`

### [Nota de mutación falsa en «аплодировать»] [`egm-codebase-details`] - Severity: Low
*   **Affected Scope:** Lines 12705–12706
*   **Discrepancy Description:** «Mutación «в → р»» es falsa: solo se sustituye `-ова-` por `-у-`; la `р` ya está en `аплодир-`.
*   **Rationale:** Misma plantilla errónea que en «беседовать».
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Corrección barata y consistente.
*   ***Proposed Edit:***
    *   Location: `12705–12706`
    *   Change: `Sufijo «-ова- → -у-»: аплодирова-ть → аплодирую.`

### [Nota inversa en «жить»] [`egm-codebase-details`] - Severity: Low
*   **Affected Scope:** Lines 11535–11536
*   **Discrepancy Description:** «Mutación «ж → в»» invierte la relación: el tema de presente es `жив-` en todas las formas.
*   **Rationale:** El infinitivo tiene tema reducido frente a `жив-`.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Evita enseñar una dirección de cambio inexistente.
*   ***Proposed Edit:***
    *   Location: `11535–11536`
    *   Change: `Tema de presente «жив-» frente al infinitivo «жить»; I спряжение.`

### [Nota de mutación falsa en «взять»] [`egm-codebase-details`] - Severity: Low
*   **Affected Scope:** Lines 11247–11248
*   **Discrepancy Description:** «Mutación «з → м»» no describe `возьму/возьмёшь…`: coexisten `з` y `м` en el tema `возьм-`.
*   **Rationale:** No hay sustitución simple.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Coherencia con la regla de mutación.
*   ***Proposed Edit:***
    *   Location: `11247–11248`
    *   Change: `Tema irregular «возьм-» con terminaciones de I спряжение.`

### [«бежать» etiquetado como mutación] [`egm-codebase-details`] - Severity: Low
*   **Affected Scope:** Lines 12741–12742
*   **Discrepancy Description:** «Mutación «ж → г»» contradice `10581–10582` y `18514`, que lo clasifican como `разноспрягаемый` (`бежишь` II / `бегут` I).
*   **Rationale:** Es alternancia de terminaciones, no mutación consonántica.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Alinea la nota con la chuleta de irregulares.
*   ***Proposed Edit:***
    *   Location: `12741–12742`
    *   Change: `Verbo diversify espрягаемый: singular en II, 3.ª pl «бегут» en I.`

### [«хотеть» llamado defectivo] [`egm-codebase-details`] - Severity: Low
*   **Affected Scope:** Lines 18393–18394
*   **Discrepancy Description:** La nota «verbo irregular / defectivo» contradice `18513` y `9605–9606`: `хотеть` no es defectivo y tiene las seis formas.
*   **Rationale:** El propio bloque book 1 usa la etiqueta correcta.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Etiqueta incoherente entre libros.
*   ***Proposed Edit:***
    *   Location: `18393–18394`
    *   Change: `Verbo diversify espрягаемый: singular en I, plural en II.`

### [Etiquetas de mutación inválidas en_series] [`egm-codebase-details`] - Severity: Low
*   **Affected Scope:** Lines 16215 (`понять`), 13551–13552 (`вырасти`), 13479–13480 (`вынести`) y patrón en ~207 notas desde 11158
*   **Discrepancy Description:** «н → м», «р → т», «н → с» no se corresponden con las formas: cambia el tema vocálico, no la consonante indicada. El patrón se repite en la mayoría de las notas generadas.
*   **Rationale:** El detector compara la última consonante del infinitivo con la de la 1.ª singular, pero no distingue temas supletivos ni sufijos.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Es la causa raíz de los hallazgos 5–14; conviene corregir la generación de notas en bloque.
*   ***Proposed Edit:***
    *   Location: todas las notas con `Mutación «X → Y»` generadas
    *   Change: eliminar la frase cuando no haya cambio real de consonante radical; sustituir por `Tema del presente distinto del infinitivo` cuando proceda.

### [Mezcla de idiomas en notas en español] [`egm-style`] - Severity: High
*   **Affected Scope:** Línea 11229, verbo «быть»
*   **Discrepancy Description:** «Урок 3: verbo irregular / defectivo; memorize las seis formas.»
*   **Rationale:** `memorize` no es español y `Урок` no está localizado; la versión inglesa usa `Lesson`.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Terminología incoherente en material bilingüe.
*   ***Proposed Edit:***
    *   Location: `11229`
    *   Change: `Lección 3: verbo irregular o defectivo; memorizar las seis formas.`

### [«СВ» sin glosa en nota en inglés] [`egm-style`] - Severity: High
*   **Affected Scope:** Línea 10744, verbo «подарить»
*   **Discrepancy Description:** «Lesson 4: 'gave a camera to his brother'. Regular II; 1st sg in -ю (подарю). СВ.»
*   **Rationale:** Otras notas en inglés usan `Perfective`.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Un lector en inglés no puede interpretar `СВ` sin glosa.
*   ***Proposed Edit:***
    *   Location: `10744`
    *   Change: `Perfective (СВ).`

### [Terminología de clase inconsistente] [`egm-style`] - Severity: High
*   **Affected Scope:** Líneas 9469 y 9488, verbos «идти» y «писать»
*   **Discrepancy Description:** «1ª conjugación» / «I conjugation» frente a `I спряжение` en otras cadenas.
*   **Rationale:** Mezcla de numeración romana, ordinal español y traducción de `спряжение`.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Normalizar criterios mejora la búsqueda y la comprensión.
*   ***Proposed Edit:***
    *   Location: esas dos notas
    *   Change: `I спряzenie` en español; `I conjugation` en inglés (*nota:* mantener `спряжение` en ruso).

### [«Rest regular II» incompleto en «любить»] [`egm-style`] - Severity: High
*   **Affected Scope:** Línea 9570
*   **Discrepancy Description:** «Mutation 'б → бл' only in 1st sg: люблю. Rest regular II: любишь, любит…, любят.»
*   **Rationale:** `Rest regular II` no es una oración precisa.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Frase opaca para un estudiante.
*   ***Proposed Edit:***
    *   Location: `9570`
    *   Change: `The remaining forms are regular II conjugation: любишь, любит, любят.`

### [«Resto regular II» elíptico en «купить»] [`egm-style`] - Severity: High
*   **Affected Scope:** Línea 9837
*   **Discrepancy Description:** «Resto regular II (купишь, купят). Aspecto СВ (perfectivo).»
*   **Rationale:** Omite el núcleo de la frase.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Misma corrección que el hallazgo anterior.
*   ***Proposed Edit:***
    *   Location: `9837`
    *   Change: `Las demás formas son regulares de II спряжение (купишь, купят). Aspecto СВ (perfectivo).`

### [Glosa inglesa incompleta en «мочь»] [`egm-style`] - Severity: High
*   **Affected Scope:** Línea 9808
*   **Discrepancy Description:** «to be able / can»
*   **Rationale:** `to be able` requiere `to` antes del infinitivo.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Error gramatical en la glosa.
*   ***Proposed Edit:***
    *   Location: `9808`
    *   Change: `can / to be able to`

### [Glosa ambigua en «нравиться»] [`egm-style`] - Severity: High
*   **Affected Scope:** Línea 10462
*   **Discrepancy Description:** «to please / to like»
*   **Rationale:** `to please` no refleja la construcción `мне нравится`.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Puede inducir a usar `нравиться` como transitive.
*   ***Proposed Edit:***
    *   Location: `10462`
    *   Change: `to be pleasing to / to like (мне нравится)`

### [Abreviatura no autónoma en «ездить»] [`egm-style`] - Severity: High
*   **Affected Scope:** Línea 9898
*   **Discrepancy Description:** «ir (en transporte, multidir.)» / «to go by transport (multidirectional)»
*   **Rationale:** `multidir.` no es autosuficiente; `go by transport` es menos preciso.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Vocabulario de aprendizaje debe ser explícito.
*   ***Proposed Edit:***
    *   Location: `9898`
    *   Change: `ir en vehículo (multidireccional / ida y vuelta)` / `to travel by vehicle (multidirectional / round trip)`

### [Glosa inglesa no coordinada en «ввозить»] [`egm-style`] - Severity: High
*   **Affected Scope:** Línea 12928
*   **Discrepancy Description:** «to import / drive in»
*   **Rationale:** `import` y `drive in` son acciones distintas; falta el medio.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** La glosa española especifica «en vehículo».
*   ***Proposed Edit:***
    *   Location: `12928`
    *   Change: `to import / to bring in by vehicle`

### [Glosa no idiomática en «добегать»] [`egm-style`] - Severity: High
*   **Affected Scope:** Línea 13684
*   **Discrepancy Description:** «to reach running»
*   **Rationale:** `running` queda adjunto sin relación gramatical clara.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Expresión poco natural.
*   ***Proposed Edit:***
    *   Location: `13684`
    *   Change: `to reach by running / to run up to`

### [Glosa agramatical en «ссорить»] [`egm-style`] - Severity: High
*   **Affected Scope:** Línea 17716
*   **Discrepancy Description:** «hacer pelear» / «to make quarrel»
*   **Rationale:** `to make quarrel` carece de construcción válida.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** No permite identificar la relación causal.
*   ***Proposed Edit:***
    *   Location: `17716`
    *   Change: `hacer que se peleen` / `to make (someone) quarrel`

### [Ambigüedad de «to lie» en «лгать»] [`egm-style`] - Severity: High
*   **Affected Scope:** Línea 14620
*   **Discrepancy Description:** «to lie»
*   **Rationale:** En inglés también significa «tumbarse».
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** El bloque incluye verbos de postura; la ambigüedad es evitable.
*   ***Proposed Edit:***
    *   Location: `14620`
    *   Change: `to tell a lie`

### [Glosa confusa en «побывать»] [`egm-style`] - Severity: High
*   **Affected Scope:** Línea 15898
*   **Discrepancy Description:** «to visit / be (perfective)»
*   **Rationale:** `be` sin complemento e invierte el orden de la glosa española.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** No queda claro el sentido principal.
*   ***Proposed Edit:***
    *   Location: `15898`
    *   Change: `to visit / to have been to (perfective)`

### [Glosa estrecha en «избирать»] [`egm-style`] - Severity: Low
*   **Affected Scope:** Línea 14332
*   **Discrepancy Description:** «to elect» frente a «elegir».
*   **Rationale:** `избирать` puede cubrir `choose` y `elect`.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Corrección breve que evita perder sentido.
*   ***Proposed Edit:***
    *   Location: `14332`
    *   Change: `to choose / elect`

### [Añadido innecesario en «поездить»] [`egm-style`] - Severity: Low
*   **Affected Scope:** Línea 16042
*   **Discrepancy Description:** «to travel around for a while (perfective)»
*   **Rationale:** `around` no aparece en «viajar un rato».
*   ***AI Suggestion:*** DECLINE
*   ***Justification:*** Nit; el matiz es aceptable y no induce a error de conjugación.
*   ***Proposed Edit:*** Ninguna.

### [Glosa incompleta en «проводить»] [`egm-style`] - Severity: Low
*   **Affected Scope:** Línea 16780
*   **Discrepancy Description:** «to spend / accompany»
*   **Rationale:** `to spend` requiere complemento.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** distingue el sentido de «pasar (tiempo)».
*   ***Proposed Edit:***
    *   Location: `16780`
    *   Change: `to spend (time) / to accompany`

### [Glosa incompleta en «заниматься»] [`egm-style`] - Severity: Low
*   **Affected Scope:** Línea 9790
*   **Discrepancy Description:** «to study / be busy with»
*   **Rationale:** `be busy with` necesita complemento.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Glosa cerrada más útil.
*   ***Proposed Edit:***
    *   Location: `9790`
    *   Change: `to study / to engage in`

### [Juicio de frecuencia sin evidencia en «звонить»] [`egm-style`] - Severity: Low
*   **Affected Scope:** Línea 10113
*   **Discrepancy Description:** «error muy común» / «a very common mistake».
*   **Rationale:** Afirmación no cuantificada.
*   ***AI Suggestion:*** DECLINE
*   ***Justification:*** Nit; no afecta a la corrección gramatical.
*   ***Proposed Edit:*** Ninguna.

### [Énfasis tipográfico en regla 1] [`egm-style`] - Severity: Low
*   **Affected Scope:** Líneas 18493–18494
*   **Discrepancy Description:** «PERO hay 11 excepciones…» / «BUT there are 11 exceptions…»
*   **Rationale:** Mayúsculas con tono enfático, no técnico.
*   ***AI Suggestion:*** DECLINE
*   ***Justification:*** Nit de estilo; se conserva por claridad visual del contraste.
*   ***Proposed Edit:*** Ninguna.

### [Énfasis tipográfico en regla 2] [`egm-style`] - Severity: Low
*   **Affected Scope:** Líneas 18500–18501
*   **Discrepancy Description:** «La mutación consonántica NO cambia la clase» / «Consonant mutation does NOT change the class».
*   **Rationale:** El contraste ya se expresa sintácticamente.
*   ***AI Suggestion:*** DECLINE
*   ***Justification:*** Nit; mismo criterio que el hallazgo anterior.
*   ***Proposed Edit:*** Ninguna.

### [Valor `book` sin leyenda en el rango] [`egm-comprehension`] - Severity: High
*   **Affected Scope:** campo `book` en todas las entradas (p. ej. 9384, 11232, 13716, 18518)
*   **Discrepancy Description:** Los valores aparecen sin explicación dentro del rango; la leyenda está en `9292`, fuera de él.
*   **Rationale:** Un lector de `9300–18519` no sabe si `book: 2` indica dificultad, libro o lección, ni qué significan «Дорога» o «ТРКИ-2».
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Aunque la leyenda existe en la interfaz, conviene que la teoría sea autónoma.
*   ***Proposed Edit:***
    *   Location: `intro` (9316–9318)
    *   Change: añadir `El campo «book» indica el libro: 1 = Дорога 1 (A1), 2 = Дорога 2 (A2/B1), 3 = Дорога 3 (B2/ТРКИ-2).`

### [Referencias «Урок N» sin contexto de libro] [`egm-comprehension`] - Severity: High
*   **Affected Scope:** notas desde 10599, 10707, 10761, 10869, 11121, 11229, 18393
*   **Discrepancy Description:** Las notas citan «Урок N» sin decir a qué curso pertenece; hay aparente contradicción entre `book: 2` con «Урок 1» (12057) y `book: 3` con «Урок 8» (11140).
*   **Rationale:** El lector no puede reconstruir la correspondencia.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:***Prefijar `Дорога N · Урок M` hace inequívoca la referencia.
*   ***Proposed Edit:***
    *   Location: todas las notas generadas
    *   Change: `Урок N:` → `Дорога {book} · Урок N:` y `Lesson N:` → `Book {book} · Lesson N:`.

### [СВ/НСВ sin definición en el bloque] [`egm-comprehension`] - Severity: High
*   **Affected Scope:** 9837, 9909, 10221, 10437, 10563, 11103
*   **Discrepancy Description:** Se usan como etiquetas y se habla de «pareja СВ/НСВ» sin definirlas.
*   **Rationale:** La definición está en otra sección del archivo.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** El estudiante no puede distinguir si СВ es tiempo, modo o clase.
*   ***Proposed Edit:***
    *   Location: `rules` (after 18511)
    *   Change: añadir regla: `СВ (совершенный вид) = aspecto perfectivo; НСВ = imperfectivo. Una «pareja» son dos verbos con el mismo significado y distinto aspecto (писать/написать).`

### [`presentForms` frente a futuro de СВ] [`egm-comprehension`] - Severity: High
*   **Affected Scope:** intro 9317 y notas 11193, 11247, 11409, 13191, 16197, 17187
*   **Discrepancy Description:** El campo se llama `presentForms` pero las notas dicen que esas formas son futuro simple.
*   **Rationale:** Dos modelos incompatibles en el mismo bloque.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Aclaración breve evita confusión sin cambiar el modelo de datos.
*   ***Proposed Edit:***
    *   Location: `intro` (9317–9318)
    *   Change: añadir `En los verbos СВ, las seis formas de «presentForms» funcionan como futuro simple.`

### [«Defectivo» aplicado a verbos con paradigma completo] [`egm-comprehension`] - Severity: High
*   **Affected Scope:** 9359, 9623, 18515 frente a 11247, 11409, 13713, 18393
*   **Discrepancy Description:** «defectivo» pasa a significar «difícil de conjugar» en entradas con seis formas.
*   **Rationale:** El estudiante no sabe qué forma falta.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Se solapa con el hallazgo de «хотеть» y con las notas generadas.
*   ***Proposed Edit:***
    *   Location: notas con «verbo irregular / defectivo; memorize…»
    *   Change: usar `verbo irregular` salvo en `быть`, donde sí procede `defectivo`.

### [`cls: "irregular"` con causas distintas sin explicación] [`egm-comprehension`] - Severity: High
*   **Affected Scope:** 9355–9368, 11235–11250, 18513–18518
*   **Discrepancy Description:** A veces significa mezcla de clases, a veces tema supletivo, a veces defectividad.
*   **Rationale:** No hay regla que explique la etiqueta.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Un estudiante no puede predecir la etiqueta sin una descripción.
*   ***Proposed Edit:***
    *   Location: descripción de la clase `irregular` (9354–9368)
    *   Change: ampliar: `Incluye verbos que mezclan I y II, verbos con tema supletivo (взять, дать) y defectivos (быть).`

### [Notas de mutación con letras ausentes en las formas] [`egm-comprehension`] - Severity: High
*   **Affected Scope:** 11157, 12057, 12597, 12651, 13713
*   **Discrepancy Description:** «беседовать: в → д», «помочь: м → г», «тренироваться/фотографировать: в → р», «добежать: ж → г».
*   **Rationale:** La nota promete explicar la forma pero describe un cambio que el paradigma no muestra.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Causa raíz compartida con los hallazgos de `egm-codebase-details`.
*   ***Proposed Edit:***
    *   Location: notas indicadas
    *   Change: aplicar la corrección global descrita en el hallazgo «Etiquetas de mutación inválidas en_series».

### [«Mutación consonántica» definida tarde y demasiado estrecha] [`egm-comprehension`] - Severity: High
*   **Affected Scope:** primer uso 9487; definición 18498–18502
*   **Discrepancy Description:** La definición llega ~9000 bytes después y no cubre inserciones ni cambios de sufijo.
*   **Rationale:** Las notas intermedias ya usaron el término con otros sentidos.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** La regla debe explicar lo que el lector ya encontró.
*   ***Proposed Edit:***
    *   Location: `rules` 18498–18502
    *   Change: ampliar la respuesta a `También puede haber inserción (п → пл), cambio de sufijo (-ова- → -у-) o tema supletivo.`

### [Mismo verbo con notas contradictorias entre libros] [`egm-comprehension`] - Severity: High
*   **Affected Scope:** 10065–10080 y 17679–17694 (`спать`); 9493–9508 y 11520–11540 (`жить`); 9711–9726 y 12639–12654 (`фотографировать`); 11055–11068 y 12585–12599 (`тренироваться`)
*   **Discrepancy Description:** `спать` se explica como «п → пл» y como «п → л»; `фотографировать` como «-ова- → -у-» y como «в → р».
*   **Rationale:** El lector no puede decidir cuál regla es válida.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Las copias por libro deben compartir la misma explicación de mutación.
*   ***Proposed Edit:***
    *   Location: las copias repetidas
    *   Change: sincronizar la nota de mutación entre todas las apariciones del infinitivo.

### [«Косвенная речь» sin glosa] [`egm-comprehension`] - Severity: High
*   **Affected Scope:** 10761, 10779, 10797
*   **Discrepancy Description:** Tres notas citan «Урок 2 (косвенная речь)» y frases de ejemplo sin explicar el concepto.
*   **Rationale:** La definición está fuera del bloque.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Glosa breve dentro de la nota.
*   ***Proposed Edit:***
    *   Location: esas tres notas
    *   Change: añadir `(estilo indirecto: reproducir lo que dijo otra persona)`.

### [Regla de `-ся/-сь` ausente en el bloque] [`egm-comprehension`] - Severity: High
*   **Affected Scope:** 9789–9803, 11319, 11445, 15199–15206, 18187–18197
*   **Discrepancy Description:** Las notas dicen que la partícula se mantiene, pero las formas alternan `-юсь/-ешься/-ется` sin regla.
*   **Rationale:** La regla está en otra sección.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** El estudiante necesita saber cuándo usar cada variante.
*   ***Proposed Edit:***
    *   Location: `rules`
    *   Change: añadir regla `-сь` tras vocal, `-ся` tras consonante, con ejemplos `одеваюсь / одеваешься`.

### [«multidir./unidir.» sin definición] [`egm-comprehension`] - Severity: High
*   **Affected Scope:** 9898–9945, 11470, 11506
*   **Discrepancy Description:** Las glosas usan abreviaturas y la expresión «multidireccional (НСВ)» sin explicación.
*   **Rationale:** La explicación está en otra sección.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Afecta a la comprensión del significado de verbos de movimiento.
*   ***Proposed Edit:***
    *   Location: `rules`
    *   Change: añadir regla `идти/ехать = unidireccional; ходить/ездить = multidireccional (ida y vuelta).`

### [Tres sentidos de «есть» sin distinción clara] [`egm-comprehension`] - Severity: High
*   **Affected Scope:** 9617, 10137–10152, 18517
*   **Discrepancy Description:** «есть» aparece como 3.ª sg de `быть`, como infinitivo «comer» y en `irregulars` sin indicar que se refiere a «comer».
*   **Rationale:** La nota de 10149 avisa, pero la chuleta no.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Evita pensar que son tres verbos distintos.
*   ***Proposed Edit:***
    *   Location: `18517`
    *   Change: `есть (comer): Arcaico: ем/ешь/ест/едим/едите/едят. No confundir con «есть» (3.ª sg de быть).`

### [`irregulars` reetiqueta verbos ya definidos] [`egm-comprehension`] - Severity: High
*   **Affected Scope:** 18512–18518 frente a 9593, 10137, 11217, 11397
*   **Discrepancy Description:** `хотеть` aparece como «разноспрягаемый» en la chuleta y como «defectivo» en su nota; `дать` como «arcaico» frente a «mutación д → м».
*   **Rationale:** Tres clasificaciones incompatibles para el mismo verbo.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** La chuleta debe reflejar las mismas etiquetas que las fichas.
*   ***Proposed Edit:***
    *   Location: `18513`, `18516`
    *   Change: alinear razones con las notas corregidas de `хотеть` y `дать`.

### [«Tema» con sentidos distintos] [`egm-comprehension`] - Severity: Low
*   **Affected Scope:** 9327, 9334, 9343, 9350, 9945, 10059, 10149, 10491, 18507
*   **Discrepancy Description:** «tema» significa a veces raíz, a veces vocal temática, a veces sufijo completo.
*   **Rationale:** El lector no puede saber qué parte del paradigma explica cada nota.
*   ***AI Suggestion:*** DECLINE
*   ***Justification:*** Nit; la noción se introduce en `classes` y el contexto de cada nota suele resolverlo.
*   ***Proposed Edit:*** Ninguna.

### [Juicios de registro sin explicación] [`egm-comprehension`] - Severity: Low
*   **Affected Scope:** 9623, 10563, 18516–18517
*   **Discrepancy Description:** «libresca» y «arcaico» sin indicar si significa anticuado o formal.
*   **Rationale:** El estudiante no puede traducirlo en una decisión de uso.
*   ***AI Suggestion:*** DECLINE
*   ***Justification:*** Nit; se conserva por brevedad.
*   ***Proposed Edit:*** Ninguna.

### [«Aspecto doble» sin definir] [`egm-comprehension`] - Severity: Low
*   **Affected Scope:** 11103
*   **Discrepancy Description:** Introduce una tercera categoría frente a la dicotomía СВ/НСВ.
*   **Rationale:** Puede parecer contradicción.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Aclaración breve.
*   ***Proposed Edit:***
    *   Location: `11103`
    *   Change: `Verbo de aspecto doble: puede funcionar como НСВ o como СВ según el contexto.`

### [«Gustar» en la traducción de «любить»] [`egm-comprehension`] - Severity: Low
*   **Affected Scope:** 9557
*   **Discrepancy Description:** «querer / amar / gustar».
*   **Rationale:** En español «gustar» exige otra construcción.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Evita transferir «me gusta» a `я люблю`.
*   ***Proposed Edit:***
    *   Location: `9557`
    *   Change: `querer / amar`

### [Promesa de no memorizar frente a 11 excepciones] [`egm-comprehension`] - Severity: Low
*   **Affected Scope:** 9317 frente a 18493 y ~30 notas «memorize…»
*   **Discrepancy Description:** La intro promete conjugar sin memorizar, pero las reglas exigen memorizar excepciones.
*   **Rationale:** Induce a interpretar cada excepción como fallo del método.
*   ***AI Suggestion:*** DECLINE
*   ***Justification:*** Nit de redacción; la promesa es pedagógicamente razonable.
*   ***Proposed Edit:*** Ninguna.

### [Guiones sin leyenda en «быть»] [`egm-comprehension`] - Severity: Low
*   **Affected Scope:** 9615–9620, 11221–11226
*   **Discrepancy Description:** `—` puede leerse como dato pendiente.
*   **Rationale:** Sin leyenda, un lector puede creer que falta información.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Añadir una línea en la intro es barato.
*   ***Proposed Edit:***
    *   Location: `intro`
    *   Change: añadir `El guion «—» indica que esa forma no existe en presente.`

### [Diez vs. once excepciones de II] [`egm-comprehension`] - Severity: Low
*   **Affected Scope:** 9343, 10185, 18493
*   **Discrepancy Description:** La descripción de la clase enumera diez excepciones; la regla dice once (añade `ненавидеть`).
*   **Rationale:** Discrepancia verificable en las cadenas.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Dato factual incoherente.
*   ***Proposed Edit:***
    *   Location: `9343–9344`
    *   Change: añadir `ненавидеть` a la lista de excepciones en `-ать/-еть`.

### [Orden físico de los verbos por libro] [`egm-structural`] - Severity: High
*   **Affected Scope:** Lines 10818–10836, 11142–11160, 12690–12708
*   **Discrepancy Description:** Después de `book: 2` (10818) aparece `book: 3` (10836–11142), luego vuelve `book: 2` (11160–12690) y después retorna `book: 3` (12708).
*   **Rationale:** El consumidor filtra por libro en `conjugation-view.tsx:120–124`; la disposición física no afecta al render.
*   ***AI Suggestion:*** CONTEST
*   ***Justification:*** La agrupación requerida es funcional y la realiza la vista. El modelo `ConjugationVerb.book` (9292) no impone orden de storage, y reordenar 408 entradas añadiría riesgo sin beneficio para el lector de la app.
*   ***Proposed Edit:*** Ninguna.

### [Orden físico de los verbos por clase] [`egm-structural`] - Severity: High
*   **Affected Scope:** Lines 9513–9629, 11255–11286, 12911–13001
*   **Discrepancy Description:** Las entradas no están agrupadas por `cls`: se alternan `2`, `irregular` y `1`.
*   **Rationale:** El consumidor separa las clases en `conjugation-view.tsx:370–374`.
*   ***AI Suggestion:*** CONTEST
*   ***Justification:*** Igual que el hallazgo anterior: la agrupación es una responsabilidad de la vista, no del array de datos. El revisor reconoce que el efecto funcional está mitigado.
*   ***Proposed Edit:*** Ninguna.

### [Tres almacenes paralelos de conjugaciones] [`egm-zoom-out`] - Severity: High
*   **Affected Scope:** `9260–9265`, `7076–7489`, `1299–2400`, `9371–18488`
*   **Discrepancy Description:** El comentario dice «Reutiliza las formas del array CONJUGATIONS», pero existen `CONJUGATIONS`, `ASPECT_PAIRS` y `CONJUGATION_THEORY.verbs` con formas repetidas.
*   **Rationale:** `читать` está en `7079–7089` y `9373–9383`; `прочитать` en `1321`, `12283–12288` y `16999–17004`.
*   ***AI Suggestion:*** ESCALATE
*   ***Justification:*** La decisión de trabajar exclusivamente en «Teoría → Conjugación» y no ampliar otras secciones fue dada por el usuario fuera de los archivos que el revisor pudo leer. Una refactorización de `CONJUGATIONS`/`ASPECT_PAIRS` queda fuera del alcance de esta auditoría.
*   ***Proposed Edit:*** Ninguna en este bloque.

### [Catálogo de pronombres no usado por la vista] [`egm-zoom-out`] - Severity: High
*   **Affected Scope:** `9304`, `9311`, `9286–9290`; `conjugation-view.tsx:184`, `199`, `281–284`
*   **Discrepancy Description:** `pronouns`/`CONJ_PRONOUNS` no se referencia; cada forma repite `pronounRu` y la vista hardcodea la lista dos veces.
*   **Rationale:** 510 arrays `presentForms` repiten la etiqueta ~3060 veces.
*   ***AI Suggestion:*** DECLINE
*   ***Justification:*** Nit de implementación: `pronounRu` forma parte del contrato `ConjugationVerb` y los literales de `ClassCard` corresponden a ejemplos de clase, no a las fichas de verbos.
*   ***Proposed Edit:*** Ninguna.

### [Clonación de verbos por libro] [`egm-zoom-out`] - Severity: High
*   **Affected Scope:** `9371–18488`
*   **Discrepancy Description:** Cada verbo se clona por libro con los mismos metadatos; solo cambia `book` y la nota.
*   **Rationale:** `читать` aparece en `9373`, `12675` y `18453`.
*   ***AI Suggestion:*** CONTEST
*   ***Justification:*** La interfaz `ConjugationVerb` define `book` por entrada (9292) y la vista filtra por libro (120–124). La duplicación es el mecanismo elegido para que un mismo verbo aparezca en cada libro con su lección; cambiarlo exige rediseñar el modelo, no es un defecto del bloque auditado.
*   ***Proposed Edit:*** Ninguna.

### [Notas derivadas de metadatos estructurados] [`egm-zoom-out`] - Severity: High
*   **Affected Scope:** `11157–18484`, `9286–9291`; `conjugation-view.tsx:331–342`
*   **Discrepancy Description:** El prefijo «Урок N: I спряжение; terminaciones…» aparece 240 veces en español y su equivalente inglés 240 veces.
*   **Rationale:** Esos datos ya están en `cls`, `book`, `classes.endings` y `rules`.
*   ***AI Suggestion:*** CONTEST
*   ***Justification:*** `note` es un campo explícito de `ConjugationVerb` (9291) y el usuario pidió notas de mutación/aspecto por verbo. La vista renderiza `v.note` (297–304); eliminarlas dejaría fichas sin explicación contextual.
*   ***Proposed Edit:*** Ninguna.

### [`presentForms` sin modelo `aspect`/`tense`] [`egm-zoom-out`] - Severity: High
*   **Affected Scope:** `9286–9291`, `14853–14867`, `16995–17010`; `conjugation-view.tsx:331–342`
*   **Discrepancy Description:** El mismo campo guarda presente de НСВ y futuro de СВ, sin campo `aspect`/`tense`.
*   **Rationale:** Ya existe un modelo con `aspect`/`tense` en `ConjugationQuiz` (`7067–7074`).
*   ***AI Suggestion:*** CONTEST
*   ***Justification:*** El patrón de usar `presentForms` como futuro simple para СВ ya existía en los verbos curados iniciales y está documentado en la vista. Añadir campos cambiaría el contrato de datos sin que el usuario lo pidiera; la aclaración se resuelve con la regla propuesta en el hallazgo de comprensión correspondiente.
*   ***Proposed Edit:*** Ninguna.

### [Teoría duplicada en otras secciones] [`egm-zoom-out`] - Severity: High
*   **Affected Scope:** `9316–9318`, `9326–9344`, `18489–18511`, `8186–8255`; `i18n-data.ts:2773–2821`
*   **Discrepancy Description:** Terminaciones y lista de 11 excepciones aparecen también en `GRAMMAR_SECTIONS` y en traducciones de i18n.
*   **Rationale:** Un cambio pedagógico puede aplicarse solo en un sitio.
*   ***AI Suggestion:*** ESCALATE
*   ***Justification:*** La restricción de no ampliar otras secciones provino del usuario, fuera de los archivos disponibles para el revisor. Sin esa decisión externa el hallazgo sería válido; con ella, queda registrado para el usuario.
*   ***Proposed Edit:*** Ninguna en este bloque.

### [Chuleta de irregulares duplica fichas] [`egm-zoom-out`] - Severity: Low
*   **Affected Scope:** `18512–18518`, `9593–9608`, `9611–9626`, `10137–10152`, `10551–10566`, `10569–10584`; `conjugation-view.tsx:126–147`
*   **Discrepancy Description:** `irregulars` contiene verbos que ya tienen ficha y se renderizan dos veces.
*   **Rationale:** Son dos listas que deben mantenerse sincronizadas.
*   ***AI Suggestion:*** DECLINE
*   ***Justification:*** Nit: la chuleta es deliberadamente un resumen de consulta con razones breves, no una ficha completa.
*   ***Proposed Edit:*** Ninguna.

### [Vista vuelve a codificar metadatos] [`egm-zoom-out`] - Severity: Low
*   **Affected Scope:** `9321–9370`; `conjugation-view.tsx:57–61`, `184`, `199`, `241`, `370–373`
*   **Discrepancy Description:** `classLabelRu`, textos propios y orden `[1, 2, "irregular"]` repiten lo que ya trae `T.classes`.
*   **Rationale:** Otra fuente de verdad para conceptos ya modelados.
*   ***AI Suggestion:*** DECLINE
*   ***Justification:*** Nit de refactorización de la vista; no cambia el resultado visual ni afecta a los datos auditados.
*   ***Proposed Edit:*** Ninguna.
