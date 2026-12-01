// A2 · В университете: primer día de clase, horarios y nuevos compañeros.
// Relato original inspirado en las unidades de Спутник y Дорога в Россию.

import { buildV3Context } from "../escucha-v3-builder";

export const A2_UNIVERSIDAD = buildV3Context({
  id: "a2-universidad",
  level: "A2",
  labelRu: "В университете",
  title: ["En la universidad", "At the university"],
  description: [
    "El primer día de Anna y Dmitry en la universidad: buscar el aula, conocer a los profesores, corregir el horario y terminar en un club de conversación.",
    "Anna and Dmitry's first day at university: finding the classroom, meeting the teachers, correcting the timetable and ending up at a conversation club."
  ],
  requires: [],
  sourceLabel: "Sputnik y Doroga v Rossiyu",
  sourceReference: "Unidades «В университете» de Спутник y «Первый день» de Дорога в Россию, ampliadas como relato original",
  story: [
    ["s01", "narrator", "Первое сентября Анна и Дмитрий приходят в университет."],
    ["s02", "anna", "Я волнуюсь: сегодня наш первый день."],
    ["s03", "narrator", "На входе стоит расписание на большом щите."],
    ["s04", "dmitry", "Наши группы начинаются в девять тридцать."],
    ["s05", "narrator", "Анна ищет аудиторию на втором этаже."],
    ["s06", "anna", "Двести три? Нет, здесь написано двести пять."],
    ["s07", "narrator", "Дмитрий показывает дверь с табличкой."],
    ["s08", "narrator", "Они поднимаются по лестнице и садятся за парту."],

    ["s09", "narrator", "В аудитории уже сидят несколько студентов."],
    ["s10", "maria", "Здравствуйте! Я Мария, я тоже в вашей группе."],
    ["s11", "anna", "Очень приятно, я Анна, а это Дмитрий."],
    ["s12", "narrator", "Преподавательница входит и закрывает дверь."],
    ["s13", "narrator", "Её зовут Елена Петровна, она ведёт русский язык."],
    ["s14", "dmitry", "Она говорит медленно и понятно."],
    ["s15", "narrator", "На столе лежат учебники, тетради и ручки."],
    ["s16", "anna", "Сегодня мы будем читать короткий текст."],

    ["s17", "narrator", "После пары начинается перемена."],
    ["s18", "dmitry", "Я налил чай в столовой, хочешь?"],
    ["s19", "anna", "Спасибо, но сначала я найду расписание на сегодня."],
    ["s20", "narrator", "Анна смотрит список и находит ошибку."],
    ["s21", "anna", "Следующая лекция в три часа, а не в два."],
    ["s22", "narrator", "Дмитрий кивает и исправляет запись в тетради."],
    ["s23", "maria", "Мы вместе идём в библиотеку после обеда."],
    ["s24", "narrator", "Друзья выходят из аудитории и идут по коридору."],

    ["s25", "narrator", "В три часа студенты собираются на лекции."],
    ["s26", "narrator", "Преподаватель Александр Иванович рассказывает об истории города."],
    ["s27", "dmitry", "Он спрашивает, кто знает дату основания."],
    ["s28", "anna", "Я думаю, это тысяча сорок второй год."],
    ["s29", "maria", "Правильно, Анна!"],
    ["s30", "narrator", "Александр Иванович хвалит Анну и улыбается."],
    ["s31", "dmitry", "После лекции мы повторим даты дома."],
    ["s32", "narrator", "Анна записывает новые слова в тетрадь."],

    ["s33", "narrator", "Вечером Мария приглашает друзей на разговорный клуб."],
    ["s34", "maria", "В клубе мы говорим только по-русски."],
    ["s35", "anna", "Я с удовольствием приду, но сначала надо поесть."],
    ["s36", "dmitry", "В кафе рядом с библиотекой готовят суп и салат."],
    ["s37", "narrator", "Они едят суп, хлеб и салат за одним столом."],
    ["s38", "maria", "Завтра я принесу словарь и тетрадь для всех."],
    ["s39", "anna", "Спасибо, мы подождём тебя у входа."],
    ["s40", "narrator", "Дмитрий платит за обед, и друзья идут на клуб."],

    ["s41", "narrator", "Разговорный клуб начинается в семь часов вечера."],
    ["s42", "maria", "Сегодня тема: первый день в университете."],
    ["s43", "dmitry", "Я расскажу про расписание и новую аудиторию."],
    ["s44", "anna", "А я расскажу про преподавателей и новых друзей."],
    ["s45", "narrator", "Студенты смеются и задают вопросы друг другу."],
    ["s46", "maria", "После клуба мы ещё раз проверим расписание."],
    ["s47", "narrator", "Анна и Дмитрий выходят из университета в девять часов."],
    ["s48", "narrator", "Первый день закончился, и завтра они придут снова."]
  ],
  parts: [
    ["Parte 1 · La llegada", "Part 1 · Arriving"],
    ["Parte 2 · La primera clase", "Part 2 · The first class"],
    ["Parte 3 · El recreo", "Part 3 · The break"],
    ["Parte 4 · La conferencia", "Part 4 · The lecture"],
    ["Parte 5 · La comida y el club", "Part 5 · Lunch and the club"],
    ["Parte 6 · El final del día", "Part 6 · End of the day"]
  ],
  partExercises: [
    {
      answer: "b",
      newWords: 3,
      options: [
        ["a", "Анна и Дмитрий опаздывают и ищут вход в общежитие.", "No llegan tarde ni buscan un dormitorio; entran en el edificio de la universidad.", "They are not late and do not look for a dormitory; they enter the university building."],
        ["b", "Анна и Дмитрий пришли в университет первого сентября и сели в своей аудитории на втором этаже.", "", ""],
        ["c", "В расписании написано, что занятия начинаются в девять утра и идут без перемены.", "La clase empieza a las nueve y media; además, más adelante hay un recreo.", "Classes start at half past nine and there is a break later."],
        ["d", "Преподавательница встречает их у входа и сразу ведёт на большую общую лекцию в аудитории.", "Nadie los recibe en la entrada; suben solos por la escalera.", "Nobody meets them at the entrance; they climb the stairs on their own."],
        ["e", "Студенты сидят на первом этаже, потому что лифт в здании не работает.", "Están en el segundo piso; no se menciona ningún ascensor.", "They are on the second floor; no lift is mentioned."]
      ]
    },
    {
      answer: "c",
      newWords: 4,
      options: [
        ["a", "Мария опаздывает и садится рядом с преподавательницей у самой двери.", "María llega a tiempo y se presenta como compañera del grupo.", "Maria arrives on time and introduces herself as a classmate."],
        ["b", "Елена Петровна раздаёт домашнюю работу и сразу уходит из комнаты.", "Entra, cierra la puerta y empieza la clase; no se va.", "She comes in, closes the door and starts the lesson; she does not leave."],
        ["c", "Мария знакомится с Анной и Дмитрием, а Елена Петровна начинает урок русского языка в аудитории.", "", ""],
        ["d", "Студенты читают длинный текст и пишут контрольную работу.", "Solo dice que hoy leerán un texto corto.", "It only says they will read a short text today."],
        ["e", "Дмитрий объясняет правила, потому что преподавательницы ещё нет в классе.", "Es la profesora quien dirige la clase; Dmitry solo escucha.", "The teacher leads the class; Dmitry only listens."]
      ]
    },
    {
      answer: "a",
      newWords: 3,
      options: [
        ["a", "В перемену Анна находит ошибку в расписании, и Дмитрий исправляет её в своей тетради.", "", ""],
        ["b", "Дмитрий забыл чай в столовой и возвращается за ним.", "Dmitry sí tomó té; lo que corrigen es el horario.", "Dmitry did pour tea; what they correct is the timetable."],
        ["c", "Анна решает, что лекция начнётся в два часа, как было написано.", "Descubre que es a las tres, no a las dos.", "She finds out it is at three, not two."],
        ["d", "Друзья идут в столовую, а не в библиотеку после обеда.", "Después del recreo van juntos a la biblioteca.", "After the break they go together to the library."],
        ["e", "Мария исправляет расписание, потому что Анна не заметила ошибку.", "Quien corrige la nota es Dmitry, no María.", "It is Dmitry who corrects the note, not Maria."]
      ]
    },
    {
      answer: "d",
      newWords: 4,
      options: [
        ["a", "Анна не знает ответа, и преподаватель сердится на неё.", "Anna da la respuesta correcta y el profesor la felicita.", "Anna gives the right answer and the teacher praises her."],
        ["b", "Лекция начинается в два часа, и все студенты опаздывают.", "La conferencia es a las tres y no hay retraso.", "The lecture is at three and nobody is late."],
        ["c", "Дмитрий отвечает на вопрос, а Анна молчит всю лекцию.", "Es Anna quien responde; Dmitry solo escucha.", "Anna answers; Dmitry only listens."],
        ["d", "На лекции Александр Иванович спрашивает дату основания города, и Анна отвечает правильно после подсказки Марии.", "", ""],
        ["e", "Преподаватель рассказывает о расписании и совсем не говорит о городе.", "Hablan de la historia de la ciudad y de su fundación.", "They talk about the city's history and its founding."]
      ]
    },
    {
      answer: "e",
      newWords: 3,
      options: [
        ["a", "В кафе они заказывают только чай и уходят голодными.", "Comen sopa, pan y ensalada antes del club.", "They eat soup, bread and salad before the club."],
        ["b", "Мария обещает принести словарь завтра и не идёт в клуб.", "Va al club con sus amigos al final.", "She goes to the club with her friends in the end."],
        ["c", "Анна отказывается от клуба, потому что хочет спать.", "Anna acepta encantada, pero antes quiere comer.", "Anna gladly accepts, but wants to eat first."],
        ["d", "Дмитрий готовит суп дома и приносит его в библиотеку.", "Comen en un café junto a la biblioteca; Dmitry paga.", "They eat in a café near the library; Dmitry pays."],
        ["e", "Мария зовёт друзей в разговорный клуб, а перед ним они едят суп с хлебом и салатом.", "", ""]
      ]
    },
    {
      answer: "c",
      newWords: 4,
      options: [
        ["a", "Клуб заканчивается в семь, и друзья расходятся сразу после обеда.", "A las siete empieza; salen a las nueve.", "It starts at seven; they leave at nine."],
        ["b", "Анна рассказывает про расписание, а Дмитрий про преподавателей.", "Al revés: Dmitry habla del horario y Anna de los profesores.", "The other way round: Dmitry talks about the timetable and Anna about the teachers."],
        ["c", "Разговорный клуб начинается в семь вечера, а Анна и Дмитрий уходят из университета в девять.", "", ""],
        ["d", "На клубе все говорят по-английски и смеются над ошибками.", "En el club se habla solo ruso.", "Only Russian is spoken at the club."],
        ["e", "Завтра они снова придут в университет, но не знают тему клуба.", "Sí vuelven mañana, y la tema ya estaba anunciada.", "They do come back tomorrow, and the topic was already announced."]
      ]
    }
  ],
  finals: [
    {
      ru: "Куда приходят Анна и Дмитрий первого сентября?",
      es: "¿Adónde llegan Anna y Dmitry el uno de septiembre?",
      en: "Where do Anna and Dmitry go on September the first?",
      evidence: ["s01"],
      answer: "b",
      trap: "lugar",
      newWords: 2,
      options: [
        ["a", "Они приходят в библиотеку, чтобы взять книги на первый курс.", "Van a la universidad; la biblioteca aparece más tarde.", "They go to the university; the library appears later."],
        ["b", "Первого сентября Анна и Дмитрий приходят в университет, где начинается их учебный год.", "", ""],
        ["c", "Первого сентября они едут на автобусе в новый музей города.", "No hay autobús ni museo en el primer fragmento.", "There is no bus or museum in the first segment."],
        ["d", "Анна и Дмитрий остаются дома и ждут начало занятий.", "Los dos van juntos al edificio de la universidad.", "Both go together to the university building."],
        ["e", "Они приходят в столовую, потому что очень голодны.", "La cafetería aparece en la quinta parte, no aquí.", "The canteen appears in part five, not here."]
      ]
    },
    {
      ru: "Во сколько начинаются занятия в их группе?",
      es: "¿A qué hora empiezan las clases de su grupo?",
      en: "What time do their group's classes start?",
      evidence: ["s01", "s04"],
      answer: "a",
      trap: "tiempo",
      newWords: 2,
      options: [
        ["a", "По словам Дмитрия, занятия в их группе начинаются в девять тридцать утром первого сентября.", "", ""],
        ["b", "Занятия начинаются в девять утра, как написано на щите.", "Son las nueve y media, no las nueve.", "It is half past nine, not nine."],
        ["c", "Группа Дмитрия начинает учиться в семь вечера.", "Las siete es la hora del club, por la noche.", "Seven is the time of the evening club."],
        ["d", "В девять тридцать у них уже большая лекция по истории.", "A las nueve y media empiezan las clases; la conferencia es a las tres.", "Classes start at half past nine; the lecture is at three."],
        ["e", "Дмитрий не знает, когда начинаются занятия.", "Dmitry dice expresamente la hora.", "Dmitry states the time explicitly."]
      ]
    },
    {
      ru: "Как зовут преподавательницу русского языка?",
      es: "¿Cómo se llama la profesora de ruso?",
      en: "What is the Russian teacher's name?",
      evidence: ["s12", "s13"],
      answer: "d",
      trap: "persona",
      newWords: 2,
      options: [
        ["a", "Её зовут Мария, и она учится в этой же группе.", "María es la compañera, no la profesora.", "Maria is the classmate, not the teacher."],
        ["b", "Преподавательницу зовут Анна Петровна.", "Se llama Elena Petrovna; Anna es la estudiante.", "Her name is Elena Petrovna; Anna is the student."],
        ["c", "Русский язык ведёт Александр Иванович.", "Él imparte la conferencia de historia por la tarde.", "He gives the history lecture in the afternoon."],
        ["d", "Русский язык у них ведёт Елена Петровна, которая уже стоит в аудитории перед студентами.", "", ""],
        ["e", "У них нет преподавательницы, они учатся только по учебникам.", "El texto presenta a la profesora entrando en clase.", "The text shows the teacher entering the classroom."]
      ]
    },
    {
      ru: "Что лежит на столе в аудитории?",
      es: "¿Qué hay sobre la mesa del aula?",
      en: "What is on the desk in the classroom?",
      evidence: ["s15"],
      answer: "c",
      trap: "lugar",
      newWords: 3,
      options: [
        ["a", "На столе стоят чашки с чаем и тарелки с салатом.", "El té y la ensalada aparecen en el recreo y en el café.", "Tea and salad appear at break and in the café."],
        ["b", "Там лежит только расписание на весь учебный год.", "Además están los libros, cuadernos y bolígrafos.", "There are also books, notebooks and pens."],
        ["c", "На столе перед студентами лежат новые учебники, чистые тетради и ручки для занятий.", "", ""],
        ["d", "Учебники лежат на полке у двери.", "Están sobre la mesa, no en una estantería.", "They are on the table, not on a shelf."],
        ["e", "Студенты не видят тетрадей на столе.", "El texto dice que sí hay cuadernos.", "The text says there are notebooks."]
      ]
    },
    {
      ru: "Какую ошибку нашла Анна в перемену?",
      es: "¿Qué error encontró Anna durante el recreo?",
      en: "What mistake did Anna find during the break?",
      evidence: ["s20", "s21"],
      answer: "e",
      trap: "numero",
      newWords: 3,
      options: [
        ["a", "Она заметила, что лекция перенесена на четыре часа.", "La clase es a las tres, no a las cuatro.", "The class is at three, not four."],
        ["b", "Анна забыла тетрадь дома и просит Дмитрия помочь.", "Lo que encuentra es un error de horario.", "What she finds is a timetable mistake."],
        ["c", "В расписании нет лекции, поэтому они идут в библиотеку.", "Sí hay una conferencia, solo cambió la hora.", "There is a lecture; only the time changed."],
        ["d", "Ошибка в имени преподавателя, а не во времени.", "El error está en la hora: tres y no dos.", "The mistake is the time: three, not two."],
        ["e", "Анна заметила, что следующая лекция начнётся в три часа, а не в два.", "", ""]
      ]
    },
    {
      ru: "Куда идут друзья после перемены?",
      es: "¿Adónde van los amigos después del recreo?",
      en: "Where do the friends go after the break?",
      evidence: ["s23", "s24"],
      answer: "a",
      trap: "direccion",
      newWords: 3,
      options: [
        ["a", "После перемены Мария приглашает Анну и Дмитрия, и все трое идут в библиотеку.", "", ""],
        ["b", "Они возвращаются в столовую пить чай.", "El té fue durante el recreo; ahora van a la biblioteca.", "Tea was during the break; now they go to the library."],
        ["c", "Друзья идут на лекцию, которая начинается в два часа.", "La conferencia es a las tres, y antes van a la biblioteca.", "The lecture is at three, and they go to the library first."],
        ["d", "Мария остаётся в аудитории одна.", "María va con los dos amigos.", "Maria goes with both friends."],
        ["e", "Они идут в кафе, которое находится рядом с библиотекой.", "El café aparece más tarde, antes del club.", "The café comes later, before the club."]
      ]
    },
    {
      ru: "Кто отвечает на вопрос преподавателя?",
      es: "¿Quién responde a la pregunta del profesor?",
      en: "Who answers the teacher's question?",
      evidence: ["s27", "s28", "s29"],
      answer: "b",
      trap: "persona",
      newWords: 3,
      options: [
        ["a", "На вопрос отвечает Дмитрий, который знает все даты.", "Anna responde; Dmitry solo escucha y comenta después.", "Anna answers; Dmitry only listens and comments later."],
        ["b", "На вопрос Александра Ивановича об истории города отвечает Анна, и Мария подтверждает её ответ.", "", ""],
        ["c", "Ответ даёт Мария, а Анна молчит.", "María solo dice que la respuesta es correcta.", "Maria only says the answer is right."],
        ["d", "Никто не отвечает, и преподаватель сам называет год.", "Anna sí da una fecha y el profesor la felicita.", "Anna does give a date and the teacher praises her."],
        ["e", "Анна отвечает неправильно, и её исправляет Дмитрий.", "María dice que la respuesta es correcta.", "Maria says the answer is correct."]
      ]
    },
    {
      ru: "Что Анна делает после лекции?",
      es: "¿Qué hace Anna después de la conferencia?",
      en: "What does Anna do after the lecture?",
      evidence: ["s31", "s32"],
      answer: "d",
      trap: "negacion",
      newWords: 3,
      options: [
        ["a", "Анна сразу уходит домой и не делает записей.", "Escribe las palabras nuevas en su cuaderno.", "She writes the new words in her notebook."],
        ["b", "Дмитрий записывает слова, а Анна читает учебник.", "Al revés: Anna escribe y Dmitry propone repasar.", "The other way round: Anna writes and Dmitry suggests reviewing."],
        ["c", "Они идут в столовую и пьют чай после лекции.", "El té fue antes, en el recreo.", "Tea was earlier, during the break."],
        ["d", "После лекции Анна записывает новые слова в тетрадь, а Дмитрий предлагает повторить даты дома.", "", ""],
        ["e", "Анна забыла тетрадь и не может писать.", "Sí escribe en su cuaderno al final de la clase.", "She does write in her notebook at the end of the lesson."]
      ]
    },
    {
      ru: "Почему Анна хочет поесть перед клубом?",
      es: "¿Por qué quiere Anna comer antes del club?",
      en: "Why does Anna want to eat before the club?",
      evidence: ["s35", "s36"],
      answer: "c",
      trap: "persona",
      newWords: 3,
      options: [
        ["a", "Она не хочет идти в клуб и остаётся в библиотеке.", "Sí acepta, pero antes quiere comer.", "She does accept, but wants to eat first."],
        ["b", "Анна уже поела дома и просто пьёт чай.", "Dice que antes надо поесть.", "She says they need to eat first."],
        ["c", "Анна соглашается пойти в клуб, но сначала хочет поесть, и Дмитрий называет кафе рядом.", "", ""],
        ["d", "Дмитрий запрещает ей есть перед клубом.", "Dmitry sugiere un café cercano, no lo prohíbe.", "Dmitry suggests a nearby café; he does not forbid it."],
        ["e", "Клуб начинается рано, поэтому у них нет времени на обед.", "Es a las siete de la tarde y comen antes.", "It is at seven in the evening and they eat beforehand."]
      ]
    },
    {
      ru: "Что едят друзья в кафе?",
      es: "¿Qué comen los amigos en el café?",
      en: "What do the friends eat at the café?",
      evidence: ["s37"],
      answer: "a",
      trap: "palabra",
      newWords: 3,
      options: [
        ["a", "За одним столом в кафе они едят суп, хлеб и салат перед разговорным клубом.", "", ""],
        ["b", "Они заказывают торт и чай, как в магазине.", "Comen sopa, pan y ensalada; el pastel es de otra historia.", "They eat soup, bread and salad; the cake belongs to another story."],
        ["c", "Дмитрий готовит суп дома, а Анна приносит салат.", "Los preparan en el café, no en casa.", "They are prepared in the café, not at home."],
        ["d", "В кафе они пьют только воду, потому что не голодны.", "El texto dice que comen sopa y ensalada.", "The text says they eat soup and salad."],
        ["e", "Они едят суп и салат, но совсем не берут хлеб.", "El pan también está en la comida.", "Bread is part of the meal too."]
      ]
    },
    {
      ru: "О чём говорят студенты на клубе?",
      es: "¿De qué hablan los estudiantes en el club?",
      en: "What do the students talk about at the club?",
      evidence: ["s42", "s43", "s44"],
      answer: "e",
      trap: "palabra",
      newWords: 3,
      options: [
        ["a", "Они обсуждают расписание на следующий год.", "El tema es el primer día, no el horario del próximo año.", "The topic is the first day, not next year's timetable."],
        ["b", "Дмитрий рассказывает о преподавателях, а Анна о расписании.", "Al revés: Dmitry habla del horario y Anna de los profesores.", "The other way round: Dmitry talks about the timetable and Anna about the teachers."],
        ["c", "Студенты говорят по-английски, чтобы учить новых друзей.", "En el club se habla solamente ruso.", "Only Russian is spoken at the club."],
        ["d", "Они молча читают учебник и не задают вопросов.", "Los estudiantes se ríen y se hacen preguntas.", "The students laugh and ask each other questions."],
        ["e", "Тема разговорного клуба: первый день в университете, и студенты рассказывают о нём по-русски.", "", ""]
      ]
    },
    {
      ru: "Во сколько Анна и Дмитрий уходят из университета?",
      es: "¿A qué hora salen Anna y Dmitry de la universidad?",
      en: "What time do Anna and Dmitry leave the university?",
      evidence: ["s41", "s47", "s48"],
      answer: "b",
      trap: "tiempo",
      newWords: 3,
      options: [
        ["a", "Они уходят в семь, сразу после начала клуба.", "A las siete empieza; salen a las nueve.", "It starts at seven; they leave at nine."],
        ["b", "Клуб начинается в семь, а друзья выходят из университета в девять часов вечера.", "", ""],
        ["c", "Клуб заканчивается в девять, но они остаются до десяти.", "Salen del edificio a las nueve.", "They leave the building at nine."],
        ["d", "Анна уходит в восемь, а Дмитрий остаётся до утра.", "Los dos salen juntos a las nueve.", "Both leave together at nine."],
        ["e", "Они не знают, когда заканчивается день.", "El texto dice que salen a las nueve y vuelven mañana.", "The text says they leave at nine and return tomorrow."]
      ]
    }
  ]
});
