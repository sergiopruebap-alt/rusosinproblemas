import type { DorogaModule } from "./doroga1-grammar";

// ============================================================
//  FASE I · УРОК 3 (Дорога в Россию 2, базовый B1)
//  PDF: «Дорога в Россию 2» (базовый уровень), Урок 3 (págs. 72–113).
//  Речевые образцы (verbatim del libro):
//    «У моего младшего брата нет мобильного телефона.
//     Я так хочу, чтобы лето не кончалось...
//     Чтобы много знать, надо много учиться.»
//  Грамматический материал del урока (verbatim del índice del libro):
//    • Родительный падеж (2) — основные значения:
//      1) обладание; 2) отрицание существования (нет / не было / не будет);
//      3) происхождение (из / от / с + Р.); 4) характеристика, качество,
//         принадлежность (N + Р.); 5) время (точная дата, в начале/конце);
//      6) количество (сколько / много + Р.).
//    • Местоимение «свой, своя, своё» в родительном падеже.
//    • Сложноподчинённое предложение со словом «который» в родительном
//      падеже (у которого / которого / из которого / от которого).
//    • Сложное предложение с союзом «чтобы»: выражение желания,
//      цели и необходимости действия.
//  Тексты del урока: «Московские новости» (С. Безруков, Е. Рождественская,
//    А. Пугачёва), «Проводы зимы» (блины), «Ночной звонок», письма.
//  Es la TERCERA lección del Libro 2 (базовый B1): tras el предложный (Урок 1)
//  y el винительный (Урок 2), el alumno afronta el caso más frecuente del
//  ruso — el родительный падеж (caso 2) en sus SEIS valores — y suma dos
//  mecanismos de frase compleja: «который» en genitivo y «чтобы» (deseo,
//  finalidad, necesidad). La trampa central del hispanohablante es que el
//  genitivo ruso hace el trabajo de tres preposiciones españolas: «de»
//  (posesión/procedencia), y la negación «no hay» (нет + Р.), además del
//  partitivo de cantidad.
// ============================================================

export const B2L3_MODULE: DorogaModule = {
  id: "b2-l3",
  book: 2,
  lesson: 3,
  fase: "I",
  urokTitleRu: "У моего младшего брата нет мобильного телефона. Чтобы много знать, надо много учиться.",
  urokTitleEs: "Mi hermano pequeño no tiene móvil. Para saber mucho, hay que estudiar mucho.",
  skill: {
    es: "Dominar los SEIS valores del родительный падеж (caso 2): 1) обладание — «У + Р. + есть» (У моего друга день рождения); 2) отрицание существования — «У + Р. + нет + Р.» (У Виктора нет мобильного телефона) y en pasado/futuro «не было / не будет + Р.»; 3) происхождение — «из / с + Р.» (откуда? из Москвы) y «от + Р.» (от кого? от друга); 4) характеристика / принадлежность — «N + Р.» (какой? чей? — Театр юного зрителя, машина моего брата, книга русского языка); 5) время — fecha exacta «10 декабря 1985 года» y «в начале / середине / конце + Р.»; 6) количество — «сколько + Р. pl», «много / мало + Р.», numerales 5+ + Р. pl.\nDeclinar «свой» en genitivo (от своего m/n, от своей f, от своих pl) con la regla reflexiva de 3.ª persona (от своего = del sujeto, от его = de otro).\nConstruir subordinadas con «который» en genitivo (у которого / которого / из которого / от которого — которого m/n, которой f, которых pl), declinado por su función en la subordinada.\nConstruir frases complejas con «чтобы»: deseo (хочу, чтобы + S + pasado: «Я хочу, чтобы мой друг поступил в университет»), finalidad (чтобы + infinitivo [mismo sujeto] o чтобы + S + pasado [sujeto distinto]: «приехал, чтобы посмотреть» / «чтобы он показал»), necesidad (Чтобы + infinitivo, надо/нужно + infinitivo: «Чтобы много знать, надо много учиться»).",
    en: "Master the SIX values of the genitive case (case 2): 1) possession — «У + gen. + есть»; 2) negation of existence — «У + gen. + нет + gen.» and past/future «не было / не будет + gen.»; 3) origin — «из / с + gen.» (from where?) and «от + gen.» (from whom?); 4) characteristic / possession — «N + gen.» (what kind? whose?); 5) time — exact date «10 декабря 1985 года» and «в начале / середине / конце + gen.»; 6) quantity — «сколько + gen. pl», «много / мало + gen.», numerals 5+ + gen. pl.\nDecline «свой» in the genitive (от своего m/n, от своей f, от своих pl) with the reflexive 3rd person rule.\nBuild subordinate clauses with «который» in the genitive (у которого / которого / из которого / от которого).\nBuild complex sentences with «чтобы»: desire (хочу, чтобы + S + past), purpose (чтобы + infinitive [same subject] or чтобы + S + past [different subject]), necessity (Чтобы + infinitive, надо/нужно + infinitive).",
  },
  requires: ["b2-l1", "b2-l2"], // предложный (Урок 1) + винительный (Урок 2) ya adquiridos.

  // ---------- 1. SUB-TARJETAS DE GRAMÁTICA PURA ----------
  subCards: [
    // ---- 3.1 Родительный · обладание + отрицание существования ----
    {
      id: "b2l3-gen-possess-neg",
      title: {
        es: "Родительный (2) · обладание + отрицание: У + Р. + есть / нет",
        en: "Genitive (2) · possession + negation: У + gen. + есть / нет",
      },
      ruleStructured: {
        lead: {
          es: "El PRIMER valor del родительный падеж combina обладание y отрицание существования. Para expresar «tener / no tener» el ruso usa la construcción «У + (кого? Р.) + есть / нет + (чего? Р.)»: «У моего близкого друга есть машина» / «У Виктора нет мобильного телефона». En pasado y futuro la negación es «не было / не будет + Р.»: «в киоске не было этого журнала». Terminaciones: m/n adj -ого/-его, sust -а/-я; f adj -ой/-ей, sust -ы/-и.",
          en: "The FIRST value of the genitive case combines possession and negation of existence. To express 'have / not have' Russian uses «У + (кого? gen.) + есть / нет + (чего? gen.)». In past and future the negation is «не было / не будет + gen.». Endings: m/n adj -ого/-его, noun -а/-я; f adj -ой/-ей, noun -ы/-и.",
        },
        points: [
          { tag: { es: "У + Р. + есть", en: "У + gen. + есть" }, text: { es: "«У моего близкого друга сегодня день рождения», «У этой студентки есть новый учебник». Pregunta: у кого? (Р.)", en: "«У моего близкого друга сегодня день рождения». Question: у кого? (gen.)" } },
          { tag: { es: "У + Р. + нет + Р.", en: "У + gen. + нет + gen." }, text: { es: "«У Виктора нет мобильного телефона», «У Иры нет тёплой шубы». Negación de existencia: нет exige genitivo.", en: "«У Виктора нет мобильного телефона». Negation of existence: нет demands the genitive." } },
          { tag: { es: "не было / не будет + Р.", en: "не было / не будет + gen." }, text: { es: "Pasado: «вчера в киоске не было этого журнала»; futuro: «в этом доме не будет продуктового магазина».", en: "Past: «не было этого журнала»; future: «не будет продуктового магазина»." } },
          { tag: { es: "m / n", en: "m / n" }, text: { es: "adj -ого/-его (нового, большого, хорошего), sust -а/-я (друга, музея, героя). «нет мобильного телефона».", en: "adj -ого/-его, noun -а/-я. «нет мобильного телефона»." } },
          { tag: { es: "f", en: "f" }, text: { es: "adj -ой/-ей (новой, большой, хорошей), sust -ы/-и (школы, земли, тетради). «нет тёплой шубы».", en: "adj -ой/-ей, noun -ы/-и. «нет тёплой шубы»." } },
          { tag: { es: "preguntas", en: "questions" }, text: { es: "у кого? (poseedor, Р.); нет кого? чего? (lo que falta, Р.); у какого? / нет какого? (m); у какой? / нет какой? (f).", en: "у кого?; нет кого? чего?; у какого? / нет какого? (m); у какой? / нет какой? (f)." } },
        ],
      },
      rule: {
        es: "El primer bloque del родительный падеж reúne dos valores que el español expresa de muy distinta manera: обладание («tener») y отрицание существования («no haber / no tener»). El ruso los unifica en la construcción «У + (кого? Р.) + есть / нет + (чего? Р.)»: el poseedor va en genitivo precedido de «У», y lo poseído (o ausente) también en genitivo tras «есть» (afirmación) o «нет» (negación). «У моего близкого друга сегодня день рождения», «У этой студентки ещё нет нового учебника», «У Виктора нет мобильного телефона», «У Иры нет тёплой шубы», «У моей младшей сестры большие голубые глаза». En pasado y futuro la negación se construye con «не было / не будет + Р.»: «вчера в киоске не было этого журнала», «в этом доме не будет продуктового магазина», «после уроков не будет студенческого собрания». Las terminaciones del genitivo son: masculino y neutro — adjetivo en -ого/-его (нового, большого, хорошего, мобильного) y sustantivo en -а/-я (друга, телефона, музея, героя, окна); femenino — adjetivo en -ой/-ей (новой, большой, хорошей, тёплой) y sustantivo en -ы/-и (школы, земли, тетради, шубы), con la regla de los 7 letras (к,г,х,ж,ш,щ,ч,ц → -и en vez de -ы: книги, шапки, вещи). Las preguntas son «у кого?» (poseedor), «нет кого? чего?» (lo ausente), «у какого? / нет какого?» (m), «у какой? / нет какой?» (f). La trampa del hispanohablante es triple: (1) usar el nominativo tras нет («нет мобильный телефон» en vez de «нет мобильного телефона»), calco de «no tiene móvil» donde el español mantiene el acusativo; (2) olvidar la «У» inicial del poseedor («Виктор нет телефона» en vez de «У Виктора нет телефона»); (3) usar «не» + verbo (нет меня есть) en vez del «нет» existential + genitivo.",
        en: "The first block of the genitive case joins two values that Spanish expresses very differently: possession ('to have') and negation of existence ('not to have / there is not'). Russian unifies them in «У + (кого? gen.) + есть / нет + (чего? gen.)». In past and future the negation uses «не было / не будет + gen.». Endings: m/n — adj -ого/-его, noun -а/-я; f — adj -ой/-ей, noun -ы/-и (with the 7-letter rule: -и instead of -ы after к,г,х,ж,ш,щ,ч,ц). The trap: (1) using the nominative after нет; (2) forgetting the initial «У» of the possessor; (3) using «не» + verb instead of the existential «нет» + genitive.",
      },
      why: {
        es: "El español reparte «tener / no tener / no haber» entre tres verbos y el orden: «tengo un libro» (verbo tener + OD), «no tengo móvil» (no + tener + OD), «no hay revista» (no + haber + sujeto). El ruso refunde todo en un solo mecanismo: «У + Р. + есть / нет + Р.». El poseedor no es el sujeto — es un complemento en genitivo tras «У» (literalmente «cerca de»); y lo poseído va en genitivo tras «есть» o «нет».\n\nLo inevitable es el genitivo tras «нет». Tú dirías «no hay revista» con «revista» en nominativo; el ruso dice «нет журнала» con «журнала» en genitivo. Es la marca de la NEGACIÓN DE EXISTENCIA: lo que no existe se pone en genitivo, no en nominativo. Y el poseedor se introduce con «У» + genitivo porque el ruso no tiene verbo «tener»: en vez de «Виктор tiene» dice «У Виктора есть» (literal «cerca de Víktor hay»). Por eso el título del урок — «У моего младшего брата нет мобильного телефона» — condensa los dos mecanismos: «У + Р. (брата) + нет + Р. (телефона)». La extensión al pasado/futuro es mecánica: «есть» desaparece, «нет» se vuelve «не было» / «не будет» + Р.",
        en: "Spanish splits 'have / not have / there is not' among three verbs. Russian fuses everything in «У + gen. + есть / нет + gen.». The possessor is not the subject — it is a genitive complement after «У»; what is possessed goes in the genitive after «есть» or «нет».\n\nWhat is inevitable is the genitive after «нет». You would say 'no hay revista' with 'revista' in the nominative; Russian says «нет журнала» with «журнала» in the genitive. It is the mark of NEGATION OF EXISTENCE: what does not exist goes in the genitive. And the possessor is introduced with «У» + genitive because Russian has no verb 'to have': instead of 'Víktor tiene' it says «У Виктора есть» (literally 'near Víktor there is').",
      },
      table: {
        caption: {
          es: "Родительный · обладание + отрицание: У + Р. + есть/нет + Р.; не было/не будет + Р.",
          en: "Genitive · possession + negation: У + gen. + есть/нет + gen.; не было/не будет + gen.",
        },
        headers: [
          { es: "construcción", en: "construction" },
          { es: "pregunta", en: "question" },
          { es: "terminación", en: "ending" },
          { es: "ejemplo", en: "example" },
        ],
        rows: [
          { label: { es: "У + Р. + есть", en: "У + gen. + есть" }, cells: ["у кого?", "m/n adj -ого/-его", "У моего друга есть машина."] },
          { label: { es: "У + Р. + нет + Р.", en: "У + gen. + нет + gen." }, cells: ["нет кого? чего?", "m/n -а/-я", "У Виктора нет мобильного телефона."] },
          { label: { es: "У + Р. + нет + Р. (f)", en: "У + gen. + нет + gen. (f)" }, cells: ["нет какой?", "f adj -ой/-ей, sust -ы/-и", "У Иры нет тёплой шубы."] },
          { label: { es: "не было + Р.", en: "не было + gen." }, cells: ["нет чего? (pasado)", "Р. sg/pl", "Вчера не было этого журнала."] },
          { label: { es: "не будет + Р.", en: "не будет + gen." }, cells: ["нет чего? (futuro)", "Р. sg/pl", "Не будет продуктового магазина."] },
        ],
      },
      examples: [
        { ru: "У моего младшего брата нет мобильного телефона.", es: "Mi hermano pequeño no tiene móvil.", en: "My younger brother has no mobile phone." },
        { ru: "У моего близкого друга сегодня день рождения.", es: "Mi amigo íntimo hoy cumple años.", en: "My close friend has a birthday today." },
        { ru: "У этой студентки ещё нет нового учебника.", es: "Esta estudiante todavía no tiene un libro nuevo.", en: "This student does not yet have a new textbook." },
        { ru: "У Иры нет тёплой шубы.", es: "Ira no tiene un abrigo de piel cálido.", en: "Ira has no warm fur coat." },
        { ru: "Вчера в киоске не было этого журнала.", es: "Ayer en el quiosco no estaba esta revista.", en: "Yesterday this magazine was not in the kiosk." },
        { ru: "В этом доме не будет продуктового магазина.", es: "En este edificio no habrá una tienda de alimentación.", en: "There will be no grocery store in this building." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa con «teléfono».", en: "Complete with 'phone'." },
          ru: "У Виктора нет мобильного ___",
          options: ["телефона", "телефон", "телефону", "телефоне"],
          answer: "телефона",
          explanation: { es: "Regla: Tras «нет», lo que falta va en genitivo y el masculino «телефон» acaba en -а: «нет мобильного телефона».\nAsí se ve: «У Виктора нет мобильного телефона.»", en: "Rule: After «нет», what is missing goes in the genitive case, and the masculine «телефон» ends in -а: «нет мобильного телефона».\nLike this: 'У Виктора нет мобильного телефона.'" },
          trap: { es: "Ojo: «Телефон» es la forma base; tras «нет» lo que falta va siempre en genitivo, así que «телефона».", en: "Watch out: «Телефон» is the base form; after «нет» what is missing always goes in the genitive, so «телефона»." },
        },
        {
          prompt: { es: "Completa con «abrigo de pieles».", en: "Complete with 'fur coat'." },
          ru: "У Иры нет тёплой ___",
          options: ["шубы", "шуба", "шубу", "шубой"],
          answer: "шубы",
          explanation: { es: "Regla: Tras «нет», lo que falta va en genitivo y el femenino «шуба» acaba en -ы: «нет тёплой шубы».\nAsí se ve: «У Иры нет тёплой шубы.»", en: "Rule: After «нет», what is missing goes in the genitive case, and the feminine «шуба» ends in -ы: «нет тёплой шубы».\nLike this: 'У Иры нет тёплой шубы.'" },
          trap: { es: "Ojo: «Шуба» es nominativo y «шубу» acusativo; tras «нет» hace falta el genitivo: «шубы».", en: "Watch out: «Шуба» is nominative and «шубу» accusative; after «нет» the genitive «шубы» is needed." },
        },
        {
          prompt: { es: "Completa con la preposición.", en: "Complete with the preposition." },
          ru: "___ моего друга день рождения.",
          options: ["У", "В", "На", "О"],
          answer: "У",
          explanation: { es: "Regla: Para decir que alguien tiene algo, el ruso no usa verbo «tener»: pone al poseedor detrás de «у» en genitivo: «у моего друга».\nAsí se ve: «У моего друга день рождения.»", en: "Rule: To say that someone has something, Russian does not use a verb like \"to have\": it puts the possessor after «у» in the genitive case: «у моего друга».\nLike this: 'У моего друга день рождения.'" },
          trap: { es: "Ojo: El ruso no tiene verbo «tener»: el poseedor se presenta con «у» más genitivo, no con «в», «на» ni «о».", en: "Watch out: Russian has no verb \"to have\": the possessor is introduced with «у» plus the genitive, not with «в», «на» or «о»." },
        },
      ],
    },

    // ---- 3.2 Родительный · происхождение (из / от / с + Р.) ----
    {
      id: "b2l3-gen-origin",
      title: {
        es: "Родительный (2) · происхождение: из / с / от + Р.",
        en: "Genitive (2) · origin: из / с / от + gen.",
      },
      ruleStructured: {
        lead: {
          es: "El TERCER valor del родительный падеж es el происхождение: de dónde se viene o de quién se recibe. «откуда?» rige «из / с + Р.» (lugar de procedencia: из Москвы, с факультета); «от кого?» rige «от + Р.» (persona de quien se recibe: от друга, от сестры). Las terminaciones son las mismas del genitivo: m/n adj -ого/-его, sust -а/-я; f adj -ой/-ей, sust -ы/-и.",
          en: "The THIRD value of the genitive case is origin: where one comes from or whom one receives from. «откуда?» governs «из / с + gen.» (place of origin); «от кого?» governs «от + gen.» (person one receives from). Same genitive endings.",
        },
        points: [
          { tag: { es: "из + Р.", en: "из + gen." }, text: { es: "«Джон приехал из большого города», «бабушка приехала из маленькой деревни». Lugar de procedencia (edificio/ciudad).", en: "«Джон приехал из большого города». Place of origin." } },
          { tag: { es: "с / со + Р.", en: "с / со + gen." }, text: { es: "«с факультета, со стадиона, с вокзала, с концерта, с выставки, с почты». Superficie/evento (variante de «из»).", en: "«с факультета, со стадиона». Surface/event (variant of «из»)." } },
          { tag: { es: "от + Р.", en: "от + gen." }, text: { es: "«Анна получила письмо от своего нового знакомого», «Иван получил письмо от своей американской подруги». Persona de quien se recibe.", en: "«Анна получила письмо от своего нового знакомого». Person one receives from." } },
          { tag: { es: "m / n", en: "m / n" }, text: { es: "adj -ого/-его (большого, нового, американского), sust -а/-я (города, знакомого, друга).", en: "adj -ого/-его, noun -а/-я." } },
          { tag: { es: "f", en: "f" }, text: { es: "adj -ой/-ей (маленькой, американской), sust -ы/-и (деревни, подруги, школы).", en: "adj -ой/-ей, noun -ы/-и." } },
          { tag: { es: "preguntas", en: "questions" }, text: { es: "откуда? (из/с + Р., lugar); от кого? (от + Р., persona); из какого? / от какого? (m); из какой? / от какой? (f).", en: "откуда? (из/с + gen.); от кого? (от + gen.); из какого? / от какого? (m)." } },
        ],
      },
      rule: {
        es: "El tercer valor del родительный падеж expresa el происхождение — de dónde se viene o de quién se recibe algo — y se construye con tres preposiciones seguidas de genitivo. «из + Р.» indica procedencia de un lugar (edificio, ciudad, institución): «Джон приехал из большого города», «бабушка приехала из маленькой деревни», «друзья пришли из театра, из института, из музея, из парка, из кафе». «с / со + Р.» es la variante de «из» usada con superficies y eventos: «с факультета, со стадиона, с вокзала, с концерта, с выставки, с почты, с экскурсии». «от + Р.» indica procedencia de una PERSONA o de un punto concreto: «Анна получила письмо от своего нового знакомого», «Иван получил письмо от своей американской подруги», «письмо от сестры и её мужа». Las terminaciones son las generales del genitivo: m/n adjetivo -ого/-его (большого, нового, американского) y sustantivo -а/-я (города, знакомого, друга, города); f adjetivo -ой/-ей (маленькой, американской) y sustantivo -ы/-и (деревни, подруги, школы). Las preguntas son «откуда?» (¿de dónde? — из/с + Р.) y «от кого?» (¿de quién? — от + Р.), y con adjetivo «из какого? / от какого?» (m), «из какой? / от какой?» (f). La trampa del hispanohablante es doble: (1) confundir «из» (edificio/ciudad) con «с/со» (superficie/evento) — el ruso reparte como en Урок 1 «в/на» pero para el origen (из↔в, с↔на: «в университете» → «из университета»; «на факультете» → «с факультета»); (2) usar «от» para lugares («от Москвы» en vez de «из Москвы») — «от» es solo para personas o puntos concretos. Regla mnemotécnica: el origen es el ESPEJO del lugar de Урок 1 — где? в/на + П. → откуда? из/с + Р.",
        en: "The third value of the genitive case expresses origin — where one comes from or whom one receives from — and is built with three prepositions followed by the genitive. «из + gen.» = origin from a place (building, city). «с / со + gen.» is the variant of «из» used with surfaces and events. «от + gen.» = origin from a PERSON or a concrete point. Same genitive endings. The trap: (1) confusing «из» (building/city) with «с/со» (surface/event) — Russian distributes as in Lesson 1 «в/на» but for origin (из↔в, с↔на); (2) using «от» for places. Mnemonic: origin is the MIRROR of place from Lesson 1 — где? в/на + prep. → откуда? из/с + gen.",
      },
      why: {
        es: "El español usa «de» para todo: «vengo DE Moscú», «vengo DEL instituto», «recibí una carta DE mi amigo», «bajé DE la montaña». Una sola preposición para lugar, persona y superficie. El ruso parte ese «de» en tres: «из» (de un recinto: из Москвы, из института), «с/со» (de una superficie o evento: со стадиона, с выставки) y «от» (de una persona o punto: от друга, от сестры). Y las tres rigen genitivo.\n\nLo inevitable es el espejo con Урок 1. En la lección anterior aprendiste «где? в/на + П.» (estar en). El origen es su reverso exacto: «откуда? из/с + Р.». La pareja es rígidamente léxica: lo que está «в университете» se viene «из университета»; lo que está «на факультете» se viene «с факультета»; lo que está «на выставке» se viene «с выставки». Y «от» se reserva para personas y puntos concretos (от друга, от врача, от остановки), nunca para ciudades o edificios. Así, «из большого города» (m) y «из маленькой деревни» (f) comparten terminaciones genitivas, pero la preposición depende del tipo de lugar, igual que en Урок 1 la preposición dependía del tipo de estancia.",
        en: "Spanish uses «de» for everything. Russian splits that «de» in three: «из» (from an enclosure), «с/со» (from a surface or event), «от» (from a person or point). All three govern the genitive.\n\nWhat is inevitable is the mirror with Lesson 1. Where you learned «где? в/на + prep.» (to be in), origin is its exact reverse: «откуда? из/с + gen.». The pairing is rigidly lexical: what is «в университете» comes «из университета»; what is «на факультете» comes «с факультета». And «от» is reserved for persons and concrete points.",
      },
      table: {
        caption: {
          es: "Родительный · происхождение: из/с + Р. (откуда?), от + Р. (от кого?)",
          en: "Genitive · origin: из/с + gen. (откуда?), от + gen. (от кого?)",
        },
        headers: [
          { es: "pregunta", en: "question" },
          { es: "preposición", en: "preposition" },
          { es: "terminación", en: "ending" },
          { es: "ejemplo", en: "example" },
        ],
        rows: [
          { label: { es: "откуда? (m)", en: "откуда? (m)" }, cells: ["из + Р.", "m/n adj -ого/-его, sust -а/-я", "Джон приехал из большого города."] },
          { label: { es: "откуда? (f)", en: "откуда? (f)" }, cells: ["из + Р.", "f adj -ой/-ей, sust -ы/-и", "Бабушка приехала из маленькой деревни."] },
          { label: { es: "откуда? (superficie)", en: "откуда? (surface)" }, cells: ["с / со + Р.", "m/n -а/-я", "Друзья пришли со стадиона, с выставки."] },
          { label: { es: "от кого? (persona)", en: "от кого? (person)" }, cells: ["от + Р.", "m/n -ого/-его, f -ой/-ей", "Письмо от своего нового знакомого."] },
        ],
      },
      examples: [
        { ru: "Джон приехал из большого города.", es: "John vino de una ciudad grande.", en: "John came from a big city." },
        { ru: "Наша бабушка приехала из маленькой деревни.", es: "Nuestra abuela vino de un pueblo pequeño.", en: "Our grandmother came from a small village." },
        { ru: "Анна получила письмо от своего нового знакомого.", es: "Ana recibió una carta de su nuevo conocido.", en: "Anna received a letter from her new acquaintance." },
        { ru: "Иван получил письмо от своей американской подруги.", es: "Iván recibió una carta de su amiga americana.", en: "Ivan received a letter from his American friend." },
        { ru: "Друзья пришли из театра, из музея, с факультета, со стадиона.", es: "Los amigos vinieron del teatro, del museo, de la facultad, del estadio.", en: "The friends came from the theatre, the museum, the faculty, the stadium." },
        { ru: "Спортсмен прыгнул с высокой горы.", es: "El deportista saltó desde una montaña alta.", en: "The athlete jumped from a high mountain." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa con «ciudad».", en: "Complete with 'city'." },
          ru: "приехал из большого ___",
          options: ["города", "город", "городу", "городе"],
          answer: "города",
          explanation: { es: "Regla: Tras «из», el lugar de procedencia va en genitivo y el masculino «город» acaba en -а: «из большого города».\nAsí se ve: «приехал из большого города.»", en: "Rule: After «из», the place someone comes from goes in the genitive case, and the masculine «город» ends in -а: «из большого города».\nLike this: 'приехал из большого города.'" },
          trap: { es: "Ojo: «Город» es la forma base; tras «из» el lugar de procedencia va en genitivo: «города».", en: "Watch out: «Город» is the base form; after «из» the place someone comes from goes in the genitive: «города»." },
        },
        {
          prompt: { es: "Completa con la preposición.", en: "Complete with the preposition." },
          ru: "письмо ___ своего знакомого.",
          options: ["от", "из", "с", "у"],
          answer: "от",
          explanation: { es: "Regla: Para decir de qué persona se recibe algo se usa «от» más genitivo: «письмо от друга»; «из» y «с» son para lugares.\nAsí se ve: «письмо от своего знакомого.»", en: "Rule: To say from which person something is received, use «от» plus the genitive case: «письмо от друга»; «из» and «с» are for places.\nLike this: 'письмо от своего знакомого.'" },
          trap: { es: "Ojo: «Из» y «с» acompañan lugares («из города», «с вокзала»); aquí quien envía la carta es una persona, así que «от».", en: "Watch out: «Из» and «с» go with places («из города», «с вокзала»); here the one who sends the letter is a person, so «от»." },
        },
        {
          prompt: { es: "Completa con la preposición.", en: "Complete with the preposition." },
          ru: "пришёл ___ факультета.",
          options: ["с", "из", "от", "у"],
          answer: "с",
          explanation: { es: "Regla: Si estabas en «на факультете», de ahí sales con «с» más genitivo: «пришёл с факультета»; «с» es el espejo de «на», como «из» lo es de «в».\nAsí se ve: «пришёл с факультета.»", en: "Rule: If you were at «на факультете», you leave with «с» plus the genitive: «пришёл с факультета»; «с» mirrors «на», just as «из» mirrors «в».\nLike this: 'пришёл с факультета.'" },
          trap: { es: "Ojo: «Из» es el espejo de «в» y «с» el de «на»; «факультет» va con «на» (estabas «на факультете»), así que el origen es «с факультета».", en: "Watch out: «Из» mirrors «в» and «с» mirrors «на»; «факультет» goes with «на» (you were at «на факультете»), so the origin is «с факультета»." },
        },
      ],
    },

    // ---- 3.3 Родительный · характеристика / принадлежность (N + Р.) ----
    {
      id: "b2l3-gen-character",
      title: {
        es: "Родительный (2) · характеристика / принадлежность: N + Р.",
        en: "Genitive (2) · characteristic / possession: N + gen.",
      },
      ruleStructured: {
        lead: {
          es: "El CUARTO valor del родительный падеж es la característica, calidad o pertenencia SIN preposición: un sustantivo en nominativo seguido de otro en genitivo responde «какой? чей?»: «Театр юного зрителя» (¿qué teatro? — de los jóvenes espectadores), «машина моего брата» (¿de quién es el coche? — de mi hermano), «книга русского языка» (¿de qué? — de ruso). El genitivo posesivo NO cambia aunque el sustantivo cabeza cambie de caso: «учебник (И./В./П.) русского языка».",
          en: "The FOURTH value of the genitive case is the characteristic, quality or possession WITHOUT preposition: a nominative noun followed by another in the genitive answers «какой? чей?». The possessive genitive does NOT change when the head noun changes case.",
        },
        points: [
          { tag: { es: "N + Р. (какой?)", en: "N + gen. (какой?)" }, text: { es: "«Театр юного зрителя», «карта Западной Сибири», «Здание Большого театра». El 2.º sustantivo (Р.) caracteriza al 1.º.", en: "«Театр юного зрителя», «карта Западной Сибири». The 2nd noun (gen.) characterizes the 1st." } },
          { tag: { es: "N + Р. (чей?)", en: "N + gen. (чей?)" }, text: { es: "«рассказ русского писателя А.П. Чехова», «машина моего старшего брата», «кольцо моей дорогой бабушки». Pertenencia: ¿de quién?", en: "«рассказ А.П. Чехова», «машина моего брата». Possession: whose?" } },
          { tag: { es: "preguntas", en: "questions" }, text: { es: "какой? (m, ¿qué tipo?), чья? (f, ¿de quién?), чьё? (n), чьи? (pl). La pregunta va en nominativo; la respuesta en genitivo.", en: "какой? (m), чья? (f), чьё? (n), чьи? (pl). Question in nominative; answer in genitive." } },
          { tag: { es: "invariabilidad", en: "invariability" }, text: { es: "El genitivo posesivo NO varía con el caso del sustantivo cabeza: «учебник (1) русского языка (2)» = «нет учебника (2) русского языка (2)» = «в учебнике (6) русского языка (2)».", en: "The possessive genitive does NOT vary with the head noun's case." } },
          { tag: { es: "terminaciones", en: "endings" }, text: { es: "m/n adj -ого/-его (русского, московского), sust -а/-я (языка, театра, зрителя, Чехова); f adj -ой/-ей (иностранной, дорогой), sust -ы/-и (литературы, Сибири, бабушки).", en: "m/n adj -ого/-его, noun -а/-я; f adj -ой/-ей, noun -ы/-и." } },
        ],
      },
      rule: {
        es: "El cuarto valor del родительный падеж es el más «invisible» para el hispanohablante porque calca exactamente el «de» posesivo español, pero SIN preposición: dos sustantivos se yuxtaponen, el primero en nominativo (lo poseído/caracterizado) y el segundo en genitivo (el poseedor/la característica). Responde a las preguntas «какой?» (¿qué tipo?, m), «чья?» (¿de quién?, f), «чьё?» (n), «чьи?» (pl). Ejemplos del libro: «Театр юного зрителя» (¿qué teatro?), «рассказ русского писателя А.П. Чехова» (¿de quién el relato?), «карта Западной Сибири» (¿de qué mapa), «Здание Большого театра», «машина моего старшего брата» (¿de quién el coche?), «кольцо моей дорогой бабушки», «Библиотека иностранной литературы», «Здание московского Малого театра», «Дом моды известного модельера Вячеслава Зайцева», «Семья российского режиссёра Никиты Михалкова», «Студенты Московского университета», «Музей изобразительного искусства имени А.С. Пушкина». El rasgo decisivo es la INVARIABILIDAD: el genitivo posesivo no se mueve aunque el sustantivo cabeza cambie de caso — el libro lo muestra con «учебник русского языка» en todos los casos: «Это учебник (И.) русского языка», «Я купил учебник (В.) русского языка», «В учебнике (П.) русского языка», «У меня нет учебника (Р.) русского языка» — «русского языка» permanece en genitivo en los cuatro. Las terminaciones son las generales: m/n adjetivo -ого/-его (русского, московского, известного) y sustantivo -а/-я (языка, театра, зрителя, Чехова, искусства); f adjetivo -ой/-ей (иностранной, дорогой, изобразительного→f) y sustantivo -ы/-и (литературы, Сибири, бабушки). La trampa del hispanohablante es olvidar declinar el segundo sustantivo y dejarlo en nominativo («театр юный зритель» en vez de «театр юного зрителя»): en ruso el poseedor SIEMPRE va en genitivo, nunca en nominativo yuxtuesto.",
        en: "The fourth value of the genitive case is the most 'invisible' for the Spanish speaker because it exactly calques the Spanish possessive «de», but WITHOUT a preposition: two nouns are juxtaposed, the first in the nominative (what is possessed/characterized) and the second in the genitive (the possessor/the characteristic). The decisive feature is INVARIABILITY: the possessive genitive does not move when the head noun changes case. Endings are the general genitive ones. The trap: forgetting to decline the second noun and leaving it in the nominative.",
      },
      why: {
        es: "El español dice «el teatro DE los jóvenes espectadores», «el coche DE mi hermano», «la biblioteca DE literatura extranjera»: la preposición «de» une posesor y poseído, y ninguna de las dos palabras se declina. El ruso hace exactamente lo mismo en la lógica — yuxtaponer poseído + poseedor — pero MARCA la relación con la terminación del genitivo en el segundo sustantivo, sin preposición: «театр юного зрителя», «машина моего брата», «библиотека иностранной литературы».\n\nLo inevitable es la terminación del segundo sustantivo. Tú ya no necesitas escribir «de»: basta con poner el poseedor en genitivo (-а/-я para m, -ы/-и para f, -ов/-ей para pl) y pegarlo detrás. Y la invariabilidad es el gran alivio del genitivo posesivo: como va pegado al sustantivo cabeza como un adjetivo, NO cambia cuando ese sustantivo se declina. «книга русского писателя» sigue siendo «русского писателя» tanto si el libro es sujeto («книга стоит»), objeto («читаю книгу»), negado («нет книги») o locativo («в книге»). Es el mismo principio que el adjetivo atributivo español «el buen libro / el libro bueno / del libro bueno / en el libro bueno» — el modificador no se mueve. Por eso el Урок 3 insiste con la tabla «учебник русского языка» en los seis casos: el genitivo posesivo es una pieza FIJA colgada del sustantivo.",
        en: "Spanish says 'el teatro DE los jóvenes espectadores': the preposition «de» joins possessor and possessed, and neither word declines. Russian does exactly the same in logic — juxtaposing possessed + possessor — but MARKS the relation with the genitive ending of the second noun, with no preposition.\n\nWhat is inevitable is the ending of the second noun. You no longer need «de»: it suffices to put the possessor in the genitive and attach it behind. And invariability is the great relief: since it is attached to the head noun like an adjective, it does NOT change when that noun declines.",
      },
      table: {
        caption: {
          es: "Родительный · характеристика/принадлежность: N + Р. (какой? чей?); genitivo invariable",
          en: "Genitive · characteristic/possession: N + gen. (какой? чей?); invariable genitive",
        },
        headers: [
          { es: "pregunta", en: "question" },
          { es: "construcción", en: "construction" },
          { es: "terminación", en: "ending" },
          { es: "ejemplo", en: "example" },
        ],
        rows: [
          { label: { es: "какой? (m)", en: "какой? (m)" }, cells: ["N + Р.", "m/n adj -ого/-его, sust -а/-я", "Театр юного зрителя."] },
          { label: { es: "какая? (f)", en: "какая? (f)" }, cells: ["N + Р.", "f adj -ой/-ей, sust -ы/-и", "Карта Западной Сибири."] },
          { label: { es: "чей? (m persona)", en: "чей? (m person)" }, cells: ["N + Р.", "m -а/-я", "рассказ А.П. Чехова."] },
          { label: { es: "чья? (f persona)", en: "чья? (f person)" }, cells: ["N + Р.", "f -ы/-и", "Машина моего старшего брата."] },
          { label: { es: "invariable", en: "invariable" }, cells: ["N(cualquier caso) + Р.", "Р. fijo", "учебник / учебника / в учебнике русского языка."] },
        ],
      },
      examples: [
        { ru: "Театр юного зрителя.", es: "El teatro del joven espectador.", en: "The theatre of the young spectator." },
        { ru: "Это рассказ русского писателя А.П. Чехова.", es: "Es un relato del escritor ruso A.P. Chéjov.", en: "This is a story by the Russian writer A.P. Chekhov." },
        { ru: "Это машина моего старшего брата.", es: "Es el coche de mi hermano mayor.", en: "This is my older brother's car." },
        { ru: "Библиотека иностранной литературы.", es: "La biblioteca de literatura extranjera.", en: "The library of foreign literature." },
        { ru: "Студенты Московского университета.", es: "Los estudiantes de la Universidad de Moscú.", en: "The students of Moscow University." },
        { ru: "Музей изобразительного искусства имени А.С. Пушкина.", es: "El museo de bellas artes que lleva el nombre de A.S. Pushkin.", en: "The fine arts museum named after A.S. Pushkin." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa con «espectador».", en: "Complete with 'spectator'." },
          ru: "Театр юного ___",
          options: ["зрителя", "зритель", "зрителю", "зрителе"],
          answer: "зрителя",
          explanation: { es: "Regla: El segundo sustantivo caracteriza al primero y va en genitivo sin preposición; el masculino «зритель» acaba en -я: «театр юного зрителя».\nAsí se ve: «Театр юного зрителя.»", en: "Rule: The second noun characterizes the first and goes in the genitive case without a preposition; the masculine «зритель» ends in -я: «театр юного зрителя».\nLike this: 'Театр юного зрителя.'" },
          trap: { es: "Ojo: «Зритель» es la forma base; el segundo sustantivo va siempre en genitivo sin preposición: «зрителя».", en: "Watch out: «Зритель» is the base form; the second noun always goes in the genitive without a preposition: «зрителя»." },
        },
        {
          prompt: { es: "Completa con «hermano».", en: "Complete with 'brother'." },
          ru: "машина моего старшего ___",
          options: ["брата", "брат", "брату", "братом"],
          answer: "брата",
          explanation: { es: "Regla: Para decir de quién es algo, el poseedor va en genitivo sin preposición; el masculino «брат» acaba en -а: «машина моего старшего брата».\nAsí se ve: «машина моего старшего брата.»", en: "Rule: To say whose something is, the possessor goes in the genitive case without a preposition; the masculine «брат» ends in -а: «машина моего старшего брата».\nLike this: 'машина моего старшего брата.'" },
          trap: { es: "Ojo: «Брат» es nominativo; sin preposición, el genitivo del poseedor se ve solo en la terminación: «брата».", en: "Watch out: «Брат» is nominative; without a preposition, the genitive of the possessor shows only in the ending: «брата»." },
        },
        {
          prompt: { es: "Completa con «ruso».", en: "Complete with 'Russian'." },
          ru: "У меня нет учебника ___ языка.",
          options: ["русского", "русский", "русскому", "русском"],
          answer: "русского",
          explanation: { es: "Regla: El grupo posesivo «русского языка» va en genitivo y no cambia con el caso de la palabra principal: «учебника» puede variar, «русского языка» no.\nAsí se ve: «У меня нет учебника русского языка.»", en: "Rule: The possessive phrase «русского языка» is in the genitive and does not change with the case of the head noun: «учебника» may change, «русского языка» does not.\nLike this: 'У меня нет учебника русского языка.'" },
          trap: { es: "Ojo: «Русский» es nominativo; el grupo «русского языка» va en genitivo y no cambia aunque «учебника» cambie de caso.", en: "Watch out: «Русский» is nominative; the phrase «русского языка» is in the genitive and does not change even when «учебника» changes case." },
        },
      ],
    },

    // ---- 3.4 Родительный · время (точная дата) + количество (сколько/много + Р.) ----
    {
      id: "b2l3-gen-time-quant",
      title: {
        es: "Родительный (2) · время (точная дата) + количество (сколько / много + Р.)",
        en: "Genitive (2) · time (exact date) + quantity (сколько / много + gen.)",
      },
      ruleStructured: {
        lead: {
          es: "El QUINTO y SEXTO valor del родительный падеж comparten el dominio de los números. El ВРЕМЯ se expresa con fecha exacta en genitivo: «10 декабря 1985 года» (día + mes Р. + año Р.) y con «в начале / середине / конце + Р.» (в начале XX века). La CANTIDAD se expresa con «сколько + Р. pl» (¿cuántos?), «много / мало + Р. pl» (mucho/poco) y numerales 5+ + Р. pl.",
          en: "The FIFTH and SIXTH values of the genitive case share the domain of numbers. TIME is expressed with an exact date in the genitive («10 декабря 1985 года») and with «в начале / середине / конце + gen.». QUANTITY is expressed with «сколько + gen. pl», «много / мало + gen. pl», and numerals 5+ + gen. pl.",
        },
        points: [
          { tag: { es: "точная дата", en: "exact date" }, text: { es: "«Виктор родился 10 декабря 1985 (тысяча девятьсот восемьдесят пятого) года»: día (nom.) + mes Р. (-я) + año Р. ordinal + «года».", en: "«Виктор родился 10 декабря 1985 года»: day (nom.) + month gen. (-я) + year gen. ordinal + «года»." } },
          { tag: { es: "в начале / середине / конце + Р.", en: "в начале / середине / конце + gen." }, text: { es: "«В начале XX века появилось телевидение», «в середине XX века появился компьютер», «в конце XX века — Интернет».", en: "«В начале XX века появилось телевидение»." } },
          { tag: { es: "сколько + Р. pl", en: "сколько + gen. pl" }, text: { es: "«Сколько студентов в вашей группе?», «Сколько книг вы взяли?», «Сколько у вас братьев и сестёр?». Pregunta partitiva: Р. plural.", en: "«Сколько студентов?», «Сколько книг?». Partitive question: gen. plural." } },
          { tag: { es: "много / мало + Р. pl", en: "много / мало + gen. pl" }, text: { es: "«много друзей», «мало времени», «много продуктов». Cantidad indeterminada: Р. plural (o Р. sg para incontables).", en: "«много друзей», «мало времени». Indefinite quantity: gen. plural." } },
          { tag: { es: "5+ + Р. pl", en: "5+ + gen. pl" }, text: { es: "«5 студентов», «12 350 учеников», «2500 яиц, 150 килограммов муки». Numerales 5 y mayores rigen Р. plural.", en: "«5 студентов», «12 350 учеников». Numerals 5 and up govern gen. plural." } },
          { tag: { es: "preguntas", en: "questions" }, text: { es: "когда? (fecha exacta Р.); сколько? (¿cuántos? — Р. pl); как много? (¿cuánto?).", en: "когда? (exact date gen.); сколько? (gen. pl); как много?" } },
        ],
      },
      rule: {
        es: "Los valores quinto y sexto del родительный падеж comparten el universo de los números y se construyen sin preposición (o con «в» solo en el caso del siglo). El ВРЕМЯ se expresa de dos maneras: la FECHA EXACTA, en la que el día va en nominativo/acusativo, el MES en genitivo (-я/-а: декабря, января, сентября) y el AÑO como ordinal en genitivo seguido de «года» — «Виктор родился 10 декабря 1985 (тысяча девятьсот восемьдесят пятого) года», «приехал в Москву в сентябре 2003 (две тысячи третьего) года», «в 2008 (две тысячи восьмом) году закончит университет»; y las EXPRESIONES DE ÉPOCA con «в начале / середине / конце + Р.» — «В начале XX века появилось телевидение», «В середине XX века появился компьютер, а в конце XX века — Интернет». La CANTIDAD se expresa con el partitivo: «сколько + Р. pl» para preguntar («Сколько студентов в вашей группе?», «Сколько книг вы взяли?», «Сколько у вас братьев и сестёр?», «Сколько комнат в вашей квартире?», «Сколько этажей в вашем общежитии?»), «много / мало / несколько + Р. pl» para la cantidad indeterminada («много друзей», «мало времени», «несколько братьев», «много продуктов»), y los NUMERALES 5 y mayores rigen genitivo plural («5 студентов», «12 350 учеников», «2500 яиц, 150 килограммов муки, 300 литров молока»). Las terminaciones del plural genitivo son: m -ов/-ев/-ей (студентов, братьев, друзей, этажей), f -∅/-ей (книг, ошибок, тетрадей), n -∅/-ей (окон, зданий, морей). La trampa del hispanohablante es triple: (1) usar el nominativo tras «сколько» y «много» («сколько студент» en vez de «сколько студентов»), calco del español «cuántos estudiantes» donde el sustantivo no se declina; (2) olvidar el ordinal + «года» en la fecha («в 1985 год» en vez de «в 1985 году» — esto es П. de Урок 1, no fecha genitiva; la fecha genitiva es «10 декабря 1985 года» sin «в»); (3) confundir el plural genitivo con el nominativo plural (студенты vs студентов). Regla: «сколько / много / 5+» → siempre genitivo plural para contables.",
        en: "The fifth and sixth values of the genitive case share the domain of numbers. TIME is expressed with an exact date (day nom. + month gen. + year gen. ordinal + «года») and with «в начале / середине / конце + gen.». QUANTITY is expressed with the partitive: «сколько + gen. pl» (question), «много / мало / несколько + gen. pl» (indefinite), and numerals 5+ + gen. pl. The trap: (1) using the nominative after «сколько»/«много»; (2) forgetting the ordinal + «года» in the date; (3) confusing genitive plural with nominative plural.",
      },
      why: {
        es: "El español dice «cuántos estudiantes», «muchos amigos», «nací el 10 de diciembre de 1985»: los numerales y la fecha no declinan el sustantivo (el «estudiantes» es el mismo plural para «cuántos» y para «son»). El ruso, en cambio, trata la cantidad como un PARTITIVO: lo contado se pone en genitivo plural, porque «cuántos / muchos / 5» significan «¿de qué cantidad? — de estudiantes», es decir, seleccionan una parte de un todo. Por eso «сколько студентов?» (gen. pl), «много друзей» (gen. pl), «5 учеников» (gen. pl).\n\nLo inevitable es el genitivo plural. Mientras el nominativo plural es -ы/-и/-а/-я (студенты, книги, окна), el genitivo plural es radicalmente distinto: -ов/-ев/-ей para masculinos (студентов, братьев, друзей, этажей, рублей), -∅ o -ей para femeninos (книг, ошибок, тетрадей, сестёр) y -∅ o -ей para neutros (окон, зданий, морей). Es la terminación más irregular del ruso y hay que memorizarla sustantivo por sustantivo. Y la fecha es su propio micro-sistema: «10 декабря 1985 года» combina tres piezas — día (10, nominativo/acusativo neutro), mes (декабря, genitivo) y año (тысяча девятьсот восемьдесят пятого года, ordinal genitivo) — porque la lógica es «el día 10 del mes de diciembre del año 1985»: cada pieza depende de la anterior en genitivo. Por eso el Урок 3 reúne tiempo y cantidad en el mismo bloque: ambos expresan «una parte de un conjunto numerado».",
        en: "Spanish says 'cuántos estudiantes', 'muchos amigos': numerals do not decline the noun. Russian treats quantity as a PARTITIVE: what is counted goes in the genitive plural, because 'cuántos / muchos / 5' mean 'of what quantity — of students', selecting a part of a whole.\n\nWhat is inevitable is the genitive plural. While the nominative plural is -ы/-и/-а/-я, the genitive plural is radically different: -ов/-ев/-ей for masculines, -∅/-ей for feminines, -∅/-ей for neuters. And the date is its own micro-system: «10 декабря 1985 года» combines day + month gen. + year gen. ordinal, because the logic is 'the 10th day of the month of December of the year 1985'.",
      },
      table: {
        caption: {
          es: "Родительный · время (точная дата, в начале/конце) + количество (сколько/много/5+ + Р. pl)",
          en: "Genitive · time (exact date) + quantity (сколько/много/5+ + gen. pl)",
        },
        headers: [
          { es: "valor", en: "value" },
          { es: "construcción", en: "construction" },
          { es: "caso/terminación", en: "case/ending" },
          { es: "ejemplo", en: "example" },
        ],
        rows: [
          { label: { es: "время · fecha", en: "time · date" }, cells: ["día + mes Р. + año Р.", "Р. (-я / ordinal -ого + года)", "10 декабря 1985 года"] },
          { label: { es: "время · época", en: "time · epoch" }, cells: ["в начале/середине/конце + Р.", "Р. (века)", "В начале XX века."] },
          { label: { es: "количество · ?", en: "quantity · ?" }, cells: ["сколько + Р. pl", "Р. pl", "Сколько студентов в группе?"] },
          { label: { es: "количество · mucho", en: "quantity · much" }, cells: ["много / мало + Р. pl", "Р. pl", "много друзей, мало времени"] },
          { label: { es: "количество · numeral", en: "quantity · numeral" }, cells: ["5+ + Р. pl", "Р. pl (-ов/-ей/-∅)", "12 350 учеников, 2500 яиц"] },
        ],
      },
      examples: [
        { ru: "Виктор родился 10 декабря 1985 года.", es: "Víktor nació el 10 de diciembre de 1985.", en: "Victor was born on 10 December 1985." },
        { ru: "Он приехал в Москву в сентябре 2003 года.", es: "Llegó a Moscú en septiembre de 2003.", en: "He arrived in Moscow in September 2003." },
        { ru: "В начале XX века появилось телевидение.", es: "A principios del siglo XX apareció la televisión.", en: "At the beginning of the 20th century television appeared." },
        { ru: "В середине XX века появился компьютер, а в конце XX века — Интернет.", es: "A mediados del siglo XX apareció la computadora, y a finales, Internet.", en: "In the middle of the 20th century the computer appeared, and at the end, the Internet." },
        { ru: "Сколько студентов в вашей группе?", es: "¿Cuántos estudiantes hay en vuestro grupo?", en: "How many students are there in your group?" },
        { ru: "В этой школе учится 12 350 учеников.", es: "En esta escuela estudian 12 350 alumnos.", en: "12,350 pupils study at this school." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa con «estudiante».", en: "Complete with 'student'." },
          ru: "Сколько ___ в вашей группе?",
          options: ["студентов", "студенты", "студента", "студентом"],
          answer: "студентов",
          explanation: { es: "Regla: Tras «сколько», lo contado va en genitivo plural; «студент» hace «студентов»: «сколько студентов в группе».\nAsí se ve: «Сколько студентов в вашей группе?»", en: "Rule: After «сколько», the noun counted goes in the genitive plural; «студент» makes «студентов»: «сколько студентов в группе».\nLike this: 'Сколько студентов в вашей группе?'" },
          trap: { es: "Ojo: «Студенты» es nominativo plural; tras «сколько» lo contado va en genitivo plural: «студентов».", en: "Watch out: «Студенты» is the nominative plural; after «сколько» the counted noun goes in the genitive plural: «студентов»." },
        },
        {
          prompt: { es: "Completa con «diciembre».", en: "Complete with 'December'." },
          ru: "родился 10 ___ 1985 года.",
          options: ["декабря", "декабрь", "декабрём", "декабре"],
          answer: "декабря",
          explanation: { es: "Regla: En una fecha, el mes va en genitivo: «родился 10 декабря 1985 года»; el día queda igual y el año lleva «года».\nAsí se ve: «родился 10 декабря 1985 года.»", en: "Rule: In a date, the month goes in the genitive case: «родился 10 декабря 1985 года»; the day stays as is and the year takes «года».\nLike this: 'родился 10 декабря 1985 года.'" },
          trap: { es: "Ojo: «Декабрь» es nominativo; en la fecha el mes va en genitivo: «10 декабря 1985 года».", en: "Watch out: «Декабрь» is nominative; in a date the month goes in the genitive: «10 декабря 1985 года»." },
        },
        {
          prompt: { es: "Completa con «vigésimo».", en: "Complete with 'twentieth'." },
          ru: "В начале ___ века.",
          options: ["двадцатого", "двадцать", "двадцати", "двадцатом"],
          answer: "двадцатого",
          explanation: { es: "Regla: Tras «в начале», el tiempo va en genitivo y el siglo se dice con ordinal masculino: «двадцатого века», no con el cardinal «двадцать».\nAsí se ve: «В начале двадцатого века.»", en: "Rule: After «в начале», the time expression goes in the genitive case and the century is said with a masculine ordinal: «двадцатого века», not with the cardinal «двадцать».\nLike this: 'В начале двадцатого века.'" },
          trap: { es: "Ojo: «Двадцать» es el cardinal para contar y «двадцатом» sería preposicional; aquí el ordinal va en genitivo: «двадцатого».", en: "Watch out: «Двадцать» is the cardinal used for counting and «двадцатом» would be prepositional; here the ordinal goes in the genitive: «двадцатого»." },
        },
      ],
    },

    // ---- 3.5 свой + который en родительном падеже ----
    {
      id: "b2l3-svoj-kotoryj-gen",
      title: {
        es: "«свой» + «который» en родительном падеже (от своего / у которого)",
        en: "«свой» + «который» in the genitive (от своего / у которого)",
      },
      ruleStructured: {
        lead: {
          es: "Dos pronombres se declinan en genitivo paralelamente a Урок 1. «свой» (reflexivo) hace: от своего (m/n), от своей (f), от своих (pl); en 3.ª persona es obligatorio para la posesión del sujeto («письмо от своего друга»). «который» (relativo) hace: которого (m/n), которой (f), которых (pl), declinado por su FUNCIÓN en la subordinada: «друг, которого не было» (Р.), «брат, у которого семья» (У+Р.), «выставка, из которого приехали» (из+Р.).",
          en: "Two pronouns decline in the genitive parallel to Lesson 1. «свой» (reflexive): от своего (m/n), от своей (f), от своих (pl). «который» (relative): которого (m/n), которой (f), которых (pl), declined by its FUNCTION in the subordinate.",
        },
        points: [
          { tag: { es: "свой m/n → своего", en: "свой m/n → своего" }, text: { es: "«письмо от своего нового знакомого», «от своего хорошего друга» (-его/-ого).", en: "«письмо от своего нового знакомого»." } },
          { tag: { es: "свой f → своей", en: "свой f → своей" }, text: { es: "«письмо от своей американской подруги», «от своей сестры» (-ей).", en: "«письмо от своей американской подруги»." } },
          { tag: { es: "свой pl → своих", en: "свой pl → своих" }, text: { es: "«от своих родителей», «от своих друзей» (-их).", en: "«от своих родителей»." } },
          { tag: { es: "regla 3.ª persona", en: "3rd person rule" }, text: { es: "«Я получил письмо от своей сестры» (del sujeto); «Анна получила от её друга» (de otro). свой obligatorio si es del sujeto.", en: "«Я получил от своей сестры» (subject's); «от её друга» (another's)." } },
          { tag: { es: "который m/n → которого", en: "который m/n → которого" }, text: { es: "«Это мой друг, которого сегодня не было на уроке» (Р., negación); «выставка, из которого приехали мои знакомые» (из+Р.).", en: "«друг, которого не было» (gen., negation)." } },
          { tag: { es: "который f → которой", en: "который f → которой" }, text: { es: "«подруга, от которой я получил подарок» (от+Р.); «школа, из которой я приехал».", en: "«подруга, от которой я получил подарок»." } },
          { tag: { es: "который por función", en: "который by function" }, text: { es: "El caso lo da la función: negación «которого не было» (Р.); обладание «у которого есть» (У+Р.); procedencia «из/от которого» (из/от+Р.).", en: "Case by function: negation «которого не было»; possession «у которого»; origin «из/от которого»." } },
        ],
      },
      rule: {
        es: "El Урок 3 declina en genitivo los dos pronombres centrales del libro: «свой» (reflexivo) y «который» (relativo). «свой» sigue el paradigma de мой en genitivo: от моего → от своего (m/n, -его/-ого), от моей → от своей (f, -ей), от моих → от своих (pl, -их). Ejemplos: «Я получил письмо и фотографии от своей сестры и её мужа — своего хорошего друга», «Анна получила письмо от своего нового знакомого», «Иван получил письмо от своей американской подруги». La regla reflexiva de 3.ª persona se mantiene: si el poseedor es el sujeto de la frase y esta está en 3.ª persona, свой es obligatorio («Анна получила от своего друга» = su propio amigo); «её/его» indicaría posesión de un tercero. «который» se declina por el género/número del antecedente (m→который, f→которая, n→которое, pl→которые) y por el caso que le exige su función en la subordinada; en genitivo: которого (m/n), которой (f), которых (pl). El Урок 3 lo muestra en sus cuatro funciones genitivas: negación de existencia — «Это мой друг, которого сегодня не было на уроке» (друг → m, función: нет кого? → которого); обладание — «Это мой старший брат, у которого большая семья» (брат → m, función: у кого? → у которого); procedencia de lugar — «знакомые, из которого приехали мои знакомые» (función: откуда? → из которого); procedencia de persona — «подарок, от которого я получил отличный подарок» (función: от кого? → от которого). La trampa del hispanohablante es doble: (1) en свой, usar «его/её» en 3.ª persona para la posesión del sujeto («Анна получила от её друга» sonaría como de otra persona); (2) en который, dejarlo en nominativo o concordarlo con el caso del antecedente en vez de con su función («брат, которая у него семья» en vez de «у которого»).",
        en: "Lesson 3 declines in the genitive the two central pronouns: «свой» (reflexive) and «который» (relative). «свой» follows мой in the genitive: от своего (m/n), от своей (f), от своих (pl). The reflexive 3rd person rule holds. «который» declines by the antecedent's gender/number and by the case its function demands: которого (m/n), которой (f), которых (pl). The trap: (1) using «его/её» in the 3rd person for the subject's possession; (2) leaving который in the nominative or agreeing it with the antecedent's case instead of its function.",
      },
      why: {
        es: "Estos dos pronombres ya los declinaste en Урок 1 en preposicional (о своём, в котором); ahora los pasas al genitivo. La lógica es idéntica: свой es un posesivo reflexivo que se refiere al SUJETO y se declina como мой (от моего→от своего, от моей→от своей); который es un camaleón con dos amos — el antecedente le dicta género/número, la subordinada le dicta caso. La novedad del Урок 3 es que который aparece en CUATRO funciones genitivas distintas, según lo que haga en la subordinada: negación (которого не было), posesión (у которого), origen-lugar (из которого), origen-persona (от которого).\n\nLo inevitable es que el caso de который lo decide la FUNCIÓN, no el antecedente. «Это мой друг (m, nominativo en la principal), которого (m por antecedente, Р. por función) не было на уроке»: el antecedente «друг» es nominativo, pero который hace de «нет кого?» en la subordinada, así que va en genitivo. Es el mismo principio de Урок 1 «улица (f, nom.), на которой (П.) я живу»: el caso viene de dentro de la subordinada. Y свой sigue siendo categórico en 3.ª persona: «Я получил от своей сестры» (mi hermana, del sujeto) frente a «Анна получила от её друга» (el amigo de ella = de otra). Los dos pronombres comparten página en el Урок 3 porque los dos ilustran la misma idea: el ruso declina por función, y el genitivo es el caso más trabajado del ruso cotidiano.",
        en: "You already declined these two pronouns in Lesson 1 in the prepositional (о своём, в котором); now you move them to the genitive. The logic is identical: свой is a reflexive possessive declined like мой; который is a chameleon with two masters. The novelty of Lesson 3 is that который appears in FOUR genitive functions: negation, possession, origin-place, origin-person.\n\nWhat is inevitable is that the case of который is decided by FUNCTION, not the antecedent. And свой remains categorical in the 3rd person.",
      },
      table: {
        caption: {
          es: "«свой» + «который» en genitivo: от своего/своей/своих; которого/которой/которых (por función)",
          en: "«свой» + «который» in the genitive: от своего/своей/своих; которого/которой/которых (by function)",
        },
        headers: [
          { es: "pronombre", en: "pronoun" },
          { es: "género/núm.", en: "gender/num." },
          { es: "forma Р.", en: "gen. form" },
          { es: "ejemplo", en: "example" },
        ],
        rows: [
          { label: { es: "свой", en: "свой" }, cells: ["m / n", "от своего (-его/-ого)", "письмо от своего нового знакомого"] },
          { label: { es: "свой", en: "свой" }, cells: ["f", "от своей (-ей)", "письмо от своей американской подруги"] },
          { label: { es: "свой", en: "свой" }, cells: ["pl", "от своих (-их)", "от своих родителей"] },
          { label: { es: "который", en: "который" }, cells: ["m (negación)", "которого (-ого)", "друг, которого не было на уроке"] },
          { label: { es: "который", en: "который" }, cells: ["m (обладание)", "у которого", "брат, у которого большая семья"] },
          { label: { es: "который", en: "который" }, cells: ["f (origen)", "из/от которой (-ой)", "подруга, от которой получил подарок"] },
          { label: { es: "который", en: "который" }, cells: ["pl", "которых (-их)", "друзья, которых я знаю"] },
        ],
      },
      examples: [
        { ru: "Я получил письмо и фотографии от своей сестры.", es: "Recibí una carta y fotografías de mi hermana.", en: "I received a letter and photos from my sister." },
        { ru: "Анна получила письмо от своего нового знакомого.", es: "Ana recibió una carta de su nuevo conocido.", en: "Anna received a letter from her new acquaintance." },
        { ru: "Это мой друг, которого сегодня не было на уроке.", es: "Este es mi amigo, que hoy no estuvo en la clase.", en: "This is my friend, who was not at the lesson today." },
        { ru: "Это мой старший брат, у которого большая семья.", es: "Este es mi hermano mayor, que tiene una familia grande.", en: "This is my older brother, who has a big family." },
        { ru: "Это выставка, из которого приехали мои знакомые.", es: "Esta es la exposición, de la que vinieron mis conocidos.", en: "This is the exhibition, from which my acquaintances came." },
        { ru: "Вот подарок, от которого я получил отличную радость.", es: "He aquí el regalo, del que recibí una gran alegría.", en: "Here is the gift, from which I received great joy." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa con el posesivo («su» del sujeto).", en: "Complete with the possessive (the subject's own)." },
          ru: "Анна получила письмо от ___ нового знакомого.",
          options: ["своего", "его", "свой", "своему"],
          answer: "своего",
          explanation: { es: "Regla: El conocido es del sujeto «Анна», así que en tercera persona se usa «свой», aquí en genitivo masculino: «от своего нового знакомого».\nAsí se ve: «Анна получила письмо от своего нового знакомого.»", en: "Rule: The acquaintance belongs to the subject «Анна», so the third person takes «свой», here in the masculine genitive: «от своего нового знакомого».\nLike this: 'Анна получила письмо от своего нового знакомого.'" },
          trap: { es: "Ojo: «Его» presentaría al conocido como de otra persona; siendo del sujeto «Анна», en tercera persona toca «свой».", en: "Watch out: «Его» would present the acquaintance as belonging to someone else; since he belongs to the subject «Анна», the third person takes «свой»." },
        },
        {
          prompt: { es: "Completa con «который».", en: "Complete with 'который'." },
          ru: "друг, ___ не было на уроке.",
          options: ["которого", "который", "которому", "которым"],
          answer: "которого",
          explanation: { es: "Regla: La negación «не было» pide genitivo, así que «который» toma la forma masculina de genitivo: «друг, которого не было».\nAsí se ve: «друг, которого не было на уроке.»", en: "Rule: The negation «не было» requires the genitive case, so «который» takes its masculine genitive form: «друг, которого не было».\nLike this: 'друг, которого не было на уроке.'" },
          trap: { es: "Ojo: «Который» en nominativo ignoraría la negación «не было», que pide genitivo: «которого».", en: "Watch out: Nominative «который» would ignore the negation «не было», which requires the genitive: «которого»." },
        },
        {
          prompt: { es: "Completa con «который».", en: "Complete with 'который'." },
          ru: "брат, у ___ большая семья.",
          options: ["которого", "который", "которой", "которых"],
          answer: "которого",
          explanation: { es: "Regla: «У» rige el genitivo del poseedor, así que «который» va en genitivo masculino: «брат, у которого большая семья».\nAsí se ve: «брат, у которого большая семья.»", en: "Rule: «У» governs the genitive case for the possessor, so «который» goes in the masculine genitive: «брат, у которого большая семья».\nLike this: 'брат, у которого большая семья.'" },
          trap: { es: "Ojo: «Который» en nominativo se quedaría con el antecedente «брат»; aquí el caso lo manda «у», que pide genitivo: «которого».", en: "Watch out: Nominative «который» would stick with the antecedent «брат»; here the case is set by «у», which requires the genitive: «которого»." },
        },
      ],
    },

    // ---- 3.6 «чтобы» — желание / цель / необходимость ----
    {
      id: "b2l3-chtoby",
      title: {
        es: "«чтобы»: deseo (хочу, чтобы + S) · finalidad (чтобы + inf) · necesidad (Чтобы…, надо)",
        en: "«чтобы»: desire · purpose · necessity",
      },
      ruleStructured: {
        lead: {
          es: "«чтобы» introduce tres tipos de frase compleja. (1) DESEO: «S + хочу / хотел + чтобы + S2 + pasado (-л/-ла/-ли)»: «Я хочу, чтобы мой друг поступил в университет». (2) FINALIDAD: «чтобы + infinitivo» (mismo sujeto: «приехал, чтобы посмотреть») o «чтобы + S2 + pasado» (sujeto distinto: «чтобы он показал»). (3) NECESIDAD: «Чтобы + infinitivo, надо / нужно + infinitivo»: «Чтобы много знать, надо много учиться».",
          en: "«чтобы» introduces three types of complex sentence: desire («хочу, чтобы + S + past»), purpose («чтобы + infinitive» same subject, or «чтобы + S + past» different subject), and necessity («Чтобы + infinitive, надо/нужно + infinitive»).",
        },
        points: [
          { tag: { es: "1 · deseo", en: "1 · desire" }, text: { es: "«Я хочу, чтобы мой друг поступил в университет», «Мой отец хотел, чтобы я получил высшее образование». чтобы + S2 + pasado.", en: "«Я хочу, чтобы мой друг поступил в университет»." } },
          { tag: { es: "2 · finalidad (mismo S)", en: "2 · purpose (same S)" }, text: { es: "«Я приехал в Новгород, чтобы посмотреть город», «приехал в Россию, чтобы получить образование». чтобы + infinitivo, mismo sujeto.", en: "«Я приехал, чтобы посмотреть город». чтобы + infinitive, same subject." } },
          { tag: { es: "2 · finalidad (distinto S)", en: "2 · purpose (different S)" }, text: { es: "«Я приехал к другу, чтобы он показал мне свой родной город». чтобы + S2 + pasado, sujeto distinto.", en: "«чтобы он показал мне город». чтобы + S2 + past, different subject." } },
          { tag: { es: "3 · necesidad", en: "3 · necessity" }, text: { es: "«Чтобы много знать, надо много учиться», «Чтобы быть здоровым, нужно заниматься спортом». Чтобы + inf, надо/нужно + inf.", en: "«Чтобы много знать, надо много учиться»." } },
          { tag: { es: "pregunta", en: "question" }, text: { es: "зачем? с какой целью? (¿para qué? — dispara чтобы finalidad/necesidad).", en: "зачем? с какой целью? (triggers чтобы purpose/necessity)." } },
          { tag: { es: "tiempo tras чтобы", en: "tense after чтобы" }, text: { es: "Con sujetos distintos (deseo / finalidad distinta), el verbo tras чтобы va en PASADO concordado (-л/-ла/-ли). Con mismo sujeto en finalidad, va en INFINITIVO.", en: "With different subjects, the verb after чтобы is in the PAST (-л/-ла/-ли). With the same subject in purpose, it is the INFINITIVE." } },
        ],
      },
      rule: {
        es: "«чтобы» es el nexo de tres construcciones complejas que el Урок 3 presenta por separado. (1) ВЫРАЖЕНИЕ ЖЕЛАНИЯ: el sujeto quiere que OTRO haga algo — «S + хочу / хотел / хочу, чтобы + S2 + pasado»: «Я так хочу, чтобы лето не кончалось», «Я хочу, чтобы мой друг поступил в университет», «Мой отец хотел, чтобы я получил высшее образование», «Я не хочу, чтобы моя подруга уехала из Москвы». El verbo tras чтобы va en PASADO concordado en género/número (-л/-ла/-ли), aunque el deseo sea presente: «хочу, чтобы он приехал» (no «приедет»). (2) ВЫРАЖЕНИЕ ЦЕЛИ: la pregunta «зачем? с какой целью?» (¿para qué?) dispara чтобы con dos patrones según el sujeto: si el sujeto de la principal y de la subordinada es EL MISMO, «чтобы + INFINITIVO» — «Я приехал в Новгород, чтобы посмотреть город», «Я приехал в Россию, чтобы получить образование», «Я буду много работать, чтобы заработать много денег»; si el sujeto es DISTINTO, «чтобы + S2 + pasado» — «Я приехал в Новгород к старому другу, чтобы он показал мне свой родной город», «Мама подарила Николасу мобильный телефон, чтобы он звонил домой», «Папа подарил сыну часы, чтобы он не опаздывал». (3) ВЫРАЖЕНИЕ НЕОБХОДИМОСТИ: «Чтобы + infinitivo, надо / нужно + infinitivo» expresa lo que hay que hacer para lograr algo — «Чтобы много знать, надо много учиться», «Чтобы быть здоровым, нужно заниматься спортом», «Чтобы хорошо работать, надо хорошо отдыхать», «Чтобы знать иностранный язык, надо говорить на этом языке», «Чтобы стать чемпионом, надо тренироваться каждый день», «Чтобы открыть дверь, надо найти ключ». La trampa del hispanohablante es doble: (1) usar el subjuntivo presente tras «para que» calando «чтобы + presente/futuro» («Я хочу, чтобы он приедет» en vez de «чтобы он приехал» — el ruso usa el PASADO -л tras чтобы, no el futuro); (2) confundir infinitivo vs pasado según el sujeto: mismo sujeto → infinitivo («чтобы посмотреть»), distinto sujeto → pasado («чтобы он посмотрел»). Regla: «зачем?» → чтобы; mismo sujeto → infinitivo; distinto sujeto → pasado -л.",
        en: "«чтобы» is the link of three complex constructions. (1) DESIRE: «S + хочу, чтобы + S2 + past» (verb after чтобы in the past -л/-ла/-ли). (2) PURPOSE: «зачем?» triggers чтобы with infinitive (same subject) or «чтобы + S2 + past» (different subject). (3) NECESSITY: «Чтобы + infinitive, надо/нужно + infinitive». The trap: (1) using the present/future after «чтобы» instead of the past -л; (2) confusing infinitive vs past by subject.",
      },
      why: {
        es: "El español usa «para que» + subjuntivo para el deseo y la finalidad con sujeto distinto («quiero que venga», «vine para que me mostrara la ciudad»), y «para» + infinitivo para la finalidad con mismo sujeto («vine para ver la ciudad»), y «para + infinitivo, hay que + infinitivo» para la necesidad («para saber mucho, hay que estudiar mucho»). El ruso unifica los tres bajo «чтобы», pero distingue dos formas verbales tras el nexo: PASADO (-л/-ла/-ли) cuando hay dos sujetos (deseo siempre; finalidad con sujeto distinto), e INFINITIVO cuando hay un solo sujeto (finalidad con mismo sujeto).\n\nLo inevitable es el PASADO tras чтобы con sujetos distintos. Tú dirías «quiero que él venga» con subjuntivo presente; el ruso dice «Я хочу, чтобы он приехал» con el pasado -л. Es una marca fija: после «чтобы» (con sujetos distintos) el verbo se pone en pasado, no en presente ni en futuro — es la huella del subjuntivo búlgaro-eslavo, que ha perdido la forma propia y usa el pasado como sustituto. Y la división infinitivo/pasado por sujeto es mecánica: si el que quiere y el que hace son la misma persona, infinitivo («приехал, чтобы посмотреть»); si son personas distintas, pasado («чтобы он посмотрел»). El Урок 3 cierra con la necesidad «Чтобы…, надо/нужно», que es la versión impersonal de la finalidad: «para X, hay que Y» se vuelve «Чтобы + X (inf), надо/нужно + Y (inf)».",
        en: "Spanish uses «para que» + subjunctive for desire and purpose with a different subject, «para» + infinitive for purpose with the same subject, and «para + inf, hay que + inf» for necessity. Russian unifies all three under «чтобы», but distinguishes two verbal forms: PAST (-л/-ла/-ли) when there are two subjects, and INFINITIVE when there is one subject.\n\nWhat is inevitable is the PAST after чтобы with different subjects. It is a fixed mark: after «чтобы» (with different subjects) the verb is in the past, never in the present or future.",
      },
      table: {
        caption: {
          es: "«чтобы»: deseo / finalidad (mismo vs distinto sujeto) / necesidad",
          en: "«чтобы»: desire / purpose (same vs different subject) / necessity",
        },
        headers: [
          { es: "tipo", en: "type" },
          { es: "patrón", en: "pattern" },
          { es: "forma tras чтобы", en: "form after чтобы" },
          { es: "ejemplo", en: "example" },
        ],
        rows: [
          { label: { es: "deseo", en: "desire" }, cells: ["хочу, чтобы + S2 + V", "pasado (-л/-ла/-ли)", "Я хочу, чтобы друг поступил в университет."] },
          { label: { es: "finalidad · mismo S", en: "purpose · same S" }, cells: ["чтобы + infinitivo", "infinitivo", "приехал, чтобы посмотреть город."] },
          { label: { es: "finalidad · distinto S", en: "purpose · diff. S" }, cells: ["чтобы + S2 + V", "pasado (-л/-ла/-ли)", "чтобы он показал мне город."] },
          { label: { es: "necesidad", en: "necessity" }, cells: ["Чтобы + inf, надо/нужно + inf", "infinitivo + infinitivo", "Чтобы много знать, надо много учиться."] },
        ],
      },
      examples: [
        { ru: "Я так хочу, чтобы лето не кончалось.", es: "Tanto quiero que el verano no se acabe.", en: "I so want the summer not to end." },
        { ru: "Я хочу, чтобы мой друг поступил в университет.", es: "Quiero que mi amigo entre en la universidad.", en: "I want my friend to enter the university." },
        { ru: "Я приехал в Новгород, чтобы посмотреть город.", es: "Vine a Nóvgorod para ver la ciudad.", en: "I came to Novgorod to see the city." },
        { ru: "Я приехал к старому другу, чтобы он показал мне свой родной город.", es: "Vine a casa de un viejo amigo para que me mostrara su ciudad natal.", en: "I came to an old friend so that he would show me his native city." },
        { ru: "Чтобы много знать, надо много учиться.", es: "Para saber mucho, hay que estudiar mucho.", en: "To know much, one must study much." },
        { ru: "Чтобы быть здоровым, нужно заниматься спортом.", es: "Para estar sano, hace falta practicar deporte.", en: "To be healthy, one needs to do sport." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa con «поступить».", en: "Complete with 'поступить' (to enter)." },
          ru: "Я хочу, чтобы мой друг ___ в университет.",
          options: ["поступил", "поступит", "поступать", "поступил бы"],
          answer: "поступил",
          explanation: { es: "Regla: Tras «хочу, чтобы» con otro sujeto («мой друг»), el verbo va en pasado: «чтобы мой друг поступил в университет».\nAsí se ve: «Я хочу, чтобы мой друг поступил в университет.»", en: "Rule: After «хочу, чтобы» with another subject («мой друг»), the verb goes in the past tense: «чтобы мой друг поступил в университет».\nLike this: 'Я хочу, чтобы мой друг поступил в университет.'" },
          trap: { es: "Ojo: «Поступит» sería futuro; con sujetos distintos el verbo tras «чтобы» va en pasado: «поступил».", en: "Watch out: «Поступит» would be future; with different subjects the verb after «чтобы» goes in the past: «поступил»." },
        },
        {
          prompt: { es: "Completa con «ver».", en: "Complete with 'to see'." },
          ru: "приехал, чтобы ___ город.",
          options: ["посмотреть", "посмотрел", "посмотрит", "смотрел"],
          answer: "посмотреть",
          explanation: { es: "Regla: En la finalidad con el mismo sujeto, tras «чтобы» el verbo va en infinitivo: «приехал, чтобы посмотреть город».\nAsí se ve: «приехал, чтобы посмотреть город.»", en: "Rule: In a purpose clause with the same subject, the verb after «чтобы» goes in the infinitive: «приехал, чтобы посмотреть город».\nLike this: 'приехал, чтобы посмотреть город.'" },
          trap: { es: "Ojo: «Посмотрел» en pasado presentaría otro sujeto; aquí quien viaja es quien ve la ciudad, así que toca infinitivo.", en: "Watch out: Past «посмотрел» would present another subject; here the one who travels is the one who sees the city, so the infinitive is needed." },
        },
        {
          prompt: { es: "Completa: «hay que».", en: "Complete: 'one must'." },
          ru: "Чтобы много знать, ___ много учиться.",
          options: ["надо", "чтобы", "нет", "есть"],
          answer: "надо",
          explanation: { es: "Regla: Para la necesidad, «чтобы» va con infinitivo y después «надо» o «нужно» con otro infinitivo: «чтобы много знать, надо много учиться».\nAsí se ve: «Чтобы много знать, надо много учиться.»", en: "Rule: For necessity, «чтобы» takes an infinitive and is followed by «надо» or «нужно» with another infinitive: «чтобы много знать, надо много учиться».\nLike this: 'Чтобы много знать, надо много учиться.'" },
          trap: { es: "Ojo: «Есть» solo afirma existencia y no expresa necesidad; el patrón pide «надо» o «нужно» más infinitivo.", en: "Watch out: «Есть» only states existence and does not express necessity; the pattern needs «надо» or «нужно» plus an infinitive." },
        },
      ],
    },
  ],

  // ---------- 2. FÓRMULAS (Речевые образцы del урока) ----------
  formulas: [
    {
      id: "b2l3-f1",
      title: { es: "«У + Р. + нет + Р.» (отрицание de existencia)", en: "«У + gen. + нет + gen.» (negation of existence)" },
      patternRu: "У + {кого? Р.} + нет + {чего? Р.} | не было / не будет + {чего? Р.}",
      pattern: {
        es: "{poseedor en genitivo con «У»} + no tiene + {lo ausente en genitivo}; en pasado/futuro: no había / no habrá + {genitivo}",
        en: "{possessor in genitive with «У»} + has no + {what is absent in genitive}; past/future: there was/will be no + {genitive}",
      },
      slots: [
        { es: "У + poseedor en Р. (У Виктора, У Иры, У моего друга)", en: "У + possessor in gen." },
        { es: "нет / не было / не будет (negación de existencia)", en: "нет / не было / не будет" },
        { es: "lo ausente en Р. (мобильного телефона, тёплой шубы)", en: "what is absent in gen." },
      ],
      examples: [
        { ru: "У моего младшего брата нет мобильного телефона.", es: "Mi hermano pequeño no tiene móvil.", en: "My younger brother has no mobile phone." },
        { ru: "У Иры нет тёплой шубы.", es: "Ira no tiene un abrigo cálido.", en: "Ira has no warm coat." },
        { ru: "Вчера в киоске не было этого журнала.", es: "Ayer en el quiosco no estaba esta revista.", en: "Yesterday this magazine was not in the kiosk." },
      ],
    },
    {
      id: "b2l3-f2",
      title: { es: "«из / с / от + Р.» (происхождение)", en: "«из / с / от + gen.» (origin)" },
      patternRu: "откуда? + из / с + {какого? какой? Р.} | от кого? + от + {какого? какой? Р.}",
      pattern: {
        es: "¿de dónde? + из/с + {lugar en genitivo}; ¿de quién? + от + {persona en genitivo}",
        en: "from where? + из/с + {place in genitive}; from whom? + от + {person in genitive}",
      },
      slots: [
        { es: "из (edificio/ciudad) / с (superficie/evento) / от (persona/punto)", en: "из / с / от" },
        { es: "sustantivo + adjetivo en Р. (m -ого/-его, f -ой/-ей)", en: "noun + adjective in gen." },
      ],
      examples: [
        { ru: "Джон приехал из большого города.", es: "John vino de una ciudad grande.", en: "John came from a big city." },
        { ru: "Анна получила письмо от своего нового знакомого.", es: "Ana recibió una carta de su nuevo conocido.", en: "Anna received a letter from her new acquaintance." },
        { ru: "Друзья пришли со стадиона, с выставки.", es: "Los amigos vinieron del estadio, de la exposición.", en: "The friends came from the stadium, from the exhibition." },
      ],
    },
    {
      id: "b2l3-f3",
      title: { es: "«N + Р.» (характеристика / принадлежность)", en: "«N + gen.» (characteristic / possession)" },
      patternRu: "{какой? чей? N} + {кого? чего? Р.} (sin preposición)",
      pattern: {
        es: "{sustantivo en nominativo} + {poseedor/característica en genitivo, sin preposición}",
        en: "{noun in nominative} + {possessor/characteristic in genitive, no preposition}",
      },
      slots: [
        { es: "sustantivo cabeza (nominativo): театр, машина, книга", en: "head noun (nominative)" },
        { es: "genitivo posesivo (invariable): юного зрителя, моего брата, русского языка", en: "possessive genitive (invariable)" },
      ],
      examples: [
        { ru: "Театр юного зрителя.", es: "El teatro del joven espectador.", en: "The theatre of the young spectator." },
        { ru: "Это машина моего старшего брата.", es: "Es el coche de mi hermano mayor.", en: "This is my older brother's car." },
        { ru: "Библиотека иностранной литературы.", es: "La biblioteca de literatura extranjera.", en: "The library of foreign literature." },
      ],
    },
    {
      id: "b2l3-f4",
      title: { es: "«чтобы»: deseo / finalidad / necesidad", en: "«чтобы»: desire / purpose / necessity" },
      patternRu: "хочу, чтобы + {S2 + V-л} | чтобы + {inf} (mismo S) | Чтобы + {inf}, надо/нужно + {inf}",
      pattern: {
        es: "deseo: {sujeto} + хочу, чтобы + {S2 en pasado}; finalidad: чтобы + {infinitivo} (mismo S) o чтобы + {S2 en pasado} (distinto S); necesidad: Чтобы + {inf}, надо/нужно + {inf}",
        en: "desire: + хочу, чтобы + {S2 in past}; purpose: чтобы + {infinitive} (same S) or чтобы + {S2 in past} (different S); necessity: Чтобы + {inf}, надо/нужно + {inf}",
      },
      slots: [
        { es: "deseo: чтобы + S2 + pasado -л (-ла/-ли)", en: "desire: чтобы + S2 + past -л" },
        { es: "finalidad mismo S: чтобы + infinitivo", en: "purpose same S: чтобы + infinitive" },
        { es: "finalidad distinto S: чтобы + S2 + pasado", en: "purpose diff. S: чтобы + S2 + past" },
        { es: "necesidad: Чтобы + inf, надо/нужно + inf", en: "necessity: Чтобы + inf, надо/нужно + inf" },
      ],
      examples: [
        { ru: "Я хочу, чтобы мой друг поступил в университет.", es: "Quiero que mi amigo entre en la universidad.", en: "I want my friend to enter the university." },
        { ru: "Я приехал в Новгород, чтобы посмотреть город.", es: "Vine a Nóvgorod para ver la ciudad.", en: "I came to Novgorod to see the city." },
        { ru: "Чтобы много знать, надо много учиться.", es: "Para saber mucho, hay que estudiar mucho.", en: "To know much, one must study much." },
      ],
    },
  ],

  // ---------- 3. SÍNTESIS ----------
  synthesis: {
    title: {
      es: "Síntesis del Урок 3: родительный (6 valores) + свой + который + чтобы",
      en: "Lesson 3 synthesis: genitive (6 values) + свой + который + чтобы",
    },
    paragraphs: [
      {
        es: "El Урок 3 del nivel básico reúne el caso más frecuente del ruso — el родительный падеж (caso 2) en sus SEIS valores — y suma dos mecanismos de frase compleja: «который» en genitivo y «чтобы» (deseo, finalidad, necesidad). La dificultad no está en cada valor aislado, sino en combinarlos: una frase del tipo «У моего младшего брата, который учится в Московском университете, нет мобильного телефона, поэтому я хочу, чтобы он купил новый» encadena отрицание (У + Р. + нет + Р.), который gen (нет которого → нет мобильного телефона), y чтобы deseo (хочу, чтобы + S + pasado). El algoritmo decide el valor del genitivo, la preposición, el pronombre y el nexo; las fórmulas y cadenas muestran cómo encaja cada pieza.",
        en: "Lesson 3 of the basic level gathers the most frequent Russian case — the genitive (case 2) in its SIX values — and adds two complex-sentence mechanisms: «который» in the genitive and «чтобы» (desire, purpose, necessity). The difficulty is combining them.",
      },
      {
        es: "La idea-clave del урок es que el genitivo ruso hace el trabajo de TRES preposiciones españolas: «de» (posesión/procedencia: «машина брата», «из Москвы»), la negación «no hay» (нет + Р.), y el partitivo de cantidad («много друзей», «5 студентов»). El hispanohablante debe memorizar las preguntas rusas: у кого? нет кого? чего? (обладание/отрицание), откуда? от кого? (происхождение), какой? чей? (характеристика/принадлежность), когда? (fecha exacta), сколько? (cantidad). Y las dos reglas de frase compleja: «который» se declina por su FUNCIÓN (нет которого, у которого, из которого); «чтобы» usa pasado -л con sujetos distintos e infinitivo con mismo sujeto. Dominar este урок significa producir de una pieza frases como «У моего друга, из которого я получил письмо, нет мобильного телефона, и он хочет, чтобы я прислал ему свой номер».",
        en: "The key idea of the lesson is that the Russian genitive does the work of THREE Spanish prepositions: «de» (possession/origin), the negation 'there is not' (нет + gen.), and the partitive of quantity. The Spanish speaker must memorize the Russian questions and the two complex-sentence rules: «который» declines by FUNCTION, and «чтобы» uses the past -л with different subjects and the infinitive with the same subject.",
      },
    ],
    algorithm: {
      title: { es: "Algoritmo: ¿qué valor del родительный necesito, y cómo construyo чтобы / который?", en: "Algorithm: which genitive value do I need, and how do I build чтобы / который?" },
      intro: {
        es: "Sigue los 5 pasos para construir cualquier frase del Урок 3: genitivo (6 valores) + свой + который + чтобы.",
        en: "Follow the 5 steps to build any sentence of Lesson 3: genitive (6 values) + свой + который + чтобы.",
      },
      steps: [
        {
          id: "a1", num: 1,
          question: { es: "¿Qué valor del родительного necesito?", en: "Which genitive value do I need?" },
          guidance: { es: "Identifica la pregunta: у кого?/нет кого? → У+Р.+есть/нет (обладание/отрицание); откуда?/от кого? → из/с/от+Р. (происхождение); какой?/чей? → N+Р. (характеристика); когда? → fecha exacta (день+мес Р.+año Р.); сколько? → Р. pl (cantidad).", en: "Identify the question: у кого?/нет кого? → possession/negation; откуда? → origin; какой? → characteristic; когда? → date; сколько? → quantity." },
          branches: [
            { id: "a1b1", label: { es: "обладание/отрицание (У+Р.+нет)", en: "possession/negation (У+gen.+нет)" }, leadsTo: { es: "→ fórmula f1", en: "→ formula f1" } },
            { id: "a1b2", label: { es: "происхождение (из/от/с+Р.)", en: "origin (из/от/с+gen.)" }, leadsTo: { es: "→ fórmula f2", en: "→ formula f2" } },
            { id: "a1b3", label: { es: "характеристика/принадлежность (N+Р.)", en: "characteristic (N+gen.)" }, leadsTo: { es: "→ fórmula f3", en: "→ formula f3" } },
            { id: "a1b4", label: { es: "время (fecha) / количество (сколько)", en: "time (date) / quantity (сколько)" }, leadsTo: { es: "→ subCard 3.4", en: "→ subCard 3.4" } },
          ],
          validation: { es: "✓ Si es «нет» → Р.; si es «de alguien» → N+Р.; si es «de dónde» → из/с+Р.; si es «de quién» → от+Р.", en: "✓ If «нет» → gen.; if 'someone's' → N+gen.; if 'from where' → из/с+gen.; if 'from whom' → от+gen." },
        },
        {
          id: "a2", num: 2,
          question: { es: "¿Qué terminación lleva el genitivo?", en: "What genitive ending does it take?" },
          guidance: { es: "m/n: adj -ого/-его, sust -а/-я (друга, телефона, города); f: adj -ой/-ей, sust -ы/-и (шубы, подруги, деревни); pl: -ов/-ев/-ей (студентов, друзей), -∅/-ей (книг, тетрадей).", en: "m/n: adj -ого/-его, noun -а/-я; f: adj -ой/-ей, noun -ы/-и; pl: -ов/-ев/-ей, -∅/-ей." },
          validation: { es: "✓ Tras «нет / из / от / сколько / много / 5+» → siempre genitivo.", en: "✓ After «нет/из/от/сколько/много/5+» → always genitive." },
        },
        {
          id: "a3", num: 3,
          question: { es: "¿Hay un posesivo свой?", en: "Is there a possessive свой?" },
          guidance: { es: "Si es del SUJETO y la frase está en 3.ª persona → свой Р. (от своего m/n, от своей f, от своих pl); si es de un tercero → его/её/их.", en: "If it is the SUBJECT's and 3rd person → свой gen.; if a third party's → его/её/их." },
          branches: [
            { id: "a3b1", label: { es: "del sujeto (3.ª persona)", en: "subject's (3rd person)" }, leadsTo: { es: "→ свой Р.: от своего / от своей", en: "→ свой gen." } },
            { id: "a3b2", label: { es: "de un tercero", en: "a third party's" }, leadsTo: { es: "→ его / её / их", en: "→ его / её / их" } },
          ],
          validation: { es: "✓ «Анна получила от своего друга» (suyo) vs «от её друга» (de otra).", en: "✓ «Анна получила от своего друга» vs «от её друга»." },
        },
        {
          id: "a4", num: 4,
          question: { es: "¿Hay una relativa con который?", en: "Is there a relative with который?" },
          guidance: { es: "Género/número del antecedente; caso por la FUNCIÓN en la subordinada: negación «которого не было» (Р.); обладание «у которого есть» (У+Р.); procedencia «из/от которого» (из/от+Р.). Formas: которого (m/n), которой (f), которых (pl).", en: "Gender/number of the antecedent; case by FUNCTION: negation «которого не было»; possession «у которого»; origin «из/от которого»." },
          branches: [
            { id: "a4b1", label: { es: "negación: которого не было", en: "negation: которого не было" }, leadsTo: { es: "→ Р. -ого", en: "→ gen. -ого" } },
            { id: "a4b2", label: { es: "обладание: у которого есть", en: "possession: у которого" }, leadsTo: { es: "→ У+Р.", en: "→ У+gen." } },
          ],
          validation: { es: "✓ El caso lo da la función, no el antecedente.", en: "✓ The case is given by function, not the antecedent." },
        },
        {
          id: "a5", num: 5,
          question: { es: "¿Hay un «чтобы»?", en: "Is there a «чтобы»?" },
          guidance: { es: "Deseo: «хочу, чтобы + S2 + pasado -л»; finalidad mismo S: «чтобы + infinitivo»; finalidad distinto S: «чтобы + S2 + pasado»; necesidad: «Чтобы + inf, надо/нужно + inf».", en: "Desire: «хочу, чтобы + S2 + past»; purpose same S: «чтобы + infinitive»; purpose diff. S: «чтобы + S2 + past»; necessity: «Чтобы + inf, надо/нужно + inf»." },
          branches: [
            { id: "a5b1", label: { es: "deseo / finalidad distinto S", en: "desire / purpose diff. S" }, leadsTo: { es: "→ чтобы + S2 + pasado -л", en: "→ чтобы + S2 + past" } },
            { id: "a5b2", label: { es: "finalidad mismo S / necesidad", en: "purpose same S / necessity" }, leadsTo: { es: "→ чтобы + infinitivo", en: "→ чтобы + infinitive" } },
          ],
          validation: { es: "✓ Sujetos distintos → pasado -л; mismo sujeto → infinitivo.", en: "✓ Different subjects → past -л; same subject → infinitive." },
        },
      ],
    },
    buildChains: [
      {
        id: "bc1",
        title: { es: "Básico: отрицание — «У + Р. + нет + Р.»", en: "Basic: negation — «У + gen. + нет + gen.»" },
        level: "basic",
        steps: [
          { ru: "У моего младшего брата", es: "Mi hermano pequeño (У + Р.)", en: "My younger brother (У + gen.)" },
          { ru: "нет", es: "no tiene (нет)", en: "has no" },
          { ru: "мобильного телефона", es: "móvil (Р. m)", en: "mobile phone (gen. m)" },
          { ru: "У моего младшего брата нет мобильного телефона.", es: "Mi hermano pequeño no tiene móvil.", en: "My younger brother has no mobile phone." },
        ],
        coloredExample: [
          { role: "prep", ru: "У", gloss: { es: "cerca de (poseedor)", en: "by (possessor)" } },
          { role: "pron", ru: "моего младшего", gloss: { es: "mi pequeño (Р. m -его)", en: "my younger (gen. m)" } },
          { role: "noun", ru: "брата", gloss: { es: "hermano (Р. m -а)", en: "brother (gen. m)" } },
          { role: "verb", ru: "нет", gloss: { es: "no hay/no tiene", en: "there is not" } },
          { role: "adj", ru: "мобильного", gloss: { es: "móvil (Р. m -ого)", en: "mobile (gen. m)" } },
          { role: "noun", ru: "телефона", gloss: { es: "teléfono (Р. m -а)", en: "phone (gen. m)" } },
        ],
        coloredExampleGloss: { es: "Mi hermano pequeño no tiene móvil.", en: "My younger brother has no mobile phone." },
      },
      {
        id: "bc2",
        title: { es: "Medio: происхождение + характеристика (из + Р. / N + Р.)", en: "Medium: origin + characteristic (из + gen. / N + gen.)" },
        level: "medium",
        steps: [
          { ru: "Анна", es: "Ana", en: "Anna" },
          { ru: "получила письмо", es: "recibió una carta", en: "received a letter" },
          { ru: "от своего нового знакомого,", es: "de su nuevo conocido (от + свой Р. m),", en: "from her new acquaintance (от + свой gen. m)," },
          { ru: "жителя большого города.", es: "habitante de una ciudad grande (N + Р.).", en: "a resident of a big city (N + gen.)." },
          { ru: "Анна получила письмо от своего нового знакомого, жителя большого города.", es: "Ana recibió una carta de su nuevo conocido, habitante de una ciudad grande.", en: "Anna received a letter from her new acquaintance, a resident of a big city." },
        ],
        coloredExample: [
          { role: "noun", ru: "Анна", gloss: { es: "Ana", en: "Anna" } },
          { role: "verb", ru: "получила", gloss: { es: "recibió (f)", en: "received (f)" } },
          { role: "noun", ru: "письмо", gloss: { es: "carta", en: "letter" } },
          { role: "prep", ru: "от", gloss: { es: "de (persona)", en: "from (person)" } },
          { role: "pron", ru: "своего", gloss: { es: "su (propio, Р. m)", en: "her (own, gen. m)" } },
          { role: "adj", ru: "нового", gloss: { es: "nuevo (Р. m -ого)", en: "new (gen. m)" } },
          { role: "noun", ru: "знакомого", gloss: { es: "conocido (Р. m -ого)", en: "acquaintance (gen. m)" } },
          { role: "noun", ru: "жителя", gloss: { es: "habitante (N+Р., Р. m)", en: "resident (N+gen.)" } },
          { role: "adj", ru: "большого", gloss: { es: "grande (Р. m)", en: "big (gen. m)" } },
          { role: "noun", ru: "города", gloss: { es: "ciudad (Р. m -а)", en: "city (gen. m)" } },
        ],
        coloredExampleGloss: { es: "Ana recibió una carta de su nuevo conocido, habitante de una ciudad grande.", en: "Anna received a letter from her new acquaintance, a resident of a big city." },
      },
      {
        id: "bc3",
        title: { es: "Avanzado: genitivo + который gen + чтобы (deseo)", en: "Advanced: genitive + который gen + чтобы (desire)" },
        level: "advanced",
        steps: [
          { ru: "У моего друга,", es: "Mi amigo (У + Р.),", en: "My friend (У + gen.)," },
          { ru: "который приехал из Москвы,", es: "que vino de Moscú (который nom, sujeto),", en: "who came from Moscow (который nom, subject)," },
          { ru: "нет мобильного телефона,", es: "no tiene móvil (нет + Р.),", en: "has no mobile phone (нет + gen.)," },
          { ru: "и я хочу, чтобы он купил новый.", es: "y quiero que compre uno nuevo (чтобы + S + pasado).", en: "and I want him to buy a new one (чтобы + S + past)." },
          { ru: "У моего друга, который приехал из Москвы, нет мобильного телефона, и я хочу, чтобы он купил новый.", es: "Mi amigo, que vino de Moscú, no tiene móvil, y quiero que compre uno nuevo.", en: "My friend, who came from Moscow, has no mobile phone, and I want him to buy a new one." },
        ],
        coloredExample: [
          { role: "prep", ru: "У", gloss: { es: "cerca de (poseedor)", en: "by (possessor)" } },
          { role: "pron", ru: "моего друга", gloss: { es: "mi amigo (Р. m)", en: "my friend (gen. m)" } },
          { role: "pron", ru: "который", gloss: { es: "que (m nom, sujeto)", en: "who (m nom, subject)" } },
          { role: "verb", ru: "приехал", gloss: { es: "vino (m)", en: "came (m)" } },
          { role: "prep", ru: "из Москвы", gloss: { es: "de Moscú (из + Р.)", en: "from Moscow (из + gen.)" } },
          { role: "verb", ru: "нет", gloss: { es: "no tiene", en: "has no" } },
          { role: "adj", ru: "мобильного телефона", gloss: { es: "móvil (Р. m)", en: "mobile phone (gen. m)" } },
          { role: "connector", ru: "и", gloss: { es: "y", en: "and" } },
          { role: "verb", ru: "хочу, чтобы", gloss: { es: "quiero que (deseo)", en: "I want (desire)" } },
          { role: "pron", ru: "он", gloss: { es: "él (S2)", en: "he (S2)" } },
          { role: "verb", ru: "купил", gloss: { es: "compre (pasado -л)", en: "bought (past -л)" } },
        ],
        coloredExampleGloss: { es: "Mi amigo, que vino de Moscú, no tiene móvil, y quiero que compre uno nuevo.", en: "My friend, who came from Moscow, has no mobile phone, and I want him to buy a new one." },
      },
    ],
  },

  // ---------- 4. EJERCICIOS (bloques temáticos mixtos) ----------
  exercises: {
    themes: [
      {
        id: "ex-gen-possess-neg",
        title: { es: "Родительный · обладание + отрицание (У+Р.+нет / не было / не будет)", en: "Genitive · possession + negation" },
        desc: { es: "У + Р. + есть/нет + Р.; pasado «не было», futuro «не будет» + Р.", en: "У + gen. + есть/нет + gen.; past «не было», future «не будет» + gen." },
        items: [
          {
            kind: "choice", id: "ex-pn-c1",
            context: { es: "Víktor no tiene móvil", en: "Victor has no mobile" },
            sentenceRu: "У Виктора нет мобильного ___.",
            sentence: { es: "Víktor no tiene móvil ___.", en: "Victor has no mobile ___." },
            options: ["телефона", "телефон", "телефону", "телефоне"],
            answer: "телефона",
            explanation: { es: "Regla: Tras «нет», lo que falta va en genitivo y el masculino «телефон» acaba en -а: «нет мобильного телефона».\nAsí se ve: «У Виктора нет мобильного телефона.»", en: "Rule: After «нет», what is missing goes in the genitive case, and the masculine «телефон» ends in -а: «нет мобильного телефона».\nLike this: 'У Виктора нет мобильного телефона.'" },
          },
          {
            kind: "fill", id: "ex-pn-f1",
            ruTemplate: "___ моего друга сегодня день рождения.",
            answer: "У",
            hint: { es: "Regla: Para decir que alguien tiene algo, el ruso no usa verbo «tener»: pone al poseedor detrás de «у» en genitivo: «у моего друга».\nAsí se ve: «У моего друга сегодня день рождения.»", en: "Rule: To say that someone has something, Russian does not use a verb like \"to have\": it puts the possessor after «у» in the genitive case: «у моего друга».\nLike this: 'У моего друга сегодня день рождения.'" },
            options: ["У", "В", "На", "От"],
          },
          {
            kind: "choice", id: "ex-pn-c2",
            context: { es: "Ayer no había revista en el quiosco", en: "Yesterday there was no magazine in the kiosk" },
            sentenceRu: "Вчера в киоске не ___ этого журнала.",
            sentence: { es: "Ayer en el quiosco no ___ esta revista.", en: "Yesterday there ___ this magazine in the kiosk." },
            options: ["было", "будет", "есть", "нет"],
            answer: "было",
            explanation: { es: "Regla: Para la negación en pasado se usa «не было» más genitivo: «не было этого журнала»; en futuro será «не будет».\nAsí se ve: «Вчера в киоске не было этого журнала.»", en: "Rule: For negation in the past, use «не было» plus the genitive case: «не было этого журнала»; in the future it becomes «не будет».\nLike this: 'Вчера в киоске не было этого журнала.'" },
          },
          {
            kind: "error", id: "ex-pn-e1",
            sentenceRu: "У Иры нет тёплая шуба.",
            errorWord: "тёплая шуба",
            fixWord: "тёплой шубы",
            explanation: { es: "Regla: Tras «нет», lo que falta va en genitivo y el femenino «шуба» acaba en -ы: «нет тёплой шубы».\nAsí se ve: «У Иры нет тёплой шубы.»", en: "Rule: After «нет», what is missing goes in the genitive case, and the feminine «шуба» ends in -ы: «нет тёплой шубы».\nLike this: 'У Иры нет тёплой шубы.'" },
          },
          {
            kind: "translate", id: "ex-pn-t1",
            es: "Mi hermano pequeño no tiene móvil.",
            answer: "У моего младшего брата нет мобильного телефона.",
            accept: ["у моего младшего брата нет мобильного телефона", "у моего младшего брата нет мобильного телефона."],
            hint: { es: "Regla: «No tener» se dice con «у» más genitivo del poseedor y «нет» más genitivo de lo que falta: «у моего младшего брата нет мобильного телефона».\nAsí se ve: «У моего младшего брата нет мобильного телефона.»", en: "Rule: To say that someone does not have something, use «у» plus the possessor in the genitive and «нет» plus what is missing in the genitive: «у моего младшего брата нет мобильного телефона».\nLike this: 'У моего младшего брата нет мобильного телефона.'" },
            en: "My little brother has no mobile.",
          },
          {
            kind: "order", id: "ex-pn-o1",
            words: ["У", "Иры", "нет", "тёплой", "шубы"],
            sentence: { es: "Ira no tiene un abrigo de pieles.", en: "Ira has no fur coat." },
          },
        ],
      },
      {
        id: "ex-gen-origin",
        title: { es: "Родительный · происхождение (из / с / от + Р.)", en: "Genitive · origin (из / с / от + gen.)" },
        desc: { es: "откуда? из/с + Р.; от кого? от + Р.; espejo в/на de Урок 1.", en: "откуда? из/с + gen.; от кого? от + gen.; mirror of в/на." },
        items: [
          {
            kind: "choice", id: "ex-or-c1",
            context: { es: "John vino de una ciudad grande", en: "John came from a big city" },
            sentenceRu: "Джон приехал из большого ___.",
            sentence: { es: "John vino de una gran ___.", en: "John came from a big ___." },
            options: ["города", "город", "городу", "городе"],
            answer: "города",
            explanation: { es: "Regla: Tras «из», el lugar de procedencia va en genitivo y el masculino «город» acaba en -а: «из большого города».\nAsí se ve: «Джон приехал из большого города.»", en: "Rule: After «из», the place someone comes from goes in the genitive case, and the masculine «город» ends in -а: «из большого города».\nLike this: 'Джон приехал из большого города.'" },
          },
          {
            kind: "fill", id: "ex-or-f1",
            ruTemplate: "Анна получила письмо ___ своего нового знакомого. (de una persona)",
            answer: "от",
            hint: { es: "Regla: Para decir de qué persona se recibe algo se usa «от» más genitivo: «письмо от друга»; «из» y «с» son para lugares.\nAsí se ve: «Анна получила письмо от своего нового знакомого.»", en: "Rule: To say from which person something is received, use «от» plus the genitive case: «письмо от друга»; «из» and «с» are for places.\nLike this: 'Анна получила письмо от своего нового знакомого.'" },
            options: ["от", "из", "с", "у"],
          },
          {
            kind: "choice", id: "ex-or-c2",
            context: { es: "Vinieron del estadio", en: "They came from the stadium" },
            sentenceRu: "Друзья пришли ___ стадиона.",
            sentence: { es: "Los amigos vinieron ___ estadio.", en: "The friends came ___ the stadium." },
            options: ["со", "из", "от", "у"],
            answer: "со",
            explanation: { es: "Regla: De un sitio al que se va con «на» se sale con «с» más genitivo, y ante la «с» inicial de «стадиона» la preposición se refuerza: «пришли со стадиона».\nAsí se ve: «Друзья пришли со стадиона.»", en: "Rule: You leave a place you would enter with «на» using «с» plus the genitive, and before the initial «с» of «стадиона» the preposition is reinforced: «пришли со стадиона».\nLike this: 'Друзья пришли со стадиона.'" },
          },
          {
            kind: "error", id: "ex-or-e1",
            sentenceRu: "Анна получила письмо из своего нового знакомого.",
            errorWord: "из",
            fixWord: "от",
            explanation: { es: "Regla: Para decir de qué persona se recibe algo se usa «от» más genitivo: «письмо от друга»; «из» y «с» son para lugares.\nAsí se ve: «Анна получила письмо от своего нового знакомого.»", en: "Rule: To say from which person something is received, use «от» plus the genitive case: «письмо от друга»; «из» and «с» are for places.\nLike this: 'Анна получила письмо от своего нового знакомого.'" },
          },
          {
            kind: "translate", id: "ex-or-t1",
            es: "Ana recibió una carta de su nuevo conocido.",
            answer: "Анна получила письмо от своего нового знакомого.",
            accept: ["анна получила письмо от своего нового знакомого", "анна получила письмо от своего нового знакомого."],
            hint: { es: "Regla: La carta viene de una persona («от») y el conocido es del sujeto «Анна», así que «свой» va en genitivo masculino: «от своего нового знакомого».\nAsí se ve: «Анна получила письмо от своего нового знакомого.»", en: "Rule: The letter comes from a person («от») and the acquaintance belongs to the subject «Анна», so «свой» goes in the masculine genitive: «от своего нового знакомого».\nLike this: 'Анна получила письмо от своего нового знакомого.'" },
            en: "Ana received a letter from her new acquaintance.",
          },
        ],
      },
      {
        id: "ex-gen-character",
        title: { es: "Родительный · характеристика / принадлежность (N + Р.)", en: "Genitive · characteristic / possession (N + gen.)" },
        desc: { es: "какой? чей? — N + Р., sin preposición; genitivo invariable.", en: "какой? чей? — N + gen., no preposition; invariable." },
        items: [
          {
            kind: "choice", id: "ex-ch-c1",
            context: { es: "El teatro del joven espectador", en: "The theatre of the young spectator" },
            sentenceRu: "Театр юного ___.",
            sentence: { es: "El teatro del joven ___.", en: "The theatre of the young ___." },
            options: ["зрителя", "зритель", "зрителю", "зрителем"],
            answer: "зрителя",
            explanation: { es: "Regla: El segundo sustantivo caracteriza al primero y va en genitivo sin preposición; el masculino «зритель» acaba en -я: «театр юного зрителя».\nAsí se ve: «Театр юного зрителя.»", en: "Rule: The second noun characterizes the first and goes in the genitive case without a preposition; the masculine «зритель» ends in -я: «театр юного зрителя».\nLike this: 'Театр юного зрителя.'" },
          },
          {
            kind: "fill", id: "ex-ch-f1",
            ruTemplate: "Это машина моего старшего ___. (брат)",
            answer: "брата",
            hint: { es: "Regla: Para decir de quién es algo, el poseedor va en genitivo sin preposición; el masculino «брат» acaba en -а: «машина моего старшего брата».\nAsí se ve: «Это машина моего старшего брата.»", en: "Rule: To say whose something is, the possessor goes in the genitive case without a preposition; the masculine «брат» ends in -а: «машина моего старшего брата».\nLike this: 'Это машина моего старшего брата.'" },
            options: ["брата", "брат", "брату", "братом"],
          },
          {
            kind: "choice", id: "ex-ch-c2",
            context: { es: "La biblioteca de literatura extranjera", en: "The library of foreign literature" },
            sentenceRu: "Библиотека иностранной ___.",
            sentence: { es: "La biblioteca de ___ extranjera.", en: "The library of foreign ___." },
            options: ["литературы", "литература", "литературу", "литературой"],
            answer: "литературы",
            explanation: { es: "Regla: El segundo sustantivo caracteriza al primero y va en genitivo; el femenino «литература» acaba en -ы, igual que el adjetivo en -ой: «иностранной литературы».\nAsí se ve: «Библиотека иностранной литературы.»", en: "Rule: The second noun characterizes the first and goes in the genitive case; the feminine «литература» ends in -ы, like the adjective in -ой: «иностранной литературы».\nLike this: 'Библиотека иностранной литературы.'" },
          },
          {
            kind: "error", id: "ex-ch-e1",
            sentenceRu: "Это театр юный зритель.",
            errorWord: "юный зритель",
            fixWord: "юного зрителя",
            explanation: { es: "Regla: El segundo sustantivo caracteriza al primero y va en genitivo sin preposición; el masculino «зритель» acaba en -я: «театр юного зрителя».\nAsí se ve: «Это театр юного зрителя.»", en: "Rule: The second noun characterizes the first and goes in the genitive case without a preposition; the masculine «зритель» ends in -я: «театр юного зрителя».\nLike this: 'Это театр юного зрителя.'" },
          },
          {
            kind: "translate", id: "ex-ch-t1",
            es: "Es el coche de mi hermano mayor.",
            answer: "Это машина моего старшего брата.",
            accept: ["это машина моего старшего брата", "это машина моего старшего брата."],
            hint: { es: "Regla: Para decir de quién es algo, el poseedor va en genitivo sin preposición; el masculino «брат» acaba en -а: «машина моего старшего брата».\nAsí se ve: «Это машина моего старшего брата.»", en: "Rule: To say whose something is, the possessor goes in the genitive case without a preposition; the masculine «брат» ends in -а: «машина моего старшего брата».\nLike this: 'Это машина моего старшего брата.'" },
            en: "It's my older brother's car.",
          },
        ],
      },
      {
        id: "ex-gen-time-quant",
        title: { es: "Родительный · время (fecha) + количество (сколько/много)", en: "Genitive · time (date) + quantity (сколько/много)" },
        desc: { es: "Fecha: día+mes Р.+año Р.; в начале/конце + Р.; сколько/много/5+ + Р. pl.", en: "Date: day+month gen.+year gen.; в начале/конце + gen.; сколько/много/5+ + gen. pl." },
        items: [
          {
            kind: "choice", id: "ex-tq-c1",
            context: { es: "Víktor nació el 10 de diciembre de 1985.", en: "Victor was born on 10 December 1985." },
            sentenceRu: "Виктор родился 10 ___ 1985 года.",
            sentence: { es: "Víktor nació el 10 ___ de 1985.", en: "Victor was born on 10 ___ 1985." },
            options: ["декабря", "декабрь", "декабрём", "декабре"],
            answer: "декабря",
            explanation: { es: "Regla: En una fecha, el mes va en genitivo: «родился 10 декабря 1985 года»; el día queda igual y el año lleva «года».\nAsí se ve: «Виктор родился 10 декабря 1985 года.»", en: "Rule: In a date, the month goes in the genitive case: «родился 10 декабря 1985 года»; the day stays as is and the year takes «года».\nLike this: 'Виктор родился 10 декабря 1985 года.'" },
          },
          {
            kind: "fill", id: "ex-tq-f1",
            ruTemplate: "Сколько ___ в вашей группе? (студент)",
            answer: "студентов",
            hint: { es: "Regla: Tras «сколько», lo contado va en genitivo plural; «студент» hace «студентов»: «сколько студентов в группе».\nAsí se ve: «Сколько студентов в вашей группе?»", en: "Rule: After «сколько», the noun counted goes in the genitive plural; «студент» makes «студентов»: «сколько студентов в группе».\nLike this: 'Сколько студентов в вашей группе?'" },
            options: ["студентов", "студенты", "студента", "студентом"],
          },
          {
            kind: "choice", id: "ex-tq-c2",
            context: { es: "A principios del siglo XX", en: "At the beginning of the 20th century" },
            sentenceRu: "В начале ___ века появилось телевидение.",
            sentence: { es: "A principios del siglo ___ apareció la televisión.", en: "At the beginning of the ___ century television appeared." },
            options: ["двадцатого", "двадцать", "двадцати", "двадцатом"],
            answer: "двадцатого",
            explanation: { es: "Regla: Tras «в начале», el tiempo va en genitivo y el siglo se dice con ordinal masculino: «двадцатого века», no con el cardinal «двадцать».\nAsí se ve: «В начале двадцатого века появилось телевидение.»", en: "Rule: After «в начале», the time expression goes in the genitive case and the century is said with a masculine ordinal: «двадцатого века», not with the cardinal «двадцать».\nLike this: 'В начале двадцатого века появилось телевидение.'" },
          },
          {
            kind: "error", id: "ex-tq-e1",
            sentenceRu: "Сколько студент в вашей группе?",
            errorWord: "студент",
            fixWord: "студентов",
            explanation: { es: "Regla: Tras «сколько», lo contado va en genitivo plural; «студент» hace «студентов»: «сколько студентов в группе».\nAsí se ve: «Сколько студентов в вашей группе?»", en: "Rule: After «сколько», the noun counted goes in the genitive plural; «студент» makes «студентов»: «сколько студентов в группе».\nLike this: 'Сколько студентов в вашей группе?'" },
          },
          {
            kind: "translate", id: "ex-tq-t1",
            es: "Víktor nació el 10 de diciembre de 1985.",
            answer: "Виктор родился 10 декабря 1985 года.",
            accept: ["виктор родился 10 декабря 1985 года", "виктор родился 10 декабря 1985 года."],
            hint: { es: "Regla: En la fecha, el día se queda igual, el mes va en genitivo («декабря») y el año en genitivo con «года»: «10 декабря 1985 года».\nAsí se ve: «Виктор родился 10 декабря 1985 года.»", en: "Rule: In the date, the day stays as is, the month goes in the genitive («декабря») and the year in the genitive with «года»: «10 декабря 1985 года».\nLike this: 'Виктор родился 10 декабря 1985 года.'" },
            en: "Viktor was born on 10 December 1985.",
          },
        ],
      },
      {
        id: "ex-svoj-kotoryj-chtoby",
        title: { es: "свой + который (genitivo) + чтобы (deseo/finalidad/necesidad)", en: "свой + который (genitive) + чтобы (desire/purpose/necessity)" },
        desc: { es: "от своего/своей; которого/у которого; чтобы + S pasado / infinitivo.", en: "от своего/своей; которого/у которого; чтобы + S past / infinitive." },
        items: [
          {
            kind: "choice", id: "ex-sk-c1",
            context: { es: "Ana recibió una carta de su (propio) nuevo conocido", en: "Anna received a letter from her (own) new acquaintance" },
            sentenceRu: "Анна получила письмо от ___ нового знакомого.",
            sentence: { es: "Ana recibió una carta de su ___ conocido.", en: "Anna received a letter from her ___ acquaintance." },
            options: ["своего", "его", "свой", "своему"],
            answer: "своего",
            explanation: { es: "Regla: El conocido es del sujeto «Анна», así que en tercera persona se usa «свой», aquí en genitivo masculino: «от своего нового знакомого».\nAsí se ve: «Анна получила письмо от своего нового знакомого.»", en: "Rule: The acquaintance belongs to the subject «Анна», so the third person takes «свой», here in the masculine genitive: «от своего нового знакомого».\nLike this: 'Анна получила письмо от своего нового знакомого.'" },
          },
          {
            kind: "fill", id: "ex-sk-f1",
            ruTemplate: "Это мой друг, ___ сегодня не было на уроке. (который)",
            answer: "которого",
            hint: { es: "Regla: La negación «не было» pide genitivo, así que «который» toma la forma masculina de genitivo: «друг, которого не было».\nAsí se ve: «Это мой друг, которого сегодня не было на уроке.»", en: "Rule: The negation «не было» requires the genitive case, so «который» takes its masculine genitive form: «друг, которого не было».\nLike this: 'Это мой друг, которого сегодня не было на уроке.'" },
            options: ["которого", "который", "которому", "которой"],
          },
          {
            kind: "choice", id: "ex-sk-c2",
            context: { es: "Quiero que mi amigo entre en la universidad", en: "I want my friend to enter the university" },
            sentenceRu: "Я хочу, чтобы мой друг ___ в университет.",
            sentence: { es: "Quiero que mi amigo ___ en la universidad.", en: "I want my friend to ___ the university." },
            options: ["поступил", "поступит", "поступать", "поступает"],
            answer: "поступил",
            explanation: { es: "Regla: Tras «хочу, чтобы» con otro sujeto («мой друг»), el verbo va en pasado: «чтобы мой друг поступил в университет».\nAsí se ve: «Я хочу, чтобы мой друг поступил в университет.»", en: "Rule: After «хочу, чтобы» with another subject («мой друг»), the verb goes in the past tense: «чтобы мой друг поступил в университет».\nLike this: 'Я хочу, чтобы мой друг поступил в университет.'" },
          },
          {
            kind: "error", id: "ex-sk-e1",
            sentenceRu: "Я приехал в Новгород, чтобы посмотрел город.",
            errorWord: "посмотрел",
            fixWord: "посмотреть",
            explanation: { es: "Regla: En la finalidad con el mismo sujeto, tras «чтобы» el verbo va en infinitivo: «приехал, чтобы посмотреть город».\nAsí se ve: «Я приехал в Новгород, чтобы посмотреть город.»", en: "Rule: In a purpose clause with the same subject, the verb after «чтобы» goes in the infinitive: «приехал, чтобы посмотреть город».\nLike this: 'Я приехал в Новгород, чтобы посмотреть город.'" },
          },
          {
            kind: "choice", id: "ex-sk-c3",
            context: { es: "Para saber mucho, hay que estudiar mucho", en: "To know much, one must study much" },
            sentenceRu: "Чтобы много знать, ___ много учиться.",
            sentence: { es: "Para saber mucho, ___ mucho estudiar.", en: "To know much, ___ study much." },
            options: ["надо", "чтобы", "нет", "есть"],
            answer: "надо",
            explanation: { es: "Regla: Para la necesidad, «чтобы» va con infinitivo y después «надо» o «нужно» con otro infinitivo: «чтобы много знать, надо много учиться».\nAsí se ve: «Чтобы много знать, надо много учиться.»", en: "Rule: For necessity, «чтобы» takes an infinitive and is followed by «надо» or «нужно» with another infinitive: «чтобы много знать, надо много учиться».\nLike this: 'Чтобы много знать, надо много учиться.'" },
          },
          {
            kind: "order", id: "ex-sk-o1",
            words: ["Я", "хочу,", "чтобы", "друг", "поступил", "в", "университет"],
            sentence: { es: "Quiero que mi amigo entre en la universidad.", en: "I want my friend to enter the university." },
          },
        ],
      },
    ],
  },

  // ---------- 5. TEST DEL УРОК (35 preguntas progresivas, solo escritura) ----------
  lessonTest: {
    title: { es: "Test Урок 3 · Дорога в Россию 2 (базовый)", en: "Lesson 3 Test · Дорога в Россию 2 (basic)" },
    desc: {
      es: "35 preguntas de respuesta libre (teclado), ordenadas por dificultad. Modo focus: el resto del contenido se nubla. Al final, diagnóstico con puntaje y áreas a reforzar.",
      en: "35 free-answer questions (keyboard), ordered by difficulty. Focus mode: the rest of the content dims. At the end, a diagnosis with a score and areas to reinforce.",
    },
    questions: [
      // ═══════ 1‑12 · FÁCIL (terminaciones, preposiciones, caso) ═══════
      { id: "t1", difficulty: "easy", category: "poss",
        prompt: { es: "Completa: «нет мобильного ___» (телефон).", en: "Fill in: «нет мобильного ___» (телефон)." },
        answer: "телефона",
        trap: { es: "Regla: Tras «нет», lo que falta va en genitivo y el masculino «телефон» acaba en -а: «нет мобильного телефона».\nAsí se ve: «нет мобильного телефона.»", en: "Rule: After «нет», what is missing goes in the genitive case, and the masculine «телефон» ends in -а: «нет мобильного телефона».\nLike this: 'нет мобильного телефона.'" } },
      { id: "t2", difficulty: "easy", category: "poss",
        prompt: { es: "Completa: «нет тёплой ___» (шуба).", en: "Fill in: «нет тёплой ___» (шуба)." },
        answer: "шубы",
        trap: { es: "Regla: Tras «нет», lo que falta va en genitivo y el femenino «шуба» acaba en -ы: «нет тёплой шубы».\nAsí se ve: «нет тёплой шубы.»", en: "Rule: After «нет», what is missing goes in the genitive case, and the feminine «шуба» ends in -ы: «нет тёплой шубы».\nLike this: 'нет тёплой шубы.'" } },
      { id: "t3", difficulty: "easy", category: "poss",
        prompt: { es: "Completa: «___ моего друга день рождения».", en: "Fill in: «___ моего друга день рождения»." },
        answer: "У",
        trap: { es: "Regla: Para decir que alguien tiene algo, el ruso no usa verbo «tener»: pone al poseedor detrás de «у» en genitivo: «у моего друга».\nAsí se ve: «У моего друга день рождения.»", en: "Rule: To say that someone has something, Russian does not use a verb like \"to have\": it puts the possessor after «у» in the genitive case: «у моего друга».\nLike this: 'У моего друга день рождения.'" } },
      { id: "t4", difficulty: "easy", category: "gen",
        prompt: { es: "Completa: «из большого ___» (город).", en: "Fill in: «из большого ___» (город)." },
        answer: "города",
        trap: { es: "Regla: Tras «из», el lugar de procedencia va en genitivo y el masculino «город» acaba en -а: «из большого города».\nAsí se ve: «из большого города.»", en: "Rule: After «из», the place someone comes from goes in the genitive case, and the masculine «город» ends in -а: «из большого города».\nLike this: 'из большого города.'" } },
      { id: "t5", difficulty: "easy", category: "gen",
        prompt: { es: "Completa con la preposición: «письмо ___ друга».", en: "Fill in with the preposition: «письмо ___ друга»." },
        answer: "от",
        trap: { es: "Regla: Para decir de qué persona se recibe algo se usa «от» más genitivo: «письмо от друга»; «из» y «с» son para lugares.\nAsí se ve: «письмо от друга.»", en: "Rule: To say from which person something is received, use «от» plus the genitive case: «письмо от друга»; «из» and «с» are for places.\nLike this: 'письмо от друга.'" } },
      { id: "t6", difficulty: "easy", category: "gen",
        prompt: { es: "Completa: «Театр юного ___» (зритель).", en: "Fill in: «Театр юного ___» (зритель)." },
        answer: "зрителя",
        trap: { es: "Regla: El segundo sustantivo caracteriza al primero y va en genitivo sin preposición; el masculino «зритель» acaba en -я: «театр юного зрителя».\nAsí se ve: «Театр юного зрителя.»", en: "Rule: The second noun characterizes the first and goes in the genitive case without a preposition; the masculine «зритель» ends in -я: «театр юного зрителя».\nLike this: 'Театр юного зрителя.'" } },
      { id: "t7", difficulty: "easy", category: "gen",
        prompt: { es: "Completa: «машина моего старшего ___» (брат).", en: "Fill in: «машина моего старшего ___» (брат)." },
        answer: "брата",
        trap: { es: "Regla: Para decir de quién es algo, el poseedor va en genitivo sin preposición; el masculino «брат» acaba en -а: «машина моего старшего брата».\nAsí se ve: «машина моего старшего брата.»", en: "Rule: To say whose something is, the possessor goes in the genitive case without a preposition; the masculine «брат» ends in -а: «машина моего старшего брата».\nLike this: 'машина моего старшего брата.'" } },
      { id: "t8", difficulty: "easy", category: "quant",
        prompt: { es: "Completa: «Сколько ___ в группе?» (студент).", en: "Fill in: «Сколько ___ в группе?» (студент)." },
        answer: "студентов",
        trap: { es: "Regla: Tras «сколько», lo contado va en genitivo plural; «студент» hace «студентов»: «сколько студентов в группе».\nAsí se ve: «Сколько студентов в группе?»", en: "Rule: After «сколько», the noun counted goes in the genitive plural; «студент» makes «студентов»: «сколько студентов в группе».\nLike this: 'Сколько студентов в группе?'" } },
      { id: "t9", difficulty: "easy", category: "gen",
        prompt: { es: "Completa: «родился 10 ___ 1985 года» (декабрь).", en: "Fill in: «родился 10 ___ 1985 года» (декабрь)." },
        answer: "декабря",
        trap: { es: "Regla: En una fecha, el mes va en genitivo: «родился 10 декабря 1985 года»; el día queda igual y el año lleva «года».\nAsí se ve: «родился 10 декабря 1985 года.»", en: "Rule: In a date, the month goes in the genitive case: «родился 10 декабря 1985 года»; the day stays as is and the year takes «года».\nLike this: 'родился 10 декабря 1985 года.'" } },
      { id: "t10", difficulty: "easy", category: "svoj",
        prompt: { es: "Completa: «от ___ нового знакомого» (del sujeto).", en: "Fill in: «от ___ нового знакомого» (subject's)." },
        answer: "своего",
        trap: { es: "Regla: El conocido es del sujeto «Анна», así que en tercera persona se usa «свой», aquí en genitivo masculino: «от своего нового знакомого».\nAsí se ve: «от своего нового знакомого.»", en: "Rule: The acquaintance belongs to the subject «Анна», so the third person takes «свой», here in the masculine genitive: «от своего нового знакомого».\nLike this: 'от своего нового знакомого.'" } },
      { id: "t11", difficulty: "easy", category: "kotoryj",
        prompt: { es: "Completa con «который»: «друг, ___ не было на уроке».", en: "Fill in with «который»: «друг, ___ не было на уроке»." },
        answer: "которого",
        trap: { es: "Regla: La negación «не было» pide genitivo, así que «который» toma la forma masculina de genitivo: «друг, которого не было».\nAsí se ve: «друг, которого не было на уроке.»", en: "Rule: The negation «не было» requires the genitive case, so «который» takes its masculine genitive form: «друг, которого не было».\nLike this: 'друг, которого не было на уроке.'" } },
      { id: "t12", difficulty: "easy", category: "connector",
        prompt: { es: "Completa: «хочу, чтобы друг ___ в университет» (поступить).", en: "Fill in: «хочу, чтобы друг ___ в университет» (поступить)." },
        answer: "поступил",
        trap: { es: "Regla: Tras «хочу, чтобы» con otro sujeto («мой друг»), el verbo va en pasado: «чтобы мой друг поступил в университет».\nAsí se ve: «хочу, чтобы друг поступил в университет.»", en: "Rule: After «хочу, чтобы» with another subject («мой друг»), the verb goes in the past tense: «чтобы мой друг поступил в университет».\nLike this: 'хочу, чтобы друг поступил в университет.'" } },

      // ═══════ 13‑25 · MEDIO (translate, combinaciones, contraste) ═══════
      { id: "t13", difficulty: "medium", category: "poss",
        prompt: { es: "Traduce: «Mi hermano pequeño no tiene móvil.»", en: "Translate: «My younger brother has no mobile.»" },
        answer: "У моего младшего брата нет мобильного телефона.",
        accept: ["у моего младшего брата нет мобильного телефона", "у моего младшего брата нет мобильного телефона."],
        trap: { es: "Regla: «No tener» se dice con «у» más genitivo del poseedor y «нет» más genitivo de lo que falta: «у моего младшего брата нет мобильного телефона».\nAsí se ve: «У моего младшего брата нет мобильного телефона.»", en: "Rule: To say that someone does not have something, use «у» plus the possessor in the genitive and «нет» plus what is missing in the genitive: «у моего младшего брата нет мобильного телефона».\nLike this: 'У моего младшего брата нет мобильного телефона.'" } },
      { id: "t14", difficulty: "medium", category: "gen",
        prompt: { es: "Traduce: «John vino de una ciudad grande.»", en: "Translate: «John came from a big city.»" },
        answer: "Джон приехал из большого города.",
        accept: ["джон приехал из большого города", "джон приехал из большого города."],
        trap: { es: "Regla: Tras «из», el lugar de procedencia va en genitivo y el masculino «город» acaba en -а: «из большого города».\nAsí se ve: «Джон приехал из большого города.»", en: "Rule: After «из», the place someone comes from goes in the genitive case, and the masculine «город» ends in -а: «из большого города».\nLike this: 'Джон приехал из большого города.'" } },
      { id: "t15", difficulty: "medium", category: "poss",
        prompt: { es: "Corrige: «У Иры нет тёплая шуба.»", en: "Fix: «У Иры нет тёплая шуба.»" },
        answer: "У Иры нет тёплой шубы.",
        accept: ["у иры нет тёплой шубы", "у иры нет тёплой шубы."],
        trap: { es: "Regla: Tras «нет», lo que falta va en genitivo y el femenino «шуба» acaba en -ы: «нет тёплой шубы».\nAsí se ve: «У Иры нет тёплой шубы.»", en: "Rule: After «нет», what is missing goes in the genitive case, and the feminine «шуба» ends in -ы: «нет тёплой шубы».\nLike this: 'У Иры нет тёплой шубы.'" } },
      { id: "t16", difficulty: "medium", category: "gen",
        prompt: { es: "Completa: «пришёл ___ факультета» (de «на факультете»).", en: "Fill in: «пришёл ___ факультета» (from «на факультете»)." },
        answer: "с",
        trap: { es: "Regla: Si estabas en «на факультете», de ahí sales con «с» más genitivo: «пришёл с факультета»; «с» es el espejo de «на», como «из» lo es de «в».\nAsí se ve: «пришёл с факультета.»", en: "Rule: If you were at «на факультете», you leave with «с» plus the genitive: «пришёл с факультета»; «с» mirrors «на», just as «из» mirrors «в».\nLike this: 'пришёл с факультета.'" } },
      { id: "t17", difficulty: "medium", category: "svoj",
        prompt: { es: "Traduce: «Ana recibió una carta de su (propio) nuevo conocido.»", en: "Translate: «Anna received a letter from her (own) new acquaintance.»" },
        answer: "Анна получила письмо от своего нового знакомого.",
        accept: ["анна получила письмо от своего нового знакомого", "анна получила письмо от своего нового знакомого."],
        trap: { es: "Regla: La carta viene de una persona («от») y el conocido es del sujeto «Анна», así que «свой» va en genitivo masculino: «от своего нового знакомого».\nAsí se ve: «Анна получила письмо от своего нового знакомого.»", en: "Rule: The letter comes from a person («от») and the acquaintance belongs to the subject «Анна», so «свой» goes in the masculine genitive: «от своего нового знакомого».\nLike this: 'Анна получила письмо от своего нового знакомого.'" } },
      { id: "t18", difficulty: "medium", category: "kotoryj",
        prompt: { es: "Completa con «который»: «брат, у ___ большая семья».", en: "Fill in with «который»: «брат, у ___ большая семья»." },
        answer: "которого",
        trap: { es: "Regla: «У» rige el genitivo del poseedor, así que «который» va en genitivo masculino: «брат, у которого большая семья».\nAsí se ve: «брат, у которого большая семья.»", en: "Rule: «У» governs the genitive case for the possessor, so «который» goes in the masculine genitive: «брат, у которого большая семья».\nLike this: 'брат, у которого большая семья.'" } },
      { id: "t19", difficulty: "medium", category: "gen",
        prompt: { es: "Traduce: «Es el coche de mi hermano mayor.»", en: "Translate: «It's my older brother's car.»" },
        answer: "Это машина моего старшего брата.",
        accept: ["это машина моего старшего брата", "это машина моего старшего брата."],
        trap: { es: "Regla: Para decir de quién es algo, el poseedor va en genitivo sin preposición; el masculino «брат» acaba en -а: «машина моего старшего брата».\nAsí se ve: «Это машина моего старшего брата.»", en: "Rule: To say whose something is, the possessor goes in the genitive case without a preposition; the masculine «брат» ends in -а: «машина моего старшего брата».\nLike this: 'Это машина моего старшего брата.'" } },
      { id: "t20", difficulty: "medium", category: "quant",
        prompt: { es: "Completa: «Сколько ___ вы взяли?» (книга).", en: "Fill in: «Сколько ___ вы взяли?» (книга)." },
        answer: "книг",
        trap: { es: "Regla: Tras «сколько», lo contado va en genitivo plural, y el femenino lo forma sin terminación: «сколько книг вы взяли?».\nAsí se ve: «Сколько книг вы взяли?»", en: "Rule: After «сколько», the noun counted goes in the genitive plural, and the feminine forms it without an ending: «сколько книг вы взяли?».\nLike this: 'Сколько книг вы взяли?'" } },
      { id: "t21", difficulty: "medium", category: "gen",
        prompt: { es: "Completa: «В начале ___ века появилось телевидение» (XX).", en: "Fill in: «В начале ___ века появилось телевидение» (XX)." },
        answer: "двадцатого",
        trap: { es: "Regla: Tras «в начале», el tiempo va en genitivo y el siglo se dice con ordinal masculino: «двадцатого века», no con el cardinal «двадцать».\nAsí se ve: «В начале двадцатого века появилось телевидение.»", en: "Rule: After «в начале», the time expression goes in the genitive case and the century is said with a masculine ordinal: «двадцатого века», not with the cardinal «двадцать».\nLike this: 'В начале двадцатого века появилось телевидение.'" } },
      { id: "t22", difficulty: "medium", category: "quant",
        prompt: { es: "Corrige: «Сколько студент в вашей группе?»", en: "Fix: «Сколько студент в вашей группе?»" },
        answer: "Сколько студентов в вашей группе?",
        accept: ["сколько студентов в вашей группе", "сколько студентов в вашей группе?"],
        trap: { es: "Regla: Tras «сколько», lo contado va en genitivo plural; «студент» hace «студентов»: «сколько студентов в группе».\nAsí se ve: «Сколько студентов в вашей группе?»", en: "Rule: After «сколько», the noun counted goes in the genitive plural; «студент» makes «студентов»: «сколько студентов в группе».\nLike this: 'Сколько студентов в вашей группе?'" } },
      { id: "t23", difficulty: "medium", category: "connector",
        prompt: { es: "Completa: «приехал, чтобы ___ город» (ver la ciudad).", en: "Fill in: «приехал, чтобы ___ город» (see the city)." },
        answer: "посмотреть",
        trap: { es: "Regla: En la finalidad con el mismo sujeto, tras «чтобы» el verbo va en infinitivo: «приехал, чтобы посмотреть город».\nAsí se ve: «приехал, чтобы посмотреть город.»", en: "Rule: In a purpose clause with the same subject, the verb after «чтобы» goes in the infinitive: «приехал, чтобы посмотреть город».\nLike this: 'приехал, чтобы посмотреть город.'" } },
      { id: "t24", difficulty: "medium", category: "connector",
        prompt: { es: "Corrige: «Я хочу, чтобы он приедет.»", en: "Fix: «Я хочу, чтобы он приедет.»" },
        answer: "Я хочу, чтобы он приехал.",
        accept: ["я хочу, чтобы он приехал", "я хочу, чтобы он приехал."],
        trap: { es: "Regla: El deseo es sobre otro sujeto («он»), así que tras «чтобы» el verbo va en pasado: «чтобы он приехал», y no en futuro «приедет».\nAsí se ve: «Я хочу, чтобы он приехал.»", en: "Rule: The wish is about another subject («он»), so after «чтобы» the verb goes in the past tense: «чтобы он приехал», not in the future «приедет».\nLike this: 'Я хочу, чтобы он приехал.'" } },
      { id: "t25", difficulty: "medium", category: "gen",
        prompt: { es: "Traduce: «Nací el 10 de diciembre de 1985.»", en: "Translate: «I was born on 10 December 1985.»" },
        answer: "Я родился 10 декабря 1985 года.",
        accept: ["я родился 10 декабря 1985 года", "я родился 10 декабря 1985 года."],
        trap: { es: "Regla: En la fecha, el día se queda igual, el mes va en genitivo («декабря») y el año en genitivo con «года»: «10 декабря 1985 года».\nAsí se ve: «Я родился 10 декабря 1985 года.»", en: "Rule: In the date, the day stays as is, the month goes in the genitive («декабря») and the year in the genitive with «года»: «10 декабря 1985 года».\nLike this: 'Я родился 10 декабря 1985 года.'" } },

      // ═══════ 26‑35 · AVANZADO (cadenas, translate, orden) ═══════
      { id: "t26", difficulty: "hard", category: "svoj",
        prompt: { es: "Traduce: «Ana recibió una carta de su (propio) nuevo conocido, habitante de una ciudad grande.»", en: "Translate: «Anna received a letter from her (own) new acquaintance, a resident of a big city.»" },
        answer: "Анна получила письмо от своего нового знакомого, жителя большого города.",
        accept: ["анна получила письмо от своего нового знакомого, жителя большого города", "анна получила письмо от своего нового знакомого, жителя большого города."],
        trap: { es: "Regla: El conocido es del sujeto «Анна», así que «свой» va en genitivo masculino («от своего»), y «habitante de una ciudad grande» va también en genitivo como aposición: «жителя большого города».\nAsí se ve: «Анна получила письмо от своего нового знакомого, жителя большого города.»", en: "Rule: The acquaintance belongs to the subject «Анна», so «свой» goes in the masculine genitive («от своего»), and \"a resident of a big city\" also goes in the genitive as an apposition: «жителя большого города».\nLike this: 'Анна получила письмо от своего нового знакомого, жителя большого города.'" } },
      { id: "t27", difficulty: "hard", category: "connector",
        prompt: { es: "Traduce: «Quiero que mi amigo entre en la universidad.»", en: "Translate: «I want my friend to enter the university.»" },
        answer: "Я хочу, чтобы мой друг поступил в университет.",
        accept: ["я хочу, чтобы мой друг поступил в университет", "я хочу, чтобы мой друг поступил в университет."],
        trap: { es: "Regla: Tras «хочу, чтобы» con otro sujeto («мой друг»), el verbo va en pasado: «чтобы мой друг поступил в университет».\nAsí se ve: «Я хочу, чтобы мой друг поступил в университет.»", en: "Rule: After «хочу, чтобы» with another subject («мой друг»), the verb goes in the past tense: «чтобы мой друг поступил в университет».\nLike this: 'Я хочу, чтобы мой друг поступил в университет.'" } },
      { id: "t28", difficulty: "hard", category: "poss",
        prompt: { es: "Ordena y escribe:", en: "Order and write:" },
        answer: "У моего младшего брата нет мобильного телефона.",
        accept: ["у моего младшего брата нет мобильного телефона", "у моего младшего брата нет мобильного телефона."],
        words: ["У", "моего", "младшего", "брата", "нет", "мобильного", "телефона"],
        trap: { es: "Regla: «No tener» se dice con «у» más genitivo del poseedor y «нет» más genitivo de lo que falta: «у моего младшего брата нет мобильного телефона».\nAsí se ve: «У моего младшего брата нет мобильного телефона.»", en: "Rule: To say that someone does not have something, use «у» plus the possessor in the genitive and «нет» plus what is missing in the genitive: «у моего младшего брата нет мобильного телефона».\nLike this: 'У моего младшего брата нет мобильного телефона.'" } },
      { id: "t29", difficulty: "hard", category: "poss",
        prompt: { es: "Traduce: «Mi amigo, que vino de Moscú, no tiene móvil.»", en: "Translate: «My friend, who came from Moscow, has no mobile.»" },
        answer: "У моего друга, который приехал из Москвы, нет мобильного телефона.",
        accept: ["у моего друга, который приехал из москвы, нет мобильного телефона", "у моего друга, который приехал из москвы, нет мобильного телефона."],
        trap: { es: "Regla: El poseedor lleva «у» más genitivo («у моего друга»), «который» es aquí sujeto y va en nominativo, «из» lleva genitivo («из Москвы») y «нет» también («нет мобильного телефона»).\nAsí se ve: «У моего друга, который приехал из Москвы, нет мобильного телефона.»", en: "Rule: The possessor takes «у» plus the genitive («у моего друга»), «который» is the subject here and stays in the nominative, «из» takes the genitive («из Москвы») and so does «нет» («нет мобильного телефона»).\nLike this: 'У моего друга, который приехал из Москвы, нет мобильного телефона.'" } },
      { id: "t30", difficulty: "hard", category: "connector",
        prompt: { es: "Traduce: «Para saber mucho, hay que estudiar mucho.»", en: "Translate: «To know much, one must study much.»" },
        answer: "Чтобы много знать, надо много учиться.",
        accept: ["чтобы много знать, надо много учиться", "чтобы много знать, надо много учиться."],
        trap: { es: "Regla: Para la necesidad, «чтобы» va con infinitivo y después «надо» o «нужно» con otro infinitivo: «чтобы много знать, надо много учиться».\nAsí se ve: «Чтобы много знать, надо много учиться.»", en: "Rule: For necessity, «чтобы» takes an infinitive and is followed by «надо» or «нужно» with another infinitive: «чтобы много знать, надо много учиться».\nLike this: 'Чтобы много знать, надо много учиться.'" } },
      { id: "t31", difficulty: "hard", category: "svoj",
        prompt: { es: "Corrige: «Анна получила письмо от её нового знакомого.»", en: "Fix: «Анна получила письмо от её нового знакомого.»" },
        answer: "Анна получила письмо от своего нового знакомого.",
        accept: ["анна получила письмо от своего нового знакомого", "анна получила письмо от своего нового знакомого."],
        trap: { es: "Regla: Lo poseído es del sujeto «Анна», así que en tercera persona toca «свой» y no «её»: «от своего нового знакомого».\nAsí se ve: «Анна получила письмо от своего нового знакомого.»", en: "Rule: What is possessed belongs to the subject «Анна», so the third person takes «свой», not «её»: «от своего нового знакомого».\nLike this: 'Анна получила письмо от своего нового знакомого.'" } },
      { id: "t32", difficulty: "hard", category: "connector",
        prompt: { es: "Traduce: «Vine a Nóvgorod para ver la ciudad.»", en: "Translate: «I came to Novgorod to see the city.»" },
        answer: "Я приехал в Новгород, чтобы посмотреть город.",
        accept: ["я приехал в новгород, чтобы посмотреть город", "я приехал в новгород, чтобы посмотреть город."],
        trap: { es: "Regla: En la finalidad con el mismo sujeto, tras «чтобы» el verbo va en infinitivo: «приехал, чтобы посмотреть город».\nAsí se ve: «Я приехал в Новгород, чтобы посмотреть город.»", en: "Rule: In a purpose clause with the same subject, the verb after «чтобы» goes in the infinitive: «приехал, чтобы посмотреть город».\nLike this: 'Я приехал в Новгород, чтобы посмотреть город.'" } },
      { id: "t33", difficulty: "hard", category: "connector",
        prompt: { es: "Ordena y escribe:", en: "Order and write:" },
        answer: "Я хочу, чтобы мой друг поступил в университет.",
        accept: ["я хочу, чтобы мой друг поступил в университет", "я хочу, чтобы мой друг поступил в университет."],
        words: ["Я", "хочу,", "чтобы", "мой", "друг", "поступил", "в", "университет"],
        trap: { es: "Regla: Tras «хочу, чтобы» con otro sujeto («мой друг»), el verbo va en pasado: «чтобы мой друг поступил в университет».\nAsí se ve: «Я хочу, чтобы мой друг поступил в университет.»", en: "Rule: After «хочу, чтобы» with another subject («мой друг»), the verb goes in the past tense: «чтобы мой друг поступил в университет».\nLike this: 'Я хочу, чтобы мой друг поступил в университет.'" } },
      { id: "t34", difficulty: "hard", category: "poss",
        prompt: { es: "Traduce: «Mi amigo, que vino de Moscú, no tiene móvil, y quiero que compre uno nuevo.»", en: "Translate: «My friend, who came from Moscow, has no mobile, and I want him to buy a new one.»" },
        answer: "У моего друга, который приехал из Москвы, нет мобильного телефона, и я хочу, чтобы он купил новый.",
        accept: ["у моего друга, который приехал из москвы, нет мобильного телефона, и я хочу, чтобы он купил новый", "у моего друга, который приехал из москвы, нет мобильного телефона, и я хочу, чтобы он купил новый."],
        trap: { es: "Regla: Para el amigo: «у» más genitivo y «нет» más genitivo («нет мобильного телефона»); para el deseo sobre otro sujeto: «хочу, чтобы он купил», con el verbo en pasado tras «чтобы».\nAsí se ve: «У моего друга, который приехал из Москвы, нет мобильного телефона, и я хочу, чтобы он купил новый.»", en: "Rule: For the friend: «у» plus the genitive and «нет» plus the genitive («нет мобильного телефона»); for the wish about another subject: «хочу, чтобы он купил», with the verb in the past after «чтобы».\nLike this: 'У моего друга, который приехал из Москвы, нет мобильного телефона, и я хочу, чтобы он купил новый.'" } },
      { id: "t35", difficulty: "hard", category: "kotoryj",
        prompt: { es: "Corrige: «Это друг, который не было на уроке.»", en: "Fix: «Это друг, который не было на уроке.»" },
        answer: "Это друг, которого не было на уроке.",
        accept: ["это друг, которого не было на уроке", "это друг, которого не было на уроке."],
        trap: { es: "Regla: La negación «не было» pide genitivo, así que «который» toma la forma masculina de genitivo: «друг, которого не было».\nAsí se ve: «Это друг, которого не было на уроке.»", en: "Rule: The negation «не было» requires the genitive case, so «который» takes its masculine genitive form: «друг, которого не было».\nLike this: 'Это друг, которого не было на уроке.'" } },
    ],
  },
};
