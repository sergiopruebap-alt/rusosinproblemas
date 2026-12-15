import type { DorogaModule } from "./doroga1-grammar";

// ============================================================
//  FASE II · УРОК 8 — «Что вы делаете? Вы читаете по-русски?»
//  PDF: «Дорога в Россию 1», Урок 8 (págs. ~120–144 del libro).
//  Грамматический материал del урок (verbatim del índice del PDF):
//    • Глаголы II спряжения в настоящем времени.
//    • Особенности спряжения глаголов с частицей -СЯ.
//    • Винительный падеж существительных и личных местоимений
//      в значении прямого объекта.
//    • Отрицательные местоимения НИКОГО, НИЧЕГО.
//    • Инфинитив после глагола ЛЮБИТЬ.
//    • Сопоставление ситуаций употребления глаголов УЧИТЬ и УЧИТЬСЯ.
//    • Сложноподчинённое предложение с союзом ПОЭТОМУ.
//    • Конструкция: ГДЕ МОЖНО + инфинитив глагола.
//  Mismo nivel y estructura que L7_MODULE (5 subCards, 4 fórmulas,
//  síntesis con algoritmo + formulaBlock + 3 buildChains, 6 temas
//  de ejercicios mixtos y lessonTest de 35 preguntas).
// ============================================================

export const L8_MODULE: DorogaModule = {
  id: "l8",
  book: 1,
  lesson: 8,
  fase: "II",
  urokTitleRu: "Что вы делаете? Вы читаете по-русски?",
  urokTitleEs: "¿Qué hace usted? ¿Lee usted ruso?",
  skill: {
    es: "Conjugar verbos en presente (I y II спряжение).\nUsar los reflexivos con -СЯ y distinguir учить / учиться.\nFormar el acusativo del objeto directo: книгу, Антона, меня/тебя/его.\nNegar con никто / ничего.\nExpresar gustos con «люблю + infinitivo».\nConectar resultados con «поэтому».",
    en: "Conjugate present-tense verbs (I and II conjugation).\nUse -СЯ reflexives and tell учить / учиться apart.\nForm the accusative direct object: книгу, Антона, меня/тебя/его.\nNegate with никто / ничего.\nExpress likes with «люблю + infinitive».\nConnect results with «поэтому».",
  },
  requires: ["l5", "l7"], // I спряжение (знать) + plural (L5); adjetivos + что/потому что (L7)

  // ---------- 1. SUB-TARJETAS DE GRAMÁTICA PURA ----------
  subCards: [
    /* __L8_SUBCARDS__ */
    // ---- 1.1 Conjugación en presente: I y II спряжение ----
    {
      id: "l8-conj",
      ruleStructured: {
        lead: { es: "Dos conjugaciones; la 2.ª persona del singular decide: -ешь (I) / -ишь (II).", en: "Two conjugations; the 2nd person singular decides: -ешь (I) / -ишь (II)." },
        points: [
          { tag: { es: "I спр.", en: "I conj." }, text: { es: "-ать / -ять / -еть → -ю -ешь -ет -ем -ете -ют (делать, работать, читать)", en: "-ать / -ять / -еть → -ю -ешь -ет -ем -ете -ют (делать, работать, читать)" } },
          { tag: { es: "II спр.", en: "II conj." }, text: { es: "-ить → -ю -ишь -ит -им -ите -ят (говорить, смотреть, любить)", en: "-ить → -ю -ишь -it -im -ите -ят (говорить, смотреть, любить)" } },
          { tag: { es: "marca clave", en: "key marker" }, text: { es: "2.ª sing.: -ешь = I спр.; -ишь = II спр.", en: "2nd sg.: -ешь = I conj.; -ишь = II conj." } },
          { tag: { es: "excepción", en: "exception" }, text: { es: "«жить» (-ить) conjuga como I спр.: живу / живёшь / живут", en: "'жить' (-ить) conjugates as I conj.: живу / живёшь / живут" } },
        ],
      },
      title: {
        es: "Conjugación en presente: I y II спряжение",
        en: "Present tense conjugation: I and II conjugation",
      },
      rule: {
        es: "Los verbos rusos se agrupan en dos conjugaciones. La I спряжение agrupa verbos cuyo infinitivo produce las desinencias -ю, -ешь, -ет, -ем, -ете, -ют (делать, работать, читать, знать, гулять, слушать). La II спряжение agrupa los verbos en -ить con -ю, -ишь, -ит, -им, -ите, -ят (говорить, смотреть, любить, варить). El rasgo que las distingue es la 2.ª persona del singular: -ешь (I) frente a -ишь (II). Excepción famosa: «жить» acaba en -ить pero conjuga como I спр. (живу / живёшь / живёт / живём / живёте / живут).",
        en: "Russian verbs fall into two conjugations. I conjugation groups verbs whose infinitive stem yields -ю, -ешь, -ет, -ем, -ете, -ют (делать, работать, читать, знать, гулять, слушать). II conjugation groups -ить verbs with -ю, -ишь, -ит, -им, -ите, -ят (говорить, смотреть, любить, варить). The tell-tale sign is the 2nd person singular: -ешь (I) vs -ишь (II). Famous exception: «жить» ends in -ить but conjugates as I conj. (живу / живёшь / живёт / живём / живёте / живут).",
      },
      why: {
        es: "El ruso clasifica los verbos exactamente como el español: por la terminación del infinitivo sabes a qué familia pertenece y desde ahí generas todas las personas. Tú ya haces esto con -ar / -er / -ir: «hablar» da hablo-hablas-habla, «comer» da como-comes-come. El ruso tiene solo dos familias (I y II спряжение) y te pide mirar la 2.ª persona del singular — el «ты» — igual que tú marcas la familia en el «tú»: -ешь (I, como -ar) frente a -ишь (II, como -er/-ir). «Ты делаешь / ты говоришь» funciona como «tú hablas / tú comes»: la forma del tú te dice toda la familia.\n\nPor eso «жить» es tan fácil de aceptar: el español está lleno de esos verbos que llevan el traje de una familia pero conjugan con otra. «Saber» acaba en -er, pero hace «sé» (no «sabo»); «tener» hace «tengo» (no «teno»). «Жить» acaba en -ить (traje de II), pero conjuga como I: живёшь, живут. No es un capricho ruso: es tu «sé» trasladado a la morfología.",
        en: "Russian classifies verbs exactly like Spanish: by the infinitive ending you know which family it belongs to, and from there you generate every person. You already do this with -ar / -er / -ir: 'hablar' gives hablo-hablas-habla, 'comer' gives como-comes-come. Russian has only two families (I and II conjugation) and asks you to look at the 2nd person singular — the 'ты' — just as you mark the family in the 'tú': -ешь (I, like -ar) vs -ишь (II, like -er/-ir). 'Ты делаешь / ты говоришь' works like 'tú hablas / tú comes': the tú-form tells you the whole family.\n\nThat's why 'жить' is so easy to accept: Spanish is full of such verbs that wear one family's clothes but conjugate with another. 'Saber' ends in -er but makes 'sé' (not 'sabo'); 'tener' makes 'tengo' (not 'teno'). 'Жить' ends in -ить (II's clothes) but conjugates as I: живёшь, живут. Not a Russian whim: it's your 'sé' moved into morphology.",
      },
      table: {
        caption: {
          es: "Paradigma comparado: I спряжение (делать) y II спряжение (говорить)",
          en: "Comparative paradigm: I conjugation (делать) and II conjugation (говорить)",
        },
        headers: [
          { es: "Pronombre", en: "Pronoun" },
          { es: "I спр. — делать", en: "I conj. — делать" },
          { es: "II спр. — говорить", en: "II conj. — говорить" },
        ],
        rows: [
          { label: { es: "я", en: "I" }, cells: ["делаю", "говорю"] },
          { label: { es: "ты", en: "you (sg.)" }, cells: ["делаешь", "говоришь"] },
          { label: { es: "он / она", en: "he / she" }, cells: ["делает", "говорит"] },
          { label: { es: "мы", en: "we" }, cells: ["делаем", "говорим"] },
          { label: { es: "вы", en: "you (pl.)" }, cells: ["делаете", "говорите"] },
          { label: { es: "они", en: "they" }, cells: ["делают", "говорят"] },
        ],
      },
      examples: [
        { ru: "Я работаю здесь.", es: "Trabajo aquí.", en: "I work here." },
        { ru: "Ты говоришь по-русски?", es: "¿Hablas ruso?", en: "Do you speak Russian?" },
        { ru: "Он смотрит телевизор.", es: "Él mira la televisión.", en: "He watches television." },
        { ru: "Мы слушаем музыку.", es: "Escuchamos música.", en: "We listen to music." },
        { ru: "Вы читаете газету.", es: "Usted(es) lee(n) el periódico.", en: "You read the newspaper." },
        { ru: "Они живут в Москве.", es: "Ellos viven en Moscú.", en: "They live in Moscow." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa con el verbo entre paréntesis, en presente.", en: "Complete with the verb in brackets, in the present." },
          ru: "Он ___ по-русски. (говорить)",
          options: ["говорит", "говорят", "говоришь", "говорю"],
          answer: "говорит",
          explanation: { es: "«говорить» es II спр. → 3.ª pers. sing. -ит: «он говорит».", en: "'говорить' is II conj. → 3rd sg. -ит: 'он говорит'." },
          trap: { es: "Trampa: «говорят» es 3.ª persona PLURAL (они). «говоришь» es 2.ª singular (ты). El II спр. se reconoce por -ишь / -ит.", en: "Trap: 'говорят' is 3rd PLURAL (они). 'говоришь' is 2nd singular (ты). II conj. is spotted by -ишь / -ит." },
        },
        {
          prompt: { es: "Completa con el verbo entre paréntesis, en presente.", en: "Complete with the verb in brackets, in the present." },
          ru: "Ты ___ здесь? (работать)",
          options: ["работаешь", "работаишь", "работаете", "работает"],
          answer: "работаешь",
          explanation: { es: "«работать» es I спр. → 2.ª sing. -ешь: «ты работаешь».", en: "'работать' is I conj. → 2nd sg. -ешь: 'ты работаешь'." },
          trap: { es: "Trampa: «работаишь» NO existe — la I спр. nunca lleva -ишь. «работаете» es «вы». Confundir I y II спр. es el error nº 1.", en: "Trap: 'работаишь' does NOT exist — I conj. never takes -ишь. 'работаете' is 'вы'. Mixing I and II conj. is the #1 error." },
        },
        {
          prompt: { es: "Completa con el verbo entre paréntesis, en presente.", en: "Complete with the verb in brackets, in the present." },
          ru: "Они ___ фильм. (смотреть)",
          options: ["смотрят", "смотрют", "смотрете", "смотрит"],
          answer: "смотрят",
          explanation: { es: "«смотреть» es II спр. → 3.ª plural -ят: «они смотрят».", en: "'смотреть' is II conj. → 3rd pl. -ят: 'они смотрят'." },
          trap: { es: "Trampa: «смотрют» NO existe — la II спр. en plural es -ят, no -ют (ése es el I спр.). «смотрете» es «вы».", en: "Trap: 'смотрют' does NOT exist — II conj. plural is -ят, not -ют (that's I conj.). 'смотрете' is 'вы'." },
        },
        {
          prompt: { es: "Completa con el verbo entre paréntesis, en presente.", en: "Complete with the verb in brackets, in the present." },
          ru: "Мы ___ газету. (читать)",
          options: ["читаем", "читаим", "читаете", "читают"],
          answer: "читаем",
          explanation: { es: "«читать» es I спр. → 1.ª plural -ем: «мы читаем».", en: "'читать' is I conj. → 1st pl. -ем: 'мы читаем'." },
          trap: { es: "Trampa: «читаим» NO existe (la I спр. no usa -им, ése es II спр.). «читаете» es «вы», «читают» es «они».", en: "Trap: 'читаим' does NOT exist (I conj. doesn't use -им, that's II conj.). 'читаете' is 'вы', 'читают' is 'они'." },
        },
        {
          prompt: { es: "Completa con el verbo entre paréntesis, en presente.", en: "Complete with the verb in brackets, in the present." },
          ru: "Где вы ___? (жить)",
          options: ["живёте", "живите", "живяте", "живёт"],
          answer: "живёте",
          explanation: { es: "«жить» acaba en -ить PERO es I спр.: живу / живёшь / живёт / живём / живёте / живут. → «вы живёте».", en: "'жить' ends in -ить BUT is I conj.: живу / живёшь / живёт / живём / живёте / живут. → 'вы живёте'." },
          trap: { es: "TRAMPA: «жить» es la excepción más famosa: aunque acaba en -ить, conjuga como I спр. (-ёшь, -ют), no como II (-ишь, -ят). «Где вы живёте?» se ve en el Урок 8 del libro.", en: "TRAP: 'жить' is the most famous exception: though it ends in -ить, it conjugates as I conj. (-ёшь, -ют), not II (-ишь, -ят). 'Где вы живёте?' appears in Lesson 8 of the book." },
        },
        {
          prompt: { es: "Completa con el verbo entre paréntesis, en presente.", en: "Complete with the verb in brackets, in the present." },
          ru: "Она ___ в парке. (гулять)",
          options: ["гуляет", "гуляит", "гуляют", "гуляешь"],
          answer: "гуляет",
          explanation: { es: "«гулять» es I спр. → 3.ª sing. -ет: «она гуляет».", en: "'гулять' is I conj. → 3rd sg. -ет: 'она гуляет'." },
          trap: { es: "Trampa: «гуляит» NO existe (-ить del infinitivo no implica II спр. aquí; «гулять» es I). «гуляют» es «они».", en: "Trap: 'гуляит' does NOT exist (the -ить of the infinitive doesn't imply II conj. here; 'гулять' is I). 'гуляют' is 'они'." },
        },
      ],
      linkTheory: {
        kind: "conjugation",
        targetId: "present",
        anchor: "conj-rules",
        label: { es: "Ver conjugación completa en Teoría", en: "See full conjugation in Theory" },
      },
    },

    // ---- 1.2 Partícula -СЯ: reflexivos y УЧИТЬ vs УЧИТЬСЯ ----
    {
      id: "l8-sya",
      ruleStructured: {
        lead: { es: "-СЯ hace el verbo reflexivo: -ся tras consonante, -сь tras vocal.", en: "-СЯ makes the verb reflexive: -ся after a consonant, -сь after a vowel." },
        points: [
          { tag: { es: "-ся / -сь", en: "-ся / -сь" }, text: { es: "-ся tras consonante (учишься), -сь tras vocal (учусь)", en: "-ся after a consonant (учишься), -сь after a vowel (учусь)" } },
          { tag: { es: "paradigma", en: "paradigm" }, text: { es: "учусь / учишься / учится / учимся / учитесь / учатся", en: "учусь / учишься / учится / учимся / учитесь / учатся" } },
          { tag: { es: "УЧИТЬ", en: "УЧИТЬ" }, text: { es: "+ objeto acusativo: учу русский (enseñar / estudiar algo)", en: "+ accusative object: учу русский (teach / study something)" } },
          { tag: { es: "УЧИТЬСЯ", en: "УЧИТЬСЯ" }, text: { es: "+ lugar / infinitivo: учусь в университете, учусь читать", en: "+ place / infinitive: учусь в университете, учусь читать" } },
        ],
      },
      title: {
        es: "Partícula -СЯ: verbos reflexivos y УЧИТЬ vs УЧИТЬСЯ",
        en: "The -СЯ particle: reflexive verbs and УЧИТЬ vs УЧИТЬСЯ",
      },
      rule: {
        es: "La partícula -СЯ (o -сь tras vocal) convierte un verbo en reflexivo: la acción recae sobre el sujeto. Se conjuga igual que el verbo base, añadiendo -ся / -сь al final: учиться → учусь (vocal + -сь), учишься (consonante + -ся), учится, учимся, учитесь, учатся. Verbos típicos: учиться, заниматься, интересоваться, улыбаться, одеваться. El contraste clave del урок: УЧИТЬ = enseñar / estudiar ALGO (objeto en acusativo: учу русский, учу стих), УЧИТЬСЯ = estudiar DÓNDE / QUÉ (учусь в университете, учусь читать) — sin objeto directo.",
        en: "The -СЯ particle (or -сь after a vowel) makes a verb reflexive: the action reflects on the subject. It conjugates like the base verb, adding -ся / -сь at the end: учиться → учусь (vowel + -сь), учишься (consonant + -ся), учится, учимся, учитесь, учатся. Typical verbs: учиться, заниматься, интересоваться, улыбаться, одеваться. The lesson's key contrast: УЧИТЬ = teach / study SOMETHING (accusative object: учу русский, учу стих), УЧИТЬСЯ = study WHERE / WHAT (учусь в университете, учусь читать) — with no direct object.",
      },
      why: {
        es: "El ruso hace con -СЯ lo que tú haces con el «-se» de levantarse, vestirse o ducharse: marca que la acción se dobla sobre el sujeto. «Я одеваюсь» es exactamente «me visto»: misma idea, solo que el ruso pega la marca al final del verbo (-ся / -сь) en vez de soltar un pronombre delante. Y el contraste УЧИТЬ / УЧИТЬСЯ es el contraste que ya vives entre «enseñar» y «aprender»: «enseñar» es transitivo y exige objeto («enseño ruso» = учу русский), mientras que «aprender a leer» o «estudiar en la universidad» no llevan objeto directo — son учусь читать y учусь в университете.\n\nPor eso «учу» sin objeto suena tan roto en ruso como «enseño» sin nada detrás en español: el verbo pide su complemento. Y por eso учиться se basta a sí mismo con un lugar o un infinitivo: hace el trabajo de tu «aprender» y de tu «estudiar», verbos que no necesitan un qué, solo un dónde o un para qué.",
        en: "Russian does with -СЯ what you do with the '-se' of levantarse, vestirse or ducharse: it marks that the action folds back on the subject. 'Я одеваюсь' is exactly 'me visto': same idea, except Russian glues the marker to the end of the verb (-ся / -сь) instead of dropping a pronoun in front. And the УЧИТЬ / УЧИТЬСЯ contrast is the one you already live between 'enseñar' and 'aprender': 'enseñar' is transitive and demands an object ('enseño ruso' = учу русский), while 'aprender a leer' or 'estudiar en la universidad' take no direct object — they're учусь читать and учусь в университете.\n\nThat's why 'учу' without an object sounds as broken in Russian as 'enseño' with nothing after it in Spanish: the verb demands its complement. And that's why учиться stands on its own with a place or an infinitive: it does the job of your 'aprender' and your 'estudiar', verbs that need no 'what', only a 'where' or a 'what for'.",
      },
      table: {
        caption: {
          es: "Conjugación de «учиться» y contraste УЧИТЬ / УЧИТЬСЯ",
          en: "Conjugation of «учиться» and the УЧИТЬ / УЧИТЬСЯ contrast",
        },
        headers: [
          { es: "Persona", en: "Person" },
          { es: "учиться (reflexivo)", en: "учиться (reflexive)" },
          { es: "УЧИТЬ (con objeto)", en: "УЧИТЬ (with object)" },
        ],
        rows: [
          { label: { es: "я", en: "I" }, cells: ["учусь", "учу"] },
          { label: { es: "ты", en: "you (sg.)" }, cells: ["учишься", "учишь"] },
          { label: { es: "он / она", en: "he / she" }, cells: ["учится", "учит"] },
          { label: { es: "мы", en: "we" }, cells: ["учимся", "учим"] },
          { label: { es: "вы", en: "you (pl.)" }, cells: ["учитесь", "учите"] },
          { label: { es: "они", en: "they" }, cells: ["учатся", "учат"] },
        ],
      },
      examples: [
        { ru: "Я учусь в университете.", es: "Estudio en la universidad.", en: "I study at the university." },
        { ru: "Она учит английский.", es: "Ella enseña / estudia inglés.", en: "She teaches / studies English." },
        { ru: "Мы занимаемся спортом.", es: "Practicamos deporte.", en: "We do sports." },
        { ru: "Он интересуется музыкой.", es: "Él se interesa por la música.", en: "He is interested in music." },
        { ru: "Я учусь читать по-русски.", es: "Aprendo a leer en ruso.", en: "I am learning to read Russian." },
        { ru: "Они учат новые слова.", es: "Ellos estudian palabras nuevas.", en: "They study new words." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa con el verbo entre paréntesis, en presente.", en: "Complete with the verb in brackets, in the present." },
          ru: "Я ___ в Москве. (учиться)",
          options: ["учусь", "учюсь", "учат", "учу"],
          answer: "учусь",
          explanation: { es: "«учиться»: 1.ª sing. = учу + -сь (tras vocal) = «учусь».", en: "'учиться': 1st sg. = учу + -сь (after vowel) = 'учусь'." },
          trap: { es: "Trampa: «учюсь» NO se escribe — tras vocal se usa -сь, y el verbo pierde la -и: учусь (no «учюсь»). «учу» es УЧИТЬ sin -СЯ.", en: "Trap: 'учюсь' is NOT written — after a vowel you use -сь, and the verb drops the -и: учусь (not 'учюсь'). 'учу' is УЧИТЬ without -СЯ." },
        },
        {
          prompt: { es: "Completa con el verbo entre paréntesis, en presente.", en: "Complete with the verb in brackets, in the present." },
          ru: "Где ты ___? (учиться)",
          options: ["учишься", "учишся", "учишь", "учитесь"],
          answer: "учишься",
          explanation: { es: "«учиться»: 2.ª sing. = учишь + -ся (tras consonante ш) = «учишься».", en: "'учиться': 2nd sg. = учишь + -ся (after consonant ш) = 'учишься'." },
          trap: { es: "Trampa ortográfica: tras consonante se escribe -ся (no -сь): учишься. «учишь» sola es УЧИТЬ (con objeto: учишь русский).", en: "Spelling trap: after a consonant you write -ся (not -сь): учишься. Bare 'учишь' is УЧИТЬ (with object: учишь русский)." },
        },
        {
          prompt: { es: "УЧИТЬ o УЧИТЬСЯ: ¿qué enseñas / estudias?", en: "УЧИТЬ or УЧИТЬСЯ: what do you teach / study?" },
          ru: "Я ___ русский язык.",
          options: ["учу", "учусь", "учится", "учим"],
          answer: "учу",
          explanation: { es: "Hay objeto directo (русский язык, acusativo) → УЧИТЬ: «Я учу русский язык».", en: "There's a direct object (русский язык, accusative) → УЧИТЬ: 'Я учу русский язык'." },
          trap: { es: "Trampa: «учусь» sería para «dónde / a hacer qué» (учусь в университете / учусь читать), no para un objeto. Aquí hay objeto → УЧИТЬ sin -СЯ.", en: "Trap: 'учусь' is for 'where / to do what' (учусь в университете / учусь читать), not for an object. Here there's an object → УЧИТЬ without -СЯ." },
        },
        {
          prompt: { es: "УЧИТЬ или УЧИТЬСЯ: ¿dónde estudias?", en: "УЧИТЬ or УЧИТЬСЯ: where do you study?" },
          ru: "Я ___ в университете.",
          options: ["учусь", "учу", "учатся", "учите"],
          answer: "учусь",
          explanation: { es: "Rige lugar (в университете), sin objeto directo → УЧИТЬСЯ: «Я учусь в университете».", en: "It takes a place (в университете), no direct object → УЧИТЬСЯ: 'Я учусь в университете'." },
          trap: { es: "Trampa: «учу в университете» suena incompleto en ruso — «учу» pide un objeto (учу что?), no un lugar. Para lugar se usa учиться.", en: "Trap: 'учу в университете' sounds incomplete in Russian — 'учу' wants an object (учу что?), not a place. For a place you use учиться." },
        },
        {
          prompt: { es: "Completa con el verbo entre paréntesis, en presente.", en: "Complete with the verb in brackets, in the present." },
          ru: "Мы ___ музыкой. (интересоваться)",
          options: ["интересуемся", "интересуем", "интересуется", "интересуетесь"],
          answer: "интересуемся",
          explanation: { es: "«интересоваться» (I спр. + -ся): 1.ª plural = интересуем + -ся = «интересуемся».", en: "'интересоваться' (I conj. + -ся): 1st pl. = интересуем + -ся = 'интересуемся'." },
          trap: { es: "Trampa: «интересуем» (sin -СЯ) falta la partícula reflexiva — este verbo SIEMPRE lleva -ся. «интересуетесь» es «вы».", en: "Trap: 'интересуем' (without -СЯ) is missing the reflexive particle — this verb ALWAYS takes -ся. 'интересуетесь' is 'вы'." },
        },
        {
          prompt: { es: "Completa con el verbo entre paréntesis, en presente.", en: "Complete with the verb in brackets, in the present." },
          ru: "Они ___ в школе. (учиться)",
          options: ["учатся", "учат", "учиться", "учится"],
          answer: "учатся",
          explanation: { es: "«учиться»: 3.ª plural = учат + -ся = «учатся».", en: "'учиться': 3rd pl. = учат + -ся = 'учатся'." },
          trap: { es: "Trampa: «учат» (sin -СЯ) es УЧИТЬ (ellos enseñan algo). Con lugar (в школе) se necesita учатся. «учится» es él / ella (singular); «учиться» es el infinitivo.", en: "Trap: 'учат' (without -СЯ) is УЧИТЬ (they teach something). With a place (в школе) you need учатся. 'учится' is he / she (singular); 'учиться' is the infinitive." },
        },
      ],
      linkTheory: {
        kind: "aspect",
        targetId: "reflexive",
        anchor: "reflexive-sya",
        label: { es: "Verbos reflexivos en Teoría", en: "Reflexive verbs in Theory" },
      },
    },

    // ---- 1.3 Caso acusativo: objeto directo ----
    {
      id: "l8-acc",
      ruleStructured: {
        lead: { es: "El acusativo marca el objeto directo (кого? что?).", en: "The accusative marks the direct object (кого? что?)." },
        points: [
          { tag: { es: "m inanimado", en: "m inanimate" }, text: { es: "= nominativo, sin cambio (журнал → журнал)", en: "= nominative, no change (журнал → журнал)" } },
          { tag: { es: "m animado", en: "m animate" }, text: { es: "-а / -я (Антон → Антона, друг → друга)", en: "-а / -я (Антон → Антона, друг → друга)" } },
          { tag: { es: "femenino", en: "feminine" }, text: { es: "-а / -я → -у / -ю (книга → книгу, мама → маму)", en: "-а / -я → -у / -ю (книга → книгу, мама → маму)" } },
          { tag: { es: "neutro", en: "neuter" }, text: { es: "= nominativo, sin cambio (письмо → письмо)", en: "= nominative, no change (письмо → письмо)" } },
          { tag: { es: "pronombres", en: "pronouns" }, text: { es: "меня / тебя / его / её / нас / вас / их", en: "меня / тебя / его / её / нас / вас / их" } },
        ],
      },
      title: {
        es: "Caso acusativo: el objeto directo (sustantivos y pronombres)",
        en: "Accusative case: the direct object (nouns and pronouns)",
      },
      rule: {
        es: "El acusativo marca el objeto directo (кого? что? = ¿a quién? / ¿qué?). Inanimado masculino sing. = igual al nominativo (журнал → журнал, телевизор → телевизор). Animado masculino sing. (personas) → -а / -я (Антон → Антона, студент → студента, друг → друга). Femenino -а / -я → -у / -ю (книга → книгу, мама → маму, неделя → неделю). Neutro = igual al nominativo (письмо → письмо, окно → окно). Pronombres personales: я → меня, ты → тебя, он → его, она → её, мы → нас, вы → вас, они → их.",
        en: "The accusative marks the direct object (кого? что? = whom? / what?). Inanimate masculine sg. = same as nominative (журнал → журнал, телевизор → телевизор). Animate masculine sg. (people) → -а / -я (Антон → Антона, студент → студента, друг → друга). Feminine -а / -я → -у / -ю (книга → книгу, мама → маму, неделя → неделю). Neuter = same as nominative (письмо → письмо, окно → окно). Personal pronouns: я → меня, ты → тебя, он → его, она → её, мы → нас, вы → вас, они → их.",
      },
      why: {
        es: "El acusativo ruso hace lo que tú haces cada vez que distingues al ser de la cosa. En español marcas al objeto animado con la «a personal»: dices «veo al pintor» pero «veo la casa». Esa a es tu cerebro diciendo: lo que miro es alguien, no algo. El ruso dice lo mismo — solo que, en vez de clavar una preposición delante, dobla sobre el sustantivo la marca del genitivo (-а), porque el genitivo era ya la marca de «el otro, concreto». Por eso «знаю Антона» lleva -а como tu «al» delante; y el femenino cambia a -у (книгу) por la misma lógica: en español la hembra se marca con -a final (cansada, la casa), y el ruso desplaza esa marca al acusativo.\n\nLo inevitable: los masculinos inanimados (журнал) y los neutros (письмо) no cambian, porque en español tampoco llevaban a personal ni marca nueva: «veo la revista», «veo la carta». Y los pronombres tienen formas propias (его, её, их) igual que el español tiene «lo, la, los, las» — palabras-símbolo que no se declinan, solo se memorizan.",
        en: "The Russian accusative does what you do every time you tell a being from a thing. In Spanish you mark the animate object with the 'personal a': you say 'veo al pintor' but 'veo la casa'. That a is your brain saying: what I look at is someone, not something. Russian says the same — only, instead of sticking a preposition in front, it folds the genitive marker (-а) onto the noun, because the genitive was already the marker of 'the other, concrete'. That's why 'знаю Антона' carries -а like your 'al' in front; and the feminine changes to -у (книгу) by the same logic: in Spanish the feminine is marked with final -a (cansada, la casa), and Russian shifts that marker into the accusative.\n\nWhat's inevitable: inanimate masculines (журнал) and neuters (письмо) don't change, because in Spanish they took no personal a and no new marker either: 'veo la revista', 'veo la carta'. And pronouns have their own forms (его, её, их) just as Spanish has 'lo, la, los, las' — symbol-words that don't decline, you just memorize them.",
      },
      table: {
        caption: {
          es: "Acusativo de sustantivos (por género / animacidad) y de pronombres personales",
          en: "Accusative of nouns (by gender / animacy) and of personal pronouns",
        },
        headers: [
          { es: "Tipo", en: "Type" },
          { es: "Nominativo", en: "Nominative" },
          { es: "Acusativo (objeto)", en: "Accusative (object)" },
        ],
        rows: [
          { label: { es: "m. inanimado", en: "m. inanimate" }, cells: ["журнал", "журнал"] },
          { label: { es: "m. animado (persona)", en: "m. animate (person)" }, cells: ["студент", "студента"] },
          { label: { es: "m. animado (друг)", en: "m. animate (друг)" }, cells: ["друг", "друга"] },
          { label: { es: "femenino -а", en: "feminine -а" }, cells: ["книга", "книгу"] },
          { label: { es: "femenino -я", en: "feminine -я" }, cells: ["мама / неделя", "маму / неделю"] },
          { label: { es: "neutro", en: "neuter" }, cells: ["письмо / окно", "письмо / окно"] },
          { label: { es: "pronombre", en: "pronoun" }, cells: ["он / она / они", "его / её / их"] },
        ],
      },
      examples: [
        { ru: "Я читаю книгу.", es: "Leo un libro.", en: "I read a book." },
        { ru: "Мы знаем Антона.", es: "Conocemos a Antón.", en: "We know Anton." },
        { ru: "Он видит её.", es: "Él la ve.", en: "He sees her." },
        { ru: "Я изучаю русский язык.", es: "Estudio el idioma ruso.", en: "I study the Russian language." },
        { ru: "Они любят музыку.", es: "Les gusta la música.", en: "They love music." },
        { ru: "Я знаю тебя.", es: "Te conozco.", en: "I know you." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa con «libro».", en: "Complete with 'book'." },
          ru: "Я читаю ___. (книга)",
          options: ["книгу", "книга", "книги", "книгой"],
          answer: "книгу",
          explanation: { es: "«книга» (f, -а) → acusativo -у: «книгу».", en: "'книга' (f, -а) → accusative -у: 'книгу'." },
          trap: { es: "Trampa: «книга» es nominativo (el sujeto), «книги» es genitivo plural / nominativo plural, «книгой» es instrumental. El objeto directo femenino -а siempre acaba en -у.", en: "Trap: 'книга' is nominative (the subject), 'книги' is genitive pl. / nominative pl., 'книгой' is instrumental. The feminine -а direct object always ends in -у." },
        },
        {
          prompt: { es: "Completa con «Antón».", en: "Complete with 'Anton'." },
          ru: "Мы знаем ___. (Антон)",
          options: ["Антона", "Антон", "Антону", "Антоны"],
          answer: "Антона",
          explanation: { es: "«Антон» (m, persona) → acusativo -а: «Антона».", en: "'Антон' (m, person) → accusative -а: 'Антона'." },
          trap: { es: "Trampa: los nombres de persona masculinos SÍ cambian en acusativo (-а), aunque los inanimados no cambien. «Антон» intacto sería nominativo, no objeto.", en: "Trap: masculine person names DO change in the accusative (-а), even though inanimates don't change. Bare 'Антон' would be nominative, not the object." },
        },
        {
          prompt: { es: "Completa con el pronombre («ella»).", en: "Complete with the pronoun ('she')." },
          ru: "Я вижу ___. (она)",
          options: ["её", "она", "их", "ему"],
          answer: "её",
          explanation: { es: "«она» → acusativo «её» (forma irregular, no -у).", en: "'она' → accusative 'её' (irregular form, not -у)." },
          trap: { es: "Trampa: los pronombres personales tienen formas especiales en acusativo (меня / тебя / его / её / нас / вас / их), NO se añade -у al pronombre. «она» intacto no sirve.", en: "Trap: personal pronouns have special accusative forms (меня / тебя / его / её / нас / вас / их), you don't add -у to the pronoun. Bare 'она' won't work." },
        },
        {
          prompt: { es: "Completa con el pronombre («ellos»).", en: "Complete with the pronoun ('they')." },
          ru: "Я знаю ___. (они)",
          options: ["их", "они", "ими", "им"],
          answer: "их",
          explanation: { es: "«они» → acusativo «их».", en: "'они' → accusative 'их'." },
          trap: { es: "Trampa: «их» es también el posesivo (su, de ellos), pero aquí es pronombre objeto: «Я знаю их» = los conozco. «ими» es instrumental, «им» es dativo.", en: "Trap: 'их' is also the possessive (their), but here it's the object pronoun: 'Я знаю их' = I know them. 'ими' is instrumental, 'им' is dative." },
        },
        {
          prompt: { es: "Completa con «revista».", en: "Complete with 'magazine'." },
          ru: "Он читает ___.",
          options: ["журнал", "журнала", "журналу", "журналы"],
          answer: "журнал",
          explanation: { es: "«журнал» (m, inanimado) → acusativo = nominativo: «журнал» (sin cambio).", en: "'журнал' (m, inanimate) → accusative = nominative: 'журнал' (no change)." },
          trap: { es: "Trampa: NO añadas -а a un masculino INANIMADO. Los inanimados no cambian en acusativo; solo las personas (Антон → Антона). Es el error opuesto al anterior.", en: "Trap: do NOT add -а to an INANIMATE masculine. Inanimates don't change in the accusative; only people do (Антон → Антона). It's the opposite error." },
        },
        {
          prompt: { es: "Completa con «mamá».", en: "Complete with 'mum'." },
          ru: "Я люблю ___. (мама)",
          options: ["маму", "мама", "мамы", "мамой"],
          answer: "маму",
          explanation: { es: "«мама» (f, -а) → acusativo -у: «маму».", en: "'мама' (f, -а) → accusative -у: 'маму'." },
          trap: { es: "Trampa: aunque el verbo sea «любить», el objeto sigue en acusativo: маму (no «мама»). El amor no exime de la declinación.", en: "Trap: even with the verb 'любить', the object stays in the accusative: маму (not 'мама'). Love doesn't exempt you from declension." },
        },
      ],
      linkTheory: {
        kind: "case",
        targetId: "accusative",
        tab: "nouns",
        anchor: "accusative-nouns",
        label: { es: "Ver declinación acusativa completa en Teoría", en: "See full accusative declension in Theory" },
      },
    },

    // ---- 1.4 Pronombres negativos НИКОГО / НИЧЕГО + ЛЮБИТЬ + infinitivo ----
    {
      id: "l8-neg",
      ruleStructured: {
        lead: { es: "Doble negación con никто / ничего; ЛЮБИТЬ rige infinitivo.", en: "Double negation with никто / ничего; ЛЮБИТЬ governs an infinitive." },
        points: [
          { tag: { es: "nadie", en: "nobody" }, text: { es: "никто (nomin.) / никого (acus.) + не: Я никого не знаю", en: "никто (nom.) / никого (acc.) + не: Я никого не знаю" } },
          { tag: { es: "nada", en: "nothing" }, text: { es: "ничего (acus.) + не: Я ничего не делаю", en: "ничего (acc.) + не: Я ничего не делаю" } },
          { tag: { es: "doble negación", en: "double negation" }, text: { es: "pronombre negativo + verbo con «не» (ambos, siempre)", en: "negative pronoun + verb with «не» (both, always)" } },
          { tag: { es: "ЛЮБИТЬ + inf.", en: "ЛЮБИТЬ + inf." }, text: { es: "люблю читать / гулять / слушать (infinitivo sin conjugar)", en: "люблю читать / гулять / слушать (unconjugated infinitive)" } },
        ],
      },
      title: {
        es: "Negación: НИКОГО / НИЧЕГО y ЛЮБИТЬ + infinitivo",
        en: "Negation: НИКОГО / НИЧЕГО and ЛЮБИТЬ + infinitive",
      },
      rule: {
        es: "Dos piezas del урок. (1) Pronombres negativos: НИКТО (nadie) y НИЧТО / НИЧЕГО (nada) siempre van con el verbo en negativo (двойная negación): «Я никого не знаю» (no conozco a nadie), «Она ничего не делает» (no hace nada). En acusativo (objeto) tienen forma propia: никого (a nadie), ничего (nada). (2) El verbo ЛЮБИТЬ rige un infinitivo: «Я люблю читать / гулять / слушать музыку» — la actividad gustada va en infinitivo, sin conjugar. Negativo: «Я не люблю пить кофе».",
        en: "Two pieces of the lesson. (1) Negative pronouns: НИКТО (nobody) and НИЧТО / НИЧЕГО (nothing) always go with the verb in the negative (double negation): «Я никого не знаю» (I know nobody), «Она ничего не делает» (She does nothing). In the accusative (object) they have their own form: никого (nobody), ничего (nothing). (2) The verb ЛЮБИТЬ governs an infinitive: «Я люблю читать / гулять / слушать музыку» — the liked activity is an infinitive, unconjugated. Negative: «Я не люблю пить кофе».",
      },
      why: {
        es: "Aquí el ruso no inventa nada: hace lo que tú ya haces con «nadie» y «nada». En español dices «no conozco a nadie» y «no tengo nada»: dos negaciones, el «no» del verbo y el pronombre negativo. El ruso simplemente mantiene esa arquitectura siempre y sin excepciones: «Я никого не знаю», «Я ничего не делаю» — el «не» del verbo más никого / ничего, igual que tu «no ... nadie» y tu «no ... nada». La única diferencia: el ruso no te deja soltar el «не», lo exige siempre.\n\nY con ЛЮБИТЬ + infinitivo es tu «me gusta leer» o «quiero leer»: el verbo que manda se conjuga («люблю»), la actividad gustada queda en infinitivo desnudo («читать»). Exactamente como «quiero leer» o «puedo salir»: dos verbos, uno conjugado, uno en infinitivo. La trampa sería decir «люблю читаю», como si dijeras «me gusta leo»: dos verbos conjugados no se encadenan así, ni en ruso ni en español.",
        en: "Here Russian invents nothing: it does what you already do with 'nadie' and 'nada'. In Spanish you say 'no conozco a nadie' and 'no tengo nada': two negations, the verb's 'no' and the negative pronoun. Russian simply keeps that architecture always and without exceptions: 'Я никого не знаю', 'Я ничего не делаю' — the verb's 'не' plus никого / ничего, just like your 'no ... nadie' and your 'no ... nada'. The only difference: Russian won't let you drop the 'не', it demands it always.\n\nAnd with ЛЮБИТЬ + infinitive it's your 'me gusta leer' or 'quiero leer': the governing verb conjugates ('люблю'), the liked activity stays as a bare infinitive ('читать'). Exactly like 'quiero leer' or 'puedo salir': two verbs, one conjugated, one in the infinitive. The trap would be to say 'люблю читаю', as if you said 'me gusta leo': two conjugated verbs don't chain like that, in Russian any more than in Spanish.",
      },
      table: {
        caption: {
          es: "Pronombres negativos (nominativo / acusativo) y ЛЮБИТЬ + infinitivo",
          en: "Negative pronouns (nominative / accusative) and ЛЮБИТЬ + infinitive",
        },
        headers: [
          { es: "Forma", en: "Form" },
          { es: "Ruso", en: "Russian" },
          { es: "Uso", en: "Usage" },
        ],
        rows: [
          { label: { es: "nadie (nomin.)", en: "nobody (nom.)" }, cells: ["никто", "Никто не работает."] },
          { label: { es: "a nadie (acus.)", en: "nobody (acc.)" }, cells: ["никого", "Я никого не знаю."] },
          { label: { es: "nada (acus.)", en: "nothing (acc.)" }, cells: ["ничего", "Я ничего не делаю."] },
          { label: { es: "gustar + inf.", en: "like + inf." }, cells: ["люблю + inf.", "Я люблю гулять."] },
          { label: { es: "no gustar + inf.", en: "not like + inf." }, cells: ["не люблю + inf.", "Я не люблю пить кофе."] },
        ],
      },
      examples: [
        { ru: "Я никого не знаю.", es: "No conozco a nadie.", en: "I know nobody." },
        { ru: "Она ничего не читает.", es: "Ella no lee nada.", en: "She reads nothing." },
        { ru: "Мы любим гулять в парке.", es: "Nos gusta pasear por el parque.", en: "We like to walk in the park." },
        { ru: "Он не любит пить кофе.", es: "No le gusta tomar café.", en: "He doesn't like to drink coffee." },
        { ru: "— Кто работает? — Никто не работает.", es: "— ¿Quién trabaja? — Nadie trabaja.", en: "— Who works? — Nobody works." },
        { ru: "Я ничего не делаю, я отдыхаю.", es: "No hago nada, descanso.", en: "I'm doing nothing, I'm resting." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa con doble negación.", en: "Complete with double negation." },
          ru: "Я ___ не знаю. (никто)",
          options: ["никого", "никто", "ничего", "никому"],
          answer: "никого",
          explanation: { es: "«никто» en acusativo (objeto de «знаю») → «никого», y el verbo lleva «не»: «Я никого не знаю».", en: "'никто' in the accusative (object of 'знаю') → 'никого', and the verb carries 'не': 'Я никого не знаю'." },
          trap: { es: "Trampa: «никто» (nominativo) aquí no sirve — es el objeto, debe ir en acusativo «никого». Y nunca olvides el «не» del verbo: sin él, la frase se invierte (conozco a alguien).", en: "Trap: 'никто' (nominative) won't work here — it's the object, it must be accusative 'никого'. And never drop the verb's 'не': without it, the sentence flips (I know somebody)." },
        },
        {
          prompt: { es: "Completa: «No hago nada».", en: "Complete: 'I don't do anything'." },
          ru: "Я ___ не делаю.",
          options: ["ничего", "ничто", "никого", "ничему"],
          answer: "ничего",
          explanation: { es: "«ничто» → acusativo «ничего» + «не»: «Я ничего не делаю».", en: "'ничто' → accusative 'ничего' + 'не': 'Я ничего не делаю'." },
          trap: { es: "Trampa: «ничто» es nominativo (el sujeto «nada no existe»); como objeto se usa «ничего». «никого» es 'a nadie', no 'nada'.", en: "Trap: 'ничто' is nominative (the subject 'nothing exists'); as the object you use 'ничего'. 'никого' is 'nobody', not 'nothing'." },
        },
        {
          prompt: { es: "«Me gusta pasear en el parque» — любить + infinitivo.", en: "'I like walking in the park' — любить + infinitive." },
          ru: "Я люблю ___ в парке.",
          options: ["гулять", "гуляю", "гуляешь", "гулял"],
          answer: "гулять",
          explanation: { es: "Tras «любить» va el infinitivo: «Я люблю гулять» (no conjugado).", en: "After 'любить' goes the infinitive: 'Я люблю гулять' (not conjugated)." },
          trap: { es: "Trampa: «гуляю» (conjugado) tras «люблю» es un error — dos verbos conjugados no se encadenan así. El segundo verbo queda en infinitivo: люблю гулять.", en: "Trap: 'гуляю' (conjugated) after 'люблю' is an error — two conjugated verbs don't chain like that. The second verb stays in the infinitive: люблю гулять." },
        },
        {
          prompt: { es: "«No me gusta tomar café» — negación con любить + infinitivo.", en: "'I don't like drinking coffee' — negation with любить + infinitive." },
          ru: "Я не люблю ___ кофе.",
          options: ["пить", "пью", "пьёт", "пил"],
          answer: "пить",
          explanation: { es: "«не люблю» + infinitivo: «Я не люблю пить кофе».", en: "'не люблю' + infinitive: 'Я не люблю пить кофе'." },
          trap: { es: "Trampa: aunque haya dos negaciones aparentes (не люблю + nada), aquí solo el verbo principal lleva «не»; el infinitivo queda intacto: пить. No se dice «не люблю пью».", en: "Trap: even with two apparent negations (не люблю + nothing), here only the main verb carries 'не'; the infinitive stays intact: пить. You don't say 'не люблю пью'." },
        },
        {
          prompt: { es: "Completa con el pronombre.", en: "Complete with the pronoun." },
          ru: "Кто гуляет? — ___ не гуляет.",
          options: ["Никто", "Никого", "Ничего", "Никто не"],
          answer: "Никто",
          explanation: { es: "Como sujeto (nominativo) es «Никто», y el verbo ya lleva «не»: «Никто не гуляет».", en: "As the subject (nominative) it's 'Никто', and the verb already carries 'не': 'Никто не гуляет'." },
          trap: { es: "Trampa: «никого» (acusativo) no sirve como SUJETO — el sujeto es «никто» (nominativo). «Ничего» es 'nada', no 'nadie'.", en: "Trap: 'никого' (accusative) won't work as the SUBJECT — the subject is 'никто' (nominative). 'Ничего' is 'nothing', not 'nobody'." },
        },
        {
          prompt: { es: "«Nos gusta escuchar música» — любить + infinitivo.", en: "'We like listening to music' — любить + infinitive." },
          ru: "Мы любим ___ музыку.",
          options: ["слушать", "слушаем", "слушает", "слушали"],
          answer: "слушать",
          explanation: { es: "«любить» + infinitivo: «Мы любим слушать музыку».", en: "'любить' + infinitive: 'Мы любим слушать музыку'." },
          trap: { es: "Trampa: «слушаем» ya está conjugado para «мы»; tras «любим» el segundo verbo va en infinitivo: слушать. No se acumulan dos formas conjugadas.", en: "Trap: 'слушаем' is already conjugated for 'мы'; after 'любим' the second verb goes in the infinitive: слушать. You don't stack two conjugated forms." },
        },
      ],
      linkTheory: {
        kind: "case",
        targetId: "accusative",
        tab: "pronouns",
        anchor: "accusative-negative-pronouns",
        label: { es: "Pronombres negativos en Teoría", en: "Negative pronouns in Theory" },
      },
    },

    // ---- 1.5 Conectores y modalidad: ПОЭТОМУ · ГДЕ МОЖНО + infinitivo ----
    {
      id: "l8-conn",
      ruleStructured: {
        lead: { es: "ПОЭТОМУ = resultado; ПОТОМУ ЧТО = causa. МОЖНО / НЕЛЬЗЯ + infinitivo = permiso / prohibición.", en: "ПОЭТОМУ = result; ПОТОМУ ЧТО = cause. МОЖНО / НЕЛЬЗЯ + infinitive = permission / prohibition." },
        points: [
          { tag: { es: "ПОЭТОМУ", en: "ПОЭТОМУ" }, text: { es: "resultado (por eso): Я устал, поэтому отдыхаю", en: "result (so): Я устал, поэтому отдыхаю" } },
          { tag: { es: "ПОТОМУ ЧТО", en: "ПОТОМУ ЧТО" }, text: { es: "causa (porque): Я отдыхаю, потому что устал", en: "cause (because): Я отдыхаю, потому что устал" } },
          { tag: { es: "МОЖНО + inf.", en: "МОЖНО + inf." }, text: { es: "permiso impersonal: Где можно курить?", en: "impersonal permission: Где можно курить?" } },
          { tag: { es: "НЕЛЬЗЯ + inf.", en: "НЕЛЬЗЯ + inf." }, text: { es: "prohibición: Здесь нельзя курить.", en: "prohibition: Здесь нельзя курить." } },
        ],
      },
      title: {
        es: "Conectores y modalidad: ПОЭТОМУ · ГДЕ МОЖНО + infinitivo",
        en: "Connectors and modality: ПОЭТОМУ · ГДЕ МОЖНО + infinitive",
      },
      rule: {
        es: "Dos piezas finales del урок. (1) ПОЭТОМУ = «por eso / por lo tanto»; introduce la cláusula de RESULTADO: «Я устал, поэтому я отдыхаю» (estoy cansado, por eso descanso). Es el inverso de ПОТОМУ ЧТО, que introduce la CAUSA: «Я отдыхаю, потому что я устал». (2) Construcción modal impersonal: ГДЕ МОЖНО + infinitivo = «¿dónde se puede...?»: «Где можно курить?», «Где можно поесть?». El negativo es НЕЛЬЗЯ + infinitivo = «no se puede / está prohibido»: «Здесь нельзя курить».",
        en: "Two final pieces of the lesson. (1) ПОЭТОМУ = 'so / therefore'; it introduces the RESULT clause: «Я устал, поэтому я отдыхаю» (I'm tired, so I rest). It's the inverse of ПОТОМУ ЧТО, which introduces the CAUSE: «Я отдыхаю, потому что я устал». (2) Impersonal modal construction: ГДЕ МОЖНО + infinitive = 'where can one...?': «Где можно курить?», «Где можно поесть?». The negative is НЕЛЬЗЯ + infinitive = 'one must not / it's forbidden': «Здесь нельзя курить».",
      },
      why: {
        es: "Estos dos conectores son casi un calco del español, y por eso te salen solos. «ПОЭТОМУ» es tu «por eso»: introduce la consecuencia, va después de la causa («estoy cansado, por eso descanso» = «Я устал, поэтому отдыхаю»). «ПОТОМУ ЧТО» es tu «porque»: introduce la causa y va después del resultado («descanso porque estoy cansado» = «отдыхаю, потому что устал»). Hasta las palabras se parecen: «потому» lleva «то» = «eso», y «этому» de «поэтому» es el dativo de «esto» — literalmente «por eso» y «por eso que».\n\nY МОЖНО / НЕЛЬЗЯ es tu «se puede / no se puede». Tú preguntas «¿dónde se puede fumar?» sin decir quién: el «se» impersonal te ahorra el sujeto. El ruso hace lo mismo con МОЖНО + infinitivo: «Где можно курить?», sin sujeto, sin pronombre. Y НЕЛЬЗЯ es tu «no se puede» de prohibición: «Здесь нельзя курить» = «aquí no se puede fumar». Mismo mecanismo impersonal, mismo infinitivo después.",
        en: "These two connectors are almost a calque of Spanish, which is why they come out on their own. 'ПОЭТОМУ' is your 'por eso': it introduces the consequence, it goes after the cause ('estoy cansado, por eso descanso' = 'Я устал, поэтому отдыхаю'). 'ПОТОМУ ЧТО' is your 'porque': it introduces the cause and goes after the result ('descanso porque estoy cansado' = 'отдыхаю, потому что устал'). Even the words look alike: 'потому' carries 'то' = 'eso', and the 'этому' of 'поэтому' is the dative of 'esto' — literally 'por eso' and 'por eso que'.\n\nAnd МОЖНО / НЕЛЬЗЯ is your 'se puede / no se puede'. You ask '¿dónde se puede fumar?' without saying who: the impersonal 'se' spares you the subject. Russian does the same with МОЖНО + infinitive: 'Где можно курить?', no subject, no pronoun. And НЕЛЬЗЯ is your prohibitive 'no se puede': 'Здесь нельзя курить' = 'aquí no se puede fumar'. Same impersonal mechanism, same infinitive after.",
      },
      table: {
        caption: {
          es: "ПОЭТОМУ vs ПОТОМУ ЧТО (causa / resultado) y МОЖНО / НЕЛЬЗЯ + infinitivo",
          en: "ПОЭТОМУ vs ПОТОМУ ЧТО (cause / result) and МОЖНО / НЕЛЬЗЯ + infinitive",
        },
        headers: [
          { es: "Conector", en: "Connector" },
          { es: "Función", en: "Function" },
          { es: "Ejemplo", en: "Example" },
        ],
        rows: [
          { label: { es: "ПОТОМУ ЧТО", en: "ПОТОМУ ЧТО" }, cells: ["causa (¿por qué?)", "Я отдыхаю, потому что устал."] },
          { label: { es: "ПОЭТОМУ", en: "ПОЭТОМУ" }, cells: ["resultado (por eso)", "Я устал, поэтому отдыхаю."] },
          { label: { es: "МОЖНО + inf.", en: "МОЖНО + inf." }, cells: ["permiso", "Где можно курить?"] },
          { label: { es: "НЕЛЬЗЯ + inf.", en: "НЕЛЬЗЯ + inf." }, cells: ["prohibición", "Здесь нельзя курить."] },
        ],
      },
      examples: [
        { ru: "Я люблю Москву, поэтому я здесь живу.", es: "Me gusta Moscú, por eso vivo aquí.", en: "I love Moscow, so I live here." },
        { ru: "Мы устали, поэтому отдыхаем.", es: "Estamos cansados, por eso descansamos.", en: "We're tired, so we rest." },
        { ru: "Где можно купить билеты?", es: "¿Dónde se pueden comprar entradas?", en: "Where can one buy tickets?" },
        { ru: "Здесь нельзя курить.", es: "Aquí no se puede fumar.", en: "You can't smoke here." },
        { ru: "Я не знаю, поэтому я спрашиваю.", es: "No lo sé, por eso pregunto.", en: "I don't know, so I ask." },
        { ru: "Где можно поесть?", es: "¿Dónde se puede comer?", en: "Where can one eat?" },
      ],
      microCheck: [
        {
          prompt: { es: "Completa con el conectivo.", en: "Complete with the connective." },
          ru: "Я устал, ___ я отдыхаю.",
          options: ["поэтому", "потому что", "что", "и"],
          answer: "поэтому",
          explanation: { es: "La segunda cláusula es el resultado → ПОЭТОМУ: «Я устал, поэтому я отдыхаю».", en: "The second clause is the result → ПОЭТОМУ: 'Я устал, поэтому я отдыхаю'." },
          trap: { es: "Trampa: «потому что» introduciría la CAUSA y exigiría invertir el orden («отдыхаю, потому что устал»). «поэтому» marca el resultado: causa → поэтому → consecuencia.", en: "Trap: 'потому что' would introduce the CAUSE and require inverting the order ('отдыхаю, потому что устал'). 'поэтому' marks the result: cause → поэтому → consequence." },
        },
        {
          prompt: { es: "Elige el conector de CAUSA.", en: "Pick the CAUSE connector." },
          ru: "Я отдыхаю, ___ я устал.",
          options: ["потому что", "поэтому", "что", "и"],
          answer: "потому что",
          explanation: { es: "La segunda cláusula explica la causa → ПОТОМУ ЧТО: «Я отдыхаю, потому что я устал».", en: "The second clause explains the cause → ПОТОМУ ЧТО: 'Я отдыхаю, потому что я устал'." },
          trap: { es: "Trampa: «поэтому» aquí invertiría el sentido («descanso, por eso estoy cansado» — ilógico). Causa → потому что; resultado → поэтому.", en: "Trap: 'поэтому' here would flip the meaning ('I rest, so I'm tired' — illogical). Cause → потому что; result → поэтому." },
        },
        {
          prompt: { es: "Construcción de permiso.", en: "Permission construction." },
          ru: "Где ___ курить?",
          options: ["можно", "нельзя", "хочу", "люблю"],
          answer: "можно",
          explanation: { es: "Permiso impersonal: МОЖНО + infinitivo: «Где можно курить?».", en: "Impersonal permission: МОЖНО + infinitive: 'Где можно курить?'." },
          trap: { es: "Trampa: «нельзя» daría prohibición («¿dónde no se puede fumar?» en tono de prohibir). «хочу» / «люблю» son personales y no encajan con la pregunta impersonal «Где можно...?».", en: "Trap: 'нельзя' would give a prohibition ('where can one NOT smoke?' in a forbidding tone). 'хочу' / 'люблю' are personal and don't fit the impersonal question 'Где можно...?'." },
        },
        {
          prompt: { es: "Construcción de prohibición.", en: "Prohibition construction." },
          ru: "Здесь ___ курить.",
          options: ["нельзя", "можно", "не", "нет"],
          answer: "нельзя",
          explanation: { es: "Prohibición impersonal: НЕЛЬЗЯ + infinitivo: «Здесь нельзя курить».", en: "Impersonal prohibition: НЕЛЬЗЯ + infinitive: 'Здесь нельзя курить'." },
          trap: { es: "Trampa: «не» sola no basta — «Здесь не курить» no es ruso correcto; se usa «нельзя курить». «нет» expresa ausencia (no hay), no prohibición.", en: "Trap: 'не' alone isn't enough — 'Здесь не курить' isn't correct Russian; you use 'нельзя курить'. 'нет' expresses absence (there isn't), not prohibition." },
        },
        {
          prompt: { es: "Completa con el conectivo.", en: "Complete with the connective." },
          ru: "Я не знаю русский, ___ я учу язык.",
          options: ["поэтому", "потому что", "что", "и"],
          answer: "поэтому",
          explanation: { es: "Primera cláusula = causa, segunda = resultado → ПОЭТОМУ: «Я не знаю русский, поэтому я учу язык».", en: "First clause = cause, second = result → ПОЭТОМУ: 'Я не знаю русский, поэтому я учу язык'." },
          trap: { es: "Trampa: «потому что» exigiría invertir («учу, потому что не знаю»). Con «поэтому», la causa va primero y el resultado después.", en: "Trap: 'потому что' would require inversion ('учу, потому что не знаю'). With 'поэтому', the cause goes first and the result after." },
        },
        {
          prompt: { es: "Elige la pregunta correcta sobre dónde comer.", en: "Pick the correct question about where to eat." },
          ru: "Где ___ поесть?",
          options: ["можно", "нельзя", "мы", "я"],
          answer: "можно",
          explanation: { es: "Permiso impersonal: «Где можно поесть?» (¿dónde se puede comer?).", en: "Impersonal permission: 'Где можно поесть?' (where can one eat?)." },
          trap: { es: "Trampa: «Где мы поесть?» / «Где я поесть?» no son gramaticales — falta el verbo modal «можно» + infinitivo. La construcción impersonal no usa pronombre sujeto.", en: "Trap: 'Где мы поесть?' / 'Где я поесть?' aren't grammatical — the modal verb 'можно' + infinitive is missing. The impersonal construction uses no subject pronoun." },
        },
      ],
      linkTheory: {
        kind: "aspect",
        targetId: "connectors",
        anchor: "connectors-poetomu",
        label: { es: "Conectores causa/resultado en Teoría", en: "Cause/result connectors in Theory" },
      },
    },
  ],

  // ---------- 2. FÓRMULAS COMUNICATIVAS ----------
  formulas: [
    /* __L8_FORMULAS__ */
    {
      id: "l8-f-what",
      title: {
        es: "¿Qué haces? — Trabajo.",
        en: "What do you do? — I work.",
      },
      patternRu: "Что + {pronombre} + {verbo presente}? — {verbo presente}.",
      pattern: {
        es: "¿Qué + pronombre + verbo en presente? — verbo en presente.",
        en: "What + pronoun + present verb? — present verb.",
      },
      slots: [
        { es: "Pronombre (я / ты / он / она / мы / вы / они)", en: "Pronoun (я / ты / он / она / мы / вы / они)" },
        { es: "Verbo conjugado en presente (I o II спр.)", en: "Verb conjugated in the present (I or II conj.)" },
      ],
      examples: [
        { ru: "— Что ты делаешь? — Работаю.", es: "— ¿Qué haces? — Trabajo.", en: "— What do you do? — I work." },
        { ru: "— Что он делает? — Читает газету.", es: "— ¿Qué hace él? — Lee el periódico.", en: "— What does he do? — He reads the paper." },
        { ru: "— Что вы делаете вечером? — Отдыхаем.", es: "— ¿Qué hacen ustedes por la noche? — Descansamos.", en: "— What do you do in the evening? — We rest." },
        { ru: "— Что она делает? — Она говорит по телефону.", es: "— ¿Qué hace ella? — Habla por teléfono.", en: "— What does she do? — She's talking on the phone." },
      ],
      linkTheory: {
        kind: "conjugation",
        targetId: "present",
        anchor: "conj-rules",
        label: { es: "Conjugación en presente en Teoría", en: "Present conjugation in Theory" },
      },
    },
    {
      id: "l8-f-where",
      title: {
        es: "¿Dónde vives? — En Moscú, en Arbát.",
        en: "Where do you live? — In Moscow, on Arbat.",
      },
      patternRu: "Где + {pronombre} + {жить}? — В + {lugar} / НА + {lugar}.",
      pattern: {
        es: "¿Dónde + pronombre + vivir? — En + lugar con В (ciudad, edificio) o НА (calle, plaza).",
        en: "Where + pronoun + live? — In + place with В (city, building) or НА (street, square).",
      },
      slots: [
        { es: "Pronombre (ты / вы / он / они)", en: "Pronoun (ты / вы / он / они)" },
        { es: "Lugar: В + ciudad/edificio (В Москве, В университете) · НА + calle/parque (На Арбате, На улице)", en: "Place: В + city/building · НА + street/park" },
      ],
      examples: [
        { ru: "— Где ты живёшь? — В Москве.", es: "— ¿Dónde vives? — En Moscú.", en: "— Where do you live? — In Moscow." },
        { ru: "— Где он работает? — На заводе.", es: "— ¿Dónde trabaja él? — En la fábrica.", en: "— Where does he work? — At the factory." },
        { ru: "— Где вы учитесь? — В университете, на Арбате.", es: "— ¿Dónde estudian? — En la universidad, en la calle Arbát.", en: "— Where do you study? — At the university, on Arbat street." },
        { ru: "— Где она гуляет? — В парке.", es: "— ¿Dónde pasea ella? — En el parque.", en: "— Where does she walk? — In the park." },
      ],
      linkTheory: {
        kind: "case",
        targetId: "prepositional",
        tab: "nouns",
        anchor: "prep-where",
        label: { es: "Caso preposicional (Где?) en Teoría", en: "Prepositional case (Где?) in Theory" },
      },
    },
    {
      id: "l8-f-love",
      title: {
        es: "Me gusta + infinitivo",
        en: "I like + infinitive",
      },
      patternRu: "{pronombre} + люблю / любишь / любит / любим / любите / любят + {infinitivo}.",
      pattern: {
        es: "Pronombre + ЛЮБИТЬ (conjugado) + infinitivo (la actividad que gusta, sin conjugar).",
        en: "Pronoun + ЛЮБИТЬ (conjugated) + infinitive (the liked activity, unconjugated).",
      },
      slots: [
        { es: "Infinitivo: читать / гулять / слушать / смотреть / пить", en: "Infinitive: читать / гулять / слушать / смотреть / пить" },
      ],
      examples: [
        { ru: "Я люблю читать.", es: "Me gusta leer.", en: "I like to read." },
        { ru: "Она любит гулять в парке.", es: "Le gusta pasear por el parque.", en: "She likes to walk in the park." },
        { ru: "Мы любим слушать музыку.", es: "Nos gusta escuchar música.", en: "We like to listen to music." },
        { ru: "Он не любит пить кофе.", es: "No le gusta tomar café.", en: "He doesn't like to drink coffee." },
      ],
      linkTheory: {
        kind: "conjugation",
        targetId: "present",
        anchor: "conj-love-inf",
        label: { es: "ЛЮБИТЬ + infinitivo en Teoría", en: "ЛЮБИТЬ + infinitive in Theory" },
      },
    },
    {
      id: "l8-f-can",
      title: {
        es: "¿Dónde se puede + infinitivo?",
        en: "Where can one + infinitive?",
      },
      patternRu: "Где можно / нельзя + {infinitivo}?",
      pattern: {
        es: "¿Dónde se puede / no se puede + infinitivo? (МОЖНО = permiso · НЕЛЬЗЯ = prohibición, ambos impersonales).",
        en: "Where can one / can one not + infinitive? (МОЖНО = permission · НЕЛЬЗЯ = prohibition, both impersonal).",
      },
      slots: [
        { es: "Infinitivo: курить / поесть / купить / отдохнуть", en: "Infinitive: курить / поесть / купить / отдохнуть" },
      ],
      examples: [
        { ru: "Где можно курить?", es: "¿Dónde se puede fumar?", en: "Where can one smoke?" },
        { ru: "Здесь нельзя курить.", es: "Aquí no se puede fumar.", en: "You can't smoke here." },
        { ru: "Где можно поесть?", es: "¿Dónde se puede comer?", en: "Where can one eat?" },
        { ru: "Где можно купить билеты?", es: "¿Dónde se pueden comprar entradas?", en: "Where can one buy tickets?" },
      ],
      linkTheory: {
        kind: "aspect",
        targetId: "modal",
        anchor: "modal-mozhno",
        label: { es: "МОЖНО / НЕЛЬЗЯ + infinitivo en Teoría", en: "МОЖНО / НЕЛЬЗЯ + infinitive in Theory" },
      },
    },
  ],

  // ---------- 3. SÍNTESIS ----------
  synthesis: {
    title: {
      es: "Síntesis — Урок 8: el presente ruso en acción",
      en: "Synthesis — Lesson 8: the Russian present in action",
    },
    paragraphs: [
      /* __L8_SYNTH_P__ */
    {
      es: "El Урок 8 junta tres piezas que funcionan juntas: el verbo en presente (I o II спр.) dice qué hace el sujeto; el acusativo marca qué o a quién recibe la acción; y los conectores поэтому / потому что enlazan causa y resultado. Una frase natural del урок como «Я люблю читать, поэтому я ничего не делаю» encadena ЛЮБИТЬ + infinitivo, un conector de resultado y la negación ничего en una sola línea.",
      en: "Lesson 8 joins three pieces that work together: the present-tense verb (I or II conj.) says what the subject does; the accusative marks what or whom receives the action; and the connectors поэтому / потому что link cause and result. A natural lesson sentence like «Я люблю читать, поэтому я ничего не делаю» chains ЛЮБИТЬ + infinitive, a result connector and the negation ничего in a single line.",
    },
    {
      es: "La pieza que más cuesta es la concordancia entre conjugación y persona: la 2.ª persona singular (-ешь / -ишь) es la llave para saber si un verbo es I o II спряжение, y desde ahí se reconstruyen todas las personas. El segundo foco de error es el acusativo: los masculinos inanimados no cambian (журнал → журнал), pero las personas y los femeninos sí (Антон → Антона, книга → книгу), y los pronombres tienen formas propias (его / её / их).",
      en: "The hardest piece is the agreement between conjugation and person: the 2nd person singular (-ешь / -ишь) is the key to telling whether a verb is I or II conjugation, and from there every person is reconstructed. The second error hotspot is the accusative: inanimate masculines don't change (журнал → журнал), but people and feminines do (Антон → Антона, книга → книгу), and pronouns have their own forms (его / её / их).",
    },
    {
      es: "Los reflexivos con -СЯ cierran el sistema: учиться y учить no son intercambiables — учить pide un objeto (учу русский), учиться pide un lugar o un infinitivo (учусь в университете, учусь читать). Y la negación nadie / nada exige doble «не»: «Я никого не знаю», nunca «Я никого знаю». Dominar estas cuatro piezas (conjugación, acusativo, -СЯ, negación) permite construir casi cualquier frase del nivel A1 en presente.",
      en: "The -СЯ reflexives close the system: учиться and учить aren't interchangeable — учить wants an object (учу русский), учиться wants a place or an infinitive (учусь в университете, учусь читать). And nobody / nothing negation forces double «не»: «Я никого не знаю», never «Я никого знаю». Mastering these four pieces (conjugation, accusative, -СЯ, negation) lets you build almost any A1 present-tense sentence.",
    },
    ],
    /* __L8_SYNTH_EXTRA__ */
    algorithm: {
      title: { es: "Algoritmo: construir una frase en presente con objeto", en: "Algorithm: build a present-tense sentence with an object" },
      intro: {
        es: "Cinco pasos para ensamblar una frase del Урок 8 sin errores: sujeto → conjugación → objeto → reflexión / negación → conector.",
        en: "Five steps to assemble a Lesson 8 sentence without errors: subject → conjugation → object → reflexive / negation → connector.",
      },
      steps: [
        {
          id: "s1",
          num: 1,
          question: { es: "¿Quién hace la acción?", en: "Who does the action?" },
          guidance: { es: "Elige el pronombre-sujeto (я / ты / он / она / мы / вы / они). Va en nominativo.", en: "Pick the subject pronoun (я / ты / он / она / мы / вы / они). It goes in the nominative." },
          validation: { es: "✓ El sujeto va en nominativo; puede omitirse porque el verbo ya marca la persona.", en: "✓ The subject is in the nominative; it can be omitted because the verb already marks the person." },
        },
        {
          id: "s2",
          num: 2,
          question: { es: "¿Qué verbo y de qué conjugación?", en: "Which verb and which conjugation?" },
          guidance: { es: "Toma el infinitivo (делать / говорить / учить / любить). La 2.ª persona singular decide: -ешь → I спр.; -ишь → II спр.", en: "Take the infinitive (делать / говорить / учить / любить). The 2nd person singular decides: -ешь → I conj.; -ишь → II conj." },
          branches: [
            { id: "b1", label: { es: "I спряжение", en: "I conjugation" }, leadsTo: { es: "→ paso 3 con -ю / -ешь / -ет / -ем / -ете / -ют", en: "→ step 3 with -ю / -ешь / -ет / -ем / -ете / -ют" } },
            { id: "b2", label: { es: "II спряжение", en: "II conjugation" }, leadsTo: { es: "→ paso 3 con -ю / -ишь / -ит / -им / -ите / -ят", en: "→ step 3 with -ю / -ишь / -ит / -im / -ите / -ят" } },
          ],
          validation: { es: "✓ Excepción: «жить» es I спр. aunque acabe en -ить (живёшь / живут).", en: "✓ Exception: 'жить' is I conj. even though it ends in -ить (живёшь / живут)." },
        },
        {
          id: "s3",
          num: 3,
          question: { es: "¿Hay objeto directo?", en: "Is there a direct object?" },
          guidance: { es: "Si el verbo es transitivo (читать, знать, любить, учить), pon el objeto en acusativo.", en: "If the verb is transitive (читать, знать, любить, учить), put the object in the accusative." },
          validation: { es: "✓ m inanimado = sin cambio; m persona / f -а → -а / -у; pronombre → его / её / их.", en: "✓ inanimate m = no change; animate m / f -а → -а / -у; pronoun → его / её / их." },
        },
        {
          id: "s4",
          num: 4,
          question: { es: "¿Es reflexivo o negativo?", en: "Is it reflexive or negative?" },
          guidance: { es: "Si la acción recae sobre el sujeto → añade -СЯ (учусь, занимаюсь). Si niegas a alguien / algo → никого / ничего + не.", en: "If the action reflects on the subject → add -СЯ (учусь, занимаюсь). If you negate somebody / something → никого / ничего + не." },
          validation: { es: "✓ Doble negación obligatoria: «Я никого не знаю» (nunca «Я никого знаю»).", en: "✓ Double negation is mandatory: 'Я никого не знаю' (never 'Я никого знаю')." },
        },
        {
          id: "s5",
          num: 5,
          question: { es: "¿Hay causa o resultado que añadir?", en: "Is there a cause or result to add?" },
          guidance: { es: "Si explicas por qué → потому что (causa, segunda cláusula). Si expresas la consecuencia → поэтому (resultado, segunda cláusula).", en: "If you explain why → потому что (cause, second clause). If you state the consequence → поэтому (result, second clause)." },
          validation: { es: "✓ «Я устал, поэтому отдыхаю» (resultado); «Я отдыхаю, потому что устал» (causa). No los mezcles: invierten el sentido.", en: "✓ 'Я устал, поэтому отдыхаю' (result); 'Я отдыхаю, потому что устал' (cause). Don't mix them: they invert the meaning." },
        },
      ],
    },
    formulaBlock: {
      slots: [
        { role: "noun", label: { es: "Sujeto (nominativo)", en: "Subject (nominative)" } },
        { role: "verb", symbol: "+", label: { es: "Verbo en presente (I / II спр.)", en: "Present verb (I / II conj.)" } },
        { role: "noun", symbol: "+", label: { es: "Objeto (acusativo)", en: "Object (accusative)" } },
      ],
      message: {
        es: "Cada pieza encaja: el sujeto va en nominativo, el verbo se conjuga según su спряжение y el objeto se pone en acusativo. El orden es libre porque los casos ya marcan quién hace y quién recibe — «Я читаю книгу» y «Книгу читаю я» significan lo mismo.",
        en: "Each piece fits: the subject is in the nominative, the verb is conjugated by its conjugation, and the object goes in the accusative. Word order is free because the cases already mark who does and who receives — 'Я читаю книгу' and 'Книгу читаю я' mean the same.",
      },
      example: [
        { role: "pron", ru: "Я", gloss: { es: "yo", en: "I" } },
        { role: "verb", ru: "читаю", gloss: { es: "leo (I спр.)", en: "read (I conj.)" } },
        { role: "noun", ru: "книгу", gloss: { es: "un libro (acus.)", en: "a book (acc.)" } },
      ],
      exampleGloss: { es: "Yo leo un libro.", en: "I read a book." },
    },
    buildChains: [
      /* __L8_SYNTH_BC__ */
    {
      id: "bc-basic",
      title: { es: "Frase mínima: sujeto + verbo en presente", en: "Minimal sentence: subject + present verb" },
      level: "basic",
      steps: [
        { ru: "Я", es: "Yo (sujeto, nominativo)", en: "I (subject, nominative)" },
        { ru: "работаю", es: "trabajo — I спр., 1.ª sing. (-ю)", en: "work — I conj., 1st sg. (-ю)" },
        { ru: "Я работаю.", es: "Yo trabajo.", en: "I work." },
      ],
      coloredExample: [
        { role: "pron", ru: "Я", gloss: { es: "yo", en: "I" } },
        { role: "verb", ru: "работаю", gloss: { es: "trabajo", en: "work" } },
      ],
      coloredExampleGloss: { es: "Yo trabajo.", en: "I work." },
    },
    {
      id: "bc-medium",
      title: { es: "Con objeto directo en acusativo", en: "With a direct object in the accusative" },
      level: "medium",
      steps: [
        { ru: "Мы", es: "Nosotros (sujeto)", en: "We (subject)" },
        { ru: "знаем", es: "conocemos — I спр., 1.ª plural (-ем)", en: "know — I conj., 1st pl. (-ем)" },
        { ru: "Антона", es: "a Antón — acusativo (Антон → Антона, m. animado)", en: "Anton — accusative (Антон → Антона, animate m.)" },
        { ru: "Мы знаем Антона.", es: "Conocemos a Antón.", en: "We know Anton." },
      ],
      coloredExample: [
        { role: "pron", ru: "Мы", gloss: { es: "nosotros", en: "we" } },
        { role: "verb", ru: "знаем", gloss: { es: "conocemos", en: "know" } },
        { role: "noun", ru: "Антона", gloss: { es: "a Antón (acus.)", en: "Anton (acc.)" } },
      ],
      coloredExampleGloss: { es: "Conocemos a Antón.", en: "We know Anton." },
    },
    {
      id: "bc-advanced",
      title: { es: "Objeto + contraste + negación + resultado + reflexivo", en: "Object + contrast + negation + result + reflexive" },
      level: "advanced",
      steps: [
        { ru: "Мой друг", es: "Mi amigo (sujeto)", en: "My friend (subject)" },
        { ru: "учит", es: "estudia — учить con objeto acusativo", en: "studies — учить with an accusative object" },
        { ru: "русский язык", es: "el idioma ruso — acusativo (m inanimado, sin cambio)", en: "the Russian language — accusative (inanimate m, no change)" },
        { ru: "но", es: "pero — conector de contraste", en: "but — contrast connector" },
        { ru: "ничего", es: "nada — pronombre negativo en acusativo", en: "nothing — negative pronoun in the accusative" },
        { ru: "не понимает", es: "no entiende — doble negación (ничего + не)", en: "doesn't understand — double negation (ничего + не)" },
        { ru: "поэтому", es: "por eso — conector de resultado", en: "so — result connector" },
        { ru: "он занимается дома", es: "él estudia en casa — учиться (-СЯ, reflexivo) + lugar", en: "he studies at home — учиться (-СЯ, reflexive) + place" },
        { ru: "Мой друг учит русский язык, но ничего не понимает, поэтому он занимается дома.", es: "Mi amigo estudia el idioma ruso, pero no entiende nada, por eso estudia en casa.", en: "My friend studies the Russian language, but understands nothing, so he studies at home." },
      ],
      coloredExample: [
        { role: "pron", ru: "Мой", gloss: { es: "mi (m)", en: "my (m)" } },
        { role: "noun", ru: "друг", gloss: { es: "amigo", en: "friend" } },
        { role: "verb", ru: "учит", gloss: { es: "estudia", en: "studies" } },
        { role: "adj", ru: "русский", gloss: { es: "ruso (m)", en: "Russian (m)" } },
        { role: "noun", ru: "язык", gloss: { es: "idioma", en: "language" } },
        { role: "connector", ru: "но", gloss: { es: "pero", en: "but" } },
        { role: "pron", ru: "ничего", gloss: { es: "nada (acus.)", en: "nothing (acc.)" } },
        { role: "adv", ru: "не", gloss: { es: "no (part.)", en: "not (part.)" } },
        { role: "verb", ru: "понимает", gloss: { es: "entiende", en: "understands" } },
        { role: "connector", ru: "поэтому", gloss: { es: "por eso", en: "so" } },
        { role: "verb", ru: "занимается", gloss: { es: "se ocupa (-СЯ)", en: "studies (-СЯ)" } },
      ],
      coloredExampleGloss: { es: "Mi amigo estudia ruso, pero no entiende nada, por eso estudia en casa.", en: "My friend studies Russian, but understands nothing, so he studies at home." },
    },
    {
      id: "bc-expert",
      title: { es: "Gusto + infinitivo + plural acusativo + resultado", en: "Liking + infinitive + plural accusative + result" },
      level: "advanced",
      steps: [
        { ru: "Я", es: "Yo (sujeto)", en: "I (subject)" },
        { ru: "люблю", es: "me gusta — ЛЮБИТЬ conjugado", en: "like — ЛЮБИТЬ conjugated" },
        { ru: "читать", es: "leer — infinitivo tras ЛЮБИТЬ (sin conjugar)", en: "to read — infinitive after ЛЮБИТЬ (unconjugated)" },
        { ru: "русские книги", es: "libros rusos — acusativo plural inanimado (= nominativo plural, adjetivo en -ые)", en: "Russian books — inanimate plural accusative (= nominative plural, adjective in -ые)" },
        { ru: "поэтому", es: "por eso — conector de resultado", en: "so — result connector" },
        { ru: "я каждый день учу", es: "yo cada día aprendo — учить con objeto", en: "I every day learn — учить with an object" },
        { ru: "новые слова", es: "palabras nuevas — acusativo plural inanimado", en: "new words — inanimate plural accusative" },
        { ru: "Я люблю читать русские книги, поэтому я каждый день учу новые слова.", es: "Me gusta leer libros rusos, por eso cada día aprendo palabras nuevas.", en: "I like to read Russian books, so every day I learn new words." },
      ],
      coloredExample: [
        { role: "pron", ru: "Я", gloss: { es: "yo", en: "I" } },
        { role: "verb", ru: "люблю", gloss: { es: "me gusta", en: "like" } },
        { role: "verb", ru: "читать", gloss: { es: "leer", en: "to read" } },
        { role: "adj", ru: "русские", gloss: { es: "rusos (pl)", en: "Russian (pl)" } },
        { role: "noun", ru: "книги", gloss: { es: "libros", en: "books" } },
        { role: "connector", ru: "поэтому", gloss: { es: "por eso", en: "so" } },
        { role: "verb", ru: "учу", gloss: { es: "aprendo", en: "learn" } },
        { role: "adj", ru: "новые", gloss: { es: "nuevos (pl)", en: "new (pl)" } },
        { role: "noun", ru: "слова", gloss: { es: "palabras", en: "words" } },
      ],
      coloredExampleGloss: { es: "Me gusta leer libros rusos, por eso aprendo palabras nuevas cada día.", en: "I like reading Russian books, so I learn new words every day." },
    },
    ],
  },

  // ---------- 4. EJERCICIOS TEMÁTICOS ----------
  exercises: {
    themes: [
      /* __L8_EX__ */
    {
      id: "l8-ex-conj",
      title: { es: "Conjugación: I y II спряжение", en: "Conjugation: I and II conjugation" },
      desc: { es: "Elige y conjuga el verbo correcto según la persona y la conjugación.", en: "Pick and conjugate the correct verb by person and conjugation." },
      items: [
        {
          kind: "choice",
          id: "l8-c1",
          context: { es: "он, II спр.", en: "он, II conj." },
          sentenceRu: "Он ___ по-русски. (говорить)",
          sentence: { es: "Él ___ ruso.", en: "He ___ Russian." },
          options: ["говорит", "говорят", "говоришь", "говорю"],
          answer: "говорит",
          explanation: { es: "«говорить» es II спр. → 3.ª sing. -ит.", en: "'говорить' is II conj. → 3rd person singular -ит." },
        },
        {
          kind: "choice",
          id: "l8-c2",
          context: { es: "ты, I спр.", en: "ты, I conj." },
          sentenceRu: "Ты ___ здесь? (работать)",
          sentence: { es: "¿Tú ___ aquí?", en: "Do you ___ here?" },
          options: ["работаешь", "работаишь", "работаете", "работает"],
          answer: "работаешь",
          explanation: { es: "«работать» es I спр. → 2.ª sing. -ешь.", en: "'работать' is I conj. → 2nd person singular -ешь." },
        },
        {
          kind: "fill",
          id: "l8-f1",
          ruTemplate: "Мы ___ газету. (читать)",
          answer: "читаем",
          hint: { es: "I спр., 1.ª plural (-ем).", en: "I conj., 1st person plural (-ем)." },
          options: ["читаем", "читаим", "читаете", "читают"],
        },
        {
          kind: "error",
          id: "l8-e1",
          sentenceRu: "Они смотрют фильм.",
          errorWord: "смотрют",
          fixWord: "смотрят",
          explanation: { es: "«смотреть» es II спр. → 3.ª plural -ят, no -ют. «смотрют» no existe.", en: "'смотреть' is II conj. → 3rd person plural -ят, not -ют. 'смотрют' doesn't exist." },
        },
        {
          kind: "choice",
          id: "l8-c3",
          context: { es: "«жить» (presente)", en: "'жить' (present)" },
          sentenceRu: "Где вы ___? (жить)",
          sentence: { es: "¿Dónde ___ ustedes?", en: "Where do you ___?" },
          options: ["живёте", "живите", "живяте", "живёт"],
          answer: "живёте",
          explanation: { es: "«жить» es I спр. (excepción): живёте, no «живите».", en: "'жить' is I conj. (exception): живёте, not 'живите'." },
        },
      ],
    },
    {
      id: "l8-ex-acc",
      title: { es: "Acusativo: el objeto directo", en: "Accusative: the direct object" },
      desc: { es: "Pon el sustantivo o el pronombre en acusativo.", en: "Put the noun or pronoun in the accusative." },
      items: [
        {
          kind: "choice",
          id: "l8-c4",
          context: { es: "femenino -а", en: "feminine -а" },
          sentenceRu: "Я читаю ___. (книга)",
          sentence: { es: "Leo un ___.", en: "I read a ___." },
          options: ["книгу", "книга", "книги", "книгой"],
          answer: "книгу",
          explanation: { es: "«книга» (femenino, -а) → acusativo -у.", en: "'книга' (feminine, -а) → accusative -у." },
        },
        {
          kind: "choice",
          id: "l8-c5",
          context: { es: "m. animado", en: "animate m." },
          sentenceRu: "Мы знаем ___. (Антон)",
          sentence: { es: "Conocemos a ___.", en: "We know ___." },
          options: ["Антона", "Антон", "Антону", "Антоны"],
          answer: "Антона",
          explanation: { es: "Persona masculina → acusativo -а.", en: "Animate masculine. → accusative -а." },
        },
        {
          kind: "fill",
          id: "l8-f2",
          ruTemplate: "Я вижу ___. (она)",
          answer: "её",
          hint: { es: "Pronombre personal en acusativo (forma especial).", en: "Personal pronoun in the accusative (special form)." },
          options: ["её", "она", "их", "ему"],
        },
        {
          kind: "translate",
          id: "l8-t1",
          es: "Ella lee un libro.",
          answer: "Она читает книгу.",
          accept: ["Она читает книгу"],
          hint: { es: "Sujeto + verbo presente + objeto en acusativo.", en: "Subject + present verb + accusative object." },
        },
      ],
    },
    {
      id: "l8-ex-sya",
      title: { es: "Reflexivos -СЯ: учить / учиться", en: "Reflexive -СЯ: учить / учиться" },
      desc: { es: "Distingue учить (con objeto) de учиться (con lugar / infinitivo).", en: "Tell учить (with object) from учиться (with place / infinitive)." },
      items: [
        {
          kind: "choice",
          id: "l8-c6",
          context: { es: "con lugar", en: "with a place" },
          sentenceRu: "Я ___ в университете.",
          sentence: { es: "___ en la universidad.", en: "___ at the university." },
          options: ["учусь", "учу", "учатся", "учите"],
          answer: "учусь",
          explanation: { es: "Rige lugar, sin objeto → учиться: «учусь».", en: "Takes a place, no object → учиться: 'учусь'." },
        },
        {
          kind: "choice",
          id: "l8-c7",
          context: { es: "con objeto", en: "with an object" },
          sentenceRu: "Она ___ английский.",
          sentence: { es: "Ella ___ inglés.", en: "She ___ English." },
          options: ["учит", "учится", "учат", "учим"],
          answer: "учит",
          explanation: { es: "Hay objeto (английский) → учить sin -СЯ: «учит».", en: "There's an object (английский) → учить without -СЯ: 'учит'." },
        },
        {
          kind: "error",
          id: "l8-e2",
          sentenceRu: "Где ты учишся?",
          errorWord: "учишся",
          fixWord: "учишься",
          explanation: { es: "Tras consonante se escribe -ся, y la 2.ª sing. de учиться es учишься (con «ь»): «учишься», no «учишся».", en: "After a consonant you write -ся, and the 2nd person singular of учиться is учишься (with 'ь'): 'учишься', not 'учишся'." },
        },
        {
          kind: "translate",
          id: "l8-t2",
          es: "Estudio en la universidad.",
          answer: "Я учусь в университете.",
          accept: ["Я учусь в университете"],
          hint: { es: "Reflexivo -СЯ + lugar (В + preposicional).", en: "Reflexive -СЯ + place (В + prepositional)." },
        },
      ],
    },
    {
      id: "l8-ex-neg",
      title: { es: "Negación: никто / ничего + любить + infinitivo", en: "Negation: никто / ничего + любить + infinitive" },
      desc: { es: "Doble negación y verbo + infinitivo.", en: "Double negation and verb + infinitive." },
      items: [
        {
          kind: "fill",
          id: "l8-f3",
          ruTemplate: "Я ___ не знаю.",
          answer: "никого",
          hint: { es: "«никто» en acusativo + «не».", en: "'никто' in the accusative + 'не'." },
          options: ["никого", "никто", "ничего", "никому"],
        },
        {
          kind: "choice",
          id: "l8-c8",
          context: { es: "любить + infinitivo", en: "любить + infinitive" },
          sentenceRu: "Я люблю ___ в парке. (pasear)",
          sentence: { es: "Me gusta ___ en el parque.", en: "I like to ___ in the park." },
          options: ["гулять", "гуляю", "гуляешь", "гулял"],
          answer: "гулять",
          explanation: { es: "Tras «любить» va el infinitivo, sin conjugar.", en: "After 'любить' goes the infinitive, unconjugated." },
        },
        {
          kind: "translate",
          id: "l8-t3",
          es: "No hago nada.",
          answer: "Я ничего не делаю.",
          accept: ["Я ничего не делаю"],
          hint: { es: "«ничто» → acusativo «ничего» + «не» + verbo.", en: "'ничто' → accusative 'ничего' + 'не' + verb." },
        },
        {
          kind: "choice",
          id: "l8-c9",
          context: { es: "sujeto negativo", en: "negative subject" },
          sentenceRu: "Кто гуляет? — ___ не гуляет.",
          sentence: { es: "¿Quién pasea? — ___ pasea.", en: "Who walks? — ___ walks." },
          options: ["Никто", "Никого", "Ничего", "Никто не"],
          answer: "Никто",
          explanation: { es: "Como sujeto (nominativo): «Никто»; el verbo ya lleva «не».", en: "As the subject (nominative): 'Никто'; the verb already carries 'не'." },
        },
      ],
    },
    {
      id: "l8-ex-conn",
      title: { es: "Conectores: потому что / поэтому", en: "Connectors: потому что / поэтому" },
      desc: { es: "Distingue causa (потому что) de resultado (поэтому).", en: "Tell cause (потому что) from result (поэтому)." },
      items: [
        {
          kind: "choice",
          id: "l8-c10",
          context: { es: "resultado", en: "result" },
          sentenceRu: "Я устал, ___ я отдыхаю.",
          sentence: { es: "Estoy cansado, ___ descanso.", en: "I'm tired, ___ I rest." },
          options: ["поэтому", "потому что", "что", "и"],
          answer: "поэтому",
          explanation: { es: "La 2.ª cláusula es el resultado → поэтому.", en: "The 2nd clause is the result → поэтому." },
        },
        {
          kind: "choice",
          id: "l8-c11",
          context: { es: "causa", en: "cause" },
          sentenceRu: "Я отдыхаю, ___ я устал.",
          sentence: { es: "Descanso ___ estoy cansado.", en: "I rest ___ I'm tired." },
          options: ["потому что", "поэтому", "что", "и"],
          answer: "потому что",
          explanation: { es: "La 2.ª cláusula explica la causa → потому что.", en: "The 2nd clause explains the cause → потому что." },
        },
        {
          kind: "qa",
          id: "l8-qa1",
          qRu: "Почему ты учишь русский?",
          aRu: "Потому что я люблю русский язык.",
          qGloss: { es: "¿Por qué estudias ruso?", en: "Why do you study Russian?" },
          aGloss: { es: "Porque me gusta el idioma ruso.", en: "Because I like the Russian language." },
        },
        {
          kind: "choice",
          id: "l8-c12",
          context: { es: "permiso / prohibición", en: "permission / prohibition" },
          sentenceRu: "Здесь ___ курить.",
          sentence: { es: "Aquí no se ___ fumar.", en: "You ___ smoke here." },
          options: ["нельзя", "можно", "не", "нет"],
          answer: "нельзя",
          explanation: { es: "Prohibición impersonal: нельзя + infinitivo.", en: "Impersonal prohibition: нельзя + infinitive." },
        },
      ],
    },
    {
      id: "l8-ex-prod",
      title: { es: "Producción: todo junto", en: "Production: all together" },
      desc: { es: "Ordena y traduce frases que combinan las piezas del урок.", en: "Order and translate sentences that combine the lesson's pieces." },
      items: [
        {
          kind: "order",
          id: "l8-o1",
          words: ["Я", "читаю", "книгу"],
          sentence: { es: "Yo leo un libro.", en: "I read a book." },
        },
        {
          kind: "order",
          id: "l8-o2",
          words: ["Они", "никого", "не", "знают"],
          sentence: { es: "Ellos no conocen a nadie.", en: "They know nobody." },
        },
        {
          kind: "translate",
          id: "l8-t4",
          es: "Me gusta leer, por eso leo.",
          answer: "Я люблю читать, поэтому я читаю.",
          accept: ["Я люблю читать, поэтому я читаю", "Я люблю читать, поэтому читаю"],
          hint: { es: "любить + infinitivo + поэтому (resultado).", en: "любить + infinitive + поэтому (result)." },
        },
        {
          kind: "translate",
          id: "l8-t5",
          es: "¿Dónde se puede comer?",
          answer: "Где можно поесть?",
          accept: ["Где можно поесть"],
          hint: { es: "МОЖНО + infinitivo (impersonal).", en: "МОЖНО + infinitive (impersonal)." },
        },
      ],
    },
    ],
  },

  // ---------- 5. TEST DEL УРОК (35 preguntas progresivas) ----------
  lessonTest: {
    title: {
      es: "Test Урок 8 — ¿Qué haces en ruso?",
      en: "Lesson 8 Test — What do you do in Russian?",
    },
    desc: {
      es: "35 preguntas de respuesta libre, ordenadas de fácil a difícil. Cubren las 8 categorías gramaticales del урок: conjugación I/II, -СЯ, acusativo, negación, люблю+inf, porque/por tanto, modalidad. Escribe en ruso; al final recibes el diagnóstico por categoría.",
      en: "35 free-answer questions, ordered easy to hard. They cover the lesson's 8 grammar categories: I/II conjugation, -СЯ, accusative, negation, люблю+inf, потому что/поэтому, modality. Write in Russian; at the end you get a per-category diagnostic.",
    },
    questions: [
      /* __L8_TEST_Q__ */
    // --- FÁCIL (1-12): formas aisladas ---
    { id: "l8-q1", difficulty: "easy", category: "conjugation", prompt: { es: "Conjuga «говорить» (я).", en: "Conjugate 'говорить' (я)." }, answer: "говорю" },
    { id: "l8-q2", difficulty: "easy", category: "conjugation", prompt: { es: "Conjuga «работать» (ты).", en: "Conjugate 'работать' (ты)." }, answer: "работаешь" },
    { id: "l8-q3", difficulty: "easy", category: "conjugation", prompt: { es: "Conjuga «читать» (мы).", en: "Conjugate 'читать' (мы)." }, answer: "читаем" },
    { id: "l8-q4", difficulty: "easy", category: "conjugation", prompt: { es: "Conjuga «смотреть» (он).", en: "Conjugate 'смотреть' (он)." }, answer: "смотрит" },
    { id: "l8-q5", difficulty: "easy", category: "acc", prompt: { es: "Acusativo de «книга».", en: "Accusative of 'книга'." }, answer: "книгу" },
    { id: "l8-q6", difficulty: "easy", category: "acc", prompt: { es: "Acusativo de «мама».", en: "Accusative of 'мама'." }, answer: "маму" },
    { id: "l8-q7", difficulty: "easy", category: "acc", prompt: { es: "Acusativo del pronombre «она».", en: "Accusative of the pronoun 'она'." }, answer: "её" },
    { id: "l8-q8", difficulty: "easy", category: "acc", prompt: { es: "Acusativo del pronombre «они».", en: "Accusative of the pronoun 'они'." }, answer: "их" },
    { id: "l8-q9", difficulty: "easy", category: "sya", prompt: { es: "Conjuga «учиться» (я).", en: "Conjugate 'учиться' (я)." }, answer: "учусь" },
    { id: "l8-q10", difficulty: "easy", category: "sya", prompt: { es: "Conjuga «учиться» (ты).", en: "Conjugate 'учиться' (ты)." }, answer: "учишься" },
    { id: "l8-q11", difficulty: "easy", category: "neg", prompt: { es: "«nadie» en acusativo.", en: "'nobody' in the accusative." }, answer: "никого" },
    { id: "l8-q12", difficulty: "easy", category: "neg", prompt: { es: "«nada» en acusativo.", en: "'nothing' in the accusative." }, answer: "ничего" },
    // --- MEDIO (13-26): frases con un hueco ---
    { id: "l8-q13", difficulty: "medium", category: "conjugation", prompt: { es: "Completa: «Они ___ музыку.» (слушать)", en: "Fill in: 'Они ___ музыку.' (слушать)" }, answer: "слушают" },
    { id: "l8-q14", difficulty: "medium", category: "conjugation", prompt: { es: "Completa: «Где вы ___?» (жить)", en: "Fill in: 'Где вы ___?' (жить)" }, answer: "живёте", trap: { es: "«жить» es I спр. (excepción): живёте, no «живите».", en: "'жить' is I conj. (exception): живёте, not 'живите'." } },
    { id: "l8-q15", difficulty: "medium", category: "acc", prompt: { es: "Completa: «Я знаю ___» (Антон).", en: "Fill in: 'Я знаю ___' (Антон)." }, answer: "Антона" },
    { id: "l8-q16", difficulty: "medium", category: "acc", prompt: { es: "Completa: «Я вижу ___» (он).", en: "Fill in: 'Я вижу ___' (он)." }, answer: "его" },
    { id: "l8-q17", difficulty: "medium", category: "acc", prompt: { es: "Traduce: «Leo el periódico.» (газета)", en: "Translate: 'I read the newspaper.' (газета)" }, answer: "Я читаю газету.", accept: ["Я читаю газету"] },
    { id: "l8-q18", difficulty: "medium", category: "sya", prompt: { es: "Completa: «Она ___ английский.» (учить)", en: "Fill in: 'Она ___ английский.' (учить)" }, answer: "учит", trap: { es: "Hay objeto → учить sin -СЯ: «учит».", en: "There's an object → учить without -СЯ: 'учит'." } },
    { id: "l8-q19", difficulty: "medium", category: "sya", prompt: { es: "Completa: «Мы ___ в университете.» (учиться)", en: "Fill in: 'Мы ___ в университете.' (учиться)" }, answer: "учимся" },
    { id: "l8-q20", difficulty: "medium", category: "neg", prompt: { es: "Completa: «Я ___ не делаю.» (nada)", en: "Fill in: 'Я ___ не делаю.' (nothing)" }, answer: "ничего" },
    { id: "l8-q21", difficulty: "medium", category: "neg", prompt: { es: "Traduce: «No conozco a nadie.»", en: "Translate: 'I know nobody.'" }, answer: "Я никого не знаю.", accept: ["Я никого не знаю"] },
    { id: "l8-q22", difficulty: "medium", category: "love", prompt: { es: "Completa: «Я люблю ___» (pasear).", en: "Fill in: 'Я люблю ___' (to walk)." }, answer: "гулять", trap: { es: "Tras «любить» va el infinitivo, sin conjugar.", en: "After 'любить' goes the infinitive, unconjugated." } },
    { id: "l8-q23", difficulty: "medium", category: "love", prompt: { es: "Traduce: «Nos gusta escuchar música.»", en: "Translate: 'We like to listen to music.'" }, answer: "Мы любим слушать музыку.", accept: ["Мы любим слушать музыку"] },
    { id: "l8-q24", difficulty: "medium", category: "modal", prompt: { es: "Traduce: «¿Dónde se puede fumar?»", en: "Translate: 'Where can one smoke?'" }, answer: "Где можно курить?", accept: ["Где можно курить?"] },
    { id: "l8-q25", difficulty: "medium", category: "connector", prompt: { es: "Completa con el conector de RESULTADO: «Я устал, ___ я отдыхаю.»", en: "Fill in with the RESULT connector: 'Я устал, ___ я отдыхаю.'" }, answer: "поэтому" },
    { id: "l8-q26", difficulty: "medium", category: "connector", prompt: { es: "Completa con el conector de CAUSA: «Я отдыхаю, ___ я устал.»", en: "Fill in with the CAUSE connector: 'Я отдыхаю, ___ я устал.'" }, answer: "потому что" },
    // --- DIFÍCIL (27-35): frases multi-pieza (combinan conjugación + acusativo + -СЯ + negación + conector) ---
    { id: "l8-q27", difficulty: "hard", category: "conjugation", prompt: { es: "Traduce: «Mi amigo habla bien ruso y lee libros rusos.»", en: "Translate: 'My friend speaks Russian well and reads Russian books.'" }, answer: "Мой друг хорошо говорит по-русски и читает русские книги.", accept: ["Мой друг хорошо говорит по-русски и читает русские книги"], trap: { es: "«книги» plural inanimado → acusativo = nominativo plural «русские книги» (concordancia del adjetivo).", en: "Inanimate plural 'книги' → accusative = nominative plural 'русские книги' (adjective agreement)." } },
    { id: "l8-q28", difficulty: "hard", category: "acc", prompt: { es: "Traduce: «Conocemos a Antón y a su hermana.»", en: "Translate: 'We know Anton and his sister.'" }, answer: "Мы знаем Антона и его сестру.", accept: ["Мы знаем Антона и его сестру"], trap: { es: "Animado masculino → Антона; «сестра» (femenino, -а) → сестру; «его» (posesivo) no se declina.", en: "Animate masculine → Антона; 'сестра' (feminine, -а) → сестру; 'его' (possessive) isn't declined." } },
    { id: "l8-q29", difficulty: "hard", category: "acc", prompt: { es: "Traduce: «Él nos ve, pero no nos conoce.»", en: "Translate: 'He sees us, but doesn't know us.'" }, answer: "Он видит нас, но не знает нас.", accept: ["Он видит нас, но не знает нас", "Он нас видит, но не знает"], trap: { es: "«мы» → acusativo «нас»; el orden es libre: «нас видит» o «видит нас» sirven.", en: "'мы' → accusative 'нас'; word order is free: 'нас видит' or 'видит нас' both work." } },
    { id: "l8-q30", difficulty: "hard", category: "sya", prompt: { es: "Traduce: «Mi hermana estudia en la universidad y aprende a leer ruso.»", en: "Translate: 'My sister studies at the university and is learning to read Russian.'" }, answer: "Моя сестра учится в университете и учится читать по-русски.", accept: ["Моя сестра учится в университете и учится читать по-русски"], trap: { es: "Con lugar → учиться (-СЯ, 3.ª sing. «учится»); con infinitivo también учиться: «учится читать».", en: "With a place → учиться (-СЯ, 3rd person singular 'учится'); with an infinitive also учиться: 'учится читать'." } },
    { id: "l8-q31", difficulty: "hard", category: "neg", prompt: { es: "Traduce: «Aquí nadie sabe nada.»", en: "Translate: 'Here nobody knows anything.'" }, answer: "Здесь никто ничего не знает.", accept: ["Здесь никто ничего не знает"], trap: { es: "Triple negación: никто (sujeto) + ничего (objeto, acusativo) + не (verbo). Los tres a la vez, no se elimina ninguno.", en: "Triple negation: никто (subject) + ничего (object, accusative) + не (verb). All three at once, none is dropped." } },
    { id: "l8-q32", difficulty: "hard", category: "spelling", prompt: { es: "Traduce: «Ustedes hablan y ven películas rusas.» (говорить, смотреть)", en: "Translate: 'You (pl.) speak and watch Russian films.' (говорить, смотреть)" }, answer: "Вы говорите и смотрите русские фильмы.", accept: ["Вы говорите и смотрите русские фильмы"], trap: { es: "II спр., «вы» → -ите (говорите) y -ите (смотрите), nunca -ете. «фильмы» plural inanimado = sin cambio.", en: "II conj., 'вы' → -ите (говорите) and -ите (смотрите), never -ете. 'фильмы' inanimate plural = no change." } },
    { id: "l8-q33", difficulty: "hard", category: "spelling", prompt: { es: "Conjuga los dos verbos en «Они (смотреть) и (говорить) по-русски».", en: "Conjugate both verbs in 'Они (смотреть) и (говорить) по-русски'." }, answer: "смотрят и говорят", accept: ["смотрят и говорят"], trap: { es: "II спр., 3.ª plural → -ят: смотрят, говорят (no -ют, que sería I спр.).", en: "II conj., 3rd person plural → -ят: смотрят, говорят (not -ют, which would be I conj.)." } },
    { id: "l8-q34", difficulty: "hard", category: "order", prompt: { es: "Ordena las palabras y escribe la frase:", en: "Order the words and write the sentence:" }, answer: "Мой друг ничего не делает, поэтому он отдыхает.", accept: ["Мой друг ничего не делает, поэтому он отдыхает", "Мой друг ничего не делает поэтому он отдыхает"], words: ["Мой", "друг", "ничего", "не", "делает", "поэтому", "он", "отдыхает"], trap: { es: "Sujeto + negación (ничего + не) + verbo, luego conector «поэтому» + cláusula de resultado.", en: "Subject + negation (ничего + не) + verb, then connector 'поэтому' + result clause." } },
    { id: "l8-q35", difficulty: "hard", category: "connector", prompt: { es: "Traduce: «Me gusta Moscú, por eso vivo aquí y estudio ruso.»", en: "Translate: 'I like Moscow, therefore I live here and study Russian.'" }, answer: "Я люблю Москву, поэтому я живу здесь и учу русский.", accept: ["Я люблю Москву, поэтому я живу здесь и учу русский", "Я люблю Москву, поэтому живу здесь и учу русский"], trap: { es: "«любить» + acusativo (Москву, femenino -а → -у); «поэтому» introduce el resultado; «учить» + objeto (учу русский).", en: "'любить' + accusative (Москву, feminine -а → -у); 'поэтому' introduces the result; 'учить' + object (учу русский)." } },
    ],
  },
};
