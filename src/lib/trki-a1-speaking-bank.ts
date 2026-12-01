// ============================================================
//  ТРКИ ТЭУ/А1 · СУБТЕСТ «ГОВОРЕНИЕ» (Expresión oral)
//  Banco de práctica: 2 части · 12 заданий · producción oral.
//  Variante oficial А1: 3 задания · 20 минут.
//  Banco original de autor — nivel A1.
//
//  Cada tarea lleva `taskType: "speaking"`, `context` = consigna
//  (ru) y `answer` = frase objetivo que el usuario debe DECIR.
//  El componente VoiceInput (Web Speech API, ru-RU) transcribe la
//  respuesta y la compara con `answer` → auto-evaluación real.
// ============================================================

import type { TrkiQuestion } from "@/lib/trki-exams";

export const A1_SPEAKING_POOL: TrkiQuestion[] = [
  // ============== ЧАСТЬ 1 — ЧТЕНИЕ ВСЛУХ (6 заданий) ==============
  // Lee en voz alta la frase indicada.
  {
    id: "a1-s-001",
    part: 1,
    taskType: "speaking",
    context: "Прочитайте вслух следующую фразу.",
    contextEs: "Lee en voz alta la siguiente frase.",
    contextEn: "Read the following phrase aloud.",
    options: [],
    answer: "Здравствуйте! Меня зовут Анна.",
    explanation:
      "Saludo formal: «Здравствуйте!» (hola, formal). Presentación: «Меня зовут + nombre» (me llamo). Entonación descendente en el nombre.",
    explanationEn:
      "Formal greeting: «Здравствуйте!» (hello, formal). Introduction: «Меня зовут + name». Falling intonation on the name.",
  },
  {
    id: "a1-s-002",
    part: 1,
    taskType: "speaking",
    context: "Прочитайте вслух следующую фразу.",
    contextEs: "Lee en voz alta la siguiente frase.",
    contextEn: "Read the following phrase aloud.",
    options: [],
    answer: "Я студент. Я учусь в университете.",
    explanation:
      "«Я студент» (soy estudiante, masc.; fem. «студентка»). «учусь в + preposicional» (estudio en…). Acento en «университете».",
    explanationEn:
      "«Я студент» (I'm a student, masc.; fem. «студентка»). «учусь в + prepositional» (I study at…). Stress on «университете».",
  },
  {
    id: "a1-s-003",
    part: 1,
    taskType: "speaking",
    context: "Прочитайте вслух следующую фразу.",
    contextEs: "Lee en voz alta la siguiente frase.",
    contextEn: "Read the following phrase aloud.",
    options: [],
    answer: "Сегодня хорошая погода, тепло и солнечно.",
    explanation:
      "«хорошая погода» (fem., concordancia). «тепло» y «солнечно» son adverbios impersonales (hace calor / hace sol).",
    explanationEn:
      "«хорошая погода» (fem., agreement). «тепло» and «солнечно» are impersonal adverbs (it's warm / it's sunny).",
  },
  {
    id: "a1-s-004",
    part: 1,
    taskType: "speaking",
    context: "Прочитайте вслух следующую фразу.",
    contextEs: "Lee en voz alta la siguiente frase.",
    contextEn: "Read the following phrase aloud.",
    options: [],
    answer: "Извините, где находится библиотека?",
    explanation:
      "«Извините» (perdone, formal). «где находится + nominativo» (¿dónde está…?). Entonación interrogativa ascendente al final.",
    explanationEn:
      "«Извините» (excuse me, formal). «где находится + nominative» (where is…?). Rising interrogative intonation at the end.",
  },
  {
    id: "a1-s-005",
    part: 1,
    taskType: "speaking",
    context: "Прочитайте вслух следующую фразу.",
    contextEs: "Lee en voz alta la siguiente frase.",
    contextEn: "Read the following phrase aloud.",
    options: [],
    answer: "Спасибо большое! До свидания.",
    explanation:
      "«Спасибо большое» (muchas gracias). «До свидания» (adiós, literal: hasta la cita). Despedida formal.",
    explanationEn:
      "«Спасибо большое» (thank you very much). «До свидания» (goodbye, literal: until the meeting). Formal farewell.",
  },
  {
    id: "a1-s-006",
    part: 1,
    taskType: "speaking",
    context: "Прочитайте вслух следующую фразу.",
    contextEs: "Lee en voz alta la siguiente frase.",
    contextEn: "Read the following phrase aloud.",
    options: [],
    answer: "Я изучаю русский язык уже один год.",
    explanation:
      "«изучаю + acusativo» (русский язык). «уже + duración + acusativo» (ya hace…): один год (un año). «уже» = ya.",
    explanationEn:
      "«изучаю + accusative» (русский язык). «уже + duration + accusative» (for…): один год (one year). «уже» = already.",
  },

  // ============== ЧАСТЬ 2 — ОТВЕТЬТЕ (6 заданий) ==============
  // Responde a la pregunta con la frase objetivo (modelo).
  {
    id: "a1-s-007",
    part: 2,
    taskType: "speaking",
    context: "Ответьте на вопрос: Как вас зовут?",
    contextEs: "Responde a la pregunta: ¿Cómo te llamas?",
    contextEn: "Answer the question: What's your name?",
    options: [],
    answer: "Меня зовут Иван.",
    explanation:
      "Respuesta modelo: «Меня зовут + nombre» (me llamo…). El verbo «зовут» no cambia; el sujeto lógico va en acusativo (Меня).",
    explanationEn:
      "Model answer: «Меня зовут + name». The verb «зовут» doesn't change; the logical subject is in the accusative (Меня).",
  },
  {
    id: "a1-s-008",
    part: 2,
    taskType: "speaking",
    context: "Ответьте на вопрос: Сколько вам лет?",
    contextEs: "Responde a la pregunta: ¿Cuántos años tienes?",
    contextEn: "Answer the question: How old are you?",
    options: [],
    answer: "Мне двадцать лет.",
    explanation:
      "«Мне + número + лет» con 5+ → лет (genitivo plural). «двадцать» = 20. Entonación plana en el número.",
    explanationEn:
      "«Мне + number + лет» with 5+ → лет (genitive plural). «двадцать» = 20. Flat intonation on the number.",
  },
  {
    id: "a1-s-009",
    part: 2,
    taskType: "speaking",
    context: "Ответьте на вопрос: Где вы живёте?",
    contextEs: "Responde a la pregunta: ¿Dónde vives?",
    contextEn: "Answer the question: Where do you live?",
    options: [],
    answer: "Я живу в Москве.",
    explanation:
      "«живу в + preposicional» (¿dónde?): в Москве (en Moscú). La ciudad se declina al preposicional.",
    explanationEn:
      "«живу в + prepositional» (where?): в Москве (in Moscow). The city declines to the prepositional.",
  },
  {
    id: "a1-s-010",
    part: 2,
    taskType: "speaking",
    context: "Ответьте на вопрос: Какая сегодня погода?",
    contextEs: "Responde a la pregunta: ¿Qué tiempo hace hoy?",
    contextEn: "Answer the question: What's the weather like today?",
    options: [],
    answer: "Сегодня хорошая погода.",
    explanation:
      "«Какая погода?» (fem.). Respuesta: «Сегодня + adjetivo fem. + погода». Concordancia femenina.",
    explanationEn:
      "«Какая погода?» (fem.). Answer: «Сегодня + fem. adjective + погода». Feminine agreement.",
  },
  {
    id: "a1-s-011",
    part: 2,
    taskType: "speaking",
    context: "Ответьте на вопрос: Что вы любите делать вечером?",
    contextEs: "Responde a la pregunta: ¿Qué te gusta hacer por la tarde?",
    contextEn: "Answer the question: What do you like to do in the evening?",
    options: [],
    answer: "Вечером я читаю книги.",
    explanation:
      "«любить + infinitivo», pero la respuesta usa directamente la actividad: «Вечером + sujeto + verbo НСВ + objeto». «читаю книги» (leo libros).",
    explanationEn:
      "«любить + infinitive», but the answer states the activity directly: «Вечером + subject + imperfective verb + object». «читаю книги» (I read books).",
  },
  {
    id: "a1-s-012",
    part: 2,
    taskType: "speaking",
    context: "Ответьте на вопрос: Какой язык вы изучаете?",
    contextEs: "Responde a la pregunta: ¿Qué idioma estudias?",
    contextEn: "Answer the question: Which language do you study?",
    options: [],
    answer: "Я изучаю русский язык.",
    explanation:
      "«изучаю + acusativo» (русский язык). «Какой» (masc.) concuerda con «язык» (masc.). Respuesta directa con el verbo.",
    explanationEn:
      "«изучаю + accusative» (русский язык). «Какой» (masc.) agrees with «язык» (masc.). Direct answer with the verb.",
  },
];
