// ============================================================
//  ТРКИ ТЭУ/А1 · СУБТЕСТ «ПИСЬМО» (Expresión escrita)
//  Banco de práctica: 2 части · 10 заданий · producción libre (no А/Б/В).
//  Variante oficial А1: 1 задание · 30 минут.
//  Banco original de autor — nivel A1.
//
//  Cada tarea lleva `taskType: "writing"`, `context` = consigna (ru),
//  `answer` = respuesta modelo (образец) que se revela para que el
//  usuario compare, y `checklist` = criterios de autoevaluación.
//  Sin LLM de corrección: el usuario se autoevalúa contra el modelo.
// ============================================================

import type { TrkiQuestion } from "@/lib/trki-exams";

export const A1_WRITING_POOL: TrkiQuestion[] = [
  // ============== ЧАСТЬ 1 — АНКЕТА (5 заданий) ==============
  {
    id: "a1-w-001",
    part: 1,
    taskType: "writing",
    context: "Напишите ваше имя и фамилию.",
    contextEs: "Escribe tu nombre y apellido.",
    contextEn: "Write your first and last name.",
    options: [],
    answer: "Меня зовут Анна Иванова.",
    explanation:
      "Конструкция «Меня зовут + имя + фамилия» (me llamo ...). También «Моё имя — ...». La mayúscula inicial; sin punto final en formularios, con punto en textos.",
    explanationEn:
      "Construction «Меня зовут + first + last name». Also «Моё имя — ...». Capital initial; no final period in forms, with a period in texts.",
    checklist: [
      { es: "Nombre (имя)", en: "First name" },
      { es: "Apellido (фамилия)", en: "Last name" },
    ],
  },
  {
    id: "a1-w-002",
    part: 1,
    taskType: "writing",
    context: "Сколько вам лет? Напишите ответ.",
    contextEs: "¿Cuántos años tienes? Escribe la respuesta.",
    contextEn: "How old are you? Write the answer.",
    options: [],
    answer: "Мне двадцать один год.",
    explanation:
      "«Мне + número + год/года/лет». Con 1 (≠11) → год (nominativo); con 2–4 → года; con 5+ → лет. Aquí 21 → двадцать один год.",
    explanationEn:
      "«Мне + number + год/года/лет». With 1 (≠11) → год; with 2–4 → года; with 5+ → лет. Here 21 → двадцать один год.",
    checklist: [
      { es: "Número (число)", en: "Number" },
      { es: "год / года / лет correcto", en: "год/года/лет agreement" },
    ],
  },
  {
    id: "a1-w-003",
    part: 1,
    taskType: "writing",
    context: "Кем вы работаете или где вы учитесь? Напишите.",
    contextEs: "¿A qué te dedicas o dónde estudias? Escribe.",
    contextEn: "What do you do for a living or where do you study? Write.",
    options: [],
    answer: "Я студент. Я учусь в университете.",
    explanation:
      "Para estudios: «Я студент / студентка» + «Я учусь в университете / в школе». Para trabajo: «Я работаю + instrumentaal» (напр. Я работаю врачом).",
    explanationEn:
      "For studies: «Я студент / студентка» + «Я учусь в университете / в школе». For work: «Я работаю + instrumental» (e.g. Я работаю врачом).",
    checklist: [
      { es: "Profesión o estudio", en: "Profession or study" },
      { es: "Lugar (donde trabaja/estudia)", en: "Place (where they work/study)" },
    ],
  },
  {
    id: "a1-w-004",
    part: 1,
    taskType: "writing",
    context: "Где вы живёте? Напишите город и страну.",
    contextEs: "¿Dónde vives? Escribe la ciudad y el país.",
    contextEn: "Where do you live? Write the city and country.",
    options: [],
    answer: "Я живу в Мадриде, в Испании.",
    explanation:
      "«жить в + preposicional» (¿dónde?): в Мадриде (en Madrid), в Испании (en España). El topónimo se declina al caso preposicional.",
    explanationEn:
      "«жить в + prepositional» (where?): в Мадриде (in Madrid), в Испании (in Spain). The place name declines to the prepositional case.",
    checklist: [
      { es: "Ciudad (город)", en: "City" },
      { es: "País (страна)", en: "Country" },
      { es: "Caso preposicional correcto", en: "Correct prepositional case" },
    ],
  },
  {
    id: "a1-w-005",
    part: 1,
    taskType: "writing",
    context: "Какой язык вы изучаете и почему? Напишите 1–2 предложения.",
    contextEs: "¿Qué idioma estudias y por qué? Escribe 1–2 frases.",
    contextEn: "Which language do you study and why? Write 1–2 sentences.",
    options: [],
    answer: "Я изучаю русский язык, потому что я хочу работать в России.",
    explanation:
      "«изучать + acusativo» (изучаю русский язык). La causa con «потому что» + frase. «работать в + preposicional» (в России).",
    explanationEn:
      "«изучать + accusative» (изучаю русский язык). Cause with «потому что» + clause. «работать в + prepositional» (в России).",
    checklist: [
      { es: "Idioma (язык)", en: "Language" },
      { es: "Razón (потому что…)", en: "Reason (потому что…)" },
    ],
  },

  // ============== ЧАСТЬ 2 — ТЕКСТ (5 заданий) ==============
  // Texto corto (5–7 frases, ~50 palabras).
  {
    id: "a1-w-006",
    part: 2,
    taskType: "writing",
    context: "Напишите о себе (5–7 предложений): имя, возраст, профессия, что изучаете, что любите делать.",
    contextEs: "Escribe sobre ti (5–7 frases): nombre, edad, profesión, qué estudias, qué te gusta hacer.",
    contextEn: "Write about yourself (5–7 sentences): name, age, profession, what you study, what you like to do.",
    options: [],
    answer:
      "Меня зовут Анна. Мне двадцать лет. Я студентка. Я учусь в университете и изучаю русский язык. В свободное время я люблю читать и гулять в парке.",
    explanation:
      "Modelo de presentación: nombre (Меня зовут…), edad (Мне… лет), profesión (Я студентка), estudios (учусь… изучаю…), gustos (люблю + infinitivo).",
    explanationEn:
      "Presentation model: name (Меня зовут…), age (Мне… лет), profession (Я студентка), studies (учусь… изучаю…), hobbies (люблю + infinitive).",
    checklist: [
      { es: "Nombre", en: "Name" },
      { es: "Edad", en: "Age" },
      { es: "Profesión", en: "Profession" },
      { es: "Estudios", en: "Studies" },
      { es: "Gustos / aficiones", en: "Hobbies" },
    ],
  },
  {
    id: "a1-w-007",
    part: 2,
    taskType: "writing",
    context: "Напишите о вашей семье (5–7 предложений).",
    contextEs: "Escribe sobre tu familia (5–7 frases).",
    contextEn: "Write about your family (5–7 sentences).",
    options: [],
    answer:
      "У меня небольшая семья. Мой папа — врач, а мама — учительница. У меня есть брат. Он учится в школе. Мы живём вместе в Мадриде.",
    explanation:
      "«У меня есть + nominativo» (tengo…). Profesiones: «папа — врач» (nominativo). «Мы живём в + preposicional». Conjunción «а» para contrastar.",
    explanationEn:
      "«У меня есть + nominative» (I have…). Professions: «папа — врач» (nominative). «Мы живём в + prepositional». Conjunction «а» to contrast.",
    checklist: [
      { es: "Miembros de la familia", en: "Family members" },
      { es: "Profesiones / estudios", en: "Professions / studies" },
      { es: "Dónde viven", en: "Where they live" },
    ],
  },
  {
    id: "a1-w-008",
    part: 2,
    taskType: "writing",
    context: "Напишите о вашем типичном дне (5–7 предложений).",
    contextEs: "Escribe sobre tu día típico (5–7 frases).",
    contextEn: "Write about your typical day (5–7 sentences).",
    options: [],
    answer:
      "Каждое утро я встаю в семь часов. Я завтракаю и иду в университет. После занятий я обедаю в столовой. Вечером я делаю домашнее задание и читаю.",
    explanation:
      "Cronología con tiempos: «в семь часов», «утром», «после занятий», «вечером». Verbos НСВ en presente: встаю, завтракаю, иду, обедаю, делаю, читаю.",
    explanationEn:
      "Chronology with times: «в семь часов», «утром», «после занятий», «вечером». Imperfective verbs in present: встаю, завтракаю, иду, обедаю, делаю, читаю.",
    checklist: [
      { es: "Mañana (утро)", en: "Morning" },
      { es: "Estudios / trabajo", en: "Studies / work" },
      { es: "Tarde (вечер)", en: "Evening" },
      { es: "Verbos en presente", en: "Present-tense verbs" },
    ],
  },
  {
    id: "a1-w-009",
    part: 2,
    taskType: "writing",
    context: "Напишите о вашем городе (5–7 предложений).",
    contextEs: "Escribe sobre tu ciudad (5–7 frases).",
    contextEn: "Write about your city (5–7 sentences).",
    options: [],
    answer:
      "Я живу в Мадриде. Это большой и красивый город. Здесь есть много музеев, парков и кафе. Мне очень нравится мой город.",
    explanation:
      "Descripción: «Это + adjetivo» (Это большой…). «Здесь есть + nominativo» (hay…). Opinión: «Мне нравится + nominativo».",
    explanationEn:
      "Description: «Это + adjective» (Это большой…). «Здесь есть + nominative» (there is…). Opinion: «Мне нравится + nominative».",
    checklist: [
      { es: "Nombre del lugar", en: "Place name" },
      { es: "Qué hay (есть…)", en: "What there is" },
      { es: "Opinión (нравится…)", en: "Opinion" },
    ],
  },
  {
    id: "a1-w-010",
    part: 2,
    taskType: "writing",
    context: "Напишите о вашем друге / вашей подруге (5–7 предложений).",
    contextEs: "Escribe sobre tu amigo/a (5–7 frases).",
    contextEn: "Write about your friend (5–7 sentences).",
    options: [],
    answer:
      "Мой друг зовут Иван. Ему двадцать один год. Он студент. Он учит русский язык. Мы вместе гуляем и играем в футбол.",
    explanation:
      "Presentación: «Мой друг зовут…» (note: también «Моего друга зовут…»), edad (Ему…), estudios, actividades compartidas («вместе + verbo»).",
    explanationEn:
      "Introduction: «Мой друг зовут…» (also «Моего друга зовут…»), age (Ему…), studies, shared activities («вместе + verb»).",
    checklist: [
      { es: "Nombre", en: "Name" },
      { es: "Edad", en: "Age" },
      { es: "Profesión / estudios", en: "Profession / studies" },
      { es: "Actividades compartidas", en: "Shared activities" },
    ],
  },
  // ---------- TAREA OFICIAL DE LA VARIANTE 2 (СПбГУ, 2023, pág. 70) ----------
  {
    id: "a1-w-011",
    part: 2,
    taskType: "writing",
    context: "Напишите письмо. Недавно вы купили новую квартиру. Напишите письмо вашему другу, который живёт в другой стране.\n\nРасскажите о вашей новой квартире. Напишите: где вы жили раньше; в каком районе вы купили квартиру; сколько комнат в квартире; какую мебель вы хотите купить; далеко ваш новый дом от работы/университета или нет; что есть рядом с домом; какие у вас соседи; какой у вас теперь адрес. Напишите 2–3 вопроса другу о его квартире/доме.\n\nВ вашем письме должно быть не менее 12 предложений.",
    contextEs:
      "Escribe una carta: has comprado una nueva vivienda. Cuenta a tu amigo que vive en otro país dónde vivías antes, en qué barrio está tu nueva casa, cuántas habitaciones tiene, qué muebles quieres comprar, si está lejos del trabajo/universidad, qué hay cerca, cómo son tus vecinos y cuál es tu nueva dirección. Hazle 2–3 preguntas sobre su casa. Mínimo 12 frases.",
    contextEn: "Write a letter: you have just bought a new flat. Tell your friend abroad where you lived before, which district your new flat is in, how many rooms it has, which furniture you want to buy, whether it's far from work/university, what's nearby, what your neighbours are like and your new address. Ask 2–3 questions about his/her home.\n\nAt least 12 sentences.",
    options: [],
    answer: "Дорогой Антон! Недавно я купил новую квартиру. Раньше я жил в маленькой комнате в общежитии.\n\nСейчас я живу в новом районе, недалеко от парка. В квартире две комнаты: большая и маленькая. В большой комнате уже есть стол и шкаф.\n\nЯ хочу купить удобный диван и книжную полку. Мой дом недалеко от университета, идти десять минут. Рядом с домом есть магазин, аптека и кафе.\n\nМои соседи тихие и дружелюбные. Мой новый адрес: улица Мира, дом 15, квартира 42. Как живёшь ты?\n\nКакая у тебя квартира? Приезжай ко мне в гости! До свидания, Иван.",
    explanation: "Consigna oficial de la Variante 2. Cada punto pedido aparece en el modelo: «раньше жил…», «в новом районе», «две комнаты», «хочу купить диван», «недалеко от университета», «рядом … магазин/аптека/кафе», «соседи тихие», «адрес…». Hay tres preguntas y más de 12 frases.\n\nSaludo «Дорогой…!» y despedida «До свидания…».",
    explanationEn:
      "Official Variant 2 prompt. Every bullet is covered in the model: previous home, district, rooms, furniture to buy, distance to university, nearby places, neighbours, address. It includes three questions and over 12 sentences, with a greeting and a closing phrase.",
    checklist: [
      { es: "Dónde vivías antes (раньше…)", en: "Where you lived before" },
      { es: "Barrio de la nueva vivienda", en: "District of the new flat" },
      { es: "Número de habitaciones", en: "Number of rooms" },
      { es: "Muebles que quieres comprar", en: "Furniture you want to buy" },
      { es: "Distancia al trabajo / universidad", en: "Distance to work / university" },
      { es: "Qué hay cerca de casa", en: "What is near your home" },
      { es: "Cómo son los vecinos", en: "What your neighbours are like" },
      { es: "Nueva dirección", en: "New address" },
      { es: "2–3 preguntas al amigo", en: "2–3 questions to your friend" },
      { es: "Mínimo 12 frases", en: "At least 12 sentences" },
    ],
  },
];
