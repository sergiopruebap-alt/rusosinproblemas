// A2 · Семья: reunion familiar, hermanos, abuelos y rutina del domingo,
// adaptado de las situaciones de Дорога в Россию como relato original.

import { buildV3Context } from "../escucha-v3-builder";

export const A2_SEMYA = buildV3Context({
  id: "a2-semya",
  level: "A2",
  labelRu: "Семья",
  title: ["La familia", "The family"],
  description: [
    "Anna y Dmitry, hermanos, visitan a sus abuelos con María; entre el almuerzo, una foto antigua y los quehaceres de la tarde, repasan su infancia.",
    "Anna and Dmitry, brother and sister, visit their grandparents with Maria; over lunch, an old photo and the evening chores, they look back on their childhood."
  ],
  requires: ["a2-sport"],
  sourceLabel: "Дорога в Россию",
  sourceReference: "Unidad «Семья», diálogos sobre hermanos y abuelos adaptados como relato original",
  story: [
    ["s01", "narrator", "Воскресенье. Анна и Дмитрий едут к бабушке и дедушке на автобусе."],
    ["s02", "anna", "Сегодня вся семья собирается у них дома после обеда."],
    ["s03", "dmitry", "Я везу подарок: бабушке нужны новые чашки."],
    ["s04", "narrator", "Анна держит пакет с яблоками и домашним пирогом."],
    ["s05", "narrator", "Автобус идёт медленно, за окном проходят знакомые улицы."],
    ["s06", "anna", "Смотри, это школа, где мы учились пять лет назад."],
    ["s07", "dmitry", "Помнишь, мы тогда опоздали на первый урок?"],
    ["s08", "narrator", "Они смеются, и автобус подъезжает к их остановке."],

    ["s09", "narrator", "Бабушка открывает дверь и обнимает внуков."],
    ["s10", "maria", "Мы уже накрыли стол, садитесь, пожалуйста."],
    ["s11", "dmitry", "Дедушка, ты опять чинил часы?"],
    ["s12", "narrator", "Дедушка показывает старые часы, которые хранит на полке."],
    ["s13", "anna", "Они идут раньше всех, даже когда нам было семь лет."],
    ["s14", "maria", "Бабушка всегда говорит, что семья важнее подарков."],
    ["s15", "narrator", "На столе стоит самовар, а рядом — ваза с яблоками."],
    ["s16", "dmitry", "Я помню вкус этого пирога с детства."],

    ["s17", "narrator", "После обеда семья сидит в гостиной и вспоминает прошлое."],
    ["s18", "anna", "Бабушка, расскажи, как ты встретила дедушку."],
    ["s19", "narrator", "Бабушка достаёт из коробки старую фотографию."],
    ["s20", "maria", "Здесь ты была совсем молодой, а дедушка — в бабушкиной шляпе!"],
    ["s21", "dmitry", "Дедушка, правда ты тогда играл на гитаре?"],
    ["s22", "narrator", "Дедушка кивает и поёт две строки старой песни."],
    ["s23", "anna", "Мы никогда не слышали эту песню раньше."],
    ["s24", "maria", "Фотография хранилась в коробке больше тридцати лет."],

    ["s25", "narrator", "Мария зовёт Анну и Дмитрия во двор."],
    ["s26", "maria", "Давайте поиграем в мяч, как в детстве."],
    ["s27", "dmitry", "Я помню, что мяч часто улетал за забор."],
    ["s28", "anna", "А я бежала быстрее всех и смеялась громче."],
    ["s29", "narrator", "Они играют, пока бабушка не зовёт их пить чай."],
    ["s30", "dmitry", "Мария, ты тогда всегда делилась конфетами."],
    ["s31", "maria", "А Дмитрий прятал их в кармане для Анны."],
    ["s32", "narrator", "Анна улыбается: она помнит этот старый обычай."],

    ["s33", "narrator", "Вечером в доме начинается привычный порядок."],
    ["s34", "anna", "Я мою посуду, а Дмитрий вытирает стол."],
    ["s35", "dmitry", "Потом мы поливаем цветы, как просила бабушка."],
    ["s36", "maria", "Дедушка читает газету и делает заметки в тетради."],
    ["s37", "narrator", "Бабушка ставит чайник на плиту и зовёт всех в комнату."],
    ["s38", "anna", "В семь вечера мы всегда ужинаем вместе."],
    ["s39", "dmitry", "После ужина я провожу бабушку до постели."],
    ["s40", "narrator", "Анна закрывает окно, и квартира становится тихой."],

    ["s41", "narrator", "Поздним вечером Анна и Дмитрий едут домой."],
    ["s42", "dmitry", "Я довёз чашки целыми, хотя автобус трясло."],
    ["s43", "anna", "Зато мы привезли не только подарки, но и старую фотографию."],
    ["s44", "maria", "Я сделаю копию и пришлю вам по почте."],
    ["s45", "narrator", "Дмитрий смотрит в окно и думает о дедушкиной песне."],
    ["s46", "anna", "В следующий раз мы приедем вместе с нашими друзьями."],
    ["s47", "dmitry", "И бабушка снова расскажет историю про шляпу."],
    ["s48", "narrator", "Дома они ставят чашки на полку и долго вспоминают воскресенье."]
  ],
  parts: [
    ["Parte 1 · El viaje del domingo", "Part 1 · Sunday's trip"],
    ["Parte 2 · La bienvenida", "Part 2 · The welcome"],
    ["Parte 3 · Recuerdos del pasado", "Part 3 · Memories of the past"],
    ["Parte 4 · Hermanos en el patio", "Part 4 · Siblings in the yard"],
    ["Parte 5 · La rutina de la tarde", "Part 5 · The evening routine"],
    ["Parte 6 · De vuelta a casa", "Part 6 · Back home"]
  ],
  partExercises: [
    {
      answer: "b",
      newWords: 3,
      options: [
        ["a", "Анна и Дмитрий идут пешком в школу.", "Suben al autobús hacia casa de los abuelos.", "They take the bus to their grandparents' home."],
        ["b", "В воскресенье брат и сестра едут к бабушке с подарками и домашним пирогом, вспоминая школу.", "", ""],
        ["c", "Они везут подарок соседу.", "Es para la abuela: unas tazas nuevas.", "It is for grandmother: some new cups."],
        ["d", "Дмитрий оставил пирог дома.", "Anna lo lleva en una bolsa.", "Anna carries it in a bag."],
        ["e", "Автобус идёт быстро, и они молчат.", "Va despacio y ellos se ríen recordando la escuela.", "It goes slowly and they laugh, remembering school."]
      ]
    },
    {
      answer: "d",
      newWords: 4,
      options: [
        ["a", "Бабушка долго не открывает дверь.", "Ella misma abre y abraza a los nietos.", "She herself opens the door and hugs her grandchildren."],
        ["b", "Дедушка чинит часы прямо за столом.", "Dice que los arregla a menudo, pero los muestra en la repisa.", "He says he often mends them, but shows them on the shelf."],
        ["c", "Мария говорит, что подарки важнее семьи.", "Al contrario: dice que la familia vale más.", "On the contrary: she says family matters more."],
        ["d", "У бабушки уже накрыт стол, дедушка показывает старые часы, а Дмитрий вспоминает вкус пирога.", "", ""],
        ["e", "На столе только самовар и газета.", "También hay un jarrón con manzanas y un pastel.", "There is also a vase with apples and a pie."]
      ]
    },
    {
      answer: "a",
      newWords: 3,
      options: [
        ["a", "Бабушка достаёт старую фотографию, где дедушка в её шляпе, и рассказывает историю их встречи.", "", ""],
        ["b", "Фотография появилась вчера.", "Lleva más de treinta años guardada.", "It has been kept for over thirty years."],
        ["c", "Дедушка поёт всю песню громко.", "Sólo canta dos líneas.", "He only sings two lines."],
        ["d", "Анна уже знала эту песню раньше.", "Nunca la habían oído antes.", "They had never heard it before."],
        ["e", "Бабушка встретила дедушку в школе.", "Ella cuenta cómo se conocieron, sin mencionar la escuela.", "She tells how they met, without mentioning school."]
      ]
    },
    {
      answer: "e",
      newWords: 4,
      options: [
        ["a", "Дмитрий прятал мяч за забором.", "El balón se iba detrás de la valla, pero él escondía dulces.", "The ball went behind the fence, but he hid sweets."],
        ["b", "Анна бегала медленнее всех.", "Corría más rápido que todos.", "She ran faster than everyone."],
        ["c", "Они играют в футбол до обеда.", "Es después de comer, en el patio.", "It is after lunch, in the yard."],
        ["d", "Мария не участвует в игре.", "María los llama y juega con ellos.", "Maria calls them and plays with them."],
        ["e", "Во дворе они играют в мяч и вспоминают, что Дмитрий прятал конфеты в кармане для Анны.", "", ""]
      ]
    },
    {
      answer: "c",
      newWords: 3,
      options: [
        ["a", "Дмитрий моет посуду, а Анна читает газету.", "Anna lava los platos y Dmitry seca la mesa.", "Anna washes the dishes and Dmitry wipes the table."],
        ["b", "Они ужинают в восемь вечера.", "Es a las siete.", "It is at seven."],
        ["c", "Вечером Анна моет посуду, Дмитрий вытирает стол, а потом все поливают цветы и пьют чай.", "", ""],
        ["d", "Бабушка сама поливает цветы.", "Los nietos lo hacen como ella pidió.", "The grandchildren do it as she asked."],
        ["e", "Дедушка пишет письмо, а не заметки.", "Toma notas en un cuaderno.", "He takes notes in a notebook."]
      ]
    },
    {
      answer: "b",
      newWords: 4,
      options: [
        ["a", "Они теряют чашки в автобусе.", "Dmitry las lleva enteras aunque el autobús tiembla.", "Dmitry brings them whole even though the bus shakes."],
        ["b", "Поздно вечером они возвращаются домой с чашками и фотографией, которую Мария обещает скопировать и прислать.", "", ""],
        ["c", "Фотографию оставляют у бабушки и не забирают.", "La traen consigo y María hará una copia.", "They bring it along and Maria will make a copy."],
        ["d", "Дмитрий спит всю дорогу.", "Mira por la ventana y piensa en la canción.", "He looks out of the window and thinks about the song."],
        ["e", "Дома они сразу ложатся спать.", "Ponen las tazas en la repisa y recuerdan el domingo.", "They put the cups on the shelf and remember Sunday."]
      ]
    }
  ],
  finals: [
    {
      ru: "Куда едут Анна и Дмитрий в воскресенье?",
      es: "¿Adónde van Anna y Dmitry el domingo?",
      en: "Where do Anna and Dmitry go on Sunday?",
      evidence: ["s01", "s02"],
      answer: "c",
      trap: "direccion",
      newWords: 2,
      options: [
        ["a", "Они идут в школу.", "Van a casa de los abuelos.", "They go to their grandparents' home."],
        ["b", "Они едут в магазин за чашками.", "Las tazas ya están en la bolsa.", "The cups are already in the bag."],
        ["c", "Они едут на автобусе к дому бабушки и дедушки, где после обеда соберётся вся семья.", "", ""],
        ["d", "Они едут к друзьям на стадион.", "El destino es casa de los abuelos.", "The destination is the grandparents' home."],
        ["e", "Они остаются дома весь день.", "Salen temprano por la mañana.", "They leave early in the morning."]
      ]
    },
    {
      ru: "Что Дмитрий везёт бабушке?",
      es: "¿Qué lleva Dmitry a la abuela?",
      en: "What is Dmitry bringing for grandmother?",
      evidence: ["s03", "s04"],
      answer: "a",
      trap: "persona",
      newWords: 2,
      options: [
        ["a", "Дмитрий привозит новые чашки, а Анна несёт яблоки и пирог, который пекли дома.", "", ""],
        ["b", "Он везёт старые часы.", "Los relojes son del abuelo, no un regalo.", "The clocks belong to the grandfather, not a gift."],
        ["c", "Анна везёт чашки, а Дмитрий пирог.", "Al revés: Dmitry lleva las tazas.", "The other way round: Dmitry carries the cups."],
        ["d", "Они везут конфеты для Марии.", "Los dulces aparecen en el recuerdo del patio.", "The sweets appear in the memory of the yard."],
        ["e", "Дмитрий ничего не везёт.", "Lleva un regalo para la abuela.", "He is bringing a gift for grandmother."]
      ]
    },
    {
      ru: "Что они видят за окном автобуса?",
      es: "¿Qué ven por la ventana del autobús?",
      en: "What do they see through the bus window?",
      evidence: ["s05", "s06", "s07"],
      answer: "d",
      trap: "lugar",
      newWords: 3,
      options: [
        ["a", "Они видят стадион.", "Ven la escuela donde estudiaron.", "They see the school where they studied."],
        ["b", "Школа стоит рядом с домом бабушки.", "Está en la calle que recorren en el autobús.", "It is on the street they travel along by bus."],
        ["c", "Они учились там три года.", "Fue hace cinco años.", "It was five years ago."],
        ["d", "За окном проходит знакомая улица, и они узнают школу, где учились пять лет назад.", "", ""],
        ["e", "Анна не узнаёт улицу.", "Anna sí la reconoce y señala la escuela.", "Anna does recognise it and points at the school."]
      ]
    },
    {
      ru: "Кто открывает дверь, когда они приезжают?",
      es: "¿Quién abre la puerta cuando llegan?",
      en: "Who opens the door when they arrive?",
      evidence: ["s09", "s10"],
      answer: "e",
      trap: "persona",
      newWords: 2,
      options: [
        ["a", "Дверь открывает дедушка.", "Es la abuela quien abre y abraza.", "It is grandmother who opens and hugs."],
        ["b", "Им открывает сосед.", "No hay vecinos en esta escena.", "There are no neighbours in this scene."],
        ["c", "Дверь уже была открыта.", "La abuela la abre.", "Grandmother opens it."],
        ["d", "Мария открывает дверь и плачет.", "María está dentro, poniendo la mesa.", "Maria is inside, setting the table."],
        ["e", "Дверь открывает бабушка: она обнимает внуков, а Мария в это время готовит стол.", "", ""]
      ]
    },
    {
      ru: "Что дедушка показывает внукам?",
      es: "¿Qué muestra el abuelo a los nietos?",
      en: "What does the grandfather show the grandchildren?",
      evidence: ["s11", "s12"],
      answer: "b",
      trap: "palabra",
      newWords: 2,
      options: [
        ["a", "Он показывает новую газету.", "Muestra un reloj antiguo.", "He shows an old clock."],
        ["b", "Дедушка достаёт с полки старые часы и говорит, что часто сам их чинил.", "", ""],
        ["c", "Он показывает фотографию в шляпе.", "La foto aparece después, en la sala.", "The photo appears later, in the living room."],
        ["d", "Дедушка играет на гитаре.", "Toca la guitarra en el recuerdo de la canción.", "He plays the guitar in the memory of the song."],
        ["e", "Он чинит часы прямо сейчас.", "Dice que los arregla a menudo, no en este momento.", "He says he often mends them, not right now."]
      ]
    },
    {
      ru: "Сколько лет старой фотографии?",
      es: "¿Cuántos años tiene la fotografía antigua?",
      en: "How old is the old photograph?",
      evidence: ["s19", "s24"],
      answer: "c",
      trap: "numero",
      newWords: 3,
      options: [
        ["a", "Три года.", "Más de treinta años.", "More than thirty years."],
        ["b", "Ровно тридцать лет.", "Más de treinta, dice María.", "More than thirty, says Maria."],
        ["c", "Старая фотография пролежала в коробке больше тридцати лет, прежде чем бабушка её достала.", "", ""],
        ["d", "Пять лет, как школа.", "Cinco años se refieren a la escuela.", "Five years refer to the school."],
        ["e", "Фотография новая.", "Es antigua y estaba guardada.", "It is old and was kept away."]
      ]
    },
    {
      ru: "Что делает дедушка с песней?",
      es: "¿Qué hace el abuelo con la canción?",
      en: "What does the grandfather do with the song?",
      evidence: ["s21", "s22", "s23"],
      answer: "a",
      trap: "persona",
      newWords: 3,
      options: [
        ["a", "Дедушка кивает и напевает две строки старой песни, которую внуки никогда не слышали.", "", ""],
        ["b", "Он поёт всю песню.", "Sólo dos líneas.", "Only two lines."],
        ["c", "Песню поёт Анна.", "La canta el abuelo.", "Grandfather sings it."],
        ["d", "Внуки уже знали песню.", "Nunca la habían escuchado.", "They had never heard it."],
        ["e", "Дедушка играет на гитаре и молчит.", "Canta dos líneas, sin guitarra mencionada aquí.", "He sings two lines, with no guitar mentioned here."]
      ]
    },
    {
      ru: "Что Дмитрий помнит про конфеты?",
      es: "¿Qué recuerda Dmitry sobre los caramelos?",
      en: "What does Dmitry remember about the sweets?",
      evidence: ["s30", "s31", "s32"],
      answer: "d",
      trap: "persona",
      newWords: 3,
      options: [
        ["a", "Дмитрий съедал все конфеты сам.", "Las guardaba para Anna.", "He kept them for Anna."],
        ["b", "Мария прятала конфеты для бабушки.", "Compartía con los hermanos.", "She shared them with the siblings."],
        ["c", "Анна делилась конфетами с Дмитрием.", "Era María quien compartía.", "It was Maria who shared them."],
        ["d", "Он помнит, что Мария делилась конфетами, а он прятал свои в кармане для сестры.", "", ""],
        ["e", "Они не помнят этот обычай.", "Anna sonríe porque sí lo recuerda.", "Anna smiles because she does remember it."]
      ]
    },
    {
      ru: "Кто моет посуду вечером?",
      es: "¿Quién lava los platos por la tarde?",
      en: "Who washes the dishes in the evening?",
      evidence: ["s33", "s34"],
      answer: "b",
      trap: "persona",
      newWords: 2,
      options: [
        ["a", "Посуду моет Дмитрий.", "Anna la lava; Dmitry seca la mesa.", "Anna washes them; Dmitry wipes the table."],
        ["b", "Анна берётся мыть посуду, а Дмитрий вытирает стол, как это принято в их семье.", "", ""],
        ["c", "Посуду моет бабушка одна.", "Los nietos ayudan.", "The grandchildren help."],
        ["d", "Они моют посуду утром.", "Es por la tarde.", "It is in the evening."],
        ["e", "Никто не моет посуду.", "Los dos participan.", "Both of them take part."]
      ]
    },
    {
      ru: "Во сколько семья ужинает?",
      es: "¿A qué hora cena la familia?",
      en: "What time does the family have dinner?",
      evidence: ["s38"],
      answer: "e",
      trap: "tiempo",
      newWords: 2,
      options: [
        ["a", "В шесть вечера.", "A las siete.", "At seven."],
        ["b", "В восемь вечера.", "A las siete.", "At seven."],
        ["c", "В семь утра.", "Es por la tarde.", "It is in the evening."],
        ["d", "Они ужинают в разное время.", "Siempre a las siete.", "Always at seven."],
        ["e", "Семья ужинает ровно в семь вечера, и к этому времени все уже находятся дома.", "", ""]
      ]
    },
    {
      ru: "Что Дмитрий делает после ужина?",
      es: "¿Qué hace Dmitry después de cenar?",
      en: "What does Dmitry do after dinner?",
      evidence: ["s39"],
      answer: "a",
      trap: "tiempo",
      newWords: 2,
      options: [
        ["a", "После ужина Дмитрий помогает бабушке дойти до постели, а Анна закрывает окно в комнате.", "", ""],
        ["b", "Он сразу садится в автобус.", "El viaje es más tarde, por la noche.", "The trip is later, at night."],
        ["c", "Он моет посуду после ужина.", "Eso lo hace antes, con Anna.", "That happens earlier, with Anna."],
        ["d", "Он читает газету вслух.", "Es el abuelo quien lee el periódico.", "It is grandfather who reads the newspaper."],
        ["e", "Он уходит спать, не попрощавшись.", "Acompaña a la abuela a la cama.", "He accompanies grandmother to bed."]
      ]
    },
    {
      ru: "Что они ставят на полку дома?",
      es: "¿Qué ponen en la repisa al llegar a casa?",
      en: "What do they put on the shelf at home?",
      evidence: ["s42", "s48"],
      answer: "c",
      trap: "lugar",
      newWords: 3,
      options: [
        ["a", "Они ставят на полку старые часы.", "Las tazas nuevas están en la repisa.", "The new cups are on the shelf."],
        ["b", "Они оставляют чашки в автобусе.", "Dmitry las trae enteras.", "Dmitry brings them intact."],
        ["c", "Дома они ставят на полку новые чашки, привезённые бабушке, и долго говорят о воскресенье.", "", ""],
        ["d", "Они ставят фотографию на полку.", "La foto la llevan y María hará una copia.", "They take the photo and Maria will make a copy."],
        ["e", "Они ставят чашки в шкаф, а не на полку.", "Es una repisa abierta.", "It is an open shelf."]
      ]
    }
  ]
});
