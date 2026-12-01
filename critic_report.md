# Etapa 7 — Informe crítico consolidado

* **Alcance:** `docs/designs/dictado-desbloqueo-secuencial.md`, FeatureRange líneas 1–70.
* **Revisores:** `egm-design`, `egm-structural`, `egm-style`.
* **Etiquetas:** `[D]` diseño, `[E]` estructura, `[R]` redacción.

## 🔴 Blocker

### B1 — El modo temporal afirma que todos los textos están abiertos, pero `start()` sigue aplicando la puerta secuencial

**Fuentes:** `[D]` `[R]`; documento línea 6; `dictado-view.tsx` líneas 242, 306–307, 1634–1668; `comprehension_report.md` hallazgo 2.

El catálogo calcula `unlocked = TEMP_UNLOCK_ALL_LEVELS || ...` y habilita el botón, pero `start()` vuelve a exigir `levelUnlocked && model.unlocked.has(id)` antes de hacer `setSelectedId(id)`. Con progreso vacío, `model.unlocked` solo contiene el texto inicial de cada cadena. Resultado: las tarjetas se ven abiertas, el botón parece activo, pero el clic muestra un aviso de bloqueo y no entra al ejercicio. Esto coincide con el fallo informado por el usuario.

**Mitigación:** crear una sola función de autorización «puede iniciar este texto en este modo» y usarla en render, `start()` y navegación. Si el flag temporal está activo, debe sortear explícitamente las puertas de nivel y texto, o el documento debe dejar de afirmar que todos están abiertos. Añadir comprobación con flag activo y progreso vacío para los 124 textos.

### B2 — El documento mezcla estado temporal, estado objetivo y trabajo pendiente

**Fuentes:** `[R]` `[E]`; líneas 6, 10–24, 47, 60–70; `comprehension_report.md` hallazgo 1.

La línea 6 describe el estado temporal actual; las líneas 10–24 y 60–69 describen la regla secuencial como si estuviera vigente; el staging dice que el trabajo está pendiente. Frases como «Decisión final del usuario», «El bloqueo actual usa…» y «se aplicó primero a A1» impiden saber qué regla manda en la versión entregada. La reducción «dentro de su cadena» oculta además la puerta de nivel: si A2 está bloqueado, `a2-01` no es accesible aunque sea el primero de su cadena.

**Mitigación:** separar tres bloques con nombres explícitos: `Estado actual (temporal)`, `Regla de producción` y `Salida del modo temporal`. Escribir los criterios de acceso por nivel: sin aprobaciones solo `a1-07` es accesible; A2, B1 y B2 están bloqueados como niveles; `a2-01` se abre al completar A1.

### B3 — La estructura no cumple la plantilla del RFC hermano

**Fuente:** `[E]`; líneas 8, 14, 26, 49, 60; comparar `dictado.md:164-169`.

Los cinco H2 son solo en español y falta `## Hallazgos de la revisión`. `dictado.md` ya registró exactamente esta desviación como Blocker. Además, `**Staging**` está en negrita fuera del esquema de encabezados y la sección «Decisiones clave y próximos pasos» no contiene próximos pasos dentro del alcance.

**Mitigación:** usar los H2 bilingües de la plantilla, añadir `## Hallazgos de la revisión` y convertir `Staging` en `### Staging` junto a `### Reglas finales`.

### B4 — No hay sección de riesgos y mitigaciones

**Fuentes:** `[D]` `[E]`; FeatureRange completo; `egm-standards/feature-spec-standard.md:20-36`.

El estándar exige modos de fallo, límites y mitigaciones. El documento solo tiene prohibiciones. Faltan riesgos para migración desde cobertura del 25 %, cascada de rebloqueo, umbral 85 % redondeado, audio inválido, localStorage, cuota TTS y sobre todo el flag temporal.

**Mitigación:** añadir `## Riesgos y mitigaciones` con tabla riesgo → impacto → mitigación → criterio de comprobación.

## 🟡 Major

### M1 — El modo refuerzo impide validar la regla secuencial en la UI

**Fuente:** `[D]`; líneas 6, 24, 47, 58, 64–66; `dictado-view.tsx:1667-1668`, `:1686-1689`.

Con el flag temporal activo, `start()` fuerza `reinforcement`; `handleAttempt()` sale inmediatamente y `applyAttempt()` no escribe progreso. Por eso la métrica «aprobar N abre N+1» no puede comprobarse en la UI mientras el modo revisión esté activo.

**Mitigación:** separar acceso de modo de intento. Definir matriz de pruebas: flag on/off × `progress`/`reinforcement` × predecesor aprobado/no aprobado.

### M2 — El validador no cubre la interfaz ni los 124 textos

**Fuentes:** `[D]` y hallazgos previos; línea 47; `check-dictado.mjs:261-276`, `:449-566`; `dictado-view.tsx`.

El script prueba `computeUnlocks()` y el corpus, pero no importa la vista, no evalúa `isLevelUnlocked()`, `renderCard()` ni `start()`. El alcance completo de cadena se comprueba solo para A1. Los conteos usan rangos, no 34/30/30/30 exactos.

**Mitigación:** extraer la autorización a un módulo puro usado por vista y validador; parametrizar el bucle de alcance a los cuatro niveles; exigir tamaños exactos desde `DICTADO_PROGRESS_ORDER`.

### M3 — No hay plan seguro de retirada del flag temporal

**Fuente:** `[D]`; línea 6; `dictado-view.tsx:97-99`.

La salida propuesta es cambiar una constante a `false`. Un build puede salir con la revisión abierta y sin escribir progreso. No hay expiry, separación por entorno ni guardián de release.

**Mitigación:** flag de entorno con valor por defecto `false` en release; comprobación de build que falle si el override está activo fuera de revisión; dueño explícito del cambio.

### M4 — «Acceso temporal» no es control de acceso

**Fuente:** `[D]`; líneas 6, 22–24; `dictado-view.tsx:64-68`.

Los 124 textos están en el bundle y la puerta es una constante de cliente. Si el propósito es revisión local, debe decirse. Si es acceso privilegiado, este diseño no lo puede garantizar.

**Mitigación:** declarar que es solo revisión local de UX. No usar este mecanismo como confidencialidad.

### M5 — Sin modelo de coste/cuota TTS con todo el corpus accesible

**Fuente:** `[D]`; líneas 24, 44; 124 textos y 308 frases.

Cada reproducción manual llama al TTS; en revisión temporal el conjunto accesible pasa de una cadena a cuatro niveles. No hay estimación de picos, reintentos por voz no rusa ni límite.

**Mitigación:** cuantificar frases, pico de reproducción y consumo; decidir si se caching, limita o avisa.

### M6 — Cascada de rebloqueo sin especificar

**Fuente:** `[D]`; líneas 20, 33, 64–65; `dictado-progress.ts:387-395`.

Reprobar un texto aprobado elimina su aprobación; como nivel y textos se derivan de aprobaciones, puede cerrar textos posteriores e incluso el nivel siguiente. El documento dice «mantener el rebloqueo actual» sin definir el efecto ni la comunicación.

**Mitigación:** definir semántica de cascada, avisos antes de intentos que pueden revocar aprobación y pruebas de rebloqueo en N y en el último texto del nivel.

### M7 — Definiciones incompletas para un lector nuevo

**Fuentes:** `[R]` y `comprehension_report.md` hallazgos 3–9; líneas 18–24, 33–35, 62–69.

Sin definición clara quedan «regla de corrección exigida», «escalera de reglas», «rebloqueo actual», «aprobación vigente», `DICTADO_PROGRESS_ORDER`, `ViewId`, `useSrs`, `useTTS`, `resetAll`, cobertura informativa y ramas por solapamiento. El staging tampoco nombra la función de desbloqueo ni da comandos.

**Mitigación:** definirlos inline o enlazarlos; nombrar `deriveProgress`/`computeUnlocks`; dar comandos concretos de validador, tipos, lint y build; describir la comprobación esperada en navegador con flag on/off.

### M8 — Maquinaria de similitud sin objetivo de producto

**Fuentes:** `[D]`, `[R]`; líneas 12, 22, 57; `dictado-progress.ts:222-297`.

La similitud no decide acceso, pero `chooseParent()`, `buildBranches()`, etiquetas y fixtures siguen vivos. La frase «puede seguir sirviendo como etiqueta informativa» no dice dónde ni por qué.

**Mitigación:** eliminar esas salidas del contrato de progresión o darles un objetivo de usuario verificable.

### M9 — Formulación por preferencias y metáforas

**Fuentes:** `[R]`; líneas 10–16, 33–35, 44, 63–66.

«Decisión final del usuario», «más simple», «avanzar», «escalera de reglas», «puerta entre niveles», «textos reales» y «fuentes ya validadas» describen intención, no comportamiento. «Raw» es jerga innecesaria y el listado `a1-07`, `a2-01`, `b1-01` o `b2-01` lee como un ID incierto.

**Mitigación:** escribir reglas en presente: «El texto N+1 se abre solo con aprobación vigente ≥85 % del texto N» y mapear cada nivel con su ID inicial.

## 🟢 Nit

### N1 — Historial sin enlace

**Fuentes:** `[R]` `[E]`; líneas 10, 12, 44, 49–58.

«Brainstorm anterior», «decisión final» y «fuentes validadas» no enlazan `dictado.md`, `dictado-progression.md`, `dictado-sources.md` ni SITEMAP.

### N2 — Convenciones de formato

**Fuentes:** `[E]` `[R]`; línea 47 y tabla 51–58.

«**Métrica de éxito.**» usa punto dentro de la negrita, mientras `**Objetivos**` no. La tabla mezcla razones objetivas con juicios y tiene «Solo» capitalizado a mitad de frase.

### N3 — Voz pasiva y sujeto oculto

**Fuente:** `[R]`; línea 69.

«Los textos abiertos por la antigua cobertura se recalculan al cargar» no dice qué recalcula ni desde dónde.

## Conclusión

El hallazgo B1 explica el síntoma que reportó el usuario: el aviso dice que todo está abierto, pero la autorización real sigue siendo secuencial. El documento no debe tratarse como especificación estable hasta separar estados, unificar la autorización y añadir riesgo/acceptance explícitos.
