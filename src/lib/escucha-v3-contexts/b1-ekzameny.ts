// B1 · Экзамены: repaso, tutor, nervios antes de los exámenes y resultados
// finales, adaptado de situaciones de estudio de Дорога в Россию 2–3.

import { buildV3Context } from "../escucha-v3-builder";

export const B1_EKZAMENY = buildV3Context({
  id: "b1-ekzameny",
  level: "B1",
  labelRu: "Экзамены",
  title: ["Los exámenes", "The exams"],
  description: [
    "De vuelta del viaje, Anna y Dmitry preparan dos exámenes con ayuda de María y un tutor; los nervios dan paso a buenos resultados.",
    "Back from their trip, Anna and Dmitry prepare for two exams with help from Maria and a tutor; nerves give way to good results."
  ],
  requires: ["b1-puteshestvie"],
  sourceLabel: "Дорога в Россию, выпуски 2 и 3",
  sourceReference: "Unidades sobre estudios y exámenes, adaptadas como relato original",
  story: [
    ["s01", "narrator", "После поездки Анна и Дмитрий вернулись к подготовке к экзаменам."],
    ["s02", "anna", "Впереди два экзамена: русский язык и история."],
    ["s03", "dmitry", "У нас осталось три недели, нужно составить план."],
    ["s04", "narrator", "Анна достала тетрадь и записала темы для повторения."],
    ["s05", "anna", "Я боюсь грамматики, особенно сложных предложений."],
    ["s06", "dmitry", "Давай заниматься каждый день по два часа."],
    ["s07", "narrator", "Они договорились встречаться после уроков в библиотеке."],
    ["s08", "narrator", "Вечером Анна открыла учебник и вздохнула."],

    ["s09", "narrator", "На следующий день к ним присоединилась Мария."],
    ["s10", "maria", "Мой брат занимается с репетитором, он помогает готовиться."],
    ["s11", "anna", "Нам бы тоже найти репетитора на пару занятий."],
    ["s12", "dmitry", "Я нашёл преподавателя, он берёт недорого."],
    ["s13", "narrator", "Репетитор объяснил трудные правила и дал упражнения."],
    ["s14", "maria", "Он велел повторять материал вслух каждый вечер."],
    ["s15", "anna", "Мне стало легче после первого занятия."],
    ["s16", "narrator", "Дмитрий записал все советы в свою тетрадь."],

    ["s17", "narrator", "За неделю до экзамена Анна стала нервничать сильнее."],
    ["s18", "anna", "Я боюсь, что забуду даты на истории."],
    ["s19", "dmitry", "Мы повторим их вместе, я составлю таблицу."],
    ["s20", "narrator", "Мария принесла старые билеты и проверяла их ответы."],
    ["s21", "maria", "Главное — высыпаться, а не учиться всю ночь."],
    ["s22", "narrator", "Анна попробовала сделать пробный тест дома."],
    ["s23", "narrator", "Первый ответ оказался неправильным, и она рассердилась."],
    ["s24", "dmitry", "Ошибки нужны, чтобы их больше не повторять."],

    ["s25", "narrator", "В день экзамена по русскому языку они пришли в аудиторию рано."],
    ["s26", "anna", "У меня дрожат руки, но я сделала глубокий вдох."],
    ["s27", "dmitry", "Я тоже волнуюсь, хотя повторил всё дважды."],
    ["s28", "narrator", "Преподаватель раздал билеты и дал двадцать минут на подготовку."],
    ["s29", "narrator", "Анна сразу узнала правило из упражнений репетитора."],
    ["s30", "anna", "Я писала медленно, но старалась не пропустить запятые."],
    ["s31", "narrator", "Дмитрий закончил работу раньше всех и проверил её ещё раз."],
    ["s32", "narrator", "Когда прозвенел звонок, оба сдали листы."],

    ["s33", "narrator", "Через два дня был экзамен по истории."],
    ["s34", "maria", "Я подарила Анне свою таблицу с датами."],
    ["s35", "anna", "Спасибо, я поверила в себя благодаря вам."],
    ["s36", "narrator", "На вопрос о девятнадцатом веке Анна ответила подробно."],
    ["s37", "dmitry", "Я перепутал две даты, но быстро исправился."],
    ["s38", "narrator", "Преподаватель кивнул и сказал, что работа зачтена."],
    ["s39", "narrator", "Результаты объявили на следующей неделе."],
    ["s40", "narrator", "У Анны и Дмитрия были хорошие оценки, у Марии тоже."],

    ["s41", "anna", "Я думала, что провалюсь, а получилось неплохо."],
    ["s42", "dmitry", "Репетитор был прав: ошибки помогают учиться."],
    ["s43", "maria", "Теперь мы можем спокойно планировать следующий семестр."],
    ["s44", "narrator", "Они пошли в кафе и заказали чай с пирожными."],
    ["s45", "anna", "Я сохраню тетрадь с повторением как память."],
    ["s46", "narrator", "Дмитрий достал свою таблицу и добавил туда новые даты."],
    ["s47", "maria", "На следующий раз я буду готовиться вместе с вами."],
    ["s48", "narrator", "Анна улыбнулась: тревога осталась позади."]
  ],
  parts: [
    ["Parte 1 · El plan de estudios", "Part 1 · The study plan"],
    ["Parte 2 · El tutor", "Part 2 · The tutor"],
    ["Parte 3 · Nervios y repaso", "Part 3 · Nerves and revision"],
    ["Parte 4 · Examen de ruso", "Part 4 · The Russian exam"],
    ["Parte 5 · Examen de historia", "Part 5 · The history exam"],
    ["Parte 6 · Resultados", "Part 6 · Results"]
  ],
  partExercises: [
    {
      answer: "b",
      newWords: 4,
      options: [
        ["a", "У них был только один экзамен.", "Fueron dos: ruso e historia.", "There were two: Russian and history."],
        ["b", "После возвращения из поездки Анна и Дмитрий составили план подготовки к двум экзаменам и договорились заниматься каждый день в библиотеке.", "", ""],
        ["c", "Они решили заниматься раз в неделю.", "Acordaron estudiar dos horas cada día.", "They agreed to study two hours every day."],
        ["d", "Анна не боялась грамматики.", "Dice que le da miedo, sobre todo las oraciones complejas.", "She says grammar frightens her, especially complex sentences."],
        ["e", "План подготовила Мария.", "Lo hicieron Anna y Dmitry al volver del viaje.", "Anna and Dmitry made it on returning from the trip."]
      ]
    },
    {
      answer: "d",
      newWords: 4,
      options: [
        ["a", "Репетитор оказался очень дорогим.", "Dmitry encontró uno que cobraba poco.", "Dmitry found one who charged little."],
        ["b", "Анна готовилась одна.", "María se unió y después llegó el tutor.", "Maria joined them and then the tutor came."],
        ["c", "Репетитор запретил повторять вслух.", "Al contrario, lo recomendó cada tarde.", "On the contrary, he recommended it every evening."],
        ["d", "Мария посоветовала найти репетитора, Дмитрий отыскал преподавателя недорого, а тот объяснил правила и дал упражнения, после которых Анне стало легче.", "", ""],
        ["e", "Дмитрий не записал советы.", "Los apuntó todos en su cuaderno.", "He wrote them all down in his notebook."]
      ]
    },
    {
      answer: "c",
      newWords: 4,
      options: [
        ["a", "Анна была абсолютно спокойна.", "Empezó a ponerse nerviosa una semana antes.", "She began to feel nervous a week before."],
        ["b", "Первый пробный тест прошёл без ошибок.", "La primera respuesta salió mal.", "The first answer was wrong."],
        ["c", "Перед экзаменом Анна волновалась из-за дат, но Дмитрий составил таблицу, а Мария принесла билеты и велела высыпаться вместо ночных занятий.", "", ""],
        ["d", "Мария велела учиться всю ночь.", "Dijo que lo importante era dormir bien.", "She said the important thing was to sleep well."],
        ["e", "Дмитрий не помог Анне.", "Preparó una tabla con las fechas.", "He made a table with the dates."]
      ]
    },
    {
      answer: "e",
      newWords: 4,
      options: [
        ["a", "Экзамен длился весь день.", "Solo se mencionan veinte minutos de preparación.", "Only twenty minutes of preparation are mentioned."],
        ["b", "Анна забыла все правила.", "Reconoció el ejercicio del tutor.", "She recognised the tutor's exercise."],
        ["c", "Дмитрий опоздал на экзамен.", "Los dos llegaron temprano al aula.", "Both arrived early at the classroom."],
        ["d", "Они не сдали листы.", "Entregaron las hojas al sonar el timbre.", "They handed in the papers when the bell rang."],
        ["e", "На экзамене по русскому Анна узнала правило из упражнений, писала внимательно, а Дмитрий сдал работу раньше всех и проверил её.", "", ""]
      ]
    },
    {
      answer: "a",
      newWords: 4,
      options: [
        ["a", "На истории Анна подробно ответила о девятнадцатом веке, Дмитрий исправил перепутанные даты, и преподаватель зачёл обе работы без замечаний.", "", ""],
        ["b", "Анна не ответила на вопрос.", "Contestó detalladamente sobre el siglo XIX.", "She answered in detail about the nineteenth century."],
        ["c", "Дмитрий перепутал даты и не исправился.", "Se dio cuenta y las corrigió rápido.", "He noticed and corrected them quickly."],
        ["d", "Экзамен по истории был через месяц.", "Fue dos días después del de ruso.", "It took place two days after the Russian exam."],
        ["e", "Мария не получила хорошую оценку.", "También sacó una nota buena.", "She also got a good mark."]
      ]
    },
    {
      answer: "b",
      newWords: 3,
      options: [
        ["a", "Они сразу уехали домой.", "Fueron a una cafetería.", "They went to a café."],
        ["b", "После результатов они пошли в кафе, Анна признала, что боялась зря, и решила сохранить тетрадь с повторением на память.", "", ""],
        ["c", "Анна выбросила тетрадь.", "Quiso guardarla como recuerdo.", "She wanted to keep it as a memento."],
        ["d", "Дмитрий жалел о репетиторе.", "Dijo que el tutor tenía razón.", "He said the tutor had been right."],
        ["e", "Мария не хочет готовиться с ними.", "Dijo que la próxima vez estudiaría con ellos.", "She said she would study with them next time."]
      ]
    }
  ],
  finals: [
    {
      ru: "Сколько экзаменов ждало Анну и Дмитрия?",
      es: "¿Cuántos exámenes esperaban a Anna y Dmitry?",
      en: "How many exams were waiting for Anna and Dmitry?",
      evidence: ["s02", "s03"],
      answer: "b",
      trap: "numero",
      newWords: 2,
      options: [
        ["a", "Один.", "Fueron dos asignaturas.", "There were two subjects."],
        ["b", "Им предстояло сдать два экзамена: русский язык и историю, и на подготовку после возвращения из поездки оставалось три недели.", "", ""],
        ["c", "Три.", "Tres eran las semanas, no los exámenes.", "Three was the number of weeks, not exams."],
        ["d", "Четыре.", "El texto habla de ruso e historia.", "The text mentions Russian and history."],
        ["e", "Ни одного.", "Los exámenes estaban por delante.", "The exams were still ahead."]
      ]
    },
    {
      ru: "Чего боялась Анна в начале подготовки?",
      es: "¿Qué temía Anna al empezar la preparación?",
      en: "What was Anna afraid of at the start of her preparation?",
      evidence: ["s04", "s05"],
      answer: "c",
      trap: "palabra",
      newWords: 3,
      options: [
        ["a", "Истории.", "Al principio le preocupaba la gramática.", "At first grammar worried her."],
        ["b", "Математики.", "No aparece esa asignatura.", "That subject does not appear."],
        ["c", "Анна опасалась грамматики и особенно сложных предложений, поэтому записала эти темы в тетрадь и решила повторять их каждый вечер.", "", ""],
        ["d", "Поездки.", "Ya había vuelto del viaje.", "She had already returned from the trip."],
        ["e", "Она ничего не боялась.", "Dice abiertamente que le da miedo.", "She openly says she is afraid."]
      ]
    },
    {
      ru: "Где они договорились заниматься?",
      es: "¿Dónde acordaron estudiar?",
      en: "Where did they agree to study?",
      evidence: ["s06", "s07"],
      answer: "d",
      trap: "lugar",
      newWords: 3,
      options: [
        ["a", "Дома у Анны.", "Quedaron en la biblioteca.", "They met at the library."],
        ["b", "В кафе.", "La cafetería aparece tras los resultados.", "The café appears after the results."],
        ["c", "В аудитории.", "El aula es para los exámenes.", "The classroom is for the exams."],
        ["d", "Они условились встречаться в библиотеке после уроков, чтобы вместе готовиться к экзаменам и проверять друг друга по два часа ежедневно.", "", ""],
        ["e", "У репетитора каждый день.", "El tutor llegó después y solo fueron unas clases.", "The tutor came later and only for a few lessons."]
      ]
    },
    {
      ru: "Кто предложил найти репетитора?",
      es: "¿Quién propuso buscar un tutor?",
      en: "Who suggested finding a tutor?",
      evidence: ["s10", "s11"],
      answer: "a",
      trap: "persona",
      newWords: 3,
      options: [
        ["a", "Идея пришла от Марии: она рассказала про брата, который занимается с репетитором, и Анна сразу попросила найти такого же.", "", ""],
        ["b", "Дмитрий.", "Él encontró al profesor, pero no dio la idea.", "He found the teacher but did not have the idea."],
        ["c", "Анна.", "Fue ella quien pidió lo mismo después de María.", "She asked for the same thing after Maria."],
        ["d", "Преподаватель.", "Todavía no lo conocían.", "They did not know him yet."],
        ["e", "Брат Марии.", "Solo se mencionó que él ya tiene tutor.", "It was only mentioned that he already has a tutor."]
      ]
    },
    {
      ru: "Сколько брал преподаватель за занятия?",
      es: "¿Cuánto cobraba el profesor por las clases?",
      en: "How much did the tutor charge for the lessons?",
      evidence: ["s12", "s15"],
      answer: "e",
      trap: "numero",
      newWords: 3,
      options: [
        ["a", "Очень дорого.", "Dmitry dijo que cobraba poco.", "Dmitry said he charged little."],
        ["b", "Бесплатно.", "El texto dice que cobraba poco, no nada.", "The text says he charged little, not nothing."],
        ["c", "Сто рублей за час.", "No se da esa cifra.", "That figure is not given."],
        ["d", "Он не брал денег.", "Sí cobraba, aunque poco.", "He did charge, though little."],
        ["e", "Дмитрий нашёл преподавателя, который брал недорого за каждого ученика, и после первого же занятия Анна поняла, что деньги потрачены не зря.", "", ""]
      ]
    },
    {
      ru: "Что велел делать репетитор каждый вечер?",
      es: "¿Qué mandaba hacer el tutor cada tarde?",
      en: "What did the tutor tell them to do every evening?",
      evidence: ["s14"],
      answer: "b",
      trap: "palabra",
      newWords: 3,
      options: [
        ["a", "Только писать упражнения.", "También recomendó repasar en voz alta.", "He also recommended revising aloud."],
        ["b", "Репетитор попросил их каждый вечер повторять пройденный материал вслух, чтобы лучше запомнить правила и не бояться отвечать на экзамене.", "", ""],
        ["c", "Учиться всю ночь.", "María desaconsejó pasar la noche estudiando.", "Maria advised against studying all night."],
        ["d", "Смотреть телевизор.", "No se menciona la televisión.", "Television is not mentioned."],
        ["e", "Ничего не повторять.", "Dijo exactamente lo contrario.", "He said exactly the opposite."]
      ]
    },
    {
      ru: "Что посоветовала Мария перед экзаменом?",
      es: "¿Qué aconsejó María antes del examen?",
      en: "What did Maria advise before the exam?",
      evidence: ["s21"],
      answer: "c",
      trap: "negacion",
      newWords: 3,
      options: [
        ["a", "Учиться до самого утра.", "Recomendó exactamente lo contrario.", "She recommended the opposite."],
        ["b", "Не спать вообще.", "Hizo hincapié en dormir bien.", "She stressed getting enough sleep."],
        ["c", "Мария посоветовала хорошо выспаться вместо ночного повторения, заметив, что усталость мешает спокойно отвечать на вопросы перед экзаменом по истории.", "", ""],
        ["d", "Пропустить экзамен.", "Nadie habló de faltar.", "Nobody spoke about skipping it."],
        ["e", "Выпить крепкий чай.", "No mencionó ninguna bebida.", "No drink was mentioned."]
      ]
    },
    {
      ru: "Что сделала Анна на пробном тесте дома?",
      es: "¿Qué pasó con el test de prueba en casa?",
      en: "What happened with the practice test at home?",
      evidence: ["s22", "s23"],
      answer: "d",
      trap: "negacion",
      newWords: 3,
      options: [
        ["a", "Ответила правильно на всё.", "La primera respuesta fue incorrecta.", "The first answer was incorrect."],
        ["b", "Не стала делать тест.", "Sí lo intentó en casa.", "She did try it at home."],
        ["c", "Позвонила репетитору.", "No se menciona esa llamada.", "That call is not mentioned."],
        ["d", "Домашний пробный тест пошёл не совсем гладко: первый же ответ оказался ошибочным, и Анна из-за этого рассердилась в тот вечер.", "", ""],
        ["e", "Заснула над тестом.", "Se enfadó por el error, no se durmió.", "She got annoyed at the mistake, not sleepy."]
      ]
    },
    {
      ru: "Сколько времени дали на подготовку к билету?",
      es: "¿Cuánto tiempo dieron para preparar la pregunta?",
      en: "How much time was given to prepare the question?",
      evidence: ["s28"],
      answer: "a",
      trap: "numero",
      newWords: 3,
      options: [
        ["a", "Преподаватель раздал билеты и дал двадцать минут на подготовку, прежде чем в тот день они начали писать ответ в аудитории.", "", ""],
        ["b", "Десять минут.", "Fueron veinte minutos.", "It was twenty minutes."],
        ["c", "Полчаса.", "El texto dice veinte minutos.", "The text says twenty minutes."],
        ["d", "Целый час.", "No dieron tanto tiempo.", "They were not given so long."],
        ["e", "Времени не дали.", "Sí hubo tiempo de preparación.", "There was preparation time."]
      ]
    },
    {
      ru: "Что Анна вспомнила на экзамене по русскому?",
      es: "¿Qué recordó Anna en el examen de ruso?",
      en: "What did Anna remember in the Russian exam?",
      evidence: ["s29", "s30"],
      answer: "e",
      trap: "palabra",
      newWords: 3,
      options: [
        ["a", "Даты девятнадцатого века.", "Eso era del examen de historia.", "That belonged to the history exam."],
        ["b", "Ничего не вспомнила.", "Recordó una regla de los ejercicios.", "She remembered a rule from the exercises."],
        ["c", "Правило из учебника истории.", "Era de los ejercicios del tutor de ruso.", "It came from the Russian tutor's exercises."],
        ["d", "Советы Марии про сон.", "Los consejos sobre dormir eran anteriores.", "The advice about sleep came earlier."],
        ["e", "Она сразу вспомнила правило из заданий, которые дал репетитор, и писала медленно, стараясь не забыть запятые в сложных предложениях своего ответа.", "", ""]
      ]
    },
    {
      ru: "Что сделал Дмитрий, когда закончил работу?",
      es: "¿Qué hizo Dmitry al terminar su trabajo?",
      en: "What did Dmitry do when he finished his work?",
      evidence: ["s31", "s37"],
      answer: "b",
      trap: "tiempo",
      newWords: 3,
      options: [
        ["a", "Сдал первым, не проверяя.", "Revisó la hoja otra vez.", "He checked the paper again."],
        ["b", "Дмитрий закончил писать раньше всех, ещё раз проверил лист и на истории быстро исправил две перепутанные даты перед сдачей.", "", ""],
        ["c", "Оставил даты ошибочными.", "Las corrigió antes de entregar.", "He corrected them before handing in."],
        ["d", "Закончил последним.", "Terminó antes que todos.", "He finished before everyone else."],
        ["e", "Написал работу за Анну.", "Cada uno entregó su propia hoja.", "Each handed in their own paper."]
      ]
    },
    {
      ru: "Какие оценки получили друзья?",
      es: "¿Qué notas sacaron los amigos?",
      en: "What marks did the friends get?",
      evidence: ["s39", "s40"],
      answer: "c",
      trap: "numero",
      newWords: 3,
      options: [
        ["a", "Плохие у всех.", "Todos sacaron notas buenas.", "All of them got good marks."],
        ["b", "Только у Анны хорошая.", "Dmitry y Maria también obtuvieron buenas notas.", "Dmitry and Maria got good marks too."],
        ["c", "У Анны и Дмитрия оценки вышли хорошими, Мария тоже получила неплохую, и все трое в конце концов были довольны результатами.", "", ""],
        ["d", "Оценки объявили в тот же день.", "Se anunciaron la semana siguiente.", "They were announced the following week."],
        ["e", "Друзья не дождались результатов.", "Los esperaron y los recibieron.", "They waited and received them."]
      ]
    }
  ]
});
