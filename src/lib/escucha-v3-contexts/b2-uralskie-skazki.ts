// B2 · Уральские сказки: Бажов, «Малахитовая шкатулка» и «Каменный цветок»,
// ampliado desde la lectura de Дорога в Россию 3 como relato de visita y lectura.

import { buildV3Context } from "../escucha-v3-builder";

export const B2_URALSKIE_SKAZKI = buildV3Context({
  id: "b2-uralskie-skazki",
  level: "B2",
  labelRu: "Уральские сказки",
  title: ["Los cuentos de los Urales", "Tales of the Urals"],
  description: [
    "Anna, Dmitry y María leen a Bazhov, visitan un museo de minerales y descubren que «La caja de malaquita» guarda la memoria del trabajo en los Urales.",
    "Anna, Dmitry and Maria read Bazhov, visit a mineral museum and discover that 'The Malachite Box' holds the memory of labour in the Urals."
  ],
  requires: ["b2-universitet"],
  sourceLabel: "Дорога в Россию 3",
  sourceReference: "Unidad 7 · Малахитовая шкатулка, adaptada como relato original",
  story: [
    ["s01", "narrator", "Анна приносит в библиотеку книгу «Малахитовая шкатулка» и ставит её на стол."],
    ["s02", "dmitry", "Я думал, это просто сказки для детей."],
    ["s03", "anna", "Павел Бажов собирал рассказы у горняков на Урале."],
    ["s04", "narrator", "Мария выросла рядом с этими горами и узнаёт знакомые названия."],
    ["s05", "maria", "У нас в семье говорили, что в камне живёт память людей."],
    ["s06", "dmitry", "Тогда это не выдумка, а язык, которым люди объясняли тяжёлый труд."],
    ["s07", "narrator", "Анна открывает первую страницу и читает название вслух."],
    ["s08", "narrator", "Дмитрий садится ближе, чтобы рассмотреть старые иллюстрации."],

    ["s09", "narrator", "Первая история рассказывает о камне, в котором спрятан цветок."],
    ["s10", "anna", "Мастер Данила искал красоту, которой нет в обычном камне."],
    ["s11", "dmitry", "Он хотел создать вещь, а не просто повторить старый узор."],
    ["s12", "maria", "Хозяйка Медной горы проверяла, готов ли мастер идти до конца."],
    ["s13", "narrator", "Данила уходил в гору и возвращался с новым пониманием камня."],
    ["s14", "anna", "Красота оказалась опасной: она отнимала у человека и силы, и память."],
    ["s15", "narrator", "Каменный цветок не должен был приносить людям счастье сразу."],
    ["s16", "dmitry", "Мне кажется, это истории о цене мастерства, а не только о волшебстве."],

    ["s17", "narrator", "В другой сказке мачеха посылает девушку в шахту собирать камни."],
    ["s18", "anna", "Девушка находит зелёный малахит и отдаёт находку семье."],
    ["s19", "dmitry", "А почему в шкатулке появляются драгоценности?"],
    ["s20", "maria", "Хозяйка горы наградила её за труд и доброе сердце, а не за жадность."],
    ["s21", "narrator", "Мачеха думала только о выгоде, но настоящий подарок достался не ей."],
    ["s22", "anna", "Здесь сказка спорит с обычной жизнью бедной семьи."],
    ["s23", "narrator", "Дмитрий отмечает карандашом строку о зелёном камне."],
    ["s24", "dmitry", "Теперь я понимаю, почему название книги стало таким известным."],

    ["s25", "narrator", "Мария рассказывает сказку о колодце, где живёт синяя лягушка."],
    ["s26", "dmitry", "Кто осмелится спуститься туда за богатством?"],
    ["s27", "maria", "Туда ходили не ради жадности, а чтобы проверить себя."],
    ["s28", "narrator", "Анна сравнивает эту историю с историей о серебряном копытце."],
    ["s29", "anna", "Там девочка ждала чуда, но сначала проявила терпение и ласку."],
    ["s30", "dmitry", "Волшебный олень появляется только там, где умеют верить."],
    ["s31", "narrator", "Бажов записывал такие истории со слов старых рабочих."],
    ["s32", "narrator", "Получается, что сказка хранит воспоминания целого края."],

    ["s33", "narrator", "На следующий день они идут в краеведческий музей, где есть уральские минералы."],
    ["s34", "maria", "Вот кусок малахита, посмотрите, какой узор идёт внутри камня."],
    ["s35", "dmitry", "Я никогда не думал, что минерал может выглядеть как рисунок."],
    ["s36", "narrator", "Экскурсовод объясняет, что руду добывали глубоко под землёй."],
    ["s37", "anna", "Раньше люди работали в шахтах по много часов и верили в свои легенды."],
    ["s38", "narrator", "Мария показывает на старую фотографию шахтёров."],
    ["s39", "dmitry", "Теперь сказка кажется мне не выдумкой, а памятью труда."],
    ["s40", "anna", "Именно поэтому эти истории так важно читать сегодня."],

    ["s41", "narrator", "Вечером Анна пишет план сообщения о бажовских сказках."],
    ["s42", "dmitry", "Я изменю первое предложение: это не детские сказки, а взрослый разговор о труде."],
    ["s43", "maria", "Моя бабушка знала несколько этих историй наизусть."],
    ["s44", "anna", "Тогда в сообщении появится не только книга, но и живой голос семьи."],
    ["s45", "narrator", "Дмитрий перечитывает страницу о каменном цветке."],
    ["s46", "dmitry", "Красота требует работы, но она не должна отнимать у человека память."],
    ["s47", "narrator", "Анна закрывает книгу, и на обложке остаётся зелёный узор малахита."],
    ["s48", "narrator", "Уральские сказки продолжают жить, когда их рассказывают вслух."]
  ],
  parts: [
    ["Parte 1 · El libro", "Part 1 · The book"],
    ["Parte 2 · La flor de piedra", "Part 2 · The stone flower"],
    ["Parte 3 · La caja de malaquita", "Part 3 · The malachite box"],
    ["Parte 4 · Otras leyendas", "Part 4 · Other legends"],
    ["Parte 5 · El museo", "Part 5 · The museum"],
    ["Parte 6 · La voz de la familia", "Part 6 · The family voice"]
  ],
  partExercises: [
    {
      answer: "a",
      newWords: 4,
      options: [
        ["a", "Анна принесла сборник Бажова в библиотеку, и друзья узнали, что писатель записывал истории уральских горняков, поэтому для Марии эти названия оказались знакомыми, а для Дмитрия пока казались детскими сказками.", "", ""],
        ["b", "Дмитрий сразу поверил в волшебство и не задавал вопросов.", "Al principio era escéptico y preguntaba.", "At first he was sceptical and asked questions."],
        ["c", "Мария принесла сборник из своей домашней библиотеки.", "Quien trajo el libro fue Anna.", "Anna was the one who brought the book."],
        ["d", "Анна нашла книгу в архиве университета.", "La trajo a la biblioteca y la puso sobre la mesa.", "She brought it to the library and put it on the table."],
        ["e", "Друзья читают только старые газеты.", "Están leyendo un libro de cuentos.", "They are reading a book of tales."]
      ]
    },
    {
      answer: "b",
      newWords: 5,
      options: [
        ["a", "Данила хотел повторить старый узор без изменений.", "Buscaba una belleza nueva en la piedra.", "He sought a new beauty in the stone."],
        ["b", "В истории о каменном цветке мастер Данила искал необычную красоту, а Хозяйка Медной горы проверяла его смелость, и в конце выяснилось, что идеальная вещь требует от человека слишком большой цены.", "", ""],
        ["c", "Хозяйка горы сразу подарила ему цветок.", "Primero ponía a prueba al maestro.", "She first put the master to the test."],
        ["d", "Каменный цветок приносил только счастье.", "La belleza resultaba peligrosa.", "The beauty turned out to be dangerous."],
        ["e", "Мастер работал в городе, а не в горе.", "Entraba en la montaña y volvía cambiado.", "He went into the mountain and came back changed."]
      ]
    },
    {
      answer: "c",
      newWords: 5,
      options: [
        ["a", "Мачеха получила подарок за свою доброту.", "La recompensa fue para la joven.", "The reward went to the girl."],
        ["b", "Девушка оставила малахит себе.", "Se lo dio a su familia.", "She gave it to her family."],
        ["c", "Мачеха отправила девушку в шахту ради выгоды, но девушка отдала найденный малахит семье, и Хозяйка горы наградила именно её, потому что в сказке труд и доброта важнее жадности.", "", ""],
        ["d", "Шкатулка оказалась пустой.", "Aparecieron joyas en ella.", "Jewels appeared in it."],
        ["e", "Хозяйка горы наградила всех гостей.", "Solo premió a la joven trabajadora.", "She only rewarded the hard-working girl."]
      ]
    },
    {
      answer: "d",
      newWords: 4,
      options: [
        ["a", "В колодце жил серебряный олень.", "Allí vivía una rana azul.", "A blue frog lived there."],
        ["b", "Синюшкин колодец находится в Ялте.", "Ялта aparece en otra historia del curso.", "Yalta appears in another story of the course."],
        ["c", "Девочка получила чудо сразу, без терпения.", "Primero mostró paciencia y cariño.", "She first showed patience and affection."],
        ["d", "Друзья обсуждают колодец с синей лягушкой и сказку о серебряном копытце, где чудо приходит к тем, кто проявил терпение, а Бажов сохранил такие предания со слов старых рабочих.", "", ""],
        ["e", "Бажов выдумал истории сам, без рассказов рабочих.", "Las recogió de boca de viejos mineros.", "He collected them from old miners."]
      ]
    },
    {
      answer: "e",
      newWords: 5,
      options: [
        ["a", "В музее друзья увидели старую фотографию ковров.", "Ven minerales y una foto de los mineros.", "They see minerals and a photo of miners."],
        ["b", "Экскурсовод говорил только о погоде.", "Explicaba cómo se extraía la mena.", "He explained how ore was extracted."],
        ["c", "Мария не узнала уральские минералы.", "Reconocía perfectamente el malaquita.", "She recognised the malachite at once."],
        ["d", "Руду добывали на поверхности земли.", "La extraían muy por debajo del suelo.", "They extracted it deep underground."],
        ["e", "В музее Мария показывает кусок малахита с узором внутри, экскурсовод говорит о глубоких шахтах, и Дмитрий понимает, что легенды хранили память о тяжёлом труде людей, а не только выдуманные события.", "", ""]
      ]
    },
    {
      answer: "a",
      newWords: 4,
      options: [
        ["a", "Дмитрий признаёт, что это истории для взрослых, Мария вспоминает бабушку, которая знала их наизусть, а Анна включает в сообщение и книгу, и живой голос семьи, поэтому сказки продолжают жить.", "", ""],
        ["b", "Дмитрий оставил своё первое мнение без изменений.", "Cambió la primera frase de su plan.", "He changed the first sentence of his plan."],
        ["c", "Бабушка Марии забыла эти истории.", "Las sabía de memoria.", "She knew them by heart."],
        ["d", "Анна решила не включать книгу в сообщение.", "Incluyó el libro y la voz de la abuela.", "She included the book and the grandmother's voice."],
        ["e", "Сказки перестали существовать после публикации.", "Sigan viviendo cuando se cuentan en voz alta.", "They go on living when told aloud."]
      ]
    }
  ],
  finals: [
    {
      ru: "Что Анна принесла в библиотеку?",
      es: "¿Qué trajo Anna a la biblioteca?",
      en: "What did Anna bring to the library?",
      evidence: ["s01"],
      answer: "c",
      trap: "palabra",
      newWords: 3,
      options: [
        ["a", "Старую карту Урала.", "No era una carta, sino un libro.", "It was not a map but a book."],
        ["b", "Фотографию шахтёров.", "La fotografía aparece en el museo.", "The photograph appears in the museum."],
        ["c", "Анна принесла в библиотеку книгу «Малахитовая шкатулка», сборник уральских историй, который она хотела прочитать вместе с друзьями и затем обсудить на уроке как домашнее задание.", "", ""],
        ["d", "Письма от бабушки.", "Las cartas no aparecen aquí.", "No letters appear here."],
        ["e", "Пустую тетрадь для записей.", "Era un libro de cuentos.", "It was a book of tales."]
      ]
    },
    {
      ru: "Что Дмитрий думал о сказках сначала?",
      es: "¿Qué pensaba Dmitry al principio de los cuentos?",
      en: "What did Dmitry think of the tales at first?",
      evidence: ["s02", "s42"],
      answer: "b",
      trap: "negacion",
      newWords: 4,
      options: [
        ["a", "Что это очень страшные истории.", "Dijo que eran cuentos para niños.", "He said they were children's tales."],
        ["b", "Сначала он решил, что это простые детские сказки, но позже изменил мнение и написал в плане, что перед ним серьёзный разговор о труде и цене мастерства.", "", ""],
        ["c", "Что их написал Ломоносов.", "Lomonosov pertenece a otra unidad.", "Lomonosov belongs to another unit."],
        ["d", "Что в них совсем нет интересного.", "Al contrario, se sentó a mirar las ilustraciones.", "On the contrary, he sat down to look at the illustrations."],
        ["e", "Что это учебник по химии.", "Es un libro de historias de los Urales.", "It is a book of Ural stories."]
      ]
    },
    {
      ru: "Кто собирал уральские истории?",
      es: "¿Quién recopiló los relatos de los Urales?",
      en: "Who collected the Ural stories?",
      evidence: ["s03", "s31"],
      answer: "d",
      trap: "persona",
      newWords: 4,
      options: [
        ["a", "Экскурсовод музея.", "Él solo hablaba de la mena.", "He only spoke about the ore."],
        ["b", "Бабушка Марии.", "Ella sabía historias, pero no las recopiló.", "She knew stories but did not compile them."],
        ["c", "Мастер Данила.", "Es un personaje de un cuento.", "He is a character in a tale."],
        ["d", "Их собирал Павел Бажов, который слушал старых рабочих и записывал их рассказы, а Мария узнала в этих страницах названия и предания своего родного края.", "", ""],
        ["e", "Анна.", "Anna solo trajo el libro a la biblioteca.", "Anna only brought the book to the library."]
      ]
    },
    {
      ru: "Что искал мастер Данила?",
      es: "¿Qué buscaba el maestro Danila?",
      en: "What was the master Danila looking for?",
      evidence: ["s10", "s11"],
      answer: "a",
      trap: "palabra",
      newWords: 5,
      options: [
        ["a", "Данила искал в камне такую красоту, которой не было в старых узорах, и хотел создать собственную вещь, а не повторить то, что сделали до него другие мастера.", "", ""],
        ["b", "Он искал золото в шахте.", "El texto habla de belleza, no de oro.", "The text speaks of beauty, not gold."],
        ["c", "Он искал советы у врача.", "El médico pertenece a otra historia.", "The doctor belongs to another story."],
        ["d", "Он хотел продать свой узор.", "No se menciona ninguna venta.", "No sale is mentioned."],
        ["e", "Он повторял образцы без изменений.", "Quería crear algo propio.", "He wanted to create something of his own."]
      ]
    },
    {
      ru: "Кто проверял мастера Данилу?",
      es: "¿Quién ponía a prueba al maestro Danila?",
      en: "Who tested the master Danila?",
      evidence: ["s12", "s13"],
      answer: "e",
      trap: "persona",
      newWords: 5,
      options: [
        ["a", "Хозяйка Медной горы нет, это была Анна.", "Fue la dueña de la montaña de cobre.", "It was the mistress of the copper mountain."],
        ["b", "Его отец.", "El padre no aparece en esta historia.", "The father does not appear in this story."],
        ["c", "Экскурсовод.", "El guía aparece en el museo, mucho después.", "The guide appears in the museum, much later."],
        ["d", "Мачеха из другой сказки.", "Pertenece al relato de la caja.", "She belongs to the box story."],
        ["e", "Его проверяла Хозяйка Медной горы, которая показывала, насколько он готов идти до конца ради красоты, и её вопросы были не простым волшебством, а испытанием его выбора.", "", ""]
      ]
    },
    {
      ru: "Почему каменный цветок был опасным?",
      es: "¿Por qué era peligrosa la flor de piedra?",
      en: "Why was the stone flower dangerous?",
      evidence: ["s14", "s15"],
      answer: "c",
      trap: "negacion",
      newWords: 4,
      options: [
        ["a", "Он был очень тяжёлым и ломался.", "El problema era otra: quitaba fuerzas y memoria.", "The problem was different: it took strength and memory."],
        ["b", "Его нельзя было трогать руками.", "Eso se dice de los manuscritos en otra unidad.", "That is said of manuscripts in another unit."],
        ["c", "Он давал необычную красоту, но отнимал у мастера силы и память, поэтому такой подарок не приносил счастья сразу и напоминал о цене любого совершенства.", "", ""],
        ["d", "Он рос только глубоко под землёй.", "El lugar no explica el peligro.", "The place does not explain the danger."],
        ["e", "Его боялись все жители города.", "No se dice nada de los habitantes.", "Nothing is said about the townspeople."]
      ]
    },
    {
      ru: "Кого наградила Хозяйка горы?",
      es: "¿A quién premió la dueña de la montaña?",
      en: "Whom did the mistress of the mountain reward?",
      evidence: ["s20", "s21"],
      answer: "b",
      trap: "persona",
      newWords: 4,
      options: [
        ["a", "Мачеху, которая мечтала только о богатстве.", "La madrastra no recibió el premio.", "The stepmother did not receive the prize."],
        ["b", "Награду получила девушка, которая отдала находку семье и не думала о собственной выгоде, тогда как мачеха мечтала только о богатстве и осталась ни с чем.", "", ""],
        ["c", "Мастера Данилу.", "Su historia es otra, la del цветок.", "His is a different story, the flower one."],
        ["d", "Всех шахтёров поровну.", "La recompensa fue solo para ella.", "The reward was for her alone."],
        ["e", "Никого, шкатулка осталась пустой.", "В ней появились драгоценности.", "Jewels appeared in it."]
      ]
    },
    {
      ru: "Кто жил в синюшкином колодце?",
      es: "¿Quién vivía en el pozo de Siniushka?",
      en: "Who lived in Siniushka's well?",
      evidence: ["s25", "s27"],
      answer: "a",
      trap: "lugar",
      newWords: 4,
      options: [
        ["a", "В колодце жила синяя лягушка, и те, кто спускался туда, получали не просто богатство, а возможность проверить собственную смелость, и Мария объяснила друзьям смысл этого места.", "", ""],
        ["b", "Серебряный олень.", "El ciervo aparece en otro cuento.", "The deer appears in another tale."],
        ["c", "Хозяйка Медной горы.", "Ella pertenece a la montaña de cobre.", "She belongs to the copper mountain."],
        ["d", "Старый шахтёр.", "Los mineros salen en el museo.", "Miners appear in the museum part."],
        ["e", "Никто, колодец был сухим.", "En él vivía una rana azul.", "A blue frog lived in it."]
      ]
    },
    {
      ru: "Что проявила девочка в сказке о серебряном копытце?",
      es: "¿Qué mostró la niña en el cuento del casco de plata?",
      en: "What did the girl show in the tale of the silver hoof?",
      evidence: ["s29", "s30"],
      answer: "d",
      trap: "caso",
      newWords: 4,
      options: [
        ["a", "Жадность и нетерпение.", "Mostró lo contrario.", "She showed the opposite."],
        ["b", "Смелость перед Хозяйкой горы.", "Eso es de otra historia.", "That belongs to another story."],
        ["c", "Умение читать каталог.", "El catálogo aparece en la universidad.", "The catalogue appears in the university unit."],
        ["d", "Она проявила терпение и ласку, а потом уже появился волшебный олень, поэтому Дмитрий решил, что чудо приходит не к жадным, а к тем, кто умеет ждать.", "", ""],
        ["e", "Она ничего не проявила.", "El texto dice lo contrario.", "The text says the opposite."]
      ]
    },
    {
      ru: "Что Мария показала друзьям в музее?",
      es: "¿Qué les mostró María en el museo?",
      en: "What did Maria show her friends in the museum?",
      evidence: ["s34", "s38"],
      answer: "e",
      trap: "lugar",
      newWords: 4,
      options: [
        ["a", "Старую карту города.", "No se menciona ningún mapa.", "No map is mentioned."],
        ["b", "Книгу Бажова.", "El libro lo trajo Anna a la biblioteca.", "Anna brought the book to the library."],
        ["c", "Письма писателя.", "Las cartas pertenecen a otra unidad.", "The letters belong to another unit."],
        ["d", "Только старые иллюстрации.", "Las ilustraciones estaban en el libro.", "The illustrations were in the book."],
        ["e", "Она показала кусок малахита с узором внутри и старую фотографию шахтёров, чтобы друзья увидели не только красивый камень, но и людей, которые добывали руду.", "", ""]
      ]
    },
    {
      ru: "Где добывали руду, по словам экскурсовода?",
      es: "¿Dónde extraían el mineral, según el guía?",
      en: "Where did they mine the ore, according to the guide?",
      evidence: ["s36", "s37"],
      answer: "c",
      trap: "direccion",
      newWords: 4,
      options: [
        ["a", "На берегу моря.", "El mar aparece en la historia de Yalta.", "The sea appears in the Yalta story."],
        ["b", "В мастерской Данилы.", "El taller es parte del cuento.", "The workshop is part of the tale."],
        ["c", "Экскурсовод рассказал, что руду поднимали из глубоких шахт под землёй, где люди работали много часов, и именно там рождались легенды, которые потом записал Бажов.", "", ""],
        ["d", "В библиотеке.", "La biblioteca es el punto de partida.", "The library is the starting point."],
        ["e", "В саду у дома.", "No se menciona ningún jardín.", "No garden is mentioned."]
      ]
    },
    {
      ru: "Что знала бабушка Марии?",
      es: "¿Qué sabía la abuela de María?",
      en: "What did Maria's grandmother know?",
      evidence: ["s43", "s44"],
      answer: "a",
      trap: "persona",
      newWords: 4,
      options: [
        ["a", "Бабушка знала несколько уральских историй наизусть, и поэтому в сообщении Анны появился не только текст книги, но и живой голос семьи, который сохранил сказки для новых читателей.", "", ""],
        ["b", "Она знала все даты основания университета.", "Eso pertenece a la otra unidad.", "That belongs to the other unit."],
        ["c", "Она не знала ни одной истории.", "Sabía varias de memoria.", "She knew several by heart."],
        ["d", "Она работала экскурсоводом.", "El guía es otra persona.", "The guide is a different person."],
        ["e", "Она написала сборник Бажова.", "El autor del сборón fue Bazhov.", "The author of the collection was Bazhov."]
      ]
    }
  ]
});
