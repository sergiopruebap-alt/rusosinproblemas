import type { DorogaModule } from "./doroga1-grammar";

// ============================================================
//  FASE I · УРОК 1 — «Это Иван. Он тут.»
//  PDF: «Дорога в Россию 1», Урок 1 (pág. ~5).
//  Речевые образцы (verbatim del índice del libro):
//    «Это Иван. Он тут. Это Анна?»
//  Грамматический материал del урок (del índice del libro):
//    • Конструкция с «Это»: «Это Иван» (este es Iván), «Это Анна?»
//      (¿es Ana?), «Это не Иван» (no es Iván). «Это» es INVARIABLE:
//      no concuerda en género ni número (a diferencia del español
//      «este/esta»).
//    • Местоимения 3.ª лица: он (él), она (ella), оно (ello, neutro),
//      они (ellos/ellas). El género del pronombre concuerda con el del
//      sustantivo al que sustituye (Иван → он, Анна → она).
//    • Алфавит y sonidos del Урок 1: 6 гласные (а, о, у, э, и, ы) +
//      9 согласные (л, м, н, п, б, ф, в, т, д) = 15 letras. Sonido de
//      cada letra; trampas con el latino (в = [v], н = [n], п = [p],
//      р... no aquí). Reducción vocálica (о → [а] átona: «она» [aˈna]).
//      Pares звонкие/глухие: б-п, в-ф, д-т.
//    • Интонация: ИК-1 (declarativa, descendente: «Это Иван.») e
//      ИК-3 (pregunta sin palabra interrogativa, ascendente: «Это
//      Анна?»). El ruso marca la pregunta con «?» + entonación, sin
//      verbo auxiliar ni inversión.
//    • Saludos y presentación: Здравствуйте (formal), Привет (informal),
//      До свидания (despedida), Спасибо (gracias), Меня зовут... (me
//      llamo — forma básica; el paradigma completo llega en Урок 5).
//  Es la PRIMERA lección del Libro 1: el alumno aprende a leer las
//  15 letras del Урок 1, a decir «Это Иван», a usar он/она y a
//  preguntar «Это Анна?». No tiene prerrequisitos (es la entrada).
// ============================================================

export const L1_MODULE: DorogaModule = {
  id: "l1",
  book: 1,
  lesson: 1,
  fase: "I",
  urokTitleRu: "Это Иван. Он тут.",
  urokTitleEs: "Este es Iván. Él está aquí.",
  skill: {
    es: "Leer y pronunciar las 15 letras cirílicas (а,о,у,э,и,ы + л,м,н,п,б,ф,в,т,д), evitando trampas como в=[v] y н=[n].\nConstruir la frase identificativa con «Это»: «Это Иван» (afirm.), «Это Анна?» (pregunta ИК-3), «Это не Иван» (neg.).\nUsar los pronombres он/она/оно/они concordando con el género.\nHablar en presente sin verbo «быть»: «Он тут» (él está aquí).\nDistinguir ИК-1 (declarativa) de ИК-3 (pregunta sí/no).\nSaludar y presentarse: Здравствуйте/Привет, Меня зовут…",
    en: "Read and pronounce the 15 Cyrillic letters (а,о,у,э,и,ы + л,м,н,п,б,ф,в,т,д), avoiding traps like в=[v] and н=[n].\nBuild the identifying sentence with «Это»: «Это Иван» (affirm.), «Это Анна?» (ИК-3 question), «Это не Иван» (neg.).\nUse the pronouns он/она/оно/они agreeing with gender.\nSpeak in the present without «быть»: «Он тут» (he is here).\nTell ИК-1 (declarative) from ИК-3 (yes/no question).\nGreet and introduce yourself: Здравствуйте/Привет, Меня зовут…",
  },
  requires: [], // entrada: sin prerrequisitos

  // ---------- 1. SUB-TARJETAS DE GRAMÁTICA PURA ----------
  subCards: [
    // ---- 1.1 Конструкция «Это» ----
    {
      id: "l1-eto",
      ruleStructured: {
        lead: { es: "«Это» = «este es / esta es / es»: introduce una identificación y es INVARIABLE (no cambia de género ni de número). «Это Иван» (este es Iván), «Это Анна?» (¿es Ana?), «Это не Иван» (no es Iván).", en: "'Это' = 'this is / that is': introduces an identification and is INVARIABLE (it does not change for gender or number). 'Это Иван' (this is Ivan), 'Это Анна?' (is that Anna?), 'Это не Иван' (this is not Ivan)." },
        points: [
          { tag: { es: "invariable", en: "invariable" }, text: { es: "«Это» no concuerda: «Это Иван» (m), «Это Анна» (f), «Это окно» (n) — siempre «Это».", en: "'Это' does not agree: 'Это Иван' (m), 'Это Анна' (f), 'Это окно' (n) — always 'Это'." } },
          { tag: { es: "afirmativo", en: "affirmative" }, text: { es: "«Это + nombre»: «Это Иван.» (ИК-1, declarativa, descendente).", en: "'Это + name': 'Это Иван.' (ИК-1, declarative, falling)." } },
          { tag: { es: "pregunta", en: "question" }, text: { es: "«Это + nombre + ?»: «Это Анна?» (ИК-3, ascendente). Sin verbo auxiliar ni inversión.", en: "'Это + name + ?': 'Это Анна?' (ИК-3, rising). No auxiliary verb or inversion." } },
          { tag: { es: "negativo", en: "negative" }, text: { es: "«Это + не + nombre»: «Это не Иван.» La negación se hace con «не».", en: "'Это + не + name': 'Это не Иван.' Negation is made with 'не'." } },
          { tag: { es: "= español", en: "= Spanish" }, text: { es: "Equivalente a «este es / esta es», pero el ruso NO distingue género en «Это» (a diferencia de este/esta).", en: "Equivalent to 'this is', but Russian does NOT mark gender on 'Это' (unlike este/esta)." } },
          { tag: { es: "sin «es»", en: "no 'is'" }, text: { es: "En presente no hay verbo «ser»: «Это Иван» = literalmente «esto Iván» (el «es» está sobreentendido).", en: "In the present there is no verb 'to be': 'Это Иван' = literally 'this Ivan' (the 'is' is understood)." } },
        ],
      },
      title: {
        es: "Конструкция «Это»: afirmativo, pregunta (ИК-3) y negativo",
        en: "The «Это» construction: affirmative, question (ИК-3) and negative",
      },
      rule: {
        es: "La primera construcción del ruso es «Это + nombre», donde «Это» significa «esto / este es / esta es / es» y sirve para identificar a alguien o algo. La regla clave es que «Это» es INVARIABLE: no cambia de género ni de número, así que se dice «Это Иван» (masculino), «Это Анна» (femenino) y «Это окно» (neutro) con la misma palabra «Это». Esto sorprende al hispanohablante, que distingue «este es / esta es / esto es»; el ruso unifica todo en «Это». La afirmación es «Это Иван.» con entonación declarativa descendente (ИК-1). La pregunta sí/no se forma añadiendo «?» y subiendo la entonación en la sílaba tónica del nombre: «Это Анна?» (ИК-3) — no se añade verbo auxiliar ni se invierte el orden, como sí haría el español («¿es Ana?»). La negación se construye con «не» entre «Это» y el nombre: «Это не Иван.» (no es Iván). En presente el ruso no usa el verbo «ser» (быть): «Это Иван» es literalmente «esto Iván», y el «es» va sobreentendido; el verbo «быть» solo aparece en pasado («Это был Иван») y futuro («Это будет Иван»). La práctica: para identificar, siempre «Это + nombre»; para preguntar, «Это + nombre + ?»; para negar, «Это + не + nombre».",
        en: "The first Russian construction is «Это + name», where 'Это' means 'this / this is / that is' and serves to identify someone or something. The key rule is that 'Это' is INVARIABLE: it does not change for gender or number, so one says 'Это Иван' (masculine), 'Это Анна' (feminine) and 'Это окно' (neuter) with the same word 'Это'. This surprises the Spanish speaker, who distinguishes 'este es / esta es / esto es'; Russian unifies everything in 'Это'. The statement is 'Это Иван.' with falling declarative intonation (ИК-1). The yes/no question is formed by adding '?' and raising the intonation on the stressed syllable of the name: 'Это Анна?' (ИК-3) — no auxiliary verb is added and no inversion occurs, unlike Spanish ('¿es Ana?'). Negation is built with 'не' between 'Это' and the name: 'Это не Иван.' (this is not Ivan). In the present Russian does not use the verb 'to be' (быть): 'Это Иван' is literally 'this Ivan', and the 'is' is understood; the verb 'быть' appears only in the past ('Это был Иван') and future ('Это будет Иван'). The practice: to identify, always 'Это + name'; to ask, 'Это + name + ?'; to negate, 'Это + не + name'.",
      },
      why: {
        es: "El ruso hace lo que tu español hace al hablar, no al escribir. En español «¿es Ana?» se distingue de «es Ana» SOLO por la entonación: la «¿» que abres al escribir no se oye, es un adorno sobre un hecho de voz. El ruso no escribe el adorno: «Это Анна?» y «Это Анна.» se separan por entonación (ИК-3 sube, ИК-1 baja) y por el signo final, como en español hablado. Y «Это» es tu neutro «esto»: «esto es Ana», «esto es Iván» — en español «esto» ya no cambia con el género; solo te falta soltar el «es».\n\nSoltar el «es» no es capricho: el ruso no tiene presente de «ser», así que «Это Иван» es literalmente «esto Iván». Por eso la trampa «Это есть Иван» sobra: «есть» es para «hay» (Урок 12), no para identificar. Y por eso «Это» nunca concuerda: ya es la forma neutra invariable que tú reservabas para «esto».",
        en: "Russian does here what your Spanish does when you speak, not when you write. In Spanish '¿es Ana?' differs from 'es Ana' ONLY by intonation: the opening '¿' is silent, an ornament over a fact of voice. Russian simply does not write the ornament: 'Это Анна?' and 'Это Анна.' are separated by intonation (ИК-3 rises, ИК-1 falls) and by the final sign, exactly as in spoken Spanish. And 'Это' is your neuter 'esto': 'esto es Ana', 'esto es Iván' — in Spanish 'esto' already never changes for gender; you only need to drop the 'es'.\n\nDropping the 'es' is not whim: Russian has no present of 'to be', so 'Это Иван' is literally 'this Ivan'. That is why the trap 'Это есть Иван' is redundant: 'есть' is for 'there is' (Lesson 12), not for identifying. And that is why 'Это' never agrees: it already is the invariable neuter form you reserved for 'esto'.",
      },
      table: {
        caption: {
          es: "Конструкция «Это»: afirmativo / pregunta / negativo (invariable)",
          en: "The «Это» construction: affirmative / question / negative (invariable)",
        },
        headers: [
          { es: "forma", en: "form" },
          { es: "patrón", en: "pattern" },
          { es: "entonación", en: "intonation" },
          { es: "ejemplo", en: "example" },
        ],
        rows: [
          { label: { es: "afirmativo", en: "affirmative" }, cells: ["Это + nombre", "ИК-1 (descendente)", "Это Иван."] },
          { label: { es: "pregunta", en: "question" }, cells: ["Это + nombre + ?", "ИК-3 (ascendente)", "Это Анна?"] },
          { label: { es: "negativo", en: "negative" }, cells: ["Это + не + nombre", "ИК-1 (descendente)", "Это не Иван."] },
        ],
      },
      examples: [
        { ru: "Это Иван.", es: "Este es Iván.", en: "This is Ivan." },
        { ru: "Это Анна?", es: "¿Es Ana?", en: "Is that Anna?" },
        { ru: "Это не Анна.", es: "No es Ana.", en: "That is not Anna." },
        { ru: "Это Иван, а это Анна.", es: "Este es Iván, y esta es Ana.", en: "This is Ivan, and this is Anna." },
        { ru: "Это тут.", es: "Esto está aquí.", en: "This is here." },
        { ru: "Это не тут.", es: "Esto no está aquí.", en: "This is not here." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa la frase.", en: "Complete the sentence." },
          ru: "___ Иван.",
          options: ["Это", "Этот", "Эта", "Эти"],
          answer: "Это",
          explanation: { es: "La construcción identificativa usa «Это» (invariable), no этот/эта.", en: "The identifying construction uses 'Это' (invariable), not этот/эта." },
          trap: { es: "Trampa: «Этот Иван» concordaría en género, pero la identificación usa «Это» invariable.", en: "Trap: 'Этот Иван' would agree in gender, but identification uses the invariable 'Это'." },
        },
        {
          prompt: { es: "Completa la respuesta.", en: "Complete the reply." },
          ru: "— Это Анна? — ___.",
          options: ["Да, это Анна.", "Да, это Анна?", "Да, это не Анна.", "Нет, это Анна."],
          answer: "Да, это Анна.",
          explanation: { es: "Respuesta afirmativa: «Да, это Анна». Es una afirmación: mismo orden que la pregunta, punto final y entonación descendente (ИК-1); la pregunta se distingue solo por «?» y la entonación ascendente (ИК-3).", en: "Affirmative reply: 'Да, это Анна'. It is a statement: same word order as the question, full stop and falling intonation (ИК-1); the question is told apart only by '?' and rising intonation (ИК-3)." },
          trap: { es: "Trampa: «Да, это Анна?» con signo de interrogación convierte la respuesta en otra pregunta; una respuesta es una afirmación, sin verbo ni inversión.", en: "Trap: 'Да, это Анна?' with a question mark turns the reply into another question; a reply is a statement, with no verb or inversion." },
        },
        {
          prompt: { es: "Completa con la negación.", en: "Complete with the negation." },
          ru: "Это ___ Иван.",
          options: ["не", "нет", "ни", "но"],
          answer: "не",
          explanation: { es: "Negación de construcción: «Это + не + nombre».", en: "Construction negation: 'Это + не + name'." },
          trap: { es: "Trampa: «нет» significa «no hay / no»; la negación de frase es «не».", en: "Trap: 'нет' means 'there is not / no'; phrase negation is 'не'." },
        },
        {
          prompt: { es: "Completa las dos frases.", en: "Complete both sentences." },
          ru: "___ Анна. ___ Иван.",
          options: ["Это", "Эта", "Этот", "Эти"],
          answer: "Это",
          explanation: { es: "«Это» es invariable: igual para m/f/n/plural.", en: "'Это' is invariable: same for m/f/n/plural." },
          trap: { es: "Trampa: los demostrativos этот/эта (Урок 7) sí concuerdan, pero «Это» identificativo no.", en: "Trap: the demonstratives этот/эта (Lesson 7) do agree, but the identifying 'Это' does not." },
        },
        {
          prompt: { es: "Completa en presente.", en: "Complete in the present." },
          ru: "___ Иван.",
          options: ["Это", "Это есть", "Есть", "Это был"],
          answer: "Это",
          explanation: { es: "En presente, «быть» desaparece: «Это Иван» = literalmente «esto Iván».", en: "In the present, 'быть' disappears: 'Это Иван' = literally 'this Ivan'." },
          trap: { es: "Trampa: «Это есть Иван» es incorrecto; no se pone «есть» en la identificación.", en: "Trap: 'Это есть Иван' is wrong; 'есть' is not used in identification." },
        },
        {
          prompt: { es: "Corrige el calco del español.", en: "Correct the calque from Spanish." },
          ru: "Это есть Иван. → ?",
          options: ["Это Иван", "Это быть Иван", "Это был Иван", "Иван это есть"],
          answer: "Это Иван",
          explanation: { es: "En la identificación de presente no se usa «есть»: «Это Иван» (sin verbo). «есть» se reserva para «hay/existe» (Урок 12).", en: "In present-tense identification 'есть' is not used: 'Это Иван' (no verb). 'есть' is reserved for 'there is' (Lesson 12)." },
          trap: { es: "TRAMPA: el calco «это есть Иван» es el error típico del principio; el ruso omite «ser» en presente.", en: "TRAP: the calque 'это есть Иван' is the classic beginner error; Russian omits 'to be' in the present." },
        },
      ],
      // Sin linkTheory: la regla y los ejemplos son autocontenidos
    },

    // ---- 1.2 Местоимения 3.ª лица: он/она/оно/они ----
    {
      id: "l1-pron3",
      ruleStructured: {
        lead: { es: "Los pronombres personales de 3.ª persona son он (él), она (ella), оно (ello, neutro) y они (ellos/ellas). El género del pronombre concuerda con el del sustantivo al que sustituyen: Иван → он, Анна → она, окно → оно.", en: "The 3rd-person personal pronouns are он (he), она (she), оно (it, neuter) and они (they). The pronoun's gender agrees with the noun it replaces: Иван → он, Анна → она, окно → оно." },
        points: [
          { tag: { es: "он", en: "он" }, text: { es: "masculino: «Он тут» (él está aquí). Sustituye a Иван, дом, стол.", en: "masculine: 'Он тут' (he is here). Replaces Иван, дом, стол." } },
          { tag: { es: "она", en: "она" }, text: { es: "femenino: «Она тут» (ella está aquí). Sustituye a Анна, книга, сумка.", en: "feminine: 'Она тут' (she is here). Replaces Анна, книга, сумка." } },
          { tag: { es: "оно", en: "оно" }, text: { es: "neutro: «Оно тут». Sustituye a окно, море (sustantivos neutros).", en: "neuter: 'Оно тут'. Replaces окно, море (neuter nouns)." } },
          { tag: { es: "они", en: "они" }, text: { es: "plural (m/f/n): «Они тут» (ellos/ellas están aquí). Sustituye a Иван и Анна.", en: "plural (m/f/n): 'Они тут' (they are here). Replaces Иван и Анна." } },
          { tag: { es: "sin «es»", en: "no 'is'" }, text: { es: "Presente sin «быть»: «Он тут» = «él está aquí» (el «está» va sobreentendido).", en: "Present without 'быть': 'Он тут' = 'he is here' (the 'is' is understood)." } },
          { tag: { es: "género", en: "gender" }, text: { es: "El pronombre mira el género GRAMATICAL del sustantivo, no el biológico (aunque con personas suelen coincidir).", en: "The pronoun looks at the noun's GRAMMATICAL gender, not the biological one (though with people they usually coincide)." } },
        ],
      },
      title: {
        es: "Местоимения 3.ª лица: он / она / оно / они",
        en: "3rd-person pronouns: он / она / оно / они",
      },
      rule: {
        es: "El ruso distingue cuatro formas de pronombre personal de 3.ª persona según el género gramatical del sustantivo al que sustituyen: «он» para el masculino (Иван, дом, стол), «она» para el femenino (Анна, книга, сумка), «оно» para el neutro (окно, море) y «они» para el plural de cualquier género (Иван и Анна, книги, дома). La regla esencial es que el pronombre concuerda con el género GRAMATICAL del sustantivo, no con el sexo del referente: para una persona masculina como Иван se usa «он», para una femenina como Анна se usa «она», y lo mismo vale para los objetos — «книга» (libro, femenino gramaticalmente) se sustituye por «она», «дом» (casa, masculino) por «он». Con las personas el género gramatical y el biológico suelen coincidir, pero con los objetos no: hay que aprender el género de cada sustantivo (tema del Урок 2). En presente, el ruso no usa el verbo «ser» (быть): «Он тут» significa literalmente «él aquí» y se entiende «él está aquí»; el «está» no se pronuncia ni se escribe. El verbo «быть» solo aparece en pasado («Он был тут» = él estaba aquí) y futuro («Он будет тут» = él estará aquí). La posición normal del pronombre es de sujeto al inicio: «Он тут», «Она тут», «Они тут».",
        en: "Russian distinguishes four forms of the 3rd-person personal pronoun according to the grammatical gender of the noun they replace: 'он' for masculine (Иван, дом, стол), 'она' for feminine (Анна, книга, сумка), 'оно' for neuter (окно, море) and 'они' for plural of any gender (Иван и Анна, книги, дома). The essential rule is that the pronoun agrees with the GRAMMATICAL gender of the noun, not with the sex of the referent: for a male person like Иван one uses 'он', for a female like Анна 'она', and the same holds for objects — 'книга' (book, grammatically feminine) is replaced by 'она', 'дом' (house, masculine) by 'он'. With people grammatical and biological gender usually coincide, but with objects they do not: one must learn each noun's gender (the topic of Lesson 2). In the present, Russian does not use the verb 'to be' (быть): 'Он тут' literally means 'he here' and is understood as 'he is here'; the 'is' is neither pronounced nor written. The verb 'быть' appears only in the past ('Он был тут' = he was here) and future ('Он будет тут' = he will be here). The normal position of the pronoun is as the subject at the start: 'Он тут', 'Она тут', 'Они тут'.",
      },
      why: {
        es: "Lo que más cuesta aquí no es la concordancia — es pensar que un libro sea «ella». Pero tú ya lo haces: en español dices «el libro... él está aquí» y «la mesa... ella está aquí»: el pronombre mira el género GRAMATICAL del sustantivo, no el sexo de la cosa. «Libro» es masculino y por eso «él»; «mesa» es femenino y por eso «ella». El ruso hace exactamente lo mismo con «книга → она»: el género gramatical decide el pronombre. La única diferencia es que el ruso conservó un tercer género, el neutro (оно para окно, море), que el español fundió dentro del masculino y solo guarda como fósil en el «lo» de «lo bueno».\n\nY lo del verbo: el ruso omite «ser/estar» en presente («Он тут» = él aquí), algo que el español nunca hace. Pero el coste es cero para tu oído: «él aquí» se entiende igual que «él está aquí» — el verbo no añade información. Por eso «Он есть тут» suena a calco: sobra el «есть», como sobraba en «Это есть Иван».",
        en: "What is hard here is not agreement — it is accepting that a book is 'ella'. But you already do it: in Spanish you say 'el libro... él está aquí' and 'la mesa... ella está aquí': the pronoun looks at the noun's GRAMMATICAL gender, not at the thing's sex. 'Libro' is masculine, hence 'él'; 'mesa' feminine, hence 'ella'. Russian does exactly the same with 'книга → она': grammatical gender decides the pronoun. The only difference is that Russian kept a third gender, the neuter (оно for окно, море), which Spanish merged into the masculine and keeps only as the fossil 'lo' of 'lo bueno'.\n\nAnd the verb: Russian omits 'ser/estar' in the present ('Он тут' = he here), something Spanish never does. But the cost for your ear is zero: 'él aquí' is understood like 'él está aquí' — the verb adds no information. That is why 'Он есть тут' sounds like a calque: 'есть' is redundant, as it was in 'Это есть Иван'.",
      },
      table: {
        caption: {
          es: "Pronombres 3.ª лица: género gramatical y ejemplo",
          en: "3rd-person pronouns: grammatical gender and example",
        },
        headers: [
          { es: "pronombre", en: "pronoun" },
          { es: "género", en: "gender" },
          { es: "sustituye a", en: "replaces" },
          { es: "ejemplo", en: "example" },
        ],
        rows: [
          { label: { es: "он", en: "он" }, cells: ["masculino", "Иван, дом, стол", "Он тут."] },
          { label: { es: "она", en: "она" }, cells: ["femenino", "Анна, книга, сумка", "Она тут."] },
          { label: { es: "оно", en: "оно" }, cells: ["neutro", "окно, море", "Оно тут."] },
          { label: { es: "они", en: "они" }, cells: ["plural", "Иван и Анна, книги", "Они тут."] },
        ],
      },
      examples: [
        { ru: "Он тут.", es: "Él está aquí.", en: "He is here." },
        { ru: "Она тут.", es: "Ella está aquí.", en: "She is here." },
        { ru: "Иван? Он тут.", es: "¿Iván? Él está aquí.", en: "Ivan? He is here." },
        { ru: "Анна? Она тут.", es: "¿Ana? Ella está aquí.", en: "Anna? She is here." },
        { ru: "Иван и Анна? Они тут.", es: "¿Iván y Ana? Ellos están aquí.", en: "Ivan and Anna? They are here." },
        { ru: "Это окно. Оно тут.", es: "Esto es una ventana. Está aquí.", en: "This is a window. It is here." },
      ],
      microCheck: [
        {
          prompt: { es: "Elige el pronombre correcto.", en: "Pick the correct pronoun." },
          ru: "Анна? ___ тут.",
          options: ["Она", "Он", "Оно", "Они"],
          answer: "Она",
          explanation: { es: "«Анна» es femenino → она.", en: "'Анна' is feminine → она." },
          trap: { es: "Trampa: el pronombre concuerda con el género del nombre, no con el número de la pregunta.", en: "Trap: the pronoun agrees with the name's gender, not with the question's number." },
        },
        {
          prompt: { es: "Elige el pronombre correcto.", en: "Pick the correct pronoun." },
          ru: "Иван? ___ тут.",
          options: ["Он", "Она", "Оно", "Они"],
          answer: "Он",
          explanation: { es: "«Иван» es masculino → он.", en: "'Иван' is masculine → он." },
          trap: { es: "Trampa: «Иван» acaba en consonante → masculino → он.", en: "Trap: 'Иван' ends in a consonant → masculine → он." },
        },
        {
          prompt: { es: "Elige el pronombre correcto.", en: "Pick the correct pronoun." },
          ru: "Иван и Анна? ___ тут.",
          options: ["Они", "Он", "Она", "Оно"],
          answer: "Они",
          explanation: { es: "Dos personas (m+f) → plural → они.", en: "Two people (m+f) → plural → они." },
          trap: { es: "Trampa: aunque sean m+f, el plural es único: они.", en: "Trap: although they are m+f, the plural is single: они." },
        },
        {
          prompt: { es: "Completa en presente.", en: "Complete in the present." },
          ru: "Он ___ тут.",
          options: ["—", "есть", "был", "будет"],
          answer: "—",
          explanation: { es: "Presente sin «быть»: «Он тут» = él está aquí (el «está» va sobreentendido).", en: "Present without 'быть': 'Он тут' = he is here (the 'is' is understood)." },
          trap: { es: "Trampa: «Он есть тут» es incorrecto; el presente omite «быть».", en: "Trap: 'Он есть тут' is wrong; the present omits 'быть'." },
        },
        {
          prompt: { es: "¿Qué pronombre le corresponde: он, она u оно?", en: "Which pronoun stands for it: он, она or оно?" },
          ru: "книга",
          options: ["она", "он", "оно", "они"],
          answer: "она",
          explanation: { es: "El pronombre mira el género GRAMATICAL, no el referente: «книга» (f) → она.", en: "The pronoun looks at GRAMMATICAL gender, not the referent: 'книга' (f) → она." },
          trap: { es: "TRAMPA: aunque «libro» sea un objeto, su género gramatical es femenino → она.", en: "TRAP: although 'book' is an object, its grammatical gender is feminine → она." },
        },
        {
          prompt: { es: "¿Qué pronombre le corresponde: он, она u оно?", en: "Which pronoun stands for it: он, она or оно?" },
          ru: "дом",
          options: ["он", "она", "оно", "они"],
          answer: "он",
          explanation: { es: "«дом» es masculino → он (el género gramatical, no el objeto).", en: "'дом' is masculine → он (grammatical gender, not the object)." },
          trap: { es: "Trampa: «дом» es un objeto, pero masculino gramaticalmente → он.", en: "Trap: 'дом' is an object, but grammatically masculine → он." },
        },
      ],
      // Sin linkTheory: la mini-tabla y los ejemplos son autocontenidos
    },

    // ---- 1.3 Алфавит: las 15 letras del Урок 1 ----
    {
      id: "l1-alphabet",
      ruleStructured: {
        lead: { es: "El Урок 1 introduce 15 letras cirílicas: 6 vocales (а, о, у, э, и, ы) + 9 consonantes (л, м, н, п, б, ф, в, т, д). Cada letra tiene un sonido; varias se parecen al latino pero suenan distinto (в=[v], н=[n], п=[p]).", en: "Lesson 1 introduces 15 Cyrillic letters: 6 vowels (а, о, у, э, и, ы) + 9 consonants (л, м, н, п, б, ф, в, т, д). Each letter has a sound; several look like Latin letters but sound different (в=[v], н=[n], п=[p])." },
        points: [
          { tag: { es: "vocales", en: "vowels" }, text: { es: "а [a], о [o], у [u], э [e], и [i], ы [ɨ] (esta última no existe en español; como una «i» gutural).", en: "а [a], о [o], у [u], э [e], и [i], ы [ɨ] (this one does not exist in Spanish; like a guttural 'i')." } },
          { tag: { es: "consonantes", en: "consonants" }, text: { es: "л [l], м [m], н [n], п [p], б [b], ф [f], в [v], т [t], д [d].", en: "л [l], м [m], н [n], п [p], б [b], ф [f], в [v], т [t], д [d]." } },
          { tag: { es: "trampa в", en: "trap в" }, text: { es: "«в» se parece a la «B» latina pero suena [v]. «н» se parece a la «H» pero suena [n].", en: "'в' looks like Latin 'B' but sounds [v]. 'н' looks like Latin 'H' but sounds [n]." } },
          { tag: { es: "trampa р", en: "trap р" }, text: { es: "(«р» no está en Урок 1, pero se ve pronto) suena [r] vibrante, no [p] como la «P» latina.", en: "('р' is not in Lesson 1, but appears soon) it sounds rolled [r], not [p] like Latin 'P'." } },
          { tag: { es: "imprenta/cursiva", en: "print/cursive" }, text: { es: "Algunas letras cambian de forma entre imprenta y cursiva; «т» en cursiva se parece a «m». Aquí se usan formas de imprenta.", en: "Some letters change shape between print and cursive; cursive 'т' looks like 'm'. Here print forms are used." } },
          { tag: { es: "lectura", en: "reading" }, text: { es: "Lee sílaba a sílaba: Иван = И-ван [iˈvan], Анна = Ан-на [ˈanːa], тут = тут [tut], он = он [on].", en: "Read syllable by syllable: Иван = И-ван [iˈvan], Анна = Ан-на [ˈanːa], тут = тут [tut], он = он [on]." } },
        ],
      },
      title: {
        es: "Алфавит: las 15 letras del Урок 1 (6 vocales + 9 consonantes)",
        en: "Alphabet: the 15 letters of Lesson 1 (6 vowels + 9 consonants)",
      },
      rule: {
        es: "El alfabeto ruso (кириллица) tiene 33 letras en total, pero el Урок 1 introduce solo las 15 más frecuentes para empezar a leer de inmediato: seis vocales — «а» [a], «о» [o], «у» [u], «э» [e], «и» [i], «ы» [ɨ] — y nueve consonantes — «л» [l], «м» [m], «н» [n], «п» [p], «б» [b], «ф» [f], «в» [v], «т» [t], «д» [d]. La mayoría suenan como su equivalente español, pero hay trampas importantes con las letras que se parecen a las latinas pero suenan distinto: «в» se parece a la «B» latina pero suena [v] (como la «v» española), «н» se parece a la «H» latina pero suena [n], «п» se parece a la «P» latina pero suena [p], «р» (que se verá pronto, no está en Урок 1) se parece a la «P» latina pero suena [r] vibrante. Las vocales «а», «о», «у», «э» son vocales «duras», «и» es «blanda» (palataliza la consonante precedente) y «ы» es una vocal posterior gutural que no existe en español, parecida a una «i» pronunciada con la lengua atrás. La lectura se hace sílaba a sílaba: «Иван» = И-ван [iˈvan] (con acento en la segunda), «Анна» = Ан-на [ˈanːa] (con acento en la primera y «н» doble alargada), «тут» = [tut] (palabra monosílaba con acento en la única vocal), «он» = [on]. El acento (ударение) cae en una sílaba y marca la vocal plena; en las demás, las vocales se reducen (por ejemplo, la «о» átona suena [а]). En imprenta, las letras tienen una forma; en cursiva, algunas cambian notablemente («т» cursiva parece una «m» latina), pero el Урок 1 trabaja con formas de imprenta.",
        en: "The Russian alphabet (кириллица) has 33 letters in total, but Lesson 1 introduces only the 15 most frequent ones to start reading immediately: six vowels — 'а' [a], 'о' [o], 'у' [u], 'э' [e], 'и' [i], 'ы' [ɨ] — and nine consonants — 'л' [l], 'м' [m], 'н' [n], 'п' [p], 'б' [b], 'ф' [f], 'в' [v], 'т' [t], 'д' [d]. Most sound like their Spanish equivalent, but there are important traps with letters that look like Latin ones but sound different: 'в' looks like Latin 'B' but sounds [v] (like Spanish 'v'), 'н' looks like Latin 'H' but sounds [n], 'п' looks like Latin 'P' but sounds [p], 'р' (seen soon, not in Lesson 1) looks like Latin 'P' but sounds rolled [r]. The vowels 'а', 'о', 'у', 'э' are 'hard' vowels, 'и' is 'soft' (it palatalizes the preceding consonant) and 'ы' is a back guttural vowel that does not exist in Spanish, similar to an 'i' pronounced with the tongue pulled back. Reading is done syllable by syllable: 'Иван' = И-ван [iˈvan] (stress on the second), 'Анна' = Ан-на [ˈanːa] (stress on the first and a doubled 'н'), 'тут' = [tut] (monosyllable with stress on the only vowel), 'он' = [on]. The stress (ударение) falls on one syllable and marks the full vowel; in the others, vowels are reduced (for example, unstressed 'о' sounds [а]). In print, letters have one form; in cursive, some change notably (cursive 'т' looks like Latin 'm'), but Lesson 1 works with print forms.",
      },
      why: {
        es: "Las trampas del cirílico son del mismo tipo que las que ya conoces entre español e inglés. Tú sabes que «actual» en español es «real» en inglés, no «actual»: la forma se parece pero el significado divergió. Pues «в» parece la «B» latina pero suena [v], «н» parece la «H» pero suena [n], «п» parece la «P» pero suena [p]: misma forma griega, sonido que se separó al copiar. Es el mecanismo del falso amigo, solo que con letras en vez de con palabras. Y como en los falsos amigos, los peligrosos son justamente los que se PARECEN: «а», «о», «м» no engañan porque suenan igual; «в», «н», «р» sí, porque invitan al calco.\n\nQue el ruso empiece por solo 15 letras no es parsimonia: es lo mínimo para leer «Иван», «Анна», «он», «тут» el primer día. El resto (incluida «р»=[r], la vibrante de tu «rr») llega en Урок 2. Y la reducción «о átona → [а]» («она» [aˈna]) es el otro rostro del acento: tú también debilitas vocales átonas en español rápido («pescado» → [peskáo]); el ruso solo lo lleva más lejos.",
        en: "The traps of Cyrillic are of the same type you already know between Spanish and English. You know that 'actual' in Spanish is 'real' in English, not 'actual': the form looks alike but the meaning diverged. So 'в' looks like Latin 'B' but sounds [v], 'н' looks like 'H' but sounds [n], 'п' looks like 'P' but sounds [p]: same Greek shape, sound that drifted apart while copying. It is the false-friend mechanism, only with letters instead of words. And as with false friends, the dangerous ones are exactly those that LOOK alike: 'а', 'о', 'м' do not fool you because they sound the same; 'в', 'н', 'р' do, because they invite calque.\n\nThat Russian starts with only 15 letters is not parsimony: it is the minimum to read 'Иван', 'Анна', 'он', 'тут' on day one. The rest (including 'р'=[r], the trill of your 'rr') comes in Lesson 2. And the reduction 'unstressed о → [a]' ('она' [aˈna]) is the other face of stress: you too weaken unstressed vowels in fast Spanish ('pescado' → [peskáo]); Russian just takes it further.",
      },
      table: {
        caption: {
          es: "Las 15 letras del Урок 1: letra, sonido y trampa con el latino",
          en: "The 15 letters of Lesson 1: letter, sound and Latin trap",
        },
        headers: [
          { es: "letra", en: "letter" },
          { es: "sonido", en: "sound" },
          { es: "tipo", en: "type" },
          { es: "trampa", en: "trap" },
        ],
        rows: [
          { label: { es: "а", en: "а" }, cells: ["[a]", "vocal dura", "= «a» esp."] },
          { label: { es: "о", en: "о" }, cells: ["[o]", "vocal dura", "átona → [a]"] },
          { label: { es: "у", en: "у" }, cells: ["[u]", "vocal dura", "= «u» esp."] },
          { label: { es: "э", en: "э" }, cells: ["[e]", "vocal dura", "= «e» (abierta)"] },
          { label: { es: "и", en: "и" }, cells: ["[i]", "vocal blanda", "palataliza C precedente"] },
          { label: { es: "ы", en: "ы" }, cells: ["[ɨ]", "vocal dura", "no existe en esp."] },
          { label: { es: "в", en: "в" }, cells: ["[v]", "consonante", "parece «B» pero = [v]"] },
          { label: { es: "н", en: "н" }, cells: ["[n]", "consonante", "parece «H» pero = [n]"] },
          { label: { es: "п", en: "п" }, cells: ["[p]", "consonante", "parece «P» pero = [p]"] },
        ],
      },
      examples: [
        { ru: "Иван", es: "Iván — se lee И-ван [iˈvan].", en: "Ivan — read И-ван [iˈvan]." },
        { ru: "Анна", es: "Ana — se lee Ан-на [ˈanːa], «н» doble alargada.", en: "Anna — read Ан-на [ˈanːa], doubled 'н'." },
        { ru: "он", es: "él — se lee [on].", en: "he — read [on]." },
        { ru: "тут", es: "aquí — se lee [tut].", en: "here — read [tut]." },
        { ru: "она", es: "ella — se lee [aˈna] (la «о» átona suena [а]).", en: "she — read [aˈna] (unstressed 'о' sounds [a])." },
        { ru: "это", es: "esto — se lee [ˈɛtə].", en: "this — read [ˈɛtə]." },
      ],
      microCheck: [
        {
          prompt: { es: "¿Qué sonido tiene «в»?", en: "What sound does 'в' have?" },
          ru: "в",
          options: ["[v]", "[b]", "[w]", "[f]"],
          answer: "[v]",
          explanation: { es: "«в» se parece a la «B» latina pero suena [v].", en: "'в' looks like Latin 'B' but sounds [v]." },
          trap: { es: "Trampa: el hispanohablante lee «в» como [b]; es [v].", en: "Trap: the Spanish speaker reads 'в' as [b]; it is [v]." },
        },
        {
          prompt: { es: "¿Qué sonido tiene «н»?", en: "What sound does 'н' have?" },
          ru: "н",
          options: ["[n]", "[h]", "(muda)", "[ŋ]"],
          answer: "[n]",
          explanation: { es: "«н» se parece a la «H» latina pero suena [n].", en: "'н' looks like Latin 'H' but sounds [n]." },
          trap: { es: "Trampa: «н» no es muda ni [h]; es [n].", en: "Trap: 'н' is neither silent nor [h]; it is [n]." },
        },
        {
          prompt: { es: "¿Cuántas letras introduce el Урок 1?", en: "How many letters does Lesson 1 introduce?" },
          ru: "а,о,у,э,и,ы,л,м,н,п,б,ф,в,т,д",
          options: ["15 (6 vocales + 9 consonantes)", "33 (todo el alfabeto)", "10 (solo vocales)", "9 (solo consonantes)"],
          answer: "15 (6 vocales + 9 consonantes)",
          explanation: { es: "Урок 1: 6 vocales (а,о,у,э,и,ы) + 9 consonantes (л,м,н,п,б,ф,в,т,д) = 15.", en: "Lesson 1: 6 vowels + 9 consonants = 15." },
          trap: { es: "Trampa: el alfabeto ruso tiene 33, pero Урок 1 solo presenta 15.", en: "Trap: the Russian alphabet has 33, but Lesson 1 presents only 15." },
        },
        {
          prompt: { es: "¿Cómo se transcribe?", en: "How is it transcribed?" },
          ru: "Иван",
          options: ["[iˈvan]", "[ˈivan]", "[ˈban]", "[iˈvanː]"],
          answer: "[iˈvan]",
          explanation: { es: "Иван: acento en la 2.ª sílaba → И-ван [iˈvan].", en: "Иван: stress on the 2nd syllable → И-ван [iˈvan]." },
          trap: { es: "Trampa: el acento cae en «ван», no en «И».", en: "Trap: the stress falls on 'ван', not on 'И'." },
        },
        {
          prompt: { es: "¿Cómo se transcribe?", en: "How is it transcribed?" },
          ru: "Анна",
          options: ["[ˈanːa]", "[aˈna]", "[ˈana]", "[aˈanːa]"],
          answer: "[ˈanːa]",
          explanation: { es: "Анна: acento en la 1.ª, «н» doble alargada → [ˈanːa].", en: "Анна: stress on the 1st, doubled 'н' → [ˈanːa]." },
          trap: { es: "Trampa: «Анна» no es [aˈna]; la «нн» se alarga y el acento va en la primera.", en: "Trap: 'Анна' is not [aˈna]; the 'нн' is lengthened and stress is on the first." },
        },
        {
          prompt: { es: "¿Cómo suena la primera «о»?", en: "How does the first 'о' sound?" },
          ru: "она",
          options: ["[a] (se reduce)", "[o] (igual)", "[u]", "(muda)"],
          answer: "[a] (se reduce)",
          explanation: { es: "La «о» átona se reduce a [а]: «она» [aˈna].", en: "Unstressed 'о' reduces to [a]: 'она' [aˈna]." },
          trap: { es: "TRAMPA: la primera «о» de «она» no suena [o] sino [а] por reducción.", en: "TRAP: the first 'о' of 'она' does not sound [o] but [a] by reduction." },
        },
      ],
      // Sin linkTheory: la tabla de letras es autocontenida
    },

    // ---- 1.4 Звуки: duras/blandas, pares звонкие/глухие ----
    {
      id: "l1-sounds",
      ruleStructured: {
        lead: { es: "Las 6 vocales se dividen en DURAS (а, о, у, э, ы) y BLANDA (и). Las consonantes forman pares звонкие/глухие (sonoras/sordas): б-п, в-ф, д-т. La «о» átona se reduce a [а].", en: "The 6 vowels are divided into HARD (а, о, у, э, ы) and SOFT (и). The consonants form voiced/voiceless pairs: б-п, в-ф, д-т. Unstressed 'о' reduces to [a]." },
        points: [
          { tag: { es: "duras", en: "hard" }, text: { es: "Vocales duras: а, о, у, э, ы. Mantienen la consonante precedente dura.", en: "Hard vowels: а, о, у, э, ы. They keep the preceding consonant hard." } },
          { tag: { es: "blanda", en: "soft" }, text: { es: "Vocal blanda: и. Palataliza (ablanda) la consonante precedente: «ни» suena [nʲi].", en: "Soft vowel: и. It palatalizes (softens) the preceding consonant: 'ни' sounds [nʲi]." } },
          { tag: { es: "пар б-п", en: "pair б-п" }, text: { es: "Pares sonoras/sordas: б [b] ↔ п [p], в [v] ↔ ф [f], д [d] ↔ т [t].", en: "Voiced/voiceless pairs: б [b] ↔ п [p], в [v] ↔ ф [f], д [d] ↔ т [t]." } },
          { tag: { es: "reducción", en: "reduction" }, text: { es: "«о» y «а» átonas se reducen a [а]: «она» [aˈna], «мама» [maˈma] (o [ˈmamə]).", en: "Unstressed 'о' and 'а' reduce to [a]: 'она' [aˈna], 'мама' [maˈma]." } },
          { tag: { es: "acento", en: "stress" }, text: { es: "El acento (ударение) cae en una sílaba y marca la vocal plena; las demás se reducen.", en: "The stress (ударение) falls on one syllable and marks the full vowel; the others reduce." } },
          { tag: { es: "ы", en: "ы" }, text: { es: "«ы» no existe en español: es una [i] posterior, con la lengua atrás. Suele ir tras consonante dura.", en: "'ы' does not exist in Spanish: it is a back [i], with the tongue back. It usually follows a hard consonant." } },
        ],
      },
      title: {
        es: "Звуки: vocales duras/blandas, pares звонкие/глухие, reducción",
        en: "Sounds: hard/soft vowels, voiced/voiceless pairs, reduction",
      },
      rule: {
        es: "El sistema de sonidos del ruso del Урок 1 se organiza en tres ideas. Primera, las seis vocales se dividen según el efecto que tienen sobre la consonante precedente: cinco son DURAS — «а», «о», «у», «э», «ы» — y dejan la consonante precedente en su forma dura (velarizada); una es BLANDA — «и» — y palataliza (ablanda) la consonante precedente, de modo que «ни» se pronuncia [nʲi] (con una «n» suave, como la «ñ» inicial española) frente a «ны» que es [nɨ] (con «n» dura). Esta oposición dura/blanda es central en ruso y prepara la palatalización que se verá con «ь» y las vocales я, е, ё, ю en уроки posteriores. Segunda, las consonantes forman pares de sonora/sorda (звонкие/глухие): «б» [b] ↔ «п» [p], «в» [v] ↔ «ф» [f], «д» [d] ↔ «т» [t] — la sonora vibra y la sorda no; son iguales excepto en la sonoridad. Tercera, la reducción vocálica: el acento (ударение) cae en una sílaba y ahí la vocal se pronuncia plena, pero en las sílabas átonas las vocales «о» y «а» se reducen a un sonido intermedio cercano a [а]; así «она» se pronuncia [aˈna] (la primera «о» suena [а]) y «мама» [ˈmamə] o [maˈma]. La «ы» es una vocal posterior que no existe en español, parecida a una «i» pronunciada con la lengua retraída, y suele aparecer tras consonante dura («ты», «мы»). Estas tres ideas — dura/blanda, pares sonora/sorda y reducción — bastan para leer con acento correcto las 15 letras del Урок 1.",
        en: "The Russian sound system of Lesson 1 is organized around three ideas. First, the six vowels are divided by the effect they have on the preceding consonant: five are HARD — 'а', 'о', 'у', 'э', 'ы' — and leave the preceding consonant in its hard (velarized) form; one is SOFT — 'и' — and palatalizes (softens) the preceding consonant, so 'ни' is pronounced [nʲi] (with a soft 'n', like the initial Spanish 'ñ') versus 'ны' which is [nɨ] (with a hard 'n'). This hard/soft opposition is central in Russian and prepares the palatalization that will be seen with 'ь' and the vowels я, е, ё, ю in later lessons. Second, the consonants form voiced/voiceless pairs (звонкие/глухие): 'б' [b] ↔ 'п' [p], 'в' [v] ↔ 'ф' [f], 'д' [d] ↔ 'т' [t] — the voiced one vibrates and the voiceless does not; they are the same except for voicing. Third, vowel reduction: the stress (ударение) falls on one syllable and there the vowel is pronounced fully, but in unstressed syllables the vowels 'о' and 'а' reduce to an intermediate sound close to [a]; thus 'она' is pronounced [aˈna] (the first 'о' sounds [a]) and 'мама' [ˈmamə] or [maˈma]. The 'ы' is a back vowel that does not exist in Spanish, similar to an 'i' pronounced with the tongue retracted, and usually appears after a hard consonant ('ты', 'мы'). These three ideas — hard/soft, voiced/voiceless pairs and reduction — suffice to read the 15 letters of Lesson 1 with correct stress.",
      },
      why: {
        es: "Los pares sonora/sorda del ruso son tus pares b/p, d/t del español. Tú opones «baca» y «paca», «bata» y «pata», «dos» y «tos»: misma consonante, solo cambia la vibración de las cuerdas vocales. Pues «б-п» y «д-т» son exactamente eso — la sonora vibra, la sorda no. El par «в-ф» es el mismo mecanismo, aunque tu «v» no te ayuda porque la igualas con «b». Y la «blanda» del ruso es tu «ñ»: «ни» suena [nʲi], con esa n palatal que en español fundiste en una sola letra, la ñ de «niño».\n\nLo único sin anclaje español es el ensordecimiento final: «дуб» se lee [dup] porque la «б» final pierde la voz. Pero es la consecuencia inevitable del par: si «б» y «п» difieren solo en vibración, y al final de palabra la voz se relaja, «б» final se vuelve «п». El español no lo ve porque sus palabras terminan casi todas en vocal; cuando terminan en consonante sonora («club», «web»), la arregla sin ensordecer, pero la lógica del par es la misma.",
        en: "Russian's voiced/voiceless pairs are your Spanish b/p, d/t pairs. You oppose 'baca' and 'paca', 'bata' and 'pata', 'dos' and 'tos': same consonant, only vocal-cord vibration changes. So 'б-п' and 'д-т' are exactly that — the voiced one vibrates, the voiceless one does not. The pair 'в-ф' is the same mechanism, though your 'v' does not help because you merge it with 'b'. And the Russian 'soft' consonant is your 'ñ': 'ни' sounds [nʲi], with that palatal n that in Spanish you fused into a single letter, the ñ of 'niño'.\n\nThe only thing with no Spanish anchor is final devoicing: 'дуб' is read [dup] because the final 'б' loses voice. But it is the inevitable consequence of the pair: if 'б' and 'п' differ only in vibration, and at the end of a word voice relaxes, final 'б' becomes 'п'. Spanish does not see it because its words almost all end in a vowel; when they end in a voiced consonant ('club', 'web'), it manages without devoicing, but the pair's logic is the same.",
      },
      table: {
        caption: {
          es: "Sonidos: vocales duras/blandas, pares звонкие/глухие, reducción",
          en: "Sounds: hard/soft vowels, voiced/voiceless pairs, reduction",
        },
        headers: [
          { es: "categoría", en: "category" },
          { es: "grupo", en: "group" },
          { es: "ejemplo", en: "example" },
        ],
        rows: [
          { label: { es: "vocales duras", en: "hard vowels" }, cells: ["а, о, у, э, ы", "ны [nɨ], он [on]"] },
          { label: { es: "vocal blanda", en: "soft vowel" }, cells: ["и (palataliza)", "ни [nʲi]"] },
          { label: { es: "par sonora/sorda", en: "voiced/voiceless pair" }, cells: ["б↔п, в↔ф, д↔т", "был/пил, вот/тот"] },
          { label: { es: "reducción", en: "reduction" }, cells: ["о/а átonas → [a]", "она [aˈna]"] },
        ],
      },
      examples: [
        { ru: "он [on]", es: "él — «о» tónica, plena [o].", en: "he — stressed 'о', full [o]." },
        { ru: "она [aˈna]", es: "ella — primera «о» átona → [а].", en: "she — first 'о' unstressed → [a]." },
        { ru: "тут [tut]", es: "aquí — «т» sorda, «у» plena.", en: "here — voiceless 'т', full 'у'." },
        { ru: "дуб [dup]", es: "roble — «д» final se ensordece → [p].", en: "oak — final 'д' devoices → [p]." },
        { ru: "ни [nʲi] vs ныл [nɨl]", es: "«ни» blanda [nʲi] frente a «ныл» dura [nɨl].", en: "'ни' soft [nʲi] versus 'ныл' hard [nɨl]." },
        { ru: "Иван [iˈvan]", es: "Iván — «в» sonora [v], acento en 2.ª.", en: "Ivan — voiced 'в' [v], stress on 2nd." },
      ],
      microCheck: [
        {
          prompt: { es: "Escribe la vocal blanda.", en: "Write the soft vowel." },
          ru: "н___",
          options: ["и", "ы", "а", "у"],
          answer: "и",
          explanation: { es: "«и» es la única blanda; palataliza la consonante precedente.", en: "'и' is the only soft one; it palatalizes the preceding consonant." },
          trap: { es: "Trampa: «ы» parece una «i» pero es DURA, no blanda.", en: "Trap: 'ы' looks like an 'i' but is HARD, not soft." },
        },
        {
          prompt: { es: "¿Cuál es su pareja sorda?", en: "What is its voiceless pair?" },
          ru: "б → ?",
          options: ["п", "в", "д", "ф"],
          answer: "п",
          explanation: { es: "Par sonora/sorda: б [b] ↔ п [p].", en: "Voiced/voiceless pair: б [b] ↔ п [p]." },
          trap: { es: "Trampa: la pareja se hace por punto de articulación, solo cambia la sonoridad.", en: "Trap: the pair is by place of articulation, only voicing changes." },
        },
        {
          prompt: { es: "¿Cuál es su pareja sorda?", en: "What is its voiceless pair?" },
          ru: "в → ?",
          options: ["ф", "п", "т", "б"],
          answer: "ф",
          explanation: { es: "Par: в [v] ↔ ф [f].", en: "Pair: в [v] ↔ ф [f]." },
          trap: { es: "Trampa: «в» suena [v], su pareja sorda es «ф» [f], no «п».", en: "Trap: 'в' sounds [v], its voiceless partner is 'ф' [f], not 'п'." },
        },
        {
          prompt: { es: "¿Cómo suena la primera «о»?", en: "How does the first 'о' sound?" },
          ru: "она",
          options: ["[a] (reducción)", "[o] (plena)", "[u]", "(muda)"],
          answer: "[a] (reducción)",
          explanation: { es: "«о» átona → [а]: она [aˈna].", en: "Unstressed 'о' → [a]: она [aˈna]." },
          trap: { es: "Trampa: no se lee [oˈna]; la «о» átona se reduce.", en: "Trap: it is not read [oˈna]; the unstressed 'о' reduces." },
        },
        {
          prompt: { es: "¿Cómo se transcribe?", en: "How is it transcribed?" },
          ru: "ни",
          options: ["[nʲi]", "[nɨ]", "[ni]", "[nʲɨ]"],
          answer: "[nʲi]",
          explanation: { es: "«и» palataliza → [nʲi]; «ы» es dura → [nɨ].", en: "'и' palatalizes → [nʲi]; 'ы' is hard → [nɨ]." },
          trap: { es: "Trampa: la consonante escrita es la misma «н», pero la vocal cambia su sonido.", en: "Trap: the written consonant is the same 'н', but the vowel changes its sound." },
        },
        {
          prompt: { es: "¿Cómo suena la «б» final?", en: "How does the final 'б' sound?" },
          ru: "дуб",
          options: ["[p] (se ensordece)", "[b] (plena)", "[v]", "(muda)"],
          answer: "[p] (se ensordece)",
          explanation: { es: "Las sonoras se ensordecen a final de palabra: «дуб» [dup].", en: "Voiced consonants devoice at the end of a word: 'дуб' [dup]." },
          trap: { es: "TRAMPA: aunque se escriba «б», al final suena [p] (pareja sorda).", en: "TRAP: although written 'б', at the end it sounds [p] (voiceless partner)." },
        },
      ],
      // Sin linkTheory: la tabla de sonidos es autocontenida
    },

    // ---- 1.5 Интонация ИК-1/ИК-3 + saludos y presentación ----
    {
      id: "l1-intonation",
      ruleStructured: {
        lead: { es: "El Урок 1 introduce dos entonaciones: ИК-1 (declarativa, descendente en la sílaba tónica: «Это Иван.») e ИК-3 (pregunta sin palabra interrogativa, ascendente: «Это Анна?»). Más los saludos: Здравствуйте, Привет, До свидания.", en: "Lesson 1 introduces two intonations: ИК-1 (declarative, falling on the stressed syllable: 'Это Иван.') and ИК-3 (question without a question word, rising: 'Это Анна?'). Plus greetings: Здравствуйте, Привет, До свидания." },
        points: [
          { tag: { es: "ИК-1", en: "ИК-1" }, text: { es: "Declarativa: desciende en la sílaba tónica. «Это Иван.» (afirmación).", en: "Declarative: falls on the stressed syllable. 'Это Иван.' (statement)." } },
          { tag: { es: "ИК-3", en: "ИК-3" }, text: { es: "Pregunta sí/no (sin palabra interrogativa): asciende en la tónica del nombre. «Это Анна?»", en: "Yes/no question (no question word): rises on the stressed syllable of the name. 'Это Анна?'" } },
          { tag: { es: "sin «¿»", en: "no '¿'" }, text: { es: "El ruso solo usa «?» al final (no abre con «¿»); la pregunta se marca con entonación + «?».", en: "Russian uses only '?' at the end (no opening '¿'); the question is marked by intonation + '?'." } },
          { tag: { es: "Здравствуйте", en: "Здравствуйте" }, text: { es: "Saludo formal (usted): Здравствуйте! La «в» es muda → [zdrá-stvuj-te].", en: "Formal greeting (usted): Здравствуйте! The 'в' is silent → [zdrá-stvuj-te]." } },
          { tag: { es: "Привет", en: "Привет" }, text: { es: "Saludo informal (tú): Привет! = «hola». Despedida: До свидания (adiós).", en: "Informal greeting (tú): Привет! = 'hi'. Farewell: До свидания (goodbye)." } },
          { tag: { es: "Меня зовут", en: "Меня зовут" }, text: { es: "Presentación básica: «Меня зовут Анна» = «me llamo Ana» (forma fija; paradigma completo en Урок 5).", en: "Basic introduction: 'Меня зовут Анна' = 'my name is Anna' (fixed form; full paradigm in Lesson 5)." } },
        ],
      },
      title: {
        es: "Интонация ИК-1 / ИК-3 + saludos (Здравствуйте, Привет) y presentación",
        en: "Intonation ИК-1 / ИК-3 + greetings (Здравствуйте, Привет) and introduction",
      },
      rule: {
        es: "El ruso distingue dos contornos de entonación fundamentales ya en el Урок 1. El ИК-1 (интонационная конструкция 1) es la entonación DECLARATIVA: la voz desciende de forma marcada en la sílaba tónica de la palabra importante, y se usa para afirmaciones e identificaciones: «Это Иван.» (con descenso en «Иван»). El ИК-3 es la entonación de PREGUNTA SIN PALABRA INTERROGATIVA: la voz asciende en la sílaba tónica del elemento cuestionado y desciende después, y se usa para las preguntas sí/no: «Это Анна?» (con subida en «Анна»). La diferencia entre «Это Анна.» (afirmación, ИК-1) y «Это Анна?» (pregunta, ИК-3) es solo de entonación y del signo «?» al final; el orden de palabras no cambia, no hay verbo auxiliar ni inversión. Importante para el hispanohablante: el ruso NO abre la pregunta con «¿», solo cierra con «?»; la entonación hace todo el trabajo de marcar la pregunta. Junto a la entonación, el Урок 1 introduce los saludos sociales: «Здравствуйте» (saludo formal, de «usted»; la «в» es muda, se pronuncia [zdrá-stvuj-te]), «Привет» (saludo informal, de «tú»; = «hola»), «До свидания» (despedida; = «hasta luego / adiós»), «Спасибо» (gracias), y la presentación básica «Меня зовут...» (me llamo...), que es una forma fija que se aprenderá completa en el Урок 5 pero que conviene usar desde el principio: «Меня зовут Анна» = «me llamo Ana». Estas piezas sociales permiten, ya en la primera lección, saludar, presentarse e identificar a otra persona.",
        en: "Russian distinguishes two fundamental intonation contours already in Lesson 1. ИК-1 (intonation construction 1) is the DECLARATIVE intonation: the voice falls markedly on the stressed syllable of the important word, and is used for statements and identifications: 'Это Иван.' (with a fall on 'Иван'). ИК-3 is the intonation of QUESTIONS WITHOUT A QUESTION WORD: the voice rises on the stressed syllable of the questioned element and falls afterwards, and is used for yes/no questions: 'Это Анна?' (with a rise on 'Анна'). The difference between 'Это Анна.' (statement, ИК-1) and 'Это Анна?' (question, ИК-3) is only intonation and the '?' sign at the end; word order does not change, there is no auxiliary verb or inversion. Important for the Spanish speaker: Russian does NOT open the question with '¿', it only closes with '?'; intonation does all the work of marking the question. Alongside intonation, Lesson 1 introduces social greetings: 'Здравствуйте' (formal greeting, 'usted'; the 'в' is silent, pronounced [zdrá-stvuj-te]), 'Привет' (informal greeting, 'tú'; = 'hi'), 'До свидания' (farewell; = 'goodbye'), 'Спасибо' (thank you), and the basic introduction 'Меня зовут...' (my name is...), which is a fixed form to be learned fully in Lesson 5 but useful from the start: 'Меня зовут Анна' = 'my name is Anna'. These social pieces allow, already in the first lesson, to greet, introduce oneself and identify another person.",
      },
      why: {
        es: "La pregunta sí/no del ruso es la pregunta sí/no del español hablado. Tú dices «¿es Ana?» y «¿está Iván?» subiendo la voz al final: la «¿» que abres al escribir no se oye, es solo ortografía sobre un hecho de entonación. Pues el ruso no escribe ese adorno: «Это Анна?» sube igual que tu «¿es Ana?», solo cierra con «?» y no abre con «¿». La afirmación baja (ИК-1, «Это Иван.»), la pregunta sube (ИК-3, «Это Анна?»): el mismo par que tu español hace en voz, sin necesitar signo de apertura.\n\nLos saludos replican tu división tú/usted, que el español marca en el verbo y el ruso en la palabra. Tú tienes «hola» (informal) frente a «buenos días / saludos» (formal); el ruso tiene «Привет» frente a «Здравствуйте». Y como el ruso no conjuga el verbo en «Меня зовут» (es un bloque fijo), la cortesía se marca en el pronombre: «Как тебя зовут?» (tú) frente a «Как вас зовут?» (usted) — exactamente donde el español la marca en «te llamas» frente a «se llama».",
        en: "Russian's yes/no question is Spanish's spoken yes/no question. You say '¿es Ana?' and '¿está Iván?' raising the voice at the end: the opening '¿' you write is not heard, it is only spelling over an intonation fact. Russian simply does not write that ornament: 'Это Анна?' rises like your '¿es Ana?', it only closes with '?' and does not open with '¿'. The statement falls (ИК-1, 'Это Иван.'), the question rises (ИК-3, 'Это Анна?'): the same pair your Spanish makes in voice, with no need for an opening sign.\n\nThe greetings replicate your tú/usted split, which Spanish marks on the verb and Russian on the word. You have 'hola' (informal) versus 'buenos días / saludos' (formal); Russian has 'Привет' versus 'Здравствуйте'. And since Russian does not conjugate the verb in 'Меня зовут' (it is a fixed block), courtesy is marked on the pronoun: 'Как тебя зовут?' (tú) versus 'Как вас зовут?' (usted) — exactly where Spanish marks it in 'te llamas' versus 'se llama'.",
      },
      table: {
        caption: {
          es: "ИК-1 / ИК-3 y saludos: entonación y fórmulas sociales",
          en: "ИК-1 / ИК-3 and greetings: intonation and social formulas",
        },
        headers: [
          { es: "pieza", en: "piece" },
          { es: "tipo", en: "type" },
          { es: "uso/ejemplo", en: "use/example" },
        ],
        rows: [
          { label: { es: "ИК-1", en: "ИК-1" }, cells: ["declarativa (descendente)", "Это Иван. (afirmación)"] },
          { label: { es: "ИК-3", en: "ИК-3" }, cells: ["pregunta sí/no (ascendente)", "Это Анна?"] },
          { label: { es: "Здравствуйте", en: "Здравствуйте" }, cells: ["saludo formal (usted)", "Здравствуйте! [zdrá-stvuj-te]"] },
          { label: { es: "Привет", en: "Привет" }, cells: ["saludo informal (tú)", "Привет! = hola"] },
          { label: { es: "До свидания", en: "До свидания" }, cells: ["despedida", "До свидания! = adiós"] },
          { label: { es: "Меня зовут", en: "Меня зовут" }, cells: ["presentación (fija)", "Меня зовут Анна = me llamo Ana"] },
        ],
      },
      examples: [
        { ru: "Это Иван.", es: "Este es Iván. (ИК-1, afirmación)", en: "This is Ivan. (ИК-1, statement)" },
        { ru: "Это Анна?", es: "¿Es Ana? (ИК-3, pregunta sí/no)", en: "Is that Anna? (ИК-3, yes/no question)" },
        { ru: "Здравствуйте!", es: "¡Hola! (formal, usted)", en: "Hello! (formal)" },
        { ru: "Привет!", es: "¡Hola! (informal, tú)", en: "Hi! (informal)" },
        { ru: "Меня зовут Анна. А вас?", es: "Me llamo Ana. ¿Y usted?", en: "My name is Anna. And you?" },
        { ru: "До свидания! Спасибо!", es: "¡Adiós! ¡Gracias!", en: "Goodbye! Thank you!" },
      ],
      microCheck: [
        {
          prompt: { es: "¿Qué entonación tiene?", en: "What intonation does it have?" },
          ru: "Это Иван.",
          options: ["ИК-1 (descendente)", "ИК-3 (ascendente)", "ИК-2", "ИК-5"],
          answer: "ИК-1 (descendente)",
          explanation: { es: "Afirmación/declarativa → ИК-1, desciende en la tónica.", en: "Statement/declarative → ИК-1, falls on the stressed syllable." },
          trap: { es: "Trampa: ИК-3 es para preguntas; la afirmación es ИК-1.", en: "Trap: ИК-3 is for questions; the statement is ИК-1." },
        },
        {
          prompt: { es: "¿Qué entonación tiene?", en: "What intonation does it have?" },
          ru: "Это Анна?",
          options: ["ИК-3 (ascendente)", "ИК-1 (descendente)", "ИК-2", "ИК-4"],
          answer: "ИК-3 (ascendente)",
          explanation: { es: "Pregunta sí/no (sin palabra interrogativa) → ИК-3, asciende en la tónica.", en: "Yes/no question (no question word) → ИК-3, rises on the stressed syllable." },
          trap: { es: "Trampa: ИК-1 sería afirmación; la pregunta sí/no es ИК-3.", en: "Trap: ИК-1 would be a statement; the yes/no question is ИК-3." },
        },
        {
          prompt: { es: "Saludo FORMAL (usted).", en: "FORMAL greeting (usted)." },
          ru: "___!",
          options: ["Здравствуйте", "Привет", "До свидания", "Спасибо"],
          answer: "Здравствуйте",
          explanation: { es: "Formal: Здравствуйте (la «в» muda → [zdrá-stvuj-te]).", en: "Formal: Здравствуйте (silent 'в' → [zdrá-stvuj-te])." },
          trap: { es: "Trampa: «Привет» es informal (tú); lo formal es «Здравствуйте».", en: "Trap: 'Привет' is informal (tú); the formal one is 'Здравствуйте'." },
        },
        {
          prompt: { es: "Saludo INFORMAL (tú).", en: "INFORMAL greeting (tú)." },
          ru: "___!",
          options: ["Привет", "Здравствуйте", "Спасибо", "Меня зовут"],
          answer: "Привет",
          explanation: { es: "Informal: Привет! = «hola» (tú).", en: "Informal: Привет! = 'hi' (tú)." },
          trap: { es: "Trampa: «Здравствуйте» es formal; lo informal es «Привет».", en: "Trap: 'Здравствуйте' is formal; the informal one is 'Привет'." },
        },
        {
          prompt: { es: "Despedida: «adiós».", en: "Farewell: 'goodbye'." },
          ru: "___!",
          options: ["До свидания", "Привет", "Спасибо", "Здравствуйте"],
          answer: "До свидания",
          explanation: { es: "Despedida: До свидания! (hasta luego / adiós).", en: "Farewell: До свидания! (goodbye)." },
          trap: { es: "Trampa: «Привет» es saludo, no despedida; la despedida es «До свидания».", en: "Trap: 'Привет' is a greeting, not a farewell; the farewell is 'До свидания'." },
        },
        {
          prompt: { es: "Elige la pregunta que corresponde a esta respuesta.", en: "Pick the question that matches this reply." },
          ru: "— ___? — Да, это Иван.",
          options: ["Это Иван", "¿Это Иван", "Это ли Иван", "Иван это"],
          answer: "Это Иван",
          explanation: { es: "El ruso no abre con «¿»; la pregunta sí/no se marca con entonación (ИК-3) + «?» final, con el mismo orden que la afirmación.", en: "Russian does not open with '¿'; the yes/no question is marked by intonation (ИК-3) + a final '?', in the same order as the statement." },
          trap: { es: "Trampa: el hispanohablante abre con «¿»; el ruso solo cierra con «?». «Это ли Иван?» cambia el matiz (pregunta con «ли»); la pregunta neutra es «Это Иван?».", en: "Trap: the Spanish speaker opens with '¿'; Russian only closes with '?'. 'Это ли Иван?' shifts the nuance (a 'ли' question); the neutral question is 'Это Иван?'." },
          // El hueco es la pregunta y la premisa muestra su respuesta: los
          // distractores difieren en FORMA (¿, ли, orden), no en palabras.
        },
      ],
      // Sin linkTheory: la tabla de ИК + saludos es autocontenida
    },
  ],

  // ---------- 2. FÓRMULAS (речевые образцы) ----------
  formulas: [
    {
      id: "l1-f-statement",
      title: {
        es: "Este es Iván. — Это Иван.",
        en: "This is Ivan. — Это Иван.",
      },
      patternRu: "Это + {nombre}.",
      pattern: {
        es: "Afirmación identificativa: «Это» (invariable) + nombre. Entonación ИК-1 (descendente en la sílaba tónica del nombre). Sin verbo «ser» en presente.",
        en: "Identifying statement: 'Это' (invariable) + name. Intonation ИК-1 (falling on the stressed syllable of the name). No verb 'to be' in the present.",
      },
      slots: [
        { es: "Это (invariable: m/f/n/plural)", en: "Это (invariable: m/f/n/plural)" },
        { es: "nombre: Иван, Анна, окно, Иван и Анна", en: "name: Иван, Анна, окно, Иван и Анна" },
      ],
      examples: [
        { ru: "Это Иван.", es: "Este es Iván.", en: "This is Ivan." },
        { ru: "Это Анна.", es: "Esta es Ana.", en: "This is Anna." },
        { ru: "Это окно.", es: "Esto es una ventana.", en: "This is a window." },
        { ru: "Это Иван и Анна.", es: "Estos son Iván y Ana.", en: "These are Ivan and Anna." },
      ],
      // Sin linkTheory: pieza autocontenida
    },
    {
      id: "l1-f-question",
      title: {
        es: "¿Es Ana? — Это Анна?",
        en: "Is that Anna? — Это Анна?",
      },
      patternRu: "Это + {nombre} + ?",
      pattern: {
        es: "Pregunta sí/no (sin palabra interrogativa): «Это» + nombre + «?». Entonación ИК-3 (ascendente en la tónica del nombre). Sin «¿» de apertura, sin verbo, sin inversión.",
        en: "Yes/no question (no question word): 'Это' + name + '?'. Intonation ИК-3 (rising on the stressed syllable of the name). No opening '¿', no verb, no inversion.",
      },
      slots: [
        { es: "Это (invariable)", en: "Это (invariable)" },
        { es: "nombre + «?»: Анна?, Иван?, окно?", en: "name + '?': Анна?, Иван?, окно?" },
      ],
      examples: [
        { ru: "Это Анна?", es: "¿Es Ana?", en: "Is that Anna?" },
        { ru: "Это Иван?", es: "¿Es Iván?", en: "Is that Ivan?" },
        { ru: "Это окно?", es: "¿Es una ventana?", en: "Is that a window?" },
        { ru: "Это Иван и Анна?", es: "¿Son Iván y Ana?", en: "Are those Ivan and Anna?" },
      ],
      // Sin linkTheory: pieza autocontenida
    },
    {
      id: "l1-f-pronoun-loc",
      title: {
        es: "Él está aquí. — Он тут.",
        en: "He is here. — Он тут.",
      },
      patternRu: "{он/она/оно/они} + {тут/там}.",
      pattern: {
        es: "Pronombre 3.ª persona (concordando con el género del sustantivo) + adverbio de lugar (тут = aquí, там = allí). Sin verbo «быть» en presente: el «está» va sobreentendido.",
        en: "3rd-person pronoun (agreeing with the noun's gender) + adverb of place (тут = here, там = there). No verb 'быть' in the present: the 'is' is understood.",
      },
      slots: [
        { es: "Pronombre 3.ª: он (m), она (f), оно (n), они (pl)", en: "3rd-person pronoun: он (m), она (f), оно (n), они (pl)" },
        { es: "Adverbio: тут (aquí) / там (allí)", en: "Adverb: тут (here) / там (there)" },
      ],
      examples: [
        { ru: "Он тут.", es: "Él está aquí.", en: "He is here." },
        { ru: "Она тут.", es: "Ella está aquí.", en: "She is here." },
        { ru: "Они тут.", es: "Ellos están aquí.", en: "They are here." },
        { ru: "Он там.", es: "Él está allí.", en: "He is there." },
      ],
      // Sin linkTheory: pieza autocontenida
    },
    {
      id: "l1-f-negative",
      title: {
        es: "No es Iván. — Это не Иван.",
        en: "This is not Ivan. — Это не Иван.",
      },
      patternRu: "Это + не + {nombre}.",
      pattern: {
        es: "Negación identificativa: «Это» + «не» + nombre. Entonación ИК-1 (descendente). La negación de frase se hace con «не» (no con «нет»).",
        en: "Identifying negation: 'Это' + 'не' + name. Intonation ИК-1 (falling). Phrase negation is made with 'не' (not 'нет').",
      },
      slots: [
        { es: "Это (invariable)", en: "Это (invariable)" },
        { es: "не (negación de frase)", en: "не (phrase negation)" },
        { es: "nombre: Иван, Анна, окно", en: "name: Иван, Анна, окно" },
      ],
      examples: [
        { ru: "Это не Иван.", es: "No es Iván.", en: "This is not Ivan." },
        { ru: "Это не Анна.", es: "No es Ana.", en: "This is not Anna." },
        { ru: "Это не окно.", es: "No es una ventana.", en: "This is not a window." },
        { ru: "Это не тут.", es: "No está aquí.", en: "This is not here." },
      ],
      // Sin linkTheory: pieza autocontenida
    },
  ],

  // ---------- 3. SÍNTESIS ----------
  synthesis: {
    title: {
      es: "Síntesis — Урок 1: alfabeto (15 letras), «Это», он/она y ИК-1/ИК-3",
      en: "Synthesis — Lesson 1: alphabet (15 letters), «Это», он/она and ИК-1/ИК-3",
    },
    paragraphs: [
      {
        es: "El Урок 1 es la puerta de entrada al ruso y se articula en tres piezas que conviene ver juntas. La primera es el ALFABETO: el Урок 1 presenta solo 15 de las 33 letras cirílicas —seis vocales (а, о, у, э, и, ы) y nueve consonantes (л, м, н, п, б, ф, в, т, д)—, las más frecuentes, para que el alumno empiece a leer palabras reales («Иван», «Анна», «он», «тут») desde el primer día en vez de memorizar las 33 de golpe. La trampa principal son las letras de aspecto latino que suenan distinto: «в» parece la «B» pero suena [v], «н» parece la «H» pero suena [n], «п» parece la «P» pero suena [p]. Las vocales se dividen en duras (а, о, у, э, ы) y una blanda (и) que palataliza la consonante precedente; y el acento decide la reducción: la «о» átona suena [а], así «она» se lee [aˈna]. Aprender a leer bien estas 15 letras, evitando los calcos del latino y respetando la reducción vocálica, es el primer objetivo.",
        en: "Lesson 1 is the gateway to Russian and is articulated in three pieces best seen together. The first is the ALPHABET: Lesson 1 presents only 15 of the 33 Cyrillic letters — six vowels (а, о, у, э, и, ы) and nine consonants (л, м, н, п, б, ф, в, т, д) — the most frequent ones, so the learner starts reading real words ('Иван', 'Анна', 'он', 'тут') from the first day instead of memorizing all 33 at once. The main trap is the Latin-looking letters that sound different: 'в' looks like 'B' but sounds [v], 'н' looks like 'H' but sounds [n], 'п' looks like 'P' but sounds [p]. The vowels are divided into hard (а, о, у, э, ы) and one soft (и) that palatalizes the preceding consonant; and the stress decides reduction: unstressed 'о' sounds [a], so 'она' is read [aˈna]. Learning to read these 15 letters well, avoiding Latin calques and respecting vowel reduction, is the first objective.",
      },
      {
        es: "La segunda pieza es la CONSTRUCCIÓN «Это», la primera estructura gramatical del ruso: «Это Иван» (este es Iván), «Это Анна?» (¿es Ana?), «Это не Иван» (no es Iván). La regla clave es que «Это» es INVARIABLE — no cambia de género ni de número, así que cubre masculino, femenino, neutro y plural con una sola palabra, a diferencia del español «este/esta/esto». En presente el ruso no usa el verbo «ser» (быть): «Это Иван» es literalmente «esto Iván», y el «es» va sobreentendido; la trampa típica del hispanohablante es añadir «есть» («Это есть Иван», incorrecto). La pregunta sí/no se forma con la entonación ИК-3 y el signo «?» final, sin abrir con «¿» ni invertir el orden. La tercera pieza son los PRONOMBRES de 3.ª persona — он (él), она (ella), оно (neutro), они (plural) — que concuerdan con el género GRAMATICAL del sustantivo al que sustituyen (no con el sexo del referente): «книга» (libro, femenino) se sustituye por «она», aunque sea un objeto. Con el presente sin «быть», «Он тут» significa «él está aquí» sin verbo escrito.",
        en: "The second piece is the «Это» CONSTRUCTION, the first Russian grammatical structure: 'Это Иван' (this is Ivan), 'Это Анна?' (is that Anna?), 'Это не Иван' (this is not Ivan). The key rule is that 'Это' is INVARIABLE — it does not change for gender or number, so it covers masculine, feminine, neuter and plural with a single word, unlike Spanish 'este/esta/esto'. In the present Russian does not use the verb 'to be' (быть): 'Это Иван' is literally 'this Ivan', and the 'is' is understood; the typical Spanish-speaker trap is to add 'есть' ('Это есть Иван', wrong). The yes/no question is formed with ИК-3 intonation and the final '?' sign, without opening '¿' or inverting the order. The third piece is the 3rd-person PRONOUNS — он (he), она (she), оно (neuter), они (plural) — which agree with the GRAMMATICAL gender of the noun they replace (not the referent's sex): 'книга' (book, feminine) is replaced by 'она', although it is an object. With the present without 'быть', 'Он тут' means 'he is here' with no written verb.",
      },
      {
        es: "La cuarta pieza, transversal a las anteriores, es la ENTONACIÓN y las fórmulas sociales. El ruso distingue dos contornos ya en el Урок 1: ИК-1 (declarativa, descendente en la sílaba tónica: «Это Иван.») e ИК-3 (pregunta sí/no, ascendente: «Это Анна?»), y marca la pregunta solo con «?» final y entonación, sin «¿» de apertura. Junto a la gramática mínima llegan los saludos: «Здравствуйте» (formal, usted; la «в» muda → [zdrá-stvuj-te]), «Привет» (informal, tú), «До свидания» (despedida), «Спасибо» (gracias), y la presentación fija «Меня зовут...» (me llamo), cuyo paradigma completo se verá en el Урок 5 pero que se usa como bloque desde el primer día. Con estas cuatro piezas —alfabeto de 15 letras, «Это» invariable, pronombres он/она/оно/они por género gramatical, e ИК-1/ИК-3 más saludos— el alumno puede ya leer palabras, identificar a alguien («Это Иван»), preguntar («Это Анна?»), situarlo («Он тут») y presentarse («Меня зовут Анна»), lo que convierte el Урок 1 en una lección funcionalmente completa aunque gramaticalmente mínima.",
        en: "The fourth piece, transversal to the previous ones, is INTONATION and the social formulas. Russian distinguishes two contours already in Lesson 1: ИК-1 (declarative, falling on the stressed syllable: 'Это Иван.') and ИК-3 (yes/no question, rising: 'Это Анна?'), and marks the question only with the final '?' and intonation, without an opening '¿'. Along with the minimal grammar come the greetings: 'Здравствуйте' (formal, usted; silent 'в' → [zdrá-stvuj-te]), 'Привет' (informal, tú), 'До свидания' (farewell), 'Спасибо' (thank you), and the fixed introduction 'Меня зовут...' (my name is), whose full paradigm will be seen in Lesson 5 but is used as a block from the first day. With these four pieces — a 15-letter alphabet, the invariable 'Это', the pronouns он/она/оно/они by grammatical gender, and ИК-1/ИК-3 plus greetings — the learner can already read words, identify someone ('Это Иван'), ask ('Это Анна?'), locate them ('Он тут') and introduce themselves ('Меня зовут Анна'), which makes Lesson 1 a functionally complete lesson although grammatically minimal.",
      },
    ],
    algorithm: {
      title: { es: "Algoritmo de lectura y producción del Урок 1: identificar y presentar", en: "Lesson 1 reading and production algorithm: identify and introduce" },
      intro: {
        es: "Cinco pasos: lee las letras → elige el pronombre por género → construye «Это» → pregunta/niega con ИК → saluda y preséntate.",
        en: "Five steps: read the letters → pick the pronoun by gender → build «Это» → ask/negate with ИК → greet and introduce yourself.",
      },
      steps: [
        {
          id: "s1",
          num: 1,
          question: { es: "¿Cómo se lee la palabra? (letras + acento)", en: "How is the word read? (letters + stress)" },
          guidance: { es: "Identifica cada letra (cuidado: в=[v], н=[n], п=[p]); marca la sílaba tónica; reduce la «о»/«а» átona a [а].", en: "Identify each letter (careful: в=[v], н=[n], п=[p]); mark the stressed syllable; reduce unstressed 'о'/'а' to [a]." },
          validation: { es: "✓ «Иван» [iˈvan], «Анна» [ˈanːa], «она» [aˈna], «тут» [tut].", en: "✓ 'Иван' [iˈvan], 'Анна' [ˈanːa], 'она' [aˈna], 'тут' [tut]." },
        },
        {
          id: "s2",
          num: 2,
          question: { es: "¿Qué pronombre 3.ª persona sustituye al sustantivo?", en: "Which 3rd-person pronoun replaces the noun?" },
          guidance: { es: "Por género gramatical: m → он, f → она, n → оно, pl → они. (El género se aprende en Урок 2; aquí: Иван→он, Анна→она.)", en: "By grammatical gender: m → он, f → она, n → оно, pl → они. (Gender is learned in Lesson 2; here: Иван→он, Анна→она.)" },
          branches: [
            { id: "b1", label: { es: "masculino → он", en: "masculine → он" }, leadsTo: { es: "→ Он тут", en: "→ Он тут" } },
            { id: "b2", label: { es: "femenino → она", en: "feminine → она" }, leadsTo: { es: "→ Она тут", en: "→ Она тут" } },
            { id: "b3", label: { es: "plural → они", en: "plural → они" }, leadsTo: { es: "→ Они тут", en: "→ Они тут" } },
          ],
          validation: { es: "✓ Иван → он; Анна → она; Иван и Анна → они.", en: "✓ Иван → он; Анна → она; Иван и Анна → они." },
        },
        {
          id: "s3",
          num: 3,
          question: { es: "¿Cómo identifico? (construcción «Это»)", en: "How do I identify? («Это» construction)" },
          guidance: { es: "Afirmativo: «Это + nombre» (invariable, sin verbo). Pregunta: «Это + nombre + ?». Negativo: «Это + не + nombre».", en: "Affirmative: 'Это + name' (invariable, no verb). Question: 'Это + name + ?'. Negative: 'Это + не + name'." },
          validation: { es: "✓ «Это Иван.» / «Это Анна?» / «Это не Иван.»", en: "✓ 'Это Иван.' / 'Это Анна?' / 'Это не Иван.'" },
        },
        {
          id: "s4",
          num: 4,
          question: { es: "¿Qué entonación? (ИК-1 o ИК-3)", en: "Which intonation? (ИК-1 or ИК-3)" },
          guidance: { es: "Afirmación → ИК-1 (descendente en la tónica). Pregunta sí/no → ИК-3 (ascendente) + «?» final, sin «¿».", en: "Statement → ИК-1 (falling on the stressed). Yes/no question → ИК-3 (rising) + final '?', no '¿'." },
          validation: { es: "✓ «Это Иван.» (ИК-1) / «Это Анна?» (ИК-3).", en: "✓ 'Это Иван.' (ИК-1) / 'Это Анна?' (ИК-3)." },
        },
        {
          id: "s5",
          num: 5,
          question: { es: "¿Saludo y presentación?", en: "Greeting and introduction?" },
          guidance: { es: "Formal: «Здравствуйте!». Informal: «Привет!». Presentación: «Меня зовут...». Despedida: «До свидания!».", en: "Formal: 'Здравствуйте!'. Informal: 'Привет!'. Introduction: 'Меня зовут...'. Farewell: 'До свидания!'." },
          branches: [
            { id: "b4", label: { es: "formal → Здравствуйте", en: "formal → Здравствуйте" }, leadsTo: { es: "→ Здравствуйте! Меня зовут Анна.", en: "→ Здравствуйте! Меня зовут Анна." } },
            { id: "b5", label: { es: "informal → Привет", en: "informal → Привет" }, leadsTo: { es: "→ Привет! Меня зовут Анна.", en: "→ Привет! Меня зовут Анна." } },
          ],
          validation: { es: "✓ «Здравствуйте! Меня зовут Иван. Это Анна. Она тут. До свидания!»", en: "✓ 'Здравствуйте! Меня зовут Иван. Это Анна. Она тут. До свидания!'" },
        },
      ],
    },
    formulaBlock: {
      slots: [
        { role: "noun", label: { es: "letras + acento (в=[v], н=[n], о átona→[а])", en: "letters + stress (в=[v], н=[n], unstressed о→[a])" } },
        { role: "dem", symbol: "+", label: { es: "«Это» (invariable: afirmativo / ? / не)", en: "'Это' (invariable: affirmative / ? / не)" } },
        { role: "pron", symbol: "+", label: { es: "pronombre 3.ª por género (он/она/оно/они)", en: "3rd-person pronoun by gender (он/она/оно/они)" } },
        { role: "adv", symbol: "+", label: { es: "entonación ИК-1/ИК-3 + saludo", en: "intonation ИК-1/ИК-3 + greeting" } },
      ],
      message: {
        es: "El Урок 1 se compone de cuatro capas: leer las 15 letras (fonética), la construcción «Это» (gramática mínima), los pronombres он/она por género (concordancia) y la entonación ИК-1/ИК-3 con saludos (pragmática). Cuatro capas que el alumno combina desde el primer día.",
        en: "Lesson 1 is composed of four layers: reading the 15 letters (phonetics), the «Это» construction (minimal grammar), the pronouns он/она by gender (agreement) and ИК-1/ИК-3 intonation with greetings (pragmatics). Four layers the learner combines from the first day.",
      },
      example: [
        { role: "adv", ru: "Здравствуйте!", gloss: { es: "¡hola! (formal, в muda)", en: "hello! (formal, silent в)" } },
        { role: "pron", ru: "Меня", gloss: { es: "me (я→меня)", en: "me (я→меня)" } },
        { role: "verb", ru: "зовут", gloss: { es: "llaman (forma fija)", en: "(they) call (fixed form)" } },
        { role: "noun", ru: "Иван", gloss: { es: "Iván (nombre, m)", en: "Ivan (name, m)" } },
        { role: "dem", ru: "Это", gloss: { es: "esto/es (invariable, ИК-1)", en: "this/is (invariable, ИК-1)" } },
        { role: "noun", ru: "Анна", gloss: { es: "Ana (nombre, f)", en: "Anna (name, f)" } },
        { role: "pron", ru: "Она", gloss: { es: "ella (она fem.)", en: "she (она fem.)" } },
        { role: "adv", ru: "тут", gloss: { es: "aquí (sin «es»)", en: "here (no 'is')" } },
      ],
      exampleGloss: { es: "¡Hola! Me llamo Iván. Esta es Ana. Ella está aquí.", en: "Hello! My name is Ivan. This is Anna. She is here." },
    },
    buildChains: [
      {
        id: "bc-basic",
        title: { es: "Frase mínima: «Это» + nombre", en: "Minimal sentence: «Это» + name" },
        level: "basic",
        steps: [
          { ru: "Это", es: "esto/es (invariable)", en: "this/is (invariable)" },
          { ru: "Иван", es: "Iván (nombre, m)", en: "Ivan (name, m)" },
          { ru: "Это Иван.", es: "Este es Iván.", en: "This is Ivan." },
          { ru: "Это Иван?", es: "¿Es Iván? (ИК-3, pregunta)", en: "Is that Ivan? (ИК-3, question)" },
          { ru: "Это не Иван.", es: "No es Iván. (negativo)", en: "This is not Ivan. (negative)" },
        ],
        coloredExample: [
          { role: "dem", ru: "Это", gloss: { es: "esto/es (invariable)", en: "this/is (invariable)" } },
          { role: "noun", ru: "Иван", gloss: { es: "Iván (nombre, m)", en: "Ivan (name, m)" } },
        ],
        coloredExampleGloss: { es: "Este es Iván.", en: "This is Ivan." },
      },
      {
        id: "bc-medium",
        title: { es: "Pronombre + lugar: Он тут", en: "Pronoun + place: Он тут" },
        level: "medium",
        steps: [
          { ru: "Он", es: "él (m, sustituye a Иван)", en: "he (m, replaces Иван)" },
          { ru: "тут", es: "aquí (adverbio)", en: "here (adverb)" },
          { ru: "Он тут.", es: "Él está aquí. (sin «быть»)", en: "He is here. (no 'быть')" },
          { ru: "Она тут.", es: "Ella está aquí. (f, Анна→она)", en: "She is here. (f, Анна→она)" },
          { ru: "Они тут.", es: "Ellos están aquí. (pl)", en: "They are here. (pl)" },
        ],
        coloredExample: [
          { role: "pron", ru: "Он", gloss: { es: "él (m)", en: "he (m)" } },
          { role: "adv", ru: "тут", gloss: { es: "aquí (sin «es»)", en: "here (no 'is')" } },
        ],
        coloredExampleGloss: { es: "Él está aquí.", en: "He is here." },
      },
      {
        id: "bc-adv1",
        title: { es: "Identificación + pregunta + pronombre", en: "Identification + question + pronoun" },
        level: "advanced",
        steps: [
          { ru: "Это Иван.", es: "Este es Iván. (afirmación, ИК-1)", en: "This is Ivan. (statement, ИК-1)" },
          { ru: "Это Анна?", es: "¿Es Ana? (pregunta, ИК-3)", en: "Is that Anna? (question, ИК-3)" },
          { ru: "Да, это Анна.", es: "Sí, es Ana. (respuesta)", en: "Yes, that is Anna. (answer)" },
          { ru: "Она тут.", es: "Ella está aquí. (она fem.)", en: "She is here. (она fem.)" },
          { ru: "Это Иван. Это Анна? — Да, это Анна. Она тут.", es: "Este es Iván. ¿Es Ana? — Sí, es Ana. Ella está aquí.", en: "This is Ivan. Is that Anna? — Yes, that is Anna. She is here." },
        ],
        coloredExample: [
          { role: "dem", ru: "Это", gloss: { es: "esto/es (ИК-1)", en: "this/is (ИК-1)" } },
          { role: "noun", ru: "Иван", gloss: { es: "Iván (nombre)", en: "Ivan (name)" } },
          { role: "dem", ru: "Это", gloss: { es: "¿es? (ИК-3)", en: "is? (ИК-3)" } },
          { role: "noun", ru: "Анна?", gloss: { es: "¿Ana?", en: "Anna?" } },
          { role: "pron", ru: "Она", gloss: { es: "ella (она fem.)", en: "she (она fem.)" } },
          { role: "adv", ru: "тут", gloss: { es: "aquí", en: "here" } },
        ],
        coloredExampleGloss: { es: "Este es Iván. ¿Es Ana? — Sí. Ella está aquí.", en: "This is Ivan. Is that Anna? — Yes. She is here." },
      },
      {
        id: "bc-adv2",
        title: { es: "Mini-diálogo: saludo + presentación + identificación", en: "Mini-dialogue: greeting + introduction + identification" },
        level: "advanced",
        steps: [
          { ru: "Здравствуйте!", es: "¡Hola! (formal)", en: "Hello! (formal)" },
          { ru: "Меня зовут Иван.", es: "Me llamo Iván.", en: "My name is Ivan." },
          { ru: "Это Анна. Она тут.", es: "Esta es Ana. Ella está aquí.", en: "This is Anna. She is here." },
          { ru: "Анна? Это не Анна, это Ольга.", es: "¿Ana? No es Ana, es Olga. (negativo)", en: "Anna? This is not Anna, this is Olga. (negative)" },
          { ru: "Здравствуйте! Меня зовут Иван. Это Анна. Она тут. — Анна? Это не Анна, это Ольга.", es: "¡Hola! Me llamo Iván. Esta es Ana. Ella está aquí. — ¿Ana? No es Ana, es Olga.", en: "Hello! My name is Ivan. This is Anna. She is here. — Anna? This is not Anna, this is Olga." },
        ],
        coloredExample: [
          { role: "adv", ru: "Здравствуйте!", gloss: { es: "¡hola! (formal)", en: "hello! (formal)" } },
          { role: "pron", ru: "Меня", gloss: { es: "me", en: "me" } },
          { role: "verb", ru: "зовут", gloss: { es: "llaman", en: "(they) call" } },
          { role: "noun", ru: "Иван", gloss: { es: "Iván", en: "Ivan" } },
          { role: "dem", ru: "Это", gloss: { es: "esto/es", en: "this/is" } },
          { role: "noun", ru: "Анна", gloss: { es: "Ana", en: "Anna" } },
          { role: "dem", ru: "Это", gloss: { es: "esto/es", en: "this/is" } },
          { role: "adv", ru: "не", gloss: { es: "no (partícula)", en: "not (particle)" } },
          { role: "noun", ru: "Анна,", gloss: { es: "Ana,", en: "Anna," } },
          { role: "dem", ru: "это", gloss: { es: "es", en: "is" } },
          { role: "noun", ru: "Ольга", gloss: { es: "Olga", en: "Olga" } },
        ],
        coloredExampleGloss: { es: "Saludo, presentación, identificación y corrección: un diálogo A0 completo.", en: "Greeting, introduction, identification and correction: a complete A0 dialogue." },
      },
    ],
  },

  // ---------- 4. EJERCICIOS TEMÁTICOS ----------
  exercises: {
    themes: [
      {
        id: "l1-ex-eto",
        title: { es: "Конструкция «Это»: afirmativo, pregunta y negativo", en: "The «Это» construction: affirmative, question and negative" },
        desc: { es: "Practica la pieza identificativa invariable «Это» en sus tres formas (afirmativo / pregunta ИК-3 / negativo).", en: "Practice the invariable identifying piece «Это» in its three forms (affirmative / ИК-3 question / negative)." },
        items: [
          {
            kind: "choice",
            id: "l1-c1",
            context: { es: "Completa: «___ Иван» (afirmativo).", en: "Fill in: '___ Иван' (affirmative)." },
            sentenceRu: "___ Иван.",
            sentence: { es: "Este es Iván.", en: "This is Ivan." },
            options: ["Это", "Этот", "Эта", "Есть"],
            answer: "Это",
            explanation: { es: "Identificación: «Это» (invariable), no этот/эта ni «есть».", en: "Identification: 'Это' (invariable), not этот/эта nor 'есть'." },
          },
          {
            kind: "fill",
            id: "l1-c2",
            ruTemplate: "Это ___ Иван. (negativo: no es Iván)",
            answer: "не",
            hint: { es: "Negación de frase: «Это + не + nombre».", en: "Phrase negation: 'Это + не + name'." },
            options: ["не", "нет", "ни", "но"],
          },
          {
            kind: "error",
            id: "l1-c3",
            sentenceRu: "Это есть Иван.",
            errorWord: "есть",
            fixWord: "(quitar)",
            explanation: { es: "En presente no se usa «есть» en la identificación: «Это Иван» (sin verbo).", en: "In the present 'есть' is not used in identification: 'Это Иван' (no verb)." },
          },
          {
            kind: "translate",
            id: "l1-c4",
            es: "¿Es Ana? (pregunta sí/no, ИК-3)",
            answer: "Это Анна?",
            accept: ["Это Анна?", "Это Анна"],
            hint: { es: "«Это» + nombre + «?», sin «¿» ni verbo.", en: "'Это' + name + '?', no '¿' nor verb." },
          },
          {
            kind: "match",
            id: "l1-c5",
            adjRu: "Это",
            nounRu: "Иван",
            gender: "m",
            gloss: { es: "«Это» invariable + nombre (afirmación)", en: "invariable 'Это' + name (statement)" },
          },
          {
            kind: "qa",
            id: "l1-c6",
            qRu: "Это Анна?",
            aRu: "Да, это Анна. / Нет, это не Анна.",
            qGloss: { es: "¿Es Ana?", en: "Is that Anna?" },
            aGloss: { es: "Sí, es Ana. / No, no es Ana.", en: "Yes, that is Anna. / No, that is not Anna." },
          },
        ],
      },
      {
        id: "l1-ex-pron3",
        title: { es: "Местоимения 3.ª лица: он/она/оно/они", en: "3rd-person pronouns: он/она/оно/они" },
        desc: { es: "Elige el pronombre que concuerda con el género gramatical del sustantivo (Иван→он, Анна→она).", en: "Pick the pronoun that agrees with the noun's grammatical gender (Иван→он, Анна→она)." },
        items: [
          {
            kind: "choice",
            id: "l1-p1",
            context: { es: "«Анна? ___ тут» (femenino).", en: "'Анна? ___ тут' (feminine)." },
            sentenceRu: "Анна? ___ тут.",
            sentence: { es: "¿Ana? Ella está aquí.", en: "Anna? She is here." },
            options: ["Она", "Он", "Оно", "Они"],
            answer: "Она",
            explanation: { es: "«Анна» es femenino → она.", en: "'Анна' is feminine → она." },
          },
          {
            kind: "fill",
            id: "l1-p2",
            ruTemplate: "Иван и Анна? ___ тут. (plural)",
            answer: "Они",
            hint: { es: "Dos personas (masculino+femenino) → plural → они.", en: "Two people (masculine+feminine) → plural → они." },
            options: ["Они", "Он", "Она", "Оно"],
          },
          {
            kind: "error",
            id: "l1-p3",
            sentenceRu: "Он есть тут.",
            errorWord: "есть",
            fixWord: "(quitar)",
            explanation: { es: "Presente sin «быть»: «Он тут» (el «está» va sobreentendido).", en: "Present without 'быть': 'Он тут' (the 'is' is understood)." },
          },
          {
            kind: "translate",
            id: "l1-p4",
            es: "Él está aquí. (pronombre m + adverbio)",
            answer: "Он тут.",
            accept: ["Он тут.", "Он тут"],
            hint: { es: "Он (masculino) + тут (aquí); sin verbo «estar».", en: "Он (masculine) + тут (here); no verb 'to be'." },
          },
          {
            kind: "match",
            id: "l1-p5",
            adjRu: "Она",
            nounRu: "Анна",
            gender: "f",
            gloss: { es: "pronombre fem. sustituye a Анна", en: "feminine pronoun replaces Анна" },
          },
          {
            kind: "qa",
            id: "l1-p6",
            qRu: "Иван тут?",
            aRu: "Да, он тут.",
            qGloss: { es: "¿Iván está aquí?", en: "Is Ivan here?" },
            aGloss: { es: "Sí, él está aquí.", en: "Yes, he is here." },
          },
        ],
      },
      {
        id: "l1-ex-alphabet",
        title: { es: "Алфавит: las 15 letras del Урок 1", en: "Alphabet: the 15 letters of Lesson 1" },
        desc: { es: "Reconoce el sonido de cada letra, evitando las trampas con el latino (в=[v], н=[n], п=[p]).", en: "Recognize each letter's sound, avoiding the Latin traps (в=[v], н=[n], п=[p])." },
        items: [
          {
            kind: "choice",
            id: "l1-a1",
            context: { es: "¿Qué sonido tiene «в»?", en: "What sound does 'в' have?" },
            sentenceRu: "в",
            sentence: { es: "Letra «в».", en: "Letter 'в'." },
            options: ["[v]", "[b]", "[w]", "[f]"],
            answer: "[v]",
            explanation: { es: "«в» parece la «B» latina pero suena [v].", en: "'в' looks like Latin 'B' but sounds [v]." },
          },
                    {
            kind: "choice",
            id: "l1-a2",
            context: { es: "¿Qué sonido tiene «н»?", en: "What sound does 'н' have?" },
            sentenceRu: "н",
            sentence: { es: "Letra «н».", en: "Letter 'н'." },
            options: ["[n]", "[h]", "(muda)", "[ŋ]"],
            answer: "[n]",
            explanation: { es: "«н» parece la «H» latina pero suena [n], no [h] ni muda.", en: "'н' looks like the Latin 'H' but sounds [n], not [h] and never silent." },
          },
          {
            kind: "error",
            id: "l1-a3",
            sentenceRu: "Иван se lee [iˈban].",
            errorWord: "[iˈban]",
            fixWord: "[iˈvan]",
            explanation: { es: "«в» suena [v], no [b]: Иван [iˈvan].", en: "'в' sounds [v], not [b]: Иван [iˈvan]." },
          },
          {
            kind: "translate",
            id: "l1-a4",
            es: "¿Cuántas letras introduce el Урок 1? (responde en cifras)",
            answer: "15",
            accept: ["15", "15 letras"],
            hint: { es: "6 vocales + 9 consonantes.", en: "6 vowels + 9 consonants." },
          },
          {
            kind: "match",
            id: "l1-a5",
            adjRu: "п",
            nounRu: "[p]",
            gender: "m",
            gloss: { es: "«п» parece la P latina pero suena [p]", en: "'п' looks like Latin P but sounds [p]" },
          },
          {
            kind: "qa",
            id: "l1-a6",
            qRu: "Как читается «Анна»?",
            aRu: "Ан-на, [ˈanːa].",
            qGloss: { es: "¿Cómo se lee «Анна»?", en: "How is 'Анна' read?" },
            aGloss: { es: "Ан-на, [ˈanːa] (acento en la 1.ª, «н» doble).", en: "Ан-на, [ˈanːa] (stress on 1st, doubled 'н')." },
          },
        ],
      },
      {
        id: "l1-ex-sounds",
        title: { es: "Звуки: duras/blandas, pares звонкие/глухие, reducción", en: "Sounds: hard/soft, voiced/voiceless pairs, reduction" },
        desc: { es: "Distingue vocales duras/blandas, empareja sonoras/sordas (б-п, в-ф, д-т) y aplica la reducción de la «о» átona.", en: "Distinguish hard/soft vowels, pair voiced/voiceless (б-п, в-ф, д-т) and apply unstressed 'о' reduction." },
        items: [
          {
            kind: "choice",
            id: "l1-s1",
            context: { es: "¿Cuál es la única vocal BLANDA del Урок 1?", en: "Which is the only SOFT vowel in Lesson 1?" },
            sentenceRu: "и",
            sentence: { es: "Vocal blanda.", en: "Soft vowel." },
            options: ["и", "ы", "а", "у"],
            answer: "и",
            explanation: { es: "«и» es la única blanda; palataliza la consonante precedente.", en: "'и' is the only soft one; it palatalizes the preceding consonant." },
          },
          {
            kind: "fill",
            id: "l1-s2",
            ruTemplate: "Pareja sorda de «в» (sonora): ___",
            answer: "ф",
            hint: { es: "Par: в [v] ↔ ф [f].", en: "Pair: в [v] ↔ ф [f]." },
            options: ["ф", "п", "т", "б"],
          },
          {
            kind: "error",
            id: "l1-s3",
            sentenceRu: "она se lee [oˈna].",
            errorWord: "[oˈna]",
            fixWord: "[aˈna]",
            explanation: { es: "La «о» átona se reduce a [а]: она [aˈna].", en: "Unstressed 'о' reduces to [a]: она [aˈna]." },
          },
          {
            kind: "translate",
            id: "l1-s4",
            es: "¿Cómo suena la «б» final de «дуб»? (responde en IPA)",
            answer: "[p]",
            accept: ["[p]", "[p] (se ensordece)", "p"],
            hint: { es: "Las consonantes sonoras se ensordeecen a final de palabra: «б» → [p].", en: "Voiced consonants devoice at the end of a word: 'б' → [p]." },
          },
          {
            kind: "match",
            id: "l1-s5",
            adjRu: "б",
            nounRu: "п",
            gender: "m",
            gloss: { es: "par sonora/sorda: б [b] ↔ п [p]", en: "voiced/voiceless pair: б [b] ↔ п [p]" },
          },
          {
            kind: "qa",
            id: "l1-s6",
            qRu: "«ни» y «ны», ¿suenan igual?",
            aRu: "Нет. «ни» [nʲi] (blanda), «ны» [nɨ] (dura).",
            qGloss: { es: "¿«ни» y «ны» suenan igual?", en: "Do 'ни' and 'ны' sound the same?" },
            aGloss: { es: "No. «ни» [nʲi] (blanda), «ны» [nɨ] (dura).", en: "No. 'ни' [nʲi] (soft), 'ны' [nɨ] (hard)." },
          },
        ],
      },
      {
        id: "l1-ex-intonation",
        title: { es: "Интонация ИК-1/ИК-3 + saludos", en: "Intonation ИК-1/ИК-3 + greetings" },
        desc: { es: "Distingue ИК-1 (declarativa) de ИК-3 (pregunta sí/no) y usa los saludos (Здравствуйте/Привет/До свидания).", en: "Distinguish ИК-1 (declarative) from ИК-3 (yes/no question) and use the greetings (Здравствуйте/Привет/До свидания)." },
        items: [
          {
            kind: "choice",
            id: "l1-i1",
            context: { es: "¿Qué entonación usa «Это Анна?» (pregunta sí/no)?", en: "Which intonation does 'Это Анна?' (yes/no question) use?" },
            sentenceRu: "Это Анна?",
            sentence: { es: "¿Es Ana?", en: "Is that Anna?" },
            options: ["ИК-3 (ascendente)", "ИК-1 (descendente)", "ИК-2", "ИК-5"],
            answer: "ИК-3 (ascendente)",
            explanation: { es: "Pregunta sí/no → ИК-3, asciende en la tónica.", en: "Yes/no question → ИК-3, rises on the stressed syllable." },
          },
          {
            kind: "fill",
            id: "l1-i2",
            ruTemplate: "Saludo FORMAL (usted): ___!",
            answer: "Здравствуйте",
            hint: { es: "Formal: Здравствуйте (la «в» muda).", en: "Formal: Здравствуйте (silent 'в')." },
            options: ["Здравствуйте", "Привет", "Спасибо", "До свидания"],
          },
          {
            kind: "error",
            id: "l1-i3",
            sentenceRu: "¿Это Анна?",
            errorWord: "¿Это",
            fixWord: "Это",
            explanation: { es: "El ruso no abre con «¿»; solo cierra con «?» + ИК-3.", en: "Russian does not open with '¿'; it only closes with '?' + ИК-3." },
          },
          {
            kind: "translate",
            id: "l1-i4",
            es: "¡Hola! (informal, tú)",
            answer: "Привет!",
            accept: ["Привет!", "Привет"],
            hint: { es: "Informal: Привет! = «hola» (tú).", en: "Informal: Привет! = 'hi' (tú)." },
          },
          {
            kind: "match",
            id: "l1-i5",
            adjRu: "Здравствуйте",
            nounRu: "formal",
            gender: "m",
            gloss: { es: "saludo formal (usted), «в» muda → [zdrá-stvuj-te]", en: "formal greeting (usted), silent 'в' → [zdrá-stvuj-te]" },
          },
          {
            kind: "qa",
            id: "l1-i6",
            qRu: "Это Иван?",
            aRu: "Да, это Иван. / Нет, это не Иван.",
            qGloss: { es: "¿Es Iván?", en: "Is that Ivan?" },
            aGloss: { es: "Sí, es Iván. / No, no es Iván.", en: "Yes, that is Ivan. / No, that is not Ivan." },
          },
        ],
      },
      {
        id: "l1-ex-mixed",
        title: { es: "Repaso mixto: alfabeto + Это + pronombres", en: "Mixed review: alphabet + Это + pronouns" },
        desc: { es: "Preguntas variadas que combinan las cuatro piezas del Урок 1 (letras, «Это», он/она, ИК/saludos).", en: "Varied questions combining the four pieces of Lesson 1 (letters, «Это», он/она, ИК/greetings)." },
        items: [
          {
            kind: "choice",
            id: "l1-m1",
            context: { es: "«книга» (libro, fem. gramatical) — ¿он, она u оно?", en: "'книга' (book, grammatically fem.) — он, она or оно?" },
            sentenceRu: "книга",
            sentence: { es: "Libro (femenino gramatical).", en: "Book (grammatically feminine)." },
            options: ["она", "он", "оно", "они"],
            answer: "она",
            explanation: { es: "El pronombre mira el género GRAMATICAL: «книга» (femenino) → она.", en: "The pronoun looks at GRAMMATICAL gender: 'книга' (feminine) → она." },
          },
          {
            kind: "fill",
            id: "l1-m2",
            ruTemplate: "Это ___ Иван. (no es Iván)",
            answer: "не",
            hint: { es: "Negación de frase: Это + не + nombre.", en: "Phrase negation: Это + не + name." },
            options: ["не", "нет", "ни", "но"],
          },
          {
            kind: "error",
            id: "l1-m3",
            sentenceRu: "Это есть Анна.",
            errorWord: "есть",
            fixWord: "(quitar)",
            explanation: { es: "Sin «есть» en presente: «Это Анна».", en: "No 'есть' in the present: 'Это Анна'." },
          },
          {
            kind: "translate",
            id: "l1-m4",
            es: "Me llamo Iván. Este es Iván. Él está aquí.",
            answer: "Меня зовут Иван. Это Иван. Он тут.",
            accept: ["Меня зовут Иван. Это Иван. Он тут.", "Меня зовут Иван. Это Иван. Он тут"],
            hint: { es: "Меня зовут (fijo) + Это + nombre + Он (masculino) + тут.", en: "Меня зовут (fixed) + Это + name + Он (masculine) + тут." },
          },
          {
            kind: "match",
            id: "l1-m5",
            adjRu: "Это",
            nounRu: "Анна?",
            gender: "f",
            gloss: { es: "«Это» invariable + nombre + «?» (pregunta ИК-3)", en: "invariable 'Это' + name + '?' (ИК-3 question)" },
          },
          {
            kind: "qa",
            id: "l1-m6",
            qRu: "Здравствуйте! Как вас зовут?",
            aRu: "Здравствуйте! Меня зовут Анна.",
            qGloss: { es: "¡Hola! ¿Cómo se llama usted?", en: "Hello! What is your name?" },
            aGloss: { es: "¡Hola! Me llamo Ana.", en: "Hello! My name is Anna." },
          },
        ],
      },
    ],
  },

  // ---------- 5. TEST DEL УРОК ----------
  lessonTest: {
    title: { es: "Test — Урок 1: alfabeto (15 letras), «Это», он/она y ИК-1/ИК-3 + saludos", en: "Test — Lesson 1: alphabet (15 letters), «Это», он/она and ИК-1/ИК-3 + greetings" },
    desc: {
      es: "35 preguntas de respuesta libre, ordenadas de fácil a difícil. Al final recibes un diagnóstico con las áreas a reforzar.",
      en: "35 free-answer questions, ordered easy to hard. At the end you get a diagnosis with the areas to reinforce.",
    },
    questions: [
      // --- FÁCIL (1-12): identificación aislada ---
      { id: "l1-q1", difficulty: "easy", category: "alphabet", prompt: { es: "¿Qué sonido tiene la letra «в»?", en: "What sound does the letter 'в' have?" }, answer: "[v]", trap: { es: "«в» parece la «B» latina pero suena [v], no [b].", en: "'в' looks like Latin 'B' but sounds [v], not [b]." } },
      { id: "l1-q2", difficulty: "easy", category: "alphabet", prompt: { es: "¿Qué sonido tiene la letra «н»?", en: "What sound does the letter 'н' have?" }, answer: "[n]", trap: { es: "«н» parece la «H» latina pero suena [n], no [h] ni muda.", en: "'н' looks like Latin 'H' but sounds [n], not [h] nor silent." } },
      { id: "l1-q3", difficulty: "easy", category: "alphabet", prompt: { es: "¿Qué sonido tiene la letra «п»?", en: "What sound does the letter 'п' have?" }, answer: "[p]", trap: { es: "«п» parece la «P» latina y suena [p] (coincide).", en: "'п' looks like Latin 'P' and sounds [p] (they coincide)." } },
      { id: "l1-q4", difficulty: "easy", category: "eto", prompt: { es: "Completa: «___ Иван» (afirmativo, este es Iván).", en: "Fill in: '___ Иван' (affirmative, this is Ivan)." }, answer: "Это", trap: { es: "La identificación usa «Это» invariable, no этот/эта ni «есть».", en: "Identification uses the invariable 'Это', not этот/эта nor 'есть'." } },
      { id: "l1-q5", difficulty: "easy", category: "eto", prompt: { es: "Pasa a pregunta: «Это Анна.» → ?", en: "Turn into a question: 'Это Анна.' → ?" }, answer: "Это Анна?", trap: { es: "Añade «?» y sube la entonación (ИК-3); sin «¿» ni verbo.", en: "Add '?' and raise intonation (ИК-3); no '¿' nor verb." } },
      { id: "l1-q6", difficulty: "easy", category: "eto", prompt: { es: "Completa el negativo: «Это ___ Иван» (no es Iván).", en: "Fill in the negative: 'Это ___ Иван' (is not Ivan)." }, answer: "не", trap: { es: "Negación de frase: «не»; «нет» es «no hay».", en: "Phrase negation: 'не'; 'нет' is 'there is not'." } },
      { id: "l1-q7", difficulty: "easy", category: "pron3", prompt: { es: "Pronombre 3.ª para «Анна» (femenino).", en: "3rd-person pronoun for 'Анна' (feminine)." }, answer: "она", trap: { es: "«Анна» es femenino → она.", en: "'Анна' is feminine → она." } },
      { id: "l1-q8", difficulty: "easy", category: "pron3", prompt: { es: "Pronombre 3.ª para «Иван» (masculino).", en: "3rd-person pronoun for 'Иван' (masculine)." }, answer: "он", trap: { es: "«Иван» acaba en consonante → masculino → он.", en: "'Иван' ends in a consonant → masculine → он." } },
      { id: "l1-q9", difficulty: "easy", category: "pron3", prompt: { es: "Pronombre 3.ª para «Иван и Анна» (plural).", en: "3rd-person pronoun for 'Иван и Анна' (plural)." }, answer: "они", trap: { es: "Dos personas (masculino+femenino) → plural → они.", en: "Two people (masculine+feminine) → plural → они." } },
      { id: "l1-q10", difficulty: "easy", category: "alphabet", prompt: { es: "¿Cuántas letras introduce el Урок 1? (cifra)", en: "How many letters does Lesson 1 introduce? (number)" }, answer: "15", trap: { es: "6 vocales + 9 consonantes = 15 (no las 33 del alfabeto).", en: "6 vowels + 9 consonants = 15 (not the 33 of the alphabet)." } },
      { id: "l1-q11", difficulty: "easy", category: "greeting", prompt: { es: "Saludo FORMAL (usted).", en: "FORMAL greeting (usted)." }, answer: "Здравствуйте", trap: { es: "Formal: Здравствуйте (la «в» muda → [zdrá-stvuj-te]).", en: "Formal: Здравствуйте (silent 'в' → [zdrá-stvuj-te])." } },
      { id: "l1-q12", difficulty: "easy", category: "greeting", prompt: { es: "Saludo INFORMAL (tú).", en: "INFORMAL greeting (tú)." }, answer: "Привет", trap: { es: "Informal: Привет! = «hola» (tú); lo formal es Здравствуйте.", en: "Informal: Привет! = 'hi' (tú); the formal one is Здравствуйте." } },
      // --- MEDIO (13-26): completar / traducir corto ---
      { id: "l1-q13", difficulty: "medium", category: "alphabet", prompt: { es: "¿Cómo se lee «Иван» (con acento)? Escribe la transcripción.", en: "How is 'Иван' read (with stress)? Write the transcription." }, answer: "[iˈvan]", trap: { es: "Acento en la 2.ª sílaba: И-ван [iˈvan].", en: "Stress on the 2nd syllable: И-ван [iˈvan]." } },
      { id: "l1-q14", difficulty: "medium", category: "alphabet", prompt: { es: "¿Cómo se lee «Анна»? Escribe la transcripción.", en: "How is 'Анна' read? Write the transcription." }, answer: "[ˈanːa]", trap: { es: "Acento en la 1.ª, «н» doble alargada: [ˈanːa].", en: "Stress on the 1st, doubled 'н': [ˈanːa]." } },
      { id: "l1-q15", difficulty: "medium", category: "alphabet", prompt: { es: "¿Cómo se lee «она»? Escribe la transcripción.", en: "How is 'она' read? Write the transcription." }, answer: "[aˈna]", trap: { es: "La «о» átona se reduce a [а]: она [aˈna] (no [oˈna]).", en: "Unstressed 'о' reduces to [a]: она [aˈna] (not [oˈna])." } },
      { id: "l1-q16", difficulty: "medium", category: "alphabet", prompt: { es: "¿Cuál es la única vocal BLANDA del Урок 1?", en: "Which is the only SOFT vowel in Lesson 1?" }, answer: "и", trap: { es: "«и» es la única blanda; «ы» parece «i» pero es DURA.", en: "'и' is the only soft one; 'ы' looks like 'i' but is HARD." } },
      { id: "l1-q17", difficulty: "medium", category: "alphabet", prompt: { es: "Pareja sorda de «б» (sonora).", en: "Voiceless partner of 'б' (voiced)." }, answer: "п", trap: { es: "Par sonora/sorda: б [b] ↔ п [p].", en: "Voiced/voiceless pair: б [b] ↔ п [p]." } },
      { id: "l1-q18", difficulty: "medium", category: "alphabet", prompt: { es: "Pareja sorda de «в» (sonora).", en: "Voiceless partner of 'в' (voiced)." }, answer: "ф", trap: { es: "Par: в [v] ↔ ф [f] (no «п»).", en: "Pair: в [v] ↔ ф [f] (not 'п')." } },
      { id: "l1-q19", difficulty: "medium", category: "eto", prompt: { es: "Traduce: «¿Es Ana?» (pregunta sí/no).", en: "Translate: 'Is that Anna?' (yes/no question)." }, answer: "Это Анна?", accept: ["Это Анна?"], trap: { es: "«Это» + nombre + «?», sin «¿» ni verbo.", en: "'Это' + name + '?', no '¿' nor verb." } },
      { id: "l1-q20", difficulty: "medium", category: "eto", prompt: { es: "Traduce: «No es Iván.» (negativo).", en: "Translate: 'This is not Ivan.' (negative)." }, answer: "Это не Иван.", accept: ["Это не Иван.", "Это не Иван"], trap: { es: "«Это + не + Иван»; «не», no «нет».", en: "'Это + не + Иван'; 'не', not 'нет'." } },
      { id: "l1-q21", difficulty: "medium", category: "pron3", prompt: { es: "Traduce: «Él está aquí.» (pronombre m + adverbio).", en: "Translate: 'He is here.' (m pronoun + adverb)." }, answer: "Он тут.", accept: ["Он тут.", "Он тут"], trap: { es: "Он (masculino) + тут; sin verbo «estar» en presente.", en: "Он (masculine) + тут; no verb 'to be' in the present." } },
      { id: "l1-q22", difficulty: "medium", category: "pron3", prompt: { es: "«книга» (libro, fem. gramatical) — ¿он, она u они?", en: "'книга' (book, grammatically fem.) — он, она or они?" }, answer: "она", trap: { es: "El pronombre mira el género GRAMATICAL: «книга» (femenino) → она.", en: "The pronoun looks at GRAMMATICAL gender: 'книга' (feminine) → она." } },
      { id: "l1-q23", difficulty: "medium", category: "greeting", prompt: { es: "Traduce: «¡Adiós!» (despedida).", en: "Translate: 'Goodbye!' (farewell)." }, answer: "До свидания!", accept: ["До свидания!", "До свидания"], trap: { es: "Despedida: До свидания! (no «Привет», que es saludo).", en: "Farewell: До свидания! (not 'Привет', which is a greeting)." } },
      { id: "l1-q24", difficulty: "medium", category: "greeting", prompt: { es: "Traduce: «¡Gracias!»", en: "Translate: 'Thank you!'" }, answer: "Спасибо!", accept: ["Спасибо!", "Спасибо"], trap: { es: "Спасибо = gracias; no confundir con saludo.", en: "Спасибо = thank you; do not confuse with a greeting." } },
      { id: "l1-q25", difficulty: "medium", category: "greeting", prompt: { es: "Traduce: «Me llamo Ana.» (presentación fija).", en: "Translate: 'My name is Anna.' (fixed introduction)." }, answer: "Меня зовут Анна.", accept: ["Меня зовут Анна.", "Меня зовут Анна"], trap: { es: "Forma fija «Меня зовут + nombre» (paradigma completo en Урок 5).", en: "Fixed form 'Меня зовут + name' (full paradigm in Lesson 5)." } },
      { id: "l1-q26", difficulty: "medium", category: "eto", prompt: { es: "¿«Это есть Иван» es correcto?", en: "Is 'Это есть Иван' correct?" }, answer: "no", trap: { es: "Sobra «есть»: en presente la identificación no lleva verbo («Это Иван»).", en: "'есть' is redundant: present-tense identification carries no verb ('Это Иван')." } },
      // --- DIFÍCIL (27-35): frases multi-pieza / mini-diálogo ---
      { id: "l1-q27", difficulty: "hard", category: "eto", prompt: { es: "Traduce: «Este es Iván. ¿Es Ana? — Sí, es Ana. Ella está aquí.»", en: "Translate: 'This is Ivan. Is that Anna? — Yes, that is Anna. She is here.'" }, answer: "Это Иван. Это Анна? — Да, это Анна. Она тут.", accept: ["Это Иван. Это Анна? — Да, это Анна. Она тут.", "Это Иван. Это Анна? - Да, это Анна. Она тут."], trap: { es: "Это (invariable) + pregunta «?» (ИК-3) + ответ «Да, это...» + она (femenino).", en: "Это (invariable) + '?' question (ИК-3) + 'Да, это...' answer + она (feminine)." } },
      { id: "l1-q28", difficulty: "hard", category: "pron3", prompt: { es: "Traduce: «Iván está aquí. Ana está aquí. Ellos están aquí.» (m + f + pl).", en: "Translate: 'Ivan is here. Anna is here. They are here.' (m + f + pl)." }, answer: "Иван тут. Анна тут. Они тут.", accept: ["Иван тут. Анна тут. Они тут.", "Иван тут. Анна тут. Они тут"], trap: { es: "Cada sujeto con «тут» sin verbo; plural → они.", en: "Each subject with 'тут' no verb; plural → они." } },
      { id: "l1-q29", difficulty: "hard", category: "alphabet", prompt: { es: "Transcribe cómo se lee: «Это Иван, а это Анна. Они тут.»", en: "Transcribe how it is read: 'Это Иван, а это Анна. Они тут.'" }, answer: "[ˈɛtə iˈvan, a ˈɛtə ˈanːa. aˈtʲiˈtut]", trap: { es: "«Это» [ˈɛtə], «Иван» [iˈvan], «Анна» [ˈanːa], «они» [aˈnʲi] (o [ɐˈnʲi]), «тут» [tut].", en: "'Это' [ˈɛtə], 'Иван' [iˈvan], 'Анна' [ˈanːa], 'они' [aˈnʲi], 'тут' [tut]." },
      accept: ["[ete ivan, a ete anna. atitut]"]
      },
      { id: "l1-q30", difficulty: "hard", category: "greeting", prompt: { es: "Traduce el mini-diálogo: «—¡Hola! ¿Cómo se llama usted? —¡Hola! Me llamo Iván.»", en: "Translate the mini-dialogue: '—Hello! What is your name? —Hello! My name is Ivan.'" }, answer: "—Здравствуйте! Как вас зовут? —Здравствуйте! Меня зовут Иван.", accept: ["—Здравствуйте! Как вас зовут? —Здравствуйте! Меня зовут Иван.", "Здравствуйте! Как вас зовут? Здравствуйте! Меня зовут Иван."], trap: { es: "Saludo formal «Здравствуйте» + «Как вас зовут?» + «Меня зовут Иван».", en: "Formal greeting 'Здравствуйте' + 'Как вас зовут?' + 'Меня зовут Иван'." } },
      { id: "l1-q31", difficulty: "hard", category: "eto", prompt: { es: "Corrige y reescribe: «Это есть Анна? — Нет, это не есть Иван, это Ольга.»", en: "Correct and rewrite: 'Это есть Анна? — Нет, это не есть Иван, это Ольга.'" }, answer: "Это Анна? — Нет, это не Иван, это Ольга.", accept: ["Это Анна? — Нет, это не Иван, это Ольга.", "Это Анна? - Нет, это не Иван, это Ольга."], trap: { es: "Quita los dos «есть»: en presente no se usa verbo en identificación.", en: "Remove both 'есть': in the present no verb is used in identification." } },
      { id: "l1-q32", difficulty: "hard", category: "pron3", prompt: { es: "Traduce: «Esta es una ventana. Está aquí.» (окно es neutro → usa оно).", en: "Translate: 'This is a window. It is here.' (окно is neuter → use оно)." }, answer: "Это окно. Оно тут.", accept: ["Это окно. Оно тут.", "Это окно. Оно тут"], trap: { es: "«окно» es neutro → оно; «Это» invariable; sin verbo.", en: "'окно' is neuter → оно; invariable 'Это'; no verb." } },
      { id: "l1-q33", difficulty: "hard", category: "alphabet", prompt: { es: "¿«ни» y «ны» suenan igual? Escribe sus transcripciones.", en: "Do 'ни' and 'ны' sound the same? Write their transcriptions." }, answer: "ни [nʲi], ныл [nɨl]", trap: { es: "«ни» blanda [nʲi] (la «и» palataliza); «ны» dura [nɨ] (la «ы» es posterior).", en: "'ни' soft [nʲi] ('и' palatalizes); 'ны' hard [nɨ] ('ы' is back)." } },
      { id: "l1-q34", difficulty: "hard", category: "order", prompt: { es: "Ordena las palabras y escribe la frase:", en: "Order the words and write the sentence:" }, answer: "Это Иван. Он тут.", accept: ["Это Иван. Он тут.", "Это Иван. Он тут"], words: ["Это", "Иван", "Он", "тут"], trap: { es: "«Это Иван» (afirmación) + «Он тут» (pronombre masculino + lugar).", en: "'Это Иван' (statement) + 'Он тут' (masculine pronoun + place)." } },
      { id: "l1-q35", difficulty: "hard", category: "greeting", prompt: { es: "Traduce el mini-diálogo completo: «—¡Hola! Me llamo Ana. Este es Iván. Él está aquí. —¿Es Iván? Sí. ¡Adiós, gracias!»", en: "Translate the full mini-dialogue: '—Hi! My name is Anna. This is Ivan. He is here. —Is that Ivan? Yes. Goodbye, thank you!'" }, answer: "—Привет! Меня зовут Анна. Это Иван. Он тут. —Это Иван? Да. До свидания, спасибо!", accept: ["—Привет! Меня зовут Анна. Это Иван. Он тут. —Это Иван? Да. До свидания, спасибо!", "Привет! Меня зовут Анна. Это Иван. Он тут. Это Иван? Да. До свидания, спасибо!"], trap: { es: "Привет (informal) + Меня зовут + Это + Он + «?» (ИК-3) + Да + До свидания + спасибо.", en: "Привет (informal) + Меня зовут + Это + Он + '?' (ИК-3) + Да + До свидания + спасибо." } },
    ],
  },
};
