// B2 · Свадьба Чехова: boda secreta, cartas y viaje a Yalta, ampliado desde
// la lectura de Дорога в Россию 3 como historia continua.

import { buildV3Context } from "../escucha-v3-builder";

export const B2_CHEJOV = buildV3Context({
  id: "b2-chekhov",
  level: "B2",
  labelRu: "Свадьба Чехова",
  title: ["La boda de Chejov", "Chekhov's wedding"],
  description: [
    "Anna y Dmitry investigan la boda secreta de Antón Chejov y Olga Knipper, entre cartas, familia y el viaje a Yalta.",
    "Anna and Dmitry investigate the secret wedding of Anton Chekhov and Olga Knipper, among letters, family and the journey to Yalta."
  ],
  requires: ["b2-gorod"],
  sourceLabel: "Дорога в Россию 3",
  sourceReference: "Unidad 2 · Свадьба Чехова, adaptada como relato original",
  story: [
    ["s01", "narrator", "В читальном зале Анна и Дмитрий готовят сообщение о русской литературе."],
    ["s02", "anna", "Я нашла статью о свадьбе Чехова, она была совсем не такой, как у всех."],
    ["s03", "dmitry", "Расскажи, почему её называют необычной?"],
    ["s04", "narrator", "Анна объясняет, что брак остался тайной для большинства друзей."],
    ["s05", "maria", "Ольга Книппер была актрисой, а Чехов врачом и писателем."],
    ["s06", "narrator", "Вера и Надя, сёстры писателя, позже вспомнили тот день в письмах."],
    ["s07", "dmitry", "Значит, театр и медицина встретились в одной семье."],
    ["s08", "narrator", "Мария ставит книгу рядом и просит Анну прочитать дальше."],

    ["s09", "narrator", "В мае 1901 года в Москве состоялась тихая свадьба."],
    ["s10", "anna", "Они просили не сообщать о торжестве даже близким друзьям."],
    ["s11", "narrator", "Венчание прошло в небольшой церкви, без шума и без парадного платья."],
    ["s12", "maria", "Ольга сама шила платье, а Чехов шутил, что боится поздравлений."],
    ["s13", "dmitry", "Почему он избегал внимания? Я думал, он любит весёлые компании."],
    ["s14", "narrator", "Писатель был болен и берёг силы для работы и для дороги."],
    ["s15", "anna", "После венчания они ужинали дома у сестры, а не в ресторане."],
    ["s16", "narrator", "Дмитрий делает пометку: дата свадьбы и имя Ольги."],

    ["s17", "narrator", "Летом Чехов уехал в Ялту, где воздух был мягче и легче."],
    ["s18", "dmitry", "Это не медовый месяц, а лечение и новая пьеса."],
    ["s19", "anna", "Он писал Ольге письма и просил её не беспокоиться о театре."],
    ["s20", "narrator", "В Ялте его ждал дом с террасой и видом на море."],
    ["s21", "maria", "Говорят, он сажал деревья и принимал гостей, даже когда болел."],
    ["s22", "dmitry", "Анна, смотри: здесь указан маршрут поезда из Москвы в Ялту."],
    ["s23", "narrator", "Ольга приезжала из Москвы, где её ждала сцена и репетиции."],
    ["s24", "narrator", "Так началась жизнь между двумя домами и двумя городами."],

    ["s25", "narrator", "В Ялте Чехов работал над пьесой, хотя врачи советовали отдыхать."],
    ["s26", "anna", "В письмах он описывал кухню, самовар и тихие вечера."],
    ["s27", "maria", "Ольга рассказывала о спектаклях, а он отвечал о погоде и саде."],
    ["s28", "dmitry", "Мне удивительно, что разлука не разрушила их союз."],
    ["s29", "narrator", "Они берегли каждую весточку и ждали встречи в Москве или в Крыму."],
    ["s30", "anna", "В Крыму он принимал гостей, среди них были писатели и врачи."],
    ["s31", "narrator", "Однажды к нему приехал Горький и долго сидел на террасе."],
    ["s32", "dmitry", "Значит, дом в Ялте стал и домом, и рабочим столом."],

    ["s33", "narrator", "Анна листает страницу о детстве в Таганроге."],
    ["s34", "anna", "Его отец держал лавку, а мама рассказывала детям истории."],
    ["s35", "maria", "Семья была большая, и старший брат рано почувствовал ответственность."],
    ["s36", "dmitry", "Он учился на врача, но короткие рассказы уже печатали в журналах."],
    ["s37", "narrator", "Позже писатель признавался, что медицина дала ему глаз наблюдателя."],
    ["s38", "anna", "Сестра Надя хранила его письма и потом передала их в архив."],
    ["s39", "narrator", "Дмитрий сравнивает даты: учёба, первые рассказы, свадьба, Ялта."],
    ["s40", "maria", "Получается не просто биография, а история одной очень дружной семьи."],

    ["s41", "narrator", "Последняя пьеса вышла в свет, когда он почти не вставал."],
    ["s42", "dmitry", "Он умер в Германии, но похоронили его в Москве, рядом с театром."],
    ["s43", "anna", "Ольга пережила его на много лет и продолжала играть на сцене."],
    ["s44", "narrator", "В читальном зале тихо, только карандаш скользит по бумаге."],
    ["s45", "maria", "Какой вывод вы напишете в своём сообщении?"],
    ["s46", "dmitry", "Что даже тихая свадьба может стать началом большой истории."],
    ["s47", "narrator", "Анна закрывает книгу и смотрит на дату на обложке."],
    ["s48", "narrator", "Свадьба, письма и ялтинский дом превратились в одну цельную главу."]
  ],
  parts: [
    ["Parte 1 · El hallazgo", "Part 1 · The discovery"],
    ["Parte 2 · La ceremonia", "Part 2 · The ceremony"],
    ["Parte 3 · El viaje a Yalta", "Part 3 · The journey to Yalta"],
    ["Parte 4 · Entre dos ciudades", "Part 4 · Between two cities"],
    ["Parte 5 · La familia", "Part 5 · The family"],
    ["Parte 6 · El legado", "Part 6 · The legacy"]
  ],
  partExercises: [
    {
      answer: "b",
      newWords: 4,
      options: [
        ["a", "Анна уже закончила сообщение и уходит домой.", "Todavía están empezando: solo han abierto el libro en la sala de lectura.", "They are just starting: they have only opened the book in the reading room."],
        ["b", "Анна и Дмитрий готовят сообщение о литературе и находят в читальном зале книгу, где рассказывается, что брак Чехова и актрисы Ольги Книппер долго оставался тайной для их друзей.", "", ""],
        ["c", "Они ищут журнал с объявлениями о свадьбе.", "Buscan un libro sobre la boda, no una publicación de anuncios.", "They are looking for a book about the wedding, not a notice paper."],
        ["d", "Дмитрий не хочет слушать эту историю.", "Al contrario, enseguida pide que se lo cuente.", "On the contrary, he immediately asks to be told."],
        ["e", "Мария запрещает Анне читать статью.", "María escucha y luego se une a la conversación.", "Maria listens and then joins the conversation."]
      ]
    },
    {
      answer: "a",
      newWords: 5,
      options: [
        ["a", "В мае 1901 года писатель тихо женился на Ольге в небольшой московской церкви, попросив никому не говорить о торжестве, а вечер прошёл скромно, за семейным ужином у сестры.", "", ""],
        ["b", "Свадьба прошла в большом соборе при множестве гостей.", "Fue una ceremonia tranquila en una iglesia pequeña.", "It was a quiet ceremony in a small church."],
        ["c", "Ольга сама написала указ о браке.", "Olga era actriz; no se menciona ningún decreto.", "Olga was an actress; no decree is mentioned."],
        ["d", "Они ужинали в дорогом ресторане.", "Cenaron en casa de la hermana.", "They had dinner at the sister's home."],
        ["e", "Чехов сам шил платье для Ольги.", "Quien cosió el vestido fue Olga.", "Olga was the one who sewed the dress."]
      ]
    },
    {
      answer: "d",
      newWords: 4,
      options: [
        ["a", "Он уехал в Ялту отдыхать и совсем не работал.", "Trabajaba en una obra nueva aunque estaba enfermo.", "He worked on a new play although he was ill."],
        ["b", "Ольга тоже переехала в Ялту навсегда.", "Ella se quedaba en Moscú por el teatro.", "She stayed in Moscow for the theatre."],
        ["c", "Письма в Ялту писала только Анна.", "Eran cartas del escritor dirigidas a Olga.", "They were the writer's letters addressed to Olga."],
        ["d", "Из-за болезни Чехов уехал в Ялту, где работал над пьесой и писал Ольге письма, хотя она оставалась в Москве ради репетиций, и супруги ждали каждой весточки.", "", ""],
        ["e", "Дорога шла из Ялты в Таганрог.", "El trayecto indicado era de Moscú a Yalta.", "The route given was from Moscow to Yalta."]
      ]
    },
    {
      answer: "c",
      newWords: 5,
      options: [
        ["a", "Врачи советовали ему работать ещё больше.", "Los médicos le aconsejaban descansar.", "The doctors advised him to rest."],
        ["b", "Гости собирались только в спальне.", "Los recibía en la terraza.", "He received them on the terrace."],
        ["c", "В ялтинском доме писатель принимал гостей на террасе и продолжал работать, хотя врачи советовали отдыхать, а однажды к нему зашёл Горький и остался на весь вечер.", "", ""],
        ["d", "Горький приехал из Москвы ровно на один час.", "No se dice de dónde vino ni cuánto tiempo duró.", "Neither his origin nor the duration is stated."],
        ["e", "Самовар стоял на кухне, и чай пили молча.", "Hablaban de literatura y de teatro.", "They talked about literature and theatre."]
      ]
    },
    {
      answer: "e",
      newWords: 4,
      options: [
        ["a", "Его отец был врачом и лечил людей.", "Su padre regentaba una tienda.", "His father ran a shop."],
        ["b", "Он никогда не учился.", "Estudió medicina en la universidad.", "He studied medicine at the university."],
        ["c", "Рассказы напечатали только после его смерти.", "Ya se publicaban mientras estudiaba.", "They were already published while he was studying."],
        ["d", "Надя выбросила старые письма.", "Los conservó y los entregó al archivo.", "She kept them and handed them to the archive."],
        ["e", "В Таганроге, где рос будущий писатель, отец держал лавку, мама рассказывала детям истории, а позже он учился на врача, хотя рассказы уже печатали, и сестра Надя сохранила его письма.", "", ""]
      ]
    },
    {
      answer: "b",
      newWords: 5,
      options: [
        ["a", "Он умер и был похоронен в Германии.", "Murió en Alemania, pero lo enterraron en Moscú.", "He died in Germany but was buried in Moscow."],
        ["b", "Писатель умер в Германии, но его похоронили в Москве, а Ольга ещё много лет выходила на сцену, и Анна с Дмитрием решили, что тихая свадьба стала началом большой истории.", "", ""],
        ["c", "Ольга ушла со сцены сразу после свадьбы.", "Siguió actuando todavía muchos años.", "She went on acting for many more years."],
        ["d", "Анна отказалась писать сообщение.", "Lo prepara y llega a una conclusión.", "She prepares it and reaches a conclusion."],
        ["e", "В читальном зале было шумно и светло.", "Estaba en silencio.", "It was quiet."]
      ]
    }
  ],
  finals: [
    {
      ru: "Где Анна и Дмитрий готовят своё сообщение?",
      es: "¿Dónde preparan Anna y Dmitry su informe?",
      en: "Where do Anna and Dmitry prepare their report?",
      evidence: ["s01"],
      answer: "b",
      trap: "lugar",
      newWords: 3,
      options: [
        ["a", "Они сидят в кафе на Тверской.", "No es un café; están en la sala de lectura.", "It is not a café; they are in the reading room."],
        ["b", "Они работают в читальном зале библиотеки, где тихо и где на столе рядом с тетрадями лежит книга, которую Анна нашла случайно и сразу показала Дмитрию.", "", ""],
        ["c", "Они работают дома у Марии.", "Maria solo aparece después, en la biblioteca.", "Maria only appears later, in the library."],
        ["d", "Они ищут книгу в архиве Таганрога.", "El archivo se menciona al hablar de las cartas de Nadia.", "The archive comes up with Nadia's letters."],
        ["e", "Они стоят у входа в театр.", "El teatro aparece en la biografía de Olga.", "The theatre appears in Olga's biography."]
      ]
    },
    {
      ru: "Что нашла Анна в читальном зале?",
      es: "¿Qué encontró Anna en la sala de lectura?",
      en: "What did Anna find in the reading room?",
      evidence: ["s02"],
      answer: "a",
      trap: "palabra",
      newWords: 3,
      options: [
        ["a", "Анна нашла статью, в которой рассказывается о браке писателя, и заметила, что это событие очень отличалось от обычных свадеб, потому что близкие друзья долго ничего не знали.", "", ""],
        ["b", "Она нашла старую фотографию Ялты.", "La fotografía no aparece en este momento.", "The photograph does not appear at this point."],
        ["c", "Она нашла письмо от Марии.", "Maria solo se une a la conversación.", "Maria only joins the conversation."],
        ["d", "Она нашла план поездки в Таганрог.", "El viaje planeado era a Yalta, no a Taganrog.", "The planned journey was to Yalta, not Taganrog."],
        ["e", "Она нашла пустую тетрадь.", "El texto dice claramente que encontró un artículo.", "The text clearly says she found an article."]
      ]
    },
    {
      ru: "Кем была Ольга Книппер?",
      es: "¿Quién era Olga Knipper?",
      en: "Who was Olga Knipper?",
      evidence: ["s05"],
      answer: "c",
      trap: "persona",
      newWords: 4,
      options: [
        ["a", "Она была сестрой писателя.", "Las hermanas eran Vera y Nadia.", "The sisters were Vera and Nadia."],
        ["b", "Она работала врачом в Ялте.", "El médico era Chekhov, no Olga.", "The doctor was Chekhov, not Olga."],
        ["c", "Ольга Книппер служила актрисой в московском театре, а её муж был известным врачом и писателем, поэтому в их семье встретились искусство сцены и строгая врачебная практика.", "", ""],
        ["d", "Она была редактором журнала.", "No se dice que trabajara en una revista.", "Nothing is said about her working for a magazine."],
        ["e", "Она не имела отношения к театру.", "El texto dice que era actriz.", "The text says she was an actress."]
      ]
    },
    {
      ru: "В каком году состоялась свадьба?",
      es: "¿En qué año se celebró la boda?",
      en: "In which year did the wedding take place?",
      evidence: ["s09"],
      answer: "e",
      trap: "numero",
      newWords: 3,
      options: [
        ["a", "В семнадцатом году.", "El texto indica 1901.", "The text gives 1901."],
        ["b", "В тысяча восемьсот девяносто первом году.", "La fecha correcta es 1901, no 1891.", "The correct date is 1901, not 1891."],
        ["c", "В две тысячи первом году.", "Fue 1901, mucho antes.", "It was 1901, much earlier."],
        ["d", "Год в тексте не указан.", "El narrador da la fecha explícitamente.", "The narrator gives the date explicitly."],
        ["e", "Свадьба состоялась в мае 1901 года в Москве, и супруги попросили не сообщать о ней даже друзьям, потому что писатель не любил шумных торжеств и берёг силы.", "", ""]
      ]
    },
    {
      ru: "Почему Чехов избегал шумных поздравлений?",
      es: "¿Por qué evitaba Chekhov las felicitaciones ruidosas?",
      en: "Why did Chekhov avoid noisy congratulations?",
      evidence: ["s13", "s14"],
      answer: "b",
      trap: "negacion",
      newWords: 4,
      options: [
        ["a", "Он не любил Ольгу и хотел уйти от неё.", "Al contrario, se casó con ella y le escribía cartas.", "On the contrary, he married her and wrote her letters."],
        ["b", "Он был болен и берёг силы для работы и для дороги в Крым, поэтому предпочитал тишину, немногочисленных гостей и спокойный ужин в кругу семьи вместо парадного торжества.", "", ""],
        ["c", "Он забыл пригласить друзей.", "No se trata de un olvido, sino de una decisión.", "It was not forgetfulness but a decision."],
        ["d", "Он был слишком занят театром.", "El teatro era la ocupación de Olga.", "The theatre was Olga's occupation."],
        ["e", "Он ждал подарка от Горького.", "Gorki aparece mucho más tarde en Yalta.", "Gorky appears much later in Yalta."]
      ]
    },
    {
      ru: "Где они ужинали после венчания?",
      es: "¿Dónde cenaron después de la boda?",
      en: "Where did they dine after the wedding?",
      evidence: ["s15"],
      answer: "d",
      trap: "lugar",
      newWords: 3,
      options: [
        ["a", "В ресторане рядом с церковью.", "El texto dice que no fue en un restaurante.", "The text says it was not in a restaurant."],
        ["b", "В театре, где играла Ольга.", "El teatro se menciona en otro contexto de la historia.", "The theatre is mentioned in another part of the story."],
        ["c", "В вагоне поезда.", "El viaje en tren aparece más adelante.", "The train journey appears later."],
        ["d", "После венчания они сели за стол в доме сестры, а не в ресторане, и вечер прошёл тихо, без официальных тостов и без длинного списка приглашённых.", "", ""],
        ["e", "На террасе в Ялте.", "La terraza es de la casa de Yalta, ya después.", "The terrace belongs to the Yalta house, later on."]
      ]
    },
    {
      ru: "Куда Чехов уехал летом?",
      es: "¿Adónde viajó Chekhov en verano?",
      en: "Where did Chekhov go in summer?",
      evidence: ["s17", "s20"],
      answer: "c",
      trap: "direccion",
      newWords: 4,
      options: [
        ["a", "В Таганрог, к родителям.", "Taganrog es su infancia, no este viaje.", "Taganrog is his childhood, not this journey."],
        ["b", "В Москву, к сестре.", "Moscú era el punto de partida.", "Moscow was the starting point."],
        ["c", "Летом он отправился в Ялту, где воздух был мягче, и поселился в доме с террасой, откуда открывался вид на море и где его ждали работа и отдых.", "", ""],
        ["d", "В Киев, на гастроли.", "Kiev no aparece en este relato.", "Kiev does not appear in this story."],
        ["e", "В Германию, на лечение.", "Alemania aparece al final de su vida.", "Germany appears at the end of his life."]
      ]
    },
    {
      ru: "Что делала Ольга, пока муж был в Ялте?",
      es: "¿Qué hacía Olga mientras su marido estaba en Yalta?",
      en: "What was Olga doing while her husband was in Yalta?",
      evidence: ["s23", "s24"],
      answer: "a",
      trap: "persona",
      newWords: 4,
      options: [
        ["a", "Ольга оставалась в Москве ради репетиций и сцены, изредка приезжала в Крым, и их жизнь делилась между двумя городами, пока она ждала писем от мужа.", "", ""],
        ["b", "Она возглавила экспедицию в Крым.", "Nadie habla de una expedición.", "No expedition is mentioned."],
        ["c", "Она перестала играть на сцене.", "Al contrario, el teatro la esperaba en Moscú.", "On the contrary, the theatre was waiting for her in Moscow."],
        ["d", "Она работала садовницей в Ялте.", "El que plantaba árboles era Chekhov.", "It was Chekhov who planted trees."],
        ["e", "Она написала пьесу о море.", "La obra nueva era del escritor.", "The new play was by the writer."]
      ]
    },
    {
      ru: "Кто однажды приехал к нему в Ялту?",
      es: "¿Quién lo visitó un día en Yalta?",
      en: "Who once came to see him in Yalta?",
      evidence: ["s31"],
      answer: "b",
      trap: "persona",
      newWords: 4,
      options: [
        ["a", "Толстой.", "Tolstói no aparece en este episodio.", "Tolstoy does not appear in this episode."],
        ["b", "Однажды в ялтинский дом приехал Горький, и они долго сидели на террасе, разговаривая о литературе, о театре и о том, как писать правду простыми словами.", "", ""],
        ["c", "Герой его рассказа.", "Es un visitante real, no un personaje.", "It is a real visitor, not a character."],
        ["d", "Сестра Надя из Таганрога.", "Nadia aparece antes, en relación con las cartas.", "Nadia appears earlier, in connection with the letters."],
        ["e", "Врач из Москвы.", "Los médicos solo dan consejos en el relato.", "The doctors only give advice in the story."]
      ]
    },
    {
      ru: "Кто сохранил письма писателя?",
      es: "¿Quién conservó las cartas del escritor?",
      en: "Who kept the writer's letters?",
      evidence: ["s38", "s40"],
      answer: "d",
      trap: "caso",
      newWords: 4,
      options: [
        ["a", "Анна.", "Anna solo las lee en la biblioteca.", "Anna only reads them in the library."],
        ["b", "Мария.", "Maria comenta la biografía, no guarda las cartas.", "Maria comments on the biography, she does not keep the letters."],
        ["c", "Ольга.", "Olga era la destinataria, no la archivera.", "Olga was the recipient, not the archivist."],
        ["d", "Письма сохранила сестра Надя, которая позже отдала их в архив, и теперь Анна может держать в руках те же страницы, что когда-то читала Ольга.", "", ""],
        ["e", "Горький.", "Gorky solo visita la terraza.", "Gorky only visits the terrace."]
      ]
    },
    {
      ru: "Где похоронили Чехова?",
      es: "¿Dónde está enterrado Chejov?",
      en: "Where is Chekhov buried?",
      evidence: ["s42"],
      answer: "c",
      trap: "lugar",
      newWords: 4,
      options: [
        ["a", "В Ялте, у моря.", "Yalta fue su casa, no su tumba.", "Yalta was his home, not his grave."],
        ["b", "В Таганроге, где он родился.", "Taganrog es la ciudad de su infancia.", "Taganrog is his childhood town."],
        ["c", "Писатель умер в Германии, но его привезли в Москву и похоронили рядом с театром, который был так тесно связан с его женой Ольгой и с его последней пьесой.", "", ""],
        ["d", "В церкви, где проходило венчание.", "La boda fue en una iglesia, pero no el entierro.", "The wedding was in a church, not the burial."],
        ["e", "В архиве, рядом с его письмами.", "El archivo guarda cartas, no restos.", "The archive keeps letters, not remains."]
      ]
    },
    {
      ru: "Что делала Ольга после смерти мужа?",
      es: "¿Qué hizo Olga tras la muerte de su marido?",
      en: "What did Olga do after her husband's death?",
      evidence: ["s43"],
      answer: "a",
      trap: "tiempo",
      newWords: 4,
      options: [
        ["a", "Ольга пережила мужа на много лет и продолжала выходить на сцену, хотя после его смерти прошло немало времени, пока она решилась снова играть его пьесы.", "", ""],
        ["b", "Она сразу уехала в Германию.", "Alemania fue donde él murió.", "Germany is where he died."],
        ["c", "Она продала театр.", "No se dice nada de una venta.", "No sale is mentioned."],
        ["d", "Она написала биографию мужа.", "La biografía la preparan los estudiantes.", "The biography is being prepared by the students."],
        ["e", "Она забыла о сцене.", "El texto dice que siguió actuando.", "The text says she went on acting."]
      ]
    }
  ]
});
