// A1 · Космос: monumento a Koroliov, Día de la Cosmonáutica y excursión,
// ampliado desde la unidad de Спутник como historia continua.

import { buildV3Context } from "../escucha-v3-builder";

export const A1_KOSMOS = buildV3Context({
  id: "a1-kosmos",
  level: "A1",
  labelRu: "Космос",
  title: ["Al cosmos", "To space"],
  description: [
    "El doce de abril, Anna y Dmitry visitan el monumento a Koroliov, ven una maqueta de cohete y siguen una excursión.",
    "On April 12, Anna and Dmitry visit the Korolev monument, see a rocket model and follow a guided tour."
  ],
  requires: ["a1-biblioteka"],
  sourceLabel: "PDF de Sputnik",
  sourceReference: "Unidad «Космос» y День космонавтики, ampliadas como relato original",
  story: [
    ["s01", "narrator", "Двенадцатое апреля — День космонавтики."],
    ["s02", "anna", "Мария зовёт нас на экскурсию в парк."],
    ["s03", "dmitry", "Я никогда не видел памятник Королёву."],
    ["s04", "narrator", "Они встречаются у входа в парк в десять часов."],
    ["s05", "maria", "Экскурсия начнётся у большой аллеи."],
    ["s06", "anna", "Смотрите, на клумбе написано «Космос»."],
    ["s07", "dmitry", "Где стоит сам памятник?"],
    ["s08", "maria", "Идите прямо, он у старого фонтана."],

    ["s09", "narrator", "Памятник стоит на высоком постаменте."],
    ["s10", "anna", "Рядом табличка с именем Королёва."],
    ["s11", "dmitry", "Он создал первый спутник и корабль."],
    ["s12", "narrator", "Мария читает даты, написанные на камне."],
    ["s13", "anna", "Какой же он был человек?"],
    ["s14", "maria", "Инженер, который мечтал о полёте в космос."],
    ["s15", "dmitry", "Я слышал это имя в учебнике истории."],
    ["s16", "narrator", "Все трое стоят тихо и смотрят на памятник."],

    ["s17", "narrator", "К группе подходит экскурсовод с флагом."],
    ["s18", "maria", "Это наш экскурсовод, она знает много историй."],
    ["s19", "narrator", "Экскурсовод рассказывает о первом полёте."],
    ["s20", "anna", "Сколько лет было Гагарину в тот день?"],
    ["s21", "maria", "Двадцать семь, говорит экскурсовод."],
    ["s22", "dmitry", "А где был спутник в тот год?"],
    ["s23", "narrator", "В ответе звучит слово «орбита»."],
    ["s24", "anna", "Я записываю новые слова в тетрадь."],

    ["s25", "narrator", "У аллеи стоит макет ракеты в стеклянном павильоне."],
    ["s26", "dmitry", "Какая высокая! Она выше дерева."],
    ["s27", "anna", "На ракете написан номер модели."],
    ["s28", "maria", "Это модель, внутри показывают приборы."],
    ["s29", "narrator", "Экскурсовод открывает дверь и зовёт ближе."],
    ["s30", "dmitry", "Можно войти и посмотреть приборы?"],
    ["s31", "maria", "Да, но нужно снять рюкзак."],
    ["s32", "anna", "Я фотографирую табличку на стенде."],

    ["s33", "narrator", "Группа делает общий снимок у ракеты."],
    ["s34", "dmitry", "Давайте возьмём открытку на память."],
    ["s35", "anna", "На открытке нарисована ракета и спутник."],
    ["s36", "maria", "В киоске продаются книжки о космосе."],
    ["s37", "dmitry", "Я куплю одну для брата."],
    ["s38", "narrator", "На часах половина второго."],
    ["s39", "anna", "Экскурсия закончилась, но я хочу вернуться."],
    ["s40", "maria", "В следующий раз пойдём после библиотеки."],

    ["s41", "narrator", "Они идут к остановке и обсуждают экскурсию."],
    ["s42", "dmitry", "Я понял, почему День космонавтики важный."],
    ["s43", "anna", "Королёв работал, чтобы люди летели в космос."],
    ["s44", "narrator", "Мария держит открытку и улыбается."],
    ["s45", "maria", "В библиотеке есть книга об этом."],
    ["s46", "dmitry", "Завтра возьмём её по карточкам."],
    ["s47", "anna", "Сегодня было как настоящий полёт."],
    ["s48", "narrator", "Домой они возвращаются с новыми словами и идеями."]
  ],
  parts: [
    ["Parte 1 · El doce de abril", "Part 1 · April 12"],
    ["Parte 2 · El monumento", "Part 2 · The monument"],
    ["Parte 3 · La guía", "Part 3 · The guide"],
    ["Parte 4 · La maqueta", "Part 4 · The model"],
    ["Parte 5 · La postal", "Part 5 · The postcard"],
    ["Parte 6 · El regreso", "Part 6 · The way back"]
  ],
  partExercises: [
    {
      answer: "c",
      newWords: 3,
      options: [
        ["a", "Они идут в парк, но экскурсии нет.", "Maria invites them to a guided tour.", "Maria invites them to a guided tour."],
        ["b", "Друзья встречаются в библиотеке.", "They meet at the park entrance.", "They meet at the park entrance."],
        ["c", "Анна и Дмитрий идут на экскурсию в парк в апреле.", "", ""],
        ["d", "Памятник стоит прямо у входа.", "The monument is near the old fountain.", "The monument is near the old fountain."],
        ["e", "Мария опаздывает на встречу.", "They all meet at ten o'clock.", "They all meet at ten o'clock."]
      ]
    },
    {
      answer: "b",
      newWords: 4,
      options: [
        ["a", "На камне написаны только даты.", "There is also a plate with Korolev's name.", "There is also a plate with Korolev's name."],
        ["b", "У памятника они читают табличку и узнают имя конструктора.", "", ""],
        ["c", "Дмитрий не знает этого имени.", "Lo oyó en su libro de historia.", "He heard the name in his history book."],
        ["d", "Мария не смотрит на табличку.", "She reads the dates carved in the stone.", "She reads the dates carved in the stone."],
        ["e", "Памятник стоит низко, без постамента.", "It stands on a tall pedestal.", "It stands on a tall pedestal."]
      ]
    },
    {
      answer: "e",
      newWords: 3,
      options: [
        ["a", "Экскурсовод молчит всю дорогу.", "She tells the group about the first flight.", "She tells the group about the first flight."],
        ["b", "Гагарину было тридцать лет.", "He was twenty-seven.", "He was twenty-seven."],
        ["c", "Анна слушает, но не пишет.", "She writes new words in her notebook.", "She writes new words in her notebook."],
        ["d", "Дмитрий не задаёт вопросов.", "He asks where the satellite was.", "He asks where the satellite was."],
        ["e", "Экскурсовод рассказывает о полёте, а Анна записывает новые слова.", "", ""]
      ]
    },
    {
      answer: "a",
      newWords: 4,
      options: [
        ["a", "У аллеи стоит макет ракеты, и Дмитрий хочет войти.", "", ""],
        ["b", "Макет стоит у старого фонтана.", "That is the monument's place; the model is by the alley.", "That is the monument's place; the model is by the alley."],
        ["c", "В павильоне продают книги.", "They show instruments inside.", "They show instruments inside."],
        ["d", "Рюкзак можно оставить на месте.", "They must take the backpack off.", "They must take the backpack off."],
        ["e", "Анна фотографирует саму ракету.", "She photographs the plate on the stand.", "She photographs the plate on the stand."]
      ]
    },
    {
      answer: "d",
      newWords: 3,
      options: [
        ["a", "Они уходят без открытки.", "Dmitry asks to take a postcard.", "Dmitry asks to take a postcard."],
        ["b", "На открытке нарисован фонтан.", "It shows a rocket and a satellite.", "It shows a rocket and a satellite."],
        ["c", "Книжки продают в библиотеке.", "The kiosk sells books about space.", "The kiosk sells books about space."],
        ["d", "Они делают общий снимок и покупают открытку на память.", "", ""],
        ["e", "Книжку покупают для Анны.", "It is for Dmitry's brother.", "It is for Dmitry's brother."]
      ]
    },
    {
      answer: "b",
      newWords: 4,
      options: [
        ["a", "Дмитрий не понял смысл праздника.", "He says he understood why the day matters.", "He says he understood why the day matters."],
        ["b", "Дмитрий понял, почему день космонавтики важен для людей.", "", ""],
        ["c", "Они возвращаются молча и сердито.", "They discuss the tour and smile.", "They discuss the tour and smile."],
        ["d", "Анна говорит, что полёт был скучный.", "She says it felt like a real flight.", "She says it felt like a real flight."],
        ["e", "Завтра они останутся дома.", "They plan to take a book from the library.", "They plan to take a book from the library."]
      ]
    }
  ],
  finals: [
    {
      ru: "Какой праздник отмечается двенадцатого апреля?",
      es: "¿Qué fiesta se celebra el doce de abril?",
      en: "What holiday is celebrated on April 12?",
      evidence: ["s01"],
      answer: "e",
      trap: "tiempo",
      newWords: 2,
      options: [
        ["a", "День города.", "Es el Día de la Cosmonáutica.", "It is Cosmonautics Day."],
        ["b", "День библиотеки.", "No aparece tal fecha.", "No such date appears."],
        ["c", "Первое мая.", "La fecha es el doce de abril.", "The date is April 12."],
        ["d", "День памяти Королёва.", "El texto habla del Día de la Cosmonáutica.", "The text speaks of Cosmonautics Day."],
        ["e", "Каждый год двенадцатого апреля страна отмечает День космонавтики.", "", ""]
      ]
    },
    {
      ru: "Во сколько встречаются друзья у входа в парк?",
      es: "¿A qué hora se encuentran los amigos en la entrada del parque?",
      en: "What time do the friends meet at the park entrance?",
      evidence: ["s04"],
      answer: "b",
      trap: "tiempo",
      newWords: 2,
      options: [
        ["a", "В девять часов.", "La hora acordada son las diez.", "The agreed time is ten."],
        ["b", "Они договорились встретиться в десять утра у входа.", "", ""],
        ["c", "В одиннадцать.", "Diez de la mañana.", "Ten in the morning."],
        ["d", "В двенадцать.", "No es mediodía.", "It is not noon."],
        ["e", "Вечером.", "Es por la mañana.", "It is in the morning."]
      ]
    },
    {
      ru: "Где стоит памятник Королёву?",
      es: "¿Dónde está el monumento a Koroliov?",
      en: "Where is the Korolev monument?",
      evidence: ["s08"],
      answer: "d",
      trap: "lugar",
      newWords: 3,
      options: [
        ["a", "У входа в парк.", "Allí se encuentran, no está el monumento.", "That is the meeting point, not the monument."],
        ["b", "У читального зала.", "Eso pertenece a la biblioteca.", "That belongs to the library."],
        ["c", "Рядом с магазином.", "La pista es la fuente antigua.", "The clue is the old fountain."],
        ["d", "Монумент находится рядом со старым фонтаном, прямо по аллее.", "", ""],
        ["e", "На клумбе.", "Allí está escrita una palabra, no el monumento.", "A word is written there, not the monument."]
      ]
    },
    {
      ru: "Кем был Королёв?",
      es: "¿Quién era Koroliov?",
      en: "Who was Korolev?",
      evidence: ["s11", "s14"],
      answer: "a",
      trap: "persona",
      newWords: 4,
      options: [
        ["a", "Он был инженером, создавшим спутник и космический корабль.", "", ""],
        ["b", "Лётчиком-космонавтом.", "Fue ingeniero y construyó las naves.", "He was an engineer who built the craft."],
        ["c", "Врачом в поликлинике.", "No tiene relación con la medicina.", "It has nothing to do with medicine."],
        ["d", "Учителем истории.", "Sólo lo mencionan en el libro de historia.", "He is only mentioned in the history book."],
        ["e", "Художником.", "No pintaba, diseñaba cohetes.", "He did not paint; he designed rockets."]
      ]
    },
    {
      ru: "Сколько лет было Гагарину в день полёта?",
      es: "¿Cuántos años tenía Gagarin el día del vuelo?",
      en: "How old was Gagarin on the day of the flight?",
      evidence: ["s20", "s21"],
      answer: "c",
      trap: "numero",
      newWords: 3,
      options: [
        ["a", "Двадцать пять.", "Dice veintisiete.", "She says twenty-seven."],
        ["b", "Тридцать.", "No es treinta.", "It is not thirty."],
        ["c", "Экскурсовод сказала, что ему было двадцать семь лет.", "", ""],
        ["d", "Сорок.", "Esa edad no aparece.", "That age does not appear."],
        ["e", "Двадцать один.", "La cifra correcta es veintisiete.", "The right figure is twenty-seven."]
      ]
    },
    {
      ru: "Какое слово звучит в ответе экскурсовода?",
      es: "¿Qué palabra aparece en la respuesta de la guía?",
      en: "Which word appears in the guide's answer?",
      evidence: ["s22", "s23"],
      answer: "e",
      trap: "palabra",
      newWords: 3,
      options: [
        ["a", "Слово «вокзал».", "La guía dice la palabra orbital.", "The guide says the word for orbit."],
        ["b", "Слово «метро».", "El metro aparece en otra historia.", "The metro appears in another story."],
        ["c", "Слово «хлеб».", "No es una palabra de esta excursión.", "That is not a word from this tour."],
        ["d", "Слово «библиотека».", "La guía no menciona esa palabra.", "The guide does not mention that word."],
        ["e", "В ответе прозвучало слово «орбита», новое для Анны.", "", ""]
      ]
    },
    {
      ru: "Где стоит макет ракеты?",
      es: "¿Dónde está la maqueta de la nave?",
      en: "Where is the rocket model?",
      evidence: ["s25"],
      answer: "b",
      trap: "lugar",
      newWords: 3,
      options: [
        ["a", "Рядом с фонтаном.", "Allí está el monumento.", "That is where the monument stands."],
        ["b", "Макет стоит у аллеи, внутри большого стеклянного павильона.", "", ""],
        ["c", "В библиотеке.", "Está en el parque.", "It is in the park."],
        ["d", "У входа в киоск.", "El quiosco está más adelante.", "The kiosk comes later."],
        ["e", "В клумбе.", "No es un lugar para una maqueta.", "That is not a place for a model."]
      ]
    },
    {
      ru: "Что нужно сделать перед входом в павильон?",
      es: "¿Qué hay que hacer antes de entrar en el pabellón?",
      en: "What must be done before entering the pavilion?",
      evidence: ["s31"],
      answer: "d",
      trap: "palabra",
      newWords: 3,
      options: [
        ["a", "Купить билет.", "No se menciona entrada de pago.", "No paid ticket is mentioned."],
        ["b", "Показать читательский билет.", "Eso es para la biblioteca.", "That is for the library."],
        ["c", "Написать имя в тетради.", "Anna escribe palabras, no su nombre.", "Anna writes words, not her name."],
        ["d", "Перед входом надо снять рюкзак и оставить его.", "", ""],
        ["e", "Фотографировать приборы.", "No es una condición de entrada.", "It is not an entry condition."]
      ]
    },
    {
      ru: "Что нарисовано на открытке?",
      es: "¿Qué aparece dibujado en la postal?",
      en: "What is drawn on the postcard?",
      evidence: ["s35"],
      answer: "a",
      trap: "palabra",
      newWords: 3,
      options: [
        ["a", "На открытке изображены ракета и спутник над землёй.", "", ""],
        ["b", "Памятник Королёву.", "En la postal están la nave y el satélite.", "The card shows the rocket and the satellite."],
        ["c", "Старый фонтан.", "Está en el parque, pero no en la postal.", "It is in the park, not on the card."],
        ["d", "Книга о космосе.", "La venden en el quiosco.", "They sell it at the kiosk."],
        ["e", "Клумба с цветами.", "No aparece en la postal.", "It does not appear on the card."]
      ]
    },
    {
      ru: "Для кого Дмитрий покупает книжку?",
      es: "¿Para quién compra Dmitry un librito?",
      en: "Who is Dmitry buying the little book for?",
      evidence: ["s36", "s37"],
      answer: "c",
      trap: "persona",
      newWords: 3,
      options: [
        ["a", "Для Анны.", "Dice que es para su hermano.", "He says it is for his brother."],
        ["b", "Для Марии.", "Ella sostiene la postal, no el libro.", "She holds the postcard, not the book."],
        ["c", "Он покупает книжку о космосе для своего брата.", "", ""],
        ["d", "Для экскурсовода.", "No mencionan tal regalo.", "No such gift is mentioned."],
        ["e", "Для себя.", "Es un detalle para su hermano.", "It is a gift for his brother."]
      ]
    },
    {
      ru: "Сколько времени показывали часы, когда закончилась экскурсия?",
      es: "¿Qué hora marcaba el reloj cuando terminó la excursión?",
      en: "What time was it when the tour ended?",
      evidence: ["s38", "s39"],
      answer: "e",
      trap: "tiempo",
      newWords: 3,
      options: [
        ["a", "Половина первого.", "Era la una y media.", "It was half past one."],
        ["b", "Ровно час.", "El reloj marca la una y media.", "The clock shows half past one."],
        ["c", "Два часа.", "Todavía no eran las dos.", "It was not yet two."],
        ["d", "Половина третьего.", "Era la una y media.", "It was half past one."],
        ["e", "Была половина второго, когда экскурсия подошла к концу.", "", ""]
      ]
    },
    {
      ru: "С чем они возвращаются домой?",
      es: "¿Con qué vuelven a casa?",
      en: "What do they bring home?",
      evidence: ["s48"],
      answer: "b",
      trap: "palabra",
      newWords: 3,
      options: [
        ["a", "Только открытку.", "También llevan palabras e ideas nuevas.", "They also carry new words and ideas."],
        ["b", "Они уносят домой новые слова и много идей.", "", ""],
        ["c", "Книги из библиотеки.", "Las tomaron el día anterior, no hoy.", "They took them the previous day, not today."],
        ["d", "Рюкзак экскурсовода.", "Dmitry se quitó su propia mochila.", "Dmitry took off his own backpack."],
        ["e", "Ничего.", "El relato dice lo contrario.", "The story says the opposite."]
      ]
    }
  ]
});
