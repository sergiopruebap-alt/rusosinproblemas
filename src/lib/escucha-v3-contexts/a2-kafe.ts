// A2 · В кафе: comida después de la oficina de correos, con menú, pedido,
// una equivocación del camarero y la cuenta final. Inspirado en Спутник y
// Дорога в Россию, reescrito como relato original.

import { buildV3Context } from "../escucha-v3-builder";

export const A2_KAFE = buildV3Context({
  id: "a2-kafe",
  level: "A2",
  labelRu: "В кафе",
  title: ["En el café", "At the café"],
  description: [
    "Anna, Dmitry y María comen en un café después de enviar la carta y el paquete; el camarero se equivoca con un plato, lo corrige y llega la cuenta.",
    "Anna, Dmitry and Maria eat at a café after posting the letter and the parcel; the waiter mixes up a dish, fixes it and then brings the bill."
  ],
  requires: ["a2-pochta"],
  sourceLabel: "Sputnik y Doroga v Rossiyu",
  sourceReference: "Unidades «В кафе» de Спутник y «Обед» de Дорога в Россию, ampliadas como relato original",
  story: [
    ["s01", "narrator", "После почты Анна, Дмитрий и Мария идут обедать."],
    ["s02", "maria", "Я знаю кафе рядом, там готовят домашнюю еду."],
    ["s03", "anna", "Хорошо, я сегодня очень голодна."],
    ["s04", "dmitry", "А я хочу сначала выбрать блюдо по меню."],
    ["s05", "narrator", "Они входят и садятся за стол у окна."],
    ["s06", "narrator", "На столе стоят вазы с цветами и меню."],
    ["s07", "anna", "Здесь тепло и тихо, как в доме бабушки."],
    ["s08", "dmitry", "Посмотрим, что сегодня предлагает шеф-повар."],

    ["s09", "narrator", "К столу подходит молодой официант."],
    ["s10", "maria", "Здравствуйте, приносите, пожалуйста, меню."],
    ["s11", "narrator", "Официант уже держит меню и улыбается."],
    ["s12", "anna", "Я возьму суп и салат с овощами."],
    ["s13", "dmitry", "Мне нужно блюдо с мясом и чай."],
    ["s14", "maria", "А я закажу рыбу и минеральную воду."],
    ["s15", "narrator", "Официант записывает заказ в блокнот."],
    ["s16", "narrator", "Он повторяет заказ и уходит на кухню."],

    ["s17", "narrator", "Через десять минут официант приносит тарелки."],
    ["s18", "narrator", "Рядом с Анной стоит суп, как она и просила."],
    ["s19", "dmitry", "Извините, но здесь суп, а я просил мясо."],
    ["s20", "narrator", "Официант смотрит в блокнот и хмурится."],
    ["s21", "maria", "Кажется, он перепутал два заказа."],
    ["s22", "narrator", "На соседнем столе тоже лежит тарелка с мясом."],
    ["s23", "anna", "Может быть, это блюдо принесли не тому человеку."],
    ["s24", "dmitry", "Давайте позовём официанта и всё выясним."],

    ["s25", "narrator", "Официант возвращается и извиняется перед Дмитрием."],
    ["s26", "dmitry", "Я заказывал мясо с картошкой и чай без сахара."],
    ["s27", "narrator", "Официант кивает и забирает неверную тарелку."],
    ["s28", "maria", "А моя рыба горячая, всё в порядке."],
    ["s29", "narrator", "На кухне исправляют ошибку очень быстро."],
    ["s30", "narrator", "Дмитрию приносят мясо, картошку и чай."],
    ["s31", "anna", "Теперь у каждого своё блюдо, как в заказе."],
    ["s32", "narrator", "Друзья начинают есть и обсуждать вкус еды."],

    ["s33", "narrator", "После супа Анна просит десерт."],
    ["s34", "anna", "Возьмём торт и ещё чай для всех?"],
    ["s35", "dmitry", "Я согласен, но потом надо посмотреть счёт."],
    ["s36", "maria", "Официант приносит счёт на отдельной тарелке."],
    ["s37", "narrator", "В счёте перечислены суп, салат, мясо, рыба, вода и десерт."],
    ["s38", "dmitry", "Сумма тысяча двести рублей, я плачу картой."],
    ["s39", "narrator", "Анна оставляет чаевые, потому что официант исправил ошибку."],
    ["s40", "narrator", "Мария благодарит друзей и прячет чек в сумку."],

    ["s41", "narrator", "На улице друзья идут к остановке."],
    ["s42", "maria", "На следующий раз мы снова придём в это кафе."],
    ["s43", "anna", "Я возьму меню домой, чтобы выбрать блюдо на следующий раз."],
    ["s44", "dmitry", "В следующий раз я обязательно проверю заказ вслух."],
    ["s45", "narrator", "Мария смеётся и читает названия блюд вслух."],
    ["s46", "anna", "Сегодня была небольшая проблема, но обед всё равно вкусный."],
    ["s47", "narrator", "Анна машет рукой, и друзья расходятся по домам."],
    ["s48", "narrator", "Завтра они обедают у бабушки, а сегодня были в кафе."]
  ],
  parts: [
    ["Parte 1 · Entrar en el café", "Part 1 · Entering the café"],
    ["Parte 2 · El menú y el pedido", "Part 2 · The menu and the order"],
    ["Parte 3 · La equivocación", "Part 3 · The mix-up"],
    ["Parte 4 · Corregir el error", "Part 4 · Fixing the mistake"],
    ["Parte 5 · La cuenta", "Part 5 · The bill"],
    ["Parte 6 · Despedirse", "Part 6 · Saying goodbye"]
  ],
  partExercises: [
    {
      answer: "b",
      newWords: 3,
      options: [
        ["a", "Они идут в магазин, потому что им нужны продукты для бабушки.", "Van a un café a comer, no a una tienda.", "They go to a café to eat, not to a shop."],
        ["b", "После почты три друга идут в кафе рядом и садятся за стол у окна.", "", ""],
        ["c", "Они садятся за стол в углу, где шумно и темно.", "La mesa está junto a la ventana; hace calor y silencio.", "The table is by the window; it is warm and quiet."],
        ["d", "Мария не знает кафе, и они долго ищут вход.", "María conoce un café cercano y entran directamente.", "Maria knows a nearby café and they go straight in."],
        ["e", "Дмитрий хочет есть, но Анна не голодна.", "Anna dice que tiene mucha hambre.", "Anna says she is very hungry."]
      ]
    },
    {
      answer: "c",
      newWords: 4,
      options: [
        ["a", "Официант приносит только воду, а меню остаётся на кухне.", "Trae el menú y toma nota de todo el pedido.", "He brings the menu and writes down the whole order."],
        ["b", "Анна заказывает рыбу, а Мария суп с овощами.", "Anna pide sopa y ensalada; María pide pescado.", "Anna orders soup and salad; Maria orders fish."],
        ["c", "Официант приносит меню, и каждый выбирает суп, мясо или рыбу со своим напитком.", "", ""],
        ["d", "Дмитрий просит чай с сахаром и большой салат.", "Dice que pidió el té sin azúcar.", "He says he ordered his tea without sugar."],
        ["e", "Все трое заказывают одно и то же блюдо.", "Cada uno elige un plato distinto.", "Each person chooses a different dish."]
      ]
    },
    {
      answer: "a",
      newWords: 3,
      options: [
        ["a", "Когда приносят еду, у Дмитрия оказывается суп вместо мяса, и Мария думает, что перепутали заказы.", "", ""],
        ["b", "Ошибка у Анны: ей принесли рыбу вместо супа.", "Anna sí recibe su sopa; el error es de Dmitry.", "Anna does get her soup; the mistake is Dmitry's."],
        ["c", "Официант сразу извинился и унёс тарелку.", "Primero mira el bloc y todos le piden explicaciones.", "First he checks his notebook and they all ask him."],
        ["d", "Все блюда принесли вовремя и в полном порядке.", "Hay un plato equivocado en la mesa de Dmitry.", "There is a wrong dish at Dmitry's table."],
        ["e", "Суп принесли соседнему столу, а мясо осталось на кухне.", "El texto dice que en la mesa de al lado también hay carne.", "The text says the neighbouring table has meat too."]
      ]
    },
    {
      answer: "d",
      newWords: 4,
      options: [
        ["a", "Дмитрий сам отнёс тарелку на соседний стол.", "Es el camarero quien se la lleva y la corrige.", "The waiter takes it away and fixes the order."],
        ["b", "Мария поменяла свою рыбу с мясом Дмитрия.", "Su pescado estaba bien y no lo cambió.", "Her fish was fine and she did not swap it."],
        ["c", "На кухне долго искали чай, и все ждали двадцать минут.", "Corrigen el error muy rápido.", "They fix the mistake very quickly."],
        ["d", "Официант извиняется, забирает неверную тарелку и приносит Дмитрию мясо с картошкой и чай.", "", ""],
        ["e", "Официант принёс только чай, а мясо забыл.", "Trae la carne, las patatas y el té.", "He brings the meat, potatoes and tea."]
      ]
    },
    {
      answer: "e",
      newWords: 3,
      options: [
        ["a", "Счёт принесли до десерта, и Мария заплатила наличными.", "Llega después del postre y paga Dmitry con tarjeta.", "It comes after dessert and Dmitry pays by card."],
        ["b", "В счёте есть только суп и вода.", "Aparecen todos los platos y el postre.", "All the dishes and the dessert are listed."],
        ["c", "Сумма двести рублей, и чаевых не было.", "Son mil doscientos rublos y Anna deja propina.", "It is one thousand two hundred roubles and Anna leaves a tip."],
        ["d", "Дмитрий платит за всех, но сердится на официанта.", "Anna deja propina porque corrigieron el error.", "Anna leaves a tip because they fixed the mistake."],
        ["e", "После десерта приносят счёт на тысячу двести рублей, Дмитрий платит картой, а Анна оставляет чаевые.", "", ""]
      ]
    },
    {
      answer: "b",
      newWords: 4,
      options: [
        ["a", "Они возвращаются в кафе, чтобы ещё раз поесть.", "Se despiden y se van a casa; solo planean volver otro día.", "They say goodbye and go home; they only plan to return another day."],
        ["b", "Друзья идут к остановке, Анна берёт меню домой, а Дмитрий обещает проверять заказ вслух.", "", ""],
        ["c", "Мария читает меню молча и уходит одна.", "Lee los nombres en voz alta con los amigos.", "She reads the dish names aloud with her friends."],
        ["d", "Анна оставляет меню на столе и сердится.", "Se lo lleva a casa para elegir un plato otro día.", "She takes it home to choose a dish another day."],
        ["e", "Дмитрий говорит, что ошибка была в счёте.", "Dice que la próxima vez repetirá el pedido en voz alta.", "He says next time he will read the order aloud."]
      ]
    }
  ],
  finals: [
    {
      ru: "Куда идут друзья после почты?",
      es: "¿Adónde van los amigos después de correos?",
      en: "Where do the friends go after the post office?",
      evidence: ["s01", "s02"],
      answer: "c",
      trap: "direccion",
      newWords: 2,
      options: [
        ["a", "Они идут в библиотеку, чтобы взять книги.", "Van a un café a comer.", "They go to a café to eat."],
        ["b", "Они возвращаются в университет на лекцию.", "Después de correos van a almorzar.", "After the post office they go for lunch."],
        ["c", "После почты Анна, Дмитрий и Мария отправляются обедать в кафе, которое знает Мария.", "", ""],
        ["d", "Они идут к бабушке, которая ждёт их дома.", "La abuela aparece solo en los planes del final.", "Grandmother only appears in the final plans."],
        ["e", "Они остаются на почте и ждут Марию.", "Ya salieron de la oficina y van a comer.", "They have left the office and are going to eat."]
      ]
    },
    {
      ru: "Где сидят друзья в кафе?",
      es: "¿Dónde se sientan los amigos en el café?",
      en: "Where do the friends sit in the café?",
      evidence: ["s05", "s06"],
      answer: "a",
      trap: "lugar",
      newWords: 3,
      options: [
        ["a", "Они садятся за стол у окна, на котором уже стоят меню и ваза с цветами.", "", ""],
        ["b", "Они садятся за стол в глубине зала, возле кухни.", "El texto dice que la mesa está junto a la ventana.", "The text says the table is by the window."],
        ["c", "Они стоят у входа и читают меню.", "Ya entraron y se sentaron.", "They went in and sat down."],
        ["d", "На столе лежат только чашки и тарелки.", "También hay un jarrón con flores y el menú.", "There is also a vase of flowers and the menu."],
        ["e", "Анна выбирает стол рядом с дверью.", "Es junto a la ventana.", "It is by the window."]
      ]
    },
    {
      ru: "Кто приносит меню?",
      es: "¿Quién trae el menú?",
      en: "Who brings the menu?",
      evidence: ["s09", "s10", "s11"],
      answer: "d",
      trap: "persona",
      newWords: 3,
      options: [
        ["a", "Меню приносит Мария, которая уже знает все цены.", "María pide el menú al camarero.", "Maria asks the waiter for the menu."],
        ["b", "Официант приносит меню только после десерта.", "Lo trae al principio, antes del pedido.", "He brings it at the start, before the order."],
        ["c", "Меню висит на стене, и его никто не берёт.", "Está sobre la mesa y el camarero lo sostiene.", "It is on the table and the waiter holds it."],
        ["d", "Молодой официант подходит к столу, улыбается и держит меню в руках перед друзьями.", "", ""],
        ["e", "Анна сама идёт к прилавку за меню.", "Es el camarero quien se lo da.", "The waiter gives it to her."]
      ]
    },
    {
      ru: "Что заказала Анна?",
      es: "¿Qué pidió Anna?",
      en: "What did Anna order?",
      evidence: ["s12"],
      answer: "b",
      trap: "palabra",
      newWords: 3,
      options: [
        ["a", "Анна заказала рыбу и минеральную воду.", "Eso es lo que pide María.", "That is what Maria orders."],
        ["b", "Анна выбрала суп и салат с овощами, а официант записал её заказ в блокнот.", "", ""],
        ["c", "Она просит только чай без сахара.", "El té sin azúcar lo pide Dmitry.", "Dmitry asks for tea without sugar."],
        ["d", "Анна не делает заказ и ждёт подругу.", "El texto dice claramente qué elige.", "The text states clearly what she chooses."],
        ["e", "Она заказывает мясо с картошкой.", "El plato de carne es de Dmitry.", "The meat dish is Dmitry's."]
      ]
    },
    {
      ru: "В чём заключается ошибка официанта?",
      es: "¿En qué consistió el error del camarero?",
      en: "What was the waiter's mistake?",
      evidence: ["s19", "s21", "s22"],
      answer: "e",
      trap: "palabra",
      newWords: 3,
      options: [
        ["a", "Он принёс Анне рыбу вместо салата.", "Anna recibió su sopa correctamente.", "Anna received her soup correctly."],
        ["b", "Ошибка была в счёте: сумма меньше нужной.", "El error está en el plato, no en la cuenta.", "The mistake is the dish, not the bill."],
        ["c", "Он забыл принести меню и воду.", "El menú y el pedido se tomaron al principio.", "The menu and the order were taken at the start."],
        ["d", "Дмитрию принесли чай с сахаром, хотя он просил без.", "Lo que está mal es el plato: sopa en vez de carne.", "What is wrong is the dish: soup instead of meat."],
        ["e", "Официант принёс Дмитрию суп вместо мяса, потому что перепутал заказы за соседними столами.", "", ""]
      ]
    },
    {
      ru: "Как официант исправил ошибку?",
      es: "¿Cómo corrigió el error el camarero?",
      en: "How did the waiter fix the mistake?",
      evidence: ["s25", "s27", "s30"],
      answer: "c",
      trap: "persona",
      newWords: 3,
      options: [
        ["a", "Он попросил Дмитрия самому отнести тарелку.", "El camarero se disculpa y retira el plato.", "The waiter apologises and takes the dish away."],
        ["b", "Мария отдала свою рыбу Дмитрию.", "Su pescado estaba bien y se lo quedó.", "Her fish was fine and she kept it."],
        ["c", "Официант извинился перед Дмитрием, унёс суп и принёс мясо с картошкой и чай.", "", ""],
        ["d", "Официант принёс новый счёт вместо еды.", "Trae la comida correcta.", "He brings the correct food."],
        ["e", "Он ничего не сделал и сразу ушёл на кухню.", "Corrige el pedido enseguida.", "He corrects the order right away."]
      ]
    },
    {
      ru: "Что ела Мария?",
      es: "¿Qué comió María?",
      en: "What did Maria eat?",
      evidence: ["s14", "s28"],
      answer: "a",
      trap: "palabra",
      newWords: 3,
      options: [
        ["a", "Мария заказала рыбу с минеральной водой, и её блюдо было горячим и правильным.", "", ""],
        ["b", "Мария ела суп с овощами, как Анна.", "Anna pidió sopa; María pidió pescado.", "Anna ordered soup; Maria ordered fish."],
        ["c", "Она пила чай без сахара.", "El té sin azúcar es de Dmitry; ella bebe agua mineral.", "Dmitry's tea is without sugar; she drinks mineral water."],
        ["d", "Марии принесли мясо по ошибке.", "Su pescado estaba en orden.", "Her fish was fine."],
        ["e", "Она ничего не ела, только пила воду.", "El texto dice que su pescado estaba caliente.", "The text says her fish was hot."]
      ]
    },
    {
      ru: "Сколько стоил обед?",
      es: "¿Cuánto costó la comida?",
      en: "How much was the meal?",
      evidence: ["s36", "s37", "s38"],
      answer: "d",
      trap: "numero",
      newWords: 3,
      options: [
        ["a", "Двести рублей за суп и воду.", "El total son mil doscientos rublos.", "The total is one thousand two hundred roubles."],
        ["b", "Тысяча двести рублей, но платила Мария наличными.", "Dmitry pagó con tarjeta.", "Dmitry paid by card."],
        ["c", "Счёт включал только десерт и чай.", "Incluye todos los platos: sopa, ensalada, carne, pescado y agua.", "It includes all dishes: soup, salad, meat, fish and water."],
        ["d", "В счёте было тысяча двести рублей за все блюда, и Дмитрий заплатил эту сумму картой.", "", ""],
        ["e", "Дмитрий заплатил, но сумма оказалась вдвое меньше.", "La cifra exacta es mil doscientos rublos.", "The exact figure is one thousand two hundred roubles."]
      ]
    },
    {
      ru: "Почему Анна оставила чаевые?",
      es: "¿Por qué dejó Anna propina?",
      en: "Why did Anna leave a tip?",
      evidence: ["s39"],
      answer: "b",
      trap: "persona",
      newWords: 3,
      options: [
        ["a", "Потому что счёт был слишком маленьким.", "La razón es la rápida corrección del error.", "The reason is the quick fix of the mistake."],
        ["b", "Анна оставила чаевые, потому что официант вежливо и быстро исправил ошибку в заказе.", "", ""],
        ["c", "Потому что Мария попросила её заплатить за всех.", "Fue una decisión de Anna por el servicio.", "It was Anna's decision because of the service."],
        ["d", "Потому что официант принёс десерт бесплатно.", "El postre estaba en la cuenta.", "The dessert was on the bill."],
        ["e", "Потому что они хотели уйти быстрее.", "El texto habla de agradecer la corrección.", "The text is about thanking him for the correction."]
      ]
    },
    {
      ru: "Что Анна берёт домой?",
      es: "¿Qué se lleva Anna a casa?",
      en: "What does Anna take home?",
      evidence: ["s43"],
      answer: "e",
      trap: "palabra",
      newWords: 3,
      options: [
        ["a", "Она берёт чек, чтобы показать его бабушке.", "María guarda el recibo en su bolso.", "Maria puts the receipt in her bag."],
        ["b", "Анна берёт тарелку с салатом домой.", "Se lleva el menú, no la comida.", "She takes the menu, not the food."],
        ["c", "Она оставляет меню в кафе и уходит пустой.", "Lo toma para elegir otro día.", "She takes it to choose another day."],
        ["d", "Анна берёт блокнот официанта с заказом.", "El bloc del pedido se queda en el café.", "The order pad stays in the café."],
        ["e", "Анна берёт меню домой, чтобы в следующий раз спокойно выбрать новое блюдо заранее.", "", ""]
      ]
    },
    {
      ru: "Что обещает Дмитрий в следующий раз?",
      es: "¿Qué promete Dmitry la próxima vez?",
      en: "What does Dmitry promise next time?",
      evidence: ["s44"],
      answer: "c",
      trap: "persona",
      newWords: 3,
      options: [
        ["a", "Он обещает больше не ходить в это кафе.", "Al contrario, planean volver.", "On the contrary, they plan to return."],
        ["b", "Дмитрий обещает готовить еду дома для Марии.", "Habla de repetir el pedido en voz alta.", "He talks about reading the order aloud."],
        ["c", "Дмитрий обещает в следующий раз проверять заказ вслух, чтобы снова не повторить ошибку.", "", ""],
        ["d", "Он обещает всегда платить за всех друзей.", "Ya pagó esta vez, pero la promesa es sobre el pedido.", "He paid this time, but the promise is about the order."],
        ["e", "Он обещает заказать только суп.", "No cambia el plato, cambia la forma de confirmarlo.", "He does not change the dish, just how he confirms it."]
      ]
    },
    {
      ru: "Что будет завтра у друзей?",
      es: "¿Qué harán los amigos mañana?",
      en: "What will the friends do tomorrow?",
      evidence: ["s42", "s48"],
      answer: "a",
      trap: "tiempo",
      newWords: 3,
      options: [
        ["a", "Завтра друзья обедают у бабушки, а сегодня они уже побывали в кафе после почты.", "", ""],
        ["b", "Завтра они снова идут на почту отправлять письма.", "Mañana comerán en casa de la abuela.", "Tomorrow they will eat at grandmother's."],
        ["c", "Сегодня они обедают у бабушки, а завтра в кафе.", "Al revés: hoy fue el café y mañana la abuela.", "The other way round: today the café, tomorrow grandmother."],
        ["d", "Завтра Мария уезжает в другой город.", "El texto dice que volverán al café otro día.", "The text says they will return to the café another day."],
        ["e", "Они не знают, где будут обедать завтра.", "El narrador dice que mañana comerán con la abuela.", "The narrator says tomorrow they will eat with grandmother."]
      ]
    }
  ]
});
