// B2 · Музей космонавтики: ракеты, спутники, скафандры и визит школьников.
// Adaptación original de la unidad de Спутник sobre el espacio y ВДНХ.

import { buildV3Context } from "../escucha-v3-builder";

export const B2_KOSMOS = buildV3Context({
  id: "b2-kosmos",
  level: "B2",
  labelRu: "Музей космонавтики",
  title: ["El museo de la Cosmonáutica", "The Cosmonautics Museum"],
  description: [
    "Anna y Dmitry acompañan a su clase al museo junto a ВДНХ; entre cohetes, satélites y trajes espaciales, la guía María les muestra que el cosmos empieza en el aula.",
    "Anna and Dmitry join their class at the museum near ВДНХ; among rockets, satellites and spacesuits, guide Maria shows them that space begins in the classroom."
  ],
  requires: ["b2-peterburg"],
  sourceLabel: "PDF de Sputnik",
  sourceReference: "Unidad «Космос» de Спутник, ampliada como relato original",
  story: [
    ["s01", "narrator", "Школьники приезжают к Выставке достижений народного хозяйства, которую все называют просто ВДНХ."],
    ["s02", "dmitry", "Я никогда не был в музее космонавтики, хотя часто проходил мимо."],
    ["s03", "anna", "Наш класс сегодня здесь, и учитель просит нас записывать главное."],
    ["s04", "narrator", "У входа их встречает Мария, экскурсовод с двадцатилетним опытом."],
    ["s05", "maria", "Перед вами не просто здание, а путь от первой ракеты до современных станций."],
    ["s06", "narrator", "Дмитрий смотрит на высокую ракету у входа и отступает на шаг."],
    ["s07", "anna", "Она кажется выше нашего дома."],
    ["s08", "narrator", "Группа заходит в зал, где свет приглушён, как в настоящей ночи."],

    ["s09", "narrator", "Первый зал посвящён началам космонавтики и конструктору, который создал ракеты."],
    ["s10", "maria", "В тысяча девятьсот пятьдесят седьмом году в небо ушёл первый искусственный спутник."],
    ["s11", "dmitry", "Я думал, что спутник был похож на маленькую звезду."],
    ["s12", "narrator", "Мария показывает шар с антеннами и объясняет, что он передавал сигналы на Землю."],
    ["s13", "anna", "А кто стал первым человеком в космосе?"],
    ["s14", "maria", "Юрий Гагарин, двенадцатого апреля тысяча девятьсот шестьдесят первого года."],
    ["s15", "narrator", "Дмитрий шепчет, что помнит эту дату из школьного учебника."],
    ["s16", "narrator", "На стене висит схема полёта, и Анна рисует её в тетради."],

    ["s17", "narrator", "Следующий зал рассказывает о спутниках, которые до сих пор летают вокруг Земли."],
    ["s18", "maria", "Они передают погоду, связь и сигналы для кораблей, хотя их почти не видно."],
    ["s19", "dmitry", "Значит, без спутников не работали бы карты и телевидение."],
    ["s20", "anna", "Мне трудно представить, что маленький прибор так много делает."],
    ["s21", "narrator", "Мария показывает модель станции с панелями, похожими на крылья."],
    ["s22", "maria", "Эти панели ловят солнечный свет и дают энергию всему аппарату."],
    ["s23", "dmitry", "Я сфотографирую модель, чтобы потом сделать доклад."],
    ["s24", "narrator", "Учитель напоминает, что через десять минут группа переходит в другой зал."],

    ["s25", "narrator", "В четвёртом зале стоят скафандры, и школьники останавливаются как вкопанные."],
    ["s26", "maria", "Этот костюм защищал космонавта от холода, жары и отсутствия воздуха."],
    ["s27", "anna", "Как же в нём ходить, если он такой тяжёлый?"],
    ["s28", "dmitry", "На Земле он весит много, а в невесомости совсем иначе."],
    ["s29", "narrator", "Экскурсовод объясняет, что внутри была система жизнеобеспечения с запасом воздуха."],
    ["s30", "anna", "Я поняла, почему подготовка длилась так долго."],
    ["s31", "dmitry", "Я бы не смог провести столько часов в таком шлеме."],
    ["s32", "narrator", "Мария улыбается: каждый космонавт сначала учится спокойно дышать."],

    ["s33", "narrator", "В конце экскурсии учитель предлагает всем задать вопросы."],
    ["s34", "dmitry", "Скажите, а можно стать космонавтом, если боишься высоты?"],
    ["s35", "maria", "Нужно учиться, тренироваться и уметь спокойно работать в опасной ситуации."],
    ["s36", "anna", "А сколько лет длится подготовка после школы?"],
    ["s37", "maria", "Обычно несколько лет, и всё это время проверяют здоровье."],
    ["s38", "narrator", "Дмитрий признаётся, что раньше думал, всё решает только удача."],
    ["s39", "anna", "Теперь я знаю, что удача без знаний не поможет."],
    ["s40", "narrator", "Мария хвалит их за вопросы и дарит классу наклейки с ракетой."],

    ["s41", "narrator", "Перед уходом группа ещё раз подходит к ракете у входа."],
    ["s42", "dmitry", "Теперь я вижу, сколько людей работало, чтобы она поднялась."],
    ["s43", "anna", "Я напишу сочинение о том, как спутники помогают людям."],
    ["s44", "maria", "Возвращайтесь, когда откроют новую экспозицию о Луне."],
    ["s45", "narrator", "Учитель благодарит экскурсовода, и школьники строятся в две шеренги."],
    ["s46", "dmitry", "Я храню наклейку в тетради, она уже почти стёрлась."],
    ["s47", "anna", "Вечером я расскажу маме, что космос начинается с обычной школы."],
    ["s48", "narrator", "Автобус уезжает от ВДНХ, а за окном остаётся тихий музей."]
  ],
  parts: [
    ["Parte 1 · La llegada a ВДНХ", "Part 1 · Arriving at ВДНХ"],
    ["Parte 2 · Cohetes y primeros vuelos", "Part 2 · Rockets and first flights"],
    ["Parte 3 · Satélites y órbitas", "Part 3 · Satellites and orbits"],
    ["Parte 4 · Los trajes espaciales", "Part 4 · The spacesuits"],
    ["Parte 5 · Preguntas de los alumnos", "Part 5 · The pupils' questions"],
    ["Parte 6 · Hasta la próxima", "Part 6 · Until next time"]
  ],
  partExercises: [
    {
      answer: "b",
      newWords: 5,
      options: [
        ["a", "Дмитрий часто бывал в музее и знал все залы наизусть.", "Era su primera visita, aunque había pasado muchas veces por delante.", "It was his first visit, though he had often walked past."],
        ["b", "Школьники приехали на ВДНХ, где их встретил экскурсовод с большим опытом, и Дмитрий впервые оказался в музее космонавтики, хотя раньше часто проходил мимо вместе со своим классом.", "", ""],
        ["c", "Мария — учительница, которая ведёт их на урок в школу.", "Es guía del museo; el profesor viaja con los alumnos.", "She is the museum guide; the teacher travels with the pupils."],
        ["d", "Класс приехал к Эрмитажу, потому что там есть ракета.", "Fueron a ВДНХ, junto al museo de cosmonáutica.", "They went to ВДНХ, beside the cosmonautics museum."],
        ["e", "Анна не пошла с классом, а осталась дома.", "Anna está con el grupo y toma apuntes.", "Anna is with the group taking notes."]
      ]
    },
    {
      answer: "a",
      newWords: 6,
      options: [
        ["a", "В первом зале Мария рассказала о первом искусственном спутнике, запущенном в тысяча девятьсот пятьдесят седьмом году, а затем о Гагарине, который в апреле шестьдесят первого стал первым человеком в космосе.", "", ""],
        ["b", "Первый спутник запустили в тысяча девятьсот шестьдесят первом году.", "Fue en 1957; 1961 es el año del vuelo de Gagarin.", "It was in 1957; 1961 is the year of Gagarin's flight."],
        ["c", "Гагарин запустил спутник, а потом стал конструктором ракет.", "El satélite fue antes; Gagarin fue el primer cosmonauta.", "The satellite came first; Gagarin was the first cosmonaut."],
        ["d", "Дмитрий помнил дату полёта из учебника математики.", "La recordaba del libro de texto escolar, no de matemáticas.", "He remembered it from the school textbook, not a maths book."],
        ["e", "Анна не спрашивала о первом космонавте.", "Anna pregunta quién fue la primera persona en el espacio.", "Anna asks who the first person in space was."]
      ]
    },
    {
      answer: "c",
      newWords: 5,
      options: [
        ["a", "Спутники видны невооружённым глазом каждый вечер.", "Casi no se pueden ver desde la Tierra.", "They can hardly be seen from Earth."],
        ["b", "Панели питаются от батарей, а не от солнца.", "Los paneles captan la luz solar.", "The panels capture sunlight."],
        ["c", "Спутники передают сигналы, погоду и связь, а солнечные панели станции, похожие на крылья, дают энергию аппарату, поэтому Дмитрий фотографирует модель для будущего доклада, и Анна это внимательно слушает.", "", ""],
        ["d", "Анна считает, что прибор слишком простой и бесполезный.", "Anna dice que le cuesta imaginar que haga tanto.", "Anna says it is hard to imagine it does so much."],
        ["e", "Группа осталась в зале дольше, чем на десять минут.", "El profesor avisa de que en diez minutos pasarán de sala.", "The teacher says they will move to another room in ten minutes."]
      ]
    },
    {
      answer: "d",
      newWords: 6,
      options: [
        ["a", "Костюм защищал только от дождя и ветра.", "Protegía del frío, del calor y de la falta de aire.", "It protected against cold, heat and lack of air."],
        ["b", "В скафандре было мало воздуха, и дышать было легко.", "Contenía un sistema de soporte vital con reserva de aire.", "It contained a life-support system with an air supply."],
        ["c", "Дмитрий спокойно провёл в шлеме много часов.", "Dice que no podría pasar tantas horas con ese casco.", "He says he could not spend so many hours in that helmet."],
        ["d", "Скафандр защищал космонавта от жары, сильного холода и отсутствия воздуха, а внутри него работала система жизнеобеспечения с воздухом, поэтому Анна поняла, почему подготовка требовала много времени и умения спокойно дышать.", "", ""],
        ["e", "Мария сказала, что бояться нельзя и тренировки не нужны.", "Dice que hay que aprender a respirar con calma.", "She says one must learn to breathe calmly."]
      ]
    },
    {
      answer: "e",
      newWords: 5,
      options: [
        ["a", "Мария сказала, что высоты бояться можно и это не важно.", "Hay que estudiar, entrenarse y saber actuar con calma.", "One must study, train and know how to act calmly."],
        ["b", "Анна спросила, можно ли стать космонавтом без школы.", "Anna preguntó cuántos años dura la preparación tras la escuela.", "Anna asked how many years training takes after school."],
        ["c", "Подготовка длится один день.", "Durante varios años se comprueba la salud.", "Health is checked over several years."],
        ["d", "Дмитрий всегда считал, что знания важнее удачи.", "Antes pensaba que lo decidía todo la suerte.", "He used to think luck decided everything."],
        ["e", "Когда учитель предложил задавать вопросы, Дмитрий спросил о страхе высоты, Анна узнала про сроки подготовки, а Мария объяснила, что без знаний и спокойствия одна удача не поможет.", "", ""]
      ]
    },
    {
      answer: "b",
      newWords: 5,
      options: [
        ["a", "Школьники ушли, не попрощавшись с экскурсоводом.", "El profesor le da las gracias y todos se despiden.", "The teacher thanks her and everyone says goodbye."],
        ["b", "На прощание класс снова подошёл к ракете, Дмитрий оставил наклейку в тетради, Анна решила написать сочинение о спутниках, а Мария пообещала показать новую экспозицию о Луне.", "", ""],
        ["c", "Анна написала сочинение о погоде в Москве.", "Escribirá sobre cómo ayudan los satélites a la gente.", "She will write about how satellites help people."],
        ["d", "Дмитрий выбросил наклейку по дороге.", "La guardó en su cuaderno.", "He kept it in his notebook."],
        ["e", "Мария предложила прийти зимой, когда откроют новую экспозицию о Марсе.", "Habla de la Luna, no de Marte.", "She talks about the Moon, not Mars."]
      ]
    }
  ],
  finals: [
    {
      ru: "Где находится музей космонавтики?",
      es: "¿Dónde está el museo de la Cosmonáutica?",
      en: "Where is the Cosmonautics Museum?",
      evidence: ["s01", "s02"],
      answer: "c",
      trap: "lugar",
      newWords: 4,
      options: [
        ["a", "В центре города, рядом с Эрмитажем.", "Está en la zona de ВДНХ.", "It is in the ВДНХ area."],
        ["b", "В школе, где учится Анна.", "Es un museo, no la escuela de los alumnos.", "It is a museum, not the pupils' school."],
        ["c", "Он стоит на территории ВДНХ, и Дмитрий много раз проходил мимо, хотя до сегодняшнего дня ни разу не заходил внутрь, а теперь пришёл сюда с классом.", "", ""],
        ["d", "Дмитрий хорошо знал все залы музея.", "Nunca había entrado antes de esta excursión.", "He had never been inside before this trip."],
        ["e", "Музей находится за городом, и автобус ехал два часа.", "No se menciona un trayecto tan largo.", "No such long journey is mentioned."]
      ]
    },
    {
      ru: "Сколько лет опыта у экскурсовода?",
      es: "¿Cuántos años de experiencia tiene la guía?",
      en: "How many years of experience does the guide have?",
      evidence: ["s04", "s05"],
      answer: "d",
      trap: "numero",
      newWords: 4,
      options: [
        ["a", "Пять лет, она только недавно начала работать.", "Tiene veinte años de experiencia.", "She has twenty years of experience."],
        ["b", "Два года, поэтому она волнуется.", "Veinte años de experiencia y seguridad.", "Twenty years of experience and confidence."],
        ["c", "Двадцать лет, но она не отвечает на вопросы.", "Al final responde a las preguntas de los alumnos.", "At the end she answers the pupils' questions."],
        ["d", "Мария работает экскурсоводом уже двадцать лет, поэтому она уверенно ведёт школьников по залам и сразу показывает, как путь от первой ракеты приводит к современным станциям.", "", ""],
        ["e", "Она не экскурсовод, а водитель автобуса.", "Es la guía que recibe al grupo a la entrada.", "She is the guide who greets the group at the entrance."]
      ]
    },
    {
      ru: "Что показывал первый зал?",
      es: "¿Qué se mostraba en la primera sala?",
      en: "What was shown in the first hall?",
      evidence: ["s09", "s10", "s12"],
      answer: "b",
      trap: "palabra",
      newWords: 4,
      options: [
        ["a", "Только скафандры и шлемы.", "Los trajes están en la cuarta sala.", "The suits are in the fourth hall."],
        ["b", "В зале, посвящённом началу космонавтики, Мария показала шар с антеннами: это был искусственный спутник, который передавал сигналы на Землю и открыл путь к новым полётам.", "", ""],
        ["c", "Схему полёта Гагарина, нарисованную Анной.", "Anna dibuja el esquema más tarde, en el pasillo.", "Anna draws the diagram later, in the corridor."],
        ["d", "Модель станции с солнечными панелями.", "Esa maqueta se muestra en la tercera sala.", "That model is shown in the third hall."],
        ["e", "Ракету у входа в музей.", "El cohete está fuera, antes de entrar al primer salón.", "The rocket is outside, before entering the first hall."]
      ]
    },
    {
      ru: "В каком году ушёл в небо первый спутник?",
      es: "¿En qué año subió al cielo el primer satélite?",
      en: "In which year did the first satellite go into the sky?",
      evidence: ["s10"],
      answer: "a",
      trap: "numero",
      newWords: 5,
      options: [
        ["a", "Как пояснила Мария, это случилось в тысяча девятьсот пятьдесят седьмом году, когда первый искусственный спутник вышел на орбиту и начал посылать сигналы с орбиты на Землю, положив начало космической эре.", "", ""],
        ["b", "В тысяча девятьсот шестьдесят первом году.", "Ese es el año del vuelo de Gagarin.", "That is the year of Gagarin's flight."],
        ["c", "В тысяча девятьсот пятьдесят восьмом году.", "Fue un año antes de esa fecha.", "It was a year before that date."],
        ["d", "Дмитрий назвал год, а Мария молчала.", "El año lo dice María en su explicación.", "Maria gives the year in her explanation."],
        ["e", "Спутник ушёл в небо в апреле.", "Abril corresponde al vuelo de Gagarin.", "April belongs to Gagarin's flight."]
      ]
    },
    {
      ru: "Кто стал первым человеком в космосе?",
      es: "¿Quién fue la primera persona en el espacio?",
      en: "Who was the first person in space?",
      evidence: ["s13", "s14", "s15"],
      answer: "e",
      trap: "persona",
      newWords: 4,
      options: [
        ["a", "Конструктор, создавший ракету.", "Fue Yuri Gagarin, no el diseñador.", "It was Yuri Gagarin, not the designer."],
        ["b", "Дмитрий, который помнил дату.", "Dmitry solo recuerda la fecha del vuelo.", "Dmitry only remembers the date of the flight."],
        ["c", "Мария, потому что она долго работала в музее.", "María solo cuenta lo ocurrido.", "Maria only tells what happened."],
        ["d", "Анна, которая задала вопрос.", "Anna hizo la pregunta, no realizó el vuelo.", "Anna asked the question; she did not make the flight."],
        ["e", "На вопрос Анны Мария ответила, что первым человеком, поднявшимся в космос, стал Юрий Гагарин, и это произошло двенадцатого апреля тысяча девятьсот шестьдесят первого года, как помнил Дмитрий.", "", ""]
      ]
    },
    {
      ru: "Как спутники помогают людям?",
      es: "¿Cómo ayudan los satélites a las personas?",
      en: "How do satellites help people?",
      evidence: ["s18", "s19"],
      answer: "c",
      trap: "palabra",
      newWords: 4,
      options: [
        ["a", "Они светятся ярко и заменяют фонари на улицах.", "Casi no se ven desde la Tierra.", "They can hardly be seen from Earth."],
        ["b", "Они строят карты, но не передают погоду.", "Sí transmiten datos meteorológicos.", "They do transmit weather data."],
        ["c", "Они передают погоду и связь и помогают кораблям, поэтому без них не работали бы карты и телевидение, хотя сами приборы почти не видно с Земли.", "", ""],
        ["d", "Они работают только ночью.", "El relato no limita su trabajo a la noche.", "The story does not restrict their work to night-time."],
        ["e", "Дмитрий считает, что они бесполезны.", "Dmitry dice que sin ellos fallarían mapas y televisión.", "Dmitry says maps and television would fail without them."]
      ]
    },
    {
      ru: "Откуда станция берёт энергию?",
      es: "¿De dónde obtiene energía la estación?",
      en: "Where does the station get its energy from?",
      evidence: ["s21", "s22"],
      answer: "b",
      trap: "palabra",
      newWords: 4,
      options: [
        ["a", "От батареек, которые меняет экскурсовод.", "Son paneles que captan la luz solar.", "They are panels that capture sunlight."],
        ["b", "Панели, напоминающие крылья, ловят солнечный свет и превращают его в энергию для всего аппарата, поэтому станция может долго работать на орбите без обычной розетки на Земле.", "", ""],
        ["c", "От сигналов, которые приходят с Земли.", "La energía procede del sol, no de las señales.", "The energy comes from the sun, not from signals."],
        ["d", "Панели спрятаны внутри скафандра.", "Están en la maqueta de la estación.", "They are on the model of the station."],
        ["e", "Станция не требует энергии вообще.", "El aparato necesita energía para funcionar.", "The device needs energy to work."]
      ]
    },
    {
      ru: "Что защищал скафандр?",
      es: "¿Qué protegía el traje espacial?",
      en: "What did the spacesuit protect against?",
      evidence: ["s26", "s29"],
      answer: "d",
      trap: "palabra",
      newWords: 4,
      options: [
        ["a", "Только от дождя и ветра.", "Protegía contra el frío, el calor y la falta de aire.", "It protected against cold, heat and lack of air."],
        ["b", "От падения, но не от жары.", "También protegía del calor y de la ausencia de aire.", "It also protected against heat and lack of air."],
        ["c", "Скафандр не имел запаса воздуха.", "Sí contenía un sistema con reserva de aire.", "It did contain a system with an air supply."],
        ["d", "Костюм спасал космонавта от жары, сильного холода и отсутствия воздуха, а внутри него работала система жизнеобеспечения, которая сохраняла запас воздуха для дыхания во время долгого полёта.", "", ""],
        ["e", "Защита работала только на Земле.", "El traje está pensado para las condiciones del espacio.", "The suit is designed for space conditions."]
      ]
    },
    {
      ru: "Почему подготовка казалась Анне долгой?",
      es: "¿Por qué le parecía larga la preparación a Anna?",
      en: "Why did the training seem long to Anna?",
      evidence: ["s30", "s31", "s32"],
      answer: "a",
      trap: "persona",
      newWords: 4,
      options: [
        ["a", "Увидев тяжёлый костюм и поняв, что космонавт должен спокойно дышать в шлеме много часов, Анна связала это с долгой подготовкой и удивилась, сколько усилий требует работа в космосе.", "", ""],
        ["b", "Потому что скафандр был очень лёгким.", "El traje era pesado y difícil de llevar.", "The suit was heavy and hard to wear."],
        ["c", "Потому что Мария сказала, что тренировки не нужны.", "María dice que hay que aprender a respirar tranquilo.", "Maria says one must learn to breathe calmly."],
        ["d", "Анна не поняла, зачем нужна подготовка.", "Anna entendió por qué duraba tanto.", "Anna understood why it lasted so long."],
        ["e", "Дмитрий, а не Анна, сделал такой вывод.", "Fue Anna quien dijo que lo había entendido.", "It was Anna who said she had understood."]
      ]
    },
    {
      ru: "Что спросил Дмитрий у экскурсовода?",
      es: "¿Qué le preguntó Dmitry a la guía?",
      en: "What did Dmitry ask the guide?",
      evidence: ["s34", "s35"],
      answer: "e",
      trap: "persona",
      newWords: 4,
      options: [
        ["a", "Сколько лет длится подготовка.", "Esa pregunta la formula Anna.", "That question is asked by Anna."],
        ["b", "Можно ли взять наклейку домой.", "María regala las pegatinas al final, sin que nadie las pida.", "Maria gives the stickers at the end, without anyone asking."],
        ["c", "Почему спутники не видны.", "No hizo esa pregunta.", "He did not ask that."],
        ["d", "Где находится Луна.", "La Luna se menciona al despedirse.", "The Moon is mentioned at farewell time."],
        ["e", "Дмитрий поинтересовался, можно ли стать космонавтом, если человек боится высоты, и Мария объяснила, что главное — учиться, тренироваться и уметь спокойно действовать в опасной ситуации в любой момент полёта.", "", ""]
      ]
    },
    {
      ru: "Сколько времени занимает подготовка?",
      es: "¿Cuánto tiempo lleva la preparación?",
      en: "How long does the training take?",
      evidence: ["s36", "s37", "s39"],
      answer: "c",
      trap: "tiempo",
      newWords: 4,
      options: [
        ["a", "Один год, и проверки не нужны.", "Varios años y controles constantes de salud.", "Several years and regular health checks."],
        ["b", "Несколько месяцев, всё лето.", "Son varios años después de la escuela.", "It is several years after school."],
        ["c", "По словам Марии, после школы подготовка длится несколько лет, и всё это время специалисты проверяют здоровье будущего космонавта, поэтому быстрая удача здесь ничего не решает.", "", ""],
        ["d", "Анна спросила про высоту, а не про сроки.", "Anna pregunta cuántos años dura la preparación.", "Anna asks how many years the training takes."],
        ["e", "Подготовка начинается прямо в музее.", "Comienza después de terminar la escuela.", "It begins after finishing school."]
      ]
    },
    {
      ru: "Что Дмитрий сделал с наклейкой?",
      es: "¿Qué hizo Dmitry con la pegatina?",
      en: "What did Dmitry do with the sticker?",
      evidence: ["s40", "s46"],
      answer: "b",
      trap: "lugar",
      newWords: 4,
      options: [
        ["a", "Он приклеил её к двери музея.", "La guardó dentro de su cuaderno.", "He kept it inside his notebook."],
        ["b", "Мария подарила классу наклейку с ракетой, и Дмитрий положил её в тетрадь, где она почти стёрлась, но всё равно напоминала ему о музее на ВДНХ.", "", ""],
        ["c", "Он отдал её Анне.", "Dmitry conserva su pegatina.", "Dmitry keeps his sticker."],
        ["d", "Наклейка осталась у Марии.", "María se la entregó a toda la clase.", "Maria gave it to the whole class."],
        ["e", "Он выбросил её, потому что она стёрлась.", "Aunque está casi borrada, sigue guardándola.", "Although it is almost worn out, he still keeps it."]
      ]
    }
  ]
});
