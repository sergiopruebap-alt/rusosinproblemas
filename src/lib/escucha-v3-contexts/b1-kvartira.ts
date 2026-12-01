// B1 · Новая квартира: поиск жилья как связный рассказ, адаптированный
// из учебника «Дорога в Россию 3». Маша и Витя ищут квартиру, а их друзья
// Анна и Дмитрий помогают и готовят сюрприз.

import { buildV3Context } from "../escucha-v3-builder";

export const B1_KVARTIRA = buildV3Context({
  id: "b1-kvartira",
  level: "B1",
  labelRu: "Новая квартира",
  title: ["Un piso nuevo", "A new flat"],
  description: [
    "Masha y Vitya buscan vivienda con la ayuda de Anna y Dmitry; entre tres visitas, dudas y una sorpresa inesperada, encuentran un lugar al que llamar hogar.",
    "Masha and Vitya look for a flat with help from Anna and Dmitry; across three viewings, doubts and an unexpected surprise, they find a place to call home."
  ],
  requires: [],
  sourceLabel: "Libro «Дорога в Россию 3»",
  sourceReference: "Unidad «Новая квартира», adaptada como relato original",
  story: [
    ["s01", "narrator", "Маша и Витя решают переехать и ищут квартиру в центре города."],
    ["s02", "maria", "Нам нужны две комнаты, кухня и тихий двор."],
    ["s03", "narrator", "Витя держит газету с объявлениями и обводит нужные строки."],
    ["s04", "dmitry", "Мы с Анной поможем, мы хорошо знаем этот район."],
    ["s05", "anna", "Сначала посмотрите квартиру на улице Мира."],
    ["s06", "narrator", "Друзья договариваются встретиться у подъезда в десять часов."],
    ["s07", "maria", "Я боюсь, что цены будут слишком высокими."],
    ["s08", "narrator", "Анна успокаивает её и достаёт блокнот."],

    ["s09", "narrator", "Первая квартира находится на третьем этаже старого дома."],
    ["s10", "narrator", "В комнатах темно, обои облезли, за окном шумит дорога."],
    ["s11", "dmitry", "Здесь дешевле, но до работы ехать долго."],
    ["s12", "maria", "Кухня маленькая, зато есть балкон."],
    ["s13", "narrator", "Витя открывает окно и слушает шум машин."],
    ["s14", "anna", "Если взять её, придётся делать ремонт."],
    ["s15", "narrator", "Хозяин говорит: «Ремонт можно сделать самому»."],
    ["s16", "narrator", "Они благодарят хозяина и идут дальше."],

    ["s17", "narrator", "Вторая квартира находится в новом доме на окраине."],
    ["s18", "anna", "Здесь светло, полы новые и лифт работает."],
    ["s19", "maria", "Очень красиво, но рядом нет метро."],
    ["s20", "narrator", "Витя считает, что дорога на работу займёт час."],
    ["s21", "dmitry", "Зато во дворе есть площадка и скамейки."],
    ["s22", "narrator", "В квартире пока нет мебели, только белые стены."],
    ["s23", "maria", "Нам придётся купить кровать и стол."],
    ["s24", "narrator", "Они пишут адрес в блокнот и сравнивают цены."],

    ["s25", "narrator", "Третью квартиру показывает молодая женщина в длинном пальто."],
    ["s26", "narrator", "Она живёт этажом ниже и знает всех соседей."],
    ["s27", "dmitry", "В доме тихо, но сейчас в подъезде ремонт."],
    ["s28", "maria", "Здесь две комнаты и большая кухня."],
    ["s29", "narrator", "Витя смотрит на окна и улыбается."],
    ["s30", "anna", "Цена выше, чем в первом варианте."],
    ["s31", "narrator", "Хозяйка говорит: «Я могу немного уступить с первого месяца»."],
    ["s32", "narrator", "Маша не отвечает сразу и смотрит на Витю."],

    ["s33", "narrator", "Внезапно из соседней комнаты выходит кошка."],
    ["s34", "maria", "Она не испугалась и подошла прямо к нам."],
    ["s35", "narrator", "На кошке висит бирка с именем Мурка."],
    ["s36", "dmitry", "Она жила здесь раньше и ждала новых хозяев."],
    ["s37", "anna", "Хозяйка смеётся и говорит, что Мурка останется."],
    ["s38", "narrator", "Витя садится на пол, и кошка ложится у него на коленях."],
    ["s39", "maria", "Значит, это наш дом."],
    ["s40", "narrator", "Друзья обнимают Машу и поздравляют её."],

    ["s41", "narrator", "Маша звонит матери и рассказывает о квартире."],
    ["s42", "maria", "Мама, у нас будет кошка и две светлые комнаты."],
    ["s43", "narrator", "Витя идёт в магазин и покупает продукты для ужина."],
    ["s44", "dmitry", "Завтра мы поможем вам перевезти вещи."],
    ["s45", "anna", "Я знаю грузовик, он недорогой."],
    ["s46", "narrator", "Вечером они сидят на кухне и пьют чай."],
    ["s47", "narrator", "За окном видны огни города, а Мурка спит на кресле."],
    ["s48", "narrator", "Новая квартира уже кажется им домом."]
  ],
  parts: [
    ["Parte 1 · La búsqueda", "Part 1 · The search"],
    ["Parte 2 · La primera visita", "Part 2 · The first viewing"],
    ["Parte 3 · La segunda visita", "Part 3 · The second viewing"],
    ["Parte 4 · La tercera visita", "Part 4 · The third viewing"],
    ["Parte 5 · La sorpresa", "Part 5 · The surprise"],
    ["Parte 6 · La decisión", "Part 6 · The decision"]
  ],
  partExercises: [
    {
      answer: "b",
      newWords: 3,
      options: [
        ["a", "Анна и Дмитрий уже нашли квартиру и делают там ремонт.", "Todavía están buscando; la reforma solo se menciona como posibilidad en la primera visita.", "They are still looking; repairs are only a possibility at the first viewing."],
        ["b", "Анна и Дмитрий помогают Маше с Витей искать жильё: она мечтает о двух комнатах и тихом дворе, он читает объявления в газете.", "", ""],
        ["c", "Маша хочет одну комнату без кухни и шумный двор.", "Pide dos habitaciones, cocina y un patio tranquilo.", "She asks for two rooms, a kitchen and a quiet courtyard."],
        ["d", "Витя не знает, где живут его друзья.", "Dmitry dice que conocen bien el barrio y quedan en el portal.", "Dmitry says they know the area well and arrange to meet at the entrance."],
        ["e", "Друзья встречаются у подъезда в восемь вечером.", "La cita es a las diez de la mañana.", "They agree to meet at ten in the morning."]
      ]
    },
    {
      answer: "a",
      newWords: 4,
      options: [
        ["a", "Первый вариант стоит дешевле, но находится далеко от работы, в тёмных комнатах старого дома шумно, и без ремонта там не обойтись.", "", ""],
        ["b", "Первая квартира стоит дорого, но в ней уже сделан ремонт.", "Es más barata y las paredes están descascaradas.", "It is cheaper and the wallpaper is peeling."],
        ["c", "Хозяин запрещает жильцам делать ремонт.", "El propietario dice que se puede hacer uno mismo.", "The landlord says they can do it themselves."],
        ["d", "Из окна видно парк, а не дорогу.", "Al abrir la ventana se oye el ruido de los coches.", "Opening the window reveals the noise of cars."],
        ["e", "Квартира находится на первом этаже.", "Está en el tercer piso de una casa antigua.", "It is on the third floor of an old building."]
      ]
    },
    {
      answer: "c",
      newWords: 4,
      options: [
        ["a", "Во второй квартире нет лифта и в комнатах темно.", "Hay ascensor y las habitaciones son luminosas.", "There is a lift and the rooms are bright."],
        ["b", "Метро находится прямо под окнами дома.", "Anna dice que no hay metro cerca.", "Anna says there is no metro nearby."],
        ["c", "В новом районе светло и есть лифт, однако до метро далеко, мебели пока нет, поэтому супруги записывают адрес и сравнивают цены.", "", ""],
        ["d", "Супруги сразу покупают кровать и стол.", "Solo comentan que tendrán que comprarlos.", "They only remark that they will have to buy them."],
        ["e", "Они забывают записать адрес в блокнот.", "Escriben la dirección y comparan los precios.", "They write down the address and compare prices."]
      ]
    },
    {
      answer: "d",
      newWords: 4,
      options: [
        ["a", "Квартиру показывает пожилой мужчина, который живёт сверху.", "La muestra una mujer joven que vive un piso más abajo.", "A young woman living one floor below shows it."],
        ["b", "Цена ниже, чем в первом варианте.", "Anna dice que es más cara que la primera.", "Anna says it costs more than the first one."],
        ["c", "Хозяйка отказывается уступить в цене.", "Ofrece una pequeña rebaja desde el primer mes.", "She offers a small discount from the first month."],
        ["d", "Третью квартиру показывает соседка снизу, которая знает двор; цена выше первой, но она готова немного уступить с первого месяца.", "", ""],
        ["e", "Маша сразу соглашается переезжать.", "No contesta enseguida y mira a Vitya.", "She does not answer at once and looks at Vitya."]
      ]
    },
    {
      answer: "b",
      newWords: 4,
      options: [
        ["a", "Из соседней комнаты выходит соседка с собакой.", "Sale un gato, no una vecina con perro.", "A cat comes out, not a neighbour with a dog."],
        ["b", "Неожиданно гостей встречает кошка Мурка, привязавшаяся к новому дому: Витя гладит её, а Маша понимает, что нашла настоящий дом.", "", ""],
        ["c", "Кошка убегает от гостей и прячется под столом.", "Se acerca a ellos y se tumba en las rodillas de Vitya.", "It approaches them and lies on Vitya's lap."],
        ["d", "Витя не хочет брать кошку.", "Se sienta en el suelo y la acaricia sin dudarlo.", "He sits on the floor and pets her without hesitation."],
        ["e", "Хозяйка сердится на кошку.", "La propietaria se ríe y dice que se quedará.", "The landlady laughs and says the cat will stay."]
      ]
    },
    {
      answer: "e",
      newWords: 4,
      options: [
        ["a", "Маша не рассказывает матери о переезде.", "Llama a su madre y le cuenta la noticia.", "She calls her mother and tells her the news."],
        ["b", "Друзья не могут помочь с вещами.", "Dmitry promete ayudar y Anna conoce un camión barato.", "Dmitry promises to help and Anna knows a cheap lorry."],
        ["c", "Грузовик для переезда очень дорогой.", "Anna dice que no es caro.", "Anna says it is not expensive."],
        ["d", "Вечером они пьют кофе в кафе.", "Se sientan en la cocina y beben té.", "They sit in the kitchen and drink tea."],
        ["e", "После новости о кошке Маша рассказывает матери о переезде, друзья обещают помочь с вещами, и вечером все пьют чай на новой кухне.", "", ""]
      ]
    }
  ],
  finals: [
    {
      ru: "Что Маша считает обязательным для квартиры?",
      es: "¿Qué considera Masha imprescindible en un piso?",
      en: "What does Masha consider essential in a flat?",
      evidence: ["s02"],
      answer: "b",
      trap: "palabra",
      newWords: 3,
      options: [
        ["a", "Ей нужна одна комната и большой балкон.", "Pide dos habitaciones y un patio tranquilo, no un balcón.", "She asks for two rooms and a quiet courtyard, not a balcony."],
        ["b", "Она хочет найти две комнаты, отдельную кухню и спокойный двор, где не слышно машин и можно отдыхать после работы.", "", ""],
        ["c", "Ей важнее всего жить ближе к работе.", "Ese detalle aparece al hablar de la primera opción.", "That detail comes up when discussing the first option."],
        ["d", "Маша ищет дом с садом.", "No se menciona ningún jardín.", "No garden is mentioned."],
        ["e", "Она согласна на любую квартиру.", "Tiene una lista clara de condiciones.", "She has a clear list of requirements."]
      ]
    },
    {
      ru: "Кто помогает паре искать жильё?",
      es: "¿Quién ayuda a la pareja a buscar vivienda?",
      en: "Who helps the couple look for a flat?",
      evidence: ["s04", "s05", "s06"],
      answer: "a",
      trap: "persona",
      newWords: 3,
      options: [
        ["a", "Их друзья Анна и Дмитрий знают этот район, советуют начать с улицы Мира и назначают встречу у подъезда к десяти часам.", "", ""],
        ["b", "Агент, который работает в центре города.", "No aparece ningún agente inmobiliario.", "No estate agent appears in the story."],
        ["c", "Мать Маши по телефону.", "Su madre solo recibe una llamada al final.", "Her mother only gets a call at the end."],
        ["d", "Хозяин первой квартиры.", "Él solo muestra su vivienda en la primera visita.", "He only shows his flat at the first viewing."],
        ["e", "Соседка снизу.", "Aparece en la tercera visita, no al principio.", "She appears at the third viewing, not at the start."]
      ]
    },
    {
      ru: "Что говорит хозяин первой квартиры о ремонте?",
      es: "¿Qué dice el casero del primer piso sobre la reforma?",
      en: "What does the landlord of the first flat say about repairs?",
      evidence: ["s14", "s15"],
      answer: "c",
      trap: "palabra",
      newWords: 4,
      options: [
        ["a", "Хозяин уже сделал ремонт в комнатах.", "Anna dice que habrá que hacerlo.", "Anna says it will have to be done."],
        ["b", "Ремонт запрещён правилами дома.", "El propietario dice exactamente lo contrario.", "The landlord says the opposite."],
        ["c", "По словам хозяина, новые жильцы могут сами обновить комнаты, поэтому низкая цена объясняется именно этим обстоятельством, хотя шум с дороги мешает отдыхать.", "", ""],
        ["d", "Ремонт оплатит город.", "Nadie menciona ayudas municipales.", "No municipal help is mentioned."],
        ["e", "Хозяин просит не трогать стены.", "Les dice que pueden hacerlo ellos mismos.", "He tells them they can do it themselves."]
      ]
    },
    {
      ru: "Почему вторая квартира не подошла сразу?",
      es: "¿Por qué no convenció enseguida el segundo piso?",
      en: "Why didn't the second flat convince them right away?",
      evidence: ["s18", "s20", "s22"],
      answer: "d",
      trap: "negacion",
      newWords: 4,
      options: [
        ["a", "Вторая квартира полностью меблирована.", "Todavía no hay muebles, solo paredes blancas.", "There is no furniture yet, only white walls."],
        ["b", "До метро пять минут пешком.", "No hay metro cerca y el trayecto al trabajo dura una hora.", "There is no metro nearby and the commute takes an hour."],
        ["c", "Свет в комнатах плохой.", "Anna dice que es luminosa.", "Anna says it is bright."],
        ["d", "Несмотря на светлые комнаты и новые полы, супруги опасаются долгой дороги на работу и того, что в квартире пока нет мебели.", "", ""],
        ["e", "Супруги не сравнивают цены.", "Al final de la visita comparan los precios.", "At the end of the viewing they compare prices."]
      ]
    },
    {
      ru: "Что есть во дворе второго дома?",
      es: "¿Qué hay en el patio del segundo edificio?",
      en: "What is in the courtyard of the second building?",
      evidence: ["s21"],
      answer: "a",
      trap: "lugar",
      newWords: 3,
      options: [
        ["a", "Во дворе нового дома обустроены детская площадка и несколько скамейек, где жильцы могут отдыхать вечером после долгого рабочего дня.", "", ""],
        ["b", "Во дворе только парковка.", "Dmitry menciona una zona de juegos y bancos.", "Dmitry mentions a playground and benches."],
        ["c", "Площадка находится на крыше.", "Está en el patio, no en la azotea.", "It is in the courtyard, not on the roof."],
        ["d", "Скамейки стоят в подъезде.", "Están en el patio.", "They are in the courtyard."],
        ["e", "У дома нет двора.", "Sí hay un patio con bancos.", "There is a courtyard with benches."]
      ]
    },
    {
      ru: "Сколько комнат в третьей квартире?",
      es: "¿Cuántas habitaciones tiene el tercer piso?",
      en: "How many rooms does the third flat have?",
      evidence: ["s28", "s30", "s31"],
      answer: "e",
      trap: "numero",
      newWords: 4,
      options: [
        ["a", "Одна комната и маленькая кухня.", "Masha dice que hay dos habitaciones y una cocina grande.", "Masha says there are two rooms and a big kitchen."],
        ["b", "Три комнаты без кухни.", "Son dos habitaciones con cocina amplia.", "It is two rooms with a large kitchen."],
        ["c", "Цена ниже, чем у первой квартиры.", "Anna señala que es más cara.", "Anna points out that it is more expensive."],
        ["d", "Хозяйка просит оплатить весь год вперёд.", "Solo ofrece una rebaja desde el primer mes.", "She only offers a discount from the first month."],
        ["e", "В третьем варианте две просторные комнаты и отдельная большая кухня, при этом цена выше, чем у первой квартиры, но хозяйка обещает скидку.", "", ""]
      ]
    },
    {
      ru: "Кто показывает третью квартиру?",
      es: "¿Quién muestra el tercer piso?",
      en: "Who shows the third flat?",
      evidence: ["s25", "s26"],
      answer: "c",
      trap: "persona",
      newWords: 3,
      options: [
        ["a", "Молодой человек в длинном пальто.", "Es una mujer joven.", "It is a young woman."],
        ["b", "Хозяин первой квартиры.", "Ese hombre aparece solo en la primera visita.", "That man appears only at the first viewing."],
        ["c", "Её показывает молодая женщина в длинном пальто, которая живёт этажом ниже, хорошо знает соседей и может рассказать о доме.", "", ""],
        ["d", "Сама Маша.", "Ella es una de las visitantes.", "She is one of the visitors."],
        ["e", "Соседка сверху, которая не знает двор.", "Vive abajo y conoce a todos los vecinos.", "She lives below and knows all the neighbours."]
      ]
    },
    {
      ru: "Кто неожиданно выходит из соседней комнаты?",
      es: "¿Quién sale de repente de la habitación de al lado?",
      en: "Who suddenly comes out of the next room?",
      evidence: ["s33", "s34", "s35"],
      answer: "b",
      trap: "caso",
      newWords: 3,
      options: [
        ["a", "Маленький пёс.", "Es un gato con una chapa con su nombre.", "It is a cat with a name tag."],
        ["b", "Из соседней комнаты выходит ручная кошка по кличке Мурка, она не пугается гостей и сразу подходит к Маше и Вите.", "", ""],
        ["c", "Почтальон с письмами.", "Nadie llama a la puerta en ese momento.", "Nobody rings the bell at that moment."],
        ["d", "Хозяин с ключами.", "La propietaria ya estaba con ellos.", "The landlady was already with them."],
        ["e", "Никто, комната пуста.", "Del cuarto sale un gato con chapa identificativa.", "A cat with a name tag comes out of the room."]
      ]
    },
    {
      ru: "Почему кошка останется в квартире?",
      es: "¿Por qué se quedará el gato en el piso?",
      en: "Why will the cat stay in the flat?",
      evidence: ["s36", "s37", "s38"],
      answer: "a",
      trap: "persona",
      newWords: 4,
      options: [
        ["a", "Хозяйка смеётся и разрешает Мурке остаться, потому что кошка давно жила в этих комнатах и теперь ждала новых хозяев.", "", ""],
        ["b", "Хозяйка не разрешает оставить кошку.", "Se ríe y dice que se quedará.", "She laughs and says it will stay."],
        ["c", "Мурка живёт в подвале.", "Vivía en esas habitaciones.", "She used to live in those rooms."],
        ["d", "Витя не садится на пол.", "Se sienta y el gato se tumba en sus rodillas.", "He sits down and the cat lies on his lap."],
        ["e", "Кошку забирает соседка.", "Nadie se la lleva.", "Nobody takes her away."]
      ]
    },
    {
      ru: "Что делает Витя, когда кошка подходит?",
      es: "¿Qué hace Vitya cuando se acerca el gato?",
      en: "What does Vitya do when the cat approaches?",
      evidence: ["s38"],
      answer: "d",
      trap: "palabra",
      newWords: 3,
      options: [
        ["a", "Он стоит у двери.", "Se sienta en el suelo.", "He sits down on the floor."],
        ["b", "Он кормит кошку из миски.", "No hay ningún cuenco en la escena.", "There is no bowl in the scene."],
        ["c", "Он открывает окно.", "Eso ocurre en la primera visita.", "That happens at the first viewing."],
        ["d", "Он садится прямо на пол и гладит кошку, которая спокойно ложится у него на колени и не собирается уходить.", "", ""],
        ["e", "Он уносит кошку в другую комнату.", "El gato se queda con ellos.", "The cat stays with them."]
      ]
    },
    {
      ru: "Когда друзья помогут перевезти вещи?",
      es: "¿Cuándo ayudarán los amigos con la mudanza?",
      en: "When will the friends help with the move?",
      evidence: ["s44", "s45"],
      answer: "a",
      trap: "tiempo",
      newWords: 3,
      options: [
        ["a", "Они приедут завтра утром: Дмитрий поможет перенести коробки, а Анна приведёт недорогой грузовик и останется с Машей до самого вечера.", "", ""],
        ["b", "Помощь придёт только через неделю.", "Dmitry dice que será mañana.", "Dmitry says it will be tomorrow."],
        ["c", "Друзья уже перевезли вещи вчера.", "La mudanza aún no ha ocurrido.", "The move has not happened yet."],
        ["d", "Грузовик нашли в поликлинике.", "Anna conoce un camión barato en la ciudad.", "Anna knows a cheap lorry in the city."],
        ["e", "Никто не поможет.", "Ambos amigos ofrecen ayuda.", "Both friends offer help."]
      ]
    },
    {
      ru: "Куда смотрят друзья вечером на кухне?",
      es: "¿Qué miran los amigos por la noche en la cocina?",
      en: "What do the friends look at in the kitchen at night?",
      evidence: ["s46", "s47"],
      answer: "e",
      trap: "direccion",
      newWords: 3,
      options: [
        ["a", "Они смотрят на дверь подъезда.", "Miran por la ventana.", "They look out of the window."],
        ["b", "Они смотрят на телефон.", "El teléfono aparece antes, con la madre.", "The phone appears earlier, with the mother."],
        ["c", "Они смотрят на потолок.", "Se ven las luces de la ciudad.", "The lights of the city can be seen."],
        ["d", "Они смотрят на часы над входом.", "No hay reloj en esa escena.", "There is no clock in that scene."],
        ["e", "Они смотрят за окно, где видны огни города, и отдыхают на кухне, пока Мурка спит в кресле после ужина.", "", ""]
      ]
    }
  ]
});
