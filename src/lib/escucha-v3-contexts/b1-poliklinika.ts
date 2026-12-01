// B1 · В поликлинике: visita al ambulatorio después de la mudanza, con
// turno, médico, análisis, resultados y consejos. Adaptado de la unidad
// «В поликлинике» de «Дорога в Россию 3». Anna y Dmitry acompañan a Masha.

import { buildV3Context } from "../escucha-v3-builder";

export const B1_POLIKLINIKA = buildV3Context({
  id: "b1-poliklinika",
  level: "B1",
  labelRu: "В поликлинике",
  title: ["En el ambulatorio", "At the clinic"],
  description: [
    "Tras la mudanza, Masha empieza a toser y Anna le consigue cita; entre el turno, el médico, los análisis y los resultados, sus amigos la acompañan hasta el último consejo.",
    "After the move, Masha starts coughing and Anna gets her an appointment; through the queue, the doctor, the tests and the results, her friends stay with her until the final advice."
  ],
  requires: ["b1-kvartira"],
  sourceLabel: "Libro «Дорога в Россию 3»",
  sourceReference: "Unidad «В поликлинике», adaptada como relato original",
  story: [
    ["s01", "narrator", "После переезда Маша стала часто уставать и кашлять по утрам."],
    ["s02", "maria", "Я думала, что это просто усталость после ремонта."],
    ["s03", "narrator", "Витя настаивает: пора идти в поликлинику."],
    ["s04", "anna", "Я запишу тебя к врачу на завтра, у меня есть номер поликлиники."],
    ["s05", "dmitry", "Мы подождём тебя в коридоре, если нужно."],
    ["s06", "narrator", "Анна вводит данные в телефон и называет время приёма."],
    ["s07", "maria", "Спасибо, я боялась, что талонов не будет."],
    ["s08", "narrator", "Утром следующего дня они выходят из дома пораньше."],

    ["s09", "narrator", "В поликлинике уже много людей, у входа висит расписание."],
    ["s10", "anna", "Наш талон на девять тридцать, пока подождём."],
    ["s11", "narrator", "Дмитрий берёт номерок и смотрит на табло."],
    ["s12", "maria", "Я принесла паспорт и старые анализы."],
    ["s13", "narrator", "Регистратор проверяет документы и указывает на второй этаж."],
    ["s14", "dmitry", "Кабинет врача направо, по коридору."],
    ["s15", "narrator", "Маша садится рядом с окном и листает журнал."],
    ["s16", "narrator", "Через двадцать минут её вызывают в кабинет."],

    ["s17", "narrator", "Врач в белом халате поздоровался и предложил сесть."],
    ["s18", "narrator", "Он спрашивает: «Как давно у вас кашель и температура?»"],
    ["s19", "maria", "Кашель появился неделю назад, температура была вчера."],
    ["s20", "narrator", "Врач слушает грудь и смотрит горло."],
    ["s21", "anna", "Она говорит, что в последнее время Маша почти не отдыхала."],
    ["s22", "narrator", "Врач говорит: «Нужно сдать общий анализ крови и сделать рентген»."],
    ["s23", "dmitry", "Где сдавать анализы? Мы не знаем дороги."],
    ["s24", "narrator", "Медсестра показывает, где взять направления."],

    ["s25", "narrator", "Анализы сдают в лаборатории на первом этаже."],
    ["s26", "maria", "Я никогда раньше не сдавала кровь так быстро."],
    ["s27", "narrator", "Медсестра берёт кровь из пальца и успокаивает её."],
    ["s28", "dmitry", "Пока ты занята, мы купим воду в буфете."],
    ["s29", "anna", "Результаты обещают завтра после обеда."],
    ["s30", "narrator", "Витя ждёт у двери и думает о работе."],
    ["s31", "narrator", "Маша выходит из лаборатории и улыбается."],
    ["s32", "narrator", "Домой они едут на автобусе, и Анна уточняет, как получить результаты."],

    ["s33", "narrator", "На следующий день результаты приходят на телефон."],
    ["s34", "maria", "В анализах всё нормально, я прочитала два раза."],
    ["s35", "anna", "Врач велел показаться ещё раз и объяснить результаты."],
    ["s36", "narrator", "В кабинете врач спокойно объясняет цифры на бумаге."],
    ["s37", "narrator", "Он говорит: «Воспаления нет, но вам нужно больше отдыхать»."],
    ["s38", "dmitry", "Мы поможем, у нас теперь есть балкон и тихий двор."],
    ["s39", "maria", "Я наконец вздохнула спокойно."],
    ["s40", "narrator", "Врач выписывает витамины и советует гулять каждый день."],

    ["s41", "narrator", "Анна записывает советы в блокнот, чтобы ничего не забыть."],
    ["s42", "anna", "Полчаса прогулки и сон до одиннадцати — это реально."],
    ["s43", "dmitry", "Я буду напоминать тебе про чай и сон."],
    ["s44", "maria", "Спасибо вам, я уже чувствую себя лучше."],
    ["s45", "narrator", "Витя встречает их у входа и держит сумку с документами."],
    ["s46", "narrator", "Они идут домой мимо аптеки и покупают витамины."],
    ["s47", "narrator", "Через неделю Маша снова работает и не кашляет."],
    ["s48", "narrator", "Поликлиника больше не кажется ей страшным местом."]
  ],
  parts: [
    ["Parte 1 · La cita", "Part 1 · The appointment"],
    ["Parte 2 · El turno", "Part 2 · The queue"],
    ["Parte 3 · El médico", "Part 3 · The doctor"],
    ["Parte 4 · Los análisis", "Part 4 · The tests"],
    ["Parte 5 · Los resultados", "Part 5 · The results"],
    ["Parte 6 · Los consejos", "Part 6 · The advice"]
  ],
  partExercises: [
    {
      answer: "b",
      newWords: 3,
      options: [
        ["a", "Маша уже выздоровела и вернулась на работу.", "Todavía está enferma y solo vuelve a trabajar una semana después.", "She is still ill and returns to work only a week later."],
        ["b", "После переезда Маша стала уставать и кашлять; Анна обещает записать её к врачу, а Дмитрий готов подождать в коридоре.", "", ""],
        ["c", "Витя советует не идти в поликлинику.", "Es él quien insiste en que debe ir.", "He is the one who insists she should go."],
        ["d", "Анна не знает телефон поликлиники.", "Dice que tiene el número y la registra para el día siguiente.", "She says she has the number and books her for the next day."],
        ["e", "Они приезжают в поликлинику вечером.", "Salen de casa temprano por la mañana.", "They leave home early in the morning."]
      ]
    },
    {
      answer: "a",
      newWords: 4,
      options: [
        ["a", "В зале поликлиники назначенный на девять тридцать приём заставляет их ждать, пока регистратор направит Машу на второй этаж к кабинету врача.", "", ""],
        ["b", "Талон у них на десять часов утра.", "El talón es a las nueve y media.", "Their slot is at half past nine."],
        ["c", "Регистратор отправляет Машу на первый этаж.", "La envía al segundo piso.", "She sends her to the second floor."],
        ["d", "Маша оставила паспорт дома.", "Lleva el pasaporte y los análisis antiguos.", "She has her passport and old test results."],
        ["e", "Кабинет врача находится налево.", "Está a la derecha por el pasillo.", "It is on the right along the corridor."]
      ]
    },
    {
      answer: "c",
      newWords: 4,
      options: [
        ["a", "Врач спрашивает только о работе Маши.", "Pregunta por la tos y la temperatura.", "He asks about the cough and temperature."],
        ["b", "Кашель начался вчера, а температура неделю назад.", "Fue al revés: tos hacía una semana y fiebre ayer.", "It was the other way round: a week of cough and fever yesterday."],
        ["c", "Врач расспрашивает о кашле и температуре, внимательно слушает грудь и направляет Машу на общий анализ крови и рентген, а медсестра выдаёт направления.", "", ""],
        ["d", "Маша сама знает, где сдавать анализы.", "Dmitry pregunta el camino y la enfermera lo indica.", "Dmitry asks the way and the nurse shows them."],
        ["e", "Врач не назначает обследование.", "Ordena un análisis de sangre y una radiografía.", "He orders a blood test and an X-ray."]
      ]
    },
    {
      answer: "d",
      newWords: 4,
      options: [
        ["a", "Кровь сдают в кабинете врача на втором этаже.", "Es en el laboratorio de la planta baja.", "It is in the laboratory on the ground floor."],
        ["b", "Медсестра испугалась и ушла.", "Le toma la sangre del dedo y la tranquiliza.", "She takes blood from her finger and calms her down."],
        ["c", "Дмитрий покупает еду в кафе.", "Compra agua en la cafetería del centro.", "He buys water at the clinic canteen."],
        ["d", "Пока Маша сдаёт кровь в лаборатории на первом этаже, друзья ждут её и покупают воду в буфете, результаты обещают завтра после обеда.", "", ""],
        ["e", "Результаты должны прийти сегодня утром.", "Los prometen mañana después de comer.", "They are promised for tomorrow afternoon."]
      ]
    },
    {
      answer: "b",
      newWords: 4,
      options: [
        ["a", "В анализах обнаружили воспаление.", "El médico dice que no hay inflamación.", "The doctor says there is no inflammation."],
        ["b", "На следующий день анализы приходят на телефон, и врач спокойно объясняет, что воспаления нет, но нужно отдыхать больше и выписывает витамины.", "", ""],
        ["c", "Маша прочитала результаты один раз.", "Los leyó dos veces.", "She read them twice."],
        ["d", "Врач не хочет объяснять цифры.", "Las explica tranquilamente en el despacho.", "He explains them calmly in his office."],
        ["e", "Анна не просит показаться ещё раз.", "Anna sugiere volver para que explique los resultados.", "Anna suggests going back to have the results explained."]
      ]
    },
    {
      answer: "e",
      newWords: 3,
      options: [
        ["a", "Анна забывает записать советы.", "Los anota en su cuaderno.", "She writes them in her notebook."],
        ["b", "Дмитрий советует не спать до одиннадцати.", "Promete recordarle el té y el sueño.", "He promises to remind her about tea and sleep."],
        ["c", "Врач запрещает гулять.", "Recomienda caminar cada día.", "He recommends walking every day."],
        ["d", "Через неделю Маша ещё кашляет.", "Ya no tose y vuelve al trabajo.", "She no longer coughs and is back at work."],
        ["e", "Анна записывает врачебные советы, Дмитрий обещает напоминать о чае и сне, а через неделю Маша уже работает без кашля.", "", ""]
      ]
    }
  ],
  finals: [
    {
      ru: "Почему Маша идёт в поликлинику?",
      es: "¿Por qué va Masha al ambulatorio?",
      en: "Why does Masha go to the clinic?",
      evidence: ["s01", "s02", "s03"],
      answer: "b",
      trap: "palabra",
      newWords: 3,
      options: [
        ["a", "Она хочет получить справку для работы.", "No se menciona ningún certificado.", "No certificate is mentioned."],
        ["b", "После переезда Маша часто устаёт и кашляет по утрам; хотя она списывала это на ремонт, Витя настоял на визите к врачу.", "", ""],
        ["c", "Ей нужно сдать анализы для поездки.", "Los análisis llegan después de la consulta.", "The tests come after the appointment."],
        ["d", "Анна работает в этой поликлинике.", "Anna solo conoce el número y ayuda con la cita.", "Anna only knows the number and helps with the booking."],
        ["e", "Она просто сопровождает Витю.", "Es Vitya quien la anima a ir.", "It is Vitya who encourages her to go."]
      ]
    },
    {
      ru: "Кто записывает Машу к врачу?",
      es: "¿Quién reserva la cita con el médico para Masha?",
      en: "Who books Masha's appointment with the doctor?",
      evidence: ["s04", "s06"],
      answer: "a",
      trap: "persona",
      newWords: 3,
      options: [
        ["a", "Анна знает телефон поликлиники, вводит данные Маши в телефон и называет время приёма, поэтому визит назначен на завтра утром.", "", ""],
        ["b", "Витя звонит по телефону.", "Anna introduce los datos; Vitya solo insiste en ir.", "Anna enters the data; Vitya only insists on going."],
        ["c", "Регистратор на входе.", "El registro solo comprueba los documentos allí.", "The receptionist only checks documents there."],
        ["d", "Дмитрий через приложение.", "Dmitry ofrece esperar en el pasillo.", "Dmitry offers to wait in the corridor."],
        ["e", "Сама Маша.", "Ella temía que no quedaran turnos.", "She was afraid there would be no slots left."]
      ]
    },
    {
      ru: "Во сколько назначен приём?",
      es: "¿A qué hora es la cita?",
      en: "What time is the appointment?",
      evidence: ["s10"],
      answer: "c",
      trap: "numero",
      newWords: 3,
      options: [
        ["a", "В десять часов утра.", "El talón es a las nueve y media.", "The slot is at half past nine."],
        ["b", "В девять пятнадцать.", "Faltan quince minutos para las diez, no para las nueve.", "It is a quarter to ten, not a quarter past nine."],
        ["c", "Талон рассчитан на девять тридцать, поэтому друзья ждут в холле и смотрят на табло, пока не объявят их номер.", "", ""],
        ["d", "После обеда.", "La cita es por la mañana.", "The appointment is in the morning."],
        ["e", "В восемь вечера.", "Salen de casa temprano y el talón es matutino.", "They leave early and the slot is in the morning."]
      ]
    },
    {
      ru: "Куда направляет регистратор Машу?",
      es: "¿A dónde envía la recepcionista a Masha?",
      en: "Where does the receptionist send Masha?",
      evidence: ["s13", "s14"],
      answer: "d",
      trap: "direccion",
      newWords: 4,
      options: [
        ["a", "В лабораторию на первый этаж.", "Primero va al consultorio del segundo piso.", "She first goes to the doctor's office on the second floor."],
        ["b", "В буфет.", "El bufete aparece más tarde, con Dmitry.", "The canteen appears later, with Dmitry."],
        ["c", "К выходу из поликлиники.", "La envían a la sala de espera del piso superior.", "She is sent to the waiting area upstairs."],
        ["d", "После проверки документов регистратор отправляет Машу на второй этаж, а кабинет врача находится направо, если идти по коридору от лестницы.", "", ""],
        ["e", "Налево по коридору.", "Dmitry dice que el consultorio está a la derecha.", "Dmitry says the surgery is on the right."]
      ]
    },
    {
      ru: "О чём врач спрашивает Машу?",
      es: "¿Qué le pregunta el médico a Masha?",
      en: "What does the doctor ask Masha?",
      evidence: ["s18", "s19"],
      answer: "c",
      trap: "palabra",
      newWords: 4,
      options: [
        ["a", "О его собственной работе.", "El médico pregunta por los síntomas de ella.", "The doctor asks about her symptoms."],
        ["b", "О цене квартиры.", "Ese tema pertenece a otra historia.", "That topic belongs to another story."],
        ["c", "Её спрашивают, как давно появился кашель и была ли температура; Маша отвечает, что кашель начался неделю назад, а жар был вчера.", "", ""],
        ["d", "О результатах анализов.", "Los resultados llegan al día siguiente.", "The results arrive the next day."],
        ["e", "О том, где живут её друзья.", "Nadie hace esa pregunta en el consultorio.", "Nobody asks that in the surgery."]
      ]
    },
    {
      ru: "Какие исследования назначает врач?",
      es: "¿Qué pruebas prescribe el médico?",
      en: "What tests does the doctor prescribe?",
      evidence: ["s22", "s24"],
      answer: "e",
      trap: "palabra",
      newWords: 4,
      options: [
        ["a", "Только рентген.", "También pide un análisis general de sangre.", "He also orders a general blood test."],
        ["b", "Анализ мочи и ультразвук.", "No se mencionan esas pruebas.", "Those tests are not mentioned."],
        ["c", "Врач не назначает ничего.", "Ordena dos exploraciones.", "He orders two examinations."],
        ["d", "Маша сама выбирает анализы.", "Es el médico quien los indica.", "It is the doctor who indicates them."],
        ["e", "Врач направляет её на общий анализ крови и рентген, а медсестра выдаёт бумаги с направлениями и объясняет, где их сдавать.", "", ""]
      ]
    },
    {
      ru: "Где берут кровь у Маши?",
      es: "¿Dónde le extraen sangre a Masha?",
      en: "Where do they take Masha's blood?",
      evidence: ["s25", "s27"],
      answer: "a",
      trap: "lugar",
      newWords: 4,
      options: [
        ["a", "Кровь берут в лаборатории на первом этаже, где медсестра быстро и спокойно делает всё необходимое и поддерживает Машу во время процедуры.", "", ""],
        ["b", "В кабинете стоматолога.", "No hay dentista en esta historia.", "There is no dentist in this story."],
        ["c", "В буфете.", "Allí Dmitry compra agua.", "That is where Dmitry buys water."],
        ["d", "На улице у входа.", "La extracción ocurre dentro del edificio.", "The blood draw happens inside the building."],
        ["e", "Дома.", "Van a la policlínica para hacerse las pruebas.", "They go to the clinic for the tests."]
      ]
    },
    {
      ru: "Когда обещают результаты анализов?",
      es: "¿Cuándo prometen los resultados de los análisis?",
      en: "When are the test results promised?",
      evidence: ["s29", "s32"],
      answer: "d",
      trap: "tiempo",
      newWords: 4,
      options: [
        ["a", "Сразу через полчаса.", "Anna dice que será al día siguiente.", "Anna says it will be the next day."],
        ["b", "Вечером того же дня.", "Los prometen para mañana después de comer.", "They are promised for tomorrow afternoon."],
        ["c", "Через неделю.", "Una semana después Masha ya trabaja.", "A week later Masha is already working."],
        ["d", "Результаты должны прийти завтра после обеда, поэтому друзья возвращаются домой и Анна уточняет, как их получить без лишнего визита в поликлинику.", "", ""],
        ["e", "Никогда, их не выдают.", "Al día siguiente llegan al teléfono.", "They arrive by phone the next day."]
      ]
    },
    {
      ru: "Что показывают результаты?",
      es: "¿Qué muestran los resultados?",
      en: "What do the results show?",
      evidence: ["s34", "s37"],
      answer: "b",
      trap: "negacion",
      newWords: 4,
      options: [
        ["a", "Сильное воспаление.", "El médico dice que no hay inflamación.", "The doctor says there is no inflammation."],
        ["b", "Исследования не выявили воспаления, но врач всё же советует больше отдыхать, потому что Маша недавно переехала и много работала.", "", ""],
        ["c", "Ошибку в анализах.", "Los resultados son normales.", "The results are normal."],
        ["d", "Нужно немедленно лечь в больницу.", "Solo recomienda descanso y paseos.", "He only recommends rest and walks."],
        ["e", "Машу не нужно было обследовать.", "El propio médico ordenó los análisis.", "The doctor himself ordered the tests."]
      ]
    },
    {
      ru: "Что выписывает врач в конце приёма?",
      es: "¿Qué receta el médico al final de la consulta?",
      en: "What does the doctor prescribe at the end of the appointment?",
      evidence: ["s40", "s46"],
      answer: "a",
      trap: "palabra",
      newWords: 3,
      options: [
        ["a", "Врач выписывает витамины и советует ежедневные прогулки, поэтому по дороге домой друзья заходят в аптеку и покупают их для Маши.", "", ""],
        ["b", "Только чай и мёд.", "Receta vitaminas y paseos; el té lo recuerda Dmitry.", "He prescribes vitamins and walks; tea is Dmitry's reminder."],
        ["c", "Лекарства от кашля.", "No menciona jarabes ni medicamentos.", "No syrups or medicines are mentioned."],
        ["d", "Направление в другую поликлинику.", "La consulta termina con consejos y vitaminas.", "The visit ends with advice and vitamins."],
        ["e", "Ничего, врач просто улыбается.", "Sí hay recomendaciones escritas.", "There are written recommendations."]
      ]
    },
    {
      ru: "Кто помогает Маше соблюдать советы врача?",
      es: "¿Quién ayuda a Masha a seguir los consejos del médico?",
      en: "Who helps Masha follow the doctor's advice?",
      evidence: ["s42", "s43"],
      answer: "c",
      trap: "persona",
      newWords: 4,
      options: [
        ["a", "Только Витя.", "En esas instrucciones participan Anna y Dmitry.", "Anna and Dmitry take part in those instructions."],
        ["b", "Медсестра из лаборатории.", "Ella solo hizo la extracción.", "She only drew the blood."],
        ["c", "Дмитрий обещает напоминать ей про чай и сон, а Анна записывает советы, чтобы полчаса прогулки и ранний сон стали привычкой.", "", ""],
        ["d", "Регистратор.", "Comprobó los documentos al principio.", "She checked the documents at the start."],
        ["e", "Никто, Маша всё делает одна.", "Sus amigos la ayudan de forma explícita.", "Her friends help her explicitly."]
      ]
    },
    {
      ru: "Как Маша чувствует себя через неделю?",
      es: "¿Cómo se encuentra Masha una semana después?",
      en: "How does Masha feel a week later?",
      evidence: ["s47", "s48"],
      answer: "d",
      trap: "tiempo",
      newWords: 4,
      options: [
        ["a", "Она всё ещё кашляет по утрам.", "Ya no tose.", "She no longer coughs."],
        ["b", "Она боится идти в поликлинику.", "El lugar ya no le parece terrorífico.", "The place no longer seems frightening to her."],
        ["c", "Она уезжает к морю.", "El viaje en tren será más adelante.", "The train trip comes later."],
        ["d", "Через неделю она снова работает и почти не кашляет, а поликлиника, куда она так боялась идти, кажется теперь обычным местом.", "", ""],
        ["e", "Она не может выйти из дома.", "Vuelve al trabajo sin problemas.", "She is back at work without problems."]
      ]
    }
  ]
});
