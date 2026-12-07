import type { DorogaModule } from "./doroga1-grammar";

// ============================================================
//  FASE I · УРОК 6 — «Повторение (уроки 1–5)»
//  PDF: «Дорога в Россию 1», Урок 6 (pág. ~78).
//  Tipo: lección de REPASO y CONTROL (повторительная с элементами
//  контроля) — NO introduce gramática nueva; consolida los уроки 1–5.
//  Речевые образцы: los de los уроки 1–5, reagrupados.
//  Contenido consolidado (del MAPA + book-chapters + Уроки 1-5):
//    • Урок 1: Это (invariable); pronombres 3.ª (он/она/оно/они);
//      ИК-1 (afirmativo) / ИК-3 (pregunta sin palabra interrogativa).
//    • Урок 2: род (м/ж/с: cons/-й→м, -а/-я→ж, -о/-е→с);
//      одушевл./неодушевл. (Кто? vs Что?); ИК-2 (pregunta con palabra
//      interrogativa).
//    • Урок 3: притяжательные (мой/моя/моё/мои, твой/наш/ваш
//      declinables + его/её/их invariables); личные местоимения 1./2.ª
//      (я/ты/мы/вы + oposición tú/usted); союз «А» (contrastivo/
//      secuencial) vs «И» (copulativo).
//    • Урок 4: отрицание (не partícula / нет respuesta-ausencia /
//      «Это не аптека» / «не ... а ...»); обобщение рода + lugares
//      (incl. indeclinables метро/кафе/такси); императив (Дай(те)! /
//      Скажи(те)!, -й/-йте, -и/-ите, tú/usted); «Где?» (¿dónde?,
//      nominativo bloque + Здесь/Тут/Там); «Когда жарко?» (когда +
//      estados impersonales жарко/холодно/тепло, sin sujeto).
//    • Урок 5: множ. число (sustantivos: -ы/-и/-а/-я + regla
//      к,г,х,ж,ш,щ,ч→-и; posesivos: мои/твои/наши/ваши una forma
//      m=ж=с); Чей?/Чья?/Чьё?/Чьи? (con la COSA); I спряжение (знать:
//      я знаю / ты знаешь / …); «Как вас зовут? — Меня зовут…»
//      (зовут 3.ª pl + pron. acus. меня/тебя/вас/его/её/их).
//  Rol: ORDENA y CONTROLA el repertorio de la Fase I antes de pasar
//  al Урок 7, donde empiezan los casos (acusativo) y los adjetivos.
// ============================================================

export const L6_MODULE: DorogaModule = {
  id: "l6",
  book: 1,
  lesson: 6,
  fase: "I",
  urokTitleRu: "Повторение (уроки 1–5)",
  urokTitleEs: "Repaso (уроки 1–5)",
  skill: {
    es: "Consolidar la Fase I: identificar con «Это» (afirm. ИК-1 / pregunta ИК-3 / negativo).\nManejar género (м/ж/с) y animado/inanimado (Кто? vs Что?).\nUsar pronombres personales y posesivos (declinables e invariables) + Чей?/Чья?/Чьё?/Чьи?.\nFormar el plural nominativo (-ы/-и/-а/-я) y de posesivos (мои/твои/наши/ваши).\nNegar con «не»/«нет» y construir «не … а …»; localizar con «Где?»/«Когда?».\nPedir y ordenar con imperativos Дай(те)!/Скажи(те)!; conjugar «знать» y presentarse con «Как вас зовут?».\nEncadenar piezas con А (contrastivo) e И (copulativo) en mini-diálogos A1.",
    en: "Consolidate Phase I: identify with «Это» (affirm. ИК-1 / question ИК-3 / negative).\nHandle gender (m/f/n) and animate/inanimate (Кто? vs Что?).\nUse personal and possessive pronouns (declinable and invariable) + Чей?/Чья?/Чьё?/Чьи?.\nForm the nominative plural (-ы/-и/-а/-я) and possessive plural (мои/твои/наши/ваши).\nNegate with «не»/«нет» and build «не … а …»; locate with «Где?»/«Когда?».\nRequest and order with imperatives Дай(те)!/Скажи(те)!; conjugate «знать» and introduce with «Как вас зовут?».\nChain pieces with А (contrastive) and И (copulative) in A1 mini-dialogues.",
  },
  requires: ["l5"], // repasa todo lo acumulado en los уроки 1-5

  // ---------- 1. SUB-TARJETAS DE CONSOLIDACIÓN ----------
  subCards: [
    // ---- 6.1 Consolidación: identificación (Это + род + animacidad) ----
    {
      id: "l6-review-identity",
      ruleStructured: {
        lead: { es: "Consolidación Уроки 1-2: la construcción invariable «Это» identifica (Это Иван, Это аптека); род (м/ж/с) asigna género; одушевл./неодушевл. distingue Кто? (animado, persona) de Что? (inanimado, cosa); pronombres 3.ª он/она/оно/они; ИК-1 afirmativo / ИК-3 pregunta sin palabra interrogativa.", en: "Consolidation Lessons 1-2: the invariable 'Это' construction identifies (Это Иван, Это аптека); gender (m/f/n) assigns gender; animate/inanimate distinguishes Кто? (animate, person) from Что? (inanimate, thing); 3rd-person pronouns он/она/оно/они; ИК-1 affirmative / ИК-3 question without question word." },
        points: [
          { tag: { es: "Это (Урок 1)", en: "Это (Lesson 1)" }, text: { es: "Invariable: Это Иван, Это аптека, Это книги (singular o plural, m/ж/с).", en: "Invariable: Это Иван, Это аптека, Это книги (singular or plural, m/f/n)." } },
          { tag: { es: "род (Урок 2)", en: "gender (Lesson 2)" }, text: { es: "cons/-й→м (дом, музей); -а/-я→ж (аптека, книга); -о/-е→с (окно, море); indeclinables -о/-е (метро, кафе)→с.", en: "cons/-й→m (дом, музей); -а/-я→f (аптека, книга); -о/-е→n (окно, море); indeclinables -о/-е (метро, кафе)→n." } },
          { tag: { es: "одушевл./неодушевл.", en: "animate/inanimate" }, text: { es: "Кто это? (persona, animado) vs Что это? (cosa, inanimado).", en: "Кто это? (person, animate) vs Что это? (thing, inanimate)." } },
          { tag: { es: "pron. 3.ª (Урок 1)", en: "3rd pron. (Lesson 1)" }, text: { es: "он (м) / она (ж) / оно (с) / они (pl); reemplazan al sustantivo.", en: "он (m) / она (f) / оно (n) / они (pl); replace the noun." } },
          { tag: { es: "ИК-1 / ИК-3", en: "ИК-1 / ИК-3" }, text: { es: "ИК-1 afirmativo (Это аптека.) / ИК-3 pregunta sin palabra interr. (Это аптека?).", en: "ИК-1 affirmative (Это аптека.) / ИК-3 question no question word (Это аптека?)." } },
          { tag: { es: "triple", en: "triple" }, text: { es: "afirmativo «Это аптека.» / pregunta «Это аптека?» / negativo «Это не аптека.» (Урок 4).", en: "affirmative 'Это аптека.' / question 'Это аптека?' / negative 'Это не аптека.' (Lesson 4)." } },
        ],
      },
      title: {
        es: "Consolidación: identificación (Это + род + Кто/Что + pronombres 3.ª)",
        en: "Consolidation: identification (Это + gender + Кто/Что + 3rd-person pronouns)",
      },
      rule: {
        es: "Esta tarjeta consolida la base de la Fase I: la identificación. La construcción «Это» (Урок 1) es invariable —no cambia de género ni de número— y sirve para identificar cualquier sustantivo: «Это Иван» (persona, м), «Это аптека» (lugar, ж), «Это окно» (cosa, с), «Это книги» (cosa plural); «Это» es por sí mismo una forma neutra de identificación que no concierta con el sustantivo. El género (Урок 2) se asigna por la terminación: cons/-й→м (дом, музей, карандаш), -а/-я→ж (аптека, книга, семья), -о/-е→с (окно, море, упражнение), con la excepción de los indeclinables extranjerismos en -о/-е/-и (метро, кафе, такси), que son neutros por defecto y no se declinan. La oposición animado/inanimado (Урок 2) determina la pregunta: «Кто это?» (¿quién es?, para personas y animales animados) frente a «Что это?» (¿qué es?, para cosas inanimadas), de modo que «Кто это? —Это Анна» (persona) pero «Что это? —Это аптека» (cosa). Los pronombres de 3.ª persona «он/она/оно/они» (Урок 1) reemplazan al sustantivo y conservan su género: «Где Анна? —Она здесь» (Анна→она, ж), «Где Иван? —Он там» (Иван→он, м), «Где книги? —Они тут» (книги→они, plural). Las dos entonaciones de identificación son: ИК-1 (descendente) para el afirmativo «Это аптека.» (centro en «аптека», afirmación) e ИК-3 (ascendente) para la pregunta sin palabra interrogativa «Это аптека?» (centro en «аптека», duda); estas dos entonaciones, junto con la negación «Это не аптека.» del Урок 4, forman el triple afirmativo/pregunta/negativo que permite identificar, preguntar y negar. Esta base de identificación es la columna vertebral de la Fase I y el Урок 6 la repasa antes de pasar a los casos del Урок 7, donde el acusativo permitirá identificar el objeto directo («Я знаю Анну») y los adjetivos enriquecerán la descripción («Это новая книга»).",
        en: "This card consolidates the base of Phase I: identification. The 'Это' construction (Lesson 1) is invariable —it does not change in gender or number— and serves to identify any noun: 'Это Иван' (person, m), 'Это аптека' (place, f), 'Это окно' (thing, n), 'Это книги' (thing plural); 'Это' is itself a neutral identification form that does not agree with the noun. Gender (Lesson 2) is assigned by the ending: cons/-й→m (дом, музей, карандаш), -а/-я→f (аптека, книга, семья), -о/-е→n (окно, море, упражнение), with the exception of indeclinable loanwords in -о/-е/-и (метро, кафе, такси), which are neuter by default and do not decline. The animate/inanimate opposition (Lesson 2) determines the question: 'Кто это?' (who is it?, for persons and animate animals) versus 'Что это?' (what is it?, for inanimate things), so 'Кто это? —Это Анна' (person) but 'Что это? —Это аптека' (thing). The 3rd-person pronouns 'он/она/оно/они' (Lesson 1) replace the noun and keep its gender: 'Где Анна? —Она здесь' (Анна→она, f), 'Где Иван? —Он там' (Иван→он, m), 'Где книги? —Они тут' (книги→они, plural). The two identification intonations are: ИК-1 (descending) for the affirmative 'Это аптека.' (center on 'аптека', assertion) and ИК-3 (ascending) for the question without question word 'Это аптека?' (center on 'аптека', doubt); these two intonations, together with the negation 'Это не аптека.' from Lesson 4, form the affirmative/question/negative triple that allows identifying, asking and negating. This identification base is the backbone of Phase I and Lesson 6 reviews it before moving to the cases of Lesson 7, where the accusative will allow identifying the direct object ('Я знаю Анну') and adjectives will enrich the description ('Это новая книга').",
      },
      why: {
        es: "Esta tarjeta reagrupa tres piezas que tú ya manejas juntas en español sin darte cuenta. Cuando preguntas «¿quién es?» (persona) frente a «¿qué es?» (cosa), estás haciendo exactamente la oposición animado/inanimado del ruso: «Кто это?» (persona) frente a «Что это?» (cosa). Tu «quién» solo sirve para personas y tu «qué» para cosas — pues «Кто» y «Что» hacen el mismo corte. Cuando dices «él/ella» para no repetir el sustantivo, haces lo que el ruso hace con «он/она»: el pronombre conserva el género del sustantivo al que reemplaza («Анна→она», como «Ana→ella»). Y la construcción «Это» identifica sin concertar, como tu «este/esta» cuando lo usas suelto: «este es Iván», «esta es la farmacia» — el demostrativo basta y no cambia con el género del identificado.\n\nLo inevitable: el triple afirmativo/pregunta/negativo («Это аптека. / Это аптека? / Это не аптека.») es tu triple «es la farmacia. / ¿es la farmacia? / no es la farmacia.»: misma pieza identificadora, mismo alza de entonación para preguntar, misma negación «no» (= «не») para negar. Y los indeclinables «метро/кафе» son tus préstamos congelados: cuando el ruso no reconoce una palabra como propia, la deja sin flexionar, como tú dejas «wifi» o «sushi» sin género claro.",
        en: "This card regroups three pieces you already handle together in Spanish without noticing. When you ask «¿quién es?» (person) versus «¿qué es?» (thing), you're doing exactly the Russian animate/inanimate opposition: «Кто это?» (person) versus «Что это?» (thing). Your «quién» only serves for persons and your «qué» for things — well, «Кто» and «Что» make the same cut. When you say «él/ella» to avoid repeating the noun, you do what Russian does with «он/она»: the pronoun keeps the gender of the noun it replaces («Анна→она», like «Ana→ella»). And the «Это» construction identifies without agreeing, like your «este/esta» when used loosely: «este es Iván», «esta es la farmacia» — the demonstrative suffices and doesn't change with the identified thing's gender.\n\nThe inevitable part: the affirmative/question/negative triple («Это аптека. / Это аптека? / Это не аптека.») is your triple «es la farmacia. / ¿es la farmacia? / no es la farmacia.»: same identifier piece, same raised intonation to ask, same negation «no» (= «не») to negate. And the indeclinables «метро/кафе» are your frozen loans: when Russian doesn't recognize a word as its own, it leaves it uninflected, as you leave «wifi» or «sushi» with no clear gender.",
      },
      table: {
        caption: {
          es: "Consolidación identificación: Это + род + Кто/Что + pron. 3.ª",
          en: "Identification consolidation: Это + gender + Кто/Что + 3rd pron.",
        },
        headers: [
          { es: "pieza", en: "piece" },
          { es: "función", en: "function" },
          { es: "ejemplo", en: "example" },
          { es: "origen", en: "source" },
        ],
        rows: [
          { label: { es: "Это", en: "Это" }, cells: ["identificación invariable", "Это Иван / Это аптека", "Урок 1"] },
          { label: { es: "род", en: "gender" }, cells: ["clasifica sustantivo", "аптека(ж), музей(м), окно(с)", "Урок 2"] },
          { label: { es: "Кто? / Что?", en: "Кто? / Что?" }, cells: ["animado / inanimado", "Кто это? / Что это?", "Урок 2"] },
          { label: { es: "он/она/оно/они", en: "он/она/оно/они" }, cells: ["pron. 3.ª", "Анна→она, Иван→он", "Урок 1"] },
          { label: { es: "ИК-1 / ИК-3", en: "ИК-1 / ИК-3" }, cells: ["afirm. / pregunta", "Это аптека. / ?", "Уроки 1, 4"] },
        ],
      },
      examples: [
        { ru: "Это Иван. (afirmativo, ИК-1)", es: "Este es Iván.", en: "This is Ivan." },
        { ru: "Это аптека? (pregunta, ИК-3)", es: "¿Es la farmacia?", en: "Is this the pharmacy?" },
        { ru: "Кто это? —Это Анна. (persona)", es: "¿Quién es? —Es Ana.", en: "Who is this? —This is Anna." },
        { ru: "Что это? —Это метро. (cosa, indecl.)", es: "¿Qué es? —Es el metro.", en: "What is this? —This is the metro." },
        { ru: "Где Анна? —Она здесь. (pron. 3.ª ж)", es: "¿Dónde está Ana? —Está aquí.", en: "Where is Anna? —She is here." },
        { ru: "Это не аптека, а метро. (neg. + А)", es: "Esto no es la farmacia, sino el metro.", en: "This is not the pharmacy, but the metro." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa la pregunta.", en: "Complete the question." },
          ru: "___ аптека?",
          options: ["Это", "Это не", "Не", "Нет"],
          answer: "Это",
          explanation: { es: "Pregunta sin palabra interrogativa: «Это аптека?» (ИК-3 ascendente).", en: "Question without question word: 'Это аптека?' (ИК-3 ascending)." },
          trap: { es: "Trampa: la pregunta sube la entonación, sin añadir palabra; «не» la volvería negativa.", en: "Trap: the question raises intonation, adding no word; 'не' would make it negative." },
        },
        {
          prompt: { es: "Completa la pregunta («¿quién es?»).", en: "Complete the question ('who is it?')." },
          ru: "___ это?",
          options: ["Кто", "Что", "Где", "Когда"],
          answer: "Кто",
          explanation: { es: "«Кто» = quién (animado, persona); «Что» = qué (inanimado).", en: "'Кто' = who (animate, person); 'Что' = what (inanimate)." },
          trap: { es: "Trampa: para personas, Кто; para cosas, Что (Урок 2).", en: "Trap: for persons, Кто; for things, Что (Lesson 2)." },
        },
        {
          prompt: { es: "¿Cuál es su género?", en: "What is its gender?" },
          ru: "метро",
          options: ["с", "м", "ж", "нет рода"],
          answer: "с",
          explanation: { es: "«метро» (-о, extranjerismo) → с indeclinable (Урок 4).", en: "'метро' (-о, loanword) → n indeclinable (Lesson 4)." },
          trap: { es: "Trampa: «метро» es с indeclinable; no cambia en ningún caso.", en: "Trap: 'метро' is n indeclinable; it never changes." },
        },
        {
          prompt: { es: "Completa con el pronombre.", en: "Complete with the pronoun." },
          ru: "—___ здесь",
          options: ["Она", "Он", "Оно", "Они"],
          answer: "Она",
          explanation: { es: "«Анна» (ж) → она (pron. 3.ª ж).", en: "'Анна' (f) → она (3rd pron. f)." },
          trap: { es: "Trampa: «Анна» es ж → она; «он» sería м, «они» plural.", en: "Trap: 'Анна' is f → она; 'он' would be m, 'они' plural." },
        },
        {
          prompt: { es: "Completa con la conjunción.", en: "Complete with the conjunction." },
          ru: "Это не аптека, ___ метро.",
          options: ["а", "и", "но", "или"],
          answer: "а",
          explanation: { es: "«не ... а ...» (Урок 4); А contrastivo del Урок 3.", en: "'не ... а ...' (Lesson 4); contrastive А from Lesson 3." },
          trap: { es: "Trampa: la oposición «no X sino Y» usa а, no «но» ni «и».", en: "Trap: the 'not X but Y' opposition uses а, not 'но' nor 'и'." },
        },
        {
          prompt: { es: "Completa ambas frases.", en: "Complete both sentences." },
          ru: "___ аптека.",
          options: ["Это", "Этот", "Эта", "Эти"],
          answer: "Это",
          explanation: { es: "«Это» es invariable: Это Иван(м), Это аптека(ж), Это окно(с).", en: "'Это' is invariable: Это Иван(m), Это аптека(f), Это окно(n)." },
          trap: { es: "Trampa: «Это» no concierta; es forma neutra de identificación.", en: "Trap: 'Это' does not agree; it is a neutral identification form." },
        },
      ],
    },

    // ---- 6.2 Consolidación: posesión (posesivos + Чей + plural) ----
    {
      id: "l6-review-possession",
      ruleStructured: {
        lead: { es: "Consolidación Уроки 3, 5: posesivos declinables (мой/моя/моё/мои, твой/наш/ваш) + invariables (его/её/их); interrogativo Чей?/Чья?/Чьё?/Чьи? que concierta con la COSA; plural de sustantivos (-ы/-и/-а/-я, regla к,г,х,ж,ш,щ,ч→-и) y de posesivos (мои/твои/наши/ваши, una forma m=ж=с).", en: "Consolidation Lessons 3, 5: declinable possessives (мой/моя/моё/мои, твой/наш/ваш) + invariable (его/её/их); interrogative Чей?/Чья?/Чьё?/Чьи? agreeing with the THING; plural of nouns (-ы/-и/-а/-я, rule к,г,х,ж,ш,щ,ч→-и) and of possessives (мои/твои/наши/ваши, one form m=f=n)." },
        points: [
          { tag: { es: "poss sg (Урок 3)", en: "poss sg (Lesson 3)" }, text: { es: "мой(м)/моя(ж)/моё(с); твой/наш/ваш declinables; его/её/их invariables.", en: "мой(m)/моя(f)/моё(n); твой/наш/ваш declinable; его/её/их invariable." } },
          { tag: { es: "poss pl (Урок 5)", en: "poss pl (Lesson 5)" }, text: { es: "мои/твои/наши/ваши (una forma m=ж=с); его/её/их invariables.", en: "мои/твои/наши/ваши (one form m=f=n); его/её/их invariable." } },
          { tag: { es: "Чей? (Урок 5)", en: "Чей? (Lesson 5)" }, text: { es: "Чей(м)/Чья(ж)/Чьё(с)/Чьи(мн), concierta con la COSA, no el dueño.", en: "Чей(m)/Чья(f)/Чьё(n)/Чьи(pl), agrees with the THING, not the owner." } },
          { tag: { es: "pl sust. (Урок 5)", en: "noun pl (Lesson 5)" }, text: { es: "м cons→-ы (pero к,г,х,ж,ш,щ,ч→-и); ж -а/-я→-ы/-и; с -о→-а; с -е→-я.", en: "m cons→-ы (but к,г,х,ж,ш,щ,ч→-и); f -а/-я→-ы/-и; n -о→-а; n -е→-я." } },
          { tag: { es: "= Уроки 3+5", en: "= Lessons 3+5" }, text: { es: "Síntesis: Это (Урок 1) + poss (Урок 3) + Чей/plural (Урок 5).", en: "Synthesis: Это (Lesson 1) + poss (Lesson 3) + Чей/plural (Lesson 5)." } },
        ],
      },
      title: {
        es: "Consolidación: posesión (posesivos + Чей + множ. число)",
        en: "Consolidation: possession (possessives + Чей + plural)",
      },
      rule: {
        es: "Esta tarjeta consolida el sistema posesivo de la Fase I, que se construyó en dos tiempos: el Урок 3 introdujo los posesivos en singular y el Урок 5 añadió el plural y el interrogativo «Чей». Los posesivos declinables conciertan en género con la cosa poseída: en singular «мой» (м), «моя» (ж), «моё» (с), y lo mismo «твой/твоя/твоё», «наш/наша/наше», «ваш/ваша/ваше»; en plural, los tres géneros se neutralizan en una sola forma «мои/твои/наши/ваши»: «мои книги» (ж pl), «мои окна» (с pl), «мои столы» (м pl). Los posesivos «его» (su, de él), «её» (su, de ella) e «их» (su, de ellos) son invariables en singular y plural: «его книга / его книги / его окна», sin cambio. El interrogativo «Чей» (¿de quién?, ¿cuyo?) se declina como los posesivos y concierta en género y número con la COSA poseída (no con el dueño): «Чей это карандаш?» (м), «Чья это книга?» (ж), «Чьё это окно?» (с), «Чьи это книги?» (мн), con la respuesta en la misma forma (Мой/Моя/Моё/Мои). El plural de los sustantivos se forma por género: masculinos en consonante → -ы («стол→столы»), pero tras «к, г, х, ж, ш, щ, ч» → -и («ученик→ученики», «карандаш→карандаши», «книга→книги», regla ortográfica clave); masculinos en -й/-ь → -и («музей→музеи», «словарь→словари»); femeninos en -а/-я → -ы/-и («школа→школы», «семья→семьи»); neutros en -о → -а («окно→окна») y en -е/-ье → -я/-ья («море→моря», «платье→платья»). La combinación de todas estas piezas permite ya construir enunciados plurales completos: «Чьи это вещи? —Мои вещи.» (interrogativo pl + sustantivo pl + posesivo pl), «Это не мои книги, а твои.» (negación + plural + А contrastivo), mostrando cómo la posesión, el plural y la negación se integran en un sistema coherente que el Урок 6 ordena.",
        en: "This card consolidates the possessive system of Phase I, built in two stages: Lesson 3 introduced possessives in the singular and Lesson 5 added the plural and the interrogative 'Чей'. Declinable possessives agree in gender with the possessed thing: in the singular 'мой' (m), 'моя' (f), 'моё' (n), and likewise 'твой/твоя/твоё', 'наш/наша/наше', 'ваш/ваша/ваше'; in the plural, the three genders neutralize into a single form 'мои/твои/наши/ваши': 'мои книги' (f pl), 'мои окна' (n pl), 'мои столы' (m pl). The possessives 'его' (his), 'её' (her) and 'их' (their) are invariable in singular and plural: 'его книга / его книги / его окна', no change. The interrogative 'Чей' (whose?) declines like the possessives and agrees in gender and number with the POSSESSED thing (not the owner): 'Чей это карандаш?' (m), 'Чья это книга?' (f), 'Чьё это окно?' (n), 'Чьи это книги?' (pl), with the answer in the same form (Мой/Моя/Моё/Мои). The plural of nouns is formed by gender: masculines in a consonant → -ы ('стол→столы'), but after 'к, г, х, ж, ш, щ, ч' → -и ('ученик→ученики', 'карандаш→карандаши', 'книга→книги', key spelling rule); masculines in -й/-ь → -и ('музей→музеи', 'словарь→словари'); feminines in -а/-я → -ы/-и ('школа→школы', 'семья→семьи'); neuters in -о → -а ('окно→окна') and in -е/-ье → -я/-ья ('море→моря', 'платье→платья'). The combination of all these pieces already allows building complete plural utterances: 'Чьи это вещи? —Мои вещи.' (interrogative pl + noun pl + possessive pl), 'Это не мои книги, а твои.' (negation + plural + contrastive А), showing how possession, the plural and negation integrate into a coherent system that Lesson 6 orders.",
      },
      why: {
        es: "Esta tarjeta reagrupa lo que tú ya haces con «mi/mis», «tu/tus», «su/sus» y «nuestro/nuestra». En español el plural posesivo es una sola forma para todos los géneros: «mis libros», «mis casas», «mis coches» — ni género ni distinción. El ruso hace lo mismo: «мои книги», «мои окна», «мои столы», todos con «мои». Tu «mis» y el ruso «мои» son la misma cuenta: el plural neutraliza el género. Y «nuestro/nuestra» es el único posesivo español que cambia con el género del objeto, no del dueño — pues bien, «мой/моя/моё» es el equivalente ruso que también mira a la cosa: «моя книга» como «nuestra casa» (mira a «книга»/«casa»), no al dueño. «его/её/их» son tu «su/sus» invariable: «su libro / sus libros» no distingue él/ella/ellos, igual que «его/её/их» no distingue singular/plural.\n\nLo inevitable es la regla ortográfica del plural y la concordancia con la cosa. «Tras к,г,х,ж,ш,щ,ч → -и» es tu regla «tras -z → -ces»: una consonante que no se lleva con la desinencia normal se reescribe. «книга→книги», «карандаш→карандаши» funcionan como «lápiz→lápices», «luz→luces». Y «Чей это карандаш? —Мой» es «¿de quién es el lápiz? —Mío»: «Чей» y «Мой» miran al lápiz (masc), igual que «mío» mira a «lápiz». La trampa es hacer concordar «Чей» con el dueño: en español tampoco dirías «mía» por una dueña.",
        en: "This card regroups what you already do with «mi/mis», «tu/tus», «su/sus» and «nuestro/nuestra». In Spanish the possessive plural is a single form for all genders: «mis libros», «mis casas», «mis coches» — neither gender nor distinction. Russian does the same: «мои книги», «мои окна», «мои столы», all with «мои». Your «mis» and the Russian «мои» are the same accounting: the plural neutralizes gender. And «nuestro/nuestra» is the only Spanish possessive that changes with the object's gender, not the owner's — well, «мой/моя/моё» is the Russian equivalent that also looks at the thing: «моя книга» like «nuestra casa» (looks at «книга»/«casa»), not the owner. «его/её/их» are your invariable «su/sus»: «su libro / sus libros» doesn't distinguish he/she/they, just as «его/её/их» doesn't distinguish singular/plural.\n\nThe inevitable part is the plural spelling rule and agreement with the thing. «After к,г,х,ж,ш,щ,ч → -и» is your rule «after -z → -ces»: a consonant that doesn't fit with the normal ending is rewritten. «книга→книги», «карандаш→карандаши» work like «lápiz→lápices», «luz→luces». And «Чей это карандаш? —Мой» is «¿de quién es el lápiz? —Mío»: «Чей» and «Мой» look at the pencil (masc), just as «mío» looks at «lápiz». The trap is making «Чей» agree with the owner: in Spanish you wouldn't say «mía» for a female owner either.",
      },
      table: {
        caption: {
          es: "Consolidación posesión: poss sg/pl + Чей + plural sustantivos",
          en: "Possession consolidation: poss sg/pl + Чей + noun plural",
        },
        headers: [
          { es: "pieza", en: "piece" },
          { es: "forma", en: "form" },
          { es: "ejemplo", en: "example" },
          { es: "origen", en: "source" },
        ],
        rows: [
          { label: { es: "poss sg", en: "poss sg" }, cells: ["мой/моя/моё", "Это моя книга. (ж)", "Урок 3"] },
          { label: { es: "poss pl", en: "poss pl" }, cells: ["мои (m=ж=с)", "Это мои книги. (pl)", "Урок 5"] },
          { label: { es: "его/её/их", en: "его/её/их" }, cells: ["invariables", "его книга / его книги", "Урок 3"] },
          { label: { es: "Чей?/Чья?/Чьё?/Чьи?", en: "Чей?/Чья?/Чьё?/Чьи?" }, cells: ["con la COSA", "Чья это книга? —Моя.", "Урок 5"] },
          { label: { es: "pl sustantivos", en: "noun pl" }, cells: ["-ы/-и/-а/-я", "книги, карандаши, окна", "Урок 5"] },
        ],
      },
      examples: [
        { ru: "Это моя книга. (ж sg)", es: "Este es mi libro.", en: "This is my book." },
        { ru: "Это мои книги. (pl)", es: "Estos son mis libros.", en: "These are my books." },
        { ru: "Чья это книга? —Моя.", es: "¿De quién es este libro? —Mío.", en: "Whose book is this? —Mine." },
        { ru: "Чьи это вещи? —Наши.", es: "¿De quién son estas cosas? —Nuestras.", en: "Whose things are these? —Ours." },
        { ru: "Это его книги, а не её.", es: "Estos son sus libros (de él), no suyos (de ella).", en: "These are his books, not hers." },
        { ru: "Это не мои книги, а твои.", es: "Estos no son mis libros, sino tuyos.", en: "These are not my books, but yours." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa con el posesivo («mi»).", en: "Complete with the possessive ('my')." },
          ru: "Это ___ книга.",
          options: ["моя", "мой", "моё", "мои"],
          answer: "моя",
          explanation: { es: "«книга» ж → posesivo ж: моя (Урок 3).", en: "'книга' f → possessive f: моя (Lesson 3)." },
          trap: { es: "Trampa: «мой» es м; en ж es «моя».", en: "Trap: 'мой' is m; in f it is 'моя'." },
        },
        {
          prompt: { es: "Completa con el posesivo («mis»).", en: "Complete with the possessive ('my')." },
          ru: "Это ___ книги.",
          options: ["мои", "моя", "мой", "моё"],
          answer: "мои",
          explanation: { es: "Plural posesivo: мои (una forma m=ж=с, Урок 5).", en: "Possessive plural: мои (one form m=f=n, Lesson 5)." },
          trap: { es: "Trampa: en plural «мои» cubre los 3 géneros; no «моя книги».", en: "Trap: in plural 'мои' covers all 3 genders; not 'моя книги'." },
        },
        {
          prompt: { es: "Completa con el sustantivo que concuerda.", en: "Complete with the noun that agrees." },
          ru: "Чья это ___?",
          options: ["книга", "карандаш", "окно", "вещи"],
          answer: "книга",
          explanation: { es: "«Чья» concierta con cosa ж → книга.", en: "'Чья' agrees with thing f → книга." },
          trap: { es: "Trampa: «Чья» = ж; «книга» es ж; «Чей» sería м.", en: "Trap: 'Чья' = f; 'книга' is f; 'Чей' would be m." },
        },
        {
          prompt: { es: "Pasa a plural.", en: "Turn into the plural." },
          ru: "карандаш → ___",
          options: ["карандаши", "карандашы", "карандаша", "карандашей"],
          answer: "карандаши",
          explanation: { es: "Tras ш → -и (no -ы): карандаш→карандаши (Урок 5).", en: "After ш → -и (not -ы): карандаш→карандаши (Lesson 5)." },
          trap: { es: "Trampa: «карандашы» no existe; tras к,г,х,ж,ш,щ,ч → -и.", en: "Trap: 'карандашы' does not exist; after к,г,х,ж,ш,щ,ч → -и." },
        },
        {
          prompt: { es: "Completa con el posesivo («de él»).", en: "Complete with the possessive ('his')." },
          ru: "Это ___ книги.",
          options: ["его", "её", "егой", "егые"],
          answer: "его",
          explanation: { es: "«его» invariable: его книги (pl).", en: "'его' invariable: его книги (pl)." },
          trap: { es: "Trampa: «его» no cambia: его книга / его книги.", en: "Trap: 'его' does not change: его книга / его книги." },
        },
        {
          prompt: { es: "¿«Чей» concierta con el dueño o con el objeto?", en: "Does 'Чей' agree with the owner or with the object?" },
          ru: "Чей это карандаш?",
          options: ["con la cosa", "con el dueño", "con el contexto", "con el verbo"],
          answer: "con la cosa",
          explanation: { es: "«Чей» concierta con la COSA poseída, no con el dueño (Урок 5).", en: "'Чей' agrees with the POSSESSED thing, not the owner (Lesson 5)." },
          trap: { es: "TRAMPA: aunque el dueño sea mujer, «карандаш» м → Чей.", en: "TRAP: even if the owner is a woman, 'карандаш' m → Чей." },
        },
      ],
    },

    // ---- 6.3 Consolidación: preguntas, negación, conjugación ----
    {
      id: "l6-review-questions-negation",
      ruleStructured: {
        lead: { es: "Consolidación Уроки 2, 4, 5: las seis interrogativas A1 (Кто/Что/Где/Когда/Как/Чей), la negación (не partícula / нет respuesta-ausencia / «Это не» / «не ... а ...»), las entonaciones ИК-1/ИК-2/ИК-3, la conjunción А/И, la conjugación I спр «знать» y los estados impersonales (жарко/холодно/тепло).", en: "Consolidation Lessons 2, 4, 5: the six A1 interrogatives (Кто/Что/Где/Когда/Как/Чей), negation (не particle / нет response-absence / 'Это не' / 'не ... а ...'), the ИК-1/ИК-2/ИК-3 intonations, the А/И conjunction, the I conj conjugation 'знать' and impersonal states (жарко/холодно/тепло)." },
        points: [
          { tag: { es: "6 interrogativas", en: "6 interrogatives" }, text: { es: "Кто(У2)/Что(У2)/Где(У4, lugar)/Когда(У4, tiempo)/Как(У5, modo)/Чей(У5, posesión).", en: "Кто(L2)/Что(L2)/Где(L4, place)/Когда(L4, time)/Как(L5, manner)/Чей(L5, possession)." } },
          { tag: { es: "ИК-1/2/3", en: "ИК-1/2/3" }, text: { es: "ИК-1 afirmativo (Это аптека.); ИК-2 pregunta con palabra interr. (Где аптека?); ИК-3 pregunta sin palabra (Это аптека?).", en: "ИК-1 affirmative (Это аптека.); ИК-2 question with question word (Где аптека?); ИК-3 question without word (Это аптека?)." } },
          { tag: { es: "не / нет (У4)", en: "не / нет (L4)" }, text: { es: "«не» partícula (Это не аптека); «нет» respuesta/ausencia (—Нет.; Ивана нет).", en: "'не' particle (Это не аптека); 'нет' response/absence (—Нет.; Ивана нет)." } },
          { tag: { es: "не ... а ... (У4)", en: "не ... а ... (L4)" }, text: { es: "«Это не аптека, а метро» (no X, sino Y; А del Урок 3).", en: "'Это не аптека, а метро' (not X, but Y; А from Lesson 3)." } },
          { tag: { es: "I спр «знать» (У5)", en: "I conj 'знать' (L5)" }, text: { es: "я знаю / ты знаешь / он знает / мы знаем / вы знаете / они знают; «я не знаю».", en: "я знаю / ты знаешь / он знает / мы знаем / вы знаете / они знают; 'я не знаю'." } },
          { tag: { es: "estados impersonales", en: "impersonal states" }, text: { es: "жарко/холодно/тепло (sin sujeto, como «hace calor»): «Здесь жарко.» (У4).", en: "жарко/холодно/тепло (no subject, like 'hace calor'): 'Здесь жарко.' (L4)." } },
        ],
      },
      title: {
        es: "Consolidación: preguntas (6 interrogativas), negación, ИК-1/2/3, А/И, I спр «знать»",
        en: "Consolidation: questions (6 interrogatives), negation, ИК-1/2/3, А/И, I conj 'знать'",
      },
      rule: {
        es: "Esta tarjeta consolida el sistema de preguntas, la negación y la primera conjugación, piezas que se distribuyeron entre los Уроки 2, 4 y 5 y que el Урок 6 reagrupa. Las seis palabras interrogativas básicas de la Fase I son: «Кто» (quién, Урок 2, para personas animadas), «Что» (qué, Урок 2, para cosas inanimadas), «Где» (dónde, Урок 4, lugar), «Когда» (cuándo, Урок 4, tiempo), «Как» (cómo, Урок 5, modo) y «Чей» (de quién, Урок 5, posesión); estas seis cubren las preguntas básicas A1 y conviene memorizarlas juntas como un set. Las preguntas se dividen en dos tipos por la entonación: las preguntas CON palabra interrogativa usan ИК-2 (descendente, centro en la palabra interrogativa: «Где аптека?», «Кто это?») y las preguntas SIN palabra interrogativa usan ИК-3 (ascendente, centro en la palabra dudosa: «Это аптека?»), mientras que el afirmativo usa ИК-1 (descendente: «Это аптека.»). La negación se construye con dos piezas: «не», la partícula que precede a la palabra negada («Это не аптека», «Я не знаю»), y «нет», que es la respuesta «no» («—Это аптека? —Нет.») y la negación de ausencia («Ивана нет»); la construcción «не ... а ...» («Это не аптека, а метро») combina la negación con la А contrastiva del Урок 3 para oponer «no X, sino Y». La conjunción «А» (Урок 3) es contrastiva/secuencial («Это Иван, а это Анна» = este es Iván, y este es Ana, en oposición) y «И» es copulativa («Это Иван и Анна» = estos son Iván y Ana, juntos); distinguir А de И es clave porque cambian el sentido. La conjugación de «знать» (I спр, Урок 5) da el presente: «я знаю / ты знаешь / он знает / мы знаем / вы знаете / они знают», con una sola forma de presente (sin progresivo/habitual) y la negación «я не знаю» (combinando «не» del Урок 4 con la conjugación); esta frase es de las más útiles del A1. Los estados impersonales «жарко/холодно/тепло» (Урок 4) forman oraciones sin sujeto («Здесь жарко», aquí hace calor), como «hace calor» en español pero sin verbo, y se combinan con «Когда?» («Когда жарко?»). El Урок 6 reúne todas estas piezas para mostrar que forman un sistema: preguntar (6 interrogativas + ИК-2/ИК-3), negar (не/нет/не...а), afirmar (ИК-1) y conjugar («знать») son las herramientas comunicativas básicas que el Урок 7 desarrollará con los casos y los adjetivos.",
        en: "This card consolidates the question system, negation and the first conjugation, pieces distributed among Lessons 2, 4 and 5 that Lesson 6 regroups. The six basic interrogatives of Phase I are: 'Кто' (who, Lesson 2, for animate persons), 'Что' (what, Lesson 2, for inanimate things), 'Где' (where, Lesson 4, place), 'Когда' (when, Lesson 4, time), 'Как' (how, Lesson 5, manner) and 'Чей' (whose, Lesson 5, possession); these six cover the basic A1 questions and are worth memorizing together as a set. Questions divide into two types by intonation: questions WITH a question word use ИК-2 (descending, center on the question word: 'Где аптека?', 'Кто это?') and questions WITHOUT a question word use ИК-3 (ascending, center on the doubtful word: 'Это аптека?'), while the affirmative uses ИК-1 (descending: 'Это аптека.'). Negation is built with two pieces: 'не', the particle preceding the negated word ('Это не аптека', 'Я не знаю'), and 'нет', which is the response 'no' ('—Это аптека? —Нет.') and the absence negation ('Ивана нет'); the 'не ... а ...' construction ('Это не аптека, а метро') combines negation with contrastive А from Lesson 3 to oppose 'not X, but Y'. The conjunction 'А' (Lesson 3) is contrastive/sequential ('Это Иван, а это Анна' = this is Ivan, and this is Anna, in opposition) and 'И' is copulative ('Это Иван и Анна' = these are Ivan and Anna, together); distinguishing А from И is key because they change the meaning. The conjugation of 'знать' (I conj, Lesson 5) gives the present: 'я знаю / ты знаешь / он знает / мы знаем / вы знаете / они знают', with a single present form (no progressive/habitual) and the negation 'я не знаю' (combining 'не' from Lesson 4 with the conjugation); this phrase is among the most useful at A1. The impersonal states 'жарко/холодно/тепло' (Lesson 4) form subjectless sentences ('Здесь жарко', it's hot here), like 'hace calor' in Spanish but with no verb, and combine with 'Когда?' ('Когда жарко?'). Lesson 6 gathers all these pieces to show they form a system: asking (6 interrogatives + ИК-2/ИК-3), negating (не/нет/не...а), affirming (ИК-1) and conjugating ('знать') are the basic communicative tools that Lesson 7 will develop with cases and adjectives.",
      },
      why: {
        es: "Esta tarjeta reagrupa seis interrogativas que tú ya tienes en español: «quién/qué/dónde/cuándo/cómo/de quién». Son las mismas seis del ruso: «Кто/Что/Где/Когда/Как/Чей». Tu «dónde» pregunta lugar como «Где», tu «cuándo» tiempo como «Когда», tu «cómo» modo como «Как», tu «de quién» posesión como «Чей». Las dos lenguas cubren las mismas seis necesidades con seis palabras paralelas. Y las dos entonaciones también las tienes: subes la voz en «¿es la farmacia?» (sin palabra interrogativa, ИК-3) y la dejas caer en «¿dónde está?» (con palabra interrogativa, ИК-2), igual que el ruso. Solo sistematiza lo que haces por instinto.\n\nLo inevitable: «не/нет» reparte lo que tu «no» cubre solo —negar palabra («no es») vs responder («—¿es? —No.»)—. «не ... а ...» es tu «no X, sino Y» literal. La conjunción «А» (contrastiva) frente a «И» (copulativa) es tu «y» frente a «sino/pero»: «Иван и Анна» (juntos) como «Iván y Ana»; «Иван, а Анна» (oposición) como tu «Iván, y Ana». Y «я не знаю» es tu «no sé»: «знать» como «saber» + «не» como «no».",
        en: "This card regroups six interrogatives you already have in Spanish: «quién/qué/dónde/cuándo/cómo/de quién». They're the same six as Russian: «Кто/Что/Где/Когда/Как/Чей». Your «dónde» asks place like «Где», your «cuándo» time like «Когда», your «cómo» manner like «Как», your «de quién» possession like «Чей». Both languages cover the same six needs with six parallel words. And you also have both intonations: you raise your voice in «¿es la farmacia?» (no question word, ИК-3) and let it fall in «¿dónde está?» (with question word, ИК-2), just as in Russian. It only systematizes what you do by instinct.\n\nThe inevitable part: «не/нет» splits what your «no» covers alone — negating a word («no es») vs replying («—¿es? —No.»). «не ... а ...» is your «no X, sino Y» word for word. The conjunction «А» (contrastive) vs «И» (copulative) is your «y» vs «sino/pero»: «Иван и Анна» (together) like «Iván y Ana»; «Иван, а Анна» (opposition) like your «Iván, y Ana». And «я не знаю» is your «no sé»: «знать» like «saber» + «не» like «no».",
      },
      table: {
        caption: {
          es: "Consolidación: 6 interrogativas + negación + ИК-1/2/3 + А/И + I спр «знать»",
          en: "Consolidation: 6 interrogatives + negation + ИК-1/2/3 + А/И + I conj 'знать'",
        },
        headers: [
          { es: "pieza", en: "piece" },
          { es: "tipo", en: "type" },
          { es: "entonación", en: "intonation" },
          { es: "ejemplo", en: "example" },
        ],
        rows: [
          { label: { es: "Кто/Что", en: "Кто/Что" }, cells: ["persona/cosa", "ИК-2", "Кто это? / Что это?"] },
          { label: { es: "Где/Когда", en: "Где/Когда" }, cells: ["lugar/tiempo", "ИК-2", "Где аптека? / Когда жарко?"] },
          { label: { es: "Как/Чей", en: "Как/Чей" }, cells: ["modo/posesión", "ИК-2", "Как вас зовут? / Чья это книга?"] },
          { label: { es: "Это + ?", en: "Это + ?" }, cells: ["identificación", "ИК-3", "Это аптека?"] },
          { label: { es: "не / нет", en: "не / нет" }, cells: ["negación", "—", "Это не аптека. / —Нет."] },
          { label: { es: "I спр «знать»", en: "I conj 'знать'" }, cells: ["presente", "—", "я знаю / я не знаю"] },
        ],
      },
      examples: [
        { ru: "Где аптека? —Аптека там. (lugar, ИК-2)", es: "¿Dónde está la farmacia? —Está allí.", en: "Where is the pharmacy? —It's there." },
        { ru: "Когда жарко? —Летом. (tiempo + impersonal)", es: "¿Cuándo hace calor? —En verano.", en: "When is it hot? —In summer." },
        { ru: "Как вас зовут? —Меня зовут Анна. (modo)", es: "¿Cómo se llama? —Me llamo Ana.", en: "What's your name? —My name is Anna." },
        { ru: "Это аптека? —Нет, это не аптека, а метро. (ИК-3 + neg + А)", es: "¿Es la farmacia? —No, no es la farmacia, sino el metro.", en: "Is this the pharmacy? —No, it's not the pharmacy, but the metro." },
        { ru: "Я не знаю, где метро. (neg + conj + Где)", es: "No sé dónde está el metro.", en: "I don't know where the metro is." },
        { ru: "Это Иван, а это Анна. (А contrastivo)", es: "Este es Iván, y este es Ana.", en: "This is Ivan, and this is Anna." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa la pregunta («¿dónde está la farmacia?»).", en: "Complete the question ('where is the pharmacy?')." },
          ru: "___ аптека?",
          options: ["Где", "Когда", "Как", "Чей"],
          answer: "Где",
          explanation: { es: "«Где» = dónde (lugar, Урок 4).", en: "'Где' = where (place, Lesson 4)." },
          trap: { es: "Trampa: «Когда» = cuándo (tiempo); lugar → Где.", en: "Trap: 'Когда' = when (time); place → Где." },
        },
        {
          prompt: { es: "Completa con la negación.", en: "Complete with the negation." },
          ru: "Это ___ аптека.",
          options: ["не", "нет", "ни", "а"],
          answer: "не",
          explanation: { es: "«не» niega el sustantivo dentro de la frase (Урок 4).", en: "'не' negates the noun within the sentence (Lesson 4)." },
          trap: { es: "Trampa: «нет» es respuesta/ausencia; aquí niega una palabra → «не».", en: "Trap: 'нет' is response/absence; here a word is negated → 'не'." },
        },
        {
          prompt: { es: "Completa con la negación.", en: "Complete with the negation." },
          ru: "Я ___ знаю.",
          options: ["не", "нет", "ни", "а"],
          answer: "не",
          explanation: { es: "«не» delante del verbo: «я не знаю» (Урок 4+5).", en: "'не' before the verb: 'я не знаю' (Lesson 4+5)." },
          trap: { es: "Trampa: la negación del verbo usa «не» (no «нет»).", en: "Trap: verb negation uses 'не' (not 'нет')." },
        },
        {
          prompt: { es: "Completa con la conjunción.", en: "Complete with the conjunction." },
          ru: "Это Иван, ___ это Анна.",
          options: ["а", "и", "но", "или"],
          answer: "а",
          explanation: { es: "А contrastivo/secuencial: «Это Иван, а это Анна» (Урок 3).", en: "Contrastive/sequential А: 'Это Иван, а это Анна' (Lesson 3)." },
          trap: { es: "Trampa: «и» copular sería «Это Иван и Анна» (juntos); aquí oposición → а.", en: "Trap: copulative 'и' would be 'Это Иван и Анна' (together); here opposition → а." },
        },
        {
          prompt: { es: "Completa con «знать» en presente.", en: "Complete with 'знать' in the present." },
          ru: "они ___",
          options: ["знают", "знает", "знаю", "знаете"],
          answer: "знают",
          explanation: { es: "3.ª pl I спр: они знают (-ют, Урок 5).", en: "3rd pl I conj: они знают (-ют, Lesson 5)." },
          trap: { es: "Trampa: 3.ª pl es -ют (они знают); -ет es 3.ª sg (он).", en: "Trap: 3rd pl is -ют (они знают); -ет is 3rd sg (он)." },
        },
        {
          prompt: { es: "Completa la pregunta («¿cuándo hace calor?»).", en: "Complete the question ('when is it hot?')." },
          ru: "___ жарко?",
          options: ["Когда", "Где", "Как", "Чей"],
          answer: "Когда",
          explanation: { es: "«Когда» = cuándo (tiempo, Урок 4).", en: "'Когда' = when (time, Lesson 4)." },
          trap: { es: "Trampa: «Где» = dónde (lugar); tiempo → Когда.", en: "Trap: 'Где' = where (place); time → Когда." },
        },
      ],
    },

    // ---- 6.4 Consolidación: comunicación (imperativo + presentación) ----
    {
      id: "l6-review-communication",
      ruleStructured: {
        lead: { es: "Consolidación Уроки 4, 5: el imperativo Дай(те)!/Скажи(те)! (tú/usted, -те) + «пожалуйста» + objeto; la presentación «Как вас зовут? — Меня зовут…» (зовут 3.ª pl + pron. acus. меня/тебя/вас/его/её/их); la oposición tú/usted (ты/вы); y la frase de supervivencia «я не знаю».", en: "Consolidation Lessons 4, 5: the imperative Дай(те)!/Скажи(те)! (tú/usted, -те) + 'пожалуйста' + object; the introduction 'Как вас зовут? — Меня зовут…' (зовут 3rd pl + acc. pronoun меня/тебя/вас/его/её/их); the tú/usted opposition (ты/вы); and the survival phrase 'я не знаю'." },
        points: [
          { tag: { es: "Дай(те)! (У4)", en: "Дай(те)! (L4)" }, text: { es: "«дать»: Дай (tú) / Дайте (usted, -те); + «пожалуйста» + objeto (ручку).", en: "'дать': Дай (tú) / Дайте (usted, -те); + 'пожалуйста' + object (ручку)." } },
          { tag: { es: "Скажи(те)! (У4)", en: "Скажи(те)! (L4)" }, text: { es: "«сказать»: Скажи (tú) / Скажите (usted, -ите); «Скажите, где метро?»", en: "'сказать': Скажи (tú) / Скажите (usted, -ite); 'Скажите, где метро?'" } },
          { tag: { es: "tú/usted", en: "tú/usted" }, text: { es: "base (Дай/Скажи) = tú; +те (Дайте/Скажите) = usted/pl; paralelo a ты/вы (У3).", en: "base (Дай/Скажи) = tú; +те (Дайте/Скажите) = usted/pl; parallel to ты/вы (L3)." } },
          { tag: { es: "Как зовут (У5)", en: "Как зовут (L5)" }, text: { es: "«Как + тебя/вас + зовут?» (tú/usted); «Меня зовут + nombre».", en: "'Как + тебя/вас + зовут?' (tú/usted); 'Меня зовут + name'." } },
          { tag: { es: "pron. acus. (У5)", en: "acc. pron. (L5)" }, text: { es: "меня/тебя/вас/его/её/нас/их (bloque); declinación plena en У12.", en: "меня/тебя/вас/его/её/нас/их (block); full declension in L12." } },
          { tag: { es: "«пожалуйста»", en: "«пожалуйста»" }, text: { es: "Por favor; posición libre (inicio/medio/final) para cortesía.", en: "Please; free position (start/middle/end) for politeness." } },
        ],
      },
      title: {
        es: "Consolidación: comunicación (imperativo + «Как вас зовут?» + tú/usted)",
        en: "Consolidation: communication (imperative + 'Как вас зовут?' + tú/usted)",
      },
      rule: {
        es: "Esta tarjeta consolida las herramientas comunicativas prácticas de la Fase I: el imperativo y la presentación. El imperativo (Урок 4) se introdujo con dos verbos de supervivencia: «дать» (dar) → «Дай!» (tú) / «Дайте!» (usted, con el sufijo «-те») y «сказать» (decir) → «Скажи!» (tú) / «Скажите!» (usted, con «-ите»); la oposición tú/usted sigue el patrón de los pronombres ты/вы (Урок 3) y de la conjugación «ты знаешь / вы знаете» (Урок 5): la base simple es la forma de tú y el sufijo «-те» marca el formal/plural. El imperativo se combina con un objeto («Дай, пожалуйста, ручку» — el objeto «ручку» es el acusativo de «ручка», enseñado como bloque en el Урок 4, cuyo caso pleno llega en el Урок 7) y con «пожалуйста» (por favor), que tiene posición libre: «Пожалуйста, дайте ручку», «Дайте, пожалуйста, ручку», «Дайте ручку, пожалуйста». La fórmula de presentación «Как вас зовут? — Меня зовут…» (Урок 5) combina la palabra interrogativa de modo «Как» (cómo), el pronombre acusativo «вас/тебя» (a usted/te) y la forma verbal impersonal «зовут» (3.ª plural de «звать», «le llaman»), una construcción sin sujeto que el ruso prefiere al reflexivo español «se llama»; la respuesta «Меня зовут Виктор» usa «меня» (acusativo de «я») + «зовут» + el nombre. Los pronombres acusativos introducidos como bloque en el Урок 5 son: «меня» (me), «тебя» (te, tú), «вас» (a usted/es), «его» (lo), «её» (la), «нас» (nos), «их» (los); su declinación plena llega en el Урок 12, pero aparecen ya en la fórmula fija «меня/тебя/вас зовут». La oposición tú/usted atraviesa toda la Fase I y se marca de cuatro maneras paralelas: en el pronombre (ты/вы, Урок 3), en el posesivo (твой/ваш, Урок 3), en el imperativo (Дай/Дайте, Урок 4) y en la conjugación (ты знаешь/вы знаете, Урок 5) y en la presentación (Как тебя/вас зовут?, Урок 5); esta coherencia permite al alumno elegir el tratamiento una sola vez y aplicarlo en todos los sistemas. La frase «я не знаю» (Урок 5) cierra el repertorio comunicativo como pieza de supervivencia. Un mini-diálogo típico de la Fase I combina todas estas piezas: «—Как вас зовут? —Меня зовут Виктор. —Скажите, пожалуйста, где аптека? —Я не знаю. А Анна знает.»",
        en: "This card consolidates the practical communicative tools of Phase I: the imperative and the introduction. The imperative (Lesson 4) was introduced with two survival verbs: 'дать' (to give) → 'Дай!' (tú) / 'Дайте!' (usted, with the suffix '-те') and 'сказать' (to say) → 'Скажи!' (tú) / 'Скажите!' (usted, with '-ите'); the tú/usted opposition follows the pattern of pronouns ты/вы (Lesson 3) and of the conjugation 'ты знаешь / вы знаете' (Lesson 5): the simple base is the tú form and the suffix '-те' marks formal/plural. The imperative combines with an object ('Дай, пожалуйста, ручку' — the object 'ручку' is the accusative of 'ручка', taught as a block in Lesson 4, whose full case arrives in Lesson 7) and with 'пожалуйста' (please), which has free position: 'Пожалуйста, дайте ручку', 'Дайте, пожалуйста, ручку', 'Дайте ручку, пожалуйста'. The introduction formula 'Как вас зовут? — Меня зовут…' (Lesson 5) combines the manner interrogative 'Как' (how), the accusative pronoun 'вас/тебя' (you) and the impersonal verb form 'зовут' (3rd plural of 'звать', 'they call you'), a subjectless construction Russian prefers to the Spanish reflexive 'se llama'; the answer 'Меня зовут Виктор' uses 'меня' (accusative of 'я') + 'зовут' + the name. The accusative pronouns introduced as a block in Lesson 5 are: 'меня' (me), 'тебя' (you, tú), 'вас' (you, usted/es), 'его' (him), 'её' (her), 'нас' (us), 'их' (them); their full declension arrives in Lesson 12, but they already appear in the fixed formula 'меня/тебя/вас зовут'. The tú/usted opposition runs through all of Phase I and is marked in four parallel ways: in the pronoun (ты/вы, Lesson 3), in the possessive (твой/ваш, Lesson 3), in the imperative (Дай/Дайте, Lesson 4) and in the conjugation (ты знаешь/вы знаете, Lesson 5) and in the introduction (Как тебя/вас зовут?, Lesson 5); this coherence allows the learner to choose address once and apply it across all systems. The phrase 'я не знаю' (Lesson 5) closes the communicative repertoire as a survival piece. A typical Phase I mini-dialogue combines all these pieces: '—Как вас зовут? —Меня зовут Виктор. —Скажите, пожалуйста, где аптека? —Я не знаю. А Анна знает.'",
      },
      why: {
        es: "Esta tarjeta reagrupa las dos herramientas comunicativas más útiles de la Fase I y las une por un hilo que tú ya conoces: la oposición tú/usted. En español cada vez que pasas de tú a usted cambias algo del verbo: «da→dé», «di→diga», «sabes→sabe», «te llamas→se llama». Son cuatro sistemas distintos (imperativo, conjugación, pronombre, presentación) que marcan el mismo corte. El ruso hace lo mismo en sus cuatro sistemas paralelos: «Дай→Дайте», «ты знаешь→вы знаете», «ты→вы», «Как тебя зовут?→Как вас зовут?». Tu «da/dé» y el ruso «Дай/Дайте» son el mismo trabajo: separar el trato informal del formal con una marca en el verbo. La marca rusa es el sufijo «-те» (en imperativo y conjugación); la tuya es el cambio de persona (2.ª→3.ª) o de forma (da→dé).\n\nLo inevitable: «Как вас зовут?» es tu «¿cómo le llaman?» literal, no tu «¿cómo se llama?» reflexivo: «меня зовут Виктор» = «me llaman Víctor», con pronombre acusativo («меня»=«me») y verbo en 3.ª plural sin sujeto («зовут»=«llaman»). El ruso eligió la versión impersonal; el español, la reflexiva. «пожалуйста» es tu «por favor» con posición libre. Y «я не знаю» es tu «no sé»: la pieza de supervivencia que combina conjugación («знать» como «saber») y negación («не» como «no»).",
        en: "This card regroups the two most useful communicative tools of Phase I and ties them by a thread you already know: the tú/usted opposition. In Spanish every time you move from tú to usted you change something in the verb: «da→dé», «di→diga», «sabes→sabe», «te llamas→se llama». Four distinct systems (imperative, conjugation, pronoun, presentation) mark the same cut. Russian does the same in its four parallel systems: «Дай→Дайте», «ты знаешь→вы знаете», «ты→вы», «Как тебя зовут?→Как вас зовут?». Your «da/dé» and the Russian «Дай/Дайте» are the same job: separating informal from formal address with a mark in the verb. The Russian mark is the suffix «-те» (in imperative and conjugation); yours is the change of person (2nd→3rd) or form (da→dé).\n\nThe inevitable part: «Как вас зовут?» is your «¿cómo le llaman?» word for word, not your reflexive «¿cómo se llama?»: «меня зовут Виктор» = «me llaman Víctor», with accusative pronoun («меня»=«me») and 3rd plural verb with no subject («зовут»=«llaman»). Russian chose the impersonal version; Spanish chose the reflexive. «пожалуйста» is your «por favor» with free position. And «я не знаю» is your «no sé»: the survival piece combining conjugation («знать» like «saber») and negation («не» like «no»).",
      },
      table: {
        caption: {
          es: "Consolidación comunicación: imperativo + «Как зовут» + tú/usted",
          en: "Communication consolidation: imperative + 'Как зовут' + tú/usted",
        },
        headers: [
          { es: "pieza", en: "piece" },
          { es: "tú", en: "tú" },
          { es: "usted", en: "usted" },
          { es: "origen", en: "source" },
        ],
        rows: [
          { label: { es: "imperativo «дать»", en: "imperative 'дать'" }, cells: ["Дай", "Дайте (-те)", "Урок 4"] },
          { label: { es: "imperativo «сказать»", en: "imperative 'сказать'" }, cells: ["Скажи", "Скажите (-ите)", "Урок 4"] },
          { label: { es: "presentación", en: "introduction" }, cells: ["Как тебя зовут?", "Как вас зовут?", "Урок 5"] },
          { label: { es: "respuesta", en: "answer" }, cells: ["Меня зовут…", "Меня зовут…", "Урок 5"] },
          { label: { es: "conjugación", en: "conjugation" }, cells: ["ты знаешь", "вы знаете", "Урок 5"] },
        ],
      },
      examples: [
        { ru: "Дайте, пожалуйста, ручку. (usted)", es: "Déme, por favor, el bolígrafo.", en: "Give me the pen, please." },
        { ru: "Дай, пожалуйста, ручку. (tú)", es: "Dame, por favor, el bolígrafo.", en: "Give me the pen, please. (tú)" },
        { ru: "Как вас зовут? —Меня зовут Виктор.", es: "¿Cómo se llama? —Me llamo Víctor.", en: "What's your name? —My name is Victor." },
        { ru: "Как тебя зовут? —Меня зовут Анна.", es: "¿Cómo te llamas? —Me llamo Ana.", en: "What's your name? —My name is Anna." },
        { ru: "Скажите, пожалуйста, где аптека?", es: "Dígame, por favor, ¿dónde está la farmacia?", en: "Tell me, please, where is the pharmacy?" },
        { ru: "Я не знаю. А Анна знает.", es: "No lo sé. Pero Ana sí.", en: "I don't know. But Anna does." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa el imperativo (usted: «déme»).", en: "Complete the imperative (formal: 'give me')." },
          ru: "___, пожалуйста, ручку.",
          options: ["Дайте", "Дай", "Скажи", "Скажите"],
          answer: "Дайте",
          explanation: { es: "«дать» + usted → Дайте (-те, Урок 4).", en: "'дать' + usted → Дайте (-те, Lesson 4)." },
          trap: { es: "Trampa: «Дай» es tú; «Дайте» es usted (+те).", en: "Trap: 'Дай' is tú; 'Дайте' is usted (+те)." },
        },
        {
          prompt: { es: "Completa la pregunta («¿cómo se llama usted?»).", en: "Complete the question ('what is your name?', formal)." },
          ru: "___ вас зовут?",
          options: ["Как", "Что", "Кто", "Где"],
          answer: "Как",
          explanation: { es: "«Как» = cómo (Урок 5).", en: "'Как' = how (Lesson 5)." },
          trap: { es: "Trampa: «Что» no encaja; se pregunta por el modo → Как.", en: "Trap: 'Что' does not fit; one asks for manner → Как." },
        },
        {
          prompt: { es: "Completa («me llamo»).", en: "Complete ('my name is')." },
          ru: "___ зовут Виктор.",
          options: ["Меня", "Мне", "Я", "Моё"],
          answer: "Меня",
          explanation: { es: "«меня» (acus. de «я») + зовут (Урок 5).", en: "'меня' (acc. of 'я') + зовут (Lesson 5)." },
          trap: { es: "Trampa: «Мне» es dativo; el acusativo de «я» es «меня».", en: "Trap: 'Мне' is dative; the accusative of 'я' is 'меня'." },
        },
        {
          prompt: { es: "Completa la pregunta (informal: «tú»).", en: "Complete the question (informal: 'tú')." },
          ru: "Как ___ зовут?",
          options: ["тебя", "вас", "его", "её"],
          answer: "тебя",
          explanation: { es: "tú → «тебя» (acus.): Как тебя зовут? (Урок 5).", en: "tú → 'тебя' (acc.): Как тебя зовут? (Lesson 5)." },
          trap: { es: "Trampa: «вас» es usted; tú es «тебя».", en: "Trap: 'вас' is usted; tú is 'тебя'." },
        },
        {
          prompt: { es: "Completa con «metro».", en: "Complete with 'metro'." },
          ru: "Скажите, пожалуйста, где ___?",
          options: ["метро", "метры", "метра", "метру"],
          answer: "метро",
          explanation: { es: "«метро» indeclinable: Где метро? (Урок 4).", en: "'метро' indeclinable: Где метро? (Lesson 4)." },
          trap: { es: "Trampa: «метро» no cambia; «метры» no existe.", en: "Trap: 'метро' does not change; 'метры' does not exist." },
        },
        {
          prompt: { es: "Completa con la negación.", en: "Complete with the negation." },
          ru: "Я ___ знаю, где аптека.",
          options: ["не", "нет", "ни", "а"],
          answer: "не",
          explanation: { es: "«не» delante del verbo: «я не знаю» (Урок 4+5).", en: "'не' before the verb: 'я не знаю' (Lesson 4+5)." },
          trap: { es: "Trampa: la negación del verbo usa «не» (no «нет»).", en: "Trap: verb negation uses 'не' (not 'нет')." },
        },
      ],
    },
  ],

  // ---------- 2. FÓRMULAS (речевые образцы consolidados) ----------
  formulas: [
    {
      id: "l6-f-identification",
      title: {
        es: "Identificación: Кто это? Что это? Это Иван. (Это + род + animacidad)",
        en: "Identification: Кто это? Что это? Это Иван. (Это + gender + animacy)",
      },
      patternRu: "{Кто/Что} это? — Это + {sustantivo/nombre}.",
      pattern: {
        es: "Consolidación Уроки 1-2: «Кто это?» (¿quién es?, persona animada) / «Что это?» (¿qué es?, cosa inanimada) + construcción invariable «Это» + sustantivo. ИК-2 (con palabra interrogativa) / ИК-1 (afirmativo).",
        en: "Consolidation Lessons 1-2: 'Кто это?' (who is it?, animate person) / 'Что это?' (what is it?, inanimate thing) + invariable 'Это' construction + noun. ИК-2 (with question word) / ИК-1 (affirmative).",
      },
      slots: [
        { es: "Кто? (persona) / Что? (cosa)", en: "Кто? (person) / Что? (thing)" },
        { es: "это (invariable)", en: "это (invariable)" },
        { es: "respuesta: Это + sustantivo/nombre", en: "answer: Это + noun/name" },
      ],
      examples: [
        { ru: "Кто это? —Это Анна. (persona)", es: "¿Quién es? —Es Ana.", en: "Who is this? —This is Anna." },
        { ru: "Что это? —Это аптека. (cosa)", es: "¿Qué es? —Es la farmacia.", en: "What is this? —This is the pharmacy." },
        { ru: "Это Иван. (afirmativo, ИК-1)", es: "Este es Iván.", en: "This is Ivan." },
        { ru: "Это метро. (indeclinable, с)", es: "Es el metro.", en: "This is the metro." },
      ],
      // Sin linkTheory: base de la Fase I (Уроки 1-2)
    },
    {
      id: "l6-f-possession",
      title: {
        es: "Posesión: Это моя книга. Чья это книга? —Моя. Чьи это вещи? —Мои. (poss + Чей + plural)",
        en: "Possession: Это моя книга. Чья это книга? —Моя. Чьи это вещи? —Мои. (poss + Чей + plural)",
      },
      patternRu: "{Чей/Чья/Чьё/Чьи} + это + {sustantivo}? — {Мой/Моя/Моё/Мои}. / Это + {poss} + {sustantivo}.",
      pattern: {
        es: "Consolidación Уроки 3, 5: posesivos declinables (мой/моя/моё/мои) e invariables (его/её/их); interrogativo Чей/Чья/Чьё/Чьи que concierta con la COSA; plural de sustantivos (-ы/-и/-а/-я) y de posesivos (мои, una forma m=ж=с).",
        en: "Consolidation Lessons 3, 5: declinable possessives (мой/моя/моё/мои) and invariable (его/её/их); interrogative Чей/Чья/Чьё/Чьи agreeing with the THING; plural of nouns (-ы/-и/-а/-я) and of possessives (мои, one form m=f=n).",
      },
      slots: [
        { es: "Чей/Чья/Чьё/Чьи (con la COSA)", en: "Чей/Чья/Чьё/Чьи (with the THING)" },
        { es: "это (invariable)", en: "это (invariable)" },
        { es: "sustantivo (sg o pl)", en: "noun (sg or pl)" },
        { es: "respuesta: Мой/Моя/Моё/Мои", en: "answer: Мой/Моя/Моё/Мои" },
      ],
      examples: [
        { ru: "Это моя книга. (ж sg)", es: "Este es mi libro.", en: "This is my book." },
        { ru: "Чья это книга? —Моя. (ж)", es: "¿De quién es este libro? —Mío.", en: "Whose book is this? —Mine." },
        { ru: "Чьи это вещи? —Мои. (pl)", es: "¿De quién son estas cosas? —Mías.", en: "Whose things are these? —Mine." },
        { ru: "Это его книги, а не её. (invariable + А)", es: "Estos son sus libros (de él), no suyos (de ella).", en: "These are his books, not hers." },
      ],
      // Sin linkTheory: el genitivo de posesión llega en Урок 12
    },
    {
      id: "l6-f-questions-negation",
      title: {
        es: "Preguntas y negación: Где аптека? Это не аптека, а метро. Когда жарко?",
        en: "Questions and negation: Где аптека? Это не аптека, а метро. Когда жарко?",
      },
      patternRu: "{Где/Когда/Как} + {sustantivo}? / Это + не + {sust} + а + {sust}. / Когда + {жарко/холодно}?",
      pattern: {
        es: "Consolidación Уроки 2, 4, 5: las seis interrogativas A1 (Кто/Что/Где/Когда/Как/Чей) con ИК-2; pregunta sin palabra interrogativa «Это аптека?» (ИК-3); negación «не» (partícula) / «нет» (respuesta/ausencia) / «Это не аптека» / «не ... а ...»; estados impersonales (жарко/холодно/тепло).",
        en: "Consolidation Lessons 2, 4, 5: the six A1 interrogatives (Кто/Что/Где/Когда/Как/Чей) with ИК-2; question without question word 'Это аптека?' (ИК-3); negation 'не' (particle) / 'нет' (response/absence) / 'Это не аптека' / 'не ... а ...'; impersonal states (жарко/холодно/тепло).",
      },
      slots: [
        { es: "interrogativa: Где/Когда/Как (ИК-2)", en: "interrogative: Где/Когда/Как (ИК-2)" },
        { es: "[Это + не + sust + а + sust] (negación + А)", en: "[Это + не + noun + а + noun] (negation + А)" },
        { es: "[Когда + жарко/холодно?] (impersonal)", en: "[Когда + жарко/холодно?] (impersonal)" },
      ],
      examples: [
        { ru: "Где аптека? —Аптека там.", es: "¿Dónde está la farmacia? —Está allí.", en: "Where is the pharmacy? —It's there." },
        { ru: "Это не аптека, а метро.", es: "Esto no es la farmacia, sino el metro.", en: "This is not the pharmacy, but the metro." },
        { ru: "Когда жарко? —Летом.", es: "¿Cuándo hace calor? —En verano.", en: "When is it hot? —In summer." },
        { ru: "Это аптека? —Нет, это не аптека.", es: "¿Es la farmacia? —No, no es la farmacia.", en: "Is this the pharmacy? —No, it's not the pharmacy." },
      ],
      // Sin linkTheory
    },
    {
      id: "l6-f-communication",
      title: {
        es: "Comunicación: Как вас зовут? —Меня зовут Виктор. Дайте, пожалуйста, ручку. Я не знаю. (imperativo + presentación + знать)",
        en: "Communication: Как вас зовут? —Меня зовут Виктор. Дайте, пожалуйста, ручку. Я не знаю. (imperative + introduction + знать)",
      },
      patternRu: "Как + {тебя/вас} + зовут? — Меня зовут + {nombre}. / {Дай/Дайте/Скажи/Скажите} + пожалуйста + {objeto}. / Я + не + знаю.",
      pattern: {
        es: "Consolidación Уроки 4-5: presentación «Как + тебя/вас + зовут? — Меня зовут…» (зовут 3.ª pl + pron. acus.); imperativo Дай(те)!/Скажи(те)! (tú/usted, -те) + «пожалуйста» + objeto; conjugación I спр «знать» + «я не знаю». La oposición tú/usted atraviesa los tres sistemas.",
        en: "Consolidation Lessons 4-5: introduction 'Как + тебя/вас + зовут? — Меня зовут…' (зовут 3rd pl + acc. pronoun); imperative Дай(те)!/Скажи(те)! (tú/usted, -те) + 'пожалуйста' + object; I conj conjugation 'знать' + 'я не знаю'. The tú/usted opposition runs through all three systems.",
      },
      slots: [
        { es: "Как + тебя/вас + зовут? (presentación)", en: "Как + тебя/вас + зовут? (introduction)" },
        { es: "Меня зовут + nombre (respuesta)", en: "Меня зовут + name (answer)" },
        { es: "Дай(те)/Скажи(те) + пожалуйста + objeto (imperativo)", en: "Дай(те)/Скажи(те) + пожалуйста + object (imperative)" },
        { es: "Я не знаю (I спр, negativo)", en: "Я не знаю (I conj, negative)" },
      ],
      examples: [
        { ru: "Как вас зовут? —Меня зовут Виктор.", es: "¿Cómo se llama? —Me llamo Víctor.", en: "What's your name? —My name is Victor." },
        { ru: "Дайте, пожалуйста, ручку.", es: "Déme, por favor, el bolígrafo.", en: "Give me the pen, please." },
        { ru: "Скажите, пожалуйста, где аптека?", es: "Dígame, por favor, ¿dónde está la farmacia?", en: "Tell me, please, where is the pharmacy?" },
        { ru: "Я не знаю, где метро.", es: "No sé dónde está el metro.", en: "I don't know where the metro is." },
      ],
      // Sin linkTheory: la conjugación plena llega en Урок 8; el acusativo pleno en Урок 7
    },
  ],

  // ---------- 3. SÍNTESIS ----------
  synthesis: {
    title: {
      es: "Síntesis — Урок 6: Повторение (уроки 1–5) — consolidación de la Fase I antes de los casos (Урок 7)",
      en: "Synthesis — Lesson 6: Повторение (Lessons 1–5) — consolidation of Phase I before the cases (Lesson 7)",
    },
    paragraphs: [
      {
        es: "El Урок 6 es una lección de repaso y control (повторение) que no introduce gramática nueva sino que ordena y consolida el repertorio completo de la Fase I, construido en los Уроки 1-5. La base de ese repertorio es la identificación: la construcción invariable «Это» (Урок 1) permite identificar cualquier sustantivo («Это Иван», «Это аптека», «Это книги»), y el género (Урок 2) clasifica al sustantivo por su terminación (cons/-й→м, -а/-я→ж, -о/-е→с, incl. los indeclinables метро/кафе→с), mientras que la oposición animado/inanimado decide la pregunta: «Кто это?» (¿quién es?, persona) frente a «Что это?» (¿qué es?, cosa). Sobre esta base se construyen las tres formas de la identificación: el afirmativo «Это аптека.» (entonación ИК-1, descendente), la pregunta sin palabra interrogativa «Это аптека?» (ИК-3, ascendente) y el negativo «Это не аптека.» (con la «не» del Урок 4); estas tres formas, junto con las preguntas con palabra interrogativa (ИК-2, «Где аптека?», «Кто это?»), cubren ya el espectro de afirmar, preguntar y negar. Los pronombres de 3.ª (он/она/оно/они, Урок 1) reemplazan al sustantivo y conservan su género, permitiendo la referencia sin repetición («Где Анна? —Она здесь»), una habilidad que los casos del Урок 7-12 desarrollarán con las demás formas pronominales (его/ему/им, etc.).",
        en: "Lesson 6 is a review and control lesson (повторение) that introduces no new grammar but rather orders and consolidates the complete Phase I repertoire, built in Lessons 1-5. The base of that repertoire is identification: the invariable 'Это' construction (Lesson 1) allows identifying any noun ('Это Иван', 'Это аптека', 'Это книги'), and gender (Lesson 2) classifies the noun by its ending (cons/-й→m, -а/-я→f, -о/-е→n, incl. indeclinables метро/кафе→n), while the animate/inanimate opposition decides the question: 'Кто это?' (who is it?, person) versus 'Что это?' (what is it?, thing). On this base the three forms of identification are built: the affirmative 'Это аптека.' (ИК-1 intonation, descending), the question without question word 'Это аптека?' (ИК-3, ascending) and the negative 'Это не аптека.' (with the 'не' from Lesson 4); these three forms, together with questions with a question word (ИК-2, 'Где аптека?', 'Кто это?'), already cover the spectrum of affirming, asking and negating. The 3rd-person pronouns (он/она/оно/они, Lesson 1) replace the noun and keep its gender, allowing reference without repetition ('Где Анна? —Она здесь'), a skill that the cases of Lesson 7-12 will develop with the other pronominal forms (его/ему/им, etc.).",
      },
      {
        es: "El segundo estrato de la Fase I es la posesión y el número. Los posesivos (Урок 3) conciertan en género con la cosa poseída: «мой/моя/моё» en singular y «мои/твои/наши/ваши» en plural (una sola forma para los tres géneros, donde la distinción se neutraliza), mientras que «его/её/их» son invariables en singular y plural. El interrogativo «Чей/Чья/Чьё/Чьи» (Урок 5) pregunta por la posesión y concierta con la COSA (no con el dueño), regla clave que corrige el error del hispanohablante de hacer concordar con el dueño. El plural de los sustantivos (Урок 5) se forma por género con la regla ortográfica central «tras к,г,х,ж,ш,щ,ч → -и (no -ы)»: «книга→книги», «карандаш→карандаши», «студент→студенты», «окно→окна», «море→моря», con indeclinables sin cambio (метро) y frecuentes desplazamientos de acento (окна́, дома́). La posesión se combina además con la conjunción «А» (Урок 3, contrastiva/secuencial: «Это Иван, а это Анна») y «И» (copulativa: «Это Иван и Анна»), y con la negación «Это не мои книги, а твои» (Урок 4), formando enunciados plurales completos. El tercer estrato es la negación y las preguntas: las seis palabras interrogativas A1 (Кто/Что/Где/Когда/Как/Чей) cubren persona, cosa, lugar, tiempo, modo y posesión, con ИК-2 para las preguntas con palabra interrogativa e ИК-3 para las sin palabra; la negación reparte en «не» (partícula que precede a la palabra negada, «Это не аптека», «Я не знаю») y «нет» (respuesta «no» y negación de ausencia «Ивана нет»), con la construcción «не ... а ...» (no X, sino Y) que reutiliza la А contrastiva.",
        en: "The second stratum of Phase I is possession and number. Possessives (Lesson 3) agree in gender with the possessed thing: 'мой/моя/моё' in the singular and 'мои/твои/наши/ваши' in the plural (a single form for all three genders, where the distinction is neutralized), while 'его/её/их' are invariable in singular and plural. The interrogative 'Чей/Чья/Чьё/Чьи' (Lesson 5) asks about possession and agrees with the THING (not the owner), a key rule correcting the Spanish speaker's error of agreeing with the owner. The plural of nouns (Lesson 5) is formed by gender with the central spelling rule 'after к,г,х,ж,ш,щ,ч → -и (not -ы)': 'книга→книги', 'карандаш→карандаши', 'студент→студенты', 'окно→окна', 'море→моря', with indeclinables unchanged (метро) and frequent stress shifts (окна́, дома́). Possession also combines with the conjunction 'А' (Lesson 3, contrastive/sequential: 'Это Иван, а это Анна') and 'И' (copulative: 'Это Иван и Анна'), and with the negation 'Это не мои книги, а твои' (Lesson 4), forming complete plural utterances. The third stratum is negation and questions: the six A1 interrogative words (Кто/Что/Где/Когда/Как/Чей) cover person, thing, place, time, manner and possession, with ИК-2 for questions with a question word and ИК-3 for those without; negation splits into 'не' (particle preceding the negated word, 'Это не аптека', 'Я не знаю') and 'нет' (response 'no' and absence negation 'Ивана нет'), with the 'не ... а ...' construction (not X, but Y) reusing contrastive А.",
      },
      {
        es: "El cuarto estrato es la comunicación práctica: el imperativo y la presentación. El imperativo (Урок 4) se introdujo con dos verbos de supervivencia: «Дай(те)!» (del «дать», dar) y «Скажи(те)!» (del «сказать», decir), con la oposición tú/usted marcada por el sufijo «-те» (base = tú, «-те» = usted), paralela a ты/вы del Урок 3 y a la conjugación «ты знаешь / вы знаете» del Урок 5; el imperativo se combina con «пожалуйста» (por favor, posición libre) y con un objeto en acusativo enseñado como bloque («Дай, пожалуйста, ручку», ручка→ручку, cuyo caso pleno llega en el Урок 7). La presentación «Как вас зовут? — Мена зовут…» (Урок 5) combina la interrogativa de modo «Как», el pronombre acusativo «тебя/вас» y la forma impersonal «зовут» (3.ª pl de «звать»), una construcción sin sujeto que el ruso prefiere al reflexivo español «se llama»; los pronombres acusativos (меня/тебя/вас/его/её/их) se introducen como bloque y su declinación plena llega en el Урок 12. La conjugación I спр con «знать» (я знаю / ты знаешь / он знает / мы знаем / вы знаете / они знают, Урок 5) es la primera conjugación plena del curso y da la frase de supervivencia «я не знаю» (combinando «не» del Урок 4 con la conjugación); el sistema pleno (I+II спр, -СЯ, excepciones) llega en el Урок 8. La coherencia de la oposición tú/usted a través de cinco sistemas (pronombres, posesivos, imperativo, conjugación, presentación) es un logro de la Fase I que el Урок 6 explicita: el alumno elige el tratamiento una sola vez y lo aplica en todos los sistemas. En conjunto, tras el Урок 6 el alumno domina el repertorio A1-inicial completo —identificar, clasificar (género/animacidad), poseer (posesivos/Чей), contar (plural), preguntar (6 interrogativas), negar (не/нет), localizar (Где/Когда + estados), pedir (imperativo), presentarse (Как зовут) y conjugar («знать»)—, un conjunto que el Урок 7 enriquecerá con los casos (acusativo) y los adjetivos, abriendo la Fase II propiamente dicha.",
        en: "The fourth stratum is practical communication: the imperative and the introduction. The imperative (Lesson 4) was introduced with two survival verbs: 'Дай(те)!' (from 'дать', to give) and 'Скажи(те)!' (from 'сказать', to say), with the tú/usted opposition marked by the suffix '-те' (base = tú, '-те' = usted), parallel to ты/вы from Lesson 3 and to the conjugation 'ты знаешь / вы знаете' from Lesson 5; the imperative combines with 'пожалуйста' (please, free position) and with an object in the accusative taught as a block ('Дай, пожалуйста, ручку', ручка→ручку, whose full case arrives in Lesson 7). The introduction 'Как вас зовут? — Мена зовут…' (Lesson 5) combines the manner interrogative 'Как', the accusative pronoun 'тебя/вас' and the impersonal form 'зовут' (3rd pl of 'звать'), a subjectless construction Russian prefers to the Spanish reflexive 'se llama'; the accusative pronouns (меня/тебя/вас/его/её/их) are introduced as a block and their full declension arrives in Lesson 12. The I conj conjugation with 'знать' (я знаю / ты знаешь / он знает / мы знаем / вы знаете / они знают, Lesson 5) is the course's first full conjugation and gives the survival phrase 'я не знаю' (combining 'не' from Lesson 4 with the conjugation); the full system (I+II conj, -СЯ, exceptions) arrives in Lesson 8. The coherence of the tú/usted opposition across five systems (pronouns, possessives, imperative, conjugation, introduction) is an achievement of Phase I that Lesson 6 makes explicit: the learner chooses address once and applies it across all systems. Overall, after Lesson 6 the learner masters the complete A1-initial repertoire —identify, classify (gender/animacy), possess (possessives/Чей), count (plural), ask (6 interrogatives), negate (не/нет), locate (Где/Когда + states), request (imperative), introduce oneself (Как зовут) and conjugate ('знать')—, a set that Lesson 7 will enrich with cases (accusative) and adjectives, opening Phase II proper.",
      },
    ],
    algorithm: {
      title: { es: "Algoritmo de control — Fase I (Уроки 1-5)", en: "Control algorithm — Phase I (Lessons 1-5)" },
      intro: {
        es: "Cinco pasos de control: ¿identifico (Это/Кто/Что)? → ¿poseo (Чей/poss/plural)? → ¿pregunto y niego (6 interr./не/нет)? → ¿comunico (imperativo/Как зовут/знать)? → ¿integro todo?",
        en: "Five control steps: do I identify (Это/Кто/Что)? → do I possess (Чей/poss/plural)? → do I ask and negate (6 interr./не/нет)? → do I communicate (imperative/Как зовут/знать)? → do I integrate everything?",
      },
      steps: [
        {
          id: "s1",
          num: 1,
          question: { es: "¿Identifico con Это y clasifico (род/animacidad)?", en: "Do I identify with Это and classify (gender/animacy)?" },
          guidance: { es: "Это (invariable) + sustantivo; род (м/ж/с); Кто? (persona) / Что? (cosa); ИК-1 afirm. / ИК-3 preg. / ИК-2 con palabra interr.", en: "Это (invariable) + noun; gender (m/f/n); Кто? (person) / Что? (thing); ИК-1 aff. / ИК-3 quest. / ИК-2 with question word." },
          branches: [
            { id: "b1", label: { es: "afirmo → Это X.", en: "affirm → Это X." }, leadsTo: { es: "→ Это аптека.", en: "→ Это аптека." } },
            { id: "b2", label: { es: "pregunto → Кто/Что это?", en: "ask → Кто/Что это?" }, leadsTo: { es: "→ Кто это? / Что это?", en: "→ Кто это? / Что это?" } },
            { id: "b3", label: { es: "niego → Это не X.", en: "negate → Это не X." }, leadsTo: { es: "→ Это не аптека.", en: "→ Это не аптека." } },
          ],
          validation: { es: "✓ Это аптека. / Кто это? / Это не аптека.", en: "✓ Это аптека. / Кто это? / Это не аптека." },
        },
        {
          id: "s2",
          num: 2,
          question: { es: "¿Poseo y cuento? (poss/Чей/plural)", en: "Do I possess and count? (poss/Чей/plural)" },
          guidance: { es: "poss: мой/моя/моё (sg) → мои (pl, m=ж=с); Чей/Чья/Чьё/Чьи con la COSA; plural sust: -ы/-и/-а/-я (regla к,г,х,ж,ш,щ,ч→-и).", en: "poss: мой/моя/моё (sg) → мои (pl, m=f=n); Чей/Чья/Чьё/Чьи with the THING; noun pl: -ы/-и/-а/-я (rule к,г,х,ж,ш,щ,ч→-и)." },
          branches: [
            { id: "b4", label: { es: "poss sg → мой/моя/моё", en: "poss sg → мой/моя/моё" }, leadsTo: { es: "→ Это моя книга.", en: "→ Это моя книга." } },
            { id: "b5", label: { es: "Чьи + pl → мои", en: "Чьи + pl → мои" }, leadsTo: { es: "→ Чьи это вещи? —Мои.", en: "→ Чьи это вещи? —Мои." } },
          ],
          validation: { es: "✓ моя книга / Чьи это вещи? —Мои / книги, карандаши, окна.", en: "✓ моя книга / Чьи это вещи? —Мои / книги, карандаши, окна." },
        },
        {
          id: "s3",
          num: 3,
          question: { es: "¿Pregunto y niego? (6 interr. / не / нет)", en: "Do I ask and negate? (6 interr. / не / нет)" },
          guidance: { es: "6 interr.: Кто/Что/Где/Когда/Как/Чей (ИК-2); не (partícula) / нет (respuesta/ausencia); «не ... а ...».", en: "6 interr.: Кто/Что/Где/Когда/Как/Чей (ИК-2); не (particle) / нет (response/absence); 'не ... а ...'." },
          branches: [
            { id: "b6", label: { es: "pregunto → Где/Когда/Как", en: "ask → Где/Когда/Как" }, leadsTo: { es: "→ Где аптека? / Когда жарко?", en: "→ Где аптека? / Когда жарко?" } },
            { id: "b7", label: { es: "niego → не / не...а", en: "negate → не / не...а" }, leadsTo: { es: "→ Это не аптека, а метро.", en: "→ Это не аптека, а метро." } },
          ],
          validation: { es: "✓ Где аптека? / Это не аптека, а метро. / —Нет.", en: "✓ Где аптека? / Это не аптека, а метро. / —Нет." },
        },
        {
          id: "s4",
          num: 4,
          question: { es: "¿Comunico? (imperativo / Как зовут / знать)", en: "Do I communicate? (imperative / Как зовут / знать)" },
          guidance: { es: "imperativo: Дай(те)/Скажи(те) (tú/usted, -те) + пожалуйста; Как + тебя/вас + зовут? — Меня зовут…; I спр: я знаю / я не знаю.", en: "imperative: Дай(те)/Скажи(те) (tú/usted, -те) + пожалуйста; Как + тебя/вас + зовут? — Меня зовут…; I conj: я знаю / я не знаю." },
          branches: [
            { id: "b8", label: { es: "imperativo → Дайте, пожалуйста, ручку", en: "imperative → Дайте, пожалуйста, ручку" }, leadsTo: { es: "→ Дайте, пожалуйста, ручку.", en: "→ Дайте, пожалуйста, ручку." } },
            { id: "b9", label: { es: "presentación → Как вас зовут?", en: "introduction → Как вас зовут?" }, leadsTo: { es: "→ Как вас зовут? —Меня зовут Виктор.", en: "→ Как вас зовут? —Меня зовут Виктор." } },
            { id: "b10", label: { es: "saber → я не знаю", en: "know → я не знаю" }, leadsTo: { es: "→ Я не знаю, где метро.", en: "→ Я не знаю, где метро." } },
          ],
          validation: { es: "✓ Дайте ручку / Как вас зовут? / я не знаю.", en: "✓ Дайте ручку / Как вас зовут? / я не знаю." },
        },
        {
          id: "s5",
          num: 5,
          question: { es: "¿Integro todo en un mini-diálogo A1?", en: "Do I integrate everything in an A1 mini-dialogue?" },
          guidance: { es: "«—Как вас зовут? —Меня зовут Виктор. —Чьи это вещи? —Мои. —Скажите, где аптека? —Я не знаю. А Анна знает. —Где Анна? —Она там.»", en: "'—Как вас зовут? —Меня зовут Виктор. —Чьи это вещи? —Мои. —Скажите, где аптека? —Я не знаю. А Анна знает. —Где Анна? —Она там.'" },
          validation: { es: "✓ presenta + poss + imperativo + saber + Где + pron. 3.ª.", en: "✓ introduces + poss + imperative + know + Где + 3rd pron." },
        },
      ],
    },
    formulaBlock: {
      slots: [
        { role: "dem", label: { es: "Identificación: Это + род + Кто/Что (У1-2)", en: "Identification: Это + gender + Кто/Что (L1-2)" } },
        { role: "pron", symbol: "+", label: { es: "Posesión + plural: мой/моя/моё/мои + Чей + -ы/-и/-а/-я (У3, 5)", en: "Possession + plural: мой/моя/моё/мои + Чей + -ы/-и/-а/-я (L3, 5)" } },
        { role: "adv", symbol: "+", label: { es: "Preguntas + negación: 6 interr. + не/нет + не...а (У2, 4)", en: "Questions + negation: 6 interr. + не/нет + не...а (L2, 4)" } },
        { role: "verb", symbol: "+", label: { es: "Comunicación: Дай(те)/Скажи(те) + Как зовут + знать (У4-5)", en: "Communication: Дай(те)/Скажи(те) + Как зовут + знать (L4-5)" } },
      ],
      message: {
        es: "El Урок 6 consolida los cuatro estratos de la Fase I: identificación (Это, род, animacidad), posesión y número (posesivos, Чей, plural), preguntas y negación (6 interrogativas, не/нет, ИК-1/2/3, А/И) y comunicación práctica (imperativo, presentación, conjugación «знать»). Cuatro estratos que forman el repertorio A1-inicial completo y dejan al alumno listo para la Fase II, que empieza en el Урок 7 con los casos (acusativo) y los adjetivos.",
        en: "Lesson 6 consolidates the four strata of Phase I: identification (Это, gender, animacy), possession and number (possessives, Чей, plural), questions and negation (6 interrogatives, не/нет, ИК-1/2/3, А/И) and practical communication (imperative, introduction, 'знать' conjugation). Four strata forming the complete A1-initial repertoire and leaving the learner ready for Phase II, which begins in Lesson 7 with cases (accusative) and adjectives.",
      },
      example: [
        { role: "adv", ru: "Как", gloss: { es: "cómo (interrog.)", en: "how (interrog.)" } },
        { role: "pron", ru: "вас", gloss: { es: "le/lo (formal)", en: "you (formal)" } },
        { role: "verb", ru: "зовут?", gloss: { es: "llaman?", en: "(they) call?" } },
        { role: "pron", ru: "Меня", gloss: { es: "me", en: "me" } },
        { role: "verb", ru: "зовут", gloss: { es: "llaman", en: "(they) call" } },
        { role: "noun", ru: "Виктор", gloss: { es: "Víctor", en: "Victor" } },
        { role: "pron", ru: "Чьи", gloss: { es: "de quién (pl)", en: "whose (pl)" } },
        { role: "dem", ru: "это", gloss: { es: "esto/es", en: "this/is" } },
        { role: "noun", ru: "вещи?", gloss: { es: "¿cosas? (pl)", en: "things? (pl)" } },
        { role: "pron", ru: "Мои.", gloss: { es: "mías.", en: "mine." } },
        { role: "verb", ru: "Скажите,", gloss: { es: "diga (imper.)", en: "tell (imper.)" } },
        { role: "adv", ru: "пожалуйста,", gloss: { es: "por favor", en: "please" } },
        { role: "adv", ru: "где", gloss: { es: "dónde", en: "where" } },
        { role: "noun", ru: "аптека?", gloss: { es: "¿farmacia?", en: "pharmacy?" } },
        { role: "pron", ru: "Я", gloss: { es: "yo", en: "I" } },
        { role: "adv", ru: "не", gloss: { es: "no (part.)", en: "not (part.)" } },
        { role: "verb", ru: "знаю.", gloss: { es: "sé.", en: "know." } },
        { role: "connector", ru: "А", gloss: { es: "pero (А)", en: "but (А)" } },
        { role: "noun", ru: "Анна", gloss: { es: "Ana", en: "Anna" } },
        { role: "verb", ru: "знает.", gloss: { es: "sabe.", en: "knows." } },
        { role: "pron", ru: "Она", gloss: { es: "ella", en: "she" } },
        { role: "adv", ru: "там.", gloss: { es: "allí.", en: "there." } },
      ],
      exampleGloss: { es: "—¿Cómo se llama usted? —Me llamo Víctor. ¿De quién son estas cosas? —Mías. —Dígame, por favor, ¿dónde está la farmacia? —No lo sé. Pero Ana sí lo sabe. Está allí.", en: "—What is your name? —My name is Victor. Whose things are these? —Mine. —Tell me, please, where is the pharmacy? —I don't know. But Anna knows. She is there." },
    },
    buildChains: [
      {
        id: "bc-basic",
        title: { es: "Identificación: Это + род + Кто/Что (Уроки 1-2)", en: "Identification: Это + gender + Кто/Что (Lessons 1-2)" },
        level: "basic",
        steps: [
          { ru: "Это Иван. (afirmativo, ИК-1)", es: "Este es Iván.", en: "This is Ivan." },
          { ru: "Кто это? —Это Анна. (persona)", es: "¿Quién es? —Es Ana.", en: "Who is this? —This is Anna." },
          { ru: "Что это? —Это аптека. (cosa)", es: "¿Qué es? —Es la farmacia.", en: "What is this? —This is the pharmacy." },
          { ru: "Это метро. (indeclinable, с)", es: "Es el metro.", en: "This is the metro." },
          { ru: "Где Анна? —Она здесь. (pron. 3.ª)", es: "¿Dónde está Ana? —Está aquí.", en: "Where is Anna? —She is here." },
        ],
        coloredExample: [
          { role: "pron", ru: "Кто", gloss: { es: "quién (animado, ИК-2)", en: "who (animate, ИК-2)" } },
          { role: "dem", ru: "это?", gloss: { es: "esto/es?", en: "this/is?" } },
          { role: "dem", ru: "Это", gloss: { es: "esto/es", en: "this/is" } },
          { role: "noun", ru: "Анна", gloss: { es: "Ana", en: "Anna" } },
        ],
        coloredExampleGloss: { es: "¿Quién es? —Es Ana.", en: "Who is this? —This is Anna." },
      },
      {
        id: "bc-medium",
        title: { es: "Posesión + plural: мой/моя/моё/мои + Чей (Уроки 3, 5)", en: "Possession + plural: мой/моя/моё/мои + Чей (Lessons 3, 5)" },
        level: "medium",
        steps: [
          { ru: "Это моя книга. (ж sg)", es: "Este es mi libro.", en: "This is my book." },
          { ru: "Чья это книга? —Моя.", es: "¿De quién es este libro? —Mío.", en: "Whose book is this? —Mine." },
          { ru: "Это мои книги. (pl)", es: "Estos son mis libros.", en: "These are my books." },
          { ru: "Чьи это вещи? —Мои.", es: "¿De quién son estas cosas? —Mías.", en: "Whose things are these? —Mine." },
          { ru: "Это его книги, а не её.", es: "Estos son sus libros (de él), no suyos (de ella).", en: "These are his books, not hers." },
        ],
        coloredExample: [
          { role: "pron", ru: "Чьи", gloss: { es: "de quién (pl)", en: "whose (pl)" } },
          { role: "dem", ru: "это", gloss: { es: "esto/es", en: "this/is" } },
          { role: "noun", ru: "вещи?", gloss: { es: "¿cosas? (pl)", en: "things? (pl)" } },
          { role: "pron", ru: "Мои", gloss: { es: "mías (poss pl)", en: "mine (poss pl)" } },
        ],
        coloredExampleGloss: { es: "¿De quién son estas cosas? —Mías.", en: "Whose things are these? —Mine." },
      },
      {
        id: "bc-adv1",
        title: { es: "Preguntas + negación: 6 interr. + не/нет (Уроки 2, 4, 5)", en: "Questions + negation: 6 interr. + не/нет (Lessons 2, 4, 5)" },
        level: "advanced",
        steps: [
          { ru: "Где аптека? —Аптека там. (lugar)", es: "¿Dónde está la farmacia? —Está allí.", en: "Where is the pharmacy? —It's there." },
          { ru: "Когда жарко? —Летом. (tiempo + impersonal)", es: "¿Cuándo hace calor? —En verano.", en: "When is it hot? —In summer." },
          { ru: "Это аптека? —Нет, это не аптека.", es: "¿Es la farmacia? —No, no es la farmacia.", en: "Is this the pharmacy? —No, it's not the pharmacy." },
          { ru: "Это не аптека, а метро. (neg. + А)", es: "Esto no es la farmacia, sino el metro.", en: "This is not the pharmacy, but the metro." },
          { ru: "Я не знаю, где метро. (neg. + conj)", es: "No sé dónde está el metro.", en: "I don't know where the metro is." },
        ],
        coloredExample: [
          { role: "dem", ru: "Это", gloss: { es: "esto/es", en: "this/is" } },
          { role: "adv", ru: "не", gloss: { es: "no (partícula)", en: "not (particle)" } },
          { role: "noun", ru: "аптека,", gloss: { es: "farmacia,", en: "pharmacy," } },
          { role: "connector", ru: "а", gloss: { es: "sino (А contrastivo)", en: "but (contrastive А)" } },
          { role: "noun", ru: "метро", gloss: { es: "metro", en: "metro" } },
        ],
        coloredExampleGloss: { es: "Esto no es la farmacia, sino el metro.", en: "This is not the pharmacy, but the metro." },
      },
      {
        id: "bc-adv2",
        title: { es: "Mini-diálogo A1 completo: presenta + poss + imperativo + saber", en: "Complete A1 mini-dialogue: intro + poss + imperative + know" },
        level: "advanced",
        steps: [
          { ru: "—Как вас зовут?", es: "—¿Cómo se llama usted?", en: "—What is your name?" },
          { ru: "—Меня зовут Виктор. Чьи это вещи? —Мои.", es: "—Me llamo Víctor. ¿De quién son estas cosas? —Mías.", en: "—My name is Victor. Whose things are these? —Mine." },
          { ru: "—Скажите, пожалуйста, где аптека?", es: "—Dígame, por favor, ¿dónde está la farmacia?", en: "—Tell me, please, where is the pharmacy?" },
          { ru: "—Я не знаю. А Анна знает.", es: "—No lo sé. Pero Ana sí lo sabe.", en: "—I don't know. But Anna knows." },
          { ru: "—Где Анна? —Она там.", es: "—¿Dónde está Ana? —Está allí.", en: "—Where is Anna? —She is there." },
        ],
        coloredExample: [
          { role: "adv", ru: "Как", gloss: { es: "cómo", en: "how" } },
          { role: "pron", ru: "вас", gloss: { es: "le/lo", en: "you" } },
          { role: "verb", ru: "зовут?", gloss: { es: "llaman?", en: "(they) call?" } },
          { role: "pron", ru: "Меня", gloss: { es: "me", en: "me" } },
          { role: "verb", ru: "зовут", gloss: { es: "llaman", en: "(they) call" } },
          { role: "noun", ru: "Виктор", gloss: { es: "Víctor", en: "Victor" } },
          { role: "verb", ru: "Скажите,", gloss: { es: "diga (imper.)", en: "tell (imper.)" } },
          { role: "adv", ru: "где", gloss: { es: "dónde", en: "where" } },
          { role: "noun", ru: "аптека?", gloss: { es: "¿farmacia?", en: "pharmacy?" } },
          { role: "pron", ru: "Я", gloss: { es: "yo", en: "I" } },
          { role: "adv", ru: "не", gloss: { es: "no (part.)", en: "not (part.)" } },
          { role: "verb", ru: "знаю", gloss: { es: "sé", en: "know" } },
          { role: "adv", ru: "Где", gloss: { es: "dónde", en: "where" } },
          { role: "noun", ru: "Анна?", gloss: { es: "¿Ana?", en: "Anna?" } },
          { role: "pron", ru: "Она", gloss: { es: "ella", en: "she" } },
          { role: "adv", ru: "там", gloss: { es: "allí", en: "there" } },
        ],
        coloredExampleGloss: { es: "Mini-diálogo A1 que integra presentación, posesión, imperativo, conjugación, pregunta de lugar y pronombre de 3.ª: el repertorio completo de la Fase I.", en: "A1 mini-dialogue integrating introduction, possession, imperative, conjugation, location question and 3rd-person pronoun: the complete Phase I repertoire." },
      },
    ],
  },

  // ---------- 4. EJERCICIOS TEMÁTICOS ----------
  exercises: {
    themes: [
      {
        id: "l6-ex-identity",
        title: { es: "Identificación: Это + род + Кто/Что (Уроки 1-2)", en: "Identification: Это + gender + Кто/Что (Lessons 1-2)" },
        desc: { es: "Consolida la construcción «Это», el género y la oposición animado/inanimado (Кто?/Что?).", en: "Consolidate the 'Это' construction, gender and the animate/inanimate opposition (Кто?/Что?)." },
        items: [
          {
            kind: "choice",
            id: "l6-i1",
            context: { es: "«___ это?» (¿quién es?, persona).", en: "'___ это?' (who is it?, person)." },
            sentenceRu: "___ это?",
            sentence: { es: "¿Quién es?", en: "Who is this?" },
            options: ["Кто", "Что", "Где", "Когда"],
            answer: "Кто",
            explanation: { es: "«Кто» = quién (persona, animado, Урок 2).", en: "'Кто' = who (person, animate, Lesson 2)." },
          },
          {
            kind: "fill",
            id: "l6-i2",
            ruTemplate: "___ Анна. (es Ana, afirmativo)",
            answer: "Это",
            hint: { es: "Construcción «Это» invariable (Урок 1).", en: "Invariable 'Это' construction (Lesson 1)." },
            options: ["Это", "Он", "Она", "Оно"],
          },
          {
            kind: "error",
            id: "l6-i3",
            sentenceRu: "Что это? —Это Анна. (persona)",
            errorWord: "Что",
            fixWord: "Кто",
            explanation: { es: "Para personas se usa «Кто это?» (animado), no «Что» (inanimado).", en: "For persons one uses 'Кто это?' (animate), not 'Что' (inanimate)." },
          },
          {
            kind: "translate",
            id: "l6-i4",
            es: "¿Dónde está Ana? —Está aquí.",
            answer: "Где Анна? —Она здесь.",
            accept: ["Где Анна? —Она здесь.", "Где Анна? —Она здесь", "Где Анна? Она здесь."],
            hint: { es: "Где + Анна + Она (pron 3.ª ж) + здесь.", en: "Где + Анна + Она (3rd pron feminine) + здесь." },
          },
          {
            kind: "match",
            id: "l6-i5",
            adjRu: "Это метро",
            nounRu: "метро",
            gender: "m",
            gloss: { es: "«метро» с indeclinable (extranjerismo -о, Урок 4)", en: "'метро' n indeclinable (loanword -о, Lesson 4)" },
          },
          {
            kind: "qa",
            id: "l6-i6",
            qRu: "Что это? Аптека или метро?",
            aRu: "Это аптека. А это метро.",
            qGloss: { es: "¿Qué es? ¿La farmacia o el metro?", en: "What is this? The pharmacy or the metro?" },
            aGloss: { es: "Es la farmacia. Y esto es el metro.", en: "It's the pharmacy. And this is the metro." },
          },
        ],
      },
      {
        id: "l6-ex-possession",
        title: { es: "Posesión + plural: мой/моя/моё/мои + Чей (Уроки 3, 5)", en: "Possession + plural: мой/моя/моё/мои + Чей (Lessons 3, 5)" },
        desc: { es: "Consolida los posesivos (sg y pl), el interrogativo Чей y el plural de sustantivos.", en: "Consolidate possessives (sg and pl), the interrogative Чей and the noun plural." },
        items: [
          {
            kind: "choice",
            id: "l6-o1",
            context: { es: "«Это ___ книга.» (mi, ж).", en: "'Это ___ книга.' (my, f)." },
            sentenceRu: "Это ___ книга.",
            sentence: { es: "Este es mi libro.", en: "This is my book." },
            options: ["моя", "мой", "моё", "мои"],
            answer: "моя",
            explanation: { es: "«книга» ж → posesivo ж: моя (Урок 3).", en: "'книга' feminine → possessive feminine: моя (Lesson 3)." },
          },
          {
            kind: "fill",
            id: "l6-o2",
            ruTemplate: "Чьи это книги? —___ (mías)",
            answer: "Мои",
            hint: { es: "Plural posesivo: Мои (una forma para los tres géneros, Урок 5).", en: "Possessive plural: Мои (one form for all three genders, Lesson 5)." },
            options: ["Мои", "Мой", "Моя", "Моё"],
          },
          {
            kind: "error",
            id: "l6-o3",
            sentenceRu: "Это моя книги. (mis libros)",
            errorWord: "моя",
            fixWord: "мои",
            explanation: { es: "En plural, el posesivo es «мои» (una forma para los tres géneros), no «моя» (ж singular).", en: "In plural, the possessive is 'мои' (one form for all three genders), not 'моя' (feminine singular)." },
          },
          {
            kind: "translate",
            id: "l6-o4",
            es: "¿De quién son estas cosas? —Mías.",
            answer: "Чьи это вещи? —Мои.",
            accept: ["Чьи это вещи? —Мои.", "Чьи это вещи? —Мои", "Чьи это вещи? Мои."],
            hint: { es: "Чьи (plural) + это + вещи + Мои (posesivo plural).", en: "Чьи (plural) + это + вещи + Мои (possessive plural)." },
          },
          {
            kind: "match",
            id: "l6-o5",
            adjRu: "Чья это книга",
            nounRu: "Чья",
            gender: "f",
            gloss: { es: "«Чья» concierta con la COSA (книга ж), Урок 5", en: "'Чья' agrees with the THING (книга f), Lesson 5" },
          },
          {
            kind: "qa",
            id: "l6-o6",
            qRu: "Чьи это книги — ваши или его?",
            aRu: "Это мои книги, а не его.",
            qGloss: { es: "¿De quién son estos libros —suyos (de ustedes) o suyos (de él)?", en: "Whose books are these —yours or his?" },
            aGloss: { es: "Son mis libros, no suyos (de él).", en: "They are my books, not his." },
          },
        ],
      },
      {
        id: "l6-ex-questions-negation",
        title: { es: "Preguntas + negación: 6 interr. + не/нет (Уроки 2, 4, 5)", en: "Questions + negation: 6 interr. + не/нет (Lessons 2, 4, 5)" },
        desc: { es: "Consolida las seis interrogativas A1, la negación не/нет y la construcción «не ... а ...».", en: "Consolidate the six A1 interrogatives, the не/нет negation and the 'не ... а ...' construction." },
        items: [
          {
            kind: "choice",
            id: "l6-n1",
            context: { es: "«___ аптека?» (¿dónde está la farmacia?).", en: "'___ аптека?' (where is the pharmacy?)." },
            sentenceRu: "___ аптека?",
            sentence: { es: "¿Dónde está la farmacia?", en: "Where is the pharmacy?" },
            options: ["Где", "Когда", "Как", "Чей"],
            answer: "Где",
            explanation: { es: "«Где» = dónde (lugar, Урок 4).", en: "'Где' = where (place, Lesson 4)." },
          },
          {
            kind: "fill",
            id: "l6-n2",
            ruTemplate: "Это ___ аптека, а метро. (negativo + oposición)",
            answer: "не",
            hint: { es: "«не ... а ...» (no X, sino Y); «не» delante del sustantivo.", en: "'не ... а ...' (not X, but Y); 'не' before the noun." },
            options: ["не", "нет", "ни", "а"],
          },
          {
            kind: "error",
            id: "l6-n3",
            sentenceRu: "Я нет знаю, где метро.",
            errorWord: "нет",
            fixWord: "не",
            explanation: { es: "La negación del verbo usa «не» (no «нет», que es respuesta/ausencia).", en: "Verb negation uses 'не' (not 'нет', which is response/absence)." },
          },
          {
            kind: "translate",
            id: "l6-n4",
            es: "Esto no es la farmacia, sino el metro.",
            answer: "Это не аптека, а метро.",
            accept: ["Это не аптека, а метро.", "Это не аптека, а метро", "Это не аптека,а метро."],
            hint: { es: "Это + не + аптека + а + метро.", en: "Это + не + аптека + а + метро." },
          },
          {
            kind: "match",
            id: "l6-n5",
            adjRu: "Когда жарко",
            nounRu: "Когда",
            gender: "m",
            gloss: { es: "«Когда» = cuándo (tiempo, Урок 4); жарко = impersonal", en: "'Когда' = when (time, Lesson 4); жарко = impersonal" },
          },
          {
            kind: "qa",
            id: "l6-n6",
            qRu: "Это аптека? Когда жарко?",
            aRu: "Нет, это не аптека. А жарко летом.",
            qGloss: { es: "¿Es la farmacia? ¿Cuándo hace calor?", en: "Is this the pharmacy? When is it hot?" },
            aGloss: { es: "No, no es la farmacia. Y hace calor en verano.", en: "No, it's not the pharmacy. And it's hot in summer." },
          },
        ],
      },
      {
        id: "l6-ex-communication",
        title: { es: "Comunicación: imperativo + «Как зовут» + знать (Уроки 4, 5)", en: "Communication: imperative + 'Как зовут' + знать (Lessons 4, 5)" },
        desc: { es: "Consolida el imperativo Дай(те)/Скажи(те), la presentación «Как вас зовут? — Меня зовут…» y la conjugación de «знать».", en: "Consolidate the imperative Дай(те)/Скажи(те), the introduction 'Как вас зовут? — Меня зовут…' and the conjugation of 'знать'." },
        items: [
          {
            kind: "choice",
            id: "l6-c1",
            context: { es: "«___, пожалуйста, ручку.» (déme, usted).", en: "'___, пожалуйста, ручку.' (give me, usted)." },
            sentenceRu: "___, пожалуйста, ручку.",
            sentence: { es: "Déme, por favor, el bolígrafo.", en: "Give me the pen, please." },
            options: ["Дайте", "Дай", "Скажи", "Скажите"],
            answer: "Дайте",
            explanation: { es: "«дать» + usted → Дайте (-те, Урок 4).", en: "'дать' + usted → Дайте (-те, Lesson 4)." },
          },
          {
            kind: "fill",
            id: "l6-c2",
            ruTemplate: "___ вас зовут? (¿cómo se llama usted?)",
            answer: "Как",
            hint: { es: "«Как» = cómo (Урок 5).", en: "'Как' = how (Lesson 5)." },
            options: ["Как", "Что", "Кто", "Где"],
          },
          {
            kind: "error",
            id: "l6-c3",
            sentenceRu: "Меня зовёт Виктор. (me llamo Víctor)",
            errorWord: "зовёт",
            fixWord: "зовут",
            explanation: { es: "La fórmula impersonal usa «зовут» (3.ª persona plural), no «зовёт» (3.ª persona singular).", en: "The impersonal formula uses 'зовут' (3rd persona plural), not 'зовёт' (3rd persona singular)." },
          },
          {
            kind: "translate",
            id: "l6-c4",
            es: "—¿Cómo se llama usted? —Me llamo Víctor.",
            answer: "—Как вас зовут? —Меня зовут Виктор.",
            accept: ["—Как вас зовут? —Меня зовут Виктор.", "Как вас зовут? Меня зовут Виктор.", "—Как вас зовут? —Меня зовут Виктор."],
            hint: { es: "Как + вас + зовут? / Меня + зовут + Виктор.", en: "Как + вас + зовут? / Меня + зовут + Виктор." },
          },
          {
            kind: "match",
            id: "l6-c5",
            adjRu: "Я не знаю",
            nounRu: "знаю",
            gender: "m",
            gloss: { es: "«я не знаю» = no sé (I спр, 1.ª sg + не, Уроки 4-5)", en: "'я не знаю' = I don't know (I conj, 1st sg + не, Lessons 4-5)" },
          },
          {
            kind: "qa",
            id: "l6-c6",
            qRu: "Скажите, пожалуйста, это аптека?",
            aRu: "Нет, это не аптека, это кафе. Я не знаю, где аптека.",
            qGloss: { es: "Dígame, por favor, ¿es la farmacia?", en: "Tell me, please, is this the pharmacy?" },
            aGloss: { es: "No, no es la farmacia, es un café. No sé dónde está la farmacia.", en: "No, it's not the pharmacy, it's a cafe. I don't know where the pharmacy is." },
          },
        ],
      },
      {
        id: "l6-ex-plural-gender",
        title: { es: "Plural + género: reglas y trampas (Уроки 2, 4, 5)", en: "Plural + gender: rules and traps (Lessons 2, 4, 5)" },
        desc: { es: "Consolida las reglas de género y de plural nominativo, incluida la regla к,г,х,ж,ш,щ,ч→-и y los indeclinables.", en: "Consolidate the gender and nominative plural rules, including the rule к,г,х,ж,ш,щ,ч→-i and indeclinables." },
        items: [
          {
            kind: "choice",
            id: "l6-p1",
            context: { es: "«карандаш» → plural.", en: "'карандаш' → plural." },
            sentenceRu: "карандаш → ___",
            sentence: { es: "lápiz → lápices", en: "pencil → pencils" },
            options: ["карандаши", "карандашы", "карандаша", "карандашей"],
            answer: "карандаши",
            explanation: { es: "Tras ш → -и (no -ы): карандаш→карандаши (Урок 5).", en: "After ш → -и (not -ы): карандаш→карандаши (Lesson 5)." },
          },
          {
            kind: "fill",
            id: "l6-p2",
            ruTemplate: "окно → ___ (plural)",
            answer: "окна",
            hint: { es: "с -о → -а: окно→окна (Урок 5).", en: "neuter -о → -а: окно→окна (Lesson 5)." },
            options: ["окна", "окны", "окни", "окнов"],
          },
          {
            kind: "error",
            id: "l6-p3",
            sentenceRu: "Это книгы и ручкы.",
            errorWord: "книгы",
            fixWord: "книги",
            explanation: { es: "Tras г/к → -и (no -ы): книга→книги, ручка→ручки.", en: "After г/к → -и (not -ы): книга→книги, ручка→ручки." },
          },
          {
            kind: "translate",
            id: "l6-p4",
            es: "Estos son estudiantes y estos son museos.",
            answer: "Это студенты, а это музеи.",
            accept: ["Это студенты, а это музеи.", "Это студенты, а это музеи", "Это студенты и музеи."],
            hint: { es: "студент→студенты (-ы); музей→музеи (-й→-и); А contrastivo.", en: "студент→студенты (-ы); музей→музеи (-й→-и); contrastive А." },
          },
          {
            kind: "match",
            id: "l6-p5",
            adjRu: "Это книги",
            nounRu: "книги",
            gender: "f",
            gloss: { es: "«книга» (ж) → plural «книги» (tras г→-и, Урок 5)", en: "'книга' (f) → plural 'книги' (after г→-i, Lesson 5)" },
          },
          {
            kind: "qa",
            id: "l6-p6",
            qRu: "Это окна или окны?",
            aRu: "Это окна. А это моря.",
            qGloss: { es: "¿Estas son ventanas o «окны»? (incorrecto)", en: "Are these windows or 'окны'? (wrong)" },
            aGloss: { es: "Estas son ventanas. Y estos son mares. (окно→окна, море→моря)", en: "These are windows. And these are seas. (окно→окна, море→моря)" },
          },
        ],
      },
      {
        id: "l6-ex-mixed",
        title: { es: "Repaso mixto Fase I (Уроки 1-5)", en: "Mixed Phase I review (Lessons 1-5)" },
        desc: { es: "Preguntas variadas que combinan todas las piezas de la Fase I: identificación, posesión, plural, preguntas, negación, imperativo, presentación, conjugación.", en: "Varied questions combining all Phase I pieces: identification, possession, plural, questions, negation, imperative, introduction, conjugation." },
        items: [
          {
            kind: "choice",
            id: "l6-m1",
            context: { es: "«Это не аптека, ___ метро.» (no X, sino Y).", en: "'Это не аптека, ___ метро.' (not X, but Y)." },
            sentenceRu: "Это не аптека, ___ метро.",
            sentence: { es: "Esto no es la farmacia, ___ el metro.", en: "This is not the pharmacy, ___ the metro." },
            options: ["а", "и", "но", "или"],
            answer: "а",
            explanation: { es: "«не ... а ...» (Урок 4); А contrastivo del Урок 3.", en: "'не ... а ...' (Lesson 4); contrastive А from Lesson 3." },
          },
          {
            kind: "fill",
            id: "l6-m2",
            ruTemplate: "Как ___ зовут? (tú, informal)",
            answer: "тебя",
            hint: { es: "tú → «тебя» (acusativo): Как тебя зовут? (Урок 5).", en: "tú → 'тебя' (undefined): Как тебя зовут? (Lesson 5)." },
            options: ["тебя", "вас", "его", "её"],
          },
          {
            kind: "error",
            id: "l6-m3",
            sentenceRu: "Они не знает, где метро.",
            errorWord: "знает",
            fixWord: "знают",
            explanation: { es: "«они» → 3.ª persona plural: знают (-ют), no «знает» (3.ª persona singular, Урок 5).", en: "'они' → 3rd persona plural: знают (-ют), not 'знает' (3rd persona singular, Lesson 5)." },
          },
          {
            kind: "translate",
            id: "l6-m4",
            es: "—¿Cómo te llamas? —Me llamo Ana. ¿Sabes dónde están los libros?",
            answer: "—Как тебя зовут? —Меня зовут Анна. Ты знаешь, где книги?",
            accept: ["—Как тебя зовут? —Меня зовут Анна. Ты знаешь, где книги?", "Как тебя зовут? Меня зовут Анна. Ты знаешь, где книги?", "—Как тебя зовут? —Меня зовут Анна. Ты знаешь где книги?"],
            hint: { es: "Как тебя зовут + Меня зовут Анна + Ты знаешь + где книги.", en: "Как тебя зовут + Меня зовут Анна + Ты знаешь + где книги." },
          },
          {
            kind: "match",
            id: "l6-m5",
            adjRu: "Чьи это вещи",
            nounRu: "Чьи",
            gender: "m",
            gloss: { es: "«Чьи» concierta con COSA plural (вещи), Урок 5", en: "'Чьи' agrees with plural THING (вещи), Lesson 5" },
          },
          {
            kind: "qa",
            id: "l6-m6",
            qRu: "Скажите, пожалуйста, где аптека? Вы знаете?",
            aRu: "Я не знаю. А Иван знает. Аптека там.",
            qGloss: { es: "Dígame, por favor, ¿dónde está la farmacia? ¿Lo sabe?", en: "Tell me, please, where is the pharmacy? Do you know?" },
            aGloss: { es: "No lo sé. Pero Iván sí. La farmacia está allí.", en: "I don't know. But Ivan does. The pharmacy is there." },
          },
        ],
      },
    ],
  },

  // ---------- 5. TEST DE CONTROL (Fase I) ----------
  lessonTest: {
    title: { es: "Test — Урок 6: Повторение (уроки 1–5) — control de la Fase I (Это, род, posesivos, А/И, отрицание, Где/Когда, imperativo, plural, Чей, I спр «знать», «Как вас зовут»)", en: "Test — Lesson 6: Повторение (Lessons 1–5) — Phase I control (Это, gender, possessives, А/И, negation, Где/Когда, imperative, plural, Чей, I conj 'знать', 'Как вас зовут')" },
    desc: {
      es: "35 preguntas de respuesta libre, ordenadas de fácil a difícil, que cubren todo el repertorio de la Fase I (уроки 1-5). Al final recibes un diagnóstico con las áreas a reforzar.",
      en: "35 free-answer questions, ordered easy to hard, covering the whole Phase I repertoire (lessons 1-5). At the end you get a diagnosis with the areas to reinforce.",
    },
    questions: [
      // --- FÁCIL (1-12): identificación aislada ---
      { id: "l6-q1", difficulty: "easy", category: "eto", prompt: { es: "Traduce: «Este es Iván.»", en: "Translate: 'This is Ivan.'" }, answer: "Это Иван.", accept: ["Это Иван.", "Это Иван"], trap: { es: "Это (invariable, Урок 1) + Иван.", en: "Это (invariable, Lesson 1) + Иван." } },
      { id: "l6-q2", difficulty: "easy", category: "gender", prompt: { es: "¿Género de «книга»? (м/ж/с)", en: "Gender of 'книга'? (m/f/n)" }, answer: "ж", trap: { es: "«книга» (-а) → ж → она (Урок 2).", en: "'книга' (-а) → feminine → она (Lesson 2)." } },
      { id: "l6-q3", difficulty: "easy", category: "posspron", prompt: { es: "«Это ___ книга.» (mi, ж).", en: "'Это ___ книга.' (my, f)." }, answer: "моя", trap: { es: "«книга» ж → posesivo ж: моя (Урок 3).", en: "'книга' feminine → possessive feminine: моя (Lesson 3)." } },
      { id: "l6-q4", difficulty: "easy", category: "plural", prompt: { es: "«студент» → plural.", en: "'студент' → plural." }, answer: "студенты", trap: { es: "м (cons) → -ы: студент→студенты (Урок 5).", en: "masculine (cons) → -ы: студент→студенты (Lesson 5)." } },
      { id: "l6-q5", difficulty: "easy", category: "where", prompt: { es: "«___ аптека?» (¿dónde está la farmacia?).", en: "'___ аптека?' (where is the pharmacy?)." }, answer: "Где", trap: { es: "«Где» = dónde (lugar, Урок 4).", en: "'Где' = where (place, Lesson 4)." } },
      { id: "l6-q6", difficulty: "easy", category: "neg", prompt: { es: "«Это ___ аптека.» (negativo).", en: "'Это ___ аптека.' (negative)." }, answer: "не", trap: { es: "«не» niega el sustantivo dentro de la frase (Урок 4).", en: "'не' negates the noun within the sentence (Lesson 4)." } },
      { id: "l6-q7", difficulty: "easy", category: "conjugation", prompt: { es: "«я» + «знать» → ___ (yo sé).", en: "'я' + 'знать' → ___ (I know)." }, answer: "знаю", trap: { es: "1.ª persona singular I спр: я знаю (-ю, Урок 5).", en: "1st persona singular I conj: я знаю (-ю, Lesson 5)." } },
      { id: "l6-q8", difficulty: "easy", category: "imperative", prompt: { es: "«Дай» significa… (da, tú / dé, usted).", en: "'Дай' means… (give, tú / give, usted)." }, answer: "da, tú", trap: { es: "«Дай» = da (tú, base sin -те); «Дайте» = dé (Урок 4).", en: "'Дай' = give (tú, base no -те); 'Дайте' = give (Lesson 4)." },
      accept: ["give, tú"]
      },
      { id: "l6-q9", difficulty: "easy", category: "pron1", prompt: { es: "«___ вас зовут?» (¿cómo se llama usted?).", en: "'___ вас зовут?' (what is your name, usted?)." }, answer: "Как", trap: { es: "«Как» = cómo (interrogativo de modo, Урок 5).", en: "'Как' = how (manner interrogative, Lesson 5)." } },
      { id: "l6-q10", difficulty: "easy", category: "eto", prompt: { es: "«Кто это?» significa… (¿quién es? / ¿qué es?).", en: "'Кто это?' means… (who is it? / what is it?)." }, answer: "¿quién es?", trap: { es: "«Кто» = quién (persona, animado, Урок 2).", en: "'Кто' = who (person, animate, Lesson 2)." },
      accept: ["who is it?"]
      },
      { id: "l6-q11", difficulty: "easy", category: "time", prompt: { es: "«когда» significa… (dónde / cuándo).", en: "'когда' means… (where / when)." }, answer: "cuándo", trap: { es: "«когда» = cuándo (tiempo, Урок 4); «Где» = dónde (lugar).", en: "'когда' = when (time, Lesson 4); 'Где' = where (place)." },
      accept: ["when"]
      },
      { id: "l6-q12", difficulty: "easy", category: "gender", prompt: { es: "¿Género de «метро»? (м/ж/с, ¿declinable?)", en: "Gender of 'метро'? (m/f/n, declinable?)" }, answer: "с, indeclinable", trap: { es: "«метро» (-о, extranjerismo) → с INDECLINABLE (Урок 4).", en: "'метро' (-о, loanword) → neuter INDECLINABLE (Lesson 4)." } },
      // --- MEDIO (13-26): completar / traducir corto ---
      { id: "l6-q13", difficulty: "medium", category: "eto", prompt: { es: "Traduce: «¿Es la farmacia?»", en: "Translate: 'Is this the pharmacy?'" }, answer: "Это аптека?", accept: ["Это аптека?", "Это аптека"], trap: { es: "Pregunta sin palabra interrogativa: «Это аптека?» (ИК-3, Уроки 1, 4).", en: "Question without question word: 'Это аптека?' (ИК-3, Lessons 1, 4)." } },
      { id: "l6-q14", difficulty: "medium", category: "posspron", prompt: { es: "«Чья это книга? —___» (mía, ж).", en: "'Чья это книга? —___' (mine, f)." }, answer: "Моя", trap: { es: "«книга» ж → posesivo ж: Моя (Уроки 3, 5).", en: "'книга' feminine → possessive feminine: Моя (Lessons 3, 5)." } },
      { id: "l6-q15", difficulty: "medium", category: "plural", prompt: { es: "«карандаш» → plural.", en: "'карандаш' → plural." }, answer: "карандаши", trap: { es: "Tras ш → -и (no -ы): карандаш→карандаши (Урок 5).", en: "After ш → -и (not -ы): карандаш→карандаши (Lesson 5)." } },
      { id: "l6-q16", difficulty: "medium", category: "where", prompt: { es: "Traduce: «¿Dónde está el metro?»", en: "Translate: 'Where is the metro?'" }, answer: "Где метро?", accept: ["Где метро?", "Где метро"], trap: { es: "Где + метро (sin «Это», nominativo bloque, Урок 4).", en: "Где + метро (no 'Это', nominative block, Lesson 4)." } },
      { id: "l6-q17", difficulty: "medium", category: "neg", prompt: { es: "Traduce: «Esto no es la farmacia.»", en: "Translate: 'This is not the pharmacy.'" }, answer: "Это не аптека.", accept: ["Это не аптека.", "Это не аптека"], trap: { es: "Это + не + аптека (Урок 4).", en: "Это + не + аптека (Lesson 4)." } },
      { id: "l6-q18", difficulty: "medium", category: "conjugation", prompt: { es: "«они» + «знать» → ___ (ellos saben).", en: "'они' + 'знать' → ___ (they know)." }, answer: "знают", trap: { es: "3.ª persona plural I спр: они знают (-ют, Урок 5).", en: "3rd persona plural I conj: они знают (-ют, Lesson 5)." } },
      { id: "l6-q19", difficulty: "medium", category: "imperative", prompt: { es: "Traduce: «Déme, por favor, el bolígrafo.» (usted)", en: "Translate: 'Give me the pen, please.' (usted)" }, answer: "Дайте, пожалуйста, ручку.", accept: ["Дайте, пожалуйста, ручку.", "Дайте, пожалуйста, ручку", "Дайте ручку, пожалуйста."], trap: { es: "Дайте (usted, -те) + пожалуйста + ручку (Урок 4).", en: "Дайте (usted, -те) + пожалуйста + ручку (Lesson 4)." } },
      { id: "l6-q20", difficulty: "medium", category: "pron1", prompt: { es: "«Как ___ зовут?» (tú, informal).", en: "'Как ___ зовут?' (tú, informal)." }, answer: "тебя", trap: { es: "tú → «тебя» (acusativo); usted → «вас» (Урок 5).", en: "tú → 'тебя' (undefined); usted → 'вас' (Lesson 5)." } },
      { id: "l6-q21", difficulty: "medium", category: "eto", prompt: { es: "«Это не аптека, ___ метро.» (no X, sino Y).", en: "'Это не аптека, ___ метро.' (not X, but Y)." }, answer: "а", trap: { es: "«не ... а ...» (Урок 4); А contrastivo del Урок 3.", en: "'не ... а ...' (Lesson 4); contrastive А from Lesson 3." } },
      { id: "l6-q22", difficulty: "medium", category: "posspron", prompt: { es: "«Чьи это книги? —___» (mías).", en: "'Чьи это книги? —___' (mine)." }, answer: "Мои", trap: { es: "Plural posesivo: Мои (una forma para los tres géneros, Урок 5).", en: "Possessive plural: Мои (one form for all three genders, Lesson 5)." } },
      { id: "l6-q23", difficulty: "medium", category: "time", prompt: { es: "Traduce: «¿Cuándo hace calor?»", en: "Translate: 'When is it hot?'" }, answer: "Когда жарко?", accept: ["Когда жарко?", "Когда жарко"], trap: { es: "Когда + жарко (estado impersonal, Урок 4).", en: "Когда + жарко (impersonal state, Lesson 4)." } },
      { id: "l6-q24", difficulty: "medium", category: "conj", prompt: { es: "«Это Иван, ___ это Анна.» (y, en oposición).", en: "'Это Иван, ___ это Анна.' (and, in opposition)." }, answer: "а", trap: { es: "А contrastivo/secuencial (Урок 3); «и» sería copulativo (juntos).", en: "Contrastive/sequential А (Lesson 3); 'и' would be copulative (together)." } },
      { id: "l6-q25", difficulty: "medium", category: "order", prompt: { es: "Ordena las palabras y escribe la frase:", en: "Order the words and write the sentence:" }, answer: "Это Иван.", accept: ["Это Иван.", "Это Иван"], words: ["Это", "Иван."], trap: { es: "Это + Иван (Урок 1).", en: "Это + Иван (Lesson 1)." } },
      { id: "l6-q26", difficulty: "medium", category: "pron1", prompt: { es: "«Меня ___ Виктор.» (me llamo Víctor).", en: "'Меня ___ Виктор.' (my name is Victor)." }, answer: "зовут", trap: { es: "«зовут» (3.ª persona plural impersonal); no «зовёт» (3.ª persona singular, Урок 5).", en: "'зовут' (3rd persona plural impersonal); not 'зовёт' (3rd persona singular, Lesson 5)." } },
      // --- DIFÍCIL (27-35): frases multi-pieza / mini-diálogo ---
      { id: "l6-q27", difficulty: "hard", category: "imperative", prompt: { es: "Traduce: «Dígame, por favor, ¿dónde está el metro?» (usted)", en: "Translate: 'Tell me, please, where is the metro?' (usted)" }, answer: "Скажите, пожалуйста, где метро?", accept: ["Скажите, пожалуйста, где метро?", "Скажите, пожалуйста, где метро", "Скажите пожалуйста, где метро?"], trap: { es: "Скажите (usted, -ите) + пожалуйста + где метро (Уроки 4, 5).", en: "Скажите (usted, -ите) + пожалуйста + где метро (Lessons 4, 5)." } },
      { id: "l6-q28", difficulty: "hard", category: "posspron", prompt: { es: "Traduce: «—¿De quién son estas cosas? —Mías.»", en: "Translate: '—Whose things are these? —Mine.'" }, answer: "—Чьи это вещи? —Мои.", accept: ["—Чьи это вещи? —Мои.", "Чьи это вещи? Мои.", "—Чьи это вещи? —Мои."], trap: { es: "Чьи (plural) + это + вещи + Мои (posesivo plural, Урок 5).", en: "Чьи (plural) + это + вещи + Мои (possessive plural, Lesson 5)." } },
      { id: "l6-q29", difficulty: "hard", category: "conjugation", prompt: { es: "Traduce: «Ellos no saben dónde está el metro.»", en: "Translate: 'They don't know where the metro is.'" }, answer: "Они не знают, где метро.", accept: ["Они не знают, где метро.", "Они не знают, где метро", "Они не знают где метро."], trap: { es: "Они + не + знают (3.ª persona plural) + где метро (Уроки 4, 5).", en: "Они + не + знают (3rd persona plural) + где метро (Lessons 4, 5)." } },
      { id: "l6-q30", difficulty: "hard", category: "eto", prompt: { es: "Traduce el mini-diálogo: «—¿Es la farmacia? —No, no es la farmacia, sino el metro. ¿Y dónde está la farmacia?»", en: "Translate the mini-dialogue: '—Is this the pharmacy? —No, it's not the pharmacy, but the metro. And where is the pharmacy?'" }, answer: "—Это аптека? —Нет, это не аптека, а метро. А где аптека?", accept: ["—Это аптека? —Нет, это не аптека, а метро. А где аптека?", "Это аптека? Нет, это не аптека, а метро. А где аптека?", "—Это аптека? —Нет, это не аптека, а метро. —А где аптека?"], trap: { es: "Это аптека? + Нет + не...а + А где аптека? (Уроки 1, 3, 4).", en: "Это аптека? + Нет + не...а + А где аптека? (Lessons 1, 3, 4)." } },
      { id: "l6-q31", difficulty: "hard", category: "plural", prompt: { es: "«словарь» → plural.", en: "'словарь' → plural." }, answer: "словари", trap: { es: "м -ь → -и: словарь→словари (Урок 5).", en: "masculine -ь → -и: словарь→словари (Lesson 5)." } },
      { id: "l6-q32", difficulty: "hard", category: "neg", prompt: { es: "«Ивана ___» (Iván no está, ausencia).", en: "'Ивана ___' (Ivan is not here, absence)." }, answer: "нет", trap: { es: "«нет» = ausencia/existencia: «Ивана нет» (Урок 4).", en: "'нет' = absence/existence: 'Ивана нет' (Lesson 4)." } },
      { id: "l6-q33", difficulty: "hard", category: "order", prompt: { es: "Ordena las palabras y escribe la frase:", en: "Order the words and write the sentence:" }, answer: "Чьи это вещи?", accept: ["Чьи это вещи?", "Чьи это вещи"], words: ["Чьи", "это", "вещи?"], trap: { es: "Чьи (plural) + это + вещи (Урок 5).", en: "Чьи (plural) + это + вещи (Lesson 5)." } },
      { id: "l6-q34", difficulty: "hard", category: "pron1", prompt: { es: "Traduce el mini-diálogo: «—¿Cómo se llama usted? —Me llamo Víctor.»", en: "Translate the mini-dialogue: '—What is your name? —My name is Victor.'" }, answer: "—Как вас зовут? —Меня зовут Виктор.", accept: ["—Как вас зовут? —Меня зовут Виктор.", "Как вас зовут? Меня зовут Виктор.", "—Как вас зовут? —Меня зовут Виктор."], trap: { es: "Как + вас + зовут? / Меня + зовут + Виктор (Урок 5).", en: "Как + вас + зовут? / Меня + зовут + Виктор (Lesson 5)." } },
      { id: "l6-q35", difficulty: "hard", category: "eto", prompt: { es: "Traduce el mini-diálogo completo: «—¿Cómo se llama usted? —Me llamo Víctor. ¿De quién son estas cosas? —Son mías. Dígame, ¿dónde está la farmacia? —No lo sé.»", en: "Translate the full mini-dialogue: '—What is your name? —My name is Victor. Whose things are these? —They are mine. Tell me, where is the pharmacy? —I don't know.'" }, answer: "—Как вас зовут? —Меня зовут Виктор. Чьи это вещи? —Мои. Скажите, где аптека? —Я не знаю.", accept: ["—Как вас зовут? —Меня зовут Виктор. Чьи это вещи? —Мои. Скажите, где аптека? —Я не знаю.", "Как вас зовут? Меня зовут Виктор. Чьи это вещи? Мои. Скажите, где аптека? Я не знаю.", "—Как вас зовут? —Меня зовут Виктор. —Чьи это вещи? —Мои. —Скажите, где аптека? —Я не знаю."], trap: { es: "Как вас зовут + Меня зовут Виктор + Чьи это вещи + Мои + Скажите где аптека + Я не знаю (Уроки 1-5).", en: "Как вас зовут + Меня зовут Виктор + Чьи это вещи + Мои + Скажите где аптека + Я не знаю (Lessons 1-5)." } },
    ],
  },
};
