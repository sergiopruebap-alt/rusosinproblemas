import type { DorogaModule } from "./doroga1-grammar";

// ============================================================
//  FASE I · УРОК 1 (Дорога в Россию 2, базовый B1)
//  PDF: «Дорога в Россию 2» (базовый уровень), Урок 1 (págs. 3–37).
//  Речевые образцы (verbatim del libro):
//    «Иван мечтает об интересном путешествии.
//     Виктор учится в Московском университете.
//     В 2006 (две тысячи шестом) году будет чемпионат мира по футболу.
//     Это моя подруга, которая учится вместе со мной.
//     Вот улица, на которой я живу.»
//  Грамматический материал del урок (verbatim del índice del libro):
//    • Понятие о системе склонения имён существительных с местоимениями
//      и прилагательными в единственном числе.
//    • Основные значения предложного падежа: 1) объект мысли и речи;
//      2) место; 3) время.
//    • Местоимение «свой, своя, своё» в предложном падеже.
//    • Сложноподчинённое предложение со словом «который» в предложном
//      падеже.
//  Тексты del урока: «Город на Волге», «Улица Чистые пруды», «Вундеркинды»,
//    «Моя страничка в Интернете», «Жди меня».
//  Es la PRIMERA lección del Libro 2 (базовый B1): introduce el sistema de
//  los 6 casos rusos y se centra en el предложный падеж (caso 6) en sus tres
//  valores — объект мысли/речи (о ком? о чём?), место (где? в/на), время
//  (когда? в году/на неделе) — junto con «свой» y «который» declinados en
//  preposicional.
// ============================================================

export const B2L1_MODULE: DorogaModule = {
  id: "b2-l1",
  book: 2,
  lesson: 1,
  fase: "I",
  urokTitleRu: "Иван мечтает об интересном путешествии. Виктор учится в Московском университете.",
  urokTitleEs: "Iván sueña con un viaje interesante. Víktor estudia en la Universidad de Moscú.",
  skill: {
    es: "Comprender el sistema de los 6 casos rusos (И./Р./Д./В./Т./П.) con sus preguntas (кто? что? / кого? чего? / кому? чему? / кого? что? / кем? чем? / о ком? о чём?) y declinar en singular sustantivos con pronombre y adjetivo.\nDominar los TRES valores del предложный падеж (caso 6): 1) объект мысли и речи — мечтать/думать/рассказывать/помнить/писать/вспоминать о + prep (о ком? о чём? о каком? о какой?); 2) место — где? в/на + prep (в Москве, в университете, на этаже, на улице); 3) время — когда? в + году (ordinal + году: «в 1985 году»), в + месяце, на + неделе.\nDeclinar местоимение «свой» en preposicional (о своём m/n, о своей f, о своих pl) con la regla reflexiva: en 3.ª persona свой = posesión del sujeto («думать о своём здоровье»), его/её/их = de otro.\nConstruir subordinadas con «который» en preposicional (в/на/о + котором m/n, которой f, которых pl): «улица, на которой я живу», «выставка, о которой я написал».",
    en: "Understand the system of the 6 Russian cases (nom./gen./dat./acc./instr./prep.) with their questions, and decline singular nouns with pronoun and adjective.\nMaster the THREE values of the prepositional case (case 6): 1) object of thought/speech — мечтать/думать/рассказывать/помнить/писать/вспоминать о + prep; 2) place — где? в/на + prep (в Москве, в университете, на этаже, на улице); 3) time — когда? в + году (ordinal + году: «в 1985 году»), в + месяце, на + неделе.\nDecline «свой» in the prepositional (о своём m/n, о своей f, о своих pl) with the reflexive rule: in the 3rd person свой = the subject's possession, его/её/их = someone else's.\nBuild subordinate clauses with «который» in the prepositional (в/на/о + котором m/n, которой f, которых pl): «улица, на которой я живу», «выставка, о которой я написал».",
  },
  requires: [], // entrada al Libro 2: parte del A1 (Libro 1) ya adquirido.

  // ---------- 1. SUB-TARJETAS DE GRAMÁTICA PURA ----------
  subCards: [
    // ---- 1.1 Система склонения: los 6 casos rusos ----
    {
      id: "b2l1-declension",
      title: {
        es: "Система склонения: los 6 casos rusos (И./Р./Д./В./Т./П.)",
        en: "Declension system: the 6 Russian cases (nom./gen./dat./acc./instr./prep.)",
      },
      ruleStructured: {
        lead: {
          es: "El ruso marca las funciones oracionales principalmente mediante desinencias: DECLINA. Cada sustantivo, pronombre y adjetivo cambia de terminación según uno de los 6 падежей (casos); las preposiciones y el orden de palabras también existen, pero no sustituyen a la flexión. El Урок 1 introduce el sistema completo y después se concentra en el sexto, el предложный падеж (П.).",
          en: "Russian marks sentence functions mainly through endings: it DECLINES. Each noun, pronoun and adjective changes its ending according to one of the 6 падежей (cases); prepositions and word order also exist, but they do not replace inflection. Lesson 1 introduces the whole system and then concentrates on the sixth, the prepositional case (П.).",
        },
        points: [
          { tag: { es: "И. (1) именительный", en: "1) nominative" }, text: { es: "кто? что? — sujeto, predicado. Forma base del diccionario: «студент», «Москва», «окно».", en: "кто? что? — subject, predicate. Dictionary base form: «студент», «Москва», «окно»." } },
          { tag: { es: "Р. (2) родительный", en: "2) genitive" }, text: { es: "кого? чего? — posesión («книга студента»), negación de existencia («нет времени»), cantidad («много друзей»).", en: "кого? чего? — possession, negation of existence, quantity." } },
          { tag: { es: "Д. (3) дательный", en: "3) dative" }, text: { es: "кому? чему? — destinatario («звоню другу»), edad/experiencia («мне 20 лет»), necesidad («надо помочь»).", en: "кому? чему? — addressee, age/experience, necessity." } },
          { tag: { es: "В. (4) винительный", en: "4) accusative" }, text: { es: "кого? что? — objeto directo («вижу друга») y dirección de movimiento («иду в школу»). Animado: В.=Р.; inanimado: В.=И.", en: "кого? что? — direct object and direction of motion. Animate: acc.=gen.; inanimate: acc.=nom." } },
          { tag: { es: "Т. (5) творительный", en: "5) instrumental" }, text: { es: "кем? чем? — instrumento («пишу карандашом»), compañía («с другом»), agente pasivo.", en: "кем? чем? — instrument, company, passive agent." } },
          { tag: { es: "П. (6) предложный", en: "6) prepositional" }, text: { es: "о ком? о чём? — NUNCA va solo: siempre con preposición (о/об, в, на). Tres valores: объект мысли/речи, место, tiempo. Centro del Урок 1.", en: "о ком? о чём? — NEVER stands alone: always with a preposition (о/об, в, на). Three values: object of thought/speech, place, time. The focus of Lesson 1." } },
        ],
      },
      rule: {
        es: "El ruso reparte el trabajo oracional entre seis падежей (casos), cada uno con su pregunta y su función. El Именительный (1, nominativo) es la forma del diccionario y responde «кто? что?» (sujeto). El Родительный (2, genitivo) responde «кого? чего?» y expresa posesión, ausencia o cantidad: «книга студента», «нет времени», «много друзей». El Дательный (3, dativo) responde «кому? чему?» y marca el destinatario: «звоню другу». El Винительный (4, acusativo) responde «кого? что?» y sirve de objeto directo y de dirección de movimiento: «вижу друга», «иду в школу»; el animado coincide con el genitivo (В.=Р.) y el inanimado con el nominativo (В.=И.). El Творительный (5, instrumental) responde «кем? чем?» y expresa instrumento o compañía: «пишу карандашом», «с другом». El Предложный (6, preposicional) responde «о ком? о чём?» y es el único caso que NUNCA aparece solo: siempre va precedido de preposición — о/об (objeto de pensamiento o discurso), в/на (lugar o tiempo). El Урок 1 presenta este sistema y se detiene en el sexto caso, cuyos tres valores (объект, место, время) estructuran todo el resto del урок. La trampa del hispanohablante es querer traducir «de/a/con/en/para» por preposiciones rusas sin declinar: el caso vive en la TERMINACIÓN del sustantivo, no en una palabra separada.",
        en: "Russian distributes sentence work among six падежи (cases), each with its question and function. The nominative (1) is the dictionary form and answers «кто? что?» (subject). The genitive (2) answers «кого? чего?» and expresses possession, absence or quantity. The dative (3) answers «кому? чему?» and marks the addressee. The accusative (4) answers «кого? что?» and serves as direct object and direction of motion; animate coincides with genitive, inanimate with nominative. The instrumental (5) answers «кем? чем?» and expresses instrument or company. The prepositional (6) answers «о ком? о чём?» and is the only case that NEVER appears alone: it is always preceded by a preposition — о/об (object of thought/speech), в/на (place or time). Lesson 1 presents this system and dwells on the sixth case, whose three values structure the rest of the lesson. The Spanish speaker's trap is to translate «de/a/con/en/para» with Russian prepositions without declining: the case lives in the noun's ENDING, not in a separate word.",
      },
      why: {
        es: "El español marca las funciones con preposiciones separadas («de», «a», «con», «en») y con el orden de palabras: «el libro DEL estudiante», «llamo AL amigo», «escribo CON el lápiz». El ruso funde esa marca en la terminación del propio sustantivo: «книга студента» (de → -а), «звоню другу» (a → -у), «пишу карандашом» (con → -ом). Es la misma operación mental, pero empaquetada en la palabra en vez de colgada delante.\n\nLo inevitable para el hispanohablante es aceptar que una sola palabra rusa — «Москва», «друг», «карандаш» — cambia de cola según el trabajo que le toca en la frase. Y el caso sexto, el предложный, tiene una particularidad que lo hace fácil de reconocer: nunca viaja solo. Siempre lleva una preposición delante (о, в, на), igual que en español «sueña CON un viaje», «vive EN Moscú», «nació EN 1985». Por eso el Урок 1 lo llama предложный — «del preposicional»: es el caso que pide preposición.",
        en: "Spanish marks functions with separate prepositions («de», «a», «con», «en») and with word order. Russian fuses that mark into the noun's ending: «книга студента» (de → -а), «звоню другу» (a → -у), «пишу карандашом» (con → -ом). Same mental operation, packaged inside the word instead of hung in front.\n\nWhat is inevitable for the Spanish speaker is to accept that a single Russian word changes its tail according to its job in the sentence. And the sixth case, the prepositional, has a peculiarity that makes it easy to recognize: it never travels alone. It always carries a preposition in front (о, в, на), just as in Spanish «sueña CON un viaje», «vive EN Moscú», «nació EN 1985». That is why Lesson 1 calls it предложный — «of the prepositional»: it is the case that demands a preposition.",
      },
      table: {
        caption: {
          es: "Los 6 падежей: caso, pregunta, trabajo, ejemplo",
          en: "The 6 cases: case, question, function, example",
        },
        headers: [
          { es: "caso", en: "case" },
          { es: "pregunta", en: "question" },
          { es: "trabajo", en: "function" },
          { es: "ejemplo", en: "example" },
        ],
        rows: [
          { label: { es: "И. (1)", en: "1 nom." }, cells: ["кто? что?", "sujeto / predicado", "Вот новый дом."] },
          { label: { es: "Р. (2)", en: "2 gen." }, cells: ["кого? чего?", "posesión / negación / cantidad", "книга студента; нет времени"] },
          { label: { es: "Д. (3)", en: "3 dat." }, cells: ["кому? чему?", "destinatario / edad", "звоню другу; мне 20 лет"] },
          { label: { es: "В. (4)", en: "4 acc." }, cells: ["кого? что?", "objeto / dirección", "вижу друга; иду в школу"] },
          { label: { es: "Т. (5)", en: "5 instr." }, cells: ["кем? чем?", "instrumento / compañía", "пишу карандашом; с другом"] },
          { label: { es: "П. (6)", en: "6 prep." }, cells: ["о ком? о чём?", "pensamiento / lugar / tiempo (con о, в, на)", "мечтаю о путешествии; в Москве; в 1985 году"] },
        ],
      },
      examples: [
        { ru: "Вот новый дом. (И.)", es: "He aquí una casa nueva. (nom.)", en: "Here is a new house. (nom.)" },
        { ru: "Я живу в этом новом доме. (П. — место)", es: "Vivo en esta casa nueva. (prep. — lugar)", en: "I live in this new house. (prep. — place)" },
        { ru: "Я думаю о своём новом доме. (П. — объект)", es: "Pienso en mi casa nueva. (prep. — objeto)", en: "I think about my new house. (prep. — object)" },
        { ru: "Я построил дом в 2006 году. (П. — время)", es: "Construí la casa en 2006. (prep. — tiempo)", en: "I built the house in 2006. (prep. — time)" },
      ],
      microCheck: [
        {
          prompt: { es: "Completa con el demostrativo.", en: "Complete with the demonstrative." },
          ru: "___ студент учится в Москве.",
          options: ["Этот", "Этого", "Этому", "Этом"],
          answer: "Этот",
          explanation: { es: "Regla: El sujeto de la frase va en nominativo, así que «студент» lleva el demostrativo en su forma base: «этот».\nAsí se ve: «Этот студент учится в Москве.»", en: "Rule: The subject of the sentence is in the nominative, so «студент» takes the demonstrative in its base form: «этот».\nLike this: 'Этот студент учится в Москве.'" },
          trap: { es: "Ojo: «Этом» sería la forma preposicional, la que va detrás de «в» o «на»; aquí «студент» no va detrás de ninguna preposición.", en: "Watch out: «Этом» would be the prepositional form, the one used after «в» or «на»; here «студент» does not follow a preposition." },
        },
        {
          prompt: { es: "Caso que NUNCA va solo (siempre con о/в/на):", en: "Case that NEVER stands alone (always with о/в/на):" },
          ru: "___ падеж",
          options: ["Предложный (6)", "Именительный (1)", "Винительный (4)", "Творительный (5)"],
          answer: "Предложный (6)",
          explanation: { es: "Regla: El caso preposicional es el único que nunca va solo: siempre lleva delante una preposición como «о», «в» o «на».\nAsí se ve: «Предложный падеж: о друге, в университете, на неделе.»", en: "Rule: The prepositional case is the only one that never stands alone: it always has a preposition before it, such as «о», «в» or «на».\nLike this: 'Предложный падеж: о друге, в университете, на неделе.'" },
          trap: { es: "Ojo: Los demás casos pueden ir sin preposición; solo el preposicional la exige.", en: "Watch out: The other cases can be used without a preposition; only the prepositional case requires one." },
        },
        {
          prompt: { es: "Pregunta del Творительный (5):", en: "Question of the instrumental (5):" },
          ru: "___ ?",
          options: ["кем? чем?", "кому? чему?", "кого? чего?", "о ком? о чём?"],
          answer: "кем? чем?",
          explanation: { es: "Regla: El caso instrumental responde a las preguntas «кем?» (¿con quién?) y «чем?» (¿con qué?).\nAsí se ve: «Кем? Братом. Чем? Москвой.»", en: "Rule: The instrumental case answers the questions «кем?» (with whom?) and «чем?» (with what?).\nLike this: 'Кем? Братом. Чем? Москвой.'" },
          trap: { es: "Ojo: «О ком? о чём?» son las preguntas del preposicional, no del instrumental.", en: "Watch out: «О ком? о чём?» are the questions of the prepositional case, not of the instrumental." },
        },
      ],
    },

    // ---- 1.2 Предложный · объект мысли и речи (о ком? о чём?) ----
    {
      id: "b2l1-prep-object",
      title: {
        es: "Предложный (6) · объект мысли и речи: о ком? о чём?",
        en: "Prepositional (6) · object of thought and speech: о ком? о чём?",
      },
      ruleStructured: {
        lead: {
          es: "El PRIMER valor del предложный падеж es el объект мысли и речи: lo que llena la mente o el discurso. Verbos como думать, говорить, рассказывать, помнить, писать, вспоминать, мечтать rigen «о/об + preposicional» y responden «о ком? о чём? о каком? о какой?». Las terminaciones: m/n → -е (о моём старом друге), f → -е (о моей хорошей подруге).",
          en: "The FIRST value of the prepositional case is the object of thought and speech: what fills the mind or the discourse. Verbs like думать, говорить, рассказывать, помнить, писать, вспоминать, мечтать govern «о/об + prepositional» and answer «о ком? о чём? о каком? о какой?». Endings: m/n → -е (о моём старом друге), f → -е (о моей хорошей подруге).",
        },
        points: [
          { tag: { es: "verbos + о", en: "verbs + о" }, text: { es: "думаю, говорю, рассказываю, помню, пишу, вспоминаю, мечтаю, знаю, слышу — todos rigen о/об + П.: «Я помню о нашей первой встрече».", en: "думаю, говорю, рассказываю, помню, пишу, вспоминаю, мечтаю — all govern о/об + prep.: «Я помню о нашей первой встрече»." } },
          { tag: { es: "m / n → -е", en: "m / n → -е" }, text: { es: "«о моём старом хорошем друге» (-ом/-ем → -е), «об известном теннисисте» (-е). Adjetivo: -ом/-ем; sustantivo: -е.", en: "«о моём старом хорошем друге» (-ом/-ем → -е), «об известном теннисисте». Adj.: -ом/-ем; noun: -е." } },
          { tag: { es: "f → -е", en: "f → -е" }, text: { es: "«о моей хорошей школьной подруге» (-ой/-ей → -е). Adjetivo f: -ой/-ей; sustantivo: -е. Igual terminación que el m, distinto adjetivo.", en: "«о моей хорошей школьной подруге». Adj. f: -ой/-ей; noun: -е." } },
          { tag: { es: "о vs об", en: "о vs об" }, text: { es: "«о» ante consonante (о друге); «об» ante vocal (об актрисе, об известном теннисисте).", en: "«о» before a consonant (о друге); «об» before a vowel (об актрисе)." } },
          { tag: { es: "preguntas", en: "questions" }, text: { es: "о ком? (persona), о чём? (cosa), о каком? (m), о какой? (f).", en: "о ком? (person), о чём? (thing), о каком? (m), о какой? (f)." } },
        ],
      },
      rule: {
        es: "El primer valor del предложный падеж es el объект мысли и речи: el contenido sobre el que se piensa, se habla, se escribe o se sueña. Una familia de verbos rige «о/об + preposicional»: думать (pensar), говорить (hablar), рассказывать (contar), помнить (recordar), писать (escribir), вспоминать (evocar), мечтать (soñar), знать (saber de), слышать (oír de). La pregunta es «о ком?» (persona) o «о чём?» (cosa), y con adjetivo «о каком?» (m) u «о какой?» (f). Las terminaciones del preposicional objeto son: masculino y neutro acaban en -е — el adjetivo en -ом/-ем (о моём старом друге, о большом спорте) y el sustantivo en -е (о друге, о спорте, об известном теннисисте); el femenino acaba igual en -е, pero el adjetivo femenino conserva -ой/-ей (о моей хорошей подруге, о молодой талантливой актрисе, о большой любви). Ante vocal se usa «об» (об актрисе, об известном теннисисте); ante consonante, «о» (о друге, о Москве). El libro ilustra este valor con ejemplos reales: «Иван мечтает об интересном путешествии», «Он мечтает о солнечной погоде, о тёплом море, о хорошем отдыхе», «Тургенев много писал о большой любви», «журнал «Театральная жизнь» пишет о русской природе», «телепередача рассказывает о современной семье». La trampa del hispanohablante es usar el acusativo o el genitivo después de estos verbos (calco de «pienso EN» con en + acusativo, o de «hablo DE» sin declinar): el ruso exige «о + preposicional».",
        en: "The first value of the prepositional case is the object of thought and speech: the content one thinks, speaks, writes or dreams about. A family of verbs governs «о/об + prepositional»: думать, говорить, рассказывать, помнить, писать, вспоминать, мечтать, знать, слышать. The question is «о ком?» (person) or «о чём?» (thing), and with an adjective «о каком?» (m) or «о какой?» (f). The endings: masculine and neuter end in -е — the adjective in -ом/-ем, the noun in -е (о моём старом друге, о большом спорте, об известном теннисисте); the feminine ends in -е too, but the feminine adjective keeps -ой/-ей (о моей хорошей подруге, о молодой талантливой актрисе, о большой любви). Before a vowel use «об»; before a consonant, «о».",
      },
      why: {
        es: "El español reparte este contenido entre varias preposiciones: «pienso EN el viaje», «hablo DE Moscú», «sueño CON un descanso», «recuerdo A mi amiga». Cuatro preposiciones distintas para un mismo trabajo mental: señalar el objeto del pensamiento o del discurso. El ruso lo unifica: «мечтаю о путешествии», «говорю о Москве», «мечтаю об отдыхе», «помню о подруге» — siempre «о/об + preposicional».\n\nLo inevitable es la terminación en -е. Tú ya sabes que el adjetivo masculino ruso acaba en -ый/-ий (новый, большой); en preposicional esa cola se vuelve -ом/-ем (о новом, о большом), y el sustantivo se pliega a -е (о друге, о море, о спорте). El femenino, cuyo adjetivo acaba en -ая (новая, большая), conserva esa marca en -ой/-ей (о новой, о большой) y deja al sustantivo en -е (о подруге, о любви, о природе). Es decir: la terminación del adjetivo te delata el género, y la terminación -е del sustantivo te delata el caso.",
        en: "Spanish splits this content among several prepositions: «pienso EN», «hablo DE», «sueño CON», «recuerdo A». Four different prepositions for one mental job: marking the object of thought or speech. Russian unifies it: «мечтаю о путешествии», «говорю о Москве» — always «о/об + prepositional».\n\nWhat is inevitable is the -е ending. The masculine adjective ends in -ый/-ий; in the prepositional that tail becomes -ом/-ем, and the noun bends to -е. The feminine keeps -ой/-ей on the adjective and leaves the noun in -е.",
      },
      table: {
        caption: {
          es: "Предложный · объект: verbo + о/об + П.; terminaciones -е",
          en: "Prepositional · object: verb + о/об + prep.; -е endings",
        },
        headers: [
          { es: "verbo", en: "verb" },
          { es: "pregunta", en: "question" },
          { es: "terminación", en: "ending" },
          { es: "ejemplo", en: "example" },
        ],
        rows: [
          { label: { es: "мечтать", en: "мечтать" }, cells: ["о чём? о каком?", "m/n -е / adj -ом/-ем", "Иван мечтает об интересном путешествии."] },
          { label: { es: "думать", en: "думать" }, cells: ["о ком? о чём?", "m/n -е", "Он мечтает о тёплом море."] },
          { label: { es: "рассказывать", en: "рассказывать" }, cells: ["о ком? о какой?", "f -е / adj -ой/-ей", "Передача рассказывает о молодой актрисе."] },
          { label: { es: "помнить", en: "помнить" }, cells: ["о ком? о чём?", "f -е", "Я помню о нашей первой встрече."] },
          { label: { es: "писать", en: "писать" }, cells: ["о ком? о чём?", "f -е", "Тургенев писал о большой любви."] },
        ],
      },
      examples: [
        { ru: "Иван мечтает об интересном путешествии.", es: "Iván sueña con un viaje interesante.", en: "Ivan dreams of an interesting trip." },
        { ru: "Он мечтает о солнечной погоде, о тёплом море, о хорошем отдыхе.", es: "Sueña con un tiempo soleado, con el mar cálido, con un buen descanso.", en: "He dreams of sunny weather, of the warm sea, of good rest." },
        { ru: "А ты помнишь о нашей первой встрече, о нашем первом свидании?", es: "¿Y recuerdas nuestro primer encuentro, nuestra primera cita?", en: "Do you remember our first meeting, our first date?" },
        { ru: "Писатель И.С. Тургенев много писал о большой любви.", es: "El escritor Turgénev escribió mucho sobre el gran amor.", en: "The writer Turgenev wrote a lot about great love." },
        { ru: "Журнал «Театральная жизнь» пишет о русской природе.", es: "La revista «Vida teatral» escribe sobre la naturaleza rusa.", en: "The magazine «Theatrical Life» writes about Russian nature." },
        { ru: "Телепередача рассказала о молодой интересной женщине.", es: "El programa de televisión contó sobre una mujer joven e interesante.", en: "The TV programme told about a young interesting woman." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa con la preposición.", en: "Complete with the preposition." },
          ru: "Иван мечтает ___ интересном путешествии.",
          options: ["об", "о", "в", "на"],
          answer: "об",
          explanation: { es: "Regla: Delante de una palabra que empieza por vocal, la preposición «о» pasa a «об».\nAsí se ve: «Иван мечтает об интересном путешествии.»", en: "Rule: Before a word that begins with a vowel, the preposition «о» becomes «об».\nLike this: 'Иван мечтает об интересном путешествии.'" },
          trap: { es: "Ojo: Ante consonante la preposición se queda en «о»; ante vocal se refuerza en «об».", en: "Watch out: Before a consonant the preposition stays «о»; before a vowel it is reinforced as «об»." },
        },
        {
          prompt: { es: "Completa con «amiga».", en: "Complete with 'friend'." },
          ru: "о моей хорошей ___",
          options: ["подруге", "подруга", "подругу", "подругой"],
          answer: "подруге",
          explanation: { es: "Regla: Tras «о», un sustantivo femenino como «подруга» va en preposicional y acaba en -е: «о подруге».\nAsí se ve: «о моей хорошей подруге.»", en: "Rule: After «о», a feminine noun like «подруга» is in the prepositional case and ends in -е: «о подруге».\nLike this: 'о моей хорошей подруге.'" },
          trap: { es: "Ojo: «Подругой» sería instrumental y «подругу» acusativo; aquí la preposición «о» pide preposicional.", en: "Watch out: «Подругой» would be instrumental and «подругу» accusative; here the preposition «о» requires the prepositional case." },
        },
        {
          prompt: { es: "Completa: «Recuerdo nuestra primera cita».", en: "Complete: 'I remember our first date'." },
          ru: "Я ___ о нашем первом свидании.",
          options: ["помню", "иду", "пишу", "звоню"],
          answer: "помню",
          explanation: { es: "Regla: «Помнить» (recordar) se construye con «о» más preposicional: «помнить о свидании».\nAsí se ve: «Я помню о нашем первом свидании.»", en: "Rule: «Помнить» (to remember) is built with «о» plus the prepositional case: «помнить о свидании».\nLike this: 'Я помню о нашем первом свидании.'" },
          trap: { es: "Ojo: «Иду» pide adónde («иду в университет») y «звоню» pide a quién («звоню другу»); con «о» solo encaja «помню».", en: "Watch out: «Иду» asks where to («иду в университет») and «звоню» asks to whom («звоню другу»); with «о» only «помню» fits." },
        },
      ],
    },

    // ---- 1.3 Предложный · место (где? в/на + П.) ----
    {
      id: "b2l1-prep-place",
      title: {
        es: "Предложный (6) · место: где? в/на + П.",
        en: "Prepositional (6) · place: где? в/на + prep.",
      },
      ruleStructured: {
        lead: {
          es: "El SEGUNDO valor del предложный падеж es el место: el lugar donde se está o donde ocurre algo. La pregunta es «где?» y la respuesta es «в/на + preposicional»: «Виктор учится в Московском университете», «живу в этом новом доме», «на первом этаже», «на Пушкинской улице». Las terminaciones: m/n → -е (в новом доме, в новом кафе), f → -е (в этой школе, на улице).",
          en: "The SECOND value of the prepositional case is place: where one is or where something happens. The question is «где?» and the answer is «в/на + prepositional». Endings: m/n → -е, f → -е.",
        },
        points: [
          { tag: { es: "где? в/на", en: "где? в/на" }, text: { es: "«Виктор учится в Московском университете» / «живу в этом новом доме» / «на первом этаже» / «на Пушкинской улице». в/на + П. responde dónde.", en: "«Виктор учится в Московском университете». в/на + prep. answers where." } },
          { tag: { es: "m → -е", en: "m → -е" }, text: { es: "«в этом новом доме» (adj -ом/-ем, sust -е), «на первом этаже», «в Московском университете».", en: "«в этом новом доме», «на первом этаже», «в Московском университете»." } },
          { tag: { es: "n → -е", en: "n → -е" }, text: { es: "«обедаю в новом кафе» (-е); los neutros acabados en -ие → -и (в здании).", en: "«обедаю в новом кафе» (-е); neuters in -ие → -и (в здании)." } },
          { tag: { es: "f → -е", en: "f → -е" }, text: { es: "«работаю в этой новой спортивной школе» (adj -ой/-ей, sust -е), «на Пушкинской улице», «на Садовом кольце».", en: "«работаю в этой новой спортивной школе», «на Пушкинской улице»." } },
          { tag: { es: "в vs на", en: "в vs на" }, text: { es: "«в» = dentro / edificio / ciudad (в университете, в Москве, в комнате); «на» = superficie / evento / calle / transporte (на этаже, на улице, на вечере, на выставке).", en: "«в» = inside / building / city; «на» = surface / event / street / transport." } },
          { tag: { es: "preguntas", en: "questions" }, text: { es: "где? (lugar); в каком? / на каком? (m); в какой? / на какой? (f).", en: "где? (place); в каком? / на каком? (m); в какой? / на какой? (f)." } },
        ],
      },
      rule: {
        es: "El segundo valor del предложный падеж es el место: el lugar donde alguien o algo se encuentra. La pregunta es «где?» y la construcción es «в/на + preposicional». El masculino acaba en -е: el adjetivo en -ом/-ем (в этом новом доме, в Московском университете, в Большом театре) y el sustantivo en -е (в доме, в университете, в театре, на этаже); el neutro también en -е (в новом кафе, в общежитии — los sustantivos en -ие hacen -и). El femenino acaba igual en -е: el adjetivo en -ой/-ей (в этой новой спортивной школе, на Пушкинской улице, на Садовом кольце) y el sustantivo en -е (в школе, на улице, на кольце). La elección entre «в» y «на» es lexical: «в» indica interior, edificio, ciudad o institución (в Москве, в университете, в комнате, в театре, в доме-музее); «на» indica superficie, evento, calle, plaza o transporte (на этаже, на улице, на вечере, на выставке, на Чистых прудах, на Садовом кольце). El libro ilustra este valor con ejemplos reales: «Виктор учится в Московском университете», «Клара была в доме-музее художника Васнецова в Москве», «в театре «Современник» на Чистых прудах», «в какой комнате», «на каком этаже», «в каком районе». La trampa del hispanohablante es doble: usar el acusativo después de в/на (calco de «voy a Moscú» → «еду в Москву», que es DIRECCIÓN-В.(4), no LUGAR-П.(6)), y confundir в/на («en la calle» → «на улице», no «в улице»). La regla: «где?» (¿dónde estás?) → П.(6); «куда?» (¿a dónde vas?) → В.(4).",
        en: "The second value of the prepositional case is place. The question is «где?» and the construction is «в/на + prepositional». The masculine ends in -е: adjective in -ом/-ем, noun in -е (в этом новом доме, в Московском университете); the neuter also in -е (в новом кафе, в общежитии). The feminine ends in -е too: adjective in -ой/-ей, noun in -е (в этой новой школе, на Пушкинской улице, на Садовом кольце). The choice between «в» and «на» is lexical: «в» = inside, building, city, institution; «на» = surface, event, street, square, transport. The trap: using the accusative after в/на (calque of «voy a Moscú» → «еду в Москву», which is DIRECTION-acc., not PLACE-prep.), and confusing в/на. The rule: «где?» → prep.(6); «куда?» → acc.(4).",
      },
      why: {
        es: "El español marca el lugar con «en»: «estoy en la universidad», «vivo en la calle Pushkin», «está en el segundo piso». Una sola preposición para todos los lugares. El ruso los distingue con dos preposiciones y un caso: «в университете», «на улице», «на этаже» — siempre en preposicional, porque la pregunta es «где?» (¿dónde?).\n\nLo inevitable es separar LUGAR (где?) de DIRECCIÓN (куда?). En español «en Moscú» y «a Moscú» oponen solo la preposición, pero el sustantivo «Moscú» no cambia. En ruso cambian AMBAS cosas: «живу в Москве» (где? → П.) frente a «еду в Москву» (куда? → В.). Es la oposición más rentable del Урок 1: la misma preposición «в», dos casos según la pregunta. «где?» activa el preposicional (-е: в Москве, в университете, на этаже); «куда?» activa el acusativo (в Москву, в университет, на этаж — este último inanimado, В.=И.). Y la división lexical в/на reproduce tu «en el edificio / en la calle»: el ruso simplemente exige «в» para los recipientes (edificios, ciudades, habitaciones) y «на» para las superficies y los eventos (calles, plazas, pisos, exposiciones, veladas).",
        en: "Spanish marks place with «en». One preposition for all places. Russian distinguishes them with two prepositions and a case: «в университете», «на улице», «на этаже» — always prepositional, because the question is «где?».\n\nWhat is inevitable is separating PLACE (где?) from DIRECTION (куда?). In Spanish «en Moscú» and «a Moscú» oppose only the preposition. In Russian BOTH change: «живу в Москве» (where? → prep.) vs «еду в Москву» (whereto? → acc.). It is the most profitable opposition of Lesson 1: the same preposition «в», two cases by question.",
      },
      table: {
        caption: {
          es: "Предложный · место: где? в/на + П.; oposición где?(П.) vs куда?(В.)",
          en: "Prepositional · place: где? в/на + prep.; где?(prep.) vs куда?(acc.)",
        },
        headers: [
          { es: "pregunta", en: "question" },
          { es: "construcción", en: "construction" },
          { es: "caso", en: "case" },
          { es: "ejemplo", en: "example" },
        ],
        rows: [
          { label: { es: "где? (m)", en: "где? (m)" }, cells: ["в/на + П.", "П.(6) -е", "Виктор учится в Московском университете."] },
          { label: { es: "где? (f)", en: "где? (f)" }, cells: ["в/на + П.", "П.(6) -е", "живу на Пушкинской улице."] },
          { label: { es: "где? (n)", en: "где? (n)" }, cells: ["в + П.", "П.(6) -е", "обедаю в новом кафе."] },
          { label: { es: "куда? (→)", en: "куда? (→)" }, cells: ["в/на + В.", "В.(4)", "еду в Москву (dirección, no lugar)."] },
        ],
      },
      examples: [
        { ru: "Виктор учится в Московском университете.", es: "Víktor estudia en la Universidad de Moscú.", en: "Victor studies at Moscow University." },
        { ru: "Я живу в этом новом доме, на первом этаже.", es: "Vivo en esta casa nueva, en el primer piso.", en: "I live in this new house, on the first floor." },
        { ru: "Мой брат работает в этой новой спортивной школе.", es: "Mi hermano trabaja en esta escuela deportiva nueva.", en: "My brother works at this new sports school." },
        { ru: "Клара была в доме-музее художника Васнецова в Москве.", es: "Clara estuvo en la casa-museo del pintor Vasnetsov en Moscú.", en: "Clara was at the house-museum of the painter Vasnetsov in Moscow." },
        { ru: "Театр «Современник» находится на Чистых прудах.", es: "El teatro «Sovreménnik» está en los Estanques Limpios.", en: "The «Sovremennik» theatre is at the Clean Ponds." },
        { ru: "— На каком этаже ваша аудитория? — На втором.", es: "— ¿En qué piso está vuestra aula? — En el segundo.", en: "— On which floor is your classroom? — On the second." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa con la preposición.", en: "Complete with the preposition." },
          ru: "Виктор учится ___ Московском университете.",
          options: ["в", "на", "о", "к"],
          answer: "в",
          explanation: { es: "Regla: Para decir dónde («где?»), «в» va con preposicional; el sustantivo masculino «университет» acaba en -е: «в университете».\nAsí se ve: «Виктор учится в Московском университете.»", en: "Rule: To say where («где?»), «в» goes with the prepositional case; the masculine noun «университет» ends in -е: «в университете».\nLike this: 'Виктор учится в Московском университете.'" },
          trap: { es: "Ojo: «На» es para superficies, calles y eventos; «в» es para edificios, instituciones y ciudades.", en: "Watch out: «На» is for surfaces, streets and events; «в» is for buildings, institutions and cities." },
        },
        {
          prompt: { es: "Completa con «calle».", en: "Complete with 'street'." },
          ru: "живу на Пушкинской ___",
          options: ["улице", "улица", "улицу", "улицей"],
          answer: "улице",
          explanation: { es: "Regla: Con nombres de calle se dice «на» más preposicional: «на Пушкинской улице».\nAsí se ve: «живу на Пушкинской улице.»", en: "Rule: With street names, use «на» plus the prepositional case: «на Пушкинской улице».\nLike this: 'живу на Пушкинской улице.'" },
          trap: { es: "Ojo: «Улицу» sería acusativo y responde a adónde («иду на улицу»); aquí se dice dónde, así que hace falta preposicional.", en: "Watch out: «Улицу» would be accusative and answers where to («иду на улицу»); here the sentence says where, so the prepositional case is needed." },
        },
        {
          prompt: { es: "Completa con los dos verbos (¿dónde? / ¿adónde?).", en: "Complete with both verbs (where? / where to?)." },
          ru: "Я ___ в Москве, а завтра ___ в Москву.",
          options: ["живу / еду", "еду / живу", "живу / живу", "еду / еду"],
          answer: "живу / еду",
          explanation: { es: "Regla: para decir dónde se está se usa «живу» con «в» y preposicional («в Москве»); para decir adónde se va se usa «еду» con «в» y acusativo («в Москву»).\nAsí se ve: «Я живу в Москве, а завтра еду в Москву.»", en: "Rule: to say where you are, use «живу» with «в» and the prepositional («в Москве»); to say where you are going, use «еду» with «в» and the accusative («в Москву»).\nLike this: 'Я живу в Москве, а завтра еду в Москву.'" },
          trap: { es: "Ojo: «в Москве» responde a «где?» (lugar) y «в Москву» a «куда?» (dirección): la misma preposición con dos casos.", en: "Watch out: «в Москве» answers «где?» (place) and «в Москву» answers «куда?» (direction): the same preposition with two cases." },
        },
      ],
    },

    // ---- 1.4 Предложный · время (когда? в году / на неделе) ----
    {
      id: "b2l1-prep-time",
      title: {
        es: "Предложный (6) · время: когда? в + году / на + неделе",
        en: "Prepositional (6) · time: когда? в + году / на + неделе",
      },
      ruleStructured: {
        lead: {
          es: "El TERCER valor del предложный падеж es el время: el momento en que ocurre algo. La pregunta es «когда?» y la construcción es «в + preposicional» para AÑO y MES (в 2006 году, в январе) y «на + preposicional» para SEMANA (на прошлой неделе). El año se expresa con un ORDINAL + «году»: «в 1985 (тысяча девятьсот восемьдесят пятом) году».",
          en: "The THIRD value of the prepositional case is time: when something happens. The question is «когда?» and the construction is «в + prepositional» for YEAR and MONTH (в 2006 году, в январе) and «на + prepositional» for WEEK (на прошлой неделе). The year is expressed with an ORDINAL + «году»: «в 1985 (тысяча девятьсот восемьдесят пятом) году».",
        },
        points: [
          { tag: { es: "год → в + П.", en: "year → в + prep." }, text: { es: "«в этом / том году», «в прошлом году», «в будущем / следующем году»; con año concreto: ordinal + году: «в 2006 (две тысячи шестом) году», «в 1985 (тысяча девятьсот восемьдесят пятом) году».", en: "«в этом году», «в прошлом году»; with a concrete year: ordinal + году: «в 2006 году»." } },
          { tag: { es: "месяц → в + П.", en: "month → в + prep." }, text: { es: "«в этом / том месяце», «в прошлом месяце», «в январе / в феврале / в сентябре».", en: "«в этом месяце», «в прошлом месяце», «в январе»." } },
          { tag: { es: "неделя → на + П.", en: "week → на + prep." }, text: { es: "«на этой / той неделе», «на прошлой неделе», «на будущей / следующей неделе».", en: "«на этой неделе», «на прошлой неделе», «на будущей неделе»." } },
          { tag: { es: "век → в + П.", en: "century → в + prep." }, text: { es: "«в этом веке», «в прошлом веке», «в XXI веке».", en: "«в этом веке», «в XXI веке»." } },
          { tag: { es: "pregunta", en: "question" }, text: { es: "когда? — siempre П.(6); año y mes con «в», semana con «на».", en: "когда? — always prep.(6); year and month with «в», week with «на»." } },
        ],
      },
      rule: {
        es: "El tercer valor del предложный падеж es el время: el momento en que sucede una acción. La pregunta es «когда?» y el caso es siempre el preposicional (6), pero la preposición depende de la unidad de tiempo: el AÑO y el MES van con «в» (в 2006 году, в январе, в этом месяце, в прошлом году), mientras que la SEMANA va con «на» (на этой неделе, на прошлой неделе, на будущей неделе). El rasgo más característico es la expresión del año: el número del año se pone como ORDINAL masculino en preposicional seguido de «году» — «в 2006 (две тысячи шестом) году будет чемпионат мира по футболу», «Я родился в 1985 (тысяча девятьсот восемьдесят пятом) году», «Я приехал в 2004 (две тысячи четвёртом) году», «Ломоносов родился в 1711 (тысяча семьсот одиннадцатом) году, а умер в 1765 году». Los meses se declinan igual en preposicional tras «в»: «в январе», «в сентябре», «в каком месяце». El libro resume las tres unidades en una tabla: «в этом/том году — в этом/том месяце — на этой/той неделе», «в прошлом году — в прошлом месяце — на прошлой неделе», «в будущем/следующем году — в будущем/следующем месяце — на будущей/следующей неделе». La trampa del hispanohablante es triple: (1) usar «на» con el año o el mes (calco erróneo), cuando solo la semana lleva «на»; (2) olvidar el ordinal + «году» y decir «в 1985 год» (nominativo) en vez de «в 1985 году»; (3) confundir «когда?» (П., momento) con «как долго?» (Т., duración: «целый год»), que es otro caso. La regla mnemotécnica: «в + году/месяце», «на + неделе», siempre preposicional.",
        en: "The third value of the prepositional case is time: when an action happens. The question is «когда?» and the case is always the prepositional (6), but the preposition depends on the time unit: YEAR and MONTH take «в» (в 2006 году, в январе, в этом месяце, в прошлом году), while WEEK takes «на» (на этой неделе, на прошлой неделе). The most characteristic feature is the expression of the year: the year number becomes an ORDINAL masculine in the prepositional followed by «году» — «в 2006 (две тысячи шестом) году», «Я родился в 1985 (тысяча девятьсот восемьдесят пятом) году», «Ломоносов родился в 1711 году». Months decline in the prepositional after «в»: «в январе», «в сентябре». The trap: (1) using «на» with year/month (wrong calque), when only the week takes «на»; (2) forgetting the ordinal + «году» and saying «в 1985 год»; (3) confusing «когда?» (prep., moment) with «как долго?» (instr., duration).",
      },
      why: {
        es: "El español dice «en 1985», «en enero», «esta semana», «la semana pasada»: la preposición «en» sirve para todo, y el año es un cardinal. El ruso divide ese «en» en dos preposiciones según la unidad — «в» para año y mes, «на» para semana — y, sobre todo, convierte el año en un ORDINAL: no «en el año 1985» (cardinal), sino «en el mil novecientos ochenta y cinco (año)» (ordinal). Es la misma lógica que el español culto «en el año mil novecientos ochenta y cinco», pero obligatoria.\n\nLo inevitable es la marca de caso. «год» (año) en preposicional masculino acaba en -у особая: «в году» (no «в годе»). Los meses acaba en -е: «в январе», «в сентябре». La semana, que es femenino (неделя), hace «на неделе» (-е). Y el ordinal del año concuerda en masculino preposicional: «две тысячи шестом» (2006), «тысяча девятьсот восемьдесят пятом» (1985), «тысяча семьсот одиннадцатом» (1711). La división в/на por unidad de tiempo es lexical y hay que memorizarla: año y mes con «в», semana con «на» — igual que en el lugar «в университете» vs «на улице», el ruso reparte los recipientes de tiempo (año, mes, como cajas) bajo «в» y la línea continua (semana) bajo «на».",
        en: "Spanish says «en 1985», «en enero», «esta semana»: the preposition «en» serves for everything, and the year is a cardinal. Russian splits that «en» into two prepositions by unit — «в» for year and month, «на» for week — and, above all, turns the year into an ORDINAL: not «en el año 1985» (cardinal) but «en el mil novecientos ochenta y cinco (año)» (ordinal).\n\nWhat is inevitable is the case mark. «год» in the prepositional masculine ends in -у: «в году» (not «в годе»). Months end in -е: «в январе», «в сентябре». The week, feminine (неделя), makes «на неделе» (-е). And the year's ordinal agrees in masculine prepositional: «две тысячи шестом» (2006), «тысяча девятьсот восемьдесят пятом» (1985).",
      },
      table: {
        caption: {
          es: "Предложный · время: когда? в + году/месяце, на + неделе",
          en: "Prepositional · time: когда? в + году/месяце, на + неделе",
        },
        headers: [
          { es: "unidad", en: "unit" },
          { es: "preposición", en: "preposition" },
          { es: "terminación", en: "ending" },
          { es: "ejemplo", en: "example" },
        ],
        rows: [
          { label: { es: "год (año)", en: "год (year)" }, cells: ["в + П.", "m -у (году) / ordinal -ом", "в 2006 (две тысячи шестом) году"] },
          { label: { es: "месяц (mes)", en: "месяц (month)" }, cells: ["в + П.", "m -е", "в январе; в прошлом месяце"] },
          { label: { es: "неделя (semana)", en: "неделя (week)" }, cells: ["на + П.", "f -е", "на прошлой неделе"] },
          { label: { es: "век (siglo)", en: "век (century)" }, cells: ["в + П.", "m -е", "в этом веке; в XXI веке"] },
        ],
      },
      examples: [
        { ru: "В 2006 (две тысячи шестом) году будет чемпионат мира по футболу.", es: "En 2006 habrá un campeonato mundial de fútbol.", en: "In 2006 there will be a football world championship." },
        { ru: "Я родился в 1985 (тысяча девятьсот восемьдесят пятом) году.", es: "Nací en 1985.", en: "I was born in 1985." },
        { ru: "Я приехал в Россию в 2004 (две тысячи четвёртом) году.", es: "Llegué a Rusia en 2004.", en: "I arrived in Russia in 2004." },
        { ru: "Ломоносов родился в 1711 году, а умер в 1765 году.", es: "Lomonósov nació en 1711 y murió en 1765.", en: "Lomonosov was born in 1711 and died in 1765." },
        { ru: "— В каком месяце вы родились? — В январе.", es: "— ¿En qué mes naciste? — En enero.", en: "— In which month were you born? — In January." },
        { ru: "— Когда у вас был день рождения? — На прошлой неделе.", es: "— ¿Cuándo fue tu cumpleaños? — La semana pasada.", en: "— When was your birthday? — Last week." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa con «año».", en: "Complete with 'year'." },
          ru: "Я родился в 1985 ___",
          options: ["году", "год", "года", "годе"],
          answer: "году",
          explanation: { es: "Regla: Para decir el año en que pasa algo se usa «в» más el sustantivo «год» en preposicional, que es irregular: «в 1985 году».\nAsí se ve: «Я родился в 1985 году.»", en: "Rule: To say the year when something happens, use «в» plus the noun «год» in the prepositional case, which is irregular: «в 1985 году».\nLike this: 'Я родился в 1985 году.'" },
          trap: { es: "Ojo: «Год» es nominativo y «года» genitivo; el preposicional de «год» es «году», con -у.", en: "Watch out: «Год» is nominative and «года» genitive; the prepositional of «год» is «году», with -у." },
        },
        {
          prompt: { es: "Completa con la preposición.", en: "Complete with the preposition." },
          ru: "День рождения был ___ прошлой неделе.",
          options: ["на", "в", "о", "к"],
          answer: "на",
          explanation: { es: "Regla: Con las semanas se usa «на» más preposicional: «на прошлой неделе» (la semana pasada).\nAsí se ve: «День рождения был на прошлой неделе.»", en: "Rule: With weeks, use «на» plus the prepositional case: «на прошлой неделе» (last week).\nLike this: 'День рождения был на прошлой неделе.'" },
          trap: { es: "Ojo: «В» vale para el año y el mes («в 1985 году», «в январе»); la semana lleva «на».", en: "Watch out: «В» is used for the year and the month («в 1985 году», «в январе»); the week takes «на»." },
        },
        {
          prompt: { es: "Completa el ordinal del año.", en: "Complete the ordinal of the year." },
          ru: "в 2006 (две тысячи ___) году",
          options: ["шестом", "шесть", "шестого", "шестым"],
          answer: "шестом",
          explanation: { es: "Regla: En una fecha, el número del año se dice con un ordinal masculino en preposicional: 2006 es «две тысячи шестом».\nAsí se ve: «в 2006 (две тысячи шестом) году.»", en: "Rule: In a date, the year number is said with a masculine ordinal in the prepositional case: 2006 is «две тысячи шестом».\nLike this: 'в 2006 (две тысячи шестом) году.'" },
          trap: { es: "Ojo: «Шесть» es el cardinal, para contar; el año pide el ordinal «шестой», aquí en preposicional «шестом».", en: "Watch out: «Шесть» is the cardinal, used for counting; the year takes the ordinal «шестой», here in the prepositional «шестом»." },
        },
      ],
    },

    // ---- 1.5 Местоимение «свой» в предложном падеже ----
    {
      id: "b2l1-svoj-prep",
      title: {
        es: "Местоимение «свой» en предложном падеже",
        en: "The pronoun «свой» in the prepositional case",
      },
      ruleStructured: {
        lead: {
          es: "«свой» (propio) es el posesivo reflexivo: se refiere siempre al SUJETO de la frase. En preposicional se declina: о своём (m/n), о своей (f), о своих (pl). La regla clave: en 3.ª persona свой es OBLIGATORIO para la posesión del sujeto («думать о своём здоровье»); его/её/их indicaría posesión de OTRA persona.",
          en: "«свой» (one's own) is the reflexive possessive: it always refers to the SUBJECT of the sentence. In the prepositional it declines: о своём (m/n), о своей (f), о своих (pl). The key rule: in the 3rd person свой is OBLIGATORY for the subject's possession; его/её/их would indicate someone else's possession.",
        },
        points: [
          { tag: { es: "m / n → о своём", en: "m / n → о своём" }, text: { es: "«думать о своём здоровье», «о своём новом доме», «о своём друге» (-ём).", en: "«думать о своём здоровье», «о своём новом доме» (-ём)." } },
          { tag: { es: "f → о своей", en: "f → о своей" }, text: { es: "«о своей подруге», «о своей семье», «о своей учёбе» (-ей).", en: "«о своей подруге», «о своей семье» (-ей)." } },
          { tag: { es: "pl → о своих", en: "pl → о своих" }, text: { es: "«о своих друзьях», «о своих родителях» (-их).", en: "«о своих друзьях», «о своих родителях» (-их)." } },
          { tag: { es: "regla 3.ª persona", en: "3rd person rule" }, text: { es: "«Каждый человек должен думать о своём здоровье» = el sujeto piensa en SU PROPIO salud; «Мама заботится о его и её здоровье» = de los hijos (de otros).", en: "«Каждый человек должен думать о своём здоровье» = the subject's own health; «Мама заботится о его и её здоровье» = the children's (others')." } },
          { tag: { es: "1.ª/2.ª persona", en: "1st/2nd person" }, text: { es: "En 1.ª/2.ª persona свой y мой/твой son intercambiables («я думаю о своём/моём друге»); en 3.ª persona свой es categórico.", en: "In 1st/2nd person свой and мой/твой are interchangeable; in 3rd person свой is categorical." } },
        ],
      },
      rule: {
        es: "«свой» es el posesivo reflexivo del ruso: indica que lo poseído pertenece al SUJETO gramatical de la frase, no al hablante necesariamente. En el preposicional se declina así: masculino y neutro — «о своём» (-ём: «Не забывайте о своём здоровье», «Каждый человек должен думать о своём здоровье», «он рассказал о своём новом друге»); femenino — «о своей» (-ей: «она рассказала о своей семье, о своей учёбе, о своём новом друге»); plural — «о своих» (-их: «они вспоминают о своих родителях»). La regla decisiva es la de la 3.ª persona: cuando el sujeto está en 3.ª persona (él, ella, ellos, o un sustantivo), свой es OBLIGATORIO para expresar que lo poseído es del propio sujeto — «Анна думает о своём будущем» (del futuro de Ana), «студент рассказал о своей группе» (del grupo del estudiante). Si se usa его/её/их, se entiende posesión de OTRA persona: «Мама заботится о его и её здоровье» significa que la madre cuida de la salud de sus hijos (él y ella), no de la suya propia. En 1.ª y 2.ª persona, свой y мой/твой/наш/ваш son intercambiables («я думаю о своём/моём друге»), aunque свой es más frecuente. La trampa del hispanohablante es calcar «su» por его/её siempre: «он думает о его друге» sonaría como si pensara en el amigo de un tercero; lo correcto es «он думает о своём друге» (su propio amigo).",
        en: "«свой» is the Russian reflexive possessive: it indicates that what is possessed belongs to the grammatical SUBJECT of the sentence. In the prepositional it declines: m/n — «о своём» (-ём: «Не забывайте о своём здоровье»); f — «о своей» (-ей: «она рассказала о своей семье»); pl — «о своих» (-их). The decisive rule is the 3rd person: when the subject is 3rd person, свой is OBLIGATORY to express that what is possessed is the subject's own — «Анна думает о своём будущем». If его/её/их is used, possession by ANOTHER person is understood: «Мама заботится о его и её здоровье» means the mother cares for her children's health, not her own. In 1st/2nd person, свой and мой/твой are interchangeable. The trap: calquing «su» with его/её always — «он думает о его друге» would sound as if he were thinking of someone else's friend; correct is «он думает о своём друге».",
      },
      why: {
        es: "El español resuelve el posesivo con un «su» ambiguo que no distingue de quién es: «Ana piensa en su futuro» puede ser el futuro de Ana o el de otra persona; el contexto desambigua. El ruso elimina la ambigüedad por sistema: «свой» marca lo del sujeto, «его/её/их» marca lo de un tercero. «Анна думает о своём будущем» = sin duda el futuro de Ana; «Анна думает о его будущем» = el futuro de él (de otro). Es el mismo contraste que el español «suyo propio» vs «suyo (de él)», pero obligatorio y sin ambigüedad.\n\nLo inevitable es declinar свой como un adjetivo posesivo: о моём → о своём, о моей → о своей, о моих → о своих. Es decir, свой sigue EXACTAMENTE el paradigma de мой en preposicional, con la misma terminación -ём/-ей/-их. Y la regla de la 3.ª persona — su trampa favorita — se vuelve mecánica: si el sujeto es 3.ª persona (él/ella/ellos/un sustantivo) y lo poseído es del sujeto, es свой, siempre. Por eso el Урок 1 repite «Не забывайте о своём здоровье! Каждый человек должен думать о своём здоровье!»: el libro ancla la regla en un ejemplo donde «cada persona» (3.ª persona, sujeto genérico) piensa en «su» salud propia.",
        en: "Spanish resolves the possessive with an ambiguous «su» that does not distinguish whose: «Ana piensa en su futuro» can be Ana's future or someone else's. Russian eliminates the ambiguity by system: «свой» marks the subject's, «его/её/их» marks a third party's. «Анна думает о своём будущем» = Ana's future; «Анна думает о его будущем» = his (another's) future.\n\nWhat is inevitable is declining свой like a possessive adjective: о моём → о своём, о моей → о своей, о моих → о своих. свой follows EXACTLY the paradigm of мой in the prepositional. And the 3rd person rule becomes mechanical: if the subject is 3rd person and what is possessed is the subject's, it is свой, always.",
      },
      table: {
        caption: {
          es: "«свой» en preposicional: о своём / о своей / о своих + regla 3.ª persona",
          en: "«свой» in the prepositional: о своём / о своей / о своих + 3rd person rule",
        },
        headers: [
          { es: "género/núm.", en: "gender/num." },
          { es: "свой П.", en: "свой prep." },
          { es: "ejemplo (del sujeto)", en: "example (subject's)" },
          { es: "contraste (de otro)", en: "contrast (other's)" },
        ],
        rows: [
          { label: { es: "m / n", en: "m / n" }, cells: ["о своём (-ём)", "думаю о своём здоровье", "о его здоровье (de él)"] },
          { label: { es: "f", en: "f" }, cells: ["о своей (-ей)", "рассказала о своей семье", "о её семье (de ella/otra)"] },
          { label: { es: "pl", en: "pl" }, cells: ["о своих (-их)", "вспоминаю о своих родителях", "о их родителях (de otros)"] },
        ],
      },
      examples: [
        { ru: "Не забывайте о своём здоровье!", es: "¡No olvide su (propia) salud!", en: "Don't forget about your (own) health!" },
        { ru: "Каждый человек должен думать о своём здоровье.", es: "Cada persona debe pensar en su (propia) salud.", en: "Every person must think about their (own) health." },
        { ru: "Мама заботится о его и её здоровье.", es: "La madre cuida de la salud de él y de ella (de los hijos).", en: "The mother cares for his and her health (the children's)." },
        { ru: "Студент рассказал о своей группе, о своём новом друге.", es: "El estudiante contó sobre su (propio) grupo, sobre su nuevo amigo.", en: "The student told about his (own) group, his new friend." },
        { ru: "Анна думает о своём будущем.", es: "Ana piensa en su (propio) futuro.", en: "Anna thinks about her (own) future." },
        { ru: "Они вспоминают о своих школьных годах.", es: "Recuerdan sus (propios) años de escuela.", en: "They recall their (own) school years." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa con el posesivo («su» propio).", en: "Complete with the possessive (one's own)." },
          ru: "Каждый человек должен думать о ___ здоровье.",
          options: ["своём", "его", "своего", "свой"],
          answer: "своём",
          explanation: { es: "Regla: Cuando lo poseído pertenece al sujeto de la frase, el posesivo es «свой»; «здоровье» es neutro y en preposicional es «своём»: «о своём здоровье».\nAsí se ve: «Каждый человек должен думать о своём здоровье.»", en: "Rule: When what is possessed belongs to the subject of the sentence, the possessive is «свой»; «здоровье» is neuter and in the prepositional case it is «своём»: «о своём здоровье».\nLike this: 'Каждый человек должен думать о своём здоровье.'" },
          trap: { es: "Ojo: «Его» presentaría la salud como la de otra persona, no la del sujeto «человек».", en: "Watch out: «Его» would present the health as belonging to someone else, not to the subject «человек»." },
        },
        {
          prompt: { es: "Completa con el posesivo («su» propio).", en: "Complete with the possessive (one's own)." },
          ru: "Анна рассказала о ___ семье.",
          options: ["своей", "её", "свою", "свой"],
          answer: "своей",
          explanation: { es: "Regla: Cuando lo poseído pertenece al sujeto de la frase, el posesivo es «свой»; con un sustantivo femenino en preposicional es «своей»: «о своей семье».\nAsí se ve: «Анна рассказала о своей семье.»", en: "Rule: When what is possessed belongs to the subject of the sentence, the possessive is «свой»; with a feminine noun in the prepositional case it is «своей»: «о своей семье».\nLike this: 'Анна рассказала о своей семье.'" },
          trap: { es: "Ojo: «Её» sería la familia de otra; «свою» es acusativo. Aquí manda la preposición «о», que pide preposicional.", en: "Watch out: «Её» would be someone else's family; «свою» is accusative. Here the preposition «о» is in charge and requires the prepositional case." },
        },
        {
          prompt: { es: "Completa con el posesivo («su», de su hijo).", en: "Complete with the possessive ('his', of her son)." },
          ru: "Мама заботится о ___ здоровье.",
          options: ["его", "своём", "своего", "свой"],
          answer: "его",
          explanation: { es: "Regla: Cuando lo poseído no es del sujeto sino de otra persona, se usa «его» o «её», no «свой».\nAsí se ve: «Мама заботится о его здоровье.»", en: "Rule: When what is possessed does not belong to the subject but to another person, use «его» or «её», not «свой».\nLike this: 'Мама заботится о его здоровье.'" },
          trap: { es: "Ojo: «Своём» significaría la salud de la propia madre; «его» señala la del hijo.", en: "Watch out: «Своём» would mean the health of the mother herself; «его» points to her son's." },
        },
      ],
    },

    // ---- 1.6 «который» en предложном падеже ----
    {
      id: "b2l1-kotoryj-prep",
      title: {
        es: "«который» en предложном падеже (в/на/о + котором/которой)",
        en: "«который» in the prepositional case (в/на/о + котором/которой)",
      },
      ruleStructured: {
        lead: {
          es: "«который» es el relativo que enlaza una subordinada con su antecedente. Se declina por el GÉNERO y NÚMERO del antecedente, y por el CASO que le toca por su FUNCIÓN en la subordinada. En preposicional: о/в/на + котором (m/n), которой (f), которых (pl). El Урок 1 lo introduce justo en este caso: «Вот улица, на которой я живу», «выставка, о которой я написал статью».",
          en: "«который» is the relative that links a subordinate clause to its antecedent. It declines by the GENDER and NUMBER of the antecedent, and by the CASE required by its FUNCTION in the subordinate. In the prepositional: о/в/на + котором (m/n), которой (f), которых (pl). Lesson 1 introduces it in this case: «Вот улица, на которой я живу».",
        },
        points: [
          { tag: { es: "concordancia", en: "agreement" }, text: { es: "Género/número del ANTECEDENTE: m → который, f → которая, n → которое, pl → которые.", en: "Gender/number of the ANTECEDENT: m → который, f → которая, n → которое, pl → которые." } },
          { tag: { es: "caso por función", en: "case by function" }, text: { es: "El caso lo da la FUNCIÓN en la subordinada, no el antecedente: tras в/на/о → П.: «институт, в котором учатся» (где?), «улица, на которой живу», «выставка, о которой написал».", en: "Case is given by the FUNCTION in the subordinate: after в/на/о → prep.: «институт, в котором учатся»." } },
          { tag: { es: "m / n → котором", en: "m / n → котором" }, text: { es: "«Вот Большой театр, в котором работают известные артисты», «институт, в котором учатся мои друзья» (-ом).", en: "«Вот Большой театр, в котором работают известные артисты» (-ом)." } },
          { tag: { es: "f → которой", en: "f → которой" }, text: { es: "«А вот моя школа, в которой я учился 10 лет», «улица, на которой я живу», «выставка, о которой я написал статью» (-ой).", en: "«А вот моя школа, в которой я учился 10 лет», «улица, на которой я живу» (-ой)." } },
          { tag: { es: "pl → которых", en: "pl → которых" }, text: { es: "«друзья, о которых я вспоминаю», «музеи, в которых мы были» (-их).", en: "«друзья, о которых я вспоминаю» (-их)." } },
        ],
      },
      rule: {
        es: "«который» es el pronombre relativo del ruso (equivalente al «que/el cual» del español) y se declina por dos ejes a la vez: el GÉNERO y NÚMERO del antecedente (m → который, f → которая, n → которое, pl → которые), y el CASO que le exige su FUNCIÓN dentro de la subordinada. En el preposicional, el caso lo disparan siempre las preposiciones о, в, на, y las formas son: masculino y neutro — «котором» (-ом: «Вот Большой театр, в котором работают известные артисты», «Это институт, в котором учатся мои друзья», «Мой брат работает в Малом театре, в котором мы недавно смотрели спектакль»); femenino — «которой» (-ой: «А вот моя школа, в которой я учился 10 лет», «Вот улица, на которой я живу», «В сентябре в Москве начала работать выставка, о которой я написал статью в газету»); plural — «которых» (-их: «друзья, о которых я вспоминаю»). El libro construye el mecanismo paso a paso: parte de dos frases — «Это институт. В этом институте учатся мои друзья» — y las funde en «Это институт, в котором учатся мои друзья»: el «в этом институте» se convierte en «в котором», conservando la preposición «в» y el caso preposicional, pero sustituyendo el sustantivo repetido por el relativo concordado. La trampa del hispanohablante es doble: (1) no declinar который y dejarlo en nominativo («улица, которая я живу» — la «на» y el caso desaparecen), cuando la preposición в/на/о exige preposicional; (2) concordar который con el caso del antecedente en vez de con su propia función («театр, в котором» es correcto porque который hace de lugar en la subordinada, aunque «театр» sea nominativo en la principal). La regla: género/número del antecedente, caso de la preposición en la subordinada.",
        en: "«который» is the Russian relative pronoun and declines along two axes: the GENDER and NUMBER of the antecedent, and the CASE required by its FUNCTION in the subordinate. In the prepositional, the case is always triggered by the prepositions о, в, на, and the forms are: m/n — «котором» (-ом: «Вот Большой театр, в котором работают известные артисты»); f — «которой» (-ой: «А вот моя школа, в которой я учился 10 лет», «Вот улица, на которой я живу», «выставка, о которой я написал статью»); pl — «которых» (-их). The book builds the mechanism step by step: it starts from two sentences — «Это институт. В этом институте учатся мои друзья» — and fuses them into «Это институт, в котором учатся мои друзья». The trap: (1) not declining который and leaving it in the nominative; (2) agreeing который with the case of the antecedent instead of its own function.",
      },
      why: {
        es: "El español usa «que» invariable para todo: «el teatro QUE está en Moscú», «la calle EN QUE vivo», «la exposición DE QUE hablé». Una sola palabra, y las preposiciones «en/de» se quedan sueltas delante. El ruso funde preposición y relativo en una sola pieza declinada: «театр, в котором», «улица, на которой», «выставка, о которой». La preposición vive enganchada al который, y este se pliega al caso que esa preposición exige.\n\nLo inevitable es aceptar que который es un CAMALEÓN con dos amos: el antecedente le dicta el género y el número (m/f/n/pl: который/которая/которое/которые), y la subordinada le dicta el caso (aquí, tras в/на/о, el preposicional: котором/которой/которых). Es exactamente la misma lógica que el español culto «el cual/la cual/los cuales», pero obligatoria y con caso. Por eso el Урок 1 enseña который justo después de свой y del preposicional: los tres mecanismos comparten la misma operación mental — declinar por función. Y el ejemplo-tipo «Вот улица, на которой я живу» condensa todo: antecedente femenino (улица) → которая, preposición «на» + lugar (где?) → preposicional → «на которой». Memotécnica: «на + улице» se vuelve «на + которой» cambiando solo el sustantivo por el relativo.",
        en: "Spanish uses an invariable «que» for everything: «el teatro QUE está en Moscú», «la calle EN QUE vivo», «la exposición DE QUE hablé». One word, with prepositions «en/de» left loose in front. Russian fuses preposition and relative into one declined piece: «театр, в котором», «улица, на которой», «выставка, о которой».\n\nWhat is inevitable is accepting that который is a CHAMELEON with two masters: the antecedent dictates gender and number, the subordinate dictates case. It is exactly the logic of the Spanish «el cual/la cual/los cuales», but obligatory and with case. The type-example «Вот улица, на которой я живу» condenses everything: feminine antecedent (улица) → которая, preposition «на» + place → prepositional → «на которой».",
      },
      table: {
        caption: {
          es: "«который» en preposicional: в/на/о + котором (m/n), которой (f), которых (pl)",
          en: "«который» in the prepositional: в/на/о + котором (m/n), которой (f), которых (pl)",
        },
        headers: [
          { es: "antecedente", en: "antecedent" },
          { es: "который П.", en: "который prep." },
          { es: "preposición", en: "preposition" },
          { es: "ejemplo", en: "example" },
        ],
        rows: [
          { label: { es: "m (театр)", en: "m (театр)" }, cells: ["в/на/о + котором (-ом)", "в", "Большой театр, в котором работают артисты."] },
          { label: { es: "n (здание)", en: "n (здание)" }, cells: ["в/на/о + котором (-ом)", "о", "здание, о котором я знаю."] },
          { label: { es: "f (улица)", en: "f (улица)" }, cells: ["в/на/о + которой (-ой)", "на", "улица, на которой я живу."] },
          { label: { es: "f (выставка)", en: "f (выставка)" }, cells: ["в/на/о + которой (-ой)", "о", "выставка, о которой я написал."] },
          { label: { es: "pl (друзья)", en: "pl (друзья)" }, cells: ["в/на/о + которых (-их)", "о", "друзья, о которых я вспоминаю."] },
        ],
      },
      examples: [
        { ru: "Это институт, в котором учатся мои друзья.", es: "Este es el instituto en el que estudian mis amigos.", en: "This is the institute in which my friends study." },
        { ru: "А вот моя школа, в которой я учился 10 лет.", es: "Y aquí está mi escuela, en la que estudié 10 años.", en: "And here is my school, in which I studied for 10 years." },
        { ru: "Вот Большой театр, в котором работают известные артисты.", es: "He aquí el Teatro Bolshói, en el que trabajan artistas famosos.", en: "Here is the Bolshoi Theatre, in which famous artists work." },
        { ru: "Вот улица, на которой я живу.", es: "He aquí la calle en la que vivo.", en: "Here is the street on which I live." },
        { ru: "В сентябре в Москве начала работать выставка, о которой я написал статью в газету.", es: "En septiembre se inauguró en Moscú una exposición sobre la que escribí un artículo para el periódico.", en: "In September an exhibition opened in Moscow, about which I wrote a newspaper article." },
        { ru: "Это моя подруга, которая учится вместе со мной.", es: "Esta es mi amiga, que estudia conmigo.", en: "This is my friend, who studies with me." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa con «который».", en: "Complete with 'который'." },
          ru: "Вот улица, на ___ я живу.",
          options: ["которой", "которая", "которую", "которым"],
          answer: "которой",
          explanation: { es: "Regla: «Который» toma el género de la palabra a la que se refiere y el caso que pide la preposición: «улица» es femenina y «на» va aquí con preposicional, así que «на которой».\nAsí se ve: «Вот улица, на которой я живу.»", en: "Rule: «Который» takes the gender of the word it refers to and the case required by the preposition: «улица» is feminine and «на» here goes with the prepositional case, so «на которой».\nLike this: 'Вот улица, на которой я живу.'" },
          trap: { es: "Ojo: «Которая» ignoraría la preposición «на»; «которую» sería acusativo.", en: "Watch out: «Которая» would ignore the preposition «на»; «которую» would be accusative." },
        },
        {
          prompt: { es: "Completa con «который».", en: "Complete with 'который'." },
          ru: "Это институт, в ___ учатся мои друзья.",
          options: ["котором", "который", "которому", "которым"],
          answer: "котором",
          explanation: { es: "Regla: «Который» toma el género de la palabra a la que se refiere y el caso que pide la preposición: «институт» es masculino y «в» va aquí con preposicional, así que «в котором».\nAsí se ve: «Это институт, в котором учатся мои друзья.»", en: "Rule: «Который» takes the gender of the word it refers to and the case required by the preposition: «институт» is masculine and «в» here goes with the prepositional case, so «в котором».\nLike this: 'Это институт, в котором учатся мои друзья.'" },
          trap: { es: "Ojo: «Которым» sería instrumental; detrás de «в» con sentido de lugar toca preposicional: «котором».", en: "Watch out: «Которым» would be instrumental; after «в» meaning place the prepositional case is needed: «котором»." },
        },
        {
          prompt: { es: "Completa con «который».", en: "Complete with 'который'." },
          ru: "выставка, о ___ я написал статью.",
          options: ["которой", "которая", "которую", "котором"],
          answer: "которой",
          explanation: { es: "Regla: «Который» toma el género de la palabra a la que se refiere y el caso que pide la preposición: «выставка» es femenina y «о» va con preposicional, así que «о которой».\nAsí se ve: «Выставка, о которой я написал статью, открылась в сентябре.»", en: "Rule: «Который» takes the gender of the word it refers to and the case required by the preposition: «выставка» is feminine and «о» goes with the prepositional case, so «о которой».\nLike this: 'Выставка, о которой я написал статью, открылась в сентябре.'" },
          trap: { es: "Ojo: «Котором» sería masculino; «выставка» es femenino, así que hace falta «которой».", en: "Watch out: «Котором» would be masculine; «выставка» is feminine, so «которой» is needed." },
        },
      ],
    },
  ],

  // ---------- 2. FÓRMULAS (Речевые образцы del урока) ----------
  formulas: [
    {
      id: "b2l1-f1",
      title: { es: "«мечтать / думать / рассказывать о + П.» (objeto de pensamiento)", en: "«мечтать / думать / рассказывать о + prep.» (object of thought)" },
      patternRu: "{глагол мысли/речи} + о/об + {ком? чём? предложный}",
      pattern: {
        es: "{verbo de pensamiento/discurso} + sobre + {alguien/algo en preposicional con «о/об»}",
        en: "{verb of thought/speech} + about + {someone/something in prepositional with «о/об»}",
      },
      slots: [
        { es: "verbo (мечтаю, думаю, рассказываю, помню, пишу)", en: "verb (мечтаю, думаю, рассказываю, помню)" },
        { es: "о / об (ante vocal)", en: "о / об (before a vowel)" },
        { es: "sustantivo + adjetivo en П. (-е; adj m -ом/-ем, f -ой/-ей)", en: "noun + adjective in prep. (-е; adj m -ом/-ем, f -ой/-ей)" },
      ],
      examples: [
        { ru: "Иван мечтает об интересном путешествии.", es: "Iván sueña con un viaje interesante.", en: "Ivan dreams of an interesting trip." },
        { ru: "Он мечтает о солнечной погоде, о тёплом море.", es: "Sueña con un tiempo soleado, con el mar cálido.", en: "He dreams of sunny weather, of the warm sea." },
        { ru: "Я помню о нашей первой встрече.", es: "Recuerdo nuestro primer encuentro.", en: "I remember our first meeting." },
      ],
    },
    {
      id: "b2l1-f2",
      title: { es: "«где? в/на + П.» (lugar)", en: "«где? в/на + prep.» (place)" },
      patternRu: "где? + в / на + {каком? какой? предложный}",
      pattern: {
        es: "¿dónde? + en + {sustantivo en preposicional (в edificio / на calle-evento)}",
        en: "where? + in/on + {noun in prepositional (в building / на street-event)}",
      },
      slots: [
        { es: "в (edificio/ciudad/institución) o на (calle/superficie/evento)", en: "в (building/city) or на (street/surface/event)" },
        { es: "sustantivo + adjetivo en П. (-е; adj m -ом/-ем, f -ой/-ей)", en: "noun + adjective in prep. (-е; adj m -ом/-ем, f -ой/-ей)" },
      ],
      examples: [
        { ru: "Виктор учится в Московском университете.", es: "Víktor estudia en la Universidad de Moscú.", en: "Victor studies at Moscow University." },
        { ru: "Я живу на Пушкинской улице, на втором этаже.", es: "Vivo en la calle Pushkin, en el segundo piso.", en: "I live on Pushkin Street, on the second floor." },
        { ru: "Клара была в доме-музее художника Васнецова.", es: "Clara estuvo en la casa-museo del pintor Vasnetsov.", en: "Clara was at the painter Vasnetsov's house-museum." },
      ],
    },
    {
      id: "b2l1-f3",
      title: { es: "«когда? в + году / на + неделе» (tiempo)", en: "«когда? в + году / на + неделе» (time)" },
      patternRu: "когда? + в + { ordinal году / месяце} | на + { неделе предложный}",
      pattern: {
        es: "¿cuándo? + en + {año (ordinal + «году») / mes} con «в»; semana con «на»",
        en: "when? + in + {year (ordinal + «году») / month} with «в»; week with «на»",
      },
      slots: [
        { es: "в (año, mes, siglo) o на (semana)", en: "в (year, month, century) or на (week)" },
        { es: "año → ordinal m П. + «году»; mes → -е; semana → -е", en: "year → ordinal m prep. + «году»; month → -е; week → -е" },
      ],
      examples: [
        { ru: "Я родился в 1985 (тысяча девятьсот восемьдесят пятом) году.", es: "Nací en 1985.", en: "I was born in 1985." },
        { ru: "В 2006 (две тысячи шестом) году будет чемпионат мира.", es: "En 2006 habrá un campeonato mundial.", en: "In 2006 there will be a world championship." },
        { ru: "День рождения был на прошлой неделе, в сентябре.", es: "El cumpleaños fue la semana pasada, en septiembre.", en: "The birthday was last week, in September." },
      ],
    },
    {
      id: "b2l1-f4",
      title: { es: "«улица, на которой я живу» (relativa con который en П.)", en: "«улица, на которой я живу» (relative with который in prep.)" },
      patternRu: "{ antecedente } + { в/на/о } + { котором / которой / которых предложный } + { subordinada }",
      pattern: {
        es: "{antecedente} + {en/sobre} + {el cual/la cual en preposicional} + {subordinada}",
        en: "{antecedent} + {in/on/about} + {which in prepositional} + {subordinate}",
      },
      slots: [
        { es: "antecedente (género/número: m/n → который, f → которая, pl → которые)", en: "antecedent (gender/number: m/n → который, f → которая, pl → которые)" },
        { es: "preposición de la subordinada (в lugar, на calle/semana, о objeto)", en: "preposition of the subordinate (в place, на street/week, о object)" },
        { es: "который en П.: котором (m/n), которой (f), которых (pl)", en: "который in prep.: котором (m/n), которой (f), которых (pl)" },
      ],
      examples: [
        { ru: "Вот улица, на которой я живу.", es: "He aquí la calle en la que vivo.", en: "Here is the street on which I live." },
        { ru: "Это институт, в котором учатся мои друзья.", es: "Este es el instituto en el que estudian mis amigos.", en: "This is the institute in which my friends study." },
        { ru: "Выставка, о которой я написал статью, открылась в сентябре.", es: "La exposición sobre la que escribí un artículo se inauguró en septiembre.", en: "The exhibition about which I wrote an article opened in September." },
      ],
    },
  ],

  // ---------- 3. SÍNTESIS ----------
  synthesis: {
    title: {
      es: "Síntesis del Урок 1: предложный падеж (3 valores) + свой + который + declinación",
      en: "Lesson 1 synthesis: prepositional (3 values) + свой + который + declension",
    },
    paragraphs: [
      {
        es: "El Урок 1 del nivel básico ensambla cuatro mecanismos en una sola frase: (1) el sistema de los 6 падежей (casos) con sus preguntas, (2) los TRES valores del предложный падеж — объект мысли/речи (о ком? о чём?), место (где? в/на), время (когда? в году/на неделе) —, (3) местоимение «свой» declinado en preposicional con su regla reflexiva en 3.ª persona, y (4) la subordinada con «который» declinado en preposicional. La dificultad no está en cada pieza por separado, sino en combinarlas: una frase del tipo «Я живу на Пушкинской улице, о которой так часто писал Пушкин, и каждый день думаю о своём новом друге, который учится вместе со мной» encadena lugar prep (на улице), который f prep (о которой), objeto prep (о друге), свой prep m (о своём). El algoritmo siguiente decide la preposición, el caso y el relativo; la fórmula coloreada muestra cómo encaja cada pieza.",
        en: "Lesson 1 of the basic level assembles four mechanisms in one sentence: (1) the system of the 6 cases, (2) the THREE values of the prepositional case — object of thought/speech, place, time —, (3) «свой» declined in the prepositional with its reflexive 3rd person rule, and (4) the subordinate with «который» in the prepositional. The difficulty is combining them: a sentence like «Я живу на Пушкинской улице, о которой так часто писал Пушкин, и каждый день думаю о своём новом друге» chains place prep, который f prep, object prep, свой prep m.",
      },
      {
        es: "La idea-clave del урок es que el предложный падеж es el caso-de-la-preposición: nunca viaja solo, siempre lleva о/об, в o на delante. Esos tres paquetes — о+П. (pensamiento/discurso), в/на+П. (lugar), в+году/на+неделе (tiempo) — cubren tres trabajos que el español reparte entre «sobre/de», «en» y «en». El hispanohablante debe memorizar las preguntas rusas: о ком? о чём? (objeto), где? (lugar), когда? (tiempo), y la oposición rentable где?(П.) vs куда?(В.) — la misma preposición «в», dos casos. Y свой en 3.ª persona es categórico: «о своём» = del sujeto, «о его» = de otro. Dominar este урок significa producir de una pieza frases como «Анна родилась в 1985 году в Москве, на улице, на которой сейчас живёт её друг, и часто вспоминает о своих детских годах».",
        en: "The key idea of the lesson is that the prepositional case is the case-of-the-preposition: it never travels alone. Those three packages — о+prep. (thought/speech), в/на+prep. (place), в+году/на+неделе (time) — cover three jobs. The Spanish speaker must memorize the Russian questions: о ком? о чём?, где?, когда?, and the profitable opposition где?(prep.) vs куда?(acc.). And свой in the 3rd person is categorical: «о своём» = of the subject, «о его» = of another.",
      },
    ],
    algorithm: {
      title: { es: "Algoritmo: ¿qué preposición, qué caso, qué relativo pide la frase del Урок 1?", en: "Algorithm: which preposition, which case, which relative does the Lesson 1 sentence take?" },
      intro: {
        es: "Sigue los 5 pasos para construir cualquier frase del урок: предложный (3 valores) + свой + который + declinación.",
        en: "Follow the 5 steps to build any sentence of the lesson: prepositional (3 values) + свой + который + declension.",
      },
      steps: [
        {
          id: "a1", num: 1,
          question: { es: "¿Qué valor del предложный necesito?", en: "Which value of the prepositional do I need?" },
          guidance: { es: "Identifica la pregunta: о ком?/о чём? (objeto) → о/об + П.; где? (lugar) → в/на + П.; когда? (tiempo) → в + году/месяце o на + неделе.", en: "Identify the question: о ком?/о чём? (object) → о/об + prep.; где? (place) → в/на + prep.; когда? (time) → в + году/месяце or на + неделе." },
          branches: [
            { id: "a1b1", label: { es: "objeto (о ком? о чём?)", en: "object (о ком? о чём?)" }, leadsTo: { es: "→ fórmula f1: о/об + П.", en: "→ formula f1: о/об + prep." } },
            { id: "a1b2", label: { es: "lugar (где?)", en: "place (где?)" }, leadsTo: { es: "→ fórmula f2: в/на + П. (ojo: куда? → В.)", en: "→ formula f2: в/на + prep. (mind: куда? → acc.)" } },
            { id: "a1b3", label: { es: "tiempo (когда?)", en: "time (когда?)" }, leadsTo: { es: "→ fórmula f3: в + году/месяце, на + неделе", en: "→ formula f3: в + году/месяце, на + неделе" } },
          ],
          validation: { es: "✓ Si es где? → П.(6); si es куда? → В.(4). La preposición «в» sola no basta: decide el caso la pregunta.", en: "✓ If где? → prep.(6); if куда? → acc.(4). The preposition «в» alone is not enough: the question decides the case." },
        },
        {
          id: "a2", num: 2,
          question: { es: "¿Qué terminación lleva el sustantivo/adjetivo en П.?", en: "What ending does the noun/adjective take in the prep.?" },
          guidance: { es: "m/n → sustantivo -е, adjetivo -ом/-ем (о друге, в новом доме, в 2006 году); f → sustantivo -е, adjetivo -ой/-ей (о подруге, на Пушкинской улице, на прошлой неделе). Ojo: год → «году» (irregular).", en: "m/n → noun -е, adj -ом/-ем; f → noun -е, adj -ой/-ей. Mind: год → «году»." },
          validation: { es: "✓ La terminación del adjetivo delata el género; la -е del sustantivo delata el caso.", en: "✓ The adjective ending betrays the gender; the noun's -е betrays the case." },
        },
        {
          id: "a3", num: 3,
          question: { es: "¿Hay un posesivo? ¿Es свой o мой/его?", en: "Is there a possessive? Is it свой or мой/его?" },
          guidance: { es: "si es del SUJETO y la frase está en 3.ª persona → свой П. (о своём m/n, о своей f, о своих pl); si es de un tercero → его/её/их. En 1.ª/2.ª persona свой y мой/твой son intercambiables.", en: "if it is the SUBJECT's and the clause is 3rd person → свой prep.; if it is a third party's → его/её/их." },
          branches: [
            { id: "a3b1", label: { es: "del sujeto (3.ª persona)", en: "subject's (3rd person)" }, leadsTo: { es: "→ свой П.: о своём / о своей / о своих", en: "→ свой prep.: о своём / о своей / о своих" } },
            { id: "a3b2", label: { es: "de un tercero", en: "a third party's" }, leadsTo: { es: "→ его / её / их (no declinan)", en: "→ его / её / их (indeclinable)" } },
          ],
          validation: { es: "✓ «Анна думает о своём будущем» (de Ana); «о его будущем» (de él).", en: "✓ «Анна думает о своём будущем»; «о его будущем»." },
        },
        {
          id: "a4", num: 4,
          question: { es: "¿Hay una relativa con который?", en: "Is there a relative with который?" },
          guidance: { es: "Género/número del antecedente (m→который, f→которая, n→которое, pl→которые); caso por la FUNCIÓN en la subordinada: tras в/на/о → П. (котором m/n, которой f, которых pl).", en: "Gender/number of the antecedent; case by FUNCTION in the subordinate: after в/на/о → prep. (котором m/n, которой f, которых pl)." },
          branches: [
            { id: "a4b1", label: { es: "lugar (в/на + котором/которой)", en: "place (в/на + котором/которой)" }, leadsTo: { es: "→ «улица, на которой я живу»", en: "→ «улица, на которой я живу»" } },
            { id: "a4b2", label: { es: "objeto (о + котором/которой)", en: "object (о + котором/которой)" }, leadsTo: { es: "→ «выставка, о которой я написал»", en: "→ «выставка, о которой я написал»" } },
          ],
          validation: { es: "✓ El caso lo da la preposición de la subordinada, no el antecedente.", en: "✓ The case is given by the subordinate's preposition, not the antecedent." },
        },
        {
          id: "a5", num: 5,
          question: { es: "¿Encadeno todo en una frase?", en: "Do I chain everything in one sentence?" },
          guidance: { es: "Combina: lugar П. + который П. + objeto П. + свой П. + tiempo П. Ej.: «Я живу на Пушкинской улице, о которой писал Пушкин, и думаю о своём новом друге, с которым учился в 2005 году».", en: "Combine: place prep. + который prep. + object prep. + свой prep. + time prep." },
          validation: { es: "✓ Cada pieza en П.(6) excepto el antecedente (И.) y el verbo.", en: "✓ Every piece in prep.(6) except the antecedent (nom.) and the verb." },
        },
      ],
    },
    buildChains: [
      {
        id: "bc1",
        title: { es: "Básico: объект мысли — «мечтать о + П.»", en: "Basic: object of thought — «мечтать о + prep.»" },
        level: "basic",
        steps: [
          { ru: "Иван", es: "Iván", en: "Ivan" },
          { ru: "мечтает", es: "sueña", en: "dreams" },
          { ru: "об интересном путешествии", es: "con un viaje interesante (П. m)", en: "of an interesting trip (prep. m)" },
          { ru: "Иван мечтает об интересном путешествии.", es: "Iván sueña con un viaje interesante.", en: "Ivan dreams of an interesting trip." },
        ],
        coloredExample: [
          { role: "noun", ru: "Иван", gloss: { es: "Iván", en: "Ivan" } },
          { role: "verb", ru: "мечтает", gloss: { es: "sueña", en: "dreams" } },
          { role: "prep", ru: "об", gloss: { es: "con/sobre (ante vocal)", en: "about (before vowel)" } },
          { role: "adj", ru: "интересном", gloss: { es: "interesante (П. m -ом)", en: "interesting (prep. m -ом)" } },
          { role: "noun", ru: "путешествии", gloss: { es: "viaje (П. m -е)", en: "trip (prep. m -е)" } },
        ],
        coloredExampleGloss: { es: "Iván sueña con un viaje interesante.", en: "Ivan dreams of an interesting trip." },
      },
      {
        id: "bc2",
        title: { es: "Medio: место + который — «где? в/на + П.» con relativa", en: "Medium: place + который — «где? в/на + prep.» with relative" },
        level: "medium",
        steps: [
          { ru: "Я", es: "yo", en: "I" },
          { ru: "живу", es: "vivo", en: "live" },
          { ru: "на Пушкинской улице,", es: "en la calle Pushkin (П. f -ой/-е),", en: "on Pushkin Street (prep. f)," },
          { ru: "на которой жил Пушкин.", es: "en la que vivió Pushkin (который f П.).", en: "on which Pushkin lived (который f prep.)." },
          { ru: "Я живу на Пушкинской улице, на которой жил Пушкин.", es: "Vivo en la calle Pushkin, en la que vivió Pushkin.", en: "I live on Pushkin Street, on which Pushkin lived." },
        ],
        coloredExample: [
          { role: "pron", ru: "Я", gloss: { es: "yo", en: "I" } },
          { role: "verb", ru: "живу", gloss: { es: "vivo", en: "live" } },
          { role: "prep", ru: "на", gloss: { es: "en (calle)", en: "on (street)" } },
          { role: "adj", ru: "Пушкинской", gloss: { es: "Pushkin (П. f -ой)", en: "Pushkin (prep. f -ой)" } },
          { role: "noun", ru: "улице", gloss: { es: "calle (П. f -е)", en: "street (prep. f -е)" } },
          { role: "pron", ru: "на которой", gloss: { es: "en la que (f П.)", en: "on which (f prep.)" } },
          { role: "verb", ru: "жил", gloss: { es: "vivía (m)", en: "lived (m)" } },
          { role: "noun", ru: "Пушкин", gloss: { es: "Pushkin", en: "Pushkin" } },
        ],
        coloredExampleGloss: { es: "Vivo en la calle Pushkin, en la que vivió Pushkin.", en: "I live on Pushkin Street, on which Pushkin lived." },
      },
      {
        id: "bc3",
        title: { es: "Avanzado: lugar П. + который П. + объект П. + свой П. + время П.", en: "Advanced: place prep. + который prep. + object prep. + свой prep. + time prep." },
        level: "advanced",
        steps: [
          { ru: "Я живу на Пушкинской улице,", es: "vivo en la calle Pushkin (П. f),", en: "I live on Pushkin Street (prep. f)," },
          { ru: "о которой часто писал Пушкин,", es: "sobre la que Pushkin escribió a menudo (который f П.),", en: "about which Pushkin often wrote (который f prep.)," },
          { ru: "и каждый день думаю", es: "y cada día pienso", en: "and every day I think" },
          { ru: "о своём новом друге,", es: "en mi nuevo amigo (свой П. m + adj -ом/-е),", en: "about my new friend (свой prep. m)," },
          { ru: "который учится вместе со мной.", es: "que estudia conmigo (который nom, sujeto).", en: "who studies with me (который nom, subject)." },
          { ru: "Я живу на Пушкинской улице, о которой часто писал Пушкин, и каждый день думаю о своём новом друге, который учится вместе со мной.", es: "Vivo en la calle Pushkin, sobre la que Pushkin escribió a menudo, y cada día pienso en mi nuevo amigo, que estudia conmigo.", en: "I live on Pushkin Street, about which Pushkin often wrote, and every day I think about my new friend, who studies with me." },
        ],
        coloredExample: [
          { role: "pron", ru: "Я", gloss: { es: "yo", en: "I" } },
          { role: "verb", ru: "живу", gloss: { es: "vivo", en: "live" } },
          { role: "prep", ru: "на Пушкинской улице", gloss: { es: "en la calle Pushkin (П. f)", en: "on Pushkin Street (prep. f)" } },
          { role: "pron", ru: "о которой", gloss: { es: "sobre la que (f П.)", en: "about which (f prep.)" } },
          { role: "verb", ru: "писал", gloss: { es: "escribía (m)", en: "wrote (m)" } },
          { role: "noun", ru: "Пушкин", gloss: { es: "Pushkin", en: "Pushkin" } },
          { role: "connector", ru: "и", gloss: { es: "y", en: "and" } },
          { role: "verb", ru: "думаю", gloss: { es: "pienso", en: "think" } },
          { role: "prep", ru: "о", gloss: { es: "en/sobre", en: "about" } },
          { role: "pron", ru: "своём", gloss: { es: "mi (propio, П. m)", en: "my (own, prep. m)" } },
          { role: "adj", ru: "новом", gloss: { es: "nuevo (П. m -ом)", en: "new (prep. m)" } },
          { role: "noun", ru: "друге", gloss: { es: "amigo (П. m -е)", en: "friend (prep. m)" } },
          { role: "pron", ru: "который", gloss: { es: "que (m nom, sujeto)", en: "who (m nom, subject)" } },
          { role: "verb", ru: "учится", gloss: { es: "estudia", en: "studies" } },
        ],
        coloredExampleGloss: { es: "Vivo en la calle Pushkin, sobre la que Pushkin escribió a menudo, y cada día pienso en mi nuevo amigo, que estudia conmigo.", en: "I live on Pushkin Street, about which Pushkin often wrote, and every day I think about my new friend, who studies with me." },
      },
    ],
  },

  // ---------- 4. EJERCICIOS (bloques temáticos mixtos) ----------
  exercises: {
    themes: [
      {
        id: "ex-prep-object",
        title: { es: "Предложный · объект: о/об + П. (о ком? о чём?)", en: "Prepositional · object: о/об + prep. (о ком? о чём?)" },
        desc: { es: "Verbo de pensamiento/discurso + о/об + П.; terminaciones -е.", en: "Verb of thought/speech + о/об + prep.; -е endings." },
        items: [
          {
            kind: "choice", id: "ex-obj-c1",
            context: { es: "Iván sueña con un viaje interesante", en: "Ivan dreams of an interesting trip" },
            sentenceRu: "Иван мечтает об ___ путешествии.",
            sentence: { es: "Iván sueña con un ___ viaje.", en: "Ivan dreams of an ___ trip." },
            options: ["интересном", "интересный", "интересного", "интересным"],
            answer: "интересном",
            explanation: { es: "Regla: Tras «об», el adjetivo «интересный» concuerda con «путешествие» (neutro) y va en preposicional en -ом: «об интересном путешествии».\nAsí se ve: «Иван мечтает об интересном путешествии.»", en: "Rule: After «об», the adjective «интересный» agrees with «путешествие» (neuter) and is in the prepositional case ending in -ом: «об интересном путешествии».\nLike this: 'Иван мечтает об интересном путешествии.'" },
          },
          {
            kind: "fill", id: "ex-obj-f1",
            ruTemplate: "Я помню ___ нашей первой встрече.",
            answer: "о",
            hint: { es: "Regla: «Помнить» (recordar) rige «о» más preposicional, y delante de consonante la preposición se queda en «о».\nAsí se ve: «Я помню о нашей первой встрече.»", en: "Rule: «Помнить» (to remember) governs «о» plus the prepositional case, and before a consonant the preposition stays «о».\nLike this: 'Я помню о нашей первой встрече.'" },
            options: ["о", "об", "в", "на"],
          },
          {
            kind: "choice", id: "ex-obj-c2",
            context: { es: "Turgénev escribió sobre el gran amor", en: "Turgenev wrote about great love" },
            sentenceRu: "Тургенев писал о большой ___.",
            sentence: { es: "Turgénev escribió sobre el gran ___.", en: "Turgenev wrote about great ___." },
            options: ["любви", "любовь", "любова", "любовью"],
            answer: "любви",
            explanation: { es: "Regla: Tras «о», el sustantivo femenino «любовь» va en preposicional; es uno de los pocos terminados en -ь que hacen -и en vez de -е: «о любви».\nAsí se ve: «Тургенев писал о большой любви.»", en: "Rule: After «о», the feminine noun «любовь» is in the prepositional case; it is one of the few nouns ending in -ь that take -и instead of -е: «о любви».\nLike this: 'Тургенев писал о большой любви.'" },
          },
          {
            kind: "error", id: "ex-obj-e1",
            sentenceRu: "Он мечтает в тёплом море.",
            errorWord: "в",
            fixWord: "о",
            explanation: { es: "Regla: «Мечтать» rige «о» más preposicional; «в» sería para lugar o dirección, y aquí se habla de aquello con que se sueña.\nAsí se ve: «Он мечтает о тёплом море.»", en: "Rule: «Мечтать» governs «о» plus the prepositional case; «в» would be for place or direction, and here the sentence is about what is dreamed of.\nLike this: 'Он мечтает о тёплом море.'" },
          },
          {
            kind: "translate", id: "ex-obj-t1",
            es: "Recuerdo nuestro primer encuentro.",
            answer: "Я помню о нашей первой встрече.",
            accept: ["я помню о нашей первой встрече", "я помню о нашей первой встрече."],
            hint: { es: "Regla: «Помнить» (recordar) rige «о» más preposicional: «о встрече», y el adjetivo femenino acaba en -ой: «о нашей первой встрече».\nAsí se ve: «Я помню о нашей первой встрече.»", en: "Rule: «Помнить» (to remember) governs «о» plus the prepositional case: «о встрече», and the feminine adjective ends in -ой: «о нашей первой встрече».\nLike this: 'Я помню о нашей первой встрече.'" },
            en: "I remember our first meeting.",
          },
          {
            kind: "order", id: "ex-obj-o1",
            words: ["Иван", "мечтает", "об", "интересном", "путешествии"],
            sentence: { es: "Iván sueña con un viaje interesante.", en: "Ivan dreams of an interesting trip." },
          },
        ],
      },
      {
        id: "ex-prep-place",
        title: { es: "Предложный · место: где? в/на + П. (vs куда? В.)", en: "Prepositional · place: где? в/на + prep. (vs куда? acc.)" },
        desc: { es: "где? → П.(6) (-е); куда? → В.(4). в = edificio/ciudad; на = calle/superficie/evento.", en: "где? → prep.(6); куда? → acc.(4). в = building/city; на = street/surface/event." },
        items: [
          {
            kind: "choice", id: "ex-pl-c1",
            context: { es: "Víktor estudia en la Universidad de Moscú", en: "Victor studies at Moscow University" },
            sentenceRu: "Виктор учится в Московском ___.",
            sentence: { es: "Víktor estudia en la ___ de Moscú.", en: "Victor studies at the Moscow ___." },
            options: ["университете", "университет", "университета", "университету"],
            answer: "университете",
            explanation: { es: "Regla: Para decir dónde («где?»), «в» va con preposicional; el sustantivo masculino «университет» acaba en -е: «в университете».\nAsí se ve: «Виктор учится в Московском университете.»", en: "Rule: To say where («где?»), «в» goes with the prepositional case; the masculine noun «университет» ends in -е: «в университете».\nLike this: 'Виктор учится в Московском университете.'" },
          },
          {
            kind: "fill", id: "ex-pl-f1",
            ruTemplate: "Я живу ___ Пушкинской улице.",
            answer: "на",
            hint: { es: "Regla: Con nombres de calle se dice «на» más preposicional: «на Пушкинской улице».\nAsí se ve: «Я живу на Пушкинской улице.»", en: "Rule: With street names, use «на» plus the prepositional case: «на Пушкинской улице».\nLike this: 'Я живу на Пушкинской улице.'" },
            options: ["на", "в", "о", "к"],
          },
          {
            kind: "choice", id: "ex-pl-c2",
            context: { es: "Voy a Moscú", en: "I am going to Moscow" },
            sentenceRu: "Я еду в ___.",
            sentence: { es: "Voy a ___.", en: "I am going to ___." },
            options: ["Москву", "Москве", "Москва", "Москвой"],
            answer: "Москву",
            explanation: { es: "Regla: Para decir dónde («где?»), «в» lleva preposicional («в Москве»); para decir adónde («куда?»), lleva acusativo («в Москву»).\nAsí se ve: «Я еду в Москву.»", en: "Rule: To say where («где?»), «в» takes the prepositional case («в Москве»); to say where to («куда?»), it takes the accusative case («в Москву»).\nLike this: 'Я еду в Москву.'" },
          },
          {
            kind: "error", id: "ex-pl-e1",
            sentenceRu: "Я живу в Москве, а завтра еду в Москве.",
            errorWord: "еду в Москве",
            fixWord: "еду в Москву",
            explanation: { es: "Regla: Con «живу» se dice dónde se está y «в» lleva preposicional («в Москве»); con «еду» se dice adónde se va y «в» lleva acusativo («в Москву»).\nAsí se ve: «Я живу в Москве, а завтра еду в Москву.»", en: "Rule: With «живу» you say where you are and «в» takes the prepositional case («в Москве»); with «еду» you say where you are going and «в» takes the accusative case («в Москву»).\nLike this: 'Я живу в Москве, а завтра еду в Москву.'" },
          },
          {
            kind: "translate", id: "ex-pl-t1",
            es: "Vivo en la calle Pushkin, en el segundo piso.",
            answer: "Я живу на Пушкинской улице, на втором этаже.",
            accept: ["я живу на пушкинской улице, на втором этаже", "я живу на пушкинской улице, на втором этаже."],
            hint: { es: "Regla: Con «жить» (vivir) se dice dónde, así que el lugar va en preposicional: la calle con «на» («на улице») y el piso también con «на» («на этаже»).\nAsí se ve: «Я живу на Пушкинской улице, на втором этаже.»", en: "Rule: With «жить» (to live) you say where, so the place is in the prepositional case: a street with «на» («на улице») and a floor also with «на» («на этаже»).\nLike this: 'Я живу на Пушкинской улице, на втором этаже.'" },
            en: "I live on Pushkin Street, on the second floor.",
          },
        ],
      },
      {
        id: "ex-prep-time",
        title: { es: "Предложный · время: когда? в + году/месяце, на + неделе", en: "Prepositional · time: когда? в + году/месяце, на + неделе" },
        desc: { es: "Año → ordinal m П. + «году»; mes → в + -е; semana → на + -е.", en: "Year → ordinal m prep. + «году»; month → в + -е; week → на + -е." },
        items: [
          {
            kind: "choice", id: "ex-ti-c1",
            context: { es: "Nací en 1985.", en: "I was born in 1985." },
            sentenceRu: "Я родился в 1985 ___.",
            sentence: { es: "Nací en 1985 ___.", en: "I was born in 1985 ___." },
            options: ["году", "год", "года", "годе"],
            answer: "году",
            explanation: { es: "Regla: Para decir el año en que pasa algo se usa «в» más el sustantivo «год» en preposicional, que es irregular: «в 1985 году».\nAsí se ve: «Я родился в 1985 году.»", en: "Rule: To say the year when something happens, use «в» plus the noun «год» in the prepositional case, which is irregular: «в 1985 году».\nLike this: 'Я родился в 1985 году.'" },
          },
          {
            kind: "fill", id: "ex-ti-f1",
            ruTemplate: "День рождения был ___ прошлой неделе.",
            answer: "на",
            hint: { es: "Regla: Con las semanas se usa «на» más preposicional: «на прошлой неделе» (la semana pasada).\nAsí se ve: «День рождения был на прошлой неделе.»", en: "Rule: With weeks, use «на» plus the prepositional case: «на прошлой неделе» (last week).\nLike this: 'День рождения был на прошлой неделе.'" },
            options: ["на", "в", "о", "к"],
          },
          {
            kind: "choice", id: "ex-ti-c2",
            context: { es: "En 2006", en: "In 2006" },
            sentenceRu: "В 2006 (две тысячи ___) году будет чемпионат мира.",
            sentence: { es: "En 2006 habrá un campeonato mundial.", en: "In 2006 there will be a championship." },
            options: ["шестом", "шесть", "шестого", "шестым"],
            answer: "шестом",
            explanation: { es: "Regla: En una fecha, el número del año se dice con un ordinal masculino en preposicional: 2006 es «две тысячи шестом».\nAsí se ve: «В 2006 (две тысячи шестом) году будет чемпионат мира.»", en: "Rule: In a date, the year number is said with a masculine ordinal in the prepositional case: 2006 is «две тысячи шестом».\nLike this: 'В 2006 (две тысячи шестом) году будет чемпионат мира.'" },
          },
          {
            kind: "error", id: "ex-ti-e1",
            sentenceRu: "Я родился в 1985 год.",
            errorWord: "в 1985 год",
            fixWord: "в 1985 году",
            explanation: { es: "Regla: Para decir el año en que pasa algo se usa «в» más el sustantivo «год» en preposicional, que es irregular: «в 1985 году».\nAsí se ve: «Я родился в 1985 году.»", en: "Rule: To say the year when something happens, use «в» plus the noun «год» in the prepositional case, which is irregular: «в 1985 году».\nLike this: 'Я родился в 1985 году.'" },
          },
          {
            kind: "translate", id: "ex-ti-t1",
            es: "Nací en enero de 1985.",
            answer: "Я родился в январе 1985 года.",
            accept: ["я родился в январе 1985 года", "я родился в январе 1985 года."],
            hint: { es: "Regla: El mes va en preposicional («в январе») y el año que va detrás se pone en genitivo: «1985 года».\nAsí se ve: «Я родился в январе 1985 года.»", en: "Rule: The month is in the prepositional case («в январе») and the year after it goes in the genitive case: «1985 года».\nLike this: 'Я родился в январе 1985 года.'" },
            en: "I was born in January 1985.",
          },
        ],
      },
      {
        id: "ex-svoj",
        title: { es: "«свой» en preposicional: regla reflexiva (3.ª persona)", en: "«свой» in the prepositional: reflexive rule (3rd person)" },
        desc: { es: "о своём m/n, о своей f, о своих pl; en 3.ª persona obligatorio para «del sujeto».", en: "о своём m/n, о своей f, о своих pl; obligatory in the 3rd person for 'of the subject'." },
        items: [
          {
            kind: "choice", id: "ex-sv-c1",
            context: { es: "Cada persona piensa en su (propia) salud", en: "Every person thinks about their (own) health" },
            sentenceRu: "Каждый человек должен думать о ___ здоровье.",
            sentence: { es: "Cada persona debe pensar en su ___ salud.", en: "Every person must think about their ___ health." },
            options: ["своём", "его", "своего", "свой"],
            answer: "своём",
            explanation: { es: "Regla: Cuando lo poseído pertenece al sujeto de la frase, el posesivo es «свой»; «здоровье» es neutro y en preposicional es «своём»: «о своём здоровье».\nAsí se ve: «Каждый человек должен думать о своём здоровье.»", en: "Rule: When what is possessed belongs to the subject of the sentence, the possessive is «свой»; «здоровье» is neuter and in the prepositional case it is «своём»: «о своём здоровье».\nLike this: 'Каждый человек должен думать о своём здоровье.'" },
          },
          {
            kind: "fill", id: "ex-sv-f1",
            ruTemplate: "Анна рассказала о ___ семье. (su PROPIA familia)",
            answer: "своей",
            hint: { es: "Regla: Cuando lo poseído pertenece al sujeto de la frase, el posesivo es «свой»; con un sustantivo femenino en preposicional es «своей»: «о своей семье».\nAsí se ve: «Анна рассказала о своей семье.»", en: "Rule: When what is possessed belongs to the subject of the sentence, the possessive is «свой»; with a feminine noun in the prepositional case it is «своей»: «о своей семье».\nLike this: 'Анна рассказала о своей семье.'" },
            options: ["своей", "её", "свою", "свой"],
          },
          {
            kind: "choice", id: "ex-sv-c2",
            context: { es: "La madre cuida de la salud de él (de su hijo, no de ella).", en: "The mother cares for his health (her son's, not hers)." },
            sentenceRu: "Мама заботится о ___ здоровье.",
            sentence: { es: "La madre cuida de la ___ salud.", en: "The mother cares for the ___ health." },
            options: ["его", "своём", "своего", "свой"],
            answer: "его",
            explanation: { es: "Regla: Cuando lo poseído no es del sujeto sino de otra persona, se usa «его» o «её», no «свой».\nAsí se ve: «Мама заботится о его здоровье.»", en: "Rule: When what is possessed does not belong to the subject but to another person, use «его» or «её», not «свой».\nLike this: 'Мама заботится о его здоровье.'" },
          },
          {
            kind: "error", id: "ex-sv-e1",
            sentenceRu: "Студент рассказал о его новом друге.",
            errorWord: "о его",
            fixWord: "о своём",
            explanation: { es: "Regla: «Студент» es el sujeto y el amigo es suyo, así que el posesivo tiene que ser «свой»: «о своём новом друге».\nAsí se ve: «Студент рассказал о своём новом друге.»", en: "Rule: «Студент» is the subject and the friend is their own, so the possessive has to be «свой»: «о своём новом друге».\nLike this: 'Студент рассказал о своём новом друге.'" },
          },
          {
            kind: "translate", id: "ex-sv-t1",
            es: "El estudiante contó sobre su (propio) nuevo amigo.",
            answer: "Студент рассказал о своём новом друге.",
            accept: ["студент рассказал о своём новом друге", "студент рассказал о своём новом друге."],
            hint: { es: "Regla: Cuando lo poseído pertenece al sujeto («студент»), el posesivo es «свой»; «друг» es masculino y en preposicional acaba en -е: «о своём новом друге».\nAsí se ve: «Студент рассказал о своём новом друге.»", en: "Rule: When what is possessed belongs to the subject («студент»), the possessive is «свой»; «друг» is masculine and ends in -е in the prepositional case: «о своём новом друге».\nLike this: 'Студент рассказал о своём новом друге.'" },
            en: "The student talked about their own new friend.",
          },
        ],
      },
      {
        id: "ex-kotoryj",
        title: { es: "«который» en preposicional: в/на/о + котором/которой", en: "«который» in the prepositional: в/на/о + котором/которой" },
        desc: { es: "Género/núm. del antecedente; caso por la función (tras в/на/о → П.).", en: "Gender/num. of the antecedent; case by function (after в/на/о → prep.)." },
        items: [
          {
            kind: "choice", id: "ex-ko-c1",
            context: { es: "La calle en la que vivo", en: "The street on which I live" },
            sentenceRu: "Вот улица, на ___ я живу.",
            sentence: { es: "He aquí la calle en la ___ vivo.", en: "Here is the street on ___ I live." },
            options: ["которой", "которая", "которую", "которым"],
            answer: "которой",
            explanation: { es: "Regla: «Который» toma el género de la palabra a la que se refiere y el caso que pide la preposición: «улица» es femenina y «на» va aquí con preposicional, así que «на которой».\nAsí se ve: «Вот улица, на которой я живу.»", en: "Rule: «Который» takes the gender of the word it refers to and the case required by the preposition: «улица» is feminine and «на» here goes with the prepositional case, so «на которой».\nLike this: 'Вот улица, на которой я живу.'" },
          },
          {
            kind: "fill", id: "ex-ko-f1",
            ruTemplate: "Это институт, в ___ учатся мои друзья.",
            answer: "котором",
            hint: { es: "Regla: «Который» toma el género de la palabra a la que se refiere y el caso que pide la preposición: «институт» es masculino y «в» va aquí con preposicional, así que «в котором».\nAsí se ve: «Это институт, в котором учатся мои друзья.»", en: "Rule: «Который» takes the gender of the word it refers to and the case required by the preposition: «институт» is masculine and «в» here goes with the prepositional case, so «в котором».\nLike this: 'Это институт, в котором учатся мои друзья.'" },
            options: ["котором", "который", "которому", "которым"],
          },
          {
            kind: "choice", id: "ex-ko-c2",
            context: { es: "La exposición sobre la que escribí un artículo", en: "The exhibition about which I wrote an article" },
            sentenceRu: "Выставка, о ___ я написал статью, открылась в сентябре.",
            sentence: { es: "La exposición sobre la ___ escribí se inauguró en septiembre.", en: "The exhibition about ___ I wrote opened in September." },
            options: ["которой", "которая", "которую", "котором"],
            answer: "которой",
            explanation: { es: "Regla: «Который» toma el género de la palabra a la que se refiere y el caso que pide la preposición: «выставка» es femenina y «о» va con preposicional, así que «о которой».\nAsí se ve: «Выставка, о которой я написал статью, открылась в сентябре.»", en: "Rule: «Который» takes the gender of the word it refers to and the case required by the preposition: «выставка» is feminine and «о» goes with the prepositional case, so «о которой».\nLike this: 'Выставка, о которой я написал статью, открылась в сентябре.'" },
          },
          {
            kind: "error", id: "ex-ko-e1",
            sentenceRu: "Вот улица, на которая я живу.",
            errorWord: "на которая",
            fixWord: "на которой",
            explanation: { es: "Regla: «Который» concuerda en género con «улица» (femenino) y toma el caso que pide aquí «на», el preposicional: «на которой», no «которая».\nAsí se ve: «Вот улица, на которой я живу.»", en: "Rule: «Который» agrees in gender with «улица» (feminine) and takes the case required here by «на», the prepositional: «на которой», not «которая».\nLike this: 'Вот улица, на которой я живу.'" },
          },
          {
            kind: "translate", id: "ex-ko-t1",
            es: "He aquí la calle en la que vivo.",
            answer: "Вот улица, на которой я живу.",
            accept: ["вот улица, на которой я живу", "вот улица, на которой я живу."],
            hint: { es: "Regla: «Который» toma el género de la palabra a la que se refiere («улица», femenino) y el caso que pide «на» con lugar, el preposicional: «на которой».\nAsí se ve: «Вот улица, на которой я живу.»", en: "Rule: «Который» takes the gender of the word it refers to («улица», feminine) and the case required by «на» for place, the prepositional: «на которой».\nLike this: 'Вот улица, на которой я живу.'" },
            en: "Here is the street that I live on.",
          },
          {
            kind: "order", id: "ex-ko-o1",
            words: ["Вот", "улица,", "на", "которой", "я", "живу"],
            sentence: { es: "He aquí la calle en la que vivo.", en: "Here is the street on which I live." },
          },
        ],
      },
    ],
  },

  // ---------- 5. TEST DEL УРОК (35 preguntas progresivas, solo escritura) ----------
  lessonTest: {
    title: { es: "Test Урок 1 · Дорога в Россию 2 (базовый)", en: "Lesson 1 Test · Дорога в Россию 2 (basic)" },
    desc: {
      es: "35 preguntas de respuesta libre (teclado), ordenadas por dificultad. Modo focus: el resto del contenido se nubla. Al final, diagnóstico con puntaje y áreas a reforzar.",
      en: "35 free-answer questions (keyboard), ordered by difficulty. Focus mode: the rest of the content dims. At the end, a diagnosis with a score and areas to reinforce.",
    },
    questions: [
      // ═══════ 1‑12 · FÁCIL (terminaciones, preposiciones, caso) ═══════
      { id: "t1", difficulty: "easy", category: "prep",
        prompt: { es: "Completa: «о моём старом ___» (друг).", en: "Fill in: «о моём старом ___» (друг)." },
        answer: "друге",
        trap: { es: "Regla: Tras «о», un sustantivo masculino como «друг» va en preposicional y acaba en -е: «о друге».\nAsí se ve: «о моём старом друге.»", en: "Rule: After «о», a masculine noun like «друг» is in the prepositional case and ends in -е: «о друге».\nLike this: 'о моём старом друге.'" } },
      { id: "t2", difficulty: "easy", category: "prep",
        prompt: { es: "Completa: «о моей хорошей ___» (подруга).", en: "Fill in: «о моей хорошей ___» (подруга)." },
        answer: "подруге",
        trap: { es: "Regla: Tras «о», un sustantivo femenino como «подруга» va en preposicional y acaba en -е: «о подруге».\nAsí se ve: «о моей хорошей подруге.»", en: "Rule: After «о», a feminine noun like «подруга» is in the prepositional case and ends in -е: «о подруге».\nLike this: 'о моей хорошей подруге.'" } },
      { id: "t3", difficulty: "easy", category: "prep",
        prompt: { es: "Completa con la preposición: «мечтает ___ интересном путешествии».", en: "Fill in with the preposition: «мечтает ___ интересном путешествии»." },
        answer: "об",
        trap: { es: "Regla: Delante de una palabra que empieza por vocal, la preposición «о» pasa a «об».\nAsí se ve: «мечтает об интересном путешествии.»", en: "Rule: Before a word that begins with a vowel, the preposition «о» becomes «об».\nLike this: 'мечтает об интересном путешествии.'" } },
      { id: "t4", difficulty: "easy", category: "prep",
        prompt: { es: "Completa (¿dónde?): «учится в Московском ___» (университет).", en: "Fill in (where?): «учится в Московском ___» (университет)." },
        answer: "университете",
        trap: { es: "Regla: Para decir dónde («где?»), «в» va con preposicional; el sustantivo masculino «университет» acaba en -е: «в университете».\nAsí se ve: «учится в Московском университете.»", en: "Rule: To say where («где?»), «в» goes with the prepositional case; the masculine noun «университет» ends in -е: «в университете».\nLike this: 'учится в Московском университете.'" } },
      { id: "t5", difficulty: "easy", category: "prep",
        prompt: { es: "Completa (¿dónde?): «живу на Пушкинской ___» (улица).", en: "Fill in (where?): «живу на Пушкинской ___» (улица)." },
        answer: "улице",
        trap: { es: "Regla: Con nombres de calle se dice «на» más preposicional: «на Пушкинской улице».\nAsí se ve: «живу на Пушкинской улице.»", en: "Rule: With street names, use «на» plus the prepositional case: «на Пушкинской улице».\nLike this: 'живу на Пушкинской улице.'" } },
      { id: "t6", difficulty: "easy", category: "prep",
        prompt: { es: "Completa: «живу в ___» (Москва, lugar).", en: "Fill in: «живу в ___» (Москва, place)." },
        answer: "Москве",
        trap: { es: "Regla: Para decir dónde («где?»), «в» lleva preposicional («в Москве»); para decir adónde («куда?»), lleva acusativo («в Москву»).\nAsí se ve: «живу в Москве.»", en: "Rule: To say where («где?»), «в» takes the prepositional case («в Москве»); to say where to («куда?»), it takes the accusative case («в Москву»).\nLike this: 'живу в Москве.'" } },
      { id: "t7", difficulty: "easy", category: "prep",
        prompt: { es: "Completa: «родился в 1985 ___».", en: "Fill in: «родился в 1985 ___»." },
        answer: "году",
        trap: { es: "Regla: Para decir el año en que pasa algo se usa «в» más el sustantivo «год» en preposicional, que es irregular: «в 1985 году».\nAsí se ve: «родился в 1985 году.»", en: "Rule: To say the year when something happens, use «в» plus the noun «год» in the prepositional case, which is irregular: «в 1985 году».\nLike this: 'родился в 1985 году.'" } },
      { id: "t8", difficulty: "easy", category: "prep",
        prompt: { es: "Completa: «на ___ неделе» (прошлая).", en: "Fill in: «на ___ неделе» (прошлая)." },
        answer: "прошлой",
        trap: { es: "Regla: Tras «на», el adjetivo femenino «прошлая» va en preposicional y acaba en -ой: «на прошлой неделе».\nAsí se ve: «на прошлой неделе.»", en: "Rule: After «на», the feminine adjective «прошлая» is in the prepositional case and ends in -ой: «на прошлой неделе».\nLike this: 'на прошлой неделе.'" } },
      { id: "t9", difficulty: "easy", category: "kotoryj",
        prompt: { es: "Completa con «который»: «улица, на ___ я живу».", en: "Fill in with «который»: «улица, на ___ я живу»." },
        answer: "которой",
        trap: { es: "Regla: «Который» toma el género de la palabra a la que se refiere y el caso que pide la preposición: «улица» es femenina y «на» va aquí con preposicional, así que «на которой».\nAsí se ve: «улица, на которой я живу.»", en: "Rule: «Который» takes the gender of the word it refers to and the case required by the preposition: «улица» is feminine and «на» here goes with the prepositional case, so «на которой».\nLike this: 'улица, на которой я живу.'" } },
      { id: "t10", difficulty: "easy", category: "kotoryj",
        prompt: { es: "Completa con «который»: «институт, в ___ учатся друзья».", en: "Fill in with «который»: «институт, в ___ учатся друзья»." },
        answer: "котором",
        trap: { es: "Regla: «Который» toma el género de la palabra a la que se refiere y el caso que pide la preposición: «институт» es masculino y «в» va aquí con preposicional, así que «в котором».\nAsí se ve: «институт, в котором учатся друзья.»", en: "Rule: «Который» takes the gender of the word it refers to and the case required by the preposition: «институт» is masculine and «в» here goes with the prepositional case, so «в котором».\nLike this: 'институт, в котором учатся друзья.'" } },
      { id: "t11", difficulty: "easy", category: "svoj",
        prompt: { es: "Completa con el posesivo (propio, del sujeto): «думать о ___ здоровье».", en: "Fill in with the possessive (own, of the subject): «думать о ___ здоровье»." },
        answer: "своём",
        trap: { es: "Regla: Cuando lo poseído pertenece al sujeto de la frase, el posesivo es «свой»; «здоровье» es neutro y en preposicional es «своём»: «о своём здоровье».\nAsí se ve: «думать о своём здоровье.»", en: "Rule: When what is possessed belongs to the subject of the sentence, the possessive is «свой»; «здоровье» is neuter and in the prepositional case it is «своём»: «о своём здоровье».\nLike this: 'думать о своём здоровье.'" } },
      { id: "t12", difficulty: "easy", category: "svoj",
        prompt: { es: "Completa con el posesivo (propio, del sujeto): «Анна рассказала о ___ семье».", en: "Fill in with the possessive (own, of the subject): «Анна рассказала о ___ семье»." },
        answer: "своей",
        trap: { es: "Regla: Cuando lo poseído pertenece al sujeto de la frase, el posesivo es «свой»; con un sustantivo femenino en preposicional es «своей»: «о своей семье».\nAsí se ve: «Анна рассказала о своей семье.»", en: "Rule: When what is possessed belongs to the subject of the sentence, the possessive is «свой»; with a feminine noun in the prepositional case it is «своей»: «о своей семье».\nLike this: 'Анна рассказала о своей семье.'" } },

      // ═══════ 13‑25 · MEDIO (translate, combinaciones, contraste) ═══════
      { id: "t13", difficulty: "medium", category: "prep",
        prompt: { es: "Traduce: «Iván sueña con un viaje interesante.»", en: "Translate: «Ivan dreams of an interesting trip.»" },
        answer: "Иван мечтает об интересном путешествии.",
        accept: ["иван мечтает об интересном путешествии", "иван мечтает об интересном путешествии."],
        trap: { es: "Regla: «Мечтать» rige «о» más preposicional; «о» se convierte en «об» ante vocal y el adjetivo neutro acaba en -ом: «об интересном путешествии».\nAsí se ve: «Иван мечтает об интересном путешествии.»", en: "Rule: «Мечтать» governs «о» plus the prepositional case; «о» becomes «об» before a vowel and the neuter adjective ends in -ом: «об интересном путешествии».\nLike this: 'Иван мечтает об интересном путешествии.'" } },
      { id: "t14", difficulty: "medium", category: "prep",
        prompt: { es: "Traduce: «Víktor estudia en la Universidad de Moscú.»", en: "Translate: «Victor studies at Moscow University.»" },
        answer: "Виктор учится в Московском университете.",
        accept: ["виктор учится в московском университете", "виктор учится в московском университете."],
        trap: { es: "Regla: Para decir dónde («где?»), «в» va con preposicional: «в Московском университете», con el adjetivo en -ом y el sustantivo en -е.\nAsí se ve: «Виктор учится в Московском университете.»", en: "Rule: To say where («где?»), «в» goes with the prepositional case: «в Московском университете», with the adjective in -ом and the noun in -е.\nLike this: 'Виктор учится в Московском университете.'" } },
      { id: "t15", difficulty: "medium", category: "prep",
        prompt: { es: "Corrige: «Завтра я еду в Москве.»", en: "Fix: «Завтра я еду в Москве.»" },
        answer: "Завтра я еду в Москву.",
        accept: ["завтра я еду в москву", "завтра я еду в москву."],
        trap: { es: "Regla: Para decir dónde («где?»), «в» lleva preposicional («в Москве»); para decir adónde («куда?»), lleva acusativo («в Москву»).\nAsí se ve: «Завтра я еду в Москву.»", en: "Rule: To say where («где?»), «в» takes the prepositional case («в Москве»); to say where to («куда?»), it takes the accusative case («в Москву»).\nLike this: 'Завтра я еду в Москву.'" } },
      { id: "t16", difficulty: "medium", category: "prep",
        prompt: { es: "Completa: «в 2006 (две тысячи ___) году».", en: "Fill in: «в 2006 (две тысячи ___) году»." },
        answer: "шестом",
        trap: { es: "Regla: En una fecha, el número del año se dice con un ordinal masculino en preposicional: 2006 es «две тысячи шестом».\nAsí se ve: «В 2006 (две тысячи шестом) году будет чемпионат мира.»", en: "Rule: In a date, the year number is said with a masculine ordinal in the prepositional case: 2006 is «две тысячи шестом».\nLike this: 'В 2006 (две тысячи шестом) году будет чемпионат мира.'" } },
      { id: "t17", difficulty: "medium", category: "prep",
        prompt: { es: "Completa: «— В каком месяце родился? — В ___» (январь).", en: "Fill in: «— В каком месяце родился? — В ___» (January)." },
        answer: "январе",
        trap: { es: "Regla: Con los meses se usa «в» más preposicional; el sustantivo masculino «январь» acaba en -е: «в январе».\nAsí se ve: «— В каком месяце родился? — В январе.»", en: "Rule: With months, use «в» plus the prepositional case; the masculine noun «январь» ends in -е: «в январе».\nLike this: '— В каком месяце родился? — В январе.'" } },
      { id: "t18", difficulty: "medium", category: "kotoryj",
        prompt: { es: "Completa con «который»: «друзья, о ___ я вспоминаю».", en: "Fill in with «который»: «друзья, о ___ я вспоминаю»." },
        answer: "которых",
        trap: { es: "Regla: «Который» toma el número de la palabra a la que se refiere y el caso que pide la preposición: «друзья» es plural y «о» va con preposicional, así que «о которых».\nAsí se ve: «друзья, о которых я вспоминаю.»", en: "Rule: «Который» takes the number of the word it refers to and the case required by the preposition: «друзья» is plural and «о» goes with the prepositional case, so «о которых».\nLike this: 'друзья, о которых я вспоминаю.'" } },
      { id: "t19", difficulty: "medium", category: "prep",
        prompt: { es: "Traduce: «Nací en 1985.»", en: "Translate: «I was born in 1985.»" },
        answer: "Я родился в 1985 году.",
        accept: ["я родился в 1985 году", "я родился в 1985 году."],
        trap: { es: "Regla: Para decir el año en que pasa algo se usa «в» más el sustantivo «год» en preposicional, que es irregular: «в 1985 году».\nAsí se ve: «Я родился в 1985 году.»", en: "Rule: To say the year when something happens, use «в» plus the noun «год» in the prepositional case, which is irregular: «в 1985 году».\nLike this: 'Я родился в 1985 году.'" } },
      { id: "t20", difficulty: "medium", category: "svoj",
        prompt: { es: "Completa con el posesivo (del hijo): «Мама заботится о ___ здоровье».", en: "Fill in with the possessive (the son's): «Мама заботится о ___ здоровье»." },
        answer: "его",
        trap: { es: "Regla: Cuando lo poseído no es del sujeto sino de otra persona, se usa «его» o «её», no «свой».\nAsí se ve: «Мама заботится о его здоровье.»", en: "Rule: When what is possessed does not belong to the subject but to another person, use «его» or «её», not «свой».\nLike this: 'Мама заботится о его здоровье.'" } },
      { id: "t21", difficulty: "medium", category: "prep",
        prompt: { es: "Corrige: «Он мечтает в интересном путешествии.»", en: "Fix: «Он мечтает в интересном путешествии.»" },
        answer: "Он мечтает об интересном путешествии.",
        accept: ["он мечтает об интересном путешествии", "он мечтает об интересном путешествии."],
        trap: { es: "Regla: «Мечтать» rige «о» más preposicional; «в» sería para lugar o dirección, y aquí se habla de aquello con que se sueña.\nAsí se ve: «Он мечтает об интересном путешествии.»", en: "Rule: «Мечтать» governs «о» plus the prepositional case; «в» would be for place or direction, and here the sentence is about what is dreamed of.\nLike this: 'Он мечтает об интересном путешествии.'" } },
      { id: "t22", difficulty: "medium", category: "prep",
        prompt: { es: "Corrige: «Я родился в 1985 год.»", en: "Fix: «Я родился в 1985 год.»" },
        answer: "Я родился в 1985 году.",
        accept: ["я родился в 1985 году", "я родился в 1985 году."],
        trap: { es: "Regla: Para decir el año en que pasa algo se usa «в» más el sustantivo «год» en preposicional, que es irregular: «в 1985 году».\nAsí se ve: «Я родился в 1985 году.»", en: "Rule: To say the year when something happens, use «в» plus the noun «год» in the prepositional case, which is irregular: «в 1985 году».\nLike this: 'Я родился в 1985 году.'" } },
      { id: "t23", difficulty: "medium", category: "kotoryj",
        prompt: { es: "Completa con «который»: «выставка, о ___ я написал статью».", en: "Fill in with «который»: «выставка, о ___ я написал статью»." },
        answer: "которой",
        trap: { es: "Regla: «Который» toma el género de la palabra a la que se refiere y el caso que pide la preposición: «выставка» es femenina y «о» va con preposicional, así que «о которой».\nAsí se ve: «выставка, о которой я написал статью.»", en: "Rule: «Который» takes the gender of the word it refers to and the case required by the preposition: «выставка» is feminine and «о» goes with the prepositional case, so «о которой».\nLike this: 'выставка, о которой я написал статью.'" } },
      { id: "t24", difficulty: "medium", category: "prep",
        prompt: { es: "Completa: «Тургенев писал о большой ___» (любовь).", en: "Fill in: «Тургенев писал о большой ___» (любовь)." },
        answer: "любви",
        trap: { es: "Regla: Tras «о», el sustantivo femenino «любовь» va en preposicional; es uno de los pocos terminados en -ь que hacen -и en vez de -е: «о любви».\nAsí se ve: «Тургенев писал о большой любви.»", en: "Rule: After «о», the feminine noun «любовь» is in the prepositional case; it is one of the few nouns ending in -ь that take -и instead of -е: «о любви».\nLike this: 'Тургенев писал о большой любви.'" } },
      { id: "t25", difficulty: "medium", category: "prep",
        prompt: { es: "Escribe las preguntas del caso preposicional.", en: "Write the questions of the prepositional case." },
        answer: "о ком? о чём?",
        trap: { es: "Regla: El caso preposicional responde a las preguntas «о ком?» (¿sobre quién?) y «о чём?» (¿sobre qué?) y siempre va con preposición.\nAsí se ve: «о ком? о чём?»", en: "Rule: The prepositional case answers the questions «о ком?» (about whom?) and «о чём?» (about what?) and always comes with a preposition.\nLike this: 'о ком? о чём?'" } },

      // ═══════ 26‑35 · AVANZADO (cadenas, translate, orden) ═══════
      { id: "t26", difficulty: "hard", category: "kotoryj",
        prompt: { es: "Traduce: «Vivo en la calle Pushkin, en la que vivió Pushkin.»", en: "Translate: «I live on Pushkin Street, on which Pushkin lived.»" },
        answer: "Я живу на Пушкинской улице, на которой жил Пушкин.",
        accept: ["я живу на пушкинской улице, на которой жил пушкин", "я живу на пушкинской улице, на которой жил пушкин."],
        trap: { es: "Regla: Con «жить» se dice dónde y el lugar va en preposicional («на Пушкинской улице»); «который» toma el género de «улица» y el caso que pide «на»: «на которой».\nAsí se ve: «Я живу на Пушкинской улице, на которой жил Пушкин.»", en: "Rule: With «жить» you say where and the place is in the prepositional case («на Пушкинской улице»); «который» takes the gender of «улица» and the case required by «на»: «на которой».\nLike this: 'Я живу на Пушкинской улице, на которой жил Пушкин.'" } },
      { id: "t27", difficulty: "hard", category: "svoj",
        prompt: { es: "Traduce: «Cada persona debe pensar en su (propia) salud.»", en: "Translate: «Every person must think about their (own) health.»" },
        answer: "Каждый человек должен думать о своём здоровье.",
        accept: ["каждый человек должен думать о своём здоровье", "каждый человек должен думать о своём здоровье."],
        trap: { es: "Regla: Cuando lo poseído pertenece al sujeto de la frase, el posesivo es «свой»; «здоровье» es neutro y en preposicional es «своём»: «о своём здоровье».\nAsí se ve: «Каждый человек должен думать о своём здоровье.»", en: "Rule: When what is possessed belongs to the subject of the sentence, the possessive is «свой»; «здоровье» is neuter and in the prepositional case it is «своём»: «о своём здоровье».\nLike this: 'Каждый человек должен думать о своём здоровье.'" } },
      { id: "t28", difficulty: "hard", category: "kotoryj",
        prompt: { es: "Ordena y escribe:", en: "Order and write:" },
        answer: "Вот улица, на которой я живу.",
        accept: ["вот улица, на которой я живу", "вот улица, на которой я живу."],
        words: ["Вот", "улица,", "на", "которой", "я", "живу"],
        trap: { es: "Regla: «Который» toma el género de la palabra a la que se refiere y el caso que pide la preposición: «улица» es femenina y «на» va aquí con preposicional, así que «на которой».\nAsí se ve: «Вот улица, на которой я живу.»", en: "Rule: «Который» takes the gender of the word it refers to and the case required by the preposition: «улица» is feminine and «на» here goes with the prepositional case, so «на которой».\nLike this: 'Вот улица, на которой я живу.'" } },
      { id: "t29", difficulty: "hard", category: "prep",
        prompt: { es: "Traduce: «Nací en enero de 1985, en Moscú.»", en: "Translate: «I was born in January 1985, in Moscow.»" },
        answer: "Я родился в январе 1985 года в Москве.",
        accept: ["я родился в январе 1985 года в москве", "я родился в январе 1985 года в москве."],
        trap: { es: "Regla: El mes va en preposicional («в январе»), el año que va detrás en genitivo («1985 года») y la ciudad también en preposicional («в Москве»).\nAsí se ve: «Я родился в январе 1985 года в Москве.»", en: "Rule: The month is in the prepositional case («в январе»), the year after it in the genitive («1985 года») and the city also in the prepositional case («в Москве»).\nLike this: 'Я родился в январе 1985 года в Москве.'" } },
      { id: "t30", difficulty: "hard", category: "kotoryj",
        prompt: { es: "Traduce: «He aquí el Teatro Bolshói, en el que trabajan artistas famosos.»", en: "Translate: «Here is the Bolshoi Theatre, in which famous artists work.»" },
        answer: "Вот Большой театр, в котором работают известные артисты.",
        accept: ["вот большой театр, в котором работают известные артисты", "вот большой театр, в котором работают известные артисты."],
        trap: { es: "Regla: «Который» toma el género de la palabra a la que se refiere («театр», masculino) y el caso que pide «в» con lugar, el preposicional: «в котором».\nAsí se ve: «Вот Большой театр, в котором работают известные артисты.»", en: "Rule: «Который» takes the gender of the word it refers to («театр», masculine) and the case required by «в» for place, the prepositional: «в котором».\nLike this: 'Вот Большой театр, в котором работают известные артисты.'" } },
      { id: "t31", difficulty: "hard", category: "prep",
        prompt: { es: "Corrige: «Я живу в Пушкинской улице.»", en: "Fix: «Я живу в Пушкинской улице.»" },
        answer: "Я живу на Пушкинской улице.",
        accept: ["я живу на пушкинской улице", "я живу на пушкинской улице."],
        trap: { es: "Regla: Con nombres de calle se dice «на» más preposicional: «на Пушкинской улице»; «в» se usa con edificios y ciudades.\nAsí se ve: «Я живу на Пушкинской улице.»", en: "Rule: With street names, use «на» plus the prepositional case: «на Пушкинской улице»; «в» is used with buildings and cities.\nLike this: 'Я живу на Пушкинской улице.'" } },
      { id: "t32", difficulty: "hard", category: "kotoryj",
        prompt: { es: "Corrige: «Вот улица, на которая я живу.»", en: "Fix: «Вот улица, на которая я живу.»" },
        answer: "Вот улица, на которой я живу.",
        accept: ["вот улица, на которой я живу", "вот улица, на которой я живу."],
        trap: { es: "Regla: «Который» toma el género de la palabra a la que se refiere y el caso que pide la preposición: «улица» es femenina y «на» va aquí con preposicional, así que «на которой».\nAsí se ve: «Вот улица, на которой я живу.»", en: "Rule: «Который» takes the gender of the word it refers to and the case required by the preposition: «улица» is feminine and «на» here goes with the prepositional case, so «на которой».\nLike this: 'Вот улица, на которой я живу.'" } },
      { id: "t33", difficulty: "hard", category: "svoj",
        prompt: { es: "Traduce: «El estudiante contó sobre su (propio) nuevo amigo, que estudia conmigo.»", en: "Translate: «The student told about his (own) new friend, who studies with me.»" },
        answer: "Студент рассказал о своём новом друге, который учится вместе со мной.",
        accept: ["студент рассказал о своём новом друге, который учится вместе со мной", "студент рассказал о своём новом друге, который учится вместе со мной."],
        trap: { es: "Regla: «Друг» es del sujeto «студент», así que el posesivo es «свой» («о своём новом друге»); y «который» es aquí el sujeto de «учится», así que va en nominativo.\nAsí se ve: «Студент рассказал о своём новом друге, который учится вместе со мной.»", en: "Rule: «Друг» belongs to the subject «студент», so the possessive is «свой» («о своём новом друге»); and «который» is here the subject of «учится», so it is in the nominative.\nLike this: 'Студент рассказал о своём новом друге, который учится вместе со мной.'" } },
      { id: "t34", difficulty: "hard", category: "svoj",
        prompt: { es: "Ordena y escribe:", en: "Order and write:" },
        answer: "Каждый человек должен думать о своём здоровье.",
        accept: ["каждый человек должен думать о своём здоровье", "каждый человек должен думать о своём здоровье."],
        words: ["Каждый", "человек", "должен", "думать", "о", "своём", "здоровье"],
        trap: { es: "Regla: Cuando lo poseído pertenece al sujeto de la frase, el posesivo es «свой»; «здоровье» es neutro y en preposicional es «своём»: «о своём здоровье».\nAsí se ve: «Каждый человек должен думать о своём здоровье.»", en: "Rule: When what is possessed belongs to the subject of the sentence, the possessive is «свой»; «здоровье» is neuter and in the prepositional case it is «своём»: «о своём здоровье».\nLike this: 'Каждый человек должен думать о своём здоровье.'" } },
      { id: "t35", difficulty: "hard", category: "kotoryj",
        prompt: { es: "Traduce: «Vivo en la calle Pushkin, sobre la que Pushkin escribió a menudo, y cada día pienso en mi nuevo amigo, que estudia conmigo.»", en: "Translate: «I live on Pushkin Street, about which Pushkin often wrote, and every day I think about my new friend, who studies with me.»" },
        answer: "Я живу на Пушкинской улице, о которой часто писал Пушкин, и каждый день думаю о своём новом друге, который учится вместе со мной.",
        accept: ["я живу на пушкинской улице, о которой часто писал пушкин, и каждый день думаю о своём новом друге, который учится вместе со мной", "я живу на пушкинской улице, о которой часто писал пушкин, и каждый день думаю о своём новом друге, который учится вместе со мной."],
        trap: { es: "Regla: El lugar va con «на» en preposicional («на улице»), «который» es femenino y va en preposicional tras «о» («о которой»), lo que se piensa va en preposicional tras «думать о» («о друге») y «который» va en nominativo cuando es sujeto.\nAsí se ve: «Я живу на Пушкинской улице, о которой часто писал Пушкин, и каждый день думаю о своём новом друге, который учится вместе со мной.»", en: "Rule: The place goes with «на» in the prepositional case («на улице»), «который» is feminine and in the prepositional case after «о» («о которой»), what is thought about is in the prepositional case after «думать о» («о друге») and «который» is in the nominative when it is the subject.\nLike this: 'Я живу на Пушкинской улице, о которой часто писал Пушкин, и каждый день думаю о своём новом друге, который учится вместе со мной.'" } },
    ],
  },
};
