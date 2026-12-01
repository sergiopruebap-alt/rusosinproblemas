# Etapa 5 — Informe de simplificación (Zoom Out)

* **Objetivo revisado:** `docs/designs/dictado-desbloqueo-secuencial.md`, líneas 1–76.
* **Contexto:** `src/components/views/dictado-view.tsx`, `src/lib/dictado-progress.ts`, `src/lib/dictado-texts.ts` y `scripts/check-dictado.mjs`.

## Blocker

### El modo temporal dice que todos los textos están abiertos, pero el botón sigue aplicando el desbloqueo secuencial

**Alcance:** documento línea 6; `dictado-view.tsx` líneas 242, 306–307, 1653–1668 y 1734–1749.

La línea 6 afirma que `TEMP_UNLOCK_ALL_LEVELS = true` abre los cuatro niveles y todos los textos. El catálogo lo muestra así: la línea 242 calcula `unlocked` con el flag temporal y la línea 306 habilita el botón. Pero `start()` vuelve a comprobar `levelUnlocked && model.unlocked.has(id)` en las líneas 1655–1658 y ignora el flag temporal. Si esa comprobación falla, las líneas 1659–1665 muestran un aviso y salen antes de `setSelectedId(id)`. La vista nunca entra al ejercicio.

En modo temporal, `deriveProgress()` sigue produciendo el conjunto secuencial normal con `computeUnlocks()` (`dictado-progress.ts` líneas 191–216). Por eso solo el texto inicial y los ya abiertos por la cadena pueden entrar realmente.

**Mitigación:** convertir el modo temporal en una frontera de acceso explícita, no en un maquillaje visual. Derivar un único conjunto efectivo de acceso para la vista: modo normal usa `model.unlocked`; modo temporal usa todos los textos del nivel activo y todos los niveles abiertos, y fuerza `reinforcement`. El catálogo y `start()` deben consultar ese mismo resultado.

**Criterio de aceptación:** con el progreso vacío y el flag temporal activo, los 124 textos de A1, A2, B1 y B2 deben abrir el ejercicio, y ningún intento debe guardar progreso.

## Major

### El documento no define contrato ni criterio de aceptación para el modo temporal

**Alcance:** líneas 6, 47 y 71–76.

La regla secuencial permanente está descrita con detalle. El modo temporal solo aparece como una nota. La métrica de éxito de la línea 47 no cubre el caso actual del usuario: «se concede acceso de revisión y el botón abre el ejercicio». Las etapas 71–76 no incluyen ningún paso para probar el modo temporal ni ninguna condición de salida.

**Mitigación:** añadir una sección corta «Modo revisión temporal» con cuatro puntos: acceso = todos los niveles y textos; modo de intento = `reinforcement` sin escritura; salida = volver el flag a `false` o borrar la rama; aceptación = cada tarjeta abre desde un perfil limpio. Añadir esa comprobación de navegador al staging.

### El acceso se decide en demasiados lugares

**Alcance:** líneas 20, 22, 66–69 y 73; `dictado-view.tsx` líneas 99, 106–115, 242, 1634–1645 y 1653–1668.

El documento dice que los desbloqueos se derivan y no se guardan, lo cual es el modelo adecuado. La implementación reparte la decisión al menos entre la constante global, `isLevelUnlocked()`, el render de tarjetas, `candidates` y `start()`. El flag temporal se comprueba por separado en cada sitio. Esa divergencia ya produjo el fallo.

**Mitigación:** mantener `computeUnlocks()`/`deriveProgress()` como única fuente para el acceso secuencial normal. Añadir un adaptador de vista que devuelva `{ accessSet, attemptMode, levelsUnlocked }` para el modo actual. Usarlo en tarjetas, botones de nivel, `start()` y navegación. No crear estado nuevo ni servicio de permisos.

### El validador afirma más cobertura de la que tiene

**Alcance:** líneas 35, 47 y 74; `scripts/check-dictado.mjs` líneas 118–129, 261–276 y 552–566.

La línea 47 dice que el validador confirma que las cadenas llegan a 34 textos en A1 y 30 en los demás niveles. El script solo comprueba «sin aprobaciones, solo el primero» y «aprobar el primero abre el segundo» para cada nivel. La comprobación de cadena completa existe solo para A1. El conteo usa rangos amplios, no los valores exactos 34/30/30/30 que afirma el diseño.

**Mitigación:** parametrizar el bucle de alcance de A1 para todos los niveles y exigir tamaños exactos desde `DICTADO_PROGRESS_ORDER`. Mantener el validador centrado en invariantes de acceso.

### La maquinaria de similitud sigue viva sin objetivo de producto

**Alcance:** líneas 12, 22 y 57; `dictado-progress.ts` líneas 218–297 y 447; `check-dictado.mjs` líneas 476–550 y 684–687.

El documento elimina la similitud de vocabulario para decidir acceso, pero conserva `chooseParent()`, `buildBranches()`, etiquetas de rama y una sección grande del validador como residuo «informativo». La línea 22 no explica dónde sirve esa etiqueta ni por qué la necesita el usuario.

**Mitigación:** borrar las salidas y fixtures de rama/similitud del contrato de progresión, o darles un objetivo explícito de usuario. No conservarlas solo porque ya existen.

### El texto de la interfaz seguirá diciendo «bloqueado» mientras el aviso dice «todo abierto»

**Alcance:** línea 75; `i18n.ts` líneas 716–719, 725–732, 881–883 y 897–899; `dictado-view.tsx` líneas 1659–1663.

El aviso temporal dice que todos los niveles y textos están abiertos, pero otros textos siguen explicando la regla secuencial del 85 %. Cuando `start()` rechaza un clic, muestra `dictLockedReason` o `dictLevelLocked`. El usuario ve «todo abierto» y después «se necesita el texto anterior».

**Mitigación:** en modo temporal, suprimir o sustituir el texto de bloqueo secuencial. El texto debe coincidir con la única frontera de acceso: o todos los textos se abren de verdad, o se indica claramente que solo se permite revisión/practice y que los intentos normales están desactivados.
