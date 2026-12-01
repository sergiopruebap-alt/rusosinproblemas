// A1 · Подарок: Dima y Marina eligen un regalo para el cumpleaños de Alina.
// Anna es la dependienta que les ayuda; diálogo de tienda inspirado en Спутник.

import { buildV3Context } from "../escucha-v3-builder";

export const A1_PODAROK = buildV3Context({
  id: "a1-podarok",
  level: "A1",
  labelRu: "Подарок",
  title: ["El regalo", "The gift"],
  description: [
    "Dima y Marina buscan un regalo para Alina; entre tazas, notas y una violeta, la dependienta Anna les ayuda a decidir.",
    "Dima and Marina look for a gift for Alina; among cups, notebooks and a violet, the shop assistant Anna helps them decide."
  ],
  requires: ["a1-gorod"],
  sourceLabel: "PDF de Sputnik",
  sourceReference: "Unidad «Подарок»: diálogo en la tienda, ampliado como relato original",
  story: [
    ["s01", "narrator", "Сегодня у Алины день рождения, и друзья ищут подарок."],
    ["s02", "dmitry", "Давай купим что-нибудь красивое и недорогое."],
    ["s03", "maria", "Алина любит книги и яркие вещи."],
    ["s04", "narrator", "Они идут в маленький магазин на углу."],
    ["s05", "anna", "Здравствуйте! Я продавец, могу помочь."],
    ["s06", "dmitry", "Нам нужен подарок для подруги."],
    ["s07", "narrator", "На полках лежат тетради, чашки и открытки."],
    ["s08", "maria", "Смотри, здесь много разных вещей."],

    ["s09", "anna", "Что вам нравится: чашка или блокнот?"],
    ["s10", "dmitry", "Блокнот с синей обложкой мне нравится."],
    ["s11", "narrator", "Мария берёт чашку с жёлтыми цветами."],
    ["s12", "maria", "Алина пьёт чай каждый вечер, это хорошо."],
    ["s13", "dmitry", "В Спутнике есть слова для магазина."],
    ["s14", "maria", "Скажите, пожалуйста, сколько стоит чашка?"],
    ["s15", "narrator", "Продавец показывает ценник на полке."],
    ["s16", "anna", "Чашка стоит двести рублей."],

    ["s17", "dmitry", "У нас есть только триста рублей."],
    ["s18", "maria", "Тогда чашка подходит, но давай посмотреть ещё."],
    ["s19", "narrator", "Анна достаёт красивую открытку и ленту."],
    ["s20", "anna", "Открытка стоит сорок рублей, лента двадцать."],
    ["s21", "dmitry", "Можно купить чашку и открытку вместе."],
    ["s22", "maria", "Хорошо, но подарок должен быть необычным."],
    ["s23", "narrator", "Они смотрят на часы и думают."],
    ["s24", "anna", "У нас есть ещё одна интересная вещь."],

    ["s25", "narrator", "На верхней полке стоит маленькое растение."],
    ["s26", "anna", "Это фиалка, она растёт долго и не требует много воды."],
    ["s27", "dmitry", "Алина любит цветы, это отличный выбор."],
    ["s28", "maria", "Но как мы донесём его до дома?"],
    ["s29", "narrator", "Анна даёт им бумажный пакет и ленту."],
    ["s30", "dmitry", "Тогда берём фиалку и открытку."],
    ["s31", "maria", "Да, а чашку оставим на потом."],
    ["s32", "narrator", "Они кладут растение в пакет осторожно."],

    ["s33", "anna", "С вас двести сорок рублей, всё вместе."],
    ["s34", "dmitry", "Вот карта, спасибо за подсказку."],
    ["s35", "maria", "Напишем на открытке поздравление по-русски."],
    ["s36", "narrator", "Дмитрий пишет короткое поздравление для Алины."],
    ["s37", "anna", "Слова из Спутника помогают ему."],
    ["s38", "maria", "С днём рождения, дорогая Алина!"],
    ["s39", "narrator", "Анна заворачивает пакет в красивую бумагу."],
    ["s40", "dmitry", "Подарок готов, идём к Алине."],

    ["s41", "narrator", "Друзья идут по улице с маленьким пакетом."],
    ["s42", "maria", "Надеюсь, Алине понравится фиалка."],
    ["s43", "dmitry", "Я тоже надеюсь, мы долго выбирали."],
    ["s44", "narrator", "У дома их встречает Алина с улыбкой."],
    ["s45", "narrator", "Она сразу видит цветы в пакете."],
    ["s46", "maria", "С днём рождения! Это тебе."],
    ["s47", "dmitry", "Алина радуется и ставит фиалку на окно."],
    ["s48", "narrator", "Общий подарок стал настоящим сюрпризом для неё."]
  ],
  parts: [
    ["Parte 1 · Buscar un regalo", "Part 1 · Looking for a gift"],
    ["Parte 2 · En los estantes", "Part 2 · On the shelves"],
    ["Parte 3 · El presupuesto", "Part 3 · The budget"],
    ["Parte 4 · La violeta", "Part 4 · The violet"],
    ["Parte 5 · Pagar y felicitar", "Part 5 · Paying and writing"],
    ["Parte 6 · La sorpresa", "Part 6 · The surprise"]
  ],
  partExercises: [
    {
      answer: "e",
      newWords: 3,
      options: [
        ["a", "Алина сама выбирает подарок в магазине.", "Es la cumpleañera; son sus amigos quienes compran.", "She is the birthday girl; her friends are the ones shopping."],
        ["b", "Дмитрий и Мария идут гулять в парк.", "Van a una tienda, no al parque.", "They go to a shop, not to the park."],
        ["c", "Продавец закрывает магазин на обед.", "La tienda está abierta y los atienden.", "The shop is open and they are being helped."],
        ["d", "У Алины сегодня нет праздника.", "Hoy es su cumpleaños.", "Today is her birthday."],
        ["e", "Друзья ищут подарок для Алины в магазине на углу.", "", ""]
      ]
    },
    {
      answer: "c",
      newWords: 4,
      options: [
        ["a", "Блокнот стоит двести рублей.", "Doscientos rubles cuesta la taza.", "The cup costs two hundred roubles."],
        ["b", "Анна не отвечает на вопросы покупателей.", "Anna contesta y muestra los artículos.", "Anna answers and shows the items."],
        ["c", "Мария спрашивает цену чашки, а Дмитрий смотрит блокнот.", "", ""],
        ["d", "В Спутнике нет слов для магазина.", "Dmitry dice que sí los hay.", "Dmitry says there are."],
        ["e", "На полке лежат только открытки.", "También hay cuadernos y tazas.", "There are notebooks and cups as well."]
      ]
    },
    {
      answer: "e",
      newWords: 3,
      options: [
        ["a", "У них пятьсот рублей.", "Tienen trescientos rublos.", "They have three hundred roubles."],
        ["b", "Они сразу покупают чашку без раздумий.", "Siguen mirando otras cosas.", "They keep looking at other things."],
        ["c", "Открытка стоит двадцать рублей.", "Cuesta cuarenta; veinte es la cinta.", "It costs forty; twenty is the ribbon."],
        ["d", "Мария не хочет смотреть другие вещи.", "Propone mirar más antes de decidir.", "She suggests looking further before deciding."],
        ["e", "У друзей триста рублей, поэтому они выбирают недорогой подарок.", "", ""]
      ]
    },
    {
      answer: "b",
      newWords: 4,
      options: [
        ["a", "Они берут чашку и ленту.", "Dejan la taza y se llevan la violeta y la tarjeta.", "They leave the cup and take the violeta and the card."],
        ["b", "Вместо чашки друзья выбирают фиалку и открытку для Алины.", "", ""],
        ["c", "Фиалка стоит очень дорого.", "Cabe en su presupuesto de trescientos rublos.", "It fits their budget of three hundred roubles."],
        ["d", "Анна не даёт им пакет.", "Anna les da una bolsa de papel.", "Anna gives them a paper bag."],
        ["e", "Друзья оставляют растение в магазине.", "Se lo llevan a Alina.", "They take it to Alina."]
      ]
    },
    {
      answer: "d",
      newWords: 3,
      options: [
        ["a", "Они платят триста рублей за чашку.", "Pagan doscientos cuarenta por la violeta y la tarjeta.", "They pay two hundred and forty for the violeta and the card."],
        ["b", "Мария пишет поздравление вместо Дмитрия.", "Es Dmitry quien escribe el texto.", "It is Dmitry who writes the message."],
        ["c", "Слова из Спутника мешают Дмитрию.", "Las palabras del libro le ayudan.", "The words from the book help him."],
        ["d", "Продавец заворачивает подарок, а Дмитрий пишет поздравление на открытке.", "", ""],
        ["e", "Подарок остаётся в магазине.", "Se lo llevan a la casa de Alina.", "They take it to Alina's home."]
      ]
    },
    {
      answer: "a",
      newWords: 4,
      options: [
        ["a", "Алина радуется подарку и ставит фиалку на окно.", "", ""],
        ["b", "Алина не замечает пакет.", "Ve las flores enseguida.", "She sees the flowers at once."],
        ["c", "Друзья возвращаются в магазин.", "Se quedan con Alina en casa.", "They stay with Alina at home."],
        ["d", "Анна приходит к Алине домой.", "Anna se queda en la tienda.", "Anna stays in the shop."],
        ["e", "Подарок опаздывает на день рождения.", "Lo entregan el mismo día.", "They hand it over on the same day."]
      ]
    }
  ],
  finals: [
    {
      ru: "Почему друзья ищут подарок?",
      es: "¿Por qué buscan los amigos un regalo?",
      en: "Why are the friends looking for a gift?",
      evidence: ["s01"],
      answer: "b",
      trap: "caso",
      newWords: 3,
      options: [
        ["a", "У Дмитрия сегодня день рождения.", "El cumpleaños es de Alina.", "It is Alina's birthday."],
        ["b", "У Алины сегодня праздник, поэтому ей нужен сюрприз от друзей.", "", ""],
        ["c", "Магазин закрывается рано вечером.", "El motivo es el cumpleaños, no el horario.", "The reason is the birthday, not the opening hours."],
        ["d", "Алина уезжает из города.", "No se dice que se vaya.", "There is no mention of her leaving."],
        ["e", "Друзья ищут подарок для продавца.", "El regalo es para su amiga Alina.", "The gift is for their friend Alina."]
      ]
    },
    {
      ru: "Кто работает продавцом в магазине?",
      es: "¿Quién trabaja de dependienta en la tienda?",
      en: "Who works as the shop assistant in the shop?",
      evidence: ["s05"],
      answer: "c",
      trap: "persona",
      newWords: 3,
      options: [
        ["a", "Мария стоит за прилавком.", "María es clienta y elige los artículos.", "Maria is a customer choosing the items."],
        ["b", "Дмитрий продаёт открытки.", "Dmitry compra, no vende.", "Dmitry buys, he does not sell."],
        ["c", "Анна встречает покупателей и предлагает свою помощь в магазине.", "", ""],
        ["d", "Алина работает в этом магазине.", "Alina es la amiga cumpleañera.", "Alina is the birthday friend."],
        ["e", "Никто не работает, магазин пуст.", "Anna se presenta como vendedora.", "Anna introduces herself as the seller."]
      ]
    },
    {
      ru: "Что лежит на полках магазина?",
      es: "¿Qué hay en los estantes de la tienda?",
      en: "What is on the shop shelves?",
      evidence: ["s07"],
      answer: "e",
      trap: "lugar",
      newWords: 3,
      options: [
        ["a", "Только книги о космосе.", "Ese tema es de otra unidad.", "That topic belongs to another unit."],
        ["b", "Старые часы и монеты.", "Están en el museo de otra historia.", "They are in the museum of another story."],
        ["c", "Пустые полки без товаров.", "Los estantes tienen varios artículos.", "The shelves hold several items."],
        ["d", "Красивые открытки на верхней полке.", "Arriba está la violeta, más adelante.", "The violeta is up there, later on."],
        ["e", "Там лежат тетради, чашки и открытки для покупателей.", "", ""]
      ]
    },
    {
      ru: "Сколько стоит чашка?",
      es: "¿Cuánto cuesta la taza?",
      en: "How much does the cup cost?",
      evidence: ["s16"],
      answer: "a",
      trap: "numero",
      newWords: 2,
      options: [
        ["a", "За чашку просят двести рублей, как сказал продавец.", "", ""],
        ["b", "Сто сорок рублей за чашку.", "La cifra correcta es doscientos.", "The right figure is two hundred."],
        ["c", "Двести рублей за блокнот.", "Doscientos rubles corresponde a la taza.", "Two hundred roubles refers to the cup."],
        ["d", "Четыреста рублей за чашку.", "El precio es doscientos, no cuatrocientos.", "The price is two hundred, not four hundred."],
        ["e", "Чашка бесплатная для покупателей.", "La vendedora indica un precio.", "The seller gives a price."]
      ]
    },
    {
      ru: "Сколько денег есть у друзей?",
      es: "¿Cuánto dinero tienen los amigos?",
      en: "How much money do the friends have?",
      evidence: ["s17"],
      answer: "d",
      trap: "numero",
      newWords: 2,
      options: [
        ["a", "Пятьсот рублей в кошельке.", "No es quinientos, sino trescientos.", "It is not five hundred but three hundred."],
        ["b", "Только двести рублей.", "Tienen trescientos rublos.", "They have three hundred roubles."],
        ["c", "Сто рублей на подарок.", "La cantidad dicha es trescientos.", "The amount stated is three hundred."],
        ["d", "У них в кошельке триста рублей на подарок Алине.", "", ""],
        ["e", "Денег нет совсем.", "Dmitry dice cuánto tienen.", "Dmitry says how much they have."]
      ]
    },
    {
      ru: "Что стоит на верхней полке?",
      es: "¿Qué hay en el estante de arriba?",
      en: "What is on the top shelf?",
      evidence: ["s25"],
      answer: "b",
      trap: "lugar",
      newWords: 3,
      options: [
        ["a", "Большая чашка с жёлтыми цветами.", "La taza está abajo, con las demás.", "The cup is down below with the others."],
        ["b", "Наверху сразу видно небольшое растение, которое им понравилось.", "", ""],
        ["c", "Ничего, верхняя полка пустая.", "Allí hay una planta pequeña.", "There is a small plant there."],
        ["d", "Старые открытки в коробке.", "Las tarjetas están en otro estante.", "The cards are on another shelf."],
        ["e", "Книга про город.", "El libro de la ciudad es de otra lección.", "The book about the city belongs to another lesson."]
      ]
    },
    {
      ru: "Почему Мария сомневается насчёт фиалки?",
      es: "¿Por qué duda María sobre la violeta?",
      en: "Why does Maria have doubts about the violet?",
      evidence: ["s28"],
      answer: "e",
      trap: "caso",
      newWords: 3,
      options: [
        ["a", "Ей не нравится запах цветов.", "A Alina le gustan las flores; María solo pregunta cómo llevarla.", "Alina likes flowers; Maria only asks how to carry it."],
        ["b", "Фиалка стоит слишком дорого.", "El precio cabe en el presupuesto.", "The price fits the budget."],
        ["c", "Она хочет купить ещё чашку.", "Deciden dejar la taza para otro momento.", "They decide to leave the cup for later."],
        ["d", "Растение уже засохло.", "Anna dice que vivirá mucho tiempo.", "Anna says it will live a long time."],
        ["e", "Она боится, что растение трудно донести домой в пакете.", "", ""]
      ]
    },
    {
      ru: "Сколько друзья платят за подарок?",
      es: "¿Cuánto pagan los amigos por el regalo?",
      en: "How much do they pay for the gift?",
      evidence: ["s20", "s33"],
      answer: "c",
      trap: "numero",
      newWords: 3,
      options: [
        ["a", "Двести рублей.", "Ese es el precio de la taza, no del conjunto.", "That is the price of the cup, not of the set."],
        ["b", "Триста рублей.", "Trescientos es todo su dinero, no el gasto.", "Three hundred is all their money, not the expense."],
        ["c", "Вместе выходит двести сорок рублей за фиалку и открытку.", "", ""],
        ["d", "Шестьдесят рублей.", "Suma cuarenta y doscientos, no sesenta.", "It is forty plus two hundred, not sixty."],
        ["e", "Сорок рублей.", "Cuarenta es solo la tarjeta.", "Forty is just the card."]
      ]
    },
    {
      ru: "Кто пишет поздравление на открытке?",
      es: "¿Quién escribe la felicitación en la tarjeta?",
      en: "Who writes the greeting on the card?",
      evidence: ["s36", "s37"],
      answer: "a",
      trap: "persona",
      newWords: 3,
      options: [
        ["a", "Дмитрий пишет короткие слова, и Спутник ему помогает.", "", ""],
        ["b", "Анна пишет за него.", "Anna envuelve el paquete, no escribe.", "Anna wraps the parcel, she does not write."],
        ["c", "Мария пишет одна.", "María dice las palabras, pero escribe Dmitry.", "Maria says the words, but Dmitry writes."],
        ["d", "Алина пишет себе сама.", "Alina aún no está presente.", "Alina is not there yet."],
        ["e", "Никто не пишет, только звонит.", "Hay una felicitación escrita.", "There is a written greeting."]
      ]
    },
    {
      ru: "Что говорит Мария Алине?",
      es: "¿Qué le dice María a Alina?",
      en: "What does Maria say to Alina?",
      evidence: ["s38", "s46"],
      answer: "d",
      trap: "palabra",
      newWords: 2,
      options: [
        ["a", "Она просит чай.", "El té aparece en otra historia.", "Tea belongs to another story."],
        ["b", "Она извиняется за опоздание.", "No hay retraso; felicita a su amiga.", "There is no delay; she congratulates her friend."],
        ["c", "Она зовёт Алину в магазин.", "Ya están en casa de Alina.", "They are already at Alina's home."],
        ["d", "Она поздравляет подругу и дарит ей красивый подарок.", "", ""],
        ["e", "Она молча уходит домой.", "Habla y entrega el regalo.", "She speaks and hands over the gift."]
      ]
    },
    {
      ru: "Куда Алина ставит фиалку?",
      es: "¿Dónde pone Alina la violeta?",
      en: "Where does Alina put the violet?",
      evidence: ["s47"],
      answer: "b",
      trap: "lugar",
      newWords: 2,
      options: [
        ["a", "На полку в магазине.", "La planta ya está en casa de Alina.", "The plant is already at Alina's home."],
        ["b", "Она ставит растение на окно и радуется ему.", "", ""],
        ["c", "Под столом на кухне.", "El texto dice que en la ventana.", "The text says on the window."],
        ["d", "В сумку Дмитрия.", "Dmitry solo llevaba el paquete antes.", "Dmitry only carried the parcel earlier."],
        ["e", "На улице у подъезда.", "La escena ocurre dentro de casa.", "The scene takes place inside the home."]
      ]
    },
    {
      ru: "Как заканчивается история?",
      es: "¿Cómo termina la historia?",
      en: "How does the story end?",
      evidence: ["s47", "s48"],
      answer: "e",
      trap: "palabra",
      newWords: 3,
      options: [
        ["a", "Друзья спорят и уходят без подарка.", "Alina recibe el regalo y se alegra.", "Alina receives the gift and is glad."],
        ["b", "Алина не открывает пакет.", "Ve las flores en el paquete.", "She sees the flowers in the parcel."],
        ["c", "Продавец забирает фиалку обратно.", "La vendedora se queda en la tienda.", "The seller stays at the shop."],
        ["d", "Все идут обратно в магазин.", "La historia termina en casa.", "The story ends at home."],
        ["e", "Подарок нравится Алине и становится для неё сюрпризом.", "", ""]
      ]
    }
  ]
});
