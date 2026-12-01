// B1 · Соседи: relación con los vecinos, ruido, ayuda mutua, fiesta en el patio
// y una discusión resuelta, como relato continuo inspirado en el libro.

import { buildV3Context } from "../escucha-v3-builder";

export const B1_SEDEDI = buildV3Context({
  id: "b1-sosedi",
  level: "B1",
  labelRu: "Соседи",
  title: ["Los vecinos", "The neighbours"],
  description: [
    "Anna y Dmitry apenas conocen a sus vecinos; el ruido de un piso superior, una fiesta en el patio y un malentendido sobre la basura acabarán acercándolos a María.",
    "Anna and Dmitry hardly know their neighbours; noise from upstairs, a party in the courtyard and a misunderstanding about rubbish will bring them closer to Maria."
  ],
  requires: ["b1-remont"],
  sourceLabel: "PDF de Sputnik",
  sourceReference: "Unidad «Соседи» y vida en la ciudad, ampliadas como relato original",
  story: [
    ["s01", "narrator", "Анна и Дмитрий недавно переехали и пока почти не знают соседей."],
    ["s02", "anna", "В подъезде всё время кто-то шумит."],
    ["s03", "dmitry", "Наверное, сверху сейчас ремонт."],
    ["s04", "narrator", "Утром они встречают Марию, которая живёт напротив."],
    ["s05", "maria", "Здравствуйте, я Мария, мы соседи уже два года."],
    ["s06", "anna", "Приятно познакомиться, мы тут с Дмитрием с прошлого месяца."],
    ["s07", "dmitry", "Извините, а у вас тоже слышно музыку по вечерам?"],
    ["s08", "maria", "Да, иногда сосед сверху включает её очень громко."],

    ["s09", "narrator", "Вечером музыка из квартиры сверху мешает Анне читать."],
    ["s10", "anna", "Я не могу сосредоточиться, уже одиннадцать часов."],
    ["s11", "dmitry", "Пойдём поговорим спокойно, без ссоры."],
    ["s12", "narrator", "Они поднимаются на этаж выше и стучат в дверь."],
    ["s13", "narrator", "Открывает молодой человек с наушниками в руках."],
    ["s14", "dmitry", "Здравствуйте, у нас вопрос по поводу музыки."],
    ["s15", "anna", "Мы не против музыки, но после одиннадцати шум мешает."],
    ["s16", "narrator", "Сосед извиняется и обещает выключить звук."],

    ["s17", "narrator", "На следующий день Мария просит Анну о помощи."],
    ["s18", "maria", "Мне нужно уйти, а за котом присмотреть некому."],
    ["s19", "anna", "Конечно, я загляну к вам после работы."],
    ["s20", "dmitry", "Я тоже помогу, если понадобится что-то тяжёлое."],
    ["s21", "narrator", "Мария уходит, а Анна кормит кота и поливает цветы."],
    ["s22", "maria", "Спасибо, вы очень выручили меня."],
    ["s23", "anna", "Мы соседи, поэтому помогать друг другу нормально."],
    ["s24", "narrator", "Вечером соседи уже разговаривают как старые знакомые."],

    ["s25", "narrator", "В субботу во дворе собирается небольшой праздник."],
    ["s26", "maria", "Мы решили поставить стол и угостить всех соседей."],
    ["s27", "dmitry", "Я принесу стулья и помогу надуть шары."],
    ["s28", "anna", "А я испеку пирог для детей."],
    ["s29", "narrator", "Сосед сверху приходит с гитарой и играет тихую музыку."],
    ["s30", "maria", "Спасибо, что уважаете наш покой."],
    ["s31", "narrator", "Дети играют, взрослые разговаривают, никто не спорит."],
    ["s32", "dmitry", "Такой двор делает дом настоящим домом."],

    ["s33", "narrator", "После праздника остаётся много мусора на газоне."],
    ["s34", "anna", "Кто-то оставил бутылки прямо на траве."],
    ["s35", "dmitry", "Я думал, убирать будет дворник, как обычно."],
    ["s36", "maria", "Но дворник приходит только в понедельник."],
    ["s37", "narrator", "Между Дмитрием и одним соседом возникает спор."],
    ["s38", "dmitry", "Давайте не спорить, я сам всё соберу."],
    ["s39", "anna", "Я помогу, и мы разберёмся без ссоры."],
    ["s40", "narrator", "Через полчаса газон снова чистый, а спор забыт."],

    ["s41", "narrator", "Сосед, который спорил, подходит к Дмитрию."],
    ["s42", "narrator", "Он признаёт, что был неправ, и протягивает руку."],
    ["s43", "dmitry", "Ничего, главное, что мы поняли друг друга."],
    ["s44", "maria", "А в понедельник мы все вместе отнесли мусор."],
    ["s45", "anna", "Теперь мы знаем, как важны хорошие соседи."],
    ["s46", "narrator", "Анна оставляет Марии записку с телефоном."],
    ["s47", "narrator", "Вечером в подъезде снова тихо и спокойно."],
    ["s48", "narrator", "Анна и Дмитрий рады, что спор закончился миром."]
  ],
  parts: [
    ["Parte 1 · Los nuevos vecinos", "Part 1 · The new neighbours"],
    ["Parte 2 · El ruido", "Part 2 · The noise"],
    ["Parte 3 · Ayuda mutua", "Part 3 · Mutual help"],
    ["Parte 4 · Fiesta en el patio", "Part 4 · Courtyard party"],
    ["Parte 5 · La discusión", "Part 5 · The argument"],
    ["Parte 6 · La reconciliación", "Part 6 · The reconciliation"]
  ],
  partExercises: [
    {
      answer: "b",
      newWords: 4,
      options: [
        ["a", "Они давно дружат со всеми соседями.", "Llevan solo un mes allí y apenas los conocen.", "They have lived there only a month and hardly know them."],
        ["b", "После переезда Анна и Дмитрий знакомятся с соседкой Марией и узнают, что по вечерам кто-то громко включает музыку в соседней квартире.", "", ""],
        ["c", "Мария работает дворником.", "Es vecina del portal de enfrente.", "She is a neighbour from the opposite flat."],
        ["d", "В подъезде всегда тихо.", "Anna se queja del ruido constante.", "Anna complains about constant noise."],
        ["e", "Дмитрий делает ремонт сверху.", "Piensa que quizá hay una reforma arriba.", "He thinks there may be a renovation upstairs."]
      ]
    },
    {
      answer: "a",
      newWords: 4,
      options: [
        ["a", "Музыка мешает Анне читать после одиннадцати, поэтому супруги поднимаются и просят соседа сделать звук тише без ссоры и громких слов.", "", ""],
        ["b", "Анна сама включает музыку громко.", "Es la queja la que procede de Anna.", "It is Anna who makes the complaint."],
        ["c", "Они звонят в полицию.", "Suben a hablar personalmente.", "They go upstairs to talk in person."],
        ["d", "Сосед не открывает дверь.", "Un joven con auriculares les abre.", "A young man with headphones opens the door."],
        ["e", "Спор продолжается до утра.", "El vecino se disculpa y promete callar la música.", "The neighbour apologises and promises to turn the music down."]
      ]
    },
    {
      answer: "d",
      newWords: 4,
      options: [
        ["a", "Анна не помогает Марии.", "Le promete ir después del trabajo.", "She promises to come after work."],
        ["b", "Дмитрий уезжает по делам.", "Se ofrece a ayudar con lo pesado.", "He offers to help with heavy things."],
        ["c", "Мария оставляет кота у Анны навсегда.", "Solo pide que lo cuide mientras falta.", "She only asks her to look after it while she is away."],
        ["d", "Пока Мария уходит по делам, Анна присматривает за её котом и поливает цветы, а Дмитрий готов помочь с тяжёлым.", "", ""],
        ["e", "Соседи по-прежнему не разговаривают.", "Al atardecer ya charlan como viejos conocidos.", "By evening they chat like old acquaintances."]
      ]
    },
    {
      answer: "c",
      newWords: 4,
      options: [
        ["a", "Праздник проходит в квартире Анны.", "Se celebra en el patio.", "It is held in the courtyard."],
        ["b", "Дмитрий приносит пирог.", "Anna hornea el pastel y Dmitry lleva sillas.", "Anna bakes the cake and Dmitry brings chairs."],
        ["c", "Во дворе соседи ставят стол, пекут пирог и слушают тихую гитару, помогая друг другу с стульями и шарами для детей.", "", ""],
        ["d", "Сосед сверху играет очень громко.", "Toca una música tranquila y todos se lo agradecen.", "He plays quiet music and everyone thanks him."],
        ["e", "Дети ссорятся и уходят.", "Los niños juegan y los adultos conversan sin discutir.", "The children play and the adults talk without arguing."]
      ]
    },
    {
      answer: "e",
      newWords: 4,
      options: [
        ["a", "Мусор убирает дворник сразу после обеда.", "El conserje viene solo el lunes.", "The janitor comes only on Monday."],
        ["b", "Спор возникает из-за музыки.", "Esta vez es por las botellas en el césped.", "This time it is about the bottles on the grass."],
        ["c", "Дмитрий отказывается убирать.", "Dice que lo recogerá él mismo.", "He says he will pick it up himself."],
        ["d", "Анна уходит домой и не помогает.", "Anna se ofrece a ayudar y lo hacen entre los dos.", "Anna offers to help and they do it together."],
        ["e", "Спор о мусоре на газоне заканчивается тем, что Дмитрий и Анна сами всё убирают, не дожидаясь дворника в понедельник утром.", "", ""]
      ]
    },
    {
      answer: "a",
      newWords: 4,
      options: [
        ["a", "После уборки сосед извиняется и протягивает руку, а Анна оставляет Марии записку с телефоном на случай новой просьбы о помощи.", "", ""],
        ["b", "Сосед уезжает и больше не возвращается.", "Vuelve a hablar con Dmitry y se disculpa.", "He comes back to talk to Dmitry and apologises."],
        ["c", "В подъезде снова громко играет музыка.", "Por la tarde vuelve a haber silencio.", "In the evening it is quiet again."],
        ["d", "Мария сердится на Анну.", "Al contrario, recibe su número de teléfono.", "On the contrary, she receives her phone number."],
        ["e", "Спор так и не закончился.", "Termina en paz, y ambos están contentos.", "It ends peacefully and both are glad."]
      ]
    }
  ],
  finals: [
    {
      ru: "Как долго Анна и Дмитрий живут в новом доме?",
      es: "¿Desde cuándo viven Anna y Dmitry en su nueva casa?",
      en: "How long have Anna and Dmitry lived in their new home?",
      evidence: ["s01", "s06"],
      answer: "b",
      trap: "tiempo",
      newWords: 4,
      options: [
        ["a", "Два года.", "Ese es el tiempo que lleva María allí.", "That is how long Maria has lived there."],
        ["b", "Они переехали совсем недавно, около месяца назад, и пока знакомятся только с теми соседями, которые живут в том же подъезде.", "", ""],
        ["c", "Несколько лет.", "Se dice que es desde el mes pasado.", "It says since last month."],
        ["d", "Один день.", "Un mes, no un día.", "A month, not a day."],
        ["e", "Они родились в этом доме.", "Se mudaron hace poco.", "They moved in not long ago."]
      ]
    },
    {
      ru: "Кто живёт напротив?",
      es: "¿Quién vive enfrente?",
      en: "Who lives opposite?",
      evidence: ["s04", "s05"],
      answer: "a",
      trap: "persona",
      newWords: 3,
      options: [
        ["a", "Напротив живёт Мария, она уже два года соседка Анны и Дмитрия и первой знакомится с ними утром на лестнице.", "", ""],
        ["b", "Молодой человек с наушниками.", "Él vive encima y aparece por la noche.", "He lives upstairs and appears at night."],
        ["c", "Дворник.", "El conserje no vive allí.", "The janitor does not live there."],
        ["d", "Никто, квартира пустая.", "María dice vivir enfrente desde hace dos años.", "Maria says she has lived opposite for two years."],
        ["e", "Бабушка Анны.", "No aparece en esta historia.", "She does not appear in this story."]
      ]
    },
    {
      ru: "Что мешает Анне вечером читать?",
      es: "¿Qué impide leer a Anna por la tarde?",
      en: "What stops Anna from reading in the evening?",
      evidence: ["s08", "s09", "s10"],
      answer: "c",
      trap: "palabra",
      newWords: 4,
      options: [
        ["a", "Шум ремонта в подъезде.", "Es música, no una reforma.", "It is music, not a renovation."],
        ["b", "Тёмный свет в комнате.", "No se menciona la luz.", "No light is mentioned."],
        ["c", "По вечерам из соседней квартиры слышна громкая музыка, и Анна не может спокойно читать уже после одиннадцати часов в своей комнате.", "", ""],
        ["d", "Телефон Дмитрия.", "El teléfono no interviene.", "The phone is not involved."],
        ["e", "Голоса детей во дворе.", "Los niños aparecen el sábado.", "The children appear on Saturday."]
      ]
    },
    {
      ru: "Как они просят соседа выключить музыку?",
      es: "¿Cómo le piden al vecino que apague la música?",
      en: "How do they ask the neighbour to turn off the music?",
      evidence: ["s11", "s12", "s14"],
      answer: "d",
      trap: "direccion",
      newWords: 4,
      options: [
        ["a", "Они пишут ему письмо.", "Suben personalmente a hablar.", "They go upstairs to talk in person."],
        ["b", "Звонят дворнику.", "Recurren al vecino directamente.", "They approach the neighbour directly."],
        ["c", "Они кричат из окна.", "Dmitry propone hablar sin discusión.", "Dmitry suggests talking without an argument."],
        ["d", "Вместо того чтобы сердиться, они поднимаются на этаж выше, стучат в дверь и спокойно объясняют просьбу после одиннадцати часов вечера.", "", ""],
        ["e", "Мария говорит с ним за них.", "Maria solo confirma que también oye la música.", "Maria only confirms she hears the music too."]
      ]
    },
    {
      ru: "Кто открывает им дверь?",
      es: "¿Quién les abre la puerta?",
      en: "Who opens the door for them?",
      evidence: ["s13", "s16"],
      answer: "c",
      trap: "persona",
      newWords: 3,
      options: [
        ["a", "Мария.", "Ella vive enfrente, no arriba.", "She lives opposite, not upstairs."],
        ["b", "Дворник.", "El conserje aparece solo el lunes.", "The janitor only appears on Monday."],
        ["c", "Дверь открывает молодой человек с наушниками в руках; он сразу извиняется и обещает выключить музыку уже через несколько минут.", "", ""],
        ["d", "Никто, дверь была открыта.", "Alguien sale a recibirlos.", "Someone comes to the door."],
        ["e", "Соседка с котом.", "El gato está en casa de María.", "The cat is at Maria's home."]
      ]
    },
    {
      ru: "О чём просит Мария Анну?",
      es: "¿Qué les pide María a Anna?",
      en: "What does Maria ask Anna to do?",
      evidence: ["s17", "s18", "s21"],
      answer: "a",
      trap: "palabra",
      newWords: 4,
      options: [
        ["a", "Мария уходит по делам и просит Анну присмотреть за котом, а также поливать цветы, пока её нет дома до самого вечера.", "", ""],
        ["b", "Купить продукты.", "Pide cuidar al gato y las plantas.", "She asks her to look after the cat and plants."],
        ["c", "Покрасить квартиру.", "Ese era otro contexto del curso.", "That belonged to another unit."],
        ["d", "Принести стулья во двор.", "Dmitry lleva las sillas a la fiesta.", "Dmitry brings the chairs to the party."],
        ["e", "Ни о чём, у неё всё хорошо.", "Sí hace una petición concreta.", "She does make a specific request."]
      ]
    },
    {
      ru: "Что говорит Дмитрий, когда нужна помощь?",
      es: "¿Qué dice Dmitry cuando se necesita ayuda?",
      en: "What does Dmitry say when help is needed?",
      evidence: ["s20", "s27"],
      answer: "e",
      trap: "persona",
      newWords: 4,
      options: [
        ["a", "Что он слишком занят.", "Se ofrece a echar una mano.", "He offers to lend a hand."],
        ["b", "Что нужно позвонить мастеру.", "El maestro aparece en otra unidad.", "The master belongs to another unit."],
        ["c", "Что Мария должна сделать всё сама.", "Él también se ofrece a ayudar.", "He also offers to help."],
        ["d", "Что он не умеет поднимать вещи.", "Dice que ayudará con lo pesado.", "He says he will help with heavy things."],
        ["e", "Дмитрий говорит, что тоже поможет, если потребуется поднять что-то тяжёлое, и держит слово во время праздника со стульями и шарами.", "", ""]
      ]
    },
    {
      ru: "Что Анна готовит для праздника?",
      es: "¿Qué prepara Anna para la fiesta?",
      en: "What does Anna prepare for the party?",
      evidence: ["s25", "s28"],
      answer: "b",
      trap: "palabra",
      newWords: 3,
      options: [
        ["a", "Стулья.", "Los trae Dmitry.", "Dmitry brings them."],
        ["b", "Анна печёт пирог для детей, а Мария ставит стол во дворе и угощает всех соседей в субботу после обеда.", "", ""],
        ["c", "Гитару.", "La trae el vecino de arriba.", "The upstairs neighbour brings it."],
        ["d", "Шары.", "Dmitry ayuda a inflarlos.", "Dmitry helps inflate them."],
        ["e", "Мусорные пакеты.", "Los usa después de la fiesta para recoger.", "She uses them after the party to clean up."]
      ]
    },
    {
      ru: "Кто играет на гитаре во дворе?",
      es: "¿Quién toca la guitarra en el patio?",
      en: "Who plays the guitar in the courtyard?",
      evidence: ["s29", "s30"],
      answer: "c",
      trap: "persona",
      newWords: 4,
      options: [
        ["a", "Дмитрий.", "Él lleva las sillas y los globos.", "He brings the chairs and balloons."],
        ["b", "Мария.", "Ella da las gracias por la música.", "She thanks everyone for the music."],
        ["c", "Сосед, который раньше включал музыку громко, приходит с гитарой и играет тихо, за что его благодарят все собравшиеся во дворе.", "", ""],
        ["d", "Никто, гитары не было.", "El texto dice lo contrario.", "The text says the opposite."],
        ["e", "Один из детей.", "Los niños solo juegan.", "The children only play."]
      ]
    },
    {
      ru: "Почему возникает спор после праздника?",
      es: "¿Por qué surge la discusión después de la fiesta?",
      en: "Why does the argument arise after the party?",
      evidence: ["s33", "s34", "s35"],
      answer: "a",
      trap: "caso",
      newWords: 4,
      options: [
        ["a", "После праздника на газоне остаются бутылки, и спор начинается из-за того, кто должен их убрать до прихода дворника в понедельник.", "", ""],
        ["b", "Из-за громкой музыки.", "La música ya se había apagado.", "The music had already been turned off."],
        ["c", "Из-за пирога.", "El pastel se comparte sin problema.", "The cake is shared without problem."],
        ["d", "Из-за велосипеда.", "No hay bicicleta en este relato.", "There is no bicycle in this story."],
        ["e", "Спора не было.", "Dmitry y un vecino discuten.", "Dmitry and a neighbour argue."]
      ]
    },
    {
      ru: "Когда приходит дворник?",
      es: "¿Cuándo viene el conserje?",
      en: "When does the janitor come?",
      evidence: ["s35", "s36", "s44"],
      answer: "d",
      trap: "tiempo",
      newWords: 4,
      options: [
        ["a", "Каждый день после обеда.", "Viene solo el lunes.", "He comes only on Monday."],
        ["b", "В субботу вечером.", "El sábado es la fiesta.", "Saturday is the party day."],
        ["c", "В воскресенье утром.", "El domingo no se menciona.", "Sunday is not mentioned."],
        ["d", "Дворник приходит только в понедельник, поэтому соседи не ждут его и убирают газон сами ещё до вечерней прогулки с Дмитрием.", "", ""],
        ["e", "Он уже убрал всё в пятницу.", "El lunes recogen la basura entre todos.", "On Monday they take the rubbish together."]
      ]
    },
    {
      ru: "Чем заканчивается спор?",
      es: "¿Cómo termina la discusión?",
      en: "How does the argument end?",
      evidence: ["s41", "s42", "s47"],
      answer: "b",
      trap: "palabra",
      newWords: 4,
      options: [
        ["a", "Они больше не разговаривают.", "Al contrario, se reconcilian.", "On the contrary, they make up."],
        ["b", "Сосед признаёт свою неправоту, протягивает руку Дмитрию, и вечером в подъезде снова тихо и спокойно, чему рады Анна и Мария.", "", ""],
        ["c", "Дворник выгоняет всех.", "El conserje no participa en el desacuerdo.", "The janitor is not part of the disagreement."],
        ["d", "Спор переносится на понедельник.", "Se resuelve el mismo día.", "It is settled the same day."],
        ["e", "Анна уезжает от соседей.", "Anna dice lo importante que es tener buenos vecinos.", "Anna says how important good neighbours are."]
      ]
    }
  ]
});
