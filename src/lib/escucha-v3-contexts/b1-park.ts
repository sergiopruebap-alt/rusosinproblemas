// B1 · Парк: paseo por el parque, bicicleta, picnic, perro perdido y cómo lo
// devuelven, como relato continuo inspirado en el libro.

import { buildV3Context } from "../escucha-v3-builder";

export const B1_PARK = buildV3Context({
  id: "b1-park",
  level: "B1",
  labelRu: "Парк",
  title: ["El parque", "The park"],
  description: [
    "Anna y Dmitry pasean con María y su perro Lyova; entre la bicicleta, el picnic y un susto cuando el perro se escapa, la tarde termina con una pequeña aventura.",
    "Anna and Dmitry walk with Maria and her dog Lyova; between the bicycle, the picnic and a scare when the dog runs off, the afternoon ends with a small adventure."
  ],
  requires: ["b1-sosedi"],
  sourceLabel: "PDF de Sputnik",
  sourceReference: "Unidad «Парк» y tiempo libre, ampliadas como relato original",
  story: [
    ["s01", "narrator", "В воскресенье Анна и Дмитрий идут гулять в парк."],
    ["s02", "anna", "Сегодня тепло, и у меня хорошее настроение."],
    ["s03", "dmitry", "Я взял велосипед, можно проехать по аллее."],
    ["s04", "narrator", "У входа в парк они встречают Марию с маленькой собакой."],
    ["s05", "maria", "Это Лёва, он очень дружелюбный пёс."],
    ["s06", "anna", "Какой милый! Можно я его поглажу?"],
    ["s07", "maria", "Конечно, он любит, когда его гладят."],
    ["s08", "narrator", "Они идут вместе по центральной аллее."],

    ["s09", "narrator", "Дмитрий садится на велосипед и едет вперёд по дорожке."],
    ["s10", "dmitry", "Смотрите, в конце аллеи есть большая поляна."],
    ["s11", "anna", "Подожди нас, мы идём не так быстро."],
    ["s12", "maria", "Я буду держать Лёву за поводок."],
    ["s13", "narrator", "Велосипед едет медленно, потому что много пешеходов."],
    ["s14", "dmitry", "Я объеду фонтан и вернусь к вам."],
    ["s15", "anna", "Только не езди слишком далеко."],
    ["s16", "narrator", "Дмитрий возвращается через пять минут и слезает с велосипеда."],

    ["s17", "narrator", "На поляне Анна достаёт из сумки еду."],
    ["s18", "anna", "У меня есть бутерброды, фрукты и вода."],
    ["s19", "maria", "Я принесла плед и бумажные стаканчики."],
    ["s20", "dmitry", "Я помогу разложить всё на траве."],
    ["s21", "narrator", "Они садятся на плед и едят, наблюдая за утками."],
    ["s22", "anna", "Здесь так тихо, хотя парк в центре города."],
    ["s23", "maria", "Да, шум машин почти не слышно."],
    ["s24", "narrator", "После еды Анна убирает за собой мусор в пакет."],

    ["s25", "narrator", "Вдруг Лёва срывается с поводка и бежит к кустам."],
    ["s26", "maria", "Лёва, вернись! Я его не вижу!"],
    ["s27", "anna", "Мы искали его у фонтана, но там никого нет."],
    ["s28", "dmitry", "Я объеду аллею на велосипеде и посмотрю справа."],
    ["s29", "narrator", "Мария звонит, но собака не откликается."],
    ["s30", "anna", "Давайте спросим у других людей в парке."],
    ["s31", "narrator", "Один мужчина говорит, что видел пса у озера."],
    ["s32", "maria", "Спасибо, мы уже бежим туда."],

    ["s33", "narrator", "У озера Лёва сидит рядом с незнакомой девочкой."],
    ["s34", "narrator", "Девочка гладит пса и держит его за ошейник."],
    ["s35", "anna", "Извините, это наша собака, она убежала."],
    ["s36", "dmitry", "Спасибо, что не отпустили её одну."],
    ["s37", "narrator", "Девочка отдаёт поводок и улыбается."],
    ["s38", "maria", "Лёва, как ты нас напугал! Идём домой."],
    ["s39", "narrator", "Пёс бежит рядом и не отстаёт."],
    ["s40", "narrator", "Теперь мы будем внимательнее следить за ним."],

    ["s41", "narrator", "Они возвращаются на аллею и садятся на скамейку."],
    ["s42", "dmitry", "Сегодня получилось не только гулять, но и помочь."],
    ["s43", "maria", "Я приглашаю вас к себе пить чай с пирогом."],
    ["s44", "anna", "С удовольствием, но сначала проводим Лёву домой."],
    ["s45", "narrator", "У выхода из парка они видят велосипедную дорожку."],
    ["s46", "dmitry", "В следующий раз возьмём два велосипеда."],
    ["s47", "narrator", "Мария смеётся, и Лёва машет хвостом."],
    ["s48", "narrator", "Домой они идут довольные после долгого дня."]
  ],
  parts: [
    ["Parte 1 · El paseo", "Part 1 · The walk"],
    ["Parte 2 · La bicicleta", "Part 2 · The bicycle"],
    ["Parte 3 · El picnic", "Part 3 · The picnic"],
    ["Parte 4 · El perro perdido", "Part 4 · The lost dog"],
    ["Parte 5 · La búsqueda", "Part 5 · The search"],
    ["Parte 6 · De vuelta a casa", "Part 6 · Back home"]
  ],
  partExercises: [
    {
      answer: "b",
      newWords: 4,
      options: [
        ["a", "Они едут на автобусе за город.", "Van a caminar al parque de la ciudad.", "They are going for a walk in the city park."],
        ["b", "В воскресенье Анна и Дмитрий гуляют в парке, где встречают Марию с её дружелюбным псом по кличке Лёва у центральной аллеи.", "", ""],
        ["c", "Мария приходит с велосипедом.", "Llega con un perro pequeño.", "She arrives with a small dog."],
        ["d", "Анна сразу садится на велосипед.", "Es Dmitry quien lo ha traído.", "It is Dmitry who brought it."],
        ["e", "Парк закрыт на ремонт.", "Pasean por él sin problema.", "They walk in it without problem."]
      ]
    },
    {
      answer: "a",
      newWords: 4,
      options: [
        ["a", "Дмитрий едет на велосипеде по аллее, но из-за пешеходов движется медленно и обещает вернуться к фонтану уже через пять минут.", "", ""],
        ["b", "Он едет очень быстро и уезжает надолго.", "Vuelve a los cinco minutos.", "He comes back after five minutes."],
        ["c", "Мария едет на велосипеде вместо него.", "Ella sujetaba al perro con la correa.", "She was holding the dog on the lead."],
        ["d", "Анна идёт вперёд одна.", "Pide a Dmitry que espere.", "She asks Dmitry to wait."],
        ["e", "Велосипед сломан у фонтана.", "Da una vuelta y regresa sin novedad.", "He rides around and returns without incident."]
      ]
    },
    {
      answer: "d",
      newWords: 4,
      options: [
        ["a", "Они обедают в кафе рядом с парком.", "Comen en una manta sobre la hierba.", "They eat on a blanket on the grass."],
        ["b", "Анна приносит только воду.", "Hay bocadillos, fruta y agua.", "There are sandwiches, fruit and water."],
        ["c", "Мария приносит пирог.", "Trae la manta y los vasos de papel.", "She brings the blanket and paper cups."],
        ["d", "На поляне они едят бутерброды и фрукты, сидят на пледе и смотрят на уток, а Анна убирает мусор в пакет после еды.", "", ""],
        ["e", "Шум машин мешает им отдохнуть.", "Anna dice que allí está tranquilo.", "Anna says it is quiet there."]
      ]
    },
    {
      answer: "e",
      newWords: 4,
      options: [
        ["a", "Лёва спит под скамейкой.", "Se suelta y corre hacia los arbustos.", "He breaks loose and runs towards the bushes."],
        ["b", "Собака убегает за велосипедом.", "Corre a los arbustos.", "He runs to the bushes."],
        ["c", "Мария сама уходит домой.", "María llama al perro y busca con los demás.", "Maria calls the dog and searches with the others."],
        ["d", "Они находят пса сразу у фонтана.", "Allí no hay nadie.", "There is nobody there."],
        ["e", "Лёва убегает к кустам, и друзья ищут его у фонтана, пока Дмитрий объезжает аллею на велосипеде вместе с Марией.", "", ""]
      ]
    },
    {
      answer: "c",
      newWords: 4,
      options: [
        ["a", "Пёс сидит у фонтана.", "Está junto al lago.", "It is by the lake."],
        ["b", "Девочка уводит пса домой.", "Se lo devuelve a sus dueños.", "She gives it back to its owners."],
        ["c", "Пёс сидит у озера рядом с девочкой, которая гладит его и возвращает поводок после извинения Анны и короткого разговора.", "", ""],
        ["d", "Никто не нашёл собаку.", "La encuentran al lado del lago.", "They find it beside the lake."],
        ["e", "Дмитрий ловит пса сам.", "Es la niña quien lo sujeta.", "It is the girl who is holding it."]
      ]
    },
    {
      answer: "a",
      newWords: 4,
      options: [
        ["a", "После прогулки компания пьёт чай у Марии, а Дмитрий предлагает в следующий раз взять два велосипеда и снова поехать в парк.", "", ""],
        ["b", "Они сразу едут домой молча.", "María los invita a tomar el té.", "Maria invites them for tea."],
        ["c", "Велосипед оставляют в парке.", "Está en la salida del parque.", "It is at the exit of the park."],
        ["d", "Лёва устал и не идёт.", "El perro corre al lado y no se queda atrás.", "The dog runs alongside and does not lag behind."],
        ["e", "Они возвращаются на автобусе.", "Se dice que caminan a casa.", "The text says they walk home."]
      ]
    }
  ],
  finals: [
    {
      ru: "Куда идут Анна и Дмитрий в воскресенье?",
      es: "¿A dónde van Anna y Dmitry el domingo?",
      en: "Where do Anna and Dmitry go on Sunday?",
      evidence: ["s01", "s02"],
      answer: "b",
      trap: "lugar",
      newWords: 3,
      options: [
        ["a", "В музей.", "Van a dar un paseo al parque.", "They go for a walk in the park."],
        ["b", "Они отправляются в городской парк гулять по аллеям, потому что погода тёплая и у Анны хорошее настроение после завтрака.", "", ""],
        ["c", "В библиотеку.", "No se menciona la biblioteca.", "The library is not mentioned."],
        ["d", "К бабушке.", "Esa era otra historia del curso.", "That belonged to another unit."],
        ["e", "На стадион.", "Pasean por las alamedas del parque.", "They walk along the park avenues."]
      ]
    },
    {
      ru: "Кого они встречают у входа в парк?",
      es: "¿A quién encuentran a la entrada del parque?",
      en: "Who do they meet at the park entrance?",
      evidence: ["s04", "s05", "s06"],
      answer: "a",
      trap: "persona",
      newWords: 4,
      options: [
        ["a", "У входа в парк стоит Мария с маленькой собакой Лёвой, и Анна сразу просит разрешения погладить пса на центральной аллее.", "", ""],
        ["b", "Соседа сверху.", "Ese vecino vive en otro relato.", "That neighbour lives in another story."],
        ["c", "Дворника.", "El conserje no aparece aquí.", "The janitor does not appear here."],
        ["d", "Девочку с ошейником.", "Aparece más tarde junto al lago.", "She appears later by the lake."],
        ["e", "Никого, они одни.", "María está allí con su perro.", "Maria is there with her dog."]
      ]
    },
    {
      ru: "На чём едет Дмитрий по аллее?",
      es: "¿En qué va Dmitry por la alameda?",
      en: "What is Dmitry riding along the avenue?",
      evidence: ["s03", "s09", "s13"],
      answer: "c",
      trap: "palabra",
      newWords: 4,
      options: [
        ["a", "На автобусе.", "No hay autobús en este relato.", "There is no bus in this story."],
        ["b", "На лошади.", "No se menciona ningún caballo.", "No horse is mentioned."],
        ["c", "Дмитрий берёт велосипед и едет по дорожке, но из-за множества пешеходов ему приходится двигаться довольно медленно до поворота к фонтану.", "", ""],
        ["d", "На велосипеде Марии.", "María no trae bicicleta.", "Maria does not bring a bicycle."],
        ["e", "Он идёт пешком.", "Anna y María van a pie, no él.", "Anna and Maria go on foot, not he."]
      ]
    },
    {
      ru: "Что делает Мария, пока Дмитрий едет?",
      es: "¿Qué hace María mientras Dmitry monta?",
      en: "What does Maria do while Dmitry rides?",
      evidence: ["s12", "s13"],
      answer: "d",
      trap: "persona",
      newWords: 4,
      options: [
        ["a", "Она бежит за велосипедом.", "No corre detrás de él.", "She does not run after him."],
        ["b", "Она уходит к озеру.", "El lago aparece mucho después.", "The lake appears much later."],
        ["c", "Она гладит уток.", "Observan los patos en el picnic.", "They watch the ducks at the picnic."],
        ["d", "Мария держит Лёву за поводок и не отпускает его, потому что в парке много пешеходов у самой дорожки в это время.", "", ""],
        ["e", "Она разложила еду на траве.", "La comida se saca después en la explanada.", "The food is taken out later in the clearing."]
      ]
    },
    {
      ru: "Что Анна достаёт из сумки?",
      es: "¿Qué saca Anna de su bolsa?",
      en: "What does Anna take out of her bag?",
      evidence: ["s17", "s18", "s19"],
      answer: "b",
      trap: "caso",
      newWords: 4,
      options: [
        ["a", "Плед и стаканчики.", "Eso lo trae María.", "That is what Maria brings."],
        ["b", "Из сумки Анна достаёт бутерброды, фрукты и воду, а Мария добавляет плед и бумажные стаканчики для небольшого пикника на траве.", "", ""],
        ["c", "Только воду.", "También hay bocadillos y fruta.", "There are also sandwiches and fruit."],
        ["d", "Поводок для собаки.", "El perro ya lleva correa.", "The dog is already on its lead."],
        ["e", "Ничего, сумка пустая.", "El texto dice lo contrario.", "The text says the opposite."]
      ]
    },
    {
      ru: "Где они едят и смотрят на уток?",
      es: "¿Dónde comen y miran a los patos?",
      en: "Where do they eat and watch the ducks?",
      evidence: ["s10", "s21", "s22"],
      answer: "c",
      trap: "lugar",
      newWords: 4,
      options: [
        ["a", "У фонтана.", "La fuente solo aparece de paso.", "The fountain is only passed by."],
        ["b", "В кафе в центре города.", "Comen al aire libre.", "They eat outdoors."],
        ["c", "Они расстилают плед на поляне в конце аллеи и едят, глядя на уток, хотя парк находится в центре города.", "", ""],
        ["d", "У выхода из парка.", "Allí están al final del paseo.", "That is at the end of the walk."],
        ["e", "На берегу озера.", "El lago aparece cuando se pierde el perro.", "The lake appears when the dog gets lost."]
      ]
    },
    {
      ru: "Что делает Анна после еды?",
      es: "¿Qué hace Anna después de comer?",
      en: "What does Anna do after eating?",
      evidence: ["s24"],
      answer: "e",
      trap: "persona",
      newWords: 4,
      options: [
        ["a", "Она купается в озере.", "No se menciona el baño.", "No swimming is mentioned."],
        ["b", "Она уезжает на велосипеде.", "Quien monta es Dmitry.", "It is Dmitry who rides."],
        ["c", "Она кормит уток.", "Solo las observan.", "They only watch them."],
        ["d", "Она звонит домой.", "La llamada es de María buscando al perro.", "The call is Maria looking for the dog."],
        ["e", "После еды Анна собирает мусор в пакет и уносит его, потому что в парке нужно оставлять всё чистым для других посетителей.", "", ""]
      ]
    },
    {
      ru: "Куда убегает Лёва?",
      es: "¿A dónde se escapa Lyova?",
      en: "Where does Lyova run off to?",
      evidence: ["s25", "s26"],
      answer: "a",
      trap: "direccion",
      newWords: 3,
      options: [
        ["a", "Пёс срывается с поводка и бежит к кустам, поэтому Мария сразу тревожится и зовёт его по имени несколько раз.", "", ""],
        ["b", "К фонтану.", "Allí lo buscan, pero no está.", "They look there, but he is not there."],
        ["c", "К автобусной остановке.", "No hay parada en el relato.", "There is no bus stop in the story."],
        ["d", "Домой.", "Se escapa a los arbustos del parque.", "He runs off into the park bushes."],
        ["e", "К девочке у озера.", "Más tarde aparece con ella.", "Later he turns up with her."]
      ]
    },
    {
      ru: "Кто говорит, что видел пса у озера?",
      es: "¿Quién dice haber visto al perro junto al lago?",
      en: "Who says they saw the dog by the lake?",
      evidence: ["s30", "s31", "s32"],
      answer: "b",
      trap: "persona",
      newWords: 4,
      options: [
        ["a", "Девочка с ошейником.", "Ella está con el perro al final.", "She is with the dog at the end."],
        ["b", "Один мужчина в парке говорит, что видел пса рядом с озером, и Мария с Анной бегут туда вместе с Дмитрием на велосипеде.", "", ""],
        ["c", "Дмитрий.", "Él recorre la alameda en bici.", "He rides along the avenue."],
        ["d", "Анна.", "Ella propone preguntar a la gente.", "She suggests asking people."],
        ["e", "Никто, они нашли пса случайно.", "Un hombre les da la pista.", "A man gives them the clue."]
      ]
    },
    {
      ru: "Кто держит Лёву за ошейник?",
      es: "¿Quién sujeta a Lyova por el collar?",
      en: "Who is holding Lyova by the collar?",
      evidence: ["s33", "s34", "s37"],
      answer: "c",
      trap: "persona",
      newWords: 4,
      options: [
        ["a", "Мария.", "Ella corre hacia el lago.", "She runs towards the lake."],
        ["b", "Дмитрий.", "Está buscando en la alameda.", "He is searching in the avenue."],
        ["c", "У озера пса держит за ошейник маленькая девочка, она гладит Лёву и потом спокойно отдаёт поводок Марии после короткого разговора.", "", ""],
        ["d", "Один мужчина.", "Él solo les indicó el lugar.", "He only told them where to go."],
        ["e", "Никто, пёс бегает свободно.", "Alguien lo sujeta y lo devuelve.", "Someone holds it and gives it back."]
      ]
    },
    {
      ru: "Что говорит Дмитрий девочке?",
      es: "¿Qué le dice Dmitry a la niña?",
      en: "What does Dmitry say to the girl?",
      evidence: ["s35", "s36"],
      answer: "d",
      trap: "palabra",
      newWords: 4,
      options: [
        ["a", "Что собака её.", "Les dice que es su perro.", "He tells her it is their dog."],
        ["b", "Что нужно звать дворника.", "El conserje no aparece.", "The janitor does not appear."],
        ["c", "Что он даст ей велосипед.", "No ofrece la bicicleta.", "He does not offer the bicycle."],
        ["d", "Дмитрий благодарит девочку за то, что она не отпустила собаку одну, и Анна просит прощения за невнимательность в присутствии Марии.", "", ""],
        ["e", "Ничего, он молчит.", "Dmitry da las gracias explícitamente.", "Dmitry explicitly says thank you."]
      ]
    },
    {
      ru: "Сколько велосипедов возьмут в следующий раз?",
      es: "¿Cuántas bicicletas llevarán la próxima vez?",
      en: "How many bicycles will they take next time?",
      evidence: ["s45", "s46"],
      answer: "b",
      trap: "numero",
      newWords: 4,
      options: [
        ["a", "Один велосипед.", "El año pasado solo había uno.", "Last time there was only one."],
        ["b", "В следующий раз Дмитрий предлагает взять два велосипеда, а Мария смеётся и обещает снова прийти с Лёвой в тот же парк.", "", ""],
        ["c", "Три велосипеда.", "No son tres, sino dos.", "It is not three but two."],
        ["d", "Ни одного.", "Dmitry hace una propuesta concreta.", "Dmitry makes a specific proposal."],
        ["e", "Четыре велосипеда.", "El texto dice dos.", "The text says two."]
      ]
    }
  ]
});
