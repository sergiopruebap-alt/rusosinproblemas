// ============================================================
//  ТРКИ ТЭУ/А1 · СУБТЕСТ «ГОВОРЕНИЕ» — ВАРИАНТ 2 ( oficial )
//  Fuente: «Тесты по русскому языку: А1. Открытые экзаменационные
//  материалы СПбГУ» (Златоуст, 2023), págs. 73–76.
//  3 заданий · 20 minutos · producción oral.
//  Las consignas son transcripción del PDF. Las respuestas modelo
//  y las listas de control son orientativas (el PDF no publica
//  transcripciones de respuesta ni solucionario).
// ============================================================

import type { TrkiQuestion } from "@/lib/trki-exams";

export const A1_SPEAKING_V2_POOL: TrkiQuestion[] = [
  {
    id: "a1-s-v2-001",
    part: 1,
    taskType: "speaking",
    context: "Задание 1 (позиции 1–5). Примите участие в диалогах. Слушайте вопросы преподавателя и отвечайте.\n\nОтветы «да», «нет», «не знаю» не являются полными. Вопросы: В каких странах вы были? · Какие иностранные языки вы знаете? · Вам нравится читать? Что вы обычно читаете? · Что вы делали вчера вечером? · Какая сегодня погода?",
    contextEs:
      "Tarea 1 (posiciones 1–5). Participa en los diálogos: escucha las preguntas y responde de forma completa. Preguntas: ¿en qué países has estado? · ¿qué idiomas extranjeros conoces? · ¿te gusta leer? ¿qué lees normalmente? · ¿qué hiciste ayer por la tarde? · ¿qué tiempo hace hoy?",
    contextEn:
      "Task 1 (positions 1–5). Take part in the dialogues: listen and give full answers. Questions: which countries have you visited? · which foreign languages do you know? · do you like reading? what do you usually read? · what did you do yesterday evening? · what is the weather like today?",
    options: [],
    answer:
      "Я был в Испании и во Франции. Я знаю английский и русский языки. Да, я люблю читать, обычно читаю книги и журналы. Вчера вечером я смотрел телевизор и читал. Сегодня хорошая погода, солнце и тепло.",
    explanation:
      "Respuestas completas, con el verbo y la información pedida, no solo «да/нет». Países: «я был в + preposicional». Idiomas: «я знаю + acusativo». Ayer: pretérito «смотрел/читал». clima: «хорошая погода», «солнце», «тепло».",
    explanationEn:
      "Full answers with the verb and the requested information, not just yes/no. Countries: «я был в + prepositional». Languages: «я знаю + accusative». Yesterday: past «смотрел/читал». Weather: «хорошая погода», «солнце», «тепло».",
    checklist: [
      { es: "5 respuestas completas (no «да/нет»)", en: "5 full answers (not yes/no)" },
      { es: "Países con «в + preposicional»", en: "Countries with «в + prepositional»" },
      { es: "Idiomas y lectura", en: "Languages and reading" },
      { es: "Pretérito para ayer", en: "Past tense for yesterday" },
    ],
  },
  {
    id: "a1-s-v2-002",
    part: 2,
    taskType: "speaking",
    context: "Задание 2 (позиции 6–10). Познакомьтесь с описанием ситуации. Начните диалог.\n\nСитуации: вы опоздали на занятие — объясните преподавателю, почему; вы пришли в кинотеатр — купите билет на новый фильм; вы хотите поехать в Россию — спросите у русского друга, что нужно взять; вы пришли в кафе — скажите, что вам нужно; у вас сегодня день рождения — пригласите друзей в гости.",
    contextEs:
      "Tarea 2 (posiciones 6–10). Lee cada situación y empieza el diálogo: llegaste tarde a clase y se lo explicas al profesor; vas al cine y compras una entrada para la película nueva; quieres ir a Rusia y preguntas a un amigo ruso qué llevar; estás en un café y pides lo que quieres; hoy es tu cumpleaños e invitas a tus amigos.",
    contextEn:
      "Task 2 (positions 6–10). Read each situation and start the dialogue: you are late for class and explain why; you are at the cinema and buy a ticket for the new film; you want to go to Russia and ask a Russian friend what to bring; you are in a café and say what you need; it is your birthday and you invite your friends.",
    options: [],
    answer:
      "Извините, я опоздал, потому что автобус был очень полный. Дайте, пожалуйста, билет на новый фильм. Что нужно взять в Россию? Я хочу кофе с молоком, пожалуйста. Приглашаю вас в гости на мой день рождения!",
    explanation:
      "Fórmulas de situación: «извините» (disculpe), «потому что» (porque), «дайте, пожалуйста» (déme, por favor), «что нужно взять?» (qué hay que llevar), «я хочу…» (quiero…), «приглашаю вас в гости» (les invito a casa). Nota: las frases son modelos, se aceptan variantes correctas.",
    explanationEn:
      "Situation formulas: «извините» (sorry), «потому что» (because), «дайте, пожалуйста» (please give me), «что нужно взять?» (what should I bring?), «я хочу…» (I want…), «приглашаю вас в гости» (I invite you over). These models are orientative; other correct variants are valid.",
    checklist: [
      { es: "5 situaciones respondidas", en: "5 situations answered" },
      { es: "Disculpa y causa (потому что)", en: "Apology and reason (потому что)" },
      { es: "Petición cortés (пожалуйста)", en: "Polite request (пожалуйста)" },
      { es: "Invitación", en: "Invitation" },
    ],
  },
  {
    id: "a1-s-v2-003",
    part: 3,
    taskType: "speaking",
    context: "Задание 3. Подготовьте сообщение на тему «Мой родной город». Используйте вопросы: Как называется ваш родной город?\n\nГде находится ваш родной город, на севере или на юге? Большой он или маленький? Когда вы советуете посещать ваш город и почему?\n\nЧто можно посмотреть в вашем городе? Жили или живут там известные люди? Какое ваше любимое место в городе?\n\nВремя подготовки — 8 минут, ответ — 2 минуты. Сообщение: 10–12 предложений.",
    contextEs:
      "Tarea 3. Prepara un monólogo sobre «Mi ciudad natal» (10–12 frases; 8 min de preparación, 2 min de respuesta). Incluye: nombre, situación geográfica, tamaño, mejor época para visitarla y por qué, qué ver, personas famosas y tu lugar favorito.",
    contextEn:
      "Task 3. Prepare a monologue about «My home town» (10–12 sentences; 8 min preparation, 2 min answer). Cover: name, location, size, best time to visit and why, sights, famous people and your favourite place.",
    options: [],
    answer: "Мой родной город — Мадрид. Он находится в центре Испании. Мадрид большой и красивый город.\n\nЛучше всего приезжать весной, потому что погода тёплая и много солнца. В городе можно посмотреть музеи, парки и старые улицы. Здесь жили известные художники.\n\nМоё любимое место — парк Retiro. Я люблю гулять там с друзьями.",
    explanation:
      "Monólogo oficial de la Variante 2: 10–12 frases. Estructura: «мой родной город — …», «он находится в + preposicional», adjetivos, «лучше приезжать …, потому что …», «можно посмотреть + acusativo», «здесь жили …», «моё любимое место — …». La respuesta modelo es orientativa; se corrige con la lista, no por coincidencia literal.",
    explanationEn:
      "Official Variant 2 monologue: 10–12 sentences. Structure: «мой родной город — …», «он находится в + prepositional», adjectives, «лучше приезжать …, потому что …», «можно посмотреть + accusative», «здесь жили …», «моё любимое место — …». The model is orientative and is checked with the list, not by literal matching.",
    checklist: [
      { es: "10–12 frases y orden claro", en: "10–12 sentences and clear order" },
      { es: "Nombre y situación del lugar", en: "Name and location" },
      { es: "Tamaño y mejor época + razón", en: "Size and best season + reason" },
      { es: "Qué ver, personas famosas y lugar favorito", en: "Sights, famous people and favourite place" },
    ],
  },
];
