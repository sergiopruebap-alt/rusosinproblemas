// A2 · Переезд: mudanza a un piso pequeño, ampliada desde la unidad de
// Спутник como relato original sobre cajas, muebles y una cena final.

import { buildV3Context } from "../escucha-v3-builder";

export const A2_PERE_EZD = buildV3Context({
  id: "a2-pereezd",
  level: "A2",
  labelRu: "Переезд",
  title: ["La mudanza", "The move"],
  description: [
    "Anna y Dmitry se mudan a un piso pequeño: entre cajas, muebles y la ayuda de María, ordenan las habitaciones y comparten una última cena.",
    "Anna and Dmitry move to a small flat: among boxes, furniture and Maria's help, they tidy the rooms and share a final dinner."
  ],
  requires: ["a2-kniga"],
  sourceLabel: "PDF de Sputnik",
  sourceReference: "Unidad «Переезд» de Спутник, ampliada como relato original sobre una mudanza",
  story: [
    ["s01", "narrator", "Сегодня Анна и Дмитрий переезжают в маленькую квартиру."],
    ["s02", "dmitry", "Я уже сложил книги в две коробки."],
    ["s03", "anna", "А кухонные вещи пока стоят на столе."],
    ["s04", "narrator", "На полу лежат газеты и старый ковёр."],
    ["s05", "dmitry", "Подпиши коробки, чтобы не перепутать."],
    ["s06", "anna", "Я пишу «книги» и «посуда» крупными буквами."],
    ["s07", "narrator", "Дмитрий заклеивает коробку скотчем."],
    ["s08", "narrator", "К вечеру комнаты выглядят пустыми."],

    ["s09", "narrator", "Утром приезжает маленькая машина с водителем."],
    ["s10", "dmitry", "Сначала вынесем шкаф, он тяжёлый."],
    ["s11", "anna", "Осторожно, не задень дверь!"],
    ["s12", "narrator", "Шкаф с трудом проходит в узкий коридор."],
    ["s13", "dmitry", "Потом стол и два стула."],
    ["s14", "anna", "Матрас лучше поставить последним."],
    ["s15", "narrator", "Водитель помогает и считает вещи."],
    ["s16", "narrator", "Анна закрывает старую дверь на ключ."],

    ["s17", "narrator", "Новая квартира на третьем этаже, без лифта."],
    ["s18", "anna", "Здесь светло, но комната совсем небольшая."],
    ["s19", "dmitry", "Коробки пока стоят у входной двери."],
    ["s20", "narrator", "Окно выходит во двор, где играют дети."],
    ["s21", "anna", "Давай поставим шкаф вдоль стены."],
    ["s22", "dmitry", "Тогда стол будет у окна."],
    ["s23", "narrator", "Они двигают стол вместе и смеются."],
    ["s24", "narrator", "На кухне места мало, но всё помещается."],

    ["s25", "narrator", "Мария приходит с сумкой и предлагает помощь."],
    ["s26", "maria", "Я принесла чистые полотенца и чай."],
    ["s27", "anna", "Спасибо, мы как раз ищем кухонные вещи."],
    ["s28", "maria", "Давайте сначала разберём посуду, потом книги."],
    ["s29", "dmitry", "Я поставлю книги на нижнюю полку."],
    ["s30", "narrator", "Мария моет чашки, а Анна расставляет их."],
    ["s31", "maria", "Где скатерть? Я клала её в синюю коробку."],
    ["s32", "anna", "Вот она, я нашла её под матрасом."],

    ["s33", "narrator", "Дмитрий прибивает полку над столом."],
    ["s34", "dmitry", "Теперь здесь будет лампа и тетради."],
    ["s35", "anna", "Я повесила фотографии над кроватью."],
    ["s36", "narrator", "На полу осталась только одна коробка."],
    ["s37", "maria", "Где оставим старый ковёр?"],
    ["s38", "dmitry", "Расстелим его у двери, он ещё хороший."],
    ["s39", "anna", "Спасибо, теперь дом похож на наш."],
    ["s40", "narrator", "Они убирают инструменты и моют руки."],

    ["s41", "narrator", "Вечером на столе появляется простая еда."],
    ["s42", "maria", "Я принесла суп и хлеб для первого ужина."],
    ["s43", "dmitry", "У нас нет большого стола, но есть стулья."],
    ["s44", "anna", "Садитесь ближе к окну, здесь тепло."],
    ["s45", "narrator", "Они едят, говорят о старой квартире и смеются."],
    ["s46", "dmitry", "Завтра я отвезу коробки в подвал."],
    ["s47", "anna", "А я повешу список новых вещей на дверь."],
    ["s48", "narrator", "Первый ужин в маленькой квартире заканчивается поздно."]
  ],
  parts: [
    ["Parte 1 · Las cajas", "Part 1 · The boxes"],
    ["Parte 2 · Los muebles", "Part 2 · The furniture"],
    ["Parte 3 · El piso pequeño", "Part 3 · The small flat"],
    ["Parte 4 · La ayuda de María", "Part 4 · Maria's help"],
    ["Parte 5 · Poner en orden", "Part 5 · Putting things in order"],
    ["Parte 6 · La primera cena", "Part 6 · The first dinner"]
  ],
  partExercises: [
    {
      answer: "c",
      newWords: 4,
      options: [
        ["a", "Они уже переехали и моют посуду на новой кухне.", "Todavía están preparando las cajas en la casa antigua.", "They are still packing boxes in the old flat."],
        ["b", "Коробки остаются пустыми, а вещи выброшены.", "Dmitry ya metió los libros y Anna etiqueta las cajas.", "Dmitry has already put the books in and Anna labels the boxes."],
        ["c", "Анна и Дмитрий складывают книги и посуду в коробки, подписывают их и заклеивают одну лентой.", "", ""],
        ["d", "Дмитрий кладёт книги в старый чемодан.", "Usa cajas de cartón, no una maleta.", "He uses cardboard boxes, not a suitcase."],
        ["e", "К вечеру комнаты полны мебели.", "Las habitaciones parecen vacías por la tarde.", "The rooms look empty by evening."]
      ]
    },
    {
      answer: "a",
      newWords: 5,
      options: [
        ["a", "Маленькая машина увозит шкаф, стол и стулья, водитель помогает, а Анна запирает старую дверь.", "", ""],
        ["b", "Шкаф легко выносят через широкую дверь.", "Es pesado y pasa con dificultad por un pasillo estrecho.", "It is heavy and goes through a narrow corridor with difficulty."],
        ["c", "Матрас выносят первым, а шкаф последним.", "El armario sale primero y el colchón se deja para el final.", "The wardrobe goes first and the mattress is left for last."],
        ["d", "Водитель только смотрит и ничего не делает.", "El conductor ayuda y cuenta las cosas.", "The driver helps and counts the things."],
        ["e", "Анна оставляет дверь открытой.", "Cierra la puerta vieja con llave.", "She locks the old door with a key."]
      ]
    },
    {
      answer: "e",
      newWords: 5,
      options: [
        ["a", "В доме есть лифт, и квартира на первом этаже.", "Está en el tercer piso y no hay ascensor.", "It is on the third floor and there is no lift."],
        ["b", "Окно смотрит на улицу, а не во двор.", "La ventana da a un patio donde juegan los niños.", "The window overlooks a courtyard where children play."],
        ["c", "Стол они ставят у двери, а шкаф у окна.", "El armario va junto a la pared y la mesa junto a la ventana.", "The wardrobe goes along the wall and the table by the window."],
        ["d", "В кухне слишком мало места для посуды.", "Hay poco espacio, pero todo cabe.", "There is little space, but everything fits."],
        ["e", "Квартира без лифта находится на третьем этаже, коробки ждут у двери, а шкаф они ставят вдоль стены.", "", ""]
      ]
    },
    {
      answer: "b",
      newWords: 4,
      options: [
        ["a", "Мария приходит без ничего и сразу уходит.", "Llega con una bolsa, ofrece ayuda y se queda.", "She arrives with a bag, offers help and stays."],
        ["b", "Мария приносит полотенца и чай, помогает разобрать посуду, а скатерть Анна находит под матрасом.", "", ""],
        ["c", "Сначала они ставят книги, а посуду оставляют.", "María propone ocuparse primero de la vajilla.", "Maria suggests dealing with the dishes first."],
        ["d", "Дмитрий моет чашки, а Мария их ломает.", "María lava las tazas y Anna las coloca.", "Maria washes the cups and Anna puts them away."],
        ["e", "Скатерть выбрасывают, потому что она плохая.", "La encuentran bajo el colchón y la guardan.", "They find it under the mattress and keep it."]
      ]
    },
    {
      answer: "d",
      newWords: 4,
      options: [
        ["a", "Полка нужна для старых газет, а не для лампы.", "Allí irán la lámpara y los cuadernos.", "The lamp and the notebooks will go there."],
        ["b", "Анна вешает фотографии в коридоре.", "Las cuelga sobre la cama.", "She hangs them above the bed."],
        ["c", "Ковёр выбрасывают, потому что он плохой.", "Todavía es bueno y lo extienden junto a la puerta.", "It is still good and they spread it by the door."],
        ["d", "Дмитрий прикрепляет полку для лампы, Анна вешает фотографии над кроватью, а ковёр лежит у двери.", "", ""],
        ["e", "В комнате остаётся много пустых коробок.", "Solo queda una caja en el suelo.", "Only one box is left on the floor."]
      ]
    },
    {
      answer: "c",
      newWords: 5,
      options: [
        ["a", "Ужин проходит в старой квартире.", "Es la primera cena en el piso nuevo.", "It is the first dinner in the new flat."],
        ["b", "Мария приносит только чай, супа нет.", "Trae sopa y pan para la cena.", "She brings soup and bread for dinner."],
        ["c", "Мария приносит суп и хлеб, они садятся у окна, говорят о старой квартире и ужин кончается поздно.", "", ""],
        ["d", "Они молчат весь вечер и быстро уходят.", "Comen, hablan y se ríen hasta tarde.", "They eat, talk and laugh until late."],
        ["e", "Дмитрий везёт коробки в подвал сегодня же.", "Lo hará mañana, no hoy.", "He will do it tomorrow, not today."]
      ]
    }
  ],
  finals: [
    {
      ru: "Куда переезжают Анна и Дмитрий?",
      es: "¿Adónde se mudan Anna y Dmitry?",
      en: "Where are Anna and Dmitry moving to?",
      evidence: ["s01"],
      answer: "b",
      trap: "lugar",
      newWords: 3,
      options: [
        ["a", "В большой дом за городом.", "Es un piso pequeño, no una casa grande.", "It is a small flat, not a big house."],
        ["b", "Сегодня Анна и Дмитрий оставляют прежний дом и переходят в небольшую квартиру вместе с вещами.", "", ""],
        ["c", "В гостиницу на одну неделю.", "Se mudan a un piso, no a un hotel.", "They are moving to a flat, not a hotel."],
        ["d", "К Марии, в её квартиру.", "María viene a ayudar; no es su casa.", "Maria comes to help; it is not her home."],
        ["e", "Остаются в старой квартире.", "El texto dice que se mudan hoy mismo.", "The text says they are moving today."]
      ]
    },
    {
      ru: "Что Дмитрий делает с книгами перед переездом?",
      es: "¿Qué hace Dmitry con los libros antes de la mudanza?",
      en: "What does Dmitry do with the books before the move?",
      evidence: ["s02", "s06", "s07"],
      answer: "d",
      trap: "persona",
      newWords: 3,
      options: [
        ["a", "Он выбрасывает книги в мусор.", "Las guarda en cajas, no las tira.", "He puts them in boxes, not in the bin."],
        ["b", "Он оставляет книги на старой полке.", "Ya las ha metido en dos cajas.", "He has already put them into two boxes."],
        ["c", "Анна одна пакует посуду, Дмитрий не помогает.", "Dmitry prepara los libros y sella una caja.", "Dmitry packs the books and seals a box."],
        ["d", "Дмитрий складывает книги в коробки, Анна их подписывает, а одну он заклеивает лентой.", "", ""],
        ["e", "Он кладёт книги в старый чемодан.", "Usa cajas de cartón, no una maleta.", "He uses cardboard boxes, not a suitcase."]
      ]
    },
    {
      ru: "Как Анна подписывает коробки с вещами?",
      es: "¿Cómo etiqueta Anna las cajas con sus cosas?",
      en: "How does Anna label the boxes with their things?",
      evidence: ["s05", "s06"],
      answer: "a",
      trap: "palabra",
      newWords: 3,
      options: [
        ["a", "На коробках она пишет слова «книги» и «посуда», чтобы потом ничего не перепутать.", "", ""],
        ["b", "Она пишет только слово «посуда».", "Escribe las dos etiquetas, no solo una.", "She writes both labels, not just one."],
        ["c", "Она рисует цветы на коробках.", "Escribe palabras con letras grandes.", "She writes words in large letters."],
        ["d", "Она не подписывает ничего.", "Dmitry le pide que escriba las etiquetas y ella lo hace.", "Dmitry asks her to write the labels and she does."],
        ["e", "Подписи делает водитель.", "Las escribe Anna antes de la llegada del coche.", "Anna writes them before the van arrives."]
      ]
    },
    {
      ru: "Какую вещь выносят первой?",
      es: "¿Qué objeto sacan primero?",
      en: "Which item do they carry out first?",
      evidence: ["s09", "s10", "s12"],
      answer: "c",
      trap: "tiempo",
      newWords: 4,
      options: [
        ["a", "Сначала выносят матрас.", "El colchón se deja para el final.", "The mattress is left for last."],
        ["b", "Первым несут стол.", "Primero sacan el armario pesado.", "They first take out the heavy wardrobe."],
        ["c", "Сначала выносят тяжёлый шкаф, и он с трудом проходит через узкий коридор к машине.", "", ""],
        ["d", "Шкаф выносят легко, потому что он лёгкий.", "Es pesado y pasa con dificultad.", "It is heavy and goes through with difficulty."],
        ["e", "Сначала выносят посуду.", "La vajilla sigue en la mesa al principio.", "The dishes are still on the table at first."]
      ]
    },
    {
      ru: "На каком этаже находится новая квартира?",
      es: "¿En qué piso está el nuevo apartamento?",
      en: "Which floor is the new flat on?",
      evidence: ["s15", "s17"],
      answer: "e",
      trap: "numero",
      newWords: 4,
      options: [
        ["a", "На первом этаже, с лифтом.", "Está en el tercer piso y no hay ascensor.", "It is on the third floor and there is no lift."],
        ["b", "На втором этаже.", "El texto dice el tercero.", "The text says the third."],
        ["c", "На четвёртом этаже.", "No es el cuarto, es el tercero.", "It is not the fourth, it is the third."],
        ["d", "В подвале.", "El sótano se menciona para las cajas, no para el piso.", "The basement is mentioned for the boxes, not for the flat."],
        ["e", "Новая квартира расположена на третьем этаже, лифта нет, поэтому вещи поднимают пешком вместе с водителем.", "", ""]
      ]
    },
    {
      ru: "Куда выходит окно новой квартиры?",
      es: "¿A dónde da la ventana del nuevo piso?",
      en: "What does the window of the new flat overlook?",
      evidence: ["s18", "s20"],
      answer: "b",
      trap: "lugar",
      newWords: 3,
      options: [
        ["a", "Окно выходит на улицу.", "Da a un patio, no a la calle.", "It overlooks a courtyard, not the street."],
        ["b", "Во дворе, где играют дети, находится окно, а в комнате светло, хотя она небольшая.", "", ""],
        ["c", "Окно смотрит в подвал.", "El texto habla de un patio con niños.", "The text speaks of a courtyard with children."],
        ["d", "Окна нет, комната тёмная.", "Hay una ventana y la habitación es luminosa.", "There is a window and the room is bright."],
        ["e", "Окно выходит в соседний подъезд.", "No se menciona otro portal.", "No other entrance is mentioned."]
      ]
    },
    {
      ru: "Кто приходит помочь с переездом?",
      es: "¿Quién viene a ayudar con la mudanza?",
      en: "Who comes to help with the move?",
      evidence: ["s25", "s26", "s27"],
      answer: "d",
      trap: "persona",
      newWords: 4,
      options: [
        ["a", "Сосед сверху.", "Es María quien llega con una bolsa.", "It is Maria who arrives with a bag."],
        ["b", "Бабушка Анны.", "No aparece ninguna abuela en esta historia.", "No grandmother appears in this story."],
        ["c", "Библиотекарь.", "Ese personaje pertenece a otro relato.", "That character belongs to another story."],
        ["d", "Мария приходит с сумкой и приносит чистые полотенца и чай, пока они ищут кухонные вещи.", "", ""],
        ["e", "Никто, они одни.", "María ofrece su ayuda y se queda ordenando.", "Maria offers help and stays to tidy up."]
      ]
    },
    {
      ru: "С чего Мария советует начать уборку?",
      es: "¿Por qué aconseja María empezar a ordenar?",
      en: "What does Maria advise them to start sorting first?",
      evidence: ["s28", "s29"],
      answer: "a",
      trap: "tiempo",
      newWords: 4,
      options: [
        ["a", "Мария предлагает сначала разложить посуду, а книги Дмитрий поставит позже на нижнюю полку.", "", ""],
        ["b", "Сначала книги, а посуду потом.", "Al revés: primero la vajilla y después los libros.", "The other way round: first the dishes, then the books."],
        ["c", "Сначала ковёр.", "La alfombra se decide más tarde, junto a la puerta.", "The rug is dealt with later, by the door."],
        ["d", "Сначала фотографии.", "Las fotos se cuelgan en la quinta parte.", "The photos are hung in the fifth part."],
        ["e", "Она не даёт никаких советов.", "Propone un orden claro para el trabajo.", "She suggests a clear order for the work."]
      ]
    },
    {
      ru: "Куда Дмитрий ставит книги?",
      es: "¿Dónde coloca Dmitry los libros?",
      en: "Where does Dmitry put the books?",
      evidence: ["s29", "s30"],
      answer: "c",
      trap: "lugar",
      newWords: 4,
      options: [
        ["a", "На верхней полке.", "Elige la inferior, no la superior.", "He chooses the lower shelf, not the upper one."],
        ["b", "В синей коробке под матрасом.", "Allí estaba el mantel, no los libros.", "That is where the tablecloth was, not the books."],
        ["c", "Для книг Дмитрий выбирает нижнюю полку и справляется с этим быстро, пока Мария моет чашки.", "", ""],
        ["d", "В старом шкафу в коридоре.", "Los libros van al estante bajo de la nueva casa.", "The books go on the low shelf in the new flat."],
        ["e", "На столе у окна.", "La mesa quedará junto a la ventana, pero los libros van al estante.", "The table will be by the window, but the books go on the shelf."]
      ]
    },
    {
      ru: "Где Анна нашла скатерть?",
      es: "¿Dónde encontró Anna el mantel?",
      en: "Where did Anna find the tablecloth?",
      evidence: ["s31", "s32"],
      answer: "b",
      trap: "lugar",
      newWords: 3,
      options: [
        ["a", "В синей коробке.", "María pensaba que estaba allí, pero no.", "Maria thought it was there, but it was not."],
        ["b", "Скатерть лежала под матрасом в новой комнате, хотя Мария сначала искала её в синей коробке.", "", ""],
        ["c", "В старом чемодане.", "No hay ningún maleta en la escena.", "There is no suitcase in the scene."],
        ["d", "На кухонном столе.", "La encontraron bajo el colchón.", "They found it under the mattress."],
        ["e", "Она не нашла скатерть.", "Anna dice que la encontró y la muestra.", "Anna says she found it and shows it."]
      ]
    },
    {
      ru: "Для чего Дмитрий прибивает полку?",
      es: "¿Para qué clava Dmitry el estante?",
      en: "What does Dmitry put the shelf up for?",
      evidence: ["s33", "s34"],
      answer: "e",
      trap: "persona",
      newWords: 4,
      options: [
        ["a", "Для старых газет.", "Será para la lámpara y los cuadernos.", "It will be for the lamp and the notebooks."],
        ["b", "Для посуды.", "La vajilla ya está ordenada en la cocina.", "The dishes are already sorted in the kitchen."],
        ["c", "Он снимает полку со стены.", "La está colocando sobre la mesa.", "He is putting it up above the table."],
        ["d", "Полка стоит на полу.", "Está fijada encima de la mesa.", "It is fixed above the table."],
        ["e", "Полка нужна Дмитрию для лампы и тетрадей, и он прикрепляет её над столом.", "", ""]
      ]
    },
    {
      ru: "Что Дмитрий собирается сделать завтра?",
      es: "¿Qué piensa hacer Dmitry mañana?",
      en: "What does Dmitry plan to do tomorrow?",
      evidence: ["s46", "s48"],
      answer: "a",
      trap: "tiempo",
      newWords: 4,
      options: [
        ["a", "Завтра Дмитрий отвезёт оставшиеся коробки в подвал, а сегодня ужин в новой квартире заканчивается.", "", ""],
        ["b", "Он завтра же переезжает обратно.", "La mudanza ya se ha hecho; mañana lleva cajas al sótano.", "The move is done; tomorrow he takes boxes to the basement."],
        ["c", "Он отвезёт коробки в библиотеку.", "Las llevará al sótano, no a la biblioteca.", "He will take them to the basement, not the library."],
        ["d", "Он завтра повесит список на дверь.", "Eso lo hará Anna; Dmitry llevará las cajas.", "Anna will do that; Dmitry will take the boxes."],
        ["e", "Он не планирует ничего.", "Dice claramente lo que hará mañana.", "He clearly says what he will do tomorrow."]
      ]
    }
  ]
});
