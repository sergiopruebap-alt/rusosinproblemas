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
        lead: { es: "El ruso tiene TRES génerros gramaticales: masculino (м), femenino (ж) y neutro (с). El género se reconoce por la terminación del nominativo singular: consonante o -й → м; -а o -я → ж; -о, -е o -мя → с. El género decide el pronombre (он/она/оно) y toda la concordancia.", en: "Russian has THREE grammatical genders: masculine (m), feminine (f) and neuter (n). Gender is recognized by the nominative singular ending: consonant or -й → m; -а or -я → f; -о, -е or -мя → n. Gender decides the pronoun (он/она/оно) and all agreement." },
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
          prompt: { es: "¿Género de «книга» (-а)?", en: "Gender of 'книга' (-а)?" },
          ru: "книга",
          options: ["ж → она", "м → он", "с → оно", "-ь ambiguo"],
          answer: "ж → она",
          explanation: { es: "-а → femenino → она.", en: "-а → feminine → она." },
          trap: { es: "Trampa: «libro» en español es m, pero «книга» termina en -а → ж → она.", en: "Trap: 'libro' is m in Spanish, but 'книга' ends in -а → f → она." },
        },
        {
          prompt: { es: "¿Género de «стол» (consonante)?", en: "Gender of 'стол' (consonant)?" },
          ru: "стол",
          options: ["м → он", "ж → она", "с → оно", "-ь ambiguo"],
          answer: "м → он",
          explanation: { es: "Consonante → masculino → он.", en: "Consonant → masculine → он." },
          trap: { es: "Trampa: consonante final → м, sin excepción.", en: "Trap: final consonant → m, no exception." },
        },
        {
          prompt: { es: "¿Género de «окно» (-о)?", en: "Gender of 'окно' (-о)?" },
          ru: "окно",
          options: ["с → оно", "м → он", "ж → она", "-ь ambiguo"],
          answer: "с → оно",
          explanation: { es: "-о → neutro → оно.", en: "-о → neuter → оно." },
          trap: { es: "Trampa: el neutro existe en ruso para cosas; «окно» → с → оно.", en: "Trap: neuter exists in Russian for things; 'окно' → n → оно." },
        },
        {
          prompt: { es: "TRAMPA: «папа» (-а) — ¿м, ж o с?", en: "TRAP: 'папа' (-а) — m, f or n?" },
          ru: "папа",
          options: ["м → он (varón)", "ж → она", "с → оно", "-ь ambiguo"],
          answer: "м → он (varón)",
          explanation: { es: "Sustantivo de varón en -а: el sexo prevalece → м → он.", en: "Male noun in -а: sex prevails → m → он." },
          trap: { es: "TRAMPA: «папа» termina en -а pero es masculino por ser varón (excepción).", en: "TRAP: 'папа' ends in -а but is masculine for being male (exception)." },
        },
        {
          prompt: { es: "¿Género de «урок» (consonante)?", en: "Gender of 'урок' (consonant)?" },
          ru: "урок",
          options: ["м → он", "ж → она", "с → оно", "-ь ambiguo"],
          answer: "м → он",
          explanation: { es: "Consonante → м → он.", en: "Consonant → m → он." },
          trap: { es: "Trampa: aunque «lección» suene a femenino en español, «урок» es м.", en: "Trap: although 'lección' sounds feminine in Spanish, 'урок' is m." },
        },
        {
          prompt: { es: "¿Género de «море» (-е)?", en: "Gender of 'море' (-е)?" },
          ru: "море",
          options: ["с → оно", "м → он", "ж → она", "-ь ambiguo"],
          answer: "с → оно",
          explanation: { es: "-е → neutro → оно.", en: "-е → neuter → оно." },
          trap: { es: "Trampa: «mar» es m o f en español, pero «море» (-е) es neutro → оно.", en: "Trap: 'mar' is m or f in Spanish, but 'море' (-е) is neuter → оно." },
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
          prompt: { es: "Pregunta correcta para «Анна» (persona).", en: "Correct question for 'Анна' (person)." },
          ru: "___ это? — Это Анна.",
          options: ["Кто", "Что", "Где", "Когда"],
          answer: "Кто",
          explanation: { es: "Persona → animado → Кто?.", en: "Person → animate → Кто?." },
          trap: { es: "Trampa: «Что» es para cosas; las personas van con «Кто».", en: "Trap: 'Что' is for things; people take 'Кто'." },
        },
        {
          prompt: { es: "Pregunta correcta para «книга» (cosa).", en: "Correct question for 'книга' (thing)." },
          ru: "___ это? — Это книга.",
          options: ["Что", "Кто", "Где", "Когда"],
          answer: "Что",
          explanation: { es: "Cosa → inanimado → Что?.", en: "Thing → inanimate → Что?." },
          trap: { es: "Trampa: «книга» es inanimada → Что, no Кто.", en: "Trap: 'книга' is inanimate → Что, not Кто." },
        },
        {
          prompt: { es: "TRAMPA: «собака» (perro) — ¿Кто? o Что?", en: "TRAP: 'собака' (dog) — Кто? or Что?" },
          ru: "собака",
          options: ["Кто? (animado)", "Что? (cosa)", "Где?", "Когда?"],
          answer: "Кто? (animado)",
          explanation: { es: "En ruso TODOS los animales son animados → Кто?.", en: "In Russian ALL animals are animate → Кто?." },
          trap: { es: "TRAMPA: el hispanohablante dice «¿qué es un perro?»; en ruso es «Кто это? — собака».", en: "TRAP: the Spanish speaker says 'what is a dog?'; in Russian it is 'Кто это? — собака'." },
        },
        {
          prompt: { es: "«окно» (ventana) — ¿Кто? o Что?", en: "'окно' (window) — Кто? or Что?" },
          ru: "окно",
          options: ["Что? (inanimado)", "Кто? (animado)", "Где?", "Когда?"],
          answer: "Что? (inanimado)",
          explanation: { es: "Cosa → inanimado → Что?.", en: "Thing → inanimate → Что?." },
          trap: { es: "Trampa: «окно» es neutro pero inanimado → Что.", en: "Trap: 'окно' is neuter but inanimate → Что." },
        },
        {
          prompt: { es: "¿La respuesta cambia? «Это Анна» vs «Это книга».", en: "Does the answer change? 'Это Анна' vs 'Это книга'." },
          ru: "Это Анна. / Это книга.",
          options: ["no, «Это» invariable en ambas", "sí, animado→Этот", "sí, inanimado→Это", "sí, cambia el género"],
          answer: "no, «Это» invariable en ambas",
          explanation: { es: "La respuesta reutiliza «Это» (invariable) del Урок 1, animado o inanimado.", en: "The answer reuses the invariable 'Это' from Lesson 1, animate or inanimate." },
          trap: { es: "Trampa: la pregunta cambia (Кто/Что), pero la respuesta es siempre «Это + sustantivo».", en: "Trap: the question changes (Кто/Что), but the answer is always 'Это + noun'." },
        },
        {
          prompt: { es: "«студент» (estudiante, persona) — ¿Кто? o Что?", en: "'студент' (student, person) — Кто? or Что?" },
          ru: "студент",
          options: ["Кто? (animado)", "Что? (inanimado)", "Где?", "Когда?"],
          answer: "Кто? (animado)",
          explanation: { es: "Persona → animado → Кто?.", en: "Person → animate → Кто?." },
          trap: { es: "Trampa: «студент» es m, pero lo que decide la pregunta es la animacidad, no el género.", en: "Trap: 'студент' is m, but what decides the question is animacy, not gender." },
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
          prompt: { es: "¿Qué entonación tiene «Кто это?» (con palabra interrogativa)?", en: "Which intonation does 'Кто это?' (with question word) have?" },
          ru: "Кто это?",
          options: ["ИК-2 (descendente en interrog.)", "ИК-3 (ascendente)", "ИК-1 (declarativa)", "ИК-5"],
          answer: "ИК-2 (descendente en interrog.)",
          explanation: { es: "Pregunta con palabra interrogativa → ИК-2, desciende en «Кто».", en: "Question with question word → ИК-2, falls on 'Кто'." },
          trap: { es: "Trampa: ИК-3 es para preguntas sí/no; «Кто это?» es ИК-2.", en: "Trap: ИК-3 is for yes/no questions; 'Кто это?' is ИК-2." },
        },
        {
          prompt: { es: "Responde por sustantivo: «Кто это? — ___ студент».", en: "Answer by noun: 'Кто это? — ___ студент'." },
          ru: "Кто это? — ___ студент.",
          options: ["Это", "Он", "Студент", "Это он"],
          answer: "Это",
          explanation: { es: "Respuesta: «Это + sustantivo» (Это студент).", en: "Answer: 'Это + noun' (Это студент)." },
          trap: { es: "Trampa: «Он студент» también es posible más adelante, pero la identificación básica usa «Это».", en: "Trap: 'Он студент' is also possible later, but basic identification uses 'Это'." },
        },
        {
          prompt: { es: "Distingue: «Кто это?» vs «Это Анна?».", en: "Distinguish: 'Кто это?' vs 'Это Анна?'." },
          ru: "Кто это? / Это Анна?",
          options: ["Кто это? es ИК-2 (abierta); Это Анна? es ИК-3 (sí/no)", "ambas ИК-2", "ambas ИК-3", "Кто это? es ИК-3"],
          answer: "Кто это? es ИК-2 (abierta); Это Анна? es ИК-3 (sí/no)",
          explanation: { es: "Con palabra interrogativa → ИК-2 (abierta); sin ella, sí/no → ИК-3.", en: "With question word → ИК-2 (open); without it, yes/no → ИК-3." },
          trap: { es: "Trampa: la presencia de «Кто» decide la entonación, no el signo «?».", en: "Trap: the presence of 'Кто' decides intonation, not the '?' sign." },
        },
        {
          prompt: { es: "Encadena: «Кто это? — Это Анна. ___ студентка.» (fem).", en: "Chain: 'Кто это? — Это Анна. ___ студентка.' (fem)." },
          ru: "Кто это? — Это Анна. ___ студентка.",
          options: ["Она", "Он", "Оно", "Они"],
          answer: "Она",
          explanation: { es: "«Анна» es fem → она; «студентка» fem concuerda.", en: "'Анна' is f → она; 'студентка' f agrees." },
          trap: { es: "Trampa: «студентка» (-а) es fem → она; no «он».", en: "Trap: 'студентка' (-а) is f → она; not 'он'." },
        },
        {
          prompt: { es: "Negación: «Кто это? — Это ___ Анна, это Ольга.»", en: "Negation: 'Кто это? — Это ___ Анна, это Ольга.'" },
          ru: "Кто это? — Это ___ Анна, это Ольга.",
          options: ["не", "нет", "ни", "но"],
          answer: "не",
          explanation: { es: "Negación de frase con «не» (del Урок 1).", en: "Phrase negation with 'не' (from Lesson 1)." },
          trap: { es: "Trampa: «нет» es «no hay»; la negación de frase es «не».", en: "Trap: 'нет' is 'there is not'; phrase negation is 'не'." },
        },
        {
          prompt: { es: "TRAMPA: «Кто это? — Это врач» — ¿«врач» es animado o inanimado?", en: "TRAP: 'Кто это? — Это врач' — is 'врач' animate or inanimate?" },
          ru: "врач",
          options: ["animado (persona) → Кто?", "inanimado → Что?", "neutro → Что?", "ambiguo"],
          answer: "animado (persona) → Кто?",
          explanation: { es: "«врач» (médico) es persona → animado → Кто?.", en: "'врач' (doctor) is a person → animate → Кто?." },
          trap: { es: "TRAMPA: aunque «врач» termine en consonante (m), lo que decide la pregunta es la animacidad, no el género.", en: "TRAP: although 'врач' ends in a consonant (m), what decides the question is animacy, not gender." },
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
          { tag: { es: "к [k]", en: "к [k]" }, text: { es: "Sorda, como la «c/k» española. «как», «класс», «окно» (aquí muda... no, suena).", en: "Voiceless, like Spanish 'c/k'. 'как', 'класс', 'окно'." } },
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
        es: "El Урок 2 amplía el alfabeto con seis consonantes nuevas que, sumadas a las nueve del Урок 1 (л, м, н, п, б, ф, в, т, д), dan quince consonantes. Las seis son: «к» [k], consonante oclusiva sorda, como la «c» o «k» española («как», «класс», «книга»); «г» [g], oclusiva sonora, como la «g» de «gato» («где», «газета», «друг»); «х» [x], fricativa velar sorda que NO tiene equivalente en español y se parece a la «ch» alemana de «Buch» o a la «j» fuerte castellana pero más suave («хлеб» pan, «хорошо» bien, «муха» mosca); «с» [s], fricativa sorda, como la «s» española («стол», «класс», «спасибо»); «з» [z], fricativa sonora, como la «z» inglesa de «zoo» o la «s» sonora intervocálica («завтра» mañana, «зонт» paraguas, «газета» periódico); y «р» [r], vibrante múltiple sonora, como la «rr» española de «perro» o «roca» («Россия» Rusia, «урок» lección, «друг» amigo). Las trampas principales con el latino son dos: «р» se parece a la «P» latina pero suena [r] (vibrante, no oclusiva), y «с» se parece a la «C» latina pero suena [s] (no [k] ni [θ]); «х» se parece a la «X» latina y su sonido [x] se asemeja, así que esta es la trampa menor. Estas consonantes forman dos pares nuevos de sonora/sorda (звонкие/глухие) que se suman a los del Урок 1 (б-п, в-ф, д-т): el par «г» [g] ↔ «к» [k] (sonora/sorda, mismo punto de articulación) y el par «з» [z] ↔ «с» [s]. La consonante «х» [x] no tiene pareja sonora (es siempre sorda), y «р» [r] es una sonorante (siempre sonora, como л, м, н). Como en el Урок 1, las sonoras se ensordecen a final de palabra: «друг» se pronuncia [duk] (la «г» final suena [k]). Con estas seis letras el alumno puede ya leer palabras frecuentes del Урок 2 como «кто», «что», «где», «когда», «урок», «студент», «газета».",
        en: "Lesson 2 expands the alphabet with six new consonants which, added to the nine of Lesson 1 (л, м, н, п, б, ф, в, т, д), make fifteen consonants. The six are: 'к' [k], voiceless stop consonant, like Spanish 'c' or 'k' ('как', 'класс', 'книга'); 'г' [g], voiced stop, like 'g' in 'gato' ('где', 'газета', 'друг'); 'х' [x], voiceless velar fricative that has NO equivalent in Spanish and resembles the German 'ch' of 'Buch' or a strong Spanish 'j' but softer ('хлеб' bread, 'хорошо' well, 'муха' fly); 'с' [s], voiceless fricative, like Spanish 's' ('стол', 'класс', 'спасибо'); 'з' [z], voiced fricative, like English 'z' of 'zoo' or the voiced intervocalic 's' ('завтра' tomorrow, 'зонт' umbrella, 'газета' newspaper); and 'р' [r], voiced rolled trill, like Spanish 'rr' of 'perro' or 'roca' ('Россия' Russia, 'урок' lesson, 'друг' friend). The main traps with Latin are two: 'р' looks like Latin 'P' but sounds [r] (rolled, not stop), and 'с' looks like Latin 'C' but sounds [s] (not [k] nor [θ]); 'х' looks like Latin 'X' and its sound [x] resembles it, so this is the lesser trap. These consonants form two new voiced/voiceless pairs (звонкие/глухие) added to those of Lesson 1 (б-п, в-ф, д-т): the pair 'г' [g] ↔ 'к' [k] (voiced/voiceless, same place of articulation) and the pair 'з' [z] ↔ 'с' [s]. The consonant 'х' [x] has no voiced partner (always voiceless), and 'р' [r] is a sonorant (always voiced, like л, м, н). As in Lesson 1, voiced consonants devoice at the end of a word: 'друг' is pronounced [duk] (the final 'г' sounds [k]). With these six letters the learner can already read frequent Lesson 2 words such as 'кто', 'что', 'где', 'когда', 'урок', 'студент', 'газета'.",
      },
      why: {
        es: "La mitad de estas letras ya son tuyas. La «р» rusa es tu «rr»: la vibrante múltiple de «perro» y «roca», idéntica; solo miente la forma, porque parece una «P» latina. La «с» es tu «s» de siempre. La «к» es tu «c/k» de «casa» y «kilo». La «г» es tu «g» de «gato». La «х» es casi tu «j» de «jamón»: una fricativa velar sorda, un poco más suave que la j española fuerte pero del mismo tipo. Y la «з» [z] es el sonido que tu «s» hace entre vocales en «mismo» o «desde» — una s con voz, que el ruso eleva a letra propia.\n\nLos pares sonora/sorda nuevos (г-к, з-с) son la misma máquina del Урок 1: «gato»/«cato» se oponen solo por la voz, como «бака»/«пака». Y el ensordecimiento final («друг» → [duk], la «г» final suena [k]) es la consecuencia inevitable del par: al final de palabra la voz se relaja y la sonora se vuelve sorda. El español no lo ve porque sus palabras casi nunca terminan en consonante sonora, pero la lógica es la misma que en tus pares b/p.",
        en: "Half of these letters are already yours. Russian 'р' is your 'rr': the rolled trill of 'perro' and 'roca', identical; only the shape lies, because it looks like a Latin 'P'. 'с' is your everyday 's'. 'к' is your 'c/k' of 'casa' and 'kilo'. 'г' is your 'g' of 'gato'. 'х' is almost your 'j' of 'jamón': a voiceless velar fricative, a bit softer than the strong Spanish j but of the same kind. And 'з' [z] is the sound your 's' makes between vowels in 'mismo' or 'desde' — a voiced s, which Russian promotes to its own letter.\n\nThe new voiced/voiceless pairs (г-к, з-с) are the same machine as Lesson 1: 'gato'/'cato' oppose only by voice, like 'бака'/'пака'. And final devoicing ('друг' → [duk], the final 'г' sounds [k]) is the inevitable consequence of the pair: at the end of a word voice relaxes and the voiced becomes voiceless. Spanish does not see it because its words almost never end in a voiced consonant, but the logic is the same as in your b/p pairs.",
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
          { label: { es: "г", en: "г" }, cells: ["[g] sonora", "г-к (sonoro)", "= g «gato»; друг [duk]"] },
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
        { ru: "друг [duk]", es: "amigo — la «г» final se ensordece → [duk].", en: "friend — final 'г' devoices → [duk]." },
        { ru: "хорошо [xərɐˈʂo]", es: "bien — «х»=[x], «р»=[r].", en: "well — 'х'=[x], 'р'=[r]." },
      ],
      microCheck: [
        {
          prompt: { es: "¿Qué sonido tiene «р»?", en: "What sound does 'р' have?" },
          ru: "р",
          options: ["[r] vibrante", "[p]", "[ɾ]", "(muda)"],
          answer: "[r] vibrante",
          explanation: { es: "«р» parece la «P» latina pero suena [r] vibrante (como «rr»).", en: "'р' looks like Latin 'P' but sounds rolled [r]." },
          trap: { es: "Trampa: el hispanohablante lee «р» como [p]; es [r].", en: "Trap: the Spanish speaker reads 'р' as [p]; it is [r]." },
        },
        {
          prompt: { es: "¿Qué sonido tiene «с»?", en: "What sound does 'с' have?" },
          ru: "с",
          options: ["[s]", "[k]", "[θ]", "(muda)"],
          answer: "[s]",
          explanation: { es: "«с» parece la «C» latina pero suena [s].", en: "'с' looks like Latin 'C' but sounds [s]." },
          trap: { es: "Trampa: «с» no es [k] ni [θ]; es [s].", en: "Trap: 'с' is neither [k] nor [θ]; it is [s]." },
        },
        {
          prompt: { es: "Pareja sorda de «г» (sonora).", en: "Voiceless partner of 'г' (voiced)." },
          ru: "г → ?",
          options: ["к", "х", "с", "з"],
          answer: "к",
          explanation: { es: "Par: г [g] ↔ к [k].", en: "Pair: г [g] ↔ к [k]." },
          trap: { es: "Trampa: la pareja de «г» es «к» (no «х»).", en: "Trap: the partner of 'г' is 'к' (not 'х')." },
        },
        {
          prompt: { es: "Pareja sorda de «з» (sonora).", en: "Voiceless partner of 'з' (voiced)." },
          ru: "з → ?",
          options: ["с", "к", "х", "г"],
          answer: "с",
          explanation: { es: "Par: з [z] ↔ с [s].", en: "Pair: з [z] ↔ с [s]." },
          trap: { es: "Trampa: la pareja de «з» es «с», no «к».", en: "Trap: the partner of 'з' is 'с', not 'к'." },
        },
        {
          prompt: { es: "TRAMPA: «друг» final — ¿cómo suena la «г»?", en: "TRAP: final 'друг' — how does 'г' sound?" },
          ru: "друг",
          options: ["[k] (se ensordece)", "[g] (plena)", "[x]", "(muda)"],
          answer: "[k] (se ensordece)",
          explanation: { es: "Las sonoras se ensordecen a final: «друг» [duk].", en: "Voiced consonants devoice at the end: 'друг' [duk]." },
          trap: { es: "TRAMPA: aunque se escriba «г», al final suena [k].", en: "TRAP: although written 'г', at the end it sounds [k]." },
        },
        {
          prompt: { es: "¿«х» tiene equivalente en español?", en: "Does 'х' have an equivalent in Spanish?" },
          ru: "х",
          options: ["no (fricativa velar, como «ch» alemana)", "sí, = «j»", "sí, = «k»", "sí, = «g»"],
          answer: "no (fricativa velar, como «ch» alemana)",
          explanation: { es: "«х» [x] no existe en español; se asemeja a la «ch» de «Buch» alemana.", en: "'х' [x] does not exist in Spanish; resembles German 'ch' in 'Buch'." },
          trap: { es: "Trampa: no es la «j» española exactamente; es una fricativa velar más suave.", en: "Trap: it is not exactly the Spanish 'j'; it is a softer velar fricative." },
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
          prompt: { es: "¿Qué entonación tiene «Когда урок?» (con palabra interrogativa)?", en: "Which intonation does 'Когда урок?' (with question word) have?" },
          ru: "Когда урок?",
          options: ["ИК-2 (desc. en «Когда»)", "ИК-1 (declarativa)", "ИК-3 (sí/no)", "ИК-5"],
          answer: "ИК-2 (desc. en «Когда»)",
          explanation: { es: "Pregunta con palabra interrogativa → ИК-2, desciende en «Когда».", en: "Question with question word → ИК-2, falls on 'Когда'." },
          trap: { es: "Trampa: ИК-3 es para sí/no; «Когда урок?» es ИК-2 (abierta).", en: "Trap: ИК-3 is for yes/no; 'Когда урок?' is ИК-2 (open)." },
        },
        {
          prompt: { es: "Distingue: «Это Анна?» vs «Кто это?».", en: "Distinguish: 'Это Анна?' vs 'Кто это?'." },
          ru: "Это Анна? / Кто это?",
          options: ["«Это Анна?» ИК-3 (sí/no); «Кто это?» ИК-2 (abierta)", "ambas ИК-2", "ambas ИК-3", "«Кто это?» ИК-3"],
          answer: "«Это Анна?» ИК-3 (sí/no); «Кто это?» ИК-2 (abierta)",
          explanation: { es: "Sin palabra interrogativa → ИК-3 (sí/no); con ella → ИК-2 (abierta).", en: "Without question word → ИК-3 (yes/no); with it → ИК-2 (open)." },
          trap: { es: "Trampa: el signo «?» no decide; la palabra interrogativa sí.", en: "Trap: the '?' sign does not decide; the question word does." },
        },
        {
          prompt: { es: "«Урок ___» (por la mañana).", en: "'Урок ___' (in the morning)." },
          ru: "Урок ___.",
          options: ["утром", "днём", "вечером", "ночью"],
          answer: "утром",
          explanation: { es: "утром = por la mañana; днём = día; вечером = tarde; ночью = noche.", en: "утром = morning; днём = day; вечером = evening; ночью = night." },
          trap: { es: "Trampa: «днём» es día/tarde, no mañana; mañana es «утром».", en: "Trap: 'днём' is daytime, not morning; morning is 'утром'." },
        },
        {
          prompt: { es: "Presentación FORMAL (usted): «Как ___ зовут?»", en: "FORMAL introduction (usted): 'Как ___ зовут?'" },
          ru: "Как ___ зовут?",
          options: ["вас", "тебя", "его", "её"],
          answer: "вас",
          explanation: { es: "Formal: «Как вас зовут?» (usted). Informal: «Как тебя зовут?» (tú).", en: "Formal: 'Как вас зовут?' (usted). Informal: 'Как тебя зовут?' (tú)." },
          trap: { es: "Trampa: «тебя» es tú; lo formal es «вас».", en: "Trap: 'тебя' is tú; the formal one is 'вас'." },
        },
        {
          prompt: { es: "Respuesta a «Как вас зовут?»", en: "Answer to 'Как вас зовут?'" },
          ru: "— ___ Иван.",
          options: ["Меня зовут", "Я", "Это", "Он"],
          answer: "Меня зовут",
          explanation: { es: "Respuesta fija: «Меня зовут + nombre».", en: "Fixed answer: 'Меня зовут + name'." },
          trap: { es: "Trampa: no «Я Иван» aquí (eso llega después); la presentación fija es «Меня зовут».", en: "Trap: not 'Я Иван' here (that comes later); the fixed introduction is 'Меня зовут'." },
        },
        {
          prompt: { es: "TRAMPA: ¿«Меня зовут» se conjuga por personas ya en Урок 2?", en: "TRAP: is 'Меня зовут' conjugated by persons already in Lesson 2?" },
          ru: "Меня зовут",
          options: ["no, es un bloque fijo (paradigma en Урок 5)", "sí, todas las personas", "sí, presente de звать", "sí, pero solo yo"],
          answer: "no, es un bloque fijo (paradigma en Урок 5)",
          explanation: { es: "En Урок 2 se usa como bloque fijo; el paradigma completo llega en Урок 5.", en: "In Lesson 2 it is used as a fixed block; the full paradigm arrives in Lesson 5." },
          trap: { es: "TRAMPA: no intentes conjugarlo aún; úsalo como bloque fijo «Меня зовут + nombre».", en: "TRAP: do not try to conjugate it yet; use it as the fixed block 'Меня зовут + name'." },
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
        es: "El Урок 2 es la lección clave del género del sustantivo y se articula en cuatro piezas. La primera es el РОД существительных: el ruso tiene tres génerros gramaticales — masculino (м), femenino (ж) y neutro (с) — que se reconocen por la terminación del nominativo singular con una regla muy fiable: consonante o -й → м (стол, Иван, студент, музей, урок); -а o -я → ж (книга, Анна, мама, студентка, семья); -о, -е o -мя → с (окно, слово, море, время). El género no es ornamental: decide el pronombre (он/она/оно) y toda la concordancia de adjetivos y pasado verbal, de modo que saberlo es la base de toda la gramática rusa. Hay dos salvedades que conviene fijar desde el Урок 2: los sustantivos de varón en -а/-я son masculinos por sexo y no por terminación (папа, дядя, мужчина → он), y los sustantivos en -ь (signo blando) son ambiguos y se aprenden por sustantivo (день м, мать ж; словарь м, ночь ж). Esta regla de terminación cubre la mayoría de los casos y permite al alumno acertar género —y pronombre— sin memorizar sustantivo por sustantivo, lo que es decisivo porque el género domina la morfología rusa.",
        en: "Lesson 2 is the key lesson on noun gender and is articulated in four pieces. The first is РОД существительных: Russian has three grammatical genders — masculine (m), feminine (f) and neuter (n) — recognized by the nominative singular ending with a very reliable rule: consonant or -й → m (стол, Иван, студент, музей, урок); -а or -я → f (книга, Анна, мама, студентка, семья); -о, -е or -мя → n (окно, слово, море, время). Gender is not ornamental: it decides the pronoun (он/она/оно) and all agreement of adjectives and the past verb, so knowing it is the basis of all Russian grammar. There are two caveats worth fixing from Lesson 2: male nouns in -а/-я are masculine by sex and not by ending (папа, дядя, мужчина → он), and nouns in -ь (soft sign) are ambiguous and learned per noun (день m, мать f; словарь m, ночь f). This ending rule covers most cases and lets the learner get gender —and pronoun— right without memorizing noun by noun, which is decisive because gender dominates Russian morphology.",
      },
      {
        es: "La segunda pieza es la oposición ОДУШЕВЛ./НЕОДУШЕВЛ. y la pregunta «Кто это?»: los sustantivos animados —personas y animales— se preguntan con «Кто?» (¿quién?), y los inanimados —cosas, objetos, conceptos— con «Что?» (¿qué?). Una particularidad del ruso frente al español es que TODOS los animales son gramaticalmente animados: «собака» (perro), «кошка» (gato) se preguntan con «Кто?», no «Что?», porque la frontera rusa es «vivo/no vivo», no «persona/cosa». La pieza «Это» invariable del Урок 1 encaja en la respuesta de ambos: «Кто это? — Это студент» (animado) y «Что это? — Это книга» (inanimado), lo que muestra la coherencia del sistema: la pregunta cambia según la animacidad, pero la respuesta es siempre «Это + sustantivo». La tercera pieza es la entonación ИК-2: la pregunta CON palabra interrogativa (Кто? Что? Где? Когда? Как?) desciende en la sílaba tónica de la palabra interrogativa, y se opone funcionalmente a ИК-1 (declarativa: «Это Иван.») e ИК-3 (pregunta sí/no: «Это Анна?»). Esta distinción es gramatical: ИК-2 pide información abierta (espera «Это студент»), ИК-3 pide confirmación (espera «Да/Нет»); la presencia de la palabra interrogativa, no del signo «?», decide la entonación.",
        en: "The second piece is the ОДУШЕВЛ./НЕОДУШЕВЛ. opposition and the question 'Кто это?': animate nouns —people and animals— are asked with 'Кто?' (who), and inanimates —things, objects, concepts— with 'Что?' (what). A particularity of Russian versus Spanish is that ALL animals are grammatically animate: 'собака' (dog), 'кошка' (cat) are asked with 'Кто?', not 'Что?', because the Russian boundary is 'living/non-living', not 'person/thing'. The invariable 'Это' piece from Lesson 1 fits the answer of both: 'Кто это? — Это студент' (animate) and 'Что это? — Это книга' (inanimate), showing the system's coherence: the question changes by animacy, but the answer is always 'Это + noun'. The third piece is the ИК-2 intonation: the question WITH a question word (Кто? Что? Где? Когда? Как?) falls on the stressed syllable of the question word, and is functionally opposed to ИК-1 (declarative: 'Это Иван.') and ИК-3 (yes/no question: 'Это Анна?'). This distinction is grammatical: ИК-2 asks for open information (expects 'Это студент'), ИК-3 asks for confirmation (expects 'Да/Нет'); the presence of the question word, not the '?' sign, decides the intonation.",
      },
      {
        es: "La cuarta pieza completa el alfabeto y la pragmática social. El Урок 2 añade seis consonantes nuevas —к [k], г [g], х [x] (fricativa velar sorda, sin equivalente español), с [s], з [z], р [r] (vibrante múltiple, como «rr»)— que, sumadas a las nueve del Урок 1, dan quince consonantes y permiten leer las palabras clave de la lección: «кто», «что», «где», «когда», «урок», «студент», «газета», «друг». Las trampas principales son «р» (parece la «P» latina pero suena [r]) y «с» (parece la «C» pero suena [s]); los pares sonora/sorda nuevos son г-к y з-с, y como en el Урок 1 las sonoras se ensordecen a final de palabra («друг» [duk]). Junto a la gramática, el Урок 2 trabaja la pregunta temporal «Когда урок?» con sus respuestas por adverbios de tiempo (утром por la mañana, днём por el día, вечером por la tarde, ночью por la noche) y la presentación formal «Как вас зовут? — Меня зовут + nombre» (frente a la informal «Как тебя зовут?»), una construcción fija cuyo paradigma completo llega en el Урок 5 pero que se usa como bloque desde ahora para poder presentarse. Con estas cuatro piezas —género por terminación, animacidad con Кто/Что, ИК-2 frente a ИК-1/ИК-3, y las seis consonantes más la presentación— el alumno pasa del «Это Иван» del Урок 1 a mini-diálogos completos: preguntar quién es, qué es, cuándo es la clase y cómo se llama alguien, identificando además por sustantivo («Это студент») y no solo por nombre.",
        en: "The fourth piece completes the alphabet and social pragmatics. Lesson 2 adds six new consonants —к [k], г [g], х [x] (voiceless velar fricative, no Spanish equivalent), с [s], з [z], р [r] (rolled trill, like 'rr')— which, added to the nine of Lesson 1, make fifteen consonants and allow reading the lesson's key words: 'кто', 'что', 'где', 'когда', 'урок', 'студент', 'газета', 'друг'. The main traps are 'р' (looks like Latin 'P' but sounds [r]) and 'с' (looks like 'C' but sounds [s]); the new voiced/voiceless pairs are г-к and з-с, and as in Lesson 1 voiced consonants devoice at the end of a word ('друг' [duk]). Alongside grammar, Lesson 2 works the temporal question 'Когда урок?' with its answers by time adverbs (утром in the morning, днём in the daytime, вечером in the evening, ночью at night) and the formal introduction 'Как вас зовут? — Меня зовут + name' (versus the informal 'Как тебя зовут?'), a fixed construction whose full paradigm arrives in Lesson 5 but is used as a block from now to be able to introduce oneself. With these four pieces —gender by ending, animacy with Кто/Что, ИК-2 versus ИК-1/ИК-3, and the six consonants plus introduction— the learner moves from Lesson 1's 'Это Иван' to complete mini-dialogues: asking who is this, what is this, when is the class and what is someone's name, identifying moreover by noun ('Это студент') and not only by name.",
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
        title: { es: "Род существительных: m/f/n por terminación", en: "Noun gender: m/f/n by ending" },
        desc: { es: "Determina el género por la terminación del nominativo singular (cons/-й→м, -а/-я→ж, -о/-е/-мя→с) y el pronombre он/она/оно.", en: "Determine gender by the nominative singular ending (cons/-й→m, -а/-я→f, -о/-е/-мя→n) and the pronoun он/она/оно." },
        items: [
          {
            kind: "choice",
            id: "l2-g1",
            context: { es: "¿Género de «книга» (-а)?", en: "Gender of 'книга' (-а)?" },
            sentenceRu: "книга",
            sentence: { es: "Libro.", en: "Book." },
            options: ["ж → она", "м → он", "с → оно", "-ь ambiguo"],
            answer: "ж → она",
            explanation: { es: "-а → femenino → она.", en: "-а → feminine → она." },
          },
          {
            kind: "fill",
            id: "l2-g2",
            ruTemplate: "окно (-о) → ___ (neutro)",
            answer: "оно",
            hint: { es: "-о → neutro → оно.", en: "-о → neuter → оно." },
            options: ["оно", "он", "она", "они"],
          },
          {
            kind: "error",
            id: "l2-g3",
            sentenceRu: "папа — она.",
            errorWord: "она",
            fixWord: "он",
            explanation: { es: "«папа» es varón en -а: masculino por sexo → он (excepción).", en: "'папа' is a male in -а: masculine by sex → он (exception)." },
          },
          {
            kind: "translate",
            id: "l2-g4",
            es: "¿Género de «урок»? (responde: м/ж/с)",
            answer: "м",
            accept: ["м", "m", "мужской"],
            hint: { es: "Consonante final → masculino.", en: "Final consonant → masculine." },
          },
          {
            kind: "match",
            id: "l2-g5",
            adjRu: "море",
            nounRu: "оно",
            gender: "n",
            gloss: { es: "«море» (-е) → neutro → оно", en: "'море' (-е) → neuter → оно" },
          },
          {
            kind: "qa",
            id: "l2-g6",
            qRu: "Какой род у слова «семья»?",
            aRu: "Женский род. «Семья — она».",
            qGloss: { es: "¿Qué género tiene «семья»?", en: "What gender does 'семья' have?" },
            aGloss: { es: "Femenino. «семья → она».", en: "Feminine. 'семья → она'." },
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
            context: { es: "Pregunta para «Анна» (persona).", en: "Question for 'Анна' (person)." },
            sentenceRu: "___ это? — Это Анна.",
            sentence: { es: "¿___ es? — Es Ana.", en: "___ is this? — Anna." },
            options: ["Кто", "Что", "Где", "Когда"],
            answer: "Кто",
            explanation: { es: "Persona → animado → Кто?.", en: "Person → animate → Кто?." },
          },
          {
            kind: "fill",
            id: "l2-a2",
            ruTemplate: "книга (cosa) → ___ это?",
            answer: "Что",
            hint: { es: "Cosa → inanimado → Что?.", en: "Thing → inanimate → Что?." },
            options: ["Что", "Кто", "Где", "Когда"],
          },
          {
            kind: "error",
            id: "l2-a3",
            sentenceRu: "Что это? — Это собака.",
            errorWord: "Что",
            fixWord: "Кто",
            explanation: { es: "«собака» (perro) es animado en ruso → Кто?, no Что?.", en: "'собака' (dog) is animate in Russian → Кто?, not Что?." },
          },
          {
            kind: "translate",
            id: "l2-a4",
            es: "¿Quién es? — Es un estudiante. (animado)",
            answer: "Кто это? — Это студент.",
            accept: ["Кто это? — Это студент.", "Кто это? - Это студент.", "Кто это? Это студент."],
            hint: { es: "Persona → Кто?; respuesta «Это + sustantivo».", en: "Person → Кто?; answer 'Это + noun'." },
          },
          {
            kind: "match",
            id: "l2-a5",
            adjRu: "стол",
            nounRu: "Что?",
            gender: "m",
            gloss: { es: "«стол» (cosa) → inanimado → Что?", en: "'стол' (thing) → inanimate → Что?" },
          },
          {
            kind: "qa",
            id: "l2-a6",
            qRu: "«собака» — Кто это или Что это?",
            aRu: "Кто это. В русском все животные одушевлённые.",
            qGloss: { es: "«собака» — ¿quién o qué?", en: "'собака' — who or what?" },
            aGloss: { es: "Quién. En ruso todos los animales son animados.", en: "Who. In Russian all animals are animate." },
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
            options: ["ИК-2 (desc. en interrog.)", "ИК-1 (declarativa)", "ИК-3 (sí/no)", "ИК-5"],
            answer: "ИК-2 (desc. en interrog.)",
            explanation: { es: "Pregunta con palabra interrogativa → ИК-2.", en: "Question with question word → ИК-2." },
          },
          {
            kind: "fill",
            id: "l2-w2",
            ruTemplate: "Кто это? — ___ студент. (respuesta por sustantivo)",
            answer: "Это",
            hint: { es: "Respuesta: «Это + sustantivo».", en: "Answer: 'Это + noun'." },
            options: ["Это", "Он", "Студент", "Это он"],
          },
          {
            kind: "error",
            id: "l2-w3",
            sentenceRu: "Кто это? — Это не Анна, это не Ольга.",
            errorWord: "не",
            fixWord: "(quitar el segundo «не»)",
            explanation: { es: "Solo el primer «не» niega; «это Ольга» es afirmativo: «Это не Анна, это Ольга».", en: "Only the first 'не' negates; 'это Ольга' is affirmative: 'Это не Анна, это Ольга'." },
          },
          {
            kind: "translate",
            id: "l2-w4",
            es: "¿Quién es? — Es Ana. Es estudiante.",
            answer: "Кто это? — Это Анна. Она студентка.",
            accept: ["Кто это? — Это Анна. Она студентка.", "Кто это? - Это Анна. Она студентка.", "Кто это? Это Анна. Она студентка."],
            hint: { es: "Кто это? (ИК-2) + Это Анна + она (fem) + студентка (fem).", en: "Кто это? (ИК-2) + Это Анна + она (f) + студентка (f)." },
          },
          {
            kind: "match",
            id: "l2-w5",
            adjRu: "Кто это?",
            nounRu: "ИК-2",
            gender: "m",
            gloss: { es: "pregunta abierta con palabra interrogativa → ИК-2", en: "open question with question word → ИК-2" },
          },
          {
            kind: "qa",
            id: "l2-w6",
            qRu: "Это Анна? (ИК-3)",
            aRu: "Да, это Анна. / Нет, это не Анна, это Ольга.",
            qGloss: { es: "¿Es Ana? (sí/no)", en: "Is that Anna? (yes/no)" },
            aGloss: { es: "Sí, es Ana. / No, no es Ana, es Olga.", en: "Yes, that is Anna. / No, that is not Anna, that is Olga." },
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
            options: ["[r] vibrante", "[p]", "[ɾ]", "(muda)"],
            answer: "[r] vibrante",
            explanation: { es: "«р» parece la «P» latina pero suena [r].", en: "'р' looks like Latin 'P' but sounds [r]." },
          },
          {
            kind: "fill",
            id: "l2-c2",
            ruTemplate: "Sonido de «с» (parece C latina): ___",
            answer: "[s]",
            hint: { es: "«с» suena [s], no [k] ni [θ].", en: "'с' sounds [s], not [k] nor [θ]." },
            options: ["[s]", "[k]", "[θ]", "(muda)"],
          },
          {
            kind: "error",
            id: "l2-c3",
            sentenceRu: "друг se lee [drug].",
            errorWord: "[drug]",
            fixWord: "[duk]",
            explanation: { es: "La «г» final se ensordece → [k]: друг [duk].", en: "Final 'г' devoices → [k]: друг [duk]." },
          },
          {
            kind: "translate",
            id: "l2-c4",
            es: "Pareja sorda de «г» (responde la letra).",
            answer: "к",
            accept: ["к", "k"],
            hint: { es: "Par sonora/sorda: г [g] ↔ к [k].", en: "Voiced/voiceless pair: г [g] ↔ к [k]." },
          },
          {
            kind: "match",
            id: "l2-c5",
            adjRu: "з",
            nounRu: "с",
            gender: "m",
            gloss: { es: "par sonora/sorda: з [z] ↔ с [s]", en: "voiced/voiceless pair: з [z] ↔ с [s]" },
          },
          {
            kind: "qa",
            id: "l2-c6",
            qRu: "Как читается «урок»?",
            aRu: "У-рок, [uˈrok].",
            qGloss: { es: "¿Cómo se lee «урок»?", en: "How is 'урок' read?" },
            aGloss: { es: "У-рок, [uˈrok] (р=[r], acento en 2.ª).", en: "У-рок, [uˈrok] (р=[r], stress on 2nd)." },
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
            options: ["ИК-2 (desc. en «Когда»)", "ИК-1 (declarativa)", "ИК-3 (sí/no)", "ИК-5"],
            answer: "ИК-2 (desc. en «Когда»)",
            explanation: { es: "Pregunta con palabra interrogativa → ИК-2.", en: "Question with question word → ИК-2." },
          },
          {
            kind: "fill",
            id: "l2-i2",
            ruTemplate: "Урок ___ (por la mañana).",
            answer: "утром",
            hint: { es: "утром = por la mañana.", en: "утром = in the morning." },
            options: ["утром", "днём", "вечером", "ночью"],
          },
          {
            kind: "error",
            id: "l2-i3",
            sentenceRu: "Это Анна? — Урок утром.",
            errorWord: "Это Анна?",
            fixWord: "Когда урок?",
            explanation: { es: "La respuesta «Урок утром» responde a «Когда урок?» (ИК-2), no a «Это Анна?» (ИК-3, sí/no).", en: "The answer 'Урок утром' answers 'Когда урок?' (ИК-2), not 'Это Анна?' (ИК-3, yes/no)." },
          },
          {
            kind: "translate",
            id: "l2-i4",
            es: "¿Cómo se llama usted? — Me llamo Iván. (formal)",
            answer: "Как вас зовут? — Меня зовут Иван.",
            accept: ["Как вас зовут? — Меня зовут Иван.", "Как вас зовут? - Меня зовут Иван.", "Как вас зовут? Меня зовут Иван."],
            hint: { es: "Как вас зовут? (ИК-2, formal) + Меня зовут + nombre.", en: "Как вас зовут? (ИК-2, formal) + Меня зовут + name." },
          },
          {
            kind: "match",
            id: "l2-i5",
            adjRu: "Когда",
            nounRu: "утром",
            gender: "m",
            gloss: { es: "«Когда?» (cuándo) + adverbio «утром» (mañana)", en: "'Когда?' (when) + adverb 'утром' (morning)" },
          },
          {
            kind: "qa",
            id: "l2-i6",
            qRu: "Когда урок?",
            aRu: "Урок утром. (или: днём / вечером / ночью)",
            qGloss: { es: "¿Cuándo es la clase?", en: "When is the class?" },
            aGloss: { es: "Por la mañana. (o: por el día / por la tarde / por la noche)", en: "In the morning. (or: daytime / evening / night)" },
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
            context: { es: "«папа» (-а) — ¿género y pronombre?", en: "'папа' (-а) — gender and pronoun?" },
            sentenceRu: "папа",
            sentence: { es: "Papá.", en: "Dad." },
            options: ["м → он (excepción, varón)", "ж → она", "с → оно", "-ь ambiguo"],
            answer: "м → он (excepción, varón)",
            explanation: { es: "Sustantivo de varón en -а: el sexo prevalece → м → он.", en: "Male noun in -а: sex prevails → m → он." },
          },
          {
            kind: "fill",
            id: "l2-m2",
            ruTemplate: "«собака» (perro) → ___ это? (animado)",
            answer: "Кто",
            hint: { es: "Todos los animales son animados en ruso → Кто?.", en: "All animals are animate in Russian → Кто?." },
            options: ["Кто", "Что", "Где", "Когда"],
          },
          {
            kind: "error",
            id: "l2-m3",
            sentenceRu: "Кто это? — Это студентка. Он студент.",
            errorWord: "Он",
            fixWord: "Она",
            explanation: { es: "«студентка» es femenino → она (no он).", en: "'студентка' is feminine → она (not он)." },
          },
          {
            kind: "translate",
            id: "l2-m4",
            es: "¿Cuándo es la clase? — Por la mañana. ¿Quién es? — Es un estudiante.",
            answer: "Когда урок? — Урок утром. Кто это? — Это студент.",
            accept: ["Когда урок? — Урок утром. Кто это? — Это студент.", "Когда урок? - Урок утром. Кто это? - Это студент.", "Когда урок? Урок утром. Кто это? Это студент."],
            hint: { es: "ИК-2 (Когда) + adverbio + ИК-2 (Кто) + Это + sustantivo.", en: "ИК-2 (Когда) + adverb + ИК-2 (Кто) + Это + noun." },
          },
          {
            kind: "match",
            id: "l2-m5",
            adjRu: "хорошо",
            nounRu: "[xərɐˈʂo]",
            gender: "m",
            gloss: { es: "«хорошо» se lee con «х»=[x], «р»=[r]", en: "'хорошо' read with 'х'=[x], 'р'=[r]" },
          },
          {
            kind: "qa",
            id: "l2-m6",
            qRu: "Здравствуйте! Как вас зовут? Кто это?",
            aRu: "Здравствуйте! Меня зовут Анна. Это студент.",
            qGloss: { es: "¡Hola! ¿Cómo se llama? ¿Quién es?", en: "Hello! What is your name? Who is this?" },
            aGloss: { es: "¡Hola! Me llamo Ana. Es un estudiante.", en: "Hello! My name is Anna. This is a student." },
          },
        ],
      },
    ],
  },

  // ---------- 5. TEST DEL УРОК ----------
  lessonTest: {
    title: { es: "Test — Урок 2: род (m/f/n), одушевл./Кто-Что, ИК-2 y consonantes к,г,х,с,з,р", en: "Test — Lesson 2: gender (m/f/n), animate/Кто-Что, ИК-2 and consonants к,г,х,с,з,р" },
    desc: {
      es: "35 preguntas de respuesta libre, ordenadas de fácil a difícil. Al final recibes un diagnóstico con las áreas a reforzar.",
      en: "35 free-answer questions, ordered easy to hard. At the end you get a diagnosis with the areas to reinforce.",
    },
    questions: [
      // --- FÁCIL (1-12): identificación aislada ---
      { id: "l2-q1", difficulty: "easy", category: "gender", prompt: { es: "¿Género de «книга» (-а)? (responde: м/ж/с)", en: "Gender of 'книга' (-а)? (answer: m/f/n)" }, answer: "ж", trap: { es: "-а → femenino; «libro» es m en español pero «книга» → ж.", en: "-а → feminine; 'libro' is m in Spanish but 'книга' → f." } },
      { id: "l2-q2", difficulty: "easy", category: "gender", prompt: { es: "¿Género de «стол» (consonante)? (м/ж/с)", en: "Gender of 'стол' (consonant)? (m/f/n)" }, answer: "м", trap: { es: "Consonante final → masculino.", en: "Final consonant → masculine." } },
      { id: "l2-q3", difficulty: "easy", category: "gender", prompt: { es: "¿Género de «окно» (-о)? (м/ж/с)", en: "Gender of 'окно' (-о)? (m/f/n)" }, answer: "с", trap: { es: "-о → neutro; el neutro existe en ruso para cosas.", en: "-о → neuter; neuter exists in Russian for things." } },
      { id: "l2-q4", difficulty: "easy", category: "gender", prompt: { es: "Pronombre 3.ª para «Анна» (fem).", en: "3rd-person pronoun for 'Анна' (f)." }, answer: "она", trap: { es: "«Анна» → ж → она.", en: "'Анна' → f → она." } },
      { id: "l2-q5", difficulty: "easy", category: "gender", prompt: { es: "TRAMPA: «папа» (-а) — ¿género? (м/ж/с)", en: "TRAP: 'папа' (-а) — gender? (m/f/n)" }, answer: "м", trap: { es: "Sustantivo de varón en -а: el sexo prevalece → м (excepción).", en: "Male noun in -а: sex prevails → m (exception)." } },
      { id: "l2-q6", difficulty: "easy", category: "animacy", prompt: { es: "Pregunta correcta para «Анна» (persona): ¿Кто? o Что?", en: "Correct question for 'Анна' (person): Кто? or Что?" }, answer: "Кто", trap: { es: "Persona → animado → Кто?.", en: "Person → animate → Кто?." } },
      { id: "l2-q7", difficulty: "easy", category: "animacy", prompt: { es: "Pregunta correcta para «книга» (cosa): ¿Кто? o Что?", en: "Correct question for 'книга' (thing): Кто? or Что?" }, answer: "Что", trap: { es: "Cosa → inanimado → Что?.", en: "Thing → inanimate → Что?." } },
      { id: "l2-q8", difficulty: "easy", category: "alphabet", prompt: { es: "¿Qué sonido tiene «р»?", en: "What sound does 'р' have?" }, answer: "[r]", trap: { es: "«р» parece la «P» latina pero suena [r] vibrante.", en: "'р' looks like Latin 'P' but sounds rolled [r]." } },
      { id: "l2-q9", difficulty: "easy", category: "alphabet", prompt: { es: "¿Qué sonido tiene «с»?", en: "What sound does 'с' have?" }, answer: "[s]", trap: { es: "«с» parece la «C» latina pero suena [s], no [k] ni [θ].", en: "'с' looks like Latin 'C' but sounds [s], not [k] nor [θ]." } },
      { id: "l2-q10", difficulty: "easy", category: "alphabet", prompt: { es: "¿Qué entonación tiene «Кто это?» (con palabra interrogativa)?", en: "Which intonation does 'Кто это?' (with question word) have?" }, answer: "ИК-2", trap: { es: "Pregunta con palabra interrogativa → ИК-2 (descendente en «Кто»).", en: "Question with question word → ИК-2 (falling on 'Кто')." } },
      { id: "l2-q11", difficulty: "easy", category: "greeting", prompt: { es: "Saludo FORMAL (usted).", en: "FORMAL greeting (usted)." }, answer: "Здравствуйте", trap: { es: "Formal: Здравствуйте (la «в» muda).", en: "Formal: Здравствуйте (silent 'в')." } },
      { id: "l2-q12", difficulty: "easy", category: "greeting", prompt: { es: "Pregunta de presentación FORMAL: «Как ___ зовут?» (usted).", en: "FORMAL introduction question: 'Как ___ зовут?' (usted)." }, answer: "вас", trap: { es: "Formal: вас (usted); informal: тебя (tú).", en: "Formal: вас (usted); informal: тебя (tú)." } },
      // --- MEDIO (13-26): completar / traducir corto ---
      { id: "l2-q13", difficulty: "medium", category: "gender", prompt: { es: "¿Género de «студентка» (-а)? (м/ж/с)", en: "Gender of 'студентка' (-а)? (m/f/n)" }, answer: "ж", trap: { es: "-а → ж; estudiante mujer → она.", en: "-а → f; female student → она." } },
      { id: "l2-q14", difficulty: "medium", category: "gender", prompt: { es: "¿Género de «музей» (-й)? (м/ж/с)", en: "Gender of 'музей' (-й)? (m/f/n)" }, answer: "м", trap: { es: "-й → masculino → он.", en: "-й → masculine → он." } },
      { id: "l2-q15", difficulty: "medium", category: "gender", prompt: { es: "¿Género de «время» (-мя)? (м/ж/с)", en: "Gender of 'время' (-мя)? (m/f/n)" }, answer: "с", trap: { es: "-мя → neutro (los 10 sustantivos en -мя son neutros) → оно.", en: "-мя → neuter (the 10 -мя nouns are neuter) → оно." } },
      { id: "l2-q16", difficulty: "medium", category: "gender", prompt: { es: "Pronombre 3.ª para «книга» (libro, fem. gramatical).", en: "3rd-person pronoun for 'книга' (book, grammatically f)." }, answer: "она", trap: { es: "El pronombre mira el género GRAMATICAL: «книга» (f) → она.", en: "The pronoun looks at GRAMMATICAL gender: 'книга' (f) → она." } },
      { id: "l2-q17", difficulty: "medium", category: "animacy", prompt: { es: "TRAMPA: «собака» (perro) — ¿Кто? o Что?", en: "TRAP: 'собака' (dog) — Кто? or Что?" }, answer: "Кто", trap: { es: "En ruso TODOS los animales son animados → Кто?.", en: "In Russian ALL animals are animate → Кто?." } },
      { id: "l2-q18", difficulty: "medium", category: "animacy", prompt: { es: "Pregunta correcta para «стол» (cosa): ¿Кто? o Что?", en: "Correct question for 'стол' (thing): Кто? or Что?" }, answer: "Что", trap: { es: "Cosa → inanimado → Что?.", en: "Thing → inanimate → Что?." } },
      { id: "l2-q19", difficulty: "medium", category: "alphabet", prompt: { es: "Pareja sorda de «г» (sonora).", en: "Voiceless partner of 'г' (voiced)." }, answer: "к", trap: { es: "Par: г [g] ↔ к [k].", en: "Pair: г [g] ↔ к [k]." } },
      { id: "l2-q20", difficulty: "medium", category: "alphabet", prompt: { es: "Pareja sorda de «з» (sonora).", en: "Voiceless partner of 'з' (voiced)." }, answer: "с", trap: { es: "Par: з [z] ↔ с [s].", en: "Pair: з [z] ↔ с [s]." } },
      { id: "l2-q21", difficulty: "medium", category: "alphabet", prompt: { es: "¿«х» tiene equivalente en español?", en: "Does 'х' have an equivalent in Spanish?" }, answer: "no", trap: { es: "«х» [x] no existe en español; se asemeja a la «ch» alemana de «Buch».", en: "'х' [x] does not exist in Spanish; resembles German 'ch' in 'Buch'." } },
      { id: "l2-q22", difficulty: "medium", category: "alphabet", prompt: { es: "Distingue: «Это Анна?» es ИК-___; «Кто это?» es ИК-___. (escribe: 3, 2)", en: "Distinguish: 'Это Анна?' is ИК-___; 'Кто это?' is ИК-___. (write: 3, 2)" }, answer: "3, 2", trap: { es: "Sí/no (sin palabra interrog.) → ИК-3; con palabra interrog. → ИК-2.", en: "Yes/no (no question word) → ИК-3; with question word → ИК-2." } },
      { id: "l2-q23", difficulty: "medium", category: "eto", prompt: { es: "Traduce: «Es un estudiante.» (Esto + sustantivo).", en: "Translate: 'This is a student.' (Это + noun)." }, answer: "Это студент.", accept: ["Это студент.", "Это студент"], trap: { es: "«Это + sustantivo» (invariable, sin verbo).", en: "'Это + noun' (invariable, no verb)." } },
      { id: "l2-q24", difficulty: "medium", category: "eto", prompt: { es: "Traduce: «¿Quién es? — Es médico.»", en: "Translate: 'Who is this? — This is a doctor.'" }, answer: "Кто это? — Это врач.", accept: ["Кто это? — Это врач.", "Кто это? - Это врач.", "Кто это? Это врач."], trap: { es: "Кто это? (ИК-2) + Это + sustantivo (врач).", en: "Кто это? (ИК-2) + Это + noun (врач)." } },
      { id: "l2-q25", difficulty: "medium", category: "alphabet", prompt: { es: "Completa: «Урок ___» (por la mañana).", en: "Fill in: 'Урок ___' (in the morning)." }, answer: "утром", trap: { es: "утром = por la mañana; днём = día, вечером = tarde, ночью = noche.", en: "утром = morning; днём = day, вечером = evening, ночью = night." } },
      { id: "l2-q26", difficulty: "medium", category: "greeting", prompt: { es: "Pregunta de presentación INFORMAL: «Как ___ зовут?» (tú).", en: "INFORMAL introduction question: 'Как ___ зовут?' (tú)." }, answer: "тебя", trap: { es: "Informal: тебя (tú); formal: вас (usted).", en: "Informal: тебя (tú); formal: вас (usted)." } },
      // --- DIFÍCIL (27-35): frases multi-pieza / mini-diálogo ---
      { id: "l2-q27", difficulty: "hard", category: "gender", prompt: { es: "TRAMPA: «день» (-ь) — ¿м o ж? (los en -ь son ambiguos).", en: "TRAP: 'день' (-ь) — m or f? (-ь nouns are ambiguous)." }, answer: "м", trap: { es: "«день» (día) es masculino; los -ь se aprenden por sustantivo (день м, мать ж).", en: "'день' (day) is masculine; -ь nouns are learned per noun (день m, мать f)." } },
      { id: "l2-q28", difficulty: "hard", category: "eto", prompt: { es: "Traduce: «¿Quién es? — Es Ana. Es estudiante.»", en: "Translate: 'Who is this? — This is Anna. She is a student.'" }, answer: "Кто это? — Это Анна. Она студентка.", accept: ["Кто это? — Это Анна. Она студентка.", "Кто это? - Это Анна. Она студентка.", "Кто это? Это Анна. Она студентка."], trap: { es: "Кто это? (ИК-2) + Это Анна + она (fem) + студентка (fem).", en: "Кто это? (ИК-2) + Это Анна + она (f) + студентка (f)." } },
      { id: "l2-q29", difficulty: "hard", category: "eto", prompt: { es: "Traduce el mini-diálogo: «—¿Quién es? —Es un estudiante. ¿Y es Ana? —No, no es Ana, es Olga.»", en: "Translate the mini-dialogue: '—Who is this? —A student. Is that Anna? —No, this is not Anna, this is Olga.'" }, answer: "—Кто это? — Это студент. Это Анна? — Нет, это не Анна, это Ольга.", accept: ["—Кто это? — Это студент. Это Анна? — Нет, это не Анна, это Ольга.", "Кто это? Это студент. Это Анна? Нет, это не Анна, это Ольга."], trap: { es: "Кто это? (ИК-2) + Это студент + Это Анна? (ИК-3) + Это не Анна, это Ольга (negación).", en: "Кто это? (ИК-2) + Это студент + Это Анна? (ИК-3) + Это не Анна, это Ольга (negation)." } },
      { id: "l2-q30", difficulty: "hard", category: "alphabet", prompt: { es: "Traduce: «¿Cuándo es la clase? — Por la mañana.»", en: "Translate: 'When is the class? — In the morning.'" }, answer: "Когда урок? — Урок утром.", accept: ["Когда урок? — Урок утром.", "Когда урок? - Урок утром.", "Когда урок? Урок утром."], trap: { es: "Когда (ИК-2) + урок + Урок утром (adverbio).", en: "Когда (ИК-2) + урок + Урок утром (adverb)." } },
      { id: "l2-q31", difficulty: "hard", category: "animacy", prompt: { es: "Corrige y reescribe: «Что это? — собака.»", en: "Correct and rewrite: 'Что это? — собака.'" }, answer: "Кто это? — Это собака.", accept: ["Кто это? — Это собака.", "Кто это? - Это собака.", "Кто это? Это собака."], trap: { es: "«собака» es animado → Кто? (no Что); la respuesta reutiliza «Это».", en: "'собака' is animate → Кто? (not Что); the answer reuses 'Это'." } },
      { id: "l2-q32", difficulty: "hard", category: "alphabet", prompt: { es: "Transcribe cómo se lee «друг» (la «г» final).", en: "Transcribe how 'друг' is read (final 'г')." }, answer: "[duk]", trap: { es: "La «г» final se ensordece → [k]: друг [duk].", en: "Final 'г' devoices → [k]: друг [duk]." } },
      { id: "l2-q33", difficulty: "hard", category: "animacy", prompt: { es: "«окно» — género (м/ж/с) y pregunta (Кто/Что). Escribe: с, Что", en: "'окно' — gender (m/f/n) and question (Кто/Что). Write: n, Что" }, answer: "с, Что", trap: { es: "«окно» (-о) → neutro → оно; pero es inanimado → Что? (no Кто).", en: "'окно' (-о) → neuter → оно; but it is inanimate → Что? (not Кто)." } },
      { id: "l2-q34", difficulty: "hard", category: "order", prompt: { es: "Ordena las palabras y escribe la frase:", en: "Order the words and write the sentence:" }, answer: "Кто это? — Это Анна.", accept: ["Кто это? — Это Анна.", "Кто это? - Это Анна.", "Кто это? Это Анна."], words: ["Кто", "это?", "—", "Это", "Анна."], trap: { es: "Pregunta (Кто это?) + respuesta (Это Анна).", en: "Question (Кто это?) + answer (Это Анна)." } },
      { id: "l2-q35", difficulty: "hard", category: "eto", prompt: { es: "Traduce el mini-diálogo completo: «—¡Hola! ¿Cómo se llama? —Me llamo Iván. ¿Quién es? —Es un estudiante. ¿Cuándo es la clase? —Por la mañana.»", en: "Translate the full mini-dialogue: '—Hello! What is your name? —My name is Ivan. Who is this? —A student. When is the class? —In the morning.'" }, answer: "—Здравствуйте! Как вас зовут? — Меня зовут Иван. Кто это? — Это студент. Когда урок? — Урок утром.", accept: ["—Здравствуйте! Как вас зовут? — Меня зовут Иван. Кто это? — Это студент. Когда урок? — Урок утром.", "Здравствуйте! Как вас зовут? Меня зовут Иван. Кто это? Это студент. Когда урок? Урок утром."], trap: { es: "Saludo + Как вас зовут? (ИК-2) + Меня зовут + Кто это? (ИК-2) + Это студент + Когда урок? (ИК-2) + Урок утром.", en: "Greeting + Как вас зовут? (ИК-2) + Меня зовут + Кто это? (ИК-2) + Это студент + Когда урок? (ИК-2) + Урок утром." } },
    ],
  },
};
