// B2 · Швейцария: Оля Журанова, студентка с твёрдым характером, работает
// ради поездки; адаптация урока 9 «Дороги в Россию 3».

import { buildV3Context } from "../escucha-v3-builder";

export const B2_SHVEJTSARIYA = buildV3Context({
  id: "b2-shveytsariya",
  level: "B2",
  labelRu: "Швейцария",
  title: ["Suiza", "Switzerland"],
  description: [
    "Olya Zhuranova, una estudiante decidida, trabaja para costear su viaje a Suiza; con la ayuda de Anna y Dmitry prepara documentos, idioma y equipaje.",
    "Olya Zhuranova, a determined student, works to pay for her trip to Switzerland; with help from Anna and Dmitry she prepares documents, language and luggage."
  ],
  requires: ["b2-muzyka"],
  sourceLabel: "Дорога в Россию 3",
  sourceReference: "Inspirado en «Дорога в Россию 3», unidad 9, adaptado como relato original",
  story: [
    ["s01", "narrator", "Оля Журанова учится на третьем курсе и давно мечтает увидеть Швейцарию."],
    ["s02", "anna", "Она говорит, что поедет туда даже если придётся долго работать."],
    ["s03", "dmitry", "Я помню, как она готовилась к экзаменам: никогда не сдавалась."],
    ["s04", "narrator", "На столе у Оли лежит карта и несколько буклетов с горами."],
    ["s05", "anna", "Мне кажется, она уже решила всё за нас."],
    ["s06", "dmitry", "Я предлагаю найти подработку на каникулах."],
    ["s07", "dmitry", "Тогда поедем вместе, я помогу с билетами."],
    ["s08", "narrator", "Оля улыбается и достаёт тетрадь с планом."],

    ["s09", "narrator", "Утром Оля идёт в кафе, где работает по выходным."],
    ["s10", "anna", "Я заменю тебя в библиотеке, если нужно."],
    ["s11", "narrator", "Оля отказывается: она хочет заработать сама."],
    ["s12", "dmitry", "Он приносит объявления о подработке в студенческом клубе."],
    ["s13", "narrator", "За смену она получает деньги и сразу откладывает их."],
    ["s14", "anna", "Сколько уже собрано на поездку?"],
    ["s15", "narrator", "Оля показывает тетрадь: цифра растёт каждый день."],
    ["s16", "narrator", "Вечером они считают деньги за чаем в общежитии."],

    ["s17", "narrator", "Мария работает в туристическом агентстве и помогает им."],
    ["s18", "maria", "Для поездки нужны документы и страховка."],
    ["s19", "dmitry", "Я уже нашёл адрес посольства на карте."],
    ["s20", "anna", "А я буду учить немецкий, там говорят по-немецки."],
    ["s21", "narrator", "Оля занимается языком каждое утро перед работой."],
    ["s22", "narrator", "Она признаётся, что грамматика даётся ей непросто."],
    ["s23", "dmitry", "Но ты же выучила слова за месяц!"],
    ["s24", "maria", "Я советую не бояться ошибок в разговоре."],

    ["s25", "narrator", "Проходит месяц, и Оля собирает чемодан."],
    ["s26", "anna", "Ты правда уезжаешь на две недели?"],
    ["s27", "narrator", "Оля кивает: билет уже куплен, обратный тоже."],
    ["s28", "dmitry", "Мы проводим тебя на вокзал рано утром."],
    ["s29", "narrator", "В вагоне она читает свои заметки о маршруте."],
    ["s30", "maria", "Я отправила тебе адрес гостиницы в Цюрихе."],
    ["s31", "narrator", "За окном меняются поля и небольшие города."],
    ["s32", "narrator", "Оля пишет Анне короткое сообщение из поезда."],

    ["s33", "narrator", "В Цюрихе её встречает хозяин гостиницы."],
    ["s34", "narrator", "Оля устраивается на лёгкую работу в маленьком кафе."],
    ["s35", "anna", "Напиши, как тебе там живётся."],
    ["s36", "dmitry", "И сфотографируй горы, мы ждём!"],
    ["s37", "narrator", "Днём она работает, вечером гуляет по городу."],
    ["s38", "maria", "Главное — не забывай про расписание поездов."],
    ["s39", "narrator", "Оля поднимается на гору и долго смотрит вдаль."],
    ["s40", "narrator", "В письме она говорит, что усталость приятная."],

    ["s41", "narrator", "Через две недели Оля возвращается домой."],
    ["s42", "anna", "Ты очень изменилась, расскажи всё по порядку."],
    ["s43", "dmitry", "Я думал, тебе будет трудно без языка."],
    ["s44", "narrator", "Оля отвечает, что разговорный язык стал привычнее."],
    ["s45", "narrator", "Она привозит открытки и маленький сувенир для Марии."],
    ["s46", "maria", "Твоя настойчивость произвела впечатление на всех."],
    ["s47", "narrator", "Оля уже планирует следующую поездку и новую работу."],
    ["s48", "narrator", "Анна и Дмитрий знают: она всегда найдёт способ."]
  ],
  parts: [
    ["Parte 1 · La decisión", "Part 1 · The decision"],
    ["Parte 2 · El trabajo para el viaje", "Part 2 · Working for the trip"],
    ["Parte 3 · Documentos e idioma", "Part 3 · Documents and language"],
    ["Parte 4 · La partida", "Part 4 · Departure"],
    ["Parte 5 · En Suiza", "Part 5 · In Switzerland"],
    ["Parte 6 · El regreso", "Part 6 · Return"]
  ],
  partExercises: [
    {
      answer: "b",
      newWords: 4,
      options: [
        ["a", "Оля уже поехала и работает в Цюрихе.", "Todavía está preparando el viaje.", "She is still preparing the trip."],
        ["b", "Оля Журанова мечтает о Швейцарии и готова ради поездки долго работать; Анна и Дмитрий поддерживают её, предлагают искать подработку и помогают составить план в тетради.", "", ""],
        ["c", "Она мечтает поехать в Италию, а не в Швейцарию.", "Su destino es Suiza.", "Her destination is Switzerland."],
        ["d", "Анна отговаривает её от поездки.", "Anna la apoya y se ofrece a ayudar.", "Anna supports her and offers help."],
        ["e", "Оля боится работы и бросает план.", "Acepta trabajar y escribe un plan.", "She accepts work and writes a plan."]
      ]
    },
    {
      answer: "d",
      newWords: 4,
      options: [
        ["a", "Анна полностью заменяет Олю в кафе.", "Olya rechaza que la sustituyan.", "Olya refuses to be replaced."],
        ["b", "Оля тратит все деньги сразу после смены.", "Guarda el dinero cada turno.", "She saves the money from each shift."],
        ["c", "Дмитрий запретил ей работать.", "Dmitry trae anuncios de trabajos.", "Dmitry brings job ads."],
        ["d", "Оля работает по выходным в кафе и откладывает каждую смену, потому что хочет заработать сама; Анна предлагает замену, но она отказывается, и вечером все считают деньги в общежитии.", "", ""],
        ["e", "За месяц она не собрала ничего.", "La cifra crece cada día.", "The amount grows every day."]
      ]
    },
    {
      answer: "c",
      newWords: 5,
      options: [
        ["a", "Для поездки достаточно только билета.", "También hacen falta documentos y seguro.", "Documents and insurance are needed too."],
        ["b", "Оля не занимается языком и ничего не понимает.", "Estudia cada mañana antes de trabajar.", "She studies every morning before work."],
        ["c", "Мария объясняет, что нужны документы и страховка, Дмитрий ищет адрес посольства, а Оля каждый день занимается языком, хотя грамматика даётся ей непросто; Анна учит немецкий вместе с ней.", "", ""],
        ["d", "Грамматика даётся ей легко с первого дня.", "Reconoce que le resulta difícil.", "She admits it is hard for her."],
        ["e", "Адрес посольства ищет Анна, а не Дмитрий.", "Es Dmitry quien lo busca en el mapa.", "Dmitry is the one looking for it on the map."]
      ]
    },
    {
      answer: "a",
      newWords: 4,
      options: [
        ["a", "Через месяц билеты уже куплены, включая обратный, и Оля отправляется в путь; Анна и Дмитрий провожают её на вокзале, а в вагоне она перечитывает заметки о маршруте.", "", ""],
        ["b", "Оля едет на три месяца без обратного билета.", "El viaje dura dos semanas y hay billete de vuelta.", "The trip lasts two weeks and there is a return ticket."],
        ["c", "Провожать её приходит только Мария.", "La acompañan Anna y Dmitry.", "Anna and Dmitry see her off."],
        ["d", "Она летит на самолёте, а не на поезде.", "Sale en tren desde la estación.", "She leaves by train from the station."],
        ["e", "В вагоне она спит и ничего не читает.", "Lee sus notas sobre la ruta.", "She reads her notes about the route."]
      ]
    },
    {
      answer: "e",
      newWords: 5,
      options: [
        ["a", "Оля работает в больнице и не гуляет по городу.", "Trabaja en un café pequeño y pasea por la ciudad.", "She works in a small café and walks around the city."],
        ["b", "Она живёт у Марии в деревне.", "Se aloja en un hotel de Zúrich.", "She stays at a hotel in Zurich."],
        ["c", "Вечером она только спит и не пишет писем.", "Escribe a Anna y a Dmitry.", "She writes to Anna and Dmitry."],
        ["d", "Она забыла адрес гостиницы и не нашла кафе.", "María le envió la dirección y encontró el café.", "Maria sent her the address and she found the café."],
        ["e", "В Цюрихе Оля живёт в гостинице и работает в маленьком кафе: днём она занята делом, вечером гуляет по городу, поднимается на гору и пишет Анне и Дмитрию о приятной усталости.", "", ""]
      ]
    },
    {
      answer: "c",
      newWords: 4,
      options: [
        ["a", "Оля возвращается и больше никуда не едет.", "Ya planea otro viaje y otro trabajo.", "She is already planning another trip and job."],
        ["b", "Она привозит подарок только для Дмитрия.", "También trae algo para María.", "She also brings something for Maria."],
        ["c", "Вернувшись домой, Оля рассказывает всё по порядку, привозит открытки и сувенир для Марии, признаёт, что язык стал привычнее, и объявляет, что уже планирует новую поездку.", "", ""],
        ["d", "Она говорит, что язык остался совсем непонятным.", "Dice que se le hizo más habitual.", "She says it became more familiar."],
        ["e", "Мария считает, что поездка была напрасной.", "Subraya lo mucho que impresionó su constancia.", "She stresses how impressive her persistence was."]
      ]
    }
  ],
  finals: [
    {
      ru: "Куда мечтает поехать Оля?",
      es: "¿Adónde sueña con ir Olya?",
      en: "Where does Olya dream of going?",
      evidence: ["s01", "s04", "s08"],
      answer: "b",
      trap: "lugar",
      newWords: 3,
      options: [
        ["a", "Она мечтает поехать в Италию.", "Su meta es Suiza.", "Her goal is Switzerland."],
        ["b", "Оля Журанова, студентка третьего курса, мечтает увидеть Швейцарию; на её столе лежат карта и буклеты с горами, а вокруг она уже делает пометки в тетради.", "", ""],
        ["c", "Ей хочется остаться дома и не работать.", "Está decidida a viajar y a trabajar para ello.", "She is determined to travel and work for it."],
        ["d", "Она учится на первом курсе.", "Está en tercer curso.", "She is in her third year."],
        ["e", "Карта на столе изображает пустыню.", "El mapa muestra montañas.", "The map shows mountains."]
      ]
    },
    {
      ru: "Почему Оля хочет заработать деньги сама?",
      es: "¿Por qué quiere Olya ganar el dinero ella misma?",
      en: "Why does Olya want to earn the money herself?",
      evidence: ["s10", "s11", "s13"],
      answer: "a",
      trap: "persona",
      newWords: 4,
      options: [
        ["a", "Анна предлагает заменить Олю в библиотеке, но та отказывается: она намерена самой платить за поездку, поэтому работает по выходным в кафе и сразу откладывает заработанные деньги.", "", ""],
        ["b", "Она откладывает деньги на новый телефон.", "Los ahorros son para el viaje.", "Her savings are for the trip."],
        ["c", "Анна всё же заменяет её в кафе.", "Olya rechaza la ayuda y hace el turno.", "Olya refuses help and does the shift."],
        ["d", "Оля работает только летом, а не по выходным.", "Trabaja los fines de semana.", "She works at weekends."],
        ["e", "Она тратит деньги на книги.", "Los guarda después de cada turno.", "She puts them aside after each shift."]
      ]
    },
    {
      ru: "Что нужно для поездки, по словам Марии?",
      es: "¿Qué se necesita para el viaje según María?",
      en: "What is needed for the trip according to Maria?",
      evidence: ["s17", "s18", "s19"],
      answer: "d",
      trap: "palabra",
      newWords: 4,
      options: [
        ["a", "Достаточно только купить билет.", "Hacen falta también documentos y seguro.", "Documents and insurance are also needed."],
        ["b", "Мария говорит, что документы не нужны.", "Dice claramente que sí hacen falta.", "She clearly says they are needed."],
        ["c", "Нужна только страховка, без документов.", "Se necesitan ambas cosas.", "Both things are needed."],
        ["d", "Мария из туристического агентства предупреждает, что одного желания мало: Оле нужны документы и страховка, поэтому она готовит их заранее, пока Дмитрий ищет адрес посольства.", "", ""],
        ["e", "Мария работает в посольстве.", "Trabaja en una agencia de viajes.", "She works at a travel agency."]
      ]
    },
    {
      ru: "Какой язык учит Анна для поездки?",
      es: "¿Qué idioma estudia Anna para el viaje?",
      en: "Which language is Anna studying for the trip?",
      evidence: ["s20", "s21", "s24"],
      answer: "c",
      trap: "palabra",
      newWords: 4,
      options: [
        ["a", "Анна учит французский.", "Decide estudiar alemán.", "She decides to study German."],
        ["b", "Анна не собирается учить язык.", "Lo estudia para el viaje.", "She studies it for the trip."],
        ["c", "Анна решает учить немецкий, потому что в Швейцарии говорят по-немецки; Оля тоже занимается каждое утро перед работой, и Мария советует не бояться ошибок в разговоре.", "", ""],
        ["d", "Оля занимается языком только вечером.", "Lo hace por la mañana, antes del trabajo.", "She does it in the morning, before work."],
        ["e", "В Швейцарии говорят только по-русски.", "Se habla alemán allí.", "German is spoken there."]
      ]
    },
    {
      ru: "На сколько Оля уезжает?",
      es: "¿Por cuánto tiempo se va Olya?",
      en: "How long is Olya going away for?",
      evidence: ["s26", "s27", "s41"],
      answer: "e",
      trap: "numero",
      newWords: 3,
      options: [
        ["a", "На три недели.", "Son dos semanas.", "It is two weeks."],
        ["b", "На один месяц.", "El texto dice dos semanas.", "The text says two weeks."],
        ["c", "Насовсем, без обратного билета.", "Compra también el billete de vuelta.", "She also buys the return ticket."],
        ["d", "На две недели, но обратного билета нет.", "Sí hay billete de vuelta.", "There is a return ticket."],
        ["e", "Анна удивляется, что Оля уезжает всего на две недели, но билет уже куплен вместе с обратным, и через эти две недели она действительно возвращается домой.", "", ""]
      ]
    },
    {
      ru: "Кто встречает Олю в Цюрихе?",
      es: "¿Quién recibe a Olya en Zúrich?",
      en: "Who meets Olya in Zurich?",
      evidence: ["s30", "s33", "s34"],
      answer: "b",
      trap: "persona",
      newWords: 3,
      options: [
        ["a", "Её встречает Дмитрий, приехавший раньше.", "Dmitry se queda en casa.", "Dmitry stays at home."],
        ["b", "Её встречает хозяин гостиницы, после чего она селится и устраивается на лёгкую работу в маленьком кафе; Мария заранее прислала адрес, а Анна и Дмитрий ждут известий.", "", ""],
        ["c", "В аэропорту её встречает Мария.", "Maria solo envió la dirección por mensaje.", "Maria only sent the address by message."],
        ["d", "Хозяин гостиницы отказался её пустить.", "La recibe y ella se aloja allí.", "He welcomes her and she stays there."],
        ["e", "Оля сразу едет обратно домой.", "Se queda a trabajar y a recorrer la ciudad.", "She stays to work and explore the city."]
      ]
    },
    {
      ru: "Как Оля проводит дни в Швейцарии?",
      es: "¿Cómo pasa Olya sus días en Suiza?",
      en: "How does Olya spend her days in Switzerland?",
      evidence: ["s37", "s38", "s39"],
      answer: "a",
      trap: "tiempo",
      newWords: 4,
      options: [
        ["a", "Дни проходят по расписанию: с утра она работает в кафе, после обеда гуляет по городу и поднимается на гору, а Мария напоминает ей не забывать про время поездов.", "", ""],
        ["b", "Она целыми днями спит в гостинице.", "Trabaja de día y pasea por la tarde.", "She works by day and walks in the evening."],
        ["c", "Она работает ночью и отдыхает днём.", "Es al revés: trabaja de día.", "It is the other way round: she works by day."],
        ["d", "На гору она не поднималась.", "Sube a la montaña y mira a lo lejos.", "She climbs the mountain and gazes into the distance."],
        ["e", "Она каждый день ездит в другой город.", "Permanece en la ciudad y recorre sus calles.", "She stays in the city and walks its streets."]
      ]
    },
    {
      ru: "Что Оля написала Анне из поезда?",
      es: "¿Qué escribió Olya a Anna desde el tren?",
      en: "What did Olya write to Anna from the train?",
      evidence: ["s32", "s35", "s40"],
      answer: "d",
      trap: "direccion",
      newWords: 3,
      options: [
        ["a", "Сообщение было отправлено Марии, а не Анне.", "El destinatario es Anna.", "The recipient is Anna."],
        ["b", "Она написала, что усталость ужасная.", "Dice que es agradable.", "She says it is pleasant."],
        ["c", "Она вообще не писала из поезда.", "Envía un mensaje corto desde el tren.", "She sends a short message from the train."],
        ["d", "Из поезда она отправила Анне короткое сообщение о дороге; позже в письме она добавила, что усталость приятная, и попросила передать привет Дмитрию и Марии.", "", ""],
        ["e", "Она попросила прислать билеты.", "Los billetes ya estaban comprados.", "The tickets had already been bought."]
      ]
    },
    {
      ru: "Что Дмитрий думал о языке перед поездкой?",
      es: "¿Qué pensaba Dmitry del idioma antes del viaje?",
      en: "What did Dmitry think about the language before the trip?",
      evidence: ["s43", "s44"],
      answer: "e",
      trap: "negacion",
      newWords: 3,
      options: [
        ["a", "Дмитрий был уверен, что язык ей не нужен.", "Precisamente temía lo contrario.", "He feared the opposite."],
        ["b", "Он думал, что она выучит язык за один день.", "Duda de que pueda arreglárselo sin idioma.", "He doubts she can manage without the language."],
        ["c", "Оля призналась, что ничего не понимала.", "Dice que el lenguaje cotidiano le resulta familiar.", "She says everyday speech feels familiar."],
        ["d", "Дмитрий не имел такого мнения.", "Sí lo dice antes de la partida.", "He does say so before departure."],
        ["e", "Дмитрий признаётся, что боялся за Олю: ему казалось, без языка ей будет трудно; но она отвечает, что разговорный язык стал привычнее, и это удивило всех.", "", ""]
      ]
    },
    {
      ru: "Что Оля привезла Марии?",
      es: "¿Qué le trajo Olya a María?",
      en: "What did Olya bring back for Maria?",
      evidence: ["s17", "s45", "s46"],
      answer: "c",
      trap: "caso",
      newWords: 4,
      options: [
        ["a", "Она привезла сувенир для Анны.", "El recuerdo es para María.", "The souvenir is for Maria."],
        ["b", "Она ничего не привезла.", "Trae postales y un pequeño recuerdo.", "She brings postcards and a small souvenir."],
        ["c", "Она привезла открытки и маленький сувенир специально для Марии, которая помогла с документами; Мария ответила, что настойчивость Оли произвела впечатление на всех в агентстве.", "", ""],
        ["d", "Мария осталась недовольна подарком.", "Le impresionó la constancia de Olya.", "Olya's persistence impressed her."],
        ["e", "Сувенир она купила в метро.", "No se menciona el metro en la ciudad.", "The metro in the city is not mentioned."]
      ]
    },
    {
      ru: "Что Оля планирует дальше?",
      es: "¿Qué planea Olya ahora?",
      en: "What is Olya planning next?",
      evidence: ["s47", "s48"],
      answer: "b",
      trap: "tiempo",
      newWords: 3,
      options: [
        ["a", "Она решила больше не ездить.", "Al contrario, planea otro viaje.", "On the contrary, she plans another trip."],
        ["b", "Она не собирается останавливаться: уже планирует следующую поездку и новую работу, а Анна с Дмитрием уверены, что она всегда найдёт способ добиться своего в трудный момент.", "", ""],
        ["c", "Она хочет работать только в библиотеке.", "No se habla de la biblioteca como futuro.", "The library is not mentioned as her future."],
        ["d", "Анна и Дмитрий сомневаются в ней.", "Están seguros de que encontrará un modo.", "They are sure she will find a way."],
        ["e", "Она уже закончила все планы.", "Sus planes apenas empiezan.", "Her plans are just beginning."]
      ]
    },
    {
      ru: "Какое качество помогло Оле?",
      es: "¿Qué cualidad ayudó a Olya?",
      en: "Which quality helped Olya?",
      evidence: ["s03", "s46", "s48"],
      answer: "a",
      trap: "palabra",
      newWords: 4,
      options: [
        ["a", "Ей помогла настойчивость: ещё в университете она никогда не сдавалась на экзаменах, а в агентстве отметили, что именно её упорство произвело впечатление на всех.", "", ""],
        ["b", "Ей помогла удача и случай.", "Nadie habla de suerte.", "Nobody mentions luck."],
        ["c", "Она всегда сдавалась после первой неудачи.", "Nunca se rendía.", "She never gave up."],
        ["d", "Мария сделала всё за неё.", "Maria solo orienta y felicita.", "Maria only advises and congratulates."],
        ["e", "Ей помогли деньги родителей.", "Usó sus propios ahorros.", "She used her own savings."]
      ]
    }
  ]
});
