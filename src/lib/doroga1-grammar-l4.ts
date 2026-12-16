import type { DorogaModule } from "./doroga1-grammar";

// ============================================================
//  FASE I · УРОК 4 — «Это аптека? Когда жарко? Где метро?»
//  PDF: «Дорога в Россию 1», Урок 4 (pág. ~38).
//  Речевые образцы (verbatim del MAPA DvR1_MAPA_15_УРОКОВ.md):
//    «Это аптека? Когда жарко? Где метро?»
//  Грамматический материал del урок (del MAPA + book-chapters):
//    • Отрицание: dos piezas. (1) «не» — partícula negativa que se
//      coloca DELANTE de la palabra negada (verbo, sustantivo,
//      adjetivo), escrita separada: «Это не аптека» (Esto no es la
//      farmacia), «Я не Иван». (2) «нет» — respuesta independiente
//      «no» («—Это аптека? —Нет.») y negación de existencia /
//      ausencia («Ивана нет», Iván no está), que en el Урок 12 se
//      desarrollará con genitivo («у меня нет книги»). Construcción
//      «не ... а ...» (no X, sino Y): «Это не аптека, а метро»
//      (reutiliza А contrastivo del Урок 3). Triple en la
//      construcción «Это»: afirmativo «Это аптека.» (ИК-1) /
//      pregunta «Это аптека?» (ИК-3, entonación ascendente, sin
//      palabra interrogativa) / negativo «Это не аптека.».
//    • Обобщение рода: consolidación del род del Урок 2 aplicada
//      al vocabulario de lugares (аптека ж, метро с indeclinable,
//      школа ж, университет м, дом м, кафе с indeclinable, музей м,
//      библиотека ж, магазин м, театр м, стадион м). Indéclinables
//      extranjerismos en -о/-е (метро, кафе, такси) → с por defecto.
//    • Императив (повелительное наклонение): «Дай(те)!» (da/dé,
//      del verbo «дать») y «Скажи(те)!» (di/diga, del verbo
//      «сказать»). Oposición tú/usted: -й (tú informal) / -йте
//      (usted formal o plural), paralela a ты/вы del Урок 3;
//      algunos verbos usan -и/-ите (скажи/скажите). Objeto:
//      «Дай(те), пожалуйста, ручку.» (ручка→ручку acusativo, que
//      se enseña como bloque en el Урок 4; el acusativo pleno llega
//      en el Урок 7). «пожалуйста» = por favor, antepuesto o
//      pospuesto para cortesía.
//    • Вопрос «Где?»: palabra interrogativa de lugar (¿dónde?):
//      «Где аптека?», «Где метро?», «Где Иван?». En el Урок 4 se
//      usa «Где + sustantivo (nominativo como bloque)» con respuestas
//      «Здесь / Тут» (aquí) y «Там» (allí); el pleno caso
//      preposicional («в аптеке», «в Москве») llega en el Урок 8
//      («Где вы живёте? — В Москве»).
//    • «Когда жарко?»: «когда» (¿cuándo?, interrogativo de tiempo)
//      + estado impersonal (безличное предложение): «жарко» (hace
//      calor), «холодно» (hace frío), «тепло» (está templado) —
//      oraciones sin sujeto (como «hace calor» en español), donde
//      el adverbio de estado es el predicado: «Здесь жарко.»
//  Prerrequisito: Урок 3 (posesivos, pronombres, союз А) y, vía
//  éste, Уроки 1-2 (Это, род, animacidad).
// ============================================================

export const L4_MODULE: DorogaModule = {
  id: "l4",
  book: 1,
  lesson: 4,
  fase: "I",
  urokTitleRu: "Это аптека? Когда жарко?",
  urokTitleEs: "¿Es la farmacia? ¿Cuándo hace calor?",
  skill: {
    es: "Negar con «не» (partícula separada: «Это не аптека») y «нет» (respuesta/ausencia: «Ивана нет»).\nConstruir el triple de «Это»: afirm. ИК-1 / pregunta ИК-3 / negativo, y la oposición «не … а …».\nFormar imperativos tú/usted: -й/-йте (Дай/Дайте), -и/-ите (Скажи/Скажите) + «пожалуйста».\nPreguntar lugar con «Где?» y responder Здесь/Тут/Там.\nConsolidar el género (incl. indeclinables метро, кафе, такси→с).\nConstruir estados impersonales: «жарко/холодно/тепло» (hace calor/frío).",
    en: "Negate with «не» (separate particle: «Это не аптека») and «нет» (response/absence: «Ивана нет»).\nBuild the «Это» triple: affirm. ИК-1 / question ИК-3 / negative, and the «не … а …» opposition.\nForm tú/usted imperatives: -й/-йте (Дай/Дайте), -и/-ите (Скажи/Скажите) + «пожалуйста».\nAsk location with «Где?» and answer Здесь/Тут/Там.\nConsolidate gender (incl. indeclinables метро, кафе, такси→n).\nBuild impersonal states: «жарко/холодно/тепло» (it's hot/cold).",
  },
  requires: ["l3"], // tras los posesivos, pronombres y союз А del Урок 3

  // ---------- 1. SUB-TARJETAS DE GRAMÁTICA PURA ----------
  subCards: [
    // ---- 4.1 Отрицание: не / нет / Это не ----
    {
      id: "l4-negation",
      ruleStructured: {
        lead: { es: "Dos piezas: «не» = partícula que precede a la palabra negada (escrita separada: «Это не аптека»); «нет» = respuesta «no» y negación de ausencia («Ивана нет»). Triple de «Это»: afirmativo «Это аптека.» / pregunta «Это аптека?» / negativo «Это не аптека.».", en: "Two pieces: 'не' = particle preceding the negated word (written separately: 'Это не аптека'); 'нет' = the response 'no' and absence negation ('Ивана нет'). Triple of 'Это': affirmative 'Это аптека.' / question 'Это аптека?' / negative 'Это не аптека.'." },
        points: [
          { tag: { es: "не (partícula)", en: "не (particle)" }, text: { es: "Delante de la palabra negada, separada: «Это не аптека», «Я не Иван», «Это не метро».", en: "Before the negated word, separate: 'Это не аптека', 'Я не Иван', 'Это не метро'." } },
          { tag: { es: "нет (respuesta)", en: "нет (response)" }, text: { es: "Respuesta independiente «no»: «—Это аптека? —Нет.»", en: "Independent response 'no': '—Это аптека? —Нет.'" } },
          { tag: { es: "нет (ausencia)", en: "нет (absence)" }, text: { es: "Negación de existencia/ausencia: «Ивана нет» (Iván no está); en Урок 12 con genitivo: «у меня нет книги».", en: "Existence/absence negation: 'Ивана нет' (Ivan is not here); in Lesson 12 with genitive: 'у меня нет книги'." } },
          { tag: { es: "triple «Это»", en: "«Это» triple" }, text: { es: "Afirmativo «Это аптека.» (ИК-1) / pregunta «Это аптека?» (ИК-3, sin palabra interrogativa) / negativo «Это не аптека.».", en: "Affirmative 'Это аптека.' (ИК-1) / question 'Это аптека?' (ИК-3, no question word) / negative 'Это не аптека.'." } },
          { tag: { es: "не ... а ...", en: "не ... а ..." }, text: { es: "«Это не аптека, а метро» (no X, sino Y); reutiliza А contrastivo del Урок 3.", en: "'Это не аптека, а метро' (not X, but Y); reuses contrastive А from Lesson 3." } },
          { tag: { es: "trampa", en: "trap" }, text: { es: "«не» va con la palabra negada (dentro de la frase); «нет» es respuesta o ausencia (independiente). No confundir.", en: "'не' goes with the negated word (within the sentence); 'нет' is a response or absence (independent). Do not confuse." } },
        ],
      },
      title: {
        es: "Отрицание: не (partícula) vs нет (respuesta/ausencia); «Это не аптека»",
        en: "Negation: не (particle) vs нет (response/absence); 'Это не аптека'",
      },
      rule: {
        es: "El Урок 4 introduce la negación rusa, que se construye con dos piezas distintas. La primera es «не», la partícula negativa que se coloca DELANTE de la palabra que se niega y se escribe separada (no va unida como un clítico): «Это не аптека» (Esto no es la farmacia), «Я не Иван» (No soy Iván), «Это не метро» (Esto no es el metro). En la construcción «Это» del Урок 1, la negación se inserta entre «Это» y el sustantivo: «Это аптека» (afirmativo) se vuelve «Это не аптека» (negativo) con solo añadir «не» antes del sustantivo. La segunda pieza es «нет», que tiene dos usos: como respuesta independiente «no» en un diálogo («—Это аптека? —Нет.») y como negación de existencia o ausencia («Ивана нет», Iván no está / no hay Iván), donde «нет» niega la presencia de alguien o algo; este segundo uso se desarrollará en el Урок 12 con el caso genitivo («у меня нет книги», no tengo libro). La diferencia clave es que «не» niega una palabra DENTRO de la frase (el verbo, el sustantivo, el adjetivo), mientras que «нет» es una respuesta independiente o una negación de existencia que abre su propia construcción. Así, «Я не студент» (no soy estudiante) usa «не» porque niega el predicado «студент»; en cambio «—Ты студент? —Нет» usa «нет» porque es la respuesta de toda la frase. El Урок 4 organiza además el triple de la construcción «Это» en tres formas paralelas que conviene memorizar juntas: el afirmativo «Это аптека.» (con entonación ИК-1, descendente, centro en «аптека»), la pregunta «Это аптека?» (con entonación ИК-3, ascendente, sin palabra interrogativa, porque el centro de la pregunta es la palabra dudosa) y el negativo «Это не аптека.»; estas tres formas permiten ya afirmar, preguntar y negar identificaciones, un repertorio comunicativo completo. Además, la negación se combina con la conjunción «А» del Урок 3 para formar la construcción «не ... а ...» (no X, sino Y): «Это не аптека, а метро» (Esto no es la farmacia, sino el metro), «Это не Иван, а Антон» (Este no es Iván, sino Antón), donde «не» niega el primer sustantivo y «а» introduce el correcto, reutilizando la А contrastiva.",
        en: "Lesson 4 introduces Russian negation, which is built with two distinct pieces. The first is 'не', the negative particle placed BEFORE the negated word and written separately (not attached as a clitic): 'Это не аптека' (This is not the pharmacy), 'Я не Иван' (I am not Ivan), 'Это не метро' (This is not the metro). In the 'Это' construction from Lesson 1, negation is inserted between 'Это' and the noun: 'Это аптека' (affirmative) becomes 'Это не аптека' (negative) by simply adding 'не' before the noun. The second piece is 'нет', which has two uses: as an independent response 'no' in a dialogue ('—Это аптека? —Нет.') and as a negation of existence or absence ('Ивана нет', Ivan is not here / there is no Ivan), where 'нет' denies someone's or something's presence; this second use will be developed in Lesson 12 with the genitive case ('у меня нет книги', I have no book). The key difference is that 'не' negates a word WITHIN the sentence (the verb, noun, adjective), while 'нет' is an independent response or an existence negation that opens its own construction. Thus, 'Я не студент' (I am not a student) uses 'не' because it negates the predicate 'студент'; whereas '—Ты студент? —Нет' uses 'нет' because it is the response to the whole sentence. Lesson 4 also organizes the triple of the 'Это' construction in three parallel forms worth memorizing together: the affirmative 'Это аптека.' (with ИК-1 intonation, descending, center on 'аптека'), the question 'Это аптека?' (with ИК-3 intonation, ascending, no question word, because the question's center is the doubtful word) and the negative 'Это не аптека.'; these three forms already allow affirming, asking and negating identifications, a complete communicative repertoire. Furthermore, negation combines with the conjunction 'А' from Lesson 3 to form the 'не ... а ...' construction (not X, but Y): 'Это не аптека, а метро' (This is not the pharmacy, but the metro), 'Это не Иван, а Антон' (This is not Ivan, but Anton), where 'не' negates the first noun and 'а' introduces the correct one, reusing contrastive А.",
      },
      why: {
        es: "El ruso no hace nada que tú no hagas: lo que pasa es que reparte en dos palabras el trabajo que el español le encomienda a una sola. Tu «no» hace dos papeles distintos —niega una palabra dentro de la frase («no es la farmacia», «no soy Iván») y, solo, sirve de respuesta entera («—¿Es la farmacia? —No»)—. El ruso separa esos dos papeles: «не» es tu «no» que va pegado a la palabra que niega («Это не аптека»), y «нет» es tu «no» cuando va solo como respuesta. Y cuando dices «no hay Iván» o «Iván no está», estás usando «no + haber/estar» —pues bien, el ruso fundió ese «no + hay» en una sola palabra: «Ивана нет».\n\nLo inevitable: «не ... а ...» es exactamente tu «no X, sino Y». «Это не аптека, а метро» se construye como «no es la farmacia, sino el metro»: misma pieza «no», misma pieza «sino» (aquí «а»), mismo contraste. Y la pregunta «Это аптека?» sin palabra interrogativa es tu «¿Es la farmacia?» al pie de la letra: subes la entonación porque no tienes palabra interrogativa que la haga por ti, exactamente como en español.",
        en: "Russian does nothing you don't already do — it just splits into two words the job Spanish assigns to one. Your «no» plays two distinct roles: it negates a word inside the sentence («no es la farmacia», «no soy Iván») and, standing alone, it serves as a full response («—¿Es la farmacia? —No»). Russian separates those two roles: «не» is your «no» attached to the word it negates («Это не аптека»), and «нет» is your «no» when it stands alone as a reply. And when you say «no hay Iván» or «Iván no está», you are using «no + haber/estar» — well, Russian fused that «no + there is» into a single word: «Ивана нет».\n\nThe inevitable part: «не ... а ...» is exactly your «no X, sino Y». «Это не аптека, а метро» is built like «no es la farmacia, sino el metro»: same «no», same «sino» (here «а»), same contrast. And the question «Это аптека?» with no question word is your «¿Es la farmacia?» word for word: you raise the intonation because you have no question word to do it for you, exactly as in Spanish.",
      },
      table: {
        caption: {
          es: "Отрицание: не (partícula) vs нет (respuesta/ausencia); triple «Это»",
          en: "Negation: не (particle) vs нет (response/absence); «Это» triple",
        },
        headers: [
          { es: "pieza", en: "piece" },
          { es: "función", en: "function" },
          { es: "uso", en: "use" },
          { es: "ejemplo", en: "example" },
        ],
        rows: [
          { label: { es: "не", en: "не" }, cells: ["partícula", "niega una palabra en la frase", "Это не аптека. / Я не Иван."] },
          { label: { es: "нет (respuesta)", en: "нет (response)" }, cells: ["respuesta", "«no» independiente", "—Это аптека? —Нет."] },
          { label: { es: "нет (ausencia)", en: "нет (absence)" }, cells: ["existencia", "X no está / no hay X", "Ивана нет. (→ Урок 12: нет + gen.)"] },
          { label: { es: "не ... а ...", en: "не ... а ..." }, cells: ["oposición", "no X, sino Y", "Это не аптека, а метро."] },
        ],
      },
      examples: [
        { ru: "Это аптека. (afirmativo, ИК-1)", es: "Es la farmacia. (afirmativo)", en: "This is the pharmacy. (affirmative)" },
        { ru: "Это аптека? (pregunta, ИК-3)", es: "¿Es la farmacia? (pregunta)", en: "Is this the pharmacy? (question)" },
        { ru: "Это не аптека. (negativo)", es: "Esto no es la farmacia. (negativo)", en: "This is not the pharmacy. (negative)" },
        { ru: "—Это метро? —Нет, это не метро, это аптека.", es: "—¿Es el metro? —No, esto no es el metro, es la farmacia.", en: "—Is this the metro? —No, this isn't the metro, it's the pharmacy." },
        { ru: "Это не аптека, а метро.", es: "Esto no es la farmacia, sino el metro.", en: "This is not the pharmacy, but the metro." },
        { ru: "Ивана нет.", es: "Iván no está. (ausencia)", en: "Ivan is not here. (absence)" },
      ],
      microCheck: [
        {
          prompt: { es: "Completa con la negación.", en: "Complete with the negation." },
          ru: "Это ___ аптека.",
          options: ["не", "нет", "ни", "а"],
          answer: "не",
          explanation: { es: "Regla: «не» es la partícula que se pone delante de la palabra negada, escrita separada: aquí niega el sustantivo «аптека».\nAsí se ve: «Это не аптека.»", en: "Rule: 'не' is the particle placed before the negated word, written separately: here it negates the noun 'аптека'.\nLike this: 'Это не аптека.'" },
          trap: { es: "Ojo: «нет» es respuesta «no» o ausencia, no niega una palabra dentro de la frase; «ни» no aparece en el Урок 4 y «а» es la conjunción «sino».", en: "Watch out: 'нет' is the 'no' reply or absence, it does not negate a word inside the sentence; 'ни' does not appear in Lesson 4 and 'а' is the 'but' conjunction." },
          point: 1,
        },
        {
          prompt: { es: "Completa la respuesta («no»).", en: "Complete the reply ('no')." },
          ru: "—___",
          options: ["Нет", "Не", "Нет, не", "А"],
          answer: "Нет",
          explanation: { es: "Regla: la respuesta independiente «no» se dice «Нет», con mayúscula al empezar la frase.\nAsí se ve: «—Это аптека? —Нет.»", en: "Rule: the standalone reply 'no' is 'Нет', capitalised at the start of the line.\nLike this: '—Это аптека? —Нет.'" },
          trap: { es: "Ojo: «Не» no responde: niega una palabra dentro de la frase; «Нет, не» sería una respuesta doble y «А» significa «sino», no «no».", en: "Watch out: 'Не' does not reply: it negates a word inside the sentence; 'Нет, не' would be a double reply and 'А' means 'but', not 'no'." },
          point: 2,
        },
        {
          prompt: { es: "Completa: «Esto no es una farmacia». ¿Cuál está bien escrita?", en: "Complete: 'This is not a pharmacy'. Which one is written correctly?" },
          ru: "Это аптека.",
          options: ["Это не аптека.", "Это нет аптека.", "Это ни аптека.", "Это не аптеки."],
          answer: "Это не аптека.",
          explanation: { es: "Regla: para negar, «не» va delante de la palabra negada, como una palabra más de la frase, y el sustantivo sigue en nominativo: «Это не аптека».\nAsí se ve: «Это не аптека.»", en: "Rule: to negate, 'не' goes in front of the word it negates, as one more word of the sentence, and the noun stays in the nominative: 'Это не аптека'.\nLike this: 'Это не аптека.'" },
          trap: { es: "Ojo: «нет» no niega dentro de la frase (es la respuesta «no» o la ausencia), «ни» no es la negación de esta frase y tras «не» el nombre no cambia de caso: «аптека», no «аптеки».", en: "Watch out: 'нет' does not negate inside a sentence (it is the reply 'no' or absence), 'ни' is not the negation of this sentence, and after 'не' the noun does not change case: 'аптека', not 'аптеки'." },
          point: 1,
        },
        {
          prompt: { es: "Completa con la conjunción.", en: "Complete with the conjunction." },
          ru: "Это не аптека, ___ метро.",
          options: ["а", "и", "но", "или"],
          answer: "а",
          explanation: { es: "Regla: la oposición «no X, sino Y» se dice con «не» delante del primer sustantivo y «а» delante del segundo: «а» es la conjunción contrastiva.\nAsí se ve: «Это не аптека, а метро.»", en: "Rule: the opposition 'not X, but Y' is said with 'не' before the first noun and 'а' before the second: 'а' is the contrastive conjunction.\nLike this: 'Это не аптека, а метро.'" },
          trap: { es: "Ojo: «и» simplemente añade («y»), «но» marca un contraste fuerte pero no sirve para «no X, sino Y» y «или» significa «o».", en: "Watch out: 'и' simply adds ('and'), 'но' marks a strong contrast but does not serve for 'not X, but Y', and 'или' means 'or'." },
          point: 5,
        },
        {
          prompt: { es: "Completa la respuesta (la respuesta es sí).", en: "Complete the reply (the answer is yes)." },
          ru: "— Это аптека? — ___.",
          options: ["Да, это аптека.", "Да, это метро.", "Нет, это не аптека.", "Не, это аптека."],
          answer: "Да, это аптека.",
          explanation: { es: "Regla: la respuesta afirmativa repite la afirmación con punto final: el triple de «Это» es «Это аптека.» (afirmativo), «Это аптека?» (pregunta) y «Это не аптека.» (negativo).\nAsí se ve: «Да, это аптека.»", en: "Rule: the affirmative reply repeats the statement with a full stop: the 'Это' triple is 'Это аптека.' (affirmative), 'Это аптека?' (question) and 'Это не аптека.' (negative).\nLike this: 'Да, это аптека.'" },
          trap: { es: "Ojo: la respuesta es sí: «Нет, это не аптека.» dice lo contrario; «Не» no sirve de respuesta y «Да, это метро.» identifica el metro, no la farmacia.", en: "Watch out: the answer is yes: 'Нет, это не аптека.' says the opposite; 'Не' does not work as a reply and 'Да, это метро.' identifies the metro, not the pharmacy." },
          point: 4,
        },
        {
          prompt: { es: "Completa: «Iván no está».", en: "Complete: 'Ivan is not here'." },
          ru: "Ивана ___",
          options: ["нет", "не", "ни", "а"],
          answer: "нет",
          explanation: { es: "Regla: la ausencia («X no está») se niega con «нет»: «Ивана нет».\nAsí se ve: «Ивана нет.»", en: "Rule: absence ('X is not here') is negated with 'нет': 'Ивана нет'.\nLike this: 'Ивана нет.'" },
          trap: { es: "Ojo: «не» niega una palabra dentro de la frase y delante de «Ивана» no diría que no está; «ни» y «а» no son negaciones de ausencia.", en: "Watch out: 'не' negates a word inside the sentence and before 'Ивана' it would not say he is absent; 'ни' and 'а' are not negations of absence." },
          point: 3,
        },
        {
          prompt: { es: "Completa la respuesta.", en: "Complete the reply." },
          ru: "—Это метро? —___, это не метро.",
          options: ["Нет", "Не", "Ни", "Да"],
          answer: "Нет",
          explanation: { es: "Regla: la respuesta «no» va con «Нет», y el «не» que niega el sustantivo ya está escrito en la frase.\nAsí se ve: «—Это метро? —Нет, это не метро.»", en: "Rule: the 'no' reply takes 'Нет', and the 'не' negating the noun is already written in the sentence.\nLike this: '—Это метро? —Нет, это не метро.'" },
          trap: { es: "Ojo: «Не» no sirve como respuesta: niega una palabra dentro de la frase, y aquí el «не» ya está delante de «метро».", en: "Watch out: 'Не' does not work as a reply: it negates a word inside the sentence, and here the 'не' is already before 'метро'." },
          point: 6,
        },
      ],
      // Sin linkTheory: «нет» + genitivo llega en Урок 12 (mencionado en why)
    },

    // ---- 4.2 «Где?» (pregunta de lugar) ----
    {
      id: "l4-where",
      ruleStructured: {
        lead: { es: "«Где?» = palabra interrogativa de lugar (¿dónde?): «Где аптека?», «Где метро?». En Урок 4, «Где + sustantivo (nominativo como bloque)»; respuestas «Здесь / Тут» (aquí) y «Там» (allí). El caso preposicional («в аптеке») llega en Урок 8.", en: "'Где?' = question word for place (where?): 'Где аптека?', 'Где метро?'. In Lesson 4, 'Где + noun (nominative as block)'; answers 'Здесь / Тут' (here) and 'Там' (there). The prepositional case ('в аптеке') arrives in Lesson 8." },
        points: [
          { tag: { es: "Где? (lugar)", en: "Где? (place)" }, text: { es: "«Где аптека?» (¿dónde está la farmacia?), «Где метро?», «Где Иван?».", en: "'Где аптека?' (where is the pharmacy), 'Где метро?', 'Где Иван?'." } },
          { tag: { es: "nominativo (bloque)", en: "nominative (block)" }, text: { es: "Урок 4: «Где + sustantivo (nominativo)»; sin preposición ni caso aún.", en: "Lesson 4: 'Где + noun (nominative)'; no preposition or case yet." } },
          { tag: { es: "Здесь / Тут", en: "Здесь / Тут" }, text: { es: "«Здесь» (aquí, formal) / «Тут» (aquí, coloquial): «Аптека тут.»", en: "'Здесь' (here, formal) / 'Тут' (here, colloquial): 'Аптека тут.'" } },
          { tag: { es: "Там", en: "Там" }, text: { es: "«Там» (allí): «Метро там.»", en: "'Там' (there): 'Метро там.'" } },
          { tag: { es: "= Урок 1", en: "= Lesson 1" }, text: { es: "«Где» es palabra interrogativa (como «Кто?/Что?» del Урок 2); la pregunta «Где + X?» no necesita «Это».", en: "'Где' is a question word (like 'Кто?/Что?' from Lesson 2); the question 'Где + X?' needs no 'Это'." } },
          { tag: { es: "→ Урок 8", en: "→ Lesson 8" }, text: { es: "En Урок 8, «Где?» se desarrolla con caso preposicional: «Где вы живёте? — В Москве».", en: "In Lesson 8, 'Где?' develops with prepositional case: 'Где вы живёте? — В Москве'." } },
        ],
      },
      title: {
        es: "«Где?» (¿dónde?): pregunta de lugar + Здесь/Тут/Там",
        en: "«Где?» (where?): location question + Здесь/Тут/Там",
      },
      rule: {
        es: "El Урок 4 introduce la pregunta de lugar con la palabra interrogativa «Где» (¿dónde?), que se construye de manera sencilla en este nivel: «Где» + sustantivo en nominativo, como un bloque, sin preposición ni caso marcado todavía. Así, «Где аптека?» pregunta dónde está la farmacia, «Где метро?» dónde está el metro, «Где Иван?» dónde está Iván, y «Где Анна?» dónde está Ana. La pregunta «Где + X?» es una pregunta con palabra interrogativa (como «Кто это?» del Урок 2), de modo que no necesita «Это» ni entonación ИК-3 ascendente sobre una palabra dudosa: la palabra interrogativa «Где» al inicio marca ya el carácter de pregunta, con entonación ИК-2 (descendente, centro en «Где») propia de las preguntas con palabra interrogativa. Las respuestas típicas del Урок 4 son los adverbios de lugar «Здесь» (aquí, forma estándar), «Тут» (aquí, forma coloquial) y «Там» (allí, allí): «—Где аптека? —Аптека здесь» (o «Аптека тут»), «—Где метро? —Метро там». Estos adverbios permiten ya localizar sin recurrir al caso, y conviene memorizar la pareja «Здесь/Тут» (aquí) frente a «Там» (allí) como los dos polos de la localización básica. Es importante señalar que el Урок 4 trabaja «Где» en su forma más simple, como bloque con nominativo, y que el desarrollo pleno de la localización con el caso preposicional («в аптеке», «в Москве», «на уроке») llega en el Урок 8, cuando se introducen las preposiciones «в» y «на» con el sexto caso; ahí «Где вы живёте? — В Москве» mostrará la forma marcada. Por ahora, el alumno maneja «Где + sustantivo?» y «Здесь/Тут/Там», que bastan para preguntar y responder sobre localización en el nivel A1 inicial, y que preparan el terreno para el caso preposicional posterior.",
        en: "Lesson 4 introduces the location question with the question word 'Где' (where?), built simply at this level: 'Где' + noun in the nominative, as a block, with no preposition or marked case yet. Thus, 'Где аптека?' asks where the pharmacy is, 'Где метро?' where the metro is, 'Где Иван?' where Ivan is, and 'Где Анна?' where Anna is. The question 'Где + X?' is a question with a question word (like 'Кто это?' from Lesson 2), so it needs neither 'Это' nor ИК-3 ascending intonation on a doubtful word: the question word 'Где' at the start already marks the question character, with ИК-2 intonation (descending, center on 'Где') typical of questions with a question word. Typical Lesson 4 answers are the adverbs of place 'Здесь' (here, standard form), 'Тут' (here, colloquial form) and 'Там' (there): '—Где аптека? —Аптека здесь' (or 'Аптека тут'), '—Где метро? —Метро там'. These adverbs already allow locating without resorting to case, and it is worth memorizing the pair 'Здесь/Тут' (here) versus 'Там' (there) as the two poles of basic location. It is important to note that Lesson 4 works 'Где' in its simplest form, as a block with the nominative, and that the full development of location with the prepositional case ('в аптеке', 'в Москве', 'на уроке') arrives in Lesson 8, when the prepositions 'в' and 'на' with the sixth case are introduced; there 'Где вы живёте? — В Москве' will show the marked form. For now, the learner handles 'Где + noun?' and 'Здесь/Тут/Там', which suffice to ask and answer about location at the initial A1 level, and which prepare the ground for the later prepositional case.",
      },
      why: {
        es: "Fíjate en lo que haces en español: para preguntar por un lugar metes el verbo «estar» —«¿dónde está la farmacia?»— y para responder lo vuelves a meter —«está aquí», «está allí»—. El ruso te ahorra ese verbo: «Где аптека?» se traduce literalmente como «¿dónde farmacia?», sin verbo, porque la palabra «Где» ya lleva dentro el significado de lugar y no necesita que «estar» lo confirme. Y la respuesta «Аптека тут» / «Метро там» funciona igual: el adverbio «тут/там» basta, como si dijeras «la farmacia, aquí» y se entendiera. Es el mismo truco que con «жарко»: el adverbio hace de predicado sin verbo.\n\nLo inevitable: «Здесь/Тут/Там» son tus «aquí/acá/allí», y el ruso tiene los mismos tres grados que tú (aquí formal / acá coloquial / allí). La pregunta «Где аптека?» no lleva «Это» porque «Где» ya es palabra interrogativa — igual que en español «¿dónde está?» no necesita «¿es dónde?». Y el caso preposicional («в аптеке») llega en el Урок 8: ahí el ruso hará lo que el español hace con «en» («en la farmacia»), meter una preposición. Por ahora, sin preposición, basta «Где + sustantivo?».",
        en: "Notice what you do in Spanish: to ask about a place you put in the verb «estar» —«¿dónde está la farmacia?»— and to answer you put it in again —«está aquí», «está allí»—. Russian saves you that verb: «Где аптека?» translates literally as «where pharmacy?», with no verb, because the word «Где» already carries the locative meaning inside it and needs no «estar» to confirm it. And the answer «Аптека тут» / «Метро там» works the same: the adverb «тут/там» suffices, as if you said «the pharmacy, here» and it were understood. It's the same trick as with «жарко»: the adverb is the predicate with no verb.\n\nThe inevitable part: «Здесь/Тут/Там» are your «aquí/acá/allí», and Russian has the same three degrees you do (formal here / colloquial here / there). The question «Где аптека?» takes no «Это» because «Где» is itself a question word — just as in Spanish «¿dónde está?» needs no «¿es dónde?». And the prepositional case («в аптеке») arrives in Lesson 8: there Russian will do what Spanish does with «en» («en la farmacia»), inserting a preposition. For now, with no preposition, «Где + noun?» suffices.",
      },
      table: {
        caption: {
          es: "«Где?» (Урок 4): bloque nominativo + respuestas Здесь/Тут/Там",
          en: "«Где?» (Lesson 4): nominative block + answers Здесь/Тут/Там",
        },
        headers: [
          { es: "forma", en: "form" },
          { es: "función", en: "function" },
          { es: "entonación", en: "intonation" },
          { es: "ejemplo", en: "example" },
        ],
        rows: [
          { label: { es: "Где + sust.", en: "Где + noun" }, cells: ["pregunta de lugar", "ИК-2 (descendente)", "Где аптека? / Где метро?"] },
          { label: { es: "Здесь / Тут", en: "Здесь / Тут" }, cells: ["respuesta: aquí", "—", "Аптека здесь. / Аптека тут."] },
          { label: { es: "Там", en: "Там" }, cells: ["respuesta: allí", "—", "Метро там."] },
        ],
      },
      examples: [
        { ru: "Где аптека?", es: "¿Dónde está la farmacia?", en: "Where is the pharmacy?" },
        { ru: "Где метро?", es: "¿Dónde está el metro?", en: "Where is the metro?" },
        { ru: "Где Иван?", es: "¿Dónde está Iván?", en: "Where is Ivan?" },
        { ru: "—Где аптека? —Аптека тут.", es: "—¿Dónde está la farmacia? —La farmacia está aquí.", en: "—Where is the pharmacy? —The pharmacy is here." },
        { ru: "—Где метро? —Метро там.", es: "—¿Dónde está el metro? —El metro está allí.", en: "—Where is the metro? —The metro is there." },
        { ru: "Где Анна? —Она здесь.", es: "¿Dónde está Ana? —Está aquí.", en: "Where is Anna? —She is here." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa la pregunta («¿dónde está la farmacia?»).", en: "Complete the question ('where is the pharmacy?')." },
          ru: "___ аптека?",
          options: ["Где", "Это", "Тут", "Там"],
          answer: "Где",
          explanation: { es: "Regla: «Где» es la palabra interrogativa de lugar: pregunta «¿dónde?».\nAsí se ve: «Где аптека?»", en: "Rule: 'Где' is the question word for place: it asks 'where?'.\nLike this: 'Где аптека?'" },
          trap: { es: "Ojo: «Это аптека?» pregunta qué es, y «Тут аптека?» y «Там аптека?» preguntan si está aquí o allí: solo «Где» pide el lugar.", en: "Watch out: 'Это аптека?' asks what it is, and 'Тут аптека?' and 'Там аптека?' ask whether it is here or there: only 'Где' asks for the place." },
          point: 1,
        },
        {
          prompt: { es: "Completa la respuesta («allí»).", en: "Complete the reply ('over there')." },
          ru: "Метро ___",
          options: ["там", "тут", "здесь", "где"],
          answer: "там",
          explanation: { es: "Regla: «там» significa «allí»: responde dónde está algo que está lejos.\nAsí se ve: «Метро там.»", en: "Rule: 'там' means 'there': it answers where something far away is.\nLike this: 'Метро там.'" },
          trap: { es: "Ojo: «тут» y «здесь» significan «aquí», lo contrario; «где» pregunta el lugar y no sirve de respuesta.", en: "Watch out: 'тут' and 'здесь' mean 'here', the opposite; 'где' asks for the place and does not work as a reply." },
          point: 4,
        },
        {
          prompt: { es: "Completa la respuesta («aquí»).", en: "Complete the reply ('here')." },
          ru: "Она ___",
          options: ["здесь", "там", "где", "когда"],
          answer: "здесь",
          explanation: { es: "Regla: «здесь» significa «aquí» (forma estándar); su equivalente coloquial es «тут».\nAsí se ve: «Она здесь.»", en: "Rule: 'здесь' means 'here' (standard form); its colloquial equivalent is 'тут'.\nLike this: 'Она здесь.'" },
          trap: { es: "Ojo: «там» es «allí»; «где» pregunta «¿dónde?» y «когда» pregunta «¿cuándo?»: ninguna responde «aquí».", en: "Watch out: 'там' is 'there'; 'где' asks 'where?' and 'когда' asks 'when?': neither answers 'here'." },
          point: 3,
        },
        {
          prompt: { es: "¿Cuál es la pregunta correcta? («¿dónde está la farmacia?»)", en: "Which question is correct? ('where is the pharmacy?')" },
          ru: "— ___",
          options: ["Где аптека?", "Где это аптека?", "Это где аптека?", "Аптека где это?"],
          answer: "Где аптека?",
          explanation: { es: "Regla: «Где» ya es palabra interrogativa, así que la pregunta no necesita «Это»: «Где аптека?».\nAsí se ve: «Где аптека.»", en: "Rule: 'Где' is already a question word, so the question needs no 'Это': 'Где аптека?'.\nLike this: 'Где аптека.'" },
          trap: { es: "Ojo: «Где это аптека?» sobra el «Это»; «Это где аптека?» y «Аптека где это?» rompen el orden, porque la palabra interrogativa va primero.", en: "Watch out: 'Где это аптека?' has an unnecessary 'Это'; 'Это где аптека?' and 'Аптека где это?' break the order, because the question word comes first." },
          point: 5,
        },
        {
          prompt: { es: "Distingue: «Где аптека?» vs «Это аптека?».", en: "Distinguish: 'Где аптека?' vs 'Это аптека?'." },
          ru: "Где / Это",
          options: ["«Где» = lugar; «Это» = identificación", "«Где» = identificación; «Это» = lugar", "«Где» = lugar; «Это» = lugar", "«Где» = identificación; «Это» = identificación"],
          answer: "«Где» = lugar; «Это» = identificación",
          explanation: { es: "Regla: «Где» pregunta el lugar y «Это» pregunta la identificación: cada palabra tiene su papel.\nAsí se ve: «Где (lugar): Где аптека? / Esto (identificación): Это аптека?»", en: "Rule: 'Где' asks for the place and 'Это' asks for the identification: each word has its role.\nLike this: 'Где (lugar): Где аптека? / Esto (identificación): Это аптека?'" },
          trap: { es: "Ojo: decir que ambas preguntan lo mismo (las dos lugar o las dos identificación) borra la diferencia entre las dos preguntas.", en: "Watch out: saying both ask the same thing (both place or both identification) erases the difference between the two questions." },
          point: 1,
        },
        {
          prompt: { es: "¿Qué caso usa «Где + sustantivo» en el Урок 4?", en: "What case does 'Где + noun' use in Lesson 4?" },
          ru: "Где аптека?",
          options: ["nominativo", "preposicional", "acusativo", "genitivo"],
          answer: "nominativo",
          explanation: { es: "Regla: en el Урок 4 «Где» va con el sustantivo en nominativo, como un bloque, sin preposición ni caso.\nAsí se ve: «Где аптека (nominativo).»", en: "Rule: in Lesson 4 'Где' takes the noun in the nominative, as a block, with no preposition or case.\nLike this: 'Где аптека (nominativo).'" },
          trap: { es: "Ojo: el caso preposicional («в аптеке») llega en el Урок 8; el acusativo y el genitivo no se usan en esta pregunta.", en: "Watch out: the prepositional case ('в аптеке') arrives in Lesson 8; the accusative and the genitive are not used in this question." },
          point: 2,
        },
        {
          prompt: { es: "¿Qué lleva la pregunta de lugar en el Урок 4?", en: "What does the location question take in Lesson 4?" },
          ru: "Где аптека? (Урок 4)",
          options: ["sin preposición", "con «в»", "con «на»", "con «у»"],
          answer: "sin preposición",
          explanation: { es: "Regla: en el Урок 4 «Где» va con el sustantivo solo, sin preposición: «Где аптека?».\nAsí se ve: «Где аптека (sin preposición).»", en: "Rule: in Lesson 4 'Где' takes the bare noun, with no preposition: 'Где аптека?'.\nLike this: 'Где аптека (sin preposición).'" },
          trap: { es: "Ojo: las preposiciones «в» y «на» con el caso preposicional llegan en el Урок 8: «в аптеке».", en: "Watch out: the prepositions 'в' and 'на' with the prepositional case arrive in Lesson 8: 'в аптеке'." },
          point: 6,
        },
      ],
      // Sin linkTheory: el caso preposicional con «Где» llega en Урок 8 (mencionado en why)
    },

    // ---- 4.3 Императив: Дай(те)! / Скажи(те)! ----
    {
      id: "l4-imperative",
      ruleStructured: {
        lead: { es: "Императив (повелительное наклонение): formas tú/usted. «Дай!» (da, tú) / «Дайте!» (dé, usted) del verbo «дать»; «Скажи!» (di, tú) / «Скажите!» (diga, usted) del verbo «сказать». Desinencias -й/-йте (Дай/Дайте) y -и/-ите (Скажи/Скажите); paralelo a ты/вы del Урок 3. Objeto: «Дай(те), пожалуйста, ручку.»", en: "Imperative (повелительное наклонение): tú/usted forms. 'Дай!' (give, tú) / 'Дайте!' (give, usted) from the verb 'дать'; 'Скажи!' (say, tú) / 'Скажите!' (say, usted) from 'сказать'. Endings -й/-йте (Дай/Дайте) and -и/-ите (Скажи/Скажите); parallel to ты/вы from Lesson 3. Object: 'Дай(те), пожалуйста, ручку.'" },
        points: [
          { tag: { es: "Дай / Дайте", en: "Дай / Дайте" }, text: { es: "Del verbo «дать» (dar): «Дай!» (tú), «Дайте!» (usted/plural).", en: "From the verb 'дать' (to give): 'Дай!' (tú), 'Дайте!' (usted/plural)." } },
          { tag: { es: "Скажи / Скажите", en: "Скажи / Скажите" }, text: { es: "Del verbo «сказать» (decir): «Скажи!» (tú), «Скажите!» (usted).", en: "From the verb 'сказать' (to say): 'Скажи!' (tú), 'Скажите!' (usted)." } },
          { tag: { es: "-й / -йте", en: "-й / -йте" }, text: { es: "Desinencias tú/usted: -й (Дай) / -йте (Дайте); añaden -те para el formal/plural.", en: "Tú/usted endings: -й (Дай) / -йте (Дайте); they add -те for formal/plural." } },
          { tag: { es: "-и / -ите", en: "-и / -ите" }, text: { es: "Otra desinencia: -и (Скажи) / -ите (Скажите); verbos como «сказать» usan -и/-ите.", en: "Another ending: -и (Скажи) / -ите (Скажите); verbs like 'сказать' use -и/-ите." } },
          { tag: { es: "tú / usted", en: "tú / usted" }, text: { es: "Paralelo a ты/вы (Урок 3): «Дай» (tú, informal) ↔ «Дайте» (usted, formal).", en: "Parallel to ты/вы (Lesson 3): 'Дай' (tú, informal) ↔ 'Дайте' (usted, formal)." } },
          { tag: { es: "objeto + пожалуйста", en: "object + пожалуйста" }, text: { es: "«Дай(те), пожалуйста, ручку.» (ручка→ручку acus.); «пожалуйста» = por favor, antepuesto o pospuesto.", en: "'Дай(те), пожалуйста, ручку.' (ручка→ручку acc.); 'пожалуйста' = please, before or after." } },
        ],
      },
      title: {
        es: "Императив: Дай(те)! / Скажи(те)! (tú/usted, -й/-йте)",
        en: "Imperative: Дай(те)! / Скажи(те)! (tú/usted, -й/-йте)",
      },
      rule: {
        es: "El Урок 4 introduce el imperativo ruso (повелительное наклонение), el modo que ordena, pide o sugiere, y lo hace con dos verbos de alta frecuencia que conviene memorizar como bloques: «дать» (dar) y «сказать» (decir). Del verbo «дать» se forman «Дай!» (da, tú informal) y «Дайте!» (dé, usted formal o plural); del verbo «сказать» se forman «Скажи!» (di, tú) y «Скажите!» (diga, usted). La oposición tú/usted es la misma que la de los pronombres «ты/вы» del Урок 3: la forma de tú es la base simple (Дай, Скажи) y la forma de usted añade «-те» (Дайте, Скажите), de modo que el sufijo «-те» es la marca del tratamiento formal o plural en el imperativo, igual que «вы» lo es en los pronombres. Las desinencias del imperativo que el Урок 4 muestra son dos: «-й/-йте» (para «дать»: Дай/Дайте) y «-и/-ите» (para «сказать»: Скажи/Скажите); la elección de la desinencia depende del verbo y se aprenderá caso a caso, pero el patrón tú-sin-«-те» / usted-con-«-те» es constante. El imperativo se usa con un objeto cuando se pide algo: «Дай, пожалуйста, ручку» (Dame, por favor, el bolígrafo) o «Дайте, пожалуйста, ручку» (Déme, por favor, el bolígrafo), donde «ручку» es la forma de acusativo de «ручка» (pluma, femenino en -а → acusativo -у: ручка→ручку); el Урок 4 enseña este objeto como un bloque fijo, y el acusativo pleno con su declinación se introduce en el Урок 7. Para la cortesía, «пожалуйста» (por favor) puede ir al principio, en medio o al final de la orden-petición: «Пожалуйста, дайте ручку», «Дайте, пожалуйста, ручку», «Дайте ручку, пожалуйста», todas equivalentes y correctas. El imperativo formal «Скажите, пожалуйста, где метро?» (Dígame, por favor, ¿dónde está el metro?) combina ya tres piezas del Урок 4 —imperativo, «пожалуйста» y «Где?»— en una petición educada típica de un extranjero que pregunta por un lugar, y muestra cómo las piezas se acumulan en un enunciado comunicativo útil desde el primer momento.",
        en: "Lesson 4 introduces the Russian imperative (повелительное наклонение), the mood that orders, requests or suggests, and does so with two high-frequency verbs worth memorizing as blocks: 'дать' (to give) and 'сказать' (to say). From the verb 'дать' are formed 'Дай!' (give, tú informal) and 'Дайте!' (give, usted formal or plural); from the verb 'сказать' are formed 'Скажи!' (say, tú) and 'Скажите!' (say, usted). The tú/usted opposition is the same as that of the pronouns 'ты/вы' from Lesson 3: the tú form is the simple base (Дай, Скажи) and the usted form adds '-те' (Дайте, Скажите), so the suffix '-те' is the mark of formal or plural address in the imperative, just as 'вы' is in pronouns. The imperative endings Lesson 4 shows are two: '-й/-йте' (for 'дать': Дай/Дайте) and '-и/-ите' (for 'сказать': Скажи/Скажите); the choice of ending depends on the verb and will be learned case by case, but the pattern tú-without-'-те' / usted-with-'-те' is constant. The imperative is used with an object when something is requested: 'Дай, пожалуйста, ручку' (Give me, please, the pen) or 'Дайте, пожалуйста, ручку' (Give me, please, the pen), where 'ручку' is the accusative form of 'ручка' (pen, feminine in -а → accusative -у: ручка→ручку); Lesson 4 teaches this object as a fixed block, and the full accusative with its declension is introduced in Lesson 7. For politeness, 'пожалуйста' (please) can go at the beginning, middle or end of the order-request: 'Пожалуйста, дайте ручку', 'Дайте, пожалуйста, ручку', 'Дайте ручку, пожалуйста', all equivalent and correct. The formal imperative 'Скажите, пожалуйста, где метро?' (Tell me, please, where is the metro?) already combines three pieces of Lesson 4 —imperative, 'пожалуйста' and 'Где?'— in a polite request typical of a foreigner asking for a place, and shows how the pieces accumulate in a communicative utterance useful from the first moment.",
      },
      why: {
        es: "Lo que hace el ruso aquí es lo que tú haces cada vez que das una orden con cortesía: separar la orden del trato. En español tú tienes «da» (tú) y «dé» (usted), «di» (tú) y «diga» (usted): al pasar de tú a usted cambias la forma entera del verbo (de hecho usas el subjuntivo: «que usted dé», «que usted diga»). El ruso hace el mismo trabajo pero con un sufijo: la forma de tú es la base («Дай», «Скажи») y al añadir «-те» («Дайте», «Скажите») la conviertes en usted. Es exactamente tu «da/dé» y «di/diga» — mismo corte mental entre el informal y el formal, solo que tú lo resuelves cambiando la palabra y el ruso añadiendo una piecita al final.\n\nLo inevitable: «пожалуйста» tiene posición libre porque es tu «por favor» con posición libre: «por favor, dame el boli» / «dame el boli, por favor» / «dame, por favor, el boli» — las tres funcionan en español, y las tres funcionan en ruso. Y el objeto «ручку» es tu «el bolígrafo»: lo que pides va detrás del verbo, igual. El acusativo pleno llega en el Урок 7; aquí lo usas como bloque fijo, como cuando aprendiste «dame el boli» antes de saber que «boli» era un objeto directo.",
        en: "What Russian does here is what you do every time you give a polite command: it separates the order from the address. In Spanish you have «da» (tú) and «dé» (usted), «di» (tú) and «diga» (usted): to go from tú to usted you change the whole verb form (in fact you switch to the subjunctive: «que usted dé», «que usted diga»). Russian does the same job but with a suffix: the tú form is the base («Дай», «Скажи») and by adding «-те» («Дайте», «Скажите») you turn it into usted. It is exactly your «da/dé» and «di/diga» — same mental cut between informal and formal, only you solve it by changing the word and Russian by adding a little piece at the end.\n\nThe inevitable part: «пожалуйста» has free position because it is your «por favor» with free position: «por favor, dame el boli» / «dame el boli, por favor» / «dame, por favor, el boli» — all three work in Spanish, and all three work in Russian. And the object «ручку» is your «el bolígrafo»: what you ask for goes after the verb, the same. The full accusative arrives in Lesson 7; here you use it as a fixed block, like when you learned «dame el boli» before knowing «boli» was a direct object.",
      },
      table: {
        caption: {
          es: "Императив (Урок 4): Дай(те) / Скажи(те), tú/usted (-й/-йте, -и/-ите)",
          en: "Imperative (Lesson 4): Дай(те) / Скажи(те), tú/usted (-й/-йте, -и/-ите)",
        },
        headers: [
          { es: "verbo (inf.)", en: "verb (inf.)" },
          { es: "tú (informal)", en: "tú (informal)" },
          { es: "usted (formal/pl)", en: "usted (formal/pl)" },
          { es: "desinencia", en: "ending" },
        ],
        rows: [
          { label: { es: "дать (dar)", en: "дать (give)" }, cells: ["Дай!", "Дайте!", "-й / -йте"] },
          { label: { es: "сказать (decir)", en: "сказать (say)" }, cells: ["Скажи!", "Скажите!", "-и / -ите"] },
        ],
      },
      examples: [
        { ru: "Дай, пожалуйста, ручку.", es: "Dame, por favor, el bolígrafo. (tú)", en: "Give me the pen, please. (tú)" },
        { ru: "Дайте, пожалуйста, ручку.", es: "Déme, por favor, el bolígrafo. (usted)", en: "Give me the pen, please. (usted)" },
        { ru: "Скажи, пожалуйста.", es: "Di, por favor. (tú)", en: "Say/Tell, please. (tú)" },
        { ru: "Скажите, пожалуйста, где метро?", es: "Dígame, por favor, ¿dónde está el metro? (usted)", en: "Tell me, please, where is the metro? (usted)" },
        { ru: "Дай книгу.", es: "Da el libro. (tú)", en: "Give the book. (tú)" },
        { ru: "Дайте кофе, пожалуйста.", es: "Déme un café, por favor. (usted)", en: "Give me a coffee, please. (usted)" },
      ],
      microCheck: [
        {
          prompt: { es: "Completa el imperativo (usted: «déme»).", en: "Complete the imperative (formal: 'give me')." },
          ru: "___, пожалуйста, ручку.",
          options: ["Дайте", "Дай", "Скажи", "Скажите"],
          answer: "Дайте",
          explanation: { es: "Regla: el imperativo de usted añade «-те» a la base de tú: de «дать» sale «Дайте».\nAsí se ve: «Дайте, пожалуйста, ручку.»", en: "Rule: the usted imperative adds '-те' to the tú base: from 'дать' comes 'Дайте'.\nLike this: 'Дайте, пожалуйста, ручку.'" },
          trap: { es: "Ojo: «Дай» es la forma de tú; «Скажи» y «Скажите» son del verbo «сказать» (decir), no de «дать» (dar).", en: "Watch out: 'Дай' is the tú form; 'Скажи' and 'Скажите' belong to the verb 'сказать' (to say), not 'дать' (to give)." },
          point: 1,
        },
        {
          prompt: { es: "Completa el imperativo (tú: «dame»).", en: "Complete the imperative (informal: 'give me')." },
          ru: "___, пожалуйста, ручку.",
          options: ["Дай", "Дайте", "Скажи", "Скажите"],
          answer: "Дай",
          explanation: { es: "Regla: con «tú» el imperativo se queda en la base, sin «-те»: la misma oposición informal y formal que «ты» y «вы».\nAsí se ve: «Дай, пожалуйста, ручку.»", en: "Rule: with 'tú' the imperative stays on the base, without '-те': the same informal and formal opposition as 'ты' and 'вы'.\nLike this: 'Дай, пожалуйста, ручку.'" },
          trap: { es: "Ojo: «Дайте» es la forma de usted y no encaja con un amigo; «Скажи» significa «di» y «Скажите» significa «diga», no «dame».", en: "Watch out: 'Дайте' is the usted form and does not fit a friend; 'Скажи' means 'say' (tú) and 'Скажите' means 'say' (usted), not 'give me'." },
          point: 5,
        },
        {
          prompt: { es: "Completa el imperativo (usted: «dígame»).", en: "Complete the imperative (formal: 'tell me')." },
          ru: "___, пожалуйста, где метро?",
          options: ["Скажите", "Скажи", "Дай", "Дайте"],
          answer: "Скажите",
          explanation: { es: "Regla: el imperativo de usted de «сказать» es «Скажите», con la desinencia «-ите».\nAsí se ve: «Скажите, пожалуйста, где метро.»", en: "Rule: the usted imperative of 'сказать' is 'Скажите', with the ending '-ите'.\nLike this: 'Скажите, пожалуйста, где метро.'" },
          trap: { es: "Ojo: «Скажи» es la forma de tú; «Дай» y «Дайте» son del verbo «дать» (dar) y no significan «diga».", en: "Watch out: 'Скажи' is the tú form; 'Дай' and 'Дайте' belong to the verb 'дать' (to give) and do not mean 'say'." },
          point: 2,
        },
        {
          prompt: { es: "¿Qué marca el sufijo «-те»?", en: "What does the suffix '-те' mark?" },
          ru: "Дайте / Скажите",
          options: ["usted/plural", "tú", "pasado", "negación"],
          answer: "usted/plural",
          explanation: { es: "Regla: el sufijo «-те» marca el trato formal o el plural: se añade a la base de tú del imperativo.\nAsí se ve: «Дайте, пожалуйста, ручку (usted, plural).»", en: "Rule: the suffix '-те' marks formal or plural address: it is added to the tú base of the imperative.\nLike this: 'Дайте, пожалуйста, ручку (usted, plural).'" },
          trap: { es: "Ojo: la base sin «-те» («Дай», «Скажи») es de tú; «-те» no marca ni pasado ni negación.", en: "Watch out: the base without '-те' ('Дай', 'Скажи') is tú; '-те' marks neither past nor negation." },
          point: 3,
        },
        {
          prompt: { es: "¿«пожалуйста» va solo al final?", en: "Does 'пожалуйста' go only at the end?" },
          ru: "Дайте, пожалуйста, ручку.",
          options: ["en cualquier posición", "solo al final", "solo al inicio", "solo tras el verbo"],
          answer: "en cualquier posición",
          explanation: { es: "Regla: «пожалуйста» tiene posición libre: puede ir al inicio, en medio o al final de la petición.\nAsí se ve: «пожалуйста en cualquier posición.»", en: "Rule: 'пожалуйста' has free position: it can go at the beginning, in the middle or at the end of the request.\nLike this: 'пожалуйста en cualquier posición.'" },
          trap: { es: "Ojo: decir que va solo al final (o solo al inicio) niega las otras posiciones, que el Урок 4 da como correctas.", en: "Watch out: saying it goes only at the end (or only at the beginning) denies the other positions, which Lesson 4 gives as correct." },
          point: 6,
        },
        {
          prompt: { es: "¿Qué forma es «ручку»?", en: "What form is 'ручку'?" },
          ru: "Дай ручку.",
          options: ["acusativo", "nominativo", "genitivo", "preposicional"],
          answer: "acusativo",
          explanation: { es: "Regla: el objeto de «Дай» va en acusativo: «ручка», femenino en «-а», pasa a «ручку».\nAsí se ve: «Дай ручку (acusativo).»", en: "Rule: the object of 'Дай' goes in the accusative: 'ручка', feminine in '-а', becomes 'ручку'.\nLike this: 'Дай ручку (acusativo).'" },
          trap: { es: "Ojo: «ручка» es el nominativo, la forma del diccionario; el genitivo y el preposicional no se enseñan aquí y no encajan como objeto.", en: "Watch out: 'ручка' is the nominative, the dictionary form; the genitive and the prepositional are not taught here and do not work as the object." },
          point: 6,
        },
        {
          prompt: { es: "Completa el imperativo (tú: «di»).", en: "Complete the imperative (tú: 'say')." },
          ru: "___, пожалуйста.",
          options: ["Скажи", "Скажите", "Дай", "Дайте"],
          answer: "Скажи",
          explanation: { es: "Regla: «сказать» forma el imperativo de tú con «-и»: «Скажи», mientras que el de usted añade «-ите»: «Скажите».\nAsí se ve: «Скажи, пожалуйста.»", en: "Rule: 'сказать' forms its tú imperative with '-и': 'Скажи', while the usted form adds '-ите': 'Скажите'.\nLike this: 'Скажи, пожалуйста.'" },
          trap: { es: "Ojo: «Скажите» es la forma de usted; «Дай» y «Дайте» son del verbo «дать» y significan «da» y «dé».", en: "Watch out: 'Скажите' is the usted form; 'Дай' and 'Дайте' belong to the verb 'дать' and mean 'give'." },
          point: 4,
        },
      ],
      // Sin linkTheory: la conjugación plena llega en Урок 8; el acusativo pleno en Урок 7
    },

    // ---- 4.4 Обобщение рода + lugares + ИК-3 ----
    {
      id: "l4-places-gender",
      ruleStructured: {
        lead: { es: "Обобщение рода: consolidación del género (Урок 2) sobre el vocabulario de lugares. Reglas: cons/-й→м (дом, музей), -а/-я→ж (аптека, школа), -о/-е→с (окно); indeclinables extranjerismos -о/-е (метро, кафе, такси)→с. Pregunta sin palabra interrogativa «Это аптека?» (ИК-3).", en: "Обобщение рода: consolidation of gender (Lesson 2) on place vocabulary. Rules: cons/-й→m (дом, музей), -а/-я→f (аптека, школа), -о/-е→n (окно); indeclinable loanwords -о/-е (метро, кафе, такси)→n. Question without question word 'Это аптека?' (ИК-3)." },
        points: [
          { tag: { es: "lugares м", en: "places m" }, text: { es: "дом (casa), университет, музей, театр, магазин, стадион, класс, урок (cons/-й→м).", en: "дом (house), университет, музей, театр, магазин, стадион, класс, урок (cons/-й→m)." } },
          { tag: { es: "lugares ж", en: "places f" }, text: { es: "аптека (farmacia), школа (escuela), библиотека (biblioteca) (-а→ж).", en: "аптека (pharmacy), школа (school), библиотека (library) (-а→f)." } },
          { tag: { es: "indeclinables с", en: "indeclinable n" }, text: { es: "метро, кафе, такси (extranjerismos -о/-е/-и) → с por defecto; NO se declinan.", en: "метро, кафе, такси (loanwords -о/-е/-и) → n by default; do NOT decline." } },
          { tag: { es: "= Урок 2", en: "= Lesson 2" }, text: { es: "Mismas reglas: cons/-й→м, -а/-я→ж, -о/-е→с; excepciones varón en -а (папа, дядя).", en: "Same rules: cons/-й→m, -а/-я→f, -о/-е→n; male exceptions in -а (папа, дядя)." } },
          { tag: { es: "ИК-3 pregunta", en: "ИК-3 question" }, text: { es: "«Это аптека?» (¿es la farmacia?): pregunta sin palabra interrogativa, entonación ascendente ИК-3.", en: "'Это аптека?' (is this the pharmacy?): question without question word, ИК-3 ascending intonation." } },
          { tag: { es: "Это + sust.", en: "Это + noun" }, text: { es: "«Это метро.» (identificación, Это invariable del Урок 1, incluso con indeclinables).", en: "'Это метро.' (identification, invariable Это from Lesson 1, even with indeclinables)." } },
        ],
      },
      title: {
        es: "Обобщение рода + lugares: «Это аптека? Где метро?» (ИК-3)",
        en: "Gender consolidation + places: 'Это аптека? Где метро?' (ИК-3)",
      },
      rule: {
        es: "El Урок 4 aprovecha el vocabulario de lugares para consolidar («обобщение») el género de los sustantivos, cuya regla se introdujo en el Урок 2. Las reglas son las mismas: los sustantivos en consonante o -й son masculinos (дом, университет, музей, театр, магазин, стадион, класс, урок); los sustantivos en -а o -я son femeninos (аптека, школа, библиотека); los sustantivos en -о o -е son neutros (окно, море). A este vocabulario se suman los indeclinables extranjerismos terminados en -о, -е o -и, como «метро» (metro), «кафе» (café) y «такси» (taxi), que no se declinan en ningún caso y cuyo género es por defecto neutro (с), de modo que se dicen «Это метро» (n), «Это кафе» (n), «Это такси» (n). La consolidación del género en el Урок 4 sirve para que el alumno aplique con soltura las reglas a los nuevos sustantivos y, sobre todo, para que entierre la excepción de los varones en -а (папа, дедушка, дядя, masculinos por sexo del Урок 2-3), que aquí no aparecen en el vocabulario de lugares pero que conviene no revivir por error. La pregunta «Это аптека?» muestra además la entonación ИК-3, propia de las preguntas sin palabra interrogativa: a diferencia de «Где аптека?» (que lleva «Где» y tiene ИК-2 descendente sobre la palabra interrogativa), «Это аптека?» no tiene palabra interrogativa y sube la entonación sobre la palabra dudosa (аптека), con un centro ascendente que marca la pregunta; el afirmativo correspondiente es «Это аптека.» con ИК-1 descendente. Así, el Урок 4 despliega tres patrones de pregunta ya disponibles: «Это аптека?» (sin palabra interrogativa, ИК-3), «Где аптека?» (con palabra interrogativa, ИК-2) y, del Урок 2, «Кто это?» (con palabra interrogativa de persona). La construcción «Это» del Урок 1, invariable, sirve para todos los sustantivos de lugar, incluidos los indeclinables: «Это аптека», «Это метро», «Это кафе», «Это школа», con «Это» sin cambios sea cual sea el género del sustantivo, porque «Это» es por sí mismo una forma neutra de identificación.",
        en: "Lesson 4 takes advantage of place vocabulary to consolidate ('обобщение') noun gender, whose rule was introduced in Lesson 2. The rules are the same: nouns in a consonant or -й are masculine (дом, университет, музей, театр, магазин, стадион, класс, урок); nouns in -а or -я are feminine (аптека, школа, библиотека); nouns in -о or -е are neuter (окно, море). This vocabulary is joined by indeclinable loanwords ending in -о, -е or -и, such as 'метро' (metro), 'кафе' (cafe) and 'такси' (taxi), which do not decline in any case and whose gender is neuter (n) by default, so one says 'Это метро' (n), 'Это кафе' (n), 'Это такси' (n). The consolidation of gender in Lesson 4 serves for the learner to fluently apply the rules to new nouns and, above all, to bury the exception of males in -а (папа, дедушка, дядя, masculine by sex from Lesson 2-3), which do not appear here in place vocabulary but should not be revived by mistake. The question 'Это аптека?' also shows the ИК-3 intonation, typical of questions without a question word: unlike 'Где аптека?' (which has 'Где' and has ИК-2 descending on the question word), 'Это аптека?' has no question word and raises the intonation on the doubtful word (аптека), with an ascending center that marks the question; the corresponding affirmative is 'Это аптека.' with ИК-1 descending. Thus, Lesson 4 displays three question patterns already available: 'Это аптека?' (without question word, ИК-3), 'Где аптека?' (with question word, ИК-2) and, from Lesson 2, 'Кто это?' (with question word for person). The 'Это' construction from Lesson 1, invariable, serves for all place nouns, including indeclinables: 'Это аптека', 'Это метро', 'Это кафе', 'Это школа', with 'Это' unchanged whatever the noun's gender, because 'Это' is itself a neutral form of identification.",
      },
      why: {
        es: "El ruso y el español asignan el género de la misma manera: por la terminación. Tú dices «el libro» (-o → masc) y «la casa» (-a → fem) sin pensar, porque tu cerebro leyó la terminación y eligió el artículo. El ruso hace exactamente eso: «дом» (consonante → masc), «аптека» (-а → fem), «окно» (-о → neutro). La terminación decide, no el significado: por eso «аптека» es fem aunque «farmacia» lo sea también — los dos cerebros leyeron la -а.\n\nLo inevitable son los extranjerismos: cuando una palabra no es rusa y acaba en -о/-е (метро, кафе, такси), el ruso hace lo que tú haces con los préstamos griegos «el problema», «el tema», «el mapa» — palabras en -a que tu cerebro reescribe como masculinas porque vienen de fuera. El ruso reescribe estas como neutras y, además, las congela: «метро» no se declina nunca, igual que «el sofá» o «el chalé» no cambian de género. «Это метро» funciona como «es el metro»: una pieza neutra de identificación («Это») que no concierta, como tu «es».",
        en: "Russian and Spanish assign gender the same way: by the ending. You say «el libro» (-o → masc) and «la casa» (-a → fem) without thinking, because your brain read the ending and picked the article. Russian does exactly that: «дом» (consonant → masc), «аптека» (-а → fem), «окно» (-о → neuter). The ending decides, not the meaning: that's why «аптека» is fem even though «farmacia» is too — both brains read the -а.\n\nThe inevitable part is loanwords: when a word isn't Russian and ends in -о/-е (метро, кафе, такси), Russian does what you do with Greek loans «el problema», «el tema», «el mapa» — words in -a that your brain rewrites as masculine because they come from outside. Russian rewrites these as neuter and, on top, freezes them: «метро» never declines, just as «el sofá» or «el chalé» don't change gender. «Это метро» works like «es el metro»: a neuter piece of identification («Это») that doesn't agree, like your «es».",
      },
      table: {
        caption: {
          es: "Lugares por género (обобщение рода) + indeclinables",
          en: "Places by gender (обобщение рода) + indeclinables",
        },
        headers: [
          { es: "género", en: "gender" },
          { es: "terminación", en: "ending" },
          { es: "lugares", en: "places" },
          { es: "ejemplo", en: "example" },
        ],
        rows: [
          { label: { es: "м", en: "m" }, cells: ["cons / -й", "дом, музей, театр, магазин", "Это музей."] },
          { label: { es: "ж", en: "f" }, cells: ["-а / -я", "аптека, школа, библиотека", "Это аптека?"] },
          { label: { es: "с", en: "n" }, cells: ["-о / -е", "окно, море", "Это окно."] },
          { label: { es: "с (indecl.)", en: "n (indecl.)" }, cells: ["-о/-е/-и extranjerismo", "метро, кафе, такси", "Это метро. (no se declina)"] },
        ],
      },
      examples: [
        { ru: "Это аптека? (ИК-3, pregunta)", es: "¿Es la farmacia? (pregunta)", en: "Is this the pharmacy? (question)" },
        { ru: "Это аптека. (ИК-1, afirmativo)", es: "Es la farmacia. (afirmativo)", en: "This is the pharmacy. (affirmative)" },
        { ru: "Это метро. (indeclinable, с)", es: "Es el metro. (indeclinable, n)", en: "This is the metro. (indeclinable, n)" },
        { ru: "Это школа? (ж, -а)", es: "¿Es la escuela?", en: "Is this the school?" },
        { ru: "Это музей. (м, consonante)", es: "Es el museo.", en: "This is the museum." },
        { ru: "Это кафе. (indeclinable, с)", es: "Es el café. (indeclinable)", en: "This is the cafe. (indeclinable)" },
      ],
      microCheck: [
        {
          prompt: { es: "¿Cuál es su género?", en: "What is its gender?" },
          ru: "аптека",
          options: ["ж", "м", "с"],
          answer: "ж",
          explanation: { es: "Regla: los sustantivos en «-а» son femeninos: «аптека» acaba en «-а» y es ж.\nAsí se ve: «Это аптека.»", en: "Rule: nouns ending in '-а' are feminine: 'аптека' ends in '-а' and is feminine.\nLike this: 'Это аптека.'" },
          trap: { es: "Ojo: el género se lee en la terminación: «-а» → ж; la consonante o «-й» → м y «-о/-е» → с son otras terminaciones.", en: "Watch out: gender is read from the ending: '-а' → feminine; a consonant or '-й' → masculine and '-о/-е' → neuter are other endings." },
          point: 2,
        },
        {
          prompt: { es: "¿Cuál es su género?", en: "What is its gender?" },
          ru: "метро",
          options: ["с", "м", "ж"],
          answer: "с",
          explanation: { es: "Regla: «метро» es un extranjerismo en «-о»: es de género neutro (с) y no se declina.\nAsí se ve: «Это метро.»", en: "Rule: 'метро' is a loanword ending in '-о': it is neuter (n) and does not decline.\nLike this: 'Это метро.'" },
          trap: { es: "Ojo: «м» y «ж» no encajan con la regla de los extranjerismos en «-о/-е/-и»; y «метро» tampoco es declinable: su forma no cambia nunca.", en: "Watch out: 'м' and 'ж' do not fit the rule for loanwords in '-о/-е/-и'; and 'метро' is not declinable either: its form never changes." },
          point: 3,
        },
        {
          prompt: { es: "¿Cuál es su género?", en: "What is its gender?" },
          ru: "музей",
          options: ["м", "ж", "с"],
          answer: "м",
          explanation: { es: "Regla: los sustantivos en consonante o en «-й» son masculinos: «музей» acaba en «-й» y es м.\nAsí se ve: «Это музей.»", en: "Rule: nouns ending in a consonant or '-й' are masculine: 'музей' ends in '-й' and is masculine.\nLike this: 'Это музей.'" },
          trap: { es: "Ojo: «-й» cuenta como masculino igual que la consonante; «-а» → ж y «-о/-е» → с son otras terminaciones.", en: "Watch out: '-й' counts as masculine like a consonant; '-а' → feminine and '-о/-е' → neuter are other endings." },
          point: 1,
        },
        {
          prompt: { es: "Completa la pregunta («¿es la farmacia?»).", en: "Complete the question ('Is it the pharmacy?')." },
          ru: "___ аптека?",
          options: ["Это", "Где", "Тут", "Там"],
          answer: "Это",
          explanation: { es: "Regla: para preguntar qué es algo sin palabra interrogativa se usa «Это» con entonación ascendente (ИК-3): «Это аптека?».\nAsí se ve: «Это аптека?»", en: "Rule: to ask what something is without a question word, use 'Это' with rising intonation (ИК-3): 'Это аптека?'.\nLike this: 'Это аптека?'" },
          trap: { es: "Ojo: «Где аптека?» pide el lugar, y «Тут аптека?» y «Там аптека?» preguntan si está aquí o allí: ninguna pregunta qué es.", en: "Watch out: 'Где аптека?' asks for the place, and 'Тут аптека?' and 'Там аптека?' ask whether it is here or there: none asks what it is." },
          point: 5,
        },
        {
          prompt: { es: "Completa la frase («el metro»).", en: "Complete the sentence ('the metro')." },
          ru: "Я иду в ___.",
          options: ["метро", "метру", "метре", "метра"],
          answer: "метро",
          explanation: { es: "Regla: «метро» es indeclinable: la forma no cambia nunca, ni siquiera detrás de una preposición.\nAsí se ve: «Я иду в метро.»", en: "Rule: 'метро' is indeclinable: its form never changes, not even after a preposition.\nLike this: 'Я иду в метро.'" },
          trap: { es: "Ojo: «метру», «метре» y «метра» no existen: el Урок 4 enseña que los extranjerismos como «метро» tienen una sola forma.", en: "Watch out: 'метру', 'метре' and 'метра' do not exist: Lesson 4 teaches that loanwords like 'метро' have a single form." },
          point: 3,
        },
        {
          prompt: { es: "¿Cuál es su género?", en: "What is its gender?" },
          ru: "кафе",
          options: ["с", "м", "ж"],
          answer: "с",
          explanation: { es: "Regla: «кафе» es un extranjerismo en «-е»: es de género neutro (с) y además indeclinable.\nAsí se ve: «Это кафе.»", en: "Rule: 'кафе' is a loanword ending in '-е': it is neuter (n) and, on top of that, indeclinable.\nLike this: 'Это кафе.'" },
          trap: { es: "Ojo: aunque acaba en «-е» como los neutros rusos, lo decisivo es que es extranjerismo: no se declina y su género es с.", en: "Watch out: even though it ends in '-е' like Russian neuters, the decisive fact is that it is a loanword: it does not decline and its gender is neuter." },
          point: 3,
        },
        {
          prompt: { es: "¿Cuál es su género?", en: "What is its gender?" },
          ru: "окно",
          options: ["с", "м", "ж"],
          answer: "с",
          explanation: { es: "Regla: «окно» acaba en «-о», así que es neutro (с): la regla del Урок 2 sigue valiendo.\nAsí se ve: «Это окно.»", en: "Rule: 'окно' ends in '-о', so it is neuter (n): the Lesson 2 rule still holds.\nLike this: 'Это окно.'" },
          trap: { es: "Ojo: el género se lee en la terminación: «окно» acaba en «-о» → с; «-а» → ж y la consonante → м son otras terminaciones.", en: "Watch out: gender is read from the ending: 'окно' ends in '-о' → neuter; '-а' → feminine and a consonant → masculine are other endings." },
          point: 4,
        },
        {
          prompt: { es: "Completa la pregunta («¿es el metro?»).", en: "Complete the question ('Is it the metro?')." },
          ru: "___ метро?",
          options: ["Это", "Где", "Тут", "Там"],
          answer: "Это",
          explanation: { es: "Regla: «Это» no cambia con el género del sustantivo y sirve también con los indeclinables: «Это метро?».\nAsí se ve: «Это метро?»", en: "Rule: 'Это' does not change with the noun's gender and also works with indeclinables: 'Это метро?'.\nLike this: 'Это метро?'" },
          trap: { es: "Ojo: «Где метро?» pide el lugar, y «Тут метро?» y «Там метро?» preguntan si está aquí o allí: ninguna identifica.", en: "Watch out: 'Где метро?' asks for the place, and 'Тут метро?' and 'Там метро?' ask whether it is here or there: none identifies." },
          point: 6,
        },
      ],
      // Sin linkTheory: los casos (incl. declinación) llegan en Урок 7-8
    },

    // ---- 4.5 «Когда жарко?»: когда + estado impersonal ----
    {
      id: "l4-when-state",
      ruleStructured: {
        lead: { es: "«Когда?» = palabra interrogativa de tiempo (¿cuándo?). Estados impersonales (безличные предложения): «жарко» (hace calor), «холодно» (hace frío), «тепло» (está templado) — oraciones sin sujeto, como «hace calor». «Когда жарко?» combina cuando + estado impersonal.", en: "'Когда?' = question word for time (when?). Impersonal states (безличные предложения): 'жарко' (it's hot), 'холодно' (it's cold), 'тепло' (it's warm) — sentences without a subject, like 'hace calor'. 'Когда жарко?' combines when + impersonal state." },
        points: [
          { tag: { es: "Когда? (tiempo)", en: "Когда? (time)" }, text: { es: "«Когда жарко?» (¿cuándo hace calor?); «когда» = cuándo (interrogativo de tiempo).", en: "'Когда жарко?' (when is it hot?); 'когда' = when (time question word)." } },
          { tag: { es: "жарко", en: "жарко" }, text: { es: "«жарко» = hace calor (estado, sin sujeto).", en: "'жарко' = it's hot (state, no subject)." } },
          { tag: { es: "холодно", en: "холодно" }, text: { es: "«холодно» = hace frío (estado impersonal).", en: "'холодно' = it's cold (impersonal state)." } },
          { tag: { es: "тепло", en: "тепло" }, text: { es: "«тепло» = está templado (estado impersonal).", en: "'тепло' = it's warm (impersonal state)." } },
          { tag: { es: "impersonal", en: "impersonal" }, text: { es: "Sin sujeto: «Здесь жарко.» (Aquí hace calor.); el adverbio de estado es el predicado.", en: "No subject: 'Здесь жарко.' (It's hot here.); the state adverb is the predicate." } },
          { tag: { es: "Где vs Когда", en: "Где vs Когда" }, text: { es: "«Где» = dónde (lugar, Урок 4); «Когда» = cuándo (tiempo). Distinguir.", en: "'Где' = where (place, Lesson 4); 'Когда' = when (time). Distinguish." } },
        ],
      },
      title: {
        es: "«Когда жарко?»: cuando + estados impersonales (жарко/холодно/тепло)",
        en: "'Когда жарко?': when + impersonal states (жарко/холодно/тепло)",
      },
      rule: {
        es: "El Урок 4 cierra con dos piezas menores pero útiles que aparecen en el речевой образец «Когда жарко?»: la palabra interrogativa de tiempo «когда» (¿cuándo?) y los estados impersonales. «Когда» es la palabra interrogativa que pregunta por el tiempo, paralela a «Где» (¿dónde?, lugar) que se introduce en el mismo уроке: así, «Где?» pregunta lugar y «Когда?» pregunta tiempo, y conviene aprenderlas juntas como las dos interrogativas básicas de localización espacio-temporal. La pregunta «Когда жарко?» significa «¿cuándo hace calor?» y combina «когда» con un estado impersonal. Los estados impersonales (безличные предложения) son oraciones sin sujeto, donde un adverbio de estado funciona como predicado: «жарко» (hace calor), «холодно» (hace frío), «тепло» (está templado), «хорошо» (está bien), «плохо» (está mal). Estos adverbios describen el estado del ambiente (clima, sensación, valoración) y no conciertan con ningún sujeto porque no lo hay, igual que en español «hace calor» o en inglés «it's hot» no tienen sujeto léxico (el «it» inglés es un sujeto formal vacío, y el ruso ni siquiera lo tiene). Así, «Здесь жарко» (Aquí hace calor), «Сейчас холодно» (Ahora hace frío), «Сегодня тепло» (Hoy está templado) son oraciones impersonales correctas, donde «здесь/сейчас/сегодня» son circunstanciales de lugar o tiempo y el adverbio de estado es el núcleo del predicado. La pregunta «Когда жарко?» indaga el momento en que se da ese estado, y la respuesta puede ser «Летом жарко» (En verano hace calor) o «Днём жарко» (De día hace calor), aunque estas expresiones temporales se desarrollan más adelante. Para el hispanohablante, el paralelo con «hace calor/hace frío» hace el contenido transparente; lo que conviene fijar es que el ruso NO usa un verbo como «hace» (no hay «делает жарко» ni «есть жарко»), sino que el adverbio de estado basta por sí solo como predicado, y que la oración es impersonal (sin sujeto). Esta pieza, junto con «Где?» y «когда», da al alumno las dos interrogativas de localización (lugar y tiempo) y un patrón de oración impersonal que se reutilizará en los estados de ánimo y el clima de уроки posteriores.",
        en: "Lesson 4 closes with two minor but useful pieces that appear in the речевой образец 'Когда жарко?': the time question word 'когда' (when?) and impersonal states. 'Когда' is the question word that asks about time, parallel to 'Где' (where?, place) introduced in the same lesson: thus, 'Где?' asks place and 'Когда?' asks time, and it is worth learning them together as the two basic interrogatives of spatio-temporal location. The question 'Когда жарко?' means 'when is it hot?' and combines 'когда' with an impersonal state. Impersonal states (безличные предложения) are sentences without a subject, where a state adverb functions as the predicate: 'жарко' (it's hot), 'холодно' (it's cold), 'тепло' (it's warm), 'хорошо' (it's fine), 'плохо' (it's bad). These adverbs describe the state of the environment (climate, sensation, valuation) and do not agree with any subject because there is none, just as in Spanish 'hace calor' or in English 'it's hot' have no lexical subject (the English 'it' is an empty formal subject, and Russian does not even have that). Thus, 'Здесь жарко' (It's hot here), 'Сейчас холодно' (It's cold now), 'Сегодня тепло' (It's warm today) are correct impersonal sentences, where 'здесь/сейчас/сегодня' are circumstances of place or time and the state adverb is the predicate's nucleus. The question 'Когда жарко?' inquires about the moment when that state occurs, and the answer can be 'Летом жарко' (It's hot in summer) or 'Днём жарко' (It's hot by day), although these time expressions are developed later. For the Spanish speaker, the parallel with 'hace calor/hace frío' makes the content transparent; what is worth fixing is that Russian does NOT use a verb like 'hace' (there is no 'делает жарко' nor 'есть жарко'), but the state adverb suffices by itself as a predicate, and that the sentence is impersonal (without subject). This piece, together with 'Где?' and 'когда', gives the learner the two interrogatives of location (place and time) and an impersonal sentence pattern that will be reused in the moods and weather of later lessons.",
      },
      why: {
        es: "Mira de cerca tu «hace calor»: no hay sujeto, nadie «hace» nada, el «hace» es un verbo vacío que ocupa el sitio del predicado para que «calor» (un sustantivo) pueda funcionar. Pues el ruso «Здесь жарко» hace exactamente lo mismo, pero sin ese verbo vacío: el adverbio «жарко» ocupa él solo el sitio del predicado, como si dijeras «aquí, calor» y se entendiera. Es la misma oración impersonal —sin sujeto, estado del ambiente—, solo que el español necesita el «hace» de apoyo y el ruso no. Tu «¿cuándo hace calor?» y el ruso «Когда жарко?» son la misma pregunta: cuando (interrogativo de tiempo) + estado.\n\nLo inevitable: si el español mete «hacer» en «hace calor» es porque su gramática exige un verbo en cualquier oración —por eso también mete «ser» en «es difícil» o «es fácil». El ruso no tiene esa exigencia: el adverbio basta. Por eso aquí no se dice ni «делает жарко» ni «есть жарко»: serían calcos redundantes. Y la pareja «Где/Когда» (lugar/tiempo) es tu «dónde/cuándo»: las dos interrogativas que sitúan en el espacio y en el tiempo, idénticas en los dos idiomas.",
        en: "Look closely at your «hace calor»: there's no subject, nobody «does» anything, the «hace» is an empty verb filling the predicate slot so that «calor» (a noun) can function. Well, the Russian «Здесь жарко» does exactly the same, but without that empty verb: the adverb «жарко» alone fills the predicate slot, as if you said «here, heat» and it were understood. It's the same impersonal sentence — no subject, state of the environment — only Spanish needs the supporting «hace» and Russian doesn't. Your «¿cuándo hace calor?» and the Russian «Когда жарко?» are the same question: when (time question word) + state.\n\nThe inevitable part: if Spanish puts «hacer» into «hace calor» it's because its grammar requires a verb in every sentence — that's why it also puts «ser» into «es difícil» or «es fácil». Russian has no such requirement: the adverb suffices. That's why here one says neither «делает жарко» nor «есть жарко»: they'd be redundant calques. And the pair «Где/Когда» (place/time) is your «dónde/cuándo»: the two interrogatives that locate in space and in time, identical in both languages.",
      },
      table: {
        caption: {
          es: "«Когда?» + estados impersonales (жарко/холодно/тепло)",
          en: "'Когда?' + impersonal states (жарко/холодно/тепло)",
        },
        headers: [
          { es: "pieza", en: "piece" },
          { es: "significado", en: "meaning" },
          { es: "tipo", en: "type" },
          { es: "ejemplo", en: "example" },
        ],
        rows: [
          { label: { es: "Где?", en: "Где?" }, cells: ["¿dónde?", "interrogativo lugar", "Где аптека?"] },
          { label: { es: "Когда?", en: "Когда?" }, cells: ["¿cuándo?", "interrogativo tiempo", "Когда жарко?"] },
          { label: { es: "жарко", en: "жарко" }, cells: ["hace calor", "estado impersonal", "Здесь жарко."] },
          { label: { es: "холодно", en: "холодно" }, cells: ["hace frío", "estado impersonal", "Сейчас холодно."] },
          { label: { es: "тепло", en: "тепло" }, cells: ["está templado", "estado impersonal", "Сегодня тепло."] },
        ],
      },
      examples: [
        { ru: "Когда жарко?", es: "¿Cuándo hace calor?", en: "When is it hot?" },
        { ru: "Здесь жарко.", es: "Aquí hace calor.", en: "It's hot here." },
        { ru: "Сейчас холодно.", es: "Ahora hace frío.", en: "It's cold now." },
        { ru: "Сегодня тепло.", es: "Hoy está templado.", en: "It's warm today." },
        { ru: "Где аптека? А когда жарко?", es: "¿Dónde está la farmacia? ¿Y cuándo hace calor?", en: "Where is the pharmacy? And when is it hot?" },
        { ru: "Там холодно, а здесь тепло.", es: "Allí hace frío, y aquí está templado.", en: "It's cold there, and it's warm here." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa la pregunta («¿cuándo hace calor?»).", en: "Complete the question ('when is it hot?')." },
          ru: "___ жарко?",
          options: ["Когда", "Где", "Здесь", "Сейчас"],
          answer: "Когда",
          explanation: { es: "Regla: «Когда» es la palabra interrogativa de tiempo: pregunta «¿cuándo?».\nAsí se ve: «Когда жарко?»", en: "Rule: 'Когда' is the question word for time: it asks 'when?'.\nLike this: 'Когда жарко?'" },
          trap: { es: "Ojo: «Где» pide el lugar, «Здесь жарко?» pregunta si hace calor aquí y «Сейчас жарко?» si hace calor ahora: solo «Когда» pide el tiempo.", en: "Watch out: 'Где' asks for the place, 'Здесь жарко?' asks whether it is hot here and 'Сейчас жарко?' whether it is hot now: only 'Когда' asks about time." },
          point: 1,
        },
        {
          prompt: { es: "Completa con «hace calor».", en: "Complete with 'it's hot'." },
          ru: "Здесь ___.",
          options: ["жарко", "холодно", "тепло"],
          answer: "жарко",
          explanation: { es: "Regla: «жарко» significa «hace calor»: es el adverbio de estado del ambiente.\nAsí se ve: «Здесь жарко.»", en: "Rule: 'жарко' means 'it's hot': it is the state adverb for the environment.\nLike this: 'Здесь жарко.'" },
          trap: { es: "Ojo: «холодно» significa «hace frío» y «тепло» «está templado»: solo «жарко» es «hace calor».", en: "Watch out: 'холодно' means 'it's cold' and 'тепло' 'it's warm': only 'жарко' is 'it's hot'." },
          point: 2,
        },
        {
          prompt: { es: "«___» = hace frío.", en: "'___' = it's cold." },
          ru: "Сейчас ___.",
          options: ["холодно", "жарко", "тепло"],
          answer: "холодно",
          explanation: { es: "Regla: «холодно» significa «hace frío»: otro estado impersonal del Урок 4.\nAsí se ve: «Сейчас холодно.»", en: "Rule: 'холодно' means 'it's cold': another impersonal state of Lesson 4.\nLike this: 'Сейчас холодно.'" },
          trap: { es: "Ojo: «жарко» es «hace calor» y «тепло» «está templado»: solo «холодно» es «hace frío».", en: "Watch out: 'жарко' means 'it's hot' and 'тепло' 'it's warm': only 'холодно' is 'it's cold'." },
          point: 3,
        },
        {
          prompt: { es: "¿Qué tipo de oración es?", en: "What kind of sentence is it?" },
          ru: "Здесь жарко.",
          options: ["impersonal", "personal", "reflexiva", "pasiva"],
          answer: "impersonal",
          explanation: { es: "Regla: la oración es impersonal: no tiene sujeto y el adverbio «жарко» hace de predicado.\nAsí se ve: «Здесь жарко (impersonal).»", en: "Rule: the sentence is impersonal: it has no subject and the adverb 'жарко' serves as the predicate.\nLike this: 'Здесь жарко (impersonal).'" },
          trap: { es: "Ojo: «Здесь» es un circunstancial de lugar, no el sujeto; tampoco es personal, reflexiva ni pasiva porque no hay sujeto ni verbo.", en: "Watch out: 'Здесь' is a place circumstance, not the subject; it is not personal, reflexive or passive either, because there is no subject or verb." },
          point: 5,
        },
        {
          prompt: { es: "Distingue: «Где?» vs «Когда?».", en: "Distinguish: 'Где?' vs 'Когда?'." },
          ru: "Где / Когда",
          options: ["«Где» = lugar; «Когда» = tiempo", "«Где» = tiempo; «Когда» = lugar", "«Где» = lugar; «Когда» = lugar", "«Где» = tiempo; «Когда» = tiempo"],
          answer: "«Где» = lugar; «Когда» = tiempo",
          explanation: { es: "Regla: «Где» pregunta el lugar (¿dónde?) y «Когда» pregunta el tiempo (¿cuándo?).\nAsí se ve: «Где (lugar): Где аптека? / Cuando (tiempo): Когда жарко?»", en: "Rule: 'Где' asks for the place ('where?') and 'Когда' asks for the time ('when?').\nLike this: 'Где (lugar): Где аптека? / Cuando (tiempo): Когда жарко?'" },
          trap: { es: "Ojo: decir que ambas preguntan tiempo (o las dos lugar) borra la diferencia: una sitúa en el espacio y la otra en el tiempo.", en: "Watch out: saying both ask about time (or both about place) erases the difference: one locates in space and the other in time." },
          point: 6,
        },
        {
          prompt: { es: "Completa con «hace calor».", en: "Complete with 'it's hot'." },
          ru: "Здесь ___.",
          options: ["жарко", "жаркий", "жарко есть", "делает жарко"],
          answer: "жарко",
          explanation: { es: "Regla: el ruso no usa verbo ni sujeto para los estados: el adverbio solo basta, «Здесь жарко».\nAsí se ve: «Здесь жарко.»", en: "Rule: Russian uses neither verb nor subject for states: the adverb alone suffices, 'Здесь жарко'.\nLike this: 'Здесь жарко.'" },
          trap: { es: "Ojo: «делает жарко» calca el español «hace calor» y no existe; «жаркий» es un adjetivo y «жарко есть» mete un verbo que sobra.", en: "Watch out: 'делает жарко' calques Spanish 'hace calor' and does not exist; 'жаркий' is an adjective and 'жарко есть' adds an unnecessary verb." },
          point: 5,
        },
        {
          prompt: { es: "Completa con «está templado».", en: "Complete with 'it's warm'." },
          ru: "Сегодня ___.",
          options: ["тепло", "жарко", "холодно"],
          answer: "тепло",
          explanation: { es: "Regla: «тепло» significa «está templado»: el tercer estado impersonal del Урок 4.\nAsí se ve: «Сегодня тепло.»", en: "Rule: 'тепло' means 'it's warm': the third impersonal state of Lesson 4.\nLike this: 'Сегодня тепло.'" },
          trap: { es: "Ojo: «жарко» es «hace calor» y «холодно» «hace frío»: solo «тепло» es «está templado».", en: "Watch out: 'жарко' means 'it's hot' and 'холодно' 'it's cold': only 'тепло' is 'it's warm'." },
          point: 4,
        },
      ],
      // Sin linkTheory: otros impersonales (clima/ánimo) llegan en уроки posteriores
    },
  ],

  // ---------- 2. FÓRMULAS (речевые образцы) ----------
  formulas: [
    {
      id: "l4-f-this-pharmacy",
      title: {
        es: "¿Es la farmacia? — Это аптека? / Esto no es la farmacia. (Esto + sustantivo, ИК-1/ИК-3/не)",
        en: "Is this the pharmacy? — Это аптека? / This is not the pharmacy. (Это + noun, ИК-1/ИК-3/не)",
      },
      patternRu: "Это + {sustantivo}. / Это + {sustantivo}? / Это + не + {sustantivo}.",
      pattern: {
        es: "Triple de «Это»: afirmativo ИК-1 (Это аптека.) / pregunta ИК-3 sin palabra interrogativa (Это аптека?) / negativo con «не» (Это не аптека.). La negación inserta «не» entre «Это» y el sustantivo.",
        en: "«Это» triple: affirmative ИК-1 (Это аптека.) / question ИК-3 no question word (Это аптека?) / negative with 'не' (Это не аптека.). Negation inserts 'не' between 'Это' and the noun.",
      },
      slots: [
        { es: "Это (invariable)", en: "Это (invariable)" },
        { es: "[не] (negativo, opcional)", en: "[не] (negative, optional)" },
        { es: "sustantivo (lugar: аптека, метро, школа...)", en: "noun (place: аптека, метро, школа...)" },
        { es: "[?] ИК-3 / [.] ИК-1", en: "[?] ИК-3 / [.] ИК-1" },
      ],
      examples: [
        { ru: "Это аптека.", es: "Es la farmacia.", en: "This is the pharmacy." },
        { ru: "Это аптека?", es: "¿Es la farmacia?", en: "Is this the pharmacy?" },
        { ru: "Это не аптека.", es: "Esto no es la farmacia.", en: "This is not the pharmacy." },
        { ru: "Это не аптека, а метро.", es: "Esto no es la farmacia, sino el metro.", en: "This is not the pharmacy, but the metro." },
      ],
      // Sin linkTheory: triple de Это (Урок 1) + negación (Урок 4)
    },
    {
      id: "l4-f-where-metro",
      title: {
        es: "¿Dónde está el metro? — Где метро? (Где + sustantivo)",
        en: "Where is the metro? — Где метро? (Где + noun)",
      },
      patternRu: "Где + {sustantivo}? — {sustantivo} + {Здесь/Тут/Там}.",
      pattern: {
        es: "Pregunta de lugar con palabra interrogativa «Где» (ИК-2, descendente sobre «Где») + sustantivo en nominativo (bloque, sin caso aún). Respuesta con adverbios: Здесь/Тут (aquí), Там (allí). Caso preposicional en Урок 8.",
        en: "Location question with question word 'Где' (ИК-2, descending on 'Где') + noun in nominative (block, no case yet). Answer with adverbs: Здесь/Тут (here), Там (there). Prepositional case in Lesson 8.",
      },
      slots: [
        { es: "Где (¿dónde?)", en: "Где (where?)" },
        { es: "sustantivo (metro, аптека, Иван...)", en: "noun (metro, аптека, Иван...)" },
        { es: "respuesta: Здесь/Тут/Там", en: "answer: Здесь/Тут/Там" },
      ],
      examples: [
        { ru: "Где метро?", es: "¿Dónde está el metro?", en: "Where is the metro?" },
        { ru: "—Где аптека? —Аптека тут.", es: "—¿Dónde está la farmacia? —La farmacia está aquí.", en: "—Where is the pharmacy? —The pharmacy is here." },
        { ru: "—Где метро? —Метро там.", es: "—¿Dónde está el metro? —El metro está allí.", en: "—Where is the metro? —The metro is there." },
        { ru: "Где Иван? —Он здесь.", es: "¿Dónde está Iván? —Está aquí.", en: "Where is Ivan? —He is here." },
      ],
      // Sin linkTheory: el preposicional con «Где» llega en Урок 8 (mencionado en pattern)
    },
    {
      id: "l4-f-when-hot",
      title: {
        es: "¿Cuándo hace calor? — Когда жарко? (когда + estado impersonal)",
        en: "When is it hot? — Когда жарко? (when + impersonal state)",
      },
      patternRu: "Когда + {жарко/холодно/тепло}?",
      pattern: {
        es: "Pregunta de tiempo con «когда» (¿cuándo?) + estado impersonal (жарко/холодно/тепло), oración sin sujeto (como «hace calor»). El adverbio de estado es el predicado; sin verbo «hacer».",
        en: "Time question with 'когда' (when?) + impersonal state (жарко/холодно/тепло), subjectless sentence (like 'hace calor'). The state adverb is the predicate; no 'hacer' verb.",
      },
      slots: [
        { es: "Когда (¿cuándo?)", en: "Когда (when?)" },
        { es: "estado impersonal: жарко / холодно / тепло", en: "impersonal state: жарко / холодно / тепло" },
      ],
      examples: [
        { ru: "Когда жарко?", es: "¿Cuándo hace calor?", en: "When is it hot?" },
        { ru: "Здесь жарко.", es: "Aquí hace calor.", en: "It's hot here." },
        { ru: "Сейчас холодно.", es: "Ahora hace frío.", en: "It's cold now." },
        { ru: "Там холодно, а здесь тепло.", es: "Allí hace frío, y aquí está templado.", en: "It's cold there, and it's warm here." },
      ],
      // Sin linkTheory: otros impersonales llegan en уроки posteriores
    },
    {
      id: "l4-f-give-pen",
      title: {
        es: "Da/Déme el bolígrafo, por favor. — Дай(те), пожалуйста, ручку. (imperativo + objeto)",
        en: "Give me the pen, please. — Дай(те), пожалуйста, ручку. (imperative + object)",
      },
      patternRu: "{Дай/Дайте/Скажи/Скажите} + [пожалуйста] + {objeto}.",
      pattern: {
        es: "Imperativo tú/usted: Дай (tú) / Дайте (usted, -те) del «дать»; Скажи (tú) / Скажите (usted, -ите) del «сказать». Objeto en acusativo (ручка→ручку, como bloque en Урок 4; caso pleno en Урок 7). «пожалуйста» libre.",
        en: "Imperative tú/usted: Дай (tú) / Дайте (usted, -те) from 'дать'; Скажи (tú) / Скажите (usted, -ите) from 'сказать'. Object in accusative (ручка→ручку, as a block in Lesson 4; full case in Lesson 7). 'пожалуйста' free.",
      },
      slots: [
        { es: "imperativo: Дай/Дайте/Скажи/Скажите (tú/usted)", en: "imperative: Дай/Дайте/Скажи/Скажите (tú/usted)" },
        { es: "[пожалуйста] (por favor, libre)", en: "[пожалуйста] (please, free)" },
        { es: "objeto: ручку (acus. de ручка), кофе, книгу...", en: "object: ручку (acc. of ручка), кофе, книгу..." },
      ],
      examples: [
        { ru: "Дай, пожалуйста, ручку.", es: "Dame, por favor, el bolígrafo. (tú)", en: "Give me the pen, please. (tú)" },
        { ru: "Дайте, пожалуйста, ручку.", es: "Déme, por favor, el bolígrafo. (usted)", en: "Give me the pen, please. (usted)" },
        { ru: "Скажите, пожалуйста, где метро?", es: "Dígame, por favor, ¿dónde está el metro? (usted)", en: "Tell me, please, where is the metro? (usted)" },
        { ru: "Дайте кофе, пожалуйста.", es: "Déme un café, por favor.", en: "Give me a coffee, please." },
      ],
      // Sin linkTheory: conjugación plena en Урок 8; acusativo pleno en Урок 7
    },
  ],

  // ---------- 3. SÍNTESIS ----------
  synthesis: {
    title: {
      es: "Síntesis — Урок 4: отрицание (не/нет/Это не), обобщение рода, императив (Дай(те)!/Скажи(те)!) y «Где?»/«Когда?»",
      en: "Synthesis — Lesson 4: negation (не/нет/Это не), gender consolidation, imperative (Дай(те)!/Скажи(те)!) and «Где?»/«Когда?»",
    },
    paragraphs: [
      {
        es: "El Урок 4 despliega cuatro piezas gramaticales que amplían el repertorio comunicativo de la Fase I: negar, localizar, ordenar/pedir y consolidar el género, todo sobre el vocabulario de lugares y el clima. La primera pieza es la negación, construida con dos palabras distintas: «не», la partícula que se coloca delante de la palabra negada y se escribe separada («Это не аптека», «Я не Иван»), y «нет», que es la respuesta «no» independiente («—Это аптека? —Нет.») y la negación de existencia o ausencia («Ивана нет», Iván no está), que en el Урок 12 se desarrollará con el caso genitivo («у меня нет книги»). La diferencia clave es que «не» niega una palabra dentro de la frase y «нет» es respuesta o negación de existencia; así, el español cubre con un solo «no» lo que el ruso reparte en «не» y «нет». El Урок 4 organiza además el triple de la construcción «Это» —afirmativo «Это аптека.» (ИК-1), pregunta «Это аптека?» (ИК-3, sin palabra interrogativa) y negativo «Это не аптека.»—, que permite ya afirmar, preguntar y negar identificaciones, y la construcción «не ... а ...» («Это не аптека, а метро», no X sino Y), que reutiliza la А contrastiva del Урок 3.",
        en: "Lesson 4 deploys four grammatical pieces that expand Phase I's communicative repertoire: negating, locating, ordering/requesting and consolidating gender, all over place and weather vocabulary. The first piece is negation, built with two distinct words: 'не', the particle placed before the negated word and written separately ('Это не аптека', 'Я не Иван'), and 'нет', which is the independent response 'no' ('—Это аптека? —Нет.') and the negation of existence or absence ('Ивана нет', Ivan is not here), which in Lesson 12 will be developed with the genitive case ('у меня нет книги'). The key difference is that 'не' negates a word within the sentence and 'нет' is a response or existence negation; thus, Spanish covers with a single 'no' what Russian splits into 'не' and 'нет'. Lesson 4 also organizes the triple of the 'Это' construction —affirmative 'Это аптека.' (ИК-1), question 'Это аптека?' (ИК-3, no question word) and negative 'Это не аптека.'—, which already allows affirming, asking and negating identifications, and the 'не ... а ...' construction ('Это не аптека, а метро', not X but Y), which reuses contrastive А from Lesson 3.",
      },
      {
        es: "La segunda pieza es la pregunta de lugar «Где?» (¿dónde?), introducida en su forma más accesible: «Где + sustantivo» en nominativo como bloque, sin preposición ni caso marcado todavía, con respuestas adverbiales «Здесь/Тут» (aquí) y «Там» (allí): «Где аптека? —Аптека тут», «Где метро? —Метро там». La pregunta «Где + X?» es una pregunta con palabra interrogativa (entonación ИК-2 descendente sobre «Где»), a diferencia de «Это аптека?» (sin palabra interrogativa, ИК-3 ascendente); conviene fijar que «Где аптека?» no lleva «Это». El pleno caso preposicional («в аптеке», «в Москве») llega en el Урок 8 con las preposiciones «в/на»; por ahora, el bloque «Где + nominativo» basta para localizar. La cuarta pieza —tercera en orden de importancia— es el imperativo (повелительное наклонение), introducido con dos verbos de supervivencia: «дать» (dar) → «Дай!» (tú) / «Дайте!» (usted, -те); «сказать» (decir) → «Скажи!» (tú) / «Скажите!» (usted, -ite). La oposición tú/usted sigue el mismo patrón que ты/вы del Урок 3: la base es la forma de tú y el sufijo «-те» marca el formal/plural; el objeto va en acusativo («Дай, пожалуйста, ручку», ручка→ручку), que se enseña como bloque y cuyo caso pleno llega en el Урок 7, y «пожалуйста» (por favor) tiene posición libre para la cortesía. Un enunciado como «Скажите, пожалуйста, где метро?» combina ya tres piezas del Урок 4 —imperativo, «пожалуйста» y «Где?»— en una petición educada típica del extranjero.",
        en: "The second piece is the location question 'Где?' (where?), introduced in its most accessible form: 'Где + noun' in the nominative as a block, with no preposition or marked case yet, with adverbial answers 'Здесь/Тут' (here) and 'Там' (there): 'Где аптека? —Аптека тут', 'Где метро? —Метро там'. The question 'Где + X?' is a question with a question word (ИК-2 intonation descending on 'Где'), unlike 'Это аптека?' (no question word, ИК-3 ascending); it is worth fixing that 'Где аптека?' takes no 'Это'. The full prepositional case ('в аптеке', 'в Москве') arrives in Lesson 8 with the prepositions 'в/на'; for now, the 'Где + nominative' block suffices to locate. The fourth piece —third in order of importance— is the imperative (повелительное наклонение), introduced with two survival verbs: 'дать' (to give) → 'Дай!' (tú) / 'Дайте!' (usted, -те); 'сказать' (to say) → 'Скажи!' (tú) / 'Скажите!' (usted, -ite). The tú/usted opposition follows the same pattern as ты/вы from Lesson 3: the base is the tú form and the suffix '-те' marks formal/plural; the object goes in the accusative ('Дай, пожалуйста, ручку', ручка→ручку), taught as a block whose full case arrives in Lesson 7, and 'пожалуйста' (please) has free position for politeness. An utterance like 'Скажите, пожалуйста, где метро?' already combines three pieces of Lesson 4 —imperative, 'пожалуйста' and 'Где?'— in a polite request typical of a foreigner.",
      },
      {
        es: "La cuarta pieza es la consolidación del género (обобщение рода) sobre el vocabulario de lugares, que reactiva las reglas del Урок 2 (cons/-й→м: дом, музей, театр, магазин; -а/-я→ж: аптека, школа, библиотека; -о/-е→с: окно) e introduce los indeclinables extranjerismos en -о/-е/-и (метро, кафе, такси), que son neutros por defecto y NO se declinan en ningún caso. Esta consolidación sirve para que la asignación de género se automatice tras los posesivos del Урок 3 (que dependen del género: мой друг / моя книга / моё окно) y antes de los casos del Урок 7-8. El речевой образец «Когда жарко?» añade dos piezas menores: «когда» (¿cuándo?), la palabra interrogativa de tiempo paralela a «Где» (lugar), y los estados impersonales «жарко/холодно/тепло» (hace calor/frío/está templado), oraciones sin sujeto donde el adverbio de estado es el predicado, como «hace calor» en español pero sin verbo «hacer» ni sujeto formal: «Здесь жарко», «Сейчас холодно». Así, el Урок 4 deja al alumno con un repertorio completo para la Fase I: identificar y negar («Это аптека. / Это аптека? / Это не аптека, а метро.»), localizar en lugar y tiempo («Где метро? —Там. / Когда жарко?»), pedir y ordenar educadamente («Дайте, пожалуйста, ручку. / Скажите, пожалуйста, где аптека?») y manejar el género de los lugares, incluyendo los indeclinables; todo un mini-discurso A1 que combina las piezas de los Уроки 1-4 y prepara el plural y la conjugación del Урок 5.",
        en: "The fourth piece is the consolidation of gender (обобщение рода) on place vocabulary, which reactivates Lesson 2's rules (cons/-й→m: дом, музей, театр, магазин; -а/-я→f: аптека, школа, библиотека; -о/-е→n: окно) and introduces indeclinable loanwords in -о/-е/-и (метро, кафе, такси), which are neuter by default and do NOT decline in any case. This consolidation serves for gender assignment to automatize after Lesson 3's possessives (which depend on gender: мой друг / моя книга / моё окно) and before the cases of Lesson 7-8. The речевой образец 'Когда жарко?' adds two minor pieces: 'когда' (when?), the time question word parallel to 'Где' (place), and the impersonal states 'жарко/холодно/тепло' (it's hot/cold/warm), subjectless sentences where the state adverb is the predicate, like 'hace calor' in Spanish but with no 'hacer' verb nor formal subject: 'Здесь жарко', 'Сейчас холодно'. Thus, Lesson 4 leaves the learner with a complete repertoire for Phase I: identify and negate ('Это аптека. / Это аптека? / Это не аптека, а метро.'), locate in place and time ('Где метро? —Там. / Когда жарко?'), request and order politely ('Дайте, пожалуйста, ручку. / Скажите, пожалуйста, где аптека?') and handle the gender of places, including indeclinables; a whole A1 mini-discourse that combines the pieces of Lessons 1-4 and prepares the plural and conjugation of Lesson 5.",
      },
    ],
    algorithm: {
      title: { es: "Algoritmo del Урок 4: negar, localizar, pedir, género", en: "Lesson 4 algorithm: negate, locate, request, gender" },
      intro: {
        es: "Cinco pasos: ¿afirmo/pregunto/niego? → ¿dónde o cuándo? → ¿imperativo tú/usted? → ¿género del lugar? → ¿indeclinable?",
        en: "Five steps: affirm/ask/negate? → where or when? → imperative tú/usted? → place gender? → indeclinable?",
      },
      steps: [
        {
          id: "s1",
          num: 1,
          question: { es: "¿Afirmo, pregunto o niego con «Это»?", en: "Do I affirm, ask or negate with 'Это'?" },
          guidance: { es: "Afirmativo «Это аптека.» (ИК-1) / pregunta «Это аптека?» (ИК-3, sin palabra interrogativa) / negativo «Это не аптека.» (не delante del sustantivo).", en: "Affirmative 'Это аптека.' (ИК-1) / question 'Это аптека?' (ИК-3, no question word) / negative 'Это не аптека.' (не before the noun)." },
          branches: [
            { id: "b1", label: { es: "afirmo → Это X.", en: "affirm → Это X." }, leadsTo: { es: "→ Это аптека.", en: "→ Это аптека." } },
            { id: "b2", label: { es: "pregunto → Это X?", en: "ask → Это X?" }, leadsTo: { es: "→ Это аптека?", en: "→ Это аптека?" } },
            { id: "b3", label: { es: "niego → Это не X.", en: "negate → Это не X." }, leadsTo: { es: "→ Это не аптека.", en: "→ Это не аптека." } },
          ],
          validation: { es: "✓ «Это аптека.» / «Это аптека?» / «Это не аптека.»", en: "✓ 'Это аптека.' / 'Это аптека?' / 'Это не аптека.'" },
        },
        {
          id: "s2",
          num: 2,
          question: { es: "¿Pregunto lugar o tiempo? (Где / Когда)", en: "Do I ask place or time? (Где / Когда)" },
          guidance: { es: "Lugar → «Где + sustantivo?» (ИК-2, nominativo bloque) + respuesta Здесь/Тут/Там; tiempo → «Когда + estado?». Sin «Это».", en: "Place → 'Где + noun?' (ИК-2, nominative block) + answer Здесь/Тут/Там; time → 'Когда + state?'. No 'Это'." },
          branches: [
            { id: "b4", label: { es: "lugar → Где", en: "place → Где" }, leadsTo: { es: "→ Где метро? —Там.", en: "→ Где метро? —Там." } },
            { id: "b5", label: { es: "tiempo → Когда", en: "time → Когда" }, leadsTo: { es: "→ Когда жарко?", en: "→ Когда жарко?" } },
          ],
          validation: { es: "✓ «Где аптека?» (lugar) / «Когда жарко?» (tiempo).", en: "✓ 'Где аптека?' (place) / 'Когда жарко?' (time)." },
        },
        {
          id: "s3",
          num: 3,
          question: { es: "¿Imperativo tú o usted? (Дай/Дайте, Скажи/Скажите)", en: "Imperative tú or usted? (Дай/Дайте, Скажи/Скажите)" },
          guidance: { es: "tú = base (Дай, Скажи); usted = +те (Дайте, Скажите). Objeto: ручка→ручку. «пожалуйста» libre.", en: "tú = base (Дай, Скажи); usted = +те (Дайте, Скажите). Object: ручка→ручку. 'пожалуйста' free." },
          branches: [
            { id: "b6", label: { es: "tú → Дай / Скажи", en: "tú → Дай / Скажи" }, leadsTo: { es: "→ Дай, пожалуйста, ручку.", en: "→ Дай, пожалуйста, ручку." } },
            { id: "b7", label: { es: "usted → Дайте / Скажите", en: "usted → Дайте / Скажите" }, leadsTo: { es: "→ Дайте, пожалуйста, ручку.", en: "→ Дайте, пожалуйста, ручку." } },
          ],
          validation: { es: "✓ «Дай» (tú) / «Дайте» (usted, +те).", en: "✓ 'Дай' (tú) / 'Дайте' (usted, +те)." },
        },
        {
          id: "s4",
          num: 4,
          question: { es: "¿Género del lugar? (обобщение рода)", en: "Place gender? (обобщение рода)" },
          guidance: { es: "cons/-й→м (дом, музей); -а/-я→ж (аптека, школа); -о/-е→с (окно); indeclinable -о/-е/-и (метро, кафе, такси)→с.", en: "cons/-й→m (дом, музей); -а/-я→f (аптека, школа); -о/-е→n (окно); indeclinable -о/-е/-и (метро, кафе, такси)→n." },
          branches: [
            { id: "b8", label: { es: "м → дом, музей", en: "m → дом, музей" }, leadsTo: { es: "→ Это музей.", en: "→ Это музей." } },
            { id: "b9", label: { es: "ж → аптека, школа", en: "f → аптека, школа" }, leadsTo: { es: "→ Это аптека?", en: "→ Это аптека?" } },
            { id: "b10", label: { es: "с indeclinable → метро, кафе", en: "n indeclinable → метро, кафе" }, leadsTo: { es: "→ Это метро. (no se declina)", en: "→ Это метро. (no decline)" } },
          ],
          validation: { es: "✓ аптека(ж) / музей(м) / метро(с indecl.).", en: "✓ аптека(f) / музей(m) / метро(n indecl.)." },
        },
        {
          id: "s5",
          num: 5,
          question: { es: "¿Combino las piezas? (mini-diálogo)", en: "Do I combine the pieces? (mini-dialogue)" },
          guidance: { es: "«—Это аптека? —Нет, это не аптека, а метро. —А где аптека? —Аптека там. —Скажите, пожалуйста, когда жарко?»", en: "'—Это аптека? —Нет, это не аптека, а метро. —А где аптека? —Аптека там. —Скажите, пожалуйста, когда жарко?'" },
          validation: { es: "✓ negación + А + Где + imperativo + когда.", en: "✓ negation + А + Где + imperative + когда." },
        },
      ],
    },
    formulaBlock: {
      slots: [
        { role: "noun", label: { es: "Это + [не] + sustantivo (triple afirmar/preguntar/negar)", en: "Это + [не] + noun (affirm/ask/negate triple)" } },
        { role: "verb", symbol: "+", label: { es: "imperativo Дай(те)/Скажи(те) (tú/usted, -те)", en: "imperative Дай(те)/Скажи(те) (tú/usted, -те)" } },
        { role: "adv", symbol: "+", label: { es: "Где?/Когда? (lugar/tiempo) + Здесь/Тут/Там", en: "Где?/Когда? (place/time) + Здесь/Тут/Там" } },
        { role: "noun", symbol: "+", label: { es: "обобщение рода + indeclinables (метро, кафе)", en: "gender consolidation + indeclinables (метро, кафе)" } },
      ],
      message: {
        es: "El Урок 4 se compone de cuatro capas: la negación (не/нет y el triple de «Это»), la localización (Где/Когда + respuestas), el imperativo (Дай(те)/Скажи(те)) y la consolidación del género (incluidos los indeclinables). Cuatro capas que prolongan los Уроки 1-3 y permiten ya negar, localizar, pedir y manejar lugares con precisión.",
        en: "Lesson 4 is composed of four layers: negation (не/нет and the 'Это' triple), location (Где/Когда + answers), the imperative (Дай(те)/Скажи(те)) and gender consolidation (including indeclinables). Four layers that extend Lessons 1-3 and already allow negating, locating, requesting and handling places with precision.",
      },
      example: [
        { role: "dem", ru: "Это", gloss: { es: "esto/es (ИК-3)", en: "this/is (ИК-3)" } },
        { role: "noun", ru: "аптека?", gloss: { es: "¿la farmacia?", en: "the pharmacy?" } },
        { role: "adv", ru: "Нет,", gloss: { es: "no (respuesta)", en: "no (answer)" } },
        { role: "dem", ru: "это", gloss: { es: "esto/es", en: "this/is" } },
        { role: "adv", ru: "не", gloss: { es: "no (partícula)", en: "not (particle)" } },
        { role: "noun", ru: "аптека,", gloss: { es: "farmacia,", en: "pharmacy," } },
        { role: "connector", ru: "а", gloss: { es: "sino (contrastivo)", en: "but (contrastive)" } },
        { role: "noun", ru: "метро", gloss: { es: "metro", en: "metro" } },
        { role: "connector", ru: "А", gloss: { es: "y (¿y...?)", en: "and" } },
        { role: "adv", ru: "где", gloss: { es: "dónde (lugar)", en: "where (place)" } },
        { role: "noun", ru: "аптека?", gloss: { es: "¿la farmacia?", en: "the pharmacy?" } },
        { role: "verb", ru: "Скажите,", gloss: { es: "diga (imper. usted)", en: "tell (usted imper.)" } },
        { role: "adv", ru: "пожалуйста,", gloss: { es: "por favor", en: "please" } },
        { role: "noun", ru: "аптека", gloss: { es: "la farmacia", en: "the pharmacy" } },
        { role: "adv", ru: "там?", gloss: { es: "¿allí?", en: "there?" } },
      ],
      exampleGloss: { es: "—¿Es la farmacia? —No, no es la farmacia, sino el metro. —¿Y dónde está la farmacia? —Dígame, por favor, ¿la farmacia está allí?", en: "—Is this the pharmacy? —No, it's not the pharmacy, but the metro. —And where is the pharmacy? —Tell me, please, is the pharmacy there?" },
    },
    buildChains: [
      {
        id: "bc-basic",
        title: { es: "Negación: el triple de «Это»", en: "Negation: the 'Это' triple" },
        level: "basic",
        steps: [
          { ru: "Это аптека. (afirmativo, ИК-1)", es: "Es la farmacia. (afirmativo)", en: "This is the pharmacy. (affirmative)" },
          { ru: "Это аптека? (pregunta, ИК-3)", es: "¿Es la farmacia? (pregunta)", en: "Is this the pharmacy? (question)" },
          { ru: "Это не аптека. (negativo)", es: "Esto no es la farmacia. (negativo)", en: "This is not the pharmacy. (negative)" },
          { ru: "—Это аптека? —Нет.", es: "—¿Es la farmacia? —No.", en: "—Is this the pharmacy? —No." },
          { ru: "Это не аптека, а метро.", es: "Esto no es la farmacia, sino el metro.", en: "This is not the pharmacy, but the metro." },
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
        id: "bc-medium",
        title: { es: "Imperativo: Дай(те) / Скажи(те) (tú/usted)", en: "Imperative: Дай(те) / Скажи(те) (tú/usted)" },
        level: "medium",
        steps: [
          { ru: "Дай ручку. (tú)", es: "Da el bolígrafo. (tú)", en: "Give the pen. (tú)" },
          { ru: "Дайте ручку. (usted, -те)", es: "Dé el bolígrafo. (usted)", en: "Give the pen. (usted)" },
          { ru: "Дай, пожалуйста, ручку.", es: "Dame, por favor, el bolígrafo.", en: "Give me the pen, please." },
          { ru: "Скажи, пожалуйста. (tú)", es: "Di, por favor. (tú)", en: "Say, please. (tú)" },
          { ru: "Скажите, пожалуйста, где метро? (usted)", es: "Dígame, por favor, ¿dónde está el metro? (usted)", en: "Tell me, please, where is the metro? (usted)" },
        ],
        coloredExample: [
          { role: "verb", ru: "Скажите,", gloss: { es: "diga (imper. usted)", en: "tell (usted imper.)" } },
          { role: "adv", ru: "пожалуйста,", gloss: { es: "por favor", en: "please" } },
          { role: "adv", ru: "где", gloss: { es: "dónde (Где)", en: "where (Где)" } },
          { role: "noun", ru: "метро?", gloss: { es: "¿el metro?", en: "the metro?" } },
        ],
        coloredExampleGloss: { es: "Dígame, por favor, ¿dónde está el metro?", en: "Tell me, please, where is the metro?" },
      },
      {
        id: "bc-adv1",
        title: { es: "Localización: Где? + Когда? (lugar y tiempo)", en: "Location: Где? + Когда? (place and time)" },
        level: "advanced",
        steps: [
          { ru: "Где аптека? (lugar, ИК-2)", es: "¿Dónde está la farmacia? (lugar)", en: "Where is the pharmacy? (place)" },
          { ru: "—Аптека тут. (aquí)", es: "—La farmacia está aquí.", en: "—The pharmacy is here." },
          { ru: "Где метро? —Метро там. (allí)", es: "¿Dónde está el metro? —Está allí.", en: "Where is the metro? —It's there." },
          { ru: "Когда жарко? (tiempo)", es: "¿Cuándo hace calor? (tiempo)", en: "When is it hot? (time)" },
          { ru: "Здесь жарко, а там холодно.", es: "Aquí hace calor, y allí hace frío.", en: "It's hot here, and it's cold there." },
        ],
        coloredExample: [
          { role: "adv", ru: "Где", gloss: { es: "dónde (lugar, ИК-2)", en: "where (place, ИК-2)" } },
          { role: "noun", ru: "аптека?", gloss: { es: "¿la farmacia?", en: "the pharmacy?" } },
          { role: "noun", ru: "Аптека", gloss: { es: "la farmacia", en: "the pharmacy" } },
          { role: "adv", ru: "тут", gloss: { es: "aquí (Тут)", en: "here (Тут)" } },
        ],
        coloredExampleGloss: { es: "¿Dónde está la farmacia? —Está aquí.", en: "Where is the pharmacy? —It's here." },
      },
      {
        id: "bc-adv2",
        title: { es: "Mini-diálogo A1: negación + Где + imperativo + estado", en: "A1 mini-dialogue: negation + Где + imperative + state" },
        level: "advanced",
        steps: [
          { ru: "—Это аптека?", es: "—¿Es la farmacia?", en: "—Is this the pharmacy?" },
          { ru: "—Нет, это не аптека, а метро.", es: "—No, no es la farmacia, sino el metro.", en: "—No, it's not the pharmacy, but the metro." },
          { ru: "—А где аптека?", es: "—¿Y dónde está la farmacia?", en: "—And where is the pharmacy?" },
          { ru: "—Аптека там.", es: "—La farmacia está allí.", en: "—The pharmacy is there." },
          { ru: "—Скажите, пожалуйста, когда жарко? —Когда жарко? Летом.", es: "—Dígame, por favor, ¿cuándo hace calor? —¿Cuándo hace calor? En verano.", en: "—Tell me, please, when is it hot? —When is it hot? In summer." },
        ],
        coloredExample: [
          { role: "adv", ru: "Нет,", gloss: { es: "no", en: "no" } },
          { role: "dem", ru: "это", gloss: { es: "esto/es", en: "this/is" } },
          { role: "adv", ru: "не", gloss: { es: "no (part.)", en: "not (part.)" } },
          { role: "noun", ru: "аптека,", gloss: { es: "farmacia,", en: "pharmacy," } },
          { role: "connector", ru: "а", gloss: { es: "sino", en: "but" } },
          { role: "noun", ru: "метро", gloss: { es: "metro", en: "metro" } },
          { role: "connector", ru: "А", gloss: { es: "y", en: "and" } },
          { role: "adv", ru: "где", gloss: { es: "dónde", en: "where" } },
          { role: "noun", ru: "аптека?", gloss: { es: "¿farmacia?", en: "pharmacy?" } },
          { role: "noun", ru: "Аптека", gloss: { es: "farmacia", en: "pharmacy" } },
          { role: "adv", ru: "там", gloss: { es: "allí (Там)", en: "there (Там)" } },
          { role: "verb", ru: "Скажите,", gloss: { es: "diga (imper.)", en: "tell (imper.)" } },
          { role: "adv", ru: "пожалуйста,", gloss: { es: "por favor", en: "please" } },
          { role: "adv", ru: "когда", gloss: { es: "cuándo", en: "when" } },
          { role: "adv", ru: "жарко?", gloss: { es: "¿calor?", en: "hot?" } },
          { role: "adv", ru: "Летом.", gloss: { es: "en verano", en: "in summer" } },
        ],
        coloredExampleGloss: { es: "Mini-diálogo que combina negación, А, Где, imperativo y estado impersonal.", en: "Mini-dialogue combining negation, А, Где, imperative and impersonal state." },
      },
    ],
  },

  // ---------- 4. EJERCICIOS TEMÁTICOS ----------
  exercises: {
    themes: [
      {
        id: "l4-ex-negation",
        title: { es: "Отрицание: не / нет / «Это не аптека»", en: "Negation: не / нет / 'Это не аптека'" },
        desc: { es: "Distingue «не» (partícula que niega una palabra) de «нет» (respuesta/ausencia); construye el triple de «Это» y «не ... а ...».", en: "Distinguish 'не' (particle negating a word) from 'нет' (response/absence); build the 'Это' triple and 'не ... а ...'." },
        items: [
          {
            kind: "choice",
            id: "l4-n1",
            context: { es: "«Это ___ аптека.»", en: "'Это ___ аптека.'" },
            sentenceRu: "Это ___ аптека.",
            sentence: { es: "Esto no es la farmacia.", en: "This is not the pharmacy." },
            options: ["не", "нет", "ни", "а"],
            answer: "не",
            explanation: { es: "Regla: «не» niega el sustantivo dentro de la frase: el negativo de «Это аптека» es «Это не аптека».\nAsí se ve: «Это не аптека.»", en: "Rule: 'не' negates the noun inside the sentence: the negative of 'Это аптека' is 'Это не аптека'.\nLike this: 'Это не аптека.'" },
          },
          {
            kind: "fill",
            id: "l4-n2",
            ruTemplate: "—Это аптека? —___ (respuesta «no»).",
            answer: "Нет",
            hint: { es: "Regla: la respuesta independiente «no» se dice «Нет», no «Не».\nAsí se ve: «—Это аптека? —Нет.»", en: "Rule: the standalone reply 'no' is 'Нет', not 'Не'.\nLike this: '—Это аптека? —Нет.'" },
            options: ["Нет", "Не", "Нет, не", "А"],
          },
          {
            kind: "error",
            id: "l4-n3",
            sentenceRu: "Это не аптека, и метро.",
            errorWord: "и",
            fixWord: "а",
            explanation: { es: "Regla: la oposición «no X, sino Y» se dice con «не» y «а»: «а» es la conjunción contrastiva, no «и».\nAsí se ve: «Это не аптека, а метро.»", en: "Rule: the opposition 'not X, but Y' is said with 'не' and 'а': 'а' is the contrastive conjunction, not 'и'.\nLike this: 'Это не аптека, а метро.'" },
          },
          {
            kind: "translate",
            id: "l4-n4",
            es: "Esto no es la farmacia, sino el metro.",
            answer: "Это не аптека, а метро.",
            accept: ["Это не аптека, а метро.", "Это не аптека, а метро", "Это не аптека,а метро."],
            hint: { es: "Regla: «не» va delante del sustantivo negado y «а» introduce lo que sí es.\nAsí se ve: «Это не аптека, а метро.»", en: "Rule: 'не' goes before the negated noun and 'а' introduces what it really is.\nLike this: 'Это не аптека, а метро.'" },
            en: "This is not the pharmacy, but the metro.",
          },
          {
            kind: "match",
            id: "l4-n5",
            adjRu: "Ивана нет",
            nounRu: "Иван",
            gender: "m",
            gloss: { es: "la frase de ausencia del Урок 4", en: "the Lesson 4 absence sentence" },
            distractors: ["Ивана не", "Иван там", "Анна там"],
          },
          {
            kind: "qa",
            id: "l4-n6",
            qRu: "—Это метро? —Нет, это не метро. А это что?",
            aRu: "Это аптека.",
            qGloss: { es: "—¿Es el metro? —No, no es el metro. ¿Y esto qué es? (Es la farmacia.)", en: "—Is this the metro? —No, this isn't the metro. And what is this? (It is the pharmacy.)" },
            aGloss: { es: "Es la farmacia.", en: "It's the pharmacy." },
            distractors: ["Это метро.", "Это кафе.", "Это школа."],
          },
        ],
      },
      {
        id: "l4-ex-where",
        title: { es: "«Где?» (¿dónde?): pregunta de lugar + Здесь/Тут/Там", en: "'Где?' (where?): location question + Здесь/Тут/Там" },
        desc: { es: "Forma la pregunta de lugar «Где + sustantivo?» y responde con Здесь/Тут (aquí) y Там (allí).", en: "Form the location question 'Где + noun?' and answer with Здесь/Тут (here) and Там (there)." },
        items: [
          {
            kind: "choice",
            id: "l4-w1",
            context: { es: "«___ аптека?» (¿dónde está la farmacia?).", en: "'___ аптека?' (where is the pharmacy?)." },
            sentenceRu: "___ аптека?",
            sentence: { es: "¿Dónde está la farmacia?", en: "Where is the pharmacy?" },
            options: ["Где", "Это", "Тут", "Там"],
            answer: "Где",
            explanation: { es: "Regla: «Где» es la palabra interrogativa de lugar: pregunta «¿dónde?».\nAsí se ve: «Где аптека?»", en: "Rule: 'Где' is the question word for place: it asks 'where?'.\nLike this: 'Где аптека?'" },
          },
          {
            kind: "fill",
            id: "l4-w2",
            ruTemplate: "—Где метро? —Метро ___ (allí).",
            answer: "там",
            hint: { es: "Regla: «там» significa «allí»; «тут» y «здесь» significan «aquí».\nAsí se ve: «Метро там.»", en: "Rule: 'там' means 'there'; 'тут' and 'здесь' mean 'here'.\nLike this: 'Метро там.'" },
            options: ["там", "тут", "здесь", "где"],
          },
          {
            kind: "error",
            id: "l4-w3",
            sentenceRu: "Где это аптека?",
            errorWord: "это",
            fixWord: "",
            explanation: { es: "Regla: «Где» ya es palabra interrogativa: la pregunta no lleva «Это», así que se elimina.\nAsí se ve: «Где аптека.»", en: "Rule: 'Где' is already a question word: the question takes no 'Это', so it is deleted.\nLike this: 'Где аптека.'" },
          },
          {
            kind: "translate",
            id: "l4-w4",
            es: "¿Dónde está el metro?",
            answer: "Где метро?",
            accept: ["Где метро?", "Где метро"],
            hint: { es: "Regla: «Где» pregunta el lugar sin «Это» y con el sustantivo tal cual.\nAsí se ve: «Где метро?»", en: "Rule: 'Где' asks for the place without 'Это' and with the noun as it is.\nLike this: 'Где метро?'" },
            en: "Where is the metro?",
          },
          {
            kind: "match",
            id: "l4-w5",
            adjRu: "Где метро?",
            nounRu: "метро",
            gender: "m",
            gloss: { es: "la pregunta abierta que pide el lugar de «метро»", en: "the open question that asks for the place of «метро»" },
            distractors: ["Это метро?", "Тут метро?", "Там метро?"],
          },
          {
            kind: "qa",
            id: "l4-w6",
            qRu: "—Где Анна? —Она тут. А где Иван?",
            aRu: "Иван там.",
            qGloss: { es: "—¿Dónde está Ana? —Está aquí. ¿Y dónde está Iván? (No está aquí.)", en: "—Where is Anna? —She is here. And where is Ivan? (He is not here.)" },
            aGloss: { es: "Iván está allí.", en: "Ivan is there." },
            distractors: ["Иван тут.", "Анна там.", "Аптека там."],
          },
        ],
      },
      {
        id: "l4-ex-imperative",
        title: { es: "Императив: Дай(те)! / Скажи(те)! (tú/usted)", en: "Imperative: Дай(те)! / Скажи(те)! (tú/usted)" },
        desc: { es: "Elige la forma tú/usted del imperativo (Дай/Дайте, Скажи/Скажите) y combina con «пожалуйста» y el objeto.", en: "Choose the tú/usted imperative form (Дай/Дайте, Скажи/Скажите) and combine with 'пожалуйста' and the object." },
        items: [
          {
            kind: "choice",
            id: "l4-i1",
            context: { es: "«___, пожалуйста, ручку.» (déme, usted).", en: "'___, пожалуйста, ручку.' (give me, usted)." },
            sentenceRu: "___, пожалуйста, ручку.",
            sentence: { es: "Déme, por favor, el bolígrafo.", en: "Give me the pen, please." },
            options: ["Дайте", "Дай", "Скажи", "Скажите"],
            answer: "Дайте",
            explanation: { es: "Regla: el imperativo de usted añade «-те» a la base de tú: de «дать» sale «Дайте».\nAsí se ve: «Дайте, пожалуйста, ручку.»", en: "Rule: the usted imperative adds '-те' to the tú base: from 'дать' comes 'Дайте'.\nLike this: 'Дайте, пожалуйста, ручку.'" },
          },
          {
            kind: "fill",
            id: "l4-i2",
            ruTemplate: "___, пожалуйста, где метро? (dígame, usted)",
            answer: "Скажите",
            hint: { es: "Regla: el imperativo de usted de «сказать» es «Скажите», con «-ите».\nAsí se ve: «Скажите, пожалуйста, где метро.»", en: "Rule: the usted imperative of 'сказать' is 'Скажите', with '-ите'.\nLike this: 'Скажите, пожалуйста, где метро.'" },
            options: ["Скажите", "Скажи", "Дай", "Дайте"],
          },
          {
            kind: "error",
            id: "l4-i3",
            sentenceRu: "Дай, пожалуйста, ручку. (a un desconocido, usted)",
            errorWord: "Дай",
            fixWord: "Дайте",
            explanation: { es: "Regla: con un desconocido se trata de usted: el imperativo lleva «-те» y es «Дайте».\nAsí se ve: «Дайте, пожалуйста, ручку.»", en: "Rule: with a stranger you use usted: the imperative takes '-те' and is 'Дайте'.\nLike this: 'Дайте, пожалуйста, ручку.'" },
          },
          {
            kind: "translate",
            id: "l4-i4",
            es: "Dame, por favor, el bolígrafo. (tú)",
            answer: "Дай, пожалуйста, ручку.",
            accept: ["Дай, пожалуйста, ручку.", "Дай, пожалуйста, ручку", "Дай ручку, пожалуйста."],
            hint: { es: "Regla: «Дай» (tú) + «пожалуйста» + el objeto en acusativo «ручку».\nAsí se ve: «Дай, пожалуйста, ручку.»", en: "Rule: 'Дай' (tú) + 'пожалуйста' + the object in the accusative, 'ручку'.\nLike this: 'Дай, пожалуйста, ручку.'" },
            en: "Give me the pen, please. (tú)",
          },
          {
            kind: "match",
            id: "l4-i5",
            adjRu: "Дайте",
            nounRu: "дать",
            gender: "m",
            gloss: { es: "el imperativo de usted del verbo «дать»", en: "the usted imperative of the verb 'дать'" },
            distractors: ["Дай", "Скажите", "Скажи"],
          },
          {
            kind: "qa",
            id: "l4-i6",
            qRu: "Скажите, пожалуйста, где аптека?",
            aRu: "Аптека там.",
            qGloss: { es: "Dígame, por favor, ¿dónde está la farmacia? (No está aquí.)", en: "Tell me, please, where is the pharmacy? (It is not here.)" },
            aGloss: { es: "La farmacia está allí.", en: "The pharmacy is there." },
            distractors: ["Аптека тут.", "Аптека здесь.", "Метро там."],
          },
        ],
      },
      {
        id: "l4-ex-gender-places",
        title: { es: "Обобщение рода + lugares (incl. indeclinables)", en: "Gender consolidation + places (incl. indeclinables)" },
        desc: { es: "Aplica las reglas de género del Урок 2 al vocabulario de lugares, incluyendo los indeclinables extranjerismos (метро, кафе, такси).", en: "Apply Lesson 2's gender rules to place vocabulary, including indeclinable loanwords (метро, кафе, такси)." },
        items: [
          {
            kind: "choice",
            id: "l4-g1",
            context: { es: "¿Género de «аптека» (farmacia)?", en: "Gender of 'аптека' (pharmacy)?" },
            sentenceRu: "аптека",
            sentence: { es: "Palabra «аптека».", en: "Word 'аптека'." },
            options: ["ж", "м", "с"],
            answer: "ж",
            explanation: { es: "Regla: los sustantivos en «-а» son femeninos: «аптека» es ж.\nAsí se ve: «Это аптека.»", en: "Rule: nouns ending in '-а' are feminine: 'аптека' is feminine.\nLike this: 'Это аптека.'" },
          },
          {
            kind: "fill",
            id: "l4-g2",
            ruTemplate: "Это ___ (el metro).",
            answer: "метро",
            hint: { es: "Regla: «метро» es indeclinable: una sola forma en todos los casos.\nAsí se ve: «Это метро.»", en: "Rule: 'метро' is indeclinable: a single form in every case.\nLike this: 'Это метро.'" },
            options: ["метро", "метра", "метру", "метром"],
          },
          {
            kind: "error",
            id: "l4-g3",
            sentenceRu: "Это не кафе, а кафа. (café, indeclinable)",
            errorWord: "кафа",
            fixWord: "кафе",
            explanation: { es: "Regla: «кафе» es un extranjerismo indeclinable: su forma no cambia, nunca «кафа».\nAsí se ve: «Это кафе.»", en: "Rule: 'кафе' is an indeclinable loanword: its form does not change, never 'кафа'.\nLike this: 'Это кафе.'" },
          },
          {
            kind: "translate",
            id: "l4-g4",
            es: "¿Es el museo?",
            answer: "Это музей?",
            accept: ["Это музей?", "Это музей"],
            hint: { es: "Regla: la pregunta sin palabra interrogativa lleva «Это» y entonación ascendente (ИК-3).\nAsí se ve: «Это музей?»", en: "Rule: the question without a question word takes 'Это' and rising intonation (ИК-3).\nLike this: 'Это музей?'" },
            en: "Is this the museum?",
          },
          {
            kind: "match",
            id: "l4-g5",
            adjRu: "Это метро.",
            nounRu: "метро",
            gender: "m",
            gloss: { es: "la frase que dice qué es «метро»", en: "the sentence that says what «метро» is" },
            distractors: ["Метро тут.", "Метро там.", "Нет метро."],
          },
          {
            kind: "qa",
            id: "l4-g6",
            qRu: "Это аптека или метро?",
            aRu: "Это аптека.",
            qGloss: { es: "¿Es la farmacia o el metro? (Es la farmacia.)", en: "Is this the pharmacy or the metro? (It is the pharmacy.)" },
            aGloss: { es: "Es la farmacia.", en: "It's the pharmacy." },
            distractors: ["Это метро.", "Это кафе.", "Это школа."],
          },
        ],
      },
      {
        id: "l4-ex-when-state",
        title: { es: "«Когда жарко?»: cuando + estados impersonales", en: "'Когда жарко?': when + impersonal states" },
        desc: { es: "Practica «когда» (¿cuándo?) y los estados impersonales жарко/холодно/тепло (sin sujeto, como «hace calor»).", en: "Practice 'когда' (when?) and the impersonal states жарко/холодно/тепло (no subject, like 'hace calor')." },
        items: [
          {
            kind: "choice",
            id: "l4-k1",
            context: { es: "«___ жарко?» (¿cuándo hace calor?).", en: "'___ жарко?' (when is it hot?)." },
            sentenceRu: "___ жарко?",
            sentence: { es: "¿Cuándo hace calor?", en: "When is it hot?" },
            options: ["Когда", "Где", "Здесь", "Сейчас"],
            answer: "Когда",
            explanation: { es: "Regla: «Когда» es la palabra interrogativa de tiempo: pregunta «¿cuándo?».\nAsí se ve: «Когда жарко?»", en: "Rule: 'Когда' is the question word for time: it asks 'when?'.\nLike this: 'Когда жарко?'" },
          },
          {
            kind: "fill",
            id: "l4-k2",
            ruTemplate: "Здесь ___ (hace calor).",
            answer: "жарко",
            hint: { es: "Regla: «жарко» significa «hace calor»: estado impersonal, sin sujeto.\nAsí se ve: «Здесь жарко.»", en: "Rule: 'жарко' means 'it's hot': impersonal state, no subject.\nLike this: 'Здесь жарко.'" },
            options: ["жарко", "холодно", "тепло"],
          },
          {
            kind: "error",
            id: "l4-k3",
            sentenceRu: "Здесь делает жарко.",
            errorWord: "делает",
            fixWord: "",
            explanation: { es: "Regla: el ruso no usa un verbo como «hacer» en los estados: el adverbio solo basta, «Здесь жарко».\nAsí se ve: «Здесь жарко.»", en: "Rule: Russian uses no verb like 'hacer' for states: the adverb alone suffices, 'Здесь жарко'.\nLike this: 'Здесь жарко.'" },
          },
          {
            kind: "translate",
            id: "l4-k4",
            es: "Ahora hace frío.",
            answer: "Сейчас холодно.",
            accept: ["Сейчас холодно.", "Сейчас холодно"],
            hint: { es: "Regla: «Сейчас» (ahora) + el estado impersonal «холодно», sin verbo.\nAsí se ve: «Сейчас холодно.»", en: "Rule: 'Сейчас' (now) + the impersonal state 'холодно', with no verb.\nLike this: 'Сейчас холодно.'" },
            en: "It's cold now.",
          },
          {
            kind: "match",
            id: "l4-k5",
            adjRu: "Когда жарко?",
            nounRu: "жарко",
            gender: "m",
            gloss: { es: "la pregunta abierta que pide el tiempo de «жарко»", en: "the open question that asks for the time of «жарко»" },
            distractors: ["Где жарко?", "Здесь жарко?", "Сейчас жарко?"],
          },
          {
            kind: "qa",
            id: "l4-k6",
            qRu: "Когда жарко? А когда холодно?",
            aRu: "Летом жарко, а зимой холодно.",
            qGloss: { es: "¿Cuándo hace calor? ¿Y cuándo hace frío? (En verano hace calor.)", en: "When is it hot? And when is it cold? (In summer it is hot.)" },
            aGloss: { es: "En verano hace calor, y en invierno hace frío.", en: "It's hot in summer, and cold in winter." },
            distractors: ["Летом жарко.", "Зимой холодно.", "Летом холодно, а зимой жарко."],
          },
        ],
      },
      {
        id: "l4-ex-mixed",
        title: { es: "Repaso mixto: negación + Где/Когда + imperativo + género", en: "Mixed review: negation + Где/Когда + imperative + gender" },
        desc: { es: "Preguntas variadas que combinan las piezas del Урок 4 (negación, localización, imperativo, género).", en: "Varied questions combining Lesson 4's pieces (negation, location, imperative, gender)." },
        items: [
          {
            kind: "choice",
            id: "l4-m1",
            context: { es: "«Это не аптека, ___ метро.»", en: "'Это не аптека, ___ метро.'" },
            sentenceRu: "Это не аптека, ___ метро.",
            sentence: { es: "Esto no es la farmacia, ___ el metro.", en: "This is not the pharmacy, ___ the metro." },
            options: ["а", "и", "но", "или"],
            answer: "а",
            explanation: { es: "Regla: la oposición «no X, sino Y» se dice con «не» delante del primer sustantivo y «а» delante del segundo.\nAsí se ve: «Это не аптека, а метро.»", en: "Rule: the opposition 'not X, but Y' is said with 'не' before the first noun and 'а' before the second.\nLike this: 'Это не аптека, а метро.'" },
          },
          {
            kind: "fill",
            id: "l4-m2",
            ruTemplate: "Дай ___ (el libro).",
            answer: "книгу",
            hint: { es: "Regla: el objeto de «Дай» va en acusativo: «книга», femenino en «-а», pasa a «книгу», como «ручка» pasa a «ручку».\nAsí se ve: «Дай книгу.»", en: "Rule: the object of 'Дай' goes in the accusative: 'книга', feminine in '-а', becomes 'книгу', like 'ручка' becomes 'ручку'.\nLike this: 'Дай книгу.'" },
            options: ["книгу", "книга", "книге", "книги"],
          },
          {
            kind: "error",
            id: "l4-m3",
            sentenceRu: "Это аптека? Не.",
            errorWord: "Не",
            fixWord: "Нет",
            explanation: { es: "Regla: la respuesta independiente «no» es «Нет»; «не» niega una palabra dentro de la frase.\nAsí se ve: «—Это аптека? —Нет.»", en: "Rule: the standalone reply 'no' is 'Нет'; 'не' negates a word inside the sentence.\nLike this: '—Это аптека? —Нет.'" },
          },
          {
            kind: "translate",
            id: "l4-m4",
            es: "—¿Es la farmacia? —No, no es la farmacia, sino el metro. ¿Y dónde está el metro?",
            answer: "—Это аптека? —Нет, это не аптека, а метро. А где метро?",
            accept: ["—Это аптека? —Нет, это не аптека, а метро. А где метро?", "Это аптека? Нет, это не аптека, а метро. А где метро?"],
            hint: { es: "Regla: el diálogo combina la pregunta con «Это», la respuesta «Нет», la oposición de «не» con «а» y la repregunta de lugar con «А».\nAsí se ve: «—Это аптека? —Нет, это не аптека, а метро. А где метро?»", en: "Rule: the dialogue combines the 'Это' question, the reply 'Нет', the opposition of 'не' with 'а' and the place follow-up with 'А'.\nLike this: '—Это аптека? —Нет, это не аптека, а метро. А где метро?'" },
            en: "—Is this the pharmacy? —No, it's not the pharmacy, but the metro. And where is the metro?",
          },
          {
            kind: "match",
            id: "l4-m5",
            adjRu: "Скажите, пожалуйста, где аптека?",
            nounRu: "сказать",
            gender: "m",
            gloss: { es: "la petición de usted, con el verbo «сказать», que pregunta por el lugar de la farmacia", en: "the usted request, with the verb «сказать», that asks for the place of the pharmacy" },
            distractors: ["Скажи, пожалуйста, где аптека?", "Дайте, пожалуйста, где аптека?", "Скажите, пожалуйста, где метро?"],
          },
          {
            kind: "qa",
            id: "l4-m6",
            qRu: "Скажите, пожалуйста, это аптека?",
            aRu: "Нет, это не аптека, это кафе. Аптека там.",
            qGloss: { es: "Dígame, por favor, ¿es la farmacia? (La respuesta es no: es un café.)", en: "Tell me, please, is this the pharmacy? (The answer is no: it is a café.)" },
            aGloss: { es: "No, no es la farmacia, es un café. La farmacia está allí.", en: "No, it's not the pharmacy, it's a cafe. The pharmacy is there." },
            distractors: ["Да, это аптека.", "Нет, это не аптека, это школа. Аптека там.", "Не, это не аптека, это кафе."],
          },
        ],
      },
      {
        id: "l4-ex-frases",
        title: { es: "Compón frases", en: "Build sentences" },
        desc: { es: "Ordena las palabras y traduce frases enteras con lo que enseña la lección.", en: "Put the words in order and translate whole sentences with what the lesson teaches." },
        items: [
          {
            kind: "order",
            id: "l4-o1",
            words: ["Это", "не", "аптека", "а", "метро"],
            sentence: { es: "Esto no es la farmacia, sino el metro.", en: "This is not the pharmacy, but the metro." },
          },
          {
            kind: "order",
            id: "l4-o2",
            words: ["Я", "иду", "в", "метро"],
            sentence: { es: "Voy al metro.", en: "I'm going to the metro." },
          },
          {
            kind: "order",
            id: "l4-o3",
            words: ["Скажите", "где", "аптека"],
            sentence: { es: "Dígame, ¿dónde está la farmacia?", en: "Tell me, where is the pharmacy?" },
          },
          {
            kind: "order",
            id: "l4-o4",
            words: ["Это", "не", "школа"],
            sentence: { es: "Esto no es la escuela.", en: "This is not the school." },
          },
          {
            kind: "translate",
            id: "l4-t1",
            es: "¿Dónde está Iván?",
            en: "Where is Ivan?",
            answer: "Где Иван?",
            accept: ["Где Иван?", "Где Иван"],
            hint: { es: "Regla: «Где» pregunta el lugar y va sin «Это»: «Где» + el nombre.\nAsí se ve: «Где Иван?»", en: "Rule: 'Где' asks for the place and goes without 'Это': 'Где' + the name.\nLike this: 'Где Иван?'" },
          },
          {
            kind: "translate",
            id: "l4-t2",
            es: "Iván no está.",
            en: "Ivan is not here.",
            answer: "Ивана нет.",
            accept: ["Ивана нет.", "Ивана нет"],
            hint: { es: "Regla: la ausencia se niega con «нет»: «Ивана нет».\nAsí se ve: «Ивана нет.»", en: "Rule: absence is negated with 'нет': 'Ивана нет'.\nLike this: 'Ивана нет.'" },
          },
          {
            kind: "translate",
            id: "l4-t3",
            es: "Déme un café, por favor.",
            en: "Give me a coffee, please.",
            answer: "Дайте кофе, пожалуйста.",
            accept: ["Дайте кофе, пожалуйста.", "Дайте, пожалуйста, кофе.", "Пожалуйста, дайте кофе."],
            hint: { es: "Regla: el imperativo de usted añade «-те»: «Дайте»; «пожалуйста» puede ir al final.\nAsí se ve: «Дайте кофе, пожалуйста.»", en: "Rule: the usted imperative adds '-те': 'Дайте'; 'пожалуйста' can go at the end.\nLike this: 'Дайте кофе, пожалуйста.'" },
          },
          {
            kind: "translate",
            id: "l4-t4",
            es: "Ahora hace calor.",
            en: "It's hot now.",
            answer: "Сейчас жарко.",
            accept: ["Сейчас жарко.", "Сейчас жарко"],
            hint: { es: "Regla: los estados impersonales van sin verbo ni sujeto: «Сейчас» + «жарко».\nAsí se ve: «Сейчас жарко.»", en: "Rule: impersonal states go with no verb or subject: 'Сейчас' + 'жарко'.\nLike this: 'Сейчас жарко.'" },
          },
        ],
      },
    ],
  },

  // ---------- 5. TEST DEL УРОК ----------
  lessonTest: {
    title: { es: "Test — Урок 4: отрицание (не/нет/Это не), обобщение рода, императив (Дай(те)!/Скажи(те)!) y «Где?»/«Когда?»", en: "Test — Lesson 4: negation (не/нет/Это не), gender consolidation, imperative (Дай(те)!/Скажи(те)!) and «Где?»/«Когда?»" },
    desc: {
      es: "Preguntas de respuesta libre, ordenadas de fácil a difícil. Al final recibes un diagnóstico con las áreas a reforzar.",
      en: "Free-answer questions, ordered easy to hard. At the end you get a diagnosis with the areas to reinforce.",
    },
    questions: [
      // --- FÁCIL (1-13): identificación aislada ---
      { id: "l4-q1", difficulty: "easy", category: "neg", prompt: { es: "«Это ___ аптека.» (negativo: Esto no es la farmacia).", en: "'Это ___ аптека.' (negative: This is not the pharmacy)." }, answer: "не", trap: { es: "Regla: «не» niega el sustantivo dentro de la frase; «нет» es respuesta o ausencia.\nAsí se ve: «Это не аптека.»", en: "Rule: 'не' negates the noun within the sentence; 'нет' is a reply or absence.\nLike this: 'Это не аптека.'" } },
      { id: "l4-q2", difficulty: "easy", category: "neg", prompt: { es: "«—Это аптека? —___» (respuesta «no»).", en: "'—Это аптека? —___' (response 'no')." }, answer: "Нет", trap: { es: "Regla: la respuesta independiente «no» se dice «Нет».\nAsí se ve: «—Это аптека? —Нет.»", en: "Rule: the standalone reply 'no' is 'Нет'.\nLike this: '—Это аптека? —Нет.'" } },
      { id: "l4-q3", difficulty: "easy", category: "neg", prompt: { es: "«нет» como palabra sola significa… (sí / no / quizá).", en: "'нет' as a standalone word means… (yes / no / maybe)." }, answer: "no", trap: { es: "Regla: «нет» sola es la respuesta «no»; «не» es la partícula que niega dentro de la frase.\nAsí se ve: «—Это аптека? —Нет (no).»", en: "Rule: 'нет' alone is the reply 'no'; 'не' is the particle that negates within the sentence.\nLike this: '—Это аптека? —Нет (no).'" } },
      { id: "l4-q4", difficulty: "easy", category: "where", prompt: { es: "«___ аптека?» (¿dónde está la farmacia?).", en: "'___ аптека?' (where is the pharmacy?)." }, answer: "Где", trap: { es: "Regla: «Где» pregunta el lugar; «Когда» pregunta el tiempo.\nAsí se ve: «Где аптека.»", en: "Rule: 'Где' asks for the place; 'Когда' asks for the time.\nLike this: 'Где аптека.'" } },
      { id: "l4-q5", difficulty: "easy", category: "where", prompt: { es: "«Где» significa… (dónde / cuándo / quién).", en: "'Где' means… (where / when / who)." }, answer: "dónde", trap: { es: "Regla: «Где» significa «dónde»: pregunta de lugar.\nAsí se ve: «Где аптека? (dónde está la farmacia).»", en: "Rule: 'Где' means 'where': a place question.\nLike this: 'Где аптека? (dónde está la farmacia).'" },
      accept: ["where"]
      },
      { id: "l4-q6", difficulty: "easy", category: "imperative", prompt: { es: "«Дай» significa… (da, tú / dé, usted).", en: "'Дай' means… (give, tú / give, usted)." }, answer: "da, tú", trap: { es: "Regla: «Дай» es la forma de tú del imperativo de «дать»: la base, sin «-те».\nAsí se ve: «Дай, пожалуйста, ручку (da, tú).»", en: "Rule: 'Дай' is the tú form of the imperative of 'дать': the base, without '-те'.\nLike this: 'Дай, пожалуйста, ручку (da, tú).'" },
      accept: ["give, tú"]
      },
      { id: "l4-q7", difficulty: "easy", category: "imperative", prompt: { es: "«Дайте» significa… (da, tú / dé, usted).", en: "'Дайте' means… (give, tú / give, usted)." }, answer: "dé, usted", trap: { es: "Regla: «Дайте» es la forma de usted: la base de tú con «-те».\nAsí se ve: «Дайте, пожалуйста, ручку (dé, usted).»", en: "Rule: 'Дайте' is the usted form: the tú base with '-те'.\nLike this: 'Дайте, пожалуйста, ручку (dé, usted).'" },
      accept: ["give, usted"]
      },
      { id: "l4-q8", difficulty: "easy", category: "gender", prompt: { es: "¿Género de «аптека» (farmacia)?", en: "Gender of 'аптека' (pharmacy)?" }, answer: "ж", accept: ["f", "femenino", "feminine"], options: { es: ["masculino", "femenino", "neutro"], en: ["masculine", "feminine", "neuter"] }, trap: { es: "Regla: los sustantivos en «-а» son femeninos: «аптека» acaba en «-а».\nAsí se ve: «Это аптека.»", en: "Rule: nouns ending in '-а' are feminine: 'аптека' ends in '-а'.\nLike this: 'Это аптека.'" } },
      { id: "l4-q9", difficulty: "easy", category: "gender", prompt: { es: "¿Género de «метро»? ¿Y es declinable?", en: "Gender of 'метро'? And is it declinable?" }, answer: "с, indeclinable", accept: ["n, indeclinable", "neutro, indeclinable", "neuter, indeclinable"], options: { es: ["neutro, indeclinable", "neutro, declinable", "masculino, declinable", "femenino, declinable"], en: ["neuter, indeclinable", "neuter, declinable", "masculine, declinable", "feminine, declinable"] }, trap: { es: "Regla: «метро» es un extranjerismo en «-о»: género neutro (с) y no se declina.\nAsí se ve: «Это метро (indeclinable).»", en: "Rule: 'метро' is a loanword ending in '-о': neuter gender and it does not decline.\nLike this: 'Это метро (indeclinable).'" } },
      { id: "l4-q10", difficulty: "easy", category: "eto", prompt: { es: "Traduce: «¿Es la farmacia?»", en: "Translate: 'Is this the pharmacy?'" }, answer: "Это аптека?", accept: ["Это аптека?", "Это аптека"], trap: { es: "Regla: la pregunta sin palabra interrogativa se hace con «Это» y entonación ascendente (ИК-3).\nAsí se ve: «Это аптека?»", en: "Rule: the question without a question word is built with 'Это' and rising intonation (ИК-3).\nLike this: 'Это аптека?'" } },
      { id: "l4-q11", difficulty: "easy", category: "time", prompt: { es: "«когда» significa… (dónde / cuándo / quién).", en: "'когда' means… (where / when / who)." }, answer: "cuándo", trap: { es: "Regla: «когда» significa «cuándo»: pregunta el tiempo.\nAsí se ve: «Когда жарко? (cuándo hace calor).»", en: "Rule: 'когда' means 'when': it asks about time.\nLike this: 'Когда жарко? (cuándo hace calor).'" },
      accept: ["when"]
      },
      { id: "l4-q12", difficulty: "easy", category: "neg", prompt: { es: "¿Cuál es la partícula que se pone delante de la palabra negada? (не/нет).", en: "Which particle is placed before the negated word? (не/нет)." }, answer: "не", trap: { es: "Regla: la partícula que precede a la palabra negada es «не», escrita separada.\nAsí se ve: «Это не аптека.»", en: "Rule: the particle placed before the negated word is 'не', written separately.\nLike this: 'Это не аптека.'" } },
    { id: "l4-q12c", difficulty: "easy", category: "order", prompt: { es: "Ordena las palabras y escribe la frase:", en: "Order the words and write the sentence:" }, answer: "Это не метро.", words: ["Это", "не", "метро"], trap: { es: "Regla: para negar, «не» va entre «Это» y el sustantivo.\nAsí se ve: «Это не метро.»", en: "Rule: to negate, 'не' goes between 'Это' and the noun.\nLike this: 'Это не метро.'" } },
      // --- MEDIO (14-28): completar / traducir corto ---
      { id: "l4-q13", difficulty: "medium", category: "neg", prompt: { es: "Traduce: «Esto no es la farmacia.»", en: "Translate: 'This is not the pharmacy.'" }, answer: "Это не аптека.", accept: ["Это не аптека.", "Это не аптека"], trap: { es: "Regla: el negativo inserta «не» entre «Это» y el sustantivo.\nAsí se ve: «Это не аптека.»", en: "Rule: the negative inserts 'не' between 'Это' and the noun.\nLike this: 'Это не аптека.'" } },
      { id: "l4-q14", difficulty: "medium", category: "neg", prompt: { es: "Completa: «—Это метро? —___, это не метро, это аптека.»", en: "Fill in: '—Это метро? —___, это не метро, это аптека.'" }, answer: "Нет", trap: { es: "Regla: la respuesta «no» es «Нет»; después «не» niega el sustantivo: «это не метро».\nAsí se ve: «—Это метро? —Нет, это не метро.»", en: "Rule: the reply 'no' is 'Нет'; then 'не' negates the noun: 'это не метро'.\nLike this: '—Это метро? —Нет, это не метро.'" } },
      { id: "l4-q15", difficulty: "medium", category: "where", prompt: { es: "Traduce: «¿Dónde está el metro?»", en: "Translate: 'Where is the metro?'" }, answer: "Где метро?", accept: ["Где метро?", "Где метро"], trap: { es: "Regla: «Где» pregunta el lugar sin «Это» y con el sustantivo en nominativo (bloque).\nAsí se ve: «Где метро?»", en: "Rule: 'Где' asks for the place without 'Это' and with the noun in the nominative (block).\nLike this: 'Где метро?'" } },
      { id: "l4-q16", difficulty: "medium", category: "where", prompt: { es: "«—Где Анна? —Она ___» (aquí).", en: "'—Где Анна? —Она ___' (here)." }, answer: "здесь", accept: ["здесь", "тут"], trap: { es: "Regla: «здесь» (o «тут») significa «aquí»; «там» es «allí».\nAsí se ve: «Она здесь.»", en: "Rule: 'здесь' (or 'тут') means 'here'; 'там' means 'there'.\nLike this: 'Она здесь.'" } },
      { id: "l4-q17", difficulty: "medium", category: "imperative", prompt: { es: "Traduce: «Dame, por favor, el bolígrafo.» (tú)", en: "Translate: 'Give me the pen, please.' (tú)" }, answer: "Дай, пожалуйста, ручку.", accept: ["Дай, пожалуйста, ручку.", "Дай, пожалуйста, ручку", "Дай ручку, пожалуйста."], trap: { es: "Regla: «Дай» (tú) + «пожалуйста» + el objeto en acusativo «ручку».\nAsí se ve: «Дай, пожалуйста, ручку.»", en: "Rule: 'Дай' (tú) + 'пожалуйста' + the object in the accusative, 'ручку'.\nLike this: 'Дай, пожалуйста, ручку.'" } },
      { id: "l4-q18", difficulty: "medium", category: "imperative", prompt: { es: "«Скажи» = ___ (tú) ; «Скажите» = ___ (usted).", en: "'Скажи' = ___ (tú) ; 'Скажите' = ___ (usted)." }, answer: "di / diga", accept: ["di / diga", "di/diga", "di; diga"], trap: { es: "Regla: «Скажи» es «di» (tú) y «Скажите» es «diga» (usted, con «-ите»).\nAsí se ve: «Скажи (di) и Скажите (diga).»", en: "Rule: 'Скажи' is 'say' (tú) and 'Скажите' is 'say' (usted, with '-ите').\nLike this: 'Скажи (di) и Скажите (diga).'" } },
      { id: "l4-q19", difficulty: "medium", category: "imperative", prompt: { es: "«Дай» es ¿tú o usted?; «Дайте» es ¿tú o usted?", en: "'Дай' is tú or usted?; 'Дайте' is tú or usted?" }, answer: "Дай=tú; Дайте=usted", accept: ["Дай=tú; Дайте=usted", "Дай=tu;Дайте=usted", "Дай tú, Дайте usted"], trap: { es: "Regla: la base «Дай» es de tú; «Дайте» añade «-те» para el usted.\nAsí se ve: «Дай (tú) и Дайте (usted).»", en: "Rule: the base 'Дай' is tú; 'Дайте' adds '-те' for usted.\nLike this: 'Дай (tú) и Дайте (usted).'" } },
      { id: "l4-q20", difficulty: "medium", category: "gender", prompt: { es: "«Это не аптека, это ___» (metro, с indeclinable).", en: "'Это не аптека, это ___' (metro, neuter indeclinable)." }, answer: "метро", trap: { es: "Regla: «метро» es indeclinable: su forma no cambia.\nAsí se ve: «Это метро.»", en: "Rule: 'метро' is indeclinable: its form does not change.\nLike this: 'Это метро.'" } },
      { id: "l4-q21", difficulty: "medium", category: "eto", prompt: { es: "¿Cuál es la PREGUNTA (ИК-3, sin palabra interrogativa) sobre si es la farmacia?", en: "Which is the QUESTION (ИК-3, no question word) about whether it's the pharmacy?" }, answer: "Это аптека?", accept: ["Это аптека?", "Это аптека"], trap: { es: "Regla: la pregunta sin palabra interrogativa: «Это» + sustantivo con entonación ascendente (ИК-3).\nAsí se ve: «Это аптека?»", en: "Rule: the question without a question word: 'Это' + noun with rising intonation (ИК-3).\nLike this: 'Это аптека?'" } },
      { id: "l4-q22", difficulty: "medium", category: "time", prompt: { es: "Traduce: «¿Cuándo hace calor?»", en: "Translate: 'When is it hot?'" }, answer: "Когда жарко?", accept: ["Когда жарко?", "Когда жарко"], trap: { es: "Regla: «Когда» pregunta el tiempo y «жарко» es el estado impersonal «hace calor».\nAsí se ve: «Когда жарко?»", en: "Rule: 'Когда' asks about time and 'жарко' is the impersonal state 'it's hot'.\nLike this: 'Когда жарко?'" } },
      { id: "l4-q23", difficulty: "medium", category: "time", prompt: { es: "«жарко» significa… (hace calor / hace frío / está templado).", en: "'жарко' means… (it's hot / it's cold / it's warm)." }, answer: "hace calor", trap: { es: "Regla: «жарко» significa «hace calor»; «холодно» es «hace frío» y «тепло» «está templado».\nAsí se ve: «Здесь жарко (hace calor).»", en: "Rule: 'жарко' means 'it's hot'; 'холодно' is 'it's cold' and 'тепло' 'it's warm'.\nLike this: 'Здесь жарко (hace calor).'" },
      accept: ["it's hot"]
      },
      { id: "l4-q24", difficulty: "medium", category: "where", prompt: { es: "«—Где Иван? —___» (allí).", en: "'—Где Иван? —___' (there)." }, answer: "Там", trap: { es: "Regla: «Там» significa «allí»; «Здесь» y «Тут» significan «aquí».\nAsí se ve: «Метро там.»", en: "Rule: 'Там' means 'there'; 'Здесь' and 'Тут' mean 'here'.\nLike this: 'Метро там.'" } },
      { id: "l4-q25", difficulty: "medium", category: "order", prompt: { es: "Ordena las palabras y escribe la frase:", en: "Order the words and write the sentence:" }, answer: "Это не аптека.", accept: ["Это не аптека.", "Это не аптека"], words: ["Это", "не", "аптека."], trap: { es: "Regla: en el negativo «не» va entre «Это» y el sustantivo.\nAsí se ve: «Это не аптека.»", en: "Rule: in the negative 'не' goes between 'Это' and the noun.\nLike this: 'Это не аптека.'" } },
      { id: "l4-q26", difficulty: "medium", category: "greeting", prompt: { es: "Completa la fórmula cortés: «___, пожалуйста, где аптека?» (dígame, usted).", en: "Complete the polite formula: '___, пожалуйста, где аптека?' (tell me, usted)." }, answer: "Скажите", trap: { es: "Regla: la fórmula cortés usa el imperativo de usted: «Скажите» + «пожалуйста».\nAsí se ve: «Скажите, пожалуйста, где аптека.»", en: "Rule: the polite formula uses the usted imperative: 'Скажите' + 'пожалуйста'.\nLike this: 'Скажите, пожалуйста, где аптека.'" } },
    { id: "l4-q26c", difficulty: "medium", category: "order", prompt: { es: "Ordena las palabras y escribe la frase:", en: "Order the words and write the sentence:" }, answer: "Скажите, пожалуйста, где метро?", words: ["Скажите", "пожалуйста", "где", "метро"], trap: { es: "Regla: «Скажите» es el imperativo de usted; «пожалуйста» va entre comas y después viene la pregunta.\nAsí se ve: «Скажите, пожалуйста, где метро?»", en: "Rule: 'Скажите' is the usted imperative; 'пожалуйста' goes between commas and the question follows.\nLike this: 'Скажите, пожалуйста, где метро?'" } },
      // --- DIFÍCIL (29-37): frases multi-pieza / mini-diálogo ---
      { id: "l4-q27", difficulty: "hard", category: "neg", prompt: { es: "Traduce: «Esto no es la farmacia, sino el metro.»", en: "Translate: 'This is not the pharmacy, but the metro.'" }, answer: "Это не аптека, а метро.", accept: ["Это не аптека, а метро.", "Это не аптека, а метро", "Это не аптека,а метро."], trap: { es: "Regla: «no X, sino Y» se dice con «не» delante del primer sustantivo y «а» delante del segundo.\nAsí se ve: «Это не аптека, а метро.»", en: "Rule: 'not X, but Y' is said with 'не' before the first noun and 'а' before the second.\nLike this: 'Это не аптека, а метро.'" } },
      { id: "l4-q28", difficulty: "hard", category: "imperative", prompt: { es: "Traduce: «Déme, por favor, el bolígrafo.» (usted)", en: "Translate: 'Give me the pen, please.' (usted)" }, answer: "Дайте, пожалуйста, ручку.", accept: ["Дайте, пожалуйста, ручку.", "Дайте, пожалуйста, ручку", "Дайте ручку, пожалуйста."], trap: { es: "Regla: el usted añade «-те»: «Дайте» + «пожалуйста» + «ручку» en acusativo.\nAsí se ve: «Дайте, пожалуйста, ручку.»", en: "Rule: usted adds '-те': 'Дайте' + 'пожалуйста' + 'ручку' in the accusative.\nLike this: 'Дайте, пожалуйста, ручку.'" } },
      { id: "l4-q29", difficulty: "hard", category: "imperative", prompt: { es: "Traduce: «Dígame, por favor, ¿dónde está el metro?» (usted)", en: "Translate: 'Tell me, please, where is the metro?' (usted)" }, answer: "Скажите, пожалуйста, где метро?", accept: ["Скажите, пожалуйста, где метро?", "Скажите, пожалуйста, где метро", "Скажите пожалуйста, где метро?"], trap: { es: "Regla: el imperativo de usted «Скажите» + «пожалуйста» + «Где» con el sustantivo.\nAsí se ve: «Скажите, пожалуйста, где метро?»", en: "Rule: the usted imperative 'Скажите' + 'пожалуйста' + 'Где' with the noun.\nLike this: 'Скажите, пожалуйста, где метро?'" } },
      { id: "l4-q30", difficulty: "hard", category: "where", prompt: { es: "Traduce el mini-diálogo: «—¿Dónde está la farmacia? —La farmacia está aquí. ¿Y dónde está el metro? —El metro está allí.»", en: "Translate the mini-dialogue: '—Where is the pharmacy? —The pharmacy is here. And where is the metro? —The metro is there.'" }, answer: "—Где аптека? —Аптека тут. А где метро? —Метро там.", accept: ["—Где аптека? —Аптека тут. А где метро? —Метро там.", "Где аптека? Аптека тут. А где метро? Метро там.", "—Где аптека? —Аптека здесь. А где метро? —Метро там."], trap: { es: "Regla: «Где» con el sustantivo pregunta el lugar; «Тут» responde «aquí», «А» añade la pregunta siguiente y «Там» responde «allí».\nAsí se ve: «—Где аптека? —Аптека тут. А где метро? —Метро там.»", en: "Rule: 'Где' with the noun asks the place; 'Тут' answers 'here', 'А' adds the next question and 'Там' answers 'there'.\nLike this: '—Где аптека? —Аптека тут. А где метро? —Метро там.'" } },
      { id: "l4-q31", difficulty: "hard", category: "eto", prompt: { es: "Traduce el mini-diálogo: «—¿Es la farmacia? —No, no es la farmacia. Es el metro. —¿Y dónde está la farmacia? —La farmacia está allí.»", en: "Translate the mini-dialogue: '—Is this the pharmacy? —No, it's not the pharmacy. It's the metro. —And where is the pharmacy? —The pharmacy is there.'" }, answer: "—Это аптека? —Нет, это не аптека. Это метро. —А где аптека? —Аптека там.", accept: ["—Это аптека? —Нет, это не аптека. Это метро. —А где аптека? —Аптека там.", "Это аптека? Нет, это не аптека. Это метро. А где аптека? Аптека там.", "—Это аптека? —Нет, это не аптека, а метро. —А где аптека? —Аптека там."], trap: { es: "Regla: combina la pregunta con «Это», la respuesta «Нет», el negativo con «не», la identificación «Это метро», la repregunta de lugar con «А» y la respuesta «там».\nAsí se ve: «—Это аптека? —Нет, это не аптека. Это метро. —А где аптека? —Аптека там.»", en: "Rule: it combines the 'Это' question, the reply 'Нет', the negative with 'не', the identification 'Это метро', the place follow-up with 'А' and the answer 'там'.\nLike this: '—Это аптека? —Нет, это не аптека. Это метро. —А где аптека? —Аптека там.'" } },
      { id: "l4-q32", difficulty: "hard", category: "gender", prompt: { es: "«Это не аптека, это кафе» — ¿«кафе» se declina como «книга» (книгу, книге...)?", en: "'Это не аптека, это кафе' — does 'кафе' decline like 'книга' (книгу, книге...)?" }, answer: "no, кафе es indeclinable", accept: ["no, кафе es indeclinable", "no", "no, es indeclinable", "no, cafe is indeclinable", "no, it is indeclinable"], trap: { es: "Regla: «кафе» es un extranjerismo en «-е»: indeclinable, una sola forma.\nAsí se ve: «кафе es indeclinable, no se declina.»", en: "Rule: 'кафе' is a loanword ending in '-е': indeclinable, a single form.\nLike this: 'кафе es indeclinable, no se declina.'" } },
      { id: "l4-q33", difficulty: "hard", category: "time", prompt: { es: "Traduce: «¿Cuándo hace frío?»", en: "Translate: 'When is it cold?'" }, answer: "Когда холодно?", accept: ["Когда холодно?", "Когда холодно"], trap: { es: "Regla: «Когда» pregunta el tiempo y «холодно» es el estado «hace frío».\nAsí se ve: «Когда холодно?»", en: "Rule: 'Когда' asks about time and 'холодно' is the state 'it's cold'.\nLike this: 'Когда холодно?'" } },
      { id: "l4-q35", difficulty: "hard", category: "eto", prompt: { es: "Traduce la presentación completa: «—¿Es la farmacia? —No, no es la farmacia, sino el metro. ¿Y dónde está la farmacia? —Dígame, por favor, ¿la farmacia está allí?»", en: "Translate the full presentation: '—Is this the pharmacy? —No, it's not the pharmacy, but the metro. And where is the pharmacy? —Tell me, please, is the pharmacy there?'" }, answer: "—Это аптека? —Нет, это не аптека, а метро. А где аптека? —Скажите, пожалуйста, аптека там?", accept: ["—Это аптека? —Нет, это не аптека, а метро. А где аптека? —Скажите, пожалуйста, аптека там?", "Это аптека? Нет, это не аптека, а метро. А где аптека? Скажите, пожалуйста, аптека там?", "—Это аптека? —Нет, это не аптека, а метро. —А где аптека? —Скажите, пожалуйста, аптека там?"], trap: { es: "Regla: combina la pregunta con «Это», la respuesta «Нет», la oposición de «не» con «а», la repregunta de lugar con «А», el imperativo de usted «Скажите» con «пожалуйста» y la respuesta «там».\nAsí se ve: «—Это аптека? —Нет, это не аптека, а метро. А где аптека? —Скажите, пожалуйста, аптека там.»", en: "Rule: it combines the 'Это' question, the reply 'Нет', the opposition of 'не' with 'а', the place follow-up with 'А', the usted imperative 'Скажите' with 'пожалуйста', and the answer 'там'.\nLike this: '—Это аптека? —Нет, это не аптека, а метро. А где аптека? —Скажите, пожалуйста, аптека там.'" } },
      { id: "l4-q34", difficulty: "hard", category: "order", prompt: { es: "Ordena las palabras y escribe la frase:", en: "Order the words and write the sentence:" }, answer: "Дайте, пожалуйста, ручку.", accept: ["Дайте, пожалуйста, ручку.", "Дайте, пожалуйста, ручку", "Дайте пожалуйста ручку."], words: ["Дайте,", "пожалуйста,", "ручку."], trap: { es: "Regla: el usted añade «-те»: «Дайте»; «пожалуйста» va entre comas y el objeto «ручку» en acusativo.\nAsí se ve: «Дайте, пожалуйста, ручку.»", en: "Rule: usted adds '-те': 'Дайте'; 'пожалуйста' goes between commas and the object 'ручку' is in the accusative.\nLike this: 'Дайте, пожалуйста, ручку.'" } },
    ],
  },
};
