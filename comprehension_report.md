# What this proposes

El documento propone sustituir el desbloqueo por cobertura de vocabulario por una cadena secuencial estricta: un texto se abre solo cuando el texto anterior tiene una aprobación vigente de al menos 85 %, sin palabras extra y sin audio inválido. El primer texto de cada nivel permanece abierto y un nivel nuevo se abre solo al aprobar todos los textos del nivel anterior. El desbloqueo debe derivarse de las aprobaciones guardadas, no almacenarse como banderas; `Siguiente dictado` recorre el orden fijo dentro del nivel activo. La sección de staging propone cambios en la función de desbloqueo, los fixtures del validador, los textos de UI y los documentos relacionados, mientras una nota inicial afirma que actualmente todos los niveles y textos están abiertos para revisión en modo refuerzo sin guardar progreso.

# How the existing system works, per this document

El documento dice que el bloqueo actual usa cobertura del 25 % de palabras únicas vistas en textos aprobados, lo que puede abrir un texto aunque el anterior no esté aprobado. La regla de aprobación se describe como ya existente: `correct * 100 >= 85 * total` sobre el texto completo, con el porcentaje redondeado solo para mostrar y con bloqueo por palabras añadidas o audio inválido. El estado guardado conserva `approvals` e `history`; el desbloqueo y la cobertura se derivan, no se guardan. Dictado sigue dentro de `ViewId = "dictado"` con estados internos de catálogo, ejercicio y revisión, escribe solo `dictado-progress:v1:local-default` y usa TTS manual con `useTTS` y `stop()` al cambiar de frase, salir, revisar o reiniciar. El documento también afirma que `TEMP_UNLOCK_ALL_LEVELS = true` sustituye ese modelo para revisión.

## Hallazgos

### 1. Blocker

**Alcance:** líneas 6, 12, 47, 60–69 y 71–76.

El documento mezcla tres estados temporales sin separarlos: acceso temporal actual, comportamiento secuencial final y trabajo de implementación pendiente. La línea 6 dice que ahora todos los niveles y textos están abiertos para revisión; las líneas 30–47 y 60–69 describen el bloqueo secuencial como regla vigente; la línea 12 dice que la decisión ya se aplicó a A1 y se extendió a los demás niveles; las líneas 73–76 describen el trabajo como pendiente. Un lector nuevo no puede saber si el desbloqueo secuencial está implementado, planificado o desactivado en este momento. Falta una sección explícita de «estado actual, estado objetivo y condición de salida».

### 2. Blocker

**Alcance:** línea 6; contexto `dictado-view.tsx` líneas 242, 307–308 y 1653–1668.

La afirmación temporal dice que `TEMP_UNLOCK_ALL_LEVELS = true` abre los cuatro niveles y todos los textos y fuerza modo refuerzo, pero el contexto de código no sostiene «todos los textos». Las tarjetas aparecen desbloqueadas y los candidatos de navegación incluyen todos los textos, pero `start()` vuelve a comprobar acceso antes de forzar el modo: un inicio `progress` de un texto fuera de `model.unlocked` se rechaza y nunca llega a `setMode(TEMP_UNLOCK_ALL_LEVELS ? "reinforcement" : nextMode)`. El documento debe decir si la revisión temporal debe sortear las aprobaciones secuenciales para cada texto, y la nota de implementación debe coincidir con lo que ocurre.

### 3. Major

**Alcance:** líneas 12, 31, 34, 47 y 68.

El documento dice que «el primer texto de cada nivel sigue siempre disponible» y más adelante que A2, B1 y B2 permanecen bloqueados como niveles hasta completar el anterior. No queda claro si «disponible» significa disponible en la cadena derivada, visible en la interfaz o realmente iniciable por el usuario. Falta distinguir nivel abierto de texto abierto dentro del nivel, y qué muestra la interfaz cuando el primer texto de un nivel bloqueado está «abierto» en el modelo pero es inaccesible en el catálogo.

### 4. Major

**Alcance:** líneas 18, 33, 58 y 64–65.

Conceptos centrales de aprobación se nombran pero no se definen: «regla de corrección exigida», «regla exigida», «escalera de reglas», «rebloqueo actual» y «aprobación vigente». La fórmula da el umbral, pero no explica qué normalización, mayúsculas o puntuación se exige en cada momento, cómo avanza el alumno entre reglas ni qué hace el «rebloqueo» con aprobaciones existentes. Sin esas definiciones, la regla del 85 % no es suficientemente autosuficiente para implementarse o verificarse.

### 5. Major

**Alcance:** líneas 20, 24 y 62–69.

El modelo de datos está descrito solo en parte. El documento dice que el estado guarda `approvals` e `history` y que el desbloqueo se deriva, pero no define campos, qué hace válida una aprobación, cómo afecta la invalidación por `contentVersion` ni cómo se deriva la finalización de un nivel sin bandera guardada. Un lector nuevo no puede verificar afirmaciones como «no se pierde la aprobación ya conseguida» o «los textos abiertos por la antigua cobertura se recalculan al cargar».

### 6. Major

**Alcance:** líneas 22, 24 y 43.

Varios conceptos específicos del proyecto se mencionan sin definición ni enlace: `ViewId = "dictado"` y sus «estados internos», `useSrs`, `cards`, `mistakes`, `gameStats`, export/import, `resetAll`, `useTTS` y `stop()`. No son términos generales de ingeniería en este contexto; delimitan lo que no debe cambiar y el comportamiento del audio. Deben definirse inline o enlazarse a su documentación.

### 7. Major

**Alcance:** líneas 20, 22, 57 y 74.

La mecánica «informativa» de cobertura y ramas es vaga. «La rama por solapamiento puede seguir sirviendo como etiqueta informativa», «cobertura puede seguir mostrándose como información» y el fixture «vecindad fija» no explican qué se calcula, dónde se muestra ni cómo reconocerlo. Aunque estas ideas quedan fuera de las decisiones de acceso, su función restante en la interfaz o el diagnóstico debe estar dicha.

### 8. Major

**Alcance:** líneas 71–76.

El staging no es totalmente ejecutable para un lector nuevo. «La función de desbloqueo» no se nombra; fixtures como «fallo», «vecindad fija» y «alcance completo de cada nivel» no se definen; las claves `dictLockedReason` y `dictHelpSeen` se nombran sin explicación ni enlace; y «validador, tipos, lint limitado y build» no da comandos ni alcance. La comprobación en navegador tampoco dice qué comportamiento esperar con el flag temporal activo frente al flag desactivado.

### 9. Major

**Alcance:** líneas 35 y 62.

`DICTADO_PROGRESS_ORDER` se trata como orden autorizado de la cadena, pero el ámbito activo no lo ubica ni lo describe. No queda claro si es solo el orden del catálogo, el orden de desbloqueo, el orden de navegación o los tres, y tampoco se explica su relación con `DICTADO_TEXTS`. Un lector nuevo necesita una definición inline o un enlace al archivo y a sus reglas de validación.

### 10. Nit

**Alcance:** líneas 10, 12 y 49–58.

El documento apoya parte de su lógica en historia del proyecto con frases como «decisión final del usuario», «brainstorm anterior» y «el usuario descartó la similitud». La tabla de alternativas da parte del motivo, pero no hay enlace al brainstorm ni a la decisión original, por lo que un lector nuevo no puede verificar por qué se consideraron y descartaron esas opciones.

### 11. Nit

**Alcance:** línea 44.

«Fuentes ya validadas», «audiciones de ТРКИ-II» y «textos reales» hacen referencia a un proceso de validación de fuentes que no se define ni se enlaza. Esto importa porque el no-go exige que futuras adiciones vengan de las mismas fuentes, pero el lector no sabe qué hace válida una fuente.
