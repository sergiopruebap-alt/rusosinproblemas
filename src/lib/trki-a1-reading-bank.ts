// ============================================================
//  ТРКИ ТЭУ/А1 · СУБТЕСТ «ЧТЕНИЕ» — Banco de comprensión lectora
//  Contenido: Variante 1 oficial (СПбГУ, «Тесты по русскому языку А1.
//  Открытые экзаменационные»). 30 заданий en 5 частей.
//  Transcrito fielmente del PDF oficial subido por el usuario.
//
//  Formato oficial: 3 opciones (А/Б/В), 30 minutos, 66 % para aprobar.
//  Respuestas derivadas por lectura del texto fuente (A1, sin ambigüedad).
// ============================================================

import type { TrkiQuestion } from "@/lib/trki-exams";

// ---------- ЧАСТЬ 1 (Q1–4): Прочитайте вопросы. Найдите логический ответ. ----------
const PART1_QUESTIONS: TrkiQuestion[] = [
  {
    id: "a1-r-001",
    part: 1,
    context: "", contextEs: "", contextEn: "",
    passage: "Хотите кофе с молоком?",
    options: ["Спасибо, лучше.", "Спасибо, очень рад.", "Спасибо, с удовольствием."],
    answer: "Спасибо, с удовольствием.",
    explanation: "«Хотите …?» es una oferta cortés. La respuesta natural que acepta es «с удовольствием» (con gusto). «лучше» no encaja (comparativo sin término), «очень рад» se usa al conocer a alguien.",
    explanationEn: "«Хотите …?» is a polite offer. The natural accepting reply is «с удовольствием» (with pleasure). «лучше» needs a comparison, «очень рад» is for meeting someone.",
  },
  {
    id: "a1-r-002",
    part: 1,
    context: "", contextEs: "", contextEn: "",
    passage: "Какая сегодня погода?",
    options: ["Завтра будет тепло.", "Я не люблю дождь.", "Идёт дождь. Возьми зонт!"],
    answer: "Идёт дождь. Возьми зонт!",
    explanation: "La pregunta es «Какая сегодня погода?» (qué tiempo hace hoy). La única respuesta que describe el clima actual es «Идёт дождь». Las otras hablan del mañana o de una preferencia.",
    explanationEn: "The question asks about today's weather. Only «Идёт дождь» describes current weather; the others mention tomorrow or a preference.",
  },
  {
    id: "a1-r-003",
    part: 1,
    context: "", contextEs: "", contextEn: "",
    passage: "Что подарим Ане на день рождения?",
    options: ["Завтра у меня день рождения. Мне нужно новое платье.", "Можем купить ей цветы и торт. Какие цветы ей нравятся?", "Мой друг любит книги по истории."],
    answer: "Можем купить ей цветы и торт. Какие цветы ей нравятся?",
    explanation: "La pregunta propone elegir un regalo para Аня. La respuesta coherente propone flores y tarta y a su vez pregunta qué flores le gustan — continúa el diálogo sobre el regalo.",
    explanationEn: "The question is about choosing a gift for Аня. The coherent reply proposes flowers and cake and asks what flowers she likes — continuing the gift dialogue.",
  },
  {
    id: "a1-r-004",
    part: 1,
    context: "", contextEs: "", contextEn: "",
    passage: "Вам нравится классическая музыка?",
    options: ["Нет, я не умею играть на гитаре.", "Да, я пойду на балет. Это интересно.", "Нет, я люблю современную музыку."],
    answer: "Нет, я люблю современную музыку.",
    explanation: "«Вам нравится классическая музыка?» pregunta por el gusto. «Нет, я люблю современную музыку» responde directamente: no le gusta la clásica, prefiere la moderna. Las otras no responden al gusto musical.",
    explanationEn: "The question is about taste. «Нет, я люблю современную музыку» directly answers: no classical, prefers modern. The others don't address musical taste.",
  },
];

// ---------- ЧАСТЬ 2 (Q5–8): Прочитайте объявление и выполните задание. ----------
const PART2_QUESTIONS: TrkiQuestion[] = [
  {
    id: "a1-r-005",
    part: 2,
    context: "", contextEs: "", contextEn: "",
    passage: "Магазин «Игрушки» открывается 23 марта.",
    options: ["Магазин будет закрыт весной.", "Магазин не будет работать 23 марта.", "Магазин начнёт работать в марте."],
    answer: "Магазин начнёт работать в марте.",
    explanation: "«открывается 23 марта» = empieza a funcionar el 23 de marzo. Por tanto, «начнёт работать в марте» es la interpretación correcta. El 23 de marzo sí abre (no «не будет работать»), y no estará cerrado en primavera.",
    explanationEn: "«открывается 23 марта» = starts operating on March 23. So «начнёт работать в марте» is correct. It does open on the 23rd, and isn't closed in spring.",
  },
  {
    id: "a1-r-006",
    part: 2,
    context: "", contextEs: "", contextEn: "",
    passage: "Друзья! Приглашаем вас в субботу на студенческий концерт!",
    options: ["В выходные у студентов будет концерт.", "В субботу студенты должны быть на лекции.", "Студенты любят петь и танцевать."],
    answer: "В выходные у студентов будет концерт.",
    explanation: "El anuncio invita al concierto estudiantil el sábado (= fin de semana). La deducción correcta: «В выходные у студентов будет концерт». La opción de la лекция contradice el anuncio; la de cantar/bailar no se infiere.",
    explanationEn: "The notice invites to a student concert on Saturday (= weekend). Correct inference: «В выходные у студентов будет концерт». The lecture option contradicts it; sing/dance isn't stated.",
  },
  {
    id: "a1-r-007",
    part: 2,
    context: "", contextEs: "", contextEn: "",
    passage: "Компания «Омега» приглашает на экскурсии по Москве и Санкт-Петербургу.",
    options: ["Вы можете посмотреть столицу России.", "Компания продаёт билеты из Москвы в Санкт-Петербург.", "Вас приглашают поехать за границу."],
    answer: "Вы можете посмотреть столицу России.",
    explanation: "Las excursiones son por Москва (la capital) y Санкт-Петербург. Lo que se deduce: «Вы можете посмотреть столицу России» (Moscú). No vende billetes de transporte ni es un viaje al extranjero.",
    explanationEn: "Tours of Moscow (the capital) and SPb. Inference: «Вы можете посмотреть столицу России». It doesn't sell transport tickets nor is it a trip abroad.",
  },
  {
    id: "a1-r-008",
    part: 2,
    context: "", contextEs: "", contextEn: "",
    passage: "Сайт музея не работает! Билеты можно купить только в кассах! Кассы находятся в здании музея и работают каждый день до 16:00.",
    options: ["В выходные билет можно купить только на сайте музея.", "Вы не можете купить билет в интернете.", "Билет в интернете можно купить только до 16:00."],
    answer: "Вы не можете купить билет в интернете.",
    explanation: "«Сайт не работает» → no se puede comprar online. La única afirmación verdadera: «Вы не можете купить билет в интернете». Las otras afirman lo contrario (comprar en sitio/online hasta las 16:00).",
    explanationEn: "«Сайт не работает» → can't buy online. Only true statement: «Вы не можете купить билет в интернете». The others claim the opposite.",
  },
];

// ---------- ЧАСТЬ 3 (Q9–12): Прочитайте фрагменты статей. «Эта статья о/об …» ----------
const PART3_QUESTIONS: TrkiQuestion[] = [
  {
    id: "a1-r-009",
    part: 3,
    context: "", contextEs: "", contextEn: "",
    passage: "Эрмитаж — это большой и красивый музей в Санкт-Петербурге. В нём три миллиона произведений искусства. Если вы хотите увидеть каждое произведение искусства, вы должны ходить в Эрмитаж 25 лет. Гулять по музею нужно будет 8 часов каждый день!",
    questionText: "Эта статья о/об … .",
    options: ["о времени", "о музее", "об искусстве"],
    answer: "о музее",
    explanation: "El texto trata del Эрмитаж (un museo): su tamaño y cuánto tiempo hace falta para visitarlo. El tema principal es el museo, no el tiempo ni el arte en general.",
    explanationEn: "The text is about the Hermitage (a museum): its size and visit time. Main topic is the museum, not time or art in general.",
  },
  {
    id: "a1-r-010",
    part: 3,
    context: "", contextEs: "", contextEn: "",
    passage: "Шахматы появились в Индии и назывались «чатуранга». Из Индии они пришли в другие страны. В XIX веке шахматы стали профессиональным спортом. Самая долгая игра в шахматы длилась 20 часов и 15 минут. Её сыграли Горан Арсович и Иван Николич в 1989 году.",
    questionText: "Эта статья о/об … .",
    options: ["об истории шахмат", "об известных спортсменах", "о путешествии в Индию"],
    answer: "об истории шахмат",
    explanation: "El texto recorre el origen (India), expansión y profesionalización del ajedrez, y un récord histórico. Tema: la historia del ajedrez. No habla de deportistas famosos ni de un viaje.",
    explanationEn: "The text covers chess's origin (India), spread, professionalization and a historic record. Topic: chess history. Not famous athletes or a trip.",
  },
  {
    id: "a1-r-011",
    part: 3,
    context: "", contextEs: "", contextEn: "",
    passage: "Сейчас 56 % человечества живёт в городах. Жизнь в городе имеет плюсы и минусы. Здесь есть университеты, много работы. В свободное время можно пойти в музей, театр, ресторан. Но в больших городах не бывает тихо. Всё время ездят машины и работает техника.",
    questionText: "Эта статья о … .",
    options: ["о жизни студентов", "о работе и отдыхе", "о жизни в городе"],
    answer: "о жизни в городе",
    explanation: "El texto describe ventajas y desventajas de vivir en la ciudad. Tema: «о жизни в городе». Menciona trabajo y ocio como ejemplos, pero el tema central es la vida urbana, no los estudiantes.",
    explanationEn: "The text describes pros and cons of city life. Topic: «о жизни в городе». Work and leisure are examples; the central theme is urban life, not students.",
  },
  {
    id: "a1-r-012",
    part: 3,
    context: "", contextEs: "", contextEn: "",
    passage: "Искусство балета появилось в Европе в XVI веке. История русского балета началась в XVII веке. В 1738 открылась первая петербургская балетная школа. В наше время балет очень популярен в России, и во всём мире известны романтические балеты русского композитора П.И. Чайковского.",
    questionText: "Эта статья о/об … .",
    options: ["об известном композиторе", "о русском балете", "о школах Санкт-Петербурга"],
    answer: "о русском балете",
    explanation: "El texto narra la historia del ballet ruso (siglo XVII, escuela de 1738, popularidad actual, ballets de Chaikovski). Tema: «о русском балете». Chaikovski y la escuela se mencionan como datos dentro de ese tema.",
    explanationEn: "The text narrates Russian ballet's history (17th c., 1738 school, current popularity, Tchaikovsky's ballets). Topic: «о русском балете». Tchaikovsky and the school are details within it.",
  },
];

// ---------- ЧАСТЬ 4 (Q13–20): Текст «Карелия / Мелодия Севера» ----------
const KARELIA_TEXT =
  "Туристическая компания «Твой тур» приглашает в Карелию! Летом открывается новая программа «Мелодия Севера». Туристов ждут музыкальный фестиваль в парке Рускеала и исторические экскурсии по городу Сортавала. Программа «Мелодия Севера» продолжается три дня. Первый день — экскурсии по Сортавале. Второй и третий дни — концерты на фестивале в Рускеале.\n" +
  "Город Сортавала маленький и уютный. Здесь приятно погулять по улицам, пойти в ресторан и попробовать вкусные карельские блюда. Рекомендуем уху — суп из рыбы — и калитки — карельские пирожки. В Сортавале есть музей, где можно узнать об истории Карелии. Недалеко от Сортавалы находится гора Паасонвуори. Она невысокая, всего 72,2 метра. Но здесь уникальная природа и фантастический вид на лес, озеро и город.\n" +
  "Первый музыкальный фестиваль Ruskeala Symphony, или «Рускеальская симфония», был в июле 2017 года. Этот фестиваль необычный — его концерты можно слушать в парке Рускеала. Это природный парк, где есть горы, скалы и озеро. Музыкальная программа — классика, джаз, рок и другие жанры. На фестиваль приезжают музыканты из Европы, Китая, Аргентины. Фестиваль был даже в 2020 году. Это было трудное время пандемии COVID-19, но музыканты приготовили программу, и концерт был отличным. На фестивале было 5000 гостей! Добрая традиция фестиваля продолжается только 5 лет, но его уже очень любят люди. Ведь здесь можно так хорошо отдохнуть!";

const PART4_QUESTIONS: TrkiQuestion[] = [
  {
    id: "a1-r-013",
    part: 4,
    context: "", contextEs: "", contextEn: "",
    passage: KARELIA_TEXT,
    questionText: "Летом в Карелии откроется … .",
    options: ["фирма «Твой тур»", "туристическая программа", "исторический музей"],
    answer: "туристическая программа",
    explanation: "El texto dice: «открывается новая программа «Мелодия Севера»». Lo que se abre es una туристическая программа. «Твой тур» es la empresa que invita (ya existe), y el museo está en Сортавала, no es lo que se abre.",
    explanationEn: "The text says a new program «Мелодия Севера» opens. What opens is a tourist program. «Твой тур» is the inviting company (existing); the museum is in Sortavala, not what opens.",
  },
  {
    id: "a1-r-014",
    part: 4,
    context: "", contextEs: "", contextEn: "",
    passage: KARELIA_TEXT,
    questionText: "Концерты на фестивале будут идти … .",
    options: ["один день", "два дня", "три дня"],
    answer: "два дня",
    explanation: "El programa dura tres días, pero los conciertos son «Второй и третий дни — концерты», es decir, dos días. La pregunta es por los conciertos, no por el programa entero.",
    explanationEn: "The program lasts three days, but concerts are on «Второй и третий дни» = two days. The question asks about concerts, not the whole program.",
  },
  {
    id: "a1-r-015",
    part: 4,
    context: "", contextEs: "", contextEn: "",
    passage: KARELIA_TEXT,
    questionText: "Калитки — это … .",
    options: ["национальная еда", "ресторан в Сортавале", "карельская рыба"],
    answer: "национальная еда",
    explanation: "El texto explica: «калитки — карельские пирожки». Los пирожки son comida tradicional (национальная еда). No es un restaurante ni pescado.",
    explanationEn: "The text says «калитки — карельские пирожки» (Karelian pies). Pies are traditional food (национальная еда). Not a restaurant or fish.",
  },
  {
    id: "a1-r-016",
    part: 4,
    context: "", contextEs: "", contextEn: "",
    passage: KARELIA_TEXT,
    questionText: "Гора Паасонвуори находится … .",
    options: ["в Рускеале", "рядом с Сортавалой", "в 72,2 метра от Сортавалы"],
    answer: "рядом с Сортавалой",
    explanation: "«Недалеко от Сортавалы находится гора Паасонвуори» → está cerca de Сортавала. Los 72,2 metros son la altura de la montaña, no la distancia. No está en Рускеала.",
    explanationEn: "«Недалеко от Сортавалы находится гора Паасонвуори» → near Sortavala. The 72.2 m is its height, not distance. It's not in Ruskeala.",
  },
  {
    id: "a1-r-017",
    part: 4,
    context: "", contextEs: "", contextEn: "",
    passage: KARELIA_TEXT,
    questionText: "Первый фестиваль «Рускеальская симфония» был летом … года.",
    options: ["2017", "2019", "2020"],
    answer: "2017",
    explanation: "«Первый музыкальный фестиваль … был в июле 2017 года». El primer festival fue en 2017. 2020 se menciona como año de pandemia (no el primero); 2019 no aparece.",
    explanationEn: "«Первый музыкальный фестиваль … был в июле 2017 года». The first festival was in 2017. 2020 is the pandemic year; 2019 isn't mentioned.",
  },
  {
    id: "a1-r-018",
    part: 4,
    context: "", contextEs: "", contextEn: "",
    passage: KARELIA_TEXT,
    questionText: "Концерты фестиваля зрители слушают в … .",
    options: ["ресторане", "музее", "парке"],
    answer: "парке",
    explanation: "«его концерты можно слушать в парке Рускеала». Los espectadores escuchan los conciertos en el parque. No en restaurante ni museo.",
    explanationEn: "«его концерты можно слушать в парке Рускеала». Listeners hear concerts in the park. Not restaurant or museum.",
  },
  {
    id: "a1-r-019",
    part: 4,
    context: "", contextEs: "", contextEn: "",
    passage: KARELIA_TEXT,
    questionText: "На концерте были … .",
    options: ["только музыканты из Карелии", "только европейские музыканты", "музыканты из разных стран"],
    answer: "музыканты из разных стран",
    explanation: "«На фестиваль приезжают музыканты из Европы, Китая, Аргентины» → de distintos países. No solo de Карелия ni solo europeos.",
    explanationEn: "«На фестиваль приезжают музыканты из Европы, Китая, Аргентины» → from different countries. Not only Karelia or only Europeans.",
  },
  {
    id: "a1-r-020",
    part: 4,
    context: "", contextEs: "", contextEn: "",
    passage: KARELIA_TEXT,
    questionText: "В год пандемии COVID-19 на фестивале было … гостей.",
    options: ["1500", "2500", "5000"],
    answer: "5000",
    explanation: "«На фестивале было 5000 гостей!» (en 2020, año de pandemia). La cifra correcta es 5000.",
    explanationEn: "«На фестивале было 5000 гостей!» (in 2020, the pandemic year). The correct number is 5000.",
  },
];

// ---------- ЧАСТЬ 5 (Q21–30): Текст «Александра Пахмутова» ----------
const PAKHMUTOVA_TEXT =
  "Александра Николаевна Пахмутова — известный российский композитор. Она написала более 400 прекрасных песен.\n" +
  "Александра Пахмутова родилась 9 ноября 1929 года в Бекетовке (сейчас это район города Волгограда). Она росла в дружной семье. В семье все любили музыку и песни: и родители, и Александра, и три её сестры. Отец хорошо играл на пианино. Александра начала играть на пианино раньше, чем начала читать. Ей было тогда 4 года. Когда ей было 7 лет, Александра начала учиться в школе. Но она хотела стать музыкантом, поэтому поступила в музыкальную школу. Учиться в двух школах было, конечно, трудно, но Александра всегда училась хорошо.\n" +
  "После окончания школы Александра поехала учиться в Москву. Она поступила в Московскую государственную консерваторию. Здесь её учителями стали известные композиторы. Александра много и серьёзно занималась музыкой. Она занималась музыкой всегда: и в выходные дни, и в праздники.\n" +
  "Сейчас Александра Николаевна Пахмутова — известный композитор. Она живёт в Москве. Её муж Николай Добронравов — известный поэт. Вместе они написали много хороших песен: «Надежда», «Нежность» и другие.\n" +
  "Александра Пахмутова много ездила по России и встречалась с интересными людьми: космонавтами, строителями, спортсменами. О чём пишет песни Александра Пахмутова? Она пишет песни о родине, мире, дружбе, счастье, любви. Александра Пахмутова — уникальный, талантливый и добрый человек. И её песни красивые, умные, добрые. Музыку Александры Николаевны Пахмутовой знают и любят люди в разных странах мира.\n" +
  "Александра Николаевна интересуется не только музыкой, но и спортом. Ей нравится футбол. Её любимый футбольный клуб — «Ротор». Это клуб из Волгограда.";

const PART5_QUESTIONS: TrkiQuestion[] = [
  {
    id: "a1-r-021",
    part: 5,
    context: "", contextEs: "", contextEn: "",
    passage: PAKHMUTOVA_TEXT,
    questionText: "Этот текст можно назвать … .",
    options: ["«Музыканты России»", "«Музыка и спорт»", "«Жизнь талантливого композитора»"],
    answer: "«Жизнь талантливого композитора»",
    explanation: "El texto es una biografía de Пахмутова (nacimiento, familia, estudios, carrera, marido, temas de sus canciones, aficiones). El título más adecuado: «Жизнь талантливого композитора». Los otros son parciales.",
    explanationEn: "The text is a biography of Pakhmutova. Best title: «Жизнь талантливого композитора». The others are partial.",
  },
  {
    id: "a1-r-022",
    part: 5,
    context: "", contextEs: "", contextEn: "",
    passage: PAKHMUTOVA_TEXT,
    questionText: "Александра Пахмутова родилась … .",
    options: ["весной", "осенью", "летом"],
    answer: "осенью",
    explanation: "«родилась 9 ноября» → noviembre = otoño. Por tanto, «осенью». (Noviembre en el hemisferio norte es otoño.)",
    explanationEn: "«родилась 9 ноября» → November = autumn. So «осенью». (November is autumn in the northern hemisphere.)",
  },
  {
    id: "a1-r-023",
    part: 5,
    context: "", contextEs: "", contextEn: "",
    passage: PAKHMUTOVA_TEXT,
    questionText: "В семье А. Пахмутовой музыка нравилась … .",
    options: ["только отцу и Александре", "Александре и её сёстрам", "Александре, её родителям и сёстрам"],
    answer: "Александре, её родителям и сёстрам",
    explanation: "«В семье все любили музыку и песни: и родители, и Александра, и три её сестры» → toda la familia: Александра, sus padres y sus hermanas. Es la opción más completa y fiel.",
    explanationEn: "«В семье все любили музыку … и родители, и Александра, и три её сестры» → the whole family. The most complete, faithful option.",
  },
  {
    id: "a1-r-024",
    part: 5,
    context: "", contextEs: "", contextEn: "",
    passage: PAKHMUTOVA_TEXT,
    questionText: "Александра начала играть на пианино, когда … .",
    options: ["научилась читать", "пошла в школу", "ей было четыре года"],
    answer: "ей было четыре года",
    explanation: "«начала играть на пианино раньше, чем начала читать. Ей было тогда 4 года». Empezó a los 4 años (antes de saber leer y antes de la escuela).",
    explanationEn: "«начала играть на пианино раньше, чем начала читать. Ей было тогда 4 года». She started at 4 (before reading and before school).",
  },
  {
    id: "a1-r-025",
    part: 5,
    context: "", contextEs: "", contextEn: "",
    passage: PAKHMUTOVA_TEXT,
    questionText: "После школы Александра … .",
    options: ["осталась в Волгограде", "путешествовала по миру", "училась в Москве"],
    answer: "училась в Москве",
    explanation: "«После окончания школы Александра поехала учиться в Москву. Она поступила в … консерваторию». Estudió en Moscú. No se quedó en Волгоград ni viajó por el mundo.",
    explanationEn: "«После окончания школы Александра поехала учиться в Москву …». She studied in Moscow. She didn't stay in Volgograd or travel the world.",
  },
  {
    id: "a1-r-026",
    part: 5,
    context: "", contextEs: "", contextEn: "",
    passage: PAKHMUTOVA_TEXT,
    questionText: "Александра занималась музыкой … .",
    options: ["каждый день", "только по праздникам", "в выходные и праздники"],
    answer: "каждый день",
    explanation: "«Она занималась музыкой всегда: и в выходные дни, и в праздники». «Всегда» = todos los días. Las opciones «только по праздникам» y «в выходные и праздники» recogen solo parte; el sentido es que practicaba siempre.",
    explanationEn: "«Она занималась музыкой всегда: и в выходные дни, и в праздники». «Всегда» = every day. The other options capture only part; the meaning is she practiced always.",
  },
  {
    id: "a1-r-027",
    part: 5,
    context: "", contextEs: "", contextEn: "",
    passage: PAKHMUTOVA_TEXT,
    questionText: "Муж А. Пахмутовой … .",
    options: ["пишет тексты для песен", "играет на пианино", "умеет красиво петь"],
    answer: "пишет тексты для песен",
    explanation: "«муж Николай Добронравов — известный поэт. Вместе они написали много … песен». Es poeta = escribe textos/letras de canciones. No toca el piano ni canta.",
    explanationEn: "«муж … Добронравов — известный поэт. Вместе они написали много … песен». He's a poet = writes song lyrics. He doesn't play piano or sing.",
  },
  {
    id: "a1-r-028",
    part: 5,
    context: "", contextEs: "", contextEn: "",
    passage: PAKHMUTOVA_TEXT,
    questionText: "А. Пахмутова … .",
    options: ["не любит путешествовать", "знает много интересных людей", "пишет песни о космонавтах"],
    answer: "знает много интересных людей",
    explanation: "«много ездила по России и встречалась с интересными людьми: космонавтами, строителями, спортсменами» → conoce a mucha gente interesante. No dice que no le guste viajar, ni que escriba sobre cosmonautas (los conoció, pero canta sobre родина/мир/дружба).",
    explanationEn: "«много ездила … встречалась с интересными людьми: космонавтами, строителями, спортсменами» → knows many interesting people. She doesn't dislike travel, nor write about cosmonauts (she met them; her songs are about homeland/peace/friendship).",
  },
  {
    id: "a1-r-029",
    part: 5,
    context: "", contextEs: "", contextEn: "",
    passage: PAKHMUTOVA_TEXT,
    questionText: "Песни А. Пахмутовой знают … .",
    options: ["во всём мире", "только в России", "только в Москве и Волгограде"],
    answer: "во всём мире",
    explanation: "«Музыку … Пахмутовой знают и любят люди в разных странах мира» → en todo el mundo. No solo en Rusia ni en Moscú/Волгоград.",
    explanationEn: "«Музыку … Пахмутовой знают и любят люди в разных странах мира» → all over the world. Not only in Russia or Moscow/Volgograd.",
  },
  {
    id: "a1-r-030",
    part: 5,
    context: "", contextEs: "", contextEn: "",
    passage: PAKHMUTOVA_TEXT,
    questionText: "Александра Пахмутова … .",
    options: ["занимается футболом", "интересуется спортом", "любит московский футбольный клуб"],
    answer: "интересуется спортом",
    explanation: "«интересуется не только музыкой, но и спортом. Ей нравится футбол». Le interesa el deporte. No «занимается» (no lo practica), y su club «Ротор» es de Волгоград, no de Moscú.",
    explanationEn: "«интересуется не только музыкой, но и спортом. Ей нравится футбол». She's interested in sport. She doesn't «занимается» (play) it, and her club «Ротор» is from Volgograd, not Moscow.",
  },
];

export const A1_READING_POOL: TrkiQuestion[] = [
  ...PART1_QUESTIONS,
  ...PART2_QUESTIONS,
  ...PART3_QUESTIONS,
  ...PART4_QUESTIONS,
  ...PART5_QUESTIONS,
];
