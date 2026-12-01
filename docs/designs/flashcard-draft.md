# Flashcard borrador · vocabulario en contexto y verbos por frecuencia

## Alcance

Sustituye el panel vacío de la navegación «Flashcard» por un módulo propio. No modifica la vista existente «Flashcards SRS» (`view === "flashcards"`) ni la categoría antigua «Lectura» (`view === "reading"`).

Dos subsectiones:

1. **Vocabulario por capítulo y nivel.** Todas las palabras del material, sin filtrar por frecuencia ni por categoría gramatical: sustantivos (incluidos los nombres de persona y lugar, que se etiquetan como sustantivos), adjetivos, verbos, preposiciones, conjunciones, pronombres, adverbios, partículas, fórmulas comunicativas, interjecciones (`алло`) y abreviaturas. Organización `nivel → libro → capítulo → palabra`. Las letras sueltas y las sílabas de la «фонетическая зарядка» quedan fuera: son ejercicios de alfabeto, no palabras ni términos que estudiar en esta flashcard. `до` y `ка` se conservan porque además funcionan como preposición y partícula.
2. **Verbos por frecuencia.** Fuente exclusiva: `Глаголы.pdf`, extraído en `extract/glagoly-1000-az/text.txt` y normalizado en `extract/flashcard_draft/verbs-1000.json` (rangos 1–1000). El avance es por rango de uso; no se etiqueta por nivel. La columna en azerí del PDF se descarta y las traducciones son al español.

## Modelo lexicográfico canónico de la tarjeta

`src/lib/flashcard-draft/card-types.ts` define el esquema cerrado `FlashCard`:

- `anverso`: `etiquetas` (categoría, aspecto si aplica, nivel), `dato_clave` (según tipo: sustantivo = género + animado; verbo = aspecto + pareja + rección; pronombre/forma = caso + número + lema; preposición = casos que rige; adjetivo = tipo + forma corta si es irregular; palabra predicativa = construcción).
- `reverso`: `traducciones` (1–3), `forma_de` (solo si `es_forma`).
- `panel`: `esencial` (fórmula, paralelo español con `relacion` + `nota`, `ejemplo_basico` 0–2), `forma` (obligatorio según tipo), `reccion`, `aspecto_tiempo`, `polaridad`, `contextos`, `colocaciones` (3–5), `ejemplos` (3), `trampas`, `relaciones`, `pronunciacion`, `mnemotecnia`, `cultura`.
- `ejercicios`: `cloze`, `es_ru`, `eleccion` (con al menos uno válido).
- `enlaces`: `lema` (solo si `es_forma`), `pareja_aspectual`, `formas_relacionadas`.
- `calidad`: `confianza` (`alta`/`media`/`baja`) y `revisar` (lista abierta de avisos).

## Vocabulario cerrado obligatorio

`tipo`, `subtipo`, `alertas`, `registro`, `nivel`, `tema` (máx. 2) y `relacion` salen de listas cerradas con valores exactos del prompt; el validador (`scripts/check-flashcard-draft.mjs`) comprueba que ninguna tarjeta salga de ellas.

## Русский, acentos y `ё`

- Sin marcas de acento (U+0301) ni apóstrofos; `ё` siempre se conserva.
- El único campo técnico de acento es `acento_oculto` (sílaba tónica en notación técnica); nunca se muestra en la interfaz.
- Las fusiones OCR se corrigen antes de unificar; la forma normativa se muestra y la literal del PDF queda como nota de origen (`Del PDF: … | From PDF: …`).
- Las formas flexionadas usan `es_forma: true` con `lema`, caso, número y persona/género; se enseña el uso de la forma, no el paradigma completo.

## Ejemplos y calidad

Cada tarjeta tiene exactamente 3 ejemplos con la palabra objetivo en negrita, 4–10 palabras, contextos gramaticales distintos; las colocaciones tienen 3–5 entradas; la pronunciación solo aparece cuando hay trampa; los campos que no aplican son `null` o listas vacías.

El validador extiende la comprobación a: esquema canónico, listas cerradas, ausencia de acentos fuera de `acento_oculto`, `ё` coherente, ejemplos en negrita con palabra rusa, `panel.forma` obligatorio según tipo, `anverso.dato_clave` coherente con el tipo, ejercicios completos, confianza y avisos.

## Interfaz

`src/components/views/flashcard-draft-view.tsx` (tono violeta):

- Pestaña «Vocabulario por capítulo»: solo selector de nivel (A1–B2), búsqueda por forma o lema y tarjeta con anverso en ruso. El origen se lee como código compacto `Д1.01`, sin repetir el nivel. La etiqueta de categoría usa la misma paleta que el etiquetador POS de «armar oraciones» (sustantivo azul, verbo verde, adjetivo ámbar, pronombre morado, preposición naranja, adverbio rosa, conjunción gris, partícula/fórmula/interjección rojo); en sustantivos se añade una etiqueta de género (`f` en rosa, `m` en azul, `n` en verde, `pl` en ámbar). El reverso muestra el esquema visual «fórmula general → aplicaciones → en detalle / en contexto / en contexto», todos los sentidos y ejemplos; se han retirado los sentidos fonéticos y el bloque «RELACIONADO CON».
- Pestaña «Verbos por frecuencia»: selector de rango (bloques de 25), anverso con código `Гл.NNNN` e infinitivo, reverso con aspecto, traducción, formas usuales y ejemplos.
- El avance (`Tarjetas vistas`) es solo de sesión; no se escribe en `localStorage` ni `sessionStorage`.

Las cadenas de UI están en `src/lib/i18n.ts` bajo el prefijo `flashDraft*`, en español primero y con su equivalente en inglés.

## Fuentes

- `ДОРОГА РОСИИЮ 1/CAP 001.pdf` … `CAP 003.pdf`: texto extraído por `scripts/extract-flashcard-draft.py` a `extract/flashcard_draft/doroga1-cap00X.txt`.
- `extract/flashcard_draft/inventory-cap00X.json`: inventario de tokens con frecuencia y líneas de origen. `scripts/build-flashcard-draft-inventory.py` separa los fragmentos fonéticos sueltos (sílabas, letras, transcripciones entre corchetes y encabezados) en un apartado `excluded` auditado. Los tokens fonéticos que llegaron al apartado `included` se documentan, pero `index.ts` los excluye de las tarjetas mediante `FLASHCARD_DRAFT_EXCLUDED_TOKENS`.
- `extract/flashcard-draft/existing-vocab-map.json`: traducciones ya presentes en la app, reutilizadas cuando el token coincide.
- `extract/flashcard-draft/verbs-1000.json`: lista de frecuencia normalizada.

## Nota de uso de pronombres

Las **45 tarjetas con etiqueta `pronombre`** del piloto llevan `usage`. Cuatro notas (`кто`, `это`, `моё`, `себе`) se redactaron junto a la tarjeta; el resto se centralizó en `src/lib/flashcard-draft/pronoun-usage.ts` y se inyecta al unificar variantes de mayúsculas. En total **68 tarjetas** tienen nota de uso y **8** llevan detalles puntuales. El bloque «Cómo se usa» del reverso va **de lo general a lo particular**:

1. **Fórmula general**: declara primero la categoría del acompañante y después el caso o la regla (`вам + verbo (нсв / св) → dativo`, `на + sustantivo → acusativo (dirección) / preposicional (lugar)`). El destino de la flecha se resalta en ámbar. Cuando el acompañante es un verbo se indica su aspecto.
2. **Aplicaciones**: cada realización concreta, con su desenlace. Se corrige el orden de la combinación según el término: `вам + позвонить (св) → dativo`, pero `посмотреть (св) на рисунки → acusativo`, `о каком рисунке → preposicional` o `рисунки или фотографии → opciones`.
3. **En detalle** (opcional): pares de ejemplo ruso y matiz bilingüe, solo cuando hay algo que distinguir. Para `на`: `посмотреть на рисунки` = dirección (acusativo) frente a `на рисунке` = posición (preposicional).
4. **Nota puntual** (opcional): solo aparece cuando el término lo amerita, por ejemplo pares que se confunden (`ли` / `или`) o matices de uso. Las lecturas defectuosas y las fusiones del OCR ya no generan notas de tarjeta: se corrigen en `ocr-fixes.ts` y la forma literal del PDF queda como nota ámbar del ejemplo correspondiente.
5. **En contexto**: explicación final en español e inglés con la regla general, la concordancia o la cópula omitida en presente.

`general`, `patterns`, `details` y `note` se toman de `usage-overrides.ts`, donde están curados para las 68 tarjetas; `index.ts` solo los asocia a cada entrada. Las etiquetas de caso se traducen al inglés en la interfaz. El validador exige que toda tarjeta con nota tenga fórmula general con «→», aplicaciones con desenlace, explicación ES/EN, y que `details` y `note`, si existen, estén completos en ambos idiomas. Cada nota se apoya en los ejemplos ya presentes en el sentido; los añadidos se marcan `elaborado` cuando no son cita del libro.

Además hay una **muestra de calibración** que cubre las 11 etiquetas presentes en el piloto. Las notas están en `src/lib/flashcard-draft/sample-usage.ts` y se aplican por forma literal cuando la tarjeta no trae una nota propia ni es pronombre: tres sustantivos, tres verbos, tres adjetivos, tres preposiciones, la conjunción, tres adverbios, tres partículas, la interjección, tres fórmulas y dos expresiones. `abreviatura` es una etiqueta del tipo pero todavía no aparece en los capítulos del piloto; `letra` y `sílaba` ya no generan tarjetas. El validador comprueba que **cada etiqueta presente tenga al menos una nota**.

## Dinámica de la tarjeta

La tarjeta Study tiene dos caras con giro 3D: anverso en ruso y reverso con la traducción. Al hacer clic en la tarjeta (o pulsar Enter/Espacio con el foco en ella) se revela la traducción; debajo de la tarjeta aparece entonces el panel «Detalles» en el flujo normal de la página, con la fórmula de uso, las conjugaciones y los ejemplos. «Volver al ruso» cierra el reverso y oculta los detalles; «Siguiente» pasa a la tarjeta siguiente y la deja en ruso. El estado de giro y de sesión no se guarda en almacenamiento persistente.

## Validación

```
$env:PYTHONIOENCODING='utf-8'; python scripts/extract-flashcard-draft.py --write
$env:PYTHONIOENCODING='utf-8'; python scripts/build-flashcard-draft-inventory.py
$env:PYTHONIOENCODING='utf-8'; python scripts/split-flashcard-draft-inventory.py
node scripts/build-flashcard-draft-vocab-map.mjs
node scripts/check-flashcard-draft.mjs --all --review
```

`check-flashcard-draft.mjs` verifica:

- cobertura literal de los capítulos del piloto (1: 195, 2: 173, 3: 149 tokens) y progresión de frecuencia de los verbos (1–100).
- esquema canónico `FlashCard`, listas cerradas (`tipo`, `subtipo`, `alertas`, `registro`, `nivel`, `tema`, `relacion`), `acento_oculto` único y coherente, `ё` conservado.
- ejemplos: tres por tarjeta, palabra objetivo en negrita, palabra rusa, contexto gramatical distinto, 4–10 palabras.
- `panel.forma` obligatorio según tipo y `anverso.dato_clave` coherente con el tipo.
- ejercicios: al menos uno de `cloze`, `es_ru` o `eleccion` completo.
- calidad: confianza y avisos (`revisar`).
- modo revisor: emite `{"veredicto":"ok|corregir|rechazar","errores":[...]}`.

Estado del piloto: 360 tarjetas canónicas (260 de vocabulario: Урок 1: 79, Урок 2: 102, Урок 3: 79; 100 verbos de frecuencia con rangos 1–100) con 1080 ejemplos, 0 avisos abiertos y 0 tarjetas sin `acento_oculto`.

La extracción definitiva de verbos filtra solo infinitivos cirílicos: el PDF intercala la traducción azerí con la misma numeración, por lo que una primera pasada introdujo formas como `olmaq` y fue corregida antes de validar.

## Pendiente para escalar

- Resto de capítulos de «Дорога в Россию» 1, 2 y 3 y de «Спутник», con el mismo criterio de cobertura literal.
- Niveles A2/B1/B2: cruzar con ТРКИ, dictado, escucha y lectura para completar vocabulario que no aparece en los libros.
- Verbos 101–1000: bloques de 25 con el mismo formato.
- Añadir referencias `relatedTo` a módulos concretos cuando la palabra aparezca realmente en ellos.
