// A2 · Книга: club de lectura, ampliado desde la unidad de
// Спутник como relato original sobre una reseña de biblioteca.

import { buildV3Context } from "../escucha-v3-builder";

export const A2_KNIGA = buildV3Context({
  id: "a2-kniga",
  level: "A2",
  labelRu: "Книга",
  title: ["El club de lectura", "The book club"],
  description: [
    "Anna y Dmitry comentan una novela en el club de lectura, describen a los personajes y preparan juntos una reseña para la biblioteca.",
    "Anna and Dmitry discuss a novel at the book club, describe the characters and write a review together for the library."
  ],
  requires: ["a2-prazdnik"],
  sourceLabel: "PDF de Sputnik",
  sourceReference: "Unidad «Книга» de Спутник, ampliada como relato original sobre un club de lectura",
  story: [
    ["s01", "narrator", "В библиотеке сегодня собирается клуб чтения."],
    ["s02", "anna", "Я пришла раньше, чтобы взять книгу с полки."],
    ["s03", "narrator", "Дмитрий опаздывает, но уже идёт по коридору."],
    ["s04", "dmitry", "Извините, я нашёл место у окна."],
    ["s05", "anna", "Сегодня мы обсуждаем роман о старом порту."],
    ["s06", "narrator", "На столе лежат две тетради и карандаш."],
    ["s07", "dmitry", "Я прочитал книгу за три вечера."],
    ["s08", "narrator", "Анна открывает тетрадь и пишет первую запись."],

    ["s09", "narrator", "Главная героиня — девушка по имени Вера."],
    ["s10", "anna", "Она смелая, но часто сомневается в себе."],
    ["s11", "dmitry", "Мне нравится её брат, он всегда молчит."],
    ["s12", "narrator", "Брат работает в порту и ждёт письма."],
    ["s13", "anna", "Вера пишет письма отцу каждую неделю."],
    ["s14", "narrator", "В конце романа она возвращается домой."],
    ["s15", "narrator", "Анна подчёркивает это место карандашом."],
    ["s16", "dmitry", "Дмитрий спорит: финал слишком быстрый."],

    ["s17", "narrator", "Клуб читает вслух короткий отрывок о шторме."],
    ["s18", "dmitry", "Здесь автор пишет о страхе, но не прямо."],
    ["s19", "anna", "Я думаю, шторм меняет Веру."],
    ["s20", "narrator", "Дмитрий не согласен и перелистывает страницы."],
    ["s21", "dmitry", "Вера меняется раньше, в сцене с письмом."],
    ["s22", "anna", "Тогда давай сравним эти две сцены."],
    ["s23", "narrator", "Они читают снова и делают пометки."],
    ["s24", "narrator", "У Анны на листе три вопроса для группы."],

    ["s25", "narrator", "Библиотекарь просит рецензию для стенда в холле."],
    ["s26", "anna", "Мы напишем её вместе, после обсуждения."],
    ["s27", "dmitry", "Сначала назовём автора и год издания."],
    ["s28", "narrator", "Анна записывает название романа крупными буквами."],
    ["s29", "anna", "Нужно рассказать о героине и не раскрывать финал."],
    ["s30", "dmitry", "Я добавлю, что язык книги простой и ясный."],
    ["s31", "narrator", "Анна стирает одно слово и пишет другое."],
    ["s32", "narrator", "Черновик рецензии готов к концу встречи."],

    ["s33", "narrator", "Мария заходит с двумя стаканами чая."],
    ["s34", "maria", "Я слышала, вы спорите о романе."],
    ["s35", "anna", "Да, мы никак не решим, где начинается перемена."],
    ["s36", "maria", "Прочитайте абзац про письмо ещё раз."],
    ["s37", "dmitry", "Ты права, там всё понятно."],
    ["s38", "narrator", "Мария садится рядом и смотрит тетрадь."],
    ["s39", "maria", "Рецензия должна быть честной, но доброй."],
    ["s40", "anna", "Тогда оставим этот абзац в конце."],

    ["s41", "narrator", "Группа собирается и обсуждает черновик вслух."],
    ["s42", "dmitry", "Мы написали о море, о Вере и о письмах."],
    ["s43", "narrator", "Библиотекарь читает текст и кивает."],
    ["s44", "anna", "Завтра рецензию повесят у входа."],
    ["s45", "dmitry", "Я возьму книгу домой, чтобы перечитать финал."],
    ["s46", "narrator", "Анна закрывает тетрадь и убирает карандаш."],
    ["s47", "narrator", "Дмитрий помогает поставить стулья на места."],
    ["s48", "narrator", "Клуб расходится, но они уже выбирают следующий роман."]
  ],
  parts: [
    ["Parte 1 · La reunión", "Part 1 · The meeting"],
    ["Parte 2 · Los personajes", "Part 2 · The characters"],
    ["Parte 3 · El debate", "Part 3 · The discussion"],
    ["Parte 4 · La reseña", "Part 4 · The review"],
    ["Parte 5 · La ayuda de María", "Part 5 · Maria's help"],
    ["Parte 6 · El resultado", "Part 6 · The result"]
  ],
  partExercises: [
    {
      answer: "b",
      newWords: 4,
      options: [
        ["a", "Анна опаздывает, а Дмитрий уже пишет записи в тетради.", "Al revés: Anna llega antes y es ella quien escribe la primera nota.", "The other way round: Anna arrives first and she writes the first note."],
        ["b", "Анна приходит в библиотеку первой и берёт книгу, а Дмитрий садится у окна перед началом обсуждения.", "", ""],
        ["c", "Клуб чтения собирается в кафе, а не в библиотеке.", "La reunión tiene lugar en la biblioteca, no en un café.", "The meeting takes place in the library, not in a café."],
        ["d", "Они обсуждают стихи, а не роман о старом порту.", "Se trata de una novela sobre un puerto antiguo, no de poesía.", "It is a novel about an old port, not poetry."],
        ["e", "Дмитрий ещё не читал книгу и ничего о ней не знает.", "Dice que la leyó en tres veladas.", "He says he read it in three evenings."]
      ]
    },
    {
      answer: "d",
      newWords: 4,
      options: [
        ["a", "Брат Веры работает в школе и громко смеётся.", "En el texto trabaja en el puerto y casi siempre calla.", "In the text he works at the port and almost always stays silent."],
        ["b", "Вера никогда не пишет отцу и не возвращается домой.", "Escribe a su padre cada semana y vuelve a casa al final.", "She writes to her father every week and returns home at the end."],
        ["c", "Дмитрию не нравится брат Веры.", "Dmitry dice que le gusta ese personaje.", "Dmitry says he likes that character."],
        ["d", "Вера отважна, хотя сомневается; брат трудится в порту, а письма она отправляет отцу еженедельно.", "", ""],
        ["e", "В конце книги Вера уезжает в другой город.", "El relato dice que vuelve a casa, no que se vaya.", "The story says she returns home, not that she leaves."]
      ]
    },
    {
      answer: "a",
      newWords: 5,
      options: [
        ["a", "Анна и Дмитрий перечитывают сцену шторма и сцену письма, чтобы решить, когда меняется Вера, и готовят вопросы.", "", ""],
        ["b", "Они спорят о цене книги и совсем не перечитывают текст.", "Discuten sobre el cambio de la heroína y vuelven a leer los pasajes.", "They discuss the heroine's change and reread the passages."],
        ["c", "Дмитрий сразу соглашается с Анной и не ищет другие сцены.", "No está de acuerdo y señala la escena de la carta.", "He disagrees and points to the letter scene."],
        ["d", "Анна записывает готовые ответы вместо вопросов.", "Tiene tres preguntas para el grupo en su hoja.", "She has three questions for the group on her sheet."],
        ["e", "Группа слушает песни, а не читает вслух.", "El club lee un fragmento en voz alta.", "The club reads a passage aloud."]
      ]
    },
    {
      answer: "e",
      newWords: 4,
      options: [
        ["a", "Библиотекарь пишет рецензию вместо них.", "Solo la pide; la escriben Anna y Dmitry.", "He only asks for it; Anna and Dmitry write it."],
        ["b", "Они раскрывают финал, чтобы помочь читателям.", "Acuerdan no revelar el final.", "They agree not to reveal the ending."],
        ["c", "В рецензии нет названия книги и имени автора.", "Anotan el título, el autor y el año.", "They write down the title, the author and the year."],
        ["d", "Дмитрий считает язык книги трудным и непонятным.", "Dice que el lenguaje es sencillo y claro.", "He says the language is simple and clear."],
        ["e", "Анна и Дмитрий пишут рецензию вместе: указывают автора, год, героиню и ясный язык, не раскрывая финал.", "", ""]
      ]
    },
    {
      answer: "c",
      newWords: 4,
      options: [
        ["a", "Мария пришла без чая и сразу ушла.", "Llega con dos vasos de té y se sienta con ellos.", "She arrives with two cups of tea and sits down with them."],
        ["b", "Мария советует пропустить сцену с письмом.", "Al contrario, pide releer el párrafo de la carta.", "On the contrary, she asks them to reread the letter paragraph."],
        ["c", "Мария советует вернуться к письму и просит, чтобы отзыв был правдивым, но добрым, и Анна оставляет абзац.", "", ""],
        ["d", "Анна не слушает Марию и закрывает тетрадь.", "Acepta el consejo y deja el párrafo al final.", "She takes the advice and keeps the paragraph at the end."],
        ["e", "Мария пишет рецензию одна, без Анны и Дмитрия.", "Solo da un consejo; ellos siguen escribiendo juntos.", "She only gives advice; they keep writing together."]
      ]
    },
    {
      answer: "b",
      newWords: 5,
      options: [
        ["a", "Рецензию повесят только через неделю.", "La colgarán mañana a la entrada.", "It will be put up tomorrow at the entrance."],
        ["b", "Библиотекарь одобряет текст, рецензию повесят завтра у входа, а Дмитрий берёт книгу, чтобы перечитать финал.", "", ""],
        ["c", "Дмитрий оставляет книгу в библиотеке и не перечитывает финал.", "Se la lleva a casa para volver a leer el desenlace.", "He takes it home to reread the ending."],
        ["d", "Библиотекарь не доволен текстом.", "Lee el texto y asiente con la cabeza.", "He reads the text and nods."],
        ["e", "Клуб расходится, не выбрав новую книгу.", "Ya están eligiendo la siguiente novela.", "They are already choosing the next novel."]
      ]
    }
  ],
  finals: [
    {
      ru: "Где сегодня собирается клуб чтения?",
      es: "¿Dónde se reúne hoy el club de lectura?",
      en: "Where does the book club meet today?",
      evidence: ["s01", "s02", "s04"],
      answer: "a",
      trap: "lugar",
      newWords: 3,
      options: [
        ["a", "В здании библиотеки, где Анна берёт книгу с полки перед встречей с Дмитрием у окна.", "", ""],
        ["b", "В кафе на углу, где они пьют кофе.", "La reunión es en la biblioteca, no en un café.", "The meeting is in the library, not in a café."],
        ["c", "Дома у Анны, на кухне.", "Anna viene a la biblioteca; no recibe al grupo en casa.", "Anna comes to the library; she does not host the group at home."],
        ["d", "В школе, где работает библиотекарь.", "El bibliotecario está en la biblioteca, no en una escuela.", "The librarian is in the library, not in a school."],
        ["e", "На улице, рядом с остановкой.", "Se reunieron dentro, junto a una ventana.", "They meet indoors, next to a window."]
      ]
    },
    {
      ru: "Кто приходит в библиотеку раньше всех?",
      es: "¿Quién llega primero a la biblioteca?",
      en: "Who arrives at the library first?",
      evidence: ["s02", "s03"],
      answer: "d",
      trap: "persona",
      newWords: 3,
      options: [
        ["a", "Дмитрий приходит первым и занимает стол.", "Anna llegó antes; Dmitry aún camina por el pasillo.", "Anna arrived first; Dmitry is still walking along the corridor."],
        ["b", "Библиотекарь приходит раньше Анны.", "No se dice eso; Anna llegó antes de Dmitry.", "That is not said; Anna arrived before Dmitry."],
        ["c", "Мария первая открывает дверь.", "María aparece más adelante, en la quinta parte.", "Maria appears later, in the fifth part."],
        ["d", "Анна приходит первой и берёт книгу с полки, а Дмитрий ещё шагает по коридору.", "", ""],
        ["e", "Они приходят вместе со всеми.", "Anna está sola cuando coge el libro; Dmitry llega después.", "Anna is alone when she takes the book; Dmitry arrives later."]
      ]
    },
    {
      ru: "Какую книгу обсуждают сегодня в клубе?",
      es: "¿Qué libro comentan hoy en el club?",
      en: "Which book are they discussing at the club today?",
      evidence: ["s05", "s07"],
      answer: "b",
      trap: "palabra",
      newWords: 3,
      options: [
        ["a", "Клуб обсуждает сборник стихов о море.", "Es una novela sobre un puerto, no poesía.", "It is a novel about a port, not poetry."],
        ["b", "Речь идёт о романе про старый порт, который Дмитрий прочитал за три вечера.", "", ""],
        ["c", "Они читают учебник по истории порта.", "Es una obra de ficción, no un manual.", "It is a work of fiction, not a textbook."],
        ["d", "Дмитрий ещё не открывал книгу.", "Dice que la leyó en tres veladas.", "He says he read it in three evenings."],
        ["e", "Речь о пьесе, а не о романе.", "El texto dice explícitamente que es una novela.", "The text explicitly says it is a novel."]
      ]
    },
    {
      ru: "Сколько вечеров Дмитрий читал книгу?",
      es: "¿Cuántas tardes tardó Dmitry en leer el libro?",
      en: "How many evenings did Dmitry spend reading the book?",
      evidence: ["s07", "s08"],
      answer: "e",
      trap: "numero",
      newWords: 3,
      options: [
        ["a", "За один вечер.", "Dice tres tardes, no una.", "He says three evenings, not one."],
        ["b", "За две недели.", "Son tres tardes, no dos semanas.", "It is three evenings, not two weeks."],
        ["c", "Он читал книгу только утром.", "Habla de tres veladas, no de mañanas.", "He speaks of three evenings, not mornings."],
        ["d", "Он не закончил чтение.", "Dice que ya la leyó por completo.", "He says he has already read it all."],
        ["e", "Дмитрий читает книгу по вечерам и заканчивает её на третий вечер, ещё до первой записи в тетради.", "", ""]
      ]
    },
    {
      ru: "Как зовут главную героиню романа?",
      es: "¿Cómo se llama la protagonista de la novela?",
      en: "What is the heroine of the novel called?",
      evidence: ["s08", "s09"],
      answer: "c",
      trap: "persona",
      newWords: 3,
      options: [
        ["a", "Мария.", "María es una visitante de la biblioteca, no la heroína.", "Maria is a library visitor, not the heroine."],
        ["b", "Анна.", "Anna es una de las lectoras del club.", "Anna is one of the club readers."],
        ["c", "Главная героиня романа — девушка Вера, и Анна записывает её имя в тетради перед началом обсуждения.", "", ""],
        ["d", "Имя героини не называется в тексте.", "El texto dice claramente que se llama Vera.", "The text clearly says her name is Vera."],
        ["e", "В романе нет главной героини.", "Sí la hay: se llama Vera.", "There is one: her name is Vera."]
      ]
    },
    {
      ru: "Что делает брат Веры?",
      es: "¿Qué hace el hermano de Vera?",
      en: "What does Vera's brother do?",
      evidence: ["s11", "s12"],
      answer: "a",
      trap: "persona",
      newWords: 3,
      options: [
        ["a", "Брат Веры трудится в порту и ждёт писем, хотя почти всё время молчит.", "", ""],
        ["b", "Он пишет письма отцу Веры.", "Quien escribe al padre es Vera, no su hermano.", "It is Vera who writes to her father, not her brother."],
        ["c", "Он работает в школе и много говорит.", "Trabaja en el puerto y calla casi siempre.", "He works at the port and is almost always silent."],
        ["d", "Он уезжает из порта в конце книги.", "Solo se dice que espera cartas en el puerto.", "We only know that he waits for letters at the port."],
        ["e", "Дмитрию не нравится этот герой.", "Dmitry dice que le gusta.", "Dmitry says he likes him."]
      ]
    },
    {
      ru: "Кому Вера отправляет письма каждую неделю?",
      es: "¿A quién envía Vera cartas cada semana?",
      en: "Who does Vera write letters to every week?",
      evidence: ["s13"],
      answer: "d",
      trap: "caso",
      newWords: 3,
      options: [
        ["a", "Брату, который ждёт её в порту.", "El hermano espera cartas, pero Vera escribe a su padre.", "Her brother waits for letters, but Vera writes to her father."],
        ["b", "Анне, в её тетрадь.", "Anna es la lectora, no la destinataria.", "Anna is the reader, not the recipient."],
        ["c", "Никому, она только читает чужие письма.", "Escribe a su padre todas las semanas.", "She writes to her father every week."],
        ["d", "Вера адресует свои письма отцу и делает это регулярно, раз в семь дней.", "", ""],
        ["e", "Марии, в библиотеку.", "María aparece al final; la destinataria es el padre.", "Maria appears at the end; the recipient is her father."]
      ]
    },
    {
      ru: "В какой момент романа Вера возвращается домой?",
      es: "¿En qué momento de la novela vuelve Vera a casa?",
      en: "At what point in the novel does Vera return home?",
      evidence: ["s14", "s16"],
      answer: "b",
      trap: "tiempo",
      newWords: 4,
      options: [
        ["a", "В начале романа, перед первым письмом.", "Ocurre al final, no al principio.", "It happens at the end, not at the beginning."],
        ["b", "Возвращение Веры домой происходит в самом конце книги, и Дмитрий считает финал слишком быстрым.", "", ""],
        ["c", "В середине, во время шторма.", "Durante la tormenta ocurre otra escena; el regreso es final.", "Another scene happens during the storm; the return is at the end."],
        ["d", "Она вообще не возвращается домой.", "El texto dice que sí vuelve a casa.", "The text says she does return home."],
        ["e", "Сразу после первой записи Анны.", "La primera nota es al principio de la reunión, no del libro.", "The first note is at the start of the meeting, not of the book."]
      ]
    },
    {
      ru: "Что просит подготовить библиотекарь для стенда?",
      es: "¿Qué pide preparar el bibliotecario para el panel?",
      en: "What does the librarian ask them to prepare for the display?",
      evidence: ["s25", "s26"],
      answer: "e",
      trap: "palabra",
      newWords: 4,
      options: [
        ["a", "Список книг для продажи.", "Pide una reseña, no una lista de ventas.", "He asks for a review, not a sales list."],
        ["b", "Плакат с расписанием клуба.", "Se trata de una reseña para el panel.", "It is a review for the display panel."],
        ["c", "Тетрадь с вопросами Марии.", "María llega después; lo pedido es una reseña.", "Maria comes later; what is requested is a review."],
        ["d", "Длинный отчёт о ценах.", "Debe ser corta, no un informe de precios.", "It should be short, not a report on prices."],
        ["e", "Библиотекарь ждёт короткую рецензию для стенда в холле, и Анна с Дмитрием решают написать её вместе.", "", ""]
      ]
    },
    {
      ru: "С чего Анна и Дмитрий начинают свою рецензию?",
      es: "¿Con qué empiezan su reseña Anna y Dmitry?",
      en: "What do Anna and Dmitry start their review with?",
      evidence: ["s27", "s28"],
      answer: "c",
      trap: "tiempo",
      newWords: 4,
      options: [
        ["a", "С описания шторма и писем.", "Eso viene después; primero autor y año.", "That comes later; first the author and the year."],
        ["b", "С имени библиотекаря.", "El bibliotecario solo pide el texto.", "The librarian only asks for the text."],
        ["c", "Они начинают с имени создателя книги и года выпуска, а Анна крупно записывает само название.", "", ""],
        ["d", "С последней сцены романа.", "No revelan el final; empiezan por autor y año.", "They do not reveal the ending; they start with author and year."],
        ["e", "С цены книги.", "No se menciona ningún precio.", "No price is mentioned."]
      ]
    },
    {
      ru: "Какой совет даёт Мария Анне и Дмитрию?",
      es: "¿Qué consejo da María a Anna y Dmitry?",
      en: "What advice does Maria give Anna and Dmitry?",
      evidence: ["s36", "s39"],
      answer: "a",
      trap: "persona",
      newWords: 4,
      options: [
        ["a", "Мария советует вернуться к письму и быть честными, но добрыми в отзыве о прочитанной книге.", "", ""],
        ["b", "Она советует не читать книгу вообще.", "Al contrario, pide releer un pasaje.", "On the contrary, she asks them to reread a passage."],
        ["c", "Она просит написать только о шторме.", "Habla del pasaje de la carta y del tono del texto.", "She talks about the letter passage and the tone of the text."],
        ["d", "Она советует спорить громче.", "Escucha la discusión y da una recomendación tranquila.", "She listens to the discussion and gives a calm recommendation."],
        ["e", "Она требует убрать имя автора.", "El autor y el año ya están incluidos.", "The author and the year are already included."]
      ]
    },
    {
      ru: "Что делает Дмитрий после того, как клуб заканчивает встречу?",
      es: "¿Qué hace Dmitry después de que termina la reunión del club?",
      en: "What does Dmitry do after the club meeting ends?",
      evidence: ["s45", "s47", "s48"],
      answer: "d",
      trap: "persona",
      newWords: 4,
      options: [
        ["a", "Он оставляет книгу на полке и уходит первым.", "Se la lleva a casa para releer el final.", "He takes it home to reread the ending."],
        ["b", "Он помогает Анне закрыть библиотеку.", "Ayuda a colocar las sillas, no a cerrar.", "He helps put the chairs back, not to close up."],
        ["c", "Он пишет рецензию один дома.", "La reseña ya está terminada en la reunión.", "The review is already finished at the meeting."],
        ["d", "Дмитрий уносит книгу домой, чтобы заново прочитать финал, и перед уходом помогает расставить стулья.", "", ""],
        ["e", "Он спорит с библиотекарем о финале.", "Discutió con Anna durante la reunión, no con el bibliotecario.", "He argued with Anna during the meeting, not with the librarian."]
      ]
    }
  ]
});
