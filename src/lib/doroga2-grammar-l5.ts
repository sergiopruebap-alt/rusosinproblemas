import type { DorogaModule } from "./doroga1-grammar";

// ============================================================
//  FASE I · УРОК 5 (Дорога в Россию 2, базовый B1)
//  PDF: «Дорога в Россию 2» (базовый уровень), Урок 5 (págs. 150–179).
//  Речевые образцы (verbatim del libro):
//    «Антон танцевал на вечере с самой красивой девушкой.
//     Я работаю в поликлинике детским врачом.
//     Пушкин писал свои стихи гусиным пером.
//     Перед Малым театром стоит памятник Островскому.»
//  Грамматический материал del урока (verbatim del índice del libro):
//    • Творительный падеж (5) — основные значения (singular con pronombre
//      y adjetivo, declinación):
//      1) компания (с кем?): «Антон танцевал с самой красивой девушкой»;
//         verbos de interacción → с + Т. (говорить/гулять/советоваться/
//         встречаться/спорить/беседовать/знакомиться/мириться/договариваться
//         /ссориться/обсуждать со своим другом).
//      2) профессия / характеристика con БЫТЬ/СТАТЬ/РАБОТАТЬ кем? каким?:
//         «Я работаю детским врачом», «будет здоровым и сильным»,
//         «хочет быть самым сильным». Presente «есть» → nominativo;
//         pasado/futuro/стать → творительный.
//      3) определение con с + Т.: «девушка с длинной косой», «пирог с
//         капустой», «фильм со счастливым концом», «мороженое со свежей
//         клубникой» (atributo físico / composición / característica).
//      4) инструмент: «Пушкин писал стихи гусиным пером», «измерять
//         температуру градусником», «есть вилкой / палочками».
//      5) место: где? под / над / перед / за / между / рядом с + Т.:
//         «перед нашим домом бассейн», «за домом сад», «под домом гараж»,
//         «над домом солнце», «между домом и лесом дорога».
//      6) время: перед + Т. (antes de) vs после + Р. (después de):
//         «перед уроком / после урока», «перед Новым годом».
//      + superlativo: с самым / самой / самыми + Т. («с самой красивой
//         девушкой», «с самым современным компьютером»).
//    • Прямая / косвенная речь (продолжение, см. урок 2, 4): «сказал, что…»
//      con cambio de pronombres y personas (у вас → у нас).
//    • Сложноподчинённое предложение со словом «который» в творительном
//      падеже: «друг, с которым я говорил», «дом, за которым сад»
//      (declinado por su función: с кем? с которым — Т.5).
//  Тексты del урока: diálogo «Антон и его день» (con quién se encontraba),
//    «Каспаров и компьютер», «лыжница Чепалова», «Дом, о котором мечтает
//    Маша», «Анастасия Вавилова».
//  Es la QUINTA lección del Libro 2 (базовый B1): cierra el paradigma de
//  los SEIS casos del singular — nominativo (1), genitivo (2), dativo (3),
//  acusativo (4), предложный (6, Урок 1) y, ahora, ТВОРИТЕЛЬНЫЙ (5). El
//  hispanohablante topa con DOS choques: (a) el Т. hace el trabajo del
//  «con» español en TRES valores distintos — «con [alguien]» (с кем?),
//  «con [un instrumento]» (чем?) y «con [un atributo]» (определение с +
//  Т.) —; (b) el verbo «ser» (быть) rige nominativo en presente (se omite:
//  «Мой друг — врач») PERO творительный en pasado/futuro («был врачом»,
//  «будет врачом»), regla inexistente en español donde «era/fue/será»
//  siempre van con el atributo en su forma base.
// ============================================================

export const B2L5_MODULE: DorogaModule = {
  id: "b2-l5",
  book: 2,
  lesson: 5,
  fase: "I",
  urokTitleRu: "Антон танцевал с самой красивой девушкой. Я работаю детским врачом.",
  urokTitleEs: "Antón bailó con la chica más guapa. Trabajo como médico de niños.",
  skill: {
    es: "Dominar el ТВОРИТЕЛЬНЫЙ ПАДЕЖ (caso 5) en sus SIETE valores: 1) компания — «с кем? (Т.5)»: «Антон танцевал с самой красивой девушкой» + verbos de interacción con с + Т. (встречаться/знакомиться/советоваться/спорить/мириться/говорить/беседовать/обсуждать/договариваться/ссориться со своим другом); 2) профессия/характеристика — «быть/стать/работать кем? каким? (Т.5)»: «работаю детским врачом», «будет здоровым и сильным», «хочет быть самым сильным» (presente «есть» → nominativo; pasado/futuro/стать → творительный); 3) определение — «с + Т.5»: «девушка с длинной косой», «пирог с капустой», «фильм со счастливым концом» (atributo físico/composición/característica); 4) инструмент — «чем? (Т.5)»: «писал гусиным пером», «измерять градусником», «есть вилкой»; 5) место — «где? под/над/перед/за/между/рядом с + Т.5»: «перед домом бассейн», «за домом сад», «под домом гараж», «над домом солнце», «между домом и лесом»; 6) время — «перед + Т.5 (antes de) vs после + Р.2 (después de)»: «перед уроком / после урока»; + superlativo «с самым/самой + Т.».\nDeclinar «который» en творительный (с которым/с которой/с которыми) por su FUNCIÓN: «друг, с которым я говорил». Continuar la косвенная речь: «сказал, что…» con cambio de pronombres (у вас → у нас).\nTerminaciones del творительный: m/n adj -ым/-им, sust -ом/-ем; f adj -ой/-ей, sust -ой/-ей; pl adj -ыми/-ими, sust -ами/-ями.",
    en: "Master the INSTRUMENTAL CASE (case 5) in its SEVEN values: 1) company (с кем?); 2) profession/characterization (быть/стать/работать кем?); 3) definition (с + instr.); 4) instrument (чем?); 5) place (под/над/перед/за/между/рядом с + instr.); 6) time (перед + instr. vs после + gen.); + superlative (с самым + instr.).\nDecline «который» in the instrumental (с которым/с которой) by FUNCTION. Continue reported speech.\nInstrumental endings: m/n adj -ым/-им, noun -ом/-ем; f adj -ой/-ей, noun -ой/-ей; pl adj -ыми/-ими, noun -ами/-ями.",
  },
  requires: ["b2-l1", "b2-l2", "b2-l3", "b2-l4"], // casos 1-4, 6 ya adquiridos.

  // ---------- 1. SUB-TARJETAS DE GRAMÁTICA PURA ----------
  subCards: [
    // ---- 5.1 Творительный (5): declinación + компания (с кем?) ----
    {
      id: "b2l5-instr-company",
      title: {
        es: "Творительный (5) · declinación + компания: с кем? (с + Т.)",
        en: "Instrumental (5) · declension + company: с кем? (с + instr.)",
      },
      ruleStructured: {
        lead: {
          es: "El PRIMER valor del творительный падеж es la КОМПАНИЯ: «с кем? (Т.5)» con la preposición «с» (con). «Антон танцевал с самой красивой девушкой» (con la chica más guapa). Verbos de interacción: говорить/гулять/встречаться/советоваться/знакомиться/спорить/мириться/беседовать/обсуждать/договариваться/ссориться со своим другом. Terminaciones: m/n adj -ым/-им, sust -ом/-ем; f adj -ой/-ей, sust -ой/-ей; pl adj -ыми/-ими, sust -ами/-ями.",
          en: "The FIRST value of the instrumental case is COMPANY: «с кем? (instr.5)» with «с». Verbs of interaction: говорить/встречаться/советоваться/знакомиться со своим другом. Endings: m/n adj -ым/-им, noun -ом/-ем; f adj -ой/-ей, noun -ой/-ей; pl adj -ыми/-ими, noun -ами/-ями.",
        },
        points: [
          { tag: { es: "с кем? (Т.5)", en: "с кем? (instr.5)" }, text: { es: "«Антон танцевал с самой красивой девушкой», «занимается гимнастикой с опытным тренером». с + Т.", en: "«Антон танцевал с самой красивой девушкой». с + instr." } },
          { tag: { es: "verbos с + Т.", en: "verbs с + instr." }, text: { es: "говорить/гулять/советоваться/встречаться/спорить/беседовать/знакомиться/мириться/договариваться/ссориться/обсуждать со своим другом.", en: "говорить/встречаться/знакомиться со своим другом." } },
          { tag: { es: "m Т.", en: "m instr." }, text: { es: "adj -ым/-им (своим, опытным, старым, красивым), sust -ом/-ем (другом, тренером, братом, пером).", en: "adj -ым/-им, noun -ом/-ем." } },
          { tag: { es: "f Т.", en: "f instr." }, text: { es: "adj -ой/-ей (своей, любимой, красивой, опытной), sust -ой/-ей (девушкой, подругой, матерью, сестрой).", en: "adj -ой/-ей, noun -ой/-ey." } },
          { tag: { es: "n Т.", en: "n instr." }, text: { es: "adj -ым/-им (большим, новым), sust -ом/-ем (окном, морем, зданием).", en: "adj -ым/-im, noun -ом/-ем." } },
          { tag: { es: "pl Т.", en: "pl instr." }, text: { es: "adj -ыми/-ими (своими, старыми), sust -ами/-ями (друзьями, родителями, часами).", en: "adj -ыми/-ими, noun -ами/-ями." } },
          { tag: { es: "co → со", en: "co → со" }, text: { es: "«со» ante с+мн: «со своим другом», «со старым», «со мной», «со счастьем».", en: "«со» before с+cluster: «со своим другом»." } },
          { tag: { es: "pron Т.", en: "pron instr." }, text: { es: "со мной, с тобой, с ним, с ней, с нами, с вами, с ними.", en: "со мной, с тобой, с ним, с ней, с нами, с вами, с ними." } },
        ],
      },
      rule: {
        es: "El PRIMER valor del творительный падеж (caso 5) es la КОМПАНИЯ, construido con la preposición «с» (con). El título del урок lo condensa: «Антон танцевал на вечере с самой красивой девушкой» — «с самой красивой девушкой» es творительный porque responde «с кем?» (¿con quién?). Una familia amplia de verbos de interacción social rige «с + Т.»: «говорить / гулять / советоваться / встречаться / спорить / беседовать / знакомиться / мириться / договариваться / ссориться / обсуждать со своим другом» (hablar, pasear, aconsejarse, encontrarse, discutir, charlar, conocerse, reconciliarse, ponerse de acuerdo, pelearse, comentar CON un amigo). Los ejemplos del libro: «Эта спортсменка занимается художественной гимнастикой с опытным тренером» (con un entrenador experimentado), «граждане имеют возможность поговорить с российским президентом» (con el presidente), «Каспаров играл с самым современным компьютером» (con la computadora), «Чепалова проводит время со своим маленьким сыном» (con su hijo). Las terminaciones del творительный singular son: masculino/neutro — adjetivo -ым/-им (своим, опытным, старым, красивым, современным) y sustantivo -ом/-ем (другом, тренером, братом, пером, компьютером, учителем, месяцем); femenino — adjetivo -ой/-ей (своей, любимой, красивой, опытной, художественной) y sustantivo -ой/-ей (девушкой, подругой, матерью, сестрой, женой); plural — adjetivo -ыми/-ими (своими, старыми, опытными) y sustantivo -ами/-ями (друзьями, родителями, детьми, часами). La preposición «с» se vuelve «со» ante los grupos consonánticos con «с» o «з» y ante «мной»: «со своим другом», «со старым другом», «со мной / со счастьем / со смыслом». Los pronombres personales en творительный: со мной (conmigo), с тобой (contigo), с ним/с ней/с ним (con él/ella/ello), с нами/с вами/с ними (con nosotros/vosotros/ellos). La trampa del hispanohablante es triple: (1) usar el nominativo tras «с» («с друг» en vez de «с другом»), calco del español «con amigo» sin declinar; (2) confundir las terminaciones femeninas -ой/-ей con las masculinas -ом/-ем («с красивым девушкой» masculinizando la chica); (3) olvidar «со» ante «свой»: «с своим другом» en vez de «со своим другом».",
        en: "The FIRST value of the instrumental case (case 5) is COMPANY, built with the preposition «с». A large family of social-interaction verbs governs «с + instr.». Endings: m/n adj -ым/-им, noun -ом/-ем; f adj -ой/-ей, noun -ой/-ey; pl adj -ыми/-ими, noun -ами/-ями. «с» becomes «со» before с/з-clusters and «мной». Personal pronouns: со мной, с тобой, с ним/с ней, с нами/с вами/с ними. The trap: (1) nominative after «с»; (2) masculine endings on feminine nouns; (3) «с своим» instead of «со своим».",
      },
      why: {
        es: "El español usa «con» para la compañía sin declinar el sustantivo: «bailé con la chica más guapa», «hablé con mi amigo». El ruso marca la compañía en la TERMINACIÓN del sustantivo, no en la preposición: «с красивой девушкой» — «с» fija la relación (con) y «девушкой» (-ой) marca el caso. Es el mismo principio que los casos anteriores: la marca de función va en el sustantivo, y el adjetivo y el pronombre se pegan y se declinan con él.\n\nLo inevitable es la declinación completa del sintagma. «с самой красивой девушкой» lleva cuatro marcas de творительный: «самой» (-ой, superlativo f), «красивой» (-ой, adj f), «девушкой» (-ой, sust f). Y cada verbo de interacción arrastra su «с + Т.»: «познакомилась со своим будущим мужем» (conoció a su futuro marido), «спорил с преподавателем» (discutió con el profesor), «мирился с подругой» (se reconcilió con la amiga). La oposición «с» / «со» refleja la eufonía: «со» evita dos «с» seguidas («со своим» sonaría mejor que «с своим») y precede a «мной» por tradición («со мной»). Así, el Урок 5 abre el творительный por su valor más frecuente — la compañía «с кем?» — y prepara el terreno para los otros seis valores que comparten las mismas terminaciones.",
        en: "Spanish uses «con» for company without declining the noun. Russian marks the company in the noun ENDING, not the preposition: «с красивой девушкой». It is the same principle as the previous cases: the function mark goes in the noun, and the adjective and pronoun attach and decline with it.\n\nWhat is inevitable is the full declension of the phrase. «с самой красивой девушкой» carries four instrumental marks. And each interaction verb drags its «с + instr.». The «с»/«со» opposition reflects euphony.",
      },
      table: {
        caption: {
          es: "Творительный (5) · компания: с кем? (с + Т.) + terminaciones + pronombres",
          en: "Instrumental (5) · company: с кем? (с + instr.) + endings",
        },
        headers: [
          { es: "género", en: "gender" },
          { es: "adj Т.", en: "adj instr." },
          { es: "sust Т.", en: "noun instr." },
          { es: "ejemplo", en: "example" },
        ],
        rows: [
          { label: { es: "m", en: "m" }, cells: ["-ым/-им", "-ом/-ем", "со своим старым другом"] },
          { label: { es: "f", en: "f" }, cells: ["-ой/-ей", "-ой/-ей", "с самой красивой девушкой"] },
          { label: { es: "n", en: "n" }, cells: ["-ым/-им", "-ом/-ем", "с большим окном"] },
          { label: { es: "pl", en: "pl" }, cells: ["-ыми/-ими", "-ами/-ями", "со своими друзьями"] },
          { label: { es: "pron", en: "pron" }, cells: ["—", "—", "со мной, с тобой, с ним, с ней"] },
        ],
      },
      examples: [
        { ru: "Антон танцевал на вечере с самой красивой девушкой.", es: "Antón bailó en la fiesta con la chica más guapa.", en: "Anton danced at the party with the most beautiful girl." },
        { ru: "Спортсменка занимается гимнастикой с опытным тренером.", es: "La deportista practuta gimnasia con un entrenador experimentado.", en: "The athlete trains with an experienced coach." },
        { ru: "Чепалова проводит время со своим маленьким сыном.", es: "Chepálova pasa el tiempo con su hijo pequeño.", en: "Chepalova spends time with her little son." },
        { ru: "Каспаров играл с самым современным компьютером.", es: "Kaspárov jugó con la computadora más moderna.", en: "Kasparov played against the most modern computer." },
        { ru: "Она познакомилась со своим будущим мужем на тренировке.", es: "Conoció a su futuro marido en el entrenamiento.", en: "She met her future husband at the training." },
        { ru: "Граждане могут поговорить с российским президентом.", es: "Los ciudadanos pueden hablar con el presidente ruso.", en: "Citizens can talk with the Russian president." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa con «chica».", en: "Complete with 'girl'." },
          ru: "танцевал с самой красивой ___",
          options: ["девушкой", "девушка", "девушку", "девушке"],
          answer: "девушкой",
          explanation: { es: "Regla: La compañía va con «с» más instrumental («с кем?»); «девушка» es femenina y en instrumental acaba en -ой: «с самой красивой девушкой».\nAsí se ve: «танцевал с самой красивой девушкой.»", en: "Rule: Company goes with «с» plus the instrumental case («с кем?»); «девушка» is feminine and in the instrumental ends in -ой: «с самой красивой девушкой».\nLike this: 'танцевал с самой красивой девушкой.'" },
          trap: { es: "Ojo: «Девушку» sería acusativo, el caso del complemento directo; aquí la compañía va detrás de «с», que pide instrumental.", en: "Watch out: «Девушку» would be the accusative, the case of the direct object; here the company goes after «с», which requires the instrumental." },
        },
        {
          prompt: { es: "Completa con «esposo».", en: "Complete with 'husband'." },
          ru: "познакомилась со своим будущим ___",
          options: ["мужем", "муж", "мужа", "мужу"],
          answer: "мужем",
          explanation: { es: "Regla: La compañía va con «с» más instrumental; «муж» es masculino y tras -ж acaba en -ем: «со своим будущим мужем»; ante «св» la preposición se refuerza en «со».\nAsí se ve: «познакомилась со своим будущим мужем.»", en: "Rule: Company goes with «с» plus the instrumental; «муж» is masculine and after -ж ends in -ем: «со своим будущим мужем»; before «св» the preposition becomes «со».\nLike this: 'познакомилась со своим будущим мужем.'" },
          trap: { es: "Ojo: «Муж» sería nominativo, la forma del diccionario; detrás de «со» el sustantivo va en instrumental: «мужем».", en: "Watch out: «Муж» would be the nominative, the dictionary form; after «со» the noun goes in the instrumental: «мужем»." },
        },
        {
          prompt: { es: "Completa con el posesivo («su» propio).", en: "Complete with the possessive (one's own)." },
          ru: "Чепалова проводит время со ___ сыном.",
          options: ["своим", "свой", "своего", "своему"],
          answer: "своим",
          explanation: { es: "Regla: Lo que pertenece al sujeto de la frase se dice con «свой»; en instrumental masculino el posesivo es «своим»: «со своим сыном».\nAsí se ve: «Чепалова проводит время со своим сыном.»", en: "Rule: What belongs to the subject of the sentence is said with «свой»; in the masculine instrumental the possessive is «своим»: «со своим сыном».\nLike this: 'Чепалова проводит время со своим сыном.'" },
          trap: { es: "Ojo: «Свой» sería nominativo; detrás de «со» el posesivo se declina y va en instrumental: «своим».", en: "Watch out: «Свой» would be the nominative; after «со» the possessive declines and goes in the instrumental: «своим»." },
        },
      ],
    },

    // ---- 5.2 Творительный: быть/стать/работать кем? каким? (profesión + caracterización) ----
    {
      id: "b2l5-instr-profession-char",
      title: {
        es: "Творительный (5) · быть/стать/работать кем? каким? (profesión + caracterización)",
        en: "Instrumental (5) · быть/стать/работать кем? (profession + characterization)",
      },
      ruleStructured: {
        lead: {
          es: "El SEGUNDO valor del творительный es la ПРОФЕССИЯ y la ХАРАКТЕРИСТИКА con los verbos copulativos «быть / стать / становиться» y «работать». «Я работаю в поликлинике детским врачом» (como médico de niños), «будет здоровым и сильным», «хочет быть самым сильным». Regla clave: en PRESENTE «быть» se omite y el predicado va en NOMINATIVO («Мой друг — врач»); en PASADO/FUTURO o con «стать/становиться», el predicado va en ТВОРИТЕЛЬНЫЙ («был врачом», «будет врачом», «станет сильным»).",
          en: "The SECOND value of the instrumental is PROFESSION and CHARACTERIZATION with the copular verbs «быть / стать / становиться» and «работать». Key rule: in the PRESENT «быть» is omitted and the predicate is NOMINATIVE; in the PAST/FUTURE or with «стать/становиться», the predicate is INSTRUMENTAL.",
        },
        points: [
          { tag: { es: "работать кем? (Т.)", en: "работать кем? (instr.)" }, text: { es: "«Я работаю детским врачом», «она работает инженером». Profesión → Т.", en: "«работаю врачом». Profession → instr." } },
          { tag: { es: "быть/стать кем? (Т.)", en: "быть/стать кем? (instr.)" }, text: { es: "«будет врачом», «станет инженером», «был студентом». Pasado/futuro/стать → Т.", en: "«будет врачом», «станет инженером». Past/future/стать → instr." } },
          { tag: { es: "быть каким? (Т.)", en: "быть каким? (instr.)" }, text: { es: "«будет здоровым и сильным», «хочет быть самым сильным», «родился сильнодушной». Caracterización → Т.", en: "«будет сильным». Characterization → instr." } },
          { tag: { es: "presente → Nom.", en: "present → nom." }, text: { es: "«Мой друг — врач», «моя подруга — красивая». «Быть» omitido → nominativo.", en: "«Мой друг — врач». «Быть» omitted → nominative." } },
          { tag: { es: "pasado/futuro → Т.", en: "past/future → instr." }, text: { es: "«друг был врачом», «подруга будет красивой», «станет сильной». Pasado/futuro → Т.", en: "«был врачом», «будет красивой». Past/future → instr." } },
          { tag: { es: "m Т. profesión", en: "m instr. profession" }, text: { es: "врачом, инженером, учителем, студентом, писателем, художником (-ом/-ем).", en: "врачом, инженером, студентом." } },
          { tag: { es: "f Т. profesión", en: "f instr. profession" }, text: { es: "врачом (f = m), учительницей, артисткой, студенткой (-ой/-ей).", en: "учительницей, артисткой." } },
        ],
      },
      rule: {
        es: "El SEGUNDO valor del творительный падеж cubre la ПРОФЕССИЯ y la ХАРАКТЕРИСТИКА con los verbos copulativos «быть» (ser/estar), «стать» (llegar a ser), «становиться» (convertirse en) y el verbo «работать» (trabajar como). «работать кем? (Т.)»: «Я работаю в поликлинике детским врачом» (trabajo como médico de niños), «она работает инженером на заводе» (trabaja como ingeniera), «Каспаров работает шахматистом» (juega al ajedrez profesionalmente). «быть/стать кем? каким? (Т.)»: «будет врачом» (será médico), «станет инженером» (llegará a ser ingeniero), «был студентом» (era estudiante), «хочет быть самым сильным» (quiere ser el más fuerte), «будет здоровым и сильным» (estará sano y fuerte). La regla clave que diferencia al ruso del español es la del verbo «ser» en presente: cuando «быть» está en PRESENTE se OMITE y el predicado va en NOMINATIVO — «Мой друг — врач» (mi amigo es médico), «Моя подруга — самая красивая» (mi amiga es la más guapa), «Он — студент» (él es estudiante); pero cuando «быть» está en PASADO o FUTURO, o cuando aparece «стать/становиться», el predicado va obligatoriamente en ТВОРИТЕЛЬНЫЙ: «Мой друг был врачом» (mi amigo era médico), «будет врачом» (será médico), «станет врачом» (llegará a ser médico), «Моя подруга будет самой красивой» (mi amiga será la más guapa), «Каждый мальчик хочет быть сильным и смелым». Las terminaciones son las del творительный: m/n adj -ым/-им, sust -ом/-ем (врачом, инженером, студентом, сильным, смелым, здоровым, самым сильным); f adj -ой/-ей, sust -ой/-ей (учительницей, артисткой, студенткой, красивой, сильной, здоровой, самой красивой). La trampa del hispanohablante es triple: (1) poner el predicado en nominativo en pasado/futuro («был врач» en vez de «был врачом»), calco del español «era médico» donde «médico» no se declina; (2) olvidar que «работать кем?» rige творительный, no acusativo («работаю врач» en vez de «работаю врачом»); (3) mezclar las terminaciones de profesión femenina: algunas profesiones tienen forma femenina propia (учитель → учительница, артист → артистка, студент → студентка) mientras que otras usan la forma masculina también para mujeres (врачом, инженером, директором — «она врачом», no «врачицей»).",
        en: "The SECOND value of the instrumental case covers PROFESSION and CHARACTERIZATION with «быть», «стать», «становиться», and «работать». The key rule: in the PRESENT «быть» is OMITTED and the predicate is NOMINATIVE («Мой друг — врач»); but in the PAST/FUTURE or with «стать/становиться», the predicate is obligatorily INSTRUMENTAL («был врачом», «будет врачом», «станет сильным»). Endings: m/n adj -ым/-им, noun -ом/-ем; f adj -ой/-ей, noun -ой/-ey. The trap: (1) nominative predicate in past/future; (2) «работать врач» instead of «врачом»; (3) feminine profession forms (учительница, артистка, but врачом/инженером for both genders).",
      },
      why: {
        es: "El español usa el mismo atributo sin declinar para todos los tiempos de «ser»: «es médico», «era médico», «será médico» — «médico» no cambia. El ruso parte ese atributo en DOS casos según el tiempo: presente → nominativo («Мой друг — врач», «быть» omitido); pasado/futuro/стать → творительный («был врачом», «будет врачом»). Es la marca más visible del verbo «ser» ruso: el presente se expresa por AUSENCIA de verbo (el guión «—» sustituye a «es»), mientras que el pasado y el futuro requieren «был/будет» y arrastran el predicado al творительный.\n\nLo inevitable es la oposición tiempo→caso. Decir «es médico» es «— врач» (nominativo, sin verbo); decir «era médico» es «был врачом» (творительный, con verbo). La razón profunda es que el ruso trata la caracterización en presente como una IDENTIDAD pura (A = B, ambos nominativos), pero en pasado/futuro como una TRANSFORMACIÓN o estado resultativo (A llega a ser B, B en творительный como «instrumento» de la transformación). Por eso «стать» (llegar a ser) siempre rige творительный: «станет инженером» marca el tránsito hacia la profesión. Y «работать кем?» comparte la lógica del творительный: trabajar «como/en calidad de» médico es «работать врачом» (el médico es el «instrumento» del trabajo). La trampa opuesta del presente es olvidar omitir «быть»: «Мой друг есть врач» suena arcaico (solo se conserva «у меня есть» para posesión); en presente de caracterización, el guión «—» sustituye al verbo.",
        en: "Spanish uses the same undeclined attribute for all tenses of 'to be'. Russian splits that attribute in TWO cases by tense: present → nominative («быть» omitted); past/future/стать → instrumental.\n\nWhat is inevitable is the tense→case opposition. The deep reason is that Russian treats present characterization as pure IDENTITY (A = B, both nominative), but past/future as TRANSFORMATION or resultative state (A becomes B, B in the instrumental). And «работать кем?» shares the instrumental logic: to work 'as' a doctor is «работать врачом».",
      },
      table: {
        caption: {
          es: "Творительный · быть/стать/работать кем? каким? + oposición presente (Nom.) vs pasado/futuro (Т.)",
          en: "Instrumental · быть/стать/работать кем? + present (nom.) vs past/future (instr.)",
        },
        headers: [
          { es: "verbo/tiempo", en: "verb/tense" },
          { es: "caso del predicado", en: "predicate case" },
          { es: "terminación", en: "ending" },
          { es: "ejemplo", en: "example" },
        ],
        rows: [
          { label: { es: "быть (presente)", en: "быть (present)" }, cells: ["Nominativo (быть omitido)", "И. -ø", "Мой друг — врач."] },
          { label: { es: "был / будет", en: "был / будет" }, cells: ["Творительный (5)", "m -ом/-ем, f -ой/-ей", "был врачом, будет сильным"] },
          { label: { es: "стать / становиться", en: "стать / становиться" }, cells: ["Творительный (5)", "m -ым/-им, f -ой/-ей", "станет инженером, станет красивой"] },
          { label: { es: "работать", en: "работать" }, cells: ["Творительный (5)", "m -ом/-ем, f -ой/-ей", "работаю врачом, работает учительницей"] },
          { label: { es: "contraste", en: "contrast" }, cells: ["presente Nom. vs pasado Т.", "—", "— врач / был врачом"] },
        ],
      },
      examples: [
        { ru: "Я работаю в поликлинике детским врачом.", es: "Trabajo en la clínica como médico de niños.", en: "I work at the clinic as a children's doctor." },
        { ru: "Мой друг был врачом, а теперь работает инженером.", es: "Mi amigo era médico, y ahora trabaja como ingeniero.", en: "My friend was a doctor, and now works as an engineer." },
        { ru: "Ты будешь здоровым и сильным.", es: "Estarás sano y fuerte.", en: "You will be healthy and strong." },
        { ru: "Каждый мальчик хочет быть самым сильным и смелым.", es: "Cada niño quiere ser el más fuerte y valiente.", en: "Every boy wants to be the strongest and bravest." },
        { ru: "Моя подруга — студентка. Она будет артисткой.", es: "Mi amiga es estudiante. Será actriz.", en: "My friend is a student. She will be an actress." },
        { ru: "Антон стал известным писателем.", es: "Antón se hizo un escritor famoso.", en: "Anton became a famous writer." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa con «médico».", en: "Complete with 'doctor'." },
          ru: "работаю детским ___",
          options: ["врачом", "врач", "врача", "врачу"],
          answer: "врачом",
          explanation: { es: "Regla: «Работать» dice la profesión con instrumental («работать кем?»); «врач» es masculino y acaba en -ом: «работаю детским врачом».\nAsí se ve: «работаю детским врачом.»", en: "Rule: «Работать» names the profession with the instrumental case («работать кем?»); «врач» is masculine and ends in -ом: «работаю детским врачом».\nLike this: 'работаю детским врачом.'" },
          trap: { es: "Ojo: «Врач» sería nominativo, que solo se usa en presente con raya: «Мой друг — врач»; con «работаю» toca instrumental.", en: "Watch out: «Врач» would be the nominative, used only in the present with a dash: «Мой друг — врач»; with «работаю» the instrumental is needed." },
        },
        {
          prompt: { es: "Completa con «быть» en pasado.", en: "Complete with 'быть' in the past." },
          ru: "Друг ___ врачом.",
          options: ["был", "есть", "будет", "станет"],
          answer: "был",
          explanation: { es: "Regla: En pasado y futuro, «быть» y «стать» van con instrumental; en presente el verbo se omite y va nominativo: «друг был врачом», «друг — врач».\nAsí se ve: «Друг был врачом.»", en: "Rule: In the past and future, «быть» and «стать» go with the instrumental; in the present the verb is dropped and the nominative is used: «друг был врачом», «друг — врач».\nLike this: 'Друг был врачом.'" },
          trap: { es: "Ojo: «Есть» no se dice en presente para profesiones y rasgos: «Друг — врач», con raya y sin verbo; «будет» sería futuro.", en: "Watch out: «Есть» is not used in the present for professions and descriptions: «Друг — врач», with a dash and no verb; «будет» would be future." },
        },
        {
          prompt: { es: "Elige el adjetivo que concuerda.", en: "Pick the adjective that agrees." },
          ru: "подруга станет самой ___",
          options: ["красивой", "красивая", "красивую", "красивым"],
          answer: "красивой",
          explanation: { es: "Regla: «Стать» va con instrumental («стать кем? каким?»); «красивая» es femenina y en instrumental acaba en -ой: «подруга станет самой красивой».\nAsí se ve: «подруга станет самой красивой.»", en: "Rule: «Стать» takes the instrumental case («стать кем? каким?»); «красивая» is feminine and in the instrumental ends in -ой: «подруга станет самой красивой».\nLike this: 'подруга станет самой красивой.'" },
          trap: { es: "Ojo: «Красивая» sería nominativo, la forma del presente («подруга красивая»); detrás de «станет» toca instrumental: «красивой».", en: "Watch out: «Красивая» would be the nominative, the present form («подруга красивая»); after «станет» the instrumental is needed: «красивой»." },
        },
      ],
    },

    // ---- 5.3 Творительный: определение (с + Т.) + инструмент (чем?) ----
    {
      id: "b2l5-instr-definition-instrument",
      title: {
        es: "Творительный (5) · определение (с + Т.) + инструмент (чем?)",
        en: "Instrumental (5) · definition (с + instr.) + instrument (чем?)",
      },
      ruleStructured: {
        lead: {
          es: "Dos valores más del творительный. ОПРЕДЕЛЕНИЕ (atributo con с + Т.): «девушка с длинной косой» (con trenza larga), «пирог с капустой» (empanada de col), «фильм со счастливым концом» (con final feliz), «мороженое со свежей клубникой» (con fresas) — el Т. marca un atributo físico, una composición o una característica. ИНСТРУМЕНТ (чем?): «Пушкин писал стихи гусиным пером» (con pluma de ganso), «измерять температуру градусником» (con termómetro), «есть вилкой / палочками» (con tenedor/palillos) — el Т. sin preposición marca el medio o instrumento.",
          en: "Two more instrumental values. DEFINITION (attribute with с + instr.): «девушка с длинной косой». INSTRUMENT (чем?): «Пушкин писал стихи гусиным пером» — the instrumental without preposition marks the means or instrument.",
        },
        points: [
          { tag: { es: "определение физ.", en: "definition phys." }, text: { es: "«молодой человек с большой бородой, с мобильным телефоном, с большим портфелем». Atributo físico con с + Т.", en: "«с большой бородой». Physical attribute with с + instr." } },
          { tag: { es: "определение compos.", en: "definition comp." }, text: { es: "«пирог с капустой, бутерброд с красной икрой, с белой рыбой», «мороженое со свежей клубникой». Composición con с + Т.", en: "«пирог с капустой». Composition with с + instr." } },
          { tag: { es: "определение caract.", en: "definition char." }, text: { es: "«фильм со счастливым концом», «часы с кукушкой», «Дама с собачкой». Característica con с + Т.", en: "«фильм со счастливым концом». Characteristic with с + instr." } },
          { tag: { es: "чем? (инструмент)", en: "чем? (instrument)" }, text: { es: "«Пушкин писал стихи гусиным пером», «измерять температуру градусником», «красить кистью», «есть вилкой, палочками». Т. sin prep.", en: "«гусиным пером», «градусником». Instr. without prep." } },
          { tag: { es: "m/n Т. instrumento", en: "m/n instr. instrument" }, text: { es: "пером, градусником, кистью, ножом, карандашом (-ом/-ем).", en: "пером, градусником." } },
          { tag: { es: "f Т. instrumento", en: "f instr. instrument" }, text: { es: "вилкой, ложкой, расчёской, машиной (-ой/-ей).", en: "вилкой, ложкой." } },
          { tag: { es: "pl Т. instrumento", en: "pl instr. instrument" }, text: { es: "палочками, ножницами, руками (-ами/-ями).", en: "палочками, ножницами." } },
        ],
      },
      rule: {
        es: "Dos valores más del творительный падеж comparten las mismas terminaciones pero usan la preposición «с» de manera distinta. ОПРЕДЕЛЕНИЕ (atributo con «с + Т.»): el творительный acompaña a un sustantivo para precisar un atributo físico, una composición o una característica. Atributo físico: «молодой человек с большой бородой» (con barba grande), «с мобильным телефоном» (con móvil), «с большим портфелем» (con maletín), «девушка с длинной косой» (con trenza larga), «с красивой улыбкой» (con bonita sonrisa), «с большим букетом» (con ramo grande), «девочка с большим котёнком» (con gatito). Composición (de qué está hecho o qué contiene): «пирог с капустой» (empanada de col), «бутерброд с красной икрой, с белой рыбой» (sándwich con caviar rojo, con pescado blanco), «мороженое со свежей клубникой» (helado con fresas frescas). Característica: «фильм со счастливым концом» (película con final feliz), «часы с кукушкой» (reloj con cucú), «Дама с собачкой» (La dama del perrito, cuento de Chéjov), «номер с красивым видом на море» (habitación con vistas al mar). En todos estos casos, «с + Т.» equivale al «con» o «de» español que describe al sustantivo. ИНСТРУМЕНТ (con «чем?» en творительный SIN preposición): el творительный marca el MEDIO o INSTRUMENTO con que se realiza una acción. «Пушкин писал свои стихи гусиным пером» (Pushkin escribía sus poemas con pluma de ganso), «измерять температуру градусником» (medir la temperatura con termómetro), «красить кистью» (pintar con brocha), «есть вилкой / палочками» (comer con tenedor / con palillos), «резать ножом» (cortar con cuchillo), «писать карандашом / ручкой» (escribir con lápiz / con bolígrafo). Aquí NO hay preposición: el propio творительный marca el instrumento. Las terminaciones son las generales: m/n adj -ым/-им (гусиным), sust -ом/-ем (пером, градусником, ножом, карандашом, кистью — sustantivos en -жь, -шь, -чь, -щь sufren e→ё: нож→ножом, карандаш→карандашом, но кирпич→кирпичом); f adj -ой/-ey (красной, свежей), sust -ой/-ей (вилкой, ложкой, машиной, капустой, клубникой, икрой, улыбкой, косой); pl adj -ыми/-ими, sust -ами/-ями (палочками, ножницами, часами). La trampa del hispanohablante es triple: (1) en la definición con с+Т., usar el nominativo («девушка с косая» en vez de «с длинной косой»); (2) en el instrumento, añadir «с» («писал с пером» en vez de «писал гусиным пером» — el творительный va SIN preposición para el instrumento, con «с» para la compañía/definición); (3) confundir «с + Т.» (definición: «пирог с капустой») con el genitivo de composición («стакан воды» — sin preposición, Р.2).",
        en: "Two more instrumental values share the same endings but use «с» differently. DEFINITION (attribute with «с + instr.»): «девушка с длинной косой», «пирог с капустой», «фильм со счастливым концом» — physical attribute, composition, or characteristic. INSTRUMENT (with «чем?» in the instrumental WITHOUT preposition): «Пушкин писал стихи гусиным пером», «измерять градусником», «есть вилкой». Endings: m/n adj -ым/-им, noun -ом/-ем; f adj -ой/-ей, noun -ой/-ey; pl -ами/-ями. The trap: (1) nominative in the definition with с; (2) adding «с» to the instrument («писал с пером» instead of «гусиным пером»); (3) confusing «с + Т.» composition with genitive composition.",
      },
      why: {
        es: "El español usa «con» para TRES nociones que el ruso separa: «con [alguien]» (compañía, с+Т. del §5.1), «con [un instrumento]» (medio, Т. sin prep.) y «con [un atributo]» (definición, с+Т. sin verbo). Y usa «de» para la composición («tarta de col»). El ruso reparte: el instrumento va en творительный SIN preposición («писал пером»), mientras que la definición-atributo y la compañía van en творительный CON «с» («девушка с косой», «танцевал с девушкой»).\n\nLo inevitable es la oposición «Т. sin с» (instrumento) vs «с + Т.» (compañía/definición). «Пушкин писал стихи гусиным пером»: la pluma es el INSTRUMENTO, va en творительный desnudo (-ом). Pero «девушка с длинной косой»: la trenza es un ATRIBUTO de la chica, va con «с» (с + Т.). La frontera es clara: si el sustantivo es el MEDIO con que se hace la acción, творительный sin preposición; si es una CARACTERÍSTICA del sustantivo al que se refiere, с + Т. Así, «есть вилкой» (comer con tenedor, instrumento) vs «вилка с серебряной ручкой» (tenedor con mango de plata, atributo). Y la composición «пирог с капустой» usa с+Т. mientras que «стакан капусты» (vaso de col, Р.) indicaría contenido medible. El творительный del instrumento es el más «puro» del caso: de hecho el nombre del caso, «творительный», viene de «творить» (crear) — el instrumento con que se crea o se hace algo.",
        en: "Spanish uses «con» for THREE notions that Russian separates: 'with [someone]' (company, с+instr.), 'with [an instrument]' (means, instr. without prep.), and 'with [an attribute]' (definition, с+instr.). And 'de' for composition.\n\nWhat is inevitable is the opposition 'instr. without с' (instrument) vs 'с + instr.' (company/definition). The frontier is clear: if the noun is the MEANS of the action, bare instrumental; if it is a CHARACTERISTIC of the noun it modifies, с + instr.",
      },
      table: {
        caption: {
          es: "Творительный · определение (с + Т.: atributo/composición/característica) + инструмент (чем? Т. sin prep.)",
          en: "Instrumental · definition (с + instr.) + instrument (чем? instr. without prep.)",
        },
        headers: [
          { es: "valor", en: "value" },
          { es: "construcción", en: "construction" },
          { es: "terminación", en: "ending" },
          { es: "ejemplo", en: "example" },
        ],
        rows: [
          { label: { es: "def. atributo", en: "def. attribute" }, cells: ["с + Т. (físico)", "m/n -ом/-ем, f -ой/-ей", "девушка с длинной косой"] },
          { label: { es: "def. composición", en: "def. composition" }, cells: ["с + Т. (contenido)", "f -ой/-ей", "пирог с капустой"] },
          { label: { es: "def. caract.", en: "def. characteristic" }, cells: ["с + Т. (con + sust)", "m -ом/-ем", "фильм со счастливым концом"] },
          { label: { es: "instrumento", en: "instrument" }, cells: ["Т. sin prep. (чем?)", "m/n -ом/-ем, f -ой/-ей", "писал гусиным пером"] },
          { label: { es: "instrumento pl", en: "instrument pl" }, cells: ["Т. sin prep.", "pl -ами/-ями", "есть палочками, ножницами"] },
        ],
      },
      examples: [
        { ru: "Мне нравится девушка с длинной косой и красивой улыбкой.", es: "Me gusta la chica de trenza larga y bonita sonrisa.", en: "I like the girl with a long braid and a beautiful smile." },
        { ru: "Пушкин писал свои стихи гусиным пером.", es: "Pushkin escribía sus poemas con pluma de ganso.", en: "Pushkin wrote his poems with a goose quill." },
        { ru: "Это пирог с капустой и бутерброд с красной икрой.", es: "Es una empanada de col y un sándwich con caviar rojo.", en: "This is a cabbage pie and a sandwich with red caviar." },
        { ru: "Мне нравятся фильмы со счастливым концом.", es: "Me gustan las películas con final feliz.", en: "I like films with a happy ending." },
        { ru: "Врач измеряет температуру градусником.", es: "El médico mide la temperatura con un termómetro.", en: "The doctor measures the temperature with a thermometer." },
        { ru: "Я люблю есть палочками, а не вилкой.", es: "Me gusta comer con palillos, y no con tenedor.", en: "I like to eat with chopsticks, not with a fork." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa con «trenza».", en: "Complete with 'braid'." },
          ru: "девушка с длинной ___",
          options: ["косой", "коса", "косу", "косе"],
          answer: "косой",
          explanation: { es: "Regla: El rasgo físico se dice con «с» más instrumental; «коса» es femenina y acaba en -ой: «девушка с длинной косой».\nAsí se ve: «девушка с длинной косой.»", en: "Rule: A physical feature is said with «с» plus the instrumental; «коса» is feminine and ends in -ой: «девушка с длинной косой».\nLike this: 'девушка с длинной косой.'" },
          trap: { es: "Ojo: «Коса» sería nominativo; para describir a la chica, el rasgo va detrás de «с» en instrumental: «косой».", en: "Watch out: «Коса» would be the nominative; to describe the girl, the feature goes after «с» in the instrumental: «косой»." },
        },
        {
          prompt: { es: "Completa con «pluma».", en: "Complete with 'quill'." },
          ru: "писал стихи гусиным ___",
          options: ["пером", "перо", "перу", "пере"],
          answer: "пером",
          explanation: { es: "Regla: El instrumento con que se hace algo («чем?») va en instrumental sin preposición; «перо» es neutro y acaba en -ом: «писал гусиным пером».\nAsí se ve: «писал стихи гусиным пером.»", en: "Rule: The tool something is done with («чем?») goes in the instrumental without a preposition; «перо» is neuter and ends in -ом: «писал гусиным пером».\nLike this: 'писал стихи гусиным пером.'" },
          trap: { es: "Ojo: Con el instrumento no se usa «с»: «писал гусиным пером», no «с пером»; «с» es para compañía, rasgos y composición.", en: "Watch out: «С» is not used with the tool: «писал гусиным пером», not «с пером»; «с» is for company, features and composition." },
        },
        {
          prompt: { es: "Completa con «col».", en: "Complete with 'cabbage'." },
          ru: "пирог с ___",
          options: ["капустой", "капуста", "капусту", "капусте"],
          answer: "капустой",
          explanation: { es: "Regla: Lo que algo lleva dentro se dice con «с» más instrumental; «капуста» es femenina («с капустой») y ante «св» la preposición se refuerza en «со» («со свежей клубникой»).\nAsí se ve: «пирог с капустой.»", en: "Rule: What something has inside is said with «с» plus the instrumental; «капуста» is feminine («с капустой») and before «св» the preposition becomes «со» («со свежей клубникой»).\nLike this: 'пирог с капустой.'" },
          trap: { es: "Ojo: «Капуста» sería nominativo; detrás de «с» el ingrediente va en instrumental: «капустой».", en: "Watch out: «Капуста» would be the nominative; after «с» the ingredient goes in the instrumental: «капустой»." },
        },
      ],
    },

    // ---- 5.4 Творительный: место (где? под/над/перед/за/между/рядом с + Т.) ----
    {
      id: "b2l5-instr-place",
      title: {
        es: "Творительный (5) · место: где? под / над / перед / за / между / рядом с + Т.",
        en: "Instrumental (5) · place: where? под/над/перед/за/между/рядом с + instr.",
      },
      ruleStructured: {
        lead: {
          es: "El QUINTO valor del творительный es el LUGAR, construido con las preposiciones espaciales «под / над / перед / за / между / рядом с + Т.5». «перед нашим домом бассейн» (delante de la casa), «за домом сад» (detrás), «под домом гараж» (debajo), «над домом солнце» (encima), «между домом и лесом дорога» (entre), «рядом с домом парк» (al lado). Todas rigen творительный (excepto «рядом с» que es compuesta).",
          en: "The FIFTH value of the instrumental is PLACE, built with the spatial prepositions «под/над/перед/за/между/рядом с + instr.5».",
        },
        points: [
          { tag: { es: "перед + Т.", en: "перед + instr." }, text: { es: "delante de: «перед нашим домом бассейн», «перед Малым театром памятник».", en: "in front of: «перед домом»." } },
          { tag: { es: "за + Т.", en: "за + instr." }, text: { es: "detrás de: «за домом фруктовый сад», «за нашим новым домом лес».", en: "behind: «за домом»." } },
          { tag: { es: "под + Т.", en: "под + instr." }, text: { es: "debajo de: «под нашим домом гараж», «под столом кошка».", en: "under: «под домом»." } },
          { tag: { es: "над + Т.", en: "над + instr." }, text: { es: "encima de: «над домом всегда светило солнце», «над столом лампа».", en: "above: «над домом»." } },
          { tag: { es: "между + Т. + Т.", en: "между + instr. + instr." }, text: { es: "entre (dos): «между домом и лесом дорога». «между» rige Т. en ambos.", en: "between: «между домом и лесом»." } },
          { tag: { es: "рядом с + Т.", en: "рядом с + instr." }, text: { es: "al lado de: «рядом с домом парк». Compuesta: «рядом» + с + Т.", en: "next to: «рядом с домом»." } },
          { tag: { es: "m/n Т.", en: "m/n instr." }, text: { es: "adj -ым/-им (нашим, новым, Малым), sust -ом/-ем (домом, театром, столом, лесом).", en: "adj -ым/-им, noun -ом/-ем." } },
          { tag: { es: "f Т.", en: "f instr." }, text: { es: "adj -ой/-ей (новой, красивой), sust -ой/-ей (машиной, школой, рекой).", en: "adj -ой/-ey, noun -ой/-ey." } },
        ],
      },
      rule: {
        es: "El QUINTO valor del творительный падеж es el LUGAR, construido con una familia de SEIS preposiciones espaciales que rigen творительный: «перед» (delante de), «за» (detrás de), «под» (debajo de), «над» (encima de), «между» (entre, con dos sustantivos en Т.), y «рядом с» (al lado de, preposición compuesta «рядом» + «с» + Т.). El texto del libro «Дом, о котором мечтает Маша» ilustra las seis posiciones: «Мама хочет, чтобы перед нашим новым домом был большой бассейн» (delante de la casa), «Бабушка мечтает, чтобы за нашим домом был фруктовый сад» (detrás de la casa), «Дедушка хочет, чтобы за нашим новым домом был лес» (detrás), «Папа мечтает, чтобы под нашим домом был гараж» (debajo de la casa), «между домом и лесом шла дорога» (entre la casa y el bosque), «А я хочу, чтобы над нашим домом всегда светило солнце» (encima de la casa). Y en la ciudad: «Перед Малым театром стоит памятник Островскому» (delante del Pequeño Teatro). Las terminaciones del творительный tras estas preposiciones son: m/n adjetivo -ым/-им (нашим, новым, Малым, большим) y sustantivo -ом/-ем (домом, театром, столом, лесом, гаражом, бассейном); f adjetivo -ой/-ей (новой, красивой, нашей) y sustantivo -ой/-ей (машиной, школой, рекой, землёй). Con «между», AMBOS sustantivos van en творительный: «между домом (Т.) и лесом (Т.)». La trampa del hispanohablante es triple: (1) usar el acusativo tras estas preposiciones («за дом» en vez de «за домом»), calco del español «detrás de la casa» sin declinar; (2) confundir estas preposiciones con «в/на + П.6» de Урок 1, que marcan LUGAR DE ESTANCIA (¿dónde estás? — «в доме»), mientras que «под/над/перед/за + Т.» marcan POSICIÓN RELATIVA a un objeto (¿dónde está X respecto a Y? — «перед домом»); (3) olvidar que «рядом с» es compuesta y dejar el sustantivo sin творительный («рядом с дом» en vez de «рядом с домом»). La oposición clave con Урок 1: «в доме» (П., dentro de la casa) vs «перед домом» (Т., delante de la casa) vs «за домом» (Т., detrás) — el caso depende de la preposición.",
        en: "The FIFTH value of the instrumental case is PLACE, built with a family of SIX spatial prepositions that govern the instrumental: перед (in front of), за (behind), под (under), над (above), между (between, with two nouns in instr.), and рядом с (next to, compound). Endings: m/n adj -ым/-им, noun -ом/-ем; f adj -ой/-ей, noun -ой/-ey. With «между», BOTH nouns are instrumental. The trap: (1) accusative after these prepositions; (2) confusing them with «в/на + prep.» of Lesson 1 (stay vs relative position); (3) leaving the noun undeclined after «рядом с».",
      },
      why: {
        es: "El español usa «delante/detrás/debajo/encima de» + sustantivo sin declinar: «delante de la casa», «detrás del bosque». El ruso marca la POSICIÓN RELATIVA en la terminación del sustantivo, con una preposición que fija el eje espacial: «перед домом» (delante, перед + Т.), «за домом» (detrás, за + Т.), «под домом» (debajo, под + Т.), «над домом» (encima, над + Т.).\n\nLo inevitable es el Т. tras estas seis preposiciones. Cada preposición codifica un eje — перед = frontal, за = posterior, под = inferior, над = superior, между = intermedio, рядом = adyacente — y todas arrastran al sustantivo al творительный. La diferencia con «в/на + П.6» de Урок 1 es estructural: «в доме» responde «где?» (¿dónde estás?, estancia DENTRO) y rige preposicional; «перед домом» responde «где?» pero marca posición RELATIVA a un objeto de referencia, y rige творительный. Así, el Урок 5 completa el mapa espacial del singular: «в/на + П.» (dentro/sobre, estancia), «под/над/перед/за/между/рядом с + Т.» (posición relativa), «по + Д.» (movimiento extendido, Урок 4). Tres casos, tres relaciones con el espacio. Y «между + Т. + Т.» duplica la marca: «между домом и лесом» lleva ambos sustantivos en творительный porque la preposición «entre» relaciona dos entidades simétricas.",
        en: "Spanish uses 'in front of / behind / under / above' + undeclined noun. Russian marks the RELATIVE POSITION in the noun ending, with a preposition that fixes the spatial axis.\n\nWhat is inevitable is the instrumental after these six prepositions. The difference with «в/на + prep.» of Lesson 1 is structural: «в доме» answers 'where are you?' (stay INSIDE) and governs the prepositional; «перед домом» marks RELATIVE position to a reference object and governs the instrumental. Lesson 5 completes the spatial map: «в/на + prep.» (inside/on, stay), «под/над/перед/за/между/рядом с + instr.» (relative position), «по + dat.» (extended motion).",
      },
      table: {
        caption: {
          es: "Творительный · место: под/над/перед/за/между/рядом с + Т.5 (posición relativa)",
          en: "Instrumental · place: под/над/перед/за/между/рядом с + instr.5",
        },
        headers: [
          { es: "preposición", en: "preposition" },
          { es: "sentido", en: "meaning" },
          { es: "caso", en: "case" },
          { es: "ejemplo", en: "example" },
        ],
        rows: [
          { label: { es: "перед", en: "перед" }, cells: ["delante de", "перед + Т.5", "перед нашим домом бассейн"] },
          { label: { es: "за", en: "за" }, cells: ["detrás de", "за + Т.5", "за домом фруктовый сад"] },
          { label: { es: "под", en: "под" }, cells: ["debajo de", "под + Т.5", "под домом гараж"] },
          { label: { es: "над", en: "над" }, cells: ["encima de", "над + Т.5", "над домом солнце"] },
          { label: { es: "между", en: "между" }, cells: ["entre (dos)", "между + Т. + Т.", "между домом и лесом дорога"] },
          { label: { es: "рядом с", en: "рядом с" }, cells: ["al lado de", "рядом + с + Т.5", "рядом с домом парк"] },
        ],
      },
      examples: [
        { ru: "Перед Малым театром стоит памятник Островскому.", es: "Delante del Pequeño Teatro hay un monumento a Ostrovski.", en: "In front of the Maly Theatre stands a monument to Ostrovsky." },
        { ru: "За нашим домом был фруктовый сад, в котором росли яблоки.", es: "Detrás de nuestra casa había un huerto donde crecían manzanas.", en: "Behind our house was an orchard where apples grew." },
        { ru: "Папа хочет, чтобы под домом был гараж.", es: "Papá quiere que debajo de la casa haya un garaje.", en: "Dad wants there to be a garage under the house." },
        { ru: "Над нашим домом всегда светило солнце.", es: "Sobre nuestra casa siempre brillaba el sol.", en: "The sun always shone above our house." },
        { ru: "Между домом и лесом шла дорога.", es: "Entre la casa y el bosque iba un camino.", en: "Between the house and the forest ran a road." },
        { ru: "Рядом с домом находится небольшой парк.", es: "Junto a la casa hay un parque pequeño.", en: "Next to the house there is a small park." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa con «casa».", en: "Complete with 'house'." },
          ru: "за ___ фруктовый сад.",
          options: ["домом", "дом", "дому", "доме"],
          answer: "домом",
          explanation: { es: "Regla: «За» (detrás de) dice dónde está algo y va con instrumental; «дом» es masculino y acaba en -ом: «за домом фруктовый сад».\nAsí se ve: «за домом фруктовый сад.»", en: "Rule: «За» (behind) says where something is and goes with the instrumental; «дом» is masculine and ends in -ом: «за домом фруктовый сад».\nLike this: 'за домом фруктовый сад.'" },
          trap: { es: "Ojo: «Доме» sería preposicional, la forma que va detrás de «в» y «на»; «за» y «над» piden instrumental: «домом».", en: "Watch out: «Доме» would be the prepositional, the form used after «в» and «на»; «за» and «над» require the instrumental: «домом»." },
        },
        {
          prompt: { es: "Completa con «casa».", en: "Complete with 'house'." },
          ru: "над ___ светило солнце.",
          options: ["домом", "дом", "доме", "дому"],
          answer: "домом",
          explanation: { es: "Regla: «Над» (encima de) dice dónde está algo y va con instrumental; «дом» es masculino: «над домом светило солнце».\nAsí se ve: «над домом светило солнце.»", en: "Rule: «Над» (above) says where something is and goes with the instrumental; «дом» is masculine: «над домом светило солнце».\nLike this: 'над домом светило солнце.'" },
          trap: { es: "Ojo: «Доме» sería preposicional, la forma que va detrás de «в» y «на»; «за» y «над» piden instrumental: «домом».", en: "Watch out: «Доме» would be the prepositional, the form used after «в» and «на»; «за» and «над» require the instrumental: «домом»." },
        },
        {
          prompt: { es: "Completa con «casa».", en: "Complete with 'house'." },
          ru: "между ___ и лесом дорога.",
          options: ["домом", "дом", "дому", "доме"],
          answer: "домом",
          explanation: { es: "Regla: «Между» pone en instrumental los dos sustantivos que une: «между домом и лесом дорога».\nAsí se ve: «между домом и лесом дорога.»", en: "Rule: «Между» puts both nouns it connects in the instrumental: «между домом и лесом дорога».\nLike this: 'между домом и лесом дорога.'" },
          trap: { es: "Ojo: «Дом» sería nominativo; con «между» los dos lados van en instrumental: «домом» y «лесом».", en: "Watch out: «Дом» would be the nominative; with «между» both sides go in the instrumental: «домом» and «лесом»." },
        },
      ],
    },

    // ---- 5.5 Творительный: tiempo (перед + Т. vs после + Р.) + superlativo (с самым + Т.) ----
    {
      id: "b2l5-instr-time-superlative",
      title: {
        es: "Творительный (5) · tiempo: перед + Т. (antes) vs после + Р. (después) + superlativo с самым + Т.",
        en: "Instrumental (5) · time: перед + instr. vs после + gen. + superlative с самым + instr.",
      },
      ruleStructured: {
        lead: {
          es: "El SEXTO valor del творительный es el TIEMPO con «перед + Т.5» (antes de): «перед уроком» (antes de la clase), «перед Новым годом» (antes de Año Nuevo), «перед едой» (antes de comer). Contraste con «после + Р.2» (después de): «после урока», «после еды». Y el SUPERLATIVO con «с самым / самой / самыми + Т.»: «с самой красивой девушкой» (con la más guapa), «с самым сильным» (con el más fuerte), «с самым современным компьютером» (con la más moderna).",
          en: "The SIXTH value of the instrumental is TIME with «перед + instr.» (before). Contrast with «после + gen.» (after). And the SUPERLATIVE with «с самым/самой + instr.».",
        },
        points: [
          { tag: { es: "перед + Т. (antes)", en: "перед + instr. (before)" }, text: { es: "«перед уроком, перед экзаменом, перед поездкой, перед едой, перед Новым годом». antes de + Т.", en: "«перед уроком». before + instr." } },
          { tag: { es: "после + Р. (después)", en: "после + gen. (after)" }, text: { es: "«после урока, после экзамена, после поездки, после еды». después de + Р.2 (Урок 3).", en: "«после урока». after + gen." } },
          { tag: { es: "contraste перед/после", en: "contrast перед/после" }, text: { es: "перед + Т.5 (antes) vs после + Р.2 (después): «перед уроком / после урока».", en: "перед + instr. vs после + gen.: «перед уроком / после урока»." } },
          { tag: { es: "superlativo m", en: "superlative m" }, text: { es: "«с самым сильным, с самым современным компьютером». самый + Т. m.", en: "«с самым сильным». самый + instr. m." } },
          { tag: { es: "superlativo f", en: "superlative f" }, text: { es: "«с самой красивой девушкой». самая → самой + Т. f.", en: "«с самой красивой». самая → самой + instr. f." } },
          { tag: { es: "superlativo pl", en: "superlative pl" }, text: { es: "«с самыми интересными людьми». самые → самыми + Т. pl.", en: "«с самыми». самые → самыми + instr. pl." } },
          { tag: { es: "быть самым + Т.", en: "быть самым + instr." }, text: { es: "«хочет быть самым сильным», «будет самой красивой». ser el más → Т.", en: "«быть самым сильным». to be the most → instr." } },
        ],
      },
      rule: {
        es: "El SEXTO valor del творительный падеж se manifiesta en DOS construcciones. PRIMERO, el TIEMPO con la preposición «перед + Т.5» que significa «antes de»: «перед уроком» (antes de la clase), «перед экзаменом» (antes del examen), «перед поездкой» (antes del viaje), «перед едой» (antes de comer), «перед Новым годом дети украшают ёлку» (antes de Año Nuevo los niños adornan el árbol), «перед спектаклем» (antes de la función). El contraste sistemático del libro es con «после + Р.2» (después de, Урок 3): «перед уроком / после урока», «перед экзаменом / после экзамена», «перед поездкой / после поездки», «перед едой / после еды». La oposición перед + Т. (antes) vs после + Р. (después) refleja una división del trabajo entre los casos: перед rige творительный (caso 5), после rige genitivo (caso 2). SEGUNDO, el SUPERLATIVO construido con «самый / самая / самое / самые» (el más) declinado en творительный cuando va con «с + Т.» o con «быть»: «Антон танцевал с самой красивой девушкой» (con la chica MÁS guapa), «Каспаров играл с самым современным компьютером» (con la computadora MÁS moderna), «Чепалова проводит время со своим маленьким сыном» (sin superlativo, pero «с самым маленьким» sería posible), «Каждый мальчик хочет быть самым сильным и смелым» (ser el MÁS fuerte y valiente), «Моя подруга будет самой красивой» (será la MÁS guapa). Las formas del superlativo en творительный son: m/n «самым» (с самым сильным, с самым современным), f «самой» (с самой красивой, будет самой красивой), pl «самыми» (с самыми интересными). La trampa del hispanohablante es triple: (1) usar el acusativo tras «перед» («перед урок» en vez de «перед уроком»); (2) confundir перед + Т. con после + Р. («перед урока» o «после уроком» mezclando los casos); (3) en el superlativo, dejar «самый» en nominativo («с самый красивой» en vez de «с самой красивой») o no declinarlo («с самая красивая»).",
        en: "The SIXTH value of the instrumental case appears in TWO constructions. FIRST, TIME with «перед + instr.5» meaning 'before': «перед уроком». The systematic contrast is with «после + gen.2» (after): «перед уроком / после урока». SECOND, the SUPERLATIVE with «самый/самая» declined in the instrumental: «с самой красивой девушкой», «с самым современным компьютером», «быть самым сильным». Superlative forms: m/n «самым», f «самой», pl «самыми». The trap: (1) accusative after «перед»; (2) confusing перед+instr. with после+gen.; (3) leaving «самый» in the nominative.",
      },
      why: {
        es: "El español usa «antes de» y «después de» con el sustantivo sin declinar: «antes de la clase», «después de la clase». El ruso parte el «antes/después» en dos preposiciones con dos casos distintos: «перед + Т.» (antes, caso 5) y «после + Р.» (después, caso 2). La asignación no es arbitraria: «после» rige genitivo porque hereda la lógica de «después de = posterior en el tiempo a», que el ruso trata como una relación de pertenencia temporal (el genitivo de Урок 3 ya cubría el tiempo: «после урока» como «в конце урока»). «перед» rige творительный porque «antes de = delante en el tiempo», y «перед» es la misma preposición que significa «delante de» en el espacio (§5.4: «перед домом»), así que conserva el творительный tanto en espacio como en tiempo.\n\nLo inevitable es la dupla перед+Т. / после+Р. Y el superlativo «с самым/самой + Т.» muestra que «самый» es un adjetivo pleno que se declina con el sustantivo: «с самой красивой девушкой» lleva tres marcas de творительный femenino (самой -ой, красивой -ой, девушкой -ой) — el superlativo no exime de la declinación, al contrario la multiplica. Así, «Антон танцевал с самой красивой девушкой» condensa el Урок 5: compañía (с+Т.) + superlativo (самой) + adjetivo (красивой) + sustantivo (девушкой), todo en творительный. Y «хочет быть самым сильным» combina el ser en infinitivo (быть + Т.) con el superlativo (самым), cerrando el círculo de la caracterización superlativa.",
        en: "Spanish uses 'before' and 'after' with the undeclined noun. Russian splits 'before/after' in two prepositions with two cases: «перед + instr.» (before, case 5) and «после + gen.» (after, case 2). «перед» governs the instrumental because it is the same preposition meaning 'in front of' in space, so it keeps the instrumental in both space and time.\n\nWhat is inevitable is the pair перед+instr. / после+gen. And the superlative «с самым + instr.» shows that «самый» is a full adjective that declines with the noun: «с самой красивой девушкой» carries four instrumental marks.",
      },
      table: {
        caption: {
          es: "Творительный · tiempo (перед + Т. vs после + Р.) + superlativo (с самым/самой/самыми + Т.)",
          en: "Instrumental · time (перед + instr. vs после + gen.) + superlative (с самым + instr.)",
        },
        headers: [
          { es: "uso", en: "use" },
          { es: "construcción", en: "construction" },
          { es: "caso", en: "case" },
          { es: "ejemplo", en: "example" },
        ],
        rows: [
          { label: { es: "antes de", en: "before" }, cells: ["перед + Т.5", "m/n -ом/-ем, f -ой/-ей", "перед уроком, перед Новым годом"] },
          { label: { es: "después de", en: "after" }, cells: ["после + Р.2", "Р. -а/-я", "после урока, после еды"] },
          { label: { es: "superl. m", en: "superl. m" }, cells: ["с самым + Т. m", "m -ым/-им", "с самым сильным"] },
          { label: { es: "superl. f", en: "superl. f" }, cells: ["с самой + Т. f", "f -ой/-ей", "с самой красивой девушкой"] },
          { label: { es: "superl. pl", en: "superl. pl" }, cells: ["с самыми + Т. pl", "pl -ыми/-ими", "с самыми интересными"] },
          { label: { es: "ser el más", en: "to be the most" }, cells: ["быть самым/самой + Т.", "Т.", "хочет быть самым сильным"] },
        ],
      },
      examples: [
        { ru: "Перед Новым годом дети украшают ёлку.", es: "Antes de Año Nuevo los niños adornan el árbol.", en: "Before New Year the children decorate the tree." },
        { ru: "Мойте руки перед едой, а после еды вымойте посуду.", es: "Lavaos las manos antes de comer, y después de comer lavad los platos.", en: "Wash your hands before eating, and after eating wash the dishes." },
        { ru: "Перед экзаменом преподаватель посоветовал нам повторить грамматику.", es: "Antes del examen el profesor nos aconsejó repasar la gramática.", en: "Before the exam the teacher advised us to review the grammar." },
        { ru: "Антон танцевал с самой красивой девушкой на вечере.", es: "Antón bailó con la chica más guapa de la fiesta.", en: "Anton danced with the most beautiful girl at the party." },
        { ru: "Каспаров играл с самым современным компьютером.", es: "Kaspárov jugó contra la computadora más moderna.", en: "Kasparov played against the most modern computer." },
        { ru: "Каждый мальчик хочет быть самым сильным и смелым.", es: "Cada niño quiere ser el más fuerte y valiente.", en: "Every boy wants to be the strongest and bravest." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa con «examen».", en: "Complete with 'exam'." },
          ru: "перед ___ повторить.",
          options: ["экзаменом", "экзамен", "экзамена", "экзамене"],
          answer: "экзаменом",
          explanation: { es: "Regla: «Перед» (antes de) va con instrumental también en el tiempo: «перед экзаменом», «перед Новым годом».\nAsí se ve: «перед экзаменом повторить.»", en: "Rule: «Перед» (before) takes the instrumental for time as well: «перед экзаменом», «перед Новым годом».\nLike this: 'перед экзаменом повторить.'" },
          trap: { es: "Ojo: «Экзамена» sería genitivo, la forma que pide «после» (después de); «перед» (antes de) lleva instrumental: «экзаменом».", en: "Watch out: «Экзамена» would be the genitive, the form «после» (after) takes; «перед» (before) takes the instrumental: «экзаменом»." },
        },
        {
          prompt: { es: "Completa con «lección».", en: "Complete with 'lesson'." },
          ru: "после ___ отдыхать.",
          options: ["урока", "урок", "уроку", "уроке"],
          answer: "урока",
          explanation: { es: "Regla: «После» (después de) va con genitivo; «урок» es masculino y en genitivo acaba en -а: «после урока».\nAsí se ve: «после урока отдыхать.»", en: "Rule: «После» (after) goes with the genitive; «урок» is masculine and ends in -а in the genitive: «после урока».\nLike this: 'после урока отдыхать.'" },
          trap: { es: "Ojo: «Уроком» sería instrumental, la forma que pide «перед» (antes de); «после» lleva genitivo: «урока».", en: "Watch out: «Уроком» would be the instrumental, the form «перед» (before) takes; «после» takes the genitive: «урока»." },
        },
        {
          prompt: { es: "Elige la forma de «самый» que concuerda.", en: "Pick the form of 'самый' that agrees." },
          ru: "танцевал с ___ красивой девушкой.",
          options: ["самой", "самый", "самая", "самим"],
          answer: "самой",
          explanation: { es: "Regla: «Самый» se declina como un adjetivo; con «с» más instrumental femenino es «самой»: «с самой красивой девушкой».\nAsí se ve: «танцевал с самой красивой девушкой.»", en: "Rule: «Самый» declines like an adjective; with «с» plus the feminine instrumental it is «самой»: «с самой красивой девушкой».\nLike this: 'танцевал с самой красивой девушкой.'" },
          trap: { es: "Ojo: «Самая» sería nominativo, la forma del presente; detrás de «с» toca instrumental: «самой красивой девушкой».", en: "Watch out: «Самая» would be the nominative, the present form; after «с» the instrumental is needed: «самой красивой девушкой»." },
        },
      ],
    },

    // ---- 5.6 Творительный: который Т.5 + косвенная речь (продолжение) ----
    {
      id: "b2l5-instr-kotoryj-reported",
      title: {
        es: "Творительный (5) · который Т. + косвенная речь (продолжение)",
        en: "Instrumental (5) · который instr. + reported speech (continuation)",
      },
      ruleStructured: {
        lead: {
          es: "El Урок 5 cierra dos temas en творительный. КОТОРЫЙ Т.5: el relativo se declina por género/número del antecedente y por el caso que le exige su FUNCIÓN en la subordinada; en творительный es «с которым m, с которой f, с которым n, с которыми pl» cuando la preposición «с» (o под/над/перед/за/между) lo rige: «друг, с которым я говорил» (con quien hablé). КОСВЕННАЯ РЕЧЬ (continuación, Урок 2/4): «сказал, что…» introduce la subordinada con «что» y cambia los pronombres/personas según el punto de vista del hablante: «у вас будет экскурсия» → «сказал, что у нас будет экскурсия».",
          en: "Lesson 5 closes two topics in the instrumental. КОТОРЫЙ instr.: the relative declines by the antecedent's gender/number and by the case its FUNCTION requires; in the instrumental: «с которым m, с которой f». REPORTED SPEECH (continuation): «сказал, что…» with pronoun shifts.",
        },
        points: [
          { tag: { es: "с которым m", en: "с которым m" }, text: { es: "«друг, с которым я говорил», «человек, с которым познакомилась». m + с + Т. → с которым.", en: "«друг, с которым я говорил»." } },
          { tag: { es: "с которой f", en: "с которой f" }, text: { es: "«девушка, с которой танцевал», «подруга, с которой встретился». f + с + Т. → с которой.", en: "«девушка, с которой танцевал»." } },
          { tag: { es: "с которым n", en: "с которым n" }, text: { es: "«здание, перед которым стоит памятник». n + предл. + Т. → перед которым.", en: "«перед которым»." } },
          { tag: { es: "с которыми pl", en: "с которыми pl" }, text: { es: "«друзья, с которыми я провёл лето». pl + с + Т. → с которыми.", en: "«друзья, с которыми»." } },
          { tag: { es: "por función", en: "by function" }, text: { es: "El caso lo da la preposición de la subordinada: с/под/над/перед/за/между + который → Т.5.", en: "Case by the preposition in the subordinate: с/под/над + который → instr." } },
          { tag: { es: "косвенная: что", en: "reported: что" }, text: { es: "«Преподаватель сказал, что в воскресенье будет экскурсия». что introduce la subordinada.", en: "«сказал, что будет экскурсия»." } },
          { tag: { es: "cambio pronombres", en: "pronoun shift" }, text: { es: "«у вас экскурсия» → «сказал, что у нас экскурсия» (ustedes → nosotros según el hablante).", en: "«у вас» → «у нас» (you → we)." } },
        ],
      },
      rule: {
        es: "El Урок 5 cierra DOS temas usando el творительный. PRIMERO, «который» en творительный падеж (caso 5). El pronombre relativo «который» ya lo declinaste en nominativo (Урок 2), acusativo (Урок 2), genitivo (Урок 3), dativo (Урок 4) y preposicional (Урок 1); ahora lo pasas al творительный. La regla es la misma de siempre: «который» toma el género y el número del ANTECEDENTE (la palabra a la que retoma), pero el CASO lo decide su FUNCIÓN en la subordinada. En творительный, las formas son: «которым» (m/n), «которой» (f), «которыми» (pl). Cuando una preposición que rige творительный (с, под, над, перед, за, между, рядом с) precede a «который», este va en творительный: «друг, с которым я говорил» (el amigo, con quien hablé — m + с + Т.), «девушка, с которой Антон танцевал» (la chica, con quien bailó Antón — f + с + Т.), «дом, перед которым стоит памятник» (la casa, delante de la cual hay un monumento — n/m + перед + Т.), «друзья, с которыми я провёл лето» (los amigos, con quienes pasé el verano — pl + с + Т.), «человек, с которым познакомилась Чепалова» (el hombre con quien se conoció). SEGUNDO, la КОСВЕННАЯ РЕЧЬ (continuación de Урок 2 y Урок 4). El discurso directo («у вас будет экскурсия») se transforma en indirecto con la conjunción «что» (que) y el cambio de pronombres y personas según el punto de vista del hablante que introduce la cita: «Преподаватель сказал: у вас будет экскурсия» → «Преподаватель сказал, что у нас будет экскурсия» (el profesor dijo: tendréis excursión → el profesor dijo que tendríamos excursión; «у вас» se vuelve «у нас» porque el hablante es el profesor hablando a los estudiantes). Las preguntas indirectas también usan «что» o el pronombre interrogativo: «Он спросил, когда будет экскурсия» (preguntó cuándo habría excursión). La trampa del hispanohablante es triple: (1) en который, dejarlo en nominativo o concordarlo con el antecedente en vez de con su función («друг, с который я говорил» en vez de «с которым»); (2) en косвенная речь, olvidar el cambio de pronombres («сказал, что у вас экскурсия» sin cambiar a «у нас»); (3) confundir «что» relativo/conjunción con «что» pronombre interrogativo (Урок 2).",
        en: "Lesson 5 closes TWO topics using the instrumental. FIRST, «который» in the instrumental: forms «которым» (m/n), «которой» (f), «которыми» (pl); when a preposition governing the instrumental (с, под, над, перед, за, между) precedes it, который goes in the instrumental: «друг, с которым я говорил». SECOND, REPORTED SPEECH (continuation): «сказал, что…» with pronoun shifts («у вас» → «у нас»). The trap: (1) leaving который in the nominative; (2) forgetting the pronoun shift; (3) confusing «что» conjunction with «что» interrogative.",
      },
      why: {
        es: "Estos dos temas son «repeticiones con caso nuevo». «который» ya lo declinaste en cinco casos anteriores; ahora le toca el творительный, el sexto y último del singular. La lógica no cambia: «который» es un camaleón con dos amos — el antecedente le dicta género/número, la subordinada le dicta caso. «друг, с которым я говорил»: el antecedente «друг» es m, pero в subordinate который hace de «с кем?» (¿con quién? — творительный), así que va en «с которым». Es el mismo principio de Урок 4 «дом, которому много лет» (D. por función), trasladado al творительный cuando la preposición «с» lo rige.\n\nLo inevitable es que el caso de который lo decide la FUNCIÓN. Y la косвенная речь es una «continuación» porque Урок 2 ya introdujo «что» y Урок 4 la retomó con verbos de opinar («считает, что…»). Aquí se consolida el cambio de pronombres: cuando el hablante refiere lo que otro dijo, ajusta los deícticos al PUNTO DE VISTA del narrador. «У вас экскурсия» (dicho por el profesor a los alumnos) se vuelve «у нас экскурсия» cuando un alumno lo refiere: el «vosotros» del profesor se convierte en «nosotros» desde la perspectiva del alumno que cuenta. Es el mismo mecanismo del español («mañana tenéis examen» → «dijo que al día siguiente teníamos examen»), con el añadido ruso de que los pronombres personales y posesivos se declinan: «у вас» → «у нас» (ambos con «у» + Р., Урок 3). Así, el Урок 5 corona el paradigma de los SEIS casos del singular y deja listo el terreno para el plurar y los aspectos verbales de los Уроки 6-7.",
        en: "These two topics are 'repetitions with a new case'. «который» you already declined in five previous cases; now the instrumental, the sixth and last of the singular. The logic does not change: «который» is a chameleon with two masters — the antecedent dictates gender/number, the subordinate dictates case.\n\nWhat is inevitable is that the case of который is decided by FUNCTION. And reported speech is a 'continuation' because Lesson 2 introduced «что» and Lesson 4 resumed it. Here the pronoun shift is consolidated: when the speaker reports what another said, they adjust the deictics to the narrator's POINT OF VIEW.",
      },
      table: {
        caption: {
          es: "Творительный · который Т.5 (с которым/с которой/с которыми) + косвенная речь (что + cambio)",
          en: "Instrumental · который instr. + reported speech (что + shift)",
        },
        headers: [
          { es: "uso", en: "use" },
          { es: "forma", en: "form" },
          { es: "caso/prep", en: "case/prep" },
          { es: "ejemplo", en: "example" },
        ],
        rows: [
          { label: { es: "который m/n", en: "который m/n" }, cells: ["которым", "с + Т.5", "друг, с которым я говорил"] },
          { label: { es: "который f", en: "который f" }, cells: ["которой", "с + Т.5", "девушка, с которой танцевал"] },
          { label: { es: "который pl", en: "который pl" }, cells: ["которыми", "с + Т.5", "друзья, с которыми провёл лето"] },
          { label: { es: "предл. + который", en: "prep. + который" }, cells: ["перед/за/под + которым", "предл. + Т.", "дом, перед которым памятник"] },
          { label: { es: "косвенная (что)", en: "reported (что)" }, cells: ["сказал, что + frase", "que", "сказал, что будет экскурсия"] },
          { label: { es: "cambio pron.", en: "pron. shift" }, cells: ["у вас → у нас", "deícticos", "у вас экскурсия → у нас экскурсия"] },
        ],
      },
      examples: [
        { ru: "Это друг, с которым я провёл всё лето.", es: "Es el amigo con quien pasé todo el verano.", en: "This is the friend with whom I spent the whole summer." },
        { ru: "Девушка, с которой Антон танцевал, очень красивая.", es: "La chica con quien bailó Antón es muy guapa.", en: "The girl with whom Anton danced is very beautiful." },
        { ru: "Это дом, перед которым стоит памятник Островскому.", es: "Es la casa delante de la cual hay un monumento a Ostrovski.", en: "This is the house in front of which stands a monument to Ostrovsky." },
        { ru: "Преподаватель сказал, что в воскресенье у нас будет экскурсия.", es: "El profesor dijo que el domingo tendremos excursión.", en: "The teacher said that on Sunday we will have an excursion." },
        { ru: "Студент спросил, когда будет экскурсия в Клин.", es: "El estudiante preguntó cuándo sería la excursión a Klín.", en: "The student asked when the excursion to Klin would be." },
        { ru: "Друзья, с которыми я познакомился, работают инженерами.", es: "Los amigos con quienes me conocí trabajan como ingenieros.", en: "The friends I met work as engineers." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa con «который».", en: "Complete with 'который'." },
          ru: "друг, с ___ я говорил.",
          options: ["которым", "который", "которого", "которому"],
          answer: "которым",
          explanation: { es: "Regla: «Который» toma el género de la palabra a la que se refiere («друг», masculino) y el caso que pide «с», el instrumental: «с которым».\nAsí se ve: «друг, с которым я говорил.»", en: "Rule: «Который» takes the gender of the word it refers to («друг», masculine) and the case required by «с», the instrumental: «с которым».\nLike this: 'друг, с которым я говорил.'" },
          trap: { es: "Ojo: «Который» sería nominativo y no puede ir detrás de «с»; la preposición pide instrumental: «с которым».", en: "Watch out: «Который» would be nominative and cannot follow «с»; the preposition requires the instrumental: «с которым»." },
        },
        {
          prompt: { es: "Completa con «который».", en: "Complete with 'который'." },
          ru: "девушка, с ___ танцевал.",
          options: ["которой", "которая", "которую", "которое"],
          answer: "которой",
          explanation: { es: "Regla: «Который» toma el género de la palabra a la que se refiere («девушка», femenino) y el caso que pide «с», el instrumental: «с которой».\nAsí se ve: «девушка, с которой танцевал.»", en: "Rule: «Который» takes the gender of the word it refers to («девушка», feminine) and the case required by «с», the instrumental: «с которой».\nLike this: 'девушка, с которой танцевал.'" },
          trap: { es: "Ojo: «Которая» sería nominativo; detrás de «с» hace falta instrumental femenino: «которой».", en: "Watch out: «Которая» would be nominative; after «с» the feminine instrumental is needed: «которой»." },
        },
        {
          prompt: { es: "Completa con el pronombre («nosotros»).", en: "Complete with the pronoun ('we')." },
          ru: "сказал, что у ___ экскурсия.",
          options: ["нас", "вас", "них", "тебя"],
          answer: "нас",
          explanation: { es: "Regla: Al contar en estilo indirecto lo que otro dijo, los pronombres cambian según quien habla: «у вас» pasa a «у нас».\nAsí se ve: «сказал, что у нас экскурсия.»", en: "Rule: When reporting what someone else said, the pronouns shift according to the speaker: «у вас» becomes «у нас».\nLike this: 'сказал, что у нас экскурсия.'" },
          trap: { es: "Ojo: «У вас» sería repetir el discurso directo; al contarlo, el grupo del que habla pasa a «у нас».", en: "Watch out: «У вас» would repeat the direct speech; when reporting it, the group of the speaker becomes «у нас»." },
        },
      ],
    },
  ],

  // ---------- 2. FÓRMULAS (Речевые образцы del урока) ----------
  formulas: [
    {
      id: "b2l5-f1",
      title: { es: "«с кем? (с + Т.)» (компания) + superlativo «с самым + Т.»", en: "«с кем? (с + instr.)» (company) + superlative «с самым + instr.»" },
      patternRu: "{говорить/встречаться/знакомиться + с кем? Т.} | {с самым/самой + Т.}",
      pattern: {
        es: "compañía «с + Т.» con verbos de interacción + superlativo «с самым/самой/самыми + Т.»",
        en: "company «с + instr.» with interaction verbs + superlative «с самым + instr.»",
      },
      slots: [
        { es: "compañía: с + Т. (с другом, с девушкой)", en: "company: с + instr." },
        { es: "superlativo: с самым/самой + Т. (с самой красивой)", en: "superlative: с самым + instr." },
      ],
      examples: [
        { ru: "Антон танцевал с самой красивой девушкой.", es: "Antón bailó con la chica más guapa.", en: "Anton danced with the most beautiful girl." },
        { ru: "Я познакомился со своим будущим мужем на тренировке.", es: "Conocí a mi futuro marido en el entrenamiento.", en: "I met my future husband at the training." },
        { ru: "Каспаров играл с самым современным компьютером.", es: "Kaspárov jugó con la computadora más moderna.", en: "Kasparov played against the most modern computer." },
      ],
    },
    {
      id: "b2l5-f2",
      title: { es: "«работать / быть / стать кем? каким? (Т.)» (profesión + caracterización)", en: "«работать / быть / стать кем? (instr.)» (profession + characterization)" },
      patternRu: "{работать/быть/стать + кем? каким? Т.5} | presente → Nom.",
      pattern: {
        es: "profesión/caracterización: «работать/быть/стать + Т.»; presente «быть» omitido → nominativo",
        en: "profession/characterization: «работать/быть/стать + instr.»; present «быть» omitted → nominative",
      },
      slots: [
        { es: "profesión: работать кем? Т. (врачом)", en: "profession: работать кем? instr." },
        { es: "caract.: быть/стать каким? Т. (сильным)", en: "characterization: быть/стать каким? instr." },
      ],
      examples: [
        { ru: "Я работаю в поликлинике детским врачом.", es: "Trabajo en la clínica como médico de niños.", en: "I work at the clinic as a children's doctor." },
        { ru: "Мой друг — врач, но раньше был инженером.", es: "Mi amigo es médico, pero antes era ingeniero.", en: "My friend is a doctor, but was an engineer before." },
        { ru: "Каждый мальчик хочет быть самым сильным.", es: "Cada niño quiere ser el más fuerte.", en: "Every boy wants to be the strongest." },
      ],
    },
    {
      id: "b2l5-f3",
      title: { es: "«определение (с + Т.)» + «инструмент (чем? Т. sin prep.)»", en: "«definition (с + instr.)» + «instrument (чем? instr. without prep.)»" },
      patternRu: "{с + Т.} (atributo/composición) | {чем? Т. sin prep.} (instrumento)",
      pattern: {
        es: "definición-atributo «с + Т.» (девушка с косой) / composición (пирог с капустой) + instrumento «чем? Т.» sin preposición (писал пером)",
        en: "definition-attribute «с + instr.» + instrument «чем? instr.» without preposition",
      },
      slots: [
        { es: "def.: с + Т. (с косой, с капустой)", en: "def.: с + instr." },
        { es: "instrumento: Т. sin prep. (пером, вилкой)", en: "instrument: instr. without prep." },
      ],
      examples: [
        { ru: "Мне нравится девушка с длинной косой.", es: "Me gusta la chica de trenza larga.", en: "I like the girl with a long braid." },
        { ru: "Это пирог с капустой и мороженое со свежей клубникой.", es: "Es una empanada de col y helado con fresas frescas.", en: "This is a cabbage pie and ice cream with fresh strawberries." },
        { ru: "Пушкин писал стихи гусиным пером.", es: "Pushkin escribía sus poemas con pluma de ganso.", en: "Pushkin wrote poems with a goose quill." },
      ],
    },
    {
      id: "b2l5-f4",
      title: { es: "«lugar (под/над/перед/за/между/рядом с + Т.)» + «tiempo (перед+Т. / после+Р.)»", en: "«place (под/над/перед/за/между/рядом с + instr.)» + «time (перед+instr./после+gen.)»" },
      patternRu: "{под/над/перед/за/между/рядом с + Т.5} | {перед + Т.5 / после + Р.2}",
      pattern: {
        es: "lugar: под/над/перед/за/между/рядом с + Т.; tiempo: перед + Т. (antes) vs после + Р. (después)",
        en: "place: под/над/перед/за/между/рядом с + instr.; time: перед + instr. vs после + gen.",
      },
      slots: [
        { es: "lugar: под/над/перед/за + Т. (перед домом)", en: "place: + instr." },
        { es: "tiempo antes: перед + Т. (перед уроком)", en: "time before: перед + instr." },
        { es: "tiempo después: после + Р. (после урока)", en: "time after: после + gen." },
      ],
      examples: [
        { ru: "Перед нашим домом бассейн, за домом сад, под домом гараж, над домом солнце.", es: "Delante de nuestra casa hay piscina, detrás un huerto, debajo un garaje, encima el sol.", en: "In front of our house a pool, behind an orchard, under a garage, above the sun." },
        { ru: "Перед уроком повторите грамматику, а после урока отдохните.", es: "Antes de la clase repasad la gramática, y después de la clase descansad.", en: "Before the lesson review the grammar, and after the lesson rest." },
        { ru: "Между домом и лесом шла дорога, по которой папа ездил в город.", es: "Entre la casa y el bosque iba un camino, por el que papá iba a la ciudad.", en: "Between the house and the forest ran a road, along which dad drove to the city." },
      ],
    },
  ],

  // ---------- 3. SÍNTESIS ----------
  synthesis: {
    title: {
      es: "Síntesis del Урок 5: творительный падеж (7 valores) + который Т. + косвенная речь",
      en: "Lesson 5 synthesis: instrumental case (7 values) + который instr. + reported speech",
    },
    paragraphs: [
      {
        es: "El Урок 5 corona el paradigma de los SEIS casos del singular introduciendo el último, el ТВОРИТЕЛЬНЫЙ ПАДЕЖ (caso 5), en sus SIETE valores: 1) компания «с кем? (с + Т.)» con verbos de interacción; 2) profesión/caracterización «быть/стать/работать кем? каким? (Т.)»; 3) определение «с + Т.» (atributo físico/composición/característica); 4) инструмент «чем? (Т. sin preposición)»; 5) lugar «под/над/перед/за/между/рядом с + Т.»; 6) tiempo «перед + Т. (antes) vs после + Р. (después)»; + superlativo «с самым/самой + Т.». Una frase como «Антон, который работает врачом, танцевал с самой красивой девушкой с длинной косой, перед которой стоял большой букет» encadena который Т. (с которым), profesión (врачом), compañía + superlativo (с самой красивой), definición-atributo (с длинной косой), y lugar relativo (перед которой).",
        en: "Lesson 5 crowns the paradigm of the SIX singular cases by introducing the last, the INSTRUMENTAL CASE (case 5), in its SEVEN values: company, profession/characterization, definition, instrument, place, time, + superlative.",
      },
      {
        es: "La idea-clave es que el творительный hace el trabajo del «con» español en TRES valores distintos — «con [alguien]» (compañía, с+Т.), «con [un instrumento]» (medio, Т. sin prep.) y «con [un atributo]» (definición, с+Т.) — y que el verbo «ser» rige nominativo en presente (se omite: «друг — врач») pero творительный en pasado/futuro/стать («был врачом», «будет сильным»). El hispanohablante debe memorizar las preguntas rusas: с кем? (compañía), кем? каким? (profesión/caract.), чем? (instrumento), где? под/над/перед/за + Т. (lugar), перед чем? (antes), и las oposiciones «с+Т.» (definición) vs «Т. sin prep.» (instrumento), «перед+Т.» (antes) vs «после+Р.» (después), «в/на+П.» (estancia) vs «под/над/перед/за+Т.» (posición relativa). Dominar este урок significa producir frases como «Маша мечтает о доме, перед которым бассейн, за которым сад, а под которым гараж, и хочет быть самой счастливой».",
        en: "The key idea is that the instrumental does the work of the Spanish 'con' in THREE distinct values — 'with [someone]' (company), 'with [an instrument]' (means), 'with [an attribute]' (definition) — and that the verb 'to be' governs the nominative in the present (omitted) but the instrumental in the past/future/стать.",
      },
    ],
    algorithm: {
      title: { es: "Algoritmo: ¿qué valor del творительный necesito y qué preposición/caso?", en: "Algorithm: which instrumental value do I need and what preposition/case?" },
      intro: {
        es: "Sigue los 5 pasos para construir cualquier frase del Урок 5: творительный (7 valores) + который Т. + косвенная речь.",
        en: "Follow the 5 steps to build any sentence of Lesson 5: instrumental (7 values) + который instr. + reported speech.",
      },
      steps: [
        {
          id: "a1", num: 1,
          question: { es: "¿Hay compañía, profesión, definición o instrumento?", en: "Is there company, profession, definition or instrument?" },
          guidance: { es: "Compañía → «с кем? (с + Т.)»; profesión/caract. → «работать/быть/стать кем? каким? (Т.)»; definición → «с + Т.» (atributo/composición); instrumento → «чем? (Т. sin prep.)».", en: "Company → «с + instr.»; profession → «быть кем? instr.»; definition → «с + instr.»; instrument → «чем? instr. without prep.»." },
          branches: [
            { id: "a1b1", label: { es: "compañía: с кем?", en: "company: с кем?" }, leadsTo: { es: "→ с + Т.", en: "→ с + instr." } },
            { id: "a1b2", label: { es: "profesión: кем?", en: "profession: кем?" }, leadsTo: { es: "→ быть/работать + Т.", en: "→ быть/работать + instr." } },
            { id: "a1b3", label: { es: "instrumento: чем?", en: "instrument: чем?" }, leadsTo: { es: "→ Т. sin prep.", en: "→ instr. without prep." } },
          ],
          validation: { es: "✓ Instrumento: Т. sin «с»; compañía/definición: с + Т.", en: "✓ Instrument: instr. without «с»; company/definition: с + instr." },
        },
        {
          id: "a2", num: 2,
          question: { es: "Si es ser/profesión: ¿qué tiempo del verbo «быть»?", en: "If it is to be/profession: what tense of «быть»?" },
          guidance: { es: "Presente «быть» omitido → predicado en NOMINATIVO («друг — врач»); pasado «был»/futuro «будет»/«стать» → predicado en ТВОРИТЕЛЬНЫЙ («был врачом», «будет сильным»).", en: "Present «быть» omitted → NOMINATIVE; past «был»/future «будет»/«стать» → INSTRUMENTAL." },
          branches: [
            { id: "a2b1", label: { es: "presente (—)", en: "present (—)" }, leadsTo: { es: "→ Nom.", en: "→ nom." } },
            { id: "a2b2", label: { es: "pasado/futuro/стать", en: "past/future/стать" }, leadsTo: { es: "→ Т.", en: "→ instr." } },
          ],
          validation: { es: "✓ Presente: «— врач»; pasado: «был врачом».", en: "✓ Present: «— врач»; past: «был врачом»." },
        },
        {
          id: "a3", num: 3,
          question: { es: "¿Hay lugar con под/над/перед/за/между/рядом с?", en: "Is there place with под/над/перед/за/между/рядом с?" },
          guidance: { es: "Estas 6 preposiciones espaciales rigen творительный: «перед домом, за домом, под домом, над домом, между домом и лесом, рядом с домом».", en: "These 6 spatial prepositions govern the instrumental." },
          branches: [
            { id: "a3b1", label: { es: "posición relativa", en: "relative position" }, leadsTo: { es: "→ предл. + Т.", en: "→ prep. + instr." } },
            { id: "a3b2", label: { es: "estancia (в/на)", en: "stay (в/на)" }, leadsTo: { es: "→ в/на + П. (Урок 1)", en: "→ в/на + prep." } },
          ],
          validation: { es: "✓ «в доме» (П.) vs «перед домом» (Т.).", en: "✓ «в доме» (prep.) vs «перед домом» (instr.)." },
        },
        {
          id: "a4", num: 4,
          question: { es: "¿Es tiempo: antes (перед+Т.) o después (после+Р.)?", en: "Is it time: before (перед+instr.) or after (после+gen.)?" },
          guidance: { es: "Antes de → «перед + Т.5» (перед уроком); después de → «после + Р.2» (после урока). Y superlativo → «с самым/самой + Т.».", en: "Before → «перед + instr.»; after → «после + gen.». Superlative → «с самым + instr.»." },
          branches: [
            { id: "a4b1", label: { es: "antes: перед + Т.", en: "before: перед + instr." }, leadsTo: { es: "→ перед + Т.", en: "→ перед + instr." } },
            { id: "a4b2", label: { es: "después: после + Р.", en: "after: после + gen." }, leadsTo: { es: "→ после + Р.", en: "→ после + gen." } },
          ],
          validation: { es: "✓ перед+Т. (antes) vs после+Р. (después).", en: "✓ перед+instr. vs после+gen." },
        },
        {
          id: "a5", num: 5,
          question: { es: "¿Hay который con preposición de Т. o косвенная речь?", en: "Is there который with a Т. preposition or reported speech?" },
          guidance: { es: "который Т.: «с которым/с которой/с которыми» (por función с кем?); косвенная речь: «сказал, что…» con cambio de pronombres (у вас → у нас).", en: "который instr. by function; reported speech «сказал, что…» with pronoun shift." },
          branches: [
            { id: "a5b1", label: { es: "relativa + с/предл.", en: "relative + с/prep." }, leadsTo: { es: "→ с которым/перед которым", en: "→ с которым" } },
            { id: "a5b2", label: { es: "discurso indirecto", en: "reported speech" }, leadsTo: { es: "→ сказал, что + cambio", en: "→ сказал, что + shift" } },
          ],
          validation: { es: "✓ который Т. por función; косвенная con cambio deíctico.", en: "✓ который instr. by function; reported with deictic shift." },
        },
      ],
    },
    buildChains: [
      {
        id: "bc1",
        title: { es: "Básico: компания + superlativo — «с самой красивой девушкой»", en: "Basic: company + superlative" },
        level: "basic",
        steps: [
          { ru: "Антон", es: "Antón", en: "Anton" },
          { ru: "танцевал", es: "bailó (m)", en: "danced (m)" },
          { ru: "на вечере", es: "en la fiesta (П.6)", en: "at the party" },
          { ru: "с самой красивой", es: "con la más guapa (superl. f Т.)", en: "with the most beautiful (superl. f instr.)" },
          { ru: "девушкой.", es: "chica (Т. f).", en: "girl (instr. f)." },
          { ru: "Антон танцевал на вечере с самой красивой девушкой.", es: "Antón bailó en la fiesta con la chica más guapa.", en: "Anton danced at the party with the most beautiful girl." },
        ],
        coloredExample: [
          { role: "noun", ru: "Антон", gloss: { es: "Antón", en: "Anton" } },
          { role: "verb", ru: "танцевал", gloss: { es: "bailó (m)", en: "danced (m)" } },
          { role: "prep", ru: "на вечере", gloss: { es: "en la fiesta (П.6)", en: "at the party (prep.)" } },
          { role: "prep", ru: "с", gloss: { es: "con (compañía)", en: "with" } },
          { role: "adj", ru: "самой", gloss: { es: "la más (superl. f Т. -ой)", en: "the most (superl. f instr.)" } },
          { role: "adj", ru: "красивой", gloss: { es: "guapa (Т. f -ой)", en: "beautiful (instr. f)" } },
          { role: "noun", ru: "девушкой", gloss: { es: "chica (Т. f -ой)", en: "girl (instr. f)" } },
        ],
        coloredExampleGloss: { es: "Antón bailó en la fiesta con la chica más guapa.", en: "Anton danced at the party with the most beautiful girl." },
      },
      {
        id: "bc2",
        title: { es: "Medio: profesión + definición + lugar — «работаю врачом в поликлинике»", en: "Medium: profession + definition + place" },
        level: "medium",
        steps: [
          { ru: "Я", es: "Yo", en: "I" },
          { ru: "работаю", es: "trabajo", en: "work" },
          { ru: "в поликлинике", es: "en la clínica (П.6)", en: "at the clinic (prep.)" },
          { ru: "детским врачом,", es: "como médico de niños (Т. m),", en: "as a children's doctor (instr. m)," },
          { ru: "который живёт в доме", es: "que vive en una casa", en: "who lives in a house" },
          { ru: "с большой бородой", es: "con barba grande (def. с+Т.)", en: "with a big beard (def. с+instr.)" },
          { ru: "перед нашим парком.", es: "delante de nuestro parque (lugar Т.).", en: "in front of our park (place instr.)." },
          { ru: "Я работаю в поликлинике детским врачом, который живёт в доме с большой бородой перед нашим парком.", es: "Trabajo en la clínica como médico de niños, que vive en una casa con barba grande delante de nuestro parque.", en: "I work at the clinic as a children's doctor, who lives in a house with a big beard in front of our park." },
        ],
        coloredExample: [
          { role: "pron", ru: "Я", gloss: { es: "yo", en: "I" } },
          { role: "verb", ru: "работаю", gloss: { es: "trabajo", en: "work" } },
          { role: "prep", ru: "в поликлинике", gloss: { es: "en la clínica (в + П.6)", en: "at the clinic" } },
          { role: "noun", ru: "детским", gloss: { es: "de niños (Т. m -им)", en: "children's (instr. m)" } },
          { role: "noun", ru: "врачом", gloss: { es: "médico (Т. m -ом)", en: "doctor (instr. m)" } },
          { role: "prep", ru: "с большой бородой", gloss: { es: "con barba grande (с + Т. f)", en: "with a big beard" } },
          { role: "prep", ru: "перед нашим парком", gloss: { es: "delante de nuestro parque (перед + Т.)", en: "in front of our park" } },
        ],
        coloredExampleGloss: { es: "Trabajo en la clínica como médico de niños, que vive en una casa con barba grande delante de nuestro parque.", en: "I work at the clinic as a children's doctor, who lives in a house with a big beard in front of our park." },
      },
      {
        id: "bc3",
        title: { es: "Avanzado: который Т. + lugar + superlativo + косвенная речь", en: "Advanced: который instr. + place + superlative + reported speech" },
        level: "advanced",
        steps: [
          { ru: "Маша сказала,", es: "Masha dijo,", en: "Masha said," },
          { ru: "что мечтает о доме,", es: "que sueña con una casa (косвенная: что),", en: "that she dreams of a house," },
          { ru: "перед которым будет бассейн,", es: "delante del cual habrá piscina (который m + перед + Т.),", en: "in front of which there will be a pool," },
          { ru: "за которым — фруктовый сад,", es: "detrás del cual un huerto (за + который Т.),", en: "behind which an orchard," },
          { ru: "а под которым — гараж", es: "y debajo del cual un garaje (под + который Т.)", en: "and under which a garage" },
          { ru: "для самого современного автомобиля.", es: "para el coche más moderno (superl. m Т.).", en: "for the most modern car." },
          { ru: "Маша сказала, что мечтает о доме, перед которым будет бассейн, за которым — фруктовый сад, а под которым — гараж для самого современного автомобиля.", es: "Masha dijo que sueña con una casa delante de la cual habrá piscina, detrás un huerto, y debajo un garaje para el coche más moderno.", en: "Masha said that she dreams of a house in front of which there will be a pool, behind it an orchard, and under it a garage for the most modern car." },
        ],
        coloredExample: [
          { role: "noun", ru: "Маша", gloss: { es: "Masha", en: "Masha" } },
          { role: "verb", ru: "сказала,", gloss: { es: "dijo (f)", en: "said (f)" } },
          { role: "connector", ru: "что", gloss: { es: "que (косвенная)", en: "that (reported)" } },
          { role: "verb", ru: "мечтает", gloss: { es: "sueña", en: "dreams" } },
          { role: "prep", ru: "о доме", gloss: { es: "con una casa (о + П.)", en: "of a house" } },
          { role: "prep", ru: "перед которым", gloss: { es: "delante del cual (перед + Т. m)", en: "in front of which" } },
          { role: "verb", ru: "будет", gloss: { es: "habrá (fut. + Т. predicado)", en: "will be" } },
          { role: "noun", ru: "бассейн", gloss: { es: "piscina (Nom. predicado fut.)", en: "pool" } },
          { role: "prep", ru: "за которым", gloss: { es: "detrás del cual (за + Т. m)", en: "behind which" } },
          { role: "noun", ru: "фруктовый сад", gloss: { es: "huerto", en: "orchard" } },
          { role: "prep", ru: "под которым", gloss: { es: "debajo del cual (под + Т. m)", en: "under which" } },
          { role: "noun", ru: "гараж", gloss: { es: "garaje", en: "garage" } },
          { role: "adj", ru: "для самого", gloss: { es: "para el más (superl. m Т.)", en: "for the most" } },
          { role: "adj", ru: "современного", gloss: { es: "moderno (Р. m, tras для)", en: "modern" } },
        ],
        coloredExampleGloss: { es: "Masha dijo que sueña con una casa delante de la cual habrá piscina, detrás un huerto, y debajo un garaje para el coche más moderno.", en: "Masha said that she dreams of a house in front of which there will be a pool, behind it an orchard, and under it a garage for the most modern car." },
      },
    ],
  },

  // ---------- 4. EJERCICIOS (bloques temáticos mixtos) ----------
  exercises: {
    themes: [
      {
        id: "ex-instr-company",
        title: { es: "Творительный · компания (с кем? с + Т.) + verbos de interacción", en: "Instrumental · company (с кем? с + instr.)" },
        desc: { es: "с + Т.: говорить/встречаться/знакомиться/советоваться/спорить/мириться со своим другом.", en: "с + instr. with interaction verbs." },
        items: [
          {
            kind: "choice", id: "ex-ic-c1",
            context: { es: "Antón bailó con la chica más guapa.", en: "Anton danced with the most beautiful girl." },
            sentenceRu: "Антон танцевал с самой красивой ___.",
            sentence: { es: "Antón bailó con la más guapa ___.", en: "Anton danced with the most beautiful ___." },
            options: ["девушкой", "девушка", "девушку", "девушке"],
            answer: "девушкой",
            explanation: { es: "Regla: La compañía va con «с» más instrumental («с кем?»); «девушка» es femenina y en instrumental acaba en -ой: «с самой красивой девушкой».\nAsí se ve: «Антон танцевал с самой красивой девушкой.»", en: "Rule: Company goes with «с» plus the instrumental case («с кем?»); «девушка» is feminine and in the instrumental ends in -ой: «с самой красивой девушкой».\nLike this: 'Антон танцевал с самой красивой девушкой.'" },
          },
          {
            kind: "fill", id: "ex-ic-f1",
            ruTemplate: "Чепалова проводит время со своим маленьким ___. (сын)",
            answer: "сыном",
            hint: { es: "Regla: La compañía va con «с» más instrumental; «сын» es masculino y acaba en -ом: «со своим маленьким сыном»; ante «св» se dice «со».\nAsí se ve: «Чепалова проводит время со своим маленьким сыном.»", en: "Rule: Company goes with «с» plus the instrumental; «сын» is masculine and ends in -ом: «со своим маленьким сыном»; before «св» you say «со».\nLike this: 'Чепалова проводит время со своим маленьким сыном.'" },
            options: ["сыном", "сын", "сына", "сыну"],
          },
          {
            kind: "choice", id: "ex-ic-c2",
            context: { es: "Conoció a su futuro marido en el entrenamiento.", en: "She met her future husband at the training." },
            sentenceRu: "Она познакомилась со своим будущим ___.",
            sentence: { es: "Conoció a su futuro ___.", en: "She met her future ___." },
            options: ["мужем", "муж", "мужа", "мужу"],
            answer: "мужем",
            explanation: { es: "Regla: La compañía va con «с» más instrumental; «муж» es masculino y tras -ж acaba en -ем: «со своим будущим мужем»; ante «св» la preposición se refuerza en «со».\nAsí se ve: «Она познакомилась со своим будущим мужем.»", en: "Rule: Company goes with «с» plus the instrumental; «муж» is masculine and after -ж ends in -ем: «со своим будущим мужем»; before «св» the preposition becomes «со».\nLike this: 'Она познакомилась со своим будущим мужем.'" },
          },
          {
            kind: "error", id: "ex-ic-e1",
            sentenceRu: "Антон танцевал с самой красивой девушка.",
            errorWord: "девушка",
            fixWord: "девушкой",
            explanation: { es: "Regla: La compañía va con «с» más instrumental («с кем?»); «девушка» es femenina y en instrumental acaba en -ой: «с самой красивой девушкой».\nAsí se ve: «Антон танцевал с самой красивой девушкой.»", en: "Rule: Company goes with «с» plus the instrumental case («с кем?»); «девушка» is feminine and in the instrumental ends in -ой: «с самой красивой девушкой».\nLike this: 'Антон танцевал с самой красивой девушкой.'" },
          },
          {
            kind: "translate", id: "ex-ic-t1",
            es: "Antón bailó en la fiesta con la chica más guapa.",
            answer: "Антон танцевал на вечере с самой красивой девушкой.",
            accept: ["антон танцевал на вечере с самой красивой девушкой", "антон танцевал на вечере с самой красивой девушкой."],
            hint: { es: "Regla: La compañía va con «с» más instrumental («с кем?»); «девушка» es femenina y en instrumental acaba en -ой: «с самой красивой девушкой».\nAsí se ve: «Антон танцевал на вечере с самой красивой девушкой.»", en: "Rule: Company goes with «с» plus the instrumental case («с кем?»); «девушка» is feminine and in the instrumental ends in -ой: «с самой красивой девушкой».\nLike this: 'Антон танцевал на вечере с самой красивой девушкой.'" },
            en: "Anton danced with the most beautiful girl at the party.",
          },
          {
            kind: "order", id: "ex-ic-o1",
            words: ["Чепалова", "проводит", "время", "со", "своим", "сыном"],
            sentence: { es: "Chepálova pasa el tiempo con su hijo.", en: "Chepalova spends time with her son." },
          },
        ],
      },
      {
        id: "ex-instr-profession-char",
        title: { es: "Творительный · работать/быть/стать кем? каким? (Т.)", en: "Instrumental · работать/быть/стать кем? (instr.)" },
        desc: { es: "Profesión: работать кем? Т.; ser: presente → Nom., pasado/futuro/стать → Т.", en: "Profession + characterization; present nom. vs past/future instr." },
        items: [
          {
            kind: "choice", id: "ex-pc-c1",
            context: { es: "Trabajo como médico de niños.", en: "I work as a children's doctor." },
            sentenceRu: "Я работаю детским ___.",
            sentence: { es: "Trabajo como médico ___.", en: "I work as a ___." },
            options: ["врачом", "врач", "врача", "врачу"],
            answer: "врачом",
            explanation: { es: "Regla: «Работать» dice la profesión con instrumental («работать кем?»); «врач» es masculino y acaba en -ом: «работаю детским врачом».\nAsí se ve: «Я работаю детским врачом.»", en: "Rule: «Работать» names the profession with the instrumental case («работать кем?»); «врач» is masculine and ends in -ом: «работаю детским врачом».\nLike this: 'Я работаю детским врачом.'" },
          },
          {
            kind: "fill", id: "ex-pc-f1",
            ruTemplate: "Мой друг был ___, а теперь работает инженером. (студент)",
            answer: "студентом",
            hint: { es: "Regla: En pasado y futuro, «быть» y «стать» van con instrumental; en presente el verbo se omite y va nominativo: «друг был врачом», «друг — врач».\nAsí se ve: «Мой друг был студентом, а теперь работает инженером.»", en: "Rule: In the past and future, «быть» and «стать» go with the instrumental; in the present the verb is dropped and the nominative is used: «друг был врачом», «друг — врач».\nLike this: 'Мой друг был студентом, а теперь работает инженером.'" },
            options: ["студентом", "студент", "студента", "студенту"],
          },
          {
            kind: "choice", id: "ex-pc-c2",
            context: { es: "Estará sano y fuerte.", en: "He will be healthy and strong." },
            sentenceRu: "Ты будешь здоровым и ___.",
            sentence: { es: "Estarás sano y ___.", en: "You will be healthy and ___." },
            options: ["сильным", "сильный", "сильного", "сильному"],
            answer: "сильным",
            explanation: { es: "Regla: «Быть» en futuro va con instrumental; «сильный» es masculino y en instrumental acaba en -ым: «будешь здоровым и сильным».\nAsí se ve: «Ты будешь здоровым и сильным.»", en: "Rule: «Быть» in the future takes the instrumental; «сильный» is masculine and in the instrumental ends in -ым: «будешь здоровым и сильным».\nLike this: 'Ты будешь здоровым и сильным.'" },
          },
          {
            kind: "error", id: "ex-pc-e1",
            sentenceRu: "Мой друг был врач, а теперь работает инженером.",
            errorWord: "врач",
            fixWord: "врачом",
            explanation: { es: "Regla: Con «был» y con «работать» el rasgo o la profesión va en instrumental: «был врачом», «работает инженером»; el nominativo solo en presente con raya.\nAsí se ve: «Мой друг был врачом, а теперь работает инженером.»", en: "Rule: With «был» and with «работать» the description or the profession goes in the instrumental: «был врачом», «работает инженером»; the nominative only in the present with a dash.\nLike this: 'Мой друг был врачом, а теперь работает инженером.'" },
          },
          {
            kind: "translate", id: "ex-pc-t1",
            es: "Cada niño quiere ser el más fuerte y valiente.",
            answer: "Каждый мальчик хочет быть самым сильным и смелым.",
            accept: ["каждый мальчик хочет быть самым сильным и смелым", "каждый мальчик хочет быть самым сильным и смелым.", "Каждый ребёнок хочет быть самым сильным и смелым"],
            hint: { es: "Regla: «Самый» se declina como un adjetivo; con «быть» va en instrumental masculino «самым»: «хочет быть самым сильным».\nAsí se ve: «Каждый мальчик хочет быть самым сильным и смелым.»", en: "Rule: «Самый» declines like an adjective; with «быть» it goes in the masculine instrumental «самым»: «хочет быть самым сильным».\nLike this: 'Каждый мальчик хочет быть самым сильным и смелым.'" },
            en: "Every child wants to be the strongest and bravest.",
          },
        ],
      },
      {
        id: "ex-instr-definition-instrument",
        title: { es: "Творительный · определение (с + Т.) + инструмент (чем? Т.)", en: "Instrumental · definition (с + instr.) + instrument (чем? instr.)" },
        desc: { es: "Definición-atributo/composición «с + Т.»; instrumento «Т. sin preposición».", en: "Definition «с + instr.»; instrument «instr. without prep.»." },
        items: [
          {
            kind: "choice", id: "ex-di-c1",
            context: { es: "Me gusta la chica de trenza larga.", en: "I like the girl with a long braid." },
            sentenceRu: "Мне нравится девушка с длинной ___.",
            sentence: { es: "Me gusta la chica de ___ larga.", en: "I like the girl with a long ___." },
            options: ["косой", "коса", "косу", "косе"],
            answer: "косой",
            explanation: { es: "Regla: El rasgo físico se dice con «с» más instrumental; «коса» es femenina y acaba en -ой: «девушка с длинной косой».\nAsí se ve: «Мне нравится девушка с длинной косой.»", en: "Rule: A physical feature is said with «с» plus the instrumental; «коса» is feminine and ends in -ой: «девушка с длинной косой».\nLike this: 'Мне нравится девушка с длинной косой.'" },
          },
          {
            kind: "fill", id: "ex-di-f1",
            ruTemplate: "Пушкин писал стихи гусиным ___. (перо)",
            answer: "пером",
            hint: { es: "Regla: El instrumento con que se hace algo («чем?») va en instrumental sin preposición; «перо» es neutro y acaba en -ом: «писал гусиным пером».\nAsí se ve: «Пушкин писал стихи гусиным пером.»", en: "Rule: The tool something is done with («чем?») goes in the instrumental without a preposition; «перо» is neuter and ends in -ом: «писал гусиным пером».\nLike this: 'Пушкин писал стихи гусиным пером.'" },
            options: ["пером", "перо", "перу", "пере"],
          },
          {
            kind: "choice", id: "ex-di-c2",
            context: { es: "Es una empanada de col.", en: "It's a cabbage pie." },
            sentenceRu: "Это пирог с ___.",
            sentence: { es: "Es una empanada de ___.", en: "It's a ___ pie." },
            options: ["капустой", "капуста", "капусту", "капусте"],
            answer: "капустой",
            explanation: { es: "Regla: Lo que algo lleva dentro se dice con «с» más instrumental; «капуста» es femenina («с капустой») y ante «св» la preposición se refuerza en «со» («со свежей клубникой»).\nAsí se ve: «Это пирог с капустой.»", en: "Rule: What something has inside is said with «с» plus the instrumental; «капуста» is feminine («с капустой») and before «св» the preposition becomes «со» («со свежей клубникой»).\nLike this: 'Это пирог с капустой.'" },
          },
          {
            kind: "error", id: "ex-di-e1",
            sentenceRu: "Пушкин писал стихи с гусиным пером.",
            errorWord: "с",
            fixWord: "",
            explanation: { es: "Regla: El instrumento con que se hace algo («чем?») va en instrumental sin preposición; «перо» es neutro y acaba en -ом: «писал гусиным пером».\nAsí se ve: «Пушкин писал стихи гусиным пером.»", en: "Rule: The tool something is done with («чем?») goes in the instrumental without a preposition; «перо» is neuter and ends in -ом: «писал гусиным пером».\nLike this: 'Пушкин писал стихи гусиным пером.'" },
          },
          {
            kind: "translate", id: "ex-di-t1",
            es: "Me gustan las películas con final feliz.",
            answer: "Мне нравятся фильмы со счастливым концом.",
            accept: ["мне нравятся фильмы со счастливым концом", "мне нравятся фильмы со счастливым концом."],
            hint: { es: "Regla: El rasgo característico se dice con «с» más instrumental; ante «сч» la preposición se refuerza en «со»: «фильмы со счастливым концом».\nAsí se ve: «Мне нравятся фильмы со счастливым концом.»", en: "Rule: A characteristic feature is said with «с» plus the instrumental; before «сч» the preposition becomes «со»: «фильмы со счастливым концом».\nLike this: 'Мне нравятся фильмы со счастливым концом.'" },
            en: "I like films with a happy ending.",
          },
        ],
      },
      {
        id: "ex-instr-place-time",
        title: { es: "Творительный · lugar (под/над/перед/за/между/рядом с) + tiempo (перед+Т./после+Р.)", en: "Instrumental · place + time (перед+instr./после+gen.)" },
        desc: { es: "Lugar: 6 preposiciones + Т.; tiempo: перед+Т. (antes) vs после+Р. (después).", en: "Place: 6 prep. + instr.; time: перед+instr. vs после+gen." },
        items: [
          {
            kind: "choice", id: "ex-pt-c1",
            context: { es: "Delante de nuestra casa habrá piscina.", en: "In front of our house there will be a pool." },
            sentenceRu: "Перед нашим ___ будет бассейн.",
            sentence: { es: "Delante de nuestra ___ habrá piscina.", en: "In front of our ___ there will be a pool." },
            options: ["домом", "дом", "дому", "доме"],
            answer: "домом",
            explanation: { es: "Regla: «Перед» (delante de) dice dónde está algo y va con instrumental; «дом» es masculino y acaba en -ом: «перед нашим домом бассейн».\nAsí se ve: «Перед нашим домом будет бассейн.»", en: "Rule: «Перед» (in front of) says where something is and goes with the instrumental; «дом» is masculine and ends in -ом: «перед нашим домом бассейн».\nLike this: 'Перед нашим домом будет бассейн.'" },
          },
          {
            kind: "fill", id: "ex-pt-f1",
            ruTemplate: "Между ___ и лесом шла дорога. (дом)",
            answer: "домом",
            hint: { es: "Regla: «Между» pone en instrumental los dos sustantivos que une: «между домом и лесом дорога».\nAsí se ve: «Между домом и лесом шла дорога.»", en: "Rule: «Между» puts both nouns it connects in the instrumental: «между домом и лесом дорога».\nLike this: 'Между домом и лесом шла дорога.'" },
            options: ["домом", "дом", "дому", "доме"],
          },
          {
            kind: "choice", id: "ex-pt-c2",
            context: { es: "Antes de Año Nuevo los niños adornan el árbol.", en: "Before New Year children decorate the tree." },
            sentenceRu: "Перед Новым ___ дети украшают ёлку.",
            sentence: { es: "Antes de ___ los niños adornan el árbol.", en: "Before ___ children decorate the tree." },
            options: ["годом", "год", "года", "годе"],
            answer: "годом",
            explanation: { es: "Regla: «Перед» (antes de) va con instrumental también en el tiempo: «перед экзаменом», «перед Новым годом».\nAsí se ve: «Перед Новым годом дети украшают ёлку.»", en: "Rule: «Перед» (before) takes the instrumental for time as well: «перед экзаменом», «перед Новым годом».\nLike this: 'Перед Новым годом дети украшают ёлку.'" },
          },
          {
            kind: "error", id: "ex-pt-e1",
            sentenceRu: "После уроком мы отдохнули.",
            errorWord: "уроком",
            fixWord: "урока",
            explanation: { es: "Regla: «После» (después de) va con genitivo; «урок» es masculino y en genitivo acaba en -а: «после урока».\nAsí se ve: «После урока мы отдохнули.»", en: "Rule: «После» (after) goes with the genitive; «урок» is masculine and ends in -а in the genitive: «после урока».\nLike this: 'После урока мы отдохнули.'" },
          },
          {
            kind: "translate", id: "ex-pt-t1",
            es: "Delante de nuestra casa hay piscina, detrás un huerto, debajo un garaje.",
            answer: "Перед нашим домом бассейн, за домом сад, под домом гараж.",
            accept: ["перед нашим домом бассейн, за домом сад, под домом гараж", "перед нашим домом бассейн, за домом сад, под домом гараж."],
            hint: { es: "Regla: Las preposiciones de lugar «перед», «за» y «под» van con instrumental; «дом» es masculino: «перед нашим домом», «за домом», «под домом».\nAsí se ve: «Перед нашим домом бассейн, за домом сад, под домом гараж.»", en: "Rule: The place prepositions «перед», «за» and «под» go with the instrumental; «дом» is masculine: «перед нашим домом», «за домом», «под домом».\nLike this: 'Перед нашим домом бассейн, за домом сад, под домом гараж.'" },
            en: "In front of our house there is a pool, behind it an orchard, and below a garage.",
          },
        ],
      },
      {
        id: "ex-instr-kotoryj-reported",
        title: { es: "Творительный · который Т. + косвенная речь (продолжение)", en: "Instrumental · который instr. + reported speech" },
        desc: { es: "который Т. por función (с которым/перед которым); косвенная: сказал, что + cambio.", en: "который instr. by function; reported speech." },
        items: [
          {
            kind: "choice", id: "ex-kr-c1",
            context: { es: "El amigo con quien pasé el verano.", en: "The friend with whom I spent the summer." },
            sentenceRu: "Это друг, с ___ я провёл лето.",
            sentence: { es: "Es el amigo con ___ pasé el verano.", en: "This is the friend with ___ I spent the summer." },
            options: ["которым", "который", "которого", "которому"],
            answer: "которым",
            explanation: { es: "Regla: «Который» toma el género de la palabra a la que se refiere («друг», masculino) y el caso que pide «с», el instrumental: «с которым».\nAsí se ve: «Это друг, с которым я провёл лето.»", en: "Rule: «Который» takes the gender of the word it refers to («друг», masculine) and the case required by «с», the instrumental: «с которым».\nLike this: 'Это друг, с которым я провёл лето.'" },
          },
          {
            kind: "fill", id: "ex-kr-f1",
            ruTemplate: "Девушка, с ___ Антон танцевал, очень красивая. (который)",
            answer: "которой",
            hint: { es: "Regla: «Который» toma el género de la palabra a la que se refiere («девушка», femenino) y el caso que pide «с», el instrumental: «с которой».\nAsí se ve: «Девушка, с которой Антон танцевал, очень красивая.»", en: "Rule: «Который» takes the gender of the word it refers to («девушка», feminine) and the case required by «с», the instrumental: «с которой».\nLike this: 'Девушка, с которой Антон танцевал, очень красивая.'" },
            options: ["которой", "которая", "которую", "которое"],
          },
          {
            kind: "choice", id: "ex-kr-c2",
            context: { es: "El profesor dijo que el domingo tendremos excursión.", en: "The teacher said that on Sunday we will have an excursion." },
            sentenceRu: "Преподаватель сказал, что у ___ будет экскурсия.",
            sentence: { es: "El profesor dijo que ___ tendremos excursión.", en: "The teacher said that ___ will have an excursion." },
            options: ["нас", "вас", "них", "тебя"],
            answer: "нас",
            explanation: { es: "Regla: Al contar en estilo indirecto lo que otro dijo, los pronombres cambian según quien habla: «у вас» pasa a «у нас».\nAsí se ve: «Преподаватель сказал, что у нас будет экскурсия.»", en: "Rule: When reporting what someone else said, the pronouns shift according to the speaker: «у вас» becomes «у нас».\nLike this: 'Преподаватель сказал, что у нас будет экскурсия.'" },
          },
          {
            kind: "error", id: "ex-kr-e1",
            sentenceRu: "Это друг, с который я провёл лето.",
            errorWord: "с который",
            fixWord: "с которым",
            explanation: { es: "Regla: «Который» toma el género de la palabra a la que se refiere («друг», masculino) y el caso que pide «с», el instrumental: «с которым».\nAsí se ve: «Это друг, с которым я провёл лето.»", en: "Rule: «Который» takes the gender of the word it refers to («друг», masculine) and the case required by «с», the instrumental: «с которым».\nLike this: 'Это друг, с которым я провёл лето.'" },
          },
          {
            kind: "translate", id: "ex-kr-t1",
            es: "El profesor dijo que el domingo tendremos excursión a Klín.",
            answer: "Преподаватель сказал, что в воскресенье у нас будет экскурсия в Клин.",
            accept: ["преподаватель сказал, что в воскресенье у нас будет экскурсия в клин", "преподаватель сказал, что в воскресенье у нас будет экскурсия в клин."],
            hint: { es: "Regla: En estilo indirecto, «что» introduce la subordinada y los pronombres cambian según quien habla: «у вас» pasa a «у нас».\nAsí se ve: «Преподаватель сказал, что в воскресенье у нас будет экскурсия в Клин.»", en: "Rule: In reported speech, «что» introduces the subordinate clause and the pronouns shift according to the speaker: «у вас» becomes «у нас».\nLike this: 'Преподаватель сказал, что в воскресенье у нас будет экскурсия в Клин.'" },
            en: "The teacher said that on Sunday we will have an excursion to Klin.",
          },
        ],
      },
    ],
  },

  // ---------- 5. TEST DEL УРОК (35 preguntas progresivas, solo escritura) ----------
  lessonTest: {
    title: { es: "Test Урок 5 · Дорога в Россию 2 (базовый)", en: "Lesson 5 Test · Дорога в Россию 2 (basic)" },
    desc: {
      es: "35 preguntas de respuesta libre (teclado), ordenadas por dificultad. Modo focus: el resto del contenido se nubla. Al final, diagnóstico con puntaje y áreas a reforzar.",
      en: "35 free-answer questions (keyboard), ordered by difficulty. Focus mode: the rest of the content dims. At the end, a diagnosis with a score and areas to reinforce.",
    },
    questions: [
      // ═══════ 1‑12 · FÁCIL (terminaciones, valores, caso) ═══════
      { id: "t1", difficulty: "easy", category: "instr",
        prompt: { es: "Completa: «танцевал с самой красивой ___» (девушка).", en: "Fill in: «танцевал с самой красивой ___» (девушка)." },
        answer: "девушкой",
        trap: { es: "Regla: La compañía va con «с» más instrumental («с кем?»); «девушка» es femenina y en instrumental acaba en -ой: «с самой красивой девушкой».\nAsí se ve: «танцевал с самой красивой девушкой.»", en: "Rule: Company goes with «с» plus the instrumental case («с кем?»); «девушка» is feminine and in the instrumental ends in -ой: «с самой красивой девушкой».\nLike this: 'танцевал с самой красивой девушкой.'" } },
      { id: "t2", difficulty: "easy", category: "instr",
        prompt: { es: "Completa: «познакомилась со своим будущим ___» (муж).", en: "Fill in: «познакомилась со своим будущим ___» (муж)." },
        answer: "мужем",
        trap: { es: "Regla: La compañía va con «с» más instrumental; «муж» es masculino y tras -ж acaba en -ем: «со своим будущим мужем»; ante «св» la preposición se refuerza en «со».\nAsí se ve: «познакомилась со своим будущим мужем.»", en: "Rule: Company goes with «с» plus the instrumental; «муж» is masculine and after -ж ends in -ем: «со своим будущим мужем»; before «св» the preposition becomes «со».\nLike this: 'познакомилась со своим будущим мужем.'" } },
      { id: "t3", difficulty: "easy", category: "instr",
        prompt: { es: "Completa: «работаю детским ___» (врач).", en: "Fill in: «работаю детским ___» (врач)." },
        answer: "врачом",
        trap: { es: "Regla: «Работать» dice la profesión con instrumental («работать кем?»); «врач» es masculino y acaba en -ом: «работаю детским врачом».\nAsí se ve: «работаю детским врачом.»", en: "Rule: «Работать» names the profession with the instrumental case («работать кем?»); «врач» is masculine and ends in -ом: «работаю детским врачом».\nLike this: 'работаю детским врачом.'" } },
      { id: "t4", difficulty: "easy", category: "instr",
        prompt: { es: "Completa: «друг был ___» (студент).", en: "Fill in: «друг был ___» (студент)." },
        answer: "студентом",
        trap: { es: "Regla: En pasado y futuro, «быть» y «стать» van con instrumental; en presente el verbo se omite y va nominativo: «друг был врачом», «друг — врач».\nAsí se ve: «друг был студентом.»", en: "Rule: In the past and future, «быть» and «стать» go with the instrumental; in the present the verb is dropped and the nominative is used: «друг был врачом», «друг — врач».\nLike this: 'друг был студентом.'" } },
      { id: "t5", difficulty: "easy", category: "instr",
        prompt: { es: "Completa: «девушка с длинной ___» (коса).", en: "Fill in: «девушка с длинной ___» (коса)." },
        answer: "косой",
        trap: { es: "Regla: El rasgo físico se dice con «с» más instrumental; «коса» es femenina y acaba en -ой: «девушка с длинной косой».\nAsí se ve: «девушка с длинной косой.»", en: "Rule: A physical feature is said with «с» plus the instrumental; «коса» is feminine and ends in -ой: «девушка с длинной косой».\nLike this: 'девушка с длинной косой.'" } },
      { id: "t6", difficulty: "easy", category: "instr",
        prompt: { es: "Completa: «писал гусиным ___» (перо).", en: "Fill in: «писал гусиным ___» (перо)." },
        answer: "пером",
        trap: { es: "Regla: El instrumento con que se hace algo («чем?») va en instrumental sin preposición; «перо» es neutro y acaba en -ом: «писал гусиным пером».\nAsí se ve: «писал гусиным пером.»", en: "Rule: The tool something is done with («чем?») goes in the instrumental without a preposition; «перо» is neuter and ends in -ом: «писал гусиным пером».\nLike this: 'писал гусиным пером.'" } },
      { id: "t7", difficulty: "easy", category: "instr",
        prompt: { es: "Completa: «перед ___ бассейн» (дом).", en: "Fill in: «перед ___ бассейн» (дом)." },
        answer: "домом",
        trap: { es: "Regla: «Перед» (delante de) dice dónde está algo y va con instrumental; «дом» es masculino y acaba en -ом: «перед нашим домом бассейн».\nAsí se ve: «перед домом бассейн.»", en: "Rule: «Перед» (in front of) says where something is and goes with the instrumental; «дом» is masculine and ends in -ом: «перед нашим домом бассейн».\nLike this: 'перед домом бассейн.'" } },
      { id: "t8", difficulty: "easy", category: "instr",
        prompt: { es: "Completa: «за ___ фруктовый сад» (дом).", en: "Fill in: «за ___ фруктовый сад» (дом)." },
        answer: "домом",
        trap: { es: "Regla: «За» (detrás de) dice dónde está algo y va con instrumental; «дом» es masculino y acaba en -ом: «за домом фруктовый сад».\nAsí se ve: «за домом фруктовый сад.»", en: "Rule: «За» (behind) says where something is and goes with the instrumental; «дом» is masculine and ends in -ом: «за домом фруктовый сад».\nLike this: 'за домом фруктовый сад.'" } },
      { id: "t9", difficulty: "easy", category: "instr",
        prompt: { es: "Completa: «перед Новым ___» (год).", en: "Fill in: «перед Новым ___» (год)." },
        answer: "годом",
        trap: { es: "Regla: «Перед» (antes de) va con instrumental también en el tiempo: «перед экзаменом», «перед Новым годом».\nAsí se ve: «перед Новым годом.»", en: "Rule: «Перед» (before) takes the instrumental for time as well: «перед экзаменом», «перед Новым годом».\nLike this: 'перед Новым годом.'" } },
      { id: "t10", difficulty: "easy", category: "instr",
        prompt: { es: "Completa: «с ___ красивой девушкой» (самый).", en: "Fill in: «с ___ красивой девушкой» (самый)." },
        answer: "самой",
        trap: { es: "Regla: «Самый» se declina como un adjetivo; con «с» más instrumental femenino es «самой»: «с самой красивой девушкой».\nAsí se ve: «с самой красивой девушкой.»", en: "Rule: «Самый» declines like an adjective; with «с» plus the feminine instrumental it is «самой»: «с самой красивой девушкой».\nLike this: 'с самой красивой девушкой.'" } },
      { id: "t11", difficulty: "easy", category: "kotoryj",
        prompt: { es: "Completa con «который»: «друг, с ___ я говорил».", en: "Fill in with «который»: «друг, с ___ я говорил»." },
        answer: "которым",
        trap: { es: "Regla: «Который» toma el género de la palabra a la que se refiere («друг», masculino) y el caso que pide «с», el instrumental: «с которым».\nAsí se ve: «друг, с которым я говорил.»", en: "Rule: «Который» takes the gender of the word it refers to («друг», masculine) and the case required by «с», the instrumental: «с которым».\nLike this: 'друг, с которым я говорил.'" } },
      { id: "t12", difficulty: "easy", category: "connector",
        prompt: { es: "Completa: «сказал, ___ будет экскурсия» (conjunción).", en: "Fill in: «сказал, ___ будет экскурсия» (conjunction)." },
        answer: "что",
        trap: { es: "Regla: En estilo indirecto la frase del otro va introducida por «что»: «Преподаватель сказал, что будет экскурсия».\nAsí se ve: «сказал, что будет экскурсия.»", en: "Rule: In reported speech what the other person said is introduced by «что»: «Преподаватель сказал, что будет экскурсия».\nLike this: 'сказал, что будет экскурсия.'" } },

      // ═══════ 13‑25 · MEDIO (translate, contraste, definición) ═══════
      { id: "t13", difficulty: "medium", category: "instr",
        prompt: { es: "Traduce: «Antón bailó con la chica más guapa.»", en: "Translate: «Anton danced with the most beautiful girl.»" },
        answer: "Антон танцевал с самой красивой девушкой.",
        accept: ["антон танцевал с самой красивой девушкой", "антон танцевал с самой красивой девушкой."],
        trap: { es: "Regla: La compañía va con «с» más instrumental («с кем?»); «девушка» es femenina y en instrumental acaba en -ой: «с самой красивой девушкой».\nAsí se ve: «Антон танцевал с самой красивой девушкой.»", en: "Rule: Company goes with «с» plus the instrumental case («с кем?»); «девушка» is feminine and in the instrumental ends in -ой: «с самой красивой девушкой».\nLike this: 'Антон танцевал с самой красивой девушкой.'" } },
      { id: "t14", difficulty: "medium", category: "instr",
        prompt: { es: "Traduce: «Trabajo como médico de niños.»", en: "Translate: «I work as a children's doctor.»" },
        answer: "Я работаю детским врачом.",
        accept: ["я работаю детским врачом", "я работаю детским врачом."],
        trap: { es: "Regla: «Работать» dice la profesión con instrumental («работать кем?»); «врач» es masculino y acaba en -ом: «работаю детским врачом».\nAsí se ve: «Я работаю детским врачом.»", en: "Rule: «Работать» names the profession with the instrumental case («работать кем?»); «врач» is masculine and ends in -ом: «работаю детским врачом».\nLike this: 'Я работаю детским врачом.'" } },
      { id: "t15", difficulty: "medium", category: "instr",
        prompt: { es: "Corrige: «Мой друг был врач, а теперь работает инженер.»", en: "Fix: «Мой друг был врач, а теперь работает инженер.»" },
        answer: "Мой друг был врачом, а теперь работает инженером.",
        accept: ["мой друг был врачом, а теперь работает инженером", "мой друг был врачом, а теперь работает инженером."],
        trap: { es: "Regla: Con «был» y con «работать» el rasgo o la profesión va en instrumental: «был врачом», «работает инженером»; el nominativo solo en presente con raya.\nAsí se ve: «Мой друг был врачом, а теперь работает инженером.»", en: "Rule: With «был» and with «работать» the description or the profession goes in the instrumental: «был врачом», «работает инженером»; the nominative only in the present with a dash.\nLike this: 'Мой друг был врачом, а теперь работает инженером.'" } },
      { id: "t16", difficulty: "medium", category: "instr",
        prompt: { es: "Corrige: «Пушкин писал стихи с гусиным пером.»", en: "Fix: «Пушкин писал стихи с гусиным пером.»" },
        answer: "Пушкин писал стихи гусиным пером.",
        accept: ["пушкин писал стихи гусиным пером", "пушкин писал стихи гусиным пером."],
        trap: { es: "Regla: El instrumento con que se hace algo («чем?») va en instrumental sin preposición; «перо» es neutro y acaba en -ом: «писал гусиным пером».\nAsí se ve: «Пушкин писал стихи гусиным пером.»", en: "Rule: The tool something is done with («чем?») goes in the instrumental without a preposition; «перо» is neuter and ends in -ом: «писал гусиным пером».\nLike this: 'Пушкин писал стихи гусиным пером.'" } },
      { id: "t17", difficulty: "medium", category: "gen",
        prompt: { es: "Completa: «после ___ мы отдохнули» (урок).", en: "Fill in: «после ___ мы отдохнули» (урок)." },
        answer: "урока",
        trap: { es: "Regla: «После» (después de) va con genitivo; «урок» es masculino y en genitivo acaba en -а: «после урока».\nAsí se ve: «после урока мы отдохнули.»", en: "Rule: «После» (after) goes with the genitive; «урок» is masculine and ends in -а in the genitive: «после урока».\nLike this: 'после урока мы отдохнули.'" } },
      { id: "t18", difficulty: "medium", category: "instr",
        prompt: { es: "Traduce: «Me gustan las películas con final feliz.»", en: "Translate: «I like films with a happy ending.»" },
        answer: "Мне нравятся фильмы со счастливым концом.",
        accept: ["мне нравятся фильмы со счастливым концом", "мне нравятся фильмы со счастливым концом."],
        trap: { es: "Regla: El rasgo característico se dice con «с» más instrumental; ante «сч» la preposición se refuerza en «со»: «фильмы со счастливым концом».\nAsí se ve: «Мне нравятся фильмы со счастливым концом.»", en: "Rule: A characteristic feature is said with «с» plus the instrumental; before «сч» the preposition becomes «со»: «фильмы со счастливым концом».\nLike this: 'Мне нравятся фильмы со счастливым концом.'" } },
      { id: "t19", difficulty: "medium", category: "instr",
        prompt: { es: "Completa: «под ___ гараж» (дом).", en: "Fill in: «под ___ гараж» (дом)." },
        answer: "домом",
        trap: { es: "Regla: «Под» (debajo de) dice dónde está algo y va con instrumental; «дом» es masculino: «под домом гараж».\nAsí se ve: «под домом гараж.»", en: "Rule: «Под» (under) says where something is and goes with the instrumental; «дом» is masculine: «под домом гараж».\nLike this: 'под домом гараж.'" } },
      { id: "t20", difficulty: "medium", category: "instr",
        prompt: { es: "Completa: «между ___ и лесом дорога» (дом).", en: "Fill in: «между ___ и лесом дорога» (дом)." },
        answer: "домом",
        trap: { es: "Regla: «Между» pone en instrumental los dos sustantivos que une: «между домом и лесом дорога».\nAsí se ve: «между домом и лесом дорога.»", en: "Rule: «Между» puts both nouns it connects in the instrumental: «между домом и лесом дорога».\nLike this: 'между домом и лесом дорога.'" } },
      { id: "t21", difficulty: "medium", category: "instr",
        prompt: { es: "Corrige: «Это пирог с капуста.»", en: "Fix: «Это пирог с капуста.»" },
        answer: "Это пирог с капустой.",
        accept: ["это пирог с капустой", "это пирог с капустой."],
        trap: { es: "Regla: Lo que algo lleva dentro se dice con «с» más instrumental; «капуста» es femenina («с капустой») y ante «св» la preposición se refuerza en «со» («со свежей клубникой»).\nAsí se ve: «Это пирог с капустой.»", en: "Rule: What something has inside is said with «с» plus the instrumental; «капуста» is feminine («с капустой») and before «св» the preposition becomes «со» («со свежей клубникой»).\nLike this: 'Это пирог с капустой.'" } },
      { id: "t22", difficulty: "medium", category: "kotoryj",
        prompt: { es: "Completa con «который»: «девушка, с ___ танцевал».", en: "Fill in with «который»: «девушка, с ___ танцевал»." },
        answer: "которой",
        trap: { es: "Regla: «Который» toma el género de la palabra a la que se refiere («девушка», femenino) y el caso que pide «с», el instrumental: «с которой».\nAsí se ve: «девушка, с которой танцевал.»", en: "Rule: «Который» takes the gender of the word it refers to («девушка», feminine) and the case required by «с», the instrumental: «с которой».\nLike this: 'девушка, с которой танцевал.'" } },
      { id: "t23", difficulty: "medium", category: "connector",
        prompt: { es: "Completa: «сказал, что у ___ будет экскурсия» (del grupo de quien habla).", en: "Fill in: «сказал, что у ___ будет экскурсия» (the speaker's group)." },
        answer: "нас",
        trap: { es: "Regla: Al contar en estilo indirecto lo que otro dijo, los pronombres cambian según quien habla: «у вас» pasa a «у нас».\nAsí se ve: «сказал, что у нас будет экскурсия.»", en: "Rule: When reporting what someone else said, the pronouns shift according to the speaker: «у вас» becomes «у нас».\nLike this: 'сказал, что у нас будет экскурсия.'" } },
      { id: "t24", difficulty: "medium", category: "instr",
        prompt: { es: "Traduce: «Delante de nuestra casa hay piscina.»", en: "Translate: «In front of our house there is a pool.»" },
        answer: "Перед нашим домом бассейн.",
        accept: ["перед нашим домом бассейн", "перед нашим домом бассейн."],
        trap: { es: "Regla: «Перед» (delante de) dice dónde está algo y va con instrumental; «дом» es masculino y acaba en -ом: «перед нашим домом бассейн».\nAsí se ve: «Перед нашим домом бассейн.»", en: "Rule: «Перед» (in front of) says where something is and goes with the instrumental; «дом» is masculine and ends in -ом: «перед нашим домом бассейн».\nLike this: 'Перед нашим домом бассейн.'" } },
      { id: "t25", difficulty: "medium", category: "instr",
        prompt: { es: "Completa: «хочет быть ___ сильным» (самый).", en: "Fill in: «хочет быть ___ сильным» (самый)." },
        answer: "самым",
        trap: { es: "Regla: «Самый» se declina como un adjetivo; con «быть» va en instrumental masculino «самым»: «хочет быть самым сильным».\nAsí se ve: «хочет быть самым сильным.»", en: "Rule: «Самый» declines like an adjective; with «быть» it goes in the masculine instrumental «самым»: «хочет быть самым сильным».\nLike this: 'хочет быть самым сильным.'" } },

      // ═══════ 26‑35 · AVANZADO (cadenas, translate, orden) ═══════
      { id: "t26", difficulty: "hard", category: "instr",
        prompt: { es: "Ordena y escribe:", en: "Order and write:" },
        answer: "Антон танцевал с самой красивой девушкой.",
        accept: ["антон танцевал с самой красивой девушкой", "антон танцевал с самой красивой девушкой."],
        words: ["Антон", "танцевал", "с", "самой", "красивой", "девушкой"],
        trap: { es: "Regla: La compañía va con «с» más instrumental («с кем?»); «девушка» es femenina y en instrumental acaba en -ой: «с самой красивой девушкой».\nAsí se ve: «Антон танцевал с самой красивой девушкой.»", en: "Rule: Company goes with «с» plus the instrumental case («с кем?»); «девушка» is feminine and in the instrumental ends in -ой: «с самой красивой девушкой».\nLike this: 'Антон танцевал с самой красивой девушкой.'" } },
      { id: "t27", difficulty: "hard", category: "instr",
        prompt: { es: "Traduce: «Masha dijo que sueña con una casa delante de la cual habrá piscina.»", en: "Translate: «Masha said she dreams of a house in front of which there will be a pool.»" },
        answer: "Маша сказала, что мечтает о доме, перед которым будет бассейн.",
        accept: ["маша сказала, что мечтает о доме, перед которым будет бассейн", "маша сказала, что мечтает о доме, перед которым будет бассейн."],
        trap: { es: "Regla: En estilo indirecto la subordinada va con «что»; «который» toma el género de «дом» (masculino) y el instrumental que pide «перед»: «перед которым».\nAsí se ve: «Маша сказала, что мечтает о доме, перед которым будет бассейн.»", en: "Rule: In reported speech the subordinate clause goes with «что»; «который» takes the gender of «дом» (masculine) and the instrumental required by «перед»: «перед которым».\nLike this: 'Маша сказала, что мечтает о доме, перед которым будет бассейн.'" } },
      { id: "t28", difficulty: "hard", category: "gen",
        prompt: { es: "Corrige: «После уроком мы отдохнули.»", en: "Fix: «После уроком мы отдохнули.»" },
        answer: "После урока мы отдохнули.",
        accept: ["после урока мы отдохнули", "после урока мы отдохнули."],
        trap: { es: "Regla: «После» (después de) va con genitivo; «урок» es masculino y en genitivo acaba en -а: «после урока».\nAsí se ve: «После урока мы отдохнули.»", en: "Rule: «После» (after) goes with the genitive; «урок» is masculine and ends in -а in the genitive: «после урока».\nLike this: 'После урока мы отдохнули.'" } },
      { id: "t29", difficulty: "hard", category: "kotoryj",
        prompt: { es: "Corrige: «Это друг, с который я провёл лето.»", en: "Fix: «Это друг, с который я провёл лето.»" },
        answer: "Это друг, с которым я провёл лето.",
        accept: ["это друг, с которым я провёл лето", "это друг, с которым я провёл лето."],
        trap: { es: "Regla: «Который» toma el género de la palabra a la que se refiere («друг», masculino) y el caso que pide «с», el instrumental: «с которым».\nAsí se ve: «Это друг, с которым я провёл лето.»", en: "Rule: «Который» takes the gender of the word it refers to («друг», masculine) and the case required by «с», the instrumental: «с которым».\nLike this: 'Это друг, с которым я провёл лето.'" } },
      { id: "t30", difficulty: "hard", category: "instr",
        prompt: { es: "Traduce: «El amigo con quien pasé el verano trabaja como médico en la clínica.»", en: "Translate: «The friend with whom I spent the summer works as a doctor at the clinic.»" },
        answer: "Друг, с которым я провёл лето, работает врачом в поликлинике.",
        accept: ["друг, с которым я провёл лето, работает врачом в поликлинике", "друг, с которым я провёл лето, работает врачом в поликлинике."],
        trap: { es: "Regla: «Который» toma el instrumental que pide «с» («с которым») y «работать» dice la profesión en instrumental: «работает врачом».\nAsí se ve: «Друг, с которым я провёл лето, работает врачом в поликлинике.»", en: "Rule: «Который» takes the instrumental required by «с» («с которым») and «работать» names the profession in the instrumental: «работает врачом».\nLike this: 'Друг, с которым я провёл лето, работает врачом в поликлинике.'" } },
      { id: "t31", difficulty: "hard", category: "instr",
        prompt: { es: "Ordena y escribe:", en: "Order and write:" },
        answer: "Перед нашим домом бассейн.",
        accept: ["перед нашим домом бассейн", "перед нашим домом бассейн."],
        words: ["Перед", "нашим", "домом", "бассейн"],
        trap: { es: "Regla: «Перед» (delante de) dice dónde está algo y va con instrumental; «дом» es masculino y acaba en -ом: «перед нашим домом бассейн».\nAsí se ve: «Перед нашим домом бассейн.»", en: "Rule: «Перед» (in front of) says where something is and goes with the instrumental; «дом» is masculine and ends in -ом: «перед нашим домом бассейн».\nLike this: 'Перед нашим домом бассейн.'" } },
      { id: "t32", difficulty: "hard", category: "instr",
        prompt: { es: "Traduce: «Cada niño quiere ser el más fuerte y valiente.»", en: "Translate: «Every child wants to be the strongest and bravest.»" },
        answer: "Каждый мальчик хочет быть самым сильным и смелым.",
        accept: ["каждый мальчик хочет быть самым сильным и смелым", "каждый мальчик хочет быть самым сильным и смелым.", "Каждый ребёнок хочет быть самым сильным и смелым"],
        trap: { es: "Regla: «Самый» se declina como un adjetivo; con «быть» va en instrumental masculino «самым»: «хочет быть самым сильным».\nAsí se ve: «Каждый мальчик хочет быть самым сильным и смелым.»", en: "Rule: «Самый» declines like an adjective; with «быть» it goes in the masculine instrumental «самым»: «хочет быть самым сильным».\nLike this: 'Каждый мальчик хочет быть самым сильным и смелым.'" } },
      { id: "t33", difficulty: "hard", category: "connector",
        prompt: { es: "Corrige (estilo indirecto): «Маша сказала, что у вас будет экскурсия.»", en: "Fix (reported speech): «Маша сказала, что у вас будет экскурсия.»" },
        answer: "Маша сказала, что у нас будет экскурсия.",
        accept: ["маша сказала, что у нас будет экскурсия", "маша сказала, что у нас будет экскурсия."],
        trap: { es: "Regla: Al contar en estilo indirecto lo que otro dijo, los pronombres cambian según quien habla: «у вас» pasa a «у нас».\nAsí se ve: «Маша сказала, что у нас будет экскурсия.»", en: "Rule: When reporting what someone else said, the pronouns shift according to the speaker: «у вас» becomes «у нас».\nLike this: 'Маша сказала, что у нас будет экскурсия.'" } },
      { id: "t34", difficulty: "hard", category: "instr",
        prompt: { es: "Traduce: «Pushkin escribía sus poemas con pluma de ganso.»", en: "Translate: «Pushkin wrote his poems with a goose quill.»" },
        answer: "Пушкин писал свои стихи гусиным пером.",
        accept: ["пушкин писал свои стихи гусиным пером", "пушкин писал свои стихи гусиным пером."],
        trap: { es: "Regla: El instrumento con que se hace algo («чем?») va en instrumental sin preposición; «перо» es neutro y acaba en -ом: «писал гусиным пером».\nAsí se ve: «Пушкин писал свои стихи гусиным пером.»", en: "Rule: The tool something is done with («чем?») goes in the instrumental without a preposition; «перо» is neuter and ends in -ом: «писал гусиным пером».\nLike this: 'Пушкин писал свои стихи гусиным пером.'" } },
      { id: "t35", difficulty: "hard", category: "instr",
        prompt: { es: "Ordena y escribe:", en: "Order and write:" },
        answer: "Пирог с капустой и мороженое со свежей клубникой.",
        accept: ["пирог с капустой и мороженое со свежей клубникой", "пирог с капустой и мороженое со свежей клубникой.", "Мороженое со свежей клубникой и пирог с капустой"],
        words: ["Пирог", "с", "капустой", "и", "мороженое", "со", "свежей", "клубникой"],
        trap: { es: "Regla: Lo que algo lleva dentro se dice con «с» más instrumental; «капуста» es femenina («с капустой») y ante «св» la preposición se refuerza en «со» («со свежей клубникой»).\nAsí se ve: «Пирог с капустой и мороженое со свежей клубникой.»", en: "Rule: What something has inside is said with «с» plus the instrumental; «капуста» is feminine («с капустой») and before «св» the preposition becomes «со» («со свежей клубникой»).\nLike this: 'Пирог с капустой и мороженое со свежей клубникой.'" } },
    ],
  },
};
