import type { DorogaModule } from "./doroga1-grammar";

// ============================================================
//  FASE III · УРОК 5 (Дорога в Россию 3, сертификационный B2 / ТРКИ-2)
//  PDF: «Дорога в Россию 3» (первый уровень - II), Урок 5 (págs. 122–161).
//  Тема: «Город, экскурсия по городу, городской транспорт, ориентация
//  в городе».
//  Речевые образцы (verbatim del libro):
//    «Антон идёт в университет. — Каждый день Антон ходит в университет.
//     Сейчас друзья едут за город. — Каждое воскресенье друзья ездят
//     за город.
//     Вчера друзья ходили на концерт (= были на концерте).
//     Сегодня вечером мы идём в театр (= хотим пойти).»
//  Грамматический материал del урока (verbatim del índice del libro):
//    Глаголы движения:
//      I.  Глаголы движения без приставок.
//      II. Глаголы движения с приставками (I группа).
//  Тексты del урока: «Виды транспорта в разных странах мира»,
//    «Ворота города» (история вокзалов), «Москва не город, а целый
//    мир» (экскурсия по Москве, 9 вокзалов: Ленинградский, Ярославский,
//    Казанский, Киевский, Белорусский, Курский, Павелецкий, Савёловский,
//    Рижский), «Случай из жизни», Читаем газеты и журналы.
//  Epígrafe: А. Розенбаум «Покажите мне Москву, москвичи…».
//  Es la QUINTA lección del Libro 3: introduce el sistema de los
//  ГЛАГОЛЫ ДВИЖЕНИЯ, el último gran subsistema verbal del B2. Tras los
//  причастия (уроки 2-3) y la morfología adjetival (урок 4), el libro
//  vuelve al verbo para cerrar la frontera que el B1 dejó abierta: el
//  ruso tiene 14 PAREJAS de verbos de movimiento, no verbos aislados.
//  Cada pareja opone un verbo I группы (определённый / однонаправленный,
//  «идёт» — va ahora en una dirección) a un verbo II группы
//  (неопределённый / разнонаправленный, «ходит» — va en varias
//  direcciones, hace el recorrido ida-vuelta, lo hace habitualmente,
//  o sabe hacerlo). Las 8 parejas básicas son: идти/ходить (a pie),
//  ехать/ездить (en transporte), бежать/бегать (correr), лететь/летать
//  (volar), плыть/плавать (nadar/navegar), нести/носить (llevar en
//  mano), везти/возить (transportar en vehículo), вести/водить (conducir
//  a una persona/animal). La segunda parte introduce las ПРИСТАВКИ
//  espaciales (I группа): по-/при-/у-/вы-/в-/до-/про-/об-/под-/от-/пере-/за-,
//  que se añaden al verbo I группы (идти → прийти, приехать, уйти, выйти,
//  войти, дойти, пройти, обойти, подойти, отойти, перейти, зайти, пойти)
//  para formar verbos СВ (perfectivos, acción única espacial), y al
//  verbo II группы (ходить → приходить, приезжать, уходить…) para formar
//  verbos НСВ (imperfectivos, acción repetida/proceso espacial). Cada
//  приставка aporta un matiz direccional fijo: при-=llegada, у-=salida,
//  вы-=salir fuera, в-/во-=entrar, до-=alcanzar, про-=pasar, об-=rodear,
//  под-=acercarse, от-=apartarse, пере-=cruzar, за-=entrar de paso,
//  по-=iniciar el movimiento. Es el урок más narrativo del libro: la
//  historia de Igor (salió de casa, fue a la parada, se acercó, entró
//  en el autobús, pasó tres paradas, salió, llegó al centro comercial,
//  entró, recorrió una sala, rodeó toda la sala, se acercó al
//  dependiente, se apartó, se acercó a la caja, se fue, entró en un
//  café, salió, cruzó la calle, se fue en autobús a casa, llegó,
//  le entregaron el ordenador) condensa los 12 prefijos en un solo
//  relato espacial.
// ============================================================

export const B3L5_MODULE: DorogaModule = {
  id: "b3-l5",
  book: 3,
  lesson: 5,
  fase: "III",
  urokTitleRu:
    "Антон идёт в университет. Каждый день Антон ходит в университет. Сейчас друзья едут за город. Каждое воскресенье друзья ездят за город. Вчера друзья ходили на концерт (= были на концерте). Сегодня вечером мы идём в театр.",
  urokTitleEs:
    "Antón va (ahora, a pie) a la universidad. Cada día Antón va (ida y vuelta) a la universidad. Ahora los amigos van (en transporte) fuera de la ciudad. Cada domingo los amigos van (ida y vuelta) fuera de la ciudad. Ayer los amigos fueron (fueron y volvieron) a un concierto (= estuvieron en el concierto). Esta noche vamos (tenemos intención de ir) al teatro.",
  skill: {
    es: "Dominar el sistema de los ГЛАГОЛЫ ДВИЖЕНИЯ rusos: 8 PAREJAS básicas (no verbos aislados) que oponen I группа (определённый, однонаправленный: «идёт» — va ahora en una dirección, en progreso) a II группа (неопределённый, разнонаправленный: «ходит» — ida-vuelta, habitual, multidireccional o habilidad). Las 5 parejas intransitivas (Табл. 1): идти/ходить (a pie), ехать/ездить (en transporte), бежать/бегать (correr), лететь/летать (volar), плыть/плавать (nadar/navegar); y las 3 parejas transitivas con objeto кого?/что? В.(4) (Табл. 2): нести/носить (llevar en mano caminando), везти/возить (transportar en vehículo), вести/водить (conducir a una persona/animal de la mano).\nUsar la I группа (determinate) en TRES contextos: (1) однократное движение в одном направлении — «Сергей идёт в институт» (presente), «шёл в институт и думал об экзаменах» (pasado, con información paralela: velocidad, duración, acción simultánea); (2) повторяющееся движение в одном направлении (presente habitual unidireccional) — «каждое утро студенты едут в университет»; (3) намерение (planes futuros, solo presente) — «сегодня вечером мы идём в театр» (= хотим пойти, решили пойти).\nUsar la II группа (indeterminate) en CINCO contextos: (1) однократное движение «туда и обратно» (pasado) — «вчера друзья ходили на концерт» (= были на концерте); (2) повторяющееся ida-vuelta — «каждую субботу друзья ездят за город»; (3) движение в разных направлениях — «дети бегают по парку»; (4) умение/способность — «ребёнок уже ходит» (= умеет ходить), «люди ходят, птицы летают, рыбы плавают»; (5) общее название движения (como clase) — «Антон любит ходить пешком и ездить на машине, но не любит летать на самолёте».\nFormar verbos con ПРИСТАВКИ espaciales (I группа): приставка + verbo I группы (идти/ехать…) = СВ perfectivo (прийти, приехать, уйти, уехать, выйти, войти, дойти, пройти, обойти, подойти, отойти, перейти, зайти, пойти); приставка + verbo II группы (ходить/ездить…) = НСВ imperfectivo (приходить, приезжать, уходить…). Cada una de las 12 приставок aporta un matiz direccional FIJO: по-=iniciar el movimiento; при-=llegada; у-=salida/partida; вы-=salir fuera (de dentro a fuera); в-/во-=entrar (de fuera a dentro); до-=alcanzar el destino; про-=pasar por/travesar; об-=rodear; под-=acercarse; от-=apartarse; пере-=cruzar al otro lado; за-=entrar de paso/visitar brevemente. Conjugar los irregulares: идти (я иду, ты идёшь, они идут; шёл/шла/шло/шли; иди!), ехать (я еду, ты едешь, они едут; ехал; поезжай!), бежать (mixta: я бегу, ты бежишь, он бежит, мы бежим, вы бежите, они бегут; бежал; беги!).",
    en: "Master the Russian MOTION VERBS system: 8 basic PAIRS (not isolated verbs) opposing I group (determinate, unidirectional: «идёт» — is going now in one direction, in progress) to II group (indeterminate, multidirectional: «ходит» — round-trip, habitual, multidirectional or ability). 5 intransitive pairs (Table 1): идти/ходить (on foot), ехать/ездить (by transport), бежать/бегать (run), лететь/летать (fly), плыть/плавать (swim/sail); 3 transitive pairs with object (Table 2): нести/носить (carry by hand), везти/возить (transport by vehicle), вести/водить (lead a person/animal).\nUse I group (determinate) in THREE contexts: (1) single movement in one direction — «Сергей идёт в институт»; (2) repeated movement in one direction (habitual) — «каждое утро студенты едут»; (3) intention (future plans, present only) — «сегодня идём в театр» (= want to go).\nUse II group (indeterminate) in FIVE contexts: (1) single round-trip (past) — «вчера ходили на концерт» (= were); (2) repeated round-trip; (3) multidirectional — «бегают по парку»; (4) ability — «ребёнок ходит» (= can walk); (5) general name — «любит летать на самолёте».\nForm verbs with spatial PREFIXES (I group): prefix + I group verb = perfective СВ (прийти, приехать, уйти, выйти, войти, дойти, пройти, обойти, подойти, отойти, перейти, зайти, пойти); prefix + II group verb = imperfective НСВ (приходить, приезжать, уходить). 12 prefixes with FIXED directional meaning: по-=start; при-=arrival; у-=departure; вы-=exit; в-/во-=enter; до-=reach; про-=pass; об-=go around; под-=approach; от-=move away; пере-=cross; за-=drop in.",
  },
  requires: ["b3-l3", "b3-l4"], // tras причастия (L2-L3) + adjetivos (L4); los глаголы движения cierran el subsistema verbal.

  // ---------- 1. SUB-TARJETAS DE GRAMÁTICA PURA ----------
  subCards: [
    // ---- 5.1 Глаголы движения: las 8 parejas I/II группа (Таблицы 1-2) ----
    {
      id: "b3l5-motion-pairs",
      title: {
        es: "Глаголы движения: las 8 parejas I/II группа (определённый ↔ неопределённый)",
        en: "Motion verbs: the 8 pairs I/II group (determinate ↔ indeterminate)",
      },
      ruleStructured: {
        lead: {
          es: "El ruso tiene CATORCE parejas de verbos de movimiento, no verbos aislados. Cada pareja opone un verbo I группы (определённый / однонаправленный: «идёт» — va ahora en una dirección, en progreso) a un verbo II группы (неопределённый / разнонаправленный: «ходит» — va en varias direcciones, hace el recorrido ida-vuelta, lo hace habitualmente, o sabe hacerlo). Las 5 parejas intransitivas básicas (Табл. 1): идти/ходить (a pie), ехать/ездить (en transporte), бежать/бегать (correr), лететь/летать (volar), плыть/плавать (nadar/navegar). Las 3 parejas transitivas (Табл. 2, con objeto кого?/что? В.(4)): нести/носить (llevar en mano caminando), везти/возить (transportar en vehículo), вести/водить (conducir a una persona o animal de la mano). La pregunta clave: «¿el movimiento es en UNA dirección y en progreso (I группа) o es ida-vuelta/habitual/multidireccional/habilidad (II группа)?».",
          en: "Russian has FOURTEEN pairs of motion verbs, not isolated verbs. Each pair opposes a I group verb (determinate, unidirectional: «идёт» — is going now in one direction, in progress) to a II group verb (indeterminate, multidirectional: «ходит» — round-trip, habitual, multidirectional, or ability). 5 basic intransitive pairs (Table 1): идти/ходить (on foot), ехать/ездить (by transport), бежать/бегать (run), лететь/летать (fly), плыть/плавать (swim). 3 transitive pairs (Table 2, with object): нести/носить (carry by hand), везти/возить (transport by vehicle), вести/водить (lead a person/animal). Key question: «is the movement in ONE direction and in progress (I group) or round-trip/habitual/multidirectional/ability (II group)?».",
        },
        points: [
          { tag: { es: "I группа = однонаправленный", en: "I group = unidirectional" }, text: { es: "«идёт» = va ahora en una dirección, en progreso; «ехал» = iba en una dirección. Movimiento en un solo sentido en el momento de hablar (presente) o en un momento del pasado. Pregunta: «куда?(4)» o «откуда?(2)».", en: "«идёт» = is going now in one direction, in progress. Movement in one direction at the moment of speaking or at a past moment. Question: «куда?(4)» or «откуда?(2)»." } },
          { tag: { es: "II группа = разнонаправленный", en: "II group = multidirectional" }, text: { es: "«ходит» = va en varias direcciones / ida-vuelta / habitualmente / sabe ir. Cubre: ida-vuelta (туда и обратно), repetición, movimiento disperso, habilidad, nombre genérico. Movimiento NO limitado a una dirección única en progreso.", en: "«ходит» = goes in various directions / round-trip / habitually / can go. Covers: round-trip, repetition, scattered movement, ability, generic name." } },
          { tag: { es: "5 parejas intransitivas (Табл. 1)", en: "5 intransitive pairs (Table 1)" }, text: { es: "идти/ходить (a pie), ехать/ездить (en transporte con ruedas), бежать/бегать (correr), лететь/летать (volar), плыть/плавать (nadar, navegar). Sin objeto directo.", en: "идти/ходить (on foot), ехать/ездить (by wheeled transport), бежать/бегать (run), лететь/летать (fly), плыть/плавать (swim, sail). No direct object." } },
          { tag: { es: "3 parejas transitivas (Табл. 2)", en: "3 transitive pairs (Table 2)" }, text: { es: "нести/носить (llevar algo en las manos mientras se camina), везти/возить (transportar algo/persona en un vehículo), вести/водить (llevar de la mano a una persona o animal: niño, perro, turistas). Llevan objeto кого?/что? В.(4).", en: "нести/носить (carry something in hand while walking), везти/возить (transport by vehicle), вести/водить (lead a person/animal by the hand). Take object В.(4)." } },
          { tag: { es: "uso conjunto", en: "joint use" }, text: { es: "Los transitivos suelen usarse CON el verbo de movimiento paralelo: «идёт и несёт» (va y lleva), «ехал и вёз» (iba y transportaba), «идёт и ведёт» (va y conduce a). El verbo de locomoción (идти/ехать) marca el desplazamiento; el transitivo (нести/везти/вести) marca el objeto acompañante.", en: "Transitives are used WITH the parallel motion verb: «идёт и несёт» (goes and carries), «ехал и вёз». The locomotion verb marks displacement; the transitive marks the accompanying object." } },
          { tag: { es: "ambos НСВ", en: "both imperfective" }, text: { es: "ATENCIÓN: I y II группа son AMBAS НСВ (imperfectivo). La oposición не entre aspecto (НСВ/СВ), sino entre DIRECCIONALIDAD (una dirección vs varias). El aspecto СВ se introduce con las приставки (subCards 5.4-5.5).", en: "ATTENTION: I and II group are BOTH imperfective (НСВ). The opposition is not aspect (НСВ/СВ) but DIRECTIONALITY (one direction vs several). The perfective СВ comes with prefixes (subCards 5.4-5.5)." } },
        ],
      },
      rule: {
        es: "El ruso dispone de CATORCE parejas de verbos de movimiento, el subsistema verbal más complejo de la lengua y la frontera que separa el B1 del B2. La idea central es que el ruso NO tiene un verbo único «ir» como el español «ir» o el inglés «to go»: tiene PAREJAS que oponen dos matices de direccionalidad. Cada pareja se compone de un verbo I группы (определённый, однонаправленный) y un verbo II группы (неопределённый, разнонаправленный). El verbo I группы describe un movimiento en UNA dirección, en progreso, en el momento de hablar (presente) o en un momento concreto del pasado: «Антон идёт в университет» (Antón va ahora, a pie, en una dirección, hacia la universidad); «Сергей шёл в институт и думал об экзаменах» (Sergéi iba, a pie, en una dirección, y pensaba en los exámenes). El verbo II группы describe un movimiento que NO se limita a una dirección única en progreso: puede ser un recorrido de ida y vuelta («туда и обратно»), un movimiento habitual repetido, un movimiento disperso en varias direcciones, una habilidad, o el nombre genérico de la clase de movimiento: «каждый день Антон ходит в университет» (cada día Antón hace el recorrido ida-vuelta a la universidad); «вчера друзья ходили на концерт» (ayer los amigos fueron al concierto y volvieron = estuvieron en el concierto); «дети бегают по парку» (los niños corren por el parque en varias direcciones); «ребёнок уже ходит» (el niño ya sabe caminar); «люди ходят, птицы летают, рыбы плавают» (las personas caminan, los pájaros vuelan, los peces nadan — nombre genérico). La Таблица 1 del libro fija las CINCO parejas intransitivas básicas: «идти / ходить» (a pie: «Антон идёт в университет» / «каждый день Антон ходит в университет»); «ехать / ездить» (en transporte con ruedas: «сейчас друзья едут за город» / «каждое воскресенье друзья ездят за город»); «бежать / бегать» (correr: «спортсмен бежит к финишу» / «футболисты бегают по полю»); «лететь / летать» (volar: «Иван летит на конференцию в Лондон» / «Иван часто летает на конференции»); «плыть / плавать» (nadar/navegar: «лодка плывёт к берегу» / «студенты плавают в бассейне»). La Таблица 2 añade las TRES parejas transitivas, que llevan un objeto directo en В.(4) (кого?/что?): «нести / носить» (llevar algo en las manos mientras se camina: «Антон несёт книги в университет» / «каждый день Антон носит на занятия учебники»); «везти / возить» (transportar algo o a alguien en un vehículo: «семья везёт на машине вещи на дачу» / «автобусы возят пассажиров по городу»); «вести / водить» (conducir o llevar de la mano a una persona o animal: «папа ведёт ребёнка в зоопарк» / «мама водит ребёнка в детский сад», «экскурсовод водит туристов по городу»). El libro subraya (pág 127) que los transitivos se usan a menudo CON el verbo de locomoción paralelo: «идёт и несёт» (va a pie y lleva), «шёл и нёс» (iba a pie y llevaba), «едет и везёт» (va en vehículo y transporta), «ехал и вёз» (iba en vehículo y transportaba), «идёт и ведёт» (va a pie y conduce a alguien), «шёл и вёл» (iba y conducía). La doble marca (locomoción + objeto) es la norma cuando se quiere precisar tanto el desplazamiento como el acompañamiento. La trampa capital del hispanohablante: el español «ir» cubre TODOS los matices («voy a la universidad» = ahora / cada día / ayer fui), y el contexto desambigua. El ruso obliga a ELEGIR la pareja correcta en cada frase: «иду в университет» (ahora, en una dirección) frente a «хожу в университет» (cada día, ida-vuelta) frente a «ходил в университет» (ayer, ida-vuelta = estuve). La segunda trampa: AMBAS grupos son НСВ (imperfectivo). La oposición I/II NO es de aspecto (НСВ vs СВ), sino de DIRECCIONALIDAD (una dirección en progreso vs varias direcciones / ida-vuelta / habilidad). El aspecto СВ (perfectivo) se introduce solo con las ПРИСТАВКИ (subCards 5.4-5.5): «пойти» (СВ = empezar a ir), «прийти» (СВ = haber llegado), frente a «идти» (НСВ = ir ahora). La tercera trampa: «ехать» es siempre I группа (una dirección, en vehículo) y NO tiene infinitivo de II grupo en el habla normal; para el movimiento habitual en vehículo se usa «ездить» (II группа): «каждый день езжу на работу» (no *«езжу»... sí, езжу es correcto). Pero «ехать» en presente habitual NO se usa: *«каждый день еду» es error salvo en el caso especial de «repetición en una dirección» que el libro sí admite («каждое утро студенты едут в университет»).",
        en: "Russian has FOURTEEN pairs of motion verbs, the most complex verbal subsystem. The central idea: Russian does NOT have a single verb «to go» like Spanish «ir» — it has PAIRS opposing two directionality nuances. I group (determinate, unidirectional) describes movement in ONE direction, in progress: «Антон идёт в университет» (is going now, on foot, in one direction). II group (indeterminate, multidirectional) describes movement NOT limited to one direction in progress: round-trip, habitual, scattered, ability, or generic name: «каждый день Антон ходит в университет» (daily round-trip); «вчера друзья ходили на концерт» (went and came back = were); «дети бегают по парку» (run in various directions); «ребёнок уже ходит» (can walk). Table 1: 5 intransitive pairs — идти/ходить, ехать/ездить, бежать/бегать, лететь/летать, плыть/плавать. Table 2: 3 transitive pairs with object В.(4) — нести/носить (carry by hand), везти/возить (transport by vehicle), вести/водить (lead by the hand). Joint use: «идёт и несёт» (goes and carries), «ехал и вёз». Trap: Spanish «ir» covers all nuances; Russian forces the choice: «иду» (now) vs «хожу» (daily) vs «ходил» (yesterday round-trip). Second trap: BOTH groups are imperfective (НСВ); the opposition is directionality, not aspect. Third trap: «ехать» is always I group; habitual vehicle movement uses «ездить».",
      },
      why: {
        es: "El español tiene un solo verbo «ir» que cubre todos los matices de desplazamiento: «voy a la universidad» (ahora), «voy a la universidad todos los días» (habitual), «fui a la universidad ayer» (pasado, ida-vuelta), «fui a Madrid en tren» (pasado, ida-vuelta en vehículo), «el niño ya va» (habilidad, sabe desplazarse). El contexto y los adverbios («ahora», «todos los días», «ayer») desambiguan, pero el verbo es siempre «ir». El inglés hace lo mismo con «to go»: «I'm going», «I go every day», «I went yesterday». El ruso, en cambio, obliga al hablante a CODIFICAR el matiz direccional en la FORMA del verbo, mediante la elección de la pareja I/II. La razón es histórica: el eslavo común heredó del indoeuropeo un sistema de verbos de movimiento que distinguía el movimiento determinado (en una dirección, con un destino) del movimiento indeterminado (en varias direcciones, sin destino fijo, o como actividad). Esta distinción se perdió en las lenguas romances (que unificaron todo en «ir/ire/aller») y en las germánicas («to go/gehen»), pero el ruso la conservó y la hizo productiva en 14 parejas. Para el hispanohablante, aprender los глаголы движения es como aprender un segundo sistema de conjugación: no basta con saber que «идти» = ir a pie; hay que saber CUÁNDO usar «идти» frente a «ходить», «ехать» frente a «ездить», etc. La regla mnemotécnica clave es la pregunta: «¿el movimiento es en UNA dirección, ahora/en progreso (I группа), o es ida-vuelta/habitual/varias direcciones/habilidad (II группа)?». Si la respuesta es «una dirección, en progreso» → I группа (иду, еду, бегу, лечу, плыву). Si la respuesta es «ida y vuelta» o «habitual» o «varias direcciones» o «habilidad» o «nombre genérico» → II группа (хожу, езжу, бегаю, летаю, плаваю). La segunda trampa es la oposición aspectual. El hispanohablante tiende a pensar que I группа = СВ (perfectivo) y II группа = НСВ (imperfectivo), porque «идёт» parece un evento puntual (ahora) y «ходит» parece un proceso (habitual). Pero ESTO ES FALSO: I y II grupo son AMBAS НСВ (imperfectivo). La prueba es que ambas pueden usarse en presente continuo («идёт» = está yendo ahora, «ходит» = suele ir) y en pasado («шёл» = iba, «ходил» = solía ir / fue y volvió). El aspecto СВ (perfectivo) se introduce SOLO con las приставки (subCards 5.4-5.5): «пойти» (СВ = empezar a ir), «прийти» (СВ = haber llegado), «уйти» (СВ = haberse ido). La tercera trampa es la conjugación irregular. «идти» es regular pero con supletismo en el pasado: presente «иду/идёшь/идут», pasado «шёл/шла/шло/шли» (la raíz cambia a ш-). «ехать» tiene presente regular («еду/едешь/едут») pero el imperativo es supletivo: «поезжай(те)!» (no *«ехай»). «бежать» es de conjugación MIXTA: «я бегу, ты бежишь, он бежит, мы бежим, вы бежите, они бегут» (1.ª sg y 3.ª pl en -у, las demás en -ишь/-ит/-им/-ите, como II спряжение). «хотеть» (que aparece en «хотим пойти») es también mixta: «я хочу, ты хочешь, он хочет, мы хотим, вы хотите, они хотят». La cuarta trampa es la pareja transitiva: el hispanohablante dice «llevo los libros» y no sabe si usar «несу» (en mano, caminando) o «везу» (en vehículo) o «веду» (a una persona). La distinción rusa es precisa: «нести» = llevar en las manos o sobre el cuerpo mientras se camina; «везти» = transportar en un vehículo (el objeto va en el vehículo, no en las manos); «вести» = conducir o llevar de la mano a un ser animado (niño, perro, turista). Así, «llevo los libros a la universidad» = «несу книги» (en mano, caminando); «llevo los muebles a la casa de campo» = «везу вещи» (en coche); «llevo al niño al zoo» = «веду ребёнка» (de la mano). El libro ejercita esta distinción con el diálogo «Кто будет вести её гулять?» (quién la sacará a pasear [al perro]) — aquí «вести» porque es un animal animado que se conduce.",
        en: "Spanish has a single verb «ir» covering all displacement nuances: «voy a la universidad» (now), «voy todos los días» (habitual), «fui ayer» (past, round-trip). English does the same with «to go». Russian forces the speaker to ENCODE the directional nuance in the verb FORM, via the I/II pair choice. The reason is historical: Common Slavic inherited from Indo-European a motion verb system distinguishing determinate movement (one direction, with destination) from indeterminate (various directions, no fixed destination, or as activity). This distinction was lost in Romance and Germanic but preserved productively in Russian (14 pairs). Mnemonic rule: «is the movement in ONE direction, in progress (I group), or round-trip/habitual/various directions/ability (II group)?». One direction in progress → I group (иду, еду). Round-trip/habitual/ability → II group (хожу, езжу). Second trap: I and II are BOTH imperfective (НСВ); the opposition is directionality, not aspect. Perfective СВ comes only with prefixes. Third trap: irregular conjugation — «идти» has suppletive past «шёл/шла»; «ехать» has suppletive imperative «поезжай»; «бежать» is mixed conjugation. Fourth trap: transitive pair — «нести» (carry by hand), «везти» (transport by vehicle), «вести» (lead a person/animal).",
      },
      table: {
        caption: {
          es: "Таблица 1-2 · Las 8 parejas de глаголы движения (I/II группа, intransitivas + transitivas)",
          en: "Table 1-2 · The 8 motion verb pairs (I/II group, intransitive + transitive)",
        },
        headers: [
          { es: "pareja", en: "pair" },
          { es: "I группа (однонапр.)", en: "I group (unidirectional)" },
          { es: "II группа (разнонапр.)", en: "II group (multidirectional)" },
          { es: "matiz", en: "nuance" },
        ],
        rows: [
          { label: { es: "a pie", en: "on foot" }, cells: ["идти", "ходить", "ir/andar a pie (иду ahora / хожу habitual)"] },
          { label: { es: "en vehículo", en: "by vehicle" }, cells: ["ехать", "ездить", "ir en transporte con ruedas (еду / езжу)"] },
          { label: { es: "correr", en: "run" }, cells: ["бежать", "бегать", "correr en una dirección (бегу) / correr en varias (бегаю)"] },
          { label: { es: "volar", en: "fly" }, cells: ["лететь", "летать", "volar en una dirección (лечу) / volar en varias o habilidad (летаю)"] },
          { label: { es: "nadar/navegar", en: "swim/sail" }, cells: ["плыть", "плавать", "nadar/navegar en una dirección (плыву) / nadar habitual o habilidad (плаваю)"] },
          { label: { es: "llevar en mano", en: "carry by hand" }, cells: ["нести (+кого?/что? В.4)", "носить", "llevar algo caminando (несу / ношу)"] },
          { label: { es: "transportar", en: "transport" }, cells: ["везти (+кого?/что? В.4)", "возить", "transportar en vehículo (везу / возят пассажиров)"] },
          { label: { es: "conducir/llevar", en: "lead" }, cells: ["вести (+кого? В.4)", "водить", "llevar de la mano a persona/animal (веду ребёнка / водит туристов)"] },
        ],
      },
      examples: [
        { ru: "Антон идёт в университет. / Каждый день Антон ходит в университет.", es: "Antón va (ahora, a pie) a la universidad. / Cada día Antón va (ida-vuelta) a la universidad.", en: "Anton is going (now, on foot) to the university. / Every day Anton goes (round-trip) to the university." },
        { ru: "Сейчас друзья едут за город. / Каждое воскресенье друзья ездят за город.", es: "Ahora los amigos van (en transporte) fuera de la ciudad. / Cada domingo los amigos van (ida-vuelta) fuera de la ciudad.", en: "The friends are going (by transport) out of town now. / Every Sunday the friends go (round-trip) out of town." },
        { ru: "Спортсмен бежит к финишу. / Футболисты бегают по полю.", es: "El deportista corre (en una dirección) hacia la meta. / Los futbolistas corren (en varias direcciones) por el campo.", en: "The athlete runs (in one direction) toward the finish. / The footballers run (in various directions) around the field." },
        { ru: "Иван летит на конференцию в Лондон. / Иван часто летает на международные конференции.", es: "Iván vuela (ahora, en una dirección) a una conferencia en Londres. / Iván suele volar (habitual) a conferencias internacionales.", en: "Ivan is flying (now, one direction) to a conference in London. / Ivan often flies (habitual) to international conferences." },
        { ru: "Антон несёт книги в университет. / Каждый день Антон носит на занятия учебники.", es: "Antón lleva (en mano, ahora) los libros a la universidad. / Cada día Antón lleva (habitual) los manuales a clase.", en: "Anton is carrying (by hand, now) books to the university. / Every day Anton carries (habitual) textbooks to class." },
        { ru: "Папа ведёт ребёнка в зоопарк. / Мама водит ребёнка в детский сад.", es: "Papá lleva (de la mano, ahora) al niño al zoo. / Mamá lleva (habitual) al niño a la guardería.", en: "Dad is leading (by the hand, now) the child to the zoo. / Mom takes (habitual) the child to kindergarten." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa: «Antón va (ahora, a pie) a la universidad».", en: "Complete: 'Anton is walking to the university now'." },
          ru: "Антон ___ в университет (сейчас).",
          options: ["идёт", "ходит", "пойдёт", "ходил"],
          answer: "идёт",
          explanation: { es: "Movimiento en UNA dirección, en progreso (ahora) → I группа: «идёт».", en: "Movement in ONE direction, in progress (now) → I group: «идёт»." },
          trap: { es: "Trampa: «ходит» sería habitual/ida-vuelta, no ahora.", en: "Trap: «ходит» would be habitual/round-trip, not now." },
        },
        {
          prompt: { es: "Completa: «Ayer los amigos fueron al concierto (y volvieron)».", en: "Complete: 'Yesterday the friends went to the concert (and came back)'." },
          ru: "Вчера друзья ___ на концерт.",
          options: ["ходили", "шли", "идут", "ходят"],
          answer: "ходили",
          explanation: { es: "Ida-vuelta en pasado → II группа: «ходили» (= были на концерте).", en: "Round-trip in past → II group: «ходили» (= were at the concert)." },
          trap: { es: "Trampa: «шли» sería ir en una dirección sin volver (no estaban aún en el concierto).", en: "Trap: «шли» would be going in one direction without returning." },
        },
        {
          prompt: { es: "Pareja transitiva: «llevar los muebles a la дача en coche» →", en: "Transitive pair: «carry furniture to the dacha by car» →" },
          ru: "Семья ___ на машине вещи на дачу.",
          options: ["везёт", "несёт", "ведёт", "возит"],
          answer: "везёт",
          explanation: { es: "Transportar en vehículo (una dirección, ahora) → I группа «везёт» (+кого?/что? В.4 «вещи»). «несёт» sería en mano caminando.", en: "Transport by vehicle (one direction, now) → I group «везёт». «несёт» would be by hand." },
          trap: { es: "Trampa: «возит» sería II группа (habitual/repetido); aquí es un viaje único ahora.", en: "Trap: «возит» would be II group (habitual); here it is a single trip now." },
        },
      ],
    },

    // ---- 5.2 I группа (determinate): 3 usos (unidireccional, repetido, намерение) ----
    {
      id: "b3l5-i-group-uses",
      title: {
        es: "I группа (определённый): 3 usos — unidireccional, repetido unidireccional, намерение",
        en: "I group (determinate): 3 uses — unidirectional, repeated unidirectional, intention",
      },
      ruleStructured: {
        lead: {
          es: "El verbo I группы (определённый, однонаправленный: идёт, едет, бежит, летит, плывёт) tiene TRES usos. (1) ОДНОКРАТНОЕ движение в ОДНОМ направлении (presente o pasado): «Сергей идёт в институт» (ahora), «Сергей шёл в институт и думал об экзаменах» (pasado, con información paralela: velocidad «шёл со скоростью 60 км/час», duración «шёл 10 минут», acción simultánea «шёл и думал», subordinada temporal «когда шёл, встретил друга»). (2) ПОВТОРЯЮЩЕЕСЯ движение в ОДНОМ направлении (presente habitual unidireccional, especial): «каждое утро студенты едут в университет» (todos los mañanas, en una dirección). (3) НАМЕРЕНИЕ (planes futuros, SOLO presente): «сегодня вечером мы идём в театр» (= хотим пойти, решили пойти, собираемся пойти); «в среду мои друзья летят в Европу» (= quieren volar, decidido).",
          en: "The I group verb (determinate, unidirectional: идёт, едет) has THREE uses. (1) SINGLE movement in ONE direction (present or past): «Сергей идёт в институт» (now), «шёл в институт и думал об экзаменах» (past, with parallel info: speed, duration, simultaneous action). (2) REPEATED movement in ONE direction (habitual unidirectional, special): «каждое утро студенты едут в университет». (3) INTENTION (future plans, present ONLY): «сегодня вечером мы идём в театр» (= want to go, decided to go).",
        },
        points: [
          { tag: { es: "uso 1: unidireccional ahora", en: "use 1: unidirectional now" }, text: { es: "«Сергей идёт в институт» (presente: va ahora, en una dirección). «Сергей шёл в институт» (pasado: iba, en una dirección). La marca: una dirección, en progreso, momento concreto.", en: "«Сергей идёт в институт» (present: going now, one direction). «шёл» (past: was going, one direction)." } },
          { tag: { es: "uso 1 + info paralela", en: "use 1 + parallel info" }, text: { es: "El I grupo admite información paralela: velocidad («поезд идёт со скоростью 60 км/час»), duración («шёл в институт 10 минут»), acción simultánea («шёл и думал об экзаменах»), subordinada temporal («когда шёл, встретил друга»). El II grupo NO admite esta información (no se dice *«ходил 10 минут» en este sentido).", en: "I group admits parallel info: speed («идёт со скоростью 60 км/час»), duration («шёл 10 минут»), simultaneous action («шёл и думал»), temporal subordinate («когда шёл, встретил друга»)." } },
          { tag: { es: "uso 2: repetido unidireccional", en: "use 2: repeated unidirectional" }, text: { es: "Presente habitual en UNA dirección: «каждое утро студенты едут в университет», «утром дети идут в школу, а днём возвращаются домой». Es un uso especial del I группа para la rutina unidireccional (no ida-vuelta).", en: "Habitual present in ONE direction: «каждое утро студенты едут в университет». Special I group use for unidirectional routine (not round-trip)." } },
          { tag: { es: "uso 3: намерение (futuro)", en: "use 3: intention (future)" }, text: { es: "Presente del I grupo para expresar INTENCIÓN/planes futuros: «сегодня вечером мы идём в театр» (= хотим пойти, решили пойти, собираемся пойти); «в среду друзья летят в Европу». SOLO presente: no se usa en pasado (*«вчера мы шли в театр» como intención es imposible).", en: "Present of I group for INTENTION/future plans: «сегодня идём в театр» (= want to go, decided to go). Present ONLY: not used in past." } },
          { tag: { es: "pregunta clave", en: "key question" }, text: { es: "Para elegir I группа: ¿el movimiento es en UNA dirección? ¿está en progreso ahora o en un momento concreto del pasado? ¿o es una intención futura decidida? Si cualquiera de estas tres → I группа (иду/еду/идёт/едет/шёл/ехал).", en: "To choose I group: is the movement in ONE direction? in progress now or at a past moment? or a decided future intention? If any → I group." } },
        ],
      },
      rule: {
        es: "El verbo I группы (определённый, однонаправленный) describe un movimiento que se realiza en UNA dirección, y tiene tres usos bien diferenciados que el hispanohablante debe aprender a distinguir. El PRIMER uso es el ОДНОКРАТНОЕ движение в ОДНОМ направлении, en presente o pasado. En presente, describe el movimiento que está ocurriendo AHORA, en una dirección: «Сергей идёт в институт» (Sergéi va ahora, a pie, en una dirección, hacia la universidad); «сейчас друзья едут за город» (ahora los amigos van, en transporte, en una dirección, fuera de la ciudad); «спортсмен бежит к финишу» (el deportista corre ahora hacia la meta). En pasado, describe el movimiento que ocurría en un momento concreto, en una dirección: «Сергей шёл в институт и думал об экзаменах» (Sergéi iba, a pie, en una dirección, y pensaba); «друзья ехали за город и весело разговаривали» (los amigos iban, en transporte, en una dirección, y charlaban). La CARACTERÍSTICA distintiva del I grupo es que ADMITE información paralela sobre el movimiento: la velocidad («поезд идёт со скоростью 60 км/час», «самолёт летит со скоростью 800 км/час», «автомобиль едет со скоростью 100 км/час»); la duración («Сергей шёл в институт 10 minutos» — iba durante 10 minutos); la acción simultánea («шёл и думал об экзаменах» — iba y pensaba; «когда Сергей шёл в институт, он встретил своего друга» — cuando iba, se encontró con su amigo). Esta información paralela es INCOMPATIBLE con el II grupo: no se dice *«ходил в институт 10 minutos» en el sentido de duración del trayecto único, ni *«ходил и думал» en el sentido de acción simultánea durante un trayecto único, porque el II grupo expresa ida-vuelta o dispersión, no un trayecto único en progreso. El SEGUNDO uso es el ПОВТОРЯЮЩЕЕСЯ движение в ОДНОМ направлении, un caso especial del presente habitual. Aquí el I grupo describe una rutina que se repite siempre en la MISMA dirección: «каждое утро студенты едут в университет» (cada mañana los estudiantes van, en transporte, en una dirección — hacia la universidad); «утром дети идут в школу, а днём возвращаются домой» (por la mañana los niños van a la escuela, en una dirección, y por la tarde vuelven a casa). Obsérvese que aquí el I grupo (едут, идут) se usa para el tramo de ida, aunque sea habitual, porque cada vez es un movimiento unidireccional. El II grupo (ездят, ходят) se reservaría para el recorrido ida-vuelta completo o para el movimiento disperso. El TERCER uso es el НАМЕРЕНИЕ (intención, planes futuros), y es el más sorprendente para el hispanohablante. El presente del I grupo puede expresar una INTENCIÓN ya decidida para el futuro inmediato: «сегодня вечером мы идём в театр» (esta noche vamos al teatro = queremos ir, hemos decidido ir, tenemos intención de ir); «в среду мои друзья летят в Европу» (el miércoles mis amigos vuelan a Europa = tienen decidido volar). El libro subraya que este uso es SOLO del presente: el I grupo en pasado NO expresa intención (*«вчера мы шли в театр» como intención es imposible, porque el pasado no puede expresar planes futuros). La equivalencia es: presente del I grupo + contexto futuro = «querer/decidir/planear ir». El libro da la fórmula: «мы идём в театр = хотим пойти, решили пойти, собираемся пойти». La trampa del hispanohablante es triple. Primera: el español usa «ir a + infinitivo» para la intención futura («vamos a ir al teatro»), y el hispanohablante tiende a calcar con «будем идти» (futuro del I grupo) o «пойдём» (prefijado СВ). Pero el ruso prefiere el PRESENTE del I grupo: «идём» (presente) = intención futura. La segunda trampa: el presente habitual del I grupo (uso 2) parece contradecir la regla de que «lo habitual es II grupo». La distinción es sutil: si la rutina es unidireccional (siempre el mismo tramo de ida), I grupo (едут в университет cada утро); si la rutina es ida-vuelta (van y vuelven cada día), II grupo (ездят в университет cada день). La pregunta es: ¿cada vez es un solo tramo de ida (I), o cada vez es un recorrido completo ida-vuelta (II)? La tercera trampa: la información paralela (velocidad, duración, acción simultánea) es el MARCADOR del I grupo. Si la frase admite «durante X minutos» o «y pensaba en Y», es I grupo. Si la frase expresa «fue y volvió» o «solía ir», es II grupo. Así, «шёл в институт 10 минут» (I grupo: duración del trayecto único) frente a «ходил в институт каждый день» (II grupo: rutina ida-vuelta).",
        en: "The I group verb (determinate) describes movement in ONE direction, with three uses. FIRST: SINGLE movement in ONE direction, present or past. Present: «Сергей идёт в институт» (is going now, one direction). Past: «шёл в институт и думал об экзаменах» (was going, one direction, and thinking). The DISTINCTIVE feature: I group ADMITS parallel info — speed («идёт со скоростью 60 км/час»), duration («шёл 10 минут»), simultaneous action («шёл и думал»), temporal subordinate («когда шёл, встретил друга»). This parallel info is INCOMPATIBLE with II group. SECOND: REPEATED movement in ONE direction (special habitual present): «каждое утро студенты едут в университет» (each morning, one direction). THIRD: INTENTION (future plans, present ONLY): «сегодня вечером мы идём в театр» (= want to go, decided to go). The present of I group + future context = intention. Trap: Spanish uses «ir a + infinitive» («vamos a ir»); Russian prefers PRESENT of I group: «идём». Second trap: habitual I group (use 2) seems to contradict «habitual = II group». Distinction: if the routine is unidirectional (always the same outbound leg), I group; if round-trip, II group. Third trap: parallel info (speed, duration, simultaneous action) is the MARKER of I group.",
      },
      why: {
        es: "El español cubre los tres usos del I grupo ruso con construcciones distintas, y el hispanohablante debe aprender a reconocer cuándo el ruso usa el presente simple del I grupo donde el español usa otra cosa. El PRIMER uso (movimiento unidireccional ahora o en un momento pasado) corresponde al español «estar yendo» (presente continuo: «está yendo a la universidad» = «идёт в университет») o al español «ir» con marcador temporal («ayer iba a la universidad» = «шёл в университет»). El español distingue el presente continuo («está yendo») del presente simple («va»), pero el ruso NO tiene esa distinción: «идёт» sirve para ambos («va» y «está yendo»). La diferencia es que el ruso marca la DIRECCIONALIDAD (una dirección = I группа, varias = II группа), no el tiempo gramatical del continuo. La información paralela (velocidad, duración, acción simultánea) es la PRUEBA diagnóstica del I grupo: si la frase admite «a 60 km/h» o «durante 10 minutos» o «y pensaba en los exámenes», es I grupo, porque solo el movimiento unidireccional en progreso admite esos complementos. El II grupo (ida-vuelta, dispersión) no los admite porque no hay un trayecto único cuyo velocidad o duración se pueda medir. El SEGUNDO uso (habitual unidireccional) es el más sutil. El español dice «los estudiantes van a la universidad cada mañana» con «van» (presente simple), y no distingue si es unidireccional o ida-vuelta. El ruso distingue: si el énfasis es el tramo de ida (cada mañana, en una dirección, hacia la universidad), I grupo (едут); si el énfasis es el recorrido completo ida-vuelta (van y vuelven cada día), II grupo (ездят). En la práctica, ambos son posibles y el matiz depende del foco: «каждое утро студенты едут в университет» (foco en el tramo de ida, cada mañana) frente a «студенты ездят в университет каждый день» (foco en el recorrido completo, ida-vuelta). El libro admite ambos y el hablante nativo alterna según el énfasis. El TERCER uso (intención futura) es el más chocante para el hispanohablante. El español expresa la intención futura con «ir a + infinitivo» («vamos a ir al teatro esta noche») o con el futuro («iremos al teatro») o con «tener intención de / planear / decidir ir». El ruso usa el PRESENTE del I grupo: «сегодня идём в театр» (hoy vamos = tenemos decidido ir). La lógica es que la intención decidida se vive como un movimiento ya en marcha mentalmente: la decisión de ir es como el primer paso del ir. El libro lo formula: «идём = хотим пойти, решили пойти, собираемся пойти». La restricción es que este uso es SOLO del presente: el pasado no puede expresar planes futuros (*«вчера мы шли в театр» como intención es absurdo). La trampa concreta: el hispanohablante tiende a traducir «vamos a ir al teatro» con el futuro ruso «будем идти» (que es posible pero pesado y poco frecuente) o con el prefijado «пойдём» (que es СВ = «vamos a ponernos en marcha», más enfocado en el inicio que en la intención). La norma culta rusa prefiere el presente simple «идём» para la intención decidida. La diferencia entre «идём в театр» (presente, intención) y «пойдём в театр» (СВ, propuesta/inicio) es sutil: el primero afirma un plan ya decidido, el segundo propone iniciar el movimiento. Así, «мы идём в театр сегодня» = «hemos decidido ir» (afirmación); «пойдём в театр!» = «¡vamos al teatro!» (propuesta de iniciar ahora).",
        en: "Spanish covers the three I group uses with different constructions. FIRST use (unidirectional now/past) = Spanish «estar yendo» (continuous) or «ir» with temporal marker. Russian does NOT distinguish continuous vs simple present: «идёт» = both «va» and «está yendo». Parallel info (speed, duration, simultaneous action) is the DIAGNOSTIC TEST for I group. SECOND use (habitual unidirectional) is the most subtle: Spanish «van a la universidad cada mañana» does not distinguish; Russian does — unidirectional routine → I group (едут); round-trip routine → II group (ездят). THIRD use (future intention) is the most striking: Spanish uses «ir a + infinitive» («vamos a ir»); Russian uses PRESENT of I group: «сегодня идём в театр» = have decided to go. Present ONLY (past cannot express future plans). Trap: learner tends to translate «vamos a ir» with future «будем идти» (heavy) or prefixed «пойдём» (СВ = start); the norm prefers present «идём». Difference: «идём» (present, decided plan) vs «пойдём» (СВ, proposal to start now).",
      },
      table: {
        caption: {
          es: "Таблица · I группа: 3 usos (unidireccional, repetido unidireccional, намерение)",
          en: "Table · I group: 3 uses (unidirectional, repeated unidirectional, intention)",
        },
        headers: [
          { es: "uso", en: "use" },
          { es: "tiempo", en: "tense" },
          { es: "ejemplo", en: "example" },
        ],
        rows: [
          { label: { es: "1. unidireccional ahora", en: "1. unidirectional now" }, cells: ["presente", "Сергей идёт в институт (va ahora)"] },
          { label: { es: "1. unidireccional pasado", en: "1. unidirectional past" }, cells: ["pasado", "Сергей шёл в институт и думал об экзаменах"] },
          { label: { es: "1. + velocidad", en: "1. + speed" }, cells: ["pres./pas.", "Поезд идёт/шёл со скоростью 60 км/час"] },
          { label: { es: "1. + duración", en: "1. + duration" }, cells: ["pres./pas.", "Сергей идёт/шёл в институт 10 минут"] },
          { label: { es: "1. + acción simult.", en: "1. + simultaneous" }, cells: ["pres./pas.", "шёл и думал / когда шёл, встретил друга"] },
          { label: { es: "2. repetido unidirecc.", en: "2. repeated unidirectional" }, cells: ["presente", "Каждое утро студенты едут в университет"] },
          { label: { es: "3. намерение (futuro)", en: "3. intention (future)" }, cells: ["SOLO presente", "Сегодня вечером мы идём в театр (= хотим пойти)"] },
          { label: { es: "3. намерение", en: "3. intention" }, cells: ["SOLO presente", "В среду друзья летят в Европу (= решили лететь)"] },
        ],
      },
      examples: [
        { ru: "Сергей идёт в институт. / Сергей шёл в институт и думал об экзаменах.", es: "Sergéi va (ahora) al instituto. / Sergéi iba al instituto y pensaba en los exámenes.", en: "Sergei is going to the institute. / Sergei was going to the institute and thinking about exams." },
        { ru: "Поезд идёт со скоростью 60 км/час. Самолёт летит со скоростью 800 км/час.", es: "El tren va a 60 km/h. El avión vuela a 800 km/h.", en: "The train goes at 60 km/h. The plane flies at 800 km/h." },
        { ru: "Каждое утро студенты едут в университет. Утром дети идут в школу, а днём возвращаются домой.", es: "Cada mañana los estudiantes van (unidireccional) a la universidad. Por la mañana los niños van a la escuela, y por la tarde vuelven a casa.", en: "Every morning students go (unidirectional) to the university. In the morning children go to school, and in the afternoon return home." },
        { ru: "Сегодня вечером мы идём в театр (= хотим пойти, решили пойти, собираемся пойти).", es: "Esta noche vamos al teatro (= queremos ir, hemos decidido ir, tenemos intención de ir).", en: "Tonight we are going to the theater (= want to go, decided to go, plan to go)." },
        { ru: "В среду мои друзья летят в Европу (= хотят полететь, решили полететь).", es: "El miércoles mis amigos vuelan a Europa (= quieren volar, han decidido volar).", en: "On Wednesday my friends fly to Europe (= want to fly, decided to fly)." },
        { ru: "Когда Сергей шёл в институт, он встретил своего друга.", es: "Cuando Sergéi iba al instituto, se encontró con su amigo.", en: "When Sergei was going to the institute, he met his friend." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa: «Esta noche vamos al teatro».", en: "Complete: 'Tonight we are going to the theatre'." },
          ru: "Сегодня вечером мы ___ в театр.",
          options: ["идём", "пойдём", "будем идти", "ходим"],
          answer: "идём",
          explanation: { es: "Intención decidida = presente del I grupo: «идём» (= хотим пойти). «пойдём» sería propuesta de iniciar ahora.", en: "Decided intention = present of I group: «идём» (= want to go). «пойдём» would be a proposal to start now." },
          trap: { es: "Trampa: el español «vamos a ir» se calca con futuro «будем идти» (pesado) o «пойдём» (inicio); la norma es presente «идём».", en: "Trap: Spanish «vamos a ir» is calqued with future «будем идти» or «пойдём»; the norm is present «идём»." },
        },
        {
          prompt: { es: "Completa: «Iba al instituto (durante) 10 minutos».", en: "Complete: 'I was walking to the institute for 10 minutes'." },
          ru: "Сергей ___ в институт 10 минут.",
          options: ["шёл", "ходил", "идёт", "ездил"],
          answer: "шёл",
          explanation: { es: "La duración del trayecto único marca el I grupo: «шёл 10 минут» (pasado, unidireccional). «ходил 10 минут» sería ida-vuelta y no admite la duración así.", en: "Duration of a single trip marks I group: «шёл 10 минут». «ходил» (round-trip) does not admit duration this way." },
          trap: { es: "Trampa: la información paralela (duración, velocidad, acción simultánea) es el marcador del I grupo, NO del II.", en: "Trap: parallel info (duration, speed, simultaneous action) is the I group marker, not II." },
        },
        {
          prompt: { es: "I grupo, velocidad: «El avión vuela a 800 km/h» →", en: "I group, speed: «The plane flies at 800 km/h» →" },
          ru: "Самолёт ___ со скоростью 800 км/час.",
          options: ["летит", "летает", "полетит", "летал"],
          answer: "летит",
          explanation: { es: "Velocidad = movimiento unidireccional en progreso → I grupo: «летит» (presente). «летает» sería II grupo (dispersión/habilidad) y no admite «со скоростью».", en: "Speed = unidirectional movement in progress → I group: «летит». «летает» (II group) does not admit «со скоростью»." },
          trap: { es: "Trampa: «со скоростью X» solo es compatible con el I grupo (trayecto único medible).", en: "Trap: «со скоростью X» is only compatible with I group." },
        },
      ],
    },

    // ---- 5.3 II группа (indeterminate): 5 usos (ida-vuelta, repetido, disperso, habilidad, general) ----
    {
      id: "b3l5-ii-group-uses",
      title: {
        es: "II группа (неопределённый): 5 usos — ida-vuelta, repetido, disperso, habilidad, general",
        en: "II group (indeterminate): 5 uses — round-trip, repeated, scattered, ability, general",
      },
      ruleStructured: {
        lead: {
          es: "El verbo II группы (неопределённый, разнонаправленный: ходит, ездит, бегает, летает, плавает) tiene CINCO usos. (1) ОДНОКРАТНОЕ движение «ТУДА И ОБРАТНО» (ida y vuelta, SOLO pasado): «вчера друзья ходили на концерт» (= были на концерте, fueron y volvieron); «летом Олег ездил на море» (= был на море). (2) ПОВТОРЯЮЩЕЕСЯ движение «туда и обратно» (ida-vuelta habitual, presente o pasado): «каждую субботу друзья ездят за город». (3) ДВИЖЕНИЕ В РАЗНЫХ НАПРАВЛЕНИЯХ (dispersión, sin destino único): «дети бегают по парку», «перед дождём птицы летают низко». (4) УМЕНИЕ/СПОСОБНОСТЬ (habilidad, saber hacer el movimiento): «ребёнок уже ходит» (= умеет ходить); «люди ходят, птицы летают, рыбы плавают». (5) ОБЩЕЕ НАЗВАНИЕ движения (nombre genérico de la clase, como actividad): «Антон любит ходить пешком и ездить на машине, но не любит летать на самолёте».",
          en: "The II group verb (indeterminate: ходит, ездит, бегает) has FIVE uses. (1) SINGLE round-trip (PAST only): «вчера ходили на концерт» (= were, went and returned). (2) REPEATED round-trip (habitual): «каждую субботу ездят за город». (3) MULTIDIRECTIONAL movement (scattered, no single destination): «дети бегают по парку». (4) ABILITY (can do the movement): «ребёнок уже ходит» (= can walk). (5) GENERAL name of the movement class: «любит летать на самолёте».",
        },
        points: [
          { tag: { es: "uso 1: ida-vuelta única", en: "use 1: single round-trip" }, text: { es: "SOLO pasado: «вчера ходили на концерт» (= fueron y volvieron = estuvieron en el concierto); «ездил на море» (= fue y volvió = estuvo en el mar). El presente del II grupo NO expresa ida-vuelta única (es uso 2 o 3).", en: "PAST only: «вчера ходили на концерт» (= went and returned = were at the concert). Present of II group does NOT express single round-trip (that is use 2 or 3)." } },
          { tag: { es: "uso 2: ida-vuelta repetida", en: "use 2: repeated round-trip" }, text: { es: "Presente/pasado habitual: «каждую субботу друзья ездят за город», «каждый день я хожу в бассейн». La rutina ida-vuelta es el uso más frecuente del II grupo en presente.", en: "Present/past habitual: «каждую субботу ездят за город», «каждый день хожу в бассейн». Round-trip routine is the most frequent II group use in present." } },
          { tag: { es: "uso 3: disperso", en: "use 3: scattered" }, text: { es: "Movimiento en VARIAS direcciones, sin destino único: «дети бегают по парку» (corren por el parque en todas direcciones), «перед дождём птицы летают низко» (vuelan bajo en varias direcciones), «рыбы плавают в аквариуме».", en: "Movement in VARIOUS directions, no single destination: «дети бегают по парку», «птицы летают низко», «рыбы плавают»." } },
          { tag: { es: "uso 4: habilidad", en: "use 4: ability" }, text: { es: "Saber hacer el movimiento: «ребёнок уже ходит» (= умеет ходить), «он хорошо плавает» (= sabe nadar bien), «я не умею летать» (no sé volar). La habilidad es inherente al sujeto, no un evento concreto.", en: "Ability to do the movement: «ребёнок уже ходит» (= can walk), «он хорошо плавает» (= can swim well). Ability is inherent to the subject, not a concrete event." } },
          { tag: { es: "uso 5: general", en: "use 5: general" }, text: { es: "Nombre genérico de la clase de movimiento, como actividad: «люди ходят, птицы летают, рыбы плавают» (generalización sobre especies); «Антон любит ходить пешком и ездить на машине, но не любит летать на самолёте» (preferencia sobre la clase de movimiento).", en: "Generic name of the movement class, as activity: «люди ходят, птицы летают, рыбы плавают»; «любит ходить пешком, но не любит летать»." } },
        ],
      },
      rule: {
        es: "El verbo II группы (неопределённый, разнонаправленный: ходит, ездит, бегает, летает, плавает, носит, возит, водит) describe un movimiento que NO se limita a una dirección única en progreso, y tiene cinco usos que el hispanohablante debe aprender a reconocer. El PRIMER uso es el ОДНОКРАТНОЕ движение «туда и обратно» (ida y vuelta, una sola vez), y es exclusivo del PASADO. Describe un evento en el que el sujeto fue a un lugar y volvió, de modo que al final está de vuelta en el punto de partida: «вчера друзья ходили на концерт» (ayer los amigos fueron al concierto y volvieron = estuvieron en el concierto); «летом Олег ездил на море» (en verano Oleg fue al mar y volvió = estuvo en el mar); «в прошлом году я летал на конференцию в Берлин» (el año pasado volé a una conferencia en Berlín y volví). La equivalencia clave es: pasado del II grupo + lugar = «fue y volvió» = «estuvo en». El presente del II grupo NO expresa ida-vuelta única, porque en presente no se puede haber vuelto todavía de un viaje que se está haciendo. El SEGUNDO uso es el ПОВТОРЯЮЩЕЕСЯ движение «туда и обратно» (ida-vuelta habitual, repetida), en presente o pasado. Describe una rutina en la que el sujeto hace regularmente el recorrido ida-vuelta: «каждую субботу друзья ездят за город» (cada sábado los amigos hacen el recorrido ida-vuelta fuera de la ciudad); «каждый день я хожу в бассейн» (cada día hago el recorrido ida-vuelta a la piscina); «каждое утро он бегает за газетами в киоск» (cada mañana corre a por el periódico y vuelve). Este es el uso MÁS FRECUENTE del II grupo en presente, y es la respuesta natural a «¿qué haces habitualmente?». El TERCER uso es el ДВИЖЕНИЕ В РАЗНЫХ НАПРАВЛЕНИЯХ (movimiento disperso, en varias direcciones, sin destino único). Describe un movimiento que no va hacia un punto fijo sino que se reparte en varias direcciones: «дети бегают по парку» (los niños corren por el parque en todas direcciones, jugando); «перед дождём птицы летают низко» (antes de la lluvia los pájaros vuelan bajo, en varias direcciones, inquietos); «рыбы плавают в аквариуме» (los peces nadan por el acuario, en varias direcciones); «футболисты бегают по полю» (los futbolistas corren por el campo, en varias direcciones, durante el partido). La marca es «по + lugar en Д.(3)» (por el parque, por el campo) o la ausencia de destino único. El CUARTO uso es el УМЕНИЕ/СПОСОБНОСТЬ (habilidad, saber hacer el movimiento). Describe la capacidad inherente del sujeto de realizar esa clase de movimiento: «ребёнок уже ходит» (el niño ya sabe caminar = ha aprendido a caminar); «ребёнок был маленький и ещё не ходил» (el niño era pequeño y aún no sabía caminar); «он хорошо плавает» (nada bien = sabe nadar bien); «я не умею летать, но люблю летать на самолёте» (no sé volar por mí mismo, pero me gusta volar en avión). La frase programática del libro condensa este uso en una generalización sobre las especies: «люди ходят, птицы летают, рыбы плавают» (las personas caminan, los pájaros vuelan, los peces nadan — cada especie sabe hacer su movimiento). El QUINTO uso es el ОБЩЕЕ НАЗВАНИЕ движения (nombre genérico de la clase de movimiento, como actividad o categoría). Describe el movimiento como una clase general, no como un evento concreto: «Антон любит ходить пешком и ездить на машине, но не любит летать на самолёте» (a Antón le gusta ir a pie y ir en coche, pero no le gusta volar en avión — preferencia sobre las clases de movimiento); «этот транспорт ходит от университета до центра» (este transporte circula desde la universidad hasta el centro — nombre genérico del servicio). Aquí el verbo no describe un viaje concreto sino la CLASE de movimiento como actividad o como función. La trampa del hispanohablante es múltiple. Primera: el español «fue al concierto» no distingue si fue y volvió (ida-vuelta) o si solo fue en una dirección (sin volver). El ruso distingue: «ходил на концерт» (fue y volvió = estuvo) frente a «шёл на концерт» (iba en una dirección, en progreso, sin haber llegado aún). La equivalencia «ходил = estuvo» es la clave del uso 1. Segunda: el presente habitual del II grupo (uso 2) se confunde con el presente habitual del I grupo (uso 2 del subCard anterior). La distinción es el FOCO: si la rutina es unidireccional (cada mañana, en una dirección, hacia un destino), I grupo (едут в университет); si la rutina es ida-vuelta (van y vuelven cada día), II grupo (ездят в университет). En la práctica, el II grupo es la opción por defecto para lo habitual, porque la mayoría de las rutinas son ida-vuelta (vas y vuelves). Tercera: el uso 4 (habilidad) se confunde con el uso 3 (disperso). La distinción es el sujeto y el contexto: si el sujeto es un niño que aprende a caminar, es habilidad (uso 4); si los sujetos son niños que juegan en el parque, es dispersión (uso 3). «ребёнок ходит» (sabe caminar) frente a «дети бегают по парку» (corren jugando). Cuarta: el uso 5 (general) se confunde con el uso 4 (habilidad). La distinción es el nivel de generalización: «люди ходят» (las personas caminan — generalización sobre la especie, uso 5) frente a «он ходит» (él sabe caminar — habilidad del individuo, uso 4).",
        en: "The II group verb (indeterminate: ходит, ездит, бегает) describes movement NOT limited to one direction in progress, with five uses. FIRST: SINGLE round-trip (PAST only) — «вчера ходили на концерт» (= went and returned = were at the concert); «ездил на море» (= was at the sea). Present of II group does NOT express single round-trip. SECOND: REPEATED round-trip (habitual) — «каждую субботу ездят за город», «каждый день хожу в бассейн». Most frequent II group use in present. THIRD: MULTIDIRECTIONAL (scattered) — «дети бегают по парку», «птицы летают низко». Mark: «по + dat.(3)» or no single destination. FOURTH: ABILITY — «ребёнок уже ходит» (= can walk); «он хорошо плавает». «люди ходят, птицы летают, рыбы плавают». FIFTH: GENERAL name — «любит ходить пешком, но не любит летать на самолёте»; «этот транспорт ходит от университета до центра». Trap: Spanish «fue al concierto» does not distinguish round-trip vs one-direction; Russian does — «ходил» (was there) vs «шёл» (was going, not yet arrived). Second: habitual II (use 2) vs habitual I (use 2 of previous subCard) — focus distinction: round-trip routine → II; unidirectional routine → I. Third: ability (use 4) vs scattered (use 3) — subject and context. Fourth: general (use 5) vs ability (use 4) — level of generalization.",
      },
      why: {
        es: "El español cubre los cinco usos del II grupo ruso con verbos y construcciones que no marcan la direccionalidad, y el hispanohablante debe aprender a reconocer cuándo el ruso recurre al II grupo. El PRIMER uso (ida-vuelta única, pasado) corresponde al español «fue y volvió» o simplemente «fue / estuvo». El español dice «ayer fui al concierto» sin especificar si volví o no, pero en la práctica «fui al concierto» implica normalmente que volví (no me quedé a vivir en el concierto). El ruso EXIGE la marca: «ходил на концерт» (fui y volví = estuve en el concierto) frente a «шёл на концерт» (iba hacia el concierto, en una dirección, sin haber llegado o sin haber vuelto). La equivalencia «ходил = estuvo en» es la pista más útil: si el español puede parafrasear con «estuvo en», el ruso usa el II grupo en pasado. Así, «вчера я ходил в магазин» = «ayer fui a la tienda (y volví)» = «ayer estuve en la tienda». El SEGUNDO uso (ida-vuelta habitual) corresponde al español «voy / suelo ir / voy siempre». El español dice «voy a la piscina todos los días» con «voy» (presente simple), sin marcar si es ida-vuelta. El ruso usa el II grupo «хожу» para la rutina ida-vuelta: «каждый день хожу в бассейн». La razón es que la rutina cotidiana es casi siempre ida-vuelta (vas y vuelves), y el II grupo es la opción por defecto para lo habitual. El I grupo (ходил/езжу) en presente habitual se reserva para el caso especial de rutina unidireccional (uso 2 del subCard anterior), que es menos frecuente. El TERCER uso (dispersión) corresponde al español «corre por / vuela por / nada por» con énfasis en el movimiento disperso. El español dice «los niños corren por el parque» con «corren» (presente simple) y el contexto del parque indica dispersión. El ruso marca la dispersión con el II grupo «бегают» + «по + Д.(3)»: «дети бегают по парку». La marca «по + lugar en Д.(3)» (por el parque, por el campo, por la ciudad) es el indicador típico del uso 3, porque «por» implica movimiento disperso, no direccional. El CUARTO uso (habilidad) corresponde al español «sabe caminar / sabe nadar / sabe volar» o al presente simple con sujeto que aprende. El español dice «el niño ya camina» (presente simple) para expresar que ha aprendido a caminar, y el contexto del niño pequeño indica habilidad. El ruso usa el II grupo «ходит» con el mismo sentido: «ребёнок уже ходит» (= умеет ходить). La pista es el sujeto (un niño que aprende, un animal que sabe hacer su movimiento) y la ausencia de destino concreto. La frase «люди ходят, птицы летают, рыбы плавают» es la generalización programática: cada especie sabe hacer su movimiento inherente. El QUINTO uso (nombre genérico) corresponde al español «le gusta ir a pie / le gusta volar / este transporte circula». El español dice «me gusta ir andando» o «me gusta volar en avión» con el infinitivo «ir / volar» como nombre de la actividad. El ruso usa el II grupo como nombre de la clase: «любит ходить пешком», «не любит летать на самолёте». Aquí el verbo no describe un viaje concreto sino la CLASE de movimiento como preferencia o función. La trampa capital es la oposición I/II en pasado. El hispanohablante dice «ayer fui a la universidad» y no sabe si usar «ходил» (fui y volví = estuve) o «шёл» (iba, en una dirección, en progreso). La pregunta clave es: «¿el énfasis es en ESTAR allí (ida-vuelta, ходил) o en el TRAYECTO en una dirección (шёл)?». Si la frase admite «y volví» o «= estuve allí», es II grupo (ходил). Si la frase admite «y por el camino pensaba en X» o «y me encontré a Y», es I grupo (шёл). Así, «вчера я ходил в университет» (fui y volví = estuve en la universidad) frente a «вчера я шёл в университет и встретил друга» (iba a la universidad y me encontré a un amigo — el énfasis es el trayecto).",
        en: "Spanish covers the five II group uses with verbs that do not mark directionality. FIRST (single round-trip, past) = Spanish «fue y volvió» or simply «fue / estuvo». Russian REQUIRES the mark: «ходил на концерт» (went and returned = was at the concert) vs «шёл на концерт» (was going toward the concert, one direction, not yet arrived). Equivalence «ходил = estuvo en» is the most useful clue: if Spanish can paraphrase with «estuvo en», Russian uses II group in past. SECOND (habitual round-trip) = Spanish «voy / suelo ir». Russian uses II group «хожу» for round-trip routine. THIRD (scattered) = Spanish «corre por / vuela por». Mark: «по + dat.(3)» — «дети бегают по парку». FOURTH (ability) = Spanish «sabe caminar / el niño ya camina». «ребёнок уже ходит» (= умеет ходить). «люди ходят, птицы летают, рыбы плавают». FIFTH (general name) = Spanish «le gusta ir a pie / este transporte circula». «любит ходить пешком, но не любит летать». Capital trap: I/II opposition in past. «ayer fui a la universidad» — «ходил» (was there, round-trip) vs «шёл» (was going, one direction, with parallel info). Question: is the emphasis on BEING there (round-trip, ходил) or on the JOURNEY in one direction (шёл)?",
      },
      table: {
        caption: {
          es: "Таблица · II группа: 5 usos (ida-vuelta, repetido, disperso, habilidad, general)",
          en: "Table · II group: 5 uses (round-trip, repeated, scattered, ability, general)",
        },
        headers: [
          { es: "uso", en: "use" },
          { es: "tiempo", en: "tense" },
          { es: "ejemplo", en: "example" },
        ],
        rows: [
          { label: { es: "1. ida-vuelta única", en: "1. single round-trip" }, cells: ["SOLO pasado", "Вчера друзья ходили на концерт (= были)"] },
          { label: { es: "1. ida-vuelta única", en: "1. single round-trip" }, cells: ["SOLO pasado", "Летом Олег ездил на море (= был на море)"] },
          { label: { es: "2. ida-vuelta repetida", en: "2. repeated round-trip" }, cells: ["pres./pas.", "Каждую субботу друзья ездят за город"] },
          { label: { es: "2. ida-vuelta repetida", en: "2. repeated round-trip" }, cells: ["pres./pas.", "Каждый день я хожу в бассейн"] },
          { label: { es: "3. disperso", en: "3. scattered" }, cells: ["pres./pas.", "Дети бегают по парку (по + Д.3)"] },
          { label: { es: "3. disperso", en: "3. scattered" }, cells: ["pres./pas.", "Перед дождём птицы летают низко"] },
          { label: { es: "4. habilidad", en: "4. ability" }, cells: ["pres./pas.", "Ребёнок уже ходит (= умеет ходить)"] },
          { label: { es: "4. habilidad", en: "4. ability" }, cells: ["pres./pas.", "Люди ходят, птицы летают, рыбы плавают"] },
          { label: { es: "5. general", en: "5. general" }, cells: ["pres./pas.", "Антон любит ходить пешком, но не любит летать на самолёте"] },
        ],
      },
      examples: [
        { ru: "Вчера друзья ходили на концерт (= были на концерте). Летом Олег ездил на море (= был на море).", es: "Ayer los amigos fueron (ida-vuelta) al concierto (= estuvieron en el concierto). En verano Oleg fue (ida-vuelta) al mar (= estuvo en el mar).", en: "Yesterday the friends went (round-trip) to the concert (= were at the concert). In summer Oleg went (round-trip) to the sea (= was at the sea)." },
        { ru: "Каждую субботу друзья ездят за город. Каждый день я хожу в бассейн.", es: "Cada sábado los amigos van (ida-vuelta) fuera de la ciudad. Cada día voy (ida-vuelta) a la piscina.", en: "Every Saturday the friends go (round-trip) out of town. Every day I go (round-trip) to the pool." },
        { ru: "Дети бегают по парку. Перед дождём птицы летают низко.", es: "Los niños corren (en varias direcciones) por el parque. Antes de la lluvia los pájaros vuelan bajo.", en: "Children run (in various directions) around the park. Before the rain birds fly low." },
        { ru: "Ребёнок уже ходит (= умеет ходить). Люди ходят, птицы летают, рыбы плавают.", es: "El niño ya camina (= sabe caminar). Las personas caminan, los pájaros vuelan, los peces nadan.", en: "The child already walks (= can walk). People walk, birds fly, fish swim." },
        { ru: "Антон любит ходить пешком и ездить на машине, но не любит летать на самолёте.", es: "A Antón le gusta ir a pie y en coche, pero no le gusta volar en avión.", en: "Anton likes to go on foot and by car, but does not like to fly by plane." },
        { ru: "Каждое утро он бегает за газетами в киоск. Футболисты бегают по полю.", es: "Cada mañana corre (ida-vuelta) a por el periódico al quiosco. Los futbolistas corren (en varias direcciones) por el campo.", en: "Every morning he runs (round-trip) for newspapers to the kiosk. Footballers run (in various directions) around the field." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa: «Ayer Oleg fue al mar (y volvió)».", en: "Complete: 'Yesterday Oleg went to the sea (and came back)'." },
          ru: "Летом Олег ___ на море.",
          options: ["ездил", "ехал", "едет", "поедет"],
          answer: "ездил",
          explanation: { es: "Ida-vuelta única en pasado → II группа: «ездил» (= был на море). «ехал» sería ir en una dirección (sin haber llegado/vuelto).", en: "Single round-trip in past → II group: «ездил» (= was at the sea). «ехал» would be one direction (not arrived/returned)." },
          trap: { es: "Trampa: el español «fue al mar» no marca ida-vuelta; el ruso sí: «ездил» (= estuvo).", en: "Trap: Spanish «went to the sea» does not mark round-trip; Russian does: «ездил» (= was)." },
        },
        {
          prompt: { es: "II grupo, dispersión: «Los niños corren por el parque» →", en: "II group, scattered: «Children run around the park» →" },
          ru: "Дети ___ по парку.",
          options: ["бегают", "бегут", "бежали", "побегут"],
          answer: "бегают",
          explanation: { es: "Movimiento disperso en varias direcciones → II группа: «бегают по парку» (по + Д.3).", en: "Scattered movement in various directions → II group: «бегают по парку»." },
          trap: { es: "Trampa: «бегут» sería I группа (corren en una dirección hacia un destino), no dispersión.", en: "Trap: «бегут» would be I group (running in one direction toward a destination)." },
        },
        {
          prompt: { es: "II grupo, habilidad: «El niño ya sabe caminar» →", en: "II group, ability: «The child can already walk» →" },
          ru: "Ребёнок уже ___ (= умеет ходить).",
          options: ["ходит", "идёт", "пойдёт", "ходил"],
          answer: "ходит",
          explanation: { es: "Habilidad inherente (saber hacer el movimiento) → II группа: «ходит» (= умеет ходить).", en: "Inherent ability → II group: «ходит» (= can walk)." },
          trap: { es: "Trampa: «идёт» sería ir ahora en una dirección, no saber caminar.", en: "Trap: «идёт» would be going now in one direction, not the ability to walk." },
        },
      ],
    },

    // ---- 5.4 Приставки: I группа + приставка = СВ; II группа + приставка = НСВ (Таблица 3) ----
    {
      id: "b3l5-prefix-rule",
      title: {
        es: "Приставки: I группа + приставка = СВ; II группа + приставка = НСВ (Таблица 3)",
        en: "Prefixes: I group + prefix = perfective; II group + prefix = imperfective (Table 3)",
      },
      ruleStructured: {
        lead: {
          es: "Las приставки espaciales se añaden a los глаголы движения para precisar el matiz direccional (llegada, salida, entrada, cruce, etc.). La REGLA capital es doble: (1) приставка + verbo I группы (идти, ехать, бежать, лететь, плыть, нести, везти, вести) = verbo СВ (perfectivo, acción única completada): «прийти» (СВ = haber llegado), «приехать» (СВ = haber llegado en vehículo), «уйти» (СВ = haberse ido); (2) приставка + verbo II группы (ходить, ездить, бегать, летать, плавать, носить, возить, водить) = verbo НСВ (imperfectivo, acción repetida o proceso): «приходить» (НСВ = llegar habitualmente / estar llegando), «приезжать» (НСВ = llegar habitualmente en vehículo), «уходить» (НСВ = irse habitualmente). Así, cada приставка genera una PAREJA aspectual: «прийти (СВ) / приходить (НСВ)», «приехать (СВ) / приезжать (НСВ)», «уйти (СВ) / уходить (НСВ)». La Таблица 3 del libro fija el mecanismo para las 8 parejas básicas.",
          en: "Spatial prefixes are added to motion verbs to specify the directional nuance. The CAPITAL rule is double: (1) prefix + I group verb (идти, ехать...) = perfective СВ (single completed action): «прийти» (have arrived), «приехать», «уйти»; (2) prefix + II group verb (ходить, ездить...) = imperfective НСВ (repeated or process): «приходить» (arrive habitually), «приезжать», «уходить». Each prefix generates an ASPECTUAL PAIR: «прийти (СВ) / приходить (НСВ)», «уйти (СВ) / уходить (НСВ)». Table 3 fixes the mechanism for the 8 basic pairs.",
        },
        points: [
          { tag: { es: "I + pref = СВ", en: "I + pref = perfective" }, text: { es: " приставка + идти/ехать/бежать/лететь/плыть/нести/везти/вести = СВ: прийти, приехать, уйти, уехать, выйти, войти, дойти, доехать, пройти, проехать, обойти, подойти, отойти, перейти, зайти, пойти. Acción ÚNICA completada espacialmente.", en: "prefix + I group verb = perfective СВ: прийти, приехать, уйти, выйти, войти, дойти, пройти, обойти, подойти, отойти, перейти, зайти, пойти. Single completed spatial action." } },
          { tag: { es: "II + pref = НСВ", en: "II + pref = imperfective" }, text: { es: " приставка + ходить/ездить/бегать/летать/плавать/носить/возить/водить = НСВ: приходить, приезжать, уходить, уезжать, выходить, входить, доходить, доезжать, проходить, приезжать, обходить, подходить, отходить, переходить, заходить. Acción REPETIDA o PROCESO espacial.", en: "prefix + II group verb = imperfective НСВ: приходить, приезжать, уходить, выходить, входить, доходить, проходить, обходить, подходить, отходить, переходить, заходить. Repeated or process spatial action." } },
          { tag: { es: "pareja aspectual", en: "aspectual pair" }, text: { es: "Cada приставка genera una pareja СВ/НСВ: прийти/приходить (llegar a pie), приехать/приезжать (llegar en vehículo), уйти/уходить (irse a pie), уехать/уезжать (irse en vehículo), выйти/выходить (salir), войти/входить (entrar), дойти/доходить (alcanzar), пройти/проходить (pasar), обойти/обходить (rodear), подойти/подходить (acercarse), отойти/отходить (apartarse), перейти/переходить (cruzar), зайти/заходить (entrar de paso), пойти/— (empezar a ir, solo СВ).", en: "Each prefix generates a СВ/НСВ pair: прийти/приходить, приехать/приезжать, уйти/уходить, уехать/уезжать, выйти/выходить, войти/входить, дойти/доходить, пройти/проходить, обойти/обходить, подойти/подходить, отойти/отходить, перейти/переходить, зайти/заходить, пойти/—." } },
          { tag: { es: "excepción пойти", en: "exception пойти" }, text: { es: "«пойти» (СВ = empezar a ir) NO tiene pareja НСВ regular: no existe *«походить» en el sentido de «empezar a ir». Para el proceso se usa «идти» (НСВ base): «он пошёл в магазин» (СВ, empezó a ir) / «он шёл в магазин» (НСВ, iba).", en: "«пойти» (perfective = start going) has NO regular НСВ pair: no *«походить» in the sense of «start going». The process uses «идти» (base НСВ): «пошёл» (started) / «шёл» (was going)." } },
          { tag: { es: "supletismo irregulares", en: "suppletive irregulars" }, text: { es: "Conjugación de los prefijados: прийти — я приду, ты придёшь, они придут; пришёл/пришла/пришло/пришли (supletismo ш- como en шёл). приехать — я приеду, ты приедешь, они приедут; приехал (regular -л-). Imperativo: приди!/приезжай!.", en: "Conjugation: прийти — я приду, ты придёшь, они придут; пришёл/пришла (suppletive ш-). приехать — я приеду (regular). Imperative: приди!/приезжай!." } },
        ],
      },
      rule: {
        es: "Las приставки espaciales son el segundo gran mecanismo del sistema de los глаголы движения rusos. Mientras las parejas I/II (subCards 5.1-5.3) oponen dos matices de DIRECCIONALIDAD en verbos imperfectivos (НСВ), las приставки añaden un matiz DIRECCIONAL CONCRETO (llegada, salida, entrada, cruce, etc.) y, al mismo tiempo, determinan el ASPECTO. La REGLA capital es doble y mecánica: PRIMERA, приставка + verbo I группы (el determinado, однонаправленный: идти, ехать, бежать, лететь, плыть, нести, везти, вести) genera un verbo СВ (perfectivo, acción única completada). Así, «при- + идти = прийти» (СВ = haber llegado a pie), «при- + ехать = приехать» (СВ = haber llegado en vehículo), «у- + идти = уйти» (СВ = haberse ido a pie), «вы- + идти = выйти» (СВ = haber salido), «в- + идти = войти» (СВ = haber entrado), «до- + идти = дойти» (СВ = haber llegado al destino), «про- + идти = пройти» (СВ = haber pasado), «об- + идти = обойти» (СВ = haber rodeado), «под- + идти = подойти» (СВ = haberse acercado), «от- + идти = отойти» (СВ = haberse apartado), «пере- + идти = перейти» (СВ = haber cruzado), «за- + идти = зайти» (СВ = haber entrado de paso), «по- + идти = пойти» (СВ = haber empezado a ir). SEGUNDA, приставка + verbo II группы (el indeterminado, разнонаправленный: ходить, ездить, бегать, летать, плавать, носить, возить, водить) genera un verbo НСВ (imperfectivo, acción repetida o proceso). Así, «при- + ходить = приходить» (НСВ = llegar habitualmente a pie / estar llegando), «при- + ездить = приезжать» (НСВ = llegar habitualmente en vehículo), «у- + ходить = уходить» (НСВ = irse habitualmente), «вы- + ходить = выходить» (НСВ = salir habitualmente), «в- + ходить = входить» (НСВ = entrar habitualmente), «до- + ходить = доходить» (НСВ = llegar al destino habitualmente), «про- + ходить = проходить» (НСВ = pasar habitualmente), «об- + ходить = обходить» (НСВ = rodear habitualmente), «под- + ходить = подходить» (НСВ = acercarse habitualmente), «от- + ходить = отходить» (НСВ = apartarse habitualmente), «пере- + ходить = переходить» (НСВ = cruzar habitualmente), «за- + ходить = заходить» (НСВ = entrar de paso habitualmente). El resultado es que cada приставка genera una PAREJA aspectual completa: «прийти (СВ) / приходить (НСВ)», «приехать (СВ) / приезжать (НСВ)», «уйти (СВ) / уходить (НСВ)», «выйти (СВ) / выходить (НСВ)», «войти (СВ) / входить (НСВ)», «дойти (СВ) / доходить (НСВ)», «пройти (СВ) / проходить (НСВ)», «обойти (СВ) / обходить (НСВ)», «подойти (СВ) / подходить (НСВ)», «отойти (СВ) / отходить (НСВ)», «перейти (СВ) / переходить (НСВ)», «зайти (СВ) / заходить (НСВ)», «пойти (СВ) / —». La Таблица 3 del libro (pág 139) fija este mecanismo para las 8 parejas básicas: «идти → прийти, уйти, дойти... (СВ)» frente a «ходить → приходить, уходить, доходить... (НСВ)»; «ехать → приехать, уехать, доехать... (СВ)» frente a «ездить → приезжать, уезжать, доезжать... (НСВ)»; y así para бежать/бегать, лететь/летать, плыть/плавать, нести/носить, везти/возить, вести/водить. La LÓGICA del mecanismo es la siguiente: el verbo I группы (определённый) describe un movimiento único en una dirección en progreso; al añadirle una приставка, ese movimiento único se COMPLETA espacialmente (llega a su destino, sale, entra, cruza) y se convierte en СВ. El verbo II группы (неопределённый) describe un movimiento repetido o disperso; al añadirle la MISMA приставка, el matiz direccional se aplica a cada repetición o al proceso, y el resultado sigue siendo НСВ (acción repetida o proceso). Así, «прийти» (СВ) = un único evento de llegada completado; «приходить» (НСВ) = llegar repetidamente o el proceso de llegar. La EXCEPCIÓN notable es «пойти» (по- + идти = СВ = empezar a ir), que NO tiene pareja НСВ regular: no existe *«походить» en el sentido de «empezar a ir». Para el proceso de «ir» se usa el verbo base «идти» (НСВ): «он пошёл в магазин» (СВ, empezó a ir) / «он шёл в магазин» (НСВ, iba). Esto se debe a que «по-» marca el INICIO del movimiento, un evento puntual que no tiene proceso. La CONJUGACIÓN de los prefijados tiene dos rasgos: «прийти» (y todos los prefijados de «идти»: войти, выйти, дойти, обойти, подойти, отойти, перейти, зайти, уйти, пойти) conserva el supletismo del pasado de «идти»: presente «приду/придёшь/придут» (raíz -д-), pero pasado «пришёл/пришла/пришло/пришли» (raíz supletiva ш-). Los prefijados de «ехать» (приехать, уехать, доехать, выехать, въехать, подъехать, отъехать, переехать, заехать, поехать) son regulares: «приеду/приедешь/приедут», pasado «приехал/приехала/приехали». Los prefijados de «нести» (принести, унести, донести) conservan el supletismo: «принесу/принесёшь», pasado «принёс/принесла/принесли». Los de «вести» (привести, увести): «приведу/приведёшь», pasado «привёл/привела/привели». Los de «везти» (привезти, увезти): «привезу/привезёшь», pasado «привёз/привезла/привезли». La trampa del hispanohablante es triple. Primera: el español no tiene un mecanismo equivalente. El español usa verbos distintos para cada matiz direccional («llegar», «salir», «entrar», «cruzar», «acercarse», «apartarse», «rodear», «pasar»), mientras el ruso los genera TODOS con приставки sobre la MISMA raíz de movimiento. El hispanohablante debe aprender a DESCOMPONER: «прийти» = «при-» (llegada) + «йти» (ir a pie) = llegar a pie; «приехать» = «при-» (llegada) + «ехать» (ir en vehículo) = llegar en vehículo. La distinción «прийти a pie» / «приехать en vehículo» es la más útil: el español «llegó» no especifica el medio, el ruso sí. Segunda: la oposición СВ/НСВ en los prefijados es la oposición «acción única completada (СВ, base I) / acción repetida o proceso (НСВ, base II)». El hispanohablante debe elegir según el contexto: «он пришёл» (СВ, una vez, ya está aquí) / «он всегда приходил вовремя» (НСВ, solía llegar puntual). Tercera: la excepción «пойти» (sin pareja НСВ) desconcierta. La norma es: para el INICIO del movimiento, «пойти» (СВ); para el proceso posterior, «идти» (НСВ base): «он пошёл в магазин и шёл туда 20 минут» (empezó a ir al almacén y fue durante 20 minutos).",
        en: "Spatial prefixes are the second great mechanism of the Russian motion verb system. While the I/II pairs (subCards 5.1-5.3) oppose two DIRECTIONALITY nuances in imperfective verbs, prefixes add a CONCRETE directional nuance (arrival, departure, entry, crossing) AND determine the ASPECT. The CAPITAL rule is double: FIRST, prefix + I group verb (determinate) = perfective СВ: «прийти» (have arrived on foot), «приехать» (have arrived by vehicle), «уйти» (have left), «выйти» (have exited), «войти» (have entered), «дойти» (have reached), «пройти» (have passed), «обойти» (have gone around), «подойти» (have approached), «отойти» (have moved away), «перейти» (have crossed), «зайти» (have dropped in), «пойти» (have started going). SECOND, prefix + II group verb (indeterminate) = imperfective НСВ: «приходить» (arrive habitually), «приезжать», «уходить», «выходить», «входить», «доходить», «проходить», «обходить», «подходить», «отходить», «переходить», «заходить». Each prefix generates an ASPECTUAL PAIR: «прийти/приходить», «приехать/приезжать», «уйти/уходить», etc. EXCEPTION: «пойти» (start going) has no НСВ pair; the process uses base «идти»: «пошёл» (started) / «шёл» (was going). CONJUGATION: prefixed «идти» keeps suppletive past «пришёл/пришла»; prefixed «ехать» is regular «приехал». Trap: Spanish uses distinct verbs («llegar», «salir», «entrar», «cruzar») while Russian generates all with prefixes on the SAME root. «прийти» (arrive on foot) vs «приехать» (arrive by vehicle) — Spanish «llegó» does not specify the means, Russian does.",
      },
      why: {
        es: "El español genera los matices direccionales del movimiento con verbos LÉXICAMENTE distintos: «llegar» (arrive), «salir» (leave), «entrar» (enter), «salir de» (exit), «cruzar» (cross), «acercarse» (approach), «apartarse» (move away), «rodear» (go around), «pasar» (pass by), «alcanzar» (reach), «entrar de paso / visitar» (drop in). Cada matiz es un verbo nuevo, sin relación formal entre ellos. El ruso, en cambio, genera TODOS estos matices con ПРИСТАВКИ sobre la MISMA raíz de movimiento. La raíz «ид-» (ir a pie) produce, con distintas приставки: «прийти» (llegar), «уйти» (irse), «выйти» (salir), «войти» (entrar), «дойти» (alcanzar), «пройти» (pasar), «обойти» (rodear), «подойти» (acercarse), «отойти» (apartarse), «перейти» (cruzar), «зайти» (entrar de paso), «пойти» (empezar a ir). La raíz «ех-» (ir en vehículo) produce los mismos matices con los mismos prefijos: «приехать» (llegar en vehículo), «уехать» (irse en vehículo), «выехать» (salir en vehículo), «въехать» (entrar en vehículo), «доехать» (alcanzar en vehículo), «проехать» (pasar en vehículo), «объехать» (rodear en vehículo), «подъехать» (acercarse en vehículo), «отъехать» (apartarse en vehículo), «переехать» (cruzar en vehículo), «заехать» (entrar de paso en vehículo), «поехать» (empezar a ir en vehículo). La razón estructural es que el ruso trata el movimiento como un campo semántico UNIFICADO: la raíz expresa el MEDIO (a pie / en vehículo / volando / nadando / llevando) y la приставка expresa la DIRECCIÓN/FASE del movimiento. La combinación raíz + приставка genera el verbo concreto. Para el hispanohablante, esto es como un mecanismo de composición: aprender las 8 raíces (идти, ехать, бежать, лететь, плыть, нести, везти, вести) y las 12 приставок (по-, при-, у-, вы-, в-/во-, до-, про-, об-, под-, от-, пере-, за-) permite generar 8 × 12 = 96 verbos sin memorizarlos uno a uno. La segunda ventaja es la precisión del medio: el español «llegó» no especifica si llegó a pie o en vehículo, pero el ruso sí: «пришёл» (a pie) / «приехал» (en vehículo) / «прилетел» (en avión) / «приплыл» (en barco/nadando). La pista más útil para el hispanohablante: cuando el español usa un verbo direccional («llegar», «salir», «entrar», «cruzar», «acercarse», «apartarse», «rodear», «pasar», «alcanzar», «entrar de paso», «empezar a ir»), el ruso lo descompone en приставка + raíz de movimiento, y la raíz se elige por el MEDIO. La oposición aspectual СВ/НСВ en los prefijados es la otra frontera. El hispanohablante debe elegir la pareja según el contexto: si el evento es único y completado (СВ), se usa la base I группа (пришёл, приехал, ушёл); si el evento es repetido o en proceso (НСВ), se usa la base II группа (приходил, приезжал, уходил). Así, «он пришёл» (СВ, una vez, ya está aquí) / «он всегда приходил вовремя» (НСВ, solía llegar puntual); «вчера я приехал в Москву» (СВ, una vez) / «каждый год я приезжал в Москву» (НСВ, repetido). La EXCEPCIÓN «пойти» (sin pareja НСВ) se debe a que «по-» marca el INICIO puntual del movimiento, que no tiene proceso. Para el proceso posterior al inicio, se vuelve al verbo base «идти» (НСВ): «он пошёл в магазин и шёл туда 20 минут» (empezó a ir al almacén y fue durante 20 minutos — СВ para el inicio, НСВ base para el proceso). La CONJUGACIÓN irregular de los prefijados de «идти» (пришёл, вошёл, вышел, дошёл, etc. con raíz supletiva ш-) y de «нести» (принёс) y «вести» (привёл) y «везти» (привёз) requiere memorización, porque el supletismo del pasado de «идти» (шёл/шла) se conserva en todos sus derivados prefijados. La historia de Игорь del libro (pág 137) es la consolidación narrativa: «вышел из дома» (выйти СВ), «пошёл на остановку» (пойти СВ), «подошёл к остановке» (подойти СВ), «подъехал автобус» (подъехать СВ), «вошёл в автобус» (войти СВ), «проехал три остановки» (проехать СВ), «вышел из автобуса» (выйти СВ), «дошёл до магазина» (дойти СВ), «вошёл в магазин» (войти СВ), «прошёл один зал» (пройти СВ), «обошёл весь зал» (обойти СВ), «подошёл к продавцу» (подойти СВ), «отошёл от продавца» (отойти СВ), «ушёл из магазина» (уйти СВ), «зашёл в кафе» (зайти СВ), «вышел из кафе» (выйти СВ), «перешёл улицу» (перейти СВ), «поехал домой» (поехать СВ), «приехал домой» (приехать СВ), «привезли компьютер» (привезти СВ), «внесли компьютер» (внести СВ) — 22 verbos prefijados СВ en un solo relato.",
        en: "Spanish generates movement directional nuances with LEXICALLY distinct verbs: «llegar», «salir», «entrar», «cruzar», «acercarse», «apartarse», «rodear», «pasar», «alcanzar», «visitar». Each nuance is a new verb. Russian generates ALL these with PREFIXES on the SAME root. Root «ид-» (on foot) produces: «прийти» (arrive), «уйти» (leave), «выйти» (exit), «войти» (enter), «дойти» (reach), «пройти» (pass), «обойти» (go around), «подойти» (approach), «отойти» (move away), «перейти» (cross), «зайти» (drop in), «пойти» (start). Root «ех-» (by vehicle) produces the same with the same prefixes: «приехать», «уехать», «выехать», «въехать», «доехать», «проехать», «объехать», «подъехать», «отъехать», «переехать», «заехать», «поехать». Structural reason: Russian treats movement as a UNIFIED semantic field — the root expresses the MEANS (foot/vehicle/fly/swim/carry) and the prefix expresses the DIRECTION/PHASE. For the learner: learn 8 roots + 12 prefixes = generate 96 verbs. Second advantage: precision of means — Spanish «llegó» does not specify foot/vehicle, Russian does: «пришёл» / «приехал» / «прилетел». Aspectual opposition: «пришёл» (СВ, once) / «приходил» (НСВ, habitually). EXCEPTION «пойти» has no НСВ pair (start is punctual); process uses base «идти». The Игорь story (pág 137) consolidates: 22 prefixed СВ verbs in one narrative.",
      },
      table: {
        caption: {
          es: "Таблица 3 · Приставки: I группа → СВ; II группа → НСВ (8 parejas básicas)",
          en: "Table 3 · Prefixes: I group → perfective; II group → imperfective (8 basic pairs)",
        },
        headers: [
          { es: "pareja base", en: "base pair" },
          { es: "I группа + pref = СВ", en: "I group + pref = perfective" },
          { es: "II группа + pref = НСВ", en: "II group + pref = imperfective" },
          { es: "matiz (ej. при-)", en: "nuance (e.g. при-)" },
        ],
        rows: [
          { label: { es: "a pie", en: "on foot" }, cells: ["прийти, уйти, выйти, войти, дойти, пройти, обойти, подойти, отойти, перейти, зайти, пойти", "приходить, уходить, выходить, входить, доходить, проходить, обходить, подходить, отходить, переходить, заходить", "при-=llegada (пришёл/приходил)"] },
          { label: { es: "en vehículo", en: "by vehicle" }, cells: ["приехать, уехать, выехать, въехать, доехать, проехать, объехать, подъехать, отъехать, переехать, заехать, поехать", "приезжать, уезжать, выезжать, въезжать, доезжать, проезжать, объезжать, подъезжать, отъезжать, переезжать, заезжать", "при-=llegada en vehículo (приехал/приезжал)"] },
          { label: { es: "correr", en: "run" }, cells: ["прибежать, убежать, добежать, выбежать, вбежать", "прибегать, убегать, добегать, выбегать, вбегать", "у-=salida corriendo (убежал/убегал)"] },
          { label: { es: "volar", en: "fly" }, cells: ["прилететь, улететь, долететь, вылететь, влететь", "прилетать, улетать, долетать, вылетать, влетать", "при-=llegada en avión (прилетел/прилетал)"] },
          { label: { es: "nadar/navegar", en: "swim/sail" }, cells: ["приплыть, уплыть, доплыть, выплыть, вплыть", "приплывать, уплывать, доплывать, выплывать, вплывать", "до-=alcanzar nadando (доплыл/доплывал)"] },
          { label: { es: "llevar en mano", en: "carry by hand" }, cells: ["принести, унести, донести, вынести, внести", "приносить, уносить, доносить, выносить, вносить", "при-=traer (принёс/приносил)"] },
          { label: { es: "transportar", en: "transport" }, cells: ["привезти, увезти, довезти, вывезти, ввезти", "привозить, увозить, довозить, вывозить, ввозить", "при-=entregar (привёз/привозил)"] },
          { label: { es: "conducir/llevar", en: "lead" }, cells: ["привести, увести, довести, вывести, ввести", "приводить, уводить, доводить, выводить, вводить", "при-=traer a una persona (привёл/приводил)"] },
        ],
      },
      examples: [
        { ru: "Игорь вышел из дома и пошёл на остановку автобуса. (выйти СВ + пойти СВ)", es: "Igor salió de casa y se fue (a pie) a la parada del autobús.", en: "Igor left home and went (on foot) to the bus stop." },
        { ru: "Автобус подъехал к остановке. Игорь вошёл в автобус. (подъехать СВ + войти СВ)", es: "El autobús se acercó a la parada. Igor entró en el autobús.", en: "The bus approached the stop. Igor entered the bus." },
        { ru: "Он проехал три остановки и вышел из автобуса. (проехать СВ + выйти СВ)", es: "Pasó tres paradas y salió del autobús.", en: "He passed three stops and got off the bus." },
        { ru: "Игорь дошёл до торгового центра и вошёл в магазин. (дойти СВ + войти СВ)", es: "Igor llegó al centro comercial y entró en la tienda.", en: "Igor reached the shopping center and entered the store." },
        { ru: "Он обошёл весь зал, подошёл к продавцу, потом отошёл и подошёл к кассе. (обойти + подойти + отойти + подойти, todos СВ)", es: "Rodeó toda la sala, se acercó al dependiente, luego se apartó y se acercó a la caja.", en: "He went around the whole hall, approached the salesperson, then moved away and approached the checkout." },
        { ru: "Игорь ушёл из магазина, зашёл в кафе, вышел, перешёл улицу и поехал домой. (уйти + зайти + выйти + перейти + поехать, todos СВ)", es: "Igor se fue de la tienda, entró en un café, salió, cruzó la calle y se fue (en vehículo) a casa.", en: "Igor left the store, dropped into a café, came out, crossed the street and went (by vehicle) home." },
      ],
      microCheck: [
        {
          prompt: { es: "Aspecto de «приехать»: ¿СВ o НСВ?", en: "Aspect of «приехать»: perfective or imperfective?" },
          ru: "приехать — это ___",
          options: ["СВ (base I группа ехать)", "НСВ (base II группа ездить)", "ambos", "ninguno"],
          answer: "СВ (base I группа ехать)",
          explanation: { es: "приставка + I группа (ехать) = СВ: «приехать» = haber llegado en vehículo. La pareja НСВ es «приезжать» (base ездить).", en: "prefix + I group (ехать) = perfective: «приехать» = have arrived. The imperfective pair is «приезжать»." },
          trap: { es: "Trampa: «приезжать» (НСВ) se forma sobre ездить (II), no sobre ехать (I).", en: "Trap: «приезжать» (imperfective) is formed on ездить (II), not ехать (I)." },
        },
        {
          prompt: { es: "Completa con la pareja aspectual.", en: "Complete with the aspectual partner." },
          ru: "выйти (СВ) / ___ (НСВ)",
          options: ["выходить", "выезжать", "заходить", "выйдить"],
          answer: "выходить",
          explanation: { es: "выйти (СВ, base идти I) / выходить (НСВ, base ходить II). La приставка «вы-» se conserva; cambia la raíz I→II.", en: "выйти (perfective, base идти) / выходить (imperfective, base ходить). The prefix «вы-» is kept; the root changes I→II." },
          trap: { es: "Trampa: no es *«выйдить» (no existe); la НСВ se forma sobre ходить.", en: "Trap: not *«выйдить»; the imperfective is formed on ходить." },
        },
        {
          prompt: { es: "¿Tiene pareja НСВ?", en: "Does it have an imperfective partner?" },
          ru: "пойти (СВ) / ___ (НСВ)",
          options: ["—", "походить", "поезжать", "поехать"],
          answer: "—",
          explanation: { es: "EXCEPCIÓN: «пойти» (по- + идти = inicio) NO tiene НСВ regular. El proceso se expresa con «идти» (base): «пошёл в магазин и шёл 20 минут».", en: "EXCEPTION: «пойти» (start) has NO regular imperfective. The process uses «идти»: «пошёл и шёл 20 минут»." },
          trap: { es: "Trampa: «походить» existe pero significa «pasear un poco», no «empezar a ir».", en: "Trap: «походить» exists but means «stroll a bit», not «start going»." },
        },
      ],
    },

    // ---- 5.5 Las 12 приставок espaciales: significados fijos (historia de Игорь) ----
    {
      id: "b3l5-prefix-meanings",
      title: {
        es: "Las 12 приставок espaciales: significados fijos (по-/при-/у-/вы-/в-/до-/про-/об-/под-/от-/пере-/за-)",
        en: "The 12 spatial prefixes: fixed meanings (по-/при-/у-/вы-/в-/до-/про-/об-/под-/от-/пере-/за-)",
      },
      ruleStructured: {
        lead: {
          es: "Cada una de las 12 приставок espaciales del ruso aporta un matiz direccional FIJO al verbo de movimiento. La historia de Игорь (pág 137 del libro) las condensa en un solo relato: «вышел из дома» (выйти: salir de dentro a fuera), «пошёл на остановку» (пойти: empezar a ir), «подошёл к остановке» (подойти: acercarse a), «подъехал автобус» (подъехать: acercarse en vehículo), «вошёл в автобус» (войти: entrar de fuera a dentro), «проехал три остановки» (проехать: pasar/travesar), «вышел из автобуса» (выйти: salir), «дошёл до магазина» (дойти: alcanzar el destino), «вошёл в магазин» (войти: entrar), «прошёл один зал» (пройти: atravesar), «обошёл весь зал» (обойти: rodear), «подошёл к продавцу» (подойти: acercarse), «отошёл от продавца» (отойти: apartarse de), «ушёл из магазина» (уйти: irse, partir), «зашёл в кафе» (зайти: entrar de paso), «вышел из кафе» (выйти: salir), «перешёл улицу» (перейти: cruzar al otro lado), «поехал домой» (поехать: empezar a ir en vehículo), «приехал домой» (приехать: llegar en vehículo), «привезли компьютер» (привезти: traer en vehículo), «внесли компьютер» (внести: llevar dentro).",
          en: "Each of the 12 Russian spatial prefixes adds a FIXED directional nuance. The Игорь story (pág 137) condenses them: «вышел» (exit), «пошёл» (start), «подошёл» (approach), «подъехал» (approach by vehicle), «вошёл» (enter), «проехал» (pass), «дошёл» (reach), «прошёл» (pass through), «обошёл» (go around), «отошёл» (move away), «ушёл» (leave), «зашёл» (drop in), «перешёл» (cross), «поехал» (start by vehicle), «приехал» (arrive by vehicle), «привезли» (bring by vehicle), «внесли» (bring in).",
        },
        points: [
          { tag: { es: "по- = inicio", en: "по- = start" }, text: { es: "Empieza el movimiento (SOLO СВ, sin pareja НСВ): пойти (empezar a ir a pie), поехать (empezar a ir en vehículo), полететь, побежать. «Игорь пошёл на остановку» (empezó a ir).", en: "Start of movement (ONLY perfective, no imperfective pair): пойти, поехать, полететь. «Игорь пошёл на остановку»." } },
          { tag: { es: "при- = llegada", en: "при- = arrival" }, text: { es: "Llegar al destino: прийти (llegar a pie), приехать (llegar en vehículo), прилететь (llegar volando), принести (traer en mano), привезти (traer en vehículo). «приехал домой» (llegó a casa).", en: "Arrival at destination: прийти, приехать, прилететь, принести, привезти. «приехал домой»." } },
          { tag: { es: "у- = salida/partida", en: "у- = departure" }, text: { es: "Partir, irse del punto de origen: уйти (irse a pie), уехать (irse en vehículo), улететь, унести (llevarse en mano), увезти (llevarse en vehículo). «ушёл из магазина» (se fue de la tienda).", en: "Leave the origin point: уйти, уехать, улететь, унести, увезти. «ушёл из магазина»." } },
          { tag: { es: "вы- = salir fuera", en: "вы- = exit" }, text: { es: "Salir de DENTRO hacia FUERA: выйти (salir a pie), выехать (salir en vehículo), вынести (sacar en mano), вывезти (sacar en vehículo). «вышел из дома / из автобуса» (salió de casa / del autobús).", en: "Exit from INSIDE to OUTSIDE: выйти, выехать, вынести, вывезти. «вышел из дома»." } },
          { tag: { es: "в-/во- = entrar", en: "в-/во- = enter" }, text: { es: "Entrar de FUERA hacia DENTRO: войти (entrar a pie), въехать (entrar en vehículo), внести (llevar dentro), ввести (introducir a una persona). «вошёл в автобус / в магазин» (entró en el autobús / en la tienda).", en: "Enter from OUTSIDE to INSIDE: войти, въехать, внести, ввести. «вошёл в автобус»." } },
          { tag: { es: "до- = alcanzar", en: "до- = reach" }, text: { es: "Alcanzar el destino (llegar hasta): дойти (llegar a pie hasta), доехать (llegar en vehículo hasta), долететь, доплыть, донести, довезти. «дошёл до торгового центра» (llegó hasta el centro comercial).", en: "Reach the destination: дойти, доехать, долететь, доплыть, донести, довезти. «дошёл до магазина»." } },
          { tag: { es: "про- = pasar", en: "про- = pass" }, text: { es: "Pasar por, atravesar, recorrer: пройти (pasar a pie, atravesar), проехать (pasar en vehículo, recorrer), пролететь. «проехал три остановки» (pasó tres paradas), «прошёл один зал» (atravesó una sala).", en: "Pass by, pass through, traverse: пройти, проехать, пролететь. «проехал три остановки»." } },
          { tag: { es: "об- = rodear", en: "об- = go around" }, text: { es: "Rodear, dar la vuelta a: обойти (rodear a pie), объехать (rodear en vehículo), облететь. «обошёл весь зал» (rodeó toda la sala).", en: "Go around: обойти, объехать, облететь. «обошёл весь зал»." } },
          { tag: { es: "под- = acercarse", en: "под- = approach" }, text: { es: "Acercarse a un punto/persona: подойти (acercarse a pie), подъехать (acercarse en vehículo), подплыть. «подошёл к остановке / к продавцу / к кассе» (se acercó a la parada / al dependiente / a la caja).", en: "Approach a point/person: подойти, подъехать, подплыть. «подошёл к остановке»." } },
          { tag: { es: "от- = apartarse", en: "от- = move away" }, text: { es: "Apartarse, alejarse de un punto/persona: отойти (apartarse a pie), отъехать (apartarse en vehículo), отбежать, отплыть. «отошёл от продавца» (se apartó del dependiente).", en: "Move away from a point/person: отойти, отъехать, отбежать, отплыть. «отошёл от продавца»." } },
          { tag: { es: "пере- = cruzar", en: "пере- = cross" }, text: { es: "Cruzar al otro lado, atravesar de un lado a otro: перейти (cruzar a pie, una calle/un río), переехать (cruzar en vehículo, una calle/un puente), перелететь, переплыть. «перешёл улицу» (cruzó la calle).", en: "Cross to the other side: перейти, переехать, перелететь, переплыть. «перешёл улицу»." } },
          { tag: { es: "за- = entrar de paso", en: "за- = drop in" }, text: { es: "Entrar de paso, visitar brevemente (haciendo una escala en el trayecto): зайти (pasar por, entrar a pie de camino), заехать (pasar en vehículo de camino), залететь. «зашёл в кафе» (entró en un café de paso).", en: "Drop in, visit briefly (a stop along the route): зайти, заехать, залететь. «зашёл в кафе»." } },
        ],
      },
      rule: {
        es: "Las 12 приставок espaciales del ruso (по-, при-, у-, вы-, в-/во-, до-, про-, об-, под-, от-, пере-, за-) son el inventario direccional más rico de los глаголы движения. Cada приставка aporta un matiz FIJO que se aplica a las 8 raíces de movimiento (идти/ходить, ехать/ездить, бежать/бегать, лететь/летать, плыть/плавать, нести/носить, везти/возить, вести/водить), generando 12 × 8 = 96 verbos direccionales. La historia de Игорь (pág 137) los condensa en un relato espacial lineal que el libro usa como texto-modelo. El MECANISMO es siempre el mismo: la приставка marca la FASE o el MATIZ direccional del movimiento, y la raíz marca el MEDIO. Las 12 приставок se agrupan en familias semánticas. La PRIMERA familia es la de las FASES del movimiento: «по-» marca el INICIO (пойти = empezar a ir, поехать = empezar a ir en vehículo) y es la única приставка que genera SOLO СВ sin pareja НСВ regular (porque el inicio es puntual). La SEGUNDA familia es la de los EXTREMOS del trayecto: «при-» marca la LLEGADA al destino (прийти = llegar a pie, приехать = llegar en vehículo, принести = traer en mano, привезти = traer en vehículo, прилететь = llegar volando); «у-» marca la PARTIDA del origen (уйти = irse a pie, уехать = irse en vehículo, унести = llevarse en mano, увезти = llevarse en vehículo); «до-» marca el ALCANCE del destino intermedio o final (дойти = llegar hasta a pie, доехать = llegar hasta en vehículo, донести = llevar hasta en mano, довезти = transportar hasta en vehículo). La TERCERA familia es la de las TRANSICIONES de contorno: «вы-» marca la SALIDA de DENTRO hacia FUERA (выйти = salir a pie, выехать = salir en vehículo, вынести = sacar en mano, вывезти = sacar en vehículo — siempre con «из + Р.(2)» del contenedor: «вышел из дома, из автобуса, из магазина, из кафе»); «в-/во-» marca la ENTRADA de FUERA hacia DENTRO (войти = entrar a pie, въехать = entrar en vehículo, внести = llevar dentro, ввести = introducir a una persona — siempre con «в + В.(4)» del contenedor: «вошёл в автобус, в магазин, в кафе»). La pareja вы-/в- es la OPOSICIÓN fundamental dentro/fuera. La CUARTA familia es la del RECORRIDO: «про-» marca el PASO por o el tránsito a través de (пройти = pasar a pie, atravesar; проехать = pasar en vehículo, recorrer — «проехал три остановки» = pasó tres paradas, «прошёл один зал» = atravesó una sala); «об-» marca el RODEO (обойти = rodear a pie, объехать = rodear en vehículo — «обошёл весь зал» = rodeó toda la sala, dio la vuelta a la sala). La QUINTA familia es la del DESPLAZAMIENTO RELATIVO a un punto: «под-» marca la APROXIMACIÓN a un punto o persona (подойти = acercarse a pie, подъехать = acercarse en vehículo, подплыть = acercarse nadando — siempre con «к + Д.(3)» del punto: «подошёл к остановке, к продавцу, к кассе»); «от-» marca el APARTAMIENTO de un punto o persona (отойти = apartarse a pie, отъехать = apartarse en vehículo, отбежать = apartarse corriendo — siempre con «от + Р.(2)» del punto: «отошёл от продавца»). La pareja под-/от- es la OPOSICIÓN acercarse/apartarse. La SEXTA familia es la del CRUCE: «пере-» marca el paso al OTRO LADO de un obstáculo lineal (перейти = cruzar a pie una calle/un río, переехать = cruzar en vehículo una calle/un puente, перелететь = cruzar volando — «перешёл улицу» = cruzó la calle). La SÉPTIMA familia es la de la ESCALA: «за-» marca la ENTRADA DE PASO, la visita breve en un trayecto (зайти = pasar por, entrar a pie de camino; заехать = pasar en vehículo de camino; залететь = hacer escala volando — «зашёл в café» = entró en un café de paso, haciendo una escala en su trayecto). La trampa del hispanohablante es la traducción one-to-one. El español usa verbos distintos para cada matiz («salir», «llegar», «entrar», «cruzar», «acercarse», «apartarse», «rodear», «pasar», «alcanzar», «irse», «empezar a ir», «pasar por»), y el hispanohablante tiende a memorizar cada verbo ruso como una unidad separada. El MÉTODO productivo es descomponer: приставка + raíz = matiz + medio. Así, «пришёл» = при- (llegada) + шёл (a pie) = llegó a pie; «приехал» = при- (llegada) + ехал (en vehículo) = llegó en vehículo; «подошёл» = под- (acercarse) + шёл (a pie) = se acercó a pie; «подъехал» = под- (acercarse) + ехал (en vehículo) = se acercó en vehículo. Las oposiciones más útiles son las parejas: при-/у- (llegar/partir), вы-/в- (salir/entrar), под-/от- (acercarse/apartarse), про-/об- (pasar/rodear). Y la oposición del medio: ir a pie (йти/ходить) vs ir en vehículo (ехать/ездить) se conserva en TODOS los prefijados: «пришёл» (a pie) vs «приехал» (en vehículo), «ушёл» (a pie) vs «уехал» (en vehículo), «вышел» (a pie) vs «выехал» (en vehículo), «вошёл» (a pie) vs «въехал» (en vehículo), «подошёл» (a pie) vs «подъехал» (en vehículo), «перешёл» (a pie) vs «переехал» (en vehículo). La oposición a pie/en vehículo es la más productiva del sistema y la que más le cuesta al hispanohablante, porque el español «llegó» / «se fue» / «salió» / «entró» no especifica el medio.",
        en: "The 12 Russian spatial prefixes (по-, при-, у-, вы-, в-/во-, до-, про-, об-, под-, от-, пере-, за-) are the richest directional inventory of motion verbs. Each adds a FIXED nuance applied to the 8 movement roots, generating 12 × 8 = 96 directional verbs. The Игорь story condenses them. MECHANISM: the prefix marks the PHASE or DIRECTIONAL nuance, the root marks the MEANS. FIRST family (PHASES): «по-» = START (пойти, поехать) — only perfective, no imperfective pair. SECOND family (EXTREMES): «при-» = ARRIVAL (прийти, приехать, принести, привезти); «у-» = DEPARTURE (уйти, уехать, унести, увезти); «до-» = REACH (дойти, доехать, донести, довезти). THIRD family (CONTOUR TRANSITIONS): «вы-» = EXIT inside→outside (выйти, выехать, вынести — with «из + Р.(2)»); «в-/во-» = ENTER outside→inside (войти, въехать, внести — with «в + В.(4)»). Opposition вы-/в- = inside/outside. FOURTH family (TRAVERSAL): «про-» = PASS through (пройти, проехать); «об-» = GO AROUND (обойти, объехать). FIFTH family (RELATIVE DISPLACEMENT): «под-» = APPROACH (подойти, подъехать — with «к + Д.(3)»); «от-» = MOVE AWAY (отойти, отъехать — with «от + Р.(2)»). Opposition под-/от-. SIXTH family (CROSSING): «пере-» = CROSS to other side (перейти, переехать). SEVENTH family (STOP): «за-» = DROP IN (зайти, заехать). Trap: Spanish uses distinct verbs; Russian decomposes приставка + raíz = nuance + means. Most useful oppositions: при-/у- (arrive/leave), вы-/в- (exit/enter), под-/от- (approach/move away), про-/об- (pass/go around). And the means opposition on foot/by vehicle: «пришёл» (on foot) vs «приехал» (by vehicle).",
      },
      why: {
        es: "El español tiene un inventario direccional limitado y léxicamente disperso: «llegar», «salir», «entrar», «salir de», «cruzar», «acercarse», «apartarse», «rodear», «pasar», «alcanzar», «irse», «empezar a ir», «pasar por», «visitar». Cada uno es un verbo independiente sin relación formal con los demás, y ninguno especifica el medio (a pie o en vehículo). El ruso, en cambio, tiene un sistema COMPOSITIVO: 12 приставок × 8 raíces = 96 verbos direccionales, donde la приставка aporta el matiz direccional y la raíz aporta el medio. La razón estructural es que el ruso trata el movimiento como un campo semántico UNIFICADO y productivo: aprender las 12 приставок y las 8 raíces permite generar todos los verbos sin memorizarlos uno a uno. Para el hispanohablante, el aprendizaje se invierte: en español se memoriza cada verbo direccional como una unidad léxica («llegar», «salir», «entrar»), pero en ruso se aprenden los COMPONENTES (приставка + raíz) y se combinan. La pista más útil es la OPOSICIÓN del medio. El español «llegó» no especifica si llegó a pie, en coche, en avión o en barco, y el contexto debe desambiguar. El ruso lo marca en el verbo: «пришёл» (a pie), «приехал» (en vehículo terrestre), «прилетел» (en avión), «приплыл» (en barco o nadando). Esta precisión es la marca más distintiva del ruso y la que más le cuesta al hispanohablante, porque obliga a PENSAR el medio en cada frase. La segunda pista es la OPOSICIÓN contorno. Las parejas вы-/в- (salir/entrar) y под-/от- (acercarse/apartarse) son las más frecuentes en la narración espacial, porque describen el movimiento relativo a un contenedor (salir de/entrar en) o a un punto (acercarse a/apartarse de). La marca preposicional es fija: «вы-» + «из + Р.(2)» (вышел из дома = salió de casa), «в-» + «в + В.(4)» (вошёл в дом = entró en casa), «под-» + «к + Д.(3)» (подошёл к дому = se acercó a casa), «от-» + «от + Р.(2)» (отошёл от дома = se apartó de casa). La tercera pista es la FASE del movimiento. «по-» (inicio) es la única приставка que genera SOLO СВ sin pareja НСВ, porque el inicio es puntual. Los demás prefijados tienen pareja СВ/НСВ: «прийти» (СВ, una vez) / «приходить» (НСВ, habitualmente); «уйти» (СВ) / «уходить» (НСВ). La elección depende del contexto: evento único (СВ) o repetición/proceso (НСВ). La historia de Игорь es el texto-modelo porque usa los 22 verbos prefijados en secuencia narrativa, todos en СВ de pasado (событие único completado): cada acción es un evento puntual que se completa antes de la siguiente. Así, «вышел... и пошёл... подошёл... подъехал... вошёл... проехал... вышел... дошёл... вошёл... прошёл... обошёл... подошёл... отошёл... подошёл... ушёл... зашёл... вышел... перешёл... поехал... приехал» — la secuencia de СВ de pasado es la marca del relato espacial lineal. Para el ejercicio, el libro pide reproducir la historia por los dibujos usando las словосочетания con глаголы движения: cada dibujo corresponde a un verbo prefijado, y la secuencia reconstruye el trayecto.",
        en: "Spanish has a limited, lexically dispersed directional inventory: «llegar», «salir», «entrar», «cruzar», «acercarse», «apartarse», «rodear», «pasar», «alcanzar», «irse», «pasar por». Each is an independent verb, none specifies the means. Russian has a COMPOSITIVE system: 12 prefixes × 8 roots = 96 directional verbs, where the prefix adds the directional nuance and the root adds the means. Structural reason: Russian treats movement as a UNIFIED productive field. For the learner, learning is inverted: Spanish memorizes each directional verb as a unit; Russian learns the COMPONENTS (prefix + root) and combines them. Most useful clue: the MEANS opposition. Spanish «llegó» does not specify foot/vehicle/plane/boat; Russian marks it: «пришёл» (on foot), «приехал» (by land vehicle), «прилетел» (by plane), «приплыл» (by boat/swimming). Second clue: the CONTOUR opposition. Pairs вы-/в- (exit/enter) and под-/от- (approach/move away) are most frequent in spatial narration. Fixed prepositional marks: «вы-» + «из + gen.(2)», «в-» + «в + acc.(4)», «под-» + «к + dat.(3)», «от-» + «от + gen.(2)». Third clue: the PHASE. «по-» (start) is the only prefix generating ONLY perfective (no imperfective pair, start is punctual). The Игорь story is the model text: 22 prefixed verbs in past perfective sequence (each a punctual completed event).",
      },
      table: {
        caption: {
          es: "Таблица · Las 12 приставок espaciales: significado fijo + ejemplo (historia de Игорь)",
          en: "Table · The 12 spatial prefixes: fixed meaning + example (Игорь story)",
        },
        headers: [
          { es: "приставка", en: "prefix" },
          { es: "matiz", en: "nuance" },
          { es: "verbo (a pie / vehículo)", en: "verb (foot / vehicle)" },
          { es: "ejemplo de Игорь", en: "Игорь example" },
        ],
        rows: [
          { label: { es: "по-", en: "по-" }, cells: ["inicio del movimiento", "пойти / поехать", "пошёл на остановку (empezó a ir)"] },
          { label: { es: "при-", en: "при-" }, cells: ["llegada al destino", "прийти / приехать", "приехал домой (llegó a casa en vehículo)"] },
          { label: { es: "у-", en: "у-" }, cells: ["partida del origen", "уйти / уехать", "ушёл из магазина (se fue de la tienda)"] },
          { label: { es: "вы-", en: "вы-" }, cells: ["salir de dentro a fuera (из+Р.2)", "выйти / выехать", "вышел из дома, из автобуса (salió)"] },
          { label: { es: "в-/во-", en: "в-/во-" }, cells: ["entrar de fuera a dentro (в+В.4)", "войти / въехать", "вошёл в автобус, в магазин (entró)"] },
          { label: { es: "до-", en: "до-" }, cells: ["alcanzar el destino (до+Р.2)", "дойти / доехать", "дошёл до торгового центра (llegó hasta)"] },
          { label: { es: "про-", en: "про-" }, cells: ["pasar por / atravesar", "пройти / проехать", "проехал три остановки, прошёл зал (pasó)"] },
          { label: { es: "об-", en: "об-" }, cells: ["rodear / dar la vuelta", "обойти / объехать", "обошёл весь зал (rodeó la sala)"] },
          { label: { es: "под-", en: "под-" }, cells: ["acercarse a (к+Д.3)", "подойти / подъехать", "подошёл к остановке, к продавцу (se acercó)"] },
          { label: { es: "от-", en: "от-" }, cells: ["apartarse de (от+Р.2)", "отойти / отъехать", "отошёл от продавца (se apartó)"] },
          { label: { es: "пере-", en: "пере-" }, cells: ["cruzar al otro lado", "перейти / переехать", "перешёл улицу (cruzó la calle)"] },
          { label: { es: "за-", en: "за-" }, cells: ["entrar de paso / visitar", "зайти / заехать", "зашёл в кафе (entró de paso)"] },
        ],
      },
      examples: [
        { ru: "Игорь вышел из дома и пошёл на остановку. (вы- + по-)", es: "Igor salió de casa y se fue (a pie) a la parada.", en: "Igor left home and set off (on foot) for the stop." },
        { ru: "Автобус подъехал к остановке. Игорь вошёл в автобус. (под- + в-)", es: "El autobús se acercó a la parada. Igor entró en el autobús.", en: "The bus pulled up to the stop. Igor got on the bus." },
        { ru: "Он проехал три остановки, вышел и дошёл до торгового центра. (про- + вы- + до-)", es: "Pasó tres paradas, bajó y llegó (a pie) hasta el centro comercial.", en: "He passed three stops, got off and reached (on foot) the shopping center." },
        { ru: "Он обошёл весь зал, подошёл к продавцу, отошёл и подошёл к кассе. (об- + под- + от- + под-)", es: "Rodeó toda la sala, se acercó al dependiente, se apartó y se acercó a la caja.", en: "He went around the whole hall, approached the clerk, stepped away and approached the checkout." },
        { ru: "Игорь ушёл из магазина, зашёл в кафе, вышел, перешёл улицу и поехал домой. (у- + за- + вы- + пере- + по-)", es: "Igor se fue de la tienda, entró en un café de paso, salió, cruzó la calle y se fue (en vehículo) a casa.", en: "Igor left the store, dropped into a café, came out, crossed the street and drove home." },
        { ru: "Он приехал домой. Вечером из магазина привезли компьютер и внесли его в квартиру. (при- + при- + в-)", es: "Llegó a casa. Por la noche, desde la tienda le trajeron (en vehículo) el ordenador y lo metieron (a mano) en el piso.", en: "He arrived home. In the evening the store delivered (by vehicle) the computer and brought it (by hand) into the apartment." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa: «Llegó a casa».", en: "Complete: 'He arrived home'." },
          ru: "приехал ___ (a casa)",
          options: ["домой", "из дома", "к дому", "от дома"],
          answer: "домой",
          explanation: { es: "«приехать» = llegar al destino; el destino va en В.(4) sin preposición: «домой» (a casa).", en: "«приехать» = arrive; the destination is in В.(4) without preposition: «домой»." },
          trap: { es: "Trampa: «из дома» sería «выехал из дома» (salir de); «к дому» sería «подъехал к дому» (acercarse).", en: "Trap: «из дома» would be «выехал из дома» (exit); «к дому» would be «подъехал к дому» (approach)." },
        },
        {
          prompt: { es: "Completa con la preposición.", en: "Complete with the preposition." },
          ru: "вышел ___ автобуса",
          options: ["из", "в", "к", "от"],
          answer: "из",
          explanation: { es: "«выйти» (вы-) = salir de dentro a fuera, con «из + Р.(2)»: «из автобуса» (del autobús).", en: "«выйти» (вы-) = exit, with «из + gen.(2)»: «из автобуса»." },
          trap: { es: "Trampa: «в автобус» sería «вошёл в автобус» (в- = entrar); «к автобусу» sería «подошёл к автобусу» (под- = acercarse).", en: "Trap: «в автобус» would be «вошёл» (enter); «к автобусу» would be «подошёл» (approach)." },
        },
        {
          prompt: { es: "Completa: «Cruzó la calle (a pie)».", en: "Complete: 'He crossed the street (on foot)'." },
          ru: "___ улицу",
          options: ["перешёл", "прошёл", "обошёл", "зашёл"],
          answer: "перешёл",
          explanation: { es: "«пере-» = cruzar al otro lado: «перешёл улицу» (cruzó la calle a pie). «проехал» sería en vehículo.", en: "«пере-» = cross: «перешёл улицу». «проехал» would be by vehicle." },
          trap: { es: "Trampa: «прошёл» (про-) = pasar por, no cruzar al otro lado; «обошёл» (об-) = rodear.", en: "Trap: «прошёл» (про-) = pass by; «обошёл» (об-) = go around." },
        },
      ],
    },

    // ---- 5.6 Сопоставление: бесприставочные ↔ con приставки; elección de la pareja ----
    {
      id: "b3l5-synthesis",
      title: {
        es: "Сопоставление: бесприставочные (I/II) ↔ con приставки (СВ/НСВ); elección de la pareja",
        en: "Synthesis: bare verbs (I/II) ↔ prefixed (perfective/imperfective); pair choice",
      },
      ruleStructured: {
        lead: {
          es: "El sistema completo de los глаголы движения tiene CUATRO formas por pareja direccional, no dos. Para el movimiento «ir a pie», las cuatro formas son: (1) ИДТИ (I группа, НСВ base, unidireccional en progreso: «идёт в университет» ahora); (2) ХОДИТЬ (II группа, НСВ base, indeterminado: «ходит в университет» cada día, «ходил на концерт» = estuvo); (3) ПРИЙТИ/УЙТИ/ВЫЙТИ/... (I группа + приставка = СВ, evento único completado: «пришёл домой» = llegó); (4) ПРИХОДИТЬ/УХОДИТЬ/ВЫХОДИТЬ/... (II группа + приставка = НСВ, repetición/proceso: «приходил каждый день» = solía llegar). La elección entre las cuatro depende de DOS ejes: DIRECCIONALIDAD (una dirección vs varias/ida-vuelta/habilidad) y ASPECTO/FASE (НСВ proceso/habitual vs СВ evento completado vs приставка matiz direccional).",
          en: "The complete motion verb system has FOUR forms per directional pair, not two. For «going on foot»: (1) ИДТИ (I group, base imperfective, unidirectional in progress: «идёт» now); (2) ХОДИТЬ (II group, base imperfective, indeterminate: «ходит» every day, «ходил» = was); (3) ПРИЙТИ/УЙТИ/ВЫЙТИ (I group + prefix = perfective, single completed: «пришёл» = arrived); (4) ПРИХОДИТЬ/УХОДИТЬ/ВЫХОДИТЬ (II group + prefix = imperfective, repetition: «приходил каждый день»). The choice depends on TWO axes: DIRECTIONALITY (one direction vs several/round-trip/ability) and ASPECT/PHASE (imperfective process/habitual vs perfective completed event vs prefix directional nuance).",
        },
        points: [
          { tag: { es: "4 formas", en: "4 forms" }, text: { es: "Por cada pareja direccional hay 4 formas: base I (НСВ unidireccional), base II (НСВ indeterminado), prefijada I (СВ evento), prefijada II (НСВ repetición). Ej. «ir a pie»: идти / ходить / прийти(СВ) / приходить(НСВ).", en: "Each directional pair has 4 forms: base I (imperfective unidirectional), base II (imperfective indeterminate), prefixed I (perfective event), prefixed II (imperfective repetition). E.g. «go on foot»: идти / ходить / прийти / приходить." } },
          { tag: { es: "eje direccionalidad", en: "directionality axis" }, text: { es: "¿Una dirección en progreso (I) o varias/ida-vuelta/habilidad (II)? Decide la base: ir a pie → идти (una dirección) vs ходить (ida-vuelta/habilidad).", en: "One direction in progress (I) or several/round-trip/ability (II)? Decides the base: идти (one direction) vs ходить (round-trip/ability)." } },
          { tag: { es: "eje aspecto/fase", en: "aspect/phase axis" }, text: { es: "¿НСВ proceso/habitual (base, sin prefijo) o СВ evento completado (I+prefijo) o НСВ repetición direccional (II+prefijo)? Sin prefijo = base НСВ; con prefijo sobre I = СВ; con prefijo sobre II = НСВ direccional.", en: "Imperfective process/habitual (base, no prefix) or perfective completed event (I+prefix) or imperfective directional repetition (II+prefix)? No prefix = base imperfective; prefix on I = perfective; prefix on II = imperfective directional." } },
          { tag: { es: "matiz direccional", en: "directional nuance" }, text: { es: "Si hace falta un matiz direccional concreto (llegar, salir, entrar, cruzar, acercarse, apartarse, rodear, pasar, alcanzar, irse, empezar, entrar de paso), se añade приставка: при-/у-/вы-/в-/до-/про-/об-/под-/от-/пере-/за-/по-.", en: "If a concrete directional nuance is needed (arrive, leave, enter, cross, approach, move away, go around, pass, reach, start, drop in), add a prefix." } },
          { tag: { es: "medio", en: "means" }, text: { es: "La raíz marca el medio: a pie (идти/ходить y sus prefijados), en vehículo (ехать/ездить y sus prefijados), volar (лететь/летать), nadar (плыть/плавать), llevar en mano (нести/носить), transportar (везти/возить), conducir (вести/водить). El español debe especificar el medio en cada frase.", en: "The root marks the means: on foot (идти/ходить), by vehicle (ехать/ездить), fly (лететь/летать), swim (плыть/плавать), carry by hand (нести/носить), transport (везти/возить), lead (вести/водить). Spanish must specify the means in each sentence." } },
        ],
      },
      rule: {
        es: "El sistema completo de los глаголы движения rusos se organiza en CUATRO formas por cada pareja direccional, y el hablante competente debe saber elegir entre las cuatro en cada contexto. Para el movimiento «ir a pie», las cuatro formas son las siguientes. La PRIMERA es ИДТИ (I группа, НСВ base, unidireccional en progreso): describe un movimiento en una dirección, ahora o en un momento pasado, o una intención futura decidida: «Антон идёт в университет» (va ahora), «шёл в университет и думал» (iba y pensaba), «сегодня идём в театр» (tenemos intención de ir). La SEGUNDA es ХОДИТЬ (II группа, НСВ base, indeterminado): describe un movimiento ida-vuelta, habitual, disperso, de habilidad, o el nombre genérico: «ходит в университет каждый день» (rutina ida-vuelta), «ходил на концерт» (fue y volvió = estuvo), «дети бегают по парку» (disperso), «ребёнок ходит» (habilidad), «любит ходить пешком» (general). La TERCERA es la PREFIJADA SOBRE I grupo (СВ, evento único completado): describe un evento direccional puntual y completado: «пришёл домой» (llegó a casa, una vez), «ушёл из магазина» (se fue, una vez), «вышел из автобуса» (salió, una vez), «вошёл в магазин» (entró, una vez), «дошёл до центра» (alcanzó el centro, una vez), «перешёл улицу» (cruzó, una vez), «подошёл к продавцу» (se acercó, una vez), «отошёл» (se apartó, una vez), «обошёл зал» (rodeó, una vez), «проехал три остановки» (pasó tres paradas, una vez), «зашёл в кафе» (entró de paso, una vez), «поехал домой» (empezó a ir, una vez). La CUARTA es la PREFIJADA SOBRE II grupo (НСВ, repetición o proceso direccional): describe un evento direccional repetido o en proceso: «приходил каждый день» (solía llegar cada día), «уходил рано» (solía irse temprano), «выходил из автобуса на этой остановке» (solía bajar en esta parada), «входил в магазин каждый день» (entraba cada día), «доходил до центра пешком» (solía llegar al centro a pie), «переходил улицу здесь» (solía cruzar aquí). La elección entre las cuatro formas depende de DOS ejes combinatorios. El PRIMER eje es la DIRECCIONALIDAD: ¿el movimiento es en una dirección en progreso (I группа) o es ida-vuelta/varias direcciones/habilidad/general (II группа)? Este eje decide la BASE: ir a pie → «идти» (una dirección) vs «ходить» (ida-vuelta/habilidad). El SEGUNDO eje es el ASPECTO/FASE: ¿se describe el proceso o la habitualidad (НСВ base, sin prefijo), o un evento único completado (СВ, prefijo sobre I), o una repetición direccional (НСВ, prefijo sobre II)? Este eje decide si se añade prefijo y sobre qué base. La combinatoria completa es: (a) sin prefijo + I = НСВ unidireccional en progreso («идёт»); (b) sin prefijo + II = НСВ indeterminado («ходит»); (c) prefijo + I = СВ evento único completado («пришёл»); (d) prefijo + II = НСВ repetición direccional («приходил»). Y un TERCER eje transversal es el MEDIO: la raíz (идти/ехать/лететь/плыть/нести/везти/вести) marca el medio de locomoción o de transporte, y esta marca se conserva en todas las cuatro formas. Así, para «llegar»: «пришёл» (a pie, СВ), «приехал» (en vehículo, СВ), «прилетел» (volando, СВ), «приплыл» (nadando/en barco, СВ), «приходил» (a pie, НСВ), «приезжал» (en vehículo, НСВ), etc. La trampa capital del hispanohablante es que el español colapsa los cuatro en uno: «ir» (o «llegar», «salir», «entrar», «cruzar»). El español dice «voy a la universidad» (¿ahora? ¿cada día? ¿con intención?), «fui al concierto» (¿ida-vuelta? ¿en una dirección?), «llegué a casa» (¿a pie? ¿en coche?), y el contexto desambigua. El ruso OBLIGA a marcar los dos ejes (direccionalidad + aspecto/fase) y el medio en cada frase. El algoritmo de elección es: (1) ¿qué medio? → elige la raíz (идти/ехать/...); (2) ¿una dirección en progreso o ida-vuelta/varias/habilidad? → elige I o II base; (3) ¿hace falta un matiz direccional concreto (llegar, salir, entrar, cruzar...)? → si no, base sin prefijo; si sí, añade приставка; (4) ¿evento único completado o repetición/proceso? → sobre I = СВ, sobre II = НСВ. La historia de Игорь es la consolidación porque usa exclusivamente la forma (c) — prefijada sobre I, СВ, evento único — en secuencia narrativa lineal de pasado: cada acción es un evento puntual completado que se encadena con el siguiente. Para describir una rutina (forma d), se usarían las prefijadas sobre II: «каждый день он выходил из дома, подходил к остановке, входил в автобус, проезжал три остановки...». Para describir el movimiento ahora (forma a), la base I: «он идёт к остановке». Para la habilidad o el nombre genérico (forma b), la base II: «он хорошо ходит», «любит ездить на автобусе».",
        en: "The complete Russian motion verb system has FOUR forms per directional pair. For «going on foot»: (1) ИДТИ (I group, base imperfective, unidirectional in progress: «идёт» now, intention «идём в театр»); (2) ХОДИТЬ (II group, base imperfective, indeterminate: «ходит каждый день», «ходил на концерт» = was); (3) ПРИЙТИ/УЙТИ/ВЫЙТИ (I group + prefix = perfective, single completed: «пришёл», «ушёл», «вышел»); (4) ПРИХОДИТЬ/УХОДИТЬ/ВЫХОДИТЬ (II group + prefix = imperfective, repetition: «приходил каждый день»). Choice depends on TWO axes. FIRST: DIRECTIONALITY — one direction in progress (I) or several/round-trip/ability (II)? Decides the base. SECOND: ASPECT/PHASE — process/habitual (base, no prefix) or completed event (I+prefix = perfective) or directional repetition (II+prefix = imperfective)? THIRD transversal axis: MEANS — the root marks foot/vehicle/fly/swim/carry, conserved in all four forms. Trap: Spanish collapses the four into one («ir», «llegar»); Russian OBLIGES marking both axes and the means. Algorithm: (1) what means? → root; (2) one direction or round-trip/ability? → I or II base; (3) concrete directional nuance? → if yes, add prefix; (4) single event or repetition? → I+prefix = perfective, II+prefix = imperfective. The Игорь story uses form (c) — prefixed on I, perfective — in past narrative sequence.",
      },
      why: {
        es: "El español tiene un sistema de movimiento muy simple: un verbo «ir» para todo, complementado por verbos direccionales léxicamente distintos («llegar», «salir», «entrar», «cruzar», «acercarse», «apartarse», «rodear», «pasar», «alcanzar»). El contexto y los adverbios («ahora», «cada día», «ayer», «en coche») desambiguan, pero el verbo por sí solo no marca ni la direccionalidad, ni el aspecto, ni el medio. El ruso, en cambio, ha desarrollado el sistema verbal de movimiento más rico de las lenguas indoeuropeas: 14 parejas básicas × 12 приставок × 2 aspectos = un campo de más de 300 formas que marcan DIRECCIONALIDAD, ASPECTO y MEDIO simultáneamente. La razón es histórica y tipológica: el eslavo común heredó del indoeuropeo la distinción determinado/indeterminado (que las lenguas romances y germánicas perdieron), y la enriqueció con el sistema de приставки espaciales (que las lenguas romances no desarrollaron de forma productiva). El resultado es que el ruso marca en el verbo lo que el español marca en el contexto. Para el hispanohablante, aprender los глаголы движения es como aprender un segundo sistema de conjugación: no basta con saber que «идти» = ir a pie; hay que saber cuándo usar «идти» frente a «ходить» frente a «прийти» frente a «приходить» frente a «пойти» frente a «подойти», etc. El algoritmo de elección en cuatro pasos es la herramienta práctica: (1) MEDIO → raíz; (2) DIRECCIONALIDAD → base I o II; (3) MATIZ direccional → sin prefijo o con приставка; (4) ASPECTO → СВ (sobre I) o НСВ (sobre II). El hispanohablante debe entrenarse a HACERSE las cuatro preguntas antes de elegir el verbo. La recompensa es la precisión: el ruso permite expresar en una sola palabra lo que el español necesita una frase entera. «пришёл» = «llegó (a pie, una vez, habiendo completado el trayecto)»; «приезжал» = «solía llegar (en vehículo, repetidamente)»; «ходил на концерт» = «fue al concierto (ida y vuelta, a pie, = estuvo)»; «шёл и думал» = «iba (en una dirección, a pie) y pensaba». La historia de Игорь es el texto-modelo porque aísla la forma (c) — prefijada sobre I, СВ de pasado — y la ejercita en secuencia narrativa: 22 eventos puntuales encadenados, cada uno un verbo prefijado СВ que describe una fase direccional completada. El ejercicio de reproducción por dibujos es la consolidación: cada dibujo corresponde a un evento, y la secuencia reconstruye el trayecto con los 12 prefijos. El siguiente paso (Урок 6) introducirá la II группа de приставки y los valores traslaticios (переносные значения) de los prefijados, ampliando el sistema a los usos figurados («перенести болезнь» = superar una enfermedad, «уйти в науку» = dedicarse a la ciencia).",
        en: "Spanish has a very simple motion system: one verb «ir» for everything, plus lexically distinct directional verbs («llegar», «salir», «entrar», «cruzar»). Context and adverbs disambiguate, but the verb alone marks neither directionality, nor aspect, nor means. Russian developed the richest motion verb system of Indo-European languages: 14 basic pairs × 12 prefixes × 2 aspects = a field of 300+ forms marking DIRECTIONALITY, ASPECT and MEANS simultaneously. Historical reason: Common Slavic inherited the determinate/indeterminate distinction (lost in Romance/Germanic) and enriched it with the spatial prefix system. The result: Russian marks in the verb what Spanish marks in context. For the learner, learning motion verbs is like a second conjugation system. The four-step algorithm is the practical tool: (1) MEANS → root; (2) DIRECTIONALITY → base I or II; (3) directional nuance → no prefix or prefix; (4) ASPECT → perfective (on I) or imperfective (on II). The reward is precision: Russian expresses in one word what Spanish needs a whole phrase. «пришёл» = «arrived (on foot, once, having completed the trip)»; «приезжал» = «used to arrive (by vehicle, repeatedly)»; «ходил на концерт» = «went to the concert (round-trip, on foot, = was)». The Игорь story is the model text isolating form (c) — prefixed on I, past perfective — in narrative sequence: 22 punctual events chained. The next lesson (Урок 6) will introduce the II group of prefixes and figurative meanings.",
      },
      table: {
        caption: {
          es: "Таблица · Las 4 formas por pareja direccional (ejemplo «ir a pie → llegar»)",
          en: "Table · The 4 forms per directional pair (example «go on foot → arrive»)",
        },
        headers: [
          { es: "forma", en: "form" },
          { es: "construcción", en: "construction" },
          { es: "aspecto", en: "aspect" },
          { es: "uso", en: "use" },
        ],
        rows: [
          { label: { es: "base I", en: "base I" }, cells: ["идти (sin prefijo)", "НСВ", "unidireccional en progreso: «идёт в университет» (ahora), «идём в театр» (intención)"] },
          { label: { es: "base II", en: "base II" }, cells: ["ходить (sin prefijo)", "НСВ", "indeterminado: «ходит каждый день» (rutina), «ходил на концерт» (= estuvo), «ребёнок ходит» (habilidad)"] },
          { label: { es: "prefijada I", en: "prefixed I" }, cells: ["при-/у-/в-/вы-/... + идти", "СВ", "evento único completado: «пришёл» (llegó), «ушёл» (se fue), «вышел» (salió), «вошёл» (entró)"] },
          { label: { es: "prefijada II", en: "prefixed II" }, cells: ["при-/у-/в-/вы-/... + ходить", "НСВ", "repetición/proceso direccional: «приходил каждый день» (solía llegar), «уходил рано» (solía irse)"] },
          { label: { es: "excepción", en: "exception" }, cells: ["пойти (по- + идти)", "СВ (sin НСВ)", "inicio puntual: «пошёл в магазин» (empezó a ir); el proceso usa «идти»: «шёл 20 минут»"] },
          { label: { es: "medio: vehículo", en: "means: vehicle" }, cells: ["ехать / ездать / приехать / приезжать", "НСВ/СВ", "la pareja de vehículo: едет (va ahora) / ездит (rutina) / приехал (llegó СВ) / приезжал (solía llegar)"] },
        ],
      },
      examples: [
        { ru: "Антон идёт в университет (base I, ahora). Каждый день Антон ходит в университет (base II, rutina ida-vuelta).", es: "Antón va (ahora, a pie) a la universidad. Cada día Antón hace el recorrido ida-vuelta a la universidad.", en: "Anton is going (now, on foot) to the university. Every day Anton makes the round-trip to the university." },
        { ru: "Вчера Антон ходил в университет (= был). (base II, ida-vuelta en pasado = estuvo)", es: "Ayer Antón fue (ida-vuelta) a la universidad (= estuvo en la universidad).", en: "Yesterday Anton went (round-trip) to the university (= was at the university)." },
        { ru: "Антон пришёл в университет в 9 часов. (prefijada I, СВ, evento único)", es: "Antón llegó (a pie, una vez) a la universidad a las 9.", en: "Anton arrived (on foot, once) at the university at 9." },
        { ru: "Антон каждый день приходил в университет вовремя. (prefijada II, НСВ, repetición)", es: "Antón cada día llegaba (a pie, habitualmente) puntual a la universidad.", en: "Anton every day arrived (on foot, habitually) on time at the university." },
        { ru: "Игорь вышел из дома, пошёл на остановку, подошёл к ней, вошёл в автобус и проехал три остановки. (secuencia de СВ prefijados)", es: "Igor salió de casa, se dirigió a la parada, se acercó a ella, entró en el autobús y pasó tres paradas.", en: "Igor left home, headed for the stop, approached it, got on the bus and passed three stops." },
        { ru: "Каждый день Игорь выходил из дома, подходил к остановке, входил в автобус и проезжал три остановки. (misma secuencia en НСВ prefijados = rutina)", es: "Cada día Igor salía de casa, se acercaba a la parada, entraba en el autobús y pasaba tres paradas.", en: "Every day Igor would leave home, approach the stop, get on the bus and pass three stops." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa: «Antón llegó (a pie) a la universidad».", en: "Complete: 'Anton arrived (on foot) at the university'." },
          ru: "Антон ___ в университет.",
          options: ["пришёл", "приходил", "идёт", "ходит"],
          answer: "пришёл",
          explanation: { es: "Evento único completado, a pie → prefijada I (СВ): «пришёл» (при- + идти). «приходил» sería НСВ (habitual).", en: "Single completed event, on foot → prefixed I (perfective): «пришёл». «приходил» would be imperfective (habitual)." },
          trap: { es: "Trampa: «идёт» es base I (НСВ, ahora en progreso), no СВ completado.", en: "Trap: «идёт» is base I (imperfective, in progress now), not perfective completed." },
        },
        {
          prompt: { es: "Completa: «Antón siempre llegaba puntual».", en: "Complete: 'Anton always arrived on time'." },
          ru: "Антон всегда ___ вовремя.",
          options: ["приходил", "пришёл", "ходит", "приезжал"],
          answer: "приходил",
          explanation: { es: "Repetición direccional, a pie → prefijada II (НСВ): «приходил» (при- + ходить). «пришёл» sería СВ (una vez).", en: "Directional repetition, on foot → prefixed II (imperfective): «приходил». «пришёл» would be perfective (once)." },
          trap: { es: "Trampa: «приезжал» sería en vehículo (base ездить), no a pie.", en: "Trap: «приезжал» would be by vehicle (base ездить), not on foot." },
        },
        {
          prompt: { es: "Completa: «Ayer Antón fue al concierto (y volvió)».", en: "Complete: 'Yesterday Anton went to the concert (and came back)'." },
          ru: "Вчера Антон ___ на концерт.",
          options: ["ходил", "шёл", "пришёл", "пошёл"],
          answer: "ходил",
          explanation: { es: "Ida-vuelta en pasado (= estuvo) → base II (НСВ): «ходил» (sin prefijo). «шёл» sería una dirección en progreso (no estuvo aún).", en: "Round-trip in past (= was) → base II (imperfective): «ходил» (no prefix). «шёл» would be one direction in progress." },
          trap: { es: "Trampa: «пришёл» sería СВ (llegó una vez), no ida-vuelta (= estuvo).", en: "Trap: «пришёл» would be perfective (arrived once), not round-trip (= was)." },
        },
      ],
    },
  ], // fin subCards

  // ---------- 2. FÓRMULAS (Речевые образцы del урока) ----------
  formulas: [
    {
      id: "b3l5-f1",
      title: { es: "I группа (unidireccional): «кто? + идёт/едет + куда? В.(4)» (en progreso / намерение)", en: "I group (unidirectional): «кто? + идёт/едет + куда? В.(4)» (in progress / intention)" },
      patternRu: "{ кто? } + { идёт / едет / бежит / летит / плывёт } + { куда?(4) / откуда?(2) } + [ со скоростью + Т.(5) / время / и + acción simultánea / = хотим пойти (намерение) ]",
      pattern: {
        es: "{sujeto} + {verbo I grupo presente: идёт (a pie), едет (en vehículo), бежит (corre), летит (vuela), плывёт (nada)} + {destino в В.(4) o procedencia из/от + Р.(2)} + [información paralela: velocidad «со скоростью», duración «10 минут», acción simultánea «и думал», subordinada temporal «когда шёл, встретил»]. En presente también expresa INTENCIÓN futura decidida: «сегодня идём в театр» = «хотим пойти».",
        en: "{subject} + {I group verb present: идёт (on foot), едет (by vehicle), бежит, летит, плывёт} + {destination В.(4) or origin из/от + Р.(2)} + [parallel info: speed, duration, simultaneous action]. In present also expresses decided future INTENTION: «идём в театр» = «want to go».",
      },
      slots: [
        { es: "sujeto: Антон, Сергей, друзья, поезд, самолёт", en: "subject: Антон, Сергей, друзья, поезд, самолёт" },
        { es: "I grupo presente: идёт (a pie), едет (en vehículo), бежит, летит, плывёт, несёт (lleva en mano), ведёт (conduce), везёт (transporta)", en: "I group present: идёт, едет, бежит, летит, плывёт, несёт, ведёт, везёт" },
        { es: "destino куда? В.(4): в университет, за город, к финишу, на конференцию, к берегу", en: "destination В.(4): в университет, за город, к финишу, на конференцию" },
        { es: "+ velocidad: со скоростью 60 км/час (поезд идёт), 800 км/час (самолёт летит)", en: "+ speed: со скоростью 60 км/час" },
        { es: "+ duración / acción simultánea: шёл 10 минут, шёл и думал, когда шёл — встретил друга", en: "+ duration / simultaneous: шёл 10 минут, шёл и думал" },
        { es: "intención (presente = futuro): сегодня идём в театр (= хотим пойти, решили пойти); в среду летят в Европу", en: "intention (present = future): сегодня идём в театр (= want to go)" },
      ],
      examples: [
        { ru: "Антон идёт в университет. / Сейчас друзья едут за город.", es: "Antón va (ahora, a pie) a la universidad. / Ahora los amigos van (en vehículo) fuera de la ciudad.", en: "Anton is going (on foot) to the university. / The friends are going (by vehicle) out of town." },
        { ru: "Поезд идёт со скоростью 60 км/час. Самолёт летит со скоростью 800 км/час.", es: "El tren va a 60 km/h. El avión vuela a 800 km/h.", en: "The train goes at 60 km/h. The plane flies at 800 km/h." },
        { ru: "Сергей шёл в институт 10 минут и думал об экзаменах. Когда шёл, встретил друга.", es: "Sergéi iba al instituto (durante) 10 minutos y pensaba en los exámenes. Cuando iba, se encontró a un amigo.", en: "Sergei was going to the institute for 10 minutes and thinking about exams. While going, he met a friend." },
        { ru: "Сегодня вечером мы идём в театр (= хотим пойти, решили пойти, собираемся пойти).", es: "Esta noche vamos al teatro (= queremos ir, hemos decidido ir, tenemos intención de ir).", en: "Tonight we are going to the theater (= want to go, decided to go, plan to go)." },
      ],
    },
    {
      id: "b3l5-f2",
      title: { es: "II группа (indeterminado): «кто? + ходил/ездил + куда? В.(4)» (ida-vuelta / habilidad / disperso)", en: "II group (indeterminate): «кто? + ходил/ездил + куда? В.(4)» (round-trip / ability / scattered)" },
      patternRu: "{ кто? } + { ходит / ездит / бегает / летает / плавает } + { куда? В.(4) / по + Д.(3) } + [ каждый день (habitual) / вчера (= был, ida-vuelta pasado) / умеет (habilidad) ]",
      pattern: {
        es: "{sujeto} + {verbo II grupo: ходит (a pie), ездит (en vehículo), бегает (corre), летает (vuela), плавает (nada), носит (lleva), возит (transporta), водит (conduce)} + {destino В.(4) o dispersión «по + Д.(3)»}. Cinco usos: (1) ida-vuelta única en pasado (= был: «ходил на концерт» = estuvo); (2) ida-vuelta repetida («каждую субботу ездят за город»); (3) dispersión («бегают по парку»); (4) habilidad («ребёнок ходит» = умеет); (5) general («любит летать»)",
        en: "{subject} + {II group verb: ходит, ездит, бегает, летает, плавает, носит, возит, водит} + {destination В.(4) or scattering «по + Д.(3)»}. Five uses: (1) single round-trip in past (= был); (2) repeated round-trip; (3) scattering; (4) ability; (5) general.",
      },
      slots: [
        { es: "sujeto: друзья, Олег, ребёнок, дети, птицы, рыбы", en: "subject: друзья, Олег, ребёнок, дети, птицы" },
        { es: "II grupo: ходит/ходил (a pie), ездит/ездил (vehículo), бегает/бегал, летает/летал, плавает/плавал", en: "II group: ходит/ходил, ездит/ездил, бегает/бегал, летает/летал, плавает/плавал" },
        { es: "uso 1 ida-vuelta pasado (= был): вчера ходил на концерт, ездил на море (= был там)", en: "use 1 round-trip past (= был): вчера ходил на концерт" },
        { es: "uso 2 ida-vuelta repetida: каждую субботу ездят за город, каждый день хожу в бассейн", en: "use 2 repeated round-trip: каждую субботу ездят за город" },
        { es: "uso 3 disperso (по+Д.3): бегают по парку, летают низко, плавают в бассейне", en: "use 3 scattered: бегают по парку, летают низко" },
        { es: "uso 4 habilidad: ребёнок ходит (= умеет ходить), хорошо плавает (= умеет плавать)", en: "use 4 ability: ребёнок ходит (= can walk), хорошо плавает" },
        { es: "uso 5 general: люди ходят, птицы летают, рыбы плавают; любит ходить пешком", en: "use 5 general: люди ходят, птицы летают; любит ходить пешком" },
      ],
      examples: [
        { ru: "Вчера друзья ходили на концерт (= были на концерте). Летом Олег ездил на море (= был на море).", es: "Ayer los amigos fueron (ida-vuelta) al concierto (= estuvieron). En verano Oleg fue al mar (= estuvo).", en: "Yesterday friends went (round-trip) to the concert (= were). In summer Oleg went to the sea (= was)." },
        { ru: "Каждую субботу друзья ездят за город. Каждый день я хожу в бассейн.", es: "Cada sábado los amigos van (ida-vuelta) fuera de la ciudad. Cada día voy (ida-vuelta) a la piscina.", en: "Every Saturday friends go (round-trip) out of town. Every day I go to the pool." },
        { ru: "Дети бегают по парку. Перед дождём птицы летают низко.", es: "Los niños corren (en varias direcciones) por el parque. Antes de la lluvia los pájaros vuelan bajo.", en: "Children run around the park. Before rain birds fly low." },
        { ru: "Ребёнок уже ходит (= умеет ходить). Люди ходят, птицы летают, рыбы плавают.", es: "El niño ya camina (= sabe caminar). Las personas caminan, los pájaros vuelan, los peces nadan.", en: "The child already walks (= can walk). People walk, birds fly, fish swim." },
      ],
    },
    {
      id: "b3l5-f3",
      title: { es: "Prefixed СВ (I + приставка): «кто? + пришёл/вышел/вошёл + куда?/из+Р.2/в+В.4/к+Д.3»", en: "Prefixed perfective (I + prefix): «кто? + пришёл/вышёл/вошёл + куда?/из+gen.2/в+acc.4/к+dat.3»" },
      patternRu: "{ кто? } + { при-/у-/вы-/в-/до-/про-/об-/под-/от-/пере-/за-/по- + идти/ехать (СВ) } + { куда? В.(4) / из + Р.(2) / в + В.(4) / к + Д.(3) / до + Р.(2) / от + Р.(2) / через + В.(4) }",
      pattern: {
        es: "{sujeto} + {verbo prefijado sobre I grupo, СВ: пришёл (llegó a pie), приехал (llegó en vehículo), вышел (salió), вошёл (entró), дошёл (alcanzó), прошёл (pasó), обошёл (rodeó), подошёл (se acercó), отошёл (se apartó), перешёл (cruzó), зашёл (entró de paso), ушёл (se fue), пошёл (empezó a ir)} + {complemento direccional con preposición fija: вы-/из+Р.(2), в-/в+В.(4), под-/к+Д.(3), от-/от+Р.(2), до-/до+Р.(2), пере-/через+В.(4)}. Evento único completado (СВ).",
        en: "{subject} + {prefixed verb on I group, perfective: пришёл, приехал, вышел, вошёл, дошёл, прошёл, обошёл, подошёл, отошёл, перешёл, зашёл, ушёл, пошёл} + {directional complement with fixed preposition: вы-/из+gen.(2), в-/в+acc.(4), под-/к+dat.(3), от-/от+gen.(2), до-/до+gen.(2)}. Single completed event (perfective).",
      },
      slots: [
        { es: "sujeto: Игорь, Антон, поезд, автобус, друзья", en: "subject: Игорь, Антон, поезд, автобус" },
        { es: "при- (llegada): пришёл (a pie), приехал (vehículo), принёс (trajo en mano), привёз (trajo en vehículo) + куда? В.(4): домой, в университет", en: "при- (arrival): пришёл, приехал + В.(4): домой" },
        { es: "у- (partida): ушёл, уехал, унёс, увёз + из + Р.(2): из дома, из магазина", en: "у- (departure): ушёл, уехал + из + gen.(2): из дома" },
        { es: "вы- (salir fuera): вышел, выехал + из + Р.(2): из дома, из автобуса, из магазина", en: "вы- (exit): вышел + из + gen.(2): из автобуса" },
        { es: "в-/во- (entrar): вошёл, въехал, внёс + в + В.(4): в автобус, в магазин, в кафе", en: "в-/во- (enter): вошёл + в + acc.(4): в автобус" },
        { es: "до- (alcanzar): дошёл, доехал + до + Р.(2): до торгового центра, до дома", en: "до- (reach): дошёл + до + gen.(2): до магазина" },
        { es: "под- (acercarse): подошёл, подъехал + к + Д.(3): к остановке, к продавцу, к кассе", en: "под- (approach): подошёл + к + dat.(3): к остановке" },
        { es: "от- (apartarse): отошёл, отъехал + от + Р.(2): от продавца, от остановки", en: "от- (move away): отошёл + от + gen.(2): от продавца" },
        { es: "пере- (cruzar): перешёл, переехал + через + В.(4) / directamente В.(4): (через) улицу", en: "пере- (cross): перешёл + через + acc.(4): через улицу" },
        { es: "про- (pasar): прошёл, проехал + В.(4) (cantidad): три остановки, один зал", en: "про- (pass): проехал + acc.(4): три остановки" },
        { es: "об- (rodear): обошёл, объехал + В.(4): весь зал", en: "об- (go around): обошёл + acc.(4): весь зал" },
        { es: "за- (entrar de paso): зашёл, заехал + в + В.(4): в кафе", en: "за- (drop in): зашёл + в + acc.(4): в кафе" },
        { es: "по- (inicio): пошёл, поехал + куда? В.(4): на остановку, домой (solo СВ, sin НСВ)", en: "по- (start): пошёл + В.(4): на остановку (perfective only)" },
      ],
      examples: [
        { ru: "Игорь вышел из дома и пошёл на остановку автобуса.", es: "Igor salió de casa y se dirigió (a pie) a la parada del autobús.", en: "Igor left home and headed (on foot) for the bus stop." },
        { ru: "Автобус подъехал к остановке. Игорь вошёл в автобус и проехал три остановки.", es: "El autobús se acercó a la parada. Igor entró en el autobús y pasó tres paradas.", en: "The bus pulled up to the stop. Igor got on and passed three stops." },
        { ru: "Игорь вышел, дошёл до торгового центра, вошёл в магазин и обошёл весь зал.", es: "Igor bajó, llegó hasta el centro comercial, entró en la tienda y rodeó toda la sala.", en: "Igor got off, reached the shopping center, entered the store and went around the whole hall." },
        { ru: "Он подошёл к продавцу, отошёл, подошёл к кассе, ушёл, зашёл в кафе, вышел и перешёл улицу.", es: "Se acercó al dependiente, se apartó, se acercó a la caja, se fue, entró en un café, salió y cruzó la calle.", en: "He approached the clerk, stepped away, approached the checkout, left, dropped into a café, came out and crossed the street." },
      ],
    },
    {
      id: "b3l5-f4",
      title: { es: "Las 12 приставок: по-/при-/у-/вы-/в-/до-/про-/об-/под-/от-/пере-/за- = matiz direccional fijo", en: "The 12 prefixes: по-/при-/у-/вы-/в-/до-/про-/об-/под-/от-/пере-/за- = fixed directional nuance" },
      patternRu: "{ по- / при- / у- / вы- / в-/во- / до- / про- / об- / под- / от- / пере- / за- } + { идти / ехать / бежать / лететь / плыть / нести / везти / вести } = matiz direccional fijo + medio",
      pattern: {
        es: "12 приставок × 8 raíces de movimiento = 96 verbos direccionales. Cada приставка aporta un matiz FIJO: по-=inicio, при-=llegada, у-=partida, вы-=salir fuera (из+Р.2), в-/во-=entrar (в+В.4), до-=alcanzar (до+Р.2), про-=pasar, об-=rodear, под-=acercarse (к+Д.3), от-=apartarse (от+Р.2), пере-=cruzar (через+В.4), за-=entrar de paso (в+В.4). La raíz marca el medio: a pie (идти), en vehículo (ехать), volando (лететь), nadando (плыть), llevando en mano (нести), transportando (везти), conduciendo (вести).",
        en: "12 prefixes × 8 motion roots = 96 directional verbs. Each prefix adds a FIXED nuance: по-=start, при-=arrival, у-=departure, вы-=exit, в-/во-=enter, до-=reach, про-=pass, об-=go around, под-=approach, от-=move away, пере-=cross, за-=drop in. The root marks the means: foot (идти), vehicle (ехать), fly (лететь), swim (плыть), carry (нести), transport (везти), lead (вести).",
      },
      slots: [
        { es: "по- = inicio (SOLO СВ): пойти, поехать, полететь, побежать — empezó a ir", en: "по- = start (perfective only): пойти, поехать — started going" },
        { es: "при- = llegada: прийти, приехать, прилететь, принести, привезти — llegó al destino", en: "при- = arrival: прийти, приехать — arrived at destination" },
        { es: "у- = partida: уйти, уехать, улететь, унести, увезти — se fue del origen", en: "у- = departure: уйти, уехать — left the origin" },
        { es: "вы- = salir fuera (из+Р.2): выйти, выехать, вынести — salió de dentro a fuera", en: "вы- = exit (из+gen.2): выйти, выехать — exited inside→outside" },
        { es: "в-/во- = entrar (в+В.4): войти, въехать, внести — entró de fuera a dentro", en: "в-/во- = enter (в+acc.4): войти, въехать — entered outside→inside" },
        { es: "до- = alcanzar (до+Р.2): дойти, доехать, долететь, донести — llegó hasta el destino", en: "до- = reach (до+gen.2): дойти, доехать — reached the destination" },
        { es: "про- = pasar: пройти, проехать, пролететь — pasó por / atravesó", en: "про- = pass: пройти, проехать — passed by / through" },
        { es: "об- = rodear: обойти, объехать, облететь — rodeó / dio la vuelta", en: "об- = go around: обойти, объехать — went around" },
        { es: "под- = acercarse (к+Д.3): подойти, подъехать, подплыть — se acercó a", en: "под- = approach (к+dat.3): подойти, подъехать — approached" },
        { es: "от- = apartarse (от+Р.2): отойти, отъехать, отбежать — se apartó de", en: "от- = move away (от+gen.2): отойти, отъехать — moved away from" },
        { es: "пере- = cruzar (через+В.4): перейти, переехать, перелететь — cruzó al otro lado", en: "пере- = cross (через+acc.4): перейти, переехать — crossed to the other side" },
        { es: "за- = entrar de paso (в+В.4): зайти, заехать, залететь — entró de paso / visitó brevemente", en: "за- = drop in (в+acc.4): зайти, заехать — dropped in / visited briefly" },
      ],
      examples: [
        { ru: "Игорь поехал домой (по- = inicio). Вечером привезли компьютер (при- = entrega en vehículo).", es: "Igor se fue (en vehículo) a casa (po- = inicio). Por la noche trajeron (en vehículo) el ordenador (pri- = entrega).", en: "Igor set off (by vehicle) for home. In the evening they delivered the computer." },
        { ru: "Университет, куда (= в который) поехал Ломоносов, находился в Марбурге. (у- = destino del viaje)", es: "La universidad adonde fue Lomonósov estaba en Marburgo.", en: "The university Lomonosov went to was in Marburg." },
        { ru: "Вчера ко мне пришли друзья. (при- = llegada a pie)", es: "Ayer vinieron (a pie) a verme unos amigos.", en: "Yesterday friends came (on foot) to see me." },
        { ru: "Поезд отошёл от платформы и поехал на север. (от- + по-)", es: "El tren se apartó del andén y se dirigió al norte.", en: "The train pulled away from the platform and headed north." },
      ],
    },
  ],

  // ---------- 3. SÍNTESIS ----------
  synthesis: {
    title: {
      es: "Síntesis del Урок 5: 14 parejas I/II + 12 приставок → 4 formas por pareja direccional",
      en: "Lesson 5 synthesis: 14 I/II pairs + 12 prefixes → 4 forms per directional pair",
    },
    paragraphs: [
      {
        es: "El Урок 5 introduce el subsistema verbal más complejo del ruso: los ГЛАГОЛЫ ДВИЖЕНИЯ. El ruso no tiene un verbo único «ir» como el español, sino 14 PAREJAS que oponen un verbo I группы (определённый, однонаправленный: «идёт» — va ahora en una dirección, en progreso) a un verbo II группы (неопределённый, разнонаправленный: «ходит» — ida-vuelta, habitual, disperso, habilidad o nombre genérico). Las 8 parejas básicas son: идти/ходить (a pie), ехать/ездить (en vehículo), бежать/бегать (correr), лететь/летать (volar), плыть/плавать (nadar/navegar) — 5 intransitivas (Табл. 1); y нести/носить (llevar en mano), везти/возить (transportar en vehículo), вести/водить (conducir a persona/animal) — 3 transitivas con objeto кого?/что? В.(4) (Табл. 2). El I grupo tiene 3 usos: (1) unidireccional en progreso (con información paralela: velocidad, duración, acción simultánea); (2) repetido unidireccional (rutina en una dirección); (3) намерение (presente = intención futura decidida: «идём в театр» = хотим пойти). El II grupo tiene 5 usos: (1) ida-vuelta única en pasado (= был: «ходил на концерт» = estuvo); (2) ida-vuelta repetida; (3) dispersión («бегают по парку»); (4) habilidad («ребёнок ходит» = умеет); (5) nombre genérico («любит летать»). AMBAS grupos son НСВ (imperfectivo): la oposición es de DIRECCIONALIDAD, no de aspecto.",
        en: "Lesson 5 introduces the most complex Russian verbal subsystem: MOTION VERBS. Russian has no single verb «to go» but 14 PAIRS opposing I group (determinate, unidirectional: «идёт» — is going now in one direction) to II group (indeterminate: «ходит» — round-trip, habitual, scattered, ability, generic). 8 basic pairs: идти/ходить, ехать/ездить, бежать/бегать, лететь/летать, плыть/плавать (5 intransitive); нести/носить, везти/возить, вести/водить (3 transitive with object В.(4)). I group has 3 uses: (1) unidirectional in progress (with parallel info); (2) repeated unidirectional; (3) intention (present = decided future). II group has 5 uses: (1) single round-trip past (= был); (2) repeated round-trip; (3) scattering; (4) ability; (5) generic. BOTH groups are imperfective: the opposition is DIRECTIONALITY, not aspect.",
      },
      {
        es: "La segunda parte introduce las 12 ПРИСТАВКИ espaciales (по-/при-/у-/вы-/в-/до-/про-/об-/под-/от-/пере-/за-), que se añaden a las raíces de movimiento para precisar el matiz direccional y determinar el aspecto. La REGLA capital: приставка + I grupo (идти/ехать...) = СВ perfectivo (прийти, приехать, уйти, выйти, войти — evento único completado); приставка + II grupo (ходить/ездить...) = НСВ imperfectivo (приходить, приезжать, уходить — repetición/proceso direccional). Cada приставка genera así una PAREJA aspectual (прийти/приходить, уехать/уезжать). Las 12 приставок tienen significados FIJOS: по-=inicio (solo СВ, sin pareja НСВ), при-=llegada, у-=partida, вы-=salir fuera (из+Р.2), в-/во-=entrar (в+В.4), до-=alcanzar (до+Р.2), про-=pasar, об-=rodear, под-=acercarse (к+Д.3), от-=apartarse (от+Р.2), пере-=cruzar (через+В.4), за-=entrar de paso (в+В.4). La historia de Игорь (pág 137) las condensa en 22 verbos prefijados СВ en secuencia narrativa. El sistema completo tiene CUATRO formas por pareja direccional: base I (НСВ unidireccional), base II (НСВ indeterminado), prefijada I (СВ evento), prefijada II (НСВ repetición). La elección depende de TRES ejes: DIRECCIONALIDAD (I vs II), ASPECTO/FASE (НСВ base vs СВ prefijada vs НСВ prefijada) y MEDIO (la raíz: a pie/vehículo/volar/nadar/llevar). El hispanohablante debe vencer la trampa de que el español colapsa las cuatro formas en una («ir»/«llegar»/«salir») y obligarse a marcar los tres ejes en cada frase. El algoritmo de 5 pasos es la herramienta práctica, y las tres cadenas muestran cómo describir un movimiento ahora, una rutina ida-vuelta, y la secuencia narrativa completa de Игорь.",
        en: "The second part introduces the 12 spatial PREFIXES (по-/при-/у-/вы-/в-/до-/про-/об-/под-/от-/пере-/за-), added to motion roots to specify the directional nuance and determine aspect. CAPITAL rule: prefix + I group = perfective СВ (прийти, приехать — single completed event); prefix + II group = imperfective НСВ (приходить, приезжать — directional repetition). Each prefix generates an ASPECTUAL PAIR. The 12 prefixes have FIXED meanings: по-=start, при-=arrival, у-=departure, вы-=exit, в-/во-=enter, до-=reach, про-=pass, об-=go around, под-=approach, от-=move away, пере-=cross, за-=drop in. The Игорь story condenses 22 prefixed perfective verbs in narrative sequence. The complete system has FOUR forms per directional pair. The choice depends on THREE axes: DIRECTIONALITY (I vs II), ASPECT/PHASE (base imperfective vs prefixed perfective vs prefixed imperfective) and MEANS (the root). The learner must overcome the trap that Spanish collapses the four forms into one and force marking the three axes. The 5-step algorithm is the practical tool.",
      },
    ],
    algorithm: {
      title: { es: "Algoritmo: ¿qué verbo de movimiento usar? (medio → direccionalidad → приставка → aspecto)", en: "Algorithm: which motion verb to use? (means → directionality → prefix → aspect)" },
      intro: {
        es: "Sigue los 5 pasos para elegir la forma correcta entre las 4 posibles (base I, base II, prefijada I=СВ, prefijada II=НСВ).",
        en: "Follow the 5 steps to choose the correct form among the 4 possible (base I, base II, prefixed I=perfective, prefixed II=imperfective).",
      },
      steps: [
        {
          id: "a1", num: 1,
          question: { es: "¿Qué medio de movimiento? (a pie, en vehículo, volando, nadando, llevando)", en: "What means of movement?" },
          guidance: { es: "Elige la RAÍZ: a pie → идти/ходить; en vehículo → ехать/ездить; volar → лететь/летать; nadar → плыть/плавать; llevar en mano → нести/носить; transportar → везти/возить; conducir → вести/водить.", en: "Choose the ROOT: on foot → идти/ходить; by vehicle → ехать/ездить; fly → лететь/летать; swim → плыть/плавать; carry → нести/носить; transport → везти/возить; lead → вести/водить." },
          branches: [
            { id: "a1b1", label: { es: "a pie (идти/ходить)", en: "on foot (идти/ходить)" }, leadsTo: { es: "→ paso 2", en: "→ step 2" } },
            { id: "a1b2", label: { es: "en vehículo (ехать/ездить)", en: "by vehicle (ехать/ездить)" }, leadsTo: { es: "→ paso 2", en: "→ step 2" } },
            { id: "a1b3", label: { es: "volar/nadar/llevar", en: "fly/swim/carry" }, leadsTo: { es: "→ paso 2 (misma lógica)", en: "→ step 2" } },
          ],
          validation: { es: "✓ El medio determina la raíz; se conserva en todas las formas (base y prefijada).", en: "✓ The means determines the root; conserved in all forms." },
        },
        {
          id: "a2", num: 2,
          question: { es: "¿Una dirección en progreso (I) o ida-vuelta/varias/habilidad (II)?", en: "One direction in progress (I) or round-trip/various/ability (II)?" },
          guidance: { es: "I grupo (однонаправленный): va ahora en una dirección, o intención futura, o repetido unidireccional, o con info paralela (velocidad/duración/acción simult.). II grupo (разнонаправленный): ida-vuelta (= был en pasado), rutina ida-vuelta, dispersión, habilidad, o nombre genérico.", en: "I group: going now in one direction, or intention, or repeated unidirectional, or with parallel info. II group: round-trip (= был in past), round-trip routine, scattering, ability, or generic." },
          branches: [
            { id: "a2b1", label: { es: "una dirección, en progreso (I)", en: "one direction, in progress (I)" }, leadsTo: { es: "→ paso 3 (base I, sin prefijo)", en: "→ step 3 (base I)" } },
            { id: "a2b2", label: { es: "ida-vuelta/habilidad/disperso (II)", en: "round-trip/ability/scattered (II)" }, leadsTo: { es: "→ paso 3 (base II, sin prefijo)", en: "→ step 3 (base II)" } },
          ],
          validation: { es: "✓ Ambas son НСВ; la oposición es direccionalidad, no aspecto.", en: "✓ Both are imperfective; opposition is directionality, not aspect." },
        },
        {
          id: "a3", num: 3,
          question: { es: "¿Hace falta un matiz direccional concreto (llegar, salir, entrar, cruzar...)?", en: "Is a concrete directional nuance needed (arrive, exit, enter, cross...)?" },
          guidance: { es: "Si NO hace falta matiz direccional (movimiento simple sin fase): base sin prefijo (идёт/ходит). Si hace falta matiz (llegar, salir, entrar, cruzar, acercarse, apartarse, rodear, pasar, alcanzar, irse, empezar, entrar de paso): añade приставка (paso 4).", en: "If NO directional nuance needed: base without prefix. If nuance needed (arrive, exit, enter, cross, approach, move away, go around, pass, reach, leave, start, drop in): add prefix (step 4)." },
          branches: [
            { id: "a3b1", label: { es: "sin matiz direccional", en: "no directional nuance" }, leadsTo: { es: "→ base sin prefijo (идёт/ходит)", en: "→ base without prefix" } },
            { id: "a3b2", label: { es: "con matiz direccional", en: "with directional nuance" }, leadsTo: { es: "→ paso 4: elegir приставка", en: "→ step 4: choose prefix" } },
          ],
          validation: { es: "✓ Sin prefijo = base НСВ (идёт unidireccional / ходит indeterminado).", en: "✓ No prefix = base imperfective." },
        },
        {
          id: "a4", num: 4,
          question: { es: "¿Cuál de las 12 приставок? (по-/при-/у-/вы-/в-/до-/про-/об-/под-/от-/пере-/за-)", en: "Which of the 12 prefixes?" },
          guidance: { es: "по-=inicio; при-=llegada; у-=partida; вы-=salir fuera (из+Р.2); в-/во-=entrar (в+В.4); до-=alcanzar (до+Р.2); про-=pasar; об-=rodear; под-=acercarse (к+Д.3); от-=apartarse (от+Р.2); пере-=cruzar (через+В.4); за-=entrar de paso (в+В.4).", en: "по-=start; при-=arrival; у-=departure; вы-=exit; в-/во-=enter; до-=reach; про-=pass; об-=go around; под-=approach; от-=move away; пере-=cross; за-=drop in." },
          branches: [
            { id: "a4b1", label: { es: "по- (inicio, solo СВ)", en: "по- (start, perfective only)" }, leadsTo: { es: "→ пойти/поехать (СВ, sin НСВ)", en: "→ пойти (perfective, no imperfective)" } },
            { id: "a4b2", label: { es: "при-/у-/вы-/в-/до-/про-/об-/под-/от-/пере-/за-", en: "other 11 prefixes" }, leadsTo: { es: "→ paso 5: СВ o НСВ", en: "→ step 5: perfective or imperfective" } },
          ],
          validation: { es: "✓ La приставка determina el complemento preposicional (из+Р.2, в+В.4, к+Д.3, до+Р.2, от+Р.2).", en: "✓ The prefix determines the prepositional complement." },
        },
        {
          id: "a5", num: 5,
          question: { es: "¿Evento único completado (СВ sobre I) o repetición/proceso (НСВ sobre II)?", en: "Single completed event (perfective on I) or repetition/process (imperfective on II)?" },
          guidance: { es: "СВ = приставка + I grupo (прийти, приехать, вышел) — evento único, una vez. НСВ = приставка + II grupo (приходить, приезжать, выходить) — repetición o proceso direccional. Excepción: пойти (по-+I) solo СВ.", en: "Perfective = prefix + I group (прийти, приехать) — single event. Imperfective = prefix + II group (приходить, приезжать) — repetition/process. Exception: пойти (по-+I) perfective only." },
          branches: [
            { id: "a5b1", label: { es: "evento único (СВ)", en: "single event (perfective)" }, leadsTo: { es: "→ приставка + I grupo: пришёл, приехал, вышел", en: "→ prefix + I group: пришёл" } },
            { id: "a5b2", label: { es: "repetición/proceso (НСВ)", en: "repetition/process (imperfective)" }, leadsTo: { es: "→ приставка + II grupo: приходил, приезжал, выходил", en: "→ prefix + II group: приходил" } },
          ],
          validation: { es: "✓ СВ = base I; НСВ = base II. La raíz (medio) se conserva en ambas.", en: "✓ Perfective = base I; imperfective = base II." },
        },
      ],
    },
    buildChains: [
      {
        id: "bc1",
        title: { es: "Básico: movimiento ahora — base I grupo (unidireccional en progreso)", en: "Basic: movement now — base I group (unidirectional in progress)" },
        level: "basic",
        steps: [
          { ru: "Опишите, что делает Антон сейчас.", es: "Describe lo que hace Antón ahora.", en: "Describe what Anton is doing now." },
          { ru: "Medio: a pie → raíz идти (I) / ходить (II).", es: "Medio: a pie → raíz идти/ходить.", en: "Means: on foot → root идти/ходить." },
          { ru: "Direccionalidad: una dirección, en progreso (ahora) → I grupo «идёт».", es: "Direccionalidad: una dirección, en progreso (ahora) → I grupo «идёт».", en: "Directionality: one direction, in progress → I group «идёт»." },
          { ru: "Sin matiz direccional concreto (no es llegar/salir/entrar) → base sin prefijo.", es: "Sin matiz direccional concreto → base sin prefijo.", en: "No concrete directional nuance → base without prefix." },
          { ru: "→ Антон идёт в университет. (base I, НСВ, presente, unidireccional)", es: "→ Antón va (ahora, a pie) a la universidad. (base I, imperfectivo, presente, unidireccional)", en: "→ Anton is going (on foot) to the university." },
        ],
        coloredExample: [
          { role: "noun", ru: "Антон", gloss: { es: "Antón (sujeto)", en: "Anton (subject)" } },
          { role: "verb", ru: "идёт", gloss: { es: "va (I grupo, presente, una dirección)", en: "is going (I group, present, one direction)" } },
          { role: "noun", ru: "в университет", gloss: { es: "a la universidad (куда? В.4)", en: "to the university (В.4)" } },
        ],
        coloredExampleGloss: { es: "Antón va a la universidad.", en: "Anton is going to the university." },
      },
      {
        id: "bc2",
        title: { es: "Medio: rutina ida-vuelta + pasado ida-vuelta — base II grupo", en: "Medium: round-trip routine + past round-trip — base II group" },
        level: "medium",
        steps: [
          { ru: "Скажите, что вы делаете каждый день и что делали вчера.", es: "Di lo que haces cada día y lo que hiciste ayer.", en: "Say what you do every day and what you did yesterday." },
          { ru: "Medio: a pie → raíz ходить (II). Direccionalidad: ida-vuelta (rutina) → II grupo.", es: "Medio: a pie → raíz ходить (II). Direccionalidad: ida-vuelta (rutina) → II grupo.", en: "Means: on foot → ходить (II). Directionality: round-trip → II group." },
          { ru: "Rutina ida-vuelta (presente): каждый день хожу в бассейн.", es: "Rutina ida-vuelta (presente): cada día voy (ida-vuelta) a la piscina.", en: "Round-trip routine (present): every day I go to the pool." },
          { ru: "Ida-vuelta única (pasado = был): вчера ходил на концерт (= был на концерте).", es: "Ida-vuelta única (pasado = estuvo): ayer fui (ida-vuelta) al concierto (= estuve).", en: "Single round-trip (past = was): yesterday I went to the concert (= was)." },
          { ru: "→ Каждый день я хожу в бассейн, а вчера ходил на концерт. (base II, НСВ, ida-vuelta)", es: "→ Cada día voy (ida-vuelta) a la piscina, y ayer fui (ida-vuelta) al concierto. (base II, imperfectivo, ida-vuelta)", en: "→ Every day I go to the pool, and yesterday I went to the concert." },
        ],
        coloredExample: [
          { role: "noun", ru: "Вчера", gloss: { es: "ayer (marcador temporal)", en: "yesterday (time marker)" } },
          { role: "noun", ru: "я", gloss: { es: "yo (sujeto)", en: "I (subject)" } },
          { role: "verb", ru: "ходил", gloss: { es: "fui (II grupo, pasado, ida-vuelta = estuvo)", en: "went (II group, past, round-trip = was)" } },
          { role: "noun", ru: "на концерт", gloss: { es: "al concierto (куда? В.4)", en: "to the concert (В.4)" } },
        ],
        coloredExampleGloss: { es: "ayer fui (ida y vuelta) al concierto (= estuve).", en: "yesterday I went (round-trip) to the concert (= was)." },
      },
      {
        id: "bc3",
        title: { es: "Avanzado: la historia de Игорь — secuencia de СВ prefijados (22 verbos)", en: "Advanced: the Игорь story — sequence of prefixed perfective verbs" },
        level: "advanced",
        steps: [
          { ru: "Игорь вышел из дома. (вы- + из+Р.2: salir de dentro a fuera)", es: "Igor salió de casa. (вы- = salir fuera, «из дома» Р.2)", en: "Igor left home." },
          { ru: "И пошёл на остановку, подошёл к ней. (по- inicio + под- к+Д.3 acercarse)", es: "Y se dirigió a la parada, se acercó a ella. (по- = inicio, под- = acercarse, «к ней» Д.3)", en: "And headed for the stop, approached it." },
          { ru: "Автобус подъехал, Игорь вошёл в него и проехал три остановки. (под- + в- в+В.4 + про-)", es: "El autobús se acercó, Igor entró en él y pasó tres paradas. (под- = acercarse [vehículo], в- = entrar, про- = pasar)", en: "The bus pulled up, Igor got on and passed three stops." },
          { ru: "Вышел, дошёл до магазина, вошёл, прошёл один зал, обошёл весь зал. (вы- + до- до+Р.2 + в- + про- + об-)", es: "Bajó, llegó hasta la tienda, entró, atravesó una sala, rodeó toda la sala. (вы-, до- = alcanzar, в- = entrar, про- = atravesar, об- = rodear)", en: "Got off, reached the store, entered, passed through one hall, went around the whole hall." },
          { ru: "Подошёл к продавцу, отошёл, подошёл к кассе, ушёл. (под- к+Д.3 + от- от+Р.2 + под- + у-)", es: "Se acercó al dependiente, se apartó, se acercó a la caja, se fue. (под-, от- = apartarse, под-, у- = irse)", en: "Approached the clerk, stepped away, approached the checkout, left." },
          { ru: "Зашёл в кафе, вышел, перешёл улицу, поехал домой, приехал. (за- в+В.4 + вы- + пере- + по- + при-)", es: "Entró en un café de paso, salió, cruzó la calle, se fue en vehículo a casa, llegó. (за- = entrar de paso, вы-, пере- = cruzar, по- = inicio, при- = llegada)", en: "Dropped into a café, came out, crossed the street, drove home, arrived." },
        ],
        coloredExample: [
          { role: "noun", ru: "Игорь", gloss: { es: "Igor (sujeto de toda la secuencia)", en: "Igor (subject)" } },
          { role: "verb", ru: "вышел из дома, пошёл, подошёл, вошёл, проехал, вышел, дошёл, вошёл, прошёл, обошёл, подошёл, отошёл, ушёл, зашёл, вышел, перешёл, поехал, приехал", gloss: { es: "salió, se dirigió, se acercó, entró, pasó, bajó, llegó, entró, atravesó, rodeó, se acercó, se apartó, se fue, entró de paso, salió, cruzó, se fue, llegó (18 СВ prefijados en secuencia)", en: "left, headed, approached, entered, passed, got off, reached, entered, passed, went around, approached, stepped away, left, dropped in, came out, crossed, drove, arrived" } },
          { role: "noun", ru: "домой", gloss: { es: "a casa (destino, куда? В.4)", en: "home (destination В.4)" } },
        ],
        coloredExampleGloss: { es: "Igor salió de casa, [...] y al final llegó a casa.", en: "Igor left home, [...] and finally arrived home." },
      },
    ],
  },

  // ---------- 4. EJERCICIOS (bloques temáticos mixtos) ----------
  exercises: {
    themes: [
      {
        id: "ex-bare-pairs",
        title: { es: "Глаголы движения sin prefijo: elección I/II grupo (las 8 parejas)", en: "Motion verbs without prefix: I/II group choice (the 8 pairs)" },
        desc: { es: "I=unidireccional en progreso; II=ida-vuelta/habilidad/disperso. 5 intransitivas + 3 transitivas.", en: "I=unidirectional in progress; II=round-trip/ability/scattered." },
        items: [
          {
            kind: "choice", id: "ex-bp-c1",
            context: { es: "«Antón va (ahora, a pie) a la universidad» — una dirección, en progreso.", en: "«Anton is going (now, on foot) to the university» — one direction, in progress." },
            sentenceRu: "Антон ___ в университет (сейчас).",
            sentence: { es: "Antón ___ a la universidad (ahora).", en: "Anton ___ to the university (now)." },
            options: ["идёт", "ходит", "пойдёт", "ходил"],
            answer: "идёт",
            explanation: { es: "Una dirección, en progreso (ahora) → I grupo: «идёт».", en: "One direction, in progress → I group: «идёт»." },
          },
          {
            kind: "choice", id: "ex-bp-c2",
            context: { es: "«Cada día Antón hace el recorrido ida-vuelta a la universidad» — rutina ida-vuelta.", en: "«Every day Anton makes the round-trip to the university» — round-trip routine." },
            sentenceRu: "Каждый день Антон ___ в университет.",
            sentence: { es: "Cada día Antón ___ a la universidad.", en: "Every day Anton ___ to the university." },
            options: ["ходит", "идёт", "ходил", "пойдёт"],
            answer: "ходит",
            explanation: { es: "Rutina ida-vuelta → II grupo: «ходит» (cada día, va y vuelve).", en: "Round-trip routine → II group: «ходит»." },
          },
          {
            kind: "fill", id: "ex-bp-f1",
            ruTemplate: "Вчера друзья ___ на концерт (= были на концерте). (a pie, ida-vuelta pasado)",
            answer: "ходили",
            hint: { es: "Ida-vuelta única en pasado (= были) → II grupo: «ходили».", en: "Single round-trip past (= were) → II group: «ходили»." },
            options: ["ходили", "шли", "идут", "ходят"],
          },
          {
            kind: "choice", id: "ex-bp-c3",
            context: { es: "Pareja transitiva: «Papá lleva (de la mano, ahora) al niño al zoo».", en: "Transitive pair: «Dad is leading the child to the zoo»." },
            sentenceRu: "Папа ___ ребёнка в зоопарк. (de la mano, ahora)",
            sentence: { es: "Papá ___ al niño al zoo.", en: "Dad ___ the child to the zoo." },
            options: ["ведёт", "везёт", "водит", "возит"],
            answer: "ведёт",
            explanation: { es: "Conducir/llevar de la mano a persona (una dirección, ahora) → I grupo «ведёт» (+кого? В.4 «ребёнка»). «везёт» sería en vehículo.", en: "Lead a person by the hand (one direction, now) → I group «ведёт». «везёт» would be by vehicle." },
          },
          {
            kind: "fill", id: "ex-bp-f2",
            ruTemplate: "Семья ___ на машине вещи на дачу. (transportar en vehículo, una dirección)",
            answer: "везёт",
            hint: { es: "Transportar en vehículo (una dirección, ahora) → I grupo «везёт» (+что? В.4 «вещи»). «несёт» sería en mano caminando.", en: "Transport by vehicle → I group «везёт». «несёт» would be by hand." },
            options: ["везёт", "несёт", "возит", "ведёт"],
          },
          {
            kind: "error", id: "ex-bp-e1",
            sentenceRu: "Каждый день Антон идёт в университет и ходит обратно.",
            errorWord: "идёт в университет",
            fixWord: "ходит в университет",
            explanation: { es: "La rutina diaria ida-vuelta se expresa con II grupo «ходит» (no con I grupo «идёт» + «ходит обратно»). El ruso usa un solo verbo II grupo para el recorrido completo.", en: "Daily round-trip routine is expressed with II group «ходит» (not I group «идёт» + «ходит обратно»)." },
          },
          {
            kind: "translate", id: "ex-bp-t1",
            es: "El niño ya sabe caminar.",
            answer: "Ребёнок уже ходит.",
            accept: ["ребёнок уже ходит", "ребёнок уже ходит."],
            hint: { es: "Habilidad (saber hacer el movimiento) → II grupo «ходит» (= умеет ходить).", en: "Ability → II group «ходит» (= can walk)." },
          },
        ],
      },
      {
        id: "ex-i-group",
        title: { es: "I группа: unidireccional, repetido unidireccional, намерение", en: "I group: unidirectional, repeated unidirectional, intention" },
        desc: { es: "Movimiento en una dirección en progreso; con info paralela (velocidad/duración); intención futura (presente = querer ir).", en: "Movement in one direction in progress; parallel info; future intention." },
        items: [
          {
            kind: "choice", id: "ex-ig-c1",
            context: { es: "«Esta noche vamos al teatro (= queremos ir)» — intención futura, presente.", en: "«Tonight we go to the theater (= want to go)» — intention." },
            sentenceRu: "Сегодня вечером мы ___ в театр (= хотим пойти).",
            sentence: { es: "Esta noche ___ al teatro (= queremos ir).", en: "Tonight we ___ to the theater (= want to go)." },
            options: ["идём", "пойдём", "будем идти", "ходим"],
            answer: "идём",
            explanation: { es: "Intención futura decidida = presente del I grupo: «идём» (= хотим пойти). «пойдём» sería propuesta de iniciar ahora.", en: "Decided future intention = present of I group: «идём». «пойдём» would be a proposal to start." },
          },
          {
            kind: "fill", id: "ex-ig-f1",
            ruTemplate: "Поезд ___ со скоростью 60 км/час. (velocidad, I grupo)",
            answer: "идёт",
            hint: { es: "Velocidad = movimiento unidireccional en progreso → I grupo: «идёт со скоростью».", en: "Speed = unidirectional in progress → I group: «идёт»." },
            options: ["идёт", "ходит", "ездит", "пойдёт"],
          },
          {
            kind: "choice", id: "ex-ig-c2",
            context: { es: "«Sergéi iba a pie al instituto (durante) 10 minutos y pensaba» — duración + acción simultánea.", en: "«Sergei was going on foot to the institute 10 minutes and thinking» — duration + simultaneous." },
            sentenceRu: "Сергей ___ в институт 10 минут и думал об экзаменах.",
            sentence: { es: "Sergéi ___ al instituto 10 minutos y pensaba en los exámenes.", en: "Sergei ___ to the institute 10 minutes and thought about exams." },
            options: ["шёл", "ходил", "идёт", "ехал"],
            answer: "шёл",
            explanation: { es: "Duración del trayecto único + acción simultánea → I grupo pasado: «шёл». «ходил» (II) no admite duración así.", en: "Duration of single trip + simultaneous action → I group past: «шёл»." },
          },
          {
            kind: "fill", id: "ex-ig-f2",
            ruTemplate: "Каждое утро студенты ___ в университет. (repetido unidireccional, I grupo, en vehículo)",
            answer: "едут",
            hint: { es: "Rutina unidireccional (cada mañana, en una dirección, en vehículo) → I grupo: «едут».", en: "Unidirectional routine → I group: «едут»." },
            options: ["едут", "ездят", "идут", "поедут"],
          },
          {
            kind: "choice", id: "ex-ig-c3",
            context: { es: "«Cuando Sergéi iba al instituto, se encontró a un amigo» — subordinada temporal.", en: "«When Sergei was going to the institute, he met a friend» — temporal subordinate." },
            sentenceRu: "Когда Сергей ___ в институт, он встретил друга.",
            sentence: { es: "Cuando Sergéi ___ al instituto, se encontró a un amigo.", en: "When Sergei ___ to the institute, he met a friend." },
            options: ["шёл", "ходил", "идёт", "походил"],
            answer: "шёл",
            explanation: { es: "Subordinada temporal con acción simultánea en el trayecto → I grupo pasado: «шёл» (iba en una dirección).", en: "Temporal subordinate with simultaneous action → I group past: «шёл»." },
          },
          {
            kind: "error", id: "ex-ig-e1",
            sentenceRu: "Сегодня мы пойдём в театр (= хотим пойти, решили пойти).",
            errorWord: "пойдём",
            fixWord: "идём",
            explanation: { es: "La intención futura decidida se expresa con el PRESENTE del I grupo «идём» (= хотим пойти). «пойдём» (СВ) es una propuesta de iniciar ahora, no la afirmación de un plan decidido.", en: "Decided future intention = PRESENT of I group «идём». «пойдём» (perfective) is a proposal to start now." },
          },
          {
            kind: "translate", id: "ex-ig-t1",
            es: "El avión vuela a 800 km/h.",
            answer: "Самолёт летит со скоростью 800 км/час.",
            accept: ["самолёт летит со скоростью 800 км/час", "самолёт летит со скоростью 800 км/час."],
            hint: { es: "Velocidad = I grupo «летит» (unidireccional en progreso); «со скоростью».", en: "Speed = I group «летит»; «со скоростью»." },
          },
        ],
      },
      {
        id: "ex-ii-group",
        title: { es: "II группа: ida-vuelta, repetido, disperso, habilidad, general", en: "II group: round-trip, repeated, scattered, ability, general" },
        desc: { es: "5 usos del indeterminado: ida-vuelta única (= был), rutina, disperso (по+Д.3), habilidad, general.", en: "5 uses of indeterminate: single round-trip (= был), routine, scattered, ability, general." },
        items: [
          {
            kind: "choice", id: "ex-iig-c1",
            context: { es: "«En verano Oleg fue al mar (y volvió = estuvo)» — ida-vuelta única, pasado.", en: "«In summer Oleg went to the sea (and returned = was)»." },
            sentenceRu: "Летом Олег ___ на море (= был на море).",
            sentence: { es: "En verano Oleg ___ al mar (= estuvo).", en: "In summer Oleg ___ to the sea (= was)." },
            options: ["ездил", "ехал", "едет", "поедет"],
            answer: "ездил",
            explanation: { es: "Ida-vuelta única en pasado (= был) → II grupo: «ездил» (en vehículo). «ехал» sería una dirección (sin haber vuelto).", en: "Single round-trip past (= was) → II group: «ездил». «ехал» would be one direction." },
          },
          {
            kind: "fill", id: "ex-iig-f1",
            ruTemplate: "Дети ___ по парку. (dispersión, varias direcciones)",
            answer: "бегают",
            hint: { es: "Dispersión (varias direcciones, «по+Д.3») → II grupo: «бегают по парку».", en: "Scattering → II group: «бегают»." },
            options: ["бегают", "бегут", "бежали", "побегут"],
          },
          {
            kind: "choice", id: "ex-iig-c2",
            context: { es: "«El niño ya sabe caminar» — habilidad.", en: "«The child can already walk» — ability." },
            sentenceRu: "Ребёнок уже ___ (= умеет ходить).",
            sentence: { es: "El niño ya ___ (= sabe caminar).", en: "The child already ___ (= can walk)." },
            options: ["ходит", "идёт", "пойдёт", "ходил"],
            answer: "ходит",
            explanation: { es: "Habilidad (saber hacer el movimiento) → II grupo: «ходит» (= умеет ходить).", en: "Ability → II group: «ходит»." },
          },
          {
            kind: "fill", id: "ex-iig-f2",
            ruTemplate: "Каждую субботу друзья ___ за город. (rutina ida-vuelta, en vehículo)",
            answer: "ездят",
            hint: { es: "Rutina ida-vuelta (cada sábado, en vehículo) → II grupo: «ездят».", en: "Round-trip routine → II group: «ездят»." },
            options: ["ездят", "едут", "ездил", "поедут"],
          },
          {
            kind: "choice", id: "ex-iig-c3",
            context: { es: "Generalización: «Las personas caminan, los pájaros vuelan, los peces nadan».", en: "Generalization: «People walk, birds fly, fish swim»." },
            sentenceRu: "Люди ___, птицы летают, рыбы ___.",
            sentence: { es: "Las personas ___, los pájaros vuelan, los peces ___.", en: "People ___, birds fly, fish ___." },
            options: ["ходят / плавают", "идут / плывут", "пойдут / поплывут", "ходили / плавали"],
            answer: "ходят / плавают",
            explanation: { es: "Nombre genérico de la clase de movimiento (por especie) → II grupo: «ходят, летают, плавают».", en: "Generic name of movement class → II group." },
          },
          {
            kind: "error", id: "ex-iig-e1",
            sentenceRu: "Вчера Олег ездил на море в одну сторону.",
            errorWord: "ездил на море в одну сторону",
            fixWord: "ехал на море",
            explanation: { es: "Si el movimiento es en una sola dirección (sin volver), es I grupo «ехал», no II grupo «ездил». «ездил» implica ida-vuelta (= был).", en: "If movement is one direction (no return), it is I group «ехал», not II group «ездил»." },
          },
          {
            kind: "translate", id: "ex-iig-t1",
            es: "A Antón le gusta ir a pie y en coche, pero no le gusta volar en avión.",
            answer: "Антон любит ходить пешком и ездить на машине, но не любит летать на самолёте.",
            accept: ["антон любит ходить пешком и ездить на машине, но не любит летать на самолёте"],
            hint: { es: "Nombre genérico (preferencia sobre la clase de movimiento) → II grupo: «ходить, ездить, летать».", en: "Generic name → II group: «ходить, ездить, летать»." },
          },
        ],
      },
      {
        id: "ex-prefix-rule",
        title: { es: "Приставки: I+pref=СВ, II+pref=НСВ; pareja aspectual", en: "Prefixes: I+pref=perfective, II+pref=imperfective; aspectual pair" },
        desc: { es: "Таблица 3: приставка sobre I → СВ (прийти); sobre II → НСВ (приходить). Parejas aspectuales.", en: "Table 3: prefix on I → perfective; on II → imperfective." },
        items: [
          {
            kind: "choice", id: "ex-pr-c1",
            context: { es: "Aspecto de «приехать»: ¿СВ o НСВ? Base I grupo (ехать).", en: "Aspect of «приехать»: perfective or imperfective?" },
            sentenceRu: "приехать — это ___. (base: ехать I группа)",
            sentence: { es: "«приехать» es ___.", en: "«приехать» is ___." },
            options: ["СВ (base I группа ехать)", "НСВ (base II группа ездить)", "ambos", "ninguno"],
            answer: "СВ (base I группа ехать)",
            explanation: { es: "приставка + I grupo (ехать) = СВ: «приехать» = haber llegado en vehículo.", en: "prefix + I group = perfective: «приехать»." },
          },
          {
            kind: "fill", id: "ex-pr-f1",
            ruTemplate: "выйти (СВ) / ___ (НСВ, base ходить II). (pareja aspectual de salir)",
            answer: "выходить",
            hint: { es: "Pareja НСВ de «выйти»: приставка «вы-» + II grupo «ходить» = «выходить».", en: "Imperfective pair of «выйти»: вы- + ходить = выходить." },
            options: ["выходить", "выезжать", "выйдить", "выходит"],
          },
          {
            kind: "choice", id: "ex-pr-c2",
            context: { es: "Pareja НСВ de «привезти» (traer en vehículo, СВ):", en: "Imperfective pair of «привезти»:" },
            sentenceRu: "привезти (СВ) / ___ (НСВ)",
            sentence: { es: "«привезти» (СВ) / ___ (НСВ)", en: "«привезти» (perfective) / ___ (imperfective)" },
            options: ["привозить", "привезать", "привозит", "привезти"],
            answer: "привозить",
            explanation: { es: "Pareja НСВ: «при-» + II grupo «возить» (base возить, no везти) = «привозить».", en: "Imperfective pair: при- + возить (II) = привозить." },
          },
          {
            kind: "fill", id: "ex-pr-f2",
            ruTemplate: "Я всегда ___ вовремя. (прийти, НСВ, solía llegar a pie)",
            answer: "приходил",
            hint: { es: "Repetición/proceso (НСВ) → приставка sobre II grupo: «при-» + «ходить» = «приходил».", en: "Repetition (imperfective) → prefix on II group: «приходил»." },
            options: ["приходил", "пришёл", "приходит", "приезжал"],
          },
          {
            kind: "choice", id: "ex-pr-c3",
            context: { es: "«пойти» (по- + идти = inicio): ¿tiene pareja НСВ regular?", en: "«пойти» (start): does it have a regular imperfective pair?" },
            sentenceRu: "пойти (СВ) / ___ (НСВ)",
            sentence: { es: "«пойти» (СВ) / ___ (НСВ)", en: "«пойти» (perfective) / ___ (imperfective)" },
            options: ["—", "походить", "поезжать", "поехать"],
            answer: "—",
            explanation: { es: "EXCEPCIÓN: «пойти» (inicio, по-+идти) NO tiene НСВ regular. El proceso se expresa con «идти» (base): «пошёл и шёл 20 минут».", en: "EXCEPTION: «пойти» has no regular imperfective. The process uses «идти»." },
          },
          {
            kind: "error", id: "ex-pr-e1",
            sentenceRu: "Вчера я приходил домой вовремя (una vez, СВ).",
            errorWord: "приходил",
            fixWord: "пришёл",
            explanation: { es: "Si es un evento único completado (una vez, ayer), es СВ «пришёл» (base I). «приходил» (base II) sería НСВ (repetición/habitual).", en: "If a single completed event, use perfective «пришёл». «приходил» is imperfective (repetition)." },
          },
          {
            kind: "translate", id: "ex-pr-t1",
            es: "Cada día el dependiente se acercaba a la caja a las nueve.",
            answer: "Каждый день продавец подходил к кассе в девять часов.",
            accept: ["каждый день продавец подходил к кассе в девять часов"],
            hint: { es: "Repetición (НСВ) + приставка «под-» (acercarse) → base II «ходить»: «подходил» (+к+Д.3 «к кассе»)", en: "Repetition + prefix под- → base II: «подходил»." },
          },
        ],
      },
      {
        id: "ex-prefix-meaning",
        title: { es: "Las 12 приставок: significados espaciales (historia de Игорь)", en: "The 12 prefixes: spatial meanings (Игорь story)" },
        desc: { es: "по-/при-/у-/вы-/в-/до-/про-/об-/под-/от-/пере-/за-: matiz direccional fijo + complemento preposicional.", en: "12 prefixes: fixed directional nuance + prepositional complement." },
        items: [
          {
            kind: "choice", id: "ex-pm-c1",
            context: { es: "«Игорь salió de casa» — приставка вы- (salir de dentro a fuera). Complemento:", en: "«Игорь left home» — prefix вы-. Complement:" },
            sentenceRu: "Игорь вышел ___ дома.",
            sentence: { es: "Igor salió ___ casa.", en: "Igor left ___ home." },
            options: ["из", "в", "к", "от"],
            answer: "из",
            explanation: { es: "«выйти» (вы-) = salir de dentro a fuera, con «из + Р.(2)»: «из дома».", en: "«выйти» (вы-) = exit, with «из + genitive(2)»." },
          },
          {
            kind: "choice", id: "ex-pm-c2",
            context: { es: "«Игорь entró en el autobús» — приставка в- (entrar). Complemento:", en: "«Игорь entered the bus» — prefix в-. Complement:" },
            sentenceRu: "Игорь вошёл ___ автобус.",
            sentence: { es: "Igor entró ___ el autobús.", en: "Igor entered ___ the bus." },
            options: ["в", "из", "к", "на"],
            answer: "в",
            explanation: { es: "«войти» (в-/во-) = entrar de fuera a dentro, con «в + В.(4)»: «в автобус».", en: "«войти» (в-) = enter, with «в + accusative (4)»." },
          },
          {
            kind: "fill", id: "ex-pm-f1",
            ruTemplate: "Игорь ___ к остановке автобуса. (acercarse a pie, под-)",
            answer: "подошёл",
            hint: { es: "«под-» = acercarse a pie → «подошёл» (+к+Д.3 «к остановке»); СВ (base I идти).", en: "«под-» = approach → «подошёл» (+к+dative 3)." },
            options: ["подошёл", "подъехал", "отошёл", "пришёл"],
          },
          {
            kind: "fill", id: "ex-pm-f2",
            ruTemplate: "Игорь ___ улицу и поехал домой. (cruzar, пере-)",
            answer: "перешёл",
            hint: { es: "«пере-» = cruzar al otro lado → «перешёл улицу» (a pie); «переехал» sería en vehículo.", en: "«пере-» = cross → «перешёл»." },
            options: ["перешёл", "прошёл", "обошёл", "переехал"],
          },
          {
            kind: "choice", id: "ex-pm-c3",
            context: { es: "Приставка que significa «rodear / dar la vuelta»:", en: "Prefix meaning «go around»:" },
            sentenceRu: "Игорь ___ весь зал. (rodear)",
            sentence: { es: "Igor ___ toda la sala.", en: "Igor ___ the whole hall." },
            options: ["обошёл", "прошёл", "подошёл", "отошёл"],
            answer: "обошёл",
            explanation: { es: "«об-» = rodear → «обошёл весь зал» (dio la vuelta a la sala).", en: "«об-» = go around → «обошёл»." },
          },
          {
            kind: "error", id: "ex-pm-e1",
            sentenceRu: "Игорь зашёл из кафе и выпил кофе.",
            errorWord: "зашёл из кафе",
            fixWord: "зашёл в кафе",
            explanation: { es: "«зайти» (за- = entrar de paso) rige «в + В.(4)»: «зашёл в кафе» (entró en el café). «из кафе» iría con «вышел из кафе» (вы- = salir).", en: "«зайти» (за-) takes «в + accusative (4)»: «зашёл в кафе». «из кафе» goes with «вышел»." },
          },
          {
            kind: "translate", id: "ex-pm-t1",
            es: "Igor llegó a casa y por la noche le trajeron el ordenador.",
            answer: "Игорь приехал домой, и вечером привезли компьютер.",
            accept: ["игорь приехал домой, и вечером привезли компьютер", "игорь приехал домой и вечером привезли компьютер"],
            hint: { es: "«приехать» (при- = llegada en vehículo); «привезти» (при- = traer en vehículo, СВ).", en: "«приехать» (arrival); «привезти» (deliver by vehicle)." },
          },
        ],
      },
    ],
  },

  // ---------- 5. LESSON TEST (35 preguntas, respuesta libre por teclado) ----------
  lessonTest: {
    title: { es: "Test Урок 5 · Дорога в Россию 3 (сертификационный B2)", en: "Lesson 5 Test · Дорога в Россию 3 (certification B2)" },
    desc: {
      es: "35 preguntas de respuesta libre (teclado), ordenadas por dificultad. Modo focus: el resto del contenido se nubla. Al final, diagnóstico con puntaje y áreas a reforzar.",
      en: "35 free-answer questions (keyboard), ordered by difficulty. Focus mode: the rest of the content dims. At the end, a diagnosis with a score and areas to reinforce.",
    },
    questions: [
      // ═══════ 1‑12 · FÁCIL (parejas I/II base, transitivas, prefixed СВ básicos) ═══════
      { id: "t1", difficulty: "easy", category: "motion",
        prompt: { es: "I grupo, una dirección ahora: «Антон ___ в университет» (сейчас, a pie).", en: "I group, one direction now: «Антон ___ в университет» (now, on foot)." },
        answer: "идёт",
        trap: { es: "Una dirección, en progreso → I grupo «идёт». «ходит» sería rutina ida-vuelta.", en: "One direction, in progress → I group «идёт»." } },
      { id: "t2", difficulty: "easy", category: "motion",
        prompt: { es: "II grupo, rutina ida-vuelta (a pie): «Каждый день Антон ___ в университет».", en: "II group, round-trip routine (on foot): «Каждый день Антон ___ в университет»." },
        answer: "ходит",
        trap: { es: "Rutina ida-vuelta → II grupo «ходит» (cada día, va y vuelve).", en: "Round-trip routine → II group «ходит»." } },
      { id: "t3", difficulty: "easy", category: "motion",
        prompt: { es: "II grupo, ida-vuelta pasado (= был, a pie): «Вчера друзья ___ на концерт».", en: "II group, round-trip past (= were, on foot): «Вчера друзья ___ на концерт»." },
        answer: "ходили",
        trap: { es: "Ida-vuelta única en pasado (= были) → II grupo «ходили».", en: "Single round-trip past → II group «ходили»." } },
      { id: "t4", difficulty: "easy", category: "motion",
        prompt: { es: "I grupo + velocidad: «Поезд ___ со скоростью 60 км/час».", en: "I group + speed: «Поезд ___ со скоростью 60 км/час»." },
        answer: "идёт",
        trap: { es: "Velocidad = unidireccional en progreso → I grupo «идёт».", en: "Speed = I group «идёт»." } },
      { id: "t5", difficulty: "easy", category: "motion",
        prompt: { es: "I grupo, intención futura: «Сегодня мы ___ в театр (= хотим пойти)».", en: "I group, future intention: «Сегодня мы ___ в театр (= хотим пойти)»." },
        answer: "идём",
        trap: { es: "Intención = presente del I grupo «идём» (= хотим пойти). No «пойдём» (inicio СВ).", en: "Intention = present of I group «идём»." } },
      { id: "t6", difficulty: "easy", category: "motion",
        prompt: { es: "II grupo, dispersión: «Дети ___ по парку» (varias direcciones).", en: "II group, scattering: «Дети ___ по парку» (several directions)." },
        answer: "бегают",
        trap: { es: "Dispersión (по+Д.3) → II grupo «бегают». «бегут» sería una dirección.", en: "Scattering → II group «бегают»." } },
      { id: "t7", difficulty: "easy", category: "motion",
        prompt: { es: "II grupo, habilidad: «Ребёнок уже ___» (= умеет ходить).", en: "II group, ability: «Ребёнок уже ___» (= умеет ходить)." },
        answer: "ходит",
        trap: { es: "Habilidad → II grupo «ходит» (= умеет ходить).", en: "Ability → II group «ходит»." } },
      { id: "t8", difficulty: "easy", category: "motion",
        prompt: { es: "Pareja transitiva (conducir/llevar de la mano): «Папа ___ ребёнка в зоопарк» (ahora).", en: "Transitive pair (lead by hand): «Папа ___ ребёнка в зоопарк» (now)." },
        answer: "ведёт",
        trap: { es: "Llevar de la mano a persona (una dirección) → I grupo «ведёт» (+кого? В.4). «везёт» sería en vehículo.", en: "Lead a person → I group «ведёт»." } },
      { id: "t9", difficulty: "easy", category: "motion",
        prompt: { es: "Pareja transitiva (transportar en vehículo): «Семья ___ вещи на дачу на машине».", en: "Transitive pair (transport by vehicle): «Семья ___ вещи на дачу на машине»." },
        answer: "везёт",
        trap: { es: "Transportar en vehículo → I grupo «везёт» (+что? В.4 «вещи»). «несёт» sería en mano.", en: "Transport by vehicle → I group «везёт»." } },
      { id: "t10", difficulty: "easy", category: "motionpref",
        prompt: { es: "Prefixed СВ (salir de dentro a fuera): «Игорь ___ из дома».", en: "Prefixed perfective (exit): «Игорь ___ из дома»." },
        answer: "вышел",
        trap: { es: "«вы-» + идти СВ = «вышел» (salir, +из+Р.2 «из дома»).", en: "«вы-» + идти = «вышел»." } },
      { id: "t11", difficulty: "easy", category: "motionpref",
        prompt: { es: "Prefixed СВ (entrar de fuera a dentro): «Игорь ___ в автобус».", en: "Prefixed perfective (enter): «Игорь ___ в автобус»." },
        answer: "вошёл",
        trap: { es: "«в-/во-» + идти СВ = «вошёл» (entrar, +в+В.4 «в автобус»).", en: "«в-/во-» + идти = «вошёл»." } },
      { id: "t12", difficulty: "easy", category: "motionpref",
        prompt: { es: "Prefixed СВ (llegar en vehículo): «Игорь ___ домой».", en: "Prefixed perfective (arrive by vehicle): «Игорь ___ домой»." },
        answer: "приехал",
        trap: { es: "«при-» + ехать СВ = «приехал» (llegar en vehículo). «пришёл» sería a pie.", en: "«при-» + ехать = «приехал». «пришёл» would be on foot." } },

      // ═══════ 13‑24 · MEDIO (elección I/II, приставки meanings, pareja aspectual) ═══════
      { id: "t13", difficulty: "medium", category: "motion",
        prompt: { es: "Elección I/II: «Сейчас друзья ___ за город» (en vehículo, ahora).", en: "I/II choice: «сейчас друзья ___ за город» (by vehicle, now)." },
        answer: "едут",
        trap: { es: "Una dirección, en vehículo, ahora → I grupo «едут». «ездят» sería rutina ida-vuelta.", en: "One direction, now → I group «едут»." } },
      { id: "t14", difficulty: "medium", category: "motion",
        prompt: { es: "Elección I/II: «Каждое воскресенье друзья ___ за город» (rutina ida-vuelta, en vehículo).", en: "I/II choice: «Каждое воскресенье друзья ___ за город» (round-trip routine, by vehicle)." },
        answer: "ездят",
        trap: { es: "Rutina ida-vuelta → II grupo «ездят». «едут» sería unidireccional ahora.", en: "Round-trip routine → II group «ездят»." } },
      { id: "t15", difficulty: "medium", category: "motionpref",
        prompt: { es: "Приставка «acercarse a pie»: «Игорь ___ к остановке».", en: "Prefix «approach on foot»: «Игорь ___ к остановке»." },
        answer: "подошёл",
        trap: { es: "«под-» = acercarse → «подошёл» (+к+Д.3). «подъехал» sería en vehículo.", en: "«под-» = approach → «подошёл»." } },
      { id: "t16", difficulty: "medium", category: "motionpref",
        prompt: { es: "Приставка «alcanzar el destino»: «Игорь ___ до торгового центра».", en: "Prefix «reach destination»: «Игорь ___ до торгового центра»." },
        answer: "дошёл",
        trap: { es: "«до-» = alcanzar → «дошёл» (+до+Р.2 «до центра»).", en: "«до-» = reach → «дошёл»." } },
      { id: "t17", difficulty: "medium", category: "motionpref",
        prompt: { es: "Приставка «cruzar al otro lado»: «Игорь ___ улицу».", en: "Prefix «cross to other side»: «Игорь ___ улицу»." },
        answer: "перешёл",
        trap: { es: "«пере-» = cruzar → «перешёл улицу» (a pie). «переехал» sería en vehículo.", en: "«пере-» = cross → «перешёл»." } },
      { id: "t18", difficulty: "medium", category: "motionpref",
        prompt: { es: "Приставка «entrar de paso»: «Игорь ___ в кафе».", en: "Prefix «drop in»: «Игорь ___ в кафе»." },
        answer: "зашёл",
        trap: { es: "«за-» = entrar de paso → «зашёл в кафе» (visitó brevemente). «вошёл» sería entrar sin matiz de paso.", en: "«за-» = drop in → «зашёл»." } },
      { id: "t19", difficulty: "medium", category: "motionpref",
        prompt: { es: "Приставка «rodear»: «Игорь ___ весь зал».", en: "Prefix «go around»: «Игорь ___ весь зал»." },
        answer: "обошёл",
        trap: { es: "«об-» = rodear → «обошёл весь зал» (dio la vuelta). «прошёл» sería atravesar.", en: "«об-» = go around → «обошёл»." } },
      { id: "t20", difficulty: "medium", category: "motionpref",
        prompt: { es: "Приставка «pasar por»: «Игорь ___ три остановки» (en vehículo).", en: "Prefix «pass by»: «Игорь ___ три остановки» (by vehicle)." },
        answer: "проехал",
        trap: { es: "«про-» = pasar → «проехал три остановки» (en vehículo). «прошёл» sería a pie.", en: "«про-» = pass → «проехал»." } },
      { id: "t21", difficulty: "medium", category: "motionpref",
        prompt: { es: "Escribe el prefijo de «приехать» que expresa la llegada al destino (con guion): ___", en: "Write the prefix of «приехать» that expresses arrival at the destination (with a hyphen): ___" },
        answer: "при-",
        trap: { es: "«при-» = llegada al destino.", en: "«при-» = arrival." },
      accept: ["при"]
      },
      { id: "t22", difficulty: "medium", category: "motionpref",
        prompt: { es: "Escribe el prefijo de «выйти» que expresa salir de dentro a fuera (con guion): ___", en: "Write the prefix of «выйти» that expresses going out from inside (with a hyphen): ___" },
        answer: "вы-",
        trap: { es: "«вы-» = salir de dentro a fuera (con из+Р.2).", en: "«вы-» = exit (with из+genitive 2)." },
      accept: ["вы"]
      },
      { id: "t23", difficulty: "medium", category: "aspect",
        prompt: { es: "Pareja НСВ de «пришёл» (СВ, a pie): ___ (base II ходить).", en: "Imperfective pair of «пришёл» (perfective, on foot): ___ (base II ходить)." },
        answer: "приходить",
        trap: { es: "«при-» + II grupo «ходить» = «приходить» (НСВ). La приставка se conserva; cambia la raíz I→II.", en: "«при-» + ходить (II) = приходить." } },
      { id: "t24", difficulty: "medium", category: "aspect",
        prompt: { es: "Pareja НСВ de «ушёл» (СВ, irse a pie): ___ (base II ходить).", en: "Imperfective pair of «ушёл» (perfective, to leave on foot): ___ (base II ходить)." },
        answer: "уходить",
        trap: { es: "«у-» + II grupo «ходить» = «уходить» (НСВ, irse habitualmente).", en: "«у-» + ходить = уходить." } },

      // ═══════ 25‑35 · DIFÍCIL (info paralela, complementos prefijados, excepción пойти, 4 formas, síntesis) ═══════
      { id: "t25", difficulty: "hard", category: "motion",
        prompt: { es: "I grupo + duración (info paralela, a pie): «Сергей ___ в институт 10 минут».", en: "I group + duration (on foot): «Сергей ___ в институт 10 минут»." },
        answer: "шёл",
        trap: { es: "Duración del trayecto único → I grupo pasado «шёл». «ходил» (II) no admite duración así.", en: "Duration → I group «шёл»." } },
      { id: "t26", difficulty: "hard", category: "motion",
        prompt: { es: "I vs II (acción simultánea en el trayecto, a pie): «Вчера я ___ в университет и встретил друга».", en: "I vs II (simultaneous action, on foot): «Вчера я ___ в университет и встретил друга»." },
        answer: "шёл",
        trap: { es: "Acción simultánea en el trayecto único → I grupo «шёл» (iba y me encontré). «ходил» sería ida-vuelta (= estuvo, sin acción en el camino).", en: "Simultaneous action → I group «шёл»." } },
      { id: "t27", difficulty: "hard", category: "motionpref",
        prompt: { es: "Complemento de «вышел» (вы-): «вышел ___ автобуса» (salir de dentro).", en: "Complement of «вышел» (prefix): «вышел ___ автобуса» (to go out from inside)." },
        answer: "из",
        trap: { es: "«вы-» = salir de dentro a fuera, con «из + Р.(2)»: «из автобуса». «в» sería «вошёл».", en: "«вы-» takes «из + genitive(2)»." } },
      { id: "t28", difficulty: "hard", category: "motionpref",
        prompt: { es: "Complemento de «подошёл» (под-): «подошёл ___ остановке» (acercarse).", en: "Complement of «подошёл» (prefix): «подошёл ___ остановке» (to approach)." },
        answer: "к",
        trap: { es: "«под-» = acercarse, con «к + Д.(3)»: «к остановке». «от» sería «отошёл».", en: "«под-» takes «к + dative(3)»." } },
      { id: "t29", difficulty: "hard", category: "motionpref",
        prompt: { es: "Complemento de «дошёл»: «дошёл ___ магазина» (alcanzar).", en: "Complement of «дошёл»: «дошёл ___ магазина» (to reach)." },
        answer: "до",
        trap: { es: "«до-» = alcanzar, con «до + Р.(2)»: «до магазина».", en: "«до-» takes «до + genitive(2)»." } },
      { id: "t30", difficulty: "hard", category: "aspect",
        prompt: { es: "Excepción: «пойти» (по- + идти = inicio, СВ) — ¿tiene pareja НСВ regular? (responde: sí / no)", en: "Exception: does «пойти» have a regular imperfective pair? (answer: yes / no)" },
        answer: "no",
        trap: { es: "EXCEPCIÓN: «пойти» NO tiene НСВ regular. El proceso se expresa con «идти» (base): «пошёл и шёл 20 минут».", en: "EXCEPTION: no regular imperfective. Process uses «идти»." },
      accept: ["нет"]
      },
      { id: "t31", difficulty: "hard", category: "motionpref",
        prompt: { es: "Medio a pie vs vehículo: «пришёл» = a pie; «___» = en vehículo (llegar СВ).", en: "Means: «пришёл» on foot; «___» by vehicle (arrive, perfective)." },
        answer: "приехал",
        trap: { es: "«при-» + ехать (vehículo) = «приехал» (llegar en vehículo). «пришёл» es a pie (base идти).", en: "«при-» + ехать = «приехал»." } },
      { id: "t32", difficulty: "hard", category: "motionpref",
        prompt: { es: "Conjugación irregular: «прийти» — pasado masculino = ___ (supletismo ш-).", en: "Irregular conjugation: «прийти» — past masculine = ___ (stem in ш-)." },
        answer: "пришёл",
        trap: { es: "«прийти» conserva el supletismo de «идти»: pasado «пришёл/пришла/пришло/пришли» (raíz ш-).", en: "«прийти» keeps suppletive «пришёл»." } },
      { id: "t33", difficulty: "hard", category: "aspect",
        prompt: { es: "4 formas: «solía llegar puntual» (НСВ, repetido, a pie) → приставка + II = ___.", en: "4 forms: «used to arrive on time» (imperfective, repeated, on foot) → prefix + II = ___." },
        answer: "приходил",
        trap: { es: "Repetición direccional (НСВ) + a pie → приставка «при-» + II grupo «ходить» = «приходил». «пришёл» sería СВ (una vez).", en: "Repetition + on foot → при- + ходить = приходил." } },
      { id: "t34", difficulty: "hard", category: "aspect",
        prompt: { es: "Prefixed НСВ (rutina salir): «Каждый день он ___ из дома рано» (solía salir).", en: "Prefixed imperfective (routine exit): «Каждый день он ___ из дома рано» (used to go out)." },
        answer: "выходил",
        trap: { es: "Repetición + приставка «вы-» → base II «ходить»: «выходил» (НСВ, solía salir). «вышел» sería СВ (una vez).", en: "Repetition + вы- → base II: «выходил»." } },
      { id: "t35", difficulty: "hard", category: "motionpref",
        prompt: { es: "Síntesis (historia de Игорь): «Он ___ из магазина, зашёл в кафе, вышел и перешёл улицу» (se fue del origen).", en: "Synthesis (Игорь story): «Он ___ из магазина, зашёл в кафе, вышел и перешёл улицу» (he left the starting point)." },
        answer: "ушёл",
        trap: { es: "«у-» = partida del origen → «ушёл из магазина» (se fue, СВ). «вышел» sería salir de dentro; «пришёл» sería llegar.", en: "«у-» = departure → «ушёл»." } },
    ],
  },
};
