// B1 · В театре: entradas, ensayo general, butacas, actores y opinión
// posterior, adaptado de las situaciones culturales de Дорога в Россию 2–3.

import { buildV3Context } from "../escucha-v3-builder";

export const B1_TEATR = buildV3Context({
  id: "b1-teatr",
  level: "B1",
  labelRu: "В театре",
  title: ["En el teatro", "At the theatre"],
  description: [
    "Anna y Dmitry consiguen entradas, presencian un ensayo general y comentan la función después de hablar con los actores; María se une a ellos.",
    "Anna and Dmitry get tickets, watch a dress rehearsal and discuss the performance after talking to the actors; Maria joins them."
  ],
  requires: ["b1-zheleznaya-doroga"],
  sourceLabel: "Дорога в Россию, выпуски 2 и 3",
  sourceReference: "Unidades sobre teatro y vida cultural, adaptadas como relato original",
  story: [
    ["s01", "narrator", "Анна и Дмитрий решили пойти в театр после урока русского языка."],
    ["s02", "anna", "Я давно мечтала увидеть этот спектакль на сцене."],
    ["s03", "narrator", "У входа в театр стояла длинная очередь за билетами."],
    ["s04", "dmitry", "Я купил билеты заранее, через интернет, и забрал их у кассы."],
    ["s05", "anna", "Наш ряд седьмой, а места восьмое и девятое."],
    ["s06", "narrator", "Анна развернула билет и посмотрела на номер кресла."],
    ["s07", "dmitry", "Билеты дорогие, но это стоит того."],
    ["s08", "narrator", "В зале шла генеральная репетиция, и зрителей пока было мало."],

    ["s09", "narrator", "На генеральной репетиции актёры играли без костюмов."],
    ["s10", "anna", "Смотри, вон та актриса репетирует свою роль у рампы."],
    ["s11", "narrator", "Дмитрий указал на пустое кресло в третьем ряду."],
    ["s12", "dmitry", "Наши места лучше: мы сидим почти в центре зала."],
    ["s13", "narrator", "Режиссёр попросил тишины и ещё раз повторил последнюю сцену."],
    ["s14", "anna", "Мне интересно смотреть, как они работают над ролью."],
    ["s15", "dmitry", "После репетиции актёры вышли на сцену и поклонились."],
    ["s16", "narrator", "Анна заметила, что в партере осталось всего несколько зрителей."],

    ["s17", "narrator", "Вечером в фойе было много зрителей и яркий свет."],
    ["s18", "maria", "Привет! Я тоже пришла на сегодняшнюю функцию."],
    ["s19", "anna", "Мария, ты видела афишу? Сегодня играет весь состав."],
    ["s20", "maria", "Да, я купила билет в бельэтаж, он стоит дешевле."],
    ["s21", "dmitry", "Нам нужно занять свои места до начала спектакля."],
    ["s22", "narrator", "Они поднялись по лестнице и нашли своих соседей по ряду."],
    ["s23", "narrator", "Перед началом свет погас, и оркестр начал играть."],
    ["s24", "anna", "Я волнуюсь, хотя мы уже видели репетицию."],

    ["s25", "narrator", "Спектакль начался с музыки и тихого разговора на сцене."],
    ["s26", "dmitry", "Актёр, которого мы видели утром, сегодня играл совсем иначе."],
    ["s27", "narrator", "Анна следила за каждым движением и почти не дышала."],
    ["s28", "maria", "Второй акт мне понравился больше первого."],
    ["s29", "narrator", "В середине второго акта случилась неожиданная пауза."],
    ["s30", "anna", "Актёр забыл текст, но другой актёр подсказал ему реплику."],
    ["s31", "dmitry", "Зрители рассмеялись, и игра продолжалась дальше."],
    ["s32", "narrator", "Функция закончилась поздно вечером, около половины одиннадцатого."],

    ["s33", "narrator", "После спектакля зрители долго аплодировали стоя."],
    ["s34", "anna", "Это был лучший вечер в этом месяце, по-моему."],
    ["s35", "dmitry", "Я думал, что репетиция была скучной, но ошибся."],
    ["s36", "maria", "Я бы пошла ещё раз, если бы билеты были дешевле."],
    ["s37", "narrator", "У выхода из театра актёры разговаривали со зрителями."],
    ["s38", "anna", "Спасибо за игру, я узнала вас по репетиции."],
    ["s39", "narrator", "Актриса улыбнулась и подарила Анне программку с автографом."],
    ["s40", "dmitry", "Мы сфотографировались у афиши на память."],

    ["s41", "narrator", "На улице было прохладно, но они шли медленно и не спешили."],
    ["s42", "maria", "Завтра я напишу отзыв о спектакле в наш клуб."],
    ["s43", "anna", "Я напишу тоже, но сначала расскажу бабушке по телефону."],
    ["s44", "narrator", "Дмитрий достал билет из кармана и разгладил его."],
    ["s45", "dmitry", "Этот билет теперь будет напоминать нам о генеральной репетиции."],
    ["s46", "narrator", "Они остановились у остановки и долго смотрели на афишу."],
    ["s47", "maria", "В следующем месяце здесь будет новый спектакль."],
    ["s48", "narrator", "Анна сказала, что обязательно приведёт сюда Дмитрия снова."]
  ],
  parts: [
    ["Parte 1 · Antes de la función", "Part 1 · Before the performance"],
    ["Parte 2 · El ensayo general", "Part 2 · The dress rehearsal"],
    ["Parte 3 · El vestíbulo", "Part 3 · The foyer"],
    ["Parte 4 · La representación", "Part 4 · The performance"],
    ["Parte 5 · Después del telón", "Part 5 · After the curtain"],
    ["Parte 6 · De vuelta a casa", "Part 6 · On the way home"]
  ],
  partExercises: [
    {
      answer: "b",
      newWords: 4,
      options: [
        ["a", "Они купили билеты в очереди у входа и сразу ушли.", "Compraron las entradas en la cola de la entrada y se fueron; en cambio las tenían reservadas.", "They bought the tickets in the queue and left; in fact they had booked them in advance."],
        ["b", "Анна и Дмитрий заранее позаботились о билетах и пришли в зал ещё до спектакля, когда шла генеральная репетиция и зрителей почти не было.", "", ""],
        ["c", "Их места находились в первом ряду, очень близко к сцене.", "El texto sitúa sus butacas en la séptima fila, no en la primera.", "Their seats are in the seventh row, not the first one."],
        ["d", "Репетиция уже закончилась, когда они вошли в зал.", "La repetición todavía estaba en curso al entrar.", "The rehearsal was still going on when they entered."],
        ["e", "Анна забыла билет дома и вернулась за ним.", "Anna llevaba el billete y lo desdobló en el vestíbulo.", "Anna had the ticket and unfolded it in the foyer."]
      ]
    },
    {
      answer: "c",
      newWords: 4,
      options: [
        ["a", "Актёры вышли на сцену в полных костюмах.", "En el ensayo actuaban sin trajes.", "They performed without costumes during the rehearsal."],
        ["b", "Дмитрий выбрал пустое кресло в третьем ряду.", "Solo lo señaló; sus butacas estaban casi en el centro.", "He only pointed at it; their seats were near the centre."],
        ["c", "На репетиции актёры работали без костюмов, режиссёр просил тишины, а Анна с интересом наблюдала, как они отрабатывают сцену перед выходом к зрителям.", "", ""],
        ["d", "Режиссёр запретил Анне смотреть на сцену.", "El director pidió silencio, no prohibió mirar.", "The director asked for silence, not for looking away."],
        ["e", "После репетиции актёры ушли, не поклонившись.", "Los actores salieron a escena y se inclinaron.", "The actors came on stage and bowed."]
      ]
    },
    {
      answer: "a",
      newWords: 3,
      options: [
        ["a", "Вечером в фойе их встретила Мария, которая купила билет дешевле, и все трое поднялись на свои места, пока оркестр настраивал инструменты.", "", ""],
        ["b", "Мария не пришла на сегодняшнюю функцию.", "Dice explícitamente que también ha venido.", "She explicitly says she has come too."],
        ["c", "Мария сидела рядом с Анной в одном ряду.", "Su entrada era del belétage, más barato.", "Her ticket was for the cheaper upper circle."],
        ["d", "Свет погас уже после начала спектакля.", "Se apagó antes de empezar la función.", "The lights went out before the performance began."],
        ["e", "Анна была совершенно спокойна.", "Dice que está nerviosa aunque vio el ensayo.", "She says she is nervous although she saw the rehearsal."]
      ]
    },
    {
      answer: "d",
      newWords: 4,
      options: [
        ["a", "Спектакль закончился ровно в десять часов.", "Terminó cerca de las diez y media.", "It ended at about half past ten."],
        ["b", "Актёр ушёл со сцены и больше не вернулся.", "El actor siguió actuando tras el error.", "The actor went on performing after the mistake."],
        ["c", "Первый акт понравился Марии больше.", "A ella le gustó más el segundo.", "She preferred the second act."],
        ["d", "Во втором акте, который Марии понравился больше первого, актёр на минуту забыл текст, но другой актёр подсказал реплику, и зрители рассмеялись.", "", ""],
        ["e", "Зрители молчали после неожиданной паузы.", "El texto dice que los espectadores se rieron.", "The text says the audience laughed."]
      ]
    },
    {
      answer: "e",
      newWords: 4,
      options: [
        ["a", "Дмитрий сожалел, что сходил на репетицию.", "Al principio le pareció aburrida, pero se equivocó.", "He first found it boring but admitted he was wrong."],
        ["b", "Мария готова идти снова при любой цене.", "Solo volvería si las entradas fueran más baratas.", "She would return only if the tickets were cheaper."],
        ["c", "Актёры не разговаривали со зрителями.", "A la salida charlaron con el público.", "They chatted with the audience at the exit."],
        ["d", "Анна не узнала актрису.", "La reconoció por el ensayo.", "She recognised her from the rehearsal."],
        ["e", "После функции зрители долго аплодировали стоя, а у выхода Анна получила от актрисы программку с автографом и сказала ей спасибо за игру.", "", ""]
      ]
    },
    {
      answer: "b",
      newWords: 3,
      options: [
        ["a", "Они сразу сели в автобус и уехали.", "Caminaron despacio y se detuvieron junto a la parada.", "They walked slowly and stopped by the bus stop."],
        ["b", "После спектакля они не спешили домой, Дмитрий сохранил билет как память, а Анна пообещала вернуться, когда здесь будет новый спектакль.", "", ""],
        ["c", "Мария напишет отзыв, а Анна не хочет рассказывать бабушке.", "Anna también quiere escribir una reseña y antes llamar a la abuela.", "Anna also intends to write a review and call grandmother first."],
        ["d", "Дмитрий выбросил свой билет.", "Lo sacó del bolsillo y lo alisó.", "He took it out of his pocket and smoothed it."],
        ["e", "Новый спектакль откроется через год.", "Se anunció para el mes próximo.", "It was announced for next month."]
      ]
    }
  ],
  finals: [
    {
      ru: "Почему Анна и Дмитрий пришли в театр до начала спектакля?",
      es: "¿Por qué vinieron Anna y Dmitry al teatro antes de la función?",
      en: "Why did Anna and Dmitry come to the theatre before the performance?",
      evidence: ["s08", "s09"],
      answer: "c",
      trap: "tiempo",
      newWords: 3,
      options: [
        ["a", "Потому что они опоздали к началу.", "No llegaron tarde; entraron mientras aún seguía el ensayo.", "They were not late; they entered while the rehearsal was still on."],
        ["b", "Потому что хотели купить билеты у кассы.", "Dmitry had collected the tickets earlier.", "Dmitry had collected the tickets earlier."],
        ["c", "Они пришли заранее, чтобы посмотреть генеральную репетицию: в зале было мало зрителей, и актёры ещё отрабатывали сцены без костюмов.", "", ""],
        ["d", "Потому что репетиция закончилась раньше.", "Al entrar todavía no había terminado.", "It had not finished when they came in."],
        ["e", "Потому что в театре был концерт.", "No se mencionó ningún concierto.", "No concert is mentioned."]
      ]
    },
    {
      ru: "Где Дмитрий купил билеты?",
      es: "¿Dónde compró Dmitry las entradas?",
      en: "Where did Dmitry buy the tickets?",
      evidence: ["s03", "s04"],
      answer: "a",
      trap: "lugar",
      newWords: 2,
      options: [
        ["a", "Он купил их заранее через интернет и затем забрал в театральной кассе, поэтому в очереди за билетами им стоять не пришлось.", "", ""],
        ["b", "В кассе у входа, стоя в длинной очереди.", "La cola era para otros; él ya tenía las entradas.", "The queue was for others; he already had the tickets."],
        ["c", "У актрисы после спектакля.", "Las entradas se compraron antes de la función.", "The tickets were bought before the performance."],
        ["d", "В магазине рядом с домом.", "Ese lugar pertenece a otra historia del curso.", "That place belongs to another story in the course."],
        ["e", "Он не покупал билеты.", "Dice claramente que los compró por internet.", "He clearly says he bought them online."]
      ]
    },
    {
      ru: "Какие места у Анны и Дмитрия?",
      es: "¿Qué butacas tienen Anna y Dmitry?",
      en: "Which seats do Anna and Dmitry have?",
      evidence: ["s05", "s06", "s12"],
      answer: "d",
      trap: "numero",
      newWords: 3,
      options: [
        ["a", "Третий ряд, места восемь и девять.", "El tercer lugar era solo un asiento vacío que señaló Dmitry; sus butacas eran otras.", "The third row was just an empty seat Dmitry pointed at; their seats were different."],
        ["b", "Первый ряд, место одно.", "Sus números son ocho y nueve.", "Their numbers are eight and nine."],
        ["c", "Бельэтаж, как у Марии.", "Maria estaba en el belétage; ellos en el parterre.", "Maria was in the upper circle; they were in the stalls."],
        ["d", "Их кресла находятся в седьмом ряду под номерами восемь и девять, и Дмитрий считает, что они сидят почти в самом центре зала.", "", ""],
        ["e", "Они сидят у самого выхода.", "Están casi en el centro de la sala.", "They are almost in the middle of the auditorium."]
      ]
    },
    {
      ru: "Что делал режиссёр на генеральной репетиции?",
      es: "¿Qué hacía el director durante el ensayo general?",
      en: "What was the director doing during the dress rehearsal?",
      evidence: ["s13", "s14"],
      answer: "b",
      trap: "persona",
      newWords: 2,
      options: [
        ["a", "Он вышел на сцену и поклонился зрителям.", "Eso lo hicieron los actores.", "That was done by the actors."],
        ["b", "Режиссёр попросил в зале тишины и повторить последнюю сцену ещё раз; Анна с интересом наблюдала за этой работой из зала.", "", ""],
        ["c", "Он запретил Анне сидеть в зале.", "Solo pidió silencio.", "He only asked for silence."],
        ["d", "Он продавал билеты у входа.", "Los billetes los había comprado Dmitry.", "Dmitry had bought the tickets."],
        ["e", "Он играл главную роль.", "El texto no dice que actuara.", "The text does not say he acted."]
      ]
    },
    {
      ru: "Кто купил билет в бельэтаж?",
      es: "¿Quién compró una entrada en el belétage?",
      en: "Who bought a ticket in the upper circle?",
      evidence: ["s18", "s20"],
      answer: "e",
      trap: "persona",
      newWords: 2,
      options: [
        ["a", "Анна.", "Anna se sentaba en el parterre.", "Anna sat in the stalls."],
        ["b", "Дмитрий.", "Él eligió butacas céntricas.", "He chose central seats."],
        ["c", "Бабушка.", "La abuela no aparece en el teatro.", "Grandmother does not appear at the theatre."],
        ["d", "Режиссёр.", "El director estaba dirigiendo la obra.", "The director was directing the play."],
        ["e", "Мария купила место на верхнем ярусе, потому что оно дешевле, и присоединилась к Анне с Дмитрием уже вечером в фойе.", "", ""]
      ]
    },
    {
      ru: "Во сколько закончилась функция?",
      es: "¿A qué hora terminó la función?",
      en: "What time did the performance end?",
      evidence: ["s29", "s32"],
      answer: "c",
      trap: "tiempo",
      newWords: 2,
      options: [
        ["a", "В десять часов вечера.", "Fue alrededor de las diez y media.", "It was around half past ten."],
        ["b", "В полночь.", "El texto habla de las diez y media.", "The text says half past ten."],
        ["c", "Спектакль завершился поздно, примерно в половину одиннадцатого вечера, хотя в середине второго акта была неожиданная пауза из-за забытого текста.", "", ""],
        ["d", "В половину десятого.", "La función terminó más tarde.", "The show ended later."],
        ["e", "Ранним утром.", "Terminó por la noche.", "It ended at night."]
      ]
    },
    {
      ru: "Что случилось с актёром во втором акте?",
      es: "¿Qué le pasó al actor en el segundo acto?",
      en: "What happened to the actor in the second act?",
      evidence: ["s30", "s31"],
      answer: "b",
      trap: "palabra",
      newWords: 3,
      options: [
        ["a", "Он ушёл со сцены и не вернулся.", "Siguió actuando después del error.", "He carried on acting after the mistake."],
        ["b", "Актёр на минуту забыл свою реплику, но товарищ по сцене подсказал нужные слова, и зрители дружно рассмеялись, продолжая смотреть спектакль.", "", ""],
        ["c", "Он забыл свой костюм.", "El olvido fue del texto, no de la ropa.", "He forgot his lines, not his costume."],
        ["d", "Он прочитал реплику вместо зрителей.", "Fue otro actor quien le ayudó desde el escenario.", "Another actor helped him from the stage."],
        ["e", "Он рассмеялся, а зрители молчали.", "Los que se rieron fueron los espectadores.", "The ones who laughed were the spectators."]
      ]
    },
    {
      ru: "Что подарила актриса Анне?",
      es: "¿Qué le regaló la actriz a Anna?",
      en: "What did the actress give Anna?",
      evidence: ["s38", "s39"],
      answer: "d",
      trap: "persona",
      newWords: 3,
      options: [
        ["a", "Билет на следующий спектакль.", "Le dio un programa, no otra entrada.", "She gave her a programme, not another ticket."],
        ["b", "Афишу.", "La foto se hizo junto a la cartelera, pero el regalo fue otro.", "They took a photo by the poster, but the gift was different."],
        ["c", "Театральный костюм.", "No se menciona ninguna prenda.", "No piece of clothing is mentioned."],
        ["d", "Актриса улыбнулась Анне после спектакля и подарила ей программку с автографом, а Анна сказала ей спасибо за прекрасную игру.", "", ""],
        ["e", "Ничего, они только сфотографировались.", "La actriz le entregó un programa firmado.", "The actress handed her a signed programme."]
      ]
    },
    {
      ru: "Что думает Дмитрий о репетиции после спектакля?",
      es: "¿Qué opina Dmitry del ensayo después de la función?",
      en: "What does Dmitry think of the rehearsal after the show?",
      evidence: ["s35"],
      answer: "a",
      trap: "negacion",
      newWords: 3,
      options: [
        ["a", "Сначала он считал репетицию скучной, но после функции признал, что ошибся, и весь вечер вместе с Анной оказался удачным.", "", ""],
        ["b", "Он всё ещё считает её скучной.", "Reconoció que se había equivocado.", "He admitted he had been wrong."],
        ["c", "Он не смотрел репетицию.", "La vio por la mañana con Anna.", "He watched it in the morning with Anna."],
        ["d", "Он жалеет о потраченных на билеты деньгах.", "Dijo que la entrada valía la pena.", "He said the ticket was worth it."],
        ["e", "Он думает, что спектакль был хуже репетиции.", "Al contrario, la función le gustó más.", "Quite the opposite: he enjoyed the performance more."]
      ]
    },
    {
      ru: "На каких условиях Мария пошла бы в театр ещё раз?",
      es: "¿En qué condiciones iría María al teatro otra vez?",
      en: "Under what conditions would Maria go to the theatre again?",
      evidence: ["s20", "s36"],
      answer: "e",
      trap: "negacion",
      newWords: 3,
      options: [
        ["a", "Если бы спектакль был короче.", "La condición que puso fue el precio.", "Her condition concerned the price."],
        ["b", "Если бы билеты были дороже.", "Quería que fueran más baratos.", "She wanted them cheaper."],
        ["c", "Она больше никогда не пойдёт.", "Dijo que sí iría si bajaba el precio.", "She said she would go if the price dropped."],
        ["d", "Если бы концерт был утром.", "No habló de cambiar el horario.", "She did not mention changing the time."],
        ["e", "Она согласилась бы прийти снова только в том случае, если бы билеты в бельэтаж стоили дешевле, чем в этот вечер.", "", ""]
      ]
    },
    {
      ru: "Кто напишет отзыв о спектакле?",
      es: "¿Quién escribirá una reseña de la obra?",
      en: "Who will write a review of the play?",
      evidence: ["s42", "s43"],
      answer: "b",
      trap: "persona",
      newWords: 3,
      options: [
        ["a", "Только Дмитрий.", "Lo harán Maria y Anna.", "Maria and Anna will do it."],
        ["b", "Мария обещала написать отзыв для клуба, и Анна решила сделать то же, но сначала позвонит бабушке и расскажет ей о вечере.", "", ""],
        ["c", "Бабушка.", "Anna le llamará para contarle, no para que escriba.", "Anna will call her to tell her, not to ask her to write."],
        ["d", "Режиссёр.", "El director no aparece al final.", "The director does not appear at the end."],
        ["e", "Никто, им не понравилось.", "A Anna le pareció la mejor velada del mes.", "Anna thought it was the best evening of the month."]
      ]
    },
    {
      ru: "Что Анна сказала о следующем спектакле?",
      es: "¿Qué dijo Anna sobre la siguiente obra?",
      en: "What did Anna say about the next play?",
      evidence: ["s47", "s48"],
      answer: "c",
      trap: "tiempo",
      newWords: 3,
      options: [
        ["a", "Что спектакль уже прошёл.", "Todavía no ha llegado el estreno.", "The premiere has not happened yet."],
        ["b", "Что они поедут в другой город.", "Solo hablaron del teatro de su ciudad.", "They only spoke about their local theatre."],
        ["c", "Услышав, что в следующем месяце здесь появится новая постановка, Анна пообещала обязательно прийти снова и взять Дмитрия с собой.", "", ""],
        ["d", "Что Дмитрий не захочет идти.", "Fue Anna quien lo llevará.", "Anna is the one who will bring him."],
        ["e", "Что билеты уже куплены.", "Nadie dijo que estuvieran comprados.", "Nobody said the tickets had been bought."]
      ]
    }
  ]
});
