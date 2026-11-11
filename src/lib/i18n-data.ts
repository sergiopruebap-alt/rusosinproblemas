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
  exampleSentences: { ru: string; en: string; highlight: string[] }[];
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
      { ru: "Мой брат работает в банке.", en: "My brother works in a bank.", highlight: ["брат"] },
      { ru: "Это новая книга.", en: "This is a new book.", highlight: ["Это", "книга"] },
      { ru: "Преподаватель объясняет правило.", en: "The teacher explains the rule.", highlight: ["Преподаватель"] },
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
        title: "Spelling rule: и instead of ы",
        explanation:
          "After the consonants г, к, х, ж, ч, ш, щ we never write ы; we write и. That is why the genitive singular feminine of «книга», «ручка», «задача» ends in -и (not -ы).",
        example: {
          ru: "У меня нет ручки.",
          en: "I have no pen. (not: ручкы)",
          highlight: ["ручки"],
        },
      },
      {
        title: "Irregular plurals and special forms",
        explanation:
          "Some nouns have an irregular genitive plural: друг → друзей, брат → братьев, сын → сыновей, стул → стульев. Nouns in -мя (имя, время) take genitive in -ени: имя → имени, время → времени. мать → матери, дочь → дочери.",
        example: {
          ru: "У него много друзей.",
          en: "He has many friends. (друг → друзей)",
          highlight: ["друзей"],
        },
      },
    ],
    exampleSentences: [
      { ru: "У меня есть брат.", en: "I have a brother.", highlight: ["У", "меня"] },
      { ru: "Сегодня нет уроков.", en: "Today there are no classes.", highlight: ["нет", "уроков"] },
      { ru: "Цвет книги — красный.", en: "The color of the book is red.", highlight: ["книги"] },
      { ru: "Чашка кофе, пожалуйста.", en: "A cup of coffee, please.", highlight: ["кофе"] },
      { ru: "Я из Испании.", en: "I am from Spain.", highlight: ["из", "Испании"] },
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
      { ru: "Мама звонит бабушке.", en: "Mom calls grandma.", highlight: ["бабушке"] },
      { ru: "Студент отвечает преподавателю.", en: "The student answers the teacher.", highlight: ["преподавателю"] },
      { ru: "Брату двадцать лет.", en: "The brother is twenty years old.", highlight: ["Брату", "лет"] },
      { ru: "Мы идём к друзьям.", en: "We are going to our friends' place.", highlight: ["к", "друзьям"] },
      { ru: "Мне нужен словарь.", en: "I need a dictionary. (lit.: To me is necessary…)", highlight: ["Мне"] },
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
      { ru: "Она читает газету.", en: "She reads the newspaper.", highlight: ["газету"] },
      { ru: "Я люблю музыку.", en: "I love music.", highlight: ["музыку"] },
      { ru: "Студенты слушают преподавателя.", en: "The students listen to the teacher.", highlight: ["преподавателя"] },
      { ru: "Летом мы едем на море.", en: "In summer we go to the sea.", highlight: ["на", "море"] },
      { ru: "Он знает русский язык.", en: "He knows Russian.", highlight: ["язык"] },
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
      { ru: "Я ем суп ложкой.", en: "I eat soup with a spoon.", highlight: ["ложкой"] },
      { ru: "Антон разговаривает с учителем.", en: "Anton talks with the teacher.", highlight: ["с", "учителем"] },
      { ru: "Дети идут в школу с мамой.", en: "The children go to school with mom.", highlight: ["с", "мамой"] },
      { ru: "Мой дедушка был инженером.", en: "My grandpa was an engineer.", highlight: ["инженером"] },
      { ru: "Самолёт летит над городом.", en: "The plane flies over the city.", highlight: ["над", "городом"] },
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
      { ru: "Я живу в Москве.", en: "I live in Moscow.", highlight: ["в", "Москве"] },
      { ru: "Студенты сидят в аудитории.", en: "The students are sitting in the classroom.", highlight: ["в", "аудитории"] },
      { ru: "Она думает о лете.", en: "She thinks about summer.", highlight: ["о", "лете"] },
      { ru: "Книга на полке.", en: "The book is on the shelf.", highlight: ["на", "полке"] },
      { ru: "Мы едем на поезде.", en: "We travel by train.", highlight: ["на", "поезде"] },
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
  "звонить": { translation: "call (by phone)", exampleNsv: "I call home every day.", exampleSv: "Yesterday I called mom." },
  "спрашивать": { translation: "ask", exampleNsv: "The student asks the teacher.", exampleSv: "I asked a passerby for directions." },
  "отвечать": { translation: "answer", exampleNsv: "The student answers the question.", exampleSv: "He answered correctly." },
  "помогать": { translation: "help", exampleNsv: "Mom helps the children.", exampleSv: "A friend helped me with the task." },
  "рассказывать": { translation: "tell / narrate", exampleNsv: "Grandma tells a fairy tale.", exampleSv: "He told us the news." },
  "показывать": { translation: "show", exampleNsv: "The teacher shows the map.", exampleSv: "Please show your tickets." },
  "думать": { translation: "think", exampleNsv: "I think about you.", exampleSv: "I thought and decided." },
  "понимать": { translation: "understand", exampleNsv: "I understand Russian.", exampleSv: "Finally I understood the rule." },
  "забывать": { translation: "forget", exampleNsv: "I often forget words.", exampleSv: "I forgot the book at home." },
  "встречать": { translation: "meet / encounter", exampleNsv: "I meet a friend at the cafe.", exampleSv: "We met in the park." },
  "приглашать": { translation: "invite", exampleNsv: "I invite friends over.", exampleSv: "Anton invited us to the circus." },
  "дарить": { translation: "give as a gift", exampleNsv: "I give mom flowers.", exampleSv: "He gave her a dog." },
  "фотографировать": { translation: "photograph", exampleNsv: "The tourist photographs the city.", exampleSv: "I photographed the monument." },
  "опаздывать": { translation: "be late", exampleNsv: "The student is late for class.", exampleSv: "John was late for class." },
  "вставать": { translation: "get up / stand up", exampleNsv: "I get up early in the morning.", exampleSv: "I got up at 7 o'clock." },
  "заниматься": { translation: "study / exercise", exampleNsv: "I exercise.", exampleSv: "He took up music." },
  "интересоваться": { translation: "be interested in", exampleNsv: "I am interested in music.", exampleSv: "He became interested in history." },
  "гордиться": { translation: "be proud of", exampleNsv: "I am proud of my son.", exampleSv: "Mom was proud of the children." },
  "советовать": { translation: "advise", exampleNsv: "The teacher advises reading books.", exampleSv: "What do you advise?" },
  "поздравлять": { translation: "congratulate", exampleNsv: "I congratulate you on your birthday!", exampleSv: "Klara congratulated Anna." },
  "выступать": { translation: "perform / speak", exampleNsv: "The poet performs at the evening.", exampleSv: "The singer performed at the concert." },
  "танцевать": { translation: "dance", exampleNsv: "Young people dance at the disco.", exampleSv: "We danced a bit and rested." },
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
      exampleSentences: caso.exampleSentences.map((s) => ({ ru: s.ru, lang: s.es, highlight: s.highlight })),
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
    exampleSentences: en.exampleSentences.map((s) => ({ ru: s.ru, lang: s.en, highlight: s.highlight })),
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
