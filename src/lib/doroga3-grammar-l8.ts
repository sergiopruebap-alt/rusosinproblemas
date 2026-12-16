import type { DorogaModule } from "./doroga1-grammar";

// ============================================================
//  FASE III · УРОК 8 (Дорога в Россию 3, сертификационный B2 / ТРКИ-2)
//  PDF: «Дорога в Россию 3» (первый уровень - II), Урок 8 (págs. 245–286).
//  Тема: «Давайте поговорим о традициях и праздниках, о культурной жизни
//    в вашей стране» (кино, театр, музеи, музыка, праздники).
//  Речевые образцы (verbatim del libro):
//    «Если я куплю билеты, то мы пойдём сегодня на концерт.
//     Если бы я купил билеты, то мы пошли бы сегодня на концерт.
//     Когда будущие музыканты учатся в консерватории, они участвуют в конкурсах.
//     После того как актёр сыграл главную роль, он стал очень популярен.
//     Пока художник рисовал портрет, девушка сидела неподвижно.
//     Артисты остаются на сцене, пока зрители не кончат аплодировать.»
//  Грамматический материал del урока (verbatim del índice del libro):
//    I.  Выражение временных отношений (в простом и сложном предложении).
//    II. Выражение условных отношений (если / если бы; при + П.; деепричастный оборот).
//  Тексты del урока: «Песня о друге» (В. Высоцкий), «Пасха», «Владимир Спиваков
//    и оркестр „Виртуозы Москвы“», «Театральный фестиваль „Золотая маска“»,
//    «Эрнст Неизвестный», «Третьяковская галерея», «Эрмитаж» y otros textos
//    sobre la cultura rusa.
//  Es la OCTAVA lección del Libro 3: segundo bloque de la serie de TRES lecciones
//  (Уроки 7-9) sobre las СЛОЖНЫЕ ПРЕДЛОЖЕНИЯ (oraciones compuestas) y la
//  sintaxis avanzada del B2. Mientras Урок 7 introdujo los ЧИСЛИТЕЛЬНЫЕ y los
//  ДЕЕПРИЧАСТИЯ, Урок 8 se concentra en DOS grandes sistemas de RELACIONES
//  INTERORACIONALES: las TEMPORALES y las CONDICIONALES. PRIMERO, las
//  ВРЕМЕННЫЕ ОТНОШЕНИЯ (relaciones temporales) se expresan a DOS niveles. En
//  la ORACIÓN SIMPLE, mediante preposiciones y expresiones temporales: «до +
//  Р.(2)» (antes de), «перед + Т.(5)» (justo antes de), «накануне + Р.(2)»
//  (la víspera de), «во время + Р.(2)» (durante), «после + Р.(2)» (después de),
//  «через + В.(4)» (dentro de / tras), «за + В.(4) + до + Р.(2)» (tiempo antes
//  de), «... назад» (hace...), y las expresiones de fecha «в 5 часов, в среду,
//  1 января 2006 года, в прошлом веке, на следующей неделе». En la ORACIÓN
//  COMPUESTA, mediante conjunciones subordinantes que expresan TRES tipos de
//  relación temporal. (a) SIMULTANEIDAD (одновременность): «когда...» (cuando:
//  coincide el tiempo, con cualquier tiempo verbal en ambas cláusulas),
//  «в то время как...» (mientras tanto: proceso de fondo simultáneo), «пока...»
//  (mientras: dos procesos simultáneos, con НСВ), «по мере того как...» (a
//  medida que: simultaneidad gradual). (b) HASTA QUE (пока не): «пока не... +
//  СВ» (hasta que: la acción principal continúa HASTA que ocurre la acción
//  subordinada en perfecto; atención: «пока» solo + НСВ = simultaneidad;
//  «пока не» + СВ = hasta que; la partícula «не» NO niega aquí). (c) SECUENCIA
//  (последовательность): antes — «до того как... / перед тем как... / прежде
//  чем...» (antes de: la acción subordinada es ANTERIOR a la principal; con
//  infinitivo si el sujeto es el mismo, con cláusula completa si es distinto);
//  después — «когда... / после того как... / как только...» (cuando / después
//  de que / en cuanto: la acción subordinada es ANTERIOR a la principal y la
//  desencadena; con СВ). La regla aspectual es capital: la simultaneidad usa
//  НСВ en la subordinada («пока художник рисовал» = mientras pintaba); la
//  secuencia usa СВ («после того как закончился спектакль» = después de que
//  terminó; «как только собрались» = en cuanto se reunieron). SEGUNDO, las
//  УСЛОВНЫЕ ОТНОШЕНИЯ (relaciones condicionales) se expresan a DOS niveles y
//  con DOS modalidades. (a) CONDICIÓN REAL (реальное условие): «если...,
//  (то)...» con futuro o presente: «Если я куплю билеты, то мы пойдём на
//  концерт» (si compro entradas, iremos — condición real, posible). Existe la
//  forma impersonal con infinitivo: «Если купить билеты, то можно пойти» (si
//  se compran entradas, se puede ir). Y las formas abreviadas sin «то»: «Если
//  хочешь, пойдём» (si quieres, vamos). (b) CONDICIÓN IRREAL (ирреальное
//  условие, contrafactual): «если бы... + pasado, (то)... + бы + pasado»:
//  «Если бы я купил билеты, то мы пошли бы на концерт» (si hubiera comprado
//  entradas, habríamos ido — la condición NO se cumplió y el resultado NO
//  ocurrió). La partícula «бы» aparece DESPUÉS de «если» en la subordinada y
//  DESPUÉS de «то» (o tras la primera palabra) en la principal; ambos verbos
//  van en PASADO (-л); hay DOS posiciones válidas de «бы» en la principal:
//  «то мы пошли бы» o «то мы бы пошли». En la ORACIÓN SIMPLE, la condición se
//  expresa con «при + П.(6)» (preposición + preposicional): «при чтении газет
//  = если вы будете читать газеты»; «при желании = если хотите»; «при
//  необходимости = если нужно». Y el ДЕЕПРИЧАСТНЫЙ ОБОРОТ puede expresar
//  condición (recap de L7): «изучая язык, старайтесь говорить = если изучаете,
//  старайтесь». La trampa capital del hispanohablante es triple. Primera: el
//  español usa «cuando» para simultaneidad y secuencia sin distinguir el
//  aspecto, mientras que el ruso marca la distinción en el ASPECTO del verbo
//  subordinado: НСВ = simultaneidad («пока рисовал» = mientras pintaba); СВ =
//  secuencia («когда закончил» = cuando terminó). Segunda: el español usa
//  «hasta que» con indicativo o subjuntivo («hasta que terminó / hasta que
//  termine»), mientras que el ruso usa «пока не» + СВ con la partícula «не»
//  que NO niega («пока не закончил» = hasta que terminó). Tercera: el español
//  usa el subjuntivo pluscuamperfecto para la condición irreal («si hubiera
//  comprado, habríamos ido»), mientras que el ruso usa «если бы» + pasado +
//  «бы» (sin subjuntivo, el ruso no tiene modo subjuntivo). El alumno que
//  domina Урок 8 sabe construir todas las relaciones temporales (simultaneidad,
//  secuencia, hasta que) con el aspecto correcto, y todas las condicionales
//  (real con futuro, irreal con «бы» + pasado), distinguiendo además la
//  condición expresada en oración simple (при + П., деепричастный оборот).
// ============================================================

export const B3L8_MODULE: DorogaModule = {
  id: "b3-l8",
  book: 3,
  lesson: 8,
  fase: "III",
  urokTitleRu:
    "Если я куплю билеты, то мы пойдём сегодня на концерт. Если бы я купил билеты, то мы пошли бы сегодня на концерт. Когда будущие музыканты учатся в консерватории, они участвуют в конкурсах. После того как актёр сыграл главную роль, он стал очень популярен. Пока художник рисовал портрет, девушка сидела неподвижно. Артисты остаются на сцене, пока зрители не кончат аплодировать.",
  urokTitleEs:
    "Si compro entradas, iremos hoy al concierto. Si hubiera comprado entradas, habríamos ido hoy al concierto. Cuando los futuros músicos estudian en el conservatorio, participan en concursos. Después de que el actor interpretó el papel principal, se hizo muy popular. Mientras el pintor pintaba el retrato, la chica estaba sentada inmóvil. Los artistas se quedan en el escenario hasta que los espectadores dejan de aplaudir.",
  skill: {
    es: "Dominar DOS grandes sistemas de RELACIONES INTERORACIONALES del B2.\n(I) ВРЕМЕННЫЕ ОТНОШЕНИЯ (relaciones temporales) a dos niveles.\n  • Oración SIMPLE: preposiciones temporales — «до + Р.(2)» (antes de), «перед + Т.(5)» (justo antes), «накануне + Р.(2)» (víspera), «во время + Р.(2)» (durante), «после + Р.(2)» (después de), «через + В.(4)» (dentro de), «за + В.(4) + до + Р.(2)» (tiempo antes de), «... назад» (hace); expresiones de fecha «в 5 часов, в среду, 1 января 2006 года, в прошлом веке, на следующей неделе, через год, год назад».\n  • Oración COMPUESTA — TRES relaciones:\n    (a) SIMULTANEIDAD (одновременность): «когда...» (cuando, cualquier tiempo), «в то время как...» (mientras tanto), «пока...» (mientras, + НСВ), «по мере того как...» (a medida que).\n    (b) HASTA QUE: «пока не... + СВ» (hasta que; la acción principal continúa HASTA la subordinada en perfecto; «не» NO niega; «пока» solo + НСВ = simultaneidad).\n    (c) SECUENCIA (последовательность): ANTES — «до того как... / перед тем как... / прежде чем...» (+ infinitivo si mismo sujeto, + cláusula si distinto; СВ); DESPUÉS — «когда... / после того как... / как только...» (+ СВ; la subordinada desencadena la principal).\n  REGLA ASPECTUAL: simultaneidad → НСВ en la subordinada («пока рисовал»); secuencia → СВ («после того как закончился, как только собрались»).\n(II) УСЛОВНЫЕ ОТНОШЕНИЯ (relaciones condicionales) a dos niveles y dos modalidades.\n  • CONDICIÓN REAL (реальное): «если..., (то)...» + futuro/presente: «Если я куплю билеты, то мы пойдём» (si compro, iremos). Forma impersonal: «Если + инф., то можно...». Formas breves sin «то»: «Если хочешь, пойдём».\n  • CONDICIÓN IRREAL (ирреальное, contrafactual): «если бы... + pasado, (то)... + бы + pasado» (o «то + бы + pasado»): «Если бы я купил билеты, то мы пошли бы / то мы бы пошли» (si hubiera comprado, habríamos ido). «Бы» tras «если» y tras «то»/primera palabra; ambos verbos en PASADO (-л); DOS posiciones válidas de «бы» en la principal.\n  • Oración SIMPLE: «при + П.(6)» (при чтении = si lee; при желании = si quiere; при необходимости = si hace falta) y ДЕЕПРИЧАСТНЫЙ ОБОРОТ como condición (побывав = si visita; изучая = si estudia; recap de L7).\nTRAMPAS: el español usa «cuando» sin distinguir aspecto → el ruso marca НСВ (simult.) vs СВ (secuencia); «hasta que» español con subjuntivo → ruso «пока не» + СВ con «не» que NO niega; condición irreal española con subjuntivo pluscuamperfecto → ruso «если бы» + pasado + «бы» (sin subjuntivo, el ruso no lo tiene).",
    en: "Master TWO major INTER-CLAUSAL RELATION systems of B2.\n(I) TEMPORAL RELATIONS at two levels.\n  • Simple sentence: temporal prepositions — до+gen, перед+inst, накануне+gen, во время+gen, после+gen, через+acc, за+acc+до+gen, ...назад; date expressions.\n  • Complex sentence — THREE relations:\n    (a) SIMULTANEITY: когда, в то время как, пока (+ imperfective), по мере того как.\n    (b) UNTIL: пока не + perfective (the main action continues UNTIL the subordinate perfective; «не» does NOT negate; «пока» alone + imperfective = simultaneity).\n    (c) SEQUENCE: BEFORE — до того как / перед тем как / прежде чем (+ infinitive if same subject; perfective); AFTER — когда / после того как / как только (+ perfective).\n  ASPECT RULE: simultaneity → imperfective; sequence → perfective.\n(II) CONDITIONAL RELATIONS at two levels and two modalities.\n  • REAL: «если..., (то)...» + future/present: «Если я куплю, то мы пойдём». Impersonal: «Если + inf., то можно». Brief: «Если хочешь, пойдём».\n  • IRREAL (counterfactual): «если бы... + past, (то)... + бы + past»: «Если бы я купил, то мы пошли бы / то мы бы пошли». «Бы» after «если» and after «то»/first word; both verbs in PAST (-л); TWO valid positions of «бы».\n  • Simple sentence: «при + prep.» (при чтении = if reading; при желании = if wanting) and GERUND PHRASE as condition (recap from L7).\nTRAPS: Spanish «cuando» does not distinguish aspect → Russian marks imperfective (simult.) vs perfective (sequence); Spanish «until» with subjunctive → Russian «пока не» + perfective with non-negating «не»; Spanish irreal with pluperfect subjunctive → Russian «если бы» + past + «бы» (no subjunctive).",
  },
  requires: ["b3-l7"], // tras los деепричастия (L7) y el sistema de aspectos (L5-L6).

  // ---------- 1. SUB-TARJETAS DE GRAMÁTICA PURA ----------
  subCards: [
    // ---- 8.1 Preposiciones y expresiones temporales en oración simple ----
    {
      id: "b3l8-temporal-prep",
      title: {
        es: "Preposiciones temporales en oración simple: до/перед/накануне/во время/после/через/за...до",
        en: "Temporal prepositions in simple sentences: до/перед/накануне/во время/после/через/за...до",
      },
      ruleStructured: {
        lead: {
          es: "En la ORACIÓN SIMPLE, las relaciones temporales se expresan con preposiciones que rigen distintos casos. ANTES: «до + Р.(2)» (antes de), «перед + Т.(5)» (justo antes de), «накануне + Р.(2)» (la víspera de), «за + В.(4) + до + Р.(2)» (tiempo antes de, p.ej. «за час до праздника»). DURANTE: «во время + Р.(2)» (durante). DESPUÉS: «после + Р.(2)» (después de), «через + В.(4) + после + Р.(2)» (tiempo después de). DENTRO/HACE: «через + В.(4)» (dentro de: «через год»), «... назад» (hace: «год назад»). Las EXPRESIONES de fecha y tiempo: «в + В.(4) часов» (a las 5), «в + П.(6) + día de la semana» (в среду), «número + mes Р. + año» (1 января 2006 года), «в + П.(6) веке/году» (в прошлом веке, в этом году), «на + П.(6) неделе» (на прошлой/следующей неделе).",
          en: "In the SIMPLE SENTENCE, temporal relations are expressed with prepositions governing different cases. BEFORE: до+gen, перед+inst, накануне+gen, за+acc+до+gen. DURING: во время+gen. AFTER: после+gen, через+acc+после+gen. IN/AGO: через+acc (in), ...назад (ago). DATE expressions: в 5 часов, в среду, 1 января 2006 года, в прошлом веке, на следующей неделе.",
        },
        points: [
          { tag: { es: "до + Р.(2)", en: "до + gen.(2)" }, text: { es: "«antes de»: «до Нового года» (antes de Año Nuevo), «до экзаменов» (antes de los exámenes), «до поездки» (antes del viaje). Rige genitivo.", en: "«before»: «до Нового года». Governs genitive." } },
          { tag: { es: "перед + Т.(5)", en: "перед + inst.(5)" }, text: { es: "«justo antes de»: «перед Новым годом» (justo antes de Año Nuevo), «перед экзаменом» (justo antes del examen), «перед ужином» (antes de la cena). Rige instrumental.", en: "«right before»: «перед Новым годом». Governs instrumental." } },
          { tag: { es: "накануне + Р.(2)", en: "накануне + gen.(2)" }, text: { es: "«la víspera de»: «накануне праздника» (la víspera de la fiesta), «накануне экзамена» (la víspera del examen). Rige genitivo.", en: "«the eve of»: «накануне праздника». Genitive." } },
          { tag: { es: "во время + Р.(2)", en: "во время + gen.(2)" }, text: { es: "«durante»: «во время праздника» (durante la fiesta), «во время экскурсии» (durante la excursión), «во время экзамена» (durante el examen), «во время обеда» (durante la comida). Rige genitivo.", en: "«during»: «во время праздника». Genitive." } },
          { tag: { es: "после + Р.(2)", en: "после + gen.(2)" }, text: { es: "«después de»: «после Нового года» (después de Año Nuevo), «после занятий» (después de clase), «после окончания университета» (después de graduarse). Rige genitivo.", en: "«after»: «после Нового года». Genitive." } },
          { tag: { es: "через + В.(4)", en: "через + acc.(4)" }, text: { es: "«dentro de / tras»: «через год» (dentro de un año / un año después), «через неделю» (dentro de una semana), «через несколько дней» (dentro de unos días). Rige acusativo.", en: "«in / after»: «через год». Accusative." } },
          { tag: { es: "за + В.(4) + до + Р.(2)", en: "за + acc. + до + gen." }, text: { es: "«tiempo antes de»: «за месяц до Нового года» (un mes antes de Año Nuevo), «за час до экзамена» (una hora antes del examen), «за день до отъезда» (un día antes de la salida). Dos preposiciones: «за»+В. + «до»+Р.", en: "«time before»: «за месяц до Нового года»." } },
          { tag: { es: "... назад", en: "... ago" }, text: { es: "«hace...»: «год назад» (hace un año), «два часа назад» (hace dos horas), «неделю назад» (hace una semana). Posposición del adverbio «назад» después del numeral.", en: "«... ago»: «год назад»." } },
          { tag: { es: "через + В. + после + Р.", en: "через + acc. + после + gen." }, text: { es: "«tiempo después de»: «через неделю после окончания сессии» (una semana después de terminar el semestre), «через несколько дней после Нового года» (unos días después de Año Nuevo).", en: "«time after»: «через неделю после окончания»." } },
          { tag: { es: "fecha: hora/día/mes/año", en: "date: hour/day/month/year" }, text: { es: "«в 5 часов» (a las 5), «в среду» (el miércoles), «1 января 2006 года» (1 de enero de 2006), «в октябре» (en octubre), «в 2005 году» (en 2005), «в XXI веке» (en el siglo XXI), «в прошлом году» (el año pasado), «в следующем году» (el año que viene).", en: "Date: «в 5 часов, в среду, 1 января 2006 года, в октябре, в 2005 году, в XXI веке»." } },
          { tag: { es: "semana: на + П.(6)", en: "week: на + prep.(6)" }, text: { es: "«на прошлой неделе» (la semana pasada), «на этой неделе» (esta semana), «на следующей неделе» (la semana que viene). Preposición «на» + preposicional con «неделя».", en: "«на прошлой неделе». «на» + prepositional." } },
        ],
      },
      rule: {
        es: "En la ORACIÓN SIMPLE, las relaciones temporales se expresan mediante un sistema de preposiciones que rigen casos distintos, y mediante expresiones adverbiales de fecha. El libro presenta el sistema en una esquema (pág 247) con TRES ejes temporales: «раньше» (antes), «сейчас» (ahora), «потом» (después). Las preposiciones de ANTES son cuatro: «до + Р.(2)» (antes de, el más general: «до Нового года», «до экзаменов», «до поездки»); «перед + Т.(5)» (justo antes de, inmediatamente antes: «перед Новым годом», «перед экзаменом», «перед ужином», «перед сном»); «накануне + Р.(2)» (la víspera de, el día anterior: «накануне праздника», «накануне экзамена»); y la construcción compuesta «за + В.(4) + до + Р.(2)» (tiempo antes de, una cantidad de tiempo antes: «за месяц до Нового года», «за час до экзамена», «за день до отъезда», «за полчаса до экзамена», «за пять минут до Нового года»). La preposición de DURANTE es «во время + Р.(2)» (durante: «во время праздника», «во время экскурсии», «во время экзамена», «во время обеда», «во время встречи»). Las preposiciones de DESPUÉS son dos: «после + Р.(2)» (después de: «после Нового года», «после занятий», «после дискотеки», «после окончания университета», «после сдачи экзаменов») y la construcción compuesta «через + В.(4) + после + Р.(2)» (tiempo después de: «через неделю после окончания сессии», «через несколько дней после Нового года», «через год после окончания школы», «через месяц после встречи»). Las preposiciones de DENTRO/HACE son dos: «через + В.(4)» (dentro de, una cantidad de tiempo en el futuro: «через год», «через неделю», «через несколько дней», «через три дня») y «... назад» (hace, una cantidad de tiempo en el pasado, pospuesto: «год назад», «два часа назад», «неделю назад», «два дня назад»). Las EXPRESIONES de fecha y tiempo se construyen con preposiciones y casos específicos: la HORA con «в + В.(4) + часов/часа» («в 5 часов», «в 10 часов утра»); el DÍA de la semana con «в + П.(6)» («в среду», «в понедельник», «в субботу»); la FECHA completa con «número + mes Р.(2) + año» («1 января 2006 года», «7 июля»); el MES con «в + П.(6)» («в октябре», «в январе»); el AÑO con «в + П.(6) + году» («в 2005 году», «в прошлом году», «в следующем году», «в этом году»); el SIGLO con «в + П.(6) + веке» («в XXI веке», «в прошлом веке»); la SEMANA con «на + П.(6) + неделе» («на прошлой неделе», «на этой неделе», «на следующей неделе»). La trampa del hispanohablante es triple. Primera: el español usa preposiciones invariables («antes de, después de, durante, dentro de, hace»), mientras que el ruso distingue el caso según la preposición: «до» rige genitivo, «перед» rige instrumental, «во время» rige genitivo, «после» rige genitivo, «через» rige acusativo. Así, «antes del examen» = «до экзамена» (Р.), pero «justo antes del examen» = «перед экзаменом» (Т.) — la misma idea «antes» se expresa con dos preposiciones y dos casos distintos. Segunda: la construcción «за + В. + до + Р.» es específica del ruso y expresa «tiempo antes de»: «за час до экзамена» (una hora antes del examen) usa dos preposiciones (за + acusativo del numeral + до + genitivo del sustantivo). El español usa una sola construcción «una hora antes del examen». Tercera: las expresiones de fecha usan casos distintos según el elemento: la hora en acusativo («в 5 часов»), el día de la semana en preposicional («в среду»), el mes en preposicional («в октябре»), el año en preposicional («в 2005 году»), la semana en preposicional con «на» («на следующей неделе»). El español usa todas en la misma construcción («el 1 de enero, en octubre, en 2005, la semana que viene»). La consolidación del sistema preposicional temporal permite al estudiante situar cualquier evento en el tiempo con precisión en la oración simple, y es la base para las conjunciones subordinantes de la oración compuesta.",
        en: "In the SIMPLE SENTENCE, temporal relations are expressed by prepositions governing different cases, and by adverbial date expressions. BEFORE: «до + gen.» (before, general: «до Нового года»); «перед + inst.» (right before: «перед Новым годом»); «накануне + gen.» (the eve of: «накануне праздника»); «за + acc. + до + gen.» (time before: «за месяц до Нового года»). DURING: «во время + gen.» («во время праздника»). AFTER: «после + gen.» («после Нового года»); «через + acc. + после + gen.» (time after: «через неделю после окончания»). IN/AGO: «через + acc.» (in: «через год»); «... назад» (ago: «год назад»). DATE expressions: «в 5 часов» (at 5), «в среду» (on Wednesday), «1 января 2006 года» (Jan 1, 2006), «в октябре» (in October), «в 2005 году» (in 2005), «в XXI веке» (in the 21st c.), «на следующей неделе» (next week). Traps: Spanish uses invariable prepositions; Russian distinguishes case by preposition (до+gen, перед+inst, через+acc). «за+acc.+до+gen.» is specific to Russian. Date expressions use different cases for hour (acc.), weekday (prep.), month (prep.), year (prep.), week (на+prep.).",
      },
      why: {
        es: "El español expresa las relaciones temporales en la oración simple con preposiciones INVARIABLES («antes de, después de, durante, dentro de, hace, por, en») que no cambian de forma según su función. Las expresiones de fecha usan construcciones unificadas: «el 1 de enero», «en octubre», «en 2005», «el miércoles», «a las 5», «la semana que viene». El ruso, en cambio, trata cada preposición temporal como un gobernante de caso específico: «до» rige genitivo, «перед» rige instrumental, «во время» y «после» rigen genitivo, «через» rige acusativo. Y trata cada elemento de la fecha con una preposición y un caso distintos: la hora en acusativo con «в», el día de la semana en preposicional con «в», el mes en preposicional con «в», el año en preposicional con «в + году», la semana en preposicional con «на + неделе». La razón estructural es que el ruso marca la FUNCIÓN SINTÁCTICA del complemento temporal mediante el caso, y cada preposición tiene su propio régimen. Para el hispanohablante, la pista más útil es agrupar las preposiciones por RÉGIMEN: las de genitivo («до, накануне, во время, после») forman el grupo más numeroso; «перед» es la única de instrumental; «через» es de acusativo. La segunda pista es distinguir los matices de ANTES: «до» = antes (general), «перед» = justo antes (inmediato), «накануне» = la víspera (el día anterior), «за...до» = tiempo antes (cantidad). La tercera pista es la construcción «за + В. + до + Р.» para «tiempo antes de», que es específica del ruso: «за час до экзамена» = una hora antes del examen. La cuarta pista es que «через» tiene DOS valores: «dentro de» (futuro: «через год» = dentro de un año) y «después de» en la construcción «через + В. + после + Р.» («через неделю после» = una semana después). La quinta pista es el pospuesto «назад» para «hace»: «год назад» = hace un año (el adverbio va después del numeral). La consolidación del sistema preposicional temporal permite al estudiante situar cualquier evento en el tiempo con precisión y prepara el terreno para las conjunciones subordinantes de la oración compuesta.",
        en: "Spanish expresses temporal relations in simple sentences with INVARIABLE prepositions («antes de, después de, durante, dentro de, hace»). Date expressions are unified: «el 1 de enero, en octubre, en 2005, el miércoles, a las 5». Russian treats each temporal preposition as governing a specific case: до→gen, перед→inst, во время/после→gen, через→acc. And each date element uses a different preposition+case: hour (в+acc), weekday (в+prep), month (в+prep), year (в+prep+году), week (на+prep). Structural reason: Russian marks syntactic function by case, and each preposition has its own government. Clue 1: group by government — genitive (до, накануне, во время, после), instrumental (перед), accusative (через). Clue 2: distinguish BEFORE nuances — до (general), перед (right before), накануне (eve), за...до (time before). Clue 3: «за+acc.+до+gen.» is specific to Russian. Clue 4: «через» has TWO values: «in» (future) and «after» (in «через+acc.+после+gen.»). Clue 5: «назад» is postposed for «ago».",
      },
      table: {
        caption: {
          es: "Таблица · Preposiciones temporales en oración simple (régimen + matiz)",
          en: "Table · Temporal prepositions in simple sentences (government + nuance)",
        },
        headers: [
          { es: "relación", en: "relation" },
          { es: "preposición + caso", en: "preposition + case" },
          { es: "matiz", en: "nuance" },
          { es: "ejemplo", en: "example" },
        ],
        rows: [
          { label: { es: "antes", en: "before" }, cells: ["до + Р.(2)", "antes (general)", "до Нового года, до экзаменов"] },
          { label: { es: "justo antes", en: "right before" }, cells: ["перед + Т.(5)", "inmediatamente antes", "перед Новым годом, перед ужином"] },
          { label: { es: "víspera", en: "eve" }, cells: ["накануне + Р.(2)", "el día anterior", "накануне праздника, накануне экзамена"] },
          { label: { es: "tiempo antes", en: "time before" }, cells: ["за + В.(4) + до + Р.(2)", "cantidad antes de", "за час до экзамена, за месяц до Нового года"] },
          { label: { es: "durante", en: "during" }, cells: ["во время + Р.(2)", "durante", "во время праздника, во время экскурсии"] },
          { label: { es: "después", en: "after" }, cells: ["после + Р.(2)", "después de", "после Нового года, после занятий"] },
          { label: { es: "tiempo después", en: "time after" }, cells: ["через + В.(4) + после + Р.(2)", "cantidad después de", "через неделю после окончания"] },
          { label: { es: "dentro de", en: "in" }, cells: ["через + В.(4)", "cantidad en el futuro", "через год, через неделю"] },
          { label: { es: "hace", en: "ago" }, cells: ["... назад", "cantidad en el pasado", "год назад, два часа назад"] },
          { label: { es: "hora", en: "hour" }, cells: ["в + В.(4) + часов", "a las", "в 5 часов, в 10 часов утра"] },
          { label: { es: "día semana", en: "weekday" }, cells: ["в + П.(6)", "el", "в среду, в понедельник"] },
          { label: { es: "fecha", en: "date" }, cells: ["núm + mes Р. + año", "el de de", "1 января 2006 года, 7 июля"] },
          { label: { es: "semana", en: "week" }, cells: ["на + П.(6) + неделе", "la semana", "на прошлой неделе, на следующей неделе"] },
        ],
      },
      examples: [
        { ru: "До Нового года нужно решить, где отмечать праздник. (до + Р.2)", es: "Antes de Año Nuevo hay que decidir dónde celebrar la fiesta.", en: "Before New Year, one must decide where to celebrate." },
        { ru: "Перед Новым годом все покупают ёлочные игрушки. (перед + Т.5)", es: "Justo antes de Año Nuevo todos compran adornos de árbol.", en: "Right before New Year, everyone buys tree decorations." },
        { ru: "За час до Нового года собираются гости. (за + В.4 + до + Р.2)", es: "Una hora antes de Año Nuevo se reúnen los invitados.", en: "An hour before New Year, guests gather." },
        { ru: "Через неделю после окончания сессии студенты получают дипломы. (через + В.4 + после + Р.2)", es: "Una semana después de terminar el semestre, los estudiantes reciben los diplomas.", en: "A week after the session ends, students receive diplomas." },
        { ru: "Экзамены начались два часа назад. (... назад)", es: "Los exámenes empezaron hace dos horas.", en: "The exams started two hours ago." },
        { ru: "На следующей неделе они станут студентами первого курса. (на + П.6 + неделе)", es: "La semana que viene serán estudiantes de primer curso.", en: "Next week they will become first-year students." },
      ],
      microCheck: [
        {
          prompt: { es: "«Justo antes del examen»: elige la preposición.", en: "'Right before the exam': pick the preposition." },
          ru: "___ экзаменом вам необходимо повторить грамматику.",
          options: ["перед", "до", "накануне", "за"],
          answer: "перед",
          explanation: { es: "«перед» = justo antes, rige Т.(5): «перед экзаменом». «до» = antes (general, Р.2).", en: "«перед» = right before, governs inst.: «перед экзаменом»." },
          trap: { es: "Trampa: «до экзамена» (Р.) = antes (general); «перед экзаменом» (Т.) = justo antes.", en: "Trap: «до» (gen.) = before; «перед» (inst.) = right before." },
        },
        {
          prompt: { es: "«Una hora antes del examen»: elige la preposición.", en: "'An hour before the exam': pick the preposition." },
          ru: "Приходите на факультет ___ часа до экзамена.",
          options: ["за", "перед", "через", "после"],
          answer: "за",
          explanation: { es: "«за + В.(4) + до + Р.(2)» = tiempo antes: «за час до экзамена» (за + В. «час» + до + Р. «экзамена»).", en: "«за + acc. + до + gen.» = time before." },
          trap: { es: "Trampa: «перед часом» no existe; la construcción es «за + В. + до + Р.».", en: "Trap: «за...до» is the construction." },
        },
        {
          prompt: { es: "«Dentro de un año»: elige la preposición.", en: "'In a year': pick the preposition." },
          ru: "___ год люди снова будут готовиться к Новому году.",
          options: ["через", "за", "после", "назад"],
          answer: "через",
          explanation: { es: "«через + В.(4)» = dentro de (futuro): «через год». «год назад» = hace un año (pasado).", en: "«через + acc.» = in (future): «через год»." },
          trap: { es: "Trampa: «через год» = dentro de un año (futuro); «год назад» = hace un año (pasado).", en: "Trap: «через» = in; «назад» = ago." },
        },
      ],
    },

    // ---- 8.2 Одновременность en сложное предложение: когда, в то время как, пока (+ НСВ) ----
    {
      id: "b3l8-simultaneous",
      title: {
        es: "Одновременность: когда, в то время как, пока (+ НСВ) en сложное предложение",
        en: "Simultaneity: когда, в то время как, пока (+ imperfective) in complex sentences",
      },
      ruleStructured: {
        lead: {
          es: "La SIMULTANEIDAD (одновременность) en la oración compuesta se expresa con conjunciones subordinantes que indican que dos acciones o eventos COINCIDEN en el tiempo. Las conjunciones son: «когда...» (cuando: la coincidencia más general, con cualquier tiempo verbal en ambas cláusulas), «в то время как...» (mientras tanto: un proceso de fondo simultáneo a la acción principal), «пока...» (mientras: dos procesos simultáneos en curso, con НСВ), «по мере того как...» (a medida que: simultaneidad gradual proporcional). La regla aspectual es que la subordinada de simultaneidad suele ir en НСВ (proceso en curso): «пока художник рисовал» (mientras pintaba), «когда музыканты учатся» (cuando estudian). «Когда» admite los tres tiempos: presente («когда учатся»), pasado («когда учился») y futuro («когда будет выступать»).",
          en: "SIMULTANEITY in complex sentences is expressed by subordinating conjunctions indicating that two actions/events COINCIDE in time. Conjunctions: «когда» (when, general, any tense); «в то время как» (while, background process); «пока» (while, two simultaneous processes, + imperfective); «по мере того как» (as, gradual). The aspect rule: the simultaneity subordinate clause is usually IMPERFECTIVE: «пока рисовал», «когда учатся».",
        },
        points: [
          { tag: { es: "когда... (cuando)", en: "когда... (when)" }, text: { es: "Coincidencia general, admite los 3 tiempos: «Когда музыканты учатся в консерватории, они участвуют в конкурсах» (presente); «Когда музыкант стал победителем, он ещё учился в школе» (pasado); «Когда оркестр будет выступать в Испании, зрители смогут познакомиться» (futuro).", en: "General coincidence, all 3 tenses: present/past/future «когда...»." } },
          { tag: { es: "в то время как... (mientras)", en: "в то время как... (while)" }, text: { es: "Proceso de fondo simultáneo: «В то время как создавался оркестр „Виртуозы Москвы“, Спиваков был уже известным музыкантом» (mientras se creaba la orquesta, Spivakov ya era famoso); «В то время как в кинотеатрах проходила премьера, на телевидение были приглашены актёры».", en: "Background simultaneous process: «В то время как создавался оркестр, Спиваков был известным»." } },
          { tag: { es: "пока... (mientras, + НСВ)", en: "пока... (while, + imperfective)" }, text: { es: "Dos procesos simultáneos en curso, НСВ: «Девушка сидела неподвижно, пока художник рисовала портрет» (mientras el pintor pintaba); «Пока будет идти концерт, телевидение будет снимать» (futuro simultáneo); «Пока зрители аплодируют, артисты остаются на сцене» (presente habitual).", en: "Two simultaneous ongoing processes, imperfective: «пока художник рисовал»." } },
          { tag: { es: "по мере того как... (a medida que)", en: "по мере того как... (as)" }, text: { es: "Simultaneidad gradual proporcional: «По мере того как артист выступал, зрители всё больше восхищались» (a medida que actuaba, más admiraban). Ambas acciones progresan juntas.", en: "Gradual proportional simultaneity: «По мере того как выступал, восхищались»." } },
          { tag: { es: "regla aspectual: НСВ", en: "aspect rule: imperfective" }, text: { es: "La subordinada de simultaneidad suele ir en НСВ (proceso en curso): «пока рисовал» (НСВ, mientras pintaba), «когда учатся» (НСВ, cuando estudian). Si la subordinada está en СВ, expresa SECUENCIA, no simultaneidad: «когда закончил» (cuando terminó = secuencia).", en: "The simultaneity subordinate is usually imperfective: «пока рисовал». If perfective, it expresses SEQUENCE: «когда закончил»." } },
          { tag: { es: "tiempos concordados", en: "matched tenses" }, text: { es: "Con «когда», los tiempos de ambas cláusulas concuerdan: presente+presente («когда учатся, участвуют»), pasado+pasado («когда стал, учился»), futuro+futuro («когда будет выступать, смогут»). La relación temporal es de simultaneidad en cualquiera de los tres tiempos.", en: "With «когда», tenses match: present+present, past+past, future+future. Simultaneity in any tense." } },
        ],
      },
      rule: {
        es: "La SIMULTANEIDAD (одновременность) en la oración compuesta se expresa con conjunciones subordinantes que indican que dos acciones o eventos COINCIDEN en el tiempo, es decir, ocurren al mismo tiempo o uno mientras el otro está en curso. El libro presenta cuatro conjunciones de simultaneidad (pág 267). La PRIMERA es «когда...» (cuando), la más general y frecuente: indica que la acción de la subordinada y la de la principal coinciden en el tiempo. Admite los TRES tiempos verbales en ambas cláusulas, con concordancia: presente + presente («Когда будущие музыканты учатся в консерватории, они каждый год участвуют в различных международных конкурсах» — cuando los futuros músicos estudian en el conservatorio, participan cada año en concursos); pasado + pasado («Когда музыкант стал победителем международного конкурса, он ещё учился в школе» — cuando el músico se convirtió en ganador, todavía estudiaba en la escuela); futuro + futuro («Когда российский оркестр будет выступать в Испании, зрители смогут познакомиться с произведениями современных российских композиторов» — cuando la orquesta actúe en España, los espectadores podrán conocer las obras). Nótese que con «когда» el futuro se expresa con el futuro simple (будет выступать, смогут), no con el presente como en español («cuando actúe»). La SEGUNDA es «в то время как...» (mientras tanto / mientras), que indica un PROCESO DE FONDO simultáneo a la acción principal: «В то время как создавался оркестр „Виртуозы Москвы“, Владимир Спиваков был уже известным музыкантом» (mientras se creaba la orquesta «Virtuosos de Moscú», Spivakov ya era un músico conocido); «В то время как в кинотеатрах проходила премьера фильма, на телевидение были приглашены актёры, снимавшиеся в этом фильме» (mientras en los cines se estrenaba la película, a la televisión fueron invitados los actores que habían actuado en ella). «В то время как» da un matiz de CONTRASTE o CONTEXTO: la acción subordinada es el telón de fondo frente al que ocurre la principal. La TERCERA es «пока...» (mientras), que indica DOS PROCESOS SIMULTÁNEOS EN CURSO, ambos en НСВ: «Девушка сидела неподвижно, пока художник рисовал её портрет» (la chica estaba sentada inmóvil mientras el pintor pintaba su retrato — ambos procesos en curso, НСВ); «Пока будет идти концерт, телевидение будет снимать выступление артистов» (mientras dure el concierto, la televisión grabará la actuación — futuro, ambos en curso); «Пока зрители аплодируют, артисты обычно остаются на сцене» (mientras los espectadores aplauden, los artistas suelen quedarse en el escenario — presente habitual). «Пока» exige НСВ en la subordinada porque expresa un proceso en curso simultáneo al principal. La CUARTA es «по мере того как...» (a medida que), que indica SIMULTANEIDAD GRADUAL PROPORCIONAL: ambas acciones progresan juntas, una en proporción a la otra. La REGLA ASPECTUAL capital es que la subordinada de simultaneidad suele ir en НСВ (proceso en curso): «пока рисовал» (НСВ, mientras pintaba), «когда учатся» (НСВ, cuando estudian), «в то время как создавался» (НСВ, mientras se creaba). Si la subordinada está en СВ (acción puntual acabada), la relación es de SECUENCIA, no simultaneidad: «когда закончился спектакль, зрители аплодировали» (cuando terminó la obra, el público aplaudió — secuencia, СВ). Esta distinción es la clave del Урок 8: НСВ en la subordinada = simultaneidad; СВ en la subordinada = secuencia. La trampa del hispanohablante es triple. Primera: el español usa «cuando» tanto para simultaneidad como para secuencia («cuando estudiaba, participaba» = simultaneidad; «cuando terminó, aplaudió» = secuencia), sin distinguir el aspecto. El ruso marca la distinción en el ASPECTO: НСВ («когда учился» = cuando estudiaba, simultaneidad) vs СВ («когда закончил» = cuando terminó, secuencia). Segunda: el español usa «mientras» con indicativo o subjuntivo («mientras pintaba» / «mientras pinte»), mientras que el ruso usa «пока» + НСВ sin subjuntivo: «пока рисовал» (mientras pintaba), «пока будет идти» (mientras dure). Tercera: con «когда» + futuro, el español usa el presente de subjuntivo («cuando actúe»), pero el ruso usa el FUTURO simple: «когда будет выступать» (cuando actúe). El ruso no tiene subjuntivo y expresa el futuro en las subordinadas temporales con el futuro indicativo. La consolidación de las conjunciones de simultaneidad permite al estudiante expresar la coincidencia temporal de dos acciones con el aspecto y el tiempo correctos.",
        en: "SIMULTANEITY in complex sentences is expressed by subordinating conjunctions indicating that two actions/events COINCIDE in time. Four conjunctions. FIRST: «когда» (when, general), admits all 3 tenses with matching: present («когда учатся, участвуют»), past («когда стал, учился»), future («когда будет выступать, смогут» — future simple, not subjunctive). SECOND: «в то время как» (while), background simultaneous process with a contrast/context nuance: «В то время как создавался оркестр, Спиваков был известным». THIRD: «пока» (while), two simultaneous ongoing processes, both imperfective: «пока художник рисовал». FOURTH: «по мере того как» (as), gradual proportional simultaneity. ASPECT RULE: the simultaneity subordinate is usually IMPERFECTIVE (process in progress); if perfective, it's SEQUENCE. Traps: Spanish «cuando» does not distinguish aspect → Russian marks imperfective (simult.) vs perfective (sequence); Spanish «mientras» with subjunctive → Russian «пока» + imperfective; Spanish «cuando» + subjunctive future → Russian «когда» + future indicative (no subjunctive).",
      },
      why: {
        es: "El español expresa la simultaneidad con conjunciones que no distinguen el aspecto del verbo subordinado: «cuando» y «mientras» pueden ir con el imperfecto (simultaneidad en pasado: «cuando estudiaba, participaba»), con el presente (simultaneidad habitual: «cuando estudia, participa») o con el presente de subjuntivo (simultaneidad futura: «cuando estudie, participará»). El ruso, en cambio, marca la distinción entre simultaneidad y secuencia en el ASPECTO del verbo subordinado: НСВ (proceso en curso) = simultaneidad; СВ (acción puntual acabada) = secuencia. Y expresa el futuro en las subordinadas con el futuro indicativo (no subjuntivo, que el ruso no tiene). La razón estructural es que el ruso trata el aspecto como el marcador principal de la RELACIÓN TEMPORAL entre las dos cláusulas: el НСВ presenta la acción como un proceso abierto que coincide con la acción principal; el СВ la presenta como un punto cerrado que desencadena la acción principal. Para el hispanohablante, la pista más útil es el ASPECTO del verbo subordinado: si es НСВ (-ал, -ает, -яет sin prefijo perfectivo) = simultaneidad («пока рисовал», «когда учатся»); si es СВ (con prefijo o -л de perfecto) = secuencia («когда закончил», «после того как закончился»). La segunda pista es la conjunción: «пока» exige НСВ (mientras = proceso en curso); «в то время как» da un matiz de fondo/contraste; «когда» es general y admite los 3 tiempos; «по мере того как» expresa gradualidad proporcional. La tercera pista es el TIEMPO: con «когда», los tiempos de ambas cláusulas concuerdan (presente+presente, pasado+pasado, futuro+futuro). La cuarta pista es el futuro: el español usa el presente de subjuntivo en la subordinada temporal futura («cuando actúe»), pero el ruso usa el futuro indicativo: «когда будет выступать». El ruso no tiene modo subjuntivo. La consolidación de las conjunciones de simultaneidad permite al estudiante expresar la coincidencia temporal con la precisión aspectual que exige el ruso.",
        en: "Spanish expresses simultaneity with conjunctions that do not distinguish the subordinate verb's aspect: «cuando» and «mientras» can go with imperfect (past simultaneity), present (habitual), or present subjunctive (future). Russian marks the distinction between simultaneity and sequence in the ASPECT: imperfective (process in progress) = simultaneity; perfective (completed point) = sequence. And expresses future in subordinates with future indicative (no subjunctive). Structural reason: Russian treats aspect as the main marker of the temporal RELATION between clauses: imperfective = open process coinciding; perfective = closed point triggering. Clue 1: ASPECT of subordinate — imperfective = simultaneity; perfective = sequence. Clue 2: conjunction — «пока» requires imperfective; «в то время как» = background/contrast; «когда» = general, 3 tenses; «по мере того как» = gradual. Clue 3: tenses match with «когда». Clue 4: future — Spanish subjunctive («cuando actúe») → Russian future indicative («когда будет выступать», no subjunctive).",
      },
      table: {
        caption: {
          es: "Таблица · Conjunciones de simultaneidad (+ НСВ) en сложное предложение",
          en: "Table · Simultaneity conjunctions (+ imperfective) in complex sentences",
        },
        headers: [
          { es: "conjunción", en: "conjunction" },
          { es: "matiz", en: "nuance" },
          { es: "aspecto", en: "aspect" },
          { es: "ejemplo", en: "example" },
        ],
        rows: [
          { label: { es: "когда", en: "когда" }, cells: ["cuando (general)", "НСВ (simult.) / СВ (secuencia)", "когда учатся, участвуют (presente)"] },
          { label: { es: "в то время как", en: "в то время как" }, cells: ["mientras (fondo/contraste)", "НСВ", "в то время как создавался оркестр, был известным"] },
          { label: { es: "пока", en: "пока" }, cells: ["mientras (proceso en curso)", "НСВ obligado", "пока художник рисовал, девушка сидела"] },
          { label: { es: "по мере того как", en: "по мере того как" }, cells: ["a medida que (gradual)", "НСВ", "по мере того как выступал, восхищались"] },
          { label: { es: "когда + futuro", en: "когда + future" }, cells: ["cuando (futuro)", "futuro indicativo", "когда будет выступать, смогут (no subjuntivo)"] },
        ],
      },
      examples: [
        { ru: "Когда будущие музыканты учатся в консерватории, они участвуют в конкурсах. (simult. presente)", es: "Cuando los futuros músicos estudian en el conservatorio, participan en concursos.", en: "When future musicians study at the conservatory, they participate in competitions." },
        { ru: "В то время как создавался оркестр, Спиваков был уже известным музыкантом. (fondo)", es: "Mientras se creaba la orquesta, Spivakov ya era un músico conocido.", en: "While the orchestra was being created, Spivakov was already a famous musician." },
        { ru: "Пока художник рисовал портрет, девушка сидела неподвижно. (пока + НСВ)", es: "Mientras el pintor pintaba el retrato, la chica estaba sentada inmóvil.", en: "While the painter painted the portrait, the girl sat motionless." },
        { ru: "Пока будет идти концерт, телевидение будет снимать выступление. (futuro simult.)", es: "Mientras dure el concierto, la televisión grabará la actuación.", en: "While the concert goes on, TV will film the performance." },
        { ru: "Когда оркестр будет выступать в Испании, зрители смогут познакомиться. (futuro)", es: "Cuando la orquesta actúe en España, los espectadores podrán conocer.", en: "When the orchestra performs in Spain, audiences will be able to learn." },
        { ru: "Пока зрители аплодируют, артисты остаются на сцене. (presente habitual)", es: "Mientras los espectadores aplauden, los artistas se quedan en el escenario.", en: "While the audience applauds, the artists stay on stage." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa: «Mientras el pintor pintaba el retrato, la chica estaba inmóvil».", en: "Complete: 'While the painter was painting the portrait, the girl sat motionless'." },
          ru: "___ художник ___ портрет, девушка сидела неподвижно. (рисовать)",
          options: ["пока / рисовал", "когда / нарисовал", "пока / нарисовал", "когда / рисовал"],
          answer: "пока / рисовал",
          explanation: { es: "«пока» + НСВ (proceso en curso): «пока художник рисовал». «нарисовал» sería СВ (secuencia, no simultaneidad).", en: "«пока» + imperfective: «пока рисовал». «нарисовал» (perfective) would be sequence." },
          trap: { es: "Trampa: «пока» exige НСВ; con СВ se usaría «пока не» (hasta que).", en: "Trap: «пока» requires imperfective; with perfective use «пока не»." },
        },
        {
          prompt: { es: "Completa: «Cuando la orquesta rusa actúe en España, el público podrá conocer su arte».", en: "Complete: 'When the Russian orchestra performs in Spain, the audience will get to know its art'." },
          ru: "___ российский оркестр ___ в Испании, зрители смогут познакомиться с его искусством. (выступать)",
          options: ["когда / будет выступать", "когда / выступает", "когда / выступил", "если / выступит"],
          answer: "когда / будет выступать",
          explanation: { es: "Futuro indicativo en la subordinada temporal: «когда будет выступать» (cuando actúe). El ruso no usa subjuntivo; usa futuro simple.", en: "Future indicative in temporal subordinate: «когда будет выступать» (no subjunctive)." },
          trap: { es: "Trampa: el español usa subjuntivo («cuando actúe»); el ruso usa futuro indicativo («будет выступать»).", en: "Trap: Spanish subjunctive; Russian future indicative." },
        },
        {
          prompt: { es: "Completa: «Mientras se creaba la orquesta, Spivakov ya era conocido».", en: "Complete: 'While the orchestra was being created, Spivakov was already famous'." },
          ru: "___ создавался оркестр «Виртуозы Москвы», Спиваков был уже известным.",
          options: ["в то время как", "по мере того как", "после того как", "как только"],
          answer: "в то время как",
          explanation: { es: "Simultaneidad de fondo en pasado → «в то время как создавался оркестр, Спиваков был уже известным» (mientras…).", en: "Background simultaneity in the past → «в то время как создавался оркестр» (while…)." },
          trap: { es: "Trampa: «после того как» y «как только» expresan secuencia (después de que / en cuanto); «по мере того как» expresa gradualidad (a medida que).", en: "Trap: «после того как» and «как только» express sequence (after / as soon as); «по мере того как» expresses gradual proportion (as)." },
        },
      ],
    },

    // ---- 8.3 Пока не + СВ = «hasta que» (la partícula «не» NO niega) ----
    {
      id: "b3l8-until",
      title: {
        es: "Пока не + СВ = «hasta que» (la partícula «не» NO niega aquí)",
        en: "Пока не + perfective = «until» (the particle «не» does NOT negate here)",
      },
      ruleStructured: {
        lead: {
          es: "La construcción «пока не... + СВ» significa «HASTA QUE»: la acción de la cláusula PRINCIPAL continúa HASTA que ocurre la acción de la subordinada en perfecto. La partícula «не» que aparece delante del verbo NO niega: es una partícula gramatical obligatoria de la construcción «пока не». La subordinada va en СВ (acción puntual que pone fin a la acción principal). Ejemplos del libro: «Девушка сидела неподвижно, пока художник не нарисовал портрет» (la chica estuvo sentada hasta que el pintor terminó el retrato — «нарисовал» СВ); «Артисты остаются на сцене, пока зрители не кончат аплодировать» (los artistas se quedan hasta que los espectadores dejen de aplaudir — «кончат» СВ); «Телевидение будет снимать, пока не кончится концерт» (grabará hasta que termine el concierto — «кончится» СВ).",
          en: "The construction «пока не... + perfective» means «UNTIL»: the main clause's action continues UNTIL the subordinate perfective action occurs. The particle «не» does NOT negate: it's an obligatory grammatical particle of «пока не». The subordinate is perfective. Examples: «Девушка сидела, пока художник не нарисовал» (sat until the painter finished); «Артисты остаются, пока зрители не кончат аплодировать» (stay until the audience stops).",
        },
        points: [
          { tag: { es: "значение: hasta que", en: "meaning: until" }, text: { es: "«пока не + СВ» = hasta que. La acción principal continúa HASTA que la subordinada (СВ, puntual acabada) ocurre y pone fin: «сидела, пока не нарисовал» (estuvo sentada hasta que terminó de pintar).", en: "«пока не + perfective» = until. The main action continues UNTIL the subordinate perfective occurs." } },
          { tag: { es: "«не» NO niega", en: "«не» does NOT negate" }, text: { es: "La partícula «не» delante del verbo en «пока не» NO es negación: es una partícula gramatical obligatoria. «пока художник не нарисовал» = hasta que el pintor terminó (afirmativo). La frase significa que SÍ terminó.", en: "The «не» in «пока не» is NOT negation: it's an obligatory grammatical particle. «пока не нарисовал» = until he finished (affirmative)." } },
          { tag: { es: "aspecto: СВ obligado", en: "aspect: perfective required" }, text: { es: "La subordinada con «пока не» va en СВ (acción puntual que pone fin): «пока не нарисовал» (СВ), «пока не кончат» (СВ), «пока не кончится» (СВ). Con НСВ sería simultaneidad: «пока рисовал» (mientras pintaba, sin «не»).", en: "The «пока не» subordinate is perfective: «пока не нарисовал», «пока не кончат». With imperfective it'd be simultaneity: «пока рисовал» (without «не»)." } },
          { tag: { es: "пока vs пока не", en: "пока vs пока не" }, text: { es: "DISTINCIÓN: «пока + НСВ» = mientras (simultaneidad, proceso en curso): «пока рисовал» (mientras pintaba). «пока не + СВ» = hasta que (la principal continúa hasta la subordinada): «пока не нарисовал» (hasta que terminó). La presencia de «не» cambia el significado y exige СВ.", en: "DISTINCTION: «пока + imperfective» = while (simultaneity); «пока не + perfective» = until. The «не» changes meaning and requires perfective." } },
          { tag: { es: "tiempo de la principal", en: "tense of main" }, text: { es: "El tiempo de la cláusula principal puede ser presente («артисты остаются»), pasado («сидела») o futuro («будет снимать»); la subordinada «пока не» concuerda en tiempo: «пока не кончат» (futuro), «пока не нарисовал» (pasado), «пока не кончат» (presente/futuro).", en: "The main clause can be present, past, or future; the «пока не» subordinate matches in tense." } },
        ],
      },
      rule: {
        es: "La construcción «пока не... + СВ» es una de las más delicadas del ruso y significa «HASTA QUE»: la acción de la cláusula PRINCIPAL continúa en el tiempo HASTA que ocurre la acción de la cláusula subordinada, que va en aspectivo PERFECTIVO (СВ, acción puntual acabada). El libro la presenta en la pág 268 contrastándola con «пока» simple. Los ejemplos son: «Девушка сидела неподвижно, пока художник не нарисовал портрет» (la chica estuvo sentada inmóvil hasta que el pintor terminó de pintar el retrato — la acción de «сидеть» continúa hasta que ocurre «нарисовал» en СВ); «Артисты остаются на сцене, пока зрители не кончат аплодировать» (los artistas se quedan en el escenario hasta que los espectadores dejen de aplaudir — «кончат» es СВ futuro); «Телевидение будет снимать выступление артистов, пока не кончится концерт» (la televisión grabará la actuación hasta que termine el concierto — «кончится» es СВ futuro). El libro aclara con un paréntesis explicativo: «(Художник закончил рисовать. Девушка встала, поблагодарила художника, взяла свой портрет и ушла.)» — es decir, la acción de «пока не нарисовал» SÍ ocurrió: el pintor terminó, y entonces la chica se levantó. Esto es crucial para entender la partícula «не». La REGLA GRAMATICAL más importante es que la partícula «не» que aparece delante del verbo en la construcción «пока не» NO es una negación: es una partícula gramatical OBLIGATORIA de la construcción, sin valor semántico negativo. «пока художник не нарисовал» significa «hasta que el pintor terminó» (afirmativo), NO «hasta que el pintor no terminó». La frase afirma que el pintor SÍ terminó. Esta partícula «не» es un resto arcaico de una construcción negativa que ha perdido su valor negativo y se ha gramaticalizado como marcador de la construcción «hasta que». La DISTINCIÓN capital es entre «пока» simple y «пока не»: «пока + НСВ» = mientras (simultaneidad, proceso en curso, sin «не»): «пока художник рисовал» (mientras el pintor pintaba — ambos procesos en curso, НСВ); «пока не + СВ» = hasta que (la acción principal continúa hasta la subordinada, con «не»): «пока художник не нарисовал» (hasta que el pintor terminó — la principal continúa hasta la subordinada, СВ). La presencia o ausencia de «не» cambia por completo el significado: sin «не» = simultaneidad; con «не» = hasta que. Y cambia el aspecto: «пока» sin «не» exige НСВ; «пока не» exige СВ. La trampa del hispanohablante es triple. Primera: el español usa «hasta que» con indicativo (si la acción ocurrió: «hasta que terminó») o con subjuntivo (si no ocurrió o es futura: «hasta que termine»), mientras que el ruso usa SIEMPRE «пока не» + СВ, con la partícula «не» que NO niega. Así, «estuvo sentada hasta que terminó» = «сидела, пока не нарисовал» (СВ pasado, «не» no niega); «se quedará hasta que termine» = «останется, пока не кончит» (СВ futuro, «не» no niega). Segunda: el hispanohablante tiende a omitir la «не» por influencia del español («*пока художник нарисовал» = incorrecto), o a traducir literalmente «hasta que no terminó» (doble negación incorrecta en español). La «не» es OBLIGATORIA en ruso y no tiene valor negativo. Tercera: el aspecto debe ser СВ en la subordinada con «пока не»: «пока не нарисовал» (СВ), «пока не кончится» (СВ). Si se usa НСВ («*пока не рисовал»), la frase es incorrecta o cambia de sentido. La consolidación de la construcción «пока не» permite al estudiante expresar «hasta que» con la precisión gramatical que exige el ruso, y distingue claramente la simultaneidad («пока» + НСВ) del límite temporal («пока не» + СВ).",
        en: "The construction «пока не... + perfective» means «UNTIL»: the main clause's action continues UNTIL the subordinate perfective action occurs. Examples: «Девушка сидела, пока художник не нарисовал портрет» (sat until the painter finished); «Артисты остаются, пока зрители не кончат аплодировать» (stay until the audience stops); «Телевидение будет снимать, пока не кончится концерт» (will film until the concert ends). The book clarifies that the action DID occur: the painter finished, then the girl stood up. The KEY RULE: the particle «не» in «пока не» does NOT negate — it's an OBLIGATORY grammatical particle with no negative meaning. «пока не нарисовал» = until he finished (affirmative). DISTINCTION: «пока + imperfective» = while (simultaneity, no «не»): «пока рисовал»; «пока не + perfective» = until (with «не»): «пока не нарисовал». Presence of «не» changes meaning and requires perfective. Traps: Spanish «until» with indicative/subjunctive → Russian always «пока не» + perfective with non-negating «не»; Spanish-speakers tend to omit «не» (incorrect) or translate «until he didn't finish» (double negation); the subordinate must be perfective with «пока не».",
      },
      why: {
        es: "El español usa «hasta que» con dos modos verbales: el INDICATIVO cuando la acción de la subordinada ocurrió o es segura («estuvo sentada hasta que terminó»), y el SUBJUNTIVO cuando la acción no ocurrió o es hipotética/futura («se quedará hasta que termine»). No usa ninguna partícula negativa obligatoria. El ruso, en cambio, usa SIEMPRE la construcción «пока не» + СВ, con una partícula «не» que NO niega. La razón estructural es histórica: la «не» en «пока не» es un resto arcaico de una construcción negativa que se ha gramaticalizado como marcador de la construcción «hasta que» y ha perdido su valor semántico negativo. El ruso trata la «не» en «пока не» como una partícula gramatical obligatoria, comparable al «que» expletivo del español «cuando llegó» (donde «que» no añade significado). Para el hispanohablante, la pista más útil es recordar que «пока не» es una UNIDAD GRAMATICAL fijada que significa «hasta que», y que la «не» NO niega: la acción de la subordinada SÍ ocurre. Así, «сидела, пока не нарисовал» = estuvo sentada hasta que terminó (afirmativo). La segunda pista es la DISTINCIÓN «пока» vs «пока не»: si no hay «не» → «пока» + НСВ = mientras (simultaneidad); si hay «не» → «пока не» + СВ = hasta que (límite). La tercera pista es el ASPECTO: «пока не» exige СВ (acción puntual que pone fin): «пока не нарисовал» (СВ), «пока не кончится» (СВ). La cuarta pista es el TIEMPO: la principal y la subordinada «пока не» concuerdan en tiempo (presente: «остаются / пока не кончат»; pasado: «сидела / пока не нарисовал»; futuro: «будет снимать / пока не кончится»). La consolidación de la construcción «пока не» permite al estudiante expresar «hasta que» con la gramática rusa correcta y evitar el error de omitir «не» o de usar el aspecto equivocado.",
        en: "Spanish uses «until» with two moods: indicative (action occurred: «until he finished») and subjunctive (action didn't occur or is future: «until he finishes»). No obligatory negative particle. Russian always uses «пока не» + perfective, with a «не» that does NOT negate. Structural reason (historical): the «не» in «пока не» is an archaic remnant of a negative construction that grammaticalized as a marker of «until» and lost its negative meaning. Clue 1: «пока не» is a FIXED GRAMMATICAL UNIT meaning «until»; «не» does NOT negate — the subordinate action DOES occur. Clue 2: DISTINCTION «пока» vs «пока не» — without «не» → «пока» + imperfective = while; with «не» → «пока не» + perfective = until. Clue 3: ASPECT — «пока не» requires perfective. Clue 4: TENSE — main and «пока не» subordinate match in tense.",
      },
      table: {
        caption: {
          es: "Таблица · Пока (mientras, + НСВ) vs Пока не (hasta que, + СВ)",
          en: "Table · Пока (while, + imperfective) vs Пока не (until, + perfective)",
        },
        headers: [
          { es: "construcción", en: "construction" },
          { es: "significado", en: "meaning" },
          { es: "aspecto", en: "aspect" },
          { es: "«не»", en: "«не»" },
          { es: "ejemplo", en: "example" },
        ],
        rows: [
          { label: { es: "пока + НСВ", en: "пока + imperfective" }, cells: ["mientras (simultaneidad)", "НСВ", "sin «не»", "пока художник рисовал (mientras pintaba)"] },
          { label: { es: "пока не + СВ", en: "пока не + perfective" }, cells: ["hasta que (límite)", "СВ", "con «не» (no niega)", "пока художник не нарисовал (hasta que terminó)"] },
          { label: { es: "presente", en: "present" }, cells: ["hasta que (habitual)", "СВ", "con «не»", "артисты остаются, пока зрители не кончат"] },
          { label: { es: "pasado", en: "past" }, cells: ["hasta que (pasado)", "СВ", "con «не»", "сидела, пока художник не нарисовал"] },
          { label: { es: "futuro", en: "future" }, cells: ["hasta que (futuro)", "СВ", "con «не»", "будет снимать, пока не кончится концерт"] },
        ],
      },
      examples: [
        { ru: "Девушка сидела неподвижно, пока художник не нарисовал портрет. (pasado, hasta que)", es: "La chica estuvo sentada inmóvil hasta que el pintor terminó el retrato.", en: "The girl sat motionless until the painter finished the portrait." },
        { ru: "Артисты остаются на сцене, пока зрители не кончат аплодировать. (presente, hasta que)", es: "Los artistas se quedan en el escenario hasta que los espectadores dejen de aplaudir.", en: "The artists stay on stage until the audience stops clapping." },
        { ru: "Телевидение будет снимать, пока не кончится концерт. (futuro, hasta que)", es: "La televisión grabará hasta que termine el concierto.", en: "TV will film until the concert ends." },
        { ru: "Пока художник рисовал портрет, девушка сидела. (пока + НСВ, mientras)", es: "Mientras el pintor pintaba el retrato, la chica estaba sentada.", en: "While the painter painted, the girl sat." },
        { ru: "Экскурсовод не начинал экскурсию, пока все туристы не собрались. (hasta que se reunieron)", es: "El guía no empezaba la excursión hasta que todos los turistas se reunieron.", en: "The guide didn't start the tour until all tourists gathered." },
        { ru: "Студенты разъедутся по домам, как только начнутся каникулы. (en cuanto)", es: "Los estudiantes se irán a casa en cuanto empiecen las vacaciones.", en: "Students will go home as soon as the holidays start." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa: «hasta que el pintor terminó el retrato».", en: "Complete: 'until the painter finished the portrait'." },
          ru: "Девушка сидела, ___ художник ___ портрет. (нарисовать)",
          options: ["пока не / нарисовал", "пока / нарисовал", "пока не / рисовал", "пока / рисовал"],
          answer: "пока не / нарисовал",
          explanation: { es: "«пока не + СВ» = hasta que: «пока не нарисовал» (hasta que terminó). «не» no niega; «нарисовал» es СВ.", en: "«пока не + perfective» = until: «пока не нарисовал». «не» does not negate." },
          trap: { es: "Trampa: «пока нарисовал» (sin «не») es incorrecto; «пока не рисовал» (НСВ) también incorrecto.", en: "Trap: «пока нарисовал» (without «не») is incorrect." },
        },
        {
          prompt: { es: "¿Qué hace aquí la partícula «не»?", en: "What does the particle «не» do here?" },
          ru: "В конструкции «пока не нарисовал» частица «не» ___.",
          options: ["gramatical: no niega nada", "negativa: la acción no ocurrió", "opcional: se puede quitar", "enfática: subraya el resultado"],
          answer: "gramatical: no niega nada",
          explanation: { es: "Regla: con «пока не» la partícula «не» es obligatoria y no niega nada: la frase significa que la acción llegó a su fin.\nAsí se ve: «Девушка сидела, пока художник не нарисовал портрет.»", en: "Rule: with «пока не» the particle «не» is obligatory and negates nothing: the sentence means that the action reached its end.\nLike this: 'Девушка сидела, пока художник не нарисовал портрет.'" },
          trap: { es: "Ojo: si «не» negara de verdad, el pintor no habría terminado el retrato; aquí lo terminó.", en: "Watch out: if «не» really negated, the painter would not have finished the portrait; here he did finish it." },
        },
        {
          prompt: { es: "Completa con las dos conjunciones.", en: "Complete with both conjunctions." },
          ru: "«___ художник рисовал» (mientras) vs «___ художник не нарисовал» (hasta que).",
          options: ["пока / пока не", "когда / когда не", "пока не / пока", "как только / после"],
          answer: "пока / пока не",
          explanation: { es: "«пока + НСВ» = mientras (sin «не»); «пока не + СВ» = hasta que (con «не»). La presencia de «не» cambia el significado y el aspecto.", en: "«пока + imperfective» = while; «пока не + perfective» = until." },
          trap: { es: "Trampa: la «не» distingue simultaneidad (sin «не») de límite (con «не»).", en: "Trap: «не» distinguishes simultaneity from limit." },
        },
      ],
    },

    // ---- 8.4 Последовательность: antes (до того как / перед тем как / прежде чем + inf.) y después (когда / после того как / как только + СВ) ----
    {
      id: "b3l8-sequence",
      title: {
        es: "Последовательность: antes (до того как / перед тем как / прежде чем) y después (после того как / как только)",
        en: "Sequence: before (до того как / перед тем как / прежде чем) and after (после того как / как только)",
      },
      ruleStructured: {
        lead: {
          es: "La SECUENCIA (последовательность) en la oración compuesta expresa que dos acciones ocurren en ORDEN SUCESIVO, una antes y otra después. Hay DOS subgrupos. (1) ANTES (la subordinada es ANTERIOR a la principal): «до того как... / перед тем как... / прежде чем...» (antes de). Si el SUJETO es el mismo en ambas cláusulas, la subordinada va en INFINITIVO: «До того как стать дирижёром, Спиваков выступал как скрипач» (antes de convertirse en director, Spivakov actuaba como violinista). Si los sujetos son DISTINTOS, la subordinada es una cláusula completa con verbo conjugado (СВ): «Прежде чем художник начнёт работать, он должен сделать рисунки». (2) DESPUÉS (la subordinada es ANTERIOR y desencadena la principal): «когда... / после того как... / как только...» (cuando / después de que / en cuanto). El verbo de la subordinada va en СВ (acción puntual acabada): «После того как актёр сыграл роль, он стал популярным»; «Как только зрители собрались, погас свет».",
          en: "SEQUENCE in complex sentences expresses that two actions occur in SUCCESSIVE ORDER. Two subgroups. (1) BEFORE (subordinate prior to main): «до того как / перед тем как / прежде чем». If same SUBJECT, subordinate in INFINITIVE: «До того как стать дирижёром, Спиваков выступал». If different subjects, full clause with perfective. (2) AFTER (subordinate prior and triggers main): «когда / после того как / как только». Subordinate verb in perfective: «После того как сыграл, стал популярным»; «Как только собрались, погас свет».",
        },
        points: [
          { tag: { es: "ANTES: до того как", en: "BEFORE: до того как" }, text: { es: "«antes de»: «До того как вы послушаете оперу, прочитайте либретто» (antes de escuchar la ópera, leed el libreto); «До того как стать дирижёром, Спиваков выступал как скрипач» (infinitivo, mismo sujeto).", en: "«before»: «До того как послушаете оперу, прочитайте»; «До того как стать дирижёром» (infinitive, same subject)." } },
          { tag: { es: "ANTES: перед тем как", en: "BEFORE: перед тем как" }, text: { es: "«justo antes de»: «Перед тем как артист вышел на сцену, конферансье объявил его номер» (justo antes de que el artista saliera, el presentador anunció su número); «Перед тем как дать концерт, артисты много репетировали» (infinitivo, mismo sujeto).", en: "«right before»: «Перед тем как артист вышел»; «Перед тем как дать концерт» (infinitive)." } },
          { tag: { es: "ANTES: прежде чем", en: "BEFORE: прежде чем" }, text: { es: "«antes de»: «Прежде чем художник начнёт работать над картиной, он должен сделать рисунки» (antes de que el pintor empiece, debe hacer dibujos); «Прежде чем создать монумент, скульптор много работал» (infinitivo).", en: "«before»: «Прежде чем художник начнёт»; «Прежде чем создать монумент» (infinitive)." } },
          { tag: { es: "infinitivo si mismo sujeto", en: "infinitive if same subject" }, text: { es: "Si el sujeto de la subordinada y la principal es el MISMO, la subordinada va en INFINITIVO: «До того как написать статью, журналист побывал на выставке» (el periodista escribió y visitó — mismo sujeto → infinitivo «написать»). Si los sujetos son distintos → cláusula con verbo conjugado.", en: "If same subject, subordinate in INFINITIVE: «До того как написать статью, журналист побывал». If different → full clause." } },
          { tag: { es: "DESPUÉS: когда (СВ)", en: "AFTER: когда (perfective)" }, text: { es: "«cuando» (la subordinada СВ desencadena la principal): «Когда спектакль закончился, зрители долго аплодировали» (cuando terminó la obra, el público aplaudió mucho). Con СВ «закончился».", en: "«when» (subordinate perfective triggers main): «Когда спектакль закончился, зрители аплодировали»." } },
          { tag: { es: "DESPUÉS: после того как", en: "AFTER: после того как" }, text: { es: "«después de que»: «После того как актёр сыграл главную роль в фильме, он стал очень популярен» (después de que el actor interpretó el papel, se hizo muy famoso). Con СВ «сыграл».", en: "«after»: «После того как актёр сыграл роль, стал популярным». With perfective «сыграл»." } },
          { tag: { es: "DESPUÉS: как только", en: "AFTER: как только" }, text: { es: "«en cuanto / tan pronto como»: «Как только зрители собрались, в зале погас свет и спектакль начался» (en cuanto se reunieron los espectadores, se apagó la luz). Con СВ «собрались». Expresa inmediatez.", en: "«as soon as»: «Как только зрители собрались, погас свет». With perfective «собрались». Expresses immediacy." } },
          { tag: { es: "regla: СВ en secuencia", en: "rule: perfective in sequence" }, text: { es: "La subordinada de secuencia (DESPUÉS) va en СВ (acción puntual acabada que desencadena): «когда закончился, после того как сыграл, как только собрались». La ANTES puede ir en infinitivo (СВ) o en futuro: «прежде чем начнёт / прежде чем начать».", en: "The AFTER sequence subordinate is perfective: «когда закончился, после того как сыграл, как только собрались». The BEFORE can be infinitive or future." } },
        ],
      },
      rule: {
        es: "La SECUENCIA (последовательность) en la oración compuesta expresa que dos acciones ocurren en ORDEN SUCESIVO, una antes y otra después, de manera que la relación temporal no es de coincidencia (simultaneidad) sino de SUCESIÓN. El libro presenta DOS subgrupos de conjunciones secuenciales (pág 268). El PRIMER subgrupo es el de las conjunciones de ANTES (la acción de la subordinada es ANTERIOR a la de la principal): «до того как...», «перед тем как...» y «прежде чем...» (las tres significan «antes de», con matices: «до того как» = antes, general; «перед тем как» = justo antes, inmediato; «прежде чем» = antes, con matiz de «antes de que»). Estas conjunciones tienen una regla sintáctica importante: si el SUJETO de la subordinada y el de la principal son el MISMO, la subordinada va en INFINITIVO (sin sujeto explícito); si los sujetos son DISTINTOS, la subordinada es una cláusula completa con verbo conjugado. El libro ilustra ambos casos: con mismo sujeto e infinitivo: «До того как стать дирижёром, Владимир Спиваков выступал как скрипач» (antes de convertirse en director, Spivakov actuaba como violinista — el sujeto «Спиваков» es el mismo en ambas cláusulas, así que la subordinada va en infinitivo «стать»); «Перед тем как дать концерт, артисты очень много репетировали» (antes de dar el concierto, los artistas ensayaron mucho — mismo sujeto «артисты», infinitivo «дать»); «Прежде чем создать монумент „Древо жизни“, скульптор Эрнст Неизвестный очень много работал» (antes de crear el monumento, el escultor trabajó mucho — mismo sujeto, infinitivo «создать»). Con sujetos distintos y cláusula completa: «Прежде чем художник начнёт работать над большой картиной, он должен сделать небольшие рисунки» (antes de que el pintor empiece a trabajar en un cuadro grande, debe hacer pequeños dibujos — los sujetos son «художник» en la subordinada y «он» (=художник) en la principal, pero la subordinada lleva verbo conjugado «начнёт» en futuro); «Перед тем как артист вышел на сцену, конферансье объявил его номер» (justo antes de que el artista saliera al escenario, el presentador anunció su número — sujetos distintos «артист» y «конферансье», verbo conjugado «вышел» en pasado СВ); «До того как вы послушаете оперу или посмотрите балет, прочитайте краткое содержание произведения» (antes de que escuchéis la ópera, leed el libreto — sujetos distintos «вы» y (implícito) «вы», verbo conjugado «послушаете» en futuro). El libro destaca una «Обратите внимание!» sobre la equivalencia entre la cláusula conjugada y el infinitivo: «До того как журналист написал статью, он побывал на выставке» (= «До того как написать статью, журналист побывал») — ambas son correctas y significan lo mismo; la elección depende de si se quiere explicitar el sujeto o no. El SEGUNDO subgrupo es el de las conjunciones de DESPUÉS (la acción de la subordinada es ANTERIOR a la principal y la DESENCADENA): «когда...», «после того как...» y «как только...». Estas conjunciones indican que la acción subordinada (en СВ, puntual acabada) ocurre primero y provoca o precede a la acción principal. Los ejemplos: «Когда спектакль закончился, зрители долго аплодировали артистам и дарили им цветы» (cuando terminó la obra, los espectadores aplaudieron mucho y regalaron flores — «закончился» es СВ pasado); «После того как актёр Евгений Миронов сыграл главную роль в фильме „Мусульманин“, он стал очень популярен» (después de que el actor Yevgueni Mironov interpretó el papel principal en la película «El musulmán», se hizo muy famoso — «сыграл» es СВ pasado); «Как только зрители собрались, в зале погас свет и спектакль начался» (en cuanto se reunieron los espectadores, se apagó la luz en la sala y empezó la obra — «собрались» es СВ pasado). La REGLA ASPECTUAL es que la subordinada de secuencia DESPUÉS va en СВ (acción puntual acabada que desencadena la principal): «когда закончился» (СВ), «после того как сыграл» (СВ), «как только собрались» (СВ). Esta es la distinción clave con la simultaneidad: simultaneidad → НСВ («когда учился» = cuando estudiaba); secuencia → СВ («когда закончил» = cuando terminó). La conjunción «как только» añade un matiz de INMEDIATEZ: la acción principal ocurre inmediatamente después de la subordinada («en cuanto...», «tan pronto como...»). La trampa del hispanohablante es triple. Primera: el español usa «antes de» + infinitivo siempre («antes de escuchar la ópera, lee el libreto»), sin distinguir si los sujetos son el mismo o distintos. El ruso usa el infinitivo SOLO si los sujetos coinciden; si son distintos, usa una cláusula completa con verbo conjugado en futuro o pasado: «Прежде чем художник начнёт, он должен» (antes de que el pintor empiece, debe). Segunda: el español usa «después de que» con subjuntivo presente o pasado («después de que terminó / después de que termine»), mientras que el ruso usa «после того как» + СВ indicativo (pasado o futuro): «после того как сыграл» (pasado), «после того как сыграет» (futuro). Tercera: el español usa «en cuanto» con subjuntivo futuro («en cuanto se reúnan»), mientras que el ruso usa «как только» + СВ (pasado o futuro): «как только собрались» (pasado), «как только соберутся» (futuro). La consolidación de las conjunciones secuenciales permite al estudiante expresar el orden sucesivo de dos acciones con el aspecto y la estructura correctos (infinitivo vs cláusula, СВ en la subordinada).",
        en: "SEQUENCE in complex sentences expresses that two actions occur in SUCCESSIVE ORDER. Two subgroups. FIRST: BEFORE conjunctions (subordinate prior to main): «до того как», «перед тем как», «прежде чем» (all mean «before», with nuances: до того как = general; перед тем как = right before; прежде чем = before). SYNTACTIC RULE: if same SUBJECT → subordinate in INFINITIVE: «До того как стать дирижёром, Спиваков выступал»; if different subjects → full clause with conjugated verb: «Прежде чем художник начнёт, он должен». The book shows equivalence: «До того как журналист написал = До того как написать, журналист побывал». SECOND: AFTER conjunctions (subordinate prior and triggers main): «когда», «после того как», «как только». Subordinate verb in PERFECTIVE: «Когда закончился» (СВ), «После того как сыграл» (СВ), «Как только собрались» (СВ). «Как только» adds immediacy («as soon as»). ASPECT RULE: AFTER sequence → perfective (simultaneity would be imperfective). Traps: Spanish «antes de» + infinitive always → Russian infinitive only if same subject, else full clause; Spanish «después de que» + subjunctive → Russian «после того как» + perfective indicative; Spanish «en cuanto» + subjunctive → Russian «как только» + perfective.",
      },
      why: {
        es: "El español expresa la secuencia con conjunciones que usan SIEMPRE el infinitivo en la subordinada de ANTES («antes de escuchar la ópera, lee el libreto») y el indicativo o subjuntivo en la subordinada de DESPUÉS («después de que terminó / después de que termine», «en cuanto se reúnan»). No distingue el aspecto del verbo. El ruso, en cambio, aplica TRES reglas que el español no tiene. Primera: la subordinada de ANTES va en INFINITIVO si los sujetos son el mismo, y en cláusula completa con verbo conjugado si son distintos. Segunda: la subordinada de DESPUÉS va en СВ (perfectivo, acción puntual acabada), marcando así la secuencia. Tercera: el ruso no tiene subjuntivo y usa el futuro indicativo para las subordinadas futuras. La razón estructural es que el ruso trata la SUCESIÓN como una categoría que se marca en el ASPECTO (СВ = punto cerrado que precede y desencadena) y en la ESTRUCTURA (infinitivo vs cláusula según el sujeto). Para el hispanohablante, la pista más útil es preguntarse DOS cosas: (1) ¿los sujetos de ambas cláusulas son el mismo? → si sí, infinitivo en la ANTES («прежде чем начать»); si no, cláusula conjugada («прежде чем художник начнёт»). (2) ¿la subordinada es de ANTES o de DESPUÉS? → ANTES usa «до того как / перед тем как / прежде чем»; DESPUÉS usa «когда / после того как / как только» + СВ. La segunda pista es el ASPECTO СВ en la subordinada de DESPUÉS: «после того как сыграл» (СВ), «как только собрались» (СВ). La tercera pista es el matiz: «перед тем как» = justo antes (inmediato); «как только» = en cuanto (inmediatez); «до того как» y «прежде чем» = antes (general). La cuarta pista es que la ANTES admite infinitivo (СВ) o futuro conjugado: «прежде чем начать» (inf.) o «прежде чем начнёт» (futuro). La consolidación de las conjunciones secuenciales permite al estudiante ordenar dos acciones en el tiempo con la gramática rusa correcta.",
        en: "Spanish expresses sequence with conjunctions that ALWAYS use the infinitive in BEFORE subordinates («antes de escuchar») and indicative/subjunctive in AFTER subordinates («después de que terminó/termine», «en cuanto se reúnan»). Does not distinguish aspect. Russian applies THREE rules Spanish lacks. (1) BEFORE subordinate in INFINITIVE if same subject, full clause if different. (2) AFTER subordinate in PERFECTIVE (closed point that precedes and triggers). (3) No subjunctive; future indicative for future subordinates. Structural reason: Russian treats SUCCESSION as marked by ASPECT (perfective) and STRUCTURE (infinitive vs clause by subject). Clue 1: ask TWO things — same subject? (→ infinitive in BEFORE); BEFORE or AFTER? (→ different conjunctions). Clue 2: PERFECTIVE in AFTER subordinate. Clue 3: nuances — «перед тем как» = right before; «как только» = as soon as; «до того как/прежде чем» = before. Clue 4: BEFORE admits infinitive (perfective) or future conjugated.",
      },
      table: {
        caption: {
          es: "Таблица · Conjunciones de secuencia (antes + inf./cláusula; después + СВ)",
          en: "Table · Sequence conjunctions (before + inf./clause; after + perfective)",
        },
        headers: [
          { es: "relación", en: "relation" },
          { es: "conjunción", en: "conjunction" },
          { es: "estructura", en: "structure" },
          { es: "ejemplo", en: "example" },
        ],
        rows: [
          { label: { es: "antes (mismo suj.)", en: "before (same subj.)" }, cells: ["до того как", "infinitivo", "До того как стать дирижёром, выступал скрипачом"] },
          { label: { es: "justo antes", en: "right before" }, cells: ["перед тем как", "infinitivo o cláusula", "Перед тем как дать концерт, репетировали"] },
          { label: { es: "antes", en: "before" }, cells: ["прежде чем", "infinitivo o cláusula", "Прежде чем создать монумент, много работал"] },
          { label: { es: "antes (suj. dist.)", en: "before (diff. subj.)" }, cells: ["прежде чем", "cláusula + futuro", "Прежде чем художник начнёт, он должен сделать"] },
          { label: { es: "después", en: "after" }, cells: ["когда + СВ", "cláusula + СВ", "Когда закончился спектакль, аплодировали"] },
          { label: { es: "después de que", en: "after" }, cells: ["после того как + СВ", "cláusula + СВ", "После того как сыграл роль, стал популярным"] },
          { label: { es: "en cuanto", en: "as soon as" }, cells: ["как только + СВ", "cláusula + СВ", "Как только собрались, погас свет"] },
        ],
      },
      examples: [
        { ru: "До того как стать дирижёром, Спиваков выступал как скрипач. (antes, inf., mismo suj.)", es: "Antes de convertirse en director, Spivakov actuaba como violinista.", en: "Before becoming a conductor, Spivakov performed as a violinist." },
        { ru: "Прежде чем художник начнёт работать, он должен сделать рисунки. (antes, cláusula, fut.)", es: "Antes de que el pintor empiece a trabajar, debe hacer dibujos.", en: "Before the painter starts working, he must make drawings." },
        { ru: "После того как актёр сыграл главную роль, он стал очень популярен. (después, СВ)", es: "Después de que el actor interpretó el papel principal, se hizo muy famoso.", en: "After the actor played the lead role, he became very popular." },
        { ru: "Как только зрители собрались, в зале погас свет. (en cuanto, СВ)", es: "En cuanto se reunieron los espectadores, se apagó la luz.", en: "As soon as the audience gathered, the lights went out." },
        { ru: "Когда спектакль закончился, зрители долго аплодировали. (cuando, СВ)", es: "Cuando terminó la obra, los espectadores aplaudieron mucho.", en: "When the play ended, the audience applauded for a long time." },
        { ru: "Перед тем как дать концерт, артисты очень много репетировали. (justo antes, inf.)", es: "Justo antes de dar el concierto, los artistas ensayaron mucho.", en: "Right before giving the concert, the artists rehearsed a lot." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa: «Antes de ser director, Spivakov actuaba como violinista».", en: "Complete: 'Before becoming a conductor, Spivakov played as a violinist'." },
          ru: "___ стать дирижёром, Спиваков выступал как скрипач.",
          options: ["до того как", "после того как", "как только", "пока не"],
          answer: "до того как",
          explanation: { es: "«до того как + infinitivo» (mismo sujeto): «до того как стать дирижёром». «после того как» sería después.", en: "«до того как + infinitive» (same subject)." },
          trap: { es: "Trampa: «после того как» = después; «до того как» = antes. Aquí es antes → «до того как».", en: "Trap: «после того как» = after; «до того как» = before." },
        },
        {
          prompt: { es: "Completa: «Después de que el actor interpretó el papel principal, se hizo muy popular».", en: "'After the actor played the main role, he became very popular'" },
          ru: "___ актёр сыграл главную роль, он стал очень популярен.",
          options: ["после того как", "до того как", "прежде чем", "пока"],
          answer: "после того как",
          explanation: { es: "«после того как + СВ» = después de que: «после того как сыграл». La subordinada va en СВ (сыграл).", en: "«после того как + perfective» = after: «после того как сыграл»." },
          trap: { es: "Trampa: «прежде чем» = antes; «после того как» = después. Aquí es después → «после того как».", en: "Trap: «прежде чем» = before; «после того как» = after." },
        },
        {
          prompt: { es: "Completa: «En cuanto se reunieron los espectadores, se apagaron las luces de la sala».", en: "'As soon as the spectators gathered, the lights in the hall went out'" },
          ru: "___ зрители собрались, в зале погас свет.",
          options: ["как только", "до того как", "пока не", "в то время как"],
          answer: "как только",
          explanation: { es: "«как только + СВ» = en cuanto: «как только собрались». Expresa inmediatez. «собрались» es СВ.", en: "«как только + perfective» = as soon as." },
          trap: { es: "Trampa: «пока не» = hasta que; «в то время как» = mientras; «как только» = en cuanto.", en: "Trap: «как только» = as soon as." },
        },
      ],
    },

    // ---- 8.5 Реальное условие: если + futuro/presente, (то)... ----
    {
      id: "b3l8-conditional-real",
      title: {
        es: "Реальное условие: если + futuro/presente, (то)... (+ если + инф.)",
        en: "Real condition: если + future/present, (то)... (+ если + inf.)",
      },
      ruleStructured: {
        lead: {
          es: "La CONDICIÓN REAL (реальное условие) expresa una situación POSIBLE que puede cumplirse en el presente o en el futuro. Se construye con «если..., (то)...» donde la subordinada lleva un verbo en FUTURO o PRESENTE, y la principal lleva (то) + futuro o presente. «Если я куплю билеты, то мы пойдём сегодня на концерт» (si compro entradas, iremos hoy al concierto — subordinada en futuro «куплю», principal en futuro «пойдём»). Existe la forma IMPERSONAL con infinitivo: «Если купить билеты, то можно пойти» (si se compran entradas, se puede ir). Y las formas BREVES sin «то» para condiciones inmediatas o habituales: «Если хочешь, пойдём» (si quieres, vamos), «Если будет трудно, помогу» (si es difícil, ayudaré).",
          en: "The REAL CONDITION expresses a POSSIBLE situation that can be fulfilled in present or future. Constructed with «если..., (то)...» where the subordinate has a FUTURE or PRESENT verb, and the main has (то) + future/present. «Если я куплю билеты, то мы пойдём» (if I buy, we'll go). Impersonal form with infinitive: «Если купить, то можно». Brief forms without «то»: «Если хочешь, пойдём».",
        },
        points: [
          { tag: { es: "если + futuro, то + futuro", en: "если + future, то + future" }, text: { es: "Condición real futura: «Если я куплю билеты, то мы пойдём сегодня на концерт» (sub. «куплю» futuro, pral. «пойдём» futuro); «Если мы поедем на метро, то мы доедем очень быстро» (sub. «поедем» fut., pral. «доедем» fut.).", en: "Future real condition: «Если куплю, то пойдём» (sub. future, main future)." } },
          { tag: { es: "если + инф., то + можно", en: "если + inf., то + можно" }, text: { es: "Forma IMPERSONAL con infinitivo (condición general): «Если купить билеты, то можно пойти на концерт» (si se compran entradas, se puede ir); «Если поехать на метро, то можно доехать быстро». No hay sujeto explícito.", en: "IMPERSONAL form with infinitive (general condition): «Если купить, то можно». No explicit subject." } },
          { tag: { es: "breves sin «то»", en: "brief without «то»" }, text: { es: "Condiciones inmediatas o habituales sin «то»: «Если хочешь, пойдём» (si quieres, vamos); «Если будет трудно, помогу» (si es difícil, ayudaré); «Если надо, возьми» (si hace falta, toma); «Если не можешь, позвони» (si no puedes, llama).", en: "Immediate or habitual conditions without «то»: «Если хочешь, пойдём»; «Если будет трудно, помогу»." } },
          { tag: { es: "(то) es opcional", en: "(то) is optional" }, text: { es: "La partícula «то» en la principal es OPCIONAL: «Если я куплю, то мы пойдём» = «Если я куплю, мы пойдём». «То» refuerza la conexión pero no es obligatoria. Se usa más en estilo formal.", en: "The particle «то» in the main is OPTIONAL: «Если я куплю, то мы пойдём» = «Если я куплю, мы пойдём». «То» reinforces but isn't obligatory." } },
          { tag: { es: "aspecto en la subordinada", en: "aspect in subordinate" }, text: { es: "En la condición real, la subordinada suele llevar el FUTURO perfecto (СВ) si la condición es puntual: «Если я куплю» (СВ fut.). Si la condición es un proceso o habitual, puede llevar НСВ presente: «Если ты часто слушаешь музыку» (НСВ pres., habitual).", en: "In real condition, the subordinate usually has FUTURE perfective if punctual: «Если я куплю» (СВ fut.). If process/habitual, imperfective present: «Если ты слушаешь» (НСВ pres.)." } },
          { tag: { es: "condición en oración simple", en: "condition in simple sentence" }, text: { es: "La condición real puede expresarse en oración simple con «при + П.(6)»: «При чтении газет на иностранном языке нужен словарь» = «Если вы будете читать газеты...»; «При желании научиться играть на гитаре, купите самоучитель» = «Если хотите научиться...»; «При необходимости пользуйтесь Интернетом» = «Если нужно».", en: "Real condition can be in simple sentence with «при + prep.»: «При чтении газет = если будете читать»; «При желании = если хотите»; «При необходимости = если нужно»." } },
        ],
      },
      rule: {
        es: "La CONDICIÓN REAL (реальное условие) expresa una situación que puede CUMPLIRSE realmente en el presente o en el futuro, es decir, una condición posible y no contrafactual. Se construye con la conjunción «если...» (si) en la cláusula subordinada, y la partícula correlativa «(то)...» (entonces) opcional en la cláusula principal. El libro la presenta en la pág 277 contrastándola con la condición irreal. La estructura básica es: «Если + S1 + V(futuro o presente), (то) + S2 + V(futuro o presente)». Los ejemplos del libro: «Если я куплю билеты, то мы пойдём сегодня на концерт» (si yo compro las entradas, entonces iremos hoy al concierto — la subordinada lleva «куплю» en futuro perfectivo СВ, y la principal lleva «пойдём» en futuro); «Если мы поедем на метро, то мы доедем до нужного места очень быстро» (si vamos en metro, llegaremos muy rápido — «поедем» futuro СВ, «доедем» futuro СВ). Nótese que el ruso usa el FUTURO en ambas cláusulas de la condición real futura, mientras que el español usa el presente en la subordinada («si compro») y el futuro en la principal («iremos»). Existe una forma IMPERSONAL con infinitivo, que expresa una condición general sin sujeto explícito: «Если купить билеты, то можно пойти сегодня на концерт» (si se compran entradas, se puede ir hoy al concierto); «Если поехать на метро, то можно доехать до нужного места очень быстро» (si se va en metro, se puede llegar muy rápido). Esta forma con infinitivo + «можно» es muy frecuente en instrucciones y consejos generales. Existen también formas BREVES sin la partícula «то», usadas en condiciones inmediatas o habituales: «Если хочешь, пойдём» (si quieres, vamos — invitación inmediata); «Если будет трудно, помогу» (si es difícil, ayudaré — condición futura); «Если надо, возьми» (si hace falta, tómalo); «Если не можешь сделать, не обещай» (si no puedes hacerlo, no lo prometas); «Если не нравится, не ешь» (si no te gusta, no lo comas); «Если не сможешь, позвони» (si no puedes, llama); «Если увижу, скажу» (si lo veo, lo diré). En estas formas breves, la subordinada y la principal están más estrechamente unidas y «то» se omite. La partícula «то» en la principal es OPCIONAL: «Если я куплю, то мы пойдём» = «Если я куплю, мы пойдём». «То» refuerza la conexión lógica pero no es obligatoria; se usa más en estilo formal y escrito. La REGLA ASPECTUAL es que en la condición real, la subordinada suele llevar el FUTURO PERFECTIVO (СВ) si la condición es puntual y futura: «Если я куплю» (СВ futuro, si compraré y acabaré). Si la condición es un PROCESO o HABITUAL, puede llevar el НСВ en presente: «Если ты часто и с удовольствием слушаешь музыку» (si escuchas a menudo y con gusto — habitual, НСВ presente). La elección del aspecto depende del matiz: СВ futuro = condición puntual que se cumplirá o no; НСВ presente = condición habitual o procesual. La CONDICIÓN REAL también puede expresarse en la ORACIÓN SIMPLE mediante la preposición «при + П.(6)» (preposicional), que equivale a «если»: «При чтении газет и журналов на иностранном языке вам обязательно нужен будет словарь» = «Если вы будете читать газеты y журналы на un idioma extranjero, necesitaréis un diccionario»; «При желании научиться играть на гитаре вы можете купить самоучитель» = «Si queréis aprender a tocar la guitarra, podéis comprar un método»; «Пользуйтесь Интернетом при необходимости быстро получить информацию» = «Usad Internet si necesitáis obtener información rápidamente». Las expresiones fijas más frecuentes con «при» son: «при желании» (si se quiere), «при необходимости» (si hace falta), «при возможности» (si se puede), «при организации» (al organizar), «при исследовании» (al investigar), «при использовании» (al usar). La trampa del hispanohablante es triple. Primera: el español usa el PRESENTE en la subordinada de la condición real futura («si compro entradas, iremos»), mientras que el ruso usa el FUTURO en ambas cláusulas: «Если я куплю, то мы пойдём» (futuro + futuro). El hispanohablante tiende a usar el presente en la subordinada rusa por influencia del español (*«если я покупаю» = incorrecto para condición futura). Segunda: el español usa «si» + infinitivo impersonal solo en ciertos contextos («si comprar entradas, se puede ir» es poco natural), mientras que el ruso usa frecuentemente «Если + infinitivo, то можно» para condiciones generales. Tercera: la forma con «при + П.» es específica del ruso y no tiene equivalente directo en español (se traduce como «si» o «al + infinitivo»). La consolidación de la condición real permite al estudiante expresar situaciones posibles con la gramática correcta (futuro en ambas cláusulas, aspecto СВ o НСВ según el matiz, «при + П.» en oración simple).",
        en: "The REAL CONDITION expresses a situation that CAN be fulfilled in present or future (possible, not counterfactual). Constructed with «если...» (if) in the subordinate, and optional «(то)...» (then) in the main. Structure: «Если + S1 + V(future/present), (то) + S2 + V(future/present)». Examples: «Если я куплю билеты, то мы пойдём» (sub. «куплю» future perfective, main «пойдём» future); «Если мы поедем на метро, то доедем быстро». Russian uses FUTURE in both clauses of future real condition (Spanish uses present in sub.). Impersonal with infinitive: «Если купить, то можно» (general condition). Brief without «то»: «Если хочешь, пойдём» (immediate); «Если будет трудно, помогу»; «Если надо, возьми». «То» is OPTIONAL. ASPECT: subordinate usually future perfective if punctual («Если я куплю»); imperfective present if habitual («Если ты слушаешь»). In SIMPLE SENTENCE: «при + prep.» = «если»: «При чтении газет = если будете читать»; «При желании = если хотите»; «При необходимости = если нужно». Traps: Spanish present in sub. → Russian future in both; «Если + inf., то можно» is frequent in Russian; «при + prep.» is specific to Russian.",
      },
      why: {
        es: "El español expresa la condición real futura con el PRESENTE de indicativo en la subordinada y el FUTURO en la principal: «si compro entradas, iremos al concierto». Esta asimetría temporal (presente + futuro) es una regla fija del español. El ruso, en cambio, usa el FUTURO en AMBAS cláusulas: «Если я куплю, то мы пойдём» (futuro + futuro). La razón estructural es que el ruso trata la condición real futura como una proyección al futuro en su totalidad: tanto la condición como la consecuencia se sitúan en el futuro, y ambas llevan futuro. El español, por influencia de la lógica latina, usa el presente en la subordinada para marcar que la condición es «actual» o «hipotética presente», y el futuro solo en la principal. Para el hispanohablante, la pista más útil es recordar que el ruso usa el FUTURO en la subordinada de «если»: «Если я куплю» (no *«если я покупаю»). La segunda pista es la partícula «то» (opcional): «Если куплю, то пойдём» o «Если куплю, пойдём» — ambas correctas. La tercera pista es el ASPECTO: СВ futuro para condición puntual («Если я куплю» = si compro y acabó); НСВ presente para condición habitual («Если ты часто слушаешь» = si sueles escuchar). La cuarta pista es la forma impersonal con infinitivo + «можно»: «Если купить, то можно пойти» (si se compran, se puede ir) — muy frecuente en consejos generales. La quinta pista es la condición en oración simple con «при + П.»: «при желании» (si se quiere), «при необходимости» (si hace falta), «при чтении» (si se lee). La consolidación de la condición real permite al estudiante expresar situaciones posibles con la gramática correcta y evitar el error de usar el presente en la subordinada futura.",
        en: "Spanish expresses future real condition with PRESENT indicative in subordinate and FUTURE in main: «si compro, iré» (present + future). Russian uses FUTURE in BOTH clauses: «Если я куплю, то мы пойдём» (future + future). Structural reason: Russian treats future real condition as a complete future projection — both condition and consequence are in the future. Clue 1: Russian uses FUTURE in «если» subordinate («Если я куплю», not *«если я покупаю»). Clue 2: «то» is optional. Clue 3: ASPECT — perfective future for punctual («Если я куплю»); imperfective present for habitual («Если ты слушаешь»). Clue 4: impersonal infinitive + «можно»: «Если купить, то можно» (frequent in general advice). Clue 5: condition in simple sentence with «при + prep.»: «при желании» (if wanting), «при необходимости» (if needed), «при чтении» (if reading).",
      },
      table: {
        caption: {
          es: "Таблица · Реальное условие: если + futuro/presente (+ то); если + инф.; при + П.",
          en: "Table · Real condition: если + future/present (+ то); если + inf.; при + prep.",
        },
        headers: [
          { es: "forma", en: "form" },
          { es: "estructura", en: "structure" },
          { es: "uso", en: "use" },
          { es: "ejemplo", en: "example" },
        ],
        rows: [
          { label: { es: "real futura", en: "real future" }, cells: ["если + fut., (то) + fut.", "condición puntual futura", "Если я куплю, то мы пойдём на концерт"] },
          { label: { es: "impersonal", en: "impersonal" }, cells: ["если + инф., то + можно", "condición general", "Если купить билеты, то можно пойти"] },
          { label: { es: "breve", en: "brief" }, cells: ["если + pres., sin «то»", "inmediata/habitual", "Если хочешь, пойдём; Если будет трудно, помогу"] },
          { label: { es: "habitual", en: "habitual" }, cells: ["если + НСВ pres.", "condición habitual", "Если ты часто слушаешь музыку, ..."] },
          { label: { es: "or. simple: при", en: "simple: при" }, cells: ["при + П.(6)", "condición en or. simple", "При чтении газет нужен словарь = если будете читать"] },
          { label: { es: "при (fijos)", en: "при (fixed)" }, cells: ["при желании/необходимости", "expresiones fijas", "При желании научиться = если хотите научиться"] },
        ],
      },
      examples: [
        { ru: "Если я куплю билеты, то мы пойдём сегодня на концерт. (real futura, СВ)", es: "Si compro entradas, iremos hoy al concierto.", en: "If I buy tickets, we'll go to the concert today." },
        { ru: "Если поехать на метро, то можно доехать очень быстро. (impersonal, inf.)", es: "Si se va en metro, se puede llegar muy rápido.", en: "If one takes the metro, one can get there very fast." },
        { ru: "Если хочешь, пойдём в кино. (breve, sin «то»)", es: "Si quieres, vamos al cine.", en: "If you want, let's go to the cinema." },
        { ru: "Если будет трудно, помогу. (breve, fut.)", es: "Si es difícil, ayudaré.", en: "If it's hard, I'll help." },
        { ru: "При чтении газет на иностранном языке нужен словарь. (= если будете читать)", es: "Al leer periódicos en un idioma extranjero hace falta un diccionario.", en: "When reading foreign-language newspapers, a dictionary is needed." },
        { ru: "При желании научиться играть на гитаре, купите самоучитель. (= если хотите)", es: "Si queréis aprender a tocar la guitarra, comprad un método.", en: "If you want to learn guitar, buy a tutorial." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa: «Si compro entradas, iremos al concierto».", en: "Complete: 'If I buy tickets, we will go to the concert'." },
          ru: "___ я ___ билеты, то мы пойдём на концерт. (купить)",
          options: ["если / куплю", "если / покупаю", "если / купил", "если / покупал"],
          answer: "если / куплю",
          explanation: { es: "Condición real futura → FUTURO en ambas: «Если я куплю, то мы пойдём». El español usa presente («si compro»); el ruso usa futuro («куплю»).", en: "Future real condition → FUTURE in both: «Если я куплю»." },
          trap: { es: "Trampa: el español usa presente en la sub. («si compro»); el ruso usa futuro («куплю»), no presente (*«покупаю»).", en: "Trap: Spanish present; Russian future." },
        },
        {
          prompt: { es: "Completa: «Si se compran entradas, se puede ir al concierto».", en: "Complete: 'If tickets are bought, one can go to the concert'." },
          ru: "___ билеты, то можно пойти на концерт. (купить)",
          options: ["Если купить", "Если куплю", "Если покупаю", "Если купил"],
          answer: "Если купить",
          explanation: { es: "Forma impersonal con infinitivo: «Если купить, то можно» (condición general, sin sujeto explícito).", en: "Impersonal with infinitive: «Если купить, то можно»." },
          trap: { es: "Trampa: «Если куплю» es personal (1.ª sg.); la impersonal usa infinitivo «купить».", en: "Trap: «Если куплю» is personal; impersonal uses infinitive." },
        },
        {
          prompt: { es: "Completa: «Usad Internet si hace falta conseguir información».", en: "Complete: 'Use the Internet if you need to get information'." },
          ru: "Пользуйтесь Интернетом ___ необходимости получить информацию.",
          options: ["при", "если", "до", "после"],
          answer: "при",
          explanation: { es: "«при + П.(6)» = condición en or. simple: «при необходимости» = si hace falta. Equivale a «если нужно».", en: "«при + prep.» = condition in simple sentence: «при необходимости»." },
          trap: { es: "Trampa: «если» introduciría una subordinada; «при + П.» expresa la condición en or. simple.", en: "Trap: «если» = subordinate; «при + prep.» = simple sentence." },
        },
      ],
    },

    // ---- 8.6 Ирреальное условие: если бы + pasado + бы (+ условие contrafactual) ----
    {
      id: "b3l8-conditional-irreal",
      title: {
        es: "Ирреальное условие: если бы + pasado + бы (condición contrafactual) + деепричастный оборот",
        en: "Irreal condition: если бы + past + бы (counterfactual) + gerund phrase",
      },
      ruleStructured: {
        lead: {
          es: "La CONDICIÓN IRREAL (ирреальное условие, contrafactual) expresa una situación que NO se cumplió (pasado) o que es imposible/hipotética. Se construye con «если бы... + pasado, (то)... + бы + pasado» (o «(то)... + бы + pasado»): la partícula «бы» aparece DESPUÉS de «если» en la subordinada y DESPUÉS de «то» (o tras la primera palabra) en la principal; AMBOS verbos van en PASADO (-л). «Если бы я купил билеты, то мы пошли бы на концерт» (si hubiera comprado entradas, habríamos ido — la condición NO se cumplió). Hay DOS posiciones válidas de «бы» en la principal: «то мы пошли бы» o «то мы бы пошли». El деепричастный оборот también puede expresar condición irreal/general: «Побывав на фестивале, вы увидите» = «Если побываете, увидите».",
          en: "The IRREAL CONDITION (counterfactual) expresses a situation that did NOT occur (past) or is impossible/hypothetical. Constructed with «если бы... + past, (то)... + бы + past»: the particle «бы» appears AFTER «если» in the subordinate and AFTER «то» (or first word) in the main; BOTH verbs in PAST (-л). «Если бы я купил билеты, то мы пошли бы» (if I had bought, we would have gone). TWO valid positions of «бы» in main: «то мы пошли бы» or «то мы бы пошли».",
        },
        points: [
          { tag: { es: "estructura: если бы + pasado", en: "structure: если бы + past" }, text: { es: "«Если бы + S1 + V-л(-а,-и), (то) + S2 + V-л(-а,-и) + бы»: «Если бы я купил билеты, то мы пошли бы на концерт» (sub. «бы я купил» pasado, pral. «пошли бы» pasado+бы). Ambos verbos en pasado.", en: "«Если бы + S1 + V-л, (то) + S2 + V-л + бы»: both verbs in past." } },
          { tag: { es: "«бы» tras «если»", en: "«бы» after «если»" }, text: { es: "La partícula «бы» va INMEDIATAMENTE después de «если»: «если бы я купил» (no *«если я бы купил»). «Бы» marca el modo irreal en la subordinada.", en: "The particle «бы» goes IMMEDIATELY after «если»: «если бы я купил» (not *«если я бы»)." } },
          { tag: { es: "«бы» en la principal (2 posiciones)", en: "«бы» in main (2 positions)" }, text: { es: "En la principal, «бы» puede ir DESPUÉS del verbo o DESPUÉS de «то»/primera palabra: «то мы пошли бы» (después del verbo) = «то мы бы пошли» (después de «то»). Ambas son correctas y equivalentes.", en: "In main, «бы» can go AFTER the verb or AFTER «то»/first word: «то мы пошли бы» = «то мы бы пошли». Both correct." } },
          { tag: { es: "ambos verbos en pasado", en: "both verbs in past" }, text: { es: "AMBOS verbos (subordinada y principal) van en PASADO (-л): «Если бы я купил, то мы пошли бы» (купил, пошли = pasado). Incluso si la condición es contrafactual presente, los verbos van en pasado: «Если бы я был богат, я бы купил дом» (si fuera rico, compraría una casa).", en: "BOTH verbs in PAST (-л): «Если бы я купил, то мы пошли бы». Even for present counterfactual, verbs in past." } },
          { tag: { es: "contrafactual pasado vs presente", en: "past vs present counterfactual" }, text: { es: "PASADO: «Если бы я купил билеты, то мы пошли бы» (si hubiera comprado, habríamos ido — no compré, no fuimos). PRESENTE: «Если бы я был богат, я бы купил дом» (si fuera rico, compraría — no soy rico). Ambos usan pasado + бы; el contexto distingue el tiempo.", en: "PAST: «Если бы я купил, пошли бы» (had bought, would have gone). PRESENT: «Если бы я был богат, купил бы» (were rich, would buy). Both past + бы." } },
          { tag: { es: "деепричастный оборот (condición)", en: "gerund phrase (condition)" }, text: { es: "El деепричастный оборот puede expresar condición (recap L7): «Побывав на фестивале, вы увидите лучшие спектакли» = «Если побываете на фестивале, увидите»; «Изучая язык, старайтесь говорить» = «Если изучаете, старайтесь»; «Выбирая книгу, вспомните» = «Если выбираете, вспомните».", en: "The gerund phrase can express condition (recap L7): «Побывав на фестивале = если побываете»; «Изучая язык = если изучаете»." } },
          { tag: { es: "«если бы» sin «то»", en: "«если бы» without «то»" }, text: { es: "Formas breves sin «то»: «Если бы я знал...» (si hubiera sabido); «Если бы я мог...» (si pudiera); «Если бы я умел петь и играть на гитаре, я бы стал музыкантом» (si supiera cantar y tocar la guitarra, sería músico).", en: "Brief forms without «то»: «Если бы я знал...»; «Если бы я мог...»; «Если бы я умел петь, я бы стал музыкантом»." } },
        ],
      },
      rule: {
        es: "La CONDICIÓN IRREAL (ирреальное условие, contrafactual) expresa una situación que NO se cumplió en el pasado (condición contrafactual pasada) o que es imposible/hipotética en el presente (condición contrafactual presente). Se construye con una estructura muy específica que el libro presenta en la pág 277: «Если бы... + S1 + V-л(-а, -и), (то)... + S2 + V-л(-а, -и) + бы...» (o la variante «(то)... + S2 + бы + V-л(-а, -и)...»). Los elementos son: (1) la conjunción «если» seguida INMEDIATAMENTE de la partícula «бы» (juntas forman «если бы», marcador del modo irreal); (2) el verbo de la subordinada en PASADO (-л, -ла, -ли); (3) la partícula correlativa «(то)» opcional en la principal; (4) el verbo de la principal TAMBIÉN en PASADO (-л); (5) la partícula «бы» en la principal, que puede ir DESPUÉS del verbo («то мы пошли бы») o DESPUÉS de «то»/la primera palabra («то мы бы пошли»). El libro da los ejemplos: «Если бы я купил билеты, то мы пошли бы сегодня на концерт» (si yo hubiera comprado las entradas, habríamos ido hoy al concierto — la condición NO se cumplió: no compré, y por tanto no fuimos); «Если бы мы поехали на метро, то мы доехали бы до нужного места очень быстро» (si hubiéramos ido en metro, habríamos llegado muy rápido). Y la variante con «бы» en otra posición: «Если бы я купил билеты, то мы бы пошли сегодня на концерт» (idéntico significado, «бы» después de «то мы»). El libro presenta un cuadro comparativo «Сравните!» (pág 278) que opone la condición real y la irreal con el MISMO contexto: REAL: «Если в субботу будет хорошая погода, (то) мы поедем за город» (si el sábado hace buen tiempo, iremos al campo — condición real futura, posible). IRREAL: «Если бы в субботу была хорошая погода, мы поехали бы за город» (si el sábado hubiera hecho buen tiempo, habríamos ido al campo — pero hizo mal tiempo y no fuimos); «Если бы в субботу не было дождя, мы бы поехали за город» (si el sábado no hubiera llovido, habríamos ido). Otro par: REAL: «Если мы выйдем из дома пораньше, мы не опоздаем на самолёт» (si salimos temprano, no llegaremos tarde al avión — posible). IRREAL: «Если бы мы вышли из дома пораньше, то мы не опоздали бы на самолёт» / «то мы бы не опоздали» (si hubiéramos salido temprano, no habríamos llegado tarde — pero salimos tarde y llegamos tarde). La DISTINCIÓN entre condición irreal PASADA y PRESENTE se hace por el contexto, no por la forma (ambas usan pasado + бы): PASADA: «Если бы я купил билеты, то мы пошли бы» (si hubiera comprado, habríamos ido — la condición se refiere a un pasado que no se cumplió); PRESENTE: «Если бы я был богат, я бы купил дом» (si fuera rico, compraría una casa — la condición se refiere a un presente que no es cierto: no soy rico). En ambos casos, la estructura es «если бы + pasado, ... + бы + pasado». La REGLA de los DOS verbos en pasado es absoluta: aunque la condición sea contrafactual presente («si fuera rico»), el verbo ruso va en pasado: «Если бы я был богат» (literamente «si yo era rico»). Esto refleja el uso del pasado como marcador del modo irreal en ruso (el ruso no tiene un modo subjuntivo separado; usa el pasado + «бы»). Las formas BREVES sin «то» son frecuentes: «Если бы я знал...» (si hubiera sabido); «Если бы я мог...» (si pudiera); «Если бы я умел петь и играть на гитаре, я бы стал музыкантом» (si supiera cantar y tocar la guitarra, sería músico — condición contrafactual presente). El ДЕЕПРИЧАСТНЫЙ ОБОРОТ también puede expresar una CONDICIÓN (recap de L7), sobre todo en condicional general: «Вы можете увидеть лучшие спектакли российских театров, побывав на театральном фестивале „Золотая маска“» = «Вы можете увидеть, если побываете на фестивале» (podéis ver las mejores obras si visitáis el festival); «Изучая иностранный язык, старайтесь больше говорить» = «Если изучаете, старайтесь» (si estudiáis un idioma, intentad hablar más); «Выбирая книгу в подарок другу, вспомните, какие книги он любит» = «Если выбираете книгу, вспомните» (si elegís un libro de regalo, recordad qué libros le gustan). La trampa del hispanohablante es triple. Primera: el español usa el SUBJUNTIVO pluscuamperfecto para la condición irreal pasada («si hubiera comprado, habríamos ido») y el SUBJUNTIVO imperfecto para la presente («si fuera rico, compraría»). El ruso NO tiene subjuntivo y usa el PASADO + «бы» en ambos casos: «Если бы я купил, пошли бы» (pasada) y «Если бы я был богат, купил бы» (presente). La forma es IDÉNTICA; solo el contexto distingue pasado de presente. Segunda: el hispanohablante tiende a olvidar una de las dos «бы» (la de la subordinada o la de la principal), pero AMBAS son obligatorias: «Если бы я купил, то мы пошли бы» (dos «бы»). Tercera: la posición de «бы» en la principal admite DOS variantes («то мы пошли бы» y «то мы бы пошли»), ambas correctas, lo que puede confundir al estudiante que espera una sola posición. La consolidación de la condición irreal permite al estudiante expresar situaciones contrafactuales con la gramática rusa (pasado + «бы» en ambas cláusulas, sin subjuntivo).",
        en: "The IRREAL CONDITION (counterfactual) expresses a situation that did NOT occur (past) or is impossible/hypothetical (present). Structure: «Если бы + S1 + V-л, (то) + S2 + V-л + бы» (or «(то) + S2 + бы + V-л»). Elements: (1) «если» + «бы» immediately = «если бы» (irreal marker); (2) subordinate verb in PAST (-л); (3) optional «(то)»; (4) main verb ALSO in PAST (-л); (5) «бы» in main, AFTER verb («то мы пошли бы») or AFTER «то»/first word («то мы бы пошли»). Examples: «Если бы я купил билеты, то мы пошли бы» (if I had bought, we would have gone); «Если бы мы поехали на метро, то доехали бы». The book's «Сравните!» contrasts real vs irreal: REAL «Если будет хорошая погода, поедем» (if good weather, we'll go) vs IRREAL «Если бы была хорошая погода, поехали бы» (if it had been good, we would have gone — but it wasn't). DISTINCTION past vs present counterfactual by context (both use past + бы): PAST «Если бы я купил, пошли бы» (had bought, would have gone); PRESENT «Если бы я был богат, купил бы» (were rich, would buy). RULE: BOTH verbs in past, even for present counterfactual («Если бы я был» = si fuera). Russian has NO subjunctive; uses past + «бы». Brief without «то»: «Если бы я знал...»; «Если бы я умел петь, я бы стал музыкантом». GERUND PHRASE as condition (recap L7): «Побывав на фестивале = если побываете»; «Изучая язык = если изучаете». Traps: Spanish pluperfect/imperfect subjunctive → Russian past + «бы» (same form for past and present); BOTH «бы» obligatory (subordinate + main); TWO valid positions of «бы» in main.",
      },
      why: {
        es: "El español expresa la condición irreal con DOS modos del subjuntivo: el PLUSCUAMPERFECTO para la contrafactual pasada («si hubiera comprado, habríamos ido») y el IMPERFECTO para la contrafactual presente («si fuera rico, compraría»). Estos dos modos son formalmente distintos y marcan claramente el tiempo de la condición. El ruso, en cambio, NO tiene un modo subjuntivo separado y usa el PASADO + la partícula «бы» para AMBAS (pasada y presente): «Если бы я купил, пошли бы» (pasada) y «Если бы я был богат, купил бы» (presente). La forma es IDÉNTICA en ambos casos; solo el contexto distingue si la condición se refiere al pasado (no ocurrió) o al presente (no es cierta). La razón estructural es que el ruso trata el modo irreal como una categoría marcada por el PASADO (como tiempo gramatical «desplazado») + la partícula «бы» (como marcador modal). El pasado funciona aquí como un «pasado modal» o «pasado hipotético», no como un pasado temporal. Para el hispanohablante, la pista más útil es recordar la ESTRUCTURA FIJA: «если бы + pasado, ... + бы + pasado» (dos «бы», dos pasados). La segunda pista es que la primera «бы» va INMEDIATAMENTE después de «если»: «если бы я купил» (no *«если я бы купил»). La tercera pista es que la segunda «бы» va en la principal, con DOS posiciones válidas: «то мы пошли бы» (después del verbo) o «то мы бы пошли» (después de «то»). La cuarta pista es que AMBOS verbos van en pasado (-л), incluso para la contrafactual presente: «Если бы я был богат» (si fuera rico — literalmente «si yo era rico»). La quinta pista es la DISTINCIÓN pasado/presente por contexto: si la condición se refiere a un evento pasado que no ocurrió → contrafactual pasada («Если бы я купил ayer, habríamos ido»); si se refiere a una característica presente que no es cierta → contrafactual presente («Если бы yo fuera rico ahora, compraría»). La sexta pista es el деепричастный оборот como condición general: «побывав = si visita», «изучая = si estudia». La consolidación de la condición irreal permite al estudiante expresar situaciones contrafactuales con la gramática rusa (pasado + «бы», sin subjuntivo).",
        en: "Spanish expresses irreal condition with TWO subjunctive moods: pluperfect for past counterfactual («si hubiera comprado, habríamos ido») and imperfect for present («si fuera rico, compraría»). These are formally distinct. Russian has NO subjunctive and uses PAST + «бы» for BOTH (past and present): «Если бы я купил, пошли бы» (past) and «Если бы я был богат, купил бы» (present). Same form; context distinguishes. Structural reason: Russian treats irreal mood as marked by PAST (as «displaced» tense) + «бы» (modal marker). Past functions as «modal past» or «hypothetical past». Clue 1: FIXED STRUCTURE «если бы + past, ... + бы + past» (two «бы», two pasts). Clue 2: first «бы» IMMEDIATELY after «если»: «если бы я купил». Clue 3: second «бы» in main, TWO positions: «то мы пошли бы» or «то мы бы пошли». Clue 4: BOTH verbs in past (-л), even for present counterfactual. Clue 5: past/present distinction by context. Clue 6: gerund phrase as general condition: «побывав = if visits», «изучая = if studies».",
      },
      table: {
        caption: {
          es: "Таблица · Ирреальное условие: если бы + pasado + бы (2 posiciones) + деепр. оборот",
          en: "Table · Irreal condition: если бы + past + бы (2 positions) + gerund phrase",
        },
        headers: [
          { es: "forma", en: "form" },
          { es: "estructura", en: "structure" },
          { es: "«бы»", en: "«бы»" },
          { es: "ejemplo", en: "example" },
        ],
        rows: [
          { label: { es: "contrafactual pasada", en: "past counterfactual" }, cells: ["если бы + V-л, то + V-л + бы", "2 «бы», 2 pasados", "Если бы я купил, то мы пошли бы"] },
          { label: { es: "variante «бы»", en: "«бы» variant" }, cells: ["если бы + V-л, то + бы + V-л", "2.ª posición de «бы»", "Если бы я купил, то мы бы пошли"] },
          { label: { es: "contrafactual presente", en: "present counterfactual" }, cells: ["если бы + V-л (pasado), бы + V-л", "pasado modal", "Если бы я был богат, я бы купил дом"] },
          { label: { es: "breve sin «то»", en: "brief without «то»" }, cells: ["если бы + V-л, бы + V-л", "sin «то»", "Если бы я знал, я бы позвонил"] },
          { label: { es: "depr. оборот (condición)", en: "gerund phrase (condition)" }, cells: ["деепр. + ..., V", "= si + subordinada", "Побывав на фестивале, увидите = если побываете"] },
          { label: { es: "real vs irreal", en: "real vs irreal" }, cells: ["futuro vs pasado+бы", "contraste", "Если куплю, пойду (real) / Если бы купил, пошёл бы (irreal)"] },
        ],
      },
      examples: [
        { ru: "Если бы я купил билеты, то мы пошли бы сегодня на концерт. (contrafactual pasada)", es: "Si hubiera comprado entradas, habríamos ido hoy al concierto.", en: "If I had bought tickets, we would have gone to the concert today." },
        { ru: "Если бы я купил билеты, то мы бы пошли сегодня на концерт. (variante de «бы»)", es: "Si hubiera comprado entradas, habríamos ido hoy al concierto. (variante)", en: "If I had bought, we would have gone. (variant)" },
        { ru: "Если бы в субботу была хорошая погода, мы поехали бы за город. (contrafactual)", es: "Si el sábado hubiera hecho buen tiempo, habríamos ido al campo.", en: "If the weather had been good on Saturday, we would have gone to the countryside." },
        { ru: "Если бы я был богат, я бы купил большой дом. (contrafactual presente)", es: "Si fuera rico, compraría una casa grande.", en: "If I were rich, I would buy a big house." },
        { ru: "Если бы я умел петь и играть на гитаре, я бы стал музыкантом. (breve)", es: "Si supiera cantar y tocar la guitarra, sería músico.", en: "If I could sing and play guitar, I would be a musician." },
        { ru: "Побывав на фестивале «Золотая маска», вы увидите лучшие спектакли. (= если побываете)", es: "Si visitáis el festival «Máscara de Oro», veréis las mejores obras.", en: "If you visit the Golden Mask festival, you'll see the best shows." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa: «Si hubiera comprado las entradas, habríamos ido al concierto».", en: "Complete: 'If I had bought the tickets, we would have gone to the concert'." },
          ru: "___ я ___ билеты, то мы ___ на концерт. (купить, пойти)",
          options: ["Если бы / купил / пошли бы", "Если / куплю / пойдём", "Если бы / купил / пошли", "Если / купил / пошли бы"],
          answer: "Если бы / купил / пошли бы",
          explanation: { es: "«Если бы + pasado, то + pasado + бы»: «Если бы я купил, то мы пошли бы». Dos «бы», dos pasados.", en: "«Если бы + past, то + past + бы»: two «бы», two pasts." },
          trap: { es: "Trampa: falta una «бы» o un pasado → incorrecto. Ambas «бы» y ambos pasados son obligatorios.", en: "Trap: both «бы» and both pasts obligatory." },
        },
        {
          prompt: { es: "Completa: «Si hubiera comprado las entradas, habríamos ido al concierto».", en: "Complete: 'If I had bought the tickets, we would have gone to the concert'." },
          ru: "Если бы я купил билеты, то мы ___ пошли на концерт.",
          options: ["бы", "не", "же", "ли"],
          answer: "бы",
          explanation: { es: "2.ª posición válida: «то мы бы пошли» («бы» después de «то мы»). Equivale a «то мы пошли бы».", en: "2nd valid position: «то мы бы пошли» («бы» after «то мы»)." },
          trap: { es: "Trampa: «то мы пошли бы» y «то мы бы пошли» son ambas correctas y equivalentes.", en: "Trap: both positions are correct and equivalent." },
        },
        {
          prompt: { es: "Completa: «Si fuera rico, compraría una casa».", en: "Complete: 'If I were rich, I would buy a house'." },
          ru: "___ я ___ богат, я бы купил дом. (быть)",
          options: ["Если бы / был", "Если / буду", "Если бы / буду", "Если / был"],
          answer: "Если бы / был",
          explanation: { es: "Contrafactual presente: pasado modal + бы: «Если бы я был богат» (literalmente «si yo era rico»). El ruso usa pasado incluso para el presente contrafactual.", en: "Present counterfactual: modal past + бы: «Если бы я был» (past even for present)." },
          trap: { es: "Trampa: el español usa subjuntivo imperfecto («fuera»); el ruso usa pasado + бы («был»).", en: "Trap: Spanish imperfect subjunctive; Russian past + бы." },
        },
      ],
    },
  ], // fin subCards

  // ---------- 2. FÓRMULAS (Речевые образцы del урока) ----------
  formulas: [
    {
      id: "b3l8-f1",
      title: { es: "Preposiciones temporales en oración simple (до/перед/после/через/за...до)", en: "Temporal prepositions in simple sentences" },
      patternRu: "{ до + Р.(2) | перед + Т.(5) | накануне + Р.(2) | во время + Р.(2) | после + Р.(2) | через + В.(4) | за + В.(4) + до + Р.(2) | ... назад } + sustantivo",
      pattern: {
        es: "Cada preposición temporal rige un caso específico. ANTES: «до + Р.(2)» (antes), «перед + Т.(5)» (justo antes), «накануне + Р.(2)» (víspera), «за + В.(4) + до + Р.(2)» (tiempo antes). DURANTE: «во время + Р.(2)». DESPUÉS: «после + Р.(2)», «через + В.(4) + после + Р.(2)» (tiempo después). DENTRO/HACE: «через + В.(4)» (dentro), «... назад» (hace). El español usa preposiciones invariables; el ruso distingue el caso.",
        en: "Each temporal preposition governs a specific case. BEFORE: до+gen, перед+inst, накануне+gen, за+acc+до+gen. DURING: во время+gen. AFTER: после+gen, через+acc+после+gen. IN/AGO: через+acc, ...назад.",
      },
      slots: [
        { es: "до + Р.(2): до Нового года (antes de)", en: "до + gen." },
        { es: "перед + Т.(5): перед Новым годом (justo antes)", en: "перед + inst." },
        { es: "накануне + Р.(2): накануне праздника (víspera)", en: "накануне + gen." },
        { es: "во время + Р.(2): во время праздника (durante)", en: "во время + gen." },
        { es: "после + Р.(2): после занятий (después)", en: "после + gen." },
        { es: "через + В.(4): через год (dentro de)", en: "через + acc." },
        { es: "за + В. + до + Р.: за час до экзамена (tiempo antes)", en: "за + acc. + до + gen." },
        { es: "... назад: год назад (hace)", en: "... ago" },
      ],
      examples: [
        { ru: "До Нового года нужно решить, где отмечать праздник. (до + Р.2)", es: "Antes de Año Nuevo hay que decidir dónde celebrar.", en: "Before New Year, decide where to celebrate." },
        { ru: "За час до Нового года собираются гости. (за + В.4 + до + Р.2)", es: "Una hora antes de Año Nuevo se reúnen los invitados.", en: "An hour before New Year, guests gather." },
        { ru: "Через год люди снова будут готовиться к Новому году. (через + В.4)", es: "Dentro de un año la gente volverá a prepararse para Año Nuevo.", en: "In a year, people will prepare for New Year again." },
        { ru: "Экзамены начались два часа назад. (... назад)", es: "Los exámenes empezaron hace dos horas.", en: "The exams started two hours ago." },
      ],
    },
    {
      id: "b3l8-f2",
      title: { es: "Одновременность (пока/когда + НСВ) vs Пока не + СВ (hasta que)", en: "Simultaneity (пока/когда + imperfective) vs Пока не + perfective (until)" },
      patternRu: "{ пока + НСВ (mientras) | когда + НСВ (cuando, simult.) | в то время как + НСВ (mientras tanto) | пока не + СВ (hasta que, «не» no niega) }",
      pattern: {
        es: "SIMULTANEIDAD: «пока + НСВ» = mientras (proceso en curso, sin «не»): «пока рисовал» (mientras pintaba); «когда + НСВ» = cuando (coincidencia); «в то время как + НСВ» = mientras tanto (fondo/contraste). HASTA QUE: «пока не + СВ» = hasta que (la principal continúa hasta la subordinada; la partícula «не» NO niega): «пока не нарисовал» (hasta que terminó). La presencia de «не» cambia el significado y exige СВ.",
        en: "SIMULTANEITY: «пока + imperfective» = while (no «не»): «пока рисовал»; «когда + imperfective» = when; «в то время как» = meanwhile. UNTIL: «пока не + perfective» = until (the «не» does NOT negate): «пока не нарисовал». Presence of «не» changes meaning and requires perfective.",
      },
      slots: [
        { es: "пока + НСВ: пока рисовал (mientras pintaba)", en: "пока + imperfective" },
        { es: "когда + НСВ: когда учатся (cuando estudian)", en: "когда + imperfective" },
        { es: "в то время как + НСВ: в то время как создавался (mientras)", en: "в то время как + imperfective" },
        { es: "пока не + СВ: пока не нарисовал (hasta que terminó)", en: "пока не + perfective" },
        { es: "«не» en «пока не»: NO niega (gramatical)", en: "«не» in «пока не»: does NOT negate" },
        { es: "futuro: когда будет выступать (no subjuntivo)", en: "future indicative (no subjunctive)" },
      ],
      examples: [
        { ru: "Пока художник рисовал портрет, девушка сидела. (пока + НСВ)", es: "Mientras el pintor pintaba el retrato, la chica estaba sentada.", en: "While the painter painted, the girl sat." },
        { ru: "Девушка сидела, пока художник не нарисовал портрет. (пока не + СВ)", es: "La chica estuvo sentada hasta que el pintor terminó el retrato.", en: "The girl sat until the painter finished." },
        { ru: "Когда музыканты учатся, они участвуют в конкурсах. (когда + НСВ)", es: "Cuando los músicos estudian, participan en concursos.", en: "When musicians study, they compete." },
        { ru: "В то время как создавался оркестр, Спиваков был известным. (в то время как)", es: "Mientras se creaba la orquesta, Spivakov era conocido.", en: "While the orchestra was created, Spivakov was known." },
      ],
    },
    {
      id: "b3l8-f3",
      title: { es: "Последовательность: antes (до того как / прежде чем + inf.) y después (после того как / как только + СВ)", en: "Sequence: before (до того как / прежде чем + inf.) and after (после того как / как только + perfective)" },
      patternRu: "{ до того как | перед тем как | прежде чем } + { инф. (mismo sujeto) | cláusula (suj. distinto) } | { когда | после того как | как только } + СВ",
      pattern: {
        es: "ANTES: «до того как / перед тем как / прежде чем» + infinitivo (si mismo sujeto) o cláusula conjugada (si sujetos distintos): «До того как стать дирижёром, выступал» (inf., mismo suj.); «Прежде чем художник начнёт, он должен» (cláusula, suj. dist.). DESPUÉS: «когда / после того как / как только» + СВ (acción puntual que desencadena): «После того как сыграл, стал популярным»; «Как только собрались, погас свет». «как только» = en cuanto (inmediatez).",
        en: "BEFORE: «до того как / перед тем как / прежде чем» + infinitive (same subject) or conjugated clause (different): «До того как стать, выступал»; «Прежде чем художник начнёт». AFTER: «когда / после того как / как только» + perfective: «После того как сыграл, стал»; «Как только собрались». «как только» = as soon as.",
      },
      slots: [
        { es: "antes + inf.: до того как стать (mismo sujeto)", en: "before + inf.: same subject" },
        { es: "antes + cláusula: прежде чем художник начнёт (suj. dist.)", en: "before + clause: different subject" },
        { es: "justo antes: перед тем как дать концерт (inf.)", en: "right before: перед тем как" },
        { es: "después + СВ: после того как сыграл (después de que)", en: "after + perfective" },
        { es: "en cuanto + СВ: как только собрались (inmediatez)", en: "as soon as + perfective" },
        { es: "cuando + СВ: когда закончился (cuando terminó)", en: "when + perfective" },
      ],
      examples: [
        { ru: "До того как стать дирижёром, Спиваков выступал как скрипач. (antes + inf.)", es: "Antes de convertirse en director, Spivakov actuaba como violinista.", en: "Before becoming a conductor, Spivakov played violin." },
        { ru: "Прежде чем художник начнёт работать, он должен сделать рисунки. (antes + cláusula)", es: "Antes de que el pintor empiece, debe hacer dibujos.", en: "Before the painter starts, he must make drawings." },
        { ru: "После того как актёр сыграл роль, он стал популярен. (después + СВ)", es: "Después de que el actor interpretó el papel, se hizo famoso.", en: "After the actor played the role, he became famous." },
        { ru: "Как только зрители собрались, погас свет. (en cuanto + СВ)", es: "En cuanto se reunieron los espectadores, se apagó la luz.", en: "As soon as the audience gathered, the lights went out." },
      ],
    },
    {
      id: "b3l8-f4",
      title: { es: "Условные: если + fut. (real) / если бы + pasado + бы (irreal) / при + П. / деепр.", en: "Conditional: если + fut. (real) / если бы + past + бы (irreal) / при + prep. / gerund" },
      patternRu: "{ если + fut./pres., (то)... (real) | Если + инф., то можно (impersonal) | Если бы + V-л, (то) + V-л + бы (irreal) | при + П.(6) (or. simple) | деепр. оборот (condición) }",
      pattern: {
        es: "REAL: «если + futuro/presente, (то)...»: «Если я куплю, то мы пойдём» (si compro, iremos — futuro en ambas). Impersonal: «Если + инф., то можно». Breve: «Если хочешь, пойдём». IRREAL: «если бы + pasado, (то) + pasado + бы» (o «то + бы + pasado»): «Если бы я купил, то мы пошли бы / то мы бы пошли» (si hubiera comprado, habríamos ido — dos «бы», dos pasados, sin subjuntivo). OR. SIMPLE: «при + П.(6)» = si (при желании = si se quiere); деепр. оборот = si (побывав = si visita).",
        en: "REAL: «если + future/present, (то)»: «Если я куплю, то мы пойдём» (future in both). Impersonal: «Если + inf., то можно». Brief: «Если хочешь, пойдём». IRREAL: «если бы + past, (то) + past + бы»: «Если бы я купил, то мы пошли бы» (two «бы», two pasts, no subjunctive). SIMPLE: «при + prep.» = if; gerund phrase = if.",
      },
      slots: [
        { es: "real: если + fut., то + fut.: Если я куплю, то мы пойдём", en: "real: если + future" },
        { es: "impersonal: Если + инф., то можно: Если купить, то можно", en: "impersonal: Если + inf." },
        { es: "breve: Если хочешь, пойдём (sin «то»)", en: "brief: without «то»" },
        { es: "irreal: Если бы + V-л, то + V-л + бы: Если бы я купил, то мы пошли бы", en: "irreal: Если бы + past + бы" },
        { es: "irreal variante: то мы бы пошли (2.ª posición de «бы»)", en: "irreal variant: то + бы + V" },
        { es: "or. simple: при + П.: При чтении = si lee; при желании = si quiere", en: "simple: при + prep." },
        { es: "деепр. оборот: побывав = si visita; изучая = si estudia", en: "gerund phrase" },
      ],
      examples: [
        { ru: "Если я куплю билеты, то мы пойдём сегодня на концерт. (real, fut.)", es: "Si compro entradas, iremos hoy al concierto.", en: "If I buy tickets, we'll go to the concert." },
        { ru: "Если купить билеты, то можно пойти на концерт. (impersonal, inf.)", es: "Si se compran entradas, se puede ir al concierto.", en: "If one buys tickets, one can go." },
        { ru: "Если бы я купил билеты, то мы пошли бы на концерт. (irreal, pasado+бы)", es: "Si hubiera comprado entradas, habríamos ido al concierto.", en: "If I had bought tickets, we would have gone." },
        { ru: "При чтении газет на иностранном языке нужен словарь. (= si lee)", es: "Al leer periódicos en otro idioma hace falta diccionario.", en: "When reading foreign papers, a dictionary is needed." },
      ],
    },
  ],

  // ---------- 3. SÍNTESIS ----------
  synthesis: {
    title: {
      es: "Síntesis del Урок 8: временные отношения (simultaneidad + secuencia + hasta que) + условные (real + irreal)",
      en: "Lesson 8 synthesis: temporal relations (simultaneity + sequence + until) + conditionals (real + irreal)",
    },
    paragraphs: [
      {
        es: "El Урок 8 es el segundo bloque de la serie de TRES lecciones (Уроки 7-9) sobre las СЛОЖНЫЕ ПРЕДЛОЖЕНИЯ y la sintaxis avanzada del B2. Mientras Урок 7 introdujo los ЧИСЛИТЕЛЬНЫЕ y los ДЕЕПРИЧАСТИЯ, Урок 8 se concentra en DOS grandes sistemas de RELACIONES INTERORACIONALES: las TEMPORALES y las CONDICIONALES. PRIMERO, las ВРЕМЕННЫЕ ОТНОШЕНИЯ se expresan a DOS niveles. En la ORACIÓN SIMPLE, mediante preposiciones que rigen casos distintos: «до + Р.(2)» (antes), «перед + Т.(5)» (justo antes), «накануне + Р.(2)» (víspera), «во время + Р.(2)» (durante), «после + Р.(2)» (después), «через + В.(4)» (dentro de), «за + В.(4) + до + Р.(2)» (tiempo antes), «... назад» (hace), más las expresiones de fecha (в 5 часов, в среду, 1 января 2006 года, в прошлом веке, на следующей неделе). En la ORACIÓN COMPUESTA, mediante conjunciones subordinantes que expresan TRES relaciones: (a) SIMULTANEIDAD — «когда» (cuando, cualquier tiempo, НСВ), «в то время как» (mientras tanto, fondo/contraste), «пока» (mientras, + НСВ obligado), «по мере того как» (a medida que); (b) HASTA QUE — «пока не + СВ» (la principal continúa hasta la subordinada perfectiva; la partícula «не» NO niega, es gramatical obligatoria); (c) SECUENCIA — ANTES: «до того как / перед тем как / прежде чем» (+ infinitivo si mismo sujeto, + cláusula si distinto); DESPUÉS: «когда / после того как / как только» (+ СВ, acción que desencadena). La REGLA ASPECTUAL capital es: simultaneidad → НСВ en la subordinada («пока рисовал» = mientras pintaba); secuencia → СВ («после того как закончился» = después de que terminó; «как только собрались» = en cuanto se reunieron).",
        en: "Lesson 8 is the second block of the three-lesson series (7-9) on COMPLEX SENTENCES and advanced B2 syntax. While Lesson 7 introduced NUMERALS and GERUNDS, Lesson 8 focuses on TWO major INTER-CLAUSAL RELATION systems: TEMPORAL and CONDITIONAL. FIRST, TEMPORAL RELATIONS at two levels. Simple sentence: prepositions governing different cases (до+gen, перед+inst, накануне+gen, во время+gen, после+gen, через+acc, за+acc+до+gen, ...назад) plus date expressions. Complex sentence: THREE relations — (a) SIMULTANEITY (когда, в то время как, пока + imperfective, по мере того как); (b) UNTIL (пока не + perfective, «не» does NOT negate); (c) SEQUENCE — BEFORE (до того как / перед тем как / прежде чем + infinitive if same subject); AFTER (когда / после того как / как только + perfective). ASPECT RULE: simultaneity → imperfective; sequence → perfective.",
      },
      {
        es: "SEGUNDO, las УСЛОВНЫЕ ОТНОШЕНИЯ se expresan a DOS niveles y con DOS modalidades. La CONDICIÓN REAL («если + futuro/presente, (то)...») expresa una situación posible: «Если я куплю билеты, то мы пойдём» (si compro, iremos — futuro en ambas cláusulas, no presente como en español). Existe la forma impersonal con infinitivo («Если купить, то можно») y las formas breves sin «то» («Если хочешь, пойдём»). La CONDICIÓN IRREAL («если бы + pasado, (то) + pasado + бы») expresa una situación contrafactual: «Если бы я купил билеты, то мы пошли бы / то мы бы пошли» (si hubiera comprado, habríamos ido — dos «бы», dos pasados, sin subjuntivo porque el ruso no lo tiene). La primera «бы» va inmediatamente después de «если»; la segunda admite DOS posiciones en la principal («то мы пошли бы» o «то мы бы пошли»). Ambos verbos van en pasado incluso para la contrafactual presente («Если бы я был богат» = si fuera rico). En la ORACIÓN SIMPLE, la condición se expresa con «при + П.(6)» («при чтении = si lee; при желании = si quiere; при необходимости = si hace falta») y con el ДЕЕПРИЧАСТНЫЙ ОБОРОТ («побывав = si visita; изучая = si estudia»). La trampa capital del hispanohablante es triple: el español usa «cuando» sin distinguir aspecto → el ruso marca НСВ (simult.) vs СВ (secuencia); «hasta que» español con subjuntivo → ruso «пока не» + СВ con «не» que NO niega; la condición irreal española con subjuntivo pluscuamperfecto/imperfecto → ruso «если бы» + pasado + «бы» (sin subjuntivo, misma forma para pasado y presente). El algoritmo de 5 pasos es la herramienta práctica: (1) ¿relación temporal o condicional?; (2) ¿simultaneidad (НСВ) o secuencia (СВ)?; (3) ¿hasta que? → пока не + СВ; (4) ¿condición real (если + fut.) o irreal (если бы + pasado + бы)?; (5) ¿en oración simple? → при + П. / деепр. оборот. Las tres cadenas muestran cómo aplicar las preposiciones temporales, cómo distinguir simultaneidad de secuencia con el aspecto, y cómo oponer la condición real a la irreal.",
        en: "SECOND, CONDITIONAL RELATIONS at two levels and two modalities. REAL CONDITION («если + future/present, (то)») expresses a possible situation: «Если я куплю, то мы пойдём» (future in both clauses, not present as in Spanish). Impersonal with infinitive («Если купить, то можно») and brief without «то» («Если хочешь, пойдём»). IRREAL CONDITION («если бы + past, (то) + past + бы») expresses a counterfactual: «Если бы я купил, то мы пошли бы / то мы бы пошли» (two «бы», two pasts, no subjunctive). First «бы» immediately after «если»; second has TWO positions in main; both verbs in past even for present counterfactual. In SIMPLE SENTENCE: «при + prep.» («при чтении = if reading») and GERUND PHRASE («побывав = if visits»). Traps: Spanish «cuando» does not distinguish aspect → Russian imperfective/perfective; Spanish «until» with subjunctive → Russian «пока не» + perfective (non-negating «не»); Spanish irreal with subjunctive → Russian «если бы» + past + «бы» (no subjunctive).",
      },
    ],
    algorithm: {
      title: { es: "Algoritmo: ¿temporal o condicional? → ¿simult./secuencia? → ¿hasta que? → ¿real/irreal? → ¿or. simple?", en: "Algorithm: temporal or conditional? → simult./sequence? → until? → real/irreal? → simple?" },
      intro: {
        es: "Sigue los 5 pasos para elegir la conjunción, el aspecto y la estructura correctos entre los sistemas temporales y condicionales del Урок 8.",
        en: "Follow the 5 steps to choose the correct conjunction, aspect and structure among the temporal and conditional systems of Lesson 8.",
      },
      steps: [
        {
          id: "a1", num: 1,
          question: { es: "¿Es una relación TEMPORAL o CONDICIONAL?", en: "Is it a TEMPORAL or CONDITIONAL relation?" },
          guidance: { es: "Si expresa CUÁNDO ocurre algo (antes/después/mientras/hasta que) → TEMPORAL. Si expresa bajo QUÉ CONDICIÓN ocurre algo (si...) → CONDICIONAL.", en: "If it expresses WHEN (before/after/while/until) → TEMPORAL. If it expresses under what CONDITION (if...) → CONDITIONAL." },
          branches: [
            { id: "a1b1", label: { es: "temporal → preposiciones o conjunciones", en: "temporal → prepositions or conjunctions" }, leadsTo: { es: "→ paso 2", en: "→ step 2" } },
            { id: "a1b2", label: { es: "condicional → si...", en: "conditional → if..." }, leadsTo: { es: "→ paso 4", en: "→ step 4" } },
          ],
          validation: { es: "✓ Temporal = cuándo; condicional = bajo qué condición.", en: "✓ Temporal = when; conditional = under what condition." },
        },
        {
          id: "a2", num: 2,
          question: { es: "¿SIMULTANEIDAD o SECUENCIA? (¿coinciden o se suceden?)", en: "SIMULTANEITY or SEQUENCE? (coincide or succeeds?)" },
          guidance: { es: "Si las dos acciones coinciden en el tiempo → SIMULTANEIDAD (НСВ): «пока рисовал» (mientras), «когда учатся» (cuando). Si se suceden (una antes, otra después) → SECUENCIA (СВ): «после того как закончился» (después de que), «как только собрались» (en cuanto).", en: "If the two actions coincide → SIMULTANEITY (imperfective): «пока рисовал»; «когда учатся». If they succeed → SEQUENCE (perfective): «после того как закончился»; «как только собрались»." },
          branches: [
            { id: "a2b1", label: { es: "simultaneidad → пока/когда/в то время как + НСВ", en: "simultaneity → пока/когда + imperfective" }, leadsTo: { es: "→ conjunción de simultaneidad + НСВ", en: "→ simultaneity conjunction + imperfective" } },
            { id: "a2b2", label: { es: "secuencia → antes (до того как/прежде чем) o después (после того как/как только) + СВ", en: "sequence → before or after + perfective" }, leadsTo: { es: "→ paso 3 (¿hasta que?) o conjunción secuencial", en: "→ step 3 or sequential conjunction" } },
          ],
          validation: { es: "✓ НСВ en la subordinada = simultaneidad; СВ = secuencia.", en: "✓ Imperfective in subordinate = simultaneity; perfective = sequence." },
        },
        {
          id: "a3", num: 3,
          question: { es: "¿Es «HASTA QUE»? (la principal continúa hasta la subordinada)", en: "Is it «UNTIL»? (main continues until subordinate)" },
          guidance: { es: "Si la acción principal continúa HASTA que ocurre la subordinada → «пока не + СВ» (la partícula «не» NO niega, es gramatical obligatoria): «сидела, пока не нарисовал» (hasta que terminó). Si NO es «hasta que» sino «mientras» → «пока + НСВ» (sin «не»): «пока рисовал» (mientras pintaba).", en: "If the main continues UNTIL the subordinate → «пока не + perfective» («не» does NOT negate): «пока не нарисовал». If «while» → «пока + imperfective» (no «не»)." },
          branches: [
            { id: "a3b1", label: { es: "hasta que → пока не + СВ (con «не» gramatical)", en: "until → пока не + perfective" }, leadsTo: { es: "→ пока не + СВ", en: "→ пока не + perfective" } },
            { id: "a3b2", label: { es: "mientras → пока + НСВ (sin «не»)", en: "while → пока + imperfective" }, leadsTo: { es: "→ пока + НСВ", en: "→ пока + imperfective" } },
          ],
          validation: { es: "✓ «пока не» exige СВ y «не» obligatoria; «пока» solo exige НСВ.", en: "✓ «пока не» requires perfective and obligatory «не»; «пока» alone requires imperfective." },
        },
        {
          id: "a4", num: 4,
          question: { es: "¿Condición REAL o IRREAL?", en: "REAL or IRREAL condition?" },
          guidance: { es: "REAL (posible, presente/futuro): «если + futuro/presente, (то)...»: «Если я куплю, то мы пойдём» (futuro en ambas). IRREAL (contrafactual, no ocurrió/imposible): «если бы + pasado, (то) + pasado + бы»: «Если бы я купил, то мы пошли бы» (dos «бы», dos pasados, sin subjuntivo).", en: "REAL (possible): «если + future/present, (то)». IRREAL (counterfactual): «если бы + past, (то) + past + бы» (two «бы», two pasts, no subjunctive)." },
          branches: [
            { id: "a4b1", label: { es: "real → если + fut./pres., (то)", en: "real → если + future/present" }, leadsTo: { es: "→ si + futuro (no presente)", en: "→ если + future" } },
            { id: "a4b2", label: { es: "irreal → если бы + pasado + бы", en: "irreal → если бы + past + бы" }, leadsTo: { es: "→ si бы + pasado + бы (2 «бы», 2 pasados)", en: "→ если бы + past + бы" } },
          ],
          validation: { es: "✓ Real: futuro en ambas cláusulas. Irreal: pasado + «бы» en ambas, sin subjuntivo.", en: "✓ Real: future in both. Irreal: past + «бы» in both, no subjunctive." },
        },
        {
          id: "a5", num: 5,
          question: { es: "¿En ORACIÓN SIMPLE? (при + П. / деепричастный оборот)", en: "In SIMPLE SENTENCE? (при + prep. / gerund phrase)" },
          guidance: { es: "Si la condición se expresa sin subordinada → «при + П.(6)»: «при желании» (si se quiere), «при необходимости» (si hace falta), «при чтении» (si se lee). O con деепричастный оборот: «побывав на фестивале» (si se visita el festival), «изучая язык» (si se estudia).", en: "If condition without subordinate → «при + prep.»: «при желании»; «при необходимости»; «при чтении». Or gerund phrase: «побывав»; «изучая»." },
          branches: [
            { id: "a5b1", label: { es: "or. simple → при + П.(6)", en: "simple → при + prep." }, leadsTo: { es: "→ при + П. (expresión condicional)", en: "→ при + prep." } },
            { id: "a5b2", label: { es: "деепр. оборот → побывав / изучая", en: "gerund phrase → побывав / изучая" }, leadsTo: { es: "→ деепр. оборот (condición)", en: "→ gerund phrase (condition)" } },
          ],
          validation: { es: "✓ «при + П.» y деепр. оборот expresan condición en or. simple, sin «если».", en: "✓ «при + prep.» and gerund phrase express condition in simple sentence." },
        },
      ],
    },
    buildChains: [
      {
        id: "bc1",
        title: { es: "Básico: preposiciones temporales en oración simple (до/перед/после/через)", en: "Basic: temporal prepositions in simple sentences" },
        level: "basic",
        steps: [
          { ru: "Скажите, когда нужно подготовиться к празднику. (antes / justo antes / durante / después)", es: "Di cuándo hay que prepararse para la fiesta.", en: "Say when to prepare for the holiday." },
          { ru: "до + Р.(2): «До Нового года нужно решить, где отмечать праздник».", es: "«до + Р.»: Antes de Año Nuevo hay que decidir dónde celebrar.", en: "«до + gen»: Before New Year, decide where to celebrate." },
          { ru: "перед + Т.(5): «Перед Новым годом все покупают подарки».", es: "«перед + Т.»: Justo antes de Año Nuevo todos compran regalos.", en: "«перед + inst»: Right before New Year, everyone buys gifts." },
          { ru: "через + В.(4): «Через год люди снова будут готовиться».", es: "«через + В.»: Dentro de un año la gente volverá a prepararse.", en: "«через + acc»: In a year, people will prepare again." },
          { ru: "→ До Нового года решите, перед Новым годом купите подарки, через год снова готовьтесь.", es: "→ Antes de Año Nuevo decide, justo antes compra regalos, dentro de un año vuelve a prepararte.", en: "→ Before New Year decide, right before buy gifts, in a year prepare again." },
        ],
        coloredExample: [
          { role: "prep", ru: "за", gloss: { es: "tiempo antes (за + В.4 + до + Р.2)", en: "time before (за + acc. + до + gen.)" } },
          { role: "noun", ru: "час", gloss: { es: "una hora (В.4, con «за»)", en: "an hour (acc., with «за»)" } },
          { role: "prep", ru: "до", gloss: { es: "antes de (до + Р.2)", en: "before (до + gen.)" } },
          { role: "noun", ru: "экзамена", gloss: { es: "del examen (Р.2, con «до»)", en: "of the exam (gen., with «до»)" } },
        ],
        coloredExampleGloss: { es: "Una hora antes del examen.", en: "An hour before the exam." },
      },
      {
        id: "bc2",
        title: { es: "Medio: simultaneidad (пока + НСВ) vs secuencia (после того как + СВ) vs hasta que (пока не + СВ)", en: "Medium: simultaneity vs sequence vs until" },
        level: "medium",
        steps: [
          { ru: "Опишите действия девушки и художника: simultáneo, secuencial y «hasta que».", es: "Describe las acciones de la chica y el pintor: simultáneo, secuencial y «hasta que».", en: "Describe the girl's and painter's actions: simultaneous, sequential, until." },
          { ru: "Simultaneidad (пока + НСВ): «Пока художник рисовал портрет, девушка сидела неподвижно».", es: "Simultaneidad: «Mientras el pintor pintaba, la chica estaba sentada».", en: "Simultaneity: «While the painter painted, the girl sat»." },
          { ru: "Secuencia (после того как + СВ): «После того как художник нарисовал портрет, девушка поблагодарила его».", es: "Secuencia: «Después de que el pintor terminó el retrato, la chica le dio las gracias».", en: "Sequence: «After the painter finished, the girl thanked him»." },
          { ru: "Hasta que (пока не + СВ): «Девушка сидела, пока художник не нарисовал портрет».", es: "Hasta que: «La chica estuvo sentada hasta que el pintor terminó el retrato».", en: "Until: «The girl sat until the painter finished»." },
          { ru: "→ Пока художник рисовал, девушка сидела. После того как нарисовал, она поблагодарила. Сидела, пока не нарисовал.", es: "→ Mientras pintaba, estaba sentada. Después de que terminó, le dio las gracias. Estuvo sentada hasta que terminó.", en: "→ While he painted, she sat. After he finished, she thanked. She sat until he finished." },
        ],
        coloredExample: [
          { role: "prep", ru: "пока", gloss: { es: "mientras (пока + НСВ, sin «не»)", en: "while (пока + imperfective)" } },
          { role: "verb", ru: "рисовал", gloss: { es: "pintaba (НСВ, proceso en curso)", en: "was painting (imperfective)" } },
          { role: "noun", ru: "художник", gloss: { es: "el pintor (sujeto de la subordinada)", en: "the painter (subject)" } },
          { role: "noun", ru: "девушка", gloss: { es: "la chica (sujeto de la principal)", en: "the girl (subject)" } },
          { role: "verb", ru: "сидела", gloss: { es: "estaba sentada (НСВ pasado)", en: "was sitting (imperfective past)" } },
        ],
        coloredExampleGloss: { es: "Mientras el pintor pintaba, la chica estaba sentada.", en: "While the painter painted, the girl sat." },
      },
      {
        id: "bc3",
        title: { es: "Avanzado: condición real (если + fut.) vs irreal (если бы + pasado + бы)", en: "Advanced: real vs irreal condition" },
        level: "advanced",
        steps: [
          { ru: "Опишите ситуацию: реальное условие (posible) и ирреальное (противоречащее факту). (comprar entradas / ir al concierto)", es: "Describe la situación: condición real (posible) e irreal (contrafactual).", en: "Describe the situation: real and irreal condition." },
          { ru: "REAL: «Если я куплю билеты, то мы пойдём сегодня на концерт» (futuro en ambas, condición posible).", es: "REAL: «Si compro entradas, iremos hoy al concierto» (posible).", en: "REAL: «If I buy tickets, we'll go today»." },
          { ru: "IRREAL (contrafactual): «Если бы я купил билеты, то мы пошли бы сегодня на концерт» (no compré, no fuimos).", es: "IRREAL: «Si hubiera comprado entradas, habríamos ido hoy» (no compré, no fuimos).", en: "IRREAL: «If I had bought, we would have gone»." },
          { ru: "Variante de «бы»: «Если бы я купил билеты, то мы бы пошли на концерт» (2.ª posición de «бы»).", es: "Variante: «Si hubiera comprado, habríamos ido» (2.ª posición de «бы»).", en: "Variant: 2nd position of «бы»." },
          { ru: "→ Если я куплю билеты, то мы пойдём (real). Если бы я купил билеты, то мы пошли бы / то мы бы пошли (irreal).", es: "→ Si compro, iremos (real). Si hubiera comprado, habríamos ido / habríamos ido (irreal).", en: "→ If I buy, we'll go (real). If I had bought, we would have gone (irreal)." },
        ],
        coloredExample: [
          { role: "connector", ru: "Если бы", gloss: { es: "si (condicional irreal, «бы» tras «если»)", en: "if (irreal, «бы» after «если»)" } },
          { role: "pron", ru: "я", gloss: { es: "yo (sujeto)", en: "I (subject)" } },
          { role: "verb", ru: "купил", gloss: { es: "hubiera comprado (pasado -л, modal)", en: "had bought (past -л, modal)" } },
          { role: "connector", ru: "то", gloss: { es: "entonces (correlativa, opcional)", en: "then (correlative)" } },
          { role: "verb", ru: "пошли бы", gloss: { es: "habríamos ido (pasado + бы)", en: "would have gone (past + бы)" } },
        ],
        coloredExampleGloss: { es: "Si hubiera comprado entradas, habríamos ido.", en: "If I had bought tickets, we would have gone." },
      },
    ],
  },

  // ---------- 4. EJERCICIOS (bloques temáticos mixtos) ----------
  exercises: {
    themes: [
      {
        id: "ex-temporal-prep",
        title: { es: "Preposiciones temporales en oración simple (до/перед/после/через/за...до)", en: "Temporal prepositions in simple sentences" },
        desc: { es: "до+Р., перед+Т., накануне+Р., во время+Р., после+Р., через+В., за+В.+до+Р., ...назад.", en: "до+gen, перед+inst, накануне+gen, во время+gen, после+gen, через+acc, за+acc+до+gen, ...ago." },
        items: [
          {
            kind: "choice", id: "ex-tp-c1",
            context: { es: "Completa: «Con antelación, antes de Año Nuevo, hay que decidir dónde celebrar la fiesta».", en: "Complete: 'Well in advance, before New Year, you have to decide where to celebrate the holiday'." },
            sentenceRu: "___ Нового года нужно решить, где отмечать праздник.",
            sentence: { es: "___ de Año Nuevo hay que decidir dónde celebrar.", en: "___ New Year, decide where to celebrate." },
            options: ["до", "перед", "после", "через"],
            answer: "до",
            explanation: { es: "«до + Р.(2)» = antes de (general): «до Нового года». «перед» = justo antes (Т.).", en: "«до + genitive» = before (general)." },
          },
          {
            kind: "choice", id: "ex-tp-c2",
            context: { es: "Completa: «Justo antes de Año Nuevo todos compran adornos para el árbol».", en: "Complete: 'Right before New Year everyone buys decorations for the tree'." },
            sentenceRu: "___ Новым годом все покупают ёлочные игрушки.",
            sentence: { es: "Justo ___ de Año Nuevo todos compran adornos.", en: "Right ___ New Year everyone buys decorations." },
            options: ["перед", "до", "накануне", "за"],
            answer: "перед",
            explanation: { es: "«перед + Т.(5)» = justo antes: «перед Новым годом». «до» = antes (general, Р.).", en: "«перед + instrumental» = right before." },
          },
          {
            kind: "fill", id: "ex-tp-f1",
            ruTemplate: "Приходите на факультет ___ часа до экзамена. (una hora antes)",
            answer: "за",
            hint: { es: "«за + В.(4) + до + Р.(2)» = tiempo antes: «за час до экзамена» (за + В. «час» + до + Р. «экзамена»).", en: "«за + accusative + до + genitive» = time before." },
            options: ["за", "перед", "через", "после"],
          },
          {
            kind: "fill", id: "ex-tp-f2",
            ruTemplate: "Экзамены начались два часа ___. (hace dos horas)",
            answer: "назад",
            hint: { es: "«... назад» = hace (pospuesto): «два часа назад» = hace dos horas.", en: "«... ago» = назад (postposed)." },
            options: ["назад", "через", "перед", "после"],
          },
          {
            kind: "choice", id: "ex-tp-c3",
            context: { es: "Completa: «Dentro de un año la gente volverá a prepararse para Año Nuevo».", en: "Complete: 'In a year people will get ready for New Year again'." },
            sentenceRu: "___ год люди снова будут готовиться к Новому году.",
            sentence: { es: "___ de un año la gente volverá a prepararse.", en: "___ a year people will prepare again." },
            options: ["через", "за", "после", "назад"],
            answer: "через",
            explanation: { es: "«через + В.(4)» = dentro de (futuro): «через год». «год назад» = hace un año (pasado).", en: "«через + accusative» = in (future)." },
          },
          {
            kind: "error", id: "ex-tp-e1",
            sentenceRu: "За час перед экзаменом приходите на факультат. (una hora antes del examen)",
            errorWord: "перед",
            fixWord: "до",
            explanation: { es: "La construcción «tiempo antes de» es «за + В. + до + Р.»: «за час до экзамена». «перед + Т.» es «justo antes» sin cantidad: «перед экзаменом».", en: "«time before» is «за + accusative + до + genitive»: «за час до экзамена»." },
          },
          {
            kind: "translate", id: "ex-tp-t1",
            es: "Antes de Año Nuevo hay que decidir; justo antes todos compran regalos; una semana después van al campo.",
            answer: "До Нового года нужно решить; перед Новым годом все покупают подарки; через неделю после Нового года они поедут за город.",
            accept: ["до нового года нужно решить; перед новым годом все покупают подарки; через неделю после нового года они поедут за город"],
            hint: { es: "до+Р. (antes) / перед+Т. (justo antes) / через+В.+после+Р. (tiempo después).", en: "до+gen / перед+inst / через+acc+после+genitive" },
          },
        ],
      },
      {
        id: "ex-simultaneous",
        title: { es: "Одновременность (пока/когда + НСВ) vs Пока не + СВ (hasta que)", en: "Simultaneity vs Until" },
        desc: { es: "пока+НСВ (mientras); когда+НСВ (cuando, simult.); пока не+СВ (hasta que, «не» no niega).", en: "пока+imperfective; когда+imperfective; пока не+perfective (until, «не» doesn't negate)." },
        items: [
          {
            kind: "choice", id: "ex-sm-c1",
            context: { es: "Completa: «Mientras el pintor pintaba el retrato, la chica estaba inmóvil».", en: "Complete: 'While the painter was painting the portrait, the girl sat motionless'." },
            sentenceRu: "___ художник ___ портрет, девушка сидела неподвижно.",
            sentence: { es: "Mientras el pintor ___ el retrato, la chica estaba inmóvil.", en: "While the painter ___ the portrait, the girl sat still." },
            options: ["пока / рисовал", "пока не / нарисовал", "когда / нарисовал", "после того как / рисовал"],
            answer: "пока / рисовал",
            explanation: { es: "«пока + НСВ» = mientras (simultaneidad, proceso en curso): «пока рисовал». «нарисовал» sería СВ (secuencia).", en: "«пока + imperfective» = while (simultaneous)." },
          },
          {
            kind: "choice", id: "ex-sm-c2",
            context: { es: "Completa: «La chica estuvo sentada hasta que el pintor terminó el retrato».", en: "Complete: 'The girl sat until the painter finished the portrait'." },
            sentenceRu: "Девушка сидела, ___ художник ___ портрет.",
            sentence: { es: "La chica estuvo sentada ___ el pintor ___ el retrato.", en: "The girl sat ___ the painter ___ the portrait." },
            options: ["пока не / нарисовал", "пока / нарисовал", "пока не / рисовал", "когда / нарисовал"],
            answer: "пока не / нарисовал",
            explanation: { es: "«пока не + СВ» = hasta que: «пока не нарисовал» (hasta que terminó). «не» no niega; «нарисовал» es СВ.", en: "«пока не + perfective» = until." },
          },
          {
            kind: "fill", id: "ex-sm-f1",
            ruTemplate: "___ зрители аплодируют, артисты остаются на сцене. (mientras)",
            answer: "Пока",
            hint: { es: "«пока + НСВ» = mientras (presente habitual): «пока зрители аплодируют».", en: "«пока + imperfective» = while." },
            options: ["Пока", "Пока не", "После того как", "Как только"],
          },
          {
            kind: "fill", id: "ex-sm-f2",
            ruTemplate: "Артисты остаются на сцене, ___ зрители не кончат аплодировать. (hasta que dejen)",
            answer: "пока",
            hint: { es: "«пока не + СВ» = hasta que: «пока зрители не кончат» (hasta que dejen de aplaudir). «не» no niega.", en: "«пока не + perfective» = until." },
            options: ["пока", "когда", "после того как", "как только"],
          },
          {
            kind: "choice", id: "ex-sm-c3",
            context: { es: "Completa: «Cuando la orquesta rusa actúe en España, el público podrá conocer su arte».", en: "Complete: 'When the Russian orchestra performs in Spain, the audience will get to know its art'." },
            sentenceRu: "___ российский оркестр ___ в Испании, зрители смогут познакомиться с его искусством.",
            sentence: { es: "Cuando la orquesta ___ en España, los espectadores podrán conocer su arte.", en: "When the orchestra ___ in Spain, the audience will get to know its art." },
            options: ["когда / будет выступать", "когда / выступает", "когда / выступил", "если / выступит"],
            answer: "когда / будет выступать",
            explanation: { es: "Futuro indicativo en la subordinada temporal: «когда будет выступать» (cuando actúe). El ruso no usa subjuntivo.", en: "Future indicative in temporal subordinate (no subjunctive)." },
          },
          {
            kind: "error", id: "ex-sm-e1",
            sentenceRu: "Девушка сидела, пока художник нарисовал портрет. (hasta que terminó)",
            errorWord: "пока художник нарисовал",
            fixWord: "пока художник не нарисовал",
            explanation: { es: "«hasta que» requiere «пока не + СВ» con la «не» gramatical obligatoria: «пока не нарисовал». Sin «не» («пока нарисовал») es incorrecto.", en: "«until» requires «пока не + perfective» with obligatory «не»." },
          },
          {
            kind: "translate", id: "ex-sm-t1",
            es: "Mientras el pintor pintaba el retrato, la chica estaba inmóvil; estuvo sentada hasta que terminó.",
            answer: "Пока художник рисовал портрет, девушка сидела неподвижно; она сидела, пока художник не нарисовал портрет.",
            accept: ["пока художник рисовал портрет, девушка сидела неподвижно; она сидела, пока художник не нарисовал портрет"],
            hint: { es: "«пока + НСВ» (mientras) + «пока не + СВ» (hasta que, con «не» gramatical).", en: "«пока + imperfective» + «пока не + perfective»." },
          },
        ],
      },
      {
        id: "ex-sequence",
        title: { es: "Последовательность: antes (до того как / прежде чем) y después (после того как / как только)", en: "Sequence: before and after" },
        desc: { es: "antes + inf. (mismo suj.) o cláusula (suj. dist.); después + СВ (когда/после того как/как только).", en: "before + inf./clause; after + perfective." },
        items: [
          {
            kind: "choice", id: "ex-sq-c1",
            context: { es: "Completa: «Antes de convertirse en director, Spivakov actuaba como violinista».", en: "Complete: 'Before becoming a conductor, Spivakov played as a violinist'." },
            sentenceRu: "___ стать дирижёром, Спиваков выступал как скрипач.",
            sentence: { es: "___ de convertirse en director, Spivakov actuaba como violinista.", en: "___ becoming a conductor, Spivakov played violin." },
            options: ["до того как", "после того как", "как только", "пока"],
            answer: "до того как",
            explanation: { es: "«до того как + infinitivo» (mismo sujeto): «до того как стать дирижёром». «после того как» sería después.", en: "«до того как + infinitive» (same subject)." },
          },
          {
            kind: "choice", id: "ex-sq-c2",
            context: { es: "Completa: «Después de que el actor interpretó el papel principal, se hizo muy popular».", en: "Complete: 'After the actor played the main role, he became very popular'." },
            sentenceRu: "___ актёр сыграл главную роль, он стал очень популярен.",
            sentence: { es: "___ de que el actor interpretó el papel, se hizo famoso.", en: "___ the actor played the role, he became famous." },
            options: ["после того как", "до того как", "прежде чем", "пока"],
            answer: "после того как",
            explanation: { es: "«после того как + СВ» = después de que: «после того как сыграл» (СВ).", en: "«после того как + perfective» = after." },
          },
          {
            kind: "fill", id: "ex-sq-f1",
            ruTemplate: "___ зрители собрались, в зале погас свет. (en cuanto)",
            answer: "Как только",
            hint: { es: "«как только + СВ» = en cuanto (inmediatez): «как только собрались».", en: "«как только + perfective» = as soon as." },
            options: ["Как только", "До того как", "Пока не", "В то время как"],
          },
          {
            kind: "fill", id: "ex-sq-f2",
            ruTemplate: "___ художник начнёт работать, он должен сделать рисунки. (antes de que)",
            answer: "Прежде чем",
            hint: { es: "«прежде чем + cláusula» (sujetos distintos): «прежде чем художник начнёт» (antes de que empiece).", en: "«прежде чем + clause» (different subjects)." },
            options: ["Прежде чем", "После того как", "Как только", "Пока"],
          },
          {
            kind: "choice", id: "ex-sq-c3",
            context: { es: "Completa: «Justo antes de dar el concierto, los artistas ensayaron muchísimo».", en: "Complete: 'Right before giving the concert, the artists rehearsed a lot'." },
            sentenceRu: "___ дать концерт, артисты очень много репетировали.",
            sentence: { es: "Justo ___ de dar el concierto, los artistas ensayaron mucho.", en: "Right ___ giving the concert, artists rehearsed a lot." },
            options: ["перед тем как", "после того как", "как только", "пока не"],
            answer: "перед тем как",
            explanation: { es: "«перед тем как + inf.» = justo antes (mismo sujeto): «перед тем как дать концерт».", en: "«перед тем как + inf.» = right before (same subject)." },
          },
                    {
            kind: "error", id: "ex-sq-e1",
            sentenceRu: "Прежде чем начать работу, зрители посмотрели рисунки.",
            errorWord: "начать работу",
            fixWord: "художник начал работу",
            explanation: { es: "Sujetos distintos («зрители» no empieza el trabajo): la subordinada lleva cláusula conjugada, no infinitivo: «прежде чем художник начал работу, зрители посмотрели рисунки». El infinitivo solo con mismo sujeto.", en: "Different subjects («зрители» does not start the work): the subordinate clause is conjugated, not an infinitive: «прежде чем художник начал работу, зрители посмотрели рисунки». The infinitive only with the same subject." },
          },
          {
            kind: "translate", id: "ex-sq-t1",
            es: "Antes de convertirse en director, actuaba como violinista; después de que interpretó el papel, se hizo famoso; en cuanto se reunieron, se apagó la luz.",
            answer: "До того как стать дирижёром, он выступал как скрипач; после того как актёр сыграл роль, он стал популярен; как только зрители собрались, погас свет.",
            accept: ["до того как стать дирижёром, он выступал как скрипач; после того как актёр сыграл роль, он стал популярен; как только зрители собрались, погас свет"],
            hint: { es: "до того как + inf. / после того как + СВ / как только + СВ.", en: "до того как + inf. / после того как + perfective / как только + perfective." },
          },
        ],
      },
      {
        id: "ex-conditional-real",
        title: { es: "Реальное условие: если + futuro (то) + при + П.", en: "Real condition: если + future + при + prep." },
        desc: { es: "если + fut./pres., (то); Если + инф., то можно; breves sin то; при + П. (or. simple).", en: "если + future/present; Если + inf., то можно; brief; при + prep." },
        items: [
          {
            kind: "choice", id: "ex-cr-c1",
            context: { es: "Completa: «Si compro entradas, hoy iremos al concierto».", en: "Complete: 'If I buy tickets, we will go to the concert today'." },
            sentenceRu: "___ я ___ билеты, то мы пойдём сегодня на концерт.",
            sentence: { es: "Si ___ entradas, iremos hoy al concierto.", en: "If I ___ tickets, we'll go today." },
            options: ["если / куплю", "если / покупаю", "если / купил", "если / покупал"],
            answer: "если / куплю",
            explanation: { es: "Condición real futura → FUTURO en ambas: «Если я куплю, то мы пойдём». El español usa presente; el ruso, futuro.", en: "Future real → FUTURE in both." },
          },
          {
            kind: "choice", id: "ex-cr-c2",
            context: { es: "Completa: «Si se compran entradas, se puede ir al concierto».", en: "Complete: 'If tickets are bought, one can go to the concert'." },
            sentenceRu: "___ билеты, то можно пойти на концерт.",
            sentence: { es: "Si se ___ entradas, se puede ir al concierto.", en: "If one ___ tickets, one can go." },
            options: ["Если купить", "Если куплю", "Если покупаю", "Если купил"],
            answer: "Если купить",
            explanation: { es: "Forma impersonal con infinitivo: «Если купить, то можно» (condición general, sin sujeto).", en: "Impersonal with infinitive." },
          },
          {
            kind: "fill", id: "ex-cr-f1",
            ruTemplate: "___ хочешь, пойдём в кино. (si quieres)",
            answer: "Если",
            hint: { es: "Forma breve sin «то»: «Если хочешь, пойдём» (si quieres, vamos).", en: "Brief without «то»." },
            options: ["Если", "Если бы", "При", "Когда"],
          },
          {
            kind: "fill", id: "ex-cr-f2",
            ruTemplate: "Пользуйтесь Интернетом ___ необходимости получить информацию. (si hace falta)",
            answer: "при",
            hint: { es: "«при + П.(6)» = condición en or. simple: «при необходимости» = si hace falta.", en: "«при + prepositional» = condition in simple sentence." },
            options: ["при", "если", "до", "после"],
          },
          {
            kind: "choice", id: "ex-cr-c3",
            context: { es: "Completa: «Si soléis escuchar música a menudo y con gusto, conocéis muchas canciones».", en: "Complete: 'If you often listen to music with pleasure, you know many songs'." },
            sentenceRu: "___ вы часто и с удовольствием ___ музыку, то вы знаете много песен.",
            sentence: { es: "Si ___ a menudo música, conocéis muchas canciones.", en: "If you ___ music often, you know many songs." },
            options: ["Если / слушаете", "Если / послушаете", "Если / слушали", "Если бы / слушали"],
            answer: "Если / слушаете",
            explanation: { es: "Condición habitual → НСВ presente: «Если вы слушаете». No futuro СВ (no es puntual).", en: "Habitual condition → imperfective present." },
          },
          {
            kind: "error", id: "ex-cr-e1",
            sentenceRu: "Если я покупаю билеты, то мы пойдём на концерт. (si compro, iremos — condición futura)",
            errorWord: "покупаю",
            fixWord: "куплю",
            explanation: { es: "Condición real futura → FUTURO en la subordinada: «Если я куплю» (no presente «покупаю»). El español usa presente; el ruso, futuro.", en: "Future real condition → FUTURE in subordinate." },
          },
          {
            kind: "translate", id: "ex-cr-t1",
            es: "Si compro entradas, iremos al concierto; si se quiere aprender guitarra, hay que comprar un método.",
            answer: "Если я куплю билеты, то мы пойдём на концерт; при желании научиться играть на гитаре нужно купить самоучитель.",
            accept: ["если я куплю билеты, то мы пойдём на концерт; при желании научиться играть на гитаре нужно купить самоучитель"],
            hint: { es: "«если + fut., то» (real) + «при + П.» (or. simple: при желании).", en: "«если + future» + «при + prepositional»." },
          },
        ],
      },
      {
        id: "ex-conditional-irreal",
        title: { es: "Ирреальное условие: если бы + pasado + бы (contrafactual)", en: "Irreal condition: если бы + past + бы" },
        desc: { es: "если бы + V-л, (то) + V-л + бы (2 «бы», 2 pasados); 2 posiciones de «бы»; sin subjuntivo.", en: "если бы + past, (то) + past + бы (two «бы», two pasts); 2 positions; no subjunctive." },
        items: [
          {
            kind: "choice", id: "ex-ci-c1",
            context: { es: "Completa: «Si hubiera comprado las entradas, habríamos ido al concierto».", en: "Complete: 'If I had bought the tickets, we would have gone to the concert'." },
            sentenceRu: "___ я ___ билеты, то мы ___ на концерт.",
            sentence: { es: "Si ___ entradas, habríamos ido al concierto.", en: "If I ___ tickets, we would have gone." },
            options: ["Если бы / купил / пошли бы", "Если / куплю / пойдём", "Если бы / купил / пошли", "Если / купил / пошли бы"],
            answer: "Если бы / купил / пошли бы",
            explanation: { es: "«Если бы + pasado, то + pasado + бы»: «Если бы я купил, то мы пошли бы». Dos «бы», dos pasados, sin subjuntivo.", en: "«Если бы + past, то + past + бы»: two «бы», two pasts." },
          },
          {
            kind: "choice", id: "ex-ci-c2",
            context: { es: "Completa: «Si hubiera comprado las entradas, habríamos ido al concierto».", en: "Complete: 'If I had bought the tickets, we would have gone to the concert'." },
            sentenceRu: "Если бы я купил билеты, то мы ___ пошли на концерт.",
            sentence: { es: "Si hubiera comprado entradas, nosotros ___ iríamos.", en: "If I had bought, we ___ would go." },
            options: ["бы", "не", "же", "ли"],
            answer: "бы",
            explanation: { es: "2.ª posición válida: «то мы бы пошли» («бы» después de «то мы»). Equivale a «то мы пошли бы».", en: "2nd valid position: «то мы бы пошли»." },
          },
          {
            kind: "fill", id: "ex-ci-f1",
            ruTemplate: "___ в субботу была хорошая погода, мы поехали бы за город. (si el sábado hubiera hecho buen tiempo)",
            answer: "Если бы",
            hint: { es: "«Если бы + pasado» = contrafactual: «Если бы была хорошая погода» (si hubiera hecho buen tiempo).", en: "«Если бы + past» = counterfactual." },
            options: ["Если бы", "Если", "При", "Когда"],
          },
          {
            kind: "fill", id: "ex-ci-f2",
            ruTemplate: "Если бы я ___ богат, я бы купил большой дом. (si fuera rico)",
            answer: "был",
            hint: { es: "Contrafactual presente: pasado modal + бы: «Если бы я был богат» (literalmente «si yo era rico»).", en: "Present counterfactual: modal past + бы." },
            options: ["был", "буду", "есть", "стал"],
          },
          {
            kind: "choice", id: "ex-ci-c3",
            context: { es: "Completa: «Si supiera cantar y tocar la guitarra, sería músico».", en: "Complete: 'If I could sing and play the guitar, I would become a musician'." },
            sentenceRu: "___ я умел петь и играть на гитаре, я ___ стал музыкантом.",
            sentence: { es: "Si ___ cantar y tocar la guitarra, ___ músico.", en: "If I ___ sing and play guitar, I ___ a musician." },
            options: ["Если бы / бы", "Если / бы", "Если бы / то", "При / бы"],
            answer: "Если бы / бы",
            explanation: { es: "Breve irreal sin «то»: «Если бы я умел, я бы стал» (dos «бы», sin «то»).", en: "Brief irreal without «то»." },
          },
          {
            kind: "error", id: "ex-ci-e1",
            sentenceRu: "Если я бы купил билеты, то мы пошли бы на концерт. (si hubiera comprado)",
            errorWord: "Если я бы",
            fixWord: "Если бы я",
            explanation: { es: "La primera «бы» va INMEDIATAMENTE después de «если»: «Если бы я купил» (no *«Если я бы купил»). El orden es «если + бы + sujeto».", en: "First «бы» IMMEDIATELY after «если»: «Если бы я»." },
          },
          {
            kind: "translate", id: "ex-ci-t1",
            es: "Si hubiera comprado entradas, habríamos ido al concierto; si fuera rico, compraría una casa grande.",
            answer: "Если бы я купил билеты, то мы пошли бы на концерт; если бы я был богат, я бы купил большой дом.",
            accept: ["если бы я купил билеты, то мы пошли бы на концерт; если бы я был богат, я бы купил большой дом"],
            hint: { es: "«Если бы + pasado, то + pasado + бы» (contrafactual pasada y presente, misma estructura).", en: "«Если бы + past, то + past + бы» (past and present counterfactual)." },
          },
        ],
      },
    ],
  },

  // ---------- 5. LESSON TEST (35 preguntas, respuesta libre por teclado) ----------
  lessonTest: {
    title: { es: "Test Урок 8 · Дорога в Россию 3 (сертификационный B2)", en: "Lesson 8 Test · Дорога в Россию 3 (certification B2)" },
    desc: {
      es: "35 preguntas de respuesta libre (teclado), ordenadas por dificultad. Modo focus: el resto del contenido se nubla. Al final, diagnóstico con puntaje y áreas a reforzar.",
      en: "35 free-answer questions (keyboard), ordered by difficulty. Focus mode. At the end, a diagnosis with a score and areas to reinforce.",
    },
    questions: [
      // ═══════ 1‑12 · FÁCIL (preposiciones, conjunciones básicas, aspecto básico) ═══════
      { id: "t1", difficulty: "easy", category: "subord",
        prompt: { es: "Preposición «antes de» (+ Р.2): «___ Нового года нужно решить» (antes de Año Nuevo).", en: "Preposition «before» (+ gen.2): «___ Нового года нужно решить» (before New Year)." },
        answer: "до",
        trap: { es: "«до + Р.(2)» = antes (general). «перед» = justo antes (Т.5).", en: "«до + genitive» = before (general)." } },
      { id: "t2", difficulty: "easy", category: "subord",
        prompt: { es: "Preposición «justo antes de» (+ Т.5): «___ Новым годом все покупают подарки».", en: "Preposition «right before» (+ inst.5): «___ Новым годом все покупают подарки»." },
        answer: "перед",
        trap: { es: "«перед + Т.(5)» = justo antes. «до» = antes (general, Р.2).", en: "«перед + instrumental» = right before." } },
      { id: "t3", difficulty: "easy", category: "subord",
        prompt: { es: "Preposición «dentro de» (+ В.4): «___ год люди снова будут готовиться» (dentro de un año).", en: "Preposition «in» (+ acc.4): «___ год люди снова будут готовиться» (in a year)." },
        answer: "через",
        trap: { es: "«через + В.(4)» = dentro de (futuro). «... назад» = hace (pasado).", en: "«через + accusative» = in (future)." } },
      { id: "t4", difficulty: "easy", category: "subord",
        prompt: { es: "«tiempo antes de» (В.4 + до + Р.2): «___ час до экзамена» (una hora antes del examen).", en: "«time before» (В.4 + до + Р.2): «___ час до экзамена»  (an hour before the exam)." },
        answer: "за",
        trap: { es: "«за + В. + до + Р.» = tiempo antes. «перед + Т.» = justo antes sin cantidad.", en: "«за + accusative + до + genitive» = time before." } },
      { id: "t5", difficulty: "easy", category: "subord",
        prompt: { es: "«hace...» (pospuesto): «Экзамены начались два часа ___» (hace dos horas).", en: "«... ago» (postposed): «Экзамены начались два часа ___» (two hours ago)." },
        answer: "назад",
        trap: { es: "«... назад» = hace (pospuesto): «два часа назад». «через» = dentro de.", en: "«... назад» = ago." } },
      { id: "t6", difficulty: "easy", category: "subord",
        prompt: { es: "Conjunción «mientras» (+ НСВ): «___ художник рисовал портрет, девушка сидела».", en: "Conjunction «while» (+ imperfective): «___ художник рисовал портрет, девушка сидела»." },
        answer: "пока",
        trap: { es: "«пока + НСВ» = mientras (sin «не»). «пока не + СВ» = hasta que (con «не»).", en: "«пока + imperfective» = while." } },
      { id: "t7", difficulty: "easy", category: "aspect",
        prompt: { es: "Aspecto en subordinada real: «Если я ___ билеты, то мы пойдём» (si compro, futuro СВ купить).", en: "Aspect in real subordinate: «Если я ___ билеты, то мы пойдём» (if I buy, future perfective купить)." },
        answer: "куплю",
        trap: { es: "Condición real futura → FUTURO СВ: «куплю». El español usa presente; el ruso, futuro.", en: "Future real → future perfective." } },
      { id: "t8", difficulty: "easy", category: "subord",
        prompt: { es: "Conjunción «después de que» (+ СВ): «___ актёр сыграл роль, он стал популярен».", en: "Conjunction «after» (+ perfective): «___ актёр сыграл роль, он стал популярен»." },
        answer: "после того как",
        trap: { es: "«после того как + СВ» = después de que. «до того как» = antes.", en: "«после того как + perfective» = after." } },
      { id: "t9", difficulty: "easy", category: "subord",
        prompt: { es: "Conjunción «en cuanto» (+ СВ): «___ зрители собрались, погас свет».", en: "Conjunction «as soon as» (+ perfective): «___ зрители собрались, погас свет»." },
        answer: "как только",
        trap: { es: "«как только + СВ» = en cuanto (inmediatez). «пока» = mientras.", en: "«как только + perfective» = as soon as." } },
      { id: "t10", difficulty: "easy", category: "subord",
        prompt: { es: "Conjunción «hasta que» (+ СВ, «не» no niega): «Девушка сидела, ___ художник не нарисовал портрет».", en: "Conjunction «until» (+ perfective, «не» does not negate): «Девушка сидела, ___ художник не нарисовал портрет»." },
        answer: "пока",
        trap: { es: "«пока не + СВ» = hasta que (con «не» gramatical). «пока + НСВ» = mientras (sin «не»).", en: "«пока не + perfective» = until." } },
      { id: "t11", difficulty: "easy", category: "connector",
        prompt: { es: "Partícula correlativa (opcional): «Если я куплю, ___ мы пойдём» (entonces).", en: "Correlative particle (optional): «Если я куплю, ___ мы пойдём» (then)." },
        answer: "то",
        trap: { es: "«то» es opcional en la principal: «Если куплю, то пойдём» = «Если куплю, пойдём».", en: "«то» is optional in main." } },
      { id: "t12", difficulty: "easy", category: "aspect",
        prompt: { es: "Aspecto en irreal: «Если бы я ___ билеты, то мы пошли бы» (si hubiera comprado, pasado купить).", en: "Aspect in irreal: «Если бы я ___ билеты, то мы пошли бы» (if I had bought, past купить)." },
        answer: "купил",
        trap: { es: "Irreal → pasado -л: «купил». No futuro «куплю» (eso sería real).", en: "Irreal → past -л: «купил»." } },

      // ═══════ 13‑24 · MEDIO (casos, aspecto, estructura, condición, деепр.) ═══════
      { id: "t13", difficulty: "medium", category: "subord",
        prompt: { es: "Caso de «перед»: «___ экзаменом» (justo antes del examen, Т.5).", en: "Case of «перед»: «___ экзаменом» (right before the exam, inst.5)." },
        answer: "экзаменом",
        trap: { es: "«перед + Т.(5)»: «перед экзаменом». «до + Р.(2)»: «до экзамена».", en: "«перед + instrumental»" } },
      { id: "t14", difficulty: "medium", category: "subord",
        prompt: { es: "Caso de «до»: «___ экзамена» (antes del examen, Р.2).", en: "Case of «до»: «___ экзамена» (before the exam, gen.2)." },
        answer: "экзамена",
        trap: { es: "«до + Р.(2)»: «до экзамена». «перед + Т.(5)»: «перед экзаменом».", en: "«до + genitive»" } },
      { id: "t15", difficulty: "medium", category: "aspect",
        prompt: { es: "Aspecto en «пока» simultaneidad: «пока художник ___ портрет» (mientras pintaba, НСВ рисовать).", en: "Aspect in «пока» simultaneity: «пока художник ___ портрет» (while painting, imperfective рисовать)." },
        answer: "рисовал",
        trap: { es: "«пока + НСВ» = mientras: «рисовал». «нарисовал» (СВ) sería secuencia.", en: "«пока + imperfective»." } },
      { id: "t16", difficulty: "medium", category: "aspect",
        prompt: { es: "Aspecto en «пока не» hasta que: «пока художник не ___ портрет» (hasta que terminó, СВ нарисовать).", en: "Aspect in «пока не» until: «пока художник не ___ портрет» (until finishing, perfective нарисовать)." },
        answer: "нарисовал",
        trap: { es: "«пока не + СВ» = hasta que: «нарисовал». «рисовал» (НСВ) sería simultaneidad (sin «не»).", en: "«пока не + perfective»." } },
      { id: "t17", difficulty: "medium", category: "subord",
        prompt: { es: "Antes con mismo sujeto (infinitivo): «до того как ___ дирижёром, Спиваков выступал» (antes de convertirse).", en: "Before with same subject (infinitive): «до того как ___ дирижёром, Спиваков выступал» (before becoming)." },
        answer: "стать",
        trap: { es: "Si mismo sujeto → infinitivo: «до того как стать». Si distintos → cláusula conjugada.", en: "Same subject → infinitive." } },
      { id: "t18", difficulty: "medium", category: "subord",
        prompt: { es: "Antes con sujetos distintos (cláusula): «прежде чем художник ___ работать, он должен» (antes de que empiece, futuro начать).", en: "Before with different subjects (clause): «прежде чем художник ___ работать, он должен» (before starting, future начать)." },
        answer: "начнёт",
        trap: { es: "Si sujetos distintos → cláusula conjugada (futuro): «прежде чем художник начнёт». No infinitivo.", en: "Different subjects → conjugated clause." } },
      { id: "t19", difficulty: "medium", category: "comp",
        prompt: { es: "Irreal principal: «Если бы я купил билеты, то мы ___ на концерт» (habríamos ido, pasado пойти + бы).", en: "Irreal main clause: «Если бы я купил билеты, то мы ___ на концерт» (we would have gone, past пойти + бы)." },
        answer: "пошли бы",
        trap: { es: "Irreal: «то + pasado + бы»: «пошли бы». «пойдём» sería real (futuro).", en: "Irreal: «то + past + бы»." } },
      { id: "t20", difficulty: "medium", category: "connector",
        prompt: { es: "2.ª posición de «бы» en la principal: «Если бы я купил, то мы ___ пошли» (variante).", en: "2nd position of «бы» in the main clause: «Если бы я купил, то мы ___ пошли» (variant)." },
        answer: "бы",
        trap: { es: "2.ª posición válida: «то мы бы пошли» («бы» después de «то мы»). Equivale a «то мы пошли бы».", en: "2nd valid position: «то мы бы пошли»." } },
      { id: "t21", difficulty: "medium", category: "subord",
        prompt: { es: "Condición en or. simple «при + П.(6)»: «при ___ газет нужен словарь» (al leer, чтение П.).", en: "Condition in simple sentence «при + П.(6)»: «при ___ газет нужен словарь» (when reading, чтение prep.)." },
        answer: "чтении",
        trap: { es: "«при + П.(6)»: «при чтении» (П. de «чтение»). Equivale a «если будете читать».", en: "«при + prepositional»: «при чтении»." } },
      { id: "t22", difficulty: "medium", category: "gerund",
        prompt: { es: "Деепр. оборот como condición: «___ на фестивале, вы увидите спектакли» (si visitáis, СВ побывать).", en: "Gerund phrase as condition: «___ на фестивале, вы увидите спектакли» (if you visit, perfective побывать)." },
        answer: "побывав",
        trap: { es: "СВ деепр.: «побывать → побывал → побывав». Equivale a «если побываете».", en: "Perfective gerund: «побывав»." } },
      { id: "t23", difficulty: "medium", category: "aspect",
        prompt: { es: "Futuro en subordinada temporal: «когда оркестр ___ в Испании» (cuando actúe, futuro выступать).", en: "Future in temporal subordinate: «когда оркестр ___ в Испании» (when performing, future выступать)." },
        answer: "будет выступать",
        trap: { es: "Futuro indicativo en la subordinada temporal: «будет выступать» (no subjuntivo, no presente).", en: "Future indicative (no subjunctive)." } },
      { id: "t24", difficulty: "medium", category: "subord",
        prompt: { es: "Conjunción «mientras tanto» (fondo/contraste): «___ создавался оркестр, Спиваков был известным».", en: "Conjunction «while» (background/contrast): «___ создавался оркестр, Спиваков был известным»." },
        answer: "в то время как",
        trap: { es: "«в то время как» = mientras tanto (con contraste). «пока» = mientras (proceso en curso).", en: "«в то время как» = while (contrast)." } },

      // ═══════ 25‑35 · DIFÍCIL (distinciones, estructura, contrafactual, síntesis) ═══════
      { id: "t25", difficulty: "hard", category: "subord",
        prompt: { es: "Distinción: «mientras» (simult., sin «не») vs «hasta que» (con «не») → «___» / «___ не».", en: "Distinction: «while» (simultaneous, without «не») vs «until» (with «не») → «___» / «___ не»." },
        answer: "пока / пока",
        trap: { es: "«пока + НСВ» = mientras (sin «не»); «пока не + СВ» = hasta que (con «не» gramatical).", en: "«пока» = while; «пока не» = until." } },
      { id: "t26", difficulty: "hard", category: "aspect",
        prompt: { es: "Aspecto en secuencia después: «после того как спектакль ___» (después de que terminó, СВ закончиться).", en: "Aspect in after sequence: «после того как спектакль ___» (after finishing, perfective закончиться)." },
        answer: "закончился",
        trap: { es: "Secuencia → СВ en la subordinada: «закончился». НСВ «заканчивался» sería simultaneidad.", en: "Sequence → perfective: «закончился»." } },
      { id: "t27", difficulty: "hard", category: "comp",
        prompt: { es: "Contrafactual presente: «Если бы я ___ богат, я бы купил дом» (si fuera rico, pasado быть).", en: "Present counterfactual: «Если бы я ___ богат, я бы купил дом» (if I were rich, past быть)." },
        answer: "был",
        trap: { es: "Contrafactual presente usa pasado modal + бы: «был» (literalmente «era»). El ruso no tiene subjuntivo.", en: "Present counterfactual: modal past + бы: «был»." } },
      { id: "t28", difficulty: "hard", category: "subord",
        prompt: { es: "¿Niega la «не» en «пока не нарисовал»? →", en: "Does «не» negate in «пока не нарисовал»?" },
        answer: "нет, не отрицает (грамматическая)",
        trap: { es: "La «не» en «пока не» es partícula gramatical OBLIGATORIA sin valor negativo. La acción SÍ ocurrió.", en: "The «не» is an obligatory grammatical particle, no negation." },
      accept: ["нет", "no"]
      },
      { id: "t29", difficulty: "hard", category: "subord",
        prompt: { es: "Forma impersonal con infinitivo: «___ билеты, то можно пойти» (si se compran, купить inf.).", en: "Impersonal with infinitive: «___ билеты, то можно пойти» (if tickets are bought, купить inf.)." },
        answer: "Если купить",
        trap: { es: "«Если + инф., то можно» = condición general impersonal: «Если купить». No «Если куплю» (personal).", en: "«Если + inf., то можно» = impersonal." } },
      { id: "t30", difficulty: "hard", category: "subord",
        prompt: { es: "Sujeto mismo + infinitivo en ANTES: «до того как ___ дирижёром» (antes de convertirse).", en: "Same subject + infinitive in BEFORE: «до того как ___ дирижёром» (before becoming)." },
        answer: "стать",
        trap: { es: "Mismo sujeto → infinitivo: «до того как стать». Sujetos distintos → cláusula conjugada.", en: "Same subject → infinitive." } },
      { id: "t31", difficulty: "hard", category: "comp",
        prompt: { es: "Contrafactual con contexto: «Si el sábado hubiera hecho buen tiempo» → «___ в субботу ___ хорошая погода» (contrafactual).", en: "Counterfactual with context: «If the weather had been fine on Saturday» → «___ в субботу ___ хорошая погода» (counterfactual)." },
        answer: "Если бы / была",
        trap: { es: "«Если бы + pasado» = contrafactual: «Если бы была хорошая погода» (si hubiera hecho buen tiempo).", en: "«Если бы + past» = counterfactual." } },
      { id: "t32", difficulty: "hard", category: "subord",
        prompt: { es: "Síntesis temporal: «mientras pintaba» = «___ + НСВ»; «después de que terminó» = «___ + СВ».", en: "Temporal synthesis: «while painting» = «___ + НСВ»; «after finishing» = «___ + СВ»." },
        answer: "пока / после того как",
        trap: { es: "«пока + НСВ» = mientras; «после того как + СВ» = después de que. El aspecto distingue simult. de secuencia.", en: "«пока + imperfective» / «после того как + perfective»." } },
      { id: "t33", difficulty: "hard", category: "comp",
        prompt: { es: "Real vs irreal (mismo contexto): «Si hace buen tiempo, iremos» = «Если ___ хорошая погода, поедем» (real, futuro); «Si hubiera hecho, habríamos ido» = «Если бы ___ хорошая погода, поехали бы» (irreal, pasado).", en: "Real vs irreal (same context): «If the weather is good, we'll go» = «Если ___ хорошая погода, поедем» (real, future); «If it had been good, we would have gone» = «Если бы ___ хорошая погода, поехали бы» (irreal, past)." },
        answer: "будет / была",
        trap: { es: "Real → futuro «будет»; irreal → pasado «была» + бы. El español distingue con subjuntivo; el ruso con pasado+бы.", en: "Real → future «будет»; irreal → past «была» + бы." } },
      { id: "t34", difficulty: "hard", category: "gerund",
        prompt: { es: "Деепр. оборот vs при + П.: «побывав на фестивале» (СВ деепр.) = «при ___ на фестивале» (П. посещение).", en: "Gerund phrase vs при + prep.: «побывав на фестивале» (perfective gerund) = «при ___ на фестивале» (prep. посещение)." },
        answer: "посещении",
        trap: { es: "«побывав» (СВ деепр.) = «при посещении» (при + П.): ambos expresan condición en or. simple.", en: "«побывав» = «при посещении»." } },
      { id: "t35", difficulty: "hard", category: "comp",
        prompt: { es: "Estructura irreal completa: «Si hubiera comprado entradas, habríamos ido» → «___ я ___ билеты, то мы ___» (3 elementos).", en: "Full unreal structure: «If I had bought tickets, we would have gone» → «___ я ___ билеты, то мы ___» (3 elements)." },
        answer: "Если бы / купил / пошли бы",
        trap: { es: "«Если бы + pasado, то + pasado + бы»: dos «бы», dos pasados, sin subjuntivo.", en: "«Если бы + past, то + past + бы»: two «бы», two pasts." } },
    ],
  },
};
