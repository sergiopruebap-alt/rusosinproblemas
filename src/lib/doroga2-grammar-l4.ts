import type { DorogaModule } from "./doroga1-grammar";

// ============================================================
//  FASE I · УРОК 4 (Дорога в Россию 2, базовый B1)
//  PDF: «Дорога в Россию 2» (базовый уровень), Урок 4 (págs. 114–149).
//  Речевые образцы (verbatim del libro):
//    «Я подарил фотоаппарат своему старшему брату.
//     Вот дом, которому много лет.
//     Этому человеку нужно бросить курить.»
//  Грамматический материал del урока (verbatim del índice del libro):
//    • Глаголы движения без приставки (идти / ехать — НСВ, unidireccional):
//      a pie vs. en transporte.
//    • Глаголы движения с приставками (СВ): по- (пойти/поехать — inicio),
//      при- (прийти/приехать — llegada), у- (уйти/уехать — salida),
//      вы- (выйти — salida de un recinto), под- (подойти/подъехать — acercarse).
//    • Направление (§4): куда? (В. 4 — в/на + lugar) / к кому? к чему? (Д. 3 —
//      к + persona/punto). Contraste подойти к (cerca, fuera) vs. прийти к
//      (dentro); подъехать к городу vs. приехать в город.
//    • Место движения (§5): по + Д. 3 (где? по какому? по какой? —
//      гулять / ездить / кататься по городу, по улице).
//    • Дательный падеж (3) — основные значения:
//      1) адресат (подарить / посвятить / дать возможность / посоветовать кому?);
//      2) необходимость (кому? надо / нужно + infinitivo);
//      3) состояние / чувство (понравиться кому?);
//      4) направление (к кому? / к чему? — ver §4);
//      5) место движения (по + Д. — ver §5);
//      6) определение объекта / тема (экзамен по физике, лекция по искусству);
//      + возраст (кому? 45 лет / исполнилось кому? 85 лет).
//    • Местоимение «свой, своя, своё» в дательном падеже (своему брату).
//    • Сложноподчинённое предложение со словом «который» в дательном падеже
//      (дом, которому много лет).
//  Тексты del урока: диалог «Алёна и Роберт» (к кому идёт), «О золотом
//    кольце» (моряк и девушка), «Анна Ахматова», «Ольга Никитина и математик».
//  Es la CUARTA lección del Libro 2 (базовый B1): tras предложный (Урок 1),
//  винительный (Урок 2) y родительный (Урок 3), el alumno afronta el
//  ДАТЕЛЬНЫЙ ПАДЕЖ (caso 3) en sus SEIS valores — destinatario, necesidad,
//  estado/sentimiento, dirección, lugar de movimiento, definición de objeto —
//  y los ГЛАГОЛЫ ДВИЖЕНИЯ (идти/ехать + 5 приставок). La trampa central del
//  hispanohablante es que el dativo ruso cubre lo que el español reparte entre
//  «a» (destinatario: «a mi hermano»), «le/gustar» (estado: «le gusta»),
//  «tiene X años» (edad: «mi marido tiene 45» → «мужу 45 лет») y «por» (ruta:
//  «pasear por la ciudad»).
// ============================================================

export const B2L4_MODULE: DorogaModule = {
  id: "b2-l4",
  book: 2,
  lesson: 4,
  fase: "I",
  urokTitleRu: "Я подарил фотоаппарат своему старшему брату. Вот дом, которому много лет.",
  urokTitleEs: "Le regalé una cámara a mi hermano mayor. He aquí la casa, que tiene muchos años.",
  skill: {
    es: "Dominar los ГЛАГОЛЫ ДВИЖЕНИЯ: НСВ unidireccional «идти» (a pie) / «ехать» (en transporte) y sus СВ con 5 приставок: «по-» (пойти/поехать — inicio del movimiento), «при-» (прийти/приехать — llegada), «у-» (уйти/уехать — salida), «вы-» (выйти — salir de un recinto), «под-» (подойти/подъехать — acercarse).\nDominar el ДАТЕЛЬНЫЙ ПАДЕЖ (caso 3) en sus SEIS valores: 1) адресат — «подарить / посвятить / дать возможность / посоветовать кому?» (Я подарил фотоаппарат своему старшему брату); 2) необходимость — «кому? надо / нужно + infinitivo» (Этому человеку нужно бросить курить); 3) состояние/чувство — «понравиться кому?»; 4) направление — «к кому? / к чему?» (пойду к зубному врачу); 5) место движения — «по + Д.» (гулять по городу, по вечерней Москве); 6) определение объекта/тема — «по + Д.» (экзамен по физике, лекция по русскому искусству); + возраст — «кому? 45 лет / исполнилось кому? 85 лет».\nDeclinar «свой» en dativo (своему m/n, своей f, своим pl) con la regla reflexiva de 3.ª persona. Construir subordinadas con «который» en dativo (которому m/n, которой f, которым pl) declinado por su función: «Вот дом, которому много лет».\nTerminaciones del dativo: m/n adj -ому/-ему, sust -у/-ю; f adj -ой/-ей, sust -е/-и; pl -ам/-ям.",
    en: "Master the VERBS OF MOTION: imperfective unidirectional «идти» (on foot) / «ехать» (by transport) and their perfective forms with 5 prefixes: «по-» (пойти/поехать — start), «при-» (прийти/приехать — arrival), «у-» (уйти/уехать — departure), «вы-» (выйти — exit), «под-» (подойти/подъехать — approach).\nMaster the DATIVE CASE (case 3) in its SIX values: 1) recipient (подарить кому?); 2) necessity (кому? надо/нужно + infinitive); 3) state/feeling (понравиться кому?); 4) direction (к кому? / к чему?); 5) place of motion (по + dat.); 6) definition of object/theme (по + dat.); + age (кому? 45 лет).\nDecline «свой» in the dative (своему m/n, своей f, своим pl). Build subordinate clauses with «который» in the dative (которому/которой/которым) declined by function.\nDative endings: m/n adj -ому/-ему, noun -у/-ю; f adj -ой/-ей, noun -е/-и; pl -ам/-ям.",
  },
  requires: ["b2-l1", "b2-l2", "b2-l3"], // предложный + винительный + родительный ya adquiridos.

  // ---------- 1. SUB-TARJETAS DE GRAMÁTICA PURA ----------
  subCards: [
    // ---- 4.1 Глаголы движения (идти/ехать + приставки по-/при-/у-/вы-/под-) ----
    {
      id: "b2l4-motion-verbs",
      title: {
        es: "Глаголы движения: идти/ехать (НСВ) + приставки по-/при-/у-/вы-/под- (СВ)",
        en: "Verbs of motion: идти/ехать (IPF) + prefixes по-/при-/у-/вы-/под- (PF)",
      },
      ruleStructured: {
        lead: {
          es: "Los ГЛАГОЛЫ ДВИЖЕНИЯ tienen dos raíces НСВ unidireccionales: «идти» (a pie) y «ехать» (en transporte). Cinco приставки forman los СВ: «по-» (пойти/поехать — iniciar el movimiento), «при-» (прийти/приехать — llegar), «у-» (уйти/уехать — salir/partir), «вы-» (выйти — salir de un recinto), «под-» (подойти/подъехать — acercarse). El verbo cambia de raíz según el medio (pie vs. transporte) y de aspecto según la приставка.",
          en: "Verbs of motion have two imperfective unidirectional roots: «идти» (on foot) and «ехать» (by transport). Five prefixes form the perfective: «по-» (start), «при-» (arrival), «у-» (departure), «вы-» (exit), «под-» (approach). The root changes by medium (foot vs. transport), the aspect by the prefix.",
        },
        points: [
          { tag: { es: "идти (НСВ, a pie)", en: "идти (IPF, on foot)" }, text: { es: "Movimiento a pie, unidireccional, en progreso: «Я иду в университет» (ahora, caminando).", en: "On-foot movement, unidirectional, in progress: «Я иду в университет»." } },
          { tag: { es: "ехать (НСВ, transporte)", en: "ехать (IPF, transport)" }, text: { es: "Movimiento en transporte, unidireccional: «Мы едем в Ростов» (en coche/tren/autobús).", en: "Movement by transport, unidirectional: «Мы едем в Ростов»." } },
          { tag: { es: "по- (inicio, СВ)", en: "по- (start, PF)" }, text: { es: "«пойти / поехать»: empezar a moverse. «В субботу я поеду в Ростов» (futuro determinado).", en: "«пойти / поехать»: start to move." } },
          { tag: { es: "при- (llegada, СВ)", en: "при- (arrival, PF)" }, text: { es: "«прийти / приехать»: llegar al destino. «Моряк пришёл к девушке», «приехал в город».", en: "«прийти / приехать»: arrive at the destination." } },
          { tag: { es: "у- (salida, СВ)", en: "у- (departure, PF)" }, text: { es: "«уйти / уехать»: partir, alejarse. «Корабль ушёл в море», «поезд уже ушёл».", en: "«уйти / уехать»: leave, move away." } },
          { tag: { es: "вы- (salir de recinto, СВ)", en: "вы- (exit, PF)" }, text: { es: "«выйти»: salir de un espacio cerrado. «Матросы вышли с корабля на берег».", en: "«выйти»: exit a closed space." } },
          { tag: { es: "под- (acercarse, СВ)", en: "под- (approach, PF)" }, text: { es: "«подойти / подъехать»: acercarse a un punto/persona. «Подруга подошла к художнику», «автобус подъехал к остановке».", en: "«подойти / подъехать»: approach a point/person." } },
          { tag: { es: "conjugación", en: "conjugation" }, text: { es: "приехать: приеду, приедешь, приедут (la -х- cae); подойти: я подойду, ты подойдёшь, они подойдут; приехал(-а,-и), подошёл(-а,-и).", en: "приехать: приеду, приедешь, приедут (-х- drops); подойти: подойду, подойдёшь, подойдут." } },
        ],
      },
      rule: {
        es: "Los ГЛАГОЛЫ ДВИЖЕНИЯ del ruso son un campo verbal propio con dos ejes. El PRIMER eje es el MEDIO: «идти» describe un movimiento a pie, unidireccional y en progreso («Я иду в университет» — ahora, caminando); «ехать» describe el mismo movimiento pero en un transporte («Мы едем в Ростов» — en coche, tren o autobús). El SEGUNDO eje es la ПРИСТАВКА, que forma el aspecto perfecto (СВ) y matiza el sentido del movimiento. Cinco приставки cubren las fases: «по-» inicia el movimiento («пойти / поехать» — empezar a irse, también futuro determinado: «В субботу я поеду в Ростов»); «при-» marca la LLEGADA al destino («прийти / приехать» — «Моряк пришёл к девушке на Рождество», «приехал в город»); «у-» marca la SALIDA o alejamiento («уйти / уехать» — «Корабль ушёл в море», «поезд уже ушёл»); «вы-» marca la salida de un RECINTO cerrado («выйти» — «Матросы вышли с корабля на берег и пошли в город»); «под-» marca el ACERCAMIENTO a un punto o persona («подойти / подъехать» — «На Арбате подруга подошла к уличному художнику», «Когда мы подъехали к Киевскому вокзалу, поезд уже ушёл»). La conjugación tiene dos trampas: «приехать» pierde la -х- en el presente/futuro («приеду, приедешь, приедут», no «приеху»), y «подойти» tiene el acento en la desinencia («я подойду́, ты подойдё́шь, они подойду́т»; pasado «подошёл, подошла́, подошли́»). Los НСВ correspondientes son «приходить II» (прихожу с д/ж, приходишь, приходят) y «приезжать I» (приезжаю, приезжаешь, приезжают). La trampa del hispanohablante es confundir «идти» y «ехать» según el medio (decir «я еду в университет» cuando va a pie, o «я иду в Ростов» cuando va en tren), y olvidar que las приставки no son decorativas: «приехать в город» ≠ «подъехать к городу» ≠ «уехать из города».",
        en: "Russian verbs of motion are a verbal field of their own with two axes. The FIRST is the MEDIUM: «идти» (on foot) vs «ехать» (by transport). The SECOND is the PREFIX, which forms the perfective and nuances the meaning: «по-» (start), «при-» (arrival), «у-» (departure), «вы-» (exit), «под-» (approach). Conjugation traps: «приехать» loses the -х- («приеду»); «подойти» stresses the ending. The trap: confusing «идти»/«ехать» by medium, and forgetting that prefixes are not decorative («приехать в город» ≠ «подъехать к горому» ≠ «уехать из города»).",
      },
      why: {
        es: "El español tiene un solo verbo «ir» para todo: voy a pie, voy en coche, voy a llegar, me acerco, salgo. No distingue el medio ni la fase del movimiento. El ruso parte ese «ir» en DOS raíces según el medio — «идти» (a pie) y «ехать» (en transporte) — y en CINCO fases según la приставка: empezar (по-), llegar (при-), salir (у-), salir de un sitio (вы-), acercarse (под-).\n\nLo inevitable es la pareja medio+fase. Cada movimiento se describe con DOS elecciones: ¿a pie o en transporte? (raíz) y ¿qué fase del movimiento? (приставка). «Я иду» (a pie, ahora) vs «Я еду» (en transporte, ahora); «Я пошёл» (empecé a ir a pie) vs «Я поехал» (empecé a ir en transporte); «Я пришёл» (llegué a pie) vs «Я приехал» (llegué en transporte); «Я подошёл» (me acerqué a pie) vs «Я подъехал» (me acerqué en transporte). Y el contraste «подойти к врачу» (está cerca, fuera del consultorio) vs «прийти к врачу» (está dentro) muestra que la приставка codifica la RELACIÓN espacial con el destino, no solo el movimiento. Así, el marinero de la historia «подошёл к девушке» (se acercó a ella, en la playa), luego «пришёл к ней на Рождество» (llegó a su casa), y al final «ушёл в море» (partió). Las cinco приставки cuentan las cinco fases de un viaje.",
        en: "Spanish has a single verb 'ir' for everything. Russian splits that 'ir' in TWO roots by medium — «идти» (on foot) and «ехать» (by transport) — and in FIVE phases by prefix: start (по-), arrive (при-), leave (у-), exit (вы-), approach (под-).\n\nWhat is inevitable is the pair medium+phase. Each movement is described with TWO choices: foot or transport (root), and which phase (prefix). And the contrast «подойти к врачу» (near, outside) vs «прийти к врачу» (inside) shows the prefix encodes the SPATIAL RELATION with the destination.",
      },
      table: {
        caption: {
          es: "Глаголы движения: raíz (идти/ехать) × приставка (по-/при-/у-/вы-/под-)",
          en: "Verbs of motion: root (идти/ехать) × prefix (по-/при-/у-/вы-/под-)",
        },
        headers: [
          { es: "приставка", en: "prefix" },
          { es: "a pie (идти)", en: "on foot (идти)" },
          { es: "transporte (ехать)", en: "by transport (ехать)" },
          { es: "sentido", en: "meaning" },
        ],
        rows: [
          { label: { es: "(sin, НСВ)", en: "(none, IPF)" }, cells: ["идти", "ехать", "en progreso, unidireccional"] },
          { label: { es: "по-", en: "по-" }, cells: ["пойти", "поехать", "inicio del movimiento / futuro"] },
          { label: { es: "при-", en: "при-" }, cells: ["прийти", "приехать", "llegada al destino"] },
          { label: { es: "у-", en: "у-" }, cells: ["уйти", "уехать", "salida / alejamiento"] },
          { label: { es: "вы-", en: "вы-" }, cells: ["выйти", "(выехать)", "salir de un recinto"] },
          { label: { es: "под-", en: "под-" }, cells: ["подойти", "подъехать", "acercarse a un punto"] },
        ],
      },
      examples: [
        { ru: "Я иду в университет.", es: "Voy (a pie) a la universidad.", en: "I am walking to the university." },
        { ru: "В субботу я поеду в Ростов к своей старшей сестре.", es: "El sábado iré (en transporte) a Rostov, a casa de mi hermana mayor.", en: "On Saturday I will go to Rostov, to my older sister's." },
        { ru: "Моряк пришёл к девушке на Рождество.", es: "El marinero llegó (a pie) a casa de la chica por Navidad.", en: "The sailor came to the girl's for Christmas." },
        { ru: "Матросы вышли с корабля на берег и пошли в город.", es: "Los marineros salieron del barco a la orilla y se fueron a la ciudad.", en: "The sailors came off the ship onto the shore and went to the city." },
        { ru: "Подруга подошла к уличному художнику и попросила сделать её портрет.", es: "La amiga se acercó al artista callejero y le pidió que hicera su retrato.", en: "The friend walked up to the street artist and asked him to do her portrait." },
        { ru: "Когда мы подъехали к вокзалу, поезд уже ушёл.", es: "Cuando llegamos (en transporte) a la estación, el tren ya había partido.", en: "When we drove up to the station, the train had already left." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa: «Ahora voy a la universidad (caminando)».", en: "Complete: 'I am walking to the university now'." },
          ru: "Я ___ в университет.",
          options: ["иду", "еду", "пошёл", "приехал"],
          answer: "иду",
          explanation: { es: "Regla: Para el movimiento a pie y en curso se usa «идти»: «иду», mientras que «еду» es ir en transporte.\nAsí se ve: «Я иду в университет.»", en: "Rule: For movement on foot and in progress, use «идти»: «иду», while «еду» is used for going by transport.\nLike this: 'Я иду в университет.'" },
          trap: { es: "Ojo: «Еду» sería ir en transporte y «пошёл» sería la forma perfectiva que marca el inicio de la marcha, no un desplazamiento en curso.", en: "Watch out: «Еду» would be going by transport and «пошёл» would be the perfective form marking the start of the movement, not a trip in progress." },
        },
        {
          prompt: { es: "Completa: «El marinero llegó a la ciudad (en barco)».", en: "Complete: 'The sailor arrived in the town (by boat)'." },
          ru: "Моряк ___ в город.",
          options: ["приехал", "пришёл", "поехал", "ушёл"],
          answer: "приехал",
          explanation: { es: "Regla: La llegada en transporte se dice con «приехать»: «Моряк приехал в город»; «пришёл» sería llegar a pie.\nAsí se ve: «Моряк приехал в город.»", en: "Rule: Arriving by transport is said with «приехать»: «Моряк приехал в город», while «пришёл» would be arriving on foot.\nLike this: 'Моряк приехал в город.'" },
          trap: { es: "Ojo: «Пришёл» sería llegar a pie y «ушёл» salir o marcharse; la llegada en transporte es «приехал».", en: "Watch out: «Пришёл» would be arriving on foot and «ушёл» leaving or departing; arriving by transport is «приехал»." },
        },
        {
          prompt: { es: "Completa: «Iré a Rostov mañana (en transporte)».", en: "Complete: 'I will go to Rostov tomorrow (by transport)'." },
          ru: "Я ___ в Ростов завтра.",
          options: ["приеду", "приеху", "приедешь", "приду"],
          answer: "приеду",
          explanation: { es: "Regla: «приехать» pierde la «-х-» delante de las terminaciones: «приеду, приедешь, приедут»; para ir en transporte a un sitio se usa este verbo.\nAsí se ve: «Я приеду в Ростов завтра.»", en: "Rule: «приехать» drops the «-х-» before the endings: «приеду, приедешь, приедут»; this is the verb for going somewhere by transport.\nLike this: 'Я приеду в Ростов завтра.'" },
          trap: { es: "Ojo: «приеху» no existe (la «-х-» cae), «приедешь» es segunda persona y «приду» viene de «прийти», que va a pie.", en: "Watch out: «приеху» does not exist (the «-х-» drops), «приедешь» is the second person and «приду» comes from «прийти», which goes on foot." },
        },
      ],
    },

    // ---- 4.2 Дательный (3): terminaciones + адресат (подарить/посвятить кому?) ----
    {
      id: "b2l4-dat-recipient",
      title: {
        es: "Дательный (3) · terminaciones + адресат: подарить / посвятить / дать кому?",
        en: "Dative (3) · endings + recipient: подарить / посвятить / дать кому?",
      },
      ruleStructured: {
        lead: {
          es: "El PRIMER valor del дательный падеж es el АДРЕСАТ: la persona que recibe algo o a quien se dirige una acción. «Я подарил фотоаппарат своему старшему брату» (¿a quién regalé la cámara? — брату, D.). Verbos típicos: подарить, давать/дать, посвятить, дать возможность, посоветовать, позвонить — todos rigen «кому? (Д.)». Terminaciones: m/n adj -ому/-ему, sust -у/-ю; f adj -ой/-ей, sust -е/-и; pl -ам/-ям.",
          en: "The FIRST value of the dative case is the RECIPIENT: the person who receives something. Verbs: подарить, давать/дать, посвятить, дать возможность, посоветовать, позвонить — all govern «кому? (dat.)». Endings: m/n adj -ому/-ему, noun -у/-ю; f adj -ой/-ей, noun -е/-и; pl -ам/-ям.",
        },
        points: [
          { tag: { es: "подарить кому? (Д.)", en: "подарить кому? (dat.)" }, text: { es: "«Я подарил фотоаппарат своему старшему брату» (брату, D. m). Título del урок.", en: "«Я подарил фотоаппарат своему старшему брату»." } },
          { tag: { es: "посвятить что? кому? (Д.)", en: "посвятить что? кому? (dat.)" }, text: { es: "«посвятил своей любимой жене много стихов» (жене, D. f).", en: "«посвятил своей любимой жене много стихов»." } },
          { tag: { es: "дать возможность кому? (Д.) + inf", en: "дать возможность кому? (dat.) + inf" }, text: { es: "«Родители дали мне возможность получить образование» (мне, D.).", en: "«Родители дали мне возможность получить образование»." } },
          { tag: { es: "посоветовать / советовать кому? (Д.)", en: "посоветовать кому? (dat.)" }, text: { es: "«Что вы посоветуете сделать вашему другу?» (другу, D. m).", en: "«Что вы посоветуете сделать вашему другу?»" } },
          { tag: { es: "позвонить кому? (Д.)", en: "позвонить кому? (dat.)" }, text: { es: "«позвонить в службу такси» / «позвонить другу». Llamar a alguien → D.", en: "«позвонить другу». To call someone → dat." } },
          { tag: { es: "m / n", en: "m / n" }, text: { es: "adj -ому/-ему (своему, этому, любимому, серьёзному), sust -у/-ю (брату, другу, человеку, режиссёру).", en: "adj -ому/-ему, noun -у/-ю." } },
          { tag: { es: "f", en: "f" }, text: { es: "adj -ой/-ей (своей, моей, любимой), sust -е/-и (жене, подруге, сестре, матери).", en: "adj -ой/-ей, noun -е/-и." } },
          { tag: { es: "pregunta", en: "question" }, text: { es: "кому? (¿a quién?) — dispara el dativo en los verbos de destinatario.", en: "кому? (to whom?) — triggers the dative with recipient verbs." } },
        ],
      },
      rule: {
        es: "El PRIMER valor del дательный падеж (caso 3) es el АДРЕСАТ: la persona que recibe un objeto, una acción o un mensaje. El título del урок lo condensa: «Я подарил фотоаппарат своему старшему брату» — «брату» está en dativo porque responde «кому?» (¿a quién regalé la cámara?). Los verbos que rigen dativo de destinatario son: «подарить / давать — дать что? кому?» (regalar/dar algo a alguien), «посвятить что? кому?» (dedicar algo a alguien — «посвятил своей любимой жене много стихов»), «дать возможность кому? + infinitivo» (dar a alguien la oportunidad de — «Родители дали мне возможность получить образование»), «посоветовать / советовать кому? что делать?» (aconsejar a alguien — «Что вы посоветуете сделать вашему другу?»), «позвонить / звонить кому?» (llamar por teléfono a alguien — «позвонить в службу такси», «позвонить другу»). Las terminaciones del dativo son: masculino y neutro — adjetivo -ому/-ему (своему, этому, любимому, серьёзному) y sustantivo -у/-ю (брату, другу, человеку, режиссёру, врачу); femenino — adjetivo -ой/-ей (своей, моей, любимой, вашей) y sustantivo -е/-и (жене, подруге, сестре, матери, дочери); plural -ам/-ям (друзьям, родителям). La pregunta disparadora es «кому?» (¿a quién?). La trampa del hispanohablante es triple: (1) usar el acusativo tras verbos de dar («подарил брат» en vez de «подарил брату»), calco del español «le regalé a mi hermano» donde «hermano» no se declina; (2) confundir «дать кому?» (D.) con «дать что?» (В.) — el OD va en acusativo, el destinatario en dativo: «дал возможность (В.) мне (D.)»; (3) olvidar la terminación del adjetivo posesivo («своему старшему брату» con -ому/-ему, no «своего старшего брата» genitivo).",
        en: "The FIRST value of the dative case (case 3) is the RECIPIENT. Verbs that govern the dative of recipient: подарить, давать/дать, посвятить, дать возможность, посоветовать, позвонить. Endings: m/n adj -ому/-ему, noun -у/-ю; f adj -ой/-ей, noun -е/-и; pl -ам/-ям. The trigger question is «кому?». The trap: (1) using the accusative after verbs of giving; (2) confusing «дать кому?» (dat.) with «дать что?» (acc.); (3) forgetting the possessive adjective ending.",
      },
      why: {
        es: "El español reparte el destinatario entre «a» + sustantivo sin declinar («le regalé la cámara a mi hermano») y el pronombre «le» («le di la oportunidad»). El ruso marca el destinatario DIRECTAMENTE en la terminación del sustantivo, sin preposición: «брату, жене, другу, мне, тебе». Es el mismo principio que el genitivo posesivo de Урок 3 («машина брата»), pero aquí la marca es -у/-ю/-е/-и/-ам y la función es «a quién».\n\nLo inevitable es la terminación del destinatario. Cuando das algo a alguien, esa persona va en dativo: «подарил (что? В.) фотоаппарат (кому? D.) брату». Y como el adjetivo y el posesivo se pegan al sustantivo y se declinan con él, todo el sintagma «своему старшему брату» va en dativo: «своему» (-ему), «старшему» (-ему), «брату» (-у). Por eso el título «Я подарил фотоаппарат своему старшему брату» es el emblema del урок: combina el acusativo del OD («фотоаппарат», sin declinar porque es inanimado masculino) con el dativo del destinatario («своему старшему брату»). Y «посвятить что? кому?» añade el doble régimen: OD en acusativo + destinatario en dativo («посвятил стихи (В.) жене (D.)»). La regla «кому? → Д.» es la columna vertebral del caso 3.",
        en: "Spanish splits the recipient between «a» + undeclined noun ('le regalé la cámara a mi hermano') and the pronoun «le». Russian marks the recipient DIRECTLY in the noun ending, with no preposition: «брату, жене, другу, мне». It is the same principle as the genitive possessive of Lesson 3, but the mark is -у/-ю/-е/-и/-ам and the function is 'to whom'.\n\nWhat is inevitable is the recipient ending. When you give something to someone, that person goes in the dative. And since the adjective and possessive attach to the noun and decline with it, the whole phrase «своему старшему брату» is in the dative.",
      },
      table: {
        caption: {
          es: "Дательный · адресат: кому? (подарить/посвятить/дать/посоветовать/позвонить) + terminaciones",
          en: "Dative · recipient: кому? + endings",
        },
        headers: [
          { es: "verbo", en: "verb" },
          { es: "régimen", en: "government" },
          { es: "terminación", en: "ending" },
          { es: "ejemplo", en: "example" },
        ],
        rows: [
          { label: { es: "подарить", en: "подарить" }, cells: ["что? (В.) кому? (Д.)", "m -у/-ю, adj -ому/-ему", "подарил фотоаппарат своему брату"] },
          { label: { es: "посвятить", en: "посвятить" }, cells: ["что? (В.) кому? (Д.)", "f -е/-и, adj -ой/-ей", "посвятил стихи своей жене"] },
          { label: { es: "дать возможность", en: "дать возможность" }, cells: ["кому? (Д.) + inf", "pron D.", "дали мне возможность"] },
          { label: { es: "посоветовать", en: "посоветовать" }, cells: ["кому? (Д.) + inf", "m -у", "посоветовать вашему другу"] },
          { label: { es: "позвонить", en: "позвонить" }, cells: ["кому? (Д.)", "m -у / f -е", "позвонить другу, подруге"] },
        ],
      },
      examples: [
        { ru: "Я подарил фотоаппарат своему старшему брату.", es: "Le regalé una cámara a mi hermano mayor.", en: "I gave a camera to my older brother." },
        { ru: "Поэт посвятил своей любимой жене много стихов.", es: "El poeta dedicó muchos poemas a su amada esposa.", en: "The poet dedicated many poems to his beloved wife." },
        { ru: "Родители дали мне возможность получить образование в России.", es: "Mis padres me dieron la oportunidad de estudiar en Rusia.", en: "My parents gave me the opportunity to get an education in Russia." },
        { ru: "Что вы посоветуете сделать вашему другу?", es: "¿Qué le aconsejará hacer a su amigo?", en: "What would you advise your friend to do?" },
        { ru: "Артисты поздравили его и пожелали своему любимому режиссёру здоровья.", es: "Los artistas lo felicitaron y le desearon salud a su querido director.", en: "The artists congratulated him and wished health to their beloved director." },
        { ru: "Моему серьёзному студенту нужно досрочно сдать экзамен.", es: "Mi estudiante serio tiene que examinarse antes de tiempo.", en: "My serious student needs to take the exam early." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa con «hermano».", en: "Complete with 'brother'." },
          ru: "подарил фотоаппарат своему старшему ___",
          options: ["брату", "брата", "братом", "брате"],
          answer: "брату",
          explanation: { es: "Regla: El destinatario de «подарить» responde a «кому?» y va en dativo: «подарил фотоаппарат своему старшему брату».\nAsí se ve: «подарил фотоаппарат своему старшему брату.»", en: "Rule: The recipient of «подарить» answers «кому?» (to whom?) and goes in the dative case: «подарил фотоаппарат своему старшему брату».\nLike this: 'подарил фотоаппарат своему старшему брату.'" },
          trap: { es: "Ojo: «Брата» sería genitivo y «братом» instrumental; el destinatario del regalo va en dativo: «брату».", en: "Watch out: «Брата» would be genitive and «братом» instrumental; the recipient of the gift goes in the dative case: «брату»." },
        },
        {
          prompt: { es: "Completa con «esposa».", en: "Complete with 'wife'." },
          ru: "посвятил своей любимой ___",
          options: ["жене", "жена", "жену", "женой"],
          answer: "жене",
          explanation: { es: "Regla: La persona a quien se dedica algo responde a «кому?» y va en dativo: el femenino «жена» acaba en -е, «своей любимой жене».\nAsí se ve: «Поэт посвятил своей любимой жене много стихов.»", en: "Rule: The person something is dedicated to answers «кому?» (to whom?) and goes in the dative case: the feminine «жена» ends in -е, «своей любимой жене».\nLike this: 'Поэт посвятил своей любимой жене много стихов.'" },
          trap: { es: "Ojo: «Жена» sería nominativo y «жену» acusativo; a quien se dedica el poema va en dativo: «жене».", en: "Watch out: «Жена» would be nominative and «жену» accusative; the person the poems are dedicated to goes in the dative case: «жене»." },
        },
        {
          prompt: { es: "Completa con el pronombre («yo»).", en: "Complete with the pronoun ('I')." },
          ru: "дал возможность ___ получить образование.",
          options: ["мне", "меня", "мной", "мною"],
          answer: "мне",
          explanation: { es: "Regla: El destinatario de «дать» responde a «кому?» y va en dativo: el pronombre «я» hace «мне»: «дали мне возможность».\nAsí se ve: «дал возможность мне получить образование.»", en: "Rule: The recipient of «дать» answers «кому?» (to whom?) and goes in the dative case: the pronoun «я» becomes «мне»: «дали мне возможность».\nLike this: 'дал возможность мне получить образование.'" },
          trap: { es: "Ojo: «Меня» sería acusativo o genitivo y «мной» instrumental; quien recibe la posibilidad va en dativo: «мне».", en: "Watch out: «Меня» would be accusative or genitive and «мной» instrumental; the one who receives the opportunity goes in the dative case: «мне»." },
        },
      ],
    },

    // ---- 4.3 Направление: куда? (В.4) + к кому?/к чему? (Д.3) ----
    {
      id: "b2l4-direction",
      title: {
        es: "Направление: куда? (В. 4) + к кому? / к чему? (Д. 3); подойти vs прийти",
        en: "Direction: куда? (acc. 4) + к кому? / к чему? (dat. 3); подойти vs прийти",
      },
      ruleStructured: {
        lead: {
          es: "La DIRECCIÓN del movimiento se expresa con dos preguntas. «куда? (В. 4)» rige «в/на + acusativo» para un LUGAR destino: «в деканат, в общежитие, в поликлинику, в город». «к кому? / к чему? (Д. 3)» rige «к + dativo» para una PERSONA o un PUNTO concreto: «к нашему декану, к старому другу, к зубному врачу, к Большому театру». Contraste clave: «подойти к врачу» (estar cerca, fuera) vs «прийти к врачу» (estar dentro, en el consultorio).",
          en: "The DIRECTION of motion is expressed with two questions. «куда? (acc. 4)» governs «в/на + accusative» for a PLACE destination. «к кому? / к чему? (dat. 3)» governs «к + dative» for a PERSON or a concrete POINT. Key contrast: «подойти к врачу» (near, outside) vs «прийти к врачу» (inside).",
        },
        points: [
          { tag: { es: "куда? (В. 4) — lugar", en: "куда? (acc. 4) — place" }, text: { es: "«в деканат, в общежитие, в поликлинику, в город, в Ростов, в гости, в больницу». в/на + acusativo.", en: "«в деканат, в город, в Ростов». в/на + accusative." } },
          { tag: { es: "к кому? (Д. 3) — persona", en: "к кому? (dat. 3) — person" }, text: { es: "«к нашему декану, к старому другу, к зубному врачу, к своей любимой артистке, к уличному художнику». к + Д.", en: "«к нашему декану, к другу». к + dat." } },
          { tag: { es: "к чему? (Д. 3) — punto/edificio", en: "к чему? (dat. 3) — point" }, text: { es: "«к Большому театру, к старому зданию, к новой школе, к цветочному киоску, к остановке». к + Д.", en: "«к Большому театру, к киоску». к + dat." } },
          { tag: { es: "m/n Д.", en: "m/n dat." }, text: { es: "adj -ому/-ему (нашему, старому, Большому, уличному), sust -у/-ю (декану, другу, врачу, театру).", en: "adj -ому/-ему, noun -у/-ю." } },
          { tag: { es: "f Д.", en: "f dat." }, text: { es: "adj -ой/-ей (любимой, школьной, первой), sust -е/-и (артистке, подруге, учительнице, кассе).", en: "adj -ой/-ей, noun -е/-и." } },
          { tag: { es: "подойти vs прийти", en: "подойти vs прийти" }, text: { es: "«подошёл к врачу» = está cerca, fuera; «пришёл к врачу» = está dentro, en el consultorio. «подъехали к городу» (cerca) vs «приехали в город» (dentro).", en: "«подошёл к врачу» = near, outside; «пришёл к врачу» = inside." } },
        ],
      },
      rule: {
        es: "La DIRECCIÓN del movimiento se expresa con dos preguntas y dos casos. «куда? (В. 4)» describe el destino como un LUGAR y rige «в/на + acusativo»: «иду в деканат, в общежитие, в поликлинику, в город, в Ростов, в гости, в больницу» — el lugar es un recinto al que se entra, en acusativo (sin preposición, con «в» o «на»: «в город» pero «на концерт», «на работу», «на выставку»). «к кому? / к чему? (Д. 3)» describe el destino como una PERSONA o un PUNTO concreto y rige «к + dativo»: «иду к нашему декану, к старому другу, к зубному врачу, к своей любимой артистке, к уличному художнику» (personas) y «подошёл к Большому театру, к старому зданию, к новой школе, к цветочному киоску, к автобусной остановке» (puntos/edificios). Las terminaciones del dativo tras «к» son: m/n adjetivo -ому/-ему (нашему, старому, Большому, уличному, цветочному) y sustantivo -у/-ю (декану, другу, врачу, театру, зданию, киоску); f adjetivo -ой/-ей (любимой, школьной, первой, театральной) y sustantivo -е/-и (артистке, подруге, учительнице, кассе, остановке). El contraste decisivo del урок es «подойти к» vs «прийти к»: «Антон подошёл к врачу» significa que está cerca del médico, FUERA del consultorio (se ha acercado); «Антон пришёл к врачу» significa que está DENTRO, en el consultorio (ha llegado). Igual con el transporte: «Друзья подъехали к городу» (están cerca, en las afueras) vs «Друзья приехали в город» (están dentro). La trampa del hispanohablante es usar «в + В.» para personas («иду в друга» en vez de «к другу»): las personas siempre van con «к + Д.», los lugares con «в/на + В.». Y la trampa inversa: confundir «подойти» (acercarse, proceso) con «прийти» (llegar, resultado).",
        en: "The DIRECTION of motion is expressed with two questions and two cases. «куда? (acc. 4)» describes the destination as a PLACE and governs «в/на + accusative». «к кому? / к чему? (dat. 3)» describes the destination as a PERSON or POINT and governs «к + dative». Dative endings after «к»: m/n adj -ому/-ему, noun -у/-ю; f adj -ой/-ей, noun -е/-и. The decisive contrast is «подойти к» (near, outside) vs «прийти к» (inside). The trap: using «в + acc.» for persons (persons always take «к + dat.»); confusing «подойти» (approach) with «прийти» (arrive).",
      },
      why: {
        es: "El español usa «a» para todo destino: «voy a la facultad», «voy al médico», «voy a casa de mi amigo». Una sola preposición para lugar y persona. El ruso las separa según la NATURALEZA del destino: si es un LUGAR (recinto que se entra), «в/на + acusativo» — «в университет, в город, в Ростов»; si es una PERSONA o un PUNTO concreto, «к + dativo» — «к другу, к врачу, к Большому театру, к остановке».\n\nLo inevitable es la oposición «в + В.» vs «к + Д.». Vas «в университет» (lugar) pero «к другу» (persona); vas «в город» (lugar) pero «к Большому театру» (punto nombrado, tratado como referencia). Y el dativo tras «к» marca a la persona o el punto al que te acercas o llegas. La segunda distinción, «подойти к» vs «прийти к», codifica la FASE espacial: «подойти» es acercarse (aún fuera), «прийти» es haber llegado (dentro). «Антон подошёл к врачу» = está en la sala de espera, al lado del médico; «Антон пришёл к врачу» = ya está en el consultorio, dentro. Es el mismo eje de fases que las приставки (под- = acercarse, при- = llegar), aplicado a la relación espacial con el destino. Así, «подъехали к Киевскому вокзалу» (llegaron cerca, en coche) dispara la understanding de que el tren «ya ушёл» (ya había partido): la fase «под-» no implica haber entrado.",
        en: "Spanish uses «a» for every destination. Russian separates by the NATURE of the destination: if a PLACE (an enclosure one enters), «в/на + accusative»; if a PERSON or a concrete POINT, «к + dative».\n\nWhat is inevitable is the opposition «в + acc.» vs «к + dat.». And the dative after «к» marks the person or point you approach or arrive at. The second distinction, «подойти к» vs «прийти к», encodes the SPATIAL PHASE: «подойти» is to approach (still outside), «прийти» is to have arrived (inside).",
      },
      table: {
        caption: {
          es: "Направление: куда? (в/на + В. 4, lugar) vs к кому?/к чему? (к + Д. 3, persona/punto); подойти vs прийти",
          en: "Direction: куда? (в/на + acc.) vs к кому? (к + dat.); подойти vs прийти",
        },
        headers: [
          { es: "pregunta", en: "question" },
          { es: "preposición + caso", en: "prep + case" },
          { es: "terminación", en: "ending" },
          { es: "ejemplo", en: "example" },
        ],
        rows: [
          { label: { es: "куда? (lugar)", en: "куда? (place)" }, cells: ["в / на + В. 4", "В. (-у/-ю/-а/-я)", "иду в деканат, в город, в Ростов"] },
          { label: { es: "к кому? (persona m)", en: "к кому? (person m)" }, cells: ["к + Д. 3", "m adj -ому/-ему, sust -у/-ю", "к нашему декану, к старому другу"] },
          { label: { es: "к кому? (persona f)", en: "к кому? (person f)" }, cells: ["к + Д. 3", "f adj -ой/-ей, sust -е/-и", "к своей любимой артистке"] },
          { label: { es: "к чему? (punto)", en: "к чему? (point)" }, cells: ["к + Д. 3", "m/n -у/-ю", "к Большому театру, к киоску"] },
          { label: { es: "contraste", en: "contrast" }, cells: ["подойти к (cerca) / прийти к (dentro)", "—", "подошёл к врачу / пришёл к врачу"] },
        ],
      },
      examples: [
        { ru: "Я пойду к зубному врачу.", es: "Iré al dentista.", en: "I will go to the dentist." },
        { ru: "В субботу я поеду в Ростов к своей старшей сестре.", es: "El sábado iré a Rostov, a casa de mi hermana mayor.", en: "On Saturday I will go to Rostov, to my older sister's." },
        { ru: "На Арбате подруга подошла к уличному художнику.", es: "En el Arbat la amiga se acercó al artista callejero.", en: "On the Arbat the friend walked up to the street artist." },
        { ru: "Когда мы подъехали к Киевскому вокзалу, поезд уже ушёл.", es: "Cuando llegamos a la estación de Kiev, el tren ya había partido.", en: "When we drove up to Kievsky station, the train had already left." },
        { ru: "Антон подошёл к врачу (стоит около врача).", es: "Antón se acercó al médico (está al lado del médico).", en: "Anton walked up to the doctor (stands near the doctor)." },
        { ru: "Антон пришёл к врачу (находится в кабинете врача).", es: "Antón llegó al médico (está en el consultorio).", en: "Anton came to the doctor (is in the doctor's office)." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa con «médico».", en: "Complete with 'doctor'." },
          ru: "пойду к зубному ___",
          options: ["врачу", "врач", "врача", "врачом"],
          answer: "врачу",
          explanation: { es: "Regla: Para ir adonde está una persona se usa «к» más dativo, no «в»: el masculino «врач» acaba en -у, «к зубному врачу».\nAsí se ve: «пойду к зубному врачу.»", en: "Rule: To go to where a person is, use «к» plus the dative case, not «в»: the masculine «врач» ends in -у, «к зубному врачу».\nLike this: 'пойду к зубному врачу.'" },
          trap: { es: "Ojo: Las personas van con «к» más dativo, no con «в»; «врача» sería acusativo, la forma de los lugares con «в».", en: "Watch out: People take «к» plus the dative case, not «в»; «врача» would be accusative, the form used with «в» for places." },
        },
        {
          prompt: { es: "Completa con «Rostov».", en: "Complete with 'Rostov'." },
          ru: "поеду в ___ к сестре.",
          options: ["Ростов", "Ростову", "Ростова", "Ростовом"],
          answer: "Ростов",
          explanation: { es: "Regla: Para decir adónde se va, «в» lleva acusativo y el masculino inanimado «Ростов» no cambia: «поеду в Ростов».\nAsí se ve: «поеду в Ростов к сестре.»", en: "Rule: To say where to, «в» takes the accusative case and the inanimate masculine «Ростов» does not change: «поеду в Ростов».\nLike this: 'поеду в Ростов к сестре.'" },
          trap: { es: "Ojo: «Ростову» sería dativo, la forma que pide «к»; con «в» y sentido de dirección el lugar va en acusativo, igual al nominativo: «в Ростов».", en: "Watch out: «Ростову» would be the dative form required by «к»; with «в» meaning direction, the place goes in the accusative case, identical to the nominative: «в Ростов»." },
        },
        {
          prompt: { es: "Completa con el verbo de movimiento.", en: "Complete with the motion verb." },
          ru: "Антон ___ к врачу на приём.",
          options: ["пришёл", "подошёл", "ушёл", "вышел"],
          answer: "пришёл",
          explanation: { es: "Regla: «Пришёл к врачу» dice que se llegó y está dentro del consultorio; «подошёл» sería que solo se acercó y sigue fuera.\nAsí se ve: «Антон пришёл к врачу на приём.»", en: "Rule: «Пришёл к врачу» says that someone arrived and is inside the office, while «подошёл» would mean they only walked up and are still outside.\nLike this: 'Антон пришёл к врачу на приём.'" },
          trap: { es: "Ojo: «Подошёл» diría que Antón solo se acercó y sigue fuera, y «ушёл» o «вышел» que se fue o salió; para llegar a la consulta hace falta «пришёл».", en: "Watch out: «Подошёл» would mean Anton only walked up and is still outside, and «ушёл» or «вышел» that he left or went out; to arrive at the office «пришёл» is needed." },
        },
      ],
    },

    // ---- 4.4 Место движения: по + Д. 3 (гулять/ездить/кататься по чему?) ----
    {
      id: "b2l4-motion-route",
      title: {
        es: "Место движения: по + Д. 3 (гулять / ездить / кататься по городу)",
        en: "Place of motion: по + dat. 3 (to walk / ride / drive around)",
      },
      ruleStructured: {
        lead: {
          es: "El QUINTO valor del dativo es el LUGAR DE MOVIMIENTO: «по + Д. 3» responde «где? по какому? по какой?» y describe movimiento A LO LARGO o ALREDEDOR de un espacio. «гулять / ходить / ездить / кататься / бродить + по + Д.»: «гуляли по зимнему городу», «катаемся по вечерней Москве», «идём по Невскому проспекту». Contraste con Урок 1: «жить / быть в городе (П. 6)» = estar; «ходить по городу (Д. 3)» = moverse por.",
          en: "The FIFTH value of the dative is the PLACE OF MOTION: «по + dat. 3» answers «где? по какому? по какой?» and describes motion ALONG or AROUND a space. Contrast with Lesson 1: «жить в городе (prep. 6)» = to be; «ходить по городу (dat. 3)» = to move around.",
        },
        points: [
          { tag: { es: "по + Д. 3", en: "по + dat. 3" }, text: { es: "«по городу, по родному городу, по Петербургу, по Москве, по улице, по проспекту, по берегу моря».", en: "«по городу, по Петербургу, по Москве, по улице»." } },
          { tag: { es: "verbos de movimiento", en: "motion verbs" }, text: { es: "гулять, ходить, ездить, кататься, бродить, идти + по + Д.: «гуляли по зимнему городу», «катаемся по вечерней Москве».", en: "гулять, ходить, ездить, кататься, бродить + по + dat." } },
          { tag: { es: "m/n Д. tras по", en: "m/n dat. after по" }, text: { es: "adj -ому/-ему (зимнему, родному, вечернему, шумному), sust -у/-ю (городу, Петербургу, проспекту, берегу).", en: "adj -ому/-ему, noun -у/-ю." } },
          { tag: { es: "f Д. tras по", en: "f dat. after по" }, text: { es: "adj -ой/-ей (вечерней, центральной, торговой), sust -е/-и (Москве, улице, Тверской).", en: "adj -ой/-ей, noun -е/-и." } },
          { tag: { es: "preguntas", en: "questions" }, text: { es: "где? (¿por dónde?), по какому? (m), по какой? (f). «Пойдём по Невскому проспекту».", en: "где?, по какому? (m), по какой? (f)." } },
          { tag: { es: "contraste estar/moverse", en: "contrast be/move" }, text: { es: "«жить в городе (П.6)» / «быть на улице (П.6)» = estar; «ходить по городу (Д.3)» / «гулять по улице (Д.3)» = moverse por.", en: "«жить в городе (prep.)» = be; «ходить по городу (dat.)» = move around." } },
        ],
      },
      rule: {
        es: "El QUINTO valor del дательный падеж es el LUGAR DE MOVIMIENTO, construido con «по + Д. 3». La preposición «по» rige dativo y responde «где? по какому? по какой?» (¿por dónde?), describiendo un movimiento que se extiende A LO LARGO de un espacio (una calle, un prospecto) o ALREDEDOR de él (una ciudad, un barrio). Los verbos típicos son los de movimiento y paseo: «гулять» (pasear), «ходить / ездить» (ir/ir en transporte, multidireccionales), «кататься» (dar vueltas, pasear en vehículo), «бродить» (vagar), «идти» (caminar por una calle). Ejemplos del libro: «Зимой студенты были в Петербурге (П.6). Они долго гуляли по зимнему городу (Д.3)», «Мы с другом часто катаемся на машине по вечерней Москве (Д.3)», «Пойдём по Невскому проспекту», «бродили по берегу моря», «Идите прямо, по Тверской улице», «Поедем по Ленинскому проспекту», «вверх по эскалатору», «налево по коридору». Las terminaciones del dativo tras «по» son: m/n adjetivo -ому/-ему (зимнему, родному, вечернему, шумному, торговому) y sustantivo -у/-ю (городу, Петербургу, проспекту, берегу, коридору, эскалатору); f adjetivo -ой/-ей (вечерней, центральной, торговой) y sustantivo -е/-и (Москве, улице, Тверской). El contraste decisivo es con Урок 1: los verbos de ESTANCIA («жить, быть, работать, бывать, учиться») rigen «в/на + П. 6» (¿dónde estás? — «живу в Москве»), mientras que los verbos de MOVIMIENTO («ходить, ездить, гулять, кататься, бродить») rigen «по + Д. 3» (¿por dónde te mueves? — «гуляю по Москве»). La trampa del hispanohablante es usar «por + acusativo» o «в + П.» para el movimiento: «гуляю в городе» (П.) en vez de «гуляю по городу» (Д.); y confundir las terminaciones del dativo (-у/-ю/-е/-и) con las del preposicional (-е/-и) de Урок 1. Regla: «гулять/ходить/ездить/кататься + по + Д.» para el movimiento extendido; «жить/быть + в/на + П.» para la estancia.",
        en: "The FIFTH value of the dative case is the PLACE OF MOTION, built with «по + dat. 3». The preposition «по» governs the dative and answers «где? по какому? по какой?», describing motion ALONG or AROUND a space. Typical verbs: гулять, ходить, ездить, кататься, бродить, идти. Dative endings after «по»: m/n adj -ому/-ему, noun -у/-ю; f adj -ой/-ей, noun -е/-и. The decisive contrast is with Lesson 1: verbs of STAY («жить, быть») govern «в/на + prep. 6», while verbs of MOTION («ходить, гулять») govern «по + dat. 3». The trap: using «в + prep.» for motion; confusing dative endings with prepositional ones.",
      },
      why: {
        es: "El español usa «por» para el movimiento y «en» para la estancia: «paseo POR la ciudad» vs «vivo EN la ciudad». El ruso refleja esa misma oposición pero con dos casos distintos del mismo paradigma: «гулять ПО + Д.» (movimiento) frente a «жить В + П.» (estancia). «по» significa «a lo largo de / por toda la superficie de», y por eso rige dativo: el movimiento se reparte por el espacio.\n\nLo inevitable es la oposición «по + Д.» vs «в/на + П.». «Студенты были в Петербурге (П.6)» describe dónde estaban (estancia); «гуляли по зимнему городу (Д.3)» describe cómo se movieron por ese espacio (movimiento). La misma oposición aparece con «жить в Москве» (vivo en Moscú) vs «кататься по вечерней Москве» (doy vueltas por la Moscú nocturna). Y el dativo tras «по» tiene sus propias terminaciones, distintas del preposicional: m/n -у/-ю (por городу, по проспекту) frente a -е del preposicional (в городе, на проспекте); f -е/-и (по Москве, по улице) que coincide formalmente con el preposicional f pero corresponde a otro caso. Así, el Урок 4 cierra el círculo espacial: «где?» (estancia, П.6) vs «куда?» (dirección, В.4) vs «по какому?» (movimiento extendido, Д.3) — tres preguntas, tres casos, tres fases de la relación con el espacio.",
        en: "Spanish uses «por» for motion and «en» for stay. Russian reflects that same opposition but with two distinct cases: «гулять ПО + dat.» (motion) vs «жить В + prep.» (stay). «по» means 'along / over the surface of', and so governs the dative.\n\nWhat is inevitable is the opposition «по + dat.» vs «в/на + prep.». «Студенты были в Петербурге (prep.)» describes where they were; «гуляли по зимнему городу (dat.)» describes how they moved through that space. The Урок 4 closes the spatial circle: «где?» (stay, prep.6) vs «куда?» (direction, acc.4) vs «по какому?» (extended motion, dat.3).",
      },
      table: {
        caption: {
          es: "Место движения: по + Д. 3 (гулять/ездить/кататься по чему?) vs estar в/на + П. 6",
          en: "Place of motion: по + dat. 3 vs stay в/на + prep. 6",
        },
        headers: [
          { es: "tipo", en: "type" },
          { es: "construcción", en: "construction" },
          { es: "caso/terminación", en: "case/ending" },
          { es: "ejemplo", en: "example" },
        ],
        rows: [
          { label: { es: "movimiento по + Д.", en: "motion по + dat." }, cells: ["гулять/ездить/кататься + по + Д. 3", "m/n -у/-ю, f -е/-и", "гуляли по зимнему городу"] },
          { label: { es: "movimiento (f)", en: "motion (f)" }, cells: ["кататься по + Д. 3", "f adj -ой/-ей, sust -е/-и", "катаемся по вечерней Москве"] },
          { label: { es: "calle (m)", en: "street (m)" }, cells: ["идти по + Д. 3", "m -ому/-ему, -у/-ю", "идём по Невскому проспекту"] },
          { label: { es: "estancia (П.6)", en: "stay (prep.6)" }, cells: ["жить/быть + в/на + П. 6", "П. -е/-и", "жить в Москве, быть в Петербурге"] },
          { label: { es: "contraste", en: "contrast" }, cells: ["по + Д. vs в/на + П.", "—", "гулять по городу / жить в городе"] },
        ],
      },
      examples: [
        { ru: "Студенты долго гуляли по зимнему городу.", es: "Los estudiantes pasearon mucho por la ciudad invernal.", en: "The students walked for a long time around the winter city." },
        { ru: "Мы часто катаемся на машине по вечерней Москве.", es: "A menudo damos vueltas en coche por la Moscú nocturna.", en: "We often drive around evening Moscow." },
        { ru: "Пойдём по Невскому проспекту.", es: "Vamos por la avenida Nevski.", en: "Let's walk along Nevsky Prospect." },
        { ru: "Они бродили по берегу моря.", es: "Vagaban por la orilla del mar.", en: "They wandered along the seashore." },
        { ru: "Идите прямо, по Тверской улице.", es: "Vaya recto, por la calle Tverskaya.", en: "Go straight, along Tverskaya street." },
        { ru: "Моряк шёл по шумной торговой улице.", es: "El marinero caminaba por la ruidosa calle comercial.", en: "The sailor walked along the noisy commercial street." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa con «ciudad».", en: "Complete with 'city'." },
          ru: "гуляли по зимнему ___",
          options: ["городу", "город", "городе", "городом"],
          answer: "городу",
          explanation: { es: "Regla: Para decir por dónde se mueve alguien se usa «по» más dativo: el masculino «город» acaba en -у, «по зимнему городу».\nAsí se ve: «гуляли по зимнему городу.»", en: "Rule: To say where around someone moves, use «по» plus the dative case: the masculine «город» ends in -у, «по зимнему городу».\nLike this: 'гуляли по зимнему городу.'" },
          trap: { es: "Ojo: «Городе» sería preposicional, la forma de estar en un sitio («в городе»); para el recorrido «по» pide dativo: «городу».", en: "Watch out: «Городе» would be prepositional, the form for being somewhere («в городе»); for moving around, «по» requires the dative case: «городу»." },
        },
        {
          prompt: { es: "Completa con «Moscú».", en: "Complete with 'Moscow'." },
          ru: "катаемся по вечерней ___",
          options: ["Москве", "Москва", "Москву", "Москвой"],
          answer: "Москве",
          explanation: { es: "Regla: Para el recorrido se usa «по» más dativo: el femenino «Москва» acaba en -е, «по вечерней Москве».\nAsí se ve: «катаемся по вечерней Москве.»", en: "Rule: For moving around, use «по» plus the dative case: the feminine «Москва» ends in -е, «по вечерней Москве».\nLike this: 'катаемся по вечерней Москве.'" },
          trap: { es: "Ojo: «Москву» sería acusativo, la forma de dirección con «в» («в Москву»); para el recorrido «по» pide dativo: «Москве».", en: "Watch out: «Москву» would be accusative, the direction form used with «в» («в Москву»); for moving around, «по» requires the dative case: «Москве»." },
        },
        {
          prompt: { es: "Completa con la preposición.", en: "Complete with the preposition." },
          ru: "живу ___ Москве.",
          options: ["в", "по", "к", "на"],
          answer: "в",
          explanation: { es: "Regla: Con «живу» se dice dónde se está y para estar «в» lleva preposicional: «в Москве»; «по» sería para el recorrido.\nAsí se ve: «живу в Москве.»", en: "Rule: With «живу» you say where you are, and for being somewhere «в» takes the prepositional case: «в Москве», while «по» would be for moving around.\nLike this: 'живу в Москве.'" },
          trap: { es: "Ojo: «По Москве» serviría para el recorrido («гулять по Москве»); «живу» habla de estar en un sitio, así que hace falta «в Москве».", en: "Watch out: «По Москве» would be for moving around («гулять по Москве»); «живу» is about being somewhere, so «в Москве» is needed." },
        },
      ],
    },

    // ---- 4.5 Дательный: edad + necesidad (нужно/надо) + estado (понравиться кому?) ----
    {
      id: "b2l4-dat-age-need-feeling",
      title: {
        es: "Дательный (3) · edad (кому? 45 лет) + necesidad (кому? надо/нужно) + gustar (понравиться кому?)",
        en: "Dative (3) · age + necessity (надо/нужно) + to like (понравиться кому?)",
      },
      ruleStructured: {
        lead: {
          es: "Tres valores del dativo comparten la noción de EXPERIENCIADOR. EDAD: «кому? (Д.) + N лет/года» — «Вашему мужу 45 лет», «младшей дочери 19 лет». NECESIDAD: «кому? (Д.) + надо / нужно + infinitivo» — «Этому человеку нужно бросить курить». ESTADO/SENTIMIENTO: «понравиться кому? (Д.)» — «торт понравился и Ивану, и его жене». El dativo marca a quién le incumbe la edad, la necesidad o el gusto.",
          en: "Three dative values share the notion of EXPERIENCER. AGE: «кому? (dat.) + N лет». NECESSITY: «кому? (dat.) + надо/нужно + infinitive». STATE/FEELING: «понравиться кому? (dat.)». The dative marks whom the age, necessity or liking concerns.",
        },
        points: [
          { tag: { es: "edad: кому? N лет", en: "age: кому? N лет" }, text: { es: "«Вашему мужу 45 лет», «младшей дочери 19 лет», «старшей дочери 23 года». Noun(Д.) + N лет.", en: "«Вашему мужу 45 лет». Noun(dat.) + N лет." } },
          { tag: { es: "исполниться кому?", en: "исполниться кому?" }, text: { es: "«исполнилось 85 лет» (a alguien, D. implícito): «Ему исполнилось 85 лет».", en: "«Ему исполнилось 85 лет»." } },
          { tag: { es: "нужно / надо + inf", en: "нужно / надо + inf" }, text: { es: "«Этому человеку нужно бросить курить», «Моему другу надо заниматься спортом», «младшей дочери нужно много заниматься».", en: "«Этому человеку нужно бросить курить»." } },
          { tag: { es: "понравиться кому?", en: "понравиться кому?" }, text: { es: "«Торт понравился и Ивану Ивановичу, и его жене». gustar → D. del experimentador.", en: "«Торт понравился Ивану». to like → dat." } },
          { tag: { es: "pasado/futuro", en: "past/future" }, text: { es: "«надо / нужно было» (pasado), «надо / нужно будет» (futuro): «нужно было позвонить».", en: "«надо / нужно было» (past), «надо / нужно будет» (future)." } },
          { tag: { es: "m/n Д.", en: "m/n dat." }, text: { es: "adj -ому/-ему (этому, моему, серьёзному, младшему, старшему), sust -у/-ю (мужу, другу, человеку, зятю).", en: "adj -ому/-ему, noun -у/-ю." } },
          { tag: { es: "f Д.", en: "f dat." }, text: { es: "adj -ой/-ей (младшей, старшей, вашей), sust -е/-и (дочери, жене, подруге).", en: "adj -ой/-ей, noun -е/-и." } },
        ],
      },
      rule: {
        es: "Tres valores del дательный падеж comparten la noción de EXPERIENCIADOR — la persona a quien le incumbe la edad, la necesidad o el sentimiento. EDAD: se construye «кому? (Д.) + N + лет/года/год», con el experimentador en dativo y el numeral en nominativo: «Вашему мужу 45 лет» (a tu marido [le] 45 años), «Вашей младшей дочери 19 лет», «Вашей старшей дочери 23 года» (23 → «года» por la regla 2-4), «Ему исполнилось 85 лет» (cumplió 85). Es la traducción literal del español «mi marido tiene 45 años»: el ruso no tiene verbo «tener» para la edad, así que pone al experimentador en dativo y deja el numeral en nominativo sin verbo, o usa «исполниться» (3 sg neutro). NECESIDAD: «кому? (Д.) + надо / нужно + infinitivo» — «Этому человеку нужно бросить курить», «Моему другу надо заниматься спортом», «Вашей младшей дочери нужно много заниматься, потому что скоро у неё будут экзамены», «её мужу нужно много работать». En pasado y futuro: «надо / нужно было + inf», «надо / нужно будет + inf». ESTADO/SENTIMIENTO: el verbo «понравиться» (gustar) rige dativo del experimentador — «Лимонный торт, который очень понравился и Ивану Ивановичу, и его молодой жене, и вашему мужу». Igual que el español «a Juan le gustó el pastel», el ruso pone a Juan en dativo («Ивану») y el pastel en nominativo («торт понравился»). Las terminaciones son las generales del dativo: m/n adjetivo -ому/-ему (этому, моему, серьёзному, младшему, старшему, дорогому) y sustantivo -у/-ю (мужу, другу, человеку, зятю, учителю, дяде); f adjetivo -ой/-ей (младшей, старшей, вашей, моей) y sustantivo -е/-и (дочери, жене, подруге, матери). La trampa del hispanohablante es triple: (1) edad con nominativo («муж 45 лет» sin dativo) o con «иметь» («муж имеет 45 лет» — no existe); (2) necesidad con nominativo («человек нужно» en vez de «человеку нужно»); (3) gustar con acusativo («торт понравил Иван» en vez de «торт понравился Ивану» — el experimentador va en D., el objeto gustado en nom.).",
        en: "Three dative values share the notion of EXPERIENCER. AGE: «кому? (dat.) + N + лет/года» — «Вашему мужу 45 лет». NECESSITY: «кому? (dat.) + надо/нужно + infinitive». STATE/FEELING: «понравиться кому? (dat.)». Endings: m/n adj -ому/-ему, noun -у/-ю; f adj -ой/-ей, noun -е/-и. The trap: (1) age with nominative or 'иметь'; (2) necessity with nominative; (3) 'to like' with accusative (the experiencer is dat., the liked object is nom.).",
      },
      why: {
        es: "El español reparte estas tres nociones entre tres verbos: «tener» (edad: «mi marido tiene 45»), «tener que / hacer falta» (necesidad: «mi amigo tiene que hacer deporte»), y «gustar» con «le» (sentimiento: «a Juan le gustó el pastel»). El ruso unifica las tres bajo el dativo del EXPERIENCIADOR, sin verbo «tener»: la edad es «мужу 45 лет» (al marido, 45 años — el numeral cuelga solo en nominativo); la necesidad es «другу надо заниматься» (al amigo, hay que); el gusto es «торт понравился Ивану» (el pastel gustó a Iván).\n\nLo inevitable es el dativo del experimentador. En las tres construcciones la persona va en dativo porque «le» incumbe la edad, la obligación o el sentimiento. Es el mismo principio que el destinatario de la sub-tarjeta 4.2 («подарил брату»), pero extendido a estados y sentimientos. Y la ausencia de verbo «tener» es estructural: el ruso prefiere dejar el numeral en nominativo («мужу 45 лет») o usar el impersonal «исполниться» («ему исполнилось 85 лет»). Para la necesidad, «надо / нужно» son impersonales: el que necesita va en dativo, la acción en infinitivo («другу нужно заказать такси»). Y «понравиться» es el espejo exacto del español «gustar»: «a Juan le gustó el pastel» = «Ивану понравился торт» — mismo dativo del experimentador, mismo nominativo del objeto. Por eso el matemico del diálogo sabe que «торт понравился и Ивану Ивановичу, и его жене»: el pastel gusta a varios, todos en dativo.",
        en: "Spanish splits these three notions among three verbs: 'tener' (age), 'tener que' (necessity), and 'gustar' with «le» (feeling). Russian unifies all three under the dative of the EXPERIENCER, with no verb 'to have'.\n\nWhat is inevitable is the dative of the experiencer. In all three constructions the person goes in the dative because the age, obligation or feeling 'concerns' them. And the absence of a 'have' verb is structural: Russian prefers to leave the numeral in the nominative or use the impersonal «исполниться».",
      },
      table: {
        caption: {
          es: "Дательный · experimentador: edad (кому? N лет) + necesidad (кому? надо/нужно) + gustar (понравиться кому?)",
          en: "Dative · experiencer: age + necessity + to like",
        },
        headers: [
          { es: "valor", en: "value" },
          { es: "construcción", en: "construction" },
          { es: "caso", en: "case" },
          { es: "ejemplo", en: "example" },
        ],
        rows: [
          { label: { es: "edad", en: "age" }, cells: ["кому? (Д.) + N лет/года", "experimentador Д.", "Вашему мужу 45 лет."] },
          { label: { es: "cumplir", en: "to turn" }, cells: ["кому? (Д.) исполнилось N лет", "Д. + 3 sg neutro", "Ему исполнилось 85 лет."] },
          { label: { es: "necesidad", en: "necessity" }, cells: ["кому? (Д.) надо/нужно + inf", "experimentador Д.", "Этому человеку нужно бросить курить."] },
          { label: { es: "gustar", en: "to like" }, cells: ["что? (И.) понравилось кому? (Д.)", "objeto nom. + Д.", "Торт понравился Ивану."] },
          { label: { es: "pasado/futuro", en: "past/future" }, cells: ["надо/нужно было/будет + inf", "—", "Нужно было позвонить."] },
        ],
      },
      examples: [
        { ru: "Вашему мужу 45 лет.", es: "Su marido tiene 45 años.", en: "Your husband is 45 years old." },
        { ru: "Вашей младшей дочери 19 лет.", es: "Su hija menor tiene 19 años.", en: "Your younger daughter is 19." },
        { ru: "Этому человеку нужно бросить курить.", es: "Esta persona tiene que dejar de fumar.", en: "This person needs to quit smoking." },
        { ru: "Моему другу надо заниматься спортом.", es: "Mi amigo tiene que hacer deporte.", en: "My friend needs to do sport." },
        { ru: "Лимонный торт очень понравился и Ивану Ивановичу, и его жене.", es: "La tarta de limón le gustó mucho tanto a Iván Ivánovich como a su esposa.", en: "The lemon cake was very much liked by both Ivan Ivanovich and his wife." },
        { ru: "Ему исполнилось 85 лет.", es: "Cumplió 85 años.", en: "He turned 85." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa con «esposo».", en: "Complete with 'husband'." },
          ru: "Вашему ___ 45 лет.",
          options: ["мужу", "муж", "мужа", "мужем"],
          answer: "мужу",
          explanation: { es: "Regla: Para decir la edad, la persona va en dativo y sin verbo: el masculino «муж» acaba en -у, «Вашему мужу 45 лет».\nAsí se ve: «Вашему мужу 45 лет.»", en: "Rule: To state an age, the person goes in the dative case and no verb is used: the masculine «муж» ends in -у, «Вашему мужу 45 лет».\nLike this: 'Вашему мужу 45 лет.'" },
          trap: { es: "Ojo: «Муж» sería nominativo, la forma del sujeto; en ruso el que tiene la edad va en dativo y no se usa verbo.", en: "Watch out: «Муж» would be nominative, the form of the subject; in Russian, the person whose age it is goes in the dative case and no verb is used." },
        },
        {
          prompt: { es: "Completa con el posesivo («mi»).", en: "Complete with the possessive ('my')." },
          ru: "___ другу надо заниматься спортом.",
          options: ["Моему", "Мой", "Моего", "Моим"],
          answer: "Моему",
          explanation: { es: "Regla: Para la necesidad, la persona va en dativo y detrás van «надо» o «нужно» más el infinitivo: «Моему другу надо заниматься спортом».\nAsí se ve: «Моему другу надо заниматься спортом.»", en: "Rule: To express need, the person goes in the dative case, followed by «надо» or «нужно» plus the infinitive: «Моему другу надо заниматься спортом».\nLike this: 'Моему другу надо заниматься спортом.'" },
          trap: { es: "Ojo: «Мой» sería nominativo, la forma del sujeto; «надо» pide la persona en dativo, así que el posesivo es «Моему».", en: "Watch out: «Мой» would be nominative, the form of the subject; «надо» requires the person in the dative case, so the possessive is «Моему»." },
        },
        {
          prompt: { es: "Completa con «Iván».", en: "Complete with 'Ivan'." },
          ru: "Торт понравился ___",
          options: ["Ивану", "Иван", "Ивана", "Иваном"],
          answer: "Ивану",
          explanation: { es: "Regla: Con «понравился», la persona que gusta va en dativo y la cosa queda en nominativo: «Торт понравился Ивану».\nAsí se ve: «Торт понравился Ивану.»", en: "Rule: With «понравился», the person who likes something goes in the dative case and the thing stays in the nominative: «Торт понравился Ивану».\nLike this: 'Торт понравился Ивану.'" },
          trap: { es: "Ojo: «Иван» sería nominativo, el sujeto; aquí lo que gusta es «торт», así que Iván va en dativo: «Ивану».", en: "Watch out: «Иван» would be nominative, the subject; here the thing liked is «торт», so Ivan goes in the dative case: «Ивану»." },
        },
      ],
    },

    // ---- 4.6 Дательный: tema (по + Д.) + свой Д. + который Д. ----
    {
      id: "b2l4-dat-theme-svoj-kotoryj",
      title: {
        es: "Дательный (3) · tema (по + Д.) + «свой» Д. + «который» Д.",
        en: "Dative (3) · theme (по + dat.) + «свой» dat. + «который» dat.",
      },
      ruleStructured: {
        lead: {
          es: "El SEXTO valor del dativo es la DEFINICIÓN DE OBJETO / TEMA: «по + Д.» — «экзамен по общей физике», «лекция по русскому искусству», «упражнение по русской грамматике». Además, «свой» se declina en dativo (своему m/n, своей f, своим pl) con la regla reflexiva de 3.ª persona, y «который» en dativo (которому m/n, которой f, которым pl) se declina por su FUNCIÓN: «Вот дом, которому много лет» (кому? → Д.).",
          en: "The SIXTH value of the dative is the DEFINITION OF OBJECT / THEME: «по + dat.». Additionally, «свой» declines in the dative (своему m/n, своей f, своим pl), and «который» in the dative (которому m/n, которой f, которым pl) declines by FUNCTION.",
        },
        points: [
          { tag: { es: "по + Д. (тема)", en: "по + dat. (theme)" }, text: { es: "«экзамен по общей физике», «лекция по русскому искусству», «упражнение по русской грамматике», «тесты по русскому языку», «слышал по радио».", en: "«экзамен по физике», «лекция по искусству»." } },
          { tag: { es: "свой m/n → своему", en: "свой m/n → своему" }, text: { es: "«подарил своему старшему брату», «к своему любимому режиссёру» (-ему/-ому).", en: "«подарил своему брату»." } },
          { tag: { es: "свой f → своей", en: "свой f → своей" }, text: { es: "«посвятил своей любимой жене», «к своей школьной подруге» (-ей/-ой).", en: "«посвятил своей жене»." } },
          { tag: { es: "свой pl → своим", en: "свой pl → своим" }, text: { es: "«подарил своим друзьям», «к своим родителям» (-им/-ам).", en: "«подарил своим друзьям»." } },
          { tag: { es: "regla 3.ª persona", en: "3rd person rule" }, text: { es: "«Я подарил своему брату» (del sujeto); «Анна подарила её брату» (de otro). свой obligatorio si es del sujeto en 3.ª persona.", en: "«своему брату» (subject's); «её брату» (another's)." } },
          { tag: { es: "который m/n → которому", en: "который m/n → которому" }, text: { es: "«Вот дом, которому много лет» (кому? → Д.); «друг, которому я помог».", en: "«дом, которому много лет»." } },
          { tag: { es: "который f → которой", en: "который f → которой" }, text: { es: "«актриса, которой я восхищаюсь» (кем? → Т., pero D. si «которой нравится»).", en: "«актриса, которой»." } },
          { tag: { es: "который por función", en: "который by function" }, text: { es: "El caso lo da la función en la subordinada: «дом, которому много лет» (кому? Д.), «друг, которому позвонил» (кому? Д.).", en: "Case by function in the subordinate." } },
        ],
      },
      rule: {
        es: "El SEXTO valor del дательный падеж es la DEFINICIÓN DE OBJETO o TEMA, construido con «по + Д. 3»: un sustantivo que designa una materia de estudio o un ámbito va seguido de «по + dativo» para precisar su tema: «экзамен по общей физике» (examen DE física), «лекция по русскому искусству» (conferencia SOBRE arte ruso), «упражнение по русской грамматике» (ejercicio DE gramática rusa), «тесты по русскому языку» (tests DE ruso), «слышал по радио» (oído POR la radio). Es un uso distinto del «по + Д.» de la sub-tarjeta 4.4: allí era lugar de movimiento (гулять по городу), aquí es tema (экзамен по физике) — misma preposición, mismo caso, función distinta. Además, el Урок 4 declina en dativo los dos pronombres centrales: «свой» (reflexivo) y «который» (relativo). «свой» sigue el paradigma de мой en dativo: моему → своему (m/n, -ему/-ому), моей → своей (f, -ей/-ой), моим → своим (pl, -им). Ejemplos: «Я подарил фотоаппарат своему старшему брату», «посвятил своей любимой жене», «к своему любимому режиссёру», «Джон поедет в гости к своему...». La regla reflexiva de 3.ª persona se mantiene: si el poseedor es el sujeto de la frase, свой es obligatorio («Я подарил своему брату» = mi propio hermano); «его/её» indicaría posesión de un tercero («Анна подарила его брату» = el hermano de otro). «который» se declina por el género/número del antecedente y por el caso que le exige su función en la subordinada; en dativo: которому (m/n), которой (f), которым (pl). El ejemplo del libro: «Вот дом, которому много лет» — el antecedente «дом» (m, nominativo en la principal) hace de «кому?» en la subordinada (¿a la casa [le] muchos años?), así que который va en dativo: «которому». La trampa del hispanohablante es triple: (1) confundir «по + Д.» tema con «по + Д.» movimiento (ambos dativos, distinta función); (2) en свой, usar «его/её» en 3.ª persona para la posesión del sujeto («Анна подарила её брату» sonaría como el hermano de otra); (3) en который, dejarlo en nominativo o concordarlo con el antecedente en vez de con su función («дом, который много лет» en vez de «которому»).",
        en: "The SIXTH value of the dative case is the DEFINITION OF OBJECT / THEME, built with «по + dat. 3»: «экзамен по физике», «лекция по искусству». It is a distinct use from «по + dat.» of place of motion (4.4) — same preposition, same case, different function. Additionally, Lesson 4 declines the two central pronouns in the dative: «свой» (своему m/n, своей f, своим pl, with the reflexive 3rd person rule) and «который» (которому m/n, которой f, которым pl, by function). The trap: (1) confusing «по + dat.» theme with «по + dat.» motion; (2) using «его/её» in the 3rd person for the subject's possession; (3) leaving который in the nominative instead of agreeing with its function.",
      },
      why: {
        es: "El español usa «de» para el tema («examen DE física», «conferencia SOBRE arte») y «por» para el medio («oído POR la radio»). El ruso unifica ambos bajo «по + Д.»: «экзамен по физике», «слышал по радио». Es el mismo «по + Д.» del movimiento de la sub-tarjeta 4.4, pero aquí no hay verbo de movimiento: la función es TEMÁTICA. Y los dos pronombres, свой y который, ya los declinaste en Урок 1 (prep.), Урок 2 (acc.) y Урок 3 (gen.); ahora los pasas al dativo. La lógica es idéntica: свой es un reflexivo que se declina como мой (моему→своему, моей→своей); который es un camaleón con dos amos — el antecedente le dicta género/número, la subordinada le dicta caso.\n\nLo inevitable es que el caso de который lo decide la FUNCIÓN, no el antecedente. «Вот дом (m, nominativo en la principal), которому (m por antecedente, Д. por función) много лет»: el antecedente «дом» es nominativo, pero который hace de «кому?» (edad) en la subordinada, así que va en dativo. Es el mismo principio de Урок 3 «друг, которого не было» (Р. por negación), trasladado al dativo: la función dentro de la subordinada decide el caso. Y свой sigue siendo categórico en 3.ª persona: «Я подарил своему брату» (mi hermano, del sujeto) frente a «Анна подарила его брату» (el hermano de él = de otro). Por eso el título «Я подарил фотоаппарат своему старшему брату» reúne los dos mecanismos: dativo del destinatario + свой en dativo, condensando el caso 3.",
        en: "Spanish uses «de» for theme and «por» for medium. Russian unifies both under «по + dat.». It is the same «по + dat.» as place of motion (4.4), but here there is no motion verb: the function is THEMATIC. And the two pronouns, свой and который, you already declined in Lessons 1-3; now you move them to the dative.\n\nWhat is inevitable is that the case of который is decided by FUNCTION, not the antecedent. «Вот дом, которому много лет»: the antecedent is nominative, но который acts as «кому?» (age) in the subordinate, so it is dative. And свой remains categorical in the 3rd person.",
      },
      table: {
        caption: {
          es: "Дательный · tema (по + Д.) + свой Д. (своему/своей/своим) + который Д. (которому/которой/которым)",
          en: "Dative · theme (по + dat.) + свой dat. + который dat.",
        },
        headers: [
          { es: "uso", en: "use" },
          { es: "forma", en: "form" },
          { es: "terminación", en: "ending" },
          { es: "ejemplo", en: "example" },
        ],
        rows: [
          { label: { es: "по + Д. (тема)", en: "по + dat. (theme)" }, cells: ["по + Д. 3", "m/n -у/-ю, f -е/-и", "экзамен по общей физике"] },
          { label: { es: "по + Д. (medio)", en: "по + dat. (medium)" }, cells: ["по + Д. 3", "—", "слышал по радио"] },
          { label: { es: "свой m/n", en: "свой m/n" }, cells: ["своему", "-ему/-ому", "подарил своему старшему брату"] },
          { label: { es: "свой f", en: "свой f" }, cells: ["своей", "-ей/-ой", "посвятил своей любимой жене"] },
          { label: { es: "который m/n", en: "который m/n" }, cells: ["которому", "-ому/-ему", "дом, которому много лет"] },
          { label: { es: "который f", en: "который f" }, cells: ["которой", "-ой/-ей", "актриса, которой нравятся цветы"] },
        ],
      },
      examples: [
        { ru: "Это экзамен по общей физике.", es: "Es un examen de física general.", en: "This is an exam in general physics." },
        { ru: "Это лекция по русскому искусству.", es: "Es una conferencia sobre arte ruso.", en: "This is a lecture on Russian art." },
        { ru: "Я подарил фотоаппарат своему старшему брату.", es: "Le regalé una cámara a mi hermano mayor.", en: "I gave a camera to my older brother." },
        { ru: "Поэт посвятил своей любимой жене много стихов.", es: "El poeta dedicó muchos poemas a su amada esposa.", en: "The poet dedicated many poems to his beloved wife." },
        { ru: "Вот дом, которому много лет.", es: "He aquí la casa, que tiene muchos años.", en: "Here is the house, which is many years old." },
        { ru: "Я слышал эту новость по радио.", es: "Oí esta noticia por la radio.", en: "I heard this news on the radio." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa con «física».", en: "Complete with 'physics'." },
          ru: "экзамен по общей ___",
          options: ["физике", "физика", "физику", "физикой"],
          answer: "физике",
          explanation: { es: "Regla: Para el tema de un examen se usa «по» más dativo: el femenino «физика» acaba en -е, «по общей физике».\nAsí se ve: «экзамен по общей физике.»", en: "Rule: For the subject of an exam, use «по» plus the dative case: the feminine «физика» ends in -е, «по общей физике».\nLike this: 'экзамен по общей физике.'" },
          trap: { es: "Ojo: «Физику» sería acusativo, la forma del objeto directo; para el tema («¿de qué?») «по» pide dativo: «физике».", en: "Watch out: «Физику» would be accusative, the form of the direct object; for the subject matter («what about?»), «по» requires the dative case: «физике»." },
        },
        {
          prompt: { es: "Completa con el posesivo («su» del sujeto).", en: "Complete with the possessive (the subject's own)." },
          ru: "подарил ___ старшему брату.",
          options: ["своему", "его", "свой", "своего"],
          answer: "своему",
          explanation: { es: "Regla: Cuando lo poseído pertenece al sujeto de la frase se usa «свой», y en dativo masculino es «своему»: «подарил своему старшему брату».\nAsí se ve: «подарил своему старшему брату.»", en: "Rule: When what is possessed belongs to the subject of the sentence, use «свой», and in the masculine dative case it is «своему»: «подарил своему старшему брату».\nLike this: 'подарил своему старшему брату.'" },
          trap: { es: "Ojo: «Его» presentaría al hermano como de otra persona y no del sujeto; si el regalo va al hermano del propio sujeto, el posesivo es «своему».", en: "Watch out: «Его» would present the brother as belonging to someone else rather than to the subject; when the gift goes to the brother of the subject, the possessive is «своему»." },
        },
        {
          prompt: { es: "Completa con «который».", en: "Complete with 'который'." },
          ru: "дом, ___ много лет.",
          options: ["которому", "который", "которого", "которым"],
          answer: "которому",
          explanation: { es: "Regla: «Который» toma el caso que pide la función que cumple en la subordinada; aquí es la persona de la edad («кому?»), que va en dativo: «дом, которому много лет».\nAsí se ve: «дом, которому много лет.»", en: "Rule: «Который» takes the case required by the function it fulfils in the subordinate clause; here it is the person of the age phrase («кому?»), which goes in the dative case: «дом, которому много лет».\nLike this: 'дом, которому много лет.'" },
          trap: { es: "Ojo: «Который» sería nominativo, como si fuera el sujeto; la edad no lleva sujeto con verbo y la persona va en dativo: «которому».", en: "Watch out: «Который» would be nominative, as if it were the subject; the age phrase has no subject with a verb and the person goes in the dative case: «которому»." },
        },
      ],
    },
  ],

  // ---------- 2. FÓRMULAS (Речевые образцы del урока) ----------
  formulas: [
    {
      id: "b2l4-f1",
      title: { es: "Глаголы движения: raíz (идти/ехать) × приставка", en: "Verbs of motion: root × prefix" },
      patternRu: "{идти / ехать} (НСВ) | {по-/при-/у-/вы-/под-} + {идти / ехать} (СВ)",
      pattern: {
        es: "raíz según medio (идти a pie / ехать en transporte) + приставка según fase (по- inicio, при- llegada, у- salida, вы- salir, под- acercarse)",
        en: "root by medium (идти on foot / ехать by transport) + prefix by phase",
      },
      slots: [
        { es: "medio: идти (a pie) / ехать (transporte)", en: "medium: идти / ехать" },
        { es: "приставка: по-/при-/у-/вы-/под- (fase del movimiento)", en: "prefix: по-/при-/у-/вы-/под-" },
      ],
      examples: [
        { ru: "Я иду в университет (а pie, ahora).", es: "Voy (a pie) a la universidad.", en: "I am walking to the university." },
        { ru: "В субботу я поеду в Ростов (transporte, inicio).", es: "El sábado iré (en transporte) a Rostov.", en: "On Saturday I will go to Rostov." },
        { ru: "Моряк пришёл к девушке (a pie, llegada).", es: "El marinero llegó (a pie) a casa de la chica.", en: "The sailor came to the girl's." },
      ],
    },
    {
      id: "b2l4-f2",
      title: { es: "«подарить что? (В.) кому? (Д.)» (адресат)", en: "«подарить что? (acc.) кому? (dat.)» (recipient)" },
      patternRu: "{что? В.} + {кому? Д.}: подарить / посвятить / дать / посоветовать / позвонить",
      pattern: {
        es: "{objeto en acusativo} + {destinatario en dativo}: regalar/dedicar/dar/aconsejar/llamar",
        en: "{object in accusative} + {recipient in dative}",
      },
      slots: [
        { es: "OD en В. (фотоаппарат, стихи, возможность)", en: "DO in acc." },
        { es: "destinatario en Д. (брату, жене, мне, другу)", en: "recipient in dat." },
      ],
      examples: [
        { ru: "Я подарил фотоаппарат своему старшему брату.", es: "Le regalé una cámara a mi hermano mayor.", en: "I gave a camera to my older brother." },
        { ru: "Поэт посвятил своей любимой жене много стихов.", es: "El poeta dedicó muchos poemas a su esposa.", en: "The poet dedicated poems to his wife." },
        { ru: "Родители дали мне возможность получить образование.", es: "Mis padres me dieron la oportunidad de estudiar.", en: "My parents gave me the opportunity to study." },
      ],
    },
    {
      id: "b2l4-f3",
      title: { es: "«куда? (в/на + В.) / к кому? (к + Д.)» (направление)", en: "«куда? (в/на + acc.) / к кому? (к + dat.)» (direction)" },
      patternRu: "куда? (4) → {в/на + В.} (lugar) | к кому? / к чему? (3) → {к + Д.} (persona/punto)",
      pattern: {
        es: "¿hacia dónde? → в/на + acusativo (lugar); ¿hacia quién? → к + dativo (persona/punto); подойти к (cerca) vs прийти к (dentro)",
        en: "where to? → в/на + accusative (place); to whom? → к + dative (person/point)",
      },
      slots: [
        { es: "lugar: в/на + В. (в город, в Ростов)", en: "place: в/на + acc." },
        { es: "persona/punto: к + Д. (к другу, к врачу, к театру)", en: "person/point: к + dat." },
      ],
      examples: [
        { ru: "Я пойду к зубному врачу.", es: "Iré al dentista.", en: "I will go to the dentist." },
        { ru: "В субботу я поеду в Ростов к своей сестре.", es: "El sábado iré a Rostov, a casa de mi hermana.", en: "On Saturday I will go to Rostov to my sister's." },
        { ru: "Подруга подошла к уличному художнику.", es: "La amiga se acercó al artista callejero.", en: "The friend walked up to the street artist." },
      ],
    },
    {
      id: "b2l4-f4",
      title: { es: "«по + Д.» (lugar de movimiento / tema) + edad + gustar", en: "«по + dat.» (motion place / theme) + age + to like" },
      patternRu: "{гулять/ездить + по + Д.} (movimiento) | {экзамен + по + Д.} (тема) | {кому? Д. + N лет} | {понравилось кому? Д.}",
      pattern: {
        es: "movimiento «по + Д.» (гулять по городу) / tema «по + Д.» (экзамен по физике) / edad «кому? + N лет» / gustar «понравилось кому? + Д.»",
        en: "motion «по + dat.» / theme «по + dat.» / age «кому? + N лет» / to like «кому? + dat.»",
      },
      slots: [
        { es: "movimiento: гулять/ездить + по + Д. (по городу)", en: "motion: по + dat." },
        { es: "tema: экзамен/лекция + по + Д. (по физике)", en: "theme: по + dat." },
        { es: "edad: кому? (Д.) + N лет (мужу 45 лет)", en: "age: кому? + N лет" },
        { es: "gustar: понравилось кому? (Д.)", en: "to like: кому? + dat." },
      ],
      examples: [
        { ru: "Студенты гуляли по зимнему городу.", es: "Los estudiantes paseaban por la ciudad invernal.", en: "The students walked around the winter city." },
        { ru: "Это экзамен по общей физике.", es: "Es un examen de física general.", en: "This is an exam in general physics." },
        { ru: "Вашему мужу 45 лет, а торт понравился и Ивану, и его жене.", es: "Su marido tiene 45 años, y la tarta le gustó tanto a Iván como a su esposa.", en: "Your husband is 45, and the cake was liked by both Ivan and his wife." },
      ],
    },
  ],

  // ---------- 3. SÍNTESIS ----------
  synthesis: {
    title: {
      es: "Síntesis del Урок 4: глаголы движения + дательный падеж (6 valores) + свой/который Д.",
      en: "Lesson 4 synthesis: verbs of motion + dative (6 values) + свой/который dat.",
    },
    paragraphs: [
      {
        es: "El Урок 4 del nivel básico introduce DOS ejes simultáneos: los ГЛАГОЛЫ ДВИЖЕНИЯ (идти/ехать НСВ + 5 приставок СВ) y el ДАТЕЛЬНЫЙ ПАДЕЖ (caso 3) en sus SEIS valores. La dificultad es que ambos se entrelazan: la dirección «к кому? (Д.)» y el lugar de movimiento «по + Д.» son valores del dativo que se expresan con verbos de movimiento; y el destinatario «подарить кому? (Д.)» y la edad «кому? N лет» son valores del dativo sin movimiento. Una frase como «Я подарил фотоаппарат своему старшему брату, который приехал к нам в город и долго гулял по вечерней Москве» encadena адресат (своему брату Д.), который D. (por función), движение con приставка (приехал), dirección (к нам Д. + в город В.), y lugar de movimiento (по Москве Д.).",
        en: "Lesson 4 introduces TWO simultaneous axes: verbs of motion (идти/ехать + 5 prefixes) and the dative case (case 3) in its SIX values. The difficulty is that they intertwine: direction «к кому? (dat.)» and place of motion «по + dat.» are dative values expressed with motion verbs; recipient «подарить кому?» and age «кому? N лет» are dative values without motion.",
      },
      {
        es: "La idea-clave es que el dativo ruso hace el trabajo de TRES preposiciones y verbos españoles: «a» (destinatario: «a mi hermano» → брату), «le/gustar» (experimentador: «le gusta» → понравилось Ивану), y «tiene X años» (edad: «mi marido tiene 45» → мужу 45 лет); mientras que los глаголы движения parten el «ir» español en raíz (a pie/transporte) y fase (по-/при-/у-/вы-/под-). El hispanohablante debe memorizar las preguntas rusas: кому? (destinatario/experimentador), куда? (lugar destino, В.), к кому?/к чему? (persona/punto, Д.), где? по какому? (movimiento, по+Д.), и las oposiciones «в+В.» (lugar) vs «к+Д.» (persona), «по+Д.» (movimiento) vs «в+П.» (estancia), «подойти к» (cerca) vs «прийти к» (dentro). Dominar este урок significa producir frases como «Моряк, который приехал в город, подошёл к дому, которому много лет, и подарил своей любимой девушке кольцо».",
        en: "The key idea is that the Russian dative does the work of THREE Spanish prepositions and verbs: «a» (recipient), «le/gustar» (experiencer), and 'has X years' (age); while verbs of motion split the Spanish 'ir' in root (foot/transport) and phase. The oppositions to memorize: «в+acc.» (place) vs «к+dat.» (person), «по+dat.» (motion) vs «в+prep.» (stay), «подойти к» (near) vs «прийти к» (inside).",
      },
    ],
    algorithm: {
      title: { es: "Algoritmo: ¿qué caso/caso necesito — В.4, Д.3, П.6 — y qué verbo de movimiento?", en: "Algorithm: which case do I need — acc.4, dat.3, prep.6 — and which motion verb?" },
      intro: {
        es: "Sigue los 5 pasos para construir cualquier frase del Урок 4: глаголы движения + дательный (6 valores) + свой/который Д.",
        en: "Follow the 5 steps to build any sentence of Lesson 4: verbs of motion + dative (6 values) + свой/который dat.",
      },
      steps: [
        {
          id: "a1", num: 1,
          question: { es: "¿Hay movimiento? ¿Qué medio y qué fase?", en: "Is there motion? What medium and phase?" },
          guidance: { es: "Medio: a pie → идти; transporte → ехать. Fase (приставка СВ): inicio по-, llegada при-, salida у-, salir recinto вы-, acercarse под-.", en: "Medium: on foot → идти; transport → ехать. Phase: по- start, при- arrive, у- leave, вы- exit, под- approach." },
          branches: [
            { id: "a1b1", label: { es: "a pie (идти)", en: "on foot (идти)" }, leadsTo: { es: "→ raíz идти", en: "→ root идти" } },
            { id: "a1b2", label: { es: "transporte (ехать)", en: "transport (ехать)" }, leadsTo: { es: "→ raíz ехать", en: "→ root ехать" } },
            { id: "a1b3", label: { es: "llegada (при-)", en: "arrival (при-)" }, leadsTo: { es: "→ прийти/приехать", en: "→ прийти/приехать" } },
            { id: "a1b4", label: { es: "acercarse (под-)", en: "approach (под-)" }, leadsTo: { es: "→ подойти/подъехать", en: "→ подойти/подъехать" } },
          ],
          validation: { es: "✓ A pie → идти/прийти/подойти; transporte → ехать/приехать/подъехать.", en: "✓ On foot → идти; transport → ехать." },
        },
        {
          id: "a2", num: 2,
          question: { es: "¿Cuál es el destino? ¿Lugar (В.) o persona/punto (Д.)?", en: "What is the destination? Place (acc.) or person/point (dat.)?" },
          guidance: { es: "Lugar (recinto) → «в/на + В. 4» (в город, в Ростов); persona/punto → «к + Д. 3» (к другу, к врачу, к театру). подойти к (cerca) vs прийти к (dentro).", en: "Place → «в/на + acc.»; person/point → «к + dat.». подойти к (near) vs прийти к (inside)." },
          branches: [
            { id: "a2b1", label: { es: "lugar: в/на + В. 4", en: "place: в/на + acc." }, leadsTo: { es: "→ куда?", en: "→ куда?" } },
            { id: "a2b2", label: { es: "persona/punto: к + Д. 3", en: "person/point: к + dat." }, leadsTo: { es: "→ к кому? / к чему?", en: "→ к кому? / к чему?" } },
          ],
          validation: { es: "✓ Personas siempre «к + Д.»; lugares «в/на + В.».", en: "✓ Persons always «к + dat.»; places «в/на + acc.»." },
        },
        {
          id: "a3", num: 3,
          question: { es: "¿Hay un dativo de destinatario / experimentador?", en: "Is there a dative of recipient / experiencer?" },
          guidance: { es: "Destinatario: «подарить/посвятить/дать/посоветовать кому? (Д.)»; edad: «кому? + N лет»; necesidad: «кому? надо/нужно + inf»; gustar: «понравилось кому? (Д.)».", en: "Recipient: «подарить кому?»; age: «кому? N лет»; necessity: «кому? надо/нужно + inf»; to like: «понравилось кому?»." },
          branches: [
            { id: "a3b1", label: { es: "destinatario (подарить кому?)", en: "recipient" }, leadsTo: { es: "→ кому? Д.", en: "→ кому? dat." } },
            { id: "a3b2", label: { es: "edad/necesidad/gustar", en: "age/necessity/like" }, leadsTo: { es: "→ experimentador Д.", en: "→ experiencer dat." } },
          ],
          validation: { es: "✓ El experimentador (edad/necesidad/gustar) SIEMPRE en Д.", en: "✓ The experiencer ALWAYS in dat." },
        },
        {
          id: "a4", num: 4,
          question: { es: "¿Es movimiento extendido o tema? → по + Д.", en: "Is it extended motion or theme? → по + dat." },
          guidance: { es: "Movimiento a lo largo: «гулять/ездить/кататься + по + Д.» (по городу); tema: «экзамен/лекция + по + Д.» (по физике); medio: «слышал по радио».", en: "Motion along: «гулять + по + dat.»; theme: «экзамен + по + dat.»; medium: «по радио»." },
          branches: [
            { id: "a4b1", label: { es: "movimiento: гулять/ездить + по + Д.", en: "motion: по + dat." }, leadsTo: { es: "→ по какому? Д.", en: "→ по какому? dat." } },
            { id: "a4b2", label: { es: "tema: экзамен + по + Д.", en: "theme: по + dat." }, leadsTo: { es: "→ по + Д.", en: "→ по + dat." } },
          ],
          validation: { es: "✓ «по + Д.» movimiento vs «в + П.» estancia (Урок 1).", en: "✓ «по + dat.» motion vs «в + prep.» stay." },
        },
        {
          id: "a5", num: 5,
          question: { es: "¿Hay свой o который en dativo?", en: "Is there свой or который in the dative?" },
          guidance: { es: "свой Д. (своему m/n, своей f, своим pl) + regla 3.ª persona; который Д. (которому/которой/которым) por FUNCIÓN en la subordinada: «дом, которому много лет».", en: "свой dat. + 3rd person rule; который dat. by FUNCTION: «дом, которому много лет»." },
          branches: [
            { id: "a5b1", label: { es: "del sujeto (3.ª pers.)", en: "subject's (3rd)" }, leadsTo: { es: "→ свой Д.", en: "→ свой dat." } },
            { id: "a5b2", label: { es: "relativa (por función)", en: "relative (by function)" }, leadsTo: { es: "→ которому/которой", en: "→ которому/которой" } },
          ],
          validation: { es: "✓ свой obligatorio en 3.ª persona del sujeto; который por función, no antecedente.", en: "✓ свой obligatory in 3rd person subject's; который by function." },
        },
      ],
    },
    buildChains: [
      {
        id: "bc1",
        title: { es: "Básico: адресат — «подарил что? (В.) кому? (Д.)»", en: "Basic: recipient — «подарил что? (acc.) кому? (dat.)»" },
        level: "basic",
        steps: [
          { ru: "Я", es: "Yo", en: "I" },
          { ru: "подарил", es: "regalé (m)", en: "gave (m)" },
          { ru: "фотоаппарат", es: "una cámara (В., inanimado)", en: "a camera (acc.)" },
          { ru: "своему старшему брату", es: "a mi hermano mayor (свой Д. m)", en: "to my older brother (свой dat. m)" },
          { ru: "Я подарил фотоаппарат своему старшему брату.", es: "Le regalé una cámara a mi hermano mayor.", en: "I gave a camera to my older brother." },
        ],
        coloredExample: [
          { role: "noun", ru: "Я", gloss: { es: "yo", en: "I" } },
          { role: "verb", ru: "подарил", gloss: { es: "regalé (m, СВ)", en: "gave (m, PF)" } },
          { role: "noun", ru: "фотоаппарат", gloss: { es: "cámara (В., inanimado = nom.)", en: "camera (acc.)" } },
          { role: "pron", ru: "своему", gloss: { es: "a su (propio, Д. m -ему)", en: "to his (own, dat. m)" } },
          { role: "adj", ru: "старшему", gloss: { es: "mayor (Д. m -ему)", en: "older (dat. m)" } },
          { role: "noun", ru: "брату", gloss: { es: "hermano (Д. m -у)", en: "brother (dat. m)" } },
        ],
        coloredExampleGloss: { es: "Le regalé una cámara a mi hermano mayor.", en: "I gave a camera to my older brother." },
      },
      {
        id: "bc2",
        title: { es: "Medio: dirección (в + В. / к + Д.) + движение con приставка", en: "Medium: direction + motion with prefix" },
        level: "medium",
        steps: [
          { ru: "В субботу", es: "El sábado", en: "On Saturday" },
          { ru: "я поеду", es: "iré (en transporte, приставка по-)", en: "I will go (by transport, по-)" },
          { ru: "в Ростов", es: "a Rostov (lugar, в + В.)", en: "to Rostov (place, в + acc.)" },
          { ru: "к своей старшей сестре,", es: "a casa de mi hermana mayor (persona, к + свой Д. f),", en: "to my older sister's (person, к + свой dat. f)," },
          { ru: "у которой родился сын.", es: "que ha tenido un hijo (которая nom, sujeto).", en: "who has had a son (которая nom, subject)." },
          { ru: "В субботу я поеду в Ростов к своей старшей сестре, у которой родился сын.", es: "El sábado iré a Rostov, a casa de mi hermana mayor, que ha tenido un hijo.", en: "On Saturday I will go to Rostov to my older sister, who has had a son." },
        ],
        coloredExample: [
          { role: "prep", ru: "В субботу", gloss: { es: "el sábado", en: "on Saturday" } },
          { role: "pron", ru: "я", gloss: { es: "yo", en: "I" } },
          { role: "verb", ru: "поеду", gloss: { es: "iré (по- + ехать, transporte)", en: "will go (по- + ехать)" } },
          { role: "prep", ru: "в Ростов", gloss: { es: "a Rostov (в + В. m inanimado)", en: "to Rostov (в + acc.)" } },
          { role: "prep", ru: "к", gloss: { es: "a (persona)", en: "to (person)" } },
          { role: "pron", ru: "своей", gloss: { es: "su (propio, Д. f -ей)", en: "her (own, dat. f)" } },
          { role: "adj", ru: "старшей", gloss: { es: "mayor (Д. f -ей)", en: "older (dat. f)" } },
          { role: "noun", ru: "сестре", gloss: { es: "hermana (Д. f -е)", en: "sister (dat. f)" } },
          { role: "pron", ru: "у которой", gloss: { es: "que (f, у+Р. обладание)", en: "who (f, у+gen.)" } },
        ],
        coloredExampleGloss: { es: "El sábado iré a Rostov, a casa de mi hermana mayor, que ha tenido un hijo.", en: "On Saturday I will go to Rostov to my older sister, who has had a son." },
      },
      {
        id: "bc3",
        title: { es: "Avanzado: движение + dativo (к/по) + который Д. + адресат", en: "Advanced: motion + dative + который dat. + recipient" },
        level: "advanced",
        steps: [
          { ru: "Моряк,", es: "El marinero,", en: "The sailor," },
          { ru: "который приехал в город,", es: "que llegó (en transporte) a la ciudad (который nom, в + В.),", en: "who arrived (by transport) in the city," },
          { ru: "подошёл к дому,", es: "se acercó (a pie) a la casa (под- + к + Д.),", en: "walked up to the house," },
          { ru: "которому много лет,", es: "que tiene muchos años (которому Д. por función «кому?»),", en: "which is many years old (которому dat.)," },
          { ru: "и подарил своей любимой девушке кольцо.", es: "y le regaló un anillo a su amada (свой Д. f + кому? Д.).", en: "and gave a ring to his beloved." },
          { ru: "Моряк, который приехал в город, подошёл к дому, которому много лет, и подарил своей любимой девушке кольцо.", es: "El marinero, que llegó a la ciudad, se acercó a la casa, que tiene muchos años, y le regaló un anillo a su amada.", en: "The sailor, who arrived in the city, walked up to the house, which is many years old, and gave a ring to his beloved." },
        ],
        coloredExample: [
          { role: "noun", ru: "Моряк", gloss: { es: "marinero", en: "sailor" } },
          { role: "pron", ru: "который", gloss: { es: "que (m nom, sujeto)", en: "who (m nom)" } },
          { role: "verb", ru: "приехал", gloss: { es: "llegó (при- + ехать)", en: "arrived (при- + ехать)" } },
          { role: "prep", ru: "в город", gloss: { es: "a la ciudad (в + В.)", en: "to the city (в + acc.)" } },
          { role: "verb", ru: "подошёл", gloss: { es: "se acercó (под- + идти)", en: "walked up (под- + идти)" } },
          { role: "prep", ru: "к дому", gloss: { es: "a la casa (к + Д. m -у)", en: "to the house (к + dat.)" } },
          { role: "pron", ru: "которому", gloss: { es: "que (m Д. por función кому?)", en: "which (m dat. by function)" } },
          { role: "noun", ru: "много лет", gloss: { es: "muchos años (edad)", en: "many years (age)" } },
          { role: "verb", ru: "подарил", gloss: { es: "regaló", en: "gave" } },
          { role: "pron", ru: "своей", gloss: { es: "a su (propio, Д. f)", en: "to his (own, dat. f)" } },
          { role: "adj", ru: "любимой", gloss: { es: "amada (Д. f -ой)", en: "beloved (dat. f)" } },
          { role: "noun", ru: "девушке", gloss: { es: "chica (Д. f -е)", en: "girl (dat. f)" } },
          { role: "noun", ru: "кольцо", gloss: { es: "anillo (В.)", en: "ring (acc.)" } },
        ],
        coloredExampleGloss: { es: "El marinero, que llegó a la ciudad, se acercó a la casa, que tiene muchos años, y le regaló un anillo a su amada.", en: "The sailor, who arrived in the city, walked up to the house, which is many years old, and gave a ring to his beloved." },
      },
    ],
  },

  // ---------- 4. EJERCICIOS (bloques temáticos mixtos) ----------
  exercises: {
    themes: [
      {
        id: "ex-motion-verbs",
        title: { es: "Глаголы движения (идти/ехать + приставки по-/при-/у-/вы-/под-)", en: "Verbs of motion (идти/ехать + prefixes)" },
        desc: { es: "Raíz según medio (a pie/transporte) + приставка según fase.", en: "Root by medium + prefix by phase." },
        items: [
          {
            kind: "choice", id: "ex-mv-c1",
            context: { es: "Voy a pie a la universidad", en: "I am walking to the university" },
            sentenceRu: "Я ___ в университет.",
            sentence: { es: "Yo ___ a la universidad.", en: "I ___ to the university." },
            options: ["иду", "еду", "пошёл", "приехал"],
            answer: "иду",
            explanation: { es: "Regla: Para el movimiento a pie y en curso se usa «идти»: «иду», mientras que «еду» es ir en transporte.\nAsí se ve: «Я иду в университет.»", en: "Rule: For movement on foot and in progress, use «идти»: «иду», while «еду» is used for going by transport.\nLike this: 'Я иду в университет.'" },
          },
          {
            kind: "choice", id: "ex-mv-c2",
            context: { es: "El marinero llegó (en barco) a la ciudad.", en: "The sailor arrived (by ship) in the city." },
            sentenceRu: "Моряк ___ в город.",
            sentence: { es: "El marinero ___ a la ciudad.", en: "The sailor ___ the city." },
            options: ["приехал", "пришёл", "поехал", "ушёл"],
            answer: "приехал",
            explanation: { es: "Regla: La llegada en transporte se dice con «приехать»: «Моряк приехал в город»; «пришёл» sería llegar a pie.\nAsí se ve: «Моряк приехал в город.»", en: "Rule: Arriving by transport is said with «приехать»: «Моряк приехал в город», while «пришёл» would be arriving on foot.\nLike this: 'Моряк приехал в город.'" },
          },
          {
            kind: "fill", id: "ex-mv-f1",
            ruTemplate: "Когда мы ___ к вокзалу, поезд уже ушёл. (подъехать)",
            answer: "подъехали",
            hint: { es: "Regla: Para acercarse a un lugar en transporte se usa «подъехать»: «Когда мы подъехали к вокзалу», y para decir que el tren partió, «уйти»: «поезд уже ушёл».\nAsí se ve: «Когда мы подъехали к вокзалу, поезд уже ушёл.»", en: "Rule: To move up to a place by transport, use «подъехать»: «Когда мы подъехали к вокзалу», and to say that the train departed, «уйти»: «поезд уже ушёл».\nLike this: 'Когда мы подъехали к вокзалу, поезд уже ушёл.'" },
            options: ["подъехали", "подошли", "приехали", "уехали"],
          },
          {
            kind: "error", id: "ex-mv-e1",
            sentenceRu: "Завтра я приеду в университет пешком.",
            errorWord: "приеду",
            fixWord: "приду",
            explanation: { es: "Regla: Para llegar a pie se usa «прийти»: «Завтра я приду в университет пешком»; «приеду» sería llegar en transporte.\nAsí se ve: «Завтра я приду в университет пешком.»", en: "Rule: To arrive on foot, use «прийти»: «Завтра я приду в университет пешком», while «приеду» would be arriving by transport.\nLike this: 'Завтра я приду в университет пешком.'" },
          },
          {
            kind: "translate", id: "ex-mv-t1",
            es: "Los marineros salieron del barco y se fueron a la ciudad.",
            answer: "Матросы вышли с корабля и пошли в город.",
            accept: ["матросы вышли с корабля и пошли в город", "матросы вышли с корабля и пошли в город."],
            hint: { es: "Regla: «Выйти» es salir de un recinto: «Матросы вышли с корабля», y «пошли» es ponerse en camino a pie: «пошли в город».\nAsí se ve: «Матросы вышли с корабля и пошли в город.»", en: "Rule: «Выйти» means to come out of an enclosed space: «Матросы вышли с корабля», and «пошли» means setting off on foot: «пошли в город».\nLike this: 'Матросы вышли с корабля и пошли в город.'" },
            en: "The sailors came off the ship and went to the city.",
          },
          {
            kind: "order", id: "ex-mv-o1",
            words: ["Подруга", "подошла", "к", "уличному", "художнику"],
            sentence: { es: "La amiga se acercó al artista callejero.", en: "The friend walked up to the street artist." },
          },
        ],
      },
      {
        id: "ex-dat-recipient",
        title: { es: "Дательный · адресат (подарить/посвятить/дать кому?)", en: "Dative · recipient (подарить кому?)" },
        desc: { es: "кому? (Д.) — подарить, посвятить, дать возможность, посоветовать, позвонить.", en: "кому? (dat.) — to give, dedicate, advise, call." },
        items: [
          {
            kind: "choice", id: "ex-dr-c1",
            context: { es: "Le regalé una cámara a mi hermano mayor", en: "I gave a camera to my older brother" },
            sentenceRu: "Я подарил фотоаппарат своему старшему ___.",
            sentence: { es: "Le regalé una cámara a mi ___ mayor.", en: "I gave a camera to my older ___." },
            options: ["брату", "брата", "братом", "брате"],
            answer: "брату",
            explanation: { es: "Regla: El destinatario de «подарить» responde a «кому?» y va en dativo: «подарил фотоаппарат своему старшему брату».\nAsí se ve: «Я подарил фотоаппарат своему старшему брату.»", en: "Rule: The recipient of «подарить» answers «кому?» (to whom?) and goes in the dative case: «подарил фотоаппарат своему старшему брату».\nLike this: 'Я подарил фотоаппарат своему старшему брату.'" },
          },
          {
            kind: "fill", id: "ex-dr-f1",
            ruTemplate: "Поэт посвятил своей любимой ___ много стихов. (жена)",
            answer: "жене",
            hint: { es: "Regla: La persona a quien se dedica algo responde a «кому?» y va en dativo: el femenino «жена» acaba en -е, «своей любимой жене».\nAsí se ve: «Поэт посвятил своей любимой жене много стихов.»", en: "Rule: The person something is dedicated to answers «кому?» (to whom?) and goes in the dative case: the feminine «жена» ends in -е, «своей любимой жене».\nLike this: 'Поэт посвятил своей любимой жене много стихов.'" },
            options: ["жене", "жена", "жену", "женой"],
          },
          {
            kind: "choice", id: "ex-dr-c2",
            context: { es: "Mis padres me dieron la oportunidad (yo)", en: "My parents gave me the opportunity (I)" },
            sentenceRu: "Родители дали ___ возможность получить образование.",
            sentence: { es: "Mis padres dieron a ___ la oportunidad.", en: "My parents gave ___ the opportunity." },
            options: ["мне", "меня", "мной", "я"],
            answer: "мне",
            explanation: { es: "Regla: El destinatario de «дать» responde a «кому?» y va en dativo: el pronombre «я» hace «мне»: «дали мне возможность».\nAsí se ve: «Родители дали мне возможность получить образование.»", en: "Rule: The recipient of «дать» answers «кому?» (to whom?) and goes in the dative case: the pronoun «я» becomes «мне»: «дали мне возможность».\nLike this: 'Родители дали мне возможность получить образование.'" },
          },
          {
            kind: "error", id: "ex-dr-e1",
            sentenceRu: "Я подарил фотоаппарат своего старшего брата.",
            errorWord: "своего старшего брата",
            fixWord: "своему старшему брату",
            explanation: { es: "Regla: El destinatario de «подарил» responde a «кому?» y va en dativo: «своему старшему брату»; «своего старшего брата» sería genitivo.\nAsí se ve: «Я подарил фотоаппарат своему старшему брату.»", en: "Rule: The recipient of «подарил» answers «кому?» (to whom?) and goes in the dative case: «своему старшему брату», while «своего старшего брата» would be genitive.\nLike this: 'Я подарил фотоаппарат своему старшему брату.'" },
          },
          {
            kind: "translate", id: "ex-dr-t1",
            es: "Le regalé una cámara a mi hermano mayor.",
            answer: "Я подарил фотоаппарат своему старшему брату.",
            accept: ["я подарил фотоаппарат своему старшему брату", "я подарил фотоаппарат своему старшему брату.", "Я подарил своему старшему брату фотоаппарат"],
            hint: { es: "Regla: El destinatario de «подарить» responde a «кому?» y va en dativo: «подарил фотоаппарат своему старшему брату».\nAsí se ve: «Я подарил фотоаппарат своему старшему брату.»", en: "Rule: The recipient of «подарить» answers «кому?» (to whom?) and goes in the dative case: «подарил фотоаппарат своему старшему брату».\nLike this: 'Я подарил фотоаппарат своему старшему брату.'" },
            en: "I gave a camera to my older brother.",
          },
        ],
      },
      {
        id: "ex-direction",
        title: { es: "Направление: куда? (в/на + В.) / к кому? (к + Д.); подойти vs прийти", en: "Direction: куда? / к кому?; подойти vs прийти" },
        desc: { es: "Lugar → в/на + В.; persona/punto → к + Д.; подойти к (cerca) vs прийти к (dentro).", en: "Place → в/на + acc.; person → к + dat." },
        items: [
          {
            kind: "choice", id: "ex-di-c1",
            context: { es: "Iré al dentista", en: "I will go to the dentist" },
            sentenceRu: "Я пойду к зубному ___.",
            sentence: { es: "Iré al ___.", en: "I will go to the ___." },
            options: ["врачу", "врач", "врача", "врачом"],
            answer: "врачу",
            explanation: { es: "Regla: Para ir adonde está una persona se usa «к» más dativo, no «в»: el masculino «врач» acaba en -у, «к зубному врачу».\nAsí se ve: «Я пойду к зубному врачу.»", en: "Rule: To go to where a person is, use «к» plus the dative case, not «в»: the masculine «врач» ends in -у, «к зубному врачу».\nLike this: 'Я пойду к зубному врачу.'" },
          },
          {
            kind: "fill", id: "ex-di-f1",
            ruTemplate: "В субботу я поеду в ___ к своей сестре. (Ростов)",
            answer: "Ростов",
            hint: { es: "Regla: Para decir adónde se va, «в» lleva acusativo y el masculino inanimado «Ростов» no cambia: «поеду в Ростов».\nAsí se ve: «В субботу я поеду в Ростов к своей сестре.»", en: "Rule: To say where to, «в» takes the accusative case and the inanimate masculine «Ростов» does not change: «поеду в Ростов».\nLike this: 'В субботу я поеду в Ростов к своей сестре.'" },
            options: ["Ростов", "Ростову", "Ростова", "Ростовом"],
          },
          {
            kind: "choice", id: "ex-di-c2",
            context: { es: "Antón está DENTRO del consultorio del médico.", en: "Anton is INSIDE the doctor's office." },
            sentenceRu: "Антон ___ к врачу (в кабинете).",
            sentence: { es: "Antón ___ al médico (en el consultorio).", en: "Anton ___ to the doctor (in the office)." },
            options: ["пришёл", "подошёл", "ушёл", "вышел"],
            answer: "пришёл",
            explanation: { es: "Regla: «Пришёл к врачу» dice que se llegó y está dentro del consultorio; «подошёл» sería que solo se acercó y sigue fuera.\nAsí se ve: «Антон пришёл к врачу.»", en: "Rule: «Пришёл к врачу» says that someone arrived and is inside the office, while «подошёл» would mean they only walked up and are still outside.\nLike this: 'Антон пришёл к врачу.'" },
          },
          {
            kind: "error", id: "ex-di-e1",
            sentenceRu: "Я иду в зубного врача.",
            errorWord: "в зубного врача",
            fixWord: "к зубному врачу",
            explanation: { es: "Regla: Para ir adonde está una persona se usa «к» más dativo, no «в»: el masculino «врач» acaba en -у, «к зубному врачу».\nAsí se ve: «Я иду к зубному врачу.»", en: "Rule: To go to where a person is, use «к» plus the dative case, not «в»: the masculine «врач» ends in -у, «к зубному врачу».\nLike this: 'Я иду к зубному врачу.'" },
          },
          {
            kind: "translate", id: "ex-di-t1",
            es: "Cuando llegamos a la estación de Kiev, el tren ya había partido.",
            answer: "Когда мы подъехали к Киевскому вокзалу, поезд уже ушёл.",
            accept: ["когда мы подъехали к киевскому вокзалу, поезд уже ушёл", "когда мы подъехали к киевскому вокзалу, поезд уже ушёл."],
            hint: { es: "Regla: Para acercarse a un lugar en transporte se usa «подъехать»: «Когда мы подъехали к вокзалу», y para decir que el tren partió, «уйти»: «поезд уже ушёл».\nAsí se ve: «Когда мы подъехали к Киевскому вокзалу, поезд уже ушёл.»", en: "Rule: To move up to a place by transport, use «подъехать»: «Когда мы подъехали к вокзалу», and to say that the train departed, «уйти»: «поезд уже ушёл».\nLike this: 'Когда мы подъехали к Киевскому вокзалу, поезд уже ушёл.'" },
            en: "When we arrived at the Kiev station, the train had already left.",
          },
        ],
      },
      {
        id: "ex-motion-route-theme",
        title: { es: "по + Д.: lugar de movimiento (гулять по) + tema (экзамен по)", en: "по + dat.: motion place + theme" },
        desc: { es: "Movimiento: гулять/ездить/кататься + по + Д.; tema: экзамен/лекция + по + Д.", en: "Motion: гулять + по + dat.; theme: экзамен + по + dat." },
        items: [
          {
            kind: "choice", id: "ex-rt-c1",
            context: { es: "Paseaban por la ciudad invernal", en: "They walked around the winter city" },
            sentenceRu: "Студенты гуляли по зимнему ___.",
            sentence: { es: "Los estudiantes paseaban por la ___ invernal.", en: "The students walked around the winter ___." },
            options: ["городу", "город", "городе", "городом"],
            answer: "городу",
            explanation: { es: "Regla: Para decir por dónde se mueve alguien se usa «по» más dativo: el masculino «город» acaba en -у, «по зимнему городу».\nAsí se ve: «Студенты гуляли по зимнему городу.»", en: "Rule: To say where around someone moves, use «по» plus the dative case: the masculine «город» ends in -у, «по зимнему городу».\nLike this: 'Студенты гуляли по зимнему городу.'" },
          },
          {
            kind: "fill", id: "ex-rt-f1",
            ruTemplate: "Это экзамен по общей ___. (физика)",
            answer: "физике",
            hint: { es: "Regla: Para el tema de un examen se usa «по» más dativo: el femenino «физика» acaba en -е, «по общей физике».\nAsí se ve: «Это экзамен по общей физике.»", en: "Rule: For the subject of an exam, use «по» plus the dative case: the feminine «физика» ends in -е, «по общей физике».\nLike this: 'Это экзамен по общей физике.'" },
            options: ["физике", "физика", "физику", "физикой"],
          },
          {
            kind: "choice", id: "ex-rt-c2",
            context: { es: "Damos vueltas en coche por la Moscú nocturna", en: "We drive around evening Moscow" },
            sentenceRu: "Мы катаемся по вечерней ___.",
            sentence: { es: "Damos vueltas por la ___ nocturna.", en: "We drive around the evening ___." },
            options: ["Москве", "Москва", "Москву", "Москвой"],
            answer: "Москве",
            explanation: { es: "Regla: Para el recorrido se usa «по» más dativo: el femenino «Москва» acaba en -е, «по вечерней Москве».\nAsí se ve: «Мы катаемся по вечерней Москве.»", en: "Rule: For moving around, use «по» plus the dative case: the feminine «Москва» ends in -е, «по вечерней Москве».\nLike this: 'Мы катаемся по вечерней Москве.'" },
          },
          {
            kind: "error", id: "ex-rt-e1",
            sentenceRu: "Студенты гуляли в зимнем городе.",
            errorWord: "в зимнем городе",
            fixWord: "по зимнему городу",
            explanation: { es: "Regla: Con «гуляли» se dice por dónde se va, así que «по» lleva dativo: «по зимнему городу»; «в» sería para estar en un sitio.\nAsí se ve: «Студенты гуляли по зимнему городу.»", en: "Rule: With «гуляли» you say where around, so «по» takes the dative case: «по зимнему городу», while «в» would be for being somewhere.\nLike this: 'Студенты гуляли по зимнему городу.'" },
          },
          {
            kind: "translate", id: "ex-rt-t1",
            es: "Es un examen de física general.",
            answer: "Это экзамен по общей физике.",
            accept: ["это экзамен по общей физике", "это экзамен по общей физике."],
            hint: { es: "Regla: Para el tema de un examen se usa «по» más dativo: el femenino «физика» acaba en -е, «по общей физике».\nAsí se ve: «Это экзамен по общей физике.»", en: "Rule: For the subject of an exam, use «по» plus the dative case: the feminine «физика» ends in -е, «по общей физике».\nLike this: 'Это экзамен по общей физике.'" },
            en: "It's an exam in general physics.",
          },
        ],
      },
      {
        id: "ex-dat-age-need-feeling",
        title: { es: "Дательный · edad + necesidad (надо/нужно) + gustar (понравиться) + свой/который Д.", en: "Dative · age + necessity + to like + свой/который dat." },
        desc: { es: "Experimentador Д.: кому? N лет; кому? надо/нужно; кому? понравилось; свой/который Д.", en: "Experiencer dat.: age, necessity, to like, свой/который." },
        items: [
          {
            kind: "choice", id: "ex-af-c1",
            context: { es: "Su marido tiene 45 años", en: "Your husband is 45" },
            sentenceRu: "Вашему ___ 45 лет.",
            sentence: { es: "Su ___ tiene 45 años.", en: "Your ___ is 45." },
            options: ["мужу", "муж", "мужа", "мужем"],
            answer: "мужу",
            explanation: { es: "Regla: Para decir la edad, la persona va en dativo y sin verbo: el masculino «муж» acaba en -у, «Вашему мужу 45 лет».\nAsí se ve: «Вашему мужу 45 лет.»", en: "Rule: To state an age, the person goes in the dative case and no verb is used: the masculine «муж» ends in -у, «Вашему мужу 45 лет».\nLike this: 'Вашему мужу 45 лет.'" },
          },
          {
            kind: "fill", id: "ex-af-f1",
            ruTemplate: "Этому человеку ___ бросить курить. (tiene que)",
            answer: "нужно",
            hint: { es: "Regla: Para la necesidad, la persona va en dativo y detrás van «надо» o «нужно» más el infinitivo: «Моему другу надо заниматься спортом».\nAsí se ve: «Этому человеку нужно бросить курить.»", en: "Rule: To express need, the person goes in the dative case, followed by «надо» or «нужно» plus the infinitive: «Моему другу надо заниматься спортом».\nLike this: 'Этому человеку нужно бросить курить.'" },
            options: ["нужно", "нельзя", "нет", "есть"],
          },
          {
            kind: "choice", id: "ex-af-c2",
            context: { es: "La tarta le gustó a Iván", en: "The cake was liked by Ivan" },
            sentenceRu: "Торт понравился ___.",
            sentence: { es: "La tarta le gustó a ___.", en: "The cake was liked by ___." },
            options: ["Ивану", "Иван", "Ивана", "Иваном"],
            answer: "Ивану",
            explanation: { es: "Regla: Con «понравился», la persona que gusta va en dativo y la cosa queda en nominativo: «Торт понравился Ивану».\nAsí se ve: «Торт понравился Ивану.»", en: "Rule: With «понравился», the person who likes something goes in the dative case and the thing stays in the nominative: «Торт понравился Ивану».\nLike this: 'Торт понравился Ивану.'" },
          },
          {
            kind: "error", id: "ex-af-e1",
            sentenceRu: "Мой друг надо заниматься спортом.",
            errorWord: "Мой друг",
            fixWord: "Моему другу",
            explanation: { es: "Regla: Para la necesidad, la persona va en dativo y detrás van «надо» o «нужно» más el infinitivo: «Моему другу надо заниматься спортом».\nAsí se ve: «Моему другу надо заниматься спортом.»", en: "Rule: To express need, the person goes in the dative case, followed by «надо» or «нужно» plus the infinitive: «Моему другу надо заниматься спортом».\nLike this: 'Моему другу надо заниматься спортом.'" },
          },
          {
            kind: "choice", id: "ex-af-c3",
            context: { es: "He aquí la casa, que tiene muchos años", en: "Here is the house, which is many years old" },
            sentenceRu: "Вот дом, ___ много лет.",
            sentence: { es: "He aquí la casa, ___ tiene muchos años.", en: "Here is the house, ___ is many years old." },
            options: ["которому", "который", "которого", "которым"],
            answer: "которому",
            explanation: { es: "Regla: «Который» toma el caso que pide la función que cumple en la subordinada; aquí es la persona de la edad («кому?»), que va en dativo: «дом, которому много лет».\nAsí se ve: «Вот дом, которому много лет.»", en: "Rule: «Который» takes the case required by the function it fulfils in the subordinate clause; here it is the person of the age phrase («кому?»), which goes in the dative case: «дом, которому много лет».\nLike this: 'Вот дом, которому много лет.'" },
          },
          {
            kind: "order", id: "ex-af-o1",
            words: ["Вашему", "мужу", "45", "лет"],
            sentence: { es: "Su marido tiene 45 años.", en: "Your husband is 45 years old." },
          },
        ],
      },
    ],
  },

  // ---------- 5. TEST DEL УРОК (35 preguntas progresivas, solo escritura) ----------
  lessonTest: {
    title: { es: "Test Урок 4 · Дорога в Россию 2 (базовый)", en: "Lesson 4 Test · Дорога в Россию 2 (basic)" },
    desc: {
      es: "35 preguntas de respuesta libre (teclado), ordenadas por dificultad. Modo focus: el resto del contenido se nubla. Al final, diagnóstico con puntaje y áreas a reforzar.",
      en: "35 free-answer questions (keyboard), ordered by difficulty. Focus mode: the rest of the content dims. At the end, a diagnosis with a score and areas to reinforce.",
    },
    questions: [
      // ═══════ 1‑12 · FÁCIL (terminaciones, raíz, приставка, caso) ═══════
      { id: "t1", difficulty: "easy", category: "motion",
        prompt: { es: "Completa (a pie, ahora mismo): «Я ___ в университет».", en: "Fill in (on foot, right now): «Я ___ в университет»." },
        answer: "иду",
        trap: { es: "Regla: Para el movimiento a pie y en curso se usa «идти»: «иду», mientras que «еду» es ir en transporte.\nAsí se ve: «Я иду в университет.»", en: "Rule: For movement on foot and in progress, use «идти»: «иду», while «еду» is used for going by transport.\nLike this: 'Я иду в университет.'" } },
      { id: "t2", difficulty: "easy", category: "motion",
        prompt: { es: "Completa (llegada, en transporte): «Моряк ___ в город».", en: "Fill in (arrival, by transport): «Моряк ___ в город»." },
        answer: "приехал",
        trap: { es: "Regla: La llegada en transporte se dice con «приехать»: «Моряк приехал в город»; «пришёл» sería llegar a pie.\nAsí se ve: «Моряк приехал в город.»", en: "Rule: Arriving by transport is said with «приехать»: «Моряк приехал в город», while «пришёл» would be arriving on foot.\nLike this: 'Моряк приехал в город.'" } },
      { id: "t3", difficulty: "easy", category: "dir",
        prompt: { es: "Completa: «поеду в ___» (Rostov).", en: "Fill in: «поеду в ___» (Rostov)." },
        answer: "Ростов",
        trap: { es: "Regla: Para decir adónde se va, «в» lleva acusativo y el masculino inanimado «Ростов» no cambia: «поеду в Ростов».\nAsí se ve: «поеду в Ростов.»", en: "Rule: To say where to, «в» takes the accusative case and the inanimate masculine «Ростов» does not change: «поеду в Ростов».\nLike this: 'поеду в Ростов.'" } },
      { id: "t4", difficulty: "easy", category: "dat",
        prompt: { es: "Completa: «пойду к зубному ___» (врач).", en: "Fill in: «пойду к зубному ___» (врач)." },
        answer: "врачу",
        trap: { es: "Regla: Para ir adonde está una persona se usa «к» más dativo, no «в»: el masculino «врач» acaba en -у, «к зубному врачу».\nAsí se ve: «пойду к зубному врачу.»", en: "Rule: To go to where a person is, use «к» plus the dative case, not «в»: the masculine «врач» ends in -у, «к зубному врачу».\nLike this: 'пойду к зубному врачу.'" } },
      { id: "t5", difficulty: "easy", category: "dat",
        prompt: { es: "Completa: «подарил своему старшему ___» (брат).", en: "Fill in: «подарил своему старшему ___» (брат)." },
        answer: "брату",
        trap: { es: "Regla: El destinatario de «подарить» responde a «кому?» y va en dativo: «подарил фотоаппарат своему старшему брату».\nAsí se ve: «подарил своему старшему брату.»", en: "Rule: The recipient of «подарить» answers «кому?» (to whom?) and goes in the dative case: «подарил фотоаппарат своему старшему брату».\nLike this: 'подарил своему старшему брату.'" } },
      { id: "t6", difficulty: "easy", category: "dat",
        prompt: { es: "Completa: «посвятил своей любимой ___» (жена).", en: "Fill in: «посвятил своей любимой ___» (жена)." },
        answer: "жене",
        trap: { es: "Regla: La persona a quien se dedica algo responde a «кому?» y va en dativo: el femenino «жена» acaba en -е, «своей любимой жене».\nAsí se ve: «посвятил своей любимой жене.»", en: "Rule: The person something is dedicated to answers «кому?» (to whom?) and goes in the dative case: the feminine «жена» ends in -е, «своей любимой жене».\nLike this: 'посвятил своей любимой жене.'" } },
      { id: "t7", difficulty: "easy", category: "dat",
        prompt: { es: "Completa: «дали ___ возможность» (a mí).", en: "Fill in: «дали ___ возможность» (to me)." },
        answer: "мне",
        trap: { es: "Regla: El destinatario de «дать» responde a «кому?» y va en dativo: el pronombre «я» hace «мне»: «дали мне возможность».\nAsí se ve: «дали мне возможность.»", en: "Rule: The recipient of «дать» answers «кому?» (to whom?) and goes in the dative case: the pronoun «я» becomes «мне»: «дали мне возможность».\nLike this: 'дали мне возможность.'" } },
      { id: "t8", difficulty: "easy", category: "age",
        prompt: { es: "Completa: «Вашему ___ 45 лет» (муж).", en: "Fill in: «Вашему ___ 45 лет» (муж)." },
        answer: "мужу",
        trap: { es: "Regla: Para decir la edad, la persona va en dativo y sin verbo: el masculino «муж» acaba en -у, «Вашему мужу 45 лет».\nAsí se ve: «Вашему мужу 45 лет.»", en: "Rule: To state an age, the person goes in the dative case and no verb is used: the masculine «муж» ends in -у, «Вашему мужу 45 лет».\nLike this: 'Вашему мужу 45 лет.'" } },
      { id: "t9", difficulty: "easy", category: "like",
        prompt: { es: "Completa: «Торт понравился ___» (Иван).", en: "Fill in: «Торт понравился ___» (Иван)." },
        answer: "Ивану",
        trap: { es: "Regla: Con «понравился», la persona que gusta va en dativo y la cosa queda en nominativo: «Торт понравился Ивану».\nAsí se ve: «Торт понравился Ивану.»", en: "Rule: With «понравился», the person who likes something goes in the dative case and the thing stays in the nominative: «Торт понравился Ивану».\nLike this: 'Торт понравился Ивану.'" } },
      { id: "t10", difficulty: "easy", category: "svoj",
        prompt: { es: "Completa con el posesivo: «подарил ___ старшему брату» (del sujeto).", en: "Fill in with the possessive: «подарил ___ старшему брату» (subject's)." },
        answer: "своему",
        trap: { es: "Regla: Cuando lo poseído pertenece al sujeto de la frase se usa «свой», y en dativo masculino es «своему»: «подарил своему старшему брату».\nAsí se ve: «подарил своему старшему брату.»", en: "Rule: When what is possessed belongs to the subject of the sentence, use «свой», and in the masculine dative case it is «своему»: «подарил своему старшему брату».\nLike this: 'подарил своему старшему брату.'" } },
      { id: "t11", difficulty: "easy", category: "kotoryj",
        prompt: { es: "Completa con «который»: «дом, ___ много лет».", en: "Fill in with «который»: «дом, ___ много лет»." },
        answer: "которому",
        trap: { es: "Regla: «Который» toma el caso que pide la función que cumple en la subordinada; aquí es la persona de la edad («кому?»), que va en dativo: «дом, которому много лет».\nAsí se ve: «дом, которому много лет.»", en: "Rule: «Который» takes the case required by the function it fulfils in the subordinate clause; here it is the person of the age phrase («кому?»), which goes in the dative case: «дом, которому много лет».\nLike this: 'дом, которому много лет.'" } },
      { id: "t12", difficulty: "easy", category: "motion",
        prompt: { es: "Completa (acercarse, en transporte): «___ к вокзалу, поезд ушёл».", en: "Fill in (approach, by transport): «___ к вокзалу, поезд ушёл»." },
        answer: "подъехали",
        trap: { es: "Regla: Para acercarse a un lugar en transporte se usa «подъехать»: «Когда мы подъехали к вокзалу», y para decir que el tren partió, «уйти»: «поезд уже ушёл».\nAsí se ve: «Подъехали к вокзалу, поезд ушёл.»", en: "Rule: To move up to a place by transport, use «подъехать»: «Когда мы подъехали к вокзалу», and to say that the train departed, «уйти»: «поезд уже ушёл».\nLike this: 'Подъехали к вокзалу, поезд ушёл.'" } },

      // ═══════ 13‑25 · MEDIO (translate, combinaciones, contraste) ═══════
      { id: "t13", difficulty: "medium", category: "dat",
        prompt: { es: "Traduce: «Le regalé una cámara a mi hermano mayor.»", en: "Translate: «I gave a camera to my older brother.»" },
        answer: "Я подарил фотоаппарат своему старшему брату.",
        accept: ["я подарил фотоаппарат своему старшему брату", "я подарил фотоаппарат своему старшему брату.", "Я подарил своему старшему брату фотоаппарат"],
        trap: { es: "Regla: El destinatario de «подарить» responde a «кому?» y va en dativo: «подарил фотоаппарат своему старшему брату».\nAsí se ve: «Я подарил фотоаппарат своему старшему брату.»", en: "Rule: The recipient of «подарить» answers «кому?» (to whom?) and goes in the dative case: «подарил фотоаппарат своему старшему брату».\nLike this: 'Я подарил фотоаппарат своему старшему брату.'" } },
      { id: "t14", difficulty: "medium", category: "dat",
        prompt: { es: "Traduce: «Iré al dentista.»", en: "Translate: «I will go to the dentist.»" },
        answer: "Я пойду к зубному врачу.",
        accept: ["я пойду к зубному врачу", "я пойду к зубному врачу."],
        trap: { es: "Regla: Para ir adonde está una persona se usa «к» más dativo, no «в»: el masculino «врач» acaba en -у, «к зубному врачу».\nAsí se ve: «Я пойду к зубному врачу.»", en: "Rule: To go to where a person is, use «к» plus the dative case, not «в»: the masculine «врач» ends in -у, «к зубному врачу».\nLike this: 'Я пойду к зубному врачу.'" } },
      { id: "t15", difficulty: "medium", category: "dat",
        prompt: { es: "Corrige: «Я иду в зубного врача.»", en: "Fix: «Я иду в зубного врача.»" },
        answer: "Я иду к зубному врачу.",
        accept: ["я иду к зубному врачу", "я иду к зубному врачу."],
        trap: { es: "Regla: Para ir adonde está una persona se usa «к» más dativo, no «в»: el masculino «врач» acaba en -у, «к зубному врачу».\nAsí se ve: «Я иду к зубному врачу.»", en: "Rule: To go to where a person is, use «к» plus the dative case, not «в»: the masculine «врач» ends in -у, «к зубному врачу».\nLike this: 'Я иду к зубному врачу.'" } },
      { id: "t16", difficulty: "medium", category: "motion",
        prompt: { es: "Corrige: «Завтра я приеду в университет пешком.»", en: "Fix: «Завтра я приеду в университет пешком.»" },
        answer: "Завтра я приду в университет пешком.",
        accept: ["завтра я приду в университет пешком", "завтра я приду в университет пешком."],
        trap: { es: "Regla: Para llegar a pie se usa «прийти»: «Завтра я приду в университет пешком»; «приеду» sería llegar en transporte.\nAsí se ve: «Завтра я приду в университет пешком.»", en: "Rule: To arrive on foot, use «прийти»: «Завтра я приду в университет пешком», while «приеду» would be arriving by transport.\nLike this: 'Завтра я приду в университет пешком.'" } },
      { id: "t17", difficulty: "medium", category: "dat",
        prompt: { es: "Completa: «Этому человеку ___ бросить курить» (hay que).", en: "Fill in: «Этому человеку ___ бросить курить» (must)." },
        answer: "нужно",
        trap: { es: "Regla: Para la necesidad, la persona va en dativo y detrás van «надо» o «нужно» más el infinitivo: «Моему другу надо заниматься спортом».\nAsí se ve: «Этому человеку нужно бросить курить.»", en: "Rule: To express need, the person goes in the dative case, followed by «надо» or «нужно» plus the infinitive: «Моему другу надо заниматься спортом».\nLike this: 'Этому человеку нужно бросить курить.'" } },
      { id: "t18", difficulty: "medium", category: "age",
        prompt: { es: "Traduce: «Tu hija menor tiene 19 años.»", en: "Translate: «Your younger daughter is 19.»" },
        answer: "Вашей младшей дочери 19 лет.",
        accept: ["вашей младшей дочери 19 лет", "вашей младшей дочери 19 лет."],
        trap: { es: "Regla: Para decir la edad, la persona va en dativo y sin verbo: el femenino «дочь» en dativo es «дочери»: «Вашей младшей дочери 19 лет».\nAsí se ve: «Вашей младшей дочери 19 лет.»", en: "Rule: To state an age, the person goes in the dative case and no verb is used: the feminine «дочь» in the dative case is «дочери»: «Вашей младшей дочери 19 лет».\nLike this: 'Вашей младшей дочери 19 лет.'" } },
      { id: "t19", difficulty: "medium", category: "motion",
        prompt: { es: "Traduce: «Cuando llegamos a la estación, el tren ya había partido.»", en: "Translate: «When we arrived at the station, the train had already left.»" },
        answer: "Когда мы подъехали к вокзалу, поезд уже ушёл.",
        accept: ["когда мы подъехали к вокзалу, поезд уже ушёл", "когда мы подъехали к вокзалу, поезд уже ушёл."],
        trap: { es: "Regla: Para acercarse a un lugar en transporte se usa «подъехать»: «Когда мы подъехали к вокзалу», y para decir que el tren partió, «уйти»: «поезд уже ушёл».\nAsí se ve: «Когда мы подъехали к вокзалу, поезд уже ушёл.»", en: "Rule: To move up to a place by transport, use «подъехать»: «Когда мы подъехали к вокзалу», and to say that the train departed, «уйти»: «поезд уже ушёл».\nLike this: 'Когда мы подъехали к вокзалу, поезд уже ушёл.'" } },
      { id: "t20", difficulty: "medium", category: "dat",
        prompt: { es: "Completa: «гуляли по зимнему ___» (город).", en: "Fill in: «гуляли по зимнему ___» (город)." },
        answer: "городу",
        trap: { es: "Regla: Para decir por dónde se mueve alguien se usa «по» más dativo: el masculino «город» acaba en -у, «по зимнему городу».\nAsí se ve: «гуляли по зимнему городу.»", en: "Rule: To say where around someone moves, use «по» plus the dative case: the masculine «город» ends in -у, «по зимнему городу».\nLike this: 'гуляли по зимнему городу.'" } },
      { id: "t21", difficulty: "medium", category: "dat",
        prompt: { es: "Completa: «экзамен по общей ___» (физика).", en: "Fill in: «экзамен по общей ___» (физика)." },
        answer: "физике",
        trap: { es: "Regla: Para el tema de un examen se usa «по» más dativo: el femenino «физика» acaba en -е, «по общей физике».\nAsí se ve: «экзамен по общей физике.»", en: "Rule: For the subject of an exam, use «по» plus the dative case: the feminine «физика» ends in -е, «по общей физике».\nLike this: 'экзамен по общей физике.'" } },
      { id: "t22", difficulty: "medium", category: "dat",
        prompt: { es: "Corrige: «Студенты гуляли в зимнем городе.»", en: "Fix: «Студенты гуляли в зимнем городе.»" },
        answer: "Студенты гуляли по зимнему городу.",
        accept: ["студенты гуляли по зимнему городу", "студенты гуляли по зимнему городу."],
        trap: { es: "Regla: Con «гуляли» se dice por dónde se va, así que «по» lleva dativo: «по зимнему городу»; «в» sería para estar en un sitio.\nAsí se ve: «Студенты гуляли по зимнему городу.»", en: "Rule: With «гуляли» you say where around, so «по» takes the dative case: «по зимнему городу», while «в» would be for being somewhere.\nLike this: 'Студенты гуляли по зимнему городу.'" } },
      { id: "t23", difficulty: "medium", category: "like",
        prompt: { es: "Traduce: «La tarta de limón le gustó mucho a Iván.»", en: "Translate: «The lemon cake was much liked by Ivan.»" },
        answer: "Лимонный торт очень понравился Ивану.",
        accept: ["лимонный торт очень понравился ивану", "лимонный торт очень понравился ивану."],
        trap: { es: "Regla: Con «понравился», la persona que gusta va en dativo y la cosa queda en nominativo: «Торт понравился Ивану».\nAsí se ve: «Лимонный торт очень понравился Ивану.»", en: "Rule: With «понравился», the person who likes something goes in the dative case and the thing stays in the nominative: «Торт понравился Ивану».\nLike this: 'Лимонный торт очень понравился Ивану.'" } },
      { id: "t24", difficulty: "medium", category: "svoj",
        prompt: { es: "Corrige (el hermano es del propio sujeto): «Анна подарила подарок её брату.»", en: "Fix (the brother is the subject's own): «Анна подарила подарок её брату.»" },
        answer: "Анна подарила подарок своему брату.",
        accept: ["анна подарила подарок своему брату", "анна подарила подарок своему брату."],
        trap: { es: "Regla: Si el destinatario es del propio sujeto, en tercera persona se usa «свой»: «Анна подарила подарок своему брату»; «её» lo presentaría como hermano de otra persona.\nAsí se ve: «Анна подарила подарок своему брату.»", en: "Rule: When the recipient belongs to the subject, «свой» is required in the third person: «Анна подарила подарок своему брату», while «её» would present the brother as belonging to someone else.\nLike this: 'Анна подарила подарок своему брату.'" } },
      { id: "t25", difficulty: "medium", category: "motion",
        prompt: { es: "Traduce: «Los marineros salieron del barco y se fueron a la ciudad.»", en: "Translate: «The sailors came off the ship and went to the city.»" },
        answer: "Матросы вышли с корабля и пошли в город.",
        accept: ["матросы вышли с корабля и пошли в город", "матросы вышли с корабля и пошли в город."],
        trap: { es: "Regla: «Выйти» es salir de un recinto: «Матросы вышли с корабля», y «пошли» es ponerse en camino a pie: «пошли в город».\nAsí se ve: «Матросы вышли с корабля и пошли в город.»", en: "Rule: «Выйти» means to come out of an enclosed space: «Матросы вышли с корабля», and «пошли» means setting off on foot: «пошли в город».\nLike this: 'Матросы вышли с корабля и пошли в город.'" } },

      // ═══════ 26‑35 · AVANZADO (cadenas, translate, orden) ═══════
      { id: "t26", difficulty: "hard", category: "dat",
        prompt: { es: "Ordena y escribe:", en: "Order and write:" },
        answer: "Я подарил фотоаппарат своему старшему брату.",
        accept: ["я подарил фотоаппарат своему старшему брату", "я подарил фотоаппарат своему старшему брату.", "Я подарил своему старшему брату фотоаппарат"],
        words: ["Я", "подарил", "фотоаппарат", "своему", "старшему", "брату"],
        trap: { es: "Regla: En «подарить» el regalo va en acusativo y el destinatario en dativo: «Я подарил фотоаппарат своему старшему брату».\nAsí se ve: «Я подарил фотоаппарат своему старшему брату.»", en: "Rule: With «подарить», the gift goes in the accusative case and the recipient in the dative case: «Я подарил фотоаппарат своему старшему брату».\nLike this: 'Я подарил фотоаппарат своему старшему брату.'" } },
      { id: "t27", difficulty: "hard", category: "motion",
        prompt: { es: "Traduce: «El sábado iré a Rostov, a casa de mi hermana mayor, que ha tenido un hijo.»", en: "Translate: «On Saturday I will go to Rostov to my older sister, who has had a son.»" },
        answer: "В субботу я поеду в Ростов к своей старшей сестре, у которой родился сын.",
        accept: ["в субботу я поеду в ростов к своей старшей сестре, у которой родился сын", "в субботу я поеду в ростов к своей старшей сестре, у которой родился сын."],
        trap: { es: "Regla: Para decir adónde se va, «в» lleva acusativo («в Ростов»); la persona con «к» y dativo lleva el «свой» femenino («к своей старшей сестре»), y «que ha tenido» se dice con «у которой».\nAsí se ve: «В субботу я поеду в Ростов к своей старшей сестре, у которой родился сын.»", en: "Rule: To say where to, «в» takes the accusative case («в Ростов»); the person takes «к» plus the dative case with the feminine «свой» («к своей старшей сестре»), and \"who has had\" is said with «у которой».\nLike this: 'В субботу я поеду в Ростов к своей старшей сестре, у которой родился сын.'" } },
      { id: "t28", difficulty: "hard", category: "dat",
        prompt: { es: "Corrige: «Мой друг надо заниматься спортом.»", en: "Fix: «Мой друг надо заниматься спортом.»" },
        answer: "Моему другу надо заниматься спортом.",
        accept: ["моему другу надо заниматься спортом", "моему другу надо заниматься спортом."],
        trap: { es: "Regla: Para la necesidad, la persona va en dativo y detrás van «надо» o «нужно» más el infinitivo: «Моему другу надо заниматься спортом».\nAsí se ve: «Моему другу надо заниматься спортом.»", en: "Rule: To express need, the person goes in the dative case, followed by «надо» or «нужно» plus the infinitive: «Моему другу надо заниматься спортом».\nLike this: 'Моему другу надо заниматься спортом.'" } },
      { id: "t29", difficulty: "hard", category: "kotoryj",
        prompt: { es: "Corrige: «Вот дом, который много лет.»", en: "Fix: «Вот дом, который много лет.»" },
        answer: "Вот дом, которому много лет.",
        accept: ["вот дом, которому много лет", "вот дом, которому много лет."],
        trap: { es: "Regla: «Который» toma el caso que pide la función que cumple en la subordinada; aquí es la persona de la edad («кому?»), que va en dativo: «дом, которому много лет».\nAsí se ve: «Вот дом, которому много лет.»", en: "Rule: «Который» takes the case required by the function it fulfils in the subordinate clause; here it is the person of the age phrase («кому?»), which goes in the dative case: «дом, которому много лет».\nLike this: 'Вот дом, которому много лет.'" } },
      { id: "t30", difficulty: "hard", category: "dat",
        prompt: { es: "Traduce: «El marinero, que llegó a la ciudad, se acercó a la casa, que tiene muchos años, y le regaló un anillo a su amada.»", en: "Translate: «The sailor, who arrived in the city, walked up to the house, which is many years old, and gave a ring to his beloved.»" },
        answer: "Моряк, который приехал в город, подошёл к дому, которому много лет, и подарил своей любимой девушке кольцо.",
        accept: ["моряк, который приехал в город, подошёл к дому, которому много лет, и подарил своей любимой девушке кольцо", "моряк, который приехал в город, подошёл к дому, которому много лет, и подарил своей любимой девушке кольцо."],
        trap: { es: "Regla: Llegar en transporte es «приехал в город», acercarse es «подошёл к дому»; la edad y la persona que recibe el regalo van en dativo: «которому много лет», «своей любимой девушке».\nAsí se ve: «Моряк, который приехал в город, подошёл к дому, которому много лет, и подарил своей любимой девушке кольцо.»", en: "Rule: Arriving by transport is «приехал в город» and walking up to is «подошёл к дому»; the age and the person receiving the gift go in the dative case: «которому много лет», «своей любимой девушке».\nLike this: 'Моряк, который приехал в город, подошёл к дому, которому много лет, и подарил своей любимой девушке кольцо.'" } },
      { id: "t31", difficulty: "hard", category: "age",
        prompt: { es: "Ordena y escribe:", en: "Order and write:" },
        answer: "Вашему мужу 45 лет.",
        accept: ["вашему мужу 45 лет", "вашему мужу 45 лет."],
        words: ["Вашему", "мужу", "45", "лет"],
        trap: { es: "Regla: Para decir la edad, la persona va en dativo y sin verbo: el masculino «муж» acaba en -у, «Вашему мужу 45 лет».\nAsí se ve: «Вашему мужу 45 лет.»", en: "Rule: To state an age, the person goes in the dative case and no verb is used: the masculine «муж» ends in -у, «Вашему мужу 45 лет».\nLike this: 'Вашему мужу 45 лет.'" } },
      { id: "t32", difficulty: "hard", category: "dat",
        prompt: { es: "Traduce: «Los estudiantes paseaban por la ciudad invernal.»", en: "Translate: «The students walked around the winter city.»" },
        answer: "Студенты гуляли по зимнему городу.",
        accept: ["студенты гуляли по зимнему городу", "студенты гуляли по зимнему городу."],
        trap: { es: "Regla: Para decir por dónde se mueve alguien se usa «по» más dativo: el masculino «город» acaba en -у, «по зимнему городу».\nAsí se ve: «Студенты гуляли по зимнему городу.»", en: "Rule: To say where around someone moves, use «по» plus the dative case: the masculine «город» ends in -у, «по зимнему городу».\nLike this: 'Студенты гуляли по зимнему городу.'" } },
      { id: "t33", difficulty: "hard", category: "like",
        prompt: { es: "Corrige: «Торт понравился Иван и его жене.»", en: "Fix: «Торт понравился Иван и его жене.»" },
        answer: "Торт понравился Ивану и его жене.",
        accept: ["торт понравился ивану и его жене", "торт понравился ивану и его жене."],
        trap: { es: "Regla: Con «понравился», la persona que gusta va en dativo y la cosa queda en nominativo: «Торт понравился Ивану».\nAsí se ve: «Торт понравился Ивану и его жене.»", en: "Rule: With «понравился», the person who likes something goes in the dative case and the thing stays in the nominative: «Торт понравился Ивану».\nLike this: 'Торт понравился Ивану и его жене.'" } },
      { id: "t34", difficulty: "hard", category: "dat",
        prompt: { es: "Traduce: «Es un examen de física general.»", en: "Translate: «It's an exam in general physics.»" },
        answer: "Это экзамен по общей физике.",
        accept: ["это экзамен по общей физике", "это экзамен по общей физике."],
        trap: { es: "Regla: Para el tema de un examen se usa «по» más dativo: el femenino «физика» acaba en -е, «по общей физике».\nAsí se ve: «Это экзамен по общей физике.»", en: "Rule: For the subject of an exam, use «по» plus the dative case: the feminine «физика» ends in -е, «по общей физике».\nLike this: 'Это экзамен по общей физике.'" } },
      { id: "t35", difficulty: "hard", category: "like",
        prompt: { es: "Ordena y escribe:", en: "Order and write:" },
        answer: "Торт понравился и Ивану, и его жене.",
        accept: ["торт понравился и ивану, и его жене", "торт понравился и ивану, и его жене.", "Торт понравился и его жене, и Ивану"],
        words: ["Торт", "понравился", "и", "Ивану,", "и", "его", "жене"],
        trap: { es: "Regla: Con «понравился», la persona que gusta va en dativo y la cosa queda en nominativo: «Торт понравился Ивану».\nAsí se ve: «Торт понравился и Ивану, и его жене.»", en: "Rule: With «понравился», the person who likes something goes in the dative case and the thing stays in the nominative: «Торт понравился Ивану».\nLike this: 'Торт понравился и Ивану, и его жене.'" } },
    ],
  },
};
