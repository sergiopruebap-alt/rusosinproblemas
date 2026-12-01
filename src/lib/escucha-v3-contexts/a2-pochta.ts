// A2 · В почте: carta a la abuela y paquete para el hermano, con formularios,
// pesaje, plazos y una dirección escrita por error. Inspirado en Спутник y
// Дорога в Россию, reescrito como relato original.

import { buildV3Context } from "../escucha-v3-builder";

export const A2_POCHTA = buildV3Context({
  id: "a2-pochta",
  level: "A2",
  labelRu: "В почте",
  title: ["En la oficina de correos", "At the post office"],
  description: [
    "Anna envía una carta a su abuela y Dmitry un paquete a su hermano; entre formularios, pesajes y plazos, descubren una dirección equivocada que deben corregir.",
    "Anna sends a letter to her grandmother and Dmitry a parcel to his brother; between forms, weighing and delivery times, they find a wrong address and have to fix it."
  ],
  requires: ["a2-universidad"],
  sourceLabel: "Sputnik y Doroga v Rossiyu",
  sourceReference: "Unidades «На почте» de Спутник y «Письмо» de Дорога в Россию, ampliadas como relato original",
  story: [
    ["s01", "narrator", "Утром Анна получает письмо от бабушки."],
    ["s02", "anna", "Бабушка пишет, что ждёт ответ до конца месяца."],
    ["s03", "narrator", "Дмитрий тоже хочет отправить посылку брату."],
    ["s04", "dmitry", "В ней будут книги, тетрадь и старый фотоаппарат."],
    ["s05", "narrator", "Друзья идут на почту, которая открыта с восьми утра."],
    ["s06", "anna", "Я возьму конверт и бланк для письма."],
    ["s07", "dmitry", "Я заполню другой бланк для посылки."],
    ["s08", "narrator", "В зале почты висят часы и список цен."],

    ["s09", "narrator", "За прилавком стоит женщина в синей форме."],
    ["s10", "anna", "Здравствуйте, я хочу отправить письмо в Москву."],
    ["s11", "narrator", "Сотрудница даёт Анне чистый бланк и ручку."],
    ["s12", "anna", "Я пишу имя, улицу, дом и индекс."],
    ["s13", "dmitry", "А здесь надо указать вес и стоимость?"],
    ["s14", "narrator", "Женщина кивает и показывает пустую графу."],
    ["s15", "anna", "Я не знаю индекс бабушки, посмотрю в старом письме."],
    ["s16", "narrator", "Анна находит номер на конверте и вписывает его."],

    ["s17", "narrator", "Сотрудница кладёт письмо на весы."],
    ["s18", "narrator", "Весы показывают пятьдесят граммов."],
    ["s19", "anna", "Сколько стоит отправка такого письма?"],
    ["s20", "narrator", "Женщина называет восемьдесят рублей."],
    ["s21", "dmitry", "А моя посылка весит два килограмма."],
    ["s22", "narrator", "Для посылки нужна коробка и второй бланк."],
    ["s23", "dmitry", "Я кладу книги в коробку и закрываю её."],
    ["s24", "narrator", "Сотрудница взвешивает коробку и пишет число в бланке."],

    ["s25", "narrator", "Вдруг Анна смотрит на адрес и хмурится."],
    ["s26", "anna", "Я написала не ту улицу: здесь Лесная, а нужно Садовая."],
    ["s27", "dmitry", "Проверь ещё индекс, он может быть другим."],
    ["s28", "narrator", "Анна читает старый конверт ещё раз."],
    ["s29", "anna", "Точно, индекс тоже не тот."],
    ["s30", "narrator", "Она просит новый бланк и зачёркивает ошибку."],
    ["s31", "dmitry", "Я помогу переписать адрес аккуратно."],
    ["s32", "narrator", "Друзья исправляют обе строки и показывают бланк сотруднице."],

    ["s33", "narrator", "Женщина спрашивает, когда они хотят получить письмо."],
    ["s34", "anna", "Обычное письмо идёт пять дней?"],
    ["s35", "narrator", "Сотрудница объясняет, что посылка будет идти десять дней."],
    ["s36", "dmitry", "Можно отправить быстрее, если это срочно?"],
    ["s37", "narrator", "Да, но срочная отправка стоит дороже."],
    ["s38", "anna", "Мы выберем обычную, бабушка не спешит."],
    ["s39", "narrator", "Анна платит за письмо, Дмитрий за посылку."],
    ["s40", "narrator", "Кассир выдаёт им два чека и квитанции."],

    ["s41", "narrator", "На квитанциях написаны длинные номера."],
    ["s42", "dmitry", "По этому номеру брат сможет следить за посылкой."],
    ["s43", "anna", "А я пришлю бабушке номер письма в сообщении."],
    ["s44", "narrator", "Мария звонит Анне и спрашивает, где они."],
    ["s45", "maria", "Я как раз рядом с почтой, подождите меня!"],
    ["s46", "narrator", "Друзья ждут Марию у входа и показывают ей квитанции."],
    ["s47", "anna", "Теперь письмо точно придёт по нужному адресу."],
    ["s48", "narrator", "Они выходят с пустыми руками, но с важными бумагами."]
  ],
  parts: [
    ["Parte 1 · La carta y el paquete", "Part 1 · The letter and the parcel"],
    ["Parte 2 · Los formularios", "Part 2 · The forms"],
    ["Parte 3 · El pesaje", "Part 3 · Weighing"],
    ["Parte 4 · El error de dirección", "Part 4 · The address mistake"],
    ["Parte 5 · Los plazos", "Part 5 · Delivery times"],
    ["Parte 6 · Los resguardos", "Part 6 · The receipts"]
  ],
  partExercises: [
    {
      answer: "b",
      newWords: 3,
      options: [
        ["a", "Анна получила посылку от бабушки и решила вернуть её обратно.", "Recibió una carta y quiere contestarla.", "She received a letter and wants to answer it."],
        ["b", "Анна хочет ответить бабушке, а Дмитрий готовит посылку брату, поэтому они идут на почту.", "", ""],
        ["c", "Дмитрий отправляет письмо брату, а Анна покупает конверт для себя.", "Al revés: Anna escribe la carta y Dmitry prepara un paquete.", "The other way round: Anna writes the letter and Dmitry prepares a parcel."],
        ["d", "Почта закрыта, и друзья возвращаются домой.", "Está abierta desde las ocho de la mañana.", "It is open from eight in the morning."],
        ["e", "Они идут на почту после обеда, когда заканчиваются занятия.", "Es por la mañana, antes de otras actividades.", "It is morning, before other activities."]
      ]
    },
    {
      answer: "c",
      newWords: 4,
      options: [
        ["a", "Анна просит у сотрудницы новый конверт и не пишет адрес.", "Escribe el nombre, la calle, el número y el código postal.", "She writes the name, street, house number and postcode."],
        ["b", "Дмитрий заполняет бланк Анны, потому что она забыла ручку.", "La empleada le da una pluma a Anna y ella escribe.", "The clerk gives Anna a pen and she writes."],
        ["c", "Анна заполняет бланк с именем, улицей, домом и индексом, который нашла в старом письме.", "", ""],
        ["d", "Индекс написан на часах над прилавком.", "Lo encuentra en el sobre de la carta anterior.", "She finds it on the envelope of the old letter."],
        ["e", "В бланке надо указать только имя получателя.", "También se piden calle, casa e índice.", "Street, house number and postcode are required too."]
      ]
    },
    {
      answer: "a",
      newWords: 3,
      options: [
        ["a", "Письмо весит пятьдесят граммов и стоит восемьдесят рублей, а посылка весит два килограмма.", "", ""],
        ["b", "Письмо весит два килограмма, и за него берут пятьдесят рублей.", "La carta pesa 50 gramos y cuesta 80 rublos.", "The letter weighs 50 grams and costs 80 roubles."],
        ["c", "Посылка весит восемьдесят граммов и стоит недорого.", "El paquete pesa dos kilos.", "The parcel weighs two kilos."],
        ["d", "Анна кладёт книги в конверт и заклеивает его.", "Dmitry mete los libros en una caja para el paquete.", "Dmitry puts the books in a box for the parcel."],
        ["e", "Весы показывают стоимость, а не вес.", "Los pesos indican gramos; el precio lo dice la empleada.", "The scales show grams; the clerk states the price."]
      ]
    },
    {
      answer: "d",
      newWords: 4,
      options: [
        ["a", "Ошибка в имени получателя, и Анна меняет только имя.", "Los errores están en la calle y en el código postal.", "The mistakes are in the street and the postcode."],
        ["b", "Дмитрий написал не ту улицу, а Анна всё исправила.", "Quien se equivocó fue Anna; Dmitry la ayudó.", "Anna made the mistake; Dmitry helped her."],
        ["c", "Анна не нашла ошибку и отправила бланк как есть.", "Se da cuenta y pide un formulario nuevo.", "She notices it and asks for a new form."],
        ["d", "Анна ошиблась в улице и в индексе, поэтому вместе с Дмитрием переписывает адрес заново.", "", ""],
        ["e", "Они зачёркивают стоимость и пишут новый вес.", "Corrigen la calle y el índice, no el peso.", "They correct the street and postcode, not the weight."]
      ]
    },
    {
      answer: "e",
      newWords: 3,
      options: [
        ["a", "Письмо идёт десять дней, а посылка пять.", "Al revés: carta cinco días, paquete diez.", "The other way round: letter five days, parcel ten."],
        ["b", "Срочная отправка дешевле, поэтому они выбирают её.", "Es más cara; eligen el envío normal.", "It is more expensive; they choose standard delivery."],
        ["c", "Бабушка спешит, и Анна платит за быструю почту.", "Anna dice que la abuela no tiene prisa.", "Anna says her grandmother is in no hurry."],
        ["d", "Кассир выдаёт только один чек на две отправки.", "Da dos resguardos y dos recibos.", "He gives two receipts and two slips."],
        ["e", "Обычное письмо будет идти пять дней, посылка десять, а срочная отправка стоит дороже.", "", ""]
      ]
    },
    {
      answer: "b",
      newWords: 4,
      options: [
        ["a", "Номера нужны только для писем, но не для посылок.", "El hermano podrá seguir el paquete con su número.", "The brother can track the parcel with its number."],
        ["b", "В квитанциях есть номера для слежения, и друзья ждут Марию у входа на почту.", "", ""],
        ["c", "Мария уже внутри и помогает заполнять бланки.", "Les llama por teléfono y ellos la esperan afuera.", "She phone-calls them and they wait outside for her."],
        ["d", "Друзья уходят сразу, не дождавшись Марии.", "Se quedan en la entrada hasta que llega.", "They stay at the entrance until she arrives."],
        ["e", "Анна боится, что письмо потеряется, и жалуется сотруднице.", "Al contrario, dice que llegará a la dirección correcta.", "On the contrary, she says it will reach the right address."]
      ]
    }
  ],
  finals: [
    {
      ru: "От кого Анна получила письмо?",
      es: "¿De quién recibió Anna una carta?",
      en: "Who did Anna receive a letter from?",
      evidence: ["s01", "s02"],
      answer: "c",
      trap: "persona",
      newWords: 2,
      options: [
        ["a", "Письмо пришло от Марии, которая просит помочь с посылкой.", "María llama al final; la carta es de la abuela.", "Maria calls at the end; the letter is from grandmother."],
        ["b", "Анна получила посылку от брата Дмитрия.", "Es Dmitry quien envía un paquete a su hermano.", "Dmitry is the one sending a parcel to his brother."],
        ["c", "Анна получила письмо от бабушки, и та ждёт ответа до конца текущего месяца.", "", ""],
        ["d", "Никто не писал Анне, она сама написала письмо.", "El texto dice que recibió una carta.", "The text says she received a letter."],
        ["e", "Письмо пришло из университета от преподавателя.", "Viene de la abuela, no de la universidad.", "It comes from grandmother, not from the university."]
      ]
    },
    {
      ru: "Что Дмитрий хочет отправить брату?",
      es: "¿Qué quiere enviar Dmitry a su hermano?",
      en: "What does Dmitry want to send his brother?",
      evidence: ["s03", "s04"],
      answer: "b",
      trap: "palabra",
      newWords: 3,
      options: [
        ["a", "Он отправляет брату только новые тетради и ручки.", "Hay libros y una cámara antigua además del cuaderno.", "There are books and an old camera besides the notebook."],
        ["b", "В посылке, которую Дмитрий отправит брату, будут книги, тетрадь и старый фотоаппарат из дома.", "", ""],
        ["c", "Дмитрий отправляет посылку Анне, а не брату.", "El destinatario es su hermano.", "The recipient is his brother."],
        ["d", "В посылке лежит письмо бабушки.", "La carta de la abuela es para Anna y va aparte.", "Grandmother's letter is for Anna and goes separately."],
        ["e", "Брат Дмитрия уже получил посылку дома.", "Todavía están en la oficina de correos preparándola.", "They are still at the post office preparing it."]
      ]
    },
    {
      ru: "Где работает сотрудница в синей форме?",
      es: "¿Dónde trabaja la empleada del uniforme azul?",
      en: "Where does the clerk in the blue uniform work?",
      evidence: ["s09", "s10"],
      answer: "d",
      trap: "lugar",
      newWords: 3,
      options: [
        ["a", "Она работает в библиотеке рядом с университетом.", "Está en la oficina de correos.", "She is at the post office."],
        ["b", "Она стоит у входа и проверяет билеты.", "Está detrás del mostrador, no en la entrada.", "She is behind the counter, not at the entrance."],
        ["c", "Сотрудница в красной форме выдаёт посылки.", "El uniforme es azul.", "The uniform is blue."],
        ["d", "Сотрудница в синей форме стоит за прилавком в почтовом зале, когда приходят друзья.", "", ""],
        ["e", "Женщина дома ждёт письмо от Анны.", "Es la empleada que atiende a los amigos.", "She is the clerk serving the friends."]
      ]
    },
    {
      ru: "Как Анна узнала индекс?",
      es: "¿Cómo supo Anna el código postal?",
      en: "How did Anna find out the postcode?",
      evidence: ["s15", "s16"],
      answer: "a",
      trap: "direccion",
      newWords: 3,
      options: [
        ["a", "Анна посмотрела индекс на старом конверте от бабушки и вписала его в новый бланк.", "", ""],
        ["b", "Индекс ей сказал Дмитрий, который знает все адреса.", "Lo leyó en el sobre antiguo.", "She read it on the old envelope."],
        ["c", "Индекс написан на часах в зале почты.", "Las horas están en el reloj; el código está en el sobre.", "The clock shows time; the code is on the envelope."],
        ["d", "Анна угадала индекс по номеру дома.", "No lo adivinó; lo copió del sobre.", "She did not guess it; she copied it from the envelope."],
        ["e", "Она не знала индекс и оставила графу пустой.", "Encuentra el número y lo escribe.", "She finds the number and writes it down."]
      ]
    },
    {
      ru: "Сколько весит письмо Анны?",
      es: "¿Cuánto pesa la carta de Anna?",
      en: "How much does Anna's letter weigh?",
      evidence: ["s17", "s18"],
      answer: "e",
      trap: "numero",
      newWords: 3,
      options: [
        ["a", "Письмо весит два килограмма, как посылка.", "Son cincuenta gramos; dos kilos es el paquete.", "It is fifty grams; two kilos is the parcel."],
        ["b", "Весы показывают восемьдесят граммов.", "Ochenta es el precio en rublos, no el peso.", "Eighty is the price in roubles, not the weight."],
        ["c", "Письмо взвешивают после того, как Анна оплатила его.", "Lo pesan antes de decir el precio.", "They weigh it before stating the price."],
        ["d", "Анна сама решила вес, не пользуясь весами.", "La empleada lo pone en la balanza.", "The clerk puts it on the scales."],
        ["e", "Когда сотрудница утром кладёт письмо Анны на весы, они показывают ровно пятьдесят граммов.", "", ""]
      ]
    },
    {
      ru: "Сколько стоит отправка письма?",
      es: "¿Cuánto cuesta enviar la carta?",
      en: "How much does it cost to send the letter?",
      evidence: ["s10", "s19", "s20"],
      answer: "c",
      trap: "numero",
      newWords: 3,
      options: [
        ["a", "Пятьдесят рублей, потому что письмо лёгкое.", "Cincuenta es el peso en gramos; el precio son ochenta rublos.", "Fifty is the weight in grams; the price is 80 roubles."],
        ["b", "Восемь рублей за каждый грамм.", "El total son ochenta rublos.", "The total is eighty roubles."],
        ["c", "За отправку письма в Москву Анна платит восемьдесят рублей, которые называет сотрудница на почте.", "", ""],
        ["d", "Отправка бесплатная для студентов.", "La empleada indica un precio.", "The clerk quotes a price."],
        ["e", "Дмитрий платит за письмо Анны вместо неё.", "Después cada uno paga su propio envío.", "Later each pays for their own item."]
      ]
    },
    {
      ru: "В чём ошиблась Анна в адресе?",
      es: "¿En qué se equivocó Anna en la dirección?",
      en: "What did Anna get wrong in the address?",
      evidence: ["s26", "s28", "s29"],
      answer: "b",
      trap: "direccion",
      newWords: 3,
      options: [
        ["a", "Она перепутала имя бабушки и её возраст.", "Se equivocó en la calle y en el código postal.", "She got the street and postcode wrong."],
        ["b", "В адресе Анны неверная улица и неверный индекс, поэтому оба поля надо исправить.", "", ""],
        ["c", "Ошибка только в индексе, а улица написана верно.", "También la calle está mal: puso Lesnaya en vez de Sadovaya.", "The street is wrong too: she wrote Lesnaya instead of Sadovaya."],
        ["d", "Анна забыла написать фамилию получателя.", "El problema está en la calle y el índice.", "The problem is the street and the postcode."],
        ["e", "Она написала адрес Дмитрия, а не бабушки.", "El destinatario es la abuela, pero los datos están mal.", "The recipient is grandmother, but the details are wrong."]
      ]
    },
    {
      ru: "Кто помог Анне исправить бланк?",
      es: "¿Quién ayudó a Anna a corregir el formulario?",
      en: "Who helped Anna correct the form?",
      evidence: ["s30", "s31", "s32"],
      answer: "d",
      trap: "persona",
      newWords: 3,
      options: [
        ["a", "Помогла Мария, которая позвонила с улицы.", "María llama después; quien ayuda es Dmitry.", "Maria calls later; the helper is Dmitry."],
        ["b", "Сотрудница сама исправила все ошибки.", "Anna pide un formulario nuevo y lo corrigen ellos.", "Anna asks for a new form and they correct it themselves."],
        ["c", "Анна исправила адрес одна, без помощи.", "Dmitry se ofrece a ayudarla.", "Dmitry offers to help her."],
        ["d", "Дмитрий помог Анне аккуратно переписать адрес, и они вместе показали новый бланк сотруднице.", "", ""],
        ["e", "Никто не заметил ошибку, и бланк остался прежним.", "Los dos corrigen las dos líneas.", "Both correct the two lines."]
      ]
    },
    {
      ru: "Сколько дней будет идти посылка?",
      es: "¿Cuántos días tardará el paquete?",
      en: "How many days will the parcel take?",
      evidence: ["s34", "s35"],
      answer: "a",
      trap: "tiempo",
      newWords: 3,
      options: [
        ["a", "Сотрудница говорит, что посылка будет в пути десять дней, а обычное письмо идёт пять дней.", "", ""],
        ["b", "Посылка придёт через пять дней, как письмо.", "El paquete tarda diez días.", "The parcel takes ten days."],
        ["c", "Письмо будет идти десять дней, а посылка пять.", "Al revés: la carta tarda cinco días y el paquete diez.", "The other way round: the letter takes five days and the parcel ten."],
        ["d", "Оба отправления придут на следующий день.", "Se habla de cinco y diez días.", "Five and ten days are mentioned."],
        ["e", "Сотрудница не знает сроков доставки.", "Sí da los plazos para los dos envíos.", "She does give times for both items."]
      ]
    },
    {
      ru: "Почему они выбирают обычную отправку?",
      es: "¿Por qué eligen el envío normal?",
      en: "Why do they choose standard delivery?",
      evidence: ["s36", "s37", "s38"],
      answer: "e",
      trap: "persona",
      newWords: 3,
      options: [
        ["a", "Срочная отправка дешевле, и Дмитрий берёт её.", "Es más cara; además Anna elige la normal.", "It is dearer; Anna chooses standard."],
        ["b", "Бабушка просит прислать письмо как можно быстрее.", "Anna dice que la abuela no tiene prisa.", "Anna says grandmother is in no hurry."],
        ["c", "Обычная почта идёт быстрее срочной.", "La urgente es más rápida pero más cara.", "Express is faster but dearer."],
        ["d", "У них нет денег даже на обычную отправку.", "Sí pagan los dos envíos en la ventanilla.", "They do pay for both items at the counter."],
        ["e", "Срочная отправка стоит дороже, а бабушка не спешит, поэтому Анна выбирает обычную почту.", "", ""]
      ]
    },
    {
      ru: "Что написано на квитанциях?",
      es: "¿Qué está escrito en los resguardos?",
      en: "What is written on the receipts?",
      evidence: ["s40", "s41", "s42"],
      answer: "c",
      trap: "numero",
      newWords: 3,
      options: [
        ["a", "Там написаны только цены и даты.", "También hay números de seguimiento.", "There are tracking numbers as well."],
        ["b", "Номера нужны для оплаты, а не для слежения.", "Sirven para seguir el envío.", "They are for tracking the parcel."],
        ["c", "В двух квитанциях написаны длинные номера, по которым брат сможет следить за посылкой.", "", ""],
        ["d", "Кассир написал адрес Анны на квитанции.", "Los números aparecen en los resguardos.", "The numbers appear on the receipts."],
        ["e", "На квитанции написано имя Марии.", "María llama después y no aparece en los resguardos.", "Maria calls later and is not on the receipts."]
      ]
    },
    {
      ru: "Где друзья ждут Марию?",
      es: "¿Dónde esperan los amigos a María?",
      en: "Where do the friends wait for Maria?",
      evidence: ["s44", "s45", "s46"],
      answer: "b",
      trap: "lugar",
      newWords: 3,
      options: [
        ["a", "Они ждут Марию внутри зала, у прилавка.", "La esperan en la entrada.", "They wait for her at the entrance."],
        ["b", "Мария звонит Анне и говорит, что она рядом, поэтому друзья ждут её у входа.", "", ""],
        ["c", "Мария ждёт их в университете, а не у почты.", "Ella dice que está al lado de la oficina de correos.", "She says she is next to the post office."],
        ["d", "Друзья уже ушли домой, и Мария их не нашла.", "Se quedan esperando en la entrada.", "They stay waiting at the entrance."],
        ["e", "Они ждут её на остановке за углом.", "El punto de encuentro es la entrada de correos.", "The meeting point is the post office entrance."]
      ]
    }
  ]
});
