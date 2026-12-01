// A1 · В магазине: compras para la abuela, ampliado desde la unidad de
// Спутник como historia continua. Plantilla de referencia para el resto.

import { buildV3Context } from "../escucha-v3-builder";

export const A1_MAGAZIN = buildV3Context({
  id: "a1-magazin",
  level: "A1",
  labelRu: "В магазине",
  title: ["En la tienda", "At the shop"],
  description: [
    "Anna y Dmitry compran productos para la abuela; entre la lista, la cola y una llamada de María, la compra se convierte en una sorpresa.",
    "Anna and Dmitry shop for their grandmother; between the list, the queue and a call from Maria, the shopping turns into a surprise."
  ],
  requires: ["a1-tertrad"],
  sourceLabel: "PDF de Sputnik",
  sourceReference: "Unidad «В магазине» y compras, ampliadas como relato original",
  story: [
    ["s01", "narrator", "Утро. Анна и Дмитрий идут в магазин рядом с домом."],
    ["s02", "anna", "Мне нужно купить хлеб, молоко и яблоки."],
    ["s03", "narrator", "В руках у Анны небольшой список."],
    ["s04", "dmitry", "Давай купим ещё чай для бабушки."],
    ["s05", "narrator", "Магазин открыт, дверь справа от входа."],
    ["s06", "anna", "Где молоко? Я не вижу его на полке."],
    ["s07", "narrator", "Дмитрий показывает на холодный прилавок в конце зала."],
    ["s08", "narrator", "Анна берёт пакет и идёт к прилавку."],

    ["s09", "narrator", "Сначала они берут две булки хлеба."],
    ["s10", "anna", "Хлеб свежий, он пахнет как в деревне."],
    ["s11", "dmitry", "Я возьму молоко и йогурт."],
    ["s12", "narrator", "Анна кладёт в пакет три яблока и банан."],
    ["s13", "anna", "Сколько стоит это молоко?"],
    ["s14", "narrator", "На ценнике написано семьдесят рублей."],
    ["s15", "dmitry", "Хорошо, у меня есть карта."],
    ["s16", "narrator", "Они идут к кассе, пакет уже почти полный."],

    ["s17", "narrator", "У кассы стоит старушка с большой сумкой."],
    ["s18", "anna", "Мы подождём, она платит медленно."],
    ["s19", "narrator", "Дмитрий смотрит на часы: одиннадцать тридцать."],
    ["s20", "dmitry", "После магазина мы идём в библиотеку."],
    ["s21", "narrator", "Анна кивает и поправляет шарф."],
    ["s22", "narrator", "Кассир вызывает следующего покупателя."],
    ["s23", "anna", "Здравствуйте, мы готовы."],
    ["s24", "narrator", "Старушка улыбается и отходит в сторону."],

    ["s25", "narrator", "Кассир быстро считает хлеб, молоко и фрукты."],
    ["s26", "narrator", "На кассе получается четыреста двадцать рублей."],
    ["s27", "anna", "Извините, я забыла чай в списке."],
    ["s28", "dmitry", "Я вернусь, это рядом."],
    ["s29", "narrator", "Дмитрий бежит к полке и возвращается с чаем."],
    ["s30", "narrator", "Анна платит картой и берёт чек."],
    ["s31", "anna", "Спасибо, до свидания."],
    ["s32", "narrator", "Они выходят на улицу с двумя пакетами."],

    ["s33", "narrator", "На улице Анна звонит Марии."],
    ["s34", "anna", "Мария, мы купили чай для бабушки."],
    ["s35", "maria", "Спасибо! Я сегодня не смогла прийти."],
    ["s36", "narrator", "Мария просит купить ещё торт."],
    ["s37", "dmitry", "Торт будет сюрпризом."],
    ["s38", "narrator", "Они возвращаются в магазин и ищут торт."],
    ["s39", "anna", "Вот торт с ягодами, он не очень дорогой."],
    ["s40", "maria", "Возьмите его, пожалуйста."],

    ["s41", "narrator", "Дмитрий платит за торт и прячет его в пакет."],
    ["s42", "anna", "Теперь у нас всё, что было в списке."],
    ["s43", "narrator", "Они садятся на автобус у входа в магазин."],
    ["s44", "dmitry", "Через десять минут мы у бабушки."],
    ["s45", "narrator", "Анна смотрит в окно и улыбается."],
    ["s46", "anna", "Сегодня был хороший день."],
    ["s47", "narrator", "Автобус приезжает вовремя, и они выходят на своей остановке."],
    ["s48", "narrator", "У бабушки их ждут чай, торт и тёплый ужин."]
  ],
  parts: [
    ["Parte 1 · La lista", "Part 1 · The list"],
    ["Parte 2 · Los productos", "Part 2 · The groceries"],
    ["Parte 3 · La cola", "Part 3 · The queue"],
    ["Parte 4 · El pago", "Part 4 · Paying"],
    ["Parte 5 · La llamada de María", "Part 5 · Maria's call"],
    ["Parte 6 · El autobús", "Part 6 · The bus"]
  ],
  partExercises: [
    {
      answer: "b",
      newWords: 3,
      options: [
        ["a", "Анна уже купила хлеб и идёт домой.", "Ya lo compró; todavía están entrando en la tienda.", "She already bought it; they are still going into the shop."],
        ["b", "Анна с Дмитрием идут за покупками: продукты и чай для бабушки.", "", ""],
        ["c", "Дмитрий ищет аптеку рядом с музеем.", "No buscan una farmacia, sino una tienda cercana.", "They are not looking for a pharmacy but for a nearby shop."],
        ["d", "В магазине сегодня закрыт вход.", "El texto dice que la tienda está abierta.", "The text says the shop is open."],
        ["e", "Анна оставила список дома.", "Lleva la lista en las manos.", "She is holding the list in her hands."]
      ]
    },
    {
      answer: "a",
      newWords: 4,
      options: [
        ["a", "В пакет кладут хлеб, молоко, яблоки, банан и йогурт.", "", ""],
        ["b", "Анна купила только яблоки и банан.", "También tomaron pan, leche y yogur.", "They also took bread, milk and yoghurt."],
        ["c", "Молоко стоит семьдесят копеек.", "El precio son setenta rublos, no kopeks.", "The price is seventy roubles, not kopeks."],
        ["d", "Дмитрий оставил карту дома.", "Dice que lleva la tarjeta encima.", "He says he has his card with him."],
        ["e", "Пакет остался пустым.", "El texto dice que ya está casi lleno.", "The text says it is almost full."]
      ]
    },
    {
      answer: "d",
      newWords: 3,
      options: [
        ["a", "Они сразу идут к кассе.", "Hay una señora delante y deben esperar.", "An old lady is ahead and they have to wait."],
        ["b", "Дмитрий опаздывает в библиотеку.", "Solo miran el reloj; no dicen que lleguen tarde.", "They only look at the clock; no lateness is mentioned."],
        ["c", "Старушка уже ушла.", "Todavía está pagando cuando llegan.", "She is still paying when they arrive."],
        ["d", "Покупатели ждут, пока старушка закончит платить за покупки.", "", ""],
        ["e", "Кассир закрыл кассу.", "El cajero llama al siguiente cliente.", "The cashier calls the next customer."]
      ]
    },
    {
      answer: "c",
      newWords: 4,
      options: [
        ["a", "Анна платит наличными.", "Paga con tarjeta.", "She pays by card."],
        ["b", "Дмитрий забыл чай дома.", "Lo dejó en la estantería y volvió por él.", "He left it on the shelf and went back for it."],
        ["c", "Она платит картой и берёт чек, он приносит чай.", "", ""],
        ["d", "Чек остался у кассира.", "Anna coge el recibo.", "Anna takes the receipt."],
        ["e", "Они выходят с одним пакетом.", "Salen con dos bolsas.", "They leave with two bags."]
      ]
    },
    {
      answer: "e",
      newWords: 3,
      options: [
        ["a", "Мария стоит рядом с ними.", "Les llama por teléfono desde otro lugar.", "She is calling them by phone from elsewhere."],
        ["b", "Они уже купили торт.", "Todavía tienen que volver a la tienda.", "They still have to go back to the shop."],
        ["c", "Бабушка просит чай.", "Es María quien pide el pastel.", "It is Maria who asks for the cake."],
        ["d", "Торт очень дорогой.", "El texto dice que no es muy caro.", "The text says it is not very expensive."],
        ["e", "Мария не смогла прийти и просит купить торт.", "", ""]
      ]
    },
    {
      answer: "b",
      newWords: 4,
      options: [
        ["a", "Они идут пешком к бабушке.", "Suben al autobús.", "They get on a bus."],
        ["b", "Они едут на автобусе к бабушке, где их ждёт ужин.", "", ""],
        ["c", "Автобус опаздывает.", "El texto dice que llega a tiempo.", "The text says it arrives on time."],
        ["d", "Анна сердится весь день.", "Sonríe y dice que el día fue bueno.", "She smiles and says the day was good."],
        ["e", "Они оставляют торт в автобусе.", "Lo esconden en la bolsa y lo llevan.", "They hide it in the bag and take it along."]
      ]
    }
  ],
  finals: [
    {
      ru: "Где находится магазин?",
      es: "¿Dónde está la tienda?",
      en: "Where is the shop?",
      evidence: ["s01"],
      answer: "b",
      trap: "lugar",
      newWords: 2,
      options: [
        ["a", "Магазин стоит у музея.", "El museo aparece en otra historia; aquí es cerca de casa.", "The museum belongs to another story; here it is near home."],
        ["b", "Магазин находится недалеко от дома, где живёт Анна.", "", ""],
        ["c", "Магазин открыт только вечером.", "Se dice que es por la mañana y está abierto.", "It is morning and the shop is open."],
        ["d", "Он стоит за остановкой.", "La parada aparece después, al salir.", "The stop is mentioned later, on leaving."],
        ["e", "Анна не знает, где магазин.", "Va con Dmitry directamente a la tienda.", "She goes straight to the shop with Dmitry."]
      ]
    },
    {
      ru: "Что Анна держит в руках?",
      es: "¿Qué sostiene Anna en las manos?",
      en: "What is Anna holding in her hands?",
      evidence: ["s03"],
      answer: "d",
      trap: "persona",
      newWords: 2,
      options: [
        ["a", "Она держит сумку Дмитрия.", "Quien lleva la bolsa es la señora de la cola.", "The bag belongs to the woman in the queue."],
        ["b", "В руках у неё торт.", "El pastel aparece más tarde.", "The cake appears later on."],
        ["c", "Она держит телефон.", "Más tarde llama a María, pero aquí lleva una lista.", "She calls Maria later, but here she holds a list."],
        ["d", "Анна держит в руках небольшой список нужных продуктов.", "", ""],
        ["e", "Ничего, руки свободны.", "El texto dice lo contrario.", "The text says the opposite."]
      ]
    },
    {
      ru: "Кто предлагает купить чай?",
      es: "¿Quién propone comprar té?",
      en: "Who suggests buying tea?",
      evidence: ["s04"],
      answer: "a",
      trap: "persona",
      newWords: 2,
      options: [
        ["a", "Дмитрий предлагает купить чай, потому что он нужен бабушке.", "", ""],
        ["b", "Анна просит чай у кассира.", "La idea es de Dmitry, antes de la cola.", "The idea is Dmitry's, before the queue."],
        ["c", "Мария звонит и просит чай.", "María pide el pastel más tarde.", "Maria asks for the cake later."],
        ["d", "Бабушка пишет список.", "La lista la lleva Anna.", "It is Anna who carries the list."],
        ["e", "Чай уже стоит в пакете.", "Todavía no lo han comprado.", "They have not bought it yet."]
      ]
    },
    {
      ru: "Сколько стоит молоко?",
      es: "¿Cuánto cuesta la leche?",
      en: "How much does the milk cost?",
      evidence: ["s13", "s14"],
      answer: "e",
      trap: "numero",
      newWords: 3,
      options: [
        ["a", "Пятьдесят рублей.", "El cartel dice setenta.", "The label says seventy."],
        ["b", "Семь рублей.", "Faltan las decenas.", "The tens are missing."],
        ["c", "Сто семьдесят рублей.", "Es setenta, no ciento setenta.", "It is seventy, not one hundred and seventy."],
        ["d", "Цена написана на пакете.", "Está escrita en la etiqueta.", "It is written on the price tag."],
        ["e", "На ценнике указано, что молоко стоит семьдесят рублей.", "", ""]
      ]
    },
    {
      ru: "Что делает старушка у кассы?",
      es: "¿Qué hace la anciana en la caja?",
      en: "What is the old woman doing at the checkout?",
      evidence: ["s17", "s18", "s24"],
      answer: "c",
      trap: "persona",
      newWords: 3,
      options: [
        ["a", "Она выбирает яблоки.", "Ya está en la caja, pagando.", "She is already at the checkout, paying."],
        ["b", "Она разговаривает с кассиром долго.", "Solo se dice que paga despacio.", "Only a slow payment is mentioned."],
        ["c", "Она платит медленно и затем отходит в сторону.", "", ""],
        ["d", "Она берёт пакет Анны.", "Nadie coge la bolsa de Anna.", "Nobody takes Anna's bag."],
        ["e", "Она ждёт автобус.", "El autobús aparece al final.", "The bus appears at the end."]
      ]
    },
    {
      ru: "Во сколько Дмитрий смотрит часы?",
      es: "¿A qué hora mira Dmitry el reloj?",
      en: "What time does Dmitry look at his watch?",
      evidence: ["s19"],
      answer: "b",
      trap: "tiempo",
      newWords: 2,
      options: [
        ["a", "В три часа.", "Las tres son de otra historia.", "Three o'clock belongs to another story."],
        ["b", "В одиннадцать тридцать Дмитрий смотрит на свои часы.", "", ""],
        ["c", "В десять утра.", "El texto dice once y media.", "The text says half past eleven."],
        ["d", "Через десять минут.", "Ese es el viaje en autobús.", "That refers to the bus ride."],
        ["e", "Он не смотрит часы.", "El texto dice que sí los mira.", "The text says he does."]
      ]
    },
    {
      ru: "Что Анна забыла в списке?",
      es: "¿Qué olvidó Anna en la lista?",
      en: "What did Anna leave out of the list?",
      evidence: ["s27", "s28", "s29"],
      answer: "d",
      trap: "negacion",
      newWords: 3,
      options: [
        ["a", "Хлеб.", "El pan ya está en la caja.", "The bread is already at the checkout."],
        ["b", "Молоко.", "Está en el carrito y en la cuenta.", "It is in the basket and on the bill."],
        ["c", "Чек.", "El recibo lo coge al pagar.", "She takes the receipt when paying."],
        ["d", "Чай не записали, и Дмитрий возвращается за ним.", "", ""],
        ["e", "Торт.", "El pastel aparece después de la llamada.", "The cake comes up after the phone call."]
      ]
    },
    {
      ru: "Сколько пакетов они берут после кассы?",
      es: "¿Cuántas bolsas llevan al salir de la caja?",
      en: "How many bags do they carry after paying?",
      evidence: ["s32"],
      answer: "a",
      trap: "numero",
      newWords: 2,
      options: [
        ["a", "После кассы у них две сумки с покупками.", "", ""],
        ["b", "Один пакет.", "El texto dice dos.", "The text says two."],
        ["c", "Три пакета.", "Uno es para el pan y otro para el resto.", "One is for the bread and one for the rest."],
        ["d", "Ни одного пакета.", "Salen con las manos llenas de bolsas.", "They leave carrying bags."],
        ["e", "Четыре пакета.", "No hay cuatro bolsas en el relato.", "There are no four bags in the story."]
      ]
    },
    {
      ru: "Почему Мария не пришла в магазин?",
      es: "¿Por qué no vino María a la tienda?",
      en: "Why didn't Maria come to the shop?",
      evidence: ["s35"],
      answer: "e",
      trap: "persona",
      newWords: 3,
      options: [
        ["a", "Она пациентка поликлиники.", "Ese es otro contexto del curso.", "That belongs to another unit."],
        ["b", "Она забыла чай дома.", "Es Anna quien olvida el té.", "It is Anna who forgets the tea."],
        ["c", "Она не знает магазин.", "Sabe perfectamente dónde está.", "She knows perfectly well where it is."],
        ["d", "Она ждёт автобус.", "El autobús aparece al final con Anna y Dmitry.", "The bus appears at the end with Anna and Dmitry."],
        ["e", "У Марии были дела, поэтому она не пришла.", "", ""]
      ]
    },
    {
      ru: "Что просит купить Мария?",
      es: "¿Qué pide María que compren?",
      en: "What does Maria ask them to buy?",
      evidence: ["s36", "s40"],
      answer: "c",
      trap: "persona",
      newWords: 2,
      options: [
        ["a", "Ещё молоко.", "Ya lo han comprado antes de la llamada.", "They bought it before the call."],
        ["b", "Хлеб и яблоки.", "Están en la primera bolsa.", "They are in the first bag."],
        ["c", "Она просит взять торт как сюрприз для бабушки.", "", ""],
        ["d", "Чай для бабушки.", "El té ya estaba en la lista.", "The tea was already on the list."],
        ["e", "Ничего, она только благодарит.", "Pide expresamente un pastel.", "She explicitly asks for a cake."]
      ]
    },
    {
      ru: "Какой торт они берут?",
      es: "¿Qué pastel eligen?",
      en: "Which cake do they choose?",
      evidence: ["s39", "s41"],
      answer: "b",
      trap: "palabra",
      newWords: 3,
      options: [
        ["a", "Очень дорогой торт.", "Anna dice que no es caro.", "Anna says it is not expensive."],
        ["b", "Анна выбирает торт с ягодами, который стоит недорого.", "", ""],
        ["c", "Торт без ягод.", "El texto menciona las bayas.", "The text mentions berries."],
        ["d", "Торт, который уже лежал дома.", "Lo compran en la tienda.", "They buy it in the shop."],
        ["e", "Торт для Марии.", "Es para la abuela, como sorpresa.", "It is for grandmother, as a surprise."]
      ]
    },
    {
      ru: "Кто ждёт их дома?",
      es: "¿Quién los espera en casa?",
      en: "Who is waiting for them at home?",
      evidence: ["s44", "s48"],
      answer: "d",
      trap: "persona",
      newWords: 3,
      options: [
        ["a", "Мария одна.", "María no pudo ir y llama por teléfono.", "Maria could not come and calls by phone."],
        ["b", "Кассир из магазина.", "Se quedó en la tienda.", "He stayed at the shop."],
        ["c", "Старушка из очереди.", "Se fue a un lado después de pagar.", "She stepped aside after paying."],
        ["d", "Их ждёт бабушка: чай, торт и тёплый ужин.", "", ""],
        ["e", "Никто, дома пусто.", "El texto dice que los esperan.", "The text says someone is waiting."]
      ]
    }
  ]
});
