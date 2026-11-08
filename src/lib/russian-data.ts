// ============================================================
//  BASE DE DATOS DE GRAMÁTICA RUSA
//  6 casos + aspectos verbales (НСВ/СВ) + vocabulario + textos
//  Todo con subtítulos y traducciones al español
// ============================================================

export type CaseId =
  | "nominative"
  | "genitive"
  | "dative"
  | "accusative"
  | "instrumental"
  | "prepositional";

export interface CaseTheory {
  id: CaseId;
  nameRu: string;
  nameRuAccent: string; // con marca de acento
  nameEs: string;
  shortEs: string;
  color: string; // tailwind text-bg color base
  questions: { ru: string; es: string }[];
  uses: {
    titleEs: string;
    explanationEs: string;
    example: { ru: string; es: string; highlight: string[] };
  }[];
  endings: {
    gender: string; // masculine / feminine / neuter / plural
    singular: string;
    plural: string;
    exampleWord: string;
    exampleSingular: string;
    examplePlural: string;
  }[];
  triggerVerbs: { infinitive: string; translation: string }[];
  triggerPrepositions?: string[];
  exampleSentences: { ru: string; es: string; highlight: string[] }[];
}

export const CASES: CaseTheory[] = [
  // 1. NOMINATIVO
  {
    id: "nominative",
    nameRu: "Именительный падеж",
    nameRuAccent: "Имени́тельный паде́ж",
    nameEs: "Caso Nominativo",
    shortEs: "El sujeto de la oración",
    color: "amber",
    questions: [
      { ru: "Кто?", es: "¿Quién?" },
      { ru: "Что?", es: "¿Qué?" },
    ],
    uses: [
      {
        titleEs: "Sujeto de la oración",
        explanationEs:
          "El nominativo es la forma básica del diccionario. Responde a ¿quién? o ¿qué? y nombra al sujeto que realiza la acción.",
        example: {
          ru: "Студент читает книгу.",
          es: "El estudiante lee el libro.",
          highlight: ["Студент"],
        },
      },
      {
        titleEs: "Atributo con el verbo «быть» (ser) en presente",
        explanationEs:
          "En ruso el verbo «ser» normalmente se omite en presente; ambos sustantivos van en nominativo.",
        example: {
          ru: "Москва — столица России.",
          es: "Moscú es la capital de Rusia.",
          highlight: ["Москва", "столица", "России"],
        },
      },
      {
        titleEs: "Predicado nominal",
        explanationEs:
          "También se usa en predicados concretos («это» = esto es): se mantiene en nominativo.",
        example: {
          ru: "Это мой друг Антон.",
          es: "Este es mi amigo Anton.",
          highlight: ["Это", "друг", "Антон"],
        },
      },
    ],
    endings: [
      { gender: "Masculino (consonante)", singular: "-∅", plural: "-ы / -и", exampleWord: "стол", exampleSingular: "стол", examplePlural: "столы́" },
      { gender: "Masculino (-й)", singular: "-й", plural: "-и", exampleWord: "музей", exampleSingular: "музе́й", examplePlural: "музе́и" },
      { gender: "Masculino (-ь)", singular: "-ь", plural: "-и", exampleWord: "словарь", exampleSingular: "слова́рь", examplePlural: "словари́" },
      { gender: "Femenino (-а)", singular: "-а", plural: "-ы / -и", exampleWord: "книга", exampleSingular: "кни́га", examplePlural: "кни́ги" },
      { gender: "Femenino (-я)", singular: "-я", plural: "-и", exampleWord: "неделя", exampleSingular: "неде́ля", examplePlural: "неде́ли" },
      { gender: "Femenino (-ь)", singular: "-ь", plural: "-и", exampleWord: "тетрадь", exampleSingular: "тетра́дь", examplePlural: "тетра́ди" },
      { gender: "Neutro (-о)", singular: "-о", plural: "-а", exampleWord: "окно", exampleSingular: "окно́", examplePlural: "о́кна" },
      { gender: "Neutro (-е)", singular: "-е", plural: "-я", exampleWord: "море", exampleSingular: "мо́ре", examplePlural: "моря́" },
    ],
    triggerVerbs: [
      { infinitive: "быть (ser)", translation: "ser / estar" },
    ],
    exampleSentences: [
      { ru: "Мой брат работает в банке.", es: "Mi hermano trabaja en un banco.", highlight: ["брат"] },
      { ru: "Это новая книга.", es: "Este es un libro nuevo.", highlight: ["Это", "книга"] },
      { ru: "Преподаватель объясняет правило.", es: "El profesor explica la regla.", highlight: ["Преподаватель"] },
    ],
  },

  // 2. GENITIVO
  {
    id: "genitive",
    nameRu: "Родительный падеж",
    nameRuAccent: "Роди́тельный паде́ж",
    nameEs: "Caso Genitivo",
    shortEs: "Posesión, negación, cantidad",
    color: "rose",
    questions: [
      { ru: "Кого?", es: "¿De quién?" },
      { ru: "Чего?", es: "¿De qué?" },
    ],
    uses: [
      {
        titleEs: "Posesión (de quién / de qué)",
        explanationEs:
          "Indica posesión o pertenencia. El poseedor va en genitivo y se coloca después del objeto poseído.",
        example: {
          ru: "Это книга студента.",
          es: "Es el libro del estudiante.",
          highlight: ["студента"],
        },
      },
      {
        titleEs: "Negación: нет (no hay)",
        explanationEs:
          "Con «нет» (no hay / no está) el objeto ausente va en genitivo. También con «не» + verbos de posesión.",
        example: {
          ru: "У меня нет времени.",
          es: "No tengo tiempo. (lit.: En mí no hay de tiempo)",
          highlight: ["нет", "времени"],
        },
      },
      {
        titleEs: "Cantidad y medidas",
        explanationEs:
          "Tras numerales (5, 10…) y palabras de cantidad (много, мало, несколько) el sustantivo va en genitivo.",
        example: {
          ru: "Я купил много книг.",
          es: "Compré muchos libros.",
          highlight: ["много", "книг"],
        },
      },
      {
        titleEs: "Origen y procedencia (de dónde)",
        explanationEs:
          "Con verbs de movimiento como «приехать de», «уйти de», indica origen.",
        example: {
          ru: "Он приехал из Москвы.",
          es: "Él llegó de Moscú.",
          highlight: ["из", "Москвы"],
        },
      },
    ],
    endings: [
      { gender: "Masculino (consonante)", singular: "-а", plural: "-ов", exampleWord: "студент", exampleSingular: "студе́нта", examplePlural: "студе́нтов" },
      { gender: "Masculino (-й)", singular: "-я", plural: "-ев", exampleWord: "музей", exampleSingular: "музе́я", examplePlural: "музе́ев" },
      { gender: "Masculino (-ь)", singular: "-я", plural: "-ей", exampleWord: "словарь", exampleSingular: "словаря́", examplePlural: "словаре́й" },
      { gender: "Femenino (-а)", singular: "-ы", plural: "-∅", exampleWord: "книга", exampleSingular: "кни́ги", examplePlural: "книг" },
      { gender: "Femenino (-я)", singular: "-и", plural: "-ь", exampleWord: "неделя", exampleSingular: "неде́ли", examplePlural: "неде́ль" },
      { gender: "Femenino (-ь)", singular: "-и", plural: "-ей", exampleWord: "тетрадь", exampleSingular: "тетра́ди", examplePlural: "тетра́дей" },
      { gender: "Neutro (-о)", singular: "-а", plural: "-∅", exampleWord: "окно", exampleSingular: "окна́", examplePlural: "о́кон" },
      { gender: "Neutro (-е)", singular: "-я", plural: "-ей", exampleWord: "море", exampleSingular: "мо́ря", examplePlural: "море́й" },
    ],
    triggerVerbs: [
      { infinitive: "нет / не быть", translation: "no haber / no ser" },
      { infinitive: "боиться", translation: "temer (a algo/alguien)" },
      { infinitive: "хотеть (con objeto)", translation: "querer (algo)" },
      { infinitive: "слушать (con genitivo poético)", translation: "escuchar" },
    ],
    triggerPrepositions: ["у (junto a / en casa de)", "из (de / desde)", "от (de / desde)", "до (hasta)", "без (sin)", "для (para)", "после (después de)"],
    exampleSentences: [
      { ru: "У меня есть брат.", es: "Tengo un hermano.", highlight: ["У", "меня"] },
      { ru: "Сегодня нет уроков.", es: "Hoy no hay clases.", highlight: ["нет", "уроков"] },
      { ru: "Цвет книги — красный.", es: "El color del libro es rojo.", highlight: ["книги"] },
      { ru: "Чашка кофе, пожалуйста.", es: "Una taza de café, por favor.", highlight: ["кофе"] },
      { ru: "Я из Испании.", es: "Soy de España.", highlight: ["из", "Испании"] },
    ],
  },

  // 3. DATIVO
  {
    id: "dative",
    nameRu: "Дательный падеж",
    nameRuAccent: "Да́тельный паде́ж",
    nameEs: "Caso Dativo",
    shortEs: "Objeto indirecto, destinatario",
    color: "emerald",
    questions: [
      { ru: "Кому?", es: "¿A quién / para quién?" },
      { ru: "Чему?", es: "¿A qué / para qué?" },
    ],
    uses: [
      {
        titleEs: "Objeto indirecto (destinatario)",
        explanationEs:
          "Indica a quién va dirigida la acción: el receptor, beneficiario o destinatario.",
        example: {
          ru: "Я пишу письмо другу.",
          es: "Escribo una carta a mi amigo.",
          highlight: ["другу"],
        },
      },
      {
        titleEs: "Edad con «сколько… лет»",
        explanationEs:
          "Para decir la edad: «Кому́ (dativo) … лет» (quién tiene … años). El sujeto va en dativo.",
        example: {
          ru: "Моей сестре двадцать лет.",
          es: "Mi hermana tiene veinte años. (lit.: A mi hermana 20 años)",
          highlight: ["Моей", "сестре", "лет"],
        },
      },
      {
        titleEs: "Con verbos impersonales",
        explanationEs:
          "Verbos como «нра́виться» (gustar), «помога́ть» (ayudar), «звони́ть» (llamar) exigen el dativo del experimentador.",
        example: {
          ru: "Мне нравится этот город.",
          es: "Me gusta esta ciudad.",
          highlight: ["Мне", "нравится"],
        },
      },
      {
        titleEs: "Con preposición «к» (hacia alguien)",
        explanationEs:
          "«К» + dativo indica movimiento hacia una persona o aproximación a algo.",
        example: {
          ru: "Я иду к врачу.",
          es: "Voy al médico. (lit.: hacia el médico)",
          highlight: ["к", "врачу"],
        },
      },
    ],
    endings: [
      { gender: "Masculino (consonante)", singular: "-у", plural: "-ам", exampleWord: "студент", exampleSingular: "студе́нту", examplePlural: "студе́нтам" },
      { gender: "Masculino (-й)", singular: "-ю", plural: "-ям", exampleWord: "музей", exampleSingular: "музе́ю", examplePlural: "музе́ям" },
      { gender: "Masculino (-ь)", singular: "-ю", plural: "-ям", exampleWord: "словарь", exampleSingular: "словарю́", examplePlural: "словаря́м" },
      { gender: "Femenino (-а)", singular: "-е", plural: "-ам", exampleWord: "книга", exampleSingular: "кни́ге", examplePlural: "кни́гам" },
      { gender: "Femenino (-я)", singular: "-е", plural: "-ям", exampleWord: "неделя", exampleSingular: "неде́ле", examplePlural: "неде́лям" },
      { gender: "Femenino (-ь)", singular: "-и", plural: "-ям", exampleWord: "тетрадь", exampleSingular: "тетра́ди", examplePlural: "тетра́дям" },
      { gender: "Neutro (-о)", singular: "-у", plural: "-ам", exampleWord: "окно", exampleSingular: "окну́", examplePlural: "о́кнам" },
      { gender: "Neutro (-е)", singular: "-ю", plural: "-ям", exampleWord: "море", exampleSingular: "мо́рю", examplePlural: "моря́м" },
    ],
    triggerVerbs: [
      { infinitive: "давать / дать", translation: "dar (algo a alguien)" },
      { infinitive: "говорить / сказать", translation: "decir / hablar a" },
      { infinitive: "помогать / помочь", translation: "ayudar a" },
      { infinitive: "звонить / позвонить", translation: "llamar (por teléfono) a" },
      { infinitive: "нравиться / понравиться", translation: "gustar" },
      { infinitive: "объяснять / объяснить", translation: "explicar a" },
      { infinitive: "показывать / показать", translation: "mostrar a" },
      { infinitive: "писать / написать", translation: "escribir a" },
    ],
    triggerPrepositions: ["к (hacia alguien)", "по (por / según / a lo largo de)"],
    exampleSentences: [
      { ru: "Мама звонит бабушке.", es: "Mamá llama (por teléfono) a la abuela.", highlight: ["бабушке"] },
      { ru: "Студент отвечает преподавателю.", es: "El estudiante responde al profesor.", highlight: ["преподавателю"] },
      { ru: "Брату двадцать лет.", es: "El hermano tiene veinte años.", highlight: ["Брату", "лет"] },
      { ru: "Мы идём к друзьям.", es: "Vamos a casa de los amigos.", highlight: ["к", "друзьям"] },
      { ru: "Мне нужен словарь.", es: "Necesito un diccionario. (lit.: A mí es necesario…)", highlight: ["Мне"] },
    ],
  },

  // 4. ACUSATIVO
  {
    id: "accusative",
    nameRu: "Винительный падеж",
    nameRuAccent: "Вини́тельный паде́ж",
    nameEs: "Caso Acusativo",
    shortEs: "Objeto directo",
    color: "violet",
    questions: [
      { ru: "Кого?", es: "¿A quién?" },
      { ru: "Что?", es: "¿Qué?" },
    ],
    uses: [
      {
        titleEs: "Objeto directo (qué / a quién)",
        explanationEs:
          "Marcan el objeto directo de verbos transitivos (lo que se hace o a quién se hace). Animado → como genitivo; inanimado → como nominativo.",
        example: {
          ru: "Я читаю книгу.",
          es: "Leo un libro.",
          highlight: ["книгу"],
        },
      },
      {
        titleEs: "Dirección / destino de movimiento",
        explanationEs:
          "Con preposiciones «в» (a / hacia dentro) y «на» (a / encima) indica el lugar al que se va (respuesta: ¿a dónde?).",
        example: {
          ru: "Я иду в школу.",
          es: "Voy a la escuela.",
          highlight: ["в", "школу"],
        },
      },
      {
        titleEs: "Duración de tiempo",
        explanationEs:
          "Con ciertas expresiones de tiempo (toda la semana, todo el día) el sustantivo va en acusativo.",
        example: {
          ru: "Я работал всю неделю.",
          es: "Trabajé toda la semana.",
          highlight: ["всю", "неделю"],
        },
      },
      {
        titleEs: "Con «на» para plazo de tiempo",
        explanationEs:
          "«на + acusativo» indica el plazo en el que algo se hace o se reserva (por cuánto tiempo).",
        example: {
          ru: "Я взял книгу на неделю.",
          es: "Cogí el libro por una semana.",
          highlight: ["на", "неделю"],
        },
      },
    ],
    endings: [
      { gender: "Masculino inanimado", singular: "= nom.", plural: "= nom.", exampleWord: "стол", exampleSingular: "стол", examplePlural: "столы́" },
      { gender: "Masculino animado", singular: "= gen.", plural: "= gen.", exampleWord: "студент", exampleSingular: "студе́нта", examplePlural: "студе́нтов" },
      { gender: "Femenino (-а)", singular: "-у", plural: "= nom.", exampleWord: "книга", exampleSingular: "кни́гу", examplePlural: "кни́ги" },
      { gender: "Femenino (-я)", singular: "-ю", plural: "= nom.", exampleWord: "неделя", exampleSingular: "неде́лю", examplePlural: "неде́ли" },
      { gender: "Femenino (-ь)", singular: "= nom.", plural: "= nom.", exampleWord: "тетрадь", exampleSingular: "тетра́дь", examplePlural: "тетра́ди" },
      { gender: "Neutro", singular: "= nom.", plural: "= nom.", exampleWord: "окно", exampleSingular: "окно́", examplePlural: "о́кна" },
    ],
    triggerVerbs: [
      { infinitive: "читать / прочитать", translation: "leer (algo)" },
      { infinitive: "писать / написать", translation: "escribir (algo)" },
      { infinitive: "смотреть / посмотреть", translation: "mirar / ver (algo)" },
      { infinitive: "слушать / послушать", translation: "escuchar (algo)" },
      { infinitive: "покупать / купить", translation: "comprar (algo)" },
      { infinitive: "любить", translation: "amar / querer (a algo)" },
      { infinitive: "знать", translation: "saber / conocer (algo)" },
      { infinitive: "есть / съесть", translation: "comer (algo)" },
    ],
    triggerPrepositions: ["в / во (a / hacia dentro)", "на (a / hacia)", "за (detrás de / por)", "через (a través de)", "про (sobre / de)"],
    exampleSentences: [
      { ru: "Она читает газету.", es: "Ella lee el periódico.", highlight: ["газету"] },
      { ru: "Я люблю музыку.", es: "Me gusta la música.", highlight: ["музыку"] },
      { ru: "Студенты слушают преподавателя.", es: "Los estudiantes escuchan al profesor.", highlight: ["преподавателя"] },
      { ru: "Летом мы едем на море.", es: "En verano vamos al mar.", highlight: ["на", "море"] },
      { ru: "Он знает русский язык.", es: "Él sabe ruso.", highlight: ["язык"] },
    ],
  },

  // 5. INSTRUMENTAL
  {
    id: "instrumental",
    nameRu: "Творительный падеж",
    nameRuAccent: "Твори́тельный паде́ж",
    nameEs: "Caso Instrumental",
    shortEs: "Medio, instrumento, compañía",
    color: "sky",
    questions: [
      { ru: "Кем?", es: "¿Con quién?" },
      { ru: "Чем?", es: "¿Con qué?" },
    ],
    uses: [
      {
        titleEs: "Instrumento o medio (con qué)",
        explanationEs:
          "Indica con qué herramienta o medio se realiza la acción. Equivale a «con» del español.",
        example: {
          ru: "Я пишу ручкой.",
          es: "Escribo con bolígrafo.",
          highlight: ["ручкой"],
        },
      },
      {
        titleEs: "Compañía (con quién)",
        explanationEs:
          "Con la preposición «с» (con) indica con quién se hace la acción.",
        example: {
          ru: "Я ужинаю с другом.",
          es: "Ceno con un amigo.",
          highlight: ["с", "другом"],
        },
      },
      {
        titleEs: "Predicado con «быть» en pasado/futuro",
        explanationEs:
          "En pasado y futuro, el verbo «быть» (ser/estar) rige instrumental para el predicado nominal.",
        example: {
          ru: "Он был студентом.",
          es: "Él era estudiante.",
          highlight: ["был", "студентом"],
        },
      },
      {
        titleEs: "Profesión con «работать» y «быть»",
        explanationEs:
          "Tras «работать» (trabajar como) y con «быть» (ser de profesión), la profesión va en instrumental.",
        example: {
          ru: "Моя мама работает врачом.",
          es: "Mi madre trabaja como médica.",
          highlight: ["врачом"],
        },
      },
    ],
    endings: [
      { gender: "Masculino (consonante)", singular: "-ом", plural: "-ами", exampleWord: "студент", exampleSingular: "студе́нтом", examplePlural: "студе́нтами" },
      { gender: "Masculino (-й)", singular: "-ем", plural: "-ями", exampleWord: "музей", exampleSingular: "музе́ем", examplePlural: "музе́ями" },
      { gender: "Masculino (-ь)", singular: "-ем", plural: "-ями", exampleWord: "словарь", exampleSingular: "словарём", examplePlural: "словаря́ми" },
      { gender: "Femenino (-а)", singular: "-ой", plural: "-ами", exampleWord: "книга", exampleSingular: "кни́гой", examplePlural: "кни́гами" },
      { gender: "Femenino (-я)", singular: "-ей", plural: "-ями", exampleWord: "неделя", exampleSingular: "неде́лей", examplePlural: "неде́лями" },
      { gender: "Femenino (-ь)", singular: "-ью", plural: "-ями", exampleWord: "тетрадь", exampleSingular: "тетра́дью", examplePlural: "тетра́дями" },
      { gender: "Neutro (-о)", singular: "-ом", plural: "-ами", exampleWord: "окно", exampleSingular: "окно́м", examplePlural: "о́кнами" },
      { gender: "Neutro (-е)", singular: "-ем", plural: "-ями", exampleWord: "море", exampleSingular: "мо́рем", examplePlural: "моря́ми" },
    ],
    triggerVerbs: [
      { infinitive: "быть (pasado/futuro)", translation: "ser (predicado)" },
      { infinitive: "работать", translation: "trabajar como" },
      { infinitive: "становиться / стать", translation: "convertirse en" },
      { infinitive: "интересоваться", translation: "interesarse por" },
      { infinitive: "пользоваться", translation: "usar / servirse de" },
      { infinitive: "гордиться", translation: "enorgullecerse de" },
    ],
    triggerPrepositions: ["с / со (con)", "за (detrás de)", "перед (delante de / antes de)", "над (encima de)", "под (debajo de)", "между (entre)"],
    exampleSentences: [
      { ru: "Я ем суп ложкой.", es: "Como la sopa con cuchara.", highlight: ["ложкой"] },
      { ru: "Антон разговаривает с учителем.", es: "Anton habla con el profesor.", highlight: ["с", "учителем"] },
      { ru: "Дети идут в школу с мамой.", es: "Los niños van al colegio con mamá.", highlight: ["с", "мамой"] },
      { ru: "Мой дедушка был инженером.", es: "Mi abuelo era ingeniero.", highlight: ["инженером"] },
      { ru: "Самолёт летит над городом.", es: "El avión vuela sobre la ciudad.", highlight: ["над", "городом"] },
    ],
  },

  // 6. PREPOSICIONAL
  {
    id: "prepositional",
    nameRu: "Предложный падеж",
    nameRuAccent: "Предло́жный паде́ж",
    nameEs: "Caso Preposicional",
    shortEs: "Lugar, tema (con preposición)",
    color: "teal",
    questions: [
      { ru: "О ком?", es: "¿Sobre quién?" },
      { ru: "О чём?", es: "¿Sobre qué?" },
      { ru: "Где?", es: "¿Dónde?" },
    ],
    uses: [
      {
        titleEs: "Lugar: ¿dónde? (con «в» o «на»)",
        explanationEs:
          "Indica el lugar donde sucede algo. Siempre con preposición «в» (en) o «на» (en / sobre).",
        example: {
          ru: "Книга лежит на столе.",
          es: "El libro está sobre la mesa.",
          highlight: ["на", "столе"],
        },
      },
      {
        titleEs: "Tema: ¿sobre qué? (con «о» / «об»)",
        explanationEs:
          "Indica el tema del que se habla, piensa o escribe. Preposiciones: «о» / «об» (sobre / acerca de).",
        example: {
          ru: "Мы говорим о фильме.",
          es: "Hablamos de la película.",
          highlight: ["о", "фильме"],
        },
      },
      {
        titleEs: "Medio de transporte (con «на»)",
        explanationEs:
          "«На + preposicional» indica en qué medio de transporte se viaja.",
        example: {
          ru: "Мы едем на автобусе.",
          es: "Viajamos en autobús.",
          highlight: ["на", "автобусе"],
        },
      },
      {
        titleEs: "Instrumento musical (con «на»)",
        explanationEs:
          "Para decir «tocar un instrumento»: «играть на + preposicional».",
        example: {
          ru: "Она играет на пианино.",
          es: "Ella toca el piano.",
          highlight: ["на", "пианино"],
        },
      },
    ],
    endings: [
      { gender: "Masculino (consonante)", singular: "-е", plural: "-ах", exampleWord: "стол", exampleSingular: "столе", examplePlural: "стола́х" },
      { gender: "Masculino (-й)", singular: "-е", plural: "-ях", exampleWord: "музей", exampleSingular: "музе́е", examplePlural: "музе́ях" },
      { gender: "Masculino (-ь)", singular: "-е", plural: "-ях", exampleWord: "словарь", exampleSingular: "словаре́", examplePlural: "словаря́х" },
      { gender: "Femenino (-а)", singular: "-е", plural: "-ах", exampleWord: "книга", exampleSingular: "кни́ге", examplePlural: "кни́гах" },
      { gender: "Femenino (-я)", singular: "-е", plural: "-ях", exampleWord: "неделя", exampleSingular: "неде́ле", examplePlural: "неде́лях" },
      { gender: "Femenino (-ь)", singular: "-и", plural: "-ях", exampleWord: "тетрадь", exampleSingular: "тетра́ди", examplePlural: "тетра́дях" },
      { gender: "Neutro (-о)", singular: "-е", plural: "-ах", exampleWord: "окно", exampleSingular: "окне́", examplePlural: "о́кнах" },
      { gender: "Neutro (-е)", singular: "-е", plural: "-ях", exampleWord: "море", exampleSingular: "мо́ре", examplePlural: "моря́х" },
    ],
    triggerVerbs: [
      { infinitive: "говорить / рассказать (о)", translation: "hablar de" },
      { infinitive: "думать (о)", translation: "pensar en / sobre" },
      { infinitive: "знать (о)", translation: "saber de" },
      { infinitive: "мечтать (о)", translation: "soñar con" },
      { infinitive: "играть (на)", translation: "tocar (instrumento)" },
      { infinitive: "жить (в / на)", translation: "vivir en" },
      { infinitive: "работать (в / на)", translation: "trabajar en" },
    ],
    triggerPrepositions: ["в / во (en)", "на (en / sobre)", "о / об (sobre)", "при (junto a / en época de)"],
    exampleSentences: [
      { ru: "Я живу в Москве.", es: "Vivo en Moscú.", highlight: ["в", "Москве"] },
      { ru: "Студенты сидят в аудитории.", es: "Los estudiantes están sentados en el aula.", highlight: ["в", "аудитории"] },
      { ru: "Она думает о лете.", es: "Ella piensa en el verano.", highlight: ["о", "лете"] },
      { ru: "Книга на полке.", es: "El libro está en la estantería.", highlight: ["на", "полке"] },
      { ru: "Мы едем на поезде.", es: "Viajamos en tren.", highlight: ["на", "поезде"] },
    ],
  },
];

// ============================================================
//  ASPECTOS VERBALES НСВ / СВ
// ============================================================

export interface AspectPair {
  nsv: string;         // imperfectivo (¿qué hace? proceso/hábito)
  sv: string;          // perfectivo (¿qué hizo? resultado)
  translation: string;
  exampleNsv: { ru: string; es: string };
  exampleSv: { ru: string; es: string };
  conjugationNsv: { yo: string; tu: string; el: string; nosotros: string; ellos: string };
  conjugationSv: { yo: string; tu: string; el: string; nosotros: string; ellos: string };
}

export const ASPECT_PAIRS: AspectPair[] = [
  {
    nsv: "читать",
    sv: "прочитать",
    translation: "leer",
    exampleNsv: { ru: "Я читал книгу весь вечер.", es: "Leí (estuve leyendo) el libro toda la tarde." },
    exampleSv: { ru: "Я прочитал книгу за вечер.", es: "Terminé de leer el libro en una tarde." },
    conjugationNsv: { yo: "читаю", tu: "читаешь", el: "читает", nosotros: "читаем", ellos: "читают" },
    conjugationSv: { yo: "прочитаю", tu: "прочитаешь", el: "прочитает", nosotros: "прочитаем", ellos: "прочитают" },
  },
  {
    nsv: "писать",
    sv: "написать",
    translation: "escribir",
    exampleNsv: { ru: "Он писал письмо два часа.", es: "Estuvo escribiendo la carta durante dos horas." },
    exampleSv: { ru: "Он написал письмо за час.", es: "Escribió (terminó) la carta en una hora." },
    conjugationNsv: { yo: "пишу", tu: "пишешь", el: "пишет", nosotros: "пишем", ellos: "пишут" },
    conjugationSv: { yo: "напишу", tu: "напишешь", el: "напишет", nosotros: "напишем", ellos: "напишут" },
  },
  {
    nsv: "делать",
    sv: "сделать",
    translation: "hacer",
    exampleNsv: { ru: "Что ты делал вчера?", es: "¿Qué estabas haciendo ayer?" },
    exampleSv: { ru: "Что ты сделал вчера?", es: "¿Qué hiciste (terminaste) ayer?" },
    conjugationNsv: { yo: "делаю", tu: "делаешь", el: "делает", nosotros: "делаем", ellos: "делают" },
    conjugationSv: { yo: "сделаю", tu: "сделаешь", el: "сделает", nosotros: "сделаем", ellos: "сделают" },
  },
  {
    nsv: "учить",
    sv: "выучить",
    translation: "estudiar / aprender de memoria",
    exampleNsv: { ru: "Я учил слова весь день.", es: "Estuve estudiando las palabras todo el día." },
    exampleSv: { ru: "Я выучил все слова.", es: "Aprendí (memoricé) todas las palabras." },
    conjugationNsv: { yo: "учу", tu: "учишь", el: "учит", nosotros: "учим", ellos: "учат" },
    conjugationSv: { yo: "выучу", tu: "выучишь", el: "выучит", nosotros: "выучим", ellos: "выучат" },
  },
  {
    nsv: "говорить",
    sv: "сказать",
    translation: "hablar / decir",
    exampleNsv: { ru: "Мы долго говорили о фильме.", es: "Hablamos largo rato sobre la película." },
    exampleSv: { ru: "Он сказал правду.", es: "Él dijo la verdad." },
    conjugationNsv: { yo: "говорю", tu: "говоришь", el: "говорит", nosotros: "говорим", ellos: "говорят" },
    conjugationSv: { yo: "скажу", tu: "скажешь", el: "скажет", nosotros: "скажем", ellos: "скажут" },
  },
  {
    nsv: "есть",
    sv: "съесть",
    translation: "comer",
    exampleNsv: { ru: "Я ел суп.", es: "Estaba comiendo sopa." },
    exampleSv: { ru: "Я съел суп.", es: "Me comí la sopa (la terminé)." },
    conjugationNsv: { yo: "ем", tu: "ешь", el: "ест", nosotros: "едим", ellos: "едят" },
    conjugationSv: { yo: "съем", tu: "съешь", el: "съест", nosotros: "съедим", ellos: "съедят" },
  },
  {
    nsv: "покупать",
    sv: "купить",
    translation: "comprar",
    exampleNsv: { ru: "Она покупала хлеб каждый день.", es: "Compraba pan todos los días." },
    exampleSv: { ru: "Она купила хлеб.", es: "Compró pan (lo compró, acción completada)." },
    conjugationNsv: { yo: "покупаю", tu: "покупаешь", el: "покупает", nosotros: "покупаем", ellos: "покупают" },
    conjugationSv: { yo: "куплю", tu: "купишь", el: "купит", nosotros: "купим", ellos: "купят" },
  },
  {
    nsv: "помогать",
    sv: "помочь",
    translation: "ayudar",
    exampleNsv: { ru: "Я помогал маме готовить.", es: "Estaba ayudando a mamá a cocinar." },
    exampleSv: { ru: "Я помог маме.", es: "Ayudé a mamá (terminé de hacerlo)." },
    conjugationNsv: { yo: "помогаю", tu: "помогаешь", el: "помогает", nosotros: "помогаем", ellos: "помогают" },
    conjugationSv: { yo: "помогу", tu: "поможешь", el: "поможет", nosotros: "поможем", ellos: "помогут" },
  },
  {
    nsv: "звонить",
    sv: "позвонить",
    translation: "llamar (por teléfono)",
    exampleNsv: { ru: "Я звонил другу весь день.", es: "Estuve llamando a mi amigo todo el día." },
    exampleSv: { ru: "Я позвонил другу.", es: "Llamé a mi amigo (una vez)." },
    conjugationNsv: { yo: "звоню", tu: "звонишь", el: "звонит", nosotros: "звоним", ellos: "звонят" },
    conjugationSv: { yo: "позвоню", tu: "позвонишь", el: "позвонит", nosotros: "позвоним", ellos: "позвонят" },
  },
  {
    nsv: "смотреть",
    sv: "посмотреть",
    translation: "mirar / ver",
    exampleNsv: { ru: "Мы смотрели фильм.", es: "Estábamos viendo una película." },
    exampleSv: { ru: "Мы посмотрели фильм.", es: "Vimos la película (la terminamos)." },
    conjugationNsv: { yo: "смотрю", tu: "смотришь", el: "смотрит", nosotros: "смотрим", ellos: "смотрят" },
    conjugationSv: { yo: "посмотрю", tu: "посмотришь", el: "посмотрит", nosotros: "посмотрим", ellos: "посмотрят" },
  },
  // === Pares adicionales del libro «Дорога в Россию» ===
  {
    nsv: "слушать",
    sv: "послушать",
    translation: "escuchar",
    exampleNsv: { ru: "Я слушаю музыку каждый день.", es: "Escucho música todos los días." },
    exampleSv: { ru: "Я послушал музыку и пошёл гулять.", es: "Escuché música y me fui a pasear." },
    conjugationNsv: { yo: "слушаю", tu: "слушаешь", el: "слушает", nosotros: "слушаем", ellos: "слушают" },
    conjugationSv: { yo: "послушаю", tu: "послушаешь", el: "послушает", nosotros: "послушаем", ellos: "послушают" },
  },
  {
    nsv: "играть",
    sv: "поиграть",
    translation: "jugar",
    exampleNsv: { ru: "Дети играют в футбол.", es: "Los niños juegan al fútbol." },
    exampleSv: { ru: "Мы поиграли в шахматы и легли спать.", es: "Jugamos al ajedrez y nos acostamos." },
    conjugationNsv: { yo: "играю", tu: "играешь", el: "играет", nosotros: "играем", ellos: "играют" },
    conjugationSv: { yo: "поиграю", tu: "поиграешь", el: "поиграет", nosotros: "поиграем", ellos: "поиграют" },
  },
  {
    nsv: "понимать",
    sv: "понять",
    translation: "entender",
    exampleNsv: { ru: "Я хорошо понимаю по-русски.", es: "Entiendo bien el ruso." },
    exampleSv: { ru: "Я понял всё, что сказал преподаватель.", es: "Entendí todo lo que dijo el profesor." },
    conjugationNsv: { yo: "понимаю", tu: "понимаешь", el: "понимает", nosotros: "понимаем", ellos: "понимают" },
    conjugationSv: { yo: "пойму", tu: "поймёшь", el: "поймёт", nosotros: "поймём", ellos: "поймут" },
  },
  {
    nsv: "отвечать",
    sv: "ответить",
    translation: "responder",
    exampleNsv: { ru: "Студент отвечает на вопрос.", es: "El estudiante responde a la pregunta." },
    exampleSv: { ru: "Студент ответил на вопрос.", es: "El estudiante respondió (terminó de responder)." },
    conjugationNsv: { yo: "отвечаю", tu: "отвечаешь", el: "отвечает", nosotros: "отвечаем", ellos: "отвечают" },
    conjugationSv: { yo: "отвечу", tu: "ответишь", el: "ответит", nosotros: "ответим", ellos: "ответят" },
  },
  {
    nsv: "спрашивать",
    sv: "спросить",
    translation: "preguntar",
    exampleNsv: { ru: "Дети часто спрашивают.", es: "Los niños preguntan a menudo." },
    exampleSv: { ru: "Я спросил друга, где он живёт.", es: "Pregunté a mi amigo dónde vive." },
    conjugationNsv: { yo: "спрашиваю", tu: "спрашиваешь", el: "спрашивает", nosotros: "спрашиваем", ellos: "спрашивают" },
    conjugationSv: { yo: "спрошу", tu: "спросишь", el: "спросит", nosotros: "спросим", ellos: "спросят" },
  },
  {
    nsv: "объяснять",
    sv: "объяснить",
    translation: "explicar",
    exampleNsv: { ru: "Преподаватель объясняет правило.", es: "El profesor explica la regla." },
    exampleSv: { ru: "Он объяснил правило очень хорошо.", es: "Explicó la regla muy bien." },
    conjugationNsv: { yo: "объясняю", tu: "объясняешь", el: "объясняет", nosotros: "объясняем", ellos: "объясняют" },
    conjugationSv: { yo: "объясню", tu: "объяснишь", el: "объяснит", nosotros: "объясним", ellos: "объяснят" },
  },
  {
    nsv: "показывать",
    sv: "показать",
    translation: "mostrar",
    exampleNsv: { ru: "Папа показывает мне фотографии.", es: "Papá me muestra las fotos." },
    exampleSv: { ru: "Папа показал мне фотографии.", es: "Papá me mostró las fotos." },
    conjugationNsv: { yo: "показываю", tu: "показываешь", el: "показывает", nosotros: "показываем", ellos: "показывают" },
    conjugationSv: { yo: "покажу", tu: "покажешь", el: "покажет", nosotros: "покажем", ellos: "покажут" },
  },
  {
    nsv: "рассказывать",
    sv: "рассказать",
    translation: "contar / relatar",
    exampleNsv: { ru: "Бабушка рассказывает сказку.", es: "La abuela cuenta un cuento." },
    exampleSv: { ru: "Бабушка рассказала сказку и дети уснули.", es: "La abuela contó el cuento y los niños se durmieron." },
    conjugationNsv: { yo: "рассказываю", tu: "рассказываешь", el: "рассказывает", nosotros: "рассказываем", ellos: "рассказывают" },
    conjugationSv: { yo: "расскажу", tu: "расскажешь", el: "расскажет", nosotros: "расскажем", ellos: "расскажут" },
  },
  {
    nsv: "получать",
    sv: "получить",
    translation: "recibir",
    exampleNsv: { ru: "Я получаю письма каждый день.", es: "Recibo cartas cada día." },
    exampleSv: { ru: "Я получил письмо от мамы.", es: "Recibí una carta de mamá." },
    conjugationNsv: { yo: "получаю", tu: "получаешь", el: "получает", nosotros: "получаем", ellos: "получают" },
    conjugationSv: { yo: "получу", tu: "получишь", el: "получит", nosotros: "получим", ellos: "получат" },
  },
  {
    nsv: "встречать",
    sv: "встретить",
    translation: "encontrar",
    exampleNsv: { ru: "Я встречаю друга на вокзале.", es: "Encuentro a mi amigo en la estación." },
    exampleSv: { ru: "Я встретил друга в театре.", es: "Me encontré a mi amigo en el teatro." },
    conjugationNsv: { yo: "встречаю", tu: "встречаешь", el: "встречает", nosotros: "встречаем", ellos: "встречают" },
    conjugationSv: { yo: "встречу", tu: "встретишь", el: "встретит", nosotros: "встретим", ellos: "встретят" },
  },
  {
    nsv: "искать",
    sv: "найти",
    translation: "buscar (encontrar)",
    exampleNsv: { ru: "Я ищу ключи.", es: "Busco las llaves." },
    exampleSv: { ru: "Я нашёл ключи на столе.", es: "Encontré las llaves sobre la mesa." },
    conjugationNsv: { yo: "ищу", tu: "ищешь", el: "ищет", nosotros: "ищем", ellos: "ищут" },
    conjugationSv: { yo: "найду", tu: "найдёшь", el: "найдёт", nosotros: "найдём", ellos: "найдут" },
  },
  {
    nsv: "решать",
    sv: "решить",
    translation: "decidir / resolver",
    exampleNsv: { ru: "Студент решает задачу.", es: "El estudiante resuelve el problema." },
    exampleSv: { ru: "Студент решил задачу быстро.", es: "El estudiante resolvió el problema rápido." },
    conjugationNsv: { yo: "решаю", tu: "решаешь", el: "решает", nosotros: "решаем", ellos: "решают" },
    conjugationSv: { yo: "решу", tu: "решишь", el: "решит", nosotros: "решим", ellos: "решат" },
  },
  {
    nsv: "повторять",
    sv: "повторить",
    translation: "repetir / repasar",
    exampleNsv: { ru: "Я повторяю новые слова.", es: "Repaso las palabras nuevas." },
    exampleSv: { ru: "Я повторил все слова и сдал экзамен.", es: "Repasé todas las palabras y aprobé el examen." },
    conjugationNsv: { yo: "повторяю", tu: "повторяешь", el: "повторяет", nosotros: "повторяем", ellos: "повторяют" },
    conjugationSv: { yo: "повторю", tu: "повторишь", el: "повторит", nosotros: "повторим", ellos: "повторят" },
  },
  {
    nsv: "брать",
    sv: "взять",
    translation: "tomar / coger",
    exampleNsv: { ru: "Я беру книги в библиотеке.", es: "Tomo libros en la biblioteca." },
    exampleSv: { ru: "Я взял книгу и пошёл домой.", es: "Cogí el libro y me fui a casa." },
    conjugationNsv: { yo: "беру", tu: "берёшь", el: "берёт", nosotros: "берём", ellos: "берут" },
    conjugationSv: { yo: "возьму", tu: "возьмёшь", el: "возьмёт", nosotros: "возьмём", ellos: "возьмут" },
  },
  {
    nsv: "давать",
    sv: "дать",
    translation: "dar",
    exampleNsv: { ru: "Мама даёт мне деньги.", es: "Mamá me da dinero." },
    exampleSv: { ru: "Мама дала мне деньги на обед.", es: "Mamá me dio dinero para comer." },
    conjugationNsv: { yo: "даю", tu: "даёшь", el: "даёт", nosotros: "даём", ellos: "дают" },
    conjugationSv: { yo: "дам", tu: "дашь", el: "даст", nosotros: "дадим", ellos: "дадут" },
  },
  {
    nsv: "переводить",
    sv: "перевести",
    translation: "traducir",
    exampleNsv: { ru: "Я перевожу текст с русского на испанский.", es: "Traduzco el texto del ruso al español." },
    exampleSv: { ru: "Я перевёл статью вчера.", es: "Traduje el artículo ayer." },
    conjugationNsv: { yo: "перевожу", tu: "переводишь", el: "переводит", nosotros: "переводим", ellos: "переводят" },
    conjugationSv: { yo: "переведу", tu: "переведёшь", el: "переведёт", nosotros: "переведём", ellos: "переведут" },
  },
  {
    nsv: "готовить",
    sv: "приготовить",
    translation: "preparar / cocinar",
    exampleNsv: { ru: "Мама готовит ужин.", es: "Mamá prepara la cena." },
    exampleSv: { ru: "Мама приготовила вкусный ужин.", es: "Mamá preparó una cena deliciosa." },
    conjugationNsv: { yo: "готовлю", tu: "готовишь", el: "готовит", nosotros: "готовим", ellos: "готовят" },
    conjugationSv: { yo: "приготовлю", tu: "приготовишь", el: "приготовит", nosotros: "приготовим", ellos: "приготовят" },
  },
  {
    nsv: "забывать",
    sv: "забыть",
    translation: "olvidar",
    exampleNsv: { ru: "Я часто забываю слова.", es: "Olvido las palabras a menudo." },
    exampleSv: { ru: "Я забыл тетрадь дома.", es: "Olvidé el cuaderno en casa." },
    conjugationNsv: { yo: "забываю", tu: "забываешь", el: "забывает", nosotros: "забываем", ellos: "забывают" },
    conjugationSv: { yo: "забуду", tu: "забудешь", el: "забудет", nosotros: "забудем", ellos: "забудут" },
  },
  {
    nsv: "приглашать",
    sv: "пригласить",
    translation: "invitar",
    exampleNsv: { ru: "Я приглашаю друга в гости.", es: "Invito a mi amigo a casa." },
    exampleSv: { ru: "Я пригласил Антона в театр.", es: "Invité a Anton al teatro." },
    conjugationNsv: { yo: "приглашаю", tu: "приглашаешь", el: "приглашает", nosotros: "приглашаем", ellos: "приглашают" },
    conjugationSv: { yo: "приглашу", tu: "пригласишь", el: "пригласит", nosotros: "пригласим", ellos: "пригласят" },
  },
  {
    nsv: "советовать",
    sv: "посоветовать",
    translation: "aconsejar",
    exampleNsv: { ru: "Преподаватель советует читать книги.", es: "El profesor aconseja leer libros." },
    exampleSv: { ru: "Друг посоветовал мне купить этот словарь.", es: "Un amigo me aconsejó comprar este diccionario." },
    conjugationNsv: { yo: "советую", tu: "советуешь", el: "советует", nosotros: "советуем", ellos: "советуют" },
    conjugationSv: { yo: "посоветую", tu: "посоветуешь", el: "посоветует", nosotros: "посоветуем", ellos: "посоветуют" },
  },
  {
    nsv: "танцевать",
    sv: "станцевать",
    translation: "bailar",
    exampleNsv: { ru: "Мы танцуем на дискотеке.", es: "Bailamos en la discoteca." },
    exampleSv: { ru: "Мы станцевали и пошли отдыхать.", es: "Bailamos y fuimos a descansar." },
    conjugationNsv: { yo: "танцую", tu: "танцуешь", el: "танцует", nosotros: "танцуем", ellos: "танцуют" },
    conjugationSv: { yo: "станцую", tu: "станцуешь", el: "станцует", nosotros: "станцуем", ellos: "станцуют" },
  },
  {
    nsv: "петь",
    sv: "спеть",
    translation: "cantar",
    exampleNsv: { ru: "Дети поют русские песни.", es: "Los niños cantan canciones rusas." },
    exampleSv: { ru: "Артист спел песню и ушёл.", es: "El artista cantó la canción y se fue." },
    conjugationNsv: { yo: "пою", tu: "поёшь", el: "поёт", nosotros: "поём", ellos: "поют" },
    conjugationSv: { yo: "спою", tu: "споёшь", el: "споёт", nosotros: "споём", ellos: "споют" },
  },
  {
    nsv: "рисовать",
    sv: "нарисовать",
    translation: "dibujar",
    exampleNsv: { ru: "Художник рисует картину.", es: "El pintor dibuja un cuadro." },
    exampleSv: { ru: "Художник нарисовал красивую картину.", es: "El pintor dibujó un cuadro hermoso." },
    conjugationNsv: { yo: "рисую", tu: "рисуешь", el: "рисует", nosotros: "рисуем", ellos: "рисуют" },
    conjugationSv: { yo: "нарисую", tu: "нарисуешь", el: "нарисует", nosotros: "нарисуем", ellos: "нарисуют" },
  },
  {
    nsv: "фотографировать",
    sv: "сфотографировать",
    translation: "fotografíar",
    exampleNsv: { ru: "Том фотографирует Москву.", es: "Tom fotografía Moscú." },
    exampleSv: { ru: "Том сфотографировал Кремль.", es: "Tom fotografió el Kremlin." },
    conjugationNsv: { yo: "фотографирую", tu: "фотографируешь", el: "фотографирует", nosotros: "фотографируем", ellos: "фотографируют" },
    conjugationSv: { yo: "сфотографирую", tu: "сфотографируешь", el: "сфотографирует", nosotros: "сфотографируем", ellos: "сфотографируют" },
  },
  {
    nsv: "опаздывать",
    sv: "опоздать",
    translation: "llegar tarde",
    exampleNsv: { ru: "Студент часто опаздывает на урок.", es: "El estudiante suele llegar tarde a clase." },
    exampleSv: { ru: "Сегодня Джон опоздал на урок.", es: "Hoy John llegó tarde a clase." },
    conjugationNsv: { yo: "опаздываю", tu: "опаздываешь", el: "опаздывает", nosotros: "опаздываем", ellos: "опаздывают" },
    conjugationSv: { yo: "опоздаю", tu: "опоздаешь", el: "опоздает", nosotros: "опоздаем", ellos: "опоздают" },
  },
  {
    nsv: "посылать",
    sv: "послать",
    translation: "enviar",
    exampleNsv: { ru: "Я посылаю письмо домой.", es: "Envío una carta a casa." },
    exampleSv: { ru: "Я послал телеграмму маме.", es: "Envié un telegrama a mamá." },
    conjugationNsv: { yo: "посылаю", tu: "посылаешь", el: "посылает", nosotros: "посылаем", ellos: "посылают" },
    conjugationSv: { yo: "пошлю", tu: "пошлёшь", el: "пошлёт", nosotros: "пошлём", ellos: "пошлют" },
  },
  {
    nsv: "дарить",
    sv: "подарить",
    translation: "regalar",
    exampleNsv: { ru: "Я дарю маме цветы каждый день.", es: "Le regalo flores a mamá cada día." },
    exampleSv: { ru: "Я подарил маме цветы на день рождения.", es: "Le regalé flores a mamá por su cumpleaños." },
    conjugationNsv: { yo: "дарю", tu: "даришь", el: "дарит", nosotros: "дарим", ellos: "дарят" },
    conjugationSv: { yo: "подарю", tu: "подаришь", el: "подарит", nosotros: "подарим", ellos: "подарят" },
  },
  {
    nsv: "выступать",
    sv: "выступить",
    translation: "actuar (en escenario)",
    exampleNsv: { ru: "Поэт выступает на вечере.", es: "El poeta actúa en la velada." },
    exampleSv: { ru: "Поэт выступил и все аплодировали.", es: "El poeta actuó y todos aplaudieron." },
    conjugationNsv: { yo: "выступаю", tu: "выступаешь", el: "выступает", nosotros: "выступаем", ellos: "выступают" },
    conjugationSv: { yo: "выступлю", tu: "выступишь", el: "выступит", nosotros: "выступим", ellos: "выступят" },
  },
  {
    nsv: "менять",
    sv: "поменять",
    translation: "cambiar",
    exampleNsv: { ru: "Я меняю деньги в банке.", es: "Cambio dinero en el banco." },
    exampleSv: { ru: "Я поменял деньги и купил билет.", es: "Cambié dinero y compré un billete." },
    conjugationNsv: { yo: "меняю", tu: "меняешь", el: "меняет", nosotros: "меняем", ellos: "меняют" },
    conjugationSv: { yo: "поменяю", tu: "поменяешь", el: "поменяет", nosotros: "поменяем", ellos: "поменяют" },
  },
  {
    nsv: "открывать",
    sv: "открыть",
    translation: "abrir",
    exampleNsv: { ru: "Я открываю окно утром.", es: "Abro la ventana por la mañana." },
    exampleSv: { ru: "Я открыл дверь другу.", es: "Abrí la puerta a mi amigo." },
    conjugationNsv: { yo: "открываю", tu: "открываешь", el: "открывает", nosotros: "открываем", ellos: "открывают" },
    conjugationSv: { yo: "открою", tu: "откроешь", el: "откроет", nosotros: "откроем", ellos: "откроют" },
  },
  {
    nsv: "закрывать",
    sv: "закрыть",
    translation: "cerrar",
    exampleNsv: { ru: "Я закрываю книгу.", es: "Cierro el libro." },
    exampleSv: { ru: "Я закрыл книгу и лёг спать.", es: "Cerré el libro y me acosté." },
    conjugationNsv: { yo: "закрываю", tu: "закрываешь", el: "закрывает", nosotros: "закрываем", ellos: "закрывают" },
    conjugationSv: { yo: "закрою", tu: "закроешь", el: "закроет", nosotros: "закроем", ellos: "закроют" },
  },
  {
    nsv: "начинать",
    sv: "начать",
    translation: "empezar",
    exampleNsv: { ru: "Урок начинается в 9 часов.", es: "La clase empieza a las 9." },
    exampleSv: { ru: "Преподаватель начал урок.", es: "El profesor empezó la clase." },
    conjugationNsv: { yo: "начинаю", tu: "начинаешь", el: "начинает", nosotros: "начинаем", ellos: "начинают" },
    conjugationSv: { yo: "начну", tu: "начнёшь", el: "начнёт", nosotros: "начнём", ellos: "начнут" },
  },
  {
    nsv: "встречаться",
    sv: "встретиться",
    translation: "encontrarse (mutuamente)",
    exampleNsv: { ru: "Мы встречаемся в кафе.", es: "Nos encontramos en el café." },
    exampleSv: { ru: "Мы встретились в 5 часов.", es: "Nos encontramos a las 5." },
    conjugationNsv: { yo: "встречаюсь", tu: "встречаешься", el: "встречается", nosotros: "встречаемся", ellos: "встречаются" },
    conjugationSv: { yo: "встречусь", tu: "встретишься", el: "встретится", nosotros: "встретимся", ellos: "встретятся" },
  },
  {
    nsv: "знакомиться",
    sv: "познакомиться",
    translation: "conocer (a alguien)",
    exampleNsv: { ru: "Мы знакомимся с новыми студентами.", es: "Conocemos a los nuevos estudiantes." },
    exampleSv: { ru: "Мы познакомились на вечере.", es: "Nos conocimos en la velada." },
    conjugationNsv: { yo: "знакомлюсь", tu: "знакомишься", el: "знакомится", nosotros: "знакомимся", ellos: "знакомятся" },
    conjugationSv: { yo: "познакомлюсь", tu: "познакомишься", el: "познакомится", nosotros: "познакомимся", ellos: "познакомятся" },
  },
];

// ============================================================
//  VOCABULARIO POR CASO (palabras + declinación)
// ============================================================

export interface VocabWord {
  id: string;
  nominative: string;     // forma del diccionario
  gender: "m" | "f" | "n" | "pl";
  translation: string;    // español
  category: string;       // familia temática
  cases: Record<CaseId, string>; // formas declinadas
}

export const VOCAB: VocabWord[] = [
  // SUSTANTIVOS - PERSONAS
  {
    id: "v1",
    nominative: "студент",
    gender: "m",
    translation: "estudiante (universitario)",
    category: "Personas",
    cases: {
      nominative: "студент",
      genitive: "студента",
      dative: "студенту",
      accusative: "студента",
      instrumental: "студентом",
      prepositional: "студенте",
    },
  },
  {
    id: "v2",
    nominative: "преподаватель",
    gender: "m",
    translation: "profesor (universitario)",
    category: "Personas",
    cases: {
      nominative: "преподаватель",
      genitive: "преподавателя",
      dative: "преподавателю",
      accusative: "преподавателя",
      instrumental: "преподавателем",
      prepositional: "преподавателе",
    },
  },
  {
    id: "v3",
    nominative: "друг",
    gender: "m",
    translation: "amigo",
    category: "Personas",
    cases: {
      nominative: "друг",
      genitive: "друга",
      dative: "другу",
      accusative: "друга",
      instrumental: "другом",
      prepositional: "друге",
    },
  },
  {
    id: "v4",
    nominative: "мама",
    gender: "f",
    translation: "mamá",
    category: "Personas",
    cases: {
      nominative: "мама",
      genitive: "мамы",
      dative: "маме",
      accusative: "маму",
      instrumental: "мамой",
      prepositional: "маме",
    },
  },
  {
    id: "v5",
    nominative: "сестра",
    gender: "f",
    translation: "hermana",
    category: "Personas",
    cases: {
      nominative: "сестра",
      genitive: "сестры",
      dative: "сестре",
      accusative: "сестру",
      instrumental: "сестрой",
      prepositional: "сестре",
    },
  },
  {
    id: "v6",
    nominative: "бабушка",
    gender: "f",
    translation: "abuela",
    category: "Personas",
    cases: {
      nominative: "бабушка",
      genitive: "бабушки",
      dative: "бабушке",
      accusative: "бабушку",
      instrumental: "бабушкой",
      prepositional: "бабушке",
    },
  },

  // OBJETOS / ESTUDIO
  {
    id: "v7",
    nominative: "книга",
    gender: "f",
    translation: "libro",
    category: "Estudio",
    cases: {
      nominative: "книга",
      genitive: "книги",
      dative: "книге",
      accusative: "книгу",
      instrumental: "книгой",
      prepositional: "книге",
    },
  },
  {
    id: "v8",
    nominative: "тетрадь",
    gender: "f",
    translation: "cuaderno",
    category: "Estudio",
    cases: {
      nominative: "тетрадь",
      genitive: "тетради",
      dative: "тетради",
      accusative: "тетрадь",
      instrumental: "тетрадью",
      prepositional: "тетради",
    },
  },
  {
    id: "v9",
    nominative: "словарь",
    gender: "m",
    translation: "diccionario",
    category: "Estudio",
    cases: {
      nominative: "словарь",
      genitive: "словаря",
      dative: "словарю",
      accusative: "словарь",
      instrumental: "словарём",
      prepositional: "словаре",
    },
  },
  {
    id: "v10",
    nominative: "ручка",
    gender: "f",
    translation: "bolígrafo",
    category: "Estudio",
    cases: {
      nominative: "ручка",
      genitive: "ручки",
      dative: "ручке",
      accusative: "ручку",
      instrumental: "ручкой",
      prepositional: "ручке",
    },
  },
  {
    id: "v11",
    nominative: "урок",
    gender: "m",
    translation: "clase / lección",
    category: "Estudio",
    cases: {
      nominative: "урок",
      genitive: "урока",
      dative: "уроку",
      accusative: "урок",
      instrumental: "уроком",
      prepositional: "уроке",
    },
  },
  {
    id: "v12",
    nominative: "слово",
    gender: "n",
    translation: "palabra",
    category: "Estudio",
    cases: {
      nominative: "слово",
      genitive: "слова",
      dative: "слову",
      accusative: "слово",
      instrumental: "словом",
      prepositional: "слове",
    },
  },

  // LUGARES
  {
    id: "v13",
    nominative: "Москва",
    gender: "f",
    translation: "Moscú",
    category: "Lugares",
    cases: {
      nominative: "Москва",
      genitive: "Москвы",
      dative: "Москве",
      accusative: "Москву",
      instrumental: "Москвой",
      prepositional: "Москве",
    },
  },
  {
    id: "v14",
    nominative: "школа",
    gender: "f",
    translation: "escuela",
    category: "Lugares",
    cases: {
      nominative: "школа",
      genitive: "школы",
      dative: "школе",
      accusative: "школу",
      instrumental: "школой",
      prepositional: "школе",
    },
  },
  {
    id: "v15",
    nominative: "город",
    gender: "m",
    translation: "ciudad",
    category: "Lugares",
    cases: {
      nominative: "город",
      genitive: "города",
      dative: "городу",
      accusative: "город",
      instrumental: "городом",
      prepositional: "городе",
    },
  },
  {
    id: "v16",
    nominative: "дом",
    gender: "m",
    translation: "casa / edificio",
    category: "Lugares",
    cases: {
      nominative: "дом",
      genitive: "дома",
      dative: "дому",
      accusative: "дом",
      instrumental: "домом",
      prepositional: "доме",
    },
  },
  {
    id: "v17",
    nominative: "аудитория",
    gender: "f",
    translation: "aula (universitaria)",
    category: "Lugares",
    cases: {
      nominative: "аудитория",
      genitive: "аудитории",
      dative: "аудитории",
      accusative: "аудиторию",
      instrumental: "аудиторией",
      prepositional: "аудитории",
    },
  },

  // COMIDA
  {
    id: "v18",
    nominative: "хлеб",
    gender: "m",
    translation: "pan",
    category: "Comida",
    cases: {
      nominative: "хлеб",
      genitive: "хлеба",
      dative: "хлебу",
      accusative: "хлеб",
      instrumental: "хлебом",
      prepositional: "хлебе",
    },
  },
  {
    id: "v19",
    nominative: "суп",
    gender: "m",
    translation: "sopa",
    category: "Comida",
    cases: {
      nominative: "суп",
      genitive: "супа",
      dative: "супу",
      accusative: "суп",
      instrumental: "супом",
      prepositional: "супе",
    },
  },
  {
    id: "v20",
    nominative: "кофе",
    gender: "m",
    translation: "café",
    category: "Comida",
    cases: {
      nominative: "кофе",
      genitive: "кофе",
      dative: "кофе",
      accusative: "кофе",
      instrumental: "кофе",
      prepositional: "кофе",
    },
  },

  // TIEMPO / ABSTRACTOS
  {
    id: "v21",
    nominative: "неделя",
    gender: "f",
    translation: "semana",
    category: "Tiempo",
    cases: {
      nominative: "неделя",
      genitive: "недели",
      dative: "неделе",
      accusative: "неделю",
      instrumental: "неделей",
      prepositional: "неделе",
    },
  },
  {
    id: "v22",
    nominative: "лето",
    gender: "n",
    translation: "verano",
    category: "Tiempo",
    cases: {
      nominative: "лето",
      genitive: "лета",
      dative: "лету",
      accusative: "лето",
      instrumental: "летом",
      prepositional: "лете",
    },
  },
  {
    id: "v23",
    nominative: "время",
    gender: "n",
    translation: "tiempo",
    category: "Tiempo",
    cases: {
      nominative: "время",
      genitive: "времени",
      dative: "времени",
      accusative: "время",
      instrumental: "временем",
      prepositional: "времени",
    },
  },
  // === Vocabulario adicional del libro «Дорога в Россию» ===
  // PROFESIONES
  {
    id: "v24",
    nominative: "врач",
    gender: "m",
    translation: "médico/a",
    category: "Profesiones",
    cases: {
      nominative: "врач",
      genitive: "врача",
      dative: "врачу",
      accusative: "врача",
      instrumental: "врачом",
      prepositional: "враче",
    },
  },
  {
    id: "v25",
    nominative: "инженер",
    gender: "m",
    translation: "ingeniero/a",
    category: "Profesiones",
    cases: {
      nominative: "инженер",
      genitive: "инженера",
      dative: "инженеру",
      accusative: "инженера",
      instrumental: "инженером",
      prepositional: "инженере",
    },
  },
  {
    id: "v26",
    nominative: "журналист",
    gender: "m",
    translation: "periodista",
    category: "Profesiones",
    cases: {
      nominative: "журналист",
      genitive: "журналиста",
      dative: "журналисту",
      accusative: "журналиста",
      instrumental: "журналистом",
      prepositional: "журналисте",
    },
  },
  {
    id: "v27",
    nominative: "преподаватель",
    gender: "m",
    translation: "profesor (universitario)",
    category: "Profesiones",
    cases: {
      nominative: "преподаватель",
      genitive: "преподавателя",
      dative: "преподавателю",
      accusative: "преподавателя",
      instrumental: "преподавателем",
      prepositional: "преподавателе",
    },
  },
  {
    id: "v28",
    nominative: "экономист",
    gender: "m",
    translation: "economista",
    category: "Profesiones",
    cases: {
      nominative: "экономист",
      genitive: "экономиста",
      dative: "экономисту",
      accusative: "экономиста",
      instrumental: "экономистом",
      prepositional: "экономисте",
    },
  },
  {
    id: "v29",
    nominative: "юрист",
    gender: "m",
    translation: "jurista / abogado",
    category: "Profesiones",
    cases: {
      nominative: "юрист",
      genitive: "юриста",
      dative: "юристу",
      accusative: "юриста",
      instrumental: "юристом",
      prepositional: "юристе",
    },
  },
  {
    id: "v30",
    nominative: "программист",
    gender: "m",
    translation: "programador/a",
    category: "Profesiones",
    cases: {
      nominative: "программист",
      genitive: "программиста",
      dative: "программисту",
      accusative: "программиста",
      instrumental: "программистом",
      prepositional: "программисте",
    },
  },
  {
    id: "v31",
    nominative: "бизнесмен",
    gender: "m",
    translation: "hombre de negocios",
    category: "Profesiones",
    cases: {
      nominative: "бизнесмен",
      genitive: "бизнесмена",
      dative: "бизнесмену",
      accusative: "бизнесмена",
      instrumental: "бизнесменом",
      prepositional: "бизнесмене",
    },
  },
  // FAMILIA
  {
    id: "v32",
    nominative: "папа",
    gender: "m",
    translation: "papá",
    category: "Familia",
    cases: {
      nominative: "папа",
      genitive: "папы",
      dative: "папе",
      accusative: "папу",
      instrumental: "папой",
      prepositional: "папе",
    },
  },
  {
    id: "v33",
    nominative: "дедушка",
    gender: "m",
    translation: "abuelo",
    category: "Familia",
    cases: {
      nominative: "дедушка",
      genitive: "дедушки",
      dative: "дедушке",
      accusative: "дедушку",
      instrumental: "дедушкой",
      prepositional: "дедушке",
    },
  },
  {
    id: "v34",
    nominative: "тётя",
    gender: "f",
    translation: "tía",
    category: "Familia",
    cases: {
      nominative: "тётя",
      genitive: "тёти",
      dative: "тёте",
      accusative: "тётю",
      instrumental: "тётей",
      prepositional: "тёте",
    },
  },
  {
    id: "v35",
    nominative: "дядя",
    gender: "m",
    translation: "tío",
    category: "Familia",
    cases: {
      nominative: "дядя",
      genitive: "дяди",
      dative: "дяде",
      accusative: "дядю",
      instrumental: "дядей",
      prepositional: "дяде",
    },
  },
  {
    id: "v36",
    nominative: "сын",
    gender: "m",
    translation: "hijo",
    category: "Familia",
    cases: {
      nominative: "сын",
      genitive: "сына",
      dative: "сыну",
      accusative: "сына",
      instrumental: "сыном",
      prepositional: "сыне",
    },
  },
  {
    id: "v37",
    nominative: "дочь",
    gender: "f",
    translation: "hija",
    category: "Familia",
    cases: {
      nominative: "дочь",
      genitive: "дочери",
      dative: "дочери",
      accusative: "дочь",
      instrumental: "дочерью",
      prepositional: "дочери",
    },
  },
  {
    id: "v38",
    nominative: "муж",
    gender: "m",
    translation: "esposo / marido",
    category: "Familia",
    cases: {
      nominative: "муж",
      genitive: "мужа",
      dative: "мужу",
      accusative: "мужа",
      instrumental: "мужем",
      prepositional: "муже",
    },
  },
  {
    id: "v39",
    nominative: "жена",
    gender: "f",
    translation: "esposa / mujer",
    category: "Familia",
    cases: {
      nominative: "жена",
      genitive: "жены",
      dative: "жене",
      accusative: "жену",
      instrumental: "женой",
      prepositional: "жене",
    },
  },
  {
    id: "v40",
    nominative: "родители",
    gender: "pl",
    translation: "padres",
    category: "Familia",
    cases: {
      nominative: "родители",
      genitive: "родителей",
      dative: "родителям",
      accusative: "родителей",
      instrumental: "родителями",
      prepositional: "родителях",
    },
  },
  // TRANSPORTE
  {
    id: "v41",
    nominative: "автобус",
    gender: "m",
    translation: "autobús",
    category: "Transporte",
    cases: {
      nominative: "автобус",
      genitive: "автобуса",
      dative: "автобусу",
      accusative: "автобус",
      instrumental: "автобусом",
      prepositional: "автобусе",
    },
  },
  {
    id: "v42",
    nominative: "поезд",
    gender: "m",
    translation: "tren",
    category: "Transporte",
    cases: {
      nominative: "поезд",
      genitive: "поезда",
      dative: "поезду",
      accusative: "поезд",
      instrumental: "поездом",
      prepositional: "поезде",
    },
  },
  {
    id: "v43",
    nominative: "машина",
    gender: "f",
    translation: "coche",
    category: "Transporte",
    cases: {
      nominative: "машина",
      genitive: "машины",
      dative: "машине",
      accusative: "машину",
      instrumental: "машиной",
      prepositional: "машине",
    },
  },
  {
    id: "v44",
    nominative: "метро",
    gender: "n",
    translation: "metro",
    category: "Transporte",
    cases: {
      nominative: "метро",
      genitive: "метро",
      dative: "метро",
      accusative: "метро",
      instrumental: "метро",
      prepositional: "метро",
    },
  },
  {
    id: "v45",
    nominative: "трамвай",
    gender: "m",
    translation: "tranvía",
    category: "Transporte",
    cases: {
      nominative: "трамвай",
      genitive: "трамвая",
      dative: "трамваю",
      accusative: "трамвай",
      instrumental: "трамваем",
      prepositional: "трамвае",
    },
  },
  {
    id: "v46",
    nominative: "такси",
    gender: "n",
    translation: "taxi",
    category: "Transporte",
    cases: {
      nominative: "такси",
      genitive: "такси",
      dative: "такси",
      accusative: "такси",
      instrumental: "такси",
      prepositional: "такси",
    },
  },
  {
    id: "v47",
    nominative: "велосипед",
    gender: "m",
    translation: "bicicleta",
    category: "Transporte",
    cases: {
      nominative: "велосипед",
      genitive: "велосипеда",
      dative: "велосипеду",
      accusative: "велосипед",
      instrumental: "велосипедом",
      prepositional: "велосипеде",
    },
  },
  {
    id: "v48",
    nominative: "самолёт",
    gender: "m",
    translation: "avión",
    category: "Transporte",
    cases: {
      nominative: "самолёт",
      genitive: "самолёта",
      dative: "самолёту",
      accusative: "самолёт",
      instrumental: "самолётом",
      prepositional: "самолёте",
    },
  },
  // LUGARES (más)
  {
    id: "v49",
    nominative: "театр",
    gender: "m",
    translation: "teatro",
    category: "Lugares",
    cases: {
      nominative: "театр",
      genitive: "театра",
      dative: "театру",
      accusative: "театр",
      instrumental: "театром",
      prepositional: "театре",
    },
  },
  {
    id: "v50",
    nominative: "музей",
    gender: "m",
    translation: "museo",
    category: "Lugares",
    cases: {
      nominative: "музей",
      genitive: "музея",
      dative: "музею",
      accusative: "музей",
      instrumental: "музеем",
      prepositional: "музее",
    },
  },
  {
    id: "v51",
    nominative: "библиотека",
    gender: "f",
    translation: "biblioteca",
    category: "Lugares",
    cases: {
      nominative: "библиотека",
      genitive: "библиотеки",
      dative: "библиотеке",
      accusative: "библиотеку",
      instrumental: "библиотекой",
      prepositional: "библиотеке",
    },
  },
  {
    id: "v52",
    nominative: "ресторан",
    gender: "m",
    translation: "restaurante",
    category: "Lugares",
    cases: {
      nominative: "ресторан",
      genitive: "ресторана",
      dative: "ресторану",
      accusative: "ресторан",
      instrumental: "рестораном",
      prepositional: "ресторане",
    },
  },
  {
    id: "v53",
    nominative: "аптека",
    gender: "f",
    translation: "farmacia",
    category: "Lugares",
    cases: {
      nominative: "аптека",
      genitive: "аптеки",
      dative: "аптеке",
      accusative: "аптеку",
      instrumental: "аптекой",
      prepositional: "аптеке",
    },
  },
  {
    id: "v54",
    nominative: "парк",
    gender: "m",
    translation: "parque",
    category: "Lugares",
    cases: {
      nominative: "парк",
      genitive: "парка",
      dative: "парку",
      accusative: "парк",
      instrumental: "парком",
      prepositional: "парке",
    },
  },
  {
    id: "v55",
    nominative: "университет",
    gender: "m",
    translation: "universidad",
    category: "Lugares",
    cases: {
      nominative: "университет",
      genitive: "университета",
      dative: "университету",
      accusative: "университет",
      instrumental: "университетом",
      prepositional: "университете",
    },
  },
  {
    id: "v56",
    nominative: "вокзал",
    gender: "m",
    translation: "estación (de tren)",
    category: "Lugares",
    cases: {
      nominative: "вокзал",
      genitive: "вокзала",
      dative: "вокзалу",
      accusative: "вокзал",
      instrumental: "вокзалом",
      prepositional: "вокзале",
    },
  },
  // COMIDA (más)
  {
    id: "v57",
    nominative: "молоко",
    gender: "n",
    translation: "leche",
    category: "Comida",
    cases: {
      nominative: "молоко",
      genitive: "молока",
      dative: "молоку",
      accusative: "молоко",
      instrumental: "молоком",
      prepositional: "молоке",
    },
  },
  {
    id: "v58",
    nominative: "мясо",
    gender: "n",
    translation: "carne",
    category: "Comida",
    cases: {
      nominative: "мясо",
      genitive: "мяса",
      dative: "мясу",
      accusative: "мясо",
      instrumental: "мясом",
      prepositional: "мясе",
    },
  },
  {
    id: "v59",
    nominative: "сыр",
    gender: "m",
    translation: "queso",
    category: "Comida",
    cases: {
      nominative: "сыр",
      genitive: "сыра",
      dative: "сыру",
      accusative: "сыр",
      instrumental: "сыром",
      prepositional: "сыре",
    },
  },
  {
    id: "v60",
    nominative: "чай",
    gender: "m",
    translation: "té",
    category: "Comida",
    cases: {
      nominative: "чай",
      genitive: "чая",
      dative: "чаю",
      accusative: "чай",
      instrumental: "чаем",
      prepositional: "чае",
    },
  },
  {
    id: "v61",
    nominative: "сок",
    gender: "m",
    translation: "zumo",
    category: "Comida",
    cases: {
      nominative: "сок",
      genitive: "сока",
      dative: "соку",
      accusative: "сок",
      instrumental: "соком",
      prepositional: "соке",
    },
  },
  {
    id: "v62",
    nominative: "яблоко",
    gender: "n",
    translation: "manzana",
    category: "Comida",
    cases: {
      nominative: "яблоко",
      genitive: "яблока",
      dative: "яблоку",
      accusative: "яблоко",
      instrumental: "яблоком",
      prepositional: "яблоке",
    },
  },
  {
    id: "v63",
    nominative: "торт",
    gender: "m",
    translation: "pastel / tarta",
    category: "Comida",
    cases: {
      nominative: "торт",
      genitive: "торта",
      dative: "торту",
      accusative: "торт",
      instrumental: "тортом",
      prepositional: "торте",
    },
  },
  // TIEMPO (más)
  {
    id: "v64",
    nominative: "утро",
    gender: "n",
    translation: "mañana",
    category: "Tiempo",
    cases: {
      nominative: "утро",
      genitive: "утра",
      dative: "утру",
      accusative: "утро",
      instrumental: "утром",
      prepositional: "утре",
    },
  },
  {
    id: "v65",
    nominative: "вечер",
    gender: "m",
    translation: "tarde / noche",
    category: "Tiempo",
    cases: {
      nominative: "вечер",
      genitive: "вечера",
      dative: "вечеру",
      accusative: "вечер",
      instrumental: "вечером",
      prepositional: "вечере",
    },
  },
  {
    id: "v66",
    nominative: "день",
    gender: "m",
    translation: "día",
    category: "Tiempo",
    cases: {
      nominative: "день",
      genitive: "дня",
      dative: "дню",
      accusative: "день",
      instrumental: "днём",
      prepositional: "дне",
    },
  },
  {
    id: "v67",
    nominative: "зима",
    gender: "f",
    translation: "invierno",
    category: "Tiempo",
    cases: {
      nominative: "зима",
      genitive: "зимы",
      dative: "зиме",
      accusative: "зиму",
      instrumental: "зимой",
      prepositional: "зиме",
    },
  },
  {
    id: "v68",
    nominative: "весна",
    gender: "f",
    translation: "primavera",
    category: "Tiempo",
    cases: {
      nominative: "весна",
      genitive: "весны",
      dative: "весне",
      accusative: "весну",
      instrumental: "весной",
      prepositional: "весне",
    },
  },
  // OBJETOS
  {
    id: "v69",
    nominative: "журнал",
    gender: "m",
    translation: "revista",
    category: "Estudio",
    cases: {
      nominative: "журнал",
      genitive: "журнала",
      dative: "журналу",
      accusative: "журнал",
      instrumental: "журналом",
      prepositional: "журнале",
    },
  },
  {
    id: "v70",
    nominative: "газета",
    gender: "f",
    translation: "periódico",
    category: "Estudio",
    cases: {
      nominative: "газета",
      genitive: "газеты",
      dative: "газете",
      accusative: "газету",
      instrumental: "газетой",
      prepositional: "газете",
    },
  },
  {
    id: "v71",
    nominative: "письмо",
    gender: "n",
    translation: "carta",
    category: "Estudio",
    cases: {
      nominative: "письмо",
      genitive: "письма",
      dative: "письму",
      accusative: "письмо",
      instrumental: "письмом",
      prepositional: "письме",
    },
  },
  {
    id: "v72",
    nominative: "карандаш",
    gender: "m",
    translation: "lápiz",
    category: "Estudio",
    cases: {
      nominative: "карандаш",
      genitive: "карандаша",
      dative: "карандашу",
      accusative: "карандаш",
      instrumental: "карандашом",
      prepositional: "карандаше",
    },
  },
  {
    id: "v73",
    nominative: "тетрадь",
    gender: "f",
    translation: "cuaderno",
    category: "Estudio",
    cases: {
      nominative: "тетрадь",
      genitive: "тетради",
      dative: "тетради",
      accusative: "тетрадь",
      instrumental: "тетрадью",
      prepositional: "тетради",
    },
  },
  // ANIMALES
  {
    id: "v74",
    nominative: "собака",
    gender: "f",
    translation: "perro",
    category: "Animales",
    cases: {
      nominative: "собака",
      genitive: "собаки",
      dative: "собаке",
      accusative: "собаку",
      instrumental: "собакой",
      prepositional: "собаке",
    },
  },
  {
    id: "v75",
    nominative: "кот",
    gender: "m",
    translation: "gato",
    category: "Animales",
    cases: {
      nominative: "кот",
      genitive: "кота",
      dative: "коту",
      accusative: "кота",
      instrumental: "котом",
      prepositional: "коте",
    },
  },
];

// ============================================================
//  ORACIONES PARA MINIJUEGOS
// ============================================================

export interface PracticeSentence {
  id: string;
  ru: string;
  es: string;
  caseUsed: CaseId;
  question: string;   // ¿a qué pregunta responde?
  highlight: string[]; // palabras que muestran el caso
}

export const SENTENCES: PracticeSentence[] = [
  {
    id: "s1",
    ru: "Студент читает книгу.",
    es: "El estudiante lee el libro.",
    caseUsed: "accusative",
    question: "Что? (¿Qué?)",
    highlight: ["книгу"],
  },
  {
    id: "s2",
    ru: "У меня нет времени.",
    es: "No tengo tiempo.",
    caseUsed: "genitive",
    question: "Чего? (¿De qué?)",
    highlight: ["времени"],
  },
  {
    id: "s3",
    ru: "Мама звонит бабушке.",
    es: "Mamá llama a la abuela.",
    caseUsed: "dative",
    question: "Кому? (¿A quién?)",
    highlight: ["бабушке"],
  },
  {
    id: "s4",
    ru: "Я пишу ручкой.",
    es: "Escribo con bolígrafo.",
    caseUsed: "instrumental",
    question: "Чем? (¿Con qué?)",
    highlight: ["ручкой"],
  },
  {
    id: "s5",
    ru: "Книга лежит на столе.",
    es: "El libro está sobre la mesa.",
    caseUsed: "prepositional",
    question: "Где? (¿Dónde?)",
    highlight: ["на", "столе"],
  },
  {
    id: "s6",
    ru: "Это книга студента.",
    es: "Es el libro del estudiante.",
    caseUsed: "genitive",
    question: "Кого? (¿De quién?)",
    highlight: ["студента"],
  },
  {
    id: "s7",
    ru: "Брату двадцать лет.",
    es: "El hermano tiene veinte años.",
    caseUsed: "dative",
    question: "Кому? (¿A quién?)",
    highlight: ["Брату", "лет"],
  },
  {
    id: "s8",
    ru: "Она читает газету.",
    es: "Ella lee el periódico.",
    caseUsed: "accusative",
    question: "Что? (¿Qué?)",
    highlight: ["газету"],
  },
  {
    id: "s9",
    ru: "Я ужинаю с другом.",
    es: "Ceno con un amigo.",
    caseUsed: "instrumental",
    question: "С кем? (¿Con quién?)",
    highlight: ["с", "другом"],
  },
  {
    id: "s10",
    ru: "Мы говорим о фильме.",
    es: "Hablamos de la película.",
    caseUsed: "prepositional",
    question: "О чём? (¿Sobre qué?)",
    highlight: ["о", "фильме"],
  },
  {
    id: "s11",
    ru: "Я живу в Москве.",
    es: "Vivo en Moscú.",
    caseUsed: "prepositional",
    question: "Где? (¿Dónde?)",
    highlight: ["в", "Москве"],
  },
  {
    id: "s12",
    ru: "Я иду в школу.",
    es: "Voy a la escuela.",
    caseUsed: "accusative",
    question: "Куда? (¿A dónde?)",
    highlight: ["в", "школу"],
  },
  {
    id: "s13",
    ru: "Моя сестра — студентка.",
    es: "Mi hermana es estudiante.",
    caseUsed: "nominative",
    question: "Кто? (¿Quién?)",
    highlight: ["сестра", "студентка"],
  },
  {
    id: "s14",
    ru: "Мой дедушка был инженером.",
    es: "Mi abuelo era ingeniero.",
    caseUsed: "instrumental",
    question: "Кем? (¿Quién era?)",
    highlight: ["инженером"],
  },
  {
    id: "s15",
    ru: "Я из Испании.",
    es: "Soy de España.",
    caseUsed: "genitive",
    question: "Откуда? (¿De dónde?)",
    highlight: ["из", "Испании"],
  },
  // === Oraciones adicionales del libro «Дорога в Россию» ===
  {
    id: "s16",
    ru: "Где ты живёшь?",
    es: "¿Dónde vives?",
    caseUsed: "prepositional",
    question: "Где? (¿Dónde?)",
    highlight: ["Где", "живёшь"],
  },
  {
    id: "s17",
    ru: "Я живу в Москве.",
    es: "Vivo en Moscú.",
    caseUsed: "prepositional",
    question: "Где? (¿Dónde?)",
    highlight: ["в", "Москве"],
  },
  {
    id: "s18",
    ru: "Куда ты идёшь?",
    es: "¿Adónde vas?",
    caseUsed: "accusative",
    question: "Куда? (¿Adónde?)",
    highlight: ["Куда", "идёшь"],
  },
  {
    id: "s19",
    ru: "Я иду в университет.",
    es: "Voy a la universidad.",
    caseUsed: "accusative",
    question: "Куда? (¿Adónde?)",
    highlight: ["в", "университет"],
  },
  {
    id: "s20",
    ru: "Откуда ты приехал?",
    es: "¿De dónde llegaste?",
    caseUsed: "genitive",
    question: "Откуда? (¿De dónde?)",
    highlight: ["Откуда", "приехал"],
  },
  {
    id: "s21",
    ru: "Я приехал из Китая.",
    es: "Llegué de China.",
    caseUsed: "genitive",
    question: "Откуда? (¿De dónde?)",
    highlight: ["из", "Китая"],
  },
  {
    id: "s22",
    ru: "Что ты делаешь?",
    es: "¿Qué haces?",
    caseUsed: "accusative",
    question: "Что? (¿Qué?)",
    highlight: ["Что", "делаешь"],
  },
  {
    id: "s23",
    ru: "Я читаю газету.",
    es: "Leo el periódico.",
    caseUsed: "accusative",
    question: "Что? (¿Qué?)",
    highlight: ["газету"],
  },
  {
    id: "s24",
    ru: "Мама готовит ужин.",
    es: "Mamá prepara la cena.",
    caseUsed: "accusative",
    question: "Что? (¿Qué?)",
    highlight: ["ужин"],
  },
  {
    id: "s25",
    ru: "С кем ты был в театре?",
    es: "¿Con quién estabas en el teatro?",
    caseUsed: "instrumental",
    question: "С кем? (¿Con quién?)",
    highlight: ["С", "кем", "театре"],
  },
  {
    id: "s26",
    ru: "Я был в театре с Анной.",
    es: "Estaba en el teatro con Anna.",
    caseUsed: "instrumental",
    question: "С кем? (¿Con quién?)",
    highlight: ["с", "Анной"],
  },
  {
    id: "s27",
    ru: "Кому ты звонишь?",
    es: "¿A quién llamas?",
    caseUsed: "dative",
    question: "Кому? (¿A quién?)",
    highlight: ["Кому", "звонишь"],
  },
  {
    id: "s28",
    ru: "Я звоню маме каждый день.",
    es: "Llamo a mamá cada día.",
    caseUsed: "dative",
    question: "Кому? (¿A quién?)",
    highlight: ["маме"],
  },
  {
    id: "s29",
    ru: "Кем работает твой папа?",
    es: "¿De qué trabaja tu padre?",
    caseUsed: "instrumental",
    question: "Кем? (¿Como qué?)",
    highlight: ["Кем", "папа"],
  },
  {
    id: "s30",
    ru: "Мой папа работает инженером.",
    es: "Mi padre trabaja como ingeniero.",
    caseUsed: "instrumental",
    question: "Кем? (¿Como qué?)",
    highlight: ["инженером"],
  },
  {
    id: "s31",
    ru: "О ком ты думаешь?",
    es: "¿En quién piensas?",
    caseUsed: "prepositional",
    question: "О ком? (¿Sobre quién?)",
    highlight: ["О", "ком"],
  },
  {
    id: "s32",
    ru: "Я думаю о маме.",
    es: "Pienso en mamá.",
    caseUsed: "prepositional",
    question: "О ком? (¿Sobre quién?)",
    highlight: ["о", "маме"],
  },
  {
    id: "s33",
    ru: "Антону двадцать лет.",
    es: "Anton tiene veinte años.",
    caseUsed: "dative",
    question: "Кому? (¿A quién?)",
    highlight: ["Антону", "лет"],
  },
  {
    id: "s34",
    ru: "Мне нравится этот город.",
    es: "Me gusta esta ciudad.",
    caseUsed: "dative",
    question: "Кому? (¿A quién?)",
    highlight: ["Мне", "нравится"],
  },
  {
    id: "s35",
    ru: "Что ты будешь делать завтра?",
    es: "¿Qué vas a hacer mañana?",
    caseUsed: "accusative",
    question: "Что? (¿Qué?)",
    highlight: ["Что", "будешь"],
  },
  {
    id: "s36",
    ru: "Я буду читать книгу вечером.",
    es: "Leeré un libro por la noche.",
    caseUsed: "accusative",
    question: "Что? (¿Qué?)",
    highlight: ["книгу"],
  },
  {
    id: "s37",
    ru: "У меня нет времени.",
    es: "No tengo tiempo.",
    caseUsed: "genitive",
    question: "Чего? (¿De qué?)",
    highlight: ["нет", "времени"],
  },
  {
    id: "s38",
    ru: "Студенты занимаются в библиотеке.",
    es: "Los estudiantes estudian en la biblioteca.",
    caseUsed: "prepositional",
    question: "Где? (¿Dónde?)",
    highlight: ["в", "библиотеке"],
  },
  {
    id: "s39",
    ru: "Мы ездили в Петербург на поезде.",
    es: "Fuimos a Petersburgo en tren.",
    caseUsed: "prepositional",
    question: "На чём? (¿En qué?)",
    highlight: ["на", "поезде"],
  },
  {
    id: "s40",
    ru: "Брату нужно купить билет.",
    es: "Mi hermano necesita comprar un billete.",
    caseUsed: "dative",
    question: "Кому? (¿A quién?)",
    highlight: ["Брату", "нужно"],
  },
];

// ============================================================
//  ORACIONES PARA ORDENAR (palabras desordenadas)
// ============================================================

export interface OrderingSentence {
  id: string;
  words: string[];        // orden correcto
  es: string;
  caseUsed: CaseId;
  explanation: string;
}

export const ORDERING_SENTENCES: OrderingSentence[] = [
  {
    id: "o1",
    words: ["Студент", "читает", "книгу"],
    es: "El estudiante lee el libro.",
    caseUsed: "accusative",
    explanation: "«книгу» = acusativo de «книга» (objeto directo: ¿qué?).",
  },
  {
    id: "o2",
    words: ["У", "меня", "нет", "времени"],
    es: "No tengo tiempo.",
    caseUsed: "genitive",
    explanation: "«времени» = genitivo de «время» tras «нет» (no hay).",
  },
  {
    id: "o3",
    words: ["Мама", "звонит", "бабушке"],
    es: "Mamá llama a la abuela.",
    caseUsed: "dative",
    explanation: "«бабушке» = dativo de «бабушка» (objeto indirecto: ¿a quién?).",
  },
  {
    id: "o4",
    words: ["Я", "пишу", "ручкой"],
    es: "Escribo con bolígrafo.",
    caseUsed: "instrumental",
    explanation: "«ручкой» = instrumental de «ручка» (instrumento: ¿con qué?).",
  },
  {
    id: "o5",
    words: ["Книга", "лежит", "на", "столе"],
    es: "El libro está sobre la mesa.",
    caseUsed: "prepositional",
    explanation: "«столе» = preposicional de «стол» con «на» (¿dónde?).",
  },
  {
    id: "o6",
    words: ["Она", "играет", "на", "пианино"],
    es: "Ella toca el piano.",
    caseUsed: "prepositional",
    explanation: "«пианино» con «на» = preposicional (tocar instrumento).",
  },
  {
    id: "o7",
    words: ["Мы", "едем", "на", "автобусе"],
    es: "Viajamos en autobús.",
    caseUsed: "prepositional",
    explanation: "«автобусе» = preposicional con «на» (medio de transporte).",
  },
  {
    id: "o8",
    words: ["Брату", "двадцать", "лет"],
    es: "El hermano tiene veinte años.",
    caseUsed: "dative",
    explanation: "«Брату» = dativo (edad: «a quién» tiene los años).",
  },
  // === Oraciones para ordenar adicionales del libro ===
  {
    id: "o9",
    words: ["Где", "ты", "живёшь"],
    es: "¿Dónde vives?",
    caseUsed: "prepositional",
    explanation: "«Где» introduce pregunta de lugar (caso preposicional en la respuesta).",
  },
  {
    id: "o10",
    words: ["Я", "живу", "в", "Москве"],
    es: "Vivo en Moscú.",
    caseUsed: "prepositional",
    explanation: "«Москве» = preposicional con «в» (¿dónde?).",
  },
  {
    id: "o11",
    words: ["Куда", "ты", "идёшь"],
    es: "¿Adónde vas?",
    caseUsed: "accusative",
    explanation: "«Куда» introduce pregunta de dirección (acusativo en la respuesta).",
  },
  {
    id: "o12",
    words: ["Я", "иду", "в", "университет"],
    es: "Voy a la universidad.",
    caseUsed: "accusative",
    explanation: "«университет» = acusativo con «в» (¿a dónde?).",
  },
  {
    id: "o13",
    words: ["Что", "ты", "делаешь"],
    es: "¿Qué haces?",
    caseUsed: "accusative",
    explanation: "«Что» pregunta por el objeto directo (acusativo).",
  },
  {
    id: "o14",
    words: ["Я", "читаю", "газету"],
    es: "Leo el periódico.",
    caseUsed: "accusative",
    explanation: "«газету» = acusativo de «газета» (objeto directo).",
  },
  {
    id: "o15",
    words: ["У", "меня", "нет", "времени"],
    es: "No tengo tiempo.",
    caseUsed: "genitive",
    explanation: "«времени» = genitivo tras «нет» (no hay).",
  },
  {
    id: "o16",
    words: ["Антон", "работает", "инженером"],
    es: "Anton trabaja como ingeniero.",
    caseUsed: "instrumental",
    explanation: "«инженером» = instrumental con «работать» (trabajar como).",
  },
  {
    id: "o17",
    words: ["Я", "был", "в", "театре", "с", "Анной"],
    es: "Estaba en el teatro con Anna.",
    caseUsed: "instrumental",
    explanation: "«театре» = preposicional con «в»; «Анной» = instrumental con «с».",
  },
  {
    id: "o18",
    words: ["Я", "звоню", "маме", "каждый", "день"],
    es: "Llamo a mamá cada día.",
    caseUsed: "dative",
    explanation: "«маме» = dativo de «мама» tras «звонить».",
  },
  {
    id: "o19",
    words: ["Я", "приехал", "из", "Китая"],
    es: "Llegué de China.",
    caseUsed: "genitive",
    explanation: "«Китая» = genitivo con «из» (de dónde).",
  },
  {
    id: "o20",
    words: ["Мне", "нравится", "этот", "город"],
    es: "Me gusta esta ciudad.",
    caseUsed: "dative",
    explanation: "«Мне» = dativo con «нравится» (a mí gusta).",
  },
];

// ============================================================
//  ORACIONES PARA COMPLETAR (fill-in-the-blanks)
// ============================================================

export interface FillBlank {
  id: string;
  ruTemplate: string;  // con ___ donde va la respuesta
  es: string;
  answer: string;      // forma correcta declinada
  nominativeForm: string; // nominativo para pista
  caseUsed: CaseId;
  options: string[];   // opciones múltiples (incluye correcta)
}

export const FILL_BLANKS: FillBlank[] = [
  {
    id: "f1",
    ruTemplate: "Студент читает ___.",
    es: "El estudiante lee el libro.",
    answer: "книгу",
    nominativeForm: "книга",
    caseUsed: "accusative",
    options: ["книга", "книгу", "книге", "книгой"],
  },
  {
    id: "f2",
    ruTemplate: "У меня нет ___.",
    es: "No tengo tiempo.",
    answer: "времени",
    nominativeForm: "время",
    caseUsed: "genitive",
    options: ["время", "времени", "временем", "времена"],
  },
  {
    id: "f3",
    ruTemplate: "Мама звонит ___.",
    es: "Mamá llama a la abuela.",
    answer: "бабушке",
    nominativeForm: "бабушка",
    caseUsed: "dative",
    options: ["бабушка", "бабушку", "бабушке", "бабушкой"],
  },
  {
    id: "f4",
    ruTemplate: "Я пишу ___.",
    es: "Escribo con bolígrafo.",
    answer: "ручкой",
    nominativeForm: "ручка",
    caseUsed: "instrumental",
    options: ["ручка", "ручку", "ручке", "ручкой"],
  },
  {
    id: "f5",
    ruTemplate: "Книга лежит на ___.",
    es: "El libro está sobre la mesa.",
    answer: "столе",
    nominativeForm: "стол",
    caseUsed: "prepositional",
    options: ["стол", "стола", "столу", "столе"],
  },
  {
    id: "f6",
    ruTemplate: "Это книга ___.",
    es: "Es el libro del estudiante.",
    answer: "студента",
    nominativeForm: "студент",
    caseUsed: "genitive",
    options: ["студент", "студента", "студенту", "студентом"],
  },
  {
    id: "f7",
    ruTemplate: "Я живу в ___.",
    es: "Vivo en Moscú.",
    answer: "Москве",
    nominativeForm: "Москва",
    caseUsed: "prepositional",
    options: ["Москва", "Москву", "Москве", "Москвой"],
  },
  {
    id: "f8",
    ruTemplate: "Я иду в ___.",
    es: "Voy a la escuela.",
    answer: "школу",
    nominativeForm: "школа",
    caseUsed: "accusative",
    options: ["школа", "школу", "школе", "школой"],
  },
  {
    id: "f9",
    ruTemplate: "Мы говорим о ___.",
    es: "Hablamos de la película.",
    answer: "фильме",
    nominativeForm: "фильм",
    caseUsed: "prepositional",
    options: ["фильм", "фильма", "фильму", "фильме"],
  },
  {
    id: "f10",
    ruTemplate: "Я ___ с другом.",
    es: "Ceno con un amigo.",
    answer: "ужинаю",
    nominativeForm: "ужинать",
    caseUsed: "instrumental",
    options: ["ужинаю", "ужинаешь", "ужинает", "ужинают"],
  },
  // === Huecos adicionales del libro «Дорога в Россию» ===
  {
    id: "f11",
    ruTemplate: "Я живу в ___.",
    es: "Vivo en Moscú.",
    answer: "Москве",
    nominativeForm: "Москва",
    caseUsed: "prepositional",
    options: ["Москва", "Москву", "Москве", "Москвой"],
  },
  {
    id: "f12",
    ruTemplate: "Я иду в ___.",
    es: "Voy a la universidad.",
    answer: "университет",
    nominativeForm: "университет",
    caseUsed: "accusative",
    options: ["университет", "университета", "университету", "университете"],
  },
  {
    id: "f13",
    ruTemplate: "Я приехал из ___.",
    es: "Llegué de China.",
    answer: "Китая",
    nominativeForm: "Китай",
    caseUsed: "genitive",
    options: ["Китай", "Китая", "Китаю", "Китае"],
  },
  {
    id: "f14",
    ruTemplate: "Я звоню ___ каждый день.",
    es: "Llamo a mamá cada día.",
    answer: "маме",
    nominativeForm: "мама",
    caseUsed: "dative",
    options: ["мама", "маму", "маме", "мамой"],
  },
  {
    id: "f15",
    ruTemplate: "Антон работает ___.",
    es: "Anton trabaja como ingeniero.",
    answer: "инженером",
    nominativeForm: "инженер",
    caseUsed: "instrumental",
    options: ["инженер", "инженера", "инженеру", "инженером"],
  },
  {
    id: "f16",
    ruTemplate: "Я думаю о ___.",
    es: "Pienso en mamá.",
    answer: "маме",
    nominativeForm: "мама",
    caseUsed: "prepositional",
    options: ["мама", "маму", "маме", "мамой"],
  },
  {
    id: "f17",
    ruTemplate: "Я был в театре с ___.",
    es: "Estaba en el teatro con Anna.",
    answer: "Анной",
    nominativeForm: "Анна",
    caseUsed: "instrumental",
    options: ["Анна", "Анну", "Анне", "Анной"],
  },
  {
    id: "f18",
    ruTemplate: "___ двадцать лет.",
    es: "Anton tiene veinte años.",
    answer: "Антону",
    nominativeForm: "Антон",
    caseUsed: "dative",
    options: ["Антон", "Антона", "Антону", "Антоном"],
  },
  {
    id: "f19",
    ruTemplate: "___ нравится этот город.",
    es: "Me gusta esta ciudad.",
    answer: "Мне",
    nominativeForm: "я",
    caseUsed: "dative",
    options: ["Я", "Меня", "Мне", "Мной"],
  },
  {
    id: "f20",
    ruTemplate: "Мы ездили в Петербург на ___.",
    es: "Fuimos a Petersburgo en tren.",
    answer: "поезде",
    nominativeForm: "поезд",
    caseUsed: "prepositional",
    options: ["поезд", "поезда", "поезду", "поезде"],
  },
  {
    id: "f21",
    ruTemplate: "Студенты занимаются в ___.",
    es: "Los estudiantes estudian en la biblioteca.",
    answer: "библиотеке",
    nominativeForm: "библиотека",
    caseUsed: "prepositional",
    options: ["библиотека", "библиотеку", "библиотеке", "библиотекой"],
  },
  {
    id: "f22",
    ruTemplate: "Брату нужно купить ___.",
    es: "Mi hermano necesita comprar un billete.",
    answer: "билет",
    nominativeForm: "билет",
    caseUsed: "accusative",
    options: ["билет", "билета", "билету", "билете"],
  },
  {
    id: "f23",
    ruTemplate: "У меня нет ___.",
    es: "No tengo tiempo.",
    answer: "времени",
    nominativeForm: "время",
    caseUsed: "genitive",
    options: ["время", "времени", "временем", "времена"],
  },
  {
    id: "f24",
    ruTemplate: "Я читаю ___.",
    es: "Leo el periódico.",
    answer: "газету",
    nominativeForm: "газета",
    caseUsed: "accusative",
    options: ["газета", "газету", "газете", "газетой"],
  },
];

// ============================================================
//  TEXTOS DE LECTURA
// ============================================================

export interface ReadingText {
  id: string;
  title: string;
  level: string;
  textRu: string;     // oraciones separadas por || para poder marcar caso
  textEs: string;
  vocab: { ru: string; es: string }[];
}

export const READING_TEXTS: ReadingText[] = [
  {
    id: "t1",
    title: "Мой первый день в университете",
    level: "A1 · Principiante",
    textRu:
      "Сегодня мой первый день в университете. || Я иду в аудиторию с другом. || Преподаватель объясняет новый материал студентам. || Я слушаю преподавателя внимательно. || После уроков мы идём в столовую. || Я ем суп и пью кофе. || Мне нравится новый университет!",
    textEs:
      "Hoy es mi primer día en la universidad. || Voy al aula con un amigo. || El profesor explica el material nuevo a los estudiantes. || Escucho al profesor con atención. || Después de las clases vamos al comedor. || Como sopa y bebo café. || ¡Me gusta la nueva universidad!",
    vocab: [
      { ru: "университет", es: "universidad" },
      { ru: "аудитория", es: "aula" },
      { ru: "преподаватель", es: "profesor" },
      { ru: "студент", es: "estudiante" },
      { ru: "столовая", es: "comedor" },
      { ru: "внимательно", es: "atentamente" },
    ],
  },
  {
    id: "t2",
    title: "В гостях у бабушки",
    level: "A1 · Principiante",
    textRu:
      "Вчера я был у бабушки. || Бабушка живёт в маленьком доме. || Она приготовила вкусный суп. || Я ел суп с хлебом. || После обеда мы говорили о семье. || Бабушка рассказывала мне о молодости. || Я люблю проводить время с бабушкой.",
    textEs:
      "Ayer estuve en casa de la abuela. || La abuela vive en una casa pequeña. || Preparó una sopa deliciosa. || Comí sopa con pan. || Después de comer hablamos de la familia. || La abuela me contaba de su juventud. || Me gusta pasar tiempo con la abuela.",
    vocab: [
      { ru: "бабушка", es: "abuela" },
      { ru: "дом", es: "casa" },
      { ru: "суп", es: "sopa" },
      { ru: "хлеб", es: "pan" },
      { ru: "молодость", es: "juventud" },
      { ru: "вкусный", es: "sabroso" },
    ],
  },
  {
    id: "t3",
    title: "Мой выходной день",
    level: "A2 · Elemental",
    textRu:
      "В воскресенье у меня нет уроков. || Утром я долго спал. || Потом я читал интересную книгу о России. || В книге много фотографий Москвы и Петербурга. || Днём я пошёл к другу. || Мы вместе слушали музыку и разговаривали. || Вечером я писал письмо маме. || Это был хороший день!",
    textEs:
      "El domingo no tengo clases. || Por la mañana dormí mucho rato. || Después leí un libro interesante sobre Rusia. || En el libro hay muchas fotos de Moscú y Petersburgo. || Por la tarde fui a casa de un amigo. || Juntos escuchamos música y hablamos. || Por la noche escribí una carta a mamá. || ¡Fue un buen día!",
    vocab: [
      { ru: "выходной", es: "día libre" },
      { ru: "долго", es: "mucho tiempo" },
      { ru: "интересный", es: "interesante" },
      { ru: "фотография", es: "fotografía" },
      { ru: "вместе", es: "juntos" },
      { ru: "вечером", es: "por la noche" },
    ],
  },
  // === Textos adicionales del libro «Дорога в Россию» ===
  {
    id: "t4",
    title: "Моя семья",
    level: "A1 · Principiante",
    textRu:
      "Это моя семья. || Вот мои родители. || Это мой папа. Его зовут Игорь Антонович. Он программист. || Справа моя мама. Её зовут Ольга Николаевна. Она врач. || Наш дедушка тоже врач. || Здесь, слева, мой брат. Его зовут Виктор. Он тоже студент. || А вот наша бабушка, Мария Викторовна. || Наша собака тоже здесь. Её зовут Ника. Ника — наш друг.",
    textEs:
      "Esta es mi familia. || Aquí están mis padres. || Este es mi papá. Se llama Igor Antonovich. Es programador. || A la derecha está mi mamá. Se llama Olga Nikolaevna. Es médica. || Nuestro abuelo también es médico. || Aquí, a la izquierda, está mi hermano. Se llama Viktor. También es estudiante. || Y aquí está nuestra abuela, Maria Viktorovna. || Nuestro perro también está aquí. Se llama Nika. Nika es nuestro amigo.",
    vocab: [
      { ru: "семья", es: "familia" },
      { ru: "родители", es: "padres" },
      { ru: "папа", es: "papá" },
      { ru: "мама", es: "mamá" },
      { ru: "дедушка", es: "abuelo" },
      { ru: "бабушка", es: "abuela" },
      { ru: "брат", es: "hermano" },
      { ru: "программист", es: "programador" },
      { ru: "врач", es: "médico" },
      { ru: "студент", es: "estudiante" },
    ],
  },
  {
    id: "t5",
    title: "Москва",
    level: "A2 · Elemental",
    textRu:
      "Меня зовут Иван. Я москвич. Мне очень нравится Москва. || Это большой и красивый город. Здесь Кремль и Красная площадь. || Москва — это столица. Здесь широкие улицы и проспекты, красивые старые и новые здания. || Москва — это мой город. Здесь мой дом и моя семья. || Моя улица — Старый Арбат. Мне очень нравится эта улица. || Здесь моя школа, мой первый учитель и моя первая любовь. Здесь моя родина.",
    textEs:
      "Me llamo Ivan. Soy moscovita. Me gusta mucho Moscú. || Es una ciudad grande y hermosa. Aquí están el Kremlin y la Plaza Roja. || Moscú es la capital. Aquí hay amplias calles y avenidas, hermosos edificios antiguos y nuevos. || Moscú es mi ciudad. Aquí están mi casa y mi familia. || Mi calle es el Viejo Arbat. Me gusta mucho esta calle. || Aquí están mi escuela, mi primer maestro y mi primer amor. Aquí está mi patria.",
    vocab: [
      { ru: "москвич", es: "moscovita" },
      { ru: "город", es: "ciudad" },
      { ru: "Кремль", es: "Kremlin" },
      { ru: "Красная площадь", es: "Plaza Roja" },
      { ru: "столица", es: "capital" },
      { ru: "улица", es: "calle" },
      { ru: "проспект", es: "avenida" },
      { ru: "здание", es: "edificio" },
      { ru: "родина", es: "patria" },
      { ru: "Арбат", es: "Arbat (calle famosa)" },
    ],
  },
  {
    id: "t6",
    title: "На Арбате",
    level: "A2 · Elemental",
    textRu:
      "Вот Арбат. Это очень старая красивая московская улица. || Там интересные выставки, музеи, театры, летние кафе, дорогие магазины и рестораны. || Каждый день здесь работают московские художники. || Вот их картины, русские сувениры, красивые матрёшки. || На Арбате гуляют и отдыхают москвичи и иностранные туристы. || Сегодня Джон тоже гуляет и отдыхает здесь.",
    textEs:
      "Aquí está el Arbat. Es una calle moscovita muy antigua y hermosa. || Allí hay exposiciones interesantes, museos, teatros, cafés de verano, tiendas caras y restaurantes. || Cada día trabajan aquí los pintores moscovitas. || Aquí están sus cuadros, recuerdos rusos, hermosas matrioshkas. || Por el Arbat pasean y descansan los moscovitas y los turistas extranjeros. || Hoy John también pasea y descansa aquí.",
    vocab: [
      { ru: "Арбат", es: "Arbat" },
      { ru: "улица", es: "calle" },
      { ru: "выставка", es: "exposición" },
      { ru: "музей", es: "museo" },
      { ru: "театр", es: "teatro" },
      { ru: "кафе", es: "café" },
      { ru: "магазин", es: "tienda" },
      { ru: "художник", es: "pintor / artista" },
      { ru: "картина", es: "cuadro" },
      { ru: "сувенир", es: "recuerdo" },
      { ru: "матрёшка", es: "matrioshka" },
      { ru: "турист", es: "turista" },
    ],
  },
];

// ============================================================
//  CONJUGACIONES PARA MINIJUEGO DE VERBOS
// ============================================================

export interface ConjugationQuiz {
  id: string;
  infinitive: string;
  translation: string;
  aspect: "НСВ" | "СВ";
  tense: "presente" | "pasado" | "futuro";
  forms: { pronounRu: string; pronounEs: string; form: string }[];
}

export const CONJUGATIONS: ConjugationQuiz[] = [
  {
    id: "c1",
    infinitive: "читать",
    translation: "leer",
    aspect: "НСВ",
    tense: "presente",
    forms: [
      { pronounRu: "я", pronounEs: "yo", form: "читаю" },
      { pronounRu: "ты", pronounEs: "tú", form: "читаешь" },
      { pronounRu: "он/она", pronounEs: "él/ella", form: "читает" },
      { pronounRu: "мы", pronounEs: "nosotros", form: "читаем" },
      { pronounRu: "они", pronounEs: "ellos", form: "читают" },
    ],
  },
  {
    id: "c2",
    infinitive: "писать",
    translation: "escribir",
    aspect: "НСВ",
    tense: "presente",
    forms: [
      { pronounRu: "я", pronounEs: "yo", form: "пишу" },
      { pronounRu: "ты", pronounEs: "tú", form: "пишешь" },
      { pronounRu: "он/она", pronounEs: "él/ella", form: "пишет" },
      { pronounRu: "мы", pronounEs: "nosotros", form: "пишем" },
      { pronounRu: "они", pronounEs: "ellos", form: "пишут" },
    ],
  },
  {
    id: "c3",
    infinitive: "говорить",
    translation: "hablar",
    aspect: "НСВ",
    tense: "presente",
    forms: [
      { pronounRu: "я", pronounEs: "yo", form: "говорю" },
      { pronounRu: "ты", pronounEs: "tú", form: "говоришь" },
      { pronounRu: "он/она", pronounEs: "él/ella", form: "говорит" },
      { pronounRu: "мы", pronounEs: "nosotros", form: "говорим" },
      { pronounRu: "они", pronounEs: "ellos", form: "говорят" },
    ],
  },
  {
    id: "c4",
    infinitive: "жить",
    translation: "vivir",
    aspect: "НСВ",
    tense: "presente",
    forms: [
      { pronounRu: "я", pronounEs: "yo", form: "живу" },
      { pronounRu: "ты", pronounEs: "tú", form: "живёшь" },
      { pronounRu: "он/она", pronounEs: "él/ella", form: "живёт" },
      { pronounRu: "мы", pronounEs: "nosotros", form: "живём" },
      { pronounRu: "они", pronounEs: "ellos", form: "живут" },
    ],
  },
  {
    id: "c5",
    infinitive: "работать",
    translation: "trabajar",
    aspect: "НСВ",
    tense: "presente",
    forms: [
      { pronounRu: "я", pronounEs: "yo", form: "работаю" },
      { pronounRu: "ты", pronounEs: "tú", form: "работаешь" },
      { pronounRu: "он/она", pronounEs: "él/ella", form: "работает" },
      { pronounRu: "мы", pronounEs: "nosotros", form: "работаем" },
      { pronounRu: "они", pronounEs: "ellos", form: "работают" },
    ],
  },
  {
    id: "c6",
    infinitive: "учить",
    translation: "estudiar",
    aspect: "НСВ",
    tense: "presente",
    forms: [
      { pronounRu: "я", pronounEs: "yo", form: "учу" },
      { pronounRu: "ты", pronounEs: "tú", form: "учишь" },
      { pronounRu: "он/она", pronounEs: "él/ella", form: "учит" },
      { pronounRu: "мы", pronounEs: "nosotros", form: "учим" },
      { pronounRu: "они", pronounEs: "ellos", form: "учат" },
    ],
  },
  {
    id: "c7",
    infinitive: "смотреть",
    translation: "mirar",
    aspect: "НСВ",
    tense: "presente",
    forms: [
      { pronounRu: "я", pronounEs: "yo", form: "смотрю" },
      { pronounRu: "ты", pronounEs: "tú", form: "смотришь" },
      { pronounRu: "он/она", pronounEs: "él/ella", form: "смотрит" },
      { pronounRu: "мы", pronounEs: "nosotros", form: "смотрим" },
      { pronounRu: "они", pronounEs: "ellos", form: "смотрят" },
    ],
  },
  {
    id: "c8",
    infinitive: "знать",
    translation: "saber",
    aspect: "НСВ",
    tense: "presente",
    forms: [
      { pronounRu: "я", pronounEs: "yo", form: "знаю" },
      { pronounRu: "ты", pronounEs: "tú", form: "знаешь" },
      { pronounRu: "он/она", pronounEs: "él/ella", form: "знает" },
      { pronounRu: "мы", pronounEs: "nosotros", form: "знаем" },
      { pronounRu: "они", pronounEs: "ellos", form: "знают" },
    ],
  },
  // === Conjugaciones adicionales del libro «Дорога в Россию» ===
  {
    id: "c9",
    infinitive: "делать",
    translation: "hacer",
    aspect: "НСВ",
    tense: "presente",
    forms: [
      { pronounRu: "я", pronounEs: "yo", form: "делаю" },
      { pronounRu: "ты", pronounEs: "tú", form: "делаешь" },
      { pronounRu: "он/она", pronounEs: "él/ella", form: "делает" },
      { pronounRu: "мы", pronounEs: "nosotros", form: "делаем" },
      { pronounRu: "они", pronounEs: "ellos", form: "делают" },
    ],
  },
  {
    id: "c10",
    infinitive: "работать",
    translation: "trabajar",
    aspect: "НСВ",
    tense: "presente",
    forms: [
      { pronounRu: "я", pronounEs: "yo", form: "работаю" },
      { pronounRu: "ты", pronounEs: "tú", form: "работаешь" },
      { pronounRu: "он/она", pronounEs: "él/ella", form: "работает" },
      { pronounRu: "мы", pronounEs: "nosotros", form: "работаем" },
      { pronounRu: "они", pronounEs: "ellos", form: "работают" },
    ],
  },
  {
    id: "c11",
    infinitive: "гулять",
    translation: "pasear",
    aspect: "НСВ",
    tense: "presente",
    forms: [
      { pronounRu: "я", pronounEs: "yo", form: "гуляю" },
      { pronounRu: "ты", pronounEs: "tú", form: "гуляешь" },
      { pronounRu: "он/она", pronounEs: "él/ella", form: "гуляет" },
      { pronounRu: "мы", pronounEs: "nosotros", form: "гуляем" },
      { pronounRu: "они", pronounEs: "ellos", form: "гуляют" },
    ],
  },
  {
    id: "c12",
    infinitive: "играть",
    translation: "jugar",
    aspect: "НСВ",
    tense: "presente",
    forms: [
      { pronounRu: "я", pronounEs: "yo", form: "играю" },
      { pronounRu: "ты", pronounEs: "tú", form: "играешь" },
      { pronounRu: "он/она", pronounEs: "él/ella", form: "играет" },
      { pronounRu: "мы", pronounEs: "nosotros", form: "играем" },
      { pronounRu: "они", pronounEs: "ellos", form: "играют" },
    ],
  },
  {
    id: "c13",
    infinitive: "думать",
    translation: "pensar",
    aspect: "НСВ",
    tense: "presente",
    forms: [
      { pronounRu: "я", pronounEs: "yo", form: "думаю" },
      { pronounRu: "ты", pronounEs: "tú", form: "думаешь" },
      { pronounRu: "он/она", pronounEs: "él/ella", form: "думает" },
      { pronounRu: "мы", pronounEs: "nosotros", form: "думаем" },
      { pronounRu: "они", pronounEs: "ellos", form: "думают" },
    ],
  },
  {
    id: "c14",
    infinitive: "понимать",
    translation: "entender",
    aspect: "НСВ",
    tense: "presente",
    forms: [
      { pronounRu: "я", pronounEs: "yo", form: "понимаю" },
      { pronounRu: "ты", pronounEs: "tú", form: "понимаешь" },
      { pronounRu: "он/она", pronounEs: "él/ella", form: "понимает" },
      { pronounRu: "мы", pronounEs: "nosotros", form: "понимаем" },
      { pronounRu: "они", pronounEs: "ellos", form: "понимают" },
    ],
  },
  {
    id: "c15",
    infinitive: "жить",
    translation: "vivir",
    aspect: "НСВ",
    tense: "presente",
    forms: [
      { pronounRu: "я", pronounEs: "yo", form: "живу" },
      { pronounRu: "ты", pronounEs: "tú", form: "живёшь" },
      { pronounRu: "он/она", pronounEs: "él/ella", form: "живёт" },
      { pronounRu: "мы", pronounEs: "nosotros", form: "живём" },
      { pronounRu: "они", pronounEs: "ellos", form: "живут" },
    ],
  },
  {
    id: "c16",
    infinitive: "учиться",
    translation: "estudiar (ser estudiante)",
    aspect: "НСВ",
    tense: "presente",
    forms: [
      { pronounRu: "я", pronounEs: "yo", form: "учусь" },
      { pronounRu: "ты", pronounEs: "tú", form: "учишься" },
      { pronounRu: "он/она", pronounEs: "él/ella", form: "учится" },
      { pronounRu: "мы", pronounEs: "nosotros", form: "учимся" },
      { pronounRu: "они", pronounEs: "ellos", form: "учатся" },
    ],
  },
  {
    id: "c17",
    infinitive: "любить",
    translation: "amar / querer / gustar",
    aspect: "НСВ",
    tense: "presente",
    forms: [
      { pronounRu: "я", pronounEs: "yo", form: "люблю" },
      { pronounRu: "ты", pronounEs: "tú", form: "любишь" },
      { pronounRu: "он/она", pronounEs: "él/ella", form: "любит" },
      { pronounRu: "мы", pronounEs: "nosotros", form: "любим" },
      { pronounRu: "они", pronounEs: "ellos", form: "любят" },
    ],
  },
  {
    id: "c18",
    infinitive: "готовить",
    translation: "preparar / cocinar",
    aspect: "НСВ",
    tense: "presente",
    forms: [
      { pronounRu: "я", pronounEs: "yo", form: "готовлю" },
      { pronounRu: "ты", pronounEs: "tú", form: "готовишь" },
      { pronounRu: "он/она", pronounEs: "él/ella", form: "готовит" },
      { pronounRu: "мы", pronounEs: "nosotros", form: "готовим" },
      { pronounRu: "они", pronounEs: "ellos", form: "готовят" },
    ],
  },
  {
    id: "c19",
    infinitive: "помогать",
    translation: "ayudar",
    aspect: "НСВ",
    tense: "presente",
    forms: [
      { pronounRu: "я", pronounEs: "yo", form: "помогаю" },
      { pronounRu: "ты", pronounEs: "tú", form: "помогаешь" },
      { pronounRu: "он/она", pronounEs: "él/ella", form: "помогает" },
      { pronounRu: "мы", pronounEs: "nosotros", form: "помогаем" },
      { pronounRu: "они", pronounEs: "ellos", form: "помогают" },
    ],
  },
  {
    id: "c20",
    infinitive: "танцевать",
    translation: "bailar",
    aspect: "НСВ",
    tense: "presente",
    forms: [
      { pronounRu: "я", pronounEs: "yo", form: "танцую" },
      { pronounRu: "ты", pronounEs: "tú", form: "танцуешь" },
      { pronounRu: "он/она", pronounEs: "él/ella", form: "танцует" },
      { pronounRu: "мы", pronounEs: "nosotros", form: "танцуем" },
      { pronounRu: "они", pronounEs: "ellos", form: "танцуют" },
    ],
  },
];

// ============================================================
//  ASPECTOS VERBALES TEORÍA
// ============================================================

export const ASPECT_THEORY = {
  title: "Виды глагола · Aspectos verbales",
  titleEs: "Aspectos del verbo ruso",
  intro:
    "En ruso, casi cada verbo tiene dos formas o «aspectos»: el imperfectivo (НСВ) y el perfectivo (СВ). No existe un equivalente directo en español; se entiende por el matiz de la acción.",
  cards: [
    {
      label: "НСВ",
      full: "несовершенный вид",
      labelEs: "Imperfectivo",
      color: "amber",
      idea: "Acción en proceso, repetida o sin resultado concreto.",
      when: [
        "¿Qué está haciendo / qué hacía? (proceso)",
        "Acción habitual, repetida",
        "Acción sin énfasis en el resultado",
      ],
      example: "Я читал книгу весь вечер. (estuve leyendo toda la tarde)",
    },
    {
      label: "СВ",
      full: "совершенный вид",
      labelEs: "Perfectivo",
      color: "rose",
      idea: "Acción completada, con resultado, realizada una vez.",
      when: [
        "¿Qué hizo? (acción acabada)",
        "Acción puntual, una sola vez",
        "Énfasis en el resultado obtenido",
      ],
      example: "Я прочитал книгу за вечер. (terminé el libro en una tarde)",
    },
  ],
  formation: [
    { rule: "Prefijos (más comunes)", pattern: "НСВ → на-/вы-/про-/по-/с- → СВ", example: "писать → написать, читать → прочитать" },
    { rule: "Sufijos -ну- / -и-", pattern: "НСВ → СВ con cambio de sufijo", example: "прыгать → прыгнуть, решать → решить" },
    { rule: "Cambios vocálicos internos", pattern: "Alternancia о/а, и/е en la raíz", example: "собирать → собрать, отвечать → ответить" },
    { rule: "Verbos de raíces distintas", pattern: "Supletivos: diferentes raíces", example: "говорить → сказать, брать → взять" },
  ],
};

// ============================================================
//  FLASHCARDS INTELIGENTES (con metadatos SRS)
// ============================================================

export interface Flashcard {
  id: string;
  front: string;            // Ruso (forma a aprender)
  back: string;             // Traducción al español
  hint?: string;            // pista (caso / contexto)
  type: "case-form" | "vocab" | "verb" | "sentence";
  caseId?: CaseId;
  example?: string;         // ejemplo en contexto
}

// Generamos flashcards a partir del vocabulario (todas las formas declinadas)
export const FLASHCARDS: Flashcard[] = (() => {
  const cards: Flashcard[] = [];
  for (const w of VOCAB) {
    for (const c of CASES) {
      if (c.id === "nominative") {
        cards.push({
          id: `fc-${w.id}-nom`,
          front: w.nominative,
          back: w.translation,
          hint: `Nominativo · ${w.gender === "m" ? "Masculino" : w.gender === "f" ? "Femenino" : w.gender === "n" ? "Neutro" : "Plural"}`,
          type: "vocab",
          caseId: "nominative",
          example: `Это ${w.nominative}.`,
        });
      } else {
        cards.push({
          id: `fc-${w.id}-${c.id}`,
          front: w.cases[c.id],
          back: `${w.translation} (${c.shortEs})`,
          hint: `${c.nameEs} · forma de «${w.nominative}»`,
          type: "case-form",
          caseId: c.id,
          example: c.exampleSentences[0]?.ru,
        });
      }
    }
  }
  // Añadimos verbos НСВ/СВ
  for (const v of ASPECT_PAIRS) {
    cards.push({
      id: `fc-v-${v.nsv}`,
      front: `${v.nsv} / ${v.sv}`,
      back: v.translation,
      hint: "НСВ / СВ · par aspectual",
      type: "verb",
      example: v.exampleNsv.ru,
    });
  }
  // Añadimos frases ejemplo
  for (const s of SENTENCES) {
    cards.push({
      id: `fc-s-${s.id}`,
      front: s.ru,
      back: s.es,
      hint: s.question,
      type: "sentence",
      caseId: s.caseUsed,
    });
  }
  return cards;
})();
