# Etapa 9 — Preparación para implementación

* **Objetivo:** `docs/designs/dictado-desbloqueo-secuencial.md`, DetailedRange líneas 71–76.
* **Revisores:** `egm-implementation-readiness`, `egm-codebase-details` y `egm-style`.
* **Conclusión inicial:** el staging no ejecuta el cambio que reproduciría y corregiría el fallo informado. Ninguna de las cuatro etapas nombra `src/components/views/dictado-view.tsx`, `start()` ni `TEMP_UNLOCK_ALL_LEVELS`. El plan puede completarse y dejar el botón *Empezar dictado* igual: las tarjetas siguen pareciendo abiertas, pero el clic muestra `dictLockedReason` y sale antes de `setSelectedId(id)`.

## 🔴 Blocker

### B1 — El plan no incluye el archivo ni la función que produce el fallo

**Fuentes:** preparación, codebase y estilo; líneas 71–76; `dictado-view.tsx` líneas 99, 110–115, 242, 306–307, 530–534, 1594–1604, 1634–1645 y 1653–1668.

`renderCard` aplica el override temporal en la línea 242 y habilita el botón en las líneas 306–307. `isLevelUnlocked` y `candidates` también lo aplican en las líneas 110 y 1635. Pero `start()` calcula `allowed = levelUnlocked && model.unlocked.has(id)` en las líneas 1655–1658, sin override. Con `TEMP_UNLOCK_ALL_LEVELS = true` y progreso vacío, pulsar cualquier texto no inicial muestra el aviso de bloqueo y nunca entra al ejercicio. Ninguna etapa del staging toca esa ruta.

**Corrección necesaria:** añadir una etapa antes de la validación que nombre `src/components/views/dictado-view.tsx` y `start(id, nextMode)`. Unificar la decisión de acceso en una sola función, por ejemplo `canStartText(id, nextMode, ctx)`, y usarla tanto en `renderCard` como en `start()`. El equivalente mínimo es hacer que `start()` aplique el mismo override que `renderCard` cuando el flag está activo.

**Criterio observable:** con flag `true` y progreso vacío, las 124 tarjetas entran al ejercicio en modo `reinforcement` sin mostrar `dictLockedReason` ni `dictLevelLocked`. Con flag `false` y progreso vacío, solo `a1-07` entra; A2, B1 y B2 permanecen bloqueados como niveles.

### B2 — La etapa 1 pide cambiar una regla que ya está implementada

**Fuentes:** preparación y codebase; línea 73; `dictado-progress.ts` líneas 196–216, 427–435 y 438–462.

«Cambiar la función de desbloqueo en `src/lib/dictado-progress.ts` para usar la cadena de aprobaciones» no identifica si se refiere a `computeUnlocks` o `deriveProgress`. Además, `computeUnlocks(deps, approvals, starterId)` ya siembra el texto inicial y abre `N+1` solo si `approvals[N]` existe. `deriveProgress` ya lo consume. Un implementador que busque una función de cobertura del 25 % no la encontrará y podría reescribir lógica correcta, mientras el fallo real en la vista queda intacto.

**Corrección necesaria:** convertir la etapa en instrucción de reutilización: conservar `computeUnlocks`, `deriveProgress` y `recomputeAfterInvalidation`; no crear banderas de desbloqueo guardadas ni un módulo nuevo de acceso. Solo nombrar un cambio concreto si hay una diferencia de comportamiento real.

## 🟡 Major

### M1 — La etapa 2 enumera temas, no casos ejecutables

**Fuentes:** preparación y codebase; línea 74; `check-dictado.mjs` líneas 106–126, 204–276, 278–422, 449–578 y 661–710.

Faltan entradas, salidas esperadas y conteos exactos. Parte de los fixtures ya existen: sin aprobaciones, primera aprobación, fallo, palabras extra, audio inválido, vecindad fija y cadena parcial. Lo que falta es: parametrizar el bucle de alcance para los cuatro niveles, exigir 34/30/30/30 desde `DICTADO_PROGRESS_ORDER`, comprobar el límite 85 % sin redondear, verificar cascada de rebloqueo y añadir un caso con vocabulario compartido donde la cobertura no abra el texto. La aserción actual de cobertura usa palabras no relacionadas y no detectaría una regresión. «Vecindad fija» contradice la decisión de que la similitud no decide acceso.

**Corrección necesaria:** reutilizar `fakeText`, `makeDeps`, `approvalFor`, `stateWith`, `makeRow` y `factsFor`. Definir cada fixture con estado de entrada y conjunto de salida esperado. Retirar o marcar como obsoletos los fixtures de similitud si ya no son contrato.

### M2 — La etapa 3 pide textos que ya existen y omite los realmente obsoletos

**Fuentes:** codebase y estilo; línea 75; `i18n.ts` líneas 717–732, 875–900, 918–963; `dictado-view.tsx` líneas 1721–1728.

`dictChainHint`, `dictLockedReason` y `dictLevelLocked` ya explican la regla del 85 %. `dictHelpSeen` es un tooltip de palabras vistas, no una explicación de bloqueo. Los textos obsoletos son `dictStillUnlocked` («Sigue desbloqueado por la cobertura de vocabulario») y los que describen similitud: `dictHelpParent`, `dictBestMatch`, `dictNoParent` y `dictPath`. Tampoco se nombra `dictTempUnlockNotice`, que afirma que todo está abierto y debe concordar con el botón. El validador solo comprueba presencia no vacía de la mayoría de claves, así que la etapa no tiene criterio de contenido.

**Corrección necesaria:** enumerar clave por clave: conservar `dictChainHint`, `dictLockedReason` y `dictLevelLocked`; reescribir o retirar `dictStillUnlocked`; retirar o retirar del contrato las claves de similitud; ajustar `dictTempUnlockNotice` al comportamiento real; no tocar `dictHelpSeen` salvo cambio del contrato de palabras vistas. Añadir aserciones de contenido, no solo de existencia.

### M3 — La etapa 4 no da comandos, alcance de lint ni resultados esperados

**Fuentes:** preparación, codebase y estilo; línea 76; `package.json` líneas 5–15.

«Ejecutar validador, tipos, lint limitado y build» no dice qué comandos correr ni qué significa «lint limitado». «Comprobar la cadena en navegador» no indica qué tarjeta pulsar ni qué observar. Los documentos a actualizar se nombran sin decir qué secciones contienen información obsoleta; `dictado-progression.md` conserva la regla de cobertura del 25 % en varias líneas y `dictado.md` mantiene redacción basada en cobertura.

**Corrección necesaria:** dar comandos concretos y criterio de salida. En este entorno: `node scripts/check-dictado.mjs`, `npx.cmd tsc --noEmit -p tsconfig.json`, `npx.cmd eslint src/components/views/dictado-view.tsx src/lib/dictado-progress.ts src/lib/i18n.ts scripts/check-dictado.mjs` y `npx.cmd next build`. Definir por separado la comprobación en navegador con flag activo y desactivado. Nombrar las secciones de `dictado.md` y `dictado-progression.md` que deben dejar de describir la cobertura como puerta.

### M4 — El staging no cumple la regla de cero decisiones pendientes

**Fuente:** codebase; líneas 71–76; `implementation-readiness-standard.md` líneas 7–23 y 29–34.

El staging enumera archivos, pero no distingue `Modify`, `Create` ni `Delete`; no nombra la función exacta, los fixtures exactos, las claves exactas ni los puntos de verificación por etapa. Las rutas listadas existen, así que el problema no es inexistencia de archivos, sino falta de instrucciones ejecutables.

**Corrección necesaria:** convertir cada etapa en `Modificar <ruta>: <cambio exacto>; Verificar: <comando o aserción>`. Incluir explícitamente `src/components/views/dictado-view.tsx`.

### M5 — Marco temporal mixto

**Fuentes:** estilo; líneas 6, 12 y 71–76.

Las etapas usan verbos de trabajo futuro como si nada estuviera implementado, mientras el documento afirma que la decisión ya se aplicó y que el flag temporal está activo. El lector no distingue trabajo nuevo de trabajo repetido.

**Corrección necesaria:** anteponer al staging una línea de estado: regla secuencial vigente en A1–B2; flag temporal activo; pendiente real = unificar `start()` con `renderCard`, retirar el flag y actualizar los textos de cobertura.

## 🟢 Nit

### N1 — `Staging` no es un encabezado

**Fuentes:** preparación y codebase; línea 71.

`**Staging**` es texto en negrita. La sección ejecutable queda fuera del esquema de encabezados y rompe la simetría con el documento hermano.

**Corrección necesaria:** convertirlo en `### Staging`.

## Línea de base verificada

* Todas las rutas del staging existen: `src/lib/dictado-progress.ts`, `scripts/check-dictado.mjs`, `src/lib/i18n.ts`, `docs/designs/dictado.md` y `docs/designs/dictado-progression.md`.
* La clave de almacenamiento es `dictado-progress:v1:local-default` en `src/lib/dictado-progress-store.ts:6`; el staging no debe cambiarla.
* Los IDs iniciales están en `DICTADO_PROGRESS_ORDER` y la vista los deriva como `LEVEL_STARTERS`: `a1-07`, `a2-01`, `b1-01` y `b2-01`.
* La reutilización correcta para el acceso es `computeUnlocks`/`deriveProgress`, no un servicio nuevo ni banderas guardadas.

## Conclusión

El staging actual no es ejecutable para el fallo reportado. La prioridad es añadir la etapa de `dictado-view.tsx` con un criterio observable en navegador. Después se pueden precisar los fixtures, las claves de UI y los comandos. Reescribir `computeUnlocks` no debe hacerse: ya implementa la cadena secuencial.
