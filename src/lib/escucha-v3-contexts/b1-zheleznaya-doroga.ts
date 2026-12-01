// B1 · Железная дорога: viaje en tren a orillas del mar, con billetes,
// andén, equipaje, retraso y cambio de vagón. Adaptado de la unidad
// «Железная дорога» de «Дорога в Россию 3». Anna y Dmitry ayudan y despiden.

import { buildV3Context } from "../escucha-v3-builder";

export const B1_ZHELEZNAYA_DOROGA = buildV3Context({
  id: "b1-zheleznaya-doroga",
  level: "B1",
  labelRu: "Железная дорога",
  title: ["El viaje en tren", "The train journey"],
  description: [
    "Ya recuperada, Masha viaja con Vitya al mar: Anna y Dmitry consiguen los billetes y los despiden, pero una avería retrasa el tren y obliga a cambiar de vagón.",
    "Now recovered, Masha travels with Vitya to the sea: Anna and Dmitry get the tickets and see them off, but a fault delays the train and forces a carriage change."
  ],
  requires: ["b1-poliklinika"],
  sourceLabel: "Libro «Дорога в Россию 3»",
  sourceReference: "Unidad «Железная дорога», adaptada como relato original",
  story: [
    ["s01", "narrator", "После лечения Маша и Витя решают поехать к морю на поезде."],
    ["s02", "maria", "Я давно не видела моря и очень хочу посмотреть на берег."],
    ["s03", "narrator", "Витя открывает расписание и ищет ночной поезд."],
    ["s04", "dmitry", "Я помогу купить билеты, у меня есть приложение железной дороги."],
    ["s05", "anna", "Возьмите нижние полки, так удобнее с чемоданами."],
    ["s06", "narrator", "Они выбирают места в шестом вагоне и оплачивают билеты."],
    ["s07", "maria", "Сколько часов ехать? Я возьму книгу и подушку."],
    ["s08", "narrator", "Витя отвечает: «Двенадцать часов, но поезд идёт ночью»."],

    ["s09", "narrator", "Утром они приезжают на вокзал за час до отправления."],
    ["s10", "anna", "Объявление только что повторили: поезд отправляется в девять двадцать."],
    ["s11", "narrator", "Витя везёт два чемодана и небольшую сумку."],
    ["s12", "dmitry", "Давайте найдём третью платформу, там указан наш поезд."],
    ["s13", "narrator", "На перроне много людей, и часы показывают без пятнадцати девять."],
    ["s14", "maria", "Я боюсь опоздать и всё время смотрю на табло."],
    ["s15", "narrator", "Дмитрий помогает донести чемодан до вагона."],
    ["s16", "narrator", "Анна машет им вслед и желает хорошей дороги."],

    ["s17", "narrator", "В вагоне жарко, и Маша открывает окно."],
    ["s18", "maria", "Где положить сумку? На верхней полке места нет."],
    ["s19", "narrator", "Витя ставит чемодан под стол и садится у окна."],
    ["s20", "narrator", "Внезапно по радио объявляют, что поезд задерживается."],
    ["s21", "narrator", "Пассажиры волнуются: поезд уже стоит двадцать минут."],
    ["s22", "narrator", "Проводница объясняет: «Задержка из-за ремонта путей, будет ещё полчаса»."],
    ["s23", "maria", "Хорошо, что билеты уже есть и места сохранены."],
    ["s24", "narrator", "Маша достаёт книгу, но не может сосредоточиться."],

    ["s25", "narrator", "Проводница снова заходит в купе и просит их перейти в другой вагон."],
    ["s26", "maria", "Почему? Наши вещи уже здесь."],
    ["s27", "narrator", "Она говорит: «В этом вагоне заменили оборудование, поэтому всех переводят в седьмой»."],
    ["s28", "narrator", "Витя быстро собирает сумку и помогает Маше встать."],
    ["s29", "maria", "Я держу билеты, а ты возьми чемодан."],
    ["s30", "narrator", "Они идут по перрону мимо длинного состава."],
    ["s31", "narrator", "На перроне Анна и Дмитрий всё ещё машут им руками."],
    ["s32", "narrator", "В седьмом вагоне их встречает новая проводница."],

    ["s33", "narrator", "Поезд наконец трогается, и за окном убегают дома."],
    ["s34", "maria", "Смотри, река! Вода блестит на солнце."],
    ["s35", "narrator", "Витя достаёт еду из сумки и предлагает Маше чай."],
    ["s36", "narrator", "Проводница приносит стаканы и улыбается."],
    ["s37", "anna", "Я пишу Маше, что дома всё в порядке."],
    ["s38", "maria", "Жаль, что друзья не едут с нами."],
    ["s39", "narrator", "Витя показывает Маше ответ от Дмитрия."],
    ["s40", "dmitry", "Отдыхайте и ничего не волнуйтесь."],

    ["s41", "narrator", "К вечеру поезд подъезжает к городу у моря."],
    ["s42", "maria", "Я вижу море! Оно такое синее."],
    ["s43", "narrator", "Они берут чемоданы и выходят на перрон."],
    ["s44", "narrator", "На перроне их ждёт тётя Вити с большим зонтом."],
    ["s45", "narrator", "Женщина обнимает Машу и помогает нести сумку."],
    ["s46", "maria", "Мы приехали, хотя поезд опаздывал и вагон менялся."],
    ["s47", "narrator", "Витя смеётся и говорит, что теперь всё позади."],
    ["s48", "narrator", "У моря они уже думают о следующем путешествии."]
  ],
  parts: [
    ["Parte 1 · Los billetes", "Part 1 · The tickets"],
    ["Parte 2 · La estación", "Part 2 · The station"],
    ["Parte 3 · El retraso", "Part 3 · The delay"],
    ["Parte 4 · El cambio de vagón", "Part 4 · Changing carriages"],
    ["Parte 5 · En marcha", "Part 5 · On the way"],
    ["Parte 6 · La llegada al mar", "Part 6 · Arriving at the sea"]
  ],
  partExercises: [
    {
      answer: "b",
      newWords: 4,
      options: [
        ["a", "Путешествие уже закончилось, и друзья рассказывают о море.", "Todavía están comprando billetes; el mar aparece al final.", "They are still buying tickets; the sea comes at the end."],
        ["b", "Друзья помогают купить билеты на ночной поезд до моря: нижние полки в шестом вагоне удобны для чемоданов, а дорога займёт двенадцать часов.", "", ""],
        ["c", "Маша не хочет ехать и остаётся дома.", "Ella misma dice que quiere ver la costa.", "She herself says she wants to see the coast."],
        ["d", "Билеты покупаются на дневной поезд.", "El tren sale por la noche.", "The train leaves at night."],
        ["e", "В поезде нет шестого вагона.", "Eligieron plazas en el sexto coche.", "They chose berths in the sixth carriage."]
      ]
    },
    {
      answer: "a",
      newWords: 4,
      options: [
        ["a", "На вокзале они появляются за час до отправления, разыскивают третью платформу и ждут поезд, который должен уйти в девять двадцать.", "", ""],
        ["b", "Они приезжают за пять минут до отправления.", "Llegan una hora antes.", "They arrive an hour early."],
        ["c", "Поезд стоит у первой платформы.", "Dmitry busca la tercera vía.", "Dmitry looks for platform three."],
        ["d", "Анна несёт оба чемодана.", "Es Vitya quien los lleva y Dmitry ayuda.", "Vitya carries them and Dmitry helps."],
        ["e", "Друзья уезжают вместе с ними.", "Se quedan y les desean buen viaje.", "They stay behind and wish them a good trip."]
      ]
    },
    {
      answer: "d",
      newWords: 4,
      options: [
        ["a", "Поезд задерживается из-за дождя.", "La causa es una reparación de la vía.", "The cause is track repairs."],
        ["b", "Ожидание продлится два часа.", "Serán unos treinta minutos más.", "It will be about thirty more minutes."],
        ["c", "Пассажиры выходят из вагона и уходят.", "Permanecen en el compartimento.", "They remain in the compartment."],
        ["d", "Уже в пути становится известно, что поезд стоит из-за ремонта путей: задержка продлится ещё полчаса, и Маша не может читать.", "", ""],
        ["e", "билеты пропали во время задержки.", "Los billetes están guardados y los asientos reservados.", "The tickets are safe and the berths reserved."]
      ]
    },
    {
      answer: "c",
      newWords: 4,
      options: [
        ["a", "Их переводят в пятый вагон.", "Los trasladan al séptimo coche.", "They are moved to the seventh carriage."],
        ["b", "Причина — поломка двери.", "Sustituyeron el equipo del coche sexto.", "They replaced the equipment in the sixth carriage."],
        ["c", "Из-за замены оборудования проводница переводит пассажиров в седьмой вагон, поэтому супруги собирают вещи и идут по перрону вдоль длинного состава.", "", ""],
        ["d", "Маша оставляет чемодан в старом вагоне.", "Recogen sus pertenencias y las llevan consigo.", "They collect their belongings and take them along."],
        ["e", "Анна забирает билеты себе.", "Masha sostiene los billetes.", "Masha holds the tickets."]
      ]
    },
    {
      answer: "e",
      newWords: 4,
      options: [
        ["a", "Поезд не трогается до утра.", "Finalmente se pone en marcha.", "It finally sets off."],
        ["b", "За окном видны только дома.", "También aparece un río brillante.", "A shining river appears too."],
        ["c", "Витя не делится едой.", "Saca comida y ofrece té a Masha.", "He takes out food and offers Masha tea."],
        ["d", "Проводница сердится.", "Trae vasos y sonríe.", "She brings cups and smiles."],
        ["e", "Когда поезд наконец трогается, Маша видит реку и солнце, а Витя угощает её чаем и передаёт продукты из сумки.", "", ""]
      ]
    },
    {
      answer: "b",
      newWords: 4,
      options: [
        ["a", "Вечером они только садятся в поезд.", "Ya han llegado a la ciudad costera.", "They have already reached the coastal town."],
        ["b", "К вечеру супруги приезжают к морю, где их встречает тётя Вити, помогает с сумкой и обнимает Машу на перроне.", "", ""],
        ["c", "Встречает их незнакомый контролёр.", "Es la tía de Vitya con un paraguas.", "It is Vitya's aunt with an umbrella."],
        ["d", "Они сразу едут обратно домой.", "Empiezan a pensar en otro viaje.", "They start thinking about another trip."],
        ["e", "Маша не говорит о приезде.", "Sí dice que han llegado aunque hubo retraso y cambio.", "She does say they arrived despite the delay and the change."]
      ]
    }
  ],
  finals: [
    {
      ru: "Куда едут Маша и Витя после лечения?",
      es: "¿A dónde van Masha y Vitya después del tratamiento?",
      en: "Where do Masha and Vitya go after the treatment?",
      evidence: ["s01", "s02"],
      answer: "a",
      trap: "direccion",
      newWords: 3,
      options: [
        ["a", "После лечения супруги выбирают поездку к морю: Маша давно мечтала увидеть берег, и Витя нашёл удобный ночной поезд в расписании.", "", ""],
        ["b", "Они едут в горы.", "El destino es el mar.", "The destination is the sea."],
        ["c", "Они остаются дома.", "Compran billetes y salen de viaje.", "They buy tickets and set off."],
        ["d", "Они едут в поликлинику.", "Esa visita ya terminó antes del viaje.", "That visit ended before the trip."],
        ["e", "Они едут к бабушке в деревню.", "La pariente aparece en la estación final, junto al mar.", "The relative appears at the final station, by the sea."]
      ]
    },
    {
      ru: "Кто помогает купить билеты?",
      es: "¿Quién ayuda a comprar los billetes?",
      en: "Who helps buy the tickets?",
      evidence: ["s04", "s05", "s06"],
      answer: "b",
      trap: "persona",
      newWords: 4,
      options: [
        ["a", "Кассир на вокзале.", "La compra se hace antes con la ayuda de los amigos.", "The purchase is made earlier with the friends' help."],
        ["b", "Дмитрий покупает билеты через приложение железной дороги, а Анна советует нижние полки в шестом вагоне, чтобы чемоданы не мешали.", "", ""],
        ["c", "Проводница в поезде.", "Ella aparece cuando ya están viajando.", "She appears once they are travelling."],
        ["d", "Тётя Вити.", "La tía los espera al llegar.", "The aunt waits for them on arrival."],
        ["e", "Никто, они покупают билеты сами.", "Amigos participan activamente en la compra.", "Friends take an active part in the purchase."]
      ]
    },
    {
      ru: "Сколько часов продолжается поездка?",
      es: "¿Cuántas horas dura el viaje?",
      en: "How many hours does the journey take?",
      evidence: ["s08"],
      answer: "c",
      trap: "numero",
      newWords: 4,
      options: [
        ["a", "Два часа.", "El texto dice doce horas.", "The text says twelve hours."],
        ["b", "Двадцать минут.", "Ese es el tiempo de espera por la avería.", "That is the waiting time due to the fault."],
        ["c", "Дорога занимает двенадцать часов, и супруги едут ночью, поэтому Маша берёт в поезд книгу, подушку и что-нибудь поесть для долгого вечера.", "", ""],
        ["d", "Полчаса.", "Es el retraso adicional, no el viaje.", "That is the extra delay, not the journey."],
        ["e", "Час.", "Llegan al вокзал con una hora de antelación.", "They reach the station an hour early."]
      ]
    },
    {
      ru: "Когда они приезжают на вокзал?",
      es: "¿Cuándo llegan a la estación?",
      en: "When do they arrive at the station?",
      evidence: ["s09"],
      answer: "d",
      trap: "tiempo",
      newWords: 3,
      options: [
        ["a", "За час после отправления.", "Llegan antes, no después.", "They arrive before, not after."],
        ["b", "В девять двадцать.", "Ese es el momento de salida del tren.", "That is the train's departure time."],
        ["c", "Поздно вечером.", "Es por la mañana.", "It is in the morning."],
        ["d", "Они появляются на вокзале за час до отправления, чтобы спокойно найти платформу и не спешить с чемоданами перед девятью двадцатью.", "", ""],
        ["e", "Только когда поезд уже ушёл.", "Todavía tienen tiempo de encontrar la vía.", "They still have time to find the platform."]
      ]
    },
    {
      ru: "На какой платформе стоит поезд?",
      es: "¿En qué vía está el tren?",
      en: "Which platform is the train on?",
      evidence: ["s12"],
      answer: "a",
      trap: "lugar",
      newWords: 3,
      options: [
        ["a", "Поезд стоит у третьей платформы, куда идут друзья с двумя чемоданами, сразу увидев номер на большом табло в зале ожидания.", "", ""],
        ["b", "У первой платформы.", "Dmitry propone buscar la tercera.", "Dmitry suggests finding platform three."],
        ["c", "У седьмой платформы.", "El séptimo es el vagón nuevo, no la vía.", "Seven is the new carriage, not the platform."],
        ["d", "У платформы у моря.", "El mar está al final del trayecto.", "The sea is at the end of the journey."],
        ["e", "Платформа не указана.", "El número aparece en el tablero.", "The number is shown on the board."]
      ]
    },
    {
      ru: "Что показывают часы на перроне?",
      es: "¿Qué hora marcan los relojes del andén?",
      en: "What time do the platform clocks show?",
      evidence: ["s13", "s14"],
      answer: "c",
      trap: "tiempo",
      newWords: 4,
      options: [
        ["a", "Ровно девять.", "Son las nueve menos cuarto.", "It is a quarter to nine."],
        ["b", "Девять двадцать.", "Esa es la hora de salida.", "That is the departure time."],
        ["c", "На перронных часах без пятнадцати девять, поэтому Маша волнуется и каждую минуту смотрит на табло с расписанием в ожидании поезда.", "", ""],
        ["d", "Полдень.", "Es por la mañana, antes de las nueve.", "It is morning, before nine."],
        ["e", "Часы сломаны.", "Funcionan y muestran la hora.", "They work and show the time."]
      ]
    },
    {
      ru: "Почему поезд задерживается?",
      es: "¿Por qué se retrasa el tren?",
      en: "Why is the train delayed?",
      evidence: ["s20", "s22"],
      answer: "e",
      trap: "palabra",
      newWords: 4,
      options: [
        ["a", "Из-за сильного ветра.", "La causa es la reparación de la vía.", "The cause is track repair work."],
        ["b", "Из-за поломки вагона.", "Más tarde cambian de coche, pero por otro motivo.", "They change carriages later for another reason."],
        ["c", "Поезд уже ушёл раньше.", "Está parado en la vía.", "It is standing on the track."],
        ["d", "Пассажиры опоздали.", "El retraso anunciado por radio afecta al tren.", "The announced delay affects the train."],
        ["e", "Проводница объявляет, что задержка случилась из-за ремонта путей, и предупреждает о ещё получасовом ожидании: пассажиры ждут в купе, и Маша не читает.", "", ""]
      ]
    },
    {
      ru: "Куда кладут вещи в вагоне?",
      es: "¿Dónde ponen el equipaje en el coche?",
      en: "Where do they put the luggage in the carriage?",
      evidence: ["s18", "s19"],
      answer: "d",
      trap: "caso",
      newWords: 4,
      options: [
        ["a", "На верхнюю полку.", "No hay sitio allí.", "There is no room there."],
        ["b", "На столик у окна.", "El maletín va debajo de la mesa.", "The suitcase goes under the table."],
        ["c", "В коридор.", "Los bultos quedan dentro del compartimento.", "The bags stay inside the compartment."],
        ["d", "Верхняя полка уже занята, поэтому Витя ставит чемодан под стол, а сумку оставляет рядом с собой у окна в купе.", "", ""],
        ["e", "В другой вагон сразу.", "Eso ocurre después, con el cambio.", "That happens later, with the carriage change."]
      ]
    },
    {
      ru: "Почему пассажиров переводят в другой вагон?",
      es: "¿Por qué trasladan a los pasajeros a otro coche?",
      en: "Why are passengers moved to another carriage?",
      evidence: ["s25", "s27"],
      answer: "b",
      trap: "numero",
      newWords: 4,
      options: [
        ["a", "Потому что в седьмом вагоне тоже ремонт.", "El cambio es desde el sexto hacia el séptimo.", "The move is from the sixth to the seventh carriage."],
        ["b", "В седьмой вагон их переводят из-за замены оборудования в шестом, и новая проводница встречает супругов уже на новом месте.", "", ""],
        ["c", "Потому что билеты были неправильными.", "Los billetes estaban en regla.", "The tickets were valid."],
        ["d", "Потому что Маша забыла сумку.", "Recogen todas sus pertenencias.", "They collect all their belongings."],
        ["e", "Потому что поезд уже прибыл.", "Todavía están en la estación de partida.", "They are still at the departure station."]
      ]
    },
    {
      ru: "Кто машет вслед уходящему поезду?",
      es: "¿Quiénes saludan con la mano al tren que se va?",
      en: "Who waves at the departing train?",
      evidence: ["s31", "s37"],
      answer: "c",
      trap: "persona",
      newWords: 4,
      options: [
        ["a", "Только проводница.", "Los amigos siguen en el andén.", "The friends are still on the platform."],
        ["b", "Тётя Вити.", "Ella espera al final del viaje.", "She waits at the end of the journey."],
        ["c", "Анна и Дмитрий остаются на перроне и машут уходящему поезду, а затем Анна пишет сообщение, что дома всё в порядке.", "", ""],
        ["d", "Никто, перрон пуст.", "Los amigos saludan y escriben después.", "The friends wave and write afterwards."],
        ["e", "Пассажиры соседнего вагона.", "Anna y Dmitry no viajan con ellos.", "Anna and Dmitry do not travel with them."]
      ]
    },
    {
      ru: "Что видит Маша за окном в пути?",
      es: "¿Qué ve Masha por la ventana durante el viaje?",
      en: "What does Masha see through the window on the way?",
      evidence: ["s34", "s35"],
      answer: "a",
      trap: "palabra",
      newWords: 4,
      options: [
        ["a", "За окном появляется широкая река, и вода ярко блестит на солнце, пока поезд идёт к морю, а Витя тем временем достаёт еду.", "", ""],
        ["b", "Только поля и коровы.", "También hay un río brillante.", "There is also a shining river."],
        ["c", "Море сразу после отправления.", "El mar aparece al anochecer.", "The sea appears at dusk."],
        ["d", "Ничего, окно закрыто.", "Masha abre la ventana y mira.", "Masha opens the window and looks out."],
        ["e", "Поликлинику.", "Esa escena queda atrás, antes del viaje.", "That scene is left behind, before the trip."]
      ]
    },
    {
      ru: "Кто встречает их у моря?",
      es: "¿Quién los recibe junto al mar?",
      en: "Who meets them by the sea?",
      evidence: ["s44", "s45"],
      answer: "e",
      trap: "persona",
      newWords: 4,
      options: [
        ["a", "Анна и Дмитрий.", "Se quedaron en su ciudad.", "They stayed in their own city."],
        ["b", "Проводница седьмого вагона.", "Se despide dentro del tren.", "She says goodbye inside the train."],
        ["c", "Кассир вокзала.", "No aparece al final.", "He does not appear at the end."],
        ["d", "Никто, перрон пуст.", "Hay una mujer con paraguas.", "There is a woman with an umbrella."],
        ["e", "На перроне их ждёт тётя Вити с большим зонтом: она обнимает Машу и сразу помогает нести тяжёлую сумку после долгой дороги.", "", ""]
      ]
    }
  ]
});
