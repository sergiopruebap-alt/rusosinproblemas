import type { DorogaModule } from "./doroga1-grammar";

// ============================================================
//  FASE II · УРОК 10 — «Как вы ездите? С кем? Чем?»
//  PDF: «Дорога в Россию 1», Урок 10.
//  Грамматический материал del урок:
//    • Творительный падеж (caso instrumental): preguntas Кем? / Чем? /
//      С кем? / С чем? Marca el medio, el instrumento, la compañía y el
//      predicado nominal. Declinación -ом / -ой / -ем / -ей (pl. -ами / -ями)
//      y regla de sibilantes (ж/ч/ш/щ/ц → -ем/-ей sin acento).
//    • Транспорт: НА + instrumental (на чём? как ездить) — на автобусе,
//      на метро, на трамвае, на троллейбусе, на машине, на поезде, на такси.
//      Continúa el парадигма de movimiento del Урок 9 (ездить на чём).
//    • Компания: С + instrumental (с кем?) — с другом, с сестрой, с семьёй;
//      pronombres: со мной, с тобой, с ним, с ней, с нами, с вами, с ними.
//    • Предикат con БЫТЬ en pasado: был студентом / была студенткой
//      (instrumental tras был / была — «era / fue»).
//    • Профессия con РАБОТАТЬ: работает врачом, работает учителем
//      («trabaja como»).
//  Mismo nivel y estructura que L7 / L8 / L9 (5 subCards, 4 fórmulas,
//  síntesis con algoritmo + formulaBlock + 4 buildChains, 6 temas
//  de ejercicios mixtos y lessonTest de 35 preguntas).
//  NOTA: el catálogo del МГУ (catalogue.irlc.msu.ru) confirma la
//  existencia del «урок 10» con tarjetas léxicas, pero no detalla el
//  temario gramatical. La elección del caso instrumental como eje de
//  Урок 10 se fundamenta en la continuidad pedagógica con Урок 9
//  (ездить → «на чём?», был → «с кем?» / «был кем?») y en que la
//  sección de Teoría ya contiene el caso «instrumental» completo.
// ============================================================

export const L10_MODULE: DorogaModule = {
  id: "l10",
  book: 1,
  lesson: 10,
  fase: "II",
  urokTitleRu: "Как вы ездите? С кем? Чем?",
  urokTitleEs: "¿Cómo viaja? ¿Con quién? ¿Con qué?",
  skill: {
    es: "Formar el caso instrumental (творительный падеж): medio y transporte (на автобусе, на метро).\nExpresar compañía: с другом, с сестрой.\nExpresar profesión o estado en pasado: был студентом, работает врачом.\nDeclinar sustantivos y adjetivos (-ом/-ой/-ем/-ей) con la regla de sibilantes.",
    en: "Form the instrumental case (творительный падеж): means and transport (на автобусе, на метро).\nExpress company: с другом, с сестрой.\nExpress profession or past state: был студентом, работает врачом.\nDecline nouns and adjectives (-ом/-ой/-ем/-ей) with the sibilant rule.",
  },
  requires: ["l7", "l8", "l9"], // conectores (L7), conjugación/acusativo (L8), pasado/movimiento (L9)

  // ---------- 1. SUB-TARJETAS DE GRAMÁTICA PURA ----------
  subCards: [
    /* __L10_SUBCARDS__ */
    // ---- 1.1 Творительный падеж: declinación (-ом / -ой / -ем / -ей) ----
    {
      id: "l10-instr",
      ruleStructured: {
        lead: { es: "El instrumental responde Кем? / Чем? / С кем? / С чем?: marca el medio, el instrumento, la compañía y el predicado nominal. Se forma con -ом / -ой / -ем / -ей (plural -ами / -ями).", en: "The instrumental answers Кем? / Чем? / С кем? / С чем?: it marks means, instrument, company and the nominal predicate. It is formed with -ом / -ой / -ем / -ей (plural -ами / -ями)." },
        points: [
          { tag: { es: "preguntas", en: "questions" }, text: { es: "Кем? (¿con quién / como qué?) · Чем? (¿con qué?) · С кем? (con «с») · С чем?", en: "Кем? (with whom / as what?) · Чем? (with what?) · С кем? (with 'с') · С чем?" } },
          { tag: { es: "m (cons.)", en: "m (cons.)" }, text: { es: "-ом / pl. -ами: студент → студентом / студентами", en: "-ом / pl. -ами: студент → студентом / студентами" } },
          { tag: { es: "f (-а)", en: "f (-а)" }, text: { es: "-ой / pl. -ами: книга → книгой / книгами", en: "-ой / pl. -ами: книга → книгой / книгами" } },
          { tag: { es: "m (-й / -ь)", en: "m (-й / -ь)" }, text: { es: "-ем (-ём) / pl. -ями: музей → музеем; словарь → словарём", en: "-ем (-ём) / pl. -ями: музей → музеем; словарь → словарём" } },
          { tag: { es: "f (-я / -ь)", en: "f (-я / -ь)" }, text: { es: "-ей / -ью, pl. -ями: неделя → неделей; тетрадь → тетрадью", en: "-ей / -ью, pl. -ями: неделя → неделей; тетрадь → тетрадью" } },
          { tag: { es: "sibilantes", en: "sibilants" }, text: { es: "tras ж/ч/ш/щ/ц SIN acento → -ем/-ей: товарищ → товарищем, задача → задачей; CON acento → -ом/-ой: врач → врачом, свеча → свечой", en: "after ж/ч/ш/щ/ц UNSTRESSED → -ем/-ей: товарищ → товарищем, задача → задачей; STRESSED → -ом/-ой: врач → врачом, свеча → свечой" } },
          { tag: { es: "adjetivos", en: "adjectives" }, text: { es: "-ым/-им (m), -ой/-ей (f), -ыми/-ими (pl): новым другом, новой подругой, с новыми студентами", en: "-ым/-им (m), -ой/-ей (f), -ыми/-ими (pl): новым другом, новой подругой, с новыми студентами" } },
        ],
      },
      title: {
        es: "Творительный падеж: declinación (-ом / -ой / -ем / -ей)",
        en: "Instrumental case: declension (-ом / -ой / -ем / -ей)",
      },
      rule: {
        es: "El caso instrumental (творительный падеж) responde a Кем? (¿con quién / como qué?), Чем? (¿con qué?), С кем? / С чем? (con la preposición «с»). Se forma añadiendo al tema del sustantivo: masculino en consonante → -ом (студент → студентом), -й / -ь → -ем / -ём (музей → музеем, словарь → словарём); femenino -а → -ой (книга → книгой), -я → -ей (неделя → неделей), -ь → -ью (тетрадь → тетрадью); neutro -о → -ом, -е → -ем. El plural toma -ами (duro) o -ями (blando). La regla de sibilantes: tras ж, ч, ш, щ, ц, si la terminación no lleva acento, -ом/-ой se vuelven -ем/-ей (товарищ → товарищем); si lo lleva, se mantienen (врач → врачом). Los adjetivos usan -ым/-им (m), -ой/-ей (f), -ыми/-ими (pl.).",
        en: "The instrumental case (творительный падеж) answers Кем? (with whom / as what?), Чем? (with what?), С кем? / С чем? (with the preposition 'с'). It is formed by adding to the noun stem: masculine consonant → -ом (студент → студентом), -й / -ь → -ем / -ём (музей → музеем, словарь → словарём); feminine -а → -ой (книга → книгой), -я → -ей (неделя → неделей), -ь → -ью (тетрадь → тетрадью); neuter -о → -ом, -е → -ем. The plural takes -ами (hard) or -ями (soft). The sibilant rule: after ж, ч, ш, щ, ц, if the ending is unstressed, -ом/-ой become -ем/-ей (товарищ → товарищем); if stressed, they stay (врач → врачом). Adjectives take -ым/-им (m), -ой/-ей (f), -ыми/-ими (pl.).",
      },
      why: {
        es: "El español dice «con» para casi todo este caso: «escribo con bolígrafo» (instrumento), «ceno con un amigo» (compañía), «trabaja de médico» (papel). El ruso descompone ese «con» en dos piezas: el instrumento va SIN preposición, solo con la terminación (-ом/-ой) — «пишу ручкой» = escribo con bolígrafo, sin «con» porque la terminación ya lo dice. Y la compañía conserva una preposición, «с», prima hermana de tu «con» (las dos vienen de la misma raíz indoeuropea): «ужинаю с другом» = ceno con un amigo. Mismo «con» español partido en dos: terminación para el instrumento, «с» para el acompañante.\n\nLo inevitable: por eso una sola declinación (-ом/-ой/-ем/-ей) abre tres papeles — medio, compañía y predicado. El español reparte esos papeles entre «con», «de» y el verbo «ser»; el ruso los concentra en la terminación. Y por eso el adjetivo también se declina (новым другом): en español «con un amigo nuevo» mueves el adjetivo con el sustantivo; el ruso hace lo mismo, con marcas en vez de orden.",
        en: "Spanish says 'con' for almost all of this case: 'escribo con bolígrafo' (instrument), 'ceno con un amigo' (company), 'trabaja de médico' (role). Russian splits that 'con' into two pieces: the instrument goes WITHOUT a preposition, just with the ending (-ом/-ой) — 'пишу ручкой' = escribo con bolígrafo, with no 'con' because the ending already says it. And company keeps a preposition, 'с', a cousin of your 'con' (both come from the same Indo-European root): 'ужинаю с другом' = ceno con un amigo. The Spanish 'con' split in two: ending for the instrument, 'с' for the companion.\n\nWhat's inevitable: that's why a single declension (-ом/-ой/-ем/-ей) unlocks three roles — means, company and predicate. Spanish distributes those roles among 'con', 'de' and the verb 'ser'; Russian concentrates them in the ending. And that's why the adjective also declines (новым другом): in Spanish 'con un amigo nuevo' you move the adjective with the noun; Russian does the same, with markers instead of order.",
      },
      table: {
        caption: {
          es: "Declinación del instrumental (singular y plural)",
          en: "Instrumental declension (singular and plural)",
        },
        headers: [
          { es: "Tipo", en: "Type" },
          { es: "Singular", en: "Singular" },
          { es: "Plural", en: "Plural" },
        ],
        rows: [
          { label: { es: "m (cons.) — студент", en: "m (cons.) — студент" }, cells: ["студентом", "студентами"] },
          { label: { es: "m (-й) — музей", en: "m (-й) — музей" }, cells: ["музеем", "музеями"] },
          { label: { es: "m (-ь) — словарь", en: "m (-ь) — словарь" }, cells: ["словарём", "словарями"] },
          { label: { es: "f (-а) — книга", en: "f (-а) — книга" }, cells: ["книгой", "книгами"] },
          { label: { es: "f (-я) — неделя", en: "f (-я) — неделя" }, cells: ["неделей", "неделями"] },
          { label: { es: "f (-ь) — тетрадь", en: "f (-ь) — тетрадь" }, cells: ["тетрадью", "тетрадями"] },
          { label: { es: "n (-о) — окно", en: "n (-о) — окно" }, cells: ["окном", "окнами"] },
          { label: { es: "n (-е) — море", en: "n (-е) — море" }, cells: ["морем", "морями"] },
        ],
      },
      examples: [
        { ru: "Я пишу ручкой.", es: "Escribo con bolígrafo.", en: "I write with a pen." },
        { ru: "Я ем суп ложкой.", es: "Como la sopa con cuchara.", en: "I eat the soup with a spoon." },
        { ru: "Антон пишет новым карандашом.", es: "Antón escribe con un lápiz nuevo.", en: "Anton writes with a new pencil." },
        { ru: "Мы гуляем с детьми.", es: "Paseamos con los niños.", en: "We walk with the children." },
        { ru: "Я любуюсь синим морем.", es: "Contemplo el mar azul.", en: "I admire the blue sea." },
        { ru: "Мать разговаривает с новой подругой.", es: "La madre habla con una amiga nueva.", en: "The mother talks with a new friend." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa con «estudiante».", en: "Complete with 'student'." },
          ru: "Антон был ___. (студент)",
          options: ["студентом", "студенту", "студенте", "студенты"],
          answer: "студентом",
          explanation: { es: "m cons. → -ом: студентом.", en: "m cons. → -ом: студентом." },
          trap: { es: "Trampa: «студенту» es dativo, «студенте» preposicional. El instrumental m duro acaba en -ом.", en: "Trap: 'студенту' is dative, 'студенте' prepositional. The hard m instrumental ends in -ом." },
        },
        {
          prompt: { es: "Completa con «libro».", en: "Complete with 'book'." },
          ru: "Я любуюсь новой ___. (книга)",
          options: ["книгой", "книге", "книгу", "книгами"],
          answer: "книгой",
          explanation: { es: "f -а → -ой: книгой (con el adj. новой, también -ой).", en: "f -а → -ой: книгой (with the adj. новой, also -ой)." },
          trap: { es: "Trampa: «книгу» es acusativo (Урок 8). El instrumental f -а acaba en -ой.", en: "Trap: 'книгу' is accusative (Lesson 8). The f -а instrumental ends in -ой." },
        },
        {
          prompt: { es: "Completa con «museo».", en: "Complete with 'museum'." },
          ru: "Мы были в музее и любуемся ___. (музей)",
          options: ["музеем", "музею", "музее", "музеями"],
          answer: "музеем",
          explanation: { es: "m -й → -ем: музеем.", en: "m -й → -ем: музеем." },
          trap: { es: "Trampa: «музее» es preposicional (Где?). Tras Чем? el m -й acaba en -ем.", en: "Trap: 'музее' is prepositional (Где?). After Чем? the m -й ends in -ем." },
        },
        {
          prompt: { es: "Completa con «товарищ».", en: "Complete with 'товарищ'." },
          ru: "Преподаватель доволен ___. (товарищ)",
          options: ["товарищем", "товарищом", "товарищу", "товарищами"],
          answer: "товарищем",
          explanation: { es: "Tras -щ- SIN acento → -ем: товарищем (no «товарищом»).", en: "After -щ- UNSTRESSED → -ем: товарищем (not 'товарищом')." },
          trap: { es: "TRAMPA: la regla de sibilantes convierte -ом en -ем cuando la terminación no lleva acento. «врач» sí lleva acento → врачом; «товарищ» no → товарищем.", en: "TRAP: the sibilant rule turns -ом into -ем when the ending is unstressed. 'врач' is stressed → врачом; 'товарищ' is not → товарищем." },
        },
        {
          prompt: { es: "Completa con «estudiantes».", en: "Complete with 'students'." },
          ru: "Я разговариваю с новыми ___. (студенты)",
          options: ["студентами", "студентов", "студентам", "студентах"],
          answer: "студентами",
          explanation: { es: "Plural duro → -ами: студентами (adj. новыми, -ыми).", en: "Hard plural → -ами: студентами (adj. новыми, -ыми)." },
          trap: { es: "Trampa: «студентов» es genitivo/acusativo plural animado. El instrumental plural duro acaba en -ами.", en: "Trap: 'студентов' is genitive/animate accusative plural. The hard instrumental plural ends in -ами." },
        },
        {
          prompt: { es: "Completa con «diccionario».", en: "Complete with 'dictionary'." },
          ru: "Преподаватель доволен новым ___. (словарь)",
          options: ["словарём", "словарю", "словаре", "словарями"],
          answer: "словарём",
          explanation: { es: "m -ь con acento en la terminación → -ём: словарём.", en: "m -ь with stress on the ending → -ём: словарём." },
          trap: { es: "Trampa: «словаре» es preposicional. El m blando (-ь) instrumental acaba en -ем / -ём.", en: "Trap: 'словаре' is prepositional. The soft m (-ь) instrumental ends in -ем / -ём." },
        },
      ],
      linkTheory: {
        kind: "case",
        targetId: "instrumental",
        anchor: "instrumental-endings",
        label: { es: "Caso instrumental (declinación) en Teoría", en: "Instrumental case (declension) in Theory" },
      },
    },

    // ---- 1.2 Транспорт: НА + instrumental (на чём? как ездить) ----
    {
      id: "l10-transport",
      ruleStructured: {
        lead: { es: "Para decir «en / por (transporte)» se usa НА + instrumental: на чём? — на автобусе, на метро, на трамвае, на машине. Continúa el paradigma de movimiento del Урок 9 (ездить на чём).", en: "To say 'by (transport)' use НА + instrumental: на чём? — на автобусе, на метро, на трамвае, на машине. It continues the Lesson 9 motion paradigm (ездить на чём)." },
        points: [
          { tag: { es: "fórmula", en: "formula" }, text: { es: "НА + instrumental (на чём?) — medio de transporte", en: "НА + instrumental (на чём?) — means of transport" } },
          { tag: { es: "vehículos", en: "vehicles" }, text: { es: "на автобусе, на троллейбусе, на трамвае, на машине, на поезде", en: "на автобусе, на троллейбусе, на трамвае, на машине, на поезде" } },
          { tag: { es: "indeclinables", en: "indeclinable" }, text: { es: "на метро, на такси — formas fijas, no se declinan", en: "на метро, на такси — fixed forms, not declined" } },
          { tag: { es: "a pie", en: "on foot" }, text: { es: "пешком (adverbio fijo) — «a pie», sin НА ni caso", en: "пешком (fixed adverb) — 'on foot', no НА, no case" } },
          { tag: { es: "verbos (L9)", en: "verbs (L9)" }, text: { es: "ездить (vehículo, multidir.) / ехать (vehículo, unidir.) — Урок 9; «на чём?» añade el medio", en: "ездить (vehicle, multidir.) / ехать (vehicle, unidir.) — Lesson 9; 'на чём?' adds the means" } },
          { tag: { es: "contraste", en: "contrast" }, text: { es: "Куда? + acus. (в школу — Урок 9) vs Как? / На чём? + instr. (на автобусе)", en: "Куда? + acc. (в школу — Lesson 9) vs Как? / На чём? + instr. (на автобусе)" } },
        ],
      },
      title: {
        es: "Транспорт: НА + instrumental (на чём?)",
        en: "Transport: НА + instrumental (на чём?)",
      },
      rule: {
        es: "Para expresar el medio de transporte, el ruso usa НА + caso instrumental: «на чём?» (¿en qué?). Así: на автобусе (en autobús), на троллейбусе (en trolebús), на трамвае (en tranvía), на машине (en coche), на поезде (en tren), на самолёте (en avión). Algunas palabras son indeclinables y quedan fijas: на метро (en metro), на такси (en taxi). «A pie» es el adverbio пешком (sin preposición ni caso). El verbo de movimiento (Урок 9) se elige por direccionalidad: ехать (en vehículo, unidireccional, en curso) o ездить (en vehículo, multidireccional, ida y vuelta / hábito). La pregunta «Как вы ездите в университет?» (¿cómo vas a la universidad?) se responde «Я езжу на автобусе» (voy en autobús — hábito).",
        en: "To express the means of transport, Russian uses НА + instrumental case: 'на чём?' (on what?). So: на автобусе (by bus), на троллейбусе (by trolleybus), на трамвае (by tram), на машине (by car), на поезде (by train), на самолёте (by plane). Some words are indeclinable and stay fixed: на метро (by metro), на такси (by taxi). 'On foot' is the adverb пешком (no preposition, no case). The motion verb (Lesson 9) is chosen by directionality: ехать (by vehicle, unidirectional, underway) or ездить (by vehicle, multidirectional, round trip / habit). The question 'Как вы ездите в университет?' (how do you get to the university?) is answered 'Я езжу на автобусе' (I go by bus — habit).",
      },
      why: {
        es: "El transporte en ruso es tu «en coche», «en tren», «en autobús», «en metro», casi calcado. El español marca el medio con «en» + nombre del vehículo; el ruso hace lo mismo con НА + nombre, solo que además lo declina al instrumental: «на автобусе», «на машине», «на поезде». La preposición НА hace el trabajo de tu «en», y la terminación (-е) refuerza que se trata del medio. Y «a pie» es «пешком», un adverbio fijo sin preposición ni caso: exactamente como tu «a pie», que tampoco dice «en pie».\n\nLo inevitable: por eso «на метро» y «на такси» no cambian la palabra — son extranjerismos en vocal, indeclinables, como «el metro» o «el taxi» no varían en español. Y por eso el verbo de movimiento se elige aparte (ехать / ездить, Урок 9): el medio y la direccionalidad son dos ejes distintos, como tu «voy en coche» (medio) frente a «voy y vuelvo» (trayecto). El ruso los marca por separado, el español los deja en el contexto.",
        en: "Transport in Russian is your 'en coche', 'en tren', 'en autobús', 'en metro', almost a calque. Spanish marks the means with 'en' + vehicle name; Russian does the same with НА + name, only it also declines it to the instrumental: 'на автобусе', 'на машине', 'на поезде'. The preposition НА does the job of your 'en', and the ending (-е) reinforces that it's the means. And 'on foot' is 'пешком', a fixed adverb with no preposition or case: exactly like your 'a pie', which doesn't say 'en pie' either.\n\nWhat's inevitable: that's why 'на метро' and 'на такси' don't change the word — they're foreignisms ending in a vowel, indeclinable, as 'el metro' or 'el taxi' don't vary in Spanish. And that's why the motion verb is chosen separately (ехать / ездить, Lesson 9): means and directionality are two distinct axes, like your 'voy en coche' (means) vs 'voy y vuelvo' (trip). Russian marks them separately; Spanish leaves them to context.",
      },
      table: {
        caption: {
          es: "Medio de transporte → НА + instrumental",
          en: "Means of transport → НА + instrumental",
        },
        headers: [
          { es: "Español", en: "Spanish" },
          { es: "Ruso (НА + instr.)", en: "Russian (НА + instr.)" },
          { es: "Nota", en: "Note" },
        ],
        rows: [
          { label: { es: "en autobús", en: "by bus" }, cells: ["на автобусе", "declinable"] },
          { label: { es: "en trolebús", en: "by trolleybus" }, cells: ["на троллейбусе", "declinable"] },
          { label: { es: "en tranvía", en: "by tram" }, cells: ["на трамвае", "declinable"] },
          { label: { es: "en coche", en: "by car" }, cells: ["на машине", "declinable"] },
          { label: { es: "en tren", en: "by train" }, cells: ["на поезде", "declinable"] },
          { label: { es: "en metro", en: "by metro" }, cells: ["на метро", "indeclinable"] },
          { label: { es: "en taxi", en: "by taxi" }, cells: ["на такси", "indeclinable"] },
          { label: { es: "a pie", en: "on foot" }, cells: ["пешком", "adverbio fijo"] },
        ],
      },
      examples: [
        { ru: "Как вы ездите в университет? — Я езжу на автобусе.", es: "¿Cómo vas a la universidad? — Voy en autobús.", en: "How do you get to the university? — I go by bus." },
        { ru: "Я езжу на метро.", es: "Voy en metro.", en: "I go by metro." },
        { ru: "Сейчас он едет на машине.", es: "Ahora él va en coche.", en: "He is going by car now." },
        { ru: "Мы ездили в Москву на поезде.", es: "Fuimos a Moscú en tren.", en: "We went to Moscow by train." },
        { ru: "Я хожу в школу пешком.", es: "Voy al colegio a pie.", en: "I walk to school." },
        { ru: "Она едет на такси.", es: "Ella va en taxi.", en: "She is going by taxi." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa: «Voy en autobús» (hábito).", en: "Complete: 'I take the bus' (habit)." },
          ru: "Я ___ на автобусе.",
          options: ["езжу", "иду", "хожу", "еду"],
          answer: "езжу",
          explanation: { es: "Vehículo + hábito → езжу; medio → на автобусе.", en: "Vehicle + habit → езжу; means → на автобусе." },
          trap: { es: "Trampa: «хожу» es a pie; «иду» a pie y en curso; «еду» vehículo pero solo la ida (ahora). El hábito en vehículo es езжу.", en: "Trap: 'хожу' is on foot; 'иду' on foot and underway; 'еду' vehicle but only the trip there (now). The vehicle habit is езжу." },
        },
        {
          prompt: { es: "Elige el medio: «en metro».", en: "Pick the means: 'by metro'." },
          ru: "Я езжу ___. (метро)",
          options: ["на метро", "в метро", "на метре", "метром"],
          answer: "на метро",
          explanation: { es: "НА + metro (indeclinable): на метро.", en: "НА + metro (indeclinable): на метро." },
          trap: { es: "Trampa: «метро» no se declina, así que la forma no cambia, pero la preposición correcta es НА (no «в»).", en: "Trap: 'метро' is indeclinable, so the form doesn't change, but the right preposition is НА (not 'в')." },
        },
        {
          prompt: { es: "Completa con «coche» (medio de transporte).", en: "Complete with 'car' (means of transport)." },
          ru: "Он едет ___. (машина)",
          options: ["на машине", "в машине", "на машиною", "машиной"],
          answer: "на машине",
          explanation: { es: "НА + instrumental: машина → на машине.", en: "НА + instrumental: машина → на машине." },
          trap: { es: "Trampa: «в машине» = dentro del coche (ubicación, Где?). Para el medio de transporte es НА + instrumental.", en: "Trap: 'в машине' = inside the car (location, Где?). For the means of transport it's НА + instrumental." },
        },
        {
          prompt: { es: "Elige: «a pie».", en: "Pick: 'on foot'." },
          ru: "Я хожу в школу ___.",
          options: ["пешком", "на ноге", "на ногой", "ногой"],
          answer: "пешком",
          explanation: { es: "«A pie» = пешком (adverbio fijo, sin НА ni caso).", en: "'On foot' = пешком (fixed adverb, no НА, no case)." },
          trap: { es: "Trampa: «ногой» es instrumental de «нога», pero «a pie» no se dice así: es el adverbio пешком.", en: "Trap: 'ногой' is the instrumental of 'нога', but 'on foot' isn't said that way: it's the adverb пешком." },
        },
        {
          prompt: { es: "Completa: «en tren».", en: "Complete: 'by train'." },
          ru: "Мы ездили в Москву ___. (поезд)",
          options: ["на поезде", "на поезд", "в поезде", "на поезда"],
          answer: "на поезде",
          explanation: { es: "НА + instrumental: поезд → на поезде.", en: "НА + instrumental: поезд → на поезде." },
          trap: { es: "TRAMPA: «в поезде» sería ubicación (dentro del tren) y «на поезд» es acusativo (dirección); para el medio de transporte, НА + instrumental.", en: "TRAP: 'в поезде' would be location (inside the train) and 'на поезд' is accusative (direction); for the means of transport, НА + instrumental." },
        },
        {
          prompt: { es: "Elige: «en taxi».", en: "Pick: 'by taxi'." },
          ru: "Она едет ___. (такси)",
          options: ["на такси", "в такси", "таксим", "на таксе"],
          answer: "на такси",
          explanation: { es: "НА + такси (indeclinable): на такси.", en: "НА + такси (indeclinable): на такси." },
          trap: { es: "Trampa: como «метро», «такси» es indeclinable; la preposición es НА.", en: "Trap: like 'метро', 'такси' is indeclinable; the preposition is НА." },
        },
      ],
      linkTheory: {
        kind: "case",
        targetId: "instrumental",
        anchor: "instrumental-transport",
        label: { es: "Caso instrumental (medio/transporte) en Teoría", en: "Instrumental case (means/transport) in Theory" },
      },
    },

    /* __L10_SC3__ */
    // ---- 1.3 Компания: С + instrumental (с кем?) ----
    {
      id: "l10-company",
      ruleStructured: {
        lead: { es: "Para decir «con (alguien)» se usa С + instrumental: с кем? — с другом, с сестрой, с семьёй. Con pronombres: со мной, с тобой, с ним, с ней.", en: "To say 'with (someone)' use С + instrumental: с кем? — с другом, с сестрой, с семьёй. With pronouns: со мной, с тобой, с ним, с ней." },
        points: [
          { tag: { es: "fórmula", en: "formula" }, text: { es: "С + instrumental (с кем?) — compañía", en: "С + instrumental (с кем?) — company" } },
          { tag: { es: "с → со", en: "с → со" }, text: { es: "ante consonante cluster (мн-, ст-) → со: со мной, со студентами (eufonía)", en: "before a consonant cluster (мн-, ст-) → со: со мной, со студентами (euphony)" } },
          { tag: { es: "sustantivos", en: "nouns" }, text: { es: "с другом, с братом, с сестрой, с мамой, с семьёй, с преподавателем", en: "с другом, с братом, с сестрой, с мамой, с семьёй, с преподавателем" } },
          { tag: { es: "pronombres", en: "pronouns" }, text: { es: "со мной / с тобой / с ним / с ней / с нами / с вами / с ними", en: "со мной / с тобой / с ним / с ней / с нами / с вами / с ними" } },
          { tag: { es: "adjetivo", en: "adjective" }, text: { es: "concuerda en género/número: с новым другом, с хорошей подругой, с новыми студентами", en: "agrees in gender/number: с новым другом, с хорошей подругой, с новыми студентами" } },
          { tag: { es: "irregulares", en: "irregular" }, text: { es: "дети → детьми; люди → людьми (plural instrumental irregular)", en: "дети → детьми; люди → людьми (irregular instrumental plural)" } },
        ],
      },
      title: {
        es: "Компания: С + instrumental (с кем?)",
        en: "Company: С + instrumental (с кем?)",
      },
      rule: {
        es: "La compañía («con alguien») se expresa con la preposición С (con) + caso instrumental: «с кем?». Así: с другом (con un amigo), с братом (con el hermano), с сестрой (con la hermana), с мамой (con mamá), с семьёй (con la familia), с преподавателем (con el profesor). Ante un grupo consonántico que cuesta pronunciar tras «с», la preposición pasa a «со»: со мной (conmigo), со студентами (con los estudiantes). Los pronombres personales tienen formas instrumentales propias: мной, тобой, им, ей, нами, вами, ими — así «со мной», «с тобой», «с ним», «с ней», «с нами», «с вами», «с ними». Si hay adjetivo, concuerda en género y número: с новым другом (m), с хорошей подругой (f), с новыми студентами (pl). Algunos plurales son irregulares: дети → детьми, люди → людьми.",
        en: "Company ('with someone') is expressed with the preposition С (with) + instrumental case: 'с кем?'. So: с другом (with a friend), с братом (with the brother), с сестрой (with the sister), с мамой (with mom), с семьёй (with the family), с преподавателем (with the teacher). Before a consonant cluster that is hard to pronounce after 'с', the preposition becomes 'со': со мной (with me), со студентами (with the students). Personal pronouns have their own instrumental forms: мной, тобой, им, ей, нами, вами, ими — so 'со мной', 'с тобой', 'с ним', 'с ней', 'с нами', 'с вами', 'с ними'. With an adjective, it agrees in gender and number: с новым другом (m), с хорошей подругой (f), с новыми студентами (pl). Some plurals are irregular: дети → детьми, люди → людьми.",
      },
      why: {
        es: "El «с» ruso es tu «con», y no por casualidad: ambas vienen de la misma raíz indoeuropea. Y lo más bonito es que tú ya tienes formas especiales para «con + pronombre»: dices «conmigo», «contigo», «consigo» — no «con yo» ni «con tú». Son palabras-fusión, igual que «со мной», «с тобой», «с собой» en ruso: el pronombre se transforma al juntarse con el «with». Mismo mecanismo: tras «con / с» el pronombre no se queda en nominativo, se funde en una forma especial. Tú memorizaste «conmigo/contigo» una vez; el ruso te pide lo mismo con «мной/тобой/им/ей».\n\nLo inevitable: por eso «друг» se vuelve «с другом» (instrumental) — el español ya no declina los sustantivos, pero sí fusiona el pronombre («conmigo»), y el ruso extiende esa fusión a todos los nombres. Y por eso «со мной» y no «с мной»: la eufonía cambia «с» a «со» ante consonantes duras, igual que tu «de + el» se vuelve «del» o tu «a + el» se vuelve «al». Mismo principio, distinta preposición.",
        en: "The Russian 'с' is your 'con', and not by chance: both come from the same Indo-European root. And the loveliest part is that you already have special forms for 'con + pronoun': you say 'conmigo', 'contigo', 'consigo' — not 'con yo' or 'con tú'. They're fusion-words, like 'со мной', 'с тобой', 'с собой' in Russian: the pronoun transforms when joined with 'with'. Same mechanism: after 'con / с' the pronoun doesn't stay in the nominative, it fuses into a special form. You memorized 'conmigo/contigo' once; Russian asks the same of you with 'мной/тобой/им/ей'.\n\nWhat's inevitable: that's why 'друг' becomes 'с другом' (instrumental) — Spanish no longer declines nouns, but it does fuse the pronoun ('conmigo'), and Russian extends that fusion to all nouns. And that's why 'со мной' and not 'с мной': euphony changes 'с' to 'со' before hard consonants, just as your 'de + el' becomes 'del' or your 'a + el' becomes 'al'. Same principle, different preposition.",
      },
      table: {
        caption: {
          es: "Pronombre → instrumental (con «с»)",
          en: "Pronoun → instrumental (with 'с')",
        },
        headers: [
          { es: "Nominativo", en: "Nominative" },
          { es: "Instrumental", en: "Instrumental" },
          { es: "con «с»", en: "with 'с'" },
        ],
        rows: [
          { label: { es: "я", en: "я" }, cells: ["мной", "со мной"] },
          { label: { es: "ты", en: "ты" }, cells: ["тобой", "с тобой"] },
          { label: { es: "он / оно", en: "он / оно" }, cells: ["им", "с ним"] },
          { label: { es: "она", en: "она" }, cells: ["ей", "с ней"] },
          { label: { es: "мы", en: "мы" }, cells: ["нами", "с нами"] },
          { label: { es: "вы", en: "вы" }, cells: ["вами", "с вами"] },
          { label: { es: "они", en: "они" }, cells: ["ими", "с ними"] },
        ],
      },
      examples: [
        { ru: "Я ужинаю с другом.", es: "Ceno con un amigo.", en: "I have dinner with a friend." },
        { ru: "Антон разговаривает с учителем.", es: "Antón habla con el profesor.", en: "Anton talks with the teacher." },
        { ru: "Дети идут в школу с мамой.", es: "Los niños van al colegio con mamá.", en: "The children go to school with mom." },
        { ru: "Мы гуляли с друзьями.", es: "Paseamos con los amigos.", en: "We walked with our friends." },
        { ru: "Я был в кино с тобой.", es: "Estuve en el cine contigo.", en: "I was at the cinema with you." },
        { ru: "Мать гуляет с детьми.", es: "La madre pasea con los niños.", en: "The mother walks with the children." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa con «amigo».", en: "Complete with 'friend'." },
          ru: "Я был в кино ___. (друг)",
          options: ["с другом", "с друге", "с другу", "с друзьями"],
          answer: "с другом",
          explanation: { es: "друг → другом (m cons. -ом): с другом.", en: "друг → другом (m cons. -ом): с другом." },
          trap: { es: "Trampa: «с друге» es preposicional, «с другу» dativo. Tras «с» va instrumental.", en: "Trap: 'с друге' is prepositional, 'с другу' dative. After 'с' goes the instrumental." },
        },
        {
          prompt: { es: "Elige: «con la hermana».", en: "Pick: 'with the sister'." },
          ru: "Я гуляю ___. (сестра)",
          options: ["с сестрой", "с сестру", "с сестре", "с сёстрами"],
          answer: "с сестрой",
          explanation: { es: "сестра (f -а) → -ой: с сестрой.", en: "сестра (f -а) → -ой: с сестрой." },
          trap: { es: "Trampa: «с сестру» sería acusativo. El instrumental f -а acaba en -ой.", en: "Trap: 'с сестру' would be accusative. The f -а instrumental ends in -ой." },
        },
        {
          prompt: { es: "Elige el pronombre: «conmigo».", en: "Pick the pronoun: 'with me'." },
          ru: "Антон был в театре ___.",
          options: ["со мной", "с мне", "со мнойе", "с я"],
          answer: "со мной",
          explanation: { es: "я → мной; tras «с» → со мной (eufonía ante мн-).", en: "я → мной; after 'с' → со мной (euphony before мн-)." },
          trap: { es: "Trampa: «с мне» mezcla casos. El instrumental de «я» es мной, y con «с» se vuelve «со мной».", en: "Trap: 'с мне' mixes cases. The instrumental of 'я' is мной, and with 'с' it becomes 'со мной'." },
        },
        {
          prompt: { es: "Elige: «con ella».", en: "Pick: 'with her'." },
          ru: "Я был в музее ___. (она)",
          options: ["с ней", "с нейе", "с ей", "с она"],
          answer: "с ней",
          explanation: { es: "она → ей; con «с» → с ней.", en: "она → ей; with 'с' → с ней." },
          trap: { es: "Trampa: el instrumental de «она» es ей (no «нейе»). Con «с» se une: с ней.", en: "Trap: the instrumental of 'она' is ей (not 'нейе'). With 'с' it joins: с ней." },
        },
        {
          prompt: { es: "Completa con «niños».", en: "Complete with 'children'." },
          ru: "Мать гуляет ___. (дети)",
          options: ["с детьми", "с детями", "с детьмами", "с ребенок"],
          answer: "с детьми",
          explanation: { es: "дети → детьми (plural instrumental irregular): с детьми.", en: "дети → детьми (irregular instrumental plural): с детьми." },
          trap: { es: "TRAMPA: «дети» no forma «детями» ni «детьмами»; su plural instrumental es детьми (como люди → людьми).", en: "TRAP: 'дети' doesn't form 'детями' or 'детьмами'; its instrumental plural is детьми (like люди → людьми)." },
        },
        {
          prompt: { es: "Elige: «con la familia».", en: "Pick: 'with the family'." },
          ru: "Мы ужинали ___. (семья)",
          options: ["с семьёй", "с семья", "с семьё", "с семьи"],
          answer: "с семьёй",
          explanation: { es: "семья (f -я, con acento) → -ёй: с семьёй (ё vale = е).", en: "семья (f -я, stressed) → -ёй: с семьёй (ё = е)." },
          trap: { es: "Trampa: la familia = семья; su instrumental es семьёй. «ё» y «е» valen igual, pero la forma correcta lleva ё.", en: "Trap: family = семья; its instrumental is семьёй. 'ё' and 'е' count equal, but the correct form has ё." },
        },
      ],
      linkTheory: {
        kind: "case",
        targetId: "instrumental",
        anchor: "instrumental-company",
        label: { es: "Caso instrumental (compañía «с») en Teoría", en: "Instrumental case (company 'с') in Theory" },
      },
    },

    // ---- 1.4 Предикат con БЫТЬ en pasado: был + instrumental ----
    {
      id: "l10-predicate",
      ruleStructured: {
        lead: { es: "En pasado, «быть» (ser/estar) rige el instrumental para el predicado nominal: был студентом, была студенткой = «era / fue (estudiante)». En presente «быть» desaparece (Я студент).", en: "In the past, 'быть' (be) governs the instrumental for the nominal predicate: был студентом, была студенткой = 'was (a student)'. In the present 'быть' vanishes (Я студент)." },
        points: [
          { tag: { es: "regla", en: "rule" }, text: { es: "был / была / было / были + instrumental (predicado nominal en pasado)", en: "был / была / было / были + instrumental (nominal predicate in the past)" } },
          { tag: { es: "profesión / estado", en: "profession / state" }, text: { es: "был студентом, была студенткой, был врачом, была учительницей, были друзьями", en: "был студентом, была студенткой, был врачом, была учительницей, были друзьями" } },
          { tag: { es: "contraste presente", en: "present contrast" }, text: { es: "presente: Я студент (быть desaparece); pasado: Я был студентом (быть + instr.)", en: "present: Я студент (быть vanishes); past: Я был студентом (быть + instr.)" } },
          { tag: { es: "concordancia", en: "agreement" }, text: { es: "был (m) + студентом (m); была (f) + студенткой (f); были (pl) + друзьями (pl)", en: "был (m) + студентом (m); была (f) + студенткой (f); были (pl) + друзьями (pl)" } },
          { tag: { es: "conexión L9", en: "L9 link" }, text: { es: "pasado de БЫТЬ (Урок 9) + predicado instrumental (Урок 10): «Я был студентом»", en: "past of БЫТЬ (Lesson 9) + instrumental predicate (Lesson 10): 'Я был студентом'" } },
          { tag: { es: "significado", en: "meaning" }, text: { es: "= «era / fui (estudiante)» — el predicado dice qué ERA el sujeto, no dónde estaba", en: "= 'was (a student)' — the predicate says what the subject WAS, not where it was" } },
        ],
      },
      title: {
        es: "Предикат con БЫТЬ en pasado: был студентом",
        en: "Predicate with БЫТЬ in the past: был студентом",
      },
      rule: {
        es: "En pasado, el verbo «быть» (ser / estar) introduce el predicado nominal en caso instrumental: sujeto + был / была / было / были + predicado en instrumental. Así: «Он был студентом» (él era estudiante), «Она была студенткой» (ella era estudiante), «Мой папа был инженером» (mi padre era ingeniero), «Они были друзьями» (eran amigos). La clave del contraste: en presente «быть» desaparece y el predicado va en nominativo («Я студент» = yo soy estudiante); en pasado «быть» reaparece (был / была, Урок 9) Y el predicado pasa a instrumental («Я был студентом»). La concordancia es doble: el verbo был copia el género del sujeto (был m / была f / были pl.) y el predicado instrumental concuerda también en género y número (студентом m / студенткой f / друзьями pl.).",
        en: "In the past, the verb 'быть' (to be) introduces the nominal predicate in the instrumental case: subject + был / была / было / были + predicate in the instrumental. So: 'Он был студентом' (he was a student), 'Она была студенткой' (she was a student), 'Мой папа был инженером' (my father was an engineer), 'Они были друзьями' (they were friends). The key contrast: in the present 'быть' vanishes and the predicate is in the nominative ('Я студент' = I am a student); in the past 'быть' reappears (был / была, Lesson 9) AND the predicate moves to the instrumental ('Я был студентом'). Agreement is double: the verb был copies the subject's gender (был m / была f / были pl.) and the instrumental predicate also agrees in gender and number (студентом m / студенткой f / друзьями pl.).",
      },
      why: {
        es: "El español y el ruso coinciden en la pregunta — «¿qué era él?» — y se diferencian en la pieza que mueven. Tú dices «él era estudiante»: el verbo «ser» conjuga al pasado («era») y el sustantivo queda igual, sin marca. El ruso dice «Он был студентом»: aquí «быть» reaparece al pasado (был, Урок 9) y el sustantivo se declina al instrumental (-ом). ¿Por qué? Porque el instrumental es el caso del papel y del medio (escribo con bolígrafo), y «ser algo en pasado» es asumir un papel. El ruso marca ese papel con la terminación, como el español lo marca con «de» en «trabaja de médico».\n\nLo inevitable: en presente «быть» no existe («Я студент» = «soy estudiante»), porque el presente no necesita marcar el papel — el sujeto ES eso ahora. El pasado sí: ya no lo es, lo fue, y el instrumental señala ese «lo fue». Y por eso el género se duplica: un hombre «был студентом», una mujer «была студенткой» — verbo y sustantivo llevan la misma marca, como tu «él está cansado / ella está cansada».",
        en: "Spanish and Russian agree on the question — '¿qué era él?' — and differ in which piece they move. You say 'él era estudiante': the verb 'ser' conjugates to the past ('era') and the noun stays the same, unmarked. Russian says 'Он был студентом': here 'быть' reappears in the past (был, Lesson 9) and the noun declines to the instrumental (-ом). Why? Because the instrumental is the case of role and means (escribo con bolígrafo), and 'being something in the past' is precisely assuming a role. Russian marks that role with the ending, as Spanish marks it with 'de' in 'trabaja de médico'.\n\nWhat's inevitable: in the present 'быть' doesn't exist ('Я студент' = 'soy estudiante'), because the present needs no role-marker — the subject IS that now. The past does: they no longer are it, they were it, and the instrumental signals that 'were'. And that's why gender is duplicated: a man 'был студентом', a woman 'была студенткой' — verb and noun carry the same mark, like your 'él está cansado / ella está cansada'.",
      },
      table: {
        caption: {
          es: "быть (pasado) + predicado instrumental",
          en: "быть (past) + instrumental predicate",
        },
        headers: [
          { es: "Sujeto", en: "Subject" },
          { es: "быть (pasado)", en: "быть (past)" },
          { es: "Predicado (instr.)", en: "Predicate (instr.)" },
        ],
        rows: [
          { label: { es: "он (m)", en: "он (m)" }, cells: ["был", "студентом"] },
          { label: { es: "она (f)", en: "она (f)" }, cells: ["была", "студенткой"] },
          { label: { es: "папа (m)", en: "папа (m)" }, cells: ["был", "инженером"] },
          { label: { es: "мама (f)", en: "мама (f)" }, cells: ["была", "врачом"] },
          { label: { es: "они (pl.)", en: "они (pl.)" }, cells: ["были", "друзьями"] },
        ],
      },
      examples: [
        { ru: "Он был студентом.", es: "Él era estudiante.", en: "He was a student." },
        { ru: "Она была студенткой.", es: "Ella era estudiante.", en: "She was a student." },
        { ru: "Мой папа был инженером.", es: "Mi padre era ingeniero.", en: "My father was an engineer." },
        { ru: "Моя мама была врачом.", es: "Mi madre era médica.", en: "My mother was a doctor." },
        { ru: "Они были друзьями.", es: "Eran amigos.", en: "They were friends." },
        { ru: "Я был учителем.", es: "Yo era profesor.", en: "I was a teacher." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa con «estudiante».", en: "Complete with 'student'." },
          ru: "Он был ___. (студент)",
          options: ["студентом", "студент", "студенту", "студенты"],
          answer: "студентом",
          explanation: { es: "был + predicado instrumental: студент → студентом.", en: "был + instrumental predicate: студент → студентом." },
          trap: { es: "Trampa: «студент» sería el presente (Я студент). En pasado tras «был» el predicado va en instrumental (-ом).", en: "Trap: 'студент' would be the present (Я студент). In the past after 'был' the predicate is in the instrumental (-ом)." },
        },
        {
          prompt: { es: "Completa con «estudiante».", en: "Complete with 'student'." },
          ru: "Она была ___. (студентка)",
          options: ["студенткой", "студентка", "студентку", "студентке"],
          answer: "студенткой",
          explanation: { es: "была (f) + студентка → -ой: студенткой.", en: "была (f) + студентка → -ой: студенткой." },
          trap: { es: "Trampa: «студентка» es nominativo (presente). Tras «была» el predicado va en instrumental (-ой).", en: "Trap: 'студентка' is nominative (present). After 'была' the predicate is in the instrumental (-ой)." },
        },
        {
          prompt: { es: "Completa con «ingeniero».", en: "Complete with 'engineer'." },
          ru: "Мой папа был ___. (инженер)",
          options: ["инженером", "инженер", "инженеру", "инженеры"],
          answer: "инженером",
          explanation: { es: "был (m) + инженер → -ом: инженером.", en: "был (m) + инженер → -ом: инженером." },
          trap: { es: "Trampa: «папа» es masculino aunque acabe en -а; el predicado concuerda en m: инженером.", en: "Trap: 'папа' is masculine even though it ends in -а; the predicate agrees in m: инженером." },
        },
        {
          prompt: { es: "Completa: «Mi madre era médico».", en: "Complete: 'My mother was a doctor'." },
          ru: "Моя мама была ___. (врач)",
          options: ["врачом", "врачем", "врачу", "врачи"],
          answer: "врачом",
          explanation: { es: "была (f) + врач → -ом (sibilante con acento): врачом.", en: "была (f) + врач → -ом (sibilant stressed): врачом." },
          trap: { es: "TRAMPA: aunque «мама» sea femenina, «врач» es m y su instrumental es врачом (con acento, no «врачем»). El predicado concuerda con la palabra, no con el sujeto.", en: "TRAP: although 'мама' is feminine, 'врач' is m and its instrumental is врачом (stressed, not 'врачем'). The predicate agrees with the word, not the subject." },
        },
        {
          prompt: { es: "Completa con «amigos».", en: "Complete with 'friends'." },
          ru: "Они были ___. (друзья)",
          options: ["друзьями", "друзья", "друзей", "другьями"],
          answer: "друзьями",
          explanation: { es: "были (pl) + друзья → -ями: друзьями.", en: "были (pl) + друзья → -ями: друзьями." },
          trap: { es: "Trampa: «друзья» no forma «другьями»; su plural instrumental es друзьями (blando -ями).", en: "Trap: 'друзья' doesn't form 'другьями'; its instrumental plural is друзьями (soft -ями)." },
        },
        {
          prompt: { es: "Completa con «profesor».", en: "Complete with 'teacher'." },
          ru: "Я был ___. (учитель)",
          options: ["учителем", "учитель", "учителю", "учителя"],
          answer: "учителем",
          explanation: { es: "был (m) + учитель → -ем (m -тель, base blanda): учителем.", en: "был (m) + учитель → -ем (m -тель, soft stem): учителем." },
          trap: { es: "Trampa: las palabras en -тель (учитель, преподаватель) hacen el instrumental en -ем, no en -ом.", en: "Trap: words in -тель (учитель, преподаватель) form the instrumental in -ем, not -ом." },
        },
      ],
      linkTheory: {
        kind: "case",
        targetId: "instrumental",
        anchor: "instrumental-predicate",
        label: { es: "Caso instrumental (predicado con «быть») en Teoría", en: "Instrumental case (predicate with 'быть') in Theory" },
      },
    },

    // ---- 1.5 Профессия con РАБОТАТЬ: работает врачом ----
    {
      id: "l10-profession",
      ruleStructured: {
        lead: { es: "Tras «работать» (trabajar como), la profesión va en instrumental: работает врачом, работает учителем = «trabaja como (médico / profesor)». El ruso no traduce «como».", en: "After 'работать' (to work as), the profession goes in the instrumental: работает врачом, работает учителем = 'works as (a doctor / teacher)'. Russian doesn't translate 'as'." },
        points: [
          { tag: { es: "regla", en: "rule" }, text: { es: "работать + instrumental (profesión) — sin preposición ni «как»", en: "работать + instrumental (profession) — no preposition, no 'как'" } },
          { tag: { es: "profesiones", en: "professions" }, text: { es: "работает врачом / учителем / инженером / менеджером / программистом", en: "работает врачом / учителем / инженером / менеджером / программистом" } },
          { tag: { es: "femenino", en: "feminine" }, text: { es: "forma femenina de profesión: учительница → работает учительницей", en: "feminine profession form: учительница → работает учительницей" } },
          { tag: { es: "быть + profesión", en: "быть + profession" }, text: { es: "был врачом, была учительницей — el mismo instrumental que el predicado (1.4)", en: "был врачом, была учительницей — the same instrumental as the predicate (1.4)" } },
          { tag: { es: "concordancia", en: "agreement" }, text: { es: "el instrumental concuerda con la palabra-profesión, no con el sujeto: мама (f) работает врачом (m-forma)", en: "the instrumental agrees with the profession word, not the subject: мама (f) работает врачом (m-form)" } },
          { tag: { es: "sin «como»", en: "no 'as'" }, text: { es: "el español añade «como»; el ruso no — el instrumental SOLO expresa la profesión", en: "Spanish adds 'as'; Russian doesn't — the instrumental ALONE expresses the profession" } },
        ],
      },
      title: {
        es: "Профессия con РАБОТАТЬ: работает врачом",
        en: "Profession with РАБОТАТЬ: работает врачом",
      },
      rule: {
        es: "Tras el verbo «работать» (trabajar), la profesión va en caso instrumental, sin preposición y sin traducir «como»: «работает врачом» (trabaja como médico), «работает учителем» (trabaja como profesor), «работает инженером» (trabaja como ingeniero), «работает менеджером» (trabaja como gerente), «работает программистом» (trabaja como programador). Muchas profesiones tienen una forma femenina marcada: учитель (m) → учительница (f), студент → студентка, pero «врач» es común a ambos géneros (formalmente врачом en masculino para hombres y mujeres, aunque en el habla se especifica «женщина-врач»). El instrumental concuerda con la PALABRA-profesión, no con el sujeto: por eso «Моя мама работает врачом» (mama, f, pero врачом es la forma m de «врач») y «Моя сестра работает учительницей» (forma f de учительница). El mismo instrumental sirve con «быть»: «был врачом», «была учительницей» (Урок 10, subCard 1.4).",
        en: "After the verb 'работать' (to work), the profession goes in the instrumental case, with no preposition and without translating 'as': 'работает врачом' (works as a doctor), 'работает учителем' (works as a teacher), 'работает инженером' (works as an engineer), 'работает менеджером' (works as a manager), 'работает программистом' (works as a programmer). Many professions have a marked feminine form: учитель (m) → учительница (f), студент → студентка, but 'врач' is common to both genders (formally врачом in the masculine for men and women, although in speech one specifies 'женщина-врач'). The instrumental agrees with the profession WORD, not with the subject: that's why 'Моя мама работает врачом' (mom, f, but врачом is the m form of 'врач') and 'Моя сестра работает учительницей' (the f form of учительница). The same instrumental works with 'быть': 'был врачом', 'была учительницей' (Lesson 10, subCard 1.4).",
      },
      why: {
        es: "El español ya marca la profesión tras «trabajar» con una palabra-puente: «trabaja como médico» o «trabaja de médico». Ese «como» o «de» es justo el trabajo que el ruso le encarga a la terminación instrumental: «работает врачом» = «trabaja como médico», sin «como» ni «как», porque el final -ом ya dice «de profesión». Mismo oficio que tu «como / de», cosido al sustantivo en vez de puesto delante. Y es la misma terminación del medio (на автобусе) y la compañía (с другом): el instrumental es el caso del papel, y la profesión es un papel.\n\nLo inevitable: por eso «мама работает врачом» lleva la forma masculina aunque «мама» sea femenina — el instrumental copia el género de la PALABRA-profesión, no del sujeto, igual que en español se debate «mi madre es médico / médica». El ruso lo zanca: «врач» no tiene forma femenina, así que queda «врачом»; «учитель» sí la tiene («учительница»), así que una mujer dice «учительницей».",
        en: "Spanish already marks the profession after 'trabajar' with a bridge-word: 'trabaja como médico' or 'trabaja de médico'. That 'como' or 'de' is exactly the job Russian assigns to the instrumental ending: 'работает врачом' = 'trabaja como médico', with no 'como' or 'как', because the ending -ом already says 'by profession'. Same job as your 'como / de', sewn onto the noun instead of placed in front. And it's the same ending as means (на автобусе) and company (с другом): the instrumental is the case of role, and a profession is a role.\n\nWhat's inevitable: that's why 'мама работает врачом' carries the masculine form even though 'мама' is feminine — the instrumental copies the gender of the profession WORD, not the subject, just as Spanish debates 'mi madre es médico / médica'. Russian settles it: 'врач' has no feminine form, so it stays 'врачом'; 'учитель' has one ('учительница'), so a woman says 'учительницей'.",
      },
      table: {
        caption: {
          es: "Профессия → instrumental con «работать»",
          en: "Профессия → instrumental with 'работать'",
        },
        headers: [
          { es: "Profesión (m)", en: "Profession (m)" },
          { es: "Instrumental", en: "Instrumental" },
          { es: "con «работать»", en: "with 'работать'" },
        ],
        rows: [
          { label: { es: "врач (médico)", en: "врач (doctor)" }, cells: ["врачом", "работает врачом"] },
          { label: { es: "учитель (profesor)", en: "учитель (teacher)" }, cells: ["учителем", "работает учителем"] },
          { label: { es: "инженер (ingeniero)", en: "инженер (engineer)" }, cells: ["инженером", "работает инженером"] },
          { label: { es: "менеджер (gerente)", en: "менеджер (manager)" }, cells: ["менеджером", "работает менеджером"] },
          { label: { es: "программист (programador)", en: "программист (programmer)" }, cells: ["программистом", "работает программистом"] },
          { label: { es: "учительница (profesora, f)", en: "учительница (teacher, f)" }, cells: ["учительницей", "работает учительницей"] },
        ],
      },
      examples: [
        { ru: "Моя мама работает врачом.", es: "Mi madre trabaja como médica.", en: "My mother works as a doctor." },
        { ru: "Он работает инженером.", es: "Él trabaja como ingeniero.", en: "He works as an engineer." },
        { ru: "Моя сестра работает учительницей.", es: "Mi hermana trabaja como profesora.", en: "My sister works as a teacher." },
        { ru: "Антон работает программистом.", es: "Antón trabaja como programador.", en: "Anton works as a programmer." },
        { ru: "Мой брат работает менеджером.", es: "Mi hermano trabaja como gerente.", en: "My brother works as a manager." },
        { ru: "Раньше она была студенткой, а теперь работает.", es: "Antes ella era estudiante, y ahora trabaja.", en: "She used to be a student, and now she works." },
      ],
      microCheck: [
        {
          prompt: { es: "Elige: «trabaja como médico».", en: "Pick: 'works as a doctor'." },
          ru: "Моя мама работает ___. (врач)",
          options: ["врачом", "врач", "врачу", "врачем"],
          answer: "врачом",
          explanation: { es: "работать + instrumental: врач → врачом (sibilante con acento -ом).", en: "работать + instrumental: врач → врачом (sibilant stressed -ом)." },
          trap: { es: "Trampa: aunque «мама» sea f, «врач» es m y su instrumental es врачом. El género lo da la palabra-profesión.", en: "Trap: although 'мама' is f, 'врач' is m and its instrumental is врачом. Gender comes from the profession word." },
        },
        {
          prompt: { es: "Completa con «profesor».", en: "Complete with 'teacher'." },
          ru: "Он работает ___. (учитель)",
          options: ["учителем", "учитель", "учителю", "учителя"],
          answer: "учителем",
          explanation: { es: "m -тель → -ем: учителем.", en: "m -тель → -ем: учителем." },
          trap: { es: "Trampa: las palabras en -тель hacen el instrumental en -ем (no -ом).", en: "Trap: words in -тель form the instrumental in -ем (not -ом)." },
        },
        {
          prompt: { es: "Elige: «trabaja como ingeniero».", en: "Pick: 'works as an engineer'." },
          ru: "Мой брат работает ___. (инженер)",
          options: ["инженером", "инженер", "инженеру", "инженеры"],
          answer: "инженером",
          explanation: { es: "m cons. → -ом: инженером.", en: "m cons. → -ом: инженером." },
          trap: { es: "Trampa: «инженер» es m cons.; el instrumental acaba en -ом.", en: "Trap: 'инженер' is m cons.; the instrumental ends in -ом." },
        },
        {
          prompt: { es: "Completa con «profesora».", en: "Complete with 'female teacher'." },
          ru: "Моя сестра работает ___. (учительница)",
          options: ["учительницей", "учительнице", "учительницу", "учительница"],
          answer: "учительницей",
          explanation: { es: "f -я ( tras -иц-) → -ей: учительницей.", en: "f -я (after -иц-) → -ей: учительницей." },
          trap: { es: "Trampa: «учительница» es la forma femenina; su instrumental es учительницей (-ей).", en: "Trap: 'учительница' is the feminine form; its instrumental is учительницей (-ей)." },
        },
        {
          prompt: { es: "Completa: «Trabaja de programador».", en: "Complete: 'He works as a programmer'." },
          ru: "Антон работает ___. (программист)",
          options: ["программистом", "как программист", "программист", "программисту"],
          answer: "программистом",
          explanation: { es: "работать + instrumental: программист → программистом. El ruso NO usa «как».", en: "работать + instrumental: программист → программистом. Russian does NOT use 'как'." },
          trap: { es: "TRAMPA: el español añade «como», pero el ruso no traduce «как»: el instrumental SOLO expresa la profesión. «как программист» suena literal/calcado.", en: "TRAP: Spanish adds 'as', but Russian doesn't translate 'как': the instrumental ALONE expresses the profession. 'как программист' sounds literal/calqued." },
        },
        {
          prompt: { es: "Elige: «trabaja como gerente».", en: "Pick: 'works as a manager'." },
          ru: "Мой друг работает ___. (менеджер)",
          options: ["менеджером", "менеджер", "менеджеру", "менеджеры"],
          answer: "менеджером",
          explanation: { es: "m cons. → -ом: менеджером.", en: "m cons. → -ом: менеджером." },
          trap: { es: "Trampa: «менеджер» es m cons.; el instrumental acaba en -ом (no «менеджере» preposicional).", en: "Trap: 'менеджер' is m cons.; the instrumental ends in -ом (not 'менеджере' prepositional)." },
        },
      ],
      linkTheory: {
        kind: "case",
        targetId: "instrumental",
        anchor: "instrumental-profession",
        label: { es: "Caso instrumental (profesión con «работать») en Teoría", en: "Instrumental case (profession with 'работать') in Theory" },
      },
    },
  ],

  // ---------- 2. FÓRMULAS (речевые образцы) ----------
  formulas: [
    /* __L10_FORMULAS__ */
    {
      id: "l10-f-transport",
      title: {
        es: "¿Cómo vas a la universidad? — Voy en autobús / en metro.",
        en: "How do you get to the university? — I go by bus / by metro.",
      },
      patternRu: "Как + {pronombre} + ездить / ехать? — НА + {transporte instr.} / пешком.",
      pattern: {
        es: "¿Cómo + pronombre + ездить / ехать? — НА + instrumental (transporte declinable: на автобусе, на машине) o на метро / на такси (indeclinable), o пешком (a pie).",
        en: "How + pronoun + ездить / ехать? — НА + instrumental (declinable transport: на автобусе, на машине) or на метро / на такси (indeclinable), or пешком (on foot).",
      },
      slots: [
        { es: "Verbo de movimiento en vehículo: ездить (hábito / ida y vuelta) · ехать (ida, en curso) — Урок 9", en: "Vehicle motion verb: ездить (habit / round trip) · ехать (one way, underway) — Lesson 9" },
        { es: "Medio: НА + instrumental (на автобусе, на машине, на поезде) · на метро / на такси (fijo) · пешком", en: "Means: НА + instrumental (на автобусе, на машине, на поезде) · на метро / на такси (fixed) · пешком" },
      ],
      examples: [
        { ru: "— Как вы ездите в университет? — Я езжу на автобусе.", es: "— ¿Cómo vas a la universidad? — Voy en autobús.", en: "— How do you get to the university? — I go by bus." },
        { ru: "— Как ты ездишь на работу? — Я езжу на метро.", es: "— ¿Cómo vas al trabajo? — Voy en metro.", en: "— How do you get to work? — I go by metro." },
        { ru: "— На чём он едет? — Он едет на машине.", es: "— ¿En qué va él? — Va en coche.", en: "— What is he going by? — He is going by car." },
        { ru: "— Ты ходишь в школу пешком? — Да, пешком.", es: "— ¿Vas al colegio a pie? — Sí, a pie.", en: "— Do you walk to school? — Yes, on foot." },
      ],
      linkTheory: {
        kind: "case",
        targetId: "instrumental",
        anchor: "instrumental-transport",
        label: { es: "Caso instrumental (transporte НА +) en Teoría", en: "Instrumental case (transport НА +) in Theory" },
      },
    },
    {
      id: "l10-f-company",
      title: {
        es: "¿Con quién estuviste en el cine? — Estuve con un amigo / con mi hermana.",
        en: "Who were you at the cinema with? — I was with a friend / with my sister.",
      },
      patternRu: "С кем + {pronombre} + был / была / были? — С + {persona instr.}.",
      pattern: {
        es: "¿Con quién + pronombre + был / была / были? — С + instrumental (с другом, с сестрой); con pronombres: со мной, с тобой, с ним, с ней.",
        en: "With whom + pronoun + был / была / были? — С + instrumental (с другом, с сестрой); with pronouns: со мной, с тобой, с ним, с ней.",
      },
      slots: [
        { es: "Pronombre (ты / вы / он / она / они) — Урок 9 para был / была / были", en: "Pronoun (ты / вы / он / она / они) — Lesson 9 for был / была / были" },
        { es: "Compañía: С + instrumental (с другом, с сестрой, с семьёй) · со мной / с тобой / с ним / с ней (pronombres)", en: "Company: С + instrumental (с другом, с сестрой, с семьёй) · со мной / с тобой / с ним / с ней (pronouns)" },
      ],
      examples: [
        { ru: "— С кем ты был в кино? — Я был с другом.", es: "— ¿Con quién estuviste en el cine? — Estuve con un amigo.", en: "— Who were you at the cinema with? — I was with a friend." },
        { ru: "— С кем она была в театре? — Она была с сестрой.", es: "— ¿Con quién estuvo ella en el teatro? — Estuvo con su hermana.", en: "— Who was she at the theatre with? — She was with her sister." },
        { ru: "— С кем вы были в музее? — Мы были с преподавателем.", es: "— ¿Con quienes estuvieron en el museo? — Estuvimos con el profesor.", en: "— Who were you at the museum with? — We were with the teacher." },
        { ru: "— С кем они гуляли? — Они гуляли с детьми.", es: "— ¿Con quienes pasearon? — Pasearon con los niños.", en: "— Who were they walking with? — They were walking with the children." },
      ],
      linkTheory: {
        kind: "case",
        targetId: "instrumental",
        anchor: "instrumental-company",
        label: { es: "Caso instrumental (compañía «с») en Teoría", en: "Instrumental case (company 'с') in Theory" },
      },
    },
    {
      id: "l10-f-instrument",
      title: {
        es: "¿Con qué escribes? — Escribo con bolígrafo / con lápiz.",
        en: "What do you write with? — I write with a pen / with a pencil.",
      },
      patternRu: "Чем + {pronombre} + глагол? — {instrumento instr.}.",
      pattern: {
        es: "¿Con qué + pronombre + verbo? — instrumental sin preposición (ручкой, карандашом, ложкой): el medio o instrumento con que se hace la acción.",
        en: "With what + pronoun + verb? — instrumental with no preposition (ручкой, карандашом, ложкой): the means or instrument with which the action is done.",
      },
      slots: [
        { es: "Verbo de acción (писать, есть, рисовать, резать)", en: "Action verb (писать, есть, рисовать, резать)" },
        { es: "Instrumento en instrumental: ручкой (bolígrafo) · карандашом (lápiz) · ложкой (cuchara) · вилкой (tenedor)", en: "Instrument in the instrumental: ручкой (pen) · карандашом (pencil) · ложкой (spoon) · вилкой (fork)" },
      ],
      examples: [
        { ru: "— Чем ты пишешь? — Я пишу ручкой.", es: "— ¿Con qué escribes? — Escribo con bolígrafo.", en: "— What do you write with? — I write with a pen." },
        { ru: "— Чем он рисует? — Он рисует карандашом.", es: "— ¿Con qué dibuja él? — Dibuja con lápiz.", en: "— What does he draw with? — He draws with a pencil." },
        { ru: "— Чем вы едите суп? — Я ем ложкой.", es: "— ¿Con qué comen la sopa? — Como con cuchara.", en: "— What do you eat the soup with? — I eat with a spoon." },
        { ru: "— Чем она режет хлеб? — Она режет ножом.", es: "— ¿Con qué corta el pan? — Corta con cuchillo.", en: "— What does she cut the bread with? — She cuts with a knife." },
      ],
      linkTheory: {
        kind: "case",
        targetId: "instrumental",
        anchor: "instrumental-endings",
        label: { es: "Caso instrumental (instrumento Чем?) en Teoría", en: "Instrumental case (instrument Чем?) in Theory" },
      },
    },
    {
      id: "l10-f-profession",
      title: {
        es: "¿De qué trabaja tu madre? — Trabaja como médica. / Él era estudiante.",
        en: "What does your mother work as? — She works as a doctor. / He was a student.",
      },
      patternRu: "Кем + {pronombre} + работать / быть (pasado)? — {profesión instr.}.",
      pattern: {
        es: "¿De qué + pronombre + работать / был? — instrumental de la profesión (работает врачом, был студентом): el ruso no usa «como».",
        en: "What + pronoun + работать / был? — instrumental of the profession (работает врачом, был студентом): Russian doesn't use 'as'.",
      },
      slots: [
        { es: "Verbo: работать (trabajar como) · быть en pasado (был / была — era de profesión)", en: "Verb: работать (work as) · быть in the past (был / была — was by profession)" },
        { es: "Profesión en instrumental: врачом (médico) · учителем (profesor) · инженером (ingeniero) · студенткой (estudiante, f)", en: "Profession in the instrumental: врачом (doctor) · учителем (teacher) · инженером (engineer) · студенткой (student, f)" },
      ],
      examples: [
        { ru: "— Кем работает ваша мама? — Она работает врачом.", es: "— ¿De qué trabaja su madre? — Trabaja como médica.", en: "— What does your mother work as? — She works as a doctor." },
        { ru: "— Кем работает твой брат? — Он работает инженером.", es: "— ¿De qué trabaja tu hermano? — Trabaja como ingeniero.", en: "— What does your brother work as? — He works as an engineer." },
        { ru: "— Кем ты был раньше? — Я был студентом.", es: "— ¿Qué eras antes? — Era estudiante.", en: "— What were you before? — I was a student." },
        { ru: "— Кем работает твоя сестра? — Она работает учительницей.", es: "— ¿De qué trabaja tu hermana? — Trabaja como profesora.", en: "— What does your sister work as? — She works as a teacher." },
      ],
      linkTheory: {
        kind: "case",
        targetId: "instrumental",
        anchor: "instrumental-profession",
        label: { es: "Caso instrumental (profesión/predicado) en Teoría", en: "Instrumental case (profession/predicate) in Theory" },
      },
    },
  ],

  // ---------- 3. SÍNTESIS ----------
  synthesis: {
    title: {
      es: "Síntesis — Урок 10: el instrumental en acción (transporte, compañía, profesión)",
      en: "Synthesis — Lesson 10: the instrumental in action (transport, company, profession)",
    },
    paragraphs: [
      /* __L10_PARAGRAPHS__ */
      {
        es: "El Урок 10 presenta un solo caso — el instrumental (творительный падеж) — que se despliega en cuatro papeles: el medio o instrumento (Чем? — ручкой), el transporte (НА + instrumental — на автобусе), la compañía (С + instrumental — с другом) y el predicado de profesón o estado (был студентом, работает врачом). Una terminación (-ом / -ой / -ем / -ей) cubre los cuatro usos, lo que convierte al instrumental en el caso más rentable del nivel A1: aprender una declinación desbloquea transporte, compañía y profesión de golpe. Una frase del урок como «Я езжу в университет на автобусе с другом» encadena movimiento (Урок 9), dirección acusativa (Урок 9) y medio + compañía instrumentales (Урок 10).",
        en: "Lesson 10 introduces a single case — the instrumental (творительный падеж) — that unfolds in four roles: means or instrument (Чем? — ручкой), transport (НА + instrumental — на автобусе), company (С + instrumental — с другом) and the predicate of profession or state (был студентом, работает врачом). One ending (-ом / -ой / -ем / -ей) covers all four uses, which makes the instrumental the most profitable case at A1: learning one declension unlocks transport, company and profession at once. A lesson sentence like 'Я езжу в университет на автобусе с другом' chains motion (Lesson 9), accusative direction (Lesson 9) and instrumental means + company (Lesson 10).",
      },
      {
        es: "La pieza que más cuesta es la regla de sibilantes: tras ж, ч, ш, щ, ц, si la terminación no lleva acento, -ом/-ой se vuelven -ем/-ей (товарищ → товарищем, задача → задачей); si lo lleva, se mantienen (врач → врачом, свеча → свечой). El segundo foco de error es elegir la preposición correcta: «на автобусе» (transporte, НА + instr.) frente a «в автобусе» (ubicación, dentro del autobús, В + preposicional); y «с другом» (compañía, С + instr.) frente a sin preposición cuando es instrumento puro (ручкой, no «с ручкой»). Y el tercer detalle: el instrumental copia el género de la PALABRA, no del sujeto — así «мама (f) работает врачом (forma m)» porque «врач» es masculino.",
        en: "The hardest piece is the sibilant rule: after ж, ч, ш, щ, ц, if the ending is unstressed, -ом/-ой become -ем/-ей (товарищ → товарищем, задача → задачей); if stressed, they stay (врач → врачом, свеча → свечой). The second error hotspot is choosing the right preposition: 'на автобусе' (transport, НА + instr.) vs 'в автобусе' (location, inside the bus, В + prepositional); and 'с другом' (company, С + instr.) vs no preposition when it's a pure instrument (ручкой, not 'с ручкой'). And the third detail: the instrumental copies the gender of the WORD, not the subject — so 'мама (f) работает врачом (m-form)' because 'врач' is masculine.",
      },
      {
        es: "El instrumental cierra un círculo con el Урок 9: allí aprendiste el pasado de БЫТЬ (был / была) y los verbos de movimiento (ездить / ходить); aquí añades el caso que esos verbos rigen en sus complementos. Así «был» del Урок 9 se vuelve «был студентом» (predicado instrumental) en el 10, y «ездить» se vuelve «ездить на автобусе» (medio instrumental). Y los pronombres personales adquieren formas instrumentales opacas — мной, тобой, им, ей, нами, вами, ими — que hay que aprender aparte y que dan pie a «со мной», «с тобой», «с ними». Dominar pasado (L9) + movimiento (L9) + instrumental de medio, compañía, transporte y profesón (L10) permite contar una jornada completa: «Вчера я ездил в университет на метро с другом, был студентом, а теперь работаю инженером».",
        en: "The instrumental closes a circle with Lesson 9: there you learned the past of БЫТЬ (был / была) and the motion verbs (ездить / ходить); here you add the case those verbs govern in their complements. So 'был' from Lesson 9 becomes 'был студентом' (instrumental predicate) in 10, and 'ездить' becomes 'ездить на автобусе' (instrumental means). And personal pronouns acquire opaque instrumental forms — мной, тобой, им, ей, нами, вами, ими — that must be learned separately and give rise to 'со мной', 'с тобой', 'с ними'. Mastering past (L9) + motion (L9) + instrumental of means, company, transport and profession (L10) lets you tell a full day: 'Вчера я ездил в университет на метро с другом, был студентом, а теперь работаю инженером'.",
      },
    ],
    algorithm: {
      title: { es: "Algoritmo: cómo vas, con quién y de qué trabajas", en: "Algorithm: how you go, with whom and what you work as" },
      intro: {
        es: "Cinco pasos para ensamblar una frase del Урок 10 sin errores: sujeto → verbo (movimiento / ser / trabajar) → medio o compañía (instrumental) → transporte (НА + instr.) → cuándo.",
        en: "Five steps to assemble a Lesson 10 sentence without errors: subject → verb (motion / be / work) → means or company (instrumental) → transport (НА + instr.) → when.",
      },
      steps: [
        {
          id: "s1",
          num: 1,
          question: { es: "¿Quién hace la acción?", en: "Who does the action?" },
          guidance: { es: "Elige el sujeto en nominativo: я / он / она / мы / мама / Антон.", en: "Pick the subject in the nominative: я / он / она / мы / мама / Антон." },
          validation: { es: "✓ El sujeto va en nominativo; el instrumental lo llevan los COMPLEMENTOS, no el sujeto.", en: "✓ The subject is in the nominative; the instrumental is on the COMPLEMENTS, not the subject." },
        },
        {
          id: "s2",
          num: 2,
          question: { es: "¿Qué verbo rige la frase?", en: "Which verb governs the sentence?" },
          guidance: { es: "El verbo decide qué papel cumple el instrumental: movimiento (ездить / ходить), ser-estado en pasado (был / была) o trabajar (работать).", en: "The verb decides the role of the instrumental: motion (ездить / ходить), past be-state (был / была) or work (работать)." },
          branches: [
            { id: "b1", label: { es: "Movimiento (cómo vas)", en: "Motion (how you go)" }, leadsTo: { es: "→ paso 3 con НА + instrumental (transporte)", en: "→ step 3 with НА + instrumental (transport)" } },
            { id: "b2", label: { es: "Ser / estar en pasado", en: "Be in the past" }, leadsTo: { es: "→ paso 4 con был + predicado instrumental (был студентом)", en: "→ step 4 with был + instrumental predicate (был студентом)" } },
            { id: "b3", label: { es: "Trabajar (profesión)", en: "Work (profession)" }, leadsTo: { es: "→ paso 4 con работает + instrumental (работает врачом)", en: "→ step 4 with работает + instrumental (работает врачом)" } },
            { id: "b4", label: { es: "Compañía (con quién)", en: "Company (with whom)" }, leadsTo: { es: "→ paso 3 con С + instrumental (с другом)", en: "→ step 3 with С + instrumental (с другом)" } },
          ],
          validation: { es: "✓ ездить/ходить → НА + instr.; быть (pasado) → predicado instr.; работать → profesión instr.; acción acompañada → С + instr.", en: "✓ ездить/ходить → НА + instr.; быть (past) → predicate instr.; работать → profession instr.; accompanied action → С + instr." },
        },
        {
          id: "s3",
          num: 3,
          question: { es: "¿Con qué medio o con quién? (Чем? / С кем?)", en: "By what means or with whom? (Чем? / С кем?)" },
          guidance: { es: "Transporte → НА + instrumental (на автобусе, на метро, на машине). Compañía → С + instrumental (с другом, с сестрой). Instrumento puro → instrumental sin preposición (ручкой, ложкой).", en: "Transport → НА + instrumental (на автобусе, на метро, на машине). Company → С + instrumental (с другом, с сестром). Pure instrument → instrumental with no preposition (ручкой, ложкой)." },
          branches: [
            { id: "b5", label: { es: "transporte", en: "transport" }, leadsTo: { es: "→ НА + instrumental (на чём?)", en: "→ НА + instrumental (на чём?)" } },
            { id: "b6", label: { es: "compañía", en: "company" }, leadsTo: { es: "→ С + instrumental (с кем?)", en: "→ С + instrumental (с кем?)" } },
            { id: "b7", label: { es: "instrumento", en: "instrument" }, leadsTo: { es: "→ instrumental puro (чем?)", en: "→ bare instrumental (чем?)" } },
          ],
          validation: { es: "✓ «метро» no se declina (indeclinable): на метро. «такси» tampoco: на такси. Los demás sí: на автобусе, на трамвае.", en: "✓ 'метро' is indeclinable: на метро. 'такси' too: на такси. The rest decline: на автобусе, на трамвае." },
        },
        {
          id: "s4",
          num: 4,
          question: { es: "¿Cuál es la terminación correcta?", en: "Which ending is correct?" },
          guidance: { es: "Declina por género y número: m cons. → -ом (студентом), m -й/-ь → -ем/-ём (музеем, словарём), f -а → -ой (книгой), f -я/-ь → -ей/-ью (неделей, тетрадью); plural → -ами/-ями. Sibilante (ж/ч/ш/щ/ц) sin acento → -ем/-ей.", en: "Decline by gender and number: m cons. → -ом (студентом), m -й/-ь → -ем/-ём (музеем, словарём), f -а → -ой (книгой), f -я/-ь → -ей/-ью (неделей, тетрадью); plural → -ами/-ями. Sibilant (ж/ч/ш/щ/ц) unstressed → -ем/-ей." },
          validation: { es: "✓ Acento en la terminación → -ом/-ой (врачом, свечой); sin acento tras sibilante → -ем/-ей (товарищем, задачей).", en: "✓ Stress on the ending → -ом/-ой (врачом, свечой); unstressed after sibilant → -ем/-ей (товарищем, задачей)." },
        },
        {
          id: "s5",
          num: 5,
          question: { es: "¿Cuándo? (opcional)", en: "When? (optional)" },
          guidance: { es: "Estación o momento del día en instrumental adverbial: летом (en verano), утром (por la mañana), вечером (por la tarde); o ayer (вчера, Урок 9).", en: "Season or time of day as adverbial instrumental: летом (in summer), утром (in the morning), вечером (in the evening); or yesterday (вчера, Lesson 9)." },
          validation: { es: "✓ летом / осенью / зимой / весной son adverbios de estación en instrumental fijo (sin preposición).", en: "✓ летом / осенью / зимой / весной are fixed season adverbs in the instrumental (no preposition)." },
        },
      ],
    },
    formulaBlock: {
      slots: [
        { role: "noun", label: { es: "Sujeto (nominativo)", en: "Subject (nominative)" } },
        { role: "verb", symbol: "+", label: { es: "Verbo (ездить / быть / работать)", en: "Verb (ездить / быть / работать)" } },
        { role: "noun", symbol: "+", label: { es: "Complemento en instrumental (НА / С + instr. o instr. puro)", en: "Complement in the instrumental (НА / С + instr. or bare instr.)" } },
      ],
      message: {
        es: "Cada pieza encaja: el sujeto va en nominativo; el verbo rige el instrumental del medio (Чем?), la compañía (С кем?), el transporte (НА чём?) o el predicado/profesión (был / работает + кем?). La declinación copia el género: -ом / -ем (m), -ой / -ей (f), -ами / -ями (pl.).",
        en: "Each piece fits: the subject is in the nominative; the verb governs the instrumental of means (Чем?), company (С кем?), transport (НА чём?) or the predicate/profession (был / работает + кем?). The declension copies the gender: -ом / -ем (m), -ой / -ей (f), -ами / -ями (pl.).",
      },
      example: [
        { role: "pron", ru: "Я", gloss: { es: "yo", en: "I" } },
        { role: "verb", ru: "езжу", gloss: { es: "voy (en vehículo, hábito)", en: "go (by vehicle, habit)" } },
        { role: "prep", ru: "на", gloss: { es: "en/sobre (prep.)", en: "on/at (prep.)" } },
        { role: "noun", ru: "автобусе", gloss: { es: "autobús (prep.)", en: "bus (prep.)" } },
      ],
      exampleGloss: { es: "Yo voy en autobús.", en: "I go by bus." },
    },
    buildChains: [
      /* __L10_CHAINS__ */
      {
        id: "bc-basic",
        title: { es: "Frase mínima: sujeto + trabajar + profesión (instr.)", en: "Minimal sentence: subject + work + profession (instr.)" },
        level: "basic",
        steps: [
          { ru: "Моя мама", es: "Mi madre (sujeto, nominativo)", en: "My mother (subject, nominative)" },
          { ru: "работает", es: "trabaja — presente, 3ª sg.", en: "works — present, 3rd sg." },
          { ru: "врачом", es: "como médica — профессия en instrumental (-ом)", en: "as a doctor — profession in the instrumental (-ом)" },
          { ru: "Моя мама работает врачом.", es: "Mi madre trabaja como médica.", en: "My mother works as a doctor." },
        ],
        coloredExample: [
          { role: "pron", ru: "Моя", gloss: { es: "mi (f)", en: "my (f)" } },
          { role: "noun", ru: "мама", gloss: { es: "mamá", en: "mom" } },
          { role: "verb", ru: "работает", gloss: { es: "trabaja", en: "works" } },
          { role: "noun", ru: "врачом", gloss: { es: "como médica (instr.)", en: "as a doctor (instr.)" } },
        ],
        coloredExampleGloss: { es: "Mi madre trabaja como médica.", en: "My mother works as a doctor." },
      },
      {
        id: "bc-medium",
        title: { es: "Transporte: movimiento + НА + instrumental", en: "Transport: motion + НА + instrumental" },
        level: "medium",
        steps: [
          { ru: "Я", es: "Yo (sujeto)", en: "I (subject)" },
          { ru: "езжу", es: "voy (en vehículo, hábito) — ездить, Урок 9", en: "go (by vehicle, habit) — ездить, Lesson 9" },
          { ru: "в университет", es: "a la universidad — acus. de dirección (m inanimado, sin cambio)", en: "to the university — accusative of direction (inanimate m, no change)" },
          { ru: "на автобусе", es: "en autobús — НА + instrumental (автобус → автобусе)", en: "by bus — НА + instrumental (автобус → автобусе)" },
          { ru: "Я езжу в университет на автобусе.", es: "Voy a la universidad en autobús.", en: "I go to the university by bus." },
        ],
        coloredExample: [
          { role: "pron", ru: "Я", gloss: { es: "yo", en: "I" } },
          { role: "verb", ru: "езжу", gloss: { es: "voy (vehículo)", en: "go (vehicle)" } },
          { role: "prep", ru: "в", gloss: { es: "en/a (prep.)", en: "in/to (prep.)" } },
          { role: "noun", ru: "университет", gloss: { es: "universidad (acus.)", en: "university (acc.)" } },
          { role: "prep", ru: "на", gloss: { es: "en/sobre (prep.)", en: "on/at (prep.)" } },
          { role: "noun", ru: "автобусе", gloss: { es: "autobús (prep.)", en: "bus (prep.)" } },
        ],
        coloredExampleGloss: { es: "Voy a la universidad en autobús.", en: "I go to the university by bus." },
      },
      {
        id: "bc-advanced",
        title: { es: "Pasado + transporte (indeclinable) + compañía", en: "Past + transport (indeclinable) + company" },
        level: "advanced",
        steps: [
          { ru: "Вчера я", es: "Ayer yo (sujeto + cuándo — Урок 9)", en: "Yesterday I (subject + when — Lesson 9)" },
          { ru: "ездил", es: "fui (en vehículo, ida y vuelta) — ездить en pasado (m, -л)", en: "went (by vehicle, round trip) — ездить in the past (m, -л)" },
          { ru: "в кино", es: "al cine — acus. de dirección (кино, inanimado, sin cambio)", en: "to the cinema — accusative of direction (кино, inanimate, no change)" },
          { ru: "на метро", es: "en metro — НА + метро (indeclinable, forma fija)", en: "by metro — НА + метро (indeclinable, fixed form)" },
          { ru: "с другом", es: "con un amigo — С + instrumental (друг → другом)", en: "with a friend — С + instrumental (друг → другом)" },
          { ru: "Вчера я ездил в кино на метро с другом.", es: "Ayer fui al cine en metro con un amigo.", en: "Yesterday I went to the cinema by metro with a friend." },
        ],
        coloredExample: [
          { role: "adv", ru: "Вчера", gloss: { es: "ayer", en: "yesterday" } },
          { role: "pron", ru: "я", gloss: { es: "yo", en: "I" } },
          { role: "verb", ru: "ездил", gloss: { es: "fui (vehículo)", en: "went (vehicle)" } },
          { role: "prep", ru: "в", gloss: { es: "en/a (prep.)", en: "in/to (prep.)" } },
          { role: "noun", ru: "кино", gloss: { es: "cine", en: "cinema" } },
          { role: "prep", ru: "на", gloss: { es: "en/sobre (prep.)", en: "on/at (prep.)" } },
          { role: "noun", ru: "метро", gloss: { es: "metro", en: "metro" } },
          { role: "prep", ru: "с", gloss: { es: "con (prep.)", en: "with (prep.)" } },
          { role: "noun", ru: "другом", gloss: { es: "amigo (instr.)", en: "friend (instr.)" } },
        ],
        coloredExampleGloss: { es: "Ayer fui al cine en metro con un amigo.", en: "Yesterday I went to the cinema by metro with a friend." },
      },
      {
        id: "bc-expert",
        title: { es: "Mujer + estación + pasado + dirección + transporte + compañía + predicado", en: "Female + season + past + direction + transport + company + predicate" },
        level: "advanced",
        steps: [
          { ru: "Летом моя сестра", es: "En verano mi hermana (estación instr. + sujeto f)", en: "In summer my sister (season instr. + subject f)" },
          { ru: "ездила", es: "fue (en vehículo, ida y vuelta) — ездить en pasado (f, -ла)", en: "went (by vehicle, round trip) — ездить in the past (f, -ла)" },
          { ru: "в Москву", es: "a Moscú — acus. de dirección (Москва → Москву, f -а → -у)", en: "to Moscow — accusative of direction (Москва → Москву, f -а → -у)" },
          { ru: "на поезде", es: "en tren — НА + instrumental (поезд → поезде)", en: "by train — НА + instrumental (поезд → поезде)" },
          { ru: "с подругой", es: "con una amiga — С + instrumental (подруга → подругой, f -а → -ой)", en: "with a friend — С + instrumental (подруга → подругой, f -а → -ой)" },
          { ru: "и была студенткой", es: "y era estudiante — БЫТЬ pasado (f, была) + predicado instr. (студентка → студенткой)", en: "and was a student — БЫТЬ past (f, была) + predicate instr. (студентка → студенткой)" },
          { ru: "Летом моя сестра ездила в Москву на поезде с подругой и была студенткой.", es: "En verano mi hermana fue a Moscú en tren con una amiga y era estudiante.", en: "In summer my sister went to Moscow by train with a friend and was a student." },
        ],
        coloredExample: [
          { role: "adv", ru: "Летом", gloss: { es: "en verano", en: "in summer" } },
          { role: "pron", ru: "моя", gloss: { es: "mi (f)", en: "my (f)" } },
          { role: "noun", ru: "сестра", gloss: { es: "hermana (nom.)", en: "sister (nom.)" } },
          { role: "verb", ru: "ездила", gloss: { es: "fue (vehículo)", en: "went (vehicle)" } },
          { role: "prep", ru: "в", gloss: { es: "en/a (prep.)", en: "in/to (prep.)" } },
          { role: "noun", ru: "Москву", gloss: { es: "Moscú (acus.)", en: "Moscow (acc.)" } },
          { role: "prep", ru: "на", gloss: { es: "en/sobre (prep.)", en: "on/at (prep.)" } },
          { role: "noun", ru: "поезде", gloss: { es: "tren (prep.)", en: "train (prep.)" } },
          { role: "prep", ru: "с", gloss: { es: "con (prep.)", en: "with (prep.)" } },
          { role: "noun", ru: "подругой", gloss: { es: "amiga (instr.)", en: "friend f (instr.)" } },
          { role: "connector", ru: "и", gloss: { es: "y", en: "and" } },
          { role: "verb", ru: "была", gloss: { es: "estuvo/fue (f)", en: "was (f)" } },
          { role: "noun", ru: "студенткой", gloss: { es: "estudiante (predicado instr.)", en: "a student (predicate instr.)" } },
        ],
        coloredExampleGloss: { es: "En verano mi hermana fue a Moscú en tren con una amiga y era estudiante.", en: "In summer my sister went to Moscow by train with a friend and was a student." },
      },
    ],
  },

  // ---------- 4. EJERCICIOS TEMÁTICOS ----------
  exercises: {
    themes: [
      /* __L10_EX__ */
      {
        id: "l10-ex-instr",
        title: { es: "Творительный: declinación (-ом / -ой / -ем / -ей)", en: "Instrumental: declension (-ом / -ой / -ем / -ей)" },
        desc: { es: "Declina sustantivos y adjetivos al instrumental y aplica la regla de sibilantes.", en: "Decline nouns and adjectives to the instrumental and apply the sibilant rule." },
        items: [
          {
            kind: "choice",
            id: "l10-i1",
            context: { es: "Чем? (ручка)", en: "Чем? (ручка)" },
            sentenceRu: "Я пишу ___.",
            sentence: { es: "Escribo ___.", en: "I write ___." },
            options: ["ручкой", "ручке", "ручку", "ручки"],
            answer: "ручкой",
            explanation: { es: "femenino -а → -ой: ручкой (instrumental puro, sin preposición).", en: "feminine -а → -ой: ручкой (bare instrumental, no preposition)." },
          },
          {
            kind: "fill",
            id: "l10-i2",
            ruTemplate: "Я ем суп ___ (ложка).",
            answer: "ложкой",
            hint: { es: "femenino -а → -ой: ложкой.", en: "feminine -а → -ой: ложкой." },
            options: ["ложкой", "ложке", "ложку", "ложки"],
          },
          {
            kind: "error",
            id: "l10-i3",
            sentenceRu: "Я пишу новый ручкой.",
            errorWord: "новый",
            fixWord: "новой",
            explanation: { es: "«ручка» (femenino) → el adjetivo va en -ой: новой ручкой (no «новый»).", en: "'ручка' (feminine) → the adjective goes in -ой: новой ручкой (not 'новый')." },
          },
          {
            kind: "translate",
            id: "l10-i4",
            es: "Contemplo el mar azul.",
            answer: "Я любуюсь синим морем.",
            accept: ["Я любуюсь синим морем", "Любуюсь синим морем"],
            hint: { es: "neutro -е → -ем (морем); adjetivo. blando -им (синим).", en: "neuter -е → -ем (морем); soft adjective. -им (синим)." },
          },
          {
            kind: "match",
            id: "l10-i5",
            adjRu: "новый",
            nounRu: "карандаш",
            gender: "m",
            gloss: { es: "lápiz nuevo", en: "new pencil" },
          },
          {
            kind: "match",
            id: "l10-i8",
            adjRu: "синее",
            nounRu: "море",
            gender: "n",
            gloss: { es: "mar azul", en: "blue sea" },
          },
          {
            kind: "match",
            id: "l10-c8",
            adjRu: "старые",
            nounRu: "дома",
            gender: "pl",
            gloss: { es: "casas viejas", en: "old houses" },
          },
          {
            kind: "qa",
            id: "l10-i6",
            qRu: "Чем ты пишешь?",
            aRu: "Я пишу ручкой.",
            qGloss: { es: "¿Con qué escribes?", en: "What do you write with?" },
            aGloss: { es: "Escribo con bolígrafo.", en: "I write with a pen." },
          },
        ],
      },
      {
        id: "l10-ex-transport",
        title: { es: "Транспорт: НА + instrumental (на чём?)", en: "Transport: НА + instrumental (на чём?)" },
        desc: { es: "Construye el medio de transporte con НА + instrumental; cuida los indeclinables (метро, такси).", en: "Build the means of transport with НА + instrumental; mind the indeclinables (метро, такси)." },
        items: [
          {
            kind: "choice",
            id: "l10-t1",
            context: { es: "на чём? (автобус)", en: "на чём? (автобус)" },
            sentenceRu: "Я езжу ___.",
            sentence: { es: "Voy ___.", en: "I go ___." },
            options: ["на автобусе", "в автобусе", "на автобус", "автобусе"],
            answer: "на автобусе",
            explanation: { es: "НА + instrumental: автобус → на автобусе. «в автобусе» = ubicación (dentro).", en: "НА + instrumental: автобус → на автобусе. 'в автобусе' = location (inside)." },
          },
          {
            kind: "fill",
            id: "l10-t2",
            ruTemplate: "Я езжу ___ (метро).",
            answer: "на метро",
            hint: { es: "НА + метро (indeclinable, forma fija).", en: "НА + метро (indeclinable, fixed form)." },
            options: ["на метро", "в метро", "на метре", "метром"],
          },
          {
            kind: "error",
            id: "l10-t3",
            sentenceRu: "Я хожу в школу на ноге.",
            errorWord: "на ноге",
            fixWord: "пешком",
            explanation: { es: "«A pie» = пешком (adverbio fijo), no «на ноге».", en: "'On foot' = пешком (fixed adverb), not 'на ноге'." },
          },
          {
            kind: "translate",
            id: "l10-t4",
            es: "Voy al trabajo en metro.",
            answer: "Я езжу на работу на метро.",
            accept: ["Я езжу на работу на метро", "Езжу на работу на метро"],
            hint: { es: "«al trabajo» = на работу (НА + acusativo, dirección); «en metro» = на метро (НА + instrumental, medio).", en: "'to work' = на работу (НА + accusative, direction); 'by metro' = на метро (НА + instrumental, means)." },
          },
          {
            kind: "order",
            id: "l10-t5",
            words: ["Я", "езжу", "в", "университет", "на", "автобусе"],
            sentence: { es: "Voy a la universidad en autobús.", en: "I go to the university by bus." },
          },
          {
            kind: "qa",
            id: "l10-t6",
            qRu: "Как вы ездите в университет?",
            aRu: "Я езжу на автобусе.",
            qGloss: { es: "¿Cómo vas a la universidad?", en: "How do you get to the university?" },
            aGloss: { es: "Voy en autobús.", en: "I go by bus." },
          },
        ],
      },
      {
        id: "l10-ex-company",
        title: { es: "Компания: С + instrumental (с кем?)", en: "Company: С + instrumental (с кем?)" },
        desc: { es: "Construye la compañía con С + instrumental; usa los pronombres (со мной, с тобой, с ней).", en: "Build company with С + instrumental; use the pronouns (со мной, с тобой, с ней)." },
        items: [
          {
            kind: "choice",
            id: "l10-c1",
            context: { es: "с кем? (друг)", en: "с кем? (друг)" },
            sentenceRu: "Я был в кино ___.",
            sentence: { es: "Estuve en el cine ___.", en: "I was at the cinema ___." },
            options: ["с другом", "с друге", "с другу", "с друзьями"],
            answer: "с другом",
            explanation: { es: "друг → другом (masculino cons. -ом): с другом.", en: "друг → другом (masculine cons. -ом): с другом." },
          },
          {
            kind: "fill",
            id: "l10-c2",
            ruTemplate: "Я гуляю ___ (сестра).",
            answer: "с сестрой",
            hint: { es: "сестра (femenino -а) → -ой: с сестрой.", en: "сестра (feminine -а) → -ой: с сестрой." },
            options: ["с сестрой", "с сестру", "с сестре", "с сёстрами"],
          },
          {
            kind: "error",
            id: "l10-c3",
            sentenceRu: "Антон был в театре с мне.",
            errorWord: "с мне",
            fixWord: "со мной",
            explanation: { es: "«yo» → instrumental мной; tras «с» → со мной (eufonía ante мн-).", en: "'I' → instrumental мной; after 'с' → со мной (euphony before мн-)." },
          },
          {
            kind: "translate",
            id: "l10-c4",
            es: "Estuve en el cine contigo.",
            answer: "Я был в кино с тобой.",
            accept: ["Я был в кино с тобой", "Был в кино с тобой"],
            hint: { es: "«contigo» = с тобой (ты → тобой).", en: "'with you' = с тобой (ты → тобой)." },
          },
          {
            kind: "match",
            id: "l10-c5",
            adjRu: "хорошая",
            nounRu: "подруга",
            gender: "f",
            gloss: { es: "buena amiga", en: "good friend (f)" },
          },
          {
            kind: "qa",
            id: "l10-c6",
            qRu: "С кем ты был в кино?",
            aRu: "Я был с другом.",
            qGloss: { es: "¿Con quién estuviste en el cine?", en: "Who were you at the cinema with?" },
            aGloss: { es: "Estuve con un amigo.", en: "I was with a friend." },
          },
        ],
      },
      /* __L10_EX2__ */
      {
        id: "l10-ex-predicate",
        title: { es: "Предикат: был + instrumental", en: "Predicate: был + instrumental" },
        desc: { es: "Pon el predicado nominal en instrumental tras был / была / были (en pasado).", en: "Put the nominal predicate in the instrumental after был / была / были (in the past)." },
        items: [
          {
            kind: "choice",
            id: "l10-pr1",
            context: { es: "он, быть, студент", en: "он, быть, студент" },
            sentenceRu: "Он был ___.",
            sentence: { es: "Él era ___.", en: "He was ___." },
            options: ["студентом", "студент", "студенту", "студенты"],
            answer: "студентом",
            explanation: { es: "был + predicado instrumental: студент → студентом.", en: "был + instrumental predicate: студент → студентом." },
          },
          {
            kind: "fill",
            id: "l10-pr2",
            ruTemplate: "Она была ___ (студентка).",
            answer: "студенткой",
            hint: { es: "была (femenino) + студентка → -ой: студенткой.", en: "была (feminine) + студентка → -ой: студенткой." },
            options: ["студенткой", "студентка", "студентку", "студентке"],
          },
          {
            kind: "error",
            id: "l10-pr3",
            sentenceRu: "Мой папа был инженер.",
            errorWord: "инженер",
            fixWord: "инженером",
            explanation: { es: "Tras «был» el predicado va en instrumental: инженер → инженером.", en: "After 'был' the predicate is in the instrumental: инженер → инженером." },
          },
          {
            kind: "translate",
            id: "l10-pr4",
            es: "Mi madre era médica.",
            answer: "Моя мама была врачом.",
            accept: ["Моя мама была врачом", "Мама была врачом"],
            hint: { es: "была (femenino) + врач → врачом (sibilante con acento -ом).", en: "была (feminine) + врач → врачом (sibilant stressed -ом)." },
          },
          {
            kind: "choice",
            id: "l10-pr5",
            context: { es: "они, быть, друзья", en: "они, быть, друзья" },
            sentenceRu: "Они были ___.",
            sentence: { es: "Eran ___.", en: "They were ___." },
            options: ["друзьями", "друзья", "друзей", "другьями"],
            answer: "друзьями",
            explanation: { es: "были (plural) + друзья → -ями: друзьями.", en: "были (plural) + друзья → -ями: друзьями." },
          },
          {
            kind: "qa",
            id: "l10-pr6",
            qRu: "Кем ты был раньше?",
            aRu: "Я был студентом.",
            qGloss: { es: "¿Qué eras antes?", en: "What were you before?" },
            aGloss: { es: "Era estudiante.", en: "I was a student." },
          },
        ],
      },
      {
        id: "l10-ex-profession",
        title: { es: "Профессия: работать + instrumental", en: "Profession: работать + instrumental" },
        desc: { es: "Expresa la profesión con работать + instrumental (sin «como»).", en: "Express the profession with работать + instrumental (no 'as')." },
        items: [
          {
            kind: "choice",
            id: "l10-pf1",
            context: { es: "мама, работать, врач", en: "мама, работать, врач" },
            sentenceRu: "Моя мама работает ___.",
            sentence: { es: "Mi madre trabaja ___.", en: "My mother works ___." },
            options: ["врачом", "врач", "врачу", "врачем"],
            answer: "врачом",
            explanation: { es: "работать + instrumental: врач → врачом. El ruso no usa «como».", en: "работать + instrumental: врач → врачом. Russian doesn't use 'as'." },
          },
          {
            kind: "fill",
            id: "l10-pf2",
            ruTemplate: "Он работает ___ (инженер).",
            answer: "инженером",
            hint: { es: "masculino cons. → -ом: инженером.", en: "masculine cons. → -ом: инженером." },
            options: ["инженером", "инженер", "инженеру", "инженеры"],
          },
          {
            kind: "error",
            id: "l10-pf3",
            sentenceRu: "Мой брат работает как менеджер.",
            errorWord: "как менеджер",
            fixWord: "менеджером",
            explanation: { es: "El ruso no traduce «como»: работать + instrumental → менеджером.", en: "Russian doesn't translate 'as': работать + instrumental → менеджером." },
          },
          {
            kind: "translate",
            id: "l10-pf4",
            es: "Mi hermana trabaja como profesora.",
            answer: "Моя сестра работает учительницей.",
            accept: ["Моя сестра работает учительницей", "Сестра работает учительницей"],
            hint: { es: "учительница (femenino) → -ей: учительницей.", en: "учительница (feminine) → -ей: учительницей." },
          },
          {
            kind: "translate",
            id: "l10-pf5",
            es: "Antes yo era estudiante, y ahora trabajo como programador.",
            answer: "Раньше я был студентом, а теперь работаю программистом.",
            accept: ["Раньше я был студентом, а теперь работаю программистом", "Я был студентом, а теперь работаю программистом"],
            hint: { es: "был студентом (predicado instrumental) + работаю программистом (profesión instrumental).", en: "был студентом (predicate instrumental) + работаю программистом (profession instrumental)." },
          },
          {
            kind: "qa",
            id: "l10-pf6",
            qRu: "Кем работает ваша мама?",
            aRu: "Она работает врачом.",
            qGloss: { es: "¿De qué trabaja su madre?", en: "What does your mother work as?" },
            aGloss: { es: "Trabaja como médica.", en: "She works as a doctor." },
          },
        ],
      },
      {
        id: "l10-ex-prod",
        title: { es: "Producción: pasado + transporte + compañía + profesión", en: "Production: past + transport + company + profession" },
        desc: { es: "Cadenas multi-pieza que integran el Урок 10 con el pasado y el movimiento del Урок 9.", en: "Multi-piece chains integrating Lesson 10 with the past and motion of Lesson 9." },
        items: [
          {
            kind: "translate",
            id: "l10-x1",
            es: "Ayer fui a la universidad en autobús con un amigo.",
            answer: "Вчера я ездил в университет на автобусе с другом.",
            accept: ["Вчера я ездил в университет на автобусе с другом", "Я ездил вчера в университет на автобусе с другом"],
            hint: { es: "ездил (L9, masculino) + в университет (acusativo) + на автобусе (НА+instrumental) + с другом (С+instrumental).", en: "ездил (L9, masculine) + в университет (accusative) + на автобусе (НА+instrumental) + с другом (С+instrumental)." },
          },
          {
            kind: "translate",
            id: "l10-x2",
            es: "En verano mi hermana fue a Moscú en tren.",
            answer: "Летом моя сестра ездила в Москву на поезде.",
            accept: ["Летом моя сестра ездила в Москву на поезде", "Моя сестра ездила летом в Москву на поезде"],
            hint: { es: "летом (estación instrumental) + ездила (femenino, L9) + в Москву (acusativo femenino -а→-у) + на поезде (НА+instrumental).", en: "летом (season instrumental) + ездила (feminine, L9) + в Москву (accusative feminine -а→-у) + на поезде (НА+instrumental)." },
          },
          {
            kind: "order",
            id: "l10-x3",
            words: ["Летом", "моя", "сестра", "ездила", "в", "Москву", "на", "поезде", "с", "подругой"],
            sentence: { es: "En verano mi hermana fue a Moscú en tren con una amiga.", en: "In summer my sister went to Moscow by train with a friend." },
          },
          {
            kind: "error",
            id: "l10-x4",
            sentenceRu: "Моя мама работает врач.",
            errorWord: "врач",
            fixWord: "врачом",
            explanation: { es: "Tras «работает» la profesión va en instrumental: врач → врачом.", en: "After 'работает' the profession is in the instrumental: врач → врачом." },
          },
          {
            kind: "translate",
            id: "l10-x5",
            es: "¿Con qué escribes? — Escribo con bolígrafo.",
            answer: "Чем ты пишешь? — Я пишу ручкой.",
            accept: ["Чем ты пишешь? — Я пишу ручкой", "Чем ты пишешь? Я пишу ручкой", "Чем ты пишешь? Я пишу ручкой."],
            hint: { es: "Чем? (instrumental puro, sin «с») → ручкой.", en: "Чем? (bare instrumental, no 'с') → ручкой." },
          },
          {
            kind: "qa",
            id: "l10-x6",
            qRu: "На чём вы ездите в университет?",
            aRu: "Я езжу на автобусе.",
            qGloss: { es: "¿En qué vas a la universidad?", en: "What do you go to the university by?" },
            aGloss: { es: "Voy en autobús.", en: "I go by bus." },
          },
        ],
      },
    ],
  },

  // ---------- 5. TEST DEL УРОК (35 preguntas, solo escritura) ----------
  lessonTest: {
    title: { es: "Test — Урок 10: el caso instrumental", en: "Test — Lesson 10: the instrumental case" },
    desc: {
      es: "35 preguntas de respuesta libre, ordenadas de fácil a difícil. Al final recibes un diagnóstico con las áreas a reforzar.",
      en: "35 free-answer questions, ordered easy to hard. At the end you get a diagnosis with the areas to reinforce.",
    },
    questions: [
      /* __L10_TEST__ */
      // --- FÁCIL (1-12): formas aisladas ---
      { id: "l10-q1", difficulty: "easy", category: "instr", prompt: { es: "Instrumental de «студент» (sing.).", en: "Instrumental of 'студент' (sg.)." }, answer: "студентом" },
      { id: "l10-q2", difficulty: "easy", category: "instr", prompt: { es: "Instrumental de «книга» (sing.).", en: "Instrumental of 'книга' (sg.)." }, answer: "книгой" },
      { id: "l10-q3", difficulty: "easy", category: "instr", prompt: { es: "Instrumental de «ручка» (sing.).", en: "Instrumental of 'ручка' (sg.)." }, answer: "ручкой" },
      { id: "l10-q4", difficulty: "easy", category: "instr", prompt: { es: "Instrumental de «музей» (sing.).", en: "Instrumental of 'музей' (sg.)." }, answer: "музеем" },
      { id: "l10-q5", difficulty: "easy", category: "instr", prompt: { es: "Instrumental de «товарищ» (sing., sibilante).", en: "Instrumental of 'товарищ' (sg., sibilant)." }, answer: "товарищем", trap: { es: "Tras -щ- SIN acento → -ем: товарищем (no «товарищом»).", en: "After -щ- UNSTRESSED → -ем: товарищем (not 'товарищом')." } },
      { id: "l10-q6", difficulty: "easy", category: "instr", prompt: { es: "Instrumental de «словарь» (sing.).", en: "Instrumental of 'словарь' (sg.)." }, answer: "словарём", trap: { es: "masculino -ь con acento → -ём: словарём.", en: "masculine -ь stressed → -ём: словарём." } },
      { id: "l10-q7", difficulty: "easy", category: "transport", prompt: { es: "«en autobús».", en: "'by bus'." }, answer: "на автобусе" },
      { id: "l10-q8", difficulty: "easy", category: "transport", prompt: { es: "«en metro».", en: "'by metro'." }, answer: "на метро", trap: { es: "НА + метро (indeclinable): на метро. La preposición es НА, no «в».", en: "НА + метро (indeclinable): на метро. The preposition is НА, not 'в'." } },
      { id: "l10-q9", difficulty: "easy", category: "company", prompt: { es: "«con un amigo».", en: "'with a friend'." }, answer: "с другом" },
      { id: "l10-q10", difficulty: "easy", category: "company", prompt: { es: "«con la hermana».", en: "'with the sister'." }, answer: "с сестрой" },
      { id: "l10-q11", difficulty: "easy", category: "company", prompt: { es: "«conmigo».", en: "'with me'." }, answer: "со мной", trap: { es: "я → мной; tras «с» → со мной (eufonía ante мн-).", en: "я → мной; after 'с' → со мной (euphony before мн-)." } },
      { id: "l10-q12", difficulty: "easy", category: "profession", prompt: { es: "«de médico» (instrumental de «врач»).", en: "'as a doctor' (instrumental of 'врач')." }, answer: "врачом" },
      // --- MEDIO (13-26): completar / traducir corto ---
      { id: "l10-q13", difficulty: "medium", category: "instr", prompt: { es: "Completa: «Я пишу ___» (ручка).", en: "Fill in: 'Я пишу ___' (ручка)." }, answer: "ручкой" },
      { id: "l10-q14", difficulty: "medium", category: "instr", prompt: { es: "Completa: «Я ем суп ___» (ложка).", en: "Fill in: 'Я ем суп ___' (ложка)." }, answer: "ложкой" },
      { id: "l10-q15", difficulty: "medium", category: "instr", prompt: { es: "Completa: «Я любуюсь ___ морем» (синий).", en: "Fill in: 'Я любуюсь ___ морем' (синий)." }, answer: "синим", trap: { es: "Adj. blando neutro + instrumental → -им: синим (masculino/neutro blando).", en: "Soft adjective. neuter + instrumental → -им: синим (masculine/neuter soft)." } },
      { id: "l10-q16", difficulty: "medium", category: "transport", prompt: { es: "Completa: «Я езжу ___» (автобус).", en: "Fill in: 'Я езжу ___' (автобус)." }, answer: "на автобусе" },
      { id: "l10-q17", difficulty: "medium", category: "transport", prompt: { es: "Completa: «Я езжу ___» (метро).", en: "Fill in: 'Я езжу ___' (метро)." }, answer: "на метро" },
      { id: "l10-q18", difficulty: "medium", category: "transport", prompt: { es: "Completa: «Я хожу в школу ___» (a pie).", en: "Fill in: 'Я хожу в школу ___' (on foot)." }, answer: "пешком", trap: { es: "«A pie» = пешком (adverbio fijo), no «на ноге» ni «ногой».", en: "'On foot' = пешком (fixed adverb), not 'на ноге' or 'ногой'." } },
      { id: "l10-q19", difficulty: "medium", category: "company", prompt: { es: "Completa: «Я был в кино ___» (друг).", en: "Fill in: 'Я был в кино ___' (друг)." }, answer: "с другом" },
      { id: "l10-q20", difficulty: "medium", category: "company", prompt: { es: "Completa: «Я гуляю ___» (сестра).", en: "Fill in: 'Я гуляю ___' (сестра)." }, answer: "с сестрой" },
      { id: "l10-q21", difficulty: "medium", category: "company", prompt: { es: "Completa: «Антон был в театре ___» (я).", en: "Fill in: 'Антон был в театре ___' (я)." }, answer: "со мной", trap: { es: "«я» → instrumental мной; tras «с» → со мной (eufonía).", en: "'я' → instrumental мной; after 'с' → со мной (euphony)." } },
      { id: "l10-q22", difficulty: "medium", category: "predicate", prompt: { es: "Completa: «Он был ___» (студент).", en: "Fill in: 'Он был ___' (студент)." }, answer: "студентом", trap: { es: "Tras «был» el predicado va en instrumental (-ом), no en nominativo «студент».", en: "After 'был' the predicate is in the instrumental (-ом), not the nominative 'студент'." } },
      { id: "l10-q23", difficulty: "medium", category: "predicate", prompt: { es: "Completa: «Она была ___» (студентка).", en: "Fill in: 'Она была ___' (студентка)." }, answer: "студенткой" },
      { id: "l10-q24", difficulty: "medium", category: "predicate", prompt: { es: "Completa: «Они были ___» (друзья).", en: "Fill in: 'Они были ___' (друзья)." }, answer: "друзьями", trap: { es: "Plural blando → -ями: друзьями (no «друзей» ni «другьями»).", en: "Soft plural → -ями: друзьями (not 'друзей' or 'другьями')." } },
      { id: "l10-q25", difficulty: "medium", category: "profession", prompt: { es: "Completa: «Моя мама работает ___» (врач).", en: "Fill in: 'Моя мама работает ___' (врач)." }, answer: "врачом", trap: { es: "Aunque «мама» sea femenina, «врач» es masculino → врачом. El género lo da la palabra-profesión.", en: "Although 'мама' is feminine, 'врач' is masculine → врачом. Gender comes from the profession word." } },
      { id: "l10-q26", difficulty: "medium", category: "profession", prompt: { es: "Completa: «Он работает ___» (инженер).", en: "Fill in: 'Он работает ___' (инженер)." }, answer: "инженером" },
      // --- DIFÍCIL (27-35): frases multi-pieza (pasado L9 + instrumental L10) ---
      { id: "l10-q27", difficulty: "hard", category: "transport", prompt: { es: "Traduce: «Voy a la universidad en autobús.»", en: "Translate: 'I go to the university by bus.'" }, answer: "Я езжу в университет на автобусе.", accept: ["Я езжу в университет на автобусе", "Езжу в университет на автобусе"], trap: { es: "езжу (vehículo, hábito); в университет (acusativo masculino inanimado, sin cambio); на автобусе (НА + instrumental).", en: "езжу (vehicle, habit); в университет (accusative inanimate masculine, no change); на автобусе (НА + instrumental)." } },
      { id: "l10-q28", difficulty: "hard", category: "company", prompt: { es: "Traduce: «Ayer estuve en el cine con un amigo.»", en: "Translate: 'Yesterday I was at the cinema with a friend.'" }, answer: "Вчера я был в кино с другом.", accept: ["Вчера я был в кино с другом", "Я был вчера в кино с другом"], trap: { es: "был (pasado, masculino — L9); в кино (acusativo, inanimado); с другом (С + instrumental).", en: "был (past, masculine — L9); в кино (accusative, inanimate); с другом (С + instrumental)." } },
      { id: "l10-q29", difficulty: "hard", category: "predicate", prompt: { es: "Traduce: «Mi padre era ingeniero.»", en: "Translate: 'My father was an engineer.'" }, answer: "Мой папа был инженером.", accept: ["Мой папа был инженером", "Папа был инженером"], trap: { es: "был (masculino) + predicado instrumental: инженер → инженером.", en: "был (masculine) + predicate instrumental: инженер → инженером." } },
      { id: "l10-q30", difficulty: "hard", category: "profession", prompt: { es: "Traduce: «Mi madre trabaja como médica.»", en: "Translate: 'My mother works as a doctor.'" }, answer: "Моя мама работает врачом.", accept: ["Моя мама работает врачом", "Мама работает врачом"], trap: { es: "работать + instrumental; el ruso no usa «como»: врач → врачом.", en: "работать + instrumental; Russian doesn't use 'as': врач → врачом." } },
      { id: "l10-q31", difficulty: "hard", category: "transport", prompt: { es: "Traduce: «En verano mi hermana fue a Moscú en tren.»", en: "Translate: 'In summer my sister went to Moscow by train.'" }, answer: "Летом моя сестра ездила в Москву на поезде.", accept: ["Летом моя сестра ездила в Москву на поезде", "Моя сестра ездила летом в Москву на поезде"], trap: { es: "летом (estación instrumental); ездила (femenino, L9); в Москву (acusativo femenino -а→-у); на поезде (НА + instrumental).", en: "летом (season instrumental); ездила (feminine, L9); в Москву (accusative feminine -а→-у); на поезде (НА + instrumental)." } },
      { id: "l10-q32", difficulty: "hard", category: "instr", prompt: { es: "Traduce: «¿Con qué escribes? — Escribo con bolígrafo.»", en: "Translate: 'What do you write with? — I write with a pen.'" }, answer: "Чем ты пишешь? — Я пишу ручкой.", accept: ["Чем ты пишешь? — Я пишу ручкой", "Чем ты пишешь? Я пишу ручкой"], trap: { es: "Чем? pide instrumental SIN «с»: ручкой (no «с ручкой»).", en: "Чем? takes the instrumental WITHOUT 'с': ручкой (not 'с ручкой')." } },
      { id: "l10-q33", difficulty: "hard", category: "profession", prompt: { es: "Traduce: «Antes yo era estudiante, y ahora trabajo como programador.»", en: "Translate: 'I used to be a student, and now I work as a programmer.'" }, answer: "Раньше я был студентом, а теперь работаю программистом.", accept: ["Раньше я был студентом, а теперь работаю программистом", "Я был студентом, а теперь работаю программистом"], trap: { es: "был студентом (predicado instrumental) + работаю программистом (profesión instrumental); sin «como».", en: "был студентом (predicate instrumental) + работаю программистом (profession instrumental); no 'as'." } },
      { id: "l10-q34", difficulty: "hard", category: "order", prompt: { es: "Ordena las palabras y escribe la frase:", en: "Order the words and write the sentence:" }, answer: "Я езжу в университет на автобусе с другом.", accept: ["Я езжу в университет на автобусе с другом", "Я езжу в университет на автобусе с другом.", "Я езжу с другом в университет на автобусе", "Я езжу в университет с другом на автобусе", "Я с другом езжу в университет на автобусе"], words: ["Я", "езжу", "в", "университет", "на", "автобусе", "с", "другом"], trap: { es: "Sujeto + verbo (езжу, vehículo) + dirección (в университет) + medio (на автобусе) + compañía (с другом).", en: "Subject + verb (езжу, vehicle) + direction (в университет) + means (на автобусе) + company (с другом)." } },
      { id: "l10-q35", difficulty: "hard", category: "predicate", prompt: { es: "Traduce: «Ayer fui a la universidad en metro con un amigo y era estudiante.»", en: "Translate: 'Yesterday I went to the university by metro with a friend and was a student.'" }, answer: "Вчера я ездил в университет на метро с другом и был студентом.", accept: ["Вчера я ездил в университет на метро с другом и был студентом", "Я ездил вчера в университет на метро с другом и был студентом"], trap: { es: "ездил (L9, masculino) + в университет (acusativo) + на метро (НА + indeclinable) + с другом (С + instrumental) + был студентом (predicado instrumental).", en: "ездил (L9, masculine) + в университет (accusative) + на метро (НА + indeclinable) + с другом (С + instrumental) + был студентом (predicate instrumental)." } },
    ],
  },
};
