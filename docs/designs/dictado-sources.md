# Dictado · origen y corpus didáctico

## Política vigente

El corpus de Dictado es **contenido didáctico original**. Las frases se crean para practicar escucha y ortografía; no copian libros, exámenes ni grabaciones. Los niveles se asignan por vocabulario, gramática y dificultad, no por la procedencia del texto.

Esta política sustituye la anterior política de fidelidad a PDFs. Ya no se exige `pdf-inspired`, ruta `.pdf`, número de página ni aviso `NO oficial` en las fichas. La etiqueta visible es `Contenido didáctico original · <nivel>` y el tooltip añade `creado para práctica`.

## Estructura

| Nivel | Unidades | Frases por unidad | Frases totales | Contenido principal |
| --- | ---: | ---: | ---: | --- |
| A1 | 34 | 8 | 272 | Saludos, familia, presente, preguntas, casos básicos, tiempo, ortografía inicial. |
| A2 | 30 | 9 | 270 | Transporte, planes, trabajo, salud, pasado, indicaciones y comparaciones. |
| B1 | 30 | 10 | 300 | Opinión, causa y efecto, medios, cultura, condiciones, pasiva y participios. |
| B2 | 30 | 11 | 330 | Discusión pública, economía, derecho, tecnología, análisis y registro formal. |

La extensión crece por nivel; el número de palabras dentro de cada frase se mantiene. `DICTADO_PHRASE_TARGETS` fija las casillas y `makeText()` añade frases de cierre deterministas cuando faltan, sin tocar el vocabulario objetivo.

Los IDs se conservan (`a1-01`…`a1-34`, `a2-01`…`a2-30`, `b1-01`…`b1-30`, `b2-01`…`b2-30`). Cambian los títulos, las frases, el foco y el vocabulario; el orden de estudio está declarado en `DICTADO_PROGRESS_ORDER`.

Cada unidad define `focus` y `targetWords`. Las palabras objetivo tienen forma rusa, traducción `es`, traducción `en` y una categoría de `DICTADO_VOCAB_CATEGORIES`. El mismo vocabulario alimenta el panel y la práctica de palabras; no se crea un almacén paralelo.

Además del vocabulario base de cada unidad, los bancos `dictado-vocab-{a1,a2,b1,b2}.ts` aportan palabras nuevas curadas. `dictado-vocab-bank.ts` las reparte en orden de estudio hasta alcanzar 520 en A1, 550 en A2, 580 en B1 y 600 en B2. El filtro es global: una palabra usada en un nivel no se reutiliza como nueva en otro. Las unidades más tempranas reciben menos incorporaciones que las posteriores, para que el vocabulario consolidado crezca con el curso.

## Audio y atribución

El audio se genera con el TTS actual, frase por frase, sin autoplay y sin MP3 nuevos. No es una grabación original ni material oficial. Una voz no rusa invalida la frase para la corrección. La nota de procedencia se renderiza desde el propio dato del corpus y aparece en el tooltip de `Origen`.

## Verificación

`node scripts/check-dictado.mjs` valida el corpus y los fixtures de progreso:

- 124 IDs únicos, 1172 frases, 4 niveles con recuentos esperados y extensión exacta por nivel (8/9/10/11 frases).
- Etiqueta `Contenido didáctico original`, `kind: "original-didactic"` y `contentVersion: 5`.
- Focos y categorías conocidos; traducciones completas; sin palabra objetivo repetida dentro de una unidad, de un nivel ni reutilizada como nueva en otro nivel.
- Frases en ruso, sin marcadores de audio, claves ni caracteres no rusos; `?` solo al final.
- Orden progresivo declarado, iniciadores de nivel y cadena de desbloqueo alcanzable.
- Al menos 500 palabras nuevas por nivel (objetivos 520/550/580/600), crecimiento entre niveles y reparto en categorías.

Los datos antiguos de páginas PDF y decisiones de limpieza quedan fuera de este documento y de la UI.
