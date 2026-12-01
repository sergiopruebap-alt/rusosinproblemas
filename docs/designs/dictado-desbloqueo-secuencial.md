# Dictado — desbloqueo secuencial por aprobación

* **Autor:** Sergio Grata
* **Fecha:** 2026-11-28

> **Estado vigente (2026-11-28):** desbloqueo secuencial restaurado por petición del usuario. En `src/components/views/dictado-view.tsx`, `TEMP_UNLOCK_ALL_LEVELS = false`: los niveles y textos se abren al aprobar el anterior con 85 % y los intentos guardan progreso. Cambiar la constante a `true` reactivaría el modo revisión temporal descrito en este RFC.

## Visión general

Decisión final del usuario: la similitud de vocabulario no debe decidir nada. Para abrir otro ejercicio, el alumno debe haber aprobado el ejercicio anterior con al menos 85 %. Si no lo aprueba, no puede avanzar.

Esta decisión sustituye el brainstorm anterior sobre frases falladas, pasos mixtos y ejercicios por similitud. No se guardan frases falladas, no hay pasos internos nuevos y no se mezclan textos. El primer texto de cada nivel sigue siempre disponible dentro de ese nivel. La decisión se aplicó primero a A1 y luego se extendió a A2, B1 y B2 con un selector de niveles; un nivel se abre al aprobar todos los textos del nivel anterior.

## Análisis

El bloqueo actual usa cobertura del 25 % de palabras únicas vistas en textos aprobados. Eso permite abrir un texto aunque el texto inmediatamente anterior no esté aprobado. El usuario quiere una cadena más simple: aprobación del anterior → apertura del siguiente.

La regla de aprobación no cambia: `correct * 100 >= 85 * total` sobre el texto completo, sin palabras añadidas y sin frase con audio inválido, bajo la regla de corrección exigida. El porcentaje redondeado sigue siendo solo para mostrar. La misma aprobación consolida las palabras objetivo de la unidad; se deriva de `approvals`, sin store nuevo.

El desbloqueo debe derivarse de las aprobaciones, no guardarse como bandera. El estado persistido conserva `approvals` e `history`; si un texto estaba abierto antes por cobertura pero su predecesor no está aprobado, queda bloqueado. No se pierde la aprobación ya conseguida. La cobertura de palabras deja de abrir textos, pero puede seguir mostrándose como información.

`Siguiente dictado` recorre el orden fijo del nivel activo entre textos abiertos, sin cruzar de nivel. La rama por solapamiento puede seguir sirviendo como etiqueta informativa, pero no decide acceso. No se crea ruta nueva: catálogo, ejercicio y revisión siguen siendo estados internos de `ViewId = "dictado"`.

No se escribe en `useSrs`, `cards`, `mistakes`, `gameStats`, exportar/importar ni `resetAll`. Dictado sigue escribiendo solo `dictado-progress:v1:local-default`. TTS sigue siendo manual con `useTTS` y `stop()` en cambio de frase, salida, revisión y reinicio.

## Objetivos y no objetivos

**Objetivos**

1. Sustituir el desbloqueo por cobertura con un desbloqueo por aprobación del texto anterior.
2. Mantener el primer texto siempre abierto.
3. Mantener la regla del 85 % sobre el texto completo, sin extras y sin audio inválido.
4. Mantener la escalera de reglas y el rebloqueo actual.
5. Mostrar los cuatro niveles con cadena independiente y puerta entre niveles.
6. Comprobar que los 34 textos A1 y los 30 de cada nivel posterior siguen siendo alcanzables uno por uno en el orden declarado en `DICTADO_PROGRESS_ORDER`.

**No objetivos**

1. No mezclar frases de textos distintos.
2. No guardar frases falladas.
3. No crear pasos internos ni estados nuevos de ejercicio.
4. No usar similitud de vocabulario para abrir textos.
5. No crear rutas ni cambiar `ViewId`.
6. No cambiar el corpus vigente: 124 unidades didácticas originales con IDs estables, orden declarado y vocabulario por nivel. La antigua procedencia de PDFs quedó supersedida y no afecta al desbloqueo.
7. No tocar SRS, flashcards, lectura, escucha ni el módulo de Flashcard.

**Métrica de éxito.** El texto siguiente permanece bloqueado mientras el anterior no tenga aprobación con 85 % o más. El validador confirma que, sin aprobaciones, solo el primer texto de cada nivel está abierto dentro de su cadena; que aprobar el primero abre el segundo; y que las cadenas llegan a 34 textos en A1 y 30 en A2, B1 y B2. En la UI, A2, B1 y B2 permanecen bloqueados como niveles hasta completar el nivel anterior.

## Alternativas y ponderación

| Alternativa | Resultado | Razón |
| --- | --- | --- |
| Desbloqueo secuencial por aprobación del anterior | Elegida | Es la regla final del usuario y no añade estado nuevo. |
| Mezcla por vocabulario similar | Rechazada | El usuario descartó la similitud como mecanismo de avance. |
| Guardar frases falladas y limpiarlas al acertar | Rechazada | Añade esquema, reglas de acierto y procedencia por frase sin resolver el problema planteado. |
| Pasos `3+3`, `2+4`, `1+5` | Rechazada | Cambiaba el denominador del 85 %, rompía textos de 4 frases y no era ejecutable sin texto inventado. |
| Cobertura del 25 % como puerta | Rechazada para desbloqueo | Puede abrir textos aunque el anterior no esté aprobado. Puede conservarse Solo como dato informativo. |
| Aprobación por refuerzo | Rechazada | El refuerzo sigue sin escribir progreso. |

## Decisiones clave y próximos pasos

1. El orden de la cadena es `DICTADO_PROGRESS_ORDER`, validado contra el corpus dentro de cada nivel.
2. El primer texto de cada nivel es siempre el de ID `a1-07`, `a2-01`, `b1-01` o `b2-01`.
3. El texto `N+1` se abre solo si el texto `N` tiene aprobación vigente bajo la regla exigida.
4. La aprobación sigue siendo la actual: 85 % raw, sin extras y sin audio inválido.
5. El desbloqueo se deriva; no se guardan banderas.
6. `Siguiente dictado` usa el orden fijo del nivel activo entre textos abiertos.
7. Un nivel se abre al aprobar todos los textos del nivel anterior; no se guarda esa bandera.
8. Los textos abiertos por la antigua cobertura se recalculan al cargar.

**Staging**

- Etapa 1: cambiar la función de desbloqueo en `src/lib/dictado-progress.ts` para usar la cadena de aprobaciones; mantener las funciones puras y las dependencias inyectadas.
- Etapa 2: actualizar `scripts/check-dictado.mjs` con los fixtures de cadena: sin aprobaciones, aprobación del primero, fallo, palabras extra, audio inválido, vecindad fija, alcance completo de cada nivel y comprobación de que la cobertura ya no abre textos.
- Etapa 3: ajustar los textos de UI en `src/lib/i18n.ts` para decir que el texto anterior necesita 85 %; revisar `dictLockedReason`, `dictHelpSeen` y la ayuda del catálogo.
- Etapa 4: actualizar `docs/designs/dictado.md` y `docs/designs/dictado-progression.md`, ejecutar validador, tipos, lint limitado y build, y comprobar la cadena en navegador.
