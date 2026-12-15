import type { DorogaModule } from "./doroga1-grammar";

// ============================================================
//  FASE II · УРОК 9 — «Где вы были? Что вы делали?»
//  PDF: «Дорога в Россию 1», Урок 9 (págs. ~144–170 del libro).
//  Грамматический материал del урок:
//    • Прошедшее время: БЫТЬ (был / была / было / были) y verbos
//      regulares en -л (читал / читала / читало / читали). Concordancia
//      del pasado con el SUJETO en género y número.
//    • Глаголы движения: ИДТИ / ЕХАТЬ (unidireccional, movimiento en
//      curso) frente a ХОДИТЬ / ЕЗДИТЬ (multidireccional, ida y vuelta
//      / hábito); a pie vs en vehículo.
//    • Винительный падеж в значении направления: Куда? → В / НА +
//      acusativo (в школу, на концерт), frente a Где? + preposicional.
//    • Наречия времени: утром / днём / вечером / ночью; la hora con
//      В + acusativo (в час, в два часа, в три часа).
//    • Конструкция «Где ты был?» — pasado de БЫТЬ + lugar.
//  Mismo nivel y estructura que L7 / L8 (5 subCards, 4 fórmulas,
//  síntesis con algoritmo + formulaBlock + 4 buildChains, 6 temas
//  de ejercicios mixtos y lessonTest de 35 preguntas).
// ============================================================

export const L9_MODULE: DorogaModule = {
  id: "l9",
  book: 1,
  lesson: 9,
  fase: "II",
  urokTitleRu: "Где вы были? Что вы делали?",
  urokTitleEs: "¿Dónde estaba? ¿Qué hacía?",
  skill: {
    es: "Formar el pasado: был/была/было/были y verbos en -л (читал/читала).\nUsar verbos de movimiento: идти/ехать (unidireccional) vs ходить/ездить (multidireccional).\nExpresar dirección con В/НА + acusativo: в школу, на концерт.\nSituar acciones en el día: утром/днём/вечером/ночью, в два часа.",
    en: "Form the past: был/была/было/были and -л verbs (читал/читала).\nUse motion verbs: идти/ехать (unidirectional) vs ходить/ездить (multidirectional).\nExpress direction with В/НА + accusative: в школу, на концерт.\nPlace actions in the day: утром/днём/вечером/ночью, в два часа.",
  },
  requires: ["l5", "l7", "l8"], // presente (L5/L8), acusativo (L8), conectores (L7)

  // ---------- 1. SUB-TARJETAS DE GRAMÁTICA PURA ----------
  subCards: [
    /* __L9_SUBCARDS__ */
    // ---- 1.1 Pasado: был / была y los verbos en -л ----
    {
      id: "l9-past",
      ruleStructured: {
        lead: { es: "El pasado se marca en el final: -л (m), -ла (f), -ло (n), -ли (pl); «быть» tiene formas propias был / была / было / были.", en: "The past is marked on the ending: -л (m), -ла (f), -ло (n), -ли (pl); «быть» has its own forms был / была / было / были." },
        points: [
          { tag: { es: "быть (pasado)", en: "быть (past)" }, text: { es: "был (m) / была (f) / было (n) / были (pl.) — sin otro verbo, = «estuve / era»", en: "был (m) / была (f) / было (n) / были (pl.) — with no other verb, = 'was / were'" } },
          { tag: { es: "verbos en -л", en: "-л verbs" }, text: { es: "quita -ть del infinitivo + -л / -ла / -ло / -ли: читать → читал / читала / читало / читали", en: "drop -ть from the infinitive + -л / -ла / -ло / -ли: читать → читал / читала / читало / читали" } },
          { tag: { es: "marca de género", en: "gender marker" }, text: { es: "el pasado concuerda con el SUJETO en género y número, no con la persona", en: "the past agrees with the SUBJECT in gender and number, not grammatical person" } },
          { tag: { es: "«yo»", en: "'I'" }, text: { es: "я читал (hombre) / я читала (mujer) — el hablante marca su género", en: "я читал (male) / я читала (female) — the speaker marks their gender" } },
          { tag: { es: "excepción", en: "exception" }, text: { es: "«есть» (hay) no tiene pasado; se usa «был / была»: В Москве был фестиваль", en: "'есть' (there is) has no past; use 'был / была': В Москве был фестиваль" } },
        ],
      },
      title: {
        es: "Pasado: был / была y los verbos en -л",
        en: "Past tense: был / была and -л verbs",
      },
      rule: {
        es: "El pasado ruso se forma quitando -ть del infinitivo y añadiendo -л (m), -ла (f), -ло (n), -ли (plural): читать → читал / читала / читало / читали. El verbo «быть» (ser / estar) tiene un pasado propio irregular: был (m), была (f), было (n), были (pl). El rasgo clave: el pasado concuerda con el SUJETO en género y número, no con la persona gramatical — así «он читал» (él leyó) y «она читала» (ella leyó) cambian solo por el género del sujeto. Por eso un hombre dice «я читал» y una mujer «я читала».",
        en: "The Russian past is formed by dropping -ть from the infinitive and adding -л (m), -ла (f), -ло (n), -ли (plural): читать → читал / читала / читало / читали. The verb «быть» (to be) has its own irregular past: был (m), была (f), было (n), были (pl). The key feature: the past agrees with the SUBJECT in gender and number, not with grammatical person — so «он читал» (he read) and «она читала» (she read) differ only by the subject's gender. That's why a man says «я читал» and a woman «я читала».",
      },
      why: {
        es: "El pasado ruso hace lo que el español hace en los adjetivos, no en los verbos. Tú dices «estoy cansado» si eres hombre y «estoy cansada» si eres mujer: el adjetivo cambia con el género del sujeto. Pues el pasado ruso es exactamente eso — un adjetivo que se congeló como verbo. «Он читал / она читала» funciona como «él está cansado / ella está cansada»: la palabra del verbo lleva la marca del sujeto. El español perdió esa marca en los verbos (él comió = ella comió), pero la conservó intacta en los adjetivos — y por eso el pasado ruso no te es ajeno: es tu «cansado/cansada» promocionado a verbo.\n\nPor eso «я читал» (hombre) y «я читала» (mujer): el «yo» no tiene género en español, pero el adjetivo sí — «yo estoy cansado / cansada» — y el pasado hereda esa doble cara. Y por eso «быть», que en presente desaparece («Я студент» = «soy estudiante»), recupera formas en pasado (был / была): en presente bastaba el adjetivo; en pasado hace falta una palabra que cargue el género.",
        en: "The Russian past does what Spanish does in adjectives, not in verbs. You say 'estoy cansado' if you're male and 'estoy cansada' if female: the adjective changes with the subject's gender. Well, the Russian past is exactly that — an adjective frozen as a verb. 'Он читал / она читала' works like 'él está cansado / ella está cansada': the verb word carries the subject's mark. Spanish lost that mark in verbs (él comió = ella comió), but kept it intact in adjectives — which is why the Russian past isn't alien to you: it's your 'cansado/cansada' promoted to verb.\n\nThat's why 'я читал' (male) and 'я читала' (female): 'yo' has no gender in Spanish, but the adjective does — 'yo estoy cansado / cansada' — and the past inherits that double face. And that's why 'быть', which vanishes in the present ('Я студент' = 'soy estudiante'), recovers forms in the past (был / была): in the present the adjective was enough; in the past you need a word that carries the gender.",
      },
      table: {
        caption: {
          es: "Pasado: БЫТЬ (irregular) y un verbo regular (читать)",
          en: "Past: БЫТЬ (irregular) and a regular verb (читать)",
        },
        headers: [
          { es: "Sujeto", en: "Subject" },
          { es: "быть", en: "быть" },
          { es: "читать", en: "читать" },
        ],
        rows: [
          { label: { es: "он (m sing.)", en: "он (m sg.)" }, cells: ["был", "читал"] },
          { label: { es: "она (f sing.)", en: "она (f sg.)" }, cells: ["была", "читала"] },
          { label: { es: "оно (n sing.)", en: "оно (n sg.)" }, cells: ["было", "читало"] },
          { label: { es: "они (plural)", en: "они (pl.)" }, cells: ["были", "читали"] },
        ],
      },
      examples: [
        { ru: "Я был в Москве.", es: "Yo estuve en Moscú.", en: "I was in Moscow." },
        { ru: "Она была в кино.", es: "Ella estuvo en el cine.", en: "She was at the cinema." },
        { ru: "Мы читали книгу.", es: "Leímos un libro.", en: "We read a book." },
        { ru: "Вчера я работал.", es: "Ayer yo trabajé (hombre).", en: "Yesterday I worked (male)." },
        { ru: "Антон и Мария были в парке.", es: "Antón y María estuvieron en el parque.", en: "Anton and Maria were in the park." },
        { ru: "Что ты делал вчера?", es: "¿Qué hiciste ayer?", en: "What did you do yesterday?" },
      ],
      microCheck: [
        {
          prompt: { es: "Completa con el verbo entre paréntesis, en pasado.", en: "Complete with the verb in brackets, in the past." },
          ru: "Она ___ в театре. (быть)",
          options: ["была", "был", "было", "были"],
          answer: "была",
          explanation: { es: "«быть» en pasado concuerda с она (f) → была.", en: "'быть' in the past agrees with она (f) → была." },
          trap: { es: "Trampa: «был» es masculino, «было» neutro, «были» es plural. El pasado cambia por el género del SUJETO, no por la persona.", en: "Trap: 'был' is masculine, 'было' neuter, 'были' is plural. The past changes by the SUBJECT's gender, not by person." },
        },
        {
          prompt: { es: "Completa con el verbo entre paréntesis, en pasado.", en: "Complete with the verb in brackets, in the past." },
          ru: "Мы ___ дома. (быть)",
          options: ["были", "был", "была", "было"],
          answer: "были",
          explanation: { es: "«мы» → plural → были.", en: "'мы' → plural → были." },
          trap: { es: "Trampa: con «мы» el pasado es siempre «были», sin importar el género de los hablantes.", en: "Trap: with 'мы' the past is always 'были', regardless of the speakers' gender." },
        },
        {
          prompt: { es: "Completa con el verbo entre paréntesis, en pasado.", en: "Complete with the verb in brackets, in the past." },
          ru: "Он ___ газету. (читать)",
          options: ["читал", "читала", "читало", "читали"],
          answer: "читал",
          explanation: { es: "Quita -ть + -л (m): читал.", en: "Drop -ть + -л (m): читал." },
          trap: { es: "Trampa: «читала» sería sujeto femenino. El pasado no usa las terminaciones del presente (-ает); usa -л / -ла / -ло / -ли.", en: "Trap: 'читала' would be a feminine subject. The past doesn't use present endings (-ает); it uses -л / -ла / -ло / -ли." },
        },
        {
          prompt: { es: "Completa con el verbo entre paréntesis, en pasado.", en: "Complete with the verb in brackets, in the past." },
          ru: "Она ___ музыку. (слушать)",
          options: ["слушала", "слушал", "слушало", "слушали"],
          answer: "слушала",
          explanation: { es: "-ла (f): слушала.", en: "-ла (f): слушала." },
          trap: { es: "Trampa: «слушал» sería masculino. El final -ла marca sujeto femenino.", en: "Trap: 'слушал' would be masculine. The -ла ending marks a feminine subject." },
        },
        {
          prompt: { es: "Completa: «Yo (mujer) estudié ruso».", en: "Complete: 'I (female) studied Russian'." },
          ru: "Я ___ русский язык. (учить)",
          options: ["учила", "учил", "учило", "учили"],
          answer: "учила",
          explanation: { es: "Hablante mujer → -ла: «Я учила русский язык».", en: "Female speaker → -ла: 'Я учила русский язык'." },
          trap: { es: "TRAMPA: en pasado, «я» cambia según el género del HABLANTE: «я учил» (hombre) / «я учила» (mujer). No hay forma neutra de «yo».", en: "TRAP: in the past, 'я' changes by the SPEAKER's gender: 'я учил' (male) / 'я учила' (female). There's no gender-neutral 'I' form." },
        },
        {
          prompt: { es: "Completa con el verbo entre paréntesis, en pasado.", en: "Complete with the verb in brackets, in the past." },
          ru: "Они ___ в кино. (быть)",
          options: ["были", "был", "была", "было"],
          answer: "были",
          explanation: { es: "«они» → plural → были.", en: "'они' → plural → были." },
          trap: { es: "Trampa: «был / была / было» son singulares. Solo «были» vale para «они».", en: "Trap: 'был / была / было' are singular. Only 'были' works for 'они'." },
        },
      ],
    },

    // ---- 1.2 Verbos de movimiento: идти / ехать / ходить / ездить ----
    {
      id: "l9-motion",
      ruleStructured: {
        lead: { es: "Cuatro verbos: ИДТИ / ЕХАТЬ (unidireccional, ahora) vs ХОДИТЬ / ЕЗДИТЬ (multidireccional, ida y vuelta / hábito); a pie vs en vehículo.", en: "Four verbs: ИДТИ / ЕХАТЬ (unidirectional, now) vs ХОДИТЬ / ЕЗДИТЬ (multidirectional, round-trip / habit); on foot vs by vehicle." },
        points: [
          { tag: { es: "a pie", en: "on foot" }, text: { es: "ИДТИ (unidireccional, ahora) / ХОДИТЬ (ida y vuelta, hábito)", en: "ИДТИ (unidirectional, now) / ХОДИТЬ (round trip, habit)" } },
          { tag: { es: "en vehículo", en: "by vehicle" }, text: { es: "ЕХАТЬ (unidireccional, ahora) / ЕЗДИТЬ (ida y vuelta, hábito)", en: "ЕХАТЬ (unidirectional, now) / ЕЗДИТЬ (round trip, habit)" } },
          { tag: { es: "ИДТИ vs ХОДИТЬ", en: "ИДТИ vs ХОДИТЬ" }, text: { es: "«Я иду в школу» (ahora, a pie) frente a «Я ходил в школу» (fui y volví / solía ir)", en: "'Я иду в школу' (now, on foot) vs 'Я ходил в школу' (went and came back / used to go)" } },
          { tag: { es: "ЕХАТЬ vs ЕЗДИТЬ", en: "ЕХАТЬ vs ЕЗДИТЬ" }, text: { es: "«Я еду в Москву» (ahora, en tren / coche) frente a «Я ездил в Москву» (fui y volví)", en: "'Я еду в Москву' (now, by train / car) vs 'Я ездил в Москву' (went and came back)" } },
          { tag: { es: "marca clave", en: "key marker" }, text: { es: "unidireccional = proceso en curso; multidireccional = movimiento completado o repetido", en: "unidirectional = process underway; multidirectional = completed or repeated motion" } },
        ],
      },
      title: {
        es: "Verbos de movimiento: идти / ехать / ходить / ездить",
        en: "Motion verbs: идти / ехать / ходить / ездить",
      },
      rule: {
        es: "El ruso distingue cuatro verbos de movimiento según dos ejes: el medio (a pie vs en vehículo) y la direccionalidad (unidireccional, el movimiento en curso ahora, vs multidireccional, ida y vuelta o hábito). ИДТИ = a pie, unidireccional («Я иду в школу» — voy andando ahora); ЕХАТЬ = en vehículo, unidireccional («Я еду в Москву» — voy en tren ahora); ХОДИТЬ = a pie, multidireccional («Я ходил в школу» — fui y volví, o solía ir); ЕЗДИТЬ = en vehículo, multidireccional («Я ездил в Москву» — fui y volví). La marca clave: el unidireccional describe el movimiento en curso; el multidireccional describe un movimiento completado o habitual.",
        en: "Russian distinguishes four motion verbs along two axes: the means (on foot vs by vehicle) and directionality (unidirectional, the motion underway now, vs multidirectional, round-trip or habit). ИДТИ = on foot, unidirectional ('Я иду в школу' — I'm walking now); ЕХАТЬ = by vehicle, unidirectional ('Я еду в Москву' — I'm going by train now); ХОДИТЬ = on foot, multidirectional ('Я ходил в школу' — I went and came back, or used to go); ЕЗДИТЬ = by vehicle, multidirectional ('Я ездил в Москву' — I went and came back). The key marker: unidirectional describes motion in progress; multidirectional describes completed or habitual motion.",
      },
      why: {
        es: "El ruso no te pide nada que tú no sepas: solo decidir el verbo por dos ejes que el español marca con palabras sueltas. Tú ya distingues «ir» de «venir» según la dirección relativa a ti («voy a tu casa» frente a «vengo a tu casa»): el verbo raíz carga un dato direccional. Y ya distingues el medio con un adverbio: «voy andando» frente a «voy en coche». El ruso funde esos dos datos en la raíz: идти = a pie, en curso; ехать = en vehículo, en curso; ходить = a pie, ida y vuelta o hábito; ездить = en vehículo, ida y vuelta.\n\nLo inevitable: dos ejes cruzados dan cuatro verbos, no dos. El español sale del paso con un «ir» único y añade «andando», «en coche», «suelo ir», el progresivo «estoy yendo». El ruso prefiere cuatro raíces y prescindir de los adverbios: por eso «Я иду в школу» ya dice a pie Y en curso, sin nada más. Y por eso en pasado «ходил» implica ida y vuelta: el multidireccional nació para narrar trayectos completos.",
        en: "Russian doesn't ask you for anything you don't already know: it only asks you to pick the verb by two axes that Spanish marks with loose words. You already tell 'ir' from 'venir' by direction relative to you ('voy a tu casa' vs 'vengo a tu casa'): the verb root carries a directional fact. And you already mark the means with an adverb: 'voy andando' vs 'voy en coche'. Russian fuses those two facts into the root: идти = on foot, underway; ехать = by vehicle, underway; ходить = on foot, round-trip or habit; ездить = by vehicle, round-trip.\n\nWhat's inevitable: two crossed axes give four verbs, not two. Spanish gets by with a single 'ir' and adds 'andando', 'en coche', 'suelo ir', the progressive 'estoy yendo'. Russian prefers four roots and drops the adverbs: that's why 'Я иду в школу' already says on foot AND underway, with nothing more. And that's why in the past 'ходил' implies round trip: the multidirectional was born to narrate completed journeys.",
      },
      table: {
        caption: {
          es: "Los cuatro verbos de movimiento básicos (presente / pasado)",
          en: "The four basic motion verbs (present / past)",
        },
        headers: [
          { es: "Medio / Direccionalidad", en: "Medium / Directionality" },
          { es: "Unidireccional (ahora)", en: "Unidirectional (now)" },
          { es: "Multidireccional (ida y vuelta / hábito)", en: "Multidirectional (round trip / habit)" },
        ],
        rows: [
          { label: { es: "a pie", en: "on foot" }, cells: ["ИДТИ: иду / шёл", "ХОДИТЬ: хожу / ходил"] },
          { label: { es: "en vehículo", en: "by vehicle" }, cells: ["ЕХАТЬ: еду / ехал", "ЕЗДИТЬ: езжу / ездил"] },
        ],
      },
      examples: [
        { ru: "Я иду в школу.", es: "Voy (a pie, ahora) a la escuela.", en: "I'm going (on foot, now) to school." },
        { ru: "Мы едем в Москву.", es: "Vamos (en vehículo, ahora) a Moscú.", en: "We're going (by vehicle, now) to Moscow." },
        { ru: "Вчера я ходил в кино.", es: "Ayer fui (a pie, y volví) al cine.", en: "Yesterday I went (on foot, and came back) to the cinema." },
        { ru: "Она ездила в Петербург.", es: "Ella fue (en vehículo, y volvió) a San Petersburgo.", en: "She went (by vehicle, and came back) to Saint Petersburg." },
        { ru: "Куда ты идёшь?", es: "¿A dónde vas (a pie, ahora)?", en: "Where are you going (on foot, now)?" },
        { ru: "Мы часто ходим в парк.", es: "Vamos a menudo (a pie) al parque.", en: "We often go (on foot) to the park." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa con el verbo de movimiento.", en: "Complete with the motion verb." },
          ru: "Я ___ в школу. (a pie, ahora)",
          options: ["иду", "еду", "хожу", "езжу"],
          answer: "иду",
          explanation: { es: "A pie + movimiento en curso → идти → иду.", en: "On foot + motion underway → идти → иду." },
          trap: { es: "Trampa: «еду» es en vehículo; «хожу» es multidireccional (hábito / ida-y-vuelta), no «ahora».", en: "Trap: 'еду' is by vehicle; 'хожу' is multidirectional (habit / round-trip), not 'now'." },
        },
        {
          prompt: { es: "Completa con el verbo de movimiento.", en: "Complete with the motion verb." },
          ru: "Мы ___ в Москву. (en tren, ahora)",
          options: ["едем", "идём", "ездим", "ходим"],
          answer: "едем",
          explanation: { es: "En vehículo + en curso → ехать → едем.", en: "By vehicle + underway → ехать → едем." },
          trap: { es: "Trampa: «идём» es a pie; «ездим» es multidireccional. Para el trayecto en curso en vehículo: едем.", en: "Trap: 'идём' is on foot; 'ездим' is multidirectional. For an underway vehicle trip: едем." },
        },
        {
          prompt: { es: "Completa con el verbo de movimiento.", en: "Complete with the motion verb." },
          ru: "Вчера я ___ в кино. (a pie, y volví)",
          options: ["ходил", "ездил", "шёл", "ехал"],
          answer: "ходил",
          explanation: { es: "A pie + movimiento completado (fui y volví) → ходить → ходил.", en: "On foot + completed motion (went and came back) → ходить → ходил." },
          trap: { es: "Trampa: «шёл» es unidireccional en pasado (solo la ida, en curso); «ходил» implica ida Y vuelta.", en: "Trap: 'шёл' is unidirectional in the past (only the trip there, underway); 'ходил' implies round trip." },
        },
        {
          prompt: { es: "Completa con el verbo de movimiento.", en: "Complete with the motion verb." },
          ru: "Она ___ в Петербург. (en tren, y volvió)",
          options: ["ездила", "ходила", "ехала", "шла"],
          answer: "ездила",
          explanation: { es: "En vehículo + ida y vuelta → ездить → ездила.", en: "By vehicle + round trip → ездить → ездила." },
          trap: { es: "Trampa: «ехала» es unidireccional (solo la ida); «ездила» implica que volvió.", en: "Trap: 'ехала' is unidirectional (only the trip there); 'ездила' implies she came back." },
        },
        {
          prompt: { es: "Completa: «Vamos a menudo al parque (a pie)».", en: "Complete: 'We often walk to the park'." },
          ru: "Мы часто ___ в парк.",
          options: ["ходим", "идём", "ездим", "едем"],
          answer: "ходим",
          explanation: { es: "Hábito + a pie → ходить → ходим.", en: "Habit + on foot → ходить → ходим." },
          trap: { es: "TRAMPA: «часто» (a menudo) señala hábito → multidireccional. A pie → ходим, no «идём» (que sería un solo trayecto ahora).", en: "TRAP: 'часто' (often) signals habit → multidirectional. On foot → ходим, not 'идём' (which is a single trip now)." },
        },
        {
          prompt: { es: "Completa con el verbo de movimiento.", en: "Complete with the motion verb." },
          ru: "Он ___ на работу. (en coche, ahora)",
          options: ["едет", "идёт", "ездит", "ходит"],
          answer: "едет",
          explanation: { es: "En vehículo + en curso → ехать → едет.", en: "By vehicle + underway → ехать → едет." },
          trap: { es: "Trampa: «идёт» es a pie; «ездит» es multidireccional. Ahora, en coche: едет.", en: "Trap: 'идёт' is on foot; 'ездит' is multidirectional. Now, by car: едет." },
        },
      ],
    },

    // ---- 1.3 Acusativo de dirección: В / НА + acusativo ----
    {
      id: "l9-acc-dir",
      ruleStructured: {
        lead: { es: "Dirección (Куда?): В / НА + acusativo (в школу, на концерт); ubicación (Где?) usa preposicional.", en: "Direction (Куда?): В / НА + accusative (в школу, на концерт); location (Где?) uses the prepositional." },
        points: [
          { tag: { es: "В + acusativo", en: "В + accusative" }, text: { es: "edificio / lugar cerrado: в школу, в театр, в музей, в магазин", en: "building / enclosed place: в школу, в театр, в музей, в магазин" } },
          { tag: { es: "НА + acusativo", en: "НА + accusative" }, text: { es: "evento / superficie / actividad: на концерт, на урок, на работу, на выставку", en: "event / surface / activity: на концерт, на урок, на работу, на выставку" } },
          { tag: { es: "Куда? vs Где?", en: "Куда? vs Где?" }, text: { es: "Куда? (¿a dónde?) → acusativo (в школу); Где? (¿dónde?) → preposicional (в школе)", en: "Куда? (where to?) → accusative (в школу); Где? (where?) → prepositional (в школе)" } },
          { tag: { es: "m inanimado", en: "inanimate m" }, text: { es: "sin cambio: в музей (Куда?) / в музее (Где?)", en: "no change: в музей (Куда?) / в музее (Где?)" } },
          { tag: { es: "femenino -а / -я", en: "feminine -а / -я" }, text: { es: "-а → -у, -я → -ю: школа → в школу; выставка → на выставку", en: "-а → -у, -я → -ю: школа → в школу; выставка → на выставку" } },
        ],
      },
      title: {
        es: "Acusativo de dirección: В / НА + acusativo",
        en: "Accusative of direction: В / НА + accusative",
      },
      rule: {
        es: "Para expresar DIRECCIÓN (¿a dónde vas? — Куда?) el ruso usa В o НА + ACUSATIVO: «Я иду в школу» (voy a la escuela), «Я еду на концерт» (voy al concierto). В se usa con edificios y lugares cerrados (школа, театр, музей, магазин); НА con eventos, superficies y actividades (концерт, урок, работа, выставка). El contraste clave: la misma preposición marca UBICACIÓN con preposicional (Где? — в школе, en la escuela) y DIRECCIÓN con acusativo (Куда? — в школу, a la escuela). Los masculinos inanimados no cambian (в музей), los femeninos en -а / -я pasan a -у / -ю (школа → в школу, выставка → на выставку).",
        en: "To express DIRECTION (where are you going? — Куда?) Russian uses В or НА + ACCUSATIVE: 'Я иду в школу' (I'm going to school), 'Я еду на концерт' (I'm going to the concert). В is used with buildings and enclosed places (школа, театр, музей, магазин); НА with events, surfaces and activities (концерт, урок, работа, выставка). The key contrast: the same preposition marks LOCATION with the prepositional (Где? — в школе, at school) and DIRECTION with the accusative (Куда? — в школу, to school). Inanimate masculines don't change (в музей), feminines in -а / -я shift to -у / -ю (школа → в школу, выставка → на выставку).",
      },
      why: {
        es: "Tú ya separas «ir a la escuela» de «estar en la escuela»: en español cambias la preposición — «a» para la dirección, «en» para el lugar. El ruso hace el mismo reparto, solo que sin cambiar la preposición: mantiene В / НА y deja que el caso del sustantivo diga si es meta o lugar. «Иду в школу» (dirección, acusativo: -у) frente a «был в школе» (lugar, preposicional: -е). Mismo oficio que tu «a / en»: distinguir adónde vas de dónde estás.\n\nLo inevitable: por eso el femenino -а se vuelve -у justo aquí (в школу): es el mismo acusativo del Урок 8, reciclado para marcar la meta del movimiento. Y por eso el masculino inanimado no cambia (в музей / в музее): como en español «al museo / en el museo» — la preposición basta, la palabra no se deforma. El ruso te pide solo lo que el español ya pide, pero lo reparte entre preposición y terminación.",
        en: "You already separate 'ir a la escuela' from 'estar en la escuela': in Spanish you switch the preposition — 'a' for direction, 'en' for place. Russian does the same split, only without switching the preposition: it keeps В / НА and lets the noun's case say whether it's goal or place. 'Иду в школу' (direction, accusative: -у) vs 'был в школе' (place, prepositional: -е). Same job as your 'a / en': tell where you're going from where you are.\n\nWhat's inevitable: that's why the feminine -а turns into -у right here (в школу): it's the same accusative from Lesson 8, recycled to mark the motion's goal. And that's why the inanimate masculine doesn't change (в музей / в музее): like Spanish 'al museo / en el museo' — the preposition is enough, the word doesn't deform. Russian asks of you only what Spanish already asks, but splits it between preposition and ending.",
      },
      table: {
        caption: {
          es: "В / НА: ubicación (Где? + preposicional) vs dirección (Куда? + acusativo)",
          en: "В / НА: location (Где? + prepositional) vs direction (Куда? + accusative)",
        },
        headers: [
          { es: "Lugar", en: "Place" },
          { es: "Где? (prep.)", en: "Где? (prep.)" },
          { es: "Куда? (acus.)", en: "Куда? (acc.)" },
        ],
        rows: [
          { label: { es: "школа (f)", en: "школа (f)" }, cells: ["в школе", "в школу"] },
          { label: { es: "театр (m)", en: "театр (m)" }, cells: ["в театре", "в театр"] },
          { label: { es: "концерт (m)", en: "концерт (m)" }, cells: ["на концерте", "на концерт"] },
          { label: { es: "выставка (f)", en: "выставка (f)" }, cells: ["на выставке", "на выставку"] },
          { label: { es: "работа (f)", en: "работа (f)" }, cells: ["на работе", "на работу"] },
        ],
      },
      examples: [
        { ru: "Я иду в школу.", es: "Voy a la escuela.", en: "I'm going to school." },
        { ru: "Мы едем в театр.", es: "Vamos al teatro.", en: "We're going to the theatre." },
        { ru: "Он идёт на концерт.", es: "Él va al concierto.", en: "He's going to the concert." },
        { ru: "Вчера я был на работе.", es: "Ayer estuve en el trabajo.", en: "Yesterday I was at work." },
        { ru: "Куда ты идёшь? — В магазин.", es: "¿A dónde vas? — A la tienda.", en: "Where are you going? — To the shop." },
        { ru: "Мы были в музее.", es: "Estuvimos en el museo.", en: "We were at the museum." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa con «escuela».", en: "Complete with 'school'." },
          ru: "Я иду ___. (школа)",
          options: ["в школу", "в школе", "на школу", "на школе"],
          answer: "в школу",
          explanation: { es: "Dirección (Куда?) + femenino -а → -у: в школу.", en: "Direction (Куда?) + feminine -а → -у: в школу." },
          trap: { es: "Trampa: «в школе» es ubicación (Где?). Aquí es dirección: acusativo в школу.", en: "Trap: 'в школе' is location (Где?). Here it's direction: accusative в школу." },
        },
        {
          prompt: { es: "Completa con «escuela».", en: "Complete with 'school'." },
          ru: "Я был ___. (школа)",
          options: ["в школе", "в школу", "на школе", "на школу"],
          answer: "в школе",
          explanation: { es: "Ubicación (Где?) → preposicional: в школе.", en: "Location (Где?) → prepositional: в школе." },
          trap: { es: "Trampa: «в школу» es dirección. «Где?» pide preposicional: в школе.", en: "Trap: 'в школу' is direction. 'Где?' takes the prepositional: в школе." },
        },
        {
          prompt: { es: "Completa con «concierto».", en: "Complete with 'concert'." },
          ru: "Мы едем ___. (концерт)",
          options: ["на концерт", "в концерт", "на концерте", "в концерте"],
          answer: "на концерт",
          explanation: { es: "Evento → НА + acusativo: на концерт.", en: "Event → НА + accusative: на концерт." },
          trap: { es: "Trampa: los eventos llevan НА, no В. Y dirección → acusativo (на концерт), no preposicional (на концерте).", en: "Trap: events take НА, not В. And direction → accusative (на концерт), not prepositional (на концерте)." },
        },
        {
          prompt: { es: "Completa con «exposición».", en: "Complete with 'exhibition'." },
          ru: "Она идёт ___. (выставка)",
          options: ["на выставку", "на выставке", "в выставку", "в выставке"],
          answer: "на выставку",
          explanation: { es: "Evento + femenino -а → -у: на выставку.", en: "Event + feminine -а → -у: на выставку." },
          trap: { es: "Trampa: «на выставке» es ubicación. Dirección + femenino: на выставку.", en: "Trap: 'на выставке' is location. Direction + feminine: на выставку." },
        },
        {
          prompt: { es: "Completa con «teatro».", en: "Complete with 'theatre'." },
          ru: "Вчера мы были ___ (театр).",
          options: ["в театре", "в театр", "на театре", "на театр"],
          answer: "в театре",
          explanation: { es: "«были» (estuvimos) + Где? → ubicación → preposicional: в театре.", en: "'были' (were) + Где? → location → prepositional: в театре." },
          trap: { es: "TRAMPA: «были» indica ubicación, no movimiento → preposicional (в театре), no acusativo (в театр).", en: "TRAP: 'были' signals location, not motion → prepositional (в театре), not accusative (в театр)." },
        },
        {
          prompt: { es: "Completa con «museo».", en: "Complete with 'museum'." },
          ru: "Я еду ___. (музей)",
          options: ["в музей", "в музее", "на музей", "на музее"],
          answer: "в музей",
          explanation: { es: "Edificio (В) + m inanimado (sin cambio) + dirección: в музей.", en: "Building (В) + inanimate m (no change) + direction: в музей." },
          trap: { es: "Trampa: «в музее» es ubicación. Dirección con m inanimado: в музей (sin cambio).", en: "Trap: 'в музее' is location. Direction with inanimate m: в музей (no change)." },
        },
      ],
      linkTheory: {
        kind: "case",
        targetId: "accusative",
        anchor: "acc-direction",
        label: { es: "Caso acusativo en Teoría", en: "Accusative case in Theory" },
      },
    },

    // ---- 1.4 Tiempos del día y la hora ----
    {
      id: "l9-time",
      ruleStructured: {
        lead: { es: "Tiempos del día: утром / днём / вечером / ночью (adverbios invariables); la hora: В + número + часа.", en: "Times of day: утром / днём / вечером / ночью (invariable adverbs); the hour: В + number + часа." },
        points: [
          { tag: { es: "mañana", en: "morning" }, text: { es: "утром (por la mañana)", en: "утром (in the morning)" } },
          { tag: { es: "mediodía", en: "noon" }, text: { es: "днём (por el día / al mediodía)", en: "днём (in the day / at noon)" } },
          { tag: { es: "tarde", en: "evening" }, text: { es: "вечером (por la tarde)", en: "вечером (in the evening)" } },
          { tag: { es: "noche", en: "night" }, text: { es: "ночью (por la noche)", en: "ночью (at night)" } },
          { tag: { es: "la hora", en: "the hour" }, text: { es: "в + acusativo: в час (a la una), в два часа (a las dos), в три часа (a las tres)", en: "в + accusative: в час (at one), в два часа (at two), в три часа (at three)" } },
          { tag: { es: "ojo", en: "note" }, text: { es: "periodos sin preposición («утром я работал»); hora exacta con В («в два часа»)", en: "periods without a preposition ('утром я работал'); exact hour with В ('в два часа')" } },
        ],
      },
      title: {
        es: "Tiempos del día y la hora",
        en: "Times of day and the hour",
      },
      rule: {
        es: "El ruso sitúa las acciones en el día con cuatro adverbios invariables: утром (por la mañana), днём (por el día / al mediodía), вечером (por la tarde) y ночью (por la noche). Van sin preposición: «Утром я работал» (por la mañana trabajé). Para la hora exacta se usa В + acusativo: «в час» (a la una), «в два часа» (a las dos), «в три часа» (a las tres). La palabra «час» (hora) cambia tras los números: 1 → час, 2-4 → часа, 5+ → часов. Así «Я был там в два часа дня» junta hora exacta (в два часа) y periodo (дня).",
        en: "Russian places actions in the day with four invariable adverbs: утром (in the morning), днём (in the day / at noon), вечером (in the evening) and ночью (at night). They take no preposition: 'Утром я работал' (in the morning I worked). For the exact hour, use В + accusative: 'в час' (at one), 'в два часа' (at two), 'в три часа' (at three). The word 'час' (hour) changes after numbers: 1 → час, 2-4 → часа, 5+ → часов. So 'Я был там в два часа дня' joins the exact hour (в два часа) and the period (дня).",
      },
      why: {
        es: "El ruso reparte el tiempo del día exactamente como el español: los periodos son adverbios congelados y las horas exactas llevan preposición. Tú dices «por la mañana», «por la tarde», «por la noche» — frases hechas, sin variar; el ruso dice «утром», «вечером», «ночью», que son el instrumental del sustantivo (утро) congelado como adverbio. Mismo oficio: marcar un periodo sin preposición variable. Y para la hora exacta tú dices «a las dos» (preposición + número); el ruso dice «в два часа» (В + número + часа): misma arquitectura, preposición que fija un punto en el tiempo.\n\nLo inevitable: por eso los periodos no llevan В («утром», no «в утро») — igual que el estándar no dice «en la mañana» sino «por la mañana». Y por eso «час» cambia tras los números (1 → час, 2-4 → часа, 5+ → часов): el ruso cuenta «dos [unidades de] hora» con el genitivo, como el español cuenta «dos kilos DE pan» con «de». Tu partitivo disfrazado de declinación.",
        en: "Russian distributes the time of day exactly like Spanish: periods are frozen adverbs and exact hours take a preposition. You say 'por la mañana', 'por la tarde', 'por la noche' — fixed phrases, unvarying; Russian says 'утром', 'вечером', 'ночью', which are the instrumental of the noun (утро) frozen as an adverb. Same job: mark a period with no variable preposition. And for the exact hour you say 'a las dos' (preposition + number); Russian says 'в два часа' (В + number + часа): same architecture, a preposition pinning a point in time.\n\nWhat's inevitable: that's why periods take no В ('утром', not 'в утро') — just as standard Spanish doesn't say 'en la mañana' but 'por la mañana'. And that's why 'час' changes after numbers (1 → час, 2-4 → часа, 5+ → часов): Russian counts 'two [units of] hour' with the genitive, as Spanish counts 'dos kilos DE pan' with 'de'. Your partitive disguised as declension.",
      },
      table: {
        caption: {
          es: "Tiempos del día y la hora",
          en: "Times of day and the hour",
        },
        headers: [
          { es: "Cuándo", en: "When" },
          { es: "Ruso", en: "Russian" },
          { es: "Ejemplo", en: "Example" },
        ],
        rows: [
          { label: { es: "por la mañana", en: "in the morning" }, cells: ["утром", "Я работал утром."] },
          { label: { es: "por el día", en: "in the day" }, cells: ["днём", "Я отдыхал днём."] },
          { label: { es: "por la tarde", en: "in the evening" }, cells: ["вечером", "Мы гуляли вечером."] },
          { label: { es: "por la noche", en: "at night" }, cells: ["ночью", "Я читал ночью."] },
          { label: { es: "a la una", en: "at one" }, cells: ["в час", "Я был там в час."] },
          { label: { es: "a las dos", en: "at two" }, cells: ["в два часа", "Я был там в два часа."] },
        ],
      },
      examples: [
        { ru: "Утром я работал.", es: "Por la mañana trabajé.", en: "In the morning I worked." },
        { ru: "Вечером мы гуляли в парке.", es: "Por la tarde paseamos por el parque.", en: "In the evening we walked in the park." },
        { ru: "Ночью я читал книгу.", es: "Por la noche leí un libro.", en: "At night I read a book." },
        { ru: "Я был в кино в два часа.", es: "Estuve en el cine a las dos.", en: "I was at the cinema at two o'clock." },
        { ru: "Что ты делал вечером?", es: "¿Qué hiciste por la tarde?", en: "What did you do in the evening?" },
        { ru: "Днём мы были в музее.", es: "Por el día estuvimos en el museo.", en: "In the day we were at the museum." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa con el adverbio de tiempo («por la mañana»).", en: "Complete with the time adverb ('in the morning')." },
          ru: "___ я работал.",
          options: ["Утром", "Вечером", "Ночью", "Днём"],
          answer: "Утром",
          explanation: { es: "«por la mañana» → утром.", en: "'in the morning' → утром." },
          trap: { es: "Trampa: «вечером» es tarde, «днём» mediodía, «ночью» noche. La mañana es утром.", en: "Trap: 'вечером' is evening, 'днём' noon, 'ночью' night. Morning is утром." },
        },
        {
          prompt: { es: "Completa con el adverbio de tiempo («por la tarde»).", en: "Complete with the time adverb ('in the afternoon')." },
          ru: "___ мы гуляли.",
          options: ["Вечером", "Утром", "Днём", "Ночью"],
          answer: "Вечером",
          explanation: { es: "«por la tarde» → вечером.", en: "'in the evening' → вечером." },
          trap: { es: "Trampa: «утром» es mañana. La tarde es вечером.", en: "Trap: 'утром' is morning. The evening is вечером." },
        },
        {
          prompt: { es: "Completa con la hora.", en: "Complete with the time." },
          ru: "Я был там ___ (a las dos).",
          options: ["в два часа", "в час", "два часа", "в два"],
          answer: "в два часа",
          explanation: { es: "Hora exacta → В + número + часа: в два часа.", en: "Exact hour → В + number + часа: в два часа." },
          trap: { es: "Trampa: «в час» es «a la una»; «два часа» sin В no marca «a las». Hace falta В: в два часа.", en: "Trap: 'в час' is 'at one'; 'два часа' without В doesn't mean 'at'. В is needed: в два часа." },
        },
        {
          prompt: { es: "Completa con el adverbio de tiempo («por la noche»).", en: "Complete with the time adverb ('at night')." },
          ru: "___ я читал.",
          options: ["Ночью", "Утром", "Днём", "Вечером"],
          answer: "Ночью",
          explanation: { es: "«por la noche» → ночью.", en: "'at night' → ночью." },
          trap: { es: "Trampa: «вечером» es tarde temprana; la noche es ночью.", en: "Trap: 'вечером' is early evening; the night is ночью." },
        },
        {
          prompt: { es: "Completa con la hora.", en: "Complete with the time." },
          ru: "Я был там ___ (a la una).",
          options: ["в час", "в часа", "в один час", "час"],
          answer: "в час",
          explanation: { es: "Tras 1 → час (no «часа»): в час.", en: "After 1 → час (not 'часа'): в час." },
          trap: { es: "TRAMPA: tras 2-4 va «часа» (в два часа), pero tras 1 va «час»: в час. No se dice «в один час».", en: "TRAP: after 2-4 goes 'часа' (в два часа), but after 1 goes 'час': в час. You don't say 'в один час'." },
        },
        {
          prompt: { es: "Completa con el adverbio de tiempo («por la tarde»).", en: "Complete with the time adverb ('in the afternoon')." },
          ru: "Что ты делал ___?",
          options: ["вечером", "утром", "ночью", "днём"],
          answer: "вечером",
          explanation: { es: "«por la tarde» → вечером.", en: "'in the evening' → вечером." },
          trap: { es: "Trampa: la pregunta «¿qué hiciste por la tarde?» usa вечером, sin preposición.", en: "Trap: the question 'what did you do in the evening?' uses вечером, with no preposition." },
        },
      ],
    },

    // ---- 1.5 «Где ты был?»: pasado de БЫТЬ + lugar ----
    {
      id: "l9-was",
      ruleStructured: {
        lead: { es: "«Где ты был?» usa БЫТЬ en pasado (был / была) + lugar en preposicional: Я был в школе / на работе / дома.", en: "'Где ты был?' uses БЫТЬ in the past (был / была) + a place in the prepositional: Я был в школе / на работе / дома." },
        points: [
          { tag: { es: "patrón", en: "pattern" }, text: { es: "Где + pronombre + был / была / были? — В / НА + preposicional", en: "Где + pronoun + был / была / были? — В / НА + prepositional" } },
          { tag: { es: "был + lugar", en: "был + place" }, text: { es: "Я был в школе, на работе, дома (дома = adverbio, sin caso)", en: "Я был в школе, на работе, дома (дома = adverb, no case)" } },
          { tag: { es: "género", en: "gender" }, text: { es: "hombre → Я был; mujer → Я была (el pasado copia el género del hablante)", en: "male → Я был; female → Я была (the past copies the speaker's gender)" } },
          { tag: { es: "дома", en: "дома" }, text: { es: "«дома» (en casa) es adverbio fijo: sin В y sin preposicional", en: "'дома' (at home) is a fixed adverb: no В and no prepositional" } },
          { tag: { es: "ejemplo", en: "example" }, text: { es: "Где ты был вчера? — Я был в кино.", en: "Где ты был вчера? — Я был в кино." } },
        ],
      },
      title: {
        es: "«Где ты был?»: pasado de БЫТЬ + lugar",
        en: "'Где ты был?': past of БЫТЬ + place",
      },
      rule: {
        es: "La pregunta estrella del Урок 9 es «Где ты был?» (¿dónde estuviste?), que combina el pasado de БЫТЬ (был / была / были) con un lugar en preposicional: «Я был в школе» (estuve en la escuela), «Я был на работе» (estuve en el trabajo), «Я был дома» (estuve en casa). El verbo concuerda con el sujeto en género: un hombre dice «Я был в Москве», una mujer «Я была в Москве». «Дома» (en casa) es un adverbio y no lleva preposición ni caso. Es el primer uso real del pasado para situar a alguien en un lugar en un momento anterior.",
        en: "The headline question of Lesson 9 is 'Где ты был?' (where were you?), which combines the past of БЫТЬ (был / была / были) with a place in the prepositional: 'Я был в школе' (I was at school), 'Я был на работе' (I was at work), 'Я был дома' (I was at home). The verb agrees with the subject in gender: a man says 'Я был в Москве', a woman 'Я была в Москве'. 'Дома' (at home) is an adverb and takes no preposition or case. It's the first real use of the past to locate someone in a place at an earlier moment.",
      },
      why: {
        es: "Esta pregunta es tu «¿dónde estuviste? — estuve en el cine», casi palabra por palabra. El español ya separa «ser» de «estar»: «ser» para la identidad («soy estudiante») y «estar» para el lugar y el estado («estoy en Madrid», «estoy cansado»). Pues el ruso usa «быть» para ese «estar» locativo, y en pasado recupera sus formas (был / была): «Я был в Москве» = «yo estuve en Moscú». El lugar va en preposicional tras В / НА (в школе), como tu «en la escuela» — preposición + lugar. Misma arquitectura, misma pregunta.\n\nLo inevitable: el género del hablante se marca en el verbo como en tu adjetivo «cansado / cansada» (Урок 9): un hombre dice «я был», una mujer «я была». Y «дома» (en casa) se escapa del sistema porque es un adverbio de lugar puro, como tu «aquí» o «allí»: no llevan preposición ni caso, se usan solos. Por eso «Я был дома» no dice «в доме»: «дома» es tu «aquí», no tu «en la casa».",
        en: "This question is your '¿dónde estuviste? — estuve en el cine', almost word for word. Spanish already splits 'ser' from 'estar': 'ser' for identity ('soy estudiante') and 'estar' for place and state ('estoy en Madrid', 'estoy cansado'). Well, Russian uses 'быть' for that locative 'estar', and in the past it recovers its forms (был / была): 'Я был в Москве' = 'yo estuve en Moscú'. The place goes in the prepositional after В / НА (в школе), like your 'en la escuela' — preposition + place. Same architecture, same question.\n\nWhat's inevitable: the speaker's gender is marked on the verb as in your adjective 'cansado / cansada' (Lesson 9): a man says 'я был', a woman 'я была'. And 'дома' (at home) escapes the system because it's a pure place-adverb, like your 'aquí' or 'allí': they take no preposition or case, they stand alone. That's why 'Я был дома' doesn't say 'в доме': 'дома' is your 'aquí', not your 'en la casa'.",
      },
      table: {
        caption: {
          es: "«Где ты был?» — pasado de БЫТЬ + lugar",
          en: "'Где ты был?' — past of БЫТЬ + place",
        },
        headers: [
          { es: "Pregunta", en: "Question" },
          { es: "Respuesta", en: "Answer" },
        ],
        rows: [
          { label: { es: "¿Dónde estuviste (hombre)?", en: "Where were you (male)?" }, cells: ["Я был в школе."] },
          { label: { es: "¿Dónde estuviste (mujer)?", en: "Where were you (female)?" }, cells: ["Я была в школе."] },
          { label: { es: "¿Dónde estuvo ella?", en: "Where was she?" }, cells: ["Она была на работе."] },
          { label: { es: "¿Dónde estuvieron?", en: "Where were you(pl.) / they?" }, cells: ["Мы были в кино. / Они были дома."] },
        ],
      },
      examples: [
        { ru: "Где ты был вчера? — Я был в кино.", es: "¿Dónde estuviste ayer? — Estuve en el cine.", en: "Where were you yesterday? — I was at the cinema." },
        { ru: "Где она была? — Она была на работе.", es: "¿Dónde estuvo ella? — Estuvo en el trabajo.", en: "Where was she? — She was at work." },
        { ru: "Мы были дома.", es: "Estuvimos en casa.", en: "We were at home." },
        { ru: "Где вы были утром? — В музее.", es: "¿Dónde estuvieron por la mañana? — En el museo.", en: "Where were you in the morning? — At the museum." },
        { ru: "Антон был в Петербурге.", es: "Antón estuvo en San Petersburgo.", en: "Anton was in Saint Petersburg." },
        { ru: "Где ты была? — Я была в школе.", es: "¿Dónde estuviste (mujer)? — Estuve en la escuela.", en: "Where were you (female)? — I was at school." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa con «быть» en pasado.", en: "Complete with 'быть' in the past." },
          ru: "Где ты ___? (hombre)",
          options: ["был", "была", "было", "были"],
          answer: "был",
          explanation: { es: "Hombre → был.", en: "Male → был." },
          trap: { es: "Trampa: «была» sería mujer. El pasado de «я» cambia por el género del hablante.", en: "Trap: 'была' would be female. The past of 'я' changes by the speaker's gender." },
        },
        {
          prompt: { es: "Completa con «быть» en pasado.", en: "Complete with 'быть' in the past." },
          ru: "Где ты ___? (mujer)",
          options: ["была", "был", "было", "были"],
          answer: "была",
          explanation: { es: "Mujer → была.", en: "Female → была." },
          trap: { es: "Trampa: «был» sería hombre. Una hablante mujer dice «я была».", en: "Trap: 'был' would be male. A female speaker says 'я была'." },
        },
        {
          prompt: { es: "Completa con «escuela».", en: "Complete with 'school'." },
          ru: "Я был ___. (en la escuela)",
          options: ["в школе", "в школу", "на школе", "на школу"],
          answer: "в школе",
          explanation: { es: "«был» (estuve) → ubicación (Где?) → preposicional: в школе.", en: "'был' (was) → location (Где?) → prepositional: в школе." },
          trap: { es: "Trampa: «в школу» es dirección (Куда?). Con «был» (ubicación) va preposicional: в школе.", en: "Trap: 'в школу' is direction (Куда?). With 'был' (location) goes the prepositional: в школе." },
        },
        {
          prompt: { es: "Completa con el verbo entre paréntesis, en pasado.", en: "Complete with the verb in brackets, in the past." },
          ru: "Мы ___ дома. (быть)",
          options: ["были", "был", "была", "было"],
          answer: "были",
          explanation: { es: "«мы» → plural → были.", en: "'мы' → plural → были." },
          trap: { es: "Trampa: «дома» no cambia el verbo. El plural «мы» siempre da «были».", en: "Trap: 'дома' doesn't change the verb. The plural 'мы' always gives 'были'." },
        },
        {
          prompt: { es: "Completa: «¿Dónde estuviste? Estuve en el cine».", en: "Complete: 'Where were you? I was at the cinema'." },
          ru: "Где ты ___? Я ___ в кино. (mujer)",
          options: ["была, была", "был, был", "были, были", "было, было"],
          answer: "была, была",
          explanation: { es: "Mujer → была en pregunta y respuesta.", en: "Female → была in question and answer." },
          trap: { es: "TRAMPA: para una mujer, ambos verbos son «была»: «Где ты была? — Я была в кино».", en: "TRAP: for a female, both verbs are 'была': 'Где ты была? — Я была в кино'." },
        },
        {
          prompt: { es: "Completa con el verbo entre paréntesis, en pasado.", en: "Complete with the verb in brackets, in the past." },
          ru: "Где он ___? — На работе.",
          options: ["был", "была", "было", "были"],
          answer: "был",
          explanation: { es: "«он» (m) → был.", en: "'он' (m) → был." },
          trap: { es: "Trampa: «была» sería sujeto femenino. «он» → был.", en: "Trap: 'была' would be a feminine subject. 'он' → был." },
        },
      ],
    },
  ],

  // ---------- 2. FÓRMULAS (речевые образцы) ----------
  formulas: [
    /* __L9_FORMULAS__ */
    {
      id: "l9-f-where-been",
      title: {
        es: "¿Dónde estuviste? — Estuve en el cine / en casa.",
        en: "Where were you? — I was at the cinema / at home.",
      },
      patternRu: "Где + {pronombre} + был / была / были? — В / НА + {lugar prep.} / дома.",
      pattern: {
        es: "¿Dónde + pronombre + был / была / были? — En + lugar con В / НА + preposicional, o «дома».",
        en: "Where + pronoun + был / была / были? — At + place with В / НА + prepositional, or 'дома'.",
      },
      slots: [
        { es: "Pronombre (ты / вы / он / она / они)", en: "Pronoun (ты / вы / он / она / они)" },
        { es: "Lugar: В + preposicional (в школе, в кино) · НА + preposicional (на работе) · дома (adverbio)", en: "Place: В + prepositional · НА + prepositional · дома (adverb)" },
      ],
      examples: [
        { ru: "— Где ты был вчера? — Я был в кино.", es: "— ¿Dónde estuviste ayer? — Estuve en el cine.", en: "— Where were you yesterday? — I was at the cinema." },
        { ru: "— Где она была? — Она была на работе.", es: "— ¿Dónde estuvo ella? — Estuvo en el trabajo.", en: "— Where was she? — She was at work." },
        { ru: "— Где вы были утром? — Мы были дома.", es: "— ¿Dónde estuvieron por la mañana? — Estuvimos en casa.", en: "— Where were you in the morning? — We were at home." },
        { ru: "— Где они были? — В музее.", es: "— ¿Dónde estuvieron? — En el museo.", en: "— Where were they? — At the museum." },
      ],
      linkTheory: {
        kind: "case",
        targetId: "prepositional",
        anchor: "prep-where",
        label: { es: "Caso preposicional (Где?) en Teoría", en: "Prepositional case (Где?) in Theory" },
      },
    },
    {
      id: "l9-f-going",
      title: {
        es: "¿A dónde vas? — Voy a la escuela / al concierto.",
        en: "Where are you going? — I'm going to school / to the concert.",
      },
      patternRu: "Куда + {pronombre} + идёшь / едешь? — В / НА + {lugar acus.}.",
      pattern: {
        es: "¿A dónde + pronombre + идти / ехать (unidireccional)? — В / НА + acusativo (la meta del movimiento).",
        en: "Where to + pronoun + идти / ехать (unidirectional)? — В / НА + accusative (the goal of the motion).",
      },
      slots: [
        { es: "Pronombre (ты / вы / он / она)", en: "Pronoun (ты / вы / он / она)" },
        { es: "Lugar: В + acusativo (в школу, в театр) · НА + acusativo (на концерт, на работу)", en: "Place: В + accusative · НА + accusative" },
      ],
      examples: [
        { ru: "— Куда ты идёшь? — Иду в школу.", es: "— ¿A dónde vas? — Voy a la escuela.", en: "— Where are you going? — I'm going to school." },
        { ru: "— Куда он едет? — Он едет на концерт.", es: "— ¿A dónde va él? — Va al concierto.", en: "— Where is he going? — He's going to the concert." },
        { ru: "— Куда вы идёте? — На работу.", es: "— ¿A dónde van? — Al trabajo.", en: "— Where are you going? — To work." },
        { ru: "— Куда она едет? — Она едет в музей.", es: "— ¿A dónde va ella? — Va al museo.", en: "— Where is she going? — She's going to the museum." },
      ],
      linkTheory: {
        kind: "case",
        targetId: "accusative",
        anchor: "acc-direction",
        label: { es: "Acusativo de dirección en Teoría", en: "Accusative of direction in Theory" },
      },
    },
    {
      id: "l9-f-did",
      title: {
        es: "¿Qué hiciste ayer? — Leí / paseé.",
        en: "What did you do yesterday? — I read / walked.",
      },
      patternRu: "Что + {pronombre} + делал / делала + {cuándo}? — {verbo en pasado}.",
      pattern: {
        es: "¿Qué + pronombre + делал / делала + cuándo? — verbo en pasado (-л / -ла).",
        en: "What + pronoun + делал / делала + when? — past verb (-л / -ла).",
      },
      slots: [
        { es: "Cuándo: вчера / утром / вечером / днём / ночью", en: "When: yesterday / morning / evening / noon / night" },
        { es: "Verbo en pasado: читал / работал / гулял / отдыхал", en: "Past verb: читал / работал / гулял / отдыхал" },
      ],
      examples: [
        { ru: "— Что ты делал вчера? — Я читал книгу.", es: "— ¿Qué hiciste ayer? — Leí un libro.", en: "— What did you do yesterday? — I read a book." },
        { ru: "— Что она делала вечером? — Она гуляла.", es: "— ¿Qué hizo ella por la tarde? — Paseó.", en: "— What did she do in the evening? — She walked." },
        { ru: "— Что вы делали утром? — Мы работали.", es: "— ¿Qué hicieron por la mañana? — Trabajamos.", en: "— What did you do in the morning? — We worked." },
        { ru: "— Что он делал ночью? — Он отдыхал.", es: "— ¿Qué hizo él por la noche? — Descansó.", en: "— What did he do at night? — He rested." },
      ],
    },
    {
      id: "l9-f-when",
      title: {
        es: "¿Cuándo? — Por la mañana / por la tarde. A las dos.",
        en: "When? — In the morning / in the evening. At two.",
      },
      patternRu: "{cuándo} + {verbo pasado}? — {periodo} / В + {número} + часа.",
      pattern: {
        es: "¿Cuándo? — periodo del día (утром / днём / вечером / ночью) o hora exacta (в + número + часа).",
        en: "When? — period of day (утром / днём / вечером / ночью) or exact hour (в + number + часа).",
      },
      slots: [
        { es: "Periodo: утром / днём / вечером / ночью", en: "Period: утром / днём / вечером / ночью" },
        { es: "Hora: в час / в два часа / в три часа", en: "Hour: в час / в два часа / в три часа" },
      ],
      examples: [
        { ru: "— Когда ты работал? — Утром.", es: "— ¿Cuándo trabajaste? — Por la mañana.", en: "— When did you work? — In the morning." },
        { ru: "— Когда вы гуляли? — Вечером.", es: "— ¿Cuándo pasearon? — Por la tarde.", en: "— When did you walk? — In the evening." },
        { ru: "— Когда он был в кино? — В два часа.", es: "— ¿Cuándo estuvo él en el cine? — A las dos.", en: "— When was he at the cinema? — At two." },
        { ru: "— Когда она читала? — Ночью.", es: "— ¿Cuándo leyó ella? — Por la noche.", en: "— When did she read? — At night." },
      ],
    },
  ],

  // ---------- 3. SÍNTESIS ----------
  synthesis: {
    title: {
      es: "Síntesis — Урок 9: el pasado y el movimiento en acción",
      en: "Synthesis — Lesson 9: the past and motion in action",
    },
    paragraphs: [
      {
        es: "El Урок 9 junta cuatro piezas que trabajan juntas: el pasado (был / была y los verbos en -л) sitúa la acción en un momento anterior; los verbos de movimiento (идти / ехать / ходить / ездить) dicen cómo y si el trayecto es en curso o completado; el acusativo de dirección (в школу, на концерт) marca la meta; y los tiempos del día (утром / вечером / в два часа) la sitúan en el día. Una frase del урок como «Вчера я ходил в кино и смотрел фильм» encadena pasado, movimiento multidireccional (fui y volví) y una actividad.",
        en: "Lesson 9 joins four pieces that work together: the past (был / была and -л verbs) places the action at an earlier moment; the motion verbs (идти / ехать / ходить / ездить) say how and whether the trip is underway or completed; the accusative of direction (в школу, на концерт) marks the goal; and the times of day (утром / вечером / в два часа) place it in the day. A lesson sentence like 'Вчера я ходил в кино и смотрел фильм' chains past, multidirectional motion (went and came back) and an activity.",
      },
      {
        es: "La pieza que más cuesta es la elección del verbo de movimiento: el español usa «ir» para todo, pero el ruso obliga a cruzar dos ejes — el medio (a pie → идти / ходить; en vehículo → ехать / ездить) y la direccionalidad (unidireccional en curso → иду / еду; multidireccional, ida y vuelta o hábito → хожу / езжу). El segundo foco de error es el caso tras В / НА: «Где?» pide preposicional (в школе), «Куда?» pide acusativo (в школу) — confundirlos convierte «fui a la escuela» en «estuve en la escuela».",
        en: "The hardest piece is choosing the motion verb: Spanish uses 'ir' for everything, but Russian forces you to cross two axes — the means (on foot → идти / ходить; by vehicle → ехать / ездить) and directionality (unidirectional underway → иду / еду; multidirectional, round-trip or habit → хожу / езжу). The second error hotspot is the case after В / НА: 'Где?' takes the prepositional (в школе), 'Куда?' takes the accusative (в школу) — mixing them up turns 'I went to school' into 'I was at school'.",
      },
      {
        es: "El pasado cierra el sistema con una sorpresa: ya no importan las conjugaciones I / II del presente. El pasado se forma con -л / -ла / -ло / -ли y concuerda con el SUJETO en género y número, no con la persona. Por eso «я читал» (hombre) y «я читала» (mujer) son el mismo «yo». Y «быть», que en presente desaparece, recupera su pasado (был / была): «Я был в Москве» = yo estuve en Moscú. Dominar pasado + movimiento + dirección + tiempo permite contar casi cualquier anécdota del nivel A1.",
        en: "The past closes the system with a surprise: the present-tense conjugations I / II no longer matter. The past is formed with -л / -ла / -ло / -ли and agrees with the SUBJECT in gender and number, not with person. So 'я читал' (male) and 'я читала' (female) are the same 'I'. And 'быть', which vanishes in the present, recovers its past (был / была): 'Я был в Москве' = I was in Moscow. Mastering past + motion + direction + time lets you tell almost any A1 anecdote.",
      },
    ],
    algorithm: {
      title: { es: "Algoritmo: contar qué hiciste y a dónde fuiste", en: "Algorithm: tell what you did and where you went" },
      intro: {
        es: "Cinco pasos para ensamblar una frase del Урок 9 sin errores: sujeto → tiempo (pasado / presente) → movimiento → dirección → cuándo.",
        en: "Five steps to assemble a Lesson 9 sentence without errors: subject → tense (past / present) → motion → direction → when.",
      },
      steps: [
        {
          id: "s1",
          num: 1,
          question: { es: "¿Quién hace o hizo la acción?", en: "Who does or did the action?" },
          guidance: { es: "Elige el pronombre-sujeto (я / ты / он / она / мы / вы / они). Va en nominativo.", en: "Pick the subject pronoun (я / ты / он / она / мы / вы / они). It goes in the nominative." },
          validation: { es: "✓ El sujeto va en nominativo. En pasado, el verbo copiará su género y número.", en: "✓ The subject is in the nominative. In the past, the verb will copy its gender and number." },
        },
        {
          id: "s2",
          num: 2,
          question: { es: "¿Cuándo: pasado o presente?", en: "When: past or present?" },
          guidance: { es: "Si es ahora → conjugación I / II спр. (Урок 8). Si es antes → pasado en -л / -ла / -ло / -ли o был / была / были.", en: "If it's now → I / II conj. (Lesson 8). If it's earlier → past in -л / -ла / -ло / -ли or был / была / были." },
          branches: [
            { id: "b1", label: { es: "Pasado", en: "Past" }, leadsTo: { es: "→ paso 3 con -л / -ла / -ло / -ли (o был / была)", en: "→ step 3 with -л / -ла / -ло / -ли (or был / была)" } },
            { id: "b2", label: { es: "Presente", en: "Present" }, leadsTo: { es: "→ paso 3 con conjugación I / II спр.", en: "→ step 3 with I / II conjugation" } },
          ],
          validation: { es: "✓ En pasado, el verbo concuerda con el SUJETO en género y número: «я читал» (m) / «я читала» (f).", en: "✓ In the past, the verb agrees with the SUBJECT in gender and number: 'я читал' (m) / 'я читала' (f)." },
        },
        {
          id: "s3",
          num: 3,
          question: { es: "¿Hay movimiento? ¿Cómo y en qué dirección?", en: "Is there motion? How and which direction?" },
          guidance: { es: "Si describes un movimiento, elige el verbo por dos ejes: medio (a pie / vehículo) y direccionalidad (unidireccional ahora / multidireccional ida-y-vuelta o hábito).", en: "If you describe motion, pick the verb along two axes: means (on foot / vehicle) and directionality (unidirectional now / multidirectional round-trip or habit)." },
          branches: [
            { id: "b3", label: { es: "a pie, ahora", en: "on foot, now" }, leadsTo: { es: "→ идти (иду)", en: "→ идти (иду)" } },
            { id: "b4", label: { es: "en vehículo, ahora", en: "by vehicle, now" }, leadsTo: { es: "→ ехать (еду)", en: "→ ехать (еду)" } },
            { id: "b5", label: { es: "a pie, ida y vuelta / hábito", en: "on foot, round-trip / habit" }, leadsTo: { es: "→ ходить (хожу / ходил)", en: "→ ходить (хожу / ходил)" } },
            { id: "b6", label: { es: "en vehículo, ida y vuelta / hábito", en: "by vehicle, round-trip / habit" }, leadsTo: { es: "→ ездить (езжу / ездил)", en: "→ ездить (езжу / ездил)" } },
          ],
          validation: { es: "✓ Unidireccional (иду / еду) = trayecto en curso; multidireccional (хожу / езжу) = ida y vuelta o hábito.", en: "✓ Unidirectional (иду / еду) = trip underway; multidirectional (хожу / езжу) = round trip or habit." },
        },
        {
          id: "s4",
          num: 4,
          question: { es: "¿A dónde? (Куда?) — ¿dónde? (Где?)", en: "Where to? (Куда?) — where? (Где?)" },
          guidance: { es: "Si hay movimiento → Куда? + В / НА + acusativo (в школу, на концерт). Si es ubicación → Где? + В / НА + preposicional (в школе, на работе).", en: "If there's motion → Куда? + В / НА + accusative (в школу, на концерт). If it's location → Где? + В / НА + prepositional (в школе, на работе)." },
          validation: { es: "✓ m inanimado sin cambio; f -а → -у (школа → в школу). «дома» es adverbio fijo (sin caso).", en: "✓ inanimate m no change; f -а → -у (школа → в школу). 'дома' is a fixed adverb (no case)." },
        },
        {
          id: "s5",
          num: 5,
          question: { es: "¿Cuándo en el día?", en: "When in the day?" },
          guidance: { es: "Periodo: утром / днём / вечером / ночью (sin preposición). Hora exacta: в + número + часа (в два часа).", en: "Period: утром / днём / вечером / ночью (no preposition). Exact hour: в + number + часа (в два часа)." },
          validation: { es: "✓ 1 → час; 2-4 → часа; 5+ → часов. «в час» = a la una, «в два часа» = a las dos.", en: "✓ 1 → час; 2-4 → часа; 5+ → часов. 'в час' = at one, 'в два часа' = at two." },
        },
      ],
    },
    formulaBlock: {
      slots: [
        { role: "noun", label: { es: "Sujeto (nominativo)", en: "Subject (nominative)" } },
        { role: "verb", symbol: "+", label: { es: "Verbo de movimiento (pasado o presente)", en: "Motion verb (past or present)" } },
        { role: "noun", symbol: "+", label: { es: "Dirección (В / НА + acusativo)", en: "Direction (В / НА + accusative)" } },
      ],
      message: {
        es: "Cada pieza encaja: el sujeto va en nominativo, el verbo de movimiento se elige por medio (a pie / vehículo) y direccionalidad (unidireccional / multidireccional), y la meta va en acusativo de dirección (Куда?). En pasado, el verbo copia el género del sujeto: «я ходил» (hombre) / «я ходила» (mujer).",
        en: "Each piece fits: the subject is in the nominative, the motion verb is chosen by means (on foot / vehicle) and directionality (unidirectional / multidirectional), and the goal goes in the accusative of direction (Куда?). In the past, the verb copies the subject's gender: 'я ходил' (male) / 'я ходила' (female).",
      },
      example: [
        { role: "pron", ru: "Я", gloss: { es: "yo", en: "I" } },
        { role: "verb", ru: "ходил", gloss: { es: "fui (a pie, y volví)", en: "went (on foot, and back)" } },
        { role: "prep", ru: "в", gloss: { es: "en/a (prep.)", en: "in/to (prep.)" } },
        { role: "noun", ru: "школу", gloss: { es: "escuela (acus.)", en: "school (acc.)" } },
      ],
      exampleGloss: { es: "Yo fui a la escuela (a pie, ida y vuelta).", en: "I went to school (on foot, round trip)." },
    },
    buildChains: [
      {
        id: "bc-basic",
        title: { es: "Frase mínima: sujeto + verbo en pasado", en: "Minimal sentence: subject + past verb" },
        level: "basic",
        steps: [
          { ru: "Я", es: "Yo (sujeto, nominativo)", en: "I (subject, nominative)" },
          { ru: "работал", es: "trabajé — pasado, -л (m)", en: "worked — past, -л (m)" },
          { ru: "Я работал.", es: "Yo trabajé.", en: "I worked." },
        ],
        coloredExample: [
          { role: "pron", ru: "Я", gloss: { es: "yo", en: "I" } },
          { role: "verb", ru: "работал", gloss: { es: "trabajé", en: "worked" } },
        ],
        coloredExampleGloss: { es: "Yo trabajé.", en: "I worked." },
      },
      {
        id: "bc-medium",
        title: { es: "Movimiento multidireccional + dirección", en: "Multidirectional motion + direction" },
        level: "medium",
        steps: [
          { ru: "Я", es: "Yo (sujeto)", en: "I (subject)" },
          { ru: "ходил", es: "fui (a pie, ida y vuelta) — ходить en pasado", en: "went (on foot, round trip) — ходить in the past" },
          { ru: "в кино", es: "al cine — acusativo de dirección (кино, inanimado, sin cambio)", en: "to the cinema — accusative of direction (кино, inanimate, no change)" },
          { ru: "Я ходил в кино.", es: "Yo fui al cine (a pie, y volví).", en: "I went to the cinema (on foot, and came back)." },
        ],
        coloredExample: [
          { role: "pron", ru: "Я", gloss: { es: "yo", en: "I" } },
          { role: "verb", ru: "ходил", gloss: { es: "fui (-ид-)", en: "went" } },
          { role: "prep", ru: "в", gloss: { es: "en/a (prep.)", en: "in/to (prep.)" } },
          { role: "noun", ru: "кино", gloss: { es: "cine", en: "cinema" } },
        ],
        coloredExampleGloss: { es: "Yo fui al cine (a pie, y volví).", en: "I went to the cinema (on foot, and came back)." },
      },
      {
        id: "bc-advanced",
        title: { es: "Tiempo + movimiento + dirección + был + hogar", en: "Time + motion + direction + был + home" },
        level: "advanced",
        steps: [
          { ru: "Вчера я", es: "Ayer yo (sujeto + cuándo)", en: "Yesterday I (subject + when)" },
          { ru: "ходил", es: "fui (a pie, ida y vuelta) — ходить en pasado", en: "went (on foot, round trip) — ходить in the past" },
          { ru: "в школу", es: "a la escuela — acus. dir. (школа → школу, f -а → -у)", en: "to school — acc. dir. (школа → школу, f -а → -у)" },
          { ru: "а потом", es: "y luego — conector de secuencia", en: "and then — sequence connector" },
          { ru: "был", es: "estuve — БЫТЬ en pasado (m)", en: "was — БЫТЬ in the past (m)" },
          { ru: "дома", es: "en casa — adverbio fijo (sin В ni caso)", en: "at home — fixed adverb (no В, no case)" },
          { ru: "Вчера я ходил в школу, а потом был дома.", es: "Ayer fui a la escuela (a pie, y volví) y luego estuve en casa.", en: "Yesterday I went to school (on foot, and came back), and then I was at home." },
        ],
        coloredExample: [
          { role: "adv", ru: "Вчера", gloss: { es: "ayer", en: "yesterday" } },
          { role: "pron", ru: "я", gloss: { es: "yo", en: "I" } },
          { role: "verb", ru: "ходил", gloss: { es: "fui (-ид-)", en: "went" } },
          { role: "prep", ru: "в", gloss: { es: "en/a (prep.)", en: "in/to (prep.)" } },
          { role: "noun", ru: "школу", gloss: { es: "escuela (acus.)", en: "school (acc.)" } },
          { role: "connector", ru: "а", gloss: { es: "y/sino", en: "and/but" } },
          { role: "adv", ru: "потом", gloss: { es: "luego", en: "then" } },
          { role: "verb", ru: "был", gloss: { es: "estuve", en: "was" } },
          { role: "adv", ru: "дома", gloss: { es: "en casa", en: "at home" } },
        ],
        coloredExampleGloss: { es: "Ayer fui a la escuela y luego estuve en casa.", en: "Yesterday I went to school and then was at home." },
      },
      {
        id: "bc-expert",
        title: { es: "Mujer + vehículo + dirección + был + ubicación + hora", en: "Female + vehicle + direction + был + location + hour" },
        level: "advanced",
        steps: [
          { ru: "Моя сестра", es: "Mi hermana (sujeto, f)", en: "My sister (subject, f)" },
          { ru: "ездила", es: "fue (en vehículo, ida y vuelta) — ездить en pasado, f (-ла)", en: "went (by vehicle, round trip) — ездить in the past, f (-ла)" },
          { ru: "в Москву", es: "a Moscú — acus. dir. (Москва → Москву, f -а → -у)", en: "to Moscow — acc. dir. (Москва → Москву, f -а → -у)" },
          { ru: "и была", es: "y estuvo — БЫТЬ en pasado (f, была)", en: "and was — БЫТЬ in the past (f, была)" },
          { ru: "на концерте", es: "en el concierto — preposicional (ubicación, Где?)", en: "at the concert — prepositional (location, Где?)" },
          { ru: "в два часа", es: "a las dos — hora exacta (в + número + часа)", en: "at two — exact hour (в + number + часа)" },
          { ru: "Моя сестра ездила в Москву и была на концерте в два часа.", es: "Mi hermana fue a Moscú (en vehículo, y volvió) y estuvo en el concierto a las dos.", en: "My sister went to Moscow (by vehicle, and came back) and was at the concert at two o'clock." },
        ],
        coloredExample: [
          { role: "pron", ru: "Моя", gloss: { es: "mi (f)", en: "my (f)" } },
          { role: "noun", ru: "сестра", gloss: { es: "hermana (nom.)", en: "sister (nom.)" } },
          { role: "verb", ru: "ездила", gloss: { es: "fue (en vehículo)", en: "went (by vehicle)" } },
          { role: "prep", ru: "в", gloss: { es: "en/a (prep.)", en: "in/to (prep.)" } },
          { role: "noun", ru: "Москву", gloss: { es: "Moscú (acus.)", en: "Moscow (acc.)" } },
          { role: "connector", ru: "и", gloss: { es: "y", en: "and" } },
          { role: "verb", ru: "была", gloss: { es: "estuvo/fue (f)", en: "was (f)" } },
          { role: "prep", ru: "на", gloss: { es: "en/sobre (prep.)", en: "on/at (prep.)" } },
          { role: "noun", ru: "концерте", gloss: { es: "concierto (prep.)", en: "concert (prep.)" } },
          { role: "prep", ru: "в", gloss: { es: "en/a (prep.)", en: "in/to (prep.)" } },
          { role: "num", ru: "два", gloss: { es: "dos", en: "two" } },
          { role: "noun", ru: "часа", gloss: { es: "horas (gen.sg)", en: "hours (gen.sg)" } },
        ],
        coloredExampleGloss: { es: "Mi hermana fue a Moscú y estuvo en el concierto a las dos.", en: "My sister went to Moscow and was at the concert at two." },
      },
    ],
  },

  // ---------- 4. EJERCICIOS TEMÁTICOS ----------
  exercises: {
    themes: [
      /* __L9_EX__ */
      {
        id: "l9-ex-past",
        title: { es: "Pasado: был / была y verbos en -л", en: "Past: был / была and -л verbs" },
        desc: { es: "Concuerda el pasado con el género y número del sujeto.", en: "Agree the past with the subject's gender and number." },
        items: [
          {
            kind: "choice",
            id: "l9-p1",
            context: { es: "она, быть", en: "она, быть" },
            sentenceRu: "Она ___ в театре.",
            sentence: { es: "Ella ___ en el teatro.", en: "She ___ at the theatre." },
            options: ["была", "был", "было", "были"],
            answer: "была",
            explanation: { es: "«быть» en pasado concuerda с она (femenino) → была.", en: "'быть' in the past agrees with она (feminine) → была." },
          },
          {
            kind: "choice",
            id: "l9-p2",
            context: { es: "мы, быть", en: "мы, быть" },
            sentenceRu: "Мы ___ дома.",
            sentence: { es: "Nosotros ___ en casa.", en: "We ___ at home." },
            options: ["были", "был", "была", "было"],
            answer: "были",
            explanation: { es: "«мы» → plural → были.", en: "'мы' → plural → были." },
          },
          {
            kind: "fill",
            id: "l9-p3",
            ruTemplate: "Он ___ книгу. (читать)",
            answer: "читал",
            hint: { es: "Pasado, sujeto él (masculino) → -л.", en: "Past, subject he (masculine) → -л." },
            options: ["читал", "читала", "читает", "читали"],
          },
          {
            kind: "error",
            id: "l9-p4",
            sentenceRu: "Она читал журнал.",
            errorWord: "читал",
            fixWord: "читала",
            explanation: { es: "«она» (femenino) → pasado en -ла: «читала», no «читал».", en: "'она' (feminine) → past in -ла: 'читала', not 'читал'." },
          },
          {
            kind: "translate",
            id: "l9-p5",
            es: "Ayer yo trabajé (hombre).",
            answer: "Вчера я работал.",
            accept: ["Вчера я работал", "Я работал вчера"],
            hint: { es: "Pasado, -л (hombre); «ayer» = вчера.", en: "Past, -л (male); 'yesterday' = вчера." },
          },
          {
            kind: "qa",
            id: "l9-p6",
            qRu: "Что ты делал вчера?",
            aRu: "Я читал книгу.",
            qGloss: { es: "¿Qué hiciste ayer?", en: "What did you do yesterday?" },
            aGloss: { es: "Leí un libro.", en: "I read a book." },
          },
        ],
      },
      {
        id: "l9-ex-motion",
        title: { es: "Verbos de movimiento: идти / ехать / ходить / ездить", en: "Motion verbs: идти / ехать / ходить / ездить" },
        desc: { es: "Elige el verbo según el medio (a pie / vehículo) y la direccionalidad (ahora / ida-y-vuelta).", en: "Pick the verb by means (on foot / vehicle) and directionality (now / round-trip)." },
        items: [
          {
            kind: "choice",
            id: "l9-m1",
            context: { es: "a pie, ahora", en: "on foot, now" },
            sentenceRu: "Я ___ в школу.",
            sentence: { es: "Yo ___ a la escuela (a pie, ahora).", en: "I ___ to school (on foot, now)." },
            options: ["иду", "еду", "хожу", "езжу"],
            answer: "иду",
            explanation: { es: "A pie + en curso → идти → иду.", en: "On foot + underway → идти → иду." },
          },
          {
            kind: "choice",
            id: "l9-m2",
            context: { es: "en tren, ahora", en: "by train, now" },
            sentenceRu: "Мы ___ в Москву.",
            sentence: { es: "Nosotros ___ a Moscú (en tren, ahora).", en: "We ___ to Moscow (by train, now)." },
            options: ["едем", "идём", "ездим", "ходим"],
            answer: "едем",
            explanation: { es: "En vehículo + en curso → ехать → едем.", en: "By vehicle + underway → ехать → едем." },
          },
          {
            kind: "choice",
            id: "l9-m3",
            context: { es: "a pie, ida y vuelta, pasado", en: "on foot, round trip, past" },
            sentenceRu: "Вчера я ___ в кино.",
            sentence: { es: "Ayer yo ___ al cine (a pie, y volví).", en: "Yesterday I ___ to the cinema (on foot, and came back)." },
            options: ["ходил", "ездил", "шёл", "ехал"],
            answer: "ходил",
            explanation: { es: "A pie + ida y vuelta → ходить → ходил.", en: "On foot + round trip → ходить → ходил." },
          },
          {
            kind: "fill",
            id: "l9-m4",
            ruTemplate: "Она ___ в Петербург. (ездить, pasado)",
            answer: "ездила",
            hint: { es: "En vehículo + ida y vuelta + femenino → -ла.", en: "By vehicle + round trip + feminine → -ла." },
            options: ["ездила", "ехала", "ходила", "шла"],
          },
          {
            kind: "error",
            id: "l9-m5",
            sentenceRu: "Мы часто идём в парк.",
            errorWord: "идём",
            fixWord: "ходим",
            explanation: { es: "«часто» (a menudo) = hábito → multidireccional a pie → ходим, no «идём».", en: "'часто' (often) = habit → multidirectional on foot → ходим, not 'идём'." },
          },
          {
            kind: "translate",
            id: "l9-m6",
            es: "Ella fue a San Petersburgo (en tren, y volvió).",
            answer: "Она ездила в Петербург.",
            accept: ["Она ездила в Петербург"],
            hint: { es: "En vehículo + ida y vuelta → ездить, femenino → -ла.", en: "By vehicle + round trip → ездить, feminine → -ла." },
          },
        ],
      },
      {
        id: "l9-ex-dir",
        title: { es: "Acusativo de dirección: В / НА + acusativo", en: "Accusative of direction: В / НА + accusative" },
        desc: { es: "Distingue Куда? (acusativo) de Где? (preposicional).", en: "Tell Куда? (accusative) from Где? (prepositional)." },
        items: [
          {
            kind: "choice",
            id: "l9-d1",
            context: { es: "Куда?, школа", en: "Куда?, школа" },
            sentenceRu: "Я иду ___.",
            sentence: { es: "Voy ___ (a la escuela).", en: "I'm going ___ (to school)." },
            options: ["в школу", "в школе", "на школу", "на школе"],
            answer: "в школу",
            explanation: { es: "Dirección (Куда?) + femenino -а → -у: в школу.", en: "Direction (Куда?) + feminine -а → -у: в школу." },
          },
          {
            kind: "choice",
            id: "l9-d2",
            context: { es: "Где?, школа", en: "Где?, школа" },
            sentenceRu: "Я был ___.",
            sentence: { es: "Estuve ___ (en la escuela).", en: "I was ___ (at school)." },
            options: ["в школе", "в школу", "на школе", "на школу"],
            answer: "в школе",
            explanation: { es: "Ubicación (Где?) → preposicional: в школе.", en: "Location (Где?) → prepositional: в школе." },
          },
          {
            kind: "choice",
            id: "l9-d3",
            context: { es: "Куда?, концерт", en: "Куда?, концерт" },
            sentenceRu: "Мы едем ___.",
            sentence: { es: "Vamos ___ (al concierto).", en: "We're going ___ (to the concert)." },
            options: ["на концерт", "в концерт", "на концерте", "в концерте"],
            answer: "на концерт",
            explanation: { es: "Evento → НА + acusativo: на концерт.", en: "Event → НА + accusative: на концерт." },
          },
          {
            kind: "fill",
            id: "l9-d4",
            ruTemplate: "Она идёт ___ (выставка, Куда?).",
            answer: "на выставку",
            hint: { es: "Evento + femenino -а → -у.", en: "Event + feminine -а → -у." },
            options: ["на выставку", "на выставке", "в выставку", "в выставке"],
          },
          {
            kind: "error",
            id: "l9-d5",
            sentenceRu: "Вчера мы были в театр.",
            errorWord: "в театр",
            fixWord: "в театре",
            explanation: { es: "«были» (estuvimos) → ubicación (Где?) → preposicional: в театре, no «в театр».", en: "'были' (were) → location (Где?) → prepositional: в театре, not 'в театр'." },
          },
          {
            kind: "order",
            id: "l9-d6",
            words: ["Я", "иду", "в", "школу"],
            sentence: { es: "Yo voy a la escuela.", en: "I'm going to school." },
          },
        ],
      },
      {
        id: "l9-ex-time",
        title: { es: "Tiempos del día y la hora", en: "Times of day and the hour" },
        desc: { es: "Periodos (утром / вечером) y hora exacta (в два часа).", en: "Periods (утром / вечером) and exact hour (в два часа)." },
        items: [
          {
            kind: "choice",
            id: "l9-t1",
            context: { es: "por la mañana", en: "in the morning" },
            sentenceRu: "___ я работал.",
            sentence: { es: "___ trabajé.", en: "___ I worked." },
            options: ["Утром", "Вечером", "Ночью", "Днём"],
            answer: "Утром",
            explanation: { es: "«por la mañana» → утром.", en: "'in the morning' → утром." },
          },
          {
            kind: "choice",
            id: "l9-t2",
            context: { es: "por la tarde", en: "in the evening" },
            sentenceRu: "___ мы гуляли.",
            sentence: { es: "___ paseamos.", en: "___ we walked." },
            options: ["Вечером", "Утром", "Днём", "Ночью"],
            answer: "Вечером",
            explanation: { es: "«por la tarde» → вечером.", en: "'in the evening' → вечером." },
          },
          {
            kind: "fill",
            id: "l9-t3",
            ruTemplate: "Я был там ___ (a las dos).",
            answer: "в два часа",
            hint: { es: "Hora exacta → В + número + часа.", en: "Exact hour → В + number + часа." },
            options: ["в два часа", "в час", "два часа", "в два"],
          },
          {
            kind: "fill",
            id: "l9-t4",
            ruTemplate: "Я был там ___ (a la una).",
            answer: "в час",
            hint: { es: "Tras 1 → час (no «часа»).", en: "After 1 → час (not 'часа')." },
            options: ["в час", "в часа", "в один час", "час"],
          },
          {
            kind: "error",
            id: "l9-t5",
            sentenceRu: "Я был там в два час.",
            errorWord: "час",
            fixWord: "часа",
            explanation: { es: "Tras 2-4 → часа: «в два часа», no «в два час».", en: "After 2-4 → часа: 'в два часа', not 'в два час'." },
          },
          {
            kind: "translate",
            id: "l9-t6",
            es: "Por la noche leí un libro.",
            answer: "Ночью я читал книгу.",
            accept: ["Ночью я читал книгу", "Я читал книгу ночью"],
            hint: { es: "«por la noche» = ночью; pasado -л (hombre).", en: "'at night' = ночью; past -л (male)." },
          },
        ],
      },
      {
        id: "l9-ex-where",
        title: { es: "«Где ты был?»: pasado de БЫТЬ + lugar", en: "'Где ты был?': past of БЫТЬ + place" },
        desc: { es: "Combina был / была con un lugar en preposicional.", en: "Combine был / была with a place in the prepositional." },
        items: [
          {
            kind: "choice",
            id: "l9-w1",
            context: { es: "hombre", en: "male" },
            sentenceRu: "Где ты ___?",
            sentence: { es: "¿Dónde ___?", en: "Where ___?" },
            options: ["был", "была", "было", "были"],
            answer: "был",
            explanation: { es: "Hombre → был.", en: "Male → был." },
          },
          {
            kind: "choice",
            id: "l9-w2",
            context: { es: "mujer", en: "female" },
            sentenceRu: "Где ты ___?",
            sentence: { es: "¿Dónde ___?", en: "Where ___?" },
            options: ["была", "был", "было", "были"],
            answer: "была",
            explanation: { es: "Mujer → была.", en: "Female → была." },
          },
          {
            kind: "choice",
            id: "l9-w3",
            context: { es: "en la escuela", en: "at school" },
            sentenceRu: "Я был ___.",
            sentence: { es: "Estuve ___ (en la escuela).", en: "I was ___ (at school)." },
            options: ["в школе", "в школу", "на школе", "на школу"],
            answer: "в школе",
            explanation: { es: "«был» → ubicación (Где?) → preposicional: в школе.", en: "'был' → location (Где?) → prepositional: в школе." },
          },
          {
            kind: "fill",
            id: "l9-w4",
            ruTemplate: "Мы ___ дома. (быть)",
            answer: "были",
            hint: { es: "«мы» → plural → были.", en: "'мы' → plural → были." },
            options: ["были", "был", "была", "было"],
          },
          {
            kind: "error",
            id: "l9-w5",
            sentenceRu: "Где она был?",
            errorWord: "был",
            fixWord: "была",
            explanation: { es: "«она» (femenino) → была, no «был».", en: "'она' (feminine) → была, not 'был'." },
          },
          {
            kind: "translate",
            id: "l9-w6",
            es: "¿Dónde estuviste (mujer)? — Estuve en el trabajo.",
            answer: "Где ты была? — Я была на работе.",
            accept: ["Где ты была? — Я была на работе", "Где ты была? Я была на работе"],
            hint: { es: "Mujer → была en pregunta y respuesta; «en el trabajo» = на работе.", en: "Female → была in question and answer; 'at work' = на работе." },
          },
        ],
      },
      {
        id: "l9-ex-prod",
        title: { es: "Producción: pasado + movimiento + dirección + tiempo", en: "Production: past + motion + direction + time" },
        desc: { es: "Frases multi-pieza que combinan todo el урок.", en: "Multi-piece sentences combining the whole lesson." },
        items: [
          {
            kind: "translate",
            id: "l9-x1",
            es: "Ayer fui al cine (a pie, y volví) y vi una película.",
            answer: "Вчера я ходил в кино и смотрел фильм.",
            accept: ["Вчера я ходил в кино и смотрел фильм", "Я ходил в кино вчера и смотрел фильм"],
            hint: { es: "A pie + ida y vuelta → ходил; «vi» = смотрел (pasado, masculino).", en: "On foot + round trip → ходил; 'saw' = смотрел (past, masculine)." },
          },
          {
            kind: "translate",
            id: "l9-x2",
            es: "Mi hermana fue a Moscú (en tren, y volvió).",
            answer: "Моя сестра ездила в Москву.",
            accept: ["Моя сестра ездила в Москву", "Сестра ездила в Москву"],
            hint: { es: "En vehículo + ida y vuelta → ездила (femenino); Москва → Москву (acusativo).", en: "By vehicle + round trip → ездила (feminine); Москва → Москву (accusative)." },
          },
          {
            kind: "order",
            id: "l9-x3",
            words: ["Мы", "были", "в", "музее", "в", "два", "часа"],
            sentence: { es: "Estuvimos en el museo a las dos.", en: "We were at the museum at two." },
          },
          {
            kind: "error",
            id: "l9-x4",
            sentenceRu: "Я еду в Москву вчера.",
            errorWord: "еду",
            fixWord: "ездил",
            explanation: { es: "«вчера» = pasado; en vehículo + ida y vuelta → ездил, no «еду» (presente).", en: "'вчера' = past; by vehicle + round trip → ездил, not 'еду' (present)." },
          },
          {
            kind: "translate",
            id: "l9-x5",
            es: "Estuvimos en el museo a las dos.",
            answer: "Мы были в музее в два часа.",
            accept: ["Мы были в музее в два часа", "В два часа мы были в музее"],
            hint: { es: "«были» + ubicación (в музее, preposicional) + hora (в два часа).", en: "'были' + location (в музее, prepositional) + hour (в два часа)." },
          },
          {
            kind: "qa",
            id: "l9-x6",
            qRu: "Куда ты ходил вчера?",
            aRu: "Я ходил в кино.",
            qGloss: { es: "¿A dónde fuiste ayer (a pie, y volviste)?", en: "Where did you go yesterday (on foot, and back)?" },
            aGloss: { es: "Fui al cine.", en: "I went to the cinema." },
          },
        ],
      },
    ],
  },

  // ---------- 5. TEST DEL УРОК (35 preguntas, solo escritura) ----------
  lessonTest: {
    title: { es: "Test — Урок 9: el pasado y el movimiento", en: "Test — Lesson 9: the past and motion" },
    desc: {
      es: "35 preguntas de respuesta libre, ordenadas de fácil a difícil. Al final recibes un diagnóstico con las áreas a reforzar.",
      en: "35 free-answer questions, ordered easy to hard. At the end you get a diagnosis with the areas to reinforce.",
    },
    questions: [
      // --- FÁCIL (1-12): formas aisladas ---
      { id: "l9-q1", difficulty: "easy", category: "past", prompt: { es: "Pasado de «быть» (я, hombre).", en: "Past of 'быть' (я, male)." }, answer: "был" },
      { id: "l9-q2", difficulty: "easy", category: "past", prompt: { es: "Pasado de «быть» (она).", en: "Past of 'быть' (она)." }, answer: "была" },
      { id: "l9-q3", difficulty: "easy", category: "past", prompt: { es: "Pasado de «быть» (они).", en: "Past of 'быть' (они)." }, answer: "были" },
      { id: "l9-q4", difficulty: "easy", category: "past", prompt: { es: "Pasado de «читать» (он).", en: "Past of 'читать' (он)." }, answer: "читал" },
      { id: "l9-q5", difficulty: "easy", category: "past", prompt: { es: "Pasado de «читать» (она).", en: "Past of 'читать' (она)." }, answer: "читала" },
      { id: "l9-q6", difficulty: "easy", category: "motion", prompt: { es: "Presente de «идти» (я).", en: "Present of 'идти' (я)." }, answer: "иду" },
      { id: "l9-q7", difficulty: "easy", category: "motion", prompt: { es: "Presente de «ехать» (мы).", en: "Present of 'ехать' (мы)." }, answer: "едем" },
      { id: "l9-q8", difficulty: "easy", category: "motion", prompt: { es: "Pasado de «ходить» (я, a pie, ida y vuelta).", en: "Past of 'ходить' (я, on foot, round trip)." }, answer: "ходил" },
      { id: "l9-q9", difficulty: "easy", category: "motion", prompt: { es: "Pasado de «ездить» (она).", en: "Past of 'ездить' (она)." }, answer: "ездила" },
      { id: "l9-q10", difficulty: "easy", category: "dir", prompt: { es: "Acusativo de dirección: «a la escuela» (школа).", en: "Accusative of direction: 'to school' (школа)." }, answer: "в школу" },
      { id: "l9-q11", difficulty: "easy", category: "time", prompt: { es: "«por la mañana».", en: "'in the morning'." }, answer: "утром" },
      { id: "l9-q12", difficulty: "easy", category: "time", prompt: { es: "«a las dos».", en: "'at two'." }, answer: "в два часа" },
      // --- MEDIO (13-26): frases con un hueco ---
      { id: "l9-q13", difficulty: "medium", category: "past", prompt: { es: "Completa: «Она ___ в кино.» (быть)", en: "Fill in: 'Она ___ в кино.' (быть)" }, answer: "была" },
      { id: "l9-q14", difficulty: "medium", category: "past", prompt: { es: "Completa: «Мы ___ книгу.» (читать)", en: "Fill in: 'Мы ___ книгу.' (читать)" }, answer: "читали" },
      { id: "l9-q15", difficulty: "medium", category: "past", prompt: { es: "Completa: «Вчера я ___.» (работать, hombre)", en: "Fill in: 'Вчера я ___.' (работать, male)" }, answer: "работал", trap: { es: "Pasado -л (hombre); «вчера» = ayer.", en: "Past -л (male); 'вчера' = yesterday." } },
      { id: "l9-q16", difficulty: "medium", category: "past", prompt: { es: "Traduce: «Ella leyó un libro.»", en: "Translate: 'She read a book.'" }, answer: "Она читала книгу.", accept: ["Она читала книгу"] },
      { id: "l9-q17", difficulty: "medium", category: "motion", prompt: { es: "Completa: «Я ___ в школу.» (a pie, ahora)", en: "Fill in: 'Я ___ в школу.' (on foot, now)" }, answer: "иду" },
      { id: "l9-q18", difficulty: "medium", category: "motion", prompt: { es: "Completa: «Вчера я ___ в кино.» (a pie, y volví)", en: "Fill in: 'Вчера я ___ в кино.' (on foot, and came back)" }, answer: "ходил", trap: { es: "A pie + ida y vuelta → ходил, no «шёл» (solo la ida).", en: "On foot + round trip → ходил, not 'шёл' (only the trip there)." } },
      { id: "l9-q19", difficulty: "medium", category: "motion", prompt: { es: "Completa: «Он ___ на работу.» (en coche, ahora)", en: "Fill in: 'Он ___ на работу.' (by car, now)" }, answer: "едет" },
      { id: "l9-q20", difficulty: "medium", category: "motion", prompt: { es: "Traduce: «Ella fue a Petersburgo (en tren, y volvió).»", en: "Translate: 'She went to Saint Petersburg (by train, and came back).'" }, answer: "Она ездила в Петербург.", accept: ["Она ездила в Петербург"] },
      { id: "l9-q21", difficulty: "medium", category: "dir", prompt: { es: "Completa (Куда?, школа): «Я иду ___»", en: "Fill in (Куда?, школа): 'Я иду ___'" }, answer: "в школу" },
      { id: "l9-q22", difficulty: "medium", category: "dir", prompt: { es: "Completa (Где?, школа): «Я был ___»", en: "Fill in (Где?, школа): 'Я был ___'" }, answer: "в школе", trap: { es: "«был» → ubicación → preposicional: в школе, no «в школу».", en: "'был' → location → prepositional: в школе, not 'в школу'." } },
      { id: "l9-q23", difficulty: "medium", category: "dir", prompt: { es: "Completa (Куда?, концерт): «Мы едем ___»", en: "Fill in (Куда?, концерт): 'Мы едем ___'" }, answer: "на концерт" },
      { id: "l9-q24", difficulty: "medium", category: "time", prompt: { es: "Completa: «___ мы гуляли.» (por la tarde)", en: "Fill in: '___ мы гуляли.' (in the evening)" }, answer: "Вечером" },
      { id: "l9-q25", difficulty: "medium", category: "time", prompt: { es: "Completa: «Я был там ___» (a la una)", en: "Fill in: 'Я был там ___' (at one)" }, answer: "в час", trap: { es: "Tras 1 → час (no «часа»): в час.", en: "After 1 → час (not 'часа'): в час." } },
      { id: "l9-q26", difficulty: "medium", category: "where", prompt: { es: "Completa (mujer): «Где ты ___?»", en: "Fill in (female): 'Где ты ___?'" }, answer: "была" },
      // --- DIFÍCIL (27-35): frases multi-pieza (pasado + movimiento + dirección + tiempo) ---
      { id: "l9-q27", difficulty: "hard", category: "past", prompt: { es: "Traduce: «Ayer yo trabajé y leí un libro.» (hombre)", en: "Translate: 'Yesterday I worked and read a book.' (male)" }, answer: "Вчера я работал и читал книгу.", accept: ["Вчера я работал и читал книгу", "Я работал вчера и читал книгу"], trap: { es: "Pasado -л (masculino) para ambos verbos: работал, читал; «книгу» acusativo (femenino -а → -у).", en: "Past -л (masculine) for both verbs: работал, читал; 'книгу' accusative (feminine -а → -у)." } },
      { id: "l9-q28", difficulty: "hard", category: "motion", prompt: { es: "Traduce: «Ayer fui al cine (a pie, y volví) y vi una película.»", en: "Translate: 'Yesterday I went to the cinema (on foot, and came back) and saw a film.'" }, answer: "Вчера я ходил в кино и смотрел фильм.", accept: ["Вчера я ходил в кино и смотрел фильм", "Я ходил в кино вчера и смотрел фильм"], trap: { es: "A pie + ida y vuelta → ходил (no «шёл»); «vi» = смотрел (pasado, masculino).", en: "On foot + round trip → ходил (not 'шёл'); 'saw' = смотрел (past, masculine)." } },
      { id: "l9-q29", difficulty: "hard", category: "motion", prompt: { es: "Traduce: «Mi hermana fue a Moscú (en tren, y volvió).»", en: "Translate: 'My sister went to Moscow (by train, and came back).'" }, answer: "Моя сестра ездила в Москву.", accept: ["Моя сестра ездила в Москву", "Сестра ездила в Москву"], trap: { es: "En vehículo + ida y vuelta → ездила (femenino, -ла); Москва → Москву (acusativo, femenino -а → -у).", en: "By vehicle + round trip → ездила (feminine, -ла); Москва → Москву (accusative, feminine -а → -у)." } },
      { id: "l9-q30", difficulty: "hard", category: "dir", prompt: { es: "Traduce: «Voy a la escuela y él va al concierto.»", en: "Translate: 'I'm going to school and he's going to the concert.'" }, answer: "Я иду в школу, а он идёт на концерт.", accept: ["Я иду в школу, а он идёт на концерт", "Я иду в школу, и он идёт на концерт"], trap: { es: "Ambos a pie y en curso → иду / идёт; escuela → в школу (acusativo femenino); concierto → на концерт (acusativo: evento).", en: "Both on foot and underway → иду / идёт; school → в школу (accusative feminine); concert → на концерт (accusative event)." } },
      { id: "l9-q31", difficulty: "hard", category: "dir", prompt: { es: "Traduce: «Estuvimos en el museo y luego en el teatro.»", en: "Translate: 'We were at the museum and then at the theatre.'" }, answer: "Мы были в музее, а потом в театре.", accept: ["Мы были в музее, а потом в театре", "Мы были в музее и в театре"], trap: { es: "«были» → ubicación → preposicional: в музее, в театре (no acusativo).", en: "'были' → location → prepositional: в музее, в театре (not accusative)." } },
      { id: "l9-q32", difficulty: "hard", category: "time", prompt: { es: "Traduce: «Por la mañana trabajé, por la tarde paseé.» (hombre)", en: "Translate: 'In the morning I worked, in the evening I walked.' (male)" }, answer: "Утром я работал, а вечером гулял.", accept: ["Утром я работал, а вечером гулял", "Утром работал, а вечером гулял"], trap: { es: "Periodos sin preposición: утром / вечером; pasado -л (masculino): работал, гулял.", en: "Periods without preposition: утром / вечером; past -л (masculine): работал, гулял." } },
      { id: "l9-q33", difficulty: "hard", category: "where", prompt: { es: "Traduce: «¿Dónde estuviste (mujer)? — Estuve en el trabajo a las dos.»", en: "Translate: 'Where were you (female)? — I was at work at two.'" }, answer: "Где ты была? — Я была на работе в два часа.", accept: ["Где ты была? — Я была на работе в два часа", "Где ты была? Я была на работе в два часа"], trap: { es: "Mujer → была en pregunta y respuesta; «en el trabajo» = на работе (preposicional); «a las dos» = в два часа.", en: "Female → была in question and answer; 'at work' = на работе (prepositional); 'at two' = в два часа." } },
      { id: "l9-q34", difficulty: "hard", category: "order", prompt: { es: "Ordena las palabras y escribe la frase:", en: "Order the words and write the sentence:" }, answer: "Вчера я ходил в школу, а потом был дома.", accept: ["Вчера я ходил в школу, а потом был дома", "Вчера я ходил в школу а потом был дома", "Я вчера ходил в школу, а потом был дома"], words: ["Вчера", "я", "ходил", "в", "школу", "а", "потом", "был", "дома"], trap: { es: "Tiempo + sujeto + movimiento (ходил в школу) + conector (а потом) + был + дома.", en: "Time + subject + motion (ходил в школу) + connector (а потом) + был + дома." } },
      { id: "l9-q35", difficulty: "hard", category: "past", prompt: { es: "Traduce: «Mi amigo y yo estuvimos en Petersburgo y vimos un concierto.»", en: "Translate: 'My friend and I were in Saint Petersburg and saw a concert.'" }, answer: "Мы с другом были в Петербурге и смотрели концерт.", accept: ["Мы с другом были в Петербурге и смотрели концерт"], trap: { es: "«Mi amigo y yo» = Мы с другом; «были» (plur.); «в Петербурге» (preposicional); «смотрели концерт» (pasado plur., acusativo masculino inanimado sin cambio).", en: "'My friend and I' = Мы с другом; 'были' (plural); 'в Петербурге' (prepositional); 'смотрели концерт' (past plural, inanimate masculine accusative no change)." } },
    ],
  },
};
