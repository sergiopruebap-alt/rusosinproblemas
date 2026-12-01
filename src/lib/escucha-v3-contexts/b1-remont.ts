// B1 · Ремонт: reforma del piso, pintura, muebles, obreros, presupuesto y
// retraso en la entrega, como relato continuo inspirado en el libro.

import { buildV3Context } from "../escucha-v3-builder";

export const B1_REMONT = buildV3Context({
  id: "b1-remont",
  level: "B1",
  labelRu: "Ремонт",
  title: ["La reforma", "The renovation"],
  description: [
    "Anna y Dmitry planean pintar su piso y comprar muebles nuevos; con el consejo de María calculan el presupuesto, contratan a unos obreros y sortean un retraso en la entrega.",
    "Anna and Dmitry plan to paint their flat and buy new furniture; with Maria's advice they work out a budget, hire some workers and cope with a delivery delay."
  ],
  requires: ["b1-internet"],
  sourceLabel: "PDF de Sputnik",
  sourceReference: "Unidad «Ремонт» y vivienda, ampliadas como relato original",
  story: [
    ["s01", "narrator", "Анна и Дмитрий решили сделать ремонт в своей квартире."],
    ["s02", "anna", "Сначала нужно покрасить стены и купить новые шторы."],
    ["s03", "dmitry", "Я нарисовал план: диван у окна, стол у двери."],
    ["s04", "narrator", "На бумаге осталось много заметок и маленьких стрелок."],
    ["s05", "anna", "Мария советует выбирать светлую краску для гостиной."],
    ["s06", "maria", "Тёмные стены сделают комнату меньше."],
    ["s07", "dmitry", "Тогда возьмём бежевый цвет, он подойдёт к полу."],
    ["s08", "narrator", "Они идут в магазин и вместе выбирают краску."],

    ["s09", "narrator", "В магазине Анна считает цены и записывает их в блокнот."],
    ["s10", "anna", "Краска, валик и грунт стоят пять тысяч рублей."],
    ["s11", "dmitry", "А диван и шкаф могут быть дороже."],
    ["s12", "narrator", "Дмитрий предлагает сначала купить только самое нужное."],
    ["s13", "anna", "Но мы обещали заменить старый шкаф."],
    ["s14", "maria", "Посмотрите скидки, сейчас много товаров дешевле."],
    ["s15", "narrator", "Анна вычитает скидку и получает хорошую сумму."],
    ["s16", "dmitry", "Бюджет готов, осталось найти рабочих."],

    ["s17", "narrator", "Дмитрий звонит мастеру по рекомендации Марии."],
    ["s18", "dmitry", "Здравствуйте, нам нужно покрасить две комнаты."],
    ["s19", "narrator", "Мастер называет срок и просит предоплату."],
    ["s20", "anna", "Сколько дней займёт работа? Нам важно успеть к отпуску."],
    ["s21", "narrator", "Рабочие приходят в понедельник утром и приносят инструменты."],
    ["s22", "dmitry", "Мы застелим пол плёнкой перед покраской."],
    ["s23", "anna", "Я уже убрала ковёр и закрыла окна."],
    ["s24", "narrator", "Первый день проходит спокойно, стены становятся светлыми."],

    ["s25", "narrator", "На второй день привозят новый диван и шкаф."],
    ["s26", "maria", "Диван почти такой, как на картинке в журнале."],
    ["s27", "anna", "Он широкий, но проходит в дверь без проблем."],
    ["s28", "dmitry", "Поставим его у окна, как в плане."],
    ["s29", "narrator", "Шкаф собирают долго, один винт не подходит."],
    ["s30", "anna", "Не спешите, лучше всё проверить сразу."],
    ["s31", "narrator", "Нашли винт в коробке, и сборка идёт дальше."],
    ["s32", "narrator", "К вечеру мебель стоит на своих местах."],

    ["s33", "narrator", "Мастер обещал закончить в пятницу, но задерживается."],
    ["s34", "dmitry", "Что случилось? Мы ждём уже третий день."],
    ["s35", "narrator", "Рабочий объясняет, что краска высыхает медленнее."],
    ["s36", "anna", "Значит, мы не успеем покрасить коридор вовремя."],
    ["s37", "maria", "Можно перенести покраску коридора на субботу."],
    ["s38", "dmitry", "Позвоним мастеру и обсудим новый срок."],
    ["s39", "narrator", "Они договариваются перенести работу на выходные."],
    ["s40", "anna", "Главное, чтобы всё было сделано хорошо."],

    ["s41", "narrator", "В субботу рабочие возвращаются и красят коридор."],
    ["s42", "dmitry", "Сегодня закончим, потом уберём инструменты."],
    ["s43", "anna", "Я уже поставила шторы на окна."],
    ["s44", "maria", "Комната стала светлее, мне нравится бежевый цвет."],
    ["s45", "narrator", "Дмитрий проверяет счёт и сравнивает его с блокнотом."],
    ["s46", "anna", "Сумма совпадает, скидку тоже учли."],
    ["s47", "narrator", "Анна пишет Марии и благодарит за советы."],
    ["s48", "narrator", "Вечером они пьют чай в обновлённой квартире."]
  ],
  parts: [
    ["Parte 1 · El proyecto", "Part 1 · The plan"],
    ["Parte 2 · El presupuesto", "Part 2 · The budget"],
    ["Parte 3 · Los obreros", "Part 3 · The workers"],
    ["Parte 4 · Los muebles", "Part 4 · The furniture"],
    ["Parte 5 · El retraso", "Part 5 · The delay"],
    ["Parte 6 · La casa renovada", "Part 6 · The renovated flat"]
  ],
  partExercises: [
    {
      answer: "a",
      newWords: 4,
      options: [
        ["a", "Анна и Дмитрий планируют обновить квартиру: покрасить стены, купить шторы и поставить диван у окна, выбрав светлую краску вместе с Марией.", "", ""],
        ["b", "Они уже закончили ремонт и пьют чай.", "Todavía están planeando y comprando materiales.", "They are still planning and buying materials."],
        ["c", "Мария красит стены у себя дома.", "Solo aconseja sobre los colores.", "She only advises about colours."],
        ["d", "Дмитрий хочет поставить стол у окна.", "El plano pone el sofá junto a la ventana y la mesa junto a la puerta.", "The plan puts the sofa by the window and the table by the door."],
        ["e", "Они выбирают тёмную краску для пола.", "Han elegido un color beige claro para las paredes.", "They chose a light beige colour for the walls."]
      ]
    },
    {
      answer: "c",
      newWords: 4,
      options: [
        ["a", "Они тратят все деньги на диван.", "Primero compran lo necesario y dejan el resto para después.", "They buy the essentials first and leave the rest for later."],
        ["b", "Скидок в магазине нет.", "María dice que ahora hay muchas rebajas.", "Maria says there are many discounts now."],
        ["c", "Сначала супруги считают стоимость материалов с учётом скидок, а затем решают, что дорогую мебель купят позже, и в блокноте остаётся приемлемая сумма.", "", ""],
        ["d", "Анна не записывает цены.", "Anota cada precio en su bloc.", "She writes down every price in her notebook."],
        ["e", "Бюджет рассчитан только на шторы.", "Incluye pintura, rodillo, imprimación y muebles.", "It includes paint, roller, primer and furniture."]
      ]
    },
    {
      answer: "b",
      newWords: 4,
      options: [
        ["a", "Мастер приходит без инструментов.", "Los trabajadores traen sus herramientas.", "The workers bring their tools."],
        ["b", "Мастер, найденный по совету Марии, приходит в понедельник с инструментами и начинает красить стены, пока Анна готовит комнату к работе.", "", ""],
        ["c", "Рабочие начинают в пятницу.", "Llegan el lunes por la mañana.", "They arrive on Monday morning."],
        ["d", "Анна просит предоплату у мастера.", "Es el maestro quien pide el anticipo.", "It is the master who asks for the deposit."],
        ["e", "Дмитрий сам красит все комнаты.", "Llama al maestro y luego ayuda a preparar el suelo.", "He calls the master and then helps prepare the floor."]
      ]
    },
    {
      answer: "e",
      newWords: 4,
      options: [
        ["a", "Диван не проходит в дверь.", "Aunque es ancho, entra sin problemas.", "Although it is wide, it goes in without problems."],
        ["b", "Шкаф собирают за пять минут.", "Tardan bastante y falta un tornillo.", "It takes quite a while and a screw is missing."],
        ["c", "Мебель привозят в понедельник.", "Llega el segundo día de trabajo.", "It arrives on the second day of work."],
        ["d", "Дмитрий ставит диван у двери.", "Lo colocan junto a la ventana según el plano.", "They put it by the window as planned."],
        ["e", "Диван ставят у окна, как было в плане, а сборка шкафа идёт медленно, пока не находят подходящий винт в коробке.", "", ""]
      ]
    },
    {
      answer: "d",
      newWords: 4,
      options: [
        ["a", "Мастер заканчивает вовремя в пятницу.", "Se retrasa y no termina el viernes.", "He is delayed and does not finish on Friday."],
        ["b", "Краска высыхает быстрее, чем нужно.", "Se seca más despacio de lo previsto.", "It dries more slowly than expected."],
        ["c", "Анна не хочет ждать и уезжает.", "Prefiere que todo esté bien hecho.", "She prefers everything to be done well."],
        ["d", "Из-за медленной сушки краски сроки срываются, поэтому Анна и Дмитрий звонят мастеру и переносят покраску коридора на выходные по совету Марии.", "", ""],
        ["e", "Дворник красит коридор.", "Vuelven los mismos obreros el sábado.", "The same workers return on Saturday."]
      ]
    },
    {
      answer: "c",
      newWords: 4,
      options: [
        ["a", "Счёт не совпадает с блокнотом.", "La cantidad coincide y el descuento está incluido.", "The amount matches and the discount is included."],
        ["b", "Шторы так и не повесили.", "Anna ya las ha puesto en las ventanas.", "Anna has already put them up."],
        ["c", "В субботу коридор наконец красят, Дмитрий сверяет счёт с записями, и все остаются довольны обновлённой квартирой за чаем и разговором с Марией.", "", ""],
        ["d", "Мария сердится из-за цвета.", "Le gusta el color beige y lo dice.", "She likes the beige colour and says so."],
        ["e", "Они снова убирают инструменты в понедельник.", "Los recogen el mismo sábado al terminar.", "They clear them away on Saturday when finished."]
      ]
    }
  ],
  finals: [
    {
      ru: "Что Анна хочет покрасить сначала?",
      es: "¿Qué quiere pintar Anna primero?",
      en: "What does Anna want to paint first?",
      evidence: ["s02", "s05"],
      answer: "b",
      trap: "palabra",
      newWords: 4,
      options: [
        ["a", "Пол в коридоре.", "Al principio habla de las paredes y las cortinas.", "At first she talks about the walls and curtains."],
        ["b", "Помимо новых штор Анна планирует сначала обновить стены, чтобы гостиная выглядела светлее и комнаты стали уютнее после ремонта вместе с Дмитрием.", "", ""],
        ["c", "Старый шкаф.", "El armario se sustituye después.", "The wardrobe is replaced later."],
        ["d", "Дверь в спальню.", "La puerta solo aparece en el plano.", "The door only appears in the plan."],
        ["e", "Ничего, она сразу покупает мебель.", "La pintura es la primera tarea.", "Painting is the first task."]
      ]
    },
    {
      ru: "Где Дмитрий планирует поставить диван?",
      es: "¿Dónde planea Dmitry poner el sofá?",
      en: "Where does Dmitry plan to put the sofa?",
      evidence: ["s03", "s28"],
      answer: "a",
      trap: "lugar",
      newWords: 3,
      options: [
        ["a", "Диван должен стоять рядом с окном, как Дмитрий нарисовал на плане, а стол остаётся около двери в общей комнате.", "", ""],
        ["b", "У двери.", "Ese es el sitio de la mesa.", "That is where the table goes."],
        ["c", "В спальне.", "El plan se refiere a la zona común.", "The plan refers to the living area."],
        ["d", "На кухне.", "No se menciona la cocina en el plano.", "The kitchen is not mentioned in the plan."],
        ["e", "У батареи.", "La ventana es el lugar indicado.", "The window is the indicated place."]
      ]
    },
    {
      ru: "Какой цвет выбирают для гостиной?",
      es: "¿Qué color eligen para el salón?",
      en: "Which colour do they choose for the living room?",
      evidence: ["s05", "s06", "s07"],
      answer: "c",
      trap: "palabra",
      newWords: 3,
      options: [
        ["a", "Тёмный цвет.", "Maria dice que las paredes oscuras reducen la habitación.", "Maria says dark walls make the room smaller."],
        ["b", "Белый цвет.", "El color elegido es beige.", "The chosen colour is beige."],
        ["c", "Для гостиной выбирают бежевый цвет, потому что он подходит к полу и кажется более светлым, чем тёмный, по мнению Марии.", "", ""],
        ["d", "Зелёный цвет.", "No se menciona ese color.", "That colour is not mentioned."],
        ["e", "Серый цвет.", "Hablan de un tono claro y beige.", "They speak of a light beige tone."]
      ]
    },
    {
      ru: "Сколько стоят краска, валик и грунт?",
      es: "¿Cuánto cuestan la pintura, el rodillo y la imprimación?",
      en: "How much do the paint, roller and primer cost?",
      evidence: ["s09", "s10"],
      answer: "e",
      trap: "numero",
      newWords: 4,
      options: [
        ["a", "Пятьсот рублей.", "Son cinco mil rublos.", "It is five thousand roubles."],
        ["b", "Пятнадцать тысяч рублей.", "La cifra es cinco mil.", "The figure is five thousand."],
        ["c", "Пять тысяч долларов.", "Es en rublos, no en dólares.", "It is in roubles, not dollars."],
        ["d", "Цену не записали.", "Anna apunta todos los precios.", "Anna writes down all the prices."],
        ["e", "Материалы для покраски обходятся в пять тысяч рублей, при этом Анна записывает каждую цену в блокнот перед покупкой вместе с Дмитрием.", "", ""]
      ]
    },
    {
      ru: "Кто рекомендует мастера?",
      es: "¿Quién recomienda al maestro?",
      en: "Who recommends the master craftsman?",
      evidence: ["s14", "s17"],
      answer: "a",
      trap: "persona",
      newWords: 3,
      options: [
        ["a", "Мастер приходит по рекомендации Марии, она же советует посмотреть скидки и выбрать светлую краску для стен перед началом ремонта.", "", ""],
        ["b", "Дмитрий нашёл мастера в журнале.", "Fue María quien lo recomendó.", "It was Maria who recommended him."],
        ["c", "Мастер сам позвонил им.", "Es Dmitry quien le llama.", "It is Dmitry who calls him."],
        ["d", "Анна просила соседа.", "La recomendación viene de María.", "The recommendation comes from Maria."],
        ["e", "Никто, они выбрали первого попавшегося.", "Hay una recomendación explícita.", "There is an explicit recommendation."]
      ]
    },
    {
      ru: "Когда приходят рабочие?",
      es: "¿Cuándo llegan los obreros?",
      en: "When do the workers arrive?",
      evidence: ["s21", "s23"],
      answer: "d",
      trap: "tiempo",
      newWords: 3,
      options: [
        ["a", "В воскресенье вечером.", "El texto dice el lunes por la mañana.", "The text says Monday morning."],
        ["b", "В пятницу.", "El viernes era el plazo previsto.", "Friday was the original deadline."],
        ["c", "В субботу.", "El sábado vuelven para el pasillo.", "They return on Saturday for the hallway."],
        ["d", "Рабочие появляются в понедельник утром с инструментами, до этого Анна успевает убрать ковёр и закрыть окна в своей квартире.", "", ""],
        ["e", "Они уже работали вчера.", "El lunes es el primer día.", "Monday is the first day."]
      ]
    },
    {
      ru: "Что Анна убирает перед покраской?",
      es: "¿Qué retira Anna antes de pintar?",
      en: "What does Anna remove before painting?",
      evidence: ["s22", "s23"],
      answer: "c",
      trap: "caso",
      newWords: 4,
      options: [
        ["a", "Шторы с окон.", "Las cortinas se ponen al final.", "The curtains are put up at the end."],
        ["b", "Мебель из комнаты.", "No dice que saque los muebles.", "It does not say she takes out the furniture."],
        ["c", "Перед покраской Анна убирает ковёр с пола и закрывает окна, а Дмитрий стелет плёнку, чтобы защитить мебель от случайных капель краски.", "", ""],
        ["d", "Инструменты рабочих.", "Los obreros los traen consigo.", "The workers bring them along."],
        ["e", "Старый шкаф.", "El armario se cambia más tarde.", "The wardrobe is changed later."]
      ]
    },
    {
      ru: "Какая деталь не подходит при сборке?",
      es: "¿Qué pieza no encaja al montar?",
      en: "Which piece does not fit during assembly?",
      evidence: ["s29", "s31"],
      answer: "b",
      trap: "palabra",
      newWords: 3,
      options: [
        ["a", "Ножка дивана.", "El sofá no da problemas.", "The sofa causes no problem."],
        ["b", "При сборке шкафа один винт сначала не подходит, но его находят в коробке, и работа продолжается без остановки до самого вечера.", "", ""],
        ["c", "Дверца шкафа.", "La pieza mencionada es un tornillo.", "The piece mentioned is a screw."],
        ["d", "Полка для книг.", "No se habla de estantes.", "No shelves are mentioned."],
        ["e", "Всё подходит сразу.", "Al principio falta un tornillo adecuado.", "At first a suitable screw is missing."]
      ]
    },
    {
      ru: "Почему мастер задерживается?",
      es: "¿Por qué se retrasa el maestro?",
      en: "Why is the master delayed?",
      evidence: ["s33", "s35", "s36"],
      answer: "c",
      trap: "tiempo",
      newWords: 4,
      options: [
        ["a", "Потому что не привезли мебель.", "La razón es el secado de la pintura.", "The reason is the drying paint."],
        ["b", "Потому что рабочие ушли в отпуск.", "No se menciona ningún viaje.", "No trip is mentioned."],
        ["c", "Краска сохнет медленнее, чем рассчитывал мастер, поэтому работа в пятницу не заканчивается и срок приходится менять на более поздний день.", "", ""],
        ["d", "Потому что Анна изменила цвет.", "El color se eligió antes de empezar.", "The colour was chosen before starting."],
        ["e", "Потому что сломался инструмент.", "El problema está en el secado.", "The problem is the drying."]
      ]
    },
    {
      ru: "Что предлагает Мария?",
      es: "¿Qué propone María?",
      en: "What does Maria suggest?",
      evidence: ["s37", "s38", "s39"],
      answer: "a",
      trap: "persona",
      newWords: 4,
      options: [
        ["a", "Мария предлагает перенести покраску коридора на субботу, и Дмитрий звонит мастеру, чтобы обсудить новый срок вместе с Анной перед выходными.", "", ""],
        ["b", "Она предлагает красить ночью.", "Habla del sábado, no de la noche.", "She talks about Saturday, not night."],
        ["c", "Она советует нанять ещё рабочих.", "Solo propone cambiar el día.", "She only suggests changing the day."],
        ["d", "Она требует вернуть предоплату.", "No pide devolver el anticipo.", "She does not ask for the deposit back."],
        ["e", "Она хочет покрасить коридор сама.", "La pintura la hacen los obreros.", "The workers do the painting."]
      ]
    },
    {
      ru: "Сколько дней они ждут рабочих?",
      es: "¿Cuántos días llevan esperando a los obreros?",
      en: "How many days have they been waiting for the workers?",
      evidence: ["s34", "s35"],
      answer: "d",
      trap: "numero",
      newWords: 3,
      options: [
        ["a", "Один день.", "Dmitry dice que ya es el tercero.", "Dmitry says it is already the third."],
        ["b", "Два дня.", "No son dos, sino tres.", "It is not two but three."],
        ["c", "Четыре дня.", "El texto dice tres días.", "The text says three days."],
        ["d", "Они ждут рабочих уже третий день, потому что краска ещё не высохла, и мастер просит немного подождать до субботы включительно.", "", ""],
        ["e", "Они почти не ждали.", "La espera se ha alargado.", "The wait has been long."]
      ]
    },
    {
      ru: "Что делает Дмитрий в конце ремонта?",
      es: "¿Qué hace Dmitry al final de la reforma?",
      en: "What does Dmitry do at the end of the renovation?",
      evidence: ["s45", "s46", "s47"],
      answer: "b",
      trap: "persona",
      newWords: 4,
      options: [
        ["a", "Он уезжает в отпуск.", "El viaje solo se menciona como motivo del plazo.", "The trip is only mentioned as a reason for the deadline."],
        ["b", "В конце Дмитрий проверяет счёт и сравнивает сумму со своими записями, убедившись, что скидка учтена правильно, и Анна благодарит Марию за помощь.", "", ""],
        ["c", "Он моет пол.", "Recogen las herramientas, pero no se dice que lave.", "They clear the tools, but no washing is mentioned."],
        ["d", "Он пишет Марии.", "Esa es Anna, que da las gracias.", "That is Anna, who gives thanks."],
        ["e", "Он снова звонит мастеру.", "La llamada fue antes del sábado.", "The call was before Saturday."]
      ]
    }
  ]
});
