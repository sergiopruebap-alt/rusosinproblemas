# Etapa 8 — Revisión intermedia de simplicidad

* **Objetivo:** `docs/designs/dictado-desbloqueo-secuencial.md`, documento completo.
* **Etapas previas incluidas:** `zoom_out_report.md`, `comprehension_report.md` y `critic_report.md`.
* **Conclusión inicial:** el síntoma informado no es un fallo de las tarjetas. Es el modo temporal aplicado en un límite distinto del que usa la tarjeta. La línea 6 promete «todos los textos abiertos», `renderCard` cumple esa promesa en la línea 242, pero `start()` vuelve a aplicar la puerta secuencial en las líneas 1655–1658. Con un perfil vacío, el clic muestra `dictLockedReason` y sale antes de `setSelectedId(id)`. Eso produce exactamente «las tarjetas parecen abiertas, pero *Empezar dictado* no entra al ejercicio».

La causa ya estaba identificada en informes previos (B1, M1 y hallazgo 2 de comprensión). La revisión intermedia coincide en el diagnóstico, pero rechaza parte de las mitigaciones propuestas por ser más infraestructura de la que necesita un modo que el propio documento dice que se va a retirar.

## 1. Blocker — El override se evalúa en dos lugares y diverge

**Alcance:** líneas 6, 242 y 1655–1658; `dictado-view.tsx` líneas 110, 242, 306–307, 1635 y 1655–1658.

`renderCard` usa `TEMP_UNLOCK_ALL_LEVELS || (levelUnlocked && model.unlocked.has(text.id))` en la línea 242 y habilita el botón en las líneas 306–307. `start()` calcula `allowed = levelUnlocked && model.unlocked.has(id)` en la línea 1658, sin override. `isLevelUnlocked` (110) y `candidates` (1635) añaden cada uno su propia comprobación. Seis puntos de decisión para una sola regla explican la divergencia.

**Mitigación mínima:** extraer una única función pura `canStartText(id, nextMode, ctx)` en la vista y usarla en `renderCard` y `start()`. Para el flag temporal, el cambio mínimo es añadir el mismo término `TEMP_UNLOCK_ALL_LEVELS ||` en la línea 1658. No existe ya un helper de acceso en `src/` que se pueda reutilizar; lo correcto es reutilizar `model.unlocked` y `levelUnlocked`, que ya están derivados, en lugar de crear estado nuevo.

**Se rechazan como YAGNI:** el adaptador `{ accessSet, attemptMode, levelsUnlocked }` del informe de simplicidad inicial, el módulo puro compartido con el validador de la revisión crítica M2 y la matriz de cuatro combinaciones bandera × modo × aprobación de M1. Esas piezas crean infraestructura permanente para un modo que se va a borrar. Una sola comprobación en navegador cubre la necesidad (sección 2).

## 2. Major — El documento falla el prerrequisito de contexto; se arregla restando, no añadiendo

**Alcance:** líneas 6, 10–24, 47 y 60–76.

Un lector nuevo no puede saber si la regla secuencial está vigente, planificada o desactivada. La línea 6 dice que todo está abierto para revisión; la línea 12 dice que la decisión ya se aplicó a A1; las líneas 30–69 la describen como regla actual; las líneas 71–76 la dejan pendiente. Esa es la razón real de que la nota temporal se haya convertido en una especificación paralela.

**Mitigación mínima:** sacar el modo temporal del contrato de diseño y sustituir la línea 6 por una frase de `Estado actual (temporal)` y una condición de salida:

> Con el flag activo y progreso vacío, las 124 tarjetas están abiertas y no guardan progreso. Con el flag desactivado, solo `a1-07` se abre.

Esa única línea es el criterio de aceptación que falta para el síntoma informado.

**Se rechazan:** las prescripciones de B3 y B4 de añadir encabezados bilingües, una sección `Hallazgos de la revisión`, una tabla de riesgos y tres bloques etiquetados de estado. Añadir estructura a un documento cuyo problema es describir un modo que no debería estar en él incrementa el ruido. Primero se elimina; después se añade solo la línea de salida.

## 3. Major — La maquinaria de similitud es peso muerto

**Alcance:** líneas 12, 22, 57 y 74; `dictado-progress.ts` líneas 222–297; `check-dictado.mjs` líneas 482–547 y 568 en adelante.

El documento afirma que la similitud «no debe decidir nada» (10) y que «no se mezclan textos» (12), pero conserva `chooseParent`/`buildBranches`, la «etiqueta informativa» (22, 57) y el fixture «vecindad fija» (74). La búsqueda en código confirma que esa maquinaria sigue activa. No se nombra ninguna pantalla ni objetivo de usuario para la etiqueta.

**Mitigación:** borrar las salidas de rama/similitud y sus fixtures del contrato de progresión. `computeUnlocks` debe ser la única derivación de acceso. Lo mismo aplica a «cobertura como información» (20, 57), salvo que se especifique una pantalla concreta. Esto simplifica y reduce el validador.

## 4. Major — El documento afirma más cobertura de validación de la que existe; el validador debe seguir delgado

**Alcance:** líneas 47, 63 y 74; `check-dictado.mjs` líneas 125 y 555.

La línea 47 afirma que el validador comprueba cadenas exactas de 34/30/30/30 para todos los niveles. La línea 125 usa rangos `[30,40]` y `[25,40]`, y el bucle de alcance de la línea 555 solo recorre `a1Texts`.

**Mitigación:** parametrizar el bucle existente de A1 a los cuatro niveles y exigir tamaños exactos desde `DICTADO_PROGRESS_ORDER`. Es reutilización barata de código presente.

**Se rechaza:** el arnés que importa la vista propuesto en M2. El validador debe ser dueño del invariante permanente. El override temporal necesita solo la comprobación de navegador de la sección 2.

## 5. Major — «Abierto» mezcla la puerta de nivel con la cadena de texto

**Alcance:** líneas 20, 31, 47 y 68.

`a2-01` está en `model.unlocked` como primer texto de su cadena, pero `levelUnlocked` es falso, así que la línea 242 lo muestra bloqueado. El documento dice a la vez que «el primer texto de cada nivel sigue siempre disponible» y que A2, B1 y B2 permanecen bloqueados como niveles, sin definir «disponible».

**Mitigación:** definir acceso una sola vez en el documento como *puerta de nivel y posición en la cadena*, y decir qué muestra el catálogo cuando solo se cumple la condición de cadena. No hace falta código nuevo más allá del hallazgo 1.

## 6. Nit — Contenido especulativo y detalle de implementación

**Alcance:** líneas 44 y 73–74.

La frase «La ampliación posterior añade textos reales» (44) es planificación de contenido futura dentro de un documento cuyo propio no-go (45) prohíbe tocar fuentes. El listado de fixtures de la línea 74 («vecindad fija», «palabras extra», «audio inválido») y «funciones puras y dependencias inyectadas» (73) son detalle de implementación. El staging debe decir qué invariantes cambian, no enumerar fixtures.

## Conclusión

El documento debe especificar solo la regla secuencial permanente, reutilizar `computeUnlocks` y quitar el modo temporal del contrato con una línea única de salida. El cambio de código necesario es hacer que `start()` respete la misma decisión de acceso que ya usan las tarjetas. Toda propuesta de servicio nuevo de autorización, flag de entorno, matriz de pruebas o andamiaje documental es trabajo especulativo para un modo que se va a retirar.
