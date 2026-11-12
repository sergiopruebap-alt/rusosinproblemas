"use client";

export type StageLevel = "A1" | "A2" | "B1" | "B2";

export interface LearningPhrase {
  id: string; // e.g. "s1-p1"
  stageId: number; // 1..15
  orderInStage: number; // 1..30 — progression within the stage (easy→hard)
  difficulty: 1 | 2 | 3; // 1=easy short, 2=medium, 3=long/formal
  ru: string; // the Russian phrase (natural, grammatically perfect, no accent marks)
  es: string; // Spanish translation
  en: string; // English translation
  note?: string; // optional short grammar/culture note in Spanish
}

export interface LearningStage {
  id: number; // 1..15
  themeRu: string; // Russian theme name
  themeEs: string; // Spanish theme name
  themeEn: string; // English theme name
  icon: string; // lucide icon name
  level: StageLevel;
  accent: string; // tailwind color base
  descriptionEs: string;
  descriptionEn: string;
  phrases: LearningPhrase[];
}

export const LEARNING_STAGES: LearningStage[] = [
  // ─────────────────────────────────────────────────────────────────
  // STAGE 1 — Знакомство (Greetings & introductions) — A1
  // ─────────────────────────────────────────────────────────────────
  {
    id: 1,
    themeRu: "Знакомство",
    themeEs: "Saludos y presentaciones",
    themeEn: "Greetings & introductions",
    icon: "Users",
    level: "A1",
    accent: "amber",
    descriptionEs:
      "Saludos básicos, presentarse uno mismo y mantener una primera conversación cortés en ruso.",
    descriptionEn:
      "Basic greetings, introducing yourself and holding a polite first conversation in Russian.",
    phrases: [
      { id: "s1-p1", stageId: 1, orderInStage: 1, difficulty: 1, ru: "Здравствуйте!", es: "¡Hola! (formal)", en: "Hello! (formal)", note: "«Здравствуйте» es el saludo formal, válido para cualquier hora del día." },
      { id: "s1-p2", stageId: 1, orderInStage: 2, difficulty: 1, ru: "Привет!", es: "¡Hola!", en: "Hi!", note: "«Привет» es informal, se usa con amigos y conocidos jóvenes." },
      { id: "s1-p3", stageId: 1, orderInStage: 3, difficulty: 1, ru: "Доброе утро!", es: "¡Buenos días!", en: "Good morning!" },
      { id: "s1-p4", stageId: 1, orderInStage: 4, difficulty: 1, ru: "Добрый день!", es: "¡Buenas tardes!", en: "Good afternoon!" },
      { id: "s1-p5", stageId: 1, orderInStage: 5, difficulty: 1, ru: "Добрый вечер!", es: "¡Buenas tardes!", en: "Good evening!" },
      { id: "s1-p6", stageId: 1, orderInStage: 6, difficulty: 1, ru: "Спасибо!", es: "¡Gracias!", en: "Thank you!" },
      { id: "s1-p7", stageId: 1, orderInStage: 7, difficulty: 1, ru: "Пожалуйста!", es: "¡De nada! / Por favor.", en: "You're welcome! / Please.", note: "«Пожалуйста» sirve tanto para «por favor» como para «de nada»." },
      { id: "s1-p8", stageId: 1, orderInStage: 8, difficulty: 1, ru: "Извините!", es: "¡Disculpe!", en: "Excuse me!" },
      { id: "s1-p9", stageId: 1, orderInStage: 9, difficulty: 1, ru: "До свидания!", es: "¡Adiós!", en: "Goodbye!" },
      { id: "s1-p10", stageId: 1, orderInStage: 10, difficulty: 1, ru: "Пока!", es: "¡Hasta luego!", en: "Bye!", note: "«Пока» es muy informal, solo con personas de confianza." },
      { id: "s1-p11", stageId: 1, orderInStage: 11, difficulty: 2, ru: "Меня зовут Карлос.", es: "Me llamo Carlos.", en: "My name is Carlos." },
      { id: "s1-p12", stageId: 1, orderInStage: 12, difficulty: 2, ru: "Моё имя — Мария.", es: "Mi nombre es María.", en: "My name is María." },
      { id: "s1-p13", stageId: 1, orderInStage: 13, difficulty: 2, ru: "Я из Испании.", es: "Soy de España.", en: "I'm from Spain." },
      { id: "s1-p14", stageId: 1, orderInStage: 14, difficulty: 2, ru: "Я испанец.", es: "Soy español.", en: "I'm Spanish.", note: "Masculino: «испанец»; femenino: «испанка»." },
      { id: "s1-p15", stageId: 1, orderInStage: 15, difficulty: 2, ru: "Очень приятно!", es: "¡Encantado!", en: "Nice to meet you!", note: "En español: «encantado» (m.) / «encantada» (f.)." },
      { id: "s1-p16", stageId: 1, orderInStage: 16, difficulty: 2, ru: "Как тебя зовут?", es: "¿Cómo te llamas?", en: "What's your name? (informal)" },
      { id: "s1-p17", stageId: 1, orderInStage: 17, difficulty: 2, ru: "Откуда вы?", es: "¿De dónde es usted?", en: "Where are you from? (formal/plural)" },
      { id: "s1-p18", stageId: 1, orderInStage: 18, difficulty: 2, ru: "Я живу в Мадриде.", es: "Vivo en Madrid.", en: "I live in Madrid." },
      { id: "s1-p19", stageId: 1, orderInStage: 19, difficulty: 2, ru: "Я говорю по-русски немного.", es: "Hablo un poco de ruso.", en: "I speak a little Russian." },
      { id: "s1-p20", stageId: 1, orderInStage: 20, difficulty: 2, ru: "Я учу русский язык.", es: "Estudio ruso.", en: "I'm learning Russian." },
      { id: "s1-p21", stageId: 1, orderInStage: 21, difficulty: 3, ru: "Меня зовут Анна, я из Мадрида, я учу русский язык уже год.", es: "Me llamo Anna, soy de Madrid y estudio ruso desde hace un año.", en: "My name is Anna, I'm from Madrid, and I've been learning Russian for a year." },
      { id: "s1-p22", stageId: 1, orderInStage: 22, difficulty: 3, ru: "Очень приятно познакомиться!", es: "¡Encantado de conocerle!", en: "Very nice to meet you!" },
      { id: "s1-p23", stageId: 1, orderInStage: 23, difficulty: 3, ru: "Где вы учитесь?", es: "¿Dónde estudia usted?", en: "Where do you study?" },
      { id: "s1-p24", stageId: 1, orderInStage: 24, difficulty: 3, ru: "Я работаю в университете.", es: "Trabajo en la universidad.", en: "I work at the university." },
      { id: "s1-p25", stageId: 1, orderInStage: 25, difficulty: 3, ru: "Как ваши дела?", es: "¿Cómo está?", en: "How are you? (formal)" },
      { id: "s1-p26", stageId: 1, orderInStage: 26, difficulty: 3, ru: "Спасибо, хорошо.", es: "Gracias, bien.", en: "Fine, thank you." },
      { id: "s1-p27", stageId: 1, orderInStage: 27, difficulty: 3, ru: "Извините, я не понимаю.", es: "Disculpe, no entiendo.", en: "Excuse me, I don't understand." },
      { id: "s1-p28", stageId: 1, orderInStage: 28, difficulty: 3, ru: "Повторите, пожалуйста.", es: "Por favor, repita.", en: "Please repeat." },
      { id: "s1-p29", stageId: 1, orderInStage: 29, difficulty: 3, ru: "Говорите медленнее, пожалуйста.", es: "Por favor, hable más despacio.", en: "Please speak more slowly." },
      { id: "s1-p30", stageId: 1, orderInStage: 30, difficulty: 3, ru: "Вы говорите по-английски?", es: "¿Habla usted inglés?", en: "Do you speak English?" },
    ],
  },

  // ─────────────────────────────────────────────────────────────────
  // STAGE 2 — Семья (Family) — A1
  // ─────────────────────────────────────────────────────────────────
  {
    id: 2,
    themeRu: "Семья",
    themeEs: "La familia",
    themeEn: "Family",
    icon: "Heart",
    level: "A1",
    accent: "rose",
    descriptionEs:
      "Vocabulario familiar, posesivos básicos y descripción de la propia familia en presente.",
    descriptionEn:
      "Family vocabulary, basic possessives and describing your family in the present tense.",
    phrases: [
      { id: "s2-p1", stageId: 2, orderInStage: 1, difficulty: 1, ru: "Это моя мама.", es: "Esta es mi madre.", en: "This is my mom." },
      { id: "s2-p2", stageId: 2, orderInStage: 2, difficulty: 1, ru: "Это мой папа.", es: "Este es mi padre.", en: "This is my dad." },
      { id: "s2-p3", stageId: 2, orderInStage: 3, difficulty: 1, ru: "У меня есть брат.", es: "Tengo un hermano.", en: "I have a brother." },
      { id: "s2-p4", stageId: 2, orderInStage: 4, difficulty: 1, ru: "У меня есть сестра.", es: "Tengo una hermana.", en: "I have a sister." },
      { id: "s2-p5", stageId: 2, orderInStage: 5, difficulty: 1, ru: "Мой сын студент.", es: "Mi hijo es estudiante.", en: "My son is a student." },
      { id: "s2-p6", stageId: 2, orderInStage: 6, difficulty: 1, ru: "Моя дочь учится.", es: "Mi hija estudia.", en: "My daughter studies." },
      { id: "s2-p7", stageId: 2, orderInStage: 7, difficulty: 1, ru: "Моя бабушка дома.", es: "Mi abuela está en casa.", en: "My grandma is at home." },
      { id: "s2-p8", stageId: 2, orderInStage: 8, difficulty: 1, ru: "Мой дедушка на пенсии.", es: "Mi abuelo está jubilado.", en: "My grandpa is retired." },
      { id: "s2-p9", stageId: 2, orderInStage: 9, difficulty: 1, ru: "Это мой дядя.", es: "Este es mi tío.", en: "This is my uncle." },
      { id: "s2-p10", stageId: 2, orderInStage: 10, difficulty: 1, ru: "Это моя тётя.", es: "Esta es mi tía.", en: "This is my aunt." },
      { id: "s2-p11", stageId: 2, orderInStage: 11, difficulty: 2, ru: "Мой папа работает инженером.", es: "Mi padre trabaja como ingeniero.", en: "My dad works as an engineer.", note: "Profesión en caso instrumental: «работает инженером»." },
      { id: "s2-p12", stageId: 2, orderInStage: 12, difficulty: 2, ru: "Моя сестра учится в школе.", es: "Mi hermana estudia en la escuela.", en: "My sister goes to school." },
      { id: "s2-p13", stageId: 2, orderInStage: 13, difficulty: 2, ru: "Мои бабушка и дедушка живут в Севилье.", es: "Mis abuelos viven en Sevilla.", en: "My grandparents live in Seville." },
      { id: "s2-p14", stageId: 2, orderInStage: 14, difficulty: 2, ru: "Моему брату двадцать лет.", es: "Mi hermano tiene veinte años.", en: "My brother is twenty years old.", note: "Edad en ruso: dativo + «лет» (años)." },
      { id: "s2-p15", stageId: 2, orderInStage: 15, difficulty: 2, ru: "Моей сестре пятнадцать лет.", es: "Mi hermana tiene quince años.", en: "My sister is fifteen years old." },
      { id: "s2-p16", stageId: 2, orderInStage: 16, difficulty: 2, ru: "Мои родители живут в Мадриде.", es: "Mis padres viven en Madrid.", en: "My parents live in Madrid." },
      { id: "s2-p17", stageId: 2, orderInStage: 17, difficulty: 2, ru: "У меня большая семья.", es: "Tengo una familia grande.", en: "I have a big family." },
      { id: "s2-p18", stageId: 2, orderInStage: 18, difficulty: 2, ru: "Мы живём вместе.", es: "Vivimos juntos.", en: "We live together." },
      { id: "s2-p19", stageId: 2, orderInStage: 19, difficulty: 2, ru: "У меня два брата.", es: "Tengo dos hermanos.", en: "I have two brothers." },
      { id: "s2-p20", stageId: 2, orderInStage: 20, difficulty: 2, ru: "Моя семья из Испании.", es: "Mi familia es de España.", en: "My family is from Spain." },
      { id: "s2-p21", stageId: 2, orderInStage: 21, difficulty: 3, ru: "В моей семье пять человек: мама, папа, я и две сестры.", es: "En mi familia somos cinco: mamá, papá, yo y dos hermanas.", en: "There are five people in my family: mom, dad, me, and two sisters." },
      { id: "s2-p22", stageId: 2, orderInStage: 22, difficulty: 3, ru: "Мой старший брат женат и имеет двоих детей.", es: "Mi hermano mayor está casado y tiene dos hijos.", en: "My older brother is married and has two children." },
      { id: "s2-p23", stageId: 2, orderInStage: 23, difficulty: 3, ru: "Моя младшая сестра учится в университете в Барселоне.", es: "Mi hermana menor estudia en la universidad en Barcelona.", en: "My younger sister studies at the university in Barcelona." },
      { id: "s2-p24", stageId: 2, orderInStage: 24, difficulty: 3, ru: "Мои бабушка и дедушка уже на пенсии.", es: "Mis abuelos ya están jubilados.", en: "My grandparents are already retired." },
      { id: "s2-p25", stageId: 2, orderInStage: 25, difficulty: 3, ru: "Мы часто собираемся вместе по воскресеньям.", es: "A menudo nos reunimos los domingos.", en: "We often get together on Sundays." },
      { id: "s2-p26", stageId: 2, orderInStage: 26, difficulty: 3, ru: "Моя мама работает врачом в городской больнице.", es: "Mi madre trabaja como médica en el hospital municipal.", en: "My mom works as a doctor in the city hospital." },
      { id: "s2-p27", stageId: 2, orderInStage: 27, difficulty: 3, ru: "Мой папа старше мамы на три года.", es: "Mi padre es tres años mayor que mi madre.", en: "My dad is three years older than my mom." },
      { id: "s2-p28", stageId: 2, orderInStage: 28, difficulty: 3, ru: "Я очень люблю проводить время со своей семьёй.", es: "Me encanta pasar tiempo con mi familia.", en: "I love spending time with my family." },
      { id: "s2-p29", stageId: 2, orderInStage: 29, difficulty: 3, ru: "У меня нет братьев, но есть старшая сестра.", es: "No tengo hermanos, pero tengo una hermana mayor.", en: "I don't have brothers, but I have an older sister." },
      { id: "s2-p30", stageId: 2, orderInStage: 30, difficulty: 3, ru: "Мы каждый год всей семьёй ездим в отпуск.", es: "Cada año vamos de vacaciones toda la familia junta.", en: "Every year our whole family goes on vacation together." },
    ],
  },

  // ─────────────────────────────────────────────────────────────────
  // STAGE 3 — Университет и работа (University & work) — A2
  // ─────────────────────────────────────────────────────────────────
  {
    id: 3,
    themeRu: "Университет и работа",
    themeEs: "Universidad y trabajo",
    themeEn: "University & work",
    icon: "GraduationCap",
    level: "A2",
    accent: "sky",
    descriptionEs:
      "Estudios universitarios, especialidades, rutina académica y vida laboral cotidiana.",
    descriptionEn:
      "University studies, majors, academic routine and everyday working life.",
    phrases: [
      { id: "s3-p1", stageId: 3, orderInStage: 1, difficulty: 1, ru: "Я студент.", es: "Soy estudiante.", en: "I'm a student.", note: "Femenino: «студентка»." },
      { id: "s3-p2", stageId: 3, orderInStage: 2, difficulty: 1, ru: "Я учусь в университете.", es: "Estudio en la universidad.", en: "I study at the university." },
      { id: "s3-p3", stageId: 3, orderInStage: 3, difficulty: 1, ru: "Моя специальность — филология.", es: "Mi especialidad es filología.", en: "My major is philology." },
      { id: "s3-p4", stageId: 3, orderInStage: 4, difficulty: 1, ru: "Я изучаю русский язык.", es: "Estudio ruso.", en: "I study Russian." },
      { id: "s3-p5", stageId: 3, orderInStage: 5, difficulty: 1, ru: "Урок начинается в девять.", es: "La clase empieza a las nueve.", en: "The lesson starts at nine." },
      { id: "s3-p6", stageId: 3, orderInStage: 6, difficulty: 1, ru: "Я работаю в офисе.", es: "Trabajo en una oficina.", en: "I work in an office." },
      { id: "s3-p7", stageId: 3, orderInStage: 7, difficulty: 1, ru: "Мой друг — инженер.", es: "Mi amigo es ingeniero.", en: "My friend is an engineer." },
      { id: "s3-p8", stageId: 3, orderInStage: 8, difficulty: 1, ru: "Она работает учителем.", es: "Ella trabaja como profesora.", en: "She works as a teacher." },
      { id: "s3-p9", stageId: 3, orderInStage: 9, difficulty: 1, ru: "Мы занимаемся каждый день.", es: "Estudiamos cada día.", en: "We study every day." },
      { id: "s3-p10", stageId: 3, orderInStage: 10, difficulty: 1, ru: "Я делаю домашнее задание.", es: "Hago los deberes.", en: "I do my homework." },
      { id: "s3-p11", stageId: 3, orderInStage: 11, difficulty: 2, ru: "Урок начинается в девять часов.", es: "La clase empieza a las nueve en punto.", en: "The lesson starts at nine o'clock." },
      { id: "s3-p12", stageId: 3, orderInStage: 12, difficulty: 2, ru: "Я работаю в большом офисе.", es: "Trabajo en una oficina grande.", en: "I work in a big office." },
      { id: "s3-p13", stageId: 3, orderInStage: 13, difficulty: 2, ru: "Моя специальность — русская филология.", es: "Mi especialidad es filología rusa.", en: "My major is Russian philology." },
      { id: "s3-p14", stageId: 3, orderInStage: 14, difficulty: 2, ru: "Я изучаю русский язык два года.", es: "Estudio ruso desde hace dos años.", en: "I've been studying Russian for two years." },
      { id: "s3-p15", stageId: 3, orderInStage: 15, difficulty: 2, ru: "Мой друг работает в банке.", es: "Mi amigo trabaja en un banco.", en: "My friend works in a bank." },
      { id: "s3-p16", stageId: 3, orderInStage: 16, difficulty: 2, ru: "Она работает учителем в школе.", es: "Ella trabaja como profesora en una escuela.", en: "She works as a teacher in a school." },
      { id: "s3-p17", stageId: 3, orderInStage: 17, difficulty: 2, ru: "Мы каждый день занимаемся в библиотеке.", es: "Cada día estudiamos en la biblioteca.", en: "Every day we study in the library." },
      { id: "s3-p18", stageId: 3, orderInStage: 18, difficulty: 2, ru: "Я всегда делаю домашнее задание.", es: "Siempre hago los deberes.", en: "I always do my homework." },
      { id: "s3-p19", stageId: 3, orderInStage: 19, difficulty: 2, ru: "Преподаватель объясняет тему.", es: "El profesor explica el tema.", en: "The teacher explains the topic." },
      { id: "s3-p20", stageId: 3, orderInStage: 20, difficulty: 2, ru: "Студенты слушают внимательно.", es: "Los estudiantes escuchan con atención.", en: "The students listen carefully." },
      { id: "s3-p21", stageId: 3, orderInStage: 21, difficulty: 3, ru: "Я учусь на третьем курсе университета, изучаю русский язык и литературу.", es: "Estoy en tercer año de universidad, estudio ruso y literatura.", en: "I'm in my third year of university, studying Russian language and literature." },
      { id: "s3-p22", stageId: 3, orderInStage: 22, difficulty: 3, ru: "Преподаватель объясняет новую грамматическую тему.", es: "El profesor explica un nuevo tema de gramática.", en: "The teacher is explaining a new grammar topic." },
      { id: "s3-p23", stageId: 3, orderInStage: 23, difficulty: 3, ru: "Мой старший брат работает в большой компании менеджером.", es: "Mi hermano mayor trabaja como gerente en una empresa grande.", en: "My older brother works as a manager in a big company." },
      { id: "s3-p24", stageId: 3, orderInStage: 24, difficulty: 3, ru: "У меня сегодня три пары: русский язык, литература и история.", es: "Hoy tengo tres clases: ruso, literatura e historia.", en: "Today I have three classes: Russian, literature, and history.", note: "«Пара» es la clase universitaria de 90 minutos." },
      { id: "s3-p25", stageId: 3, orderInStage: 25, difficulty: 3, ru: "После занятий я обычно занимаюсь в библиотеке.", es: "Después de clases suelo estudiar en la biblioteca.", en: "After classes I usually study in the library." },
      { id: "s3-p26", stageId: 3, orderInStage: 26, difficulty: 3, ru: "В этом семестре я изучаю русский язык, историю и перевод.", es: "Este semestre estudio ruso, historia y traducción.", en: "This semester I'm studying Russian, history, and translation." },
      { id: "s3-p27", stageId: 3, orderInStage: 27, difficulty: 3, ru: "Моя преподавательница родом из Санкт-Петербурга.", es: "Mi profesora es de San Petersburgo.", en: "My teacher is from Saint Petersburg." },
      { id: "s3-p28", stageId: 3, orderInStage: 28, difficulty: 3, ru: "Я хочу работать переводчиком после окончания университета.", es: "Quiero trabajar como traductor después de terminar la universidad.", en: "I want to work as a translator after finishing university." },
      { id: "s3-p29", stageId: 3, orderInStage: 29, difficulty: 3, ru: "Преподаватель дал нам сложное домашнее задание на выходные.", es: "El profesor nos ha dado deberes difíciles para el fin de semana.", en: "The teacher gave us difficult homework for the weekend." },
      { id: "s3-p30", stageId: 3, orderInStage: 30, difficulty: 3, ru: "Моя будущая профессия — преподаватель русского языка как иностранного.", es: "Mi futura profesión es profesora de ruso como lengua extranjera.", en: "My future profession is teacher of Russian as a foreign language." },
    ],
  },

  // ─────────────────────────────────────────────────────────────────
  // STAGE 4 — Город и транспорт (City & transport) — A2
  // ─────────────────────────────────────────────────────────────────
  {
    id: 4,
    themeRu: "Город и транспорт",
    themeEs: "Ciudad y transporte",
    themeEn: "City & transport",
    icon: "Building",
    level: "A2",
    accent: "violet",
    descriptionEs:
      "Orientarse en la ciudad, preguntar por direcciones y usar el transporte público.",
    descriptionEn:
      "Getting around the city, asking for directions and using public transport.",
    phrases: [
      { id: "s4-p1", stageId: 4, orderInStage: 1, difficulty: 1, ru: "Где музей?", es: "¿Dónde está el museo?", en: "Where is the museum?" },
      { id: "s4-p2", stageId: 4, orderInStage: 2, difficulty: 1, ru: "Где вокзал?", es: "¿Dónde está la estación?", en: "Where is the train station?" },
      { id: "s4-p3", stageId: 4, orderInStage: 3, difficulty: 1, ru: "Я иду в магазин.", es: "Voy a la tienda.", en: "I'm going to the store." },
      { id: "s4-p4", stageId: 4, orderInStage: 4, difficulty: 1, ru: "Метро рядом.", es: "El metro está cerca.", en: "The metro is nearby." },
      { id: "s4-p5", stageId: 4, orderInStage: 5, difficulty: 1, ru: "Остановка тут.", es: "La parada está aquí.", en: "The stop is here." },
      { id: "s4-p6", stageId: 4, orderInStage: 6, difficulty: 1, ru: "Я еду на автобусе.", es: "Voy en autobús.", en: "I'm going by bus." },
      { id: "s4-p7", stageId: 4, orderInStage: 7, difficulty: 1, ru: "Мы идём пешком.", es: "Vamos a pie.", en: "We're walking." },
      { id: "s4-p8", stageId: 4, orderInStage: 8, difficulty: 1, ru: "Сколько стоит билет?", es: "¿Cuánto cuesta el billete?", en: "How much is a ticket?" },
      { id: "s4-p9", stageId: 4, orderInStage: 9, difficulty: 1, ru: "Дайте билет.", es: "Deme un billete.", en: "Give me a ticket." },
      { id: "s4-p10", stageId: 4, orderInStage: 10, difficulty: 1, ru: "Где можно купить билет?", es: "¿Dónde se puede comprar un billete?", en: "Where can I buy a ticket?" },
      { id: "s4-p11", stageId: 4, orderInStage: 11, difficulty: 2, ru: "Где находится музей?", es: "¿Dónde se encuentra el museo?", en: "Where is the museum located?" },
      { id: "s4-p12", stageId: 4, orderInStage: 12, difficulty: 2, ru: "Как пройти к вокзалу?", es: "¿Cómo se llega a la estación?", en: "How do I get to the train station?" },
      { id: "s4-p13", stageId: 4, orderInStage: 13, difficulty: 2, ru: "Автобусная остановка тут.", es: "La parada de autobús está aquí.", en: "The bus stop is here." },
      { id: "s4-p14", stageId: 4, orderInStage: 14, difficulty: 2, ru: "Я еду на автобусе до центра.", es: "Voy en autobús hasta el centro.", en: "I'm taking the bus to the center." },
      { id: "s4-p15", stageId: 4, orderInStage: 15, difficulty: 2, ru: "Возьмите билет до центра.", es: "Tome un billete hasta el centro.", en: "Take a ticket to the center." },
      { id: "s4-p16", stageId: 4, orderInStage: 16, difficulty: 2, ru: "Метро рядом с отелем.", es: "El metro está cerca del hotel.", en: "The metro is near the hotel." },
      { id: "s4-p17", stageId: 4, orderInStage: 17, difficulty: 2, ru: "Мы идём пешком десять минут.", es: "Vamos a pie durante diez minutos.", en: "We walk for ten minutes." },
      { id: "s4-p18", stageId: 4, orderInStage: 18, difficulty: 2, ru: "Билет стоит пятьдесят рублей.", es: "El billete cuesta cincuenta rublos.", en: "The ticket costs fifty rubles." },
      { id: "s4-p19", stageId: 4, orderInStage: 19, difficulty: 2, ru: "Я хочу поехать в центр.", es: "Quiero ir al centro.", en: "I want to go to the center." },
      { id: "s4-p20", stageId: 4, orderInStage: 20, difficulty: 2, ru: "Такси стоит дорого.", es: "El taxi es caro.", en: "The taxi is expensive." },
      { id: "s4-p21", stageId: 4, orderInStage: 21, difficulty: 3, ru: "Извините, как пройти к ближайшей станции метро?", es: "Disculpe, ¿cómo se llega a la estación de metro más cercana?", en: "Excuse me, how do I get to the nearest metro station?" },
      { id: "s4-p22", stageId: 4, orderInStage: 22, difficulty: 3, ru: "Я обычно езжу на работу на метро, это быстрее всего.", es: "Normalmente voy al trabajo en metro, es lo más rápido.", en: "I usually go to work by metro, it's the fastest." },
      { id: "s4-p23", stageId: 4, orderInStage: 23, difficulty: 3, ru: "Отель находится в центре города, рядом с Красной площадью.", es: "El hotel está en el centro de la ciudad, cerca de la Plaza Roja.", en: "The hotel is in the city center, near Red Square." },
      { id: "s4-p24", stageId: 4, orderInStage: 24, difficulty: 3, ru: "На углу есть аптека и небольшой магазин.", es: "En la esquina hay una farmacia y una tienda pequeña.", en: "On the corner there's a pharmacy and a small shop." },
      { id: "s4-p25", stageId: 4, orderInStage: 25, difficulty: 3, ru: "Сколько стоит доехать до аэропорта на такси?", es: "¿Cuánto cuesta llegar al aeropuerto en taxi?", en: "How much does it cost to get to the airport by taxi?" },
      { id: "s4-p26", stageId: 4, orderInStage: 26, difficulty: 3, ru: "Скажите, пожалуйста, как пройти к Большому театру?", es: "Por favor, ¿cómo se llega al Teatro Bolshói?", en: "Could you tell me how to get to the Bolshoi Theatre?" },
      { id: "s4-p27", stageId: 4, orderInStage: 27, difficulty: 3, ru: "Отсюда до парка минут двадцать пешком.", es: "Desde aquí al parque hay unos veinte minutos a pie.", en: "It's about twenty minutes on foot from here to the park." },
      { id: "s4-p28", stageId: 4, orderInStage: 28, difficulty: 3, ru: "В часы пик в метро очень много людей.", es: "En hora punta hay muchísima gente en el metro.", en: "At rush hour there are a lot of people in the metro." },
      { id: "s4-p29", stageId: 4, orderInStage: 29, difficulty: 3, ru: "Автобус номер пять идёт прямо до университета.", es: "El autobús número cinco va directamente hasta la universidad.", en: "Bus number five goes straight to the university." },
      { id: "s4-p30", stageId: 4, orderInStage: 30, difficulty: 3, ru: "Лучше всего доехать на метро, потому что на улице пробки.", es: "Lo mejor es llegar en metro porque hay atascos en la calle.", en: "It's best to get there by metro because there are traffic jams outside." },
    ],
  },

  // ─────────────────────────────────────────────────────────────────
  // STAGE 5 — Магазин и покупки (Shopping) — A2
  // ─────────────────────────────────────────────────────────────────
  {
    id: 5,
    themeRu: "Магазин и покупки",
    themeEs: "Tienda y compras",
    themeEn: "Shopping",
    icon: "ShoppingCart",
    level: "A2",
    accent: "emerald",
    descriptionEs:
      "Comprar comida y ropa, preguntar por tallas, colores, precios y formas de pago.",
    descriptionEn:
      "Buying food and clothes, asking about sizes, colors, prices and payment methods.",
    phrases: [
      { id: "s5-p1", stageId: 5, orderInStage: 1, difficulty: 1, ru: "Сколько стоит?", es: "¿Cuánto cuesta?", en: "How much does it cost?" },
      { id: "s5-p2", stageId: 5, orderInStage: 2, difficulty: 1, ru: "Это дорого.", es: "Es caro.", en: "This is expensive." },
      { id: "s5-p3", stageId: 5, orderInStage: 3, difficulty: 1, ru: "Это дёшево.", es: "Es barato.", en: "This is cheap." },
      { id: "s5-p4", stageId: 5, orderInStage: 4, difficulty: 1, ru: "Я покупаю хлеб.", es: "Compro pan.", en: "I'm buying bread." },
      { id: "s5-p5", stageId: 5, orderInStage: 5, difficulty: 1, ru: "Дайте хлеб.", es: "Deme pan.", en: "Give me bread." },
      { id: "s5-p6", stageId: 5, orderInStage: 6, difficulty: 1, ru: "У вас есть это?", es: "¿Tienen esto?", en: "Do you have this?" },
      { id: "s5-p7", stageId: 5, orderInStage: 7, difficulty: 1, ru: "Мне нужен размер.", es: "Necesito una talla.", en: "I need a size." },
      { id: "s5-p8", stageId: 5, orderInStage: 8, difficulty: 1, ru: "Покажите рубашку.", es: "Enséñeme una camisa.", en: "Show me a shirt." },
      { id: "s5-p9", stageId: 5, orderInStage: 9, difficulty: 1, ru: "Я ношу сорок второй.", es: "Llevo la cuarenta y dos.", en: "I wear a forty-two." },
      { id: "s5-p10", stageId: 5, orderInStage: 10, difficulty: 1, ru: "Этот цвет не подходит.", es: "Este color no me queda bien.", en: "This color doesn't suit me." },
      { id: "s5-p11", stageId: 5, orderInStage: 11, difficulty: 2, ru: "Дайте, пожалуйста, килограмм яблок.", es: "Deme un kilo de manzanas, por favor.", en: "Please give me a kilogram of apples." },
      { id: "s5-p12", stageId: 5, orderInStage: 12, difficulty: 2, ru: "У вас есть этот размер?", es: "¿Tienen esta talla?", en: "Do you have this size?" },
      { id: "s5-p13", stageId: 5, orderInStage: 13, difficulty: 2, ru: "Мне нужен больший размер.", es: "Necesito una talla más grande.", en: "I need a bigger size." },
      { id: "s5-p14", stageId: 5, orderInStage: 14, difficulty: 2, ru: "Покажите, пожалуйста, синюю рубашку.", es: "Enséñeme una camisa azul, por favor.", en: "Please show me the blue shirt.", note: "Acusativo femenino animado: «синюю рубашку»." },
      { id: "s5-p15", stageId: 5, orderInStage: 15, difficulty: 2, ru: "Я ношу сорок второй размер.", es: "Llevo la talla cuarenta y dos.", en: "I wear a size forty-two." },
      { id: "s5-p16", stageId: 5, orderInStage: 16, difficulty: 2, ru: "Этот цвет мне не подходит.", es: "Este color no me queda bien.", en: "This color doesn't suit me." },
      { id: "s5-p17", stageId: 5, orderInStage: 17, difficulty: 2, ru: "Сколько стоят эти туфли?", es: "¿Cuánto cuestan estos zapatos?", en: "How much are these shoes?" },
      { id: "s5-p18", stageId: 5, orderInStage: 18, difficulty: 2, ru: "Я хочу купить подарок.", es: "Quiero comprar un regalo.", en: "I want to buy a gift." },
      { id: "s5-p19", stageId: 5, orderInStage: 19, difficulty: 2, ru: "У вас есть скидка?", es: "¿Tienen descuento?", en: "Do you have a discount?" },
      { id: "s5-p20", stageId: 5, orderInStage: 20, difficulty: 2, ru: "Это слишком дорого.", es: "Es demasiado caro.", en: "This is too expensive." },
      { id: "s5-p21", stageId: 5, orderInStage: 21, difficulty: 3, ru: "Извините, сколько стоит эта куртка и есть ли она в другом цвете?", es: "Disculpe, ¿cuánto cuesta esta chaqueta y la tiene en otro color?", en: "Excuse me, how much is this jacket, and do you have it in another color?" },
      { id: "s5-p22", stageId: 5, orderInStage: 22, difficulty: 3, ru: "Я бы хотел купить подарок для моей сестры, что вы посоветуете?", es: "Me gustaría comprar un regalo para mi hermana, ¿qué me aconseja?", en: "I'd like to buy a gift for my sister, what would you recommend?" },
      { id: "s5-p23", stageId: 5, orderInStage: 23, difficulty: 3, ru: "Можно оплатить картой или только наличными?", es: "¿Se puede pagar con tarjeta o solo en efectivo?", en: "Can I pay by card or only in cash?" },
      { id: "s5-p24", stageId: 5, orderInStage: 24, difficulty: 3, ru: "Этот костюм мне нравится, но он немного дорогой.", es: "Este traje me gusta, pero es un poco caro.", en: "I like this suit, but it's a bit expensive." },
      { id: "s5-p25", stageId: 5, orderInStage: 25, difficulty: 3, ru: "Дайте, пожалуйста, чек и пакет.", es: "Deme el recibo y una bolsa, por favor.", en: "Please give me the receipt and a bag." },
      { id: "s5-p26", stageId: 5, orderInStage: 26, difficulty: 3, ru: "Я ищу тёплый свитер на зиму, но не слишком дорогой.", es: "Busco un jersey de abrigo para el invierno, pero no demasiado caro.", en: "I'm looking for a warm sweater for winter, but not too expensive." },
      { id: "s5-p27", stageId: 5, orderInStage: 27, difficulty: 3, ru: "Сколько будет стоить с учётом скидки?", es: "¿Cuánto costará teniendo en cuenta el descuento?", en: "How much will it cost with the discount applied?" },
      { id: "s5-p28", stageId: 5, orderInStage: 28, difficulty: 3, ru: "Этот размер мне как раз, я возьму его.", es: "Esta talla me viene perfecta, me lo llevo.", en: "This size fits me perfectly, I'll take it." },
      { id: "s5-p29", stageId: 5, orderInStage: 29, difficulty: 3, ru: "У вас есть эта модель другого цвета и на размер больше?", es: "¿Tienen este modelo en otro color y una talla más?", en: "Do you have this model in another color and one size bigger?" },
      { id: "s5-p30", stageId: 5, orderInStage: 30, difficulty: 3, ru: "Я хочу вернуть эту вещь, вот чек.", es: "Quiero devolver este artículo, aquí está el recibo.", en: "I'd like to return this item, here's the receipt." },
    ],
  },

  // ─────────────────────────────────────────────────────────────────
  // STAGE 6 — Кафе и ресторан (Café & restaurant) — A2
  // ─────────────────────────────────────────────────────────────────
  {
    id: 6,
    themeRu: "Кафе и ресторан",
    themeEs: "Café y restaurante",
    themeEn: "Café & restaurant",
    icon: "Coffee",
    level: "A2",
    accent: "orange",
    descriptionEs:
      "Pedir comida y bebida, consultar el menú, pagar la cuenta y dialogar con el camarero.",
    descriptionEn:
      "Ordering food and drink, checking the menu, paying the bill and talking to the waiter.",
    phrases: [
      { id: "s6-p1", stageId: 6, orderInStage: 1, difficulty: 1, ru: "Я хочу кофе.", es: "Quiero café.", en: "I want coffee." },
      { id: "s6-p2", stageId: 6, orderInStage: 2, difficulty: 1, ru: "Мне чай.", es: "Un té para mí.", en: "A tea for me." },
      { id: "s6-p3", stageId: 6, orderInStage: 3, difficulty: 1, ru: "Дайте меню.", es: "Deme la carta.", en: "Give me the menu." },
      { id: "s6-p4", stageId: 6, orderInStage: 4, difficulty: 1, ru: "Я буду суп.", es: "Tomaré una sopa.", en: "I'll have soup." },
      { id: "s6-p5", stageId: 6, orderInStage: 5, difficulty: 1, ru: "Принесите счёт.", es: "Traiga la cuenta.", en: "Bring the bill." },
      { id: "s6-p6", stageId: 6, orderInStage: 6, difficulty: 1, ru: "Я голоден.", es: "Tengo hambre.", en: "I'm hungry.", note: "Femenino: «Я голодна»." },
      { id: "s6-p7", stageId: 6, orderInStage: 7, difficulty: 1, ru: "Я хочу пить.", es: "Tengo sed.", en: "I'm thirsty." },
      { id: "s6-p8", stageId: 6, orderInStage: 8, difficulty: 1, ru: "Это вкусно.", es: "Está delicioso.", en: "This is delicious." },
      { id: "s6-p9", stageId: 6, orderInStage: 9, difficulty: 1, ru: "Вода, пожалуйста.", es: "Agua, por favor.", en: "Water, please." },
      { id: "s6-p10", stageId: 6, orderInStage: 10, difficulty: 1, ru: "Спасибо, всё было вкусно.", es: "Gracias, todo estaba delicioso.", en: "Thanks, everything was delicious." },
      { id: "s6-p11", stageId: 6, orderInStage: 11, difficulty: 2, ru: "Я возьму кофе с молоком.", es: "Tomaré un café con leche.", en: "I'll have coffee with milk." },
      { id: "s6-p12", stageId: 6, orderInStage: 12, difficulty: 2, ru: "Что вы посоветуете?", es: "¿Qué me aconseja?", en: "What do you recommend?" },
      { id: "s6-p13", stageId: 6, orderInStage: 13, difficulty: 2, ru: "Это блюдо острое?", es: "¿Es picante este plato?", en: "Is this dish spicy?" },
      { id: "s6-p14", stageId: 6, orderInStage: 14, difficulty: 2, ru: "У вас есть вегетарианские блюда?", es: "¿Tienen platos vegetarianos?", en: "Do you have vegetarian dishes?" },
      { id: "s6-p15", stageId: 6, orderInStage: 15, difficulty: 2, ru: "Я не ем мясо.", es: "No como carne.", en: "I don't eat meat." },
      { id: "s6-p16", stageId: 6, orderInStage: 16, difficulty: 2, ru: "Мне чай, пожалуйста.", es: "Un té, por favor.", en: "A tea, please." },
      { id: "s6-p17", stageId: 6, orderInStage: 17, difficulty: 2, ru: "Дайте меню, пожалуйста.", es: "Deme la carta, por favor.", en: "Please give me the menu." },
      { id: "s6-p18", stageId: 6, orderInStage: 18, difficulty: 2, ru: "Я буду суп, пожалуйста.", es: "Tomaré una sopa, por favor.", en: "I'll have soup, please." },
      { id: "s6-p19", stageId: 6, orderInStage: 19, difficulty: 2, ru: "Принесите счёт, пожалуйста.", es: "Traiga la cuenta, por favor.", en: "Please bring the bill." },
      { id: "s6-p20", stageId: 6, orderInStage: 20, difficulty: 2, ru: "Я хочу кофе без сахара.", es: "Quiero un café sin azúcar.", en: "I want coffee without sugar." },
      { id: "s6-p21", stageId: 6, orderInStage: 21, difficulty: 3, ru: "Добрый день! Можно меню и кофе с молоком, пожалуйста.", es: "¡Buenas tardes! La carta y un café con leche, por favor.", en: "Good afternoon! Could I have the menu and a coffee with milk, please." },
      { id: "s6-p22", stageId: 6, orderInStage: 22, difficulty: 3, ru: "Я бы хотел заказать борщ и второе — курицу с рисом.", es: "Me gustaría pedir borscht y de segundo pollo con arroz.", en: "I'd like to order borscht and a main course — chicken with rice.", note: "«Борщ» — sopa de remolacha, plato típico ruso." },
      { id: "s6-p23", stageId: 6, orderInStage: 23, difficulty: 3, ru: "Сколько стоит обед из трёх блюд в этом ресторане?", es: "¿Cuánto cuesta una comida de tres platos en este restaurante?", en: "How much is a three-course lunch in this restaurant?" },
      { id: "s6-p24", stageId: 6, orderInStage: 24, difficulty: 3, ru: "Извините, принесите, пожалуйста, счёт и вызовите такси.", es: "Disculpe, traiga la cuenta y llame a un taxi, por favor.", en: "Excuse me, please bring the bill and call a taxi." },
      { id: "s6-p25", stageId: 6, orderInStage: 25, difficulty: 3, ru: "Чай, пожалуйста, без сахара — я не люблю сладкое.", es: "Un té sin azúcar, por favor; no me gusta lo dulce.", en: "A tea without sugar, please — I don't like sweet things." },
      { id: "s6-p26", stageId: 6, orderInStage: 26, difficulty: 3, ru: "У вас есть столик на двоих у окна?", es: "¿Tienen una mesa para dos junto a la ventana?", en: "Do you have a table for two by the window?" },
      { id: "s6-p27", stageId: 6, orderInStage: 27, difficulty: 3, ru: "Я заказал стейк средней прожарки, но он слишком сырой.", es: "Pedí un filete término medio, pero está demasiado crudo.", en: "I ordered a medium steak, but it's too raw." },
      { id: "s6-p28", stageId: 6, orderInStage: 28, difficulty: 3, ru: "Мне понравилось обслуживание, но десерт был холодный.", es: "Me gustó el servicio, pero el postre estaba frío.", en: "I liked the service, but the dessert was cold." },
      { id: "s6-p29", stageId: 6, orderInStage: 29, difficulty: 3, ru: "Можно повторить заказ, пожалуйста, то же самое?", es: "¿Puede repetir el pedido, por favor, lo mismo?", en: "Could you repeat the order, please, the same thing?" },
      { id: "s6-p30", stageId: 6, orderInStage: 30, difficulty: 3, ru: "Спасибо за отличный ужин, всё было очень вкусно.", es: "Gracias por la excelente cena, todo estuvo delicioso.", en: "Thank you for an excellent dinner, everything was delicious." },
    ],
  },

  // ─────────────────────────────────────────────────────────────────
  // STAGE 7 — Время и погода (Time & weather) — A2
  // ─────────────────────────────────────────────────────────────────
  {
    id: 7,
    themeRu: "Время и погода",
    themeEs: "Hora y tiempo",
    themeEn: "Time & weather",
    icon: "Cloud",
    level: "A2",
    accent: "cyan",
    descriptionEs:
      "Decir la hora, los días de la semana, los meses y describir el tiempo atmosférico.",
    descriptionEn:
      "Telling the time, days of the week, months and describing the weather.",
    phrases: [
      { id: "s7-p1", stageId: 7, orderInStage: 1, difficulty: 1, ru: "Который час?", es: "¿Qué hora es?", en: "What time is it?" },
      { id: "s7-p2", stageId: 7, orderInStage: 2, difficulty: 1, ru: "Сейчас два часа.", es: "Son las dos.", en: "It's two o'clock." },
      { id: "s7-p3", stageId: 7, orderInStage: 3, difficulty: 1, ru: "Я встаю в семь.", es: "Me levanto a las siete.", en: "I get up at seven." },
      { id: "s7-p4", stageId: 7, orderInStage: 4, difficulty: 1, ru: "Мы ужинаем в восемь.", es: "Cenamos a las ocho.", en: "We have dinner at eight." },
      { id: "s7-p5", stageId: 7, orderInStage: 5, difficulty: 1, ru: "Сегодня понедельник.", es: "Hoy es lunes.", en: "Today is Monday." },
      { id: "s7-p6", stageId: 7, orderInStage: 6, difficulty: 1, ru: "Сегодня вторник.", es: "Hoy es martes.", en: "Today is Tuesday." },
      { id: "s7-p7", stageId: 7, orderInStage: 7, difficulty: 1, ru: "Завтра среда.", es: "Mañana es miércoles.", en: "Tomorrow is Wednesday." },
      { id: "s7-p8", stageId: 7, orderInStage: 8, difficulty: 1, ru: "Вчера было воскресенье.", es: "Ayer fue domingo.", en: "Yesterday was Sunday." },
      { id: "s7-p9", stageId: 7, orderInStage: 9, difficulty: 1, ru: "Сейчас январь.", es: "Ahora es enero.", en: "It's January now." },
      { id: "s7-p10", stageId: 7, orderInStage: 10, difficulty: 1, ru: "Сегодня тепло.", es: "Hoy hace calor.", en: "It's warm today." },
      { id: "s7-p11", stageId: 7, orderInStage: 11, difficulty: 2, ru: "В этом месяце я занят.", es: "Este mes estoy ocupado.", en: "This month I'm busy.", note: "Femenino: «занята»." },
      { id: "s7-p12", stageId: 7, orderInStage: 12, difficulty: 2, ru: "Сейчас холодно.", es: "Ahora hace frío.", en: "It's cold now." },
      { id: "s7-p13", stageId: 7, orderInStage: 13, difficulty: 2, ru: "Идёт дождь.", es: "Está lloviendo.", en: "It's raining." },
      { id: "s7-p14", stageId: 7, orderInStage: 14, difficulty: 2, ru: "Идёт снег.", es: "Está nevando.", en: "It's snowing." },
      { id: "s7-p15", stageId: 7, orderInStage: 15, difficulty: 2, ru: "На улице ветер.", es: "Hace viento fuera.", en: "It's windy outside." },
      { id: "s7-p16", stageId: 7, orderInStage: 16, difficulty: 2, ru: "Завтра будет солнечно.", es: "Mañana hará sol.", en: "Tomorrow will be sunny." },
      { id: "s7-p17", stageId: 7, orderInStage: 17, difficulty: 2, ru: "Я встаю в семь часов.", es: "Me levanto a las siete en punto.", en: "I get up at seven o'clock." },
      { id: "s7-p18", stageId: 7, orderInStage: 18, difficulty: 2, ru: "Мы ужинаем в восемь вечера.", es: "Cenamos a las ocho de la tarde.", en: "We have dinner at eight in the evening." },
      { id: "s7-p19", stageId: 7, orderInStage: 19, difficulty: 2, ru: "Скажите, пожалуйста, который час?", es: "Dígame, por favor, ¿qué hora es?", en: "Could you tell me what time it is, please?" },
      { id: "s7-p20", stageId: 7, orderInStage: 20, difficulty: 2, ru: "Сегодня хорошая погода.", es: "Hoy hace buen tiempo.", en: "The weather is nice today." },
      { id: "s7-p21", stageId: 7, orderInStage: 21, difficulty: 3, ru: "Который час? — Сейчас без четверти двенадцать.", es: "¿Qué hora es? — Son las doce menos cuarto.", en: "What time is it? — It's a quarter to twelve." },
      { id: "s7-p22", stageId: 7, orderInStage: 22, difficulty: 3, ru: "Сегодня на улице холодно и идёт дождь, нужно взять зонт.", es: "Hoy hace frío y llueve afuera, hay que coger un paraguas.", en: "Today it's cold and raining outside, you need to take an umbrella." },
      { id: "s7-p23", stageId: 7, orderInStage: 23, difficulty: 3, ru: "В Москве зимой часто бывает минус двадцать градусов.", es: "En Moscú en invierno a menudo hay veinte grados bajo cero.", en: "In Moscow in winter it's often minus twenty degrees." },
      { id: "s7-p24", stageId: 7, orderInStage: 24, difficulty: 3, ru: "Какая погода будет в выходные?", es: "¿Qué tiempo hará el fin de semana?", en: "What will the weather be like on the weekend?" },
      { id: "s7-p25", stageId: 7, orderInStage: 25, difficulty: 3, ru: "Вчера был тёплый солнечный день, мы гуляли в парке.", es: "Ayer hizo un día cálido y soleado, paseamos por el parque.", en: "Yesterday was a warm sunny day, we walked in the park." },
      { id: "s7-p26", stageId: 7, orderInStage: 26, difficulty: 3, ru: "В Испании летом обычно очень жарко и сухо.", es: "En España en verano suele hacer mucho calor y estar seco.", en: "In Spain in summer it's usually very hot and dry." },
      { id: "s7-p27", stageId: 7, orderInStage: 27, difficulty: 3, ru: "По прогнозу, завтра температура упадёт до нуля.", es: "Según el pronóstico, mañana la temperatura bajará a cero.", en: "According to the forecast, the temperature will drop to zero tomorrow." },
      { id: "s7-p28", stageId: 7, orderInStage: 28, difficulty: 3, ru: "Я не люблю осень, потому что часто идут дожди.", es: "No me gusta el otoño porque a menudo llueve.", en: "I don't like autumn because it often rains." },
      { id: "s7-p29", stageId: 7, orderInStage: 29, difficulty: 3, ru: "Весной природа просыпается и становится теплее.", es: "En primavera la naturaleza despierta y hace más calor.", en: "In spring nature wakes up and it gets warmer." },
      { id: "s7-p30", stageId: 7, orderInStage: 30, difficulty: 3, ru: "Какой месяц самый холодный в вашем городе?", es: "¿Cuál es el mes más frío en tu ciudad?", en: "Which month is the coldest in your city?" },
    ],
  },

  // ─────────────────────────────────────────────────────────────────
  // STAGE 8 — Здоровье и медицина (Health) — B1
  // ─────────────────────────────────────────────────────────────────
  {
    id: 8,
    themeRu: "Здоровье и медицина",
    themeEs: "Salud y medicina",
    themeEn: "Health & medicine",
    icon: "Stethoscope",
    level: "B1",
    accent: "red",
    descriptionEs:
      "Describir síntomas, pedir cita médica, comprar medicinas y comunicarse con personal sanitario.",
    descriptionEn:
      "Describing symptoms, making a doctor's appointment, buying medicine and talking to healthcare staff.",
    phrases: [
      { id: "s8-p1", stageId: 8, orderInStage: 1, difficulty: 1, ru: "Я болен.", es: "Estoy enfermo.", en: "I'm sick.", note: "Femenino: «Я больна»." },
      { id: "s8-p2", stageId: 8, orderInStage: 2, difficulty: 1, ru: "У меня болит голова.", es: "Me duele la cabeza.", en: "I have a headache." },
      { id: "s8-p3", stageId: 8, orderInStage: 3, difficulty: 1, ru: "Мне плохо.", es: "Me siento mal.", en: "I feel bad." },
      { id: "s8-p4", stageId: 8, orderInStage: 4, difficulty: 1, ru: "Я иду к врачу.", es: "Voy al médico.", en: "I'm going to the doctor." },
      { id: "s8-p5", stageId: 8, orderInStage: 5, difficulty: 1, ru: "Где аптека?", es: "¿Dónde hay una farmacia?", en: "Where's the pharmacy?" },
      { id: "s8-p6", stageId: 8, orderInStage: 6, difficulty: 1, ru: "У меня температура.", es: "Tengo fiebre.", en: "I have a fever." },
      { id: "s8-p7", stageId: 8, orderInStage: 7, difficulty: 1, ru: "Я простудился.", es: "Me he resfriado.", en: "I caught a cold.", note: "Femenino: «простудилась»." },
      { id: "s8-p8", stageId: 8, orderInStage: 8, difficulty: 1, ru: "Мне нужно лекарство.", es: "Necesito medicina.", en: "I need medicine." },
      { id: "s8-p9", stageId: 8, orderInStage: 9, difficulty: 1, ru: "У меня болит горло.", es: "Me duele la garganta.", en: "My throat hurts." },
      { id: "s8-p10", stageId: 8, orderInStage: 10, difficulty: 1, ru: "Я не могу спать.", es: "No puedo dormir.", en: "I can't sleep." },
      { id: "s8-p11", stageId: 8, orderInStage: 11, difficulty: 2, ru: "У меня высокая температура.", es: "Tengo mucha fiebre.", en: "I have a high fever." },
      { id: "s8-p12", stageId: 8, orderInStage: 12, difficulty: 2, ru: "Я сильно простудился.", es: "Me he resfriado mucho.", en: "I caught a bad cold." },
      { id: "s8-p13", stageId: 8, orderInStage: 13, difficulty: 2, ru: "Мне нужно лекарство от простуды.", es: "Necesito medicina para el resfriado.", en: "I need cold medicine." },
      { id: "s8-p14", stageId: 8, orderInStage: 14, difficulty: 2, ru: "У меня очень болит горло.", es: "Me duele mucho la garganta.", en: "My throat hurts a lot." },
      { id: "s8-p15", stageId: 8, orderInStage: 15, difficulty: 2, ru: "Я уже неделю не могу спать.", es: "Hace una semana que no puedo dormir.", en: "I haven't been able to sleep for a week." },
      { id: "s8-p16", stageId: 8, orderInStage: 16, difficulty: 2, ru: "Я иду к врачу завтра.", es: "Voy al médico mañana.", en: "I'm going to the doctor tomorrow." },
      { id: "s8-p17", stageId: 8, orderInStage: 17, difficulty: 2, ru: "Аптека рядом с домом.", es: "La farmacia está cerca de casa.", en: "The pharmacy is near home." },
      { id: "s8-p18", stageId: 8, orderInStage: 18, difficulty: 2, ru: "Я хочу записаться к врачу.", es: "Quiero pedir cita con el médico.", en: "I want to make a doctor's appointment." },
      { id: "s8-p19", stageId: 8, orderInStage: 19, difficulty: 2, ru: "У меня болит спина.", es: "Me duele la espalda.", en: "My back hurts." },
      { id: "s8-p20", stageId: 8, orderInStage: 20, difficulty: 2, ru: "Я чувствую себя лучше.", es: "Me siento mejor.", en: "I feel better." },
      { id: "s8-p21", stageId: 8, orderInStage: 21, difficulty: 3, ru: "Извините, я плохо себя чувствую, у меня температура и болит голова.", es: "Disculpe, me siento mal, tengo fiebre y me duele la cabeza.", en: "Excuse me, I feel unwell, I have a fever and a headache." },
      { id: "s8-p22", stageId: 8, orderInStage: 22, difficulty: 3, ru: "Запишите меня, пожалуйста, к врачу на завтра.", es: "Deme cita con el médico para mañana, por favor.", en: "Please make me an appointment with the doctor for tomorrow." },
      { id: "s8-p23", stageId: 8, orderInStage: 23, difficulty: 3, ru: "Где ближайшая аптека? Мне нужно лекарство от простуды.", es: "¿Dónde está la farmacia más cercana? Necesito medicina para el resfriado.", en: "Where's the nearest pharmacy? I need cold medicine." },
      { id: "s8-p24", stageId: 8, orderInStage: 24, difficulty: 3, ru: "Врач посоветовал мне пить больше воды и отдыхать.", es: "El médico me aconsejó beber más agua y descansar.", en: "The doctor advised me to drink more water and rest." },
      { id: "s8-p25", stageId: 8, orderInStage: 25, difficulty: 3, ru: "У меня аллергия на пенициллин, пожалуйста, учтите это.", es: "Soy alérgico a la penicilina, por favor téngalo en cuenta.", en: "I'm allergic to penicillin, please take this into account." },
      { id: "s8-p26", stageId: 8, orderInStage: 26, difficulty: 3, ru: "Я уже три дня принимаю эти таблетки, но мне не лучше.", es: "Llevo tres días tomando estas pastillas, pero no me mejoro.", en: "I've been taking these pills for three days, but I'm not getting better." },
      { id: "s8-p27", stageId: 8, orderInStage: 27, difficulty: 3, ru: "У меня сильно болит зуб, мне нужен стоматолог.", es: "Me duele mucho una muela, necesito un dentista.", en: "I have a bad toothache, I need a dentist." },
      { id: "s8-p28", stageId: 8, orderInStage: 28, difficulty: 3, ru: "После болезни мне нужно ещё неделю отдыхать дома.", es: "Después de la enfermedad necesito descansar en casa otra semana.", en: "After the illness I need to rest at home for another week." },
      { id: "s8-p29", stageId: 8, orderInStage: 29, difficulty: 3, ru: "Я бы хотел купить что-нибудь от кашля и боли в горле.", es: "Me gustaría comprar algo para la tos y el dolor de garganta.", en: "I'd like to buy something for a cough and a sore throat." },
      { id: "s8-p30", stageId: 8, orderInStage: 30, difficulty: 3, ru: "Скажите, пожалуйста, как принимать это лекарство?", es: "¿Puede decirme cómo tomar esta medicina?", en: "Could you tell me how to take this medicine?" },
    ],
  },

  // ─────────────────────────────────────────────────────────────────
  // STAGE 9 — Путешествия (Travel) — B1
  // ─────────────────────────────────────────────────────────────────
  {
    id: 9,
    themeRu: "Путешествия",
    themeEs: "Viajes",
    themeEn: "Travel",
    icon: "Plane",
    level: "B1",
    accent: "indigo",
    descriptionEs:
      "Aeropuerto, aduana, hotel y situaciones típicas del viajero en Rusia.",
    descriptionEn:
      "Airport, customs, hotel and typical traveler situations in Russia.",
    phrases: [
      { id: "s9-p1", stageId: 9, orderInStage: 1, difficulty: 1, ru: "Где аэропорт?", es: "¿Dónde está el aeropuerto?", en: "Where's the airport?" },
      { id: "s9-p2", stageId: 9, orderInStage: 2, difficulty: 1, ru: "Я еду в Москву.", es: "Voy a Moscú.", en: "I'm going to Moscow." },
      { id: "s9-p3", stageId: 9, orderInStage: 3, difficulty: 1, ru: "Мой рейс задерживается.", es: "Mi vuelo se retrasa.", en: "My flight is delayed." },
      { id: "s9-p4", stageId: 9, orderInStage: 4, difficulty: 1, ru: "Где мой багаж?", es: "¿Dónde está mi equipaje?", en: "Where's my luggage?" },
      { id: "s9-p5", stageId: 9, orderInStage: 5, difficulty: 1, ru: "Я турист.", es: "Soy turista.", en: "I'm a tourist." },
      { id: "s9-p6", stageId: 9, orderInStage: 6, difficulty: 1, ru: "Мой паспорт.", es: "Mi pasaporte.", en: "My passport." },
      { id: "s9-p7", stageId: 9, orderInStage: 7, difficulty: 1, ru: "Вот мой билет.", es: "Aquí está mi billete.", en: "Here's my ticket." },
      { id: "s9-p8", stageId: 9, orderInStage: 8, difficulty: 1, ru: "Я забронировал номер.", es: "He reservado una habitación.", en: "I booked a room.", note: "Femenino (hablante mujer): «забронировала»." },
      { id: "s9-p9", stageId: 9, orderInStage: 9, difficulty: 1, ru: "Где гостиница?", es: "¿Dónde está el hotel?", en: "Where's the hotel?" },
      { id: "s9-p10", stageId: 9, orderInStage: 10, difficulty: 1, ru: "Я останусь на неделю.", es: "Me quedaré una semana.", en: "I'll stay for a week." },
      { id: "s9-p11", stageId: 9, orderInStage: 11, difficulty: 2, ru: "Аэропорт далеко от центра.", es: "El aeropuerto está lejos del centro.", en: "The airport is far from the center." },
      { id: "s9-p12", stageId: 9, orderInStage: 12, difficulty: 2, ru: "Я лечу в Москву завтра.", es: "Vuelo a Moscú mañana.", en: "I'm flying to Moscow tomorrow." },
      { id: "s9-p13", stageId: 9, orderInStage: 13, difficulty: 2, ru: "Мой рейс задерживается на час.", es: "Mi vuelo se retrasa una hora.", en: "My flight is delayed by an hour." },
      { id: "s9-p14", stageId: 9, orderInStage: 14, difficulty: 2, ru: "Я не могу найти багаж.", es: "No encuentro el equipaje.", en: "I can't find my luggage." },
      { id: "s9-p15", stageId: 9, orderInStage: 15, difficulty: 2, ru: "Я турист из Испании.", es: "Soy turista de España.", en: "I'm a tourist from Spain." },
      { id: "s9-p16", stageId: 9, orderInStage: 16, difficulty: 2, ru: "Вот мой паспорт и билет.", es: "Aquí están mi pasaporte y mi billete.", en: "Here are my passport and ticket." },
      { id: "s9-p17", stageId: 9, orderInStage: 17, difficulty: 2, ru: "Я забронировал номер на неделю.", es: "Reservé una habitación por una semana.", en: "I booked a room for a week." },
      { id: "s9-p18", stageId: 9, orderInStage: 18, difficulty: 2, ru: "Гостиница в центре города.", es: "El hotel está en el centro de la ciudad.", en: "The hotel is in the city center." },
      { id: "s9-p19", stageId: 9, orderInStage: 19, difficulty: 2, ru: "Я останусь в Москве на неделю.", es: "Me quedaré en Moscú una semana.", en: "I'll stay in Moscow for a week." },
      { id: "s9-p20", stageId: 9, orderInStage: 20, difficulty: 2, ru: "Где можно обменять деньги?", es: "¿Dónde se puede cambiar dinero?", en: "Where can I exchange money?" },
      { id: "s9-p21", stageId: 9, orderInStage: 21, difficulty: 3, ru: "Извините, я забронировал номер в вашей гостинице на имя Гарсия.", es: "Disculpe, he reservado una habitación en su hotel a nombre de García.", en: "Excuse me, I booked a room at your hotel under the name García." },
      { id: "s9-p22", stageId: 9, orderInStage: 22, difficulty: 3, ru: "Мой рейс задерживается на два часа, что мне делать?", es: "Mi vuelo se retrasa dos horas, ¿qué hago?", en: "My flight is delayed by two hours, what should I do?" },
      { id: "s9-p23", stageId: 9, orderInStage: 23, difficulty: 3, ru: "Сколько стоит доехать от аэропорта до центра города на такси?", es: "¿Cuánto cuesta ir del aeropuerto al centro en taxi?", en: "How much does it cost to go from the airport to the city center by taxi?" },
      { id: "s9-p24", stageId: 9, orderInStage: 24, difficulty: 3, ru: "Я хотел бы поменять валюту, где ближайший обмен?", es: "Me gustaría cambiar divisas, ¿dónde está la oficina de cambio más cercana?", en: "I'd like to exchange currency, where's the nearest exchange office?" },
      { id: "s9-p25", stageId: 9, orderInStage: 25, difficulty: 3, ru: "Я турист из Испании, мне нужен совет, что посетить в Москве.", es: "Soy turista de España, necesito consejo sobre qué visitar en Moscú.", en: "I'm a tourist from Spain, I need advice on what to visit in Moscow." },
      { id: "s9-p26", stageId: 9, orderInStage: 26, difficulty: 3, ru: "Я бы хотел взять напрокат автомобиль на время отпуска.", es: "Me gustaría alquilar un coche durante las vacaciones.", en: "I'd like to rent a car for the duration of my vacation." },
      { id: "s9-p27", stageId: 9, orderInStage: 27, difficulty: 3, ru: "Подскажите, пожалуйста, где здесь камера хранения?", es: "¿Puede indicarme dónde hay consignas?", en: "Could you tell me where the luggage storage is?" },
      { id: "s9-p28", stageId: 9, orderInStage: 28, difficulty: 3, ru: "Я потерял свой чемодан, куда мне обратиться?", es: "He perdido mi maleta, ¿adónde puedo acudir?", en: "I've lost my suitcase, where should I go?" },
      { id: "s9-p29", stageId: 9, orderInStage: 29, difficulty: 3, ru: "В паспорте должен быть штамп о въезде в страну.", es: "El pasaporte debe llevar un sello de entrada al país.", en: "The passport should have an entry stamp for the country." },
      { id: "s9-p30", stageId: 9, orderInStage: 30, difficulty: 3, ru: "Сколько времени занимает поездка на поезде из Москвы в Санкт-Петербург?", es: "¿Cuánto dura el viaje en tren de Moscú a San Petersburgo?", en: "How long is the train ride from Moscow to Saint Petersburg?" },
    ],
  },

  // ─────────────────────────────────────────────────────────────────
  // STAGE 10 — Хобби и интересы (Hobbies) — B1
  // ─────────────────────────────────────────────────────────────────
  {
    id: 10,
    themeRu: "Хобби и интересы",
    themeEs: "Aficiones e intereses",
    themeEn: "Hobbies & interests",
    icon: "Music",
    level: "B1",
    accent: "fuchsia",
    descriptionEs:
      "Hablar de aficiones, deportes, lectura, música, fotografía y tiempo libre.",
    descriptionEn:
      "Talking about hobbies, sports, reading, music, photography and free time.",
    phrases: [
      { id: "s10-p1", stageId: 10, orderInStage: 1, difficulty: 1, ru: "Я люблю читать.", es: "Me gusta leer.", en: "I like to read." },
      { id: "s10-p2", stageId: 10, orderInStage: 2, difficulty: 1, ru: "Мне нравится музыка.", es: "Me gusta la música.", en: "I like music." },
      { id: "s10-p3", stageId: 10, orderInStage: 3, difficulty: 1, ru: "Я занимаюсь спортом.", es: "Hago deporte.", en: "I do sports." },
      { id: "s10-p4", stageId: 10, orderInStage: 4, difficulty: 1, ru: "Я играю в теннис.", es: "Juego al tenis.", en: "I play tennis." },
      { id: "s10-p5", stageId: 10, orderInStage: 5, difficulty: 1, ru: "Я слушаю музыку.", es: "Escucho música.", en: "I listen to music." },
      { id: "s10-p6", stageId: 10, orderInStage: 6, difficulty: 1, ru: "Я коллекционирую марки.", es: "Colecciono sellos.", en: "I collect stamps." },
      { id: "s10-p7", stageId: 10, orderInStage: 7, difficulty: 1, ru: "Моё хобби — фотография.", es: "Mi afición es la fotografía.", en: "My hobby is photography." },
      { id: "s10-p8", stageId: 10, orderInStage: 8, difficulty: 1, ru: "Я смотрю фильмы.", es: "Veo películas.", en: "I watch movies." },
      { id: "s10-p9", stageId: 10, orderInStage: 9, difficulty: 1, ru: "Мы играем в шахматы.", es: "Jugamos al ajedrez.", en: "We play chess." },
      { id: "s10-p10", stageId: 10, orderInStage: 10, difficulty: 1, ru: "Я пишу стихи.", es: "Escribo poemas.", en: "I write poetry." },
      { id: "s10-p11", stageId: 10, orderInStage: 11, difficulty: 2, ru: "Я люблю читать книги.", es: "Me gusta leer libros.", en: "I like reading books." },
      { id: "s10-p12", stageId: 10, orderInStage: 12, difficulty: 2, ru: "Мне нравится классическая музыка.", es: "Me gusta la música clásica.", en: "I like classical music." },
      { id: "s10-p13", stageId: 10, orderInStage: 13, difficulty: 2, ru: "Я занимаюсь спортом каждый день.", es: "Hago deporte cada día.", en: "I do sports every day." },
      { id: "s10-p14", stageId: 10, orderInStage: 14, difficulty: 2, ru: "Я играю в теннис по выходным.", es: "Juego al tenis los fines de semana.", en: "I play tennis on weekends." },
      { id: "s10-p15", stageId: 10, orderInStage: 15, difficulty: 2, ru: "Я слушаю музыку вечером.", es: "Escucho música por la tarde.", en: "I listen to music in the evening." },
      { id: "s10-p16", stageId: 10, orderInStage: 16, difficulty: 2, ru: "Я коллекционирую старые марки.", es: "Colecciono sellos antiguos.", en: "I collect old stamps." },
      { id: "s10-p17", stageId: 10, orderInStage: 17, difficulty: 2, ru: "Я люблю фотографировать природу.", es: "Me gusta fotografiar la naturaleza.", en: "I like photographing nature." },
      { id: "s10-p18", stageId: 10, orderInStage: 18, difficulty: 2, ru: "Я смотрю русские фильмы.", es: "Veo películas rusas.", en: "I watch Russian movies." },
      { id: "s10-p19", stageId: 10, orderInStage: 19, difficulty: 2, ru: "Мы часто играем в шахматы.", es: "A menudo jugamos al ajedrez.", en: "We often play chess." },
      { id: "s10-p20", stageId: 10, orderInStage: 20, difficulty: 2, ru: "Я пишу стихи на русском.", es: "Escribo poemas en ruso.", en: "I write poems in Russian." },
      { id: "s10-p21", stageId: 10, orderInStage: 21, difficulty: 3, ru: "В свободное время я люблю читать русскую классику и слушать классическую музыку.", es: "En mi tiempo libre me gusta leer la clásica rusa y escuchar música clásica.", en: "In my free time I like to read Russian classics and listen to classical music." },
      { id: "s10-p22", stageId: 10, orderInStage: 22, difficulty: 3, ru: "Моё главное хобби — фотография: я снимаю природу и архитектуру.", es: "Mi principal afición es la fotografía: retrato la naturaleza y la arquitectura.", en: "My main hobby is photography: I shoot nature and architecture." },
      { id: "s10-p23", stageId: 10, orderInStage: 23, difficulty: 3, ru: "Я занимаюсь спортом три раза в неделю — плавание и теннис.", es: "Hago deporte tres veces por semana: natación y tenis.", en: "I do sports three times a week — swimming and tennis." },
      { id: "s10-p24", stageId: 10, orderInStage: 24, difficulty: 3, ru: "Мой брат играет на гитаре и сам пишет песни.", es: "Mi hermano toca la guitarra y él mismo compone canciones.", en: "My brother plays the guitar and writes songs himself." },
      { id: "s10-p25", stageId: 10, orderInStage: 25, difficulty: 3, ru: "Мы с друзьями часто играем в шахматы по вечерам.", es: "Mis amigos y yo a menudo jugamos al ajedrez por las tardes.", en: "My friends and I often play chess in the evenings." },
      { id: "s10-p26", stageId: 10, orderInStage: 26, difficulty: 3, ru: "Я недавно начал изучать историю русского искусства.", es: "Hace poco empecé a estudiar la historia del arte ruso.", en: "I recently started studying the history of Russian art." },
      { id: "s10-p27", stageId: 10, orderInStage: 27, difficulty: 3, ru: "Мне очень нравится смотреть советские фильмы с субтитрами.", es: "Me gusta mucho ver películas soviéticas con subtítulos.", en: "I really like watching Soviet films with subtitles." },
      { id: "s10-p28", stageId: 10, orderInStage: 28, difficulty: 3, ru: "Я коллекционирую монеты уже больше десяти лет.", es: "Colecciono monedas desde hace más de diez años.", en: "I've been collecting coins for over ten years." },
      { id: "s10-p29", stageId: 10, orderInStage: 29, difficulty: 3, ru: "Моё хобби — учить русские песни наизусть.", es: "Mi afición es aprender de memoria canciones rusas.", en: "My hobby is memorizing Russian songs." },
      { id: "s10-p30", stageId: 10, orderInStage: 30, difficulty: 3, ru: "В выходные я обычно хожу в музей или на концерт.", es: "Los fines de semana suelo ir a un museo o a un concierto.", en: "On weekends I usually go to a museum or a concert." },
    ],
  },

  // ─────────────────────────────────────────────────────────────────
  // STAGE 11 — Эмоции и отношения (Emotions) — B1
  // ─────────────────────────────────────────────────────────────────
  {
    id: 11,
    themeRu: "Эмоции и отношения",
    themeEs: "Emociones y relaciones",
    themeEn: "Emotions & relationships",
    icon: "Heart",
    level: "B1",
    accent: "pink",
    descriptionEs:
      "Expresar estados de ánimo, sentimientos, agradecimiento y relaciones interpersonales.",
    descriptionEn:
      "Expressing moods, feelings, gratitude and interpersonal relationships.",
    phrases: [
      { id: "s11-p1", stageId: 11, orderInStage: 1, difficulty: 1, ru: "Я рад.", es: "Estoy contento.", en: "I'm glad.", note: "Femenino: «Я рада»." },
      { id: "s11-p2", stageId: 11, orderInStage: 2, difficulty: 1, ru: "Мне грустно.", es: "Estoy triste.", en: "I'm sad." },
      { id: "s11-p3", stageId: 11, orderInStage: 3, difficulty: 1, ru: "Я устал.", es: "Estoy cansado.", en: "I'm tired.", note: "Femenino: «устала»." },
      { id: "s11-p4", stageId: 11, orderInStage: 4, difficulty: 1, ru: "Я влюблён.", es: "Estoy enamorado.", en: "I'm in love.", note: "Femenino: «влюблена»." },
      { id: "s11-p5", stageId: 11, orderInStage: 5, difficulty: 1, ru: "Я сержусь.", es: "Estoy enfadado.", en: "I'm angry." },
      { id: "s11-p6", stageId: 11, orderInStage: 6, difficulty: 1, ru: "Я очень доволен.", es: "Estoy muy satisfecho.", en: "I'm very pleased." },
      { id: "s11-p7", stageId: 11, orderInStage: 7, difficulty: 1, ru: "Мне жаль.", es: "Lo siento.", en: "I'm sorry." },
      { id: "s11-p8", stageId: 11, orderInStage: 8, difficulty: 1, ru: "Я удивлён.", es: "Estoy sorprendido.", en: "I'm surprised." },
      { id: "s11-p9", stageId: 11, orderInStage: 9, difficulty: 1, ru: "Это интересно.", es: "Es interesante.", en: "This is interesting." },
      { id: "s11-p10", stageId: 11, orderInStage: 10, difficulty: 1, ru: "Мне всё равно.", es: "Me da igual.", en: "I don't care." },
      { id: "s11-p11", stageId: 11, orderInStage: 11, difficulty: 2, ru: "Я очень рад вас видеть.", es: "Me alegra mucho verle.", en: "I'm very glad to see you." },
      { id: "s11-p12", stageId: 11, orderInStage: 12, difficulty: 2, ru: "Мне сегодня грустно.", es: "Hoy estoy triste.", en: "I'm sad today." },
      { id: "s11-p13", stageId: 11, orderInStage: 13, difficulty: 2, ru: "Я очень устал после работы.", es: "Estoy muy cansado después del trabajo.", en: "I'm very tired after work." },
      { id: "s11-p14", stageId: 11, orderInStage: 14, difficulty: 2, ru: "Я влюблён в эту девушку.", es: "Estoy enamorado de esta chica.", en: "I'm in love with this girl." },
      { id: "s11-p15", stageId: 11, orderInStage: 15, difficulty: 2, ru: "Я сержусь на тебя.", es: "Estoy enfadado contigo.", en: "I'm angry with you." },
      { id: "s11-p16", stageId: 11, orderInStage: 16, difficulty: 2, ru: "Я доволен результатом.", es: "Estoy satisfecho con el resultado.", en: "I'm satisfied with the result." },
      { id: "s11-p17", stageId: 11, orderInStage: 17, difficulty: 2, ru: "Мне жаль, что так вышло.", es: "Siento que haya salido así.", en: "I'm sorry it turned out this way." },
      { id: "s11-p18", stageId: 11, orderInStage: 18, difficulty: 2, ru: "Я удивлён этой новостью.", es: "Me sorprende esta noticia.", en: "I'm surprised by this news." },
      { id: "s11-p19", stageId: 11, orderInStage: 19, difficulty: 2, ru: "Мне очень интересно это знать.", es: "Me interesa mucho saberlo.", en: "I'm very interested to know this." },
      { id: "s11-p20", stageId: 11, orderInStage: 20, difficulty: 2, ru: "Мне всё равно, что он думает.", es: "Me da igual lo que él piense.", en: "I don't care what he thinks." },
      { id: "s11-p21", stageId: 11, orderInStage: 21, difficulty: 3, ru: "Я очень рад, что наконец-то выучил это трудное правило.", es: "Estoy muy contento de haber aprendido por fin esta regla difícil.", en: "I'm very glad that I finally learned this difficult rule." },
      { id: "s11-p22", stageId: 11, orderInStage: 22, difficulty: 3, ru: "Меня огорчает, что я до сих пор не могу свободно говорить по-русски.", es: "Me apena que todavía no pueda hablar ruso con fluidez.", en: "It saddens me that I still can't speak Russian fluently." },
      { id: "s11-p23", stageId: 11, orderInStage: 23, difficulty: 3, ru: "Мне приятно, что вы нашли время встретиться со мной сегодня.", es: "Me alegra que haya encontrado tiempo para verse conmigo hoy.", en: "I'm pleased that you found time to meet with me today." },
      { id: "s11-p24", stageId: 11, orderInStage: 24, difficulty: 3, ru: "Я благодарю вас за помощь и поддержку в изучении русского языка.", es: "Le agradezco su ayuda y apoyo en el estudio del ruso.", en: "I thank you for your help and support in studying Russian." },
      { id: "s11-p25", stageId: 11, orderInStage: 25, difficulty: 3, ru: "Меня удивляет, насколько русский язык красивый и сложный одновременно.", es: "Me sorprende lo hermoso y complejo que es el ruso al mismo tiempo.", en: "It amazes me how beautiful and complex Russian is at the same time." },
      { id: "s11-p26", stageId: 11, orderInStage: 26, difficulty: 3, ru: "Меня раздражает, когда меня перебивают на полуслове.", es: "Me molesta que me interrumpan a mitad de frase.", en: "It irritates me when I'm interrupted mid-sentence." },
      { id: "s11-p27", stageId: 11, orderInStage: 27, difficulty: 3, ru: "Я счастлив, что у меня такие хорошие и поддерживающие друзья.", es: "Soy feliz de tener amigos tan buenos y comprensivos.", en: "I'm happy to have such good and supportive friends." },
      { id: "s11-p28", stageId: 11, orderInStage: 28, difficulty: 3, ru: "Мне было стыдно, что я забыл поздравить её с днём рождения.", es: "Me dio vergüenza haber olvidado felicitarla por su cumpleaños.", en: "I was ashamed that I forgot to wish her happy birthday." },
      { id: "s11-p29", stageId: 11, orderInStage: 29, difficulty: 3, ru: "Я очень скучаю по своей семье, когда путешествую.", es: "Echo mucho de menos a mi familia cuando viajo.", en: "I miss my family a lot when I travel." },
      { id: "s11-p30", stageId: 11, orderInStage: 30, difficulty: 3, ru: "Я горжусь тем, что наконец заговорил по-русски.", es: "Me enorgullece haber empezado a hablar ruso por fin.", en: "I'm proud that I've finally started speaking Russian." },
    ],
  },

  // ─────────────────────────────────────────────────────────────────
  // STAGE 12 — Культура России (Russian culture) — B2
  // ─────────────────────────────────────────────────────────────────
  {
    id: 12,
    themeRu: "Культура России",
    themeEs: "Cultura rusa",
    themeEn: "Russian culture",
    icon: "Palette",
    level: "B2",
    accent: "purple",
    descriptionEs:
      "Literatura, teatro, música y museos rusos: léxico cultural para conversar con profundidad.",
    descriptionEn:
      "Russian literature, theatre, music and museums: cultural vocabulary for deeper conversation.",
    phrases: [
      { id: "s12-p1", stageId: 12, orderInStage: 1, difficulty: 1, ru: "Я люблю Пушкина.", es: "Me gusta Pushkin.", en: "I love Pushkin." },
      { id: "s12-p2", stageId: 12, orderInStage: 2, difficulty: 1, ru: "Москва — столица.", es: "Moscú es la capital.", en: "Moscow is the capital." },
      { id: "s12-p3", stageId: 12, orderInStage: 3, difficulty: 1, ru: "Большой театр известен.", es: "El Teatro Bolshói es famoso.", en: "The Bolshoi Theatre is famous." },
      { id: "s12-p4", stageId: 12, orderInStage: 4, difficulty: 1, ru: "Эрмитаж в Петербурге.", es: "El Hermitage está en San Petersburgo.", en: "The Hermitage is in Saint Petersburg." },
      { id: "s12-p5", stageId: 12, orderInStage: 5, difficulty: 1, ru: "Я читал Достоевского.", es: "He leído a Dostoievski.", en: "I've read Dostoevsky." },
      { id: "s12-p6", stageId: 12, orderInStage: 6, difficulty: 1, ru: "Русская литература велика.", es: "La literatura rusa es grande.", en: "Russian literature is great." },
      { id: "s12-p7", stageId: 12, orderInStage: 7, difficulty: 1, ru: "Я был в Третьяковке.", es: "Estuve en la Galería Tretyakov.", en: "I went to the Tretyakov Gallery." },
      { id: "s12-p8", stageId: 12, orderInStage: 8, difficulty: 1, ru: "Чайковский — мой композитор.", es: "Chaikovski es mi compositor.", en: "Tchaikovsky is my composer." },
      { id: "s12-p9", stageId: 12, orderInStage: 9, difficulty: 1, ru: "Я смотрел русский фильм.", es: "Vi una película rusa.", en: "I watched a Russian film." },
      { id: "s12-p10", stageId: 12, orderInStage: 10, difficulty: 1, ru: "Мне нравится русская музыка.", es: "Me gusta la música rusa.", en: "I like Russian music." },
      { id: "s12-p11", stageId: 12, orderInStage: 11, difficulty: 2, ru: "Я люблю стихи Пушкина.", es: "Me gustan los poemas de Pushkin.", en: "I love Pushkin's poems." },
      { id: "s12-p12", stageId: 12, orderInStage: 12, difficulty: 2, ru: "Москва — столица России.", es: "Moscú es la capital de Rusia.", en: "Moscow is the capital of Russia." },
      { id: "s12-p13", stageId: 12, orderInStage: 13, difficulty: 2, ru: "Большой театр — известный оперный театр.", es: "El Teatro Bolshói es un teatro de ópera famoso.", en: "The Bolshoi Theatre is a famous opera house." },
      { id: "s12-p14", stageId: 12, orderInStage: 14, difficulty: 2, ru: "Эрмитаж находится в Санкт-Петербурге.", es: "El Hermitage está situado en San Petersburgo.", en: "The Hermitage is located in Saint Petersburg." },
      { id: "s12-p15", stageId: 12, orderInStage: 15, difficulty: 2, ru: "Я читал роман Достоевского.", es: "Leí una novela de Dostoievski.", en: "I read a novel by Dostoevsky." },
      { id: "s12-p16", stageId: 12, orderInStage: 16, difficulty: 2, ru: "Русская классическая литература велика.", es: "La literatura clásica rusa es grandiosa.", en: "Russian classical literature is great." },
      { id: "s12-p17", stageId: 12, orderInStage: 17, difficulty: 2, ru: "Я был в Третьяковской галерее.", es: "Estuve en la Galería Tretyakov.", en: "I visited the Tretyakov Gallery." },
      { id: "s12-p18", stageId: 12, orderInStage: 18, difficulty: 2, ru: "Чайковский — мой любимый композитор.", es: "Chaikovski es mi compositor favorito.", en: "Tchaikovsky is my favorite composer." },
      { id: "s12-p19", stageId: 12, orderInStage: 19, difficulty: 2, ru: "Я смотрел старый русский фильм.", es: "Vi una vieja película rusa.", en: "I watched an old Russian film." },
      { id: "s12-p20", stageId: 12, orderInStage: 20, difficulty: 2, ru: "Мне нравится русская народная музыка.", es: "Me gusta la música folclórica rusa.", en: "I like Russian folk music." },
      { id: "s12-p21", stageId: 12, orderInStage: 21, difficulty: 3, ru: "Я прочитал «Войну и мир» Льва Толстого в оригинале — это было очень сложно, но интересно.", es: "Leí «Guerra y paz» de León Tolstói en el original; fue muy difícil, pero interesante.", en: "I read Leo Tolstoy's «War and Peace» in the original — it was very difficult, but interesting." },
      { id: "s12-p22", stageId: 12, orderInStage: 22, difficulty: 3, ru: "Большой театр в Москве — один из самых известных оперных театров мира.", es: "El Teatro Bolshói de Moscú es uno de los teatros de ópera más famosos del mundo.", en: "The Bolshoi Theatre in Moscow is one of the most famous opera houses in the world." },
      { id: "s12-p23", stageId: 12, orderInStage: 23, difficulty: 3, ru: "Русская классическая литература XIX века оказала огромное влияние на мировую культуру.", es: "La literatura clásica rusa del siglo XIX ejerció una enorme influencia en la cultura mundial.", en: "Russian classical literature of the 19th century had a huge influence on world culture." },
      { id: "s12-p24", stageId: 12, orderInStage: 24, difficulty: 3, ru: "В Эрмитаже хранится более трёх миллионов произведений искусства.", es: "En el Hermitage se guardan más de tres millones de obras de arte.", en: "The Hermitage holds more than three million works of art." },
      { id: "s12-p25", stageId: 12, orderInStage: 25, difficulty: 3, ru: "Я был на балете «Лебединое озеро» Чайковского, и это было незабываемо.", es: "Vi el ballet «El lago de los cisnes» de Chaikovski, y fue algo inolvidable.", en: "I saw Tchaikovsky's ballet «Swan Lake», and it was unforgettable." },
      { id: "s12-p26", stageId: 12, orderInStage: 26, difficulty: 3, ru: "На Красной площади каждый день собираются тысячи туристов со всего мира.", es: "Cada día se reúnen miles de turistas de todo el mundo en la Plaza Roja.", en: "Thousands of tourists from all over the world gather on Red Square every day." },
      { id: "s12-p27", stageId: 12, orderInStage: 27, difficulty: 3, ru: "Русская кухня славится такими блюдами, как борщ, пельмени и блины.", es: "La cocina rusa es famosa por platos como el borscht, los pelmeni y los blini.", en: "Russian cuisine is famous for dishes like borscht, pelmeni, and blini." },
      { id: "s12-p28", stageId: 12, orderInStage: 28, difficulty: 3, ru: "Я был на экскурсии по Московскому Кремлю и узнал много нового.", es: "Hice una visita guiada por el Kremlin de Moscú y aprendí muchas cosas nuevas.", en: "I took a tour of the Moscow Kremlin and learned a lot of new things." },
      { id: "s12-p29", stageId: 12, orderInStage: 29, difficulty: 3, ru: "Музей изобразительных искусств имени Пушкина — один из лучших в Москве.", es: "El Museo Pushkin de Bellas Artes es uno de los mejores de Moscú.", en: "The Pushkin Museum of Fine Arts is one of the best in Moscow." },
      { id: "s12-p30", stageId: 12, orderInStage: 30, difficulty: 3, ru: "Русский балет и классическая музыка — это гордость национальной культуры.", es: "El ballet ruso y la música clásica son el orgullo de la cultura nacional.", en: "Russian ballet and classical music are the pride of national culture." },
    ],
  },

  // ─────────────────────────────────────────────────────────────────
  // STAGE 13 — Гостиница и квартира (Hotel & apartment) — B1
  // ─────────────────────────────────────────────────────────────────
  {
    id: 13,
    themeRu: "Гостиница и квартира",
    themeEs: "Hotel y apartamento",
    themeEn: "Hotel & apartment",
    icon: "Home",
    level: "B1",
    accent: "teal",
    descriptionEs:
      "Reservas de hotel, check-in, descripción de habitaciones y alquiler de apartamento.",
    descriptionEn:
      "Hotel bookings, check-in, room descriptions and apartment rental.",
    phrases: [
      { id: "s13-p1", stageId: 13, orderInStage: 1, difficulty: 1, ru: "У меня есть бронь.", es: "Tengo una reserva.", en: "I have a reservation." },
      { id: "s13-p2", stageId: 13, orderInStage: 2, difficulty: 1, ru: "Где мой номер?", es: "¿Dónde está mi habitación?", en: "Where's my room?" },
      { id: "s13-p3", stageId: 13, orderInStage: 3, difficulty: 1, ru: "Мне нужен ключ.", es: "Necesito la llave.", en: "I need a key." },
      { id: "s13-p4", stageId: 13, orderInStage: 4, difficulty: 1, ru: "В номере есть интернет?", es: "¿Hay internet en la habitación?", en: "Is there internet in the room?" },
      { id: "s13-p5", stageId: 13, orderInStage: 5, difficulty: 1, ru: "Завтрак включён?", es: "¿Está incluido el desayuno?", en: "Is breakfast included?" },
      { id: "s13-p6", stageId: 13, orderInStage: 6, difficulty: 1, ru: "Я снимаю квартиру.", es: "Alquilo un piso.", en: "I rent an apartment." },
      { id: "s13-p7", stageId: 13, orderInStage: 7, difficulty: 1, ru: "Квартира с мебелью.", es: "El piso está amueblado.", en: "The apartment is furnished." },
      { id: "s13-p8", stageId: 13, orderInStage: 8, difficulty: 1, ru: "Сколько стоит аренда?", es: "¿Cuánto cuesta el alquiler?", en: "How much is the rent?" },
      { id: "s13-p9", stageId: 13, orderInStage: 9, difficulty: 1, ru: "В квартире две комнаты.", es: "El piso tiene dos habitaciones.", en: "The apartment has two rooms." },
      { id: "s13-p10", stageId: 13, orderInStage: 10, difficulty: 1, ru: "Кухня большая.", es: "La cocina es grande.", en: "The kitchen is big." },
      { id: "s13-p11", stageId: 13, orderInStage: 11, difficulty: 2, ru: "У меня есть бронь на номер.", es: "Tengo una reserva de habitación.", en: "I have a room reservation." },
      { id: "s13-p12", stageId: 13, orderInStage: 12, difficulty: 2, ru: "Где находится мой номер?", es: "¿Dónde está mi habitación?", en: "Where is my room located?" },
      { id: "s13-p13", stageId: 13, orderInStage: 13, difficulty: 2, ru: "Мне нужен ключ от номера.", es: "Necesito la llave de la habitación.", en: "I need the room key." },
      { id: "s13-p14", stageId: 13, orderInStage: 14, difficulty: 2, ru: "В номере есть бесплатный интернет?", es: "¿Hay internet gratis en la habitación?", en: "Is there free internet in the room?" },
      { id: "s13-p15", stageId: 13, orderInStage: 15, difficulty: 2, ru: "Завтрак включён в стоимость?", es: "¿El desayuno está incluido en el precio?", en: "Is breakfast included in the price?" },
      { id: "s13-p16", stageId: 13, orderInStage: 16, difficulty: 2, ru: "Я снимаю квартиру в центре.", es: "Alquilo un piso en el centro.", en: "I rent an apartment in the center." },
      { id: "s13-p17", stageId: 13, orderInStage: 17, difficulty: 2, ru: "Квартира с мебелью и техникой.", es: "El piso está amueblado y con electrodomésticos.", en: "The apartment is furnished and has appliances." },
      { id: "s13-p18", stageId: 13, orderInStage: 18, difficulty: 2, ru: "Сколько стоит аренда в месяц?", es: "¿Cuánto cuesta el alquiler al mes?", en: "How much is the rent per month?" },
      { id: "s13-p19", stageId: 13, orderInStage: 19, difficulty: 2, ru: "В квартире две большие комнаты.", es: "El piso tiene dos habitaciones grandes.", en: "The apartment has two big rooms." },
      { id: "s13-p20", stageId: 13, orderInStage: 20, difficulty: 2, ru: "Кухня в квартире очень большая.", es: "La cocina del piso es muy grande.", en: "The kitchen in the apartment is very big." },
      { id: "s13-p21", stageId: 13, orderInStage: 21, difficulty: 3, ru: "Я забронировал двухместный номер с видом на город на три ночи.", es: "He reservado una habitación doble con vistas a la ciudad para tres noches.", en: "I booked a double room with a city view for three nights." },
      { id: "s13-p22", stageId: 13, orderInStage: 22, difficulty: 3, ru: "В номере есть всё необходимое: кондиционер, интернет, мини-бар и сейф.", es: "La habitación tiene todo lo necesario: aire acondicionado, internet, minibar y caja fuerte.", en: "The room has everything you need: air conditioning, internet, a mini-bar, and a safe." },
      { id: "s13-p23", stageId: 13, orderInStage: 23, difficulty: 3, ru: "Я хотел бы снять квартиру в центре города на длительный срок.", es: "Me gustaría alquilar un piso en el centro de la ciudad a largo plazo.", en: "I'd like to rent an apartment in the city center on a long-term basis." },
      { id: "s13-p24", stageId: 13, orderInStage: 24, difficulty: 3, ru: "Сколько стоит аренда однокомнатной квартиры в этом районе?", es: "¿Cuánto cuesta alquilar un piso de una habitación en este barrio?", en: "How much is it to rent a one-room apartment in this area?" },
      { id: "s13-p25", stageId: 13, orderInStage: 25, difficulty: 3, ru: "В квартире есть гостиная, спальня, кухня и ванная комната.", es: "El piso tiene salón, dormitorio, cocina y baño.", en: "The apartment has a living room, bedroom, kitchen, and bathroom." },
      { id: "s13-p26", stageId: 13, orderInStage: 26, difficulty: 3, ru: "Подскажите, во сколько подают завтрак и до которого часа?", es: "¿Puede decirme a qué hora sirven el desayuno y hasta qué hora?", en: "Could you tell me what time breakfast is served and until what time?" },
      { id: "s13-p27", stageId: 13, orderInStage: 27, difficulty: 3, ru: "Я бы хотел продлить проживание ещё на две ночи, если возможно.", es: "Me gustaría prolongar la estancia dos noches más, si es posible.", en: "I'd like to extend my stay for two more nights, if possible." },
      { id: "s13-p28", stageId: 13, orderInStage: 28, difficulty: 3, ru: "В квартире нужно сделать ремонт, но аренда очень доступная.", es: "El piso necesita reformas, pero el alquiler es muy asequible.", en: "The apartment needs renovation, but the rent is very affordable." },
      { id: "s13-p29", stageId: 13, orderInStage: 29, difficulty: 3, ru: "В отеле есть бассейн, тренажёрный зал и ресторан.", es: "El hotel tiene piscina, gimnasio y restaurante.", en: "The hotel has a pool, gym, and restaurant." },
      { id: "s13-p30", stageId: 13, orderInStage: 30, difficulty: 3, ru: "Арендная плата не включает коммунальные услуги, их нужно платить отдельно.", es: "El alquiler no incluye los servicios, hay que pagarlos aparte.", en: "The rent doesn't include utilities, they have to be paid separately." },
    ],
  },

  // ─────────────────────────────────────────────────────────────────
  // STAGE 14 — Технология и интернет (Technology) — B2
  // ─────────────────────────────────────────────────────────────────
  {
    id: 14,
    themeRu: "Технологии и интернет",
    themeEs: "Tecnología e internet",
    themeEn: "Technology & internet",
    icon: "Laptop",
    level: "B2",
    accent: "blue",
    descriptionEs:
      "Vocabulario tecnológico, redes, correo electrónico, dispositivos y problemas informáticos.",
    descriptionEn:
      "Technology vocabulary, networks, email, devices and computer problems.",
    phrases: [
      { id: "s14-p1", stageId: 14, orderInStage: 1, difficulty: 1, ru: "У меня есть телефон.", es: "Tengo un teléfono.", en: "I have a phone." },
      { id: "s14-p2", stageId: 14, orderInStage: 2, difficulty: 1, ru: "Я пользуюсь интернетом.", es: "Uso internet.", en: "I use the internet." },
      { id: "s14-p3", stageId: 14, orderInStage: 3, difficulty: 1, ru: "Мой компьютер сломался.", es: "Mi ordenador se ha estropeado.", en: "My computer broke." },
      { id: "s14-p4", stageId: 14, orderInStage: 4, difficulty: 1, ru: "Дайте ваш email.", es: "Deme su email.", en: "Give me your email." },
      { id: "s14-p5", stageId: 14, orderInStage: 5, difficulty: 1, ru: "Я в сети.", es: "Estoy conectado.", en: "I'm online." },
      { id: "s14-p6", stageId: 14, orderInStage: 6, difficulty: 1, ru: "Я скачал приложение.", es: "He descargado una aplicación.", en: "I downloaded an app." },
      { id: "s14-p7", stageId: 14, orderInStage: 7, difficulty: 1, ru: "Этот сайт не работает.", es: "Este sitio no funciona.", en: "This site doesn't work." },
      { id: "s14-p8", stageId: 14, orderInStage: 8, difficulty: 1, ru: "У меня нет интернета.", es: "No tengo internet.", en: "I don't have internet." },
      { id: "s14-p9", stageId: 14, orderInStage: 9, difficulty: 1, ru: "Перезагрузите компьютер.", es: "Reinicie el ordenador.", en: "Restart the computer." },
      { id: "s14-p10", stageId: 14, orderInStage: 10, difficulty: 1, ru: "Я отправил письмо.", es: "He enviado el correo.", en: "I sent the email." },
      { id: "s14-p11", stageId: 14, orderInStage: 11, difficulty: 2, ru: "У меня новый телефон.", es: "Tengo un teléfono nuevo.", en: "I have a new phone." },
      { id: "s14-p12", stageId: 14, orderInStage: 12, difficulty: 2, ru: "Я каждый день пользуюсь интернетом.", es: "Uso internet todos los días.", en: "I use the internet every day." },
      { id: "s14-p13", stageId: 14, orderInStage: 13, difficulty: 2, ru: "Мой компьютер сломался вчера.", es: "Mi ordenador se estropeó ayer.", en: "My computer broke yesterday." },
      { id: "s14-p14", stageId: 14, orderInStage: 14, difficulty: 2, ru: "Дайте ваш email, пожалуйста.", es: "Deme su email, por favor.", en: "Give me your email, please." },
      { id: "s14-p15", stageId: 14, orderInStage: 15, difficulty: 2, ru: "Я сейчас в сети.", es: "Ahora mismo estoy conectado.", en: "I'm online right now." },
      { id: "s14-p16", stageId: 14, orderInStage: 16, difficulty: 2, ru: "Я скачал приложение для русского.", es: "He descargado una app para el ruso.", en: "I downloaded an app for Russian." },
      { id: "s14-p17", stageId: 14, orderInStage: 17, difficulty: 2, ru: "Этот сайт не работает сегодня.", es: "Este sitio hoy no funciona.", en: "This site isn't working today." },
      { id: "s14-p18", stageId: 14, orderInStage: 18, difficulty: 2, ru: "У меня дома нет интернета.", es: "En casa no tengo internet.", en: "I don't have internet at home." },
      { id: "s14-p19", stageId: 14, orderInStage: 19, difficulty: 2, ru: "Перезагрузите компьютер, пожалуйста.", es: "Reinicie el ordenador, por favor.", en: "Please restart the computer." },
      { id: "s14-p20", stageId: 14, orderInStage: 20, difficulty: 2, ru: "Я отправил письмо вчера.", es: "Ayer envié el correo.", en: "I sent the email yesterday." },
      { id: "s14-p21", stageId: 14, orderInStage: 21, difficulty: 3, ru: "Я постоянно пользуюсь интернетом для работы и для изучения русского языка.", es: "Uso internet constantemente para el trabajo y para estudiar ruso.", en: "I constantly use the internet for work and for studying Russian." },
      { id: "s14-p22", stageId: 14, orderInStage: 22, difficulty: 3, ru: "Мой ноутбук сломался, и мне нужно отнести его в ремонт.", es: "Mi portátil se ha estropeado y tengo que llevarlo a reparar.", en: "My laptop broke, and I need to take it for repair." },
      { id: "s14-p23", stageId: 14, orderInStage: 23, difficulty: 3, ru: "Вы можете прислать мне документы по электронной почте, пожалуйста?", es: "¿Puede enviarme los documentos por correo electrónico, por favor?", en: "Could you send me the documents by email, please?" },
      { id: "s14-p24", stageId: 14, orderInStage: 24, difficulty: 3, ru: "Я скачал приложение для изучения русских слов на свой телефон.", es: "He descargado al teléfono una app para aprender palabras rusas.", en: "I downloaded an app for learning Russian words onto my phone." },
      { id: "s14-p25", stageId: 14, orderInStage: 25, difficulty: 3, ru: "К сожалению, у меня сейчас нет доступа к интернету, я отвечу позже.", es: "Por desgracia, ahora no tengo acceso a internet, responderé más tarde.", en: "Unfortunately, I don't have internet access right now, I'll reply later." },
      { id: "s14-p26", stageId: 14, orderInStage: 26, difficulty: 3, ru: "У меня не работает камера на ноутбуке во время видеоконференции.", es: "La cámara del portátil no me funciona durante la videoconferencia.", en: "My laptop camera doesn't work during the video conference." },
      { id: "s14-p27", stageId: 14, orderInStage: 27, difficulty: 3, ru: "Я не могу открыть вложенный файл, пришлите его в другом формате.", es: "No puedo abrir el archivo adjunto, envíelo en otro formato.", en: "I can't open the attached file, send it in another format." },
      { id: "s14-p28", stageId: 14, orderInStage: 28, difficulty: 3, ru: "Нужно обновить операционную систему и установить антивирус.", es: "Hay que actualizar el sistema operativo e instalar un antivirus.", en: "The operating system needs updating and an antivirus needs to be installed." },
      { id: "s14-p29", stageId: 14, orderInStage: 29, difficulty: 3, ru: "Я регулярно делаю резервные копии всех важных файлов.", es: "Hago regularmente copias de seguridad de todos los archivos importantes.", en: "I regularly back up all my important files." },
      { id: "s14-p30", stageId: 14, orderInStage: 30, difficulty: 3, ru: "Эта программа позволяет переводить тексты с русского на испанский.", es: "Este programa permite traducir textos del ruso al español.", en: "This program allows you to translate texts from Russian into Spanish." },
    ],
  },

  // ─────────────────────────────────────────────────────────────────
  // STAGE 15 — Деловой русский (Business Russian — FORMAL register) — B2
  // ─────────────────────────────────────────────────────────────────
  {
    id: 15,
    themeRu: "Деловой русский",
    themeEs: "Ruso de negocios",
    themeEn: "Business Russian",
    icon: "Briefcase",
    level: "B2",
    accent: "slate",
    descriptionEs:
      "Correo y discurso formal de empresa: contratos, reuniones y fórmulas de cortesía corporativa.",
    descriptionEn:
      "Formal business email and speech: contracts, meetings and corporate politeness formulas.",
    phrases: [
      { id: "s15-p1", stageId: 15, orderInStage: 1, difficulty: 1, ru: "Здравствуйте, уважаемый коллега.", es: "Hola, estimado colega.", en: "Hello, dear colleague.", note: "Registro formal: «уважаемый» se usa en correspondencia de negocios." },
      { id: "s15-p2", stageId: 15, orderInStage: 2, difficulty: 1, ru: "С удовольствием отвечу.", es: "Contestaré con gusto.", en: "I'll reply with pleasure." },
      { id: "s15-p3", stageId: 15, orderInStage: 3, difficulty: 1, ru: "В соответствии с договором.", es: "De acuerdo con el contrato.", en: "In accordance with the contract." },
      { id: "s15-p4", stageId: 15, orderInStage: 4, difficulty: 1, ru: "Прошу рассмотреть.", es: "Les ruego que lo revisen.", en: "Please review." },
      { id: "s15-p5", stageId: 15, orderInStage: 5, difficulty: 1, ru: "Благодарю за сотрудничество.", es: "Gracias por la colaboración.", en: "Thank you for the cooperation." },
      { id: "s15-p6", stageId: 15, orderInStage: 6, difficulty: 1, ru: "Проведём встречу завтра.", es: "Celebraremos la reunión mañana.", en: "Let's hold the meeting tomorrow." },
      { id: "s15-p7", stageId: 15, orderInStage: 7, difficulty: 1, ru: "Я представляю компанию.", es: "Represento a la empresa.", en: "I represent the company." },
      { id: "s15-p8", stageId: 15, orderInStage: 8, difficulty: 1, ru: "Мы готовы подписать контракт.", es: "Estamos listos para firmar el contrato.", en: "We are ready to sign the contract." },
      { id: "s15-p9", stageId: 15, orderInStage: 9, difficulty: 1, ru: "Позвольте представить.", es: "Permítame presentar.", en: "Allow me to introduce." },
      { id: "s15-p10", stageId: 15, orderInStage: 10, difficulty: 1, ru: "В приложении документы.", es: "En el adjunto van los documentos.", en: "Attached are the documents." },
      { id: "s15-p11", stageId: 15, orderInStage: 11, difficulty: 2, ru: "Здравствуйте, уважаемый коллега, рад вас приветствовать.", es: "Hola, estimado colega, me alegra saludarle.", en: "Hello, dear colleague, glad to welcome you." },
      { id: "s15-p12", stageId: 15, orderInStage: 12, difficulty: 2, ru: "Я с удовольствием отвечу на ваше письмо.", es: "Contestaré con gusto su correo.", en: "I'll gladly reply to your email." },
      { id: "s15-p13", stageId: 15, orderInStage: 13, difficulty: 2, ru: "В соответствии с договором, мы выполним обязательства.", es: "De acuerdo con el contrato, cumpliremos las obligaciones.", en: "In accordance with the contract, we will fulfill our obligations." },
      { id: "s15-p14", stageId: 15, orderInStage: 14, difficulty: 2, ru: "Прошу вас рассмотреть наше предложение.", es: "Les ruego que consideren nuestra propuesta.", en: "Please review our proposal." },
      { id: "s15-p15", stageId: 15, orderInStage: 15, difficulty: 2, ru: "Благодарю вас за сотрудничество.", es: "Le agradezco la colaboración.", en: "Thank you for the cooperation." },
      { id: "s15-p16", stageId: 15, orderInStage: 16, difficulty: 2, ru: "Мы проведём встречу завтра утром.", es: "Celebraremos la reunión mañana por la mañana.", en: "We'll hold the meeting tomorrow morning." },
      { id: "s15-p17", stageId: 15, orderInStage: 17, difficulty: 2, ru: "Я представляю компанию из Испании.", es: "Represento a una empresa de España.", en: "I represent a company from Spain." },
      { id: "s15-p18", stageId: 15, orderInStage: 18, difficulty: 2, ru: "Мы готовы подписать контракт на следующей неделе.", es: "Estamos listos para firmar el contrato la próxima semana.", en: "We're ready to sign the contract next week." },
      { id: "s15-p19", stageId: 15, orderInStage: 19, difficulty: 2, ru: "Позвольте представить нашего партнёра.", es: "Permítame presentar a nuestro socio.", en: "Allow me to introduce our partner." },
      { id: "s15-p20", stageId: 15, orderInStage: 20, difficulty: 2, ru: "В приложении находятся необходимые документы.", es: "En el adjunto se encuentran los documentos necesarios.", en: "The necessary documents are attached." },
      { id: "s15-p21", stageId: 15, orderInStage: 21, difficulty: 3, ru: "Уважаемые коллеги, приглашаю вас принять участие во встрече, которая состоится завтра в десять часов.", es: "Estimados colegas, les invito a participar en la reunión, que se celebrará mañana a las diez.", en: "Dear colleagues, I invite you to take part in the meeting, which will take place tomorrow at ten o'clock." },
      { id: "s15-p22", stageId: 15, orderInStage: 22, difficulty: 3, ru: "В соответствии с условиями договора, просим вас произвести оплату в течение десяти дней.", es: "De acuerdo con las condiciones del contrato, les rogamos que efectúen el pago en un plazo de diez días.", en: "In accordance with the terms of the contract, we ask you to make the payment within ten days." },
      { id: "s15-p23", stageId: 15, orderInStage: 23, difficulty: 3, ru: "Я имею честь представить вам нашего нового партнёра из России.", es: "Tengo el honor de presentarles a nuestro nuevo socio de Rusia.", en: "I have the honor to introduce to you our new partner from Russia." },
      { id: "s15-p24", stageId: 15, orderInStage: 24, difficulty: 3, ru: "В приложении к данному письму направляю все необходимые документы для подписания контракта.", es: "Adjunto al presente correo, les remito todos los documentos necesarios para la firma del contrato.", en: "Attached to this letter, I'm sending all the necessary documents for signing the contract." },
      { id: "s15-p25", stageId: 15, orderInStage: 25, difficulty: 3, ru: "Благодарю вас за внимание и выражаю надежду на дальнейшее плодотворное сотрудничество.", es: "Les agradezco su atención y confío en una futura colaboración fructífera.", en: "Thank you for your attention, and I express hope for further fruitful cooperation." },
      { id: "s15-p26", stageId: 15, orderInStage: 26, difficulty: 3, ru: "Прошу вас подтвердить получение документов и согласовать дату встречи.", es: "Les ruego que confirmen la recepción de los documentos y acuerden la fecha de la reunión.", en: "Please confirm receipt of the documents and agree on the date of the meeting." },
      { id: "s15-p27", stageId: 15, orderInStage: 27, difficulty: 3, ru: "Наша компания готова обсудить условия контракта в удобное для вас время.", es: "Nuestra empresa está dispuesta a discutir las condiciones del contrato en un horario que les convenga.", en: "Our company is ready to discuss the terms of the contract at a time convenient for you." },
      { id: "s15-p28", stageId: 15, orderInStage: 28, difficulty: 3, ru: "Настоящим письмом сообщаю, что проект был успешно завершён в установленные сроки.", es: "Por la presente les informo de que el proyecto se ha concluido con éxito dentro de los plazos previstos.", en: "By this letter I inform you that the project has been successfully completed within the established deadlines." },
      { id: "s15-p29", stageId: 15, orderInStage: 29, difficulty: 3, ru: "В случае возникновения вопросов, пожалуйста, обращайтесь напрямую к руководителю проекта.", es: "En caso de dudas, por favor, diríjanse directamente al jefe de proyecto.", en: "Should you have any questions, please contact the project manager directly." },
      { id: "s15-p30", stageId: 15, orderInStage: 30, difficulty: 3, ru: "Выражаем готовность к долгосрочному партнёрству и ждём вашего ответа.", es: "Mostramos nuestra disposición a una asociación a largo plazo y quedamos a la espera de su respuesta.", en: "We express our readiness for a long-term partnership and look forward to your reply." },
    ],
  },
];

export function phrasesByStage(stageId: number): LearningPhrase[] {
  return LEARNING_STAGES.find((s) => s.id === stageId)?.phrases ?? [];
}

export function totalPhraseCount(): number {
  return LEARNING_STAGES.reduce((acc, s) => acc + s.phrases.length, 0);
}
