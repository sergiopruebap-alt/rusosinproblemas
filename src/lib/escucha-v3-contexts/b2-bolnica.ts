// B2 · В больнице: ingreso, diagnóstico y alta, adaptado de Дорога в Россию 3.

import { buildV3Context } from "../escucha-v3-builder";

export const B2_BOLNICA = buildV3Context({
  id: "b2-bolnica",
  level: "B2",
  labelRu: "В больнице",
  title: ["En el hospital", "At the hospital"],
  description: [
    "María ingresa con dolor abdominal; Anna y Dmitry la acompañan entre el registro, el diagnóstico, la operación y la alta.",
    "Maria is admitted with abdominal pain; Anna and Dmitry stay with her through registration, diagnosis, surgery and discharge."
  ],
  requires: [],
  sourceLabel: "Дорога в Россию 3",
  sourceReference: "Урок «В больнице» и диалоги о враче, переработанные как оригинальный рассказ",
  story: [
    ["s01", "narrator", "Поздним вечером Анна и Дмитрий помогают Марии подняться по лестнице больницы."],
    ["s02", "maria", "У меня болит живот уже второй день, и я почти не спала ночью."],
    ["s03", "anna", "Не волнуйся, мы с Дмитрием останемся рядом до утра."],
    ["s04", "dmitry", "Я уже позвонил её сестре и попросил привезти паспорт."],
    ["s05", "narrator", "На первом этаже дежурная медсестра спрашивает имя и дату рождения."],
    ["s06", "maria", "Мария называет своё имя и показывает паспорт, который привезла сестра."],
    ["s07", "narrator", "Анна заполняет анкету, а Дмитрий несёт сумку с вещами."],
    ["s08", "narrator", "Им выдают пропуск в отделение на третьем этаже."],

    ["s09", "narrator", "В палате их встречает доктор Ирина Петровна, очень спокойная женщина."],
    ["s10", "narrator", "Она спрашивает, когда началась боль и была ли температура."],
    ["s11", "maria", "Вчера после обеда, а вечером градусник показал тридцать восемь."],
    ["s12", "anna", "Она ела салат с консервами, и мы думали на гастрит."],
    ["s13", "dmitry", "Но боль стала сильнее ночью, поэтому мы решили ехать сразу."],
    ["s14", "narrator", "Доктор слушает сердце, смотрит горло и аккуратно нажимает на живот."],
    ["s15", "narrator", "Она говорит, что нужно сдать анализы и сделать ультразвук сегодня же."],
    ["s16", "maria", "Я боюсь игл, но Дмитрий держит меня за руку."],

    ["s17", "narrator", "Анна идёт в лабораторию и возвращается с результатами через сорок минут."],
    ["s18", "narrator", "В крови много лейкоцитов, это значит, что есть воспаление."],
    ["s19", "narrator", "Ультразвук делает другой врач, в кабинете номер семь."],
    ["s20", "dmitry", "Кабинет семь напротив лифта, мы нашли его без труда."],
    ["s21", "narrator", "Хирург объясняет, что у Марии острый аппендицит и нужно оперировать."],
    ["s22", "maria", "Это так серьёзно? Я думала, пройдёт само."],
    ["s23", "anna", "Врач сказал, что операция небольшая, но откладывать нельзя."],
    ["s24", "narrator", "Мария подписывает согласие, а Дмитрий звонит домой и сообщает новость."],

    ["s25", "narrator", "Вечером в семь медсестра ведёт Марию в операционную на втором этаже."],
    ["s26", "anna", "Мы ждём в коридоре, я не могу сидеть на месте."],
    ["s27", "dmitry", "Я принёс ей воды и попросил не беспокоиться."],
    ["s28", "narrator", "Анна смотрит на часы: семь тридцать, операция уже началась."],
    ["s29", "narrator", "Хирург выходит через пятнадцать минут и улыбается."],
    ["s30", "narrator", "Он говорит, что всё прошло хорошо и осложнений не было."],
    ["s31", "maria", "Проснулась я уже в палате, было немного больно, но я сразу услышала Анну."],
    ["s32", "narrator", "Дмитрий оставил на столике её телефон и свежие цветы."],

    ["s33", "narrator", "Первые сутки Мария лежит, ей нельзя вставать и пить много воды."],
    ["s34", "maria", "Капельница капает всю ночь, я наконец сплю спокойно."],
    ["s35", "anna", "Утром я принесла ей книгу и тёплый чай из дома."],
    ["s36", "dmitry", "Врач разрешил мне зайти на пять минут, я принёс документы."],
    ["s37", "narrator", "На третий день Мария уже делает несколько шагов по коридору."],
    ["s38", "narrator", "Анна поддерживает её под руку, а Дмитрий идёт рядом."],
    ["s39", "narrator", "Швы снимают на пятый день, они маленькие и почти не видны."],
    ["s40", "maria", "Я так благодарна вам, без вас я бы не справилась."],

    ["s41", "narrator", "На шестой день доктор говорит, что можно ехать домой."],
    ["s42", "narrator", "Она даёт список лекарств и советует две недели не поднимать тяжёлое."],
    ["s43", "anna", "Я записала всё в телефон, чтобы ничего не забыть."],
    ["s44", "dmitry", "Я уже позвонил такси, оно ждёт у главного входа."],
    ["s45", "maria", "Перед выходом я ещё раз благодарю медсестру и врача."],
    ["s46", "narrator", "Анна несёт сумку, Дмитрий открывает дверь, Мария делает первый шаг на улицу."],
    ["s47", "narrator", "Солнце светит, и больница уже остаётся позади."],
    ["s48", "narrator", "Дома их ждёт тёплый ужин и тишина, о которой Мария мечтала."]
  ],
  parts: [
    ["Parte 1 · La llegada", "Part 1 · Arrival"],
    ["Parte 2 · El examen", "Part 2 · The examination"],
    ["Parte 3 · El diagnóstico", "Part 3 · The diagnosis"],
    ["Parte 4 · La operación", "Part 4 · The operation"],
    ["Parte 5 · La recuperación", "Part 5 · Recovery"],
    ["Parte 6 · El alta", "Part 6 · Discharge"]
  ],
  partExercises: [
    {
      answer: "b",
      newWords: 4,
      options: [
        ["a", "Анна и Дмитрий идут в поликлинику утром.", "Es por la tarde y se trata de un hospital, no de una consulta externa.", "It is in the evening and it is a hospital, not an outpatient clinic."],
        ["b", "Поздно вечером Анна и Дмитрий сопровождают больную Марию в больницу, где дежурная сестра оформляет документы и выдает им пропуск в отделение на третьем этаже.", "", ""],
        ["c", "Мария уже лежит в палате на третьем этаже.", "Todavía están en la entrada, antes de registrar el ingreso.", "They are still at the entrance, before registering."],
        ["d", "Дежурная сестра не пускает их в больницу.", "Al contrario, les entrega un pase sin ningún problema.", "On the contrary, she gives them a pass without any trouble."],
        ["e", "Дмитрий оставляет сумку дома.", "Dmitry lleva la bolsa con las cosas de María.", "Dmitry carries the bag with Maria's things."]
      ]
    },
    {
      answer: "a",
      newWords: 4,
      options: [
        ["a", "Врач Ирина Петровна подробно расспрашивает Марию о начале боли и температуре, затем осматривает её и отправляет на анализы, а Дмитрий держит её за руку перед уколом.", "", ""],
        ["b", "Врач сразу назначает операцию, не задавая вопросов.", "Primero hace preguntas, explora y pide análisis y una ecografía.", "She first asks questions, examines her and orders tests and an ultrasound."],
        ["c", "Мария говорит, что температура была сорок градусов.", "El termómetro marcó treinta y ocho grados.", "The thermometer read thirty-eight degrees."],
        ["d", "Анна уверена, что это аппендицит.", "Al principio piensa en una gastritis por la ensalada.", "At first she thinks of gastritis from the salad."],
        ["e", "Дмитрий уходит, когда начинается осмотр.", "Se queda y le sostiene la mano antes de la punción.", "He stays and holds her hand before the injection."]
      ]
    },
    {
      answer: "c",
      newWords: 5,
      options: [
        ["a", "Анализы показывают, что воспаления нет.", "Hay muchos leucocitos, lo cual indica inflamación.", "There are many white blood cells, which indicates inflammation."],
        ["b", "Ультразвук делают в кабинете рядом с выходом.", "El consultorio está frente al ascensor, no junto a la salida.", "The room is opposite the lift, not by the exit."],
        ["c", "Анализы показывают воспаление, ультразвук делают в кабинете напротив лифта, и хирург объясняет Марии, что из-за острого аппендицита оперировать нужно без промедления, поэтому она подписывает согласие.", "", ""],
        ["d", "Хирург советует подождать неделю.", "Dice que no se puede retrasar la operación.", "He says the operation cannot be delayed."],
        ["e", "Мария отказывается подписывать согласие.", "Lo firma y Dmitry llama a casa con la noticia.", "She signs it and Dmitry calls home with the news."]
      ]
    },
    {
      answer: "d",
      newWords: 4,
      options: [
        ["a", "Операция начинается утром в семь.", "Es por la tarde, a las siete.", "It is in the evening, at seven."],
        ["b", "Анна спит в коридоре.", "Está tan nerviosa que no puede permanecer sentada.", "She is so nervous that she cannot sit still."],
        ["c", "Хирург выходит через час.", "Sale al cabo de quince minutos.", "He comes out after fifteen minutes."],
        ["d", "Пока Марию ведут в операционную, Анна волнуется в коридоре, но через пятнадцать минут хирург выходит с улыбкой и сообщает, что операция прошла удачно и без осложнений.", "", ""],
        ["e", "Мария просыпается дома.", "Se despierta en la sala del hospital y oye a Anna.", "She wakes up in the hospital ward and hears Anna."]
      ]
    },
    {
      answer: "b",
      newWords: 4,
      options: [
        ["a", "Ей можно вставать уже в первые сутки.", "El primer día tiene prohibido levantarse.", "On the first day she is not allowed to get up."],
        ["b", "После операции Мария сначала соблюдает постельный режим, но на третий день уже ходит по коридору с Анной, а на пятый день врач снимает маленькие швы.", "", ""],
        ["c", "Швы снимают на третий день.", "Se los quitan el quinto día.", "They are removed on the fifth day."],
        ["d", "Дмитрий не может зайти к ней.", "El médico le permite entrar durante cinco minutos.", "The doctor lets him come in for five minutes."],
        ["e", "Мария сердится на Анну.", "Le da las gracias, muy conmovida.", "She thanks her, deeply moved."]
      ]
    },
    {
      answer: "c",
      newWords: 4,
      options: [
        ["a", "Врач запрещает ехать домой.", "Le da el alta el sexto día.", "She is discharged on the sixth day."],
        ["b", "Такси ждёт у аптеки.", "Espera en la entrada principal.", "It waits at the main entrance."],
        ["c", "На шестой день врач разрешает Марии уехать, даёт список лекарств и запрещает на две недели поднимать тяжести, а Анна и Дмитрий везут её домой на такси.", "", ""],
        ["d", "Анна забывает записать советы.", "Los escribe todos en su teléfono.", "She writes them all down in her phone."],
        ["e", "Мария уходит из больницы одна.", "La acompañan Anna y Dmitry.", "Anna and Dmitry go with her."]
      ]
    }
  ],
  finals: [
    {
      ru: "Где оформляют документы Марии?",
      es: "¿Dónde tramitan los documentos de María?",
      en: "Where do they process Maria's documents?",
      evidence: ["s05", "s08"],
      answer: "c",
      trap: "lugar",
      newWords: 3,
      options: [
        ["a", "На третьем этаже в палате.", "El registro está abajo; la tercera planta es el destino del pase.", "Registration is downstairs; the third floor is the destination of the pass."],
        ["b", "В лаборатории рядом с лифтом.", "El laboratorio aparece más tarde, con los análisis.", "The lab appears later, with the blood tests."],
        ["c", "На первом этаже больницы, сразу у входа, дежурная сестра уточняет данные и выдает пропуск, который Анна забирает, пока Дмитрий несёт её маленькую сумку с вещами.", "", ""],
        ["d", "В кабинете номер семь.", "Allí se hace la ecografía, no el registro.", "That is where the ultrasound is done, not registration."],
        ["e", "У главного входа, где ждёт такси.", "El taxi aparece al final del relato.", "The taxi appears at the end of the story."]
      ]
    },
    {
      ru: "Когда у Марии поднялась температура?",
      es: "¿Cuándo subió la fiebre de María?",
      en: "When did Maria's fever rise?",
      evidence: ["s11", "s12"],
      answer: "b",
      trap: "tiempo",
      newWords: 3,
      options: [
        ["a", "Сегодня утром, перед завтраком.", "El texto dice que fue ayer, después de comer.", "The text says it was yesterday, after lunch."],
        ["b", "Вчера после обеда у неё началась боль, а к вечеру градусник показал тридцать восемь, хотя Анна сначала думала, что это просто гастрит от салата.", "", ""],
        ["c", "Ночью, когда они уже ехали.", "Por la noche empeoró el dolor, pero la fiebre fue el día anterior.", "The pain worsened at night, but the fever was the previous day."],
        ["d", "Сегодня после ультразвука.", "La ecografía se hace más tarde, en otro momento del día.", "The ultrasound is done later, at another time of day."],
        ["e", "Три дня назад.", "El relato habla del día de ayer.", "The story refers to yesterday."]
      ]
    },
    {
      ru: "В каком кабинете делают ультразвук?",
      es: "¿En qué consulta hacen la ecografía?",
      en: "In which room is the ultrasound done?",
      evidence: ["s19", "s20"],
      answer: "d",
      trap: "numero",
      newWords: 3,
      options: [
        ["a", "В кабинете номер пять.", "Es el número siete, frente al ascensor.", "It is number seven, opposite the lift."],
        ["b", "В операционной на втором этаже.", "La ecografía es antes de la cirugía y en otro sitio.", "The ultrasound is before surgery and elsewhere."],
        ["c", "В лаборатории, где сдают кровь.", "Los análisis y la ecografía se realizan en lugares distintos.", "The blood test and the ultrasound are done in different places."],
        ["d", "Его делает другой врач, а не Ирина Петровна, и кабинет этот стоит прямо напротив лифта, так что Дмитрий приводит Марию без труда, а Анна идёт рядом.", "", ""],
        ["e", "На третьем этаже в палате.", "La sala está en la tercera planta; la ecografía es en otro lugar.", "The ward is on the third floor; the ultrasound is elsewhere."]
      ]
    },
    {
      ru: "Кто привёз Марии паспорт?",
      es: "¿Quién trajo el pasaporte de María?",
      en: "Who brought Maria's passport?",
      evidence: ["s04", "s06"],
      answer: "a",
      trap: "persona",
      newWords: 3,
      options: [
        ["a", "Её сестра, потому что Дмитрий позвонил ей и попросил привезти документ; потом Мария показывает паспорт дежурной сестре, когда та уточняет имя и дату рождения.", "", ""],
        ["b", "Анна принесла его из дома.", "Anna trajo la bolsa, no el pasaporte.", "Anna brought the bag, not the passport."],
        ["c", "Дмитрий нашёл его в сумке.", "Dmitry telefoneó a la hermana; él no lo trajo.", "Dmitry phoned the sister; he did not bring it."],
        ["d", "Дежурная сестра выдала паспорт.", "La enfermera pide el documento, no lo entrega.", "The nurse asks for the document, she does not hand it over."],
        ["e", "Мария забыла его дома.", "El texto dice que la hermana lo trajo.", "The text says the sister brought it."]
      ]
    },
    {
      ru: "Что Марии запрещено в первые сутки?",
      es: "¿Qué tiene prohibido María el primer día?",
      en: "What is Maria not allowed to do on the first day?",
      evidence: ["s33", "s34"],
      answer: "e",
      trap: "negacion",
      newWords: 3,
      options: [
        ["a", "Читать книгу.", "Anna le lleva un libro justo después.", "Anna brings her a book right after that."],
        ["b", "Слушать врача.", "Escucha al médico y sigue sus indicaciones.", "She listens to the doctor and follows his instructions."],
        ["c", "Пить воду маленькими глотками.", "Solo se prohíbe beber mucha agua de una vez.", "Only drinking a lot of water at once is forbidden."],
        ["d", "Звонить домой.", "Dmitry ya llamó antes de la operación.", "Dmitry had called before the operation."],
        ["e", "Вставать и пить много воды, поэтому она лежит, а капельница идёт всю ночь и наконец даёт ей спать спокойно, хотя сначала боль мешала отдыхать.", "", ""]
      ]
    },
    {
      ru: "Какой диагноз поставили Марии?",
      es: "¿Qué diagnóstico recibió María?",
      en: "What diagnosis did Maria receive?",
      evidence: ["s21", "s22", "s23"],
      answer: "c",
      trap: "palabra",
      newWords: 4,
      options: [
        ["a", "Гастрит после салата.", "Fue la primera sospecha de Anna, no el diagnóstico.", "That was Anna's first guess, not the diagnosis."],
        ["b", "Простуда с температурой.", "El cirujano habla de apendicitis aguda.", "The surgeon speaks of acute appendicitis."],
        ["c", "Острый аппендицит, при котором врач настаивает на операции, хотя Мария надеялась, что всё пройдёт само, и Анна подтверждает, что откладывать нельзя даже после согласия.", "", ""],
        ["d", "Воспаление горла.", "El médico solo miró la garganta, pero el diagnóstico fue otro.", "The doctor only looked at her throat, but the diagnosis was different."],
        ["e", "Никакого диагноза.", "El cirujano lo nombra claramente.", "The surgeon names it clearly."]
      ]
    },
    {
      ru: "Куда идёт Анна с результатами анализов?",
      es: "¿Adónde va Anna con los resultados?",
      en: "Where does Anna go with the results?",
      evidence: ["s17"],
      answer: "b",
      trap: "direccion",
      newWords: 3,
      options: [
        ["a", "В операционную.", "Todavía no era la hora de la operación.", "It was not yet time for the operation."],
        ["b", "В лабораторию, где сдают кровь, и возвращается оттуда примерно через сорок минут с готовыми результатами для врача, пока Дмитрий остаётся с Марией и успокаивает её.", "", ""],
        ["c", "В кабинет ультразвука.", "La ecografía viene después, con otro médico.", "The ultrasound comes later, with another doctor."],
        ["d", "На первый этаж к регистратуре.", "El registro ya quedó atrás, al llegar.", "Registration was done on arrival."],
        ["e", "Домой за документами.", "Los documentos los trajo la hermana.", "The sister brought the documents."]
      ]
    },
    {
      ru: "Во сколько началась операция?",
      es: "¿A qué hora empezó la operación?",
      en: "What time did the operation start?",
      evidence: ["s25", "s28"],
      answer: "d",
      trap: "tiempo",
      newWords: 3,
      options: [
        ["a", "В шесть вечера.", "Fue a las siete.", "It was at seven."],
        ["b", "В половине восьмого.", "A las siete y media Anna miró el reloj; la operación empezó a las siete.", "At half past seven Anna checked her watch; the operation had started at seven."],
        ["c", "Утром в семь.", "Fue por la tarde, no por la mañana.", "It was in the evening, not in the morning."],
        ["d", "В семь часов вечера медсестра отвела Марию в операционную на втором этаже, и к половине восьмого Анна уже смотрела на часы в коридоре вместе с Дмитрием.", "", ""],
        ["e", "В девять вечера.", "Las nueve no se mencionan en el relato.", "Nine o'clock is not mentioned in the story."]
      ]
    },
    {
      ru: "Кто поддерживает Марию, когда она ходит?",
      es: "¿Quién ayuda a María a caminar?",
      en: "Who helps Maria walk?",
      evidence: ["s37", "s38"],
      answer: "a",
      trap: "persona",
      newWords: 3,
      options: [
        ["a", "Анна держит её под руку, а Дмитрий идёт рядом, когда на третий день, после разрешения врача вставать, она делает первые шаги по коридору уже без капельницы.", "", ""],
        ["b", "Только Дмитрий.", "Anna también la sujeta; Dmitry camina a su lado.", "Anna also supports her; Dmitry walks beside her."],
        ["c", "Дежурная медсестра.", "La enfermera está en el registro, no en el paseo.", "The nurse is at reception, not on the walk."],
        ["d", "Врач Ирина Петровна.", "Ella la examina, pero no acompaña el paseo.", "She examines her but does not join the walk."],
        ["e", "Сестра Марии.", "La hermana solo trajo el pasaporte.", "The sister only brought the passport."]
      ]
    },
    {
      ru: "На какой день снимают швы?",
      es: "¿En qué día le quitan las suturas?",
      en: "On which day are the stitches removed?",
      evidence: ["s39"],
      answer: "c",
      trap: "numero",
      newWords: 3,
      options: [
        ["a", "На третий день.", "El tercer día es el de los primeros pasos.", "The third day is for the first steps."],
        ["b", "На шестой день.", "El sexto día es el del alta médica.", "The sixth day is the discharge."],
        ["c", "На пятый день, после нескольких дней постельного режима, врач осматривает маленькие швы и говорит, что они почти не видны и уже не мешают Марии.", "", ""],
        ["d", "На второй день.", "El texto no habla de retirar las suturas el segundo día.", "The text does not mention removing stitches on day two."],
        ["e", "Через две недели.", "Dos semanas es el plazo para no levantar peso.", "Two weeks is the period for not lifting heavy things."]
      ]
    },
    {
      ru: "Что сказал хирург после операции?",
      es: "¿Qué dijo el cirujano tras la operación?",
      en: "What did the surgeon say after the operation?",
      evidence: ["s29", "s30"],
      answer: "b",
      trap: "negacion",
      newWords: 4,
      options: [
        ["a", "Что операция длилась пятнадцать минут.", "Quince minutos es el tiempo hasta que salió, no la duración.", "Fifteen minutes is the time until he came out, not the duration."],
        ["b", "Что всё прошло удачно, никаких осложнений не возникло, и он вышел к ожидавшим с улыбкой через пятнадцать минут, хотя Анна не могла сидеть на месте от волнения.", "", ""],
        ["c", "Что Марии нужно остаться ещё на неделю.", "Al contrario, se recupera y se marcha el sexto día.", "On the contrary, she recovers and leaves on the sixth day."],
        ["d", "Что операцию придётся повторить.", "El cirujano dice que todo salió bien.", "The surgeon says everything went well."],
        ["e", "Что Дмитрий должен заплатить.", "No se menciona ningún pago.", "No payment is mentioned."]
      ]
    },
    {
      ru: "Что Анна записала в телефон?",
      es: "¿Qué anotó Anna en el teléfono?",
      en: "What did Anna write down in her phone?",
      evidence: ["s42", "s43"],
      answer: "e",
      trap: "palabra",
      newWords: 4,
      options: [
        ["a", "Номер такси.", "Dmitry llamó al taxi; Anna no anotó el número.", "Dmitry called the taxi; Anna did not note the number."],
        ["b", "Список продуктов.", "Esa es otra historia de compras.", "That belongs to the shopping story."],
        ["c", "Телефон врача.", "Anotó las indicaciones, no un número de teléfono.", "She noted the instructions, not a phone number."],
        ["d", "Дату рождения Марии.", "La fecha se dio en el registro, al llegar.", "The date was given at registration on arrival."],
        ["e", "Советы врача о лекарствах и о том, что две недели нельзя поднимать тяжёлое, чтобы потом ничего не забыть дома, и Анна внимательно слушала, пока Дмитрий звонил в такси.", "", ""]
      ]
    }
  ]
});
