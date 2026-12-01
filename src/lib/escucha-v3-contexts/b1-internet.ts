// B1 · Интернет: búsqueda de información, contraseña olvidada, compra online,
// reseñas y un error en el pedido, como relato continuo inspirado en el libro.

import { buildV3Context } from "../escucha-v3-builder";

export const B1_INTERNET = buildV3Context({
  id: "b1-internet",
  level: "B1",
  labelRu: "Интернет",
  title: ["Internet", "The internet"],
  description: [
    "Anna busca datos y reseñas de unos auriculares, recupera su contraseña y hace un pedido online que llega con un error; con ayuda de Dmitry y María lo resolverá.",
    "Anna looks up information and reviews for some headphones, recovers her password and places an online order that arrives with a mistake; Dmitry and Maria help her sort it out."
  ],
  requires: ["b1-ekzameny"],
  sourceLabel: "PDF de Sputnik",
  sourceReference: "Unidad «Интернет» y compras online, ampliadas como relato original",
  story: [
    ["s01", "narrator", "Анна ищет в интернете информацию о новых наушниках."],
    ["s02", "anna", "Мне нужно сравнить цены и прочитать отзывы покупателей."],
    ["s03", "narrator", "Дмитрий сидит рядом и открывает другой сайт."],
    ["s04", "dmitry", "Здесь есть таблица с характеристиками и ценами."],
    ["s05", "narrator", "Анна нажимает на ссылку, но страница не открывается."],
    ["s06", "anna", "Кажется, сайт сегодня не работает."],
    ["s07", "dmitry", "Подожди, я попробую открыть его через телефон."],
    ["s08", "narrator", "Через минуту страница всё-таки появляется на экране."],

    ["s09", "narrator", "Анна хочет войти в свой аккаунт, чтобы сохранить товар."],
    ["s10", "anna", "Я не помню пароль, и телефон больше не показывает код."],
    ["s11", "dmitry", "Нажми на ссылку про забытый пароль."],
    ["s12", "narrator", "На почту приходит письмо с новым кодом."],
    ["s13", "anna", "Письмо в папке спама, я его нашла."],
    ["s14", "narrator", "Анна вводит код и придумывает новый пароль."],
    ["s15", "dmitry", "Запиши его в блокнот, чтобы снова не забыть."],
    ["s16", "narrator", "Вход выполнен, и корзина снова доступна."],

    ["s17", "narrator", "Анна читает отзывы о наушниках перед покупкой."],
    ["s18", "maria", "Один покупатель пишет, что батарея держит сутки."],
    ["s19", "anna", "Но другой отзыв жалуется на слабый звук."],
    ["s20", "dmitry", "Посмотри дату: отзыв старый, модель уже другая."],
    ["s21", "narrator", "Мария советует прочитать отзывы с фотографиями."],
    ["s22", "anna", "Они помогают понять, как выглядит товар."],
    ["s23", "dmitry", "Я нашёл три отзыва с фотографиями и оценкой звука."],
    ["s24", "narrator", "Анна решает, что наушники подходят для дороги."],

    ["s25", "narrator", "Анна выбирает чёрный цвет и нажимает кнопку купить."],
    ["s26", "anna", "Доставка завтра, если заказ оформлен сегодня."],
    ["s27", "dmitry", "Проверь адрес и номер квартиры ещё раз."],
    ["s28", "narrator", "В форме адреса Анна оставляет только улицу и дом."],
    ["s29", "anna", "Я забыла написать квартиру, но исправляю сразу."],
    ["s30", "narrator", "Оплата проходит быстро, приходит подтверждение."],
    ["s31", "maria", "Не забудь сохранить номер заказа."],
    ["s32", "narrator", "Анна записывает номер и закрывает сайт."],

    ["s33", "narrator", "Утром приходит письмо: заказ собран, но адрес не полный."],
    ["s34", "anna", "Это моя ошибка, я не указала квартиру."],
    ["s35", "dmitry", "Позвони в службу поддержки и объясни ситуацию."],
    ["s36", "narrator", "Анна пишет в чат поддержки, прикладывает номер заказа."],
    ["s37", "maria", "Оператор отвечает быстро и просит уточнить данные."],
    ["s38", "anna", "Я живу в квартире пятнадцать, подъезд второй."],
    ["s39", "narrator", "Оператор обещает передать заказ курьеру сегодня."],
    ["s40", "dmitry", "Хорошо, теперь посылка приедет к вечеру."],

    ["s41", "narrator", "Курьер звонит в дверь в семь часов вечера."],
    ["s42", "anna", "Заказ пришёл, коробка не повреждена."],
    ["s43", "dmitry", "Давай проверим, тот ли цвет и модель."],
    ["s44", "narrator", "В коробке лежат наушники с белым кабелем вместо чёрного."],
    ["s45", "anna", "Опять ошибка, но я не буду сердиться."],
    ["s46", "maria", "Напиши в поддержку, они пришлют замену."],
    ["s47", "narrator", "Анна отправляет сообщение и получает ответ через час."],
    ["s48", "narrator", "Через неделю приходит правильный товар, и Анна довольна."]
  ],
  parts: [
    ["Parte 1 · La búsqueda", "Part 1 · The search"],
    ["Parte 2 · La contraseña olvidada", "Part 2 · The forgotten password"],
    ["Parte 3 · Las reseñas", "Part 3 · The reviews"],
    ["Parte 4 · La compra online", "Part 4 · The online order"],
    ["Parte 5 · El error en el pedido", "Part 5 · The order mistake"],
    ["Parte 6 · La entrega", "Part 6 · The delivery"]
  ],
  partExercises: [
    {
      answer: "b",
      newWords: 4,
      options: [
        ["a", "Анна уже купила наушники и идёт домой.", "Todavía solo está buscando información y comparando precios.", "She is still only looking for information and comparing prices."],
        ["b", "Анна сравнивает цены и читает мнения покупателей, а Дмитрий помогает открыть страницу, когда сайт не работает, но через минуту всё появляется.", "", ""],
        ["c", "Дмитрий ищет наушники в обычном магазине.", "Ambos buscan en internet, no en una tienda física.", "Both are searching online, not in a physical shop."],
        ["d", "Сайт закрыт на весь день.", "La página se abre al minuto con el teléfono de Dmitry.", "The page opens a minute later on Dmitry's phone."],
        ["e", "Анна не знает, какие наушники нужны.", "Sí busca características y precios para elegir.", "She does look up features and prices in order to choose."]
      ]
    },
    {
      answer: "c",
      newWords: 4,
      options: [
        ["a", "Анна помнит старый пароль и сразу входит.", "Dice que no recuerda el password.", "She says she does not remember the password."],
        ["b", "Код приходит на телефон Дмитрия.", "El correo que recibe es el de Anna.", "The email received is Anna's."],
        ["c", "Поскольку Анна забыла пароль, она получила код на почту, нашла письмо в спаме и придумала новый пароль, записав его в блокнот.", "", ""],
        ["d", "Дмитрий меняет пароль без её согласия.", "Solo aconseja pulsar el enlace y anotar la nueva clave.", "He only advises clicking the link and writing down the new password."],
        ["e", "Корзина исчезла после входа.", "Al entrar, la cesta vuelve a estar disponible.", "After logging in, the basket is available again."]
      ]
    },
    {
      answer: "a",
      newWords: 4,
      options: [
        ["a", "Дмитрий советует смотреть дату отзывов, старый отзыв о батарее не подходит, а фотографии помогают Анне выбрать наушники для долгих поездок.", "", ""],
        ["b", "Все отзывы написаны сегодня.", "Dmitry señala que uno de ellos es antiguo.", "Dmitry points out that one of them is old."],
        ["c", "Мария не читает отзывы.", "Es María quien comenta la batería y recomienda las fotos.", "It is Maria who mentions the battery and recommends the photos."],
        ["d", "Анна выбирает наушники по цене, без отзывов.", "Lee opiniones y mira las fotos antes de decidirse.", "She reads opinions and looks at photos before deciding."],
        ["e", "Дмитрий нашёл четыре отзыва без фотографий.", "Encontró tres reseñas con fotos y valoración del sonido.", "He found three reviews with photos and a sound rating."]
      ]
    },
    {
      answer: "d",
      newWords: 4,
      options: [
        ["a", "Анна платит наличными при получении.", "El pago se realiza online con tarjeta.", "Payment is made online by card."],
        ["b", "Она указала полный адрес сразу.", "En el formulario solo puso calle y casa.", "In the form she only entered street and house number."],
        ["c", "Доставка обещана через неделю.", "Dice que será al día siguiente si se pide hoy.", "It says tomorrow if ordered today."],
        ["d", "Анна оформляет заказ онлайн, выбирает чёрный цвет, исправляет адрес и записывает номер, который приходит в подтверждающем письме после оплаты картой.", "", ""],
        ["e", "Мария оплачивает заказ сама.", "Solo recuerda a Anna que guarde el número de pedido.", "She only reminds Anna to save the order number."]
      ]
    },
    {
      answer: "b",
      newWords: 4,
      options: [
        ["a", "Ошибка произошла на складе.", "Anna admite que ella olvidó indicar el piso.", "Anna admits she forgot to give the flat number."],
        ["b", "Из-за неполного адреса заказ задержался, поэтому Анна пишет в чат поддержки, и оператор обещает помочь после того, как она уточнит квартиру.", "", ""],
        ["c", "Оператор отвечает через неделю.", "El operador responde rápido el mismo día.", "The operator replies quickly the same day."],
        ["d", "Анна звонит курьеру напрямую.", "Escribe al chat de atención al cliente.", "She writes to the customer support chat."],
        ["e", "Дмитрий не участвует в разговоре.", "Él llama a soporte y luego confirma que el paquete llega por la tarde.", "He calls support and then confirms the parcel arrives in the evening."]
      ]
    },
    {
      answer: "e",
      newWords: 4,
      options: [
        ["a", "Курьер приезжает утром.", "Llega a las siete de la tarde.", "He arrives at seven in the evening."],
        ["b", "Коробка повреждена.", "Anna dice que la caja no está dañada.", "Anna says the box is undamaged."],
        ["c", "Кабель в коробке чёрный.", "Hay un cable blanco en lugar del negro.", "There is a white cable instead of the black one."],
        ["d", "Анна сразу сердится и уходит.", "Dice que no va a enfadarse y escribe a soporte.", "She says she won't get angry and writes to support."],
        ["e", "Курьер привозит посылку, но в коробке лежит белый кабель вместо чёрного, поэтому Анна просит замену, и через неделю получает правильный товар.", "", ""]
      ]
    }
  ],
  finals: [
    {
      ru: "Где Анна ищет информацию о наушниках?",
      es: "¿Dónde busca Anna información sobre los auriculares?",
      en: "Where does Anna look for information about the headphones?",
      evidence: ["s01", "s02"],
      answer: "b",
      trap: "lugar",
      newWords: 3,
      options: [
        ["a", "В библиотеке.", "Busca en internet, no en la biblioteca.", "She searches online, not in the library."],
        ["b", "Анна сидит дома с Дмитрием и ищет в сети сведения о наушниках, сравнивая цены нескольких магазинов и читая отзывы перед покупкой.", "", ""],
        ["c", "В магазине на улице.", "Aún no ha ido a ninguna tienda.", "She has not been to any shop yet."],
        ["d", "У Марии дома.", "María aparece más tarde comentando una reseña.", "Maria appears later commenting on a review."],
        ["e", "В журнале.", "Usa un sitio web con tabla de precios.", "She uses a website with a price table."]
      ]
    },
    {
      ru: "Что делает Дмитрий, когда сайт не открывается?",
      es: "¿Qué hace Dmitry cuando no se abre la página?",
      en: "What does Dmitry do when the page won't open?",
      evidence: ["s05", "s07", "s08"],
      answer: "c",
      trap: "persona",
      newWords: 3,
      options: [
        ["a", "Он уходит из дома.", "Se queda sentado a su lado.", "He stays sitting beside her."],
        ["b", "Он звонит в магазин.", "Prueba con el teléfono, no llama a la tienda.", "He tries the phone, he doesn't call the shop."],
        ["c", "Когда страница не загружается, Дмитрий пробует открыть сайт с телефона, и через минуту он наконец появляется на экране у Анны.", "", ""],
        ["d", "Он закрывает компьютер.", "Sigue intentándolo hasta que funciona.", "He keeps trying until it works."],
        ["e", "Он просит Марию помочь.", "María no interviene en este momento.", "Maria does not intervene at this point."]
      ]
    },
    {
      ru: "Куда приходит письмо с кодом?",
      es: "¿Dónde llega el correo con el código?",
      en: "Where does the email with the code arrive?",
      evidence: ["s12", "s13"],
      answer: "a",
      trap: "lugar",
      newWords: 3,
      options: [
        ["a", "Код для входа приходит Анне на электронную почту, но письмо оказывается в папке для спама, и она находит его там.", "", ""],
        ["b", "На телефон Дмитрия.", "El mensaje llega al correo de Anna.", "The message arrives in Anna's email."],
        ["c", "В блокнот на столе.", "El bloc sirve después para anotar la clave.", "The notebook is used later to write down the password."],
        ["d", "В чат поддержки.", "El chat aparece al día siguiente.", "The chat appears the next day."],
        ["e", "На сайт магазина.", "Es un correo, no un aviso en la web.", "It is an email, not a notice on the website."]
      ]
    },
    {
      ru: "Что советует Дмитрий после входа в аккаунт?",
      es: "¿Qué aconseja Dmitry después de entrar en la cuenta?",
      en: "What does Dmitry advise after logging in?",
      evidence: ["s15", "s16"],
      answer: "d",
      trap: "persona",
      newWords: 3,
      options: [
        ["a", "Купить ещё одни наушники.", "No sugiere otra compra.", "He does not suggest another purchase."],
        ["b", "Удалить корзину.", "La cesta vuelve a estar disponible.", "The basket becomes available again."],
        ["c", "Позвонить курьеру.", "El comprador llama al día siguiente.", "The courier is called the next day."],
        ["d", "После того как Анна восстанавливает доступ, Дмитрий советует Анне записать новый пароль в блокнот, чтобы случайно не забыть его опять.", "", ""],
        ["e", "Написать Марии.", "María escribe más tarde sobre las reseñas.", "Maria writes later about the reviews."]
      ]
    },
    {
      ru: "Почему старый отзыв не подходит Анне?",
      es: "¿Por qué no le sirve a Anna una reseña antigua?",
      en: "Why is an old review not useful for Anna?",
      evidence: ["s18", "s20"],
      answer: "e",
      trap: "tiempo",
      newWords: 4,
      options: [
        ["a", "Потому что он без фотографий.", "El problema es la fecha, no las fotos.", "The issue is the date, not the photos."],
        ["b", "Потому что покупатель не купил наушники.", "El comprador sí habla de la batería.", "The buyer does talk about the battery."],
        ["c", "Потому что отзыв написан Марией.", "María solo comenta lo que dice otro comprador.", "Maria only reports what another buyer says."],
        ["d", "Потому что звук слишком громкий.", "La queja es de sonido débil, y el motivo es otro.", "The complaint is about weak sound, and the reason is different."],
        ["e", "Дмитрий обращает внимание на дату отзыва: он написан давно, а модель наушников с тех пор изменилась, поэтому суждение о батарее устарело.", "", ""]
      ]
    },
    {
      ru: "Сколько отзывов с фотографиями нашёл Дмитрий?",
      es: "¿Cuántas reseñas con fotos encontró Dmitry?",
      en: "How many reviews with photos did Dmitry find?",
      evidence: ["s21", "s23"],
      answer: "b",
      trap: "numero",
      newWords: 3,
      options: [
        ["a", "Один отзыв.", "Dice que encontró tres.", "He says he found three."],
        ["b", "Дмитрий нашёл три отзыва, в которых есть фотографии и оценка звука, и показал их Анне перед тем, как она купила наушники.", "", ""],
        ["c", "Два отзыва.", "No son dos, sino tres.", "It is not two but three."],
        ["d", "Четыре отзыва.", "El texto menciona tres con fotos.", "The text mentions three with photos."],
        ["e", "Ни одного отзыва.", "María recomienda leer precisamente esos comentarios.", "Maria recommends reading precisely those comments."]
      ]
    },
    {
      ru: "Что Анна забыла указать в адресе?",
      es: "¿Qué olvidó Anna poner en la dirección?",
      en: "What did Anna forget to include in the address?",
      evidence: ["s27", "s28", "s33"],
      answer: "c",
      trap: "negacion",
      newWords: 4,
      options: [
        ["a", "Улицу.", "La calle sí aparece en el formulario.", "The street does appear in the form."],
        ["b", "Номер дома.", "El número de casa está indicado.", "The house number is given."],
        ["c", "Анна указала в форме только улицу и дом, поэтому в письме от службы поддержки говорится, что адрес заказа не полный.", "", ""],
        ["d", "Номер заказа.", "Lo guarda después de pagar.", "She saves it after paying."],
        ["e", "Подъезд.", "Más tarde menciona el segundo portal, pero la queja es por la vivienda.", "She later mentions the second entrance, but the complaint is about the flat."]
      ]
    },
    {
      ru: "Куда Анна пишет после письма об ошибке?",
      es: "¿Dónde escribe Anna tras el correo del error?",
      en: "Where does Anna write after the error email?",
      evidence: ["s35", "s36", "s37"],
      answer: "a",
      trap: "direccion",
      newWords: 4,
      options: [
        ["a", "После письма об ошибке Анна пишет сообщение в чат поддержки, прикладывает номер заказа и просит исправить адрес доставки как можно скорее.", "", ""],
        ["b", "В личное письмо курьеру.", "No escribe al repartidor, sino al chat.", "She does not write to the courier but to the chat."],
        ["c", "В отзыв о наушниках.", "Ese es un texto anterior, no una queja.", "That is an earlier text, not a complaint."],
        ["d", "Дмитрию в блокнот.", "Dmitry solo aconseja llamar a soporte.", "Dmitry only advises calling support."],
        ["e", "В магазин с возвратом товара.", "Pide corregir la dirección, no devolver el artículo.", "She asks to fix the address, not to return the item."]
      ]
    },
    {
      ru: "Какую квартиру называет Анна оператору?",
      es: "¿Qué piso indica Anna al operador?",
      en: "Which flat does Anna tell the operator?",
      evidence: ["s38", "s39"],
      answer: "d",
      trap: "numero",
      newWords: 3,
      options: [
        ["a", "Квартиру пять.", "Dice la quince.", "She says fifteen."],
        ["b", "Квартиру пятнадцать в первом подъезде.", "El portal es el segundo.", "The entrance is the second one."],
        ["c", "Квартиру пятьдесят.", "No es cincuenta, sino quince.", "It is not fifty but fifteen."],
        ["d", "Анна сообщает оператору, что живёт в пятнадцатой квартире второго подъезда, и после этого заказ передают курьеру ещё до вечера.", "", ""],
        ["e", "Она не называет квартиру.", "Sí da el número y el portal.", "She does give the number and the entrance."]
      ]
    },
    {
      ru: "Когда курьер звонит в дверь?",
      es: "¿Cuándo llama el repartidor a la puerta?",
      en: "When does the courier ring the doorbell?",
      evidence: ["s41", "s42"],
      answer: "c",
      trap: "tiempo",
      newWords: 3,
      options: [
        ["a", "В семь часов утра.", "Es por la tarde, a las siete.", "It is in the evening, at seven."],
        ["b", "В час дня.", "El texto dice las siete de la tarde.", "The text says seven in the evening."],
        ["c", "Курьер звонит в дверь в семь часов вечера, когда Анна уже ждёт посылку и проверяет, не повреждена ли коробка.", "", ""],
        ["d", "Через неделю.", "Ese plazo es para el producto correcto.", "That is the time for the correct item."],
        ["e", "Утром следующего дня после заказа.", "La entrega es el mismo día por la tarde.", "Delivery is the same day in the evening."]
      ]
    },
    {
      ru: "Что лежит в коробке вместо чёрного кабеля?",
      es: "¿Qué hay en la caja en lugar del cable negro?",
      en: "What is in the box instead of the black cable?",
      evidence: ["s43", "s44", "s45"],
      answer: "e",
      trap: "caso",
      newWords: 4,
      options: [
        ["a", "Красный кабель.", "El texto dice que es blanco.", "The text says it is white."],
        ["b", "Другие наушники.", "Los auriculares están, el cable es distinto.", "The headphones are there; the cable is different."],
        ["c", "Ничего, коробка пустая.", "Dentro hay auriculares con cable.", "Inside there are headphones with a cable."],
        ["d", "Чёрный кабель.", "Precisamente falta el cable negro.", "The black cable is precisely missing."],
        ["e", "В коробке оказывается белый кабель вместо чёрного, хотя Анна выбирала именно чёрный цвет, и Дмитрий предлагает проверить модель вместе с наушниками.", "", ""]
      ]
    },
    {
      ru: "Через сколько времени приходит правильный товар?",
      es: "¿Al cabo de cuánto tiempo llega el producto correcto?",
      en: "How long before the correct item arrives?",
      evidence: ["s47", "s48"],
      answer: "b",
      trap: "tiempo",
      newWords: 4,
      options: [
        ["a", "Через час.", "En una hora llega la respuesta, no el producto.", "In an hour comes the reply, not the product."],
        ["b", "Анна отправляет сообщение в поддержку, получает ответ уже через час, а правильный товар привозят через неделю по уточнённому адресу, который она указала.", "", ""],
        ["c", "Через день.", "El texto habla de una semana.", "The text says a week."],
        ["d", "Через месяц.", "No se menciona un mes.", "No month is mentioned."],
        ["e", "Сразу же в тот же вечер.", "Ese día viene el producto equivocado.", "That day the wrong product arrives."]
      ]
    }
  ]
});
