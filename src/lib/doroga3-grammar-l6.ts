import type { DorogaModule } from "./doroga1-grammar";

// ============================================================
//  FASE III · УРОК 6 (Дорога в Россию 3, сертификационный B2 / ТРКИ-2)
//  PDF: «Дорога в Россию 3» (первый уровень - II), Урок 6 (págs. 162–199).
//  Тема: «Город, городские достопримечательности, жизнь в городе
//  (продолжение)».
//  Речевые образцы (verbatim del libro, Таблица 1):
//    «Вчера к нам приходил представитель факультета (= он был у нас,
//     сейчас его там нет). Сегодня к нам пришёл декан (= он сейчас у нас).
//     Михаил подходил к дому и искал ключи. Когда Михаил подошёл к дому,
//     он нашёл ключи. Каждый день Антон приходил в 10 часов. Сегодня
//     Антон пришёл в 10:30.»
//  Грамматический материал del урока (verbatim del índice del libro):
//    Глаголы движения (продолжение):
//      I.   Сопоставление видов у глаголов движения с приставками.
//      II.  Глаголы движения с приставками (II группа).
//      III. Переносные значения глаголов движения.
//    Выражение пространственных отношений в простом и сложном
//    предложениях.
//  Тексты del урока: «Как попасть в театр без билета» (по рассказу
//    В. Ардова «Девять способов безбилетного проникновения в зрительный
//    зал»), «Московский Кремль», «Новая квартира», Читаем газеты и
//    журналы.
//  Epígrafe: О. Газманов «Москва — звонят колокола! Москва — златые
//    купола!...».
//  Es la SEXTA lección del Libro 3: cierra el sistema de los ГЛАГОЛЫ
//  ДВИЖЕНИЯ abierto en Урок 5. Mientras Урок 5 introdujo las 12 приставок
//  espaciales sobre la I группа (СВ: прийти, приехать, уйти...), Урок 6
//  completa el sistema en TRES movimientos. PRIMERO, la ССОПОСТАВЛЕНИЕ
//  ВИДОВ (Таблица 1): cuándo usar el НСВ (приходить, приезжать,
//  подходить — base II группа) frente al СВ (прийти, приехать, подойти —
//  base I группа) del MISMO verbo prefijado. La distinción clave es
//  semántica, no aspectual en abstracto: «приходил» = estuvo aquí y se fue
//  (НСВ, ya no está); «пришёл» = llegó y se quedó (СВ, ahora está aquí);
//  «подходил» = se acercaba (proceso, НСВ); «подошёл» = alcanzó (resultado
//  completado, СВ); «каждый день приходил» = habitual (НСВ); «сегодня
//  пришёл» = evento único (СВ). SEGUNDO, la Таблица 2 presenta
//  sistemáticamente las 14 formas НСВ prefijadas (II группа base:
//  входить, выходить, приходить, уходить, заходить, подходить, отходить,
//  доходить, обходить, проходить, переходить) con su GOBIERNO
//  PREPOSICIONAL fijo (в-+в, вы-+из/на, при-+—, у-+к, за-+за, под-+к,
//  от-+от, до-+до, об-+вокруг, про-+мимо/по/через, пере-+через/по/в/на),
//  e introduce DOS приставки NUEVAS de movimiento recíproco de grupo:
//  «с-+-ся» (сходиться/съезжаться = converger, reunirse un grupo en un
//  punto: «сходятся на площади на митинг») y «рас-+-ся» (расходиться/
//  разъезжаться = dispersarse, separarse un grupo: «расходятся по
//  аудиториям»). La nota capital (pág 167) es la EXCEPCIÓN «по-»:
//  по- + I группа = СВ de inicio unidireccional (пойти, поехать = empezar
//  a ir); pero по- + II группа = СВ de ACTIVIDAD LIMITADA EN TIEMPO
//  (походить, поездить, полетать, побегать, поплавать = hacer el
//  movimiento en varias direcciones durante un rato, «un poco»). Es la
//  ÚNICA приставка que produce СВ sobre la base II grupo. TERCERO, las
//  ПЕРЕНОСНЫЕ ЗНАЧЕНИЯ (valores figurados): los глаголы движения dejan
//  de describir desplazamiento físico y pasan a usarse metafóricamente:
//  «идти» (часы идут, время идёт, поезд идёт, спектакль идёт, идёт
//  дождь, причёска идёт кому?(3) = le sienta bien); «везти» impersonal
//  (кому?(3) везёт / повезло = tener suerte); «вести» (вести себя =
//  comportarse, вести машину = conducir, вести урок/разговор/
//  исследования = dirigir); «носить» (носить имя/фамилию = llevar un
//  nombre, носить очки/бороду/усы = llevar puesto). El урок cierra así la
//  frontera del B1: el estudiante que domina Уроки 5-6 no solo sabe
//  conjugar los 14 pares de глаголы движения, sino que distingue los 4
//  matices aspectuales del prefijado (СВ evento / НСВ proceso / НСВ
//  habitual / НСВ «был и ушёл»), conoce las 2 приставки recíprocas de
//  grupo, y maneja los usos figurados que aparecen en cualquier texto
//  literario o periodístico ruso.
// ============================================================

export const B3L6_MODULE: DorogaModule = {
  id: "b3-l6",
  book: 3,
  lesson: 6,
  fase: "III",
  urokTitleRu:
    "Вчера к нам приходил представитель факультета (= он был у нас, сейчас его там нет). Сегодня к нам пришёл декан (= он сейчас у нас). Михаил подходил к дому и искал ключи. Когда Михаил подошёл к дому, он нашёл ключи. Каждый день Антон приходил в 10 часов. Сегодня Антон пришёл в 10:30.",
  urokTitleEs:
    "Ayer vino a vernos el representante de la facultad (= estuvo aquí, ahora ya no está). Hoy ha venido el decano (= está aquí ahora). Miguel se acercaba a la casa y buscaba las llaves. Cuando Miguel se acercó (alcanzó) la casa, encontró las llaves. Cada día Antón venía a las 10. Hoy Antón ha venido a las 10:30.",
  skill: {
    es: "Cerrar el sistema de los ГЛАГОЛЫ ДВИЖЕНИЯ iniciado en Урок 5 mediante TRES movimientos complementarios.\n(I) ССОПОСТАВЛЕНИЕ ВИДОВ (Таблица 1): distinguir cuándo usar el НСВ prefijado (приходить, приезжать, подходить, переходить — base II grupo) frente al СВ prefijado (прийти, приехать, подойти, перейти — base I grupo) del MISMO verbo. Tres oposiciones diagnósticas: (1) «приходил» = estuvo aquí y se fue, ahora no está (НСВ) frente a «пришёл» = llegó y se quedó, ahora está aquí (СВ); (2) «подходил» = se acercaba, proceso en marcha (НСВ) frente a «подошёл» = alcanzó el punto, resultado completado (СВ); (3) «каждый день приходил» = habitual (НСВ) frente a «сегодня пришёл» = evento único (СВ). El diagnóstico clave: «приходил = был и ушёл» (fue y volvió/se fue) frente a «пришёл = сейчас здесь» (está ahora).\n(II) Глаголы движения con приставки (II grupo = НСВ) — Таблица 2: las 14 formas НСВ prefijadas con su GOBIERNO PREPOSICIONAL fijo: входить/въезжать + в (entrar en), выходить/выезжать + из/на (salir de), приходить/приезжать (llegar, sin prep.), уходить/уезжать + к (irse a), заходить/заезжать + за (pasar a por), подходить/подъезжать + к (acercarse a), отходить/отъезжать + от (apartarse de), доходить/доезжать + до (alcanzar), обходить/объезжать + вокруг (rodear), проходить/проезжать + мимо/по/через (pasar por), переходить/переезжать + через/по/в/на (cruzar / mudarse a). DOS приставки NUEVAS de movimiento recíproco de grupo: «с-+-ся» (сходиться/съезжаться + в/на/из/с/к/за = converger, reunirse un grupo: «сходятся на площади на митинг», «съезжались на конференцию») y «рас-+-ся» (расходиться/разъезжаться + в/на/из/с/по = dispersarse, separarse un grupo: «расходятся по аудиториям», «разъезжаются из театра по домам»). EXCEPCIÓN capital (pág 167): «по-» es la única приставка que produce СВ sobre AMBAS bases; по- + I grupo = СВ de inicio unidireccional (пойти, поехать = empezar a ir); по- + II grupo = СВ de ACTIVIDAD LIMITADA EN TIEMPO (походить, поездить, полетать, побегать, поплавать = hacer el movimiento en varias direcciones durante un rato, «un poco»: «Татьяна походила по магазинам», «хочется поездить по миру», «полетать на воздушном шаре»).\n(III) ПЕРЕНОСНЫЕ ЗНАЧЕНИЯ (valores figurados): los глаголы движения dejan de describir desplazamiento físico y se usan metafóricamente. «Идти»: часы идут (el reloj funciona), время идёт / годы идут (el tiempo pasa), поезд/автобус/трамвай идёт (el transporte circula por su ruta), спектакль/фильм/занятия идут (la obra/película/clase se celebra), идёт дождь/снег (llueve/nieva), причёска/платье идёт кому?(3) (el peinado/vestido le sienta bien a alguien). «Везти» (impersonal, siempre НСВ): кому?(3) везёт / не везёт (alguien tiene/no tiene suerte), повезло / не повезло (tuvo/no tuvo suerte): «Ему повезло, он выиграл миллион». «Вести»: вести себя (как? хорошо/плохо) = comportarse, вести/водить машину = conducir, вести урок/занятие/спор/разговор/дискуссию/исследования = dirigir/conducir. «Носить»: носить имя/фамилию = llevar un nombre/apellido («зал носит имя Чайковского»), носить очки/одежду/джинсы/бороду/усы/причёску = llevar puesto.",
    en: "Close the MOTION VERBS system begun in Lesson 5 via THREE complementary movements.\n(I) ASPECT COMPARISON (Table 1): distinguish when to use the imperfective prefixed verb (приходить, подходить — II group base) vs the perfective prefixed verb (прийти, подойти — I group base) of the SAME verb. Three diagnostic oppositions: (1) «приходил» = was here and left, now gone (imperfective) vs «пришёл» = arrived and stayed, now here (perfective); (2) «подходил» = was approaching, process (imperfective) vs «подошёл» = reached, completed result (perfective); (3) «каждый день приходил» = habitual (imperfective) vs «сегодня пришёл» = single event (perfective). Key diagnosis: «приходил = был и ушёл» vs «пришёл = сейчас здесь».\n(II) Motion verbs with prefixes (II group = imperfective) — Table 2: the 14 imperfective prefixed forms with FIXED prepositional government (входить+в, выходить+из/на, приходить, уходить+к, заходить+за, подоходить+к, отходить+от, доходить+до, обходить+вокруг, проходить+мимо/по/через, переходить+через/по/в/на). TWO NEW reciprocal group prefixes: «с-+-ся» (сходиться/съезжаться = converge, a group gathers) and «рас-+-ся» (расходиться/разъезжаться = disperse, a group scatters). CAPITAL EXCEPTION (pág 167): «по-» is the only prefix producing perfective on BOTH bases; по- + I group = perfective of unidirectional start (пойти = start going); по- + II group = perfective of TIME-LIMITED ACTIVITY (походить, поездить, полетать = do the movement in various directions for a while, «a bit»).\n(III) FIGURATIVE MEANINGS: motion verbs used metaphorically. «Идти»: часы идут (clock works), время идёт (time passes), поезд идёт (runs on route), спектакль идёт (play is on), идёт дождь (it rains), причёска идёт кому?(3) (suits someone). «Везти» (impersonal): кому?(3) везёт/повезло (is lucky). «Вести»: вести себя (behave), вести машину (drive), вести урок/разговор (conduct). «Носить»: носить имя/фамилию (bear a name), носить очки/бороду (wear).",
  },
  requires: ["b3-l5"], // tras los глаголы движения sin/con приставки I grupo (L5); cierra el subsistema.

  // ---------- 1. SUB-TARJETAS DE GRAMÁTICA PURA ----------
  subCards: [
    // ---- 6.1 Сопоставление видов: НСВ vs СВ de глаголы движения prefijados (Таблица 1) ----
    {
      id: "b3l6-aspect-comparison",
      title: {
        es: "Сопоставление видов: НСВ (приходить) vs СВ (прийти) del глагол prefijado (Таблица 1)",
        en: "Aspect comparison: imperfective (приходить) vs perfective (прийти) of the prefixed verb (Table 1)",
      },
      ruleStructured: {
        lead: {
          es: "Cada приставка genera una PAREJA aspectual: СВ sobre I grupo (прийти, приехать, подойти, перейти) y НСВ sobre II grupo (приходить, приезжать, подходить, переходить). La elección entre las DOS NO es aspectual en abstracto, sino SEMÁNTICA: depende del matiz del evento. La Таблица 1 del libro fija TRES oposiciones diagnósticas. (1) «приходил» (НСВ) = estuvo aquí y se fue, ahora NO está («вчера к нам приходил представитель = был у нас, сейчас его там нет») frente a «пришёл» (СВ) = llegó y se quedó, ahora SÍ está («сегодня к нам пришёл декан, сейчас он разговаривает со студентами = он сейчас у нас»). (2) «подходил» (НСВ) = se acercaba, proceso en marcha («Михаил подходил к дому и искал ключи») frente a «подошёл» (СВ) = alcanzó el punto, resultado completado («когда Михаил подошёл к дому, он нашёл ключи»). (3) «приходил» (НСВ) = habitual, repetido («каждый день Антон приходил в 10 часов») frente a «пришёл» (СВ) = evento único hoy («сегодня Антон опоздал, он пришёл в 10:30»).",
          en: "Each prefix generates an ASPECTUAL PAIR: perfective on I group (прийти, приехать, подойти, перейти) and imperfective on II group (приходить, приезжать, подходить, переходить). The choice is NOT aspectual in the abstract but SEMANTIC: it depends on the nuance of the event. Table 1 fixes THREE diagnostic oppositions. (1) «приходил» (imperfective) = was here and left, now gone vs «пришёл» (perfective) = arrived and stayed, now here. (2) «подходил» (imperfective) = was approaching, process vs «подошёл» (perfective) = reached, completed result. (3) «приходил» (imperfective) = habitual, repeated vs «пришёл» (perfective) = single event today.",
        },
        points: [
          { tag: { es: "oposición 1: был vs сейчас здесь", en: "opposition 1: was vs now here" }, text: { es: "«приходил» (НСВ) = estuvo aquí y se fue, ahora no está («приходил представитель = был у нас, сейчас его нет»). «пришёл» (СВ) = llegó y se quedó, ahora está aquí («пришёл декан = сейчас у нас»). Diagnóstico: ¿el sujeto sigue aquí (СВ) o ya se fue (НСВ)?", en: "«приходил» (imperfective) = was here and left. «пришёл» (perfective) = arrived and stayed, now here. Diagnosis: is the subject still here (perfective) or already gone (imperfective)?" } },
          { tag: { es: "oposición 2: proceso vs resultado", en: "opposition 2: process vs result" }, text: { es: "«подходил» (НСВ) = se acercaba, proceso en marcha, acción simultánea («подходил к дому и искал ключи»). «подошёл» (СВ) = alcanzó el punto, resultado completado («когда подошёл к дому, нашёл ключи»). Diagnóstico: ¿proceso en curso (НСВ) o punto de llegada alcanzado (СВ)?", en: "«подходил» (imperfective) = was approaching, process. «подошёл» (perfective) = reached, completed. Diagnosis: ongoing process (imperfective) or reached point (perfective)?" } },
          { tag: { es: "oposición 3: habitual vs único", en: "opposition 3: habitual vs single" }, text: { es: "«приходил» (НСВ) = habitual, repetido («каждый день приходил в 10», «люди всегда переходят улицу по переходу», «летом часто приезжали на море»). «пришёл» (СВ) = evento único («сегодня пришёл в 10:30», «перешёл улицу на красный свет», «приехали и сразу побежали купаться»).", en: "«приходил» (imperfective) = habitual, repeated. «пришёл» (perfective) = single event today." } },
          { tag: { es: "mismo principio: переносить", en: "same principle: переносить" }, text: { es: "«переносили книги» (НСВ) = proceso, repetido (llevábamos los libros de una habitación a otra). «перенесли книги» (СВ) = resultado completado (llevamos los libros, pero no pudimos llevar el armario).", en: "«переносили» (imperfective) = process, repeated. «перенесли» (perfective) = completed result." } },
          { tag: { es: "regla mnemotécnica", en: "mnemonic rule" }, text: { es: "НСВ prefijado = (a) был и ушёл (estuvo y se fue); (b) proceso en marcha; (c) habitual. СВ prefijado = (a) сейчас здесь (llegó y se quedó); (b) resultado completado; (c) evento único. La pregunta: ¿sigue aquí, alcanzó el punto, o es un evento único de hoy? → СВ. ¿Ya se fue, era proceso, o era habitual? → НСВ.", en: "Imperfective prefixed = (a) was here and left; (b) process; (c) habitual. Perfective prefixed = (a) now here; (b) completed result; (c) single event. Question: still here / reached / single today? → perfective. Gone / process / habitual? → imperfective." } },
        ],
      },
      rule: {
        es: "Cada una de las 12 приставок espaciales del ruso genera una PAREJA aspectual completa: el СВ sobre la I grupo (прийти, приехать, подойти, выйти, войти, дойти, пройти, обойти, отойти, перейти, зайти, уйти) y el НСВ sobre la II grupo (приходить, приезжать, подходить, выходить, входить, доходить, проходить, обходить, отходить, переходить, заходить, уходить). Hasta Урок 5, el estudiante conocía las formas y sus matices direccionales. Урок 6 plantea la pregunta decisiva: en un contexto dado, ¿qué forma de la pareja hay que usar, la СВ o la НСВ? La respuesta NO es aspectual en abstracto (no se trata de decidir si el evento es «perfectivo» o «imperfectivo» en sentido filosófico), sino SEMÁNTICA: depende del matiz concreto del evento que se describe. La Таблица 1 del libro (pág 164) fija TRES oposiciones diagnósticas que el hispanohablante debe aprender a reconocer. La PRIMERA oposición es la más frecuente y la más útil: «приходил» (НСВ) significa que el sujeto ESTUVO aquí y SE FUE, de modo que ahora NO está; «пришёл» (СВ) significa que el sujeto LLEGÓ y se QUEDÓ, de modo que ahora SÍ está. El libro lo formula con precisión: «вчера к нам приходил представитель экономического факультета и рассказывал студентам о своём факультете (= он был у нас, сейчас его там нет)» — el representante vino, estuvo, habló y se fue; ahora no está, por eso НСВ «приходил». En cambio: «сегодня к нам пришёл декан географического факультета, сейчас он разговаривает со студентами (= он сейчас у нас)» — el decano llegó y sigue aquí, por eso СВ «пришёл». La misma oposición funciona con el medio: «туристы приезжали в Москву на неделю, а потом поехали в Петербург (= они были в Москве, сейчас их там нет)» — НСВ «приезжали» porque ya se fueron a Petersburgo; «туристы приехали в Москву и начали осматривать город (= они сейчас в Москве)» — СВ «приехали» porque siguen en Moscú. El diagnóstico es la pregunta: «¿el sujeto sigue aquí o ya se fue?». Si sigue aquí → СВ (пришёл, приехал). Si ya se fue → НСВ (приходил, приезжал). La SEGUNDA oposición es la del PROCESO frente al RESULTADO. «подходил» (НСВ) describe el proceso de acercarse en marcha, con una acción simultánea: «Михаил подходил к дому и искал ключи от своей квартиры» — Miguel se acercaba a la casa (proceso) y buscaba las llaves (acción simultánea). «подошёл» (СВ) describe el resultado completado, el punto de llegada alcanzado: «когда Михаил подошёл к своему дому, он нашёл ключи» — cuando Miguel ALCANZÓ su casa (resultado), encontró las llaves. La distinción es la misma que en los verbos no prefijados: el НСВ describe el proceso en curso, el СВ describe el resultado puntual. El libro da el mismo contraste con «переносить/перенести»: «в квартире был ремонт, и мы переносили книги из одной комнаты в другую» (НСВ, proceso, repetido) frente a «мы перенесли книги, но не смогли перенести шкаф, он слишком тяжёлый» (СВ, resultado completado — llevamos los libros, pero no el armario). El diagnóstico es la pregunta: «¿se describe el proceso en marcha (НСВ) o el punto de llegada / resultado alcanzado (СВ)?». La TERCERA oposición es la del HABITUAL frente al EVENTO ÚNICO. «приходил» (НСВ) describe una rutina, un evento repetido: «каждый день Антон приходил на занятия в 10 часов утра» — cada día Antón venía a las 10 (habitual, repetido). «пришёл» (СВ) describe un evento único, concreto, hoy: «сегодня Антон опоздал, он пришёл на занятия в 10:30» — hoy Antón llegó a las 10:30 (evento único, una sola vez). El libro da más ejemplos: «люди всегда переходят улицу по пешеходному переходу на зелёный свет» (НСВ, habitual/general) frente a «Сергей нарушил правила и перешёл улицу на красный свет светофора» (СВ, evento único, una sola vez hoy); «летом мы часто приезжали на море и жили там 2-3 недели» (НСВ, habitual) frente a «мы приехали на море и сразу побежали купаться» (СВ, evento único, llegamos y corrimos a bañarnos). El diagnóstico es la pregunta: «¿es habitual/repetido (НСВ) o es un evento único de hoy (СВ)?». La regla mnemotécnica que consolida las tres oposiciones es: НСВ prefijado = (a) был и ушёл (estuvo y se fue, ahora no está); (b) proceso en marcha (con acción simultánea); (c) habitual/repetido. СВ prefijado = (a) сейчас здесь (llegó y se quedó); (b) resultado completado / punto de llegada alcanzado; (c) evento único. La trampa del hispanohablante es que el español usa el mismo pretérito perfecto simple («vino», «llegó», «se acercó») para TODOS estos matices, y el contexto desambigua. El ruso obliga a marcar el matiz en la forma verbal: «vino y se fue» = «приходил» (НСВ); «vino y se quedó» = «пришёл» (СВ); «se acercaba» = «подходил» (НСВ); «alcanzó» = «подошёл» (СВ); «venía cada día» = «приходил» (НСВ); «hoy vino» = «пришёл» (СВ).",
        en: "Each of the 12 Russian spatial prefixes generates a complete ASPECTUAL PAIR: perfective on I group (прийти, приехать, подойти...) and imperfective on II group (приходить, приезжать, подходить...). Lesson 6 asks: in a given context, which form of the pair to use? The answer is NOT aspectual in the abstract but SEMANTIC. Table 1 fixes THREE diagnostic oppositions. FIRST: «приходил» (imperfective) = was here and left, now gone («приходил представитель = был у нас, сейчас его нет») vs «пришёл» (perfective) = arrived and stayed, now here («пришёл декан = сейчас у нас»). Diagnosis: is the subject still here (perfective) or gone (imperfective)? SECOND: «подходил» (imperfective) = was approaching, process («подходил к дому и искал ключи») vs «подошёл» (perfective) = reached, completed («когда подошёл к дому, нашёл ключи»). Diagnosis: ongoing process (imperfective) or reached point (perfective)? THIRD: «приходил» (imperfective) = habitual («каждый день приходил в 10») vs «пришёл» (perfective) = single event («сегодня пришёл в 10:30»). Mnemonic: imperfective prefixed = (a) was here and left; (b) process; (c) habitual. Perfective prefixed = (a) now here; (b) completed result; (c) single event. Trap: Spanish uses the same preterite («vino», «llegó») for all nuances; Russian marks the nuance in the verb form.",
      },
      why: {
        es: "El español tiene un solo pretérito perfecto simple («vino», «llegó», «se acercó», «cruzó») que cubre todos los matices del pasado, y el contexto o los adverbios («ayer», «cada día», «ya», «todavía») desambiguan. Así, «ayer vino el representante» no especifica si se quedó o se fue; «se acercó a la casa» no especifica si estaba en camino o ya llegó; «venía cada día» y «hoy vino» usan formas distintas en español (imperfecto «venía» frente a pretérito «vino») pero la distinción es de tiempo/hábito, no de presencia/ausencia. El ruso, en cambio, marca en la FORMA del verbo prefijado tres matices que el español deja al contexto: (1) si el sujeto sigue presente o ya se fue (пришёл/приходил); (2) si el evento es proceso o resultado (подошёл/подходил); (3) si es habitual o único (приходил/пришёл). La razón estructural es que el ruso trata el aspecto como una categoría SEMÁNTICA que codifica la «perspectiva interna» del evento: el СВ mira el evento desde fuera, como un punto completado (llegó, alcanzó, ocurrió una vez); el НСВ mira el evento desde dentro, como un proceso o como un estado resultante de un evento pasado (estuvo aquí, se acercaba, solía venir). Para el hispanohablante, la trampa capital es la oposición 1 («приходил = estuvo y se fue» frente a «пришёл = está aquí»), porque el español no tiene un mecanismo equivalente: «vino» no dice si se quedó. La pista diagnóstica es la pregunta: «¿en el momento del que hablo, el sujeto sigue aquí?». Si la respuesta es sí → СВ «пришёл» (llegó y se quedó). Si la respuesta es no → НСВ «приходил» (estuvo y se fue). Esta oposición es tan frecuente que el libro la ejercita con múltiples pares: «приезжали в Москву» (ya se fueron) / «приехали в Москву» (siguen en Moscú); «приходила бабушка» (ya se fue) / «пришёл почтальон» (sigue aquí, trajo el telegrama); «подъезжала к Москве машина» (proceso, la paró el policía) / «подъехала к магазину» (llegó y se paró). La segunda trampa es la oposición 2 (proceso/resultado), porque el español usa el mismo pretérito para ambos: «se acercó a la casa» puede ser proceso (se iba acercando) o resultado (llegó a la casa). El ruso distingue: «подходил» (se acercaba, proceso, con acción simultánea «и искал ключи») frente a «подошёл» (alcanzó, resultado, «когда подошёл — нашёл ключи»). La pista es la presencia de una acción simultánea: si la frase tiene «y buscaba / y pensaba / y miraba», es proceso → НСВ. Si la frase tiene «cuando llegó / entonces encontró», es resultado → СВ. La tercera trampa es la oposición 3 (habitual/único), que el español sí marca parcialmente con el imperfecto («venía cada día») frente al pretérito («hoy vino»). Pero el ruso aplica la misma lógica a TODOS los prefijados: «каждый день переходили улицу» (НСВ, habitual) / «сегодня перешёл на rojo» (СВ, único); «часто приезжали на море» (НСВ) / «приехали y corrimos a bañarnos» (СВ, único). La marca del habitual es el adverbio «каждый день / всегда / часто / обычно»; la marca del único es «сегодня / вчера / тогда» + un evento concreto. La consolidación de las tres oposiciones permite al estudiante elegir la forma correcta en cualquier contexto, y es la frontera que separa el B1 (que confunde «приходил» y «пришёл») del B2 (que los distingue por el matiz semántico).",
        en: "Spanish has a single preterite («vino», «llegó») covering all past nuances; context disambiguates. Russian marks in the verb FORM three nuances Spanish leaves to context: (1) whether the subject is still present or already gone (пришёл/приходил); (2) whether the event is process or result (подошёл/подходил); (3) whether it is habitual or single (приходил/пришёл). Structural reason: Russian treats aspect as a SEMANTIC category encoding the «internal perspective» of the event. Trap 1: «приходил = was here and left» vs «пришёл = is here now» — Spanish «vino» does not say whether they stayed. Diagnostic: is the subject still here? yes → perfective «пришёл»; no → imperfective «приходил». Trap 2: process/result — «подходил» (was approaching, with simultaneous action) vs «подошёл» (reached, with «when... then»). Trap 3: habitual/single — «каждый день приходил» (imperfective) vs «сегодня пришёл» (perfective).",
      },
      table: {
        caption: {
          es: "Таблица 1 · Сопоставление видов: НСВ (приходить) vs СВ (прийти) — 3 oposiciones",
          en: "Table 1 · Aspect comparison: imperfective (приходить) vs perfective (прийти) — 3 oppositions",
        },
        headers: [
          { es: "oposición", en: "opposition" },
          { es: "НСВ (приходить...)", en: "imperfective (приходить...)" },
          { es: "СВ (прийти...)", en: "perfective (прийти...)" },
        ],
        rows: [
          { label: { es: "1. был vs сейчас здесь", en: "1. was vs now here" }, cells: ["приходил (= был у нас, сейчас его нет — se fue)", "пришёл (= сейчас у нас — se quedó)"] },
          { label: { es: "1. medio vehículo", en: "1. by vehicle" }, cells: ["приезжали в Москву (= были, потом уехали)", "приехали в Москву (= сейчас в Москве)"] },
          { label: { es: "2. proceso vs resultado", en: "2. process vs result" }, cells: ["подходил к дому и искал ключи (proceso + acción simult.)", "когда подошёл к дому, нашёл ключи (resultado alcanzado)"] },
          { label: { es: "2. переносить", en: "2. переносить" }, cells: ["переносили книги (proceso, repetido)", "перенесли книги (resultado, pero no el armario)"] },
          { label: { es: "3. habitual vs único", en: "3. habitual vs single" }, cells: ["каждый день приходил в 10 (habitual)", "сегодня пришёл в 10:30 (único hoy)"] },
          { label: { es: "3. пере- calle", en: "3. cross street" }, cells: ["всегда переходят на зелёный (habitual)", "перешёл на красный (único, infracción)"] },
          { label: { es: "3. приезжать al mar", en: "3. arrive at sea" }, cells: ["часто приезжали на море (habitual)", "приехали и побежали купаться (único)"] },
          { label: { es: "diagnóstico", en: "diagnosis" }, cells: ["НСВ = был и ушёл / proceso / habitual", "СВ = сейчас здесь / resultado / único"] },
        ],
      },
      examples: [
        { ru: "Вчера к нам приходил представитель (= был у нас, сейчас его там нет). Сегодня к нам пришёл декан (= он сейчас у нас).", es: "Ayer vino a vernos el representante (= estuvo aquí, ahora no está). Hoy ha venido el decano (= está aquí ahora).", en: "Yesterday a representative came (= was here, now gone). Today the dean has come (= is here now)." },
        { ru: "Михаил подходил к дому и искал ключи. Когда Михаил подошёл к дому, он нашёл ключи.", es: "Miguel se acercaba a la casa y buscaba las llaves. Cuando Miguel se acercó (alcanzó) la casa, encontró las llaves.", en: "Mikhail was approaching the house and looking for keys. When Mikhail reached the house, he found the keys." },
        { ru: "Каждый день Антон приходил на занятия в 10. Сегодня Антон опоздал, он пришёл в 10:30.", es: "Cada día Antón venía a clase a las 10. Hoy Antón llegó tarde, vino a las 10:30.", en: "Every day Anton came to class at 10. Today Anton was late, he came at 10:30." },
        { ru: "Туристы приезжали в Москву на неделю, а потом поехали в Петербург (= были, сейчас их нет). Туристы приехали в Москву и начали осматривать город (= сейчас в Москве).", es: "Los turistas vinieron a Moscú una semana y luego se fueron a Petersburgo (= estuvieron, ya no están). Los turistas llegaron a Moscú y empezaron a visitar la ciudad (= ahora en Moscú).", en: "Tourists came to Moscow for a week, then went to Petersburg (= were, now gone). Tourists arrived in Moscow and began sightseeing (= now in Moscow)." },
        { ru: "Люди всегда переходят улицу на зелёный свет. Сергей перешёл улицу на красный свет.", es: "La gente siempre cruza la calle en verde. Sergéi cruzó la calle en rojo.", en: "People always cross the street on green. Sergei crossed on red." },
        { ru: "Мы перенесли книги, но не смогли перенести шкаф. (= resultado completado, pero limitado)", es: "Llevamos los libros, pero no pudimos llevar el armario. (= resultado completado, pero limitado)", en: "We carried the books, but could not carry the wardrobe." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa: «El decano vino hoy y sigue aquí».", en: "Complete: 'The dean came today and is still here'." },
          ru: "Сегодня к нам ___ декан (= он сейчас у нас).",
          options: ["пришёл", "приходил", "приходит", "придёт"],
          answer: "пришёл",
          explanation: { es: "Llegó y se quedó, ahora está aquí → СВ: «пришёл» (= сейчас у нас). «приходил» sería fue y se fue.", en: "Arrived and stayed, now here → perfective: «пришёл». «приходил» would be was here and left." },
          trap: { es: "Trampa: el español «vino» no distingue; el ruso sí: «пришёл» (sigue) vs «приходил» (se fue).", en: "Trap: Spanish «came» does not distinguish; Russian does." },
        },
        {
          prompt: { es: "Completa: «Ayer vino el representante, habló y se fue».", en: "Complete: 'Yesterday the representative came, spoke and left'." },
          ru: "Вчера к нам ___ представитель (= был у нас, сейчас его нет).",
          options: ["приходил", "пришёл", "приезжал", "придёт"],
          answer: "приходил",
          explanation: { es: "Estuvo aquí y se fue, ahora no está → НСВ: «приходил» (= был у нас, сейчас его нет).", en: "Was here and left, now gone → imperfective: «приходил»." },
          trap: { es: "Trampa: «пришёл» implicaría que sigue aquí; aquí ya se fue → НСВ.", en: "Trap: «пришёл» would imply he is still here." },
        },
        {
          prompt: { es: "Completa: «Cada día Antón venía a las 10».", en: "Complete: 'Every day Anton came at 10'." },
          ru: "Каждый день Антон ___ на занятия в 10 часов.",
          options: ["приходил", "пришёл", "приходит", "придёт"],
          answer: "приходил",
          explanation: { es: "Habitual, repetido («каждый день») → НСВ: «приходил».", en: "Habitual, repeated → imperfective: «приходил»." },
          trap: { es: "Trampa: «пришёл» sería un evento único; lo habitual es НСВ.", en: "Trap: «пришёл» would be a single event; habitual is imperfective." },
        },
      ],
    },

    // ---- 6.2 НСВ prefijados: los 3 usos (был и ушёл, proceso, habitual) ----
    {
      id: "b3l6-ns-prefixed-uses",
      title: {
        es: "НСВ prefijados (приходить, подходить...): 3 usos — был и ушёл, proceso, habitual",
        en: "Imperfective prefixed verbs (приходить, подходить...): 3 uses — was-and-left, process, habitual",
      },
      ruleStructured: {
        lead: {
          es: "El НСВ prefijado (приходить, приезжать, подходить, выходить, входить, доходить, проходить, обходить, отходить, переходить, заходить, уходить) tiene TRES usos semánticos que justifican su elección frente al СВ. (1) БЫЛ И УШЁЛ: el sujeto estuvo en el lugar y se fue, ahora no está — «приходил друг (= был у нас, сейчас его нет)», «приезжали туристы (= были в Москве, потом уехали)». (2) PROCESO EN MARCHA: el evento se describe como proceso, con acción simultánea — «подходил к дому и искал ключи», «когда выходил из дома, всегда брал зонт», «когда входил в квартиру, было темно». (3) HABITUAL/REPETIDO: el evento se repite regularmente — «каждый день приходил в 10», «часто приезжали на море», «в дождливую погоду всегда брал зонт».",
          en: "The imperfective prefixed verb (приходить, приезжать, подходить...) has THREE semantic uses justifying its choice over the perfective. (1) WAS AND LEFT: the subject was at the place and left, now gone. (2) PROCESS IN PROGRESS: the event is described as a process, with simultaneous action. (3) HABITUAL/REPEATED: the event repeats regularly.",
        },
        points: [
          { tag: { es: "uso 1: был и ушёл", en: "use 1: was and left" }, text: { es: "El sujeto estuvo en el lugar y se fue, ahora NO está. «приходил представитель (= был, сейчас нет)», «приезжали туристы (= были, потом уехали)», «приходила бабушка (= была, ушла)». La marca: el sujeto ya no está presente.", en: "The subject was at the place and left, now gone. «приходил (= был, сейчас нет)». Mark: the subject is no longer present." } },
          { tag: { es: "uso 2: proceso", en: "use 2: process" }, text: { es: "El evento como proceso en marcha, con acción simultánea. «подходил к дому и искал ключи» (se acercaba y buscaba), «когда выходил из дома, всегда брал зонт» (cuando salía, llevaba paraguas), «когда входил в квартиру, было темно» (cuando entraba, estaba oscuro), «когда подъезжала к Москве машина, её остановил милиционер» (cuando se acercaba, la pararon).", en: "The event as ongoing process, with simultaneous action. «подходил к дому и искал ключи», «когда выходил из дома, брал зонт»." } },
          { tag: { es: "uso 3: habitual", en: "use 3: habitual" }, text: { es: "El evento se repite regularmente. «каждый день приходил в 10», «часто приезжали на море», «люди всегда переходят улицу по переходу», «в дождливую погоду всегда брал зонт». La marca: adverbios «каждый день / всегда / часто / обычно».", en: "The event repeats regularly. «каждый день приходил в 10», «часто приезжали». Mark: adverbs «каждый день / всегда / часто»." } },
          { tag: { es: "vs СВ prefijado", en: "vs perfective prefixed" }, text: { es: "El СВ prefijado (пришёл, подошёл) se usa cuando: (a) el sujeto llegó y se quedó (сейчас здесь); (b) el resultado se completó (alcanzó el punto); (c) es un evento único. La oposición es semántica, no aspectual en abstracto.", en: "The perfective prefixed (пришёл, подошёл) is used when: (a) the subject arrived and stayed; (b) the result was completed; (c) it is a single event. The opposition is semantic." } },
          { tag: { es: "diagnóstico triple", en: "triple diagnosis" }, text: { es: "Preguntas: (1) ¿el sujeto sigue aquí (СВ) o ya se fue (НСВ)? (2) ¿es proceso en marcha con acción simultánea (НСВ) o resultado completado (СВ)? (3) ¿es habitual/repetido (НСВ) o evento único (СВ)? Si cualquiera responde НСВ → приходить/подходить/приезжать.", en: "Questions: (1) still here (perfective) or gone (imperfective)? (2) process (imperfective) or result (perfective)? (3) habitual (imperfective) or single (perfective)?" } },
        ],
      },
      rule: {
        es: "El НСВ prefijado (приходить, приезжать, подходить, выходить, входить, доходить, проходить, обходить, отходить, переходить, заходить, уходить) tiene TRES usos semánticos que el hispanohablante debe aprender a reconocer para elegirlo frente al СВ. El PRIMER uso es el de «БЫЛ И УШЁЛ» (estuvo aquí y se fue, ahora no está). Aquí el НСВ describe un evento cuyo sujeto estuvo presente en el lugar en un momento del pasado, pero ya se ha ido, de modo que en el momento del que se habla NO está. El libro lo formula: «вчера к нам приходил представитель экономического факультета и рассказывал студентам о своём факультете (= он был у нас, сейчас его там нет)» — el representante vino, estuvo, habló y se fue; ahora no está. La equivalencia más útil para el hispanohablante es: НСВ «приходил» + lugar = «estuvo en» (y ya se fue). Así, «вчера ко мне приходил друг» = «ayer estuvo en mi casa un amigo» (y se fue); «приезжали туристы в Москву» = «estuvieron en Moscú unos turistas» (y se fueron a Petersburgo); «приходила бабушка к нам в гости» = «estuvo de visita la abuela» (y se fue). El diagnóstico es: si el sujeto ya no está presente, НСВ (приходил, приезжал). El SEGUNDO uso es el de «ПРОЦЕСО EN MARCHA», con acción simultánea. Aquí el НСВ describe el evento como un proceso en curso, no como un punto completado, y suele acompañarse de una acción simultánea (otro verbo en НСВ, a menudo en pasado). El libro da varios ejemplos con dibujos (pág 165): «когда туристы переходили мост, они увидели лодку» (cuando cruzaban el puente — proceso —, vieron una barca); «в дождливую погоду, когда я выходил из дома, я всегда брал с собой зонт» (cuando salía de casa — proceso —, siempre llevaba paraguas); «когда я входил в квартиру, там было темно» (cuando entraba en el piso — proceso —, estaba oscuro); «мы проходили через парк и видели там белку» (pasábamos por el parque — proceso — y vimos una ardilla); «когда машина подъезжала к Москве, её остановил милиционер» (cuando el coche se acercaba a Moscú — proceso —, lo paró un policía); «когда бабушка приходила к нам в гости, она всегда приносила подарки» (cuando la abuela venía de visita — proceso/habitual —, siempre traía regalos). El diagnóstico es: si la frase describe un proceso en marcha, a menudo con «когда...» + acción simultánea, НСВ (переходили, выходил, входил, проходили, подъезжала, приходила). El TERCER uso es el «HABITUAL/REPETIDO». Aquí el НСВ describe un evento que se repite regularmente, una rutina o una costumbre. El libro da ejemplos: «каждый день Антон приходил на занятия в 10 часов утра» (cada día Antón venía a las 10); «люди всегда переходят улицу по пешеходному переходу на зелёный свет» (la gente siempre cruza por el paso de peatones en verde); «летом мы часто приезжали на море и жили там 2-3 недели» (en verano íbamos a menudo al mar); «в дождливую погоду всегда брал зонт» (en los días de lluvia siempre llevaba paraguas). El diagnóstico es: si la frase tiene adverbios de habitualidad («каждый день / всегда / часто / обычно / редко») o describe una rutina, НСВ (приходил, переходят, приезжали). La oposición con el СВ prefijado es el reverso de estos tres usos. El СВ (пришёл, подошёл, приехал) se usa cuando: (a) el sujeto llegó y se quedó, ahora SÍ está («пришёл декан = сейчас у нас»); (b) el resultado se completó, el punto de llegada se alcanzó («когда подошёл к дому, нашёл ключи»); (c) es un evento único, concreto («сегодня пришёл в 10:30»). La trampa del hispanohablante es que el español usa el MISMO pretérito perfecto simple («vino», «llegó», «se acercó», «cruzó») para los tres usos del НСВ y para los tres usos del СВ, y el contexto desambigua. El ruso obliga a marcar el matiz en la forma: «vino y se fue» = НСВ «приходил»; «vino y se quedó» = СВ «пришёл»; «se acercaba (y buscaba)» = НСВ «подходил»; «alcanzó (y encontró)» = СВ «подошёл»; «venía cada día» = НСВ «приходил»; «hoy vino» = СВ «пришёл». El diagnóstico triple que consolida los tres usos es: (1) ¿el sujeto sigue aquí? si no → НСВ; (2) ¿es proceso con acción simultánea? si sí → НСВ; (3) ¿es habitual con «каждый день / всегда / часто»? si sí → НСВ. Si ninguna de las tres responde НСВ, es СВ.",
        en: "The imperfective prefixed verb (приходить, приезжать, подходить...) has THREE semantic uses. FIRST: «WAS AND LEFT» — the subject was at the place and left, now gone («приходил представитель = был у нас, сейчас его нет»). Equivalence: imperfective «приходил» + place = «was at» (and left). Diagnosis: if the subject is no longer present → imperfective. SECOND: «PROCESS IN PROGRESS» with simultaneous action («когда переходили мост, увидели лодку»; «когда выходил из дома, брал зонт»; «когда входил в квартиру, было темно»; «когда подъезжала к Москве, остановил милиционер»). Diagnosis: if the phrase describes an ongoing process, often with «когда...» + simultaneous action → imperfective. THIRD: «HABITUAL/REPEATED» («каждый день приходил в 10»; «всегда переходят на зелёный»; «часто приезжали на море»). Diagnosis: if the phrase has habitual adverbs («каждый день / всегда / часто») → imperfective. The perfective (пришёл, подошёл) is the reverse: (a) arrived and stayed, now here; (b) completed result, reached point; (c) single event. Trap: Spanish uses the SAME preterite («vino», «llegó») for all; Russian marks the nuance. Triple diagnosis: (1) still here? no → imperfective; (2) process with simultaneous action? yes → imperfective; (3) habitual? yes → imperfective.",
      },
      why: {
        es: "El español usa un solo pretérito perfecto simple («vino», «llegó», «se acercó», «cruzó», «salió», «entró») para describir eventos pasados, y los matices de presencia/ausencia, proceso/resultado y habitual/único se infieren del contexto o de los adverbios. Así, «ayer vino mi amigo» no dice si se quedó o se fue; «se acercó a la casa» no dice si estaba en camino o ya llegó; «cruzaba el puente cuando vio una barca» usa el imperfecto «cruzaba» para el proceso, pero «cruzó el puente» puede ser proceso o resultado. El ruso, en cambio, marca en la FORMA del verbo prefijado los tres matices que el español deja al contexto, y lo hace mediante la oposición СВ/НСВ de la pareja aspectual del prefijado. La razón estructural es que el ruso trata el aspecto como una categoría que codifica la PERSPECTIVA INTERNA del evento: el СВ ve el evento desde fuera, como un punto cerrado (llegó, alcanzó, ocurrió una vez); el НСВ ve el evento desde dentro, como un proceso abierto o como un estado resultante de un evento ya cerrado (estuvo aquí y se fue, se acercaba, solía venir). Para el hispanohablante, el aprendizaje de los tres usos del НСВ prefijado es como aprender una segunda lectura del pasado: cada vez que el español usa el pretérito perfecto simple, el hispanohablante debe preguntarse «¿este evento es un punto cerrado (СВ) o es un proceso/estado/hábito (НСВ)?». La pista más útil es la oposición 1 (был и ушёл / сейчас здесь), porque es la más frecuente en el discurso narrativo y porque el español no tiene ningún mecanismo equivalente: «vino» no dice si se quedó. La pregunta «¿el sujeto sigue aquí o ya se fue?» decide entre НСВ «приходил» (se fue) y СВ «пришёл» (se quedó). Esta oposición aparece constantemente en el ruso cotidiano: «кто приходил?» (¿quién ha venido? = estuvo y se fue, ya no está) frente a «кто пришёл?» (¿quién ha llegado? = está aquí ahora). La segunda pista es la oposición 2 (proceso/resultado), donde el español sí usa parcialmente el imperfecto para el proceso («se acercaba», «cruzaba»), pero el ruso aplica sistemáticamente la oposición СВ/НСВ a TODOS los prefijados, no solo a los de base «идти/ехать». La marca del proceso es la subordinada temporal con «когда...» + acción simultánea: «когда выходил... брал», «когда входил... было темно», «когда подъезжала... остановил». La tercera pista es la oposición 3 (habitual/único), donde el español también usa el imperfecto para lo habitual («venía cada día»), pero el ruso extiende la lógica a todos los prefijados: «каждый день приходил / всегда переходят / часто приезжали» (НСВ) frente a «сегодня пришёл / перешёл на rojo / приехали y corrimos» (СВ). La marca del habitual es el adverbio «каждый день / всегда / часто / обычно / редко»; la marca del único es «сегодня / вчера / тогда» + evento concreto. La consolidación de los tres usos permite al estudiante leer cualquier frase rusa con un verbo prefijado y saber instantáneamente si el evento es un punto cerrado (СВ) o un proceso/estado/hábito (НСВ), y es la frontera que separa el B1 (que usa «приходил» y «пришёл» al azar) del B2 (que los distingue por el matiz semántico).",
        en: "Spanish uses a single preterite («vino», «llegó») for past events; nuances are inferred from context or adverbs. Russian marks in the verb FORM the three nuances Spanish leaves to context, via the perfective/imperfective opposition of the prefixed pair. Structural reason: Russian treats aspect as encoding the INTERNAL PERSPECTIVE of the event. For the learner, learning the three imperfective prefixed uses is like learning a second reading of the past: whenever Spanish uses the preterite, ask «is this a closed point (perfective) or a process/state/habit (imperfective)?». Most useful clue: opposition 1 (was-and-left / now-here) — Spanish «vino» does not say whether they stayed. Question «is the subject still here?» decides. Second clue: opposition 2 (process/result) — the mark of process is the temporal subordinate with «когда...» + simultaneous action. Third clue: opposition 3 (habitual/single) — the mark of habitual is the adverb «каждый день / всегда / часто».",
      },
      table: {
        caption: {
          es: "Таблица · НСВ prefijados: 3 usos (был и ушёл / proceso / habitual) vs СВ",
          en: "Table · Imperfective prefixed verbs: 3 uses vs perfective",
        },
        headers: [
          { es: "uso НСВ", en: "imperfective use" },
          { es: "marca", en: "mark" },
          { es: "ejemplo НСВ", en: "imperfective example" },
          { es: "ejemplo СВ (contraste)", en: "perfective (contrast)" },
        ],
        rows: [
          { label: { es: "1. был и ушёл", en: "1. was and left" }, cells: ["sujeto ya no está", "приходил друг (= был, сейчас нет)", "пришёл друг (= сейчас здесь)"] },
          { label: { es: "1. vehículo", en: "1. vehicle" }, cells: ["sujeto ya no está", "приезжали туристы (= были, уехали)", "приехали туристы (= сейчас в Москве)"] },
          { label: { es: "2. proceso", en: "2. process" }, cells: ["acción simultánea (когда...)", "когда выходил из дома, брал зонт", "вышел из дома и открыл зонт"] },
          { label: { es: "2. proceso", en: "2. process" }, cells: ["acción simultánea", "когда входил в квартиру, было темно", "вошёл в квартиру и включил свет"] },
          { label: { es: "2. proceso", en: "2. process" }, cells: ["acción simultánea", "когда подъезжала к Москве, остановил милиционер", "подъехала к магазину и остановилась"] },
          { label: { es: "3. habitual", en: "3. habitual" }, cells: ["каждый день / всегда / часто", "каждый день приходил в 10", "сегодня пришёл в 10:30"] },
          { label: { es: "3. habitual", en: "3. habitual" }, cells: ["всегда", "всегда переходят на зелёный", "перешёл на красный (нарушил)"] },
          { label: { es: "3. habitual", en: "3. habitual" }, cells: ["часто", "часто приезжали на море", "приехали и побежали купаться"] },
        ],
      },
      examples: [
        { ru: "Вчера ко мне приходил друг (= был у нас, сейчас его нет). Сегодня пришёл почтальон и принёс телеграмму (= сейчас здесь).", es: "Ayer estuvo en mi casa un amigo (= estuvo, ya se fue). Hoy ha venido el cartero y ha traído un telegrama (= está aquí).", en: "Yesterday a friend came (= was here, now gone). Today the mailman came and brought a telegram (= is here)." },
        { ru: "Когда туристы переходили мост, они увидели лодку. (proceso, НСВ)", es: "Cuando los turistas cruzaban el puente, vieron una barca. (proceso)", en: "When the tourists were crossing the bridge, they saw a boat." },
        { ru: "В дождливую погоду, когда я выходил из дома, я всегда брал зонт. (habitual + proceso)", es: "En los días de lluvia, cuando salía de casa, siempre llevaba paraguas. (habitual + proceso)", en: "On rainy days, when I left home, I always took an umbrella." },
        { ru: "Когда я входил в квартиру, там было темно. Я вошёл и включил свет. (proceso НСВ + resultado СВ)", es: "Cuando entraba en el piso, estaba oscuro. Entré y encendí la luz. (proceso + resultado)", en: "When I was entering the apartment, it was dark. I entered and turned on the light." },
        { ru: "Летом мы часто приезжали на море. (habitual, НСВ)", es: "En verano íbamos a menudo al mar. (habitual)", en: "In summer we often came to the sea." },
        { ru: "Каждый день Антон приходил на занятия в 10. Сегодня он пришёл в 10:30. (habitual НСВ + único СВ)", es: "Cada día Antón venía a clase a las 10. Hoy vino a las 10:30. (habitual + único)", en: "Every day Anton came to class at 10. Today he came at 10:30." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa: «Cuando salía de casa, siempre llevaba paraguas».", en: "Complete: 'When I left the house, I always took an umbrella'." },
          ru: "Когда я ___ из дома, я всегда брал зонт.",
          options: ["выходил", "вышел", "выхожу", "выйду"],
          answer: "выходил",
          explanation: { es: "Proceso + habitual («когда... siempre») → НСВ: «выходил».", en: "Process + habitual → imperfective: «выходил»." },
          trap: { es: "Trampa: «вышел» sería un evento único (salió una vez); aquí es rutina → НСВ.", en: "Trap: «вышел» would be a single event; here it is routine." },
        },
        {
          prompt: { es: "Completa: «Cuando el coche se acercaba a Moscú, lo paró un policía».", en: "Complete: 'When the car was approaching Moscow, a policeman stopped it'." },
          ru: "Когда машина ___ к Москве, её остановил милиционер.",
          options: ["подъезжала", "подъехала", "подъезжает", "подъедет"],
          answer: "подъезжала",
          explanation: { es: "Proceso en marcha (subordinada con «когда...») → НСВ: «подъезжала» (se acercaba). «подъехала» sería que ya alcanzó.", en: "Process (subordinate with «когда...») → imperfective: «подъезжала»." },
          trap: { es: "Trampa: «подъехала» (СВ) sería que llegó y se paró; aquí el proceso fue interrumpido → НСВ.", en: "Trap: «подъехала» (perfective) would mean it reached and stopped." },
        },
        {
          prompt: { es: "Completa: «Unos turistas estuvieron en Moscú (y luego se fueron a Petersburgo)».", en: "Complete: 'Some tourists stayed in Moscow (and then left for St Petersburg)'." },
          ru: "Туристы ___ в Москву на неделю, а потом поехали в Петербург.",
          options: ["приезжали", "приехали", "приезжают", "приедут"],
          answer: "приезжали",
          explanation: { es: "Estuvieron y se fueron (fueron a Petersburgo) → НСВ: «приезжали» (= были, потом уехали).", en: "Were and left → imperfective: «приезжали»." },
          trap: { es: "Trampa: «приехали» (СВ) sería que siguen en Moscú; aquí ya se fueron → НСВ.", en: "Trap: «приехали» would mean they are still in Moscow." },
        },
      ],
    },

    // ---- 6.3 Таблица 2: 14 приставок НСВ + gobierno preposicional fijo ----
    {
      id: "b3l6-ns-table2",
      title: {
        es: "Таблица 2: las 14 приставок НСВ (II группа) + gobierno preposicional fijo",
        en: "Table 2: the 14 imperfective prefixes (II group) + fixed prepositional government",
      },
      ruleStructured: {
        lead: {
          es: "La Таблица 2 del libro (págs 166-167) presenta sistemáticamente las 14 formas НСВ prefijadas (sobre II grupo: ходить/ездить) con su GOBIERNO PREPOSICIONAL fijo. Cada приставка rige una preposición (o ninguna) concreta, y el complemento direccional se construye con ella. Las 11 приставок ya conocidas de Урок 5 (в-, вы-, при-, у-, за-, под-, от-, до-, об-, про-, пере-) se completan con DOS NUEVAS recíprocas de grupo: «с-+-ся» (сходиться/съезжаться = converger) y «рас-+-ся» (расходиться/разъезжаться = dispersarse). El gobierno: в-+в, вы-+из/на, при-+—, у-+к, за-+за, под-+к, от-+от, до-+до, об-+вокруг, про-+мимо/по/через, пере-+через/по/в/на, с-+-ся+в/на/из/с/к/за, рас-+-ся+в/на/из/с/по.",
          en: "Table 2 systematically presents the 14 imperfective prefixed forms (on II group) with their FIXED prepositional government. The 11 prefixes from Lesson 5 (в-, вы-, при-, у-, за-, под-, от-, до-, об-, про-, пере-) are completed with TWO NEW reciprocal group prefixes: «с-+-ся» (сходиться/съезжаться = converge) and «рас-+-ся» (расходиться/разъезжаться = disperse). Government: в-+в, вы-+из/на, при-+—, у-+к, за-+за, под-+к, от-+от, до-+до, об-+вокруг, про-+мимо/по/через, пере-+через/по/в/на.",
        },
        points: [
          { tag: { es: "в- (во-) + в", en: "в- (во-) + в" }, text: { es: "входить/въезжать + в + В.(4): «входите в дом!», «въезжайте в гараж!». Entrar de fuera a dentro.", en: "входить/въезжать + в + acc.(4): «входите в дом!». Enter." } },
          { tag: { es: "вы- + из/на", en: "вы- + из/на" }, text: { es: "выходить/выезжать + из + Р.(2) / на + В.(4): «выхожу из дома рано утром», «выезжаем из дома в 9», «машина выезжала из гаража». Salir de dentro a fuera.", en: "выходить/выезжать + из + gen.(2): «выхожу из дома». Exit." } },
          { tag: { es: "при- + —", en: "при- + —" }, text: { es: "приходить/приезжать (sin preposición, con destino В.4): «приходите в гости!», «приезжайте на новоселье!». Llegada al destino.", en: "приходить/приезжать (no preposition): «приходите в гости!». Arrival." } },
          { tag: { es: "у- + к", en: "у- + к" }, text: { es: "уходить/уезжать + к + Д.(3) / на + В.(4) / за + В.(4): «ухожу к подруге», «уезжал на море», «уезжали за границу / за город». Partida del origen.", en: "уходить/уезжать + к + dat.(3): «ухожу к подруге». Departure." } },
          { tag: { es: "за- + за", en: "за- + за" }, text: { es: "заходить/заезжать + за + В.(4) / к + Д.(3) / в + В.(4): «заходил за книгой», «заезжал к другу на дачу», «заезжал в магазин». Entrar de paso.", en: "заходить/заезжать + за + acc.(4): «заходил за книгой». Drop in." } },
          { tag: { es: "под- (подо-) + к", en: "под- (подо-) + к" }, text: { es: "подходить/подъезжать + к + Д.(3): «подхожу к остановке», «подъезжали к станции». Acercarse.", en: "подходить/подъезжать + к + dat.(3): «подхожу к остановке». Approach." } },
          { tag: { es: "от- (ото-) + от", en: "от- (ото-) + от" }, text: { es: "отходить/отъезжать + от + Р.(2): «поезд отходит от перрона», «машина отъезжала от гаража». Apartarse.", en: "отходить/отъезжать + от + gen.(2): «поезд отходит от перрона». Move away." } },
          { tag: { es: "до- + до", en: "до- + до" }, text: { es: "доходить/доезжать + до + Р.(2): «доезжаем до деревни», «доходили пешком до озера». Alcanzar el destino.", en: "доходить/доезжать + до + gen.(2): «доезжаем до деревни». Reach." } },
          { tag: { es: "об- (обо-) + вокруг", en: "об- (обо-) + вокруг" }, text: { es: "обходить/объезжать + вокруг + Р.(2) / В.(4): «обхожу памятник», «объезжаю вокруг города», «обходим все театры». Rodear.", en: "обходить/объезжать + вокруг + gen.(2): «объезжаю вокруг города». Go around." } },
          { tag: { es: "про- + мимо/по/через", en: "про- + мимо/по/через" }, text: { es: "проходить/проезжать + мимо + Р.(2) / по + Д.(3) / через + В.(4): «проезжаем мимо Кремля», «проходим по мосту через реку», «проезжали 500 км в день». Pasar por.", en: "проходить/проезжать + мимо/по/через: «проезжаем мимо Кремля». Pass." } },
          { tag: { es: "пере- + через/по/в/на", en: "пере- + через/по/в/на" }, text: { es: "переходить/переезжать + через + В.(4) / по + Д.(3) / в + В.(4) / на + В.(4): «перехожу через улицу по переходу», «переезжаем в Москву» (mudarse). Cruzar / mudarse.", en: "переходить/переезжать + через/по/в/на: «перехожу через улицу», «переезжаем в Москву». Cross / move." } },
          { tag: { es: "с-+-ся (NUEVA)", en: "с-+-ся (NEW)" }, text: { es: "сходиться(ся)/съезжаться + в/на + В.(4) / из/с + Р.(2) / к/за + Д.(3): «сходятся на площади на митинг», «съезжались на конференцию», «съезжались к друзьям на свадьбу». CONVERGER: un grupo se reúne en un punto.", en: "сходиться/съезжаться + в/на/из/с/к/за: «сходятся на площади». CONVERGE: a group gathers." } },
          { tag: { es: "рас-+-ся (NUEVA)", en: "рас-+-ся (NEW)" }, text: { es: "расходиться(ся)/разъезжаться + в/на + В.(4) / из/с + Р.(2) / по + Д.(3): «расходятся по аудиториям», «разъезжаются из театра по домам». DISPERSARSE: un grupo se separa y va en distintas direcciones.", en: "расходиться/разъезжаться + в/на/из/с/по: «расходятся по аудиториям». DISPERSE: a group scatters." } },
        ],
      },
      rule: {
        es: "La Таблица 2 del libro (págs 166-167) presenta sistemáticamente las 14 formas НСВ prefijadas (sobre la II grupo: ходить/ездить) con su GOBIERNO PREPOSICIONAL fijo. Hasta Урок 5, el estudiante conocía las 12 приставок espaciales sobre la I grupo (СВ: прийти, приехать, уйти...). Ahora la Таблица 2 fija el reverso НСВ de las mismas приставки (приходить, приезжать, уходить...) y, sobre todo, precisa el GOBIERNO PREPOSICIONAL de cada una: cada приставка rige una preposición (o un conjunto de preposiciones) concreta, y el complemento direccional se construye con ella. Las 11 приставок ya conocidas se presentan así con su gobierno. «В- (ВО-)» rige «в + В.(4)»: «входить/въезжать в дом / в гараж» (entrar en). «ВЫ-» rige «из + Р.(2)» o «на + В.(4)»: «выхожу из дома рано утром», «выезжаем из дома в 9 часов», «машина выезжала из гаража» (salir de). «ПРИ-» no rige preposición: el destino va en В.(4) sin preposición: «приходите в гости!», «приезжайте на новоселье!» (llegar a). «У-» rige «к + Д.(3)» o «на + В.(4)» o «за + В.(4)»: «ухожу к подруге», «уезжал на море», «уезжали за границу / за город» (irse a). «ЗА-» rige «за + В.(4)» o «к + Д.(3)» o «в + В.(4)»: «заходил за книгой» (pasar a por), «заезжал к другу на дачу» (pasar a ver a), «заезжал в магазин» (pasar por). «ПОД- (ПОДО-)» rige «к + Д.(3)»: «подхожу к остановке», «подъезжали к станции» (acercarse a). «ОТ- (ОТО-)» rige «от + Р.(2)»: «поезд отходит от перрона», «машина отъезжала от гаража» (apartarse de). «ДО-» rige «до + Р.(2)»: «доезжаем до деревни», «доходили пешком до озера» (alcanzar). «ОБ- (ОБО-)» rige «вокруг + Р.(2)» o directamente В.(4): «обхожу памятник», «объезжаю вокруг города», «обходим все театры» (rodear). «ПРО-» rige «мимо + Р.(2)» o «по + Д.(3)» o «через + В.(4)»: «проезжаем мимо Кремля» (pasar junto a), «проходим по мосту через реку» (pasar por/cruzando), «проезжали 500 км в день» (recorrer una distancia). «ПЕРЕ-» rige «через + В.(4)» o «по + Д.(3)» o «в + В.(4)» o «на + В.(4)»: «перехожу через улицу по переходу» (cruzar por), «переезжаем в Москву» (mudarse a). Las DOS приставка NUEVAS que introduce Урок 6 son las RECÍPROCAS de grupo, que llevan el reflexivo «-ся» y describen el movimiento de un GRUPO que se reúne o se dispersa. «С-...-ся(сь)» (сходиться/съезжаться) significa CONVERGER, reunirse un grupo en un punto: rige «в/на + В.(4)» o «из/с + Р.(2)» o «к/за + Д.(3)»: «сходятся на площади на митинг» (convergen en la plaza para el mitin), «съезжались на конференцию» (confluían en la conferencia), «съезжались к друзьям на свадьбу» (acudían a casa de los amigos para la boda). El matiz es que MULTIPLE sujetos se desplazan HACIA un mismo punto. «РАС-...-ся(сь) / РАЗ-—ся(сь)» (расходиться/разъезжаться) significa DISPERSARSE, separarse un grupo yendo en distintas direcciones: rige «в/на + В.(4)» o «из/с + Р.(2)» o «по + Д.(3)»: «расходятся по аудиториям» (se dispersan por las aulas), «разъезжаются из театра по домам» (se van del teatro a sus casas). El matiz es el inverso: MULTIPLE sujetos se desplazan LEJOS de un punto común, cada uno en su dirección. La trampa del hispanohablante es triple. Primera: el gobierno preposicional es FIJO y no se puede cambiar. El hispanohablante tiende a usar la preposición del español («salir DE casa» → *«выхожу от дома»), pero el ruso fija «вы- + из + Р.(2)»: «выхожу из дома». La memorización del gobierno preposicional de cada приставка es esencial. Segunda: las dos приставка recíprocas (с-+-ся, рас-+-ся) son NUEVAS y no tienen equivalente simple en español: «converger» y «dispersarse» son verbos distintos en español, pero el ruso los genera con приставка + raíz de movimiento + -ся. La marca del grupo es el reflexivo «-ся» y el plural del sujeto. Tercera: la приставка «пере-» tiene DOS sentidos: «cruzar» (перейти через улицу) y «mudarse» (переезжать в Москву — cambiar de residencia). El segundo sentido es muy frecuente en el contexto urbano («новая квартира», «переезжать в новый дом») y el hispanohablante debe aprenderlo como un matiz léxico fijo de «пере-».",
        en: "Table 2 systematically presents the 14 imperfective prefixed forms (on II group) with their FIXED prepositional government. The 11 prefixes from Lesson 5 get their government fixed: в-+в (входить в дом), вы-+из/на (выхожу из дома), при-+— (приходите в гости), у-+к/на/за (ухожу к подруге), за-+за/к/в (заходил за книгой), под-+к (подхожу к остановке), от-+от (отходит от перрона), до-+до (доезжаем до деревни), об-+вокруг (объезжаю вокруг города), про-+мимо/по/через (проезжаем мимо Кремля), пере-+через/по/в/на (перехожу через улицу; переезжаем в Москву = move). TWO NEW reciprocal group prefixes with reflexive «-ся»: «с-+-ся» (сходиться/съезжаться = CONVERGE, a group gathers: «сходятся на площади на митинг») and «рас-+-ся» (расходиться/разъезжаться = DISPERSE, a group scatters: «расходятся по аудиториям»). Trap 1: prepositional government is FIXED («salir de casa» → «выхожу из дома», not *«от дома»). Trap 2: the two reciprocal prefixes are new («converge» / «disperse»). Trap 3: «пере-» has TWO senses: «cross» (перейти через улицу) and «move/relocate» (переезжать в Москву).",
      },
      why: {
        es: "El español usa preposiciones distintas para cada verbo direccional, y cada verbo tiene su propio régimen: «entrar EN», «salir DE», «llegar A», «irse A / DE», «pasar POR», «acercarse A», «apartarse DE», «rodear / dar la vuelta A», «cruzar / atravesar POR», «mudarse A». Cada verbo español es una unidad léxica con su régimen, y el hispanohablante los memoriza uno a uno. El ruso, en cambio, genera TODOS los verbos direccionales con приставки sobre dos raíces (ходить/ездить para el НСВ), y cada приставка tiene un GOBIERNO PREPOSICIONAL fijo que se conserva en todos los verbos que genera. La razón estructural es que el ruso trata la direccionalidad como un campo semántico UNIFICADO: la приставка marca el matiz direccional, la raíz marca el medio, y la preposición marca la relación espacial con el complemento. Para el hispanohablante, la Таблица 2 es la consolidación del sistema: aprender el gobierno preposicional de las 11 приставок ya conocidas y las 2 nuevas recíprocas permite generar todos los verbos НСВ direccionales con su complemento correcto. La pista más útil es la oposición de las preposiciones «de dentro a fuera» (вы- + из) frente a «de fuera a dentro» (в- + в): «выхожу из дома» (salir de casa) frente a «вхожу в дом» (entrar en casa); «выезжаем из гаража» (salir del garaje) frente a «въезжаем в гараж» (entrar en el garaje). La segunda pista es la oposición «acercarse a / apartarse de» (под- + к / от- + от): «подхожу к остановке» (me acerco a la parada) frente a «отхожу от остановки» (me aparto de la parada); «подъезжали к станции» (se acercaban a la estación) frente a «отъезжала от гаража» (se apartaba del garaje). La tercera pista es la oposición «alcanzar / rodear / pasar» (до- + до / об- + вокруг / про- + мимо/по/через): «доезжаем до деревни» (llegamos al pueblo), «объезжаю вокруг города» (rodeo la ciudad), «проезжаем мимо Кремля» (pasamos junto al Kremlin). La cuarta pista son las DOS приставка recíprocas nuevas, que no tienen equivalente simple en español. «С-+-ся» (сходиться/съезжаться = converger) describe un grupo que se reúne en un punto: «сходятся на площади на митинг» (convergen en la plaza para el mitin) — múltiples personas se desplazan HACIA la plaza. «РАС-+-ся» (расходиться/разъезжаться = dispersarse) describe un grupo que se separa yendo en distintas direcciones: «расходятся по аудиториям» (se dispersan por las aulas) — múltiples personas se desplazan LEJOS del punto común, cada una a su aula. El reflexivo «-ся» marca que el sujeto es plural y que la acción es recíproca/dispersa. La quinta pista es el doble sentido de «пере-»: «cruzar» (перейти через улицу = cruzar la calle) y «mudarse» (переезжать в Москву = mudarse a Moscú, cambiar de residencia). El segundo sentido es muy frecuente en el contexto urbano del Урок 6 («новая квартира», «переезжать в новый дом»), y el hispanohablante debe aprenderlo como un matiz léxico fijo: «переезжать» = «mudarse», no «cruzar». La consolidación de la Таблица 2 permite al estudiante producir cualquier verbo direccional НСВ con su complemento correcto, y las dos приставка recíprocas completan el inventario de los matices direccionales del grupo.",
        en: "Spanish uses distinct prepositions for each directional verb («entrar en», «salir de», «llegar a», «pasar por», «acercarse a», «apartarse de»), each memorized separately. Russian generates ALL directional verbs with prefixes on two roots (ходить/ездить for imperfective), and each prefix has a FIXED prepositional government. Most useful clue: the opposition «inside→outside» (вы- + из) vs «outside→inside» (в- + в): «выхожу из дома» vs «вхожу в дом». Second: «approach / move away» (под- + к / от- + от). Third: «reach / go around / pass» (до- + до / об- + вокруг / про- + мимо/по/через). Fourth: the TWO new reciprocal prefixes «с-+-ся» (converge, a group gathers) and «рас-+-ся» (disperse, a group scatters) — marked by reflexive «-ся» and plural subject. Fifth: «пере-» has TWO senses: «cross» (перейти через улицу) and «move/relocate» (переезжать в Москву = move to Moscow, change residence) — very frequent in the urban context of Lesson 6.",
      },
      table: {
        caption: {
          es: "Таблица 2 · 14 приставок НСВ (II grupo) + gobierno preposicional fijo",
          en: "Table 2 · 14 imperfective prefixes (II group) + fixed prepositional government",
        },
        headers: [
          { es: "приставка", en: "prefix" },
          { es: "глагол НСВ", en: "imperfective verb" },
          { es: "preposición", en: "preposition" },
          { es: "ejemplo", en: "example" },
        ],
        rows: [
          { label: { es: "в- (во-)", en: "в- (во-)" }, cells: ["входить/въезжать", "в + В.(4)", "входите в дом! въезжайте в гараж!"] },
          { label: { es: "вы-", en: "вы-" }, cells: ["выходить/выезжать", "из + Р.(2) / на + В.(4)", "выхожу из дома; выезжаем из дома в 9"] },
          { label: { es: "при-", en: "при-" }, cells: ["приходить/приезжать", "— (destino В.4)", "приходите в гости! приезжайте на новоселье!"] },
          { label: { es: "у-", en: "у-" }, cells: ["уходить/уезжать", "к + Д.(3) / на + В.(4) / за + В.(4)", "ухожу к подруге; уезжал на море; за границу"] },
          { label: { es: "за-", en: "за-" }, cells: ["заходить/заезжать", "за + В.(4) / к + Д.(3) / в + В.(4)", "заходил за книгой; заезжал к другу; в магазин"] },
          { label: { es: "под- (подо-)", en: "под- (подо-)" }, cells: ["подходить/подъезжать", "к + Д.(3)", "подхожу к остановке; подъезжали к станции"] },
          { label: { es: "от- (ото-)", en: "от- (ото-)" }, cells: ["отходить/отъезжать", "от + Р.(2)", "поезд отходит от перрона; отъезжала от гаража"] },
          { label: { es: "до-", en: "до-" }, cells: ["доходить/доезжать", "до + Р.(2)", "доезжаем до деревни; доходили до озера"] },
          { label: { es: "об- (обо-)", en: "об- (обо-)" }, cells: ["обходить/объезжать", "вокруг + Р.(2) / В.(4)", "обхожу памятник; объезжаю вокруг города"] },
          { label: { es: "про-", en: "про-" }, cells: ["проходить/проезжать", "мимо/по/через", "проезжаем мимо Кремля; по мосту через реку"] },
          { label: { es: "пере-", en: "пере-" }, cells: ["переходить/переезжать", "через/по/в/на", "перехожу через улицу; переезжаем в Москву"] },
          { label: { es: "с-+-ся (NUEVA)", en: "с-+-ся (NEW)" }, cells: ["сходиться/съезжаться", "в/на/из/с/к/за", "сходятся на площади; съезжались на конференцию"] },
          { label: { es: "рас-+-ся (NUEVA)", en: "рас-+-ся (NEW)" }, cells: ["расходиться/разъезжаться", "в/на/из/с/по", "расходятся по аудиториям; разъезжаются по домам"] },
        ],
      },
      examples: [
        { ru: "Входите, пожалуйста, в дом! Въезжайте в гараж! (в- + в)", es: "¡Entren en la casa, por favor! ¡Entren en el garaje! (entrar en)", en: "Please enter the house! Drive into the garage!" },
        { ru: "Я выхожу из дома рано утром. Мы выезжаем из дома в 9 часов. (вы- + из)", es: "Salgo de casa temprano por la mañana. Salimos de casa a las 9. (salir de)", en: "I leave home early in the morning. We leave home at 9." },
        { ru: "Приходите в гости! Приезжайте на новоселье! (при- + —)", es: "¡Vengan de visita! ¡Vengan a la inauguración de la casa! (llegar a)", en: "Come visit! Come to the housewarming!" },
        { ru: "Студенты сходятся на площади на митинг. (с-+-ся = converger)", es: "Los estudiantes confluyen en la plaza para el mitin. (converger)", en: "Students converge on the square for the rally." },
        { ru: "После спектакля зрители расходятся по домам. (рас-+-ся = dispersarse)", es: "Después de la función, los espectadores se dispersan a sus casas. (dispersarse)", en: "After the performance, the audience disperses home." },
        { ru: "Наша семья переезжает в новую квартиру в Москве. (пере- = mudarse)", es: "Nuestra familia se muda a un piso nuevo en Moscú. (mudarse)", en: "Our family is moving to a new apartment in Moscow." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa: «Salgo de casa temprano por la mañana».", en: "Complete: 'I leave home early in the morning'." },
          ru: "Я выхожу ___ дома рано утром.",
          options: ["из", "в", "к", "от"],
          answer: "из",
          explanation: { es: "«вы-» rige «из + Р.(2)»: «выхожу из дома» (salir de casa). «в» sería «вхожу в дом» (entrar).", en: "«вы-» takes «из + gen.(2)»: «выхожу из дома»." },
          trap: { es: "Trampa: el español «salir de» no se calca con «от»; el ruso fija «из».", en: "Trap: Spanish «salir de» is not «от»; Russian fixes «из»." },
        },
        {
          prompt: { es: "Completa: «Los delegados convergían en la conferencia desde ciudades distintas».", en: "Complete: 'The delegates were converging on the conference from different cities'." },
          ru: "Делегаты съезжались ___ конференцию из разных городов.",
          options: ["на", "в", "к", "из"],
          answer: "на",
          explanation: { es: "Regla: con «сходиться» y «съезжаться» el punto de reunión va con «на»: «съезжались на конференцию».\nAsí se ve: «Делегаты съезжались на конференцию из разных городов.»", en: "Rule: with «сходиться» and «съезжаться» the meeting point takes «на»: «съезжались на конференцию».\nLike this: 'Делегаты съезжались на конференцию из разных городов.'" },
          trap: { es: "Ojo: «к» solo sirve con personas («съезжались к друзьям»); «в» no acompaña a este verbo.", en: "Watch out: «к» is only used with people («съезжались к друзьям»); «в» does not go with this verb." },
        },
        {
          prompt: { es: "Completa: «Nos mudamos a un piso nuevo».", en: "Complete: 'We are moving to a new apartment'." },
          ru: "Мы переезжаем ___ новую квартиру.",
          options: ["в", "через", "из", "от"],
          answer: "в",
          explanation: { es: "«пере-» sentido «mudarse» rige «в + В.(4)»: «переезжаем в новую квартиру» (mudarse a). «через» sería «cruzar».", en: "«пере-» (move) takes «в + acc.(4)»: «переезжаем в новую квартиру»." },
          trap: { es: "Trampa: «через» sería el sentido «cruzar» (перейти через улицу); «mudarse» rige «в».", en: "Trap: «через» would be «cross»; «move» takes «в»." },
        },
      ],
    },

    // ---- 6.4 Las 2 приставки recíprocas de grupo: с-+-ся (converger) y рас-+-ся (dispersarse) ----
    {
      id: "b3l6-reciprocal-prefixes",
      title: {
        es: "Приставки recíprocas de grupo: с-+-ся (сходиться = converger) y рас-+-ся (расходиться = dispersarse)",
        en: "Reciprocal group prefixes: с-+-ся (сходиться = converge) and рас-+-ся (расходиться = disperse)",
      },
      ruleStructured: {
        lead: {
          es: "Урок 6 introduce DOS приставка NUEVAS que describen el movimiento de un GRUPO: las RECÍPROCAS con reflexivo «-ся». «С-...-ся(сь)» (сходиться/съезжаться) significa CONVERGER: múltiples sujetos se desplazan HACIA un mismo punto y se reúnen: «студенты сходятся на площади на митинг» (los estudiantes confluyen en la plaza para el mitin), «делегаты съезжались на конференцию» (los delegados acudían a la conferencia), «гости съезжались к друзьям на свадьбу» (los invitados acudían a casa de los amigos para la boda). «РАС-...-ся(сь) / РАЗ-—ся(сь)» (расходиться/разъезжаться) significa DISPERSARSE: múltiples sujetos se separan y se desplazan LEJOS de un punto común, cada uno en su dirección: «после лекции студенты расходятся по аудиториям» (después de la clase los estudiantes se dispersan por las aulas), «после спектакля зрители разъезжаются из театра по домам» (después de la función los espectadores se van del teatro a sus casas). La pareja с-/рас- es la OPOSICIÓN fundamental converger/dispersarse.",
          en: "Lesson 6 introduces TWO NEW prefixes describing GROUP movement: the RECIPROCALS with reflexive «-ся». «С-...-ся(сь)» (сходиться/съезжаться = CONVERGE): multiple subjects move TOWARD a single point and gather: «студенты сходятся на площади». «РАС-...-ся(сь)» (расходиться/разъезжаться = DISPERSE): multiple subjects separate and move AWAY from a common point, each in their own direction: «зрители расходятся по домам». The pair с-/рас- is the fundamental converge/disperse opposition.",
        },
        points: [
          { tag: { es: "с-+-ся = converger", en: "с-+-ся = converge" }, text: { es: "сходиться(ся)/съезжаться (НСВ) — сойтись(сь)/съехаться (СВ). Múltiples sujetos se desplazan HACIA un punto. Gobierno: в/на + В.(4), из/с + Р.(2), к/за + Д.(3). «сходятся на площади на митинг», «съезжались на конференцию», «съезжались к друзьям на свадьбу».", en: "сходиться/съезжаться (imperfective) — сойтись/съехаться (perfective). Multiple subjects move TOWARD a point." } },
          { tag: { es: "рас-+-ся = dispersarse", en: "рас-+-ся = disperse" }, text: { es: "расходиться(ся)/разъезжаться (НСВ) — разойтись(сь)/разъехаться (СВ). Múltiples sujetos se separan y van LEJOS del punto común. Gobierno: в/на + В.(4), из/с + Р.(2), по + Д.(3). «расходятся по аудиториям», «разъезжаются из театра по домам».", en: "расходиться/разъезжаться (imperfective) — разойтись/разъехаться (perfective). Multiple subjects separate and move AWAY." } },
          { tag: { es: "reflexivo -ся", en: "reflexive -ся" }, text: { es: "La marca del grupo es el reflexivo «-ся» (o «-сь» después de vocal): сходитсяЯ, расходятся. Sin «-ся», «сходить» significa «ir (una vez, ida-vuelta)» (uso especial de по-+II) y «расходить» no se usa. El «-ся» marca que la acción es recíproca/dispersa entre múltiples sujetos.", en: "The group mark is the reflexive «-ся»: сходятся, расходятся. Without «-ся», «сходить» means «go once» (special use)." } },
          { tag: { es: "oposición с-/рас-", en: "opposition с-/рас-" }, text: { es: "«с-+-ся» = HACIA el punto (converger); «рас-+-ся» = LEJOS del punto (dispersarse). Es la oposición fundamental del movimiento de grupo. El libro da el ejemplo del mitin (сходятся) y del final del mitin (расходятся).", en: "«с-+-ся» = TOWARD the point (converge); «рас-+-ся» = AWAY from the point (disperse)." } },
          { tag: { es: "conjugación", en: "conjugation" }, text: { es: "сходиться: схожусь, сходишься, сходятся (НСВ); сойтись: сойдусь, сойдёшься, сойдутся; сошёлся/сошлась (СВ, supletismo ш-). расходиться: расхожусь, расходишься, расходятся (НСВ); разойтись: разойдусь, разойдёшься, разойдутся; разошёлся/разошлась (СВ).", en: "сходиться: схожусь, сходятся (imperfective); сойтись: сойдусь, сойдутся; сошёлся (perfective)." } },
        ],
      },
      rule: {
        es: "Урок 6 introduce DOS приставка NUEVAS que describen el movimiento de un GRUPO y que llevan obligatoriamente el reflexivo «-ся» (o «-сь» después de vocal). Estas приставки no existían en el inventario de Урок 5 (las 12 espaciales) porque su matiz no es direccional en el sentido de «un sujeto hacia un punto», sino RECÍPROCO/DISPERSO: describen lo que hace un GRUPO de sujetos. La PRIMERA es «С-...-ся(сь)» (сходиться/съезжаться en НСВ, сойтись/съехаться en СВ), que significa CONVERGER: múltiples sujetos se desplazan HACIA un mismo punto y se reúnen allí. El libro da tres ejemplos (pág 167): «сходятся на площади на митинг» (convergen en la plaza para el mitin — a pie), «съезжались на конференцию» (acudían a la conferencia — en vehículo), «съезжались к друзьям на свадьбу» (acudían a casa de los amigos para la boda). El matiz es que muchos sujetos, desde distintos puntos de origen, se desplazan todos HACIA un mismo destino, donde se reúnen. El gobierno preposicional es variado: «в/на + В.(4)» (al destino: «на площадь», «на конференцию»), «из/с + Р.(2)» (del origen), «к/за + Д.(3)» (hacia una persona: «к друзьям»). La SEGUNDA es «РАС-...-ся(сь) / РАЗ-—ся(сь)» (расходиться/разъезжаться en НСВ, разойтись/разъехаться en СВ), que significa DISPERSARSE: múltiples sujetos se separan y se desplazan LEJOS de un punto común, cada uno en su dirección. El libro da dos ejemplos: «после лекции студенты расходятся по аудиториям» (después de la clase los estudiantes se dispersan por las aulas — cada uno va a su aula), «после спектакля зрители разъезжаются из театра по домам» (después de la función los espectadores se van del teatro a sus casas — en vehículo). El matiz es el inverso del de «с-+-ся»: muchos sujetos, desde un punto común, se desplazan cada uno en su dirección, dispersándose. El gobierno preposicional es: «в/на + В.(4)» (a un destino), «из/с + Р.(2)» (del punto común: «из театра»), «по + Д.(3)» (por las distintas direcciones: «по аудиториям», «по домам»). La OPOSICIÓN fundamental es «с-+-ся» (HACIA el punto, converger) frente a «рас-+-ся» (LEJOS del punto, dispersarse). Es la oposición que describe el ciclo completo de cualquier reunión: un grupo converge en un punto (сходятся на митинг) y, al terminar, se dispersa (расходятся по домам). El libro lo ilustra con el mitin: la gente «сходится на площади» al principio y «расходится» al final. La marca del grupo es el reflexivo «-ся» (o «-сь» tras vocal). Sin «-ся», el verbo cambia de sentido: «сходить» (sin -ся) es un uso especial de «по-+II grupo» que significa «ir una vez (ida-vuelta)» (сходить в магазин = ir a la tienda y volver); «расходить» (sin -ся) no se usa. El «-ся» marca que la acción es RECÍPROCA/DISPERSA entre múltiples sujetos, y exige el plural del sujeto (студенты, зрители, делегаты, гости). La conjugación tiene el supletismo esperado: «сходиться» (НСВ: схожусь, сходишься, сходятся), «сойтись» (СВ: сойдусь, сойдёшься, сойдутся; pasado сошёлся/сошлась/сошлись — raíz supletiva ш- como en шёл); «расходиться» (НСВ: расхожусь, расходишься, расходятся), «разойтись» (СВ: разойдусь, разойдёшься, разойдутся; pasado разошёлся/разошлась/разошлись). La trampa del hispanohablante es que el español no tiene un mecanismo equivalente: «converger» y «dispersarse» son verbos léxicamente distintos, sin relación formal con «ir» o «venir». El ruso los genera con приставка + raíz de movimiento + -ся, sobre el mismo sistema productivo de los глаголы движения. La pista más útil es el plural del sujeto + el «-ся»: si la frase describe lo que hace un grupo (plural + -ся) y el movimiento es HACIA un punto (converger) → «с-+-ся» (сходятся); si el movimiento es LEJOS del punto (dispersarse) → «рас-+-ся» (расходятся). La segunda pista es la preposición: «по + Д.(3)» (por las aulas, por las casas) es la marca típica de la dispersión, porque «por» implica direcciones múltiples; «на + В.(4)» (a la plaza, a la conferencia) es la marca típica de la convergencia, porque «a» implica un único destino común.",
        en: "Lesson 6 introduces TWO NEW prefixes describing GROUP movement, obligatorily with reflexive «-ся». FIRST: «С-...-ся(сь)» (сходиться/съезжаться imperfective, сойтись/съехаться perfective) = CONVERGE: multiple subjects move TOWARD a single point and gather: «сходятся на площади на митинг», «съезжались на конференцию», «съезжались к друзьям на свадьбу». Government: в/на+acc., из/с+gen., к/за+dat. SECOND: «РАС-...-ся(сь)» (расходиться/разъезжаться imperfective, разойтись/разъехаться perfective) = DISPERSE: multiple subjects separate and move AWAY from a common point: «расходятся по аудиториям», «разъезжаются из театра по домам». Government: в/на+acc., из/с+gen., по+dat. The FUNDAMENTAL OPPOSITION: с-+-ся (toward, converge) vs рас-+-ся (away, disperse) — the cycle of any gathering. Group mark: reflexive «-ся» + plural subject. Without «-ся», «сходить» = «go once» (special по-+II use). Conjugation: suppletive «сошёлся/разошёлся» (ш- root). Trap: Spanish «converge»/«disperse» are lexically distinct; Russian generates them with prefix + motion root + -ся. Clue: plural subject + -ся + toward a point → сходятся; + away → расходятся. Second clue: «по+dat.» (по аудиториям) marks dispersion; «на+acc.» (на площадь) marks convergence.",
      },
      why: {
        es: "El español describe el movimiento de un grupo con verbos léxicamente distintos: «converger», «reunirse», «acudir», «confluir» para el movimiento hacia un punto; «dispersarse», «separarse», «irse cada uno por su lado» para el movimiento lejos de un punto. Cada uno es un verbo independiente sin relación formal con «ir» o «venir». El ruso, en cambio, genera ambos matices con приставка + raíz de movimiento + reflexivo «-ся», sobre el mismo sistema productivo de los глаголы движения que ya conoce el estudiante. La razón estructural es que el ruso trata el movimiento de grupo como una extensión natural del movimiento individual: la приставка «с-» (que históricamente significa «junto, con») + el reflexivo «-ся» genera el matiz «reunirse juntos»; la приставка «рас-»/«раз-» (que históricamente significa «aparte, en distintas direcciones») + el reflexivo «-ся» genera el matiz «separarse en distintas direcciones». El reflexivo «-ся» es la marca de que la acción no la hace un sujeto individual, sino que es RECÍPROCA/DISPERSA entre múltiples sujetos. Para el hispanohablante, la pista más útil es el plural del sujeto + el «-ся»: «студенты сходятся», «зрители расходятся», «делегаты съезжаются», «гости разъезжаются». Si el sujeto es plural y el verbo lleva «-ся», es casi seguro que se trata de un movimiento de grupo, y la elección entre «с-» (converger) y «рас-» (dispersarse) depende de la dirección: HACIA un punto (с-) o LEJOS de un punto (рас-). La segunda pista es la preposición del complemento: «по + Д.(3)» (por las aulas, por las casas) es la marca típica de la dispersión, porque «por» implica que cada sujeto va a un destino distinto (direcciones múltiples); «на + В.(4)» (a la plaza, a la conferencia) es la marca típica de la convergencia, porque «a» implica un único destino común al que todos se dirigen. Así, «расходятся ПО аудиториям» (cada uno a SU aula — dispersión) frente a «сходятся НА площадь» (todos a la MISMA plaza — convergencia). La tercera pista es el contexto temporal: la convergencia suele describir el INICIO de un evento («сходятся на митинг» = llegan para el mitin), mientras que la dispersión suele describir el FINAL («расходятся после митинга» = se van después del mitin). El ciclo completo de cualquier reunión pública se expresa así: «люди сходятся на площадь» (la gente confluye en la plaza) ... «люди расходятся по домам» (la gente se dispersa a sus casas). La consolidación de las dos приставка recíprocas completa el inventario direccional del ruso: junto a las 12 espaciales de Урок 5 (que describen el movimiento de un individuo), las 2 recíprocas de Урок 6 describen el movimiento de un grupo, y el estudiante que las domina puede narrar cualquier escenario colectivo (un mitin, una conferencia, una boda, un espectáculo) con precisión direccional.",
        en: "Spanish describes group movement with lexically distinct verbs: «converge», «gather», «disperse», «separate». Russian generates both nuances with prefix + motion root + reflexive «-ся», on the same productive system. Structural reason: Russian treats group movement as a natural extension of individual movement; «с-» (historically «together, with») + «-ся» = «gather together»; «рас-»/«раз-» (historically «apart») + «-ся» = «separate in different directions». The reflexive «-ся» marks that the action is reciprocal/dispersed among multiple subjects. Clue: plural subject + «-ся» → group movement; toward a point → сходятся (с-); away → расходятся (рас-). Second clue: «по+dat.» (по аудиториям) marks dispersion (each to their own); «на+acc.» (на площадь) marks convergence (all to the same). Third clue: convergence describes the START of an event; dispersion describes the END. The cycle: «люди сходятся на площадь» ... «люди расходятся по домам».",
      },
      table: {
        caption: {
          es: "Таблица · Las 2 приставки recíprocas de grupo (с-+-ся / рас-+-ся)",
          en: "Table · The 2 reciprocal group prefixes (с-+-ся / рас-+-ся)",
        },
        headers: [
          { es: "приставка", en: "prefix" },
          { es: "matiz", en: "nuance" },
          { es: "глагол (НСВ/СВ)", en: "verb (imperfective/perfective)" },
          { es: "ejemplo", en: "example" },
        ],
        rows: [
          { label: { es: "с-+-ся", en: "с-+-ся" }, cells: ["converger (hacia un punto)", "сходиться/сойтись (a pie); съезжаться/съехаться (vehículo)", "студенты сходятся на площади на митинг"] },
          { label: { es: "с-+-ся", en: "с-+-ся" }, cells: ["converger", "съезжаться", "делегаты съезжались на конференцию"] },
          { label: { es: "с-+-ся", en: "с-+-ся" }, cells: ["converger (hacia una persona)", "съезжаться + к + Д.(3)", "гости съезжались к друзьям на свадьбу"] },
          { label: { es: "рас-+-ся", en: "рас-+-ся" }, cells: ["dispersarse (lejos del punto)", "расходиться/разойтись (a pie); разъезжаться/разъехаться (vehículo)", "студенты расходятся по аудиториям"] },
          { label: { es: "рас-+-ся", en: "рас-+-ся" }, cells: ["dispersarse", "разъезжаться + из + Р.(2) + по + Д.(3)", "зрители разъезжаются из театра по домам"] },
          { label: { es: "oposición", en: "opposition" }, cells: ["с-+-ся = HACIA (converger)", "рас-+-ся = LEJOS (dispersarse)", "сходятся на митинг → расходятся после митинга"] },
        ],
      },
      examples: [
        { ru: "Студенты сходятся на площади на митинг. (с-+-ся = converger)", es: "Los estudiantes confluyen en la plaza para el митинг. (converger)", en: "Students converge on the square for the rally." },
        { ru: "Делегаты съезжались на конференцию из разных городов. (с-+-ся, vehículo)", es: "Los delegados acudían a la conferencia desde distintas ciudades. (converger, en vehículo)", en: "Delegates converged on the conference from different cities." },
        { ru: "После лекции студенты расходятся по аудиториям. (рас-+-ся = dispersarse)", es: "Después de la clase los estudiantes se dispersan por las aulas. (dispersarse)", en: "After the lecture students disperse to their classrooms." },
        { ru: "После спектакля зрители разъезжаются из театра по домам. (рас-+-ся, vehículo)", es: "Después de la función los espectadores se van del teatro a sus casas. (dispersarse, en vehículo)", en: "After the performance the audience disperses home from the theater." },
        { ru: "Гости съезжались к друзьям на свадьбу. (с-+-ся + к + Д.3)", es: "Los invitados acudían a casa de los amigos para la boda. (converger hacia una persona)", en: "Guests converged on their friends' home for the wedding." },
        { ru: "Начался сильный дождь, и дети разбежались по домам. (рас-+-ся, correr)", es: "Empezó a llover fuerte y los niños se dispersaron corriendo a sus casas. (dispersarse corriendo)", en: "A heavy rain began and the children scattered home." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa: «Los estudiantes convergen en la plaza».", en: "Complete: 'The students converge on the square'." },
          ru: "Студенты ___ на площади на митинг.",
          options: ["сходятся", "расходятся", "приходят", "уходят"],
          answer: "сходятся",
          explanation: { es: "«с-+-ся» = converger (grupo hacia un punto): «сходятся на площади» (+на+В.4).", en: "«с-+-ся» = converge: «сходятся на площади»." },
          trap: { es: "Trampa: «расходятся» (рас-+-ся) sería dispersarse; «приходят» no tiene -ся (no es recíproca de grupo).", en: "Trap: «расходятся» would be disperse; «приходят» has no -ся." },
        },
        {
          prompt: { es: "Completa: «Después de la función, los espectadores se dispersan a sus casas».", en: "Complete: 'After the show, the spectators disperse to their homes'." },
          ru: "После спектакля зрители ___ по домам.",
          options: ["разъезжаются", "съезжаются", "приезжают", "уезжают"],
          answer: "разъезжаются",
          explanation: { es: "«рас-+-ся» = dispersarse (grupo lejos del punto): «разъезжаются по домам» (+по+Д.3, vehículo).", en: "«рас-+-ся» = disperse: «разъезжаются по домам»." },
          trap: { es: "Trampa: «съезжаются» (с-+-ся) sería converger; aquí el grupo se dispersa → «разъезжаются».", en: "Trap: «съезжаются» would be converge." },
        },
        {
          prompt: { es: "Completa: «Los estudiantes convergen en la plaza para el mitin».", en: "Complete: 'The students converge on the square for the rally'." },
          ru: "Студенты сходят___ на площади на митинг.",
          options: ["ся", "сь", "те", "ть"],
          answer: "ся",
          explanation: { es: "Regla: la partícula «-ся» es la marca de que el grupo se reúne, y después de consonante se escribe «-ся», no «-сь».\nAsí se ve: «Студенты сходятся на площади на митинг.»", en: "Rule: the particle «-ся» marks that the group gathers, and after a consonant it is written «-ся», not «-сь».\nLike this: 'Студенты сходятся на площади на митинг.'" },
          trap: { es: "Ojo: sin «-ся», «сходить» significa «ir una vez (ida y vuelta)»: «сходить в магазин».", en: "Watch out: without «-ся», «сходить» means «go once (there and back)»: «сходить в магазин»." },
        },
      ],
    },

    // ---- 6.5 La EXCEPCIÓN по-: по- + I grupo = СВ inicio; по- + II grupo = СВ actividad limitada ----
    {
      id: "b3l6-po-exception",
      title: {
        es: "La EXCEPCIÓN «по-»: по- + I grupo = СВ inicio; по- + II grupo = СВ actividad limitada (походить = pasear un rato)",
        en: "The «по-» EXCEPTION: по- + I group = perfective start; по- + II group = perfective limited activity (походить = stroll a bit)",
      },
      ruleStructured: {
        lead: {
          es: "La приставка «по-» es la ÚNICA que produce СВ sobre AMBAS bases (I y II grupo), pero con significados DISTINTOS. (1) «ПО- + I группа» (идти, ехать, лететь, бежать, плыть) = СВ de INICIO del movimiento en UNA dirección: «пойти» (empezar a ir a pie), «поехать» (empezar a ir en vehículo), «полететь» (empezar a volar), «побежать» (empezar a correr), «поплыть» (empezar a nadar/navegar). Ejemplos: «школьники сдали экзамены и пошли гулять по Москве» (empezaron a pasear), «друзья встретились и поехали в парк Победы» (se fueron en vehículo al parque), «тренер дал старт, и спортсмены побежали» (empezaron a correr). (2) «ПО- + II группа» (ходить, ездить, летать, бегать, плавать) = СВ de ACTIVIDAD LIMITADA EN TIEMPO (= un poco, durante un rato), en VARIAS direcciones: «походить» (pasear un rato), «поездить» (viajar/viajar un rato), «полетать» (volar un rato), «побегать» (correr un rato), «поплавать» (nadar un rato). Ejemplos: «перед поездкой Татьяна походила по магазинам и купила одежду» (paseó por las tiendas un rato), «хочется поездить по миру и посмотреть разные страны» (viajar por el mundo un rato), «у меня есть мечта — полетать на воздушном шаре» (volar un rato en globo).",
          en: "The prefix «по-» is the ONLY one producing perfective on BOTH bases (I and II group), but with DISTINCT meanings. (1) «ПО- + I group» (идти, ехать...) = perfective of START of movement in ONE direction: «пойти» (start going on foot), «поехать» (start by vehicle), «полететь», «побежать». (2) «ПО- + II group» (ходить, ездить...) = perfective of TIME-LIMITED ACTIVITY (= a bit, for a while), in VARIOUS directions: «походить» (stroll a bit), «поездить» (travel a bit), «полетать» (fly a bit), «побегать» (run a bit), «поплавать» (swim a bit).",
        },
        points: [
          { tag: { es: "по- + I = inicio (СВ)", en: "по- + I = start (perfective)" }, text: { es: "пойти, поехать, полететь, побежать, поплыть = empezar a ir en UNA dirección. Acción puntual de inicio. SIN pareja НСВ regular (el proceso se expresa con «идти» base: «пошёл и шёл 20 минут»).", en: "пойти, поехать = start going in ONE direction. Punctual start. NO regular imperfective pair." } },
          { tag: { es: "по- + II = actividad limitada (СВ)", en: "по- + II = limited activity (perfective)" }, text: { es: "походить, поездить, полетать, побегать, поплавать = hacer el movimiento en VARIAS direcciones durante un rato (= немного). СВ de actividad delimitada en tiempo. Ej.: «походила по магазинам» (paseó un rato por las tiendas).", en: "походить, поездить, полетать = do the movement in VARIOUS directions for a while (= a bit). Perfective of time-delimited activity." } },
          { tag: { es: "por qué СВ en II grupo", en: "why perfective on II group" }, text: { es: "Normalmente приставка + II grupo = НСВ (приходить). Pero «по-» + II grupo = СВ porque «по-» aporta el matiz de LIMITACIÓN TEMPORAL (durante un rato), que cierra la actividad y la hace perfectiva. Es la única приставка con este efecto.", en: "Normally prefix + II group = imperfective (приходить). But «по-» + II = perfective because «по-» adds TIME LIMITATION, closing the activity. Unique effect." } },
          { tag: { es: "marca «по + Д.(3)»", en: "mark «по + dat.(3)»" }, text: { es: "El по-+II suele acompañarse de «по + Д.(3)» (por las tiendas, por el mundo): «походила по магазинам», «поездить по миру». La doble «по» (приставка + preposición) marca la actividad dispersa limitada en tiempo.", en: "по-+II often comes with «по + dat.(3)»: «походила по магазинам», «поездить по миру»." } },
          { tag: { es: "uso especial сходить", en: "special use сходить" }, text: { es: "Sin -ся, «сходить» (с- + II, no по-) tiene un uso especial coloquial: «ir una vez (ida y vuelta)» — «сходить в магазин» (ir a la tienda y volver). Es СВ a pesar de la base II, como по-+II.", en: "Without -ся, «сходить» (с- + II) has a colloquial special use: «go once (round-trip)» — «сходить в магазин»." } },
        ],
      },
      rule: {
        es: "La приставка «по-» es la EXCEPCIÓN más notable del sistema de los глаголы движения prefijados, y el libro la destaca en una nota especial (pág 167). La regla general, establecida en Урок 5, es: приставка + I grupo = СВ (прийти, приехать) y приставка + II grupo = НСВ (приходить, приезжать). La приставка «по-» es la ÚNICA que rompe esta regla, porque produce СВ sobre AMBAS bases, pero con significados DISTINTOS que el estudiante debe aprender a distinguir. El PRIMER caso es «ПО- + I группа» (идти, ехать, лететь, бежать, плыть), que genera el СВ de INICIO del movimiento en UNA dirección: «пойти» (empezar a ir a pie), «поехать» (empezar a ir en vehículo), «полететь» (empezar a volar), «побежать» (empezar a correr), «поплыть» (empezar a nadar/navegar). El matiz es el INICIO puntual del movimiento: el sujeto estaba parado y empieza a moverse en una dirección. El libro da tres ejemplos: «школьники сдали выпускные экзамены и пошли гулять по Москве» (los escolares terminaron los exámenes y empezaron a pasear por Moscú); «друзья встретились около метро и поехали в парк Победы» (los amigos se encontraron cerca del metro y se fueron en vehículo al parque de la Victoria); «тренер дал старт, и спортсмены побежали» (el entrenador dio la salida y los deportistas empezaron a correr). Como vimos en Урок 5, este «пойти» (по-+I) NO tiene pareja НСВ regular, porque el inicio es puntual; el proceso posterior se expresa con el verbo base «идти» (НСВ): «он пошёл в магазин и шёл туда 20 минут» (empezó a ir al almacén y fue durante 20 minutos). El SEGUNDO caso es «ПО- + II группа» (ходить, ездить, летать, бегать, плавать), que genera el СВ de ACTIVIDAD LIMITADA EN TIEMPO (= un poco, durante un rato), en VARIAS direcciones: «походить» (pasear un rato, dar un paseo), «поездить» (viajar un rato, dar una vuelta), «полетать» (volar un rato), «побегать» (correr un rato), «поплавать» (nadar un rato). El matiz es el de una ACTIVIDAD DELIMITADA en el tiempo: el sujeto hace el movimiento (en varias direcciones, disperso) durante un rato, y luego deja de hacerlo. El libro da tres ejemplos: «перед поездкой Татьяна походила по магазинам и купила летнюю одежду» (antes del viaje, Tatiana paseó por las tiendas un rato y compró ropa de verano); «мне очень хочется поездить по миру и посмотреть разные страны» (tengo muchas ganas de viajar por el mundo un rato y ver distintos países); «у меня есть мечта — полетать на воздушном шаре» (tengo un sueño: volar un rato en globo). La razón por la que «по- + II grupo» es СВ (y no НСВ como las demás приставки sobre II) es que «по-» aporta el matiz de LIMITACIÓN TEMPORAL: la actividad dura «un rato» y luego se cierra, lo que la hace perfectiva (delimitada). Es la única приставка con este efecto de delimitación temporal sobre la base II grupo, y por eso es la excepción. La marca típica del «по-+II» es la doble «по»: la приставка «по-» + la preposición «по + Д.(3)» (por las tiendas, por el mundo): «походила по магазинам», «поездить по миру», «побегать по парку». La doble «по» marca la actividad dispersa (varias direcciones) limitada en tiempo. El libro menciona también un USO ESPECIAL coloquial de «сходить» (sin -ся): «сходить в магазин» = ir a la tienda una vez (ida y vuelta). Este «сходить» es СВ a pesar de la base II grupo, como el «по-+II», y significa «ir una vez» (un único recorrido ida-vuelta). Es un uso coloquial muy frecuente: «я схожу в магазин за хлебом» (voy a la tienda a por pan y vuelvo). La trampa del hispanohablante es doble. Primera: confundir «по-+I» (inicio, una dirección) con «по-+II» (actividad limitada, varias direcciones). El español traduce ambos como «ir / irse / empezar a ir», pero el ruso distingue: «пошёл в магазин» (empezó a ir al almacén, una dirección, по-+I) frente a «походил по магазинам» (paseó por las tiendas un rato, varias direcciones, по-+II). La marca es la base: si es «пойти/поехать» (raíz I: -йти, -ехать) → inicio una dirección; si es «походить/поездить» (raíz II: -ходить, -ездить) → actividad limitada varias direcciones. Segunda: el matiz de «actividad limitada (= un rato)» es ajeno al español, que usa adverbios («un rato», «un poco») o perífrasis («dar un paseo», «dar una vuelta»). El ruso lo codifica en el verbo: «походить» = «pasear un rato», «поплавать» = «nadar un rato», «полетать» = «volar un rato». El diagnóstico es: si la frase expresa una actividad de movimiento disperso, limitada en tiempo, sin destino único → «по- + II grupo» (походить, поездить, полетать, побегать, поплавать).",
        en: "The prefix «по-» is the most notable EXCEPTION (highlighted on pág 167). The general rule (Lesson 5): prefix + I = perfective (прийти); prefix + II = imperfective (приходить). «По-» is the ONLY prefix breaking this, producing perfective on BOTH bases with DISTINCT meanings. FIRST: «ПО- + I group» (идти, ехать...) = perfective of START in ONE direction: «пойти» (start going on foot), «поехать», «полететь», «побежать». Punctual start. No regular imperfective pair (process uses base «идти»). Examples: «пошли гулять» (started walking), «поехали в парк» (set off to the park). SECOND: «ПО- + II group» (ходить, ездить...) = perfective of TIME-LIMITED ACTIVITY (= a bit, for a while), in VARIOUS directions: «походить» (stroll a bit), «поездить» (travel a bit), «полетать» (fly a bit), «побегать» (run a bit), «поплавать» (swim a bit). Examples: «походила по магазинам» (strolled the shops a bit), «поездить по миру» (travel the world a bit), «полетать на воздушном шаре» (fly a balloon a bit). WHY perfective on II: «по-» adds TIME LIMITATION, closing the activity. Mark: double «по» (prefix + preposition «по+dat.»): «походила по магазинам». Special colloquial use: «сходить в магазин» = go once (round-trip), also perfective on II. Trap 1: confuse по-+I (start, one direction) with по-+II (limited activity, various directions). Mark: root I (-йти, -ехать) → start; root II (-ходить, -ездить) → limited activity. Trap 2: the «a bit» nuance is alien to Spanish; Russian encodes it in the verb.",
      },
      why: {
        es: "El español expresa el inicio del movimiento con perífrasis («empezar a ir», «ponerse en marcha», «irse») y la actividad limitada en tiempo con adverbios o sustantivos («ir un rato», «dar un paseo», «dar una vuelta», «nadar un poco»). Cada matiz requiere una construcción distinta, y el verbo principal sigue siendo «ir» o el verbo de movimiento correspondiente. El ruso, en cambio, codifica AMBOS matices en el verbo mediante la приставка «по-» sobre bases distintas: «по-+I» (пойти, поехать) codifica el inicio puntual; «по-+II» (походить, поездить) codifica la actividad limitada en tiempo. La razón estructural es que el ruso trata la LIMITACIÓN temporal como una categoría aspectual: una actividad delimitada en el tiempo (que empezó y terminó) es perfectiva (СВ), aunque la actividad sea dispersa (varias direcciones, base II). La приставка «по-» es la única que aporta este matiz de delimitación temporal, y por eso produce СВ sobre la base II grupo (que normalmente daría НСВ con otras приставки). Para el hispanohablante, la pista más útil es la BASE del verbo: si la raíz es del tipo «пойти, поехать, полететь, побежать» (infinitivo en -ть sobre la raíz I: -йти, -ехать, -лететь) → inicio en una dirección (по-+I); si la raíz es del tipo «походить, поездить, полетать, побегать» (infinitivo en -ть sobre la raíz II: -ходить, -ездить, -летать) → actividad limitada en varias direcciones (по-+II). La marca fonética es clara: «пойти» (una sílaba -йти) frente a «походить» (dos sílabas -ходить); «поехать» (-ехать) frente a «поездить» (-ездить). La segunda pista es el complemento: «по-+II» suele llevar «по + Д.(3)» (por las tiendas, por el mundo, por el parque), marcando la dispersión; «по-+I» suele llevar un destino en В.(4) (al almacén, al parque, a Moscú), marcando la dirección única. Así, «походила ПО магазинам» (por las tiendas, dispersión, по-+II) frente a «пошла В магазин» (al almacén, dirección, по-+I). La tercera pista es el matiz temporal: «по-+II» implica siempre «un rato / un poco / durante un tiempo», que el español expresa con adverbios. Si la frase admite «un rato» o «dar una vuelta», es «по-+II»: «походить по парку» = dar un paseo por el parque (un rato); «поплавать в море» = nadar un rato en el mar; «полетать на воздушном шаре» = volar un rato en globo. El uso especial coloquial «сходить в магазин» (ir una vez, ida-vuelta) es otra excepción de СВ sobre base II, pero con el matiz de «un único recorrido completado» (no actividad dispersa). La consolidación de la excepción «по-» permite al estudiante distinguir los DOS tipos de СВ sobre bases distintas y produce el matiz de «actividad limitada» que es tan frecuente en el ruso cotidiano («я немного походил», «он поездил по городу») y que el español expresa con adverbios separados.",
        en: "Spanish expresses movement start with periphrases («start going», «set off») and time-limited activity with adverbs or nouns («go a bit», «take a stroll», «take a spin»). Russian encodes BOTH nuances in the verb via «по-» on distinct bases: по-+I (пойти) = punctual start; по-+II (походить) = time-limited activity. Structural reason: Russian treats TIME LIMITATION as an aspectual category — a time-delimited activity is perfective even if dispersed (base II). «По-» is the only prefix adding this temporal delimitation, so it produces perfective on base II. Clue: the ROOT — «пойти, поехать» (root I: -йти, -ехать) → start, one direction; «походить, поездить» (root II: -ходить, -ездить) → limited activity, various directions. Second clue: complement — по-+II takes «по+dat.» (по магазинам, dispersión); по-+I takes a destination В.(4) (в магазин, direction). Third clue: temporal nuance «a bit / for a while» → по-+II. Special colloquial «сходить в магазин» = go once (round-trip), also perfective on II.",
      },
      table: {
        caption: {
          es: "Таблица · La EXCEPCIÓN «по-»: по-+I (inicio) vs по-+II (actividad limitada)",
          en: "Table · The «по-» EXCEPTION: по-+I (start) vs по-+II (limited activity)",
        },
        headers: [
          { es: "base", en: "base" },
          { es: "приставка+base", en: "prefix+base" },
          { es: "matiz", en: "nuance" },
          { es: "ejemplo", en: "example" },
        ],
        rows: [
          { label: { es: "I группа (идти)", en: "I group (идти)" }, cells: ["пойти", "СВ inicio, una dirección", "школьники пошли гулять по Москве (empezaron a pasear)"] },
          { label: { es: "I группа (ехать)", en: "I group (ехать)" }, cells: ["поехать", "СВ inicio, una dirección (vehículo)", "друзья поехали в парк Победы (se fueron al parque)"] },
          { label: { es: "I группа (бежать)", en: "I group (бежать)" }, cells: ["побежать", "СВ inicio, una dirección (correr)", "спортсмены побежали (empezaron a correr)"] },
          { label: { es: "II группа (ходить)", en: "II group (ходить)" }, cells: ["походить", "СВ actividad limitada, varias direcciones", "Татьяна походила по магазинам (paseó un rato por las tiendas)"] },
          { label: { es: "II группа (ездить)", en: "II group (ездить)" }, cells: ["поездить", "СВ actividad limitada (vehículo)", "хочется поездить по миру (viajar un rato por el mundo)"] },
          { label: { es: "II группа (летать)", en: "II group (летать)" }, cells: ["полетать", "СВ actividad limitada (volar)", "мечта — полетать на воздушном шаре (volar un rato en globo)"] },
          { label: { es: "excepción сходить", en: "exception сходить" }, cells: ["сходить (с-+II)", "СВ ir una vez (ida-vuelta), coloquial", "сходить в магазин за хлебом (ir a por pan y volver)"] },
        ],
      },
      examples: [
        { ru: "Школьники сдали экзамены и пошли гулять по Москве. (по-+I = inicio)", es: "Los escolares terminaron los exámenes y se pusieron a pasear por Moscú. (inicio)", en: "Students finished exams and set off to walk around Moscow." },
        { ru: "Друзья встретились около метро и поехали в парк Победы. (по-+I = inicio, vehículo)", es: "Los amigos se encontraron cerca del metro y se fueron en vehículo al parque de la Victoria. (inicio, vehículo)", en: "Friends met near the metro and drove to Victory Park." },
        { ru: "Перед поездкой Татьяна походила по магазинам и купила летнюю одежду. (по-+II = actividad limitada)", es: "Antes del viaje, Tatiana paseó un rato por las tiendas y compró ropa de verano. (actividad limitada)", en: "Before the trip, Tatiana strolled the shops a bit and bought summer clothes." },
        { ru: "Мне очень хочется поездить по миру и посмотреть разные страны. (по-+II = viajar un rato)", es: "Tengo muchas ganas de viajar un rato por el mundo y ver distintos países. (viajar un rato)", en: "I really want to travel the world a bit and see different countries." },
        { ru: "У меня есть мечта — полетать на воздушном шаре. (по-+II = volar un rato)", es: "Tengo un sueño: volar un rato en globo. (volar un rato)", en: "I have a dream — to fly a hot air balloon a bit." },
        { ru: "Я схожу в магазин за хлебом и вернусь. (сходить = ir una vez, coloquial)", es: "Voy a la tienda a por pan y vuelvo. (ir una vez)", en: "I'll pop to the store for bread and come back." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa: «Los escolares empezaron a pasear por Moscú».", en: "Complete: 'The schoolchildren started walking around Moscow'." },
          ru: "Школьники ___ гулять по Москве.",
          options: ["пошли", "походили", "ходили", "шли"],
          answer: "пошли",
          explanation: { es: "Inicio del movimiento en una dirección → по-+I: «пошли» (empezaron a ir). «походили» sería actividad limitada (pasearon un rato).", en: "Start in one direction → по-+I: «пошли». «походили» would be limited activity." },
          trap: { es: "Trampa: «походили» (по-+II) sería «pasearon un rato» (actividad dispersa limitada); aquí es inicio → «пошли».", en: "Trap: «походили» would be «strolled a bit»; here it is a start." },
        },
        {
          prompt: { es: "Completa: «Tatiana paseó un rato por las tiendas».", en: "Complete: 'Tatiana walked around the shops for a while'." },
          ru: "Татьяна ___ по магазинам и купила одежду.",
          options: ["походила", "пошла", "ходила", "шла"],
          answer: "походила",
          explanation: { es: "Actividad limitada en tiempo, varias direcciones («por las tiendas», «un rato») → по-+II: «походила по магазинам».", en: "Time-limited activity, various directions → по-+II: «походила»." },
          trap: { es: "Trampa: «пошла» (по-+I) sería «se fue a» (dirección única); aquí es actividad dispersa → «походила».", en: "Trap: «пошла» would be «went to» (one direction)." },
        },
        {
          prompt: { es: "La regla dice que un prefijo sobre «ходить» da un verbo imperfectivo. ¿Por qué «походить» es perfectivo?", en: "The rule says a prefix on «ходить» gives an imperfective verb. Why is «походить» perfective?" },
          ru: "«походить» es perfectivo porque «по-» aporta el matiz de ___.",
          options: ["un rato de actividad", "una sola dirección", "un inicio puntual", "una llegada al destino"],
          answer: "un rato de actividad",
          explanation: { es: "Regla: «по-» sobre «ходить» (el verbo de ir en varias direcciones) significa «durante un rato»: la actividad queda cerrada y por eso el verbo es perfectivo.\nAsí se ve: «Татьяна походила по магазинам и купила одежду.»", en: "Rule: «по-» on «ходить» (the verb for going in several directions) means «for a while»: the activity is closed, and that makes the verb perfective.\nLike this: 'Татьяна походила по магазинам и купила одежду.'" },
          trap: { es: "Ojo: «по-» sobre «идти» («пойти») significa empezar a ir, no un rato de actividad.", en: "Watch out: «по-» on «идти» («пойти») means to start going, not a while of activity." },
        },
      ],
    },

    // ---- 6.6 Переносные значения: идти/везти/вести/носить (usos figurados) ----
    {
      id: "b3l6-figurative",
      title: {
        es: "Переносные значения: идти/везти/вести/носить (usos figurados de los глаголы движения)",
        en: "Figurative meanings: идти/везти/вести/носить (figurative uses of motion verbs)",
      },
      ruleStructured: {
        lead: {
          es: "Los глаголы движения dejan de describir desplazamiento físico y pasan a usarse metafóricamente (ПЕРЕНОСНЫЕ ЗНАЧЕНИЯ). Cuatro verbos básicos tienen usos figurados muy frecuentes. (1) ИДТИ: «часы идут» (el reloj funciona), «время идёт / годы идут» (el tiempo pasa), «поезд/автобус/трамвай идёт» (el transporte circula por su ruta), «спектакль/фильм/занятия идут» (la obra/película/clase se celebra), «идёт дождь / идёт снег» (llueve / nieva), «причёска/платье идёт кому?(3)» (el peinado/vestido le sienta bien a alguien). (2) ВЕЗТИ (impersonal, siempre НСВ): «кому?(3) везёт / не везёт» (alguien tiene / no tiene suerte), «повезло / не повезло» (tuvo / no tuvo suerte): «ему повезло, он выиграл миллион». (3) ВЕСТИ: «вести себя (как? хорошо/плохо)» (comportarse), «вести/водить машину» (conducir), «вести урок/занятие/спор/разговор/дискуссию/исследования» (dirigir/conducir). (4) НОСИТЬ: «носить имя/фамилию» (llevar un nombre/apellido), «носить очки/одежду/джинсы/бороду/усы/причёску» (llevar puesto).",
          en: "Motion verbs stop describing physical displacement and are used metaphorically (FIGURATIVE MEANINGS). Four basic verbs have frequent figurative uses. (1) ИДТИ: часы идут (clock works), время идёт (time passes), поезд идёт (runs on route), спектакль идёт (play is on), идёт дождь (it rains), причёска идёт кому?(3) (suits someone). (2) ВЕЗТИ (impersonal, always imperfective): кому?(3) везёт/не везёт (is lucky/unlucky), повезло (was lucky). (3) ВЕСТИ: вести себя (behave), вести машину (drive), вести урок/разговор (conduct). (4) НОСИТЬ: носить имя/фамилию (bear a name), носить очки/бороду (wear).",
        },
        points: [
          { tag: { es: "идти: tiempo/funcionamiento", en: "идти: time/functioning" }, text: { es: "«часы идут» (el reloj funciona), «эти часы всегда идут правильно»; «время идёт / годы идут» (el tiempo pasa, los años pasan); «как быстро идёт время!». Uso figurado: el «movimiento» del tiempo o del mecanismo.", en: "«часы идут» (clock works); «время идёт» (time passes). Figurative: the «movement» of time or mechanism." } },
          { tag: { es: "идти: transporte/eventos", en: "идти: transport/events" }, text: { es: "«поезд идёт / автобус идёт / трамвай идёт» (el transporte circula por su ruta); «спектакль идёт / фильм идёт / занятия идут» (la obra/película/clase se celebra, está en cartel); «в Москве идут дожди» (en Moscú llueve).", en: "«поезд идёт» (runs on route); «спектакль идёт» (play is on); «идут дожди» (it rains)." } },
          { tag: { es: "идти: lluvia/nieve", en: "идти: rain/snow" }, text: { es: "«идёт дождь / идёт снег» (llueve / nieva). Construcción impersonal: el sujeto es la precipitación (дождь, снег), el verbo «идёт» (3.ª sg.). «Посмотри в окно, идёт первый снег!»", en: "«идёт дождь / идёт снег» (it rains / snows). Impersonal: subject is the precipitation." } },
          { tag: { es: "идти: sentar bien", en: "идти: suit" }, text: { es: "«причёска идёт кому?(3) / платье идёт / костюм идёт» (el peinado/vestido/traje le sienta bien a alguien). Gobierno: кому? + Д.(3). «Тебе так идёт новая причёска!» (¡tu peinado nuevo te sienta tan bien!).", en: "«причёска идёт кому?(3)» (suits someone). Government: кому? + dat.(3)." } },
          { tag: { es: "везти: suerte (impersonal)", en: "везти: luck (impersonal)" }, text: { es: "«кому?(3) везёт / не везёт» (НСВ, siempre presente: alguien tiene/no tiene suerte); «повезло / не повезло» (pasado neutro: tuvo/no tuvo suerte). «Ему повезло, он выиграл миллион рублей!» «Мне не везёт, я всегда опаздываю на автобус». Gobierno: кому? + Д.(3).", en: "«кому?(3) везёт / не везёт» (imperfective, present: is lucky); «повезло» (past neuter: was lucky). Government: кому? + dat.(3)." } },
          { tag: { es: "вести: comportarse/conducir/dirigir", en: "вести: behave/drive/conduct" }, text: { es: "«вести себя (как? хорошо/плохо)» (comportarse); «вести/водить машину» (conducir un coche: «Антон хорошо водит машину»); «вести урок, занятие, спор, разговор, дискуссию, исследования» (dirigir una clase, debate, conversación, investigación).", en: "«вести себя» (behave); «вести машину» (drive); «вести урок/разговор/исследования» (conduct)." } },
          { tag: { es: "носить: llevar nombre/llevar puesto", en: "носить: bear name/wear" }, text: { es: "«носить имя, фамилию» (llevar un nombre, apellido: «зал носит имя Чайковского», «носит фамилию мужа»); «носить очки, одежду, джинсы, бороду, усы, причёску» (llevar gafas, ropa, vaqueros, barba, bigote, peinado: «Джеймс Бонд всегда носит шляпу и очки»).", en: "«носить имя/фамилию» (bear a name); «носить очки/бороду/усы» (wear glasses/beard)." } },
        ],
      },
      rule: {
        es: "Los глаголы движения rusos tienen, además de sus usos literales de desplazamiento físico, un rico campo de ПЕРЕНОСНЫЕ ЗНАЧЕНИЯ (valores figurados) en los que dejan de describir movimiento y pasan a usarse metafóricamente. Урок 6 (págs 172-173) presenta los cuatro verbos básicos con sus usos figurados más frecuentes, que aparecen constantemente en cualquier texto ruso cotidiano, literario o periodístico. El PRIMERO es «ИДТИ», el verbo de movimiento a pie más básico, que en sentido figurado describe el «movimiento» o «funcionamiento» de procesos, mecanismos, eventos y precipitaciones. Sus usos figurados son: «часы идут» (el reloj funciona, anda bien: «эти часы всегда идут правильно»); «время идёт / годы идут» (el tiempo pasa, los años transcurren: «как быстро идёт время!»); «поезд идёт / автобус идёт / трамвай идёт» (el tren/autobús/tranvía circula por su ruta, hace su recorrido); «спектакль идёт / фильм идёт / занятия идут» (la obra de teatro/la película/la clase se celebra, está en cartel o en marcha: «в Москве идут пьесы Чехова»); «идёт дождь / идёт снег» (llueve / nieva — construcción impersonal donde el sujeto es la precipitación y el verbo va en 3.ª persona del singular: «посмотри в окно, идёт первый снег!»); «причёска идёт / платье идёт / костюм идёт кому?(3)» (el peinado/vestido/traje le sienta bien, le favorece a alguien: «тебе так идёт новая причёска!» — el gobierno es «кому? + Д.(3)»). El SEGUNDO es «ВЕЗТИ» (transportar en vehículo), que en sentido figurado se usa como verbo IMPERSONAL de la SUERTE, siempre en НСВ. «Кому?(3) везёт / не везёт» (alguien tiene / no tiene suerte — presente НСВ): «ему везёт в жизни» (tiene suerte en la vida); «мне не везёт» (no tengo suerte). «Повезло / не повезло» (tuvo / no tuvo suerte — pasado neutro singular, sin sujeto): «ему повезло, он выиграл миллион рублей!» (tuvo suerte, ganó un millón de rublos); «мне не повезло, я опоздал на автобус» (no tuve suerte, llegué tarde al autobús). El gobierno es siempre «кому? + Д.(3)» (a alguien). Es un uso exclusivamente impersonal: el sujeto lógico (la persona con suerte) va en dativo, y el verbo va en 3.ª persona singular (везёт) o en neutro singular pasado (повезло). El TERCERO es «ВЕСТИ» (conducir/llevar de la mano), que en sentido figurado describe la ACCIÓN de dirigir, conducir o gestionar algo. Sus usos son: «вести себя (как? хорошо/плохо)» (comportarse — con adverbio de modo: «он ведёт себя хорошо / плохо»); «вести / водить машину» (conducir un coche — «Антон хорошо водит машину, он никогда не разговаривает по телефону, когда ведёт машину»); «вести урок, занятие, спор, разговор, дискуссию, исследования» (dirigir una clase, una sesión, una disputa, una conversación, un debate, una investigación — «преподаватели ведут дискуссию о едином экзамене»). El CUARTO es «НОСИТЬ» (llevar en mano, habitual), que en sentido figurado describe el hecho de LLEVAR PUESTO o LLEVAR UN NOMBRE. Sus usos son: «носить имя, фамилию» (llevar un nombre, un apellido: «концертный зал носит имя композитора Чайковского», «моя подруга вышла замуж и теперь носит фамилию мужа»); «носить очки, одежду, джинсы, бороду, усы, причёску» (llevar gafas, ropa, vaqueros, barba, bigote, peinado: «Джеймс Бонд всегда носит большую шляпу и тёмные очки», «наш преподаватель носит усы и бороду»). La trampa del hispanohablante es que estos usos figurados NO se traducen con el verbo «ir / llevar / conducir» del español, sino con verbos léxicamente distintos. Así, «часы идут» = «el reloj funciona» (no *«el reloj va»); «время идёт» = «el tiempo pasa» (no *«el tiempo va»); «поезд идёт» = «el tren circula» (no *«el tren va»); «спектакль идёт» = «la obra se representa / está en cartel» (no *«la obra va»); «идёт дождь» = «llueve» (no *«va lluvia»); «причёска идёт» = «el peinado sienta bien» (no *«el peinado va»); «везёт» = «tiene suerte» (no *«transporta»); «вести себя» = «comportarse» (no *«conducirse»); «вести машину» = «conducir» (aceptable); «вести разговор» = «mantener una conversación» (no *«conducir una conversación»); «носить имя» = «llevar el nombre» (aceptable); «носить очки» = «llevar gafas» (aceptable). La consolidación de los переносные valores permite al estudiante reconocer estos usos en cualquier texto y dejar de traducir literalmente «идёт» como «va» cuando el contexto es figurado.",
        en: "Russian motion verbs have, besides literal displacement uses, a rich field of FIGURATIVE MEANINGS where they stop describing movement and are used metaphorically. Lesson 6 presents four basic verbs with their frequent figurative uses. FIRST: «ИДТИ» (go on foot) — figurative: «часы идут» (clock works), «время идёт» (time passes), «поезд идёт» (runs on route), «спектакль идёт» (play is on), «идёт дождь» (it rains, impersonal), «причёска идёт кому?(3)» (suits someone). SECOND: «ВЕЗТИ» (transport) — figurative impersonal of LUCK, always imperfective: «кому?(3) везёт/не везёт» (is lucky), «повезло» (was lucky). Government: кому? + dat.(3). THIRD: «ВЕСТИ» (lead) — figurative: «вести себя» (behave), «вести машину» (drive), «вести урок/разговор/исследования» (conduct). FOURTH: «НОСИТЬ» (carry) — figurative: «носить имя/фамилию» (bear a name), «носить очки/бороду/усы» (wear). Trap: these do NOT translate with Spanish «ir/llevar/conducir» but with lexically distinct verbs («funciona», «pasa», «circula», «llueve», «sienta bien», «tiene suerte», «comportarse»).",
      },
      why: {
        es: "El español usa verbos léxicamente distintos para los conceptos que el ruso expresa con los глаголы движения en sentido figurado. Para el funcionamiento del reloj: «funciona» (no «va»); para el paso del tiempo: «pasa» (no «va»); para la circulación del transporte: «circula / hace su recorrido» (no «va», aunque «va» es posible); para la celebración de un evento: «se celebra / está en cartel / se representa» (no «va»); para la precipitación: «llueve / nieva» (verbos impersonales propios, no «va lluvia»); para el favor de un peinado: «sienta bien / queda bien / favorece» (no «va»); para la suerte: «tiene suerte / le toca» (no «transporta»); para el comportamiento: «se comporta» (no «se conduce»); para la conversación: «mantiene / sostiene» (no «conduce»); para el nombre: «lleva / tiene» (aceptable); para la ropa: «lleva (puesto)» (aceptable). El ruso, en cambio, conserva los CUATRO verbos de movimiento básicos (идти, везти, вести, носить) y los usa metafóricamente para todos estos conceptos. La razón estructural es que el ruso trata el movimiento como una METÁFORA PRIMARIA: el «movimiento» del tiempo, del mecanismo, del transporte, del evento, de la precipitación, de la suerte (que «llega»), del comportamiento (que «se dirige»), del nombre (que «se lleva») son extensiones naturales del movimiento físico. El verbo «идти» (ir a pie) se extiende a todo lo que «fluye» o «transcurre»; «везти» (transportar) se extiende a la suerte (la suerte «transporta» al favorecido); «вести» (conducir) se extiende a la dirección de actividades; «носить» (llevar en mano) se extiende a todo lo que se «lleva puesto» o «se lleva como atributo». Para el hispanohablante, la pista más útil es reconocer que «идёт» NO siempre significa «va»: si el sujeto es «часы» → «funciona»; si es «время / годы» → «pasa»; si es «поезд / автобус» → «circula»; si es «спектакль / фильм» → «se celebra»; si es «дождь / снег» → «llueve / nieva»; si es «причёска / платье» + «кому?(3)» → «sienta bien». La segunda pista es la construcción impersonal de la suerte: «кому?(3) везёт / повезло» es siempre impersonal (dativo + 3.ª sg.), y no se traduce con «transporta» sino con «tiene suerte». La tercera pista es «вести себя» (comportarse), que es una expresión fijada: «вести» + refl. «себя» + adverbio de modo (хорошо/плохо). La cuarta pista es «носить» para los atributos permanentes o habituales: «носить очки» (llevar gafas habitualmente), «носить бороду» (llevar barba), «носить имя» (llevar un nombre). La consolidación de los переносные values es esencial porque aparecen constantemente en el ruso cotidiano: «идёт дождь», «время идёт», «мне не везёт», «вести себя хорошо», «носить фамилию мужа» son frases que el estudiante encontrará en cualquier texto, y que deben leerse con el sentido figurado, no con el literal de movimiento físico.",
        en: "Spanish uses lexically distinct verbs for concepts Russian expresses with motion verbs figuratively: «funciona» (clock), «pasa» (time), «circula» (transport), «se celebra» (event), «llueve» (rain), «sienta bien» (hairstyle), «tiene suerte» (luck), «se comporta» (behave), «mantiene» (conversation), «lleva» (name/clothes). Russian conserves the four basic motion verbs and uses them metaphorically. Structural reason: Russian treats movement as a PRIMARY METAPHOR — the «movement» of time, mechanism, transport, event, precipitation, luck, behavior, name are natural extensions of physical movement. Clue 1: «идёт» does not always mean «va» — if subject is часы → funciona; время → pasa; поезд → circula; спектакль → se celebra; дождь → llueve; причёска + кому?(3) → sienta bien. Clue 2: «кому?(3) везёт/повезло» is impersonal (dative + 3rd sg.) = «has luck». Clue 3: «вести себя» = behave (fixed expression). Clue 4: «носить» for permanent/habitual attributes (glasses, beard, name).",
      },
      table: {
        caption: {
          es: "Таблица · Переносные значения: идти/везти/вести/носить (usos figurados)",
          en: "Table · Figurative meanings: идти/везти/вести/носить",
        },
        headers: [
          { es: "verbo", en: "verb" },
          { es: "sujeto", en: "subject" },
          { es: "significado figurado", en: "figurative meaning" },
          { es: "ejemplo", en: "example" },
        ],
        rows: [
          { label: { es: "идти", en: "идти" }, cells: ["часы", "funciona", "часы идут правильно (el reloj funciona bien)"] },
          { label: { es: "идти", en: "идти" }, cells: ["время / годы", "pasa", "как быстро идёт время! (¡qué rápido pasa el tiempo!)"] },
          { label: { es: "идти", en: "идти" }, cells: ["поезд / автобус", "circula (por su ruta)", "поезд идёт до моего дома (llega a mi casa)"] },
          { label: { es: "идти", en: "идти" }, cells: ["спектакль / фильм", "se celebra / está en cartel", "в театрах идёт «Чайка» (se representa La gaviota)"] },
          { label: { es: "идти", en: "идти" }, cells: ["дождь / снег", "llueve / nieva (impersonal)", "на улице идёт дождь! (¡llueve!)"] },
          { label: { es: "идти", en: "идти" }, cells: ["причёска / платье", "sienta bien (кому? Д.3)", "тебе идёт новая причёска (te sienta bien)"] },
          { label: { es: "везти", en: "везти" }, cells: ["— (impersonal)", "tener suerte (кому? Д.3)", "ему повезло, выиграл миллион (tuvo suerte)"] },
          { label: { es: "вести", en: "вести" }, cells: ["себя", "comportarse (как? хорошо/плохо)", "он ведёт себя хорошо (se comporta bien)"] },
          { label: { es: "вести", en: "вести" }, cells: ["машину", "conducir", "Антон хорошо водит машину (conduce bien)"] },
          { label: { es: "вести", en: "вести" }, cells: ["урок/разговор/исследования", "dirigir / conducir", "ведут дискуссию (mantienen un debate)"] },
          { label: { es: "носить", en: "носить" }, cells: ["имя / фамилию", "llevar un nombre", "зал носит имя Чайковского (lleva el nombre de Chaikovski)"] },
          { label: { es: "носить", en: "носить" }, cells: ["очки/бороду/усы/одежду", "llevar puesto", "носит очки и бороду (lleva gafas y barba)"] },
        ],
      },
      examples: [
        { ru: "Эти часы всегда идут правильно. Как быстро идёт время! (идти: funciona / pasa)", es: "Este reloj siempre funciona bien. ¡Qué rápido pasa el tiempo! (funciona / pasa)", en: "These clocks always run correctly. How fast time passes!" },
        { ru: "На улице идёт дождь! Посмотри в окно, идёт первый снег. (идти: llueve / nieva)", es: "¡Llueve en la calle! Mira por la ventana, nieva por primera vez. (llueve / nieva)", en: "It's raining outside! Look out the window, the first snow is falling." },
        { ru: "Ему повезло — он выиграл миллион рублей! Мне не везёт, я всегда опаздываю. (везти: suerte)", es: "¡Tuvo suerte, ganó un millón de rublos! Yo no tengo suerte, siempre llego tarde. (suerte)", en: "He got lucky — he won a million rubles! I have no luck, I'm always late." },
        { ru: "Он ведёт себя хорошо. Антон хорошо водит машину. Преподаватели ведут дискуссию. (вести: comportarse / conducir / dirigir)", es: "Se comporta bien. Antón conduce bien el coche. Los profesores mantienen un debate. (comportarse / conducir / dirigir)", en: "He behaves well. Anton drives well. Teachers conduct a discussion." },
        { ru: "Концертный зал носит имя Чайковского. Моя подруга носит фамилию мужа. (носить: llevar nombre)", es: "La sala de conciertos lleva el nombre de Chaikovski. Mi amiga lleva el apellido del marido. (llevar nombre)", en: "The concert hall bears Tchaikovsky's name. My friend bears her husband's surname." },
        { ru: "Джеймс Бонд всегда носит большую шляпу и тёмные очки. Наш преподаватель носит усы и бороду. (носить: llevar puesto)", es: "James Bond siempre lleva un sombrero grande y gafas oscuras. Nuestro profesor lleva bigote y barba. (llevar puesto)", en: "James Bond always wears a big hat and dark glasses. Our teacher wears a mustache and beard." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa: «Estos relojes siempre funcionan bien».", en: "Complete: 'These watches always run well'." },
          ru: "Эти часы всегда ___ правильно.",
          options: ["идут", "ходят", "везут", "носят"],
          answer: "идут",
          explanation: { es: "«часы идут» = el reloj funciona (sentido figurado de «идти»: el mecanismo «se mueve»). No «ходят».", en: "«часы идут» = the clock works (figurative «идти»)." },
          trap: { es: "Trampa: «ходят» sería el verbo II grupo, pero el sentido figurado de «funcionar» usa «идут» (I grupo).", en: "Trap: «ходят» would be II group; figurative «work» uses «идут»." },
        },
        {
          prompt: { es: "Completa: «¡Tuvo suerte: ganó un millón de rublos!».", en: "Complete: 'He was lucky: he won a million rubles!'." },
          ru: "Ему ___, он выиграл миллион рублей!",
          options: ["повезло", "везло", "повезёт", "везёт"],
          answer: "повезло",
          explanation: { es: "«повезло» (pasado neutro, impersonal) = tuvo suerte. Gobierno: кому? + Д.(3) «ему».", en: "«повезло» (past neuter, impersonal) = was lucky. Government: кому? + dat.(3)." },
          trap: { es: "Trampa: «везло» (НСВ) sería «tenía suerte» (habitual); aquí es un evento concreto → «повезло» (СВ neutro).", en: "Trap: «везло» would be «was lucky» (habitual); here a concrete event → «повезло»." },
        },
        {
          prompt: { es: "Completa: «La sala de conciertos lleva el nombre del compositor Chaikovski».", en: "Complete: 'The concert hall bears the name of the composer Tchaikovsky'." },
          ru: "Концертный зал ___ имя композитора Чайковского.",
          options: ["носит", "несёт", "ведёт", "идёт"],
          answer: "носит",
          explanation: { es: "«носить имя» (habitual/permanente) = llevar un nombre. «несёт» sería llevar en mano ahora (literal).", en: "«носить имя» (habitual) = bear a name. «несёт» would be carry by hand now." },
          trap: { es: "Trampa: «несёт» (I grupo) sería llevar algo en mano ahora; el sentido figurado permanente usa «носить» (II grupo, habitual).", en: "Trap: «несёт» (I) would be carry now; figurative permanent uses «носить» (II)." },
        },
      ],
    },
  ], // fin subCards

  // ---------- 2. FÓRMULAS (Речевые образцы del урока) ----------
  formulas: [
    {
      id: "b3l6-f1",
      title: { es: "Сопоставление видов: «приходил (НСВ=был и ушёл) vs пришёл (СВ=сейчас aquí)»", en: "Aspect comparison: «приходил (imperfective=was and left) vs пришёл (perfective=now here)»" },
      patternRu: "{ кто? } + { приходил/приезжал/подходил (НСВ: был и ушёл / proceso / habitual) | пришёл/приехал/подошёл (СВ: сейчас здесь / resultado / único) } + { куда? / к + Д.(3) / из + Р.(2) }",
      pattern: {
        es: "{sujeto} + {НСВ prefijado: приходил (estuvo y se fue), подходил (se acercaba, proceso), приходил cada día (habitual)} o {СВ prefijado: пришёл (llegó y se quedó), подошёл (alcanzó, resultado), сегодня пришёл (único)} + complemento direccional. Diagnóstico triple: (1) ¿el sujeto sigue aquí? СВ (пришёл) / ¿ya se fue? НСВ (приходил); (2) ¿proceso con acción simultánea? НСВ (подходил) / ¿resultado alcanzado? СВ (подошёл); (3) ¿habitual (каждый день)? НСВ / ¿único (сегодня)? СВ.",
        en: "{subject} + {imperfective prefixed: приходил (was and left), подходил (process), приходил (habitual)} or {perfective prefixed: пришёл (arrived and stayed), подошёл (reached), сегодня пришёл (single)} + directional complement. Triple diagnosis: (1) still here? perfective / gone? imperfective; (2) process? imperfective / result? perfective; (3) habitual? imperfective / single? perfective.",
      },
      slots: [
        { es: "sujeto: представитель, декан, туристы, Михаил, Антон, друг", en: "subject: представитель, декан, туристы, Михаил" },
        { es: "НСВ (был и ушёл): приходил/приезжал (= был, сейчас нет); подошёл к дому и искал (proceso); каждый день приходил (habitual)", en: "imperfective (was and left): приходил, подходил, каждый день приходил" },
        { es: "СВ (сейчас aquí): пришёл/приехал (= сейчас у нас); подошёл к дому, нашёл ключи (resultado); сегодня пришёл (único)", en: "perfective (now here): пришёл, подошёл, сегодня пришёл" },
        { es: "diagnóstico 1: ¿sigue aquí? → СВ (пришёл); ¿ya se fue? → НСВ (приходил)", en: "diagnosis 1: still here? → perfective; gone? → imperfective" },
        { es: "diagnóstico 2: ¿proceso con acción simult.? → НСВ (подходил и искал); ¿resultado? → СВ (подошёл и нашёл)", en: "diagnosis 2: process? → imperfective; result? → perfective" },
        { es: "diagnóstico 3: ¿habitual (каждый день)? → НСВ; ¿único (сегодня)? → СВ", en: "diagnosis 3: habitual? → imperfective; single? → perfective" },
      ],
      examples: [
        { ru: "Вчера к нам приходил представитель (= был у нас, сейчас его нет). Сегодня к нам пришёл декан (= он сейчас у нас).", es: "Ayer vino el representante (= estuvo, ya se fue). Hoy ha venido el decano (= está aquí).", en: "Yesterday a representative came (= was here, now gone). Today the dean came (= is here)." },
        { ru: "Михаил подходил к дому и искал ключи. (proceso, НСВ)", es: "Miguel se acercaba a la casa y buscaba las llaves. (proceso)", en: "Mikhail was approaching the house and looking for keys." },
        { ru: "Когда Михаил подошёл к дому, он нашёл ключи. (resultado, СВ)", es: "Cuando Miguel se acercó a la casa, encontró las llaves. (resultado)", en: "When Mikhail reached the house, he found the keys." },
        { ru: "Каждый день Антон приходил в 10 (habitual, НСВ). Сегодня он пришёл в 10:30 (único, СВ).", es: "Cada día Antón venía a las 10 (habitual). Hoy vino a las 10:30 (único).", en: "Every day Anton came at 10 (habitual). Today he came at 10:30 (single)." },
      ],
    },
    {
      id: "b3l6-f2",
      title: { es: "НСВ prefijados + gobierno preposicional (Табл. 2): «приставка + ходить/ездить + prep»", en: "Imperfective prefixed + prepositional government (Table 2)" },
      patternRu: "{ в-/вы-/при-/у-/за-/под-/от-/до-/об-/про-/пере- } + { ходить/ездить (НСВ) } + { в+В.4 / из+Р.2 / — / к+Д.3 / за+В.4 / к+Д.3 / от+Р.2 / до+Р.2 / вокруг+Р.2 / мимо-по-через / через-по-в-на }",
      pattern: {
        es: "14 приставок НСВ (sobre II grupo: ходить/ездить) con gobierno preposicional FIJO: входить + в (entrar en); выходить + из/на (salir de); приходить + — (llegar); уходить + к/на/за (irse a); заходить + за/к/в (pasar a por); подходить + к (acercarse a); отходить + от (apartarse de); доходить + до (alcanzar); обходить + вокруг (rodear); проходить + мимо/по/через (pasar); переходить + через/по/в/на (cruzar / mudarse). El complemento direccional se construye con la preposición fijada por la приставка.",
        en: "14 imperfective prefixes (on II group) with FIXED prepositional government: входить+в; выходить+из/на; приходить+—; уходить+к/на/за; заходить+за/к/в; подходить+к; отходить+от; доходить+до; обходить+вокруг; проходить+мимо/по/через; переходить+через/по/в/на.",
      },
      slots: [
        { es: "в- (во-) + в+В.4: входить в дом, въезжать в гараж (entrar en)", en: "в- + в+acc.4: входить в дом (enter)" },
        { es: "вы- + из+Р.2 / на+В.4: выходить из дома, выезжать из гаража (salir de)", en: "вы- + из+gen.2: выходить из дома (exit)" },
        { es: "при- + —: приходить в гости, приезжать на новоселье (llegar)", en: "при- + —: приходить в гости (arrive)" },
        { es: "у- + к+Д.3 / на+В.4 / за+В.4: уходить к подруге, уезжать на море (irse a)", en: "у- + к+dat.3: уходить к подруге (leave to)" },
        { es: "за- + за+В.4 / к+Д.3 / в+В.4: заходить за книгой, заезжать к другу (pasar a por)", en: "за- + за+acc.4: заходить за книгой (drop in for)" },
        { es: "под- + к+Д.3: подходить к остановке, подъезжать к станции (acercarse)", en: "под- + к+dat.3: подходить к остановке (approach)" },
        { es: "от- + от+Р.2: отходить от перрона, отъезжать от гаража (apartarse)", en: "от- + от+gen.2: отходить от перрона (move away)" },
        { es: "до- + до+Р.2: доходить до озера, доезжать до деревни (alcanzar)", en: "до- + до+gen.2: доходить до озера (reach)" },
        { es: "об- + вокруг+Р.2: обходить памятник, объезжать вокруг города (rodear)", en: "об- + вокруг+gen.2: объезжать вокруг города (go around)" },
        { es: "про- + мимо+Р.2 / по+Д.3 / через+В.4: проезжать мимо Кремля (pasar)", en: "про- + мимо/по/через: проезжать мимо Кремля (pass)" },
        { es: "пере- + через/по/в/на: переходить через улицу; переезжать в Москву (cruzar / mudarse)", en: "пере- + через/по/в/на: переходить через улицу; переезжать в Москву" },
        { es: "с-+-ся + в/на/из/с/к/за: сходиться на площади (converger)", en: "с-+-ся + в/на/из/с/к/за: сходиться на площади (converge)" },
        { es: "рас-+-ся + в/на/из/с/по: расходиться по аудиториям (dispersarse)", en: "рас-+-ся + в/на/из/с/по: расходиться по аудиториям (disperse)" },
      ],
      examples: [
        { ru: "Я выхожу из дома рано утром и подхожу к остановке автобуса. (вы-+из, под-+к)", es: "Salgo de casa temprano y me acerco a la parada del autobús. (salir de, acercarse a)", en: "I leave home early and approach the bus stop." },
        { ru: "Мы доезжаем до деревни на машине, потом обходим вокруг озера пешком. (до-+до, об-+вокруг)", es: "Llegamos en coche al pueblo, luego rodeamos el lago a pie. (alcanzar, rodear)", en: "We drive to the village, then walk around the lake." },
        { ru: "По дороге с работы я захожу в магазин за хлебом. (за-+в/за)", es: "De vuelta del trabajo paso por la tienda a por pan. (pasar por / a por)", en: "On the way home from work I drop into the store for bread." },
        { ru: "Наша семья переезжает в новую квартиру в Москве. (пере-+в = mudarse)", es: "Nuestra familia se muda a un piso nuevo en Moscú. (mudarse a)", en: "Our family is moving to a new apartment in Moscow." },
      ],
    },
    {
      id: "b3l6-f3",
      title: { es: "Приставки recíprocas de grupo: «с-+-ся сходятся (converger) / рас-+-ся расходятся (dispersarse)»", en: "Reciprocal group prefixes: «с-+-ся сходятся (converge) / рас-+-ся расходятся (disperse)»" },
      patternRu: "{ plural sujeto: студенты/зрители/делегаты/гости } + { сходятся/съезжаются (с-+-ся: HACIA un punto) | расходятся/разъезжаются (рас-+-ся: LEJOS del punto) } + { на+В.4 (destino común) / по+Д.3 (direcciones distintas) / из+Р.2 (origen común) }",
      pattern: {
        es: "{sujeto plural: студенты, зрители, делегаты, гости} + {«с-+-ся» (сходятся/съезжаются = converger: el grupo se desplaza HACIA un punto común y se reúne) o «рас-+-ся» (расходятся/разъезжаются = dispersarse: el grupo se separa y se desplaza LEJOS del punto, cada uno en su dirección)} + complemento (на+В.4 para converger, по+Д.3 para dispersarse). El reflexivo «-ся» marca la acción recíproca/dispersa del grupo.",
        en: "{plural subject} + {«с-+-ся» (сходятся/съезжаться = converge: group moves TOWARD a point) or «рас-+-ся» (расходятся/разъезжаться = disperse: group separates and moves AWAY)} + complement (на+acc.4 for converge, по+dat.3 for disperse). Reflexive «-ся» marks reciprocal group action.",
      },
      slots: [
        { es: "sujeto plural: студенты, зрители, делегаты, гости, дети, люди", en: "plural subject: студенты, зрители, делегаты" },
        { es: "с-+-ся (converger, HACIA): сходятся на площади (a pie); съезжаются на конференцию (vehículo)", en: "с-+-ся (converge, toward): сходятся на площади; съезжаются на конференцию" },
        { es: "рас-+-ся (dispersarse, LEJOS): расходятся по аудиториям (a pie); разъезжаются по домам (vehículo)", en: "рас-+-ся (disperse, away): расходятся по аудиториям; разъезжаются по домам" },
        { es: "marca -ся: el reflexivo marca la acción recíproca/dispersa del grupo (siempre plural)", en: "mark -ся: reflexive marks reciprocal group action (always plural)" },
        { es: "complemento converger: на + В.4 (destino común: на площадь, на конференцию)", en: "converge complement: на + acc.4 (common destination)" },
        { es: "complemento dispersarse: по + Д.3 (direcciones distintas: по аудиториям, по домам)", en: "disperse complement: по + dat.3 (different directions)" },
      ],
      examples: [
        { ru: "Студенты сходятся на площади на митинг. (с-+-ся: converger hacia la plaza)", es: "Los estudiantes confluyen en la plaza para el mitin. (converger hacia)", en: "Students converge on the square for the rally." },
        { ru: "После лекции студенты расходятся по аудиториям. (рас-+-ся: dispersarse por las aulas)", es: "Después de la clase los estudiantes se dispersan por las aulas. (dispersarse por)", en: "After the lecture students disperse to their classrooms." },
        { ru: "Делегаты съезжались на конференцию из разных городов. (с-+-ся, vehículo)", es: "Los delegados acudían a la conferencia desde distintas ciudades. (converger, vehículo)", en: "Delegates converged on the conference from different cities." },
        { ru: "После спектакля зрители разъезжаются из театра по домам. (рас-+-ся, vehículo)", es: "Después de la función los espectadores se van del teatro a sus casas. (dispersarse, vehículo)", en: "After the performance the audience disperses home from the theater." },
      ],
    },
    {
      id: "b3l6-f4",
      title: { es: "Переносные значения: «идти (tiempo/lluvia/sentir) / везти (suerte) / вести (comportarse) / носить (nombre)»", en: "Figurative meanings: «идти (time/rain/suit) / везти (luck) / вести (behave) / носить (name)»" },
      patternRu: "{ часы/время/поезд/спектакль/дождь/причёска + идёт } | { кому?(3) + везёт/повезло (suerte) } | { себя/машину/разговор + вести } | { имя/очки/бороду + носить }",
      pattern: {
        es: "Cuatro verbos de movimiento con usos figurados: (1) ИДТИ — «часы идут» (funciona), «время/годы идут» (pasa), «поезд/автобус идёт» (circula), «спектакль/фильм идёт» (se celebra), «идёт дождь/снег» (llueve/nieva, impersonal), «причёска/платье идёт кому?(3)» (sienta bien); (2) ВЕЗТИ (impersonal) — «кому?(3) везёт/не везёт» (tiene suerte), «повезло» (tuvo suerte); (3) ВЕСТИ — «вести себя (как?)» (comportarse), «вести/водить машину» (conducir), «вести урок/разговор/исследования» (dirigir); (4) НОСИТЬ — «носить имя/фамилию» (llevar nombre), «носить очки/бороду/усы» (llevar puesto).",
        en: "Four motion verbs with figurative uses: (1) ИДТИ — часы идут (works), время идёт (passes), спектакль идёт (is on), идёт дождь (rains), причёска идёт кому?(3) (suits); (2) ВЕЗТИ (impersonal) — кому?(3) везёт (is lucky), повезло (was lucky); (3) ВЕСТИ — вести себя (behave), вести машину (drive), вести разговор (conduct); (4) НОСИТЬ — носить имя (bear name), носить очки (wear).",
      },
      slots: [
        { es: "идти (funcionar): часы идут правильно (el reloj funciona bien)", en: "идти (work): часы идут (clock works)" },
        { es: "идти (pasar): время идёт, годы идут, как быстро идёт время!", en: "идти (pass): время идёт (time passes)" },
        { es: "идти (circul.): поезд идёт, автобус идёт (circula por su ruta)", en: "идти (run): поезд идёт (runs on route)" },
        { es: "идти (celebr.): спектакль идёт, фильм идёт, занятия идут (se celebra)", en: "идти (be on): спектакль идёт (play is on)" },
        { es: "идти (precip.): идёт дождь, идёт снег (llueve, nieva — impersonal)", en: "идти (precip.): идёт дождь (rains — impersonal)" },
        { es: "идти (sentir): причёска/платье идёт кому?(3) (sienta bien)", en: "идти (suit): причёска идёт кому?(3) (suits)" },
        { es: "везти (suerte): кому?(3) везёт/не везёт, повезло (impersonal, Д.3)", en: "везти (luck): кому?(3) везёт, повезло (impersonal)" },
        { es: "вести (comport.): вести себя (как? хорошо/плохо)", en: "вести (behave): вести себя (как?)" },
        { es: "вести (conducir): вести/водить машину", en: "вести (drive): вести машину" },
        { es: "вести (dirigir): вести урок, разговор, дискуссию, исследования", en: "вести (conduct): вести урок, разговор" },
        { es: "носить (nombre): носить имя, фамилию (зал носит имя Чайковского)", en: "носить (name): носить имя (bears name)" },
        { es: "носить (puesto): носить очки, бороду, усы, одежду", en: "носить (wear): носить очки, бороду" },
      ],
      examples: [
        { ru: "Как быстро идёт время! На улице идёт дождь. (идти: pasa / llueve)", es: "¡Qué rápido pasa el tiempo! Llueve en la calle. (pasa / llueve)", en: "How fast time passes! It's raining outside." },
        { ru: "Ему повезло — он выиграл миллион! Мне не везёт, я всегда опаздываю. (везти: suerte)", es: "¡Tuvo suerte, ganó un millón! Yo no tengo suerte, siempre llego tarde. (suerte)", en: "He was lucky — he won a million! I have no luck, I'm always late." },
        { ru: "Он ведёт себя хорошо. Антон хорошо водит машину. (вести: comportarse / conducir)", es: "Se comporta bien. Antón conduce bien el coche. (comportarse / conducir)", en: "He behaves well. Anton drives well." },
        { ru: "Концертный зал носит имя Чайковского. Он носит усы и бороду. (носить: nombre / puesto)", es: "La sala de conciertos lleva el nombre de Chaikovski. Lleva bigote y barba. (nombre / puesto)", en: "The concert hall bears Tchaikovsky's name. He wears a mustache and beard." },
      ],
    },
  ],

  // ---------- 3. SÍNTESIS ----------
  synthesis: {
    title: {
      es: "Síntesis del Урок 6: сопоставление видов + 14 НСВ приставок + 2 recíprocas + excepción по- + переносные значения",
      en: "Lesson 6 synthesis: aspect comparison + 14 imperfective prefixes + 2 reciprocal + по- exception + figurative meanings",
    },
    paragraphs: [
      {
        es: "El Урок 6 cierra el sistema de los ГЛАГОЛЫ ДВИЖЕНИЯ abierto en Урок 5 mediante TRES movimientos complementarios. PRIMERO, la ССОПОСТАВЛЕНИЕ ВИДОВ (Таблица 1): cada una de las 12 приставка espaciales genera una pareja aspectual — СВ sobre I grupo (прийти, приехать, подойти) y НСВ sobre II grupo (приходить, приезжать, подходить) — y la elección entre las dos NO es aspectual en abstracto, sino SEMÁNTICA. Tres oposiciones diagnósticas: (1) «приходил» (НСВ) = estuvo aquí y se fue, ahora no está, frente a «пришёл» (СВ) = llegó y se quedó, ahora está aquí; (2) «подходил» (НСВ) = se acercaba, proceso en marcha con acción simultánea, frente a «подошёл» (СВ) = alcanzó el punto, resultado completado; (3) «приходил» (НСВ) = habitual («каждый день») frente a «пришёл» (СВ) = evento único («сегодня»). El diagnóstico triple: ¿el sujeto sigue aquí (СВ) o ya se fue (НСВ)? ¿es proceso con acción simultánea (НСВ) o resultado (СВ)? ¿es habitual (НСВ) o único (СВ)? SEGUNDO, la Таблица 2 presenta sistemáticamente las 14 formas НСВ prefijadas con su GOBIERNO PREPOSICIONAL fijo (в-+в, вы-+из/на, при-+—, у-+к, за-+за, под-+к, от-+от, до-+до, об-+вокруг, про-+мимо/по/через, пере-+через/по/в/на) e introduce DOS приставка NUEVAS recíprocas de grupo con reflexivo «-ся»: «с-+-ся» (сходиться/съезжаться = converger, un grupo se reúne HACIA un punto: «сходятся на площади на митинг») y «рас-+-ся» (расходиться/разъезжаться = dispersarse, un grupo se separa LEJOS de un punto: «расходятся по аудиториям»). La EXCEPCIÓN capital es «по-»: es la única приставка que produce СВ sobre AMBAS bases — по-+I = inicio unidireccional (пойти, поехать); по-+II = actividad limitada en tiempo, dispersa (походить = pasear un rato, поездить = viajar un rato, полетать = volar un rato).",
        en: "Lesson 6 closes the MOTION VERBS system opened in Lesson 5 via THREE complementary movements. FIRST, ASPECT COMPARISON (Table 1): each prefix generates an aspectual pair — perfective on I (прийти) and imperfective on II (приходить) — and the choice is SEMANTIC, not aspectual in the abstract. Three diagnostic oppositions: (1) «приходил» (was and left) vs «пришёл» (now here); (2) «подходил» (process) vs «подошёл» (result); (3) «приходил» (habitual) vs «пришёл» (single). SECOND, Table 2 presents the 14 imperfective prefixed forms with FIXED prepositional government and introduces TWO NEW reciprocal group prefixes with «-ся»: «с-+-ся» (сходиться = converge) and «рас-+-ся» (расходиться = disperse). The CAPITAL EXCEPTION is «по-»: the only prefix producing perfective on BOTH bases — по-+I = start (пойти); по-+II = time-limited activity (походить = stroll a bit).",
      },
      {
        es: "TERCERO, las ПЕРЕНОСНЫЕ ЗНАЧЕНИЯ (valores figurados): los cuatro verbos básicos dejan de describir desplazamiento físico y se usan metafóricamente. «ИДТИ»: «часы идут» (funciona), «время/годы идут» (pasa), «поезд/автобус идёт» (circula), «спектакль/фильм идёт» (se celebra), «идёт дождь/снег» (llueve/nieva, impersonal), «причёска/платье идёт кому?(3)» (sienta bien). «ВЕЗТИ» (impersonal): «кому?(3) везёт/не везёт» (tiene suerte), «повезло» (tuvo suerte). «ВЕСТИ»: «вести себя» (comportarse), «вести/водить машину» (conducir), «вести урок/разговор/исследования» (dirigir). «НОСИТЬ»: «носить имя/фамилию» (llevar nombre), «носить очки/бороду/усы» (llevar puesto). El sistema completo de los глаголы движения abarca así: 14 parejas básicas I/II (Урок 5), 12 приставка espaciales sobre I (СВ) y sobre II (НСВ), 2 приставка recíprocas de grupo (с-+-ся, рас-+-ся), la excepción по- (inicio + actividad limitada), y los 4 usos figurados. La elección en cada contexto depende de CINCO ejes: (1) ¿es un uso figurado? → ir directo a los переносные; (2) ¿es un movimiento de grupo recíproco? → с-+-ся o рас-+-ся; (3) ¿es una actividad limitada en tiempo, dispersa? → по-+II; (4) ¿НСВ o СВ del prefijado? → diagnóstico triple (был/сейчас aquí, proceso/resultado, habitual/único); (5) ¿qué приставка + qué preposición? → Таблица 2. El algoritmo de 5 pasos es la herramienta práctica, y las tres cadenas muestran cómo distinguir «пришел/приходил», cómo navegar la Таблица 2 con su gobierno preposicional, y cómo combinar los usos figurados con las recíprocas en un mismo texto.",
        en: "THIRD, FIGURATIVE MEANINGS: the four basic verbs stop describing physical displacement and are used metaphorically. «ИДТИ»: часы идут (works), время идёт (passes), спектакль идёт (is on), идёт дождь (rains), причёска идёт кому?(3) (suits). «ВЕЗТИ» (impersonal): кому?(3) везёт (is lucky), повезло (was lucky). «ВЕСТИ»: вести себя (behave), вести машину (drive), вести урок (conduct). «НОСИТЬ»: носить имя (bear name), носить очки (wear). The complete system: 14 basic pairs, 12 spatial prefixes on I (perfective) and II (imperfective), 2 reciprocal group prefixes, the по- exception, and 4 figurative uses. The choice in each context depends on FIVE axes: (1) figurative use? → переносные; (2) reciprocal group movement? → с-+-ся or рас-+-ся; (3) time-limited scattered activity? → по-+II; (4) imperfective or perfective prefixed? → triple diagnosis; (5) which prefix + which preposition? → Table 2. The 5-step algorithm is the practical tool.",
      },
    ],
    algorithm: {
      title: { es: "Algoritmo: ¿qué forma del глагол движения usar? (figurado → recíproco → по-+II → НСВ/СВ → приставка+prep)", en: "Algorithm: which motion verb form? (figurative → reciprocal → по-+II → imperfective/perfective → prefix+prep)" },
      intro: {
        es: "Sigue los 5 pasos para elegir la forma correcta entre las múltiples opciones del sistema completo de los глаголы движения.",
        en: "Follow the 5 steps to choose the correct form among the multiple options of the complete motion verb system.",
      },
      steps: [
        {
          id: "a1", num: 1,
          question: { es: "¿Es un uso figurado (переносное)? (часы/время/дождь/причёска; suerte; comportarse; llevar nombre)", en: "Is it a figurative use?" },
          guidance: { es: "Si el sujeto es «часы» (funciona), «время/годы» (pasa), «поезд/автобус» (circula), «спектакль/фильм» (se celebra), «дождь/снег» (llueve/nieva), «причёска/платье» + «кому?(3)» (sienta bien) → ИДТИ figurado. Si es suerte impersonal «кому?(3) везёт/повезло» → ВЕЗТИ. Si es «вести себя / вести машину / вести разговор» → ВЕСТИ. Si es «носить имя / носить очки» → НОСИТЬ.", en: "If subject is часы/время/поезд/спектакль/дождь/причёска → ИДТИ figurative. If luck → ВЕЗТИ. If вести себя/машину → ВЕСТИ. If носить имя/очки → НОСИТЬ." },
          branches: [
            { id: "a1b1", label: { es: "uso figurado → ИДТИ/ВЕЗТИ/ВЕСТИ/НОСИТЬ figurado", en: "figurative use → figurative verb" }, leadsTo: { es: "→ fin (forma figurada elegida)", en: "→ end (figurative form chosen)" } },
            { id: "a1b2", label: { es: "uso literal (movimiento físico)", en: "literal use (physical movement)" }, leadsTo: { es: "→ paso 2", en: "→ step 2" } },
          ],
          validation: { es: "✓ Los usos figurados NO se traducen literalmente: «идёт дождь» = llueve, no «va lluvia».", en: "✓ Figurative uses do not translate literally." },
        },
        {
          id: "a2", num: 2,
          question: { es: "¿Es un movimiento de GRUPO recíproco (plural + -ся)?", en: "Is it a reciprocal GROUP movement (plural + -ся)?" },
          guidance: { es: "Si el sujeto es plural (студенты, зрители, делегаты, гости) y el verbo lleva «-ся»: «с-+-ся» (сходятся/съезжаются = converger, HACIA un punto) o «рас-+-ся» (расходятся/разъезжаются = dispersarse, LEJOS de un punto). «на+В.4» = converger; «по+Д.3» = dispersarse.", en: "If plural subject + «-ся»: «с-+-ся» (сходятся = converge, toward) or «рас-+-ся» (расходятся = disperse, away)." },
          branches: [
            { id: "a2b1", label: { es: "sí, grupo recíproco", en: "yes, reciprocal group" }, leadsTo: { es: "→ с-+-ся (converger) / рас-+-ся (dispersarse)", en: "→ с-+-ся / рас-+-ся" } },
            { id: "a2b2", label: { es: "no, movimiento individual", en: "no, individual movement" }, leadsTo: { es: "→ paso 3", en: "→ step 3" } },
          ],
          validation: { es: "✓ El «-ся» marca la acción recíproca/dispersa; el plural del sujeto es obligatorio.", en: "✓ «-ся» marks reciprocal action; plural subject is obligatory." },
        },
        {
          id: "a3", num: 3,
          question: { es: "¿Es una ACTIVIDAD LIMITADA en tiempo, dispersa (un rato, varias direcciones)?", en: "Is it a TIME-LIMITED activity (a bit, various directions)?" },
          guidance: { es: "Si la frase expresa una actividad de movimiento disperso, limitada en tiempo («un rato», «dar una vuelta», «по+Д.3»): по-+II grupo (походить = pasear un rato, поездить = viajar un rato, полетать = volar un rato, побегать = correr un rato, поплавать = nadar un rato). СВ sobre base II (excepción).", en: "If time-limited scattered activity: по-+II (походить = stroll a bit, поездить = travel a bit)." },
          branches: [
            { id: "a3b1", label: { es: "sí, actividad limitada → по-+II (СВ)", en: "yes, limited activity → по-+II (perfective)" }, leadsTo: { es: "→ походить/поездить/полетать (un rato)", en: "→ походить/поездить" } },
            { id: "a3b2", label: { es: "no, movimiento direccional / único", en: "no, directional / single movement" }, leadsTo: { es: "→ paso 4", en: "→ step 4" } },
          ],
          validation: { es: "✓ по-+II es СВ (la limitación temporal cierra la actividad); marca: doble «по» (приставка + prep).", en: "✓ по-+II is perfective (time limitation closes activity)." },
        },
        {
          id: "a4", num: 4,
          question: { es: "¿НСВ o СВ del prefijado? (diagnóstico triple)", en: "Imperfective or perfective prefixed? (triple diagnosis)" },
          guidance: { es: "НСВ prefijado (приходить, подходить...): (a) был и ушёл (estuvo y se fue, ahora no está); (b) proceso en marcha con acción simultánea; (c) habitual (каждый день/всегда/часто). СВ prefijado (прийти, подойти...): (a) сейчас aquí (llegó y se quedó); (b) resultado completado (alcanzó); (c) evento único (сегодня).", en: "Imperfective prefixed: (a) was and left; (b) process; (c) habitual. Perfective prefixed: (a) now here; (b) result; (c) single." },
          branches: [
            { id: "a4b1", label: { es: "НСВ (был/proceso/habitual)", en: "imperfective (was/process/habitual)" }, leadsTo: { es: "→ приходить/подходить/приезжать (base II + приставка)", en: "→ приходить (base II + prefix)" } },
            { id: "a4b2", label: { es: "СВ (сейчас aquí/resultado/único)", en: "perfective (now here/result/single)" }, leadsTo: { es: "→ прийти/подойти/приехать (base I + приставка)", en: "→ прийти (base I + prefix)" } },
          ],
          validation: { es: "✓ НСВ = base II (ходить/ездить); СВ = base I (идти/ехать). La приставка se conserva.", en: "✓ Imperfective = base II; perfective = base I." },
        },
        {
          id: "a5", num: 5,
          question: { es: "¿Qué приставка + qué preposición? (Таблица 2)", en: "Which prefix + which preposition? (Table 2)" },
          guidance: { es: "Elige la приставка por el matiz direccional (при-=llegada, у-=partida, вы-=salir, в-=entrar, до-=alcanzar, про-=pasar, об-=rodear, под-=acercarse, от-=apartarse, пере-=cruzar/mudarse, за-=de paso) y aplica su gobierno preposicional FIJO: вы-+из, в-+в, под-+к, от-+от, до-+до, об-+вокруг, про-+мимо/по/через, пере-+через/в.", en: "Choose prefix by directional nuance and apply its FIXED prepositional government: вы-+из, в-+в, под-+к, от-+от, до-+до, об-+вокруг, про-+мимо/по/через, пере-+через/в." },
          branches: [
            { id: "a5b1", label: { es: "приставка elegida + preposición fija", en: "prefix chosen + fixed preposition" }, leadsTo: { es: "→ forma final: входить в / выходить из / подходить к / ...", en: "→ final form" } },
          ],
          validation: { es: "✓ El gobierno preposicional es FIJO por cada приставка; no se puede cambiar.", en: "✓ Prepositional government is FIXED per prefix." },
        },
      ],
    },
    buildChains: [
      {
        id: "bc1",
        title: { es: "Básico: ¿vino y se quedó o vino y se fue? — пришёл (СВ) vs приходил (НСВ)", en: "Basic: came and stayed or came and left? — пришёл (perfective) vs приходил (imperfective)" },
        level: "basic",
        steps: [
          { ru: "Скажите, кто пришёл и остался, а кто приходил и ушёл.", es: "Di quién vino y se quedó, y quién vino y se fue.", en: "Say who came and stayed, and who came and left." },
          { ru: "СВ (сейчас здесь): «сегодня к нам пришёл декан (= он сейчас у нас)».", es: "СВ (ahora aquí): «hoy ha venido el decano (= está aquí)».", en: "Perfective (now here): «today the dean came (= is here)»." },
          { ru: "НСВ (был и ушёл): «вчера к нам приходил представитель (= был у нас, сейчас его нет)».", es: "НСВ (estuvo y se fue): «ayer vino el representante (= estuvo, ya no está)».", en: "Imperfective (was and left): «yesterday a representative came (= was here, now gone)»." },
          { ru: "Diagnóstico: ¿el sujeto sigue aquí? → СВ (пришёл); ¿ya se fue? → НСВ (приходил).", es: "Diagnóstico: ¿el sujeto sigue aquí? → СВ (пришёл); ¿ya se fue? → НСВ (приходил).", en: "Diagnosis: still here? → perfective; gone? → imperfective." },
          { ru: "→ Вчера приходил друг (= был, ушёл), а сегодня пришёл декан (= сейчас здесь).", es: "→ Ayer vino un amigo (= estuvo, se fue), y hoy ha venido el decano (= está aquí).", en: "→ Yesterday a friend came (= was, left), and today the dean came (= is here)." },
        ],
        coloredExample: [
          { role: "noun", ru: "Сегодня", gloss: { es: "hoy (marcador del evento único)", en: "today (single event marker)" } },
          { role: "noun", ru: "к нам", gloss: { es: "a nosotros (destino)", en: "to us (destination)" } },
          { role: "verb", ru: "пришёл", gloss: { es: "ha venido (СВ, base I, llegó y se quedó = сейчас здесь)", en: "has come (perfective, arrived and stayed)" } },
          { role: "noun", ru: "декан", gloss: { es: "el decano (sujeto, sigue aquí)", en: "the dean (subject, still here)" } },
        ],
        coloredExampleGloss: { es: "Hoy ha venido el decano (= está aquí ahora).", en: "Today the dean came (= is here now)." },
      },
      {
        id: "bc2",
        title: { es: "Medio: Таблица 2 — salir, acercarse, alcanzar, rodear (gobierno preposicional)", en: "Medium: Table 2 — exit, approach, reach, go around (prepositional government)" },
        level: "medium",
        steps: [
          { ru: "Опишите утренний путь Антона от дома до университета. (вы- + под- + до- + об-)", es: "Describe el trayecto matinal de Antón de casa a la universidad.", en: "Describe Anton's morning route from home to university." },
          { ru: "Я выхожу из дома (вы- + из+Р.2: salir de).", es: "Salgo de casa. (вы- + из: salir de)", en: "I leave home." },
          { ru: "Подхожу к остановке автобуса (под- + к+Д.3: acercarse a).", es: "Me acerco a la parada del autobús. (под- + к: acercarse a)", en: "I approach the bus stop." },
          { ru: "Доезжаю до университета (до- + до+Р.2: alcanzar).", es: "Llego a la universidad. (до- + до: alcanzar)", en: "I reach the university." },
          { ru: "Обхожу вокруг нового здания (об- + вокруг+Р.2: rodear).", es: "Rodeo el edificio nuevo. (об- + вокруг: rodear)", en: "I go around the new building." },
          { ru: "→ Я выхожу из дома, подхожу к остановке, доезжаю до университета и обхожу вокруг нового здания. (Таблица 2, gobierno fijo)", es: "→ Salgo de casa, me acerco a la parada, llego a la universidad y rodeo el edificio nuevo. (Таблица 2, gobierno fijo)", en: "→ I leave home, approach the stop, reach the university and go around the new building." },
        ],
        coloredExample: [
          { role: "verb", ru: "выхожу", gloss: { es: "salgo (вы- + из+Р.2)", en: "leave (вы- + из+gen.2)" } },
          { role: "noun", ru: "из дома", gloss: { es: "de casa (из+Р.2, gobierno fijo de вы-)", en: "from home (из+gen.2, fixed government)" } },
          { role: "verb", ru: "подхожу", gloss: { es: "me acerco (под- + к+Д.3)", en: "approach (под- + к+dat.3)" } },
          { role: "noun", ru: "к остановке", gloss: { es: "a la parada (к+Д.3, gobierno fijo de под-)", en: "to the stop (к+dat.3)" } },
        ],
        coloredExampleGloss: { es: "Salgo de casa y me acerco a la parada.", en: "I leave home and approach the stop." },
      },
      {
        id: "bc3",
        title: { es: "Avanzado: переносные valores + recíprocas en un mismo texto", en: "Advanced: figurative meanings + reciprocal prefixes in one text" },
        level: "advanced",
        steps: [
          { ru: "Опишите день в городе: погода, удача, движение людей, театр. (переносные + recíprocas)", es: "Describe un día en la ciudad: tiempo, suerte, movimiento de la gente, teatro.", en: "Describe a day in the city: weather, luck, people's movement, theater." },
          { ru: "Утром идёт дождь. (идти figurado: llueve, impersonal)", es: "Por la mañana llueve. (идти figurado: llueve)", en: "In the morning it rains." },
          { ru: "Мне не везёт: я опаздываю на автобус. (везти figurado: suerte, кому?(3) Д.3)", es: "No tengo suerte: llego tarde al autobús. (везти figurado: suerte)", en: "I have no luck: I miss the bus." },
          { ru: "Люди сходятся на площадь на митинг. (с-+-ся: converger hacia)", es: "La gente confluye en la plaza para el mitin. (с-+-ся: converger)", en: "People converge on the square for the rally." },
          { ru: "После митинга люди расходятся по домам. (рас-+-ся: dispersarse por)", es: "Después del mitin la gente se dispersa a sus casas. (рас-+-ся: dispersarse)", en: "After the rally people disperse home." },
          { ru: "Вечером в театре идёт пьеса Чехова «Чайка». (идти figurado: se celebra)", es: "Por la noche, en el teatro, se representa La gaviota de Chéjov. (идти figurado: se celebra)", en: "In the evening, Chekhov's «The Seagull» is on at the theater." },
          { ru: "Театр носит имя Чехова. Главный актёр хорошо ведёт себя. (носить + вести figurado)", es: "El teatro lleva el nombre de Chéjov. El actor principal se comporta bien. (носить + вести figurado)", en: "The theater bears Chekhov's name. The lead actor behaves well." },
          { ru: "→ Утром идёт дождь, мне не везёт. Люди сходятся на митинг, потом расходятся. Вечером идёт пьеса Чехова: театр носит его имя, актёр ведёт себя хорошо.", es: "→ Por la mañana llueve, no tengo suerte. La gente confluye en el mitin, luego se dispersa. Por la noche se representa a Chéjov: el teatro lleva su nombre, el actor se comporta bien.", en: "→ In the morning it rains, I have no luck. People converge for the rally, then disperse. In the evening a Chekhov play is on: the theater bears his name, the actor behaves well." },
        ],
        coloredExample: [
          { role: "noun", ru: "Утром", gloss: { es: "por la mañana (tiempo)", en: "in the morning" } },
          { role: "verb", ru: "идёт дождь", gloss: { es: "llueve (идти figurado, impersonal)", en: "it rains (figurative идти)" } },
          { role: "noun", ru: "мне", gloss: { es: "a mí (кому? Д.3, gobierno de везти)", en: "to me (кому? dat.3)" } },
          { role: "verb", ru: "не везёт", gloss: { es: "no tengo suerte (везти figurado, impersonal)", en: "I have no luck (figurative везти)" } },
          { role: "verb", ru: "сходятся", gloss: { es: "confluyen (с-+-ся, recíproca de grupo, HACIA)", en: "converge (с-+-ся, reciprocal)" } },
          { role: "verb", ru: "расходятся", gloss: { es: "se dispersan (рас-+-ся, recíproca de grupo, LEJOS)", en: "disperse (рас-+-ся)" } },
        ],
        coloredExampleGloss: { es: "Por la mañana llueve, no tengo suerte; la gente confluye y luego se dispersa.", en: "In the morning it rains, I have no luck; people converge and then disperse." },
      },
    ],
  },

  // ---------- 4. EJERCICIOS (bloques temáticos mixtos) ----------
  exercises: {
    themes: [
      {
        id: "ex-aspect-choice",
        title: { es: "Сопоставление видов: СВ (пришёл) vs НСВ (приходил) — 3 oposiciones", en: "Aspect comparison: perfective (пришёл) vs imperfective (приходил) — 3 oppositions" },
        desc: { es: "был y se fue (НСВ) vs ahora aquí (СВ); proceso (НСВ) vs resultado (СВ); habitual (НСВ) vs único (СВ).", en: "was and left vs now here; process vs result; habitual vs single." },
        items: [
          {
            kind: "choice", id: "ex-ac-c1",
            context: { es: "«Hoy ha venido el decano (= está aquí ahora)»", en: "«Today the dean came (= is here now)»" },
            sentenceRu: "Сегодня к нам ___ декан (= он сейчас у нас).",
            sentence: { es: "Hoy ___ el decano (= está aquí).", en: "Today the dean ___ (= is here)." },
            options: ["пришёл", "приходил", "приходит", "придёт"],
            answer: "пришёл",
            explanation: { es: "Llegó y se quedó, ahora está aquí → СВ: «пришёл». «приходил» sería fue y se fue.", en: "Arrived and stayed → perfective: «пришёл»." },
          },
          {
            kind: "choice", id: "ex-ac-c2",
            context: { es: "«Ayer vino a pie el representante (= estuvo, ya no está)»", en: "«Yesterday the representative came on foot (= was, now gone)»." },
            sentenceRu: "Вчера к нам ___ представитель (= был у нас, сейчас его нет).",
            sentence: { es: "Ayer ___ el representante (= estuvo, ya no está).", en: "Yesterday the representative ___ (= was, now gone)." },
            options: ["приходил", "пришёл", "приезжал", "придёт"],
            answer: "приходил",
            explanation: { es: "Estuvo y se fue, ahora no está → НСВ: «приходил» (= был, сейчас нет).", en: "Was and left → imperfective: «приходил»." },
          },
          {
            kind: "fill", id: "ex-ac-f1",
            ruTemplate: "Когда Михаил ___ к дому, он нашёл ключи. (al llegar)",
            answer: "подошёл",
            hint: { es: "Resultado alcanzado (alcanzó la casa) → СВ: «подошёл».", en: "Reached → perfective: «подошёл»." },
            options: ["подошёл", "подходил", "подходит", "подойдёт"],
          },
          {
            kind: "fill", id: "ex-ac-f2",
            ruTemplate: "Михаил ___ к дому и искал ключи. (iba acercándose)", 
            answer: "подходил",
            hint: { es: "Proceso en marcha + acción simultánea («и искал») → НСВ: «подходил».", en: "Process + simultaneous action → imperfective: «подходил»." },
            options: ["подходил", "подошёл", "подходит", "подойдёт"],
          },
          {
            kind: "choice", id: "ex-ac-c3",
            context: { es: "«Cada día Antón venía a las 10»", en: "«Every day Anton came at 10»" },
            sentenceRu: "Каждый день Антон ___ на занятия в 10 часов.",
            sentence: { es: "Cada día Antón ___ a clase a las 10. (habitual)", en: "Every day Anton ___ to class at 10." },
            options: ["приходил", "пришёл", "приходит", "придёт"],
            answer: "приходил",
            explanation: { es: "Habitual («каждый день») → НСВ: «приходил».", en: "Habitual → imperfective: «приходил»." },
          },
          {
            kind: "error", id: "ex-ac-e1",
            sentenceRu: "Вчера ко мне пришёл друг, мы поговорили, и он ушёл. (= был и ушёл)",
            errorWord: "пришёл",
            fixWord: "приходил",
            explanation: { es: "Si el amigo estuvo, habló y se fue (= был и ушёл, ahora no está), es НСВ «приходил». «пришёл» implicaría que sigue aquí.", en: "If the friend was, talked and left, it is imperfective «приходил»." },
          },
          {
            kind: "translate", id: "ex-ac-t1",
            es: "Cuando cruzaban el puente, vieron una barca.",
            answer: "Когда туристы переходили мост, они увидели лодку.",
            accept: ["когда туристы переходили мост, они увидели лодку", "когда туристы переходили мост, увидели лодку"],
            hint: { es: "Proceso en marcha (subordinada con «когда...» + acción simultánea) → НСВ «переходили».", en: "Process → imperfective «переходили»." },
          },
        ],
      },
      {
        id: "ex-ns-table2",
        title: { es: "Таблица 2: НСВ prefijados + gobierno preposicional fijo", en: "Table 2: imperfective prefixed + fixed prepositional government" },
        desc: { es: "14 приставок НСВ con preposición fija: вы-+из, в-+в, под-+к, от-+от, до-+до, об-+вокруг, про-+мимо/по/через, пере-+через/в.", en: "14 imperfective prefixes with fixed preposition." },
        items: [
          {
            kind: "choice", id: "ex-t2-c1",
            context: { es: "Completa: «Salgo de casa temprano por la mañana».", en: "Complete: 'I leave home early in the morning'." },
            sentenceRu: "Я выхожу ___ дома рано утром.",
            sentence: { es: "Salgo ___ casa temprano.", en: "I leave ___ home early." },
            options: ["из", "в", "к", "от"],
            answer: "из",
            explanation: { es: "«вы-» rige «из + Р.(2)»: «выхожу из дома» (salir de). «в» sería «вхожу в дом».", en: "«вы-» takes «из + genitive(2)»." },
          },
          {
            kind: "fill", id: "ex-t2-f1",
            ruTemplate: "Я подхожу ___ остановке автобуса. (acercarse a)",
            answer: "к",
            hint: { es: "«под-» rige «к + Д.(3)»: «подхожу к остановке» (acercarse a).", en: "«под-» takes «к + dative(3)»." },
            options: ["к", "от", "до", "из"],
          },
          {
            kind: "fill", id: "ex-t2-f2",
            ruTemplate: "Мы доезжаем ___ деревни на машине. (llegar hasta)",
            answer: "до",
            hint: { es: "«до-» rige «до + Р.(2)»: «доезжаем до деревни» (alcanzar).", en: "«до-» takes «до + genitive(2)»." },
            options: ["до", "к", "из", "от"],
          },
          {
            kind: "choice", id: "ex-t2-c2",
            context: { es: "Completa: «Rodeo la ciudad en coche».", en: "Complete: 'I drive around the city'." },
            sentenceRu: "Я объезжаю ___ города на машине.",
            sentence: { es: "Rodeo ___ la ciudad en coche.", en: "I go around ___ the city." },
            options: ["вокруг", "через", "мимо", "по"],
            answer: "вокруг",
            explanation: { es: "«об-» rige «вокруг + Р.(2)»: «объезжаю вокруг города» (rodear).", en: "«об-» takes «вокруг + genitive(2)»." },
          },
          {
            kind: "fill", id: "ex-t2-f3",
            ruTemplate: "Мы проезжаем ___ Кремля на экскурсии. (pasar junto a)",
            answer: "мимо",
            hint: { es: "«про-» rige «мимо + Р.(2)» (pasar junto a), «по + Д.(3)» (pasar por) o «через + В.(4)» (atravesar): «мимо Кремля».", en: "«про-» takes «мимо/по/через»." },
            options: ["мимо", "вокруг", "к", "от"],
          },
          {
            kind: "choice", id: "ex-t2-c3",
            context: { es: "Completa: «Nuestra familia se muda a un piso nuevo».", en: "Complete: 'Our family is moving to a new apartment'." },
            sentenceRu: "Наша семья переезжает ___ новую квартиру.",
            sentence: { es: "Nuestra familia se muda ___ un piso nuevo.", en: "Our family moves ___ a new apartment." },
            options: ["в", "через", "из", "от"],
            answer: "в",
            explanation: { es: "«пере-» sentido «mudarse» rige «в + В.(4)»: «переезжаем в новую квартиру».", en: "«пере-» (move) takes «в + accusative (4)»." },
          },
          {
            kind: "error", id: "ex-t2-e1",
            sentenceRu: "Я выхожу от дома рано утром.",
            errorWord: "от дома",
            fixWord: "из дома",
            explanation: { es: "«вы-» rige «из + Р.(2)» (salir de dentro a fuera): «из дома». «от» se usa con «от-» (apartarse de): «отходить от дома».", en: "«вы-» takes «из», not «от»." },
          },
          {
            kind: "translate", id: "ex-t2-t1",
            es: "Salgo de casa, me acerco a la parada y llego a la universidad.",
            answer: "Я выхожу из дома, подхожу к остановке и доезжаю до университета.",
            accept: ["я выхожу из дома, подхожу к остановке и доезжаю до университета"],
            hint: { es: "вы-+из, под-+к, до-+до (gobiernos fijos de la Таблица 2).", en: "Fixed governments of Table 2." },
          },
        ],
      },
      {
        id: "ex-reciprocal",
        title: { es: "Приставки recíprocas de grupo: с-+-ся (converger) y рас-+-ся (dispersarse)", en: "Reciprocal group prefixes: с-+-ся (converge) and рас-+-ся (disperse)" },
        desc: { es: "Movimiento de grupo (plural + -ся): с-+-ся = HACIA un punto; рас-+-ся = LEJOS de un punto.", en: "Group movement (plural + -ся): с-+-ся = toward; рас-+-ся = away." },
        items: [
          {
            kind: "choice", id: "ex-rc-c1",
            context: { es: "«Los estudiantes confluyen en la plaza para el mitin»", en: "«Students converge on the square for the rally»" },
            sentenceRu: "Студенты ___ на площади на митинг.",
            sentence: { es: "Los estudiantes ___ en la plaza para el mitin.", en: "Students ___ on the square for the rally." },
            options: ["сходятся", "расходятся", "приходят", "уходят"],
            answer: "сходятся",
            explanation: { es: "«с-+-ся» = converger (grupo HACIA un punto): «сходятся на площади» (+на+В.4).", en: "«с-+-ся» = converge: «сходятся на площади»." },
          },
          {
            kind: "choice", id: "ex-rc-c2",
            context: { es: "«Después de la clase los estudiantes se dispersan por las aulas»", en: "«After class students disperse to classrooms»" },
            sentenceRu: "После лекции студенты ___ по аудиториям.",
            sentence: { es: "Después de la clase los estudiantes ___ por las aulas.", en: "After the lecture students ___ to classrooms." },
            options: ["расходятся", "сходятся", "приходят", "уходят"],
            answer: "расходятся",
            explanation: { es: "«рас-+-ся» = dispersarse (grupo LEJOS, por direcciones distintas): «расходятся по аудиториям» (+по+Д.3).", en: "«рас-+-ся» = disperse: «расходятся по аудиториям»." },
          },
          {
            kind: "fill", id: "ex-rc-f1",
            ruTemplate: "Делегаты ___ на конференцию из разных городов. (converger, vehículo)",
            answer: "съезжались",
            hint: { es: "Converger en vehículo → «с-+-ся» sobre «ездить»: «съезжались на конференцию».", en: "Converge by vehicle → «с-+-ся» on «ездить»." },
            options: ["съезжались", "разъезжались", "приезжали", "уезжали"],
          },
          {
            kind: "fill", id: "ex-rc-f2",
            ruTemplate: "После спектакля зрители ___ из театра по домам. (dispersarse, vehículo)",
            answer: "разъезжаются",
            hint: { es: "Dispersarse en vehículo → «рас-+-ся» sobre «ездить»: «разъезжаются из театра по домам».", en: "Disperse by vehicle → «рас-+-ся» on «ездить»." },
            options: ["разъезжаются", "съезжаются", "приезжают", "уезжают"],
          },
          {
            kind: "choice", id: "ex-rc-c3",
            context: { es: "Completa: «Los estudiantes convergen en la plaza para el mitin».", en: "Complete: 'The students converge on the square for the rally'." },
            sentenceRu: "Студенты сходят___ на площади на митинг.",
            sentence: { es: "Los estudiantes ___ en la plaza para el mitin.", en: "Students ___ on the square for the rally." },
            options: ["ся", "сь", "те", "ть"],
            answer: "ся",
            explanation: { es: "El reflexivo «-ся» marca la acción recíproca/dispersa del grupo. Sin «-ся», «сходить» = ir una vez (uso especial).", en: "Reflexive «-ся» marks reciprocal group action." },
          },
          {
            kind: "error", id: "ex-rc-e1",
            sentenceRu: "После митинга люди сходятся по домам. (se dispersan a sus casas)",
            errorWord: "сходятся",
            fixWord: "расходятся",
            explanation: { es: "Si después del mitin la gente se va a sus casas (LEJOS del punto, direcciones distintas), es «рас-+-ся» = «расходятся по домам». «сходятся» sería converger (HACIA).", en: "After the rally, dispersing home is «расходятся», not «сходятся»." },
          },
          {
            kind: "translate", id: "ex-rc-t1",
            es: "Los delegados confluían en la conferencia y, al terminar, se dispersaban a sus hoteles.",
            answer: "Делегаты съезжались на конференцию, а потом расходились по гостиницам.",
            accept: ["делегаты съезжались на конференцию, а потом расходились по гостиницам", "делегаты съезжались на конференцию и потом расходились по гостиницам"],
            hint: { es: "Converger en vehículo (съезжались) + dispersarse a pie (расходились по+Д.3).", en: "Converge (съезжались) + disperse (расходились)." },
          },
        ],
      },
      {
        id: "ex-po-exception",
        title: { es: "Excepción по-: по-+I (inicio) vs по-+II (actividad limitada «un rato»)", en: "по- exception: по-+I (start) vs по-+II (limited activity «a bit»)" },
        desc: { es: "по-+I=СВ inicio una dirección (пошли); по-+II=СВ actividad dispersa limitada en tiempo (походила un rato).", en: "по-+I=perfective start; по-+II=perfective limited activity." },
        items: [
          {
            kind: "choice", id: "ex-pe-c1",
            context: { es: "«Los escolares empezaron a pasear por Moscú»", en: "«Students started walking around Moscow»" },
            sentenceRu: "Школьники сдали экзамены и ___ гулять по Москве.",
            sentence: { es: "Los escolares terminaron los exámenes y ___ a pasear por Moscú.", en: "Students finished exams and ___ to walk around Moscow." },
            options: ["пошли", "походили", "ходили", "шли"],
            answer: "пошли",
            explanation: { es: "Inicio del movimiento en una dirección → по-+I: «пошли» (empezaron a ir).", en: "Start in one direction → по-+I: «пошли»." },
          },
          {
            kind: "choice", id: "ex-pe-c2",
            context: { es: "«Tatiana paseó un rato por las tiendas»", en: "«Tatiana strolled the shops a bit»" },
            sentenceRu: "Татьяна ___ по магазинам и купила летнюю одежду.",
            sentence: { es: "Tatiana ___ por las tiendas y compró ropa de verano.", en: "Tatiana ___ the shops and bought summer clothes." },
            options: ["походила", "пошла", "ходила", "шла"],
            answer: "походила",
            explanation: { es: "Actividad limitada en tiempo, varias direcciones («por las tiendas», «un rato») → по-+II: «походила».", en: "Time-limited activity → по-+II: «походила»." },
          },
          {
            kind: "fill", id: "ex-pe-f1",
            ruTemplate: "Друзья встретились и ___ в парк Победы. (en coche, al empezar el trayecto)",
            answer: "поехали",
            hint: { es: "Inicio del movimiento en una dirección (vehículo) → по-+I: «поехали» (se fueron al parque).", en: "Start by vehicle → по-+I: «поехали»." },
            options: ["поехали", "поездили", "ездили", "ехали"],
          },
          {
            kind: "fill", id: "ex-pe-f2",
            ruTemplate: "Мне хочется ___ по миру и посмотреть разные страны. (un rato)",
            answer: "поездить",
            hint: { es: "Actividad limitada en tiempo, dispersa («por el mundo», «un rato») → по-+II: «поездить».", en: "Limited activity → по-+II: «поездить»." },
            options: ["поездить", "поехать", "ездить", "ехать"],
          },
          {
            kind: "choice", id: "ex-pe-c3",
            context: { es: "La regla dice que un prefijo sobre «ходить» da un verbo imperfectivo. ¿Por qué «походить» es perfectivo?", en: "The rule says a prefix on «ходить» gives an imperfective verb. Why is «походить» perfective?" },
            sentenceRu: "«походить» es perfectivo porque «по-» aporta el matiz de ___.",
            sentence: { es: "«походить» es perfectivo porque «по-» aporta el matiz de ___.", en: "«походить» is perfective because «по-» adds the nuance of ___." },
            options: ["un rato de actividad", "una sola dirección", "un inicio puntual", "una llegada al destino"],
            answer: "un rato de actividad",
            explanation: { es: "Regla: «по-» sobre «ходить» (el verbo de ir en varias direcciones) significa «durante un rato»: la actividad queda cerrada y por eso el verbo es perfectivo.\nAsí se ve: «Татьяна походила по магазинам и купила одежду»", en: "Rule: «по-» on «ходить» (the verb for going in several directions) means «for a while»: the activity is closed, and that makes the verb perfective.\nLike this: 'Татьяна походила по магазинам и купила одежду'" },
          },
          {
            kind: "error", id: "ex-pe-e1",
            sentenceRu: "Татьяна пошла по магазинам и купила одежду. (= paseó un rato por las tiendas)",
            errorWord: "пошла",
            fixWord: "походила",
            explanation: { es: "Si el sentido es «paseó un rato por las tiendas» (actividad dispersa limitada en tiempo), es по-+II «походила». «пошла» (по-+I) sería «se fue a» (dirección única).", en: "«Strolled a bit» is по-+II «походила», not «пошла»." },
          },
          {
            kind: "translate", id: "ex-pe-t1",
            es: "Tengo ganas de volar un rato en globo.",
            answer: "Мне хочется полетать на воздушном шаре.",
            accept: ["мне хочется полетать на воздушном шаре", "хочется полетать на воздушном шаре"],
            hint: { es: "Actividad limitada en tiempo (volar un rato) → по-+II «полетать».", en: "Limited activity → по-+II «полетать»." },
          },
        ],
      },
      {
        id: "ex-figurative",
        title: { es: "Переносные значения: идти/везти/вести/носить (usos figurados)", en: "Figurative meanings: идти/везти/вести/носить" },
        desc: { es: "идти (funciona/pasa/circula/se celebra/llueve/sienta); везти (suerte); вести (comportarse/conducir/dirigir); носить (nombre/puesto).", en: "идти (work/pass/run/on/rain/suit); везти (luck); вести (behave/drive/conduct); носить (name/wear)." },
        items: [
          {
            kind: "choice", id: "ex-fg-c1",
            context: { es: "«El reloj funciona bien»", en: "«The clock works well»" },
            sentenceRu: "Эти часы всегда ___ правильно.",
            sentence: { es: "Este reloj siempre ___ bien.", en: "These clocks always ___ correctly." },
            options: ["идут", "ходят", "везут", "носят"],
            answer: "идут",
            explanation: { es: "«часы идут» = el reloj funciona (sentido figurado de «идти»).", en: "«часы идут» = clock works (figurative)." },
          },
          {
            kind: "choice", id: "ex-fg-c2",
            context: { es: "«Tuvo suerte, ganó un millón»", en: "«He was lucky, won a million»" },
            sentenceRu: "Ему ___, он выиграл миллион рублей!",
            sentence: { es: "¡Él ___, ganó un millón de rublos!", en: "He ___, he won a million rubles!" },
            options: ["повезло", "везло", "повезёт", "везёт"],
            answer: "повезло",
            explanation: { es: "«повезло» (pasado neutro, impersonal) = tuvo suerte. Gobierno: кому? + Д.(3) «ему».", en: "«повезло» (past neuter) = was lucky." },
          },
          {
            kind: "fill", id: "ex-fg-f1",
            ruTemplate: "Посмотри в окно, ___ первый снег!",
            answer: "идёт",
            hint: { es: "«идёт снег/дождь» = nieva/llueve (impersonal, sujeto = precipitación).", en: "«идёт снег» = snows (impersonal)." },
            options: ["идёт", "ходит", "везёт", "ведёт"],
          },
          {
            kind: "fill", id: "ex-fg-f2",
            ruTemplate: "Концертный зал ___ имя композитора Чайковского. (llevar nombre)",
            answer: "носит",
            hint: { es: "«носить имя» (habitual/permanente) = llevar un nombre. «несёт» sería llevar en mano ahora.", en: "«носить имя» = bear a name." },
            options: ["носит", "несёт", "ведёт", "идёт"],
          },
          {
            kind: "choice", id: "ex-fg-c3",
            context: { es: "«Antón conduce bien el coche»", en: "«Anton drives well»" },
            sentenceRu: "Антон хорошо ___ машину.",
            sentence: { es: "Antón ___ bien el coche.", en: "Anton ___ the car well." },
            options: ["водит", "ведёт", "возит", "носит"],
            answer: "водит",
            explanation: { es: "«водить машину» (НСВ habitual) = conducir un coche. «ведёт» sería СВ (conduce ahora).", en: "«водить машину» = drive (imperfective habitual)." },
          },
          {
            kind: "fill", id: "ex-fg-f3",
            ruTemplate: "Он ___ себя хорошо.",
            answer: "ведёт",
            hint: { es: "«вести себя (как?)» = comportarse; «ведёт себя хорошо».", en: "«вести себя» = behave." },
            options: ["ведёт", "водит", "носит", "везёт"],
          },
          {
            kind: "error", id: "ex-fg-e1",
            sentenceRu: "На улице ходит дождь. (llueve)",
            errorWord: "ходит дождь",
            fixWord: "идёт дождь",
            explanation: { es: "«идёт дождь/снег» = llueve/nieva (impersonal con «идти», no «ходить»). «ходит» no se usa para precipitaciones.", en: "«идёт дождь» = it rains (with идти, not ходить)." },
          },
          {
            kind: "translate", id: "ex-fg-t1",
            es: "¡Qué rápido pasa el tiempo! Llueve y no tengo suerte.",
            answer: "Как быстро идёт время! Идёт дождь, и мне не везёт.",
            accept: ["как быстро идёт время! идёт дождь, и мне не везёт", "как быстро идёт время! идёт дождь и мне не везёт"],
            hint: { es: "«время идёт» (pasa), «идёт дождь» (llueve), «мне не везёт» (no tengo suerte, кому?+Д.3).", en: "«время идёт», «идёт дождь», «мне не везёт»." },
          },
        ],
      },
    ],
  },

  // ---------- 5. LESSON TEST (35 preguntas, respuesta libre por teclado) ----------
  lessonTest: {
    title: { es: "Test Урок 6 · Дорога в Россию 3 (сертификационный B2)", en: "Lesson 6 Test · Дорога в Россию 3 (certification B2)" },
    desc: {
      es: "35 preguntas de respuesta libre (teclado), ordenadas por dificultad. Modo focus: el resto del contenido se nubla. Al final, diagnóstico con puntaje y áreas a reforzar.",
      en: "35 free-answer questions (keyboard), ordered by difficulty. Focus mode: the rest of the content dims. At the end, a diagnosis with a score and areas to reinforce.",
    },
    questions: [
      // ═══════ 1‑12 · FÁCIL (СВ/НСВ básico, Табл.2 preposiciones, figurados básicos) ═══════
      { id: "t1", difficulty: "easy", category: "aspect",
        prompt: { es: "НСВ (был y se fue, a pie): «Вчера ко мне ___ друг (= был, сейчас его нет)».", en: "Imperfective (was and left, on foot): «Вчера ко мне ___ друг (= был, сейчас его нет)»." },
        answer: "приходил",
        trap: { es: "Estuvo y se fue, ahora no está → НСВ «приходил». «пришёл» sería que sigue aquí.", en: "Was and left → imperfective «приходил»." } },
      { id: "t2", difficulty: "easy", category: "aspect",
        prompt: { es: "СВ (ahora aquí, a pie): «Сегодня к нам ___ декан (= он сейчас у нас)».", en: "Perfective (now here, on foot): «Сегодня к нам ___ декан (= он сейчас у нас)»." },
        answer: "пришёл",
        trap: { es: "Llegó y se quedó, ahora está aquí → СВ «пришёл».", en: "Arrived and stayed → perfective «пришёл»." } },
      { id: "t3", difficulty: "easy", category: "aspect",
        prompt: { es: "НСВ (proceso + acción simultánea): «Михаил ___ к дому и искал ключи».", en: "Imperfective (process): «Михаил ___ к дому и искал ключи»." },
        answer: "подходил",
        trap: { es: "Proceso en marcha + acción simultánea → НСВ «подходил».", en: "Process → imperfective «подходил»." } },
      { id: "t4", difficulty: "easy", category: "aspect",
        prompt: { es: "СВ (resultado): «Когда Михаил ___ к дому, он нашёл ключи».", en: "Perfective (result): «Когда Михаил ___ к дому, он нашёл ключи»." },
        answer: "подошёл",
        trap: { es: "Resultado alcanzado → СВ «подошёл».", en: "Reached → perfective «подошёл»." } },
      { id: "t5", difficulty: "easy", category: "aspect",
        prompt: { es: "НСВ (habitual, a pie): «Каждый день Антон ___ в 10 часов».", en: "Imperfective (habitual, on foot): «Каждый день Антон ___ в 10 часов»." },
        answer: "приходил",
        trap: { es: "Habitual («каждый день») → НСВ «приходил».", en: "Habitual → imperfective «приходил»." } },
      { id: "t6", difficulty: "easy", category: "aspect",
        prompt: { es: "СВ (único hoy, a pie): «Сегодня Антон ___ в 10:30».", en: "Perfective (single today, on foot): «Сегодня Антон ___ в 10:30»." },
        answer: "пришёл",
        trap: { es: "Evento único de hoy → СВ «пришёл».", en: "Single event → perfective «пришёл»." } },
      { id: "t7", difficulty: "easy", category: "motionpref",
        prompt: { es: "Табл.2, gobierno de «вы-»: «Я выхожу ___ дома рано утром».", en: "Table 2, government of «вы-»: «Я выхожу ___ дома рано утром»." },
        answer: "из",
        trap: { es: "«вы-» rige «из + Р.(2)»: «из дома» (salir de). No «от».", en: "«вы-» takes «из»." } },
      { id: "t8", difficulty: "easy", category: "motionpref",
        prompt: { es: "Табл.2, gobierno de «под-»: «Я подхожу ___ остановке».", en: "Table 2, government of «под-»: «Я подхожу ___ остановке»." },
        answer: "к",
        trap: { es: "«под-» rige «к + Д.(3)»: «к остановке» (acercarse a).", en: "«под-» takes «к»." } },
      { id: "t9", difficulty: "easy", category: "motionpref",
        prompt: { es: "Табл.2, gobierno de «до-»: «Мы доезжаем ___ деревни».", en: "Table 2, government of «до-»: «Мы доезжаем ___ деревни»." },
        answer: "до",
        trap: { es: "«до-» rige «до + Р.(2)»: «до деревни» (alcanzar).", en: "«до-» takes «до»." } },
      { id: "t10", difficulty: "easy", category: "motion",
        prompt: { es: "Переносное (funcionar): «Эти часы всегда ___ правильно».", en: "Figurative (work): «Эти часы всегда ___ правильно»." },
        answer: "идут",
        trap: { es: "«часы идут» = el reloj funciona (sentido figurado de «идти»).", en: "«часы идут» = clock works." } },
      { id: "t11", difficulty: "easy", category: "motion",
        prompt: { es: "Переносное (suerte, impersonal): «Ему ___, он выиграл миллион!»", en: "Figurative (luck): «Ему ___, он выиграл миллион!»" },
        answer: "повезло",
        trap: { es: "«повезло» (pasado neutro, impersonal) = tuvo suerte. Gobierno: кому? + Д.(3).", en: "«повезло» = was lucky." } },
      { id: "t12", difficulty: "easy", category: "motion",
        prompt: { es: "Переносное (llevar nombre): «Концертный зал ___ имя Чайковского».", en: "Figurative (bear name): «Концертный зал ___ имя Чайковского»." },
        answer: "носит",
        trap: { es: "«носить имя» (habitual) = llevar un nombre. «несёт» sería llevar en mano ahora.", en: "«носить имя» = bears name." } },

      // ═══════ 13‑24 · MEDIO (proceso/resultado, recíprocas, по- excepción, figurados) ═══════
      { id: "t13", difficulty: "medium", category: "aspect",
        prompt: { es: "НСВ (proceso + habitual): «Когда я ___ из дома, я всегда брал зонт».", en: "Imperfective (process + habitual): «Когда я ___ из дома, я всегда брал зонт»." },
        answer: "выходил",
        trap: { es: "Proceso + habitual («когда... siempre») → НСВ «выходил».", en: "Process + habitual → imperfective «выходил»." } },
      { id: "t14", difficulty: "medium", category: "aspect",
        prompt: { es: "СВ (resultado): «Я ___ из дома и открыл зонт».", en: "Perfective (result): «Я ___ из дома и открыл зонт»." },
        answer: "вышел",
        trap: { es: "Resultado completado (salió una vez) → СВ «вышел».", en: "Completed result → perfective «вышел»." } },
      { id: "t15", difficulty: "medium", category: "aspect",
        prompt: { es: "НСВ (был y se fueron): «Туристы ___ в Москву (= были, потом уехали в Петербург)».", en: "Imperfective (were and left): «Туристы ___ в Москву (= были, потом уехали в Петербург)»." },
        answer: "приезжали",
        trap: { es: "Estuvieron y se fueron (= были, сейчас нет) → НСВ «приезжали».", en: "Were and left → imperfective «приезжали»." } },
      { id: "t16", difficulty: "medium", category: "aspect",
        prompt: { es: "СВ (ahora aquí): «Туристы ___ в Москву и начали осматривать город (= сейчас в Москве)».", en: "Perfective (now here): «Туристы ___ в Москву и начали осматривать город (= сейчас в Москве)»." },
        answer: "приехали",
        trap: { es: "Llegaron y se quedaron (= сейчас в Москве) → СВ «приехали».", en: "Arrived and stayed → perfective «приехали»." } },
      { id: "t17", difficulty: "medium", category: "motionpref",
        prompt: { es: "Recíproca converger: «Студенты ___ на площади на митинг».", en: "Reciprocal converge: «Студенты ___ на площади на митинг»." },
        answer: "сходятся",
        trap: { es: "«с-+-ся» = converger (grupo HACIA un punto): «сходятся на площади».", en: "«с-+-ся» = converge." } },
      { id: "t18", difficulty: "medium", category: "motionpref",
        prompt: { es: "Recíproca dispersarse: «После лекции студенты ___ по аудиториям».", en: "Reciprocal disperse: «После лекции студенты ___ по аудиториям»." },
        answer: "расходятся",
        trap: { es: "«рас-+-ся» = dispersarse (grupo LEJOS, direcciones distintas): «расходятся по аудиториям».", en: "«рас-+-ся» = disperse." } },
      { id: "t19", difficulty: "medium", category: "motionpref",
        prompt: { es: "по-+I (inicio): «Школьники ___ гулять по Москве» (empezaron a pasear).", en: "по-+I (start): «Школьники ___ гулять по Москве» (they began to walk)." },
        answer: "пошли",
        trap: { es: "Inicio del movimiento en una dirección → по-+I: «пошли».", en: "Start → по-+I: «пошли»." } },
      { id: "t20", difficulty: "medium", category: "motionpref",
        prompt: { es: "по-+II (actividad limitada): «Татьяна ___ по магазинам» (paseó un rato).", en: "по-+II (limited activity): «Татьяна ___ по магазинам» (she walked for a while)." },
        answer: "походила",
        trap: { es: "Actividad limitada en tiempo, dispersa → по-+II: «походила».", en: "Limited activity → по-+II: «походила»." } },
      { id: "t21", difficulty: "medium", category: "motionpref",
        prompt: { es: "«пере-» sentido «mudarse»: «Мы переезжаем ___ новую квартиру».", en: "«пере-» sense «move»: «Мы переезжаем ___ новую квартиру»." },
        answer: "в",
        trap: { es: "«пере-» (mudarse) rige «в + В.(4)»: «в новую квартиру». «через» sería «cruzar».", en: "«пере-» (move) takes «в»." } },
      { id: "t22", difficulty: "medium", category: "motion",
        prompt: { es: "Переносное (lluvia): «На улице ___ дождь!»", en: "Figurative (rain): «На улице ___ дождь!»" },
        answer: "идёт",
        trap: { es: "«идёт дождь» = llueve (impersonal con «идти», no «ходить»).", en: "«идёт дождь» = it rains." } },
      { id: "t23", difficulty: "medium", category: "motion",
        prompt: { es: "Переносное (conducir): «Антон хорошо ___ машину».", en: "Figurative (drive): «Антон хорошо ___ машину»." },
        answer: "водит",
        trap: { es: "«водить машину» (НСВ habitual) = conducir. «ведёт» sería СВ (conduce ahora).", en: "«водить машину» = drive (imperfective)." } },
      { id: "t24", difficulty: "medium", category: "motion",
        prompt: { es: "Переносное (pasar): «Как быстро ___ время!»", en: "Figurative (pass): «Как быстро ___ время!»" },
        answer: "идёт",
        trap: { es: "«время идёт» = el tiempo pasa (sentido figurado de «идти»).", en: "«время идёт» = time passes." } },

      // ═══════ 25‑35 · DIFÍCIL (proceso/resultado complejo, excepción по-, recíprocas vehículo, síntesis) ═══════
      { id: "t25", difficulty: "hard", category: "aspect",
        prompt: { es: "НСВ (proceso con subordinada): «Когда туристы ___ мост, они увидели лодку».", en: "Imperfective (process with subordinate): «Когда туристы ___ мост, они увидели лодку»." },
        answer: "переходили",
        trap: { es: "Proceso en marcha (subordinada «когда...» + acción simultánea «увидели») → НСВ «переходили».", en: "Process → imperfective «переходили»." } },
      { id: "t26", difficulty: "hard", category: "motionpref",
        prompt: { es: "по-+II (excepción, viajar un rato): «Мне хочется ___ по миру» (viajar un rato por el mundo).", en: "по-+II (exception, travel a bit): «Мне хочется ___ по миру» (to travel around the world for a while)." },
        answer: "поездить",
        trap: { es: "Actividad limitada en tiempo, dispersa → по-+II: «поездить». «поехать» (по-+I) sería dirección única.", en: "Limited activity → по-+II: «поездить»." } },
      { id: "t27", difficulty: "hard", category: "motionpref",
        prompt: { es: "Recíproca vehículo converger: «Делегаты ___ на конференцию из разных городов».", en: "Reciprocal vehicle converge: «Делегаты ___ на конференцию из разных городов»." },
        answer: "съезжались",
        trap: { es: "Converger en vehículo → «с-+-ся» sobre «ездить»: «съезжались на конференцию».", en: "Converge by vehicle → «съезжались»." } },
      { id: "t28", difficulty: "hard", category: "motionpref",
        prompt: { es: "Recíproca vehículo dispersar, complemento: «Зрители разъезжаются ___ театра по домам».", en: "Reciprocal vehicle disperse, complement: «Зрители разъезжаются ___ театра по домам»." },
        answer: "из",
        trap: { es: "«рас-+-ся» + origen «из + Р.(2)»: «из театра» (del punto común).", en: "«рас-+-ся» + «из + genitive(2)»." } },
      { id: "t29", difficulty: "hard", category: "motionpref",
        prompt: { es: "Marca del grupo: «сходятся» lleva el sufijo reflexivo ___, «сходить» no lo lleva.", en: "Group mark: «сходятся» takes the reflexive suffix ___, «сходить» does not." },
        answer: "-ся",
        trap: { es: "El reflexivo «-ся» marca la acción recíproca/dispersa del grupo.", en: "Reflexive «-ся» marks reciprocal action." } },
      { id: "t30", difficulty: "hard", category: "motionpref",
        prompt: { es: "¿Por qué «походить» (по-+II) es СВ? Por la ___ temporal (un rato).", en: "Why is «походить» (по-+II) perfective? Because of the temporal ___ (a while)." },
        answer: "limitación",
        trap: { es: "«по-» + II = СВ porque aporta la LIMITACIÓN TEMPORAL, que cierra la actividad.", en: "«по-» + II = perfective because of TIME LIMITATION." },
      accept: ["limitation"]
      },
      { id: "t31", difficulty: "hard", category: "motion",
        prompt: { es: "Переносное (sienta bien, кому? Д.3): «Тебе так ___ новая причёска!»", en: "Figurative (suits, кому? dat.3): «Тебе так ___ новая причёска!»" },
        answer: "идёт",
        trap: { es: "«причёска идёт кому?(3)» = le sienta bien. Gobierno: кому? + Д.(3).", en: "«причёска идёт кому?(3)» = suits." } },
      { id: "t32", difficulty: "hard", category: "motion",
        prompt: { es: "Переносное (comportarse): «Он ___ себя хорошо».", en: "Figurative (behave): «Он ___ себя хорошо»." },
        answer: "ведёт",
        trap: { es: "«вести себя (как?)» = comportarse; «ведёт себя хорошо».", en: "«вести себя» = behave." } },
      { id: "t33", difficulty: "hard", category: "motionpref",
        prompt: { es: "Табл.2, gobierno de «об-»: «Я объезжаю ___ города» (rodear).", en: "Table 2, government of «об-»: «Я объезжаю ___ города» (to go around)." },
        answer: "вокруг",
        trap: { es: "«об-» rige «вокруг + Р.(2)»: «вокруг города» (rodear).", en: "«об-» takes «вокруг»." } },
      { id: "t34", difficulty: "hard", category: "motionpref",
        prompt: { es: "Табл.2, gobierno de «про-»: «Мы проезжаем ___ Кремля» (pasar junto a).", en: "Table 2, government of «про-»: «Мы проезжаем ___ Кремля» (to pass by)." },
        answer: "мимо",
        trap: { es: "«про-» rige «мимо + Р.(2)» (pasar junto a), «по + Д.(3)» o «через + В.(4)»: «мимо Кремля».", en: "«про-» takes «мимо/по/через»." } },
      { id: "t35", difficulty: "hard", category: "motion",
        prompt: { es: "Síntesis (3 figurados): «Как быстро ___ время! На улице ___ дождь, и мне не ___» (pasa / llueve / no tengo suerte).", en: "Synthesis (3 figurative): «Как быстро ___ время! На улице ___ дождь, и мне не ___» (passes / rains / no luck)." },
        answer: "идёт, идёт, везёт",
        trap: { es: "«время идёт» (pasa), «идёт дождь» (llueve), «мне не везёт» (no tengo suerte). Los tres son usos figurados.", en: "«время идёт», «идёт дождь», «мне не везёт»." } },
    ],
  },
};
