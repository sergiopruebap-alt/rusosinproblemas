"use client";

import { Lang } from "./i18n";
import {
  CASES,
  CaseTheory,
  VOCAB,
  VocabWord,
  SENTENCES,
  PracticeSentence,
  ORDERING_SENTENCES,
  OrderingSentence,
  FILL_BLANKS,
  FillBlank,
  ASPECT_PAIRS,
  AspectPair,
  CONJUGATIONS,
  ConjugationQuiz,
  READING_TEXTS,
  ReadingText,
  CaseId,
  GrammarSection,
} from "./russian-data";

// ============================================================
//  TRADUCCIONES AL INGLÉS DE LOS DATOS RUROS
//  Estructura paralela al español para conmutar ES/EN
// ============================================================

// --- Casos: nombre, descripción corta, preguntas, usos, ejemplos ---
interface CaseEn {
  name: string;
  short: string;
  questions: { ru: string; en: string }[];
  uses: { title: string; explanation: string; example: { ru: string; en: string; highlight: string[] } }[];
  exampleSentences: { ru: string; en: string; highlight: string[]; tag?: { es: string; en: string } }[];

  // Tabla de terminaciones de adjetivos en este caso (etiquetas en inglés)
  adjectiveEndings?: {
    type: string;
    singular: string;
    exampleAdj: string;
    exampleNoun: string;
    combined: string;
  }[];

  // Tabla de pronombres (personales + posesivos) con traducciones al inglés
  pronounTable?: {
    type: string;
    pronoun: string;
    form: string;
    translation: string;
  }[];

  // Reglas especiales, excepciones y particularidades (en inglés)
  specialRules?: {
    title: string;
    explanation: string;
    examples: string[];
    question?: string;
    qa?: { q: string; a: string };
  }[];
}

export const CASES_EN: Record<CaseId, CaseEn> = {
  nominative: {
    name: "Nominative Case",
    short: "The subject of the sentence",
    questions: [
      { ru: "Кто?", en: "Who?" },
      { ru: "Что?", en: "What?" },
    ],
    uses: [
      {
        title: "Subject of the sentence",
        explanation:
          "The nominative is the basic dictionary form. It answers who? or what? and names the subject performing the action.",
        example: {
          ru: "Студент читает книгу.",
          en: "The student reads the book.",
          highlight: ["Студент"],
        },
      },
      {
        title: "Predicate with the verb «быть» (to be) in present",
        explanation:
          "In Russian the verb «to be» is normally omitted in the present; both nouns are in the nominative.",
        example: {
          ru: "Москва — столица России.",
          en: "Moscow is the capital of Russia.",
          highlight: ["Москва", "столица", "России"],
        },
      },
      {
        title: "Nominal predicate",
        explanation:
          "Also used in concrete predicates («это» = this is): it stays in the nominative.",
        example: {
          ru: "Это мой друг Антон.",
          en: "This is my friend Anton.",
          highlight: ["Это", "друг", "Антон"],
        },
      },
    ],
    exampleSentences: [
      { ru: "Студент читает книгу.", en: "The student reads the book.", highlight: ["Студент"], tag: { es: "Sujeto", en: "Subject" } },
      { ru: "Москва — столица России.", en: "Moscow is the capital of Russia.", highlight: ["Москва", "столица"], tag: { es: "Predicado", en: "Predicate" } },
      { ru: "Это новый дом.", en: "This is a new house.", highlight: ["Это", "дом"], tag: { es: "«Esto»", en: "«This»" } },
      { ru: "Новый дом стоит на улице.", en: "The new house stands on the street.", highlight: ["дом"], tag: { es: "Term. masc", en: "End. masc" } },
      { ru: "Красивая книга лежит на столе.", en: "A beautiful book lies on the table.", highlight: ["книга"], tag: { es: "Term. fem", en: "End. fem" } },
      { ru: "Высокое окно выходит в сад.", en: "A tall window faces the garden.", highlight: ["окно"], tag: { es: "Term. neutro", en: "End. neuter" } },
      { ru: "Большие города растут быстро.", en: "Big cities grow fast.", highlight: ["города"], tag: { es: "Pl. -а/-я", en: "Pl. -а/-я" } },
      { ru: "Имя автора известно всем.", en: "The author's name is known to everyone.", highlight: ["Имя"], tag: { es: "Term. -мя", en: "End. -мя" } },
      { ru: "Русский студент любит музыку.", en: "A Russian student loves music.", highlight: ["Русский"], tag: { es: "Adj. gutural", en: "Adj. guttural" } },
      { ru: "Мои друзья живут в Москве.", en: "My friends live in Moscow.", highlight: ["Мои", "друзья"], tag: { es: "Posesivo", en: "Possessive" } },
      { ru: "Этот преподаватель объясняет хорошо.", en: "This teacher explains well.", highlight: ["Этот", "преподаватель"], tag: { es: "Demostrativo", en: "Demonstrative" } },
      { ru: "Меня зовут Анна, я студентка.", en: "My name is Anna, I am a student.", highlight: ["Анна", "я"], tag: { es: "Verbo", en: "Verb" } },
      { ru: "Врачи работают в больнице.", en: "Doctors work in a hospital.", highlight: ["Врачи"], tag: { es: "Regla ы→и", en: "Rule ы→и" } },
      { ru: "Дети играют в парке.", en: "Children play in the park.", highlight: ["Дети"], tag: { es: "Irregular", en: "Irregular" } },
    ],
    adjectiveEndings: [
      { type: "Masc hard (ый/ой)", singular: "-ый / -ой", exampleAdj: "новый", exampleNoun: "дом", combined: "новый дом" },
      { type: "Masc soft (ий)", singular: "-ий", exampleAdj: "синий", exampleNoun: "карандаш", combined: "синий карандаш" },
      { type: "Fem hard (ая)", singular: "-ая", exampleAdj: "новая", exampleNoun: "книга", combined: "новая книга" },
      { type: "Fem soft (яя)", singular: "-яя", exampleAdj: "синяя", exampleNoun: "дверь", combined: "синяя дверь" },
      { type: "Neut hard (ое)", singular: "-ое", exampleAdj: "новое", exampleNoun: "окно", combined: "новое окно" },
      { type: "Neut soft (ее)", singular: "-ее", exampleAdj: "синее", exampleNoun: "море", combined: "синее море" },
      { type: "Plural hard (ые)", singular: "-ые", exampleAdj: "новые", exampleNoun: "книги", combined: "новые книги" },
      { type: "Plural soft (ие)", singular: "-ие", exampleAdj: "большие", exampleNoun: "моря", combined: "большие моря" },
    ],
    pronounTable: [
      { type: "Personal", pronoun: "я", form: "я", translation: "I" },
      { type: "Personal", pronoun: "ты", form: "ты", translation: "you (sg.)" },
      { type: "Personal", pronoun: "он", form: "он", translation: "he" },
      { type: "Personal", pronoun: "она", form: "она", translation: "she" },
      { type: "Personal", pronoun: "оно", form: "оно", translation: "it" },
      { type: "Personal", pronoun: "мы", form: "мы", translation: "we" },
      { type: "Personal", pronoun: "вы", form: "вы", translation: "you (pl./formal)" },
      { type: "Personal", pronoun: "они", form: "они", translation: "they" },
      { type: "Possessive", pronoun: "мой / моя / моё / мои", form: "мой / моя / моё / мои", translation: "my" },
      { type: "Possessive", pronoun: "твой / твоя / твоё / твои", form: "твой / твоя / твоё / твои", translation: "your (sg.)" },
      { type: "Possessive", pronoun: "его", form: "его", translation: "his" },
      { type: "Possessive", pronoun: "её", form: "её", translation: "her" },
      { type: "Possessive", pronoun: "его", form: "его", translation: "its" },
      { type: "Possessive", pronoun: "наш / наша / наше / наши", form: "наш / наша / наше / наши", translation: "our" },
      { type: "Possessive", pronoun: "ваш / ваша / ваше / ваши", form: "ваш / ваша / ваше / ваши", translation: "your (pl./formal)" },
      { type: "Possessive", pronoun: "их", form: "их", translation: "their" },
    ],
    specialRules: [
      {
        title: "Subject: the agent goes in nominative",
        explanation:
          "The subject —who or what performs the action or is being talked about— always goes in the nominative. It is the basic dictionary form: Студент читает (The student reads).",
        examples: ["Студент читает", "Книга лежит на столе", "Дети играют в парке"],
        question: "Кто? / Что?",
        qa: { q: "Кто читает книгу?", a: "Студент читает книгу." },
      },
      {
        title: "Predicate with «быть»: both nominative",
        explanation:
          "With the verb «to be» (быть), omitted in the present, the nominal predicate goes in the nominative (not the instrumental): Он студент (He is a student), Москва — столица (Moscow is the capital).",
        examples: ["Он студент", "Моя мама — врач", "Москва — столица России"],
        question: "Кто? / Что?",
        qa: { q: "Кто он по профессии?", a: "Он инженер." },
      },
      {
        title: "The only singular ending shared by several genders is ь",
        explanation:
          "The soft sign ь appears in both masculine and feminine nouns. To know the gender you must check the dictionary: словарь is masculine, тетрадь is feminine.",
        examples: ["словарь (m)", "тетрадь (f)", "дверь (f)", "рубль (m)"],
      },
      {
        title: "Gender exceptions with feminine endings",
        explanation:
          "Some masculine nouns end in -а/-я (a typically feminine ending): дедушка and дядя are masculine despite ending in -а.",
        examples: ["дедушка (m)", "дядя (m)", "мужчина (m)", "юноша (m)"],
      },
      {
        title: "Spelling rule: и instead of ы",
        explanation:
          "After the consonants г, к, х, ж, ч, ш, щ you never write ы; you write и. That is why the plural of врач is врачи, not врачы.",
        examples: ["врач → врачи", "карандаш → карандаши", "нож → ножи"],
      },
      {
        title: "Adjective and possessive agreement",
        explanation:
          "Adjectives, possessive pronouns and demonstratives agree with the noun in gender, number and case: новый дом (m), новая книга (f), новое окно (n), новые книги (pl).",
        examples: ["новый дом", "новая книга", "новое окно", "новые книги"],
      },
      {
        title: "Common irregular plurals",
        explanation:
          "Some nouns form their plural irregularly (not by adding -ы/-и): друг → друзья, брат → братья, сын → сыновья, дерево → деревья, ребёнок → дети, человек → люди.",
        examples: ["друг → друзья", "брат → братья", "сын → сыновья", "ребёнок → дети", "человек → люди"],
      },
    ],
  },
  genitive: {
    name: "Genitive Case",
    short: "Possession, negation, quantity",
    questions: [
      { ru: "Кого?", en: "Of whom? / Whom?" },
      { ru: "Чего?", en: "Of what?" },
      { ru: "Откуда?", en: "From where?" },
      { ru: "Сколько?", en: "How much/many?" },
      { ru: "Чей? Чья? Чьё? Чьи?", en: "Whose?" },
    ],
    uses: [
      {
        title: "Possession (of whom / of what)",
        explanation:
          "Indicates possession or belonging. The possessor is in the genitive and is placed after the possessed object.",
        example: {
          ru: "Это книга студента.",
          en: "It is the student's book.",
          highlight: ["студента"],
        },
      },
      {
        title: "Negation: нет (there is no)",
        explanation:
          "With «нет» (there is no / not present) the absent object is in the genitive. Also with «не» + possession verbs.",
        example: {
          ru: "У меня нет времени.",
          en: "I have no time. (lit.: At me there is no of time)",
          highlight: ["нет", "времени"],
        },
      },
      {
        title: "Quantity and measures",
        explanation:
          "After numerals (5, 10…) and quantity words (много, мало, несколько) the noun is in the genitive.",
        example: {
          ru: "Я купил много книг.",
          en: "I bought many books.",
          highlight: ["много", "книг"],
        },
      },
      {
        title: "Origin and source (from where)",
        explanation:
          "With motion verbs like «to arrive from», «to leave from», it indicates origin.",
        example: {
          ru: "Он приехал из Москвы.",
          en: "He arrived from Moscow.",
          highlight: ["из", "Москвы"],
        },
      },
      {
        title: "Comparatives (more / less than)",
        explanation:
          "After comparatives (больше, меньше, старше, выше) the second term may go in the genitive: Он старше меня (He is older than me, lit.: older of me).",
        example: {
          ru: "Он старше меня.",
          en: "He is older than me.",
          highlight: ["старше", "меня"],
        },
      },
      {
        title: "Partitive (a part or portion of)",
        explanation:
          "To indicate a portion or measure (a glass of, a piece of, a kilo of) the second noun goes in the genitive. Some masculines also have a partitive form in -у: стакан чаю (beside чай).",
        example: {
          ru: "Дайте, пожалуйста, стакан воды.",
          en: "Give me a glass of water, please.",
          highlight: ["стакан", "воды"],
        },
      },
    ],
    exampleSentences: [
      { ru: "Это книга студента.", en: "It is the student's book.", highlight: ["студента"], tag: { es: "Posesión", en: "Possession" } },
      { ru: "У меня нет времени.", en: "I have no time.", highlight: ["нет", "времени"], tag: { es: "Negación", en: "Negation" } },
      { ru: "Я купил много книг.", en: "I bought many books.", highlight: ["много", "книг"], tag: { es: "Cantidad", en: "Quantity" } },
      { ru: "Он приехал из Москвы.", en: "He arrived from Moscow.", highlight: ["из", "Москвы"], tag: { es: "Origen", en: "Origin" } },
      { ru: "Он старше меня.", en: "He is older than me.", highlight: ["старше", "меня"], tag: { es: "Comparativo", en: "Comparative" } },
      { ru: "Дайте, пожалуйста, стакан воды.", en: "Give me a glass of water, please.", highlight: ["стакан", "воды"], tag: { es: "Partitivo", en: "Partitive" } },
      { ru: "Это дом друга.", en: "It is a friend's house.", highlight: ["друга"], tag: { es: "Term. masc", en: "End. masc" } },
      { ru: "Цвет книги — красный.", en: "The color of the book is red.", highlight: ["книги"], tag: { es: "Term. fem", en: "End. fem" } },
      { ru: "Цвет моря — синий.", en: "The color of the sea is blue.", highlight: ["моря"], tag: { es: "Term. neutro", en: "End. neuter" } },
      { ru: "Я не помню имени автора.", en: "I don't remember the author's name.", highlight: ["имени"], tag: { es: "Term. -мя", en: "End. -мя" } },
      { ru: "Это журнал врача.", en: "It is the doctor's magazine.", highlight: ["врача"], tag: { es: "Term. 5-letras", en: "End. 5-letter" } },
      { ru: "У нового друга есть машина.", en: "The new friend has a car.", highlight: ["нового", "друга"], tag: { es: "Adjetivo", en: "Adjective" } },
      { ru: "У меня есть брат.", en: "I have a brother.", highlight: ["У", "меня"], tag: { es: "Pronombre", en: "Pronoun" } },
      { ru: "Он боится темноты.", en: "He is afraid of the dark.", highlight: ["боится", "темноты"], tag: { es: "Verbo", en: "Verb" } },
      { ru: "У него много друзей.", en: "He has many friends.", highlight: ["друзей"], tag: { es: "Irregular", en: "Irregular" } },
      { ru: "Здесь много американцев.", en: "There are many Americans here.", highlight: ["американцев"], tag: { es: "Vocal fugaz", en: "Fleeting vowel" } },
    ],
    adjectiveEndings: [
      { type: "Masc hard (ый/ой)", singular: "-ого", exampleAdj: "новый", exampleNoun: "друг", combined: "нового друга" },
      { type: "Masc soft (ий)", singular: "-его", exampleAdj: "синий", exampleNoun: "карандаш", combined: "синего карандаша" },
      { type: "Fem hard (ая)", singular: "-ой", exampleAdj: "новая", exampleNoun: "книга", combined: "новой книги" },
      { type: "Fem soft (яя)", singular: "-ей", exampleAdj: "синяя", exampleNoun: "дверь", combined: "синей двери" },
      { type: "Neut hard (ое)", singular: "-ого", exampleAdj: "новое", exampleNoun: "окно", combined: "нового окна" },
      { type: "Neut soft (ее)", singular: "-его", exampleAdj: "синее", exampleNoun: "море", combined: "синего моря" },
      { type: "Plural hard (ые)", singular: "-ых", exampleAdj: "новые", exampleNoun: "клиенты", combined: "новых клиентов" },
      { type: "Plural soft (ие)", singular: "-их", exampleAdj: "большие", exampleNoun: "моря", combined: "больших морей" },
    ],
    pronounTable: [
      { type: "Personal", pronoun: "я", form: "меня", translation: "of me / me" },
      { type: "Personal", pronoun: "ты", form: "тебя", translation: "of you / you" },
      { type: "Personal", pronoun: "он", form: "его", translation: "of him / him" },
      { type: "Personal", pronoun: "она", form: "её", translation: "of her / her" },
      { type: "Personal", pronoun: "оно", form: "его", translation: "of it" },
      { type: "Personal", pronoun: "мы", form: "нас", translation: "of us / us" },
      { type: "Personal", pronoun: "вы", form: "вас", translation: "of you / you" },
      { type: "Personal", pronoun: "они", form: "их", translation: "of them / them" },
      { type: "Possessive", pronoun: "мой / моя", form: "моего / моей", translation: "my" },
      { type: "Possessive", pronoun: "твой / твоя", form: "твоего / твоей", translation: "your (sg.)" },
      { type: "Possessive", pronoun: "его", form: "его", translation: "his" },
      { type: "Possessive", pronoun: "её", form: "её", translation: "her" },
      { type: "Possessive", pronoun: "его", form: "его", translation: "its" },
      { type: "Possessive", pronoun: "наш / наша", form: "нашего / нашей", translation: "our" },
      { type: "Possessive", pronoun: "ваш / ваша", form: "вашего / вашей", translation: "your (pl./formal)" },
      { type: "Possessive", pronoun: "их", form: "их", translation: "their" },
    ],
    specialRules: [
      {
        title: "Possession: the possessor goes in genitive",
        explanation:
          "Indicates possession or belonging. The possessor goes in genitive and is placed after the possessed object: Это книга студента (This is the student's book).",
        examples: ["книга студента", "машина брата", "дом друга"],
        question: "Чей?",
        qa: { q: "Чья это книга?", a: "Это книга студента." },
      },
      {
        title: "Negation with нет",
        explanation:
          "With нет (there is no) the absent object goes in genitive: У меня нет времени (I have no time, lit.: In me there is no of-time).",
        examples: ["У меня нет времени", "Здесь нет студентов", "У него нет машины"],
        question: "Чего?",
        qa: { q: "Чего у тебя нет?", a: "У меня нет времени." },
      },
      {
        title: "After numerals: 2-4 singular, 5-20 plural",
        explanation:
          "After 2, 3 and 4 the noun goes in genitive singular (два студента). After 5-20 and larger numerals it goes in genitive plural (пять студентов).",
        examples: ["два студента", "четыре книги", "пять студентов", "десять рублей"],
        question: "Сколько?",
        qa: { q: "Сколько студентов в группе?", a: "Пять студентов." },
      },
      {
        title: "Quantity words: много, мало, несколько, сколько",
        explanation:
          "Quantity words (much, few, several, how many) always take genitive: много книг (many books), несколько студентов (several students).",
        examples: ["много книг", "мало времени", "несколько студентов", "сколько денег?"],
        question: "Сколько?",
        qa: { q: "Сколько книг ты купил?", a: "Я купил много книг." },
      },
      {
        title: "Irregular genitive singulars",
        explanation:
          "Some nouns have an irregular genitive singular (not -а/-я/-ы/-и): мать → матери, дочь → дочери, время → времени, имя → имени, путь → пути.",
        examples: ["мать → матери", "дочь → дочери", "время → времени", "имя → имени"],
      },
      {
        title: "Prepositions taking genitive",
        explanation:
          "The prepositions без (without), для (for), из (from), до (until), после (after), у (at / at the house of), около (near), от (from), недалеко от (not far from) require genitive.",
        examples: ["без сахара", "для друга", "из Москвы", "у брата", "около дома"],
        question: "Откуда?",
        qa: { q: "Откуда он приехал?", a: "Он приехал из Москвы." },
      },
      {
        title: "у + genitive expresses possession (to have)",
        explanation:
          "The construction у + genitive is equivalent to 'to have': У брата есть машина (Brother has a car, lit.: At the brother's there is a car).",
        examples: ["У брата есть машина", "У меня есть время", "У них нет детей"],
        question: "У кого?",
        qa: { q: "У кого есть машина?", a: "У брата есть машина." },
      },
      {
        title: "Feminine genitive plural: inserting о / е",
        explanation:
          "For the feminine genitive plural you remove the final -а. If a consonant cluster appears, you insert о or е: девушка → девушек, книга → книг, ручка → ручек.",
        examples: ["девушка → девушек", "книга → книг", "ручка → ручек", "задача → задач"],
      },
      {
        title: "Spelling rule: и instead of ы",
        explanation:
          "After г, к, х, ж, ч, ш, щ we never write ы; we write и. That is why the genitive singular feminine ends in -и: книга → книги, ручка → ручки (not ручкы), задача → задачи.",
        examples: ["книга → книги", "ручка → ручки", "задача → задачи"],
      },
      {
        title: "Fleeting vowel (беглая гласная)",
        explanation:
          "In the genitive plural, many nouns with -ок/-ек/-ец lose the vowel: кусок → кусков, американец → американцев, отец → отцов, конец → концов, письмо → писем.",
        examples: ["кусок → кусков", "отец → отцов", "письмо → писем", "американец → американцев"],
      },
    ],
  },
  dative: {
    name: "Dative Case",
    short: "Indirect object, recipient",
    questions: [
      { ru: "Кому?", en: "To whom / for whom?" },
      { ru: "Чему?", en: "To what / for what?" },
      { ru: "Сколько лет?", en: "How old? (how many years)" },
      { ru: "К кому?", en: "To whom? (toward someone)" },
    ],
    uses: [
      {
        title: "Indirect object (recipient)",
        explanation:
          "Indicates who the action is directed to: the receiver, beneficiary or recipient.",
        example: {
          ru: "Я пишу письмо другу.",
          en: "I write a letter to my friend.",
          highlight: ["другу"],
        },
      },
      {
        title: "Age with «сколько… лет»",
        explanation:
          "To tell age: «Кому (dative) … лет» (who has … years). The subject is in the dative.",
        example: {
          ru: "Моей сестре двадцать лет.",
          en: "My sister is twenty years old. (lit.: To my sister 20 years)",
          highlight: ["Моей", "сестре", "лет"],
        },
      },
      {
        title: "With impersonal verbs",
        explanation:
          "Verbs like «нрáвиться» (to like), «помогáть» (to help), «звонить» (to call) take the dative of the experiencer.",
        example: {
          ru: "Мне нравится этот город.",
          en: "I like this city.",
          highlight: ["Мне", "нравится"],
        },
      },
      {
        title: "With the preposition «к» (toward someone)",
        explanation:
          "«К» + dative indicates movement toward a person or approach to something.",
        example: {
          ru: "Я иду к врачу.",
          en: "I am going to the doctor. (lit.: toward the doctor)",
          highlight: ["к", "врачу"],
        },
      },
      {
        title: "Irregular forms in the dative",
        explanation:
          "Neuter nouns in -мя take the dative in -ени: имя → имени, время → времени. Special forms: мать → матери, дочь → дочери. In the plural, дети → детям, люди → людям.",
        example: {
          ru: "Мать дала имя сыну.",
          en: "The mother gave a name to the son.",
          highlight: ["имя", "имя"],
        },
      },
      {
        title: "«по» for distribution and route",
        explanation:
          "With the preposition «по» + dative it indicates route (along where) or distribution (according to / to each). It is also used with media (по радио, по телефону).",
        example: {
          ru: "Дети гуляют по парку.",
          en: "Children walk through the park.",
          highlight: ["по", "парку"],
        },
      },
    ],
    exampleSentences: [
      { ru: "Мама звонит бабушке.", en: "Mom calls grandma.", highlight: ["бабушке"], tag: { es: "Obj. indirecto", en: "Indirect obj" } },
      { ru: "Ивану нравится музыка.", en: "Ivan likes music.", highlight: ["Ивану"], tag: { es: "«нравится»", en: "«нравится»" } },
      { ru: "Мне нужен словарь.", en: "I need a dictionary. (lit.: To me is necessary…)", highlight: ["Мне"], tag: { es: "Predicado", en: "Predicate" } },
      { ru: "Брату двадцать лет.", en: "The brother is twenty years old.", highlight: ["Брату", "лет"], tag: { es: "Edad", en: "Age" } },
      { ru: "Мы идём к друзьям.", en: "We are going to our friends' place.", highlight: ["к", "друзьям"], tag: { es: "Dirección «к»", en: "Direction «к»" } },
      { ru: "Я звоню другу по телефону.", en: "I call my friend on the phone.", highlight: ["по", "телефону"], tag: { es: "«по»", en: "«по»" } },
      { ru: "Студент отвечает преподавателю.", en: "The student answers the teacher.", highlight: ["преподавателю"], tag: { es: "Verbo", en: "Verb" } },
      { ru: "Подарок брату.", en: "A gift for the brother.", highlight: ["брату"], tag: { es: "Term. masc", en: "End. masc" } },
      { ru: "Помощь подруге.", en: "Help for the (female) friend.", highlight: ["подруге"], tag: { es: "Term. fem", en: "End. fem" } },
      { ru: "Я рад морю.", en: "I am glad of the sea.", highlight: ["морю"], tag: { es: "Term. neutro", en: "End. neuter" } },
      { ru: "Подарки студентам.", en: "Gifts for the students.", highlight: ["студентам"], tag: { es: "Plural", en: "Plural" } },
      { ru: "Я знаю его по имени.", en: "I know him by name.", highlight: ["по", "имени"], tag: { es: "Term. -мя", en: "End. -мя" } },
      { ru: "Я звоню новому другу.", en: "I call a new friend.", highlight: ["новому", "другу"], tag: { es: "Adjetivo", en: "Adjective" } },
      { ru: "Дай мне книгу.", en: "Give me the book.", highlight: ["мне"], tag: { es: "Pronombre", en: "Pronoun" } },
      { ru: "Я звоню дочери.", en: "I call my daughter.", highlight: ["дочери"], tag: { es: "Irregular", en: "Irregular" } },
    ],
    adjectiveEndings: [
      { type: "Masc hard (ый/ой)", singular: "-ому", exampleAdj: "новый", exampleNoun: "друг", combined: "новому другу" },
      { type: "Masc soft (ий)", singular: "-ему", exampleAdj: "синий", exampleNoun: "карандаш", combined: "синему карандашу" },
      { type: "Fem hard (ая)", singular: "-ой", exampleAdj: "новая", exampleNoun: "подруга", combined: "новой подруге" },
      { type: "Fem soft (яя)", singular: "-ей", exampleAdj: "синяя", exampleNoun: "дверь", combined: "синей двери" },
      { type: "Neut hard (ое)", singular: "-ому", exampleAdj: "новое", exampleNoun: "окно", combined: "новому окну" },
      { type: "Neut soft (ее)", singular: "-ему", exampleAdj: "синее", exampleNoun: "море", combined: "синему морю" },
      { type: "Plural hard (ые)", singular: "-ым", exampleAdj: "новые", exampleNoun: "клиенты", combined: "новым клиентам" },
      { type: "Plural soft (ие)", singular: "-им", exampleAdj: "большие", exampleNoun: "моря", combined: "большим морям" },
    ],
    pronounTable: [
      { type: "Personal", pronoun: "я", form: "мне", translation: "to me / for me" },
      { type: "Personal", pronoun: "ты", form: "тебе", translation: "to you / for you" },
      { type: "Personal", pronoun: "он", form: "ему", translation: "to him" },
      { type: "Personal", pronoun: "она", form: "ей", translation: "to her" },
      { type: "Personal", pronoun: "оно", form: "ему", translation: "to it" },
      { type: "Personal", pronoun: "мы", form: "нам", translation: "to us" },
      { type: "Personal", pronoun: "вы", form: "вам", translation: "to you (pl./formal)" },
      { type: "Personal", pronoun: "они", form: "им", translation: "to them" },
      { type: "Possessive", pronoun: "мой / моя", form: "моему / моей", translation: "my" },
      { type: "Possessive", pronoun: "твой / твоя", form: "твоему / твоей", translation: "your (sg.)" },
      { type: "Possessive", pronoun: "его", form: "его", translation: "his" },
      { type: "Possessive", pronoun: "её", form: "её", translation: "her" },
      { type: "Possessive", pronoun: "его", form: "его", translation: "its" },
      { type: "Possessive", pronoun: "наш / наша", form: "нашему / нашей", translation: "our" },
      { type: "Possessive", pronoun: "ваш / ваша", form: "вашему / вашей", translation: "your (pl./formal)" },
      { type: "Possessive", pronoun: "их", form: "их", translation: "their" },
    ],
    specialRules: [
      {
        title: "Indirect object: the recipient goes in dative",
        explanation:
          "The recipient or beneficiary of the action (to whom / for what it is done) goes in the dative: писать другу (to write to a friend), давать книгу студенту (to give the book to the student), звонить бабушке (to call grandma).",
        examples: ["писать другу", "давать книгу студенту", "звонить бабушке"],
        question: "Кому? / Чему?",
        qa: { q: "Кому ты пишешь письмо?", a: "Я пишу письмо другу." },
      },
      {
        title: "нравиться (to like) requires dative",
        explanation:
          "The verb нравиться (to like) takes the dative of the experiencer. In Russian the grammatical subject is the thing liked: Мне нравится футбол (literally: To me football pleases).",
        examples: ["Мне нравится футбол", "Ей нравится музыка", "Нам нравятся книги"],
        question: "Кому?",
        qa: { q: "Кому нравится футбол?", a: "Мне нравится футбол." },
      },
      {
        title: "можно / нельзя / нужно / надо take dative",
        explanation:
          "The impersonal words можно (one may), нельзя (one may not), нужно (it is necessary) and надо (it is needed) require dative of the experiencer: Пациенту нельзя есть сладкое.",
        examples: ["Пациенту нельзя есть сладкое", "Мне нужно работать", "Детям можно играть"],
        question: "Кому?",
        qa: { q: "Кому нельзя есть сладкое?", a: "Пациенту нельзя есть сладкое." },
      },
      {
        title: "Age with dative",
        explanation:
          "To express age you use dative of the subject + how many years: Моему брату 25 лет (My brother is 25, lit.: To my brother 25 years).",
        examples: ["Моему брату 25 лет", "Мне 20 лет", "Ей 30 лет"],
        question: "Сколько лет?",
        qa: { q: "Сколько лет твоему брату?", a: "Моему брату двадцать лет." },
      },
      {
        title: "к: movement toward someone",
        explanation:
          "The preposition к + dative means 'toward / to someone's place': Завтра я иду к врачу (Tomorrow I am going to the doctor). It indicates approaching a person.",
        examples: ["Я иду к врачу", "Мы идём к друзьям", "Он подошёл к окну"],
        question: "К кому?",
        qa: { q: "К кому ты идёшь?", a: "Я иду к врачу." },
      },
      {
        title: "по: along, distribution and professions",
        explanation:
          "The preposition по + dative indicates movement along (where) or distribution (to each one). It is also used for professions/nationalities: Кто вы по профессии? and with media: по радио, по телефону.",
        examples: ["Мы гуляем по парку", "по одному", "Кто вы по профессии?", "по радио"],
        question: "По чему?",
        qa: { q: "По чему вы гуляете?", a: "Мы гуляем по парку." },
      },
      {
        title: "Irregular dative forms",
        explanation:
          "Some nouns have an irregular dative: мать → матери, дочь → дочери, отец → отцу. Neuter nouns in -мя form the dative in -ени: имя → имени, время → времени. In the plural: дети → детям, люди → людям.",
        examples: ["мать → матери", "дочь → дочери", "отец → отцу", "имя → имени", "дети → детям", "люди → людям"],
      },
      {
        title: "Spelling rule: и, у, а after г, к, х, ж, ч, ш, щ",
        explanation:
          "After г, к, х, ж, ч, ш, щ you never write ы, ю, я; you write и, у, а instead. That is why the dative of книга is книге (not книгье) and of врач is врачу.",
        examples: ["книга → книге", "врач → врачу", "карандаш → карандашу"],
      },
    ],
  },
  accusative: {
    name: "Accusative Case",
    short: "Direct object",
    questions: [
      { ru: "Кого?", en: "Whom?" },
      { ru: "Что?", en: "What?" },
      { ru: "Куда?", en: "Where to?" },
      { ru: "Когда?", en: "When? (days of week)" },
      { ru: "Во что?", en: "What? (games/sports)" },
    ],
    uses: [
      {
        title: "Direct object (what / whom)",
        explanation:
          "Marks the direct object of transitive verbs (what is done or to whom). Animate → like genitive; inanimate → like nominative.",
        example: {
          ru: "Я читаю книгу.",
          en: "I read a book.",
          highlight: ["книгу"],
        },
      },
      {
        title: "Direction / destination of movement",
        explanation:
          "With prepositions «в» (to / into) and «на» (to / onto) it indicates the place one goes to (answer: to where?).",
        example: {
          ru: "Я иду в школу.",
          en: "I am going to school.",
          highlight: ["в", "школу"],
        },
      },
      {
        title: "Duration of time",
        explanation:
          "With certain time expressions (all week, all day) the noun is in the accusative.",
        example: {
          ru: "Я работал всю неделю.",
          en: "I worked all week.",
          highlight: ["всю", "неделю"],
        },
      },
      {
        title: "With «на» for a time period",
        explanation:
          "«на + accusative» indicates the period during which something is done or reserved (for how long).",
        example: {
          ru: "Я взял книгу на неделю.",
          en: "I took the book for a week.",
          highlight: ["на", "неделю"],
        },
      },
      {
        title: "Animate accusative = genitive",
        explanation:
          "For animate masculine nouns (people and animals), the accusative is the same as the genitive: студент → студента, друг → друга. For inanimates, the accusative equals the nominative: стол → стол, фильм → фильм.",
        example: {
          ru: "Я вижу друга.",
          en: "I see a friend. (друг → друга, like the genitive)",
          highlight: ["друга"],
        },
      },
      {
        title: "«в» vs «на» for direction",
        explanation:
          "With «в» we indicate entry into an enclosed space (в школу, в магазин, в театр). With «на» we use activities, events, open places or conceptually «open» places: на урок, на концерт, на выставку, на почту, на вокзал, на факультет.",
        example: {
          ru: "Студенты идут на выставку.",
          en: "The students are going to the exhibition.",
          highlight: ["на", "выставку"],
        },
      },
    ],
    exampleSentences: [
      { ru: "Она читает газету.", en: "She reads the newspaper.", highlight: ["газету"], tag: { es: "Obj. directo", en: "Direct obj" } },
      { ru: "Я люблю музыку.", en: "I love music.", highlight: ["музыку"], tag: { es: "Obj. directo", en: "Direct obj" } },
      { ru: "Он знает русский язык.", en: "He knows Russian.", highlight: ["язык"], tag: { es: "Obj. directo", en: "Direct obj" } },
      { ru: "Студенты слушают преподавателя.", en: "The students listen to the teacher.", highlight: ["преподавателя"], tag: { es: "Animado", en: "Animate" } },
      { ru: "Я иду в школу.", en: "I am going to school.", highlight: ["в", "школу"], tag: { es: "Dirección «в»", en: "Direction «в»" } },
      { ru: "Летом мы едем на море.", en: "In summer we go to the sea.", highlight: ["на", "море"], tag: { es: "Dirección «на»", en: "Direction «на»" } },
      { ru: "Студенты идут на выставку.", en: "The students are going to the exhibition.", highlight: ["на", "выставку"], tag: { es: "«на» actividad", en: "«на» activity" } },
      { ru: "Я работал всю неделю.", en: "I worked all week.", highlight: ["всю", "неделю"], tag: { es: "Duración", en: "Duration" } },
      { ru: "В понедельник мы идём в кино.", en: "On Monday we go to the cinema.", highlight: ["В", "понедельник"], tag: { es: "Días semana", en: "Days of week" } },
      { ru: "Меня зовут Анна.", en: "My name is Anna.", highlight: ["Меня", "Анна"], tag: { es: "меня зовут", en: "меня зовут" } },
      { ru: "Я вижу нового друга.", en: "I see a new friend.", highlight: ["нового", "друга"], tag: { es: "Term. masc anim", en: "End. masc anim" } },
      { ru: "Я вижу новый дом.", en: "I see a new house.", highlight: ["новый", "дом"], tag: { es: "Term. masc inanim", en: "End. masc inanim" } },
      { ru: "Я покупаю новую книгу.", en: "I buy a new book.", highlight: ["новую", "книгу"], tag: { es: "Term. fem", en: "End. fem" } },
      { ru: "Я вижу новое окно.", en: "I see a new window.", highlight: ["новое", "окно"], tag: { es: "Term. neutro", en: "End. neuter" } },
      { ru: "Я знаю этих студентов.", en: "I know these students.", highlight: ["этих", "студентов"], tag: { es: "Plural anim", en: "Plural anim" } },
      { ru: "Я знаю его.", en: "I know him.", highlight: ["его"], tag: { es: "Pronombre", en: "Pronoun" } },
    ],
    adjectiveEndings: [
      { type: "Masc hard animate (ый/ой)", singular: "-ого", exampleAdj: "новый", exampleNoun: "друг", combined: "нового друга" },
      { type: "Masc soft animate (ий)", singular: "-его", exampleAdj: "синий", exampleNoun: "карандаш", combined: "синего карандаша" },
      { type: "Masc inanimate (= nom.)", singular: "= nom.", exampleAdj: "новый", exampleNoun: "дом", combined: "новый дом" },
      { type: "Fem hard (ая)", singular: "-ую", exampleAdj: "новая", exampleNoun: "книга", combined: "новую книгу" },
      { type: "Fem soft (яя)", singular: "-юю", exampleAdj: "синяя", exampleNoun: "дверь", combined: "синюю дверь" },
      { type: "Neut (= nom.)", singular: "= nom.", exampleAdj: "новое", exampleNoun: "окно", combined: "новое окно" },
      { type: "Plural hard animate (ые)", singular: "-ых", exampleAdj: "новые", exampleNoun: "клиенты", combined: "новых клиентов" },
      { type: "Plural soft animate (ие)", singular: "-их", exampleAdj: "большие", exampleNoun: "герои", combined: "больших героев" },
    ],
    pronounTable: [
      { type: "Personal", pronoun: "я", form: "меня", translation: "me" },
      { type: "Personal", pronoun: "ты", form: "тебя", translation: "you (sg.)" },
      { type: "Personal", pronoun: "он", form: "его", translation: "him" },
      { type: "Personal", pronoun: "она", form: "её", translation: "her" },
      { type: "Personal", pronoun: "оно", form: "его", translation: "it" },
      { type: "Personal", pronoun: "мы", form: "нас", translation: "us" },
      { type: "Personal", pronoun: "вы", form: "вас", translation: "you (pl./formal)" },
      { type: "Personal", pronoun: "они", form: "их", translation: "them" },
      { type: "Possessive", pronoun: "мой / моя", form: "мой / мою (anim: моего)", translation: "my" },
      { type: "Possessive", pronoun: "твой / твоя", form: "твой / твою (anim: твоего)", translation: "your (sg.)" },
      { type: "Possessive", pronoun: "его", form: "его", translation: "his" },
      { type: "Possessive", pronoun: "её", form: "её", translation: "her" },
      { type: "Possessive", pronoun: "его", form: "его", translation: "its" },
      { type: "Possessive", pronoun: "наш / наша", form: "наш / нашу (anim: нашего)", translation: "our" },
      { type: "Possessive", pronoun: "ваш / ваша", form: "ваш / вашу (anim: вашего)", translation: "your (pl./formal)" },
      { type: "Possessive", pronoun: "их", form: "их", translation: "their" },
    ],
    specialRules: [
      {
        title: "Direct object: the direct object goes in accusative",
        explanation:
          "The direct object of a transitive verb (what is done or to whom) goes in the accusative: читать книгу (to read a book), любить музыку (to love music), знать русский язык (to know Russian).",
        examples: ["читать книгу", "любить музыку", "знать русский язык"],
        question: "Кого? / Что?",
        qa: { q: "Что ты читаешь?", a: "Я читаю книгу." },
      },
      {
        title: "Direction: «в» / «на» + accusative",
        explanation:
          "With the prepositions «в» (to / into) and «на» (to / onto) the accusative indicates the place one goes to: в школу (to school), на концерт (to a concert), на выставку (to an exhibition).",
        examples: ["в школу", "на концерт", "на выставку", "на почту"],
        question: "Куда?",
        qa: { q: "Куда ты идёшь?", a: "Я иду в школу." },
      },
      {
        title: "меня зовут (my name is) uses accusative",
        explanation:
          "The construction меня зовут (my name is) uses accusative because меня is the direct object of the verb звать (to call): Меня зовут Анна = literally: They call me Anna.",
        examples: ["Меня зовут Анна", "Как тебя зовут?", "Его зовут Иван"],
        question: "Кого?",
        qa: { q: "Кого зовут Анна?", a: "Меня зовут Анна." },
      },
      {
        title: "Days of the week in accusative",
        explanation:
          "Days of the week are used in accusative with the preposition в / во: в понедельник (on Monday), во вторник (on Tuesday), в среду (on Wednesday), в четверг (on Thursday), в пятницу (on Friday), в субботу (on Saturday), в воскресенье (on Sunday).",
        examples: ["в понедельник", "во вторник", "в среду", "в пятницу", "в воскресенье"],
        question: "Когда?",
        qa: { q: "Когда мы идём в кино?", a: "В субботу." },
      },
      {
        title: "Animate vs inanimate in masculine",
        explanation:
          "Animate masculine nouns (people and animals) and their adjectives take the genitive form in accusative. Inanimate masculines stay in nominative: Я вижу нового друга (friend, animate) vs Я вижу новый дом (house, inanimate).",
        examples: ["нового друга (anim)", "новый дом (inanim)", "синего карандаша (anim)"],
      },
      {
        title: "Animate accusative plural from the singular",
        explanation:
          "The accusative plural of animate nouns is formed from the nominative SINGULAR of the noun, not the plural: студент → студентов (not estudiante→estudiantes).",
        examples: ["студент → студентов", "друг → друзей", "герой → героев"],
      },
      {
        title: "Masculine plural in -ей after sibilants",
        explanation:
          "When a masculine noun ends in ж, ч, ш, щ, the accusative plural takes -ей instead of -ов: врач → врачей, нож → ножей, товарищ → товарищей.",
        examples: ["врач → врачей", "нож → ножей", "товарищ → товарищей"],
      },
      {
        title: "Feminine animate plural: inserting о / е",
        explanation:
          "For the feminine animate accusative plural you remove the final -а. If a consonant cluster appears, you insert о or е: девушка → девушек, студентка → студенток.",
        examples: ["девушка → девушек", "студентка → студенток", "учительница → учительниц"],
      },
      {
        title: "Third-person pronouns after a preposition",
        explanation:
          "The third-person pronouns его, её, их become него, неё, них after a preposition: на него (toward him), у неё (at her place), с ними (with them).",
        examples: ["на него", "у неё", "с ними", "к ним"],
      },
    ],
  },
  instrumental: {
    name: "Instrumental Case",
    short: "Means, instrument, company",
    questions: [
      { ru: "Кем?", en: "With whom? / As what?" },
      { ru: "Чем?", en: "With what?" },
      { ru: "С кем?", en: "With whom? (with «с»)" },
      { ru: "С чем?", en: "With what? (with «с»)" },
      { ru: "Когда?", en: "When? (seasons, times of day)" },
    ],
    uses: [
      {
        title: "Instrument or means (with what)",
        explanation:
          "Indicates with which tool or means the action is performed. Equivalent to «with» in English.",
        example: {
          ru: "Я пишу ручкой.",
          en: "I write with a pen.",
          highlight: ["ручкой"],
        },
      },
      {
        title: "Company (with whom)",
        explanation:
          "With the preposition «с» (with) it indicates with whom the action is done.",
        example: {
          ru: "Я ужинаю с другом.",
          en: "I have dinner with a friend.",
          highlight: ["с", "другом"],
        },
      },
      {
        title: "Predicate with «быть» in past/future",
        explanation:
          "In past and future, the verb «быть» (to be) governs the instrumental for the nominal predicate.",
        example: {
          ru: "Он был студентом.",
          en: "He was a student.",
          highlight: ["был", "студентом"],
        },
      },
      {
        title: "Profession with «работать» and «быть»",
        explanation:
          "After «работать» (to work as) and with «быть» (to be of profession), the profession is in the instrumental.",
        example: {
          ru: "Моя мама работает врачом.",
          en: "My mom works as a doctor.",
          highlight: ["врачом"],
        },
      },
      {
        title: "Spelling rule: -ем/-ей after hushers",
        explanation:
          "After ж, ч, ш, щ, ц the endings -ом/-ой become -ем/-ей when unstressed: товарищ → товарищем, задача → задачей, площадь → площадью. When the ending is stressed, -ом/-ой is kept: врач → врачом, свеча → свечой.",
        example: {
          ru: "Преподаватель доволен товарищем.",
          en: "The teacher is happy with the classmate.",
          highlight: ["товарищем"],
        },
      },
      {
        title: "Irregular plurals in the instrumental",
        explanation:
          "Some nouns have an irregular instrumental plural: дети → детьми, люди → людьми, дочь → дочерьми, мать → матерями, имя → именами, время → временами.",
        example: {
          ru: "Мать гуляет с детьми.",
          en: "The mother walks with the children. (дети → детьми)",
          highlight: ["детьми"],
        },
      },
    ],
    exampleSentences: [
      { ru: "Я ем суп ложкой.", en: "I eat soup with a spoon.", highlight: ["ложкой"], tag: { es: "Instrumento", en: "Instrument" } },
      { ru: "Я пишу ручкой.", en: "I write with a pen.", highlight: ["ручкой"], tag: { es: "Instrumento", en: "Instrument" } },
      { ru: "Антон разговаривает с учителем.", en: "Anton talks with the teacher.", highlight: ["с", "учителем"], tag: { es: "Compañía «с»", en: "Company «с»" } },
      { ru: "Дети идут в школу с мамой.", en: "The children go to school with mom.", highlight: ["с", "мамой"], tag: { es: "Compañía «с»", en: "Company «с»" } },
      { ru: "Мой дедушка был инженером.", en: "My grandpa was an engineer.", highlight: ["инженером"], tag: { es: "Predicado", en: "Predicate" } },
      { ru: "Мама работает врачом.", en: "Mom works as a doctor.", highlight: ["врачом"], tag: { es: "Profesión", en: "Profession" } },
      { ru: "Самолёт летит над городом.", en: "The plane flies over the city.", highlight: ["над", "городом"], tag: { es: "Preposición", en: "Preposition" } },
      { ru: "Книга лежит под столом.", en: "The book lies under the table.", highlight: ["под", "столом"], tag: { es: "Preposición", en: "Preposition" } },
      { ru: "Я люблю гулять летом.", en: "I like to walk in summer.", highlight: ["летом"], tag: { es: "Estaciones", en: "Seasons" } },
      { ru: "Я пишу новым карандашом.", en: "I write with a new pencil.", highlight: ["новым", "карандашом"], tag: { es: "Term. masc", en: "End. masc" } },
      { ru: "Антон разговаривает с новой подругой.", en: "Anton talks with a new (female) friend.", highlight: ["новой", "подругой"], tag: { es: "Term. fem", en: "End. fem" } },
      { ru: "Я любуюсь синим морем.", en: "I admire the blue sea.", highlight: ["синим", "морем"], tag: { es: "Term. neutro", en: "End. neuter" } },
      { ru: "Я разговариваю с новыми студентами.", en: "I talk with new students.", highlight: ["новыми", "студентами"], tag: { es: "Plural", en: "Plural" } },
      { ru: "Мать гуляет с детьми.", en: "The mother walks with the children.", highlight: ["детьми"], tag: { es: "Irregular", en: "Irregular" } },
      { ru: "Я ужинаю с тобой.", en: "I have dinner with you.", highlight: ["с", "тобой"], tag: { es: "Pronombre", en: "Pronoun" } },
      { ru: "Я ем с тётей.", en: "I eat with my aunt.", highlight: ["тётей"], tag: { es: "Regla е", en: "Rule е" } },
    ],
    adjectiveEndings: [
      { type: "Masc hard (ый/ой)", singular: "-ым", exampleAdj: "новый", exampleNoun: "друг", combined: "новым другом" },
      { type: "Masc soft (ий)", singular: "-им", exampleAdj: "синий", exampleNoun: "карандаш", combined: "синим карандашом" },
      { type: "Fem hard (ая)", singular: "-ой", exampleAdj: "новая", exampleNoun: "подруга", combined: "новой подругой" },
      { type: "Fem soft (яя)", singular: "-ей", exampleAdj: "синяя", exampleNoun: "дверь", combined: "синей дверью" },
      { type: "Neut hard (ое)", singular: "-ым", exampleAdj: "новое", exampleNoun: "окно", combined: "новым окном" },
      { type: "Neut soft (ее)", singular: "-им", exampleAdj: "синее", exampleNoun: "море", combined: "синим морем" },
      { type: "Plural hard (ые)", singular: "-ыми", exampleAdj: "новые", exampleNoun: "клиенты", combined: "новыми клиентами" },
      { type: "Plural soft (ие)", singular: "-ими", exampleAdj: "большие", exampleNoun: "моря", combined: "большими морями" },
    ],
    pronounTable: [
      { type: "Personal", pronoun: "я", form: "мной", translation: "with me / by me" },
      { type: "Personal", pronoun: "ты", form: "тобой", translation: "with you / by you" },
      { type: "Personal", pronoun: "он", form: "им", translation: "with him" },
      { type: "Personal", pronoun: "она", form: "ей", translation: "with her" },
      { type: "Personal", pronoun: "оно", form: "им", translation: "with it" },
      { type: "Personal", pronoun: "мы", form: "нами", translation: "with us" },
      { type: "Personal", pronoun: "вы", form: "вами", translation: "with you (pl./formal)" },
      { type: "Personal", pronoun: "они", form: "ими", translation: "with them" },
      { type: "Possessive", pronoun: "мой / моя", form: "моим / моей", translation: "my" },
      { type: "Possessive", pronoun: "твой / твоя", form: "твоим / твоей", translation: "your (sg.)" },
      { type: "Possessive", pronoun: "его", form: "его", translation: "his" },
      { type: "Possessive", pronoun: "её", form: "её", translation: "her" },
      { type: "Possessive", pronoun: "его", form: "его", translation: "its" },
      { type: "Possessive", pronoun: "наш / наша", form: "нашим / нашей", translation: "our" },
      { type: "Possessive", pronoun: "ваш / ваша", form: "вашим / вашей", translation: "your (pl./formal)" },
      { type: "Possessive", pronoun: "их", form: "их", translation: "their" },
    ],
    specialRules: [
      {
        title: "Instrument or means: the instrument goes in instrumental",
        explanation:
          "The instrument or means with which the action is performed goes in the instrumental, with no preposition: писать ручкой (to write with a pen), есть суп ложкой (to eat soup with a spoon), резать ножом (to cut with a knife).",
        examples: ["писать ручкой", "есть суп ложкой", "резать ножом"],
        question: "Чем?",
        qa: { q: "Чем ты пишешь?", a: "Я пишу ручкой." },
      },
      {
        title: "с (with) for company, no preposition for instrument",
        explanation:
          "The preposition с is used for company (with whom), not for instruments: Я ем суп ложкой (instrument, no preposition) vs Я иду с другом (company, with preposition).",
        examples: ["ложкой (instrument)", "с другом (company)", "ручкой (instrument)", "с мамой (company)"],
        question: "С кем? / Чем?",
        qa: { q: "С кем ты ужинаешь?", a: "Я ужинаю с другом." },
      },
      {
        title: "Verbs that take instrumental",
        explanation:
          "Verbs such as быть (to be, in past/future), стать (to become), работать (to work as), заниматься (to be engaged in), интересоваться (to be interested in), гордиться (to be proud of), пользоваться (to use) require the predicate in instrumental.",
        examples: ["был студентом", "работает врачом", "интересуется музыкой", "гордится сыном"],
        question: "Кем? / Чем?",
        qa: { q: "Кем работает твоя мама?", a: "Моя мама работает врачом." },
      },
      {
        title: "«С кем?» — pronouns with «с / со» (Sputnik, Lesson 21)",
        explanation:
          "With the preposition «с» (with) personal pronouns take the instrumental form. Before «мной» the preposition is reinforced to «со» for euphony: со мной (not *с мной). Full paradigm marked in the book with «Запомните!»: я → со мной, ты → с тобой, он → с ним, она → с ней, мы → с нами, вы → с вами, они → с ними. The question is «С кем?» (with whom?).",
        examples: ["со мной (with me)", "с тобой (with you)", "с ним (with him)", "с ней (with her)", "с нами (with us)", "с вами (with you pl.)", "с ними (with them)"],
        question: "С кем?",
        qa: { q: "С кем ты разговариваешь?", a: "Я разговариваю с учителем." },
      },
      {
        title: "Seasons of the year in instrumental",
        explanation:
          "Seasons are used in instrumental to indicate when: зимой (in winter), весной (in spring), летом (in summer), осенью (in autumn).",
        examples: ["зимой", "весной", "летом", "осенью"],
        question: "Когда?",
        qa: { q: "Когда ты любишь гулять?", a: "Я люблю гулять летом." },
      },
      {
        title: "Prepositions taking instrumental",
        explanation:
          "The prepositions под (under), над (above), перед (before / in front of), за (behind), рядом с (next to), между (between) require instrumental.",
        examples: ["под столом", "над городом", "перед домом", "за углом", "рядом с мамой", "между ними"],
        question: "Где?",
        qa: { q: "Где летит самолёт?", a: "Самолёт летит над городом." },
      },
      {
        title: "Irregular instrumental forms",
        explanation:
          "Some nouns have an irregular instrumental: мать → матерью, дочь → дочерью, отец → отцом, ребёнок → ребёнком. The plurals: дети → детьми, люди → людьми, дочери → дочерьми.",
        examples: ["мать → матерью", "дочь → дочерью", "отец → отцом", "дети → детьми"],
      },
      {
        title: "Spelling rule: и, у, а after г, к, х, ж, ч, ш, щ",
        explanation:
          "After г, к, х, ж, ч, ш, щ you never write ы, ю, я; you write и, у, а instead. That is why the instrumental of книга is книгой (not книгёй) and of карандаш is карандашом.",
        examples: ["книга → книгой", "карандаш → карандашом", "нож → ножом"],
      },
      {
        title: "Spelling rule: unstressed е after sibilants",
        explanation:
          "After ж, ч, ш, щ, ц you never write an unstressed о; you write е: с курицей (not с курицой), с тётей (not с тётой). If the о is stressed, it is kept: врачом, свечой.",
        examples: ["с курицей", "с тётей", "перед отцом", "врачом (stressed)"],
      },
    ],
  },
  prepositional: {
    name: "Prepositional Case",
    short: "Location, topic (with preposition)",
    questions: [
      { ru: "О ком?", en: "About whom?" },
      { ru: "О чём?", en: "About what?" },
      { ru: "Где?", en: "Where?" },
      { ru: "На чём?", en: "On/by what? (transport/instruments)" },
      { ru: "Когда?", en: "When? (months, time expressions)" },
    ],
    uses: [
      {
        title: "Location: where? (with «в» or «на»)",
        explanation:
          "Indicates the place where something happens. Always with the preposition «в» (in) or «на» (in / on).",
        example: {
          ru: "Книга лежит на столе.",
          en: "The book is on the table.",
          highlight: ["на", "столе"],
        },
      },
      {
        title: "Topic: about what? (with «о» / «об»)",
        explanation:
          "Indicates the topic being talked about, thought of or written. Prepositions: «о» / «об» (about).",
        example: {
          ru: "Мы говорим о фильме.",
          en: "We are talking about the movie.",
          highlight: ["о", "фильме"],
        },
      },
      {
        title: "Means of transport (with «на»)",
        explanation:
          "«На + prepositional» indicates the means of transport one travels by.",
        example: {
          ru: "Мы едем на автобусе.",
          en: "We travel by bus.",
          highlight: ["на", "автобусе"],
        },
      },
      {
        title: "Musical instrument (with «на»)",
        explanation:
          "To say «to play an instrument»: «играть на + prepositional».",
        example: {
          ru: "Она играет на пианино.",
          en: "She plays the piano.",
          highlight: ["на", "пианино"],
        },
      },
      {
        title: "«в» vs «на» for location",
        explanation:
          "«в» is used for enclosed spaces (в школе, в магазине, в театре, в библиотеке). «на» is used for open places or surfaces (на улице, на площади, на столе), for activities (на уроке, на экзамене, на концерте, на работе) and for certain places: на почте, на вокзале, на факультете, на заводе.",
        example: {
          ru: "Студенты на уроке.",
          en: "The students are in class.",
          highlight: ["на", "уроке"],
        },
      },
      {
        title: "Neuter nouns in -мя",
        explanation:
          "Neuter nouns ending in -мя (имя, время, имя) take the prepositional in -ени: имя → имени, время → времени. Irregular plurals too: друзья → друзьях, братья → братьях.",
        example: {
          ru: "Я думаю о времени.",
          en: "I think about time. (время → времени)",
          highlight: ["о", "времени"],
        },
      },
    ],
    exampleSentences: [
      { ru: "Я живу в Москве.", en: "I live in Moscow.", highlight: ["в", "Москве"], tag: { es: "Lugar «в»", en: "Location «в»" } },
      { ru: "Книга на полке.", en: "The book is on the shelf.", highlight: ["на", "полке"], tag: { es: "Lugar «на»", en: "Location «на»" } },
      { ru: "Она думает о лете.", en: "She thinks about summer.", highlight: ["о", "лете"], tag: { es: "Tema «о»", en: "Topic «о»" } },
      { ru: "Мы говорим о фильме.", en: "We are talking about the movie.", highlight: ["о", "фильме"], tag: { es: "Tema «о»", en: "Topic «о»" } },
      { ru: "Мы думаем об отце.", en: "We think about the father.", highlight: ["об", "отце"], tag: { es: "Tema «об»", en: "Topic «об»" } },
      { ru: "Он думает обо мне.", en: "He thinks about me.", highlight: ["обо", "мне"], tag: { es: "Tema «обо»", en: "Topic «обо»" } },
      { ru: "Мы едем на автобусе.", en: "We travel by bus.", highlight: ["на", "автобусе"], tag: { es: "Transporte", en: "Transport" } },
      { ru: "Она играет на пианино.", en: "She plays the piano.", highlight: ["на", "пианино"], tag: { es: "Instrumento", en: "Instrument" } },
      { ru: "Я гуляю в лесу.", en: "I walk in the forest.", highlight: ["в", "лесу"], tag: { es: "Doble -у", en: "Double -у" } },
      { ru: "Мы говорим о лесе.", en: "We talk about the forest.", highlight: ["о", "лесе"], tag: { es: "Doble -е", en: "Double -е" } },
      { ru: "Я думаю о новом друге.", en: "I think about a new friend.", highlight: ["о", "новом", "друге"], tag: { es: "Term. masc", en: "End. masc" } },
      { ru: "Я думаю о новой книге.", en: "I think about a new book.", highlight: ["о", "новой", "книге"], tag: { es: "Term. fem", en: "End. fem" } },
      { ru: "Цветы в новом окне.", en: "Flowers in a new window.", highlight: ["в", "новом", "окне"], tag: { es: "Term. neutro", en: "End. neuter" } },
      { ru: "Мы говорим о старых книгах.", en: "We talk about old books.", highlight: ["о", "старых", "книгах"], tag: { es: "Plural", en: "Plural" } },
      { ru: "Я думаю о времени.", en: "I think about time.", highlight: ["о", "времени"], tag: { es: "Term. -мя", en: "End. -мя" } },
      { ru: "Они говорят о нём.", en: "They talk about him.", highlight: ["о", "нём"], tag: { es: "Pronombre", en: "Pronoun" } },
    ],
    adjectiveEndings: [
      { type: "Masc hard (ый/ой)", singular: "-ом", exampleAdj: "новый", exampleNoun: "дом", combined: "в новом доме" },
      { type: "Masc soft (ий)", singular: "-ем", exampleAdj: "синий", exampleNoun: "карандаш", combined: "о синем карандаше" },
      { type: "Fem hard (ая)", singular: "-ой", exampleAdj: "новая", exampleNoun: "книга", combined: "о новой книге" },
      { type: "Fem soft (яя)", singular: "-ей", exampleAdj: "синяя", exampleNoun: "дверь", combined: "о синей двери" },
      { type: "Neut hard (ое)", singular: "-ом", exampleAdj: "новое", exampleNoun: "окно", combined: "в новом окне" },
      { type: "Neut soft (ее)", singular: "-ем", exampleAdj: "синее", exampleNoun: "море", combined: "в синем море" },
      { type: "Plural hard (ые)", singular: "-ых", exampleAdj: "старый", exampleNoun: "книги", combined: "о старых книгах" },
      { type: "Plural soft (ие)", singular: "-их", exampleAdj: "большой", exampleNoun: "моря", combined: "о больших морях" },
    ],
    pronounTable: [
      { type: "Personal", pronoun: "я", form: "мне", translation: "about me / in me" },
      { type: "Personal", pronoun: "ты", form: "тебе", translation: "about you / in you" },
      { type: "Personal", pronoun: "он", form: "нём", translation: "about him / in him" },
      { type: "Personal", pronoun: "она", form: "ней", translation: "about her / in her" },
      { type: "Personal", pronoun: "оно", form: "нём", translation: "about it" },
      { type: "Personal", pronoun: "мы", form: "нас", translation: "about us" },
      { type: "Personal", pronoun: "вы", form: "вас", translation: "about you (pl./formal)" },
      { type: "Personal", pronoun: "они", form: "них", translation: "about them" },
      { type: "Possessive", pronoun: "мой / моя", form: "моём / моей", translation: "my" },
      { type: "Possessive", pronoun: "твой / твоя", form: "твоём / твоей", translation: "your (sg.)" },
      { type: "Possessive", pronoun: "его", form: "его", translation: "his" },
      { type: "Possessive", pronoun: "её", form: "её", translation: "her" },
      { type: "Possessive", pronoun: "его", form: "его", translation: "its" },
      { type: "Possessive", pronoun: "наш / наша", form: "нашем / нашей", translation: "our" },
      { type: "Possessive", pronoun: "ваш / ваша", form: "вашем / вашей", translation: "your (pl./formal)" },
      { type: "Possessive", pronoun: "их", form: "их", translation: "their" },
    ],
    specialRules: [
      {
        title: "Location: «в» / «на» + prepositional",
        explanation:
          "To indicate where something happens you use «в» (in) or «на» (in / on) + prepositional: в Москве (in Moscow), на уроке (in class), на столе (on the table), в магазине (in the store).",
        examples: ["в Москве", "на уроке", "на столе", "в магазине"],
        question: "Где?",
        qa: { q: "Где ты живёшь?", a: "Я живу в Москве." },
      },
      {
        title: "Topic: «о» / «об» + prepositional",
        explanation:
          "To indicate the topic being talked about, thought of or written you use «о» / «об» + prepositional: о фильме (about the movie), об отце (about the father), о музыке (about music).",
        examples: ["о фильме", "об отце", "о музыке", "обо мне"],
        question: "О ком? / О чём?",
        qa: { q: "О чём вы говорите?", a: "Мы говорим о фильме." },
      },
      {
        title: "Transport and instrument: «на» + prepositional",
        explanation:
          "To indicate the means of transport one travels by or the instrument one plays you use «на» + prepositional: на автобусе (by bus), на поезде (by train), играть на пианино (to play the piano).",
        examples: ["на автобусе", "на поезде", "играть на пианино", "на гитаре"],
        question: "На чём?",
        qa: { q: "На чём вы едете?", a: "Мы едем на автобусе." },
      },
      {
        title: "Double masculine prepositional: -е (topic) / -у (place)",
        explanation:
          "Some masculine nouns have two prepositional forms: the regular (-е) for the topic (о чём?) and the irregular (-у) for the place (где?): лес → в лесу (where?) but о лесе (about what?).",
        examples: ["лес → в лесу / о лесе", "сад → в саду / о саде", "мост → на мосту / о мосте", "пол → на полу / о поле", "шкаф → в шкафу / о шкафе", "берег → на берегу / о береге", "порт → в порту / о порте", "год → в году / о годе", "снег → в снегу / о снеге", "угол → в углу / об угле"],
        question: "Где? / О чём?",
        qa: { q: "Где ты гуляешь?", a: "Я гуляю в лесу." },
      },
      {
        title: "Irregular plurals in prepositional",
        explanation:
          "Some plurals have an irregular prepositional form: друзья → друзьях, братья → братьях, сыновья → сыновьях, дети → детях, люди → людях, дочери → дочерях, матери → матерях.",
        examples: ["друзья → друзьях", "братья → братьях", "дети → детях", "люди → людях"],
      },
      {
        title: "Prepositional plural from the SINGULAR nominative",
        explanation:
          "The prepositional plural of nouns is formed from the nominative SINGULAR, not the plural: книга → о книгах (not from книг), стол → о столах, окно → об окнах.",
        examples: ["книга → о книгах", "стол → о столах", "окно → об окнах"],
      },
      {
        title: "о changes to об (vowel) and to обо (before мне)",
        explanation:
          "The preposition о changes to об before a vowel: об экономике (about the economy), об отце (about the father). And it changes to обо before the pronoun мне: обо мне (about me).",
        examples: ["об экономике", "об отце", "об артисте", "обо мне"],
      },
      {
        title: "Spelling rule: и, у, а after г, к, х, ж, ч, ш, щ",
        explanation:
          "After г, к, х, ж, ч, ш, щ you never write ы, ю, я; you write и, у, а instead. That is why the prepositional of книга is книге (not книгье) and of карандаш is карандаше.",
        examples: ["книга → книге", "карандаш → карандаше", "площадь → площади"],
      },
      {
        title: "Spelling rule: unstressed е after sibilants",
        explanation:
          "After ж, ч, ш, щ, ц you never write an unstressed о; you write е: о товарище (not о товарищо), на площади (not на площады).",
        examples: ["о товарище", "на площади", "в роще"],
      },
    ],
  },
};

// --- Vocabulario: traducción al inglés ---
export const VOCAB_EN: Record<string, string> = {
  v1: "student (university)",
  v2: "teacher (university)",
  v3: "friend (male)",
  v4: "mom",
  v5: "sister",
  v6: "grandma",
  v7: "book",
  v8: "notebook",
  v9: "dictionary",
  v10: "pen",
  v11: "class / lesson",
  v12: "word",
  v13: "Moscow",
  v14: "school",
  v15: "city",
  v16: "house / building",
  v17: "classroom (university)",
  v18: "bread",
  v19: "soup",
  v20: "coffee",
  v21: "week",
  v22: "summer",
  v23: "time",
  v24: "doctor",
  v25: "engineer",
  v26: "journalist",
  v27: "teacher (university)",
  v28: "economist",
  v29: "lawyer",
  v30: "programmer",
  v31: "businessman",
  v32: "dad",
  v33: "grandpa",
  v34: "aunt",
  v35: "uncle",
  v36: "son",
  v37: "daughter",
  v38: "husband",
  v39: "wife",
  v40: "parents",
  v41: "bus",
  v42: "train",
  v43: "car",
  v44: "subway",
  v45: "tram",
  v46: "taxi",
  v47: "bicycle",
  v48: "airplane",
  v49: "theater",
  v50: "museum",
  v51: "library",
  v52: "restaurant",
  v53: "pharmacy",
  v54: "park",
  v55: "university",
  v56: "station (train)",
  v57: "milk",
  v58: "meat",
  v59: "cheese",
  v60: "tea",
  v61: "juice",
  v62: "apple",
  v63: "cake / tart",
  v64: "morning",
  v65: "evening",
  v66: "day",
  v67: "winter",
  v68: "spring",
  v69: "magazine",
  v70: "newspaper",
  v71: "letter",
  v72: "pencil",
  v73: "notebook",
  v74: "dog",
  v75: "cat",
  // New vocab v76-v135
  v76: "Monday", v77: "Tuesday", v78: "Wednesday", v79: "Thursday",
  v80: "Friday", v81: "Saturday", v82: "Sunday",
  v83: "January", v84: "February", v85: "March", v86: "April",
  v87: "May", v88: "June", v89: "July", v90: "August",
  v91: "September", v92: "October", v93: "November", v94: "December",
  v95: "winter", v96: "spring", v97: "summer", v98: "autumn",
  v99: "hat / cap", v100: "scarf", v101: "jacket", v102: "coat",
  v103: "gloves", v104: "trousers", v105: "shoes / boots", v106: "dress",
  v107: "train station", v108: "airport", v109: "stadium", v110: "exhibition",
  v111: "club", v112: "boulevard", v113: "square",
  v114: "pelmeni (dumplings)", v115: "borscht (beet soup)", v116: "porridge",
  v117: "ice cream", v118: "candy", v119: "cake",
  v120: "programmer", v121: "businessman", v122: "lawyer", v123: "economist",
  v124: "journalist", v125: "director",
  v126: "pencil", v127: "notebook", v128: "magazine", v129: "newspaper", v130: "encyclopedia",
  v131: "leaf", v132: "tree", v133: "flower", v134: "river", v135: "mountains",
};

// --- Oraciones de práctica: traducción al inglés ---
export const SENTENCES_EN: Record<string, string> = {
  s1: "The student reads the book.",
  s2: "I have no time.",
  s3: "Mom calls grandma.",
  s4: "I write with a pen.",
  s5: "The book is on the table.",
  s6: "It is the student's book.",
  s7: "The brother is twenty years old.",
  s8: "She reads the newspaper.",
  s9: "I have dinner with a friend.",
  s10: "We are talking about the movie.",
  s11: "I live in Moscow.",
  s12: "I am going to school.",
  s13: "My sister is a student.",
  s14: "My grandpa was an engineer.",
  s15: "I am from Spain.",
  s16: "Where do you live?",
  s17: "I live in Moscow.",
  s18: "Where are you going?",
  s19: "I am going to the university.",
  s20: "Where did you arrive from?",
  s21: "I arrived from China.",
  s22: "What are you doing?",
  s23: "I read the newspaper.",
  s24: "Mom is preparing dinner.",
  s25: "Who were you at the theater with?",
  s26: "I was at the theater with Anna.",
  s27: "Who are you calling?",
  s28: "I call mom every day.",
  s29: "What does your dad work as?",
  s30: "My dad works as an engineer.",
  s31: "Who are you thinking about?",
  s32: "I am thinking about mom.",
  s33: "Anton is twenty years old.",
  s34: "I like this city.",
  s35: "What will you do tomorrow?",
  s36: "I will read a book in the evening.",
  s37: "I have no time.",
  s38: "Students study in the library.",
  s39: "We went to Petersburg by train.",
  s40: "My brother needs to buy a ticket.",
  // === Red Kalinka additional sentences ===
  s41: "The students talk about the teachers.",
  s42: "We go to work by tram.",
  s43: "The girl is thinking about her mother.",
  s44: "In December we go on vacation.",
  s45: "The musician plays the guitar.",
  s46: "I love my brother.",
  s47: "Yesterday I saw my friends.",
  s48: "The girl buys a blue skirt.",
  s49: "The tourists go to the museum.",
  s50: "We rode a bicycle all day long.",
  s51: "We give a present to the granddaughter.",
  s52: "Anna helps her sister.",
  s53: "The driver likes the new car.",
  s54: "In the evenings the girl studies Chinese.",
  s55: "Children must not eat sweets.",
  s56: "Soldiers write letters to mothers.",
  s57: "I write with a red pencil.",
  s58: "We were in Moscow in autumn.",
  s59: "Mushrooms grow under the tree.",
  s60: "My sons want to become pilots.",
  s61: "The father is proud of his children.",
  s62: "I don't have a translator.",
  s63: "There was no cinema in the city.",
  s64: "I buy a kilo of cheese.",
  s65: "This is the flat of her younger sister.",
  s66: "He has many friends.",
  s67: "This is a present from our good friend.",
  s68: "There are many big cities in Russia.",
  s69: "After the exam we go to the cinema.",
  s70: "My students are from Italy.",
  // === Red Kalinka · varied questions ===
  s71: "This is my new friend.",
  s72: "How many students are there in the class?",
  s73: "The teacher explains the rule to the student.",
  s74: "Where are you going after class?",
  s75: "Who are you going to the cinema with?",
  s76: "What are you going to Moscow by?",
  s77: "Where do you know this city from?",
  s78: "How old is your sister?",
  s79: "What are you buying in the shop?",
  s80: "What does the teacher write on the board with?",
  s81: "Where do your parents live?",
  s82: "Whose dictionary is this?",
  s83: "Who do you call every day?",
  s84: "Who are you waiting for at the station?",
  s85: "What does your uncle work as?",
  s86: "What are you talking about in class?",
  s87: "Who is your best friend?",
  s88: "How many books are there in the library?",
  s89: "Who needs this book?",
  s90: "The students are going to the exhibition.",
};

// --- Oraciones para ordenar ---
export const ORDERING_EN: Record<string, { es: string; explanation: string }> = {
  o1: { es: "The student reads the book.", explanation: "«книгу» = accusative of «книга» (direct object: what?)." },
  o2: { es: "I have no time.", explanation: "«времени» = genitive of «время» after «нет» (there is no)." },
  o3: { es: "Mom calls grandma.", explanation: "«бабушке» = dative of «бабушка» (indirect object: to whom?)." },
  o4: { es: "I write with a pen.", explanation: "«ручкой» = instrumental of «ручка» (instrument: with what?)." },
  o5: { es: "The book is on the table.", explanation: "«столе» = prepositional of «стол» with «на» (where?)." },
  o6: { es: "She plays the piano.", explanation: "«пианино» with «на» = prepositional (play instrument)." },
  o7: { es: "We travel by bus.", explanation: "«автобусе» = prepositional with «на» (means of transport)." },
  o8: { es: "The brother is twenty years old.", explanation: "«Брату» = dative (age: «to whom» has the years)." },
  o9: { es: "Where do you live?", explanation: "«Где» introduces a location question (prepositional case in the answer)." },
  o10: { es: "I live in Moscow.", explanation: "«Москве» = prepositional with «в» (where?)." },
  o11: { es: "Where are you going?", explanation: "«Куда» introduces a direction question (accusative in the answer)." },
  o12: { es: "I am going to the university.", explanation: "«университет» = accusative with «в» (to where?)." },
  o13: { es: "What are you doing?", explanation: "«Что» asks for the direct object (accusative)." },
  o14: { es: "I read the newspaper.", explanation: "«газету» = accusative of «газета» (direct object)." },
  o15: { es: "I have no time.", explanation: "«времени» = genitive after «нет» (there is no)." },
  o16: { es: "Anton works as an engineer.", explanation: "«инженером» = instrumental with «работать» (work as)." },
  o17: { es: "I was at the theater with Anna.", explanation: "«театре» = prepositional with «в»; «Анной» = instrumental with «с»." },
  o18: { es: "I call mom every day.", explanation: "«маме» = dative of «мама» after «звонить»." },
  o19: { es: "I arrived from China.", explanation: "«Китая» = genitive with «из» (from where)." },
  o20: { es: "I like this city.", explanation: "«Мне» = dative with «нравится» (to me is pleasing)." },
  // === Red Kalinka additional ordering ===
  o21: { es: "The girl buys a blue skirt.", explanation: "«синюю юбку» = accusative with adjective (direct object: what?)." },
  o22: { es: "I draw with a red pencil.", explanation: "«красным карандашом» = instrumental with adjective (instrument: with what?)." },
  o23: { es: "We go on vacation.", explanation: "«отпуск» = accusative with «в» (direction: to where?)." },
  o24: { es: "Grandma tells a tale to the granddaughter.", explanation: "«внучке» = dative of «внучка» (indirect object: to whom?)." },
  o25: { es: "I always sleep before the exam.", explanation: "«перед экзаменом» = instrumental with «перед» (before what)." },
  o26: { es: "The tourists go to the new museum.", explanation: "«новый музей» = accusative with adjective (direction: to where?)." },
  o27: { es: "We help friends do shopping.", explanation: "«друзьям» = dative plural (to whom is help given?)." },
  o28: { es: "Children walk in the park every morning.", explanation: "«парку» = dative with «по»; «каждое утро» = accusative with «каждый» (how often?)." },
  o29: { es: "I cannot translate without a dictionary.", explanation: "«словаря» = genitive of «словарь» with «без» (without what)." },
  o30: { es: "The students are now talking about the new teacher.", explanation: "«о новом преподавателе» = prepositional with adjective (about whom?)." },
  o31: { es: "We go on vacation in December.", explanation: "«в декабре» = prepositional with «в» (month: when?)." },
  o32: { es: "Grandpa tells the grandchildren about life in Russia.", explanation: "«внукам» = dative plural; «о жизни» = prepositional; «в России» = prepositional (where?)." },
  o33: { es: "I buy a present for my younger sister.", explanation: "«для моей младшей сестры» = genitive with adjective and preposition (for whom?)." },
  o34: { es: "After a tasty dinner we always drink tea.", explanation: "«после вкусного ужина» = genitive with adjective and preposition (after what?)." },
  o35: { es: "The father is very proud of his elder son.", explanation: "«своим старшим сыном» = instrumental with adjective (of whom is he proud?)." },
  // === Additional ordering (5-8 words) ===
  o36: { es: "I have no time to rest.", explanation: "«времени» = genitive after «нет» (there is no)." },
  o37: { es: "Grandma told an interesting tale to the granddaughter.", explanation: "«внучке» = dative of «внучка» (indirect object: to whom?)." },
  o38: { es: "In the evening we watched a new Russian film.", explanation: "«новый русский фильм» = accusative with adjectives (direct object: what?)." },
  o39: { es: "Children walk in the park with grandma.", explanation: "«бабушкой» = instrumental with «с» (with whom?)." },
  o40: { es: "The book is on the shelf in the library.", explanation: "«полке» and «библиотеке» = prepositional with «на» and «в» (where?)." },
  o41: { es: "After dinner we always drink tasty tea.", explanation: "«ужина» = genitive with «после» (after what?)." },
  o42: { es: "The teacher asks the students many difficult questions.", explanation: "«студентам» = dative plural (to whom are the questions asked?)." },
  o43: { es: "The tourists want to buy tickets to the museum.", explanation: "«билеты» = accusative (direct object); «в музей» = accusative with «в» (to where?)." },
  o44: { es: "Mom cuts the bread with a sharp kitchen knife.", explanation: "«острым кухонным ножом» = instrumental with adjectives (with what?)." },
  o45: { es: "My friend speaks Russian well about Moscow.", explanation: "«о Москве» = prepositional with «о» (about what?)." },
};

// --- Huecos para completar ---
export const FILL_BLANKS_EN: Record<string, string> = {
  f1: "The student reads the book.",
  f2: "I have no time.",
  f3: "Mom calls grandma.",
  f4: "I write with a pen.",
  f5: "The book is on the table.",
  f6: "It is the student's book.",
  f7: "I live in Moscow.",
  f8: "I am going to school.",
  f9: "We are talking about the movie.",
  f10: "I have dinner with a friend.",
  f11: "I live in Moscow.",
  f12: "I am going to the university.",
  f13: "I arrived from China.",
  f14: "I call mom every day.",
  f15: "Anton works as an engineer.",
  f16: "I am thinking about mom.",
  f17: "I was at the theater with Anna.",
  f18: "Anton is twenty years old.",
  f19: "I like this city.",
  f20: "We went to Petersburg by train.",
  f21: "Students study in the library.",
  f22: "My brother needs to buy a ticket.",
  f23: "I have no time.",
  f24: "I read the newspaper.",
  // === Red Kalinka additional fill blanks ===
  f25: "The students talk about the teachers.",
  f26: "We go to work by tram.",
  f27: "The girl is thinking about her mother.",
  f28: "In December we go on vacation.",
  f29: "The musician plays the guitar.",
  f30: "I love my brother.",
  f31: "The girl buys a blue skirt.",
  f32: "We give a present to the granddaughter.",
  f33: "Anna helps her sister.",
  f34: "I write with a red pencil.",
  f35: "Mushrooms grow under the tree.",
  f36: "My sons want to become pilots.",
  f37: "I don't have a translator.",
  f38: "I buy a kilo of cheese.",
  f39: "My students are from Italy.",
  // === Additional fill blanks (varied cases) ===
  f40: "The Kremlin is in the center of the city.",
  f41: "The tourists bought tickets to the museum.",
  f42: "There are many books on the table.",
  f43: "The teacher asks the student a question.",
  f44: "Children walk in the park with grandma.",
  f45: "The students are sitting in the classroom.",
  f46: "In the evening we watched a new film.",
  f47: "This is my sister's flat.",
  f48: "My brother is twenty years old.",
  f49: "Mom cuts the bread with a knife.",
};

// --- Pares aspectuales: traducción ---
export const ASPECT_PAIRS_EN: Record<string, {
  translation: string;
  exampleNsv: string;
  exampleSv: string;
}> = {
  "читать": {
    translation: "read",
    exampleNsv: "I was reading the book all evening.",
    exampleSv: "I finished the book in one evening.",
  },
  "писать": {
    translation: "write",
    exampleNsv: "He was writing the letter for two hours.",
    exampleSv: "He wrote the letter in one hour.",
  },
  "делать": {
    translation: "do / make",
    exampleNsv: "What were you doing yesterday?",
    exampleSv: "What did you do yesterday?",
  },
  "учить": {
    translation: "study / memorize",
    exampleNsv: "I was studying the words all day.",
    exampleSv: "I memorized all the words.",
  },
  "говорить": {
    translation: "speak / say",
    exampleNsv: "We talked about the movie for a long time.",
    exampleSv: "He told the truth.",
  },
  "есть": {
    translation: "eat",
    exampleNsv: "I was eating soup.",
    exampleSv: "I ate the soup (finished it).",
  },
  "покупать": {
    translation: "buy",
    exampleNsv: "She bought bread every day.",
    exampleSv: "She bought bread.",
  },
  "помогать": {
    translation: "help",
    exampleNsv: "I was helping mom cook.",
    exampleSv: "I helped mom.",
  },
  "звонить": {
    translation: "call (by phone)",
    exampleNsv: "I was calling my friend all day.",
    exampleSv: "I called my friend.",
  },
  "смотреть": {
    translation: "watch / look",
    exampleNsv: "We were watching a movie.",
    exampleSv: "We watched the movie (finished it).",
  },
  "слушать": {
    translation: "listen",
    exampleNsv: "I listen to music every day.",
    exampleSv: "I listened to music and went for a walk.",
  },
  "играть": {
    translation: "play",
    exampleNsv: "Children play football.",
    exampleSv: "We played chess and went to sleep.",
  },
  "понимать": {
    translation: "understand",
    exampleNsv: "I understand Russian well.",
    exampleSv: "I understood everything the teacher said.",
  },
  "отвечать": {
    translation: "answer",
    exampleNsv: "The student answers the question.",
    exampleSv: "The student answered the question.",
  },
  "спрашивать": {
    translation: "ask",
    exampleNsv: "Children often ask.",
    exampleSv: "I asked my friend where he lives.",
  },
  "объяснять": {
    translation: "explain",
    exampleNsv: "The teacher explains the rule.",
    exampleSv: "He explained the rule very well.",
  },
  "показывать": {
    translation: "show",
    exampleNsv: "Dad shows me photos.",
    exampleSv: "Dad showed me photos.",
  },
  "рассказывать": {
    translation: "tell / narrate",
    exampleNsv: "Grandma tells a story.",
    exampleSv: "Grandma told a story and the children fell asleep.",
  },
  "получать": {
    translation: "receive",
    exampleNsv: "I receive letters every day.",
    exampleSv: "I received a letter from mom.",
  },
  "встречать": {
    translation: "meet",
    exampleNsv: "I meet my friend at the station.",
    exampleSv: "I met my friend at the theater.",
  },
  "искать": {
    translation: "look for (find)",
    exampleNsv: "I am looking for the keys.",
    exampleSv: "I found the keys on the table.",
  },
  "решать": {
    translation: "decide / solve",
    exampleNsv: "The student solves the problem.",
    exampleSv: "The student solved the problem quickly.",
  },
  "повторять": {
    translation: "repeat / review",
    exampleNsv: "I review new words.",
    exampleSv: "I reviewed all the words and passed the exam.",
  },
  "брать": {
    translation: "take",
    exampleNsv: "I take books from the library.",
    exampleSv: "I took a book and went home.",
  },
  "давать": {
    translation: "give",
    exampleNsv: "Mom gives me money.",
    exampleSv: "Mom gave me money for lunch.",
  },
  "переводить": {
    translation: "translate",
    exampleNsv: "I translate the text from Russian to Spanish.",
    exampleSv: "I translated the article yesterday.",
  },
  "готовить": {
    translation: "prepare / cook",
    exampleNsv: "Mom prepares dinner.",
    exampleSv: "Mom prepared a delicious dinner.",
  },
  "забывать": {
    translation: "forget",
    exampleNsv: "I often forget words.",
    exampleSv: "I forgot the notebook at home.",
  },
  "приглашать": {
    translation: "invite",
    exampleNsv: "I invite a friend over.",
    exampleSv: "I invited Anton to the theater.",
  },
  "советовать": {
    translation: "advise",
    exampleNsv: "The teacher advises reading books.",
    exampleSv: "A friend advised me to buy this dictionary.",
  },
  "танцевать": {
    translation: "dance",
    exampleNsv: "We dance at the disco.",
    exampleSv: "We danced and went to rest.",
  },
  "петь": {
    translation: "sing",
    exampleNsv: "Children sing Russian songs.",
    exampleSv: "The artist sang the song and left.",
  },
  "рисовать": {
    translation: "draw",
    exampleNsv: "The painter draws a picture.",
    exampleSv: "The painter drew a beautiful picture.",
  },
  "фотографировать": {
    translation: "photograph",
    exampleNsv: "Tom photographs Moscow.",
    exampleSv: "Tom photographed the Kremlin.",
  },
  "опаздывать": {
    translation: "be late",
    exampleNsv: "The student is often late for class.",
    exampleSv: "Today John was late for class.",
  },
  "посылать": {
    translation: "send",
    exampleNsv: "I send a letter home.",
    exampleSv: "I sent a telegram to mom.",
  },
  "дарить": {
    translation: "gift",
    exampleNsv: "I give mom flowers every day.",
    exampleSv: "I gave mom flowers for her birthday.",
  },
  "выступать": {
    translation: "perform (on stage)",
    exampleNsv: "The poet performs at the evening.",
    exampleSv: "The poet performed and everyone applauded.",
  },
  "менять": {
    translation: "change",
    exampleNsv: "I change money at the bank.",
    exampleSv: "I changed money and bought a ticket.",
  },
  "открывать": {
    translation: "open",
    exampleNsv: "I open the window in the morning.",
    exampleSv: "I opened the door for my friend.",
  },
  "закрывать": {
    translation: "close",
    exampleNsv: "I close the book.",
    exampleSv: "I closed the book and went to sleep.",
  },
  "начинать": {
    translation: "begin",
    exampleNsv: "Class begins at 9 o'clock.",
    exampleSv: "The teacher began the class.",
  },
  "встречаться": {
    translation: "meet (each other)",
    exampleNsv: "We meet at the cafe.",
    exampleSv: "We met at 5 o'clock.",
  },
  "знакомиться": {
    translation: "meet (get acquainted)",
    exampleNsv: "We meet new students.",
    exampleSv: "We met at the evening.",
  },
  // === Additional aspect pairs (book «Дорога в Россию») ===
  "спать": {
    translation: "sleep",
    exampleNsv: "I sleep eight hours every day.",
    exampleSv: "I slept for an hour and went to work.",
  },
  "лежать": {
    translation: "lie (be lying down)",
    exampleNsv: "The book lies on the table.",
    exampleSv: "I lay on the sofa for an hour.",
  },
  "стоять": {
    translation: "stand",
    exampleNsv: "The bus is standing at the stop.",
    exampleSv: "I stood for a minute and left.",
  },
  "сидеть": {
    translation: "sit",
    exampleNsv: "Students sit in the classroom.",
    exampleSv: "We sat in the cafe for a while and talked.",
  },
  "бежать": {
    translation: "run",
    exampleNsv: "Children run home.",
    exampleSv: "The boy ran after the ball.",
  },
  // === New aspect pairs from Дорога в Россию ===
  // (Note: звонить, спрашивать, отвечать, помогать, рассказывать, показывать,
  //  думать, понимать, забывать, встречать, приглашать, дарить, фотографировать,
  //  опаздывать, вставать, заниматься, интересоваться, гордиться, советовать,
  //  поздравлять, выступать, танцевать are already defined above with richer examples.)
  "думать": { translation: "think", exampleNsv: "I think about you.", exampleSv: "I thought and decided." },
  "вставать": { translation: "get up / stand up", exampleNsv: "I get up early in the morning.", exampleSv: "I got up at 7 o'clock." },
  "заниматься": { translation: "study / exercise", exampleNsv: "I exercise.", exampleSv: "He took up music." },
  "интересоваться": { translation: "be interested in", exampleNsv: "I am interested in music.", exampleSv: "He became interested in history." },
  "гордиться": { translation: "be proud of", exampleNsv: "I am proud of my son.", exampleSv: "Mom was proud of the children." },
  "поздравлять": { translation: "congratulate", exampleNsv: "I congratulate you on your birthday!", exampleSv: "Klara congratulated Anna." },
  // === New verbs from the «Глаголы» (1000 verbs) book ===
  "продавать": { translation: "sell", exampleNsv: "The shop sells bread.", exampleSv: "I sold the car." },
  "возвращать": { translation: "return / give back", exampleNsv: "I return the book to the library.", exampleSv: "I returned the book to my friend." },
  "возвращаться": { translation: "return / come back", exampleNsv: "I return home late.", exampleSv: "I came back from Moscow yesterday." },
  "оставлять": { translation: "leave / leave behind", exampleNsv: "I leave things at home.", exampleSv: "I left the umbrella at home." },
  "оставаться": { translation: "stay / remain", exampleNsv: "I stay at home.", exampleSv: "I stayed at home all day." },
  "собирать": { translation: "collect / gather", exampleNsv: "I collect stamps.", exampleSv: "I gathered all the things." },
  "собираться": { translation: "gather / get ready", exampleNsv: "I am getting ready for the theater.", exampleSv: "We gathered and left." },
  "находить": { translation: "find", exampleNsv: "I find an interesting book.", exampleSv: "I found the keys on the table." },
  "терять": { translation: "lose", exampleNsv: "I often lose my keys.", exampleSv: "I lost my wallet." },
  "прятать": { translation: "hide", exampleNsv: "Children hide the toys.", exampleSv: "I hid the gift." },
  "вспоминать": { translation: "remember / recall", exampleNsv: "I recall my childhood.", exampleSv: "I remembered his name." },
  "обещать": { translation: "promise", exampleNsv: "I promise to come on time.", exampleSv: "I promised mom to help." },
  "благодарить": { translation: "thank", exampleNsv: "I thank my friend.", exampleSv: "I thanked the teacher." },
  "радовать": { translation: "gladden / please", exampleNsv: "The son gladdens mom.", exampleSv: "He pleased everyone with his success." },
  "огорчать": { translation: "upset / sadden", exampleNsv: "The news upsets me.", exampleSv: "He upset mom." },
  "удивлять": { translation: "surprise", exampleNsv: "His answer surprises me.", exampleSv: "He surprised everyone." },
  "замечать": { translation: "notice / observe", exampleNsv: "I notice mistakes.", exampleSv: "I noticed a friend in the crowd." },
  "лечить": { translation: "treat / cure", exampleNsv: "The doctor treats the patient.", exampleSv: "The doctor cured the patient." },
  "спасать": { translation: "save / rescue", exampleNsv: "The hero saves people.", exampleSv: "He saved a child." },
  "защищать": { translation: "protect / defend", exampleNsv: "The father protects the family.", exampleSv: "He defended the thesis." },
  "выбирать": { translation: "choose / select", exampleNsv: "I choose a profession.", exampleSv: "I chose the Russian language." },
  "изменять": { translation: "change / modify", exampleNsv: "I change my plans.", exampleSv: "He changed his decision." },
  "разрешать": { translation: "allow / permit", exampleNsv: "The father allows going for a walk.", exampleSv: "Mom allowed me to go." },
  "запрещать": { translation: "forbid / prohibit", exampleNsv: "They forbid smoking here.", exampleSv: "The doctor forbade smoking." },
  "мешать": { translation: "bother / disturb", exampleNsv: "The noise bothers my work.", exampleSv: "The phone disturbed the sleep." },
  "провожать": { translation: "see off / accompany", exampleNsv: "I see my friend off to the station.", exampleSv: "I accompanied the guest." },
  "ошибаться": { translation: "make a mistake", exampleNsv: "The student often makes mistakes.", exampleSv: "I made a mistake in my calculations." },
  "стараться": { translation: "try / make an effort", exampleNsv: "I try to study well.", exampleSv: "I made an effort and passed the exam." },
  "пытаться": { translation: "try / attempt", exampleNsv: "I try to speak Russian.", exampleSv: "I tried Russian tea." },
  "начинаться": { translation: "begin / start (reflexive)", exampleNsv: "Class begins at 9.", exampleSv: "The concert began at 7." },
  "заканчиваться": { translation: "end / finish (reflexive)", exampleNsv: "The film ends at night.", exampleSv: "Class finished on time." },
  "кончать": { translation: "finish / end", exampleNsv: "I finish my work.", exampleSv: "I finished university." },
  "продолжать": { translation: "continue", exampleNsv: "I continue to study Russian.", exampleSv: "I continued the work." },
  "класть": { translation: "put / lay", exampleNsv: "I put the book on the table.", exampleSv: "I put the notebook on the table." },
  "ловить": { translation: "catch", exampleNsv: "The cat catches the mouse.", exampleSv: "I caught the ball." },
  "узнавать": { translation: "recognize / find out", exampleNsv: "I find out the news every day.", exampleSv: "I recognized a friend on the street." },
  "уезжать": { translation: "leave (by transport)", exampleNsv: "I am leaving for Moscow.", exampleSv: "I left for Russia." },
  "приезжать": { translation: "arrive (by transport)", exampleNsv: "I arrive in Moscow tomorrow.", exampleSv: "I arrived in Russia." },
  "уходить": { translation: "leave (on foot)", exampleNsv: "I leave home.", exampleSv: "I left the cafe." },
  "приходить": { translation: "arrive (on foot)", exampleNsv: "I come home late.", exampleSv: "I came home at 8." },
  "платить": { translation: "pay", exampleNsv: "I pay for lunch.", exampleSv: "I paid for the tickets." },
  "умирать": { translation: "die", exampleNsv: "The hero does not die in memory.", exampleSv: "The writer died in Moscow." },
  "рождаться": { translation: "be born", exampleNsv: "Children are born happy.", exampleSv: "I was born in Moscow." },
  "любить": { translation: "love / like", exampleNsv: "I love the Russian language.", exampleSv: "I fell in love with Moscow." },
  "нравиться": { translation: "be pleasing (to like)", exampleNsv: "I like Moscow.", exampleSv: "I liked the film." },
  "работать": { translation: "work", exampleNsv: "I work in a bank.", exampleSv: "I worked a bit and rested." },
  "отдыхать": { translation: "rest", exampleNsv: "I rest at home.", exampleSv: "I rested at the sea." },
  "уставать": { translation: "get tired", exampleNsv: "I get tired after work.", exampleSv: "I got tired after the trip." },
  "жить": { translation: "live", exampleNsv: "I live in Moscow.", exampleSv: "I lived in Russia for a year." },
  "мечтать": { translation: "dream / fantasize", exampleNsv: "I dream of Russia.", exampleSv: "I dreamed a bit and fell asleep." },
  "мыть": { translation: "wash", exampleNsv: "I wash the dishes.", exampleSv: "I washed my hands." },
  "строить": { translation: "build", exampleNsv: "The workers build a house.", exampleSv: "They built the city in a year." },
  "приносить": { translation: "bring", exampleNsv: "I bring flowers.", exampleSv: "I brought a book to my friend." },
  "уносить": { translation: "take away / carry off", exampleNsv: "The wind carries off the leaves.", exampleSv: "I took the things home." },
};

// --- Conjugaciones: traducción ---
export const CONJUGATIONS_EN: Record<string, string> = {
  c1: "read", c2: "write", c3: "speak", c4: "live", c5: "work",
  c6: "study", c7: "watch", c8: "know", c9: "do", c10: "work",
  c11: "walk", c12: "play", c13: "think", c14: "understand",
  c15: "live", c16: "study (be a student)", c17: "love / like",
  c18: "prepare / cook", c19: "help", c20: "dance",
  // === Additional conjugations (book «Дорога в Россию») ===
  c21: "call (by phone)", c22: "smoke", c23: "sleep",
  c24: "lie (be lying down)", c25: "stand", c26: "sit",
  c27: "run", c28: "be able to", c29: "want", c30: "eat",
};

// --- Textos de lectura ---
export const READING_TEXTS_EN: Record<string, { textEn: string; vocab: { ru: string; en: string }[] }> = {
  t1: {
    textEn:
      "Today is my first day at the university. || I go to the classroom with a friend. || The teacher explains new material to the students. || I listen to the teacher carefully. || After class we go to the cafeteria. || I eat soup and drink coffee. || I like the new university!",
    vocab: [
      { ru: "университет", en: "university" },
      { ru: "аудитория", en: "classroom" },
      { ru: "преподаватель", en: "teacher" },
      { ru: "студент", en: "student" },
      { ru: "столовая", en: "cafeteria" },
      { ru: "внимательно", en: "carefully" },
    ],
  },
  t2: {
    textEn:
      "Yesterday I was at grandma's. || Grandma lives in a small house. || She prepared a delicious soup. || I ate soup with bread. || After lunch we talked about the family. || Grandma told me about her youth. || I like spending time with grandma.",
    vocab: [
      { ru: "бабушка", en: "grandma" },
      { ru: "дом", en: "house" },
      { ru: "суп", en: "soup" },
      { ru: "хлеб", en: "bread" },
      { ru: "молодость", en: "youth" },
      { ru: "вкусный", en: "tasty" },
    ],
  },
  t3: {
    textEn:
      "On Sunday I have no classes. || In the morning I slept for a long time. || Then I read an interesting book about Russia. || The book has many photos of Moscow and Petersburg. || In the afternoon I went to a friend's place. || Together we listened to music and talked. || In the evening I wrote a letter to mom. || It was a good day!",
    vocab: [
      { ru: "выходной", en: "day off" },
      { ru: "долго", en: "for a long time" },
      { ru: "интересный", en: "interesting" },
      { ru: "фотография", en: "photograph" },
      { ru: "вместе", en: "together" },
      { ru: "вечером", en: "in the evening" },
    ],
  },
  t4: {
    textEn:
      "This is my family. || Here are my parents. || This is my dad. His name is Igor Antonovich. He is a programmer. || On the right is my mom. Her name is Olga Nikolaevna. She is a doctor. || Our grandpa is also a doctor. || Here, on the left, is my brother. His name is Viktor. He is also a student. || And here is our grandma, Maria Viktorovna. || Our dog is also here. Her name is Nika. Nika is our friend.",
    vocab: [
      { ru: "семья", en: "family" },
      { ru: "родители", en: "parents" },
      { ru: "папа", en: "dad" },
      { ru: "мама", en: "mom" },
      { ru: "дедушка", en: "grandpa" },
      { ru: "бабушка", en: "grandma" },
      { ru: "брат", en: "brother" },
      { ru: "программист", en: "programmer" },
      { ru: "врач", en: "doctor" },
      { ru: "студент", en: "student" },
    ],
  },
  t5: {
    textEn:
      "My name is Ivan. I am a Muscovite. I really like Moscow. || It is a big and beautiful city. Here are the Kremlin and Red Square. || Moscow is the capital. Here there are wide streets and avenues, beautiful old and new buildings. || Moscow is my city. Here are my home and my family. || My street is the Old Arbat. I really like this street. || Here are my school, my first teacher and my first love. Here is my homeland.",
    vocab: [
      { ru: "москвич", en: "Muscovite" },
      { ru: "город", en: "city" },
      { ru: "Кремль", en: "Kremlin" },
      { ru: "Красная площадь", en: "Red Square" },
      { ru: "столица", en: "capital" },
      { ru: "улица", en: "street" },
      { ru: "проспект", en: "avenue" },
      { ru: "здание", en: "building" },
      { ru: "родина", en: "homeland" },
      { ru: "Арбат", en: "Arbat (famous street)" },
    ],
  },
  t6: {
    textEn:
      "Here is the Arbat. It is a very old, beautiful Moscow street. || There are interesting exhibitions, museums, theaters, summer cafes, expensive shops and restaurants. || Every day Moscow artists work here. || Here are their paintings, Russian souvenirs, beautiful matryoshkas. || Muscovites and foreign tourists walk and relax on the Arbat. || Today John also walks and relaxes here.",
    vocab: [
      { ru: "Арбат", en: "Arbat" },
      { ru: "улица", en: "street" },
      { ru: "выставка", en: "exhibition" },
      { ru: "музей", en: "museum" },
      { ru: "театр", en: "theater" },
      { ru: "кафе", en: "cafe" },
      { ru: "магазин", en: "shop" },
      { ru: "художник", en: "artist / painter" },
      { ru: "картина", en: "painting" },
      { ru: "сувенир", en: "souvenir" },
      { ru: "матрёшка", en: "matryoshka" },
      { ru: "турист", en: "tourist" },
    ],
  },
  t7: {
    textEn:
      "Here is the Moscow Kremlin. It is the heart of Moscow and Russia. || The Kremlin is in the center of the city, on the bank of the Moscow River. || Here there are high old walls and beautiful towers. || On the towers of the Kremlin we see ruby stars. || On the territory of the Kremlin stand ancient cathedrals and palaces. || Tourists like to walk along the square in front of the Kremlin. || Every day thousands of people come here to look at the Kremlin. || It is a very beautiful and historical place.",
    vocab: [
      { ru: "Кремль", en: "Kremlin" },
      { ru: "сердце", en: "heart" },
      { ru: "центр", en: "center" },
      { ru: "берег", en: "bank / shore" },
      { ru: "река", en: "river" },
      { ru: "стена", en: "wall" },
      { ru: "башня", en: "tower" },
      { ru: "звезда", en: "star" },
      { ru: "собор", en: "cathedral" },
      { ru: "дворец", en: "palace" },
      { ru: "площадь", en: "square" },
      { ru: "тысяча", en: "thousand" },
    ],
  },
  t8: {
    textEn:
      "Yesterday we went on an excursion to Suzdal. || It is a small old Russian town. || Suzdal is not far from Moscow. || In the morning we arrived in the town by bus. || First we walked for a long time along the streets of Suzdal. || Then we saw the ancient Kremlin and beautiful churches. || In the museum they told us about the history of the town. || The guide explained to us how people lived here a hundred years ago. || After the excursion we had lunch in a small cafe. || We ate traditional Russian bliny and drank tea. || In the evening we bought souvenirs and went home. || We really liked this trip. || Suzdal is a real open-air museum.",
    vocab: [
      { ru: "экскурсия", en: "excursion" },
      { ru: "город", en: "town / city" },
      { ru: "недалеко", en: "not far / nearby" },
      { ru: "автобус", en: "bus" },
      { ru: "улица", en: "street" },
      { ru: "церковь", en: "church" },
      { ru: "музей", en: "museum" },
      { ru: "история", en: "history" },
      { ru: "гид", en: "guide" },
      { ru: "кафе", en: "cafe" },
      { ru: "блин", en: "blin (Russian pancake)" },
      { ru: "сувенир", en: "souvenir" },
      { ru: "поездка", en: "trip" },
    ],
  },
  t9: {
    textEn:
      "Alexander Sergeyevich Pushkin is a great Russian poet. || He was born in Moscow in one thousand seven hundred and ninety-nine. || Little Sasha grew up in a Moscow family. || The house where the poet was born was in the center of the city. || From childhood Pushkin loved the Russian language and literature. || His grandmother and nanny told him Russian folk tales. || These tales later became the basis of his works. || In Moscow Pushkin spent his childhood and youth. || Here he began to write his first poems. || Now there is a Pushkin apartment-museum in Moscow. || Tourists and students often come there. || There you can see the poet's books, letters and personal things. || Muscovites love their poet very much and are proud of him. || Pushkin's name is carried by streets, squares and metro stations.",
    vocab: [
      { ru: "поэт", en: "poet" },
      { ru: "родиться", en: "to be born" },
      { ru: "семья", en: "family" },
      { ru: "детство", en: "childhood" },
      { ru: "язык", en: "language" },
      { ru: "литература", en: "literature" },
      { ru: "бабушка", en: "grandma" },
      { ru: "няня", en: "nanny" },
      { ru: "сказка", en: "tale / fairy tale" },
      { ru: "произведение", en: "work / creation" },
      { ru: "стихи", en: "poems / verses" },
      { ru: "музей", en: "museum" },
      { ru: "письмо", en: "letter" },
      { ru: "станция метро", en: "metro station" },
    ],
  },
  t10: {
    textEn:
      "Today our guest is the famous musician Ilya Lagutenko. || He is the soloist of the popular Russian group «Mumi Troll». || Ilya, please tell us about your childhood. || I was born in Moscow, but I grew up in the Far East, in a small town. || From childhood I loved music and dreamed of becoming a musician. || My mom always helped and supported me. || When did you start playing in the group? || We created the group «Mumi Troll» back in school, in the eighties. || First we played for friends in the school gym. || Then we recorded the first songs and started performing. || Where do you get the ideas for your songs? || Ideas come from life, from travels, from books. || I love to travel and always take a notebook with me. || What would you advise young musicians? || I would advise them to believe in themselves and work hard. || Thank you, Ilya, for the interesting interview!",
    vocab: [
      { ru: "интервью", en: "interview" },
      { ru: "музыкант", en: "musician" },
      { ru: "солист", en: "soloist / lead singer" },
      { ru: "группа", en: "group / band" },
      { ru: "детство", en: "childhood" },
      { ru: "вырасти", en: "to grow up" },
      { ru: "Дальний Восток", en: "Far East" },
      { ru: "мечтать", en: "to dream" },
      { ru: "поддерживать", en: "to support" },
      { ru: "школа", en: "school" },
      { ru: "записать", en: "to record" },
      { ru: "выступать", en: "to perform" },
      { ru: "идея", en: "idea" },
      { ru: "путешествие", en: "travel / journey" },
      { ru: "блокнот", en: "notebook" },
      { ru: "советовать", en: "to advise" },
    ],
  },
  // === EN translations for new texts t11-t25 ===
  t11: {
    textEn:
      "Here is Izmailovsky Park. Muscovites know what park this is. || It is a very large, old, and beautiful park. Muscovites often relax here. || It is autumn now. Good warm weather. In autumn the park is very beautiful. || Here is a young man and a pretty girl. They are walking. || — I really like this park. — Me too. || — Look! What beautiful leaves! — Very beautiful: yellow, green, red. || What a blue sky today! — The sky is blue-blue, like your eyes. || What a beautiful park! — How beautiful you are!",
    vocab: [
      { ru: "парк", en: "park" },
      { ru: "москвичи", en: "Muscovites" },
      { ru: "осень", en: "autumn" },
      { ru: "погода", en: "weather" },
      { ru: "тёплый", en: "warm" },
      { ru: "листья", en: "leaves" },
      { ru: "жёлтый", en: "yellow" },
      { ru: "небо", en: "sky" },
      { ru: "синий", en: "blue" },
    ],
  },
  t12: {
    textEn:
      "My name is Ivan. I am a Muscovite. I really like Moscow. || It is a large and beautiful city. Here are the Kremlin and Red Square. Here are Alexander Garden and the Bolshoi Theatre. || Moscow is the capital. Here are wide streets and avenues, beautiful old and new buildings, modern hotels and banks. || My street is Old Arbat. I really like this street. Here are my school, my first teacher, and my first love. Here is my homeland. || Now I am a student. Moscow University is my university. Here are my friends. || I like the MSU building and the large old park. Both morning and evening there are students, tourists, and Muscovites here, because it is a very beautiful place. || Moscow in the palm of your hand!",
    vocab: [
      { ru: "москвич", en: "Muscovite" },
      { ru: "Кремль", en: "Kremlin" },
      { ru: "Красная площадь", en: "Red Square" },
      { ru: "столица", en: "capital" },
      { ru: "проспект", en: "avenue" },
      { ru: "современный", en: "modern" },
      { ru: "гостиница", en: "hotel" },
      { ru: "родина", en: "homeland" },
      { ru: "студент", en: "student" },
      { ru: "турист", en: "tourist" },
      { ru: "на ладони", en: "in the palm of the hand" },
    ],
  },
  t13: {
    textEn:
      "Recently Anton read in the newspaper that in Moscow, at the «House of Books» on Arbat, there will be a large book exhibition. || At the exhibition Muscovites can not only look but also buy new books, textbooks, dictionaries, encyclopedias, detective stories. || At the exhibition writers, poets, and journalists will speak. || Anton loves books very much, reads a lot, so on Sunday he went to Arbat to the «House of Books». || He looked at the exhibition, bought an encyclopedia, and of course a new detective story. || At the exhibition the famous Russian poet Yevgeny Yevtushenko was speaking. He read old and new poems. || Anton listened to the poems with pleasure and understood that now he would read not only detective stories but also poetry. || Anton invited the poet Yevtushenko to an evening at the institute. And the poet gave Anton a book and an autograph. || Anton was very happy. He said that he would definitely read the book and learn the poems by heart.",
    vocab: [
      { ru: "выставка", en: "exhibition" },
      { ru: "книга", en: "book" },
      { ru: "энциклопедия", en: "encyclopedia" },
      { ru: "словарь", en: "dictionary" },
      { ru: "детектив", en: "detective story" },
      { ru: "поэт", en: "poet" },
      { ru: "стихи", en: "poems" },
      { ru: "выступать", en: "to perform / speak" },
      { ru: "автограф", en: "autograph" },
      { ru: "наизусть", en: "by heart" },
      { ru: "с удовольствием", en: "with pleasure" },
    ],
  },
  t14: {
    textEn:
      "Grandpa planted a turnip. The turnip grew big-big, very big. || Grandpa pulled the turnip — he couldn't pull it out. Grandpa called grandma. || Grandpa and grandma pulled the turnip — they couldn't pull it out. Grandma called granddaughter. || Grandpa, grandma, and granddaughter pulled the turnip — they couldn't pull it out. Granddaughter called the dog Zhuchka. || Grandpa, grandma, granddaughter, and Zhuchka pulled the turnip — they couldn't pull it out. Zhuchka called the cat. || Grandpa, grandma, granddaughter, Zhuchka, and the cat pulled the turnip — they couldn't pull it out. The cat called the mouse. || Grandpa, grandma, granddaughter, Zhuchka, the cat, and the mouse pulled the turnip and... pulled it out!",
    vocab: [
      { ru: "репка", en: "turnip" },
      { ru: "дед", en: "grandpa" },
      { ru: "бабка", en: "grandma" },
      { ru: "внучка", en: "granddaughter" },
      { ru: "собака", en: "dog" },
      { ru: "кошка", en: "cat" },
      { ru: "мышка", en: "mouse" },
      { ru: "тянуть", en: "to pull" },
      { ru: "вытащить", en: "to pull out" },
      { ru: "позвать", en: "to call" },
      { ru: "вырасти", en: "to grow" },
    ],
  },
  t15: {
    textEn:
      "Once upon a time there lived a grandpa and a grandma. And they had a granddaughter. Her name was Masha. || One day they went to the city, and Masha went to the forest to walk. || The girl walked for a long time and saw a house in the forest. And in the house — a big table, and a small table, and chairs. || And on the table — plates, and cups, and tasty porridge. || Masha was very hungry. She took and ate the porridge. || At that time the bears came home from the forest. First came the big bear — dad. || Then came the big mother bear — mom, and then their son — a little bear cub. || — Who ate my porridge? — said the big bear. || — Who ate my porridge? — said the big mother bear. || — Who ate my porridge? — said the little bear cub. || The bears looked around and saw the girl — Masha. Masha got scared and ran home.",
    vocab: [
      { ru: "дедушка", en: "grandpa" },
      { ru: "бабушка", en: "grandma" },
      { ru: "внучка", en: "granddaughter" },
      { ru: "лес", en: "forest" },
      { ru: "дом", en: "house" },
      { ru: "стол", en: "table" },
      { ru: "тарелка", en: "plate" },
      { ru: "каша", en: "porridge" },
      { ru: "медведь", en: "bear" },
      { ru: "медведица", en: "mother bear" },
      { ru: "медвежонок", en: "bear cub" },
      { ru: "испугаться", en: "to get scared" },
      { ru: "побежать", en: "to run" },
    ],
  },
  t16: {
    textEn:
      "Hi dear Marta! This is my first letter from Moscow. || I am glad that I live in Moscow and study here at the university. I really like the Russian language, because it is a difficult but very beautiful language. || I already understand a little what Muscovites say in the metro, in the store, on the street. I already know Moscow a little. I was on Arbat. || I live in a dormitory. It is a very good dormitory, because nearby there are stores, metro, market, post office, park. || My room is small but very comfortable. I am glad that I have a good neighbor. He is also a student, he came from China. || My neighbor is a very nice person. His name is Liu Yang. We are friends. We live and study together. || He cooks well. You know that I don't like to cook, so I eat at the university cafeteria. || Russians say that «there is no bad weather, only bad clothes». I think so too. || Marta! In December we have vacations. But don't expect me at home. My friends from Petersburg invited me to visit. || Goodbye. Write! I wait for your letters. Your John — from Moscow.",
    vocab: [
      { ru: "привет", en: "hi" },
      { ru: "письмо", en: "letter" },
      { ru: "общежитие", en: "dormitory" },
      { ru: "сосед", en: "neighbor / roommate" },
      { ru: "китай", en: "China" },
      { ru: "готовить", en: "to cook" },
      { ru: "столовая", en: "cafeteria" },
      { ru: "погода", en: "weather" },
      { ru: "одежда", en: "clothes" },
      { ru: "каникулы", en: "vacation" },
      { ru: "пригласить", en: "to invite" },
      { ru: "трудный", en: "difficult" },
      { ru: "удобный", en: "comfortable" },
    ],
  },
  t17: {
    textEn:
      "— Viktor, do you know, tomorrow at the MSU club there will be a concert. || — Yes, I want to go there. || — John, what will you do tomorrow? || — I want to go to Anna's. She invited me over. Tomorrow is her birthday. || — Interesting, how old is she? || — She will be 20. || — What do you want to give her? || — I know that she likes dogs. || — Yes, yes! She told me that she wants a dog. Because a dog is a good friend. || — Buy her a dog! || — Yes, that's an excellent idea! But where? Where can you buy a dog in Moscow? || — In Moscow there is the Bird Market. There are dogs, cats, birds, fish, and other animals. || — And where is it? || — I don't know where it is. || — And when is it open? Every day? || — No, the market is open only on Saturday and Sunday. || — Okay, I'll find out. Tomorrow is Saturday. In the morning at 10 o'clock I need to go there and buy Anna a gift.",
    vocab: [
      { ru: "концерт", en: "concert" },
      { ru: "день рождения", en: "birthday" },
      { ru: "подарок", en: "gift" },
      { ru: "подарить", en: "to give as a gift" },
      { ru: "собака", en: "dog" },
      { ru: "кошка", en: "cat" },
      { ru: "птица", en: "bird" },
      { ru: "рыба", en: "fish" },
      { ru: "рынок", en: "market" },
      { ru: "находиться", en: "to be located" },
      { ru: "отличный", en: "excellent" },
      { ru: "идея", en: "idea" },
    ],
  },
  t18: {
    textEn:
      "In the classroom there was a Russian lesson. The teacher was reading a new text. The students were listening carefully. || — Excuse me, may I come in? I'm late, said John. || — What happened, John? Yesterday you were late, today you are late. You can't be late for class. || In the evening John came home. At home he thought for a long time: || «Yesterday I was late, today I was also late. This is very bad. I won't be late for class anymore. || Tomorrow I will get up early, at 8 o'clock, quickly do my exercises, prepare breakfast, have breakfast, review my homework. || Tomorrow I won't be late!» || In the morning John got up at 8 o'clock. He did his exercises, prepared breakfast, had breakfast, reviewed his homework, and went to the institute. || At 9:30 John arrived at the institute. || — What happened, young man? Where are you going? — asked the duty officer. || — I'm going to class. Today I wasn't late, answered John. || — Go home, young man! There is no class today. Today is Sunday.",
    vocab: [
      { ru: "урок", en: "lesson" },
      { ru: "преподаватель", en: "teacher" },
      { ru: "опоздать", en: "to be late" },
      { ru: "внимательно", en: "carefully" },
      { ru: "зарядка", en: "exercises (morning)" },
      { ru: "завтрак", en: "breakfast" },
      { ru: "повторить", en: "to review" },
      { ru: "дежурный", en: "duty officer" },
      { ru: "воскресенье", en: "Sunday" },
      { ru: "встать", en: "to get up" },
    ],
  },
  t19: {
    textEn:
      "Yesterday my friend and I went on an excursion to the city of Suzdal. We went there by bus. || Suzdal is an ancient Russian city. It is located in the center of Russia. It is already 1000 years old. || In Suzdal there is a large ancient Kremlin, ancient cathedrals, monasteries. || In Suzdal we walked for a long time and talked with the tour guide. She is a young Russian girl. || Her name is Nastya. She loves and knows well the history of Suzdal. || She told us what kind of city it is, what interesting history it has. || She told us what to see here and where to go. || While we walked, we took many photos: the Suzdal Kremlin, ancient buildings, cathedrals, streets, historical monuments. || Then my friend and I went to a kiosk. There we bought inexpensive souvenirs.",
    vocab: [
      { ru: "экскурсия", en: "excursion" },
      { ru: "старинный", en: "ancient" },
      { ru: "город", en: "city" },
      { ru: "центр", en: "center" },
      { ru: "Кремль", en: "Kremlin" },
      { ru: "собор", en: "cathedral" },
      { ru: "монастырь", en: "monastery" },
      { ru: "экскурсовод", en: "tour guide" },
      { ru: "история", en: "history" },
      { ru: "фотографировать", en: "to photograph" },
      { ru: "памятник", en: "monument" },
      { ru: "сувенир", en: "souvenir" },
    ],
  },
  t20: {
    textEn:
      "My name is Klara. I am a student. This is our group. || I already know John, Anna, Maria, Tom, and Jean. We are friends. We study together. || We know and understand each other well. Now it's vacation, and we relax together at the sea. || Ivan studies English. He already speaks and understands English well. || Klara knows a little Chinese. She understands and speaks Chinese fairly well, but writes still poorly. || Van Lin doesn't speak Russian yet. She has been studying Russian for a short time. || Viktor knows French. He reads French novels. Now he is reading a novel by Dumas in French. || And I study Russian. I really like Russian, because it is a difficult but very beautiful language. || I already understand a little what Muscovites say. I want to speak Russian well.",
    vocab: [
      { ru: "студентка", en: "student (female)" },
      { ru: "группа", en: "group" },
      { ru: "друг друга", en: "each other" },
      { ru: "каникулы", en: "vacation" },
      { ru: "отдыхать", en: "to relax" },
      { ru: "море", en: "sea" },
      { ru: "язык", en: "language" },
      { ru: "понимать", en: "to understand" },
      { ru: "говорить", en: "to speak" },
      { ru: "читать", en: "to read" },
      { ru: "роман", en: "novel" },
    ],
  },
  t21: {
    textEn:
      "Today is Sunday. We are resting. || Dad reads the magazine «Sport». He loves sports very much, especially football. His favorite team is «Spartak». || Dad knows the team «Spartak» well, because his good friend plays for «Spartak». || Mom, in her free time, likes to cook. Today she is making pelmeni. This is our favorite dish. || Everyone says that mom is a good housewife. || And also our mom likes the theater. She often watches plays at the theater, and sometimes on TV. || Grandma watches TV every day. She loves watching series very much. || I think that they are very long and boring. But grandma says that she watches series with pleasure. || My older brother Anton is reading a new detective story. In his free time he loves to read very much. || In his room there is a large library. He says that a book is a good friend. || And my good friend is the computer. I love playing on the computer very much. || And I also love Sunday, because my family is at home.",
    vocab: [
      { ru: "воскресенье", en: "Sunday" },
      { ru: "отдыхать", en: "to rest" },
      { ru: "журнал", en: "magazine" },
      { ru: "спорт", en: "sport" },
      { ru: "футбол", en: "football" },
      { ru: "команда", en: "team" },
      { ru: "готовить", en: "to cook" },
      { ru: "пельмени", en: "pelmeni (dumplings)" },
      { ru: "блюдо", en: "dish" },
      { ru: "хозяйка", en: "housewife" },
      { ru: "театр", en: "theater" },
      { ru: "спектакль", en: "play / performance" },
      { ru: "сериал", en: "TV series" },
      { ru: "скучный", en: "boring" },
      { ru: "библиотека", en: "library" },
    ],
  },
  t22: {
    textEn:
      "On Saturday dad invited us to the circus. We were very happy. || — Let's go to the circus by taxi, I said. || — No, Viktor, let's go by metro. It's fast, convenient, and inexpensive, said my brother Anton. || — And do you know where the circus is? || — Of course we know. The circus is on Vernadsky Avenue. || — No, no! The new circus is there. And the old circus on Tsvetnoy Boulevard is waiting for us, said dad and showed the tickets. || — The old Moscow circus! Tsvetnoy Boulevard! How long it's been since we were there! said mom. || — All Muscovites and even foreigners know and love this circus. || — The famous artist and clown Yuri Nikulin worked there. Now this circus is called the Nikulin Circus. || — Ah, the circus! I love the circus very much! said grandma. But today I can't go. My old friend invited me over. || — I can invite a friend to the circus. His name is Liu Kun. He is Chinese. We study together at the university. || I know that he also likes the circus, said Anton. || — Of course, Anton, invite him! That's a good idea! || In the evening dad, mom, I, my brother Anton, and his friend Liu Kun went to the circus. || It was a fun celebration. Music played. The program was very interesting. We rested very well.",
    vocab: [
      { ru: "цирк", en: "circus" },
      { ru: "такси", en: "taxi" },
      { ru: "метро", en: "metro" },
      { ru: "удобный", en: "convenient" },
      { ru: "недорогой", en: "inexpensive" },
      { ru: "бульвар", en: "boulevard" },
      { ru: "билет", en: "ticket" },
      { ru: "клоун", en: "clown" },
      { ru: "иностранец", en: "foreigner" },
      { ru: "праздник", en: "celebration / holiday" },
      { ru: "программа", en: "program" },
      { ru: "идея", en: "idea" },
    ],
  },
  t23: {
    textEn:
      "Both in summer and in winter tourists go to Petersburg. What do they want to learn? What do they want to see there? || Why do foreign tourists love Petersburg so much? Because Petersburg is a museum-city. || What beautiful ancient buildings here! What interesting museums! What magnificent fountains here! || Have you been to Petersburg yet? Have you seen the monument to Peter I yet? || And the Hermitage? And the Russian Museum? And the Summer Garden? || Petersburg is the history and culture of Russia. || This is the center of Petersburg. This is Pushkin's apartment-museum. || This is the metro station «Prospect Mira». || John wants to see the streets, squares, and museums of Petersburg. || He already knows the museums of Moscow fairly well. || In Petersburg there is the Satire Theater, the Bolshoi Theater, the Russian Museum, the Hermitage. || Petersburg is my favorite city. Here are my homeland, my friends, my work.",
    vocab: [
      { ru: "турист", en: "tourist" },
      { ru: "город-музей", en: "museum-city" },
      { ru: "здание", en: "building" },
      { ru: "старинный", en: "ancient" },
      { ru: "фонтан", en: "fountain" },
      { ru: "памятник", en: "monument" },
      { ru: "Эрмитаж", en: "Hermitage" },
      { ru: "Русский музей", en: "Russian Museum" },
      { ru: "Летний сад", en: "Summer Garden" },
      { ru: "культура", en: "culture" },
      { ru: "площадь", en: "square" },
      { ru: "станция", en: "station" },
    ],
  },
  t24: {
    textEn:
      "This is my friend. His name is Anton. || Anton is a student. He studies at the university. || Anton lives in Moscow. His parents live in Siberia, in Irkutsk. || Anton knows Moscow well. He often walks on Arbat. || Anton likes to read books. He reads detective stories and poems. || In his free time Anton plays tennis. He plays well. || Anton also likes music. He listens to Russian songs. || We often walk together. We know and understand each other well. || I love my friend very much.",
    vocab: [
      { ru: "друг", en: "friend" },
      { ru: "студент", en: "student" },
      { ru: "университет", en: "university" },
      { ru: "родители", en: "parents" },
      { ru: "Сибирь", en: "Siberia" },
      { ru: "гулять", en: "to walk" },
      { ru: "читать", en: "to read" },
      { ru: "детектив", en: "detective story" },
      { ru: "стихи", en: "poems" },
      { ru: "теннис", en: "tennis" },
      { ru: "песня", en: "song" },
    ],
  },
  t25: {
    textEn:
      "Here is a store. Here are books, textbooks, dictionaries, notebooks. There are postcards and souvenirs. || — Tell me please, is this a textbook? — No, this is the book «Moscow and Muscovites». || — Interesting? — Yes, very interesting. || — How much does this book cost? — 140 rubles. || — Oh, expensive. Thank you. || — Show me the postcards please. — Here you go. || — Is this Moscow? — Yes, of course. || — I like these postcards. How much do they cost? — 50 rubles. || — Give me them please. || — Here are pens and pencils. || — I like this pen and this pencil. Show me please. — Here you go. || — How much do they cost? || — The pen costs 34 rubles, and the pencil costs 11 rubles. || — Ah, 45 rubles. Good. Give them to me please.",
    vocab: [
      { ru: "магазин", en: "store" },
      { ru: "книга", en: "book" },
      { ru: "учебник", en: "textbook" },
      { ru: "словарь", en: "dictionary" },
      { ru: "тетрадь", en: "notebook" },
      { ru: "открытка", en: "postcard" },
      { ru: "сувенир", en: "souvenir" },
      { ru: "стоить", en: "to cost" },
      { ru: "рубль", en: "ruble" },
      { ru: "дорогой", en: "expensive" },
      { ru: "ручка", en: "pen" },
      { ru: "карандаш", en: "pencil" },
    ],
  },
  t26: {
    textEn:
      "Plios is my native town. || This town is located in the center of Russia, on the Volga. || There is no such town on the world map, because Plios is very small. || But it is an old Russian town, it is already five hundred years old. || In Plios there is the House-museum of the painter Isaak Ilyich Levitan. || This famous painter loved nature very much, and therefore he lived and worked in this quiet green town. || He saw beautiful picturesque places around: low mountains, forests, the Volga river. || Levitan painted his pictures here: «Evening. Golden Plios», «After the Rain. Plios» and others. || The Russian writer Anton Pavlovich Chekhov was a friend of I. I. Levitan. || Both before and now, tourists and young painters often visit Plios. || They like these beautiful picturesque places. || They are interested in this town and its history. || Painters like to work here, to draw. || You can always meet them on the bank of the Volga. || They love this beautiful town very much.",
    vocab: [
      { ru: "город", en: "town" },
      { ru: "Волга", en: "Volga" },
      { ru: "художник", en: "painter" },
      { ru: "Левитан", en: "Levitan" },
      { ru: "музей", en: "museum" },
      { ru: "природа", en: "nature" },
      { ru: "живописный", en: "picturesque" },
      { ru: "карта", en: "map" },
      { ru: "старинный", en: "ancient" },
      { ru: "берег", en: "bank" },
      { ru: "туристы", en: "tourists" },
      { ru: "история", en: "history" },
    ],
  },
  t27: {
    textEn:
      "Chistye Prudy Street is an old Moscow street in the center of Moscow. || This street is not big, but it is famous. || The history of this small Moscow street is very interesting. || There are old ponds there. || Earlier, three centuries ago, they were dirty ponds. || But in seventeen oh three, Alexander Menshikov, secretary of the Russian Tsar Peter the Great, bought this place and ordered the ponds to be cleaned. || After that, people gave this small street the name «Chistye Prudy» (Clean Ponds). || Muscovites know and love this beautiful street well. || In summer, lovers walk along this green street. || And in winter, an ice rink is made on the ponds, and young people skate here. || On this street is the famous Moscow Theater Sovremennik. || On this street lived the Russian writer Yuri Nagibin. || He wrote a book about this street called «Chistye Prudy».",
    vocab: [
      { ru: "улица", en: "street" },
      { ru: "пруд", en: "pond" },
      { ru: "история", en: "history" },
      { ru: "театр", en: "theater" },
      { ru: "Москва", en: "Moscow" },
      { ru: "московский", en: "Muscovite" },
      { ru: "грязный", en: "dirty" },
      { ru: "чистый", en: "clean" },
      { ru: "влюблённые", en: "lovers" },
      { ru: "каток", en: "ice rink" },
      { ru: "писатель", en: "writer" },
      { ru: "книга", en: "book" },
    ],
  },
  t28: {
    textEn:
      "The young writer Alexander Orlov lived in the beautiful old Russian town of Rostov, rented a cheap small apartment and wrote books. || One day he received an interesting letter from a female reader who had read his new book. || She wrote that she would come to Rostov for three days, wanted to meet him at a famous expensive restaurant and talk. || She would have only one free day — Sunday. || Alexander did not have money to go to an expensive restaurant, but he wanted to meet her. || When she arrived, he was very surprised: she was neither young nor beautiful. || Her name was Klara. || They entered the restaurant and sat at a free table. || When Alexander opened the restaurant menu, it went dark before his eyes: the prices were enormous. || Klara ordered black caviar, fresh sea fish, vegetable salad, fruit, and French champagne. || And Alexander took the cheapest dish — fried meat with potatoes, and water. || Twenty years passed. || One day at the theater Klara saw a famous popular writer. || It was Alexander Orlov. || How many years, how many winters! — she smiled. — How time flies! Do you remember our first meeting? || Of course, he remembered that breakfast.",
    vocab: [
      { ru: "писатель", en: "writer" },
      { ru: "ресторан", en: "restaurant" },
      { ru: "икра", en: "caviar" },
      { ru: "шампанское", en: "champagne" },
      { ru: "меню", en: "menu" },
      { ru: "читательница", en: "reader" },
      { ru: "книга", en: "book" },
      { ru: "дорогой", en: "expensive" },
      { ru: "дешёвый", en: "cheap" },
      { ru: "свежий", en: "fresh" },
      { ru: "заказать", en: "to order" },
      { ru: "встреча", en: "meeting" },
    ],
  },
  t29: {
    textEn:
      "On TV you can watch the show «Wait for Me». || In this popular TV show, people look for each other. || In the last show, a young man appeared. || His name is Vladimir, he studies at the Moscow Military Institute in his third year. || In the summer he vacationed in Sochi on the Black Sea. || When he was returning from Sochi to Moscow, he met a girl on the train. || They rode in the same carriage and talked the whole way. || They talked about life, about love, about music, about studies, about the future. || He liked this girl very much, he liked her thoughts and words. || It was love at first sight. || They talked for a long time and did not notice that the train had already arrived in her hometown of Voronezh. || The train stopped there for only five minutes. || The girl took her things and quickly got off the train. || They did not even have time to say goodbye to each other. || When Vladimir got home, he realized that he loved this girl and wanted to find her. || But how? After all, he did not even know her address! || Then he called the show «Wait for Me», because this show helps people find each other. || He told the journalist everything he knew about her: she has a very beautiful name — Ulyana. || The journalist went to Voronezh and finally found Ulyana. || Thus the young people who met on the train finally met again.",
    vocab: [
      { ru: "поезд", en: "train" },
      { ru: "любовь", en: "love" },
      { ru: "телепередача", en: "TV show" },
      { ru: "журналист", en: "journalist" },
      { ru: "девушка", en: "girl" },
      { ru: "встретиться", en: "to meet" },
      { ru: "найти", en: "to find" },
      { ru: "вагон", en: "carriage" },
      { ru: "адрес", en: "address" },
      { ru: "познакомиться", en: "to get acquainted" },
      { ru: "возвращаться", en: "to return" },
      { ru: "первый взгляд", en: "first glance" },
    ],
  },
  t30: {
    textEn:
      "Lyudmila was a good musician. || Her whole life was connected with classical music. || The day she took the violin in her hands became the happiest day for her. || At five years old she began to study at the music school. || Then she studied at the music college and the Moscow Conservatory. || When Lyudmila graduated from the conservatory, she was invited to a symphony orchestra. || The work was very serious and interesting, but the salary was very small, so Lyudmila left the orchestra. || At that time she found a new job — at the Marriage Palace. || At first she liked the work, because every day she saw young happy faces. || Young people came here to register their marriage, to become husband and wife. || Lyudmila played Mendelssohn's wedding march for them. || But one day Lyudmila realized with horror that she already hated this music and could not play it anymore. || One evening Lyudmila was returning home with her violin. || In an underground passage she heard beautiful music and stopped to listen. || Two musicians were playing jazz. || The music was so energetic and cheerful that Lyudmila could not leave. || She opened the case, took the violin and started to play. || The love for music returned to her. || Jazz turned out to be a wonderful, surprisingly interesting music that Lyudmila now did not want to part with. || Lyudmila got good friends. || One musician was named Edik, the other, a tall musician with a red beard, was named Andrey. || Andrey often walked Lyudmila home. || One day Andrey gave Lyudmila flowers and proposed that she become his wife.",
    vocab: [
      { ru: "музыкант", en: "musician" },
      { ru: "скрипка", en: "violin" },
      { ru: "свадьба", en: "wedding" },
      { ru: "джаз", en: "jazz" },
      { ru: "марш", en: "march" },
      { ru: "оркестр", en: "orchestra" },
      { ru: "консерватория", en: "conservatory" },
      { ru: "бракосочетание", en: "marriage" },
      { ru: "подземный переход", en: "underground passage" },
      { ru: "ненавидеть", en: "to hate" },
      { ru: "жизнерадостный", en: "cheerful" },
      { ru: "футляр", en: "case" },
    ],
  },
  t31: {
    textEn:
      "Masha Novikova, a student at the History Faculty of Moscow State University, passed her summer exams perfectly and began to think about where to go for vacation. || Masha's grandmother, Olga Petrovna, advised her granddaughter to go to Crimea, to Yalta, on the Black Sea. || Masha did not want to go alone, so she called her friend Lena and offered her to vacation in the south together. || Lena agreed, and the girls went to Yalta. || One day the girls decided to go to the Yalta City Museum, where you can see old and modern paintings. || In the largest hall Masha looked for a long time and attentively at the paintings of the famous Russian painter I. K. Aivazovsky. || In the last hall Masha approached a painting that she liked very much: near the sea on a large stone sat a girl. || Masha stood and thought: probably she dreams of love and waits for her beautiful prince. || Oh, Masha, look, that's you in the painting! — Lena screamed. — This girl looks a lot like you! || Indeed, the girl in the painting looked like Masha, like two drops of water. || Only you have light and short hair, and she has dark long braids. || But the painting was old. The painter painted this painting a long time ago, forty years ago. || Whose portrait is this? Who is this girl who looks so much like Masha? || There was some mystery here! || When the friends returned home to Moscow, Masha, of course, told her grandmother about this strange painting. || No, there is no mystery here, — said Olga Petrovna. — In the painting is my portrait. || A long time ago, when I was twenty-four years old, my sister and I went for a week to the sea in Yalta. || Not far from us on the bank worked an older painter. || One day he said that he wanted to draw me. That is how this painting appeared.",
    vocab: [
      { ru: "картина", en: "painting" },
      { ru: "музей", en: "museum" },
      { ru: "портрет", en: "portrait" },
      { ru: "художник", en: "painter" },
      { ru: "бабушка", en: "grandmother" },
      { ru: "внучка", en: "granddaughter" },
      { ru: "похожий", en: "similar" },
      { ru: "тайна", en: "mystery" },
      { ru: "сессия", en: "exams" },
      { ru: "берег", en: "bank" },
      { ru: "девушка", en: "girl" },
      { ru: "косы", en: "braids" },
    ],
  },
  t32: {
    textEn:
      "On December twenty-fifth, eighteen twelve, the war between Russia and Napoleon ended. || When the last soldier of Napoleon's army was leaving Russian land, Emperor Alexander the First promised to build a monument-cathedral in honor of the liberation of Russia from enemies. || This cathedral was to become a national cathedral, a symbol of victory over Napoleon. || In eighteen twenty-seven the Russian Academy of Arts announced a competition for the best project of the cathedral. || The winner was the architect Alexander Lavrentievich Vitberg. || But, unfortunately, the project was not realized. || The new Russian Emperor Nicholas the First decided to continue the construction, but with a different project. || He himself chose the place on the bank of the Moskva River, next to the Kremlin. || In eighteen thirty-eight, according to the project of the architect Konstantin Andreevich Ton, the new construction of the Cathedral of Christ the Savior began. || The cathedral was built very slowly. || In eighteen fifty-nine the construction of the cathedral was finished and the work of artists began, which lasted twenty years. || The golden domes of the Cathedral of Christ the Savior were visible from afar from any point of the city. || In the nineteen thirties the Soviet government decided to change the center of Moscow and the cathedral was destroyed. || During the years of perestroika, the revival of Russia began, the revival of Russian traditions, the revival of the Russian Orthodox Church. || In the autumn of nineteen ninety-four the Moscow government decided to restore the Cathedral of Christ the Savior. || In the year two thousand the construction of the cathedral was completed. || On Christmas everyone saw the golden domes of the cathedral and heard its bells ring again.",
    vocab: [
      { ru: "храм", en: "cathedral" },
      { ru: "собор", en: "cathedral" },
      { ru: "история", en: "history" },
      { ru: "строительство", en: "construction" },
      { ru: "разрушить", en: "to destroy" },
      { ru: "восстановить", en: "to restore" },
      { ru: "купол", en: "dome" },
      { ru: "колокол", en: "bell" },
      { ru: "архитектор", en: "architect" },
      { ru: "проект", en: "project" },
      { ru: "победа", en: "victory" },
      { ru: "возрождение", en: "revival" },
    ],
  },
  t33: {
    textEn:
      "Everyone knows that the center of Moscow is Red Square. || But do you know why the main square of Moscow is called Red? || Of course you know. || Red Square means Beautiful Square. || The name of the square comes from the Old Russian word «krasno» meaning «beautiful». || But this name appeared in the mid-seventeenth century, and before that the square was simply called «Fire», because wooden houses in Moscow often burned. || When enemies approached the city, strong fires started in Moscow, and often the fires started right from the Kremlin: wooden Moscow burned. || On Red Square there is the Lobnoe Mesto, that is, a special place for executions. || But at the Lobnoe Mesto no one was ever executed. || From this place heralds read royal decrees, in which tsars addressed simple people. || In sixteen eleven, when there was no legitimate tsar in Russia, and enemies wanted to capture Moscow and put their tsar on the throne, the citizen Minin and Prince Pozharsky went out to Red Square and appealed to the people to collect money and create a national army. || In eighteen eighteen in the very center of Red Square a monument was erected to the national heroes — citizen Minin and Prince Pozharsky. || This is the first sculptural monument in Moscow. || On Red Square is the Cathedral of St. Basil the Blessed. || It was built in fifteen fifty-two under Tsar Ivan the Terrible in honor of the victory over Kazan. || Opposite the cathedral, on the other side of Red Square, is the Historical Museum. || Numerous parades and demonstrations took place here. || People still remember the two most famous parades. || The first of them took place on November seventh, nineteen forty-one. || The war was on, the enemy was near Moscow. || Soldiers went straight from Red Square to defend the capital. || The second famous parade is the Victory Parade on June twenty-fourth, nineteen forty-five. || The country celebrated the victory over fascist Germany.",
    vocab: [
      { ru: "площадь", en: "square" },
      { ru: "Кремль", en: "Kremlin" },
      { ru: "собор", en: "cathedral" },
      { ru: "памятник", en: "monument" },
      { ru: "парад", en: "parade" },
      { ru: "Лобное место", en: "Lobnoe Mesto" },
      { ru: "царь", en: "tsar" },
      { ru: "пожар", en: "fire" },
      { ru: "гражданин", en: "citizen" },
      { ru: "князь", en: "prince" },
      { ru: "победа", en: "victory" },
      { ru: "музей", en: "museum" },
    ],
  },
  t34: {
    textEn:
      "Where to spend your first day in Moscow? || Of course, on Arbat. || Dan, Pierre and Lora walked along Arbat all day. || They had lunch at a cafe, rested, and decided to go to the Pushkin Museum of Fine Arts. || But none of them knew exactly where this museum was located. || Then they decided to find out from passersby on the street. || Dan approached a young man and asked him: «Please tell me, where is the Pushkin Museum?» || On Volkhonka, not far from the Kropotkinskaya metro station, they were answered. || And how to get to the museum? It's most convenient to go by metro, the Arbatskaya metro station is right nearby. || Can you walk to the museum or is it far? || No, not far. Go straight along Gogolevsky Boulevard to the Kropotkinskaya metro station. The museum will be to the left of the metro. || I am so tired, I don't want to walk, I'll take a taxi, — said Lora. || And I'll go by metro. They say that the Moscow metro is very beautiful and convenient, — said Dan. || Then I'll walk. Walking is good for your health. Let's see who arrives first! — said Pierre. || Pierre walked to the museum for twenty minutes. || Fifteen minutes later Dan arrived, who went by metro. || Another fifteen minutes later Lora arrived. || Lora, we've been waiting for you for half an hour. Where were you? — Dan and Pierre shouted. || I was taking a taxi and got stuck in traffic. There are so many cars in Moscow! I should have walked! — Lora said tiredly.",
    vocab: [
      { ru: "метро", en: "metro" },
      { ru: "музей", en: "museum" },
      { ru: "прогулка", en: "walk" },
      { ru: "бульвар", en: "boulevard" },
      { ru: "такси", en: "taxi" },
      { ru: "пешком", en: "on foot" },
      { ru: "станция", en: "station" },
      { ru: "пробка", en: "traffic jam" },
      { ru: "прохожий", en: "passerby" },
      { ru: "Арбат", en: "Arbat" },
      { ru: "узнать", en: "to find out" },
      { ru: "кафе", en: "cafe" },
    ],
  },
  t35: {
    textEn:
      "Anna Akhmatova is a bright star of Russian poetry. || Her poems are known and loved by all people in Russia. || The first book of poems by Anna Akhmatova was called «Evening». || This book appeared in Russia in nineteen twelve, when the young poetess was only twenty-three years old. || In Moscow, in the Literary Museum, there are two hundred of her portraits and photographs. || And in Petersburg, where Anna Akhmatova lived for many years, there is her museum. || She had friends not only in Russia, but also abroad. || The famous Italian painter Amedeo Modigliani painted the most famous portrait of Akhmatova. || In nineteen fourteen in Petersburg Anna Akhmatova met the painter Boris Anrep. || They liked each other very much. || In winter they walked along cold winter Petersburg, had lunch at a restaurant, listened to music, read their poems to each other. || And when Boris Anrep had to go abroad, Anna Akhmatova gave her close friend a very beautiful ring as a memory. || Anna received this ring as a gift from her grandmother. || It was an old golden ring with a diamond. || Take it, — she said. — This is for you. You are leaving. We will not see each other again. || And I will come, — he said. || In nineteen sixteen Boris Anrep left for England and never returned to Russia. || For many years he kept the ring that Anna Akhmatova had given him. || Abroad he often remembered her. || In a letter to his close friend Boris Anrep wrote: «For me Anna Akhmatova is all of Russia». || In nineteen sixty-four Anna Akhmatova went abroad, and then she went to Paris, where Boris Anrep was working at that time. || They met forty-eight years later in Paris. || They remembered their youth, talked about literature, about Petersburg, about friends. || This was their last meeting.",
    vocab: [
      { ru: "поэтесса", en: "poetess" },
      { ru: "стихи", en: "poems" },
      { ru: "икона", en: "icon" },
      { ru: "кольцо", en: "ring" },
      { ru: "Париж", en: "Paris" },
      { ru: "художник", en: "painter" },
      { ru: "портрет", en: "portrait" },
      { ru: "память", en: "memory" },
      { ru: "музей", en: "museum" },
      { ru: "встреча", en: "meeting" },
      { ru: "молодость", en: "youth" },
      { ru: "подарок", en: "gift" },
    ],
  },
};

// ============================================================
//  HELPERS: pick the right language field
// ============================================================

export function pickCase(caso: CaseTheory, lang: Lang) {
  if (lang === "es") {
    return {
      name: caso.nameEs,
      short: caso.shortEs,
      questions: caso.questions.map((q) => ({ ru: q.ru, lang: q.es })),
      uses: caso.uses.map((u) => ({
        title: u.titleEs,
        explanation: u.explanationEs,
        example: { ru: u.example.ru, lang: u.example.es, highlight: u.example.highlight },
      })),
      exampleSentences: caso.exampleSentences.map((s) => ({ ru: s.ru, lang: s.es, highlight: s.highlight, tag: s.tag })),
      adjectiveEndings: caso.adjectiveEndings,
      pronounTable: caso.pronounTable,
      specialRules: caso.specialRules?.map((r) => ({
        title: r.titleEs,
        explanation: r.explanationEs,
        examples: r.examples,
        question: r.question,
        qa: r.qa,
      })),
      demonstrative: caso.demonstrative,
    };
  }
  const en = CASES_EN[caso.id];
  return {
    name: en.name,
    short: en.short,
    questions: en.questions.map((q) => ({ ru: q.ru, lang: q.en })),
    uses: en.uses.map((u) => ({
      title: u.title,
      explanation: u.explanation,
      example: { ru: u.example.ru, lang: u.example.en, highlight: u.example.highlight },
    })),
    exampleSentences: en.exampleSentences.map((s) => ({ ru: s.ru, lang: s.en, highlight: s.highlight, tag: s.tag })),
    adjectiveEndings: en.adjectiveEndings ?? caso.adjectiveEndings,
    pronounTable: en.pronounTable ?? caso.pronounTable,
    specialRules: en.specialRules ?? caso.specialRules?.map((r) => ({
      title: r.titleEs,
      explanation: r.explanationEs,
      examples: r.examples,
      question: r.question,
      qa: r.qa,
    })),
    demonstrative: caso.demonstrative,
  };
}

export function pickVocab(w: VocabWord, lang: Lang): string {
  if (lang === "es") return w.translation;
  return VOCAB_EN[w.id] ?? w.translation;
}

export function pickSentence(s: PracticeSentence, lang: Lang): string {
  if (lang === "es") return s.es;
  return SENTENCES_EN[s.id] ?? s.es;
}

export function pickOrdering(o: OrderingSentence, lang: Lang): { es: string; explanation: string } {
  if (lang === "es") return { es: o.es, explanation: o.explanation };
  const en = ORDERING_EN[o.id];
  return { es: en?.es ?? o.es, explanation: en?.explanation ?? o.explanation };
}

export function pickFill(f: FillBlank, lang: Lang): string {
  if (lang === "es") return f.es;
  return FILL_BLANKS_EN[f.id] ?? f.es;
}

export function pickAspect(p: AspectPair, lang: Lang) {
  if (lang === "es") {
    return {
      translation: p.translation,
      exampleNsv: p.exampleNsv.es,
      exampleSv: p.exampleSv.es,
    };
  }
  const en = ASPECT_PAIRS_EN[p.nsv];
  return {
    translation: en?.translation ?? p.translation,
    exampleNsv: en?.exampleNsv ?? p.exampleNsv.es,
    exampleSv: en?.exampleSv ?? p.exampleSv.es,
  };
}

export function pickConjug(c: ConjugationQuiz, lang: Lang): string {
  if (lang === "es") return c.translation;
  return CONJUGATIONS_EN[c.id] ?? c.translation;
}

export function pickReading(r: ReadingText, lang: Lang): { text: string; vocab: { ru: string; lang: string }[] } {
  if (lang === "es") {
    return {
      text: r.textEs,
      vocab: r.vocab.map((v) => ({ ru: v.ru, lang: v.es })),
    };
  }
  const en = READING_TEXTS_EN[r.id];
  return {
    text: en?.textEn ?? r.textEs,
    vocab: (en?.vocab ?? r.vocab.map((v) => ({ ru: v.ru, en: v.es }))).map((v) => ({ ru: v.ru, lang: v.en })),
  };
}

// Gender label with colored circle emoji
export function genderLabel(gender: "m" | "f" | "n" | "pl", lang: Lang): string {
  const m: Record<string, string> = {
    m: lang === "es" ? "🔵 Masculino" : "🔵 Masculine",
    f: lang === "es" ? "🔴 Femenino" : "🔴 Feminine",
    n: lang === "es" ? "🟢 Neutro" : "🟢 Neuter",
    pl: lang === "es" ? "🟣 Plural" : "🟣 Plural",
  };
  return m[gender];
}

// Vocabulary category label
export function categoryLabel(cat: string, lang: Lang): string {
  const map: Record<string, { es: string; en: string }> = {
    Personas: { es: "Personas", en: "People" },
    Estudio: { es: "Estudio", en: "Study" },
    Lugares: { es: "Lugares", en: "Places" },
    Comida: { es: "Comida", en: "Food" },
    Tiempo: { es: "Tiempo", en: "Time" },
    Profesiones: { es: "Profesiones", en: "Professions" },
    Familia: { es: "Familia", en: "Family" },
    Transporte: { es: "Transporte", en: "Transport" },
    Animales: { es: "Animales", en: "Animals" },
  };
  return map[cat]?.[lang] ?? cat;
}

// Case name short helper
export function caseName(caso: CaseTheory, lang: Lang): string {
  return lang === "es" ? caso.nameEs : CASES_EN[caso.id].name;
}
export function caseShort(caso: CaseTheory, lang: Lang): string {
  return lang === "es" ? caso.shortEs : CASES_EN[caso.id].short;
}

// ============================================================
//  GRAMMAR SECTIONS — English translations
//  (Parallel structure to GRAMMAR_SECTIONS in russian-data.ts)
// ============================================================

export const GRAMMAR_SECTIONS_EN: Record<string, {
  titleEn: string;
  content: {
    subtitle: string;
    explanation: string;
    examples?: { en: string }[]; // optional when block has only a table
    table?: {
      headers: string[];
      rows: string[][];
    };
  }[];
}> = {
  "aspect-formation": {
    titleEn: "Formation of aspectual pairs (НСВ/СВ)",
    content: [
      {
        subtitle: "Prefixes (most common)",
        explanation: "The perfective aspect (СВ) is formed by adding a prefix to the imperfective (НСВ). The most common prefixes are: на-, вы-, про-, по-, с-, за-, у-, при-, до-, пере-, о-.",
        examples: [
          { en: "to write → to have written" },
          { en: "to read → to have read" },
          { en: "to do → to have done" },
          { en: "to look → to have looked" },
          { en: "to listen → to have listened" },
        ],
      },
      {
        subtitle: "Suffixes -ну- / -и-",
        explanation: "Some verbs change the suffix: НСВ with -ыва-/-ива- or -а-/-я- → СВ with -и- or -ну-.",
        examples: [
          { en: "to jump → to take a jump" },
          { en: "to decide → to have decided" },
          { en: "to repeat → to have repeated" },
          { en: "to show → to have shown" },
        ],
      },
      {
        subtitle: "Internal vowel changes",
        explanation: "Alternation о/а, и/е in the root. The СВ usually has -и- or -о-, the НСВ has -а- or -е-.",
        examples: [
          { en: "to gather → to have gathered" },
          { en: "to answer → to have answered" },
          { en: "to understand → to have understood" },
        ],
      },
      {
        subtitle: "Verbs with distinct roots (suppletive)",
        explanation: "Some aspectual pairs have completely different roots. They must be memorized.",
        examples: [
          { en: "to speak → to say" },
          { en: "to take → to grab" },
          { en: "to put → to have put" },
          { en: "to catch → to have caught" },
        ],
      },
    ],
  },
  "verbs-motion": {
    titleEn: "Verbs of motion",
    content: [
      {
        subtitle: "Unidirectional vs multidirectional verbs",
        explanation: "Russian distinguishes between motion in one direction (unidirectional: идти, ехать) and motion in multiple directions or habitual (multidirectional: ходить, ездить).",
        examples: [
          { en: "to go on foot (one direction, at a specific moment)" },
          { en: "to go on foot (habitual or round trip)" },
          { en: "to go by transport (one direction, at a specific moment)" },
          { en: "to go by transport (habitual or round trip)" },
        ],
      },
      {
        subtitle: "Prefixed verbs of motion",
        explanation: "Prefixes add directional nuances to verbs of motion. Each prefix creates a new aspectual pair.",
        table: {
          headers: ["Prefix", "Meaning", "НСВ", "СВ"],
          rows: [
            ["при-", "arrival", "приходить", "прийти"],
            ["у-", "departure/exit", "уходить", "уйти"],
            ["вы-", "exit outward", "выходить", "выйти"],
            ["в-/во-", "entry inward", "входить", "войти"],
            ["под-", "approach", "подходить", "подойти"],
            ["от-", "move away", "отходить", "отойти"],
            ["пере-", "cross", "переходить", "перейти"],
            ["до-", "reach", "доходить", "дойти"],
            ["об-", "go around", "обходить", "обойти"],
            ["про-", "pass by", "проходить", "пройти"],
          ],
        },
      },
    ],
  },
  "complex-sentences": {
    titleEn: "Complex sentences",
    content: [
      {
        subtitle: "Relative clauses with «который»",
        explanation: "Который (which/who) agrees in gender and number with the noun it replaces, but takes the case according to its function in the subordinate clause. The case depends on the verb or preposition in the subordinate clause.",
        examples: [
          { en: "This is the friend who lives in Moscow. (Nom.)" },
          { en: "This is the friend whom I know. (Acc.)" },
          { en: "This is the friend to whom I call. (Dat.)" },
          { en: "This is the friend with whom I walk. (Inst.)" },
          { en: "This is the friend about whom I speak. (Prep.)" },
        ],
        table: {
          headers: ["Case", "Masc", "Fem", "Neut", "Plural"],
          rows: [
            ["Nominative", "который", "которая", "которое", "которые"],
            ["Genitive", "которого", "которой", "которого", "которых"],
            ["Dative", "которому", "которой", "которому", "которым"],
            ["Accusative", "который/которого", "которую", "которое", "которые/которых"],
            ["Instrumental", "которым", "которой", "которым", "которыми"],
            ["Prepositional", "котором", "которой", "котором", "которых"],
          ],
        },
      },
      {
        subtitle: "Conditional clauses with «если»",
        explanation: "Если... то... (if... then...). There are two types: real (future/present) and unreal (conditional with бы).",
        examples: [
          { en: "If it rains, I will stay home. (real)" },
          { en: "If I had money, I would go to Russia. (unreal)" },
        ],
      },
      {
        subtitle: "Concessive clauses with «хотя»",
        explanation: "Хотя (although) introduces a concession. The main clause expresses what happens despite the condition.",
        examples: [
          { en: "Although it was cold, we walked." },
          { en: "Although I have lived in Moscow for only 6 months, I already know the city quite well." },
        ],
      },
      {
        subtitle: "Purpose clauses with «чтобы»",
        explanation: "Чтобы (so that) expresses purpose or desire. After чтобы, the verb is in the past (было/делал) or in the infinitive.",
        examples: [
          { en: "I came to Russia to study the Russian language." },
          { en: "I want my friend to also come to Moscow." },
          { en: "To be healthy, one must exercise." },
        ],
      },
      {
        subtitle: "Direct and indirect speech",
        explanation: "To convert direct speech into indirect speech: 1) Change personal pronouns. 2) Change verb tenses (present→past). 3) Remove quotation marks. 4) Imperatives → чтобы + past. 5) Questions → ли (whether) or interrogative pronouns.",
        examples: [
          { en: "Anton: «I am going to the cinema» → Anton said that he was going to the cinema." },
          { en: "Mom: «Don't be late!» → Mom told me not to be late." },
          { en: "«Do you know?» → He asked whether I knew." },
        ],
      },
    ],
  },
  "numbers-time": {
    titleEn: "Numbers and time",
    content: [
      {
        subtitle: "Declension of numbers",
        explanation: "Numbers in Russian decline. Cardinal numbers 1, 2, 3, 4 have special rules: after 1 → nominative; 2-4 → genitive singular; 5-20 → genitive plural.",
        table: {
          headers: ["Number", "Noun case", "Example"],
          rows: [
            ["1 (один)", "Nominative", "один студент"],
            ["2, 3, 4", "Genitive singular", "три студента"],
            ["5-20", "Genitive plural", "пять студентов"],
            ["21", "Nominative", "двадцать один студент"],
            ["22-24", "Genitive singular", "двадцать два студента"],
            ["25+", "Genitive plural", "двадцать пять студентов"],
          ],
        },
      },
      {
        subtitle: "Time expressions",
        explanation: "Russian has several ways to express time: years, months, days of the week, seasons, and hours of the day.",
        table: {
          headers: ["Concept", "Russian", "English"],
          rows: [
            ["Days", "понедельник, вторник, среда, четверг, пятница, суббота, воскресенье", "Monday...Sunday"],
            ["Months", "январь, февраль, март, апрель, май, июнь, июль, август, сентябрь, октябрь, ноябрь, декабрь", "January...December"],
            ["Seasons", "зима, весна, лето, осень", "winter, spring, summer, autumn"],
            ["Year", "год", "year"],
            ["Week", "неделя", "week"],
            ["Month", "месяц", "month"],
            ["Day", "день", "day"],
            ["Hour", "час", "hour"],
            ["Minute", "минута", "minute"],
          ],
        },
      },
      {
        subtitle: "Telling time in Russian",
        explanation: "To ask the time: Сколько времени? or Который час? Responses use the nominative for 1 час, and genitive for hours 2-4 (часа) and 5+ (часов).",
        examples: [
          { en: "It is 2 o'clock." },
          { en: "It is 5 o'clock." },
          { en: "7:10." },
          { en: "What time is it?" },
        ],
      },
      {
        subtitle: "Time expressions with cases",
        explanation: "Different cases are used to express time: Prepositional for months/years (в январе, в 2024 году), Accusative for days of the week (в понедельник), Instrumental for seasons (зимой, летом).",
        examples: [
          { en: "in January" },
          { en: "on Monday" },
          { en: "in winter" },
          { en: "last year" },
          { en: "last week" },
        ],
      },
    ],
  },
  "possessive-svoy": {
    titleEn: "The pronoun «свой» (one's own)",
    content: [
      {
        subtitle: "Use of свой vs. мой/твой/его",
        explanation: "Свой is used when the possessor is the subject of the sentence. It declines like мой. It is used for the 3rd person (он/она/они) to avoid ambiguity: 'свой' = one's own, 'его/её/их' = of another person.",
        examples: [
          { en: "I took my (own) book." },
          { en: "He took his (own) book." },
          { en: "He took his (someone else's) book." },
        ],
        table: {
          headers: ["Person", "With свой", "With personal pronoun"],
          rows: [
            ["я", "свой (my own)", "мой (my)"],
            ["ты", "свой (your own)", "твой (your)"],
            ["он", "свой (his own)", "его (his)"],
            ["она", "свой (her own)", "её (her)"],
            ["мы", "свой (our own)", "наш (our)"],
            ["вы", "свой (your own)", "ваш (your)"],
            ["они", "свой (their own)", "их (their)"],
          ],
        },
      },
      {
        subtitle: "Declension of свой",
        explanation: "Свой declines in all cases, just like мой. The key difference: свой always refers to the subject of the sentence.",
        table: {
          headers: ["Case", "Masc", "Fem", "Neut", "Plural"],
          rows: [
            ["Nom.", "свой", "своя", "своё", "свои"],
            ["Gen.", "своего", "своей", "своего", "своих"],
            ["Dat.", "своему", "своей", "своему", "своим"],
            ["Acc.", "свой/своего", "свою", "своё", "свои/своих"],
            ["Inst.", "своим", "своей", "своим", "своими"],
            ["Prep.", "своём", "своей", "своём", "своих"],
          ],
        },
      },
    ],
  },

  // === 15 new grammar sections (English translations) ===
  "verb-conjugation": {
    titleEn: "Verb conjugation (1st and 2nd conjugation)",
    content: [
      {
        subtitle: "Two conjugations",
        explanation: "Russian verbs are grouped into two conjugations according to the vowel of the ending: 1st conjugation (-ешь, -ет, -ем, -ете, -ут/-ют) and 2nd conjugation (-ишь, -ит, -им, -ите, -ат/-ят). Most verbs in -ать/-ять are 1st; verbs in -ить are 2nd.",
        examples: [
          { en: "to read (1st conjugation, regular)" },
          { en: "to speak (2nd conjugation, regular)" },
        ],
        table: {
          headers: ["Pronoun", "1st conj. (читать)", "2nd conj. (говорить)", "1st conj. exception (жить)"],
          rows: [
            ["я", "читаю", "говорю", "живу"],
            ["ты", "читаешь", "говоришь", "живёшь"],
            ["он/она", "читает", "говорит", "живёт"],
            ["мы", "читаем", "говорим", "живём"],
            ["вы", "читаете", "говорите", "живёте"],
            ["они", "читают", "говорят", "живут"],
          ],
        },
      },
      {
        subtitle: "Exceptions of the 2nd conjugation",
        explanation: "Eleven verbs end in -ать/-еть but are conjugated as 2nd conjugation. They must be memorized: гнать, держать, смотреть, видеть, дышать, слышать, ненавидеть, обидеть, терпеть, зависеть, вертеть. Also бежать (mixed) and давать, злиться, стелить (1st).",
        examples: [
          { en: "to look (2nd exception)" },
          { en: "to see (2nd exception)" },
          { en: "to hear (2nd exception)" },
        ],
      },
      {
        subtitle: "Mixed conjugation (бежать, хотеть)",
        explanation: "бежать is conjugated: бегу, бежишь, бежит, бежим, бежите, бегут (1st in plural, 2nd in singular). хотеть: хочу, хочешь, хочет, хотим, хотите, хотят (mixed 1st and 2nd).",
        examples: [
          { en: "to run" },
          { en: "to want" },
        ],
      },
      {
        subtitle: "The verbs «быть» and «есть»",
        explanation: "In the present tense the verb быть (to be) is almost always omitted. In the future it is conjugated with быть: буду, будешь, будет, будем, будете, будут. «Есть» is used for 'there is' / existence: У меня есть книга (I have a book).",
        examples: [
          { en: "I will be in Moscow tomorrow." },
          { en: "I have time." },
          { en: "She did not have time. (быть in neuter past)" },
        ],
      },
    ],
  },
  "verb-tenses": {
    titleEn: "Verb tenses (past, present, future)",
    content: [
      {
        subtitle: "Past",
        explanation: "The past is formed with the stem + -л (masc.), -ла (fem.), -ло (neut.), -ли (plural). It agrees with the subject in gender and number, NOT in person. Verbs in -ти (нести → нёс, несла́), reflexive verbs -ся/-сь (-ся after a consonant, -сь after a vowel).",
        examples: [
          { en: "I was reading the book. (man / woman)" },
          { en: "She was speaking Russian." },
          { en: "We studied in Moscow." },
          { en: "He was carrying the bag. (нести, exception)" },
        ],
        table: {
          headers: ["Person", "Masc", "Fem", "Neut", "Plural"],
          rows: [
            ["я / ты / он", "читал", "—", "—", "—"],
            ["я / ты / она", "—", "читала", "—", "—"],
            ["оно", "—", "—", "читало", "—"],
            ["мы / вы / они", "—", "—", "—", "читали"],
          ],
        },
      },
      {
        subtitle: "Present (НСВ only)",
        explanation: "The present exists only for the imperfective aspect (НСВ). It is formed according to the 1st or 2nd conjugation. The perfective (СВ) has no present: its 'present' is the simple future (прочитаю = I will have read).",
        examples: [
          { en: "I read the book every day." },
          { en: "She is writing a letter." },
        ],
      },
      {
        subtitle: "Simple future (СВ only)",
        explanation: "The simple future is formed by conjugating a perfective verb: напишу, напишешь, напишет... It indicates a future action viewed as a result.",
        examples: [
          { en: "I will write the letter tomorrow." },
          { en: "He will finish reading the book by evening." },
        ],
      },
      {
        subtitle: "Compound future (НСВ only)",
        explanation: "To express a prolonged or repetitive future action (process), 'быть' in the future + infinitive of the imperfective (НСВ) is used: буду читать, будешь писать, будут работать.",
        examples: [
          { en: "I will read all evening." },
          { en: "What will you do tomorrow?" },
        ],
      },
    ],
  },
  "imperative-mood": {
    titleEn: "Imperative mood (formation and use)",
    content: [
      {
        subtitle: "Regular formation",
        explanation: "Imperative: stem of the 1st person singular + -и (if stressed) or -й (if not). If the 1st person ends in -ую/-юю → -уй/-юй. Plural: add -те.",
        examples: [
          { en: "to read → read!" },
          { en: "to write → write!" },
          { en: "to speak → speak!" },
          { en: "to study → study!" },
        ],
      },
      {
        subtitle: "Formal and polite imperative (-те)",
        explanation: "To address someone politely (formal вы) or several people, add -те to the imperative: читайте, говорите. This is the form used in formal situations, with strangers, and in official correspondence.",
        examples: [
          { en: "Please, speak more slowly. (formal)" },
          { en: "Wait for me, please. (formal/plural)" },
          { en: "Show me your passport, please. (formal)" },
        ],
      },
      {
        subtitle: "Irregular and frequent imperatives",
        explanation: "Some imperatives do not follow the regular rule: дать → дай/дайте, есть → ешь/ешьте, лечь → ляг/лягте, ехать → поезжай/поезжайте (not «ехай»), бежать → беги/бегите, пить → пей/пейте.",
        examples: [
          { en: "Give me the book, please." },
          { en: "Eat the soup!" },
          { en: "Go straight. (not: ехай)" },
          { en: "Go to sleep." },
        ],
      },
      {
        subtitle: "Polite invitation with «давай / давайте»",
        explanation: "To propose a joint action: давай / давайте + infinitive (НСВ or СВ), or «давай + 1st person plural»: Давай пообедаем (Let's have lunch), Давайте учиться вместе (Let's study together).",
        examples: [
          { en: "Let's get to know each other!" },
          { en: "Let's go to Moscow together." },
          { en: "Let's work." },
        ],
      },
    ],
  },
  "reflexive-verbs": {
    titleEn: "Reflexive verbs (-ся / -сь)",
    content: [
      {
        subtitle: "Form: -ся / -сь",
        explanation: "The postfix -ся is added after a consonant (-юсь, -шся); -сь after a vowel (я моюсь, она моется). -ся = pure reflexive (to wash oneself), reciprocal (to see each other), passive-reflexive (книга продаётся — the book is sold), intransitive (мне нравится — I like).",
        examples: [
          { en: "I wash (myself) every morning. (reflexive)" },
          { en: "They met in the park. (reciprocal)" },
          { en: "The book is sold in the shop. (passive)" },
          { en: "I like Moscow. (intransitive)" },
        ],
      },
      {
        subtitle: "Verbs that are only reflexive",
        explanation: "There are verbs that exist only with -ся (without a non-reflexive form): смеяться (to laugh), бояться (to fear), надеяться (to hope), нравиться (to be pleasing), стараться (to try), оставаться (to stay), получаться (to turn out), казаться (to seem).",
        examples: [
          { en: "He is afraid of the dark." },
          { en: "The children are laughing." },
          { en: "Masha hopes for the best." },
        ],
      },
      {
        subtitle: "Difference between reflexive / non-reflexive",
        explanation: "Many verbs change meaning with -ся: возвращать (to return something) → возвращаться (to come back); останавливать (to stop something) → останавливаться (to stop oneself); начинать (to start something) → начинаться (to begin, by itself).",
        examples: [
          { en: "I return the book. → I return home." },
          { en: "The lesson starts at 9. → The teacher starts the lesson." },
        ],
        table: {
          headers: ["Verb", "Meaning", "With -ся", "Meaning with -ся"],
          rows: [
            ["возвращать", "to return", "возвращаться", "to come back"],
            ["останавливать", "to stop (something)", "останавливаться", "to stop (oneself)"],
            ["начинать", "to start (something)", "начинаться", "to begin (by itself)"],
            ["открывать", "to open (something)", "открываться", "to open"],
            ["собирать", "to gather", "собираться", "to gather; to prepare"],
          ],
        },
      },
    ],
  },
  "short-adjectives": {
    titleEn: "Short form of adjectives",
    content: [
      {
        subtitle: "Formation of the short form",
        explanation: "It is formed by removing the ending of the long masculine: новый → нов, новая → нова, новое → ново, новые → новы. In soft adjectives: синий → синь (rare in use). Used only as a predicate (not as an attribute).",
        examples: [
          { en: "Moscow is beautiful. (not: красивая in the predicate)" },
          { en: "This question is important." },
          { en: "The book is interesting." },
          { en: "The children are ready." },
        ],
        table: {
          headers: ["Long", "Short masc", "Short fem", "Short neut", "Short plural"],
          rows: [
            ["новый", "нов", "нова", "ново", "новы"],
            ["важный", "важен", "важна", "важно", "важны"],
            ["красивый", "красив", "красива", "красиво", "красивы"],
            ["свободный", "свободен", "свободна", "свободно", "свободны"],
            ["готовый", "готов", "готова", "готово", "готовы"],
          ],
        },
      },
      {
        subtitle: "«ь theme»: fugitive consonant",
        explanation: "In adjectives whose stem ends in -н- preceded by a consonant, the short masculine inserts «е» or «ё» (fugitive consonant): сильный → силен, полный → полон, голодный → голоден, больной → болен.",
        examples: [
          { en: "He is strong. (from сильный)" },
          { en: "I am hungry. (from голодный)" },
          { en: "He is sick. (from больной)" },
        ],
      },
      {
        subtitle: "Main uses",
        explanation: "The short form is used especially in predicates in formal/literary style, in proverbs and set phrases, and in impersonal constructions with a dative complement: Мне холодно (I am cold), Ему весело (He is having fun), Это ясно (This is clear).",
        examples: [
          { en: "The city is beautiful in autumn. (formal)" },
          { en: "I am cold. (impersonal)" },
          { en: "We find it interesting." },
          { en: "Friendship is strong. (proverbial)" },
        ],
      },
    ],
  },
  "pronoun-system": {
    titleEn: "Complete pronoun system",
    content: [
      {
        subtitle: "Personal — full declension",
        explanation: "Personal pronouns decline in all 6 cases. он/она/оно have a special genitive: его/её/его. они has the genitive их (not the verb «их»).",
        examples: [
          { en: "I am going to school. (Nom.)" },
          { en: "I don't have time. (Gen.: меня)" },
          { en: "I am cold. (Dat.: мне)" },
          { en: "I see him. (Acc.: его)" },
          { en: "We are going with him. (Inst.: ним)" },
          { en: "I am thinking about him. (Prep.: нём)" },
        ],
        table: {
          headers: ["Case", "я", "ты", "он", "она", "мы", "вы", "они"],
          rows: [
            ["Nom.", "я", "ты", "он", "она", "мы", "вы", "они"],
            ["Gen.", "меня", "тебя", "его", "её", "нас", "вас", "их"],
            ["Dat.", "мне", "тебе", "ему", "ей", "нам", "вам", "им"],
            ["Acc.", "меня", "тебя", "его", "её", "нас", "вас", "их"],
            ["Inst.", "мной", "тобой", "им", "ей", "нами", "вами", "ими"],
            ["Prep.", "мне", "тебе", "нём", "ней", "нас", "вас", "них"],
          ],
        },
      },
      {
        subtitle: "Possessives — declension of мой, твой, наш, ваш",
        explanation: "Possessives decline like soft adjectives. его/её/их do NOT decline. The construction «у + genitive» is used for possession: У меня есть книга (I have a book).",
        examples: [
          { en: "This is my friend. (masc Nom.)" },
          { en: "I see my (female) friend. (fem Acc.: мою)" },
          { en: "We are talking about our friend. (Prep.: нашем)" },
          { en: "My friend has a car. (Gen.: моего)" },
        ],
      },
      {
        subtitle: "Demonstratives: этот, тот, такой, столько",
        explanation: "этот (this), тот (that): decline in all 6 cases. такой (such/of this kind), столько (so many). Demonstratives agree with the noun in gender, number, and case.",
        examples: [
          { en: "This student studies well." },
          { en: "I know that person." },
          { en: "In that case..." },
          { en: "So many books!" },
        ],
      },
      {
        subtitle: "Interrogatives: кто, что, какой, чей, сколько, где, куда, откуда",
        explanation: "кто (who) declines like a noun (кто, кого, кому, кого, кем, ком). что (what) has genitive/dative/acc. чего, чему, что, чем, чём. чей declines like a possessive. какой declines like an adjective.",
        examples: [
          { en: "Who is it? — It is my brother." },
          { en: "What are you doing?" },
          { en: "Whose book is this? — Mine." },
          { en: "Which language are you studying?" },
        ],
      },
    ],
  },
  "numerals-system": {
    titleEn: "Numerals (cardinal, ordinal, collective)",
    content: [
      {
        subtitle: "Cardinals 1-20",
        explanation: "Cardinals from 1 to 20: один (1), две (2 fem.), три (3), четыре (4), пять (5), шесть (6), семь (7), восемь (8), девять (9), десять (10), одиннадцать (11), двенадцать (12), тринадцать (13), четырнадцать (14), пятнадцать (15), шестнадцать (16), семнадцать (17), восемнадцать (18), девятнадцать (19), двадцать (20).",
        examples: [
          { en: "I have one brother and two sisters." },
          { en: "There are five books on the table." },
        ],
        table: {
          headers: ["Number", "Russian", "Number", "Russian"],
          rows: [
            ["1", "один (m), одна (f), одно (n)", "11", "одиннадцать"],
            ["2", "два (m/n), две (f)", "12", "двенадцать"],
            ["3", "три", "13", "тринадцать"],
            ["4", "четыре", "14", "четырнадцать"],
            ["5", "пять", "15", "пятнадцать"],
            ["6", "шесть", "16", "шестнадцать"],
            ["7", "семь", "17", "семнадцать"],
            ["8", "восемь", "18", "восемнадцать"],
            ["9", "девять", "19", "девятнадцать"],
            ["10", "десять", "20", "двадцать"],
          ],
        },
      },
      {
        subtitle: "Tens, hundreds, thousands",
        explanation: "Tens: двадцать (20), тридцать (30), сорок (40, irregular), пятьдесят (50), шестьдесят (60), семьдесят (70), восемьдесят (80), девяносто (90, irregular), сто (100), двести (200), триста (300), четыреста (400), пятьсот (500), шестьсот (600), семьсот (700), восемьсот (800), девятьсот (900), тысяча (1000), миллион (10⁶), миллиард (10⁹).",
        examples: [
          { en: "forty rubles" },
          { en: "ninety minutes" },
          { en: "two hundred and fifty rubles" },
          { en: "five thousand students" },
        ],
      },
      {
        subtitle: "Ordinals",
        explanation: "Ordinals: первый (1st), второй (2nd), третий (3rd, irregular), четвёртый (4th), пятый (5th), шестой (6th), седьмой (7th), восьмой (8th), девятый (9th), десятый (10th). They decline like adjectives. For '21st' = двадцать первый.",
        examples: [
          { en: "This is my first time in Moscow." },
          { en: "He lives on the fifth floor." },
          { en: "the twenty-first century" },
        ],
      },
      {
        subtitle: "Agreement: key rules",
        explanation: "After 1 → nominative singular (один студент). After 2, 3, 4 → genitive singular (два студента). After 5+ → genitive plural (пять студентов). For compound numbers, the last digit governs: 21 студент, 22 студента, 25 студентов.",
        examples: [
          { en: "1 student, 2 students, 5 students" },
          { en: "21 students, 22 students" },
        ],
      },
    ],
  },
  "basic-conjunctions": {
    titleEn: "Basic conjunctions and linkers",
    content: [
      {
        subtitle: "Copulative: и, тоже, также",
        explanation: "и (and), тоже (also, between clauses), также (also, more formal). «а» (and/but, soft contrast). «и... и...» = both... and... (copulative emphasis).",
        examples: [
          { en: "I read and write." },
          { en: "Masha studies in Moscow, and I — in St. Petersburg." },
          { en: "Both my friend and I love Russian music." },
          { en: "I also want to go." },
        ],
      },
      {
        subtitle: "Disjunctive: или, либо",
        explanation: "или (or), либо (or, more formal). «или... или...» = either... or... (exclusive disjunction). «ни... ни...» = neither... nor... (with negation).",
        examples: [
          { en: "Do you want tea or coffee?" },
          { en: "Either you go, or I go." },
          { en: "I know neither English nor German." },
        ],
      },
      {
        subtitle: "Adversative: но, однако, зато",
        explanation: "но (but), однако (however, formal), зато (on the other hand, conversely — often with a positive nuance). «а» also introduces contrast.",
        examples: [
          { en: "I am tired but satisfied." },
          { en: "The book is expensive, but on the other hand it is interesting." },
          { en: "He is young, however very talented. (formal)" },
        ],
      },
      {
        subtitle: "Causal: потому что, так как, поскольку",
        explanation: "потому что (because, after the main clause), так как (since, more formal), поскольку (given that, formal), ибо (for, literary).",
        examples: [
          { en: "I study Russian because I love Russian culture." },
          { en: "Since it was late, we went home." },
          { en: "Since you asked, I will answer. (formal)" },
        ],
      },
      {
        subtitle: "Consecutive: поэтому, так что",
        explanation: "поэтому (therefore, so), так что (so, so that). «поэтому» introduces the consequence as a new clause; «так что» links more closely.",
        examples: [
          { en: "It rained hard, so we stayed home." },
          { en: "I am tired, so I'll go to sleep." },
        ],
      },
    ],
  },
  "negation": {
    titleEn: "Negation (не, нет, ни)",
    content: [
      {
        subtitle: "«не» with verbs",
        explanation: "«не» is placed directly before the verb: не хочу, не знаю, не был. With compound verbs with «быть» in the future: не буду, не будет. «не» + impersonal verb in the past: Я не был / не была (with gender).",
        examples: [
          { en: "I don't understand." },
          { en: "I have not been to Moscow. (man)" },
          { en: "She has not been to Moscow." },
        ],
      },
      {
        subtitle: "«нет» = there is not / is not",
        explanation: "«нет» is used in existential clauses with the genitive: У меня нет времени (I don't have time). Здесь нет студентов (There are no students here). Вчера не было уроков (Yesterday there were no lessons).",
        examples: [
          { en: "I don't have a car." },
          { en: "There is no telephone here." },
          { en: "Yesterday it did not rain." },
          { en: "Tomorrow there will be no exam." },
        ],
      },
      {
        subtitle: "«ни» emphatic negative particle",
        explanation: "«ни» is used in double constructions «ни... ни...» (= neither... nor...): Я не знаю ни английского, ни немецкого. Also in fixed expressions: никто (nobody), ничто (nothing), нигде (nowhere), никогда (never), никак (in no way).",
        examples: [
          { en: "I saw no one." },
          { en: "I know nothing." },
          { en: "He has never been to Russia." },
          { en: "I found the book nowhere." },
          { en: "I know neither French nor German. (double)" },
        ],
      },
      {
        subtitle: "Negation with pronouns: «не» vs «ни»",
        explanation: "With negative pronouns (никто, ничто, никакой) double negation is required: the verb goes with «не»: Я никого не видел (literally: I nobody did not see). In contrast: «не кого» (there is no one whom) — without duplication.",
        examples: [
          { en: "Nobody came. (double negation)" },
          { en: "Nothing matters." },
          { en: "I have nothing to say. (without duplication)" },
        ],
      },
    ],
  },
  "participles": {
    titleEn: "Participles (active and passive)",
    content: [
      {
        subtitle: "Present active participle (НСВ)",
        explanation: "Formed with the 3rd person plural (они) without -ут/-ют/-ат/-ят + -ущий/-ущая/-ущее/-ущие (1st conjugation) or -ащий/-ащая/-ащее/-ащие (2nd conjugation). Means: the one doing the action in the present.",
        examples: [
          { en: "reader" },
          { en: "The student who is reading the book is my friend." },
          { en: "the one who is speaking" },
          { en: "The girl who is speaking Russian is from Moscow." },
        ],
      },
      {
        subtitle: "Past active participle (НСВ and СВ)",
        explanation: "Stem of the masculine past + -вший/-вшая/-вшее/-вшие: читавший, говоривший. Means: the one who was doing / has done the action.",
        examples: [
          { en: "the one who was writing" },
          { en: "The students who wrote the test left." },
          { en: "The friend who lived in Moscow has arrived." },
        ],
      },
      {
        subtitle: "Present passive participle (НСВ)",
        explanation: "Stem of the 1st person plural (мы) without -ем/-им + -емый/-ая/-ое/-ые (1st) or -имый (-ая/-ое/-ые) (2nd). Means: the one receiving the action in the present. Passive form of the present.",
        examples: [
          { en: "that which is being read" },
          { en: "loved (passive participle)" },
          { en: "The book read by everyone is interesting." },
        ],
      },
      {
        subtitle: "Past passive participle",
        explanation: "Frequent forms: -нн- (from verbs in -ать/-ять: прочитанный, написанный), -енн- (from verbs in -ить/-еть: построенный, решенный), -т- (irregular forms: взятый, начатый, понятый). Means: that which has received the action.",
        examples: [
          { en: "read" },
          { en: "written" },
          { en: "solved" },
          { en: "taken" },
          { en: "The book read by me is very interesting." },
        ],
      },
      {
        subtitle: "Passive construction with -ся",
        explanation: "Alternative to the passive participle: use the verb with -ся in the 3rd person: Книга читается всеми (The book is read by everyone). More frequent in spoken language than the past passive participle.",
        examples: [
          { en: "The house is being built by the workers." },
          { en: "This novel is being written by a famous author." },
        ],
      },
    ],
  },
  "gerunds": {
    titleEn: "Gerunds (НСВ and СВ)",
    content: [
      {
        subtitle: "Imperfective gerund (НСВ)",
        explanation: "Formed with the stem of «они» + -я (1st and 2nd conjugation): читать → читая, говорить → говоря, писать → (пишут) → пиша (rare, «написывая» is used instead). Indicates action simultaneous with the main verb.",
        examples: [
          { en: "While reading the book, I was taking notes." },
          { en: "Speaking Russian, he made mistakes." },
          { en: "Going to school, I met a friend." },
        ],
      },
      {
        subtitle: "Perfective gerund (СВ)",
        explanation: "Formed with the stem of the masculine past + -в / -вши / -ши: прочитать → прочитав, написать → написав, увидеть → увидев. Indicates action prior to the main verb. -вши with reflexives: умывшись.",
        examples: [
          { en: "Having read the book, I went to sleep." },
          { en: "Having finished university, he became an engineer." },
          { en: "Having smiled, she left." },
        ],
      },
      {
        subtitle: "Rules of use",
        explanation: "The subject of the gerund must be the same as that of the main verb. Common mistake!: «Идя домой, начался дождь» is incorrect (the subject of «начался» is «дождь», not «I»). Correct: «Когда я шёл домой, начался дождь».",
        examples: [
          { en: "While reading, I take notes. (correct)" },
          { en: "Approaching the city, it started to rain. (incorrect)" },
        ],
      },
    ],
  },
  "conditional-mood": {
    titleEn: "Conditional mood (бы)",
    content: [
      {
        subtitle: "Real conditional",
        explanation: "If the condition is real: «если + future» → future. Если будет время, я приду (If I have time, I will come). If the condition is permanent: «если + present» → present: Если хочешь, идём (If you want, let's go).",
        examples: [
          { en: "If it rains, I will stay home." },
          { en: "If you want, we are going to the cinema." },
        ],
      },
      {
        subtitle: "Unreal conditional (subjunctive)",
        explanation: "Unreal conditional with «бы» (particle) + past. бы can go after если, after the verb, or after the pronoun. If the subject is in the past, бы follows it: я бы пошёл (I would go).",
        examples: [
          { en: "If I had money, I would go to Russia." },
          { en: "I would read this book if I had time." },
          { en: "In your place, I would not do that. (formal)" },
        ],
      },
      {
        subtitle: "Wishes with бы",
        explanation: "«бы» with the past expresses a polite wish: Я бы хотел (I would like), Я бы хотел поехать (I would like to go). Softer than «хочу» (I want). «Хотелось бы» is even more polite.",
        examples: [
          { en: "I would like a cup of coffee." },
          { en: "I would like to know your opinion. (formal)" },
          { en: "I would like to meet you. (formal)" },
        ],
      },
    ],
  },
  "word-formation": {
    titleEn: "Word formation",
    content: [
      {
        subtitle: "Spatial and directional prefixes",
        explanation: "Prefixes modify the meaning of verbs and nouns. The most frequent: при- (arrival), у- (departure), вы- (exit), в-/во- (entry), под- (approach), от- (moving away), пере- (crossing), до- (reaching), об- (going around), про- (passing by), на- (accumulation), с-/со- (descent/union), за- (beginning).",
        examples: [
          { en: "to go → to arrive, to leave, to enter, to exit, to reach, to cross" },
          { en: "to run → to arrive running, to flee, to enter running, to exit running" },
        ],
        table: {
          headers: ["Prefix", "Meaning", "НСВ verb", "СВ verb"],
          rows: [
            ["при-", "arrival", "приходить", "прийти"],
            ["у-", "departure", "уходить", "уйти"],
            ["вы-", "exit", "выходить", "выйти"],
            ["в-/во-", "entry", "входить", "войти"],
            ["пере-", "crossing", "переходить", "перейти"],
            ["до-", "reaching", "доходить", "дойти"],
            ["об-", "going around", "обходить", "обойти"],
          ],
        },
      },
      {
        subtitle: "Noun suffixes: people",
        explanation: "-тель (profession: учитель, строитель, писатель), -ник (agent/object: ученик, рабочий → worker), -ик (diminutive-professional: студентик, школьник), -ист (of Greek origin: журналист, таксист), -ка (feminine: студентка, учительница), -ость (abstract: радость, нежность).",
        examples: [
          { en: "to teach → teacher (m/f)" },
          { en: "to build → builder" },
          { en: "to work → worker" },
          { en: "magazine → journalist" },
        ],
      },
      {
        subtitle: "Adjective suffixes",
        explanation: "-н- (basic: книга → книжный, музыка → музыкальный), -ск- (relational: Москва → московский, университет → университетский), -ов-/-ев- (material: дуб → дубовый, песок → песчаный), -к- (diminutive: маленький, короткий), -лив- (prone to: разговорчивый, ленивый), -чив- (with tendency: находчивый).",
        examples: [
          { en: "Moscow → Muscovite" },
          { en: "forest → of the forest" },
          { en: "book → of a book" },
          { en: "sea → maritime" },
        ],
      },
    ],
  },
  "compound-conjunctions": {
    titleEn: "Compound conjunctions and formal linkers",
    content: [
      {
        subtitle: "Formal concessives",
        explanation: "несмотря на + accusative (in spite of), хотя (although), несмотря на то что (in spite of the fact that). Formal conciseness very frequent in journalistic and academic texts.",
        examples: [
          { en: "In spite of the rain, we went for a walk." },
          { en: "In spite of the fact that it was late, he kept working." },
          { en: "Although I am tired, I am satisfied with the result." },
        ],
      },
      {
        subtitle: "Formal causals",
        explanation: "в связи с + instrumental (in connection with / due to), благодаря + dative (thanks to — positive nuance), из-за + genitive (because of — negative nuance), по причине + genitive (for the reason of — formal), в результате + genitive (as a result of).",
        examples: [
          { en: "Due to bad weather, the flight has been postponed. (formal)" },
          { en: "Thanks to the doctor, he recovered." },
          { en: "Because of the traffic jams, I was late." },
          { en: "As a result of the reforms, the economy grew." },
        ],
      },
      {
        subtitle: "Formal temporals",
        explanation: "в течение + genitive (during), в продолжение + genitive (during, formal), в заключение (in conclusion), до того как (before + past), после того как (after), с тех пор как (since), как только (as soon as).",
        examples: [
          { en: "In the course of an hour, I will finish the book." },
          { en: "After I had lunch, I went for a walk." },
          { en: "As soon as I arrived, it started to rain." },
          { en: "In conclusion, I would like to thank you." },
        ],
      },
      {
        subtitle: "Formal consecutive and final",
        explanation: "таким образом (thus / in this way), следовательно (consequently), значит (so), в результате (as a result), с целью + genitive (with the aim of), ради + genitive (for the sake of), для того чтобы (so that).",
        examples: [
          { en: "Thus, we have reached a conclusion. (formal)" },
          { en: "Consequently, the plan must be changed. (formal)" },
          { en: "I came with the aim of studying Russian. (formal)" },
          { en: "To learn a language, one must read a lot." },
        ],
      },
    ],
  },
  "reported-speech": {
    titleEn: "Advanced reported speech",
    content: [
      {
        subtitle: "Statements: что + past",
        explanation: "With verbs of saying (сказать, говорить, ответить, спросить) in the past, direct speech is transformed: present → past, future → future in the past, first-person pronouns → third-person.",
        examples: [
          { en: "Anton: «I work in a bank» → Anton said that he works/worked in a bank." },
          { en: "Masha: «I will study Russian» → Masha said that she will/would study Russian." },
        ],
      },
      {
        subtitle: "General questions: ли",
        explanation: "Yes/no questions are introduced with «ли» (whether) after the verb/pronoun. The order is: subject + ли + verb. «Ты знаешь?» → «Он спросил, знаю ли я» (He asked whether I knew).",
        examples: [
          { en: "«Do you know Anton?» → He asked whether I knew Anton." },
          { en: "«Is there a metro in Moscow?» → The tourist asked whether there is a metro in Moscow." },
        ],
      },
      {
        subtitle: "Questions with interrogative pronouns",
        explanation: "Questions with interrogative words (кто, что, где, куда, когда, почему, как, чей, какой) are introduced directly, without «ли». The order changes: the interrogative goes at the beginning.",
        examples: [
          { en: "«Where do you live?» → He asked where I live." },
          { en: "«What time is it?» → He asked what time it was." },
          { en: "«Why were you late?» → The teacher asked why I had been late." },
        ],
      },
      {
        subtitle: "Indirect imperatives: чтобы + past",
        explanation: "Imperatives in reported speech are transformed into «чтобы + past»: «Помоги мне!» → Он попросил, чтобы я ему помогал (He asked me to help him). «Не приходи!» → Он сказал, чтобы я не приходил.",
        examples: [
          { en: "Mom: «Don't be late!» → Mom said that I shouldn't be late." },
          { en: "Teacher: «Repeat the rule» → The teacher asked us to repeat the rule." },
          { en: "Doctor: «Take the medicine» → The doctor advised me to take the medicine." },
        ],
      },
    ],
  },
};

// Pick localized grammar section (Spanish or English)
export function pickGrammar(g: GrammarSection, lang: Lang): {
  title: string;
  content: {
    subtitle: string;
    explanation: string;
    examples: { ru: string; lang: string }[];
    table?: {
      headers: string[];
      rows: string[][];
    };
  }[];
} {
  if (lang === "es") {
    return {
      title: g.titleEs,
      content: g.content.map((c) => ({
        subtitle: c.subtitle,
        explanation: c.explanation,
        examples: (c.examples ?? []).map((e) => ({ ru: e.ru, lang: e.es })),
        table: c.table,
      })),
    };
  }
  const en = GRAMMAR_SECTIONS_EN[g.id];
  if (!en) {
    return {
      title: g.titleEs,
      content: g.content.map((c) => ({
        subtitle: c.subtitle,
        explanation: c.explanation,
        examples: (c.examples ?? []).map((e) => ({ ru: e.ru, lang: e.es })),
        table: c.table,
      })),
    };
  }
  return {
    title: en.titleEn,
    content: en.content.map((c, i) => ({
      subtitle: c.subtitle,
      explanation: c.explanation,
      examples: (c.examples ?? []).map((e, j) => ({
        ru: g.content[i]?.examples?.[j]?.ru ?? "",
        lang: e.en,
      })),
      table: c.table,
    })),
  };
}
