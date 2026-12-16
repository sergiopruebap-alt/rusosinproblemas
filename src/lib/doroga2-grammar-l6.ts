import type { DorogaModule } from "./doroga1-grammar";

// ============================================================
//  FASE I · УРОК 6 (Дорога в Россию 2, базовый B1)
//  PDF: «Дорога в Россию 2» (базовый уровень), Урок 6 (págs. 180–225).
//  Речевые образцы (verbatim del libro):
//    «Я люблю читать об улицах, площадях и памятниках Москвы.
//     Каждый год в Москве строят новые станции метро.
//     Недавно я встретился с друзьями, которые приехали из Петербурга.
//     Если друг сдаст экзамены, то он поступит в институт.
//     Мы заблудились, хотя уже неплохо знали город.»
//  Грамматический материал del урока (verbatim de book-chapters):
//    • Склонение имён существительных с местоимениями и прилагательными
//      ВО МНОЖЕСТВЕННОМ ЧИСЛЕ (declinación en plural, 6 casos — complemento
//      natural del singular de Уроки 1-5):
//      И. (1) pl: эти старинные русские города, улицы, здания (adj -ые/-ие,
//        sust -ы/-и/-а/-я, pron они);
//      Р. (2) pl: этих старинных русских городов, улиц, зданий (adj -ых/-их,
//        sust -ов/-ей/-ий, pron их);
//      Д. (3) pl: этим старинным русским городам, улицам, площадям (adj -ым/-им,
//        sust -ам/-ям, pron им);
//      В. (4) pl: animado = Р. («кого? каких? этих друзей»); inanimado = И.
//        («какие? эти города»);
//      Т. (5) pl: этими старинными русскими городами, улицами, зданиями
//        (adj -ыми/-ими, sust -ами/-ями, pron ими);
//      П. (6) pl: об этих старинных русских городах, улицах, зданиях
//        (adj -ых/-их, sust -ах/-ях, pron о них).
//    • Обобщённо-личное предложение (Tabla 3): 3.ª pers. pl. impersonal
//      «Что делают? / Что сделали?»: «строят новые станции метро», «пишут в
//      газетах», «сообщают по радио» + contraste aspectual НСВ/СВ
//      (строят / построили / будут строить · построят). «МГУ основали в
//      1755 году» = «se fundó».
//    • Сложное предложение с придаточным определительным (который во
//      множ. числе, Tabla 4): «друзья, которые приехали» (И. pl), «от которых
//      получаю письма» (Р. pl), «к которым ездил» (Д. pl), «которых люблю»
//      (В. pl animado = Р.), «с которыми отдыхал» (Т. pl), «о которых
//      рассказывал» (П. pl). Por FUNCIÓN.
//    • Сложное предложение con condicional «если…, то…» (Tabla 5):
//      real — «Если друг сдаст экзамены, то он поступит в институт»
//      (futuro en ambas); irreal — «Если бы вы много занимались, то вы сдали
//      бы экзамены» (бы + V-pasado en ambas).
//    • Concesivo «хотя…» (уступительное): «Хотя была холодная погода, на
//      стадионе собралось много народа», «Мы заблудились, хотя уже неплохо
//      знали город».
//  Тексты del урока: «Бульвары и парки Москвы», «Московский метрополитен»
//    (el metro más largo, «зайцы» sin billete), «Красная площадь», «МГУ и
//    Ломоносов», «Парк Победы», diálogo «Дэн, Лора и Пьер en Moscú».
//  Es la SEXTA lección del Libro 2 (базовый B1): EXTIENDE TODO EL PARADIGMA
//  DE LOS SEIS CASOS AL PLURAL. Tras Урок 5 (singular cerrado), Урок 6
//  declina sustantivos, pronombres y adjetivos en plural en los seis casos,
//  añade el acusativo animado plural (= genitivo), las oraciones
//  impersonales «обобщённо-личные» (3.ª pl. = «se hace»), «который» en
//  plural, y dos nuevas subordinadas: condicional «если» y concesiva «хотя».
//  El hispanohablante topa con TRES choques: (a) el acusativo plural animado
//  copia al genitivo («вижу друзей» = Р., no И. «друзья»), regla inexistente
//  en español donde «veo amigos» no distingue animacidad; (b) la oración
//  обобщённо-личное «строят метро» (3.ª pl. sin sujeto) equivale al «se»
//  impersonal español pero SIN partícula reflexiva — el verbo va en 3.ª pl.
//  puro; (c) el condicional irreal ruso usa «бы + pasado» en AMBAS cláusulas
//  («если бы приехал, то увидел бы»), mientras el español usa «si hubiera
//  llegado, habría visto» con dos tiempos compuestos distintos.
// ============================================================

export const B2L6_MODULE: DorogaModule = {
  id: "b2-l6",
  book: 2,
  lesson: 6,
  fase: "I",
  urokTitleRu: "Я люблю читать об улицах, площадях и памятниках Москвы.",
  urokTitleEs: "Me gusta leer sobre las calles, plazas y monumentos de Moscú.",
  skill: {
    es: "Extender el paradigma de los SEIS casos al PLURAL: declinación de sustantivos + pronombres + adjetivos en множественное число (И. -ые/-ие sust -ы/-и pron они; Р. -ых/-их sust -ов/-ей pron их; Д. -ым/-им sust -ам/-ям pron им; В. animado=Р. «кого? каких?» vs inanimado=И.; Т. -ыми/-ими sust -ами/-ями pron ими; П. -ых/-их sust -ах/-ях pron о них). Pronombres posesivos plural: мой→мои, свой→свои, этот→эти.\nОбобщённо-личное предложение: 3.ª pers. pl. impersonal «строят метро, пишут в газетах, сообщают по радио» + contraste aspectual НСВ (строят/будут строить) vs СВ (построили/построят). «МГУ основали в 1755 году» = se fundó.\nDeclinar «который» en plural por FUNCIÓN: «друзья, которые приехали» (И.), «от которых письма» (Р.), «к которым ездил» (Д.), «которых люблю» (В. anim=Р.), «с которыми отдыхал» (Т.), «о которых рассказывал» (П.).\nCondicional «если…, то…»: real (futuro en ambas) e irreal (бы + V-pasado en ambas). Concesivo «хотя…» (aunque).",
    en: "Extend the paradigm of the SIX cases to the PLURAL: declension of nouns + pronouns + adjectives in plural. Animate accusative plural = genitive. Generalized-personal sentences (3rd pl. impersonal) + aspect contrast НСВ/СВ. Decline «который» in plural by FUNCTION. Conditional «если…, то…» (real future; irreal бы+past) and concessive «хотя…».",
  },
  requires: ["b2-l1", "b2-l2", "b2-l3", "b2-l4", "b2-l5"], // singular 6 casos + свой + который.

  // ---------- 1. SUB-TARJETAS DE GRAMÁTICA PURA ----------
  subCards: [
    // ---- 6.1 Declinación plural (6 casos): terminaciones sust+adj+pron ----
    {
      id: "b2l6-plural-declension",
      title: {
        es: "Declinación plural (6 casos): sustantivos + adjetivos + pronombres",
        en: "Plural declension (6 cases): nouns + adjectives + pronouns",
      },
      ruleStructured: {
        lead: {
          es: "Урок 6 EXTIENDE al plural el paradigma de los seis casos (singular cerrado en Урок 5). Cada caso tiene terminaciones propias en plural: И. -ые/-ие (sust -ы/-и/-а/-я, pron они); Р. -ых/-их (sust -ов/-ей/-ий, pron их); Д. -ым/-им (sust -ам/-ям, pron им); В. animado=Р. / inanimado=И.; Т. -ыми/-ими (sust -ами/-ями, pron ими); П. -ых/-их (sust -ах/-ях, pron о них). «эти старинные русские города, улицы, здания» se declina en los seis casos.",
          en: "Lesson 6 EXTENDS the six-case paradigm to the plural. Each case has its own plural endings: Nom -ые/-ие, Gen -ых/-их, Dat -ым/-им, Acc animate=Gen / inanimate=Nom, Instr -ыми/-ими, Prep -ых/-их.",
        },
        points: [
          { tag: { es: "И. (1) pl", en: "Nom (1) pl" }, text: { es: "«эти старинные русские города, улицы, здания». adj -ые/-ие, sust -ы/-и/-а/-я, pron они.", en: "«эти города». adj -ые/-ие, noun -ы/-и/-а/-я, pron они." } },
          { tag: { es: "Р. (2) pl", en: "Gen (2) pl" }, text: { es: "«этих старинных русских городов, улиц, зданий». adj -ых/-их, sust -ов/-ей/-ий, pron их.", en: "«этих городов». adj -ых/-их, noun -ов/-ей/-ий, pron их." } },
          { tag: { es: "Д. (3) pl", en: "Dat (3) pl" }, text: { es: "«этим старинным русским городам, улицам, площадям». adj -ым/-им, sust -ам/-ям, pron им.", en: "«этим городам». adj -ым/-im, noun -ам/-ям, pron им." } },
          { tag: { es: "В. (4) pl", en: "Acc (4) pl" }, text: { es: "animado = Р. («кого? каких? этих друзей»); inanimado = И. («какие? эти города»).", en: "animate = Gen («этих друзей»); inanimate = Nom («эти города»)." } },
          { tag: { es: "Т. (5) pl", en: "Instr (5) pl" }, text: { es: "«этими старинными русскими городами, улицами, зданиями». adj -ыми/-ими, sust -ами/-ями, pron ими.", en: "«этими городами». adj -ыми/-ими, noun -ами/-ями, pron ими." } },
          { tag: { es: "П. (6) pl", en: "Prep (6) pl" }, text: { es: "«об этих старинных русских городах, улицах, зданиях». adj -ых/-их, sust -ах/-ях, pron о них.", en: "«об этих городах». adj -ых/-их, noun -ах/-ях, pron о них." } },
          { tag: { es: "sust Р. pl", en: "noun Gen pl" }, text: { es: "m -ов/-ев/-ей (городов, музеев, учителей), f -ей/-ей/-ей/-ий (улиц, площадей, дверей, зданий), n -ей/-ий (зданий, окон, морей).", en: "m -ов/-ей, f -ей/-ий, n -ей/-ий." } },
          { tag: { es: "Regla de 7 letras", en: "7-letter rule" }, text: { es: "Tras к,г,х,ж,ш,щ,ч: И. -и (улицы→улиц), Р. -ей (нет улицей ❌→улиц), Д. -ам, Т. -ами, П. -ах..adj -ие/-их/-им/-ими/-их.", en: "After к,г,х,ж,ш,щ,ч: -и, -ей, -ам, -ами, -ах." } },
        ],
      },
      rule: {
        es: "Урок 6 EXTIENDE al plural el paradigma de los SEIS casos, cerrado en singular por Урок 5. Ahora sustantivos, adjetivos y pronombres se declinan en plural en los seis casos con terminaciones propias. Tomando como base el sintagma del libro «эти старинные русские города, улицы, здания» (estas antiguas ciudades, calles, edificios rusos), la declinación completa es: NOMINATIVO (1) pl: «эти старинные русские города, улицы, здания» — adjetivo -ые/-ие, sustantivo -ы/-и/-а/-я (города, улицы, здания), pronombre они; GENITIVO (2) pl: «этих старинных русских городов, улиц, зданий» — adjetivo -ых/-их, sustantivo -ов/-ев/-ей/-ий (городов, улиц, зданий), pronombre их; DATIVO (3) pl: «этим старинным русским городам, улицам, площадям» — adjetivo -ым/-им, sustantivo -ам/-ям (городам, улицам, площадям), pronombre им; ACUSATIVO (4) pl: depende de la animacidad — los ANIMADOS (personas, animales) toman la forma del GENITIVO («кого? каких? этих старинных друзей»), los INANIMADOS (cosas) toman la forma del NOMINATIVO («какие? эти старинные города»); ТВОРИТЕЛЬНЫЙ (5) pl: «этими старинными русскими городами, улицами, зданиями» — adjetivo -ыми/-ими, sustantivo -ами/-ями (городами, улицами, зданиями), pronombre ими; ПРЕДЛОЖНЫЙ (6) pl: «об этих старинных русских городах, улицах, зданиях» — adjetivo -ых/-их, sustantivo -ах/-ях (городах, улицах, зданиях), pronombre о них. Las terminaciones del genitivo plural de los sustantivos son las más irregulares: masculino -ов/-ев/-ей (городов, музеев, учителей), femenino -ей/-ий (улиц, площадей, дверей, зданий — las palabras en -ия, -ье, -мя tienen -ий: зданий, упражнений, времён), neutro -ей/-ий (зданий, окон, морей). La regla de las SIETE LETRAS (к, г, х, ж, ш, щ, ч) sigue activa: tras estas consonantes el nominativo plural lleva -и (no -ы): «улицы» (de улица), «карандаши» (de карандаш), «врачи» (de врач), y el adjetivo lleva -ие/-их/-им/-ими/-их: «хорошие врачи», «хороших врачей». La trampa del hispanohablante es triple: (1) usar las terminaciones del singular en plural («этим старым городам» singular en vez de «этим старинным городам» plural); (2) confundir las terminaciones del adjetivo plural -ые/-их/-им/-ыми/-их entre los casos (todas empiezan distinto); (3) olvidar que el acusativo plural animado copia al genitivo («вижу эти города» inanimado И. pero «вижу этих друзей» animado Р.).",
        en: "Lesson 6 EXTENDS the SIX-case paradigm to the plural. Taking the book's phrase «эти старинные русские города, улицы, здания» as a base: Nom adj -ые/-ie noun -ы/-и/-а/-я pron они; Gen adj -ых/-их noun -ов/-ей/-ий pron их; Dat adj -ым/-im noun -ам/-ям pron им; Acc animate=Gen / inanimate=Nom; Instr adj -ыми/-ими noun -ами/-ями pron ими; Prep adj -ых/-их noun -ах/-ях pron о них. The genitive plural noun endings are the most irregular: m -ов/-ев/-ей, f -ей/-ий, n -ей/-ий. The SEVEN-LETTER RULE (к,г,х,ж,ш,щ,ч) is still active: -и after these. The trap: (1) singular endings in the plural; (2) confusing the adjective plural endings; (3) forgetting the animate accusative copies the genitive.",
      },
      why: {
        es: "El español no declina el plural: «estas antiguas ciudades rusas» es la misma forma para sujeto, objeto, compañía, etc. — solo cambia el orden o la preposición. El ruso replica en plural lo que ya hizo en singular: cada función (sujeto, posesión, destinatario, objeto, instrumento, tema) tiene su terminación propia en el sustantivo, el adjetivo y el pronombre, Y esa terminación cambia entre singular y plural. Así, «этот старинный город» (singular, И. m) se vuelve «эти старинные города» (plural, И. pl); «этого старинного города» (Р. sg) → «этих старинных городов» (Р. pl); «этому старинному городу» (Д. sg) → «этим старинным городам» (Д. pl).\n\nLo inevitable es que el plural REESCRIBE las seis terminaciones. La diferencia más visible con el singular es el acusativo animado: en singular, «вижу друга» (animado m, В.=Р. -а) vs «вижу город» (inanimado m, В.=И.); en plural, «вижу друзей» (animado, В.=Р. -ей) vs «вижу города» (inanimado, В.=И. -а). La animacidad decide: las personas y los animales copian el genitivo en acusativo; las cosas copian el nominativo. Y el genitivo plural de los sustantivos es el caso más irregular del ruso (porque fusiona antiguas declinaciones): «городов» (m -ов), «улиц» (f -ø), «зданий» (n -ий), «друзей» (m -ей, de друг). Por eso Урок 6 dedica su tabla principal (Tabla 2) a este paradigma, y por eso el tema del libro es Moscú con sus «улицы, площади, проспекты, бульвары, парки» — el vocabulario urbano se presta a declinarse en los seis casos del plural: «гулять по улицам, площадям, проспектам» (Д. pl), «читать об улицах, площадях, проспектах» (П. pl), «фотографировать улицы, площади, проспекты» (В. pl inanimado).",
        en: "Spanish does not decline the plural. Russian replicates in the plural what it did in the singular: each function has its own ending in the noun, adjective, and pronoun, AND that ending changes between singular and plural.\n\nWhat is inevitable is that the plural REWRITES the six endings. The most visible difference with the singular is the animate accusative: in the plural, «вижу друзей» (animate, acc.=gen.) vs «вижу города» (inanimate, acc.=nom.). And the genitive plural of nouns is the most irregular case in Russian.",
      },
      table: {
        caption: {
          es: "Declinación plural (6 casos): «эти старинные русские города, улицы, здания» + pron они/их/им/ими/о них",
          en: "Plural declension (6 cases): «эти старинные русские города...» + pronouns",
        },
        headers: [
          { es: "caso", en: "case" },
          { es: "adj pl", en: "adj pl" },
          { es: "sust pl", en: "noun pl" },
          { es: "pron pl", en: "pron pl" },
        ],
        rows: [
          { label: { es: "И. (1)", en: "Nom (1)" }, cells: ["-ые/-ие", "города, улицы, здания", "они"] },
          { label: { es: "Р. (2)", en: "Gen (2)" }, cells: ["-ых/-их", "городов, улиц, зданий", "их"] },
          { label: { es: "Д. (3)", en: "Dat (3)" }, cells: ["-ым/-им", "городам, улицам, площадям", "им"] },
          { label: { es: "В. (4)", en: "Acc (4)" }, cells: ["anim=Р. / inanim=И.", "друзей(Р.) / города(И.)", "их / они"] },
          { label: { es: "Т. (5)", en: "Instr (5)" }, cells: ["-ыми/-ими", "городами, улицами, зданиями", "ими"] },
          { label: { es: "П. (6)", en: "Prep (6)" }, cells: ["-ых/-их", "городах, улицах, зданиях", "о них"] },
        ],
      },
      examples: [
        { ru: "Мне нравятся эти старинные русские города и улицы.", es: "Me gustan estas antiguas ciudades y calles rusas.", en: "I like these old Russian cities and streets." },
        { ru: "На выставке можно увидеть фотографии городов, улиц, зданий.", es: "En la exposición se pueden ver fotos de ciudades, calles, edificios.", en: "At the exhibition you can see photos of cities, streets, buildings." },
        { ru: "Я люблю гулять по городам, улицам, площадям.", es: "Me gusta pasear por ciudades, calles, plazas.", en: "I like to walk through cities, streets, squares." },
        { ru: "Я интересуюсь городами, улицами, зданиями.", es: "Me interesan las ciudades, las calles, los edificios.", en: "I am interested in cities, streets, buildings." },
        { ru: "Я люблю читать о городах, улицах, зданиях.", es: "Me gusta leer sobre ciudades, calles, edificios.", en: "I like to read about cities, streets, buildings." },
        { ru: "Я фотографирую эти старинные города и улицы.", es: "Fotografío estas antiguas ciudades y calles.", en: "I photograph these old cities and streets." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa con «ciudades».", en: "Complete with 'cities'." },
          ru: "фотографии ___",
          options: ["городов", "города", "городам", "городами"],
          answer: "городов",
          explanation: { es: "Regla: Tras «фотографии» el sustantivo va en genitivo plural; el masculino «города» se convierte en «городов».\nAsí se ve: «фотографии городов.»", en: "Rule: After «фотографии» the noun goes in the genitive plural; the masculine «города» becomes «городов».\nLike this: 'фотографии городов.'" },
          trap: { es: "Ojo: «Города» sería nominativo plural, la forma que nombra las cosas; «фотографии городов» dice de qué son las fotos, y eso es genitivo.", en: "Watch out: «Города» would be the nominative plural, the form that names things; «фотографии городов» says what the photos are of, and that is the genitive." },
        },
        {
          prompt: { es: "Completa con «calles».", en: "Complete with 'streets'." },
          ru: "гулять по ___",
          options: ["улицам", "улицы", "улиц", "улицах"],
          answer: "улицам",
          explanation: { es: "Regla: La preposición «по» rige dativo; el plural de «улицы» en dativo acaba en -ам: «гулять по улицам».\nAsí se ve: «гулять по улицам.»", en: "Rule: The preposition «по» governs the dative case; the plural of «улицы» in the dative ends in -ам: «гулять по улицам».\nLike this: 'гулять по улицам.'" },
          trap: { es: "Ojo: «По улицы» no existe: «по» rige aquí dativo, y el dativo plural de «улицы» es «улицам».", en: "Watch out: «По улицы» does not exist: «по» governs the dative here, and the dative plural of «улицы» is «улицам»." },
        },
        {
          prompt: { es: "Completa con «ciudades».", en: "Complete with 'cities'." },
          ru: "читать о ___",
          options: ["городах", "города", "городам", "городов"],
          answer: "городах",
          explanation: { es: "Regla: Tras «о» (que se convierte en «об» ante vocal) el sustantivo va en preposicional, y el preposicional plural de estos sustantivos acaba en -ах: «городах», «памятниках».\nAsí se ve: «читать о городах.»", en: "Rule: After «о» (which becomes «об» before a vowel) the noun goes in the prepositional case, and the prepositional plural of these nouns ends in -ах: «городах», «памятниках».\nLike this: 'читать о городах.'" },
          trap: { es: "Ojo: «Города» sería nominativo plural; tras «о» el sustantivo va en preposicional, y el plural es «городах».", en: "Watch out: «Города» would be the nominative plural; after «о» the noun goes in the prepositional case, and the plural is «городах»." },
        },
      ],
    },

    // ---- 6.2 В. plural: animado = Р. vs inanimado = И. + posesivos plural ----
    {
      id: "b2l6-plural-animate-accusative",
      title: {
        es: "В. plural: animado = Р. (кого? каких?) vs inanimado = И. + posesivos plural",
        en: "Acc pl: animate = Gen (кого? каких?) vs inanimate = Nom + plural possessives",
      },
      ruleStructured: {
        lead: {
          es: "El ACUSATIVO plural depende de la ANIMACIDAD: los sustantivos ANIMADOS (personas, animales) copian el GENITIVO plural («вижу каких? этих друзей, студентов, детей»); los INANIMADOS (cosas) copian el NOMINATIVO plural («вижу какие? эти города, улицы, здания»). Y los posesivos se pluralizan: мой→мои, твой→твои, наш→наши, ваш→ваши, свой→свои, этот→эти. La pregunta clave es «кого? каких?» (animado) vs «что? какие?» (inanimado).",
          en: "The PLURAL ACCUSATIVE depends on ANIMACY: ANIMATE nouns (people, animals) copy the GENITIVE plural; INANIMATE nouns (things) copy the NOMINATIVE plural. Possessives pluralize: мой→мои, свой→свои, этот→эти.",
        },
        points: [
          { tag: { es: "В. animado = Р.", en: "Acc animate = Gen" }, text: { es: "«вижу друзей, студентов, учителей, детей, друзей». кого? каких? → Р. pl.", en: "«вижу друзей». кого? каких? → gen. pl." } },
          { tag: { es: "В. inanimado = И.", en: "Acc inanimate = Nom" }, text: { es: "«вижу города, улицы, здания, книги». что? какие? → И. pl.", en: "«вижу города». что? какие? → nom. pl." } },
          { tag: { es: "pron В. pl", en: "pron acc pl" }, text: { es: "«вижу их» (animado, = Р.); «вижу их» (cosas, forma común).", en: "«вижу их»." } },
          { tag: { es: "мой → мои", en: "мой → мои" }, text: { es: "мои друзья, мои города. И./В.inanim pl.", en: "мои друзья, мои города." } },
          { tag: { es: "свой → свои", en: "свой → свои" }, text: { es: "свои друзья, свои города. Reflexivo pl.", en: "свои друзья, свои города." } },
          { tag: { es: "этот → эти", en: "этот → эти" }, text: { es: "эти старинные города, эти друзья. Demostrativo pl.", en: "эти города, эти друзья." } },
          { tag: { es: "наш → наши", en: "наш → наши" }, text: { es: "наши друзья, наши города. Plural posesivo.", en: "наши друзья, наши города." } },
        ],
      },
      rule: {
        es: "El ACUSATIVO plural ruso depende de la ANIMACIDAD del sustantivo, una distinción que el español no marca. Los sustantivos ANIMADOS (personas y animales: друзья, студенты, учителя, дети, артисты, москвичи) copian en acusativo plural la forma del GENITIVO plural: «вижу кого? каких? этих старинных друзей» (veo a qué amigos — Р. pl: друзей -ей, этих -их, старинных -ых). Los sustantivos INANIMADOS (cosas: города, улицы, здания, книги, станции) copian en acusativo plural la forma del NOMINATIVO plural: «вижу что? какие? эти старинные города» (veo qué ciudades — И. pl: города -а, эти -и, старинные -ые). La pregunta discriminante es «кого? каких?» (¿a quién? ¿cuáles? — para animados) vs «что? какие?» (¿qué? ¿cuáles? — para inanimados). Los pronombres posesivos se pluralizan siguiendo la misma lógica: мой→мои (мои друзья, мои города), твой→твои, наш→наши (наши друзья, наши города), ваш→ваши, свой→свои (свои друзья, свои города — reflexivo, obligatorio en 3.ª persona: «он любит своих друзей», no «его друзей»), этот→эти (эти старинные города, эти друзья). El demostrativo «эти» se declina como el adjetivo: И. эти, Р. этих, Д. этим, В. этих(anim)/эти(inanim), Т. этими, П. этих. La trampa del hispanohablante es triple: (1) usar el nominativo para el acusativo animado («вижу эти друзья» en vez de «этих друзей»), calco del español «veo a estos amigos» donde «amigos» no cambia; (2) olvidar que «свой» se pluraliza en «свои» y usar «свой друзья» (singular); (3) confundir los posesivos de 1.ª/2.ª plural (наш→наши, ваш→ваши) con los de 3.ª (его/её/их — invariables, no se pluralizan: «их друзья» igual para sg. y pl.).",
        en: "The Russian PLURAL ACCUSATIVE depends on the ANIMACY of the noun. ANIMATE nouns (people, animals) copy the GENITIVE plural: «вижу кого? каких? этих друзей». INANIMATE nouns (things) copy the NOMINATIVE plural: «вижу что? какие? эти города». Possessives pluralize: мой→мои, свой→свои, этот→эти, наш→наши. The demonstrative «эти» declines like the adjective. The trap: (1) nominative for the animate accusative; (2) «свой друзья» instead of «свои друзья»; (3) confusing наш→наши with его/её/их (invariable).",
      },
      why: {
        es: "El español distingue animacidad solo con la preposición «a»: «veo a los amigos» (personas, con «a») vs «veo las ciudades» (cosas, sin «a»), pero el sustantivo no cambia de forma. El ruso marca la animacidad en la TERMINACIÓN del acusativo: los animados toman la forma del genitivo («друзей» -ей, como en «нет друзей»), los inanimados toman la del nominativo («города» -а, como en «это города»). Es la misma regla del singular (Урок 2: «вижу друга» В.=Р. animado vs «вижу город» В.=И. inanimado), trasladada al plural.\n\nLo inevitable es la pregunta «кого? каких?» para decidir. En plural, la marca es aún más visible porque el genitivo plural es muy distinto del nominativo plural: «друзья» (И.) vs «друзей» (Р.=В. animado), «студенты» (И.) vs «студентов» (Р.=В. animado), «дети» (И.) vs «детей» (Р.=В. animado). Y los posesivos se adaptan: «мои друзья» (И.) → «моих друзей» (Р.=В. animado), «мои города» (И.=В. inanimado). El reflexivo «свой» es obligatorio en 3.ª persona tanto en singular como en plural: «Антон любит своих друзей» (no «его друзей» — que significaría «los amigos de él», de otra persona), porque «свой» remite siempre al sujeto de la frase. Así, «Маша фотографирует свои города» (sus ciudades, de Masha) vs «Маша фотографирует её города» (las ciudades de ella, de otra mujer). El Урок 6 consolida esta regla con el vocabulario urbano: «фотографировать улицы, площади, проспекты» (inanimado, В.=И.) vs «встречать друзей, студентов, москвичей» (animado, В.=Р.).",
        en: "Spanish distinguishes animacy only with the preposition 'a': 'veo a los amigos' (people, with 'a') vs 'veo las ciudades' (things). Russian marks animacy in the accusative ENDING: animates take the genitive form, inanimates the nominative. It is the same rule as the singular, moved to the plural.\n\nWhat is inevitable is the question «кого? каких?». In the plural the mark is even more visible because the genitive plural is very different from the nominative plural: «друзья» vs «друзей», «студенты» vs «студентов». The reflexive «свой» is obligatory in the 3rd person, in singular and plural.",
      },
      table: {
        caption: {
          es: "В. plural: animado = Р. (кого? каких?) vs inanimado = И. (что? какие?) + posesivos plural",
          en: "Acc pl: animate = Gen vs inanimate = Nom + plural possessives",
        },
        headers: [
          { es: "tipo", en: "type" },
          { es: "pregunta", en: "question" },
          { es: "В. pl", en: "Acc pl" },
          { es: "ejemplo", en: "example" },
        ],
        rows: [
          { label: { es: "animado", en: "animate" }, cells: ["кого? каких?", "= Р. pl", "вижу этих старинных друзей"] },
          { label: { es: "inanimado", en: "inanimate" }, cells: ["что? какие?", "= И. pl", "вижу эти старинные города"] },
          { label: { es: "мой → мои", en: "мой → мои" }, cells: ["—", "И./В.inanim", "мои друзья, мои города"] },
          { label: { es: "свой → свои", en: "свой → свои" }, cells: ["—", "reflex. pl", "свои друзья (3.ª pers.)"] },
          { label: { es: "этот → эти", en: "этот → эти" }, cells: ["—", "dem. pl", "эти города, этих друзей"] },
          { label: { es: "наш → наши", en: "наш → наши" }, cells: ["—", "poses. pl", "наши друзья, наши города"] },
        ],
      },
      examples: [
        { ru: "Я фотографировал эти старинные города и улицы.", es: "Fotografié estas antiguas ciudades y calles.", en: "I photographed these old cities and streets." },
        { ru: "Вчера я встретил своих старых школьных друзей.", es: "Ayer encontré a mis antiguos amigos del colegio.", en: "Yesterday I met my old school friends." },
        { ru: "Я люблю своих друзей и свой город.", es: "Quiero a mis amigos y a mi ciudad.", en: "I love my friends and my city." },
        { ru: "Студенты обсуждали эти новые фильмы с большим интересом.", es: "Los estudiantes comentaron estas películas nuevas con gran interés.", en: "The students discussed these new films with great interest." },
        { ru: "Мы пригласили наших друзей на экскурсию по Москве.", es: "Invitamos a nuestros amigos a una excursión por Moscú.", en: "We invited our friends to an excursion around Moscow." },
        { ru: "Антон хорошо знает этих москвичей.", es: "Antón conoce bien a estos moscovitas.", en: "Anton knows these Muscovites well." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa con el posesivo («su» propio).", en: "Complete with the possessive (one's own)." },
          ru: "встретил ___ друзей.",
          options: ["своих", "свои", "свой", "своему"],
          answer: "своих",
          explanation: { es: "Regla: El objeto son personas: en acusativo plural el posesivo «свой» se dice como genitivo: «встретил своих друзей».\nAsí se ve: «встретил своих друзей.»", en: "Rule: The object is people: in the accusative plural the possessive «свой» is said like the genitive: «встретил своих друзей».\nLike this: 'встретил своих друзей.'" },
          trap: { es: "Ojo: «Свои» sería nominativo y «своему» dativo; el objeto son personas, así que el posesivo va como genitivo: «своих».", en: "Watch out: «Свои» would be nominative and «своему» dative; the object is people, so the possessive is said like the genitive: «своих»." },
        },
        {
          prompt: { es: "Completa con «ciudades».", en: "Complete with 'cities'." },
          ru: "фотографировал эти ___.",
          options: ["города", "городов", "городам", "городах"],
          answer: "города",
          explanation: { es: "Regla: «Эти» anuncia el plural y las cosas en acusativo plural se dicen como nominativo: «фотографировал эти города».\nAsí se ve: «фотографировал эти города.»", en: "Rule: «Эти» announces the plural and things in the accusative plural are said like the nominative: «фотографировал эти города».\nLike this: 'фотографировал эти города.'" },
          trap: { es: "Ojo: «Городов» sería genitivo; «города» son cosas, y las cosas en acusativo plural se dicen como nominativo.", en: "Watch out: «Городов» would be genitive; «города» are things, and things in the accusative plural are said like the nominative." },
        },
        {
          prompt: { es: "Completa con «moscovitas».", en: "Complete with 'Muscovites'." },
          ru: "знаю этих ___.",
          options: ["москвичей", "москвичи", "москвичам", "москвичах"],
          answer: "москвичей",
          explanation: { es: "Regla: «Знать» lleva objeto de personas: el acusativo plural se dice como genitivo, así que «москвичи» se convierte en «москвичей».\nAsí se ve: «знаю этих москвичей.»", en: "Rule: «Знать» takes an object of people: the accusative plural is said like the genitive, so «москвичи» becomes «москвичей».\nLike this: 'знаю этих москвичей.'" },
          trap: { es: "Ojo: «Москвичи» sería nominativo; conocer a personas lleva acusativo, y en plural se dice como genitivo: «москвичей».", en: "Watch out: «Москвичи» would be nominative; knowing people takes the accusative, and in the plural it is said like the genitive: «москвичей»." },
        },
      ],
    },

    // ---- 6.3 Обобщённо-личное предложение + aspecto НСВ/СВ ----
    {
      id: "b2l6-generalized-personal-aspect",
      title: {
        es: "Обобщённо-личное предложение + aspecto НСВ/СВ (строят/построили/построят)",
        en: "Generalized-personal sentence + aspect НСВ/СВ",
      },
      ruleStructured: {
        lead: {
          es: "Обобщённо-личное предложение: verbo en 3.ª pers. pl. SIN sujeto explícito, equivalente al «se» impersonal español. «Что делают? строят новые станции метро» (НСВ presente), «Что сделали? построили новое метро» (СВ pasado), «будут строить / построят» (futuro НСВ/СВ). Contraste aspectual: НСВ (процессо: строят, будут строить) vs СВ (результат: построили, построят). «МГУ основали в 1755 году» = se fundó.",
          en: "Generalized-personal sentence: 3rd pl. verb without explicit subject, equivalent to Spanish impersonal 'se'. Aspect contrast: НСВ (process: строят) vs СВ (result: построили).",
        },
        points: [
          { tag: { es: "обобщённо-личное", en: "generalized-personal" }, text: { es: "«строят метро, пишут в газетах, сообщают по радио». 3.ª pl. sin sujeto = «se».", en: "«строят метро». 3rd pl. without subject = 'se'." } },
          { tag: { es: "НСВ presente", en: "НСВ present" }, text: { es: "«строят, пишут, сообщают». proceso habitual, sin resultado.", en: "«строят, пишут». habitual process." } },
          { tag: { es: "СВ pasado", en: "СВ past" }, text: { es: "«построили, написали, сообщили». resultado concreto en el pasado.", en: "«построили, написали». concrete result in the past." } },
          { tag: { es: "futuro НСВ/СВ", en: "future НСВ/СВ" }, text: { es: "«будут строить» (НСВ, proceso) / «построят» (СВ, resultado).", en: "«будут строить» (НСВ) / «построят» (СВ)." } },
          { tag: { es: "pasado impersonal", en: "impersonal past" }, text: { es: "«МГУ основали в 1755 году», «метро построили в Лондоне в 1863 году». se fundó/se construyó.", en: "«МГУ основали в 1755 году». was founded." } },
          { tag: { es: "contraste quién", en: "contrast who" }, text: { es: "«Кто основал МГУ? — Ломоносов» (sujeto) vs «Когда основали МГУ? — в 1755» (impersonal).", en: "«Кто основал?» (subject) vs «Когда основали?» (impersonal)." } },
        ],
      },
      rule: {
        es: "Урок 6 introduce la ОБОБЩЁННО-ЛИЧНОЕ ПРЕДЛОЖЕНИЕ (oración generalizada-personal): una oración sin sujeto explícito donde el verbo va en 3.ª persona del plural y se refiere a una acción realizada por personas no especificadas (equivale al «se» impersonal español: «se construye», «se escribe», «se dice»). La Tabla 3 del libro muestra el contraste aspectual: «Что делают? / Что сделали?». PRESENTE (НСВ, proceso habitual): «Каждый год в Москве строят новые станции метро» (cada año se construyen nuevas estaciones), «В газетах пишут об экологических проблемах» (en los periódicos se escribe sobre problemas ecológicos), «По радио сообщают последние новости» (por radio se comunican las últimas noticias). PASADO (СВ, resultado concreto): «построили новое метро» (se construyó un metro nuevo), «написали статью» (se escribió un artículo), «сообщили новость» (se comunicó una noticia), «Московский университет основали в 1755 году» (la universidad fue fundada en 1755 — sin mencionar a Lomonósov), «первое метро построили в Лондоне в 1863 году» (el primer metro se construyó en Londres en 1863), «первый автомобиль сделали во Франции в 1769 году». FUTURO: «будут строить» (НСВ, se construirá — proceso) vs «построят» (СВ, se construirá — resultado). El contraste clave es entre la oración CON sujeto («Кто основал МГУ? — Русский учёный Ломоносов основал МГУ» — Lomonósov fundó la universidad) y la oración IMPERSONAL («Когда основали МГУ? — МГУ основали в 1755 году» — se fundó en 1755, sin sujeto). Las terminaciones del impersonal son siempre las de la 3.ª pers. pl.: presente НСВ -ут/-ют/-ат/-ят (строят, пишут, сообщают, делают), pasado СВ -ли (построили, написали, сообщили, сделали, основали), futuro СВ simple (построят, напишут, сообщат) o НСВ compuesto (будут строить, будут писать). La trampa del hispanohablante es triple: (1) usar el reflexivo «ся» para el impersonal («строятся метро» en vez de «строят метро» — el impersonal ruso NO usa -ся, a diferencia del español «se construye» que sí es reflexivo); (2) confundir НСВ y СВ en el pasado («строили» НСВ proceso durativo vs «построили» СВ resultado puntual); (3) añadir un sujeto genérico («люди строят метро» o «они строят») cuando el обобщённо-личное NO lleva sujeto explícito.",
        en: "Lesson 6 introduces the GENERALIZED-PERSONAL SENTENCE: a sentence without an explicit subject where the verb is in the 3rd person plural and refers to an action by unspecified people (equivalent to the Spanish impersonal 'se'). PRESENT (НСВ): «строят метро, пишут в газетах». PAST (СВ): «построили метро, основали МГУ в 1755». FUTURE: «будут строить» (НСВ) / «построят» (СВ). The contrast is between the sentence WITH subject («Ломоносов основал МГУ») and the IMPERSONAL one («МГУ основали в 1755»). The trap: (1) using «-ся» for the impersonal («строятся» ❌); (2) confusing НСВ/СВ in the past; (3) adding a generic subject («они строят»).",
      },
      why: {
        es: "El español usa el reflexivo «se» para las oraciones impersonales: «se construye el metro», «se escribe en los periódicos», «se fundó la universidad». El ruso NO usa la partícula reflexiva -ся para esto: emplea directamente el verbo en 3.ª persona del plural sin sujeto («строят метро», «пишут в газетах», «основали университет»). La 3.ª plural sin sujeto expresa una acción de personas indefinidas (alguien, la gente, ellos en general), exactamente lo que el español codifica con «se» + verbo en 3.ª singular o plural.\n\nLo inevitable es el contraste aspectual НСВ/СВ. El impersonal hereda la oposición de aspectos del ruso: НСВ (несовершенный вид) presenta la acción como PROCESO o hábito («строят» — se construye, se va construyendo, habitualmente), СВ (совершенный вид) la presenta como RESULTADO concreto y puntual («построили» — se construyó, se terminó). Así, «каждый год строят станции» (НСВ, habitual: cada año se construyen estaciones) vs «в 2003 году построили новую станцию» (СВ, puntual: en 2003 se construyó una estación nueva). Y el futuro se duplica: «будут строить» (НСВ, se construirá a lo largo del tiempo) vs «построят» (СВ, se construirá y se terminará). El impersonal pasado con СВ es muy frecuente en textos históricos y periodísticos: «университет основали в 1755 году», «автомобиль сделали во Франции», «выставку открыли в Москве» — el agente queda implícito y el foco recae en el objeto y la fecha. Por eso el Урок 6, dedicado a Moscú (su metro, sus plazas, su historia), recurre constantemente al обобщённо-личное: «в Москве строят новые районы», «на Красной площади всегда гуляют», «метро подарили москвичам в 2003».",
        en: "Spanish uses the reflexive 'se' for impersonal sentences. Russian does NOT use the -ся particle for this: it uses the verb directly in the 3rd person plural without a subject.\n\nWhat is inevitable is the НСВ/СВ aspect contrast. НСВ presents the action as PROCESS or habit; СВ as concrete RESULT. The impersonal past with СВ is very frequent in historical and journalistic texts: «университет основали в 1755 году».",
      },
      table: {
        caption: {
          es: "Обобщённо-личное + aspecto НСВ/СВ: строят(НСВ)/построили(СВ)/будут строить·построят",
          en: "Generalized-personal + aspect НСВ/СВ",
        },
        headers: [
          { es: "tiempo/aspecto", en: "tense/aspect" },
          { es: "forma (3.ª pl.)", en: "form (3rd pl.)" },
          { es: "sentido", en: "meaning" },
          { es: "ejemplo", en: "example" },
        ],
        rows: [
          { label: { es: "НСВ presente", en: "НСВ present" }, cells: ["строят, пишут, сообщают", "proceso habitual", "строят новые станции метро"] },
          { label: { es: "СВ pasado", en: "СВ past" }, cells: ["построили, написали", "resultado concreto", "МГУ основали в 1755 году"] },
          { label: { es: "НСВ futuro", en: "НСВ future" }, cells: ["будут строить", "proceso futuro", "будут строить новый район"] },
          { label: { es: "СВ futuro", en: "СВ future" }, cells: ["построят", "resultado futuro", "построят новую станцию"] },
          { label: { es: "con sujeto", en: "with subject" }, cells: ["3.ª sg/pl con sujeto", "agente específico", "Ломоносов основал МГУ"] },
          { label: { es: "impersonal", en: "impersonal" }, cells: ["3.ª pl. sin sujeto", "= se", "МГУ основали в 1755"] },
        ],
      },
      examples: [
        { ru: "Каждый год в Москве строят новые станции метро.", es: "Cada año se construyen nuevas estaciones de metro en Moscú.", en: "Every year new metro stations are built in Moscow." },
        { ru: "Московский университет основали в 1755 году.", es: "La Universidad de Moscú fue fundada en 1755.", en: "Moscow University was founded in 1755." },
        { ru: "Первое в мире метро построили в Лондоне в 1863 году.", es: "El primer metro del mundo se construyó en Londres en 1863.", en: "The world's first metro was built in London in 1863." },
        { ru: "В газетах пишут об экологических проблемах.", es: "En los periódicos se escribe sobre problemas ecológicos.", en: "Newspapers write about environmental problems." },
        { ru: "По радио сообщают последние новости и прогноз погоды.", es: "Por radio se comunican las últimas noticias y el pronóstico del tiempo.", en: "The radio reports the latest news and the weather forecast." },
        { ru: "В этом районе будут строить новые жилые дома.", es: "En este barrio se construirán nuevos bloques de viviendas.", en: "New residential buildings will be built in this district." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa con «fundar».", en: "Complete with 'to found'." },
          ru: "МГУ ___ в 1755 году.",
          options: ["основали", "основал", "основают", "основывают"],
          answer: "основали",
          explanation: { es: "Regla: Para «se fundó» no hay sujeto: el verbo va en pasado de tercera persona del plural y sin «-ся»: «МГУ основали в 1755 году».\nAsí se ve: «МГУ основали в 1755 году.»", en: "Rule: There is no subject: the verb goes in the past, third person plural, and without «-ся»: «МГУ основали в 1755 году».\nLike this: 'МГУ основали в 1755 году.'" },
          trap: { es: "Ojo: «Основают» sería futuro del perfectivo y «основывают» presente del imperfectivo (proceso); fundar es un hecho acabado: «основали».", en: "Watch out: «Основают» would be the perfective future and «основывают» the imperfective present (process); founding is a finished event: «основали»." },
        },
        {
          prompt: { es: "Completa con «escribir».", en: "Complete with 'to write'." },
          ru: "в газетах ___ о проблемах.",
          options: ["пишут", "напишут", "написали", "писал"],
          answer: "пишут",
          explanation: { es: "Regla: la oración de persona generalizada (sin sujeto: «lo hacen») usa la tercera persona de plural en presente: «в газетах пишут».\nAsí se ve: «В газетах пишут о проблемах.»", en: "Rule: the generalized-person sentence (no subject: “they do it”) uses the third person plural in the present: «в газетах пишут».\nLike this: 'В газетах пишут о проблемах.'" },
          trap: { es: "Ojo: «напишут» y «написали» son del verbo perfectivo (escribir y terminar), y «писал» está en singular: la frase no tiene sujeto y pide presente de plural.", en: "Watch out: «напишут» and «написали» belong to the perfective verb (to write and finish), and «писал» is singular: the sentence has no subject and takes a present plural." },
        },
        {
          prompt: { es: "Completa con «construir».", en: "Complete with 'to build'." },
          ru: "новую станцию ___ в 2005.",
          options: ["построили", "построят", "будут строить", "строят"],
          answer: "построили",
          explanation: { es: "Regla: Con «в 2005» la frase habla del pasado y no hay sujeto: pasado del perfectivo sin «-ся»: «построили».\nAsí se ve: «новую станцию построили в 2005.»", en: "Rule: With «в 2005» the sentence is about the past and has no subject: perfective past without «-ся»: «построили».\nLike this: 'новую станцию построили в 2005.'" },
          trap: { es: "Ojo: «Построят» sería futuro; con «в 2005» la frase habla del pasado, así que el verbo va en pasado: «построили».", en: "Watch out: «Построят» would be future; with «в 2005» the sentence talks about the past, so the verb goes in the past: «построили»." },
        },
      ],
    },

    // ---- 6.4 который во множ. числе (6 casos por función) ----
    {
      id: "b2l6-kotoryj-plural",
      title: {
        es: "который во множ. числе (6 casos por función: которые/которых/которым/которыми)",
        en: "который in plural (6 cases by function)",
      },
      ruleStructured: {
        lead: {
          es: "El relativo «который» se declina en plural como un adjetivo: toma el género (ahora solo pl) y número del ANTECEDENTE, pero el CASO lo decide su FUNCIÓN en la subordinada. Formas pl: И. «которые», Р. «которых», Д. «которым», В. «которых(anim)/которые(inanim)», Т. «которыми», П. «(о) которых». «друзья, которые приехали» (И.), «от которых получаю письма» (Р.), «к которым ездил» (Д.), «которых люблю» (В. anim=Р.), «с которыми отдыхал» (Т.), «о которых рассказывал» (П.).",
          en: "The relative «который» declines in plural like an adjective: it takes the number of the antecedent, but the case is decided by its FUNCTION. Forms: Nom «которые», Gen «которых», Dat «которым», Instr «которыми», Prep «(о) которых».",
        },
        points: [
          { tag: { es: "И. pl которые", en: "Nom pl которые" }, text: { es: "«друзья, которые приехали из Петербурга». sujeto de la subordinada.", en: "«друзья, которые приехали». subject." } },
          { tag: { es: "Р. pl которых", en: "Gen pl которых" }, text: { es: "«друзья, от которых я получаю письма». de + Р.", en: "«от которых». from + gen." } },
          { tag: { es: "Д. pl которым", en: "Dat pl которым" }, text: { es: "«друзья, к которым я ездил в гости». к + Д.", en: "«к которым». to + dat." } },
          { tag: { es: "В. pl которых/которые", en: "Acc pl которых/которые" }, text: { es: "animado = «которых» («друзей, которых люблю»); inanimado = «которые» («дома, которые вижу»).", en: "animate «которых»; inanimate «которые»." } },
          { tag: { es: "Т. pl которыми", en: "Instr pl которыми" }, text: { es: "«друзья, с которыми я отдыхал на море». с + Т.", en: "«с которыми». with + instr." } },
          { tag: { es: "П. pl которых", en: "Prep pl которых" }, text: { es: "«друзья, о которых я рассказывал вам». о + П.", en: "«о которых». about + prep." } },
          { tag: { es: "por función", en: "by function" }, text: { es: "El caso lo da la preposición/función en la subordinada: от→Р., к→Д., с→Т., о→П., sujeto→И., objeto anim→В.=Р.", en: "Case by the preposition/function: от→gen., к→dat., с→instr., о→prep." } },
        ],
      },
      rule: {
        es: "El pronombre relativo «который», ya declinado en singular en los Уроки 1-5, se declina ahora en PLURAL siguiendo las mismas terminaciones que el adjetivo plural. La regla no cambia: «который» toma el NÚMERO (y en singular el género) del ANTECEDENTE — la palabra a la que retoma —, pero el CASO lo decide su FUNCIÓN dentro de la oración subordinada. La Tabla 4 del libro ilustra los seis casos con el antecedente «друзья» (amigos, animado pl): NOMINATIVO pl: «Недавно я встретился с друзьями, которые приехали в Москву из Петербурга» (los amigos QUE vinieron — sujeto de la subordinada, И. pl «которые»); GENITIVO pl: «Это мои старые друзья, от которых я часто получаю письма» (los amigos DE los que recibo cartas — от + Р. pl «которых»); DATIVO pl: «Мне нравятся мои друзья, к которым летом я ездил в гости» (los amigos A los que voy de visita — к + Д. pl «которым»); ACUSATIVO pl: «Я сделал видеофильм о друзьях, которых я очень люблю» (los amigos A los que quiero — animado, В.=Р. pl «которых»); ТВОРИТЕЛЬНЫЙ pl: «Познакомьтесь с моими друзьями, с которыми я отдыхал на море» (los amigos CON los que descansaba — с + Т. pl «которыми»); ПРЕДЛОЖНЫЙ pl: «Вот фотографии моих друзей, о которых я часто рассказывал вам» (los amigos SOBRE los que os contaba — о + П. pl «которых»). Las terminaciones son: И. «которые» (-ые/-ие), Р. «которых» (-ых/-их), Д. «которым» (-ым/-им), В. animado «которых» (=Р.) / inanimado «которые» (=И.), Т. «которыми» (-ыми/-ими), П. «которых» (-ых/-их). Para antecedentes INANIMADOS (cosas), el acusativo toma la forma del nominativo: «дома, которые я вижу» (los edificios que veo — В.=И. «которые»), frente a «друзей, которых я вижу» (los amigos que veo — В.=Р. «которых»). La trampa del hispanohablante es triple: (1) dejar «который» en nominativo sin declinar («друзья, от который я получаю письма» en vez de «от которых»), calco del español «amigos de los que» donde «que» no se declina; (2) confundir las terminaciones pl -ые/-их/-им/-ыми/-их del adjetivo/relativo; (3) usar «который» cuando el antecedente es una persona y el español emplearía «quien» («los amigos con quienes hablé» → «друзья, с которыми я говорил», no «с кто»).",
        en: "The relative «который», already declined in the singular in Lessons 1-5, now declines in the PLURAL following the same endings as the plural adjective. The rule does not change: «который» takes the NUMBER of the antecedent, but the case is decided by its FUNCTION. The six cases with the antecedent «друзья»: Nom «которые» (subject), Gen «от которых» (от+gen.), Dat «к которым» (к+dat.), Acc «которых» (animate=gen.), Instr «с которыми» (с+instr.), Prep «о которых» (о+prep.). Endings: Nom -ые/-ie, Gen -ых/-их, Dat -ым/-im, Acc animate=Gen / inanimate=Nom, Instr -ыми/-ими, Prep -ых/-их. The trap: (1) leaving «который» undeclined; (2) confusing the plural endings; (3) using «кто» instead of «который» for people.",
      },
      why: {
        es: "El español usa «que» (invariable) o «quien/quienes» (para personas) sin declinar: «los amigos que vinieron», «los amigos de los que recibo cartas», «los amigos con quienes hablé». El ruso emplea «который» como un adjetivo-relativo plenamente declinable: concuerda en número con el antecedente y se pone en el caso que su función en la subordinada exige. Es el mismo principio de los Уроки 1-5 (singular), trasladado al plural.\n\nLo inevitable es que el caso de «который» lo decide la FUNCIÓN, no el antecedente. «друзья, от которых я получаю письма»: el antecedente «друзья» es И. pl (sujeto de la principal «это мои друзья»), pero в subordinate который hace de «от кого?» (¿de quién? — genitivo con «от»), así que va en «от которых» (Р. pl). Y como «друзья» es animado, el acusativo también copia al genitivo: «друзей, которых я люблю» (В.=Р.). La utilidad del relativo es COMPRIMIR dos frases en una: «Недавно я встретился с друзьями. Мои друзья приехали из Петербурга.» → «Недавно я встретился с друзьями, которые приехали из Петербурга.» El Урок 6 practica esta compresión con el vocabulario urbano: «в Москве строят дома, из окон которых можно увидеть весь город» (cuyas ventanas), «улицы, по которым мы гуляли» (por las que paseamos), «города, в которых мы были» (en los que estuvimos). Cada preposición arrastra a «который» a su caso: по + Д. («по которым»), в + П. («в которых»), из + Р. («из которых»), с + Т. («с которыми»).",
        en: "Spanish uses 'que' (invariable) or 'quien/quienes' (for people) without declining. Russian uses «который» as a fully declinable relative adjective: it agrees in number with the antecedent and takes the case its function requires.\n\nWhat is inevitable is that the case of «который» is decided by FUNCTION. The relative COMPRESSES two sentences into one. Each preposition drags «который» to its case.",
      },
      table: {
        caption: {
          es: "который plural (6 casos por función): которые/которых/которым/которыми/о которых",
          en: "который plural (6 cases by function)",
        },
        headers: [
          { es: "caso", en: "case" },
          { es: "forma pl", en: "form pl" },
          { es: "preposición", en: "preposition" },
          { es: "ejemplo", en: "example" },
        ],
        rows: [
          { label: { es: "И. (1)", en: "Nom (1)" }, cells: ["которые", "— (sujeto)", "друзья, которые приехали"] },
          { label: { es: "Р. (2)", en: "Gen (2)" }, cells: ["которых", "от / из / для", "друзья, от которых письма"] },
          { label: { es: "Д. (3)", en: "Dat (3)" }, cells: ["которым", "к / по", "друзья, к которым ездил"] },
          { label: { es: "В. (4)", en: "Acc (4)" }, cells: ["которых(anim)/которые(inanim)", "—", "друзей, которых люблю"] },
          { label: { es: "Т. (5)", en: "Instr (5)" }, cells: ["которыми", "с / за / над", "друзья, с которыми отдыхал"] },
          { label: { es: "П. (6)", en: "Prep (6)" }, cells: ["которых", "о / в / на", "друзья, о которых рассказывал"] },
        ],
      },
      examples: [
        { ru: "Недавно я встретился с друзьями, которые приехали из Петербурга.", es: "Hace poco me encontré con unos amigos que vinieron de Petersburgo.", en: "Recently I met with friends who came from Petersburg." },
        { ru: "Это мои старые друзья, от которых я часто получаю письма.", es: "Estos son mis viejos amigos, de los que a menudo recibo cartas.", en: "These are my old friends, from whom I often receive letters." },
        { ru: "Мне нравятся мои друзья, к которым летом я ездил в гости.", es: "Me gustan mis amigos, a los que en verano fui de visita.", en: "I like my friends, whom I visited in the summer." },
        { ru: "Я сделал видеофильм о друзьях, которых я очень люблю.", es: "Hice un vídeo sobre unos amigos a los que quiero mucho.", en: "I made a video about friends whom I love very much." },
        { ru: "Познакомьтесь с моими друзьями, с которыми я отдыхал на море.", es: "Conoced a mis amigos, con los que descansaba en el mar.", en: "Meet my friends, with whom I vacationed at the sea." },
        { ru: "Вот фотографии моих друзей, о которых я часто рассказывал вам.", es: "Aquí están las fotos de mis amigos, de los que a menudo os hablaba.", en: "Here are photos of my friends, about whom I often told you." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa con «который».", en: "Complete with 'который'." },
          ru: "друзья, от ___ получаю письма.",
          options: ["которых", "которые", "которым", "которыми"],
          answer: "которых",
          explanation: { es: "Regla: «Который» toma el caso que pide la preposición: «от» rige genitivo, y el genitivo plural acaba en -их: «от которых».\nAsí se ve: «друзья, от которых получаю письма.»", en: "Rule: «Который» takes the case required by the preposition: «от» governs the genitive, and the genitive plural ends in -их: «от которых».\nLike this: 'друзья, от которых получаю письма.'" },
          trap: { es: "Ojo: «От которые» dejaría «который» en nominativo; la preposición «от» rige genitivo, y el plural es «которых».", en: "Watch out: «От которые» would leave «который» in the nominative; the preposition «от» governs the genitive, and the plural is «которых»." },
        },
        {
          prompt: { es: "Completa con «который».", en: "Complete with 'который'." },
          ru: "друзья, с ___ отдыхал.",
          options: ["которыми", "которые", "которых", "которым"],
          answer: "которыми",
          explanation: { es: "Regla: «Который» toma el caso que pide la preposición: «с» rige instrumental, y el instrumental plural acaba en -ыми: «с которыми».\nAsí se ve: «друзья, с которыми отдыхал.»", en: "Rule: «Который» takes the case required by the preposition: «с» governs the instrumental, and the instrumental plural ends in -ыми: «с которыми».\nLike this: 'друзья, с которыми отдыхал.'" },
          trap: { es: "Ojo: «С которых» sería genitivo; aquí «с» significa acompañamiento y rige instrumental: «с которыми».", en: "Watch out: «С которых» would be genitive; here «с» means accompaniment and governs the instrumental: «с которыми»." },
        },
        {
          prompt: { es: "Completa con «который».", en: "Complete with 'который'." },
          ru: "друзья, к ___ ездил.",
          options: ["которым", "которые", "которых", "которыми"],
          answer: "которым",
          explanation: { es: "Regla: «Который» toma el caso que pide la preposición: «к» rige dativo, y el dativo plural acaba en -ым: «к которым».\nAsí se ve: «друзья, к которым ездил.»", en: "Rule: «Который» takes the case required by the preposition: «к» governs the dative, and the dative plural ends in -ым: «к которым».\nLike this: 'друзья, к которым ездил.'" },
          trap: { es: "Ojo: «К которые» dejaría el nominativo; la preposición «к» rige dativo, y el plural es «которым».", en: "Watch out: «К которые» would leave the nominative; the preposition «к» governs the dative, and the plural is «которым»." },
        },
      ],
    },

    // ---- 6.5 Condicional «если…, то…» (real + irreal) ----
    {
      id: "b2l6-conditional-esli",
      title: {
        es: "Condicional «если…, то…»: real (futuro) + irreal (бы + pasado)",
        en: "Conditional «если…, то…»: real (future) + irreal (бы + past)",
      },
      ruleStructured: {
        lead: {
          es: "La oración condicional rusa usa «если…, (то)…» (si…, entonces…). DOS tipos: REAL — «Если друг сдаст экзамены, то он поступит в институт» (condición posible, futuro en ambas cláusulas); IRREAL — «Если бы вы много занимались, то вы сдали бы экзамены» (condición hipotética, «бы + pasado» en AMBAS cláusulas). La partícula «бы» puede ir después de «если» (если бы) o del verbo (занимались бы).",
          en: "The Russian conditional uses «если…, (то)…». TWO types: REAL — future in both clauses; IRREAL — «бы + past» in BOTH clauses.",
        },
        points: [
          { tag: { es: "если…, то…", en: "если…, то…" }, text: { es: "Conjunciones: «если» (si) + «то» (entonces, opcional).", en: "Conjunctions: «если» (if) + «то» (then, optional)." } },
          { tag: { es: "real: futuro", en: "real: future" }, text: { es: "«Если друг сдаст экзамены, то он поступит в институт». condición posible → futuro en ambas.", en: "«Если сдаст, поступит». possible → future in both." } },
          { tag: { es: "real: pasado", en: "real: past" }, text: { es: "«Если друг сдал экзамены, он поступил». condición cumplida → pasado en ambas.", en: "«Если сдал, поступил». fulfilled → past in both." } },
          { tag: { es: "irreal: бы+pasado", en: "irreal: бы+past" }, text: { es: "«Если бы вы занимались, то вы сдали бы». hipotético → бы + V-pasado en AMBAS.", en: "«Если бы занимались, сдали бы». hypothetical → бы + V-past in BOTH." } },
          { tag: { es: "posición de бы", en: "position of бы" }, text: { es: "«если бы приехал» / «если приехал бы» — бы flexible tras если o verbo.", en: "«если бы приехал» / «если приехал бы» — бы flexible." } },
          { tag: { es: "то opcional", en: "то optional" }, text: { es: "«Если сдаст, (то) поступит». «то» se omite a menudo en la lengua hablada.", en: "«Если сдаст, (то) поступит». «то» often omitted." } },
        ],
      },
      rule: {
        es: "Урок 6 introduce la oración condicional con «если…, (то)…» (si…, entonces…). Hay DOS tipos según la realidad de la condición. CONDICIÓN REAL (posible/cumplida): la prótasis con «если» lleva el tiempo que corresponde a la realidad — futuro si es posible («Если мой друг сдаст экзамены, то он поступит в институт» — si mi amigo aprueba los exámenes, entrará en el instituto, futuro en AMBAS cláusulas), pasado si ya se cumplió («Если мой друг сдал экзамены, он поступил в институт» — si mi amigo aprobó, entró), presente si es habitual («Если вы хотите поступить в институт, сдавайте экзамены» — si queréis entrar, dad los exámenes). La regla clave del condicional real ruso es que usa el FUTURO (no el subjuntivo como el español «si aprobara») para las condiciones posibles: «если сдаст… поступит» (si aprueba, entrará). CONDICIÓN IRREAL (hipotética/contraria a los hechos): se construye con la partícula «бы» (que expresa el modo subjuntivo/condicional) MÁS el verbo en PASADO, en AMBAS cláusulas: «Если бы вы много занимались, то вы сдали бы экзамены хорошо» (si ustedes hubieran estudiado mucho, habrían aprobado bien), «Если бы вы через неделю поехали в Петербург, я дал бы вам путеводитель» (si la próxima semana fueran a Petersburgo, les daría una guía), «Если бы я приехал в Петербург, я бы посмотрел Эрмитаж» (si yo llegara a Petersburgo, vería el Hermitage). La partícula «бы» es flexible en posición: puede ir justo después de «если» («если бы приехал»), después del verbo («если приехал бы»), o después de otro elemento destacado («если бы я приехал»). La conjunción «то» (entonces) es OPCIONAL y se omite frecuentemente en la lengua hablada: «Если сдаст, поступит» (sin «то»). La trampa del hispanohablante es triple: (1) usar el subjuntivo español en la prótasis real («если сдал бы» en vez de «если сдаст» — el condicional real ruso usa futuro, no subjuntivo); (2) poner «бы» en una sola cláusula («если бы занимался, сдал экзамен» en vez de «если бы занимался, сдал бы» — el irreal requiere «бы» en AMBAS); (3) usar el presente en el irreal («если бы занимается» en vez de «если бы занимался» — «бы» siempre va con PASADO).",
        en: "Lesson 6 introduces the conditional «если…, (то)…». TWO types. REAL condition: the «если» clause uses the tense matching reality — future if possible («Если сдаст, поступит» — future in BOTH), past if fulfilled, present if habitual. The key rule: the real Russian conditional uses the FUTURE (not the subjunctive) for possible conditions. IRREAL condition: built with the particle «бы» + the verb in the PAST, in BOTH clauses: «Если бы занимались, сдали бы». The «бы» is flexible in position. «то» is OPTIONAL. The trap: (1) subjunctive in the real protasis; (2) «бы» in only one clause; (3) present with «бы» instead of past.",
      },
      why: {
        es: "El español distingue tres niveles de condicional con tiempos y modos distintos: «si aprueba, entrará» (real, indicativo), «si aprobara, entraría» (potencial, subjuntivo + condicional), «si hubiera aprobado, habría entrado» (irreal pasado, subjuntivo pluscuamperfecto + condicional compuesto). El ruso simplifica en DOS niveles con un mecanismo distinto: REAL → futuro en ambas cláusulas («если сдаст, поступит»), IRREAL → «бы + pasado» en ambas («если бы сдал, поступил бы»). No hay un «modo subjuntivo» con terminaciones propias como en español; el irreal se marca con la partícula «бы» pegada al pasado.\n\nLo inevitable es la dupla «бы + pasado» en el irreal. La partícula «бы» (que viene de la forma breve del pasado «быть») convierte cualquier verbo en pasado en un hipotético: «занимался» (estudiaba, pasado real) → «занимался бы» (estudiaría, hipotético). Y como el irreal describe una condición Y su consecuencia ambas contrarias a los hechos, AMBAS cláusulas llevan «бы»: «если бы занимался» (si hubiera estudiado) + «сдал бы» (habría aprobado). La posición libre de «бы» refleja su naturaleza de clítico enfático: se pega al elemento que se quiere destacar — «если БЫ я приехал» (énfasis en la hipótesis), «если я БЫ приехал» (énfasis en el sujeto), «если я приехал БЫ» (énfasis en la acción). El condicional real con futuro es más directo que el español: ruso dice «если будешь много заниматься, хорошо сдашь» (literal: si vas a estudiar mucho, aprobarás bien), donde el español usaría presente + futuro («si estudias mucho, aprobarás»). Por eso el Урок 6, dedicado a planes y situaciones hipotéticas («если вы приедете в незнакомый город», «если бы мне подарили автомобиль»), recurre al condicional en sus dos formas.",
        en: "Spanish distinguishes three conditional levels with different tenses and moods. Russian simplifies into TWO levels: REAL → future in both clauses; IRREAL → «бы + past» in both. There is no subjunctive mood with its own endings; the irreal is marked with the particle «бы» attached to the past.\n\nWhat is inevitable is the «бы + past» pair in the irreal. The «бы» converts any past verb into a hypothetical. And since the irreal describes both a condition AND its consequence contrary to fact, BOTH clauses carry «бы».",
      },
      table: {
        caption: {
          es: "Condicional «если…, то…»: real (futuro/pasado) + irreal (бы + pasado en ambas)",
          en: "Conditional «если…, то…»: real + irreal",
        },
        headers: [
          { es: "tipo", en: "type" },
          { es: "prótasis (если)", en: "protasis (если)" },
          { es: "apódosis (то)", en: "apodosis (то)" },
          { es: "ejemplo", en: "example" },
        ],
        rows: [
          { label: { es: "real posible", en: "real possible" }, cells: ["если + futuro", "то + futuro", "Если сдаст, то поступит"] },
          { label: { es: "real cumplido", en: "real fulfilled" }, cells: ["если + pasado", "то + pasado", "Если сдал, то поступил"] },
          { label: { es: "real habitual", en: "real habitual" }, cells: ["если + presente", "то + presente/imp.", "Если хочешь, сдавай"] },
          { label: { es: "irreal", en: "irreal" }, cells: ["если бы + pasado", "то + V-pasado + бы", "Если бы занимались, сдали бы"] },
          { label: { es: "то opcional", en: "то optional" }, cells: ["—", "omisible", "Если сдаст, поступил"] },
        ],
      },
      examples: [
        { ru: "Если мой друг сдаст экзамены, то он поступит в институт.", es: "Si mi amigo aprueba los exámenes, entrará en el instituto.", en: "If my friend passes the exams, he will enter the institute." },
        { ru: "Если вы будете много заниматься, то вы хорошо сдадите экзамены.", es: "Si ustedes estudian mucho, aprobarán bien los exámenes.", en: "If you study a lot, you will pass the exams well." },
        { ru: "Если бы вы много занимались, то вы сдали бы экзамены хорошо.", es: "Si ustedes hubieran estudiado mucho, habrían aprobado bien.", en: "If you had studied a lot, you would have passed well." },
        { ru: "Если бы я приехал в Петербург, я бы посмотрел Эрмитаж.", es: "Si yo llegara a Petersburgo, vería el Hermitage.", en: "If I came to Petersburg, I would see the Hermitage." },
        { ru: "Если вы через неделю поедете в Петербург, я дам вам путеводитель.", es: "Si la semana que viene vais a Petersburgo, os daré una guía.", en: "If you go to Petersburg next week, I will give you a guidebook." },
        { ru: "Если бы мне подарили автомобиль, я бы ездил на работу на нём.", es: "Si me regalaran un coche, iría a trabajar en él.", en: "If they gave me a car, I would drive to work in it." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa con «сдать».", en: "Complete with 'сдать' (to pass an exam)." },
          ru: "Если друг ___ экзамены, поступит.",
          options: ["сдаст", "сдал", "сдал бы", "сдаёт"],
          answer: "сдаст",
          explanation: { es: "Regla: Condicional real: la condición puede cumplirse y las dos partes van en futuro; «сдать» en futuro del perfectivo es «сдаст».\nAsí se ve: «Если друг сдаст экзамены, поступит.»", en: "Rule: Real conditional: the condition can come true and both parts go in the future; «сдать» in the perfective future is «сдаст».\nLike this: 'Если друг сдаст экзамены, поступит.'" },
          trap: { es: "Ojo: «Сдал бы» sería la parte irreal («бы»); aquí la condición puede cumplirse y las dos partes van en futuro: «сдаст».", en: "Watch out: «Сдал бы» would be the unreal part («бы»); here the condition can come true and both parts go in the future: «сдаст»." },
        },
        {
          prompt: { es: "Completa con «приехать».", en: "Complete with 'приехать' (to arrive)." },
          ru: "Если бы я ___ в Петербург, посмотрел бы Эрмитаж.",
          options: ["приехал", "приеду", "приезжал бы", "приезжает"],
          answer: "приехал",
          explanation: { es: "Regla: Condicional irreal: «бы» más pasado en las dos partes; tras «если бы» el verbo va en pasado: «если бы я приехал».\nAsí se ve: «Если бы я приехал в Петербург, посмотрел бы Эрмитаж.»", en: "Rule: Unreal conditional: «бы» plus the past in both parts; after «если бы» the verb goes in the past: «если бы я приехал».\nLike this: 'Если бы я приехал в Петербург, посмотрел бы Эрмитаж.'" },
          trap: { es: "Ojo: «Приеду» sería futuro; en el irreal el verbo de «если бы» va en pasado, porque la condición no se cumple: «приехал».", en: "Watch out: «Приеду» would be future; in the unreal conditional the verb of «если бы» goes in the past, because the condition does not come true: «приехал»." },
        },
        {
          prompt: { es: "Completa con «сдать».", en: "Complete with 'сдать' (to pass an exam)." },
          ru: "Если бы занимались, то ___ бы экзамены.",
          options: ["сдали", "сдадут", "сдали бы", "сдают"],
          answer: "сдали",
          explanation: { es: "Regla: En el irreal «бы» aparece en las dos partes; como ya está en «если бы», la parte del resultado une el pasado y «бы»: «сдали бы».\nAsí se ve: «Если бы занимались, то сдали бы экзамены.»", en: "Rule: In the unreal conditional «бы» appears in both parts; since «если бы» already has it, the result part joins the past and «бы»: «сдали бы».\nLike this: 'Если бы занимались, то сдали бы экзамены.'" },
          trap: { es: "Ojo: «Сдадут» sería futuro; en la parte del resultado el pasado lleva su propio «бы»: «сдали бы».", en: "Watch out: «Сдадут» would be future; in the result part the past takes its own «бы»: «сдали бы»." },
        },
      ],
    },

    // ---- 6.6 Concesivo «хотя…» (aunque) ----
    {
      id: "b2l6-concessive-khotja",
      title: {
        es: "Concesivo «хотя…» (aunque): oración уступительная",
        en: "Concessive «хотя…» (although): concessive clause",
      },
      ruleStructured: {
        lead: {
          es: "La oración concesiva rusa usa «хотя…» (aunque) para introducir un obstáculo que NO impide la acción principal. «Хотя была холодная погода, на стадионе собралось много народа» (aunque hacía frío, se reunió mucha gente en el estadio), «Мы заблудились, хотя уже неплохо знали город» (nos perdimos, aunque ya conocíamos bien la ciudad). «Хотя» puede ir al PRINCIPIO o DESPUÉS de la principal. El verbo va en indicativo (no subjuntivo).",
          en: "The Russian concessive uses «хотя…» (although) to introduce an obstacle that does NOT prevent the main action. «Хотя» can go at the BEGINNING or AFTER the main clause. The verb is in the indicative.",
        },
        points: [
          { tag: { es: "хотя (aunque)", en: "хотя (although)" }, text: { es: "Conjunción concesiva: introduce un obstáculo que no impide la principal.", en: "Concessive conjunction: an obstacle that does not prevent the main." } },
          { tag: { es: "posición", en: "position" }, text: { es: "«Хотя была погода, собрались» (principio) o «Собрались, хотя была погода» (después).", en: "«Хотя..., ...» or «..., хотя...»." } },
          { tag: { es: "indicativo", en: "indicative" }, text: { es: "Verbo en indicativo (pasado/presente/futuro real), NO subjuntivo.", en: "Verb in indicative, not subjunctive." } },
          { tag: { es: "coma", en: "comma" }, text: { es: "Coma obligatoria antes de «хотя» cuando va después: «заблудились, хотя знали».", en: "Mandatory comma before «хотя» when it follows." } },
          { tag: { es: "pesar de + Т.", en: "despite + instr." }, text: { es: "Variante: «несмотря на» (a pesar de) + acusativo, más formal.", en: "Variant: «несмотря на» (despite) + accusative." } },
        ],
      },
      rule: {
        es: "Урок 6 introduce la oración concesiva (уступительная) con la conjunción «хотя» (aunque). «Хотя» presenta un HECHO que podría impedir o dificultar la acción principal, pero que NO la impide: la principal se cumple a pesar de ello. Ejemplos del libro: «Хотя была холодная и дождливая погода, на стадионе собралось много народа» (aunque hacía frío y llovía, se reunió mucha gente en el estadio — el mal tiempo no impidió la reunión), «Хотя билеты в Большой театр стоят дорого, там никогда не бывает свободных мест» (aunque las entradas del Bolshói son caras, nunca hay localidades libres — el precio no impide el lleno), «Мы заблудились, хотя уже неплохо знали город» (nos perdimos, aunque ya conocíamos bien la ciudad — el conocimiento no impidió perderse), «Многие люди не могут бросить курить, хотя они знают, что курение опасно для здоровья» (muchas personas no pueden dejar de fumar, aunque saben que fumar es peligroso para la salud — el saber no impide el vicio). La posición de «хотя» es libre: puede abrir la frase («Хотя была погода, собрались») o seguir a la principal («Собрались, хотя была погода»); en este segundo caso la coma antes de «хотя» es obligatoria. El verbo de la concesiva va en INDICATIVO (pasado, presente o futuro reales), no en subjuntivo, porque «хотя» presenta un hecho REAL, no hipotético. Existe una variante más formal «несмотря на» (a pesar de) que rige ACUSATIVO: «несмотря на холодную погоду» (a pesar del frío), «несмотря на то что…» (a pesar de que + frase). La trampa del hispanohablante es doble: (1) usar el subjuntivo tras «хотя» («хотя бы холодно» en vez de «хотя было холодно» — el ruso usa indicativo porque el hecho es real), calco del español «aunque haga frío» con subjuntivo cuando el hecho es hipotético; (2) olvidar la coma antes de «хотя» cuando va en segunda posición («заблудились хотя знали» sin coma).",
        en: "Lesson 6 introduces the concessive sentence with «хотя» (although). «Хотя» presents a FACT that could impede the main action but does NOT. Examples: «Хотя была холодная погода, на стадионе собралось много народа», «Мы заблудились, хотя уже неплохо знали город». The position of «хотя» is free; when it follows the main clause, the comma is mandatory. The verb is in the INDICATIVE (real fact), not the subjunctive. Variant: «несмотря на» (despite) + accusative. The trap: (1) subjunctive after «хотя»; (2) missing the comma.",
      },
      why: {
        es: "El español usa «aunque» con dos modos según la realidad del hecho: «aunque llueve» (indicativo, llueve de hecho) vs «aunque llueva» (subjuntivo, no llueve o no se sabe). El ruso NO distingue: «хотя» siempre va con INDICATIVO porque presenta un hecho real que no impide la principal. Si el hecho es hipotético o irreal, el ruso usa otra construcción («даже если бы» — incluso si fuera). Así, «хотя было холодно» cubre tanto «aunque hacía frío» (real) como cualquier matiz concesivo sobre un hecho cumplido.\n\nLo inevitable es la coma y el indicativo. La coma antes de «хотя» (en segunda posición) separa las dos cláusulas concesivas, igual que en español. Y el indicativo afirma la realidad del obstáculo: «хотя билеты стоят дорого» (las entradas son caras, hecho) → «nunca no бывает свободных мест» (nunca hay localidades libres, a pesar de ello). El Урок 6 emplea «хотя» en contextos cotidianos de Moscú: «Хотя мои друзья предупредили меня о своём приезде заранее, я не успел подготовиться» (aunque mis amigos me avisaron de su llegada con antelación, no me dio tiempo a prepararme), «Хотя Парк Победы находится далеко, мы поехали туда» (aunque el Parque de la Victoria está lejos, fuimos allí). La concesiva añade un matiz de tenacidad o sorpresa: la principal ocurre CONTRA lo esperado. Por eso aparece en textos narrativos («мы заблудились, хотя знали город») y argumentativos («не могут бросить курить, хотя знают que опасно»). La variante «несмотря на» (a pesar de) + acusativo es más formal y compacta: «несмотря на дождь, собрались» = «хотя был дождь, собрались».",
        en: "Spanish uses 'aunque' with two moods depending on the reality of the fact: indicative (real) vs subjunctive (hypothetical). Russian does NOT distinguish: «хотя» always goes with the INDICATIVE because it presents a real fact. If the fact is hypothetical, Russian uses another construction.\n\nWhat is inevitable is the comma and the indicative. The comma before «хотя» separates the two concessive clauses. And the indicative affirms the reality of the obstacle.",
      },
      table: {
        caption: {
          es: "Concesivo «хотя…» (aunque): posición + indicativo + variante «несмотря на»",
          en: "Concessive «хотя…»: position + indicative + variant «несмотря на»",
        },
        headers: [
          { es: "uso", en: "use" },
          { es: "construcción", en: "construction" },
          { es: "modo", en: "mood" },
          { es: "ejemplo", en: "example" },
        ],
        rows: [
          { label: { es: "хотя + frase", en: "хотя + clause" }, cells: ["хотя + indic.", "indicativo", "Хотя было холодно, собрались"] },
          { label: { es: "posición 2", en: "position 2" }, cells: ["principal, хотя + indic.", "coma obligatoria", "Заблудились, хотя знали город"] },
          { label: { es: "несмотря на + В.", en: "несмотря на + acc." }, cells: ["несмотря на + acus.", "a pesar de", "несмотря на дождь, собрались"] },
          { label: { es: "несмотря на то что", en: "несмотря на то что" }, cells: ["несмотря на то, что + frase", "a pesar de que", "несмотря на то, что было холодно"] },
        ],
      },
      examples: [
        { ru: "Хотя была холодная и дождливая погода, на стадионе собралось много народа.", es: "Aunque hacía frío y llovía, se reunió mucha gente en el estadio.", en: "Although the weather was cold and rainy, many people gathered at the stadium." },
        { ru: "Мы заблудились, хотя уже неплохо знали город.", es: "Nos perdimos, aunque ya conocíamos bien la ciudad.", en: "We got lost, although we already knew the city well." },
        { ru: "Хотя билеты в Большой театр стоят дорого, там никогда не бывает свободных мест.", es: "Aunque las entradas del Bolshói son caras, nunca hay localidades libres.", en: "Although Bolshoi Theatre tickets are expensive, there are never free seats." },
        { ru: "Многие люди не могут бросить курить, хотя знают, что это опасно.", es: "Muchas personas no pueden dejar de fumar, aunque saben que es peligroso.", en: "Many people cannot quit smoking, although they know it is dangerous." },
        { ru: "Хотя друзья предупредили о приезде заранее, я не успел подготовиться.", es: "Aunque los amigos avisaron de su llegada con antelación, no me dio tiempo a prepararme.", en: "Although friends warned of their arrival in advance, I didn't have time to prepare." },
        { ru: "Несмотря на дождь, мы пошли гулять по бульварам Москвы.", es: "A pesar de la lluvia, fuimos a pasear por los bulevares de Moscú.", en: "Despite the rain, we went to walk along Moscow's boulevards." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa con la conjunción.", en: "Complete with the conjunction." },
          ru: "___ было холодно, собрались.",
          options: ["Хотя", "Хотя бы", "Если бы", "Несмотря"],
          answer: "Хотя",
          explanation: { es: "Regla: La concesiva abre la frase: «хотя» con el verbo en indicativo («было холодно») y detrás la parte principal: «Хотя было холодно, собрались».\nAsí se ve: «Хотя было холодно, собрались.»", en: "Rule: The concessive opens the sentence: «хотя» with the verb in the indicative («было холодно») and the main clause after it: «Хотя было холодно, собрались».\nLike this: 'Хотя было холодно, собрались.'" },
          trap: { es: "Ojo: «Хотя бы» expresa un deseo (si al menos) y «Если бы» abre una condición irreal; aquí hace falta la concesiva «хотя».", en: "Watch out: «Хотя бы» expresses a wish (if only) and «Если бы» opens an unreal condition; here the concessive «хотя» is needed." },
        },
        {
          prompt: { es: "Completa con la conjunción.", en: "Complete with the conjunction." },
          ru: "Заблудились, ___ знали город.",
          options: ["хотя", "если", "что", "потому что"],
          answer: "хотя",
          explanation: { es: "Regla: «Хотя» (aunque) introduce un obstáculo que no impide lo principal, y el verbo va en indicativo: «хотя знали город».\nAsí se ve: «Заблудились, хотя знали город.»", en: "Rule: «Хотя» (although) introduces an obstacle that does not stop the main clause, and the verb stays in the indicative: «хотя знали город».\nLike this: 'Заблудились, хотя знали город.'" },
          trap: { es: "Ojo: «Потому что» daría la causa, el sentido contrario de «aunque», y «если» abriría una condición; aquí se concede algo: «хотя».", en: "Watch out: «Потому что» would give the cause, the opposite of although, and «если» would open a condition; here something is conceded: «хотя»." },
        },
        {
          prompt: { es: "Completa con la conjunción.", en: "Complete with the conjunction." },
          ru: "___ дождь, пошли гулять.",
          options: ["Несмотря на", "Хотя бы", "Если бы", "Потому что"],
          answer: "Несмотря на",
          explanation: { es: "Regla: «несмотря на» (a pesar de) va con acusativo y admite un sustantivo solo: «несмотря на дождь»; «хотя» necesita una oración con verbo.\nAsí se ve: «Несмотря на дождь, пошли гулять.»", en: "Rule: «несмотря на» (in spite of) takes the accusative and allows a bare noun: «несмотря на дождь»; «хотя» needs a clause with a verb.\nLike this: 'Несмотря на дождь, пошли гулять.'" },
          trap: { es: "Ojo: «хотя» y «если бы» exigen un verbo después («хотя шёл дождь»), y «потому что» expresa causa, no oposición.", en: "Watch out: «хотя» and «если бы» need a verb after them («хотя шёл дождь»), and «потому что» expresses cause, not contrast." },
        },
      ],
    },
  ],

  // ---------- 2. FÓRMULAS (Речевые образцы del урока) ----------
  formulas: [
    {
      id: "b2l6-f1",
      title: { es: "«declinación plural (6 casos)» — города/городов/городам/города/городами/городах", en: "«plural declension (6 cases)»" },
      patternRu: "{И. -ые/-ие} | {Р. -ых/-их} | {Д. -ым/-им} | {В. anim=Р./inanim=И.} | {Т. -ыми/-ими} | {П. -ах/-ях}",
      pattern: {
        es: "declinación plural: И. -ые/-ие (они), Р. -ых/-их (их), Д. -ым/-им (им), В. animado=Р./inanimado=И., Т. -ыми/-ими (ими), П. -ах/-ях (о них)",
        en: "plural declension: Nom -ые/-ie, Gen -ых/-их, Dat -ым/-im, Acc animate=Gen/inanimate=Nom, Instr -ыми/-imi, Prep -ах/-ях",
      },
      slots: [
        { es: "И./Р./Д./В./Т./П. pl", en: "Nom/Gen/Dat/Acc/Instr/Prep pl" },
        { es: "pron: они/их/им/ими/о них", en: "pron: они/их/им/ими/о них" },
      ],
      examples: [
        { ru: "Мне нравятся эти старинные русские города.", es: "Me gustan estas antiguas ciudades rusas.", en: "I like these old Russian cities." },
        { ru: "Я люблю гулять по улицам, площадям, бульварам Москвы.", es: "Me gusta pasear por las calles, plazas y bulevares de Moscú.", en: "I like to walk along the streets, squares and boulevards of Moscow." },
        { ru: "Я люблю читать об улицах, площадях и памятниках Москвы.", es: "Me gusta leer sobre las calles, plazas y monumentos de Moscú.", en: "I like to read about the streets, squares and monuments of Moscow." },
      ],
    },
    {
      id: "b2l6-f2",
      title: { es: "«обобщённо-личное» + aspecto: строят(НСВ)/построили(СВ)/построят(СВ fut)", en: "«generalized-personal» + aspect: строят/построили/построят" },
      patternRu: "{3.ª pl. sin sujeto} | {НСВ: строят / будут строить} | {СВ: построили / построят}",
      pattern: {
        es: "impersonal 3.ª pl. sin sujeto (= se): НСВ presente «строят», СВ pasado «построили», futuro НСВ «будут строить» / СВ «построят»",
        en: "impersonal 3rd pl. without subject (= se): НСВ «строят», СВ «построили», future «будут строить / построят»",
      },
      slots: [
        { es: "impersonal: 3.ª pl. sin sujeto", en: "impersonal: 3rd pl. no subject" },
        { es: "aspecto: НСВ proceso / СВ resultado", en: "aspect: НСВ process / СВ result" },
      ],
      examples: [
        { ru: "Каждый год в Москве строят новые станции метро.", es: "Cada año se construyen nuevas estaciones de metro en Moscú.", en: "Every year new metro stations are built in Moscow." },
        { ru: "Московский университет основали в 1755 году.", es: "La Universidad de Moscú fue fundada en 1755.", en: "Moscow University was founded in 1755." },
        { ru: "В этом районе построят новые жилые дома.", es: "En este barrio se construirán nuevos bloques de viviendas.", en: "New residential buildings will be built in this district." },
      ],
    },
    {
      id: "b2l6-f3",
      title: { es: "«который plural por función» + «если…, то…» + «хотя…»", en: "«который plural by function» + «если…, то…» + «хотя…»" },
      patternRu: "{которые/которых/которым/которыми por función} | {если + fut, то + fut} | {если бы + past, то + past + бы} | {хотя + indic.}",
      pattern: {
        es: "который pl (которые/которых/которым/которыми por función); condicional real «если+fut, то+fut»; irreal «если бы+past, то+past+бы»; concesivo «хотя+indic.»",
        en: "который pl (by function); real cond. «если+fut, то+fut»; irreal «если бы+past, то+past+бы»; concessive «хотя+indic.»",
      },
      slots: [
        { es: "который pl por función", en: "который pl by function" },
        { es: "если real / irreal", en: "если real / irreal" },
        { es: "хотя concesivo", en: "хотя concessive" },
      ],
      examples: [
        { ru: "Это мои друзья, от которых я часто получаю письма.", es: "Estos son mis amigos, de los que a menudo recibo cartas.", en: "These are my friends, from whom I often receive letters." },
        { ru: "Если друг сдаст экзамены, то он поступит в институт.", es: "Si mi amigo aprueba los exámenes, entrará en el instituto.", en: "If my friend passes the exams, he will enter the institute." },
        { ru: "Мы заблудились, хотя уже неплохо знали город.", es: "Nos perdimos, aunque ya conocíamos bien la ciudad.", en: "We got lost, although we already knew the city well." },
      ],
    },
  ],

  // ---------- 3. SÍNTESIS ----------
  synthesis: {
    title: {
      es: "Síntesis del Урок 6: declinación plural (6 casos) + обобщённо-личное + который pl + если + хотя",
      en: "Lesson 6 synthesis: plural declension + generalized-personal + который pl + если + хотя",
    },
    paragraphs: [
      {
        es: "El Урок 6 EXTIENDE al PLURAL todo el paradigma de los seis casos (singular cerrado en Урок 5) y añade tres construcciones nuevas. La declinación plural cubre sustantivos, adjetivos y pronombres en los seis casos con terminaciones propias: И. -ые/-ие (они), Р. -ых/-их (их), Д. -ым/-им (им), В. animado=Р./inanimado=И., Т. -ыми/-ими (ими), П. -ах/-ях (о них). El acusativo plural animado copia al genitivo («вижу этих друзей») y el inanimado al nominativo («вижу эти города»). La oración обобщённо-личное usa el verbo en 3.ª pers. pl. sin sujeto (= «se») con contraste aspectual НСВ/СВ (строят/построили/построят). «который» se declina en plural por función (которые/которых/которым/которыми). Y dos subordinadas: condicional «если…, то…» (real: futuro; irreal: бы+pasado en ambas) y concesiva «хотя…» (indicativo).",
        en: "Lesson 6 EXTENDS the six-case paradigm to the PLURAL and adds three new constructions. The plural declension covers nouns, adjectives, and pronouns in all six cases. The animate accusative plural copies the genitive. The generalized-personal sentence uses the 3rd pl. verb without subject (= se) with aspect contrast. «который» declines in plural by function. And two subordinates: conditional «если…, то…» and concessive «хотя…».",
      },
      {
        es: "La idea-clave es que el plural REESCRIBE las seis terminaciones del singular (mismo caso, distinta desinencia) y que el ruso marca la animacidad en el acusativo (animado=genitivo, inanimado=nominativo), regla inexistente en español. El hispanohablante debe memorizar las preguntas rusas: какие? (И. pl), каких? (Р./В. anim pl), каким? (Д. pl), какими? (Т. pl), (о) каких? (П. pl); «кого? каких?» vs «что? какие?» para el acusativo; «что делают? строят / что сделали? построили» para el обобщённо-личное con aspecto; y la dupla «если бы + pasado, то + pasado + бы» para el condicional irreal. Dominar este урок significa producir frases como «Если бы я приехал в Москву, я бы гулял по улицам, площадям и бульварам, которые так красиво описывают в книгах, хотя там всегда много людей».",
        en: "The key idea is that the plural REWRITES the six singular endings (same case, different ending) and that Russian marks animacy in the accusative (animate=genitive, inanimate=nominative). The Spanish-speaker must memorize the Russian questions and the «если бы + past, то + past + бы» pair for the irreal conditional.",
      },
    ],
    algorithm: {
      title: { es: "Algoritmo: ¿es plural, обобщённо-личное, condicional o concesivo?", en: "Algorithm: is it plural, generalized-personal, conditional or concessive?" },
      intro: {
        es: "Sigue los 5 pasos para construir cualquier frase del Урок 6: plural (6 casos) + обобщённо-личное + который pl + если + хотя.",
        en: "Follow the 5 steps to build any sentence of Lesson 6.",
      },
      steps: [
        {
          id: "a1", num: 1,
          question: { es: "¿Es un sintagma plural en un caso? ¿Cuál?", en: "Is it a plural phrase in a case? Which?" },
          guidance: { es: "Declina sust+adj+pron en plural: И. -ые/-ие, Р. -ых/-их, Д. -ым/-им, Т. -ыми/-ими, П. -ах/-ях; pron они/их/им/ими/о них.", en: "Decline noun+adj+pron in plural: Nom -ые/-ie, Gen -ых/-их, Dat -ым/-im, Instr -ыми/-imi, Prep -ах/-ях." },
          branches: [
            { id: "a1b1", label: { es: "И./Р./Д./Т./П. pl", en: "Nom/Gen/Dat/Instr/Prep pl" }, leadsTo: { es: "→ -ые/-их/-им/-ыми/-их", en: "→ -ые/-их/-им/-ыми/-их" } },
            { id: "a1b2", label: { es: "В. pl", en: "Acc pl" }, leadsTo: { es: "→ paso a2 (animacidad)", en: "→ step a2 (animacy)" } },
          ],
          validation: { es: "✓ «улицам» (Д. pl), «о городах» (П. pl).", en: "✓ «улицам» (dat. pl), «о городах» (prep. pl)." },
        },
        {
          id: "a2", num: 2,
          question: { es: "Si es acusativo plural: ¿animado o inanimado?", en: "If accusative plural: animate or inanimate?" },
          guidance: { es: "Animado (personas/animales) → В.=Р. pl «кого? каких? этих друзей»; inanimado (cosas) → В.=И. pl «что? какие? эти города».", en: "Animate → acc.=gen. pl; inanimate → acc.=nom. pl." },
          branches: [
            { id: "a2b1", label: { es: "animado → Р.", en: "animate → gen." }, leadsTo: { es: "→ каких? этих друзей", en: "→ каких? этих друзей" } },
            { id: "a2b2", label: { es: "inanimado → И.", en: "inanimate → nom." }, leadsTo: { es: "→ какие? эти города", en: "→ какие? эти города" } },
          ],
          validation: { es: "✓ «вижу друзей» (anim Р.) vs «вижу города» (inanim И.).", en: "✓ «вижу друзей» vs «вижу города»." },
        },
        {
          id: "a3", num: 3,
          question: { es: "¿Es una acción impersonal «se hace/se hizo»?", en: "Is it an impersonal action 'is done/was done'?" },
          guidance: { es: "Обобщённо-личное: 3.ª pl. sin sujeto, sin -ся. НСВ presente «строят», СВ pasado «построили», futuro «будут строить/построят».", en: "Generalized-personal: 3rd pl. without subject, without -ся. НСВ «строят», СВ «построили»." },
          branches: [
            { id: "a3b1", label: { es: "proceso/hábito", en: "process/habit" }, leadsTo: { es: "→ НСВ: строят, будут строить", en: "→ НСВ: строят" } },
            { id: "a3b2", label: { es: "resultado puntual", en: "concrete result" }, leadsTo: { es: "→ СВ: построили, построят", en: "→ СВ: построили" } },
          ],
          validation: { es: "✓ «строят метро» (НСВ) / «построили в 1863» (СВ).", en: "✓ «строят» (НСВ) / «построили» (СВ)." },
        },
        {
          id: "a4", num: 4,
          question: { es: "¿Es condicional con «если»? ¿real o irreal?", en: "Is it conditional with «если»? real or irreal?" },
          guidance: { es: "Real → futuro en ambas («если сдаст, поступит»); irreal → бы+pasado en ambas («если бы занимался, сдал бы»).", en: "Real → future in both; irreal → бы+past in both." },
          branches: [
            { id: "a4b1", label: { es: "real posible", en: "real possible" }, leadsTo: { es: "→ если + fut, то + fut", en: "→ если + fut, то + fut" } },
            { id: "a4b2", label: { es: "irreal hipotético", en: "irreal hypothetical" }, leadsTo: { es: "→ если бы + past, то + past + бы", en: "→ если бы + past + бы" } },
          ],
          validation: { es: "✓ real: «если сдаст, поступит»; irreal: «если бы сдал, поступил бы».", en: "✓ real: «если сдаст»; irreal: «если бы сдал, поступил бы»." },
        },
        {
          id: "a5", num: 5,
          question: { es: "¿Hay «который» plural o concesivo «хотя»?", en: "Is there «который» plural or concessive «хотя»?" },
          guidance: { es: "который pl por función: от→которых, к→которым, с→которыми, о→которых. хотя + indicativo (coma si va en 2.ª posición).", en: "который pl by function; хотя + indicative (comma if 2nd position)." },
          branches: [
            { id: "a5b1", label: { es: "relativa plural", en: "relative plural" }, leadsTo: { es: "→ от которых / с которыми", en: "→ от которых / с которыми" } },
            { id: "a5b2", label: { es: "concesiva", en: "concessive" }, leadsTo: { es: "→ хотя + indic.", en: "→ хотя + indic." } },
          ],
          validation: { es: "✓ «от которых»; «хотя было холодно».", en: "✓ «от которых»; «хотя было холодно»." },
        },
      ],
    },
    buildChains: [
      {
        id: "bc1",
        title: { es: "Básico: declinación plural — «гулять по улицам Москвы»", en: "Basic: plural declension" },
        level: "basic",
        steps: [
          { ru: "Я", es: "Yo", en: "I" },
          { ru: "люблю", es: "me gusta", en: "like" },
          { ru: "гулять", es: "pasear", en: "to walk" },
          { ru: "по", es: "por (Д.)", en: "along (dat.)" },
          { ru: "улицам,", es: "las calles (Д. pl -ам),", en: "the streets (dat. pl)," },
          { ru: "площадям,", es: "las plazas (Д. pl -ям),", en: "the squares (dat. pl)," },
          { ru: "бульварам Москвы.", es: "los bulevares de Moscú (Д. pl -ам).", en: "the boulevards of Moscow (dat. pl)." },
          { ru: "Я люблю гулять по улицам, площадям, бульварам Москвы.", es: "Me gusta pasear por las calles, plazas y bulevares de Moscú.", en: "I like to walk along the streets, squares and boulevards of Moscow." },
        ],
        coloredExample: [
          { role: "pron", ru: "Я", gloss: { es: "yo", en: "I" } },
          { role: "verb", ru: "люблю", gloss: { es: "me gusta", en: "like" } },
          { role: "verb", ru: "гулять", gloss: { es: "pasear (inf.)", en: "to walk" } },
          { role: "prep", ru: "по", gloss: { es: "por (Д. pl)", en: "along (dat. pl)" } },
          { role: "noun", ru: "улицам", gloss: { es: "calles (Д. pl -ам)", en: "streets (dat. pl)" } },
          { role: "noun", ru: "площадям", gloss: { es: "plazas (Д. pl -ям)", en: "squares (dat. pl)" } },
          { role: "noun", ru: "бульварам", gloss: { es: "bulevares (Д. pl -ам)", en: "boulevards (dat. pl)" } },
          { role: "noun", ru: "Москвы", gloss: { es: "de Moscú (Р. sg)", en: "of Moscow (gen.)" } },
        ],
        coloredExampleGloss: { es: "Me gusta pasear por las calles, plazas y bulevares de Moscú.", en: "I like to walk along the streets, squares and boulevards of Moscow." },
      },
      {
        id: "bc2",
        title: { es: "Medio: который plural + обобщённо-личное — «дома, которые строят»", en: "Medium: который plural + generalized-personal" },
        level: "medium",
        steps: [
          { ru: "Сейчас в Москве", es: "Ahora en Moscú", en: "Now in Moscow" },
          { ru: "строят", es: "se construyen (обобщ.-личн. НСВ)", en: "they build (generalized-personal НСВ)" },
          { ru: "очень высокие", es: "muy altos (И. pl)", en: "very tall (nom. pl)" },
          { ru: "жилые дома,", es: "bloques de viviendas (В. inanim=И. pl),", en: "residential buildings (acc. inanim=nom.)," },
          { ru: "которые", es: "que (И. pl, sujeto)", en: "which (nom. pl, subject)" },
          { ru: "так нравятся москвичам.", es: "gustan tanto a los moscovitas (Д. pl).", en: "are so liked by Muscovites (dat. pl)." },
          { ru: "Сейчас в Москве строят очень высокие жилые дома, которые так нравятся москвичам.", es: "Ahora en Moscú se construyen bloques de viviendas muy altos que gustan tanto a los moscovitas.", en: "Now in Moscow very tall residential buildings are built, which Muscovites like so much." },
        ],
        coloredExample: [
          { role: "prep", ru: "Сейчас в Москве", gloss: { es: "ahora en Moscú (в + П.)", en: "now in Moscow" } },
          { role: "verb", ru: "строят", gloss: { es: "se construyen (обобщ.-личн. НСВ 3.ª pl)", en: "they build (generalized-personal)" } },
          { role: "adj", ru: "очень высокие", gloss: { es: "muy altos (И./В. pl -ые)", en: "very tall (nom. pl)" } },
          { role: "noun", ru: "жилые дома", gloss: { es: "bloques (В. inanim=И. pl)", en: "buildings (acc.=nom. pl)" } },
          { role: "prep", ru: "которые", gloss: { es: "que (И. pl, sujeto)", en: "which (nom. pl)" } },
          { role: "verb", ru: "нравятся", gloss: { es: "gustan (3.ª pl)", en: "are liked" } },
          { role: "noun", ru: "москвичам", gloss: { es: "a los moscovitas (Д. pl -ам)", en: "to Muscovites (dat. pl)" } },
        ],
        coloredExampleGloss: { es: "Ahora en Moscú se construyen bloques de viviendas muy altos que gustan tanto a los moscovitas.", en: "Now in Moscow very tall residential buildings are built, which Muscovites like so much." },
      },
      {
        id: "bc3",
        title: { es: "Avanzado: condicional irreal + concesivo + который plural", en: "Advanced: irreal conditional + concessive + который plural" },
        level: "advanced",
        steps: [
          { ru: "Если бы я приехал в Москву,", es: "Si yo llegara a Moscú (irreal: если бы + past),", en: "If I came to Moscow (irreal: если бы + past)," },
          { ru: "я бы гулял по улицам,", es: "pasearía por las calles (бы + past + Д. pl),", en: "I would walk along the streets (бы + past + dat. pl)," },
          { ru: "площадям и бульварам,", es: "plazas y bulevares (Д. pl),", en: "squares and boulevards (dat. pl)," },
          { ru: "которые", es: "que (И. pl)", en: "which (nom. pl)" },
          { ru: "так красиво описывают в книгах,", es: "se describen tan bonito en los libros (обобщ.-личн. НСВ),", en: "are so beautifully described in books (generalized-personal)," },
          { ru: "хотя там всегда много людей.", es: "aunque siempre hay mucha gente (хотя + indic.).", en: "although there are always many people (хотя + indic.)." },
          { ru: "Если бы я приехал в Москву, я бы гулял по улицам, площадям и бульварам, которые так красиво описывают в книгах, хотя там всегда много людей.", es: "Si yo llegara a Moscú, pasearía por las calles, plazas y bulevares que se describen tan bonito en los libros, aunque siempre haya mucha gente.", en: "If I came to Moscow, I would walk along the streets, squares and boulevards that are so beautifully described in books, although there are always many people." },
        ],
        coloredExample: [
          { role: "connector", ru: "Если бы", gloss: { es: "si (irreal: если + бы)", en: "if (irreal)" } },
          { role: "noun", ru: "я", gloss: { es: "yo", en: "I" } },
          { role: "verb", ru: "приехал", gloss: { es: "llegara (past m + бы)", en: "came (past m + бы)" } },
          { role: "prep", ru: "в Москву", gloss: { es: "a Moscú (в + В.)", en: "to Moscow" } },
          { role: "verb", ru: "я бы гулял", gloss: { es: "pasearía (бы + past m)", en: "I would walk" } },
          { role: "prep", ru: "по улицам", gloss: { es: "por las calles (по + Д. pl)", en: "along the streets" } },
          { role: "noun", ru: "площадям и бульварам", gloss: { es: "plazas y bulevares (Д. pl)", en: "squares and boulevards" } },
          { role: "prep", ru: "которые", gloss: { es: "que (И. pl)", en: "which (nom. pl)" } },
          { role: "verb", ru: "описывают", gloss: { es: "se describen (обобщ.-личн. НСВ 3.ª pl)", en: "are described" } },
          { role: "prep", ru: "в книгах", gloss: { es: "en los libros (в + П. pl)", en: "in books" } },
          { role: "connector", ru: "хотя", gloss: { es: "aunque (concesivo)", en: "although" } },
          { role: "noun", ru: "там всегда много людей", gloss: { es: "allí siempre mucha gente", en: "there always many people" } },
        ],
        coloredExampleGloss: { es: "Si yo llegara a Moscú, pasearía por las calles, plazas y bulevares que se describen tan bonito en los libros, aunque siempre haya mucha gente.", en: "If I came to Moscow, I would walk along the streets, squares and boulevards that are so beautifully described in books, although there are always many people." },
      },
    ],
  },

  // ---------- 4. EJERCICIOS (bloques temáticos mixtos) ----------
  exercises: {
    themes: [
      {
        id: "ex-plural-declension",
        title: { es: "Declinación plural (6 casos: И./Р./Д./В./Т./П.)", en: "Plural declension (6 cases)" },
        desc: { es: "Terminaciones pl: -ые/-ие, -ых/-их, -ым/-им, -ыми/-ими, -ах/-ях; pron они/их/им/ими/о них.", en: "Plural endings + pronouns." },
        items: [
          {
            kind: "choice", id: "ex-pd-c1",
            context: { es: "Fotos de ciudades.", en: "Photos of cities." },
            sentenceRu: "Фотографии ___ можно увидеть на выставке.",
            sentence: { es: "Fotos de ___ se pueden ver en la exposición.", en: "Photos of ___ can be seen at the exhibition." },
            options: ["городов", "города", "городам", "городами"],
            answer: "городов",
            explanation: { es: "Regla: Tras «фотографии» el sustantivo va en genitivo plural; el masculino «города» se convierte en «городов».\nAsí se ve: «Фотографии городов можно увидеть на выставке.»", en: "Rule: After «фотографии» the noun goes in the genitive plural; the masculine «города» becomes «городов».\nLike this: 'Фотографии городов можно увидеть на выставке.'" },
          },
          {
            kind: "fill", id: "ex-pd-f1",
            ruTemplate: "Я люблю гулять по ___, площадям, бульварам Москвы. (улицы)",
            answer: "улицам",
            hint: { es: "Regla: La preposición «по» rige dativo; el plural de «улицы» en dativo acaba en -ам: «гулять по улицам».\nAsí se ve: «Я люблю гулять по улицам, площадям, бульварам Москвы.»", en: "Rule: The preposition «по» governs the dative case; the plural of «улицы» in the dative ends in -ам: «гулять по улицам».\nLike this: 'Я люблю гулять по улицам, площадям, бульварам Москвы.'" },
            options: ["улицам", "улицы", "улиц", "улицах"],
          },
          {
            kind: "choice", id: "ex-pd-c2",
            context: { es: "Leer sobre calles, plazas y monumentos", en: "Reading about streets, squares and monuments" },
            sentenceRu: "Я люблю читать об улицах, площадях и ___.",
            sentence: { es: "Me gusta leer sobre calles, plazas y ___.", en: "I like to read about streets, squares and ___." },
            options: ["памятниках", "памятники", "памятников", "памятникам"],
            answer: "памятниках",
            explanation: { es: "Regla: «Leer sobre» se dice con «о», que se convierte en «об» ante vocal («об улицах»), y el sustantivo va en preposicional plural, que acaba en -ах: «об улицах, площадях и памятниках».\nAsí se ve: «Я люблю читать об улицах, площадях и памятниках.»", en: "Rule: Reading about something uses «о», which becomes «об» before a vowel («об улицах»), and the noun goes in the prepositional plural, which ends in -ах: «об улицах, площадях и памятниках».\nLike this: 'Я люблю читать об улицах, площадях и памятниках.'" },
          },
          {
            kind: "error", id: "ex-pd-e1",
            sentenceRu: "Я интересуюсь города, улицы, здания.",
            errorWord: "города, улицы, здания",
            fixWord: "городами, улицами, зданиями",
            explanation: { es: "Regla: El verbo «интересуюсь» rige instrumental, y el instrumental plural acaba en -ами/-ями: «городами», «улицами», «зданиями».\nAsí se ve: «Я интересуюсь городами, улицами, зданиями.»", en: "Rule: The verb «интересуюсь» governs the instrumental case, and the instrumental plural ends in -ами/-ями: «городами», «улицами», «зданиями».\nLike this: 'Я интересуюсь городами, улицами, зданиями.'" },
          },
          {
            kind: "translate", id: "ex-pd-t1",
            es: "Me gusta leer sobre las calles, plazas y monumentos de Moscú.",
            answer: "Я люблю читать об улицах, площадях и памятниках Москвы.",
            accept: ["я люблю читать об улицах, площадях и памятниках москвы", "я люблю читать об улицах, площадях и памятниках москвы."],
            hint: { es: "Regla: «Leer sobre» se dice con «о», que se convierte en «об» ante vocal («об улицах»), y el sustantivo va en preposicional plural, que acaba en -ах: «об улицах, площадях и памятниках».\nAsí se ve: «Я люблю читать об улицах, площадях и памятниках Москвы.»", en: "Rule: Reading about something uses «о», which becomes «об» before a vowel («об улицах»), and the noun goes in the prepositional plural, which ends in -ах: «об улицах, площадях и памятниках».\nLike this: 'Я люблю читать об улицах, площадях и памятниках Москвы.'" },
            en: "I like to read about the streets, squares and monuments of Moscow.",
          },
          {
            kind: "order", id: "ex-pd-o1",
            words: ["Я", "люблю", "гулять", "по", "улицам", "Москвы"],
            sentence: { es: "Me gusta pasear por las calles de Moscú.", en: "I like to walk along the streets of Moscow." },
          },
        ],
      },
      {
        id: "ex-plural-accusative-animate",
        title: { es: "В. plural: animado = Р. vs inanimado = И. + posesivos pl", en: "Acc pl: animate = Gen vs inanimate = Nom + possessives" },
        desc: { es: "animado «кого? каких?» → Р.; inanimado «что? какие?» → И.; мой→мои, свой→свои.", en: "animate → gen.; inanimate → nom.; possessives plural." },
        items: [
          {
            kind: "choice", id: "ex-pa-c1",
            context: { es: "Encontré a mis viejos amigos.", en: "I met my old friends." },
            sentenceRu: "Вчера я встретил своих старых ___.",
            sentence: { es: "Ayer encontré a mis viejos ___.", en: "Yesterday I met my old ___." },
            options: ["друзей", "друзья", "друзьям", "друзьях"],
            answer: "друзей",
            explanation: { es: "Regla: El objeto son personas, así que el acusativo plural se dice como genitivo, y «друзья» se convierte en «друзей».\nAsí se ve: «Вчера я встретил своих старых друзей.»", en: "Rule: The object is people, so the accusative plural is said like the genitive, and «друзья» becomes «друзей».\nLike this: 'Вчера я встретил своих старых друзей.'" },
          },
          {
            kind: "fill", id: "ex-pa-f1",
            ruTemplate: "Я фотографировал эти старинные ___. (город)",
            answer: "города",
            hint: { es: "Regla: «Эти» anuncia el plural y las cosas en acusativo plural se dicen como nominativo: «фотографировал эти города».\nAsí se ve: «Я фотографировал эти старинные города.»", en: "Rule: «Эти» announces the plural and things in the accusative plural are said like the nominative: «фотографировал эти города».\nLike this: 'Я фотографировал эти старинные города.'" },
            options: ["города", "городов", "городам", "городах"],
          },
          {
            kind: "choice", id: "ex-pa-c2",
            context: { es: "Antón conoce bien a estos moscovitas.", en: "Anton knows these Muscovites well." },
            sentenceRu: "Антон хорошо знает этих ___.",
            sentence: { es: "Antón conoce bien a estos ___.", en: "Anton knows these ___ well." },
            options: ["москвичей", "москвичи", "москвичам", "москвичах"],
            answer: "москвичей",
            explanation: { es: "Regla: «Знать» lleva objeto de personas: el acusativo plural se dice como genitivo, así que «москвичи» se convierte en «москвичей».\nAsí se ve: «Антон хорошо знает этих москвичей.»", en: "Rule: «Знать» takes an object of people: the accusative plural is said like the genitive, so «москвичи» becomes «москвичей».\nLike this: 'Антон хорошо знает этих москвичей.'" },
          },
          {
            kind: "error", id: "ex-pa-e1",
            sentenceRu: "Я люблю своих старых школьные друзья.",
            errorWord: "школьные друзья",
            fixWord: "школьных друзей",
            explanation: { es: "Regla: El objeto son personas, así que el acusativo plural se dice como genitivo: «школьные друзья» se dice «школьных друзей».\nAsí se ve: «Я люблю своих старых школьных друзей.»", en: "Rule: The object is people, so the accusative plural is said like the genitive: «школьные друзья» becomes «школьных друзей».\nLike this: 'Я люблю своих старых школьных друзей.'" },
          },
          {
            kind: "translate", id: "ex-pa-t1",
            es: "Ayer encontré a mis viejos amigos del colegio.",
            answer: "Вчера я встретил своих старых школьных друзей.",
            accept: ["вчера я встретил своих старых школьных друзей", "вчера я встретил своих старых школьных друзей."],
            hint: { es: "Regla: El objeto son personas, así que el acusativo plural se dice como genitivo, y «друзья» se convierte en «друзей».\nAsí se ve: «Вчера я встретил своих старых школьных друзей.»", en: "Rule: The object is people, so the accusative plural is said like the genitive, and «друзья» becomes «друзей».\nLike this: 'Вчера я встретил своих старых школьных друзей.'" },
            en: "Yesterday I met my old friends from school.",
          },
        ],
      },
      {
        id: "ex-generalized-personal-aspect",
        title: { es: "Обобщённо-личное + aspecto НСВ/СВ (строят/построили/построят)", en: "Generalized-personal + aspect НСВ/СВ" },
        desc: { es: "3.ª pl. sin sujeto (= se); НСВ proceso, СВ resultado.", en: "3rd pl. without subject (= se); НСВ process, СВ result." },
        items: [
          {
            kind: "choice", id: "ex-gp-c1",
            context: { es: "Cada año se construyen estaciones.", en: "Every year stations are built." },
            sentenceRu: "Каждый год в Москве ___ новые станции метро.",
            sentence: { es: "Cada año en Moscú ___ nuevas estaciones de metro.", en: "Every year in Moscow new metro stations ___." },
            options: ["строят", "построили", "построят", "строятся"],
            answer: "строят",
            explanation: { es: "Regla: Cada año se construyen estaciones y no hay sujeto: presente del imperfectivo en tercera persona del plural, sin «-ся»: «строят».\nAsí se ve: «Каждый год в Москве строят новые станции метро.»", en: "Rule: There is no subject and it happens every year: imperfective present, third person plural, without «-ся»: «строят».\nLike this: 'Каждый год в Москве строят новые станции метро.'" },
          },
          {
            kind: "fill", id: "ex-gp-f1",
            ruTemplate: "Московский университет ___ в 1755 году. (основать)",
            answer: "основали",
            hint: { es: "Regla: Para «se fundó» no hay sujeto: el verbo va en pasado de tercera persona del plural y sin «-ся»: «МГУ основали в 1755 году».\nAsí se ve: «Московский университет основали в 1755 году.»", en: "Rule: There is no subject: the verb goes in the past, third person plural, and without «-ся»: «МГУ основали в 1755 году».\nLike this: 'Московский университет основали в 1755 году.'" },
            options: ["основали", "основают", "основывают", "основались"],
          },
          {
            kind: "choice", id: "ex-gp-c2",
            context: { es: "En los periódicos se escribe.", en: "In newspapers it is written." },
            sentenceRu: "В газетах ___ об экологических проблемах.",
            sentence: { es: "En los periódicos ___ sobre problemas ecológicos.", en: "In newspapers ___ about environmental problems." },
            options: ["пишут", "написали", "напишут", "пишется"],
            answer: "пишут",
            explanation: { es: "Regla: En «в газетах пишут» no hay sujeto: presente del imperfectivo en tercera persona del plural, sin «-ся»: «пишут».\nAsí se ve: «В газетах пишут об экологических проблемах.»", en: "Rule: In «в газетах пишут» there is no subject: imperfective present, third person plural, without «-ся»: «пишут».\nLike this: 'В газетах пишут об экологических проблемах.'" },
          },
          {
            kind: "error", id: "ex-gp-e1",
            sentenceRu: "Московский университет основались в 1755 году.",
            errorWord: "основались",
            fixWord: "основали",
            explanation: { es: "Regla: Para «se fundó» no hay sujeto: el verbo va en pasado de tercera persona del plural y sin «-ся»: «МГУ основали в 1755 году».\nAsí se ve: «Московский университет основали в 1755 году.»", en: "Rule: There is no subject: the verb goes in the past, third person plural, and without «-ся»: «МГУ основали в 1755 году».\nLike this: 'Московский университет основали в 1755 году.'" },
          },
          {
            kind: "translate", id: "ex-gp-t1",
            es: "El primer metro del mundo se construyó en Londres en 1863.",
            answer: "Первое в мире метро построили в Лондоне в 1863 году.",
            accept: ["первое в мире метро построили в лондоне в 1863 году", "первое в мире метро построили в лондоне в 1863 году."],
            hint: { es: "Regla: Con «в 2005» la frase habla del pasado y no hay sujeto: pasado del perfectivo sin «-ся»: «построили».\nAsí se ve: «Первое в мире метро построили в Лондоне в 1863 году.»", en: "Rule: With «в 2005» the sentence is about the past and has no subject: perfective past without «-ся»: «построили».\nLike this: 'Первое в мире метро построили в Лондоне в 1863 году.'" },
            en: "The first metro in the world was built in London in 1863.",
          },
        ],
      },
      {
        id: "ex-kotoryj-plural",
        title: { es: "который plural (6 casos por función)", en: "который plural (6 cases by function)" },
        desc: { es: "которые/которых/которым/которыми por la preposición de la subordinada.", en: "которые/которых/которым/которыми by the preposition." },
        items: [
          {
            kind: "choice", id: "ex-kp-c1",
            context: { es: "Amigos de los que recibo cartas.", en: "Friends from whom I receive letters." },
            sentenceRu: "Это мои друзья, от ___ я часто получаю письма.",
            sentence: { es: "Estos son mis amigos, de ___ recibo cartas.", en: "These are my friends, from ___ I receive letters." },
            options: ["которых", "которые", "которым", "которыми"],
            answer: "которых",
            explanation: { es: "Regla: «Который» toma el caso que pide la preposición: «от» rige genitivo, y el genitivo plural acaba en -их: «от которых».\nAsí se ve: «Это мои друзья, от которых я часто получаю письма.»", en: "Rule: «Который» takes the case required by the preposition: «от» governs the genitive, and the genitive plural ends in -их: «от которых».\nLike this: 'Это мои друзья, от которых я часто получаю письма.'" },
          },
          {
            kind: "fill", id: "ex-kp-f1",
            ruTemplate: "Друзья, с ___ я отдыхал на море, живут в Москве.",
            answer: "которыми",
            hint: { es: "Regla: «Который» toma el caso que pide la preposición: «с» rige instrumental, y el instrumental plural acaba en -ыми: «с которыми».\nAsí se ve: «Друзья, с которыми я отдыхал на море, живут в Москве.»", en: "Rule: «Который» takes the case required by the preposition: «с» governs the instrumental, and the instrumental plural ends in -ыми: «с которыми».\nLike this: 'Друзья, с которыми я отдыхал на море, живут в Москве.'" },
            options: ["которыми", "которые", "которых", "которым"],
          },
          {
            kind: "choice", id: "ex-kp-c2",
            context: { es: "Amigos a los que iba de visita.", en: "Friends whom I visited." },
            sentenceRu: "Мне нравятся друзья, к ___ я ездил в гости.",
            sentence: { es: "Me gustan los amigos a ___ que iba de visita.", en: "I like the friends ___ I visited." },
            options: ["которым", "которые", "которых", "которыми"],
            answer: "которым",
            explanation: { es: "Regla: «Который» toma el caso que pide la preposición: «к» rige dativo, y el dativo plural acaba en -ым: «к которым».\nAsí se ve: «Мне нравятся друзья, к которым я ездил в гости.»", en: "Rule: «Который» takes the case required by the preposition: «к» governs the dative, and the dative plural ends in -ым: «к которым».\nLike this: 'Мне нравятся друзья, к которым я ездил в гости.'" },
          },
          {
            kind: "error", id: "ex-kp-e1",
            sentenceRu: "Это друзья, с который я отдыхал на море.",
            errorWord: "с который",
            fixWord: "с которыми",
            explanation: { es: "Regla: «Который» toma el caso que pide la preposición: «с» rige instrumental, y el instrumental plural acaba en -ыми: «с которыми».\nAsí se ve: «Это друзья, с которыми я отдыхал на море.»", en: "Rule: «Который» takes the case required by the preposition: «с» governs the instrumental, and the instrumental plural ends in -ыми: «с которыми».\nLike this: 'Это друзья, с которыми я отдыхал на море.'" },
          },
          {
            kind: "translate", id: "ex-kp-t1",
            es: "Hace poco me encontré con unos amigos que vinieron de Petersburgo.",
            answer: "Недавно я встретился с друзьями, которые приехали из Петербурга.",
            accept: ["недавно я встретился с друзьями, которые приехали из петербурга", "недавно я встретился с друзьями, которые приехали из петербурга."],
            hint: { es: "Regla: «Который» es el sujeto del verbo de la subordinada («приехали», «описывают»), así que va en nominativo plural: «которые».\nAsí se ve: «Недавно я встретился с друзьями, которые приехали из Петербурга.»", en: "Rule: «Который» is the subject of the verb in the subordinate clause («приехали», «описывают»), so it goes in the nominative plural: «которые».\nLike this: 'Недавно я встретился с друзьями, которые приехали из Петербурга.'" },
            en: "Recently I met up with some friends who came from Petersburg.",
          },
        ],
      },
      {
        id: "ex-conditional-concessive",
        title: { es: "Condicional «если…, то…» + concesivo «хотя…»", en: "Conditional «если…, то…» + concessive «хотя…»" },
        desc: { es: "real (futuro) / irreal (бы+pasado); хотя + indicativo.", en: "real (future) / irreal (бы+past); хотя + indicative." },
        items: [
          {
            kind: "choice", id: "ex-cc-c1",
            context: { es: "Si mi amigo aprueba, entrará.", en: "If my friend passes, he will enter." },
            sentenceRu: "Если друг ___ экзамены, то он поступит в институт.",
            sentence: { es: "Si mi amigo ___ los exámenes, entrará en el instituto.", en: "If my friend ___ the exams, he will enter the institute." },
            options: ["сдаст", "сдал", "сдал бы", "сдаёт"],
            answer: "сдаст",
            explanation: { es: "Regla: Condicional real: la condición puede cumplirse y las dos partes van en futuro; «сдать» en futuro del perfectivo es «сдаст».\nAsí se ve: «Если друг сдаст экзамены, то он поступит в институт.»", en: "Rule: Real conditional: the condition can come true and both parts go in the future; «сдать» in the perfective future is «сдаст».\nLike this: 'Если друг сдаст экзамены, то он поступит в институт.'" },
          },
          {
            kind: "fill", id: "ex-cc-f1",
            ruTemplate: "Если бы я ___ в Петербург, я бы посмотрел Эрмитаж. (приехать)",
            answer: "приехал",
            hint: { es: "Regla: Condicional irreal: «бы» más pasado en las dos partes; tras «если бы» el verbo va en pasado: «если бы я приехал».\nAsí se ve: «Если бы я приехал в Петербург, я бы посмотрел Эрмитаж.»", en: "Rule: Unreal conditional: «бы» plus the past in both parts; after «если бы» the verb goes in the past: «если бы я приехал».\nLike this: 'Если бы я приехал в Петербург, я бы посмотрел Эрмитаж.'" },
            options: ["приехал", "приеду", "приезжает", "приезжал бы"],
          },
          {
            kind: "choice", id: "ex-cc-c2",
            context: { es: "Nos perdimos, aunque conocíamos la ciudad.", en: "We got lost, although we knew the city." },
            sentenceRu: "Мы заблудились, ___ уже неплохо знали город.",
            sentence: { es: "Nos perdimos, ___ ya conocíamos bien la ciudad.", en: "We got lost, ___ we already knew the city." },
            options: ["хотя", "если", "что", "потому что"],
            answer: "хотя",
            explanation: { es: "Regla: «Хотя» (aunque) introduce un obstáculo que no impide lo principal, y el verbo va en indicativo: «хотя знали город».\nAsí se ve: «Мы заблудились, хотя уже неплохо знали город.»", en: "Rule: «Хотя» (although) introduces an obstacle that does not stop the main clause, and the verb stays in the indicative: «хотя знали город».\nLike this: 'Мы заблудились, хотя уже неплохо знали город.'" },
          },
          {
            kind: "error", id: "ex-cc-e1",
            sentenceRu: "Если бы я приеду в Москву, я бы гулял по улицам.",
            errorWord: "приеду",
            fixWord: "приехал",
            explanation: { es: "Regla: Condicional irreal: «бы» más pasado en las dos partes; tras «если бы» el verbo va en pasado: «если бы я приехал».\nAsí se ve: «Если бы я приехал в Москву, я бы гулял по улицам.»", en: "Rule: Unreal conditional: «бы» plus the past in both parts; after «если бы» the verb goes in the past: «если бы я приехал».\nLike this: 'Если бы я приехал в Москву, я бы гулял по улицам.'" },
          },
          {
            kind: "translate", id: "ex-cc-t1",
            es: "Si yo llegara a Petersburgo, vería el Hermitage.",
            answer: "Если бы я приехал в Петербург, я бы посмотрел Эрмитаж.",
            accept: ["если бы я приехал в петербург, я бы посмотрел эрмитаж", "если бы я приехал в петербург, я бы посмотрел эрмитаж."],
            hint: { es: "Regla: Condicional irreal: «бы» más pasado en las dos partes; tras «если бы» el verbo va en pasado: «если бы я приехал».\nAsí se ve: «Если бы я приехал в Петербург, я бы посмотрел Эрмитаж.»", en: "Rule: Unreal conditional: «бы» plus the past in both parts; after «если бы» the verb goes in the past: «если бы я приехал».\nLike this: 'Если бы я приехал в Петербург, я бы посмотрел Эрмитаж.'" },
            en: "If I came to Petersburg, I would see the Hermitage.",
          },
        ],
      },
    ],
  },

  // ---------- 5. TEST DEL УРОК (35 preguntas progresivas, solo escritura) ----------
  lessonTest: {
    title: { es: "Test Урок 6 · Дорога в Россию 2 (базовый)", en: "Lesson 6 Test · Дорога в Россию 2 (basic)" },
    desc: {
      es: "35 preguntas de respuesta libre (teclado), ordenadas por dificultad. Modo focus: el resto del contenido se nubla. Al final, diagnóstico con puntaje y áreas a reforzar.",
      en: "35 free-answer questions (keyboard), ordered by difficulty. Focus mode: the rest dims. At the end, a diagnosis with a score and areas to reinforce.",
    },
    questions: [
      // ═══════ 1‑12 · FÁCIL (terminaciones plural, animacidad, обобщ.-личн.) ═══════
      { id: "t1", difficulty: "easy", category: "plural",
        prompt: { es: "Completa: «фотографии ___» (города).", en: "Fill in: «фотографии ___» (города)." },
        answer: "городов",
        trap: { es: "Regla: Tras «фотографии» el sustantivo va en genitivo plural; el masculino «города» se convierte en «городов».\nAsí se ve: «фотографии городов.»", en: "Rule: After «фотографии» the noun goes in the genitive plural; the masculine «города» becomes «городов».\nLike this: 'фотографии городов.'" } },
      { id: "t2", difficulty: "easy", category: "plural",
        prompt: { es: "Completa: «гулять по ___» (улицы).", en: "Fill in: «гулять по ___» (улицы)." },
        answer: "улицам",
        trap: { es: "Regla: La preposición «по» rige dativo; el plural de «улицы» en dativo acaba en -ам: «гулять по улицам».\nAsí se ve: «гулять по улицам.»", en: "Rule: The preposition «по» governs the dative case; the plural of «улицы» in the dative ends in -ам: «гулять по улицам».\nLike this: 'гулять по улицам.'" } },
      { id: "t3", difficulty: "easy", category: "plural",
        prompt: { es: "Completa: «читать о ___» (памятники).", en: "Fill in: «читать о ___» (памятники)." },
        answer: "памятниках",
        trap: { es: "Regla: Tras «о» (que se convierte en «об» ante vocal) el sustantivo va en preposicional, y el preposicional plural de estos sustantivos acaba en -ах: «городах», «памятниках».\nAsí se ve: «читать о памятниках.»", en: "Rule: After «о» (which becomes «об» before a vowel) the noun goes in the prepositional case, and the prepositional plural of these nouns ends in -ах: «городах», «памятниках».\nLike this: 'читать о памятниках.'" } },
      { id: "t4", difficulty: "easy", category: "acc",
        prompt: { es: "Completa: «встретил своих ___» (друзья).", en: "Fill in: «встретил своих ___» (друзья)." },
        answer: "друзей",
        trap: { es: "Regla: El objeto son personas, así que el acusativo plural se dice como genitivo, y «друзья» se convierte en «друзей».\nAsí se ve: «встретил своих друзей.»", en: "Rule: The object is people, so the accusative plural is said like the genitive, and «друзья» becomes «друзей».\nLike this: 'встретил своих друзей.'" } },
      { id: "t5", difficulty: "easy", category: "acc",
        prompt: { es: "Completa: «фотографировал эти ___» (город).", en: "Fill in: «фотографировал эти ___» (город)." },
        answer: "города",
        trap: { es: "Regla: «Эти» anuncia el plural y las cosas en acusativo plural se dicen como nominativo: «фотографировал эти города».\nAsí se ve: «фотографировал эти города.»", en: "Rule: «Эти» announces the plural and things in the accusative plural are said like the nominative: «фотографировал эти города».\nLike this: 'фотографировал эти города.'" } },
      { id: "t6", difficulty: "easy", category: "aspect",
        prompt: { es: "Completa con «основать»: «МГУ ___ в 1755 году».", en: "Fill in with «основать»: «МГУ ___ в 1755 году»." },
        answer: "основали",
        trap: { es: "Regla: Para «se fundó» no hay sujeto: el verbo va en pasado de tercera persona del plural y sin «-ся»: «МГУ основали в 1755 году».\nAsí se ve: «МГУ основали в 1755 году.»", en: "Rule: There is no subject: the verb goes in the past, third person plural, and without «-ся»: «МГУ основали в 1755 году».\nLike this: 'МГУ основали в 1755 году.'" } },
      { id: "t7", difficulty: "easy", category: "aspect",
        prompt: { es: "Completa con «писать»: «в газетах ___».", en: "Fill in with «писать»: «в газетах ___»." },
        answer: "пишут",
        trap: { es: "Regla: En «в газетах пишут» no hay sujeto: presente del imperfectivo en tercera persona del plural, sin «-ся»: «пишут».\nAsí se ve: «в газетах пишут.»", en: "Rule: In «в газетах пишут» there is no subject: imperfective present, third person plural, without «-ся»: «пишут».\nLike this: 'в газетах пишут.'" } },
      { id: "t8", difficulty: "easy", category: "kotoryj",
        prompt: { es: "Completa con «который»: «друзья, от ___ письма».", en: "Fill in with «который»: «друзья, от ___ письма»." },
        answer: "которых",
        trap: { es: "Regla: «Который» toma el caso que pide la preposición: «от» rige genitivo, y el genitivo plural acaba en -их: «от которых».\nAsí se ve: «друзья, от которых письма.»", en: "Rule: «Который» takes the case required by the preposition: «от» governs the genitive, and the genitive plural ends in -их: «от которых».\nLike this: 'друзья, от которых письма.'" } },
      { id: "t9", difficulty: "easy", category: "kotoryj",
        prompt: { es: "Completa con «который»: «друзья, с ___ отдыхал».", en: "Fill in with «который»: «друзья, с ___ отдыхал»." },
        answer: "которыми",
        trap: { es: "Regla: «Который» toma el caso que pide la preposición: «с» rige instrumental, y el instrumental plural acaba en -ыми: «с которыми».\nAsí se ve: «друзья, с которыми отдыхал.»", en: "Rule: «Который» takes the case required by the preposition: «с» governs the instrumental, and the instrumental plural ends in -ыми: «с которыми».\nLike this: 'друзья, с которыми отдыхал.'" } },
      { id: "t10", difficulty: "easy", category: "connector",
        prompt: { es: "Completa con «сдать»: «Если друг ___ экзамены, поступит».", en: "Fill in with «сдать»: «Если друг ___ экзамены, поступит»." },
        answer: "сдаст",
        trap: { es: "Regla: Condicional real: la condición puede cumplirse y las dos partes van en futuro; «сдать» en futuro del perfectivo es «сдаст».\nAsí se ve: «Если друг сдаст экзамены, поступит.»", en: "Rule: Real conditional: the condition can come true and both parts go in the future; «сдать» in the perfective future is «сдаст».\nLike this: 'Если друг сдаст экзамены, поступит.'" } },
      { id: "t11", difficulty: "easy", category: "connector",
        prompt: { es: "Completa con «приехать»: «Если бы я ___ в Петербург».", en: "Fill in with «приехать»: «Если бы я ___ в Петербург»." },
        answer: "приехал",
        trap: { es: "Regla: Condicional irreal: «бы» más pasado en las dos partes; tras «если бы» el verbo va en pasado: «если бы я приехал».\nAsí se ve: «Если бы я приехал в Петербург.»", en: "Rule: Unreal conditional: «бы» plus the past in both parts; after «если бы» the verb goes in the past: «если бы я приехал».\nLike this: 'Если бы я приехал в Петербург.'" } },
      { id: "t12", difficulty: "easy", category: "connector",
        prompt: { es: "Completa: «Заблудились, ___ знали город».", en: "Fill in: «Заблудились, ___ знали город»." },
        answer: "хотя",
        trap: { es: "Regla: «Хотя» (aunque) introduce un obstáculo que no impide lo principal, y el verbo va en indicativo: «хотя знали город».\nAsí se ve: «Заблудились, хотя знали город.»", en: "Rule: «Хотя» (although) introduces an obstacle that does not stop the main clause, and the verb stays in the indicative: «хотя знали город».\nLike this: 'Заблудились, хотя знали город.'" } },

      // ═══════ 13‑25 · MEDIO (translate, contraste, corrección) ═══════
      { id: "t13", difficulty: "medium", category: "plural",
        prompt: { es: "Traduce: «Me gusta leer sobre las calles, plazas y monumentos de Moscú.»", en: "Translate: «I like to read about the streets, squares and monuments of Moscow.»" },
        answer: "Я люблю читать об улицах, площадях и памятниках Москвы.",
        accept: ["я люблю читать об улицах, площадях и памятниках москвы", "я люблю читать об улицах, площадях и памятниках москвы."],
        trap: { es: "Regla: «Leer sobre» se dice con «о», que se convierte en «об» ante vocal («об улицах»), y el sustantivo va en preposicional plural, que acaba en -ах: «об улицах, площадях и памятниках».\nAsí se ve: «Я люблю читать об улицах, площадях и памятниках Москвы.»", en: "Rule: Reading about something uses «о», which becomes «об» before a vowel («об улицах»), and the noun goes in the prepositional plural, which ends in -ах: «об улицах, площадях и памятниках».\nLike this: 'Я люблю читать об улицах, площадях и памятниках Москвы.'" } },
      { id: "t14", difficulty: "medium", category: "aspect",
        prompt: { es: "Traduce: «Cada año se construyen nuevas estaciones de metro en Moscú.»", en: "Translate: «Every year new metro stations are built in Moscow.»" },
        answer: "Каждый год в Москве строят новые станции метро.",
        accept: ["каждый год в москве строят новые станции метро", "каждый год в москве строят новые станции метро."],
        trap: { es: "Regla: Cada año se construyen estaciones y no hay sujeto: presente del imperfectivo en tercera persona del plural, sin «-ся»: «строят».\nAsí se ve: «Каждый год в Москве строят новые станции метро.»", en: "Rule: There is no subject and it happens every year: imperfective present, third person plural, without «-ся»: «строят».\nLike this: 'Каждый год в Москве строят новые станции метро.'" } },
      { id: "t15", difficulty: "medium", category: "plural",
        prompt: { es: "Corrige: «Я интересуюсь города, улицы, здания.»", en: "Fix: «Я интересуюсь города, улицы, здания.»" },
        answer: "Я интересуюсь городами, улицами, зданиями.",
        accept: ["я интересуюсь городами, улицами, зданиями", "я интересуюсь городами, улицами, зданиями."],
        trap: { es: "Regla: El verbo «интересуюсь» rige instrumental, y el instrumental plural acaba en -ами/-ями: «городами», «улицами», «зданиями».\nAsí se ve: «Я интересуюсь городами, улицами, зданиями.»", en: "Rule: The verb «интересуюсь» governs the instrumental case, and the instrumental plural ends in -ами/-ями: «городами», «улицами», «зданиями».\nLike this: 'Я интересуюсь городами, улицами, зданиями.'" } },
      { id: "t16", difficulty: "medium", category: "acc",
        prompt: { es: "Corrige: «Я люблю свои старые школьные друзья.»", en: "Fix: «Я люблю свои старые школьные друзья.»" },
        answer: "Я люблю своих старых школьных друзей.",
        accept: ["я люблю своих старых школьных друзей", "я люблю своих старых школьных друзей."],
        trap: { es: "Regla: «Любить» lleva objeto de personas: en acusativo plural el adjetivo hace «школьных» y el sustantivo «друзей», las formas del genitivo.\nAsí se ve: «Я люблю своих старых школьных друзей.»", en: "Rule: «Любить» takes an object of people: in the accusative plural the adjective becomes «школьных» and the noun «друзей», the genitive forms.\nLike this: 'Я люблю своих старых школьных друзей.'" } },
      { id: "t17", difficulty: "medium", category: "aspect",
        prompt: { es: "Corrige: «МГУ основались в 1755 году.»", en: "Fix: «МГУ основались в 1755 году.»" },
        answer: "МГУ основали в 1755 году.",
        accept: ["мгу основали в 1755 году", "мгу основали в 1755 году."],
        trap: { es: "Regla: Para «se fundó» no hay sujeto: el verbo va en pasado de tercera persona del plural y sin «-ся»: «МГУ основали в 1755 году».\nAsí se ve: «МГУ основали в 1755 году.»", en: "Rule: There is no subject: the verb goes in the past, third person plural, and without «-ся»: «МГУ основали в 1755 году».\nLike this: 'МГУ основали в 1755 году.'" } },
      { id: "t18", difficulty: "medium", category: "kotoryj",
        prompt: { es: "Traduce: «Estos son mis amigos, de los que a menudo recibo cartas.»", en: "Translate: «These are my friends, from whom I often receive letters.»" },
        answer: "Это мои друзья, от которых я часто получаю письма.",
        accept: ["это мои друзья, от которых я часто получаю письма", "это мои друзья, от которых я часто получаю письма."],
        trap: { es: "Regla: «Который» toma el caso que pide la preposición: «от» rige genitivo, y el genitivo plural acaba en -их: «от которых».\nAsí se ve: «Это мои друзья, от которых я часто получаю письма.»", en: "Rule: «Который» takes the case required by the preposition: «от» governs the genitive, and the genitive plural ends in -их: «от которых».\nLike this: 'Это мои друзья, от которых я часто получаю письма.'" } },
      { id: "t19", difficulty: "medium", category: "kotoryj",
        prompt: { es: "Completa con «который»: «друзья, к ___ я ездил в гости».", en: "Fill in with «который»: «друзья, к ___ я ездил в гости»." },
        answer: "которым",
        trap: { es: "Regla: «Который» toma el caso que pide la preposición: «к» rige dativo, y el dativo plural acaba en -ым: «к которым».\nAsí se ve: «друзья, к которым я ездил в гости.»", en: "Rule: «Который» takes the case required by the preposition: «к» governs the dative, and the dative plural ends in -ым: «к которым».\nLike this: 'друзья, к которым я ездил в гости.'" } },
      { id: "t20", difficulty: "medium", category: "connector",
        prompt: { es: "Traduce: «Si mi amigo aprueba los exámenes, entrará en el instituto.»", en: "Translate: «If my friend passes the exams, he will enter the institute.»" },
        answer: "Если мой друг сдаст экзамены, то он поступит в институт.",
        accept: ["если мой друг сдаст экзамены, то он поступит в институт", "если мой друг сдаст экзамены, то он поступит в институт."],
        trap: { es: "Regla: Condicional real: la condición puede cumplirse y las dos partes van en futuro; «сдать» en futuro del perfectivo es «сдаст».\nAsí se ve: «Если мой друг сдаст экзамены, то он поступит в институт.»", en: "Rule: Real conditional: the condition can come true and both parts go in the future; «сдать» in the perfective future is «сдаст».\nLike this: 'Если мой друг сдаст экзамены, то он поступит в институт.'" } },
      { id: "t21", difficulty: "medium", category: "connector",
        prompt: { es: "Corrige: «Если бы я приеду в Москву, я бы гулял по улицам.»", en: "Fix: «Если бы я приеду в Москву, я бы гулял по улицам.»" },
        answer: "Если бы я приехал в Москву, я бы гулял по улицам.",
        accept: ["если бы я приехал в москву, я бы гулял по улицам", "если бы я приехал в москву, я бы гулял по улицам."],
        trap: { es: "Regla: Condicional irreal: «бы» más pasado en las dos partes; tras «если бы» el verbo va en pasado: «если бы я приехал».\nAsí se ve: «Если бы я приехал в Москву, я бы гулял по улицам.»", en: "Rule: Unreal conditional: «бы» plus the past in both parts; after «если бы» the verb goes in the past: «если бы я приехал».\nLike this: 'Если бы я приехал в Москву, я бы гулял по улицам.'" } },
      { id: "t22", difficulty: "medium", category: "connector",
        prompt: { es: "Traduce: «Nos perdimos, aunque ya conocíamos bien la ciudad.»", en: "Translate: «We got lost, although we already knew the city well.»" },
        answer: "Мы заблудились, хотя уже неплохо знали город.",
        accept: ["мы заблудились, хотя уже неплохо знали город", "мы заблудились, хотя уже неплохо знали город."],
        trap: { es: "Regla: «Хотя» (aunque) introduce un obstáculo que no impide lo principal, y el verbo va en indicativo: «хотя знали город».\nAsí se ve: «Мы заблудились, хотя уже неплохо знали город.»", en: "Rule: «Хотя» (although) introduces an obstacle that does not stop the main clause, and the verb stays in the indicative: «хотя знали город».\nLike this: 'Мы заблудились, хотя уже неплохо знали город.'" } },
      { id: "t23", difficulty: "medium", category: "plural",
        prompt: { es: "Completa: «интересуюсь ___» (города).", en: "Fill in: «интересуюсь ___» (города)." },
        answer: "городами",
        trap: { es: "Regla: El verbo «интересуюсь» rige instrumental, y el instrumental plural acaba en -ами/-ями: «городами», «улицами», «зданиями».\nAsí se ve: «интересуюсь городами.»", en: "Rule: The verb «интересуюсь» governs the instrumental case, and the instrumental plural ends in -ами/-ями: «городами», «улицами», «зданиями».\nLike this: 'интересуюсь городами.'" } },
      { id: "t24", difficulty: "medium", category: "aspect",
        prompt: { es: "Completa con «построить»: «В этом районе ___ новые дома».", en: "Fill in with «построить»: «В этом районе ___ новые дома»." },
        answer: "построят",
        trap: { es: "Regla: «Se construirán» sin sujeto: futuro del perfectivo en tercera persona del plural: «В этом районе построят новые дома».\nAsí se ve: «В этом районе построят новые дома.»", en: "Rule: It will be built with no subject: perfective future, third person plural: «В этом районе построят новые дома».\nLike this: 'В этом районе построят новые дома.'" } },
      { id: "t25", difficulty: "medium", category: "acc",
        prompt: { es: "Completa: «знаю этих ___» (москвичи).", en: "Fill in: «знаю этих ___» (москвичи)." },
        answer: "москвичей",
        trap: { es: "Regla: «Знать» lleva objeto de personas: el acusativo plural se dice como genitivo, así que «москвичи» se convierte en «москвичей».\nAsí se ve: «знаю этих москвичей.»", en: "Rule: «Знать» takes an object of people: the accusative plural is said like the genitive, so «москвичи» becomes «москвичей».\nLike this: 'знаю этих москвичей.'" } },

      // ═══════ 26‑35 · AVANZADO (cadenas, translate, orden) ═══════
      { id: "t26", difficulty: "hard", category: "plural",
        prompt: { es: "Ordena y escribe:", en: "Order and write:" },
        answer: "Я люблю гулять по улицам Москвы.",
        accept: ["я люблю гулять по улицам москвы", "я люблю гулять по улицам москвы."],
        words: ["Я", "люблю", "гулять", "по", "улицам", "Москвы"],
        trap: { es: "Regla: La preposición «по» rige dativo; el plural de «улицы» en dativo acaba en -ам: «гулять по улицам».\nAsí se ve: «Я люблю гулять по улицам Москвы.»", en: "Rule: The preposition «по» governs the dative case; the plural of «улицы» in the dative ends in -ам: «гулять по улицам».\nLike this: 'Я люблю гулять по улицам Москвы.'" } },
      { id: "t27", difficulty: "hard", category: "kotoryj",
        prompt: { es: "Traduce: «Hace poco me encontré con unos amigos que vinieron de Petersburgo.»", en: "Translate: «Recently I met friends who came from Petersburg.»" },
        answer: "Недавно я встретился с друзьями, которые приехали из Петербурга.",
        accept: ["недавно я встретился с друзьями, которые приехали из петербурга", "недавно я встретился с друзьями, которые приехали из петербурга."],
        trap: { es: "Regla: «Который» es el sujeto del verbo de la subordinada («приехали», «описывают»), así que va en nominativo plural: «которые».\nAsí se ve: «Недавно я встретился с друзьями, которые приехали из Петербурга.»", en: "Rule: «Который» is the subject of the verb in the subordinate clause («приехали», «описывают»), so it goes in the nominative plural: «которые».\nLike this: 'Недавно я встретился с друзьями, которые приехали из Петербурга.'" } },
      { id: "t28", difficulty: "hard", category: "connector",
        prompt: { es: "Traduce: «Si yo llegara a Moscú, pasearía por las calles y plazas.»", en: "Translate: «If I came to Moscow, I would walk along the streets and squares.»" },
        answer: "Если бы я приехал в Москву, я бы гулял по улицам и площадям.",
        accept: ["если бы я приехал в москву, я бы гулял по улицам и площадям", "если бы я приехал в москву, я бы гулял по улицам и площадям."],
        trap: { es: "Regla: El irreal lleva «бы» más pasado en las dos partes («если бы приехал», «я бы гулял»), y «по» rige dativo plural: «по улицам и площадям».\nAsí se ve: «Если бы я приехал в Москву, я бы гулял по улицам и площадям.»", en: "Rule: The unreal conditional takes «бы» plus the past in both parts («если бы приехал», «я бы гулял»), and «по» governs the dative plural: «по улицам и площадям».\nLike this: 'Если бы я приехал в Москву, я бы гулял по улицам и площадям.'" } },
      { id: "t29", difficulty: "hard", category: "kotoryj",
        prompt: { es: "Corrige: «Это друзья, с который я отдыхал на море.»", en: "Fix: «Это друзья, с который я отдыхал на море.»" },
        answer: "Это друзья, с которыми я отдыхал на море.",
        accept: ["это друзья, с которыми я отдыхал на море", "это друзья, с которыми я отдыхал на море."],
        trap: { es: "Regla: «Который» toma el caso que pide la preposición: «с» rige instrumental, y el instrumental plural acaba en -ыми: «с которыми».\nAsí se ve: «Это друзья, с которыми я отдыхал на море.»", en: "Rule: «Который» takes the case required by the preposition: «с» governs the instrumental, and the instrumental plural ends in -ыми: «с которыми».\nLike this: 'Это друзья, с которыми я отдыхал на море.'" } },
      { id: "t30", difficulty: "hard", category: "aspect",
        prompt: { es: "Traduce: «Cada año en Moscú se construyen nuevas estaciones de metro.»", en: "Translate: «Every year new metro stations are built in Moscow.»" },
        answer: "Каждый год в Москве строят новые станции метро.",
        accept: ["каждый год в москве строят новые станции метро", "каждый год в москве строят новые станции метро."],
        trap: { es: "Regla: Cada año se construyen estaciones y no hay sujeto: presente del imperfectivo en tercera persona del plural, sin «-ся»: «строят».\nAsí se ve: «Каждый год в Москве строят новые станции метро.»", en: "Rule: There is no subject and it happens every year: imperfective present, third person plural, without «-ся»: «строят».\nLike this: 'Каждый год в Москве строят новые станции метро.'" } },
      { id: "t31", difficulty: "hard", category: "aspect",
        prompt: { es: "Ordena y escribe:", en: "Order and write:" },
        answer: "Московский университет основали в 1755 году.",
        accept: ["московский университет основали в 1755 году", "московский университет основали в 1755 году."],
        words: ["Московский", "университет", "основали", "в", "1755", "году"],
        trap: { es: "Regla: Para «se fundó» no hay sujeto: el verbo va en pasado de tercera persona del plural y sin «-ся»: «МГУ основали в 1755 году».\nAsí se ve: «Московский университет основали в 1755 году.»", en: "Rule: There is no subject: the verb goes in the past, third person plural, and without «-ся»: «МГУ основали в 1755 году».\nLike this: 'Московский университет основали в 1755 году.'" } },
      { id: "t32", difficulty: "hard", category: "connector",
        prompt: { es: "Traduce: «Aunque hacía frío y llovía, se reunió mucha gente en el estadio.»", en: "Translate: «Although it was cold and rainy, many people gathered at the stadium.»" },
        answer: "Хотя была холодная и дождливая погода, на стадионе собралось много народа.",
        accept: ["хотя была холодная и дождливая погода, на стадионе собралось много народа", "хотя была холодная и дождливая погода, на стадионе собралось много народа."],
        trap: { es: "Regla: El obstáculo fue real, así que «aunque» se dice «хотя» y el verbo va en indicativo: «Хотя была холодная и дождливая погода».\nAsí se ve: «Хотя была холодная и дождливая погода, на стадионе собралось много народа.»", en: "Rule: The obstacle really happened, so «хотя» introduces it and the verb stays in the indicative: «Хотя была холодная и дождливая погода».\nLike this: 'Хотя была холодная и дождливая погода, на стадионе собралось много народа.'" } },
      { id: "t33", difficulty: "hard", category: "connector",
        prompt: { es: "Corrige: «Если бы занимался, сдал экзамен хорошо.»", en: "Fix: «Если бы занимался, сдал экзамен хорошо.»" },
        answer: "Если бы занимался, то сдал бы экзамен хорошо.",
        accept: ["если бы занимался, то сдал бы экзамен хорошо", "если бы занимался, то сдал бы экзамен хорошо.", "если бы занимался, сдал бы экзамен хорошо", "если бы занимался, сдал бы экзамен хорошо."],
        trap: { es: "Regla: En el irreal «бы» aparece en las dos partes; como ya está en «если бы», la parte del resultado une el pasado y «бы»: «сдали бы».\nAsí se ve: «Если бы занимался, то сдал бы экзамен хорошо.»", en: "Rule: In the unreal conditional «бы» appears in both parts; since «если бы» already has it, the result part joins the past and «бы»: «сдали бы».\nLike this: 'Если бы занимался, то сдал бы экзамен хорошо.'" } },
      { id: "t34", difficulty: "hard", category: "connector",
        prompt: { es: "Traduce: «Si yo llegara a Moscú, pasearía por las calles que se describen en los libros, aunque siempre haya gente.»", en: "Translate: «If I came to Moscow, I would walk along the streets described in books, although there are always people.»" },
        answer: "Если бы я приехал в Москву, я бы гулял по улицам, которые описывают в книгах, хотя там всегда много людей.",
        accept: ["если бы я приехал в москву, я бы гулял по улицам, которые описывают в книгах, хотя там всегда много людей", "если бы я приехал в москву, я бы гулял по улицам, которые описывают в книгах, хотя там всегда много людей."],
        trap: { es: "Regla: La frase junta tres cosas: irreal con «бы» más pasado («если бы приехал», «я бы гулял»), «которые» en nominativo plural como sujeto de «описывают» y «хотя» con indicativo.\nAsí se ve: «Если бы я приехал в Москву, я бы гулял по улицам, которые описывают в книгах, хотя там всегда много людей.»", en: "Rule: The sentence packs three things: the unreal conditional with «бы» plus the past («если бы приехал», «я бы гулял»), «которые» in the nominative plural as the subject of «описывают», and «хотя» with the indicative.\nLike this: 'Если бы я приехал в Москву, я бы гулял по улицам, которые описывают в книгах, хотя там всегда много людей.'" } },
      { id: "t35", difficulty: "hard", category: "plural",
        prompt: { es: "Ordena y escribe:", en: "Order and write:" },
        answer: "Я люблю читать об улицах, площадях и памятниках Москвы.",
        accept: ["я люблю читать об улицах, площадях и памятниках москвы", "я люблю читать об улицах, площадях и памятниках москвы."],
        words: ["Я", "люблю", "читать", "об", "улицах", "площадях", "и", "памятниках", "Москвы"],
        trap: { es: "Regla: «Leer sobre» se dice con «о», que se convierte en «об» ante vocal («об улицах»), y el sustantivo va en preposicional plural, que acaba en -ах: «об улицах, площадях и памятниках».\nAsí se ve: «Я люблю читать об улицах, площадях и памятниках Москвы.»", en: "Rule: Reading about something uses «о», which becomes «об» before a vowel («об улицах»), and the noun goes in the prepositional plural, which ends in -ах: «об улицах, площадях и памятниках».\nLike this: 'Я люблю читать об улицах, площадях и памятниках Москвы.'" } },
    ],
  },
};
