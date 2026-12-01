// B1 · В путешествии: equipaje, tren, hotel, excursión y mapa, con un
// pronóstico del tiempo que obliga a cambiar los planes. Inspirado en
// Дорога в Россию 2–3.

import { buildV3Context } from "../escucha-v3-builder";

export const B1_PUTESHESTVIE = buildV3Context({
  id: "b1-puteshestvie",
  level: "B1",
  labelRu: "В путешествии",
  title: ["De viaje", "Travelling"],
  description: [
    "Anna y Dmitry viajan en tren con mucho equipaje; María les espera en el hotel y una predicción equivocada transforma la excursión.",
    "Anna and Dmitry travel by train with heavy luggage; Maria meets them at the hotel and a wrong forecast changes their excursion."
  ],
  requires: ["b1-teatr"],
  sourceLabel: "Дорога в Россию, выпуски 2 и 3",
  sourceReference: "Unidades sobre viajes y ciudades, adaptadas como relato original",
  story: [
    ["s01", "narrator", "Анна и Дмитрий собрали чемоданы и поехали на вокзал ранним утром."],
    ["s02", "dmitry", "Я взял два чемодана, но твой рюкзак тоже придётся нести."],
    ["s03", "anna", "В рюкзаке лежат карта, вода и моя старая куртка."],
    ["s04", "narrator", "Поезд отправлялся в девять часов с первого пути."],
    ["s05", "narrator", "На перроне было много людей, и Дмитрий искал вагон."],
    ["s06", "anna", "Наши места в третьем вагоне, у окна."],
    ["s07", "dmitry", "Хорошо, я поставлю чемоданы на верхнюю полку."],
    ["s08", "narrator", "Поезд тронулся, и город остался за окном."],

    ["s09", "narrator", "В вагоне Анна развернула карту и показала Дмитрию маршрут."],
    ["s10", "anna", "Здесь будет город, где мы остановимся на две ночи."],
    ["s11", "dmitry", "Я слышал по радио, что завтра пойдёт дождь."],
    ["s12", "narrator", "Анна посмотрела на небо за окном и покачала головой."],
    ["s13", "anna", "Синоптики обещали солнце, но у них часто бывает ошибка."],
    ["s14", "narrator", "Дмитрий достал телефон и снова проверил прогноз."],
    ["s15", "dmitry", "Теперь говорят о сильном ветре и дожде после обеда."],
    ["s16", "narrator", "Они решили пока не менять планы."],

    ["s17", "narrator", "Поезд прибыл в город поздно вечером, когда уже темнело."],
    ["s18", "narrator", "У выхода из вокзала их встретила Мария."],
    ["s19", "maria", "Я забронировала для вас номер в небольшой гостинице."],
    ["s20", "anna", "Спасибо, мы с Дмитрием долго искали гостиницу в темноте."],
    ["s21", "dmitry", "Номер на третьем этаже, окна выходят во двор."],
    ["s22", "narrator", "Портье помог внести чемоданы и выдал ключи."],
    ["s23", "maria", "Завтра утром мы встретимся здесь и пойдём на экскурсию."],
    ["s24", "narrator", "Анна повесила мокрую куртку на спинку стула."],

    ["s25", "narrator", "Утром группа собралась у входа в гостиницу."],
    ["s26", "dmitry", "Гид сказал, что экскурсия начнётся с площади."],
    ["s27", "anna", "Я взяла карту, чтобы не заблудиться в старом городе."],
    ["s28", "maria", "По радио передали, что дождь начнётся раньше, чем думали."],
    ["s29", "narrator", "Небо потемнело, и первые капли упали на асфальт."],
    ["s30", "dmitry", "Нужно менять маршрут, музей под открытым небом не подойдёт."],
    ["s31", "anna", "Мы пойдём в городской музей, он рядом с площадью."],
    ["s32", "narrator", "Гид согласился, и группа пошла по другой улице."],

    ["s33", "narrator", "В музее было тихо, и посетителей оказалось немного."],
    ["s34", "maria", "Здесь даже интереснее, чем на улице, честно говоря."],
    ["s35", "dmitry", "Я сначала расстроился из-за дождя, но теперь рад."],
    ["s36", "anna", "Экскурсия внутри здания спасла наш день."],
    ["s37", "narrator", "После музея они вышли на площадь, дождь уже закончился."],
    ["s38", "dmitry", "Смотрите, на карте есть маленькая кофейня за углом."],
    ["s39", "narrator", "Они зашли туда и заказали горячий чай."],
    ["s40", "maria", "Прогноз снова ошибся: солнце появилось к вечеру."],

    ["s41", "narrator", "Вечером они вернулись в гостиницу и разложили вещи по шкафу."],
    ["s42", "dmitry", "Завтра мы уедем раньше, потому что поезд отправляется в семь."],
    ["s43", "anna", "Я положу карту в рюкзак, она нам ещё пригодится."],
    ["s44", "maria", "Вот вам сувенир, он напомнит об этой поездке."],
    ["s45", "anna", "Мы обязательно приедем снова, но возьмём зонт."],
    ["s46", "narrator", "Утром портье вызвал такси, и они уехали на вокзал."],
    ["s47", "dmitry", "Чемоданы тяжёлые, но мы успеваем."],
    ["s48", "narrator", "В поезде Анна снова открыла карту и наметила новый маршрут."]
  ],
  parts: [
    ["Parte 1 · Equipaje y tren", "Part 1 · Luggage and train"],
    ["Parte 2 · El mapa y el pronóstico", "Part 2 · The map and the forecast"],
    ["Parte 3 · Llegada al hotel", "Part 3 · Arrival at the hotel"],
    ["Parte 4 · Cambio de excursión", "Part 4 · Changing the excursion"],
    ["Parte 5 · Un museo inesperado", "Part 5 · An unexpected museum"],
    ["Parte 6 · Regreso y nuevos planes", "Part 6 · Return and new plans"]
  ],
  partExercises: [
    {
      answer: "a",
      newWords: 4,
      options: [
        ["a", "Анна и Дмитрий выехали утром, захватив чемоданы и рюкзак с картой, и заняли места у окна в третьем вагоне.", "", ""],
        ["b", "Они отправились в путь вечером, когда стемнело.", "Salieron de mañana temprano.", "They left early in the morning."],
        ["c", "Рюкзак с вещами остался дома.", "Anna lo llevaba y guardaba en él el mapa y el agua.", "Anna carried it with the map and water inside."],
        ["d", "Их места были в первом вагоне.", "Eran del tercer coche.", "They were in the third carriage."],
        ["e", "Поезд ушёл в десять часов.", "Salía a las nueve.", "It left at nine."]
      ]
    },
    {
      answer: "d",
      newWords: 4,
      options: [
        ["a", "Синоптики обещали дождь с раннего утра.", "Primero anunciaron sol y luego lluvia por la tarde.", "First they promised sun and then rain in the afternoon."],
        ["b", "Анна не взяла карту в дорогу.", "La desplegó en el vagón para ver la ruta.", "She unfolded it on the train to see the route."],
        ["c", "Они сразу изменили маршрут.", "Decidieron esperar antes de cambiar nada.", "They decided to wait before changing anything."],
        ["d", "В пути Анна изучала маршрут по карте, а Дмитрий дважды проверял прогноз и выяснил, что после обеда ждут ветер и дождь.", "", ""],
        ["e", "Дмитрий слушал в вагоне музыку.", "Escuchó el pronóstico por la radio.", "He listened to the weather report on the radio."]
      ]
    },
    {
      answer: "c",
      newWords: 4,
      options: [
        ["a", "Они искали гостиницу при свете дня.", "Llegaron de noche, cuando ya oscurecía.", "They arrived at night, when it was getting dark."],
        ["b", "Мария не пришла на вокзал.", "Fue ella quien les esperó a la salida.", "She was the one waiting at the exit."],
        ["c", "Поздно вечером их встретила Мария, которая заранее забронировала номер, и портье помог внести тяжёлые чемоданы в небольшую гостиницу на третий этаж.", "", ""],
        ["d", "Ключи им не выдали.", "El portero se los entregó.", "The porter handed them the keys."],
        ["e", "Окна номера выходили на улицу.", "Daban al patio.", "They faced the courtyard."]
      ]
    },
    {
      answer: "b",
      newWords: 5,
      options: [
        ["a", "Экскурсия началась на площади, как и планировали.", "El plan cambió antes de empezar.", "The plan changed before it began."],
        ["b", "Утром стало ясно, что дождь пойдёт ещё до обеда, и группа по совету Дмитрия заменила музей под открытым небом на городской музей.", "", ""],
        ["c", "Гид отказался менять маршрут.", "El guía aceptó la propuesta.", "The guide agreed to the change."],
        ["d", "Они заблудились в старом городе.", "Llevaron el mapa y no se perdieron.", "They had the map and did not get lost."],
        ["e", "Дождь начался только вечером.", "Empezó por la mañana, antes de la visita.", "It started in the morning, before the tour."]
      ]
    },
    {
      answer: "e",
      newWords: 4,
      options: [
        ["a", "В музее было много народу и очень шумно.", "Estaba tranquilo y con pocos visitantes.", "It was quiet and had few visitors."],
        ["b", "Дмитрий всё время жалел о дожде.", "Al principio se enfadó, pero al final estaba contento.", "At first he was upset, but in the end he was glad."],
        ["c", "Дождь закончился только ночью.", "Ya había cesado al salir del museo.", "It had stopped when they left the museum."],
        ["d", "Они заказали кофе внутри музея.", "Tomaron té en una cafetería después.", "They had tea in a café afterwards."],
        ["e", "В музее оказалось тихо и интересно, дождь к выходу закончился, а Дмитрий признался, что сначала расстроился, но теперь доволен.", "", ""]
      ]
    },
    {
      answer: "a",
      newWords: 3,
      options: [
        ["a", "На следующий день они уехали раньше обычного, но Анна сохранила карту и в поезде вместе с Дмитрием наметила новый маршрут.", "", ""],
        ["b", "Они остались в городе ещё на неделю.", "Se fueron al día siguiente.", "They left the next day."],
        ["c", "Чемоданы были почти пустыми.", "Dmitry dijo que pesaban mucho.", "Dmitry said they were heavy."],
        ["d", "Мария уехала вместе с ними.", "Solo fue a despedirlos y les dio un recuerdo.", "She only came to say goodbye and gave them a souvenir."],
        ["e", "Анна выбросила свою карту.", "La guardó en la mochila para otra vez.", "She put it in her rucksack for later."]
      ]
    }
  ],
  finals: [
    {
      ru: "Куда Анна и Дмитрий поехали ранним утром?",
      es: "¿Adónde fueron Anna y Dmitry de madrugada?",
      en: "Where did Anna and Dmitry go early in the morning?",
      evidence: ["s01", "s03"],
      answer: "a",
      trap: "lugar",
      newWords: 2,
      options: [
        ["a", "Они отправились на вокзал, чтобы сесть в поезд: чемоданы были уже собраны, а рюкзак с картой был у Анны.", "", ""],
        ["b", "В театр.", "El teatro aparece en el contexto anterior.", "The theatre belongs to the previous context."],
        ["c", "В городской музей.", "El museo aparece ya en el viaje.", "The museum comes later in the journey."],
        ["d", "На рынок.", "No se menciona ningún mercado.", "No market is mentioned."],
        ["e", "К бабушке.", "La abuela no sale en este relato.", "Grandmother does not appear in this story."]
      ]
    },
    {
      ru: "Что лежало в рюкзаке Анны?",
      es: "¿Qué había en la mochila de Anna?",
      en: "What was in Anna's rucksack?",
      evidence: ["s03"],
      answer: "c",
      trap: "palabra",
      newWords: 2,
      options: [
        ["a", "Только ключи.", "Había un mapa, agua y una chaqueta vieja.", "There was a map, water and an old jacket."],
        ["b", "Билеты и телефон.", "El teléfono lo sacó Dmitry en el tren.", "Dmitry took out his phone on the train."],
        ["c", "В рюкзаке Анны лежали карта, вода и старая куртка, и она взяла их с собой ещё перед отправлением поезда.", "", ""],
        ["d", "Сувенир от Марии.", "El recuerdo aparece al final.", "The souvenir appears at the end."],
        ["e", "Ничего, рюкзак был пустым.", "El texto enumera tres cosas.", "The text lists three things."]
      ]
    },
    {
      ru: "Во сколько отправлялся поезд?",
      es: "¿A qué hora salía el tren?",
      en: "What time did the train leave?",
      evidence: ["s04", "s05"],
      answer: "d",
      trap: "tiempo",
      newWords: 2,
      options: [
        ["a", "В семь часов.", "Las siete son del día siguiente.", "Seven is the time on the following day."],
        ["b", "В десять часов вечера.", "La salida fue a las nueve.", "Departure was at nine."],
        ["c", "В половину десятого.", "El texto dice las nueve en punto.", "The text says nine o'clock."],
        ["d", "Поезд должен был отправиться в девять часов с первого пути, поэтому они пришли на перрон заранее и долго искали свой вагон.", "", ""],
        ["e", "Поезд уже ушёл.", "Todavía estaban buscando el coche.", "They were still looking for the carriage."]
      ]
    },
    {
      ru: "Что предсказывал прогноз погоды после обеда?",
      es: "¿Qué predecía el pronóstico para después de comer?",
      en: "What did the forecast predict for the afternoon?",
      evidence: ["s11", "s15"],
      answer: "e",
      trap: "tiempo",
      newWords: 3,
      options: [
        ["a", "Солнце и тепло.", "Eso fue lo que esperaban al principio, no el nuevo pronóstico.", "That was their first hope, not the new forecast."],
        ["b", "Снег.", "No se habla de nieve.", "There is no mention of snow."],
        ["c", "Дождь только ночью.", "Anunciaron lluvia después de comer.", "They announced rain after lunch."],
        ["d", "Сильный ветер утром.", "El viento se esperaba por la tarde.", "The wind was expected in the afternoon."],
        ["e", "Сначала по радио сообщили о дожде, а затем прогноз изменили: после обеда обещали сильный ветер и дождь в городе.", "", ""]
      ]
    },
    {
      ru: "Кто встретил их у выхода из вокзала?",
      es: "¿Quién les esperaba a la salida de la estación?",
      en: "Who was waiting for them at the station exit?",
      evidence: ["s18", "s19"],
      answer: "b",
      trap: "persona",
      newWords: 2,
      options: [
        ["a", "Портье.", "El portero estaba en el hotel.", "The porter was at the hotel."],
        ["b", "Поздно вечером их встретила Мария, которая заранее забронировала номер в небольшой гостинице и обрадовалась, что они наконец приехали в город.", "", ""],
        ["c", "Гид.", "El guía aparece con el grupo por la mañana.", "The guide appears with the group in the morning."],
        ["d", "Никто.", "Maria estaba esperando allí.", "Maria was waiting there."],
        ["e", "Бабушка.", "La abuela no interviene en este viaje.", "Grandmother does not take part in this trip."]
      ]
    },
    {
      ru: "Где находился их номер в гостинице?",
      es: "¿Dónde estaba su habitación en el hotel?",
      en: "Where was their hotel room?",
      evidence: ["s21", "s22"],
      answer: "c",
      trap: "lugar",
      newWords: 3,
      options: [
        ["a", "На первом этаже, окна на улицу.", "Estaba en el tercer piso y daba al patio.", "It was on the third floor and faced the courtyard."],
        ["b", "На втором этаже.", "Era el tercer piso.", "It was the third floor."],
        ["c", "Их номер был на третьем этаже, а окна выходили во двор, и портье выдал им ключи после того, как помог внести чемоданы.", "", ""],
        ["d", "Окна выходили на площадь.", "Las ventanas daban al patio.", "The windows faced the courtyard."],
        ["e", "Ключи им не дали.", "El portero se los entregó.", "The porter gave them the keys."]
      ]
    },
    {
      ru: "Почему они изменили план экскурсии?",
      es: "¿Por qué cambiaron el plan de la excursión?",
      en: "Why did they change the excursion plan?",
      evidence: ["s28", "s29", "s30"],
      answer: "a",
      trap: "tiempo",
      newWords: 3,
      options: [
        ["a", "Из-за дождя, который начался раньше предсказанного срока, они отказались от музея под открытым небом и отправились в городской музей.", "", ""],
        ["b", "Потому что гид заболел.", "El guía aceptó el nuevo plan.", "The guide accepted the new plan."],
        ["c", "Потому что музей закрыли.", "No dijeron que estuviera cerrado.", "They did not say it was closed."],
        ["d", "Потому что они заблудились.", "Llevaban el mapa y no se perdieron.", "They had the map and did not get lost."],
        ["e", "Потому что дождь уже закончился.", "Empezó justo antes de la visita.", "It started just before the visit."]
      ]
    },
    {
      ru: "Зачем Анна взяла карту?",
      es: "¿Para qué cogió Anna el mapa?",
      en: "Why did Anna take the map?",
      evidence: ["s27"],
      answer: "d",
      trap: "palabra",
      newWords: 3,
      options: [
        ["a", "Чтобы показать её Дмитрию в вагоне.", "Eso hizo por la mañana en el tren; ahora era para orientarse.", "She did that on the train; now it was to find her way."],
        ["b", "Чтобы купить билет.", "Los billetes ya estaban comprados.", "The tickets had already been bought."],
        ["c", "Чтобы найти кофейню.", "La cafetería apareció más tarde.", "The café came later."],
        ["d", "Анна захватила карту, потому что не хотела заблудиться в старом городе, где улицы были незнакомыми и шли в разные стороны.", "", ""],
        ["e", "Она не брала карту.", "Dice explícitamente que la tomó.", "She explicitly says she took it."]
      ]
    },
    {
      ru: "Что было в городском музее?",
      es: "¿Cómo era el museo de la ciudad?",
      en: "What was the city museum like?",
      evidence: ["s33", "s34"],
      answer: "b",
      trap: "palabra",
      newWords: 3,
      options: [
        ["a", "Много посетителей и шум.", "Había poca gente y silencio.", "There were few people and it was quiet."],
        ["b", "В городском музее было тихо и почти пусто, но Мария честно сказала, что внутри даже интереснее, чем на улице.", "", ""],
        ["c", "Экскурсию отменили.", "La visita siguió allí.", "The visit went ahead there."],
        ["d", "Дождь шёл внутри здания.", "Estaban dentro precisamente para evitarlo.", "They were indoors precisely to avoid it."],
        ["e", "Марии было скучно.", "Le pareció incluso más interesante que la calle.", "She found it even more interesting than the street."]
      ]
    },
    {
      ru: "Что Дмитрий нашёл на карте после музея?",
      es: "¿Qué encontró Dmitry en el mapa después del museo?",
      en: "What did Dmitry find on the map after the museum?",
      evidence: ["s38", "s39"],
      answer: "e",
      trap: "lugar",
      newWords: 3,
      options: [
        ["a", "Гостиницу.", "Ya estaban alojados allí.", "They were already staying there."],
        ["b", "Вокзал.", "El tren aparece al final del relato.", "The train appears at the end of the story."],
        ["c", "Музей под открытым небом.", "Lo descartaron por la lluvia.", "They ruled it out because of the rain."],
        ["d", "Аптеку.", "No se menciona ninguna farmacia.", "No pharmacy is mentioned."],
        ["e", "Дмитрий заметил на карте маленькую кофейню за углом, и они зашли туда, чтобы выпить горячий чай после прогулки вместе с Марией.", "", ""]
      ]
    },
    {
      ru: "Почему прогноз снова оказался неправ?",
      es: "¿Por qué volvió a fallar el pronóstico?",
      en: "Why was the forecast wrong again?",
      evidence: ["s37", "s40"],
      answer: "c",
      trap: "negacion",
      newWords: 3,
      options: [
        ["a", "Потому что дождь шёл весь вечер.", "Terminó antes del anochecer.", "It stopped before nightfall."],
        ["b", "Потому что небо было облачным.", "Salió el sol hacia la tarde.", "The sun came out in the late afternoon."],
        ["c", "Мария заметила, что синоптики опять ошиблись: дождь закончился до вечера, и солнце появилось, когда все уже возвращались в гостиницу.", "", ""],
        ["d", "Потому что радио сломалось.", "La radio funcionó correctamente.", "The radio worked properly."],
        ["e", "Потому что прогноз был про снег.", "El pronóstico hablaba de viento y lluvia.", "The forecast spoke of wind and rain."]
      ]
    },
    {
      ru: "Что Анна сделала в поезде на обратном пути?",
      es: "¿Qué hizo Anna en el tren de vuelta?",
      en: "What did Anna do on the train back?",
      evidence: ["s42", "s48"],
      answer: "a",
      trap: "tiempo",
      newWords: 3,
      options: [
        ["a", "В поезде она снова развернула карту и наметила новый маршрут, хотя утром они уехали раньше обычного из-за семичасового поезда.", "", ""],
        ["b", "Она спала всю дорогу.", "Miró el mapa y trazó una ruta.", "She looked at the map and planned a route."],
        ["c", "Она выбросила карту.", "La guardó en la mochila.", "She put it back in her rucksack."],
        ["d", "Она написала отзыв.", "Eso pertenece al contexto del teatro.", "That belongs to the theatre context."],
        ["e", "Она осталась в гостинице.", "Se fue con Dmitry a la estación.", "She went with Dmitry to the station."]
      ]
    }
  ]
});
