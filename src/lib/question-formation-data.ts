// ============================================================
//  FORMAR PREGUNTAS — Question formation exercises
//  Extracted & adapted from "Дорога в Россию" textbook
//  Each exercise gives an answer sentence; the user forms
//  the question that elicits that answer by arranging words
//  (options mode) or by typing the question in Russian (typing mode).
// ============================================================

import type { Lang } from "./i18n";

export interface QuestionFormation {
  id: string;
  level: "A1" | "A2" | "B1";
  answerRu: string;      // The answer sentence (Russian)
  answerEs: string;      // Spanish translation of answer
  answerEn: string;      // English translation of answer
  questionRu: string;    // The correct question (Russian)
  questionEs: string;    // Spanish translation of question
  questionEn: string;    // English translation
  words: string[];       // Words to arrange (shuffled in component)
  hintEs: string;
  hintEn: string;
}

export const QUESTION_FORMATION: QuestionFormation[] = [
  // A1 - basic Кто? Что? Где? questions
  { id: "qf-1", level: "A1", answerRu: "Меня зовут Антон.", answerEs: "Me llamo Anton.", answerEn: "My name is Anton.", questionRu: "Как тебя зовут?", questionEs: "¿Cómo te llamas?", questionEn: "What is your name?", words: ["Как", "тебя", "зовут", "?"], hintEs: "Pregunta por el nombre", hintEn: "Ask about the name" },
  { id: "qf-2", level: "A1", answerRu: "Это мой друг Иван.", answerEs: "Este es mi amigo Ivan.", answerEn: "This is my friend Ivan.", questionRu: "Кто это?", questionEs: "¿Quién es?", questionEn: "Who is this?", words: ["Кто", "это", "?"], hintEs: "Pregunta por quién es", hintEn: "Ask who this is" },
  { id: "qf-3", level: "A1", answerRu: "Я живу в Москве.", answerEs: "Vivo en Moscú.", answerEn: "I live in Moscow.", questionRu: "Где ты живёшь?", questionEs: "¿Dónde vives?", questionEn: "Where do you live?", words: ["Где", "ты", "живёшь", "?"], hintEs: "Pregunta por el lugar", hintEn: "Ask about the place" },
  { id: "qf-4", level: "A1", answerRu: "Я читаю книгу.", answerEs: "Leo un libro.", answerEn: "I am reading a book.", questionRu: "Что ты делаешь?", questionEs: "¿Qué haces?", questionEn: "What are you doing?", words: ["Что", "ты", "делаешь", "?"], hintEs: "Pregunta por la acción", hintEn: "Ask about the action" },
  { id: "qf-5", level: "A1", answerRu: "Урок завтра утром.", answerEs: "La clase es mañana por la mañana.", answerEn: "The lesson is tomorrow morning.", questionRu: "Когда урок?", questionEs: "¿Cuándo es la clase?", questionEn: "When is the lesson?", words: ["Когда", "урок", "?"], hintEs: "Pregunta por el tiempo", hintEn: "Ask about time" },
  { id: "qf-6", level: "A1", answerRu: "Антон дома.", answerEs: "Anton está en casa.", answerEn: "Anton is at home.", questionRu: "Где Антон?", questionEs: "¿Dónde está Anton?", questionEn: "Where is Anton?", words: ["Где", "Антон", "?"], hintEs: "Pregunta por el lugar", hintEn: "Ask about the place" },
  { id: "qf-7", level: "A1", answerRu: "Это Москва.", answerEs: "Esto es Moscú.", answerEn: "This is Moscow.", questionRu: "Что это?", questionEs: "¿Qué es esto?", questionEn: "What is this?", words: ["Что", "это", "?"], hintEs: "Pregunta por el objeto", hintEn: "Ask about the object" },
  { id: "qf-8", level: "A1", answerRu: "Моя подруга из Китая.", answerEs: "Mi amiga es de China.", answerEn: "My friend is from China.", questionRu: "Откуда твоя подруга?", questionEs: "¿De dónde es tu amiga?", questionEn: "Where is your friend from?", words: ["Откуда", "твоя", "подруга", "?"], hintEs: "Pregunta por el origen", hintEn: "Ask about origin" },
  { id: "qf-9", level: "A1", answerRu: "Я студент.", answerEs: "Soy estudiante.", answerEn: "I am a student.", questionRu: "Кто ты?", questionEs: "¿Quién eres?", questionEn: "Who are you?", words: ["Кто", "ты", "?"], hintEs: "Pregunta por la profesión", hintEn: "Ask about profession" },
  { id: "qf-10", level: "A1", answerRu: "Это мой журнал.", answerEs: "Esta es mi revista.", answerEn: "This is my magazine.", questionRu: "Чей это журнал?", questionEs: "¿De quién es la revista?", questionEn: "Whose magazine is this?", words: ["Чей", "это", "журнал", "?"], hintEs: "Pregunta por posesión", hintEn: "Ask about possession" },
  // A2 - more complex questions
  { id: "qf-11", level: "A2", answerRu: "Я работаю в банке.", answerEs: "Trabajo en un banco.", answerEn: "I work in a bank.", questionRu: "Где ты работаешь?", questionEs: "¿Dónde trabajas?", questionEn: "Where do you work?", words: ["Где", "ты", "работаешь", "?"], hintEs: "Pregunta por el lugar de trabajo", hintEn: "Ask about workplace" },
  { id: "qf-12", level: "A2", answerRu: "Моему брату 25 лет.", answerEs: "Mi hermano tiene 25 años.", answerEn: "My brother is 25 years old.", questionRu: "Сколько лет твоему брату?", questionEs: "¿Cuántos años tiene tu hermano?", questionEn: "How old is your brother?", words: ["Сколько", "лет", "твоему", "брату", "?"], hintEs: "Pregunta por la edad (dativo)", hintEn: "Ask about age (dative)" },
  { id: "qf-13", level: "A2", answerRu: "Мне нравится Москва.", answerEs: "Me gusta Moscú.", answerEn: "I like Moscow.", questionRu: "Что тебе нравится?", questionEs: "¿Qué te gusta?", questionEn: "What do you like?", words: ["Что", "тебе", "нравится", "?"], hintEs: "Pregunta por gustos (dativo)", hintEn: "Ask about preferences (dative)" },
  { id: "qf-14", level: "A2", answerRu: "Я еду в университет на автобусе.", answerEs: "Voy a la universidad en autobús.", answerEn: "I go to university by bus.", questionRu: "На чём ты едешь?", questionEs: "¿En qué vas?", questionEn: "By what are you going?", words: ["На", "чём", "ты", "едешь", "?"], hintEs: "Pregunta por el transporte (preposicional)", hintEn: "Ask about transport (prepositional)" },
  { id: "qf-15", level: "A2", answerRu: "Я думаю о новом фильме.", answerEs: "Pienso en la nueva película.", answerEn: "I am thinking about the new film.", questionRu: "О чём ты думаешь?", questionEs: "¿En qué piensas?", questionEn: "What are you thinking about?", words: ["О", "чём", "ты", "думаешь", "?"], hintEs: "Pregunta por el tema (preposicional)", hintEn: "Ask about the topic (prepositional)" },
  { id: "qf-16", level: "A2", answerRu: "Я дал книгу другу.", answerEs: "Le di el libro a mi amigo.", answerEn: "I gave the book to my friend.", questionRu: "Кому ты дал книгу?", questionEs: "¿A quién le diste el libro?", questionEn: "To whom did you give the book?", words: ["Кому", "ты", "дал", "книгу", "?"], hintEs: "Pregunta por el destinatario (dativo)", hintEn: "Ask about recipient (dative)" },
  { id: "qf-17", level: "A2", answerRu: "Я знаю Антона.", answerEs: "Conozco a Anton.", answerEn: "I know Anton.", questionRu: "Кого ты знаешь?", questionEs: "¿A quién conoces?", questionEn: "Whom do you know?", words: ["Кого", "ты", "знаешь", "?"], hintEs: "Pregunta por objeto directo (acusativo)", hintEn: "Ask about direct object (accusative)" },
  { id: "qf-18", level: "A2", answerRu: "У меня нет времени.", answerEs: "No tengo tiempo.", answerEn: "I don't have time.", questionRu: "Чего у тебя нет?", questionEs: "¿De qué no tienes?", questionEn: "What don't you have?", words: ["Чего", "у", "тебя", "нет", "?"], hintEs: "Pregunta por negación (genitivo)", hintEn: "Ask about absence (genitive)" },
  { id: "qf-19", level: "A2", answerRu: "Я горжусь своим сыном.", answerEs: "Me enorgullezco de mi hijo.", answerEn: "I am proud of my son.", questionRu: "Кем ты гордишься?", questionEs: "¿De quién te enorgulleces?", questionEn: "Of whom are you proud?", words: ["Кем", "ты", "гордишься", "?"], hintEs: "Pregunta por instrumento (instrumental)", hintEn: "Ask about instrument (instrumental)" },
  { id: "qf-20", level: "A2", answerRu: "Я обедаю в столовой.", answerEs: "Como en el comedor.", answerEn: "I have lunch in the cafeteria.", questionRu: "Где ты обедаешь?", questionEs: "¿Dónde comes?", questionEn: "Where do you have lunch?", words: ["Где", "ты", "обедаешь", "?"], hintEs: "Pregunta por lugar", hintEn: "Ask about place" },
  // B1 - complex questions with prepositions
  { id: "qf-21", level: "B1", answerRu: "Я звоню родителям каждый день.", answerEs: "Llamo a mis padres cada día.", answerEn: "I call my parents every day.", questionRu: "Как часто ты звонишь родителям?", questionEs: "¿Con qué frecuencia llamas a tus padres?", questionEn: "How often do you call your parents?", words: ["Как", "часто", "ты", "звонишь", "родителям", "?"], hintEs: "Pregunta por frecuencia", hintEn: "Ask about frequency" },
  { id: "qf-22", level: "B1", answerRu: "Я учу русский язык три года.", answerEs: "Estudio ruso desde hace tres años.", answerEn: "I have been studying Russian for three years.", questionRu: "Сколько времени ты учишь русский язык?", questionEs: "¿Cuánto tiempo llevas estudiando ruso?", questionEn: "How long have you been studying Russian?", words: ["Сколько", "времени", "ты", "учишь", "русский", "язык", "?"], hintEs: "Pregunta por duración", hintEn: "Ask about duration" },
  { id: "qf-23", level: "B1", answerRu: "Я был в театре вчера.", answerEs: "Estuve en el teatro ayer.", answerEn: "I was at the theater yesterday.", questionRu: "Когда ты был в театре?", questionEs: "¿Cuándo estuviste en el teatro?", questionEn: "When were you at the theater?", words: ["Когда", "ты", "был", "в", "театре", "?"], hintEs: "Pregunta por tiempo", hintEn: "Ask about time" },
  { id: "qf-24", level: "B1", answerRu: "Я говорил с преподавателем о экзамене.", answerEs: "Hablé con el profesor sobre el examen.", answerEn: "I spoke with the teacher about the exam.", questionRu: "О чём ты говорил с преподавателем?", questionEs: "¿De qué hablaste con el profesor?", questionEn: "What did you talk about with the teacher?", words: ["О", "чём", "ты", "говорил", "с", "преподавателем", "?"], hintEs: "Pregunta por tema (preposicional)", hintEn: "Ask about topic (prepositional)" },
  { id: "qf-25", level: "B1", answerRu: "Я жду друга в кафе.", answerEs: "Espero a mi amigo en el café.", answerEn: "I am waiting for my friend in the café.", questionRu: "Кого ты ждёшь?", questionEs: "¿A quién esperas?", questionEn: "Whom are you waiting for?", words: ["Кого", "ты", "ждёшь", "?"], hintEs: "Pregunta por objeto (acusativo)", hintEn: "Ask about object (accusative)" },
  { id: "qf-26", level: "B1", answerRu: "Я приехал из Китая в сентябре.", answerEs: "Llegué de China en septiembre.", answerEn: "I arrived from China in September.", questionRu: "Откуда ты приехал?", questionEs: "¿De dónde llegaste?", questionEn: "Where did you arrive from?", words: ["Откуда", "ты", "приехал", "?"], hintEs: "Pregunta por origen (genitivo)", hintEn: "Ask about origin (genitive)" },
  { id: "qf-27", level: "B1", answerRu: "Я занимаюсь спортом каждый день.", answerEs: "Hago deporte cada día.", answerEn: "I exercise every day.", questionRu: "Чем ты занимаешься?", questionEs: "¿A qué te dedicas?", questionEn: "What do you do?", words: ["Чем", "ты", "занимаешься", "?"], hintEs: "Pregunta por actividad (instrumental)", hintEn: "Ask about activity (instrumental)" },
  { id: "qf-28", level: "B1", answerRu: "Книга стоит 350 рублей.", answerEs: "El libro cuesta 350 rublos.", answerEn: "The book costs 350 rubles.", questionRu: "Сколько стоит книга?", questionEs: "¿Cuánto cuesta el libro?", questionEn: "How much does the book cost?", words: ["Сколько", "стоит", "книга", "?"], hintEs: "Pregunta por precio", hintEn: "Ask about price" },
  { id: "qf-29", level: "B1", answerRu: "Я люблю читать детективы.", answerEs: "Me gusta leer novelas policíacas.", answerEn: "I like reading detective stories.", questionRu: "Что ты любишь читать?", questionEs: "¿Qué te gusta leer?", questionEn: "What do you like to read?", words: ["Что", "ты", "любишь", "читать", "?"], hintEs: "Pregunta por preferencia", hintEn: "Ask about preference" },
  { id: "qf-30", level: "B1", answerRu: "Я хочу поехать в Петербург.", answerEs: "Quiero ir a Petersburgo.", answerEn: "I want to go to Petersburg.", questionRu: "Куда ты хочешь поехать?", questionEs: "¿A dónde quieres ir?", questionEn: "Where do you want to go?", words: ["Куда", "ты", "хочешь", "поехать", "?"], hintEs: "Pregunta por destino (acusativo)", hintEn: "Ask about destination (accusative)" },
];

// ============================================================
//  HELPER: pick the right language fields for a QF exercise
// ============================================================
export function pickQF(q: QuestionFormation, lang: Lang): {
  answer: string;
  question: string;
  hint: string;
} {
  if (lang === "es") {
    return { answer: q.answerEs, question: q.questionEs, hint: q.hintEs };
  }
  return { answer: q.answerEn, question: q.questionEn, hint: q.hintEn };
}
