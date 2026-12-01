// A2 · Праздник: preparativos de un cumpleaños, invitaciones, decoración,
// regalos y sorpresa final, adaptado de las situaciones de Дорога в Россию.

import { buildV3Context } from "../escucha-v3-builder";

export const A2_PRAZNIK = buildV3Context({
  id: "a2-prazdnik",
  level: "A2",
  labelRu: "Праздник",
  title: ["La fiesta", "The party"],
  description: [
    "Anna y María organizan en secreto el cumpleaños de Dmitry: invitaciones, globos y un pastel casero terminan en un regalo que él llevaba tiempo buscando.",
    "Anna and Maria secretly organise Dmitry's birthday: invitations, balloons and a homemade cake end with a present he had long been looking for."
  ],
  requires: ["a2-semya"],
  sourceLabel: "Дорога в Россию",
  sourceReference: "Unidad «Праздник», diálogos sobre cumpleaños y regalos adaptados como relato original",
  story: [
    ["s01", "narrator", "Пятница. Анна и Мария составляют список для дня рождения Дмитрия."],
    ["s02", "anna", "В субботу вечером у нас будет маленький праздник дома."],
    ["s03", "maria", "Нужно позвонить друзьям и пригласить их заранее."],
    ["s04", "narrator", "Анна пишет имена на листе и проверяет время."],
    ["s05", "anna", "Дмитрий не должен ничего знать до самого вечера."],
    ["s06", "maria", "Я возьму шары и ленты из магазина рядом с домом."],
    ["s07", "narrator", "Анна предлагает испечь торт вместе утром."],
    ["s08", "maria", "Тогда я приду в восемь, и мы начнём украшать комнату."],

    ["s09", "narrator", "Утром в субботу Анна звонит первым друзьям."],
    ["s10", "anna", "Привет! Мы ждём тебя в семь вечера, будет сюрприз."],
    ["s11", "narrator", "Друг отвечает, что приедет с сестрой после работы."],
    ["s12", "maria", "Я отправила сообщение остальным, все уже ответили."],
    ["s13", "narrator", "Анна записывает, кто принесёт музыку, а кто — сок."],
    ["s14", "anna", "Мария, не забудь про свечи для торта."],
    ["s15", "narrator", "На столе уже лежат открытки и красивая скатерть."],
    ["s16", "maria", "Дмитрий сегодня весь день занят в библиотеке."],

    ["s17", "narrator", "В шесть вечера подруги собираются в квартире Анны."],
    ["s18", "maria", "Давай повесим шары над столом, а ленты — у двери."],
    ["s19", "anna", "Я ставлю свечи и расстилаю скатерть на столе."],
    ["s20", "narrator", "Они выключают свет, и комната выглядит совсем другой."],
    ["s21", "maria", "Торт уже в холодильнике, его пока трогать нельзя."],
    ["s22", "anna", "Дверь должна быть закрыта, пока Дмитрий не придёт."],
    ["s23", "narrator", "Анна проверяет часы: без четверти семь."],
    ["s24", "maria", "Слышишь шаги? Кажется, он уже в коридоре."],

    ["s25", "narrator", "Дмитрий открывает дверь и смотрит на комнату."],
    ["s26", "dmitry", "Что здесь происходит? Я ничего не понимаю."],
    ["s27", "anna", "С днём рождения! Мы ждали тебя весь вечер."],
    ["s28", "maria", "Вот тебе открытка от всех, а торт мы испекли сами."],
    ["s29", "narrator", "Друзья входят и поздравляют Дмитрия по очереди."],
    ["s30", "dmitry", "Я думал, вы забыли про этот день."],
    ["s31", "anna", "Мы только делали вид, что забыли."],
    ["s32", "narrator", "На столе появляются подарки: книга, шарф и маленькая коробка."],

    ["s33", "narrator", "Дмитрий открывает книгу и сразу улыбается."],
    ["s34", "dmitry", "Это тот автор, о котором я говорил в прошлый раз."],
    ["s35", "maria", "Шарф связан Анной, она долго его прятала."],
    ["s36", "narrator", "Маленькую коробку держит Мария и смеётся."],
    ["s37", "dmitry", "Что там? Похоже на ключ."],
    ["s38", "anna", "Открой, но сначала задумай желание."],
    ["s39", "narrator", "В коробке лежит билет на концерт на следующую субботу."],
    ["s40", "dmitry", "Вот это да! Билеты я искал целый месяц."],

    ["s41", "narrator", "Все садятся за стол, и Анна зажигает свечи."],
    ["s42", "anna", "Торт с ягодами, как ты любишь."],
    ["s43", "maria", "Давай сфотографируемся, пока свечи горят."],
    ["s44", "narrator", "Дмитрий дует, и огоньки гаснут одновременно."],
    ["s45", "dmitry", "Спасибо вам, это лучший день рождения."],
    ["s46", "narrator", "Потом они играют в старую игру и смеются до поздней ночи."],
    ["s47", "anna", "В следующем году мы повторим всё снова."],
    ["s48", "narrator", "Перед сном Дмитрий ставит билет на полку рядом с книгой."]
  ],
  parts: [
    ["Parte 1 · Los preparativos", "Part 1 · The preparations"],
    ["Parte 2 · Las invitaciones", "Part 2 · The invitations"],
    ["Parte 3 · La decoración", "Part 3 · The decorations"],
    ["Parte 4 · La llegada", "Part 4 · The arrival"],
    ["Parte 5 · Los regalos", "Part 5 · The presents"],
    ["Parte 6 · La sorpresa final", "Part 6 · The final surprise"]
  ],
  partExercises: [
    {
      answer: "a",
      newWords: 3,
      options: [
        ["a", "Анна и Мария готовят для Дмитрия вечерний праздник и заранее зовут друзей, скрывая это от него.", "", ""],
        ["b", "Праздник будет в пятницу утром.", "Es el sábado por la tarde.", "It is on Saturday evening."],
        ["c", "Дмитрий сам составляет список гостей.", "Anna y Maria lo hacen sin que él lo sepa.", "Anna and Maria do it without him knowing."],
        ["d", "Мария покупает только свечи.", "Compra globos y cintas, y hornea el pastel con Anna.", "She buys balloons and ribbons, and bakes the cake with Anna."],
        ["e", "Они начинают украшать комнату в девять утра.", "Empiezan a las ocho de la tarde.", "They start at eight in the evening."]
      ]
    },
    {
      answer: "c",
      newWords: 4,
      options: [
        ["a", "Друзья звонят Анне, чтобы отказаться.", "Todos confirman su asistencia.", "They all confirm they are coming."],
        ["b", "Мария забыла написать сообщения.", "Ella ya escribió a los demás y todos respondieron.", "She already wrote to the others and they all replied."],
        ["c", "Анна обзванивает друзей и записывает, кто принесёт сок и музыку, а Мария пишет сообщения остальным.", "", ""],
        ["d", "Дмитрий узнаёт о празднике по телефону.", "Está en la biblioteca y no sabe nada.", "He is in the library and knows nothing."],
        ["e", "Анна просит принести шары вместо сока.", "Pide música y zumo.", "She asks for music and juice."]
      ]
    },
    {
      answer: "e",
      newWords: 3,
      options: [
        ["a", "Они оставляют свет включённым.", "Apagan la luz para cambiar la habitación.", "They turn off the light to transform the room."],
        ["b", "Торт стоит на столе открыто.", "Está en la nevera y no se puede tocar.", "It is in the fridge and must not be touched."],
        ["c", "Дверь открыта, и Дмитрий уже внутри.", "La puerta está cerrada; él viene después.", "The door is closed; he comes later."],
        ["d", "Анна проверяет часы в восемь вечера.", "Son las siete menos cuarto.", "It is a quarter to seven."],
        ["e", "Подруги украшают комнату: шары висят над столом, ленты у двери, а торт ждёт в холодильнике.", "", ""]
      ]
    },
    {
      answer: "b",
      newWords: 4,
      options: [
        ["a", "Дмитрий сразу узнал о сюрпризе.", "Se quedó sin entender nada al principio.", "He understood nothing at first."],
        ["b", "Когда Дмитрий входит, друзья поздравляют его, и на столе уже лежат открытка, книга, шарф и коробка.", "", ""],
        ["c", "Поздравляет только Мария.", "Todos lo felicitan por turnos.", "Everyone congratulates him in turn."],
        ["d", "Дмитрий думал, что все помнят день.", "Pensó que lo habían olvidado.", "He thought they had forgotten it."],
        ["e", "Подарки прячут в коробке под столом.", "Están sobre la mesa.", "They are on the table."]
      ]
    },
    {
      answer: "d",
      newWords: 3,
      options: [
        ["a", "Книгу прислал сам автор.", "Es el libro del autor del que hablaba Dmitry.", "It is the book by the author Dmitry was talking about."],
        ["b", "Шарф купила Мария в магазине.", "Anna lo tejió y lo escondió mucho tiempo.", "Anna knitted it and hid it for a long time."],
        ["c", "В коробке лежит ключ.", "Parece una llave, pero es un billete.", "It looks like a key, but it is a ticket."],
        ["d", "Книга напоминает ему об авторе, шарф связала Анна, а Мария держит коробку с билетом.", "", ""],
        ["e", "Анна испекла торт, а шарф не делала.", "También tejió la bufanda.", "She knitted the scarf as well."]
      ]
    },
    {
      answer: "a",
      newWords: 4,
      options: [
        ["a", "Вечер заканчивается тортом со свечами, фотографией и старой игрой, а билет Дмитрий убирает на полку.", "", ""],
        ["b", "Дмитрий не задувал свечи.", "Sopla y las llamas se apagan a la vez.", "He blows and the flames go out together."],
        ["c", "Они фотографируются утром.", "Maria propone la foto mientras arden las velas.", "Maria suggests the photo while the candles burn."],
        ["d", "Торт без ягод, как любит Анна.", "Es con bayas, como gusta a Dmitry.", "It has berries, as Dmitry likes."],
        ["e", "Билет остаётся в коробке.", "Dmitry lo pone en la repisa.", "Dmitry puts it on the shelf."]
      ]
    }
  ],
  finals: [
    {
      ru: "Для кого готовят праздник?",
      es: "¿Para quién preparan la fiesta?",
      en: "Who is the party for?",
      evidence: ["s01", "s02"],
      answer: "c",
      trap: "persona",
      newWords: 2,
      options: [
        ["a", "Для Марии.", "Maria es una de las organizadoras.", "Maria is one of the organisers."],
        ["b", "Для Анны.", "Anna prepara la fiesta para Dmitry.", "Anna prepares the party for Dmitry."],
        ["c", "Праздник устраивают для Дмитрия: подруги хотят удивить его вечером в субботу дома у Анны.", "", ""],
        ["d", "Для бабушки.", "La abuela no aparece en esta historia.", "Grandmother does not appear in this story."],
        ["e", "Для всех друзей сразу.", "El homenajeado es Dmitry.", "The guest of honour is Dmitry."]
      ]
    },
    {
      ru: "Во сколько гости должны прийти?",
      es: "¿A qué hora deben llegar los invitados?",
      en: "What time should the guests arrive?",
      evidence: ["s02", "s10", "s23"],
      answer: "e",
      trap: "tiempo",
      newWords: 2,
      options: [
        ["a", "В восемь утра.", "Es a las siete de la tarde.", "It is at seven in the evening."],
        ["b", "В шесть вечера.", "A las siete.", "At seven."],
        ["c", "В девять вечера.", "Las nueve no aparecen.", "Nine o'clock is not mentioned."],
        ["d", "В пятницу вечером.", "Es el sábado.", "It is Saturday."],
        ["e", "Гости должны прийти к семи вечера в субботу, когда Анна уже проверяет часы перед приходом Дмитрия.", "", ""]
      ]
    },
    {
      ru: "Что Мария берёт в магазине?",
      es: "¿Qué compra María en la tienda?",
      en: "What does Maria get at the shop?",
      evidence: ["s06", "s08"],
      answer: "b",
      trap: "lugar",
      newWords: 2,
      options: [
        ["a", "Она берёт только свечи.", "Compra globos y cintas.", "She buys balloons and ribbons."],
        ["b", "Мария покупает шары и ленты рядом с домом и приходит в восемь, чтобы начать украшать комнату.", "", ""],
        ["c", "Она покупает торт в магазине.", "El pastel lo hornean en casa.", "The cake is baked at home."],
        ["d", "Магазин находится в библиотеке.", "Está junto a casa.", "It is next to home."],
        ["e", "Мария приходит в девять.", "A las ocho.", "At eight."]
      ]
    },
    {
      ru: "Кто приедет с сестрой?",
      es: "¿Quién vendrá con su hermana?",
      en: "Who is coming with his sister?",
      evidence: ["s11"],
      answer: "d",
      trap: "persona",
      newWords: 2,
      options: [
        ["a", "Сестра приедет с Марией.", "Es un amigo el que viene con su hermana.", "It is a friend who comes with his sister."],
        ["b", "Друг приедет один.", "Viene acompañado de su hermana.", "He comes accompanied by his sister."],
        ["c", "Они приедут утром.", "Después del trabajo.", "After work."],
        ["d", "Друг отвечает, что после работы он придёт не один, а вместе с сестрой.", "", ""],
        ["e", "Анна звонит сестре.", "Anna llama a los amigos; es un amigo quien responde.", "Anna calls the friends; a friend answers."]
      ]
    },
    {
      ru: "Что Анна записывает на листе?",
      es: "¿Qué anota Anna en la hoja?",
      en: "What does Anna write down on the sheet?",
      evidence: ["s04", "s13"],
      answer: "a",
      trap: "palabra",
      newWords: 3,
      options: [
        ["a", "Анна ведёт список гостей и отмечает, кто из друзей принесёт музыку, а кто сок.", "", ""],
        ["b", "Она записывает цены в магазине.", "Es una lista de invitados y de lo que traerán.", "It is a list of guests and what they will bring."],
        ["c", "Дмитрий пишет список сам.", "Lo hace Anna, sin que Dmitry lo sepa.", "Anna does it, without Dmitry knowing."],
        ["d", "В списке только свечи.", "Hay nombres, música y zumo.", "There are names, music and juice."],
        ["e", "Анна забыла записать гостей.", "Sí los apunta y comprueba la hora.", "She does write them down and checks the time."]
      ]
    },
    {
      ru: "Где висят ленты?",
      es: "¿Dónde cuelgan las cintas?",
      en: "Where are the ribbons hanging?",
      evidence: ["s18"],
      answer: "c",
      trap: "lugar",
      newWords: 2,
      options: [
        ["a", "Ленты висят над столом, а шары у двери.", "Al revés: las cintas están en la puerta.", "The other way round: the ribbons are by the door."],
        ["b", "Ленты лежат в холодильнике.", "Están en la entrada.", "They are at the entrance."],
        ["c", "Ленты прикреплены у двери, а шары подвешены над столом, поэтому комната выглядит иначе.", "", ""],
        ["d", "Ленты спрятаны в коробке.", "Ya están colocadas.", "They are already put up."],
        ["e", "Их повесил Дмитрий.", "Lo hicieron Anna y Maria antes de que llegara.", "Anna and Maria did it before he arrived."]
      ]
    },
    {
      ru: "Почему нельзя трогать торт?",
      es: "¿Por qué no se puede tocar el pastel?",
      en: "Why can't the cake be touched?",
      evidence: ["s21", "s27", "s42"],
      answer: "b",
      trap: "negacion",
      newWords: 3,
      options: [
        ["a", "Торт купили в магазине.", "Sus amigas lo hornearon.", "Her friends baked it."],
        ["b", "Торт пока стоит в холодильнике: его испекли сами и берегли для вечера со свечами.", "", ""],
        ["c", "Торт уже съели.", "Todavía está en la nevera.", "It is still in the fridge."],
        ["d", "Он без свечей.", "Las velas se ponen después.", "The candles are added later."],
        ["e", "Мария запрещает трогать шары.", "Es el pastel el que no se toca.", "It is the cake that must not be touched."]
      ]
    },
    {
      ru: "Что говорит Дмитрий, когда открывает дверь?",
      es: "¿Qué dice Dmitry al abrir la puerta?",
      en: "What does Dmitry say when he opens the door?",
      evidence: ["s25", "s26"],
      answer: "d",
      trap: "persona",
      newWords: 2,
      options: [
        ["a", "Он сразу поздравляет всех.", "Los demás lo felicitan a él.", "The others congratulate him."],
        ["b", "Он говорит, что знал о сюрпризе.", "No entendía nada.", "He understood nothing."],
        ["c", "Он просит выключить свет.", "La luz ya está apagada.", "The light is already off."],
        ["d", "Дмитрий смотрит на комнату в недоумении и спрашивает, что здесь произошло в его отсутствие.", "", ""],
        ["e", "Он звонит Марии.", "Sólo pregunta qué pasa.", "He only asks what is going on."]
      ]
    },
    {
      ru: "Какой подарок сделала Анна?",
      es: "¿Qué regalo preparó Anna?",
      en: "What gift did Anna make?",
      evidence: ["s35", "s37"],
      answer: "a",
      trap: "persona",
      newWords: 3,
      options: [
        ["a", "Анна сама связала шарф и долго его прятала, а ключ в коробке оказался билетом.", "", ""],
        ["b", "Анна купила шарф.", "Lo tejió ella misma.", "She knitted it herself."],
        ["c", "Анна подарила ключ.", "Parecía una llave, pero era un billete.", "It looked like a key, but it was a ticket."],
        ["d", "Шарф подарил Дмитрий.", "Anna lo preparó para Dmitry.", "Anna prepared it for Dmitry."],
        ["e", "Анна испекла торт, а шарф не делала.", "También tejió la bufanda.", "She knitted the scarf as well."]
      ]
    },
    {
      ru: "Что Дмитрий искал целый месяц?",
      es: "¿Qué buscó Dmitry durante todo un mes?",
      en: "What did Dmitry look for during a whole month?",
      evidence: ["s39", "s40"],
      answer: "e",
      trap: "tiempo",
      newWords: 3,
      options: [
        ["a", "Он искал шарф.", "Buscaba entradas para un concierto.", "He was looking for concert tickets."],
        ["b", "Он искал книгу неделю.", "Un mes y entradas.", "A month and tickets."],
        ["c", "Он искал свечи.", "Las velas ya están en casa.", "The candles are already at home."],
        ["d", "Он нашёл билеты сам дома.", "Se los regalaron en una caja.", "They were given to him in a box."],
        ["e", "Дмитрий долго искал билеты на концерт, и теперь нужный билет лежит в маленькой коробке.", "", ""]
      ]
    },
    {
      ru: "Что делает Дмитрий со свечами?",
      es: "¿Qué hace Dmitry con las velas?",
      en: "What does Dmitry do with the candles?",
      evidence: ["s41", "s44"],
      answer: "c",
      trap: "persona",
      newWords: 2,
      options: [
        ["a", "Свечи гасит Анна.", "Es Dmitry quien sopla.", "It is Dmitry who blows."],
        ["b", "Свечи горят до утра.", "Se apagan enseguida.", "They go out at once."],
        ["c", "Дмитрий дует на зажжённые свечи, и все огоньки гаснут в один момент за столом.", "", ""],
        ["d", "Дмитрий зажигает свечи сам.", "Las enciende Anna.", "Anna lights them."],
        ["e", "Огоньки гаснут по одному.", "Se apagan todos a la vez.", "They all go out at the same time."]
      ]
    },
    {
      ru: "Куда Дмитрий убирает билет перед сном?",
      es: "¿Dónde guarda Dmitry el billete antes de dormir?",
      en: "Where does Dmitry put the ticket before sleeping?",
      evidence: ["s48"],
      answer: "b",
      trap: "lugar",
      newWords: 2,
      options: [
        ["a", "Он оставляет билет в коробке.", "Lo pone en la repisa.", "He puts it on the shelf."],
        ["b", "Перед сном он кладёт билет на полку, рядом с книгой, полученной в подарок на день рождения.", "", ""],
        ["c", "Он кладёт билет в карман шарфа.", "Está junto al libro.", "It is next to the book."],
        ["d", "Билет остаётся на столе.", "Lo guarda antes de acostarse.", "He puts it away before going to bed."],
        ["e", "Он убирает билет в холодильник.", "Nada de nevera; es una repisa.", "No fridge involved; it is a shelf."]
      ]
    }
  ]
});
