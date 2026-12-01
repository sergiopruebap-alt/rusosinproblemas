// B2 · Санкт-Петербург: historia de la ciudad, puentes, Эрмитаж y paseo nocturno.
// Adaptación original de la unidad de Спутник sobre San Petersburgo.

import { buildV3Context } from "../escucha-v3-builder";

export const B2_PETERBURG = buildV3Context({
  id: "b2-peterburg",
  level: "B2",
  labelRu: "Санкт-Петербург",
  title: ["San Petersburgo", "Saint Petersburg"],
  description: [
    "Anna y Dmitry recorren la ciudad fundada por Pedro I: la capital, los puentes levantados de noche, las salas del Hermitage y un paseo bajo las noches blancas.",
    "Anna and Dmitry explore the city founded by Peter I: the capital, the bridges raised at night, the halls of the Hermitage and a walk under the white nights."
  ],
  requires: ["b2-shveytsariya"],
  sourceLabel: "PDF de Sputnik",
  sourceReference: "Unidad «Санкт-Петербург» de Спутник, ampliada como relato original",
  story: [
    ["s01", "narrator", "В мае Анна и Дмитрий приезжают в Санкт-Петербург на поезде."],
    ["s02", "anna", "Я всегда мечтала увидеть город, который построили на болоте."],
    ["s03", "narrator", "На вокзале их встречает Мария, которая здесь живёт и знает все легенды."],
    ["s04", "maria", "Начнём с Петра Первого: именно он решил перенести столицу."],
    ["s05", "dmitry", "А почему место выбрали именно здесь, у устья Невы?"],
    ["s06", "narrator", "Мария объясняет, что река давала путь к морю и защищала от врагов."],
    ["s07", "anna", "Значит, город появился не случайно, а по воле одного человека."],
    ["s08", "narrator", "Они идут к берегу, где ветер уже пахнет водой и гранитом."],

    ["s09", "narrator", "Через час они стоят на Дворцовой площади, самой просторной в городе."],
    ["s10", "dmitry", "Слева Зимний дворец, а в центре колонна, которую воздвигли в честь победы."],
    ["s11", "maria", "Позже дворец стал музеем, и его залы открыли для людей."],
    ["s12", "anna", "Мне интересно, почему столицу потом вернули в Москву."],
    ["s13", "narrator", "Мария говорит, что Петербург остался столицей почти двести лет."],
    ["s14", "dmitry", "Я думал, что это всего сто лет."],
    ["s15", "narrator", "Анна записывает даты в блокнот, чтобы потом не перепутать."],
    ["s16", "narrator", "От площади они поворачивают на Невский проспект и идут к реке."],

    ["s17", "narrator", "Вечером город разводит мосты, и движение на Невском останавливается."],
    ["s18", "anna", "Смотри, Дворцовый мост поднимается, и между берегами проходит корабль."],
    ["s19", "dmitry", "Я насчитал уже три моста, а Мария говорит, что их гораздо больше."],
    ["s20", "maria", "В Петербурге больше сорока мостов, и каждый имеет свою историю."],
    ["s21", "narrator", "Анна спрашивает, почему разводят мосты именно ночью."],
    ["s22", "narrator", "Оказалось, что так суда проходят по реке, когда дороги свободны."],
    ["s23", "dmitry", "Я сфотографирую разведённый мост с набережной."],
    ["s24", "narrator", "Они долго стоят у перил, пока фонари не зажигаются один за другим."],

    ["s25", "narrator", "Утром следующего дня друзья идут в Эрмитаж, как в большой дворец."],
    ["s26", "maria", "Здесь собрано более трёх миллионов экспонатов, и осмотреть всё за день невозможно."],
    ["s27", "anna", "Я хочу увидеть залы, где жили императрицы."],
    ["s28", "dmitry", "А меня больше интересуют картины и старые часы."],
    ["s29", "narrator", "Они проходят через Юстинианову лестницу, и Анна останавливается от восторга."],
    ["s30", "narrator", "Мария советует не спешить и выбрать только несколько залов."],
    ["s31", "anna", "Тогда вернёмся завтра, потому что один визит ничего не объясняет."],
    ["s32", "narrator", "Дмитрий покупает открытку с изображением Зимнего дворца."],

    ["s33", "narrator", "В июне в Петербурге наступают белые ночи, и солнце почти не уходит."],
    ["s34", "dmitry", "В час ночи на улице светло, как днём, это удивительно."],
    ["s35", "anna", "Давай пройдёмся по набережной, где виден Эрмитаж."],
    ["s36", "maria", "Тогда начнём от Ростральных колонн и дойдём до Троицкого моста."],
    ["s37", "narrator", "Они идут медленно и обсуждают, как город меняется в темноте."],
    ["s38", "dmitry", "Вода отражает фонари, и кажется, что небо прямо под ногами."],
    ["s39", "anna", "Я поняла, почему поэты писали об этом городе так много."],
    ["s40", "narrator", "На мосту они встречают художника, который рисует тот же пейзаж."],

    ["s41", "narrator", "Перед отъездом Дмитрий возвращается к реке, чтобы посмотреть на мосты утром."],
    ["s42", "dmitry", "Днём всё выглядит иначе, но разведённые мосты я запомню навсегда."],
    ["s43", "anna", "Я купила книгу о Петре Первом и теперь прочитаю её дома."],
    ["s44", "maria", "Приезжайте снова зимой, когда город совсем другой."],
    ["s45", "narrator", "Анна обещает вернуться и привезти друзей из своей школы."],
    ["s46", "narrator", "На перроне Дмитрий пересчитывает фотографии: их получилось сорок восемь."],
    ["s47", "anna", "Поезд уходит, но в окне ещё видна колонна и крыши дворцов."],
    ["s48", "narrator", "Город остаётся позади, а разговоры о нём продолжаются в вагоне."]
  ],
  parts: [
    ["Parte 1 · La fundación", "Part 1 · The founding"],
    ["Parte 2 · La capital", "Part 2 · The capital"],
    ["Parte 3 · Los puentes", "Part 3 · The bridges"],
    ["Parte 4 · El Hermitage", "Part 4 · The Hermitage"],
    ["Parte 5 · Las noches blancas", "Part 5 · The white nights"],
    ["Parte 6 · La despedida", "Part 6 · Farewell"]
  ],
  partExercises: [
    {
      answer: "b",
      newWords: 5,
      options: [
        ["a", "Анна и Дмитрий приехали летом на корабле и сразу отправились в Эрмитаж.", "Llegaron en mayo en tren; el Hermitage aparece varios días después.", "They arrived in May by train; the Hermitage comes several days later."],
        ["b", "Путешествие Анны и Дмитрия началось весной с поездки на поезде, а местный житель объяснил им, почему Пётр Первый выбрал устье Невы и сразу показал берег.", "", ""],
        ["c", "Мария впервые приехала в город и поэтому ошиблась в своих объяснениях.", "María vive allí y conoce todas las leyendas; no es una visitante.", "Maria lives there and knows all the legends; she is not a visitor."],
        ["d", "Пётр Первый перенёс столицу в Москву, а река почти не имела значения.", "Traslada la capital a San Petersburgo y el río era clave para el comercio y la defensa.", "He moves the capital to Saint Petersburg and the river was key for trade and defence."],
        ["e", "Друзья сразу поднялись на колонну, чтобы увидеть устье Невы.", "No suben a la columna; solo caminan hacia la orilla.", "They do not climb the column; they simply walk towards the riverbank."]
      ]
    },
    {
      answer: "a",
      newWords: 5,
      options: [
        ["a", "На Дворцовой площади друзья увидели Зимний дворец и колонну в честь победы, а Мария рассказала, что столицей город оставался почти двести лет, прежде чем вернуться в Москву.", "", ""],
        ["b", "Колонну поставили в честь основания города сто лет назад.", "Se erigió en honor a la victoria y la ciudad fue capital casi doscientos años.", "It was raised in honour of victory and the city was the capital for almost two hundred years."],
        ["c", "Зимний дворец до сих пор служит резиденцией императоров.", "El texto dice que más tarde se convirtió en museo abierto al público.", "The text says it later became a museum open to the public."],
        ["d", "Анна считает, что столицу никогда не переносили из Москвы.", "Anna pregunta precisamente por qué la capital volvió a Moscú.", "Anna asks precisely why the capital returned to Moscow."],
        ["e", "Они свернули на Невский проспект сразу после вокзала.", "Llegan al avenida después de la plaza, no al salir del tren.", "They reach the avenue after the square, not on leaving the train."]
      ]
    },
    {
      answer: "d",
      newWords: 5,
      options: [
        ["a", "Мосты разводят утром, чтобы трамваи шли быстрее по городу.", "Se levantan de noche para que pasen los barcos.", "They are raised at night so ships can pass."],
        ["b", "В городе ровно сорок мостов, и Дмитрий насчитал все.", "María dice que son más de cuarenta y Dmitry solo contó tres.", "Maria says there are over forty and Dmitry counted only three."],
        ["c", "Анна фотографировала корабль с вершины колонны.", "Es Dmitry quien fotografía el puente desde el malecón.", "It is Dmitry who photographs the bridge from the embankment."],
        ["d", "Ночью, когда разводили мосты, Дмитрий считал их, а Мария заметила, что в городе насчитывается больше сорока переправ, и все они нужны для судов, проходящих по Неве.", "", ""],
        ["e", "Фонари погасли, и набережная осталась совсем тёмной.", "Al contrario, las farolas se encienden una tras otra.", "On the contrary, the streetlights turn on one after another."]
      ]
    },
    {
      answer: "c",
      newWords: 6,
      options: [
        ["a", "В музее меньше ста тысяч экспонатов, поэтому его легко обойти за час.", "Hay más de tres millones de piezas y no se puede ver todo en un día.", "There are over three million exhibits and one cannot see everything in a day."],
        ["b", "Анна хотела посмотреть только часы, а Дмитрий желал увидеть залы императриц.", "Al revés: Anna quiere las salas de las emperatrices y Dmitry prefiere cuadros y relojes.", "The other way round: Anna wants the empresses' rooms and Dmitry prefers paintings and clocks."],
        ["c", "В Эрмитаже, где хранятся свыше трёх миллионов экспонатов, Анна выбрала залы императриц, Дмитрий остановился у картин и часов, а Мария посоветовала не пытаться увидеть всё за один день.", "", ""],
        ["d", "Экскурсовод запретила возвращаться в музей на следующий день.", "Fue Anna quien propuso volver al día siguiente.", "It was Anna who suggested coming back the next day."],
        ["e", "Дмитрий купил открытку с изображением Ростральных колонн.", "La postal mostraba el Palacio de Invierno.", "The postcard showed the Winter Palace."]
      ]
    },
    {
      answer: "e",
      newWords: 5,
      options: [
        ["a", "Белые ночи бывают в декабре, когда солнце не поднимается.", "Ocurren en junio, cuando el sol casi no se pone.", "They happen in June, when the sun hardly sets."],
        ["b", "В полночь набережная была совсем чёрной.", "Estaba tan clara como durante el día.", "It was as bright as during the day."],
        ["c", "Мария предложила начать прогулку от Эрмитажа и закончить у вокзала.", "El recorrido va de las columnas rostrales al puente Troitsky.", "The walk goes from the Rostral Columns to the Troitsky Bridge."],
        ["d", "Анна сказала, что поэты никогда не писали об этом городе.", "Anna dice exactamente lo contrario: los poetas escribieron mucho sobre él.", "Anna says the opposite: poets wrote a great deal about it."],
        ["e", "В июне белые ночи заменяют темноте свет, поэтому в час ночи Дмитрию казалось, что улица светла как днём, и друзья пошли от Ростральных колонн к Троицкому мосту.", "", ""]
      ]
    },
    {
      answer: "b",
      newWords: 5,
      options: [
        ["a", "Дмитрий сфотографировал сорок фотографий, и все они пропали.", "Fueron cuarenta y ocho y las conserva consigo.", "There were forty-eight and he keeps them with him."],
        ["b", "Утром перед отправлением Дмитрий вернулся к реке, Анна купила книгу о Петре Первом, Мария пригласила их приехать зимой, а в вагоне они продолжали говорить о городе.", "", ""],
        ["c", "Анна обещала привезти друзей из университета.", "Promete traer a sus amigos de la escuela.", "She promises to bring friends from her school."],
        ["d", "Мария посоветовала приезжать только летом.", "Los invita a volver en invierno, cuando la ciudad es distinta.", "She invites them back in winter, when the city is different."],
        ["e", "Поезд ушёл, и в окне не было ничего, кроме крыш.", "También se veía la columna y los tejados de los palacios.", "The column and the palace roofs were also visible."]
      ]
    }
  ],
  finals: [
    {
      ru: "Когда Анна и Дмитрий приехали в Петербург?",
      es: "¿Cuándo llegaron Anna y Dmitry a San Petersburgo?",
      en: "When did Anna and Dmitry arrive in Saint Petersburg?",
      evidence: ["s01", "s03"],
      answer: "b",
      trap: "tiempo",
      newWords: 3,
      options: [
        ["a", "Они приехали в декабре на корабле и сразу пошли в Эрмитаж.", "Llegaron en mayo y en tren; el museo aparece después.", "They came in May by train; the museum comes later."],
        ["b", "Они прибыли весной, в мае, железнодорожным транспортом, и первым делом отправились встречать Марию, которая уже давно живёт в этом городе и хорошо знает все его легенды.", "", ""],
        ["c", "Весной в город приехала только Мария, которая встретила их позже.", "Quienes llegan en mayo son Anna y Dmitry.", "It is Anna and Dmitry who arrive in May."],
        ["d", "Они приехали в мае, но на вокзале их никто не встречал.", "María los esperaba en la estación.", "Maria was waiting for them at the station."],
        ["e", "Поезд пришёл поздно вечером, поэтому прогулка началась ночью.", "No se dice la hora de llegada, pero sí que los recibió María.", "The arrival time is not given, but Maria did meet them."]
      ]
    },
    {
      ru: "Кто встретил их на вокзале?",
      es: "¿Quién los recibió en la estación?",
      en: "Who met them at the station?",
      evidence: ["s03", "s04"],
      answer: "d",
      trap: "persona",
      newWords: 3,
      options: [
        ["a", "На вокзале их встретил Дмитрий, который приехал раньше.", "Dmitry viaja junto con Anna, no los recibe a su llegada.", "Dmitry travels with Anna; he does not meet them on arrival."],
        ["b", "Их встретил экскурсовод из Эрмитажа.", "Fue María, una amiga que vive en la ciudad.", "It was Maria, a friend who lives in the city."],
        ["c", "Никто не встретил их, и они пошли пешком.", "María sí los esperaba en el andén.", "Maria was indeed waiting on the platform."],
        ["d", "Их встретила Мария, давняя жительница города, которая сразу же стала объяснять, с чего начать прогулку и почему Пётр Первый выбрал это место для новой столицы.", "", ""],
        ["e", "Мария встретила их у Эрмитажа, а не на вокзале.", "El encuentro fue en la estación, antes de ir al Hermitage.", "The meeting was at the station, before going to the Hermitage."]
      ]
    },
    {
      ru: "Почему Пётр Первый выбрал место у устья Невы?",
      es: "¿Por qué eligió Pedro I el lugar junto a la desembocadura del Neva?",
      en: "Why did Peter I choose the site by the mouth of the Neva?",
      evidence: ["s05", "s06"],
      answer: "c",
      trap: "lugar",
      newWords: 4,
      options: [
        ["a", "Потому что там уже стоял Зимний дворец.", "El palacio se menciona más tarde, en la plaza.", "The palace is mentioned later, at the square."],
        ["b", "Потому что место было сухим и там не было болота.", "Anna dice que la ciudad se construyó sobre un pantano.", "Anna says the city was built on a swamp."],
        ["c", "Мария пояснила, что река вела к морю и помогала защищаться от нападений, поэтому именно устье Невы стало удобным местом для нового города и будущей столицы.", "", ""],
        ["d", "Потому что река вела на юг, в сторону Москвы.", "El río ofrecía una salida al mar, no un camino hacia Moscú.", "The river led to the sea, not towards Moscow."],
        ["e", "Пётр Первый выбрал это место случайно, без всяких объяснений.", "María da dos razones claras: el mar y la defensa.", "Maria gives two clear reasons: the sea and defence."]
      ]
    },
    {
      ru: "Сколько лет Петербург оставался столицей?",
      es: "¿Cuántos años fue San Petersburgo la capital?",
      en: "How many years was Saint Petersburg the capital?",
      evidence: ["s12", "s13", "s15"],
      answer: "e",
      trap: "numero",
      newWords: 4,
      options: [
        ["a", "Ровно сто лет, как сначала подумал Дмитрий.", "Dmitry se equivocaba: fue casi doscientos años.", "Dmitry was wrong: it was almost two hundred years."],
        ["b", "Триста лет, пока не наступили белые ночи.", "Fue casi doscientos años; las noches blancas no cambiaron esa fecha.", "It was almost two hundred years; white nights did not change that date."],
        ["c", "Двести лет, но столицу никуда не возвращали.", "La capital sí volvió posteriormente a Moscú.", "The capital did later return to Moscow."],
        ["d", "Город никогда не был столицей, только портом.", "Fue capital durante casi doscientos años.", "It was the capital for almost two hundred years."],
        ["e", "По словам Марии, почти два столетия город выполнял роль столицы, пока её не вернули в Москву, а Анна аккуратно внесла дату в блокнот, чтобы потом не запутаться.", "", ""]
      ]
    },
    {
      ru: "Что происходит с мостами вечером?",
      es: "¿Qué ocurre con los puentes por la noche?",
      en: "What happens to the bridges in the evening?",
      evidence: ["s17", "s18", "s22"],
      answer: "a",
      trap: "tiempo",
      newWords: 4,
      options: [
        ["a", "С наступлением темноты мосты поднимают, чтобы суда могли пройти по Неве, поэтому Дворцовый мост разъединяет берега и Анна наблюдает, как между ними проходит корабль в свете фонарей.", "", ""],
        ["b", "Мосты опускают, чтобы трамваи шли по расписанию.", "Los levantan para que pasen los barcos.", "They raise them so that ships can pass."],
        ["c", "Мосты разводят утром, когда начинает светлеть.", "La apertura ocurre por la noche.", "The bridges are opened at night."],
        ["d", "Все мосты закрывают на ремонт, и пешеходы идут по воде.", "No se menciona ninguna reparación.", "No repair work is mentioned."],
        ["e", "Анна видит, что мост не двигается, и уходит.", "Anna ve cómo el puente se levanta y pasa un barco.", "Anna sees the bridge rise and a ship go through."]
      ]
    },
    {
      ru: "Сколько мостов насчитал Дмитрий?",
      es: "¿Cuántos puentes contó Dmitry?",
      en: "How many bridges did Dmitry count?",
      evidence: ["s19", "s20"],
      answer: "c",
      trap: "numero",
      newWords: 4,
      options: [
        ["a", "Сорок мостов, и он проверил каждый из них.", "Dmitry contó solo tres y María habla de más de cuarenta.", "Dmitry counted only three and Maria speaks of over forty."],
        ["b", "Три моста, и Мария подтвердила, что это все мосты города.", "Tres es solo lo que él había contado hasta entonces.", "Three is only what he had counted so far."],
        ["c", "Дмитрий успел сосчитать только три моста, тогда как Мария сказала, что в Петербурге их более сорока, поэтому его счёт был очень далёк от настоящего количества.", "", ""],
        ["d", "Он не считал мосты, а фотографировал фонари.", "Sí contó tres puentes antes de preguntar.", "He did count three bridges before asking."],
        ["e", "Мария насчитала три моста, а Дмитрий сорок.", "Es al revés: Dmitry contó tres y María dijo que había más de cuarenta.", "It is the other way round: Dmitry counted three and Maria said there were over forty."]
      ]
    },
    {
      ru: "Сколько экспонатов хранится в Эрмитаже?",
      es: "¿Cuántos objetos se guardan en el Hermitage?",
      en: "How many exhibits are kept in the Hermitage?",
      evidence: ["s26", "s30", "s31"],
      answer: "b",
      trap: "numero",
      newWords: 5,
      options: [
        ["a", "Меньше ста тысяч, и поэтому за час можно увидеть всё.", "Es más de tres millones y no se puede ver todo en un día.", "It is over three million and cannot all be seen in one day."],
        ["b", "По словам Марии, коллекция Эрмитажа насчитывает свыше трёх миллионов предметов, поэтому друзья решили не спешить и осмотреть лишь несколько залов за первый визит и вернуться назавтра.", "", ""],
        ["c", "Три миллиона, но их легко обойти за один день.", "Aunque hay tres millones, resulta imposible verlo todo en un día.", "Although there are three million, it is impossible to see everything in a day."],
        ["d", "Экспонаты считает Дмитрий, а Мария молчит.", "Es María quien da la cifra.", "It is Maria who gives the number."],
        ["e", "В Эрмитаже есть только картины и часы.", "Hay millones de piezas de muy distintos tipos.", "There are millions of objects of many different kinds."]
      ]
    },
    {
      ru: "Что Дмитрий купил в Эрмитаже?",
      es: "¿Qué compró Dmitry en el Hermitage?",
      en: "What did Dmitry buy at the Hermitage?",
      evidence: ["s32"],
      answer: "d",
      trap: "palabra",
      newWords: 4,
      options: [
        ["a", "Книгу о Петре Первом.", "La compra Anna, no Dmitry.", "Anna buys it, not Dmitry."],
        ["b", "Открытку с Ростральными колоннами.", "La postal mostraba el Palacio de Invierno.", "The postcard showed the Winter Palace."],
        ["c", "Старые часы из зала императриц.", "Dmitry solo miró los relojes, no los compró.", "Dmitry only looked at the clocks; he did not buy them."],
        ["d", "На память о посещении он приобрёл открытку, на которой был изображён Зимний дворец, а не Ростральные колонны или мост, и унёс её домой в своём рюкзаке.", "", ""],
        ["e", "Ничего, потому что у него не было денег.", "Sí compró una postal.", "He did buy a postcard."]
      ]
    },
    {
      ru: "Когда в Петербурге бывают белые ночи?",
      es: "¿Cuándo ocurren las noches blancas en San Petersburgo?",
      en: "When do the white nights occur in Saint Petersburg?",
      evidence: ["s33", "s34"],
      answer: "a",
      trap: "tiempo",
      newWords: 4,
      options: [
        ["a", "В июне солнце почти не скрывается за горизонтом, и даже в час ночи улицы остаются светлыми, поэтому Дмитрий с удивлением сравнивает ночное освещение с дневным.", "", ""],
        ["b", "В декабре, когда солнце поднимается очень поздно.", "Ocurren en junio, no en diciembre.", "They occur in June, not in December."],
        ["c", "В час ночи было темнее, чем днём.", "Al contrario, había tanta luz como de día.", "On the contrary, it was as bright as day."],
        ["d", "Белые ночи продолжаются весь год.", "El relato las sitúa en junio.", "The story places them in June."],
        ["e", "Дмитрий не заметил свет, потому что спал.", "Está caminando y comenta lo claro que está.", "He is walking and commenting on how bright it is."]
      ]
    },
    {
      ru: "Откуда они начали ночную прогулку?",
      es: "¿Desde dónde empezaron el paseo nocturno?",
      en: "Where did they start the night walk?",
      evidence: ["s36", "s38"],
      answer: "e",
      trap: "direccion",
      newWords: 4,
      options: [
        ["a", "От Зимнего дворца до Эрмитажа.", "Fue desde las columnas rostrales hasta el puente Troitsky.", "It was from the Rostral Columns to the Troitsky Bridge."],
        ["b", "От вокзала до Дворцовой площади.", "La plaza y la estación pertenecen a momentos anteriores.", "The square and the station belong to earlier moments."],
        ["c", "От Троицкого моста обратно к колоннам.", "El recorrido fue en sentido contrario.", "They walked in the opposite direction."],
        ["d", "Они не гуляли, а сели в автобус.", "Caminaron por la orilla del río.", "They walked along the riverbank."],
        ["e", "Мария предложила начать маршрут у Ростральных колонн и двигаться вдоль набережной до Троицкого моста, откуда открывался вид на реку и на освещённые фонари внизу под ногами.", "", ""]
      ]
    },
    {
      ru: "Кого они встретили на мосту?",
      es: "¿A quién encontraron en el puente?",
      en: "Who did they meet on the bridge?",
      evidence: ["s39", "s40"],
      answer: "c",
      trap: "persona",
      newWords: 4,
      options: [
        ["a", "Экскурсовода из Эрмитажа.", "Fue un pintor que dibujaba el paisaje.", "It was a painter sketching the view."],
        ["b", "Марию, которая забыла ключи.", "María caminaba con ellos.", "Maria was walking with them."],
        ["c", "На Троицком мосту к ним попался художник, который рисовал тот же ночной пейзаж с водой и отражениями, и Анна поняла, почему об этом городе писали столько стихов.", "", ""],
        ["d", "Полицейского, который запретил рисовать.", "Nadie prohibió dibujar.", "Nobody forbade drawing."],
        ["e", "Художника, рисовавшего портрет Анны.", "El artista dibujaba el paisaje, no un retrato.", "The artist was drawing the landscape, not a portrait."]
      ]
    },
    {
      ru: "Сколько фотографий получилось у Дмитрия?",
      es: "¿Cuántas fotos salieron a Dmitry?",
      en: "How many photographs did Dmitry end up with?",
      evidence: ["s46"],
      answer: "b",
      trap: "numero",
      newWords: 4,
      options: [
        ["a", "Сорок, как и мостов в городе.", "Hay más de cuarenta puentes; las fotos fueron cuarenta y ocho.", "There are over forty bridges; the photos numbered forty-eight."],
        ["b", "Перед самой поездкой он пересчитал снимки на станции и насчитал сорок восемь штук, столько же, сколько разговоров и впечатлений осталось у них в памяти об этом городе.", "", ""],
        ["c", "Восемь, по числу прогулок.", "Fueron cuarenta y ocho fotografías.", "There were forty-eight photographs."],
        ["d", "Он не фотографировал, а только покупал открытки.", "Sí tomó fotos y las contó en el andén.", "He did take photos and counted them on the platform."],
        ["e", "Фотографии остались в гостинице.", "Las llevaba consigo cuando las contó.", "He had them with him when he counted them."]
      ]
    }
  ]
});
