import type { DraftExample, DraftPos, DraftSource, DraftUsage, DraftVocabEntry } from "./types";
import { vocabId } from "./utils";

const L: DraftSource = "doroga1-cap003";
const E: DraftSource = "elaborado";

type ExampleTuple = readonly [string, string, DraftSource, string?];
type SenseTuple = readonly [string, readonly ExampleTuple[]];

function v(
  ru: string,
  lemma: string,
  pos: DraftPos,
  senses: readonly SenseTuple[],
  usage?: DraftUsage
): DraftVocabEntry {
  return {
    id: vocabId("A1", 3, ru),
    ru,
    lemma,
    pos,
    level: "A1",
    book: "Дорога в Россию 1",
    chapter: 3,
    senses: senses.map(([es, examples]) => ({
      es,
      examples: examples.map(([exampleRu, exampleEs, source, note]) => {
        const example: DraftExample = { ru: exampleRu, es: exampleEs, source };
        if (note !== undefined) {
          example.note = note;
        }
        return example;
      }),
    })),
    relatedTo: [{ module: "doroga1", id: "cap003" }],
    ...(usage ? { usage } : {}),
  };
}

export const LECTURA_DRAFT_A1_D1C003: readonly DraftVocabEntry[] = [
  v("аналогичные", "аналогичный", "adjetivo", [
    ["análogos, semejantes", [["Составьте аналогичные тексты.", "Compongan textos análogos.", L], ["Эти упражнения аналогичные.", "Estos ejercicios son semejantes.", E, "Plural que concuerda con тексты/упражнения."]]],
  ]),
  v("ас", "ас", "sílaba", [
    ["ac, sílaba del ejercicio de contraste [с]/[ш]", [["ас - аш", "ac - ash.", L], ["ас, ас, ас.", "ac, ac, ac.", E, "Repetición fonética; no es una palabra independiente."]]],
  ]),
  v("аш", "аш", "sílaba", [
    ["ash, sílaba con la fricativa sorda [ш]", [["ас - аш", "ac - ash.", L], ["аш - ас.", "ash - ac.", E, "Orden invertido del mismo par del ejercicio."]]],
  ]),
  v("ба", "ба", "sílaba", [
    ["ba, sílaba del ejercicio [п]/[б]", [["па - ба", "pa - ba.", L], ["ба - па.", "ba - pa.", E, "Contraste entre la sorda п y la sonora б."]]],
  ]),
  v("бабушка", "бабушка", "sustantivo", [
    ["abuela (miembro de la familia)", [["Это мой брат. Это моя бабушка.", "Este es mi hermano. Esta es mi abuela.", L], ["окно, лампа, папа, мама, бабушка, сын,", "ventana, lámpara, papá, mamá, abuela, hijo.", L]]],
    ["abuela (tratamiento directo)", [["— Это ты, бабушка?", "¿Eres tú, abuela?", L], ["Бабушка, можно?", "Abuela, ¿se puede?", E, "Empleado como vocativo en una conversación familiar."]]],
  ]),
  v("блу", "блу", "sílaba", [
    ["blu, sílaba del ejercicio [пл]/[бл]", [["плу - блу", "plu - blu.", L], ["блу - плу.", "blu - plu.", E, "Contraste de la sonora б con la sorda п."]]],
  ]),
  v("бры", "бры", "sílaba", [
    ["bry, sílaba del ejercicio [пры]/[бры]", [["пры - бры", "pry - bry.", L], ["бры - пры.", "bry - pry.", E, "Mismo par con la vocal ы del drill."]]],
  ]),
  v("ваш", "ваш", "pronombre", [
    ["su, de ustedes (masculino)", [["Это ваш город.", "Esta es su ciudad (de ustedes).", L], ["— Это ваш брат?", "¿Este es su hermano?", L]]],
  ]),
  v("Ваш", "ваш", "pronombre", [
    ["su / de usted (tratamiento cortés) en posición inicial", [["— Кто это? Ваш друг?", "¿Quién es? ¿Su amigo?", L], ["— Ваш брат дома?", "¿Su hermano está en casa?", L]]],
  ]),
  v("ваша", "ваш", "pronombre", [
    ["su, de ustedes (femenino)", [["Тут ваша школа.", "Aquí está su escuela.", L], ["— Это ваша мама?", "¿Esta es su madre?", L]]],
  ]),
  v("ваше", "ваш", "pronombre", [
    ["su, de ustedes (neutro)", [["ваше окно", "su ventana", L], ["Это ваше окно.", "Esta es su ventana.", E, "El neutro concuerda con окно; la forma aparece en el cuadro de posesivos."]]],
  ]),
  v("ваши", "ваш", "pronombre", [
    ["sus, de ustedes (plural)", [["Скажите, что это ваши вещи.", "Digan que estas son sus cosas.", L], ["Это ваши карандаши?", "¿Estos son sus lápices?", E, "Plural del posesivo ваш que concuerda con вещи/карандаши."]]],
  ]),
  v("влу", "влу", "sílaba", [
    ["vlu, sílaba del ejercicio [фл]/[вл]", [["флу - влу", "flu - vlu.", L], ["влу - флу.", "vlu - flu.", E, "Contraste entre la sonora в y la sorda ф."]]],
  ]),
  v("возьмёте", "взять", "verbo", [
    ["tomarán, cogerán (futuro, 2ª persona del plural)", [["Какие вещи вы возьмёте себе, а какие отдадите другу?", "¿Qué cosas tomarán para sí y cuáles les darán al amigo?", L], ["Возьмёте шарф или шапку?", "¿Tomarán la bufanda o el gorro?", E, "Futuro perfectivo; también sirve como tratamiento formal a una persona."]]],
  ]),
  v("вом", "вом", "sílaba", [
    ["vom, sílaba del ejercicio [фом]/[вом]", [["фом - вом", "fom - vom.", L], ["вом, вом.", "vom, vom.", E, "Repetición del par para practicar la sonoridad de в."]]],
  ]),
  v("все", "все", "pronombre", [
    ["todos, todas", [["Используйте все слова, которые вы уже знаете.", "Usen todas las palabras que ya conocen.", L], ["Все дома?", "¿Están todos en casa?", E, "Concordancia con un grupo de personas, frente a все слова del texto."]]],
  ]),
  v("гброд", "город", "sustantivo", [
    ["ciudad (lectura defectuosa de город en el PDF)", [["наш^гброд", "наш город (nuestra ciudad)", L, "El PDF muestra 'наш^гброд': ^ separa las palabras y la о se leyó como б."], ["Это наш город Москва.", "Esta es nuestra ciudad, Moscú.", E, "Forma corregida de гброд; la lección usa город."]]],
  ]),
  v("гжи", "гжи", "sílaba", [
    ["gzhi, sílaba del contraste [кши]/[гжи]", [["кши - гжи", "kshi - gzhi.", L], ["гжи - кши.", "gzhi - kshi.", E, "Sílaba artificial del ejercicio con la fricativa sonora [ж]."]]],
  ]),
  v("дела", "дело", "sustantivo", [
    ["cómo van las cosas (saludo)", [["Как дела?", "¿Qué tal? ¿Cómo van las cosas?", L], ["Здравствуй, Иван! Как дела?", "¡Hola, Iván! ¿Qué tal?", L]]],
    ["asuntos, quehaceres", [["Мои дела дома.", "Mis asuntos están en casa.", E, "Fuera del saludo, дело significa 'asunto'; aquí en plural."]]],
  ]),
  v("До", "до", "preposición", [
    ["hasta (límite temporal)", [["До^свидания!", "¡Hasta la vista! ¡Adiós!", L, "El PDF separa las palabras con ^: До^свидания."], ["До завтра.", "Hasta mañana.", E, "Con un sustantivo temporal indica el momento límite."], ["Пока!", "¡Hasta luego!", E, "Despedida breve y coloquial equivalente до свидания; no aparece literal en el capítulo."]]],
  ]),
  v("Домаш", "домашний", "adjetivo", [
    ["de casa (fragmento de домашнее)", [["Домаш нее задание", "tarea para casa", L, "El PDF parte 'Домашнее' en dos: 'Домаш нее'."], ["Это домашнее задание.", "Esta es la tarea para casa.", E, "Forma correcta: домашнее задание; el inventario conserva el fragmento Домаш."]]],
  ]),
  v("другим", "другой", "pronombre", [
    ["a otros, a los demás (dativo)", [["покажите их другим и скажите, что вы нарисовали", "muéstrenselos a otros y digan qué dibujaron", L], ["Дайте карандаш другим.", "Den el lápiz a los demás.", E, "Dativo plural de другой: la acción se dirige a otras personas."]]],
  ]),
  v("его", "он", "pronombre", [
    ["su, de él (posesivo invariable)", [["Вот его комната.", "Aquí está su habitación (de él).", L], ["— Это его дом?", "¿Esta es su casa (de él)?", L]]],
    ["de él (genitivo)", [["Это фото его.", "Esta foto es de él.", E, "La misma forma funciona como genitivo de он; el posesivo no cambia de género."]]],
  ]),
  v("еш", "еш", "sílaba", [
    ["esh, sílaba del ejercicio", [["еш", "esh", L], ["еш, еш, еш.", "esh, esh, esh.", E, "Repetición de la sílaba con la ш sorda del drill."]]],
  ]),
  v("её", "она", "pronombre", [
    ["su, de ella (posesivo invariable)", [["Вот её комната. Тут её стол.", "Aquí está su habitación (de ella). Aquí está su mesa.", L], ["— Это её мама?", "¿Esta es su madre (de ella)?", L]]],
    ["de ella (genitivo)", [["Это письмо от неё.", "Esta carta es de ella.", E, "La forma её del texto es posesivo; como pronombre independiente es неё."]]],
  ]),
  v("Жарко", "жарко", "adverbio", [
    ["hace calor (predicativo impersonal)", [["Жарко! Хорошо!", "¡Hace calor! ¡Bien!", L], ["Жарко, как вчера.", "Hace calor, como ayer.", E, "Con mayúscula porque inicia la frase; no concuerda con un sustantivo."]]],
  ]),
  v("жарко", "жарко", "adverbio", [
    ["hace calor", [["Когда жарко, хорошо.", "Cuando hace calor, está bien.", L], ["Здесь жарко?", "¿Aquí hace calor?", E, "Construcción impersonal: el tiempo se expresa sin sujeto nominal."]]],
  ]),
  v("же", "же", "partícula", [
    ["mismo, precisamente (identidad)", [["в одном и том же месте", "en el mismo lugar", L], ["Тот же стол тут.", "Esa misma mesa está aquí.", E, "La partícula refuerza el pronombre том: 'el mismo'."]]],
    ["sílaba [жэ] en el ejercicio fonético", [["ше - же", "she - zhe", L], ["же, же, же.", "zhe, zhe, zhe.", E, "Aquí funciona como sílaba de pronunciación, no como partícula."]]],
  ]),
  v("жир", "жир", "sílaba", [
    ["zhir, sílaba del par [шир]/[жир]", [["шир - жир", "shir - zhir.", L], ["жир - шир.", "zhir - shir.", E, "Contraste entre la ш sorda y la ж sonora con la vocal и."]]],
  ]),
  v("журнал", "журнал", "sustantivo", [
    ["revista", [["Вот журнал. Это мой журнал.", "Aquí está la revista. Esta es mi revista.", L], ["наш^журнал", "nuestra revista", L, "El signo ^ del PDF separa las dos palabras del ejercicio."]]],
  ]),
  v("задания", "задание", "sustantivo", [
    ["del ejercicio / de la tarea", [["Используйте слова из задания (а).", "Usen las palabras del ejercicio (a).", L], ["Задания (а) и (б) разные.", "Los ejercicios (a) y (b) son distintos.", E, "En la consigna es genitivo singular; aquí nominativo plural."]]],
  ]),
  v("Заполните", "заполнить", "verbo", [
    ["rellenen", [["Заполните корзины.", "Rellenen las cestas.", L], ["Заполните таблицу.", "Rellenen la tabla.", E, "Imperativo de cortesía (2ª persona del plural) del perfectivo заполнить."]]],
  ]),
  v("Здравствуй", "здравствуй", "fórmula", [
    ["¡hola! (saludo inicial)", [["Здравствуй! [здраствуй]", "¡Hola! [pronunciación]", L], ["— Это Иван. Здравствуй, Антон!", "— Soy Iván. ¡Hola, Antón!", L], ["— Алло! Это Антон?", "—¡Aló! ¿Eres Antón?", L, "Алло es la fórmula de apertura en los diálogos telefónicos del capítulo."], ["— Алло! Йра дома?", "—¡Aló! ¿Está Ira en casa?", L, "El PDF escribe 'Йра' por OCR; en la pregunta telefónica se usa алло y дома."]]],
    ["¡hola! (respuesta al saludo)", [["— Здравствуй, Иван! Как дела?", "—¡Hola, Iván! ¿Qué tal?", L], ["Здравствуй, Ира!", "¡Hola, Ira!", E, "Forma informal; con tratamiento formal sería Здравствуйте."]]],
  ]),
  v("знаете", "знать", "verbo", [
    ["saben, conocen", [["Используйте все слова, которые вы уже знаете.", "Usen todas las palabras que ya conocen.", L], ["Вы знаете, когда урок?", "¿Saben cuándo es la clase?", E, "2ª persona del plural; también tratamiento formal de una sola persona."]]],
  ]),
  v("зонт", "зонт", "sustantivo", [
    ["paraguas", [["сумка, шапка, шарф, карандаш, журнал, зонт, стол, стул?", "bolso, gorro, bufanda, lápiz, revista, paraguas, mesa, silla?", L], ["Это ваш зонт?", "¿Este es su paraguas?", E, "Sustantivo masculino que concuerda con el posesivo ваш."]]],
  ]),
  v("ЗУ", "ЗУ", "sílaba", [
    ["zu, sílaba con [з] del ejercicio", [["ЗУ", "zu", L], ["ЗУ - жу.", "zu - zhu.", E, "En mayúsculas por ser una tabla fonética; se opone a жу con [ж]."]]],
  ]),
  v("Ивана", "Иван", "sustantivo", [
    ["de Iván (genitivo)", [["Как вы ответите на вопрос Ивана?", "¿Cómo responderán a la pregunta de Iván?", L], ["Это брат Ивана.", "Este es el hermano de Iván.", E, "El genitivo del nombre Иван indica posesión o procedencia."]]],
  ]),
  v("Ивановна", "Ивановна", "sustantivo", [
    ["Ivanovna (patronímico femenino)", [["— Вы Анна Ивановна?", "¿Es usted Anna Ivanovna?", L], ["Анна Ивановна дома.", "Anna Ivanovna está en casa.", E, "El patronímico ruso femenino va después del nombre de pila."]]],
  ]),
  v("игра", "игра", "sustantivo", [
    ["juego", [["автобус, зонт, друг, завтрак, игра, молоко.", "autobús, paraguas, amigo, desayuno, juego, leche.", L], ["Это твоя игра?", "¿Este es tu juego?", E, "Sustantivo femenino; también puede significar 'partida'."]]],
  ]),
  v("из", "из", "preposición", [
    ["de, desde (origen)", [["Используйте слова из задания (а).", "Usen las palabras del ejercicio (a).", L], ["Я из Москвы.", "Soy de Moscú.", E, "La preposición из exige genitivo: из задания, из Москвы."]]],
  ]),
  v("ИЙ", "ИЙ", "sílaba", [
    ["iy, secuencia con й del ejercicio", [["ы й и - ИЙ", "y - iy (secuencia del ejercicio)", L, "El PDF muestra 'ИЙ' por la unión de 'ый' en la práctica del sonido [j]."], ["ИЙ - ий.", "iy - iy.", E, "Secuencia vocálica con й, como ой, уй y эй en la misma página."]]],
  ]),
  v("Ира", "Ира", "sustantivo", [
    ["Ira (nombre femenino)", [["— Да, Антон. Ира, когда урок?", "— Sí, Antón. Ira, ¿cuándo es la clase?", L], ["Кто это? Это Ира.", "¿Quién es? Es Ira.", E, "En la llamada telefónica se pregunta por ella y se usa кто para la identidad."]]],
  ]),
  v("их", "они", "pronombre", [
    ["su, de ellos", [["Это их дом. Там их машина.", "Esta es su casa (de ellos). Allí está su coche.", L]]],
    ["los, de ellos (objeto)", [["покажите их другим", "muéstrenselos a otros", L], ["Это фото их.", "Esta foto es de ellos.", E, "Forma invariable: posesivo y genitivo/acusativo de они."]]],
  ]),
  v("какие", "какой", "pronombre", [
    ["qué, cuáles (interrogativo)", [["Посмотрите на рисунок и скажите, какие объекты находятся в одном и том же месте.", "Miren el dibujo y digan qué objetos están en el mismo lugar.", L], ["Какие вещи вы возьмёте себе?", "¿Qué cosas tomarán para sí?", L]]],
  ]),
  v("карандаш", "карандаш", "sustantivo", [
    ["lápiz", [["— Это ваш карандаш?", "¿Este es su lápiz?", L], ["карандаш, суп, страна, сок, кот, группа,", "lápiz, sopa, país, zumo, gato, grupo.", L]]],
  ]),
  v("карте", "карта", "sustantivo", [
    ["en el mapa (dativo/locativo)", [["Прочитайте текст и покажите свою страну, город на карте.", "Lean el texto y muestren su país, la ciudad en el mapa.", L], ["Москва на карте.", "Moscú está en el mapa.", E, "Tras на, el locativo de карта es карте."]]],
  ]),
  v("карту", "карта", "sustantivo", [
    ["el mapa (acusativo)", [["Посмотрите на карту и задайте вопросы по образцу.", "Miren el mapa y hagan preguntas siguiendo el modelo.", L], ["Покажите карту.", "Muestren el mapa.", E, "Con на + acusativo se expresa dirección: на карту; con на + locativo, на карте."]]],
  ]),
  v("класс", "класс", "sustantivo", [
    ["clase, aula", [["наш^класс", "nuestra clase", L, "El PDF usa ^ para unir las palabras en el ejercicio de pronunciación."], ["Наш класс тут.", "Nuestra clase está aquí.", E, "Sustantivo masculino; en contexto escolar también significa 'aula'."]]],
  ]),
  v("комнат", "комната", "sustantivo", [
    ["habitación (fragmento del PDF)", [["[майа] комнат а", "[maia] komnat a (fragmento de комната)", L, "El PDF separa 'комнат а'; el inventario registra solo комнат."], ["Моя комната там.", "Mi habitación está allí.", E, "La palabra completa es комната; комнат es también la base del genitivo plural."]]],
  ]),
  v("корзины", "корзина", "sustantivo", [
    ["cestas", [["Заполните корзины.", "Rellenen las cestas.", L], ["Вот корзины.", "Aquí están las cestas.", E, "Plural de корзина; en la consigna funciona como acusativo."]]],
  ]),
  v("которые", "который", "pronombre", [
    ["que, los cuales (relativo)", [["Используйте все слова, которые вы уже знаете.", "Usen todas las palabras que ya conocen.", L], ["Книги, которые тут, новые.", "Los libros que están aquí son nuevos.", E, "Pronombre relativo que concuerda en número con el antecedente."]]],
  ]),
  v("кши", "кши", "sílaba", [
    ["kshi, sílaba del par [кши]/[гжи]", [["кши - гжи", "kshi - gzhi.", L], ["кши, кши.", "kshi, kshi.", E, "Sílaba artificial para practicar la combinación кш."]]],
  ]),
  v("ложка", "ложка", "sustantivo", [
    ["cuchara", [["ложка [лошка]", "cuchara [pronunciación loška]", L], ["Вот ложка.", "Aquí está la cuchara.", E, "Femenino; la з delante de ш se pronuncia como ш sorda."]]],
  ]),
  v("машина", "машина", "sustantivo", [
    ["coche, automóvil", [["Это их дом. Там их машина.", "Esta es su casa (de ellos). Allí está su coche.", L], ["ваш город ваша машина ваше окно", "su ciudad, su coche, su ventana", L]]],
  ]),
  v("месте", "место", "sustantivo", [
    ["lugar (locativo)", [["в одном и том же месте", "en el mismo lugar", L], ["В этом месте хорошо.", "En este lugar está bien.", E, "месте es la forma locativa de место tras la preposición в."]]],
  ]),
  v("можно", "можно", "adverbio", [
    ["se puede, está permitido", [["можно рассказ холодно погода карандаш", "se puede / relato, frío, tiempo, lápiz (lista de palabras)", L], ["Здесь можно?", "¿Aquí se puede?", E, "Predicativo de permiso; en preguntas adopta entonación ascendente."]]],
  ]),
  v("Можно", "можно", "adverbio", [
    ["¿se puede? (permiso para entrar)", [["— Можно?", "—¿Se puede? ¿Puedo pasar?", L], ["Это я. Можно? Это Антон?", "Soy yo. ¿Se puede? ¿Es Antón?", L]]],
    ["¿es posible? (petición cortés)", [["Можно, я дома?", "¿Puedo quedarme en casa?", E, "En el diálogo telefónico también introduce una petición con entonación interrogativa."]]],
  ]),
  v("МОЙ", "мой", "pronombre", [
    ["mío (forma en mayúsculas del cuadro)", [["МОЙ", "mío (forma del cuadro de posesivos)", L, "El PDF escribe la forma en mayúsculas dentro de la tabla."], ["МОЙ - мой.", "МОЙ - mi/mío.", E, "Misma palabra en minúsculas en el texto corriente."]]],
  ]),
  v("мой", "мой", "pronombre", [
    ["mi (delante del sustantivo)", [["Вот мой дом.", "Aquí está mi casa.", L], ["Это мой брат. Это моя бабушка.", "Este es mi hermano. Esta es mi abuela.", L]]],
    ["mío (predicativo)", [["Этот шарф мой.", "Esta bufanda es mía.", E, "Sin sustantivo detrás, el posesivo funciona como predicativo."]]],
    ["mío (plural)", [["Мои книги тут.", "Mis libros están aquí.", E, "Cuarta forma del posesivo: мои, plural; concuerda con книги."]]],
  ], {
    forms: ["мой (m)", "моя (f)", "моё (n)", "мои (pl)"],
    with: ["sustantivo (concuerda)", "быть (presente omitido)"],
    es: "Posesivo de «я». Solo tiene cuatro formas: мой дом, моя комната, моё окно, мои книги; concuerdan en género y número con el sustantivo. Sin sustantivo detrás pasa a predicativo y sigue concordando con el sujeto: «Эта шапка моя». En ruso no se dice *моя дом.",
    en: "The possessive of «я». It has only four forms — мой дом, моя комната, моё окно, мои книги — which agree with the noun in gender and number. With no noun after it, it becomes predicative and still agrees with the subject: «Эта шапка моя». Russian does not say *моя дом.",
  }),
  v("моя", "мой", "pronombre", [
    ["mi, mía (femenino)", [["Там моя комната.", "Allí está mi habitación.", L], ["Это моя бабушка.", "Esta es mi abuela.", L]]],
    ["mía (predicativo)", [["Эта шапка моя.", "Este gorro es mío.", E, "La forma larga моя concuerda con шапка."]]],
  ]),
  v("моё", "мой", "pronombre", [
    ["mi, mío (neutro)", [["Тут моё окно.", "Aquí está mi ventana.", L], ["Это моё яблоко,", "Esta es mi manzana,", L]]],
    ["mío (predicativo neutro)", [["Это моё.", "Esto es mío.", E, "El neutro se usa cuando el posesivo no va seguido de un sustantivo."]]],
  ]),
  v("мэй", "мэй", "sílaba", [
    ["mey, transcripción del ejercicio", [["мэй шпак", "mey shpak (transcripción del ejercicio)", L], ["мэй - мой.", "mey - moy.", E, "El PDF transcribe мой como мэй para practicar el sonido [j]."]]],
  ]),
  v("нарисовали", "нарисовать", "verbo", [
    ["dibujaron", [["покажите их другим и скажите, что вы нарисовали", "muéstrenselos a otros y digan qué dibujaron", L], ["Мы нарисовали школу.", "Dibujamos la escuela.", E, "Pasado perfectivo, 3ª persona del plural."]]],
  ]),
  v("нас", "мы", "pronombre", [
    ["nos, de nosotros", [["нас - наш", "nos - nuestro (contraste fonético)", L], ["Нас тут.", "Estamos aquí (nosotros).", E, "Forma de acusativo/genitivo de мы; el ejercicio la contrasta con наш."]]],
  ]),
  v("находятся", "находиться", "verbo", [
    ["se encuentran, están situados", [["какие объекты находятся в одном и том же месте", "qué objetos se encuentran en el mismo lugar", L], ["Школа находится тут.", "La escuela está aquí.", E, "Verbo reflexivo con sujetos inanimados; registro más formal que быть."]]],
  ]),
  v("наш", "наш", "pronombre", [
    ["nuestro (masculino)", [["Вот наш дом.", "Aquí está nuestra casa.", L], ["наш^журнал", "nuestra revista", L, "El signo ^ del PDF separa las dos palabras del ejercicio."]]],
  ]),
  v("Наш", "наш", "pronombre", [
    ["nuestro en posición inicial", [["— Наш урок утром.", "Nuestra clase es por la mañana.", L], ["— Завтра. Наш урок завтра утром.", "Mañana. Nuestra clase es mañana por la mañana.", L, "En el diálogo telefónico se confirma el horario de la clase."]]],
  ]),
  v("наша", "наш", "pronombre", [
    ["nuestra (femenino)", [["Тут наша комната.", "Aquí está nuestra habitación.", L], ["Это наша группа, а это ваша группа.", "Este es nuestro grupo, y este es su grupo.", L]]],
  ]),
  v("наше", "наш", "pronombre", [
    ["nuestro (neutro)", [["Там наше окно.", "Allí está nuestra ventana.", L], ["Вот наш дом. Тут наша комната. Там наше окно.", "Aquí está nuestra casa. Aquí nuestra habitación. Allí nuestra ventana.", L]]],
  ]),
  v("нее", "она", "pronombre", [
    ["de ella (genitivo)", [["Домаш нее задание", "tarea para casa", L, "El PDF separa 'Домашнее' como 'Домаш нее'; el inventario conserva нее."], ["Это письмо от нее.", "Esta carta es de ella.", E, "Como pronombre independiente, нее es el genitivo de она."]]],
  ]),
  v("новые", "новый", "adjetivo", [
    ["nuevos", [["Читайте новые слова.", "Lean las palabras nuevas.", L], ["Новые слова тут.", "Las palabras nuevas están aquí.", E, "Plural de новый que concuerda con слова."]]],
  ]),
  v("нож", "нож", "sustantivo", [
    ["cuchillo", [["нож [нош]", "cuchillo [pronunciación noš]", L, "La anotación del PDF indica la pronunciación [нош] con ш sorda."], ["Яблоко, журнал, нож, карта, брат, школа,", "manzana, revista, cuchillo, mapa, hermano, escuela.", L]]],
  ]),
  v("объекты", "объект", "sustantivo", [
    ["objetos", [["какие объекты находятся в одном и том же месте", "qué objetos están en el mismo lugar", L], ["Эти объекты одинаковые.", "Estos objetos son iguales.", E, "Plural de объект; en la consigna se refiere a los objetos dibujados."]]],
  ]),
  v("одинаковые", "одинаковый", "adjetivo", [
    ["iguales, idénticos", [["Найдите на рисунке одинаковые предметы.", "Encuentren en el dibujo los objetos iguales.", L], ["Эти машины одинаковые.", "Estos coches son iguales.", E, "Plural que concuerda con предметы/машины."]]],
  ]),
  v("одном", "один", "adjetivo", [
    ["un, mismo (locativo)", [["в одном и том же месте", "en un mismo lugar", L], ["В одном месте.", "En un solo lugar.", E, "Forma preposicional de один con la preposición в."]]],
  ]),
  v("онй", "они", "pronombre", [
    ["ellos (lectura defectuosa del PDF)", [["я + онй", "yo + ellos", L, "El PDF transcribe 'они' como 'онй'."], ["Онй дома.", "Ellos están en casa.", E, "Forma corregida: они; el inventario conserva la lectura онй."]]],
  ]),
  v("Онй", "они", "pronombre", [
    ["ellos, con mayúscula inicial", [["Онй дома.", "Ellos están en casa.", L, "En el original: 'Они дома.'; el PDF muestra 'Онй'."], ["Онй тут?", "¿Ellos están aquí?", E, "Misma forma con mayúscula; se corrige a Они."]]],
  ]),
  v("ос", "ос", "sílaba", [
    ["os, sílaba del contraste [с]/[ш]", [["ос - ОШ", "os - osh", L], ["ос, ос, ос.", "os, os, os.", E, "Sílaba con la с sorda frente a la ш del par."]]],
  ]),
  v("ответите", "ответить", "verbo", [
    ["responderán", [["Как вы ответите на вопрос Ивана?", "¿Cómo responderán a la pregunta de Iván?", L], ["Ответите на вопрос?", "¿Responderán a la pregunta?", E, "Futuro perfectivo: ответить на вопрос exige la preposición на."]]],
  ]),
  v("отдадите", "отдать", "verbo", [
    ["darán, entregarán", [["а какие отдадите другу?", "¿y cuáles les darán al amigo?", L], ["Отдадите карандаш другу.", "Den el lápiz al amigo.", E, "Futuro perfectivo de отдать; el destinatario va en dativo."]]],
  ]),
  v("ОШ", "ОШ", "sílaba", [
    ["osh, variante en mayúsculas", [["ос - ОШ", "os - osh", L], ["ОШ - ош.", "osh - osh.", E, "Mayúsculas en la tabla del ejercicio [с]-[ш]."]]],
  ]),
  v("плу", "плу", "sílaba", [
    ["plu, sílaba del ejercicio [пл]/[бл]", [["плу - блу", "plu - blu.", L], ["плу, плу.", "plu, plu.", E, "Repetición del par para practicar la oclusiva sorda п."]]],
  ]),
  v("повтоияйте", "повторяйте", "verbo", [
    ["repitan (imperativo)", [["Слушайте, повтоияйте. читайте, пишите.", "Escuchen, repitan, lean, escriban.", L, "El PDF tiene 'повтоияйте' por duplicación en el OCR; la forma correcta es повторяйте."], ["Повторяйте слова.", "Repitan las palabras.", E, "Imperativo imperfectivo: repetir una y otra vez."]]],
  ]),
  v("подруг", "подруга", "sustantivo", [
    ["amiga (fragmento del PDF)", [["подруг а моё фото окно", "podrug a moe foto okno (fragmento de подруга)", L, "El PDF separa 'подруг а'; el inventario registra solo подруг."], ["Это моя подруга.", "Esta es mi amiga.", E, "También es la base del genitivo plural: подруг."]]],
  ]),
  v("пожалуйста", "пожалуйста", "fórmula", [
    ["adelante, pase (respuesta a un permiso)", [["— Можно? — Пожалуйста.", "—¿Se puede? —Adelante.", L], ["— Кто там? — Это я. Можно? — Пожалуйста.", "—¿Quién está ahí? —Soy yo. ¿Se puede? —Adelante.", E, "Reconstruye el diálogo de la línea 252 con la forma correcta de la respuesta."]]],
    ["de nada (respuesta a las gracias)", [["— Пожалуйста. — Да, это он.", "—De nada. —Sí, es él.", L], ["Спасибо. — Пожалуйста.", "Gracias. — De nada.", E, "Según el tono, responde a las gracias en lugar de acompañar una petición."]]],
    ["por favor (petición cortés)", [["пожалуйста [пажалуста]", "por favor [pronunciación pažalusta]", L], ["Пожалуйста, скажите, когда урок.", "Por favor, diga cuándo es la clase.", E, "Delante de un imperativo suaviza la petición; también abre una intervención en la llamada telefónica."], ["Пожалуйста, ответите на вопрос.", "Por favor, respondan a la pregunta.", E, "La palabra invariable acompaña una petición cortés."], ["Пожалуйста, садитесь.", "Por favor, siéntese.", E, "Con un imperativo de cortesía la petición suena natural incluso sin «вы»."]]],
  ]),
  v("Поиграем", "поиграть", "verbo", [
    ["juguemos, vamos a jugar", [["в) Поиграем! Образец: шапка", "c) ¡Juguemos! Modelo: gorro", L], ["Поиграем в школу?", "¿Jugamos a la escuela?", E, "Futuro perfectivo con valor de invitación: 'juguemos'."]]],
  ]),
  v("показывайте", "показывать", "verbo", [
    ["señalen, muestren (imperativo imperfectivo)", [["Читайте тексты и показывайте предметы на рисунках.", "Lean los textos y señalen los objetos en los dibujos.", L], ["показывайте на рисунке то, о чём читаете", "señalen en el dibujo aquello de lo que leen", L]]],
  ]),
  v("предметы", "предмет", "sustantivo", [
    ["objetos (en el dibujo)", [["Читайте тексты и показывайте предметы на рисунках.", "Lean los textos y señalen los objetos en los dibujos.", L], ["Найдите на рисунке одинаковые предметы.", "Encuentren en el dibujo los objetos iguales.", L]]],
    ["materias escolares", [["Школьные предметы тут.", "Las materias escolares están aquí.", E, "En otro contexto, предмет может significar 'asignatura'."]]],
  ]),
  v("пры", "пры", "sílaba", [
    ["pry, sílaba del par [пры]/[бры]", [["пры - бры", "pry - bry.", L], ["пры - пру.", "pry - pru.", E, "Variación vocálica dentro del mismo ejercicio."]]],
  ]),
  v("рас", "рас", "sílaba", [
    ["ras, sílaba del contraste [с]/[ш]", [["рас - раш", "ras - rash.", L], ["рас, рас.", "ras, ras.", E, "Sílaba con la с sorda que se opone a раш."]]],
  ]),
  v("расскажите", "рассказать", "verbo", [
    ["cuenten, relaten", [["Сделайте свои рисунки и расскажите о них.", "Hagan sus dibujos y cuenten sobre ellos.", L], ["Расскажите о доме.", "Cuenten sobre la casa.", E, "Imperativo perfectivo de рассказать; exige о + preposicional."]]],
  ]),
  v("раш", "раш", "sílaba", [
    ["rash, sílaba con [ш]", [["рас - раш", "ras - rash.", L], ["раш, раш.", "rash, rash.", E, "Repetición de la sílaba con la fricativa sorda ш."]]],
  ]),
  v("рос", "рос", "sílaba", [
    ["ros, sílaba del par [рос]/[рош]", [["рос - рош", "ros - rosh.", L], ["рос, рос.", "ros, ros.", E, "Sílaba con с sorda; el par cambia solo la fricativa."]]],
  ]),
  v("рош", "рош", "sílaba", [
    ["rosh, sílaba con [ш]", [["рос - рош", "ros - rosh.", L], ["рош - рос.", "rosh - ros.", E, "Orden invertido del par del ejercicio."]]],
  ]),
  v("РУС", "РУС", "sílaba", [
    ["rus, variante en mayúsculas", [["РУС - РУШ", "rus - rush", L], ["РУС, РУС.", "rus, rus.", E, "Mayúsculas en el ejercicio de contraste [с]/[ш]."]]],
  ]),
  v("РУШ", "РУШ", "sílaba", [
    ["rush, sílaba con [ш]", [["РУС - РУШ", "rus - rush", L], ["РУШ - РУС.", "rush - rus.", E, "La misma secuencia con la ш sorda del drill."]]],
  ]),
  v("са", "са", "sílaba", [
    ["sa, sílaba del ejercicio [с]", [["са -", "sa -", L], ["са - за.", "sa - za.", E, "El ejercicio siguiente enfrenta [с] y [з]; en el PDF 'за' aparece como '30'."]]],
  ]),
  v("сад", "сад", "sustantivo", [
    ["jardín", [["Вот дом и сад. Тут машина.", "Aquí están la casa y el jardín. Aquí está el coche.", L], ["наш сад", "nuestro jardín", L]]],
  ]),
  v("свидания", "свидание", "sustantivo", [
    ["hasta luego (fórmula de despedida)", [["До^свидания! [дасв’идан’ийа]", "¡Hasta la vista! [pronunciación]", L, "El PDF escribe la frase con ^ y añade su pronunciación."], ["— Спасйбо, до свидания.", "—Gracias, adiós.", L, "Cierre del diálogo telefónico."]]],
    ["cita, encuentro", [["Это свидание завтра.", "La cita es mañana.", E, "Genitivo singular de свидание; en la despedida forma una expresión fija."]]],
  ]),
  v("свои", "свой", "pronombre", [
    ["sus propios, míos (reflexivo)", [["Сделайте свои рисунки, покажите их другим и скажите, что вы нарисовали.", "Hagan sus propios dibujos, muéstrenselos a otros y digan qué dibujaron.", L], ["Сделайте свои рисунки и расскажите о них.", "Hagan sus dibujos y cuenten sobre ellos.", L]]],
  ]),
  v("свою", "свой", "pronombre", [
    ["su propia, mía (femenino)", [["Прочитайте текст и покажите свою страну, город на карте.", "Lean el texto y muestren su país, la ciudad en el mapa.", L], ["Я показываю свою страну.", "Yo muestro mi país.", E, "Posesivo reflexivo: el poseedor es el sujeto de la frase."]]],
  ]),
  v("Сделайте", "сделать", "verbo", [
    ["hagan, haga", [["Сделайте свои рисунки, покажите их другим...", "Hagan sus dibujos, muéstrenselos a otros...", L], ["Сделайте упражнение.", "Hagan el ejercicio.", E, "Imperativo de cortesía del perfectivo сделать."]]],
  ]),
  v("себе", "себя", "pronombre", [
    ["para sí, se (reflexivo en dativo)", [["Какие вещи вы возьмёте себе, а какие отдадите другу?", "¿Qué cosas tomarán para sí y cuáles les darán al amigo?", L], ["Возьмите себе карандаш.", "Toma un lápiz para ti.", E, "El dativo de себя indica el destinatario de la acción."], ["Купи себе книгу.", "Cómprate un libro.", E, "Imperativo más dativo reflexivo: la compra es para el propio sujeto."]]],
  ], {
    forms: ["себе (dativo)", "себя (acusativo)", "собой (instrumental)", "о себе (preposicional)"],
    with: ["взять себе", "купить себе", "сказать себе"],
    es: "Pronombre reflexivo: nunca va en nominativo y no tiene posesivo propio. «Себе» es el dativo y responde a «для кого?»; por eso acompaña a verbos con destinatario: взять себе, купить себе, сказать себе. Quien recibe la acción es el mismo sujeto.",
    en: "A reflexive pronoun: it never appears in the nominative and has no possessive of its own. «Себе» is the dative and answers «для кого?»; it therefore goes with verbs that have a recipient: взять себе, купить себе, сказать себе. The recipient is the subject itself.",
  }),
  v("ска", "ска", "sílaba", [
    ["ska, sílaba del par [ска]/[шка]", [["ска - шка", "ska - shka.", L], ["ска, ска.", "ska, ska.", E, "Par del ejercicio que enfrenta к y ш."]]],
  ]),
  v("скажите", "сказать", "verbo", [
    ["digan, diga", [["покажите их другим и скажите, что вы нарисовали", "muéstrenselos a otros y digan qué dibujaron", L], ["Скажите, какие объекты находятся в одном и том же месте.", "Digan qué objetos están en el mismo lugar.", L]]],
  ]),
  v("ско", "ско", "sílaba", [
    ["sko, sílaba del par [ско]/[шко]", [["ско - шко", "sko - shko.", L], ["ско, ско.", "sko, sko.", E, "Repetición de la sílaba con la oclusiva к del drill."]]],
  ]),
  v("ску", "ску", "sílaba", [
    ["sku, sílaba del par [ску]/[шку]", [["ску - шку", "sku - shku.", L], ["ску, ску.", "sku, sku.", E, "El par cambia solo la consonante к por ш."]]],
  ]),
  v("со", "со", "sílaba", [
    ["so, sílaba del ejercicio [с]", [["со -", "so -", L], ["со - шо.", "so - sho.", E, "En el ejercicio es una sílaba; fuera de él, со es preposición 'con'."]]],
  ]),
  v("Составьте", "составить", "verbo", [
    ["compongan, redacten", [["Составьте аналогичные тексты.", "Compongan textos análogos.", L], ["Составьте диалог.", "Compongan un diálogo.", E, "Imperativo de cortesía del perfectivo составить."]]],
  ]),
  v("Спасйбо", "спасибо", "fórmula", [
    ["gracias (agradecimiento)", [["— Спасйбо, хорошо. Когда наш урок?", "—Gracias, bien. ¿Cuándo es nuestra clase?", L, "El PDF escribe 'Спасйбо' por OCR; la forma correcta es Спасибо."], ["Да, она дома. Минуту. — Спасибо.", "Sí, está en casa. Un momento. — Gracias.", E, "Primera llamada del capítulo: минуту significa 'un momento' antes de pasar el teléfono."]]],
    ["gracias (cierre cortés de la llamada)", [["— Спасйбо, до свидания.", "—Gracias, adiós.", L], ["Спасибо за урок.", "Gracias por la clase.", E, "Expresión de agradecimiento con за + acusativo."]]],
  ]),
  v("ста", "ста", "sílaba", [
    ["sta, sílaba del par [шта]/[ста]", [["шта - ста", "shta - sta.", L], ["ста - шта.", "sta - shta.", E, "Orden invertido del par del ejercicio."]]],
  ]),
  v("сто", "сто", "sílaba", [
    ["sto, sílaba del par [што]/[сто]", [["што - сто", "shto - sto.", L], ["сто - што.", "sto - shto.", E, "Contraste entre la ш sorda y la с sorda."]]],
  ]),
  v("Стол", "стол", "sustantivo", [
    ["mesa", [["Стол тут. Лампа тоже тум.", "La mesa está aquí. La lámpara también está aquí.", L, "El PDF escribe 'тум' donde corresponde 'тут'."], ["Вот стол.", "Aquí está la mesa.", E, "Forma habitual en minúsculas; con mayúscula empieza la frase."]]],
  ]),
  v("стран", "страна", "sustantivo", [
    ["país (fragmento del PDF)", [["стран а", "stran a (fragmento de страна)", L, "El PDF separa 'стран а'; el inventario conserva 'стран'."], ["Моя страна тут.", "Mi país está aquí.", E, "También es la base del genitivo plural: стран."]]],
  ]),
  v("страну", "страна", "sustantivo", [
    ["el país (acusativo)", [["Прочитайте текст и покажите свою страну, город на карте.", "Lean el texto y muestren su país, la ciudad en el mapa.", L], ["Я покажу страну на карте.", "Yo mostraré el país en el mapa.", E, "Acusativo de страна; con на + locativo se usa карте."]]],
  ]),
  v("сы", "сы", "sílaba", [
    ["sy, sílaba del ejercicio [с]", [["сы -", "sy -", L], ["сы - ши.", "sy - shi.", E, "Contraste [с]-[ш] con la vocal ы del drill."]]],
  ]),
  v("твой", "твой", "pronombre", [
    ["tu (masculino)", [["Это твой стол.", "Esta es tu mesa.", L], ["— Это твой друг?", "¿Este es tu amigo?", L]]],
    ["tuyo (predicativo)", [["Этот шарф твой.", "Esta bufanda es tuya.", E, "Sin sustantivo detrás, el posesivo funciona como predicativo."]]],
  ]),
  v("твоя", "твой", "pronombre", [
    ["tu, tuya (femenino)", [["Тут твоя сумка.", "Aquí está tu bolso.", L], ["— Это твоя мама?", "¿Esta es tu madre?", L]]],
    ["tuya (predicativo)", [["Эта шапка твоя.", "Este gorro es tuyo.", E, "La forma larga твоя concuerda con шапка."]]],
  ]),
  v("твоё", "твой", "pronombre", [
    ["tu, tuyo (neutro)", [["Там твоё фото.", "Allí está tu foto.", L], ["а это твоё яблоко.", "y esta es tu manzana.", L]]],
    ["tuyo (predicativo neutro)", [["Это твоё.", "Esto es tuyo.", E, "Neutro usado cuando no hay un sustantivo expreso."]]],
  ]),
  v("тоже", "тоже", "adverbio", [
    ["también (otro igual)", [["Это тоже карта.", "Esto también es un mapa.", L], ["тоже журнал комната машина хорошо", "también revista, habitación, coche, bien", L]]],
    ["también (en el predicado)", [["Стол тут. Лампа тоже тум.", "La mesa está aquí. La lámpara también está aquí.", L, "El PDF escribe 'тум' por 'тут' en la segunda frase."]]],
  ]),
  v("третий", "третий", "adjetivo", [
    ["tercero", [["третий", "tercero", L, "Encabezamiento del capítulo: урок третий."], ["Это третий урок.", "Esta es la tercera clase.", E, "Numeral ordinal que concuerda en género con урок."]]],
  ]),
  v("тум", "тут", "adverbio", [
    ["aquí (lectura defectuosa de тут)", [["Стол тут. Лампа тоже тум.", "La mesa está aquí. La lámpara también está aquí.", L, "El PDF lee 'тум' donde corresponde 'тут'."], ["Лампа тут.", "La lámpara está aquí.", E, "Forma corregida: тут (aquí), opuesta a там (allí)."], ["Вот комната. Тут стол. Там стул.", "Aquí está la habitación. Aquí la mesa. Allí la silla.", L, "El capítulo opone вот/тут (aquí) a там (allí) en la presentación del plano."], ["Это мама. Она дома.", "Esta es mamá. Ella está en casa.", L, "дома indica 'en casa'; aparece en los diálogos telefónicos del capítulo."]]],
  ]),
  v("уже", "уже", "adverbio", [
    ["ya", [["Используйте все слова, которые вы уже знаете.", "Usen todas las palabras que ya conocen.", L], ["Урок уже завтра?", "¿La clase ya es mañana?", E, "Indica que la situación ya se ha cumplido o es inminente."]]],
  ]),
  v("ус", "ус", "sílaba", [
    ["us, sílaba del par [ус]/[уш]", [["ус - уш", "us - ush", L], ["ус, ус.", "us, us.", E, "Repetición del par con la vocal у."]]],
  ]),
  v("уш", "уш", "sílaba", [
    ["ush, sílaba con [ш]", [["уш", "ush", L], ["ус - уш.", "us - ush.", E, "El mismo contraste [с]/[ш] de la línea 168 del capítulo."]]],
  ]),
  v("флу", "флу", "sílaba", [
    ["flu, sílaba del ejercicio [фл]/[вл]", [["флу - влу", "flu - vlu.", L], ["флу - плу.", "flu - plu.", E, "Contraste de la ф sorda con п y в en el mismo drill."]]],
  ]),
  v("фом", "фом", "sílaba", [
    ["fom, sílaba del par [фом]/[вом]", [["фом - вом", "fom - vom.", L], ["фом, фом.", "fom, fom.", E, "Repetición de la sílaba con la ф sorda."]]],
  ]),
  v("хорошо", "хорошо", "adverbio", [
    ["bien (estado, respuesta)", [["— Спасйбо, хорошо. Когда наш урок?", "—Gracias, bien. ¿Cuándo es nuestra clase?", L], ["тоже журнал комната машина хорошо", "también revista, habitación, coche, bien", L]]],
    ["está bien, hace buen tiempo", [["Когда жарко, хорошо.", "Cuando hace calor, está bien.", L], ["Хорошо!", "¡Bien!", L]]],
  ]),
  v("Хорошо", "хорошо", "adverbio", [
    ["bien, de acuerdo (con mayúscula inicial)", [["Жарко! Хорошо!", "¡Hace calor! ¡Bien!", L], ["Хорошо, до свидания.", "Bien, adiós.", E, "Respuesta afirmativa al final de una conversación telefónica."]]],
  ]),
  v("читаете", "читать", "verbo", [
    ["leen, lee (usted)", [["показывайте на рисунке то, о чём читаете", "señalen en el dibujo aquello de lo que leen", L], ["Вы читаете журнал?", "¿Ustedes leen la revista?", E, "2ª persona del plural del imperfectivo читать; también tratamiento formal."]]],
  ]),
  v("шапка", "шапка", "sustantivo", [
    ["gorro, sombrero", [["Это шкаф. Тут шапка и шарф.", "Este es el armario. Aquí están el gorro y la bufanda.", L], ["Это моя шапка, а это твоя шапка.", "Este es mi gorro, y este es tu gorro.", L]]],
  ]),
  v("шарф", "шарф", "sustantivo", [
    ["bufanda", [["Это шкаф. Тут шапка и шарф.", "Este es el armario. Aquí están el gorro y la bufanda.", L], ["Это мой шарф, а это твой шарф.", "Esta es mi bufanda, y esta es tu bufanda.", L]]],
  ]),
  v("ше", "ше", "sílaba", [
    ["she, sílaba con [шэ]", [["Шш [ш] . .ше [шэ]", "Sh [š] ... she [še]", L], ["ше - же", "she - zhe", L]]],
  ]),
  v("шир", "шир", "sílaba", [
    ["shir, sílaba del par [шир]/[жир]", [["шир - жир", "shir - zhir.", L], ["шир, шир.", "shir, shir.", E, "Sílaba con la ш sorda frente a la ж sonora."]]],
  ]),
  v("шка", "шка", "sílaba", [
    ["shka, sílaba del par [ска]/[шка]", [["ска - шка", "ska - shka.", L], ["шка - ска.", "shka - ska.", E, "Orden invertido del par del ejercicio."]]],
  ]),
  v("шкаф", "шкаф", "sustantivo", [
    ["armario", [["Это шкаф. Тут шапка и шарф.", "Este es el armario. Aquí están el gorro y la bufanda.", L], ["ваш^шкаф", "su armario", L, "El ^ del PDF separa las palabras del ejercicio."]]],
  ]),
  v("шко", "шко", "sílaba", [
    ["shko, sílaba del par [ско]/[шко]", [["ско - шко", "sko - shko.", L], ["шко, шко.", "shko, shko.", E, "Repetición de la sílaba con ш."]]],
  ]),
  v("школа", "школа", "sustantivo", [
    ["escuela", [["Это город. Тут школа. Там завод.", "Esta es la ciudad. Aquí está la escuela. Allí está la fábrica.", L], ["Тут ваша школа.", "Aquí está su escuela.", L]]],
  ]),
  v("шку", "шку", "sílaba", [
    ["shku, sílaba del par [ску]/[шку]", [["ску - шку", "sku - shku.", L], ["шку, шку.", "shku, shku.", E, "El par cambia solo la consonante к por ш."]]],
  ]),
  v("шпак", "шпак", "sílaba", [
    ["shpak, secuencia del ejercicio fonético", [["мэй шпак", "mey shpak", L, "Secuencia de la transcripción fonética del PDF."], ["шпак - шпак.", "shpak - shpak.", E, "Sílaba artificial de lectura, sin valor léxico independiente."]]],
  ]),
  v("шта", "шта", "sílaba", [
    ["shta, sílaba del par [шта]/[ста]", [["шта - ста", "shta - sta.", L], ["шта, шта.", "shta, shta.", E, "Repetición de la sílaba con ш."]]],
  ]),
  v("што", "што", "sílaba", [
    ["shto, sílaba del par [што]/[сто]", [["што - сто", "shto - sto.", L], ["што, што.", "shto, shto.", E, "Sílaba con la ш sorda del ejercicio."]]],
  ]),
  v("шу", "шу", "sílaba", [
    ["shu, sílaba con [шу]", [["шу", "shu", L], ["у - шу.", "u - shu.", E, "Secuencia vocálica del ejercicio con la ш sorda."]]],
  ]),
  v("ыс", "ыс", "sílaba", [
    ["ys, sílaba del par [ыс]/[ыш]", [["ыс - ыш", "ys - ysh.", L], ["ыс, ыс.", "ys, ys.", E, "Contraste [с]/[ш] con la vocal ы."]]],
  ]),
  v("ыш", "ыш", "sílaba", [
    ["ysh, sílaba con [ш]", [["ыс - ыш", "ys - ysh.", L], ["ыш, ыш.", "ysh, ysh.", E, "Repetición de la sílaba del mismo par."]]],
  ]),
  v("яблок", "яблоко", "sustantivo", [
    ["manzana (fragmento del PDF)", [["яблок о", "iablok o (fragmento de яблоко)", L, "El PDF separa 'яблок о'; el inventario toma solo яблок."], ["Много яблок.", "Muchas manzanas.", E, "También es el genitivo plural de яблоко."]]],
  ]),
  v("Яблоко", "яблоко", "sustantivo", [
    ["manzana (en posición inicial)", [["Яблоко, журнал, нож, карта, брат, школа,", "Manzana, revista, cuchillo, mapa, hermano, escuela.", L], ["Яблоко тут.", "La manzana está aquí.", E, "Forma habitual en minúsculas; con mayúscula inicia la lista."]]],
  ]),
  v("яблоко", "яблоко", "sustantivo", [
    ["manzana", [["школа, город, страна, яблоко, друг.", "escuela, ciudad, país, manzana, amigo.", L], ["Это моё яблоко,", "Esta es mi manzana,", L]]],
  ]),
];
