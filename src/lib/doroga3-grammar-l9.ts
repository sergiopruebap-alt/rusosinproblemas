import type { DorogaModule } from "./doroga1-grammar";

// ============================================================
//  FASE III · УРОК 9 (Дорога в Россию 3, сертификационный B2 / ТРКИ-2)
//  PDF: «Дорога в Россию 3» (первый уровень - II), Урок 9 (págs. 298–339+).
//  Тема: «Здоровье. Путешествия. Спорт» (salud, viajes, deporte).
//  Эпиграф (Е. Долматовский): «Я же с дальней дорогой знаком по-другому:
//    Как уеду, так тянет к далёкому дому. А едва подойду к дорогому порогу —
//    Ничего не поделаешь — тянет в дорогу.»
//  Речевые образцы (verbatim del libro):
//    «Здоровье человека укрепляется благодаря занятиям спортом.
//     Из-за ухудшения экологической ситуации люди стали чаще болеть.
//     В результате научных экспериментов было доказано, что смех продлевает жизнь.
//     Каждый человек должен заботиться о своём здоровье, потому что здоровье — это жизнь.
//     Так как смех положительно влияет на наше здоровье, людям нужно больше смеяться.
//     Учёный хотел узнать секреты древней медицины, поэтому отправился на Тибет.
//     Путешественник берёт с собой магнитофон, для того чтобы слушать музыку.
//     Его послали учиться в Россию, для того чтобы он стал переводчиком.
//     Несмотря на известность, Ф. Конюхов остаётся очень простым человеком.
//     Несмотря на то что учёные создают много новых лекарств, лекарство от СПИДа ещё не найдено.
//     Хотя спортсмен выступал хорошо, он получил очень низкую оценку.»
//  Грамматический материал del урока (verbatim del índice del libro):
//    I.   Выражение причинно-следственных отношений в простом и сложном
//         предложениях (Причина + Следствие).
//    II.  Выражение целевых отношений в простом и сложном предложениях.
//    III. Выражение уступительных отношений в простом и сложном предложениях.
//  Тексты del урока: «Эрнст Мулдашев» (oculista y místico tibetano), «Голос и глаз»
//    (relato de A. Grin), «Путешественник Фёдор Конюхов» (viajero ruso), «Быстрее,
//    выше, сильнее!» (lema olímpico), «Афинский герой», «Дети Индиго — кто они?»,
//    «Рождественские каникулы» y textos sobre salud, medicina alternativa y deporte.
//  Es la NOVENA y ÚLTIMA lección del Libro 3: CIERRA la serie de TRES lecciones
//  (Уроки 7-9) sobre las СЛОЖНЫЕ ПРЕДЛОЖЕНИЯ (oraciones compuestas) y la
//  sintaxis avanzada del B2, y prepara el ТРКИ-2 (Test of Russian as a Foreign
//  Language, nivel II = B2). Mientras Урок 7 introdujo los ЧИСЛИТЕЛЬНЫЕ y los
//  ДЕЕПРИЧАСТИЯ, y Урок 8 las relaciones TEMPORALES y CONDICIONALES, Урок 9
//  completa el sistema con TRES grandes familias de RELACIONES
//  INTERORACIONALES que se expresan a DOS niveles (oración simple + oración
//  compuesta): las CAUSALES-CONSECUTIVAS, las FINALES y las CONCESIVAS.
//  PRIMERO, las ПРИЧИННО-СЛЕДСТВЕННЫЕ ОТНОШЕНИЯ (relaciones causales-
//  consecutivas) responden a dos preguntas: «почему? от чего?» (¿por qué? ¿de
//  qué?) para la CAUSA, y «что произошло в результате?» (¿qué ocurrió como
//  resultado?) para la CONSECUENCIA. En la ORACIÓN SIMPLE, la causa se expresa
//  con preposiciones que rigen casos distintos y tienen un matiz de polaridad:
//  «благодаря + Д.(3)» (gracias a — causa POSITIVA, con buen resultado: «здоровье
//  укрепляется благодаря занятиям спортом»); «из-за + Р.(2)» (a causa de — causa
//  NEGATIVA, con mal resultado: «из-за плохой погоды не пошли гулять»); «в
//  результате + Р.(2)» (como resultado de — neutral: «в результате экспериментов
//  доказано»); «от + Р.(2)» (de — causa de emoción o muerte: «смеяться от радости,
//  плакать от горя, умереть от болезни»). El ДЕЕПРИЧАСТНЫЙ ОБОРОТ también
//  puede expresar causa (recap de L7): «тренируясь каждый день, стал чемпионом =
//  потому что тренировался» (НСВ деепр. = causa simultánea); «изучив карту,
//  изменил маршрут = так как изучил» (СВ деепр. = causa anterior). En la ORACIÓN
//  COMPUESTA, la CAUSA se expresa con conjunciones subordinantes:
//  «потому что...» (porque — solo DESPUÉS de la principal: «выступил хорошо,
//  потому что тренировался»); «так как...» (ya que / puesto que — ANTES o
//  DESPUÉS: «так как тренировался, выступил хорошо» o «выступил хорошо, так
//  как тренировался»); «благодаря тому что...» (gracias a que); «из-за того что...»
//  (a causa de que); «в результате того что...» (como resultado de que). La
//  CONSECUENCIA se expresa con adverbios/conjunciones que introducen el
//  resultado DESPUÉS de la principal: «поэтому...» (por eso / por lo tanto —
//  «тренировался, поэтому выступил хорошо»); «в результате чего...» (como
//  resultado de lo cual); «так что...» (de modo que). La regla de POSICIÓN es
//  capital: «потому что» y «поэтому» solo pueden ir DESPUÉS de la principal;
//  «так как» puede ir ANTES o DESPUÉS (es la más flexible). SEGUNDO, las
//  ЦЕЛЕВЫЕ ОТНОШЕНИЯ (relaciones finales/de propósito) responden a «с какой
//  целью? зачем? для чего?» (¿con qué finalidad? ¿para qué?). En la ORACIÓN
//  SIMPLE, con preposiciones: «для + Р.(2)» (para: «для путешествия»), «ради +
//  Р.(2)» (por / en pro de: «ради здоровья»), «с целью + Р.(2)» (con el fin de:
//  «с целью исследования»). En la ORACIÓN COMPUESTA, con la conjunción
//  «чтобы...» (para que / a fin de) que tiene una REGLA SINTÁCTICA crucial: si
//  los sujetos de la principal y la subordinada son el MISMO → «чтобы +
//  INFINITIVO» («я поеду, чтобы увидеть» = yo voy y yo veo → infinitivo); si los
//  sujetos son DISTINTOS → «чтобы + PASADO -л» («врач сказал, чтобы я принимал
//  лекарство» = el médico dice y yo tomo → pasado «принимал» que funciona
//  como SUBJUNTIVO, igual que con «если бы»). Existe la variante reforzada
//  «для того чтобы...» con la misma regla de sujeto. TERCERO, las УСТУПИТЕЛЬНЫЕ
//  ОТНОШЕНИЯ (relaciones concesivas) expresan que la acción principal ocurre A
//  PESAR DE un obstáculo. En la ORACIÓN SIMPLE, con la preposición «несмотря
//  на + В.(4)» (a pesar de: «несмотря на опасность, альпинисты поднимаются») y el
//  деепричастный оборот concesivo («рискуя жизнью, продолжил = несмотря на то
//  что рисковал»). En la ORACIÓN COMPUESTA, con dos conjunciones:
//  «несмотря на то что...» (a pesar de que — «несмотря на то что учёные создают
//  много лекарств, лекарство от СПИДа не найдено») y «хотя...» (aunque — «хотя
//  спортсмен выступал хорошо, получил низкую оценку»). Ambas pueden ir ANTES
//  o DESPUÉS de la principal. La trampa capital del hispanohablante es triple.
//  Primera: el español distingue «gracias a» (positivo) y «por culpa de»
//  (negativo) con dos construcciones distintas, mientras que el ruso marca la
//  polaridad con DOS preposiciones y DOS casos: «благодаря + Д.(3)» (positivo) vs
//  «из-за + Р.(2)» (negativo) — elegir la equivocada cambia el matiz («благодаря
//  болезни» suena irónico o incorrecto). Segunda: el español usa el subjuntivo
//  después de «para que» cuando los sujetos son distintos («para que él venga»),
//  mientras que el ruso usa «чтобы + PASADO -л» («чтобы он пришёл») — el pasado
//  funciona como marcador del modo irreal/subjuntivo (igual que con «если бы»);
//  con mismo sujeto, el español usa el infinitivo («para ver») y el ruso también
//  («чтобы видеть»). Tercera: el español usa «aunque» + indicativo o subjuntivo
//  («aunque llueve / aunque llueva»), mientras que el ruso usa «хотя» siempre con
//  indicativo («хотя идёт дождь») — el ruso no distingue modo después de «хотя».
//  Урок 9 CIERRA el Libro 3 y el nível B2: el alumno que domina los TRES
//  sistemas (causal-consecutivo, final, concesivo) en sus DOS niveles (simple +
//  compuesta) está preparado para el ТРКИ-2, porque sabe construir todas las
//  relaciones interoracionales que exige el examen: causa, consecuencia, propósito,
//  concesión, con la polaridad correcta (благодаря/из-за), la regla de sujeto en
//  «чтобы» (infinitivo/pasado), y la posición correcta de las conjunciones
//  (потому что/поэтому solo después; так как/хотя antes o después).
// ============================================================

export const B3L9_MODULE: DorogaModule = {
  id: "b3-l9",
  book: 3,
  lesson: 9,
  fase: "III",
  urokTitleRu:
    "Здоровье человека укрепляется благодаря занятиям спортом. Из-за ухудшения экологической ситуации люди стали чаще болеть. Каждый человек должен заботиться о своём здоровье, потому что здоровье — это жизнь. Так как смех положительно влияет на наше здоровье, людям нужно больше смеяться. Учёный отправился на Тибет, поэтому узнал секреты древней медицины. Путешественник берёт магнитофон, для того чтобы слушать музыку. Его послали учиться в Россию, для того чтобы он стал переводчиком. Несмотря на известность, Конюхов остаётся простым человеком. Хотя спортсмен выступал хорошо, он получил низкую оценку.",
  urokTitleEs:
    "La salud del hombre se fortalece gracias a hacer deporte. A causa del empeoramiento de la situación ecológica, la gente empezó a enfermar más a menudo. Cada persona debe cuidar su salud, porque la salud es la vida. Ya que la risa influye positivamente en nuestra salud, hay que reír más. El científico fue al Tíbet, por eso conoció los secretos de la medicina antigua. El viajero lleva un magnetófono para escuchar música. Lo enviaron a estudiar a Rusia para que se hiciera traductor. A pesar de su fama, Konyukhov sigue siendo una persona sencilla. Aunque el deportista actuó bien, recibió una nota baja.",
  skill: {
    es: "Dominar los TRES grandes sistemas de RELACIONES INTERORACIONALES que CIERRAN el B2 y preparan el ТРКИ-2. Cada sistema se expresa a DOS niveles (oración simple + oración compuesta).\n(I) ПРИЧИННО-СЛЕДСТВЕННЫЕ ОТНОШЕНИЯ (causal-consecutivas).\n  • CAUSA (почему? от чего?) — SIMPLE: «благодаря + Д.(3)» (gracias a, POSITIVO: «благодаря занятиям спортом»), «из-за + Р.(2)» (a causa de, NEGATIVO: «из-за плохой погоды»), «в результате + Р.(2)» (como resultado de, NEUTRAL), «от + Р.(2)» (de, causa emoción/muerte: «смеяться от радости, умереть от болезни»); деепр. оборот (тренируясь = porque entrena; изучив = ya que estudió). COMPUESTA: «потому что...» (porque, SOLO DESPUÉS), «так как...» (ya que, ANTES/DESPUÉS), «благодаря тому что...» (gracias a que), «из-за того что...» (a causa de que), «в результате того что...».\n  • СЛЕДСТВИЕ (что в результате?) — «поэтому...» (por eso, SOLO DESPUÉS), «в результате чего...» (como resultado de lo cual), «так что...» (de modo que).\n  REGLA DE POSICIÓN: «потому что» y «поэтому» solo DESPUÉS; «так как» ANTES o DESPUÉS (flexible).\n(II) ЦЕЛЕВЫЕ ОТНОШЕНИЯ (finales, с какой целью? зачем?).\n  • SIMPLE: «для + Р.(2)» (para), «ради + Р.(2)» (por/en pro de), «с целью + Р.(2)» (con el fin de).\n  • COMPUESTA: «чтобы...» (para que/a fin de) con REGLA DE SUJETO: MISMO sujeto → «чтобы + INFINITIVO» («я поеду, чтобы увидеть»); sujetos DISTINTOS → «чтобы + PASADO -л» («врач сказал, чтобы я принимал» = el pasado funciona como SUBJUNTIVO, igual que «si бы»); variante «для того чтобы...» con la misma regla.\n(III) УСТУПИТЕЛЬНЫЕ ОТНОШЕНИЯ (concesivas, a pesar de qué?).\n  • SIMPLE: «несмотря на + В.(4)» (a pesar de: «несмотря на опасность»); деепр. оборот concesivo («рискуя жизнью = a pesar de arriesgar»).\n  • COMPUESTA: «несмотря на то что...» (a pesar de que), «хотя...» (aunque); AMBAS ANTES o DESPUÉS; «хотя» SIEMPRE con indicativo (no distingue modo como el español).\nTRAMPAS: «gracias a» (positivo) vs «por culpa de» (negativo) español → ruso «благодаря+Д.» vs «из-за+Р.» (la polaridad se marca con preposición+caso); «para que él venga» español con subjuntivo → ruso «чтобы он пришёл» (pasado como subjuntivo, igual que «если бы»); «aunque llueve/llueva» español con indic./subjunt. → ruso «хотя идёт» (siempre indicativo); «porque» puede empezar la frase en español coloquial → ruso «потому что» SOLO después (para empezar usar «так как»).",
    en: "Master the THREE major INTER-CLAUSAL RELATION systems that CLOSE B2 and prepare ТРКИ-2. Each system at two levels (simple + complex sentence).\n(I) CAusal-CONSECUTIVE relations.\n  • CAUSE — SIMPLE: благодаря+dat (thanks to, POSITIVE), из-за+gen (because of, NEGATIVE), в результате+gen (as a result of, NEUTRAL), от+gen (of, emotion/death); gerund phrase. COMPLEX: потому что (because, AFTER only), так как (since, BEFORE/AFTER), благодаря/из-за/в результате того что.\n  • CONSEQUENCE — поэтому (so, AFTER only), в результате чего (as a result of which), так что.\n  POSITION RULE: потому что and поэтому only AFTER; так как BEFORE or AFTER.\n(II) PURPOSE relations.\n  • SIMPLE: для+gen, ради+gen, с целью+gen.\n  • COMPLEX: чтобы with SUBJECT RULE: SAME subject → чтобы + INFINITIVE; DIFFERENT → чтобы + PAST -л (past as subjunctive, like «если бы»); variant для того чтобы.\n(III) CONCESSIVE relations.\n  • SIMPLE: несмотря на+acc (in spite of); gerund phrase (рискуя).\n  • COMPLEX: несмотря на то что (in spite of the fact that), хотя (although); both BEFORE or AFTER; хотя ALWAYS indicative.\nTRAPS: Spanish «gracias a»/«por culpa de» → Russian благодаря+dat/из-за+gen (polarity by prep+case); Spanish «para que venga» subjunctive → Russian «чтобы он пришёл» (past as subjunctive); Spanish «aunque llueve/llueva» ind./subj. → Russian «хотя идёт» (always indicative); Spanish «porque» can start sentence → Russian «потому что» only after (use «так как» to start).",
  },
  requires: ["b3-l7", "b3-l8"], // tras los деепричастия (L7), las relaciones temporales+condicionales (L8).

  // ---------- 1. SUB-TARJETAS DE GRAMÁTICA PURA ----------
  subCards: [
    // ---- 9.1 Причина en oración simple: благодаря+Д. / из-за+Р. / в результате+Р. / от+Р. + деепр. ----
    {
      id: "b3l9-cause-prep",
      title: {
        es: "Причина en oración simple: благодаря+Д. / из-за+Р. / в результате+Р. / от+Р. + деепр. оборот",
        en: "Cause in simple sentences: благодаря+dat / из-за+gen / в результате+gen / от+gen + gerund phrase",
      },
      ruleStructured: {
        lead: {
          es: "En la ORACIÓN SIMPLE, la CAUSA se expresa con preposiciones que rigen casos distintos y tienen un MATIZ DE POLARIDAD (positivo/negativo/neutral). «благодаря + Д.(3)» (gracias a — causa POSITIVA, con buen resultado: «здоровье укрепляется благодаря занятиям спортом»). «из-за + Р.(2)» (a causa de — causa NEGATIVA, con mal resultado: «из-за плохой погоды не пошли гулять»). «в результате + Р.(2)» (como resultado de — NEUTRAL: «в результате экспериментов доказано»). «от + Р.(2)» (de — causa de EMOCIÓN o MUERTE: «смеяться от радости, плакать от горя, умереть от болезни»). El ДЕЕПРИЧАСТНЫЙ ОБОРОТ también expresa causa: «тренируясь каждый день, стал чемпионом = потому что тренировался» (НСВ деепр. = causa simultánea); «изучив карту, изменил маршрут = так как изучил» (СВ деепр. = causa anterior).",
          en: "In the SIMPLE SENTENCE, CAUSE is expressed by prepositions governing different cases with a POLARITY nuance. «благодаря + dat.(3)» (thanks to — POSITIVE cause). «из-за + gen.(2)» (because of — NEGATIVE cause). «в результате + gen.(2)» (as a result of — NEUTRAL). «от + gen.(2)» (of — emotion/death cause). The GERUND PHRASE also expresses cause: «тренируясь = потому что тренировался» (imperfective); «изучив = так как изучил» (perfective).",
        },
        points: [
          { tag: { es: "благодаря + Д.(3) — POSITIVO", en: "благодаря + dat.(3) — POSITIVE" }, text: { es: "«gracias a» (causa con buen resultado): «Здоровье укрепляется благодаря занятиям спортом» (la salud se fortalece gracias a hacer deporte); «Спортсмен добился результатов благодаря тренеру» (logró resultados gracias a su entrenador); «Благодаря развитию техники люди могут общаться» (gracias al desarrollo de la técnica, la gente puede comunicarse). Rige dativo.", en: "«thanks to» (good result): «Благодаря занятиям спортом». Governs dative." } },
          { tag: { es: "из-за + Р.(2) — NEGATIVO", en: "из-за + gen.(2) — NEGATIVE" }, text: { es: "«a causa de / por culpa de» (causa con mal resultado): «Из-за плохой погоды не пошли гулять» (a causa del mal tiempo no salimos); «Из-за тяжёлой болезни не смог приехать» (a causa de una grave enfermedad no pudo venir); «Из-за развития компьютеров люди потеряли работу» (a causa del desarrollo de los ordenadores, la gente perdió trabajo). Rige genitivo.", en: "«because of» (bad result): «Из-за плохой погоды». Governs genitive." } },
          { tag: { es: "в результате + Р.(2) — NEUTRAL", en: "в результате + gen.(2) — NEUTRAL" }, text: { es: "«como resultado de» (neutral, resultado objetivo): «В результате экспериментов доказано, что смех продлевает жизнь» (como resultado de experimentos se demostró que la risa alarga la vida); «В результате тестирования психологи обнаружили» (como resultado del test, los psicólogos descubrieron); «В результате исследований создано новое лекарство» (como resultado de investigaciones se creó una nueva medicina). Rige genitivo.", en: "«as a result of» (neutral): «В результате экспериментов». Genitive." } },
          { tag: { es: "от + Р.(2) — EMOCIÓN/MUERTE", en: "от + gen.(2) — EMOTION/DEATH" }, text: { es: "«de» (causa de emoción o muerte): EMOCIONES: «смеяться от радости/от счастья» (reír de alegría), «плакать от горя/от обиды/от боли/от страха» (llorar de pena/ofensa/dolor/miedo). MUERTE: «умереть от болезни/от старости/от голода/от холода» (morir de enfermedad/vejez/hambre/frío). «Она плакала от радости, потому что друг снова мог видеть». Rige genitivo.", en: "«of» (emotion/death cause): «смеяться от радости»; «умереть от болезни». Genitive." } },
          { tag: { es: "деепр. НСВ — causa simultánea", en: "gerund imperfective — simultaneous cause" }, text: { es: "El деепр. НСВ (-а/-я) expresa causa simultánea: «Тренируясь каждый день, спортсмен стал чемпионом» (= потому что тренировался — entrenando cada día, se hizo campeón); «Понимая трудности, он всё же пошёл» (= потому что понимал — comprendiendo las dificultades, aun así fue).", en: "The imperfective gerund (-а/-я) expresses simultaneous cause: «Тренируясь, стал чемпионом = потому что тренировался»." } },
          { tag: { es: "деепр. СВ — causa anterior", en: "gerund perfective — prior cause" }, text: { es: "El деепр. СВ (-в/-вши) expresa causa anterior: «Изучив новую карту, путешественник изменил маршрут» (= так как изучил — tras estudiar el nuevo mapa, el viajero cambió su ruta); «Потеряв карту, он заблудился» (= так как потерял — al perder el mapa, se perdió).", en: "The perfective gerund (-в/-вши) expresses prior cause: «Изучив карту, изменил = так как изучил»." } },
          { tag: { es: "polaridad: + vs −", en: "polarity: + vs −" }, text: { es: "DISTINCIÓN capital: «благодаря + Д.» = causa POSITIVA (gracias a, buen resultado); «из-за + Р.» = causa NEGATIVA (a causa de, mal resultado). Elegir la equivocada cambia el matiz: «*благодаря болезни» suena irónico/incorrecto (debe ser «из-за болезни»); «*из-за помощи тренера» suena a reproche (debe ser «благодаря помощи тренера»).", en: "KEY DISTINCTION: «благодаря + dat.» = POSITIVE cause; «из-за + gen.» = NEGATIVE cause. Wrong choice changes nuance: «*благодаря болезни» sounds ironic/incorrect." } },
        ],
      },
      rule: {
        es: "En la ORACIÓN SIMPLE, la CAUSA se expresa con un sistema de preposiciones que rigen casos distintos y, sobre todo, llevan un MATIZ DE POLARIDAD que distingue causas positivas (con buen resultado) de causas negativas (con mal resultado) y neutrales (resultado objetivo). El libro presenta el sistema en la Tabla 1 (pág 301) con cuatro preposiciones. La PRIMERA es «благодаря + Д.(3)» (gracias a), que expresa una causa POSITIVA, es decir, un factor que produce un buen resultado: «Здоровье человека укрепляется благодаря занятиям спортом» (la salud del hombre se fortalece gracias a hacer deporte — hacer deporte es positivo, produce salud); «Спортсмен добился хороших результатов благодаря своему тренеру» (el deportista logró buenos resultados gracias a su entrenador — el entrenador es un factor positivo); «В настоящее время благодаря развитию компьютерной техники люди могут свободно общаться» (actualmente, gracias al desarrollo de la informática, la gente puede comunicarse libremente — el desarrollo es positivo); «Благодаря Интернету каждый человек имеет возможность быстро получить информацию» (gracias a Internet, cada persona puede obtener información rápidamente). «Благодаря» rige siempre DATIVO (Д.3). La SEGUNDA es «из-за + Р.(2)» (a causa de / por culpa de), que expresa una causa NEGATIVA, es decir, un factor que produce un mal resultado o un problema: «Из-за ухудшения экологической ситуации люди стали чаще болеть» (a causa del empeoramiento de la situación ecológica, la gente enferma más a menudo — el empeoramiento es negativo); «Из-за тяжёлой болезни учёный не смог приехать на конференцию» (a causa de una grave enfermedad, el científico no pudo venir a la conferencia — la enfermedad es negativa); «Из-за развития компьютерной техники многие люди потеряли свои рабочие места» (a causa del desarrollo de la informática, mucha gente perdió su trabajo — aquí el mismo desarrollo que antes era positivo se presenta como negativo porque causa paro); «Из-за плохой погоды мы не пошли гулять» (a causa del mal tiempo no salimos a pasear). «Из-за» rige siempre GENITIVO (Р.2). La TERCERA es «в результате + Р.(2)» (como resultado de), que expresa una causa NEUTRAL u objetiva, sin connotación positiva ni negativa, simplemente el proceso o factor que produjo un resultado: «В результате научных экспериментов было доказано, что смех продлевает жизнь» (como resultado de experimentos científicos se demostró que la risa alarga la vida); «В результате тестирования психологи обнаружили, что современные дети очень умные» (como resultado del test, los psicólogos descubrieron que los niños actuales son muy listos); «В результате исследований учёный создал новое лекарство» (como resultado de investigaciones, el científico creó una nueva medicina). «В результате» rige GENITIVO (Р.2). La CUARTA es «от + Р.(2)» (de), que expresa la causa de una EMOCIÓN o de la MUERTE: para emociones, «смеяться от радости, от счастья» (reír de alegría, de felicidad), «плакать от горя, от обиды, от боли, от страха» (llorar de pena, de ofensa, de dolor, de miedo); para la muerte, «умереть от болезни, от старости, от голода, от холода» (morir de enfermedad, de vejez, de hambre, de frío). El ejemplo del libro: «Она плакала от радости, потому что её друг снова мог видеть» (ella lloraba de alegría, porque su amigo volvía a poder ver); «Путешественник чуть не погиб от голода и холода во время экспедиции по Антарктиде» (el viajero casi murió de hambre y frío durante la expedición a la Antártida). «От» rige GENITIVO (Р.2). Además, el ДЕЕПРИЧАСТНЫЙ ОБОРОТ puede expresar causa (recap de L7): el деепр. НСВ (-а/-я) expresa una causa SIMULTÁNEA: «Спортсмен стал олимпийским чемпионом, тренируясь много часов каждый день» (= Спортсмен стал чемпионом, потому что тренировался — el deportista se hizo campeón olímpico porque entrenaba muchas horas cada día); el деепр. СВ (-в/-вши) expresa una causa ANTERIOR: «Изучив новую карту, путешественник должен был изменить свой маршрут» (= Путешественник должен был изменить маршрут, так как изучил новую карту — tras estudiar el nuevo mapa, el viajero tuvo que cambiar su ruta porque lo había estudiado). La DISTINCIÓN de POLARIDAD entre «благодаря» y «из-за» es la trampa capital del hispanohablante. El español distingue «gracias a» (positivo) y «por culpa de» (negativo) con dos construcciones léxicamente distintas, pero a menudo usa «por» de forma neutra («por la lluvia», «por la enfermedad») sin marcar la polaridad. El ruso, en cambio, marca SIEMPRE la polaridad con la elección de la preposición: «благодаря + Д.» para lo positivo, «из-за + Р.» para lo negativo. Elegir la equivocada produce un efecto irónico o incorrecto: «*благодаря болезни» (gracias a la enfermedad) suena irónico o sarcástico, como si la enfermedad fuera una bendición; «*из-за помощи тренера» (por culpa de la ayuda del entrenador) suena a reproche, como si la ayuda fuera un perjuicio. La regla práctica es: si el resultado es BUENO → «благодаря + Д.»; si el resultado es MALO → «из-за + Р.»; si es neutral u objetivo → «в результате + Р.»; si es causa de emoción o muerte → «от + Р.». La consolidación del sistema preposicional causal permite al estudiante expresar la causa con la polaridad y el caso correctos.",
        en: "In the SIMPLE SENTENCE, CAUSE is expressed by prepositions governing different cases with a POLARITY nuance (positive/negative/neutral). Table 1 (p.301) presents four prepositions. FIRST: «благодаря + dat.(3)» (thanks to), POSITIVE cause (good result): «Здоровье укрепляется благодаря занятиям спортом» (health strengthens thanks to sports); «Спортсмен добился результатов благодаря тренеру»; «Благодаря развитию техники люди могут общаться». SECOND: «из-за + gen.(2)» (because of), NEGATIVE cause (bad result): «Из-за ухудшения экологии люди болеют»; «Из-за болезни не смог приехать»; «Из-за плохой погоды не пошли гулять». THIRD: «в результате + gen.(2)» (as a result of), NEUTRAL: «В результате экспериментов доказано, что смех продлевает жизнь»; «В результате исследований создано лекарство». FOURTH: «от + gen.(2)» (of), emotion/death cause: «смеяться от радости»; «плакать от горя»; «умереть от болезни, от голода, от холода». GERUND PHRASE as cause (recap L7): imperfective «тренируясь = потому что тренировался» (simultaneous); perfective «изучив = так как изучил» (prior). POLARITY DISTINCTION: «благодаря+dat.» = positive; «из-за+gen.» = negative. Wrong choice sounds ironic («*благодаря болезни») or reproachful («*из-за помощи»). Rule: good result → благодаря; bad result → из-за; neutral → в результате; emotion/death → от.",
      },
      why: {
        es: "El español expresa la causa en la oración simple con preposiciones que no distinguen sistemáticamente la polaridad: «gracias a» (positivo) y «por culpa de» (negativo) son dos construcciones léxicamente marcadas, pero «por» se usa de forma neutra para ambas («por la lluvia no salí», «por la enfermedad no vino»), y «a causa de» es neutral. El ruso, en cambio, marca SIEMPRE la polaridad con la elección de la preposición y el caso: «благодаря + Д.(3)» para lo positivo, «из-за + Р.(2)» para lo negativo, «в результате + Р.(2)» para lo neutral. La razón estructural es que el ruso trata la POLARIDAD de la causa como una categoría gramatical obligatoria marcada en la preposición, comparable a cómo marca el aspecto o el caso. Para el hispanohablante, la pista más útil es preguntarse ¿el resultado es BUENO o MALO? Si bueno → «благодаря + Д.» (la salud mejora, se logra un resultado, se supera un obstáculo); si malo → «из-за + Р.» (se pierde algo, se enferma, se fracasa); si neutral → «в результате + Р.» (resultado objetivo de un proceso). La segunda pista es el caso: «благодаря» rige DATIVO (благодаря занятиям, тренеру), las demás rigen GENITIVO (из-за погоды, в результате экспериментов, от радости). La tercera pista es la especialización de «от + Р.» para causas de EMOCIÓN (reír/llorar de...) y de MUERTE (morir de...), que el español expresa con «de»: «reír de alegría» = «смеяться от радости». La cuarta pista es el деепричастный оборот como causa: НСВ (-а/-я) = causa simultánea («тренируясь = porque entrena»); СВ (-в) = causa anterior («изучив = ya que estudió»). La quinta pista es evitar el error de polaridad: «*благодаря болезни» (gracias a la enfermedad) es irónico/incorrecto; lo correcto es «из-за болезни». La consolidación del sistema causal preposicional permite al estudiante expresar la causa con la polaridad y el caso correctos.",
        en: "Spanish expresses cause with prepositions that do not systematically distinguish polarity: «gracias a» (positive) and «por culpa de» (negative) are marked, but «por» is neutral («por la lluvia»). Russian ALWAYS marks polarity by preposition+case: «благодаря + dat.» (positive), «из-за + gen.» (negative), «в результате + gen.» (neutral). Structural reason: Russian treats cause POLARITY as an obligatory grammatical category. Clue 1: ask good or bad result? good → благодаря; bad → из-за; neutral → в результате. Clue 2: case — благодаря governs DATIVE; others GENITIVE. Clue 3: «от + gen.» specializes in EMOTION (reír/llorar de) and DEATH (morir de) causes. Clue 4: gerund phrase as cause — imperfective (simultaneous), perfective (prior). Clue 5: avoid polarity error («*благодаря болезни» ironic/incorrect → «из-за болезни»).",
      },
      table: {
        caption: {
          es: "Таблица · Причина en oración simple (polaridad + caso)",
          en: "Table · Cause in simple sentences (polarity + case)",
        },
        headers: [
          { es: "preposición + caso", en: "preposition + case" },
          { es: "polaridad", en: "polarity" },
          { es: "uso", en: "use" },
          { es: "ejemplo", en: "example" },
        ],
        rows: [
          { label: { es: "благодаря + Д.(3)", en: "благодаря + dat.(3)" }, cells: ["POSITIVO", "gracias a (buen resultado)", "благодаря занятиям спортом"] },
          { label: { es: "из-за + Р.(2)", en: "из-за + gen.(2)" }, cells: ["NEGATIVO", "a causa de (mal resultado)", "из-за плохой погоды"] },
          { label: { es: "в результате + Р.(2)", en: "в результате + gen.(2)" }, cells: ["NEUTRAL", "como resultado de", "в результате экспериментов"] },
          { label: { es: "от + Р.(2)", en: "от + gen.(2)" }, cells: ["emoción/muerte", "de (causa emoción/muerte)", "смеяться от радости; умереть от болезни"] },
          { label: { es: "деепр. НСВ (-а/-я)", en: "gerund imperfective" }, cells: ["causa simult.", "porque (proceso)", "тренируясь = потому что тренировался"] },
          { label: { es: "деепр. СВ (-в)", en: "gerund perfective" }, cells: ["causa anterior", "ya que (acción acabada)", "изучив = так как изучил"] },
        ],
      },
      examples: [
        { ru: "Здоровье укрепляется благодаря занятиям спортом. (благодаря + Д.3, positivo)", es: "La salud se fortalece gracias a hacer deporte.", en: "Health strengthens thanks to sports." },
        { ru: "Из-за плохой погоды мы не пошли гулять. (из-за + Р.2, negativo)", es: "A causa del mal tiempo no salimos a pasear.", en: "Because of bad weather we didn't go for a walk." },
        { ru: "В результате экспериментов доказано, что смех продлевает жизнь. (в результате + Р.2, neutral)", es: "Como resultado de experimentos se demostró que la risa alarga la vida.", en: "As a result of experiments, laughter was proven to prolong life." },
        { ru: "Она плакала от радости, потому что друг снова мог видеть. (от + Р.2, emoción)", es: "Lloraba de alegría, porque su amigo volvía a poder ver.", en: "She cried from joy because her friend could see again." },
        { ru: "Спортсмен стал чемпионом, тренируясь много часов каждый день. (деепр. НСВ, causa)", es: "El deportista se hizo campeón entrenando muchas horas cada día.", en: "The athlete became champion, training many hours every day." },
        { ru: "Изучив новую карту, путешественник изменил маршрут. (деепр. СВ, causa anterior)", es: "Tras estudiar el nuevo mapa, el viajero cambió su ruta.", en: "Having studied the new map, the traveler changed his route." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa: «La salud se fortalece gracias a hacer deporte».", en: "Complete: 'Health gets stronger thanks to doing sports'." },
          ru: "Здоровье укрепляется ___ занятиям спортом.",
          options: ["благодаря", "из-за", "в результате", "от"],
          answer: "благодаря",
          explanation: { es: "«благодаря + Д.(3)» = gracias a (POSITIVO): «благодаря занятиям спортом». Rige dativo.", en: "«благодаря + dat.» = thanks to (POSITIVE)." },
          trap: { es: "Trampa: «из-за» sería negativo (a causa de); aquí el resultado es bueno → «благодаря».", en: "Trap: «из-за» is negative; good result → «благодаря»." },
        },
        {
          prompt: { es: "Completa: «Por el mal tiempo no salimos a pasear».", en: "Complete: 'Because of the bad weather we did not go for a walk'." },
          ru: "___ плохой погоды мы не пошли гулять.",
          options: ["из-за", "благодаря", "в результате", "от"],
          answer: "из-за",
          explanation: { es: "«из-за + Р.(2)» = a causa de (NEGATIVO): «из-за плохой погоды». Rige genitivo.", en: "«из-за + gen.» = because of (NEGATIVE)." },
          trap: { es: "Trampa: «благодаря» sería positivo; aquí el resultado es malo → «из-за».", en: "Trap: good result → благодаря; bad → из-за." },
        },
        {
          prompt: { es: "Completa: «reír de alegría».", en: "Complete: 'to laugh with joy'." },
          ru: "смеяться ___ радости.",
          options: ["от", "из-за", "благодаря", "в результате"],
          answer: "от",
          explanation: { es: "«от + Р.(2)» = de (causa de emoción): «смеяться от радости» (reír de alegría). Especial para emociones y muerte.", en: "«от + gen.» = of (emotion cause)." },
          trap: { es: "Trampa: «из-за радости» suena a causa negativa; «от» es la preposición de emociones.", en: "Trap: «от» for emotions, not «из-за»." },
        },
      ],
    },

    // ---- 9.2 Причина en oración compuesta: потому что / так как / того что + posición ----
    {
      id: "b3l9-cause-conj",
      title: {
        es: "Причина en oración compuesta: потому что / так как / благодаря тому что / из-за того что + posición",
        en: "Cause in complex sentences: потому что / так как / благодаря тому что / из-за того что + position",
      },
      ruleStructured: {
        lead: {
          es: "En la ORACIÓN COMPUESTA, la CAUSA se expresa con conjunciones subordinantes. «потому что...» (porque — SOLO DESPUÉS de la principal: «выступил хорошо, потому что тренировался»). «так как...» (ya que / puesto que — ANTES o DESPUÉS, flexible: «так как тренировался, выступил хорошо» o «выступил хорошо, так как тренировался»). «благодаря тому что...» (gracias a que). «из-за того что...» (a causa de que). «в результате того что...» (como resultado de que). La REGLA DE POSICIÓN es capital: «потому что» solo puede ir DESPUÉS (no puede empezar la frase); «так как» puede ir ANTES o DESPUÉS (es la más flexible y se usa para empezar).",
          en: "In the COMPLEX SENTENCE, CAUSE is expressed by subordinating conjunctions. «потому что» (because — AFTER only). «так как» (since — BEFORE or AFTER, flexible). «благодаря тому что» (thanks to the fact that). «из-за того что» (because of the fact that). «в результате того что» (as a result of the fact that). POSITION RULE: «потому что» only AFTER; «так как» BEFORE or AFTER.",
        },
        points: [
          { tag: { es: "потому что (DESPUÉS)", en: "потому что (AFTER)" }, text: { es: "«porque» — SOLO después de la principal: «Каждый человек должен заботиться о здоровье, потому что здоровье — это жизнь»; «Люди не всегда могут общаться, потому что говорят на разных языках». NO puede empezar la frase: *«Потому что...» es incorrecto.", en: "«because» — AFTER only: «должен заботиться, потому что здоровье — это жизнь». Cannot start sentence." } },
          { tag: { es: "так как (ANTES/DESPUÉS)", en: "так как (BEFORE/AFTER)" }, text: { es: "«ya que / puesto que» — ANTES o DESPUÉS: «Так как смех положительно влияет на здоровье, людям нужно больше смеяться» (antes); «Разговаривая, люди смотрят в глаза, так как глаза помогают понять человека» (después). Es la más flexible.", en: "«since» — BEFORE or AFTER: «Так как смех влияет, нужно смеяться» (before); «...так как глаза помогают» (after). Most flexible." } },
          { tag: { es: "благодаря тому что", en: "благодаря тому что" }, text: { es: "«gracias a que» (positivo): «Благодаря тому что появился Интернет, люди могут быстро получить информацию» (gracias a que apareció Internet...); «Благодаря тому что компьютер используется в медицине, врачи могут проверить организм». Forma compuesta de «благодаря».", en: "«thanks to the fact that» (positive): «Благодаря тому что появился Интернет»." } },
          { tag: { es: "из-за того что", en: "из-за того что" }, text: { es: "«a causa de que» (negativo): «Из-за того что молодые люди постоянно работают за компьютером, их зрение ухудшается» (a causa de que los jóvenes trabajan constantes con el ordenador...); «Дети стали меньше читать, из-за того что много играют». Forma compuesta de «из-за».", en: "«because of the fact that» (negative): «Из-за того что работают за компьютером, зрение ухудшается»." } },
          { tag: { es: "в результате того что", en: "в результате того что" }, text: { es: "«como resultado de que» (neutral): «В результате того что все спортсмены выступили хорошо, команда выиграла» (como resultado de que todos actuaron bien...); «Больной выздоровел, в результате того что ему была сделана операция». Forma compuesta de «в результате».", en: "«as a result of the fact that» (neutral): «В результате того что все выступили хорошо, команда выиграла»." } },
          { tag: { es: "REGLA DE POSICIÓN", en: "POSITION RULE" }, text: { es: "«потому что» SOLO DESPUÉS (no empieza frase); «так как» ANTES o DESPUÉS (puede empezar). Para empezar una frase con causa, usar «так как»: «Так как тренировался, выступил хорошо» (no *«Потому что тренировался»). El español permite «porque» al inicio en estilo coloquial; el ruso no.", en: "«потому что» only AFTER; «так как» BEFORE or AFTER. To start with cause, use «так как»." } },
          { tag: { es: "polaridad en compuesta", en: "polarity in complex" }, text: { es: "La polaridad se mantiene en las formas compuestas: «благодаря тому что» (positivo) vs «из-за того что» (negativo) vs «в результате того что» (neutral). La elección depende del resultado, igual que en la oración simple.", en: "Polarity maintained: «благодаря тому что» (positive) vs «из-за того что» (negative) vs «в результате того что» (neutral)." } },
        ],
      },
      rule: {
        es: "En la ORACIÓN COMPUESTA, la CAUSA se expresa con conjunciones subordinantes que introducen la cláusula causal. El libro presenta el sistema en la Tabla 2 (pág 302) con cinco conjunciones. La PRIMERA y más frecuente es «потому что...» (porque), que introduce la causa DESPUÉS de la cláusula principal: «Каждый человек должен заботиться о своём здоровье, потому что здоровье — это жизнь» (cada persona debe cuidar su salud, porque la salud es la vida); «Люди из разных стран не всегда могут свободно общаться, потому что говорят на разных языках» (la gente de distintos países no siempre puede comunicarse libremente, porque hablan idiomas distintos). La regla de posición de «потому что» es ABSOLUTA: solo puede ir DESPUÉS de la principal; NO puede empezar una frase. Así, *«Потому что здоровье — это жизнь, каждый должен заботиться» es INCORRECTO. Para expresar la causa al inicio de la frase, el ruso usa «так как». La SEGUNDA es «так как...» (ya que / puesto que), que es la más flexible: puede ir ANTES o DESPUÉS de la principal. Ejemplos con «так как» antes: «Так как смех положительно влияет на наше здоровье, людям нужно больше смеяться» (ya que la risa influye positivamente en nuestra salud, hay que reír más); «Так как спортсмен много тренировался, он хорошо выступил на соревнованиях» (ya que el deportista entrenó mucho, actuó bien en la competición). Ejemplos con «так как» después: «Разговаривая, люди смотрят друг другу в глаза, так как глаза помогают лучше узнать и понять человека» (al hablar, la gente se mira a los ojos, ya que los ojos ayudan a conocer y comprender mejor a la persona); «Спортсмен хорошо выступил на соревнованиях, так как он много тренировался» (el deportista actuó bien, ya que entrenó mucho). La flexibilidad de «так как» la hace ideal para empezar la frase con la causa, algo que «потому что» no permite. La TERCERA es «благодаря тому что...» (gracias a que), la forma compuesta de «благодаря», que expresa una causa POSITIVA en cláusula completa: «Благодаря тому что появился Интернет, люди могут быстро получить нужную информацию» (gracias a que apareció Internet, la gente puede obtener rápidamente la información que necesita); «Благодаря тому что компьютер используется в медицине, врачи могут проверить работу всего организма человека» (gracias a que el ordenador se usa en medicina, los médicos pueden comprobar el funcionamiento de todo el organismo). La CUARTA es «из-за того что...» (a causa de que), la forma compuesta de «из-за», que expresa una causa NEGATIVA: «Из-за того что молодые люди постоянно работают за компьютером, их зрение ухудшается» (a causa de que los jóvenes trabajan constantemente con el ordenador, su vista empeora); «Дети стали меньше читать, из-за того что они много играют на компьютере» (los niños leen menos, a causa de que juegan mucho al ordenador). La QUINTA es «в результате того что...» (como resultado de que), la forma compuesta de «в результате», que expresa una causa NEUTRAL: «В результате того что все спортсмены выступили хорошо, команда выиграла» (como resultado de que todos los deportistas actuaron bien, el equipo ganó); «Больной человек выздоровел, в результате того что ему была сделана сложная операция» (el enfermo se curó, como resultado de que le hicieron una operación complicada). La REGLA DE POSICIÓN es la trampa capital del hispanohablante. El español permite empezar una frase con «porque» en estilo coloquial («Porque llovía, no salí»), y usa «porque» y «ya que» de forma intercambiable. El ruso, en cambio, distingue estrictamente: «потому что» SOLO DESPUÉS (no puede empezar); «так как» ANTES o DESPUÉS (es la única que puede empezar). Así, para empezar una frase con la causa, hay que usar «так как»: «Так как тренировался, выступил хорошо» (correcto), no *«Потому что тренировался, выступил хорошо» (incorrecto). La segunda pista es la POLARIDAD en las formas compuestas: «благодаря тому что» (positivo), «из-за того что» (negativo), «в результате того что» (neutral) — la polaridad se mantiene igual que en la oración simple. La tercera pista es el matiz: «потому что» es la más neutra y frecuente para la causa; «так как» da un matiz de explicación o justificación; las formas compuestas «того что» son más formales y enfatizan el carácter factual de la causa. La consolidación de las conjunciones causales permite al estudiante expresar la causa en la oración compuesta con la posición y la polaridad correctas.",
        en: "In the COMPLEX SENTENCE, CAUSE is expressed by subordinating conjunctions. Table 2 (p.302) presents five. FIRST: «потому что» (because), AFTER the main only: «должен заботиться, потому что здоровье — это жизнь». POSITION RULE: «потому что» only AFTER, cannot start a sentence. SECOND: «так как» (since), most flexible — BEFORE or AFTER: «Так как смех влияет, нужно смеяться» (before); «...так как глаза помогают» (after). THIRD: «благодаря тому что» (thanks to that, positive): «Благодаря тому что появился Интернет». FOURTH: «из-за того что» (because of that, negative): «Из-за того что работают за компьютером». FIFTH: «в результате того что» (as a result of that, neutral): «В результате того что все выступили хорошо». POSITION TRAP: Spanish allows starting with «porque»; Russian «потому что» only AFTER, use «так как» to start. Polarity maintained in compound forms. Nuance: «потому что» neutral/frequent; «так как» explanation/justification; «того что» forms are formal/factual.",
      },
      why: {
        es: "El español usa «porque» y «ya que / puesto que» de forma bastante intercambiable, y permite empezar una frase con «porque» en estilo coloquial («Porque llovía, no salí»), aunque lo más frecuente es poner la causa después. El ruso, en cambio, tiene una REGLA DE POSICIÓN estricta: «потому что» SOLO puede ir DESPUÉS de la principal y NUNCA puede empezar una frase; «так как» es la única conjunción causal que puede ir ANTES o DESPUÉS. La razón estructural es que el ruso trata la posición de la cláusula causal como un marcador sintáctico: «потому что» es un conector que enlaza dos cláusulas ya expresadas (la principal primero, luego la causa); «так как» es un introductor que puede presentar la causa como premisa antes de la consecuencia. Para el hispanohablante, la pista más útil es: si quieres empezar la frase con la causa → usa «так как» («Так как тренировался, выступил bien»); si quieres poner la causa después → usa «потому что» o «так как» (ambas válidas después). La segunda pista es la POLARIDAD en las formas compuestas «того что»: «благодаря тому что» (positivo), «из-за того что» (negativo), «в результате того что» (neutral) — la polaridad se hereda de la preposición simple correspondiente. La tercera pista es el registro: «потому что» y «так как» son neutrales y frecuentes; las formas «того что» son más formales y escritas. La cuarta pista es el matiz explicativo de «так как»: da un tono de justificación o explicación («Разговаривая, люди смотрят в глаза, так как глаза помогают entender»), mientras que «потому что» es más directo. La consolidación de las conjunciones causales permite al estudiante expresar la causa con la posición y la polaridad correctas, y evitar el error de empezar con «потому что».",
        en: "Spanish uses «porque» and «ya que/puesto que» fairly interchangeably, and allows starting with «porque» colloquially. Russian has a strict POSITION RULE: «потому что» only AFTER, never starts a sentence; «так как» is the only causal conjunction that can go BEFORE or AFTER. Structural reason: Russian treats the causal clause's position as syntactic marker. Clue 1: to start with cause → «так как»; to put after → «потому что» or «так как». Clue 2: polarity in «того что» forms — «благодаря тому что» (positive), «из-за того что» (negative), «в результате того что» (neutral). Clue 3: register — «потому что/так как» neutral; «того что» forms formal/written. Clue 4: «так как» has explanatory/justificatory nuance; «потому что» is direct.",
      },
      table: {
        caption: {
          es: "Таблица · Причина en oración compuesta (conjunción + posición + polaridad)",
          en: "Table · Cause in complex sentences (conjunction + position + polarity)",
        },
        headers: [
          { es: "conjunción", en: "conjunction" },
          { es: "posición", en: "position" },
          { es: "polaridad", en: "polarity" },
          { es: "ejemplo", en: "example" },
        ],
        rows: [
          { label: { es: "потому что", en: "потому что" }, cells: ["SOLO DESPUÉS", "neutral", "выступил хорошо, потому что тренировался"] },
          { label: { es: "так как", en: "так как" }, cells: ["ANTES o DESPUÉS", "neutral", "Так как тренировался, выступил хорошо"] },
          { label: { es: "благодаря тому что", en: "благодаря тому что" }, cells: ["ANTES o DESPUÉS", "POSITIVO", "Благодаря тому что появился Интернет, люди получают информацию"] },
          { label: { es: "из-за того что", en: "из-за того что" }, cells: ["ANTES o DESPUÉS", "NEGATIVO", "Из-за того что работают за компьютером, зрение ухудшается"] },
          { label: { es: "в результате того что", en: "в результате того что" }, cells: ["ANTES o DESPUÉS", "NEUTRAL", "В результате того что все выступили хорошо, команда выиграла"] },
        ],
      },
      examples: [
        { ru: "Каждый человек должен заботиться о здоровье, потому что здоровье — это жизнь. (потому что, después)", es: "Cada persona debe cuidar su salud, porque la salud es la vida.", en: "Everyone must care for their health, because health is life." },
        { ru: "Так как смех положительно влияет на здоровье, людям нужно больше смеяться. (так как, antes)", es: "Ya que la risa influye positivamente en la salud, hay que reír más.", en: "Since laughter positively affects health, people should laugh more." },
        { ru: "Благодаря тому что появился Интернет, люди могут быстро получить информацию. (благодаря того что, positivo)", es: "Gracias a que apareció Internet, la gente puede obtener información rápida.", en: "Thanks to the Internet appearing, people can get information fast." },
        { ru: "Из-за того что молодые люди работают за компьютером, их зрение ухудшается. (из-за того что, negativo)", es: "A causa de que los jóvenes trabajan con el ordenador, su vista empeora.", en: "Because young people work at computers, their eyesight worsens." },
        { ru: "В результате того что все спортсмены выступили хорошо, команда выиграла. (в результате того что, neutral)", es: "Como resultado de que todos los deportistas actuaron bien, el equipo ganó.", en: "As a result of all athletes performing well, the team won." },
        { ru: "Разговаривая, люди смотрят в глаза, так как глаза помогают понять человека. (так как, después)", es: "Al hablar, la gente se mira a los ojos, ya que los ojos ayudan a entender.", en: "While talking, people look in the eyes, since eyes help understand." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa: «Como entrenó, el deportista actuó bien».", en: "Complete: 'Since he trained, the athlete performed well'." },
          ru: "___ тренировался, спортсмен выступил хорошо.",
          options: ["так как", "потому что", "благодаря", "поэтому"],
          answer: "так как",
          explanation: { es: "«так как» puede ir ANTES; «потому что» SOLO DESPUÉS. Para empezar → «так как».", en: "«так как» can go BEFORE; «потому что» only AFTER." },
          trap: { es: "Trampa: *«Потому что тренировался, выступил» es incorrecto; «так как» es la única que empieza.", en: "Trap: «потому что» cannot start." },
        },
        {
          prompt: { es: "Completa: «gracias a que apareció Internet».", en: "Complete: 'thanks to the Internet appearing'." },
          ru: "___ появился Интернет, люди могут быстро получить информацию.",
          options: ["Благодаря тому что", "Из-за того что", "В результате того что", "Потому что"],
          answer: "Благодаря тому что",
          explanation: { es: "«благодаря тому что» = gracias a que (POSITIVO): «Благодаря тому что появился Интернет».", en: "«благодаря тому что» = thanks to that (POSITIVE)." },
          trap: { es: "Trampa: «из-за того что» sería negativo; aquí el resultado es bueno → «благодаря того что».", en: "Trap: «из-за того что» is negative." },
        },
        {
          prompt: { es: "Completa: «Todos debemos cuidar la salud, porque la salud es la vida».", en: "Complete: 'We all must take care of health, because health is life'." },
          ru: "Каждый человек должен заботиться о здоровье, ___ здоровье — это жизнь.",
          options: ["потому что", "поэтому", "несмотря на то что", "так что"],
          answer: "потому что",
          explanation: { es: "Regla: «потому что» introduce la causa y solo puede ir después de la principal; la consecuencia se expresa con «поэтому».\nAsí se ve: «Каждый человек должен заботиться о здоровье, потому что здоровье — это жизнь.»", en: "Rule: «потому что» introduces the cause and can only come after the main clause; the consequence is expressed with «поэтому».\nLike this: 'Каждый человек должен заботиться о здоровье, потому что здоровье — это жизнь.'" },
          trap: { es: "Ojo: «поэтому» y «так что» anuncian una consecuencia y «несмотря на то что», una concesión; aquí la segunda parte explica la causa.", en: "Watch out: «поэтому» and «так что» announce a consequence and «несмотря на то что» a concession; here the second part explains the cause." },
        },
      ],
    },

    // ---- 9.3 Следствие: поэтому / в результате чего / так что (la consecuencia va DESPUÉS) ----
    {
      id: "b3l9-consequence",
      title: {
        es: "Следствие: поэтому / в результате чего / так что (la consecuencia va DESPUÉS)",
        en: "Consequence: поэтому / в результате чего / так что (consequence goes AFTER)",
      },
      ruleStructured: {
        lead: {
          es: "La CONSECUENCIA (следствие) expresa el RESULTADO de una acción o situación, y se introduce DESPUÉS de la cláusula principal. «поэтому...» (por eso / por lo tanto — SOLO DESPUÉS: «тренировался, поэтому выступил хорошо»). «в результате чего...» (como resultado de lo cual — más formal: «компьютер сломался, в результате чего была потеряна информация»). «так что...» (de modo que / así que: «был сильный ветер, так что самолёт не смог прилететь»). La REGLA DE POSICIÓN es que la consecuencia SIEMPRE va DESPUÉS de la principal (la causa primero, la consecuencia después), a diferencia de «так как» que puede ir antes.",
          en: "The CONSEQUENCE expresses the RESULT of an action/situation, introduced AFTER the main clause. «поэтому» (so/therefore — AFTER only). «в результате чего» (as a result of which — formal). «так что» (so that). POSITION RULE: consequence ALWAYS AFTER the main (cause first, consequence after).",
        },
        points: [
          { tag: { es: "поэтому (DESPUÉS)", en: "поэтому (AFTER)" }, text: { es: "«por eso / por lo tanto» — SOLO después: «Учёный хотел узнать секреты медицины, поэтому отправился на Тибет» (el científico quería conocer los secretos, por eso fue al Tíbet); «Мобильные телефоны удобны, поэтому многие пользуются ими» (los móviles son útiles, por eso mucha gente los usa). NO empieza frase.", en: "«so/therefore» — AFTER only: «Учёный хотел узнать, поэтому отправился на Тибет»." } },
          { tag: { es: "в результате чего (formal)", en: "в результате чего (formal)" }, text: { es: "«como resultado de lo cual» — formal, после principal: «Компьютер сломался, в результате чего была потеряна информация» (el ordenador se rompió, como resultado de lo cual se perdió la información); «Судьи поставили низкие оценки, в результате чего он не получил медали» (los jueces le pusieron notas bajas, como resultado de lo cual no recibió medalla).", en: "«as a result of which» — formal, after main: «Компьютер сломался, в результате чего потеряна информация»." } },
          { tag: { es: "так что", en: "так что" }, text: { es: "«de modo que / así que» — después de la principal: «Был сильный ветер, так что самолёт не смог прилететь» (había mucho viento, de modo que el avión no pudo venir); «Дороги были закрыты, так что мы остались дома» (las carreteras estaban cerradas, así que nos quedamos en casa).", en: "«so that» — after main: «Был сильный ветер, так что самолёт не смог прилететь»." } },
          { tag: { es: "causa → следствие", en: "cause → consequence" }, text: { es: "La estructura lógica es CAUSA → CONSECUENCIA: primero se enuncia la causa o situación, después la consecuencia. «тренировался (causa), поэтому выступил хорошо (consecuencia)». Esto es lo OPUESTO a «так как», donde la causa puede ir antes: «так как тренировался (causa), выступил bien (principal)».", en: "Logical structure CAUSE → CONSEQUENCE: «тренировался, поэтому выступил хорошо». Opposite of «так как»." } },
          { tag: { es: "поэтому vs потому что", en: "поэтому vs потому что" }, text: { es: "DISTINCIÓN: «потому что» introduce la CAUSA (¿почему?): «выступил хорошо, потому что тренировался» (actuó bien PORQUE entrenó). «поэтому» introduce la CONSECUENCIA (¿что в результате?): «тренировался, поэтому выступил хорошо» (entrenó, POR TANTO actuó bien). La misma información, distinta dirección lógica.", en: "DISTINCTION: «потому что» introduces CAUSE; «поэтому» introduces CONSEQUENCE. Same info, different logical direction." } },
        ],
      },
      rule: {
        es: "La CONSECUENCIA (следствие) expresa el RESULTADO que se deduce de una acción o situación enunciada en la cláusula principal. A diferencia de la causa (que responde a «почему?»), la consecuencia responde a «что произошло в результате?» (¿qué ocurrió como resultado?). El libro la presenta en la Tabla 2 (pág 302) dentro del apartado «2. Следствие». Hay tres conjunciones/adverbios consecutivos. La PRIMERA y más frecuente es «поэтому...» (por eso / por lo tanto), un adverbio pronominal que introduce la consecuencia DESPUÉS de la cláusula principal: «Учёный хотел узнать секреты древней медицины, поэтому отправился на Тибет» (el científico quería conocer los secretos de la medicina antigua, por eso fue al Tíbet — la causa «quería conocer» va primero, la consecuencia «fue al Tíbet» después); «Мобильные телефоны очень удобны, поэтому многие люди пользуются ими» (los móviles son muy útiles, por eso mucha gente los usa); «Спортсмен много тренировался, поэтому он хорошо выступил на соревнованиях» (el deportista entrenó mucho, por eso actuó bien en la competición). La regla de posición de «поэтому» es ABSOLUTA: solo puede ir DESPUÉS de la principal y NUNCA puede empezar una frase, exactamente como «потому что». La SEGUNDA es «в результате чего...» (como resultado de lo cual), una construcción más formal y escrita que introduce la consecuencia como resultado objetivo: «Компьютер сломался, в результате чего была потеряна информация» (el ordenador se rompió, como resultado de lo cual se perdió la información); «Судьи поставили спортсмену низкие оценки, в результате чего он не получил золотой медали» (los jueces le pusieron al deportista notas bajas, como resultado de lo cual no recibió la medalla de oro). «В результате чего» es una construction relativa que retoma la cláusula principal y la presenta como la causa del resultado. La TERCERA es «так что...» (de modo que / así que), que introduce la consecuencia como deducción o resultado lógico: «Был сильный ветер, так что самолёт не смог прилететь за ним» (había mucho viento, de modo que el avión no pudo venir a buscarlo); «Дороги были закрыты, так что мы остались дома» (las carreteras estaban cerradas, así que nos quedamos en casa). La REGLA DE POSICIÓN es que la consecuencia SIEMPRE va DESPUÉS de la principal: la estructura lógica es CAUSA → CONSECUENCIA (primero se enuncia la causa o situación, después el resultado). Esto es lo OPUESTO a la estructura con «так как», donde la causa puede ir ANTES: «так как тренировался (causa antes), выступил bien (principal)» frente a «тренировался (principal), поэтому выступил bien (consecuencia después)». La DISTINCIÓN capital es entre «потому что» (causa) y «поэтому» (consecuencia), que expresan la MISMA información pero en DIRECCIÓN LÓGICA opuesta: «выступил хорошо, потому что тренировался» (actuó bien PORQUE entrenó — la pregunta es «¿por qué actuó bien?», la causa va después); «тренировался, поэтому выступил хорошо» (entrenó, POR TANTO actuó bien — la pregunta es «¿qué ocurrió como resultado?», la consecuencia va después). La trampa del hispanohablante es doble. Primera: el español usa «por eso» y «por lo tanto» de forma similar al ruso «поэтому», pero a veces coloca «por eso» al inicio de la frase en estilo coloquial («Por eso no salí»), mientras que el ruso «поэтому» SOLO puede ir después. Segunda: el español usa «así que» y «de modo que» que corresponden a «так что», pero la distinción entre causa («потому что») y consecuencia («поэтому») es más marcada en ruso porque cada una tiene una posición fija: la causa con «потому что» va después de la principal; la consecuencia con «поэтому» también va después, pero la DIRECCIÓN lógica es opuesta (en «потому что» la principal es la consecuencia y la subordinada es la causa; en «поэтому» la principal es la causa y la coordinada es la consecuencia). La consolidación del sistema consecutivo permite al estudiante expresar el resultado con la conjunción y la posición correctas, distinguiendo causa de consecuencia.",
        en: "The CONSEQUENCE expresses the RESULT deduced from an action/situation in the main clause. Unlike cause (¿почему?), consequence answers «что произошло в результате?». Table 2 (p.302), section «2. Следствие». Three conjunctions/adverbs. FIRST: «поэтому» (so/therefore), introduces consequence AFTER the main: «Учёный хотел узнать, поэтому отправился на Тибет»; «Мобильные удобны, поэтому многие пользуются ими»; «Спортсмен тренировался, поэтому выступил хорошо». Position: «поэтому» only AFTER, never starts a sentence (like «потому что»). SECOND: «в результате чего» (as a result of which), formal/written: «Компьютер сломался, в результате чего потеряна информация»; «Судьи поставили низкие оценки, в результате чего не получил медали». THIRD: «так что» (so that): «Был сильный ветер, так что самолёт не смог прилететь». POSITION RULE: consequence ALWAYS AFTER main (CAUSE → CONSEQUENCE). OPPOSITE of «так как» structure. KEY DISTINCTION: «потому что» (cause) vs «поэтому» (consequence) — same info, opposite logical direction: «выступил хорошо, потому что тренировался» (cause after) vs «тренировался, поэтому выступил хорошо» (consequence after). Traps: Spanish «por eso» can start sentence colloquially; Russian «поэтому» only after. Distinction cause/consequence more marked in Russian (fixed positions).",
      },
      why: {
        es: "El español expresa la consecuencia con «por eso», «por lo tanto», «así que», «de modo que», que pueden ir al inicio o después de la principal con bastante flexibilidad («Por eso no salí» / «No salí por eso» / «Llovía, así que no salí»). El ruso, en cambio, tiene una REGLA DE POSICIÓN estricta: «поэтому» SOLO puede ir DESPUÉS de la principal, y la estructura lógica es siempre CAUSA → CONSECUENCIA (primero la causa, después el resultado). La razón estructural es que el ruso trata la consecuencia como una deducción que se extrae de la cláusula anterior, y por tanto debe seguirle. Para el hispanohablante, la pista más útil es la DIRECCIÓN LÓGICA: si la cláusula principal enuncia la CAUSA y la siguiente expresa el RESULTADO → usa «поэтому» («тренировался, поэтому выступил bien»); si la principal enuncia el RESULTADO y la siguiente expresa la CAUSA → usa «потому что» («выступил bien, потому что тренировался»). La misma información se puede expresar en dos direcciones: «A потому что B» (A porque B) o «B, поэтому A» (B, por tanto A). La segunda pista es el registro: «поэтому» es neutro y frecuente; «в результате чего» es formal y escrito (con matiz de resultado objetivo); «так что» da un matiz de deducción coloquial («así que...»). La tercera pista es la oposición «так как» vs «поэтому»: «так как» introduce la CAUSA y puede ir antes («так как тренировался, выступил bien»); «поэтому» introduce la CONSECUENCIA y solo va después («тренировался, поэтому выступил bien»). La consolidación del sistema consecutivo permite al estudiante elegir la conjunción y la posición correctas según la dirección lógica.",
        en: "Spanish expresses consequence with «por eso», «por lo tanto», «así que», «de modo que», fairly flexible in position. Russian has a strict POSITION RULE: «поэтому» only AFTER main; logical structure always CAUSE → CONSEQUENCE. Structural reason: Russian treats consequence as a deduction from the preceding clause. Clue 1: LOGICAL DIRECTION — main = CAUSE, next = RESULT → «поэтому»; main = RESULT, next = CAUSE → «потому что». Same info in two directions: «A потому что B» or «B, поэтому A». Clue 2: register — «поэтому» neutral; «в результате чего» formal; «так что» colloquial deduction. Clue 3: opposition «так как» (cause, can precede) vs «поэтому» (consequence, only after).",
      },
      table: {
        caption: {
          es: "Таблица · Следствие (la consecuencia va DESPUÉS de la causa)",
          en: "Table · Consequence (goes AFTER the cause)",
        },
        headers: [
          { es: "conjunción", en: "conjunction" },
          { es: "significado", en: "meaning" },
          { es: "posición", en: "position" },
          { es: "ejemplo", en: "example" },
        ],
        rows: [
          { label: { es: "поэтому", en: "поэтому" }, cells: ["por eso / por lo tanto", "SOLO DESPUÉS", "тренировался, поэтому выступил хорошо"] },
          { label: { es: "в результате чего", en: "в результате чего" }, cells: ["como resultado de lo cual", "DESPUÉS (formal)", "компьютер сломался, в результате чего потеряна информация"] },
          { label: { es: "так что", en: "так что" }, cells: ["de modo que / así que", "DESPUÉS", "был сильный ветер, так что самолёт не прилетел"] },
          { label: { es: "causa → consec.", en: "cause → consec." }, cells: ["dirección lógica", "CAUSA después CONSEC.", "тренировался (causa) → поэтому выступил (consec.)"] },
          { label: { es: "потому что vs поэтому", en: "потому что vs поэтому" }, cells: ["causa vs consec.", "dirección opuesta", "выступил, потому что тренировался / тренировался, поэтому выступил"] },
        ],
      },
      examples: [
        { ru: "Учёный хотел узнать секреты древней медицины, поэтому отправился на Тибет. (поэтому, consecuencia)", es: "El científico quería conocer los secretos de la medicina antigua, por eso fue al Tíbet.", en: "The scientist wanted to learn the secrets of ancient medicine, so he went to Tibet." },
        { ru: "Мобильные телефоны очень удобны, поэтому многие люди пользуются ими. (поэтому)", es: "Los móviles son muy útiles, por eso mucha gente los usa.", en: "Mobile phones are very convenient, so many people use them." },
        { ru: "Компьютер сломался, в результате чего была потеряна информация. (в результате чего, formal)", es: "El ordenador se rompió, como resultado de lo cual se perdió la información.", en: "The computer broke, as a result of which information was lost." },
        { ru: "Судьи поставили низкие оценки, в результате чего он не получил медали. (в результате чего)", es: "Los jueces le pusieron notas bajas, como resultado de lo cual no recibió medalla.", en: "Judges gave low scores, as a result of which he got no medal." },
        { ru: "Был сильный ветер, так что самолёт не смог прилететь. (так что)", es: "Había mucho viento, de modo que el avión no pudo venir.", en: "There was strong wind, so the plane couldn't arrive." },
        { ru: "Спортсмен много тренировался, поэтому он хорошо выступил. (causa → consecuencia)", es: "El deportista entrenó mucho, por eso actuó bien.", en: "The athlete trained a lot, so he performed well." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa: «El científico quería conocer los secretos de la medicina, por eso fue al Tíbet».", en: "Complete: 'The scientist wanted to learn the secrets of medicine, so he went to Tibet'." },
          ru: "Учёный хотел узнать секреты медицины, ___ отправился на Тибет.",
          options: ["поэтому", "потому что", "так как", "несмотря на"],
          answer: "поэтому",
          explanation: { es: "«поэтому» = por eso (CONSECUENCIA, después): «хотел узнать, поэтому отправился». La causa va primero, la consecuencia después.", en: "«поэтому» = so (consequence, after)." },
          trap: { es: "Trampa: «потому что» sería causa («fue porque quería»); «поэтому» es consecuencia («quería, por eso fue»).", en: "Trap: «потому что» = cause; «поэтому» = consequence." },
        },
        {
          prompt: { es: "Completa con los dos conectivos.", en: "Complete with both connectives." },
          // Sin etiquetas PORQUE / POR TANTO: la relación causa → consecuencia se
          // deduce del sentido de las dos cláusulas.
          ru: "«Выступил хорошо, ___ тренировался» vs «Тренировался, ___ выступил хорошо».",
          options: ["потому что / поэтому", "поэтому / потому что", "поэтому / поэтому", "потому что / потому что"],
          answer: "потому что / поэтому",
          explanation: { es: "«потому что» = porque (CAUSA después); «поэтому» = por tanto (CONSECUENCIA después). Misma info, dirección opuesta.", en: "«потому что» = cause; «поэтому» = consequence." },
          trap: { es: "Trampa: la dirección lógica distingue: principal=resultado + потому что+causa / principal=causa + поэтому+resultado.", en: "Trap: logical direction distinguishes." },
        },
        {
          prompt: { es: "Completa: «El ordenador se rompió, como resultado de lo cual se perdió la información».", en: "Complete: 'The computer broke down, as a result of which the information was lost'." },
          ru: "Компьютер сломался, ___ была потеряна информация.",
          options: ["в результате чего", "поэтому", "так что", "потому что"],
          answer: "в результате чего",
          explanation: { es: "«в результате чего» = como resultado de lo cual (formal): «компьютер сломался, в результате чего потеряна информация».", en: "«в результате чего» = as a result of which (formal)." },
          trap: { es: "Trampa: «поэтому» es neutral; «в результате чего» es formal y retoma la cláusula como causa.", en: "Trap: «в результате чего» is formal." },
        },
      ],
    },

    // ---- 9.4 Целевые отношения: чтобы + инф. (mismo suj.) vs чтобы + pasado -л (suj. dist.) + для/ради/с целью + Р. ----
    {
      id: "b3l9-purpose",
      title: {
        es: "Целевые отношения: чтобы + инф. (mismo suj.) vs чтобы + pasado -л (suj. dist.) + для/ради/с целью + Р.",
        en: "Purpose relations: чтобы + inf. (same subj.) vs чтобы + past -л (diff. subj.) + для/ради/с целью + gen.",
      },
      ruleStructured: {
        lead: {
          es: "Las ЦЕЛЕВЫЕ ОТНОШЕНИЯ (relaciones finales) responden a «с какой целью? зачем? для чего?» (¿con qué finalidad? ¿para qué?). En la ORACIÓN SIMPLE, con preposiciones + Р.(2): «для + Р.» (para: «для путешествия»), «ради + Р.» (por/en pro de: «ради здоровья»), «с целью + Р.» (con el fin de: «с целью исследования»). En la ORACIÓN COMPUESTA, con la conjunción «чтобы...» (para que / a fin de) que tiene una REGLA DE SUJETO: si los sujetos de la principal y la subordinada son el MISMO → «чтобы + INFINITIVO» («я поеду, чтобы увидеть»); si los sujetos son DISTINTOS → «чтобы + PASADO -л» («врач сказал, чтобы я принимал лекарство» — el pasado funciona como SUBJUNTIVO, igual que con «если бы»). Variante reforzada: «для того чтобы...» con la misma regla.",
          en: "PURPOSE relations answer «с какой целью? зачем?». SIMPLE: «для + gen.» (for), «ради + gen.» (for the sake of), «с целью + gen.» (with the aim of). COMPLEX: «чтобы» (so that) with SUBJECT RULE: same subject → «чтобы + INFINITIVE»; different subjects → «чтобы + PAST -л» (past as subjunctive, like «если бы»). Variant: «для того чтобы».",
        },
        points: [
          { tag: { es: "для + Р.(2)", en: "для + gen.(2)" }, text: { es: "«para» (oración simple): «для путешествия» (para el viaje), «для здоровья» (para la salud), «для достижения целей» (para alcanzar las metas). Rige genitivo.", en: "«for» (simple sentence): «для путешествия». Genitive." } },
          { tag: { es: "ради + Р.(2)", en: "ради + gen.(2)" }, text: { es: "«por / en pro de» (oración simple): «ради здоровья» (por la salud), «ради семьи» (por la familia), «ради достижения мира» (en pro de la paz). Rige genitivo. Matiz de sacrificio o dedicación.", en: "«for the sake of» (simple): «ради здоровья». Genitive." } },
          { tag: { es: "с целью + Р.(2)", en: "с целью + gen.(2)" }, text: { es: "«con el fin de» (oración simple, formal): «с целью исследования» (con el fin de investigar), «с целью лечения» (con el fin de tratar), «с целью получения информации» (con el fin de obtener información). Rige genitivo.", en: "«with the aim of» (simple, formal): «с целью исследования». Genitive." } },
          { tag: { es: "чтобы + инф. (mismo suj.)", en: "чтобы + inf. (same subj.)" }, text: { es: "Si los sujetos son el MISMO → «чтобы + INFINITIVO»: «Я поеду на экскурсию, чтобы увидеть город» (yo voy y yo veo → inf. «увидеть»); «Чтобы отправиться в путешествие, нужно быть подготовленным» (inf., impersonal); «Путешественник берёт магнитофон, чтобы слушать музыку» (él lleva y él escucha → inf.).", en: "If same subject → «чтобы + INFINITIVE»: «Я поеду, чтобы увидеть» (I go and I see)." } },
          { tag: { es: "чтобы + pasado -л (suj. dist.)", en: "чтобы + past -л (diff. subj.)" }, text: { es: "Si los sujetos son DISTINTOS → «чтобы + PASADO -л»: «Врач сказал, чтобы я принимал лекарство» (el médico dice y yo tomo → pasado «принимал» = subjuntivo); «Его послали в Россию, для того чтобы он стал переводчиком» (lo envían y él se hace → pasado «стал»); «Антон рассказал о фильме, чтобы друг посмотрел его» (Antón cuenta y el amigo ve → pasado «посмотрел»).", en: "If different subjects → «чтобы + PAST -л»: «Врач сказал, чтобы я принимал» (past as subjunctive)." } },
          { tag: { es: "pasado = subjuntivo", en: "past = subjunctive" }, text: { es: "El pasado -л después de «чтобы» (con sujetos distintos) funciona como SUBJUNTIVO, no como pasado temporal: «чтобы я принял» = que yo tome/acepte (subjuntivo). Es el mismo mecanismo que con «если бы» (L8): el ruso usa el pasado como marcador del modo irreal/subjuntivo.", en: "The past -л after «чтобы» (different subjects) functions as SUBJUNCTIVE, not past tense. Same mechanism as «если бы» (L8)." } },
          { tag: { es: "для того чтобы (reforzada)", en: "для того чтобы (reinforced)" }, text: { es: "Variante reforzada «для того чтобы...» con la misma regla de sujeto: «для того чтобы + инф.» (mismo suj.): «Путешественник берёт магнитофон, для того чтобы слушать музыку»; «для того чтобы + pasado -л» (suj. dist.): «Его послали, для того чтобы он стал переводчиком»; «Олимпийские игры организованы для того, чтобы спорт помог объединиться».", en: "Reinforced variant «для того чтобы» with same subject rule." } },
          { tag: { es: "REGLA DE SUJETO", en: "SUBJECT RULE" }, text: { es: "REGLA capital: ¿mismo sujeto en principal y subordinada? → SÍ: «чтобы + infinitivo» («я поеду, чтобы увидеть»); NO (sujetos distintos): «чтобы + pasado -л» («врач сказал, чтобы я принял»). El español usa infinitivo con mismo suj («para ver») y subjuntivo con distintos («para que vea»); el ruso usa infinitivo y pasado-subjuntivo.", en: "KEY RULE: same subject? → «чтобы + infinitive»; different → «чтобы + past -л». Spanish uses infinitive/subjunctive; Russian uses infinitive/past-subjunctive." } },
        ],
      },
      rule: {
        es: "Las ЦЕЛЕВЫЕ ОТНОШЕНИЯ (relaciones finales o de propósito) expresan la FINALIDAD o el OBJETIVO de una acción, y responden a las preguntas «с какой целью? зачем? для чего?» (¿con qué finalidad? ¿para qué?). El libro las presenta en la Tabla 4 (pág 311) y se expresan a DOS niveles. En la ORACIÓN SIMPLE, mediante preposiciones que rigen genitivo (Р.2): «для + Р.(2)» (para): «для путешествия» (para el viaje), «для здоровья» (para la salud), «для достижения своих целей» (para alcanzar sus metas); «ради + Р.(2)» (por / en pro de, con matiz de sacrificio o dedicación): «ради здоровья» (por la salud), «ради семьи» (por la familia), «ради мира» (por la paz); «с целью + Р.(2)» (con el fin de, más formal): «с целью исследования» (con el fin de investigar), «с целью лечения» (con el fin de tratar), «с целью получения информации» (con el fin de obtener información). En la ORACIÓN COMPUESTA, mediante la conjunción subordinante «чтобы...» (para que / a fin de), que tiene una REGLA SINTÁCTICA crucial basada en el SUJETO. Si los sujetos de la cláusula principal y de la subordinada son el MISMO, la subordinada va en INFINITIVO: «Я обязательно поеду на экскурсию в Санкт-Петербург, чтобы увидеть этот прекрасный город» (yo iré de excursión y yo veré — mismo sujeto «я» → infinitivo «увидеть»); «Чтобы отправиться в кругосветное путешествие, нужно быть физически подготовленным человеком» (para embarcarse en una vuelta al mundo, hay que estar preparado — infinitivo, construcción impersonal); «Фёдор часто ходил с отцом в море, чтобы ловить рыбу» (Fiodor iba con su padre al mar para pescar — mismo sujeto → infinitivo «ловить»). Si los sujetos son DISTINTOS, la subordinada va en PASADO (-л, -ла, -ли): «Врач сказал, чтобы я принимал лекарство каждый день» (el médico dice y yo tomo — sujetos distintos «врач» y «я» → pasado «принимал»); «Его послали учиться в Россию, для того чтобы он стал переводчиком» (lo envían a estudiar y él se hace traductor — sujetos distintos → pasado «стал»); «Антон рассказал своему другу о новом фильме, чтобы он тоже посмотрел его» (Antón cuenta y el amigo ve — sujetos distintos → pasado «посмотрел»); «Олимпийские игры были организованы для того, чтобы спорт помог людям всего мира объединиться» (los Juegos fueron organizados y el deporte ayuda — sujetos distintos → pasado «помог»). El libro presenta un cuadro «Сравните!» (pág 311) que contrasta las dos estructuras con el mismo verbo: «Чтобы правильно принимать лекарство, нужно посоветоваться с врачом» (infinitivo, mismo sujeto impersonal «нужно») frente a «Врач сказал, чтобы я принимал лекарство каждый день» (pasado, sujetos distintos «врач» y «я»). La REGLA DE SUJETO es la trampa capital del hispanohablante. El español usa el INFINITIVO cuando los sujetos son el mismo («yo voy para ver la ciudad») y el SUBJUNTIVO cuando son distintos («el médico dice que yo tome la medicina»). El ruso usa el INFINITIVO cuando los sujetos son el mismo («чтобы увидеть») y el PASADO -л cuando son distintos («чтобы я принимал»). El pasado -л después de «чтобы» NO es un pasado temporal sino un marcador del MODO SUBJUNTIVO: «чтобы я принимал» = que yo tome (subjuntivo presente en español), no que yo tomaba (pasado). Es el mismo mecanismo que con «если бы» (Урок 8): el ruso no tiene un modo subjuntivo separado y usa el pasado como marcador del modo irreal/subjuntivo. La variante reforzada «для того чтобы...» sigue la misma regla de sujeto: «для того чтобы + infinitivo» (mismo sujeto): «Путешественник берёт с собой в экспедицию магнитофон, для того чтобы слушать музыку» (el viajero lleva y él escucha → infinitivo «слушать»); «для того чтобы + pasado -л» (sujetos distintos): «Его послали учиться в Россию, для того чтобы он стал переводчиком» (lo envían y él se hace → pasado «стал»). La trampa del hispanohablante es triple. Primera: el español usa el subjuntivo después de «para que» cuando los sujetos son distintos («para que él venga»), mientras que el ruso usa «чтобы + pasado -л» («чтобы он пришёл») — el pasado funciona como subjuntivo. Segunda: el español usa el infinitivo con mismo sujeto («para ver») y el ruso también («чтобы видеть»), así que este caso es paralelo. Tercera: el hispanohablante tiende a usar el presente o el futuro después de «чтобы» (*«чтобы он приходит» o *«чтобы он придёт» = incorrecto), pero el ruso exige el pasado -л como subjuntivo: «чтобы он пришёл» (pasado-subjuntivo). La consolidación del sistema final permite al estudiante expresar el propósito con la estructura correcta (infinitivo vs pasado-subjuntivo según el sujeto).",
        en: "PURPOSE relations express the AIM or OBJECTIVE of an action, answering «с какой целью? зачем? для чего?». Table 4 (p.311), two levels. SIMPLE: «для + gen.» (for): «для путешествия»; «ради + gen.» (for the sake of): «ради здоровья»; «с целью + gen.» (with the aim of, formal): «с целью исследования». COMPLEX: «чтобы» (so that) with a SUBJECT RULE. Same subject → INFINITIVE: «Я поеду, чтобы увидеть» (I go and I see); «Чтобы отправиться в путешествие, нужно быть подготовленным» (impersonal); «ходил в море, чтобы ловить рыбу». Different subjects → PAST -л: «Врач сказал, чтобы я принимал лекарство» (past as subjunctive); «Его послали, для того чтобы он стал переводчиком»; «Антон рассказал, чтобы друг посмотрел». The book's «Сравните!» contrasts: «Чтобы принимать лекарство, нужно посоветоваться» (inf.) vs «Врач сказал, чтобы я принимал» (past). SUBJECT RULE TRAP: Spanish uses infinitive (same subj.) / subjunctive (diff. subj.); Russian uses infinitive / past-subjunctive. The past -л after «чтобы» is NOT past tense but SUBJUNCTIVE marker (same as «если бы»). Variant «для того чтобы» follows same rule. Traps: Spanish subjunctive «para que venga» → Russian «чтобы он пришёл»; Spanish infinitive «para ver» → Russian «чтобы видеть»; don't use present/future after «чтобы» (*«чтобы он приходит» incorrect) — use past -л.",
      },
      why: {
        es: "El español expresa el propósito con DOS estructuras distintas según el sujeto: el INFINITIVO cuando los sujetos son el mismo («yo voy para ver la ciudad» — yo voy y yo veo) y el SUBJUNTIVO cuando son distintos («el médico dice que yo tome la medicina» — el médico dice y yo tomo). Esta distinción es clara en español porque el subjuntivo es una forma verbal visible (-ar → -e, -er/-ir → -a). El ruso, en cambio, NO tiene un modo subjuntivo separado y usa el PASADO -л como marcador del modo irreal/subjuntivo después de «чтобы» cuando los sujetos son distintos: «чтобы я принимал» = que yo tome (subjuntivo), no que yo tomaba (pasado). Con mismo sujeto, el ruso usa el infinitivo igual que el español: «чтобы видеть» = para ver. La razón estructural es que el ruso trata el subjuntivo como una categoría marcada por el PASADO (como tiempo «desplazado»), el mismo mecanismo que con «если бы» (Урок 8). Para el hispanohablante, la pista más útil es preguntarse DOS cosas: (1) ¿los sujetos de la principal y la subordinada son el mismo? → si sí, infinitivo («я поеду, чтобы увидеть»); si no, pasado-subjuntivo («врач сказал, чтобы я принял»). (2) ¿la acción es del mismo sujeto o de otro? La segunda pista es que el pasado -л después de «чтобы» NO es pasado temporal sino subjuntivo: «чтобы он пришёл» = que él venga (no que él venía). La tercera pista es la variante «для того чтобы» que sigue la misma regla. La cuarta pista es la oración simple con «для + Р.», «ради + Р.», «с целью + Р.» (sin conjunción, sin verbo) para propósito expresado en un sustantivo. La quinta pista es evitar el error de usar presente/futuro después de «чтобы» con sujetos distintos: *«чтобы он приходит» o *«чтобы он придёт» es incorrecto; lo correcto es «чтобы он пришёл» (pasado-subjuntivo). La consolidación del sistema final permite al estudiante expresar el propósito con la estructura correcta.",
        en: "Spanish expresses purpose with TWO structures by subject: INFINITIVE (same subject: «I go to see») and SUBJUNCTIVE (different: «the doctor says I take»). The distinction is clear because subjunctive is a visible verb form. Russian has NO separate subjunctive and uses PAST -л as irreal/subjunctive marker after «чтобы» with different subjects: «чтобы я принимал» = that I take (subjunctive). With same subject, Russian uses infinitive like Spanish: «чтобы видеть». Structural reason: Russian treats subjunctive as marked by PAST (same as «если бы»). Clue 1: same subject? → infinitive; different → past-subjunctive. Clue 2: past -л after «чтобы» is NOT past tense but subjunctive. Clue 3: «для того чтобы» follows same rule. Clue 4: simple sentence with «для/ради/с целью + gen.» for noun purpose. Clue 5: don't use present/future after «чтобы» with different subjects — use past -л.",
      },
      table: {
        caption: {
          es: "Таблица · Целевые: чтобы + инф. (mismo suj.) vs чтобы + pasado -л (suj. dist.) + для/ради/с целью",
          en: "Table · Purpose: чтобы + inf. (same subj.) vs чтобы + past -л (diff. subj.) + для/ради/с целью",
        },
        headers: [
          { es: "forma", en: "form" },
          { es: "estructura", en: "structure" },
          { es: "sujeto", en: "subject" },
          { es: "ejemplo", en: "example" },
        ],
        rows: [
          { label: { es: "simple: для", en: "simple: для" }, cells: ["для + Р.(2)", "sustantivo", "для путешествия (para el viaje)"] },
          { label: { es: "simple: ради", en: "simple: ради" }, cells: ["ради + Р.(2)", "sustantivo (sacrificio)", "ради здоровья (por la salud)"] },
          { label: { es: "simple: с целью", en: "simple: с целью" }, cells: ["с целью + Р.(2)", "sustantivo (formal)", "с целью исследования (con el fin de)"] },
          { label: { es: "чтобы + инф.", en: "чтобы + inf." }, cells: ["чтобы + инф.", "MISMO sujeto", "я поеду, чтобы увидеть (para ver)"] },
          { label: { es: "чтобы + pasado", en: "чтобы + past" }, cells: ["чтобы + V-л", "SUJETOS DISTINTOS", "врач сказал, чтобы я принял (para que yo tome)"] },
          { label: { es: "для того чтобы + инф.", en: "для того чтобы + inf." }, cells: ["для того чтобы + инф.", "MISMO sujeto", "берёт магнитофон, для того чтобы слушать"] },
          { label: { es: "для того чтобы + pasado", en: "для того чтобы + past" }, cells: ["для того чтобы + V-л", "SUJETOS DISTINTOS", "послали, для того чтобы он стал переводчиком"] },
        ],
      },
      examples: [
        { ru: "Я обязательно поеду на экскурсию, чтобы увидеть этот прекрасный город. (mismo suj., inf.)", es: "Iré de excursión para ver esta hermosa ciudad.", en: "I'll go on the excursion to see this beautiful city." },
        { ru: "Врач сказал, чтобы я принимал лекарство каждый день. (suj. dist., pasado-subj.)", es: "El médico dijo que tomara la medicina cada día.", en: "The doctor said I should take the medicine every day." },
        { ru: "Его послали учиться в Россию, для того чтобы он стал переводчиком. (suj. dist., pasado)", es: "Lo enviaron a estudiar a Rusia para que se hiciera traductor.", en: "He was sent to study in Russia so he'd become a translator." },
        { ru: "Путешественник берёт магнитофон, для того чтобы слушать музыку. (mismo suj., inf.)", es: "El viajero lleva un magnetófono para escuchar música.", en: "The traveler takes a tape recorder to listen to music." },
        { ru: "Фёдор ходил с отцом в море, чтобы ловить рыбу. (mismo suj., inf.)", es: "Fiodor iba con su padre al mar para pescar.", en: "Fyodor went with his father to the sea to catch fish." },
        { ru: "Антон рассказал о фильме, чтобы друг тоже посмотрел его. (suj. dist., pasado)", es: "Antón le habló de la película para que su amigo también la viera.", en: "Anton told about the film so his friend would also see it." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa: «Iré sin falta de excursión para ver esta ciudad».", en: "Complete: 'I will certainly go on an excursion to see this city'." },
          ru: "Я обязательно поеду на экскурсию, ___ увидеть этот город.",
          options: ["чтобы", "что", "поэтому", "потому что"],
          answer: "чтобы",
          explanation: { es: "Mismo sujeto «я» → «чтобы + INFINITIVO»: «чтобы увидеть». El sujeto de «поеду» y «увидеть» es el mismo «я».", en: "Same subject → «чтобы + infinitive»." },
          trap: { es: "Trampa: con mismo sujeto se usa infinitivo, no pasado-subjuntivo.", en: "Trap: same subject → infinitive, not past-subjunctive." },
        },
        {
          prompt: { es: "Completa: «El médico dijo que tomara la medicina cada día».", en: "Complete: 'The doctor said that I should take the medicine every day'." },
          ru: "Врач сказал, ___ я ___ лекарство каждый день. (принимать)",
          options: ["чтобы / принимал", "чтобы / принимать", "чтобы / принимаю", "поэтому / принимал"],
          answer: "чтобы / принимал",
          explanation: { es: "Sujetos distintos «врач» y «я» → «чтобы + PASADO -л»: «чтобы я принимал» (pasado-subjuntivo = que yo tome).", en: "Different subjects → «чтобы + past -л» (subjunctive)." },
          trap: { es: "Trampa: NO «чтобы принимать» (inf., sería mismo suj.); NO «чтобы принимаю» (presente, incorrecto). Pasado-subjuntivo.", en: "Trap: not infinitive, not present; past-subjunctive." },
        },
        {
          prompt: { es: "Completa: «Hizo la maleta para el viaje».", en: "Complete: 'He packed his things for the trip'." },
          ru: "Он собрал вещи ___ путешествия.",
          options: ["для", "чтобы", "благодаря", "из-за"],
          answer: "для",
          explanation: { es: "«для + Р.(2)» = para (oración simple): «для путешествия» (para el viaje). «чтобы» introduciría una subordinada.", en: "«для + gen.» = for (simple sentence)." },
          trap: { es: "Trampa: «чтобы» + sustantivo es incorrecto; «для + Р.» expresa el propósito en or. simple.", en: "Trap: «для + gen.» for simple sentence." },
        },
      ],
    },

    // ---- 9.5 Уступительные: несмотря на + В. (simple) / несмотря на то что + clause / хотя (compuesta) ----
    {
      id: "b3l9-concessive",
      title: {
        es: "Уступительные: несмотря на + В. (simple) / несмотря на то что + clause / хотя (compuesta)",
        en: "Concessive: несмотря на + acc. (simple) / несмотря на то что + clause / хотя (complex)",
      },
      ruleStructured: {
        lead: {
          es: "Las УСТУПИТЕЛЬНЫЕ ОТНОШЕНИЯ (concesivas) expresan que la acción principal ocurre A PESAR DE un obstáculo o circunstancia contraria. Se expresan a DOS niveles. En la ORACIÓN SIMPLE: «несмотря на + В.(4)» (a pesar de + sustantivo: «несмотря на опасность, альпинисты поднимаются») y el деепричастный оборот concesivo («рискуя жизнью, продолжил = a pesar de arriesgar»). En la ORACIÓN COMPUESTA: «несмотря на то что...» (a pesar de que + clause: «несмотря на то что учёные создают лекарство, от СПИДа no encontrado») y «хотя...» (aunque + clause: «хотя спортсмен выступал хорошо, получил низкую оценку»). Ambas pueden ir ANTES o DESPUÉS. «Хотя» SIEMPRE va con indicativo (no distingue modo como el español «aunque llueve/llueva»).",
          en: "CONCESSIVE relations express that the main action occurs DESPITE an obstacle. Two levels. SIMPLE: «несмотря на + acc.(4)» (in spite of + noun) and gerund phrase (рискуя = despite risking). COMPLEX: «несмотря на то что» (in spite of the fact that) and «хотя» (although). Both can go BEFORE or AFTER. «Хотя» ALWAYS indicative (unlike Spanish «aunque llueve/llueva»).",
        },
        points: [
          { tag: { es: "несмотря на + В.(4) (simple)", en: "несмотря на + acc.(4) (simple)" }, text: { es: "«a pesar de» + sustantivo (oración simple): «Несмотря на известность, Конюхов остаётся простым человеком» (a pesar de la fama...); «Несмотря на опасность, альпинисты поднимаются на вершины» (a pesar del peligro...); «Несмотря на плохое настроение, он пошёл на работу» (a pesar del mal humor...). Rige acusativo.", en: "«in spite of» + noun (simple): «Несмотря на известность». Governs accusative." } },
          { tag: { es: "несмотря на то что (compuesta)", en: "несмотря на то что (complex)" }, text: { es: "«a pesar de que» + cláusula: «Несмотря на то что учёные создают много лекарств, лекарство от СПИДа ещё не найдено» (= crean muchas medicinas, PERO la cura del SIDA no se ha encontrado); «Футболисты проиграли, несмотря на то что много тренировались» (a pesar de que entrenaron mucho). ANTES o DESPUÉS.", en: "«in spite of the fact that» + clause: «Несмотря на то что учёные создают лекарства, от СПИДа не найдено». BEFORE or AFTER." } },
          { tag: { es: "хотя... (compuesta)", en: "хотя... (complex)" }, text: { es: "«aunque» + cláusula: «Водители слушают громкую музыку, хотя знают, что это опасно» (aunque saben que es peligroso); «Хотя спортсмен выступал хорошо, он получил очень низкую оценку» (aunque actuó bien, recibió una nota muy baja). ANTES o DESPUÉS. SIEMPRE indicativo.", en: "«although» + clause: «Хотя спортсмен выступал хорошо, получил низкую оценку». BEFORE or AFTER. ALWAYS indicative." } },
          { tag: { es: "хотя = всегда indicativo", en: "хотя = always indicative" }, text: { es: "«Хотя» SIEMPRE va con INDICATIVO: «хотя идёт дождь» (aunque llueve), «хотя знал» (aunque sabía). El ruso NO distingue modo después de «хотя» (no hay «aunque llueva» subjuntivo como en español). La duda «¿es real o hipotética?» no existe: «хотя» siempre presenta un hecho real.", en: "«Хотя» ALWAYS with INDICATIVE: «хотя идёт дождь». Russian does NOT distinguish mood after «хотя» (no subjunctive «aunque llueva»)." } },
          { tag: { es: "деепр. оборот (concesivo)", en: "gerund phrase (concessive)" }, text: { es: "El деепричастный оборот puede expresar concesión: «Путешественник продолжил путь, рискуя жизнью» (= несмотря на то что рисковал — continuó arriesgando la vida); «Понимая, что путешествовать трудно, Конюхов отправился один» (= a pesar de comprender que es difícil).", en: "The gerund phrase can express concession: «рискуя жизнью = несмотря на то что рисковал»; «Понимая, что трудно = a pesar de comprender»." } },
          { tag: { es: "antes o después", en: "before or after" }, text: { es: "«несмотря на то что» y «хотя» pueden ir ANTES o DESPUÉS de la principal: «Хотя выступал хорошо, получил низкую оценку» (antes) = «Получил низкую оценку, хотя выступал хорошо» (después). Flexibilidad total de posición.", en: "«несмотря на то что» and «хотя» can go BEFORE or AFTER: «Хотя выступал, получил» = «Получил, хотя выступал»." } },
          { tag: { es: "simple vs compuesta", en: "simple vs complex" }, text: { es: "DISTINCIÓN: «несмотря на + В.» (simple, + sustantivo: «несмотря на опасность») vs «несмотря на то что + clause» (compuesta, + verbo: «несмотря на то что было опасно»). El libro contrasta: «несмотря на трудности» (simple) vs «несмотря на то что было трудно» (compuesta).", en: "DISTINCTION: «несмотря на + acc.» (simple, + noun) vs «несмотря на то что + clause» (complex, + verb)." } },
        ],
      },
      rule: {
        es: "Las УСТУПИТЕЛЬНЫЕ ОТНОШЕНИЯ (relaciones concesivas) expresan que la acción de la cláusula principal ocurre A PESAR DE un obstáculo, una circunstancia contraria o una condición desfavorable que cabría esperar que impidiera o dificultara la acción principal, pero que sin embargo no la impide. Responden a la pregunta «несмотря на что? вопреки чему?» (¿a pesar de qué? ¿en contra de qué?). El libro las presenta en las Tablas 5 y 6 (pág 317) y se expresan a DOS niveles. En la ORACIÓN SIMPLE, mediante la preposición «несмотря на + В.(4)» (a pesar de), que rige acusativo y va seguida de un sustantivo o sintagma nominal: «Несмотря на известность, Ф. Конюхов остаётся очень простым и скромным человеком» (a pesar de su fama, Konyukhov sigue siendo una persona muy sencilla y modesta — la fama cabría esperarlo orgulloso, PERO sigue siendo sencillo, equivalente a «Конюхов es famoso, pero остаётся простым»); «Несмотря на опасность, альпинисты поднимаются на самые высокие вершины» (a pesar del peligro, los alpinistas suben a las cumbres más altas); «Несмотря на плохое настроение, он пошёл на работу» (a pesar del mal humor, fue a trabajar); «Несмотря на позднее время, друзья пошли гулять» (a pesar de la hora tardía, los amigos salieron a pasear); «Несмотря на большой конкурс, он поступил в университет» (a pesar del gran concurso, entró en la universidad). El ДЕЕПРИЧАСТНЫЙ ОБОРОТ también puede expresar concesión: «Путешественник продолжил свой путь, рискуя жизнью» (= Путешественник продолжил путь, несмотря на то что рисковал жизнью — el viajero continuó su camino, arriesgando la vida / a pesar de arriesgar la vida); «Понимая, что путешествовать без помощников трудно, Фёдор Конюхов отправился в кругосветное плавание один» (comprendiendo que viajar sin ayudantes es difícil, Konyukhov se embarcó solo en la vuelta al mundo — equivalente a «a pesar de comprender que es difícil»). En la ORACIÓN COMPUESTA, mediante dos conjunciones subordinantes. La PRIMERA es «несмотря на то что...» (a pesar de que), que va seguida de una cláusula completa con verbo conjugado: «Несмотря на то что учёные-медики создают много новых эффективных лекарств, лекарство от СПИДа ещё не найдено» (= Учёные crean muchas medicinas nuevas y eficaces, PERO la cura del SIDA aún no se ha encontrado — la cláusula concesiva presenta un hecho positivo que cabría esperar que produjera la cura, pero no la ha producido); «Футболисты проиграли матч, несмотря на то что много тренировались» (los futbolistas perdieron el partido a pesar de que entrenaron mucho); «Несмотря на то что путешествие было очень трудным, Конюхов не остановился» (a pesar de que el viaje fue muy difícil, Konyukhov no se detuvo); «Несмотря на то что была нелётная погода, самолёт вылетел» (a pesar de que el tiempo no permitía volar, el avión despegó). La SEGUNDA es «хотя...» (aunque), la conjunción concesiva más frecuente y neutra: «Водители часто слушают громкую и быструю музыку в автомобиле, хотя знают, что это опасно» (los conductores suelen escuchar música fuerte y rápida en el coche, aunque saben que es peligroso); «Хотя спортсмен выступал хорошо, он получил очень низкую оценку» (aunque el deportista actuó bien, recibió una nota muy baja — el buen desempeño cabría esperarlo nota alta, PERO recibió nota baja). La REGLA DE POSICIÓN es que ambas conjunciones («несмотря на то что» y «хотя») pueden ir ANTES o DESPUÉS de la cláusula principal, con total flexibilidad: «Хотя спортсмен выступал хорошо, он получил низкую оценку» (antes) = «Спортсмен получил низкую оценку, хотя выступал хорошо» (después). La REGLA DE MODO es absoluta y es la trampa capital del hispanohablante: «хотя» SIEMPRE va con INDICATIVO, nunca con subjuntivo. El español distingue dos modos después de «aunque»: el INDICATIVO cuando el hecho concesivo es real o conocido («aunque llueve, salgo» — sé que llueve) y el SUBJUNTIVO cuando el hecho es hipotético, futuro o irreal («aunque llueva, saldré» — no sé si lloverá). El ruso NO hace esta distinción: «хотя» siempre va con indicativo, tanto si el hecho es real como si es hipotético: «хотя идёт дождь, я выйду» (aunque llueve/lloverá, saldré — indicativo en ambos casos). El ruso no tiene modo subjuntivo y no lo usa después de «хотя». La DISTINCIÓN entre «несмотря на + В.» (oración simple, + sustantivo) y «несмотря на то что + clause» (oración compuesta, + verbo) la presenta el libro en el cuadro «Сравните!» (pág 318): «несмотря на трудности» (simple, sustantivo) vs «несмотря на то что было трудно» (compuesta, cláusula); «несмотря на плохую погоду» (simple) vs «несмотря на то что была плохая погода» (compuesta); «несмотря на то что он выпил лекарство» (compuesta) = «хотя он выпил лекарство» (compuesta con «хотя»). La trampa del hispanohablante es triple. Primera: el español usa «aunque» + indicativo o subjuntivo («aunque llueve / aunque llueva»), mientras que el ruso usa «хотя» SIEMPRE con indicativo («хотя идёт дождь»). La distinción modo real/hipotético del español no existe en ruso. Segunda: el español usa «a pesar de» + sustantivo («a pesar del peligro») y «a pesar de que» + cláusula, paralelo al ruso «несмотря на + В.» y «несмотря на то что», pero el ruso exige acusativo (В.4) después de «несмотря на»: «несмотря на опасность» (В.), no genitivo. Tercera: el деепричастный оборот concesivo («рискуя жизнью») es específico del ruso y expresa concesión de forma condensada; el español usa «a pesar de» + gerundio o cláusula. La consolidación del sistema concesivo permite al estudiante expresar la concesión con la preposición/cunjunción, el caso y el modo correctos.",
        en: "CONCESSIVE relations express that the main action occurs DESPITE an obstacle or contrary circumstance. Answer «несмотря на что?». Tables 5-6 (p.317), two levels. SIMPLE: «несмотря на + acc.(4)» (in spite of + noun): «Несмотря на известность, Конюхов остаётся простым» (= famous, BUT simple); «Несмотря на опасность, альпинисты поднимаются»; «Несмотря на плохое настроение». Gerund phrase: «рискуя жизнью, продолжил = несмотря на то что рисковал»; «Понимая, что трудно, отправился один». COMPLEX: two conjunctions. FIRST: «несмотря на то что» (in spite of the fact that) + clause: «Несмотря на то что учёные создают лекарства, от СПИДа не найдено»; «Футболисты проиграли, несмотря на то что тренировались». SECOND: «хотя» (although): «Водители слушают музыку, хотя знают, что опасно»; «Хотя спортсмен выступал хорошо, получил низкую оценку». POSITION: both can go BEFORE or AFTER. MODE RULE (key trap): «хотя» ALWAYS with INDICATIVE, never subjunctive. Spanish distinguishes «aunque llueve» (indicative, real) / «aunque llueva» (subjunctive, hypothetical); Russian «хотя идёт дождь» always indicative. DISTINCTION: «несмотря на + acc.» (simple, + noun) vs «несмотря на то что + clause» (complex, + verb). Traps: Spanish «aunque» + ind./subj. → Russian «хотя» always indicative; «несмотря на» requires accusative; gerund phrase concessive is specific to Russian.",
      },
      why: {
        es: "El español expresa la concesión con «aunque» + INDICATIVO (hecho real/conocido: «aunque llueve, salgo») o + SUBJUNTIVO (hecho hipotético/futuro: «aunque llueva, saldré»), y con «a pesar de» + sustantivo o «a pesar de que» + cláusula. Esta distinción de modo después de «aunque» es una marca fina del español que indica si el hecho concesivo se considera real o hipotético. El ruso, en cambio, NO tiene un modo subjuntivo y usa «хотя» SIEMPRE con indicativo, tanto si el hecho es real como hipotético: «хотя идёт дождь» (aunque llueve / aunque lloverá). La razón estructural es que el ruso trata la concesión como un hecho presentado como REAL (la cláusula concesiva enuncia un obstáculo que existe), y no marca la hipotecidad mediante el modo. Para el hispanohablante, la pista más útil es recordar que «хотя» SIEMPRE lleva indicativo: no hay que decidir entre indicativo y subjuntivo como en español. La segunda pista es la DISTINCIÓN simple/compuesta: «несмотря на + В.(4)» para un sustantivo («несмотря на опасность», oración simple) vs «несмотря на то что + cláusula» para un verbo («несмотря на то что было опасно», oración compuesta). La tercera pista es el caso: «несмотря на» rige ACUSATIVO (В.4): «несмотря на опасность» (В.), no genitivo. La cuarta pista es la posición flexible: «хотя» y «несмотря на то что» pueden ir antes o después («Хотя выступал хорошо, получил nota baja» = «Получил nota baja, хотя выступал bien»). La quinta pista es el деепричастный оборот concesivo («рискуя жизнью = a pesar de arriesgar»), específico del ruso. La consolidación del sistema concesivo permite al estudiante expresar la concesión con el caso, el modo y la posición correctos.",
        en: "Spanish expresses concession with «aunque» + INDICATIVE (real) or + SUBJUNCTIVE (hypothetical), and «a pesar de» + noun/clause. The mood distinction after «aunque» is a fine Spanish mark. Russian has NO subjunctive and uses «хотя» ALWAYS with indicative, real or hypothetical: «хотя идёт дождь». Structural reason: Russian treats concession as a REAL fact (the concessive clause states an existing obstacle), not marked by mood. Clue 1: «хотя» ALWAYS indicative — no ind./subj. choice. Clue 2: DISTINCTION simple/complex — «несмотря на + acc.» (noun) vs «несмотря на то что + clause» (verb). Clue 3: case — «несмотря на» governs ACCUSATIVE. Clue 4: flexible position — «хотя» and «несмотря на то что» before or after. Clue 5: gerund phrase concessive («рискуя»), specific to Russian.",
      },
      table: {
        caption: {
          es: "Таблица · Уступительные: несмотря на + В. (simple) / несмотря на то что / хотя (compuesta)",
          en: "Table · Concessive: несмотря на + acc. (simple) / несмотря на то что / хотя (complex)",
        },
        headers: [
          { es: "forma", en: "form" },
          { es: "nivel", en: "level" },
          { es: "modo/posición", en: "mood/position" },
          { es: "ejemplo", en: "example" },
        ],
        rows: [
          { label: { es: "несмотря на + В.(4)", en: "несмотря на + acc.(4)" }, cells: ["simple", "+ sustantivo", "несмотря на опасность, альпинисты поднимаются"] },
          { label: { es: "несмотря на то что", en: "несмотря на то что" }, cells: ["compuesta", "+ clause, antes/después", "несмотря на то что учёные создают, от СПИДа не найдено"] },
          { label: { es: "хотя", en: "хотя" }, cells: ["compuesta", "indicativo, antes/después", "хотя спортсмен выступал хорошо, получил низкую оценку"] },
          { label: { es: "деепр. оборот", en: "gerund phrase" }, cells: ["simple", "+ деепр.", "рискуя жизнью, продолжил = несмотря на то что рисковал"] },
          { label: { es: "хотя = indicativo", en: "хотя = indicative" }, cells: ["compuesta", "SIEMPRE indicativo", "хотя идёт дождь (aunque llueve/lloverá)"] },
        ],
      },
      examples: [
        { ru: "Несмотря на известность, Конюхов остаётся очень простым человеком. (simple, + В.4)", es: "A pesar de su fama, Konyukhov sigue siendo una persona muy sencilla.", en: "Despite his fame, Konyukhov remains a very simple person." },
        { ru: "Несмотря на то что учёные создают много лекарств, лекарство от СПИДа ещё не найдено. (compuesta)", es: "A pesar de que los científicos crean muchas medicinas, la cura del SIDA aún no se ha encontrado.", en: "Despite scientists creating many medicines, an AIDS cure hasn't been found." },
        { ru: "Хотя спортсмен выступал хорошо, он получил очень низкую оценку. (хотя, indicativo)", es: "Aunque el deportista actuó bien, recibió una nota muy baja.", en: "Although the athlete performed well, he received a very low score." },
        { ru: "Водители слушают громкую музыку, хотя знают, что это опасно. (хотя, después)", es: "Los conductores escuchan música fuerte, aunque saben que es peligroso.", en: "Drivers listen to loud music, although they know it's dangerous." },
        { ru: "Путешественник продолжил путь, рискуя жизнью. (деепр. concesivo)", es: "El viajero continuó su camino, arriesgando la vida.", en: "The traveler continued his journey, risking his life." },
        { ru: "Несмотря на плохую погоду, друзья пошли гулять в парк. (simple, + В.4)", es: "A pesar del mal tiempo, los amigos salieron a pasear al parque.", en: "Despite the bad weather, friends went for a walk in the park." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa: «A pesar del peligro, los alpinistas suben a las cumbres».", en: "Complete: 'Despite the danger, climbers ascend the peaks'." },
          ru: "___ опасность, альпинисты поднимаются на вершины.",
          options: ["несмотря на", "хотя", "потому что", "благодаря"],
          answer: "несмотря на",
          explanation: { es: "«несмотря на + В.(4)» = a pesar de (oración simple, + sustantivo): «несмотря на опасность».", en: "«несмотря на + acc.» = in spite of (simple, + noun)." },
          trap: { es: "Trampa: «хотя» iría seguido de cláusula con verbo; «несмотря на» + sustantivo en or. simple.", en: "Trap: «несмотря на» + noun in simple sentence." },
        },
        {
          prompt: { es: "Completa: «Aunque el deportista actuó bien, recibió una nota muy baja».", en: "Complete: 'Although the athlete performed well, he got a very low score'." },
          ru: "___ спортсмен выступал хорошо, он получил очень низкую оценку.",
          options: ["хотя", "несмотря на", "поэтому", "так как"],
          answer: "хотя",
          explanation: { es: "«хотя + indicativo» = aunque (oración compuesta): «хотя выступал хорошо, получил низкую оценку».", en: "«хотя + indicative» = although (complex)." },
          trap: { es: "Trampa: «несмотря на» iría + «то что» para una cláusula; «хотя» va directo + cláusula.", en: "Trap: «хотя» directly + clause." },
        },
        {
          prompt: { es: "¿En qué modo va el verbo después de «хотя»?", en: "In which mood does the verb go after «хотя»?" },
          ru: "В конструкции «хотя идёт дождь» el verbo va en ___.",
          options: ["indicativo", "subjuntivo", "condicional", "imperativo"],
          answer: "indicativo",
          explanation: { es: "Regla: después de «хотя» el verbo va siempre en indicativo: el ruso no tiene subjuntivo aquí, ni para un hecho ni para una hipótesis.\nAsí se ve: «Хотя идёт дождь, я выйду.»", en: "Rule: after «хотя» the verb always stands in the indicative: Russian has no subjunctive here, neither for a fact nor for a hypothesis.\nLike this: 'Хотя идёт дождь, я выйду.'" },
          trap: { es: "Ojo: el español distingue «aunque llueve» y «aunque llueva»; el ruso usa la misma forma en los dos casos.", en: "Watch out: Spanish distinguishes «aunque llueve» and «aunque llueva»; Russian uses the same form in both." },
        },
      ],
    },

    // ---- 9.6 Síntesis ТРКИ-2: los tres sistemas interoracionales del B2 (cierre del Libro 3) ----
    {
      id: "b3l9-trki2-synthesis",
      title: {
        es: "Síntesis ТРКИ-2: los tres sistemas interoracionales del B2 (cierre del Libro 3)",
        en: "TRKI-2 synthesis: the three inter-clausal systems of B2 (Book 3 closing)",
      },
      ruleStructured: {
        lead: {
          es: "Урок 9 CIERRA el Libro 3 y el nível B2, y prepara el ТРКИ-2 (Test of Russian as a Foreign Language, nivel II). Los TRES sistemas interoracionales del B2 son: (I) ПРИЧИННО-СЛЕДСТВЕННЫЕ (causa: благодаря+Д./из-за+Р./потому что/так как; consecuencia: поэтому/в результате чего); (II) ЦЕЛЕВЫЕ (чтобы + инф. mismo suj. / чтобы + pasado -л suj. dist.; для/ради/с целью + Р.); (III) УСТУПИТЕЛЬНЫЕ (несмотря на+В. simple / несмотря на то что / хотя compuesta). Cada sistema se expresa a DOS niveles (oración simple + compuesta). Las TRAMPAS del ТРКИ-2: polaridad благодаря/из-за; posición потому что (solo después) vs так как (antes/después); regla de sujeto en чтобы (inf. vs pasado-subj.); modo en хотя (siempre indicativo).",
          en: "Lesson 9 CLOSES Book 3 and B2, preparing ТРКИ-2. The THREE inter-clausal systems: (I) CAUSAL-CONSECUTIVE (cause: благодаря+dat/из-за+gen/потому что/так как; consequence: поэтому/в результате чего); (II) PURPOSE (чтобы + inf. same subj. / чтобы + past -л diff. subj.); (III) CONCESSIVE (несмотря на+acc simple / несмотря на то что / хотя complex). Each at two levels. TRKI-2 TRAPS: polarity благодаря/из-за; position потому что (after) vs так как (before/after); subject rule in чтобы; mood in хотя (always indicative).",
        },
        points: [
          { tag: { es: "I. Причинно-следственные", en: "I. Causal-consecutive" }, text: { es: "CAUSA: simple «благодаря+Д. (+), из-за+Р. (−), в результате+Р. (neutral), от+Р. (emoción/muerte)»; compuesta «потому что (después), так как (antes/después), благодаря/из-за/в результате того что». CONSECUENCIA: «поэтому (después), в результате чего (formal), так что». REGLA: потому что/поэтому SOLO después; так как antes/después.", en: "CAUSE: simple благодаря+dat(+)/из-за+gen(−); complex потому что(after)/так как(before-after). CONSEQUENCE: поэтому/в результате чего/так что." } },
          { tag: { es: "II. Целевые", en: "II. Purpose" }, text: { es: "Simple: «для+Р., ради+Р., с целью+Р.». Compuesta: «чтобы + инф.» (MISMO sujeto) vs «чтобы + pasado -л» (SUJETOS DISTINTOS, pasado=subjuntivo como «если бы»); variante «для того чтобы». REGLA DE SUJETO capital.", en: "Simple: для/ради/с целью + gen. Complex: «чтобы + inf.» (same subj.) / «чтобы + past -л» (diff. subj., past=subjunctive)." } },
          { tag: { es: "III. Уступительные", en: "III. Concessive" }, text: { es: "Simple: «несмотря на+В. (a pesar de)»; деепр. оборот («рискуя»). Compuesta: «несмотря на то что» (a pesar de que), «хотя» (aunque). REGLA: «хотя» SIEMPRE indicativo (no subjuntivo); ambas antes/después.", en: "Simple: «несмотря на+acc»; gerund. Complex: «несмотря на то что», «хотя». RULE: «хотя» ALWAYS indicative." } },
          { tag: { es: "trampa: polaridad", en: "trap: polarity" }, text: { es: "«благодаря+Д.» (positivo, gracias a) vs «из-за+Р.» (negativo, a causa de). Elegir la equivocada cambia el matiz: «*благодаря болезни» irónico. Preguntar: ¿bueno o malo resultado?", en: "«благодаря+dat.» (positive) vs «из-за+gen.» (negative). Wrong choice changes nuance." } },
          { tag: { es: "trampa: posición", en: "trap: position" }, text: { es: "«потому что» y «поэтому» SOLO DESPUÉS (no empiezan frase); «так как» puede ANTES o DESPUÉS. Para empezar con causa → «так как» (no *«потому что»).", en: "«потому что» and «поэтому» only AFTER; «так как» before/after." } },
          { tag: { es: "trampa: sujeto en чтобы", en: "trap: subject in чтобы" }, text: { es: "Mismo sujeto → «чтобы + инф.» («я поеду, чтобы увидеть»); sujetos distintos → «чтобы + pasado -л» («врач сказал, чтобы я принял» = para que yo tome). El pasado es subjuntivo, no temporal.", en: "Same subj. → «чтобы + inf.»; diff. → «чтобы + past -л» (subjunctive)." } },
          { tag: { es: "trampa: modo en хотя", en: "trap: mood in хотя" }, text: { es: "«хотя» SIEMPRE indicativo: «хотя идёт дождь» (aunque llueve/lloverá). El español distingue «aunque llueve/llueva»; el ruso no tiene subjuntivo después de «хотя».", en: "«хотя» ALWAYS indicative. No subjunctive distinction." } },
          { tag: { es: "ТРКИ-2: cierre B2", en: "TRKI-2: B2 closing" }, text: { es: "El ТРКИ-2 (ТРКИ = «Тест по русскому языку как иностранному», уровень II = B2) exige dominar los TRES sistemas interoracionales en sus DOS niveles. El alumno que los domina sabe construir causa, consecuencia, propósito y concesión con polaridad, posición, sujeto y modo correctos.", en: "TRKI-2 requires mastering the THREE systems at two levels." } },
        ],
      },
      rule: {
        es: "Урок 9 CIERRA el Libro 3 y el nível B2, y prepara el ТРКИ-2 (Тест по русскому языку как иностранному, уровень II = B2). El ТРКИ-2 es el examen oficial de certificación de ruso como lengua extranjera en su nivel II, equivalente al B2 del Marco Común Europeo, y exige el dominio de todas las estructuras interoracionales del B2. Урок 9 presenta los TRES grandes sistemas que completan, junto con las relaciones temporales y condicionales del Урок 8, el cuadro completo de las СЛОЖНЫЕ ПРЕДЛОЖЕНИЯ del B2. El PRIMER sistema es el ПРИЧИННО-СЛЕДСТВЕННЫЙ (causal-consecutivo), que responde a «почему?» (causa) y «что в результате?» (consecuencia). En la oración simple, la causa se expresa con preposiciones de polaridad: «благодаря + Д.(3)» (gracias a, positivo), «из-за + Р.(2)» (a causa de, negativo), «в результате + Р.(2)» (como resultado de, neutral), «от + Р.(2)» (de, emoción/muerte). En la oración compuesta, la causa se expresa con conjunciones: «потому что» (porque, solo después), «так как» (ya que, antes/después), «благодаря/из-за/в результате того что» (formas compuestas con polaridad). La consecuencia se expresa con «поэтому» (por eso, solo después), «в результате чего» (formal), «так что» (así que). La regla de posición es capital: «потому что» y «поэтому» solo pueden ir DESPUÉS; «так как» puede ir antes o después. El SEGUNDO sistema es el ЦЕЛЕВОЙ (final), que responde a «с какой целью? зачем?». En la oración simple: «для + Р.», «ради + Р.», «с целью + Р.». En la oración compuesta: «чтобы» con la REGLA DE SUJETO: mismo sujeto → «чтобы + infinitivo»; sujetos distintos → «чтобы + pasado -л» (el pasado funciona como subjuntivo, igual que «если бы»). El TERCER sistema es el УСТУПИТЕЛЬНЫЙ (concesivo), que responde a «несмотря на что?». En la oración simple: «несмотря на + В.(4)» (a pesar de + sustantivo) y деепричастный оборот concesivo. En la oración compuesta: «несмотря на то что» (a pesar de que) y «хотя» (aunque, siempre indicativo). Las CUATRO TRAMPAS del ТРКИ-2 son: (1) POLARIDAD: elegir «благодаря+Д.» (positivo) o «из-за+Р.» (negativo) según el resultado; (2) POSICIÓN: «потому что/поэтому» solo después, «так как» antes/después — para empezar con causa usar «так как»; (3) SUJETO en «чтобы»: infinitivo con mismo sujeto, pasado-subjuntivo con distintos (no presente/futuro); (4) MODO en «хотя»: siempre indicativo (no subjuntivo como en español «aunque llueva»). El alumno que domina los TRES sistemas en sus DOS niveles, con las cuatro trampas controladas, está preparado para el ТРКИ-2, porque sabe construir todas las relaciones interoracionales que exige el examen: causa (con polaridad), consecuencia, propósito (con regla de sujeto) y concesión (con modo indicativo), con la posición correcta de las conjunciones. La consolidación del Урок 9 cierra el Libro 3 y el nível B2, y abre la puerta al C1 (ТРКИ-3).",
        en: "Lesson 9 CLOSES Book 3 and B2, preparing ТРКИ-2 (Test of Russian as Foreign Language, level II = B2). Урок 9 presents the THREE systems that complete, with the temporal/conditional relations of Урок 8, the full picture of B2 COMPLEX SENTENCES. FIRST: CAUSAL-CONSECUTIVE (почему? / что в результате?). Simple: благодаря+dat(+)/из-за+gen(−)/в результате+gen(neutral)/от+gen(emotion-death). Complex: потому что(after)/так как(before-after)/того что forms; consequence: поэтому(after)/в результате чего(formal)/так что. Position: «потому что/поэтому» only after; «так как» before/after. SECOND: PURPOSE (с какой целью?). Simple: для/ради/с целью + gen. Complex: «чтобы» with SUBJECT RULE (inf. same subj. / past -л diff. subj. = subjunctive). THIRD: CONCESSIVE (несмотря на что?). Simple: несмотря на+acc; gerund. Complex: несмотря на то что / хотя (always indicative). FOUR TRKI-2 TRAPS: (1) POLARITY (благодаря/из-за); (2) POSITION (потому что/поэтому after; так как before/after); (3) SUBJECT in чтобы (inf./past-subj.); (4) MOOD in хотя (always indicative). Mastering the three systems at two levels with the four traps controlled prepares for ТРКИ-2 and opens the door to C1.",
      },
      why: {
        es: "El ТРКИ-2 es el examen oficial de certificación de ruso como lengua extranjera en su nivel II (B2), y su parte gramatical exige el dominio de todas las estructuras interoracionales del B2. Урок 9 cierra el Libro 3 presentando los TRES sistemas que faltaban (causal-consecutivo, final, concesivo) junto a los del Урок 8 (temporal, condicional). La razón por la que estos sistemas son el núcleo del ТРКИ-2 es que la sintaxis interoracional es el marcador más fiable del nível B2: un alumno que sabe construir una cláusula causal con la polaridad correcta (благодаря/из-за), una final con la regla de sujeto (чтобы + inf./pasado), una concesiva con el modo correcto (хотя + indicativo), y una consecutiva con la posición correcta (поэтому después) ha demostrado que domina la gramática avanzada del ruso. Para el hispanohablante, las CUATRO TRAMPAS son los puntos de contraste más marcados con el español y los que el ТРКИ-2 evalúa con más atención. PRIMERA trampa — POLARIDAD: el español usa «gracias a» y «por culpa de» pero a menudo neutraliza con «por»; el ruso marca siempre la polaridad con «благодаря+Д.» vs «из-за+Р.». SEGUNDA trampa — POSICIÓN: el español permite «porque» al inicio; el ruso «потому что» solo después, «так как» antes/después. TERCERA trampa — SUJETO en «чтобы»: el español usa infinitivo/subjuntivo; el ruso usa infinitivo/pasado-subjuntivo (el pasado como marcador del subjuntivo, sin modo separado). CUARTA trampa — MODO en «хотя»: el español distingue indicativo/subjuntivo; el ruso siempre indicativo. La consolidación de los TRES sistemas con las cuatro trampas controladas es la preparación directa para el ТРКИ-2 y el cierre del B2.",
        en: "TRKI-2 is the official Russian-as-foreign-language certification exam, level II (B2), and its grammar section requires mastering all B2 inter-clausal structures. Урок 9 closes Book 3 with the three remaining systems (causal-consecutive, purpose, concessive) alongside Урок 8's (temporal, conditional). These systems are the TRKI-2 core because inter-clausal syntax is the most reliable B2 marker. FOUR TRAPS are the sharpest contrasts with Spanish and what TRKI-2 tests most. FIRST — POLARITY: Russian always marks благодаря+dat vs из-за+gen. SECOND — POSITION: «потому что» only after; «так как» before/after. THIRD — SUBJECT in чтобы: Russian uses infinitive/past-subjunctive (past as subjunctive marker, no separate mood). FOURTH — MOOD in хотя: Russian always indicative, no ind./subj. distinction. Mastering the three systems with four traps controlled is direct TRKI-2 preparation and B2 closing.",
      },
      table: {
        caption: {
          es: "Таблица · Síntesis ТРКИ-2: los tres sistemas interoracionales del B2",
          en: "Table · TRKI-2 synthesis: the three inter-clausal systems of B2",
        },
        headers: [
          { es: "sistema", en: "system" },
          { es: "simple", en: "simple" },
          { es: "compuesta", en: "complex" },
          { es: "trampa", en: "trap" },
        ],
        rows: [
          { label: { es: "I. причинно-след.", en: "I. causal-consec." }, cells: ["благодаря+Д./из-за+Р./от+Р.", "потому что/так как; поэтому", "polaridad + posición"] },
          { label: { es: "II. целевые", en: "II. purpose" }, cells: ["для/ради/с целью + Р.", "чтобы + inf./pasado -л", "regla de sujeto"] },
          { label: { es: "III. уступительные", en: "III. concessive" }, cells: ["несмотря на + В.", "несмотря на то что; хотя", "modo: aunque siempre indic."] },
          { label: { es: "ТРКИ-2 (cierre B2)", en: "TRKI-2 (B2 close)" }, cells: ["3 sistemas × 2 niveles", "6 construcciones clave", "4 trampas controladas"] },
        ],
      },
      examples: [
        { ru: "Благодаря занятиям спортом здоровье укрепляется; из-за плохой погоды не пошли гулять. (polaridad)", es: "Gracias a hacer deporte la salud se fortalece; a causa del mal tiempo no salimos.", en: "Thanks to sports health strengthens; because of bad weather we didn't go out." },
        { ru: "Так как смех влияет на здоровье, нужно больше смеяться; тренировался, поэтому выступил хорошо. (posición)", es: "Ya que la risa influye en la salud, hay que reír más; entrenó, por eso actuó bien.", en: "Since laughter affects health, laugh more; he trained, so he performed well." },
        { ru: "Я поеду, чтобы увидеть город; врач сказал, чтобы я принимал лекарство. (sujeto en чтобы)", es: "Iré para ver la ciudad; el médico dijo que tomara la medicina.", en: "I'll go to see the city; the doctor said to take the medicine." },
        { ru: "Несмотря на опасность, альпинисты поднимаются; хотя выступал хорошо, получил низкую оценку. (concesión)", es: "A pesar del peligro, los alpinistas suben; aunque actuó bien, recibió nota baja.", en: "Despite the danger, climbers ascend; although he performed well, he got a low score." },
        { ru: "Учёный отправился на Тибет, поэтому узнал секреты медицины. (causa → consecuencia)", es: "El científico fue al Tíbet, por eso conoció los secretos de la medicina.", en: "The scientist went to Tibet, so he learned the secrets of medicine." },
        { ru: "Его послали в Россию, для того чтобы он стал переводчиком. (sujeto distinto, pasado)", es: "Lo enviaron a Rusia para que se hiciera traductor.", en: "He was sent to Russia so he'd become a translator." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa con la preposición causal.", en: "Complete with the causal preposition." },
          ru: "___ занятиям спортом здоровье укрепляется.",
          options: ["благодаря", "из-за", "в результате", "от"],
          answer: "благодаря",
          explanation: { es: "«благодаря + Д.(3)» = gracias a (POSITIVO). «из-за» sería negativo.", en: "«благодаря + dat.» = thanks to (POSITIVE)." },
          trap: { es: "Trampa: polaridad — buen resultado → благодаря; malo → из-за.", en: "Trap: polarity — good → благодаря; bad → из-за." },
        },
        {
          prompt: { es: "Completa: «el médico dijo que yo tomara la medicina».", en: "Complete: 'the doctor said that I should take the medicine'." },
          ru: "Врач сказал, ___ я ___ лекарство.",
          options: ["чтобы / принимал", "чтобы / принимать", "чтобы / принимаю", "если / принимал"],
          answer: "чтобы / принимал",
          explanation: { es: "Sujetos distintos → «чтобы + PASADO -л»: «чтобы я принимал» (pasado-subjuntivo = que yo tome).", en: "Different subjects → «чтобы + past -л» (subjunctive)." },
          trap: { es: "Trampa: no infinitivo (mismo suj.); no presente; pasado-subjuntivo.", en: "Trap: not infinitive, not present; past-subjunctive." },
        },
        {
          prompt: { es: "Completa: «Aunque llueve, saldré».", en: "Complete: 'Although it is raining, I will go out'." },
          ru: "___ идёт дождь, я выйду.",
          options: ["хотя", "несмотря на", "потому что", "поэтому"],
          answer: "хотя",
          explanation: { es: "«хотя + INDICATIVO siempre»: «хотя идёт дождь» (aunque llueve/lloverá). El ruso no usa subjuntivo después de «хотя».", en: "«хотя + INDICATIVE always»." },
          trap: { es: "Trampa: el español distingue «aunque llueve/llueva»; el ruso siempre indicativo.", en: "Trap: Russian always indicative." },
        },
      ],
    },
  ], // fin subCards

  // ---------- 2. FÓRMULAS (Речевые образцы del урока) ----------
  formulas: [
    {
      id: "b3l9-f1",
      title: { es: "Причина: благодаря+Д. / из-за+Р. / потому что / так как (polaridad + posición)", en: "Cause: благодаря+dat / из-за+gen / потому что / так как (polarity + position)" },
      patternRu: "{ благодаря + Д.(3) (+) | из-за + Р.(2) (−) | в результате + Р.(2) | от + Р.(2) } | { потому что (DESPUÉS) | так как (ANTES/DESPUÉS) | благодаря/из-за/в результате того что }",
      pattern: {
        es: "CAUSA en simple: «благодаря + Д.(3)» (gracias a, POSITIVO), «из-за + Р.(2)» (a causa de, NEGATIVO), «в результате + Р.(2)» (neutral), «от + Р.(2)» (emoción/muerte). CAUSA en compuesta: «потому что» (porque, SOLO DESPUÉS), «так как» (ya que, ANTES/DESPUÉS), «благодаря/из-за/в результате того что» (formas compuestas con polaridad). POLARIDAD: buen resultado → благодаря; malo → из-за. POSICIÓN: потому que solo después; так как antes/después.",
        en: "CAUSE in simple: «благодаря + dat.» (thanks to, POSITIVE), «из-за + gen.» (because of, NEGATIVE), «в результате + gen.» (neutral), «от + gen.» (emotion/death). CAUSE in complex: «потому что» (AFTER only), «так как» (BEFORE/AFTER), «того что» forms. POLARITY: good → благодаря; bad → из-за. POSITION: потому что after; так как before/after.",
      },
      slots: [
        { es: "благодаря + Д.(3): благодаря занятиям (gracias a)", en: "благодаря + dat." },
        { es: "из-за + Р.(2): из-за погоды (a causa de)", en: "из-за + gen." },
        { es: "в результате + Р.(2): в результате экспериментов", en: "в результате + gen." },
        { es: "от + Р.(2): смеяться от радости; умереть от болезни", en: "от + gen." },
        { es: "потому что (DESPUÉS): выступил, потому что тренировался", en: "потому что (AFTER)" },
        { es: "так как (ANTES/DESPUÉS): так как тренировался, выступил", en: "так как (BEFORE/AFTER)" },
        { es: "благодаря того что (positivo compuesto)", en: "благодаря того что" },
      ],
      examples: [
        { ru: "Благодаря занятиям спортом здоровье укрепляется. (благодаря + Д.3, +)", es: "Gracias a hacer deporte la salud se fortalece.", en: "Thanks to sports, health strengthens." },
        { ru: "Из-за плохой погоды мы не пошли гулять. (из-за + Р.2, −)", es: "A causa del mal tiempo no salimos.", en: "Because of bad weather we didn't go out." },
        { ru: "Так как смех влияет на здоровье, нужно больше смеяться. (так как, antes)", es: "Ya que la risa influye en la salud, hay que reír más.", en: "Since laughter affects health, laugh more." },
        { ru: "Каждый должен заботиться о здоровье, потому что здоровье — это жизнь. (потому что, después)", es: "Cada uno debe cuidar su salud, porque la salud es la vida.", en: "Everyone must care for health, because health is life." },
      ],
    },
    {
      id: "b3l9-f2",
      title: { es: "Следствие: поэтому / в результате чего / так что (la consecuencia va DESPUÉS)", en: "Consequence: поэтому / в результате чего / так что (goes AFTER)" },
      patternRu: "{ principal (causa) + поэтому... | principal + в результате чего... | principal + так что... }",
      pattern: {
        es: "La CONSECUENCIA va DESPUÉS de la principal (causa → consecuencia): «поэтому» (por eso, SOLO DESPUÉS), «в результате чего» (como resultado de lo cual, formal), «так что» (de modo que). DISTINCIÓN: «потому что» = causa («выступил, потому что тренировался»); «поэтому» = consecuencia («тренировался, поэтому выступил»). Misma info, dirección opuesta.",
        en: "CONSEQUENCE goes AFTER main (cause → consequence): «поэтому» (so, AFTER only), «в результате чего» (formal), «так что». DISTINCTION: «потому что» = cause; «поэтому» = consequence. Same info, opposite direction.",
      },
      slots: [
        { es: "поэтому (DESPUÉS): тренировался, поэтому выступил bien", en: "поэтому (AFTER)" },
        { es: "в результате чего (formal): сломался, в результате чего perdido", en: "в результате чего (formal)" },
        { es: "так что: был ветер, так что самолёт no прилетел", en: "так что" },
        { es: "causa → consecuencia (dirección)", en: "cause → consequence" },
        { es: "потому что vs поэтому (dirección opuesta)", en: "потому что vs поэтому" },
      ],
      examples: [
        { ru: "Учёный хотел узнать секреты медицины, поэтому отправился на Тибет. (поэтому)", es: "El científico quería conocer los secretos, por eso fue al Tíbet.", en: "The scientist wanted to learn secrets, so he went to Tibet." },
        { ru: "Компьютер сломался, в результате чего была потеряна информация. (formal)", es: "El ordenador se rompió, como resultado se perdió la información.", en: "The computer broke, as a result information was lost." },
        { ru: "Был сильный ветер, так что самолёт не смог прилететь. (так что)", es: "Había mucho viento, así que el avión no pudo venir.", en: "There was strong wind, so the plane couldn't arrive." },
        { ru: "Спортсмен тренировался, поэтому он хорошо выступил. (causa → consec.)", es: "El deportista entrenó, por eso actuó bien.", en: "The athlete trained, so he performed well." },
      ],
    },
    {
      id: "b3l9-f3",
      title: { es: "Цель: чтобы + инф. (mismo suj.) / чтобы + pasado -л (suj. dist.) + для того чтобы + для/ради/с целью", en: "Purpose: чтобы + inf. (same subj.) / чтобы + past -л (diff. subj.) + для того чтобы + для/ради/с целью" },
      patternRu: "{ для + Р.(2) | ради + Р.(2) | с целью + Р.(2) } | { чтобы + инф. (mismo suj.) | чтобы + V-л (suj. dist.) | для того чтобы + инф./V-л }",
      pattern: {
        es: "Simple: «для + Р.», «ради + Р.», «с целью + Р.». Compuesta: «чтобы + INFINITIVO» (MISMO sujeto: «я поеду, чтобы увидеть») vs «чтобы + PASADO -л» (SUJETOS DISTINTOS: «врач сказал, чтобы я принял» — el pasado es SUBJUNTIVO como «если бы»). Variante «для того чтобы». REGLA DE SUJETO: mismo → infinitivo; distinto → pasado-subjuntivo (no presente/futuro).",
        en: "Simple: «для + gen.», «ради + gen.», «с целью + gen.». Complex: «чтобы + INFINITIVE» (SAME subject) vs «чтобы + PAST -л» (DIFFERENT subjects — past is SUBJUNCTIVE like «если бы»). Variant «для того чтобы». SUBJECT RULE: same → infinitive; different → past-subjunctive.",
      },
      slots: [
        { es: "для + Р.(2): для путешествия (para)", en: "для + gen." },
        { es: "ради + Р.(2): ради здоровья (por)", en: "ради + gen." },
        { es: "с целью + Р.(2): с целью исследования (con el fin de)", en: "с целью + gen." },
        { es: "чтобы + инф. (mismo suj.): я поеду, чтобы увидеть", en: "чтобы + inf. (same subj.)" },
        { es: "чтобы + pasado -л (suj. dist.): врач сказал, чтобы я принял", en: "чтобы + past (diff. subj.)" },
        { es: "для того чтобы (reforzada, misma regla)", en: "для того чтобы" },
        { es: "pasado = subjuntivo (no temporal)", en: "past = subjunctive" },
      ],
      examples: [
        { ru: "Я поеду на экскурсию, чтобы увидеть город. (mismo suj., inf.)", es: "Iré de excursión para ver la ciudad.", en: "I'll go on the excursion to see the city." },
        { ru: "Врач сказал, чтобы я принимал лекарство каждый день. (suj. dist., pasado)", es: "El médico dijo que tomara la medicina cada día.", en: "The doctor said to take the medicine every day." },
        { ru: "Его послали в Россию, для того чтобы он стал переводчиком. (suj. dist.)", es: "Lo enviaron a Rusia para que se hiciera traductor.", en: "He was sent to Russia so he'd become a translator." },
        { ru: "Фёдор ходил в море, чтобы ловить рыбу. (mismo suj., inf.)", es: "Fiodor iba al mar para pescar.", en: "Fyodor went to the sea to catch fish." },
      ],
    },
    {
      id: "b3l9-f4",
      title: { es: "Уступка: несмотря на + В. (simple) / несмотря на то что / хотя (compuesta, siempre indic.)", en: "Concession: несмотря на + acc. (simple) / несмотря на то что / хотя (complex, always ind.)" },
      patternRu: "{ несмотря на + В.(4) (simple, + sust.) | несмотря на то что + clause | хотя + clause (indicativo) | деепр. оборот (рискуя) }",
      pattern: {
        es: "Simple: «несмотря на + В.(4)» (a pesar de + sustantivo) y деепр. оборот concesivo («рискуя»). Compuesta: «несмотря на то что» (a pesar de que) y «хотя» (aunque). Ambas ANTES o DESPUÉS. «Хотя» SIEMPRE con INDICATIVO (el ruso no distingue modo como el español «aunque llueve/llueva»).",
        en: "Simple: «несмотря на + acc.» (in spite of + noun) and gerund phrase. Complex: «несмотря на то что» and «хотя» (although). Both BEFORE or AFTER. «Хотя» ALWAYS INDICATIVE (no mood distinction like Spanish).",
      },
      slots: [
        { es: "несмотря на + В.(4): несмотря на опасность (a pesar de)", en: "несмотря на + acc." },
        { es: "несмотря на то что: несмотря на то что было трудно", en: "несмотря на то что" },
        { es: "хотя (ANTES/DESPUÉS): хотя выступал хорошо", en: "хотя (BEFORE/AFTER)" },
        { es: "хотя = SIEMPRE indicativo (no subjuntivo)", en: "хотя = always indicative" },
        { es: "деепр. concesivo: рискуя жизнью (a pesar de arriesgar)", en: "gerund concessive" },
        { es: "simple vs compuesta (sust. vs cláusula)", en: "simple vs complex" },
      ],
      examples: [
        { ru: "Несмотря на известность, Конюхов остаётся простым человеком. (simple, + В.4)", es: "A pesar de su fama, Konyukhov sigue siendo sencillo.", en: "Despite his fame, Konyukhov remains simple." },
        { ru: "Несмотря на то что учёные создают лекарства, от СПИДа не найдено. (compuesta)", es: "A pesar de que los científicos crean medicinas, no hay cura del SIDA.", en: "Despite scientists creating medicines, no AIDS cure." },
        { ru: "Хотя спортсмен выступал хорошо, он получил низкую оценку. (хотя, indic.)", es: "Aunque el deportista actuó bien, recibió nota baja.", en: "Although the athlete performed well, he got a low score." },
        { ru: "Путешественник продолжил путь, рискуя жизнью. (деепр. concesivo)", es: "El viajero continuó, arriesgando la vida.", en: "The traveler continued, risking his life." },
      ],
    },
  ],

  // ---------- 3. SÍNTESIS ----------
  synthesis: {
    title: {
      es: "Síntesis del Урок 9 (cierre del Libro 3 + ТРКИ-2): causal-consecutivo + final + concesivo",
      en: "Lesson 9 synthesis (Book 3 closing + TRKI-2): causal-consecutive + purpose + concessive",
    },
    paragraphs: [
      {
        es: "El Урок 9 es la NOVENA y ÚLTIMA lección del Libro 3 y CIERRA el nível B2, preparando el ТРКИ-2 (Тест по русскому языку как иностранному, уровень II). Completa la serie de TRES lecciones (Уроки 7-9) sobre las СЛОЖНЫЕ ПРЕДЛОЖЕНИЯ con TRES grandes sistemas de RELACIONES INTERORACIONALES que se expresan a DOS niveles (oración simple + compuesta). PRIMERO, las ПРИЧИННО-СЛЕДСТВЕННЫЕ ОТНОШЕНИЯ responden a «почему?» (causa) y «что в результате?» (consecuencia). En la oración simple, la causa se expresa con preposiciones de POLARIDAD: «благодаря + Д.(3)» (gracias a, positivo: «благодаря занятиям спортом»), «из-за + Р.(2)» (a causa de, negativo: «из-за плохой погоды»), «в результате + Р.(2)» (neutral), «от + Р.(2)» (emoción/muerte: «смеяться от радости, умереть от болезни»). En la oración compuesta, la causa se expresa con conjunciones: «потому что» (porque, SOLO DESPUÉS), «так как» (ya que, ANTES/DESPUÉS), «благодаря/из-за/в результате того что» (compuestas con polaridad). La consecuencia se expresa con «поэтому» (por eso, SOLO DESPUÉS), «в результате чего» (formal), «так что». La regla de POSICIÓN es capital: «потому что» y «поэтому» solo DESPUÉS; «так как» ANTES o DESPUÉS (para empezar con causa → «так как»).",
        en: "Lesson 9 is the NINTH and LAST of Book 3, CLOSING B2 and preparing TRKI-2. It completes the three-lesson series (7-9) on COMPLEX SENTENCES with THREE major INTER-CLAUSAL RELATION systems at two levels (simple + complex). FIRST, CAUSAL-CONSECUTIVE relations answer «почему?» (cause) and «что в результате?» (consequence). Simple: polarity prepositions — «благодаря + dat.» (thanks to, positive), «из-за + gen.» (because of, negative), «в результате + gen.» (neutral), «от + gen.» (emotion/death). Complex: «потому что» (AFTER only), «так как» (BEFORE/AFTER), «того что» forms. Consequence: «поэтому» (AFTER only), «в результате чего» (formal), «так что». POSITION RULE: «потому что/поэтому» only AFTER; «так как» before/after.",
      },
      {
        es: "SEGUNDO, las ЦЕЛЕВЫЕ ОТНОШЕНИЯ (finales) responden a «с какой целью? зачем?». En simple: «для + Р.», «ради + Р.», «с целью + Р.». En compuesta: «чтобы» con la REGLA DE SUJETO — mismo sujeto → «чтобы + INFINITIVO» («я поеду, чтобы увидеть»); sujetos distintos → «чтобы + PASADO -л» («врач сказал, чтобы я принял» — el pasado funciona como SUBJUNTIVO, igual que «если бы», no como pasado temporal); variante «для того чтобы». TERCERO, las УСТУПИТЕЛЬНЫЕ ОТНОШЕНИЯ (concesivas) expresan que la acción principal ocurre A PESAR DE un obstáculo. En simple: «несмотря на + В.(4)» (a pesar de + sustantivo) y деепр. оборот concesivo («рискуя жизнью»). En compuesta: «несмотря на то что» (a pesar de que) y «хотя» (aunque, SIEMPRE indicativo). Las CUATRO TRAMPAS del ТРКИ-2 son: (1) POLARIDAD — elegir «благодаря+Д.» (positivo) o «из-за+Р.» (negativo) según el resultado; (2) POSICIÓN — «потому что/поэтому» solo después, «так как» antes/después; (3) SUJETO en «чтобы» — infinitivo con mismo sujeto, pasado-subjuntivo con distintos; (4) MODO en «хотя» — siempre indicativo (el ruso no tiene subjuntivo después de «хотя»). El alumno que domina los TRES sistemas en sus DOS niveles, con las cuatro trampas controladas, está preparado para el ТРКИ-2 y ha cerrado el B2.",
        en: "SECOND, PURPOSE relations answer «с какой целью?». Simple: «для/ради/с целью + gen.». Complex: «чтобы» with SUBJECT RULE — same subject → «чтобы + INFINITIVE»; different → «чтобы + PAST -л» (past as SUBJUNCTIVE, like «если бы»); variant «для того чтобы». THIRD, CONCESSIVE relations express the main action occurs DESPITE an obstacle. Simple: «несмотря на + acc.» and gerund phrase. Complex: «несмотря на то что» and «хотя» (ALWAYS indicative). FOUR TRKI-2 TRAPS: (1) POLARITY (благодаря/из-за); (2) POSITION (потому что/поэтому after; так как before/after); (3) SUBJECT in чтобы (inf./past-subj.); (4) MOOD in хотя (always indicative). Mastering the three systems at two levels with four traps controlled prepares for TRKI-2 and closes B2.",
      },
    ],
    algorithm: {
      title: { es: "Algoritmo: ¿causa/consecuencia/propósito/concesión? → ¿simple/compuesta? → polaridad/sujeto/modo", en: "Algorithm: cause/consequence/purpose/concession? → simple/complex? → polarity/subject/mood" },
      intro: {
        es: "Sigue los 5 pasos para elegir la conjunción, la preposición, el caso, el aspecto y el modo correctos entre los tres sistemas interoracionales del Урок 9.",
        en: "Follow the 5 steps to choose the correct conjunction, preposition, case, aspect and mood among the three inter-clausal systems of Lesson 9.",
      },
      steps: [
        {
          id: "a1", num: 1,
          question: { es: "¿Qué relación expresas? (causa / consecuencia / propósito / concesión)", en: "What relation? (cause / consequence / purpose / concession)" },
          guidance: { es: "CAUSA (¿por qué?): потому что, так как, благодаря/из-за. CONSECUENCIA (¿qué resultó?): поэтому, в результате чего. PROPÓSITO (¿para qué?): чтобы, для. CONCESIÓN (¿a pesar de qué?): несмотря на, хотя.", en: "CAUSE (why?): потому что, так как. CONSEQUENCE (what resulted?): поэтому. PURPOSE (what for?): чтобы, для. CONCESSION (despite what?): несмотря на, хотя." },
          branches: [
            { id: "a1b1", label: { es: "causa → gracias a / a causa de / porque / ya que", en: "cause → thanks to / because of / because / since" }, leadsTo: { es: "→ paso 2 (simple/compuesta) + paso 3 (polaridad)", en: "→ step 2 + step 3" } },
            { id: "a1b2", label: { es: "consecuencia → por eso / como resultado", en: "consequence → so / as a result" }, leadsTo: { es: "→ поэтому / в результате чего (DESPUÉS)", en: "→ поэтому (AFTER)" } },
            { id: "a1b3", label: { es: "propósito → para / para que", en: "purpose → to / so that" }, leadsTo: { es: "→ paso 4 (regla de sujeto en чтобы)", en: "→ step 4" } },
            { id: "a1b4", label: { es: "concesión → a pesar de / aunque", en: "concession → despite / although" }, leadsTo: { es: "→ paso 5 (simple/compuesta + modo)", en: "→ step 5" } },
          ],
          validation: { es: "✓ Causa = por qué; consecuencia = qué resultó; propósito = para qué; concesión = a pesar de qué.", en: "✓ Cause = why; consequence = what resulted; purpose = what for; concession = despite what." },
        },
        {
          id: "a2", num: 2,
          question: { es: "¿Oración SIMPLE o COMPUESTA?", en: "SIMPLE or COMPLEX sentence?" },
          guidance: { es: "Si la relación se expresa con una preposición + sustantivo (sin verbo) → SIMPLE: «благодаря+Д.», «из-за+Р.», «для+Р.», «несмотря на+В.». Si se expresa con una conjunción + cláusula (con verbo) → COMPUESTA: «потому что», «так как», «чтобы», «хотя».", en: "If with preposition + noun (no verb) → SIMPLE. If with conjunction + clause (verb) → COMPLEX." },
          branches: [
            { id: "a2b1", label: { es: "simple → preposición + caso (+ sustantivo)", en: "simple → preposition + case" }, leadsTo: { es: "→ благодаря+Д. / из-за+Р. / для+Р. / несмотря на+В.", en: "→ preposition + case" } },
            { id: "a2b2", label: { es: "compuesta → conjunción + cláusula", en: "complex → conjunction + clause" }, leadsTo: { es: "→ porque que / так как / чтобы / хотя", en: "→ conjunction + clause" } },
          ],
          validation: { es: "✓ Simple = preposición + sustantivo; compuesta = conjunción + verbo.", en: "✓ Simple = prep + noun; complex = conj + verb." },
        },
        {
          id: "a3", num: 3,
          question: { es: "Si CAUSA: ¿POSITIVA (благодаря) o NEGATIVA (из-за)?", en: "If CAUSE: POSITIVE (благодаря) or NEGATIVE (из-за)?" },
          guidance: { es: "Si el resultado es BUENO → «благодаря + Д.(3)» (gracias a). Si el resultado es MALO → «из-за + Р.(2)» (a causa de). Si es NEUTRAL → «в результате + Р.(2)». Si es causa de EMOCIÓN o MUERTE → «от + Р.(2)». La polaridad se marca con la preposición y el caso.", en: "If good result → «благодаря + dat.» If bad → «из-за + gen.» If neutral → «в результате + gen.» If emotion/death → «от + gen.»" },
          branches: [
            { id: "a3b1", label: { es: "positivo → благодаря + Д.(3)", en: "positive → благодаря + dat." }, leadsTo: { es: "→ благодаря + Д.", en: "→ благодаря + dat." } },
            { id: "a3b2", label: { es: "negativo → из-за + Р.(2)", en: "negative → из-за + gen." }, leadsTo: { es: "→ из-за + Р.", en: "→ из-за + gen." } },
            { id: "a3b3", label: { es: "neutral → в результате + Р.(2)", en: "neutral → в результате + gen." }, leadsTo: { es: "→ в результате + Р.", en: "→ в результате + gen." } },
            { id: "a3b4", label: { es: "emoción/muerte → от + Р.(2)", en: "emotion/death → от + gen." }, leadsTo: { es: "→ от + Р.", en: "→ от + gen." } },
          ],
          validation: { es: "✓ Buen resultado → благодаря; malo → из-за; neutral → в результате; emoción/muerte → от.", en: "✓ Good → благодаря; bad → из-за; neutral → в результате; emotion/death → от." },
        },
        {
          id: "a4", num: 4,
          question: { es: "Si PROPÓSITO: ¿MISMO sujeto (чтобы + инф.) o DISTINTOS (чтобы + pasado -л)?", en: "If PURPOSE: SAME subject (чтобы + inf.) or DIFFERENT (чтобы + past -л)?" },
          guidance: { es: "Si el sujeto de la principal y la subordinada es el MISMO → «чтобы + INFINITIVO» («я поеду, чтобы увидеть»). Si son DISTINTOS → «чтобы + PASADO -л» («врач сказал, чтобы я принял» — el pasado es SUBJUNTIVO, no temporal). El español usa infinitivo/subjuntivo; el ruso infinitivo/pasado-subjuntivo.", en: "If same subject → «чтобы + INFINITIVE.» If different → «чтобы + PAST -л» (subjunctive)." },
          branches: [
            { id: "a4b1", label: { es: "mismo sujeto → чтобы + infinitivo", en: "same subject → чтобы + infinitive" }, leadsTo: { es: "→ чтобы + инф. (yo voy y yo veo)", en: "→ чтобы + inf." } },
            { id: "a4b2", label: { es: "sujetos distintos → чтобы + pasado -л (subjuntivo)", en: "different subjects → чтобы + past -л" }, leadsTo: { es: "→ чтобы + V-л (el médico dice y yo tomo)", en: "→ чтобы + past -л" } },
          ],
          validation: { es: "✓ Mismo suj. → infinitivo; distinto → pasado-subjuntivo (no presente/futuro).", en: "✓ Same subj. → infinitive; different → past-subjunctive." },
        },
        {
          id: "a5", num: 5,
          question: { es: "Si CONCESIÓN: ¿SIMPLE (несмотря на+В.) o COMPUESTA (несмотря на то что / хотя)?", en: "If CONCESSION: SIMPLE (несмотря на+acc.) or COMPLEX (несмотря на то что / хотя)?" },
          guidance: { es: "Si + sustantivo → «несмотря на + В.(4)» (simple: «несмотря на опасность»). Si + cláusula → «несмотря на то что» o «хотя» (compuesta: «хотя выступал bien»). «Хотя» SIEMPRE con INDICATIVO (no subjuntivo como el español «aunque llueva»).", en: "If + noun → «несмотря на + acc.» (simple). If + clause → «несмотря на то что» or «хотя» (complex). «Хотя» ALWAYS INDICATIVE." },
          branches: [
            { id: "a5b1", label: { es: "simple → несмотря на + В.(4) (+ sustantivo)", en: "simple → несмотря на + acc." }, leadsTo: { es: "→ несмотря на + В.", en: "→ несмотря на + acc." } },
            { id: "a5b2", label: { es: "compuesta → несмотря на то что / aunque + cláusula (indicativo)", en: "complex → несмотря на то что / хотя + clause" }, leadsTo: { es: "→ хотя + indicativo (siempre)", en: "→ хотя + indicative" } },
          ],
          validation: { es: "✓ Simple → несмотря на+В.; compuesta → несмотря на то что / хотя (siempre indicativo).", en: "✓ Simple → несмотря на+acc.; complex → несмотря на то что / хотя (always indicative)." },
        },
      ],
    },
    buildChains: [
      {
        id: "bc1",
        title: { es: "Básico: causa (благодаря/из-за + polaridad) y consecuencia (поэтому)", en: "Basic: cause (polarity) and consequence" },
        level: "basic",
        steps: [
          { ru: "Скажите, почему спортсмен добился результата и что было в результате тренировки. (causa positiva + consecuencia)", es: "Di por qué el deportista logró el resultado y qué fue resultado del entrenamiento.", en: "Say why the athlete achieved the result and what resulted from training." },
          { ru: "Causa positiva (благодаря + Д.3): «Спортсмен добился результатов благодаря своему тренеру» (gracias a su entrenador).", es: "Causa positiva: «Logró resultados gracias a su entrenador».", en: "Positive cause: «He achieved results thanks to his coach»." },
          { ru: "Causa negativa (из-за + Р.2): «Из-за плохой погоды мы не пошли гулять» (a causa del mal tiempo).", es: "Causa negativa: «A causa del mal tiempo no salimos».", en: "Negative cause: «Because of bad weather we didn't go out»." },
          { ru: "Consecuencia (поэтому, DESPUÉS): «Спортсмен много тренировался, поэтому он хорошо выступил» (por eso actuó bien).", es: "Consecuencia: «El deportista entrenó mucho, por eso actuó bien».", en: "Consequence: «The athlete trained a lot, so he performed well»." },
          { ru: "→ Благодаря тренеру добился результатов; из-за плохой погоды не пошли гулять; тренировался, поэтому выступил хорошо.", es: "→ Gracias al entrenador logró resultados; a causa del mal tiempo no salimos; entrenó, por eso actuó bien.", en: "→ Thanks to the coach he achieved results; because of bad weather we didn't go out; he trained, so he performed well." },
        ],
        coloredExample: [
          { role: "prep", ru: "Благодаря", gloss: { es: "gracias a (благодаря + Д.3, POSITIVO)", en: "thanks to (POSITIVE)" } },
          { role: "noun", ru: "тренеру", gloss: { es: "al entrenador (Д.3, con «благодаря»)", en: "to the coach (dat.)" } },
          { role: "verb", ru: "добился", gloss: { es: "logró (СВ, conseguir)", en: "achieved (perfective)" } },
          { role: "noun", ru: "результатов", gloss: { es: "resultados (Р.2, objeto)", en: "results (gen.)" } },
        ],
        coloredExampleGloss: { es: "Gracias al entrenador logró resultados.", en: "Thanks to the coach he achieved results." },
      },
      {
        id: "bc2",
        title: { es: "Medio: propósito (чтобы + инф. mismo suj. vs чтобы + pasado -л suj. dist.)", en: "Medium: purpose (subject rule in чтобы)" },
        level: "medium",
        steps: [
          { ru: "Опишите ситуации с целью: mismo sujeto (para ver) y sujetos distintos (para que tome).", es: "Describe situaciones con propósito: mismo sujeto y sujetos distintos.", en: "Describe purpose situations: same and different subjects." },
          { ru: "Mismo sujeto (чтобы + инф.): «Я поеду на экскурсию, чтобы увидеть этот город» (yo voy y yo veo → inf. «увидеть»).", es: "Mismo sujeto: «Iré de excursión para ver esta ciudad» (infinitivo).", en: "Same subject: «I'll go to see this city» (infinitive)." },
          { ru: "Sujetos distintos (чтобы + pasado -л): «Врач сказал, чтобы я принимал лекарство каждый день» (el médico dice y yo tomo → pasado «принимал» = subjuntivo).", es: "Sujetos distintos: «El médico dijo que tomara la medicina cada día» (pasado-subjuntivo).", en: "Different subjects: «The doctor said to take the medicine» (past-subjunctive)." },
          { ru: "Variante (для того чтобы + pasado): «Его послали в Россию, для того чтобы он стал переводчиком» (lo envían y él se hace → pasado «стал»).", es: "Variante: «Lo enviaron a Rusia para que se hiciera traductor».", en: "Variant: «He was sent to Russia so he'd become a translator»." },
          { ru: "→ Я поеду, чтобы увидеть (mismo suj., inf.); врач сказал, чтобы я принимал (suj. dist., pasado); его послали, для того чтобы он стал (suj. dist., pasado).", es: "→ Iré para ver (mismo suj., inf.); el médico dijo que tomara (dist., pasado); lo enviaron para que se hiciera (dist., pasado).", en: "→ I'll go to see (same, inf.); the doctor said to take (diff., past); he was sent to become (diff., past)." },
        ],
        coloredExample: [
          { role: "connector", ru: "Врач сказал", gloss: { es: "el médico dijo (principal, suj. «врач»)", en: "the doctor said (main)" } },
          { role: "connector", ru: "чтобы", gloss: { es: "para que (conjunción final)", en: "so that (purpose)" } },
          { role: "pron", ru: "я", gloss: { es: "yo (suj. distinto de «врач»)", en: "I (different subject)" } },
          { role: "verb", ru: "принимал", gloss: { es: "tomara (pasado -л = SUBJUNTIVO)", en: "took (past = subjunctive)" } },
          { role: "noun", ru: "лекарство", gloss: { es: "la medicina (В.4, objeto)", en: "medicine (acc.)" } },
        ],
        coloredExampleGloss: { es: "El médico dijo que yo tomara la medicina.", en: "The doctor said I should take the medicine." },
      },
      {
        id: "bc3",
        title: { es: "Avanzado: concesión (несмотря на / хотя) + síntesis ТРКИ-2 (cierre B2)", en: "Advanced: concession + TRKI-2 synthesis" },
        level: "advanced",
        steps: [
          { ru: "Опишите ситуацию: concesión simple (+ sustantivo) y compuesta (+ cláusula con aunque).", es: "Describe la situación: concesión simple y compuesta con «aunque».", en: "Describe the situation: simple and complex concession with «although»." },
          { ru: "Simple (несмотря на + В.4): «Несмотря на опасность, альпинисты поднимаются на вершины» (a pesar del peligro).", es: "Simple: «A pesar del peligro, los alpinistas suben a las cumbres».", en: "Simple: «Despite the danger, climbers ascend»." },
          { ru: "Compuesta (несмотря на то что): «Несмотря на то что учёные создают лекарства, от СПИДа не найдено» (a pesar de que crean medicinas).", es: "Compuesta: «A pesar de que los científicos crean medicinas, no hay cura del SIDA».", en: "Complex: «Despite scientists creating medicines, no AIDS cure»." },
          { ru: "Aunque (хотя + indicativo): «Хотя спортсмен выступал хорошо, он получил низкую оценку» (aunque actuó bien, recibió nota baja — siempre indicativo).", es: "Aunque: «Aunque el deportista actuó bien, recibió nota baja» (siempre indicativo).", en: "Although: «Although the athlete performed well, he got a low score»." },
          { ru: "→ Несмотря на опасность, поднимаются (simple); несмотря на то что создают, не найдено (compuesta); хотя выступал хорошо, получил низкую оценку (хотя + indic.). Síntesis ТРКИ-2: los tres sistemas (causal-consecutivo + final + concesivo) en sus dos niveles, con las cuatro trampas controladas, cierran el B2.", es: "→ A pesar del peligro suben (simple); a pesar de que crean medicinas no hay cura (compuesta); aunque actuó bien recibió nota baja (хотя + indic.). Síntesis ТРКИ-2: los tres sistemas con cuatro trampas cierran el B2.", en: "→ Despite the danger they ascend (simple); despite scientists creating medicines no cure (complex); although he performed well he got a low score (хотя + ind.). TRKI-2 synthesis: the three systems with four traps close B2." },
        ],
        coloredExample: [
          { role: "connector", ru: "Хотя", gloss: { es: "aunque (conjunción concesiva)", en: "although (concessive)" } },
          { role: "verb", ru: "выступал", gloss: { es: "actuaba (INDICATIVO pasado, НСВ)", en: "performed (INDICATIVE)" } },
          { role: "noun", ru: "спортсмен", gloss: { es: "el deportista (sujeto)", en: "the athlete (subject)" } },
          { role: "verb", ru: "получил", gloss: { es: "recibió (principal, СВ)", en: "received (main)" } },
          { role: "adj", ru: "низкую", gloss: { es: "baja (В.4, con «оценку»)", en: "low (acc.)" } },
        ],
        coloredExampleGloss: { es: "Aunque el deportista actuaba bien, recibió una nota baja.", en: "Although the athlete performed well, he received a low score." },
      },
    ],
  },

  // ---------- 4. EJERCICIOS (bloques temáticos mixtos) ----------
  exercises: {
    themes: [
      {
        id: "ex-cause",
        title: { es: "Причина: благодаря+Д. / из-за+Р. / потому что / так как (polaridad + posición)", en: "Cause: polarity + position" },
        desc: { es: "благодаря+Д.(+), из-за+Р.(−), в результате+Р., от+Р.; потому что (DESPUÉS), так как (ANTES/DESPUÉS).", en: "благодаря+dat(+), из-за+gen(−); потому что (AFTER), так как (BEFORE/AFTER)." },
        items: [
          {
            kind: "choice", id: "ex-ca-c1",
            context: { es: "Completa: «La salud se fortalece gracias a hacer deporte».", en: "Complete: 'Health gets stronger thanks to doing sports'." },
            sentenceRu: "Здоровье укрепляется ___ занятиям спортом.",
            sentence: { es: "La salud se fortalece ___ hacer deporte.", en: "Health strengthens ___ sports." },
            options: ["благодаря", "из-за", "в результате", "от"],
            answer: "благодаря",
            explanation: { es: "«благодаря + Д.(3)» = gracias a (POSITIVO): «благодаря занятиям спортом». Rige dativo.", en: "«благодаря + dative» = thanks to (POSITIVE)." },
          },
          {
            kind: "choice", id: "ex-ca-c2",
            context: { es: "Completa: «Por el mal tiempo no salimos a pasear».", en: "Complete: 'Because of the bad weather we did not go for a walk'." },
            sentenceRu: "___ плохой погоды мы не пошли гулять.",
            sentence: { es: "___ del mal tiempo no salimos.", en: "___ bad weather we didn't go out." },
            options: ["из-за", "благодаря", "в результате", "от"],
            answer: "из-за",
            explanation: { es: "«из-за + Р.(2)» = a causa de (NEGATIVO): «из-за плохой погоды». Rige genitivo.", en: "«из-за + genitive» = because of (NEGATIVE)." },
          },
          {
            kind: "fill", id: "ex-ca-f1",
            ruTemplate: "___ смех положительно влияет на здоровье, людям нужно больше смеяться. (ya que)",
            answer: "Так как",
            hint: { es: "«так как» puede ir ANTES; «потому что» SOLO DESPUÉS. Para empezar → «так как».", en: "«так как» can start; «потому что» only after." },
            options: ["Так как", "Потому что", "Благодаря", "Поэтому"],
          },
          {
            kind: "fill", id: "ex-ca-f2",
            ruTemplate: "Каждый человек должен заботиться о здоровье, ___ здоровье — это жизнь. (porque)",
            answer: "потому что",
            hint: { es: "«потому что» = porque (DESPUÉS, neutral): «должен заботиться, потому что здоровье — это жизнь».", en: "«потому что» = because (AFTER)." },
            options: ["потому что", "поэтому", "хотя", "несмотря на то что"],
          },
          {
            kind: "choice", id: "ex-ca-c3",
            context: { es: "Completa: «reír de alegría».", en: "Complete: 'to laugh with joy'." },
            sentenceRu: "смеяться ___ радости.",
            sentence: { es: "reír ___ alegría.", en: "laugh ___ joy." },
            options: ["от", "из-за", "благодаря", "в результате"],
            answer: "от",
            explanation: { es: "«от + Р.(2)» = de (causa de emoción): «смеяться от радости». Especial para emociones y muerte.", en: "«от + genitive» = of (emotion cause)." },
          },
          {
            kind: "error", id: "ex-ca-e1",
            sentenceRu: "Благодаря болезни учёный не смог приехать на конференцию. (a causa de una enfermedad)",
            errorWord: "Благодаря",
            fixWord: "Из-за",
            explanation: { es: "El resultado es MALO (no pudo venir) → «из-за + Р.» (negativo). «благодаря» es positivo y sonaría irónico («*gracias a la enfermedad»).", en: "Bad result → «из-за» (negative). «благодаря» is positive." },
          },
          {
            kind: "translate", id: "ex-ca-t1",
            es: "Gracias a hacer deporte la salud se fortalece; a causa del mal tiempo no salimos; ya que la risa influye en la salud, hay que reír más.",
            answer: "Благодаря занятиям спортом здоровье укрепляется; из-за плохой погоды мы не пошли гулять; так как смех положительно влияет на здоровье, людям нужно больше смеяться.",
            accept: ["благодаря занятиям спортом здоровье укрепляется; из-за плохой погоды мы не пошли гулять; так как смех положительно влияет на здоровье, людям нужно больше смеяться"],
            hint: { es: "благодаря+Д. (+) / из-за+Р. (−) / так как (al inicio, ya que).", en: "благодаря+dat / из-за+gen / так как." },
          },
        ],
      },
      {
        id: "ex-consequence",
        title: { es: "Следствие: поэтому / в результате чего / так что (DESPUÉS)", en: "Consequence: AFTER only" },
        desc: { es: "поэтому (DESPUÉS), в результате чего (formal), так что; distinción потому что (causa) vs поэтому (consec.).", en: "поэтому (AFTER), в результате чего, так что; потому что vs поэтому." },
        items: [
          {
            kind: "choice", id: "ex-cq-c1",
            context: { es: "Completa: «El científico quería conocer los secretos de la medicina, por eso fue al Tíbet».", en: "Complete: 'The scientist wanted to learn the secrets of medicine, so he went to Tibet'." },
            sentenceRu: "Учёный хотел узнать секреты медицины, ___ отправился на Тибет.",
            sentence: { es: "El científico quería conocer los secretos, ___ fue al Tíbet.", en: "The scientist wanted to learn secrets, ___ went to Tibet." },
            options: ["поэтому", "потому что", "так как", "несмотря на"],
            answer: "поэтому",
            explanation: { es: "«поэтому» = por eso (CONSECUENCIA, DESPUÉS): «хотел узнать, поэтому отправился». La causa va primero.", en: "«поэтому» = so (consequence, after)." },
          },
          {
            kind: "choice", id: "ex-cq-c2",
            context: { es: "Dos frases con los mismos verbos: elige el par de conectivos.", en: "Two sentences with the same verbs: choose the pair of connectives." },
            sentenceRu: "«Выступил хорошо, ___ тренировался» vs «Тренировался, ___ выступил хорошо».",
            sentence: { es: "«actuó bien ___ entrenó» vs «entrenó, ___ actuó bien».", en: "«performed well ___ trained» vs «trained, ___ performed well»." },
            options: ["потому что / поэтому", "поэтому / потому что", "так как / поэтому", "потому что / так как"],
            answer: "потому что / поэтому",
            explanation: { es: "«потому что» = porque (CAUSA después); «поэтому» = por tanto (CONSECUENCIA después). Misma info, dirección opuesta.", en: "«потому что» = cause; «поэтому» = consequence." },
          },
          {
            kind: "fill", id: "ex-cq-f1",
            ruTemplate: "Компьютер сломался, ___ была потеряна информация. (como resultado de lo cual)",
            answer: "в результате чего",
            hint: { es: "«в результате чего» = como resultado de lo cual (formal): «компьютер сломался, в результате чего потеряна информация».", en: "«в результате чего» = as a result of which (formal)." },
            options: ["в результате чего", "поэтому", "потому что", "так как"],
          },
          {
            kind: "fill", id: "ex-cq-f2",
            ruTemplate: "Был сильный ветер, ___ самолёт не смог прилететь. (de modo que)",
            answer: "так что",
            hint: { es: "«так что» = de modo que / así que: «был сильный ветер, так что самолёт не прилетел».", en: "«так что» = so that." },
            options: ["так что", "потому что", "хотя", "если"],
          },
          {
            kind: "choice", id: "ex-cq-c3",
            context: { es: "Completa: «Los jueces le pusieron notas bajas, como resultado de lo cual no recibió la medalla».", en: "Complete: 'The judges gave him low scores, as a result of which he did not receive the medal'." },
            sentenceRu: "Судьи поставили низкие оценки, ___ он не получил золотой медали.",
            sentence: { es: "Los jueces le pusieron notas bajas, ___ no recibió medalla.", en: "Judges gave low scores, ___ he got no medal." },
            options: ["в результате чего", "благодаря чему", "из-за того что", "несмотря на то что"],
            answer: "в результате чего",
            explanation: { es: "«в результате чего» = como resultado de lo cual (formal): «поставили оценки, в результате чего не получил медали».", en: "«в результате чего» = as a result of which (formal)." },
          },
          {
            kind: "error", id: "ex-cq-e1",
            sentenceRu: "Поэтому хотел узнать секреты, учёный отправился на Тибет. (el científico quería conocer, por eso fue al Tíbet)",
            errorWord: "Поэтому хотел",
            fixWord: "хотел узнать, поэтому",
            explanation: { es: "«поэтому» SOLO puede ir DESPUÉS de la principal (causa → consecuencia). Orden: «хотел узнать (causa), поэтому отправился (consec.)».", en: "«поэтому» only AFTER main. Order: cause, поэтому consequence." },
          },
          {
            kind: "translate", id: "ex-cq-t1",
            es: "El científico quería conocer los secretos, por eso fue al Tíbet; el ordenador se rompió, como resultado se perdió la información.",
            answer: "Учёный хотел узнать секреты медицины, поэтому отправился на Тибет; компьютер сломался, в результате чего была потеряна информация.",
            accept: ["учёный хотел узнать секреты медицины, поэтому отправился на тибет; компьютер сломался, в результате чего была потеряна информация"],
            hint: { es: "поэтому (consec., DESPUÉS) + в результате чего (formal).", en: "поэтому + в результате чего." },
          },
        ],
      },
      {
        id: "ex-purpose",
        title: { es: "Цель: чтобы + инф. (mismo suj.) / чтобы + pasado -л (suj. dist.) + для того чтобы", en: "Purpose: subject rule in чтобы" },
        desc: { es: "чтобы + инф. (mismo suj.); чтобы + pasado -л (suj. dist. = subjuntivo); для/ради/с целью + Р.", en: "чтобы + inf. (same); чтобы + past (diff.); для/ради/с целью + gen." },
        items: [
          {
            kind: "choice", id: "ex-pu-c1",
            context: { es: "Completa: «Iré sin falta de excursión para ver esta ciudad tan bonita».", en: "Complete: 'I will certainly go on an excursion to see this beautiful city'." },
            sentenceRu: "Я обязательно поеду на экскурсию, ___ увидеть этот прекрасный город.",
            sentence: { es: "Yo iré de excursión ___ ver esta hermosa ciudad.", en: "I'll go on the excursion ___ see this beautiful city." },
            options: ["чтобы", "что", "поэтому", "потому что"],
            answer: "чтобы",
            explanation: { es: "Mismo sujeto «я» → «чтобы + INFINITIVO»: «чтобы увидеть». El sujeto de «поеду» y «увидеть» es «я».", en: "Same subject → «чтобы + infinitive»." },
          },
          {
            kind: "choice", id: "ex-pu-c2",
            context: { es: "Completa: «El médico dijo que yo tomara la medicina cada día».", en: "Complete: 'The doctor said that I should take the medicine every day'." },
            sentenceRu: "Врач сказал, ___ я ___ лекарство каждый день.",
            sentence: { es: "El médico dijo que yo ___ la medicina cada día.", en: "The doctor said I ___ the medicine every day." },
            options: ["чтобы / принимал", "чтобы / принимать", "чтобы / принимаю", "поэтому / принимал"],
            answer: "чтобы / принимал",
            explanation: { es: "Sujetos distintos «врач» y «я» → «чтобы + PASADO -л»: «чтобы я принимал» (pasado-subjuntivo = que yo tome).", en: "Different subjects → «чтобы + past -л» (subjunctive)." },
          },
          {
            kind: "fill", id: "ex-pu-f1",
            ruTemplate: "Его послали учиться в Россию, ___ он стал переводчиком. (para que se hiciera)",
            answer: "чтобы",
            hint: { es: "«для того чтобы + pasado» (suj. dist.): «для того чтобы он стал» (para que se hiciera). Variante reforzada de «чтобы».", en: "«для того чтобы + past» (diff. subj.)." },
            options: ["чтобы", "поэтому", "несмотря на", "потому что"],
          },
          {
            kind: "fill", id: "ex-pu-f2",
            ruTemplate: "Он собрал вещи ___ путешествия. (para el viaje)",
            answer: "для",
            hint: { es: "«для + Р.(2)» = para (oración simple): «для путешествия» (para el viaje). Sin conjunción, con sustantivo.", en: "«для + genitive» = for (simple sentence)." },
            options: ["для", "чтобы", "из-за", "благодаря"],
          },
          {
            kind: "choice", id: "ex-pu-c3",
            context: { es: "Completa: «El viajero lleva un magnetófono para escuchar música».", en: "Complete: 'The traveller takes a tape recorder to listen to music'." },
            sentenceRu: "Путешественник берёт магнитофон, для того чтобы ___ музыку.",
            sentence: { es: "El viajero lleva un magnetófono para ___ música.", en: "The traveler takes a recorder to ___ music." },
            options: ["слушать", "слушал", "слушает", "послушал"],
            answer: "слушать",
            explanation: { es: "Mismo sujeto «путешественник» → «для того чтобы + INFINITIVO»: «слушать». No pasado (sería suj. dist.).", en: "Same subject → «для того чтобы + infinitive»." },
          },
          {
            kind: "error", id: "ex-pu-e1",
            sentenceRu: "Врач сказал, чтобы я принимать лекарство каждый день. (el médico dijo que yo tomara)",
            errorWord: "принимать",
            fixWord: "принимал",
            explanation: { es: "Sujetos distintos «врач» y «я» → «чтобы + PASADO -л»: «чтобы я принимал» (pasado-subjuntivo). No infinitivo (sería mismo sujeto).", en: "Different subjects → past -л, not infinitive." },
          },
          {
            kind: "translate", id: "ex-pu-t1",
            es: "Iré de excursión para ver la ciudad; el médico dijo que yo tomara la medicina cada día; lo enviaron a Rusia para que se hiciera traductor.",
            answer: "Я поеду на экскурсию, чтобы увидеть город; врач сказал, чтобы я принимал лекарство каждый день; его послали в Россию, для того чтобы он стал переводчиком.",
            accept: ["я поеду на экскурсию, чтобы увидеть город; врач сказал, чтобы я принимал лекарство каждый день; его послали в россию, для того чтобы он стал переводчиком"],
            hint: { es: "чтобы + инф. (mismo) / чтобы + pasado (dist.) / для того чтобы + pasado (dist.).", en: "чтобы + inf. / чтобы + past / для того чтобы + past." },
          },
        ],
      },
      {
        id: "ex-concessive",
        title: { es: "Уступка: несмотря на + В. (simple) / несмотря на то что / хотя (compuesta, ind.)", en: "Concession: несмотря на / хотя" },
        desc: { es: "несмотря на+В. (simple); несмотря на то что / хотя (compuesta); хотя SIEMPRE indicativo.", en: "несмотря на+acc (simple); несмотря на то что / хотя (complex); хотя always indicative." },
        items: [
          {
            kind: "choice", id: "ex-co-c1",
            context: { es: "Completa: «A pesar del peligro, los alpinistas suben a las cumbres».", en: "Complete: 'Despite the danger, climbers ascend the peaks'." },
            sentenceRu: "___ опасность, альпинисты поднимаются на вершины.",
            sentence: { es: "___ el peligro, los alpinistas suben a las cumbres.", en: "___ the danger, climbers ascend." },
            options: ["несмотря на", "хотя", "потому что", "благодаря"],
            answer: "несмотря на",
            explanation: { es: "«несмотря на + В.(4)» = a pesar de (simple, + sustantivo): «несмотря на опасность».", en: "«несмотря на + accusative» = despite (simple, + noun)." },
          },
          {
            kind: "choice", id: "ex-co-c2",
            context: { es: "Completa: «Aunque el deportista actuó bien, recibió una nota muy baja».", en: "Complete: 'Although the athlete performed well, he got a very low score'." },
            sentenceRu: "___ спортсмен выступал хорошо, он получил очень низкую оценку.",
            sentence: { es: "___ el deportista actuó bien, recibió una nota muy baja.", en: "___ the athlete performed well, he got a very low score." },
            options: ["хотя", "несмотря на", "поэтому", "так как"],
            answer: "хотя",
            explanation: { es: "«хотя + indicativo» = aunque (compuesta): «хотя выступал хорошо, получил низкую оценку».", en: "«хотя + indicative» = although (complex)." },
          },
          {
            kind: "fill", id: "ex-co-f1",
            ruTemplate: "___ то что учёные создают много лекарств, лекарство от СПИДа ещё не найдено. (a pesar de que)",
            answer: "Несмотря на",
            hint: { es: "«несмотря на то что + cláusula» = a pesar de que (compuesta): «несмотря на то что учёные создают, не найдено».", en: "«несмотря на то что + clause» = despite the fact that." },
            options: ["Несмотря на", "Хотя", "Потому что", "Благодаря"],
          },
          {
            kind: "fill", id: "ex-co-f2",
            ruTemplate: "Путешественник продолжил путь, ___ жизнью. (arriesgando la vida)",
            answer: "рискуя",
            hint: { es: "Деепр. НСВ concesivo: «рискуя жизнью» = a pesar de arriesgar la vida (= несмотря на то что рисковал).", en: "Concessive gerund: «рискуя» = despite risking." },
            options: ["рискуя", "рисковал", "рискуешь", "рискнул"],
          },
          {
            kind: "choice", id: "ex-co-c3",
            context: { es: "¿En qué modo va el verbo después de «хотя»?", en: "In which mood does the verb go after «хотя»?" },
            sentenceRu: "В конструкции «хотя идёт дождь» el verbo va en ___.",
            sentence: { es: "En «хотя идёт дождь» el verbo va en ___.", en: "In «хотя идёт дождь» the verb is in ___." },
            options: ["indicativo", "subjuntivo", "condicional", "imperativo"],
            answer: "indicativo",
            explanation: { es: "«хотя» SIEMPRE va con INDICATIVO. El ruso NO distingue modo después de «хотя» (no hay «aunque llueva» subjuntivo).", en: "«хотя» ALWAYS indicative." },
          },
          {
            kind: "error", id: "ex-co-e1",
            sentenceRu: "Несмотря на то опасность, альпинисты поднимаются на вершины. (a pesar del peligro, simple)",
            errorWord: "на то",
            fixWord: "на",
            explanation: { es: "En oración simple con sustantivo → «несмотря на + В.» (sin «то что»): «несмотря на опасность». «то что» se usa solo en la compuesta con cláusula.", en: "Simple + noun → «несмотря на + accusative» (no «то что»)." },
          },
          {
            kind: "translate", id: "ex-co-t1",
            es: "A pesar del peligro, los alpinistas suben; a pesar de que los científicos crean medicinas, no hay cura del SIDA; aunque el deportista actuó bien, recibió nota baja.",
            answer: "Несмотря на опасность, альпинисты поднимаются на вершины; несмотря на то что учёные создают много лекарств, лекарство от СПИДа ещё не найдено; хотя спортсмен выступал хорошо, он получил очень низкую оценку.",
            accept: ["несмотря на опасность, альпинисты поднимаются на вершины; несмотря на то что учёные создают много лекарств, лекарство от спида ещё не найдено; хотя спортсмен выступал хорошо, он получил очень низкую оценку"],
            hint: { es: "несмотря на+В. (simple) / несмотря на то что (comp.) / хотя (comp., ind.).", en: "несмотря на+acc / несмотря на то что / хотя." },
          },
        ],
      },
      {
        id: "ex-trki2-synthesis",
        title: { es: "Síntesis ТРКИ-2: los tres sistemas interoracionales del B2 (cierre)", en: "TRKI-2 synthesis: three systems" },
        desc: { es: "Síntesis causal-consecutivo + final + concesivo; cuatro trampas del ТРКИ-2.", en: "Causal-consecutive + purpose + concessive; four TRKI-2 traps." },
        items: [
          {
            kind: "choice", id: "ex-tr-c1",
            context: { es: "Completa: «El deportista logró buenos resultados gracias a su entrenador».", en: "Complete: 'The athlete achieved good results thanks to his coach'." },
            sentenceRu: "Спортсмен добился результатов ___ своему тренеру.",
            sentence: { es: "El deportista logró resultados ___ su entrenador.", en: "The athlete achieved results ___ his coach." },
            options: ["благодаря", "из-за", "в результате", "от"],
            answer: "благодаря",
            explanation: { es: "«благодаря + Д.(3)» = gracias a (POSITIVO): «благодаря тренеру». Rige dativo. Buen resultado → благодаря.", en: "«благодаря + dative» = thanks to (POSITIVE)." },
          },
          {
            kind: "choice", id: "ex-tr-c2",
            context: { es: "Completa: «Lo enviaron a Rusia para que se hiciera traductor».", en: "Complete: 'He was sent to Russia to become a translator'." },
            sentenceRu: "Его послали в Россию, для того чтобы он ___ переводчиком.",
            sentence: { es: "Lo enviaron a Rusia para que se ___ traductor.", en: "He was sent to Russia so he'd ___ a translator." },
            options: ["стал", "стать", "становится", "станет"],
            answer: "стал",
            explanation: { es: "Sujetos distintos → «чтобы + PASADO -л»: «чтобы он стал» (pasado-subjuntivo = para que se hiciera).", en: "Different subjects → past -л." },
          },
          {
            kind: "fill", id: "ex-tr-f1",
            ruTemplate: "___ спортсмен выступал хорошо, он получил очень низкую оценку. (aunque)",
            answer: "Хотя",
            hint: { es: "«хотя + indicativo» = aunque (siempre indicativo): «хотя выступал хорошо, получил низкую оценку».", en: "«хотя + indicative» = although." },
            options: ["Хотя", "Несмотря на", "Потому что", "Поэтому"],
          },
          {
            kind: "fill", id: "ex-tr-f2",
            ruTemplate: "Учёный хотел узнать секреты медицины, ___ отправился на Тибет. (por eso)",
            answer: "поэтому",
            hint: { es: "«поэтому» = por eso (CONSECUENCIA, DESPUÉS): «хотел узнать, поэтому отправился».", en: "«поэтому» = so (consequence)." },
            options: ["поэтому", "потому что", "так как", "хотя"],
          },
          {
            kind: "choice", id: "ex-tr-c3",
            context: { es: "Completa: «Como el deportista entrenó mucho, actuó bien».", en: "Complete: 'Since the athlete trained a lot, he performed well'." },
            sentenceRu: "___ спортсмен много тренировался, он хорошо выступил.",
            sentence: { es: "___ el deportista entrenó mucho, actuó bien.", en: "___ the athlete trained a lot, he performed well." },
            options: ["Так как", "Потому что", "Поэтому", "Несмотря на"],
            answer: "Так как",
            explanation: { es: "Para empezar con causa → «так как» (ANTES); «потому что» SOLO DESPUÉS.", en: "To start with cause → «так как»." },
          },
          {
            kind: "error", id: "ex-tr-e1",
            sentenceRu: "Хотя спортсмен выступал хорошо, он получил низкую оценку, но не очень низкую. (redundancia: aunque + но)",
            errorWord: ", но не очень низкую",
            fixWord: "",
            explanation: { es: "Con «хотя» (aunque) no se añade «но» (pero) en la principal: «хотя выступал хорошо, получил низкую оценку». La concesión ya implica el contraste; «но» es redundante.", en: "With «хотя» don't add «но»; the concession already implies contrast." },
          },
          {
            kind: "translate", id: "ex-tr-t1",
            es: "Gracias a hacer deporte la salud se fortalece; ya que la risa influye en la salud, hay que reír más; el científico fue al Tíbet, por eso conoció los secretos.",
            answer: "Благодаря занятиям спортом здоровье укрепляется; так как смех положительно влияет на здоровье, людям нужно больше смеяться; учёный отправился на Тибет, поэтому узнал секреты медицины.",
            accept: ["благодаря занятиям спортом здоровье укрепляется; так как смех положительно влияет на здоровье, людям нужно больше смеяться; учёный отправился на тибет, поэтому узнал секреты медицины"],
            hint: { es: "благодаря+Д. / так как (inicio) / поэтому (consec., después) — tres sistemas ТРКИ-2.", en: "благодаря+dat / так как / поэтому." },
          },
        ],
      },
    ],
  },

  // ---------- 5. LESSON TEST (35 preguntas, respuesta libre por teclado) ----------
  lessonTest: {
    title: { es: "Test Урок 9 · Дорога в Россию 3 (сертификационный B2 / ТРКИ-2)", en: "Lesson 9 Test · Дорога в Россию 3 (certification B2 / TRKI-2)" },
    desc: {
      es: "35 preguntas de respuesta libre (teclado), ordenadas por dificultad. Modo focus: el resto del contenido se nubla. Al final, diagnóstico con puntaje y áreas a reforzar. CIERRA el Libro 3 y el nível B2.",
      en: "35 free-answer questions (keyboard), ordered by difficulty. Focus mode. At the end, a diagnosis with a score and areas to reinforce. CLOSES Book 3 and B2.",
    },
    questions: [
      // ═══════ 1‑12 · FÁCIL (preposiciones causales, conjunciones básicas) ═══════
      { id: "t1", difficulty: "easy", category: "prep",
        prompt: { es: "Preposición causal POSITIVA «gracias a» (+ Д.3): «___ занятиям спортом здоровье укрепляется».", en: "POSITIVE cause preposition (+ dat.3): «___ занятиям спортом здоровье укрепляется»." },
        answer: "благодаря",
        trap: { es: "«благодаря + Д.(3)» = gracias a (POSITIVO). «из-за + Р.(2)» = a causa de (NEGATIVO).", en: "«благодаря + dative» = thanks to (POSITIVE)." } },
      { id: "t2", difficulty: "easy", category: "prep",
        prompt: { es: "Preposición causal NEGATIVA «a causa de» (+ Р.2): «___ плохой погоды не пошли гулять».", en: "NEGATIVE cause preposition (+ gen.2): «___ плохой погоды не пошли гулять»." },
        answer: "из-за",
        trap: { es: "«из-за + Р.(2)» = a causa de (NEGATIVO). «благодаря» sería positivo.", en: "«из-за + genitive» = because of (NEGATIVE)." } },
      { id: "t3", difficulty: "easy", category: "subord",
        prompt: { es: "Conjunción «porque» (SOLO DESPUÉS): «должен заботиться, ___ здоровье — это жизнь».", en: "Conjunction «because» (AFTER only): «должен заботиться, ___ здоровье — это жизнь»." },
        answer: "потому что",
        trap: { es: "«потому что» solo DESPUÉS; no puede empezar la frase (usar «так как»).", en: "«потому что» only after." } },
      { id: "t4", difficulty: "easy", category: "connector",
        prompt: { es: "Consecuencia «por eso» (DESPUÉS): «хотел узнать секреты, ___ отправился на Тибет».", en: "Consequence «so» (AFTER): «хотел узнать секреты, ___ отправился на Тибет»." },
        answer: "поэтому",
        trap: { es: "«поэтому» = por eso (CONSECUENCIA, DESPUÉS). «потому что» sería causa.", en: "«поэтому» = so (consequence)." } },
      { id: "t5", difficulty: "easy", category: "subord",
        prompt: { es: "Conjunción «ya que» (ANTES/DESPUÉS): «___ смех влияет на здоровье, нужно смеяться».", en: "Conjunction «since» (BEFORE/AFTER): «___ смех влияет на здоровье, нужно смеяться»." },
        answer: "так как",
        trap: { es: "«так как» puede ANTES o DESPUÉS; «потому что» solo DESPUÉS.", en: "«так как» before or after." } },
      { id: "t6", difficulty: "easy", category: "subord",
        prompt: { es: "Conjunción final «para» (mismo suj. + inf.): «я поеду, ___ увидеть город».", en: "Purpose conjunction (same subj. + inf.): «я поеду, ___ увидеть город»." },
        answer: "чтобы",
        trap: { es: "«чтобы + инф.» cuando mismo sujeto; «чтобы + pasado -л» cuando distintos.", en: "«чтобы + inf.» same subject." } },
      { id: "t7", difficulty: "easy", category: "subord",
        prompt: { es: "Conjunción final «para que» (suj. dist. + pasado): «врач сказал, ___ я принимал лекарство».", en: "Purpose conjunction (diff. subj. + past): «врач сказал, ___ я принимал лекарство»." },
        answer: "чтобы",
        trap: { es: "«чтобы + pasado -л» cuando sujetos distintos (pasado=subjuntivo).", en: "«чтобы + past» different subjects." } },
      { id: "t8", difficulty: "easy", category: "prep",
        prompt: { es: "Preposición concesiva «a pesar de» (+ В.4): «___ опасность, альпинисты поднимаются».", en: "Concessive preposition (+ acc.4): «___ опасность, альпинисты поднимаются»." },
        answer: "несмотря на",
        trap: { es: "«несмотря на + В.(4)» = a pesar de (simple, + sustantivo). «несмотря на то что» + cláusula.", en: "«несмотря на + accusative» = despite." } },
      { id: "t9", difficulty: "easy", category: "subord",
        prompt: { es: "Conjunción concesiva «aunque» (indicativo): «___ спортсмен выступал хорошо, получил низкую оценку».", en: "Concessive conjunction «although» (indicative): «___ спортсмен выступал хорошо, получил низкую оценку»." },
        answer: "хотя",
        trap: { es: "«хотя» SIEMPRE indicativo; el ruso no usa subjuntivo después de «хотя».", en: "«хотя» always indicative." } },
      { id: "t10", difficulty: "easy", category: "prep",
        prompt: { es: "Preposición final «para» (+ Р.2, or. simple): «___ путешествия» (para el viaje).", en: "Purpose preposition (+ gen.2, simple sentence): «___ путешествия» (for the trip)." },
        answer: "для",
        trap: { es: "«для + Р.(2)» = para (simple, + sustantivo). «чтобы» introduciría cláusula.", en: "«для + genitive» = for." } },
      { id: "t11", difficulty: "easy", category: "prep",
        prompt: { es: "Causa de emoción «de» (+ Р.2): «смеяться ___ радости» (reír de alegría).", en: "Emotion cause «of» (+ gen.2): «смеяться ___ радости» (to laugh with joy)." },
        answer: "от",
        trap: { es: "«от + Р.(2)» = de (emoción/muerte): «от радости, от горя, от болезни».", en: "«от + genitive» = of (emotion/death)." } },
      { id: "t12", difficulty: "easy", category: "prep",
        prompt: { es: "Causa neutral «como resultado de» (+ Р.2): «___ экспериментов доказано».", en: "Neutral cause (+ gen.2): «___ экспериментов доказано»." },
        answer: "в результате",
        trap: { es: "«в результате + Р.(2)» = como resultado de (NEUTRAL). «благодаря»(+), «из-за»(−).", en: "«в результате + genitive» = as a result of." } },

      // ═══════ 13‑24 · MEDIO (polaridad, posición, sujeto, modo, caso) ═══════
      { id: "t13", difficulty: "medium", category: "prep",
        prompt: { es: "Polaridad: «gracias a hacer deporte» (positivo) →", en: "Polarity: «thanks to sports» →" },
        answer: "благодаря",
        trap: { es: "Buen resultado → «благодаря + Д.» (positivo). Rige dativo.", en: "Good result → «благодаря + dative»" } },
      { id: "t14", difficulty: "medium", category: "prep",
        prompt: { es: "Polaridad: «a causa del mal tiempo» (negativo) →", en: "Polarity: «because of bad weather» →" },
        answer: "из-за",
        trap: { es: "Mal resultado → «из-за + Р.» (negativo). Rige genitivo.", en: "Bad result → «из-за + genitive»" } },
      { id: "t15", difficulty: "medium", category: "subord",
        prompt: { es: "Posición: «ya que entrenó, actuó bien» (al inicio) →", en: "Position: starting with cause →" },
        answer: "так как",
        trap: { es: "Para empezar con causa → «так как» (ANTES). «потому что» SOLO DESPUÉS.", en: "To start → «так как»." } },
      { id: "t16", difficulty: "medium", category: "subord",
        prompt: { es: "Posición: ¿puede «потому что» empezar una frase? →", en: "Can «потому что» start a sentence?" },
        answer: "нет, только после",
        trap: { es: "«потому что» SOLO DESPUÉS; no puede empezar (usar «так как» para empezar).", en: "«потому что» only after." } },
      { id: "t17", difficulty: "medium", category: "connector",
        prompt: { es: "Consecuencia: «entrenó, por eso actuó bien» →", en: "Consequence →" },
        answer: "поэтому",
        trap: { es: "«поэтому» = por eso (CONSECUENCIA, DESPUÉS). «потому что» = causa.", en: "«поэтому» = so (consequence)." } },
      { id: "t18", difficulty: "medium", category: "subord",
        prompt: { es: "Distinción: «actuó bien PORQUE entrenó» / «entrenó, POR TANTO actuó bien» →", en: "Distinction: because / so →" },
        answer: "потому что / поэтому",
        trap: { es: "«потому что» = causa (después); «поэтому» = consecuencia (después). Misma info, dirección opuesta.", en: "«потому что» / «поэтому»." } },
      { id: "t19", difficulty: "medium", category: "subord",
        prompt: { es: "Sujeto en чтобы (mismo suj.): «yo iré para ___ la ciudad» → infinitivo (ver, perfectivo).", en: "Subject in чтобы (same subject): «I will go to ___ the city» → infinitive (see, perfective)." },
        answer: "увидеть",
        trap: { es: "Mismo sujeto → «чтобы + INFINITIVO»: «чтобы увидеть». No pasado (sería suj. dist.).", en: "Same subject → infinitive." } },
      { id: "t20", difficulty: "medium", category: "subord",
        prompt: { es: "Sujeto en чтобы (suj. dist.): «врач сказал, чтобы я ___ лекарство» → pasado принимать.", en: "Subject in чтобы (different subjects): «врач сказал, чтобы я ___ лекарство» → past принимать." },
        answer: "принимал",
        trap: { es: "Sujetos distintos → «чтобы + PASADO -л»: «принимал» (pasado-subjuntivo).", en: "Different subjects → past -л." } },
      { id: "t21", difficulty: "medium", category: "subord",
        prompt: { es: "Modo después de «хотя»: «aunque llueve/lloverá» → el verbo va en ___.", en: "Mood after «хотя»: «although it rains / will rain» → the verb goes in ___." },
        answer: "indicativo (siempre)",
        trap: { es: "«хотя» SIEMPRE indicativo; el ruso no distingue modo (no hay «aunque llueva» subj.).", en: "«хотя» always indicative." },
      accept: ["indicativo", "indicative"]
      },
      { id: "t22", difficulty: "medium", category: "prep",
        prompt: { es: "Caso de «несмотря на»: «несмотря на ___» (a pesar del peligro, В.4).", en: "Case of «несмотря на»: «несмотря на ___» (despite the danger)." },
        answer: "опасность",
        trap: { es: "«несмотря на + В.(4)»: «несмотря на опасность» (acusativo). No genitivo.", en: "«несмотря на + accusative»" } },
      { id: "t23", difficulty: "medium", category: "subord",
        prompt: { es: "Para que + suj. dist.: «послали, для того чтобы он ___ переводчиком» → pasado стать.", en: "«so that» + different subjects: «послали, для того чтобы он ___ переводчиком» → past стать." },
        answer: "стал",
        trap: { es: "Sujetos distintos → «для того чтобы + pasado -л»: «он стал» (para que se hiciera).", en: "Different subjects → past -л." } },
      { id: "t24", difficulty: "medium", category: "connector",
        prompt: { es: "Consecuencia formal: «компьютер сломался, ___ потеряна информация» →", en: "Formal consequence: «компьютер сломался, ___ потеряна информация» →" },
        answer: "в результате чего",
        trap: { es: "«в результате чего» = como resultado de lo cual (formal). «поэтому» es neutral.", en: "«в результате чего» = as a result of which." } },

      // ═══════ 25‑35 · DIFÍCIL (trampas ТРКИ-2, síntesis, estructuras completas) ═══════
      { id: "t25", difficulty: "hard", category: "prep",
        prompt: { es: "Polaridad: «*___ болезни не смог приехать» (a causa de una enfermedad, negativo) →", en: "Polarity: «*___ болезни не смог приехать» (because of an illness, negative result) →" },
        answer: "из-за",
        trap: { es: "Mal resultado → «из-за + Р.» (negativo). «*благодаря болезни» sería irónico/incorrecto.", en: "Bad result → «из-за»." } },
      { id: "t26", difficulty: "hard", category: "subord",
        prompt: { es: "Conector para empezar la frase con la causa: usar ___ (no «потому что») →", en: "Connector to open the sentence with the cause: use ___ (not «потому что») →" },
        answer: "так как",
        trap: { es: "«так как» puede ANTES; «потому что» SOLO DESPUÉS. Para empezar → «так как».", en: "«так как» to start." } },
      { id: "t27", difficulty: "hard", category: "subord",
        prompt: { es: "Sujeto distinto en la subordinada: «врач сказал, чтобы я ___ лекарство» (suj. dist., para que yo tome, принять) →", en: "Different subject in the subordinate: «врач сказал, чтобы я ___ лекарство» (different subjects, so that I take, принять) →" },
        answer: "принял",
        trap: { es: "Sujetos distintos → «чтобы + PASADO -л»: «принял» (pasado-subjuntivo, no presente/futuro).", en: "Different subjects → past -л." } },
      { id: "t28", difficulty: "hard", category: "subord",
        prompt: { es: "Mismo sujeto en la subordinada: «я поеду, чтобы ___ город» (mismo suj., para ver, perfectivo) →", en: "Same subject in the subordinate: «я поеду, чтобы ___ город» (same subject, to see, perfective) →" },
        answer: "увидеть",
        trap: { es: "Mismo sujeto → «чтобы + INFINITIVO»: «увидеть». No pasado (sería suj. dist.).", en: "Same subject → infinitive." } },
      { id: "t29", difficulty: "hard", category: "subord",
        prompt: { es: "Modo del verbo en ruso: el español «aunque llueva» (subjuntivo) se traduce en ruso «хотя ___» (indicativo, идти) →", en: "Spanish subjunctive «aunque llueva» → Russian: «хотя ___» (indicative, идти) →" },
        answer: "идёт",
        trap: { es: "«хотя» SIEMPRE indicativo: «хотя идёт дождь» (aunque llueva/lloverá). El ruso no tiene subjuntivo aquí.", en: "«хотя» always indicative." } },
      { id: "t30", difficulty: "hard", category: "subord",
        prompt: { es: "Síntesis causa/consecuencia: «A ___ B» (A porque B) / «B, ___ A» (B, por tanto A) →", en: "Cause/consequence synthesis: «A ___ B» (A because B) / «B, ___ A» (B, therefore A) →" },
        answer: "потому что / поэтому",
        trap: { es: "«потому что» = causa (después); «поэтому» = consecuencia (después). Misma info, dirección opuesta.", en: "«потому что» / «поэтому»." } },
      { id: "t31", difficulty: "hard", category: "gerund",
        prompt: { es: "Деепр. causa (НСВ): «___ каждый день, стал чемпионом» (= porque entrenaba, entrenarse НСВ) →", en: "Gerund cause (imperfective): «___ каждый день, стал чемпионом» (= because entrenaba, entrenarse imperfective) →" },
        answer: "тренируясь",
        trap: { es: "Деепр. НСВ (-а/-я) = causa simultánea: «тренируясь = потому что тренировался».", en: "Imperfective gerund = cause." } },
      { id: "t32", difficulty: "hard", category: "gerund",
        prompt: { es: "Деепр. concesivo: «продолжил путь, ___ жизнью» (= a pesar de arriesgar, рисковать НСВ) →", en: "Concessive gerund: «продолжил путь, ___ жизнью» (= despite risking, рисковать imperfective) →" },
        answer: "рискуя",
        trap: { es: "Деепр. НСВ concesivo: «рискуя = несмотря на то что рисковал» (a pesar de arriesgar).", en: "Concessive gerund: «рискуя»." } },
      { id: "t33", difficulty: "hard", category: "prep",
        prompt: { es: "Causa de emoción: «плакать ___ горя» (llorar de pena) →", en: "Emotion cause: «плакать ___ горя» (to cry from grief) →" },
        answer: "от",
        trap: { es: "«от + Р.(2)» = de (emoción): «плакать от горя». No «из-за» (sería negativo).", en: "«от + genitive» = of (emotion)." } },
      { id: "t34", difficulty: "hard", category: "subord",
        prompt: { es: "Síntesis ТРКИ-2: los TRES sistemas interoracionales del B2 son причинно-следственные + ___ + уступительные →", en: "ТРКИ-2 synthesis: the THREE intersentence systems of B2 are cause-consequence + ___ + concessive →" },
        answer: "целевые",
        trap: { es: "Los tres: причинно-следственные (causal-consec.) + целевые (final) + уступительные (concesivo).", en: "Three: causal-consecutive + purpose + concessive." } },
      { id: "t35", difficulty: "hard", category: "subord",
        prompt: { es: "Estructura completa ТРКИ-2: «врач сказал, ___ я ___ лекарство» (para que yo tome, suj. dist., pasado принимать) → 2 elementos.", en: "Full ТРКИ-2 structure: «врач сказал, ___ я ___ лекарство» (so that I take, different subjects, past принимать) → 2 elements." },
        answer: "чтобы / принимал",
        trap: { es: "Sujetos distintos → «чтобы + PASADO -л»: «чтобы я принимал» (pasado-subjuntivo = para que yo tome).", en: "Different subjects → «чтобы + past -л»." } },
    ],
  },
};
