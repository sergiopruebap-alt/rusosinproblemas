import type { FlashRelacion, FlashRegistro, FlashSubtipo } from "./card-types";

/** Trampas de pronunciación que no se deducen de la ortografía. */
export const PRONUNCIATION: Record<string, string> = {
  что: "Se pronuncia «што» [ʂto], no «что».",
  чтобы: "Se pronuncia «штобы» [ˈʂtobɨ].",
  "потому что": "La parte final se pronuncia «што»: [pətɐˈmu ʂto].",
  "что-то": "Se pronuncia «што-то» [ˈʂto tə].",
  конечно: "Se pronuncia «канешна» [kɐˈnʲeʂnə].",
  скучно: "Se pronuncia «скушна» [ˈskuʂnə].",
  яичница: "Se pronuncia «яишница» [jɪˈiʂnʲɪtsə].",
  сегодня: "Se pronuncia «севодня» [sʲɪˈvodnʲə].",
  пожалуйста: "Se pronuncia «пожалуста» [pɐˈʐalʊstə].",
  здравствуйте: "La «в» no se pronuncia: «здраствуйте» [ˈzdrastvʊjtʲe].",
  чувствовать: "La primera «в» no se pronuncia: «чуствовать» [ˈtɕustvəvətʲ].",
  солнце: "La «л» no se pronuncia: «сонце» [ˈsontsə].",
  сердце: "La «д» no se pronuncia: «серце» [ˈsʲert͡sə].",
  лестница: "La «т» no se pronuncia: «лесница» [ˈlʲesʲnʲɪtsə].",
  мужчина: "Se pronuncia «мущина» [mʊˈɕːinə].",
  женщина: "Se pronuncia con [ɕː]: [ˈʐɛnʲɕːɪnə].",
  лёгкий: "Se pronuncia «лёхкий» [ˈlʲɵxkʲɪj].",
  мягкий: "Se pronuncia «мяхкий» [ˈmʲaxkʲɪj].",
  его: "Se pronuncia «ево» [jɪˈvo].",
  ничего: "Se pronuncia «ничего» con [v]: [nʲɪtɕɪˈvo].",
  русского: "La terminación -ого se pronuncia [əvə]: [ˈruskəvə].",
  русского_языка: "La terminación -ого se pronuncia [əvə].",
  москва: "Se pronuncia con reducción átona: [mɐˈskva].",
  россия: "Se pronuncia [rɐˈsʲijə].",
  русский: "La doble «сс» suena como una sola [s]: [ˈruskʲɪj].",
  учиться: "La terminación -ться se pronuncia [tsə]: [ʊˈtɕit͡sə].",
  заниматься: "La terminación -ться se pronuncia [tsə].",
  нравится: "La terminación -тся se pronuncia [tsə]: [ˈnravʲɪt͡sə].",
  боится: "La terminación -тся se pronuncia [tsə].",
};

/** Notas de paralelo español-ruso para palabras con puente o choque claro. */
export const PARALLEL_NOTES: Record<
  string,
  { relacion: FlashRelacion; nota: string }
> = {
  "мне нравиться": { relacion: "igual", nota: "«мне нравится» ≈ «me gusta»: el experimentador va en dativo." },
  нравиться: { relacion: "igual", nota: "«мне нравится» ≈ «me gusta»: el experimentador va en dativo." },
  холодно: { relacion: "igual", nota: "«мне холодно» ≈ «tengo frío»: dativo + predicativo, sin «tener»." },
  жарко: { relacion: "igual", nota: "«мне жарко» ≈ «tengo calor»: dativo + predicativo, sin «tener»." },
  "у меня есть": { relacion: "igual", nota: "«у меня есть» = «tengo»: el posesor va con у + genitivo." },
  есть: { relacion: "distinto", nota: "«есть» = hay/tengo; el español usa «hay» o «tener» según la frase." },
  нет: { relacion: "distinto", nota: "«нет» + genitivo = «no hay» / «no tengo»." },
  не: { relacion: "distinto", nota: "La doble negación rusa es obligatoria: «никто не пришёл»." },
  что: { relacion: "distinto", nota: "«что» cubre «qué» y «que»; como conjunción no se traduce siempre." },
  чтобы: { relacion: "distinto", nota: "«чтобы» + pasado o infinitivo ≈ «para que» + subjuntivo." },
  который: { relacion: "distinto", nota: "«который» concuerda con el antecedente y cambia de caso según su función." },
  свой: { relacion: "distinto", nota: "«свой» se usa cuando el posesor es el sujeto de la frase." },
  этот: { relacion: "distinto", nota: "El ruso opone «этот» (cercano) y «тот» (lejano); el español tiene tres grados." },
  весь: { relacion: "distinto", nota: "«весь» = todo entero; «каждый» = cada uno." },
  два: { relacion: "distinto", nota: "«два/две» concuerda con el género; desde 5 se usa genitivo plural." },
  один: { relacion: "distinto", nota: "«один» concuerda en género, número y caso; no es un artículo." },
  быть: { relacion: "distinto", nota: "El presente de «быть» se omite: «Он дома» = «él está en casa»." },
  мочь: { relacion: "igual", nota: "«мочь + infinitivo» ≈ «poder + infinitivo»." },
  хотеть: { relacion: "igual", nota: "«хотеть + infinitivo» ≈ «querer + infinitivo»." },
  говорить: { relacion: "distinto", nota: "«говорить по-русски» = «hablar ruso»; «по-» + adverbio." },
  любить: { relacion: "igual", nota: "«любить + Acus» ≈ «amar/querer + objeto directo»." },
  жить: { relacion: "igual", nota: "«жить в + Prepos» ≈ «vivir en + lugar»." },
  идти: { relacion: "distinto", nota: "«идти» = ir a pie en una dirección; el español no marca la unidireccionalidad." },
  ходить: { relacion: "distinto", nota: "«ходить» = ir habitualmente o ida y vuelta." },
  ехать: { relacion: "distinto", nota: "«ехать» = ir en transporte en una dirección." },
  ездить: { relacion: "distinto", nota: "«ездить» = ir en transporte habitualmente o ida y vuelta." },
  сказать: { relacion: "distinto", nota: "«сказать» es perfectivo: dicho una vez y con resultado." },
  звонить: { relacion: "distinto", nota: "«звонить + Dat» = llamar a alguien; el español usa «a» + persona." },
  помогать: { relacion: "distinto", nota: "«помогать + Dat» = ayudar a alguien; el dativo no lleva preposición." },
  бояться: { relacion: "distinto", nota: "«бояться + Gen» = tener miedo de algo; el genitivo no lleva preposición." },
  учиться: { relacion: "distinto", nota: "«учиться» = estudiar; «учить» = aprender algo o enseñar a alguien." },
  учить: { relacion: "distinto", nota: "«учить» = aprender algo de memoria o enseñar a alguien; el contexto decide." },
  знать: { relacion: "igual", nota: "«знать + Acus» ≈ «conocer/saber + objeto»." },
  видеть: { relacion: "igual", nota: "«видеть + Acus» ≈ «ver + objeto directo»." },
  смотреть: { relacion: "distinto", nota: "«смотреть на + Acus» = mirar algo; el español usa «mirar» sin preposición." },
  слушать: { relacion: "igual", nota: "«слушать + Acus» ≈ «escuchar + objeto directo»." },
  слышать: { relacion: "igual", nota: "«слышать + Acus» ≈ «oír + objeto directo»." },
  читать: { relacion: "igual", nota: "«читать + Acus» ≈ «leer + objeto directo»." },
  писать: { relacion: "distinto", nota: "«писать + Dat» = escribir a alguien; «писать + Acus» = escribir algo." },
  работать: { relacion: "distinto", nota: "«работать + Instr» = trabajar de algo; «работать над + Instr» = trabajar en algo." },
  играть: { relacion: "distinto", nota: "«играть в + Acus» = jugar a un deporte/juego; «играть на + Prepos» = tocar un instrumento." },
  ждать: { relacion: "distinto", nota: "«ждать + Acus/Gen» = esperar a alguien o algo." },
  просить: { relacion: "distinto", nota: "«просить + Acus + о + Prepos» = pedir algo a alguien." },
  спрашивать: { relacion: "distinto", nota: "«спрашивать + Acus + о + Prepos» = preguntar a alguien sobre algo." },
  отвечать: { relacion: "distinto", nota: "«отвечать + Dat» = responder a alguien; «на + Acus» = responder a algo." },
  давать: { relacion: "distinto", nota: "«давать + Dat + Acus» = dar algo a alguien." },
  дать: { relacion: "distinto", nota: "«дать + Dat + Acus» = dar algo a alguien." },
  брать: { relacion: "igual", nota: "«брать + Acus» ≈ «tomar/coger + objeto directo»." },
  взять: { relacion: "igual", nota: "«взять + Acus» ≈ «tomar/coger + objeto directo»." },
  находить: { relacion: "igual", nota: "«находить + Acus» ≈ «encontrar + objeto directo»." },
  искать: { relacion: "igual", nota: "«искать + Acus» ≈ «buscar + objeto directo»." },
  покупать: { relacion: "igual", nota: "«покупать + Acus» ≈ «comprar + objeto directo»." },
  продавать: { relacion: "distinto", nota: "«продавать + Dat + Acus» = vender algo a alguien." },
  открывать: { relacion: "igual", nota: "«открывать + Acus» ≈ «abrir + objeto directo»." },
  закрывать: { relacion: "igual", nota: "«закрывать + Acus» ≈ «cerrar + objeto directo»." },
  начинать: { relacion: "distinto", nota: "«начинать + Acus/infinitivo» ≈ «empezar + objeto/Inf»." },
  заканчивать: { relacion: "distinto", nota: "«заканчивать + Acus/infinitivo» ≈ «terminar + objeto/Inf»." },
  продолжать: { relacion: "distinto", nota: "«продолжать + Acus/infinitivo» ≈ «continuar + objeto/Inf»." },
  хотеться: { relacion: "sin_equivalente", nota: "«мне хочется» = «tengo ganas de»: el experimentador va en dativo." },
  можно: { relacion: "sin_equivalente", nota: "«можно + infinitivo» = «se puede» / «puedes»; no hay sujeto." },
  нельзя: { relacion: "sin_equivalente", nota: "«нельзя + infinitivo» = «no se puede» / «no debes»." },
  нужно: { relacion: "sin_equivalente", nota: "«мне нужно + infinitivo» = «necesito» / «tengo que»." },
  надо: { relacion: "sin_equivalente", nota: "«мне надо + infinitivo» = «tengo que» / «hay que»." },
  пора: { relacion: "sin_equivalente", nota: "«мне пора идти» = «ya es hora de que me vaya»." },
  жаль: { relacion: "sin_equivalente", nota: "«мне жаль» = «lo siento» / «qué pena»." },
  спасибо: { relacion: "igual", nota: "«спасибо» ≈ «gracias»; la respuesta es «пожалуйста»." },
  пожалуйста: { relacion: "sin_equivalente", nota: "Cubre «por favor», «de nada» y «aquí tiene»." },
  привет: { relacion: "igual", nota: "«привет» ≈ «hola» informal; con ustedes, «здравствуйте»." },
  пока: { relacion: "igual", nota: "«пока» ≈ «hasta luego» informal; también «mientras»." },
};

/** Relación y nota por defecto según el tipo. */
export const PARALLEL_BY_TIPO: Record<
  string,
  { relacion: FlashRelacion; nota: string }
> = {
  sustantivo: {
    relacion: "distinto",
    nota: "El ruso marca género y caso en la terminación; el español usa artículos y preposiciones.",
  },
  verbo: {
    relacion: "distinto",
    nota: "El aspecto ruso (нсв/св) no tiene equivalencia sistemática en español; se traduce según el contexto.",
  },
  adjetivo: {
    relacion: "distinto",
    nota: "El adjetivo ruso concuerda en género, número y caso; el español solo en género y número.",
  },
  adverbio: {
    relacion: "igual",
    nota: "El adverbio es invariable en ambos idiomas, pero la negación y el orden difieren.",
  },
  pronombre: {
    relacion: "distinto",
    nota: "El pronombre ruso cambia de forma según el caso; el español conserva una forma o usa preposición + pronombre.",
  },
  numeral: {
    relacion: "distinto",
    nota: "El numeral ruso exige un caso concreto del sustantivo; el español no declina.",
  },
  preposicion: {
    relacion: "distinto",
    nota: "La preposición rusa rige un caso concreto; el español no declina el término.",
  },
  conjuncion: {
    relacion: "igual",
    nota: "La conjunción es invariable, pero la coma y el modo verbal pueden diferir.",
  },
  particula: {
    relacion: "sin_equivalente",
    nota: "Las partículas rusas no suelen tener traducción directa; aportan matiz.",
  },
  interjeccion: {
    relacion: "igual",
    nota: "La interjección es invariable; el contexto fija la equivalencia.",
  },
  palabra_predicativa: {
    relacion: "sin_equivalente",
    nota: "La construcción rusa usa dativo + predicativo; el español prefiere «tener» o «ser».",
  },
  participio: {
    relacion: "distinto",
    nota: "El participio ruso concuerda y conserva el aspecto; el español usa formas verbales o relativas.",
  },
  gerundio: {
    relacion: "distinto",
    nota: "El gerundio ruso expresa acción simultánea o anterior y no concuerda.",
  },
  expresion: {
    relacion: "igual",
    nota: "La fórmula se aprende como bloque; la equivalencia depende de la situación.",
  },
};

/** Trampas específicas para hispanohablantes. */
export const TRAPS: Record<string, string[]> = {
  не: ["La doble negación es obligatoria: «Я ничего не знаю» = no sé nada."],
  нет: ["«нет» + genitivo: «нет времени» = no hay tiempo."],
  у: ["«У меня есть» = tengo; el posesor va en genitivo, no en nominativo."],
  в: ["«в + Acus» = dirección; «в + Prepos» = lugar. No confundir «в школу» con «в школе»."],
  на: ["«на + Acus» = dirección; «на + Prepos» = lugar. «на работу» / «на работе»."],
  что: ["Puede ser «qué» o «que»; como conjunción no lleva tilde ni se traduce siempre."],
  чтобы: ["«чтобы» + pasado si el sujeto es distinto; + infinitivo si es el mismo."],
  который: ["Concuerda en género y número con el antecedente, pero el caso depende de su función."],
  свой: ["«свой» se usa cuando el posesor es el sujeto; no equivale siempre a «su»."],
  два: ["«два» + genitivo singular; «две» con sustantivos femeninos."],
  раз: ["«раз» = vez / una vez; no confundir con «один»."],
  время: ["Neutro en -мя: genitivo «времени», dativo «времени»."],
  имя: ["Neutro en -мя: genitivo «имени»."],
  путь: ["Masculino aunque termine en -ь: «путь» → «пути»."],
  день: ["Vocal fugitiva: «день» → «дня»."],
  отец: ["Vocal fugitiva: «отец» → «отца»."],
  молоко: ["Solo singular; genitivo «молока»."],
  деньги: ["Solo plural: «деньги», «денег», «деньгам»."],
  часы: ["Solo plural cuando significa reloj: «часы», «часов»."],
  брюки: ["Solo plural: «брюки», «брюк»."],
  очки: ["Solo plural cuando significa gafas: «очки», «очков»."],
  люди: ["Plural de «человек»: «люди», «людей»."],
  дети: ["Plural de «ребёнок»: «дети», «детей»."],
  человек: ["Plural «люди»; genitivo plural «людей»."],
  год: ["Plural «годы/года»; genitivo plural «лет» en la expresión de edad."],
  кофе: ["Indeclinable y masculino: «горячий кофе»."],
  метро: ["Indeclinable y neutro: «в метро»."],
  пальто: ["Indeclinable y neutro: «новое пальто»."],
  такси: ["Indeclinable y neutro: «на такси»."],
  кино: ["Indeclinable y neutro: «в кино»."],
  фото: ["Indeclinable y neutro: «это фото»."],
  радио: ["Indeclinable y neutro: «по радио»."],
  меню: ["Indeclinable y neutro: «в меню»."],
  шоссе: ["Indeclinable y neutro: «на шоссе»."],
  ателье: ["Indeclinable y neutro: «в ателье»."],
  интервью: ["Indeclinable y neutro: «дать интервью»."],
  нравиться: ["«мне нравится» = me gusta; el experimentador va en dativo."],
  звонить: ["«звонить + Dat» = llamar a alguien; no se usa «к + Dat» para personas."],
  помогать: ["«помогать + Dat» = ayudar a alguien; el dativo no lleva preposición."],
  бояться: ["«бояться + Gen» = tener miedo de algo."],
  учиться: ["«учиться» = estudiar; «учить» = aprender de memoria o enseñar."],
  смотреть: ["«смотреть на + Acus» = mirar algo; no se usa el acusativo solo."],
  играть: ["«играть в + Acus» = jugar a; «играть на + Prepos» = tocar un instrumento."],
  ждать: ["«ждать + Acus/Gen» = esperar a alguien o algo."],
  просить: ["«просить + Acus + о + Prepos» = pedir algo a alguien."],
  спрашивать: ["«спрашивать + Acus + о + Prepos» = preguntar a alguien sobre algo."],
  отвечать: ["«отвечать + Dat» = responder a alguien; «на + Acus» = responder a algo."],
  давать: ["«давать + Dat + Acus» = dar algo a alguien."],
  дать: ["«дать + Dat + Acus» = dar algo a alguien."],
  писать: ["«писать + Dat» = escribir a alguien; «писать + Acus» = escribir algo."],
  работать: ["«работать + Instr» = trabajar de algo; «работать над + Instr» = trabajar en algo."],
  быть: ["El presente de «быть» se omite; solo aparece en pasado y futuro."],
  хотеться: ["«мне хочется» = tengo ganas de; el experimentador va en dativo."],
  можно: ["«можно + infinitivo» = se puede; no hay sujeto personal."],
  нельзя: ["«нельзя + infinitivo» = no se puede / no debes."],
  нужно: ["«мне нужно + infinitivo» = necesito / tengo que."],
  надо: ["«мне надо + infinitivo» = tengo que / hay que."],
  холодно: ["«мне холодно» = tengo frío; el dativo marca a la persona."],
  жарко: ["«мне жарко» = tengo calor; el dativo marca a la persona."],
  спасибо: ["La respuesta habitual es «пожалуйста» o «не за что»."],
  пожалуйста: ["Cubre «por favor», «de nada» y «aquí tiene»; el contexto decide."],
  привет: ["Informal; con desconocidos o mayores se usa «здравствуйте»."],
  пока: ["Informal; también significa «mientras» como conjunción."],
};

/** Trampas genéricas por tipo. */
export const TRAPS_BY_TIPO: Record<string, string[]> = {
  sustantivo: [
    "El género no siempre se deduce de la terminación: apréndelo con la palabra.",
    "El caso cambia la terminación; no hay una preposición española para cada caso.",
  ],
  verbo: [
    "El aspecto no es un tiempo: нсв presenta proceso o hábito; св, resultado o acción única.",
    "El presente solo existe en нсв; el св conjugado funciona como futuro simple.",
  ],
  adjetivo: [
    "El adjetivo concuerda en caso, género y número; no basta con el masculino del diccionario.",
    "La forma corta expresa estado y no se usa para definir.",
  ],
  adverbio: [
    "El adverbio es invariable, pero la negación rusa puede exigir doble «не».",
    "No confundas el adverbio con la palabra predicativa: esta última pide dativo.",
  ],
  pronombre: [
    "El pronombre cambia de forma según el caso; no hay una forma única como en español.",
    "Tras preposición, las formas de 3.ª persona añaden н-: «у него», «к ней».",
  ],
  numeral: [
    "El numeral rige el caso del sustantivo: 1 → Nom sg; 2–4 → Gen sg; 5+ → Gen pl.",
    "«два» y «две» concuerdan con el género del sustantivo.",
  ],
  preposicion: [
    "Cada preposición rige un caso concreto; la misma preposición puede regir dos casos con significados distintos.",
    "No traduzcas la preposición de forma aislada: mira el caso y el contexto.",
  ],
  conjuncion: [
    "La coma depende de la conjunción y de la estructura; no copies la puntuación española.",
    "Algunas conjunciones exigen un modo verbal concreto.",
  ],
  particula: [
    "La partícula no se traduce literalmente; aporta negación, pregunta o énfasis.",
    "La posición de la partícula cambia el matiz.",
  ],
  interjeccion: [
    "La interjección depende de la situación; no siempre tiene un equivalente único.",
  ],
  palabra_predicativa: [
    "La construcción es dativo + predicativo; el español prefiere «tener» o «ser».",
    "El pasado y el futuro se forman con «было» / «будет».",
  ],
  expresion: [
    "Aprende la fórmula como bloque y su respuesta habitual.",
    "El tratamiento formal e informal cambia la forma.",
  ],
};

/** Colocaciones reales para las palabras más frecuentes del piloto. */
export const COLLOCATIONS: Record<string, Array<{ ru: string; es: string }>> = {
  вода: [
    { ru: "пить воду", es: "beber agua" },
    { ru: "стакан воды", es: "un vaso de agua" },
    { ru: "горячая вода", es: "agua caliente" },
  ],
  дом: [
    { ru: "дома", es: "en casa" },
    { ru: "идти домой", es: "ir a casa" },
    { ru: "в доме", es: "en la casa" },
    { ru: "строить дом", es: "construir una casa" },
  ],
  книга: [
    { ru: "читать книгу", es: "leer un libro" },
    { ru: "интересная книга", es: "un libro interesante" },
    { ru: "книга о Москве", es: "un libro sobre Moscú" },
  ],
  город: [
    { ru: "большой город", es: "una ciudad grande" },
    { ru: "в городе", es: "en la ciudad" },
    { ru: "ехать в город", es: "ir a la ciudad" },
  ],
  друг: [
    { ru: "лучший друг", es: "mejor amigo" },
    { ru: "друг детства", es: "amigo de la infancia" },
    { ru: "помогать другу", es: "ayudar a un amigo" },
  ],
  мама: [
    { ru: "моя мама", es: "mi madre" },
    { ru: "мама дома", es: "mamá está en casa" },
    { ru: "позвонить маме", es: "llamar a mamá" },
  ],
  папа: [
    { ru: "мой папа", es: "mi padre" },
    { ru: "папа на работе", es: "papá está en el trabajo" },
  ],
  брат: [
    { ru: "старший брат", es: "hermano mayor" },
    { ru: "младший брат", es: "hermano menor" },
  ],
  сестра: [
    { ru: "старшая сестра", es: "hermana mayor" },
    { ru: "младшая сестра", es: "hermana menor" },
  ],
  работа: [
    { ru: "идти на работу", es: "ir al trabajo" },
    { ru: "на работе", es: "en el trabajo" },
    { ru: "найти работу", es: "encontrar trabajo" },
  ],
  урок: [
    { ru: "на уроке", es: "en la clase" },
    { ru: "после урока", es: "después de la clase" },
    { ru: "урок русского языка", es: "clase de ruso" },
  ],
  класс: [
    { ru: "в классе", es: "en el aula" },
    { ru: "наш класс", es: "nuestra clase" },
  ],
  стол: [
    { ru: "на столе", es: "sobre la mesa" },
    { ru: "за столом", es: "a la mesa" },
    { ru: "письменный стол", es: "escritorio" },
  ],
  стул: [
    { ru: "сесть на стул", es: "sentarse en la silla" },
    { ru: "стоять у стула", es: "estar junto a la silla" },
  ],
  окно: [
    { ru: "открыть окно", es: "abrir la ventana" },
    { ru: "у окна", es: "junto a la ventana" },
  ],
  дверь: [
    { ru: "открыть дверь", es: "abrir la puerta" },
    { ru: "за дверью", es: "detrás de la puerta" },
  ],
  тетрадь: [
    { ru: "открыть тетрадь", es: "abrir el cuaderno" },
    { ru: "писать в тетради", es: "escribir en el cuaderno" },
  ],
  ручка: [
    { ru: "ручка и карандаш", es: "bolígrafo y lápiz" },
    { ru: "писать ручкой", es: "escribir con bolígrafo" },
  ],
  карандаш: [
    { ru: "рисовать карандашом", es: "dibujar con lápiz" },
    { ru: "красный карандаш", es: "lápiz rojo" },
  ],
  сумка: [
    { ru: "сумка с книгами", es: "bolso con libros" },
    { ru: "открыть сумку", es: "abrir el bolso" },
  ],
  молоко: [
    { ru: "пить молоко", es: "beber leche" },
    { ru: "стакан молока", es: "un vaso de leche" },
  ],
  чай: [
    { ru: "пить чай", es: "tomar té" },
    { ru: "чай с молоком", es: "té con leche" },
    { ru: "зелёный чай", es: "té verde" },
  ],
  кофе: [
    { ru: "пить кофе", es: "tomar café" },
    { ru: "чашка кофе", es: "una taza de café" },
  ],
  хлеб: [
    { ru: "свежий хлеб", es: "pan fresco" },
    { ru: "купить хлеб", es: "comprar pan" },
  ],
  сыр: [
    { ru: "кусок сыра", es: "un trozo de queso" },
    { ru: "сыр с хлебом", es: "queso con pan" },
  ],
  яблоко: [
    { ru: "красное яблоко", es: "manzana roja" },
    { ru: "съесть яблоко", es: "comerse una manzana" },
  ],
  время: [
    { ru: "свободное время", es: "tiempo libre" },
    { ru: "в это время", es: "en este momento" },
    { ru: "сколько времени?", es: "¿qué hora es?" },
  ],
  день: [
    { ru: "каждый день", es: "cada día" },
    { ru: "добрый день", es: "buenos días" },
    { ru: "весь день", es: "todo el día" },
  ],
  утро: [
    { ru: "доброе утро", es: "buenos días" },
    { ru: "утром", es: "por la mañana" },
    { ru: "с утра", es: "desde la mañana" },
  ],
  вечер: [
    { ru: "добрый вечер", es: "buenas tardes/noches" },
    { ru: "вечером", es: "por la tarde/noche" },
  ],
  ночь: [
    { ru: "доброй ночи", es: "buenas noches" },
    { ru: "ночью", es: "por la noche" },
  ],
  сегодня: [
    { ru: "сегодня утром", es: "esta mañana" },
    { ru: "сегодня вечером", es: "esta tarde" },
  ],
  завтра: [
    { ru: "до завтра", es: "hasta mañana" },
    { ru: "завтра утром", es: "mañana por la mañana" },
  ],
  вчера: [
    { ru: "вчера вечером", es: "ayer por la tarde" },
    { ru: "вчера утром", es: "ayer por la mañana" },
  ],
  сейчас: [
    { ru: "сейчас же", es: "ahora mismo" },
    { ru: "сейчас нет", es: "ahora no" },
  ],
  здесь: [
    { ru: "здесь и сейчас", es: "aquí y ahora" },
    { ru: "вот здесь", es: "aquí mismo" },
  ],
  там: [
    { ru: "там же", es: "allí mismo" },
    { ru: "вон там", es: "allí" },
  ],
  хорошо: [
    { ru: "очень хорошо", es: "muy bien" },
    { ru: "хорошо знать", es: "conocer bien" },
  ],
  плохо: [
    { ru: "плохо себя чувствовать", es: "sentirse mal" },
    { ru: "очень плохо", es: "muy mal" },
  ],
  много: [
    { ru: "много работы", es: "mucho trabajo" },
    { ru: "много книг", es: "muchos libros" },
  ],
  мало: [
    { ru: "мало времени", es: "poco tiempo" },
    { ru: "очень мало", es: "muy poco" },
  ],
  очень: [
    { ru: "очень хорошо", es: "muy bien" },
    { ru: "очень много", es: "muchísimo" },
  ],
  можно: [
    { ru: "можно войти?", es: "¿se puede entrar?" },
    { ru: "здесь можно курить", es: "aquí se puede fumar" },
  ],
  нельзя: [
    { ru: "нельзя курить", es: "no se puede fumar" },
    { ru: "нельзя опаздывать", es: "no se debe llegar tarde" },
  ],
  нужно: [
    { ru: "нужно работать", es: "hay que trabajar" },
    { ru: "мне нужно", es: "yo necesito" },
  ],
  надо: [
    { ru: "надо идти", es: "hay que ir" },
    { ru: "надо подумать", es: "hay que pensarlo" },
  ],
  спасибо: [
    { ru: "большое спасибо", es: "muchas gracias" },
    { ru: "спасибо за помощь", es: "gracias por la ayuda" },
  ],
  пожалуйста: [
    { ru: "пожалуйста, садитесь", es: "por favor, siéntese" },
    { ru: "да, пожалуйста", es: "sí, por favor" },
  ],
  здравствуйте: [
    { ru: "здравствуйте, как дела?", es: "hola, ¿cómo está?" },
  ],
  привет: [{ ru: "привет, как дела?", es: "hola, ¿qué tal?" }],
  пока: [
    { ru: "пока!", es: "¡hasta luego!" },
    { ru: "пока не", es: "hasta que no" },
  ],
  извините: [
    { ru: "извините за опоздание", es: "perdón por el retraso" },
    { ru: "извините, где метро?", es: "disculpe, ¿dónde está el metro?" },
  ],
  простите: [{ ru: "простите, пожалуйста", es: "disculpe, por favor" }],
  да: [
    { ru: "да, конечно", es: "sí, claro" },
    { ru: "да или нет?", es: "¿sí o no?" },
  ],
  нет: [
    { ru: "нет, спасибо", es: "no, gracias" },
    { ru: "у меня нет времени", es: "no tengo tiempo" },
  ],
  это: [
    { ru: "это книга", es: "esto es un libro" },
    { ru: "что это?", es: "¿qué es esto?" },
  ],
  вот: [
    { ru: "вот здесь", es: "aquí está" },
    { ru: "вот и всё", es: "eso es todo" },
  ],
};

/** Notas culturales breves y verificables. */
export const CULTURE: Record<string, string> = {
  москва: "Capital de Rusia; el metro y la Plaza Roja son referencias culturales básicas.",
  россия: "País de Europa oriental y Asia septentrional; el ruso es su lengua oficial.",
  дон: "Río del sur de Rusia; da nombre a la región del Don.",
  иван: "Nombre masculino muy común; su patronímico es Иванович / Ивановна.",
  анна: "Nombre femenino muy común en Rusia y en el mundo hispano.",
  антон: "Nombre masculino; patronímico Антонович / Антоновна.",
  алла: "Nombre femenino ruso.",
  инна: "Nombre femenino ruso.",
  алло: "Fórmula telefónica de origen francés; se usa al contestar.",
  спасибо: "Etimológicamente, «спаси Бог» («Dios te salve»).",
  "до свидания": "«До» (hasta) + «свидания» (vista): hasta la vista.",
  здравствуйте: "Relacionado con «здоровье» (salud): saludo de buena salud.",
  пожалуйста: "Fórmula de cortesía que cubre «por favor», «de nada» y «aquí tiene».",
};

/** Reglas mnemotécnicas breves. */
export const MNEMONICS: Record<string, string> = {
  спасибо: "«Спаси Бог»: pide salud para quien te ayuda.",
  пожалуйста: "Piensa en «por favor» y «de nada»: la misma fórmula cubre ambas.",
  здравствуйте: "Contiene «здрав» (salud): saludo de salud.",
  "до свидания": "«До» (hasta) + «свидания» (vista): hasta la vista.",
  хорошо: "«Хорош» (bueno) + -о: bien.",
  ничего: "«Ни» (ni) + «чего» (nada): nada.",
  учиться: "«Учить» (aprender) + -ся (a uno mismo): estudiar.",
  нравиться: "«Нрав» (carácter) + -ся: algo te cae bien.",
};

/** Contextos comunicativos por capítulo del piloto. */
export const CHAPTER_CONTEXTS: Record<number, string[]> = {
  1: ["Alfabeto y sonidos", "Saludos y presentaciones", "Teléfono"],
  2: ["Familia", "Posesivos", "Presentación de terceros"],
  3: ["Lugares y ciudad", "Clima", "Negación e imperativo"],
};

/** Contextos para los verbos de frecuencia. */
export const VERB_CONTEXTS = ["Discurso cotidiano", "Narración", "Planes e instrucciones"];

/** Registro específico de algunas palabras. */
export const REGISTER_OVERRIDE: Record<string, FlashRegistro> = {
  здравствуйте: "formal",
  привет: "coloquial",
  пока: "coloquial",
  ка: "coloquial",
  ну: "coloquial",
};

/** Subtipo de expresión cuando no hay ficha específica. */
export function inferExpressionSubtype(word: string, gloss: string): FlashSubtipo {
  const text = gloss.toLowerCase();
  if (/saludo|hola|buenos días|buenas tardes|buenas noches/.test(text)) return "saludo";
  if (/gracias|por favor|disculpa|perdón|cortesía/.test(text)) return "cortesia";
  if (/refrán|proverbio/.test(text)) return "refran";
  if (/expresión|locución|frase/.test(text)) return "locucion";
  return "frase_util";
}
