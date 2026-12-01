// B2 · Музыка: entrevista antes del concierto, instrumentos, director de
// orquesta y crítica musical, adaptado de la lectura de Дорога в Россию 3.

import { buildV3Context } from "../escucha-v3-builder";

export const B2_MUZYKA = buildV3Context({
  id: "b2-muzyka",
  level: "B2",
  labelRu: "Музыка",
  title: ["Música", "Music"],
  description: [
    "Antes del concierto, Anna y Dmitry entrevistan a un músico; María aporta la mirada de la crítica y la práctica diaria explica el sonido que todos escuchan.",
    "Before the concert, Anna and Dmitry interview a musician; Maria brings the critic's eye, and daily practice explains the sound everyone hears."
  ],
  requires: ["b2-uralskie-skazki"],
  sourceLabel: "Дорога в Россию 3",
  sourceReference: "Inspirado en la lectura musical de «Дорога в Россию 3», unidad 8, adaptado como relato original",
  story: [
    ["s01", "narrator", "Вечером в концертном зале Анна и Дмитрий ждут интервью с музыкантом."],
    ["s02", "anna", "Мне интересно, как он выбрал скрипку, а не виолончель."],
    ["s03", "narrator", "На сцене уже стоит дирижёр, он проверяет партитуру."],
    ["s04", "dmitry", "Я думал, дирижёр только машет руками, но он много работает."],
    ["s05", "narrator", "Анна открывает блокнот и готовит первый вопрос."],
    ["s06", "maria", "Извините, я опоздала, в метро была пробка."],
    ["s07", "narrator", "Мария садится рядом и показывает свой билет."],
    ["s08", "narrator", "Оркестр настраивает инструменты, звук становится громче."],

    ["s09", "narrator", "Музыкант выходит, и Анна начинает разговор о детстве."],
    ["s10", "anna", "Сколько часов в день вы занимались, когда учились в школе?"],
    ["s11", "narrator", "Он отвечает, что сначала было нелегко, но потом привык."],
    ["s12", "narrator", "Дмитрий замечает, что пальцы музыканта двигаются очень быстро."],
    ["s13", "narrator", "Речь заходит о скрипке, альте и виолончели."],
    ["s14", "anna", "Почему вы играете именно на скрипке?"],
    ["s15", "narrator", "Музыкант говорит, что инструмент нашли в доме бабушки."],
    ["s16", "narrator", "Анна записывает каждое слово и задаёт новый вопрос."],

    ["s17", "narrator", "Дирижёр подходит к группе и просит тишины."],
    ["s18", "dmitry", "Мне кажется, он очень строгий человек."],
    ["s19", "narrator", "Он объясняет, где вступить скрипкам, а где молчать."],
    ["s20", "maria", "Как критик, я хочу услышать не только громкость, но и смысл."],
    ["s21", "narrator", "Анна спрашивает, бывают ли ошибки на концерте."],
    ["s22", "narrator", "Музыкант признаётся, что однажды перепутал такт."],
    ["s23", "dmitry", "А что делает дирижёр, если оркестр сбивается?"],
    ["s24", "narrator", "Ему приходится сразу поправить темп жестом."],

    ["s25", "narrator", "Свет гаснет, и зал замолкает."],
    ["s26", "narrator", "Первая часть звучит мягко, почти шёпотом."],
    ["s27", "anna", "Я никогда не слышала такой тишины в зале."],
    ["s28", "narrator", "Дмитрий смотрит на сцену и не шевелится."],
    ["s29", "maria", "Этот момент важнее всех громких финалов."],
    ["s30", "narrator", "Скрипка вступает позже, и дирижёр кивает ей."],
    ["s31", "narrator", "Анна делает заметку в блокноте во время паузы."],
    ["s32", "narrator", "После первой части слушатели долго аплодируют."],

    ["s33", "narrator", "За кулисами Анна ещё раз заговаривает с музыкантом."],
    ["s34", "anna", "Ваша игра показалась мне очень честной."],
    ["s35", "dmitry", "Я понял, почему вы столько часов занимались."],
    ["s36", "maria", "Моя статья будет о том, как вы держите паузу."],
    ["s37", "narrator", "Музыкант смеётся и благодарит за критику."],
    ["s38", "narrator", "Он говорит, что практика важнее вдохновения."],
    ["s39", "narrator", "Дмитрий спрашивает, когда начнутся новые репетиции."],
    ["s40", "narrator", "Анна понимает, что интервью закончилось поздно вечером."],

    ["s41", "narrator", "На следующий день Анна переписывает заметки."],
    ["s42", "maria", "Ваш материал напечатают в нашей газете завтра."],
    ["s43", "anna", "Я исправлю вопрос о скрипке, он был неточным."],
    ["s44", "dmitry", "Я сохраню билет и буду слушать запись концерта."],
    ["s45", "narrator", "Вечером они снова включают запись дома."],
    ["s46", "narrator", "Мария присылает короткий отзыв со словами похвалы."],
    ["s47", "narrator", "Анна думает, что музыку нужно не только слушать, но и понимать."],
    ["s48", "narrator", "Дмитрий соглашается: лучший концерт начинается с терпения."]
  ],
  parts: [
    ["Parte 1 · La entrevista esperada", "Part 1 · The expected interview"],
    ["Parte 2 · Preguntas sobre el instrumento", "Part 2 · Questions about the instrument"],
    ["Parte 3 · El director y la crítica", "Part 3 · The conductor and the critic"],
    ["Parte 4 · El concierto", "Part 4 · The concert"],
    ["Parte 5 · Tras bambalinas", "Part 5 · Backstage"],
    ["Parte 6 · La publicación", "Part 6 · Publication"]
  ],
  partExercises: [
    {
      answer: "b",
      newWords: 4,
      options: [
        ["a", "Они пришли после концерта, когда зал уже был пуст.", "Llegan antes del concierto, no después.", "They arrive before the concert, not after."],
        ["b", "Анна и Дмитрий пришли в зал до начала вечера, чтобы поговорить с музыкантом, а Мария задержалась в метро и присоединилась к ним, когда оркестр уже настраивал инструменты.", "", ""],
        ["c", "Анна и Дмитрий ждали дирижёра у выхода из метро.", "Esperan en la sala, junto al musicista, no en el metro.", "They wait in the hall, not at the metro."],
        ["d", "Мария не пришла, потому что не получила билет.", "Llega tarde y muestra su entrada.", "She arrives late and shows her ticket."],
        ["e", "Оркестр уже играл, когда началось интервью.", "Solo estaban afinando los instrumentos.", "They were only tuning their instruments."]
      ]
    },
    {
      answer: "a",
      newWords: 5,
      options: [
        ["a", "Во время интервью Анна спросила музыканта, сколько часов он занимался в школьные годы, а Дмитрий заметил, как быстро двигаются его пальцы; инструмент нашли в доме бабушки.", "", ""],
        ["b", "Музыкант сразу сказал, что выбрал виолончель.", "Eligió el violín, no el violonchelo.", "He chose the violin, not the cello."],
        ["c", "Анна не задавала вопросов о детстве.", "Precisamente empieza hablando de la infancia.", "She actually starts by asking about childhood."],
        ["d", "Инструмент купили в магазине за большие деньги.", "Lo encontraron en casa de la abuela.", "It was found at the grandmother's house."],
        ["e", "Речь шла только про альт, без скрипки.", "También hablan del violín y del violonchelo.", "The violin and cello are discussed too."]
      ]
    },
    {
      answer: "d",
      newWords: 4,
      options: [
        ["a", "Дирижёр почти не работал и только махал руками.", "Dmitry cambia de opinión al ver cuánto trabaja.", "Dmitry changes his mind when he sees the work."],
        ["b", "Музыкант никогда не ошибался на сцене.", "Reconoce que una vez cambió un compás.", "He admits he once mixed up a bar."],
        ["c", "Мария просила играть громче и не думать о паузах.", "Busca el sentido, no solo el volumen.", "She looks for meaning, not just volume."],
        ["d", "Дирижёр оказался строгим, но понятным: он объяснял скрипкам, когда вступать, и жестом поправлял темп, если оркестр сбивался, а Мария как критик искала в игре не громкость, а смысл.", "", ""],
        ["e", "Оркестр сам исправлял темп без дирижёра.", "Es el director quien corrige el tempo con un gesto.", "The conductor corrects the tempo with a gesture."]
      ]
    },
    {
      answer: "c",
      newWords: 5,
      options: [
        ["a", "Концерт начался при свете и с громкого финала.", "La luz se apaga y la primera parte es suave.", "The lights go out and the first part is soft."],
        ["b", "Дмитрий всё время разговаривал и мешал слушать.", "Está inmóvil, mirando el escenario.", "He sits still, watching the stage."],
        ["c", "Когда свет погас, зал затих, и Анна заметила необычную тишину; первая часть звучала почти шёпотом, скрипка вступила позже, дирижёр кивнул ей, а после неё слушатели долго аплодировали.", "", ""],
        ["d", "Мария сочла тишину скучной и ушла.", "Dice que ese momento supera cualquier final ruidoso.", "She says that moment beats any loud finale."],
        ["e", "Анна не сделала ни одной заметки.", "Escribe en su cuaderno durante la pausa.", "She writes in her notebook during the pause."]
      ]
    },
    {
      answer: "e",
      newWords: 5,
      options: [
        ["a", "Музыкант рассердился на критику и ушёл.", "Se ríe y agradece la crítica.", "He laughs and thanks her for the review."],
        ["b", "Анна сказала, что игра была нечестной.", "Le parece muy honesta.", "She finds it very honest."],
        ["c", "Мария написала статью о громкости финала.", "Su artículo tratará sobre el silencio y la pausa.", "Her article will be about silence and the pause."],
        ["d", "Дмитрий решил, что вдохновение важнее практики.", "El músico afirma justo lo contrario.", "The musician says the opposite."],
        ["e", "За кулисами Анна похвалила музыканта за честную игру, Дмитрий наконец понял смысл долгих занятий, Мария сказала, что напишет статью о паузе, а сам он повторил: практика важнее вдохновения.", "", ""]
      ]
    },
    {
      answer: "b",
      newWords: 4,
      options: [
        ["a", "Анна удалила все заметки и забыла интервью.", "Las reescribe al día siguiente.", "She rewrites them the next day."],
        ["b", "На следующий день Анна переписала заметки и исправила неточный вопрос о скрипке, Мария прислала хвалебный отзыв, а Дмитрий сохранил билет, чтобы вечером снова слушать запись концерта.", "", ""],
        ["c", "Газета напечатала отзыв до концерта.", "María dice que se publicará mañana, después.", "Maria says it will be published tomorrow."],
        ["d", "Дмитрий выбросил билет и не стал слушать запись.", "Guarda el billete y vuelve a escuchar la grabación.", "He keeps the ticket and listens to the recording again."],
        ["e", "Мария раскритиковала концерт в своей статье.", "Envío un comentario elogioso.", "She sends a praising comment."]
      ]
    }
  ],
  finals: [
    {
      ru: "Почему Анна и Дмитрий пришли в зал раньше начала?",
      es: "¿Por qué llegaron Anna y Dmitry a la sala antes del inicio?",
      en: "Why did Anna and Dmitry arrive at the hall before the start?",
      evidence: ["s01", "s05", "s08"],
      answer: "b",
      trap: "tiempo",
      newWords: 3,
      options: [
        ["a", "Они опоздали и сели после первой части.", "Llegan antes de que empiece el concierto.", "They arrive before the concert starts."],
        ["b", "Они пришли заранее, чтобы взять интервью до начала концерта, пока оркестр настраивал инструменты; Анна успела подготовить первый вопрос, и Дмитрий уже стоял рядом с ней в зале.", "", ""],
        ["c", "Они ждали дирижёра у выхода из метро.", "El metro solo se menciona por el retraso de María.", "The metro is only linked to Maria's delay."],
        ["d", "Концерт уже закончился к их приходу.", "El concierto aún no ha empezado.", "The concert has not started yet."],
        ["e", "Они пришли за билетами, а не за интервью.", "Buscan expresamente la entrevista.", "They are there for the interview."]
      ]
    },
    {
      ru: "О чём Анна спросила музыканта в начале разговора?",
      es: "¿Qué le preguntó Anna al músico al empezar la conversación?",
      en: "What did Anna ask the musician at the start of the conversation?",
      evidence: ["s02", "s10", "s12"],
      answer: "d",
      trap: "palabra",
      newWords: 4,
      options: [
        ["a", "Она сразу спросила про дирижёра и партитуру.", "El director aparece después, en otra parte.", "The conductor comes later, in another part."],
        ["b", "Её первый вопрос был про цену билета.", "No se habla de precios en la entrevista.", "No prices are discussed in the interview."],
        ["c", "Она поинтересовалась, почему он выбрал альт.", "La duda es por el violín frente al violonchelo.", "Her doubt is about the violin versus the cello."],
        ["d", "Сначала её заинтересовало, почему он выбрал скрипку, а не виолончель, и она спросила про часы ежедневных занятий в школьные годы, заметив, что пальцы его движутся необычно быстро.", "", ""],
        ["e", "Она не задавала вопросов, только слушала.", "Anna formula varias preguntas.", "Anna asks several questions."]
      ]
    },
    {
      ru: "Где музыкант нашёл свой инструмент?",
      es: "¿Dónde encontró el músico su instrumento?",
      en: "Where did the musician find his instrument?",
      evidence: ["s11", "s15"],
      answer: "a",
      trap: "lugar",
      newWords: 3,
      options: [
        ["a", "Инструмент оказался не купленным в магазине: его нашли в старом доме бабушки, и именно там началась его привычка играть каждый день, хотя сначала дело давалось ему нелегко.", "", ""],
        ["b", "Ему подарили скрипку в консерватории.", "No fue un regalo ni en la conservatoria.", "It was not a gift at the conservatory."],
        ["c", "Инструмент купили в магазине напротив школы.", "No lo compraron en una tienda.", "It was not bought in a shop."],
        ["d", "Он нашёл его в метро по дороге на репетицию.", "El metro aparece solo en el retraso de María.", "The metro only appears in Maria's delay."],
        ["e", "Инструмент всегда стоял у Дмитрия дома.", "Dmitry no tiene ningún instrumento en casa.", "Dmitry has no instrument at home."]
      ]
    },
    {
      ru: "Как дирижёр объяснял работу оркестра?",
      es: "¿Cómo explicaba el director el trabajo de la orquesta?",
      en: "How did the conductor explain the orchestra's work?",
      evidence: ["s17", "s19", "s24"],
      answer: "e",
      trap: "persona",
      newWords: 4,
      options: [
        ["a", "Он просил играть громче и не обращал внимания на паузы.", "Pide silencio y explica las entradas.", "He asks for silence and explains the entries."],
        ["b", "Дирижёр молчал и не делал замечаний.", "Habla con el grupo y corrige el tempo.", "He speaks to the group and corrects the tempo."],
        ["c", "Он передавал указания через Марию.", "María solo escucha como crítica.", "Maria only listens as a critic."],
        ["d", "Он объяснял только виолончели, а скрипки игнорировал.", "Precisamente indica cuándo entran los violines.", "He tells the violins exactly when to come in."],
        ["e", "Он не просто махал руками: сначала попросил тишины, потом указал, где скрипкам нужно вступить, а когда оркестр сбивался, одним жестом сразу возвращал правильный темп.", "", ""]
      ]
    },
    {
      ru: "Что беспокоило Марию как критика?",
      es: "¿Qué le importaba a María como crítica?",
      en: "What mattered to Maria as a critic?",
      evidence: ["s20", "s29", "s36"],
      answer: "c",
      trap: "persona",
      newWords: 4,
      options: [
        ["a", "Она хотела, чтобы оркестр играл как можно громче.", "Dice que el volumen no es lo principal.", "She says volume is not the main thing."],
        ["b", "Она писала статью про цены на билеты.", "Su artículo tratará sobre la pausa.", "Her article will deal with the pause."],
        ["c", "Её интересовало не громкость, а внутренний смысл музыки: она отметила тишину перед вступлением и позже сказала, что напишет статью именно о том, как музыкант держит паузу.", "", ""],
        ["d", "Она критиковала дирижёра за молчание.", "No critica al director por callar.", "She does not criticise the conductor for silence."],
        ["e", "Она считала паузу ошибкой музыканта.", "Considera ese instante más importante que los finales.", "She considers that moment more important than the finales."]
      ]
    },
    {
      ru: "Сколько раз музыкант ошибался на концерте?",
      es: "¿Cuántas veces se equivocó el músico en el concierto?",
      en: "How many times did the musician make a mistake at the concert?",
      evidence: ["s21", "s22", "s24"],
      answer: "b",
      trap: "numero",
      newWords: 3,
      options: [
        ["a", "Ни одного раза, он всегда играл без ошибок.", "Reconoce que una vez cambió un compás.", "He admits he once mixed up a bar."],
        ["b", "Он признался, что однажды перепутал такт во время выступления, поэтому на вопрос Анны об ошибках ответил честно, добавив, что дирижёр помог ему сразу вернуться в нужный темп.", "", ""],
        ["c", "Два раза он перепутал такт.", "Solo menciona una ocasión.", "Only one occasion is mentioned."],
        ["d", "Он забыл партитуру и не смог продолжить.", "No se dice que olvidara la partitura.", "He is not said to forget the score."],
        ["e", "Дирижёр не заметил его ошибку.", "El director corrige el tempo con un gesto.", "The conductor fixes the tempo with a gesture."]
      ]
    },
    {
      ru: "Что происходило в зале, когда погас свет?",
      es: "¿Qué ocurría en la sala cuando se apagaron las luces?",
      en: "What was happening in the hall when the lights went out?",
      evidence: ["s25", "s26", "s27"],
      answer: "a",
      trap: "palabra",
      newWords: 3,
      options: [
        ["a", "Когда погас свет, зал сразу затих, и Анна никогда не слышала такой тишины; первые звуки скрипки были почти шёпотом, и это показалось ей удивительным.", "", ""],
        ["b", "Зал продолжал шуметь, пока дирижёр не крикнул.", "El público guarda silencio en cuanto se apaga la luz.", "The audience falls silent as soon as the light goes out."],
        ["c", "Свет остался включённым весь вечер.", "El texto dice que la luz se apaga.", "The text says the light goes out."],
        ["d", "Анна вышла из зала из-за тишины.", "Se queda y comenta lo insólita que es.", "She stays and comments how unusual it is."],
        ["e", "Дмитрий громко аплодировал во время тишины.", "Está inmóvil y no se mueve.", "He is motionless and does not stir."]
      ]
    },
    {
      ru: "Кто кивнул скрипке, когда та вступила?",
      es: "¿Quién asintió al violín cuando entró?",
      en: "Who nodded to the violin when it came in?",
      evidence: ["s30", "s31"],
      answer: "d",
      trap: "persona",
      newWords: 3,
      options: [
        ["a", "Кивнул Дмитрий, сидевший в первом ряду.", "El gesto es del director.", "The gesture belongs to the conductor."],
        ["b", "Это была Мария, пришедшая позже всех.", "María está entre el público, no en el podio.", "Maria is in the audience, not on the podium."],
        ["c", "Скрипка кивнула дирижёру в ответ.", "Es el director quien saluda a la violinista.", "It is the conductor who nods at the violinist."],
        ["d", "Это сделал дирижёр: он заметил позднее вступление скрипки и кивнул ей, не прерывая музыку, а Анна в это время делала заметку в блокноте во время короткой паузы.", "", ""],
        ["e", "Анна кивнула, потому что закончила интервью.", "Anna solo toma nota en su cuaderno.", "Anna only writes a note in her notebook."]
      ]
    },
    {
      ru: "Что сказал музыкант о практике и вдохновении?",
      es: "¿Qué dijo el músico sobre la práctica y la inspiración?",
      en: "What did the musician say about practice and inspiration?",
      evidence: ["s37", "s38", "s39"],
      answer: "e",
      trap: "palabra",
      newWords: 4,
      options: [
        ["a", "Он сказал, что вдохновение важнее практики.", "Afirma lo contrario.", "He says the opposite."],
        ["b", "Он посоветовал заниматься раз в неделю.", "Habla de práctica diaria y de muchas horas.", "He speaks of daily practice and many hours."],
        ["c", "Он отказался говорить о занятиях.", "Responde con una sonrisa y una comparación.", "He answers with a smile and a comparison."],
        ["d", "Репетиции начнутся только через год.", "Dmitry pregunta cuándo empiezan y se dice que pronto.", "Dmitry asks when they start and is told soon."],
        ["e", "После концерта он ответил на похвалу смехом и повторил, что ежедневная практика важнее мимолётного вдохновения; кроме того, он сообщил, что новые репетиции начнутся совсем скоро.", "", ""]
      ]
    },
    {
      ru: "Что Анна исправила в своих заметках?",
      es: "¿Qué corrigió Anna en sus notas?",
      en: "What did Anna correct in her notes?",
      evidence: ["s41", "s42", "s43"],
      answer: "c",
      trap: "palabra",
      newWords: 3,
      options: [
        ["a", "Она удалила упоминание о дирижёре.", "Corrige una pregunta sobre el violín.", "She corrects a question about the violin."],
        ["b", "Она исправила цену билета.", "No se mencionan precios en sus notas.", "No prices appear in her notes."],
        ["c", "На следующий день она переписала все записи и уточнила один вопрос о скрипке, который показался ей неточным, перед тем как отдать материал в газету.", "", ""],
        ["d", "Она заменила вопрос о скрипке вопросом о метро.", "El metro no forma parte de su entrevista.", "The metro is not part of her interview."],
        ["e", "Она отдала материал до концерта.", "María dice que se publicará al día siguiente.", "Maria says it will be published the next day."]
      ]
    },
    {
      ru: "Что Дмитрий сделал с билетом после концерта?",
      es: "¿Qué hizo Dmitry con la entrada después del concierto?",
      en: "What did Dmitry do with the ticket after the concert?",
      evidence: ["s44", "s45"],
      answer: "b",
      trap: "caso",
      newWords: 3,
      options: [
        ["a", "Он выбросил билет сразу после выхода.", "Lo guarda como recuerdo.", "He keeps it as a memento."],
        ["b", "Он сохранил билет как память о вечере и вечером снова включил дома запись концерта, чтобы прослушать её внимательно и понять, почему Анна так хвалила тишину.", "", ""],
        ["c", "Он продал билет соседу.", "No hay ninguna venta en el relato.", "There is no sale in the story."],
        ["d", "Он не стал слушать запись.", "Vuelve a escuchar la grabación en casa.", "He listens to the recording again at home."],
        ["e", "Он забыл билет в концертном зале.", "Se lo lleva y lo conserva.", "He takes it and keeps it."]
      ]
    },
    {
      ru: "К какому выводу пришли герои в конце?",
      es: "¿A qué conclusión llegaron los personajes al final?",
      en: "What conclusion did the characters reach at the end?",
      evidence: ["s47", "s48"],
      answer: "a",
      trap: "negacion",
      newWords: 4,
      options: [
        ["a", "Анна решила, что музыку нельзя только слушать: её нужно понимать, а Дмитрий добавил, что хороший концерт начинается с терпения, с которым музыкант занимался много лет.", "", ""],
        ["b", "Дмитрий сказал, что концерт начинается с аплодисментов.", "Dice que empieza con la paciencia.", "He says it begins with patience."],
        ["c", "Анна больше не хочет понимать музыку.", "Precisamente dice que hay que comprenderla.", "She says precisely that it must be understood."],
        ["d", "Они сочли занятия музыканта напрасными.", "Dmitry ve el sentido de tantas horas de trabajo.", "Dmitry sees the point of so many hours of practice."],
        ["e", "Вывод был про дешёвые билеты.", "El final habla de paciencia y comprensión.", "The ending is about patience and understanding."]
      ]
    }
  ]
});
