# Lectura · textos rusos completos

## Objetivo

La categoría **Lectura** presenta textos rusos completos y ordenados de dominio público y fuentes CC BY-SA. El alumno confirma que terminó de leer; en ese momento el texto se oculta y aparecen **18 preguntas una por una**, sin avance automático.

Las preguntas tienen tres fases:

1. **Comprensión directa** (1-6): localizar persona, lugar, fecha, número, causa o negación.
2. **Inferencia y criterio** (7-12): motivaciones, consecuencias, contraste, actitud o idea implícita.
3. **Evidencia del texto** (13-18): identificar el hecho que sostiene cada inferencia anterior.

La compuerta es **15/18 (80 %)** con las 18 preguntas respondidas. El progreso vive solo en memoria, sin `localStorage`, `sessionStorage`, store global ni estadísticas externas.

## Corpus

`src/lib/lectura-corpus.ts` expone 72 contextos encadenados dentro de cada nivel:

| Nivel | Textos | Origen |
|------|-------:|--------|
| A1 | 18 | `Дорога в Россию 1` · cuentos populares, relatos breves y fábulas de Wikisource |
| A2 | 18 | `Дорога в Россию 2`, `Спутник` · fábulas, poesía breve y cartas de Wikisource |
| B1 | 18 | `Дорога в Россию 3, часть 1`, `Спутник` · relatos de Chejov, verso y divulgación CC |
| B2 | 18 | `Дорога в Россию 3, parte 2` · clásicos rusos y divulgación CC |

Los 49 textos nuevos se descargaron desde Wikisource y Wikipedia con `scripts/fetch-lectura-sources.mjs`, se limpiaron con `scripts/clean-lectura-sources.mjs` y se auditan con `scripts/audit-lectura-sources.mjs`. Se conserva el **original íntegro**: solo se elimina el marcado wiki, el aparato crítico y las categorías, y se redistribuye el texto en 6-12 párrafos sin cambiar palabras. Cada contexto nuevo lleva `sourceUrl` con el enlace público a la fuente; la vista ofrece **«Abrir original»**.

Cada contexto aporta 6-12 párrafos en ruso limpio y 12 tarjetas compactas. `src/lib/lectura-builder.ts` deriva de ellas las 18 preguntas y las 90 opciones (5 por pregunta), con explicaciones ES/EN para cada opción incorrecta.

Los 23 contextos iniciales son adaptaciones didácticas de las fuentes indicadas: se corrige el OCR y se suaviza la puntuación, pero no se traduce el ruso dentro de los párrafos ni se añaden datos nuevos.

## Flujo de la vista

`src/components/views/lectura-view.tsx`:

- selector de nivel A1/A2/B1/B2;
- catálogo de 18 textos por nivel con candado, notas y opción de continuar o repetir;
- vista de lectura con el texto completo en prosa corrida y enlace a la fuente;
- botón **«Ya leí el texto · empezar preguntas»** que oculta el texto;
- pregunta en ruso con guía ES/EN debajo;
- cinco opciones en ruso; al elegir se fija la respuesta y se muestran:
  - acierto o error,
  - la respuesta correcta parafraseada y el hecho literal del párrafo que la justifica,
  - el análisis de por qué cada opción incorrecta no se deduce del pasaje;
- botón manual **«Siguiente pregunta»**;
- pantalla final con 15/18, repetir o abrir el siguiente texto desbloqueado.

No hay audio, TTS, selectores de voz ni autodesplazamiento entre preguntas.

## Validación

`scripts/check-lectura.mjs` verifica:

- 72 contextos y reparto 18/18/18/18;
- `sourceUrl` HTTPS en los 49 contextos nuevos;
- 18 preguntas y 90 opciones por contexto;
- 6 de comprensión, 6 de inferencia y 6 de evidencia;
- 5 opciones distintas con `answerId` válido;
- explicaciones ES/EN en todas las incorrectas y vacías en la correcta;
- párrafos y opciones en cirílico, con símbolos latinos permitidos en divulgación científica;
- métricas derivadas del texto correcto;
- `requires` secuencial por nivel;
- media de longitud de respuesta estrictamente creciente A1 < A2 < B1 < B2;
- compuerta de sesión: 14/18 no abre, 15/18 sí abre y «repetir» borra solo las notas.

Comando: `npm run check:lectura` (o `node scripts/check-lectura.mjs`).
