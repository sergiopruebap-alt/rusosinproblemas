import type { DorogaModule } from "./doroga1-grammar";

// ============================================================
//  FASE I · УРОК 2 — «Кто это? Когда урок?»
//  PDF: «Дорога в Россию 1», Урок 2 (pág. ~15).
//  Речевые образцы (verbatim del índice del libro):
//    «Кто это? Когда урок? Урок утром. Как вас зовут?»
//  Грамматический материал del урок (del índice del libro):
//    • Род существительных: tres géneros — masculino (м), femenino
//      (ж), neutro (с). Regla por terminación del nominativo
//      singular: consonante o -й → м (стол, Иван, музей, урок);
//      -а o -я → ж (книга, Анна, семья, студентка); -о, -е o -мя
//      → с (окно, слово, море, время). Excepciones: sustantivos
//      de varón en -а/-я son м (папа, дядя, мужчина). Los en -ь
//      son ambiguos y se aprenden por sustantivo (день м, мать ж).
//    • Одушевл./неодушевл.: los animados (personas y animales) se
//      preguntan con «Кто?» (¿quién?); los inanimados (cosas,
//      conceptos) con «Что?» (¿qué?). En ruso TODOS los animales
//      son gramaticalmente animados (собака → Кто?).
//    • Pregunta «Кто это?» (ИК-2): pregunta con palabra
//      interrogativa; la voz desciende en la sílaba tónica de la
//      palabra interrogativa. Respuesta: «Это + nombre o
//      sustantivo» (Это Иван / Это студент).
//    • Nuevas consonantes: к [k], г [g], х [x] (fricativa velar
//      sorda, sin equivalente español — como «ch» alemana de
//      «Buch»), с [s], з [z], р [r] (vibrante múltiple, como la
//      «rr» española). Pares звонкие/глухие nuevos: г-к, з-с. х
//      no tiene pareja sonora; р es sonorante. Trampa: «р» parece
//      la «P» latina pero suena [r]; «с» parece la «C» pero suena
//      [s].
//    • ИК-2: entonación de pregunta CON palabra interrogativa
//      (Кто? Что? Где? Когда? Как?): desciende en la tónica de la
//      palabra interrogativa. Se opone a ИК-1 (declarativa:
//      «Это Иван.») e ИК-3 (pregunta sí/no sin palabra
//      interrogativa: «Это Анна?»).
//    • «Когда урок? — Урок утром.»: pregunta con Когда (cuándo) +
//      adverbios de tiempo: утром (por la mañana), днём (por la
//      tarde/día), вечером (por la tarde), ночью (por la noche).
//    • «Как вас зовут? — Меня зовут...»: presentación formal
//      (usted). Forma fija; el paradigma completo (todas las
//      personas) llega en Урок 5.
//  Prerrequisito: Урок 1 (alfabeto inicial, «Это», он/она).
// ============================================================

export const L2_MODULE: DorogaModule = {
  id: "l2",
  book: 1,
  lesson: 2,
  fase: "I",
  urokTitleRu: "Кто это? Когда урок?",
  urokTitleEs: "¿Quién es? ¿Cuándo es la clase?",
  skill: {
    es: "Determinar el género por la terminación: cons./-й→м, -а/-я→ж, -о/-е/-мя→с (excep. папа, дядя→м).\nElegir el pronombre por género (он/она/оно) y concordar.\nDistinguir animado (Кто?) de inanimado (Что?) y formar «Кто это?», «Что это?», «Когда урок?» con ИК-2.\nResponder con adverbios de tiempo: утром/днём/вечером/ночью.\nLeer las 6 consonantes nuevas к,г,х,с,з,р (р=[r], с=[s]) y los pares звонкие/глухие г-к, з-с.\nPresentarse formalmente: «Как вас зовут? — Меня зовут…»",
    en: "Determine gender by ending: cons./-й→m, -а/-я→f, -о/-е/-мя→n (excep. папа, дядя→m).\nPick the pronoun by gender (он/она/оно) and agree.\nTell animate (Кто?) from inanimate (Что?) and form «Кто это?», «Что это?», «Когда урок?» with ИК-2.\nAnswer with time adverbs: утром/днём/вечером/ночью.\nRead the 6 new consonants к,г,х,с,з,р (р=[r], с=[s]) and the voiced/voiceless pairs г-к, з-с.\nIntroduce yourself formally: «Как вас зовут? — Меня зовут…»",
  },
  requires: ["l1"], // tras el alfabeto y «Это» del Урок 1

  // ---------- 1. SUB-TARJETAS DE GRAMÁTICA PURA ----------
  subCards: [
    // ---- 2.1 Род существительных (m/f/n por terminación) ----
    {
      id: "l2-gender",
      ruleStructured: {
        lead: { es: "El ruso tiene TRES géneros gramaticales: masculino (м), femenino (ж) y neutro (с). El género se reconoce por la terminación del nominativo singular: consonante o -й → м; -а o -я → ж; -о, -е o -мя → с. El género decide el pronombre (он/она/оно) y toda la concordancia.", en: "Russian has THREE grammatical genders: masculine (m), feminine (f) and neuter (n). Gender is recognized by the nominative singular ending: consonant or -й → m; -а or -я → f; -о, -е or -мя → n. Gender decides the pronoun (он/она/оно) and all agreement." },
        points: [
          { tag: { es: "м (m)", en: "m" }, text: { es: "Termina en consonante o -й: стол, дом, Иван, студент, урок, музей, трамвай. → он.", en: "Ends in a consonant or -й: стол, дом, Иван, студент, урок, музей, трамвай. → он." } },
          { tag: { es: "ж (f)", en: "f" }, text: { es: "Termina en -а o -я: книга, Анна, мама, студентка, школа, семья, неделя. → она.", en: "Ends in -а or -я: книга, Анна, мама, студентка, школа, семья, неделя. → она." } },
          { tag: { es: "с (n)", en: "n" }, text: { es: "Termina en -о, -е o -мя: окно, слово, письмо, море, поле, время, имя. → оно.", en: "Ends in -о, -е or -мя: окно, слово, письмо, море, поле, время, имя. → оно." } },
          { tag: { es: "excepción", en: "exception" }, text: { es: "Sustantivos de varón en -а/-я son м: папа (papá), дядя (tío), мужчина (hombre). → он (por el sexo, no por la terminación).", en: "Male-person nouns in -а/-я are m: папа (dad), дядя (uncle), мужчина (man). → он (by sex, not ending)." } },
          { tag: { es: "-ь ambiguo", en: "-ь ambiguous" }, text: { es: "Los sustantivos en -ь son ambiguos: день (m), словарь (m); мать (f), ночь (f), тетрадь (f). Se aprenden por sustantivo.", en: "Nouns in -ь are ambiguous: день (m), словарь (m); мать (f), ночь (f), тетрадь (f). Learned per noun." } },
          { tag: { es: "concordancia", en: "agreement" }, text: { es: "El género decide el pronombre (он/она/оно) y el adjetivo/verbo pasado: «стол... он», «книга... она», «окно... оно».", en: "Gender decides the pronoun (он/она/оно) and the adjective/past verb: 'стол... он', 'книга... она', 'окно... оно'." } },
        ],
      },
      title: {
        es: "Род существительных: masculino, femenino y neutro por terminación",
        en: "Noun gender: masculine, feminine and neuter by ending",
      },
      rule: {
        es: "El ruso distingue tres géneros gramaticales — masculino (мужской род, м), femenino (женский род, ж) y neutro (средний род, с) — y, a diferencia del español, el género se reconoce casi siempre por la terminación del nominativo singular, sin necesidad de memorizarlo uno a uno. La regla central es: los sustantivos que terminan en consonante o en -й son masculinos («стол» mesa, «дом» casa, «Иван», «студент» estudiante, «урок» lección, «музей» museo, «трамвай» tranvía); los que terminan en -а o -я son femeninos («книга» libro, «Анна», «мама», «студентка» estudiante mujer, «школа» colegio, «семья» familia, «неделя» semana); y los que terminan en -о, -е o -мя son neutros («окно» ventana, «слово» palabra, «письмо» carta, «море» mar, «поле» campo, «время» tiempo, «имя» nombre). El género no es opcional ni estético: decide el pronombre de 3.ª persona (он para m, она para ж, оно para с) y toda la concordancia de adjetivos, pronombres y pasado verbal, de modo que saber el género de cada sustantivo es la base de toda la gramática rusa. Hay dos salvedades importantes. Primera, los sustantivos que designan varones y terminan en -а/-я son masculinos por su sexo y no por su terminación: «папа» (papá), «дядя» (tío), «мужчина» (hombre), «юноша» (joven) → он; la terminación -а engaña, pero el sexo prevalece. Segunda, los sustantivos en -ь (signo blando) son ambiguos y no siguen una regla única: «день» (día, м), «словарь» (diccionario, м), «гость» (invitado, м) son masculinos, mientras que «мать» (madre, ж), «ночь» (noche, ж), «тетрадь» (cuaderno, ж), «дверь» (puerta, ж), «вещь» (cosa, ж) son femeninos; estos se aprenden por sustantivo. La práctica del Урок 2 es: ver la terminación, aplicar la regla de los tres grupos y, salvo las excepciones de varón y los -ь, acertar el género.",
        en: "Russian distinguishes three grammatical genders — masculine (мужской род, m), feminine (женский род, f) and neuter (средний род, n) — and, unlike Spanish, gender is almost always recognized by the nominative singular ending, without needing to memorize it one by one. The central rule is: nouns ending in a consonant or in -й are masculine ('стол' table, 'дом' house, 'Иван', 'студент' student, 'урок' lesson, 'музей' museum, 'трамвай' tram); those ending in -а or -я are feminine ('книга' book, 'Анна', 'мама', 'студентка' female student, 'школа' school, 'семья' family, 'неделя' week); and those ending in -о, -е or -мя are neuter ('окно' window, 'слово' word, 'письмо' letter, 'море' sea, 'поле' field, 'время' time, 'имя' name). Gender is not optional or aesthetic: it decides the 3rd-person pronoun (он for m, она for f, оно for n) and all agreement of adjectives, pronouns and the past verb, so knowing each noun's gender is the basis of all Russian grammar. There are two important caveats. First, nouns designating males and ending in -а/-я are masculine by their sex and not by their ending: 'папа' (dad), 'дядя' (uncle), 'мужчина' (man), 'юноша' (young man) → он; the -а ending misleads, but sex prevails. Second, nouns in -ь (soft sign) are ambiguous and follow no single rule: 'день' (day, m), 'словарь' (dictionary, m), 'гость' (guest, m) are masculine, while 'мать' (mother, f), 'ночь' (night, f), 'тетрадь' (notebook, f), 'дверь' (door, f), 'вещь' (thing, f) are feminine; these are learned per noun. The practice of Lesson 2 is: look at the ending, apply the three-group rule and, apart from the male exceptions and the -ь nouns, get the gender right.",
      },
      why: {
        es: "Marcas el género por la terminación hoy mismo en español: «el niño / la niña», «el profesor / la profesora», y hasta las profesiones invariables en -e («el/la estudiante»). El ruso hace lo mismo, solo que con tres terminaciones en vez de dos: consonante/-й → masculino (стол), -а/-я → femenino (книга), y una tercera que el español perdió, -о/-е → neutro (окно). El neutro ruso es el género que el español fundió dentro del masculino y del que solo te queda el fósil «lo» de «lo bueno».\n\nY la excepción rusa de «папа», «дядя» (masculinos aunque terminen en -а) la vives cada semana en español: «el mapa», «el problema», «el planeta», «el idioma» son masculinos en -a, porque el origen o el sexo prevalecen sobre la terminación. Pues «папа» ruso es exactamente tu «papá» español: masculino en -а por ser varón. Lo que en español recuerdas caso por caso («el mapa, la mano»), el ruso lo regulariza: terminación decide, el varón en -а es la única excepción digna de memorizar.",
        en: "You mark gender by ending every day in Spanish: 'el niño / la niña', 'el profesor / la profesora', and even invariable -e professions ('el/la estudiante'). Russian does the same, only with three endings instead of two: consonant/-й → masculine (стол), -а/-я → feminine (книга), and a third one Spanish lost, -о/-е → neuter (окно). The Russian neuter is the gender Spanish merged into the masculine, of which only the fossil 'lo' of 'lo bueno' survives for you.\n\nAnd the Russian exception of 'папа', 'дядя' (masculine although ending in -а) you live every week in Spanish: 'el mapa', 'el problema', 'el planeta', 'el idioma' are masculine in -a, because origin or sex prevails over the ending. So Russian 'папа' is exactly your Spanish 'papá': masculine in -а for being male. What in Spanish you recall case by case ('el mapa, la mano'), Russian regularizes: ending decides, the male in -а is the only exception worth memorizing.",
      },
      table: {
        caption: {
          es: "Род существительных: terminación → género → pronombre",
          en: "Noun gender: ending → gender → pronoun",
        },
        headers: [
          { es: "terminación", en: "ending" },
          { es: "género", en: "gender" },
          { es: "pronombre", en: "pronoun" },
          { es: "ejemplos", en: "examples" },
        ],
        rows: [
          { label: { es: "consonante / -й", en: "consonant / -й" }, cells: ["м (masc.)", "он", "стол, Иван, студент, музей"] },
          { label: { es: "-а / -я", en: "-а / -я" }, cells: ["ж (fem.)", "она", "книга, Анна, мама, семья"] },
          { label: { es: "-о / -е / -мя", en: "-о / -е / -мя" }, cells: ["с (neut.)", "оно", "окно, слово, море, время"] },
          { label: { es: "-а/-я (varón)", en: "-а/-я (male)" }, cells: ["м (excep.)", "он", "папа, дядя, мужчина"] },
          { label: { es: "-ь", en: "-ь" }, cells: ["ambiguo", "—", "день м, мать ж; словарь м, ночь ж"] },
        ],
      },
      examples: [
        { ru: "стол — он (м)", es: "mesa — masculino → он.", en: "table — masculine → он." },
        { ru: "книга — она (ж)", es: "libro — femenino → она.", en: "book — feminine → она." },
        { ru: "окно — оно (с)", es: "ventana — neutro → оно.", en: "window — neuter → оно." },
        { ru: "папа — он (м, excep.)", es: "papá — masculino (excepción, varón) → он.", en: "dad — masculine (exception, male) → он." },
        { ru: "урок — он (м)", es: "lección — masculino → он.", en: "lesson — masculine → он." },
        { ru: "море — оно (с)", es: "mar — neutro → оно.", en: "sea — neuter → оно." },
      ],
      microCheck: [
        {
          prompt: { es: "¿Cuál es su género?", en: "What is its gender?" },
          ru: "книга",
          options: ["ж → она", "м → он", "с → оно"],
          answer: "ж → она",
          explanation: { es: "Regla: «книга» acaba en -а: los sustantivos en -а o -я son femeninos, y el femenino va con el pronombre «она».\nAsí se ve: «книга — она (ж).»", en: "Rule: 'книга' ends in -а: nouns in -а or -я are feminine, and the feminine takes the pronoun 'она'.\nLike this: 'книга — она (ж).'" },
          trap: { es: "Ojo: la opción masculina tienta porque «libro» es masculino en español, pero el género ruso lo decide la terminación: «книга» acaba en -а, así que es femenina.", en: "Watch out: the masculine option tempts you because 'libro' is masculine in Spanish, but Russian gender follows the ending: 'книга' ends in -а, so it is feminine." },
          point: 2,
        },
        {
          prompt: { es: "¿Cuál es su género?", en: "What is its gender?" },
          ru: "стол",
          options: ["м → он", "ж → она", "с → оно"],
          answer: "м → он",
          explanation: { es: "Regla: «стол» acaba en consonante: los sustantivos que terminan en consonante o en -й son masculinos, y el masculino va con «он».\nAsí se ve: «стол — он (м).»", en: "Rule: 'стол' ends in a consonant: nouns ending in a consonant or in -й are masculine, and the masculine takes 'он'.\nLike this: 'стол — он (м).'" },
          trap: { es: "Ojo: aquí no hay cambio ni excepción: sin terminar en -а o -я (femenino), en -о, -е o -мя (neutro) o en -ь (ambiguo), la consonante final da el masculino.", en: "Watch out: there is no change or exception here: not ending in -а or -я (feminine), in -о, -е or -мя (neuter) or in -ь (ambiguous), the final consonant gives the masculine." },
          point: 1,
        },
        {
          prompt: { es: "¿Cuál es su género?", en: "What is its gender?" },
          ru: "окно",
          options: ["с → оно", "м → он", "ж → она"],
          answer: "с → оно",
          explanation: { es: "Regla: «окно» acaba en -о: los sustantivos en -о, -е o -мя son neutros, y el neutro va con «оно».\nAsí se ve: «окно — оно (с).»", en: "Rule: 'окно' ends in -о: nouns in -о, -е or -мя are neuter, and the neuter takes 'оно'.\nLike this: 'окно — оно (с).'" },
          trap: { es: "Ojo: en español «ventana» es femenina, pero el género ruso lo decide la terminación: -о da neutro; la opción femenina sería para palabras en -а o -я.", en: "Watch out: 'ventana' is feminine in Spanish, but Russian gender follows the ending: -о gives the neuter; the feminine option would be for words in -а or -я." },
          point: 3,
        },
        {
          prompt: { es: "¿Cuál es su género?", en: "What is its gender?" },
          ru: "папа",
          options: ["м → он", "ж → она", "с → оно"],
          answer: "м → он",
          explanation: { es: "Regla: «папа» designa a un varón aunque acabe en -а: los sustantivos de varón en -а o -я son masculinos por el sexo (папа, дядя, мужчина).\nAsí se ve: «папа — он (м).»", en: "Rule: 'папа' names a male even though it ends in -а: male nouns in -а or -я are masculine by sex (папа, дядя, мужчина).\nLike this: 'папа — он (м).'" },
          trap: { es: "Ojo: la terminación -а suele dar femenino («книга», «мама»), pero aquí manda el sexo: папа, дядя y мужчина son masculinos aunque acaben en -а.", en: "Watch out: the ending -а usually means feminine ('книга', 'мама'), but here sex rules: папа, дядя and мужчина are masculine even though they end in -а." },
          point: 4,
        },
        {
          prompt: { es: "¿Cuál es su género?", en: "What is its gender?" },
          ru: "урок",
          options: ["м → он", "ж → она", "с → оно"],
          answer: "м → он",
          explanation: { es: "Regla: «урок» acaba en consonante: los sustantivos que terminan en consonante o en -й son masculinos, y el masculino va con «он».\nAsí se ve: «урок — он (м).»", en: "Rule: 'урок' ends in a consonant: nouns ending in a consonant or in -й are masculine, and the masculine takes 'он'.\nLike this: 'урок — он (м).'" },
          trap: { es: "Ojo: aunque «lección» suene a femenino en español, el género ruso lo decide la terminación: consonante final, masculino.", en: "Watch out: although 'lección' sounds feminine in Spanish, Russian gender follows the ending: final consonant, masculine." },
          point: 1,
        },
        {
          prompt: { es: "¿Cuál es su género?", en: "What is its gender?" },
          ru: "море",
          options: ["с → оно", "м → он", "ж → она"],
          answer: "с → оно",
          explanation: { es: "Regla: «море» acaba en -е: los sustantivos en -о, -е o -мя son neutros, y el neutro va con «оно».\nAsí se ve: «море — оно (с).»", en: "Rule: 'море' ends in -е: nouns in -о, -е or -мя are neuter, and the neuter takes 'оно'.\nLike this: 'море — оно (с).'" },
          trap: { es: "Ojo: «mar» es masculino en español, pero «море» acaba en -е y da neutro: el neutro existe en ruso y se usa para cosas.", en: "Watch out: 'mar' is masculine in Spanish, but 'море' ends in -е and gives the neuter: the neuter exists in Russian and is used for things." },
          point: 3,
        },
        {
          prompt: { es: "¿Cuál es su género?", en: "What is its gender?" },
          ru: "день",
          options: ["м", "ж", "с"],
          answer: "м",
          explanation: { es: "Regla: los sustantivos en -ь no siguen una regla de terminación: se memorizan, y «день» (día) es masculino como «словарь».\nAsí se ve: «день — он.»", en: "Rule: nouns in -ь follow no ending rule: they are memorized, and 'день' (day) is masculine like 'словарь'.\nLike this: 'день — он.'" },
          trap: { es: "Ojo: muchos sustantivos en -ь son femeninos («мать», «ночь», «тетрадь»), pero el género de los -ь no se deduce: se memoriza, y «день» es masculino como «словарь».", en: "Watch out: many nouns in -ь are feminine ('мать', 'ночь', 'тетрадь'), but the gender of -ь nouns is not deducible: it is memorized, and 'день' is masculine like 'словарь'." },
          point: 5,
        },
        {
          prompt: { es: "Elige el pronombre que sustituye al sustantivo.", en: "Pick the pronoun that replaces the noun." },
          ru: "мама",
          options: ["она", "он", "оно", "они"],
          answer: "она",
          explanation: { es: "Regla: «мама» es femenina (termina en -а), y el género decide el pronombre: «мама» va con «она».\nAsí se ve: «книга — она (ж).»", en: "Rule: 'мама' is feminine (it ends in -а), and gender decides the pronoun: 'мама' takes 'она'.\nLike this: 'книга — она (ж).'" },
          trap: { es: "Ojo: «он» es el pronombre de los masculinos como «стол» y del varón en -а («папа»); «оно» es el de los neutros como «окно».", en: "Watch out: 'он' is the pronoun of masculines like 'стол' and of the male in -а ('папа'); 'оно' is the one for neuters like 'окно'." },
          point: 6,
        },
      ],
      // Sin linkTheory: la tabla de géneros es autocontenida
    },

    // ---- 2.2 Одушевл./неодушевл.: Кто? vs Что? ----
    {
      id: "l2-animacy",
      ruleStructured: {
        lead: { es: "El ruso clasifica los sustantivos en animados (одушевлённые) e inanimados (неодушевлённые). Los animados —personas y animales— se preguntan con «Кто?» (¿quién?); los inanimados —cosas, objetos, conceptos— con «Что?» (¿qué?). En ruso TODOS los animales son gramaticalmente animados.", en: "Russian classifies nouns as animate (одушевлённые) and inanimate (неодушевлённые). Animates —people and animals— are asked with 'Кто?' (who?); inanimates —things, objects, concepts— with 'Что?' (what?). In Russian ALL animals are grammatically animate." },
        points: [
          { tag: { es: "Кто?", en: "Кто?" }, text: { es: "Para animados (personas y animales): «Кто это? — Это студент / Анна / собака.»", en: "For animates (people and animals): 'Кто это? — Это студент / Анна / собака.'" } },
          { tag: { es: "Что?", en: "Что?" }, text: { es: "Para inanimados (cosas, conceptos): «Что это? — Это книга / стол / окно.»", en: "For inanimates (things, concepts): 'Что это? — Это книга / стол / окно.'" } },
          { tag: { es: "animados", en: "animate" }, text: { es: "Personas: студент, Анна, папа, друг. Animales: собака, кошка, медведь (TODOS animados en ruso).", en: "People: студент, Анна, папа, друг. Animals: собака, кошка, медведь (ALL animate in Russian)." } },
          { tag: { es: "inanimados", en: "inanimate" }, text: { es: "Cosas y conceptos: книга, стол, окно, урок, дом, слово, время.", en: "Things and concepts: книга, стол, окно, урок, дом, слово, время." } },
          { tag: { es: "= Урок 1", en: "= Lesson 1" }, text: { es: "«Это» (invariable) sigue sirviendo para responder: «Это Анна» (Кто?) o «Это книга» (Что?).", en: "'Это' (invariable) still serves to answer: 'Это Анна' (Кто?) or 'Это книга' (Что?)." } },
          { tag: { es: "trampa", en: "trap" }, text: { es: "«собака» (perro) → Кто? (animado), aunque sea un animal; no se usa «Что?» para animales.", en: "'собака' (dog) → Кто? (animate), although it is an animal; 'Что?' is not used for animals." } },
        ],
      },
      title: {
        es: "Одушевл./неодушевл.: pregunta «Кто?» (animados) vs «Что?» (inanimados)",
        en: "Animate/inanimate: question «Кто?» (animate) vs «Что?» (inanimate)",
      },
      rule: {
        es: "El ruso divide los sustantivos en dos categorías que determinan la pregunta de identificación: los animados (одушевлённые) y los inanimados (неодушевлённые). Los animados son las personas y los animales —«студент», «Анна», «папа», «друг», «собака», «кошка», «медведь»— y se preguntan con «Кто?» (¿quién?): «Кто это? — Это студент» / «Это Анна» / «Это собака». Los inanimados son las cosas, los objetos y los conceptos —«книга», «стол», «окно», «урок», «дом», «слово», «время»— y se preguntan con «Что?» (¿qué?): «Что это? — Это книга» / «Это стол» / «Это окно». Una particularidad del ruso frente al español es que TODOS los animales son gramaticalmente animados: «собака» (perro), «кошка» (gato), «птица» (pájaro), «рыба» (pez) se preguntan con «Кто?», no con «Что?», aunque no sean personas; la frontera entre «quién» y «qué» no coincide con la de «persona/no persona», sino con la de «vivo/no vivo» en sentido amplio (y para el ruso, todos los animales están del lado vivo). La pieza «Это» del Урок 1 sigue siendo invariable y sirve igual para animados que para inanimados en la respuesta: «Это Анна» (responde a Кто?) y «Это книга» (responde a Что?). Así, el Урок 2 añade al sistema del Урок 1 la distinción animado/inanimado en la pregunta (Кто? vs Что?), mientras la respuesta reutiliza «Это + sustantivo».",
        en: "Russian divides nouns into two categories that determine the identifying question: animates (одушевлённые) and inanimates (неодушевлённые). Animates are people and animals —'студент', 'Анна', 'папа', 'друг', 'собака', 'кошка', 'медведь'— and are asked with 'Кто?' (who): 'Кто это? — Это студент' / 'Это Анна' / 'Это собака'. Inanimates are things, objects and concepts —'книга', 'стол', 'окно', 'урок', 'дом', 'слово', 'время'— and are asked with 'Что?' (what): 'Что это? — Это книга' / 'Это стол' / 'Это окно'. A particularity of Russian versus Spanish is that ALL animals are grammatically animate: 'собака' (dog), 'кошка' (cat), 'птица' (bird), 'рыба' (fish) are asked with 'Кто?', not 'Что?', although they are not people; the boundary between 'who' and 'what' does not coincide with 'person/non-person', but with 'living/non-living' in a broad sense (and for Russian, all animals are on the living side). The Lesson 1 piece 'Это' remains invariable and serves equally for animates and inanimates in the answer: 'Это Анна' (answers Кто?) and 'Это книга' (answers Что?). Thus, Lesson 2 adds to the Lesson 1 system the animate/inanimate distinction in the question (Кто? vs Что?), while the answer reuses 'Это + noun'.",
      },
      why: {
        es: "La oposición animado/inanimado la marcas tú en español, solo que en otro sitio: la «a personal». Dices «veo al perro» (con a, el perro es alguien vivo) y «veo la mesa» (sin a, la mesa es cosa). Esa «a» es exactamente la frontera que el ruso pone en la pregunta: «Кто?» para lo vivo (perros incluidos), «Что?» para lo inanimado. Mismo corte cognitivo, distinta herramienta — el español lo marca en el objeto con preposición, el ruso en la pregunta con palabra interrogativa.\n\nLo que sí cambia es dónde cae la línea de «vivo». Para el español «quién» es solo personas y «qué» cubre cosas y animales; para el ruso TODOS los animales están del lado vivo y por eso van con «Кто?». Pero no es arbitrariedad: es que el ruso iguala «vivo» a «animado», y el perro está vivo. Por eso más adelante el masculino animado tendrá un acusativo propio (вижу студента, como el español ve al estudiante): el corte que hoy ves en la pregunta es el mismo que mañana verás en el objeto.",
        en: "You mark the animate/inanimate opposition in Spanish, only in another place: the personal 'a'. You say 'veo al perro' (with a, the dog is someone living) and 'veo la mesa' (without a, the table is a thing). That 'a' is exactly the boundary Russian places on the question: 'Кто?' for the living (dogs included), 'Что?' for the inanimate. Same cognitive cut, different tool — Spanish marks it on the object with a preposition, Russian on the question with a question word.\n\nWhat does change is where the 'living' line falls. For Spanish 'quién' is only people and 'qué' covers things and animals; for Russian ALL animals are on the living side and so they take 'Кто?'. But it is not arbitrary: it is that Russian equates 'living' with 'animate', and the dog is alive. That is why later the animate masculine will have its own accusative (вижу студента, like Spanish ve al estudiante): the cut you see today in the question is the same you will see tomorrow on the object.",
      },
      table: {
        caption: {
          es: "Одушевл./неодушевл.: pregunta Кто? vs Что?",
          en: "Animate/inanimate: question Кто? vs Что?",
        },
        headers: [
          { es: "categoría", en: "category" },
          { es: "pregunta", en: "question" },
          { es: "sustantivos", en: "nouns" },
          { es: "ejemplo", en: "example" },
        ],
        rows: [
          { label: { es: "одушевл.", en: "animate" }, cells: ["Кто?", "студент, Анна, друг, собака", "Кто это? — Это студент."] },
          { label: { es: "неодушевл.", en: "inanimate" }, cells: ["Что?", "книга, стол, окно, урок", "Что это? — Это книга."] },
          { label: { es: "animales", en: "animals" }, cells: ["Кто? (todos)", "собака, кошка, медведь", "Кто это? — Это собака."] },
        ],
      },
      examples: [
        { ru: "Кто это? — Это студент.", es: "¿Quién es? — Es un estudiante.", en: "Who is this? — This is a student." },
        { ru: "Что это? — Это книга.", es: "¿Qué es? — Es un libro.", en: "What is this? — This is a book." },
        { ru: "Кто это? — Это Анна.", es: "¿Quién es? — Es Ana.", en: "Who is this? — This is Anna." },
        { ru: "Что это? — Это окно.", es: "¿Qué es? — Es una ventana.", en: "What is this? — This is a window." },
        { ru: "Кто это? — Это собака.", es: "¿Quién es? — Es un perro (animado).", en: "Who is this? — This is a dog (animate)." },
        { ru: "Что это? — Это стол.", es: "¿Qué es? — Es una mesa.", en: "What is this? — This is a table." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa con la palabra interrogativa.", en: "Complete with the question word." },
          ru: "___ это? — Это Анна.",
          options: ["Кто", "Что"],
          answer: "Кто",
          explanation: { es: "Regla: «Анна» es una persona: las personas y los animales son animados y se preguntan con «Кто».\nAsí se ve: «Кто это? — Это Анна.»", en: "Rule: 'Анна' is a person: people and animals are animate and are asked about with 'Кто'.\nLike this: 'Кто это? — Это Анна.'" },
          trap: { es: "Ojo: «Что» es la pregunta de las cosas («Что это? — Это книга»); para una persona la palabra es «Кто».", en: "Watch out: 'Что' is the question for things ('Что это? — Это книга'); for a person the word is 'Кто'." },
          point: 1,
        },
        {
          prompt: { es: "Completa con la palabra interrogativa.", en: "Complete with the question word." },
          ru: "___ это? — Это книга.",
          options: ["Что", "Кто"],
          answer: "Что",
          explanation: { es: "Regla: «книга» es una cosa: las cosas y los conceptos son inanimados y se preguntan con «Что».\nAsí se ve: «Что это? — Это книга.»", en: "Rule: 'книга' is a thing: things and concepts are inanimate and are asked about with 'Что'.\nLike this: 'Что это? — Это книга.'" },
          trap: { es: "Ojo: «Кто» queda para personas y animales; una cosa como «книга» va con «Что», tenga el género que tenga.", en: "Watch out: 'Кто' is kept for people and animals; a thing like 'книга' takes 'Что', whatever its gender." },
          point: 2,
        },
        {
          prompt: { es: "¿«Кто» o «Что»?", en: "'Кто' or 'Что'?" },
          ru: "собака",
          options: ["Кто?", "Что?"],
          answer: "Кто?",
          explanation: { es: "Regla: «собака» es un animal, y en ruso todos los animales son animados: la pregunta es «Кто», aunque para el hispanohablante parezca una cosa.\nAsí se ve: «Кто это? — Это собака (animado).»", en: "Rule: 'собака' is an animal, and in Russian all animals are animate: the question is 'Кто', even though it feels like a thing to a Spanish speaker.\nLike this: 'Кто это? — Это собака (animado).'" },
          trap: { es: "Ojo: el hispanohablante pregunta «¿qué es?» para un perro, pero el ruso no usa «Что» con animales: собака, кошка y медведь van con «Кто».", en: "Watch out: the Spanish speaker asks 'what is it?' about a dog, but Russian does not use 'Что' with animals: собака, кошка and медведь take 'Кто'." },
          point: 6,
        },
        {
          prompt: { es: "¿«Кто» o «Что»?", en: "'Кто' or 'Что'?" },
          ru: "окно",
          options: ["Что?", "Кто?"],
          answer: "Что?",
          explanation: { es: "Regla: «окно» es una cosa: las cosas y los conceptos son inanimados y van con «Что», aunque su género sea neutro.\nAsí se ve: «Что это? — Это окно (inanimado).»", en: "Rule: 'окно' is a thing: things and concepts are inanimate and take 'Что', even when their gender is neuter.\nLike this: 'Что это? — Это окно (inanimado).'" },
          trap: { es: "Ojo: que «окно» sea neutro (va con «оно») no cambia la pregunta: el género y la animacidad son cosas distintas; «Кто» es para personas y animales.", en: "Watch out: that 'окно' is neuter (it takes 'оно') does not change the question: gender and animacy are different things; 'Кто' is for people and animals." },
          point: 4,
        },
        {
          prompt: { es: "Completa ambas respuestas.", en: "Complete both replies." },
          ru: "___ Анна. / ___ книга.",
          options: ["Это", "Этот / Эта", "Он / Она", "Есть"],
          answer: "Это",
          explanation: { es: "Regla: la respuesta identificativa reutiliza el «Это» invariable de la lección anterior, igual para animados («Это Анна») e inanimados («Это книга»).\nAsí se ve: «Это Анна.»", en: "Rule: the identifying answer reuses the invariable 'Это' from the previous lesson, the same for animate ('Это Анна') and inanimate ('Это книга').\nLike this: 'Это Анна.'" },
          trap: { es: "Ojo: «Этот» y «Эта» no existen en esta construcción: «Это» no cambia de género ni de número, y «есть» no se usa para identificar.", en: "Watch out: 'Этот' and 'Эта' do not exist in this construction: 'Это' does not change for gender or number, and 'есть' is not used for identifying." },
          point: 5,
        },
        {
          prompt: { es: "¿«Кто» o «Что»?", en: "'Кто' or 'Что'?" },
          ru: "студент",
          options: ["Кто?", "Что?"],
          answer: "Кто?",
          explanation: { es: "Regla: «студент» es una persona: las personas y los animales son animados y se preguntan con «Кто», sin importar el género de la palabra.\nAsí se ve: «Кто это? — Это студент (animado).»", en: "Rule: 'студент' is a person: people and animals are animate and are asked about with 'Кто', no matter the word's gender.\nLike this: 'Кто это? — Это студент (animado).'" },
          trap: { es: "Ojo: que «студент» sea masculino no decide la pregunta: la decide la animacidad; «Что» queda para cosas como «книга» o «окно».", en: "Watch out: that 'студент' is masculine does not decide the question: animacy does; 'Что' is kept for things like 'книга' or 'окно'." },
          point: 1,
        },
        {
          prompt: { es: "¿«Кто» o «Что»?", en: "'Кто' or 'Что'?" },
          ru: "кошка",
          options: ["Кто?", "Что?"],
          answer: "Кто?",
          explanation: { es: "Regla: «кошка» es un animal, y en ruso los animales son animados igual que las personas: van con «Кто».\nAsí se ve: «Кто это? — Это кошка (animado).»", en: "Rule: 'кошка' is an animal, and in Russian animals are animate just like people: they take 'Кто'.\nLike this: 'Кто это? — Это кошка (animado).'" },
          trap: { es: "Ojo: aunque un gato parezca una cosa en español, el ruso no usa «Что» con animales: собака, кошка y медведь van con «Кто».", en: "Watch out: even though a cat feels like a thing in Spanish, Russian does not use 'Что' with animals: собака, кошка and медведь take 'Кто'." },
          point: 3,
        },
      ],
      // Sin linkTheory: la mini-tabla Кто/Что es autocontenida
    },

    // ---- 2.3 Pregunta «Кто это?» (ИК-2) + respuesta ----
    {
      id: "l2-who-eto",
      ruleStructured: {
        lead: { es: "«Кто это?» (¿quién es?) es la pregunta identificativa para animados, con entonación ИК-2 (descendente en la palabra interrogativa). Respuesta: «Это + nombre o sustantivo» (Это Иван / Это студент). Combina el «Это» invariable del Урок 1 con la pregunta de palabra interrogativa del Урок 2.", en: "'Кто это?' (who is this?) is the identifying question for animates, with ИК-2 intonation (falling on the question word). Answer: 'Это + name or noun' (Это Иван / Это студент). It combines Lesson 1's invariable 'Это' with Lesson 2's question-word question." },
        points: [
          { tag: { es: "Кто это?", en: "Кто это?" }, text: { es: "Pregunta con palabra interrogativa (ИК-2, descendente en «Кто»): «Кто это?»", en: "Question with question word (ИК-2, falling on 'Кто'): 'Кто это?'" } },
          { tag: { es: "respuesta", en: "answer" }, text: { es: "«Это + nombre» (Это Иван) o «Это + sustantivo» (Это студент). «Это» invariable.", en: "'Это + name' (Это Иван) or 'Это + noun' (Это студент). 'Это' invariable." } },
          { tag: { es: "ИК-2 vs ИК-3", en: "ИК-2 vs ИК-3" }, text: { es: "«Кто это?» (ИК-2, con palabra interrog.) vs «Это Анна?» (ИК-3, pregunta sí/no sin palabra interrog.).", en: "'Кто это?' (ИК-2, with question word) vs 'Это Анна?' (ИК-3, yes/no question without question word)." } },
          { tag: { es: "+ profesión", en: "+ profession" }, text: { es: "«Это студент / учитель / врач / друг» — se identifica por papel o profesión, no solo por nombre.", en: "'Это студент / учитель / врач / друг' — identified by role or profession, not only by name." } },
          { tag: { es: "negativa", en: "negative" }, text: { es: "«Кто это? — Это не Анна, это Ольга.» (negación con «не» del Урок 1).", en: "'Кто это? — Это не Анна, это Ольга.' (negation with 'не' from Lesson 1)." } },
          { tag: { es: "encadenar", en: "chain" }, text: { es: "«Кто это? — Это Иван. Он студент.» (pregunta → nombre → pronombre + profesión).", en: "'Кто это? — Это Иван. Он студент.' (question → name → pronoun + profession)." } },
        ],
      },
      title: {
        es: "Pregunta «Кто это?» (ИК-2) y respuesta «Это + sustantivo»",
        en: "Question «Кто это?» (ИК-2) and answer «Это + noun»",
      },
      rule: {
        es: "La pregunta identificativa del Урок 2 es «Кто это?» (¿quién es?), que se usa para animados —personas y animales— y se construye con la palabra interrogativa «Кто» seguida del «Это» invariable del Урок 1. La entonación es ИК-2: la voz desciende de forma marcada en la sílaba tónica de la palabra interrogativa, es decir, en «Кто», y luego continúa a un nivel bajo; esto distingue «Кто это?» (pregunta con palabra interrogativa, ИК-2) de «Это Анна?» (pregunta sí/no sin palabra interrogativa, ИК-3, del Урок 1) y de «Это Иван.» (afirmación, ИК-1). La respuesta reutiliza la construcción «Это» del Урок 1 y admite dos variantes: «Это + nombre» («Это Иван», «Это Анна») y «Это + sustantivo» que identifica por papel o profesión («Это студент» es un estudiante, «Это учитель» es un profesor, «Это врач» es un médico, «Это друг» es un amigo). La negación mantiene la pieza «не» del Урок 1: «Кто это? — Это не Анна, это Ольга.» Y se puede encadenar la identificación con el pronombre y la profesión, aprovechando el género: «Кто это? — Это Иван. Он студент.» (Иван es masculino → он; студент es masculino). Así, el Урок 2 combina tres piezas anteriores —«Это» invariable, pronombre он/она por género, negación «не»— con la novedad de la pregunta con palabra interrogativa y la identificación por sustantivo, lo que permite ya mini-diálogos completos de presentación.",
        en: "The identifying question of Lesson 2 is 'Кто это?' (who is this?), used for animates —people and animals— and built with the question word 'Кто' followed by Lesson 1's invariable 'Это'. The intonation is ИК-2: the voice falls markedly on the stressed syllable of the question word, that is, on 'Кто', and then continues at a low level; this distinguishes 'Кто это?' (question with a question word, ИК-2) from 'Это Анна?' (yes/no question without a question word, ИК-3, from Lesson 1) and from 'Это Иван.' (statement, ИК-1). The answer reuses Lesson 1's 'Это' construction and admits two variants: 'Это + name' ('Это Иван', 'Это Анна') and 'Это + noun' identifying by role or profession ('Это студент' is a student, 'Это учитель' is a teacher, 'Это врач' is a doctor, 'Это друг' is a friend). Negation keeps Lesson 1's 'не' piece: 'Кто это? — Это не Анна, это Ольга.' And the identification can be chained with the pronoun and profession, exploiting gender: 'Кто это? — Это Иван. Он студент.' (Иван is masculine → он; студент is masculine). Thus, Lesson 2 combines three previous pieces —invariable 'Это', pronoun он/она by gender, negation 'не'— with the novelty of the question-word question and identification by noun, allowing already complete presentation mini-dialogues.",
      },
      why: {
        es: "La pregunta con palabra interrogativa del ruso es la tuya, contorno incluido. Tú dices «¿QUIÉN es?» bajando la voz sobre «quién», y la respuesta es «es Iván» o «es estudiante». El ruso hace lo mismo: «Кто это?» baja sobre «Кто» (ИК-2), y la respuesta «Это Иван» o «Это студент» es literalmente tu «es Iván / es estudiante» con el «es» suprimido. La entonación que cae sobre el interrogativo no es un capricho ruso: es la lógica de que la palabra nueva lleve el peso, la misma que hace que tú acentúes «QUIÉN» y no «es».\n\nY la diferencia entre ИК-2 e ИК-3 es la misma que entre «¿quién es?» y «¿es Ana?» en tu boca. «Кто это?» pide información abierta (espera un nombre o un papel), como tu «¿quién es?»; «Это Анна?» pide confirmación (espera sí/no), como tu «¿es Ana?». El español las distingue por la palabra interrogativa y por la entonación; el ruso hace exactamente lo mismo, solo sin «¿» de apertura y sin el verbo «es» que el presente ruso no tiene.",
        en: "Russian's question-word question is yours, contour included. You say '¿QUIÉN es?' dropping the voice on 'quién', and the answer is 'es Iván' or 'es estudiante'. Russian does the same: 'Кто это?' falls on 'Кто' (ИК-2), and the answer 'Это Иван' or 'Это студент' is literally your 'es Iván / es estudiante' with the 'es' suppressed. The intonation that falls on the interrogative is not a Russian whim: it is the logic that the new word carries the weight, the same that makes you stress 'QUIÉN' and not 'es'.\n\nAnd the difference between ИК-2 and ИК-3 is the same as between '¿quién es?' and '¿es Ana?' in your mouth. 'Кто это?' asks for open information (expects a name or role), like your '¿quién es?'; 'Это Анна?' asks for confirmation (expects yes/no), like your '¿es Ana?'. Spanish distinguishes them by the question word and by intonation; Russian does exactly the same, only without the opening '¿' and without the verb 'es' that the Russian present does not have.",
      },
      table: {
        caption: {
          es: "«Кто это?» (ИК-2): pregunta con palabra interrogativa + respuesta",
          en: "'Кто это?' (ИК-2): question-word question + answer",
        },
        headers: [
          { es: "tipo", en: "type" },
          { es: "entonación", en: "intonation" },
          { es: "patrón", en: "pattern" },
          { es: "ejemplo", en: "example" },
        ],
        rows: [
          { label: { es: "pregunta abierta", en: "open question" }, cells: ["ИК-2 (desc. en interrog.)", "Кто + это + ?", "Кто это?"] },
          { label: { es: "respuesta nombre", en: "name answer" }, cells: ["ИК-1 (desc.)", "Это + nombre", "Это Иван."] },
          { label: { es: "respuesta sustantivo", en: "noun answer" }, cells: ["ИК-1 (desc.)", "Это + sustantivo", "Это студент."] },
          { label: { es: "pregunta sí/no", en: "yes/no question" }, cells: ["ИК-3 (asc.)", "Это + nombre + ?", "Это Анна?"] },
        ],
      },
      examples: [
        { ru: "Кто это? — Это Иван.", es: "¿Quién es? — Es Iván.", en: "Who is this? — This is Ivan." },
        { ru: "Кто это? — Это студент.", es: "¿Quién es? — Es un estudiante.", en: "Who is this? — This is a student." },
        { ru: "Кто это? — Это Анна. Она студентка.", es: "¿Quién es? — Es Ana. Es estudiante.", en: "Who is this? — This is Anna. She is a student." },
        { ru: "Кто это? — Это не Анна, это Ольга.", es: "¿Quién es? — No es Ana, es Olga.", en: "Who is this? — This is not Anna, this is Olga." },
        { ru: "Кто это? — Это врач.", es: "¿Quién es? — Es médico.", en: "Who is this? — This is a doctor." },
        { ru: "Это Анна? — Да, это Анна.", es: "¿Es Ana? — Sí, es Ana.", en: "Is that Anna? — Yes, that is Anna." },
      ],
      microCheck: [
        {
          prompt: { es: "¿Qué entonación tiene?", en: "What intonation does it have?" },
          ru: "Кто это?",
          options: ["ИК-1", "ИК-2", "ИК-3"],
          answer: "ИК-2",
          explanation: { es: "Regla: «Кто это?» lleva palabra interrogativa, y las preguntas con palabra interrogativa tienen la entonación ИК-2, que desciende en «Кто».\nAsí se ve: «Кто это? (ИК-2, descendente en la interrogativa).»", en: "Rule: 'Кто это?' has a question word, and questions with a question word use the ИК-2 intonation, which falls on 'Кто'.\nLike this: 'Кто это? (ИК-2, descendente en la interrogativa).'" },
          trap: { es: "Ojo: ИК-3 es la pregunta sin palabra interrogativa («Это Анна?») e ИК-1 la frase declarativa; «Кто это?» lleva interrogativa, así que desciende en «Кто» con ИК-2.", en: "Watch out: ИК-3 is the question without a question word ('Это Анна?') and ИК-1 the declarative sentence; 'Кто это?' has a question word, so it falls on 'Кто' with ИК-2." },
          point: 1,
        },
        {
          prompt: { es: "Completa la respuesta.", en: "Complete the reply." },
          ru: "Кто это? — ___ студент.",
          options: ["Это", "Этот", "Эта", "Эти"],
          answer: "Это",
          explanation: { es: "Regla: para identificar se usa «Это» más el sustantivo, y «Это» es invariable: no cambia de género ni de número («Это студент»).\nAsí se ve: «Кто это? — Это студент.»", en: "Rule: to identify, 'Это' plus the noun is used, and 'Это' is invariable: it does not change for gender or number ('Это студент').\nLike this: 'Кто это? — Это студент.'" },
          trap: { es: "Ojo: «Этот студент» (este estudiante) señala cuál y concuerda en género; para identificar se usa «Это», que no cambia: «Это студент».", en: "Watch out: 'Этот студент' (this student) points at which one and agrees in gender; to identify, 'Это' is used, which does not change: 'Это студент'." },
          point: 2,
          // «Это» aparece en la pregunta mostrada («Кто это?»); no es la respuesta.
        },
        {
          prompt: { es: "¿Qué entonación tiene cada pregunta?", en: "What intonation does each question have?" },
          ru: "Кто это? / Это Анна?",
          options: ["обе ИК-2", "обе ИК-3", "Кто это?=ИК-2; Это Анна?=ИК-3", "Кто это?=ИК-3; Это Анна?=ИК-2"],
          answer: "Кто это?=ИК-2; Это Анна?=ИК-3",
          explanation: { es: "Regla: «Кто это?» lleva palabra interrogativa, así que es ИК-2; «Это Анна?» no la lleva: es la pregunta de sí o no, ИК-3.\nAsí se ve: «Кто это? (ИК-2) / Это Анна? (ИК-3).»", en: "Rule: 'Кто это?' has a question word, so it is ИК-2; 'Это Анна?' has none: it is the yes or no question, ИК-3.\nLike this: 'Кто это? (ИК-2) / Это Анна? (ИК-3).'" },
          trap: { es: "Ojo: el signo de interrogación no decide la entonación: la decide la palabra interrogativa, así que «обе ИК-2» y «обе ИК-3» fallan.", en: "Watch out: the question mark does not decide the intonation: the question word does, so 'both ИК-2' and 'both ИК-3' fail." },
          point: 3,
        },
        {
          prompt: { es: "Elige el pronombre correcto.", en: "Pick the correct pronoun." },
          ru: "Кто это? — Это Анна. ___ студентка.",
          options: ["Она", "Он", "Оно", "Они"],
          answer: "Она",
          explanation: { es: "Regla: tras identificar con «Это» se encadena el pronombre con lo que la persona es: «Анна» es femenina, así que «Она» con «студентка», también femenina.\nAsí se ve: «Кто это? — Это Анна. Она студентка.»", en: "Rule: after identifying with 'Это', the pronoun is chained with what the person is: 'Анна' is feminine, so 'Она' with 'студентка', also feminine.\nLike this: 'Кто это? — Это Анна. Она студентка.'" },
          trap: { es: "Ojo: «Он» es la cadena de los masculinos («Это Иван. Он студент») y «Они» es plural; «Анна» y «студентка» son femeninas, así que el pronombre es «Она».", en: "Watch out: 'Он' is the chain for masculines ('Это Иван. Он студент') and 'Они' is plural; 'Анна' and 'студентка' are feminine, so the pronoun is 'Она'." },
          point: 6,
        },
        {
          prompt: { es: "Completa con la negación.", en: "Complete with the negation." },
          ru: "Кто это? — Это ___ Анна, это Ольга.",
          options: ["не", "нет", "ни", "но"],
          answer: "не",
          explanation: { es: "Regla: la negación de la frase se hace con «не» delante de la palabra negada: «Это не Анна, это Ольга».\nAsí se ve: «Это не Анна, это Ольга.»", en: "Rule: sentence negation is done with 'не' before the negated word: 'Это не Анна, это Ольга'.\nLike this: 'Это не Анна, это Ольга.'" },
          trap: { es: "Ojo: «нет» significa «no hay» y no niega dentro de la frase; aquí solo el primer «не» niega, y «это Ольга» queda afirmativo.", en: "Watch out: 'нет' means 'there is not' and does not negate inside the sentence; here only the first 'не' negates, and 'это Ольга' stays affirmative." },
          point: 5,
        },
        {
          prompt: { es: "¿Es animado o inanimado?", en: "Is it animate or inanimate?" },
          ru: "врач",
          options: ["animado → Кто?", "inanimado → Что?"],
          answer: "animado → Кто?",
          explanation: { es: "Regla: «врач» es una profesión, o sea una persona: las personas son animadas y se identifican por su papel («Это врач»), así que la pregunta es «Кто».\nAsí se ve: «Кто это? — Это врач (animado).»", en: "Rule: 'врач' is a profession, that is, a person: people are animate and are identified by their role ('Это врач'), so the question is 'Кто'.\nLike this: 'Кто это? — Это врач (animado).'" },
          trap: { es: "Ojo: que «врач» acabe en consonante y sea masculino no decide la pregunta: la decide que es una persona; género y animacidad son cosas distintas.", en: "Watch out: that 'врач' ends in a consonant and is masculine does not decide the question: being a person does; gender and animacy are different things." },
          point: 4,
        },
      ],
      // Sin linkTheory: combina Это (Урок 1) + Кто/ИК-2 (Урок 2)
    },

    // ---- 2.4 Nuevas consonantes: к, г, х, с, з, р ----
    {
      id: "l2-consonants",
      ruleStructured: {
        lead: { es: "El Урок 2 añade 6 consonantes al alfabeto: к [k], г [g], х [x] (fricativa velar sorda, sin equivalente español), с [s], з [z], р [r] (vibrante múltiple, como «rr»). Pares звонкие/глухие nuevos: г-к, з-с. Trampas: «р» parece la «P» latina pero suena [r]; «с» parece la «C» pero suena [s].", en: "Lesson 2 adds 6 consonants to the alphabet: к [k], г [g], х [x] (voiceless velar fricative, no Spanish equivalent), с [s], з [z], р [r] (rolled trill, like 'rr'). New voiced/voiceless pairs: г-к, з-с. Traps: 'р' looks like Latin 'P' but sounds [r]; 'с' looks like Latin 'C' but sounds [s]." },
        points: [
          { tag: { es: "к [k]", en: "к [k]" }, text: { es: "Sorda, como la «c/k» española: «как», «класс», «окно».", en: "Voiceless, like Spanish 'c/k'. 'как', 'класс', 'окно'." } },
          { tag: { es: "г [g]", en: "г [g]" }, text: { es: "Sonora, como «g» de «gato». «где», «газета», «друг». Par: г-к.", en: "Voiced, like 'g' in 'gato'. 'где', 'газета', 'друг'. Pair: г-к." } },
          { tag: { es: "х [x]", en: "х [x]" }, text: { es: "Fricativa velar sorda, sin equivalente español: como «ch» alemana de «Buch» o la «j» fuerte. «хлеб», «хорошо», «муха».", en: "Voiceless velar fricative, no Spanish equivalent: like German 'ch' in 'Buch'. 'хлеб', 'хорошо', 'муха'." } },
          { tag: { es: "с [s]", en: "с [s]" }, text: { es: "Sorda [s]. «стол», «класс», «спасибо». Par: з-с. Trampa: parece la «C» latina.", en: "Voiceless [s]. 'стол', 'класс', 'спасибо'. Pair: з-с. Trap: looks like Latin 'C'." } },
          { tag: { es: "з [z]", en: "з [z]" }, text: { es: "Sonora [z], como la «z» inglesa. «завтра», «зонт», «газета». Par: з-с.", en: "Voiced [z], like English 'z'. 'завтра', 'зонт', 'газета'. Pair: з-с." } },
          { tag: { es: "р [r]", en: "р [r]" }, text: { es: "Vibrante múltiple sonora, como la «rr» española. «Россия», «урок», «друг». Trampa: parece la «P» latina.", en: "Voiced rolled trill, like Spanish 'rr'. 'Россия', 'урок', 'друг'. Trap: looks like Latin 'P'." } },
        ],
      },
      title: {
        es: "Nuevas consonantes: к, г, х, с, з, р (sonidos, pares y trampas)",
        en: "New consonants: к, г, х, с, з, р (sounds, pairs and traps)",
      },
      rule: {
        es: "El Урок 2 amplía el alfabeto con seis consonantes nuevas que, sumadas a las nueve del Урок 1 (л, м, н, п, б, ф, в, т, д), dan quince consonantes. Las seis son: «к» [k], consonante oclusiva sorda, como la «c» o «k» española («как», «класс», «книга»); «г» [g], oclusiva sonora, como la «g» de «gato» («где», «газета», «друг»); «х» [x], fricativa velar sorda que NO tiene equivalente en español y se parece a la «ch» alemana de «Buch» o a la «j» fuerte castellana pero más suave («хлеб» pan, «хорошо» bien, «муха» mosca); «с» [s], fricativa sorda, como la «s» española («стол», «класс», «спасибо»); «з» [z], fricativa sonora, como la «z» inglesa de «zoo» o la «s» sonora intervocálica («завтра» mañana, «зонт» paraguas, «газета» periódico); y «р» [r], vibrante múltiple sonora, como la «rr» española de «perro» o «roca» («Россия» Rusia, «урок» lección, «друг» amigo). Las trampas principales con el latino son dos: «р» se parece a la «P» latina pero suena [r] (vibrante, no oclusiva), y «с» se parece a la «C» latina pero suena [s] (no [k] ni [θ]); «х» se parece a la «X» latina y su sonido [x] se asemeja, así que esta es la trampa menor. Estas consonantes forman dos pares nuevos de sonora/sorda (звонкие/глухие) que se suman a los del Урок 1 (б-п, в-ф, д-т): el par «г» [g] ↔ «к» [k] (sonora/sorda, mismo punto de articulación) y el par «з» [z] ↔ «с» [s]. La consonante «х» [x] no tiene pareja sonora (es siempre sorda), y «р» [r] es una sonorante (siempre sonora, como л, м, н). Como en el Урок 1, las sonoras se ensordecen a final de palabra: «друг» se pronuncia [druk] (la «г» final suena [k]). Con estas seis letras el alumno puede ya leer palabras frecuentes del Урок 2 como «кто», «что», «где», «когда», «урок», «студент», «газета».",
        en: "Lesson 2 expands the alphabet with six new consonants which, added to the nine of Lesson 1 (л, м, н, п, б, ф, в, т, д), make fifteen consonants. The six are: 'к' [k], voiceless stop consonant, like Spanish 'c' or 'k' ('как', 'класс', 'книга'); 'г' [g], voiced stop, like 'g' in 'gato' ('где', 'газета', 'друг'); 'х' [x], voiceless velar fricative that has NO equivalent in Spanish and resembles the German 'ch' of 'Buch' or a strong Spanish 'j' but softer ('хлеб' bread, 'хорошо' well, 'муха' fly); 'с' [s], voiceless fricative, like Spanish 's' ('стол', 'класс', 'спасибо'); 'з' [z], voiced fricative, like English 'z' of 'zoo' or the voiced intervocalic 's' ('завтра' tomorrow, 'зонт' umbrella, 'газета' newspaper); and 'р' [r], voiced rolled trill, like Spanish 'rr' of 'perro' or 'roca' ('Россия' Russia, 'урок' lesson, 'друг' friend). The main traps with Latin are two: 'р' looks like Latin 'P' but sounds [r] (rolled, not stop), and 'с' looks like Latin 'C' but sounds [s] (not [k] nor [θ]); 'х' looks like Latin 'X' and its sound [x] resembles it, so this is the lesser trap. These consonants form two new voiced/voiceless pairs (звонкие/глухие) added to those of Lesson 1 (б-п, в-ф, д-т): the pair 'г' [g] ↔ 'к' [k] (voiced/voiceless, same place of articulation) and the pair 'з' [z] ↔ 'с' [s]. The consonant 'х' [x] has no voiced partner (always voiceless), and 'р' [r] is a sonorant (always voiced, like л, м, н). As in Lesson 1, voiced consonants devoice at the end of a word: 'друг' is pronounced [druk] (the final 'г' sounds [k]). With these six letters the learner can already read frequent Lesson 2 words such as 'кто', 'что', 'где', 'когда', 'урок', 'студент', 'газета'.",
      },
      why: {
        es: "La mitad de estas letras ya son tuyas. La «р» rusa es tu «rr»: la vibrante múltiple de «perro» y «roca», idéntica; solo miente la forma, porque parece una «P» latina. La «с» es tu «s» de siempre. La «к» es tu «c/k» de «casa» y «kilo». La «г» es tu «g» de «gato». La «х» es casi tu «j» de «jamón»: una fricativa velar sorda, un poco más suave que la j española fuerte pero del mismo tipo. Y la «з» [z] es el sonido que tu «s» hace entre vocales en «mismo» o «desde» — una s con voz, que el ruso eleva a letra propia.\n\nLos pares sonora/sorda nuevos (г-к, з-с) son la misma máquina del Урок 1: «gato»/«cato» se oponen solo por la voz, como «бака»/«пака». Y el ensordecimiento final («друг» → [druk], la «г» final suena [k]) es la consecuencia inevitable del par: al final de palabra la voz se relaja y la sonora se vuelve sorda. El español no lo ve porque sus palabras casi nunca terminan en consonante sonora, pero la lógica es la misma que en tus pares b/p.",
        en: "Half of these letters are already yours. Russian 'р' is your 'rr': the rolled trill of 'perro' and 'roca', identical; only the shape lies, because it looks like a Latin 'P'. 'с' is your everyday 's'. 'к' is your 'c/k' of 'casa' and 'kilo'. 'г' is your 'g' of 'gato'. 'х' is almost your 'j' of 'jamón': a voiceless velar fricative, a bit softer than the strong Spanish j but of the same kind. And 'з' [z] is the sound your 's' makes between vowels in 'mismo' or 'desde' — a voiced s, which Russian promotes to its own letter.\n\nThe new voiced/voiceless pairs (г-к, з-с) are the same machine as Lesson 1: 'gato'/'cato' oppose only by voice, like 'бака'/'пака'. And final devoicing ('друг' → [druk], the final 'г' sounds [k]) is the inevitable consequence of the pair: at the end of a word voice relaxes and the voiced becomes voiceless. Spanish does not see it because its words almost never end in a voiced consonant, but the logic is the same as in your b/p pairs.",
      },
      table: {
        caption: {
          es: "Nuevas consonantes del Урок 2: sonido, par y trampa",
          en: "New Lesson 2 consonants: sound, pair and trap",
        },
        headers: [
          { es: "letra", en: "letter" },
          { es: "sonido", en: "sound" },
          { es: "par", en: "pair" },
          { es: "trampa/ejemplo", en: "trap/example" },
        ],
        rows: [
          { label: { es: "к", en: "к" }, cells: ["[k] sorda", "г-к (sordo)", "= c/k esp.; класс"] },
          { label: { es: "г", en: "г" }, cells: ["[g] sonora", "г-к (sonoro)", "= g «gato»; друг [druk]"] },
          { label: { es: "х", en: "х" }, cells: ["[x] sorda", "(sin par)", "sin eq. esp.; хорошо"] },
          { label: { es: "с", en: "с" }, cells: ["[s] sorda", "з-с (sordo)", "parece «C»→[s]; стол"] },
          { label: { es: "з", en: "з" }, cells: ["[z] sonora", "з-с (sonoro)", "= z inglesa; завтра"] },
          { label: { es: "р", en: "р" }, cells: ["[r] vibrante", "(sonorant)", "parece «P»→[r]; Россия"] },
        ],
      },
      examples: [
        { ru: "кто [kto]", es: "quién — se lee [kto].", en: "who — read [kto]." },
        { ru: "что [ʂto]", es: "qué — se lee [ʂto] (la «ч» se verá luego).", en: "what — read [ʂto] ('ч' seen later)." },
        { ru: "где [gdʲe]", es: "dónde — se lee [gdʲe].", en: "where — read [gdʲe]." },
        { ru: "урок [uˈrok]", es: "lección — se lee [uˈrok] (р=[r]).", en: "lesson — read [uˈrok] (р=[r])." },
        { ru: "друг [druk]", es: "amigo — la «г» final se ensordece → [druk].", en: "friend — final 'г' devoices → [druk]." },
        { ru: "хорошо [xərɐˈʂo]", es: "bien — «х»=[x], «р»=[r].", en: "well — 'х'=[x], 'р'=[r]." },
      ],
      microCheck: [
        {
          prompt: { es: "¿Qué sonido tiene «р»?", en: "What sound does 'р' have?" },
          ru: "р",
          options: ["[r]", "[p]", "[ɾ]"],
          answer: "[r]",
          explanation: { es: "Regla: la letra «р» parece la «P» latina, pero suena como la «rr» española: una vibrante sonora.\nAsí se ve: «Россия (р vibrante).»", en: "Rule: the letter 'р' looks like Latin 'P', but it sounds like Spanish 'rr': a voiced trill.\nLike this: 'Россия (р vibrante).'" },
          trap: { es: "Ojo: «[p]» tienta porque se lee la forma latina y «[ɾ]» es la «r» suave española; la «р» rusa siempre vibra como la «rr».", en: "Watch out: '[p]' tempts you because you read the Latin shape, and '[ɾ]' is the soft Spanish 'r'; Russian 'р' always trills like 'rr'." },
          point: 6,
        },
        {
          prompt: { es: "¿Qué sonido tiene esta letra?", en: "What sound does this letter have?" },
          ru: "с",
          options: ["[s]", "[k]", "[θ]"],
          answer: "[s]",
          explanation: { es: "Regla: la letra «с» parece la «C» latina, pero suena siempre [s]: no es la «k» de «casa» ni la «z» de «zapato».\nAsí se ve: «спасибо.»", en: "Rule: the letter 'с' looks like Latin 'C', but it always sounds [s]: it is not the 'k' of 'casa' nor the 'z' of 'zapato'.\nLike this: 'спасибо.'" },
          trap: { es: "Ojo: «[k]» y «[θ]» son los sonidos que la «C» latina puede tener en español, pero la «с» rusa no cambia: suena siempre [s].", en: "Watch out: '[k]' and '[θ]' are the sounds Latin 'C' can have in Spanish, but Russian 'с' never changes: it always sounds [s]." },
          point: 4,
        },
        {
          prompt: { es: "¿Cuál es su pareja sorda?", en: "What is its voiceless pair?" },
          ru: "г → ?",
          options: ["к", "х", "с", "з"],
          answer: "к",
          explanation: { es: "Regla: cada sonora tiene una pareja sorda del mismo punto de articulación: «г» [g] su pareja es «к» [k].\nAsí se ve: «класс.»", en: "Rule: every voiced consonant has a voiceless partner at the same place of articulation: for 'г' [g] it is 'к' [k].\nLike this: 'класс.'" },
          trap: { es: "Ojo: «х» también es sorda, pero no es la pareja de «г»: las parejas se distinguen solo por sonora o sorda, y «з» es sonora.", en: "Watch out: 'х' is also voiceless, but it is not the partner of 'г': pairs differ only in voiced or voiceless, and 'з' is voiced." },
          point: 2,
        },
        {
          prompt: { es: "¿Cuál es su pareja sorda?", en: "What is its voiceless pair?" },
          ru: "з → ?",
          options: ["с", "к", "х", "г"],
          answer: "с",
          explanation: { es: "Regla: «з» es sonora [z] y su pareja sorda es «с» [s]: las dos forman el par з-с.\nAsí se ve: «спасибо.»", en: "Rule: 'з' is voiced [z] and its voiceless partner is 'с' [s]: the two make up the з-с pair.\nLike this: 'спасибо.'" },
          trap: { es: "Ojo: la pareja de «з» no es «к»: esa es la de «г»; «з» y «с» se distinguen solo en sonora o sorda.", en: "Watch out: the partner of 'з' is not 'к': that one belongs to 'г'; 'з' and 'с' differ only in being voiced or voiceless." },
          point: 5,
        },
        {
          prompt: { es: "¿Cómo suena la «г» final?", en: "How does the final 'г' sound?" },
          ru: "друг",
          options: ["[k]", "[g]", "[x]"],
          answer: "[k]",
          explanation: { es: "Regla: «друг» termina en la sonora «г», y una sonora a final de palabra se ensordece: suena como su pareja sorda «к», así que se lee [druk].\nAsí se ve: «друг (г se ensordece: [druk]).»", en: "Rule: 'друг' ends in the voiced 'г', and a voiced consonant at the end of a word devoices: it sounds like its voiceless partner 'к', so the word reads [druk].\nLike this: 'друг (г se ensordece: [druk]).'" },
          trap: { es: "Ojo: aunque se escriba «г», a final de palabra no suena [g]: la sonora toma el sonido de su pareja sorda; «[x]» sería la letra «х».", en: "Watch out: even though it is written 'г', at the end of a word it does not sound [g]: the voiced consonant takes its voiceless partner's sound; '[x]' would be the letter 'х'." },
          point: 2,
        },
        {
          prompt: { es: "¿A qué sonido se parece «х»?", en: "Which sound does 'х' resemble?" },
          ru: "х",
          options: ["«ch» alemana", "«x» de «taxi»", "«k» española", "«g» española"],
          answer: "«ch» alemana",
          explanation: { es: "Regla: la letra «х» no tiene equivalente exacto en español: es una fricativa velar sorda, parecida a la «ch» alemana de «Buch».\nAsí se ve: «хорошо (х suena «ch» alemana).»", en: "Rule: the letter 'х' has no exact equivalent in Spanish: it is a voiceless velar fricative, close to the German 'ch' of 'Buch'.\nLike this: 'хорошо (х suena «ch» alemana).'" },
          trap: { es: "Ojo: aunque «х» se escribe como una «x», no suena [ks]: es una fricativa velar sorda, como la «ch» alemana de «Buch», y no como la «k» o la «g» españolas.", en: "Watch out: although 'х' is written like an 'x', it does not sound [ks]: it is a voiceless velar fricative, like the German 'ch' of 'Buch', and not like Spanish 'k' or 'g'." },
          point: 3,
        },
        {
          prompt: { es: "¿Qué sonido tiene «к»?", en: "What sound does 'к' have?" },
          ru: "к",
          options: ["[k]", "[g]", "[x]"],
          answer: "[k]",
          explanation: { es: "Regla: «к» es sorda y suena [k], como la «c/k» española: «как», «класс», «окно».\nAsí se ve: «как.»", en: "Rule: 'к' is voiceless and sounds [k], like Spanish 'c/k': 'как', 'класс', 'окно'.\nLike this: 'как.'" },
          trap: { es: "Ojo: «[g]» es el sonido de su pareja sonora «г», y «[x]» el de la letra «х»: «к» es sorda y suena siempre [k].", en: "Watch out: '[g]' is the sound of its voiced partner 'г', and '[x]' that of the letter 'х': 'к' is voiceless and always sounds [k]." },
          point: 1,
        },
      ],
      // Sin linkTheory: la tabla de consonantes es autocontenida
    },

    // ---- 2.5 ИК-2 + «Когда?» + adverbios de tiempo + «Как вас зовут?» ----
    {
      id: "l2-ik2-when",
      ruleStructured: {
        lead: { es: "ИК-2 es la entonación de pregunta CON palabra interrogativa (Кто? Что? Где? Когда? Как?): desciende en la tónica de la palabra interrogativa. «Когда урок? — Урок утром.» usa el adverbio de tiempo утром (mañana), днём (día), вечером (tarde), ночью (noche). Y «Как вас зовут? — Меня зовут...» es la presentación formal (usted), forma fija cuyo paradigma completo llega en Урок 5.", en: "ИК-2 is the intonation of questions WITH a question word (Кто? Что? Где? Когда? Как?): it falls on the stressed syllable of the question word. 'Когда урок? — Урок утром.' uses the time adverb утром (morning), днём (day), вечером (evening), ночью (night). And 'Как вас зовут? — Меня зовут...' is the formal introduction (usted), a fixed form whose full paradigm arrives in Lesson 5." },
        points: [
          { tag: { es: "ИК-2", en: "ИК-2" }, text: { es: "Pregunta con palabra interrogativa: desciende en la tónica de Кто/Что/Где/Когда/Как. «Кто это?», «Когда урок?»", en: "Question with question word: falls on the stressed syllable of Кто/Что/Где/Когда/Как. 'Кто это?', 'Когда урок?'" } },
          { tag: { es: "vs ИК-1/ИК-3", en: "vs ИК-1/ИК-3" }, text: { es: "ИК-1 declarativa («Это Иван.»), ИК-3 pregunta sí/no («Это Анна?»), ИК-2 pregunta con interrogativa («Кто это?»).", en: "ИК-1 declarative ('Это Иван.'), ИК-3 yes/no question ('Это Анна?'), ИК-2 question-word question ('Кто это?')." } },
          { tag: { es: "Когда?", en: "Когда?" }, text: { es: "«Когда урок?» — Урок утром. (cuándo es la clase — por la mañana).", en: "'Когда урок?' — Урок утром. (when is the class — in the morning)." } },
          { tag: { es: "tiempo", en: "time" }, text: { es: "утром (mañana), днём (día/tarde), вечером (tarde), ночью (noche).", en: "утром (morning), днём (daytime), вечером (evening), ночью (night)." } },
          { tag: { es: "Как вас зовут?", en: "Как вас зовут?" }, text: { es: "Presentación formal (usted): «Как вас зовут? — Меня зовут Иван.» Informal (tú): «Как тебя зовут?»", en: "Formal introduction (usted): 'Как вас зовут? — Меня зовут Иван.' Informal (tú): 'Как тебя зовут?'" } },
          { tag: { es: "forma fija", en: "fixed form" }, text: { es: "«Меня зовут + nombre» es un bloque fijo; el paradigma completo (todas las personas) llega en Урок 5.", en: "'Меня зовут + name' is a fixed block; the full paradigm (all persons) arrives in Lesson 5." } },
        ],
      },
      title: {
        es: "ИК-2 (pregunta con palabra interrogativa) + «Когда?» + «Как вас зовут?»",
        en: "ИК-2 (question-word question) + «Когда?» + «Как вас зовут?»",
      },
      rule: {
        es: "El Урок 2 introduce la segunda entonación rusa, ИК-2, que se usa para las preguntas CON palabra interrogativa —«Кто?» (¿quién?), «Что?» (¿qué?), «Где?» (¿dónde?), «Когда?» (¿cuándo?), «Как?» (¿cómo?)— y se caracteriza porque la voz desciende de forma marcada en la sílaba tónica de la palabra interrogativa, manteniéndose luego a un nivel bajo. Así «Кто это?» desciende en «Кто», «Когда урок?» desciende en «Когда», «Где метро?» desciende en «Где». Esto completa el cuadro de entonaciones iniciado en el Урок 1: ИК-1 es la declarativa (descendente en la tónica: «Это Иван.»), ИК-3 es la pregunta sí/no sin palabra interrogativa (ascendente: «Это Анна?»), e ИК-2 es la pregunta con palabra interrogativa (descendente en el interrogativo: «Кто это?», «Когда урок?»). La distinción es funcional: ИК-2 pide información abierta (espera una respuesta de contenido: «Это студент», «Урок утром»), mientras ИК-3 pide confirmación (espera «Да/Нет»). Junto a ИК-2, el Урок 2 trabaja la pregunta «Когда урок?» (¿cuándo es la clase?) y sus respuestas con adverbios de tiempo: «Урок утром» (la clase es por la mañana), «Урок днём» (por la tarde/día), «Урок вечером» (por la tarde), «Урок ночью» (por la noche) —cuatro adverbios formados sobre el sustantivo del momento del día más el instrumental -ом/-ей, aunque aquí se usan como bloques fijos. Finalmente, el Урок 2 introduce la presentación formal «Как вас зовут?» (¿cómo se llama usted?), con la respuesta fija «Меня зовут + nombre» (Me llamo + nombre); la forma informal de tú es «Как тебя зовут?». Esta es una construcción fija cuyo paradigma completo —cómo se conjuga el verbo «звать» con todas las personas— se aprenderá en el Урок 5, pero que conviene usar como bloque desde el Урок 2 para poder presentarse. Con ИК-2, «Когда?» y «Как вас зовут?», el alumno amplía sus preguntas más allá del sí/no del Урок 1 y puede ya preguntar por quién, qué, dónde, cuándo y cómo, y presentarse formalmente.",
        en: "Lesson 2 introduces the second Russian intonation, ИК-2, used for questions WITH a question word —'Кто?' (who), 'Что?' (what), 'Где?' (where), 'Когда?' (when), 'Как?' (how)— and characterized by the voice falling markedly on the stressed syllable of the question word, then staying at a low level. Thus 'Кто это?' falls on 'Кто', 'Когда урок?' falls on 'Когда', 'Где метро?' falls on 'Где'. This completes the intonation picture begun in Lesson 1: ИК-1 is the declarative (falling on the stressed syllable: 'Это Иван.'), ИК-3 is the yes/no question without a question word (rising: 'Это Анна?'), and ИК-2 is the question with a question word (falling on the interrogative: 'Кто это?', 'Когда урок?'). The distinction is functional: ИК-2 asks for open information (expects a content answer: 'Это студент', 'Урок утром'), while ИК-3 asks for confirmation (expects 'Да/Нет'). Alongside ИК-2, Lesson 2 works the question 'Когда урок?' (when is the class?) and its answers with time adverbs: 'Урок утром' (the class is in the morning), 'Урок днём' (in the daytime), 'Урок вечером' (in the evening), 'Урок ночью' (at night) — four adverbs built on the noun for the time of day plus the instrumental -ом/-ей, though here used as fixed blocks. Finally, Lesson 2 introduces the formal introduction 'Как вас зовут?' (what is your name, usted), with the fixed answer 'Меня зовут + name' (my name is + name); the informal tú form is 'Как тебя зовут?'. This is a fixed construction whose full paradigm —how the verb 'звать' conjugates with all persons— will be learned in Lesson 5, but is worth using as a block from Lesson 2 to be able to introduce oneself. With ИК-2, 'Когда?' and 'Как вас зовут?', the learner expands their questions beyond the Урок 1 yes/no and can already ask who, what, where, when and how, and introduce themselves formally.",
      },
      why: {
        es: "«Когда урок? — Урок утром.» es tu «¿cuándo es la clase? — por la mañana», con el «es» suprimido y el «por la» condensado. Tu «por la mañana» es tres palabras; el ruso las funde en una, «утром», pero el trabajo cognitivo es idéntico: un adverbio que sitúa la clase en un momento del día. Y la entonación ИК-2 que baja sobre «Когда» es la misma que tu «¿CUÁNDO?» acentúa: la palabra interrogativa lleva el peso, igual que en «¿QUIÉN es?».\n\nLo más instructivo es «Как вас зовут?» frente a «Как тебя зовут?». Es tu «¿cómo se llama?» frente a «¿cómo te llamas?»: misma oposición tú/usted, mismo cambio de pronombre (te↔se, тебя↔вас). La única diferencia es dónde cae la marca: el español la duplica en el pronombre y en el verbo («te llamas»/«se llama»), el ruso la pone solo en el pronombre («тебя»/«вас») porque «зовут» no se conjuga — es un bloque fijo que llega completo en Урок 5. Mismo corte de cortesía, menos piezas que mover.",
        en: "'Когда урок? — Урок утром.' is your '¿cuándo es la clase? — por la mañana', with the 'es' suppressed and the 'por la' condensed. Your 'por la mañana' is three words; Russian fuses them into one, 'утром', but the cognitive work is identical: an adverb that places the class in a moment of the day. And the ИК-2 intonation falling on 'Когда' is the same that your '¿CUÁNDO?' stresses: the question word carries the weight, as in '¿QUIÉN es?'.\n\nThe most instructive piece is 'Как вас зовут?' versus 'Как тебя зовут?'. It is your '¿cómo se llama?' versus '¿cómo te llamas?': same tú/usted opposition, same pronoun change (te↔se, тебя↔вас). The only difference is where the mark falls: Spanish duplicates it on the pronoun and on the verb ('te llamas'/'se llama'), Russian puts it only on the pronoun ('тебя'/'вас') because 'зовут' does not conjugate — it is a fixed block that arrives complete in Lesson 5. Same courtesy cut, fewer pieces to move.",
      },
      table: {
        caption: {
          es: "ИК-2 vs ИК-1/ИК-3, «Когда?», adverbios de tiempo y presentación",
          en: "ИК-2 vs ИК-1/ИК-3, «Когда?», time adverbs and introduction",
        },
        headers: [
          { es: "pieza", en: "piece" },
          { es: "tipo", en: "type" },
          { es: "uso/ejemplo", en: "use/example" },
        ],
        rows: [
          { label: { es: "ИК-1", en: "ИК-1" }, cells: ["declarativa (desc.)", "Это Иван."] },
          { label: { es: "ИК-2", en: "ИК-2" }, cells: ["pregunta con interrog. (desc. en interrog.)", "Кто это? / Когда урок?"] },
          { label: { es: "ИК-3", en: "ИК-3" }, cells: ["pregunta sí/no (asc.)", "Это Анна?"] },
          { label: { es: "Когда?", en: "Когда?" }, cells: ["interrog. temporal + adverbio", "Когда урок? — Урок утром."] },
          { label: { es: "adverbios", en: "adverbs" }, cells: ["утром / днём / вечером / ночью", "Урок утром."] },
          { label: { es: "Как вас зовут?", en: "Как вас зовут?" }, cells: ["presentación formal (fija)", "Меня зовут Иван."] },
        ],
      },
      examples: [
        { ru: "Кто это? (ИК-2)", es: "¿Quién es? (pregunta abierta)", en: "Who is this? (open question)" },
        { ru: "Когда урок? (ИК-2)", es: "¿Cuándo es la clase? (con palabra interrogativa)", en: "When is the class? (with question word)" },
        { ru: "Урок утром.", es: "La clase es por la mañana.", en: "The class is in the morning." },
        { ru: "Это Анна? (ИК-3)", es: "¿Es Ana? (pregunta sí/no)", en: "Is that Anna? (yes/no question)" },
        { ru: "Как вас зовут? — Меня зовут Иван.", es: "¿Cómo se llama usted? — Me llamo Iván.", en: "What is your name? — My name is Ivan." },
        { ru: "Как тебя зовут? — Меня зовут Анна.", es: "¿Cómo te llamas? — Me llamo Ana.", en: "What is your name? — My name is Anna." },
      ],
      microCheck: [
        {
          prompt: { es: "¿Qué entonación tiene?", en: "What intonation does it have?" },
          ru: "Когда урок?",
          options: ["ИК-1", "ИК-2", "ИК-3"],
          answer: "ИК-2",
          explanation: { es: "Regla: «Когда» es palabra interrogativa, y las preguntas con palabra interrogativa llevan la entonación ИК-2, que desciende en la sílaba tónica de la interrogativa.\nAsí se ve: «Когда урок? (ИК-2, con descenso en «Когда»).»", en: "Rule: 'Когда' is a question word, and questions with a question word take the ИК-2 intonation, which falls on the stressed syllable of the question word.\nLike this: 'Когда урок? (ИК-2, con descenso en «Когда»).'" },
          trap: { es: "Ojo: ИК-1 es la frase declarativa e ИК-3 la pregunta de sí o no; «Когда урок?» es abierta y con interrogativa, así que ИК-2.", en: "Watch out: ИК-1 is the declarative sentence and ИК-3 the yes or no question; 'Когда урок?' is open and has a question word, so ИК-2." },
          point: 1,
        },
        {
          prompt: { es: "¿Qué entonación tiene cada pregunta?", en: "What intonation does each question have?" },
          ru: "Это Анна? / Кто это?",
          options: ["обе ИК-2", "обе ИК-3", "Это Анна?=ИК-3; Кто это?=ИК-2", "Это Анна?=ИК-2; Кто это?=ИК-3"],
          answer: "Это Анна?=ИК-3; Кто это?=ИК-2",
          explanation: { es: "Regla: «Это Анна?» no lleva palabra interrogativa: es la pregunta de sí o no, ИК-3; «Кто это?» sí la lleva, así que es ИК-2.\nAsí se ve: «Это Анна? (ИК-3) / Кто это? (ИК-2).»", en: "Rule: 'Это Анна?' has no question word: it is the yes or no question, ИК-3; 'Кто это?' has one, so it is ИК-2.\nLike this: 'Это Анна? (ИК-3) / Кто это? (ИК-2).'" },
          trap: { es: "Ojo: «обе ИК-2» y «обе ИК-3» olvidan que las dos preguntas son de tipos distintos; lo que decide es la palabra interrogativa, no el signo.", en: "Watch out: 'both ИК-2' and 'both ИК-3' forget that the two questions are of different types; what decides is the question word, not the mark." },
          point: 2,
        },
        {
          prompt: { es: "Completa con el adverbio de tiempo («por la mañana»).", en: "Complete with the time adverb ('in the morning')." },
          ru: "Урок ___.",
          options: ["утром", "днём", "вечером", "ночью"],
          answer: "утром",
          explanation: { es: "Regla: «por la mañana» se dice «утром»: la lección da los cuatro adverbios del día, «утром», «днём», «вечером» y «ночью».\nAsí se ve: «Урок утром.»", en: "Rule: 'in the morning' is 'утром': the lesson gives the four adverbs of the day, 'утром', 'днём', 'вечером' and 'ночью'.\nLike this: 'Урок утром.'" },
          trap: { es: "Ojo: «днём» es el día y «вечером» la tarde: si la frase dice «por la mañana», el adverbio es «утром».", en: "Watch out: 'днём' is the daytime and 'вечером' the evening: if the sentence says 'in the morning', the adverb is 'утром'." },
          point: 4,
        },
        {
          prompt: { es: "Completa la pregunta (formal).", en: "Complete the question (formal)." },
          ru: "Как ___ зовут?",
          options: ["вас", "тебя", "его", "её"],
          answer: "вас",
          explanation: { es: "Regla: la presentación formal, de usted, usa «вас»: «Как вас зовут?»; la informal, de tú, usa «тебя»: «Как тебя зовут?».\nAsí se ve: «Как вас зовут?»", en: "Rule: the formal introduction, usted, uses 'вас': 'Как вас зовут?'; the informal one, tú, uses 'тебя': 'Как тебя зовут?'.\nLike this: 'Как вас зовут?'" },
          trap: { es: "Ojo: «тебя» es la forma de tú, y aquí la pregunta es formal; «его» y «её» preguntan por otra persona («Как его зовут?»).", en: "Watch out: 'тебя' is the tú form, and this question is formal; 'его' and 'её' ask about another person ('Как его зовут?')." },
          point: 5,
        },
        {
          prompt: { es: "Respuesta a «Как вас зовут?»", en: "Answer to 'Как вас зовут?'" },
          ru: "— ___ Иван.",
          options: ["Меня зовут", "Тебя зовут", "Это", "Он"],
          answer: "Меня зовут",
          explanation: { es: "Regla: la respuesta a la presentación es el bloque fijo «Меня зовут» más el nombre: «Меня зовут Иван».\nAsí se ve: «Меня зовут Иван.»", en: "Rule: the answer to the introduction is the fixed block 'Меня зовут' plus the name: 'Меня зовут Иван'.\nLike this: 'Меня зовут Иван.'" },
          trap: { es: "Ojo: «Тебя зовут Иван» pregunta en vez de responder, y «Это» y «Он» presentan a otra persona, no a ti.", en: "Watch out: 'Тебя зовут Иван' asks instead of answering, and 'Это' and 'Он' present someone else, not you." },
          point: 6,
        },
        {
          prompt: { es: "En la lección 2, ¿cómo se usa esta expresión?", en: "In Lesson 2, how is this expression used?" },
          ru: "Меня зовут",
          options: ["como bloque fijo", "conjugado por personas", "solo en pasado", "con el auxiliar быть"],
          answer: "como bloque fijo",
          explanation: { es: "Regla: en esta lección «Меня зовут» se usa como bloque fijo, sin conjugar: el paradigma de todas las personas llega en la lección 5.\nAsí se ve: «Меня зовут Иван (como bloque fijo).»", en: "Rule: in this lesson 'Меня зовут' is used as a fixed block, without conjugating: the paradigm for all persons arrives in lesson 5.\nLike this: 'Меня зовут Иван (como bloque fijo).'" },
          trap: { es: "Ojo: no intentes conjugarlo por personas ni añadir un auxiliar: «Меня зовут» más el nombre se usa tal cual.", en: "Watch out: do not try to conjugate it by person or add an auxiliary: 'Меня зовут' plus the name is used as it is." },
          point: 6,
        },
        {
          prompt: { es: "Elige la respuesta correcta.", en: "Pick the correct reply." },
          ru: "Когда урок?",
          options: ["Урок утром", "Это Анна", "Меня зовут Иван", "Это студент"],
          answer: "Урок утром",
          explanation: { es: "Regla: «Когда» pregunta por el tiempo, así que la respuesta da el momento del día: «Урок утром».\nAsí se ve: «Урок утром.»", en: "Rule: 'Когда' asks about time, so the reply gives the moment of the day: 'Урок утром'.\nLike this: 'Урок утром.'" },
          trap: { es: "Ojo: «Это Анна» y «Это студент» responden a «Кто это?», y «Меня зовут Иван» responde a «Как вас зовут?»; a «Когда» se responde con un momento del día.", en: "Watch out: 'Это Анна' and 'Это студент' answer 'Кто это?', and 'Меня зовут Иван' answers 'Как вас зовут?'; 'Когда' is answered with a moment of the day." },
          point: 3,
        },
      ],
      // Sin linkTheory: combina ИК (Урок 1+2) + adverbios + presentación fija
    },
  ],

  // ---------- 2. FÓRMULAS (речевые образцы) ----------
  formulas: [
    {
      id: "l2-f-who-eto",
      title: {
        es: "¿Quién es? — Это Иван. (Кто это? + respuesta)",
        en: "Who is this? — Это Иван. (Кто это? + answer)",
      },
      patternRu: "Кто это? — Это + {nombre/sustantivo}.",
      pattern: {
        es: "Pregunta identificativa con palabra interrogativa (ИК-2, descendente en «Кто») + respuesta «Это + nombre o sustantivo» (invariable, ИК-1). Para animados (personas y animales).",
        en: "Identifying question with question word (ИК-2, falling on 'Кто') + answer 'Это + name or noun' (invariable, ИК-1). For animates (people and animals).",
      },
      slots: [
        { es: "Кто это? (ИК-2, pregunta abierta)", en: "Кто это? (ИК-2, open question)" },
        { es: "Это + nombre (Иван) o sustantivo (студент)", en: "Это + name (Иван) or noun (студент)" },
      ],
      examples: [
        { ru: "Кто это? — Это Иван.", es: "¿Quién es? — Es Iván.", en: "Who is this? — This is Ivan." },
        { ru: "Кто это? — Это Анна.", es: "¿Quién es? — Es Ana.", en: "Who is this? — This is Anna." },
        { ru: "Кто это? — Это студент.", es: "¿Quién es? — Es un estudiante.", en: "Who is this? — This is a student." },
        { ru: "Кто это? — Это врач.", es: "¿Quién es? — Es médico.", en: "Who is this? — This is a doctor." },
      ],
      // Sin linkTheory: combina Это (Урок 1) + Кто/ИК-2 (Урок 2)
    },
    {
      id: "l2-f-eto-noun",
      title: {
        es: "Es un estudiante. — Это студент. (Это + sustantivo)",
        en: "This is a student. — Это студент. (Это + noun)",
      },
      patternRu: "Это + {sustantivo}.",
      pattern: {
        es: "Identificación por sustantivo (papel, profesión): «Это» (invariable) + sustantivo. ИК-1 (descendente). Reutiliza «Это» del Урок 1 con un sustantivo en vez de un nombre.",
        en: "Identification by noun (role, profession): 'Это' (invariable) + noun. ИК-1 (falling). Reuses Lesson 1 'Это' with a noun instead of a name.",
      },
      slots: [
        { es: "Это (invariable)", en: "Это (invariable)" },
        { es: "sustantivo: студент, учитель, врач, друг, книга, стол", en: "noun: студент, учитель, врач, друг, книга, стол" },
      ],
      examples: [
        { ru: "Это студент.", es: "Es un estudiante.", en: "This is a student." },
        { ru: "Это учитель.", es: "Es un profesor.", en: "This is a teacher." },
        { ru: "Это врач.", es: "Es médico.", en: "This is a doctor." },
        { ru: "Это друг.", es: "Es un amigo.", en: "This is a friend." },
      ],
      // Sin linkTheory: pieza autocontenida (extensión del Урок 1)
    },
    {
      id: "l2-f-when-lesson",
      title: {
        es: "¿Cuándo es la clase? — Урок утром. (Когда? + adverbio)",
        en: "When is the class? — Урок утром. (Когда? + adverb)",
      },
      patternRu: "Когда + {sustantivo}? — {Sustantivo} + {утром/днём/вечером/ночью}.",
      pattern: {
        es: "Pregunta temporal con «Когда» (ИК-2, descendente en «Когда») + respuesta con adverbio de tiempo (утром/днём/вечером/ночью). Sin verbo «быть» en presente: «Урок утром» = la clase (es) por la mañana.",
        en: "Temporal question with 'Когда' (ИК-2, falling on 'Когда') + answer with a time adverb (утром/днём/вечером/ночью). No verb 'быть' in the present: 'Урок утром' = the class (is) in the morning.",
      },
      slots: [
        { es: "Когда + sustantivo + ? (ИК-2)", en: "Когда + noun + ? (ИК-2)" },
        { es: "sustantivo + adverbio: утром / днём / вечером / ночью", en: "noun + adverb: утром / днём / вечером / ночью" },
      ],
      examples: [
        { ru: "Когда урок? — Урок утром.", es: "¿Cuándo es la clase? — Por la mañana.", en: "When is the class? — In the morning." },
        { ru: "Когда урок? — Урок днём.", es: "¿Cuándo es la clase? — Por el día.", en: "When is the class? — In the daytime." },
        { ru: "Когда урок? — Урок вечером.", es: "¿Cuándo es la clase? — Por la tarde.", en: "When is the class? — In the evening." },
        { ru: "Когда урок? — Урок ночью.", es: "¿Cuándo es la clase? — Por la noche.", en: "When is the class? — At night." },
      ],
      // Sin linkTheory: pieza autocontenida (ИК-2 + adverbios)
    },
    {
      id: "l2-f-name",
      title: {
        es: "¿Cómo se llama? — Меня зовут Иван. (Как вас зовут?)",
        en: "What is your name? — Меня зовут Иван. (Как вас зовут?)",
      },
      patternRu: "Как {вас/тебя} зовут? — Меня зовут + {nombre}.",
      pattern: {
        es: "Presentación formal (вас, usted) o informal (тебя, tú) con «Как + pronombre + зовут?» (ИК-2) + respuesta fija «Меня зовут + nombre». Forma fija; paradigma completo en Урок 5.",
        en: "Formal (вас, usted) or informal (тебя, tú) introduction with 'Как + pronoun + зовут?' (ИК-2) + fixed answer 'Меня зовут + name'. Fixed form; full paradigm in Lesson 5.",
      },
      slots: [
        { es: "Как + вас (usted) / тебя (tú) + зовут?", en: "Как + вас (usted) / тебя (tú) + зовут?" },
        { es: "Меня зовут + nombre (respuesta fija)", en: "Меня зовут + name (fixed answer)" },
      ],
      examples: [
        { ru: "Как вас зовут? — Меня зовут Иван.", es: "¿Cómo se llama usted? — Me llamo Iván.", en: "What is your name? — My name is Ivan." },
        { ru: "Как вас зовут? — Меня зовут Анна.", es: "¿Cómo se llama usted? — Me llamo Ana.", en: "What is your name? — My name is Anna." },
        { ru: "Как тебя зовут? — Меня зовут Анна.", es: "¿Cómo te llamas? — Me llamo Ana.", en: "What is your name? — My name is Anna." },
        { ru: "Меня зовут Ольга. А вас?", es: "Me llamo Olga. ¿Y usted?", en: "My name is Olga. And you?" },
      ],
      // Sin linkTheory: pieza social autocontenida
    },
  ],

  // ---------- 3. SÍNTESIS ----------
  synthesis: {
    title: {
      es: "Síntesis — Урок 2: род (m/f/n), одушевл./Кто-Что, ИК-2 y consonantes к,г,х,с,з,р",
      en: "Synthesis — Lesson 2: gender (m/f/n), animate/Кто-Что, ИК-2 and consonants к,г,х,с,з,р",
    },
    paragraphs: [
      {
        es: "El Урок 2 es la lección clave del género del sustantivo y se articula en cuatro piezas. La primera es el РОД существительных: el ruso tiene tres géneros gramaticales — masculino (м), femenino (ж) y neutro (с) — que se reconocen por la terminación del nominativo singular con una regla muy fiable: consonante o -й → м (стол, Иван, студент, музей, урок); -а o -я → ж (книга, Анна, мама, студентка, семья); -о, -е o -мя → с (окно, слово, море, время). El género no es ornamental: decide el pronombre (он/она/оно) y toda la concordancia de adjetivos y pasado verbal, de modo que saberlo es la base de toda la gramática rusa. Hay dos salvedades que conviene fijar desde el Урок 2: los sustantivos de varón en -а/-я son masculinos por sexo y no por terminación (папа, дядя, мужчина → он), y los sustantivos en -ь (signo blando) son ambiguos y se aprenden por sustantivo (день м, мать ж; словарь м, ночь ж). Esta regla de terminación cubre la mayoría de los casos y permite al alumno acertar género —y pronombre— sin memorizar sustantivo por sustantivo, lo que es decisivo porque el género domina la morfología rusa.",
        en: "Lesson 2 is the key lesson on noun gender and is articulated in four pieces. The first is РОД существительных: Russian has three grammatical genders — masculine (m), feminine (f) and neuter (n) — recognized by the nominative singular ending with a very reliable rule: consonant or -й → m (стол, Иван, студент, музей, урок); -а or -я → f (книга, Анна, мама, студентка, семья); -о, -е or -мя → n (окно, слово, море, время). Gender is not ornamental: it decides the pronoun (он/она/оно) and all agreement of adjectives and the past verb, so knowing it is the basis of all Russian grammar. There are two caveats worth fixing from Lesson 2: male nouns in -а/-я are masculine by sex and not by ending (папа, дядя, мужчина → он), and nouns in -ь (soft sign) are ambiguous and learned per noun (день m, мать f; словарь m, ночь f). This ending rule covers most cases and lets the learner get gender —and pronoun— right without memorizing noun by noun, which is decisive because gender dominates Russian morphology.",
      },
      {
        es: "La segunda pieza es la oposición ОДУШЕВЛ./НЕОДУШЕВЛ. y la pregunta «Кто это?»: los sustantivos animados —personas y animales— se preguntan con «Кто?» (¿quién?), y los inanimados —cosas, objetos, conceptos— con «Что?» (¿qué?). Una particularidad del ruso frente al español es que TODOS los animales son gramaticalmente animados: «собака» (perro), «кошка» (gato) se preguntan con «Кто?», no «Что?», porque la frontera rusa es «vivo/no vivo», no «persona/cosa». La pieza «Это» invariable del Урок 1 encaja en la respuesta de ambos: «Кто это? — Это студент» (animado) y «Что это? — Это книга» (inanimado), lo que muestra la coherencia del sistema: la pregunta cambia según la animacidad, pero la respuesta es siempre «Это + sustantivo». La tercera pieza es la entonación ИК-2: la pregunta CON palabra interrogativa (Кто? Что? Где? Когда? Как?) desciende en la sílaba tónica de la palabra interrogativa, y se opone funcionalmente a ИК-1 (declarativa: «Это Иван.») e ИК-3 (pregunta sí/no: «Это Анна?»). Esta distinción es gramatical: ИК-2 pide información abierta (espera «Это студент»), ИК-3 pide confirmación (espera «Да/Нет»); la presencia de la palabra interrogativa, no del signo «?», decide la entonación.",
        en: "The second piece is the ОДУШЕВЛ./НЕОДУШЕВЛ. opposition and the question 'Кто это?': animate nouns —people and animals— are asked with 'Кто?' (who), and inanimates —things, objects, concepts— with 'Что?' (what). A particularity of Russian versus Spanish is that ALL animals are grammatically animate: 'собака' (dog), 'кошка' (cat) are asked with 'Кто?', not 'Что?', because the Russian boundary is 'living/non-living', not 'person/thing'. The invariable 'Это' piece from Lesson 1 fits the answer of both: 'Кто это? — Это студент' (animate) and 'Что это? — Это книга' (inanimate), showing the system's coherence: the question changes by animacy, but the answer is always 'Это + noun'. The third piece is the ИК-2 intonation: the question WITH a question word (Кто? Что? Где? Когда? Как?) falls on the stressed syllable of the question word, and is functionally opposed to ИК-1 (declarative: 'Это Иван.') and ИК-3 (yes/no question: 'Это Анна?'). This distinction is grammatical: ИК-2 asks for open information (expects 'Это студент'), ИК-3 asks for confirmation (expects 'Да/Нет'); the presence of the question word, not the '?' sign, decides the intonation.",
      },
      {
        es: "La cuarta pieza completa el alfabeto y la pragmática social. El Урок 2 añade seis consonantes nuevas —к [k], г [g], х [x] (fricativa velar sorda, sin equivalente español), с [s], з [z], р [r] (vibrante múltiple, como «rr»)— que, sumadas a las nueve del Урок 1, dan quince consonantes y permiten leer las palabras clave de la lección: «кто», «что», «где», «когда», «урок», «студент», «газета», «друг». Las trampas principales son «р» (parece la «P» latina pero suena [r]) y «с» (parece la «C» pero suena [s]); los pares sonora/sorda nuevos son г-к y з-с, y como en el Урок 1 las sonoras se ensordecen a final de palabra («друг» [druk]). Junto a la gramática, el Урок 2 trabaja la pregunta temporal «Когда урок?» con sus respuestas por adverbios de tiempo (утром por la mañana, днём por el día, вечером por la tarde, ночью por la noche) y la presentación formal «Как вас зовут? — Меня зовут + nombre» (frente a la informal «Как тебя зовут?»), una construcción fija cuyo paradigma completo llega en el Урок 5 pero que se usa como bloque desde ahora para poder presentarse. Con estas cuatro piezas —género por terminación, animacidad con Кто/Что, ИК-2 frente a ИК-1/ИК-3, y las seis consonantes más la presentación— el alumno pasa del «Это Иван» del Урок 1 a mini-diálogos completos: preguntar quién es, qué es, cuándo es la clase y cómo se llama alguien, identificando además por sustantivo («Это студент») y no solo por nombre.",
        en: "The fourth piece completes the alphabet and social pragmatics. Lesson 2 adds six new consonants —к [k], г [g], х [x] (voiceless velar fricative, no Spanish equivalent), с [s], з [z], р [r] (rolled trill, like 'rr')— which, added to the nine of Lesson 1, make fifteen consonants and allow reading the lesson's key words: 'кто', 'что', 'где', 'когда', 'урок', 'студент', 'газета', 'друг'. The main traps are 'р' (looks like Latin 'P' but sounds [r]) and 'с' (looks like 'C' but sounds [s]); the new voiced/voiceless pairs are г-к and з-с, and as in Lesson 1 voiced consonants devoice at the end of a word ('друг' [druk]). Alongside grammar, Lesson 2 works the temporal question 'Когда урок?' with its answers by time adverbs (утром in the morning, днём in the daytime, вечером in the evening, ночью at night) and the formal introduction 'Как вас зовут? — Меня зовут + name' (versus the informal 'Как тебя зовут?'), a fixed construction whose full paradigm arrives in Lesson 5 but is used as a block from now to be able to introduce oneself. With these four pieces —gender by ending, animacy with Кто/Что, ИК-2 versus ИК-1/ИК-3, and the six consonants plus introduction— the learner moves from Lesson 1's 'Это Иван' to complete mini-dialogues: asking who is this, what is this, when is the class and what is someone's name, identifying moreover by noun ('Это студент') and not only by name.",
      },
    ],
    algorithm: {
      title: { es: "Algoritmo del Урок 2: clasificar, preguntar y responder", en: "Lesson 2 algorithm: classify, ask and answer" },
      intro: {
        es: "Cinco pasos: determina el género → decide animacidad (Кто/Что) → elige la pregunta (ИК-2/ИК-3) → responde «Это + sustantivo» → añade tiempo o presentación.",
        en: "Five steps: determine gender → decide animacy (Кто/Что) → pick the question (ИК-2/ИК-3) → answer 'Это + noun' → add time or introduction.",
      },
      steps: [
        {
          id: "s1",
          num: 1,
          question: { es: "¿Qué género tiene el sustantivo? (por terminación)", en: "What gender does the noun have? (by ending)" },
          guidance: { es: "Consonante/-й → м (он); -а/-я → ж (она); -о/-е/-мя → с (оно). Excepción: varón en -а → м (папа). -ь → se aprende.", en: "Consonant/-й → m (он); -а/-я → f (она); -о/-е/-мя → n (оно). Exception: male in -а → m (папа). -ь → learned." },
          branches: [
            { id: "b1", label: { es: "м → он (стол, Иван)", en: "m → он (стол, Иван)" }, leadsTo: { es: "→ Он тут.", en: "→ Он тут." } },
            { id: "b2", label: { es: "ж → она (книга, Анна)", en: "f → она (книга, Анна)" }, leadsTo: { es: "→ Она тут.", en: "→ Она тут." } },
            { id: "b3", label: { es: "с → оно (окно, море)", en: "n → оно (окно, море)" }, leadsTo: { es: "→ Оно тут.", en: "→ Оно тут." } },
          ],
          validation: { es: "✓ стол→он; книга→она; окно→оно; папа→он (excep.).", en: "✓ стол→он; книга→она; окно→оно; папа→он (excep.)." },
        },
        {
          id: "s2",
          num: 2,
          question: { es: "¿Es animado o inanimado? (Кто? o Что?)", en: "Is it animate or inanimate? (Кто? or Что?)" },
          guidance: { es: "Persona o animal → animado → Кто?; cosa o concepto → inanimado → Что?. (Todos los animales son animados.)", en: "Person or animal → animate → Кто?; thing or concept → inanimate → Что?. (All animals are animate.)" },
          branches: [
            { id: "b4", label: { es: "animado → Кто?", en: "animate → Кто?" }, leadsTo: { es: "→ Кто это?", en: "→ Кто это?" } },
            { id: "b5", label: { es: "inanimado → Что?", en: "inanimate → Что?" }, leadsTo: { es: "→ Что это?", en: "→ Что это?" } },
          ],
          validation: { es: "✓ студент→Кто?; книга→Что?; собака→Кто? (animado).", en: "✓ студент→Кто?; книга→Что?; собака→Кто? (animate)." },
        },
        {
          id: "s3",
          num: 3,
          question: { es: "¿Qué entonación? (ИК-1, ИК-2 o ИК-3)", en: "Which intonation? (ИК-1, ИК-2 or ИК-3)" },
          guidance: { es: "Afirmación → ИК-1; pregunta con palabra interrogativa (Кто/Что/Где/Когда/Как) → ИК-2; pregunta sí/no → ИК-3.", en: "Statement → ИК-1; question with question word (Кто/Что/Где/Когда/Как) → ИК-2; yes/no question → ИК-3." },
          validation: { es: "✓ «Это Иван.» (ИК-1) / «Кто это?» (ИК-2) / «Это Анна?» (ИК-3).", en: "✓ 'Это Иван.' (ИК-1) / 'Кто это?' (ИК-2) / 'Это Анна?' (ИК-3)." },
        },
        {
          id: "s4",
          num: 4,
          question: { es: "¿Cómo respondo? (Это + sustantivo)", en: "How do I answer? (Это + noun)" },
          guidance: { es: "«Это + nombre» (Это Иван) o «Это + sustantivo» (Это студент). «Это» invariable; negación con «не»: «Это не Анна».", en: "'Это + name' (Это Иван) or 'Это + noun' (Это студент). 'Это' invariable; negation with 'не': 'Это не Анна'." },
          validation: { es: "✓ «Кто это? — Это студент.» / «Что это? — Это книга.» / «Это не Анна, это Ольга.»", en: "✓ 'Кто это? — Это студент.' / 'Что это? — Это книга.' / 'Это не Анна, это Ольга.'" },
        },
        {
          id: "s5",
          num: 5,
          question: { es: "¿Añado tiempo o presentación?", en: "Do I add time or introduction?" },
          guidance: { es: "Tiempo: «Урок утром/днём/вечером/ночью». Presentación: «Как вас зовут? — Меня зовут...» (forma fija).", en: "Time: 'Урок утром/днём/вечером/ночью'. Introduction: 'Как вас зовут? — Меня зовут...' (fixed form)." },
          branches: [
            { id: "b6", label: { es: "tiempo → Когда? + adverbio", en: "time → Когда? + adverb" }, leadsTo: { es: "→ Когда урок? — Урок утром.", en: "→ Когда урок? — Урок утром." } },
            { id: "b7", label: { es: "presentación → Как вас зовут?", en: "introduction → Как вас зовут?" }, leadsTo: { es: "→ Как вас зовут? — Меня зовут Анна.", en: "→ Как вас зовут? — Меня зовут Анна." } },
          ],
          validation: { es: "✓ «Здравствуйте! Как вас зовут? — Меня зовут Иван. Кто это? — Это Анна, она студентка. Когда урок? — Урок утром.»", en: "✓ 'Здравствуйте! Как вас зовут? — Меня зовут Иван. Кто это? — Это Анна, она студентка. Когда урок? — Урок утром.'" },
        },
      ],
    },
    formulaBlock: {
      slots: [
        { role: "noun", label: { es: "género por terminación (м→он, ж→она, с→оно)", en: "gender by ending (m→он, f→она, n→оно)" } },
        { role: "pron", symbol: "+", label: { es: "animacidad (Кто? animado / Что? inanimado)", en: "animacy (Кто? animate / Что? inanimate)" } },
        { role: "adv", symbol: "+", label: { es: "entonación ИК-2 (con palabra interrogativa)", en: "intonation ИК-2 (with question word)" } },
        { role: "dem", symbol: "+", label: { es: "respuesta «Это + sustantivo» + tiempo/presentación", en: "answer 'Это + noun' + time/introduction" } },
      ],
      message: {
        es: "El Урок 2 se compone de cuatro capas: el género del sustantivo por terminación (m/f/n → он/она/оно), la animacidad (Кто? vs Что?), la entonación ИК-2 de la pregunta con palabra interrogativa y la respuesta «Это + sustantivo» ampliada con tiempo (Урок утром) y presentación (Меня зовут). Cuatro capas que prolongan el Урок 1 y permiten ya mini-diálogos completos.",
        en: "Lesson 2 is composed of four layers: noun gender by ending (m/f/n → он/она/оно), animacy (Кто? vs Что?), the ИК-2 intonation of the question-word question and the 'Это + noun' answer expanded with time (Урок утром) and introduction (Меня зовут). Four layers that extend Lesson 1 and already allow complete mini-dialogues.",
      },
      example: [
        { role: "adv", ru: "Здравствуйте!", gloss: { es: "¡hola! (formal)", en: "hello! (formal)" } },
        { role: "adv", ru: "Как", gloss: { es: "cómo (interrog.)", en: "how (interrog.)" } },
        { role: "pron", ru: "вас", gloss: { es: "le/lo (вы→вас)", en: "you (вы→вас)" } },
        { role: "verb", ru: "зовут?", gloss: { es: "llaman? (fijo)", en: "(they) call? (fixed)" } },
        { role: "pron", ru: "Меня", gloss: { es: "me (я→меня)", en: "me (я→меня)" } },
        { role: "verb", ru: "зовут", gloss: { es: "llaman (fijo)", en: "(they) call (fixed)" } },
        { role: "noun", ru: "Иван", gloss: { es: "Iván (nombre)", en: "Ivan (name)" } },
        { role: "pron", ru: "Кто", gloss: { es: "quién (animado)", en: "who (animate)" } },
        { role: "dem", ru: "это?", gloss: { es: "esto/es?", en: "this/is?" } },
        { role: "dem", ru: "Это", gloss: { es: "esto/es", en: "this/is" } },
        { role: "noun", ru: "студент", gloss: { es: "estudiante (m)", en: "student (m)" } },
      ],
      exampleGloss: { es: "¡Hola! ¿Cómo se llama? — Me llamo Iván. ¿Quién es? — Es un estudiante.", en: "Hello! What is your name? — My name is Ivan. Who is this? — A student." },
    },
    buildChains: [
      {
        id: "bc-basic",
        title: { es: "Clasificar y pronombre: género → он/она/оно", en: "Classify and pronoun: gender → он/она/оно" },
        level: "basic",
        steps: [
          { ru: "стол", es: "mesa (consonante → м)", en: "table (consonant → m)" },
          { ru: "стол — он", es: "→ он (m)", en: "→ он (m)" },
          { ru: "книга — она", es: "libro (-а → ж) → она", en: "book (-а → f) → она" },
          { ru: "окно — оно", es: "ventana (-о → с) → оно", en: "window (-о → n) → оно" },
          { ru: "папа — он (excep.)", es: "papá (-а pero varón) → он", en: "dad (-а but male) → он" },
        ],
        coloredExample: [
          { role: "noun", ru: "книга", gloss: { es: "libro (-а → ж)", en: "book (-а → f)" } },
          { role: "pron", ru: "она", gloss: { es: "→ она (f)", en: "→ она (f)" } },
        ],
        coloredExampleGloss: { es: "Libro → ella (femenino).", en: "Book → she (feminine)." },
      },
      {
        id: "bc-medium",
        title: { es: "Pregunta identificativa: Кто это? / Что это?", en: "Identifying question: Кто это? / Что это?" },
        level: "medium",
        steps: [
          { ru: "студент (animado)", es: "estudiante (persona → animado)", en: "student (person → animate)" },
          { ru: "Кто это?", es: "→ ¿quién es? (ИК-2)", en: "→ who is this? (ИК-2)" },
          { ru: "Это студент.", es: "→ es un estudiante.", en: "→ a student." },
          { ru: "книга (inanimado)", es: "libro (cosa → inanimado)", en: "book (thing → inanimate)" },
          { ru: "Что это? — Это книга.", es: "¿qué es? — es un libro.", en: "What is this? — a book." },
        ],
        coloredExample: [
          { role: "pron", ru: "Кто", gloss: { es: "quién (animado, ИК-2)", en: "who (animate, ИК-2)" } },
          { role: "dem", ru: "это?", gloss: { es: "esto/es?", en: "this/is?" } },
          { role: "dem", ru: "Это", gloss: { es: "esto/es", en: "this/is" } },
          { role: "noun", ru: "студент", gloss: { es: "estudiante (respuesta)", en: "student (answer)" } },
        ],
        coloredExampleGloss: { es: "¿Quién es? — Es un estudiante.", en: "Who is this? — A student." },
      },
      {
        id: "bc-adv1",
        title: { es: "Identificación encadenada: nombre + pronombre + sustantivo", en: "Chained identification: name + pronoun + noun" },
        level: "advanced",
        steps: [
          { ru: "Кто это?", es: "¿Quién es? (ИК-2)", en: "Who is this? (ИК-2)" },
          { ru: "Это Анна.", es: "Es Ana. (nombre)", en: "This is Anna. (name)" },
          { ru: "Она студентка.", es: "Es estudiante. (она fem. + студентка fem.)", en: "She is a student. (она f + студентка f)" },
          { ru: "Кто это? — Это Иван. Он студент.", es: "¿Quién es? — Es Iván. Es estudiante.", en: "Who is this? — This is Ivan. He is a student." },
          { ru: "Кто это? — Это Анна. Она студентка.", es: "¿Quién es? — Es Ana. Es estudiante.", en: "Who is this? — This is Anna. She is a student." },
        ],
        coloredExample: [
          { role: "dem", ru: "Это", gloss: { es: "esto/es (nombre)", en: "this/is (name)" } },
          { role: "noun", ru: "Анна", gloss: { es: "Ana (nombre, f)", en: "Anna (name, f)" } },
          { role: "pron", ru: "Она", gloss: { es: "ella (она fem.)", en: "she (она fem.)" } },
          { role: "noun", ru: "студентка", gloss: { es: "estudiante (f)", en: "student (f)" } },
        ],
        coloredExampleGloss: { es: "Es Ana. Es estudiante.", en: "This is Anna. She is a student." },
      },
      {
        id: "bc-adv2",
        title: { es: "Mini-diálogo: presentación + pregunta + tiempo", en: "Mini-dialogue: introduction + question + time" },
        level: "advanced",
        steps: [
          { ru: "Здравствуйте! Как вас зовут?", es: "¡Hola! ¿Cómo se llama? (ИК-2)", en: "Hello! What is your name? (ИК-2)" },
          { ru: "Меня зовут Иван. А вас?", es: "Me llamo Iván. ¿Y usted?", en: "My name is Ivan. And you?" },
          { ru: "Меня зовут Анна. Кто это?", es: "Me llamo Ana. ¿Quién es?", en: "My name is Anna. Who is this?" },
          { ru: "Это студент. Когда урок?", es: "Es un estudiante. ¿Cuándo es la clase?", en: "This is a student. When is the class?" },
          { ru: "Здравствуйте! Как вас зовут? — Меня зовут Иван. А вас? — Меня зовут Анна. Кто это? — Это студент. Когда урок? — Урок утром.", es: "¡Hola! ¿Cómo se llama? — Me llamo Iván. ¿Y usted? — Me llamo Ana. ¿Quién es? — Es un estudiante. ¿Cuándo es la clase? — Por la mañana.", en: "Hello! What is your name? — My name is Ivan. And you? — My name is Anna. Who is this? — This is a student. When is the class? — In the morning." },
        ],
        coloredExample: [
          { role: "adv", ru: "Как", gloss: { es: "cómo (ИК-2, formal)", en: "how (ИК-2, formal)" } },
          { role: "pron", ru: "вас", gloss: { es: "le/lo (formal)", en: "you (formal)" } },
          { role: "verb", ru: "зовут?", gloss: { es: "llaman?", en: "(they) call?" } },
          { role: "pron", ru: "Меня", gloss: { es: "me", en: "me" } },
          { role: "verb", ru: "зовут", gloss: { es: "llaman", en: "(they) call" } },
          { role: "noun", ru: "Иван", gloss: { es: "Iván", en: "Ivan" } },
          { role: "pron", ru: "Кто", gloss: { es: "quién (animado)", en: "who (animate)" } },
          { role: "dem", ru: "это?", gloss: { es: "esto/es?", en: "this/is?" } },
          { role: "dem", ru: "Это", gloss: { es: "esto/es", en: "this/is" } },
          { role: "noun", ru: "студент", gloss: { es: "estudiante", en: "student" } },
          { role: "adv", ru: "Когда", gloss: { es: "cuándo (ИК-2)", en: "when (ИК-2)" } },
          { role: "noun", ru: "урок?", gloss: { es: "¿la clase?", en: "the class?" } },
          { role: "noun", ru: "Урок", gloss: { es: "la clase", en: "the class" } },
          { role: "adv", ru: "утром", gloss: { es: "por la mañana", en: "in the morning" } },
        ],
        coloredExampleGloss: { es: "Presentación, identificación y pregunta temporal: un diálogo A1 completo.", en: "Introduction, identification and temporal question: a complete A1 dialogue." },
      },
    ],
  },

  // ---------- 4. EJERCICIOS TEMÁTICOS ----------
  exercises: {
    themes: [
      {
        id: "l2-ex-gender",
        title: { es: "Род существительных: masculino, femenino o neutro por terminación", en: "Noun gender: masculine, feminine or neuter by ending" },
        desc: { es: "Determina el género por la terminación del nominativo singular (cons/-й→м, -а/-я→ж, -о/-е/-мя→с) y el pronombre он/она/оно.", en: "Determine gender by the ending of the nominative singular (consonant or -й: masculine; -а or -я: feminine; -о, -е or -мя: neuter) and by the pronoun он, она or оно." },
        items: [
          {
            kind: "choice",
            id: "l2-g1",
            context: { es: "¿Género de «книга»?", en: "Gender of 'книга'?" },
            sentenceRu: "книга",
            sentence: { es: "Libro.", en: "Book." },
            options: ["ж → она", "м → он", "с → оно"],
            answer: "ж → она",
            explanation: { es: "Regla: «книга» acaba en -а: los sustantivos en -а o -я son femeninos, y el femenino va con «она».\nAsí se ve: «книга — она (ж).»", en: "Rule: 'книга' ends in -а: nouns in -а or -я are feminine, and the feminine takes 'она'.\nLike this: 'книга — она (ж).'" },
          },
          {
            kind: "fill",
            id: "l2-g2",
            ruTemplate: "окно → ___",
            answer: "оно",
            hint: { es: "Regla: «окно» acaba en -о: los sustantivos en -о, -е o -мя son neutros, y el neutro va con «оно».\nAsí se ve: «окно — оно (с).»", en: "Rule: 'окно' ends in -о: nouns in -о, -е or -мя are neuter, and the neuter takes 'оно'.\nLike this: 'окно — оно (с).'" },
            options: ["оно", "он", "она", "они"],
          },
          {
            kind: "error",
            id: "l2-g3",
            sentenceRu: "папа — она.",
            errorWord: "она",
            fixWord: "он",
            explanation: { es: "Regla: «папа» designa a un varón aunque acabe en -а: los sustantivos de varón en -а o -я son masculinos por el sexo.\nAsí se ve: «папа — он (м).»", en: "Rule: 'папа' names a male even though it ends in -а: male nouns in -а or -я are masculine by sex.\nLike this: 'папа — он (м).'" },
          },
          {
            kind: "translate",
            id: "l2-g4",
            es: "¿Género de «урок»? (responde: masculino, femenino o neutro)",
            answer: "м",
            accept: ["м", "m", "мужской", "masculino", "masculine"],
            hint: { es: "Regla: «урок» acaba en consonante: los sustantivos que terminan en consonante o en -й son masculinos.\nAsí se ve: «урок — он (м).»", en: "Rule: 'урок' ends in a consonant: nouns ending in a consonant or in -й are masculine.\nLike this: 'урок — он (м).'" },
            en: "Gender of 'урок'? (answer: masculine, feminine or neuter)",
          },
          {
            kind: "match",
            id: "l2-g5",
            adjRu: "море",
            nounRu: "оно",
            gender: "n",
            gloss: { es: "«море» (-е) → neutro → оно", en: "'море' (-е) → neuter → оно" },
            distractors: ["стол", "книга", "урок"],
          },
          {
            kind: "qa",
            id: "l2-g6",
            qRu: "Какой род у слова «семья»?",
            aRu: "Женский род. «Семья — она».",
            qGloss: { es: "¿Qué género tiene «семья»?", en: "What gender does 'семья' have?" },
            aGloss: { es: "Femenino. «семья → она».", en: "Feminine. 'семья → она'." },
            distractors: ["Мужской род. «Семья — он».", "Средний род. «Семья — оно».", "Средний род. «Семья — она»."],
          },
        ],
      },
      {
        id: "l2-ex-animacy",
        title: { es: "Одушевл./неодушевл.: Кто? vs Что?", en: "Animate/inanimate: Кто? vs Что?" },
        desc: { es: "Elige la pregunta correcta: animados (personas y animales) → Кто?; inanimados (cosas) → Что?.", en: "Pick the correct question: animates (people and animals) → Кто?; inanimates (things) → Что?." },
        items: [
          {
            kind: "choice",
            id: "l2-a1",
            context: { es: "Pregunta para «Анна».", en: "Question for 'Анна'." },
            sentenceRu: "___ это? — Это Анна.",
            sentence: { es: "¿___ es? — Es Ana.", en: "___ is this? — Anna." },
            options: ["Кто", "Что"],
            answer: "Кто",
            explanation: { es: "Regla: «Анна» es una persona: las personas y los animales son animados y se preguntan con «Кто».\nAsí se ve: «Кто это? — Это Анна.»", en: "Rule: 'Анна' is a person: people and animals are animate and are asked about with 'Кто'.\nLike this: 'Кто это? — Это Анна.'" },
          },
          {
            kind: "fill",
            id: "l2-a2",
            ruTemplate: "книга → ___ это?",
            answer: "Что",
            hint: { es: "Regla: «книга» es una cosa: las cosas y los conceptos son inanimados y se preguntan con «Что».\nAsí se ve: «Что это? — Это книга.»", en: "Rule: 'книга' is a thing: things and concepts are inanimate and are asked about with 'Что'.\nLike this: 'Что это? — Это книга.'" },
            options: ["Что", "Кто"],
          },
          {
            kind: "error",
            id: "l2-a3",
            sentenceRu: "Что это? — Это собака.",
            errorWord: "Что",
            fixWord: "Кто",
            explanation: { es: "Regla: «собака» es un animal, y en ruso todos los animales son animados: la pregunta es «Кто», no «Что».\nAsí se ve: «Кто это? — Это собака.»", en: "Rule: 'собака' is an animal, and in Russian all animals are animate: the question is 'Кто', not 'Что'.\nLike this: 'Кто это? — Это собака.'" },
          },
          {
            kind: "translate",
            id: "l2-a4",
            es: "¿Quién es? — Es un estudiante. (animado)",
            answer: "Кто это? — Это студент.",
            accept: ["Кто это? — Это студент.", "Кто это? - Это студент.", "Кто это? Это студент."],
            hint: { es: "Regla: «студент» es una persona: se pregunta con «Кто» y se responde con «Это» más el sustantivo.\nAsí se ve: «Кто это? — Это студент.»", en: "Rule: 'студент' is a person: ask with 'Кто' and answer with 'Это' plus the noun.\nLike this: 'Кто это? — Это студент.'" },
            en: "Who is this? — This is a student. (animate)",
          },
          {
            kind: "match",
            id: "l2-a5",
            adjRu: "стол",
            nounRu: "Что?",
            gender: "m",
            gloss: { es: "«стол» (cosa) → inanimado → Что?", en: "'стол' (thing) → inanimate → Что?" },
            distractors: ["собака", "кошка", "медведь"],
          },
          {
            kind: "qa",
            id: "l2-a6",
            qRu: "«собака» — Кто это или Что это?",
            aRu: "Кто это. В русском все животные одушевлённые.",
            qGloss: { es: "«собака» — ¿quién o qué?", en: "'собака' — who or what?" },
            aGloss: { es: "Quién. En ruso todos los animales son animados.", en: "Who. In Russian all animals are animate." },
            distractors: ["Что это. В русском животные неодушевлённые.", "Что это. В русском собака — это не животное.", "Что это. Собака — это вещь."],
          },
        ],
      },
      {
        id: "l2-ex-who-eto",
        title: { es: "Pregunta «Кто это?» (ИК-2) y respuesta", en: "Question «Кто это?» (ИК-2) and answer" },
        desc: { es: "Practica la pregunta abierta «Кто это?» (ИК-2) frente a la sí/no «Это Анна?» (ИК-3), y la respuesta «Это + sustantivo».", en: "Practice the open question 'Кто это?' (ИК-2) versus the yes/no 'Это Анна?' (ИК-3), and the answer 'Это + noun'." },
        items: [
          {
            kind: "choice",
            id: "l2-w1",
            context: { es: "¿Qué entonación tiene «Кто это?»?", en: "Which intonation does 'Кто это?' have?" },
            sentenceRu: "Кто это?",
            sentence: { es: "¿Quién es?", en: "Who is this?" },
            options: ["ИК-1", "ИК-2", "ИК-3"],
            answer: "ИК-2",
            explanation: { es: "Regla: «Кто это?» lleva palabra interrogativa, así que su entonación es ИК-2, con descenso en «Кто».\nAsí se ve: «Кто это? (ИК-2, con descenso en la interrogativa).»", en: "Rule: 'Кто это?' has a question word, so its intonation is ИК-2, falling on 'Кто'.\nLike this: 'Кто это? (ИК-2, con descenso en la interrogativa).'" },
          },
          {
            kind: "fill",
            id: "l2-w2",
            ruTemplate: "Кто это? — ___ студент.",
            answer: "Это",
            hint: { es: "Regla: para identificar se usa «Это» más el sustantivo, y «Это» es invariable.\nAsí se ve: «Кто это? — Это студент.»", en: "Rule: to identify, 'Это' plus the noun is used, and 'Это' is invariable.\nLike this: 'Кто это? — Это студент.'" },
            options: ["Это", "Этот", "Эта", "Эти"],
          },
          {
            kind: "error",
            id: "l2-w3",
            sentenceRu: "Кто это? — Это не Анна, это не Ольга.",
            errorWord: "не Ольга",
            fixWord: "Ольга",
            explanation: { es: "Regla: solo el primer «не» niega: «это Ольга» queda afirmativo, y repetir el «не» cambia el sentido.\nAsí se ve: «Это не Анна, это Ольга.»", en: "Rule: only the first 'не' negates: 'это Ольга' stays affirmative, and repeating 'не' changes the meaning.\nLike this: 'Это не Анна, это Ольга.'" },
          },
          {
            kind: "translate",
            id: "l2-w4",
            es: "¿Quién es? — Es Ana. Es estudiante.",
            answer: "Кто это? — Это Анна. Она студентка.",
            accept: ["Кто это? — Это Анна. Она студентка.", "Кто это? - Это Анна. Она студентка.", "Кто это? Это Анна. Она студентка."],
            hint: { es: "Regla: se pregunta con «Кто это?», se identifica con «Это Анна» y se encadena el pronombre femenino: «Она студентка».\nAsí se ve: «Кто это? — Это Анна. Она студентка.»", en: "Rule: ask with 'Кто это?', identify with 'Это Анна' and chain the feminine pronoun: 'Она студентка'.\nLike this: 'Кто это? — Это Анна. Она студентка.'" },
            en: "Who is this? — This is Anna. She is a student.",
          },
          {
            kind: "match",
            id: "l2-w5",
            adjRu: "Кто это?",
            nounRu: "ИК-2",
            gender: "m",
            gloss: { es: "pregunta abierta con palabra interrogativa → ИК-2", en: "open question with question word → ИК-2" },
            distractors: ["Это Анна?", "Это Иван.", "Урок утром."],
          },
          {
            kind: "qa",
            id: "l2-w6",
            qRu: "Это Анна? (ИК-3)",
            aRu: "Да, это Анна.",
            qGloss: { es: "¿Es Ana? (La respuesta es sí.)", en: "Is that Anna? (The answer is yes.)" },
            aGloss: { es: "Sí, es Ana.", en: "Yes, it's Anna." },
            distractors: ["Да, это Ольга.", "Нет, это не Анна, это Ольга."],
          },
        ],
      },
      {
        id: "l2-ex-consonants",
        title: { es: "Consonantes к, г, х, с, з, р: sonidos y pares", en: "Consonants к, г, х, с, з, р: sounds and pairs" },
        desc: { es: "Reconoce el sonido de las 6 nuevas consonantes (р=[r], с=[s], х=[x]...) y empareja sonoras/sordas (г-к, з-с).", en: "Recognize the sound of the 6 new consonants (р=[r], с=[s], х=[x]...) and pair voiced/voiceless (г-к, з-с)." },
        items: [
          {
            kind: "choice",
            id: "l2-c1",
            context: { es: "¿Qué sonido tiene «р»?", en: "What sound does 'р' have?" },
            sentenceRu: "р",
            sentence: { es: "Letra «р».", en: "Letter 'р'." },
            options: ["[r]", "[p]", "[ɾ]"],
            answer: "[r]",
            explanation: { es: "Regla: la letra «р» parece la «P» latina, pero suena como la «rr» española: una vibrante sonora.\nAsí se ve: «Россия (р vibrante).»", en: "Rule: the letter 'р' looks like Latin 'P', but it sounds like Spanish 'rr': a voiced trill.\nLike this: 'Россия (р vibrante).'" },
          },
          {
            kind: "fill",
            id: "l2-c2",
            ruTemplate: "Sonido de «с»: ___",
            answer: "[s]",
            hint: { es: "Regla: la «с» suena siempre [s]: no es la «k» ni la «z» que la «C» latina puede representar en español.\nAsí se ve: «спасибо.»", en: "Rule: 'с' always sounds [s]: it is not the 'k' or the 'z' that Latin 'C' can represent in Spanish.\nLike this: 'спасибо.'" },
            options: ["[s]", "[k]", "[θ]"],
          },
          {
            kind: "error",
            id: "l2-c3",
            sentenceRu: "друг se lee [drug].",
            errorWord: "[drug]",
            fixWord: "[druk]",
            explanation: { es: "Regla: la «г» es sonora, pero a final de palabra se ensordece y suena como su pareja sorda «к»: [druk].\nAsí se ve: «друг [druk].»", en: "Rule: 'г' is voiced, but at the end of a word it devoices and sounds like its voiceless partner 'к': [druk].\nLike this: 'друг [druk].'" },
          },
          {
            kind: "translate",
            id: "l2-c4",
            es: "Pareja sorda de «г» (responde la letra).",
            answer: "к",
            accept: ["к", "k"],
            hint: { es: "Regla: cada sonora tiene una pareja sorda del mismo punto de articulación: la de «г» [g] es «к» [k].\nAsí se ve: «класс.»", en: "Rule: every voiced consonant has a voiceless partner at the same place of articulation: for 'г' [g] it is 'к' [k].\nLike this: 'класс.'" },
            en: "Voiceless pair of 'г' (answer with the letter).",
          },
          {
            kind: "match",
            id: "l2-c5",
            adjRu: "з",
            nounRu: "с",
            gender: "m",
            gloss: { es: "par sonora/sorda: з [z] ↔ с [s]", en: "voiced/voiceless pair: з [z] ↔ с [s]" },
            distractors: ["г", "к", "х"],
          },
          {
            kind: "qa",
            id: "l2-c6",
            qRu: "Как читается «урок»?",
            aRu: "У-рок, [uˈrok].",
            qGloss: { es: "¿Cómo se lee «урок»?", en: "How is 'урок' read?" },
            aGloss: { es: "У-рок, [uˈrok] (р=[r], acento en la segunda sílaba).", en: "У-рок, [uˈrok] (р=[r], stress on 2nd)." },
            distractors: ["У-рок, [ˈurok].", "У-рок, [upok].", "У-рок, [uˈrox]."],
          },
        ],
      },
      {
        id: "l2-ex-ik2-when",
        title: { es: "ИК-2, «Когда?», adverbios de tiempo y presentación", en: "ИК-2, «Когда?», time adverbs and introduction" },
        desc: { es: "Distingue ИК-2 (pregunta con palabra interrogativa) de ИК-3, usa «Когда?» con adverbios (утром/днём/вечером/ночью) y «Как вас зовут?».", en: "Distinguish ИК-2 (question-word question) from ИК-3, use 'Когда?' with adverbs (утром/днём/вечером/ночью) and 'Как вас зовут?'." },
        items: [
          {
            kind: "choice",
            id: "l2-i1",
            context: { es: "¿Qué entonación tiene «Когда урок?»?", en: "Which intonation does 'Когда урок?' have?" },
            sentenceRu: "Когда урок?",
            sentence: { es: "¿Cuándo es la clase?", en: "When is the class?" },
            options: ["ИК-1", "ИК-2", "ИК-3"],
            answer: "ИК-2",
            explanation: { es: "Regla: «Когда» es palabra interrogativa, así que la pregunta es ИК-2, con descenso en «Когда».\nAsí se ve: «Когда урок? (ИК-2, con descenso en «Когда»).»", en: "Rule: 'Когда' is a question word, so the question is ИК-2, falling on 'Когда'.\nLike this: 'Когда урок? (ИК-2, con descenso en «Когда»).'" },
          },
          {
            kind: "fill",
            id: "l2-i2",
            ruTemplate: "Урок ___ (por la mañana).",
            answer: "утром",
            hint: { es: "Regla: «por la mañana» se dice con el adverbio «утром».\nAsí se ve: «Урок утром.»", en: "Rule: 'in the morning' is said with the adverb 'утром'.\nLike this: 'Урок утром.'" },
            options: ["утром", "днём", "вечером", "ночью"],
          },
          {
            kind: "error",
            id: "l2-i3",
            sentenceRu: "Это Анна? — Урок утром.",
            errorWord: "Это Анна?",
            fixWord: "Когда урок?",
            explanation: { es: "Regla: «Урок утром» da un momento del día, así que responde a «Когда» (ИК-2); «Это Анна?» es la pregunta de sí o no, ИК-3.\nAsí se ve: «Когда урок? — Урок утром.»", en: "Rule: 'Урок утром' gives a moment of the day, so it answers 'Когда' (ИК-2); 'Это Анна?' is the yes or no question, ИК-3.\nLike this: 'Когда урок? — Урок утром.'" },
          },
          {
            kind: "translate",
            id: "l2-i4",
            es: "¿Cómo se llama usted? — Me llamo Iván. (formal)",
            answer: "Как вас зовут? — Меня зовут Иван.",
            accept: ["Как вас зовут? — Меня зовут Иван.", "Как вас зовут? - Меня зовут Иван.", "Как вас зовут? Меня зовут Иван."],
            hint: { es: "Regla: la presentación formal usa «вас», y la respuesta es el bloque fijo «Меня зовут» más el nombre.\nAsí se ve: «Как вас зовут? — Меня зовут Иван.»", en: "Rule: the formal introduction uses 'вас', and the answer is the fixed block 'Меня зовут' plus the name.\nLike this: 'Как вас зовут? — Меня зовут Иван.'" },
            en: "What is your name? — My name is Ivan. (formal)",
          },
          {
            kind: "match",
            id: "l2-i5",
            adjRu: "Когда",
            nounRu: "утром",
            gender: "m",
            gloss: { es: "la pregunta a la que responde el adverbio «утром» (por la mañana)", en: "the question the adverb 'утром' (in the morning) answers" },
            distractors: ["Что", "Где", "Как"],
          },
          {
            kind: "qa",
            id: "l2-i6",
            qRu: "Когда урок?",
            aRu: "Урок утром.",
            qGloss: { es: "¿Cuándo es la clase?", en: "When is the class?" },
            aGloss: { es: "Por la mañana.", en: "In the morning." },
            distractors: ["Урок тут.", "Это Анна.", "Меня зовут Иван."],
          },
        ],
      },
      {
        id: "l2-ex-mixed",
        title: { es: "Repaso mixto: género + animacidad + ИК + consonantes", en: "Mixed review: gender + animacy + ИК + consonants" },
        desc: { es: "Preguntas variadas que combinan las cuatro piezas del Урок 2 (género, Кто/Что, ИК-2, consonantes).", en: "Varied questions combining the four pieces of Lesson 2 (gender, Кто/Что, ИК-2, consonants)." },
        items: [
          {
            kind: "choice",
            id: "l2-m1",
            context: { es: "«папа» — ¿género y pronombre?", en: "'папа' — gender and pronoun?" },
            sentenceRu: "папа",
            sentence: { es: "Papá.", en: "Dad." },
            options: ["м → он", "ж → она", "с → оно"],
            answer: "м → он",
            explanation: { es: "Regla: «папа» designa a un varón aunque acabe en -а: es masculino por el sexo, y el masculino va con «он».\nAsí se ve: «папа — он (м).»", en: "Rule: 'папа' names a male even though it ends in -а: it is masculine by sex, and the masculine takes 'он'.\nLike this: 'папа — он (м).'" },
          },
          {
            kind: "fill",
            id: "l2-m2",
            ruTemplate: "«собака» (perro) → ___ это?",
            answer: "Кто",
            hint: { es: "Regla: «собака» es un animal, y en ruso todos los animales son animados: la pregunta es «Кто».\nAsí se ve: «Кто это? — Это собака.»", en: "Rule: 'собака' is an animal, and in Russian all animals are animate: the question is 'Кто'.\nLike this: 'Кто это? — Это собака.'" },
            options: ["Кто", "Что"],
          },
          {
            kind: "error",
            id: "l2-m3",
            sentenceRu: "Кто это? — Это Анна. Он студентка.",
            errorWord: "Он",
            fixWord: "Она",
            explanation: { es: "Regla: «Анна» y «студентка» son femeninas, así que el pronombre de la cadena es «Она».\nAsí se ve: «Кто это? — Это Анна. Она студентка.»", en: "Rule: 'Анна' and 'студентка' are feminine, so the pronoun in the chain is 'Она'.\nLike this: 'Кто это? — Это Анна. Она студентка.'" },
          },
          {
            kind: "translate",
            id: "l2-m4",
            es: "¿Cuándo es la clase? — Por la mañana. ¿Quién es? — Es un estudiante.",
            answer: "Когда урок? — Урок утром. Кто это? — Это студент.",
            accept: ["Когда урок? — Урок утром. Кто это? — Это студент.", "Когда урок? - Урок утром. Кто это? - Это студент.", "Когда урок? Урок утром. Кто это? Это студент."],
            hint: { es: "Regla: «Когда» pregunta el tiempo y se responde con el adverbio; «Кто» pregunta la persona y se responde con «Это» más el sustantivo.\nAsí se ve: «Когда урок? — Урок утром. Кто это? — Это студент.»", en: "Rule: 'Когда' asks the time and is answered with the adverb; 'Кто' asks the person and is answered with 'Это' plus the noun.\nLike this: 'Когда урок? — Урок утром. Кто это? — Это студент.'" },
            en: "When is the class? — In the morning. Who is this? — This is a student.",
          },
          {
            kind: "match",
            id: "l2-m5",
            adjRu: "хорошо",
            nounRu: "[xərɐˈʂo]",
            gender: "m",
            gloss: { es: "«хорошо» se lee con «х»=[x], «р»=[r]", en: "'хорошо' read with 'х'=[x], 'р'=[r]" },
            distractors: ["студентка", "спасибо", "здравствуйте"],
          },
          {
            kind: "qa",
            id: "l2-m6",
            qRu: "Здравствуйте! Как вас зовут? Кто это?",
            aRu: "Здравствуйте! Меня зовут Анна. Это студент.",
            qGloss: { es: "¡Hola! ¿Cómo se llama? ¿Quién es?", en: "Hello! What is your name? Who is this?" },
            aGloss: { es: "¡Hola! Me llamo Ana. Es un estudiante.", en: "Hello! My name is Anna. This is a student." },
            distractors: ["Здравствуйте! Вас зовут Анна. Это студент.", "Здравствуйте! Я зовут Анна. Это студент.", "Здравствуйте! Меня зовут Анна. Она студент."],
          },
        ],
      },
      {
        id: "l2-ex-frases",
        title: { es: "Compón frases", en: "Build sentences" },
        desc: { es: "Ordena las palabras y traduce frases enteras con lo que enseña la lección.", en: "Put the words in order and translate whole sentences with what the lesson teaches." },
        items: [
          {
            kind: "order",
            id: "l2-o1",
            words: ["Как", "тебя", "зовут"],
            sentence: { es: "¿Cómo te llamas?", en: "What is your name?" },
          },
          {
            kind: "order",
            id: "l2-o2",
            words: ["Меня", "зовут", "Анна"],
            sentence: { es: "Me llamo Ana.", en: "My name is Anna." },
          },
          {
            kind: "order",
            id: "l2-o3",
            words: ["Это", "не", "Анна"],
            sentence: { es: "No es Ana.", en: "It is not Anna." },
          },
          {
            kind: "order",
            id: "l2-o4",
            words: ["Что", "это", "Это", "книга"],
            sentence: { es: "¿Qué es? — Es un libro.", en: "What is it? — It is a book." },
          },
          {
            kind: "translate",
            id: "l2-t1",
            es: "¿Qué es? — Es una ventana.",
            en: "What is it? — It is a window.",
            answer: "Что это? — Это окно.",
            accept: ["Что это? - Это окно.", "Что это? Это окно."],
            hint: { es: "Regla: «окно» es una cosa: la pregunta es «Что» y la respuesta, «Это» más el sustantivo.\nAsí se ve: «Что это? — Это окно.»", en: "Rule: 'окно' is a thing: the question is 'Что' and the answer 'Это' plus the noun.\nLike this: 'Что это? — Это окно.'" },
          },
          {
            kind: "translate",
            id: "l2-t2",
            es: "¿Quién es? — Es papá.",
            en: "Who is this? — It is dad.",
            answer: "Кто это? — Это папа.",
            accept: ["Кто это? - Это папа.", "Кто это? Это папа."],
            hint: { es: "Regla: «папа» designa a un varón aunque acabe en -а: es animado, así que la pregunta es «Кто».\nAsí se ve: «Кто это? — Это папа.»", en: "Rule: 'папа' names a male even though it ends in -а: it is animate, so the question is 'Кто'.\nLike this: 'Кто это? — Это папа.'" },
          },
          {
            kind: "translate",
            id: "l2-t3",
            es: "¿Cómo te llamas? — Me llamo Olga.",
            en: "What is your name? — My name is Olga.",
            answer: "Как тебя зовут? — Меня зовут Ольга.",
            accept: ["Как тебя зовут? - Меня зовут Ольга.", "Как тебя зовут? Меня зовут Ольга."],
            hint: { es: "Regla: la pregunta informal usa «тебя», y la respuesta es el bloque fijo «Меня зовут» más el nombre.\nAsí se ve: «Как тебя зовут? — Меня зовут Ольга.»", en: "Rule: the informal question uses 'тебя', and the answer is the fixed block 'Меня зовут' plus the name.\nLike this: 'Как тебя зовут? — Меня зовут Ольга.'" },
          },
          {
            kind: "translate",
            id: "l2-t4",
            es: "¿Cuándo es la clase? — Por la tarde.",
            en: "When is the class? — In the evening.",
            answer: "Когда урок? — Урок вечером.",
            accept: ["Когда урок? - Урок вечером.", "Когда урок? Урок вечером."],
            hint: { es: "Regla: «por la tarde» se dice con el adverbio «вечером», y la pregunta con «Когда» es ИК-2.\nAsí se ve: «Когда урок? — Урок вечером.»", en: "Rule: 'in the evening' is said with the adverb 'вечером', and the question with 'Когда' is ИК-2.\nLike this: 'Когда урок? — Урок вечером.'" },
          },
        ],
      },
    ],
  },

  // ---------- 5. TEST DEL УРОК ----------
  lessonTest: {
    title: { es: "Test — Урок 2: род (masculino, femenino o neutro), одушевл./Кто-Что, ИК-2 y consonantes к,г,х,с,з,р", en: "Test — Lesson 2: gender (masculine, feminine or neuter), animate/Кто-Что, ИК-2 and consonants к,г,х,с,з,р" },
    desc: {
      es: "Preguntas de respuesta libre, ordenadas de fácil a difícil. Al final recibes un diagnóstico con las áreas a reforzar.",
      en: "Free-answer questions, ordered easy to hard. At the end you get a diagnosis with the areas to reinforce.",
    },
    questions: [
      // --- FÁCIL (1-13): identificación aislada ---
      { id: "l2-q1", difficulty: "easy", category: "gender", prompt: { es: "¿Género de «книга» (-а)?", en: "Gender of 'книга' (-а)?" }, answer: "ж", accept: ["f", "femenino", "feminine"], options: { es: ["masculino", "femenino", "neutro"], en: ["masculine", "feminine", "neuter"] }, trap: { es: "Regla: «книга» acaba en -а: los sustantivos en -а o -я son femeninos, y el femenino va con «она».\nAsí se ve: «книга — она (ж).»", en: "Rule: 'книга' ends in -а: nouns in -а or -я are feminine, and the feminine takes 'она'.\nLike this: 'книга — она (ж).'" } },
      { id: "l2-q2", difficulty: "easy", category: "gender", prompt: { es: "¿Género de «стол» (consonante)?", en: "Gender of 'стол' (consonant)?" }, answer: "м", accept: ["m", "masculino", "masculine"], options: { es: ["masculino", "femenino", "neutro"], en: ["masculine", "feminine", "neuter"] }, trap: { es: "Regla: «стол» acaba en consonante: los sustantivos que terminan en consonante o en -й son masculinos.\nAsí se ve: «стол — он (м).»", en: "Rule: 'стол' ends in a consonant: nouns ending in a consonant or in -й are masculine.\nLike this: 'стол — он (м).'" } },
      { id: "l2-q3", difficulty: "easy", category: "gender", prompt: { es: "¿Género de «окно» (-о)?", en: "Gender of 'окно' (-о)?" }, answer: "с", accept: ["n", "neutro", "neuter"], options: { es: ["masculino", "femenino", "neutro"], en: ["masculine", "feminine", "neuter"] }, trap: { es: "Regla: «окно» acaba en -о: los sustantivos en -о, -е o -мя son neutros.\nAsí se ve: «окно — оно (с).»", en: "Rule: 'окно' ends in -о: nouns in -о, -е or -мя are neuter.\nLike this: 'окно — оно (с).'" } },
      { id: "l2-q4", difficulty: "easy", category: "gender", prompt: { es: "Pronombre de tercera persona para «Анна» (femenino).", en: "3rd-person pronoun for 'Анна' (feminine)." }, answer: "она", trap: { es: "Regla: «Анна» acaba en -а: es femenina, y el femenino va con el pronombre «она».\nAsí se ve: «книга — она (ж).»", en: "Rule: 'Анна' ends in -а: it is feminine, and the feminine takes the pronoun 'она'.\nLike this: 'книга — она (ж).'" } },
      { id: "l2-q5", difficulty: "easy", category: "gender", prompt: { es: "«папа» (-а) — ¿género?", en: "'папа' (-а) — gender?" }, answer: "м", accept: ["m", "masculino", "masculine"], options: { es: ["masculino", "femenino", "neutro"], en: ["masculine", "feminine", "neuter"] }, trap: { es: "Regla: «папа» designa a un varón aunque acabe en -а: el sexo prevalece sobre la terminación y es masculino.\nAsí se ve: «папа — он (м).»", en: "Rule: 'папа' names a male even though it ends in -а: sex prevails over the ending and it is masculine.\nLike this: 'папа — он (м).'" } },
      { id: "l2-q6", difficulty: "easy", category: "animacy", prompt: { es: "Pregunta correcta para «Анна» (persona): ¿Кто? o Что?", en: "Correct question for 'Анна' (person): Кто? or Что?" }, answer: "Кто", trap: { es: "Regla: «Анна» es una persona: las personas son animadas y se preguntan con «Кто».\nAsí se ve: «Кто это? — Это Анна.»", en: "Rule: 'Анна' is a person: people are animate and are asked about with 'Кто'.\nLike this: 'Кто это? — Это Анна.'" } },
      { id: "l2-q7", difficulty: "easy", category: "animacy", prompt: { es: "Pregunta correcta para «книга» (cosa): ¿Кто? o Что?", en: "Correct question for 'книга' (thing): Кто? or Что?" }, answer: "Что", trap: { es: "Regla: «книга» es una cosa: las cosas son inanimadas y se preguntan con «Что».\nAsí se ve: «Что это? — Это книга.»", en: "Rule: 'книга' is a thing: things are inanimate and are asked about with 'Что'.\nLike this: 'Что это? — Это книга.'" } },
      { id: "l2-q8", difficulty: "easy", category: "alphabet", prompt: { es: "¿Qué sonido tiene «р»?", en: "What sound does 'р' have?" }, answer: "[r]", trap: { es: "Regla: la letra «р» parece la «P» latina, pero suena como la «rr» española: una vibrante sonora.\nAsí se ve: «Россия.»", en: "Rule: the letter 'р' looks like Latin 'P', but it sounds like Spanish 'rr': a voiced trill.\nLike this: 'Россия.'" } },
      { id: "l2-q9", difficulty: "easy", category: "alphabet", prompt: { es: "¿Qué sonido tiene «с»?", en: "What sound does 'с' have?" }, answer: "[s]", trap: { es: "Regla: la letra «с» parece la «C» latina, pero suena [s]: no es [k] ni [θ].\nAsí se ve: «спасибо.»", en: "Rule: the letter 'с' looks like Latin 'C', but it sounds [s]: it is not [k] nor [θ].\nLike this: 'спасибо.'" } },
      { id: "l2-q10", difficulty: "easy", category: "alphabet", prompt: { es: "¿Qué entonación tiene «Кто это?» (con palabra interrogativa)?", en: "Which intonation does 'Кто это?' (with question word) have?" }, answer: "ИК-2", trap: { es: "Regla: «Кто это?» lleva palabra interrogativa, así que su entonación es ИК-2, con descenso en «Кто».\nAsí se ve: «Кто это? (ИК-2).»", en: "Rule: 'Кто это?' has a question word, so its intonation is ИК-2, falling on 'Кто'.\nLike this: 'Кто это? (ИК-2).'" } },
      { id: "l2-q11", difficulty: "easy", category: "greeting", prompt: { es: "Saludo FORMAL (usted).", en: "FORMAL greeting (usted)." }, answer: "Здравствуйте", trap: { es: "Regla: el saludo formal, de usted, es «Здравствуйте», que se escribe con una «в» que no se pronuncia.\nAsí se ve: «Здравствуйте.»", en: "Rule: the formal greeting, usted, is 'Здравствуйте', written with a silent 'в'.\nLike this: 'Здравствуйте.'" } },
      { id: "l2-q12", difficulty: "easy", category: "greeting", prompt: { es: "Pregunta de presentación FORMAL: «Как ___ зовут?» (usted).", en: "FORMAL introduction question: 'Как ___ зовут?' (usted)." }, answer: "вас", trap: { es: "Regla: la pregunta de presentación formal, de usted, usa «вас»; la informal, de tú, usa «тебя».\nAsí se ve: «Как вас зовут?»", en: "Rule: the formal introduction question, usted, uses 'вас'; the informal one, tú, uses 'тебя'.\nLike this: 'Как вас зовут?'" } },
    { id: "l2-q12c", difficulty: "easy", category: "order", prompt: { es: "Ordena las palabras y escribe la frase:", en: "Order the words and write the sentence:" }, answer: "Как вас зовут?", words: ["Как", "вас", "зовут"], trap: { es: "Regla: «¿Cómo se llama usted?» es la fórmula fija de presentación formal: «Как» más «вас» más «зовут».\nAsí se ve: «Как вас зовут? — Меня зовут Иван.»", en: "Rule: 'What is your name?' is the fixed formal introduction formula: 'Как' plus 'вас' plus 'зовут'.\nLike this: 'Как вас зовут? — Меня зовут Иван.'" } },
      // --- MEDIO (14-28): completar / traducir corto ---
      { id: "l2-q13", difficulty: "medium", category: "gender", prompt: { es: "¿Género de «студентка» (-а)?", en: "Gender of 'студентка' (-а)?" }, answer: "ж", accept: ["f", "femenino", "feminine"], options: { es: ["masculino", "femenino", "neutro"], en: ["masculine", "feminine", "neuter"] }, trap: { es: "Regla: «студентка» acaba en -а: los sustantivos en -а o -я son femeninos.\nAsí se ve: «книга — она (ж).»", en: "Rule: 'студентка' ends in -а: nouns in -а or -я are feminine.\nLike this: 'книга — она (ж).'" } },
      { id: "l2-q14", difficulty: "medium", category: "gender", prompt: { es: "¿Género de «музей» (-й)?", en: "Gender of 'музей' (-й)?" }, answer: "м", accept: ["m", "masculino", "masculine"], options: { es: ["masculino", "femenino", "neutro"], en: ["masculine", "feminine", "neuter"] }, trap: { es: "Regla: «музей» acaba en -й: los sustantivos que terminan en consonante o en -й son masculinos, como «стол».\nAsí se ve: «стол — он (м).»", en: "Rule: 'музей' ends in -й: nouns ending in a consonant or in -й are masculine, like 'стол'.\nLike this: 'стол — он (м).'" } },
      { id: "l2-q15", difficulty: "medium", category: "gender", prompt: { es: "¿Género de «время» (-мя)?", en: "Gender of 'время' (-мя)?" }, answer: "с", accept: ["n", "neutro", "neuter"], options: { es: ["masculino", "femenino", "neutro"], en: ["masculine", "feminine", "neuter"] }, trap: { es: "Regla: «время» acaba en -мя: los sustantivos en -о, -е o -мя son neutros, como «окно».\nAsí se ve: «окно — оно (с).»", en: "Rule: 'время' ends in -мя: nouns in -о, -е or -мя are neuter, like 'окно'.\nLike this: 'окно — оно (с).'" } },
      { id: "l2-q16", difficulty: "medium", category: "gender", prompt: { es: "Pronombre de tercera persona para «книга» (libro, femenino gramatical).", en: "3rd-person pronoun for 'книга' (book, grammatically feminine)." }, answer: "она", trap: { es: "Regla: el pronombre mira el género gramatical, no el sentido en español: «книга» es femenina por su -а, así que va con «она».\nAsí se ve: «книга — она (ж).»", en: "Rule: the pronoun follows grammatical gender, not the Spanish meaning: 'книга' is feminine for its -а, so it takes 'она'.\nLike this: 'книга — она (ж).'" } },
      { id: "l2-q17", difficulty: "medium", category: "animacy", prompt: { es: "«собака» (perro) — ¿Кто? o Что?", en: "'собака' (dog) — Кто? or Что?" }, answer: "Кто", trap: { es: "Regla: «собака» es un animal, y en ruso todos los animales son animados: se pregunta con «Кто».\nAsí se ve: «Кто это? — Это собака.»", en: "Rule: 'собака' is an animal, and in Russian all animals are animate: it is asked about with 'Кто'.\nLike this: 'Кто это? — Это собака.'" } },
      { id: "l2-q18", difficulty: "medium", category: "animacy", prompt: { es: "Pregunta correcta para «стол» (cosa): ¿Кто? o Что?", en: "Correct question for 'стол' (thing): Кто? or Что?" }, answer: "Что", trap: { es: "Regla: «стол» es una cosa: las cosas son inanimadas y se preguntan con «Что».\nAsí se ve: «Что это? — Это стол.»", en: "Rule: 'стол' is a thing: things are inanimate and are asked about with 'Что'.\nLike this: 'Что это? — Это стол.'" } },
      { id: "l2-q19", difficulty: "medium", category: "alphabet", prompt: { es: "Pareja sorda de «г» (sonora).", en: "Voiceless partner of 'г' (voiced)." }, answer: "к", trap: { es: "Regla: «г» es sonora [g] y su pareja sorda, del mismo punto de articulación, es «к» [k].\nAsí se ve: «класс.»", en: "Rule: 'г' is voiced [g] and its voiceless partner, at the same place of articulation, is 'к' [k].\nLike this: 'класс.'" } },
      { id: "l2-q20", difficulty: "medium", category: "alphabet", prompt: { es: "Pareja sorda de «з» (sonora).", en: "Voiceless partner of 'з' (voiced)." }, answer: "с", trap: { es: "Regla: «з» es sonora [z] y su pareja sorda es «с» [s].\nAsí se ve: «спасибо.»", en: "Rule: 'з' is voiced [z] and its voiceless partner is 'с' [s].\nLike this: 'спасибо.'" } },
      { id: "l2-q21", difficulty: "medium", category: "alphabet", prompt: { es: "¿«х» tiene un equivalente exacto en español?", en: "Does 'х' have an exact equivalent in Spanish?" }, answer: "no", trap: { es: "Regla: «х» es una fricativa velar sorda sin equivalente exacto en español; solo se asemeja a la «ch» alemana de «Buch».\nAsí se ve: «хорошо (no tiene equivalente en español).»", en: "Rule: 'х' is a voiceless velar fricative with no exact equivalent in Spanish; it only resembles the German 'ch' of 'Buch'.\nLike this: 'хорошо (no tiene equivalente en español).'" } },
      { id: "l2-q22", difficulty: "medium", category: "alphabet", prompt: { es: "Distingue: «Это Анна?» es ИК-___; «Кто это?» es ИК-___. (escribe los dos números separados por coma)", en: "Distinguish: 'Это Анна?' is ИК-___; 'Кто это?' is ИК-___. (write both numbers separated by a comma)" }, answer: "3, 2", trap: { es: "Regla: la pregunta de sí o no sin palabra interrogativa («Это Анна?») es ИК-3, y la pregunta con palabra interrogativa («Кто это?») es ИК-2.\nAsí se ve: «Это Анна?»", en: "Rule: the yes or no question without a question word ('Это Анна?') is ИК-3, and the question with a question word ('Кто это?') is ИК-2.\nLike this: 'Это Анна?'" } },
      { id: "l2-q23", difficulty: "medium", category: "eto", prompt: { es: "Traduce: «Es un estudiante.» (Esto + sustantivo).", en: "Translate: 'This is a student.' (Это + noun)." }, answer: "Это студент.", accept: ["Это студент.", "Это студент"], trap: { es: "Regla: para identificar se usa «Это» más el sustantivo, sin verbo: «Es un estudiante» se dice «Это студент».\nAsí se ve: «Это студент.»", en: "Rule: to identify, 'Это' plus the noun is used, with no verb: 'Es un estudiante' is said 'Это студент'.\nLike this: 'Это студент.'" } },
      { id: "l2-q24", difficulty: "medium", category: "eto", prompt: { es: "Traduce: «¿Quién es? — Es médico.»", en: "Translate: 'Who is this? — This is a doctor.'" }, answer: "Кто это? — Это врач.", accept: ["Кто это? — Это врач.", "Кто это? - Это врач.", "Кто это? Это врач."], trap: { es: "Regla: la pregunta con «Кто» es ИК-2 y la respuesta identifica con «Это» más la profesión: «Это врач».\nAsí se ve: «Кто это? — Это врач.»", en: "Rule: the question with 'Кто' is ИК-2 and the answer identifies with 'Это' plus the profession: 'Это врач'.\nLike this: 'Кто это? — Это врач.'" } },
      { id: "l2-q25", difficulty: "medium", category: "alphabet", prompt: { es: "Completa: «Урок ___» (por la mañana).", en: "Fill in: 'Урок ___' (in the morning)." }, answer: "утром", trap: { es: "Regla: «por la mañana» se dice con el adverbio «утром»; «днём» es el día y «вечером» la tarde.\nAsí se ve: «Урок утром.»", en: "Rule: 'in the morning' is said with the adverb 'утром'; 'днём' is the daytime and 'вечером' the evening.\nLike this: 'Урок утром.'" } },
      { id: "l2-q26", difficulty: "medium", category: "greeting", prompt: { es: "Pregunta de presentación INFORMAL: «Как ___ зовут?» (tú).", en: "INFORMAL introduction question: 'Как ___ зовут?' (tú)." }, answer: "тебя", trap: { es: "Regla: la presentación informal, de tú, usa «тебя»; la formal usa «вас».\nAsí se ve: «Как тебя зовут?»", en: "Rule: the informal introduction, tú, uses 'тебя'; the formal one uses 'вас'.\nLike this: 'Как тебя зовут?'" } },
    { id: "l2-q26c", difficulty: "medium", category: "order", prompt: { es: "Ordena las palabras y escribe la frase:", en: "Order the words and write the sentence:" }, answer: "Это Анна. Она студентка.", words: ["Это", "Анна", "Она", "студентка"], trap: { es: "Regla: primero se identifica con «Это» y después el pronombre concuerda con el género: «Анна» es femenina, así que «Она студентка».\nAsí se ve: «Это Анна. Она студентка.»", en: "Rule: first identify with 'Это', then the pronoun agrees with the gender: 'Анна' is feminine, so 'Она студентка'.\nLike this: 'Это Анна. Она студентка.'" } },
      // --- DIFÍCIL (29-37): frases multi-pieza / mini-diálogo ---
      { id: "l2-q27", difficulty: "hard", category: "gender", prompt: { es: "«день» (-ь) — ¿masculino o femenino? (los sustantivos en -ь son ambiguos).", en: "'день' (-ь): masculine or feminine? (nouns in -ь are ambiguous)." }, answer: "м", accept: ["m", "masculino", "masculine"], options: { es: ["masculino", "femenino"], en: ["masculine", "feminine"] }, trap: { es: "Regla: los sustantivos en -ь no siguen una regla: se memorizan, y «день» (día) es masculino como «словарь», mientras «мать» y «ночь» son femeninos.\nAsí se ve: «день — он.»", en: "Rule: nouns in -ь follow no rule: they are memorized, and 'день' (day) is masculine like 'словарь', while 'мать' and 'ночь' are feminine.\nLike this: 'день — он.'" } },
      { id: "l2-q28", difficulty: "hard", category: "eto", prompt: { es: "Traduce: «¿Quién es? — Es Ana. Es estudiante.»", en: "Translate: 'Who is this? — This is Anna. She is a student.'" }, answer: "Кто это? — Это Анна. Она студентка.", accept: ["Кто это? — Это Анна. Она студентка.", "Кто это? - Это Анна. Она студентка.", "Кто это? Это Анна. Она студентка."], trap: { es: "Regla: se pregunta con «Кто это?», se identifica con «Это Анна» y se encadena el pronombre femenino con «студентка».\nAsí se ve: «Кто это? — Это Анна. Она студентка.»", en: "Rule: ask with 'Кто это?', identify with 'Это Анна' and chain the feminine pronoun with 'студентка'.\nLike this: 'Кто это? — Это Анна. Она студентка.'" } },
      { id: "l2-q29", difficulty: "hard", category: "eto", prompt: { es: "Traduce el mini-diálogo: «—¿Quién es? —Es un estudiante. ¿Y es Ana? —No, no es Ana, es Olga.»", en: "Translate the mini-dialogue: '—Who is this? —A student. Is that Anna? —No, this is not Anna, this is Olga.'" }, answer: "—Кто это? — Это студент. Это Анна? — Нет, это не Анна, это Ольга.", accept: ["—Кто это? — Это студент. Это Анна? — Нет, это не Анна, это Ольга.", "Кто это? Это студент. Это Анна? Нет, это не Анна, это Ольга."], trap: { es: "Regla: la pregunta con «Кто» es ИК-2; «Это Анна?» es ИК-3, de sí o no; y la negación va con «не» delante de la palabra negada.\nAsí se ve: «Кто это? — Это студент. Это Анна? — Нет, это не Анна, это Ольга.»", en: "Rule: the question with 'Кто' is ИК-2; 'Это Анна?' is ИК-3, yes or no; and negation puts 'не' before the negated word.\nLike this: 'Кто это? — Это студент. Это Анна? — Нет, это не Анна, это Ольга.'" } },
      { id: "l2-q30", difficulty: "hard", category: "alphabet", prompt: { es: "Traduce: «¿Cuándo es la clase? — Por la mañana.»", en: "Translate: 'When is the class? — In the morning.'" }, answer: "Когда урок? — Урок утром.", accept: ["Когда урок? — Урок утром.", "Когда урок? - Урок утром.", "Когда урок? Урок утром."], trap: { es: "Regla: «cuándo» se pregunta con «Когда» (ИК-2) y la respuesta da el momento con el adverbio: «утром».\nAsí se ve: «Когда урок? — Урок утром.»", en: "Rule: 'when' is asked with 'Когда' (ИК-2) and the answer gives the moment with the adverb: 'утром'.\nLike this: 'Когда урок? — Урок утром.'" } },
      { id: "l2-q31", difficulty: "hard", category: "animacy", prompt: { es: "Corrige y reescribe: «Что это? — собака.»", en: "Correct and rewrite: 'Что это? — собака.'" }, answer: "Кто это? — Это собака.", accept: ["Кто это? — Это собака.", "Кто это? - Это собака.", "Кто это? Это собака."], trap: { es: "Regla: «собака» es un animal: en ruso los animales son animados y se pregunta «Кто»; la respuesta reutiliza «Это».\nAsí se ve: «Кто это? — Это собака.»", en: "Rule: 'собака' is an animal: in Russian animals are animate and it is asked with 'Кто'; the answer reuses 'Это'.\nLike this: 'Кто это? — Это собака.'" } },
      { id: "l2-q32", difficulty: "hard", category: "alphabet", prompt: { es: "Transcribe cómo se lee «друг» (la «г» final).", en: "Transcribe how 'друг' is read (final 'г')." }, answer: "[druk]", trap: { es: "Regla: «друг» termina en la sonora «г», y una sonora a final de palabra se ensordece: suena como su pareja sorda «к».\nAsí se ve: «друг [druk].»", en: "Rule: 'друг' ends in the voiced 'г', and a voiced consonant at the end of a word devoices: it sounds like its voiceless partner 'к'.\nLike this: 'друг [druk].'" } },
      { id: "l2-q33", difficulty: "hard", category: "animacy", prompt: { es: "«окно» — género y pregunta (Кто/Что).", en: "'окно' — gender and question (Кто/Что)." }, answer: "с, Что", trap: { es: "Regla: «окно» acaba en -о: es neutro y va con «оно»; y como es una cosa, es inanimado y se pregunta con «Что».\nAsí se ve: «Что это? — Это окно.»", en: "Rule: 'окно' ends in -о: it is neuter and takes 'оно'; and being a thing, it is inanimate and asked with 'Что'.\nLike this: 'Что это? — Это окно.'" },
      accept: ["n, Что", "neutro, Что", "neuter, Что"], options: { es: ["masculino, Что", "femenino, Что", "neutro, Что", "masculino, Кто", "femenino, Кто", "neutro, Кто"], en: ["masculine, Что", "feminine, Что", "neuter, Что", "masculine, Кто", "feminine, Кто", "neuter, Кто"] }
      },
      { id: "l2-q35", difficulty: "hard", category: "eto", prompt: { es: "Traduce el mini-diálogo completo: «—¡Hola! ¿Cómo se llama? —Me llamo Iván. ¿Quién es? —Es un estudiante. ¿Cuándo es la clase? —Por la mañana.»", en: "Translate the full mini-dialogue: '—Hello! What is your name? —My name is Ivan. Who is this? —A student. When is the class? —In the morning.'" }, answer: "—Здравствуйте! Как вас зовут? — Меня зовут Иван. Кто это? — Это студент. Когда урок? — Урок утром.", accept: ["—Здравствуйте! Как вас зовут? — Меня зовут Иван. Кто это? — Это студент. Когда урок? — Урок утром.", "Здравствуйте! Как вас зовут? Меня зовут Иван. Кто это? Это студент. Когда урок? Урок утром."], trap: { es: "Regla: se saluda con «Здравствуйте», se presenta con «Как вас зовут? — Меня зовут», se pregunta «Кто это?» y «Когда урок?» con sus respuestas fijas.\nAsí se ve: «Здравствуйте! Как вас зовут? — Меня зовут Иван. Кто это? — Это студент. Когда урок? — Урок утром.»", en: "Rule: greet with 'Здравствуйте', introduce with 'Как вас зовут? — Меня зовут', and ask 'Кто это?' and 'Когда урок?' with their fixed answers.\nLike this: 'Здравствуйте! Как вас зовут? — Меня зовут Иван. Кто это? — Это студент. Когда урок? — Урок утром.'" } },
      { id: "l2-q34", difficulty: "hard", category: "order", prompt: { es: "Ordena las palabras y escribe la frase:", en: "Order the words and write the sentence:" }, answer: "Кто это? — Это Анна.", accept: ["Кто это? — Это Анна.", "Кто это? - Это Анна.", "Кто это? Это Анна."], words: ["Кто", "это?", "—", "Это", "Анна."], trap: { es: "Regla: primero va la pregunta con «Кто» (ИК-2) y después la respuesta con «Это» más el nombre.\nAsí se ve: «Кто это? — Это Анна.»", en: "Rule: first comes the question with 'Кто' (ИК-2), then the answer with 'Это' plus the name.\nLike this: 'Кто это? — Это Анна.'" } },
    ],
  },
};
