// A1 · В городе: paseo por Moscú inspirado en la lección de Спутник.
// Anna y Dmitry recorren el centro con María; relato original continuado.

import { buildV3Context } from "../escucha-v3-builder";

export const A1_GOROD = buildV3Context({
  id: "a1-gorod",
  level: "A1",
  labelRu: "В городе",
  title: ["En la ciudad", "In the city"],
  description: [
    "Anna y Dmitry pasean por Moscú: el Kremlin, la Plaza Roja, un museo y el metro, con María como compañera.",
    "Anna and Dmitry stroll through Moscow: the Kremlin, Red Square, a museum and the metro, with Maria joining them."
  ],
  requires: ["a1-kosmos"],
  sourceLabel: "PDF de Sputnik",
  sourceReference: "Unidad «В городе»: paseo por Moscú, ampliado como relato original",
  story: [
    ["s01", "narrator", "Сегодня Анна и Дмитрий гуляют по Москве."],
    ["s02", "anna", "Давай сначала посмотрим Кремль и Красную площадь."],
    ["s03", "narrator", "Они выходят из метро и идут прямо."],
    ["s04", "dmitry", "В учебнике Спутник есть слова об этом городе."],
    ["s05", "narrator", "На улице прохладно, но солнце светит."],
    ["s06", "anna", "Я взяла карту и фотоаппарат."],
    ["s07", "narrator", "Дмитрий показывает на высокие стены впереди."],
    ["s08", "narrator", "Они идут к Кремлю по широкой улице."],

    ["s09", "narrator", "Кремль стоит в центре города."],
    ["s10", "dmitry", "Здесь раньше жили цари, я читал в Спутнике."],
    ["s11", "anna", "Смотри, Красная площадь начинается прямо за башней."],
    ["s12", "narrator", "На площади много людей и красивые флаги."],
    ["s13", "maria", "Встретимся у музея, я уже рядом."],
    ["s14", "narrator", "Анна отвечает, что они идут медленно."],
    ["s15", "dmitry", "Давай сначала музей, а потом парк."],
    ["s16", "narrator", "Они поворачивают направо и идут к музею."],

    ["s17", "narrator", "Музей находится в старом доме рядом с площадью."],
    ["s18", "anna", "Здесь показывают фотографии старой Москвы."],
    ["s19", "dmitry", "Мне нравится эта большая картина на стене."],
    ["s20", "narrator", "У входа стоит мужчина и проверяет билеты."],
    ["s21", "maria", "Я жду вас у входа, надеваю шарф."],
    ["s22", "narrator", "Они покупают три билета и заходят внутрь."],
    ["s23", "anna", "Спасибо, теперь мы вместе."],
    ["s24", "narrator", "В зале тихо, люди смотрят на экспонаты."],

    ["s25", "dmitry", "В этом зале есть старые часы и монеты."],
    ["s26", "narrator", "Анна читает таблички и переводит новые слова."],
    ["s27", "anna", "Спутник помогает мне понять этот текст."],
    ["s28", "maria", "Давайте потом пойдём в парк, там красиво."],
    ["s29", "narrator", "Они выходят из музея через полчаса."],
    ["s30", "dmitry", "Парк совсем рядом, идём пешком."],
    ["s31", "narrator", "По дороге они видят маленькую кофейню."],
    ["s32", "anna", "Я хочу горячий чай, руки мёрзнут."],

    ["s33", "narrator", "В парке уже темнеет, но фонари горят."],
    ["s34", "maria", "Здесь хорошая аллея, давайте пройдёмся."],
    ["s35", "dmitry", "Я думаю, метро слева от парка."],
    ["s36", "anna", "Нет, вход в метро направо, у остановки."],
    ["s37", "narrator", "Они идут направо и видят знакомый знак."],
    ["s38", "maria", "Мы успеваем на поезд, времени достаточно."],
    ["s39", "dmitry", "Сначала купим жетон, как в учебнике."],
    ["s40", "narrator", "Анна достаёт карту и проверяет станцию."],

    ["s41", "narrator", "Поезд приходит через пять минут."],
    ["s42", "anna", "В вагоне много людей, но мы находим места."],
    ["s43", "dmitry", "Москва большая, а метро понятное."],
    ["s44", "maria", "Я выхожу через две остановки, до свидания."],
    ["s45", "narrator", "Анна и Дмитрий едут дальше и смотрят в окно."],
    ["s46", "anna", "Сегодня мы увидели Кремль, музей и парк."],
    ["s47", "narrator", "Они выходят у своего дома и улыбаются."],
    ["s48", "narrator", "Урок о городе закончился, но гулять хочется ещё."]
  ],
  parts: [
    ["Parte 1 · La salida", "Part 1 · Setting off"],
    ["Parte 2 · El Kremlin y la plaza", "Part 2 · The Kremlin and the square"],
    ["Parte 3 · El museo", "Part 3 · The museum"],
    ["Parte 4 · Hacia el parque", "Part 4 · Off to the park"],
    ["Parte 5 · El metro", "Part 5 · The metro"],
    ["Parte 6 · De vuelta a casa", "Part 6 · Back home"]
  ],
  partExercises: [
    {
      answer: "b",
      newWords: 3,
      options: [
        ["a", "Анна едет на автобусе в музей одна.", "Va con Dmitry y todavía no han llegado al museo.", "She goes with Dmitry and they have not reached the museum yet."],
        ["b", "Анна с Дмитрием собираются пройтись по центру Москвы.", "", ""],
        ["c", "Дмитрий читает книгу о космосе дома.", "Están en la calle; el tema es la ciudad, no el cosmos.", "They are out in the street; the topic is the city, not space."],
        ["d", "На улице идёт сильный дождь.", "Hace fresco, pero brilla el sol.", "It is cool, but the sun is shining."],
        ["e", "Они стоят у Кремля и не двигаются.", "Caminan hacia las murallas del Kremlin.", "They are walking towards the Kremlin walls."]
      ]
    },
    {
      answer: "a",
      newWords: 4,
      options: [
        ["a", "Дмитрий вспоминает прочитанное в Спутнике, а Анна зовёт Марию к музею.", "", ""],
        ["b", "Цари жили в музее на Красной площади.", "Vivían en el Kremlin, según lo que leyó Dmitry.", "They lived in the Kremlin, according to what Dmitry read."],
        ["c", "Мария ждёт их дома.", "Les escribe que se reunirá en el museo.", "She writes that she will meet them at the museum."],
        ["d", "Они идут в парк сразу после Кремля.", "Primero van al museo y después al parque.", "They go to the museum first and then to the park."],
        ["e", "На площади пусто и нет флагов.", "Hay mucha gente y banderas bonitas.", "There are many people and nice flags."]
      ]
    },
    {
      answer: "d",
      newWords: 3,
      options: [
        ["a", "Они покупают только два билета.", "Compran tres entradas, porque también está María.", "They buy three tickets, since Maria is with them too."],
        ["b", "Мария встречает их внутри зала.", "Los espera en la entrada.", "She waits for them at the entrance."],
        ["c", "Мужчина у входа продаёт билеты.", "El hombre revisa las entradas, no las vende.", "The man checks tickets, he does not sell them."],
        ["d", "В музее они берут три билета и находят Марию у входа.", "", ""],
        ["e", "Анна читает вслух старые таблички.", "Lee las etiquetas y traduce palabras nuevas en silencio.", "She reads the labels and translates new words silently."]
      ]
    },
    {
      answer: "e",
      newWords: 4,
      options: [
        ["a", "Они остаются в музее до вечера.", "Salen del museo al cabo de media hora.", "They leave the museum after half an hour."],
        ["b", "В парке они садятся на автобус.", "Van caminando desde el museo.", "They walk there from the museum."],
        ["c", "Анна покупает холодный кофе в кофейне.", "Pide té caliente porque tiene frío en las manos.", "She asks for hot tea because her hands are cold."],
        ["d", "В зале нет старых монет.", "Hay relojes y monedas antiguas.", "There are old clocks and coins."],
        ["e", "После музея компания направляется в парк, а Анна просит горячий чай.", "", ""]
      ]
    },
    {
      answer: "e",
      newWords: 3,
      options: [
        ["a", "Вход в метро находится слева от парка.", "Esa es la idea equivocada de Dmitry; Anna corrige la dirección.", "That is Dmitry's wrong idea; Anna corrects the direction."],
        ["b", "Они опаздывают на последний поезд.", "Tienen tiempo suficiente para el tren.", "They have enough time for the train."],
        ["c", "Фонари в парке не горят.", "Ya está oscuro, pero las farolas están encendidas.", "It is getting dark, but the streetlights are on."],
        ["d", "Мария остаётся в парке одна.", "Sigue con el grupo y se despide en el metro.", "She stays with the group and says goodbye at the metro."],
        ["e", "Они спорят о входе в метро и идут направо к остановке.", "", ""]
      ]
    },
    {
      answer: "b",
      newWords: 4,
      options: [
        ["a", "Мария едет с друзьями до их дома.", "Se baja dos paradas antes.", "She gets off two stops earlier."],
        ["b", "После поездки в метро друзья выходят у дома и довольны прогулкой.", "", ""],
        ["c", "В вагоне нет свободных мест.", "Hay mucha gente, pero encuentran sitio.", "It is crowded, but they find seats."],
        ["d", "Анна жалеет, что пошла гулять.", "Dice que el día fue bueno y quiere seguir paseando.", "She says the day was good and wants to keep walking."],
        ["e", "Они возвращаются домой на автобусе.", "Vuelven en metro.", "They return by metro."]
      ]
    }
  ],
  finals: [
    {
      ru: "Где гуляют Анна и Дмитрий?",
      es: "¿Dónde pasean Anna y Dmitry?",
      en: "Where do Anna and Dmitry stroll?",
      evidence: ["s01"],
      answer: "b",
      trap: "lugar",
      newWords: 2,
      options: [
        ["a", "Они гуляют по деревне рядом с домом.", "Es la ciudad de Moscú, no un pueblo.", "It is the city of Moscow, not a village."],
        ["b", "Они гуляют по улицам Москвы в центре города.", "", ""],
        ["c", "Они сидят дома и читают Спутник.", "El texto dice que salen a la calle.", "The text says they go out into the street."],
        ["d", "Они гуляют в парке за городом.", "El paseo empieza en el centro, no fuera de la ciudad.", "The walk starts in the centre, not outside the city."],
        ["e", "Они идут по улицам Петербурга.", "La ciudad mencionada es Moscú.", "The city mentioned is Moscow."]
      ]
    },
    {
      ru: "Откуда они выходят в начале прогулки?",
      es: "¿De dónde salen al empezar el paseo?",
      en: "Where do they come out of at the start of the walk?",
      evidence: ["s03"],
      answer: "e",
      trap: "lugar",
      newWords: 2,
      options: [
        ["a", "Из автобуса у музея.", "Todavía no han llegado al museo.", "They have not reached the museum yet."],
        ["b", "Из дома через чёрный ход.", "Salen de la estación de metro.", "They come out of the metro station."],
        ["c", "Из Кремля после экскурсии.", "El Kremlin está delante de ellos.", "The Kremlin is still ahead of them."],
        ["d", "Из кофейни на площади.", "La cafetería aparece mucho más tarde.", "The café comes much later."],
        ["e", "Сначала они поднимаются из метро и идут прямо.", "", ""]
      ]
    },
    {
      ru: "Что Анна берёт с собой?",
      es: "¿Qué se lleva Anna consigo?",
      en: "What does Anna take with her?",
      evidence: ["s06"],
      answer: "c",
      trap: "palabra",
      newWords: 3,
      options: [
        ["a", "Только билеты в музей.", "Los billetes los compran después.", "The tickets are bought later."],
        ["b", "Зонт и тёплое пальто.", "No se mencionan ni el paraguas ni el abrigo.", "Neither an umbrella nor a coat is mentioned."],
        ["c", "У неё есть карта города и фотоаппарат для снимков.", "", ""],
        ["d", "Книгу о космосе.", "El libro de cosmos es de otro contexto.", "The space book belongs to another unit."],
        ["e", "Ничего, руки у неё свободны.", "El texto dice lo contrario.", "The text says the opposite."]
      ]
    },
    {
      ru: "Кто предлагает сначала пойти в музей?",
      es: "¿Quién propone ir primero al museo?",
      en: "Who suggests going to the museum first?",
      evidence: ["s15"],
      answer: "a",
      trap: "persona",
      newWords: 2,
      options: [
        ["a", "Дмитрий говорит, что в плане музей раньше парка.", "", ""],
        ["b", "Анна хочет сразу пойти в парк.", "Es Dmitry quien marca el orden.", "It is Dmitry who sets the order."],
        ["c", "Мария просит пойти в парк сразу.", "María solo propone reunirse en el museo.", "Maria only suggests meeting at the museum."],
        ["d", "Экскурсовод у входа в Кремль решает всё.", "No aparece ningún guía en el relato.", "No guide appears in the story."],
        ["e", "Никто, они решают это дома.", "La propuesta se dice en la calle.", "The suggestion is made in the street."]
      ]
    },
    {
      ru: "Сколько билетов покупают друзья?",
      es: "¿Cuántas entradas compran los amigos?",
      en: "How many tickets do they buy?",
      evidence: ["s22"],
      answer: "b",
      trap: "numero",
      newWords: 3,
      options: [
        ["a", "Два билета для Анны и Дмитрия.", "Son tres, porque se añade María.", "There are three, because Maria joins them."],
        ["b", "Они берут три билета и вместе заходят в музей.", "", ""],
        ["c", "Четыре билета для всей группы.", "El texto dice tres, no cuatro.", "The text says three, not four."],
        ["d", "Билеты не нужны, вход бесплатный.", "Compran entradas antes de entrar.", "They buy tickets before going in."],
        ["e", "Один билет на всех.", "Cada uno lleva su entrada.", "Each one has a ticket."]
      ]
    },
    {
      ru: "Что делает мужчина у входа в музей?",
      es: "¿Qué hace el hombre a la entrada del museo?",
      en: "What does the man at the museum entrance do?",
      evidence: ["s20"],
      answer: "d",
      trap: "persona",
      newWords: 3,
      options: [
        ["a", "Он продаёт сувениры.", "Revisa los billetes, no vende recuerdos.", "He checks tickets, he does not sell souvenirs."],
        ["b", "Он фотографирует туристов.", "Quien tiene la cámara es Anna.", "The one with the camera is Anna."],
        ["c", "Он проверяет часы посетителей.", "Comprueba las entradas, no los relojes.", "He checks tickets, not watches."],
        ["d", "Он смотрит билеты у двери, а не продаёт их.", "", ""],
        ["e", "Он закрывает музей на ремонт.", "El museo está abierto y ellos entran.", "The museum is open and they go in."]
      ]
    },
    {
      ru: "Что делает Анна в музейном зале?",
      es: "¿Qué hace Anna en la sala del museo?",
      en: "What does Anna do in the museum hall?",
      evidence: ["s26", "s27"],
      answer: "a",
      trap: "persona",
      newWords: 4,
      options: [
        ["a", "Она читает таблички и с помощью Спутника понимает новые слова.", "", ""],
        ["b", "Она спит в зале.", "Está leyendo y traduciendo.", "She is reading and translating."],
        ["c", "Она уходит из музея.", "Sigue dentro, mirando los objetos.", "She stays inside, looking at the exhibits."],
        ["d", "Она рисует старые часы.", "Los relojes los menciona Dmitry, ella no dibuja.", "Dmitry mentions the clocks; she does not draw."],
        ["e", "Она громко поёт.", "El texto dice que en la sala hay silencio.", "The text says the hall is quiet."]
      ]
    },
    {
      ru: "Куда они идут после музея?",
      es: "¿A dónde van después del museo?",
      en: "Where do they go after the museum?",
      evidence: ["s28", "s30"],
      answer: "e",
      trap: "direccion",
      newWords: 3,
      options: [
        ["a", "К Красной площади снова.", "Ya la vieron antes del museo.", "They had already seen it before the museum."],
        ["b", "На автобусе к бабушке.", "Ese viaje pertenece a otra historia.", "That trip belongs to another story."],
        ["c", "Домой на метро сразу.", "Toman el metro al final del paseo.", "They take the metro at the end of the walk."],
        ["d", "В другой музей за углом.", "Solo visitan un museo.", "They visit only one museum."],
        ["e", "Они направляются в парк рядом с музеем пешком.", "", ""]
      ]
    },
    {
      ru: "Почему Анна просит горячий чай?",
      es: "¿Por qué pide Anna té caliente?",
      en: "Why does Anna ask for hot tea?",
      evidence: ["s32"],
      answer: "b",
      trap: "caso",
      newWords: 3,
      options: [
        ["a", "Она хочет чай для Марии.", "Pide el té para sí misma.", "She asks for the tea for herself."],
        ["b", "У неё мёрзнут руки, поэтому она хочет согреться чаем.", "", ""],
        ["c", "В кофейне совсем нет чая.", "No se dice que falte té.", "The text does not say tea is missing."],
        ["d", "Ей жарко после долгой прогулки.", "Tiene las manos frías, no calor.", "Her hands are cold, not hot."],
        ["e", "Она забыла дома термос.", "No se menciona ningún termo.", "No flask is mentioned."]
      ]
    },
    {
      ru: "Где находится вход в метро?",
      es: "¿Dónde está la entrada al metro?",
      en: "Where is the metro entrance?",
      evidence: ["s35", "s36", "s37"],
      answer: "d",
      trap: "direccion",
      newWords: 3,
      options: [
        ["a", "Слева от парка, как думал Дмитрий.", "Anna dice que está a la derecha.", "Anna says it is on the right."],
        ["b", "Прямо посреди парка.", "Está junto a la parada, a la derecha.", "It is by the stop, on the right."],
        ["c", "За музеем на площади.", "El museo queda lejos de la entrada del metro.", "The museum is far from the metro entrance."],
        ["d", "Он справа от парка, рядом с остановкой автобуса.", "", ""],
        ["e", "У Кремля у башни.", "El Kremlin está en otra parte del paseo.", "The Kremlin is elsewhere on the walk."]
      ]
    },
    {
      ru: "Через сколько минут приходит поезд?",
      es: "¿En cuántos minutos llega el tren?",
      en: "How many minutes until the train arrives?",
      evidence: ["s41"],
      answer: "c",
      trap: "tiempo",
      newWords: 2,
      options: [
        ["a", "Через две минуты.", "El texto dice cinco minutos.", "The text says five minutes."],
        ["b", "Через десять минут.", "Diez minutos es otro trayecto del curso.", "Ten minutes belongs to another lesson."],
        ["c", "Поезд появится на станции через пять минут ожидания.", "", ""],
        ["d", "Через пятнадцать минут.", "Son solo cinco minutos de espera.", "It is only a five-minute wait."],
        ["e", "Поезд уже ушёл.", "El texto dice que llega.", "The text says it arrives."]
      ]
    },
    {
      ru: "Кто выходит через две остановки?",
      es: "¿Quién se baja dos paradas después?",
      en: "Who gets off two stops later?",
      evidence: ["s44"],
      answer: "b",
      trap: "persona",
      newWords: 3,
      options: [
        ["a", "Анна выходит первой.", "Anna sigue viajando con Dmitry.", "Anna keeps riding with Dmitry."],
        ["b", "Мария покидает вагон раньше друзей через две остановки.", "", ""],
        ["c", "Дмитрий выходит вместе с Марией.", "Dmitry se queda en el tren con Anna.", "Dmitry stays on the train with Anna."],
        ["d", "Все трое едут до конца.", "María se despide antes.", "Maria says goodbye earlier."],
        ["e", "Никто не выходит.", "El texto dice que alguien se baja.", "The text says someone gets off."]
      ]
    }
  ]
});
