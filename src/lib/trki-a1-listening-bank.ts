// ============================================================
//  ТРКИ ТЭУ/А1 · СУБТЕСТ «АУДИРОВАНИЕ» (Comprensión auditiva)
//  Banco de práctica: 3 части · 30 заданий · formato А/Б/В (3 opciones).
//  Variante oficial А1: 4 части · 20 заданий · 30 минут.
//  Banco original de autor — nivel A1 (vocabulario elemental,
//  presente/pasado, temas cotidianos: familia, universidad,
//  transporte, compras, tiempo, comida).
//
//  Cada ítem lleva `passage` = texto ruso que se REPRODUCE por
//  TTS (no se muestra durante el test), `questionText` = la
//  pregunta sobre lo escuchado, y `audio: true` para que el
//  runner sepa que debe reproducir (no leer) el pasaje.
// ============================================================

import type { TrkiQuestion } from "@/lib/trki-exams";

export const A1_LISTENING_POOL: TrkiQuestion[] = [
  // ============== ЧАСТЬ 1 — ДИАЛОГИ (8 заданий) ==============
  // Diálogo corto (2–4 réplicas) → una pregunta sobre el contenido.
  {
    id: "a1-l-001",
    part: 1,
    audio: true,
    passage: "— Привет! Ты где живёшь? — Я живу в Москве, на улице Тверской.",
    passageEs: "— ¡Hola! ¿Dónde vives? — Vivo en Moscú, en la calle Tverskaya.",
    passageEn: "— Hi! Where do you live? — I live in Moscow, on Tverskaya street.",
    context: "",
    contextEs: "",
    contextEn: "",
    questionText: "Где живёт собеседник?",
    questionTextEs: "¿Dónde vive el interlocutor?",
    questionTextEn: "Where does the speaker live?",
    options: ["В Москве", "В Петербурге", "В Сочи"],
    answer: "В Москве",
    explanation:
      "El interlocutor dice «Я живу в Москве» (vivo en Moscú). La calle Tverskaya está en Moscú, así que refuerza la respuesta. Петербург y Сочи son distractores.",
    explanationEn:
      "The speaker says «Я живу в Москве» (I live in Moscow). Tverskaya street is in Moscow, confirming it. Petersburg and Sochi are distractors.",
  },
  {
    id: "a1-l-002",
    part: 1,
    audio: true,
    passage: "— Антон, ты работаешь или учишься? — Я учусь в университете, на первом курсе.",
    passageEs: "— Antón, ¿trabajas o estudias? — Estudio en la universidad, en primer curso.",
    passageEn: "— Anton, do you work or study? — I study at the university, first year.",
    context: "",
    contextEs: "",
    contextEn: "",
    questionText: "Антон работает или учится?",
    questionTextEs: "¿Antón trabaja o estudia?",
    questionTextEn: "Does Anton work or study?",
    options: ["Учится", "Работает", "Работает и учится"],
    answer: "Учится",
    explanation:
      "Antón responde «Я учусь в университете» (estudio en la universidad). No menciona trabajo. «Работает и учится» es un distractor que no corresponde.",
    explanationEn:
      "Anton answers «Я учусь в университете» (I study at the university). He doesn't mention work. «Работает и учится» is a distractor.",
  },
  {
    id: "a1-l-003",
    part: 1,
    audio: true,
    passage: "— Когда начинается урок? — В девять часов.",
    passageEs: "— ¿Cuándo empieza la clase? — A las nueve.",
    passageEn: "— When does the lesson start? — At nine o'clock.",
    context: "",
    contextEs: "",
    contextEn: "",
    questionText: "Когда начинается урок?",
    questionTextEs: "¿Cuándo empieza la clase?",
    questionTextEn: "When does the lesson start?",
    options: ["В 9 часов", "В 10 часов", "В 8 часов"],
    answer: "В 9 часов",
    explanation:
      "La respuesta es «В девять часов» (a las nueve). «Девять» = 9. Los distractores 10 y 8 son números cercanos.",
    explanationEn:
      "The answer is «В девять часов» (at nine). «Девять» = 9. Distractors 10 and 8 are nearby numbers.",
  },
  {
    id: "a1-l-004",
    part: 1,
    audio: true,
    passage: "— Что ты любишь есть на завтрак? — Я обычно пью чай и ем бутерброд.",
    passageEs: "— ¿Qué te gusta comer en el desayuno? — Normalmente bebo té y como un sándwich.",
    passageEn: "— What do you like to eat for breakfast? — I usually drink tea and eat a sandwich.",
    context: "",
    contextEs: "",
    contextEn: "",
    questionText: "Что он ест на завтрак?",
    questionTextEs: "¿Qué come en el desayuno?",
    questionTextEn: "What does he eat for breakfast?",
    options: ["Бутерброд", "Кашу", "Блины"],
    answer: "Бутерброд",
    explanation:
      "Dice «ем бутерброд» (como un sándwich). Каша (gachas) y блины (tortitas) son otros desayunos típicos rusos pero no los menciona.",
    explanationEn:
      "He says «ем бутерброд» (I eat a sandwich). Каша (porridge) and блины (pancakes) are other typical Russian breakfasts but he doesn't mention them.",
  },
  {
    id: "a1-l-005",
    part: 1,
    audio: true,
    passage: "— Здравствуйте! Это аптека? — Нет, это магазин.",
    passageEs: "— ¡Hola! ¿Es la farmacia? — No, es una tienda.",
    passageEn: "— Hello! Is this the pharmacy? — No, it's a shop.",
    context: "",
    contextEs: "",
    contextEn: "",
    questionText: "Что это: аптека или магазин?",
    questionTextEs: "¿Qué es: farmacia o tienda?",
    questionTextEn: "What is it: a pharmacy or a shop?",
    options: ["Магазин", "Аптека", "Банк"],
    answer: "Магазин",
    explanation:
      "El interlocutor corrige: «Нет, это магазин» (no, es una tienda). La pregunta inicial sugería «аптека», pero la respuesta la niega.",
    explanationEn:
      "The speaker corrects: «Нет, это магазин» (no, it's a shop). The opening question suggested «аптека», but the answer denies it.",
  },
  {
    id: "a1-l-006",
    part: 1,
    audio: true,
    passage: "— Как тебя зовут? — Меня зовут Ира.",
    passageEs: "— ¿Cómo te llamas? — Me llamo Ira.",
    passageEn: "— What's your name? — My name is Ira.",
    context: "",
    contextEs: "",
    contextEn: "",
    questionText: "Как зовут собеседницу?",
    questionTextEs: "¿Cómo se llama la interlocutora?",
    questionTextEn: "What is the speaker's name?",
    options: ["Ира", "Анна", "Оля"],
    answer: "Ира",
    explanation:
      "Responde «Меня зовут Ира» (me llamo Ira). Анна y Оля son nombres femeninos comunes usados como distractores.",
    explanationEn:
      "She answers «Меня зовут Ира» (my name is Ira). Анна and Оля are common feminine names used as distractors.",
  },
  {
    id: "a1-l-007",
    part: 1,
    audio: true,
    passage: "— Ты знаешь, где библиотека? — Да, рядом, на втором этаже.",
    passageEs: "— ¿Sabes dónde está la biblioteca? — Sí, cerca, en el segundo piso.",
    passageEn: "— Do you know where the library is? — Yes, nearby, on the second floor.",
    context: "",
    contextEs: "",
    contextEn: "",
    questionText: "Где библиотека?",
    questionTextEs: "¿Dónde está la biblioteca?",
    questionTextEn: "Where is the library?",
    options: ["На втором этаже", "На первом этаже", "На третьем этаже"],
    answer: "На втором этаже",
    explanation:
      "La respuesta dice «на втором этаже» (en el segundo piso). «Второй» = 2. Primer y tercer piso son distractores.",
    explanationEn:
      "The answer says «на втором этаже» (on the second floor). «Второй» = 2. First and third floors are distractors.",
  },
  {
    id: "a1-l-008",
    part: 1,
    audio: true,
    passage: "— Сколько стоит билет? — Двести рублей.",
    passageEs: "— ¿Cuánto cuesta el billete? — Doscientos rublos.",
    passageEn: "— How much is the ticket? — Two hundred rubles.",
    context: "",
    contextEs: "",
    contextEn: "",
    questionText: "Сколько стоит билет?",
    questionTextEs: "¿Cuánto cuesta el billete?",
    questionTextEn: "How much is the ticket?",
    options: ["200 рублей", "100 рублей", "300 рублей"],
    answer: "200 рублей",
    explanation:
      "La respuesta es «Двести рублей» (doscientos rublos). «Двести» = 200. 100 (сто) y 300 (триста) son distractores numéricos.",
    explanationEn:
      "The answer is «Двести рублей» (two hundred rubles). «Двести» = 200. 100 (сто) and 300 (триста) are numeric distractors.",
  },

  // ============== ЧАСТЬ 2 — ОБЪЯВЛЕНИЯ (8 заданий) ==============
  // Anuncio/aviso corto → una pregunta (qué / dónde / cuándo / сколько).
  {
    id: "a1-l-009",
    part: 2,
    audio: true,
    passage: "Внимание! Наш магазин закрыт в воскресенье.",
    passageEs: "¡Atención! Nuestra tienda está cerrada los domingos.",
    passageEn: "Attention! Our shop is closed on Sunday.",
    context: "",
    contextEs: "",
    contextEn: "",
    questionText: "Когда магазин закрыт?",
    questionTextEs: "¿Cuándo está cerrada la tienda?",
    questionTextEn: "When is the shop closed?",
    options: ["В воскресенье", "В субботу", "В понедельник"],
    answer: "В воскресенье",
    explanation:
      "El anuncio dice «магазин закрыт в воскресенье» (cerrado el domingo). Sábado y lunes son otros días de la semana usados como distractores.",
    explanationEn:
      "The notice says «магазин закрыт в воскресенье» (closed on Sunday). Saturday and Monday are other days of the week used as distractors.",
  },
  {
    id: "a1-l-010",
    part: 2,
    audio: true,
    passage: "Поезд на Москву отправляется с третьего пути.",
    passageEs: "El tren a Moscú sale de la vía tres.",
    passageEn: "The train to Moscow departs from track three.",
    context: "",
    contextEs: "",
    contextEn: "",
    questionText: "С какого пути поезд на Москву?",
    questionTextEs: "¿De qué vía sale el tren a Moscú?",
    questionTextEn: "From which track does the Moscow train depart?",
    options: ["С третьего", "С первого", "Со второго"],
    answer: "С третьего",
    explanation:
      "El aviso indica «с третьего пути» (de la vía tres). «Третий» = 3. Las vías 1 y 2 son distractores.",
    explanationEn:
      "The notice states «с третьего пути» (from track three). «Третий» = 3. Tracks 1 and 2 are distractors.",
  },
  {
    id: "a1-l-011",
    part: 2,
    audio: true,
    passage: "Сегодня в кинотеатре новый фильм. Сеанс в девятнадцать часов.",
    passageEs: "Hoy en el cine hay una película nueva. La sesión es a las diecinueve.",
    passageEn: "Today at the cinema there's a new film. The show is at nineteen hours.",
    context: "",
    contextEs: "",
    contextEn: "",
    questionText: "Когда начинается сеанс?",
    questionTextEs: "¿Cuándo empieza la sesión?",
    questionTextEn: "When does the show start?",
    options: ["В 19 часов", "В 17 часов", "В 21 час"],
    answer: "В 19 часов",
    explanation:
      "El anuncio dice «Сеанс в девятнадцать часов» (sesión a las 19 h). «Девятнадцать» = 19. 17 y 21 son horas cercanas.",
    explanationEn:
      "The notice says «Сеанс в девятнадцать часов» (show at 19:00). «Девятнадцать» = 19. 17 and 21 are nearby times.",
  },
  {
    id: "a1-l-012",
    part: 2,
    audio: true,
    passage: "У нас распродажа! Куртка стоит тысячу рублей.",
    passageEs: "¡Temos rebajas! La chaqueta cuesta mil rublos.",
    passageEn: "We have a sale! The jacket costs one thousand rubles.",
    context: "",
    contextEs: "",
    contextEn: "",
    questionText: "Сколько стоит куртка?",
    questionTextEs: "¿Cuánto cuesta la chaqueta?",
    questionTextEn: "How much is the jacket?",
    options: ["1000 рублей", "2000 рублей", "500 рублей"],
    answer: "1000 рублей",
    explanation:
      "El anuncio dice «Куртка стоит тысячу рублей» (la chaqueta cuesta mil rublos). «Тысяча» = 1000. 2000 y 500 son distractores de precio.",
    explanationEn:
      "The notice says «Куртка стоит тысячу рублей» (the jacket costs a thousand rubles). «Тысяча» = 1000. 2000 and 500 are price distractors.",
  },
  {
    id: "a1-l-013",
    part: 2,
    audio: true,
    passage: "Дорогие студенты! Завтра экзамен в аудитории пять.",
    passageEs: "¡Queridos estudiantes! Mañana examen en el aula cinco.",
    passageEn: "Dear students! Tomorrow there's an exam in room five.",
    context: "",
    contextEs: "",
    contextEn: "",
    questionText: "Где будет экзамен?",
    questionTextEs: "¿Dónde será el examen?",
    questionTextEn: "Where will the exam be?",
    options: ["В аудитории 5", "В аудитории 3", "В аудитории 7"],
    answer: "В аудитории 5",
    explanation:
      "El aviso dice «в аудитории пять» (en el aula cinco). «Пять» = 5. Las aulas 3 y 7 son distractores.",
    explanationEn:
      "The notice says «в аудитории пять» (in room five). «Пять» = 5. Rooms 3 and 7 are distractors.",
  },
  {
    id: "a1-l-014",
    part: 2,
    audio: true,
    passage: "Извините, кафе не работает до десяти утра.",
    passageEs: "Disculpe, la cafetería no abre hasta las diez de la mañana.",
    passageEn: "Sorry, the café isn't open until ten in the morning.",
    context: "",
    contextEs: "",
    contextEn: "",
    questionText: "Когда кафе начинает работать?",
    questionTextEs: "¿Cuándo empieza a abrir la cafetería?",
    questionTextEn: "When does the café start working?",
    options: ["В 10 часов", "В 8 часов", "В 12 часов"],
    answer: "В 10 часов",
    explanation:
      "El aviso dice «не работает до десяти утра» (no abre hasta las 10 de la mañana), es decir, empieza a las 10. «Десять» = 10. 8 y 12 son distractores.",
    explanationEn:
      "The notice says «не работает до десяти утра» (isn't open until 10 AM), i.e. it starts at 10. «Десять» = 10. 8 and 12 are distractors.",
  },
  {
    id: "a1-l-015",
    part: 2,
    audio: true,
    passage: "В субботу в парке концерт. Приходите!",
    passageEs: "El sábado hay un concierto en el parque. ¡Venid!",
    passageEn: "On Saturday there's a concert in the park. Come!",
    context: "",
    contextEs: "",
    contextEn: "",
    questionText: "Когда концерт?",
    questionTextEs: "¿Cuándo es el concierto?",
    questionTextEn: "When is the concert?",
    options: ["В субботу", "В воскресенье", "В пятницу"],
    answer: "В субботу",
    explanation:
      "El anuncio dice «В субботу в парке концерт» (el sábado hay concierto en el parque). Суббота = sábado. Domingo y viernes son distractores.",
    explanationEn:
      "The notice says «В субботу в парке концерт» (on Saturday a concert in the park). Суббота = Saturday. Sunday and Friday are distractors.",
  },
  {
    id: "a1-l-016",
    part: 2,
    audio: true,
    passage: "Библиотека работает каждый день, кроме понедельника.",
    passageEs: "La biblioteca abre todos los días excepto el lunes.",
    passageEn: "The library is open every day except Monday.",
    context: "",
    contextEs: "",
    contextEn: "",
    questionText: "Когда библиотека закрыта?",
    questionTextEs: "¿Cuándo está cerrada la biblioteca?",
    questionTextEn: "When is the library closed?",
    options: ["В понедельник", "Во вторник", "В среду"],
    answer: "В понедельник",
    explanation:
      "El aviso dice «кроме понедельника» (excepto el lunes), o sea, el lunes está cerrada. Martes y miércoles son distractores (abre esos días).",
    explanationEn:
      "The notice says «кроме понедельника» (except Monday), meaning it's closed on Monday. Tuesday and Wednesday are distractors (it's open those days).",
  },

  // ============== ЧАСТЬ 3 — КОРОТКИЕ ТЕКСТЫ (14 заданий) ==============
  // Monólogo/texto breve (5–7 frases) → 2 preguntas por texto (7 textos).
  {
    id: "a1-l-017",
    part: 3,
    audio: true,
    passage:
      "Меня зовут Борис. Я студент. Я учусь в Петербурге. Я изучаю русский язык. Каждый день я хожу в университет. Утром я завтракаю, потом иду на занятия. Вечером я делаю домашнее задание.",
    passageEs:
      "Me llamo Borís. Soy estudiante. Estudio en Petersburgo. Estudio ruso. Cada día voy a la universidad. Por la mañana desayuno, luego voy a clases. Por la tarde hago los deberes.",
    passageEn:
      "My name is Boris. I'm a student. I study in Petersburg. I study Russian. Every day I go to the university. In the morning I have breakfast, then I go to classes. In the evening I do my homework.",
    context: "",
    contextEs: "",
    contextEn: "",
    questionText: "Где учится Борис?",
    questionTextEs: "¿Dónde estudia Borís?",
    questionTextEn: "Where does Boris study?",
    options: ["В Петербурге", "В Москве", "В Сочи"],
    answer: "В Петербурге",
    explanation:
      "Boris dice «Я учусь в Петербурге» (estudio en Petersburgo). Moscú y Sochi son otras ciudades rusas, distractores.",
    explanationEn:
      "Boris says «Я учусь в Петербурге» (I study in Petersburg). Moscow and Sochi are other Russian cities, distractors.",
  },
  {
    id: "a1-l-018",
    part: 3,
    audio: true,
    passage:
      "Меня зовут Борис. Я студент. Я учусь в Петербурге. Я изучаю русский язык. Каждый день я хожу в университет. Утром я завтракаю, потом иду на занятия. Вечером я делаю домашнее задание.",
    passageEs:
      "Me llamo Borís. Soy estudiante. Estudio en Petersburgo. Estudio ruso. Cada día voy a la universidad. Por la mañana desayuno, luego voy a clases. Por la tarde hago los deberes.",
    passageEn:
      "My name is Boris. I'm a student. I study in Petersburg. I study Russian. Every day I go to the university. In the morning I have breakfast, then I go to classes. In the evening I do my homework.",
    context: "",
    contextEs: "",
    contextEn: "",
    questionText: "Что Борис делает вечером?",
    questionTextEs: "¿Qué hace Borís por la tarde?",
    questionTextEn: "What does Boris do in the evening?",
    options: ["Делает домашнее задание", "Смотрит телевизор", "Гуляет"],
    answer: "Делает домашнее задание",
    explanation:
      "Boris dice «Вечером я делаю домашнее задание» (por la tarde hago los deberes). Ver la tele y pasear no los menciona.",
    explanationEn:
      "Boris says «Вечером я делаю домашнее задание» (in the evening I do my homework). Watching TV and walking aren't mentioned.",
  },
  {
    id: "a1-l-019",
    part: 3,
    audio: true,
    passage:
      "Это моя семья. Мой папа — врач. Мама работает в школе, она учительница. У меня есть сестра. Она учится в школе. А я работаю в банке.",
    passageEs:
      "Esta es mi familia. Mi padre es médico. Mi madre trabaja en una escuela, es profesora. Tengo una hermana. Ella estudia en la escuela. Y yo trabajo en un banco.",
    passageEn:
      "This is my family. My dad is a doctor. Mom works in a school, she's a teacher. I have a sister. She studies at school. And I work in a bank.",
    context: "",
    contextEs: "",
    contextEn: "",
    questionText: "Кто папа?",
    questionTextEs: "¿Quién es el padre?",
    questionTextEn: "Who is the dad?",
    options: ["Врач", "Учитель", "Инженер"],
    answer: "Врач",
    explanation:
      "El texto dice «Мой папа — врач» (mi padre es médico). Учитель corresponde a la madre; инженер no se menciona.",
    explanationEn:
      "The text says «Мой папа — врач» (my dad is a doctor). Учитель refers to the mother; инженер isn't mentioned.",
  },
  {
    id: "a1-l-020",
    part: 3,
    audio: true,
    passage:
      "Это моя семья. Мой папа — врач. Мама работает в школе, она учительница. У меня есть сестра. Она учится в школе. А я работаю в банке.",
    passageEs:
      "Esta es mi familia. Mi padre es médico. Mi madre trabaja en una escuela, es profesora. Tengo una hermana. Ella estudia en la escuela. Y yo trabajo en un banco.",
    passageEn:
      "This is my family. My dad is a doctor. Mom works in a school, she's a teacher. I have a sister. She studies at school. And I work in a bank.",
    context: "",
    contextEs: "",
    contextEn: "",
    questionText: "Где работает автор?",
    questionTextEs: "¿Dónde trabaja el autor?",
    questionTextEn: "Where does the narrator work?",
    options: ["В банке", "В школе", "В больнице"],
    answer: "В банке",
    explanation:
      "El autor dice «я работаю в банке» (trabajo en un banco). La escuela corresponde a la madre; el hospital al padre (médico).",
    explanationEn:
      "The narrator says «я работаю в банке» (I work in a bank). The school refers to the mother; the hospital to the father (doctor).",
  },
  {
    id: "a1-l-021",
    part: 3,
    audio: true,
    passage:
      "Сегодня хорошая погода. На улице тепло и солнечно. Мы идём в парк. В парке мы гуляем и едим мороженое. Нам очень нравится.",
    passageEs:
      "Hoy hace buen tiempo. En la calle hace calor y sol. Vamos al parque. En el parque paseamos y comemos helado. Nos gusta mucho.",
    passageEn:
      "Today the weather is good. It's warm and sunny outside. We're going to the park. In the park we walk and eat ice cream. We really like it.",
    context: "",
    contextEs: "",
    contextEn: "",
    questionText: "Какая сегодня погода?",
    questionTextEs: "¿Qué tiempo hace hoy?",
    questionTextEn: "What's the weather like today?",
    options: ["Хорошая", "Плохая", "Холодная"],
    answer: "Хорошая",
    explanation:
      "El texto empieza «Сегодня хорошая погода» (hoy hace buen tiempo) y lo refuerza con «тепло и солнечно». Mala y fría son distractores contrarios.",
    explanationEn:
      "The text starts «Сегодня хорошая погода» (today the weather is good) and reinforces it with «тепло и солнечно» (warm and sunny). Bad and cold are opposite distractors.",
  },
  {
    id: "a1-l-022",
    part: 3,
    audio: true,
    passage:
      "Сегодня хорошая погода. На улице тепло и солнечно. Мы идём в парк. В парке мы гуляем и едим мороженое. Нам очень нравится.",
    passageEs:
      "Hoy hace buen tiempo. En la calle hace calor y sol. Vamos al parque. En el parque paseamos y comemos helado. Nos gusta mucho.",
    passageEn:
      "Today the weather is good. It's warm and sunny outside. We're going to the park. In the park we walk and eat ice cream. We really like it.",
    context: "",
    contextEs: "",
    contextEn: "",
    questionText: "Куда они идут?",
    questionTextEs: "¿Adónde van?",
    questionTextEn: "Where are they going?",
    options: ["В парк", "В музей", "В кино"],
    answer: "В парк",
    explanation:
      "El texto dice «Мы идём в парк» (vamos al parque). Museo y cine son otros lugares de ocio, distractores.",
    explanationEn:
      "The text says «Мы идём в парк» (we're going to the park). Museum and cinema are other leisure places, distractors.",
  },
  {
    id: "a1-l-023",
    part: 3,
    audio: true,
    passage:
      "Я люблю путешествовать. Летом я был в Москве. Я видел Кремль и Красную площадь. Это очень красивый город. Я хочу поехать туда ещё раз.",
    passageEs:
      "Me gusta viajar. En verano estuve en Moscú. Vi el Kremlin y la Plaza Roja. Es una ciudad muy bonita. Quiero ir allí otra vez.",
    passageEn:
      "I love to travel. In the summer I was in Moscow. I saw the Kremlin and Red Square. It's a very beautiful city. I want to go there again.",
    context: "",
    contextEs: "",
    contextEn: "",
    questionText: "Где был автор летом?",
    questionTextEs: "¿Dónde estuvo el autor en verano?",
    questionTextEn: "Where was the narrator in the summer?",
    options: ["В Москве", "В Петербурге", "В Сочи"],
    answer: "В Москве",
    explanation:
      "El autor dice «Летом я был в Москве» (en verano estuve en Moscú). Petersburgo y Sochi son otras ciudades, distractores.",
    explanationEn:
      "The narrator says «Летом я был в Москве» (in the summer I was in Moscow). Petersburg and Sochi are other cities, distractors.",
  },
  {
    id: "a1-l-024",
    part: 3,
    audio: true,
    passage:
      "Я люблю путешествовать. Летом я был в Москве. Я видел Кремль и Красную площадь. Это очень красивый город. Я хочу поехать туда ещё раз.",
    passageEs:
      "Me gusta viajar. En verano estuve en Moscú. Vi el Kremlin y la Plaza Roja. Es una ciudad muy bonita. Quiero ir allí otra vez.",
    passageEn:
      "I love to travel. In the summer I was in Moscow. I saw the Kremlin and Red Square. It's a very beautiful city. I want to go there again.",
    context: "",
    contextEs: "",
    contextEn: "",
    questionText: "Что видел автор?",
    questionTextEs: "¿Qué vio el autor?",
    questionTextEn: "What did the narrator see?",
    options: ["Кремль", "Музей", "Театр"],
    answer: "Кремль",
    explanation:
      "El autor dice «Я видел Кремль и Красную площадь» (vi el Kremlin y la Plaza Roja). Museo y teatro no se mencionan.",
    explanationEn:
      "The narrator says «Я видел Кремль и Красную площадь» (I saw the Kremlin and Red Square). Museum and theatre aren't mentioned.",
  },
  {
    id: "a1-l-025",
    part: 3,
    audio: true,
    passage:
      "Мой друг Антон живёт в Сибири. Там зимой очень холодно. Часто идёт снег. Люди носят тёплую одежду. Но лето там тёплое и приятное.",
    passageEs:
      "Mi amigo Antón vive en Siberia. Allí en invierno hace mucho frío. A menudo nieva. La gente lleva ropa de abrigo. Pero el verano allí es cálido y agradable.",
    passageEn:
      "My friend Anton lives in Siberia. It's very cold there in winter. It often snows. People wear warm clothes. But the summer there is warm and pleasant.",
    context: "",
    contextEs: "",
    contextEn: "",
    questionText: "Где живёт Антон?",
    questionTextEs: "¿Dónde vive Antón?",
    questionTextEn: "Where does Anton live?",
    options: ["В Сибири", "В Москве", "На юге"],
    answer: "В Сибири",
    explanation:
      "El texto dice «Антон живёт в Сибири» (Antón vive en Siberia). Moscú y el sur son otras regiones, distractores.",
    explanationEn:
      "The text says «Антон живёт в Сибири» (Anton lives in Siberia). Moscow and the south are other regions, distractors.",
  },
  {
    id: "a1-l-026",
    part: 3,
    audio: true,
    passage:
      "Мой друг Антон живёт в Сибири. Там зимой очень холодно. Часто идёт снег. Люди носят тёплую одежду. Но лето там тёплое и приятное.",
    passageEs:
      "Mi amigo Antón vive en Siberia. Allí en invierno hace mucho frío. A menudo nieva. La gente lleva ropa de abrigo. Pero el verano allí es cálido y agradable.",
    passageEn:
      "My friend Anton lives in Siberia. It's very cold there in winter. It often snows. People wear warm clothes. But the summer there is warm and pleasant.",
    context: "",
    contextEs: "",
    contextEn: "",
    questionText: "Какая погода зимой в Сибири?",
    questionTextEs: "¿Qué tiempo hace en Siberia en invierno?",
    questionTextEn: "What's the weather like in Siberia in winter?",
    options: ["Холодная", "Тёплая", "Жаркая"],
    answer: "Холодная",
    explanation:
      "El texto dice «зимой очень холодно» (en invierno hace mucho frío). Cálida y calurosa describen el verano, no el invierno.",
    explanationEn:
      "The text says «зимой очень холодно» (in winter it's very cold). Warm and hot describe the summer, not the winter.",
  },
  {
    id: "a1-l-027",
    part: 3,
    audio: true,
    passage:
      "Вчера мы были в ресторане. Мы заказали суп и рыбу. Официант был очень внимательный. Мы поужинали и заплатили тысячу рублей.",
    passageEs:
      "Ayer estuvimos en un restaurante. Pedimos sopa y pescado. El camarero fue muy atento. Cenamos y pagamos mil rublos.",
    passageEn:
      "Yesterday we were in a restaurant. We ordered soup and fish. The waiter was very attentive. We had dinner and paid a thousand rubles.",
    context: "",
    contextEs: "",
    contextEn: "",
    questionText: "Где они были вчера?",
    questionTextEs: "¿Dónde estuvieron ayer?",
    questionTextEn: "Where were they yesterday?",
    options: ["В ресторане", "В кафе", "Дома"],
    answer: "В ресторане",
    explanation:
      "El texto empieza «Вчера мы были в ресторане» (ayer estuvimos en un restaurante). Cafetería y casa son distractores.",
    explanationEn:
      "The text starts «Вчера мы были в ресторане» (yesterday we were in a restaurant). Café and home are distractors.",
  },
  {
    id: "a1-l-028",
    part: 3,
    audio: true,
    passage:
      "Вчера мы были в ресторане. Мы заказали суп и рыбу. Официант был очень внимательный. Мы поужинали и заплатили тысячу рублей.",
    passageEs:
      "Ayer estuvimos en un restaurante. Pedimos sopa y pescado. El camarero fue muy atento. Cenamos y pagamos mil rublos.",
    passageEn:
      "Yesterday we were in a restaurant. We ordered soup and fish. The waiter was very attentive. We had dinner and paid a thousand rubles.",
    context: "",
    contextEs: "",
    contextEn: "",
    questionText: "Что они заказали?",
    questionTextEs: "¿Qué pidieron?",
    questionTextEn: "What did they order?",
    options: ["Суп и рыбу", "Мясо", "Пиццу"],
    answer: "Суп и рыбу",
    explanation:
      "El texto dice «Мы заказали суп и рыбу» (pedimos sopa y pescado). Carne y pizza no se mencionan.",
    explanationEn:
      "The text says «Мы заказали суп и рыбу» (we ordered soup and fish). Meat and pizza aren't mentioned.",
  },
  {
    id: "a1-l-029",
    part: 3,
    audio: true,
    passage:
      "Наш университет большой. Здесь есть библиотека, столовая и спортзал. Занятия начинаются в девять утра. Я люблю учиться здесь.",
    passageEs:
      "Nuestra universidad es grande. Aquí hay biblioteca, comedor y gimnasio. Las clases empiezan a las nueve de la mañana. Me gusta estudiar aquí.",
    passageEn:
      "Our university is big. Here there's a library, a canteen and a gym. Classes start at nine in the morning. I like studying here.",
    context: "",
    contextEs: "",
    contextEn: "",
    questionText: "Что есть в университете?",
    questionTextEs: "¿Qué hay en la universidad?",
    questionTextEn: "What is there in the university?",
    options: ["Библиотека", "Бассейн", "Магазин"],
    answer: "Библиотека",
    explanation:
      "El texto dice «Здесь есть библиотека, столовая и спортзал» (hay biblioteca, comedor y gimnasio). Piscina y tienda no se mencionan.",
    explanationEn:
      "The text says «Здесь есть библиотека, столовая и спортзал» (there's a library, a canteen and a gym). Pool and shop aren't mentioned.",
  },
  {
    id: "a1-l-030",
    part: 3,
    audio: true,
    passage:
      "Наш университет большой. Здесь есть библиотека, столовая и спортзал. Занятия начинаются в девять утра. Я люблю учиться здесь.",
    passageEs:
      "Nuestra universidad es grande. Aquí hay biblioteca, comedor y gimnasio. Las clases empiezan a las nueve de la mañana. Me gusta estudiar aquí.",
    passageEn:
      "Our university is big. Here there's a library, a canteen and a gym. Classes start at nine in the morning. I like studying here.",
    context: "",
    contextEs: "",
    contextEn: "",
    questionText: "Когда начинаются занятия?",
    questionTextEs: "¿Cuándo empiezan las clases?",
    questionTextEn: "When do classes start?",
    options: ["В 9 часов", "В 10 часов", "В 8 часов"],
    answer: "В 9 часов",
    explanation:
      "El texto dice «Занятия начинаются в девять утра» (las clases empiezan a las nueve de la mañana). «Девять» = 9. 10 y 8 son distractores.",
    explanationEn:
      "The text says «Занятия начинаются в девять утра» (classes start at nine in the morning). «Девять» = 9. 10 and 8 are distractors.",
  },
];
