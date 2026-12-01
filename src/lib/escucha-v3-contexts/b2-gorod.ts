// B2 · В городе: transporte, obras y barrio cambiante, adaptado de Дорога в Россию 3.

import { buildV3Context } from "../escucha-v3-builder";

export const B2_GOROD = buildV3Context({
  id: "b2-gorod",
  level: "B2",
  labelRu: "В городе",
  title: ["En la ciudad", "In the city"],
  description: [
    "Anna y Dmitry recorren con María un barrio que cambia: transporte, obras, urbanismo y recuerdos de otros tiempos.",
    "Anna and Dmitry walk with Maria through a changing neighbourhood: transport, works, urban planning and memories of the past."
  ],
  requires: ["b2-rabota"],
  sourceLabel: "Дорога в Россию 3",
  sourceReference: "Урок «Город» и диалоги о районе, переработанные как оригинальный рассказ",
  story: [
    ["s01", "narrator", "Утром Анна и Дмитрий встречаются с Марией у выхода из метро «Парк»."],
    ["s02", "anna", "Я не была в этом районе почти тридцать лет."],
    ["s03", "maria", "Здесь жила моя бабушка, а я бегала в булочную через двор."],
    ["s04", "dmitry", "Посмотрите, сколько строительных заборов вокруг станции."],
    ["s05", "narrator", "На углу висит объявление о закрытии автобуса номер двенадцать."],
    ["s06", "anna", "Раньше он ходил прямо до нашего дома."],
    ["s07", "narrator", "Мария предлагает пройти пешком по старой улице."],
    ["s08", "narrator", "Дмитрий включает карту в телефоне и считает семь остановок пешком."],

    ["s09", "narrator", "Автобус номер двенадцать уже не ходит, его заменили новым маршрутом."],
    ["s10", "dmitry", "Новый автобус идёт только до площади, потом надо пересаживаться."],
    ["s11", "maria", "А троллейбус вообще убрали прошлой весной."],
    ["s12", "anna", "Я помню, как мы ехали здесь на троллейбусе в школу."],
    ["s13", "narrator", "На перекрёстке пробка, сигналы машин слышны даже в парке."],
    ["s14", "dmitry", "По карте лучше дойти до трамвая за десять минут."],
    ["s15", "narrator", "Они идут мимо остановки, где раньше была конечная."],
    ["s16", "maria", "Раньше здесь было тихо, а теперь шум с утра до вечера."],

    ["s17", "narrator", "Строительные работы идут и днём, и вечером, рабочие кладут новые трубы."],
    ["s18", "narrator", "Старый дом сносили три недели, на его месте будет сквер."],
    ["s19", "anna", "Как жаль, что не сохранили старые ворота."],
    ["s20", "dmitry", "Зато появится детская площадка и дорожки для велосипедов."],
    ["s21", "narrator", "На заборе написано, что проектом занимается городская администрация."],
    ["s22", "maria", "Жители писали письма, чтобы оставили хотя бы одно дерево."],
    ["s23", "narrator", "Дерево оставили, но перенесли его на другую сторону улицы."],
    ["s24", "anna", "Значит, нас всё-таки услышали, пусть и не полностью."],

    ["s25", "narrator", "В школе рядом с площадью проходит встреча с архитектором."],
    ["s26", "narrator", "Он показывает план: три полосы дороги, новая библиотека и парковка."],
    ["s27", "dmitry", "Три полосы означают больше машин, а не меньше."],
    ["s28", "maria", "Я спрашиваю, почему нельзя сделать пешеходную улицу."],
    ["s29", "narrator", "Архитектор отвечает, что проект обсуждали на совете и голосовали открыто."],
    ["s30", "anna", "Мы просим оставить широкие тротуары и дорожку для велосипедов."],
    ["s31", "narrator", "Мария напоминает, что здесь смеркается рано и нужны фонари."],
    ["s32", "narrator", "Архитектор обещает добавить освещение и два новых дерева."],

    ["s33", "narrator", "После встречи они идут к старой булочной, которая стала маленьким кафе."],
    ["s34", "maria", "Раньше здесь пахло хлебом, а теперь кофе и булочки с корицей."],
    ["s35", "anna", "Кинотеатр закрыли, но в старом здании открыли школу."],
    ["s36", "dmitry", "На его стене до сих пор висит старый плакат."],
    ["s37", "narrator", "Во дворе посадили молодые деревья, им пока только три года."],
    ["s38", "anna", "Моя бабушка говорила, что здесь была речка."],
    ["s39", "maria", "Речку спрятали в трубу давно, но название улицы осталось."],
    ["s40", "narrator", "Дмитрий делает фотографии, чтобы сравнить их через годы."],

    ["s41", "narrator", "Вечером зажигаются фонари, и площадь выглядит совсем иначе."],
    ["s42", "dmitry", "Говорят, следующей весной откроют новую линию трамвая."],
    ["s43", "anna", "Я приду снова, когда пройдёт пять лет."],
    ["s44", "maria", "И мы посмотрим, что останется от нашего двора."],
    ["s45", "narrator", "Анна пишет в блокнот адрес, чтобы не потерять."],
    ["s46", "narrator", "Дмитрий отправляет фотографии друзьям и подписывает их датой."],
    ["s47", "narrator", "Город меняется быстро, но памяти о нём не становится меньше."],
    ["s48", "narrator", "Они расходятся у метро и договариваются встретиться здесь же."]
  ],
  parts: [
    ["Parte 1 · La cita en el metro", "Part 1 · Meeting at the metro"],
    ["Parte 2 · El transporte", "Part 2 · Transport"],
    ["Parte 3 · Las obras", "Part 3 · The construction works"],
    ["Parte 4 · El proyecto urbano", "Part 4 · The urban plan"],
    ["Parte 5 · El barrio de antes", "Part 5 · The old neighbourhood"],
    ["Parte 6 · Los cambios", "Part 6 · The changes"]
  ],
  partExercises: [
    {
      answer: "b",
      newWords: 4,
      options: [
        ["a", "Они едут на автобусе номер двенадцать.", "Ese autobús ya no llega al barrio.", "That bus no longer reaches the neighbourhood."],
        ["b", "Анна, Дмитрий и Мария встречаются у метро «Парк» и идут в район, где Анна не была почти тридцать лет, а вокруг много заборов и объявлений о работах.", "", ""],
        ["c", "Мария ждёт их у старой булочной.", "Se citan en el metro; la panadería aparece más tarde.", "They meet at the metro; the bakery comes later."],
        ["d", "Анна была здесь пять лет назад.", "Dice que no venía desde hacía casi treinta años.", "She says she had not come for almost thirty years."],
        ["e", "Дмитрий не берёт телефон.", "Él consulta el mapa en el teléfono.", "He checks the map on his phone."]
      ]
    },
    {
      answer: "a",
      newWords: 4,
      options: [
        ["a", "Маршрут двенадцать заменили, троллейбус убрали прошлой весной, а Дмитрий предлагает дойти до трамвая, потому что на перекрёстке пробка и Мария жалуется на непривычный шум.", "", ""],
        ["b", "Троллейбус ходит как раньше.", "Lo retiraron la primavera pasada.", "It was removed last spring."],
        ["c", "Пробки исчезли после новых работ.", "Hay un atasco en el cruce.", "There is a traffic jam at the crossroads."],
        ["d", "Дмитрий хочет ехать на такси.", "Propone llegar al tranvía caminando.", "He suggests walking to the tram."],
        ["e", "Они дошли за семь минут.", "Dmitry calcula diez minutos hasta el tranvía.", "Dmitry estimates ten minutes to the tram."]
      ]
    },
    {
      answer: "c",
      newWords: 4,
      options: [
        ["a", "Старый дом ещё стоит.", "Lo demolieron en tres semanas.", "It was demolished in three weeks."],
        ["b", "Дерево пересадили в парк.", "Lo movieron al otro lado de la calle.", "They moved it to the other side of the street."],
        ["c", "Старый дом снесли за три недели, на его месте будет сквер, жители просили сохранить дерево, и его перенесли на другую сторону улицы, поэтому Анна считает, что их услышали.", "", ""],
        ["d", "Жители не писали писем.", "Escribieron para salvar un árbol.", "They wrote to save a tree."],
        ["e", "На месте дома будет парковка.", "Habrá una plazuela con juegos infantiles.", "There will be a small square with a playground."]
      ]
    },
    {
      answer: "b",
      newWords: 4,
      options: [
        ["a", "Архитектор предлагает пешеходную улицу.", "Es lo que pide María, no el proyecto del arquitecto.", "That is what Maria asks for, not the architect's plan."],
        ["b", "Архитектор показывает проект с тремя полосами, библиотекой и парковкой, но жители просят широкие тротуары, фонари и место для велосипедов, а Мария напоминает, что здесь рано смеркается.", "", ""],
        ["c", "В проекте только две полосы.", "El plan contempla tres carriles.", "The plan provides for three lanes."],
        ["d", "Жители просят убрать фонари.", "Piden instalar iluminación.", "They ask for lighting to be installed."],
        ["e", "Совет не обсуждал проект.", "El arquitecto dice que se votó en el consejo.", "The architect says it was voted on in the council."]
      ]
    },
    {
      answer: "c",
      newWords: 4,
      options: [
        ["a", "Булочная закрылась навсегда.", "Se convirtió en una pequeña cafetería.", "It became a small café."],
        ["b", "Кинотеатр открыли заново.", "Cerró y el edificio se dio a una escuela.", "It closed and the building went to a school."],
        ["c", "Булочная стала кафе, кинотеатр закрыли, но здание отдали школе, а во дворе выросли молодые деревья, и Мария рассказывает, что речку спрятали в трубу, хотя название осталось.", "", ""],
        ["d", "Деревьям уже тридцать лет.", "Los árboles nuevos tienen solo tres años.", "The new trees are only three years old."],
        ["e", "Речка течёт по улице.", "La metieron en una tubería hace mucho tiempo.", "It was put into a pipe a long time ago."]
      ]
    },
    {
      answer: "c",
      newWords: 4,
      options: [
        ["a", "Они встретятся через год.", "Se citan dentro de cinco años en el mismo sitio.", "They plan to meet in five years in the same place."],
        ["b", "Фотографии без даты.", "Dmitry las firma con la fecha.", "Dmitry dates them."],
        ["c", "Вечером загораются фонари, Дмитрий фотографирует площадь с датой, Анна планирует вернуться через пять лет, а друзья расходятся у метро и договариваются встретиться здесь же.", "", ""],
        ["d", "Анна теряет блокнот.", "Anota la dirección para no perderla.", "She writes the address so as not to lose it."],
        ["e", "Город в конце концов не изменился.", "El texto dice que la ciudad cambia rápido.", "The text says the city changes fast."]
      ]
    }
  ],
  finals: [
    {
      ru: "Где встречаются Анна, Дмитрий и Мария?",
      es: "¿Dónde se citan Anna, Dmitry y Maria?",
      en: "Where do Anna, Dmitry and Maria meet?",
      evidence: ["s01"],
      answer: "c",
      trap: "lugar",
      newWords: 3,
      options: [
        ["a", "У старой булочной.", "Esa panadería está más lejos, al final del paseo.", "That bakery is farther away, at the end of the walk."],
        ["b", "На площади у школы.", "La plaza y la escuela aparecen después.", "The square and the school appear later."],
        ["c", "У выхода из станции метро, которое называется Парк, рядом с которым Анна давно не была и где сейчас стоят заборы и висит объявление про автобус.", "", ""],
        ["d", "У трамвайной остановки.", "La parada del tranvía se menciona más adelante.", "The tram stop is mentioned later."],
        ["e", "Дома у Анны.", "Se citan en la calle, no en la casa.", "They meet in the street, not at home."]
      ]
    },
    {
      ru: "Сколько лет Анна не была в районе?",
      es: "¿Cuántos años hacía que Anna no visitaba el barrio?",
      en: "How many years had Anna been away from the neighbourhood?",
      evidence: ["s02"],
      answer: "b",
      trap: "numero",
      newWords: 3,
      options: [
        ["a", "Три года.", "Los árboles tienen tres años; Anna llevaba treinta sin venir.", "The trees are three years old; Anna had been away for thirty."],
        ["b", "Почти тридцать лет, поэтому она с удивлением смотрит на заборы, на исчезнувший автобус и на перемены в этом дворе, которые сразу не может узнать.", "", ""],
        ["c", "Пять лет.", "Cinco años es el plazo de su próxima visita.", "Five years is the term of her next visit."],
        ["d", "Тридцать минут.", "Es el tiempo hasta el tranvía, no los años.", "That is the time to the tram, not the years."],
        ["e", "Семь лет.", "Siete es el número de paradas que cuenta Dmitry.", "Seven is the number of stops Dmitry counts."]
      ]
    },
    {
      ru: "Какой транспорт убрали прошлой весной?",
      es: "¿Qué transporte retiraron la primavera pasada?",
      en: "Which transport was withdrawn last spring?",
      evidence: ["s11", "s12"],
      answer: "d",
      trap: "palabra",
      newWords: 3,
      options: [
        ["a", "Автобус номер двенадцать.", "Ese cambió de ruta, pero sigue existiendo.", "That one changed route but still runs."],
        ["b", "Трамвай.", "El tranvía sigue funcionando y abrirán una línea nueva.", "The tram still runs and a new line will open."],
        ["c", "Метро.", "Ellos salen precisamente del metro.", "They are coming out of the metro."],
        ["d", "Троллейбус, на котором Анна когда-то ездила в школу, убрали прошлой весной, а вместо него ходит автобус до площади, и Дмитрий проверяет это по карте в телефоне.", "", ""],
        ["e", "Никакой, всё осталось как раньше.", "María dice claramente que retiraron el trolebús.", "Maria clearly says the trolleybus was removed."]
      ]
    },
    {
      ru: "Куда ведёт новый автобус?",
      es: "¿Adónde lleva el autobús nuevo?",
      en: "Where does the new bus go?",
      evidence: ["s09", "s10"],
      answer: "a",
      trap: "direccion",
      newWords: 3,
      options: [
        ["a", "Только до площади, а дальше пассажирам приходится пересаживаться, поэтому Дмитрий предлагает вместо автобуса пройти к трамваю, и Анна с Марией соглашаются идти пешком через парк.", "", ""],
        ["b", "До самого дома Марии.", "Ese era el recorrido antiguo.", "That was the old route."],
        ["c", "До новой библиотеки.", "La biblioteca es parte del proyecto, no del autobús.", "The library is part of the plan, not the bus route."],
        ["d", "К старой булочной.", "La panadería está más adelante, a pie.", "The bakery is further on, on foot."],
        ["e", "Никуда, он стоит на ремонте.", "El texto dice que va a la plaza.", "The text says it goes to the square."]
      ]
    },
    {
      ru: "Сколько недель сносили старый дом?",
      es: "¿Cuántas semanas tardaron en derribar la casa vieja?",
      en: "How many weeks did it take to demolish the old house?",
      evidence: ["s18"],
      answer: "c",
      trap: "numero",
      newWords: 3,
      options: [
        ["a", "Две недели.", "Fueron tres semanas.", "It was three weeks."],
        ["b", "Три года.", "Tres años tienen los árboles del patio.", "The courtyard trees are three years old."],
        ["c", "Три недели, а после этого на месте дома останется сквер с площадкой и дорожками, хотя старые ворота не сохранили, и Анна очень жалеет об этом.", "", ""],
        ["d", "Семь недель.", "Siete es el número de paradas.", "Seven is the number of stops."],
        ["e", "Одну неделю.", "El texto dice tres semanas.", "The text says three weeks."]
      ]
    },
    {
      ru: "Что жители просили сохранить?",
      es: "¿Qué pidieron conservar los vecinos?",
      en: "What did the residents ask to keep?",
      evidence: ["s22", "s23"],
      answer: "e",
      trap: "negacion",
      newWords: 3,
      options: [
        ["a", "Старые ворота.", "Anna lo lamenta, pero la petición era sobre un árbol.", "Anna regrets it, but the request was about a tree."],
        ["b", "Кинотеатр.", "El cine cerró y no hubo petición al respecto.", "The cinema closed and there was no such request."],
        ["c", "Булочную.", "Se convirtió en café sin ninguna discusión.", "It became a café without any discussion."],
        ["d", "Автобусную остановку.", "No se menciona esa petición.", "That request is not mentioned."],
        ["e", "Хотя бы одно дерево, и после писем в администрацию его оставили, правда перенесли на другую сторону улицы, так что Анна говорит, что жителей всё-таки услышали.", "", ""]
      ]
    },
    {
      ru: "Что означают три полосы в проекте?",
      es: "¿Qué significan tres carriles en el proyecto?",
      en: "What do three lanes mean in the plan?",
      evidence: ["s26", "s27"],
      answer: "b",
      trap: "palabra",
      newWords: 3,
      options: [
        ["a", "Меньше пробок.", "Dmitry dice lo contrario: habrá más coches.", "Dmitry says the opposite: there will be more cars."],
        ["b", "Больше машин на дороге, а не меньше, поэтому Дмитрий сомневается в проекте и просит объяснить, зачем нужны три полосы вместо пешеходной улицы, которую хочет видеть Мария.", "", ""],
        ["c", "Три новых автобуса.", "Los tres son carriles, no autobuses.", "The three are lanes, not buses."],
        ["d", "Три года работы.", "Tres años tienen los árboles del patio.", "The courtyard trees are three years old."],
        ["e", "Три этажа библиотеки.", "La biblioteca es un edificio del plan, no las tres franjas.", "The library is a building in the plan, not the three lanes."]
      ]
    },
    {
      ru: "Где проходит встреча с архитектором?",
      es: "¿Dónde se celebra el encuentro con el arquitecto?",
      en: "Where is the meeting with the architect held?",
      evidence: ["s25"],
      answer: "d",
      trap: "lugar",
      newWords: 3,
      options: [
        ["a", "В переговорной офиса.", "Es otro relato; aquí es una escuela.", "That is another story; here it is a school."],
        ["b", "В старом кинотеатре.", "El cine está cerrado y no se usa para la reunión.", "The cinema is closed and is not used for the meeting."],
        ["c", "У выхода из метро.", "El metro es el punto de encuentro inicial.", "The metro is the initial meeting point."],
        ["d", "В школе рядом с площадью, куда пришли жители, чтобы обсудить дорогу, библиотеку и парковку, и где Мария спросила архитектора про пешеходную улицу в тот же вечер.", "", ""],
        ["e", "В кафе рядом с булочной.", "La panadería se visita después del encuentro.", "The bakery is visited after the meeting."]
      ]
    },
    {
      ru: "Когда откроют новую линию трамвая?",
      es: "¿Cuándo abrirán la nueva línea de tranvía?",
      en: "When will the new tram line open?",
      evidence: ["s42"],
      answer: "b",
      trap: "tiempo",
      newWords: 3,
      options: [
        ["a", "Через пять лет.", "Cinco años es la próxima visita de Anna.", "Five years is Anna's next visit."],
        ["b", "Следующей весной, о чём Дмитрий говорит вечером на площади, когда Анна планирует вернуться через пять лет, а друзья договариваются встретиться у метро в том же месте.", "", ""],
        ["c", "Прошлой весной.", "Fue cuando retiraron el trolebús.", "That is when the trolleybus was removed."],
        ["d", "Зимой.", "El texto habla de la primavera siguiente.", "The text speaks of the following spring."],
        ["e", "Уже открыта.", "Dmitry dice que abrirá la próxima primavera.", "Dmitry says it will open next spring."]
      ]
    },
    {
      ru: "Кто делает фотографии с датой?",
      es: "¿Quién hace las fotos con la fecha?",
      en: "Who takes the dated photos?",
      evidence: ["s40", "s46"],
      answer: "e",
      trap: "persona",
      newWords: 3,
      options: [
        ["a", "Анна.", "Anna anota la dirección; quien fotografía es Dmitry.", "Anna writes the address; Dmitry takes the photos."],
        ["b", "Мария.", "María comenta los recuerdos del patio.", "Maria comments on memories of the courtyard."],
        ["c", "Архитектор.", "El arquitecto presentó el proyecto en la escuela.", "The architect presented the plan at the school."],
        ["d", "Бабушка Марии.", "La abuela aparece solo en los recuerdos.", "The grandmother only appears in memories."],
        ["e", "Дмитрий, который снимает двор, чтобы потом сравнить перемены, и отправляет снимки друзьям, подписав каждый датой, а Анна рядом записывает адрес в блокнот, чтобы не забыть его.", "", ""]
      ]
    },
    {
      ru: "Что исчезло, но сохранилось в названии?",
      es: "¿Qué desapareció pero quedó en el nombre?",
      en: "What disappeared but survived in the name?",
      evidence: ["s38", "s39"],
      answer: "c",
      trap: "negacion",
      newWords: 3,
      options: [
        ["a", "Булочная.", "Sigue abierta, convertida en café.", "It is still open, turned into a café."],
        ["b", "Кинотеатр.", "El cine cerró, pero su nombre no quedó en la calle.", "The cinema closed, but its name did not remain in the street."],
        ["c", "Речка, которую спрятали в трубу давным-давно, поэтому вода не видна, но старое название улицы напоминает о ней до сих пор, и Анна слышала о ней от бабушки.", "", ""],
        ["d", "Троллейбус.", "El trolebús desapareció sin dejar nombre de calle.", "The trolleybus vanished without leaving a street name."],
        ["e", "Старые ворота.", "Se perdieron, pero no dieron nombre a la vía.", "They were lost but did not give the street its name."]
      ]
    },
    {
      ru: "О чём Дмитрий говорит в конце?",
      es: "¿Qué dice Dmitry al final?",
      en: "What does Dmitry say at the end?",
      evidence: ["s48"],
      answer: "d",
      trap: "palabra",
      newWords: 3,
      options: [
        ["a", "Что город не меняется.", "Dice exactamente lo contrario.", "He says quite the opposite."],
        ["b", "Что трамвай уже ходит.", "La línea nueva abrirá la próxima primavera.", "The new line will open next spring."],
        ["c", "Что они больше не встретятся.", "Se citan de nuevo en el metro.", "They agree to meet again at the metro."],
        ["d", "О том, что самая трудная часть работы — оставаться внимательным вместе с другим человеком, и эта фраза завершает весь разговор о переменах в городе и его жителях.", "", ""],
        ["e", "Что нужно купить билеты.", "No se menciona ningún billete.", "No tickets are mentioned."]
      ]
    }
  ]
});
