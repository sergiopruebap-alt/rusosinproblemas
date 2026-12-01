// A1 · По дороге: cómo llegar a la biblioteca, ampliado desde la unidad de
// Дорога в Россию 1 como historia continua.

import { buildV3Context } from "../escucha-v3-builder";

export const A1_DOROGA = buildV3Context({
  id: "a1-doroga",
  level: "A1",
  labelRu: "По дороге",
  title: ["Por el camino", "On the way"],
  description: [
    "Anna y Dmitry preguntan cómo llegar a la biblioteca: metro, autobús, indicaciones y una espera antes de entrar.",
    "Anna and Dmitry ask how to reach the library: metro, bus, directions and a wait before going in."
  ],
  requires: ["a1-magazin"],
  sourceLabel: "Дорога в Россию 1",
  sourceReference: "Unidad «Как добраться?», ampliada como relato original sobre la biblioteca",
  story: [
    ["s01", "narrator", "Утро. Анна и Дмитрий стоят у дома и держат карту города."],
    ["s02", "anna", "Сегодня мы идём в библиотеку, мне нужны книги."],
    ["s03", "dmitry", "Как добраться до библиотеки? Это далеко?"],
    ["s04", "narrator", "Анна показывает на синюю линию метро."],
    ["s05", "anna", "Метро быстрее, но автобус тоже подходит."],
    ["s06", "dmitry", "Сколько остановок до нужной улицы?"],
    ["s07", "narrator", "На карте написано: три остановки от дома."],
    ["s08", "narrator", "Они решают сначала спуститься в метро."],

    ["s09", "narrator", "Вход в метро находится за углом, рядом с аптекой."],
    ["s10", "anna", "Нам нужна станция «Парк культуры»."],
    ["s11", "dmitry", "Я куплю два билета в кассе."],
    ["s12", "narrator", "Поезд приходит быстро, вагон почти пустой."],
    ["s13", "anna", "Смотри, поезд идёт в сторону центра."],
    ["s14", "dmitry", "Хорошо, мы едем только три станции."],
    ["s15", "narrator", "Анна считает станции и смотрит на схему."],
    ["s16", "narrator", "На третьей станции они выходят и идут к лестнице."],

    ["s17", "narrator", "На улице они видят два выхода и не знают, куда идти."],
    ["s18", "dmitry", "Где выход к библиотеке? Я не вижу указателя."],
    ["s19", "narrator", "Рядом стоит девушка с сумкой и читает расписание."],
    ["s20", "anna", "Извините, вы не подскажете, где библиотека?"],
    ["s21", "maria", "Идите прямо, потом поверните направо у магазина."],
    ["s22", "maria", "Библиотека в сером здании, рядом с парком."],
    ["s23", "dmitry", "Спасибо! Это далеко отсюда?"],
    ["s24", "maria", "Пять минут пешком, вы не ошибётесь."],

    ["s25", "narrator", "Они идут прямо и считают дома по сторонам."],
    ["s26", "anna", "Вот магазин, значит, скоро поворот."],
    ["s27", "dmitry", "Смотри, автобус тоже едет к парку."],
    ["s28", "narrator", "Но до библиотеки осталось совсем немного."],
    ["s29", "anna", "Дверь библиотеки справа, под лестницей."],
    ["s30", "dmitry", "На часах без четверти одиннадцать."],
    ["s31", "narrator", "Анна толкает дверь, но она закрыта."],
    ["s32", "narrator", "На двери висит табличка: перерыв до одиннадцати."],

    ["s33", "dmitry", "Значит, мы пришли раньше открытия."],
    ["s34", "anna", "Подождём десять минут у входа."],
    ["s35", "narrator", "Мария подходит к ним и улыбается."],
    ["s36", "maria", "Я тоже иду в библиотеку, давайте вместе."],
    ["s37", "dmitry", "Мы думали, что библиотека уже открыта."],
    ["s38", "maria", "Здесь перерыв, а потом снова работает."],
    ["s39", "narrator", "В одиннадцать дверь открывается."],
    ["s40", "anna", "Наконец-то мы внутри!"],

    ["s41", "narrator", "В холле тихо, на столе лежат газеты и журналы."],
    ["s42", "dmitry", "Где можно взять книгу домой?"],
    ["s43", "narrator", "Анна читает объявление на стене."],
    ["s44", "anna", "Нужно показывать карточку или паспорт."],
    ["s45", "maria", "Я покажу вам, где стоит каталог."],
    ["s46", "dmitry", "Сначала посмотрим расписание, потом выберем книги."],
    ["s47", "narrator", "Они идут к каталогу и тихо разговаривают."],
    ["s48", "narrator", "Дорога в библиотеку закончилась, и начинается новое занятие."]
  ],
  parts: [
    ["Parte 1 · El plan", "Part 1 · The plan"],
    ["Parte 2 · El metro", "Part 2 · The metro"],
    ["Parte 3 · Las indicaciones", "Part 3 · The directions"],
    ["Parte 4 · La puerta cerrada", "Part 4 · The closed door"],
    ["Parte 5 · La espera", "Part 5 · The wait"],
    ["Parte 6 · Dentro", "Part 6 · Inside"]
  ],
  partExercises: [
    {
      answer: "b",
      newWords: 3,
      options: [
        ["a", "Они уже сидят в читальном зале.", "Todavía están en la calle; sólo planean ir.", "They are still in the street; they only plan to go."],
        ["b", "Анна с Дмитрием собираются в библиотеку и ищут дорогу.", "", ""],
        ["c", "Дмитрий едет на автобусе один.", "Van juntos y todavía no han salido.", "They are together and have not left yet."],
        ["d", "Анна забыла книги дома.", "Dice que necesita libros hoy, no que los olvidara.", "She says she needs books today, not that she forgot them."],
        ["e", "Метро закрыто, поэтому они ждут автобус.", "Nadie dice que el metro esté cerrado.", "Nobody says the metro is closed."]
      ]
    },
    {
      answer: "a",
      newWords: 4,
      options: [
        ["a", "Они садятся в поезд и едут три станции до центра.", "", ""],
        ["b", "Поезд идёт от центра в сторону дома.", "Va hacia el centro, no en dirección contraria.", "It goes towards the centre, not the other way."],
        ["c", "В вагоне много пассажиров.", "El texto dice que el vagón está casi vacío.", "The text says the carriage is almost empty."],
        ["d", "Они выходят на второй станции.", "Bajan en la tercera estación.", "They get off at the third station."],
        ["e", "Анна не смотрит на схему.", "Sí mira el plano y cuenta las estaciones.", "She does look at the map and counts the stations."]
      ]
    },
    {
      answer: "d",
      newWords: 3,
      options: [
        ["a", "Они спрашивают у водителя автобуса.", "Preguntan a una chica con bolsa en la calle.", "They ask a girl with a bag in the street."],
        ["b", "Нужно повернуть налево у магазина.", "La chica indica que giren a la derecha.", "The girl tells them to turn right."],
        ["c", "До библиотеки идти пятнадцать минут.", "Dice cinco minutos a pie.", "She says five minutes on foot."],
        ["d", "Девушка объясняет им дорогу до серого здания рядом с парком.", "", ""],
        ["e", "Девушка не знает дорогу.", "Les da indicaciones claras y describe el edificio.", "She gives clear directions and describes the building."]
      ]
    },
    {
      answer: "c",
      newWords: 4,
      options: [
        ["a", "Библиотека закрыта весь день.", "Sólo hay un descanso hasta las once.", "There is only a break until eleven."],
        ["b", "Они сразу входят внутрь.", "La puerta está cerrada cuando llegan.", "The door is closed when they arrive."],
        ["c", "Перед открытием у двери висит табличка о коротком перерыве.", "", ""],
        ["d", "Часы показывают одиннадцать тридцать.", "Son las diez y cuarenta y cinco.", "It is ten forty-five."],
        ["e", "Табличка висит внутри зала.", "Está en la puerta, fuera.", "It is on the door, outside."]
      ]
    },
    {
      answer: "e",
      newWords: 3,
      options: [
        ["a", "Мария работает в библиотеке.", "Es estudiante y también viene a estudiar.", "She is a student and comes to study too."],
        ["b", "Они уходят домой.", "Esperan y entran cuando abre la puerta.", "They wait and go in when the door opens."],
        ["c", "Анна сердится из-за перерыва.", "Sólo dice que por fin están dentro.", "She only says they are finally inside."],
        ["d", "Дверь открылась в полдень.", "Abre a las once.", "It opens at eleven."],
        ["e", "Они ждут открытия вместе с Марией, которая тоже идёт учиться.", "", ""]
      ]
    },
    {
      answer: "b",
      newWords: 4,
      options: [
        ["a", "В холле громко играет музыка.", "El texto dice que en el vestíbulo hay silencio.", "The text says the hall is quiet."],
        ["b", "В холле они читают объявление и ищут каталог с книгами.", "", ""],
        ["c", "Карточка не нужна, можно брать книги сразу.", "El anuncio pide carné o pasaporte.", "The notice asks for a card or passport."],
        ["d", "Они идут домой без книг.", "Se dirigen al catálogo para elegir libros.", "They head to the catalogue to choose books."],
        ["e", "Дмитрий уже выбрал журнал.", "Todavía están mirando el anuncio.", "They are still reading the notice."]
      ]
    }
  ],
  finals: [
    {
      ru: "Где стоят Анна и Дмитрий утром?",
      es: "¿Dónde están Anna y Dmitry por la mañana?",
      en: "Where are Anna and Dmitry in the morning?",
      evidence: ["s01"],
      answer: "b",
      trap: "lugar",
      newWords: 2,
      options: [
        ["a", "У входа в метро.", "Todavía no han llegado al metro.", "They have not reached the metro yet."],
        ["b", "Рядом с домом они рассматривают план городских улиц.", "", ""],
        ["c", "В библиотеке.", "Ese es el destino, no el punto de partida.", "That is the destination, not the starting point."],
        ["d", "У остановки автобуса.", "El autobús aparece más tarde, en la calle.", "The bus comes up later, in the street."],
        ["e", "Дома за столом.", "Están fuera, en la calle.", "They are outside, in the street."]
      ]
    },
    {
      ru: "Как Анна предлагает ехать в библиотеку?",
      es: "¿Cómo propone Anna ir a la biblioteca?",
      en: "How does Anna suggest getting to the library?",
      evidence: ["s05"],
      answer: "e",
      trap: "palabra",
      newWords: 2,
      options: [
        ["a", "Только пешком.", "Anna menciona el metro y el autobús.", "Anna mentions the metro and the bus."],
        ["b", "На такси.", "No se habla de taxi.", "No taxi is mentioned."],
        ["c", "На велосипеде.", "Tampoco aparece la bicicleta.", "No bicycle appears either."],
        ["d", "Метро закрыто.", "Dice que el metro es más rápido.", "She says the metro is faster."],
        ["e", "По её словам, метро быстро, но автобус тоже подходит.", "", ""]
      ]
    },
    {
      ru: "Сколько остановок от дома до библиотеки?",
      es: "¿Cuántas paradas hay desde casa hasta la biblioteca?",
      en: "How many stops are there from home to the library?",
      evidence: ["s06", "s07"],
      answer: "a",
      trap: "numero",
      newWords: 3,
      options: [
        ["a", "По карте выходит три остановки от их дома.", "", ""],
        ["b", "Две остановки.", "La cifra correcta es tres.", "The right figure is three."],
        ["c", "Пять остановок.", "Son tres, no cinco.", "It is three, not five."],
        ["d", "Одна остановка.", "Tres paradas, según el plano.", "Three stops, according to the map."],
        ["e", "Четыре остановки.", "El mapa indica tres.", "The map says three."]
      ]
    },
    {
      ru: "Куда идёт поезд?",
      es: "¿Hacia dónde va el tren?",
      en: "Which way is the train going?",
      evidence: ["s13"],
      answer: "d",
      trap: "direccion",
      newWords: 3,
      options: [
        ["a", "В сторону парка.", "El tren va al centro.", "The train goes towards the centre."],
        ["b", "К дому Анны.", "Va en dirección contraria a casa.", "It goes away from home."],
        ["c", "К остановке у магазина.", "Esa dirección aparece después, a pie.", "That direction comes later, on foot."],
        ["d", "Состав следует в направлении центра города, как говорит Анна.", "", ""],
        ["e", "Поезд стоит на месте.", "Acaba de llegar a la estación.", "It has just arrived at the station."]
      ]
    },
    {
      ru: "Где выходят Анна и Дмитрий?",
      es: "¿Dónde se bajan Anna y Dmitry?",
      en: "Where do Anna and Dmitry get off?",
      evidence: ["s16"],
      answer: "c",
      trap: "numero",
      newWords: 3,
      options: [
        ["a", "На первой станции.", "Cuentan tres estaciones.", "They count three stations."],
        ["b", "У выхода рядом с аптекой.", "La farmacia está cerca de la entrada al metro.", "The pharmacy is by the metro entrance."],
        ["c", "Они покидают вагон на третьей станции и идут к лестнице.", "", ""],
        ["d", "На четвёртой станции.", "Sólo tres estaciones.", "Only three stations."],
        ["e", "Они остаются в поезде.", "El texto dice que bajan.", "The text says they get off."]
      ]
    },
    {
      ru: "Кто помогает им найти библиотеку?",
      es: "¿Quién les ayuda a encontrar la biblioteca?",
      en: "Who helps them find the library?",
      evidence: ["s19", "s21", "s22"],
      answer: "e",
      trap: "persona",
      newWords: 4,
      options: [
        ["a", "Водитель автобуса.", "Les atiende una chica en la calle.", "A girl in the street helps them."],
        ["b", "Кассир в метро.", "El empleado sólo vende billetes antes.", "The clerk only sells tickets earlier."],
        ["c", "Экскурсовод.", "No hay excursión en esta historia.", "There is no tour in this story."],
        ["d", "Никто, они ищут сами.", "Preguntan y reciben indicaciones.", "They ask and receive directions."],
        ["e", "Девушка с сумкой даёт понятные указания и описывает здание.", "", ""]
      ]
    },
    {
      ru: "Куда нужно повернуть у магазина?",
      es: "¿Hacia dónde hay que girar junto a la tienda?",
      en: "Which way should they turn by the shop?",
      evidence: ["s21"],
      answer: "b",
      trap: "direccion",
      newWords: 3,
      options: [
        ["a", "Налево у магазина.", "La indicación es a la derecha.", "The direction is to the right."],
        ["b", "У магазина следует повернуть направо и идти прямо.", "", ""],
        ["c", "Направо у парка.", "El giro está junto a la tienda.", "The turn is by the shop."],
        ["d", "Прямо, не поворачивая.", "Después hay que girar.", "They must turn afterwards."],
        ["e", "Назад к метро.", "Deben seguir hacia delante.", "They should go forward."]
      ]
    },
    {
      ru: "Сколько минут идти пешком до библиотеки?",
      es: "¿Cuántos minutos se camina hasta la biblioteca?",
      en: "How many minutes is the walk to the library?",
      evidence: ["s24"],
      answer: "a",
      trap: "tiempo",
      newWords: 2,
      options: [
        ["a", "Мария сказала, что дорога займёт всего пять минут.", "", ""],
        ["b", "Десять минут.", "Dice cinco minutos.", "She says five minutes."],
        ["c", "Пятнадцать минут.", "Es un trayecto corto de cinco minutos.", "It is a short five-minute walk."],
        ["d", "Двадцать минут.", "Cinco minutos, según María.", "Five minutes, according to Maria."],
        ["e", "Одна минута.", "María habla de cinco minutos.", "Maria speaks of five minutes."]
      ]
    },
    {
      ru: "Почему дверь библиотеки закрыта?",
      es: "¿Por qué está cerrada la puerta de la biblioteca?",
      en: "Why is the library door closed?",
      evidence: ["s31", "s32"],
      answer: "d",
      trap: "tiempo",
      newWords: 3,
      options: [
        ["a", "Библиотека закрылась навсегда.", "Es sólo un descanso temporal.", "It is only a temporary break."],
        ["b", "Дверь сломана.", "Hay una tablilla con el horario.", "There is a notice with the timetable."],
        ["c", "В библиотеке сегодня выходной.", "No es un día libre: es un descanso hasta las once.", "It is not a day off: it is a break until eleven."],
        ["d", "Причиной закрытия стал короткий перерыв до одиннадцати часов.", "", ""],
        ["e", "Ключ остался у Марии.", "Nadie menciona una llave.", "No key is mentioned."]
      ]
    },
    {
      ru: "Во сколько открывается библиотека после перерыва?",
      es: "¿A qué hora abre la biblioteca tras el descanso?",
      en: "What time does the library reopen after the break?",
      evidence: ["s32", "s39"],
      answer: "c",
      trap: "tiempo",
      newWords: 3,
      options: [
        ["a", "В половину первого.", "Abre a las once.", "It opens at eleven."],
        ["b", "В двенадцать часов.", "El cartel indica las once.", "The notice says eleven."],
        ["c", "Двери снова открылись ровно в одиннадцать часов утра.", "", ""],
        ["d", "В без четверти одиннадцать.", "Esa es la hora de llegada, no de apertura.", "That is the arrival time, not the opening time."],
        ["e", "В десять часов.", "Llegaron antes de las once.", "They arrived before eleven."]
      ]
    },
    {
      ru: "Что Мария делает вместе с Анной и Дмитрием?",
      es: "¿Qué hace María con Anna y Dmitry?",
      en: "What does Maria do with Anna and Dmitry?",
      evidence: ["s35", "s36"],
      answer: "e",
      trap: "persona",
      newWords: 3,
      options: [
        ["a", "Проверяет документы у входа.", "Eso hace la mujer con gafas en la otra historia.", "That is what the woman with glasses does in another story."],
        ["b", "Продаёт билеты метро.", "No trabaja en el metro.", "She does not work in the metro."],
        ["c", "Уходит домой одна.", "Se queda con ellos.", "She stays with them."],
        ["d", "Ищет свою книгу на полке.", "Aún no están entre los libros.", "They are not among the shelves yet."],
        ["e", "Мария присоединяется к ним и вместе ждёт открытия.", "", ""]
      ]
    },
    {
      ru: "Что Анна хочет сделать в библиотеке?",
      es: "¿Qué quiere hacer Anna en la biblioteca?",
      en: "What does Anna want to do in the library?",
      evidence: ["s42", "s44", "s46"],
      answer: "b",
      trap: "palabra",
      newWords: 4,
      options: [
        ["a", "Купить книгу в магазине.", "Están en la biblioteca, no en una tienda.", "They are in the library, not in a shop."],
        ["b", "Она хочет взять книгу домой и уточнить правила выдачи.", "", ""],
        ["c", "Просто посидеть и уйти.", "Pregunta cómo sacar un libro prestado.", "She asks how to borrow a book."],
        ["d", "Написать расписание на стене.", "Sólo lo leen.", "They only read it."],
        ["e", "Вернуть книгу в поликлинику.", "No tiene nada que ver con una clínica.", "It has nothing to do with a clinic."]
      ]
    }
  ]
});
