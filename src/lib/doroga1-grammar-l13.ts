import type { DorogaModule } from "./doroga1-grammar";

// ============================================================
//  FASE II · УРОК 13 — «Что вы будете делать завтра?»
//  PDF: «Дорога в Россию 1», Урок 13.
//  Грамматический материал del урок (del índice del libro):
//    • Будущее время (futuro): DOS formas.
//        – НСВ (compuesto): «быть» conjugado (буду / будешь / будет /
//          будем / будете / будут) + infinitivo: «Я буду читать».
//          Expresa proceso, plan o actividad prolongada en el futuro.
//        – СВ (simple): la propia forma conjugada del perfectivo:
//          «Я прочитаю» (yo habré leído / leeré de una vez). El СВ
//          NO tiene presente: su forma conjugada ES el futuro.
//    • Elección НСВ ↔ СВ en futuro: misma lógica que en pasado (Урок 11).
//        Proceso / costumbre → НСВ (буду читать); resultado / acción
//        única → СВ (прочитаю).
//    • Edad «Сколько вам лет? — Мне 20 лет»: dativo de la persona
//        (я→мне, ты→тебе, он→ему, она→ей, мы→нам, вы→вам, они→им) +
//        numeral + год/года/лет (1→год nom.sg, 2-4→года gen.sg,
//        5+→лет gen.pl suppletivo — misma regla que Урок 8 y 12).
//    • Adverbios de futuro: завтра, скоро, потом, вечером, через день,
//        на следующей неделе. Negación: «не буду + inf» (НСВ),
//        «не + СВ conjugado» (СВ).
//  Continúa el hilo de los tiempos verbales: presente НСВ (Урок 3-5),
//  pasado (Урок 9), aspecto (Урок 11), y cierra con el futuro el cuadro
//  de los tres tiempos + dos aspectos del A1.
// ============================================================

export const L13_MODULE: DorogaModule = {
  id: "l13",
  book: 1,
  lesson: 13,
  fase: "II",
  urokTitleRu: "Что вы будете делать завтра?",
  urokTitleEs: "¿Qué hará usted mañana?",
  skill: {
    es: "Conjugar el futuro НСВ compuesto: быть + infinitivo (я буду читать).\nConjugar el futuro СВ simple: forma conjugada del perfectivo (я прочитаю).\nElegir entre ambos por la lógica de aspecto (proceso vs resultado).\nDecir la edad: dativo + numeral + год/года/лет (Мне 20 лет, Сколько вам лет?).",
    en: "Conjugate the НСВ compound future: быть + infinitive (я буду читать).\nConjugate the СВ simple future: conjugated perfective (я прочитаю).\nChoose between them by aspect logic (process vs result).\nState age: dative + numeral + год/года/лет (Мне 20 лет, Сколько вам лет?).",
  },
  requires: ["l8", "l9", "l11", "l12"], // presente+acusativo (L8), pasado (L9), aspecto (L11), genitivo+numerales (L12)

  // ---------- 1. SUB-TARJETAS DE GRAMÁTICA PURA ----------
  subCards: [
    // ---- 1.1 Futuro НСВ compuesto: быть (conjugado) + infinitivo ----
    {
      id: "l13-future-nsv",
      ruleStructured: {
        lead: { es: "El futuro del imperfectivo (НСВ) es COMPUESTO: «быть» conjugado en futuro (буду / будешь / будет / будем / будете / будут) + el infinitivo sin cambiar: «Я буду читать», «Ты будешь работать», «Они будут жить в Москве».", en: "The imperfective (НСВ) future is COMPOUND: 'быть' conjugated in the future (буду / будешь / будет / будем / будете / будут) + the infinitive unchanged: 'Я буду читать', 'Ты будешь работать', 'Они будут жить в Москве'." },
        points: [
          { tag: { es: "быть", en: "быть" }, text: { es: "Conjugación: я буду, ты будешь, он/она будет, мы будем, вы будете, они будут (irregular: raíz буд- + desinencias 1.ª conj.)", en: "Conjugation: я буду, ты будешь, он/она будет, мы будем, вы будете, они будут (irregular: stem буд- + 1st-conj. endings)" } },
          { tag: { es: "+ infinitivo", en: "+ infinitive" }, text: { es: "El infinitivo NO cambia: читать, работать, жить, смотреть, говорить. «Я буду читать», «Мы будем работать».", en: "The infinitive does NOT change: читать, работать, жить, смотреть, говорить. 'Я буду читать', 'Мы будем работать'." } },
          { tag: { es: "uso", en: "usage" }, text: { es: "Proceso, plan, actividad prolongada o costumbre futura: «Я буду читать весь вечер» (estaré leyendo), «Мы будем жить в Москве» (viviremos).", en: "Process, plan, prolonged activity or future habit: 'Я буду читать весь вечер' (I'll be reading), 'Мы будем жить в Москве' (we'll live)." } },
          { tag: { es: "negación", en: "negation" }, text: { es: "«не» va antes de «буду»: Я НЕ буду читать (no leeré / no voy a leer).", en: "'не' goes before 'буду': Я НЕ буду читать (I won't read / I'm not going to read)." } },
          { tag: { es: "pregunta", en: "question" }, text: { es: "«Что ты будешь делать завтра?» (¿qué harás mañana?); entonación o «ли»: «Будешь ли ты читать?»", en: "'Что ты будешь делать завтра?' (what will you do tomorrow?); intonation or 'ли': 'Будешь ли ты читать?'" } },
          { tag: { es: "= presente", en: "= present" }, text: { es: "El НСВ tiene presente (Я читаю) y futuro compuesto (Я буду читать). El СВ no tiene presente: solo futuro simple.", en: "НСВ has a present (Я читаю) and a compound future (Я буду читать). СВ has no present: only a simple future." } },
        ],
      },
      title: {
        es: "Futuro НСВ compuesto: быть (буду/будешь/будет) + infinitivo",
        en: "НСВ compound future: быть (буду/будешь/будет) + infinitive",
      },
      rule: {
        es: "El futuro del aspecto imperfectivo (НСВ) se forma con una construcción compuesta: el verbo «быть» (ser/estar) conjugado en su forma de futuro más el infinitivo del verbo principal sin modificar. La conjugación de «быть» en futuro es irregular (no sigue ni la 1.ª ni la 2.ª conjugación regular): я буду, ты будешь, он/она/оно будет, мы будем, вы будете, они будут. Sobre esta base se añade el infinitivo: «Я буду читать» (yo leeré / yo voy a leer), «Ты будешь работать» (tú trabajarás), «Он будет жить в Москве» (él vivirá en Moscú), «Мы будем смотреть фильм» (veremos la película), «Вы будете учить русский» (ustedes estudiarán ruso), «Они будут говорить по-русски» (ellos hablarán ruso). El sentido del futuro НСВ es de PROCESO, plan o actividad prolongada: corresponde al español «estaré leyendo», «voy a leer» o «leeré (como actividad)», no al de una acción puntual que se cumple. La negación se forma poniendo «не» antes de «буду»: «Я не буду читать» (no leeré). La pregunta más frecuente del Урок 13 es «Что ты будешь делать завтра?» (¿qué harás mañana?), donde «будешь делать» es НСВ porque se pregunta por el plan, no por un resultado. La clave estructural: el НСВ tiene dos tiempos finitos — presente (Я читаю, Урок 3-5) y futuro compuesto (Я буду читать, Урок 13) — mientras que el СВ no tiene presente en absoluto: su forma conjugada es ya el futuro (Урок 13, subCard 2).",
        en: "The future of the imperfective aspect (НСВ) is formed with a compound construction: the verb 'быть' (to be) conjugated in its future form plus the infinitive of the main verb unchanged. The conjugation of 'быть' in the future is irregular (it follows neither the 1st nor the 2nd regular conjugation): я буду, ты будешь, он/она/оно будет, мы будем, вы будете, они будут. On this base the infinitive is added: 'Я буду читать' (I will read / I'm going to read), 'Ты будешь работать' (you will work), 'Он будет жить в Москве' (he will live in Moscow), 'Мы будем смотреть фильм' (we'll watch the film), 'Вы будете учить русский' (you'll study Russian), 'Они будут говорить по-русски' (they'll speak Russian). The sense of the НСВ future is of PROCESS, plan or prolonged activity: it corresponds to Spanish 'estaré leyendo', 'voy a leer' or 'leeré (as an activity)', not to a punctual action that is fulfilled. Negation is formed by putting 'не' before 'буду': 'Я не буду читать' (I won't read). The most frequent question of Lesson 13 is 'Что ты будешь делать завтра?' (what will you do tomorrow), where 'будешь делать' is НСВ because one asks about the plan, not a result. The structural key: НСВ has two finite tenses — present (Я читаю, Lessons 3-5) and compound future (Я буду читать, Lesson 13) — while СВ has no present at all: its conjugated form is already the future (Lesson 13, subCard 2).",
      },
      why: {
        es: "El español tiene dos futuros, y el ruso también — y se emparejan casi uno a uno. Tú dices «leeré» (futuro sintético, una palabra) y «voy a leer» (futuro perifrástico, auxiliar + infinitivo). El primero es más puntual y formal; el segundo describe plan, proceso o actividad próxima: «voy a leer toda la tarde», «voy a vivir en Madrid». Pues el futuro НСВ ruso «Я буду читать» es exactamente tu «voy a leer»: mismo auxiliar conjugado (буду = voy a), mismo infinitivo sin tocar (читать = leer), mismo matiz de proceso. La pieza que el español ata con «ir + a», el ruso la ata con «быть → буду».\n\nY por eso «Я буду читать весь вечер» se traduce naturalmente como «voy a leer toda la tarde», no como «leeré»: el НСВ compuesto lleva la carga de proceso que en español vive en el «voy a + inf». La conjugación irregular de «быть» (буду/будешь/будет/…) es la única pieza nueva — equivale a memorizar «voy, vas, va, vamos, vais, van», también irregular y también fija en tu cabeza.",
        en: "Spanish has two futures, and so does Russian — and they pair up almost one to one. You say 'leeré' (synthetic future, one word) and 'voy a leer' (periphrastic future, auxiliary + infinitive). The first is more punctual and formal; the second describes a plan, process or near activity: 'voy a leer toda la tarde', 'voy a vivir en Madrid'. Well, the Russian НСВ future 'Я буду читать' is exactly your 'voy a leer': same conjugated auxiliary (буду = voy a), same untouched infinitive (читать = leer), same process nuance. The piece Spanish ties with 'ir + a', Russian ties with 'быть → буду'.\n\nAnd that is why 'Я буду читать весь вечер' translates naturally as 'voy a leer toda la tarde', not as 'leeré': the compound НСВ carries the process load that in Spanish lives in 'voy a + inf'. The irregular conjugation of 'быть' (буду/будешь/будет/…) is the only new piece — it amounts to memorizing 'voy, vas, va, vamos, vais, van', also irregular and also fixed in your head.",
      },
      table: {
        caption: {
          es: "Conjugación de «быть» en futuro (auxiliar del futuro НСВ)",
          en: "Conjugation of 'быть' in the future (auxiliary of the НСВ future)",
        },
        headers: [
          { es: "pronombre", en: "pronoun" },
          { es: "быть (futuro)", en: "быть (future)" },
          { es: "+ infinitivo (ejemplo)", en: "+ infinitive (example)" },
        ],
        rows: [
          { label: { es: "я", en: "я" }, cells: ["буду", "буду читать"] },
          { label: { es: "ты", en: "ты" }, cells: ["будешь", "будешь читать"] },
          { label: { es: "он / она", en: "он / она" }, cells: ["будет", "будет читать"] },
          { label: { es: "мы", en: "мы" }, cells: ["будем", "будем читать"] },
          { label: { es: "вы", en: "вы" }, cells: ["будете", "будете читать"] },
          { label: { es: "они", en: "они" }, cells: ["будут", "будут читать"] },
        ],
      },
      examples: [
        { ru: "Я буду читать книгу вечером.", es: "Leeré el libro por la tarde.", en: "I'll read the book in the evening." },
        { ru: "Что ты будешь делать завтра?", es: "¿Qué harás mañana?", en: "What will you do tomorrow?" },
        { ru: "Мы будем жить в Москве.", es: "Viviremos en Moscú.", en: "We'll live in Moscow." },
        { ru: "Они будут работать в субботу.", es: "Ellos trabajarán el sábado.", en: "They'll work on Saturday." },
        { ru: "Я не буду опаздывать.", es: "No llegaré tarde.", en: "I won't be late." },
        { ru: "Вы будете учить русский?", es: "¿Estudiarán ruso?", en: "Will you study Russian?" },
      ],
      microCheck: [
        {
          prompt: { es: "Elige: «Yo leeré» (НСВ, я + читать).", en: "Pick: 'I will read' (НСВ, я + читать)." },
          ru: "Я ___ читать книгу.",
          options: ["буду", "будешь", "будет", "будут"],
          answer: "буду",
          explanation: { es: "я → буду: Я буду читать.", en: "я → буду: Я буду читать." },
          trap: { es: "Trampa: «будешь» es tú; «будет» es él/ella; «будут» es ellos. Con я → буду.", en: "Trap: 'будешь' is ты; 'будет' is он/она; 'будут' is они. With я → буду." },
        },
        {
          prompt: { es: "Elige: «Ellos trabajarán» (они + работать).", en: "Pick: 'They will work' (они + работать)." },
          ru: "Они ___ работать в субботу.",
          options: ["будут", "будет", "будем", "буду"],
          answer: "будут",
          explanation: { es: "они → будут: Они будут работать.", en: "они → будут: Они будут работать." },
          trap: { es: "Trampa: «будет» es singular (él/ella); con они → будут.", en: "Trap: 'будет' is singular (he/she); with они → будут." },
        },
        {
          prompt: { es: "Completa el auxiliar: «¿Qué harás mañana?» (ты + делать).", en: "Fill the auxiliary: 'What will you do tomorrow?' (ты + делать)." },
          ru: "Что ты ___ делать завтра?",
          options: ["будешь", "буду", "будет", "будете"],
          answer: "будешь",
          explanation: { es: "ты → будешь: Что ты будешь делать завтра?", en: "ты → будешь: Что ты будешь делать завтра?" },
          trap: { es: "Trampa: «будете» es вы (formal/plural); con tú (ты) → будешь.", en: "Trap: 'будете' is вы (formal/plural); with ты → будешь." },
        },
        {
          prompt: { es: "Negación: «No leeré» (я + читать).", en: "Negation: 'I won't read' (я + читать)." },
          ru: "Я ___ ___ читать.",
          options: ["не буду", "буду не", "не был", "нет буду"],
          answer: "не буду",
          explanation: { es: "«не» antes de «буду»: Я не буду читать.", en: "'не' before 'буду': Я не буду читать." },
          trap: { es: "Trampa: «не» va delante del auxiliar «буду», no del infinitivo: не буду читать (no «буду не читать»).", en: "Trap: 'не' goes before the auxiliary 'буду', not the infinitive: не буду читать (not 'буду не читать')." },
        },
        {
          prompt: { es: "Elige la forma correcta: «nosotros viviremos» (мы + жить).", en: "Pick the right form: 'we will live' (мы + жить)." },
          ru: "Мы ___ жить в Москве.",
          options: ["будем", "будем", "будете", "будут"],
          answer: "будем",
          explanation: { es: "мы → будем: Мы будем жить в Москве.", en: "мы → будем: Мы будем жить в Москве." },
          trap: { es: "Trampa: «будете» es вы; «будут» es они. Con мы → будем.", en: "Trap: 'будете' is вы; 'будут' is они. With мы → будем." },
        },
        {
          prompt: { es: "TRAMPA: ¿«буду» se conjuga con el infinitivo o cambia el infinitivo?", en: "TRAP: does 'буду' conjugate with the infinitive or change the infinitive?" },
          ru: "Я буду ___ (читать).",
          options: ["читать", "читаю", "читал", "прочитает"],
          answer: "читать",
          explanation: { es: "El infinitivo NO cambia: Я буду читать (infinitivo).", en: "The infinitive does NOT change: Я буду читать (infinitive)." },
          trap: { es: "TRAMPA: el infinitivo se queda en -ть: читать, no «читаю» (presente) ni «читал» (pasado).", en: "TRAP: the infinitive stays in -ть: читать, not 'читаю' (present) nor 'читал' (past)." },
        },
      ],
      linkTheory: {
        kind: "conjugation",
        targetId: "verb-tenses",
        anchor: "future-nsv",
        label: { es: "Futuro НСВ (буду + infinitivo) en Teoría", en: "НСВ future (буду + infinitive) in Theory" },
      },
    },

    // ---- 1.2 Futuro СВ simple: forma conjugada del perfectivo ----
    {
      id: "l13-future-sv",
      ruleStructured: {
        lead: { es: "El futuro del perfectivo (СВ) es SIMPLE: la propia forma conjugada del verbo perfectivo. El СВ NO tiene presente: «Я прочитаю» = futuro (yo habré leído / leeré de una vez).", en: "The perfective (СВ) future is SIMPLE: the conjugated form of the perfective verb itself. СВ has NO present: 'Я прочитаю' = future (I will have read / I'll read in one go)." },
        points: [
          { tag: { es: "1.ª conj.", en: "1st conj." }, text: { es: "прочитать: прочитаю, прочитаешь, прочитает, прочитаем, прочитаете, прочитают (-ать → -аю/-аешь)", en: "прочитать: прочитаю, прочитаешь, прочитает, прочитаем, прочитаете, прочитают (-ать → -аю/-аешь)" } },
          { tag: { es: "1.ª conj.", en: "1st conj." }, text: { es: "сделать: сделаю, сделаешь, сделает, сделаем, сделаете, сделают", en: "сделать: сделаю, сделаешь, сделает, сделаем, сделаете, сделают" } },
          { tag: { es: "2.ª conj.", en: "2nd conj." }, text: { es: "позвонить: позвоню, позвонишь, позвонит, позвоним, позвоните, позвонят (-ить → 2.ª conj.)", en: "позвонить: позвоню, позвонишь, позвонит, позвоним, позвоните, позвонят (-ить → 2nd conj.)" } },
          { tag: { es: "uso", en: "usage" }, text: { es: "Resultado, acción única completada, promesa: «Я прочитаю книгу завтра» (la terminaré), «Он напишет письмо».", en: "Result, single completed action, promise: 'Я прочитаю книгу завтра' (I'll finish it), 'Он напишет письмо'." } },
          { tag: { es: "sin presente", en: "no present" }, text: { es: "El СВ no existe en presente: «Я прочитаю» solo puede ser futuro. En presente hay que usar el НСВ: «Я читаю».", en: "СВ does not exist in the present: 'Я прочитаю' can only be future. In the present one must use НСВ: 'Я читаю'." } },
          { tag: { es: "negación", en: "negation" }, text: { es: "«не» antes del verbo conjugado: Я НЕ прочитаю (no lo leeré / no llegaré a leerlo).", en: "'не' before the conjugated verb: Я НЕ прочитаю (I won't read it / I won't get to read it)." } },
        ],
      },
      title: {
        es: "Futuro СВ simple: forma conjugada del perfectivo (Я прочитаю)",
        en: "СВ simple future: conjugated perfective form (Я прочитаю)",
      },
      rule: {
        es: "El futuro del aspecto perfectivo (СВ) es la forma más económica del ruso: no necesita auxiliar. Se conjuga el propio verbo perfectivo con las desinencias regulares (1.ª conjugación para -ать/-ять/-еть, 2.ª para -ить), y esa forma conjugada ES el futuro. La pieza clave para entenderlo: el СВ no tiene presente. Mientras que el НСВ reparte «leo ahora» (Я читаю, presente) y «leeré» (Я буду читать, futuro compuesto), el СВ solo tiene una forma finita, que es el futuro: «Я прочитаю» significa «yo habré leído / leeré (y terminaré)». Ejemplos de conjugación: del СВ «прочитать» (1.ª conj.): я прочитаю, ты прочитаешь, он прочитает, мы прочитаем, вы прочитаете, они прочитают; del СВ «сделать» (1.ª conj.): я сделаю, ты сделаешь, он сделает...; del СВ «написать» (1.ª conj. con cambio consonántico -пиш-): я напишу, ты напишешь, он напишет...; del СВ «позвонить» (2.ª conj.): я позвоню, ты позвонишь, он позвонит, мы позвоним, вы позвоните, они позвонят. El sentido del futuro СВ es de RESULTADO, acción única completada o promesa: «Я прочитаю книгу завтра» (mañana la habré terminado), «Он напишет письмо вечером» (escribirá y acabará la carta), «Мы позвоним тебе» (haremos la llamada). La negación pone «не» antes del verbo: «Я не прочитаю эту книгу» (no llegaré a leerla). La trampa habitual es confundir el futuro СВ con un presente: como las desinencias se parecen a las del presente НСВ (прочитаю / читаю), el hispanohablante tiende a leer «Я прочитаю» como presente; pero el prefijo «про-» marca el СВ, y el СВ no tiene presente, así que «прочитаю» es obligatoriamente futuro.",
        en: "The future of the perfective aspect (СВ) is the most economical form in Russian: it needs no auxiliary. The perfective verb itself is conjugated with regular endings (1st conjugation for -ать/-ять/-еть, 2nd for -ить), and that conjugated form IS the future. The key piece to understand it: СВ has no present. Whereas НСВ splits 'I read now' (Я читаю, present) and 'I will read' (Я буду читать, compound future), СВ has only one finite form, which is the future: 'Я прочитаю' means 'I will have read / I'll read (and finish)'. Conjugation examples: from the СВ 'прочитать' (1st conj.): я прочитаю, ты прочитаешь, он прочитает, мы прочитаем, вы прочитаете, они прочитают; from the СВ 'сделать' (1st conj.): я сделаю, ты сделаешь, он сделает...; from the СВ 'написать' (1st conj. with consonant change -пиш-): я напишу, ты напишешь, он напишет...; from the СВ 'позвонить' (2nd conj.): я позвоню, ты позвонишь, он позвонит, мы позвоним, вы позвоните, они позвонят. The sense of the СВ future is of RESULT, single completed action or promise: 'Я прочитаю книгу завтра' (tomorrow I'll have finished it), 'Он напишет письмо вечером' (he'll write and finish the letter), 'Мы позвоним тебе' (we'll make the call). Negation puts 'не' before the verb: 'Я не прочитаю эту книгу' (I won't get to read it). The usual trap is to confuse the СВ future with a present: since the endings resemble those of the НСВ present (прочитаю / читаю), the Spanish speaker tends to read 'Я прочитаю' as present; but the prefix 'про-' marks the СВ, and СВ has no present, so 'прочитаю' is necessarily future.",
      },
      why: {
        es: "El español tiene un futuro sintético que es el espejo del futuro СВ ruso: «leeré», «escribiré», «llamaré». Es una sola palabra, construida sobre el infinitivo más una desinencia (-é, -ás, -á…), y se usa para la acción puntual, la promesa, el resultado: «mañana leeré el libro» suele implicar que lo terminaré. Ese «leeré» es exactamente «Я прочитаю»: misma forma única, mismo peso de resultado. El ruso solo hace explícito lo que el español esconde — que esa forma sintética viene del ASPECTO perfectivo: «прочитаю» es «прочитать» conjugado, y como el СВ no tiene presente, esa conjugación cae en el futuro.\n\nLo inevitable aquí es la asimetría: el СВ no puede tener presente porque su naturaleza es describir el resultado, y el resultado de algo aún no hecho solo vive en el futuro. Tu «leeré» comparte esa lógica: cuando lo dices, ya miras al cumplimiento, no al proceso. Por eso las desinencias se parecen al presente НСВ (читаю / прочитаю): ocupan la misma ranura, pero el prefijo «про-» las obliga a leerse como futuro. Es tu «leeré» con la marca de aspecto visible.",
        en: "Spanish has a synthetic future that is the mirror of the Russian СВ future: 'leeré', 'escribiré', 'llamaré'. It is a single word, built on the infinitive plus an ending (-é, -ás, -á…), and is used for punctual action, promise, result: 'mañana leeré el libro' usually implies I'll finish it. That 'leeré' is exactly 'Я прочитаю': same single form, same weight of result. Russian only makes explicit what Spanish hides — that this synthetic form comes from the perfective ASPECT: 'прочитаю' is 'прочитать' conjugated, and since СВ has no present, that conjugation falls into the future.\n\nWhat is inevitable here is the asymmetry: СВ cannot have a present because its nature is to describe the result, and the result of something not yet done can only live in the future. Your 'leeré' shares that logic: when you say it, you are already looking at fulfillment, not process. That is why the endings resemble the НСВ present (читаю / прочитаю): they occupy the same slot, but the prefix 'про-' forces them to be read as future. It is your 'leeré' with the aspect mark made visible.",
      },
      table: {
        caption: {
          es: "Conjugación del futuro СВ (perfectivo conjugado = futuro)",
          en: "Conjugation of the СВ future (conjugated perfective = future)",
        },
        headers: [
          { es: "pronombre", en: "pronoun" },
          { es: "прочитать (1.ª)", en: "прочитать (1st)" },
          { es: "позвонить (2.ª)", en: "позвонить (2nd)" },
        ],
        rows: [
          { label: { es: "я", en: "я" }, cells: ["прочитаю", "позвоню"] },
          { label: { es: "ты", en: "ты" }, cells: ["прочитаешь", "позвонишь"] },
          { label: { es: "он / она", en: "он / она" }, cells: ["прочитает", "позвонит"] },
          { label: { es: "мы", en: "мы" }, cells: ["прочитаем", "позвоним"] },
          { label: { es: "вы", en: "вы" }, cells: ["прочитаете", "позвоните"] },
          { label: { es: "они", en: "они" }, cells: ["прочитают", "позвонят"] },
        ],
      },
      examples: [
        { ru: "Я прочитаю книгу завтра.", es: "Mañana habré leído (terminaré de leer) el libro.", en: "Tomorrow I'll have read (finished) the book." },
        { ru: "Он напишет письмо вечером.", es: "Él escribirá la carta esta tarde.", en: "He'll write the letter this evening." },
        { ru: "Мы сделаем это вместе.", es: "Lo haremos juntos.", en: "We'll do it together." },
        { ru: "Я позвоню тебе после обеда.", es: "Te llamaré después de comer.", en: "I'll call you after lunch." },
        { ru: "Они скажут правду.", es: "Ellos dirán la verdad.", en: "They'll tell the truth." },
        { ru: "Я не забуду твои слова.", es: "No olvidaré tus palabras.", en: "I won't forget your words." },
      ],
      microCheck: [
        {
          prompt: { es: "Elige: «Yo habré leído» (я + прочитать, СВ).", en: "Pick: 'I will have read' (я + прочитать, СВ)." },
          ru: "Я ___ книгу завтра.",
          options: ["прочитаю", "читаю", "прочитал", "буду читать"],
          answer: "прочитаю",
          explanation: { es: "СВ «прочитать» conjugado: Я прочитаю (futuro СВ).", en: "СВ 'прочитать' conjugated: Я прочитаю (СВ future)." },
          trap: { es: "Trampa: «читаю» es presente НСВ; «прочитал» es pasado СВ; «буду читать» es futuro НСВ. СВ futuro → прочитаю.", en: "Trap: 'читаю' is НСВ present; 'прочитал' is СВ past; 'буду читать' is НСВ future. СВ future → прочитаю." },
        },
        {
          prompt: { es: "Elige: «Él escribirá» (он + написать, СВ, cambio -пиш-).", en: "Pick: 'He will write' (он + написать, СВ, change -пиш-)." },
          ru: "Он ___ письмо вечером.",
          options: ["напишет", "пишет", "написал", "будет писать"],
          answer: "напишет",
          explanation: { es: "СВ «написать»: он напишет (cambio consonántico -пиш-).", en: "СВ 'написать': он напишет (consonant change -пиш-)." },
          trap: { es: "Trampa: «пишет» es presente НСВ; «написал» es pasado СВ. СВ futuro → напишет.", en: "Trap: 'пишет' is НСВ present; 'написал' is СВ past. СВ future → напишет." },
        },
        {
          prompt: { es: "Elige: «Te llamaré» (я + позвонить, СВ 2.ª).", en: "Pick: 'I'll call you' (я + позвонить, СВ 2nd)." },
          ru: "Я ___ тебе после обеда.",
          options: ["позвоню", "звоню", "позвонил", "буду звонить"],
          answer: "позвоню",
          explanation: { es: "СВ «позвонить» (2.ª conj.): я позвоню.", en: "СВ 'позвонить' (2nd conj.): я позвоню." },
          trap: { es: "Trampa: «звоню» es presente НСВ; «буду звонить» es futuro НСВ (llamaré habitualmente). СВ → позвоню.", en: "Trap: 'звоню' is НСВ present; 'буду звонить' is НСВ future (I'll call habitually). СВ → позвоню." },
        },
        {
          prompt: { es: "¿Presente o futuro? «Они прочитают книгу» (СВ).", en: "Present or future? 'Они прочитают книгу' (СВ)." },
          ru: "Они прочитают книгу.",
          options: ["futuro", "presente", "pasado", "condicional"],
          answer: "futuro",
          explanation: { es: "«прочитают» es СВ (prefijo про-); el СВ no tiene presente → es futuro.", en: "'прочитают' is СВ (prefix про-); СВ has no present → it is future." },
          trap: { es: "Trampa: las desinencias se parecen al presente НСВ, pero el prefijo «про-» marca СВ, y el СВ no tiene presente.", en: "Trap: the endings resemble the НСВ present, but the prefix 'про-' marks СВ, and СВ has no present." },
        },
        {
          prompt: { es: "Negación СВ: «No llegaré a leerlo» (я + прочитать).", en: "СВ negation: 'I won't get to read it' (я + прочитать)." },
          ru: "Я ___ ___ эту книгу.",
          options: ["не прочитаю", "прочитаю не", "не буду читать", "нет прочитаю"],
          answer: "не прочитаю",
          explanation: { es: "«не» antes del verbo conjugado СВ: Я не прочитаю.", en: "'не' before the conjugated СВ verb: Я не прочитаю." },
          trap: { es: "Trampa: «не буду читать» es futuro НСВ (no estaré leyendo); el СВ niega con «не» + forma conjugada: не прочитаю.", en: "Trap: 'не буду читать' is НСВ future (I won't be reading); СВ negates with 'не' + conjugated form: не прочитаю." },
        },
        {
          prompt: { es: "TRAMPA: ¿«Я сделаю» es presente o futuro? (сделать, СВ).", en: "TRAP: is 'Я сделаю' present or future? (сделать, СВ)." },
          ru: "Я сделаю это.",
          options: ["futuro", "presente", "pasado", "infinitivo"],
          answer: "futuro",
          explanation: { es: "«сделаю» es СВ (prefijo с-); el СВ no tiene presente → «Я сделаю» es futuro.", en: "'сделаю' is СВ (prefix с-); СВ has no present → 'Я сделаю' is future." },
          trap: { es: "TRAMPA: el hispanohablante lee «сделаю» como presente por la desinencia -аю; pero el prefijo «с-» marca СВ, que carece de presente.", en: "TRAP: the Spanish speaker reads 'сделаю' as present by the -аю ending; but the prefix 'с-' marks СВ, which lacks a present." },
        },
      ],
      linkTheory: {
        kind: "conjugation",
        targetId: "verb-tenses",
        anchor: "future-sv",
        label: { es: "Futuro СВ simple (прочитаю) en Teoría", en: "СВ simple future (прочитаю) in Theory" },
      },
    },

    // ---- 1.3 Elección НСВ vs СВ en futuro (proceso vs resultado) ----
    {
      id: "l13-future-choice",
      ruleStructured: {
        lead: { es: "La elección entre los dos futuros sigue la MISMA lógica que en pasado (Урок 11): proceso / costumbre → НСВ (Я буду читать); resultado / acción única → СВ (Я прочитаю).", en: "The choice between the two futures follows the SAME logic as in the past (Lesson 11): process / habit → НСВ (Я буду читать); result / single action → СВ (Я прочитаю)." },
        points: [
          { tag: { es: "НСВ → proceso", en: "НСВ → process" }, text: { es: "«Я буду читать журнал весь вечер» (proceso prolongado); «Я буду звонить каждый день» (costumbre)", en: "'Я буду читать журнал весь вечер' (prolonged process); 'Я буду звонить каждый день' (habit)" } },
          { tag: { es: "СВ → resultado", en: "СВ → result" }, text: { es: "«Я прочитаю книгу завтра» (la terminaré); «Я позвоню тебе вечером» (una llamada concreta)", en: "'Я прочитаю книгу завтра' (I'll finish it); 'Я позвоню тебе вечером' (a single call)" } },
          { tag: { es: "pares", en: "pairs" }, text: { es: "читать↔прочитать, писать↔написать, делать↔сделать, звонить↔позвонить, смотреть↔посмотреть, говорить↔сказать", en: "читать↔прочитать, писать↔написать, делать↔сделать, звонить↔позвонить, смотреть↔посмотреть, говорить↔сказать" } },
          { tag: { es: "«что делать?»", en: "'что делать?'" }, text: { es: "Pregunta НСВ: «что делать завтра?» (¿qué vas a hacer?). Pregunta СВ: «что сделать?» (¿qué vas a lograr?).", en: "НСВ question: 'что делать завтра?' (what will you do?). СВ question: 'что сделать?' (what will you achieve?)." } },
          { tag: { es: "= Урок 11", en: "= Lesson 11" }, text: { es: "Es la MISMA distinción que en pasado (читал↔прочитал): proceso vs resultado, solo que trasladada al futuro.", en: "It is the SAME distinction as in the past (читал↔прочитал): process vs result, just shifted to the future." } },
          { tag: { es: "ambigüedad", en: "ambiguity" }, text: { es: "«Я буду читать / Я прочитаю» pueden traducirse igual («leeré»), pero el matiz ruso es nítido: proceso vs cumplimiento.", en: "'Я буду читать / Я прочитаю' can translate the same ('leeré'), but the Russian nuance is sharp: process vs fulfillment." } },
        ],
      },
      title: {
        es: "Elección НСВ vs СВ en futuro: proceso (буду читать) vs resultado (прочитаю)",
        en: "НСВ vs СВ choice in the future: process (буду читать) vs result (прочитаю)",
      },
      rule: {
        es: "Los dos futuros del ruso se eligen con la misma lógica que los dos pasados del Урок 11: el aspecto imperfectivo (НСВ) describe la acción como proceso, duración o costumbre; el perfectivo (СВ) la describe como resultado, punto o evento cumplido. Trasladado al futuro, esto da: «Я буду читать журнал весь вечер» (НСВ: estaré leyendo la revista toda la tarde, proceso prolongado) frente a «Я прочитаю эту статью за пять минут» (СВ: leeré y terminaré el artículo en cinco minutos, resultado). Igual con otros pares: «Я буду звонить тебе каждый день» (НСВ: te llamaré a diario, costumbre) frente a «Я позвоню тебе вечером» (СВ: haré una llamada concreta esta tarde); «Я буду писать доклад» (НСВ: estaré escribiendo el informe) frente a «Я напишу доклад завтра» (СВ: terminaré el informe mañana). La pregunta del título del урок, «Что ты будешь делать завтра?», usa НСВ («будешь делать») porque pregunta por el plan o la actividad, no por un resultado concreto; si se quisiera preguntar por logros concretos se usaría «Что ты сделаешь завтра?» (СВ). La trampa del hispanohablante es traducir ambos futuros por el mismo «leeré / llamaré / escribiré» y perder el matiz; el ruso obliga a decidir cada vez: ¿describo el proceso (буду) o el cumplimiento (forma simple del СВ)? La pista más útil son los adverbios: «весь вечер», «каждый день», «долго» empujan al НСВ (proceso); «завтра», «за пять минут», «обязательно» empujan al СВ (resultado/promesa).",
        en: "The two Russian futures are chosen with the same logic as the two pasts of Lesson 11: the imperfective aspect (НСВ) describes the action as process, duration or habit; the perfective (СВ) as result, point or fulfilled event. Moved to the future, this gives: 'Я буду читать журнал весь вечер' (НСВ: I'll be reading the magazine all evening, prolonged process) vs 'Я прочитаю эту статью за пять минут' (СВ: I'll read and finish the article in five minutes, result). The same with other pairs: 'Я буду звонить тебе каждый день' (НСВ: I'll call you daily, habit) vs 'Я позвоню тебе вечером' (СВ: I'll make a concrete call this evening); 'Я буду писать доклад' (НСВ: I'll be writing the report) vs 'Я напишу доклад завтра' (СВ: I'll finish the report tomorrow). The question in the lesson title, 'Что ты будешь делать завтра?', uses НСВ ('будешь делать') because it asks about the plan or activity, not a concrete result; if one wanted to ask about concrete achievements one would use 'Что ты сделаешь завтра?' (СВ). The Spanish speaker's trap is to translate both futures by the same 'leeré / llamaré / escribiré' and lose the nuance; Russian forces a decision each time: do I describe the process (буду) or the fulfillment (simple form of СВ)? The most useful clue is the adverbs: 'весь вечер', 'каждый день', 'долго' push to НСВ (process); 'завтра', 'за пять минут', 'обязательно' push to СВ (result/promise).",
      },
      why: {
        es: "El español ya te obliga a esta elección cada vez que hablas del futuro, y tú la haces sin pensarlo. Dices «voy a leer toda la tarde» (perífrasis, proceso, duración) y «leeré el libro esta noche» (sintético, más puntual, con meta de cumplimiento). Esos dos futuros españoles son exactamente los dos futuros rusos: «Я буду читать весь вечер» (НСВ, proceso) es tu «voy a leer toda la tarde»; «Я прочитаю книгу завтра» (СВ, resultado) es tu «leeré el libro mañana». La pregunta «¿proceso o cumplimiento?» es la misma que respondes al elegir entre «voy a + inf» y el sintético.\n\nLo inevitable: como el aspecto es propiedad del verbo ruso, no del tiempo, la distinción se traslada IGUAL al pasado y al futuro. Tu «leía / leí» del pasado (Урок 11) es el mismo corte que tu «voy a leer / leeré» del futuro. Por eso quien domina el aspecto del pasado ya sabe elegir el futuro: basta aplicar el mismo criterio. La trampa es traducir ambos por «leeré» y perder el matiz que el español sí conserva en «voy a leer vs leeré».",
        en: "Spanish already forces this choice every time you speak about the future, and you make it without thinking. You say 'voy a leer toda la tarde' (periphrasis, process, duration) and 'leeré el libro esta noche' (synthetic, more punctual, with a fulfillment goal). Those two Spanish futures are exactly the two Russian futures: 'Я буду читать весь вечер' (НСВ, process) is your 'voy a leer toda la tarde'; 'Я прочитаю книгу завтра' (СВ, result) is your 'leeré el libro mañana'. The question 'process or fulfillment?' is the same you answer when choosing between 'voy a + inf' and the synthetic.\n\nWhat is inevitable: since aspect is a property of the Russian verb, not of the tense, the distinction moves IDENTICALLY to the past and the future. Your past 'leía / leí' (Lesson 11) is the same cut as your future 'voy a leer / leeré'. That is why whoever masters past aspect already knows how to choose the future: just apply the same criterion. The trap is translating both by 'leeré' and losing the nuance that Spanish does preserve in 'voy a leer vs leeré'.",
      },
      table: {
        caption: {
          es: "НСВ futuro (proceso) vs СВ futuro (resultado): pares paralelos",
          en: "НСВ future (process) vs СВ future (result): parallel pairs",
        },
        headers: [
          { es: "par aspecto", en: "aspect pair" },
          { es: "НСВ: буду + inf", en: "НСВ: буду + inf" },
          { es: "СВ: conjugado", en: "СВ: conjugated" },
        ],
        rows: [
          { label: { es: "leer", en: "read" }, cells: ["Я буду читать (proceso)", "Я прочитаю (terminaré)"] },
          { label: { es: "escribir", en: "write" }, cells: ["Я буду писать", "Я напишу"] },
          { label: { es: "hacer", en: "do" }, cells: ["Я буду делать", "Я сделаю"] },
          { label: { es: "llamar", en: "call" }, cells: ["Я буду звонить (habitual)", "Я позвоню (una vez)"] },
          { label: { es: "ver", en: "watch" }, cells: ["Я буду смотреть", "Я посмотрю"] },
        ],
      },
      examples: [
        { ru: "Я буду читать журнал весь вечер. (НСВ — proceso)", es: "Estaré leyendo la revista toda la tarde.", en: "I'll be reading the magazine all evening." },
        { ru: "Я прочитаю эту книгу завтра. (СВ — resultado)", es: "Terminaré este libro mañana.", en: "I'll finish this book tomorrow." },
        { ru: "Я буду звонить тебе каждый день. (НСВ — costumbre)", es: "Te llamaré todos los días.", en: "I'll call you every day." },
        { ru: "Я позвоню тебе вечером. (СВ — una llamada)", es: "Te llamaré esta tarde (una vez).", en: "I'll call you this evening (once)." },
        { ru: "Что ты будешь делать завтра? (НСВ)", es: "¿Qué harás mañana?", en: "What will you do tomorrow?" },
        { ru: "Что ты сделаешь завтра? (СВ)", es: "¿Qué lograrás mañana?", en: "What will you accomplish tomorrow?" },
      ],
      microCheck: [
        {
          prompt: { es: "Elige el aspecto: «Estaré leyendo toda la tarde» (proceso).", en: "Pick the aspect: 'I'll be reading all evening' (process)." },
          ru: "Я ___ журнал весь вечер.",
          options: ["буду читать", "прочитаю", "читал", "прочитаю"],
          answer: "буду читать",
          explanation: { es: "«весь вечер» (proceso prolongado) → НСВ: буду читать.", en: "'весь вечер' (prolonged process) → НСВ: буду читать." },
          trap: { es: "Trampa: «прочитаю» (СВ) sería «terminaré de leer»; el proceso continuo pide НСВ: буду читать.", en: "Trap: 'прочитаю' (СВ) would be 'I'll finish reading'; continuous process asks for НСВ: буду читать." },
        },
        {
          prompt: { es: "Elige el aspecto: «Terminaré el libro mañana» (resultado).", en: "Pick the aspect: 'I'll finish the book tomorrow' (result)." },
          ru: "Я ___ книгу завтра.",
          options: ["прочитаю", "буду читать", "читаю", "прочитал"],
          answer: "прочитаю",
          explanation: { es: "«завтра» + resultado (terminar) → СВ: прочитаю.", en: "'завтра' + result (finish) → СВ: прочитаю." },
          trap: { es: "Trampa: «буду читать» (НСВ) sería «estaré leyendo»; el cumplimiento pide СВ: прочитаю.", en: "Trap: 'буду читать' (НСВ) would be 'I'll be reading'; fulfillment asks for СВ: прочитаю." },
        },
        {
          prompt: { es: "Elige el aspecto: «Te llamaré todos los días» (costumbre).", en: "Pick the aspect: 'I'll call you every day' (habit)." },
          ru: "Я ___ тебе каждый день.",
          options: ["буду звонить", "позвоню", "звоню", "позвонил"],
          answer: "буду звонить",
          explanation: { es: "«каждый день» (costumbre) → НСВ: буду звонить.", en: "'каждый день' (habit) → НСВ: буду звонить." },
          trap: { es: "Trampa: «позвоню» (СВ) sería una sola llamada; la costumbre pide НСВ: буду звонить.", en: "Trap: 'позвоню' (СВ) would be a single call; habit asks for НСВ: буду звонить." },
        },
        {
          prompt: { es: "Elige el aspecto: «Haré una llamada esta tarde» (acción única).", en: "Pick the aspect: 'I'll make a call this evening' (single action)." },
          ru: "Я ___ тебе вечером.",
          options: ["позвоню", "буду звонить", "звоню", "позвонил"],
          answer: "позвоню",
          explanation: { es: "«вечером» + acción única → СВ: позвоню.", en: "'вечером' + single action → СВ: позвоню." },
          trap: { es: "Trampa: «буду звонить» (НСВ) sería «estaré llamando»; una llamada concreta pide СВ: позвоню.", en: "Trap: 'буду звонить' (НСВ) would be 'I'll be calling'; a concrete call asks for СВ: позвоню." },
        },
        {
          prompt: { es: "¿НСВ o СВ? «Что ты ___ делать завтра?» (pregunta por el plan).", en: "НСВ or СВ? 'Что ты ___ делать завтра?' (asks about the plan)." },
          ru: "Что ты ___ делать завтра?",
          options: ["будешь", "сделаешь", "делал", "сделаешь"],
          answer: "будешь",
          explanation: { es: "La pregunta por el plan/proceso → НСВ: будешь делать.", en: "The question about the plan/process → НСВ: будешь делать." },
          trap: { es: "Trampa: «сделаешь» (СВ) preguntaría por logros concretos; la pregunta abierta por el plan pide НСВ: будешь.", en: "Trap: 'сделаешь' (СВ) would ask about concrete achievements; the open question about the plan asks for НСВ: будешь." },
        },
        {
          prompt: { es: "TRAMPA: mismo español «leeré», dos rusos. ¿Cuál es СВ?", en: "TRAP: same Spanish 'leeré', two Russian forms. Which is СВ?" },
          ru: "«Я буду читать» vs «Я прочитаю»",
          options: ["прочитаю", "буду читать", "ambos СВ", "ninguno"],
          answer: "прочитаю",
          explanation: { es: "«прочитаю» es СВ (prefijo про-, resultado); «буду читать» es НСВ (proceso).", en: "'прочитаю' is СВ (prefix про-, result); 'буду читать' is НСВ (process)." },
          trap: { es: "TRAMPA: ambos se traducen «leeré», pero el prefijo «про-» marca el СВ (cumplimiento); «буду» marca el НСВ (proceso).", en: "TRAP: both translate 'leeré', but the prefix 'про-' marks СВ (fulfillment); 'буду' marks НСВ (process)." },
        },
      ],
      linkTheory: {
        kind: "aspect",
        targetId: "aspect",
        anchor: "future-choice",
        label: { es: "Aspecto en el futuro (НСВ↔СВ) en Teoría", en: "Aspect in the future (НСВ↔СВ) in Theory" },
      },
    },

    // ---- 1.4 Edad «Мне 20 лет»: dativo + numeral + год/года/лет ----
    {
      id: "l13-age",
      ruleStructured: {
        lead: { es: "La edad se construye con el DATIVO de la persona (я→мне, ты→тебе, он→ему, она→ей, вы→вам) + numeral + год/года/лет (1→год, 2-4→года, 5+→лет, suppletivo). «Мне 20 лет», «Сколько вам лет?».", en: "Age is built with the DATIVE of the person (я→мне, ты→тебе, он→ему, она→ей, вы→вам) + numeral + год/года/лет (1→год, 2-4→года, 5+→лет, suppletive). 'Мне 20 лет', 'Сколько вам лет?'." },
        points: [
          { tag: { es: "dativo", en: "dative" }, text: { es: "я→мне, ты→тебе, он→ему, она→ей, оно→ему, мы→нам, вы→вам, они→им. La persona que tiene la edad va en dativo.", en: "я→мне, ты→тебе, он→ему, она→ей, оно→ему, мы→нам, вы→вам, они→им. The person whose age it is goes in the dative." } },
          { tag: { es: "1 → год", en: "1 → год" }, text: { es: "Tras 1 (y 21, 31...): nominativo singular год: «Мне 21 год», «Ему 1 год»", en: "After 1 (and 21, 31...): nominative singular год: 'Мне 21 год', 'Ему 1 год'" } },
          { tag: { es: "2-4 → года", en: "2-4 → года" }, text: { es: "Tras 2, 3, 4 (y 22-24, 32-34...): genitivo singular года: «Мне 22 года», «Ей 3 года»", en: "After 2, 3, 4 (and 22-24, 32-34...): genitive singular года: 'Мне 22 года', 'Ей 3 года'" } },
          { tag: { es: "5+ → лет", en: "5+ → лет" }, text: { es: "Tras 5-20, 25-30, 35-40...: genitivo plural лет (suppletivo, de год): «Мне 20 лет», «Ему 25 лет»", en: "After 5-20, 25-30, 35-40...: genitive plural лет (suppletive, from год): 'Мне 20 лет', 'Ему 25 лет'" } },
          { tag: { es: "pregunta", en: "question" }, text: { es: "«Сколько вам лет?» (formal, вы→вам) / «Сколько тебе лет?» (informal, ты→тебе).", en: "'Сколько вам лет?' (formal, вы→вам) / 'Сколько тебе лет?' (informal, ты→тебе)." } },
          { tag: { es: "= Урок 8/12", en: "= Lesson 8/12" }, text: { es: "Misma regla 1/2-4/5+ que год/года/лет (Урок 8) y час/часа/часов (Урок 11). El dativo es la novedad del Урок 13.", en: "Same 1/2-4/5+ rule as год/года/лет (Lesson 8) and час/часа/часов (Lesson 11). The dative is the novelty of Lesson 13." } },
        ],
      },
      title: {
        es: "Edad: «Мне 20 лет» — dativo + numeral + год/года/лет",
        en: "Age: 'Мне 20 лет' — dative + numeral + год/года/лет",
      },
      rule: {
        es: "La edad en ruso se expresa con una construcción de tres piezas: el DATIVO de la persona que tiene la edad + el numeral + la palabra «год» (año) declinada según el numeral. El dativo de los pronombres personales es: я→мне, ты→тебе, он→ему, она→ей, оно→ему, мы→нам, вы→вам, они→им; el dativo de los nombres se forma con -у/-ю (m: брат→брату, друг→другу) o -е (f: Анна→Анне, мама→маме, salvo -ия→-ии, -ь→-и). Así, «Мне 20 лет» = a mí 20 años, «Ему 25 лет» = a él 25 años, «Моему брату 18 лет» = a mi hermano 18 años, «Анне 30 лет» = a Ana 30 años. La palabra «год» sigue la misma regla de numerales que ya se vio en el Урок 8 (год/года/лет) y en el Урок 11 (час/часа/часов): tras 1 (y 21, 31, 41...) va en nominativo singular «год» («Мне 21 год»); tras 2, 3, 4 (y 22-24, 32-34...) va en genitivo singular «года» («Мне 22 года», «Ей 3 года»); tras 5 y todos los mayores, incluidos 12-19, va en genitivo plural «лет» («Мне 20 лет», «Ему 25 лет», «Мне 18 лет»). La forma «лет» es suppletiva: viene de una raíz distinta que «год» (como «лето» = verano, históricamente «años»), igual que en español «año» frente al antiguo «veranos». La pregunta de edad es «Сколько вам лет?» (formal, вы→вам) o «Сколько тебе лет?» (informal, ты→тебе). La trampa habitual es olvidar el dativo y decir «Я 20 лет» (calco del español «tengo 20 años» con «yo»): en ruso la persona no es el sujeto, sino un complemento en dativo, así que se dice «Мне 20 лет» (a mí 20 años), sin verbo. Otra trampa es la forma del numeral compuesto: «Мне 22 года» (no «22 лет», porque 22 acaba en 2 → года), pero «Мне 25 лет» (5+ → лет).",
        en: "Age in Russian is expressed with a three-piece construction: the DATIVE of the person whose age it is + the numeral + the word 'год' (year) declined by the numeral. The dative of personal pronouns is: я→мне, ты→тебе, он→ему, она→ей, оно→ему, мы→нам, вы→вам, они→им; the dative of nouns is formed with -у/-ю (m: брат→брату, друг→другу) or -е (f: Анна→Анне, мама→маме, except -ия→-ии, -ь→-и). Thus, 'Мне 20 лет' = to me 20 years, 'Ему 25 лет' = to him 25 years, 'Моему брату 18 лет' = to my brother 18 years, 'Анне 30 лет' = to Anna 30 years. The word 'год' follows the same numeral rule already seen in Lesson 8 (год/года/лет) and in Lesson 11 (час/часа/часов): after 1 (and 21, 31, 41...) it goes in the nominative singular 'год' ('Мне 21 год'); after 2, 3, 4 (and 22-24, 32-34...) it goes in the genitive singular 'года' ('Мне 22 года', 'Ей 3 года'); after 5 and all larger numbers, including 12-19, it goes in the genitive plural 'лет' ('Мне 20 лет', 'Ему 25 лет', 'Мне 18 лет'). The form 'лет' is suppletive: it comes from a different root than 'год' (like 'лето' = summer, historically 'years'), just as in Spanish 'año' vs the old 'veranos'. The age question is 'Сколько вам лет?' (formal, вы→вам) or 'Сколько тебе лет?' (informal, ты→тебе). The usual trap is to forget the dative and say 'Я 20 лет' (calque of Spanish 'tengo 20 años' with 'yo'): in Russian the person is not the subject, but a dative complement, so one says 'Мне 20 лет' (to me 20 years), with no verb. Another trap is the form of the compound numeral: 'Мне 22 года' (not '22 лет', because 22 ends in 2 → года), but 'Мне 25 лет' (5+ → лет).",
      },
      why: {
        es: "El español ya construye la experiencia con la persona en dativo, no como sujeto, y tú lo haces cada día. Dices «me duele la cabeza», «me gusta el libro», «me hace falta tiempo»: en los tres, la persona aparece como «me», y el sujeto real es la cosa. Pues «Мне 20 лет» es la misma arquitectura: tú apareces en dativo («мне» = «me»), y el sujeto implícito son los años. La pieza que el español ata con «me + verbo» (me duele, me gusta), el ruso la ata con «мне + есть/нет» sin verbo, porque el verbo «ser» desaparece en presente. Tu «tengo 20 años» es histórico: el latín decía «a mí hay 20 años», y el español lo compactó en «tener».\n\nLo inevitable del ruso: como conserva el dativo del experimentador, todas las construcciones de experiencia van por ahí — «мне нравится» (me gusta), «мне холодно» (tengo frío), «мне 20 лет» (tengo 20 años). Una pieza, tres usos que el español reparte entre tres verbos (gustar, tener, ser). Y la regla del numeral год/года/лет es la del Урок 8 y del Урок 12: una sola regla rige la edad, la hora y cualquier conteo.",
        en: "Spanish already builds experience with the person in the dative, not as subject, and you do it every day. You say 'me duele la cabeza', 'me gusta el libro', 'me hace falta tiempo': in all three, the person appears as 'me', and the real subject is the thing. Well, 'Мне 20 лет' is the same architecture: you appear in the dative ('мне' = 'me'), and the implicit subject is the years. The piece Spanish ties with 'me + verb' (me duele, me gusta), Russian ties with 'мне + есть/нет' without a verb, because the verb 'to be' drops in the present. Your 'tengo 20 años' is historical: Latin said 'to me there are 20 years', and Spanish compacted it into 'tener'.\n\nWhat is inevitable in Russian: since it keeps the experiencer dative, all experience constructions go through it — 'мне нравится' (me gusta), 'мне холодно' (tengo frío), 'мне 20 лет' (tengo 20 años). One piece, three uses that Spanish spreads across three verbs (gustar, tener, ser). And the numeral rule год/года/лет is the one from Lesson 8 and Lesson 12: a single rule governs age, the clock and any count.",
      },
      table: {
        caption: {
          es: "Edad: dativo de la persona + numeral + год/года/лет",
          en: "Age: dative of the person + numeral + год/года/лет",
        },
        headers: [
          { es: "persona (dativo)", en: "person (dative)" },
          { es: "1 → год", en: "1 → год" },
          { es: "2-4 → года", en: "2-4 → года" },
          { es: "5+ → лет", en: "5+ → лет" },
        ],
        rows: [
          { label: { es: "я → мне", en: "я → мне" }, cells: ["Мне 21 год", "Мне 22 года", "Мне 20 лет"] },
          { label: { es: "ты → тебе", en: "ты → тебе" }, cells: ["Тебе 21 год", "Тебе 23 года", "Тебе 18 лет"] },
          { label: { es: "он → ему", en: "он → ему" }, cells: ["Ему 31 год", "Ему 32 года", "Ему 25 лет"] },
          { label: { es: "она → ей", en: "она → ей" }, cells: ["Ей 21 год", "Ей 24 года", "Ей 30 лет"] },
          { label: { es: "вы → вам", en: "вы → вам" }, cells: ["Вам 41 год", "Вам 43 года", "Вам 45 лет"] },
          { label: { es: "имя → -у/-е", en: "name → -у/-е" }, cells: ["Брату 21 год", "Анне 22 года", "Моему брату 18 лет"] },
        ],
      },
      examples: [
        { ru: "Мне 20 лет.", es: "Tengo 20 años.", en: "I'm 20 years old." },
        { ru: "Сколько вам лет? — Мне 25 лет.", es: "¿Cuántos años tiene? — Tengo 25.", en: "How old are you? — I'm 25." },
        { ru: "Ему 22 года.", es: "Él tiene 22 años.", en: "He's 22." },
        { ru: "Моему брату 18 лет.", es: "Mi hermano tiene 18 años.", en: "My brother is 18." },
        { ru: "Сколько тебе лет?", es: "¿Cuántos años tienes? (informal)", en: "How old are you? (informal)" },
        { ru: "Анне 30 лет.", es: "Ana tiene 30 años.", en: "Anna is 30." },
      ],
      microCheck: [
        {
          prompt: { es: "Elige el dativo: «Tengo 20 años» (я).", en: "Pick the dative: 'I'm 20' (я)." },
          ru: "___ 20 лет.",
          options: ["Мне", "Я", "Меня", "Мной"],
          answer: "Мне",
          explanation: { es: "я→мне (dativo): Мне 20 лет.", en: "я→мне (dative): Мне 20 лет." },
          trap: { es: "Trampa: «Я 20 лет» es calco del español; la persona va en dativo: Мне.", en: "Trap: 'Я 20 лет' is a calque of Spanish; the person goes in the dative: Мне." },
        },
        {
          prompt: { es: "Elige la forma de «год»: «Tengo 21 años» (1).", en: "Pick the form of 'год': 'I'm 21' (1)." },
          ru: "Мне 21 ___.",
          options: ["год", "года", "лет", "годы"],
          answer: "год",
          explanation: { es: "Tras 1 → nom.sg. год: Мне 21 год.", en: "After 1 → nom.sg. год: Мне 21 год." },
          trap: { es: "Trampa: «года» (gen.sg) es para 2-4; «лет» (gen.pl) para 5+. Con 1 → год.", en: "Trap: 'года' (gen.sg) is for 2-4; 'лет' (gen.pl) for 5+. With 1 → год." },
        },
        {
          prompt: { es: "Elige la forma: «Tengo 22 años» (2-4).", en: "Pick the form: 'I'm 22' (2-4)." },
          ru: "Мне 22 ___.",
          options: ["года", "год", "лет", "годы"],
          answer: "года",
          explanation: { es: "Tras 2 (22 acaba en 2) → gen.sg. года: Мне 22 года.", en: "After 2 (22 ends in 2) → gen.sg. года: Мне 22 года." },
          trap: { es: "Trampa: «22» acaba en 2 → года (no «лет»); «лет» sería para 5+ como 25.", en: "Trap: '22' ends in 2 → года (not 'лет'); 'лет' would be for 5+ like 25." },
        },
        {
          prompt: { es: "Elige la forma: «Tengo 25 años» (5+).", en: "Pick the form: 'I'm 25' (5+)." },
          ru: "Мне 25 ___.",
          options: ["лет", "год", "года", "годы"],
          answer: "лет",
          explanation: { es: "Tras 5+ → gen.pl. лет (suppletivo): Мне 25 лет.", en: "After 5+ → gen.pl. лет (suppletive): Мне 25 лет." },
          trap: { es: "Trampa: «25» acaba en 5 → лет; «года» sería para 23, 24.", en: "Trap: '25' ends in 5 → лет; 'года' would be for 23, 24." },
        },
        {
          prompt: { es: "Elige el dativo: «Él tiene 25 años» (он).", en: "Pick the dative: 'He is 25' (он)." },
          ru: "___ 25 лет.",
          options: ["Ему", "Он", "Его", "Им"],
          answer: "Ему",
          explanation: { es: "он→ему (dativo): Ему 25 лет.", en: "он→ему (dative): Ему 25 лет." },
          trap: { es: "Trampa: «Он 25 лет» es calco; el dativo de он es ему.", en: "Trap: 'Он 25 лет' is a calque; the dative of он is ему." },
        },
        {
          prompt: { es: "TRAMPA: «Mi hermano tiene 18 años» (брат → dativo).", en: "TRAP: 'My brother is 18' (брат → dative)." },
          ru: "Моему ___ 18 лет.",
          options: ["брату", "брат", "брата", "братом"],
          answer: "брату",
          explanation: { es: "брат (m cons.) → dativo брату (+ -у): Моему брату 18 лет.", en: "брат (m cons.) → dative брату (+ -у): Моему брату 18 лет." },
          trap: { es: "TRAMPA: «Моему брат 18 лет» es incorrecto; el nombre va en dativo: брату. Igual que «Анне» (Анна→Анне).", en: "TRAP: 'Моему брат 18 лет' is wrong; the noun goes in the dative: брату. Same as 'Анне' (Анна→Анне)." },
        },
      ],
      linkTheory: {
        kind: "case",
        targetId: "dative",
        anchor: "age",
        label: { es: "Caso dativo + edad «Мне 20 лет» en Teoría", en: "Dative case + age 'Мне 20 лет' in Theory" },
      },
    },

    // ---- 1.5 Futuro en contexto: «Что вы будете делать завтра?» ----
    {
      id: "l13-future-usage",
      ruleStructured: {
        lead: { es: "El futuro se ancla con adverbios y expresiones de tiempo (завтра, сегодня вечером, скоро, потом, через день, на следующей неделе) y se niega con «не буду + inf» (НСВ) o «не + СВ» (СВ). La pregunta-título «Что вы будете делать завтра?» usa НСВ.", en: "The future is anchored with adverbs and time expressions (завтра, сегодня вечером, скоро, потом, через день, на следующей неделе) and is negated with 'не буду + inf' (НСВ) or 'не + СВ' (СВ). The title question 'Что вы будете делать завтра?' uses НСВ." },
        points: [
          { tag: { es: "завтра", en: "завтра" }, text: { es: "mañana: «Завтра я буду работать», «Завтра я прочитаю книгу»", en: "tomorrow: 'Завтра я буду работать', 'Завтра я прочитаю книгу'" } },
          { tag: { es: "вечером", en: "вечером" }, text: { es: "por la tarde: «Сегодня вечером я позвоню тебе» (instrumental de tiempo, Урок 10)", en: "in the evening: 'Сегодня вечером я позвоню тебе' (instrumental of time, Lesson 10)" } },
          { tag: { es: "скоро", en: "скоро" }, text: { es: "pronto: «Скоро я буду говорить по-русски»", en: "soon: 'Скоро я буду говорить по-русски'" } },
          { tag: { es: "потом", en: "потом" }, text: { es: "luego, después: «Сначала я буду читать, потом я напишу письмо» (НСВ + СВ en secuencia)", en: "then, after: 'Сначала я буду читать, потом я напишу письмо' (НСВ + СВ in sequence)" } },
          { tag: { es: "negación", en: "negation" }, text: { es: "НСВ: «Я не буду опаздывать» (no + буду + inf). СВ: «Я не забуду» (не + СВ conjugado).", en: "НСВ: 'Я не буду опаздывать' (не + буду + inf). СВ: 'Я не забуду' (не + conjugated СВ)." } },
          { tag: { es: "pregunta", en: "question" }, text: { es: "«Что ты будешь делать завтра / в субботу / вечером?» (НСВ — plan). «Куда ты пойдёшь?» (СВ de идти).", en: "'Что ты будешь делать завтра / в субботу / вечером?' (НСВ — plan). 'Куда ты пойдёшь?' (СВ of идти)." } },
        ],
      },
      title: {
        es: "Futuro en contexto: «Что вы будете делать завтра?» + adverbios + negación",
        en: "Future in context: 'Что вы будете делать завтра?' + adverbs + negation",
      },
      rule: {
        es: "El futuro raramente aparece aislado: se ancla con adverbios y expresiones de tiempo que indican cuándo ocurrirá la acción. Los más frecuentes del Урок 13 son: «завтра» (mañana), «сегодня вечером» (esta tarde), «послезавтра» (pasado mañana), «скоро» (pronto), «потом» (luego), «через день / через неделю» (dentro de un día / de una semana), «на следующей неделе» (la semana que viene), «в субботу / в воскресенье» (el sábado / el domingo, Урок 8). Estos adverbios van normalmente al inicio o tras el sujeto: «Завтра я буду работать», «Сегодня вечером я позвоню тебе», «Скоро мы будем жить в Москве». Una secuencia típica combina НСВ y СВ: «Сначала я буду читать журнал, потом я напишу письмо» (primero estaré leyendo la revista, luego escribiré y terminaré la carta): el НСВ «буду читать» describe el proceso inicial, el СВ «напишу» el resultado siguiente. La negación futura tiene dos formas según el aspecto: con НСВ, «не» va antes de «буду» y el infinitivo queda después: «Я не буду опаздывать» (no llegaré tarde / no voy a llegar tarde); con СВ, «не» va antes del verbo conjugado: «Я не забуду твои слова» (no olvidaré tus palabras), «Я не прочитаю эту книгу» (no llegaré a leerla). La pregunta del título del урок, «Что вы будете делать завтра?», usa el НСВ «будете делать» porque pregunta por el plan o la actividad del día siguiente, no por un resultado concreto; la respuesta puede mezclar ambos aspectos según lo que se planee: «Завтра утром я буду работать, а вечером я посмотрю фильм» (mañana por la mañana estaré trabajando, y por la tarde veré una película).",
        en: "The future rarely appears in isolation: it is anchored with adverbs and time expressions that indicate when the action will occur. The most frequent of Lesson 13 are: 'завтра' (tomorrow), 'сегодня вечером' (this evening), 'послезавтра' (the day after tomorrow), 'скоро' (soon), 'потом' (then), 'через день / через неделю' (in a day / a week), 'на следующей неделе' (next week), 'в субботу / в воскресенье' (on Saturday / Sunday, Lesson 8). These adverbs normally go at the beginning or after the subject: 'Завтра я буду работать', 'Сегодня вечером я позвоню тебе', 'Скоро мы будем жить в Москве'. A typical sequence combines НСВ and СВ: 'Сначала я буду читать журнал, потом я напишу письмо' (first I'll be reading the magazine, then I'll write and finish the letter): the НСВ 'буду читать' describes the initial process, the СВ 'напишу' the following result. Future negation has two forms by aspect: with НСВ, 'не' goes before 'буду' and the infinitive stays after: 'Я не буду опаздывать' (I won't be late / I'm not going to be late); with СВ, 'не' goes before the conjugated verb: 'Я не забуду твои слова' (I won't forget your words), 'Я не прочитаю эту книгу' (I won't get to read it). The question in the lesson title, 'Что вы будете делать завтра?', uses the НСВ 'будете делать' because it asks about the plan or activity of the next day, not a concrete result; the answer can mix both aspects according to what is planned: 'Завтра утром я буду работать, а вечером я посмотрю фильм' (tomorrow morning I'll be working, and in the evening I'll watch a film).",
      },
      why: {
        es: "El español ancla el futuro con los mismos adverbios que el ruso y niega con los mismos dos patrones — solo que repartidos entre tus dos futuros. Tú dices «mañana voy a trabajar», «esta tarde leeré», «pronto voy a hablar ruso»: esos marcadores (mañana, esta tarde, pronto) son exactamente завтра, сегодня вечером, скоро. Y en la negación, el español ya tiene los dos patrones rusos: «no voy a leer» (no + perífrasis, proceso) es tu «Я не буду читать» (НСВ); «no leeré» (no + sintético, cumplimiento) es tu «Я не прочитаю» (СВ). Mismo corte, mismas dos piezas.\n\nLo inevitable de la secuencia «primero estaré leyendo, luego terminaré de escribir»: en español la construyes con «primero voy a leer, luego escribiré» — НСВ (perífrasis) para lo que se desarrolla, СВ (sintético) para lo que se cierra. El ruso solo te obliga a ser consecuente con la elección que el español permite pero no exige. Por eso fijar estos patrones cierra el cuadro: presente НСВ, pasado ambos aspectos, futuro ambos aspectos — tres tiempos × dos aspectos, y tu español ya los recorre todos.",
        en: "Spanish anchors the future with the same adverbs as Russian and negates with the same two patterns — only spread across your two futures. You say 'mañana voy a trabajar', 'esta tarde leeré', 'pronto voy a hablar ruso': those markers (tomorrow, this evening, soon) are exactly завтра, сегодня вечером, скоро. And in negation, Spanish already has the two Russian patterns: 'no voy a leer' (no + periphrasis, process) is your 'Я не буду читать' (НСВ); 'no leeré' (no + synthetic, fulfillment) is your 'Я не прочитаю' (СВ). Same cut, same two pieces.\n\nWhat is inevitable about the sequence 'first I'll be reading, then I'll finish writing': in Spanish you build it with 'primero voy a leer, luego escribiré' — НСВ (periphrasis) for what unfolds, СВ (synthetic) for what closes. Russian only forces you to be consistent with the choice that Spanish allows but does not require. That is why fixing these patterns closes the table: НСВ present, both aspects past, both aspects future — three tenses × two aspects, and your Spanish already walks them all.",
      },
      table: {
        caption: {
          es: "Adverbios de futuro + patrones de negación (НСВ / СВ)",
          en: "Future adverbs + negation patterns (НСВ / СВ)",
        },
        headers: [
          { es: "adverbio / patrón", en: "adverb / pattern" },
          { es: "НСВ (буду + inf)", en: "НСВ (буду + inf)" },
          { es: "СВ (conjugado)", en: "СВ (conjugated)" },
        ],
        rows: [
          { label: { es: "завтра", en: "завтра" }, cells: ["Завтра я буду работать", "Завтра я прочитаю книгу"] },
          { label: { es: "вечером", en: "вечером" }, cells: ["Я буду читать вечером", "Я позвоню тебе вечером"] },
          { label: { es: "скоро", en: "скоро" }, cells: ["Скоро я буду говорить по-русски", "Скоро я выучу слова"] },
          { label: { es: "afirmativo", en: "affirmative" }, cells: ["Я буду читать", "Я прочитаю"] },
          { label: { es: "negación", en: "negation" }, cells: ["Я НЕ буду читать", "Я НЕ прочитаю"] },
          { label: { es: "pregunta", en: "question" }, cells: ["Что ты будешь делать?", "Что ты сделаешь?"] },
        ],
      },
      examples: [
        { ru: "Завтра я буду работать.", es: "Mañana trabajaré.", en: "Tomorrow I'll work." },
        { ru: "Что вы будете делать в субботу?", es: "¿Qué harán el sábado?", en: "What will you do on Saturday?" },
        { ru: "Сегодня вечером я позвоню тебе.", es: "Esta tarde te llamaré.", en: "This evening I'll call you." },
        { ru: "Сначала я буду читать, потом я напишу письмо.", es: "Primero leeré, luego escribiré una carta.", en: "First I'll read, then I'll write a letter." },
        { ru: "Я не буду опаздывать.", es: "No llegaré tarde.", en: "I won't be late." },
        { ru: "Я не забуду твои слова.", es: "No olvidaré tus palabras.", en: "I won't forget your words." },
      ],
      microCheck: [
        {
          prompt: { es: "Elige: «Mañana trabajaré» (завтра + я + работать, НСВ).", en: "Pick: 'Tomorrow I'll work' (завтра + я + работать, НСВ)." },
          ru: "Завтра я ___ работать.",
          options: ["буду", "будешь", "будет", "будут"],
          answer: "буду",
          explanation: { es: "я → буду: Завтра я буду работать.", en: "я → буду: Завтра я буду работать." },
          trap: { es: "Trampa: «будешь» es tú; con я → буду.", en: "Trap: 'будешь' is ты; with я → буду." },
        },
        {
          prompt: { es: "Elige: «Esta tarde te llamaré» (вечером + СВ позвонить).", en: "Pick: 'This evening I'll call you' (вечером + СВ позвонить)." },
          ru: "Сегодня вечером я ___ тебе.",
          options: ["позвоню", "звоню", "позвонил", "буду звонить"],
          answer: "позвоню",
          explanation: { es: "СВ «позвонить» conjugado: я позвоню (acción única esta tarde).", en: "СВ 'позвонить' conjugated: я позвоню (single action this evening)." },
          trap: { es: "Trampa: «буду звонить» (НСВ) sería «estaré llamando»; una llamada concreta pide СВ: позвоню.", en: "Trap: 'буду звонить' (НСВ) would be 'I'll be calling'; a concrete call asks for СВ: позвоню." },
        },
        {
          prompt: { es: "Negación НСВ: «No llegaré tarde» (я + опаздывать).", en: "НСВ negation: 'I won't be late' (я + опаздывать)." },
          ru: "Я ___ ___ опаздывать.",
          options: ["не буду", "буду не", "не был", "нет буду"],
          answer: "не буду",
          explanation: { es: "НСВ negado: не + буду + inf: Я не буду опаздывать.", en: "Negated НСВ: не + буду + inf: Я не буду опаздывать." },
          trap: { es: "Trampa: «не» va antes de «буду», no del infinitivo: не буду опаздывать.", en: "Trap: 'не' goes before 'буду', not the infinitive: не буду опаздывать." },
        },
        {
          prompt: { es: "Negación СВ: «No olvidaré» (я + забыть, СВ).", en: "СВ negation: 'I won't forget' (я + забыть, СВ)." },
          ru: "Я ___ забуду твои слова.",
          options: ["не", "не буду", "нет", "не был"],
          answer: "не",
          explanation: { es: "СВ negado: не + verbo conjugado: Я не забуду.", en: "Negated СВ: не + conjugated verb: Я не забуду." },
          trap: { es: "Trampa: «не буду забуду» es incorrecto; con СВ basta «не» + forma conjugada: не забуду.", en: "Trap: 'не буду забуду' is wrong; with СВ 'не' + conjugated form suffices: не забуду." },
        },
        {
          prompt: { es: "Secuencia: «Primero leeré (proceso), luego escribiré (resultado)».", en: "Sequence: 'First I'll read (process), then I'll write (result)'." },
          ru: "Сначала я ___ журнал, потом я ___ письмо.",
          options: ["буду читать ... напишу", "прочитаю ... буду писать", "читаю ... пишу", "прочитал ... написал"],
          answer: "буду читать ... напишу",
          explanation: { es: "Proceso → НСВ (буду читать); resultado → СВ (напишу).", en: "Process → НСВ (буду читать); result → СВ (напишу)." },
          trap: { es: "Trampa: «прочитаю ... буду писать» invierte los aspectos (resultado primero, proceso después).", en: "Trap: 'прочитаю ... буду писать' reverses the aspects (result first, process after)." },
        },
        {
          prompt: { es: "TRAMPA: «¿Qué harás el sábado?» (в субботу + НСВ).", en: "TRAP: 'What will you do on Saturday?' (в субботу + НСВ)." },
          ru: "Что вы ___ делать в субботу?",
          options: ["будете", "сделаете", "делали", "сделаете"],
          answer: "будете",
          explanation: { es: "Pregunta por el plan/proceso → НСВ: будете делать.", en: "Question about the plan/process → НСВ: будете делать." },
          trap: { es: "TRAMPA: «сделаете» (СВ) preguntaría por logros concretos; la pregunta abierta por el plan pide НСВ: будете.", en: "TRAP: 'сделаете' (СВ) would ask about concrete achievements; the open question about the plan asks for НСВ: будете." },
        },
      ],
      linkTheory: {
        kind: "conjugation",
        targetId: "verb-tenses",
        anchor: "future-context",
        label: { es: "Futuro + adverbios + negación en Teoría", en: "Future + adverbs + negation in Theory" },
      },
    },
  ],

  // ---------- 2. FÓRMULAS (речевые образцы) ----------
  formulas: [
    /* __L13_FORMULAS_PART2__ */
    {
      id: "l13-f-nsv",
      title: {
        es: "Leeré (proceso). — Я буду читать.",
        en: "I'll read (process). — Я буду читать.",
      },
      patternRu: "{быть conj.: буду / будешь / будет / будем / будете / будут} + {infinitivo: читать, работать, жить}.",
      pattern: {
        es: "быть conjugado en futuro (буду/будешь/будет/будем/будете/будут) + infinitivo sin cambiar. Expresa proceso, plan o actividad prolongada en el futuro («estaré leyendo», «voy a leer»). Negación: не + буду + inf.",
        en: "быть conjugated in the future (буду/будешь/будет/будем/будете/будут) + infinitive unchanged. Expresses process, plan or prolonged activity in the future ('I'll be reading', 'I'm going to read'). Negation: не + буду + inf.",
      },
      slots: [
        { es: "Sujeto: я, ты, он/она, мы, вы, они", en: "Subject: я, ты, он/она, мы, вы, они" },
        { es: "быть conjugado: буду (я), будешь (ты), будет (он/она), будем (мы), будете (вы), будут (они) + infinitivo (-ть)", en: "быть conjugated: буду (я), будешь (ты), будет (он/она), будем (мы), будете (вы), будут (они) + infinitive (-ть)" },
      ],
      examples: [
        { ru: "Я буду читать книгу вечером.", es: "Leeré el libro por la tarde.", en: "I'll read the book in the evening." },
        { ru: "Что ты будешь делать завтра?", es: "¿Qué harás mañana?", en: "What will you do tomorrow?" },
        { ru: "Мы будем жить в Москве.", es: "Viviremos en Moscú.", en: "We'll live in Moscow." },
        { ru: "Они будут работать в субботу.", es: "Ellos trabajarán el sábado.", en: "They'll work on Saturday." },
        { ru: "Я не буду опаздывать.", es: "No llegaré tarde.", en: "I won't be late." },
      ],
      linkTheory: {
        kind: "conjugation",
        targetId: "verb-tenses",
        anchor: "future-nsv",
        label: { es: "Futuro НСВ (буду + infinitivo) en Teoría", en: "НСВ future (буду + infinitive) in Theory" },
      },
    },
    {
      id: "l13-f-sv",
      title: {
        es: "Habré leído / terminaré de leer. — Я прочитаю.",
        en: "I'll have read / I'll finish reading. — Я прочитаю.",
      },
      patternRu: "{forma conjugada del perfectivo: прочитаю / напишу / сделаю / позвоню}. (СВ sin presente = futuro simple.)",
      pattern: {
        es: "El verbo perfectivo conjugado con desinencias regulares (1.ª -ать→-аю, 2.ª -ить→-ю/-ишь) ES el futuro. El СВ no tiene presente, así que «прочитаю» es obligatoriamente futuro (resultado, acción única, promesa). Negación: не + СВ conjugado.",
        en: "The perfective verb conjugated with regular endings (1st -ать→-аю, 2nd -ить→-ю/-ишь) IS the future. СВ has no present, so 'прочитаю' is necessarily future (result, single action, promise). Negation: не + conjugated СВ.",
      },
      slots: [
        { es: "Sujeto: я, ты, он/она, мы, вы, они", en: "Subject: я, ты, он/она, мы, вы, они" },
        { es: "Perfectivo conjugado: прочитаю/прочитаешь... (1.ª), позвоню/позвонишь... (2.ª), напишу/напишешь... (cambio -пиш-)", en: "Conjugated perfective: прочитаю/прочитаешь... (1st), позвоню/позвонишь... (2nd), напишу/напишешь... (change -пиш-)" },
      ],
      examples: [
        { ru: "Я прочитаю книгу завтра.", es: "Mañana habré leído (terminaré) el libro.", en: "Tomorrow I'll have read (finished) the book." },
        { ru: "Он напишет письмо вечером.", es: "Él escribirá la carta esta tarde.", en: "He'll write the letter this evening." },
        { ru: "Мы позвоним тебе.", es: "Te llamaremos.", en: "We'll call you." },
        { ru: "Я сделаю это вместе с тобой.", es: "Lo haré contigo.", en: "I'll do it with you." },
        { ru: "Я не забуду твои слова.", es: "No olvidaré tus palabras.", en: "I won't forget your words." },
      ],
      linkTheory: {
        kind: "conjugation",
        targetId: "verb-tenses",
        anchor: "future-sv",
        label: { es: "Futuro СВ simple (прочитаю) en Teoría", en: "СВ simple future (прочитаю) in Theory" },
      },
    },
    {
      id: "l13-f-age",
      title: {
        es: "Tengo 20 años. — Мне 20 лет.",
        en: "I'm 20 years old. — Мне 20 лет.",
      },
      patternRu: "{dativo: мне / тебе / ему / ей / вам / им / брату / Анне} + {numeral} + {год / года / лет}.",
      pattern: {
        es: "Dativo de la persona (я→мне, ты→тебе, он→ему, она→ей, вы→вам, они→им; nombres брат→брату, Анна→Анне) + numeral + год/года/лет (1→год, 2-4→года, 5+→лет suppletivo). Sin verbo.",
        en: "Dative of the person (я→мне, ты→тебе, он→ему, она→ей, вы→вам, они→им; nouns брат→брату, Анна→Анне) + numeral + год/года/лет (1→год, 2-4→года, 5+→лет suppletive). No verb.",
      },
      slots: [
        { es: "Persona en DATIVO: мне (я), тебе (ты), ему (он), ей (она), нам (мы), вам (вы), им (они); брату, Анне, маме", en: "Person in the DATIVE: мне (я), тебе (ты), ему (он), ей (она), нам (мы), вам (вы), им (они); брату, Анне, маме" },
        { es: "Numeral + год/года/лет: 1→год (Мне 21 год), 2-4→года (Мне 22 года), 5+→лет (Мне 20 лет, 25 лет)", en: "Numeral + год/года/лет: 1→год (Мне 21 год), 2-4→года (Мне 22 года), 5+→лет (Мне 20 лет, 25 лет)" },
      ],
      examples: [
        { ru: "Мне 20 лет.", es: "Tengo 20 años.", en: "I'm 20." },
        { ru: "Ему 25 лет.", es: "Él tiene 25 años.", en: "He's 25." },
        { ru: "Мне 22 года.", es: "Tengo 22 años.", en: "I'm 22." },
        { ru: "Моему брату 18 лет.", es: "Mi hermano tiene 18 años.", en: "My brother is 18." },
        { ru: "Анне 30 лет.", es: "Ana tiene 30 años.", en: "Anna is 30." },
      ],
      linkTheory: {
        kind: "case",
        targetId: "dative",
        anchor: "age",
        label: { es: "Dativo + edad «Мне 20 лет» en Teoría", en: "Dative + age 'Мне 20 лет' in Theory" },
      },
    },
    {
      id: "l13-f-age-q",
      title: {
        es: "¿Cuántos años tienes? — Сколько вам лет?",
        en: "How old are you? — Сколько вам лет?",
      },
      patternRu: "Сколько {вам (formal) / тебе (informal)} лет?",
      pattern: {
        es: "Сколько + dativo de la persona (вам = formal вы→вам; тебе = informal ты→тебе) + лет (gen.pl suppletivo de год, fijo en la pregunta).",
        en: "Сколько + dative of the person (вам = formal вы→вам; тебе = informal ты→тебе) + лет (suppletive gen.pl of год, fixed in the question).",
      },
      slots: [
        { es: "«Сколько» (¿cuántos?) + dativo: вам (formal, вы→вам) o тебе (informal, ты→тебе)", en: "'Сколько' (how many) + dative: вам (formal, вы→вам) or тебе (informal, ты→тебе)" },
        { es: "«лет» (fijo, gen.pl suppletivo de год): Сколько вам лет? / Сколько тебе лет?", en: "'лет' (fixed, suppletive gen.pl of год): Сколько вам лет? / Сколько тебе лет?" },
      ],
      examples: [
        { ru: "Сколько вам лет? — Мне 25 лет.", es: "¿Cuántos años tiene? — Tengo 25.", en: "How old are you? — I'm 25." },
        { ru: "Сколько тебе лет? — Мне 20 лет.", es: "¿Cuántos años tienes? — Tengo 20.", en: "How old are you? — I'm 20." },
        { ru: "Сколько ему лет? — Ему 22 года.", es: "¿Cuántos años tiene él? — 22.", en: "How old is he? — 22." },
        { ru: "Сколько лет твоему брату? — Ему 18 лет.", es: "¿Cuántos años tiene tu hermano? — 18.", en: "How old is your brother? — 18." },
      ],
      linkTheory: {
        kind: "case",
        targetId: "dative",
        anchor: "age-question",
        label: { es: "Pregunta de edad «Сколько вам лет?» en Teoría", en: "Age question 'Сколько вам лет?' in Theory" },
      },
    },
  ],

  // ---------- 3. SÍNTESIS ----------
  synthesis: {
    title: {
      es: "Síntesis — Урок 13: el futuro (НСВ «буду читать» / СВ «прочитаю») y la edad «Мне 20 лет»",
      en: "Synthesis — Lesson 13: the future (НСВ 'буду читать' / СВ 'прочитаю') and age 'Мне 20 лет'",
    },
    paragraphs: [
      {
        es: "El Урок 13 cierra el cuadro de los tres tiempos del A1 —presente, pasado, futuro— con la introducción del futuro y, al mismo tiempo, formaliza la expresión de la edad. El ruso tiene DOS futuros, uno por cada aspecto: el futuro НСВ es COMPUESTO, formado por el verbo «быть» conjugado en futuro (я буду, ты будешь, он будет, мы будем, вы будете, они будут) más el infinitivo sin cambiar («Я буду читать» = leeré / estaré leyendo); el futuro СВ es SIMPLE, formado por la propia forma conjugada del perfectivo («Я прочитаю» = habré leído / terminaré de leer). La asimetría es estructural: el НСВ reparte su paradigma entre presente («Я читаю») y futuro compuesto («Я буду читать»), mientras que el СВ carece de presente y su forma conjugada es ya el futuro. Por eso «Я прочитаю», aunque se conjuga con desinencias que se parecen a las del presente НСВ, es obligatoriamente futuro: el prefijo «про-» marca el СВ, y el СВ no tiene presente.",
        en: "Lesson 13 closes the table of the three A1 tenses —present, past, future— with the introduction of the future and, at the same time, formalizes the expression of age. Russian has TWO futures, one per aspect: the НСВ future is COMPOUND, formed by the verb 'быть' conjugated in the future (я буду, ты будешь, он будет, мы будем, вы будете, они будут) plus the infinitive unchanged ('Я буду читать' = I'll read / I'll be reading); the СВ future is SIMPLE, formed by the conjugated form of the perfective itself ('Я прочитаю' = I'll have read / I'll finish reading). The asymmetry is structural: НСВ splits its paradigm between present ('Я читаю') and compound future ('Я буду читать'), while СВ lacks a present and its conjugated form is already the future. That is why 'Я прочитаю', although conjugated with endings that resemble those of the НСВ present, is necessarily future: the prefix 'про-' marks the СВ, and СВ has no present.",
      },
      {
        es: "La elección entre los dos futuros sigue la MISMA lógica de aspecto que ya se fijó en el Урок 11 para el pasado: el НСВ describe la acción como proceso, duración o costumbre («Я буду читать журнал весь вечер» = estaré leyendo la revista toda la tarde); el СВ la describe como resultado, punto o evento cumplido («Я прочитаю эту книгу завтра» = mañana la habré terminado). Esta identidad de criterio es la pieza que ahorra memoria: una sola pregunta —«¿proceso o resultado?»— decide el aspecto en cualquier tiempo, pasado o futuro. La pista más útil son los adverbios: «весь вечер», «каждый день», «долго» empujan al НСВ (proceso), mientras que «завтра», «за пять минут», «обязательно» empujan al СВ (resultado/promesa). La negación también es dual: con НСВ, «не» va antes del auxiliar («Я не буду читать»); con СВ, «не» va antes del verbo conjugado («Я не прочитаю»). La pregunta-título del урок, «Что вы будете делать завтра?», usa НСВ («будете делать») porque pregunta por el plan o la actividad, no por un resultado concreto.",
        en: "The choice between the two futures follows the SAME aspect logic already fixed in Lesson 11 for the past: НСВ describes the action as process, duration or habit ('Я буду читать журнал весь вечер' = I'll be reading the magazine all evening); СВ describes it as result, point or fulfilled event ('Я прочитаю эту книгу завтра' = tomorrow I'll have finished it). This identity of criterion is the piece that saves memory: a single question —'process or result?'— decides the aspect in any tense, past or future. The most useful clue is the adverbs: 'весь вечер', 'каждый день', 'долго' push to НСВ (process), while 'завтра', 'за пять минут', 'обязательно' push to СВ (result/promise). Negation is also dual: with НСВ, 'не' goes before the auxiliary ('Я не буду читать'); with СВ, 'не' goes before the conjugated verb ('Я не прочитаю'). The lesson's title question, 'Что вы будете делать завтра?', uses НСВ ('будете делать') because it asks about the plan or activity, not a concrete result.",
      },
      {
        es: "El segundo eje del урок es la edad, construida con el DATIVO de la persona más el numeral más «год» declinado: «Мне 20 лет» (a mí 20 años). El dativo marca al «experimentador» de la edad (я→мне, ты→тебе, он→ему, она→ей, вы→вам, они→им; nombres: брат→брату, Анна→Анне), igual que en «мне нравится» (Урок 7, «a mí me gusta») y de forma paralela a la posesión «У меня есть» (Урок 12, «a mí hay»). La palabra «год» sigue la regla de numerales ya conocida: tras 1 va «год» («Мне 21 год»), tras 2-4 va «года» («Мне 22 года»), tras 5+ va «лет» («Мне 20 лет», «Мне 25 лет»), donde «лет» es una forma suppletiva (raíz distinta de «год», como «лето» = verano). La pregunta es «Сколько вам лет?» (formal) o «Сколько тебе лет?» (informal). La trampa más frecuente del hispanohablante es el calco «Я 20 лет» (con sujeto «yo»): en ruso la persona no es sujeto sino dativo, y no hay verbo —«Мне 20 лет». Con esto el A1 dispone ya del cuadro completo: presente НСВ, pasado y futuro en ambos aspectos, los seis casos en lo básico (nominativo, genitivo, dativo, acusativo, instrumental, prepositional), y las construcciones de posesión y edad.",
        en: "The second axis of the lesson is age, built with the DATIVE of the person plus the numeral plus 'год' declined: 'Мне 20 лет' (to me 20 years). The dative marks the 'experiencer' of the age (я→мне, ты→тебе, он→ему, она→ей, вы→вам, они→им; nouns: брат→брату, Анна→Анне), as in 'мне нравится' (Lesson 7, 'to me it is pleasing') and parallel to possession 'У меня есть' (Lesson 12, 'by me there is'). The word 'год' follows the already-known numeral rule: after 1 goes 'год' ('Мне 21 год'), after 2-4 goes 'года' ('Мне 22 года'), after 5+ goes 'лет' ('Мне 20 лет', 'Мне 25 лет'), where 'лет' is a suppletive form (a root distinct from 'год', like 'лето' = summer). The question is 'Сколько вам лет?' (formal) or 'Сколько тебе лет?' (informal). The most frequent trap of the Spanish speaker is the calque 'Я 20 лет' (with subject 'yo'): in Russian the person is not the subject but the dative, and there is no verb —'Мне 20 лет'. With this the A1 already has the complete table: НСВ present, past and future in both aspects, the six cases at a basic level (nominative, genitive, dative, accusative, instrumental, prepositional), and the constructions of possession and age.",
      },
    ],
    algorithm: {
      title: { es: "Algoritmo: qué futuro usar y cómo expresar la edad", en: "Algorithm: which future to use and how to express age" },
      intro: {
        es: "Cinco pasos: ¿hablo del futuro o de la edad? → si futuro, ¿proceso o resultado? → conjugо (буду+inf o СВ) → añado adverbio/negación → si edad, dativo + numeral + год/года/лет.",
        en: "Five steps: am I speaking about the future or age? → if future, process or result? → conjugate (буду+inf or СВ) → add adverb/negation → if age, dative + numeral + год/года/лет.",
      },
      steps: [
        {
          id: "s1",
          num: 1,
          question: { es: "¿Hablo del futuro o de la edad?", en: "Am I speaking about the future or age?" },
          guidance: { es: "Futuro (qué haré) → paso 2. Edad (cuántos años tengo) → paso 5.", en: "Future (what I'll do) → step 2. Age (how old I am) → step 5." },
          branches: [
            { id: "b1", label: { es: "Futuro", en: "Future" }, leadsTo: { es: "→ paso 2 (proceso vs resultado)", en: "→ step 2 (process vs result)" } },
            { id: "b2", label: { es: "Edad", en: "Age" }, leadsTo: { es: "→ paso 5 (dativo + год/года/лет)", en: "→ step 5 (dative + год/года/лет)" } },
          ],
          validation: { es: "✓ «leeré mañana» = futuro; «tengo 20 años» = edad (Мне 20 лет).", en: "✓ 'I'll read tomorrow' = future; 'I'm 20' = age (Мне 20 лет)." },
        },
        {
          id: "s2",
          num: 2,
          question: { es: "¿Proceso/costumbre o resultado/acción única?", en: "Process/habit or result/single action?" },
          guidance: { es: "Proceso, plan, actividad prolongada, costumbre → НСВ (буду + inf). Resultado, cumplimiento, acción única, promesa → СВ (forma conjugada).", en: "Process, plan, prolonged activity, habit → НСВ (буду + inf). Result, fulfillment, single action, promise → СВ (conjugated form)." },
          branches: [
            { id: "b3", label: { es: "proceso → НСВ", en: "process → НСВ" }, leadsTo: { es: "→ paso 3a: буду + infinitivo", en: "→ step 3a: буду + infinitive" } },
            { id: "b4", label: { es: "resultado → СВ", en: "result → СВ" }, leadsTo: { es: "→ paso 3b: СВ conjugado", en: "→ step 3b: conjugated СВ" } },
          ],
          validation: { es: "✓ «весь вечер / каждый день» → НСВ; «завтра / за пять минут / обязательно» → СВ.", en: "✓ 'весь вечер / каждый день' → НСВ; 'завтра / за пять минут / обязательно' → СВ." },
        },
        {
          id: "s3",
          num: 3,
          question: { es: "¿Cómo conjugо? (3a НСВ / 3b СВ)", en: "How do I conjugate? (3a НСВ / 3b СВ)" },
          guidance: { es: "3a НСВ: быть (буду/будешь/будет/будем/будете/будут) + infinitivo sin cambiar. 3b СВ: perfectivo conjugado con desinencias regulares (1.ª -ать→-аю, 2.ª -ить→-ю/-ишь; cambios como написать→напишу).", en: "3a НСВ: быть (буду/будешь/будет/будем/будете/будут) + infinitive unchanged. 3b СВ: perfective conjugated with regular endings (1st -ать→-аю, 2nd -ить→-ю/-ишь; changes like написать→напишу)." },
          validation: { es: "✓ «Я буду читать» (НСВ); «Я прочитаю» (СВ). El infinitivo НСВ no cambia; el СВ no lleva «буду».", en: "✓ 'Я буду читать' (НСВ); 'Я прочитаю' (СВ). The НСВ infinitive doesn't change; СВ takes no 'буду'." },
        },
        {
          id: "s4",
          num: 4,
          question: { es: "¿Adverbio o negación?", en: "Adverb or negation?" },
          guidance: { es: "Adverbios: завтра, вечером, скоро, потом, через день, на следующей неделе. Negación НСВ: не + буду + inf. Negación СВ: не + СВ conjugado.", en: "Adverbs: завтра, вечером, скоро, потом, через день, на следующей неделе. НСВ negation: не + буду + inf. СВ negation: не + conjugated СВ." },
          validation: { es: "✓ «Завтра я буду читать» (afirm.); «Я не буду читать» (НСВ neg.); «Я не прочитаю» (СВ neg.).", en: "✓ 'Завтра я буду читать' (aff.); 'Я не буду читать' (НСВ neg.); 'Я не прочитаю' (СВ neg.)." },
        },
        {
          id: "s5",
          num: 5,
          question: { es: "Edad: ¿qué dativo y qué forma de «год»?", en: "Age: which dative and which form of 'год'?" },
          guidance: { es: "Dativo de la persona: мне (я), тебе (ты), ему (он), ей (она), вам (вы), им (они); брату, Анне. + numeral + год (1, 21, 31) / года (2-4, 22-24) / лет (5-20, 25-30). Sin verbo.", en: "Dative of the person: мне (я), тебе (ты), ему (он), ей (она), вам (вы), им (они); брату, Анне. + numeral + год (1, 21, 31) / года (2-4, 22-24) / лет (5-20, 25-30). No verb." },
          branches: [
            { id: "b5", label: { es: "1, 21, 31 → год", en: "1, 21, 31 → год" }, leadsTo: { es: "→ Мне 21 год (nom.sg)", en: "→ Мне 21 год (nom.sg)" } },
            { id: "b6", label: { es: "2-4, 22-24 → года", en: "2-4, 22-24 → года" }, leadsTo: { es: "→ Мне 22 года (gen.sg)", en: "→ Мне 22 года (gen.sg)" } },
            { id: "b7", label: { es: "5+, 25-30 → лет", en: "5+, 25-30 → лет" }, leadsTo: { es: "→ Мне 20 лет / 25 лет (gen.pl)", en: "→ Мне 20 лет / 25 лет (gen.pl)" } },
          ],
          validation: { es: "✓ «Мне 20 лет», «Ему 22 года», «Брату 21 год». Pregunta: «Сколько вам лет?»", en: "✓ 'Мне 20 лет', 'Ему 22 года', 'Брату 21 год'. Question: 'Сколько вам лет?'" },
        },
      ],
    },
    formulaBlock: {
      slots: [
        { role: "verb", label: { es: "НСВ: быть (буду/будешь/...) + infinitivo", en: "НСВ: быть (буду/будешь/...) + infinitive" } },
        { role: "verb", symbol: "o", label: { es: "СВ: perfectivo conjugado (прочитаю)", en: "СВ: conjugated perfective (прочитаю)" } },
        { role: "adv", symbol: "+", label: { es: "adverbio de futuro (завтра, вечером, скоро) y/o negación (не)", en: "future adverb (завтра, вечером, скоро) and/or negation (не)" } },
        { role: "connector", symbol: "o", label: { es: "edad: {dativo} + {numeral} + {год/года/лет}", en: "age: {dative} + {numeral} + {год/года/лет}" } },
      ],
      message: {
        es: "El Урок 13 ofrece dos futuros según el aspecto —буду+infinitivo (НСВ, proceso) frente a la forma conjugada del СВ (resultado)— y una construcción de edad con dativo + numeral + год/года/лет. La lógica de aspecto es la misma del pasado (Урок 11): una pregunta, dos tiempos.",
        en: "Lesson 13 offers two futures by aspect —буду+infinitive (НСВ, process) vs the conjugated form of СВ (result)— and an age construction with dative + numeral + год/года/лет. The aspect logic is the same as for the past (Lesson 11): one question, two tenses.",
      },
      example: [
        { role: "pron", ru: "Я", gloss: { es: "yo", en: "I" } },
        { role: "verb", ru: "прочитаю", gloss: { es: "habré leído (СВ conjugado = futuro)", en: "I'll have read (conjugated СВ = future)" } },
        { role: "noun", ru: "книгу", gloss: { es: "el libro (acusativo, Урок 8)", en: "the book (accusative, Lesson 8)" } },
        { role: "adv", ru: "завтра", gloss: { es: "mañana (adverbio)", en: "tomorrow (adverb)" } },
      ],
      exampleGloss: { es: "Mañana habré leído el libro.", en: "Tomorrow I'll have read the book." },
    },
    buildChains: [
      {
        id: "bc-basic",
        title: { es: "Frase mínima: НСВ futuro (буду + infinitivo)", en: "Minimal sentence: НСВ future (буду + infinitive)" },
        level: "basic",
        steps: [
          { ru: "Я", es: "yo", en: "I" },
          { ru: "буду", es: "estaré / leeré (быть → я буду)", en: "I'll be / read (быть → я буду)" },
          { ru: "читать", es: "leer (infinitivo НСВ, sin cambiar)", en: "read (НСВ infinitive, unchanged)" },
          { ru: "книгу", es: "el libro (acusativo)", en: "the book (accusative)" },
          { ru: "Я буду читать книгу.", es: "Leeré el libro.", en: "I'll read the book." },
        ],
        coloredExample: [
          { role: "pron", ru: "Я", gloss: { es: "yo", en: "I" } },
          { role: "verb", ru: "буду", gloss: { es: "auxiliar futuro", en: "future auxiliary" } },
          { role: "verb", ru: "читать", gloss: { es: "leer (inf.)", en: "read (inf.)" } },
          { role: "noun", ru: "книгу", gloss: { es: "libro (acus.)", en: "book (acc.)" } },
        ],
        coloredExampleGloss: { es: "Leeré el libro.", en: "I'll read the book." },
      },
      {
        id: "bc-medium",
        title: { es: "СВ futuro (resultado) + adverbio", en: "СВ future (result) + adverb" },
        level: "medium",
        steps: [
          { ru: "Завтра", es: "mañana (adverbio)", en: "tomorrow (adverb)" },
          { ru: "я", es: "yo", en: "I" },
          { ru: "прочитаю", es: "habré leído / terminaré (СВ «прочитать» conjugado)", en: "I'll have read / finish (conjugated СВ 'прочитать')" },
          { ru: "эту книгу", es: "este libro (acusativo)", en: "this book (accusative)" },
          { ru: "Завтра я прочитаю эту книгу.", es: "Mañana habré leído este libro.", en: "Tomorrow I'll have read this book." },
        ],
        coloredExample: [
          { role: "adv", ru: "Завтра", gloss: { es: "mañana", en: "tomorrow" } },
          { role: "pron", ru: "я", gloss: { es: "yo", en: "I" } },
          { role: "verb", ru: "прочитаю", gloss: { es: "habré leído (СВ)", en: "I'll have read (СВ)" } },
          { role: "dem", ru: "эту", gloss: { es: "esta (acus.f)", en: "this (acc.f)" } },
          { role: "noun", ru: "книгу", gloss: { es: "libro (acus.)", en: "book (acc.)" } },
        ],
        coloredExampleGloss: { es: "Mañana habré leído este libro.", en: "Tomorrow I'll have read this book." },
      },
      {
        id: "bc-adv1",
        title: { es: "Edad: dativo + numeral + лет (5+)", en: "Age: dative + numeral + лет (5+)" },
        level: "advanced",
        steps: [
          { ru: "Мне", es: "a mí (я → мне, dativo)", en: "to me (я → мне, dative)" },
          { ru: "20", es: "veinte (numeral 5+)", en: "twenty (5+ numeral)" },
          { ru: "лет", es: "años (год → лет, gen.pl suppletivo)", en: "years (год → лет, suppletive gen.pl)" },
          { ru: "Мне 20 лет.", es: "Tengo 20 años.", en: "I'm 20." },
        ],
        coloredExample: [
          { role: "pron", ru: "Мне", gloss: { es: "a mí (dat.)", en: "to me (dat.)" } },
          { role: "num", ru: "20", gloss: { es: "veinte", en: "twenty" } },
          { role: "noun", ru: "лет", gloss: { es: "años (год→лет, gen.pl)", en: "years (год→лет, gen.pl)" } },
        ],
        coloredExampleGloss: { es: "Tengo 20 años.", en: "I'm 20." },
      },
      {
        id: "bc-adv2",
        title: { es: "Producción: secuencia НСВ + СВ + edad (diálogo)", en: "Production: НСВ + СВ sequence + age (dialogue)" },
        level: "advanced",
        steps: [
          { ru: "— Сколько тебе лет?", es: "¿Cuántos años tienes? (informal)", en: "How old are you? (informal)" },
          { ru: "— Мне 22 года.", es: "Tengo 22 años. (2-4 → года)", en: "I'm 22. (2-4 → года)" },
          { ru: "— А что ты будешь делать завтра?", es: "¿Y qué harás mañana? (НСВ — plan)", en: "And what will you do tomorrow? (НСВ — plan)" },
          { ru: "— Утром я буду работать, а вечером я напишу письмо.", es: "Por la mañana trabajaré, y por la tarde escribiré una carta. (НСВ proceso + СВ resultado)", en: "In the morning I'll work, and in the evening I'll write a letter. (НСВ process + СВ result)" },
        ],
        coloredExample: [
          { role: "pron", ru: "Я", gloss: { es: "yo", en: "I" } },
          { role: "verb", ru: "буду", gloss: { es: "aux. futuro", en: "future aux." } },
          { role: "verb", ru: "работать", gloss: { es: "trabajar (inf.)", en: "to work (inf.)" } },
          { role: "pron", ru: "я", gloss: { es: "yo", en: "I" } },
          { role: "verb", ru: "напишу", gloss: { es: "escribiré", en: "I will write" } },
        ],
        coloredExampleGloss: { es: "Trabajaré y luego escribiré una carta.", en: "I'll work and then write a letter." },
      },
    ],
  },

  // ---------- 4. EJERCICIOS TEMÁTICOS ----------
  exercises: {
    themes: [
      {
        id: "l13-ex-nsv",
        title: { es: "Futuro НСВ: буду / будешь / будет + infinitivo", en: "НСВ future: буду / будешь / будет + infinitive" },
        desc: { es: "Conjuga el auxiliar «быть» en futuro (буду/будешь/будет/будем/будете/будут) y añade el infinitivo; practica la negación «не буду + inf».", en: "Conjugate the auxiliary 'быть' in the future (буду/будешь/будет/будем/будете/будут) and add the infinitive; practice the negation 'не буду + inf'." },
        items: [
          {
            kind: "choice",
            id: "l13-n1",
            context: { es: "«Yo leeré» (я + читать, НСВ)", en: "'I will read' (я + читать, НСВ)" },
            sentenceRu: "Я ___ читать книгу.",
            sentence: { es: "Leeré el libro.", en: "I'll read the book." },
            options: ["буду", "будешь", "будет", "будут"],
            answer: "буду",
            explanation: { es: "я → буду: Я буду читать.", en: "я → буду: Я буду читать." },
          },
          {
            kind: "fill",
            id: "l13-n2",
            ruTemplate: "Что ты ___ делать завтра? (ты + делать)",
            answer: "будешь",
            hint: { es: "ты → будешь: Что ты будешь делать?", en: "ты → будешь: Что ты будешь делать?" },
            options: ["будешь", "буду", "будет", "будете"],
          },
          {
            kind: "error",
            id: "l13-n3",
            sentenceRu: "Я будешь читать книгу.",
            errorWord: "будешь",
            fixWord: "буду",
            explanation: { es: "«будешь» es tú; con я → буду: Я буду читать.", en: "'будешь' is ты; with я → буду: Я буду читать." },
          },
          {
            kind: "translate",
            id: "l13-n4",
            es: "Viviremos en Moscú. (мы + жить, НСВ)",
            answer: "Мы будем жить в Москве.",
            accept: ["Мы будем жить в Москве", "Мы будем жить в Москве."],
            hint: { es: "мы → будем + жить (inf.) + в Москве (prepositional, Урок 8).", en: "мы → будем + жить (inf.) + в Москве (prepositional, Lesson 8)." },
          },
          {
            kind: "match",
            id: "l13-n5",
            adjRu: "они",
            nounRu: "будут",
            gender: "pl",
            gloss: { es: "ellos → serán / estarán (быть futuro)", en: "they → will be (быть future)" },
          },
          {
            kind: "qa",
            id: "l13-n6",
            qRu: "Что ты будешь делать завтра?",
            aRu: "Завтра я буду работать.",
            qGloss: { es: "¿Qué harás mañana?", en: "What will you do tomorrow?" },
            aGloss: { es: "Mañana trabajaré.", en: "Tomorrow I'll work." },
          },
        ],
      },
      {
        id: "l13-ex-sv",
        title: { es: "Futuro СВ: forma conjugada del perfectivo (прочитаю)", en: "СВ future: conjugated perfective form (прочитаю)" },
        desc: { es: "Conjuga perfectivos en futuro (прочитаю, напишу, сделаю, позвоню); recuerda que el СВ no tiene presente.", en: "Conjugate perfectives in the future (прочитаю, напишу, сделаю, позвоню); remember СВ has no present." },
        items: [
          {
            kind: "choice",
            id: "l13-s1",
            context: { es: "«Yo habré leído» (я + прочитать, СВ)", en: "'I will have read' (я + прочитать, СВ)" },
            sentenceRu: "Я ___ книгу завтра.",
            sentence: { es: "Mañana habré leído el libro.", en: "Tomorrow I'll have read the book." },
            options: ["прочитаю", "читаю", "прочитал", "буду читать"],
            answer: "прочитаю",
            explanation: { es: "СВ «прочитать» conjugado = futuro: Я прочитаю.", en: "Conjugated СВ 'прочитать' = future: Я прочитаю." },
          },
          {
            kind: "fill",
            id: "l13-s2",
            ruTemplate: "Он ___ письмо вечером. (написать, СВ, cambio -пиш-)",
            answer: "напишет",
            hint: { es: "СВ написать: он напишет (cambio consonántico -пиш-).", en: "СВ написать: он напишет (consonant change -пиш-)." },
            options: ["напишет", "пишет", "написал", "будет писать"],
          },
          {
            kind: "error",
            id: "l13-s3",
            sentenceRu: "Я буду прочитаю книгу.",
            errorWord: "буду прочитаю",
            fixWord: "прочитаю",
            explanation: { es: "El СВ no lleva «буду»: basta la forma conjugada. «Я прочитаю», no «Я буду прочитаю».", en: "СВ takes no 'буду': the conjugated form suffices. 'Я прочитаю', not 'Я буду прочитаю'." },
          },
          {
            kind: "translate",
            id: "l13-s4",
            es: "Te llamaré después de comer. (я + позвонить, СВ)",
            answer: "Я позвоню тебе после обеда.",
            accept: ["Я позвоню тебе после обеда", "Я позвоню тебе после обеда."],
            hint: { es: "СВ позвонить (2.ª): я позвоню + тебе (dativo) + после обеда.", en: "СВ позвонить (2nd): я позвоню + тебе (dative) + после обеда." },
          },
          {
            kind: "match",
            id: "l13-s5",
            adjRu: "прочитает",
            nounRu: "futuro",
            gender: "m",
            gloss: { es: "«прочитает» (СВ, prefijo про-) = futuro (él habrá leído)", en: "'прочитает' (СВ, prefix про-) = future (he'll have read)" },
          },
          {
            kind: "qa",
            id: "l13-s6",
            qRu: "Ты забудешь мои слова?",
            aRu: "Нет, я не забуду твои слова.",
            qGloss: { es: "¿Olvidarás mis palabras?", en: "Will you forget my words?" },
            aGloss: { es: "No, no olvidaré tus palabras.", en: "No, I won't forget your words." },
          },
        ],
      },
      {
        id: "l13-ex-choice",
        title: { es: "НСВ vs СВ en futuro: proceso vs resultado", en: "НСВ vs СВ in the future: process vs result" },
        desc: { es: "Elige el aspecto correcto según el matiz (proceso/costumbre → НСВ; resultado/única → СВ).", en: "Pick the right aspect by the nuance (process/habit → НСВ; result/single → СВ)." },
        items: [
          {
            kind: "choice",
            id: "l13-c1",
            context: { es: "«Estaré leyendo toda la tarde» (proceso)", en: "'I'll be reading all evening' (process)" },
            sentenceRu: "Я ___ журнал весь вечер.",
            sentence: { es: "Estaré leyendo la revista toda la tarde.", en: "I'll be reading the magazine all evening." },
            options: ["буду читать", "прочитаю", "читаю", "прочитал"],
            answer: "буду читать",
            explanation: { es: "«весь вечер» (proceso) → НСВ: буду читать.", en: "'весь вечер' (process) → НСВ: буду читать." },
          },
          {
            kind: "fill",
            id: "l13-c2",
            ruTemplate: "Я ___ эту книгу завтра. (СВ, resultado)",
            answer: "прочитаю",
            hint: { es: "«завтра» + resultado → СВ: прочитаю.", en: "'завтра' + result → СВ: прочитаю." },
            options: ["прочитаю", "буду читать", "читаю", "прочитал"],
          },
          {
            kind: "error",
            id: "l13-c3",
            sentenceRu: "Я позвоню тебе каждый день.",
            errorWord: "позвоню",
            fixWord: "буду звонить",
            explanation: { es: "«каждый день» (costumbre) → НСВ: буду звонить (no СВ «позвоню» que es una sola llamada).", en: "'каждый день' (habit) → НСВ: буду звонить (not СВ 'позвоню' which is a single call)." },
          },
          {
            kind: "translate",
            id: "l13-c4",
            es: "Primero leeré (proceso), luego terminaré de escribir (resultado).",
            answer: "Сначала я буду читать, потом я напишу письмо.",
            accept: ["Сначала я буду читать, потом я напишу письмо", "Сначала я буду читать, потом я напишу письмо."],
            hint: { es: "proceso → НСВ (буду читать); resultado → СВ (напишу).", en: "process → НСВ (буду читать); result → СВ (напишу)." },
          },
          {
            kind: "match",
            id: "l13-c5",
            adjRu: "буду звонить",
            nounRu: "проceso",
            gender: "m",
            gloss: { es: "НСВ (буду + inf) = proceso / costumbre futura", en: "НСВ (буду + inf) = process / future habit" },
          },
          {
            kind: "qa",
            id: "l13-c6",
            qRu: "Что ты сделаешь завтра? (СВ)",
            aRu: "Завтра я прочитаю эту книгу.",
            qGloss: { es: "¿Qué lograrás mañana? (СВ)", en: "What will you accomplish tomorrow? (СВ)" },
            aGloss: { es: "Mañana terminaré este libro.", en: "Tomorrow I'll finish this book." },
          },
        ],
      },
      {
        id: "l13-ex-age",
        title: { es: "Edad: Мне 20 лет (dativo + год/года/лет)", en: "Age: Мне 20 лет (dative + год/года/лет)" },
        desc: { es: "Construye la edad con dativo + numeral + год/года/лет; usa los pronombres dativos (мне, ему, ей, вам).", en: "Build age with dative + numeral + год/года/лет; use the dative pronouns (мне, ему, ей, вам)." },
        items: [
          {
            kind: "choice",
            id: "l13-a1",
            context: { es: "«Tengo 20 años» (я)", en: "'I'm 20' (я)" },
            sentenceRu: "___ 20 лет.",
            sentence: { es: "Tengo 20 años.", en: "I'm 20." },
            options: ["Мне", "Я", "Меня", "Мной"],
            answer: "Мне",
            explanation: { es: "я→мне (dativo): Мне 20 лет.", en: "я→мне (dative): Мне 20 лет." },
          },
          {
            kind: "fill",
            id: "l13-a2",
            ruTemplate: "Мне 22 ___. (2-4)",
            answer: "года",
            hint: { es: "Tras 2 (22 acaba en 2) → gen.sg. года.", en: "After 2 (22 ends in 2) → gen.sg. года." },
            options: ["года", "год", "лет", "годы"],
          },
          {
            kind: "error",
            id: "l13-a3",
            sentenceRu: "Я 20 лет.",
            errorWord: "Я",
            fixWord: "Мне",
            explanation: { es: "La persona va en dativo, no en nominativo: Мне 20 лет (no «Я 20 лет»).", en: "The person goes in the dative, not the nominative: Мне 20 лет (not 'Я 20 лет')." },
          },
          {
            kind: "translate",
            id: "l13-a4",
            es: "Mi hermano tiene 18 años.",
            answer: "Моему брату 18 лет.",
            accept: ["Моему брату 18 лет", "Моему брату 18 лет.", "Брату 18 лет"],
            hint: { es: "брат → dativo брату (+ -у); 18 (5+) → лет.", en: "брат → dative брату (+ -у); 18 (5+) → лет." },
          },
          {
            kind: "match",
            id: "l13-a5",
            adjRu: "он",
            nounRu: "ему",
            gender: "m",
            gloss: { es: "él → dativo ему (para edad: Ему 25 лет)", en: "he → dative ему (for age: Ему 25 лет)" },
          },
          {
            kind: "qa",
            id: "l13-a6",
            qRu: "Сколько вам лет?",
            aRu: "Мне 25 лет.",
            qGloss: { es: "¿Cuántos años tiene?", en: "How old are you?" },
            aGloss: { es: "Tengo 25 años.", en: "I'm 25." },
          },
        ],
      },
      {
        id: "l13-ex-context",
        title: { es: "Futuro en contexto: adverbios + negación", en: "Future in context: adverbs + negation" },
        desc: { es: "Combina el futuro con adverbios (завтра, вечером, скоро) y practica las dos negaciones (не буду + inf / не + СВ).", en: "Combine the future with adverbs (завтра, вечером, скоро) and practice the two negations (не буду + inf / не + СВ)." },
        items: [
          {
            kind: "choice",
            id: "l13-x1",
            context: { es: "«No llegaré tarde» (я + опаздывать, НСВ neg.)", en: "'I won't be late' (я + опаздывать, НСВ neg.)" },
            sentenceRu: "Я ___ ___ опаздывать.",
            sentence: { es: "No llegaré tarde.", en: "I won't be late." },
            options: ["не буду", "буду не", "не был", "нет буду"],
            answer: "не буду",
            explanation: { es: "НСВ negado: не + буду + inf: Я не буду опаздывать.", en: "Negated НСВ: не + буду + inf: Я не буду опаздывать." },
          },
          {
            kind: "fill",
            id: "l13-x2",
            ruTemplate: "Сегодня вечером я ___ тебе. (позвонить, СВ)",
            answer: "позвоню",
            hint: { es: "«вечером» + acción única → СВ: я позвоню.", en: "'вечером' + single action → СВ: я позвоню." },
            options: ["позвоню", "звоню", "позвонил", "буду звонить"],
          },
          {
            kind: "error",
            id: "l13-x3",
            sentenceRu: "Завтра я будешь работать.",
            errorWord: "будешь",
            fixWord: "буду",
            explanation: { es: "«будешь» es tú; con я → буду: Завтра я буду работать.", en: "'будешь' is ты; with я → буду: Завтра я буду работать." },
          },
          {
            kind: "translate",
            id: "l13-x4",
            es: "Pronto hablaré ruso. (скоро + я + говорить, НСВ)",
            answer: "Скоро я буду говорить по-русски.",
            accept: ["Скоро я буду говорить по-русски", "Скоро я буду говорить по-русски."],
            hint: { es: "скоро + я → буду + говорить + по-русски.", en: "скоро + я → буду + говорить + по-русски." },
          },
          {
            kind: "match",
            id: "l13-x5",
            adjRu: "завтра",
            nounRu: "futuro",
            gender: "m",
            gloss: { es: "mañana → ancla el futuro (Завтра я прочитаю)", en: "tomorrow → anchors the future (Завтра я прочитаю)" },
          },
          {
            kind: "qa",
            id: "l13-x6",
            qRu: "Что вы будете делать в субботу?",
            aRu: "В субботу мы будем смотреть фильм.",
            qGloss: { es: "¿Qué harán el sábado?", en: "What will you do on Saturday?" },
            aGloss: { es: "El sábado veremos una película.", en: "On Saturday we'll watch a film." },
          },
        ],
      },
      {
        id: "l13-ex-prod",
        title: { es: "Producción: futuro + edad + secuencia", en: "Production: future + age + sequence" },
        desc: { es: "Cadenas multi-pieza que integran los dos futuros, la edad y los adverbios en un diálogo o plan.", en: "Multi-piece chains integrating the two futures, age and adverbs in a dialogue or plan." },
        items: [
          {
            kind: "translate",
            id: "l13-p1",
            es: "Tengo 22 años. Mañana trabajaré por la mañana y por la tarde llamaré a mi hermano.",
            answer: "Мне 22 года. Завтра утром я буду работать, а вечером я позвоню брату.",
            accept: ["Мне 22 года. Завтра утром я буду работать, а вечером я позвоню брату", "Мне 22 года. Завтра утром я буду работать, а вечером я позвоню брату."],
            hint: { es: "edad (Мне 22 года, 2-4→года); НСВ proceso (буду работать); СВ única (позвоню брату).", en: "age (Мне 22 года, 2-4→года); НСВ process (буду работать); СВ single (позвоню брату)." },
          },
          {
            kind: "translate",
            id: "l13-p2",
            es: "¿Cuántos años tiene Ana? — Tiene 25. Mañana terminará de leer este libro.",
            answer: "Сколько лет Анне? — Ей 25 лет. Завтра она прочитает эту книгу.",
            accept: ["Сколько лет Анне? — Ей 25 лет. Завтра она прочитает эту книгу", "Сколько лет Анне? — Ей 25 лет. Завтра она прочитает эту книгу.", "Сколько Анне лет? — Ей 25 лет. Завтра она прочитает эту книгу."],
            hint: { es: "Анна→Анне (dat.); ей (она→ей); 25→лет; СВ прочитает (resultado).", en: "Анна→Анне (dat.); ей (она→ей); 25→лет; СВ прочитает (result)." },
          },
          {
            kind: "order",
            id: "l13-p3",
            words: ["Завтра", "я", "прочитаю", "эту", "книгу", "и", "напишу", "письмо"],
            sentence: { es: "Mañana terminaré este libro y escribiré una carta.", en: "Tomorrow I'll finish this book and write a letter." },
          },
          {
            kind: "error",
            id: "l13-p4",
            sentenceRu: "Мне 22 лет.",
            errorWord: "лет",
            fixWord: "года",
            explanation: { es: "22 acaba en 2 → gen.sg. года: Мне 22 года (no «лет», que es para 5+ como 25).", en: "22 ends in 2 → gen.sg. года: Мне 22 года (not 'лет', which is for 5+ like 25)." },
          },
          {
            kind: "translate",
            id: "l13-p5",
            es: "No olvidaré tus palabras y pronto hablaré ruso.",
            answer: "Я не забуду твои слова и скоро я буду говорить по-русски.",
            accept: ["Я не забуду твои слова и скоро я буду говорить по-русски", "Я не забуду твои слова, и скоро я буду говорить по-русски", "Я не забуду твои слова и скоро буду говорить по-русски."],
            hint: { es: "СВ neg. (не забуду); НСВ (скоро буду говорить).", en: "СВ neg. (не забуду); НСВ (скоро буду говорить)." },
          },
          {
            kind: "qa",
            id: "l13-p6",
            qRu: "Что ты будешь делать завтра вечером?",
            aRu: "Завтра вечером я буду читать журнал, а потом я напишу письмо.",
            qGloss: { es: "¿Qué harás mañana por la tarde?", en: "What will you do tomorrow evening?" },
            aGloss: { es: "Mañana por la tarde leeré una revista y luego escribiré una carta.", en: "Tomorrow evening I'll read a magazine and then write a letter." },
          },
        ],
      },
    ],
  },

  // ---------- 5. TEST DEL УРОК ----------
  lessonTest: {
    title: { es: "Test — Урок 13: el futuro (НСВ «буду читать» / СВ «прочитаю») y la edad «Мне 20 лет»", en: "Test — Lesson 13: the future (НСВ 'буду читать' / СВ 'прочитаю') and age 'Мне 20 лет'" },
    desc: {
      es: "35 preguntas de respuesta libre, ordenadas de fácil a difícil. Al final recibes un diagnóstico con las áreas a reforzar.",
      en: "35 free-answer questions, ordered easy to hard. At the end you get a diagnosis with the areas to reinforce.",
    },
    questions: [
      // --- FÁCIL (1-12): formas aisladas ---
      { id: "l13-q1", difficulty: "easy", category: "future", prompt: { es: "«быть» futuro, я.", en: "'быть' future, я." }, answer: "буду" },
      { id: "l13-q2", difficulty: "easy", category: "future", prompt: { es: "«быть» futuro, ты.", en: "'быть' future, ты." }, answer: "будешь", trap: { es: "ты → будешь (no «буду»).", en: "ты → будешь (not 'буду')." } },
      { id: "l13-q3", difficulty: "easy", category: "future", prompt: { es: "«быть» futuro, он/она.", en: "'быть' future, он/она." }, answer: "будет" },
      { id: "l13-q4", difficulty: "easy", category: "future", prompt: { es: "«быть» futuro, они.", en: "'быть' future, они." }, answer: "будут", trap: { es: "они → будут (no «будет», que es singular).", en: "они → будут (not 'будет', which is singular)." } },
      { id: "l13-q5", difficulty: "easy", category: "future", prompt: { es: "Futuro СВ, я + прочитать.", en: "СВ future, я + прочитать." }, answer: "прочитаю", trap: { es: "СВ conjugado = futuro: прочитаю (no «читаю» presente НСВ).", en: "Conjugated СВ = future: прочитаю (not 'читаю' НСВ present)." } },
      { id: "l13-q6", difficulty: "easy", category: "future", prompt: { es: "Futuro СВ, он + написать (cambio -пиш-).", en: "СВ future, он + написать (change -пиш-)." }, answer: "напишет", trap: { es: "написать → он напишет (cambio consonántico); es futuro СВ, no presente.", en: "написать → он напишет (consonant change); it's СВ future, not present." } },
      { id: "l13-q7", difficulty: "easy", category: "future", prompt: { es: "Futuro СВ, я + позвонить (2.ª).", en: "СВ future, я + позвонить (2nd)." }, answer: "позвоню", trap: { es: "позвонить (2.ª conj.) → я позвоню (СВ = futuro).", en: "позвонить (2nd conj.) → я позвоню (СВ = future)." } },
      { id: "l13-q8", difficulty: "easy", category: "age", prompt: { es: "Edad: «Tengo 20 años» (я, dativo).", en: "Age: 'I'm 20' (я, dative)." }, answer: "Мне", trap: { es: "я→мне (dativo): Мне 20 лет (no «Я 20 лет»).", en: "я→мне (dative): Мне 20 лет (not 'Я 20 лет')." } },
      { id: "l13-q9", difficulty: "easy", category: "age", prompt: { es: "Edad: «Él tiene 25 años» (он, dativo).", en: "Age: 'He is 25' (он, dative)." }, answer: "Ему", trap: { es: "он→ему (dativo): Ему 25 лет.", en: "он→ему (dative): Ему 25 лет." } },
      { id: "l13-q10", difficulty: "easy", category: "age", prompt: { es: "Forma de «год»: «Tengo 21 años» (1).", en: "Form of 'год': 'I'm 21' (1)." }, answer: "год", trap: { es: "Tras 1 → nom.sg. год: Мне 21 год.", en: "After 1 → nom.sg. год: Мне 21 год." } },
      { id: "l13-q11", difficulty: "easy", category: "age", prompt: { es: "Forma de «год»: «Tengo 22 años» (2-4).", en: "Form of 'год': 'I'm 22' (2-4)." }, answer: "года", trap: { es: "22 acaba en 2 → gen.sg. года: Мне 22 года.", en: "22 ends in 2 → gen.sg. года: Мне 22 года." } },
      { id: "l13-q12", difficulty: "easy", category: "age", prompt: { es: "Forma de «год»: «Tengo 25 años» (5+).", en: "Form of 'год': 'I'm 25' (5+)." }, answer: "лет", trap: { es: "Tras 5+ → gen.pl. лет (suppletivo): Мне 25 лет.", en: "After 5+ → gen.pl. лет (suppletive): Мне 25 лет." } },
      // --- MEDIO (13-26): completar / traducir corto ---
      { id: "l13-q13", difficulty: "medium", category: "future", prompt: { es: "Completa: «Я ___ читать книгу вечером» (НСВ, я + читать).", en: "Fill in: 'Я ___ читать книгу вечером' (НСВ, я + читать)." }, answer: "буду", trap: { es: "я → буду: Я буду читать.", en: "я → буду: Я буду читать." } },
      { id: "l13-q14", difficulty: "medium", category: "future", prompt: { es: "Completa: «Что ты ___ делать завтра?» (ты + делать).", en: "Fill in: 'Что ты ___ делать завтра?' (ты + делать)." }, answer: "будешь", trap: { es: "ты → будешь: Что ты будешь делать?", en: "ты → будешь: Что ты будешь делать?" } },
      { id: "l13-q15", difficulty: "medium", category: "future", prompt: { es: "Completa: «Мы ___ жить в Москве» (мы + жить, НСВ).", en: "Fill in: 'Мы ___ жить в Москве' (мы + жить, НСВ)." }, answer: "будем", trap: { es: "мы → будем: Мы будем жить в Москве.", en: "мы → будем: Мы будем жить в Москве." } },
      { id: "l13-q16", difficulty: "medium", category: "future", prompt: { es: "Completa (negación НСВ): «Я ___ ___ опаздывать» (я + опаздывать).", en: "Fill in (НСВ negation): 'Я ___ ___ опаздывать' (я + опаздывать)." }, answer: "не буду", trap: { es: "не + буду + inf: Я не буду опаздывать.", en: "не + буду + inf: Я не буду опаздывать." } },
      { id: "l13-q17", difficulty: "medium", category: "future", prompt: { es: "Completa (СВ): «Завтра я ___ эту книгу» (прочитать, я).", en: "Fill in (СВ): 'Завтра я ___ эту книгу' (прочитать, я)." }, answer: "прочитаю", trap: { es: "СВ «прочитать» conjugado: Я прочитаю (futuro, no presente).", en: "Conjugated СВ 'прочитать': Я прочитаю (future, not present)." } },
      { id: "l13-q18", difficulty: "medium", category: "future", prompt: { es: "Completa (СВ): «Он ___ письмо вечером» (написать, он).", en: "Fill in (СВ): 'Он ___ письмо вечером' (написать, он)." }, answer: "напишет", trap: { es: "написать → он напишет (cambio -пиш-, СВ futuro).", en: "написать → он напишет (change -пиш-, СВ future)." } },
      { id: "l13-q19", difficulty: "medium", category: "future", prompt: { es: "Completa (СВ neg.): «Я ___ забуду твои слова» (забыть, я).", en: "Fill in (СВ neg.): 'Я ___ забуду твои слова' (забыть, я)." }, answer: "не", trap: { es: "СВ negado: не + verbo conjugado: Я не забуду (no «не буду забуду»).", en: "Negated СВ: не + conjugated verb: Я не забуду (not 'не буду забуду')." } },
      { id: "l13-q20", difficulty: "medium", category: "aspect", prompt: { es: "Elige aspecto: «Estaré leyendo toda la tarde» (proceso). Escribe la forma rusa de «leeré».", en: "Pick aspect: 'I'll be reading all evening' (process). Write the Russian form of 'I'll read'." }, answer: "буду читать", trap: { es: "«весь вечер» (proceso) → НСВ: буду читать (no СВ «прочитаю»).", en: "'весь вечер' (process) → НСВ: буду читать (not СВ 'прочитаю')." } },
      { id: "l13-q21", difficulty: "medium", category: "aspect", prompt: { es: "Elige aspecto: «Terminaré el libro mañana» (resultado). Forma rusa de «leeré».", en: "Pick aspect: 'I'll finish the book tomorrow' (result). Russian form of 'I'll read'." }, answer: "прочитаю", trap: { es: "«завтра» + resultado → СВ: прочитаю (no НСВ «буду читать»).", en: "'завтра' + result → СВ: прочитаю (not НСВ 'буду читать')." } },
      { id: "l13-q22", difficulty: "medium", category: "aspect", prompt: { es: "Elige aspecto: «Te llamaré todos los días» (costumbre). Forma rusa de «llamaré».", en: "Pick aspect: 'I'll call you every day' (habit). Russian form of 'I'll call'." }, answer: "буду звонить", trap: { es: "«каждый день» → НСВ: буду звонить (no СВ «позвоню» = una sola llamada).", en: "'каждый день' → НСВ: буду звонить (not СВ 'позвоню' = single call)." } },
      { id: "l13-q23", difficulty: "medium", category: "age", prompt: { es: "Completa: «___ 30 лет» (она, dativo).", en: "Fill in: '___ 30 лет' (она, dative)." }, answer: "Ей", trap: { es: "она→ей (dativo): Ей 30 лет.", en: "она→ей (dative): Ей 30 лет." } },
      { id: "l13-q24", difficulty: "medium", category: "age", prompt: { es: "Completa: «Сколько ___ лет?» (informal, ты).", en: "Fill in: 'Сколько ___ лет?' (informal, ты)." }, answer: "тебе", trap: { es: "ты→тебе (dativo): Сколько тебе лет? (informal; formal = вам).", en: "ты→тебе (dative): Сколько тебе лет? (informal; formal = вам)." } },
      { id: "l13-q25", difficulty: "medium", category: "age", prompt: { es: "Completa: «Моему брату 21 ___» (1).", en: "Fill in: 'Моему брату 21 ___' (1)." }, answer: "год", trap: { es: "Tras 1 → nom.sg. год: Моему брату 21 год.", en: "After 1 → nom.sg. год: Моему брату 21 год." } },
      { id: "l13-q26", difficulty: "medium", category: "age", prompt: { es: "Completa: «Анне 22 ___» (2-4).", en: "Fill in: 'Анне 22 ___' (2-4)." }, answer: "года", trap: { es: "22 acaba en 2 → gen.sg. года: Анне 22 года.", en: "22 ends in 2 → gen.sg. года: Анне 22 года." } },
      // --- DIFÍCIL (27-35): frases multi-pieza ---
      { id: "l13-q27", difficulty: "hard", category: "future", prompt: { es: "Traduce: «Mañana trabajaré.» (НСВ, завтра + я + работать)", en: "Translate: 'Tomorrow I'll work.' (НСВ, завтра + я + работать)" }, answer: "Завтра я буду работать.", accept: ["Завтра я буду работать", "Завтра я буду работать."], trap: { es: "завтра + я → буду + работать (inf.).", en: "завтра + я → буду + работать (inf.)." } },
      { id: "l13-q28", difficulty: "hard", category: "future", prompt: { es: "Traduce: «Pronto hablaremos ruso.» (скоро + мы + говорить, НСВ)", en: "Translate: 'Soon we'll speak Russian.' (скоро + мы + говорить, НСВ)" }, answer: "Скоро мы будем говорить по-русски.", accept: ["Скоро мы будем говорить по-русски", "Скоро мы будем говорить по-русски."], trap: { es: "мы → будем + говорить + по-русски.", en: "мы → будем + говорить + по-русски." } },
      { id: "l13-q29", difficulty: "hard", category: "future", prompt: { es: "Traduce: «Mañana habré leído este libro.» (СВ, завтра + я + прочитать)", en: "Translate: 'Tomorrow I'll have read this book.' (СВ, завтра + я + прочитать)" }, answer: "Завтра я прочитаю эту книгу.", accept: ["Завтра я прочитаю эту книгу", "Завтра я прочитаю эту книгу."], trap: { es: "СВ conjugado (прочитаю) = futuro; «эту книгу» acusativo (Урок 8).", en: "Conjugated СВ (прочитаю) = future; 'эту книгу' accusative (Lesson 8)." } },
      { id: "l13-q30", difficulty: "hard", category: "future", prompt: { es: "Traduce: «Esta tarde le escribiré una carta a Ana.» (СВ, написать + Анна dativo)", en: "Translate: 'This evening I'll write a letter to Anna.' (СВ, написать + Анна dative)" }, answer: "Сегодня вечером я напишу письмо Анне.", accept: ["Сегодня вечером я напишу письмо Анне", "Сегодня вечером я напишу письмо Анне.", "Я напишу Анне письмо сегодня вечером"], trap: { es: "СВ написать → я напишу; Анна→Анне (dativo); «письмо» acusativo/nom.", en: "СВ написать → я напишу; Анна→Анне (dative); 'письмо' acc./nom." } },
      { id: "l13-q31", difficulty: "hard", category: "aspect", prompt: { es: "Traduce: «Primero leeré (proceso), luego terminaré de escribir una carta (resultado).»", en: "Translate: 'First I'll read (process), then I'll finish writing a letter (result).'." }, answer: "Сначала я буду читать, потом я напишу письмо.", accept: ["Сначала я буду читать, потом я напишу письмо", "Сначала я буду читать, потом я напишу письмо."], trap: { es: "proceso → НСВ (буду читать); resultado → СВ (напишу).", en: "process → НСВ (буду читать); result → СВ (напишу)." } },
      { id: "l13-q32", difficulty: "hard", category: "age", prompt: { es: "Traduce: «¿Cuántos años tiene? — Tengo 22 años.» (formal)", en: "Translate: 'How old are you? — I'm 22.' (formal)" }, answer: "Сколько вам лет? — Мне 22 года.", accept: ["Сколько вам лет? — Мне 22 года", "Сколько вам лет? Мне 22 года", "Сколько вам лет? — Мне 22 года."], trap: { es: "formal вы→вам; я→мне; 22 (2-4)→года (no «лет»).", en: "formal вы→вам; я→мне; 22 (2-4)→года (not 'лет')." } },
      { id: "l13-q33", difficulty: "hard", category: "age", prompt: { es: "Traduce: «Mi hermano tiene 25 años y Ana tiene 30.»", en: "Translate: 'My brother is 25 and Anna is 30.'" }, answer: "Моему брату 25 лет, а Анне 30 лет.", accept: ["Моему брату 25 лет, а Анне 30 лет", "Моему брату 25 лет, а Анне 30 лет.", "Моему брату 25 лет, и Анне 30 лет"], trap: { es: "брат→брату (dat.); Анна→Анне (dat.); 25, 30 (5+)→лет.", en: "брат→брату (dat.); Анна→Анне (dat.); 25, 30 (5+)→лет." } },
      { id: "l13-q34", difficulty: "hard", category: "order", prompt: { es: "Ordena las palabras y escribe la frase:", en: "Order the words and write the sentence:" }, answer: "Завтра я прочитаю эту книгу и напишу письмо.", accept: ["Завтра я прочитаю эту книгу и напишу письмо", "Завтра я прочитаю эту книгу и напишу письмо."], words: ["Завтра", "я", "прочитаю", "эту", "книгу", "и", "напишу", "письмо"], trap: { es: "СВ (прочитаю, напишу) = futuro; «эту книгу» acusativo.", en: "СВ (прочитаю, напишу) = future; 'эту книгу' accusative." } },
      { id: "l13-q35", difficulty: "hard", category: "future", prompt: { es: "Traduce: «No llegaré tarde: mañana me levantaré temprano, trabajaré por la mañana y por la tarde llamaré a mi hermano.»", en: "Translate: 'I won't be late: tomorrow I'll get up early, I'll work in the morning and in the afternoon I'll call my brother.'" }, answer: "Я не буду опаздывать: завтра я встану рано, утром я буду работать, а вечером я позвоню брату.", accept: ["Я не буду опаздывать: завтра я встану рано, утром я буду работать, а вечером я позвоню брату", "Я не буду опаздывать: завтра я встану рано, утром я буду работать, а вечером я позвоню брату."], trap: { es: "neg. НСВ (не буду опаздывать); СВ (встану, позвоню); НСВ proceso (буду работать); брату dativo.", en: "НСВ neg. (не буду опаздывать); СВ (встану, позвоню); НСВ process (буду работать); брату dative." } },
    ],
  },
};
