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
