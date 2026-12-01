// A1: una sola historia continua en seis partes. La rama clásica de los otros
// dos contextos se conserva debajo sin cambios.

import {
  makeAudioKey,
  makeItem,
  makeV3Item,
  opt,
  src,
  txt,
  v3opt,
  v3part,
  v3seg,
  v3speaker,
} from "./escucha-corpus-types";
import type {
  EscuchaContext,
  EscuchaOption,
  EscuchaSegment,
  EscuchaText,
  EscuchaTrapKind,
} from "./escucha-types";

const STORY_SOURCE = src(
  "Historia de la app",
  "«Тетрадь у метро» · relato original A1 con diálogo y pensamientos"
);

const STORY_SPEAKERS = [
  v3speaker("narrator", "Рассказчик", "svetlana", "narrator", "edge"),
  v3speaker("anna", "Анна", "svetlana", "dialogue", "edge"),
  v3speaker("dmitry", "Дмитрий", "dmitry", "dialogue", "edge"),
  v3speaker("maria", "Мария", "svetlana", "dialogue", "edge"),
  v3speaker("option", "Вариант", "svetlana", "option", "edge"),
] as const;

type StoryRow = readonly [string, string, string];

const STORY_ROWS: readonly StoryRow[] = [
  // El narrador lleva la trama; los personajes solo intervienen en frases cortas.
  ["s01", "narrator", "Утро. Анна идёт в университет."],
  ["s02", "narrator", "Сегодня в три часа она встретится с Дмитрием у кафе рядом с музеем."],
  ["s03", "narrator", "По дороге Анна ищет телефон в кармане, но не находит его."],
  ["s04", "anna", "Вот он. Хорошо, телефон здесь."],
  ["s05", "narrator", "У входа в метро на скамейке лежит синяя тетрадь."],
  ["s06", "anna", "Извините, это ваша тетрадь?"],
  ["s07", "narrator", "Мужчина качает головой: «Нет, не моя»."],
  ["s08", "narrator", "Анна открывает тетрадь и видит имя: Мария."],

  ["s09", "narrator", "Анна сразу звонит Дмитрию и рассказывает о находке."],
  ["s10", "dmitry", "Привет! Это твоя тетрадь?"],
  ["s11", "anna", "Нет, не моя. Здесь написано имя Мария."],
  ["s12", "dmitry", "Мария — моя сестра. Сегодня она в музее."],
  ["s13", "narrator", "Анна спрашивает, потеряла ли Мария тетрадь."],
  ["s14", "narrator", "Дмитрий объясняет: внутри адрес аптеки и записка от бабушки."],
  ["s15", "narrator", "Анна думает: надо отдать тетрадь сегодня же."],
  ["s16", "narrator", "Они договариваются встретиться в кафе в три, а потом пойти в музей."],

  ["s17", "narrator", "Ровно в три Анна приходит в кафе рядом с музеем."],
  ["s18", "dmitry", "Я здесь. Ты пришла вовремя."],
  ["s19", "narrator", "Анна достаёт тетрадь из сумки. Она синяя."],
  ["s20", "narrator", "Дмитрий берёт её и улыбается: это тетрадь его сестры."],
  ["s21", "narrator", "Он открывает тетрадь и читает записку вслух."],
  ["s22", "dmitry", "«Бабушка, я приду в четыре. Не забудь лекарство»."],
  ["s23", "anna", "Лекарство? Где аптека?"],
  ["s24", "narrator", "Дмитрий отвечает: аптека на улице Лесная, дом семь. Это близко."],

  ["s25", "narrator", "Они выходят из кафе и идут к музею."],
  ["s26", "narrator", "Анна смотрит на вход: может быть, он направо?"],
  ["s27", "dmitry", "Нет, вход прямо, а выход слева."],
  ["s28", "narrator", "У выхода из музея стоит девушка в красном шарфе."],
  ["s29", "narrator", "Дмитрий окликает её: «Мария, это ты?»"],
  ["s30", "maria", "Да, это я. Я ищу синюю тетрадь."],
  ["s31", "narrator", "Анна протягивает тетрадь — она нашла её у входа в метро."],
  ["s32", "maria", "Спасибо! Бабушка ждёт лекарство."],

  ["s33", "narrator", "Мария открывает тетрадь и улыбается: там не только адрес."],
  ["s34", "maria", "Здесь ещё письмо."],
  ["s35", "narrator", "Анна удивлена: письмо от бабушки?"],
  ["s36", "maria", "Да. Она пишет: «Приходи в четыре, не в три»."],
  ["s37", "narrator", "Дмитрий поясняет: встреча в кафе была в три, у бабушки — в четыре."],
  ["s38", "narrator", "Мария смотрит на часы и думает: «Я не хочу опаздывать»."],
  ["s39", "narrator", "Анна предлагает пойти вместе — аптека рядом."],
  ["s40", "maria", "Хорошо, но сначала я куплю хлеб."],

  ["s41", "narrator", "В аптеке Анна смотрит на часы: уже три сорок пять."],
  ["s42", "narrator", "Она волнуется: успеть бы до четырёх."],
  ["s43", "dmitry", "Да, осталось пятнадцать минут."],
  ["s44", "narrator", "Мария покупает сначала хлеб, потом лекарство."],
  ["s45", "narrator", "Она благодарит Анну и Дмитрия: теперь всё хорошо."],
  ["s46", "anna", "Я рада. Но я опаздываю на экзамен."],
  ["s47", "dmitry", "Не волнуйся. Преподаватель знает: ты помогла."],
  ["s48", "narrator", "Они смеются и идут к остановке. Всё хорошо."],
];

const STORY: readonly EscuchaSegment[] = STORY_ROWS.map(
  ([id, speakerId, text]) => v3seg(`a1-tertrad-${id}`, speakerId, text)
);

function segIds(from: number, to: number): string[] {
  return Array.from(
    { length: to - from + 1 },
    (_, index) => `a1-tertrad-s${String(from + index).padStart(2, "0")}`
  );
}

const STORY_PARTS = [
  v3part(
    "a1-tertrad-p1",
    txt("Parte 1 · Mañana en el metro", "Part 1 · Morning at the metro"),
    segIds(1, 8),
    "a1-tertrad-part-1"
  ),
  v3part(
    "a1-tertrad-p2",
    txt("Parte 2 · La llamada", "Part 2 · The phone call"),
    segIds(9, 16),
    "a1-tertrad-part-2"
  ),
  v3part(
    "a1-tertrad-p3",
    txt("Parte 3 · Café y farmacia", "Part 3 · Café and pharmacy"),
    segIds(17, 24),
    "a1-tertrad-part-3"
  ),
  v3part(
    "a1-tertrad-p4",
    txt("Parte 4 · La salida del museo", "Part 4 · The museum exit"),
    segIds(25, 32),
    "a1-tertrad-part-4"
  ),
  v3part(
    "a1-tertrad-p5",
    txt("Parte 5 · La nota de la abuela", "Part 5 · Grandmother's note"),
    segIds(33, 40),
    "a1-tertrad-part-5"
  ),
  v3part(
    "a1-tertrad-p6",
    txt("Parte 6 · Medicina y examen", "Part 6 · Medicine and exam"),
    segIds(41, 48),
    "a1-tertrad-part-6"
  ),
] as const;

const PARAPHRASE_INSTRUCTION = txt(
  "Elige la opción que parafrasea lo que acabas de escuchar.",
  "Choose the option that paraphrases what you have just heard."
);

type OptRow = readonly [string, string, string, string];

function optionsFrom(itemId: string, rows: readonly OptRow[]): EscuchaOption[] {
  return rows.map(([id, text, whyEs, whyEn]) =>
    v3opt({
      id,
      audioText: text,
      revealText: text,
      whyEs,
      whyEn,
      audioKey: makeAudioKey(itemId, "opt", id),
    })
  );
}

function partItem(
  number: number,
  partId: string,
  segmentIds: readonly string[],
  answerId: string,
  newWords: number,
  rows: readonly OptRow[]
) {
  const itemId = `a1-tertrad-p${number}`;
  return makeV3Item({
    id: itemId,
    level: "A1",
    contextId: "a1-tertrad",
    kind: "part",
    partId,
    prompt: PARAPHRASE_INSTRUCTION,
    segmentIds,
    options: optionsFrom(itemId, rows),
    answerId,
    trap: "palabra",
    source: STORY_SOURCE,
    newWords,
    audioKey: itemId,
  });
}

function finalItem(
  number: number,
  prompt: EscuchaText,
  promptAudioText: string,
  segmentIds: readonly string[],
  answerId: string,
  newWords: number,
  rows: readonly OptRow[],
  trap: EscuchaTrapKind = "palabra"
) {
  const itemId = `a1-tertrad-f${number}`;
  return makeV3Item({
    id: itemId,
    level: "A1",
    contextId: "a1-tertrad",
    kind: "final",
    prompt,
    promptAudioId: makeAudioKey(itemId, "prompt"),
    promptAudioText,
    segmentIds,
    options: optionsFrom(itemId, rows),
    answerId,
    trap,
    source: STORY_SOURCE,
    newWords,
    audioKey: itemId,
  });
}

export const ESCUCHA_A1: readonly EscuchaContext[] = [
  {
    id: "a1-tertrad",
    level: "A1",
    labelRu: "Тетрадь у метро",
    title: txt("La libreta junto al metro", "The notebook by the metro"),
    description: txt(
      "Una sola historia larga: el narrador cuenta lo que pasa y los personajes responden en diálogos breves. 48 intervenciones en seis tramos de audio con pausas de cinco paráfrasis; al final, doce preguntas sobre todo el relato.",
      "One long continuous story: the narrator tells what happens and the characters answer in brief dialogues. 48 turns in six audio stretches with pauses of five paraphrases each, followed by twelve questions about the whole story."
    ),
    requires: [],
    story: STORY,
    speakers: STORY_SPEAKERS,
    parts: STORY_PARTS,
    items: [
      partItem(
        1,
        "a1-tertrad-p1",
        segIds(1, 8),
        "c",
        7,
        [
          ["a", "Анна потеряла телефон, но нашла ключи у выхода.", "El teléfono estaba con ella; la libreta estaba a la entrada.", "The phone was with her; the notebook was by the entrance."],
          ["b", "Тетрадь была в кафе, у выхода стояла Анна.", "El lugar no es el café y Anna buscaba al dueño.", "The place is not the café, and Anna was looking for the owner."],
          ["c", "Анна нашла синюю тетрадь у входа в метро и увидела имя Мария.", "", ""],
          ["d", "Анна видела красный шарф и имя Дмитрий.", "El шарф aparece después; en la libreta dice Мария.", "The scarf appears later; the notebook says Maria."],
          ["e", "Утром Анна не пошла в университет и не взяла телефон.", "Ella va a la Universidad y tiene el teléfono.", "She goes to university and has her phone."],
        ]
      ),
      partItem(
        2,
        "a1-tertrad-p2",
        segIds(9, 16),
        "b",
        8,
        [
          ["a", "Тетрадь Анны; в ней телефон Дмитрия.", "Anna encontró una libreta ajena, no la suya.", "Anna found someone else's notebook, not her own."],
          ["b", "Мария — сестра Дмитрия; в тетради адрес аптеки и записка от бабушки.", "", ""],
          ["c", "Мария — бабушка Дмитрия; в тетради адрес музея.", "Es su hermana, no su abuela; la dirección es de la farmacia.", "She is his sister, not his grandmother; the address is the pharmacy's."],
          ["d", "В тетради только письмо, адреса нет.", "También está la dirección de la farmacia.", "The pharmacy address is there too."],
          ["e", "Дмитрий сказал, что завтра встречи в кафе не будет.", "Él propone la cita a las tres de hoy.", "He suggests today's meeting at three."],
        ]
      ),
      partItem(
        3,
        "a1-tertrad-p3",
        segIds(17, 24),
        "d",
        9,
        [
          ["a", "Встреча в четыре; аптека в доме девять.", "Las cuatro son para la abuela; el número es siete.", "Four is for grandmother; the number is seven."],
          ["b", "Кафе рядом с парком; аптека у выхода из музея.", "El café está junto al museo; la farmacia está en Лесная.", "The café is by the museum; the pharmacy is on Lesnaya."],
          ["c", "Анна опоздала; Дмитрий не взял тетрадь.", "Anna llegó a tiempo y Dmitry tomó la libreta.", "Anna arrived on time and Dmitry took the notebook."],
          ["d", "Кафе рядом с музеем, встреча в три, аптека на Лесной, дом семь.", "", ""],
          ["e", "Записка от Марии: приходи в два.", "La записка es de la abuela y dice cuatro.", "The note is from grandmother and says four."],
        ]
      ),
      partItem(
        4,
        "a1-tertrad-p4",
        segIds(25, 32),
        "a",
        10,
        [
          ["a", "У музея вход прямо, выход слева; Мария в красном шарфе ждала у выхода.", "", ""],
          ["b", "Вход слева, выход прямо; Мария ждала в кафе.", "Los lados están invertidos; ella estaba a la salida.", "The sides are reversed; she was at the exit."],
          ["c", "Девушка в синем шарфе искала зелёную тетрадь.", "El шарф es rojo y la libreta es azul.", "The scarf is red and the notebook is blue."],
          ["d", "Анна отдала тетрадь у входа в метро, не у музея.", "La entrega fue a la salida del museo.", "The handover was at the museum exit."],
          ["e", "Мария сказала, что бабушка не ждёт лекарство.", "Dijo exactamente lo contrario.", "She said the opposite."],
        ]
      ),
      partItem(
        5,
        "a1-tertrad-p5",
        segIds(33, 40),
        "e",
        10,
        [
          ["a", "Бабушка просит прийти в три; Мария сначала купит лекарство.", "La hora y el orden están invertidos.", "The time and the order are reversed."],
          ["b", "Письмо от Дмитрия; он просит не опаздывать в кафе.", "La carta es de la abuela.", "The note is from grandmother."],
          ["c", "Мария не хочет идти в аптеку и остаётся в музее.", "Ella va con los demás a la farmacia.", "She goes with the others to the pharmacy."],
          ["d", "В записке адрес кафе, а не аптеки.", "En la libreta estaba la dirección de la farmacia.", "The notebook had the pharmacy address."],
          ["e", "В записке бабушка просит прийти в четыре, а не в три; сначала Мария купит хлеб.", "", ""],
        ]
      ),
      partItem(
        6,
        "a1-tertrad-p6",
        segIds(41, 48),
        "c",
        11,
        [
          ["a", "Часы показывают четыре тридцать; Анна уже на экзамене.", "Eran las tres cuarenta y cinco; el examen aún no es.", "It was 3:45; the exam has not happened yet."],
          ["b", "Лекарство купил Дмитрий; Мария осталась без хлеба.", "La farmacia la compró María, que sí compró pan.", "Maria bought the medicine, and she did buy bread."],
          ["c", "Успеем до четырёх; Мария купила лекарство, Анна опаздывает на экзамен, но все смеются.", "", ""],
          ["d", "Преподаватель не знает, что Анна помогла.", "El texto dice lo contrario.", "The text says the opposite."],
          ["e", "История заканчивается плохо: все идут домой молча.", "Al final todos se ríen y van a la parada.", "At the end they all laugh and go to the stop."],
        ]
      ),
      finalItem(
        1,
        txt("¿Dónde encontró Anna la libreta?", "Where did Anna find the notebook?"),
        "Где Анна нашла тетрадь?",
        ["a1-tertrad-s05", "a1-tertrad-s31"],
        "b",
        7,
        [
          ["a", "Анна нашла тетрадь у выхода из музея.", "Allí conoció a María, no encontró la libreta.", "That is where she met Maria, not where she found the notebook."],
          ["b", "Синяя тетрадь лежала у входа в метро.", "", ""],
          ["c", "Тетрадь была на столе в кафе.", "En el café solo se encontraron.", "They only met at the café."],
          ["d", "Она нашла её на остановке рядом с домом.", "La parada aparece al final de la historia.", "The stop appears at the end of the story."],
          ["e", "Тетрадь лежала у входа в аптеку.", "La farmacia aparece después, en Лесная.", "The pharmacy appears later, on Lesnaya."],
        ],
        "lugar"
      ),
      finalItem(
        2,
        txt("¿De quién es la libreta?", "Whose notebook is it?"),
        "Чья это тетрадь?",
        ["a1-tertrad-s08", "a1-tertrad-s11", "a1-tertrad-s12", "a1-tertrad-s20", "a1-tertrad-s30"],
        "d",
        8,
        [
          ["a", "Тетрадь Анны, она потеряла её утром.", "Anna solo la encontró; no era suya.", "Anna only found it; it was not hers."],
          ["b", "Владелец — Дмитрий, он забыл её в кафе.", "Dmitry ayudó a identificar el nombre; la libreta no es suya.", "Dmitry helped identify the name; the notebook is not his."],
          ["c", "Тетрадь бабушки, она ждёт лекарство.", "La abuela escribió la nota; la libreta es de María.", "Grandmother wrote the note; the notebook is Maria's."],
          ["d", "Тетрадь принадлежит Марии, сестре Дмитрия.", "", ""],
          ["e", "Ничей: имя в тетради не написано.", "En la libreta está escrito el nombre Мария.", "The notebook has the name Maria written in it."],
        ],
        "persona"
      ),
      finalItem(
        3,
        txt("¿Qué había dentro de la libreta?", "What was inside the notebook?"),
        "Что было в тетради?",
        ["a1-tertrad-s08", "a1-tertrad-s14", "a1-tertrad-s34"],
        "a",
        8,
        [
          ["a", "В тетради были адрес аптеки и записка от бабушки.", "", ""],
          ["b", "Там были ключи и телефон Анны.", "Las llaves y el teléfono no están en la libreta.", "The keys and phone are not in the notebook."],
          ["c", "Там был адрес музея и билет.", "La dirección era de la farmacia.", "The address was the pharmacy's."],
          ["d", "В тетради только письмо от Дмитрия.", "La nota es de la abuela.", "The note is from grandmother."],
          ["e", "Там не было записки, только имя.", "La записка sí estaba.", "The note was there."],
        ]
      ),
      finalItem(
        4,
        txt("¿A qué hora era la cita en el café?", "What time was the café meeting?"),
        "Во сколько была встреча в кафе?",
        ["a1-tertrad-s02", "a1-tertrad-s16", "a1-tertrad-s17", "a1-tertrad-s37"],
        "e",
        8,
        [
          ["a", "Они встретились в два часа.", "El audio nunca dice dos.", "The audio never says two."],
          ["b", "Встреча была в четыре.", "Las cuatro son la hora de la abuela.", "Four is grandmother's time."],
          ["c", "Они встретились завтра утром.", "La cita fue hoy.", "The meeting was today."],
          ["d", "Анна пришла в три сорок пять.", "Ese es el tiempo junto a la farmacia.", "That is the time by the pharmacy."],
          ["e", "Встреча в кафе была в три часа.", "", ""],
        ],
        "tiempo"
      ),
      finalItem(
        5,
        txt("¿Dónde está el café?", "Where is the café?"),
        "Где находится кафе?",
        ["a1-tertrad-s17", "a1-tertrad-s25", "a1-tertrad-s24"],
        "c",
        8,
        [
          ["a", "Кафе рядом с парком.", "Pasan por el parque, pero el café está junto al museo.", "They pass the park, but the café is by the museum."],
          ["b", "Кафе в музее.", "«В музее» suena parecido a «у музея», pero el café está junto al museo, no dentro.", "«В музее» sounds like «у музея», but the café is next to the museum, not inside."],
          ["c", "Кафе стоит рядом с музеем.", "", ""],
          ["d", "Кафе у выхода из метро.", "Junto al metro Anna encontró la libreta.", "By the metro Anna found the notebook."],
          ["e", "Кафе далеко от центра.", "Está a cinco minutos y junto al museo.", "It is five minutes away and next to the museum."],
        ],
        "caso"
      ),
      finalItem(
        6,
        txt("¿Dónde están la entrada y la salida del museo?", "Where are the museum entrance and exit?"),
        "Где вход и выход из музея?",
        ["a1-tertrad-s26", "a1-tertrad-s27", "a1-tertrad-s28"],
        "b",
        9,
        [
          ["a", "Вход слева, выход прямо.", "Los lados están invertidos.", "The sides are reversed."],
          ["b", "Вход в музей прямо, выход — слева.", "", ""],
          ["c", "Вход и выход рядом с кафе.", "La pregunta es sobre el museo.", "The question is about the museum."],
          ["d", "Выхода из музея нет.", "María esperaba junto a la salida.", "Maria was waiting by the exit."],
          ["e", "Вход направо, как спросила Анна.", "Dmitry respondió: «Нет».", "Dmitry answered 'no'."],
        ],
        "direccion"
      ),
      finalItem(
        7,
        txt("¿Quién esperaba junto a la salida del museo?", "Who was waiting by the museum exit?"),
        "Кто ждал у выхода из музея?",
        ["a1-tertrad-s28", "a1-tertrad-s29", "a1-tertrad-s30"],
        "d",
        9,
        [
          ["a", "У выхода ждала Анна в синем шарфе.", "Anna llegó con Dmitry; el шарф era rojo.", "Anna arrived with Dmitry; the scarf was red."],
          ["b", "Там стояла бабушка с лекарством.", "La abuela espera en casa.", "Grandmother waits at home."],
          ["c", "Дмитрий стоял один у входа.", "Estaba con Anna; María estaba a la salida.", "He was with Anna; Maria was at the exit."],
          ["d", "У выхода стояла Мария в красном шарфе.", "", ""],
          ["e", "Никого не было, тетрадь лежала на скамейке.", "La muchacha buscaba su libreta allí.", "The girl was looking for her notebook there."],
        ]
      ),
      finalItem(
        8,
        txt("¿Qué dice la nota de la abuela?", "What does grandmother's note say?"),
        "Что говорит записка бабушки?",
        ["a1-tertrad-s22", "a1-tertrad-s36", "a1-tertrad-s37"],
        "a",
        9,
        [
          ["a", "Бабушка пишет: прийти в четыре, не в три.", "", ""],
          ["b", "Прийти в три, не в четыре.", "El orden de las horas está invertido.", "The order of the times is reversed."],
          ["c", "Прийти завтра утром.", "La mañana fue al principio de la historia.", "The morning was at the start of the story."],
          ["d", "Не приходить совсем.", "La nota es una invitación, no una negación.", "The note is an invitation, not a refusal."],
          ["e", "Встретиться у кафе в два.", "El audio no menciona las dos.", "The audio does not mention two."],
        ],
        "tiempo"
      ),
      finalItem(
        9,
        txt("¿Cuál es la dirección de la farmacia?", "What is the pharmacy's address?"),
        "Какой адрес аптеки?",
        ["a1-tertrad-s14", "a1-tertrad-s24", "a1-tertrad-s44"],
        "e",
        9,
        [
          ["a", "На улице Лесная, дом девять.", "Dijo siete, no nueve.", "It said seven, not nine."],
          ["b", "На Парковой улице, дом семь.", "La calle es Лесная, no Парковая.", "The street is Lesnaya, not Parkovaya."],
          ["c", "В доме четыре рядом с кафе.", "Cuatro es una hora, no el número de casa.", "Four is a time, not the house number."],
          ["d", "Аптеки нет, только музей.", "María compró allí el лекарство.", "Maria bought the medicine there."],
          ["e", "Аптеку нужно искать на Лесной, в доме семь.", "", ""],
        ],
        "numero"
      ),
      finalItem(
        10,
        txt("¿Qué compró Maria primero?", "What did Maria buy first?"),
        "Что Мария купила сначала?",
        ["a1-tertrad-s40", "a1-tertrad-s44"],
        "c",
        9,
        [
          ["a", "Сначала лекарство, потом хлеб.", "El orden está invertido.", "The order is reversed."],
          ["b", "Только молоко.", "El audio no menciona молоко.", "The audio does not mention milk."],
          ["c", "Сначала Мария купила хлеб, потом лекарство.", "", ""],
          ["d", "Сначала чай в кафе.", "En el café solo se encontraron.", "They only met at the café."],
          ["e", "Она ничего не купила.", "Compró pan y лекарство.", "She bought bread and medicine."],
        ],
        "tiempo"
      ),
      finalItem(
        11,
        txt("¿Por qué se preocupa Anna al final?", "Why is Anna worried at the end?"),
        "Почему Анна волнуется в конце?",
        ["a1-tertrad-s04", "a1-tertrad-s46", "a1-tertrad-s47"],
        "b",
        10,
        [
          ["a", "Она потеряла телефон.", "El teléfono apareció al principio.", "The phone appeared at the start."],
          ["b", "Она боится опоздать на экзамен.", "", ""],
          ["c", "Она не нашла аптеку.", "La dirección estaba en la libreta.", "The address was in the notebook."],
          ["d", "Дмитрий не пришёл в кафе.", "Él estaba allí y dijo «Я здесь».", "He was there and said 'I'm here'."],
          ["e", "Мария не вернула тетрадь.", "María la recibió y dio las gracias.", "Maria got it back and thanked her."],
        ]
      ),
      finalItem(
        12,
        txt("¿Cómo termina la historia?", "How does the story end?"),
        "Как заканчивается история?",
        ["a1-tertrad-s45", "a1-tertrad-s46", "a1-tertrad-s47", "a1-tertrad-s48"],
        "d",
        10,
        [
          ["a", "Они остались в музее до утра.", "Salieron y fueron a la parada.", "They left and went to the stop."],
          ["b", "Анна забыла тетрадь дома.", "Anna entregó la libreta a María.", "Anna handed the notebook to Maria."],
          ["c", "Дмитрий опоздал на встречу.", "Dmitry estaba en el café a las tres.", "Dmitry was at the café at three."],
          ["d", "Все довольны: они смеются и идут к остановке.", "", ""],
          ["e", "Все ушли молча и сердито.", "Al final todos se ríen.", "At the end everyone laughs."],
        ],
        "negacion"
      ),
    ],
  },
  {
    id: "a1-magazin",
    level: "A1",
    labelRu: "В магазине",
    title: txt("En la tienda", "At the shop"),
    description: txt(
      "Precios, cantidad, ubicación y pago con frases algo más largas.",
      "Prices, quantity, location and payment in slightly longer sentences."
    ),
    requires: ["a1-tertrad"],
    items: [
      makeItem({
        id: "a1-magazin-01",
        level: "A1",
        contextId: "a1-magazin",
        audio: "Сколько стоит этот хлеб?",
        answerId: "c",
        trap: "numero",
        source: src("PDF de Sputnik", "PDF de Sputnik · unidad «В магазине», adaptada"),
        newWords: 4,
        options: [
          opt("a", "Сколько стоят эти хлеба?", "El audio dice стоит этот, en singular.", "The audio uses the singular стоит этот."),
          opt("b", "Сколько стоит эта вода?", "El audio dice этот хлеб, no эта вода.", "The audio says this bread, not this water."),
          opt("c", "Сколько стоит этот хлеб?", "", ""),
          opt("d", "Где стоит этот хлеб?", "El audio pregunta Сколько, no Где.", "The audio asks Сколько (how much), not Где (where)."),
          opt("e", "Сколько стоит тот хлеб?", "El audio dice этот, no тот.", "The audio says this, not that."),
        ],
      }),
      makeItem({
        id: "a1-magazin-02",
        level: "A1",
        contextId: "a1-magazin",
        audio: "Дайте, пожалуйста, один килограмм яблок.",
        answerId: "b",
        trap: "persona",
        source: src("PDF de Sputnik", "PDF de Sputnik · compras y cantidades, adaptado"),
        newWords: 5,
        options: [
          opt("a", "Дайте, пожалуйста, два килограмма яблок.", "El audio dice один килограмм, no два.", "The audio says one kilo, not two."),
          opt("b", "Дайте, пожалуйста, один килограмм яблок.", "", ""),
          opt("c", "Дайте, пожалуйста, один килограмм груш.", "El audio dice яблок, no груш.", "The audio says apples, not pears."),
          opt("d", "Возьмите, пожалуйста, один килограмм яблок.", "El audio dice Дайте, no Возьмите.", "The audio says give, not take."),
          opt("e", "Дайте, пожалуйста, один грамм яблок.", "El audio dice килограмм, no грамм.", "The audio says kilo, not gram."),
        ],
      }),
      makeItem({
        id: "a1-magazin-03",
        level: "A1",
        contextId: "a1-magazin",
        audio: "Касса находится справа от входа.",
        answerId: "e",
        trap: "direccion",
        source: src("Lección de la app", "Дорога в Россию 1 · тема «В магазине»"),
        newWords: 5,
        options: [
          opt("a", "Касса находится слева от входа.", "El audio dice справа, no слева.", "The audio says on the right, not on the left."),
          opt("b", "Касса находится справа от выхода.", "El audio dice входа, no выхода.", "The audio says entrance, not exit."),
          opt("c", "Кассы находятся справа от входа.", "El audio dice Касса находится, en singular.", "The audio uses singular Касса находится."),
          opt("d", "Касса не находится справа от входа.", "El audio no contiene не.", "The audio does not contain не."),
          opt("e", "Касса находится справа от входа.", "", ""),
        ],
      }),
      makeItem({
        id: "a1-magazin-04",
        level: "A1",
        contextId: "a1-magazin",
        audio: "Я плачу картой.",
        answerId: "d",
        trap: "tiempo",
        source: src("Internet", "Situaciones reales en Rusia · pagar en tienda, adaptado"),
        newWords: 3,
        options: [
          opt("a", "Я плачу наличными.", "El audio dice картой, no наличными.", "The audio says by card, not in cash."),
          opt("b", "Я не плачу картой.", "El audio no contiene не.", "The audio does not contain не."),
          opt("c", "Я платил картой.", "El audio está en presente: плачу.", "The audio is present tense: плачу."),
          opt("d", "Я плачу картой.", "", ""),
          opt("e", "Вы платите картой.", "El audio dice Я плачу, no Вы платите.", "The audio says I pay, not you pay."),
        ],
      }),
      makeItem({
        id: "a1-magazin-05",
        level: "A1",
        contextId: "a1-magazin",
        audio: "Извините, подскажите, где можно купить молоко. Касса справа, а молоко на второй полке.",
        answerId: "a",
        trap: "numero",
        source: src("Internet", "Situaciones reales en Rusia · comprar leche, adaptado"),
        newWords: 11,
        options: [
          opt("a", "Извините, подскажите, где можно купить молоко. Касса справа, а молоко на второй полке.", "", ""),
          opt("b", "Извините, подскажите, где можно купить хлеб. Касса справа, а хлеб на второй полке.", "El audio dice молоко, no хлеб.", "The audio says milk, not bread."),
          opt("c", "Извините, подскажите, где можно купить молоко. Касса слева, а молоко на второй полке.", "El audio dice Касса справа, no слева.", "The audio says the checkout is on the right, not the left."),
          opt("d", "Извините, подскажите, где можно купить молоко. Касса справа, а молоко на первой полке.", "El audio dice второй полке, no первой.", "The audio says second shelf, not first."),
          opt("e", "Извините, подскажите, где нельзя купить молоко. Касса справа, а молоко на второй полке.", "El audio dice можно, no нельзя.", "The audio says you can, not you cannot."),
        ],
      }),
    ],
  },
  {
    id: "a1-doroga",
    level: "A1",
    labelRu: "По дороге",
    title: txt("Por el camino", "On the way"),
    description: txt(
      "Direcciones y transporte con diálogos de dos frases al final.",
      "Directions and transport, ending with two-sentence dialogues."
    ),
    requires: ["a1-magazin"],
    items: [
      makeItem({
        id: "a1-doroga-01",
        level: "A1",
        contextId: "a1-doroga",
        audio: "Идите прямо до перекрёстка.",
        answerId: "b",
        trap: "direccion",
        source: src("Lección de la app", "Дорога в Россию 1 · тема «Как добраться?»"),
        newWords: 4,
        options: [
          opt("a", "Идите налево до перекрёстка.", "El audio dice прямо, no налево.", "The audio says straight, not left."),
          opt("b", "Идите прямо до перекрёстка.", "", ""),
          opt("c", "Идите прямо до остановки.", "El audio dice перекрёстка, no остановки.", "The audio says crossroads, not bus stop."),
          opt("d", "Иди прямо до перекрёстка.", "El audio dice Идите, no Иди.", "The audio uses the polite plural Идите."),
          opt("e", "Не идите прямо до перекрёстка.", "El audio no contiene не.", "The audio does not contain не."),
        ],
      }),
      makeItem({
        id: "a1-doroga-02",
        level: "A1",
        contextId: "a1-doroga",
        audio: "Автобус номер пять остановился у дома.",
        answerId: "c",
        trap: "numero",
        source: src("Internet", "Situaciones reales en Rusia · transporte urbano, adaptado"),
        newWords: 5,
        options: [
          opt("a", "Автобус номер шесть остановился у дома.", "El audio dice номер пять, no шесть.", "The audio says bus number five, not six."),
          opt("b", "Автобус номер пять ушёл от дома.", "El audio dice остановился у, no ушёл от.", "The audio says stopped at, not left from."),
          opt("c", "Автобус номер пять остановился у дома.", "", ""),
          opt("d", "Автобус номер пять остановился у школы.", "El audio dice у дома, no у школы.", "The audio says at the house, not at the school."),
          opt("e", "Автобус номер пять не остановился у дома.", "El audio no contiene не.", "The audio does not contain не."),
        ],
      }),
      makeItem({
        id: "a1-doroga-03",
        level: "A1",
        contextId: "a1-doroga",
        audio: "Музей находится в двух минутах ходьбы.",
        answerId: "d",
        trap: "tiempo",
        source: src("Lección de la app", "Дорога в Россию 1 · тема «Где музей?»"),
        newWords: 5,
        options: [
          opt("a", "Музей находится в трёх минутах ходьбы.", "El audio dice двух, no трёх.", "The audio says two minutes, not three."),
          opt("b", "Музей находится в двух минутах езды.", "El audio dice ходьбы, no езды.", "The audio says on foot, not by vehicle."),
          opt("c", "Музей находился в двух минутах ходьбы.", "El audio está en presente: находится.", "The audio is present tense: находится."),
          opt("d", "Музей находится в двух минутах ходьбы.", "", ""),
          opt("e", "Музей не находится в двух минутах ходьбы.", "El audio no contiene не.", "The audio does not contain не."),
        ],
      }),
      makeItem({
        id: "a1-doroga-04",
        level: "A1",
        contextId: "a1-doroga",
        audio: "Поверните направо, потом идите прямо.",
        answerId: "e",
        trap: "direccion",
        source: src("Lección de la app", "Дорога в Россию 1 · тема «Направо и налево»"),
        newWords: 5,
        options: [
          opt("a", "Поверните налево, потом идите прямо.", "El audio dice направо, no налево.", "The audio says right, not left."),
          opt("b", "Поверните направо, потом идите назад.", "El audio dice прямо, no назад.", "The audio says straight, not back."),
          opt("c", "Поверни направо, потом иди прямо.", "El audio usa Поверните и идите, no formas singulares.", "The audio uses polite plural forms."),
          opt("d", "Не поворачивайте направо, идите прямо.", "El audio dice Поверните, no Не поворачивайте.", "The audio says turn, not do not turn."),
          opt("e", "Поверните направо, потом идите прямо.", "", ""),
        ],
      }),
      makeItem({
        id: "a1-doroga-05",
        level: "A1",
        contextId: "a1-doroga",
        audio: "Я вышел из метро, повернул налево и через пять минут был у музея.",
        answerId: "c",
        trap: "direccion",
        source: src("Internet", "Situaciones reales en Rusia · ir al museo, adaptado"),
        newWords: 12,
        options: [
          opt("a", "Я вышел из метро, повернул направо и через пять минут был у музея.", "El audio dice налево, no направо.", "The audio says left, not right."),
          opt("b", "Я вышел из метро, повернул налево и через десять минут был у музея.", "El audio dice пять минут, no десять.", "The audio says five minutes, not ten."),
          opt("c", "Я вышел из метро, повернул налево и через пять минут был у музея.", "", ""),
          opt("d", "Я вышел из автобуса, повернул налево и через пять минут был у музея.", "El audio dice из метро, no из автобуса.", "The audio says from the metro, not from the bus."),
          opt("e", "Я не вышел из метро, повернул налево и через пять минут был у музея.", "El audio dice вышел, no не вышел.", "The audio says I got out, not I did not get out."),
        ],
      }),
    ],
  },
];

