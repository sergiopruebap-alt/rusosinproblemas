import type { DorogaModule } from "./doroga1-grammar";

// ============================================================
//  FASE III · УРОК 3 (Дорога в Россию 3, сертификационный B2 / ТРКИ-2)
//  PDF: «Дорога в Россию 3» (первый уровень - II), Урок 3 (págs. 62–91).
//  Тема: «Система образования, учёба, наука, работа».
//  Речевые образцы (verbatim del libro):
//    «Книга, читаемая студентом, очень интересная. (= которую читает
//     студент. = которая читается студентом.)
//     Неделю назад я получил письмо, написанное моим братом. (= которое
//     написал мой брат. = которое было написано моим братом.)»
//  Грамматический материал del урока (verbatim del índice del libro):
//    Причастия (продолжение):
//      I.   Страдательные (пассивные) причастия настоящего времени
//           (от глаголов НСВ).
//      II.  Страдательные (пассивные) причастия прошедшего времени
//           (от глаголов СВ).
//      III. Краткая форма страдательных причастий.
//  Тексты del урока: «Система образования в России» (детский сад, школа,
//    гимназия, лицей, вуз, ЕГЭ), В.М. Шукшин (биография), «Экзамен»
//    (по рассказу В.М. Шукшина), биografías de Ломоносов, Гинзбург,
//    Мери, Казаков, Демидовы, Поповский.
//  Es la TERCERA lección del Libro 3: continua el sistema de los
//  ПРИЧАСТИЯ por su vertiente PASIVA — las страдательные причастия.
//  Mientras las действительные (урок 2) dicen qué HACE el sustantivo
//  (agente), las страдательные dicen qué se LE HACE (paciente): el
//  sustantivo modificado es el OBJETO de la acción, y el agente va en
//  instrumental (Т.(5)): «книга, читаемая студентом» = «книга, которую
//  читает студент». Solo se forman de verbos ПЕРЕХОДНЫХ (transitivos,
//  con objeto directo). Presente: del НСВ, sufijos -ем- (I спр) y -им-
//  (II спр) — «читаемый», «изучаемый», «любимый», «производимый».
//  Pasado: del СВ (no del НСВ), tres sufijos: -нн- (I спр, escribir →
//  написать → написанный), -енн- (II спр, con mutación consonántica:
//  построить → построенный, купить → купленный) y -т- (verbos
//  monoconsonánticos: открыть → открытый, забыть → забытый). La
//  КРАТКАЯ ФОРМА es predicado (no atributo): solo nominativo, concordancia
//  solo género+número, sin caso — «книга написана», «дом построен»,
//  «стихи написаны»; con «был/будет» para tiempos. Equivalencias: toda
//  страд. прич. = «который + activo» = «который + -ся (pasiva refleja)»
//  = «который + краткая форма». Registro escrito (prensa, libros);
//  en habla, «который» o «-ся».
// ============================================================

export const B3L3_MODULE: DorogaModule = {
  id: "b3-l3",
  book: 3,
  lesson: 3,
  fase: "III",
  urokTitleRu:
    "Книга, читаемая студентом, очень интересная. Неделю назад я получил письмо, написанное моим братом.",
  urokTitleEs:
    "El libro que lee el estudiante es muy interesante. Hace una semana recibí una carta escrita por mi hermano.",
  skill: {
    es: "Comprender la СтРАДАТЕЛЬНОЕ ПРИЧАСТИЕ (pasiva): el sustantivo modificado es el PACIENTE (objeto) de la acción, y el agente va en instrumental (Т.(5)): «книга, читаемая студентом» = «книга, которую читает студент». Solo de verbos ПЕРЕХОДНЫХ (transitivos). Distinguir действительное (activo, el sustantivo es agente) de страдательное (pasivo, el sustantivo es paciente) — Таблица 1: «студент, читающий книгу» ↔ «книга, читаемая студентом».\nFormar СТРАДАТЕЛЬНЫЕ ПРИЧАСТИЯ НАСТОЯЩЕГО (от НСВ): I спр → -ем- (читать→читаемый, изучать→изучаемый, обсуждать→обсуждаемый); II спр → -им- (любить→любимый, производить→производимый, переводить→переводимый). Equivalen a «который + activo presente» y a «который + -ся presente»: «язык, изучаемый ими» = «который они изучают» = «который изучается ими».\nFormar СТРАДАТЕЛЬНЫЕ ПРИЧАСТИЯ ПРОШЕДШЕГО (от СВ): tres sufijos. -нн- (I спр, escribir-type: написать→написанный, прочитать→прочитанный, сделать→сделанный); -енн- (II спр con mutación consonántica: построить→построенный, изучить→изученный, купить→купленный); -т- (monoconsonánticos: открыть→открытый, забыть→забытый, взять→взятый). Equivalen a «который + activo СВ pasado» y a «который + краткая форма»: «письмо, написанное братом» = «которое написал брат» = «которое было написано братом».\nDeclinar las страд. прич. por género, número y caso (Таблица 3: изучаемый/ого/ому/ым/ом; Таблица 6: построенное/ого/ому/ым/ом), concordando con el sustantivo.\nDistinguir ПОЛНАЯ forma (atributo, declinada, antes del sustantivo o en причастный оборот) de КРАТКАЯ forma (predicado, solo nominativo, género+número sin caso): m -н/-ен, f -на, n -но, pl -ны — «книга написана», «роман переведён», «стихи написаны»; con «был/была/было/были» para pasado, «будет» para futuro.\nTransformar en tres vías: действ. прич. ↔ страд. прич. ↔ «который» ↔ краткая: «Ломоносов, основавший университет» ↔ «Университет, основанный Ломоносовым» ↔ «Университет был основан Ломоносовым».",
    en: "Understand the PASSIVE PARTICIPLE: the modified noun is the PATIENT (object) of the action, and the agent is in the instrumental (Т.(5)): «книга, читаемая студентом» = «книга, которую читает студент». Only from transitive verbs. Distinguish active (noun = agent) from passive (noun = patient).\nForm PASSIVE PRESENT PARTICIPLES (from imperfective): 1st conj. → -ем- (читаемый, изучаемый); 2nd conj. → -им- (любимый, производимый). Equal «который + active present» and «который + -ся present».\nForm PASSIVE PAST PARTICIPLES (from perfective): three suffixes. -нн- (написать→написанный); -енн- with consonant mutation (построить→построенный, купить→купленный); -т- (открыть→открытый, забыть→забытый). Equal «который + active perfective past» and «который + short form».\nDecline passive participles by gender, number and case.\nDistinguish FULL form (attribute, declined) from SHORT form (predicate, nominative only, gender+number): «книга написана», «роман переведён». Transform three ways: active ↔ passive ↔ «который» ↔ short.",
  },
  requires: ["b3-l2"], // tras las действительные причастия del Урок 2.

  // ---------- 1. SUB-TARJETAS DE GRAMÁTICA PURA ----------
  subCards: [
    // ---- 3.1 Страдательные причастия: qué es, отличие de действительных, переходные ----
    {
      id: "b3l3-passive-intro",
      title: {
        es: "Страдательные причастия: qué son, отличие de действительных, solo переходные",
        en: "Passive participles: what they are, difference from active, transitive only",
      },
      ruleStructured: {
        lead: {
          es: "Страдательное (пассивное) причастие describe una acción que se LE HACE al sustantivo (el paciente), no que él hace. El agente va en instrumental (Т.(5)): «книга, читаемая студентом» = «книга, которую читает студент». Solo de verbos ПЕРЕХОДНЫХ (transitivos, con objeto directo). Таблица 1 contrasta active vs passive: «студент, читающий книгу» (active: el estudiante lee) ↔ «книга, читаемая студентом» (passive: el libro es leído por el estudiante).",
          en: "A passive participle describes an action done TO the noun (the patient), not by it. The agent is in the instrumental: «книга, читаемая студентом» = «книга, которую читает студент». Only from transitive verbs. Table 1 contrasts active vs passive.",
        },
        points: [
          { tag: { es: "paciente ≠ agente", en: "patient ≠ agent" }, text: { es: "Действ.: sustantivo = AGENTE («студент, читающий книгу»). Страд.: sustantivo = PACIENTE («книга, читаемая студентом»), el agente va en Т.(5).", en: "Active: noun = agent. Passive: noun = patient, agent in instr." } },
          { tag: { es: "solo переходные", en: "transitive only" }, text: { es: "Solo verbos con objeto directo (читать книгу, строить дом, любить родину). Los непереходные (жить, идти, спать) NO tienen страд. прич.", en: "Only verbs with a direct object. Intransitives have no passive participle." } },
          { tag: { es: "agente en Т.(5)", en: "agent in instr.(5)" }, text: { es: "El agente (si se expresa) va en instrumental: «читаемая СТУДЕНТОМ», «построенная ОТЦОМ», «написанное БРАТОМ».", en: "The agent (if expressed) is in the instrumental: «читаемая студентом»." } },
          { tag: { es: "= который + activo", en: "= который + active" }, text: { es: "«книга, читаемая студентом» = «книга, которую читает студент» (relativa con который en В.(4)).", en: "«книга, читаемая студентом» = «книга, которую читает студент»." } },
          { tag: { es: "= который + -ся", en: "= который + -ся" }, text: { es: "También = «книга, которая читается студентом» (pasiva refleja con -ся). Tres vías equivalente: прич. страд. / который + activo / который + -ся.", en: "Also = «книга, которая читается студентом» (reflexive-passive). Three equivalent ways." } },
        ],
      },
      rule: {
        es: "Las страдательные (пассивные) причастия son la otra mitad del sistema participial ruso. Mientras las действительные (урок 2) presentan al sustantivo como AGENTE — el que hace la acción («студент, читающий книгу»: el estudiante lee—, las страдательные lo presentan como PACIENTE — el que recibe la acción («книга, читаемая студентом»: el libro es leído por el estudiante). El agente, si se expresa, va en instrumental (Т.(5)): «читаемая студентом», «построенная отцом», «нарисованное художником», «написанное братом». La Таблица 1 del libro fija el contraste en presente y pasado: presente НСВ — действ. «студент, читающий книгу» = «который читает книгу» ↔ страд. «книга, читаемая студентом» = «которую читает студент»; pasado НСВ — действ. «студент, читавший книгу» (no hay страд. прош. НСВ); pasado СВ — действ. «студент, прочитавший книгу» = «который прочитал» ↔ страд. «книга, прочитанная студентом» = «которую прочитал студент». El libro añade pares paralelos: «художник, нарисовавший картину» ↔ «картина, нарисованная художником»; «пассажир, забывший вещи» ↔ «вещи, забытые пассажирами»; «учёный, изучающий/изучавший/изучивший проблему» ↔ «проблема, изучаемая/изученная учёным». La restricción clave: las страдательные solo se forman de verbos ПЕРЕХОДНЫХ (transitivos, los que rigen objeto directo en В.(4) sin preposición: читать книгу, строить дом, любить родину, открыть дверь). Los непереходные (жить, идти, спать, болеть, стоять) NO tienen страд. причастия, porque no hay paciente. La triple equivalencia es el puente mental: «книга, читаемая студентом» = «книга, которую читает студент» (relativa con «который» en acusativo «которую») = «книга, которая читается студентом» (pasiva refleja con -ся). La trampa del hispanohablante: el español «el libro leído por el estudiante» usa una pasiva con «ser + participio» y el agente con «por»; el ruso usa el причастие страдательное (un adjetivo, no una perífrasis) y el agente en Т.(5), no «por». Y la selección del verbo: el español puede pasivizar casi cualquier transitivo con «ser + participio», pero el ruso distingue действительное (todos los verbos) de страдательное (solo переходные).",
        en: "Passive participles are the other half of the Russian participle system. While active participles present the noun as the AGENT, passive participles present it as the PATIENT — the one receiving the action. The agent, if expressed, is in the instrumental: «читаемая студентом». Table 1 fixes the contrast: «студент, читающий книгу» (active) ↔ «книга, читаемая студентом» (passive). Restriction: passive participles form only from transitive verbs (читать книгу, строить дом). Intransitives have none. Triple equivalence: «книга, читаемая студентом» = «которую читает студент» = «которая читается студентом».",
      },
      why: {
        es: "El español forma la pasiva con la perífrasis «ser + participio»: «el libro ES LEÍDO por el estudiante», «la casa FUE CONSTRUIDA por el padre», «la carta HA SIDO ESCRITA por el hermano». El agente va con «por». El ruso tiene una vía más comprimida: el причастие страдательное es un ADJETIVO que condensa la pasiva sin verbo «ser» (en atributo), y el agente va en instrumental (Т.(5)), no «por». «книга, читаемая студентом» = literalmente «libro leíble-por-el-estudiante» (adjetivo). Cuando funciona como predicado, aparece la краткая форма sin «ser»: «книга написана» = «el libro está escrito» (el ruso no necesita el verbo «ser» en presente).\n\nLo inevitable es la selección del verbo y el caso del agente. El español pasiviza casi cualquier transitivo con «ser + participio», pero el ruso exige que el verbo sea ПЕРЕХОДНЫЙ (transitivo con objeto directo en В.(4)). «жить в Москве» (intransitivo) no tiene страд. причастия; «строить дом» (transitivo) sí: «дом, построенный отцом». Y el agente va en Т.(5), no en «por»: «книга, читаемая СТУДЕНТОМ», «дом, построенный ОТЦОМ», «письмо, написанное БРАТОМ». La triple equivalencia («прич. страд. = который + activo = который + -ся») es el puente: cuando se duda de la forma del причастие, se reformula con «который + activo» («которую читает студент») o con «-ся» («которая читается студентом») y la frase sigue siendo correcta, solo cambia el registro. Por eso el Урок 3 abre con la Таблица 1: el contraste active/passive es la base de todo el sistema pasivo.",
        en: "Spanish forms the passive with «ser + participio» and the agent with «por». Russian has a more compressed path: the passive participle is an ADJECTIVE that condenses the passive without «ser», and the agent is in the instrumental (Т.(5)), not «por». When it is a predicate, the short form appears without «ser»: «книга написана» = «the book is written».\n\nWhat is inevitable is verb selection and agent case. Russian requires a transitive verb. And the agent is in Т.(5), not «por». The triple equivalence is the bridge.",
      },
      table: {
        caption: {
          es: "Таблица 1 · Действительные ↔ Страдательные (active vs passive)",
          en: "Table 1 · Active ↔ Passive participles",
        },
        headers: [
          { es: "tiempo", en: "tense" },
          { es: "действительное (activo)", en: "active" },
          { es: "страдательное (pasivo)", en: "passive" },
        ],
        rows: [
          { label: { es: "наст. НСВ", en: "pres. impf." }, cells: ["студент, читающий книгу", "книга, читаемая студентом"] },
          { label: { es: "прош. НСВ", en: "past impf." }, cells: ["студент, читавший книгу", "(no existe)"] },
          { label: { es: "прош. СВ", en: "past pf." }, cells: ["студент, прочитавший книгу", "книга, прочитанная студентом"] },
          { label: { es: "прош. СВ", en: "past pf." }, cells: ["художник, нарисовавший картину", "картина, нарисованная художником"] },
          { label: { es: "прош. СВ", en: "past pf." }, cells: ["пассажир, забывший вещи", "вещи, забытые пассажирами"] },
        ],
      },
      examples: [
        { ru: "Книга, читаемая студентом, очень интересная. (= которую читает студент.)", es: "El libro que lee el estudiante es muy interesante.", en: "The book read by the student is very interesting." },
        { ru: "Книга, прочитанная студентом, была очень интересной.", es: "El libro que leyó el estudiante era muy interesante.", en: "The book read by the student was very interesting." },
        { ru: "Картина, нарисованная сибирским художником, находится в музее.", es: "El cuadro pintado por un artista siberiano está en el museo.", en: "The picture painted by a Siberian artist is in the museum." },
        { ru: "Вещи, забытые пассажирами, передали в камеру хранения.", es: "Las cosas olvidadas por los pasajeros las llevaron a consigna.", en: "Things forgotten by passengers were taken to the lost-and-found." },
        { ru: "Проблема, изучаемая учёным, очень сложная.", es: "El problema que estudia el científico es muy complejo.", en: "The problem studied by the scientist is very complex." },
        { ru: "Вечер, организованный студентами, был очень интересным.", es: "La velada organizada por los estudiantes fue muy interesante.", en: "The evening organized by the students was very interesting." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa con «estudiante».", en: "Complete with 'student'." },
          ru: "книга, читаемая ___",
          options: ["студентом", "студент", "студента", "студенту"],
          answer: "студентом",
          explanation: { es: "El agente va en Т.(5): «студентом» (-ом).", en: "The agent is in instr.(5): «студентом»." },
          trap: { es: "Trampa: no es «por студент»; el ruso usa Т.(5).", en: "Trap: not «por»; Russian uses instr.(5)." },
        },
        {
          prompt: { es: "¿De qué verbos se forma el participio pasivo?", en: "From which verbs is the passive participle formed?" },
          ru: "___",
          options: ["solo de los transitivos", "de todos los verbos", "solo de los intransitivos", "solo de los perfectivos"],
          answer: "solo de los transitivos",
          explanation: { es: "Regla: el participio pasivo solo se forma con verbos transitivos, porque necesita un objeto directo que sufra la acción: «читать книгу» da «книга, читаемая».\nAsí se ve: «Книга, читаемая студентом.»", en: "Rule: the passive participle is formed only from transitive verbs, because it needs a direct object that undergoes the action: «читать книгу» gives «книга, читаемая».\nLike this: 'Книга, читаемая студентом.'" },
          trap: { es: "Ojo: «спать» o «работать» no tienen objeto directo, así que no pueden formar este participio.", en: "Watch out: «спать» and «работать» have no direct object, so they cannot form this participle." },
        },
        {
          prompt: { es: "En «книга, читаемая студентом», ¿el libro lee o es leído?", en: "In «книга, читаемая студентом», does the book read or is it read?" },
          ru: "___",
          options: ["es leído", "lee", "las dos cosas", "ninguna de las dos"],
          answer: "es leído",
          explanation: { es: "Regla: en el participio pasivo el sustantivo es quien sufre la acción: el libro no lee, sino que es leído por el estudiante.\nAsí se ve: «Книга, читаемая студентом.»", en: "Rule: in the passive participle the noun is what undergoes the action: the book does not read; it is read by the student.\nLike this: 'Книга, читаемая студентом.'" },
          trap: { es: "Ojo: quien hace la acción es «студентом», en instrumental; el sustantivo principal es el que la sufre.", en: "Watch out: the one performing the action is «студентом», in the instrumental; the main noun is the one undergoing it." },
        },
      ],
    },

    // ---- 3.2 Страдательные причастия настоящего (от НСВ): -ем- / -им- ----
    {
      id: "b3l3-pass-pres",
      title: {
        es: "Страдательные причастия настоящего (от НСВ): -ем- / -им-",
        en: "Passive present participles (from imperfective): -ем- / -им-",
      },
      ruleStructured: {
        lead: {
          es: "Las страдательные причастия настоящего se forman SOLO de глаголы НСВ (transitivos), a partir de la 1.ª persona del singular (я). El sufijo depende de la спряжение: I спр → -ем- (изучать→изучаю→изучаемый; читать→читаю→читаемый; обсуждать→обсуждаю→обсуждаемый); II спр → -им- (любить→люблю→любимый; производить→произвожу→производимый; переводить→перевожу→переводимый). Equivalen a «который + activo presente» y a «который + -ся presente».",
          en: "Passive present participles are formed ONLY from imperfective transitive verbs, from the 1st person singular (я). Suffix by conjugation: 1st → -ем- (читаемый, изучаемый); 2nd → -им- (любимый, производимый). Equal «который + active present» and «который + -ся present».",
        },
        points: [
          { tag: { es: "base: 1.ª sg (я)", en: "base: 1st sg (я)" }, text: { es: "Quitar la -у de «я изучаю / читаю / люблю / произвожу» y añadir el sufijo: изуча-ем-ый, чита-ем-ый, люб-им-ый, производ-им-ый.", en: "Drop -у from «я изучаю / читаю / люблю» and add the suffix." } },
          { tag: { es: "I спр: -ем-", en: "1st conj.: -ем-" }, text: { es: "изучать→изучаемый, читать→читаемый, обсуждать→обсуждаемый, организовать→организуемый, повторять→повторяемый.", en: "изучать→изучаемый, читать→читаемый, обсуждать→обсуждаемый." } },
          { tag: { es: "II спр: -им-", en: "2nd conj.: -им-" }, text: { es: "любить→любимый, производить→производимый, переводить→переводимый, решать→? (I), видеть→видимый.", en: "любить→любимый, производить→производимый, переводить→переводимый." } },
          { tag: { es: "terminaciones", en: "endings" }, text: { es: "-ый (m), -ая (f), -ое (n), -ые (pl): читаемый текст / читаемая книга / читаемое письмо / читаемые книги.", en: "-ый (m), -ая (f), -ое (n), -ые (pl)." } },
          { tag: { es: "doble equivalencia", en: "double equivalence" }, text: { es: "«язык, изучаемый ими» = «который они изучают» (activo) = «который изучается ими» (pasiva -ся).", en: "«язык, изучаемый ими» = «который они изучают» = «который изучается ими»." } },
        ],
      },
      rule: {
        es: "La formación de las страдательные причастия настоящего sigue la misma lógica que las действительные, pero con otra base y otros sufijos. La Таблица 2 del libro la fija. Paso 1: poner el verbo НСВ transitivo en la 1.ª persona del singular (я): изучать→изучаю, читать→читаю, обсуждать→обсуждаю, любить→люблю, производить→произвожу, переводить→перевожу. Paso 2: quitar la -у final y añadir el sufijo según la спряжение. Para la I спряжение el sufijo es -ем-: изуча-ем-ый, чита-ем-ый, обсужда-ем-ый. Para la II спряжение el sufijo es -им-: люб-им-ый, производ-им-ый, перевод-им-ый. Paso 3: añadir las terminaciones adjetivales -ый (m), -ая (f), -ое (n), -ые (pl): читаемый текст, читаемая книга, читаемое письмо, читаемые libros. La equivalencia doble es la marca del presente pasivo: «Студентам очень нравится язык, изучаемый ими в университете» = «который они изучают в университете» (relativa activa con «который» en nominativo, sujeto de «изучают») = «который изучается ими в университете» (pasiva refleja con -ся). El libro lista ejemplos para reconocer el infinitivo: «неизменяемое слово» (изменять), «быстро решаемая задача» (решать), «часто повторяемая людьми пословица» (повторять), «проводимый в школе экзамен» (проводить), «управляемый компьютером полёт» (управлять), «избираемый народом президент» (избирать), «создаваемая художником картина» (создавать), «производимые на заводе часы» (производить), «охраняемая коллекция» (охранять), «не переводимое на русский язык слово» (переводить), «незабываемые встречи» (забывать), «хранимые в музее вещи» (хранить), «проверяемый учителем диктант» (проверять), «исследуемая учёными проблема» (исследовать). La trampa del hispanohablante: la base es la 1.ª persona del SINGULAR (я изучаю), no la 3.ª del plural (как en las действительные, que usaban «они изучают»). Confundir las bases lleva a errores. Y los sufijos son -ем-/-им-, distintos de los activos (-ущ-/-ющ-/-ащ-/-ящ-): «изучающий» (activo, el estudiante estudia) frente a «изучаемый» (pasivo, el problema es estudiado). La selección active/passive depende de quién es el sustantivo: si es agente → действительное; si es paciente → страдательное.",
        en: "The formation of passive present participles follows the same logic as active ones, but with a different base and suffixes. Table 2 fixes it. Step 1: put the imperfective transitive verb in the 1st person singular (я): изучать→изучаю, читать→читаю, любить→люблю. Step 2: drop -у and add the suffix by conjugation. 1st → -ем-: изучаемый, читаемый; 2nd → -им-: любимый, производимый. Step 3: add adjective endings -ый/-ая/-ое/-ые. The double equivalence: «язык, изучаемый ими» = «который они изучают» = «который изучается ими». The base is the 1st person SINGULAR (я изучаю), unlike the active (3rd plural они изучают).",
      },
      why: {
        es: "El español no tiene adjetivos verbales pasivos de presente. «el problema que estudian los científicos» o «el problema estudiado por los científicos» — el segundo usa el participio pasado (estudiado) indistintamente para presente y pasado, porque el español solo tiene un participio pasivo (de pasado). El ruso tiene DOS причастия pasivas: presente (-ем-/-им-, «изучаемый»: el problema que se estudia ahora) y pasado (-нн-/-енн-/-т-, «изученный»: el problema ya estudiado). Es una distinción temporal que el español no marca en el adjetivo verbal pasivo.\n\nLo inevitable es la base 1.ª persona singular. Las действительные наст. (урок 2) se formaban de la 3.ª persona del PLURAL («они изучают» → «изучающий»). Las страдательные наст. se forman de la 1.ª persona del SINGULAR («я изучаю» → «изучаемый»). Es una asimetría que hay que memorizar: activo = 3.ª pl, pasivo = 1.ª sg. Los sufijos también difieren: activo -ущ-/-ющ-/-ащ-/-ящ-, pasivo -ем-/-им-. La mnemotecnia: el pasivo usa la forma más «simple» (1.ª sg, sufijos -ем-/-им- sin distinción de vocal dura/blanda). Y la doble equivalencia con «который + activo» y «который + -ся» permite siempre reformular: «язык, изучаемый ими» = «язык, который они изучают» = «язык, который изучается ими». La elección entre причастие страд., relativa con «который» o pasiva con -ся es de registro: la причастие es escrita; «который» y «-ся» son más habladas.",
        en: "Spanish has no passive present verbal adjective. «el problema estudiado por los científicos» uses the past participle for both present and past. Russian has TWO passive participles: present (-ем-/-им-, «изучаемый») and past (-нн-/-енн-/-т-, «изученный\").\n\nWhat is inevitable is the 1st person singular base. Active present participles form from the 3rd plural; passive present from the 1st singular. Asymmetry: active = 3rd pl, passive = 1st sg. The double equivalence lets one always rephrase.",
      },
      table: {
        caption: {
          es: "Таблица 2 · Formación страд. прич. наст. (от 1.ª sg НСВ)",
          en: "Table 2 · Formation of passive present participles (from 1st sg imperfective)",
        },
        headers: [
          { es: "infinitivo НСВ", en: "imperfective infinitive" },
          { es: "1.ª sg (я)", en: "1st sg (я)" },
          { es: "причастие (m)", en: "participle (m)" },
          { es: "спр.", en: "conj." },
        ],
        rows: [
          { label: { es: "изучать", en: "изучать" }, cells: ["изучаю", "изучаемый", "I (-ем-)"] },
          { label: { es: "читать", en: "читать" }, cells: ["читаю", "читаемый", "I (-ем-)"] },
          { label: { es: "обсуждать", en: "обсуждать" }, cells: ["обсуждаю", "обсуждаемый", "I (-ем-)"] },
          { label: { es: "любить", en: "любить" }, cells: ["люблю", "любимый", "II (-им-)"] },
          { label: { es: "производить", en: "производить" }, cells: ["произвожу", "производимый", "II (-им-)"] },
          { label: { es: "переводить", en: "переводить" }, cells: ["перевожу", "переводимый", "II (-им-)"] },
        ],
      },
      examples: [
        { ru: "Студентам очень нравится язык, изучаемый ими в университете.", es: "A los estudiantes les gusta mucho el idioma que estudian en la universidad.", en: "Students like the language they study at the university." },
        { ru: "Студентов интересует тема, обсуждаемая ими на лекции.", es: "A los estudiantes les interesa el tema que discuten en la clase.", en: "Students are interested in the topic they discuss at the lecture." },
        { ru: "Детям и взрослым нравится шоколад, производимый в России.", es: "A niños y adultos les gusta el chocolate que se produce en Rusia.", en: "Children and adults like the chocolate produced in Russia." },
        { ru: "Материал, повторяемый несколько раз, запоминается лучше.", es: "El material que se repite varias veces se memoriza mejor.", en: "Material repeated several times is memorized better." },
        { ru: "Мобильные телефоны, производимые фирмой «Нокиа», пользуются популярностью.", es: "Los teléfonos móviles que produce la empresa Nokia gozan de popularidad.", en: "Mobile phones produced by Nokia are popular." },
        { ru: "Космический корабль, управляемый космонавтом, стартует с Байконура.", es: "La nave espacial que controla el cosmonauta despega desde Baikonur.", en: "The spacecraft controlled by the cosmonaut launches from Baikonur." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa con el participio pasivo de «изучать».", en: "Complete with the passive participle of 'изучать'." },
          ru: "язык, ___ ими",
          options: ["изучаемый", "изучающий", "изучимым", "изученный"],
          answer: "изучаемый",
          explanation: { es: "I спр -ем-: «изучаемый» (pasiva presente).", en: "1st conj. -ем-: «изучаемый»." },
          trap: { es: "Trampa: «изучающий» es activo (agente); «изученный» es pasado.", en: "Trap: «изучающий» is active; «изученный» is past." },
        },
        {
          prompt: { es: "Completa con el participio pasivo de «производить».", en: "Complete with the passive participle of 'производить' (to produce)." },
          ru: "шоколад, ___ в России",
          options: ["производимый", "производящий", "производемый", "произведённый"],
          answer: "производимый",
          explanation: { es: "II спр -им-: «производимый» (pasiva presente).", en: "2nd conj. -им-: «производимый»." },
          trap: { es: "Trampa: «производящий» es activo; «-емый» es sufijo de I спр, no II.", en: "Trap: «производящий» is active; -емый is 1st conj." },
        },
        {
          prompt: { es: "Completa con el verbo.", en: "Complete with the verb." },
          ru: "который они ___",
          options: ["изучают", "изучается", "изучаемый", "изучаются"],
          answer: "изучают",
          explanation: { es: "= «который они изучают» (activo presente).", en: "= «который они изучают»." },
          trap: { es: "Trampa: «изучается» sería la pasiva -ся (= «который изучается ими»).", en: "Trap: «изучается» is the -ся passive." },
        },
      ],
    },

    // ---- 3.3 Склонение страдательных причастий ----
    {
      id: "b3l3-pass-declension",
      title: {
        es: "Склонение страдательных причастий: concordancia género/número/caso",
        en: "Declension of passive participles: gender/number/case agreement",
      },
      ruleStructured: {
        lead: {
          es: "Las страд. прич. se declinan como adjetivos: concuerdan en género, número y CASO con el sustantivo. Таблица 3: «язык, изучаемый» (И.1) / «языга, изучаемого» (Р.2) / «языку, изучаемому» (Д.3) / «язык, изучаемый» (В.4 inanim) / «языком, изучаемым» (Т.5) / «языке, изучаемом» (П.6). Таблица 6 (pasado): «здание, построенное / построенного / построенному / построенным / построенном».",
          en: "Passive participles decline like adjectives: they agree in gender, number and CASE with the noun. «язык, изучаемый» (nom.) / «языка, изучаемого» (gen.) / «языку, изучаемому» (dat.) / «языком, изучаемым» (instr.) / «языке, изучаемом» (prep.).",
        },
        points: [
          { tag: { es: "concordancia", en: "agreement" }, text: { es: "género + número + caso del sustantivo → mismo en el прич.: «иностранный язык, изучаемый» / «иностранного языка, изучаемого» / «иностранному языку, изучаемому».", en: "gender + number + case of the noun → same in the participle." } },
          { tag: { es: "caso del sustantivo", en: "noun's case" }, text: { es: "El caso lo fija la sintaxis (пользуются + Т.5, купили + В.4, о + П.6); el прич. lo imita.", en: "The case is fixed by the syntax; the participle imitates it." } },
          { tag: { es: "pregunta con caso", en: "question with case" }, text: { es: "«какой язык?» (И.1) → «изучаемый»; «какого языка?» (Р.2) → «изучаемого»; «какому языку?» (Д.3) → «изучаемому».", en: "«какой язык?» → «изучаемый»; «какого языка?» → «изучаемого»." } },
          { tag: { es: "В.(4) inanimado = И.(1)", en: "acc.(4) inanimate = nom.(1)" }, text: { es: "En masculino inanimado, В.(4) = И.(1): «знают язык, изучаемый» (igual que nominativo).", en: "For inanimate masculine, acc.(4) = nom.(1)." } },
        ],
      },
      rule: {
        es: "Las страдательные причастия, como las действительные, son adjetivos y se declinan por los seis casos, concordando en género, número y caso con el sustantivo. La Таблица 3 del libro lo muestra con «язык, изучаемый ими в университете» en todos los casos: nominativo «Студентам нравится иностранный язык, изучаемый ими» (какой язык? — изучаемый, И.1 m); genitivo «Студенты пользуются словарём иностранного языка, изучаемого ими» (какого языка? — изучаемого, Р.2 m); dativo «Студенты купили учебник по иностранному языку, изучаемому ими» (какому языку? — изучаемому, Д.3 m); acusativo inanimado «Студенты уже неплохо знают иностранный язык, изучаемый ими» (какой язык? — изучаемый, В.4=И.1 m inanimado); instrumental «Студенты много занимаются иностранным языком, изучаемым ими» (каким языком? — изучаемым, Т.5 m); preposicional «Студенты читают газеты на иностранном языке, изучаемом ими» (на каком языке? — изучаемом, П.6 m). La Таблица 6 aplica el mismo esquema al pasado con «здание, построенное на Воробьёвых горах»: «здание, построенное» (И.1 n) / «здания, построенного» (Р.2) / «зданию, построенному» (Д.3) / «здание, построенное» (В.4 inanim) / «зданием, построенным» (Т.5) / «здании, построенном» (П.6). La regla clave —idéntica a las действительные—: el CASO del причастие lo determina el sustantivo, y el caso del sustantivo lo determina la sintaxis de la frase. El причастие se limita a IMITAR el caso del sustantivo. La trampa del hispanohablante es dejar el причастие en nominativo siempre, porque el español no declina los adjetivos verbales pasivos («el idioma estudiado» no cambia de forma). En ruso, el прич. DEBE flexionar: «словарём языка, изучаемого» (Р.2, no «изучаемый»), «занимаются языком, изучаемым» (Т.5, no «изучаемый»), «на языке, изучаемом» (П.6, no «изучаемый»).",
        en: "Passive participles, like active ones, are adjectives and decline through all six cases, agreeing in gender, number and case with the noun. Table 3 shows «язык, изучаемый ими» across all cases: nom. «язык, изучаемый», gen. «языка, изучаемого», dat. «языку, изучаемому», acc. inanimate «язык, изучаемый», instr. «языком, изучаемым», prep. «языке, изучаемом». Table 6 applies the same to the past: «здание, построенное / построенного / построенному / построенным / построенном». The case is determined by the noun, the noun's case by the syntax.",
      },
      why: {
        es: "El español no declina los adjetivos verbales pasivos: «el idioma estudiado por ellos», «del idioma estudiado por ellos», «con el idioma estudiado por ellos» — el participio «estudiado» no cambia. El ruso SÍ declina: como el прич. страд. es adjetivo, lleva la marca casual del sustantivo. «язык, изучаемый» (И.) se transforma en «языга, изучаемого» (Р.), «языгу, изучаемому» (Д.), «языком, изучаемым» (Т.), «языке, изучаемом» (П.).\n\nLo inevitable es arrastrar el caso del sustantivo al причастие — el mismo mecanismo que las действительные (урок 2). El hispanohablante debe aprender a hacer la pregunta con el caso correcto: «пользуются словарём какого языка?» (Р.2) → el прич. va en Р.2 «изучаемого»; «купили учебник по какому языку?» (Д.3) → «изучаемому»; «много занимаются каким языком?» (Т.5) → «изучаемым»; «читают на каком языке?» (П.6) → «изучаемом». Es la misma concordancia adjetival normal («иностранный язык / иностранного языка / иностранному языку»), aplicada a un adjetivo verbal pasivo. La diferencia con las действительные es solo el sufijo (-ем-/-им- en presente, -нн-/-енн-/-т- en pasado) y el caso del agente (Т.(5) fijo); la declinación sigue las mismas terminaciones adjetivales.",
        en: "Spanish does not decline passive verbal adjectives: «el idioma estudiado» has one form. Russian DOES decline: since the passive participle is an adjective, it carries the noun's case mark. «язык, изучаемый» (nom.) becomes «языка, изучаемого» (gen.), «языку, изучаемому» (dat.), «языком, изучаемым» (instr.).\n\nWhat is inevitable is dragging the noun's case onto the participle — the same mechanism as the active participles.",
      },
      table: {
        caption: {
          es: "Таблица 3 · Склонение страд. прич. наст. (m «язык, изучаемый…»)",
          en: "Table 3 · Declension of a passive present participle (m «язык, изучаемый…»)",
        },
        headers: [
          { es: "caso", en: "case" },
          { es: "sustantivo", en: "noun" },
          { es: "причастие", en: "participle" },
          { es: "ejemplo", en: "example" },
        ],
        rows: [
          { label: { es: "И.(1)", en: "nom.(1)" }, cells: ["язык", "изучаемый", "нравится язык, изучаемый ими"] },
          { label: { es: "Р.(2)", en: "gen.(2)" }, cells: ["языка", "изучаемого", "словарём языка, изучаемого ими"] },
          { label: { es: "Д.(3)", en: "dat.(3)" }, cells: ["языку", "изучаемому", "учебник по языку, изучаемому ими"] },
          { label: { es: "В.(4) inanim", en: "acc.(4) inanim." }, cells: ["язык", "изучаемый", "знают язык, изучаемый ими"] },
          { label: { es: "Т.(5)", en: "instr.(5)" }, cells: ["языком", "изучаемым", "занимаются языком, изучаемым ими"] },
          { label: { es: "П.(6)", en: "prep.(6)" }, cells: ["языке", "изучаемом", "читают на языке, изучаемом ими"] },
        ],
      },
      examples: [
        { ru: "Студенты пользуются словарём иностранного языка, изучаемого ими в университете.", es: "Los estudiantes usan el diccionario del idioma extranjero que estudian en la universidad.", en: "Students use the dictionary of the foreign language they study." },
        { ru: "Студенты купили учебник по иностранному языку, изучаемому ими в университете.", es: "Los estudiantes compraron el manual del idioma extranjero que estudian.", en: "Students bought the textbook of the foreign language they study." },
        { ru: "Студенты много занимаются иностранным языком, изучаемым ими в университете.", es: "Los estudiantes se dedican mucho al idioma extranjero que estudian.", en: "Students spend a lot of time on the foreign language they study." },
        { ru: "Студенты сфотографировались около здания МГУ, построенного на Воробьёвых горах.", es: "Los estudiantes se fotografiaron cerca del edificio de la Universidad Estatal de Moscú, construido en los Montes de los Gorriones.", en: "Students took photos near the MSU building built on the Sparrow Hills." },
        { ru: "Памятник Ломоносову находится рядом со зданием МГУ, построенным на Воробьёвых горах.", es: "El monumento a Lomonósov está junto al edificio de la Universidad Estatal de Moscú, construido en los Montes de los Gorriones.", en: "The Lomonosov monument stands next to the MSU building built on the Sparrow Hills." },
        { ru: "Музей находится в здании МГУ, построенном на Воробьёвых горах.", es: "El museo está en el edificio de la Universidad Estatal de Moscú, construido en los Montes de los Gorriones.", en: "The museum is in the MSU building built on the Sparrow Hills." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa con el participio pasivo de «изучать».", en: "Complete with the passive participle of 'изучать'." },
          ru: "словарём языка, ___ ими",
          options: ["изучаемого", "изучаемый", "изучаемому", "изучаемым"],
          answer: "изучаемого",
          explanation: { es: "Р.(2) m: «изучаемого» (-его).", en: "Gen.(2) m: «изучаемого»." },
          trap: { es: "Trampa: «изучаемый» es И.(1); Р.(2) acaba en -его.", en: "Trap: «изучаемый» is nom.; gen. ends in -его." },
        },
        {
          prompt: { es: "Completa con el participio pasivo de «изучать».", en: "Complete with the passive participle of 'изучать'." },
          ru: "занимаются языком, ___",
          options: ["изучаемым", "изучаемый", "изучаемому", "изучаемом"],
          answer: "изучаемым",
          explanation: { es: "Т.(5) m: «изучаемым» (-ым).", en: "Instr.(5) m: «изучаемым»." },
          trap: { es: "Trampa: «изучаемом» sería П.(6); Т.(5) acaba en -ым.", en: "Trap: «изучаемом» is prep.; instr. ends in -ым." },
        },
        {
          prompt: { es: "Completa con el participio pasivo de «построить».", en: "Complete with the passive participle of 'построить' (to build)." },
          ru: "в здании, ___ на Воробьёвых горах",
          options: ["построенном", "построенномся", "построенным", "построенное"],
          answer: "построенном",
          explanation: { es: "П.(6) n прош.: «построенном» (-ом).", en: "Prep.(6) n past: «построенном»." },
          trap: { es: "Trampa: «построенным» sería Т.(5); П.(6) acaba en -ом.", en: "Trap: «построенным» is instr.; prep. ends in -ом." },
        },
      ],
    },

    // ---- 3.4 Страдательные причастия прошедшего (от СВ): -нн- / -енн- / -т- ----
    {
      id: "b3l3-pass-past",
      title: {
        es: "Страдательные причастия прошедшего (от СВ): -нн- / -енн- / -т-",
        en: "Passive past participles (from perfective): -нн- / -енн- / -т-",
      },
      ruleStructured: {
        lead: {
          es: "Las страдательные причастия прошедшего se forman SOLO de глаголы СВ (transitivos), con TRES sufijos. -нн- (I спр, verbos en -ать/-ять/-еть con pasado en -ал): написать→написал→написанный, прочитать→прочитанный, сделать→сделанный. -енн- (II спр, verbos en -ить con pasado en -ил, con MUTACIÓN consonántica): построить→построил→построенный, изучить→изучил→изученный, купить→купил→купленный. -т- (verbos monoconsonánticos en -ать/-еть/-оть/-уть o en -нуть): открыть→открыл→открытый, забыть→забыл→забытый, взять→взятый. Equivalen a «который + activo СВ pasado» y a «который + краткая форма».",
          en: "Passive past participles are formed ONLY from perfective transitive verbs, with THREE suffixes. -нн- (написать→написанный); -енн- with consonant mutation (построить→построенный, купить→купленный); -т- (открыть→открытый, забыть→забытый). Equal «который + active perfective past» and «который + short form».",
        },
        points: [
          { tag: { es: "-нн- (I спр)", en: "-нн- (1st conj.)" }, text: { es: "De verbos en -ать/-ять/-еть con pasado en -ал: написать→написа-нн-ый, прочитать→прочита-нн-ый, сделать→сдела-нн-ый, потерять→потерянный, увидеть→увиденный.", en: "написать→написанный, прочитать→прочитанный, сделать→сделанный." } },
          { tag: { es: "-енн- (II спр, mutación)", en: "-енн- (2nd conj., mutation)" }, text: { es: "De verbos en -ить con pasado en -ил, con MUTACIÓN de la consonante final de la raíz: построить→постро́ил→построенный, изучить→изучил→изученный, купить→купил→купленный (пл/б), решить→решил→решённый (ш→ш+ён).", en: "построить→построенный, изучить→изученный, купить→купленный, решить→решённый." } },
          { tag: { es: "-т- (monoconsonánticos)", en: "-т- (monoconsonantal)" }, text: { es: "Verbos cuya raíz acaba en vocal+consonante simple: открыть→откры-т-ый, забыть→забы-т-ый, закрыть→закры-т-ый, взять→взя-т-ый, одеть→одетый, мыть→мытый.", en: "открыть→открытый, забыть→забытый, закрыть→закрытый, взять→взятый." } },
          { tag: { es: "solo СВ", en: "perfective only" }, text: { es: "NO hay страд. прич. прош. de НСВ (la страд. presente sí es НСВ, pero la прош. solo СВ). «читанный» existe pero es raro/arcaico; lo normal es «прочитанный» (СВ).", en: "There is NO passive past participle from imperfective. Use the perfective: «прочитанный», not «читанный»." } },
          { tag: { es: "doble equivalencia", en: "double equivalence" }, text: { es: "«письмо, написанное братом» = «которое написал брат» (activo СВ) = «которое было написано братом» (краткая + был).", en: "«письмо, написанное братом» = «которое написал брат» = «которое было написано братом»." } },
        ],
      },
      rule: {
        es: "La formación de las страдательные причастия прошедшего es la parte más compleja del sistema participial ruso, porque reparte el trabajo en TRES sufijos según el tipo de verbo. La Таблица 5 del libro los fija. Primer sufijo, -нн-: para los verbos de la I спряжение en -ать/-ять/-еть cuyo pasado masculino acaba en -ал, se toma la raíz (sin -л) y se añade -нн-: написать → написал → написа-нн-ый (написанный); прочитать → прочитал → прочита-нн-ый (прочитанный); сделать → сделал → сдела-нн-ый (сделанный). Segundo sufijo, -енн-: para los verbos de la II спряжение en -ить cuyo pasado masculino acaba en -ил, se añade -енн- con MUTACIÓN consonántica de la consonante final de la raíz: построить → построил → постро́-енн-ый (построенный, la й se mantiene); изучить → изучил → изуч-енн-ый (изученный, la ч no muta); купить → купил → купл-енн-ый (купленный, la п → пл); решить → решил → реш-ённ-ый (решённый, la ш → ш+ё, acento); простить → простил → прощ-ённ-ый (прощённый, ст → щ). Tercer sufijo, -т-: para los verbos cuya raíz acaba en vocal + consonante simple (sin el grupo consonántico de los -ить), se añade -т- directamente: открыть → открыл → откры-т-ый (открытый); забыть → забыл → забы-т-ый (забытый); закрыть → закрыл → закры-т-ый (закрытый); взять → взял → взя-т-ый (взятый); одеть → одел → одетый; мыть → мыл → мытый; убить → убитый; вымыть → вымытый; издать → изданный (excepción -нн-). Las terminaciones adjetivales son las mismas: -ый (m), -ая (f), -ое (n), -ые (pl) — написанный роман / написанная книга / написанное письмо / написанные письма. La doble equivalencia es la marca del pasado pasivo: «Неделю назад я получил письмо, написанное моим братом» = «которое написал мой брат» (relativa activa con «который» en nominativo, sujeto de «написал») = «которое было написано моим братом» (pasiva con «было» + краткая форма «написано»). La restricción temporal: las страд. прич. прош. se forman solo de СВ; las страд. прич. наст. (урок anterior) solo de НСВ. El libro lista причастия para reconocer infinitivo y sufijo: изученный, разработанный, исследованный, разрешённый, изменённый, полученный, открытый, изданный, образованный, закрытый, созданный, приглашённый, связанный, приготовленный, посвящённый, исполненный, основанный, взятый, посланный, переведённый, забытый, убитый, вымытый, напечатанный, соединённый, законченный, проданный, оставленный, одетый, непонятый. La trampa del hispanohablante es triple: (1) elegir el sufijo equivocado — hay que clasificar el verbo (-ать I → -нн-; -ить II → -енн- con mutación; monoconsonántico → -т-); (2) olvidar la mutación consonántica en -енн- (купить→купленный, no «купиенный»; решить→решённый, no «решиенный»); (3) confundir presente (-ем-/-им-) con pasado (-нн-/-енн-/-т-) — el español «estudiado» sirve para ambos, pero el ruso distingue «изучаемый» (presente, НСВ) de «изученный» (pasado, СВ).",
        en: "The formation of passive past participles is the most complex part, because it splits the work into THREE suffixes by verb type. Table 5 fixes them. -нн- (1st conj. -ать/-ять/-еть): написать→написанный, прочитать→прочитанный. -енн- (2nd conj. -ить) with consonant mutation: построить→построенный, купить→купленный, решить→решённый. -т- (monoconsonantal): открыть→открытый, забыть→забытый, взять→взятый. Endings -ый/-ая/-ое/-ые. Double equivalence: «письмо, написанное братом» = «которое написал брат» = «которое было написано братом». Restriction: past passive only from perfective; present passive only from imperfective.",
      },
      why: {
        es: "El español tiene un único participio pasivo (de pasado), formado con sufijos -ado/-ido/-to/-cho: estudiado, comido, abierto, hecho. Sirve para todos los verbos transitivos y para todos los tiempos compuestos («ha estudiado», «había estudiado») y la pasiva («es estudiado»). No distingue presente de pasado en el adjetivo verbal pasivo. El ruso tiene DOS причастия pasivas: presente (-ем-/-им-, «изучаемый»: el problema que se estudia ahora, proceso) y pasado (-нн-/-енн-/-т-, «изученный»: el problema ya estudiado, resultado). Y el pasado reparte el trabajo en TRES sufijos según el tipo de verbo, porque el ruso conserva la vocal temática y la consonante de la raíz de forma más fiel que el español.\n\nLo inevitable es la clasificación del verbo y la mutación consonántica. Para formar el страд. прич. прош. hay que mirar el infinitivo: si acaba en -ать/-ять/-еть (I спр) → -нн- (написанный, прочитанный); si acaba en -ить (II спр) → -енн- con mutación de la consonante final de la raíz (построить→построенный, купить→купленный, решить→решённый, простить→прощённый); si es monoconsonántico (raíz en vocal+consonante simple: открыть, забыть, взять) → -т-. La mutación consonántica es la trampa mayor: купи-ть → купил → купл-енный (la п se vuelve пл antes de -енн-); реши-ть → решил → реш-ённый (la ш se queda, aparece -ё- acentuada); прости-ть → простил → прощ-ённый (ст → щ). El hispanohablante, que no tiene mutación en los participios, debe aprender estas parejas de memoria. Y la distinción presente/pasado: «изучаемый» (НСВ presente) ≠ «изученный» (СВ pasado) — ambos traducen «estudiado», pero el ruso marca si es proceso (ahora) o resultado (ya hecho). Por eso el Урок 3 insiste en la equivalencia con «который»: «письмо, написанное братом» = «которое написал брат» = «которое было написано братом» — tres formas del mismo contenido.",
        en: "Spanish has a single passive participle (-ado/-ido/-to/-cho: estudiado, abierto, hecho), used for all transitive verbs and all compound tenses, not distinguishing present from past. Russian has TWO passive participles: present (-ем-/-им-) and past (-нн-/-енн-/-т-). And the past splits into THREE suffixes by verb type.\n\nWhat is inevitable is verb classification and consonant mutation. Look at the infinitive: -ать/-ять/-еть (1st) → -нн-; -ить (2nd) → -енн- with mutation (купить→купленный, решить→решённый); monoconsonantal → -т-. The mutation is the biggest trap.",
      },
      table: {
        caption: {
          es: "Таблица 5 · Formación страд. прич. прош. (-нн- / -енн- / -т-)",
          en: "Table 5 · Formation of passive past participles (-нн- / -енн- / -т-)",
        },
        headers: [
          { es: "infinitivo СВ", en: "perfective infinitive" },
          { es: "pasado m", en: "masculine past" },
          { es: "причастие", en: "participle" },
          { es: "sufijo", en: "suffix" },
        ],
        rows: [
          { label: { es: "написать", en: "написать" }, cells: ["написал", "написанный", "-нн- (I)"] },
          { label: { es: "прочитать", en: "прочитать" }, cells: ["прочитал", "прочитанный", "-нн- (I)"] },
          { label: { es: "сделать", en: "сделать" }, cells: ["сделал", "сделанный", "-нн- (I)"] },
          { label: { es: "построить", en: "построить" }, cells: ["построил", "построенный", "-енн- (II)"] },
          { label: { es: "купить", en: "купить" }, cells: ["купил", "купленный", "-енн- (II, п→пл)"] },
          { label: { es: "решить", en: "решить" }, cells: ["решил", "решённый", "-ённ- (II, ё)"] },
          { label: { es: "открыть", en: "открыть" }, cells: ["открыл", "открытый", "-т-"] },
          { label: { es: "забыть", en: "забыть" }, cells: ["забыл", "забытый", "-т-"] },
          { label: { es: "взять", en: "взять" }, cells: ["взял", "взятый", "-т-"] },
        ],
      },
      examples: [
        { ru: "Неделю назад я получил письмо, написанное моим братом. (= которое написал брат.)", es: "Hace una semana recibí una carta escrita por mi hermano.", en: "A week ago I received a letter written by my brother." },
        { ru: "На выставке можно увидеть сувениры, сделанные школьниками.", es: "En la exposición se pueden ver souvenirs hechos por escolares.", en: "At the exhibition one can see souvenirs made by schoolchildren." },
        { ru: "Экскурсовод рассказал о картине, нарисованной русским художником XIX века.", es: "El guía habló del cuadro pintado por un artista ruso del siglo XIX.", en: "The guide told about a picture painted by a 19th-century Russian artist." },
        { ru: "Мой друг живёт в доме, построенном его отцом много лет назад.", es: "Mi amigo vive en una casa construida por su padre hace muchos años.", en: "My friend lives in a house built by his father many years ago." },
        { ru: "Мне нравится матрёшка, купленная моей подругой на Арбате.", es: "Me gusta la matrioska que compró mi amiga en el Arbat.", en: "I like the matryoshka bought by my friend on the Arbat." },
        { ru: "Открытие, сделанное физиками, помогает людям сохранить здоровье.", es: "El descubrimiento hecho por los físicos ayuda a la gente a conservar la salud.", en: "The discovery made by physicists helps people preserve health." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa con el participio pasivo de «написать».", en: "Complete with the passive participle of 'написать' (to write)." },
          ru: "письмо, ___ братом",
          options: ["написанное", "написаемый", "написавший", "написанно"],
          answer: "написанное",
          explanation: { es: "I спр -нн-: написать→написал→написанное (n, -ое).", en: "1st conj. -нн-: «написанное»." },
          trap: { es: "Trampa: «написаемый» es presente; «написавший» es activo.", en: "Trap: «написаемый» is present; «написавший» is active." },
        },
        {
          prompt: { es: "Completa con el participio pasivo de «построить».", en: "Complete with the passive participle of 'построить' (to build)." },
          ru: "дом, ___ отцом",
          options: ["построенный", "построимный", "построивший", "построен"],
          answer: "построенный",
          explanation: { es: "II спр -енн-: построить→построил→построенный.", en: "2nd conj. -енн-: «построенный»." },
          trap: { es: "Trampa: «построивший» es activo; -т- no aplica a -ить.", en: "Trap: «построивший» is active; -т- does not apply to -ить." },
        },
        {
          prompt: { es: "Completa con el participio pasivo de «забыть».", en: "Complete with the passive participle of 'забыть' (to forget)." },
          ru: "вещи, ___ пассажирами",
          options: ["забытые", "забынные", "забывшие", "забываемые"],
          answer: "забытые",
          explanation: { es: "-т-: забыть→забыл→забытые (pl, -ые).", en: "-т-: «забытые»." },
          trap: { es: "Trampa: «забывшие» es activo; «забываемые» es presente.", en: "Trap: «забывшие» is active; «забываемые» is present." },
        },
      ],
    },

    // ---- 3.5 Краткая форма страдательных причастий ----
    {
      id: "b3l3-pass-short",
      title: {
        es: "Краткая форма страдательных причастий: predicado vs atributo",
        en: "Short form of passive participles: predicate vs attribute",
      },
      ruleStructured: {
        lead: {
          es: "Las страд. прич. tienen DOS formas: ПОЛНАЯ (declinada, atributo: «книга, написанная писателем») y КРАТКАЯ (solo nominativo, predicado: «книга написана писателем»). La краткая concuerda solo en género y número, NO en caso: m -н/-ен (написан), f -на (написана), n -но (написано), pl -ны (написаны). Con «был/была/было/были» para pasado y «будет» para futuro. La полная es определение (atributo); la краткая es сказуемое (predicado).",
          en: "Passive participles have TWO forms: FULL (declined, attribute) and SHORT (nominative only, predicate). The short form agrees only in gender and number, NOT case: m -н/-ен, f -на, n -но, pl -ны. With «был» for past, «будет» for future. Full = attribute; short = predicate.",
        },
        points: [
          { tag: { es: "полная = определение", en: "full = attribute" }, text: { es: "Declinada, va con el sustantivo: «книга, написанная писателем, появилась в магазинах» (atributo, entre comas).", en: "Declined, goes with the noun: «книга, написанная писателем»." } },
          { tag: { es: "краткая = сказуемое", en: "short = predicate" }, text: { es: "Solo nominativo, es el predicado: «Книга написана писателем» (sin comas, es el verbo de la frase).", en: "Nominative only, is the predicate: «Книга написана писателем»." } },
          { tag: { es: "terminaciones краткой", en: "short endings" }, text: { es: "m -н/-ен (написан, решён), f -на (написана), n -но (написано), pl -ны (написаны). Solo género+número, sin caso.", en: "m -н/-ен, f -на, n -но, pl -ны. Gender+number only, no case." } },
          { tag: { es: "tiempos con был/будет", en: "tenses with был/будет" }, text: { es: "Presente (sin aux.): «книга написана». Pasado: «книга была написана». Futuro: «книга будет написана».", en: "Present (no aux.): «книга написана». Past: «книга была написана». Future: «книга будет написана»." } },
          { tag: { es: "= который + краткая", en: "= который + short" }, text: { es: "«дом, построенный отцом» = «который построил отец» = «который был построен отцом» (краткая).", en: "«дом, построенный отцом» = «который был построен отцом»." } },
        ],
      },
      rule: {
        es: "La КРАТКАЯ ФОРМА es la marca distintiva de las страдательные причастия (las действительные no la tienen). La Таблица 7 del libro contrasta las dos formas. ПОЛНАЯ forma: declinada, funciona como ОПРЕДЕЛЕНИЕ (atributo) y va con el sustantivo, en причастный оборот: «Книга, написанная известным писателем, появилась в магазинах» — el прич. «написанная» es atributo de «книга», declinado y entre comas. КРАТКАЯ forma: solo nominativo, funciona como СКАЗУЕМОЕ (predicado), concordancia solo en género y número (sin caso): «Книга написана известным писателем» — aquí «написана» es el verbo-predicado de la frase, en f corto, sin comas. Las terminaciones de la краткая: masculino -н o -ен (написан, решён, открыт, построен), femenino -на (написана, решена, открыта, построена), neutro -но (написано, решено, открыто, построено), plural -ны (написаны, решены, открыты, построены). El libro da el paradigma con «написать»: «Роман написан. Книга написана. Письмо написано. Стихи написаны.» frente a la полная «написанный роман / написанная книга / написанное письмо / написанные стихи». Los tiempos se forman con el auxiliar «быть»: presente sin auxiliar («Книга написана» = el libro está escrito), pasado con «был/была/было/были» («Книга была написана в XIX веке» = el libro fue escrito en el siglo XIX), futuro con «будет» («Книга будет написана» = el libro será escrito). El libro ilustra el contraste con pares: «Здание, построенное на Воробьёвых горах, стало символом» (полная, atributo) ↔ «Здание было построено в 1953 году» (краткая, predicado con «было»); «стихи, переведённые на русский» (полная) ↔ «Эти стихи переведены на русский язык» (краткая); «факультет, открытый в прошлом году» (полная) ↔ «В университете открыт новый факультет» (краткая); «студенты, принятые в институт» (полная) ↔ «Абитуриент был принят в институт» (краткая); «уравнение, не решённое студентом» (полная) ↔ «Задача решена правильно» (краткая); «день открытых дверей, организованный в университете» (полная) ↔ «Был организован день открытых дверей» (краткая). La trampa del hispanohablante: el español usa «ser + participio» para la pasiva predicado («el libro ES escrito» → «el libro está escrito»), con el verbo «ser» siempre presente en presente. El ruso NO usa el verbo «ser» en presente: «книга написана» (sin «es»), la краткая forma hace de predicado sola. Y el español no tiene una forma «corta» vs «larga» del participio: «escrito» sirve para atributo («el libro escrito») y predicado («el libro está escrito»). El ruso los distingue: полная «написанная» (atributo, declinada) ≠ краткая «написана» (predicado, solo nominativo).",
        en: "The SHORT FORM is the distinctive mark of passive participles (active ones lack it). Table 7 contrasts the two. FULL form: declined, functions as an ATTRIBUTE, goes with the noun in a participle phrase: «Книга, написанная писателем, появилась». SHORT form: nominative only, functions as a PREDICATE, agrees only in gender and number: «Книга написана писателем». Short endings: m -н/-ен (написан, решён), f -на (написана), n -но (написано), pl -ны (написаны). Tenses with «быть»: present no auxiliary («Книга написана»), past «была написана», future «будет написана». The trap: Spanish uses «ser + participio» with «ser» always present; Russian drops «ser» in present («книга написана», no «es»).",
      },
      why: {
        es: "El español usa el verbo «ser» (o «estar») más el participio para la pasiva predicado: «el libro ES escrito», «la casa FUE construida», «el problema HA SIDO resuelto». El verbo «ser» está siempre presente, incluso en presente. Y el participio no cambia de forma entre atributo y predicado: «escrito» sirve para «el libro escrito» (atributo) y «el libro está escrito» (predicado). El ruso difiere en dos puntos. Primero, el ruso NO tiene verbo «ser» en presente: la predicación nominal se hace sin auxiliar. «Книга написана» significa «el libro está escrito» SIN «está» — la краткая forma hace de predicado sola. Solo en pasado y futuro aparece el auxiliar «быть»: «была написана» (fue escrita), «будет написана» (será escrita). Segundo, el ruso DISTINGUE formalmente atributo de predicado: la ПОЛНАЯ form (declinada, «написанная») es atributo; la КРАТКАЯ form (solo nominativo, «написана») es predicado. El español no tiene esa distinción morfológica.\n\nLo inevitable es la doble elección: (1) ¿atributo o predicado? Si el прич. va con el sustantivo modificándolo (entre comas si es оборот) → полная; si es el verbo principal de la frase (predicado) → краткая. (2) ¿qué género y número? La краткая concuerda en género+número (m -н, f -на, n -но, pl -ны) pero NO en caso (siempre nominativo, porque el predicado concuerda con el sujeto en nominativo). Y el auxiliar «быть» solo en pasado/futuro. Por eso el Урок 3 cierra con la краткая: es la forma que vuelve al habla (la полная es escrita; la краткая aparece en noticias y biografías como predicado: «Университет был основан Ломоносовым», «Открытие было сделано физиками»).",
        en: "Spanish uses «ser/estar + participio» for the passive predicate, with «ser» always present. And the participle does not change between attribute and predicate. Russian differs in two points. First, Russian has no «ser» in present: «Книга написана» = «the book is written» WITHOUT «is» — the short form is the predicate alone. Only past and future use «быть»: «была написана», «будет написана». Second, Russian formally distinguishes attribute (full, declined) from predicate (short, nominative).\n\nWhat is inevitable is the double choice: attribute (full) or predicate (short); and gender+number (m -н, f -на, n -но, pl -ны) without case.",
      },
      table: {
        caption: {
          es: "Таблица 7 · Полная ↔ Краткая форма (написать)",
          en: "Table 7 · Full ↔ Short form (написать)",
        },
        headers: [
          { es: "género/número", en: "gender/number" },
          { es: "полная (atributo)", en: "full (attribute)" },
          { es: "краткая (predicado)", en: "short (predicate)" },
        ],
        rows: [
          { label: { es: "m", en: "m" }, cells: ["написанный роман", "Роман написан."] },
          { label: { es: "f", en: "f" }, cells: ["написанная книга", "Книга написана."] },
          { label: { es: "n", en: "n" }, cells: ["написанное письмо", "Письмо написано."] },
          { label: { es: "pl", en: "pl" }, cells: ["написанные стихи", "Стихи написаны."] },
          { label: { es: "pasado", en: "past" }, cells: ["(—)", "Книга была написана."] },
          { label: { es: "futuro", en: "future" }, cells: ["(—)", "Книга будет написана."] },
        ],
      },
      examples: [
        { ru: "Роман был переведён на многие языки. (= который перевели на многие языки.)", es: "La novela fue traducida a muchas lenguas.", en: "The novel was translated into many languages." },
        { ru: "Здание Московского университета было построено в 1953 году.", es: "El edificio de la Universidad de Moscú fue construido en 1953.", en: "The Moscow University building was built in 1953." },
        { ru: "Эти стихи переведены на русский язык.", es: "Estos poemas están traducidos al ruso.", en: "These poems are translated into Russian." },
        { ru: "Абитуриент хорошо сдал экзамены и был принят в институт.", es: "El aspirante aprobó bien los exámenes y fue admitido en el instituto.", en: "The applicant passed the exams well and was admitted to the institute." },
        { ru: "Задача решена правильно.", es: "El problema está resuelto correctamente.", en: "The problem is solved correctly." },
        { ru: "В университете был организован день открытых дверей.", es: "En la universidad fue organizada una jornada de puertas abiertas.", en: "An open day was organized at the university." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa con el participio corto de «написать».", en: "Complete with the short participle of 'написать'." },
          ru: "Книга ___ писателем",
          options: ["написана", "написанная", "написано", "написан"],
          answer: "написана",
          explanation: { es: "Краткая f -на: «Книга написана» (predicado, sin caso).", en: "Short f -на: «Книга написана»." },
          trap: { es: "Trampa: «написанная» es полная (atributo); «написано» es n.", en: "Trap: «написанная» is full; «написано» is n." },
        },
        {
          prompt: { es: "Completa con «быть» y el participio corto de «построить».", en: "Complete with 'быть' and the short participle of 'построить'." },
          ru: "Дом ___ в 1953 году",
          options: ["был построен", "построенный", "построен", "был построенный"],
          answer: "был построен",
          explanation: { es: "Pasado: «был» + краткая m -ен: «был построен».", en: "Past: «был» + short m -ен." },
          trap: { es: "Trampa: «построен» sería presente; «был построенный» mezcla aux. + полная.", en: "Trap: «построен» is present; «был построенный» mixes aux. + full." },
        },
        {
          prompt: { es: "Completa con el participio corto de «перевести».", en: "Complete with the short participle of 'перевести' (to translate)." },
          ru: "Стихи ___ на русский язык",
          options: ["переведены", "переведённые", "переведена", "переведено"],
          answer: "переведены",
          explanation: { es: "Краткая pl -ны: «Стихи переведены».", en: "Short pl -ны: «Стихи переведены»." },
          trap: { es: "Trampa: «переведённые» es полная (atributo); -ны es la краткая pl.", en: "Trap: «переведённые» is full." },
        },
      ],
    },

    // ---- 3.6 Сопоставление: действительные ↔ страдательные ↔ который ↔ краткая ----
    {
      id: "b3l3-pass-synthesis",
      title: {
        es: "Сопоставление: действительные ↔ страдательные ↔ который ↔ краткая",
        en: "Comparison: active ↔ passive ↔ который ↔ short form",
      },
      ruleStructured: {
        lead: {
          es: "Cierre del урок: cuatro vías para expresar lo mismo. ДЕЙСТВИТЕЛЬНОЕ прич. (el sustantivo es agente: «Ломоносов, основавший университет»), СТРАДАТЕЛЬНОЕ прич. полная (el sustantivo es paciente, atributo: «Университет, основанный Ломоносовым»), СТРАДАТЕЛЬНОЕ краткая (predicado: «Университет был основан Ломоносовым»), y «КОТОРЫЙ + activo» (relativa: «Университет, который основал Ломоносов»). La elección depende de quién es el sujeto (agente o paciente), del registro (escrito vs hablado) y de la función (atributo vs predicado).",
          en: "Lesson close: four ways to express the same thing. Active participle, full passive, short passive, and «который + active». The choice depends on who the subject is, the register, and the function.",
        },
        points: [
          { tag: { es: "active ↔ passive", en: "active ↔ passive" }, text: { es: "«Ломоносов, основавший университет» (active, agente) ↔ «Университет, основанный Ломоносовым» (passive, paciente).", en: "«Ломоносов, основавший университет» ↔ «Университет, основанный Ломоносовым»." } },
          { tag: { es: "полная ↔ краткая", en: "full ↔ short" }, text: { es: "«Университет, основанный Ломоносовым» (полная, atributo) ↔ «Университет был основан Ломоносовым» (краткая, predicado).", en: "«Университет, основанный Ломоносовым» ↔ «Университет был основан Ломоносовым»." } },
          { tag: { es: "прич. ↔ который", en: "participle ↔ который" }, text: { es: "«Университет, основанный Ломоносовым» = «Университет, который основал Ломоносов» = «Университет, который был основан Ломоносовым».", en: "«Университет, основанный Ломоносовым» = «который основал Ломоносов»." } },
          { tag: { es: "elección", en: "choice" }, text: { es: "Sujeto agente → действ. o «который + activo». Sujeto paciente → страд. полная (atributo) o страд. краткая (predicado) o «который + activo/pasiva».", en: "Agent subject → active or «который + active». Patient subject → passive full/short or «который»." } },
          { tag: { es: "registro", en: "register" }, text: { es: "Прич. (полная) = escrito culto (prensa, biografías). Краткая = predicado en noticias/biografías. «Который» y «-ся» = más habladas.", en: "Full participle = written. Short = predicate in news/biographies. «Который» and «-ся» = more spoken." } },
        ],
      },
      rule: {
        es: "El Урок 3 cierra el sistema participial con una síntesis de cuatro vías equivalentes, ilustrada con las biografías de Ломоносов, Казаков, Демидовы y Поповский. Vía 1, ДЕЙСТВИТЕЛЬНОЕ причастие (урок 2): el sustantivo es el AGENTE, la acción la hace él. «М.В. Ломоносов, основавший Московский университет, был учёным и поэтом.» «Русский архитектор М.Ф. Казаков, построивший старое здание университета, организовал архитектурную школу.» «Меценаты Демидовы, подарившие университету монеты и книги, построили 50 заводов.» «Профессор Поповский, прочитавший первую лекцию на русском языке, был учеником Ломоносова.» Vía 2, СТРАДАТЕЛЬНОЕ причастие ПОЛНАЯ (atributo): el sustantivo es el PACIENTE, la acción se le hace, el agente va en Т.(5). «Университет, основанный М.В. Ломоносовым, носит его имя.» «Старое здание университета, построенное архитектором Казаковым, сгорело в 1812 году.» «Монеты, картины, книги, подаренные меценатами Демидовыми, хранились в музее.» «Лекция, прочитанная профессором Поповским, была очень интересной.» Vía 3, СТРАДАТЕЛЬНОЕ причастие КРАТКАЯ (predicado): el sustantivo es sujeto-paciente, el прич. es predicado, agente en Т.(5), con «был/будет» para tiempos. «Университет был основан М.В. Ломоносовым.» «Здание было построено архитектором Казаковым.» «Монеты были подарены меценатами Демидовыми.» «Лекция была прочитана профессором Поповским.» Vía 4, «КОТОРЫЙ + activo/pasiva»: la relativa, registro más hablado. «Университет, который основал Ломоносов» / «Университет, который был основан Ломоносовым». La elección entre las cuatro vías obedece a tres criterios. Primero, ¿quién es el sujeto de la frase? Si es el agente (quien hace) → действ. прич. o «который + activo». Si es el paciente (quien recibe) → страд. прич. (полная como atributo, краткая como predicado) o «который + activo/pasiva». Segundo, ¿atributo o predicado? Si el прич. modifica al sustantivo → полная (declinada). Si es el verbo principal → краткая (nominativo). Tercero, ¿registro? Прич. (полная) = escrito culto; краткая = predicado en noticias/biografías; «который» y «-ся» = más habladas. La trampa del hispanohablante es no ver las cuatro vías como el mismo contenido y atascarse en una sola (normalmente «который»); el dominio del sistema participial consiste en elegir la vía según el sujeto, la función y el registro.",
        en: "Lesson 3 closes the participle system with a synthesis of four equivalent ways, illustrated with the biographies of Lomonosov, Kazakov, Demidovs and Popovsky. Way 1, ACTIVE participle: the noun is the AGENT. «Ломоносов, основавший университет». Way 2, PASSIVE FULL (attribute): the noun is the PATIENT, agent in instr. «Университет, основанный Ломоносовым». Way 3, PASSIVE SHORT (predicate): «Университет был основан Ломоносовым». Way 4, «КОТОРЫЙ»: «Университет, который основал Ломоносов». The choice depends on who the subject is, the function (attribute or predicate), and the register.",
      },
      why: {
        es: "El español ofrece dos vías para la pasiva: la pasiva con «ser» («la universidad FUE FUNDADA por Lomonósov») y la activa con sujeto agente («Lomonósov FUNDÓ la universidad»). La pasiva con «ser» sirve para atributo («la universidad fundada») y predicado («la universidad fue fundada»), con la misma forma del participio. El ruso ofrece CUATRO vías, porque combina dos distinciones: activo/pasivo (действ./страд.) y atributo/predicado (полная/краткая), más la relativa con «который».\n\nLo inevitable es ver las cuatro vías como transformaciones del mismo contenido y elegir según el sujeto, la función y el registro. «Lomonósov fundó la universidad» (activo, sujeto agente) se vuelve: (1) действ. «Ломоносов, основавший университет» (activo, atributo); (2) страд. полная «Университет, основанный Ломоносовым» (pasivo, atributo); (3) страд. краткая «Университет был основан Ломоносовым» (pasivo, predicado); (4) «который» «Университет, который основал Ломоносов» / «который был основан Ломоносовым» (relativa). La diferencia no es de contenido, sino de foco (¿quién es el sujeto?), de función (¿atributo o predicado?) y de registro (escrito/hablado). El Урок 3 entrena esta transformación con las biografías de Ломоносов, Казаков, Демидовы y Поповский: cada par active/passive («основавший» ↔ «основанный», «построивший» ↔ «построенный», «подарившие» ↔ «подаренные», «прочитавший» ↔ «прочитанная») muestra que el mismo hecho se puede contar desde el agente (действ.) o desde el paciente (страд.), en atributo (полная) o predicado (краткая). El dominio del B2 / ТРКИ-2 exige manejar las cuatro vías y elegir la adecuada al contexto.",
        en: "Spanish offers two ways for the passive: «ser» passive and active with agent subject. Russian offers FOUR ways, combining active/passive with attribute/predicate, plus the «который» relative.\n\nWhat is inevitable is seeing the four ways as transformations of the same content and choosing by subject, function and register. The difference is not content but focus, function and register. Lesson 3 trains this with the biographies of Lomonosov, Kazakov, Demidovs and Popovsky.",
      },
      table: {
        caption: {
          es: "Cuatro vías: «Lomonósov fundó la universidad»",
          en: "Four ways: «Lomonosov founded the university»",
        },
        headers: [
          { es: "vía", en: "way" },
          { es: "forma", en: "form" },
          { es: "ejemplo", en: "example" },
        ],
        rows: [
          { label: { es: "1. действ. (activo)", en: "1. active" }, cells: ["прич. действ. прош.", "Ломоносов, основавший университет"] },
          { label: { es: "2. страд. полная", en: "2. passive full" }, cells: ["прич. страд. (atributo)", "Университет, основанный Ломоносовым"] },
          { label: { es: "3. страд. краткая", en: "3. passive short" }, cells: ["краткая (predicado)", "Университет был основан Ломоносовым"] },
          { label: { es: "4. который", en: "4. который" }, cells: ["relativa", "Университет, который основал Ломоносов"] },
        ],
      },
      examples: [
        { ru: "В тексте рассказывается о М.В. Ломоносове, основавшем Московский университет. (active)", es: "El texto habla de M.V. Lomonósov, que fundó la Universidad de Moscú.", en: "The text is about M.V. Lomonosov, who founded Moscow University." },
        { ru: "Университет, основанный М.В. Ломоносовым, носит его имя. (passive full)", es: "La universidad, fundada por M.V. Lomonósov, lleva su nombre.", en: "The university, founded by M.V. Lomonosov, bears his name." },
        { ru: "Московский университет был основан М.В. Ломоносовым в 1755 году. (passive short)", es: "La Universidad de Moscú fue fundada por M.V. Lomonósov en 1755.", en: "Moscow University was founded by M.V. Lomonosov in 1755." },
        { ru: "Архитектор Казаков, построивший старое здание университета, организовал школу. (active)", es: "El arquitecto Kazakov, que construyó el viejo edificio de la universidad, organizó una escuela.", en: "Architect Kazakov, who built the old university building, organized a school." },
        { ru: "Старое здание университета, построенное Казаковым, сгорело в 1812 году. (passive full)", es: "El viejo edificio de la universidad, construido por Kazakov, se incendió en 1812.", en: "The old university building, built by Kazakov, burned down in 1812." },
        { ru: "Лекция, прочитанная профессором Поповским, была очень интересной. (passive full)", es: "La conferencia, dada por el profesor Popovski, fue muy interesante.", en: "The lecture, given by Professor Popovsky, was very interesting." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa con el participio activo de «основать».", en: "Complete with the active participle of 'основать' (to found)." },
          ru: "Ломоносов, ___ университет",
          options: ["основавший", "основанный", "основав", "основаемый"],
          answer: "основавший",
          explanation: { es: "Действ. прош. СВ -вш-: основать→основал→основавший (agente).", en: "Active past -вш-: «основавший»." },
          trap: { es: "Trampa: «основанный» es страд. (paciente); aquí el sujeto es agente.", en: "Trap: «основанный» is passive; here the subject is agent." },
        },
        {
          prompt: { es: "Completa con el participio pasivo de «основать».", en: "Complete with the passive participle of 'основать' (to found)." },
          ru: "Университет, ___ Ломоносовым",
          options: ["основанный", "основавший", "основан", "основаемый"],
          answer: "основанный",
          explanation: { es: "Страд. прош. -нн-: основать→основал→основанный (paciente, atributo).", en: "Passive past -нн-: «основанный»." },
          trap: { es: "Trampa: «основавший» es activo; «основан» es краткая (predicado).", en: "Trap: «основавший» is active; «основан» is short." },
        },
        {
          prompt: { es: "Completa con «быть» y el participio corto de «основать».", en: "Complete with 'быть' and the short participle of 'основать'." },
          ru: "Университет ___ Ломоносовым",
          options: ["был основан", "основанный", "основавший", "был основанный"],
          answer: "был основан",
          explanation: { es: "Краткая predicado pasado: «был» + m -ен: «был основан».", en: "Short predicate past: «был» + m -ен." },
          trap: { es: "Trampa: «был основанный» mezcla aux. + полная; solo краткая con «был».", en: "Trap: «был основанный» mixes aux. + full." },
        },
      ],
    },
  ],
  // ---------- 2. FÓRMULAS (Речевые образцы del урока) ----------
  formulas: [
    {
      id: "b3l3-f1",
      title: { es: "Страд. прич. настоящего: «какой? + прич. = который + activo = который + -ся»", en: "Passive present participle: «какой? + participle = который + active = который + -ся»" },
      patternRu: "{ какой? (соглас.) } + { страд. прич. наст. -ем-/-им- } + { агент Т.(5) } = { который + activo наст. } = { который + -ся наст. }",
      pattern: {
        es: "{sustantivo + «какой?»} + {прич. страд. presente concordada} + {agente en Т.(5)} = {«который + activo presente»} = {«который + -ся presente»}",
        en: "{noun + «какой?»} + {agreeing passive present participle} + {agent in instr.} = {«который + active present»} = {«который + -ся present»}",
      },
      slots: [
        { es: "sustantivo + qué tipo: книга (какая?), язык (какой?), шоколад (какой?)", en: "noun: книга, язык, шоколад" },
        { es: "прич. страд. наст. (-ем- I спр / -им- II спр): читаемая, изучаемый, любимый, производимый", en: "passive present participle: читаемая, изучаемый, любимый" },
        { es: "agente Т.(5): студентом, ими, в России, учёным", en: "agent instr.: студентом, ими" },
        { es: "= который + activo: которую читает студент / который они изучают", en: "= который + active: которую читает студент" },
        { es: "= который + -ся: которая читается студентом / который изучается ими", en: "= который + -ся: которая читается студентом" },
      ],
      examples: [
        { ru: "Книга, читаемая студентом, очень интересная. (= которую читает студент. = которая читается студентом.)", es: "El libro que lee el estudiante es muy interesante.", en: "The book read by the student is very interesting." },
        { ru: "Язык, изучаемый ими в университете, им очень нравится. (= который они изучают. = который изучается ими.)", es: "El idioma que estudian en la universidad les gusta mucho.", en: "The language they study they like a lot." },
        { ru: "Шоколад, производимый в России, нравится детям. (= который производят в России. = который производится в России.)", es: "El chocolate que se produce en Rusia gusta a los niños.", en: "The chocolate produced in Russia children like." },
      ],
    },
    {
      id: "b3l3-f2",
      title: { es: "Страд. прич. прошедшего: «какой? + прич. = который + activo СВ = который + краткая»", en: "Passive past participle: «какой? + participle = который + active = который + short»" },
      patternRu: "{ какой? } + { страд. прич. прош. -нн-/-енн-/-т- } + { агент Т.(5) } = { который + activo СВ прош. } = { который + был + краткая }",
      pattern: {
        es: "{sustantivo + «какой?»} + {прич. страд. pasado concordada} + {agente en Т.(5)} = {«который + activo СВ pasado»} = {«который + было + краткая форма»}",
        en: "{noun + «какой?»} + {agreeing passive past participle} + {agent in instr.} = {«который + active perfective past»} = {«который + был + short form»}",
      },
      slots: [
        { es: "sustantivo + qué tipo: письмо, сувениры, картина, дом, матрёшка", en: "noun: письмо, сувениры, картина, дом" },
        { es: "прич. страд. прош. (-нн- / -енн- / -т-): написанное, сделанные, нарисованная, построенный, купленная", en: "passive past participle: написанное, сделанные, построенный" },
        { es: "agente Т.(5): братом, школьниками, художником, отцом, подругой", en: "agent instr.: братом, школьниками, отцом" },
        { es: "= который + activo СВ: которое написал брат / которые сделали школьники", en: "= который + active perfective: которое написал брат" },
        { es: "= который + был + краткая: которое было написано братом / которые были сделаны", en: "= который + был + short: которое было написано братом" },
      ],
      examples: [
        { ru: "Неделю назад я получил письмо, написанное моим братом. (= которое написал мой брат. = которое было написано моим братом.)", es: "Hace una semana recibí una carta escrita por mi hermano.", en: "A week ago I received a letter written by my brother." },
        { ru: "Сувениры, сделанные школьниками, можно увидеть на выставке. (= которые сделали школьники. = которые сделаны школьниками.)", es: "Los souvenirs hechos por los escolares se pueden ver en la exposición.", en: "Souvenirs made by schoolchildren can be seen at the exhibition." },
        { ru: "Дом, построенный его отцом, стоит на окраине. (= который построил его отец. = который был построен его отцом.)", es: "La casa construida por su padre está en las afueras.", en: "The house built by his father stands on the outskirts." },
      ],
    },
    {
      id: "b3l3-f3",
      title: { es: "Formación страд. наст.: I спр -ем- · II спр -им- (от 1.ª sg НСВ)", en: "Present formation: 1st conj. -ем- · 2nd conj. -им-" },
      patternRu: "{ я + НСВ (−у) } → { I спр: -ем- ; II спр: -им- } + { -ый/-ая/-ое/-ые }",
      pattern: {
        es: "{1.ª persona singular del НСВ sin -у} → sufijo según спряжение (I -ем-, II -им-) + terminaciones adjetivales",
        en: "{1st singular imperfective minus -у} → suffix by conjugation + adjective endings",
      },
      slots: [
        { es: "base: я изучаю / читаю / обсуждаю / люблю / произвожу / перевожу", en: "base: я изучаю / читаю / люблю / перевожу" },
        { es: "I спр -ем-: изучаемый, читаемый, обсуждаемый, организуемый", en: "1st -ем-: изучаемый, читаемый, обсуждаемый" },
        { es: "II спр -им-: любимый, производимый, переводимый, видимый", en: "2nd -им-: любимый, производимый, переводимый" },
        { es: "terminaciones: -ый (m), -ая (f), -ое (n), -ые (pl): читаемый текст / читаемая книга", en: "endings: -ый (m), -ая (f), -ое (n), -ые (pl)" },
      ],
      examples: [
        { ru: "изучать → изучаю → изучаемый (I, -ем-)", es: "estudiar → estudio → estudiado (que se estudia)", en: "to study → I study → studied" },
        { ru: "читать → читаю → читаемый (I, -ем-)", es: "leer → leo → leído (que se lee)", en: "to read → I read → read" },
        { ru: "любить → люблю → любимый (II, -им-)", es: "amar → amo → amado (que se ama)", en: "to love → I love → loved" },
        { ru: "производить → произвожу → производимый (II, -им-)", es: "producir → produzco → producido (que se produce)", en: "to produce → I produce → produced" },
      ],
    },
    {
      id: "b3l3-f4",
      title: { es: "Formación страд. прош.: -нн- (I -ать) · -енн- (II -ить, mutación) · -т-", en: "Past formation: -нн- (1st) · -енн- (2nd, mutation) · -т-" },
      patternRu: "{ СВ прош. m } → { -нн- (I -ать) ; -енн- (II -ить, мутация) ; -т- (моно) } + { -ый/-ая/-ое/-ые }",
      pattern: {
        es: "{pasado masculino СВ} → clasificar: I спр -ать → -нн-; II спр -ить → -енн- con mutación consonántica; monoconsonántico → -т-; + terminaciones adjetivales",
        en: "{perfective masculine past} → classify: 1st -ать → -нн-; 2nd -ить → -енн- with mutation; monoconsonantal → -т-; + endings",
      },
      slots: [
        { es: "-нн- (I -ать): написать→написанный, прочитать→прочитанный, сделать→сделанный", en: "-нн- (1st): написать→написанный, прочитать→прочитанный" },
        { es: "-енн- (II -ить, mutación): построить→построенный, купить→купленный (п→пл), решить→решённый (ё)", en: "-енн- (2nd, mutation): построить→построенный, купить→купленный, решить→решённый" },
        { es: "-т- (monoconsonántico): открыть→открытый, забыть→забытый, взять→взятый", en: "-т-: открыть→открытый, забыть→забытый, взять→взятый" },
        { es: "terminaciones: -ый (m), -ая (f), -ое (n), -ые (pl): написанный роман / написанная книга", en: "endings: -ый (m), -ая (f), -ое (n), -ые (pl)" },
      ],
      examples: [
        { ru: "написать → написал → написанный (I, -нн-)", es: "escribir → escribió → escrito (que fue escrito)", en: "to write → wrote → written" },
        { ru: "построить → построил → построенный (II, -енн-)", es: "construir → construyó → construido (que fue construido)", en: "to build → built → built" },
        { ru: "купить → купил → купленный (II, -енн-, п→пл)", es: "comprar → compró → comprado (con mutación)", en: "to buy → bought → bought (mutation)" },
        { ru: "открыть → открыл → открытый (-т-)", es: "abrir → abrió → abierto", en: "to open → opened → open" },
        { ru: "решить → решил → решённый (II, -ённ-)", es: "resolver → resolvió → resuelto (con ё)", en: "to solve → solved → solved (ё)" },
      ],
    },
  ],

  // ---------- 3. SÍNTESIS ----------
  synthesis: {
    title: {
      es: "Síntesis del Урок 3: страдательные причастия (наст. от НСВ + прош. от СВ) + краткая форма",
      en: "Lesson 3 synthesis: passive participles (present from imperfective + past from perfective) + short form",
    },
    paragraphs: [
      {
        es: "El Урок 3 continúa el sistema de los ПРИЧАСТИЯ por su vertiente pasiva: las страдательные причастия, que dicen qué se LE HACE al sustantivo (el paciente), con el agente en instrumental (Т.(5)). Frente a las действительные (урок 2, el sustantivo es agente), las страдательные solo se forman de verbos ПЕРЕХОДНЫХ (transitivos). Presente (del НСВ): sufijos -ем- (I спр, от 1.ª sg: изучаемый, читаемый) y -им- (II спр: любимый, производимый); equivalen a «который + activo presente» y a «который + -ся presente». Pasado (del СВ): tres sufijos — -нн- (I спр -ать: написанный, прочитанный), -енн- con mutación consonántica (II спр -ить: построенный, купленный, решённый) y -т- (monoconsonánticos: открытый, забытый, взятый); equivalen a «который + activo СВ pasado» y a «который + краткая форма». La doble restricción temporal: presente solo НСВ, pasado solo СВ (no hay страд. прош. de НСВ). Como las activas, se declinan por género, número y caso, concordando con el sustantivo.",
        en: "Lesson 3 continues the participle system through its passive side: passive participles say what is done TO the noun (the patient), with the agent in the instrumental. Only from transitive verbs. Present (imperfective): -ем- (1st) and -им- (2nd). Past (perfective): three suffixes — -нн-, -енн- with mutation, -т-. Double temporal restriction: present only imperfective, past only perfective. They decline like adjectives.",
      },
      {
        es: "La marca distintiva de las страдательные es la КРАТКАЯ ФОРМА: una forma de predicado (solo nominativo, género+número sin caso) frente a la полная (atributo, declinada). La краткая hace de сказуемое sin verbo «ser» en presente: «Книга написана» (el libro está escrito, sin «está»), con «был/была/было/были» en pasado («была написана») y «будет» en futuro. El cierre del урок es la síntesis de cuatro vías equivalentes: действ. прич. (sustantivo agente: «Ломоносов, основавший университет»), страд. полная (atributo: «Университет, основанный Ломоносовым»), страд. краткая (predicado: «Университет был основан Ломоносовым») y «который + activo/pasiva» (relativa: «который основал Ломоносов»). La elección depende del sujeto (agente/paciente), la función (atributo/predicado) y el registro (escrito/hablado). El algoritmo decide la forma; las tres cadenas muestran la transformación «который → страд. прич.» en presente, en pasado con краткая, y en la biografía de Ломоносов (active ↔ passive full ↔ passive short).",
        en: "The distinctive mark of passive participles is the SHORT FORM: a predicate form (nominative only) vs the full (attribute, declined). The short form is the predicate without «ser» in present: «Книга написана», with «был» in past. The close is the synthesis of four equivalent ways: active participle, passive full, passive short, and «который».",
      },
    ],
    algorithm: {
      title: { es: "Algoritmo: ¿activo o pasivo? ¿qué tiempo/sufijo? ¿полная o краткая?", en: "Algorithm: active or passive? which tense/suffix? full or short?" },
      intro: {
        es: "Sigue los 5 pasos para formar una страд. прич., declinarla o transformarla.",
        en: "Follow the 5 steps to form a passive participle, decline it or transform it.",
      },
      steps: [
        {
          id: "a1", num: 1,
          question: { es: "¿Activo (agente) o pasivo (paciente)?", en: "Active (agent) or passive (patient)?" },
          guidance: { es: "Si el sustantivo HACE la acción → действ. прич. (урок 2). Si el sustantivo RECIBE la acción → страд. прич. (agente en Т.(5)).", en: "If the noun DOES the action → active. If it RECEIVES it → passive (agent in instr.)." },
          branches: [
            { id: "a1b1", label: { es: "activo (agente)", en: "active (agent)" }, leadsTo: { es: "→ действ. прич. (урок 2)", en: "→ active participle (lesson 2)" } },
            { id: "a1b2", label: { es: "pasivo (paciente)", en: "passive (patient)" }, leadsTo: { es: "→ paso 2: tiempo", en: "→ step 2: tense" } },
          ],
          validation: { es: "✓ Verbo ПЕРЕХОДНЫЙ (transitivo) obligatorio para страд.", en: "✓ Transitive verb required for passive." },
        },
        {
          id: "a2", num: 2,
          question: { es: "¿Presente (от НСВ) o pasado (от СВ)?", en: "Present (imperfective) or past (perfective)?" },
          guidance: { es: "Страд. наст. solo del НСВ. Страд. прош. solo del СВ. (No hay страд. прош. del НСВ.)", en: "Passive present only from imperfective. Passive past only from perfective." },
          branches: [
            { id: "a2b1", label: { es: "presente (НСВ)", en: "present (imperfective)" }, leadsTo: { es: "→ paso 3a: -ем-/-им-", en: "→ step 3a: -ем-/-им-" } },
            { id: "a2b2", label: { es: "pasado (СВ)", en: "past (perfective)" }, leadsTo: { es: "→ paso 3b: -нн-/-енн-/-т-", en: "→ step 3b: -нн-/-енн-/-т-" } },
          ],
          validation: { es: "✓ Restricción: наст. = НСВ; прош. = СВ.", en: "✓ Restriction: present = imperfective; past = perfective." },
        },
        {
          id: "a3", num: 3,
          question: { es: "¿Qué sufijo? (formación)", en: "Which suffix? (formation)" },
          guidance: { es: "Наст.: base 1.ª sg (я) sin -у → I спр -ем- (изучаемый), II спр -им- (любимый). Прош.: clasificar infinitivo → -ать/-ять/-еть = -нн- (написанный); -ить = -енн- con mutación (построенный, купленный, решённый); monoconsonántico = -т- (открытый, забытый).", en: "Present: 1st sg minus -у → 1st -ем-, 2nd -им-. Past: classify infinitive → -ать/-ять/-еть = -нн-; -ить = -енн- with mutation; monoconsonantal = -т-." },
          validation: { es: "✓ Mnemotecnia прош.: -ать→-нн-; -ить→-енн- (mutación); vocal+consonante→-т-.", en: "✓ Past mnemonic: -ать→-нн-; -ить→-енн- (mutation); vowel+consonant→-т-." },
        },
        {
          id: "a4", num: 4,
          question: { es: "¿Полная (atributo) o краткая (predicado)?", en: "Full (attribute) or short (predicate)?" },
          guidance: { es: "Полная: declinada, va con el sustantivo (atributo, en причастный оборот, entre comas). Краткая: solo nominativo, predicado (género+número sin caso), con «был/будет» para tiempos. Sin aux. en presente.", en: "Full: declined, attribute with the noun. Short: nominative only, predicate, with «был/будет» for tenses. No auxiliary in present." },
          branches: [
            { id: "a4b1", label: { es: "полная (atributo)", en: "full (attribute)" }, leadsTo: { es: "→ paso 5: declinar + agente Т.(5)", en: "→ step 5: decline + agent instr." } },
            { id: "a4b2", label: { es: "краткая (predicado)", en: "short (predicate)" }, leadsTo: { es: "→ género+número (-н/-на/-но/-ны) + был/будет", en: "→ gender+number + был/будет" } },
          ],
          validation: { es: "✓ Полная = определение; краткая = сказуемое (sin «ser» en presente).", en: "✓ Full = attribute; short = predicate (no «ser» in present)." },
        },
        {
          id: "a5", num: 5,
          question: { es: "¿Qué caso (полная) + agente en Т.(5)?", en: "Which case (full) + agent in instr.?" },
          guidance: { es: "Полная: concordancia con el sustantivo en género+número+caso (И./Р./Д./В./Т./П.). El agente siempre en Т.(5): «читаемая студентом», «построенный отцом». Краткая: solo nominativo, agente Т.(5).", en: "Full: agree with the noun in gender+number+case. Agent always in instr.(5). Short: nominative only, agent instr.(5)." },
          validation: { es: "✓ Pregunta con caso: «какого романа?» → Р. → «написанного»; agente: «писателем» (Т.5).", en: "✓ Ask with case: «какого романа?» → gen. → «написанного»; agent: «писателем»." },
        },
      ],
    },
    buildChains: [
      {
        id: "bc1",
        title: { es: "Básico: который activo → страд. прич. наст. (НСВ)", en: "Basic: который active → passive present participle" },
        level: "basic",
        steps: [
          { ru: "Студентам очень нравится язык,", es: "A los estudiantes les gusta mucho el idioma", en: "Students like the language" },
          { ru: "который они изучают в университете.", es: "que estudian en la universidad (relativa, registro hablado).", en: "which they study at the university." },
          { ru: "→ изучаемый (I спр: я изучаю → -ем-).", es: "→ страд. прич. наст.: изучать → я изучаю → изучаемый.", en: "→ passive present participle: изучать → изучаемый." },
          { ru: "→ Студентам очень нравится язык, изучаемый ими в университете.", es: "→ A los estudiantes les gusta mucho el idioma que estudian en la universidad (страд. прич., registro escrito).", en: "→ Students like the language studied by them at the university." },
        ],
        coloredExample: [
          { role: "noun", ru: "язык", gloss: { es: "idioma (sustantivo modificado, И.1 m, paciente)", en: "language (modified noun, nom. m, patient)" } },
          { role: "adj", ru: "изучаемый", gloss: { es: "que se estudia (прич. страд. наст. I спр -ем-)", en: "studied (passive present participle, 1st conj.)" } },
          { role: "noun", ru: "ими", gloss: { es: "por ellos (Т.5, agente)", en: "by them (instr., agent)" } },
        ],
        coloredExampleGloss: { es: "el idioma que ellos estudian.", en: "the language they study." },
      },
      {
        id: "bc2",
        title: { es: "Medio: который activo прош. СВ → страд. прич. прош. + краткая", en: "Medium: который active perfective → passive past + short form" },
        level: "medium",
        steps: [
          { ru: "Мой друг живёт в доме,", es: "Mi amigo vive en una casa", en: "My friend lives in a house" },
          { ru: "который построил его отец много лет назад.", es: "que construyó su padre hace muchos años (relativa, СВ activo).", en: "which his father built many years ago." },
          { ru: "→ построенный (II спр: построить→построил→-енн-).", es: "→ страд. прич. прош. СВ: построить → построил → построенный (-енн-).", en: "→ passive past participle: построить → построенный." },
          { ru: "→ Мой друг живёт в доме, построенном его отцом много лет назад. (полная, П.6)", es: "→ Mi amigo vive en una casa construida por su padre hace muchos años (полная, П.6 m).", en: "→ My friend lives in a house built by his father many years ago (full, prep. m)." },
          { ru: "→ Этот дом был построен его отцом много лет назад. (краткая, predicado)", es: "→ Esta casa fue construida por su padre hace muchos años (краткая, predicado con «был» + m -ен).", en: "→ This house was built by his father many years ago (short, predicate)." },
        ],
        coloredExample: [
          { role: "noun", ru: "дом", gloss: { es: "casa (И.1 m, paciente)", en: "house (nom. m, patient)" } },
          { role: "adj", ru: "был построен", gloss: { es: "fue construido (краткая predicado, был + m -ен)", en: "was built (short predicate, был + m -ен)" } },
          { role: "noun", ru: "его отцом", gloss: { es: "por su padre (Т.5, agente)", en: "by his father (instr., agent)" } },
        ],
        coloredExampleGloss: { es: "la casa fue construida por su padre.", en: "the house was built by his father." },
      },
      {
        id: "bc3",
        title: { es: "Avanzado: cuatro vías — Ломоносов fundó la universidad", en: "Advanced: four ways — Lomonosov founded the university" },
        level: "advanced",
        steps: [
          { ru: "М.В. Ломоносов основал Московский университет. (activo, sujeto agente)", es: "M.V. Lomonósov fundó la Universidad de Moscú. (activo, sujeto agente)", en: "M.V. Lomonosov founded Moscow University. (active, agent subject)" },
          { ru: "→ действ.: Ломоносов, основавший университет, был учёным. (-вш-)", es: "→ действ. прич.: Ломоносов, que fundó la universidad, fue un científico (-вш-, agente).", en: "→ active participle: Lomonosov, who founded the university, was a scientist." },
          { ru: "→ страд. полная: Университет, основанный Ломоносовым, носит его имя. (-нн-, П.6)", es: "→ страд. полная: La universidad, fundada por Lomonósov, lleva su nombre (-нн-, paciente, atributo).", en: "→ passive full: The university, founded by Lomonosov, bears his name." },
          { ru: "→ страд. краткая: Университет был основан Ломоносовым в 1755 году. (predicado)", es: "→ страд. краткая: La universidad fue fundada por Lomonósov en 1755 (predicado, был + m -ен).", en: "→ passive short: The university was founded by Lomonosov in 1755." },
          { ru: "→ который: Университет, который основал Ломоносов. (relativa)", es: "→ relativa: La universidad que fundó Lomonósov (registro hablado).", en: "→ relative: The university which Lomonosov founded." },
        ],
        coloredExample: [
          { role: "noun", ru: "Университет", gloss: { es: "universidad (И.1 m, paciente)", en: "university (nom. m, patient)" } },
          { role: "adj", ru: "был основан", gloss: { es: "fue fundada (краткая predicado, был + m -ен)", en: "was founded (short predicate)" } },
          { role: "noun", ru: "Ломоносовым", gloss: { es: "por Lomonósov (Т.5, agente)", en: "by Lomonosov (instr., agent)" } },
          { role: "noun", ru: "в 1755 году", gloss: { es: "en 1755 (П.6, tiempo)", en: "in 1755 (prep., time)" } },
        ],
        coloredExampleGloss: { es: "la universidad fue fundada por Lomonósov en 1755.", en: "the university was founded by Lomonosov in 1755." },
      },
    ],
  },
  // ---------- 4. EJERCICIOS (bloques temáticos mixtos) ----------
  exercises: {
    themes: [
      {
        id: "ex-pass-pres",
        title: { es: "Страдательные причастия настоящего (от НСВ): -ем- / -им-", en: "Passive present participles (from imperfective): -ем- / -им-" },
        desc: { es: "Formación desde la 1.ª sg; sufijos por спряжение; doble equivalencia con который.", en: "Formation from 1st sg; suffixes by conjugation; double equivalence with который." },
        items: [
          {
            kind: "choice", id: "ex-pp-c1",
            context: { es: "El idioma que estudian en la universidad. (изучать)", en: "The language they study. (изучать)" },
            sentenceRu: "Студентам нравится язык, ___ ими в университете.",
            sentence: { es: "A los estudiantes les gusta el idioma ___ en la universidad.", en: "Students like the language ___ at the university." },
            options: ["изучаемый", "изучающий", "изучимый", "изученный"],
            answer: "изучаемый",
            explanation: { es: "I спр -ем-: «изучаемый» (страд. наст., paciente).", en: "1st conj. -ем-: «изучаемый»." },
          },
          {
            kind: "choice", id: "ex-pp-c2",
            context: { es: "El chocolate que se produce en Rusia. (производить)", en: "Chocolate produced in Russia. (производить)" },
            sentenceRu: "Шоколад, ___ в России, нравится детям.",
            sentence: { es: "El chocolate ___ en Rusia gusta a los niños.", en: "Chocolate ___ in Russia children like." },
            options: ["производимый", "производящий", "производемый", "произведённый"],
            answer: "производимый",
            explanation: { es: "II спр -им-: «производимый» (страд. наст., paciente).", en: "2nd conj. -им-: «производимый»." },
          },
          {
            kind: "fill", id: "ex-pp-f1",
            ruTemplate: "Корабль, ___ космонавтом, стартует с Байконура. (управлять)",
            answer: "управляемый",
            hint: { es: "I спр -ем-: «управляемый» (страд. наст.).", en: "1st conj. -ем-: «управляемый»." },
            options: ["управляемый", "управляющий", "управимый", "управленный"],
          },
          {
            kind: "fill", id: "ex-pp-f2",
            ruTemplate: "Проблема, ___ учёными, очень сложная. (исследовать)",
            answer: "исследуемая",
            hint: { es: "I спр -ем-: «исследуемая» (femenino, -ая, страд. наст.).", en: "1st conj. -ем-: «исследуемая»." },
            options: ["исследуемая", "исследующая", "исследованная", "исследимая"],
          },
          {
            kind: "choice", id: "ex-pp-c3",
            context: { es: "Equivalencia: «язык, изучаемый ими» = «который они ___».", en: "Equivalence: «язык, изучаемый ими» = «который они ___»." },
            sentenceRu: "язык, изучаемый ими = язык, который они ___ в университете.",
            sentence: { es: "el idioma que ellos ___ en la universidad.", en: "the language they ___ at the university." },
            options: ["изучают", "изучается", "изучаемый", "изучаются"],
            answer: "изучают",
            explanation: { es: "= «который они изучают» (activo presente). La -ся sería «который изучается ими».", en: "= «который они изучают»." },
          },
          {
            kind: "error", id: "ex-pp-e1",
            sentenceRu: "Шоколад, производящий в России, нравится детям.",
            errorWord: "производящий",
            fixWord: "производимый",
            explanation: { es: "El chocolate es paciente (se produce), no agente → страд. прич. наст. «производимый» (II спр -им-), no действ. «производящий».", en: "The chocolate is the patient → passive «производимый», not active «производящий»." },
          },
        ],
      },
      {
        id: "ex-pass-decl",
        title: { es: "Склонение страдательных причастий: concordancia caso", en: "Declension of passive participles: case agreement" },
        desc: { es: "El прич. imita el caso del sustantivo (И./Р./Д./Т./П.).", en: "The participle imitates the noun's case." },
        items: [
          {
            kind: "choice", id: "ex-pd-c1",
            context: { es: "Los estudiantes usan el diccionario del idioma que estudian en la universidad (изучать)", en: "Students use the dictionary of the language they study at the university (изучать)" },
            sentenceRu: "Студенты пользуются словарём языка, ___ ими в университете.",
            sentence: { es: "Los estudiantes usan el diccionario del idioma ___ en la universidad.", en: "Students use the dictionary of the language ___ at the university." },
            options: ["изучаемого", "изучаемый", "изучаемому", "изучаемым"],
            answer: "изучаемого",
            explanation: { es: "Р.(2) masculino: «изучаемого» (-его).", en: "Gen.(2) masculine: «изучаемого»." },
          },
          {
            kind: "fill", id: "ex-pd-f1",
            ruTemplate: "Студенты купили учебник по языку, ___ ими. (изучать)",
            answer: "изучаемому",
            hint: { es: "Д.(3) masculino: «изучаемому» (-ему).", en: "Dat.(3) masculine: «изучаемому»." },
            options: ["изучаемому", "изучаемый", "изучаемого", "изучаемом"],
          },
          {
            kind: "fill", id: "ex-pd-f2",
            ruTemplate: "Студенты занимаются языком, ___ ими. (изучать)",
            answer: "изучаемым",
            hint: { es: "Т.(5) masculino: «изучаемым» (-ым).", en: "Instr.(5) masculine: «изучаемым»." },
            options: ["изучаемым", "изучаемом", "изучаемый", "изучаемому"],
          },
          {
            kind: "fill", id: "ex-pd-f3",
            ruTemplate: "Около здания МГУ, ___ на Воробьёвых горах, сфотографировались. (построить)",
            answer: "построенного",
            hint: { es: "Р.(2) neutro прош.: «построенного» (-его).", en: "Gen.(2) neuter past: «построенного»." },
            options: ["построенного", "построенное", "построенному", "построенным"],
          },
          {
            kind: "choice", id: "ex-pd-c2",
            context: { es: "El museo está en el edificio de la Universidad Estatal de Moscú, construido en las colinas Vorobiovy (построить)", en: "The museum is in the building of Moscow State University, built on the Vorobyovy Hills (построить)" },
            sentenceRu: "Музей находится в здании МГУ, ___ на Воробьёвых горах.",
            sentence: { es: "El museo está en el edificio ___ en los Montes de los Gorriones.", en: "The museum is in the building ___ on the Sparrow Hills." },
            options: ["построенном", "построенным", "построенное", "построенного"],
            answer: "построенном",
            explanation: { es: "П.(6) neutro прош.: «построенном» (-ом).", en: "Prep.(6) neuter past: «построенном»." },
          },
        ],
      },
      {
        id: "ex-pass-past",
        title: { es: "Страдательные причастия прошедшего (от СВ): -нн- / -енн- / -т-", en: "Passive past participles (from perfective): -нн- / -енн- / -т-" },
        desc: { es: "Tres sufijos; mutación consonántica en -енн-.", en: "Three suffixes; consonant mutation in -енн-." },
        items: [
          {
            kind: "choice", id: "ex-past-c1",
            context: { es: "La carta escrita por el hermano. (написать)", en: "The letter written by the brother. (написать)" },
            sentenceRu: "Я получил письмо, ___ моим братом.",
            sentence: { es: "Recibí una carta ___ por mi hermano.", en: "I received a letter ___ by my brother." },
            options: ["написанное", "написаемый", "написавший", "написанно"],
            answer: "написанное",
            explanation: { es: "I спр -нн-: написать→написал→написанное (neutro, -ое).", en: "1st conj. -нн-: «написанное»." },
          },
          {
            kind: "fill", id: "ex-past-f1",
            ruTemplate: "Дом, ___ его отцом, стоит на окраине. (построить)",
            answer: "построенный",
            hint: { es: "II спр -енн-: построить→построил→построенный (masculino, -ый).", en: "2nd conj. -енн-: «построенный»." },
            options: ["построенный", "построивший", "построенного", "строящий"],
          },
          {
            kind: "fill", id: "ex-past-f2",
            ruTemplate: "Матрёшка, ___ моей подругой на Арбате, мне очень нравится. (купить)",
            answer: "купленная",
            hint: { es: "II спр -енн- con mutación: купить→купил→купленная (femenino, -ая, п→пл).", en: "2nd conj. -енн- mutation: «купленная»." },
            options: ["купленная", "купившая", "купимая", "куптая"],
          },
          {
            kind: "choice", id: "ex-past-c2",
            context: { es: "Las cosas olvidadas por los pasajeros. (забыть)", en: "Things forgotten by passengers. (забыть)" },
            sentenceRu: "Вещи, ___ пассажирами, передали в камеру хранения.",
            sentence: { es: "Las cosas ___ por los pasajeros las llevaron a consigna.", en: "Things ___ by passengers were taken to the lost-and-found." },
            options: ["забытые", "забынные", "забывшие", "забываемые"],
            answer: "забытые",
            explanation: { es: "-т-: забыть→забыл→забытые (plural, -ые).", en: "-т-: «забытые»." },
          },
          {
            kind: "translate", id: "ex-past-t1",
            es: "El descubrimiento hecho por el científico ayuda a la gente.",
            answer: "Открытие, сделанное учёным, помогает людям.",
            accept: ["открытие, сделанное учёным, помогает людям", "открытие, сделанное учёным, помогает людям."],
            hint: { es: "I спр -нн-: сделать→сделал→сделанное (neutro, -ое).", en: "1st conj. -нн-: «сделанное»." },
          },
        ],
      },
      {
        id: "ex-pass-short",
        title: { es: "Краткая форма: predicado vs atributo, género/número", en: "Short form: predicate vs attribute, gender/number" },
        desc: { es: "Solo nominativo; m -н/-ен, f -на, n -но, pl -ны; с был/будет.", en: "Nominative only; with был/будет for tenses." },
        items: [
          {
            kind: "choice", id: "ex-sh-c1",
            context: { es: "La novela está traducida a muchas lenguas", en: "The novel is translated into many languages" },
            sentenceRu: "Роман ___ на многие языки. (перевести)",
            sentence: { es: "La novela ___ a muchas lenguas.", en: "The novel ___ into many languages." },
            options: ["переведена", "переведённая", "переведено", "переведён"],
            answer: "переведена",
            explanation: { es: "Краткая femenino -на: «переведена» (predicado, sin caso).", en: "Short feminine -на: «переведена»." },
          },
          {
            kind: "fill", id: "ex-sh-f1",
            ruTemplate: "Здание ___ в 1953 году. (построить)",
            answer: "было построено",
            hint: { es: "Pasado: «было» + краткая neutro -но: «было построено» (здание es neutro).", en: "Past: «было» + short neuter -но." },
            options: ["было построено", "построенное", "было построенное", "построено"],
          },
          {
            kind: "choice", id: "ex-sh-c2",
            context: { es: "Los poemas están traducidos al ruso", en: "The poems are translated into Russian" },
            sentenceRu: "Эти стихи ___ на русский язык. (перевести)",
            sentence: { es: "Estos poemas ___ al ruso.", en: "These poems ___ into Russian." },
            options: ["переведены", "переведённые", "переведена", "переведено"],
            answer: "переведены",
            explanation: { es: "Краткая plural -ны: «переведены» (predicado).", en: "Short plural -ны: «переведены»." },
          },
          {
            kind: "fill", id: "ex-sh-f2",
            ruTemplate: "Задача ___ правильно. (решить)",
            answer: "решена",
            hint: { es: "Краткая femenino -на: «решена» (sin aux. en presente).", en: "Short feminine -на: «решена»." },
            options: ["решена", "решённая", "решено", "решён"],
          },
          {
            kind: "translate", id: "ex-sh-t1",
            es: "El aspirante fue admitido en el instituto.",
            answer: "Абитуриент был принят в институт.",
            accept: ["абитуриент был принят в институт", "абитуриент был принят в институт."],
            hint: { es: "Pasado: «был» + краткая masculino -ен/-ят: принять→принят→«был принят».", en: "Past: «был» + short masculine." },
          },
        ],
      },
      {
        id: "ex-pass-vs-act",
        title: { es: "Сопоставление: действ. ↔ страд. ↔ который ↔ краткая", en: "Comparison: active ↔ passive ↔ который ↔ short" },
        desc: { es: "Cuatro vías del mismo contenido; transformaciones.", en: "Four ways of the same content; transformations." },
        items: [
          {
            kind: "choice", id: "ex-va-c1",
            context: { es: "Pasa a pasivo: «Ломоносов, основавший университет» → «Университет, ___ Ломоносовым».", en: "Turn into the passive: «Университет, ___ Ломоносовым»." },
            sentenceRu: "Университет, ___ М.В. Ломоносовым, носит его имя.",
            sentence: { es: "La universidad, ___ por M.V. Lomonósov, lleva su nombre.", en: "The university, ___ by M.V. Lomonosov, bears his name." },
            options: ["основанный", "основавший", "основан", "основаемый"],
            answer: "основанный",
            explanation: { es: "Страд. прош. -нн-: основать→основал→основанный (paciente, полная).", en: "Passive past -нн-: «основанный»." },
          },
          {
            kind: "fill", id: "ex-va-f1",
            ruTemplate: "Старое здание университета, ___ Казаковым, сгорело в 1812 году. (построить)",
            answer: "построенное",
            hint: { es: "Страд. прош. -енн-: построить→построил→построенное (neutro, -ое, полная).", en: "Passive past -енн-: «построенное»." },
            options: ["построенное", "построивший", "построено", "построив"],
          },
          {
            kind: "choice", id: "ex-va-c2",
            context: { es: "Pasa a activo: «университет, основанный Ломоносовым» → «который ___ Ломоносов».", en: "Turn into the active: «который ___ Ломоносов»." },
            sentenceRu: "Университет, основанный Ломоносовым = университет, который ___ Ломоносов.",
            sentence: { es: "la universidad que ___ Lomonósov.", en: "the university which Lomonosov ___." },
            options: ["основал", "основан", "основавший", "основывает"],
            answer: "основал",
            explanation: { es: "= «который основал Ломоносов» (activo СВ pasado).", en: "= «который основал Ломоносов»." },
          },
          {
            kind: "fill", id: "ex-va-f2",
            ruTemplate: "Московский университет ___ Ломоносовым в 1755 году. (основать)",
            answer: "был основан",
            hint: { es: "Краткая predicado pasado: «был» + masculino -ен/-ан: «был основан».", en: "Short predicate past: «был» + masculine." },
            options: ["был основан", "основанный", "основавший", "был основанный"],
          },
          {
            kind: "translate", id: "ex-va-t1",
            es: "La conferencia dada por el profesor Popovski fue muy interesante.",
            answer: "Лекция, прочитанная профессором Поповским, была очень интересной.",
            accept: ["лекция, прочитанная профессором поповским, была очень интересной", "лекция, прочитанная профессором поповским, была очень интересной."],
            hint: { es: "Страд. прош. -нн-: прочитать→прочитал→прочитанная (femenino, -ая, полная).", en: "Passive past -нн-: «прочитанная»." },
          },
        ],
      },
    ],
  },

  // ---------- 5. TEST DEL УРОК (35 preguntas progresivas, solo escritura) ----------
  lessonTest: {
    title: { es: "Test Урок 3 · Дорога в Россию 3 (сертификационный B2)", en: "Lesson 3 Test · Дорога в Россию 3 (certification B2)" },
    desc: {
      es: "35 preguntas de respuesta libre (teclado), ordenadas por dificultad. Modo focus: el resto del contenido se nubla. Al final, diagnóstico con puntaje y áreas a reforzar.",
      en: "35 free-answer questions (keyboard), ordered by difficulty. Focus mode: the rest of the content dims. At the end, a diagnosis with a score and areas to reinforce.",
    },
    questions: [
      // ═══════ 1‑12 · FÁCIL (sufijos, equivalencia, agente) ═══════
      { id: "t1", difficulty: "easy", category: "participle",
        prompt: { es: "Страд. наст. I спр: «язык, ___ ими» (изучать→я изучаю→-ем-).", en: "Passive pres. 1st conj.: «язык, ___ ими» (изучать→я изучаю→-ем-)." },
        answer: "изучаемый",
        trap: { es: "I спр -ем-: «изучаемый» (paciente).", en: "1st conj. -ем-: «изучаемый»." } },
      { id: "t2", difficulty: "easy", category: "participle",
        prompt: { es: "Страд. наст. II спр: «шоколад, ___ в России» (производить→я произвожу→-им-).", en: "Passive pres. 2nd conj.: «шоколад, ___ в России» (производить→я произвожу→-им-)." },
        answer: "производимый",
        trap: { es: "II спр -им-: «производимый».", en: "2nd conj. -им-: «производимый»." } },
      { id: "t3", difficulty: "easy", category: "participle",
        prompt: { es: "Equivalencia: «язык, изучаемый ими» = «который они ___».", en: "Equivalence: «язык, изучаемый ими» = «который они ___»." },
        answer: "изучают",
        trap: { es: "= «который они изучают» (activo presente).", en: "= «который они изучают»." } },
      { id: "t4", difficulty: "easy", category: "instr",
        prompt: { es: "Agente Т.(5): «книга, читаемая ___» (студент).", en: "Agent instr.(5): «книга, читаемая ___» (студент)." },
        answer: "студентом",
        trap: { es: "El agente va en Т.(5): «студентом» (-ом).", en: "Agent in instrumental(5): «студентом»." } },
      { id: "t5", difficulty: "easy", category: "participle",
        prompt: { es: "Страд. прош. -нн- (I): «письмо, ___ братом» (написать).", en: "Passive past -нн-: «письмо, ___ братом» (написать)." },
        answer: "написанное",
        trap: { es: "I спр -нн-: написать→написал→написанное (neutro, -ое).", en: "1st conj. -нн-: «написанное»." } },
      { id: "t6", difficulty: "easy", category: "participle",
        prompt: { es: "Страд. прош. -енн- (II): «дом, ___ отцом» (построить).", en: "Passive past -енн-: «дом, ___ отцом» (построить)." },
        answer: "построенный",
        trap: { es: "II спр -енн-: построить→построил→построенный (masculino, -ый).", en: "2nd conj. -енн-: «построенный»." } },
      { id: "t7", difficulty: "easy", category: "participle",
        prompt: { es: "Страд. прош. -т-: «вещи, ___ пассажирами» (забыть).", en: "Passive past -т-: «вещи, ___ пассажирами» (забыть)." },
        answer: "забытые",
        trap: { es: "-т-: забыть→забыл→забытые (plural, -ые).", en: "-т-: «забытые»." } },
      { id: "t8", difficulty: "easy", category: "participle",
        prompt: { es: "Equivalencia: «письмо, написанное братом» = «которое ___ брат».", en: "Equivalence: «письмо, написанное братом» = «которое ___ брат»." },
        answer: "написал",
        trap: { es: "= «которое написал брат» (activo СВ pasado).", en: "= «которое написал брат»." } },
      { id: "t9", difficulty: "easy", category: "participle",
        prompt: { es: "Краткая f presente: «Книга ___ писателем» (написать, predicado).", en: "Short f present: «Книга ___ писателем» (написать, predicate)." },
        answer: "написана",
        trap: { es: "Краткая femenino -на: «написана» (predicado, sin aux.).", en: "Short feminine -на: «написана»." } },
      { id: "t10", difficulty: "easy", category: "participle",
        prompt: { es: "Краткая pl presente: «Стихи ___ на русский язык» (перевести).", en: "Short pl present: «Стихи ___ на русский язык» (перевести)." },
        answer: "переведены",
        trap: { es: "Краткая plural -ны: «переведены» (predicado).", en: "Short plural -ны: «переведены»." } },
      { id: "t11", difficulty: "easy", category: "participle",
        prompt: { es: "Active ↔ passive: «Ломоносов, ___ университет» (основать, действ. прош. СВ).", en: "Active ↔ passive: «Ломоносов, ___ университет» (основать, active past СВ)." },
        answer: "основавший",
        trap: { es: "Действ. прош. -вш-: основать→основал→основавший (agente).", en: "Active past -вш-: «основавший»." } },
      { id: "t12", difficulty: "easy", category: "participle",
        prompt: { es: "Краткая pasado m: «Университет ___ Ломоносовым» (основать, con был).", en: "Short past m: «Университет ___ Ломоносовым» (основать, with был)." },
        answer: "был основан",
        trap: { es: "Pasado: «был» + краткая masculino -ан: «был основан».", en: "Past: «был» + short masculine." } },

      // ═══════ 13‑25 · MEDIO (declinación, mutación, краткая tiempos, translate) ═══════
      { id: "t13", difficulty: "medium", category: "participle",
        prompt: { es: "Р.(2): «словарём языка, ___ ими» (изучать).", en: "Gen.(2): «словарём языка, ___ ими» (изучать)." },
        answer: "изучаемого",
        trap: { es: "Р.(2) masculino: «изучаемого» (-его).", en: "Gen.(2) masculine: «изучаемого»." } },
      { id: "t14", difficulty: "medium", category: "participle",
        prompt: { es: "Д.(3): «учебник по языку, ___ ими» (изучать).", en: "Dat.(3): «учебник по языку, ___ ими» (изучать)." },
        answer: "изучаемому",
        trap: { es: "Д.(3) masculino: «изучаемому» (-ему).", en: "Dat.(3) masculine: «изучаемому»." } },
      { id: "t15", difficulty: "medium", category: "participle",
        prompt: { es: "Т.(5): «занимаются языком, ___ ими» (изучать).", en: "Instr.(5): «занимаются языком, ___ ими» (изучать)." },
        answer: "изучаемым",
        trap: { es: "Т.(5) masculino: «изучаемым» (-ым).", en: "Instr.(5) masculine: «изучаемым»." } },
      { id: "t16", difficulty: "medium", category: "participle",
        prompt: { es: "П.(6): «читают на языке, ___ ими» (изучать).", en: "Prep.(6): «читают на языке, ___ ими» (изучать)." },
        answer: "изучаемом",
        trap: { es: "П.(6) masculino: «изучаемом» (-ом).", en: "Prep.(6) masculine: «изучаемом»." } },
      { id: "t17", difficulty: "medium", category: "participle",
        prompt: { es: "Р.(2) прош.: «около здания, ___ на Воробьёвых горах» (построить).", en: "Gen.(2) past: «около здания, ___ на Воробьёвых горах» (построить)." },
        answer: "построенного",
        trap: { es: "Р.(2) neutro прош.: «построенного» (-его).", en: "Gen.(2) neuter past: «построенного»." } },
      { id: "t18", difficulty: "medium", category: "participle",
        prompt: { es: "-енн- con mutación: «матрёшка, ___ подругой» (купить, п→пл).", en: "-енн- with mutation: «матрёшка, ___ подругой» (купить, п→пл)." },
        answer: "купленная",
        trap: { es: "II спр -енн- mutación: купить→купил→купленная (femenino, -ая, п→пл).", en: "2nd conj. -енн- mutation: «купленная»." } },
      { id: "t19", difficulty: "medium", category: "participle",
        prompt: { es: "-ённ- con ё: «уравнение, ___ студентом» (решить).", en: "-ённ- with ё: «уравнение, ___ студентом» (решить)." },
        answer: "решённое",
        trap: { es: "II спр -ённ-: решить→решил→решённое (neutro, -ое, ё acentuada).", en: "2nd conj. -ённ-: «решённое»." } },
      { id: "t20", difficulty: "medium", category: "participle",
        prompt: { es: "Краткая n pasado: «Здание ___ в 1953 году» (построить, con было).", en: "Short n past: «Здание ___ в 1953 году» (построить, with было)." },
        answer: "было построено",
        trap: { es: "Pasado: «было» + краткая neutro -но: «было построено».", en: "Past: «было» + short neuter -но." } },
      { id: "t21", difficulty: "medium", category: "participle",
        prompt: { es: "Transforma en active: «дом, построенный отцом» → «который ___ отец».", en: "Transform to active: «дом, построенный отцом» → «который ___ отец»." },
        answer: "построил",
        trap: { es: "= «который построил отец» (activo СВ pasado).", en: "= «который построил отец»." } },
      { id: "t22", difficulty: "medium", category: "participle",
        prompt: { es: "Traduce (страд. прош. -нн-): «Hace una semana recibí una carta escrita por mi hermano.»", en: "Translate (passive past -нн-): «A week ago I received a letter written by my brother.»" },
        answer: "Неделю назад я получил письмо, написанное моим братом.",
        accept: ["неделю назад я получил письмо, написанное моим братом", "неделю назад я получил письмо, написанное моим братом."],
        trap: { es: "I спр -нн-: написать→написанное (neutro, -ое); agente «братом» Т.(5).", en: "1st conj. -нн-: «написанное»; agent «братом»." } },
      { id: "t23", difficulty: "medium", category: "participle",
        prompt: { es: "Traduce (краткая predicado): «La universidad fue fundada por Lomonósov en 1755.»", en: "Translate (short predicate): «The university was founded by Lomonosov in 1755.»" },
        answer: "Московский университет был основан Ломоносовым в 1755 году.",
        accept: ["московский университет был основан ломоносовым в 1755 году", "московский университет был основан ломоносовым в 1755 году.", "университет был основан ломоносовым в 1755 году", "университет был основан ломоносовым в 1755 году."],
        trap: { es: "Краткая predicado pasado: «был» + masculino -ан «основан»; agente «Ломоносовым» Т.(5).", en: "Short predicate past: «был основан»." } },
      { id: "t24", difficulty: "medium", category: "participle",
        prompt: { es: "Страд. наст. II спр: «телефоны, ___ фирмой» (производить).", en: "Passive pres. 2nd conj.: «телефоны, ___ фирмой» (производить)." },
        answer: "производимые",
        trap: { es: "II спр -им-: «производимые» (plural, -ые).", en: "2nd conj. -им-: «производимые»." } },
      { id: "t25", difficulty: "medium", category: "participle",
        prompt: { es: "Transforma en -ся: «язык, изучаемый ими» → «который ___ ими».", en: "Transform to -ся: «язык, изучаемый ими» → «который ___ ими»." },
        answer: "изучается",
        trap: { es: "= «который изучается ими» (pasiva -ся presente).", en: "= «который изучается ими»." } },

      // ═══════ 26‑35 · AVANZADO (cadenas, mutación múltiple, cuatro vías) ═══════
      { id: "t26", difficulty: "hard", category: "participle",
        prompt: { es: "Traduce (страд. прош. -енн- mutación): «La matrioska que compró mi amiga en el Arbat me gusta mucho.»", en: "Translate (passive past -енн- mutation): «I really like the matryoshka bought by my friend on the Arbat.»" },
        answer: "Мне очень нравится матрёшка, купленная моей подругой на Арбате.",
        accept: ["мне очень нравится матрёшка, купленная моей подругой на арбате", "мне очень нравится матрёшка, купленная моей подругой на арбате."],
        trap: { es: "II спр -енн- mutación: купить→купил→купленная (femenino, п→пл); agente «подругой» Т.(5).", en: "2nd conj. -енн- mutation: «купленная»." } },
      { id: "t27", difficulty: "hard", category: "participle",
        prompt: { es: "Traduce (страд. прош. -т-): «Las cosas olvidadas por los pasajeros las llevaron a consigna.»", en: "Translate (passive past -т-): «Things forgotten by passengers were taken to the lost-and-found.»" },
        answer: "Вещи, забытые пассажирами, передали в камеру хранения.",
        accept: ["вещи, забытые пассажирами, передали в камеру хранения", "вещи, забытые пассажирами, передали в камеру хранения."],
        trap: { es: "-т-: забыть→забыл→забытые (plural, -ые); agente «пассажирами» Т.(5).", en: "-т-: «забытые»." } },
      { id: "t28", difficulty: "hard", category: "participle",
        prompt: { es: "Ordena y escribe (cuatro vías, Ломоносов):", en: "Order and write (four ways, Lomonosov):" },
        answer: "Университет, основанный М.В. Ломоносовым, носит его имя.",
        accept: ["университет, основанный м.в. ломоносовым, носит его имя", "университет, основанный м.в. ломоносовым, носит его имя.", "университет, основанный ломоносовым, носит его имя", "университет, основанный ломоносовым, носит его имя."],
        words: ["Университет,", "основанный", "М.В.", "Ломоносовым,", "носит", "его", "имя."],
        trap: { es: "Страд. прош. -нн-: основать→основал→основанный (masculino, полная); agente Т.(5).", en: "Passive past -нн-: «основанный»." } },
      { id: "t29", difficulty: "hard", category: "participle",
        prompt: { es: "Traduce (cadena active → passive full): «El arquitecto Kazakov, que construyó el viejo edificio de la universidad, organizó una escuela arquitectónica.» → usa действ. прич.", en: "Translate (active participle): «Architect Kazakov, who built the old university building, organized an architectural school.»" },
        answer: "Архитектор Казаков, построивший старое здание университета, организовал архитектурную школу.",
        accept: ["архитектор казаков, построивший старое здание университета, организовал архитектурную школу", "архитектор казаков, построивший старое здание университета, организовал архитектурную школу."],
        trap: { es: "Действ. прош. СВ -вш-: построить→построил→построивший (agente).", en: "Active past -вш-: «построивший»." } },
      { id: "t30", difficulty: "hard", category: "participle",
        prompt: { es: "Traduce (cadena passive full → short): «El viejo edificio de la universidad, construido por Kazakov, se incendió en 1812.» → usa страд. прош. полная.", en: "Translate (passive full): «The old university building, built by Kazakov, burned down in 1812.»" },
        answer: "Старое здание университета, построенное Казаковым, сгорело в 1812 году.",
        accept: ["старое здание университета, построенное казаковым, сгорело в 1812 году", "старое здание университета, построенное казаковым, сгорело в 1812 году."],
        trap: { es: "Страд. прош. -енн-: построить→построил→построенное (neutro, -ое, полная); agente «Казаковым» Т.(5).", en: "Passive past -енн-: «построенное»." } },
      { id: "t31", difficulty: "hard", category: "participle",
        prompt: { es: "Corrige (sufijo): «письмо, написаемое братом» (debe ser страд. прош., no наст.).", en: "Fix (suffix): «письмо, написаемое братом» (should be passive past, not present)." },
        answer: "письмо, написанное братом",
        accept: ["письмо, написанное братом"],
        trap: { es: "Страд. прош. -нн-: «написанное», no presente «написаемое».", en: "Passive past -нн-: «написанное»." } },
      { id: "t32", difficulty: "hard", category: "participle",
        prompt: { es: "Corrige (forma): «Университет был основанный Ломоносовым» (mezcla aux. + полная).", en: "Fix (form): «Университет был основанный Ломоносовым» (mix of auxiliary + full form)." },
        answer: "Университет был основан Ломоносовым",
        accept: ["университет был основан ломоносовым"],
        trap: { es: "Con «был» va la КРАТКАЯ: «был основан» (masculino -ан), no полная «основанный».", en: "With «был» use the SHORT: «был основан»." } },
      { id: "t33", difficulty: "hard", category: "participle",
        prompt: { es: "Ordena y escribe (страд. прош. -нн- + краткая):", en: "Order and write (passive past -нн- + short):" },
        answer: "Лекция, прочитанная профессором Поповским, была очень интересной.",
        accept: ["лекция, прочитанная профессором поповским, была очень интересной", "лекция, прочитанная профессором поповским, была очень интересной."],
        words: ["Лекция,", "прочитанная", "профессором", "Поповским,", "была", "очень", "интересной."],
        trap: { es: "I спр -нн-: прочитать→прочитал→прочитанная (femenino, -ая, полная); agente «профессором» Т.(5).", en: "1st conj. -нн-: «прочитанная»." } },
      { id: "t34", difficulty: "hard", category: "participle",
        prompt: { es: "Traduce (страд. наст. + прош. cadena): «El material que se repite varias veces se memoriza mejor; el problema ya estudiado por los científicos está resuelto.»", en: "Translate (present + past passive chain): «Material repeated several times is memorized better; the problem already studied by scientists is solved.»" },
        answer: "Материал, повторяемый несколько раз, запоминается лучше. Проблема, уже изученная учёными, решена.",
        accept: ["материал, повторяемый несколько раз, запоминается лучше. проблема, уже изученная учёными, решена", "материал, повторяемый несколько раз, запоминается лучше. проблема, уже изученная учёными, решена.", "материал, повторяемый несколько раз, запоминается лучше. проблема, уже изученная учёными, решена правильно"],
        trap: { es: "Наст.: I спр -ем- «повторяемый»; прош.: -енн- «изученная»; краткая femenino «решена».", en: "Present -ем- «повторяемый»; past -енн- «изученная»; short «решена»." } },
      { id: "t35", difficulty: "hard", category: "participle",
        prompt: { es: "Traduce (cuatro vías, bio de Гинзбург): «El descubrimiento, hecho por el físico Ginzburg, está relacionado con la medicina. Este descubrimiento fue hecho por el científico en 2003.» → usa страд. прош. полная + краткая.", en: "Translate (four ways, Ginzburg bio): «The discovery, made by physicist Ginzburg, is connected with medicine. This discovery was made by the scientist in 2003.» → use past passive full form + short form." },
        answer: "Открытие, сделанное физиком Гинзбургом, связано с медициной. Это открытие было сделано учёным в 2003 году.",
        accept: ["открытие, сделанное физиком гинзбургом, связано с медициной. это открытие было сделано учёным в 2003 году", "открытие, сделанное физиком гинзбургом, связано с медициной. это открытие было сделано учёным в 2003 году."],
        trap: { es: "Страд. прош. -нн-: сделать→сделал→сделанное (neutro, полная); краткая predicado pasado «было сделано» (neutro -но); agente Т.(5).", en: "Passive past -нн-: «сделанное»; short «было сделано»." } },
    ],
  },
};
