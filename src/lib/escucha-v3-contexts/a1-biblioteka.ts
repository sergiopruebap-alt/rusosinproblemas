// A1 · В библиотеке: carné, libros y horarios, ampliado desde la unidad de
// Спутник como historia de vida estudiantil.

import { buildV3Context } from "../escucha-v3-builder";

export const A1_BIBLIOTEKA = buildV3Context({
  id: "a1-biblioteka",
  level: "A1",
  labelRu: "В библиотеке",
  title: ["En la biblioteca", "At the library"],
  description: [
    "Anna y Dmitry sacan libros con su carné, consultan horarios y una señora les ayuda a orientarse entre los estantes.",
    "Anna and Dmitry borrow books with their library cards, check opening hours and a lady helps them among the shelves."
  ],
  requires: ["a1-doroga"],
  sourceLabel: "PDF de Sputnik",
  sourceReference: "Unidad «В библиотеке» y vida estudiantil, ampliadas como relato original",
  story: [
    ["s01", "narrator", "Анна и Дмитрий входят в библиотеку после дороги."],
    ["s02", "anna", "У меня есть читательский билет, а у тебя?"],
    ["s03", "dmitry", "Я ещё не получил карточку, помоги мне."],
    ["s04", "narrator", "У входа сидит женщина в очках и проверяет документы."],
    ["s05", "anna", "Здравствуйте, мне нужно взять книги."],
    ["s06", "narrator", "Женщина смотрит паспорт и пишет номер."],
    ["s07", "dmitry", "Сколько книг можно взять сразу?"],
    ["s08", "narrator", "Она отвечает: две книги на две недели."],

    ["s09", "narrator", "Каталог стоит у окна, рядом с газетами."],
    ["s10", "anna", "Мне нужна книга про русскую литературу."],
    ["s11", "dmitry", "А я ищу словарь и учебник истории."],
    ["s12", "narrator", "Анна находит номер на полке и идёт между стеллажами."],
    ["s13", "anna", "Смотри, здесь много книг про Москву."],
    ["s14", "dmitry", "Я возьму словарь, он на нижней полке."],
    ["s15", "narrator", "На столе лежит расписание работы читального зала."],
    ["s16", "narrator", "Дмитрий берёт две книги и идёт к столу."],

    ["s17", "narrator", "Женщина в очках подходит и тихо говорит."],
    ["s18", "narrator", "Она объясняет, где можно заниматься."],
    ["s19", "anna", "Скажите, читальный зал открыт весь день?"],
    ["s20", "narrator", "Женщина показывает расписание на двери."],
    ["s21", "dmitry", "Здесь нельзя громко разговаривать?"],
    ["s22", "anna", "Да, в зале нужно говорить тихо."],
    ["s23", "narrator", "Она улыбается и даёт Анне карандаш."],
    ["s24", "narrator", "Анна записывает время работы зала в тетрадь."],

    ["s25", "narrator", "На столе стоит штамп и чистые карточки."],
    ["s26", "dmitry", "Я подписал карточку и вернул её."],
    ["s27", "anna", "Мне нужно вернуть книги до пятницы."],
    ["s28", "narrator", "Женщина ставит штамп и называет дату."],
    ["s29", "dmitry", "Можно ли продлить книгу на неделю?"],
    ["s30", "anna", "Да, если никто не ждёт её."],
    ["s31", "narrator", "Они кладут книги в сумку и смотрят на часы."],
    ["s32", "narrator", "За окном уже почти три часа."],

    ["s33", "narrator", "В библиотеку приходит Мария с папкой."],
    ["s34", "maria", "Привет! Я готовилась к экзамену дома."],
    ["s35", "anna", "Мы взяли книги и словарь."],
    ["s36", "dmitry", "После библиотеки хотели посмотреть город."],
    ["s37", "maria", "В парке стоит памятник Королёву, он рядом."],
    ["s38", "anna", "Кто такой Королёв? Расскажи подробнее."],
    ["s39", "maria", "Это конструктор космических кораблей."],
    ["s40", "dmitry", "Тогда завтра пойдём к памятнику."],

    ["s41", "narrator", "Они прощаются с женщиной у входа."],
    ["s42", "anna", "Спасибо за помощь, до свидания."],
    ["s43", "narrator", "На улице солнце и тихий ветер."],
    ["s44", "dmitry", "Я не забуду вернуть книги вовремя."],
    ["s45", "anna", "В тетради записано: до пятницы."],
    ["s46", "maria", "Завтра в парке будет экскурсия."],
    ["s47", "dmitry", "Мы обязательно придём."],
    ["s48", "narrator", "Книги в сумке, а в голове уже космос."]
  ],
  parts: [
    ["Parte 1 · El carné", "Part 1 · The library card"],
    ["Parte 2 · Los estantes", "Part 2 · The shelves"],
    ["Parte 3 · La sala de lectura", "Part 3 · The reading room"],
    ["Parte 4 · El plazo", "Part 4 · The due date"],
    ["Parte 5 · La visita de María", "Part 5 · Maria's visit"],
    ["Parte 6 · Hasta mañana", "Part 6 · Until tomorrow"]
  ],
  partExercises: [
    {
      answer: "a",
      newWords: 3,
      options: [
        ["a", "Анна уже имеет билет, а Дмитрий только оформляет карточку.", "", ""],
        ["b", "Оба получили карточки ещё дома.", "Dmitry still needs his card; Anna has hers.", "Dmitry still needs his card; Anna has hers."],
        ["c", "Женщина проверяет билеты метро.", "She checks documents at the library entrance.", "She checks documents at the library entrance."],
        ["d", "Дмитрий отказался показывать паспорт.", "He asks for help and the woman looks at his passport.", "He asks for help and the woman looks at his passport."],
        ["e", "Можно взять четыре книги сразу.", "The limit is two books for two weeks.", "The limit is two books for two weeks."]
      ]
    },
    {
      answer: "c",
      newWords: 4,
      options: [
        ["a", "Каталог стоит рядом с дверью.", "It is by the window, next to the newspapers.", "It is by the window, next to the newspapers."],
        ["b", "Анна ищет словарь истории.", "Anna looks for a book on Russian literature.", "Anna looks for a book on Russian literature."],
        ["c", "Они ищут нужные издания у каталога и между стеллажами.", "", ""],
        ["d", "Словарь лежит на верхней полке.", "Dmitry says it is on the lower shelf.", "Dmitry says it is on the lower shelf."],
        ["e", "В библиотеке нет газет.", "Newspapers lie near the catalogue.", "Newspapers lie near the catalogue."]
      ]
    },
    {
      answer: "e",
      newWords: 3,
      options: [
        ["a", "В читальном зале можно кричать.", "They are told to speak quietly.", "They are told to speak quietly."],
        ["b", "Расписание висит у окна.", "The woman shows it on the door.", "The woman shows it on the door."],
        ["c", "Женщина сердится на посетителей.", "She smiles and gives Anna a pencil.", "She smiles and gives Anna a pencil."],
        ["d", "Зал закрыт весь день.", "She shows the timetable of the reading room.", "She shows the timetable of the reading room."],
        ["e", "Сотрудница показывает расписание и просит говорить тихо в зале.", "", ""]
      ]
    },
    {
      answer: "b",
      newWords: 4,
      options: [
        ["a", "Они уносят книги, не подписав карточки.", "Dmitry signs his card before they leave.", "Dmitry signs his card before they leave."],
        ["b", "Дмитрий подписывает карточку, а Анна называет срок возврата книг.", "", ""],
        ["c", "Книги нужно вернуть в воскресенье.", "The date is Friday.", "The date is Friday."],
        ["d", "Продлить книгу нельзя никогда.", "It is possible if nobody is waiting.", "It is possible if nobody is waiting."],
        ["e", "На часах уже половина четвёртого.", "It is almost three o'clock.", "It is almost three o'clock."]
      ]
    },
    {
      answer: "d",
      newWords: 3,
      options: [
        ["a", "Мария приходит с сумкой из магазина.", "Viene con una carpeta, no con una bolsa de la tienda.", "She comes with a folder, not a shopping bag."],
        ["b", "Она сразу идёт к каталогу.", "She joins their conversation first.", "She joins their conversation first."],
        ["c", "Мария работает экскурсоводом в парке.", "She only tells them about the monument.", "She only tells them about the monument."],
        ["d", "Мария рассказывает о конструкторе, и они решают пойти в парк.", "", ""],
        ["e", "Дмитрий не хочет идти в парк.", "He says they will go to the monument tomorrow.", "He says they will go to the monument tomorrow."]
      ]
    },
    {
      answer: "c",
      newWords: 4,
      options: [
        ["a", "Они остаются в библиотеке до утра.", "They say goodbye and go out.", "They say goodbye and go out."],
        ["b", "Анна теряет тетрадь.", "Lleva su cuaderno con la fecha anotada.", "She has her notebook with the date written down."],
        ["c", "Они уходят из библиотеки, пообещав вернуть книги до пятницы.", "", ""],
        ["d", "Экскурсия уже началась.", "It will be tomorrow in the park.", "It will be tomorrow in the park."],
        ["e", "У Дмитрия нет книг в сумке.", "The books are in the bag.", "The books are in the bag."]
      ]
    }
  ],
  finals: [
    {
      ru: "Что есть у Анны при входе?",
      es: "¿Qué tiene Anna al entrar?",
      en: "What does Anna have on entering?",
      evidence: ["s02"],
      answer: "e",
      trap: "persona",
      newWords: 2,
      options: [
        ["a", "Паспорт Дмитрия.", "Es su propio carné, no el pasaporte de Dmitry.", "It is her own card, not Dmitry's passport."],
        ["b", "Тетрадь с расписанием.", "La libreta aparece más tarde en la sala.", "The notebook appears later in the reading room."],
        ["c", "Три книги.", "Todavía no ha cogido ningún libro.", "She has not taken any book yet."],
        ["d", "Ничего.", "Dice que tiene un carné de lectora.", "She says she has a library card."],
        ["e", "У неё уже есть читательский билет для книг.", "", ""]
      ]
    },
    {
      ru: "Что должен сделать Дмитрий, чтобы взять книги?",
      es: "¿Qué debe hacer Dmitry para poder llevarse libros?",
      en: "What must Dmitry do to borrow books?",
      evidence: ["s03", "s06", "s08"],
      answer: "a",
      trap: "palabra",
      newWords: 3,
      options: [
        ["a", "Ему нужно оформить карточку и показать документ у входа.", "", ""],
        ["b", "Купить книги в киоске.", "Las saca prestadas, no las compra.", "He borrows them, he does not buy them."],
        ["c", "Заплатить за билет метро.", "Ya no está en el metro.", "He is no longer in the metro."],
        ["d", "Найти каталог у окна.", "Primero necesita el carné.", "First he needs the library card."],
        ["e", "Вернуть старые книги.", "No menciona ningún libro anterior.", "No earlier book is mentioned."]
      ]
    },
    {
      ru: "Сколько книг можно взять одновременно?",
      es: "¿Cuántos libros se pueden tomar a la vez?",
      en: "How many books may one take at a time?",
      evidence: ["s08"],
      answer: "d",
      trap: "numero",
      newWords: 3,
      options: [
        ["a", "Одна книга на неделю.", "Son dos libros y dos semanas.", "It is two books and two weeks."],
        ["b", "Три книги на месяц.", "El límite son dos ejemplares.", "The limit is two books."],
        ["c", "Четыре книги.", "La mujer dice dos.", "The woman says two."],
        ["d", "Разрешаются две книги на две недели каждому читателю.", "", ""],
        ["e", "Любое количество.", "Hay un límite claro.", "There is a clear limit."]
      ]
    },
    {
      ru: "Где стоит каталог?",
      es: "¿Dónde está el catálogo?",
      en: "Where is the catalogue?",
      evidence: ["s09"],
      answer: "b",
      trap: "lugar",
      newWords: 2,
      options: [
        ["a", "У входа.", "Está junto a la ventana.", "It is by the window."],
        ["b", "Каталог расположен возле окна, рядом с газетами и журналами.", "", ""],
        ["c", "На нижней полке.", "El diccionario está abajo.", "The dictionary is on the lower shelf."],
        ["d", "В читальном зале.", "Está cerca de la ventana, no dentro de la sala.", "It is near the window, not inside the reading room."],
        ["e", "Под лестницей.", "No se menciona ninguna escalera aquí.", "No staircase is mentioned here."]
      ]
    },
    {
      ru: "Что ищет Дмитрий?",
      es: "¿Qué busca Dmitry?",
      en: "What is Dmitry looking for?",
      evidence: ["s11", "s14"],
      answer: "c",
      trap: "palabra",
      newWords: 3,
      options: [
        ["a", "Книгу о Москве.", "Anna ve esos libros, no Dmitry.", "Anna sees those books, not Dmitry."],
        ["b", "Газеты у окна.", "Están cerca del catálogo, pero no las busca.", "They are by the catalogue, but he is not looking for them."],
        ["c", "Сегодня Дмитрий хочет найти словарь и учебник по истории.", "", ""],
        ["d", "Тетрадь Анны.", "Es de Anna y aparece después.", "It belongs to Anna and appears later."],
        ["e", "Карточку для записи.", "La tarjeta es para el carné, no su búsqueda.", "The card is for his library card, not his search."]
      ]
    },
    {
      ru: "Что нельзя делать в читальном зале?",
      es: "¿Qué no se puede hacer en la sala de lectura?",
      en: "What is not allowed in the reading room?",
      evidence: ["s21", "s22"],
      answer: "e",
      trap: "negacion",
      newWords: 3,
      options: [
        ["a", "Читать книги.", "Es exactamente para eso.", "That is exactly what it is for."],
        ["b", "Писать карандашом.", "La mujer les da un lápiz.", "The woman gives them a pencil."],
        ["c", "Смотреть расписание.", "Lo muestran en la puerta.", "They show it on the door."],
        ["d", "Входить в зал.", "Sólo se prohíbe hablar alto.", "Only speaking loudly is forbidden."],
        ["e", "В зале запрещено громко разговаривать, нужно говорить тихо.", "", ""]
      ]
    },
    {
      ru: "Что Анна записывает в тетрадь?",
      es: "¿Qué anota Anna en su libreta?",
      en: "What does Anna write in her notebook?",
      evidence: ["s24"],
      answer: "a",
      trap: "palabra",
      newWords: 3,
      options: [
        ["a", "В тетради она отмечает часы работы читального зала.", "", ""],
        ["b", "Название книги.", "Anota el horario, no un título.", "She writes the schedule, not a title."],
        ["c", "Имя Дмитрия.", "No escribe nombres.", "She does not write names."],
        ["d", "Номер карточки.", "Lo escribe la mujer en el registro.", "The woman writes it in the register."],
        ["e", "День рождения.", "No aparece tal fecha.", "No such date appears."]
      ]
    },
    {
      ru: "До какого числа нужно вернуть книги?",
      es: "¿Antes de qué día hay que devolver los libros?",
      en: "By what day must the books be returned?",
      evidence: ["s27"],
      answer: "d",
      trap: "tiempo",
      newWords: 2,
      options: [
        ["a", "До понедельника.", "La fecha es el viernes.", "The date is Friday."],
        ["b", "До субботы.", "Dice viernes.", "She says Friday."],
        ["c", "До воскресенья.", "El plazo termina el viernes.", "The deadline ends on Friday."],
        ["d", "Книги обязательно нужно вернуть до пятницы этой недели.", "", ""],
        ["e", "До следующего месяца.", "Dos semanas, hasta el viernes.", "Two weeks, until Friday."]
      ]
    },
    {
      ru: "Можно ли продлить книгу?",
      es: "¿Se puede renovar el préstamo de un libro?",
      en: "Can a book loan be extended?",
      evidence: ["s29", "s30"],
      answer: "b",
      trap: "negacion",
      newWords: 3,
      options: [
        ["a", "Нет, никогда.", "Sí se permite en algunos casos.", "It is allowed in some cases."],
        ["b", "Продлить можно, если другие читатели её не ждут.", "", ""],
        ["c", "Только за деньги.", "No se menciona pago.", "No payment is mentioned."],
        ["d", "Только у Марии.", "Lo decide la biblioteca, no María.", "The library decides, not Maria."],
        ["e", "Да, но на год.", "Se habla de una semana.", "A week is mentioned."]
      ]
    },
    {
      ru: "Кто приходит в библиотеку после Анны и Дмитрия?",
      es: "¿Quién llega a la biblioteca después de Anna y Dmitry?",
      en: "Who comes to the library after Anna and Dmitry?",
      evidence: ["s33"],
      answer: "c",
      trap: "persona",
      newWords: 3,
      options: [
        ["a", "Женщина в очках.", "Ya estaba sentada en la entrada.", "She was already sitting at the entrance."],
        ["b", "Экскурсовод.", "No hay excursión en esta parte.", "There is no tour in this part."],
        ["c", "Приходит Мария и держит в руках папку с документами.", "", ""],
        ["d", "Бабушка Анны.", "No aparece la abuela.", "Grandmother does not appear."],
        ["e", "Никто.", "El texto dice que llega María.", "The text says Maria arrives."]
      ]
    },
    {
      ru: "О чём Мария рассказывает друзьям?",
      es: "¿Qué les cuenta María a sus amigos?",
      en: "What does Maria tell her friends?",
      evidence: ["s37", "s39"],
      answer: "e",
      trap: "palabra",
      newWords: 4,
      options: [
        ["a", "О новых продуктах в магазине.", "Hablan de un monumento, no de compras.", "They talk about a monument, not about shopping."],
        ["b", "О расписании автобусов.", "No se mencionan autobuses aquí.", "No buses are mentioned here."],
        ["c", "О результатах экзамена.", "Preparó un examen en casa, pero ahora habla del parque.", "She studied at home, but now she talks about the park."],
        ["d", "О своей поездке в деревню.", "No hay viaje al campo.", "There is no trip to the countryside."],
        ["e", "Она говорит о конструкторе космических кораблей и памятнике в парке.", "", ""]
      ]
    },
    {
      ru: "Куда они пойдут завтра?",
      es: "¿A dónde irán mañana?",
      en: "Where will they go tomorrow?",
      evidence: ["s40", "s46"],
      answer: "a",
      trap: "lugar",
      newWords: 3,
      options: [
        ["a", "Завтра они идут в парк на экскурсию к памятнику.", "", ""],
        ["b", "В магазин за чаем.", "Es otra historia del curso.", "That belongs to another unit of the course."],
        ["c", "В поликлинику.", "Nadie menciona un médico.", "Nobody mentions a doctor."],
        ["d", "К бабушке ужинать.", "Ese plan era en la unidad anterior.", "That plan was in the previous unit."],
        ["e", "Останутся в библиотеке весь день.", "Salen y planean ir al parque.", "They leave and plan to go to the park."]
      ]
    }
  ]
});
