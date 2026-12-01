// B2 · На работе: proyecto, plazos y error corregido, adaptado de Дорога в Россию 3.

import { buildV3Context } from "../escucha-v3-builder";

export const B2_RABOTA = buildV3Context({
  id: "b2-rabota",
  level: "B2",
  labelRu: "На работе",
  title: ["En el trabajo", "At work"],
  description: [
    "Anna y Dmitry preparan un proyecto para un cliente; entre reuniones, plazos y un error en el informe, aprenden a corregirlo juntos.",
    "Anna and Dmitry prepare a project for a client; between meetings, deadlines and an error in the report, they learn to fix it together."
  ],
  requires: ["b2-bolnica"],
  sourceLabel: "Дорога в Россию 3",
  sourceReference: "Урок «На работе» и диалоги о совещании, переработанные как оригинальный рассказ",
  story: [
    ["s01", "narrator", "В понедельник утром Анна и Дмитрий приходят в офис на двенадцатом этаже."],
    ["s02", "narrator", "Начальник Елена Викторовна собирает команду в переговорной номер четыре."],
    ["s03", "dmitry", "Она всегда начинает планёрку ровно в десять."],
    ["s04", "anna", "Сегодня мы получим проект для нового клиента."],
    ["s05", "narrator", "Елена Викторовна ставит срок: пятница, конец рабочего дня."],
    ["s06", "dmitry", "Нужно подготовить отчёт на трёх страницах и пятнадцать слайдов."],
    ["s07", "narrator", "Мария из отдела аналитики приносит таблицы с данными за квартал."],
    ["s08", "anna", "Я возьму отчёт, а Дмитрий займётся презентацией."],

    ["s09", "narrator", "Во вторник совещание начинается на десять минут раньше."],
    ["s10", "narrator", "Елена Викторовна задаёт вопросы и почти не хвалит работу."],
    ["s11", "anna", "Она спрашивает, почему в цифрах нет объяснения."],
    ["s12", "dmitry", "Я записываю каждое замечание, их оказалось семь."],
    ["s13", "narrator", "Босс переносит срок на четверг и добавляет сравнение с прошлым годом."],
    ["s14", "maria", "Я пришлю обновлённые данные после обеда, они уже готовы."],
    ["s15", "anna", "Мы останемся допоздна, но всё сделаем вовремя."],
    ["s16", "dmitry", "Киваю, хотя понимаю, что времени почти нет."],

    ["s17", "narrator", "Среда проходит за компьютерами, в офисе уже почти никого нет."],
    ["s18", "anna", "Стоп, в таблице Марии перепутаны два столбца."],
    ["s19", "dmitry", "Я проверю формулы, может быть, ошибка в расчёте."],
    ["s20", "narrator", "Они сверяют цифры с письмом клиента и находят расхождение в двенадцати процентах."],
    ["s21", "anna", "Я боялась сказать начальнику, но лучше признать это сейчас."],
    ["s22", "dmitry", "Давай позвоним Марии, она знает источник этих данных."],
    ["s23", "narrator", "Мария отвечает сразу и признаёт, что отправила старую версию файла."],
    ["s24", "narrator", "Анна исправляет таблицу, а Дмитрий пересчитывает итоги в презентации."],

    ["s25", "narrator", "В четверг в одиннадцать тридцать команда снова идёт в переговорную."],
    ["s26", "narrator", "Елена Викторовна открывает отчёт и сразу видит несовпадение."],
    ["s27", "anna", "Это моя ошибка, я не сверила финальную цифру с источником."],
    ["s28", "narrator", "Начальник не повышает голос, но просит объяснить каждую цифру."],
    ["s29", "dmitry", "Мы нашли причину, старый файл уже заменён новым."],
    ["s30", "narrator", "Елена Викторовна даёт двадцать минут и просит прийти с исправленным вариантом."],
    ["s31", "maria", "Я принесу правильную выгрузку, она лежит у меня на почте."],
    ["s32", "narrator", "Анна выходит из переговорной с ноутбуком, Дмитрий идёт следом."],

    ["s33", "narrator", "За двадцать минут они переписывают выводы и меняют три слайда."],
    ["s34", "dmitry", "Я убираю старые числа и добавляю сравнение с прошлым годом."],
    ["s35", "anna", "Перепроверяй каждую строку, больше ошибок быть не должно."],
    ["s36", "narrator", "Мария приносит распечатку и помогает сверить итоговую сумму."],
    ["s37", "narrator", "Анна переписывает заключение в более спокойных словах."],
    ["s38", "dmitry", "Готово, но теперь документ выглядит убедительно."],
    ["s39", "narrator", "Они возвращаются, когда на часах без пятнадцати двенадцать."],
    ["s40", "narrator", "Елена Викторовна кивает и просит показать исправленный слайд."],

    ["s41", "narrator", "Анна показывает новую таблицу, и цифры наконец совпадают."],
    ["s42", "narrator", "Начальник говорит, что работа проделана серьёзно и ошибка исправлена честно."],
    ["s43", "dmitry", "Мы сделали выводы и записали, как проверять файлы дальше."],
    ["s44", "maria", "В следующий раз я буду писать дату версии в имени файла."],
    ["s45", "narrator", "Проект принимают, клиент получит презентацию в понедельник."],
    ["s46", "anna", "Я больше не боюсь признавать ошибку, если сразу исправляю её."],
    ["s47", "narrator", "Вечером они идут в кафе напротив офиса и смеются."],
    ["s48", "narrator", "Дмитрий говорит, что самая трудная часть работы — быть внимательным вместе."]
  ],
  parts: [
    ["Parte 1 · El encargo", "Part 1 · The assignment"],
    ["Parte 2 · El jefe exigente", "Part 2 · The demanding boss"],
    ["Parte 3 · El error", "Part 3 · The mistake"],
    ["Parte 4 · La reunión", "Part 4 · The meeting"],
    ["Parte 5 · La corrección", "Part 5 · The correction"],
    ["Parte 6 · La solución", "Part 6 · The solution"]
  ],
  partExercises: [
    {
      answer: "b",
      newWords: 4,
      options: [
        ["a", "Анна и Дмитрий идут к клиенту в понедельник утром.", "Van a la oficina; el cliente recibirá la presentación después.", "They go to the office; the client will get the presentation later."],
        ["b", "В понедельник Елена Викторовна даёт Анне и Дмитрию проект для клиента, а Мария приносит квартальные данные, при этом отчёт нужно сдать в пятницу в конце рабочего дня.", "", ""],
        ["c", "Начальник даёт отчёт Марии.", "María aporta los datos; el informe lo redacta Anna.", "Maria provides the data; Anna writes the report."],
        ["d", "Дмитрий пишет отчёт, а Анна делает слайды.", "Es al revés: Anna redacta el informe y Dmitry prepara la presentación.", "It is the other way round: Anna writes the report and Dmitry prepares the slides."],
        ["e", "Срок сдают в четверг.", "El plazo inicial era el viernes; después lo adelantaron.", "The original deadline was Friday; later it was brought forward."]
      ]
    },
    {
      answer: "a",
      newWords: 4,
      options: [
        ["a", "На совещании во вторник начальник критикует отсутствие объяснений, переносит срок на четверг и просит добавить сравнение с прошлым годом, а Дмитрий записывает семь замечаний.", "", ""],
        ["b", "Елена Викторовна хвалит каждый слайд.", "Casi no elogia el trabajo y hace preguntas difíciles.", "She hardly praises the work and asks tough questions."],
        ["c", "Совещание начинается в десять, как всегда.", "Ese día empezó diez minutos antes.", "That day it began ten minutes early."],
        ["d", "Мария забирает отчёт домой.", "Ella promete enviar los datos actualizados después de comer.", "She promises to send the updated data after lunch."],
        ["e", "Анна отказывается работать допоздна.", "Anna dice que se quedarán hasta tarde para entregar a tiempo.", "Anna says they will stay late to deliver on time."]
      ]
    },
    {
      answer: "c",
      newWords: 4,
      options: [
        ["a", "Анна сразу звонит начальнику и признаётся.", "Primero duda, luego llama a María para averiguar la causa.", "She hesitates first, then calls Maria to find the cause."],
        ["b", "Ошибка находится в презентации, а не в таблице.", "El error está en la tabla y después se corrigen las diapositivas.", "The error is in the table and later the slides are corrected."],
        ["c", "В среду Анна замечает, что в таблице перепутаны столбцы, Дмитрий проверяет формулы, и они вместе находят расхождение в двенадцати процентах, когда Мария признаёт старую версию файла.", "", ""],
        ["d", "Мария отправляет самую свежую выгрузку.", "Ella admite que envió una versión antigua del archivo.", "She admits she sent an old version of the file."],
        ["e", "Они ждут до утра, чтобы исправить цифры.", "Trabajan el miércoles por la noche y corrigen el archivo.", "They work on Wednesday evening and fix the file."]
      ]
    },
    {
      answer: "d",
      newWords: 4,
      options: [
        ["a", "Встреча проходит в понедельник в десять.", "La corrección se presenta el jueves a las once y media.", "The correction is presented on Thursday at half past eleven."],
        ["b", "Начальник повышает голос и увольняет Анну.", "No eleva la voz; les da veinte minutos para corregir.", "He does not raise his voice; he gives them twenty minutes to fix it."],
        ["c", "Дмитрий молчит и не объясняет причину.", "Dmitry explica que el archivo viejo ya fue sustituido.", "Dmitry explains the old file has been replaced."],
        ["d", "В четверг в переговорной номер четыре начальник видит несовпадение в отчёте, Анна честно признаёт свою ошибку, и команда получает двадцать минут на исправление вместе с Марией.", "", ""],
        ["e", "Мария приносит принтер из другого отдела.", "Trae una impresión con los datos correctos.", "She brings a printout with the correct data."]
      ]
    },
    {
      answer: "b",
      newWords: 4,
      options: [
        ["a", "Они меняют весь отчёт и пишут пятьдесят слайдов.", "Cambian tres diapositivos y reescriben las conclusiones.", "They change three slides and rewrite the conclusions."],
        ["b", "За двадцать минут они меняют три слайда, Анна переписывает выводы, Дмитрий добавляет прошлогодние числа, а Мария помогает сверить итоговую сумму и не допустить неточностей.", "", ""],
        ["c", "Анна не проверяет каждую строку.", "Anna pide a Dmitry que revise cada línea.", "Anna asks Dmitry to check every line."],
        ["d", "Заключение остаётся прежним.", "Anna lo vuelve a redactar con un tono más tranquilo.", "She rewrites it in a calmer tone."],
        ["e", "Они возвращаются ровно в двенадцать.", "Vuelven a las doce menos cuarto.", "They come back at a quarter to twelve."]
      ]
    },
    {
      answer: "c",
      newWords: 4,
      options: [
        ["a", "Клиент отвергает презентацию.", "El proyecto se acepta y se entregará el lunes.", "The project is accepted and will be delivered on Monday."],
        ["b", "Начальник требует переделать всё заново.", "El jefe queda satisfecho con la corrección honesta.", "The boss is satisfied with the honest correction."],
        ["c", "Начальник доволен исправленным отчётом, проект принимают, а Анна с Дмитрием решают всегда проверять файлы вместе и признавать ошибки сразу, обсуждая их вечером в кафе.", "", ""],
        ["d", "Мария уходит из компании.", "Ella propone escribir la fecha de la versión en el nombre del archivo.", "She suggests putting the version date in the file name."],
        ["e", "Анна по-прежнему боится говорить об ошибках.", "Anna dice que ya no tiene miedo si corrige enseguida.", "Anna says she is no longer afraid if she corrects it at once."]
      ]
    }
  ],
  finals: [
    {
      ru: "Где проходит планёрка?",
      es: "¿Dónde se celebra la reunión de planeación?",
      en: "Where is the planning meeting held?",
      evidence: ["s02", "s04"],
      answer: "a",
      trap: "lugar",
      newWords: 3,
      options: [
        ["a", "В переговорной номер четыре на двенадцатом этаже, куда Елена Викторовна собирает команду в понедельник ровно в десять утра, чтобы обсудить новый проект для клиента.", "", ""],
        ["b", "В кафе напротив офиса.", "El café aparece al final, con el trabajo ya terminado.", "The café appears at the end, after the work is done."],
        ["c", "В отделе аналитики Марии.", "María trabaja allí, pero la reunión es en la sala cuatro.", "Maria works there, but the meeting is in room four."],
        ["d", "У клиента в офисе.", "El cliente recibe la presentación más adelante.", "The client receives the presentation later."],
        ["e", "В библиотеке рядом с домом.", "Ese lugar pertenece a otro relato del curso.", "That place belongs to another story in the course."]
      ]
    },
    {
      ru: "Какой срок сначала поставил начальник?",
      es: "¿Qué plazo fijó primero el jefe?",
      en: "What deadline did the boss set first?",
      evidence: ["s05", "s06"],
      answer: "c",
      trap: "tiempo",
      newWords: 3,
      options: [
        ["a", "Четверг.", "El jefe lo adelantó al jueves el martes siguiente.", "The boss moved it to Thursday the following Tuesday."],
        ["b", "Понедельник.", "El lunes fue el encargo, no la entrega.", "Monday was the assignment, not the delivery."],
        ["c", "Пятница, конец рабочего дня, и к этому времени Анна должна подготовить отчёт на трёх страницах вместе с пятнадцатью слайдами для презентации новому клиенту без задержки.", "", ""],
        ["d", "Среда вечером.", "El miércoles lo pasaron revisando los datos.", "Wednesday was spent checking the data."],
        ["e", "Двадцать минут.", "Ese es el tiempo que dieron para corregir el informe.", "That is the time given to correct the report."]
      ]
    },
    {
      ru: "Кто приносит данные за квартал?",
      es: "¿Quién trae los datos del trimestre?",
      en: "Who brings the quarterly data?",
      evidence: ["s07", "s08"],
      answer: "d",
      trap: "persona",
      newWords: 3,
      options: [
        ["a", "Елена Викторовна.", "Ella da las instrucciones, no las tablas.", "She gives the instructions, not the tables."],
        ["b", "Клиент.", "El cliente es el destinatario de la presentación.", "The client is the recipient of the presentation."],
        ["c", "Дмитрий.", "Dmitry se encarga de las diapositivas de la presentación.", "Dmitry handles the slides of the presentation."],
        ["d", "Мария из отдела аналитики, а Анна берёт на себя отчёт, тогда как Дмитрий отвечает за слайды, и всё это начинается в понедельник после планёрки в переговорной.", "", ""],
        ["e", "Никто, данные уже были в отчёте.", "María los trae expresamente el lunes.", "Maria brings them expressly on Monday."]
      ]
    },
    {
      ru: "Что не понравилось начальнику на совещании?",
      es: "¿Qué no le gustó al jefe en la reunión?",
      en: "What did the boss dislike at the meeting?",
      evidence: ["s10", "s11"],
      answer: "b",
      trap: "negacion",
      newWords: 3,
      options: [
        ["a", "Количество слайдов.", "Pidió quince y nadie se opuso.", "He asked for fifteen and nobody objected."],
        ["b", "Отсутствие объяснений к цифрам, потому что Елена Викторовна почти не хвалила работу и спросила, откуда взялись данные, хотя Дмитрий внимательно записал все семь замечаний.", "", ""],
        ["c", "Опоздание на совещание.", "Empezó diez minutos antes, pero nadie llegó tarde.", "It began ten minutes early, but nobody was late."],
        ["d", "Работу Марии.", "La crítica se centró en las cifras del informe.", "The criticism focused on the figures in the report."],
        ["e", "Ничего, она похвалила команду.", "El texto dice que casi no elogia la labor.", "The text says she hardly praises the work."]
      ]
    },
    {
      ru: "Сколько замечаний записал Дмитрий?",
      es: "¿Cuántas observaciones anotó Dmitry?",
      en: "How many remarks did Dmitry write down?",
      evidence: ["s12"],
      answer: "e",
      trap: "numero",
      newWords: 3,
      options: [
        ["a", "Пять.", "El texto dice siete.", "The text says seven."],
        ["b", "Пятнадцать.", "Quince es el número de diapositivas previstas.", "Fifteen is the planned number of slides."],
        ["c", "Двенадцать.", "Doce es el porcentaje de diferencia.", "Twelve is the percentage difference."],
        ["d", "Три.", "Tres es el número de páginas del informe.", "Three is the number of pages in the report."],
        ["e", "Семь замечаний, которые он аккуратно записал во время совещания, чтобы потом не пропустить ни одного требования начальника, и Анна перечитала их перед сдачей отчёта.", "", ""]
      ]
    },
    {
      ru: "В чём была ошибка в таблице?",
      es: "¿Cuál era el error en la tabla?",
      en: "What was the error in the table?",
      evidence: ["s18", "s20"],
      answer: "c",
      trap: "palabra",
      newWords: 4,
      options: [
        ["a", "В неправильной дате файла.", "La fecha se añadió como mejora al final.", "The date was added as an improvement at the end."],
        ["b", "В старых слайдах.", "El error estaba en los datos de la tabla.", "The error was in the table data."],
        ["c", "В перепутанных столбцах и расхождении в двенадцать процентов, которое они заметили, сверяя цифры с письмом клиента, пока Мария не признала, что случайно отправила старую версию файла.", "", ""],
        ["d", "В отсутствии сравнения.", "Eso lo pidió el jefe, no fue un error.", "That was requested by the boss, not an error."],
        ["e", "В подписи начальника.", "No se menciona ninguna firma.", "No signature is mentioned."]
      ]
    },
    {
      ru: "Когда команда снова пришла в переговорную?",
      es: "¿Cuándo volvió el equipo a la sala de reuniones?",
      en: "When did the team return to the meeting room?",
      evidence: ["s25"],
      answer: "a",
      trap: "tiempo",
      newWords: 3,
      options: [
        ["a", "В четверг в одиннадцать тридцать они снова пришли в ту же комнату, через день после того как нашли старый файл, а исправленный вариант принесли без пятнадцати двенадцать.", "", ""],
        ["b", "В понедельник в десять.", "Ese día fue el encargo inicial.", "That was the initial assignment day."],
        ["c", "Во вторник рано утром.", "El martes fue la primera reunión, no la corrección.", "Tuesday was the first meeting, not the correction."],
        ["d", "В среду вечером.", "El miércoles lo pasaron corrigiendo en los ordenadores.", "Wednesday was spent correcting at the computers."],
        ["e", "В пятницу.", "El viernes era el plazo inicial, cambiado después.", "Friday was the original deadline, later changed."]
      ]
    },
    {
      ru: "Кто признал ошибку на совещании в четверг?",
      es: "¿Quién reconoció el error en la reunión del jueves?",
      en: "Who admitted the mistake at Thursday's meeting?",
      evidence: ["s27", "s29"],
      answer: "d",
      trap: "persona",
      newWords: 3,
      options: [
        ["a", "Дмитрий.", "Él explicó la causa después de que Anna hablara.", "He explained the cause after Anna spoke."],
        ["b", "Мария.", "Ella lo admitió el miércoles por teléfono, no en la reunión.", "She admitted it on Wednesday by phone, not in the meeting."],
        ["c", "Елена Викторовна.", "Ella encontró el error, pero no lo cometió.", "She found the error but did not make it."],
        ["d", "Анна, которая сразу сказала, что не сверила финальную цифру с источником, и только потом Дмитрий объяснил причину, хотя начальник не повысил голоса и попросил объяснить цифры.", "", ""],
        ["e", "Никто, все молчали.", "Anna habló abiertamente ante el jefe.", "Anna spoke openly in front of the boss."]
      ]
    },
    {
      ru: "Сколько минут дали на исправление?",
      es: "¿Cuántos minutos dieron para corregirlo?",
      en: "How many minutes were given to fix it?",
      evidence: ["s30", "s33"],
      answer: "b",
      trap: "numero",
      newWords: 3,
      options: [
        ["a", "Десять.", "Fueron veinte minutos.", "It was twenty minutes."],
        ["b", "Двадцать минут, и за это время они успели переписать выводы, заменить три слайда и сверить итог при помощи Марии, принёсшей правильную распечатку из отдела аналитики.", "", ""],
        ["c", "Пятнадцать.", "Ese es el número de diapositivas previstas.", "That is the planned number of slides."],
        ["d", "Тридцать.", "El texto dice veinte minutos.", "The text says twenty minutes."],
        ["e", "Ни одной, их уволили.", "Recibieron tiempo y el proyecto fue aceptado.", "They were given time and the project was accepted."]
      ]
    },
    {
      ru: "Куда идёт Дмитрий после переговорной?",
      es: "¿Adónde va Dmitry tras la reunión?",
      en: "Where does Dmitry go after the meeting?",
      evidence: ["s32", "s39"],
      answer: "c",
      trap: "direccion",
      newWords: 3,
      options: [
        ["a", "В отдел аналитики.", "María está allí, pero Dmitry sale con Anna.", "Maria is there, but Dmitry leaves with Anna."],
        ["b", "К клиенту.", "La presentación se envía el lunes.", "The presentation is sent on Monday."],
        ["c", "С Анной вниз по коридору, чтобы за компьютером подготовить исправленный вариант и вернуться снова к переговорной номер четыре, когда часы показывают без пятнадцати двенадцать.", "", ""],
        ["d", "В кафе напротив офиса.", "El café es al final del día, con el proyecto ya aceptado.", "The café comes at the end of the day, after the project is accepted."],
        ["e", "Домой на двенадцатый этаж.", "El piso doce es la oficina, no su casa.", "The twelfth floor is the office, not his home."]
      ]
    },
    {
      ru: "Чего Анна не сделала до первого показа отчёта?",
      es: "¿Qué no hizo Anna antes de la primera presentación del informe?",
      en: "What hadn't Anna done before the first presentation of the report?",
      evidence: ["s21", "s27"],
      answer: "e",
      trap: "negacion",
      newWords: 3,
      options: [
        ["a", "Не записала замечания.", "Quien los escribía era Dmitry.", "Dmitry was the one writing them down."],
        ["b", "Не получила данные.", "María se los trajo el lunes.", "Maria brought them on Monday."],
        ["c", "Не подготовила слайды.", "Dmitry se encargó de ellos.", "Dmitry handled them."],
        ["d", "Не пришла на совещание.", "Estaba en la sala número cuatro.", "She was in room number four."],
        ["e", "Не сверила последнюю цифру с первоисточником, поэтому сначала испугалась признаться, но потом сказала правду начальнику и вместе с Дмитрием устранила ошибку за двадцать минут.", "", ""]
      ]
    },
    {
      ru: "Что сказала Анна вечером в кафе?",
      es: "¿Qué dijo Anna por la tarde en el café?",
      en: "What did Anna say in the café in the evening?",
      evidence: ["s46", "s48"],
      answer: "a",
      trap: "palabra",
      newWords: 3,
      options: [
        ["a", "После того как проект приняли, Анна сказала в кафе, что больше не боится признавать ошибку, если сразу исправляешь её, а Дмитрий согласился, что внимательность важна вдвоём.", "", ""],
        ["b", "Что она уходит из компании.", "Al contrario, se queda y aprende la lección.", "On the contrary, she stays and learns the lesson."],
        ["c", "Что клиент отказался от презентации.", "El cliente la recibirá el lunes.", "The client will receive it on Monday."],
        ["d", "Что начальник так и не простил ошибку.", "El jefe quedó satisfecho con la corrección.", "The boss was satisfied with the correction."],
        ["e", "Что Мария уволена.", "María propuso mejorar los nombres de los archivos.", "Maria suggested improving the file names."]
      ]
    }
  ]
});
