// A2 · Спорт: gimnasio, partido, lesión leve y recuperación, adaptado de las
// situaciones de Дорога в Россию como historia continua.

import { buildV3Context } from "../escucha-v3-builder";

export const A2_SPORT = buildV3Context({
  id: "a2-sport",
  level: "A2",
  labelRu: "Спорт",
  title: ["Deportes", "Sports"],
  description: [
    "Anna y Dmitry se citan en el gimnasio, juegan un partido y sufren una lesión leve que cambia sus planes; María y el médico ayudan en la recuperación.",
    "Anna and Dmitry meet at the gym, play a match and suffer a slight injury that changes their plans; Maria and the doctor help with the recovery."
  ],
  requires: ["a2-kafe"],
  sourceLabel: "Дорога в Россию",
  sourceReference: "Unidad «Спорт», situaciones de gimnasio y salud adaptadas como relato original",
  story: [
    ["s01", "narrator", "Утро субботы. Анна и Дмитрий встречаются у ворот стадиона."],
    ["s02", "anna", "Сегодня у нас тренировка, а потом футбольный матч."],
    ["s03", "narrator", "Дмитрий несёт сумку с кроссовками и бутылкой воды."],
    ["s04", "dmitry", "Я взял две бутылки: одну для тебя, другую для себя."],
    ["s05", "narrator", "У входа висит расписание занятий на весь день."],
    ["s06", "anna", "Смотри, в зале сейчас свободно, мы начинаем вовремя."],
    ["s07", "narrator", "Анна проверяет часы: без четверти девять."],
    ["s08", "dmitry", "Тогда идём быстрее, места у тренажёров уже заняты."],

    ["s09", "narrator", "В зале тихо, только музыка и шаги на беговой дорожке."],
    ["s10", "maria", "Здравствуйте! Я сегодня помогаю тренеру в этом зале."],
    ["s11", "anna", "Мария, мы хотим размяться перед матчем."],
    ["s12", "narrator", "Мария показывает упражнения для плеч и спины."],
    ["s13", "dmitry", "Я делаю десять приседаний, потом ещё пять."],
    ["s14", "narrator", "Анна стоит рядом и считает вслух до пятнадцати."],
    ["s15", "maria", "Не торопитесь, дышите ровно и смотрите на меня."],
    ["s16", "narrator", "После разминки они пьют воду и идут к турнику."],

    ["s17", "narrator", "На поле у парка уже собрались две команды."],
    ["s18", "dmitry", "Нас позвали в команду синих, я играю в защите."],
    ["s19", "anna", "А я буду болеть за вас и вести счёт."],
    ["s20", "narrator", "Судья свистит, и мяч уходит к красным."],
    ["s21", "dmitry", "Я перехватываю мяч и передаю его партнёру."],
    ["s22", "narrator", "Через минуту синие забивают первый гол."],
    ["s23", "anna", "Один ноль! Мы ведём, это наш лучший матч!"],
    ["s24", "maria", "Красные играют быстро, будьте осторожны в штрафной."],

    ["s25", "narrator", "Во втором тайме Дмитрий бежит к мячу и спотыкается."],
    ["s26", "dmitry", "Ой, кажется, я подвернул лодыжку."],
    ["s27", "narrator", "Он садится на траву и снимает кроссовку."],
    ["s28", "anna", "Не вставай сразу, дай мне посмотреть."],
    ["s29", "maria", "Это похоже на лёгкое растяжение, здесь нет сильной боли?"],
    ["s30", "dmitry", "Боль есть, но я могу идти, правда."],
    ["s31", "narrator", "Анна помогает Дмитрию дойти до скамейки."],
    ["s32", "narrator", "Матч продолжается, но Дмитрий смотрит игру со скамейки."],

    ["s33", "narrator", "После матча они идут домой к Анне на автобусе."],
    ["s34", "anna", "Я принесу лёд и подушку, положи ногу выше."],
    ["s35", "narrator", "Дмитрий снимает носок, у лодыжки уже маленькая шишка."],
    ["s36", "maria", "Я позвоню врачу и передам, что случилось."],
    ["s37", "dmitry", "Скажите ему, что я только что играл в футбол."],
    ["s38", "narrator", "Врач по телефону советует покой и лёд на двадцать минут."],
    ["s39", "anna", "Завтра мы останемся дома, а послезавтра пойдём в зал."],
    ["s40", "narrator", "Мария оставляет домашнюю аптечку и уходит."],

    ["s41", "narrator", "Через два дня Дмитрий снова приходит к стадиону."],
    ["s42", "dmitry", "Лодыжка почти не болит, я готов к лёгкой тренировке."],
    ["s43", "anna", "Сегодня только ходьба и простые упражнения, без бега."],
    ["s44", "maria", "Хорошо, что вы слушали врача и не спешили."],
    ["s45", "narrator", "Они проходят полтора километра и останавливаются у турника."],
    ["s46", "dmitry", "В следующий раз мы сыграем ещё раз и победим."],
    ["s47", "anna", "Главное, что ты здоров, а голы подождут."],
    ["s48", "narrator", "Вечером друзья пьют чай и смеются над своим первым матчем."]
  ],
  parts: [
    ["Parte 1 · La cita en el estadio", "Part 1 · Meeting at the stadium"],
    ["Parte 2 · La sesión de entrenamiento", "Part 2 · The training session"],
    ["Parte 3 · El partido", "Part 3 · The match"],
    ["Parte 4 · Una lesión leve", "Part 4 · A slight injury"],
    ["Parte 5 · La recuperación en casa", "Part 5 · Recovery at home"],
    ["Parte 6 · La vuelta al entrenamiento", "Part 6 · Back to training"]
  ],
  partExercises: [
    {
      answer: "c",
      newWords: 3,
      options: [
        ["a", "Анна и Дмитрий едут к стадиону на велосипедах.", "Se encuentran en las puertas y llevan una bolsa; no hay bicicletas.", "They meet at the gate and carry a bag; no bicycles are mentioned."],
        ["b", "В субботу утром друзья остаются дома и спят.", "Se levantan temprano y salen; no se quedan en casa.", "They get up early and go out; they do not stay at home."],
        ["c", "К субботнему утру друзья договорились вместе тренироваться в зале, а затем сыграть в футбол.", "", ""],
        ["d", "У входа в зал висит расписание поездов на весь день.", "Es un horario de clases, no de trenes.", "It is a class timetable, not a train schedule."],
        ["e", "Дмитрий забыл бутылку воды дома и просит воды у Анны.", "Lleva dos botellas y ofrece una a Anna.", "He carries two bottles and offers one to Anna."]
      ]
    },
    {
      answer: "a",
      newWords: 4,
      options: [
        ["a", "Мария помогает тренеру и показывает друзьям упражнения перед игрой, а те считают повторения вслух.", "", ""],
        ["b", "Мария запрещает им разминаться и отправляет домой.", "Al contrario, les muestra ejercicios y les pide que respiren.", "On the contrary, she shows them exercises and tells them to breathe."],
        ["c", "Дмитрий делает двадцать приседаний, а Анна отдыхает.", "Hace diez y luego cinco más; Anna cuenta en voz alta.", "He does ten and then five more; Anna counts aloud."],
        ["d", "Тренер сердится и выгоняет их из зала.", "El entrenador no aparece; María ayuda y nadie se marcha.", "The coach does not appear; Maria helps and nobody leaves."],
        ["e", "Они пьют сок и сразу идут домой.", "Beben agua y se dirigen a la barra.", "They drink water and walk towards the bar."]
      ]
    },
    {
      answer: "e",
      newWords: 3,
      options: [
        ["a", "Красные забивают первый гол сразу после свистка.", "El primer gol lo meten los azules; los rojos no marcan.", "The first goal is scored by the blues; the reds do not score."],
        ["b", "Анна играет в защите, а Дмитрий ведёт счёт.", "Dmitry juega en defensa y Anna lleva el marcador.", "Dmitry plays in defence and Anna keeps the score."],
        ["c", "Судья отменяет гол, и счёт остаётся нулевым.", "El árbitro pita el inicio y los azules marcan; no hay anulación.", "The referee starts the game and the blues score; no goal is disallowed."],
        ["d", "Мария уходит с поля, потому что её команда проигрывает.", "María sólo advierte que los rojos juegan rápido.", "Maria only warns that the reds play fast."],
        ["e", "В игре против красных синие ведут после гола, который забили через минуту после свистка.", "", ""]
      ]
    },
    {
      answer: "d",
      newWords: 4,
      options: [
        ["a", "Дмитрий падает в первом тайме и ломает руку.", "Es en el segundo tiempo y se lastima el tobillo, sin fractura.", "It is in the second half and he hurts his ankle, with no fracture."],
        ["b", "Анна сразу вызывает скорую и увозит его в больницу.", "No hay ambulancia; se sienta en la hierba y luego en el banco.", "There is no ambulance; he sits on the grass and then on the bench."],
        ["c", "Мария говорит, что боль сильная и нужна операция.", "Dice que parece un esguince leve y pregunta por el dolor.", "She says it looks like a mild sprain and asks about the pain."],
        ["d", "Когда Дмитрий спотыкается во втором тайме, Анна и Мария помогают ему сесть и осмотреть лодыжку.", "", ""],
        ["e", "Дмитрий убегает домой, и матч останавливают.", "El partido sigue y él lo ve desde el banco.", "The match goes on and he watches from the bench."]
      ]
    },
    {
      answer: "b",
      newWords: 3,
      options: [
        ["a", "Врач приезжает и делает Дмитрию укол.", "El médico llama por teléfono y recomienda reposo y hielo.", "The doctor calls by phone and recommends rest and ice."],
        ["b", "Дома Анна даёт Дмитрию лёд и советует держать ногу высоко, пока врач отвечает по телефону.", "", ""],
        ["c", "Мария оставляет ключи и уходит, не сказав ни слова.", "Deja un botiquín casero y antes habla con el médico.", "She leaves a first-aid kit and talks to the doctor first."],
        ["d", "Анна велит Дмитрию бегать весь вечер.", "Al contrario, habla de quedarse en casa y descansar.", "On the contrary, she talks about staying at home and resting."],
        ["e", "У лодыжки нет даже маленькой шишки.", "El texto menciona una pequeña hinchazón.", "The text mentions a small swelling."]
      ]
    },
    {
      answer: "e",
      newWords: 4,
      options: [
        ["a", "Дмитрий бегает полтора километра и снова травмирует лодыжку.", "Sólo camina y hace ejercicios sencillos, sin correr.", "He only walks and does simple exercises, without running."],
        ["b", "Анна сердится на Дмитрия за его возвращение.", "Anna lo apoya y dice que lo importante es su salud.", "Anna supports him and says his health matters most."],
        ["c", "Они сразу играют новый матч и выигрывают.", "Hablan de un próximo partido, pero hoy sólo entrenan.", "They talk about a future match, but today they only train."],
        ["d", "Мария запрещает им приходить к стадиону.", "María felicita a Dmitry por haber escuchado al médico.", "Maria congratulates Dmitry for listening to the doctor."],
        ["e", "Через два дня Дмитрий возвращается к лёгкой тренировке, а Анна напоминает, что важнее здоровье, не голы.", "", ""]
      ]
    }
  ],
  finals: [
    {
      ru: "Где друзья встречаются в начале рассказа?",
      es: "¿Dónde se encuentran los amigos al principio de la historia?",
      en: "Where do the friends meet at the beginning of the story?",
      evidence: ["s01", "s05"],
      answer: "c",
      trap: "lugar",
      newWords: 2,
      options: [
        ["a", "Они встречаются в кафе на углу улицы.", "El lugar es la entrada del estadio, no un café.", "The place is the stadium entrance, not a café."],
        ["b", "Друзья ждут друг друга у библиотеки.", "Se ven en las puertas del estadio.", "They meet at the stadium gates."],
        ["c", "Друзья сходятся у входа на стадион рано утром в субботу, перед занятием и игрой.", "", ""],
        ["d", "Встреча назначена у кассы магазина.", "No hay tienda; es la entrada al estadio.", "There is no shop; it is the stadium entrance."],
        ["e", "Они приходят к стадиону в воскресенье вечером.", "Es sábado por la mañana.", "It is Saturday morning."]
      ]
    },
    {
      ru: "Что лежит в сумке Дмитрия?",
      es: "¿Qué hay en la bolsa de Dmitry?",
      en: "What is in Dmitry's bag?",
      evidence: ["s03", "s04"],
      answer: "a",
      trap: "caso",
      newWords: 2,
      options: [
        ["a", "В его сумке лежат кроссовки для тренировки и вода, которую он принёс для Анны.", "", ""],
        ["b", "В сумке лежат только два полотенца.", "Hay zapatillas y una botella de agua.", "There are trainers and a bottle of water."],
        ["c", "Он несёт мяч и форму синей команды.", "El balón aparece en el campo, no en la bolsa.", "The ball appears on the field, not in the bag."],
        ["d", "Дмитрий оставил сумку дома.", "El texto dice que la lleva consigo.", "The text says he carries it with him."],
        ["e", "В сумке лежит аптечка врача.", "El botiquín lo trae María al final.", "Maria brings the first-aid kit at the end."]
      ]
    },
    {
      ru: "Во сколько Анна проверяет часы?",
      es: "¿A qué hora mira Anna el reloj?",
      en: "What time does Anna check her watch?",
      evidence: ["s07"],
      answer: "d",
      trap: "tiempo",
      newWords: 2,
      options: [
        ["a", "Часы показывают ровно девять.", "Son las ocho y cuarenta y cinco.", "It is eight forty-five."],
        ["b", "Анна смотрит часы после матча.", "Lo hace antes de entrar en el gimnasio.", "She does it before entering the gym."],
        ["c", "До тренировки остаётся час.", "Faltan quince minutos.", "Fifteen minutes are left."],
        ["d", "Анна смотрит на часы незадолго до девяти, когда до начала занятий осталось всего пятнадцать минут.", "", ""],
        ["e", "Дмитрий проверяет часы, а Анна нет.", "Es Anna quien mira el reloj.", "It is Anna who checks the watch."]
      ]
    },
    {
      ru: "Сколько приседаний делает Дмитрий?",
      es: "¿Cuántas sentadillas hace Dmitry?",
      en: "How many squats does Dmitry do?",
      evidence: ["s13", "s14"],
      answer: "b",
      trap: "numero",
      newWords: 3,
      options: [
        ["a", "Он делает пятнадцать приседаний сразу.", "Son diez y luego cinco más.", "It is ten and then five more."],
        ["b", "Сначала он делает десять приседаний, а потом добавляет ещё пять, и Анна считает до пятнадцати.", "", ""],
        ["c", "Анна делает упражнения, а Дмитрий отдыхает.", "Dmitry hace las sentadillas y Anna las cuenta.", "Dmitry does the squats and Anna counts them."],
        ["d", "Он повторяет упражнение пять раз.", "Diez primero y cinco después; en total quince.", "Ten first and five afterwards; fifteen altogether."],
        ["e", "Счёт останавливается на десяти.", "Anna cuenta hasta quince.", "Anna counts up to fifteen."]
      ]
    },
    {
      ru: "Кто забивает первый гол?",
      es: "¿Quién marca el primer gol?",
      en: "Who scores the first goal?",
      evidence: ["s18", "s22", "s23"],
      answer: "e",
      trap: "persona",
      newWords: 3,
      options: [
        ["a", "Гол забивают красные.", "El gol es de los azules.", "The goal is scored by the blues."],
        ["b", "Дмитрий забивает гол сам.", "Dmitry juega de defensa y hace una pasada; el gol lo marca el equipo.", "Dmitry plays in defence and makes a pass; the team scores the goal."],
        ["c", "Мария забивает первый гол.", "María sólo avisa de que los rojos juegan rápido.", "Maria only warns that the reds play fast."],
        ["d", "Судья гол не засчитывает.", "El juez pita y el gol se cuenta; el marcador es uno a cero.", "The referee whistles and the goal counts; the score is one to nil."],
        ["e", "Первый мяч в ворота красных отправляют синие через минуту после начала матча на поле у парка.", "", ""]
      ]
    },
    {
      ru: "Что делает Дмитрий во втором тайме?",
      es: "¿Qué hace Dmitry en el segundo tiempo?",
      en: "What does Dmitry do in the second half?",
      evidence: ["s25", "s26"],
      answer: "c",
      trap: "tiempo",
      newWords: 3,
      options: [
        ["a", "В первом тайме он получает травму.", "Ocurre en el segundo tiempo.", "It happens in the second half."],
        ["b", "Он забивает второй гол и радуется.", "Corre hacia el balón y se lesiona.", "He runs towards the ball and gets hurt."],
        ["c", "Во второй части матча он бежит за мячом, спотыкается и говорит, что подвернул лодыжку.", "", ""],
        ["d", "Дмитрий уходит с поля без слов.", "Dice en voz alta que se torció el tobillo.", "He says aloud that he twisted his ankle."],
        ["e", "Он остаётся в раздевалке весь тайм.", "Está en el campo cuando ocurre.", "He is on the field when it happens."]
      ]
    },
    {
      ru: "Как Мария называет травму Дмитрия?",
      es: "¿Cómo llama María la lesión de Dmitry?",
      en: "What does Maria call Dmitry's injury?",
      evidence: ["s29", "s38"],
      answer: "a",
      trap: "palabra",
      newWords: 3,
      options: [
        ["a", "Мария предполагает лёгкое растяжение, а врач советует отдых и холодные компрессы на короткое время.", "", ""],
        ["b", "Она говорит о серьёзном переломе.", "Es un esguince leve, sin fractura.", "It is a mild sprain, with no fracture."],
        ["c", "Мария называет это простудой.", "Se lastimó el tobillo jugando.", "He hurt his ankle while playing."],
        ["d", "Врач советует сразу бегать.", "Recomienda descanso y frío.", "He recommends rest and cold."],
        ["e", "Она считает, что боль совсем не чувствуется.", "Dmitry dice que sí hay dolor.", "Dmitry says there is pain."]
      ]
    },
    {
      ru: "Куда Анна помогает Дмитрию дойти?",
      es: "¿Adónde ayuda Anna a llegar a Dmitry?",
      en: "Where does Anna help Dmitry get to?",
      evidence: ["s31", "s32"],
      answer: "d",
      trap: "direccion",
      newWords: 3,
      options: [
        ["a", "Она ведёт его прямо домой, не дожидаясь конца матча.", "Se sienta en el banco y ve el partido.", "He sits on the bench and watches the match."],
        ["b", "Она отправляет его в раздевалку к врачу.", "No hay médico allí; es un banco junto al campo.", "There is no doctor there; it is a bench by the field."],
        ["c", "Дмитрий сам идёт к автобусу.", "Anna lo ayuda hasta el banco.", "Anna helps him as far as the bench."],
        ["d", "Анна поддерживает его и ведёт к скамейке, откуда он смотрит продолжение игры, не выходя на поле.", "", ""],
        ["e", "Она ведёт его к машине скорой помощи.", "No hay ambulancia en esta escena.", "There is no ambulance in this scene."]
      ]
    },
    {
      ru: "Что Мария оставляет у Анны?",
      es: "¿Qué deja María en casa de Anna?",
      en: "What does Maria leave at Anna's home?",
      evidence: ["s36", "s40"],
      answer: "b",
      trap: "persona",
      newWords: 2,
      options: [
        ["a", "Она оставляет бутылку воды и кроссовки.", "Es un botiquín casero.", "It is a household first-aid kit."],
        ["b", "Перед уходом Мария оставляет у Анны аптечку для дома и сначала говорит с врачом.", "", ""],
        ["c", "Мария забирает аптечку с собой.", "La deja en casa de Anna.", "She leaves it at Anna's home."],
        ["d", "Она приносит торт для Дмитрия.", "No hay pastel; trae un botiquín.", "There is no cake; she brings a first-aid kit."],
        ["e", "Врач оставляет аптечку, а Мария уходит раньше.", "Es María quien la trae y la deja.", "It is Maria who brings it and leaves it."]
      ]
    },
    {
      ru: "Сколько времени врач советует держать лёд?",
      es: "¿Cuánto tiempo aconseja el médico mantener el hielo?",
      en: "How long does the doctor advise keeping the ice on?",
      evidence: ["s38"],
      answer: "e",
      trap: "numero",
      newWords: 3,
      options: [
        ["a", "Пять минут.", "El médico dice veinte.", "The doctor says twenty."],
        ["b", "Два часа.", "Son veinte minutos.", "It is twenty minutes."],
        ["c", "Всю ночь.", "Sólo veinte minutos.", "Only twenty minutes."],
        ["d", "Десять минут утром и десять вечером.", "No hay dos sesiones; es un periodo continuo de veinte minutos.", "There are no two sessions; it is one continuous period of twenty minutes."],
        ["e", "По совету врача лёд нужно держать у лодыжки двадцать минут, а не весь вечер подряд.", "", ""]
      ]
    },
    {
      ru: "Что Анна говорит о следующих днях?",
      es: "¿Qué dice Anna sobre los próximos días?",
      en: "What does Anna say about the next days?",
      evidence: ["s39", "s41"],
      answer: "c",
      trap: "tiempo",
      newWords: 3,
      options: [
        ["a", "Они идут в зал уже завтра.", "Anna dice que mañana se quedan en casa.", "Anna says they are staying at home tomorrow."],
        ["b", "Дмитрий должен лежать неделю.", "Sólo habla de mañana y pasado mañana.", "She only talks about tomorrow and the day after."],
        ["c", "Анна предлагает провести завтрашний день дома и вернуться в зал только послезавтра, когда станет легче.", "", ""],
        ["d", "Анна предлагает сразу идти на стадион.", "Al contrario, propone quedarse en casa.", "On the contrary, she suggests staying at home."],
        ["e", "Послезавтра они едут к врачу в поликлинику.", "Pasado mañana vuelven al gimnasio.", "The day after tomorrow they return to the gym."]
      ]
    },
    {
      ru: "Что важнее для Анны в конце истории?",
      es: "¿Qué es lo más importante para Anna al final de la historia?",
      en: "What matters most to Anna at the end of the story?",
      evidence: ["s46", "s47"],
      answer: "a",
      trap: "palabra",
      newWords: 3,
      options: [
        ["a", "Для Анны главное, чтобы Дмитрий был здоров, поэтому голы и победа могут подождать до лучшего дня.", "", ""],
        ["b", "Для Анны главное победить в следующем матче.", "Dice que los goles pueden esperar.", "She says the goals can wait."],
        ["c", "Она сердится, что Дмитрий не забил гол.", "Se preocupa por su salud, no por el marcador.", "She cares about his health, not the score."],
        ["d", "Анна считает, что тренировки больше не нужны.", "Hoy hacen una sesión ligera.", "Today they do a light training session."],
        ["e", "Главное для неё — новые кроссовки.", "Habla de la salud de Dmitry.", "She talks about Dmitry's health."]
      ]
    }
  ]
});
