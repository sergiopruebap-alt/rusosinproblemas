import type { FlashSubtipo, FlashTipo } from "./card-types";

/** Subtipo de los pronombres del piloto. */
export const PRONOUN_SUBTYPE: Record<string, FlashSubtipo> = {
  я: "personal",
  ты: "personal",
  он: "personal",
  она: "personal",
  оно: "personal",
  мы: "personal",
  вы: "personal",
  они: "personal",
  меня: "personal",
  тебя: "personal",
  его: "personal",
  её: "personal",
  нас: "personal",
  вас: "personal",
  их: "personal",
  мне: "personal",
  тебе: "personal",
  ему: "personal",
  ей: "personal",
  нам: "personal",
  вам: "personal",
  им: "personal",
  мной: "personal",
  тобой: "personal",
  нами: "personal",
  вами: "personal",
  ими: "personal",
  себя: "reflexivo",
  себе: "reflexivo",
  собой: "reflexivo",
  мой: "posesivo",
  моя: "posesivo",
  моё: "posesivo",
  мои: "posesivo",
  твой: "posesivo",
  твоя: "posesivo",
  твоё: "posesivo",
  твои: "posesivo",
  наш: "posesivo",
  наша: "posesivo",
  наше: "posesivo",
  наши: "posesivo",
  ваш: "posesivo",
  ваша: "posesivo",
  ваше: "posesivo",
  ваши: "posesivo",
  свой: "posesivo",
  своя: "posesivo",
  своё: "posesivo",
  свои: "posesivo",
  этот: "demostrativo",
  эта: "demostrativo",
  это: "demostrativo",
  эти: "demostrativo",
  тот: "demostrativo",
  та: "demostrativo",
  то: "demostrativo",
  те: "demostrativo",
  такой: "demostrativo",
  такая: "demostrativo",
  такое: "demostrativo",
  такие: "demostrativo",
  кто: "interrogativo",
  что: "interrogativo",
  какой: "interrogativo",
  какая: "interrogativo",
  какое: "interrogativo",
  какие: "interrogativo",
  чей: "interrogativo",
  чья: "interrogativo",
  чьё: "interrogativo",
  чьи: "interrogativo",
  который: "relativo",
  которая: "relativo",
  которое: "relativo",
  которые: "relativo",
  некоторый: "indefinido",
  некоторая: "indefinido",
  некоторое: "indefinido",
  некоторые: "indefinido",
  несколько: "indefinido",
  никто: "negativo",
  ничто: "negativo",
  никакой: "negativo",
  никакая: "negativo",
  никакое: "negativo",
  никакие: "negativo",
  ничей: "negativo",
  весь: "determinativo",
  вся: "determinativo",
  всё: "determinativo",
  все: "determinativo",
  каждый: "determinativo",
  каждая: "determinativo",
  каждое: "determinativo",
  каждые: "determinativo",
  любой: "determinativo",
  любая: "determinativo",
  любое: "determinativo",
  любые: "determinativo",
  сам: "determinativo",
  сама: "determinativo",
  само: "determinativo",
  сами: "determinativo",
  самый: "determinativo",
  самая: "determinativo",
  самое: "determinativo",
  самые: "determinativo",
  другой: "determinativo",
  другая: "determinativo",
  другое: "determinativo",
  другие: "determinativo",
  иной: "determinativo",
  иная: "determinativo",
  иное: "determinativo",
  иные: "determinativo",
};

/** Persona y número de los pronombres personales. */
export const PRONOUN_PERSON: Record<
  string,
  { persona: string; numero: string }
> = {
  я: { persona: "1.ª", numero: "singular" },
  меня: { persona: "1.ª", numero: "singular" },
  мне: { persona: "1.ª", numero: "singular" },
  мной: { persona: "1.ª", numero: "singular" },
  ты: { persona: "2.ª", numero: "singular" },
  тебя: { persona: "2.ª", numero: "singular" },
  тебе: { persona: "2.ª", numero: "singular" },
  тобой: { persona: "2.ª", numero: "singular" },
  он: { persona: "3.ª", numero: "singular" },
  она: { persona: "3.ª", numero: "singular" },
  оно: { persona: "3.ª", numero: "singular" },
  его: { persona: "3.ª", numero: "singular" },
  её: { persona: "3.ª", numero: "singular" },
  ему: { persona: "3.ª", numero: "singular" },
  ей: { persona: "3.ª", numero: "singular" },
  мы: { persona: "1.ª", numero: "plural" },
  нас: { persona: "1.ª", numero: "plural" },
  нам: { persona: "1.ª", numero: "plural" },
  нами: { persona: "1.ª", numero: "plural" },
  вы: { persona: "2.ª", numero: "plural" },
  вас: { persona: "2.ª", numero: "plural" },
  вам: { persona: "2.ª", numero: "plural" },
  вами: { persona: "2.ª", numero: "plural" },
  они: { persona: "3.ª", numero: "plural" },
  их: { persona: "3.ª", numero: "plural" },
  им: { persona: "3.ª", numero: "plural" },
  ими: { persona: "3.ª", numero: "plural" },
};

/** Caso de las formas pronominales más frecuentes. */
export const PRONOUN_CASE: Record<string, string> = {
  кто: "nominativo",
  что: "nominativo",
  это: "nominativo",
  какой: "nominativo",
  я: "nominativo",
  ты: "nominativo",
  он: "nominativo",
  она: "nominativo",
  оно: "nominativo",
  мы: "nominativo",
  вы: "nominativo",
  они: "nominativo",
  меня: "genitivo / acusativo",
  тебя: "genitivo / acusativo",
  его: "genitivo / acusativo",
  её: "genitivo / acusativo",
  нас: "genitivo / acusativo",
  вас: "genitivo / acusativo",
  их: "genitivo / acusativo",
  мне: "dativo",
  тебе: "dativo",
  ему: "dativo",
  ей: "dativo",
  нам: "dativo",
  вам: "dativo",
  им: "dativo",
  мной: "instrumental",
  тобой: "instrumental",
  нами: "instrumental",
  вами: "instrumental",
  ими: "instrumental",
  себя: "genitivo / acusativo",
  себе: "dativo / preposicional",
  собой: "instrumental",
};

/** Formas de 3.ª persona con н- tras preposición. */
export const PRONOUN_N_FORM: Record<string, string> = {
  его: "у него",
  её: "у неё",
  их: "у них",
  ему: "к нему",
  ей: "к ней",
  им: "к ним",
  ею: "с нею",
  ими: "с ними",
};

/** Preposiciones: casos, significado y ejemplo. */
export interface PrepositionInfo {
  casos: Array<{ caso: string; significado: string; ejemplo: string }>;
  pares?: string[];
  variantes?: string[];
}

export const PREPOSITIONS: Record<string, PrepositionInfo> = {
  в: {
    casos: [
      { caso: "Acus", significado: "dirección (a, hacia dentro)", ejemplo: "идти в школу" },
      { caso: "Prepos", significado: "lugar (en, dentro de)", ejemplo: "в школе" },
    ],
    pares: ["в + Acus = dirección / в + Prepos = lugar"],
    variantes: ["в / во"],
  },
  на: {
    casos: [
      { caso: "Acus", significado: "dirección (a, sobre)", ejemplo: "идти на работу" },
      { caso: "Prepos", significado: "lugar (en, sobre)", ejemplo: "на работе" },
    ],
    pares: ["на + Acus = dirección / на + Prepos = lugar"],
  },
  с: {
    casos: [
      { caso: "Gen", significado: "desde, de", ejemplo: "с работы" },
      { caso: "Instr", significado: "con", ejemplo: "с другом" },
    ],
    pares: ["с + Gen = desde / с + Instr = con"],
    variantes: ["с / со"],
  },
  по: {
    casos: [
      { caso: "Dat", significado: "por, a lo largo de; según", ejemplo: "по городу" },
      { caso: "Prepos", significado: "después de; sobre", ejemplo: "по окончании" },
    ],
    pares: ["по + Dat = por / по + Prepos = después de"],
  },
  о: {
    casos: [{ caso: "Prepos", significado: "sobre, acerca de", ejemplo: "о книге" }],
    variantes: ["о / об / обо"],
  },
  об: {
    casos: [{ caso: "Prepos", significado: "sobre, acerca de (ante vocal)", ejemplo: "об Анне" }],
    variantes: ["о / об / обо"],
  },
  обо: {
    casos: [{ caso: "Prepos", significado: "sobre, acerca de (ante мн-)", ejemplo: "обо мне" }],
    variantes: ["о / об / обо"],
  },
  от: {
    casos: [{ caso: "Gen", significado: "de, desde (alejamiento)", ejemplo: "от дома" }],
    variantes: ["от / ото"],
  },
  до: {
    casos: [{ caso: "Gen", significado: "hasta", ejemplo: "до Москвы" }],
  },
  из: {
    casos: [{ caso: "Gen", significado: "de, desde dentro", ejemplo: "из школы" }],
    variantes: ["из / изо"],
  },
  к: {
    casos: [{ caso: "Dat", significado: "hacia, a (acercamiento)", ejemplo: "к врачу" }],
    variantes: ["к / ко"],
  },
  у: {
    casos: [{ caso: "Gen", significado: "junto a; posesión", ejemplo: "у меня" }],
  },
  за: {
    casos: [
      { caso: "Acus", significado: "detrás (dirección); a favor de", ejemplo: "за дом" },
      { caso: "Instr", significado: "detrás (lugar); después de", ejemplo: "за домом" },
    ],
    pares: ["за + Acus = dirección / за + Instr = lugar"],
  },
  под: {
    casos: [
      { caso: "Acus", significado: "debajo (dirección)", ejemplo: "под стол" },
      { caso: "Instr", significado: "debajo (lugar)", ejemplo: "под столом" },
    ],
    pares: ["под + Acus = dirección / под + Instr = lugar"],
    variantes: ["под / подо"],
  },
  над: {
    casos: [{ caso: "Instr", significado: "sobre, encima de", ejemplo: "над столом" }],
    variantes: ["над / надо"],
  },
  без: {
    casos: [{ caso: "Gen", significado: "sin", ejemplo: "без сахара" }],
    variantes: ["без / безо"],
  },
  для: {
    casos: [{ caso: "Gen", significado: "para", ejemplo: "для тебя" }],
  },
  через: {
    casos: [{ caso: "Acus", significado: "a través de; dentro de (tiempo)", ejemplo: "через дорогу" }],
  },
  после: {
    casos: [{ caso: "Gen", significado: "después de", ejemplo: "после урока" }],
  },
  около: {
    casos: [{ caso: "Gen", significado: "cerca de", ejemplo: "около дома" }],
  },
  между: {
    casos: [{ caso: "Instr", significado: "entre", ejemplo: "между нами" }],
  },
  кроме: {
    casos: [{ caso: "Gen", significado: "excepto", ejemplo: "кроме тебя" }],
  },
  ради: {
    casos: [{ caso: "Gen", significado: "por causa de", ejemplo: "ради тебя" }],
  },
  сквозь: {
    casos: [{ caso: "Acus", significado: "a través de", ejemplo: "сквозь стену" }],
  },
  согласно: {
    casos: [{ caso: "Dat", significado: "según", ejemplo: "согласно плану" }],
  },
  благодаря: {
    casos: [{ caso: "Dat", significado: "gracias a", ejemplo: "благодаря тебе" }],
  },
  при: {
    casos: [{ caso: "Prepos", significado: "en presencia de; durante", ejemplo: "при школе" }],
  },
  перед: {
    casos: [{ caso: "Instr", significado: "delante de; antes de", ejemplo: "перед домом" }],
    variantes: ["перед / передо"],
  },
  возле: {
    casos: [{ caso: "Gen", significado: "junto a", ejemplo: "возле дома" }],
  },
  вокруг: {
    casos: [{ caso: "Gen", significado: "alrededor de", ejemplo: "вокруг дома" }],
  },
};

/** Conjunciones: subtipo, coma y modo/tiempo. */
export interface ConjunctionInfo {
  subtipo: "coordinante" | "subordinante";
  coma: boolean;
  modo: string | null;
}

export const CONJUNCTIONS: Record<string, ConjunctionInfo> = {
  и: { subtipo: "coordinante", coma: false, modo: null },
  а: { subtipo: "coordinante", coma: true, modo: null },
  но: { subtipo: "coordinante", coma: true, modo: null },
  или: { subtipo: "coordinante", coma: false, modo: null },
  тоже: { subtipo: "coordinante", coma: true, modo: null },
  также: { subtipo: "coordinante", coma: true, modo: null },
  что: { subtipo: "subordinante", coma: true, modo: "indicativo" },
  чтобы: { subtipo: "subordinante", coma: true, modo: "pasado o infinitivo" },
  "потому что": { subtipo: "subordinante", coma: true, modo: "indicativo" },
  "так как": { subtipo: "subordinante", coma: true, modo: "indicativo" },
  когда: { subtipo: "subordinante", coma: true, modo: "indicativo" },
  если: { subtipo: "subordinante", coma: true, modo: "indicativo" },
  хотя: { subtipo: "subordinante", coma: true, modo: "indicativo" },
  пока: { subtipo: "subordinante", coma: true, modo: "indicativo" },
  поскольку: { subtipo: "subordinante", coma: true, modo: "indicativo" },
  будто: { subtipo: "subordinante", coma: true, modo: "indicativo" },
  как: { subtipo: "subordinante", coma: true, modo: "indicativo" },
};

/** Partículas: subtipo, posición y efecto. */
export interface ParticleInfo {
  subtipo: "negativa" | "interrogativa" | "enfatica" | "modal" | "limitativa";
  posicion: string;
  efecto: string;
}

export const PARTICLES: Record<string, ParticleInfo> = {
  не: { subtipo: "negativa", posicion: "antes del verbo o de la palabra negada", efecto: "niega la acción, el estado o el término" },
  ни: { subtipo: "negativa", posicion: "antes de la palabra negada; se refuerza con не", efecto: "niega de forma enfática y exige doble negación" },
  ли: { subtipo: "interrogativa", posicion: "después de la palabra sobre la que se pregunta", efecto: "convierte la frase en pregunta o duda" },
  разве: { subtipo: "interrogativa", posicion: "al inicio de la frase", efecto: "pregunta con sorpresa o incredulidad" },
  неужели: { subtipo: "interrogativa", posicion: "al inicio de la frase", efecto: "pregunta con fuerte sorpresa" },
  же: { subtipo: "enfatica", posicion: "después de la palabra que se destaca", efecto: "refuerza la identidad o el contraste" },
  ведь: { subtipo: "enfatica", posicion: "al inicio o junto al verbo", efecto: "apela a algo que el interlocutor ya sabe" },
  даже: { subtipo: "enfatica", posicion: "antes de la palabra destacada", efecto: "incluye un caso extremo o inesperado" },
  именно: { subtipo: "enfatica", posicion: "antes de la palabra destacada", efecto: "precisa identidad: «precisamente»" },
  уж: { subtipo: "enfatica", posicion: "junto a la palabra destacada", efecto: "refuerza con matiz coloquial" },
  бы: { subtipo: "modal", posicion: "junto al verbo en pasado", efecto: "expresa hipótesis, deseo o cortesía" },
  пожалуй: { subtipo: "modal", posicion: "al inicio o junto al verbo", efecto: "atenúa la afirmación: «quizá», «tal vez»" },
  "вряд ли": { subtipo: "modal", posicion: "al inicio de la frase", efecto: "expresa duda fuerte: «difícilmente»" },
  "едва ли": { subtipo: "modal", posicion: "al inicio de la frase", efecto: "expresa duda fuerte: «apenas»" },
  только: { subtipo: "limitativa", posicion: "antes de la palabra limitada", efecto: "restringe: «solo», «únicamente»" },
  лишь: { subtipo: "limitativa", posicion: "antes de la palabra limitada", efecto: "restringe con registro más culto" },
  всего: { subtipo: "limitativa", posicion: "antes de la cantidad", efecto: "limita la cantidad: «solo», «en total»" },
  вот: { subtipo: "enfatica", posicion: "al inicio o junto al demostrativo", efecto: "señala o presenta: «aquí está», «esto es»" },
  вон: { subtipo: "enfatica", posicion: "al inicio o junto al demostrativo", efecto: "señala algo alejado: «allí está»" },
  ка: { subtipo: "modal", posicion: "después del verbo o de la palabra", efecto: "matiza con familiaridad o insistencia" },
  то: { subtipo: "enfatica", posicion: "después de la palabra", efecto: "refuerza o individualiza" },
};

/** Palabras predicativas: construcción y pasado/futuro. */
export interface PredicativeInfo {
  construccion: string;
  pasado_futuro: string;
  impersonal: boolean;
}

export const PREDICATIVES: Record<string, PredicativeInfo> = {
  можно: {
    construccion: "[Dat + можно + infinitivo]",
    pasado_futuro: "можно было / можно будет",
    impersonal: true,
  },
  нельзя: {
    construccion: "[Dat + нельзя + infinitivo]",
    pasado_futuro: "нельзя было / нельзя будет",
    impersonal: true,
  },
  нужно: {
    construccion: "[Dat + нужно + infinitivo]",
    pasado_futuro: "нужно было / нужно будет",
    impersonal: true,
  },
  надо: {
    construccion: "[Dat + надо + infinitivo]",
    pasado_futuro: "надо было / надо будет",
    impersonal: true,
  },
  холодно: {
    construccion: "[Dat + холодно] (мне холодно)",
    pasado_futuro: "было холодно / будет холодно",
    impersonal: true,
  },
  жарко: {
    construccion: "[Dat + жарко] (мне жарко)",
    pasado_futuro: "было жарко / будет жарко",
    impersonal: true,
  },
  тепло: {
    construccion: "[Dat + тепло] (мне тепло)",
    pasado_futuro: "было тепло / будет тепло",
    impersonal: true,
  },
  светло: {
    construccion: "[светло] (impersonal)",
    pasado_futuro: "было светло / будет светло",
    impersonal: true,
  },
  темно: {
    construccion: "[темно] (impersonal)",
    pasado_futuro: "было темно / будет темно",
    impersonal: true,
  },
  скучно: {
    construccion: "[Dat + скучно]",
    pasado_futuro: "было скучно / будет скучно",
    impersonal: true,
  },
  грустно: {
    construccion: "[Dat + грустно]",
    pasado_futuro: "было грустно / будет грустно",
    impersonal: true,
  },
  весело: {
    construccion: "[Dat + весело]",
    pasado_futuro: "было весело / будет весело",
    impersonal: true,
  },
  пора: {
    construccion: "[Dat + пора + infinitivo]",
    pasado_futuro: "была пора / будет пора",
    impersonal: true,
  },
  жаль: {
    construccion: "[Dat + жаль + Acus/Gen]",
    pasado_futuro: "было жаль / будет жаль",
    impersonal: true,
  },
};

/** Palabras que el piloto etiqueta como adverbio y son predicativas. */
export const PREDICATIVE_WORDS = new Set(Object.keys(PREDICATIVES));

/** Adverbios interrogativos que el piloto etiqueta como pronombres. */
export const INTERROGATIVE_ADVERBS = new Set([
  "где",
  "куда",
  "откуда",
  "когда",
  "почему",
  "зачем",
  "как",
  "сколько",
]);

/** Subtipo de adverbios por listas cerradas. */
export const ADVERB_LUGAR = new Set([
  "здесь",
  "там",
  "тут",
  "везде",
  "всюду",
  "нигде",
  "дома",
  "домой",
  "вон",
  "наверху",
  "внизу",
  "слева",
  "справа",
  "впереди",
  "сзади",
  "далеко",
  "близко",
  "рядом",
]);

export const ADVERB_TIEMPO = new Set([
  "сейчас",
  "сегодня",
  "завтра",
  "вчера",
  "утром",
  "вечером",
  "ночью",
  "днём",
  "всегда",
  "никогда",
  "часто",
  "иногда",
  "обычно",
  "сначала",
  "потом",
  "рано",
  "поздно",
  "уже",
  "ещё",
  "снова",
  "опять",
  "вдруг",
  "сразу",
  "долго",
  "недавно",
  "теперь",
]);

export const ADVERB_CANTIDAD = new Set([
  "много",
  "мало",
  "очень",
  "немного",
  "слишком",
  "достаточно",
  "совсем",
  "почти",
  "только",
  "всего",
]);

export const ADVERB_MODO = new Set([
  "хорошо",
  "плохо",
  "быстро",
  "медленно",
  "громко",
  "тихо",
  "правильно",
  "неправильно",
  "вместе",
  "по-русски",
  "по-английски",
  "по-испански",
  "вслух",
  "внимательно",
]);

export const ADVERB_CAUSA = new Set(["потому", "поэтому", "оттого"]);

export const ADVERB_COMPARATIVE: Record<string, string> = {
  хорошо: "лучше",
  плохо: "хуже",
  много: "больше",
  мало: "меньше",
  быстро: "быстрее",
  медленно: "медленнее",
  рано: "раньше",
  поздно: "позже",
  далеко: "дальше",
  близко: "ближе",
  высоко: "выше",
  низко: "ниже",
  дорого: "дороже",
  дешево: "дешевле",
};

/** Expresiones: situación y respuesta habitual. */
export interface ExpressionInfo {
  situacion: string;
  respuesta: string | null;
}

export const EXPRESSIONS: Record<string, ExpressionInfo> = {
  здравствуйте: {
    situacion: "saludo formal al llegar o al responder",
    respuesta: "Здравствуйте! / Добрый день!",
  },
  здравствуй: {
    situacion: "saludo informal a una persona",
    respuesta: "Привет! / Здравствуй!",
  },
  привет: {
    situacion: "saludo informal entre amigos o conocidos",
    respuesta: "Привет! / Как дела?",
  },
  "добрый день": {
    situacion: "saludo formal durante el día",
    respuesta: "Добрый день!",
  },
  "доброе утро": {
    situacion: "saludo formal por la mañana",
    respuesta: "Доброе утро!",
  },
  "добрый вечер": {
    situacion: "saludo formal por la tarde o la noche",
    respuesta: "Добрый вечер!",
  },
  "доброй ночи": {
    situacion: "despedida formal antes de dormir",
    respuesta: "Доброй ночи!",
  },
  "до свидания": {
    situacion: "despedida neutral o formal",
    respuesta: "До свидания!",
  },
  пока: {
    situacion: "despedida informal",
    respuesta: "Пока!",
  },
  "до завтра": {
    situacion: "despedida cuando se verán al día siguiente",
    respuesta: "До завтра!",
  },
  спасибо: {
    situacion: "agradecimiento",
    respuesta: "Пожалуйста. / Не за что.",
  },
  пожалуйста: {
    situacion: "por favor; también respuesta a «спасибо»",
    respuesta: "Спасибо. / Да, пожалуйста.",
  },
  извините: {
    situacion: "disculpa formal o para llamar la atención",
    respuesta: "Ничего страшного. / Пожалуйста.",
  },
  простите: {
    situacion: "disculpa formal",
    respuesta: "Ничего страшного.",
  },
  алло: {
    situacion: "respuesta al teléfono",
    respuesta: "Алло! / Да, слушаю.",
  },
  да: {
    situacion: "afirmación o respuesta positiva",
    respuesta: "Да. / Да, конечно.",
  },
  нет: {
    situacion: "negación o respuesta negativa",
    respuesta: "Нет. / Нет, спасибо.",
  },
  "как дела": {
    situacion: "saludo informal e interés por el interlocutor",
    respuesta: "Хорошо, спасибо. / Нормально.",
  },
  "как вы": {
    situacion: "saludo formal e interés por el interlocutor",
    respuesta: "Хорошо, спасибо. А вы?",
  },
  "очень приятно": {
    situacion: "presentación formal",
    respuesta: "Мне тоже очень приятно.",
  },
  "ничего страшного": {
    situacion: "respuesta a una disculpa",
    respuesta: "Ничего, всё хорошо.",
  },
  "не за что": {
    situacion: "respuesta a un agradecimiento",
    respuesta: "Пожалуйста.",
  },
  ну: {
    situacion: "partícula de reacción: sorpresa leve, duda o pausa antes de responder",
    respuesta: "Ну… не знаю. / Ну, хорошо.",
  },
  ух: {
    situacion: "exclamación de sorpresa o esfuerzo",
    respuesta: "Ух! / Ух ты!",
  },
};

/** Reasignaciones de tipo que corrigen etiquetas del inventario. */
export const TIPO_OVERRIDE: Record<string, FlashTipo> = {
  два: "numeral",
  первый: "numeral",
  второй: "numeral",
  третий: "numeral",
  где: "adverbio",
  куда: "adverbio",
  откуда: "adverbio",
  когда: "adverbio",
  почему: "adverbio",
  зачем: "adverbio",
  как: "adverbio",
  сколько: "numeral",
  потому: "adverbio",
  поэтому: "adverbio",
  можно: "palabra_predicativa",
  нельзя: "palabra_predicativa",
  нужно: "palabra_predicativa",
  надо: "palabra_predicativa",
  холодно: "palabra_predicativa",
  жарко: "palabra_predicativa",
  тепло: "palabra_predicativa",
  светло: "palabra_predicativa",
  темно: "palabra_predicativa",
  скучно: "palabra_predicativa",
  грустно: "palabra_predicativa",
  весело: "palabra_predicativa",
  пора: "palabra_predicativa",
  жаль: "palabra_predicativa",
};

/** Palabras funcionales de frecuencia alta. */
export const HIGH_FREQUENCY = new Set([
  "и",
  "а",
  "но",
  "или",
  "не",
  "ни",
  "да",
  "нет",
  "в",
  "на",
  "с",
  "по",
  "о",
  "у",
  "к",
  "от",
  "до",
  "из",
  "за",
  "под",
  "над",
  "без",
  "для",
  "что",
  "как",
  "это",
  "этот",
  "тот",
  "весь",
  "я",
  "ты",
  "он",
  "она",
  "оно",
  "мы",
  "вы",
  "они",
  "быть",
  "есть",
  "мочь",
  "хотеть",
  "делать",
  "говорить",
  "знать",
  "видеть",
  "идти",
  "дать",
]);
