# Red Kalinka — banco de ítems trazable y auditable

*Autor: EGM Synthesizer / Fecha: 2026-12-02 / Estado: BRAINSTORM (draft) / Sustituye a: enfoque implícito de `src/lib/redkalinka-data.ts` (559 ítems sin trazabilidad) / Fuentes: `extract/extra/text.txt`, `extract/kalinka_b/text.txt`, `extract/SOURCES.md`, `src/lib/redkalinka-data.ts`, `src/components/views/exercises-view.tsx`, `src/lib/store.ts`, `src/hooks/use-tts.ts`, `prisma/schema.prisma`*

## Resumen

La hipótesis propone reemplazar 559 ejercicios hardcodeados por un banco trazable de 2.500–3.000 ítems extraídos de los PDF A1–A2 y B1–B2 de Red Kalinka, con auditoría automática de cobertura total, mecánicas originales preservadas, distractores de formas rusas reales, autoevaluación en tareas abiertas y retiro del banco viejo solo tras auditoría en verde. El objetivo de trazabilidad es correcto; la hipótesis no es ejecutable en una sola entrega sin resolver cinco puntos: la auditoría sería circular sin manifiesto independiente, B1–B2 no es parseable de forma fiable desde el `text.txt` actual, el alcance inicial omitía nominativo/ejercicios mixtos, el modelo plano no representa los tipos de tarea, y la regla de distractores choca con opciones no-palabra del PDF y con la ausencia de léxico morfológico.

**No se puede prometer en una sola entrega:** cobertura total de B1–B2 sin transcripción manual, extracción automática B1–B2, generación automática de distractores, explicaciones únicas ES/EN por ítem sin presupuesto editorial, ni publicación pública verbatim sin revisar licencia. **Condición mínima para cualquier promesa de cobertura:** manifiesto independiente por página/ejercicio/ítem, auditoría bidireccional, muestreo humano y reporte versionado.

### Decisiones cerradas (usuario)

1. **Unidad de cobertura:** cada ítem o hueco del PDF, no cada ejercicio numerado. 2.500–3.000 es estimación; el número real sale de extracción/auditoría. *Decisión cerrada; magnitud estimada.*
2. **Fidelidad:** mantener el tipo original de cada tarea, aunque exija varias interfaces nuevas. *Decisión cerrada.*
3. **Trampas:** solo formas rusas reales casi correctas; faltas de ortografía deliberadas únicamente en ejercicios de corrección de errores. *Decisión cerrada.*
4. **Tareas abiertas:** respuesta modelo visible + autoevaluación del usuario, sin IA. *Decisión cerrada.*
5. **Alcance de la v1:** cobertura total, incluido nominativo, ejercicios mixtos y B1–B2; si el spike de extracción falla, B1–B2 se transcribe a mano. *Decisión cerrada; aumenta coste y plazo.*
6. **Opciones inválidas del PDF:** se reescriben con formas rusas reales; la opción original se conserva en el manifiesto como evidencia. *Decisión cerrada.*
7. **Avance:** dos contadores separados, «intentado» y «dominado». Intentado avanza al responder; dominado solo con acierto sin revelar la respuesta. *Decisión cerrada.*
8. **Explicaciones:** regla por ejercicio + nota breve solo en trampas, excepciones o errores frecuentes; no una explicación única por ítem. *Decisión cerrada.*
9. **Uso:** app privada, solo para uso personal; se mantiene la atribución a Red Kalinka y no se redistribuye el contenido. Una publicación pública queda bloqueada hasta aclarar licencia. *Decisión cerrada.*

### Lentes y estado

| Lente | Estado | Aporta principalmente |
|---|---|---|
| `egm-design` | completed | Auditoría circular, nominativo/mixtos, B1 pilot por coordenadas, distractores con procedencia, modelo Task/Item, legal/TTS, staging por slice |
| `egm-codebase-details` | completed | Evidencia de código/store/i18n/Prisma, defectos legacy, H6 enlace lección→ejercicios, reutilización `gameStats`/`@dnd-kit` |
| `egm-zoom-out` | completed | Simplicidad, YAGNI, 5 arquetipos, sin Prisma, contenido estático, gates, coste contenido > UI |
| `egm-comprehension` | completed | Glosario, ambigüedades, reglas de autoevaluación/progreso, claridad UI, inventario canónico |
| `egm-implementation-readiness` | completed | Plan por fases, DoD verificable, decisiones bloqueantes, audit fail-closed, normalización/comparación |
| `egm-structural` | completed | Arquitectura del brief, verificación como sección propia, separación decisiones/etapas/migración |

### Glosario mínimo

| Término | Definición operativa |
|---|---|
| **Ítem** | Unidad evaluable mínima con respuesta/criterio y trazabilidad a fuente. Unidad de cobertura. |
| **Hueco** | Posición en enunciado que el usuario completa/selecciona; genera uno o más ítems. |
| **Ejercicio** | Bloque numerado del PDF (`Exercise N`); agrupa ítems y define instrucción/tipo. |
| **Manifiesto** | Inventario fuente independiente (libro, caso, ejercicio, ítem, página, tipo, clave) usado como denominador; no se genera desde el banco. |
| **Cobertura verificada** | Ítem con ancla en manifiesto, esquema válido, respuesta/estado de revisión y sin conflicto abierto; no es un conteo de UI. |
| **`keyAnswer`** | Respuesta según clave/fuente; puede diferir de `canonicalAnswer` si hay conflicto documentado. |
| **Autoevaluado** | Valoración del usuario en tarea abierta tras ver respuesta modelo; nunca equivale a correcto/dominado objetivo. |

## Análisis

**Veredicto:** aprobar solo Fase 0 (inventario, extracción piloto y decisiones). No construir UI nueva ni prometer “cobertura total” hasta tener manifiesto independiente, taxonomía real y política de conflictos.

### 1. Cobertura total: verificable solo con denominador independiente

La auditoría es circular si el manifiesto sale del mismo parser que genera el banco: un ítem perdido por OCR no existe para el audit y el 100% pasa. `extract/SOURCES.md` promete marcadores `===== PAGE n =====`, pero no existen en los `text.txt` actuales. En B1–B2, el inventario tiene 94 líneas con “Exercise” sucias/duplicadas y la clave no es usable desde la extracción lineal; en A1–A2 hay 182 encabezados que mezclan cuerpo y clave.

**Regla:** `cobertura = manifest_items - missing - unresolved_conflicts == 0` y `bank_items_not_in_manifest == 0`. El audit produce `audit-report.json` versionado; la UI solo lo lee. Añadir muestreo humano (≥10% por ejercicio/lote), hash de PDF/fuente y `contentVersion`. Declarar cobertura por libro/slice: “A1–A2 verificado” y “B1–B2 no verificado” son estados válidos; “100% del PDF” no se afirma sin manifiesto firmado y límite explícito.

### 2. Hechos verificados y estado del corpus

| Dato | Valor | Estado | Fuente |
|---|---:|---|---|
| Ítems legacy en código | 559 (279 A1–A2, 280 B1–B2), 5 casos, sin nominativo | verificado | `src/lib/redkalinka-data.ts` |
| Campos legacy | `id, caseId, level, sentence, nominative, answer, options, hintEs, hintEn` | verificado | `redkalinka-data.ts:3-13` |
| UI legacy | selector caso/nivel; choice o typing; progreso solo sesión; `recordMistake`; sin estado por ítem | verificado | `src/components/views/exercises-view.tsx` |
| Encabezados A1–A2 | 182 “Exercise N”; clave presente pero mezclada con cuerpo | extraído | `extract/extra/text.txt` |
| Encabezados B1–B2 | 94 líneas con ruido/duplicados; texto 2 columnas entrelazado/duplicado | extraído, no confiable | `extract/kalinka_b/text.txt`, `kalinka_inventory_kalinka_b.txt` |
| Clave B1–B2 | Bloques legibles existen, pero extracción lineal los rompe; no usable tal cual | verificado por inspección | `extract/kalinka_b/text.txt:7969+` |
| Marcadores de página | Prometidos en SOURCES, ausentes en artefactos | verificado | `extract/SOURCES.md:4` |
| Herramientas | `pypdf` disponible; no pymupdf/pdfplumber/pdftotext/tesseract/magick | verificado | entorno reportado |
| Nominativo en PDF A1–A2 | Capítulo/ejercicios presentes; app lo filtra | extraído/verificado | `extract/extra/text.txt:337-557`, `exercises-view.tsx:119` |
| Estimación ítems | 2.500–3.000 | estimado, no auditado | hipótesis usuario |

### 3. Extracción y normalización

**A1–A2:** viable. Re-extraer por página con `pypdf`, generar page-map real, separar cuerpo de clave, normalizar espacios intra-palabra con acento combinante, `ё/е` para comparación, NFC y colapso de espacios. Usar `keyAnswer` crudo + `canonicalAnswer`/`accepted[]`.

**B1–B2:** no viable con `text.txt` actual. Alternativa concreta sin instalar herramientas nuevas: `pypdf` `page.extract_text(visitor_text=...)` para capturar `(x,y,texto)`, dividir por gutter (mitad de ancho), ordenar por columna/y, deduplicar variantes por proximidad/calidad y normalizar lookalikes latinos→cirílicos. Probar `extraction_mode="layout"` si la versión lo soporta. Segmentar ejercicios con regex tolerante y mapear clave por bloque. **Criterio de corte:** 3 ejercicios (~60 ítems) con 0 duplicados, numeración 1..N recuperable y <2% error en revisión en 1 día. Si falla: transcripción manual asistida desde PDF visual, clave reconstruida en CSV; B1–B2 queda fuera de v1 o “no verificado”.

### 4. Modelo de ítem y tipos de tarea

`RedKalinkaExercise` actual no soporta trazabilidad, procedencia, variantes, revisión ni progreso por ítem. Extenderlo con opcionales crea un cajón.

**Modelo mínimo:** `Exercise` (book, level, caseIds/primaryCase, exerciseNo, pdfPage/printedPage, taskType, instruction, ruleRef) + `Item` (stableId, sourceKey, itemNo, prompt/gaps, keyAnswer, canonicalAnswer, accepted[], answerStatus, reviewStatus, legacyId?). `taskType` como unión discriminada; prohibido `payload: any`. `answerStatus`: `keyed | derived | open | missing | conflict`.

| Arquetipo | Cubre | Validación mínima | Interfaz |
|---|---|---|---|
| `choice` | subrayar/elegir opción | 2–5 únicas, 1 correcta, origen pdf/curated, sin duplicados normalizados | Choice |
| `gap_fill` | huecos, transformar, completar | respuesta canónica + `accepted[]`, normalización | Input/typing + CyrillicKeyboard |
| `classify` | poner en columna/categoría | token→bucket válido | Click-assign (DnD opcional; `@dnd-kit` ya existe) |
| `correct_error` | encontrar/corregir error | errorSpan/texto, corrección válida; faltas deliberadas solo aquí | Selección/corrección + diff |
| `order` | ordenar (solo si existe en corpus) | orden esperado completo | Reordenar por clics |
| `open` | componer/preguntas/respuesta libre | `modelAnswer` obligatoria, sin score objetivo | Modelo + autoevaluación |

Confirmar taxonomía real en E0: el PDF tiene más etiquetas que las 5 listadas en la hipótesis; consolidar en ≤6 arquetipos.

### 5. Interfaces por tipo de tarea

**Imprescindibles (según inventario):** shell común (enunciado original, procedencia, feedback, siguiente), choice, gap/fill, correct, open. **Condicionales:** classify y order solo si el inventario los confirma en volumen. **Lujo/YAGNI:** una UI por etiqueta PDF, drag-drop pulido, audio por ítem, CMS/editor, visor PDF embebido, animaciones, IA, dashboard complejo. La mecánica la define la tarea, no `inputMode` global.

### 6. Política de distractores

La regla “formas rusas reales casi correctas” es correcta pero incompatible con generación automática sin léxico. El banco legacy ya contiene no-palabras/opciones duplicadas (`жизню/жизня`, `экскурсие`, `12-ти/12-ю/12-м`, `России` duplicado).

**Política v1:** no generar distractores en runtime. Las opciones del PDF se revisan: las que no son palabras rusas válidas se reescriben con formas reales y la original se conserva en `sourceOption` como evidencia. Los distractores nuevos son curados con `source`, `verifiedBy`, `errorTag` (caso/número/género/aspecto/preposición). Invariantes: única correcta, sin duplicados tras normalizar, no variante aceptada, no no-palabra, no falta deliberada salvo `correct_error`. Si no hay 3 distractores verificados, reducir opciones o usar escritura. La tensión de opciones no-palabra en PDF queda resuelta por reescritura, no por exclusión.

### 7. Progreso, autoevaluación y estados

Estado actual: score de sesión, `recordMistake` cap 200; `recordGameAttempt` existe en `store.ts` pero no se usa en ejercicios. No hay pendientes/hechos/fallados por ítem.

**Máquina de estados mínima:** `pending | attempted | objective_correct | objective_failed | self_ok | self_review | mastered`. Separar contadores auto-objetivo y autoevaluado. `self_ok/self_review` nunca incrementan mastery, precisión ni score objetivo. Revelar modelo deshabilita `mastered` en esa sesión. Avance nunca bloqueado. “Fallado” debe definirse (último intento vs. histórico) y mostrarse con etiqueta clara.

Persistencia: Zustand/localStorage aditivo, compatible con export/import actual. No Prisma para contenido/progreso en v1. No usar `mistakes` como fuente de cobertura.

### 8. Extracción B1–B2 y evidencia

B1–B2 no se puede ingerir desde `text.txt` actual (columnas entrelazadas, duplicado, lookalikes). La clave tiene bloques legibles pero no mapeables de forma fiable por extracción lineal. Ruta sin herramientas nuevas: pypdf por coordenadas + dedupe + segmentación + mapeo manual de clave en CSV. Si el pilot falla, transcripción manual asistida. No prometer automatización total.

### 9. Riesgos y límites

| Riesgo | Sev. | Mitigación |
|---|---|---|
| Auditoría circular / número de UI | 🔴 | Manifiesto independiente, audit bidireccional, `audit-report.json`, muestreo humano, hash fuente |
| B1–B2 no parseable | 🔴 | Spike pypdf coordenadas; fallback transcripción manual; B1–B2 fuera de v1 si falla |
| Alcance nominativo/mixtos incompatible con modelo | 🔴 | D3: incluir nominativo o excluir con renombre; `caseIds[]` para mixtos |
| Distractores no-palabra / regla imposible sin léxico | 🔴 | Reescritura curada con formas reales; sin generación runtime; fallback escritura |
| Modelo plano/cajón desastre | 🔴 | Task/Item + unión discriminada + Zod; sin `payload:any` |
| Licencia/copyright de PDFs en producción abierta | 🔴 | Verificar permiso/licencia antes de publicar contenido verbatim |
| Coste editorial ES/EN y revisión humana | 🟡 | `ruleRef` por ejercicio + notas; ES primero; medir throughput en E2 |
| Autoevaluación infla progreso | 🟡 | Estados/contadores separados; nunca mastery |
| Legacy defectuoso contamina banco | 🟡 | Congelar, no migrar en bloque; sourceKey obligatorio; crosswalk |
| Bundle/perf y TTS cuota | 🟡 | Datos por libro/caso, dynamic import, caché TTS por hash/rate limit |
| Comparación escrita frágil (`ё/е`, estrés, variantes) | 🟡 | `normalizeRu()` + `accepted[]` + tests |

## Objetivos y no-objetivos

### Objetivos

| Objetivo | Criterio falsable | Evidencia |
|---|---|---|
| Trazabilidad por ítem | 100% ítems publicados tienen sourceKey, libro, ejercicio, página, tipo, respuesta, reviewStatus | `audit-report.json` |
| Cobertura auditable por slice | `check:kalinka` pasa por slice con 0 faltantes, 0 sobrantes, 0 conflictos abiertos | CI/script |
| Fidelidad de mecánica | Cada ítem publicado usa arquetipo correspondiente al tipo inventariado | manifest + renderer-map |
| Progreso honesto | Autoevaluación no incrementa score/mastery objetivo; contadores separados | tests de progreso |
| Retiro seguro del legacy | Legacy retirado solo tras audit verde y release de convivencia con flag | gate E5 |

### No-objetivos

| No-objetivo | Tipo | Motivo |
|---|---|---|
| Generación automática de distractores/explicaciones por IA | permanente (YAGNI) | Riesgo lingüístico y coste de verificación |
| Prisma/DB/sync multi-dispositivo en v1 | aplazado | Sin caso de uso; Zustand basta |
| CMS/editor de contenido | permanente (YAGNI) | CSV/JSON + PR revisado suficiente |
| B1–B2 antes de spike válido | aplazado (gate) | Extracción actual no confiable |
| Migrar 559 legacy en bloque | permanente | Sin sourceKey no cuentan para cobertura |
| 12 UIs bespoke, drag-drop pulido, audio por ítem, SRS completo | permanente/aplazado | Coste alto, valor marginal en v1 |

## Alternativas evaluadas

| Alternativa | Qué resuelve | Por qué se rechaza / riesgo | Se reconsidera si |
|---|---|---|---|
| Parser regex sobre `text.txt` B1–B2 | Barato | Duplicado/entrelazado; cobertura falsa | Nunca, salvo texto re-extraído limpio |
| Migrar 559 y parchear | Reutiliza trabajo | Sin trazabilidad/página/tipo; defectos contaminan | Solo crosswalk manual ítem a ítem |
| Opción múltiple para todo | Simplifica UI | Rompe fidelidad y carga cognitiva | Nunca default; solo modo práctica etiquetado |
| Distractores generados por reglas/runtime | Escala | No-palabras/formas válidas sin léxico | Hay validador morfológico + revisión humana |
| Autoevaluación cuenta como correcto | Simplifica progreso | Infla métricas | Nunca |
| Una UI genérica | Menos código | No representa clasificar/corregir/ordenar fielmente | Solo tipos raros con fallback modelo+self-assess |
| Prisma/DB desde v1 | Centralización | Infra sin necesidad; schema plantilla | Requisito multi-dispositivo real |
| “100% del PDF” como claim de UI | Marketing simple | No demostrable; ignora manifiesto/clave incompleta | Nunca; usar “verificado vX por slice” |

## Migración y datos heredados

### Mapa 559 → banco nuevo

- Congelar `src/lib/redkalinka-data.ts` como legacy read-only. No contar como cobertura.
- Inventariar y normalizar; deduplicar por texto+respuesta normalizados.
- Asignar `sourceKey` solo con ancla verificada en manifiesto. Sin `sourceKey`, fuera de auditoría o archivado con motivo.
- Conservar `mistakes` existentes (guardan texto); no prometer migración de progreso por ítem inexistente.

### Duplicados

- Detectar por clave normalizada (minúsculas, ё→е, estrés/espacios/puntuación según política) y por `mergedFrom`.
- Opciones duplicadas dentro de un ítem son defecto bloqueante del ítem.

### Discrepancias clave PDF vs respuesta esperada

- `keyAnswer` conserva fuente; `canonicalAnswer` es la aceptada. Discrepancia = fila en `conflicts.csv` con evidencia, revisor y decisión.
- Ningún conflicto abierto entra en “verificado”. Retiro del legacy requiere 0 conflictos abiertos o aceptados explícitamente y documentados.

## Decisiones clave y plan por etapas

### Decisiones pendientes

| ID | Decisión | Owner sugerido | Entrada | Salida | Bloquea |
|---|---|---|---|---|---|
| D1 | Regla de unidad de cobertura por tipo (hueco/token/línea/respuesta) | Producto+Contenido | Inventario real | `coverage-rules.md` | E1 |
| D2 | Opciones no-palabra del PDF: conservar `origin:pdf` o reautorizar | Producto+Lingüista | Lista de casos | **Resuelta: reescribir con formas reales; original en manifiesto** | — |
| D3 | Incluir nominativo y ejercicios mixtos (`caseIds[]`) | Producto | Capítulo nominativo + mixtos | **Resuelta: se incluyen** | — |
| D4 | B1–B2: transcripción manual si spike falla | Producto+TL | Spike E0 | **Resuelta: transcripción manual aprobada** | — |
| D5 | Explicaciones: `ruleRef`+notas vs texto único por ítem | Producto+Contenido | Muestra 20 ítems | **Resuelta: regla por ejercicio + nota en trampas/errores** | — |
| D6 | Semántica de pendiente/hecho/fallado/dominado/autoevaluado | Producto | Máquina de estados | **Resuelta: dos contadores, intentado y dominado; autoevaluación no suma dominado** | — |
| D7 | Persistencia local aditiva vs DB | TL | `store.ts`, `schema.prisma` | Decisión técnica | E3 |
| D8 | Normalización y `accepted[]` (`ё/е`, estrés, variantes) | TL+Contenido | Casos reales | `normalizeRu()` + tests | E3 |
| D9 | Licencia/permiso para publicar contenido verbatim | Producto/Legal | PDFs/licencia titular | **Resuelta: uso privado con atribución; publicación pública bloqueada** | — |

### Etapas

| Etapa | Entregable | Criterio de salida (DoD) | Esfuerzo | Depende de |
|---|---|---|---:|---|
| E0. Inventario y spike | Re-extracción por página A1–A2; spike coordenadas B1–B2; page-map; taxonomía real; muestra manual | Páginas con marcador real; 3 ejercicios B1–B2 evaluados; `coverage-rules.md` borrador | 2–4 días | D1,D3 |
| E1. Schema + auditoría | Zod schema, manifest format, `check:kalinka` fail-closed, fixtures | Audit detecta faltante/sobrante/duplicado/conflicto/página fuera de rango; `tsc` limpio | 3–4 días | E0,D1,D8 |
| E2. A1–A2 verificado | Manifest + banco A1–A2, crosswalk legacy, conflictos | 100% anclas A1–A2 cubiertas, 0 conflictos abiertos, muestreo humano OK | 5–8 días | E1,D2,D3 |
| E3. Renderers y progreso | 4–6 arquetipos, scoring normalizado, estados por ítem, UI auditoría/progreso | Tests scoring/progreso pasan; autoeval no suma mastery; build OK; bundle medido | 5–8 días | E1,E2,D6,D7,D8 |
| E4. B1–B2 verificado | Transcripción manual asistida o extracción validada; clave reconstruida | Audit B1–B2 verde; 0 conflictos abiertos | 8–12 días | E0,E1,D4 |
| E5. Switch y retiro legacy | Flag nuevo banco default, convivencia una release, retiro legacy | Audit global verde, crosswalk completo, legacy removido en PR separado | 2–3 días | E2-E4,D9 |

### Esfuerzo total

**Rango:** 5–7 semanas calendario con revisor ruso a tiempo parcial; 8–12 semanas sin revisor dedicado o si B1–B2 requiere transcripción manual extensa. **Confianza:** baja-media hasta cerrar E0. El cuello de botella es extracción/revisión lingüística, no código React. Primera métrica útil: ítems verificados por día tras piloto E2.

## Preguntas abiertas

| # | Pregunta | Owner sugerido | Bloquea | Límite sugerido |
|---|---|---|---|---|
| Q1 | ¿Qué cuenta como ítem en clasificar/transformar/corregir/abiertas? | Producto+Contenido | E1 | Antes de E1 |

## Estimación de esfuerzo

Ver tabla de etapas. No comprometer fecha con “2.500–3.000 ítems” hasta medir E0/E2. Coste dominante: 200–400 horas de revisión/curación de contenido (respuesta, distractores, conflictos, QA), más transcripción manual B1–B2 si el spike falla. Infraestructura/runtime no es el cuello de botella.