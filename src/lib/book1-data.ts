// ============================================================
//  CONTENIDO DEL LIBRO 1 — «Дорога в Россию» (элементарный, A1)
//  7 nuevos tipos de actividad que el libro plantea y la app no tenía:
//   1. Прослушайте  → LISTENING  (escucha y responde)
//   2. Ответьте     → READING_COMP (comprensión lectora con preguntas)
//   3. Расскажите   → NARRATE (narra con paráfrasis — anti-trampa)
//   4. Напишите     → WRITE (escribe versión transformada)
//   5. Опишите      → DESCRIBE (describe escena, construcción progresiva)
//   6. Договорите   → DIALOGUE (completa diálogos / correcto·incorrecto / traducción V·F)
//   7. Покажите     → PICTURE (señala la imagen correcta)
//
//  Estructura temática tomada de los «Речевые образцы» del libro:
//   Урок 2: Кто это? Что? Когда урок?  (presentaciones, objetos, hora)
//   Урок 3: Это мой друг.              (familia, posesivos)
//   Урок 4: Это аптека? Когда жарко?   (lugares, clima)
//   Урок 5: Как вас зовут? Меня зовут… (nombres)
//   Урок 6: повторение (repaso 1–5)
//   Урок 7: Сколько стоит?             (compras, precios)
//   Урок 8: Что вы делаете?            (actividades diarias)
//   Урок 9: Вы говорите по-русски? Что ты купил? (hablar, compras en pasado)
//   Урок 10: Ты читал? Что делал?      (pasado imperfectivo)
//   Урок 11: Ты прочитал? Сколько сейчас? (pasado perfectivo, hora)
// ============================================================

// ---------- 1. ESCUCHA Y RESPONDE (Прослушайте) ----------
export type ListeningKind =
  | "what-heard"   // ¿qué oíste? (discriminación auditiva)
  | "true-false"   // ¿lo que oíste coincide con la afirmación?
  | "missing-word" // ¿qué palabra estaba en lo que oíste?
  | "translate";   // escucha el ruso, elige la traducción correcta

export interface ListeningTask {
  id: string;
  lesson: number;
  book?: number;          // 1 = Libro 1 (элементарный), 2 = Libro 2 (базовый)
  audioText: string;      // texto ruso que reproduce el TTS
  questionEs: string;     // instrucción en español
  kind: ListeningKind;
  options: string[];      // opciones de respuesta
  answer: number;         // índice correcto
  explanation: string;    // por qué (en español)
  claimEs?: string;       // afirmación a juzgar (true-false): referencia contextual explícita
  optionsEs?: string[];   // traducción/glosa de cada opción (se revela al responder)
}

export const LISTENING_TASKS: ListeningTask[] = [
  {
    id: "ls1",
    lesson: 2,
    audioText: "Это Антон.",
    questionEs: "¿Qué oíste? Escucha y elige la frase exacta.",
    kind: "what-heard",
    options: ["Это Антон.", "Это Анна.", "Это урок.", "Это окно."],
    answer: 0,
    explanation: "«Это Антон.» — presentación de una persona masculina. Las otras opciones suenan parecido pero cambian el nombre o la palabra.",
  },
  {
    id: "ls2",
    lesson: 2,
    audioText: "стол",
    questionEs: "Escucha la palabra y elige su significado.",
    kind: "translate",
    options: ["la mesa", "la silla", "la puerta", "la ventana"],
    answer: 0,
    explanation: "«стол» = mesa. «стул» (silla) suena muy parecido: ¡cuidado con la consonante final!",
  },
  {
    id: "ls3",
    lesson: 3,
    audioText: "Это мой брат.",
    questionEs: "Oíste una frase. ¿La afirmación es verdadera o falsa? «Este es mi hermano.»",
    kind: "true-false",
    options: ["Verdadero", "Falso"],
    answer: 0,
    explanation: "«брат» = hermano. La frase oída «Это мой брат» significa exactamente «Este es mi hermano».",
  },
  {
    id: "ls4",
    lesson: 4,
    audioText: "Это наша квартира.",
    questionEs: "¿Qué palabra oíste al final? Discrimina sonidos parecidos.",
    kind: "what-heard",
    options: ["квартира", "комната", "карта", "гитара"],
    answer: 0,
    explanation: "«квартира» (piso/vivienda). «карта» (mapa) y «комната» (habitación) suenan parecido: ¡atención al detalle!",
  },
  {
    id: "ls5",
    lesson: 5,
    audioText: "Меня зовут Виктор.",
    questionEs: "Escucha y elige la traducción correcta.",
    kind: "translate",
    options: ["Me llamo Viktor.", "Te llamas Viktor.", "Se llama Viktor.", "Viktor me llama."],
    answer: 0,
    explanation: "«Меня зовут…» = «Me llamo…» (literalmente «a mí me llaman»). «Тебя зовут» sería «te llamas».",
  },
  {
    id: "ls6",
    lesson: 7,
    audioText: "Сколько стоит этот зонт?",
    questionEs: "¿Qué sustantivo estaba en la frase que oíste?",
    kind: "missing-word",
    options: ["зонт", "звон", "зуб", "замок"],
    answer: 0,
    explanation: "«зонт» (paraguas). La frase pregunta «¿Cuánto cuesta este paraguas?». «звон» y «зонт» se distinguen solo por la consonante final.",
  },
  {
    id: "ls7",
    lesson: 7,
    audioText: "Этот зонт стоит сто рублей.",
    questionEs: "¿La afirmación es verdadera o falsa? «El paraguas cuesta cien rublos.»",
    kind: "true-false",
    options: ["Verdadero", "Falso"],
    answer: 0,
    explanation: "«сто рублей» = cien rublos. La frase coincide con la afirmación.",
  },
  {
    id: "ls8",
    lesson: 8,
    audioText: "Я читаю книгу.",
    questionEs: "Escucha y elige la traducción correcta.",
    kind: "translate",
    options: ["Leo un libro.", "Escribo un libro.", "Compro un libro.", "Doy un libro."],
    answer: 0,
    explanation: "«читать» = leer. «Я читаю» = leo (yo). «пишу» sería escribo, «купил» compré.",
  },
  {
    id: "ls9",
    lesson: 9,
    audioText: "Я купил хлеб.",
    questionEs: "¿Qué compró la persona? Escucha con atención: todas las opciones son frases válidas.",
    kind: "what-heard",
    options: ["Я купил хлеб.", "Я купил билет.", "Я купил словарь.", "Я купил воду."],
    answer: 0,
    explanation: "Solo escuchando sabes qué compró: «хлеб» (pan). Las cuatro frases son correctas gramaticalmente; el audio revela la respuesta.",
  },
  {
    id: "ls10",
    lesson: 10,
    audioText: "Вчера я читал журнал.",
    questionEs: "¿Verdadero o falso? «Ayer leí una revista.»",
    kind: "true-false",
    options: ["Verdadero", "Falso"],
    answer: 0,
    explanation: "«Вчера» = ayer, «читал» = leía/leí (pasado imperfectivo), «журнал» = revista. Coincide.",
  },
  {
    id: "ls11",
    lesson: 11,
    audioText: "Я прочитал книгу.",
    questionEs: "Escucha con atención al verbo. ¿Qué significa?",
    kind: "translate",
    options: ["He terminado de leer el libro.", "Estaba leyendo el libro.", "Voy a leer el libro.", "Leí el libro sin terminarlo."],
    answer: 0,
    explanation: "«прочитать» es perfectivo: la lectura está COMPLETA. «читал» (imperfectivo) no implica que terminara. ¡Esta es la clave del Урок 11!",
  },
  {
    id: "ls12",
    lesson: 11,
    audioText: "Сейчас три часа дня.",
    questionEs: "¿Qué número oíste?",
    kind: "missing-word",
    options: ["три", "два", "четыре", "пять"],
    answer: 0,
    explanation: "«три» = tres. «Сейчас три часа дня» = «Son las tres de la tarde».",
  },
];

// ---------- 2. COMPRENSIÓN LECTORA (Ответьте на вопросы) ----------
export interface ReadingCompQuestion {
  qEs: string;        // pregunta en español (subtítulo)
  options: string[];  // opciones en español (subtítulo)
  qRu?: string;       // pregunta en ruso (primario)
  optionsRu?: string[]; // opciones en ruso (primario)
  answer: number;
  explanationEs: string;
}

export interface ReadingCompText {
  id: string;
  lesson: number;
  book?: number;
  title: string;
  textRu: string;     // oraciones separadas por ||
  textEs: string;
  questions: ReadingCompQuestion[];
}

export const READING_COMP_TEXTS: ReadingCompText[] = [
  {
    id: "rc1",
    lesson: 3,
    title: "Моя семья",
    textRu:
      "Меня зовут Анна. || Я студентка. || Моя семья живёт в Москве. || Мой папа — врач, он работает в больнице. || Моя мама — учительница, она работает в школе. || У меня есть брат. || Его зовут Антон. || Ему десять лет. || Мы любим проводить выходные вместе.",
    textEs:
      "Me llamo Anna. || Soy estudiante. || Mi familia vive en Moscú. || Mi papá es médico, trabaja en un hospital. || Mi mamá es profesora, enseña en una escuela. || Tengo un hermano. || Se llama Anton. || Tiene diez años. || Nos gusta pasar los fines de semana juntos.",
    questions: [
      {
        qEs: "¿Dónde vive la familia de Anna?",
        options: ["En Moscú", "En San Petersburgo", "En la escuela", "En el hospital"],
        answer: 0,
        explanationEs: "El texto dice «Моя семья живёт в Москве» — en Moscú.",
      },
      {
        qEs: "¿A qué se dedica el padre?",
        options: ["Es médico", "Es profesor", "Es estudiante", "Es hermano"],
        answer: 0,
        explanationEs: "«Мой папа — врач, он работает в больнице» — es médico, trabaja en un hospital.",
      },
      {
        qEs: "¿Cuántos años tiene Anton?",
        options: ["Diez años", "Diez meses", "Diez hermanos", "No se dice"],
        answer: 0,
        explanationEs: "«Ему десять лет» — tiene diez años.",
      },
    ],
  },
  {
    id: "rc2",
    lesson: 4,
    title: "В университете",
    textRu:
      "Это наш университет. || Он находится в центре города. || Здесь учатся студенты из разных стран. || Мы изучаем русский язык. || Наш преподаватель объясняет грамматику. || На уроке мы читаем, пишем и говорим по-русски. || После занятий студенты идут в столовую. || Я люблю свой университет.",
    textEs:
      "Esta es nuestra universidad. || Está en el centro de la ciudad. || Aquí estudian estudiantes de distintos países. || Estudiamos ruso. || Nuestro profesor explica la gramática. || En clase leemos, escribimos y hablamos en ruso. || Después de las clases los estudiantes van al comedor. || Quiero a mi universidad.",
    questions: [
      {
        qEs: "¿Dónde está la universidad?",
        options: ["En el centro de la ciudad", "En las afueras", "En otro país", "En el comedor"],
        answer: 0,
        explanationEs: "«Он находится в центре города» — en el centro de la ciudad.",
      },
      {
        qEs: "¿Qué hacen los estudiantes en clase?",
        options: ["Leen, escriben y hablan ruso", "Solo leen", "Solo comen", "Trabajan en el hospital"],
        answer: 0,
        explanationEs: "«мы читаем, пишем и говорим по-русски» — leen, escriben y hablan ruso.",
      },
      {
        qEs: "¿A dónde van los estudiantes después de las clases?",
        options: ["Al comedor", "A casa", "A la biblioteca", "Al hospital"],
        answer: 0,
        explanationEs: "«студенты идут в столовую» — al comedor (столовая).",
      },
    ],
  },
  {
    id: "rc3",
    lesson: 7,
    title: "В магазине",
    textRu:
      "Сегодня я был в магазине. || Я купил хлеб, молоко и фрукты. || Хлеб стоит двадцать рублей. || Молоко стоит пятьдесят рублей. || Я спросил продавца: «Сколько стоят яблоки?» || Продавец ответил: «Сорок рублей за килограмм». || Я купил два килограмма яблок. || Я заплатил сто рублей за яблоки.",
    textEs:
      "Hoy estuve en la tienda. || Compré pan, leche y fruta. || El pan cuesta veinte rublos. || La leche cuesta cincuenta rublos. || Pregunté al vendedor: «¿Cuánto cuestan las manzanas?» || El vendedor respondió: «Cuarenta rublos el kilo». || Compré dos kilos de manzanas. || Pagué cien rublos por las manzanas.",
    questions: [
      {
        qEs: "¿Cuánto cuesta el pan?",
        options: ["Veinte rublos", "Cincuenta rublos", "Cuarenta rublos", "Cien rublos"],
        answer: 0,
        explanationEs: "«Хлеб стоит двадцать рублей» — veinte rublos.",
      },
      {
        qEs: "¿Cuánto pagó por las manzanas?",
        options: ["Cien rublos", "Cuarenta rublos", "Ochenta rublos", "Cincuenta rublos"],
        answer: 0,
        explanationEs: "Dos kilos × 40 rublos = 80, pero el texto dice «заплатил сто рублей» — pagó cien rublos. (Cuidado: ¡hay que leer, no calcular!)",
      },
      {
        qEs: "¿Qué compró el protagonista?",
        options: ["Pan, leche y manzanas", "Solo pan", "Pan y leche", "Manzanas y leche"],
        answer: 0,
        explanationEs: "Compró хлеб, молоко y luego яблоки — pan, leche y manzanas.",
      },
    ],
  },
  {
    id: "rc4",
    lesson: 10,
    title: "Что я делал вчера",
    textRu:
      "Вчера я встал рано. || Я позавтракал и пошёл в университет. || На уроке мы читали новый текст. || Преподаватель задавал вопросы, а я отвечал. || После обеда я был в библиотеке. || Я взял книгу и читал её два часа. || Вечером я вернулся домой. || Я не смотрел телевизор, потому что у меня не было времени.",
    textEs:
      "Ayer me levanté temprano. || Desayuné y fui a la universidad. || En clase leímos un texto nuevo. || El profesor hacía preguntas y yo respondía. || Por la tarde estuve en la biblioteca. || Cogí un libro y lo leí durante dos horas. || Por la noche volví a casa. || No vi la televisión porque no tenía tiempo.",
    questions: [
      {
        qEs: "¿A dónde fue después del almuerzo?",
        options: ["A la biblioteca", "A casa", "A la tienda", "Al hospital"],
        answer: 0,
        explanationEs: "«После обеда я был в библиотеке» — a la biblioteca.",
      },
      {
        qEs: "¿Vio la televisión por la noche? ¿Por qué?",
        options: ["No, porque no tenía tiempo", "Sí, dos horas", "No, porque no tenía libro", "Sí, en la biblioteca"],
        answer: 0,
        explanationEs: "«Я не смотрел телевизор, потому что у меня не было времени».",
      },
      {
        qEs: "¿Cuánto tiempo leyó en la biblioteca?",
        options: ["Dos horas", "Una hora", "Toda la noche", "No se dice"],
        answer: 0,
        explanationEs: "«читал её два часа» — dos horas.",
      },
    ],
  },
  {
    id: "rc5",
    lesson: 11,
    title: "Сколько сейчас времени?",
    textRu:
      "Сейчас два часа дня. || Урок начинается в три часа. || У нас ещё есть время. || Мы идём в кафе и пьём кофе. || В три часа мы возвращаемся в университет. || Урок идёт полтора часа. || В половине пятого урок кончается. || После урока я еду домой.",
    textEs:
      "Ahora son las dos de la tarde. || La clase empieza a las tres. || Todavía tenemos tiempo. || Vamos al café y bebemos café. || A las tres volvemos a la universidad. || La clase dura hora y media. || A las cuatro y media termina la clase. || Después de la clase voy a casa.",
    questions: [
      {
        qEs: "¿A qué hora empieza la clase?",
        options: ["A las tres", "A las dos", "A las cuatro y media", "A las cinco"],
        answer: 0,
        explanationEs: "«Урок начинается в три часа» — a las tres.",
      },
      {
        qEs: "¿Cuánto dura la clase?",
        options: ["Hora y media", "Una hora", "Dos horas", "Media hora"],
        answer: 0,
        explanationEs: "«Урок идёт полтора часа» — полтора = hora y media (1:30).",
      },
      {
        qEs: "¿A qué hora termina la clase?",
        options: ["A las cuatro y media", "A las tres", "A las dos", "A las cinco"],
        answer: 0,
        explanationEs: "«В половине пятого урок кончается» — en la mitad de la quinta = 4:30. (Trampa: «пятого» puede confundir con 5:00, pero «половина пятого» = 4:30.)",
      },
    ],
  },
  {
    id: "rc6",
    lesson: 5,
    title: "Как тебя зовут?",
    textRu:
      "— Здравствуйте! Как вас зовут? || — Меня зовут Мария. А вас? || — Меня зовут Дмитрий. Вы студентка? || — Да, я изучаю русский язык. А вы? || — Я инженер, я работаю в Москве. || — Очень приятно! Откуда вы? || — Я из России, из Санкт-Петербурга. || — А я из Испании. Я здесь учусь.",
    textEs:
      "— ¡Hola! ¿Cómo se llama usted? || — Me llamo Maria. ¿Y usted? || — Me llamo Dmitri. ¿Es usted estudiante? || — Sí, estudio ruso. ¿Y usted? || — Soy ingeniero, trabajo en Moscú. || — ¡Encantada! ¿De dónde es usted? || — Soy de Rusia, de San Petersburgo. || — Yo soy de España. Estudio aquí.",
    questions: [
      {
        qEs: "¿De dónde es Dmitri?",
        options: ["De San Petersburgo", "De Moscú", "De España", "De Rusia pero no se dice de dónde"],
        answer: 0,
        explanationEs: "«Я из России, из Санкт-Петербурга» — de San Petersburgo. (Cuidado: trabaja en Moscú, pero es de San Petersburgo.)",
      },
      {
        qEs: "¿Qué hace María en Rusia?",
        options: ["Estudia", "Trabaja como ingeniera", "Es profesora", "Es vendedora"],
        answer: 0,
        explanationEs: "«я изучаю русский язык» y «я здесь учусь» — estudia.",
      },
      {
        qEs: "¿Qué relación hay entre ellos?",
        options: ["Se conocen por primera vez", "Son familia", "Son compañeros de trabajo", "Son profesora y alumno"],
        answer: 0,
        explanationEs: "Se presentan («Как вас зовут?», «Очень приятно!»): se conocen por primera vez.",
      },
    ],
  },
];

// ---------- 3. NARRAR Y CONTAR (Расскажите) ----------
// Anti-trampa: la frase objetivo es una PARÁFRASIS del texto original,
// no el orden original. Usa sinónimos y estructura distinta, pero el mismo
// significado. Así memorizar el texto no sirve: hay que entenderlo.
export interface NarrateTask {
  id: string;
  lesson: number;
  book?: number;
  sourceRu: string;      // texto original a leer
  sourceEs: string;
  // Paráfrasis: mismo sentido, palabras distintas. Orden correcto:
  paraphraseWords: string[];
  paraphraseEs: string;  // traducción de la paráfrasis (lo que construyes)
  distractors: string[]; // palabras extra que NO van (sinónimos cercanos para confundir)
  explanation: string;
}

export const NARRATE_TASKS: NarrateTask[] = [
  {
    id: "nr1",
    lesson: 3,
    sourceRu: "Это мой друг Антон.",
    sourceEs: "Este es mi amigo Anton.",
    paraphraseWords: ["Антон", "—", "мой", "товарищ."],
    paraphraseEs: "Anton es mi compañero.",
    distractors: ["брат", "это"],
    explanation: "Paráfrasis con sinónimo: «товарищ» = «друг» (compañero/amigo). El orden cambia, el sentido no.",
  },
  {
    id: "nr2",
    lesson: 4,
    sourceRu: "Студент читает книгу в библиотеке.",
    sourceEs: "El estudiante lee un libro en la biblioteca.",
    paraphraseWords: ["В", "библиотеке", "учащийся", "читает", "книгу."],
    paraphraseEs: "En la biblioteca, un alumno lee un libro.",
    distractors: ["дома", "пишет"],
    explanation: "«учащийся» ≈ «студент» (alumno). Se invierte el orden (lugar primero): mismo sentido.",
  },
  {
    id: "nr3",
    lesson: 7,
    sourceRu: "Я купил хлеб в магазине.",
    sourceEs: "Compré pan en la tienda.",
    paraphraseWords: ["В", "магазине", "я", "приобрёл", "хлеб."],
    paraphraseEs: "En la tienda adquirí pan.",
    distractors: ["продал", "дома"],
    explanation: "«приобрёл» = sinónimo culto de «купил» (adquirí). Mismo sentido, orden y palabra distintos.",
  },
  {
    id: "nr4",
    lesson: 8,
    sourceRu: "Мама готовит обед на кухне.",
    sourceEs: "Mamá prepara la comida en la cocina.",
    paraphraseWords: ["Обед", "делает", "мать", "дома."],
    paraphraseEs: "La comida la hace la madre en casa.",
    distractors: ["ужин", "ест"],
    explanation: "«мать» = «мама», «делает» ≈ «готовит», «дома» ≈ «на кухне». Mismo sentido, palabras distintas.",
  },
  {
    id: "nr5",
    lesson: 5,
    sourceRu: "Меня зовут Виктор, я студент.",
    sourceEs: "Me llamo Viktor, soy estudiante.",
    paraphraseWords: ["Я", "—", "учащийся,", "меня", "зовут", "Виктор."],
    paraphraseEs: "Soy alumno, me llamo Viktor.",
    distractors: ["преподаватель", "инженер"],
    explanation: "«учащийся» ≈ «студент». Se cambia el orden de las dos ideas: mismo contenido.",
  },
  {
    id: "nr6",
    lesson: 10,
    sourceRu: "Вчера я читал журнал два часа.",
    sourceEs: "Ayer leí una revista durante dos horas.",
    paraphraseWords: ["Газету", "вчера", "я", "читал", "два", "часа."],
    paraphraseEs: "Ayer leí un periódico durante dos horas.",
    distractors: ["сегодня", "писал"],
    explanation: "Aquí la paráfrasis cambia «журнал» por «газета» (revista→periódico): cambia el detalle, pero la ESTRUCTURA del pasado se mantiene. (Cuidado: ¡el sentido ya no es idéntico! Esto entrena la flexibilidad: ¿detectas qué cambió?)",
  },
  {
    id: "nr7",
    lesson: 11,
    sourceRu: "Я прочитал книгу и вернулся домой.",
    sourceEs: "Terminé de leer el libro y volví a casa.",
    paraphraseWords: ["Закончив", "книгу,", "я", "отправился", "домой."],
    paraphraseEs: "Habiendo terminado el libro, me dirigí a casa.",
    distractors: ["читал", "ушёл"],
    explanation: "«Закончив» (gerundio: habiendo terminado) reemplaza «прочитал … и». «отправился» ≈ «вернулся». Mismo sentido, estructura más compleja.",
  },
  {
    id: "nr8",
    lesson: 2,
    sourceRu: "Сейчас урок, мы читаем текст.",
    sourceEs: "Ahora es clase, leemos un texto.",
    paraphraseWords: ["Идёт", "занятие,", "текст", "мы", "читаем."],
    paraphraseEs: "Hay clase, un texto leemos.",
    distractors: ["перемена", "пишем"],
    explanation: "«занятие» ≈ «урок» (clase). «Идёт» ≈ «сейчас» (está en curso). Mismo sentido, orden distinto.",
  },
];

// ---------- 4. ESCRIBIR (Напишите) — versión transformada ----------
export type WriteTransform =
  | "antonym"        // usa el antónimo
  | "person-1-to-2"  // yo → tú
  | "person-1-to-3"  // yo → él/ella
  | "person-3-to-1"  // él → yo
  | "negate"         // negar la frase
  | "plural";        // pasar a plural

export interface WriteTask {
  id: string;
  lesson: number;
  book?: number;
  transform: WriteTransform;
  promptEs: string;    // instrucción para el usuario
  sourceRu: string;    // frase original
  sourceEs: string;
  targetRu: string;    // respuesta correcta (transformada)
  accepted: string[];  // variantes aceptables (normalizadas se comparan)
  hint: string;
  explanation: string;
}

export const WRITE_TASKS: WriteTask[] = [
  {
    id: "wr1",
    lesson: 4,
    transform: "antonym",
    promptEs: "Reescribe usando el ANTÓNIMO del adjetivo: «Это большой дом.»",
    sourceRu: "Это большой дом.",
    sourceEs: "Esta es una casa grande.",
    targetRu: "Это маленький дом.",
    accepted: ["это маленький дом", "это маленький дом.", "это-маленький-дом"],
    hint: "El contrario de «большой» (grande) empieza por «м»…",
    explanation: "«большой» (grande) ↔ «маленький» (pequeño). Antónimos: par clave de vocabulario.",
  },
  {
    id: "wr2",
    lesson: 8,
    transform: "person-1-to-3",
    promptEs: "Cambia a TERCERA persona (él): «Я читаю книгу.»",
    sourceRu: "Я читаю книгу.",
    sourceEs: "Leo un libro.",
    targetRu: "Он читает книгу.",
    accepted: ["он читает книгу", "он читает книгу."],
    hint: "«Я» → «Он»; el verbo cambia de «читаю» a «читае…»",
    explanation: "1ª → 3ª persona: «Я читаю» → «Он читает». El objeto «книгу» no cambia.",
  },
  {
    id: "wr3",
    lesson: 8,
    transform: "negate",
    promptEs: "Niega la frase: «Мама готовит обед.»",
    sourceRu: "Мама готовит обед.",
    sourceEs: "Mamá prepara la comida.",
    targetRu: "Мама не готовит обед.",
    accepted: ["мама не готовит обед", "мама не готовит обед."],
    hint: "En ruso la negación va justo DESPUÉS del sujeto y ANTES del verbo: «… не …»",
    explanation: "Negación: «не» se coloca antes del verbo. «готовит» → «не готовит».",
  },
  {
    id: "wr4",
    lesson: 4,
    transform: "antonym",
    promptEs: "Usa el antónimo: «Вчера было тепло.»",
    sourceRu: "Вчера было тепло.",
    sourceEs: "Ayer hizo calor.",
    targetRu: "Вчера было холодно.",
    accepted: ["вчера было холодно", "вчера было холодно."],
    hint: "El contrario de «тепло» (calor) empieza por «х»…",
    explanation: "«тепло» (calor) ↔ «холодно» (frío). Par clásico de antónimos climáticos.",
  },
  {
    id: "wr5",
    lesson: 5,
    transform: "person-1-to-2",
    promptEs: "Cambia a SEGUNDA persona (tú): «Я люблю чай.»",
    sourceRu: "Я люблю чай.",
    sourceEs: "Me gusta el té.",
    targetRu: "Ты любишь чай.",
    accepted: ["ты любишь чай", "ты любишь чай."],
    hint: "«Я» → «Ты»; «люблю» → «люби…шь»",
    explanation: "1ª → 2ª persona: «Я люблю» → «Ты любишь». Atención a la terminación -шь de la 2ª persona.",
  },
  {
    id: "wr6",
    lesson: 4,
    transform: "plural",
    promptEs: "Pasa a PLURAL: «Студент читает.»",
    sourceRu: "Студент читает.",
    sourceEs: "El estudiante lee.",
    targetRu: "Студенты читают.",
    accepted: ["студенты читают", "студенты читают."],
    hint: "Sustantivo + -ы, verbo en plural: «читае…т» → «чита…ют»",
    explanation: "Plural: «студент» → «студенты», «читает» → «читают». Sujeto y verbo concuerdan en número.",
  },
  {
    id: "wr7",
    lesson: 9,
    transform: "negate",
    promptEs: "Niega la frase: «Он говорит по-русски.»",
    sourceRu: "Он говорит по-русски.",
    sourceEs: "Él habla ruso.",
    targetRu: "Он не говорит по-русски.",
    accepted: ["он не говорит по-русски", "он не говорит по русски"],
    hint: "«не» antes del verbo «говорит».",
    explanation: "«Он говорит» → «Он не говорит». La negación niega la acción del verbo.",
  },
  {
    id: "wr8",
    lesson: 3,
    transform: "person-3-to-1",
    promptEs: "Cambia a PRIMERA persona (yo): «Он читает журнал.»",
    sourceRu: "Он читает журнал.",
    sourceEs: "Él lee una revista.",
    targetRu: "Я читаю журнал.",
    accepted: ["я читаю журнал", "я читаю журнал."],
    hint: "«Он» → «Я»; «читает» → «чита…ю»",
    explanation: "3ª → 1ª persona: «Он читает» → «Я читаю».",
  },
  {
    id: "wr9",
    lesson: 8,
    transform: "antonym",
    promptEs: "Usa el antónimo del verbo: «Я помню этот день.»",
    sourceRu: "Я помню этот день.",
    sourceEs: "Recuerdo este día.",
    targetRu: "Я не помню этот день.",
    accepted: ["я не помню этот день", "я не помню этот день.", "я забыл этот день", "я забыл этот день."],
    hint: "El antónimo de «помнить» (recordar) es «забыть» (olvidar); también se acepta la negación «не помню».",
    explanation: "«помнить» (recordar) ↔ «забыть» (olvidar). A nivel elemental, «не помню» (no recuerdo) expresa el mismo sentido opuesto.",
  },
  {
    id: "wr10",
    lesson: 11,
    transform: "person-1-to-3",
    promptEs: "Cambia a TERCERA persona (él), pasado: «Я прочитал книгу.»",
    sourceRu: "Я прочитал книгу.",
    sourceEs: "Terminé de leer el libro.",
    targetRu: "Он прочитал книгу.",
    accepted: ["он прочитал книгу", "он прочитал книгу."],
    hint: "«Я» → «Он»; el verbo en pasado masculino no cambia de forma.",
    explanation: "En pasado, la 1ª y 3ª persona masculina del singular comparten la misma forma: «прочитал». Solo cambia el pronombre.",
  },
];

// ---------- 5. DESCRIBIR (Опишите) — construcción progresiva ----------
// Una escena (emoji) → elige la palabra general → añade fragmentos paso a paso
// hasta construir una oración completa que describa la imagen.
export interface DescribeStep {
  promptEs: string;     // qué añadir
  options: string[];    // fragmentos en ruso
  answer: number;       // fragmento correcto
  explanation: string;
}

export interface DescribeTask {
  id: string;
  lesson: number;
  book?: number;
  sceneEmoji: string;       // composición visual
  sceneLabelRu: string;     // palabra general (fase 1)
  sceneLabelEs: string;
  steps: DescribeStep[];    // construcción progresiva
  finalSentenceRu: string;
  finalSentenceEs: string;
}

export const DESCRIBE_TASKS: DescribeTask[] = [
  {
    id: "ds1",
    lesson: 4,
    sceneEmoji: "🏫📚👨‍🎓",
    sceneLabelRu: "университет",
    sceneLabelEs: "universidad",
    steps: [
      {
        promptEs: "Paso 1 — ¿Qué lugar ves en la imagen?",
        options: ["университет", "магазин", "парк", "аптека"],
        answer: 0,
        explanation: "Los libros y el estudiante indican un lugar de estudio: «университет».",
      },
      {
        promptEs: "Paso 2 — ¿Qué hace allí la persona? Añade la acción.",
        options: ["учится", "продаёт", "гуляет", "спит"],
        answer: 0,
        explanation: "«учиться» = estudiar. En la universidad se «учится».",
      },
      {
        promptEs: "Paso 3 — ¿Qué estudia? Añade el objeto.",
        options: ["русский язык", "хлеб", "зонт", "яблоки"],
        answer: 0,
        explanation: "Estudia ruso: «русский язык». Ya tenemos la oración completa.",
      },
    ],
    finalSentenceRu: "В университете студент учится и изучает русский язык.",
    finalSentenceEs: "En la universidad, el estudiante estudia y aprende ruso.",
  },
  {
    id: "ds2",
    lesson: 3,
    sceneEmoji: "👨‍👩‍👧‍👦🏡",
    sceneLabelRu: "семья",
    sceneLabelEs: "familia",
    steps: [
      {
        promptEs: "Paso 1 — ¿Qué ves? Elige la palabra general.",
        options: ["семья", "магазин", "урок", "город"],
        answer: 0,
        explanation: "Varios miembros juntos ante una casa: «семья».",
      },
      {
        promptEs: "Paso 2 — ¿Dónde están? Añade el lugar.",
        options: ["дома", "в магазине", "в парке", "в школе"],
        answer: 0,
        explanation: "«дома» = en casa. La familia está en casa.",
      },
      {
        promptEs: "Paso 3 — ¿Qué hacen juntos? Añade la acción.",
        options: ["ужинают", "продают", "читают лекцию", "бегут"],
        answer: 0,
        explanation: "«ужинать» = cenar. La familia cena junta en casa.",
      },
    ],
    finalSentenceRu: "Семья ужинает дома.",
    finalSentenceEs: "La familia cena en casa.",
  },
  {
    id: "ds3",
    lesson: 7,
    sceneEmoji: "🛒🍎🍞",
    sceneLabelRu: "магазин",
    sceneLabelEs: "tienda",
    steps: [
      {
        promptEs: "Paso 1 — ¿Qué lugar es?",
        options: ["магазин", "библиотека", "парк", "столовая"],
        answer: 0,
        explanation: "El carrito y la fruta indican una tienda: «магазин».",
      },
      {
        promptEs: "Paso 2 — ¿Qué hace la persona allí?",
        options: ["покупает", "читает", "гуляет", "учится"],
        answer: 0,
        explanation: "«покупать» = comprar. En la tienda se compra.",
      },
      {
        promptEs: "Paso 3 — ¿Qué compra? Añade los objetos.",
        options: ["хлеб и фрукты", "книги", "уроки", "билеты"],
        answer: 0,
        explanation: "Comprar pan y fruta: «хлеб и фрукты».",
      },
    ],
    finalSentenceRu: "В магазине покупатель покупает хлеб и фрукты.",
    finalSentenceEs: "En la tienda, el comprador compra pan y fruta.",
  },
  {
    id: "ds4",
    lesson: 4,
    sceneEmoji: "🌳🚶🌅",
    sceneLabelRu: "парк",
    sceneLabelEs: "parque",
    steps: [
      {
        promptEs: "Paso 1 — ¿Qué lugar es?",
        options: ["парк", "аптека", "магазин", "университет"],
        answer: 0,
        explanation: "Árboles y alguien paseando: «парк».",
      },
      {
        promptEs: "Paso 2 — ¿Qué hacen las personas?",
        options: ["гуляют", "продают", "учатся", "готовят"],
        answer: 0,
        explanation: "«гулять» = pasear. En el parque se pasea.",
      },
      {
        promptEs: "Paso 3 — ¿Cuándo? Añade el tiempo.",
        options: ["утром", "в магазине", "книгу", "холодно"],
        answer: 0,
        explanation: "El amanecer sugiere la mañana: «утром» = por la mañana.",
      },
    ],
    finalSentenceRu: "Утром люди гуляют в парке.",
    finalSentenceEs: "Por la mañana, la gente pasea en el parque.",
  },
  {
    id: "ds5",
    lesson: 8,
    sceneEmoji: "🍽️🍲👩‍🍳",
    sceneLabelRu: "столовая",
    sceneLabelEs: "comedor",
    steps: [
      {
        promptEs: "Paso 1 — ¿Qué lugar es?",
        options: ["столовая", "библиотека", "парк", "аптека"],
        answer: 0,
        explanation: "Plato, comida y cocinero: «столовая» (comedor).",
      },
      {
        promptEs: "Paso 2 — ¿Qué hace la gente allí?",
        options: ["обедает", "читает", "гуляет", "покупает"],
        answer: 0,
        explanation: "«обедать» = almorzar/comer. En el comedor se come.",
      },
      {
        promptEs: "Paso 3 — ¿Qué come? Añade el objeto.",
        options: ["суп и салат", "книгу", "зонт", "урок"],
        answer: 0,
        explanation: "Una comida típica: «суп и салат» (sopa y ensalada).",
      },
    ],
    finalSentenceRu: "В столовой студент обедает: ест суп и салат.",
    finalSentenceEs: "En el comedor, el estudiante almuerza: come sopa y ensalada.",
  },
  {
    id: "ds6",
    lesson: 4,
    sceneEmoji: "🚌🎫🏙️",
    sceneLabelRu: "автобус",
    sceneLabelEs: "autobús",
    steps: [
      {
        promptEs: "Paso 1 — ¿Qué medio de transporte es?",
        options: ["автобус", "магазин", "парк", "книга"],
        answer: 0,
        explanation: "Vehículo con billete y ciudad: «автобус».",
      },
      {
        promptEs: "Paso 2 — ¿Qué hace la persona?",
        options: ["едет", "читает", "продаёт", "спит"],
        answer: 0,
        explanation: "«ехать» = ir (en vehículo). «едет» = va (en el autobús).",
      },
      {
        promptEs: "Paso 3 — ¿A dónde? Añade el destino.",
        options: ["в центр", "книгу", "суп", "урок"],
        answer: 0,
        explanation: "Hacia el centro de la ciudad: «в центр» (acusativo de dirección).",
      },
    ],
    finalSentenceRu: "Автобус едет в центр города.",
    finalSentenceEs: "El autobús va al centro de la ciudad.",
  },
];

// ---------- 6. COMPLETAR DIÁLOGOS (Договорите) ----------
export type DialogueKind =
  | "complete"          // completa el hueco con la opción correcta
  | "correct-incorrect" // ¿la oración es gramaticalmente correcta?
  | "translation-tf";   // ¿la traducción propuesta es fiel?

export interface DialogueTask {
  id: string;
  lesson: number;
  book?: number;
  kind: DialogueKind;
  contextEs: string;    // contexto (qué se entrena)
  promptRu: string;     // la línea con hueco (___) o la oración a juzgar
  promptEs?: string;    // traducción propuesta (para translation-tf) o pista
  options: string[];
  answer: number;
  explanation: string;
  optionsEs?: string[]; // glosa/traducción de cada opción (se revela al responder)
}

export const DIALOGUE_TASKS: DialogueTask[] = [
  {
    id: "dg1",
    lesson: 5,
    kind: "complete",
    contextEs: "Presentaciones — ¿cómo responder a «Как тебя зовут?»",
    promptRu: "— Как тебя зовут? — ___ Анна.",
    options: ["Меня зовут", "Тебя зовут", "Его зовут", "Зовут тебя"],
    answer: 0,
    explanation: "La pregunta va en 2ª persona («тебя»); la respuesta debe usar 1ª persona: «Меня зовут…».",
  },
  {
    id: "dg2",
    lesson: 7,
    kind: "complete",
    contextEs: "Caso — precio en рубли: el numeral exige genitivo plural",
    promptRu: "— Сколько стоит? — ___ рублей.",
    options: ["Сто", "Стом", "Рублей сто", "Сто рубль"],
    answer: 0,
    explanation: "«сто» (cien, nominativo) + «рублей» (genitivo plural tras numeral). «Стом» sería instrumental: incorrecto aquí.",
  },
  {
    id: "dg3",
    lesson: 3,
    kind: "correct-incorrect",
    contextEs: "Concordancia de género: nombre femenino + sustantivo masculino",
    promptRu: "Меня зовут Анна, я студент.",
    promptEs: "(Anna dice: «Me llamo Anna, soy estudiante».)",
    options: ["Incorrecto", "Correcto"],
    answer: 0,
    explanation: "«Анна» es femenino: debe decir «я студенткА», no «студент». Error de concordancia de género.",
  },
  {
    id: "dg4",
    lesson: 8,
    kind: "correct-incorrect",
    contextEs: "Concordancia sujeto-verbo en número",
    promptRu: "Студенты читает книгу.",
    promptEs: "(«Los estudiantes lee un libro.»)",
    options: ["Incorrecto", "Correcto"],
    answer: 0,
    explanation: "«Студенты» (plural) exige «читаЮТ» (plural), no «читает» (singular). Falta de concordancia número.",
  },
  {
    id: "dg5",
    lesson: 9,
    kind: "translation-tf",
    contextEs: "Construcción impersonal de sensación: «мне + adv»",
    promptRu: "Мне холодно.",
    promptEs: "Propuesta de traducción: «Tengo frío.»",
    options: ["Verdadero", "Falso"],
    answer: 0,
    explanation: "«мне холодно» = «tengo frío» (literal: «a mí [me es] frío»). Construcción correcta y muy frecuente.",
  },
  {
    id: "dg6",
    lesson: 4,
    kind: "translation-tf",
    contextEs: "Preposición de lugar: «жить в + preposicional»",
    promptRu: "Я живу в Москве.",
    promptEs: "Propuesta: «Vivo a Moscú.»",
    options: ["Falso", "Verdadero"],
    answer: 0,
    explanation: "La traducción correcta es «Vivo EN Moscú», no «a Moscú». La preposición española es «en» para residencia.",
  },
  {
    id: "dg7",
    lesson: 11,
    kind: "complete",
    contextEs: "Perfectivo vs imperfectivo: «ты прочитал?» pregunta por resultado",
    promptRu: "— Ты прочитал книгу? — Да, ___.",
    options: ["прочитал", "читал", "прочитаю", "читаю"],
    answer: 0,
    explanation: "La pregunta usa el perfectivo «прочитал» (¿terminaste?). La respuesta coherente repite «прочитал». «читал» implicaría «leía» (sin confirmar que acabaste).",
  },
  {
    id: "dg8",
    lesson: 4,
    kind: "complete",
    contextEs: "Caso preposicional tras «где»: «в + preposicional»",
    promptRu: "— Где ты живёшь? — ___ Москве.",
    options: ["В", "На", "Москвой", " Москве"],
    answer: 0,
    explanation: "«Где?» (¿dónde?) rige preposicional: «В Москве» (en Moscú). «На Москве» sería incorrecto para una ciudad.",
  },
  {
    id: "dg9",
    lesson: 8,
    kind: "correct-incorrect",
    contextEs: "Verbo «иметь» vs construcción «у меня есть»",
    promptRu: "Я имею время.",
    promptEs: "(El hablante quiere decir «Tengo tiempo».)",
    options: ["Incorrecto", "Correcto"],
    answer: 0,
    explanation: "Para «tener» posesión, el ruso usa «У меня есть…», no «Я имею…» (que suena literal/extraño). Lo correcto: «У меня есть время».",
  },
  {
    id: "dg10",
    lesson: 9,
    kind: "translation-tf",
    contextEs: "«покупать» vs «продавать» (comprar vs vender)",
    promptRu: "Я купил билет в театр.",
    promptEs: "Propuesta: «Vendí la entrada del teatro.»",
    options: ["Falso", "Verdadero"],
    answer: 0,
    explanation: "«купил» = compré, no vendí (que sería «продал»). La traducción propuesta invierte el sentido.",
  },
  {
    id: "dg11",
    lesson: 11,
    kind: "translation-tf",
    contextEs: "Expresión de hora: «половина пятого» = 4:30",
    promptRu: "Сейчас половина пятого.",
    promptEs: "Propuesta: «Son las cinco y media.»",
    options: ["Falso", "Verdadero"],
    answer: 0,
    explanation: "«половина пятого» = «la mitad de la quinta» = 4:30, no 5:30. La propuesta «cinco y media» es FALSA. (Trampa clásica del Урок 11.)",
  },
  {
    id: "dg12",
    lesson: 5,
    kind: "complete",
    contextEs: "Cortesía: «Очень приятно» al presentarse",
    promptRu: "— Очень приятно! — ___.",
    options: ["И мне", "А вы", "Как вас", "Меня зовут"],
    answer: 0,
    explanation: "La respuesta natural a «Очень приятно» (encantado) es «И мне» (igualmente / y a mí también).",
  },
];

// ---------- 7. SEÑALAR IMÁGENES (Покажите) ----------
// Oye/lee una palabra y elige la escena que la representa.
export interface PictureOption {
  emoji: string;
  wordRu: string;   // lo que esa escena representa (para feedback)
}

export interface PictureTask {
  id: string;
  lesson: number;
  book?: number;
  targetRu: string;     // palabra a identificar
  targetEs: string;
  correct: PictureOption;
  distractors: PictureOption[]; // exactamente 3
  audioText: string;    // para TTS
}

export const PICTURE_TASKS: PictureTask[] = [
  {
    id: "pc1",
    lesson: 4,
    targetRu: "университет",
    targetEs: "universidad",
    correct: { emoji: "🏫📚👨‍🎓", wordRu: "университет" },
    distractors: [
      { emoji: "🛒🍎", wordRu: "магазин" },
      { emoji: "🌳🚶", wordRu: "парк" },
      { emoji: "🏠", wordRu: "дом" },
    ],
    audioText: "университет",
  },
  {
    id: "pc2",
    lesson: 3,
    targetRu: "семья",
    targetEs: "familia",
    correct: { emoji: "👨‍👩‍👧‍👦🏡", wordRu: "семья" },
    distractors: [
      { emoji: "🏫📚", wordRu: "университет" },
      { emoji: "🛒", wordRu: "магазин" },
      { emoji: "🚌", wordRu: "автобус" },
    ],
    audioText: "семья",
  },
  {
    id: "pc3",
    lesson: 7,
    targetRu: "магазин",
    targetEs: "tienda",
    correct: { emoji: "🛒🍎🍞", wordRu: "магазин" },
    distractors: [
      { emoji: "🏫", wordRu: "университет" },
      { emoji: "🌳", wordRu: "парк" },
      { emoji: "📚", wordRu: "библиотека" },
    ],
    audioText: "магазин",
  },
  {
    id: "pc4",
    lesson: 4,
    targetRu: "парк",
    targetEs: "parque",
    correct: { emoji: "🌳🚶🌅", wordRu: "парк" },
    distractors: [
      { emoji: "🏠", wordRu: "дом" },
      { emoji: "🚌", wordRu: "автобус" },
      { emoji: "🍽️", wordRu: "столовая" },
    ],
    audioText: "парк",
  },
  {
    id: "pc5",
    lesson: 4,
    targetRu: "автобус",
    targetEs: "autobús",
    correct: { emoji: "🚌🎫🏙️", wordRu: "автобус" },
    distractors: [
      { emoji: "🏫", wordRu: "университет" },
      { emoji: "🌳", wordRu: "парк" },
      { emoji: "🏠", wordRu: "дом" },
    ],
    audioText: "автобус",
  },
  {
    id: "pc6",
    lesson: 4,
    targetRu: "дом",
    targetEs: "casa",
    correct: { emoji: "🏠🌳", wordRu: "дом" },
    distractors: [
      { emoji: "🛒", wordRu: "магазин" },
      { emoji: "📚", wordRu: "библиотека" },
      { emoji: "🚌", wordRu: "автобус" },
    ],
    audioText: "дом",
  },
  {
    id: "pc7",
    lesson: 8,
    targetRu: "библиотека",
    targetEs: "biblioteca",
    correct: { emoji: "📚📖🏛️", wordRu: "библиотека" },
    distractors: [
      { emoji: "🏫", wordRu: "университет" },
      { emoji: "🌳", wordRu: "парк" },
      { emoji: "🚌", wordRu: "автобус" },
    ],
    audioText: "библиотека",
  },
  {
    id: "pc8",
    lesson: 8,
    targetRu: "столовая",
    targetEs: "comedor",
    correct: { emoji: "🍽️🍲👩‍🍳", wordRu: "столовая" },
    distractors: [
      { emoji: "🏠", wordRu: "дом" },
      { emoji: "🛒", wordRu: "магазин" },
      { emoji: "🚌", wordRu: "автобус" },
    ],
    audioText: "столовая",
  },
  {
    id: "pc9",
    lesson: 4,
    targetRu: "аптека",
    targetEs: "farmacia",
    correct: { emoji: "💊✚🏥", wordRu: "аптека" },
    distractors: [
      { emoji: "🏫", wordRu: "университет" },
      { emoji: "🌳", wordRu: "парк" },
      { emoji: "🏠", wordRu: "дом" },
    ],
    audioText: "аптека",
  },
  {
    id: "pc10",
    lesson: 7,
    targetRu: "рынок",
    targetEs: "mercado",
    correct: { emoji: "🍅🥕🧺", wordRu: "рынок" },
    distractors: [
      { emoji: "📚", wordRu: "библиотека" },
      { emoji: "🚌", wordRu: "автобус" },
      { emoji: "🏠", wordRu: "дом" },
    ],
    audioText: "рынок",
  },
];
