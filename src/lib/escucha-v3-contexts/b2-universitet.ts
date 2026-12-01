// B2 · Московский университет: Ломоносов, факультеты, библиотека и студенты,
// ampliado desde la lectura de Дорога в Россию 3 como visita guiada.

import { buildV3Context } from "../escucha-v3-builder";

export const B2_UNIVERSITET = buildV3Context({
  id: "b2-universitet",
  level: "B2",
  labelRu: "Московский университет",
  title: ["La Universidad de Moscú", "Moscow University"],
  description: [
    "Anna, Dmitry y María recorren el antiguo edificio de la Universidad de Moscú y descubren cómo Lomonósov, las facultades y la biblioteca cambiaron la cultura rusa.",
    "Anna, Dmitry and Maria tour the old building of Moscow University and discover how Lomonosov, the faculties and the library changed Russian culture."
  ],
  requires: ["b2-chekhov"],
  sourceLabel: "Дорога в Россию 3",
  sourceReference: "Unidad 4 · Московский университет, adaptada como relato original",
  story: [
    ["s01", "narrator", "Анна, Дмитрий и Мария стоят у старого здания университета на Моховой улице."],
    ["s02", "dmitry", "Я всегда думал, что здесь учатся только медики."],
    ["s03", "anna", "В уроке написано, что университет открылся в 1755 году."],
    ["s04", "narrator", "Над входом висит герб, а рядом табличка с датой."],
    ["s05", "maria", "Ломоносов мечтал о школе, где наука говорила бы по-русски."],
    ["s06", "anna", "Он подготовил проект, а императрица подписала указ."],
    ["s07", "dmitry", "Значит, это не просто здание, а начало русской науки."],
    ["s08", "narrator", "Они входят в вестибюль и поднимаются по лестнице."],

    ["s09", "narrator", "В первые годы было три факультета: философский, юридический и медицинский."],
    ["s10", "maria", "Философский факультет тогда объединял и естественные науки."],
    ["s11", "anna", "Студентов было немного, и они приходили из разных сословий."],
    ["s12", "dmitry", "Мне интересно, на каком языке они слушали лекции."],
    ["s13", "narrator", "Ломоносов настаивал, чтобы преподавание велось на русском языке."],
    ["s14", "anna", "Раньше лекции читали по-латыни, и это было привычной нормой."],
    ["s15", "narrator", "Университетская гимназия готовила юношей к студенческой жизни."],
    ["s16", "dmitry", "Сегодня здесь учатся тысячи людей, а тогда считали десятки."],

    ["s17", "narrator", "Главная библиотека находится в старом корпусе, рядом с аудиториями."],
    ["s18", "anna", "Здесь хранятся старые книги и рукописи, которые нельзя трогать руками."],
    ["s19", "dmitry", "Я вижу каталог, но не понимаю старое написание слов."],
    ["s20", "maria", "Раньше книги собирали целыми библиотеками, а не по одной."],
    ["s21", "narrator", "Ломоносов сам следил за пополнением фонда и за переводами."],
    ["s22", "anna", "Он хотел, чтобы книга была доступна не только придворным."],
    ["s23", "narrator", "В читальном зале тихо, и Дмитрий осторожно перелистывает страницу."],
    ["s24", "dmitry", "Кажется, я наконец понял, почему библиотека здесь главная."],

    ["s25", "narrator", "Студенты жили скромно, часто снимали комнату в городе."],
    ["s26", "maria", "Бедным студентам помогали стипендии, но их было немного."],
    ["s27", "dmitry", "Анна, давай сравним: сейчас общежитие и столовая есть почти в каждом вузе."],
    ["s28", "anna", "В прошлом студенты сами собирались в кружки и спорили о науке."],
    ["s29", "narrator", "Университет давал не только диплом, но и привычку думать самостоятельно."],
    ["s30", "maria", "Многие выпускники потом преподавали в гимназиях и в других городах."],
    ["s31", "dmitry", "Я понял, что университет менял не только судьбы, но и язык образования."],
    ["s32", "narrator", "Анна записывает дату 1755 года в свой блокнот."],

    ["s33", "narrator", "Анна читает о детстве Ломоносова на севере России."],
    ["s34", "maria", "Его отец был рыбаком, и мальчик рано узнал стоимость труда."],
    ["s35", "dmitry", "Он пешком пришёл в Москву, хотя ему было около пятнадцати лет."],
    ["s36", "anna", "Потом была учёба в Киеве и работа в Академии наук."],
    ["s37", "narrator", "Он писал стихи, занимался химией и объяснял природу без схоластики."],
    ["s38", "dmitry", "Неужели один человек успевал столько?"],
    ["s39", "narrator", "Его последователи продолжали дело, которое началось в 1755 году."],
    ["s40", "anna", "Теперь я понимаю, почему его имя связано с университетом."],

    ["s41", "narrator", "Сегодня главный корпус стоит на Ленинских горах, а старые здания остались в центре."],
    ["s42", "dmitry", "Там учатся студенты из разных стран, и среди них есть мои знакомые."],
    ["s43", "maria", "Анна, ты бы хотела учиться здесь?"],
    ["s44", "anna", "Да, мне нравится, что здесь можно спорить и искать свой ответ."],
    ["s45", "narrator", "У входа они ещё раз смотрят на табличку с годом основания."],
    ["s46", "dmitry", "Более двухсот семидесяти лет — это не просто возраст, а привычка задавать вопросы."],
    ["s47", "narrator", "Мария фотографирует лестницу, а Анна поправляет шарф."],
    ["s48", "narrator", "Университет остаётся местом, где прошлое спорит с будущим."]
  ],
  parts: [
    ["Parte 1 · La fundación", "Part 1 · The foundation"],
    ["Parte 2 · Las facultades", "Part 2 · The faculties"],
    ["Parte 3 · La biblioteca", "Part 3 · The library"],
    ["Parte 4 · La vida estudiantil", "Part 4 · Student life"],
    ["Parte 5 · Lomonósov", "Part 5 · Lomonosov"],
    ["Parte 6 · Hoy y ayer", "Part 6 · Today and yesterday"]
  ],
  partExercises: [
    {
      answer: "b",
      newWords: 4,
      options: [
        ["a", "Друзья уже закончили экскурсию и выходят из здания.", "Todavía están en la entrada y suben la escalera.", "They are still at the entrance and going up the stairs."],
        ["b", "Друзья пришли к старому зданию на Моховой улице и узнали, что университет открылся в 1755 году после того, как Ломоносов подготовил проект, а императрица подписала указ.", "", ""],
        ["c", "Дмитрий уже много лет изучает медицину в этом здании.", "Solo dice que creía que allí estudiaban médicos.", "He only says he thought medics studied there."],
        ["d", "Мария никогда не слышала о Ломоносове.", "Es ella quien recuerda su sueño de una ciencia en ruso.", "She is the one who recalls his dream of a science in Russian."],
        ["e", "Анна написала проект сама.", "El proyecto fue de Lomonosov.", "The draft was Lomonosov's."]
      ]
    },
    {
      answer: "a",
      newWords: 5,
      options: [
        ["a", "В первые годы в университете было три факультета, причём философский объединял естественные науки, а Ломоносов добивался, чтобы лекции шли на русском языке, и для подготовки студентов действовала гимназия.", "", ""],
        ["b", "Сначала было десять разных факультетов.", "Solo había tres facultades.", "There were only three faculties."],
        ["c", "Естественные науки были отдельным факультетом.", "Estaban dentro de la facultad filosófica.", "They were part of the philosophy faculty."],
        ["d", "Все лекции всегда читались только по-латыни.", "Ломоносов настаивал на русском языке.", "Lomonosov insisted on Russian."],
        ["e", "Гимназия была только для профессоров.", "Preparaba a los jóvenes para la universidad.", "It prepared young men for university."]
      ]
    },
    {
      answer: "c",
      newWords: 4,
      options: [
        ["a", "Библиотека стоит в новом корпусе на Ленинских горах.", "La biblioteca antigua está en el edificio viejo.", "The old library is in the old building."],
        ["b", "Там можно трогать рукописи руками.", "Anna dice que no se pueden tocar.", "Anna says they must not be touched."],
        ["c", "В старом корпусе друзья нашли библиотеку, где берегут рукописи и старые книги, и узнали, что Ломоносов сам следил за фондом, мечтая сделать знания доступными не только придворным.", "", ""],
        ["d", "Дмитрию было легко прочитать старый каталог.", "Dice que no entiende la escritura antigua.", "He says he cannot understand the old spelling."],
        ["e", "Книги покупали только по одной.", "Antes las reunían en bibliotecas completas.", "They used to collect whole libraries."]
      ]
    },
    {
      answer: "e",
      newWords: 5,
      options: [
        ["a", "Студенты жили в роскошных общежитиях.", "Alquilaban habitaciones en la ciudad.", "They rented rooms in town."],
        ["b", "Стипендии получали все без исключения.", "Eran pocas y ayudaban a los más pobres.", "They were few and helped the poorest."],
        ["c", "Студенты никогда не спорили о науке.", "Se reunían en círculos y discutían.", "They met in circles and discussed."],
        ["d", "Университет давал только диплом.", "También enseñaba a pensar de forma independiente.", "It also taught independent thinking."],
        ["e", "Студенты жили скромно, снимали комнаты, получали редкие стипендии, собирались в кружки и спорили о науке, а университет давал им не только диплом, но и привычку думать самостоятельно.", "", ""]
      ]
    },
    {
      answer: "b",
      newWords: 5,
      options: [
        ["a", "Ломоносов родился в Москве в богатой семье.", "Creció en el norte, hijo de un pescador.", "He grew up in the north, a fisherman's son."],
        ["b", "Ломоносов был сыном рыбака, пешком пришёл в Москву ещё подростком, потом учился в Киеве и работал в Академии, соединяя стихи, химию и объяснение природы без схоластики.", "", ""],
        ["c", "Он никогда не учился за пределами Москвы.", "Estudió en Kiev.", "He studied in Kiev."],
        ["d", "Он писал только стихи и больше ничего.", "También se dedicaba a la química.", "He also worked on chemistry."],
        ["e", "Его последователи забыли о нём.", "Continuaron su obra iniciada en 1755.", "They carried on his work begun in 1755."]
      ]
    },
    {
      answer: "d",
      newWords: 4,
      options: [
        ["a", "Главный корпус стоит в центре на Моховой улице.", "Los edificios viejos están allí; el principal está en Leninskie Gory.", "The old buildings are there; the main one is on Leninskie Gory."],
        ["b", "Там только московские студенты.", "Hay estudiantes de distintos países.", "There are students from different countries."],
        ["c", "Анна не захотела учиться здесь.", "Respondió que le gustaría mucho.", "She said she would very much like to."],
        ["d", "Главный корпус теперь стоит на Ленинских горах, хотя старые здания остались в центре, и там учатся студенты из разных стран, поэтому прошлое в этом месте постоянно спорит с будущим.", "", ""],
        ["e", "Все здания стоят на Ленинских горах.", "Los edificios antiguos siguen en el centro.", "The old buildings remain in the city centre."]
      ]
    }
  ],
  finals: [
    {
      ru: "Когда открылся Московский университет?",
      es: "¿Cuándo se inauguró la Universidad de Moscú?",
      en: "When was Moscow University opened?",
      evidence: ["s03", "s06"],
      answer: "a",
      trap: "tiempo",
      newWords: 3,
      options: [
        ["a", "Университет открылся в 1755 году, после того как Ломоносов подготовил проект, а императрица подписала указ, и с тех пор дата повторяется на табличках у старого здания.", "", ""],
        ["b", "В 1855 году.", "La fecha correcta es 1755.", "The correct date is 1755."],
        ["c", "В 1901 году, в год свадьбы Чехова.", "1755 es mucho antes que 1901.", "1755 is long before 1901."],
        ["d", "В год, когда существуют таблички.", "La tabla indica 1755, no un año reciente.", "The plaque shows 1755, not a recent year."],
        ["e", "Год основания неизвестен.", "La placa indica claramente 1755.", "The plaque clearly shows 1755."]
      ]
    },
    {
      ru: "Кто мечтал, чтобы наука говорила по-русски?",
      es: "¿Quién soñaba con que la ciencia hablara en ruso?",
      en: "Who dreamed of science speaking Russian?",
      evidence: ["s05"],
      answer: "c",
      trap: "persona",
      newWords: 4,
      options: [
        ["a", "Императрица.", "Ella firmó el decreto; el sueño era de Lomonosov.", "She signed the decree; the dream was Lomonosov's."],
        ["b", "Анна.", "Anna solo lee el libro de texto.", "Anna only reads the textbook."],
        ["c", "Об этом мечтал Ломоносов, который подготовил проект университета и хотел, чтобы студенты слушали объяснения на родном языке, а не только на латыни, и чтобы наука стала ближе к жизни.", "", ""],
        ["d", "Дмитрий.", "Dmitry pregunta, no propone.", "Dmitry asks questions, he does not propose."],
        ["e", "Мария.", "Maria coincide, pero no es la autora de la idea.", "Maria agrees but is not the author of the idea."]
      ]
    },
    {
      ru: "Сколько факультетов было в первые годы?",
      es: "¿Cuántas facultades había al principio?",
      en: "How many faculties were there at first?",
      evidence: ["s09", "s10"],
      answer: "e",
      trap: "numero",
      newWords: 4,
      options: [
        ["a", "Один.", "Eran tres facultades.", "There were three faculties."],
        ["b", "Два.", "Fueron tres, no dos.", "There were three, not two."],
        ["c", "Пять.", "El texto dice tres.", "The text says three."],
        ["d", "Десять.", "El número correcto es tres.", "The correct number is three."],
        ["e", "Сначала работали три факультета: философский, юридический и медицинский, при этом естественные науки тогда входили в философский факультет, а не в отдельное подразделение, что важно помнить, сравнивая университет с сегодняшней структурой.", "", ""]
      ]
    },
    {
      ru: "На каком языке раньше читали лекции?",
      es: "¿En qué lengua se daban antes las clases?",
      en: "In which language were lectures formerly given?",
      evidence: ["s13", "s14"],
      answer: "b",
      trap: "palabra",
      newWords: 4,
      options: [
        ["a", "На французском.", "El texto menciona el latín y el ruso.", "The text mentions Latin and Russian."],
        ["b", "Раньше лекции читали по-латыни, но Ломоносов настаивал на русском языке, потому что хотел, чтобы слушатели понимали объяснения сразу, а не переводили их между делом.", "", ""],
        ["c", "На немецком.", "No se menciona el alemán.", "German is not mentioned."],
        ["d", "На древнерусском.", "Se habla de latín, no de antiguo eslavo.", "It speaks of Latin, not Old Slavonic."],
        ["e", "Каждый профессор выбирал свой язык.", "Ломоносов добивался русского языка.", "Lomonosov pushed for Russian."]
      ]
    },
    {
      ru: "Кого готовила университетская гимназия?",
      es: "¿A quién preparaba el gimnasio universitario?",
      en: "Whom did the university gymnasium prepare?",
      evidence: ["s15"],
      answer: "d",
      trap: "caso",
      newWords: 4,
      options: [
        ["a", "Иностранные профессора.", "Preparaba a los jóvenes antes de la universidad.", "It prepared young men before university."],
        ["b", "Врачей для деревень.", "El texto no habla de médicos rurales.", "Rural doctors are not mentioned."],
        ["c", "Придворных чиновников.", "Los funcionarios de la corte aparecen en la biblioteca.", "Court officials appear in the library part."],
        ["d", "Гимназия готовила юношей к жизни в университете, то есть она была ступенью перед лекциями и экзаменами, а не местом, где уже получали диплом врача или юриста.", "", ""],
        ["e", "Студентов из других стран.", "Los estudiantes extranjeros aparecen al final.", "Foreign students appear at the end."]
      ]
    },
    {
      ru: "Что хранилось в библиотеке старого корпуса?",
      es: "¿Qué se guardaba en la biblioteca del edificio antiguo?",
      en: "What was kept in the library of the old building?",
      evidence: ["s18", "s21"],
      answer: "c",
      trap: "lugar",
      newWords: 4,
      options: [
        ["a", "Только газеты.", "Se guardaban libros y manuscritos.", "Books and manuscripts were kept there."],
        ["b", "Карты Ленинских гор.", "Ese lugar aparece al final del relato.", "That place appears at the end."],
        ["c", "В библиотеке старого корпуса берегли старые книги и рукописи, и Ломоносов лично следил, чтобы фонд пополнялся, потому что видел в книге главный инструмент обучения.", "", ""],
        ["d", "Одежду студентов.", "Nada se dice de ropa.", "No clothing is mentioned."],
        ["e", "Только переводы с латыни.", "Los fondos eran mucho más amplios.", "The holdings were much broader."]
      ]
    },
    {
      ru: "Почему Дмитрию было трудно читать каталог?",
      es: "¿Por qué le costaba a Dmitry leer el catálogo?",
      en: "Why did Dmitry find the catalogue hard to read?",
      evidence: ["s19", "s23"],
      answer: "a",
      trap: "negacion",
      newWords: 4,
      options: [
        ["a", "Дмитрию мешало старое написание слов в каталоге, поэтому он не сразу понял записи, хотя рядом были Анна и Мария, которые помогали ему разобраться с незнакомыми формами.", "", ""],
        ["b", "Он не умел читать.", "Sabe leer; le cuesta la escritura antigua.", "He can read; the old spelling is the problem."],
        ["c", "В каталоге не было книг.", "El catálogo describía los fondos.", "The catalogue described the holdings."],
        ["d", "Он читал слишком быстро.", "El problema era la forma de las palabras.", "The problem was the spelling."],
        ["e", "Ему запретили трогать бумагу.", "Solo se prohibía tocar los manuscritos.", "Only touching the manuscripts was forbidden."]
      ]
    },
    {
      ru: "Где жили студенты в первые годы?",
      es: "¿Dónde vivían los estudiantes en los primeros años?",
      en: "Where did students live in the early years?",
      evidence: ["s25", "s26"],
      answer: "b",
      trap: "lugar",
      newWords: 4,
      options: [
        ["a", "В общежитии университета.", "Los estudiantes alquilaban habitaciones en la ciudad.", "Students rented rooms in town."],
        ["b", "Студенты снимали комнаты в чужом городе, жили очень скромно и рассчитывали на редкие стипендии, поэтому учёба требовала от них и знаний, и терпения каждый день.", "", ""],
        ["c", "В доме Ломоносова.", "No se dice eso.", "That is not said."],
        ["d", "В гимназии.", "La gimnasia preparaba a los jóvenes antes.", "The gymnasium prepared young men beforehand."],
        ["e", "В аудиториях.", "Las aulas eran para las clases.", "Classrooms were for lessons."]
      ]
    },
    {
      ru: "Кем был отец Ломоносова?",
      es: "¿Qué era el padre de Lomonósov?",
      en: "What was Lomonosov's father?",
      evidence: ["s33", "s34", "s35"],
      answer: "d",
      trap: "persona",
      newWords: 4,
      options: [
        ["a", "Университетским профессором.", "Era pescador.", "He was a fisherman."],
        ["b", "Врачом.", "El médico será más adelante el propio Lomonosov.", "Lomonosov himself would become the doctor."],
        ["c", "Купцом из Москвы.", "La familia vivía en el norte.", "The family lived in the north."],
        ["d", "Его отец был рыбаком на севере России, и мальчик с детства знал цену труда, а позднее пешком отправился в Москву, чтобы получить образование и изменить свою судьбу.", "", ""],
        ["e", "Садовником Академии.", "No aparece en el relato.", "He does not appear in the story."]
      ]
    },
    {
      ru: "Что соединял Ломоносов в своей работе?",
      es: "¿Qué combinaba Lomonósov en su trabajo?",
      en: "What did Lomonosov combine in his work?",
      evidence: ["s37"],
      answer: "e",
      trap: "palabra",
      newWords: 4,
      options: [
        ["a", "Только стихи.", "También hacía química.", "He also did chemistry."],
        ["b", "Только химию.", "También escribía poemas.", "He also wrote poems."],
        ["c", "Музыку и театр.", "No se mencionan.", "They are not mentioned."],
        ["d", "Закон и медицину.", "Esas son otras facultades.", "Those are other faculties."],
        ["e", "Он соединял стихи и точные науки, писал о природе и объяснял её без схоластики, так что университетская наука становилась понятнее тем, кто приходил учиться из простых семей.", "", ""]
      ]
    },
    {
      ru: "Где стоит главный корпус сейчас?",
      es: "¿Dónde está el edificio principal hoy?",
      en: "Where is the main building today?",
      evidence: ["s41", "s42"],
      answer: "c",
      trap: "direccion",
      newWords: 4,
      options: [
        ["a", "На Моховой улице.", "Allí quedan los edificios antiguos.", "The old buildings remain there."],
        ["b", "В Таганроге.", "Taganrog pertenece a otra historia.", "Taganrog belongs to another story."],
        ["c", "Главный корпус стоит на Ленинских горах, а старые здания остались в центре, и студенты из разных стран сегодня учатся там, где история университета продолжается.", "", ""],
        ["d", "В здании библиотеки.", "La biblioteca está en el corpus antiguo.", "The library is in the old building."],
        ["e", "За городом, в лесу.", "No se menciona un bosque.", "No forest is mentioned."]
      ]
    },
    {
      ru: "Хотела бы Анна учиться в этом университете?",
      es: "¿Le gustaría a Anna estudiar en esta universidad?",
      en: "Would Anna like to study at this university?",
      evidence: ["s43", "s44"],
      answer: "e",
      trap: "negacion",
      newWords: 4,
      options: [
        ["a", "Нет, она отказалась сразу.", "Respondió que sí le gustaba.", "She answered that she did like it."],
        ["b", "Она хочет учиться только в Ялте.", "No se menciona Yalta aquí.", "Yalta is not mentioned here."],
        ["c", "Ей не нравится спорить.", "Дмитрий и Анна ценят споры.", "They value discussion."],
        ["d", "Она уже закончила университет.", "Solo lo visita con los amigos.", "She is only visiting with friends."],
        ["e", "Анна ответила, что ей очень нравится возможность спорить и искать собственный ответ, поэтому она легко представила себя студенткой места, где прошлое помогает будущему каждый день.", "", ""]
      ]
    }
  ]
});
