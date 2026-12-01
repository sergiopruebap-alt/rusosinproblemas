import type { DraftExample, DraftRelated, DraftSense, DraftVocabEntry } from "./types";
import { vocabId } from "./utils";

const REL: DraftRelated[] = [{ module: "doroga1", id: "cap002" }];

function s(es: string, examples: DraftExample[]): DraftSense {
  return { es, examples };
}

function lit(ru: string, es: string, note?: string): DraftExample {
  return { ru, es, source: "doroga1-cap002", ...(note ? { note } : {}) };
}

function own(ru: string, es: string, note: string): DraftExample {
  return { ru, es, source: "elaborado", note };
}

export const LECTURA_DRAFT_A1_D1C002: readonly DraftVocabEntry[] = [
  {
    id: vocabId("A1", 2, "автобус"), ru: "автобус", lemma: "автобус", pos: "sustantivo", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("autobús", [lit("сок сумка страна автобус", "zumo, bolsa, país, autobús (lista de vocabulario)"), own("Это автобус.", "Esto es un autobús.", "Sustantivo masculino inanimado; aparece en la lista del ejercicio 8a.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "аз"), ru: "аз", lemma: "аз", pos: "sílaba", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [
      s("sílaba invertida del ejercicio", [lit("за - аз [ас]", "za – az [as]: inversión de la sílaba en el ejercicio"), own("аз, за", "az, za: repaso de la sílaba al revés.", "Ejercicio fonético; la forma no se usa como palabra aislada.")]),
      s("nombre arcaico de la letra а", [own("Аз — первая буква старого алфавита.", "Az era la primera letra del alfabeto antiguo.", "Matiz histórico añadido; no es el uso del libro.")]),
    ],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "ак"), ru: "ак", lemma: "ак", pos: "sílaba", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("sílaba /ak/ del ejercicio", [lit("ка ка - ак как", "ka ka – ak kak: lectura de la sílaba invertida"), own("ак - ка", "ak – ka: contraste de sílabas.", "Se repite como Patrón fonético, no como vocablo independiente.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "ам"), ru: "ам", lemma: "ам", pos: "sílaba", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("sílaba /am/ dentro de «мама»", [lit("м ам [а]", "m am [a]: fragmento silábico de «мама»"), own("ам - ма", "am – ma: inversión de la sílaba.", "El libro parte la palabra para practicar la vocal а.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "ама"), ru: "ама", lemma: "ама", pos: "sílaba", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("fragmento «ама» de «мама» en el OCR", [lit("Это м ама. О на дома.", "Ésta es mamá. Ella está en casa. (fragmento «ама»)" ), own("ама - мама", "ama – mamá: recomposición de la palabra partida.", "El PDF separa «м ама»; se reconstruye como мама.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "Антбн"), ru: "Антбн", lemma: "Антон", pos: "sustantivo", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("Antón (nombre masculino, forma corrupta del OCR)", [lit("Это Ив^н и Антбн. Ивйн там, Антбн тут.", "Éste es Iván y Antón. Iván está allí, Antón está aquí."), own("Антбн тут.", "Antón está aquí.", "Forma literal del PDF; la forma normal es Антон.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "ар"), ru: "ар", lemma: "ар", pos: "sílaba", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("sílaba /ar/ del ejercicio", [lit("ра - ар вра бар", "ra – ar vra bar: inversión de la sílaba"), own("ар - ра", "ar – ra: contraste de sílabas.", "Ejercicio de lectura; no equivale a la preposición.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "аршгь"), ru: "аршгь", lemma: "аршгь", pos: "sílaba", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("secuencia silábica corrupta del OCR", [lit("аршгь", "arshg': secuencia del ejercicio manuscrito/escaneado."), own("аршгь — знак в тетради.", "«Arshg'» es una marca en el cuaderno.", "No es una palabra rusa estándar; se conserva por ser literal del inventario.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "ах"), ru: "ах", lemma: "ах", pos: "sílaba", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("sílaba /ax/ del ejercicio", [lit("ха ха - ах", "ja ja – aj: inversión de la sílaba con х"), own("ах - ха", "aj – ja: contraste de sílabas.", "Practica la oposición [k]–[g]–[x].")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "банк"), ru: "банк", lemma: "банк", pos: "sustantivo", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("banco", [lit("Это банк и клуб.", "Esto es un banco y un club."), lit("банк", "banco (palabra suelta en el ejercicio de lectura)"), own("Банк тут.", "El banco está aquí.", "Sustantivo masculino inanimado; también aparece en el ejercicio 8a.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "бар"), ru: "бар", lemma: "бар", pos: "sustantivo", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [
      s("bar, establecimiento", [lit("ра - ар вра бар", "ra – ar vra bar: la palabra «бар» cierra el ejercicio"), own("Это бар.", "Esto es un bar.", "Sustantivo masculino; en el libro aparece sólo como material fonético.")]),
      s("barra / bloque", [own("Тут бар шоколада.", "Aquí hay una barra de chocolate.", "Matiz secundario poco frecuente en este nivel.")]),
    ],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "брат"), ru: "брат", lemma: "брат", pos: "sustantivo", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("hermano", [lit("— Это брат, Иван.", "— Éste es mi hermano, Iván."), lit("брат", "hermano (palabra del ejercicio de lectura)"), own("Брат дома.", "El hermano está en casa.", "Sustantivo masculino animado; se presenta junto a подруга.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "Брат"), ru: "Брат", lemma: "брат", pos: "sustantivo", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("hermano (con mayúscula al inicio de lista)", [lit("Брат, подруга, стол, фото, стул, друг, дом, завод, парк, группа, окно,", "Hermano, amiga, mesa, foto, silla, amigo, casa, fábrica, parque, grupo, ventana…"), own("Брат — это он.", "El hermano es él.", "La mayúscula procede del inicio de la lista del ejercicio 8a.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "буква"), ru: "буква", lemma: "буква", pos: "sustantivo", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("letra (del alfabeto)", [lit("тут буква", "aquí está la letra"), lit("буква окно комната молококак", "letra, ventana, habitación, «молококак» (lista del ejercicio)"), own("Это буква Р.", "Ésta es la letra R.", "Sustantivo femenino; el capítulo empieza con el alfabeto.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "ван"), ru: "ван", lemma: "Иван", pos: "sustantivo", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("Iván (fragmento «ван» del OCR)", [lit("Это И ван.", "Éste es Iván."), own("Ван — часть имени Иван.", "«Van» es una parte del nombre Iván.", "El PDF separa las sílabas del nombre; se conserva el fragmento literal.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "вас"), ru: "вас", lemma: "вы", pos: "pronombre", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("os, a vosotros (acusativo/genitivo de «вы»)", [lit("— Как вас зовут?", "— ¿Cómo os llamáis? / ¿Cómo se llama usted?"), own("Вас тут нет.", "No estáis aquí.", "Forma de acusativo; también sirve para el registro formal de cortesía.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "вашего"), ru: "вашего", lemma: "ваш", pos: "pronombre", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("vuestro, su (genitivo masculino/neutro)", [lit("Правильно ли вы поняли, что изображено на рисунке вашего друга?", "¿Habéis entendido bien lo que aparece en el dibujo de vuestro amigo?"), own("Это вашего друга стол.", "Ésta es la mesa de vuestro amigo.", "Posesivo en genitivo; concuerda con друга.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "вещи"), ru: "вещи", lemma: "вещь", pos: "sustantivo", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("cosas, objetos", [lit("в) Прочитайте текст и покажите на рисунках города и вещи.", "Lea el texto y señale en los dibujos las ciudades y las cosas."), own("Тут вещи.", "Aquí están las cosas.", "Sustantivo femenino en plural; se opone a города.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "Волга"), ru: "Волга", lemma: "Волга", pos: "sustantivo", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("Volga (río)", [lit("Волга [волга]", "Volga [vólga]: transcripción del ejercicio"), own("Волга — река.", "El Volga es un río.", "Nombre propio femenino; el libro lo usa para practicar [g].")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "Вологда"), ru: "Вологда", lemma: "Вологда", pos: "sustantivo", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("Vólogda (ciudad)", [lit("Это город Вологда.", "Ésta es la ciudad de Vólogda."), own("Вологда — город.", "Vólogda es una ciudad.", "Nombre propio femenino; se presenta con Омск y Москва.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "вопрос"), ru: "вопрос", lemma: "вопрос", pos: "sustantivo", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("pregunta", [lit("На какой вопрос ответил Антон?", "¿A qué pregunta respondió Antón?"), own("Это вопрос.", "Esto es una pregunta.", "Sustantivo masculino; el ejercicio pide identificar la pregunta.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "вра"), ru: "вра", lemma: "вра", pos: "sílaba", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("grupo silábico /vra/", [lit("ра - ар вра бар", "ra – ar vra bar: ejercicio con vibrante"), own("вра - вро", "vra – vro: cambio de vocal temática.", "Se practica la combinación de в con la vibrante.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "вро"), ru: "вро", lemma: "вро", pos: "sílaba", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("grupo silábico /vro/", [lit("ро - ор вро пар", "ro – or vro par: ejercicio con vibrante"), own("вро - вра", "vro – vra: cambio de vocal temática.", "Serie paralela a ра/ро/ру/ры.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "вру"), ru: "вру", lemma: "вру", pos: "sílaba", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("grupo silábico /vru/", [lit("ру - ур вру дар", "ru – ur vru dar: ejercicio con vibrante"), own("вру - вро", "vru – vro: cambio de vocal temática.", "No debe confundirse con el verbo «вру» (miento) en este ejercicio.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "вры"), ru: "вры", lemma: "вры", pos: "sílaba", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("grupo silábico /vry/", [lit("ры - ыр вры тар", "ry – yr vry tar: ejercicio con vibrante"), own("вры - вру", "vry – vru: cambio de vocal temática.", "Cierra la serie ра/ро/ру/ры del ejercicio.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "второй"), ru: "второй", lemma: "второй", pos: "adjetivo", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("segundo", [lit("второй", "segundo (título de la unidad)"), own("Это второй урок.", "Ésta es la clase segunda / la lección dos.", "Ordinal masculino; da nombre al capítulo.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "выделенным"), ru: "выделенным", lemma: "выделенный", pos: "adjetivo", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("destacado, resaltado (dativo plural)", [lit("Поставьте вопросы к выделенным словам.", "Ponga preguntas a las palabras destacadas."), own("К выделенным словам нужно вопрос.", "A las palabras resaltadas hay que hacerles una pregunta.", "Participio usado como adjetivo en dativo plural.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "га"), ru: "га", lemma: "га", pos: "sílaba", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("sílaba /ga/ (sonido [g])", [lit("га", "ga: sílaba del ejercicio"), own("га - ка", "ga – ka: contraste [g]–[k].", "El capítulo enfrenta ка/га para distinguir las consonantes.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "город"), ru: "город", lemma: "город", pos: "sustantivo", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [
      s("ciudad", [lit("Вот карта. Это город.", "Mira el mapa. Esto es una ciudad."), lit("Это город? — Да, город.", "¿Esto es una ciudad? — Sí, una ciudad."), own("Город тут.", "La ciudad está aquí.", "Sustantivo masculino inanimado; se presenta con карта, парк, дом.")]),
      s("ciudad como lugar frente a «дом»", [own("Это город, а там дом.", "Esto es la ciudad, y allí está la casa.", "Matiz de contraste espacial que el libro explota en el ejercicio 6а.")]),
    ],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "города"), ru: "города", lemma: "город", pos: "sustantivo", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("ciudades (plural)", [lit("Прочитайте текст и покажите на рисунках города и вещи.", "Lea el texto y señale en los dibujos las ciudades y los objetos."), own("Тут Москва и Вологда — города.", "Aquí Moscú y Vólogda son ciudades.", "Plural nominativo/acusativo de город.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "группа"), ru: "группа", lemma: "группа", pos: "sustantivo", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("grupo", [lit("Это урок. Вот группа.", "Esto es una clase. Mira el grupo."), lit("группа", "grupo (palabra del ejercicio)" ), own("Группа тут.", "El grupo está aquí.", "Sustantivo femenino; aparece con урок y подруга.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "гу"), ru: "гу", lemma: "гу", pos: "sílaba", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("sílaba /gu/", [lit("гу", "gu: sílaba del ejercicio"), own("гу - ку", "gu – ku: contraste [g]–[k].", "Tercera vocal de la serie га/го/гу.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "Гфт"), ru: "Гфт", lemma: "Гфт", pos: "sílaba", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("secuencia silábica deformada por el OCR", [lit("сын слово Москва Гфт]", "hijo, palabra, Moscú, «Gft]» (fin de línea del ejercicio)"), own("Гфт — знак в упражнении.", "«Gft» es una marca del ejercicio.", "No es una palabra rusa: se mantiene tal cual por figurar en el inventario.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "дар"), ru: "дар", lemma: "дар", pos: "sustantivo", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("regalo, don", [lit("ру - ур вру дар", "ru – ur vru dar: la palabra «дар» en el ejercicio"), own("Это дар.", "Esto es un regalo.", "Sustantivo masculino; en el libro funciona como material fonético.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "диалоги"), ru: "диалоги", lemma: "диалог", pos: "sustantivo", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("diálogos", [lit("Прочитайте диалоги. Покажите, о каком рисунке идёт речь.", "Lea los diálogos. Señale de qué dibujo se habla."), own("Тут диалоги.", "Aquí están los diálogos.", "Plural de диалог; el ejercicio 10 trabajaba con ellos.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "ДРУГ"), ru: "ДРУГ", lemma: "друг", pos: "sustantivo", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("amigo (en mayúsculas, ejercicio de lectura)", [lit("ДРУГ [ДРУК]", "DRUG [DRUK]: lectura en voz alta de la palabra"), own("ДРУГ — мой брат.", "El AMIGO es mi hermano.", "Las mayúsculas enfatizan la pronunciación [k] final; la forma usual es друг.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "друга"), ru: "друга", lemma: "друг", pos: "sustantivo", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("amigo (genitivo/acusativo)", [lit("Правильно ли вы поняли, что изображено на рисунке вашего друга?", "¿Habéis entendido bien lo que aparece en el dibujo de vuestro amigo?"), own("Это друг, а не друга.", "Éste es amigo, no «al amigo».", "Matiz de caso: друга es genitivo o acusativo animado.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "за"), ru: "за", lemma: "за", pos: "preposición", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [
      s("por, detrás de, hacia (preposición)", [own("Завод за парком.", "La fábrica está detrás del parque.", "Uso preposicional con instrumental; no aparece así en el capítulo, se añade para completar el valor."), own("Спасибо за урок.", "Gracias por la clase.", "Con acusativo indica causa o agradecimiento.")]),
      s("sílaba /za/ en el ejercicio", [lit("за - аз [ас]", "za – az [as]: inversión de la sílaba"), lit("за а - за", "za a – za: repetición de la sílaba.")]),
    ],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "завод"), ru: "завод", lemma: "завод", pos: "sustantivo", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("fábrica", [lit("суп [фт] завод [т]", "sopa [ft], fábrica [t]: transcripción del ejercicio"), lit("Брат, подруга, стол, фото, стул, друг, дом, завод, парк, группа, окно,", "Hermano, amiga, mesa, foto, silla, amigo, casa, fábrica, parque, grupo, ventana…"), own("Завод тут.", "La fábrica está aquí.", "Sustantivo masculino inanimado; se agrupa con парк y дом.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "завтра"), ru: "завтра", lemma: "завтра", pos: "adverbio", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("mañana (día siguiente)", [lit("Да, урок завтра утром.", "Sí, la clase es mañana por la mañana."), lit("сыр завтра рассказ [с]", "queso, mañana, relato [s]: ejercicio de lectura"), own("Завтра я дома.", "Mañana estoy en casa.", "Adverbio de tiempo; también funciona como sustantivo invariable.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "Завтра"), ru: "Завтра", lemma: "завтра", pos: "adverbio", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("mañana (al inicio de frase)", [lit("— Завтра.", "— Mañana."), lit("Завтра утром холодно. Это плохо. Когда холодно, плохо.", "Mañana por la mañana hace frío. Esto es malo. Cuando hace frío, es malo."), own("Завтра урок?", "¿La clase es mañana?", "La mayúscula se debe a la posición inicial, no a un nombre propio.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "завтрак"), ru: "завтрак", lemma: "завтрак", pos: "sustantivo", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("desayuno", [lit("— Когда завтрак?", "— ¿Cuándo es el desayuno?"), lit("Да, завтрак утром.", "Sí, el desayuno es por la mañana."), own("Завтрак тут.", "El desayuno está aquí.", "Sustantivo masculino; se empareja con урок en el ejercicio 12.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "Завтрак"), ru: "Завтрак", lemma: "завтрак", pos: "sustantivo", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("desayuno (inicio de frase)", [lit("— Завтрак утром?", "— ¿El desayuno es por la mañana?"), lit("Завтрак утром.", "El desayuno es por la mañana."), own("Завтрак в восемь.", "El desayuno es a las ocho.", "Mayúscula inicial del diálogo, no cambio de sentido.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "звук"), ru: "звук", lemma: "звук", pos: "sustantivo", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("sonido", [lit("звук", "sonido (palabra suelta del ejercicio)"), own("Это звук [к].", "Éste es el sonido [k].", "Sustantivo masculino; el capítulo clasifica звуки en гласные y согласные.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "зо"), ru: "зо", lemma: "зо", pos: "sílaba", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("sílaba /zo/ del ejercicio", [lit("зо - оз [ос]", "zo – oz [os]: inversión de la sílaba"), own("зо - за", "zo – za: cambio de vocal temática.", "Serie за/зо/зу/зы con [z].")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "зовут"), ru: "зовут", lemma: "звать", pos: "verbo", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("se llama / llaman (presente de «звать»)", [lit("— Как вас зовут?", "— ¿Cómo os llamáis? / ¿Cómo se llama usted?"), lit("Ка к в а с зовут?", "¿Cómo os llamáis? (fragmento del OCR)"), own("Его зовут Иван.", "Se llama Iván.", "Construcción impersonal: «a él lo llaman Iván».")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "зу"), ru: "зу", lemma: "зу", pos: "sílaba", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("sílaba /zu/ del ejercicio", [lit("зу У -зу", "zu U –zu: ejercicio de lectura"), lit("зу - уз [ус]", "zu – uz [us]: inversión de la sílaba"), own("зу - зо", "zu – zo: cambio de vocal temática.", "Tercera sílaba de la serie за/зо/зу/зы.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "зы"), ru: "зы", lemma: "зы", pos: "sílaba", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("sílaba /zy/ del ejercicio", [lit("зы ы - зы Это муха.", "zy y – zy Esto es una mosca."), own("зы - зу", "zy – zu: cambio de vocal temática.", "Cierra la serie за/зо/зу/зы antes de «муха».")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "Иванов"), ru: "Иванов", lemma: "Иванов", pos: "sustantivo", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("Ivánov (apellido)", [lit("Иванов [иванбф]", "Ivánov [ivanbf]: transcripción del ejercicio"), own("Это Иванов.", "Éste es Ivánov.", "Apellido masculino; se practica la [v] final según el PDF.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "Ивйн"), ru: "Ивйн", lemma: "Иван", pos: "sustantivo", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("Iván (forma corrupta del OCR)", [lit("Ивйн там, Антбн тут.", "Iván está allí, Antón está aquí."), own("Ивйн — это Иван.", "«Ivjn» es Iván.", "La «а» fue leída como «й» por el escáner.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "идёт"), ru: "идёт", lemma: "идти", pos: "verbo", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("va, transcurre (presente de «идти»)", [lit("Прочитайте диалоги. Покажите, о каком рисунке идёт речь.", "Lea los diálogos. Señale de qué dibujo se habla."), own("Он идёт домой.", "Él va a casa.", "Matiz de movimiento; en el libro aparece en la expresión «идёт речь».")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "изображено"), ru: "изображено", lemma: "изобразить", pos: "verbo", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("aparece representado, está dibujado", [lit("Уточните, что изображено на рисунках.", "Precisiones qué aparece dibujado en los dibujos."), lit("Правильно ли вы поняли, что изображено на рисунке вашего друга?", "¿Habéis entendido bien lo que está dibujado en el dibujo de vuestro amigo?"), own("Тут изображено окно.", "Aquí aparece dibujada una ventana.", "Forma pasiva impersonal en neutro.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "или"), ru: "или", lemma: "или", pos: "conjunción", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("o (conjunción disyuntiva)", [lit("Используйте рисунки или фотографии.", "Use dibujos o fotografías."), lit("Позвоните своему другу или подруге и узнайте, дома ли они.", "Llame a su amigo o amiga y averigüe si están en casa."), own("Кот или собака?", "¿El gato o el perro?", "Une dos alternativas; se usa con «или», no con «и».")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "Используйте"), ru: "Используйте", lemma: "использовать", pos: "verbo", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("use, emplead (imperativo)", [lit("Используйте слова из упр. 8а).", "Use las palabras del ejercicio 8a."), lit("Используйте рисунки или фотографии.", "Use dibujos o fotografías."), own("Используйте карту!", "¡Use el mapa!", "Imperativo de cortesía dirigido al alumno.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "Йра"), ru: "Йра", lemma: "Йра", pos: "sustantivo", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("Yra (nombre femenino, diminutivo de Ирина)", [lit("— Йра, кто это?", "— Yra, ¿quién es éste?"), lit("— Это Йра?", "— ¿Ésta es Yra?"), own("Йра дома.", "Yra está en casa.", "Nombre propio femenino con «й» inicial.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "Ка"), ru: "Ка", lemma: "как", pos: "partícula", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [
      s("fragmento inicial de «Как» en el OCR", [lit("Ка к в а с зовут?", "¿Cómo os llamáis? (el PDF separa «Ка к»)" ), own("Ка к вас зовут? — переписанный вопрос.", "«¿Cómo os llamáis?» es la pregunta reescrita.", "La «Ка» aislada no es una palabra rusa; procede del escaneo.")]),
      s("partícula enfática «ка»", [own("Ка, иди сюда!", "¡Vamos, ven aquí!", "Partícula oral que suaviza el imperativo; matiz no presente en el libro.")]),
    ],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "как"), ru: "как", lemma: "как", pos: "adverbio", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [
      s("cómo", [lit("— Как вас зовут?", "— ¿Cómo os llamáis?"), own("Как это?", "¿Cómo es esto?", "Uso interrogativo básico.")]),
      s("como, al igual que", [lit("как МНОГО вода", "como MUCHA agua (lista del ejercicio)"), lit("ка ка - ак как", "ka ka – ak kak: ejercicio donde aparece «как»"), own("Как брат, он дома.", "Como su hermano, él está en casa.", "Valor comparativo; en el capítulo se practica sobre todo la forma escrita.")]),
    ],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "какой"), ru: "какой", lemma: "какой", pos: "pronombre", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("qué, cuál (interrogativo masculino)", [lit("На какой вопрос ответил Антон?", "¿A qué pregunta respondió Antón?"), own("Какой это город?", "¿Qué ciudad es ésta?", "Concuerda con вопрос en masculino; se pregunta por una elección entre varias.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "каком"), ru: "каком", lemma: "какой", pos: "pronombre", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("qué, cuál (preposicional masculino/neutro)", [lit("Прочитайте диалоги. Покажите, о каком рисунке идёт речь.", "Lea los diálogos. Señale de qué dibujo se habla."), own("О каком городе речь?", "¿De qué ciudad se habla?", "Forma de «какой» tras la preposición о.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "карт"), ru: "карт", lemma: "карта", pos: "sustantivo", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("fragmento «карт» de «карта» en el OCR", [lit("завод карт | а ф ото", "fábrica, mapa [partido «карт | а»], foto"), own("карт + а = карта", "«kart» + «a» = mapa.", "El PDF rompe la palabra; se reconstruye como карта.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "карта"), ru: "карта", lemma: "карта", pos: "sustantivo", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [
      s("mapa", [lit("Это карта.", "Esto es un mapa."), lit("Образец: Это карта? — Да, это карта.", "Modelo: ¿Esto es un mapa? — Sí, es un mapa."), own("Вот карта города.", "Mira el mapa de la ciudad.", "Sustantivo femenino; es el objeto central del ejercicio 6.")]),
      s("carta, tarjeta", [own("Это почтовая карта.", "Esto es una postal.", "Matiz secundario: «карта» también designa una tarjeta; no es el sentido del capítulo.")]),
    ],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "клуб"), ru: "клуб", lemma: "клуб", pos: "sustantivo", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("club", [lit("клуб [клуп]", "club [klup]: transcripción del ejercicio"), lit("Это банк и клуб.", "Esto es un banco y un club."), own("Клуб тут.", "El club está aquí.", "Sustantivo masculino; el PDF anota la pronunciación [klu p].")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "ко"), ru: "ко", lemma: "ко", pos: "sílaba", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("sílaba /ko/", [lit("Кк [к] ко ко - ок кок", "Kk [k] ko ko – ok kok: ejercicio de lectura"), own("ко - ок", "ko – ok: inversión de la sílaba.", "Parte de la serie ка/ко/ку.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "Когда"), ru: "Когда", lemma: "когда", pos: "adverbio", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("cuándo", [lit("— Когда урок?", "— ¿Cuándo es la clase?"), lit("Когда холодно, плохо.", "Cuando hace frío, es malo."), own("Когда завтрак?", "¿Cuándo es el desayuno?", "Con mayúscula inicial; también funciona como conjunción temporal.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "когда"), ru: "когда", lemma: "когда", pos: "adverbio", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("cuándo; cuando", [lit("кто мало когда", "quién, poco, cuándo (lista del ejercicio)"), lit("завтра, когда, мало, много, плохо, холодно, спасибо, утром.", "mañana, cuándo, poco, mucho, mal, frío, gracias, por la mañana."), own("Когда ты дома?", "¿Cuándo estás en casa?", "Forma en minúscula dentro de la lista de palabras para el dictado.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "кок"), ru: "кок", lemma: "кок", pos: "sílaba", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("sílaba /kok/ del ejercicio", [lit("ко ко - ок кок", "ko ko – ok kok: inversión de la sílaba"), own("кок - ко", "kok – ko: repetición con cierre vocálico.", "No es la palabra «кок» (cocinero), sino material fonético.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "ком"), ru: "ком", lemma: "комната", pos: "sustantivo", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("fragmento «ком» de «комната»", [lit("дом ком нат а о к н о", "casa, ком, nat, a, ok, no: palabra partida en el PDF"), own("ком + нат + а = комната", "«kom» + «nat» + «a» = habitación.", "El ejercicio 7 muestra la palabra silabada; se reconstruye como комната.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "комната"), ru: "комната", lemma: "комната", pos: "sustantivo", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("habitación", [lit("Вот комната. Это окно.", "Mira la habitación. Ésta es la ventana."), lit("комната", "habitación (palabra suelta)"), own("Это комната.", "Ésta es una habitación.", "Sustantivo femenino; se presenta con окно, лампа и молоко.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "кот"), ru: "кот", lemma: "кот", pos: "sustantivo", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("gato", [lit("Тут окно. Там кот.", "Aquí está la ventana. Allí está el gato."), lit("— Это кот.", "— Éste es el gato."), own("Кот тут.", "El gato está aquí.", "Sustantivo masculino animado; se contrasta con собака.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "КОТ"), ru: "КОТ", lemma: "кот", pos: "sustantivo", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("gato (en mayúsculas, ejercicio de lectura)", [lit("КОТ плохо окно", "GATO, mal, ventana: ejercicio de lectura"), own("КОТ — это он.", "«KOT» es él.", "Las mayúsculas sirven para practicar la pronunciación; la forma normal es кот.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "кто"), ru: "кто", lemma: "кто", pos: "pronombre", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("quién", [lit("— Кто это?", "— ¿Quién es éste?"), lit("— Йра, кто это?", "— Yra, ¿quién es éste?"), own("Кто там?", "¿Quién está allí?", "Pronombre interrogativo animado; se opone к «что».")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "ку"), ru: "ку", lemma: "ку", pos: "sílaba", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("sílaba /ku/", [lit("ку ку - ук лук", "ku ku – uk luk: inversión de la sílaba"), own("ку - ук", "ku – uk: inversión de la sílaba.", "Tercera vocal de la serie ка/ко/ку.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "лам"), ru: "лам", lemma: "лампа", pos: "sustantivo", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("fragmento «лам» de «лампа»", [lit("Это лам па. В от она.", "Ésta es la lámpara. Mírala."), own("лам + па = лампа", "«lam» + «pa» = lámpara.", "El PDF separa la palabra; se reconstruye como лампа.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "лук"), ru: "лук", lemma: "лук", pos: "sustantivo", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [
      s("cebolla", [lit("ку ку - ук лук", "ku ku – uk luk: la palabra «лук» cierra el ejercicio"), own("Это лук.", "Esto es una cebolla.", "Sustantivo masculino; en el capítulo es material de lectura.")]),
      s("arco (para disparar)", [own("Лук и стрелы.", "El arco y las flechas.", "Segundo significado de «лук», ajeno al texto; se añade por polisemia.")]),
    ],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "мало"), ru: "мало", lemma: "мало", pos: "adverbio", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("poco", [lit("ко- го гдо - кто мало [мала]", "ko-go gdo – kto malo [mala]: ejercicio de lectura"), lit("кто мало когда", "quién, poco, cuándo"), own("Тут мало молока.", "Aquí hay poca leche.", "Adverbio de cantidad; suele ir con genitivo.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "Минуту"), ru: "Минуту", lemma: "минута", pos: "sustantivo", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("un momento, un minuto", [lit("Да, он дома. Минуту!", "Sí, está en casa. ¡Un momento!"), lit("Минуту!", "¡Un momento!"), own("Минуту, пожалуйста.", "Un momento, por favor.", "Acusativo de «минута» usado como fórmula telefónica.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "МНОГО"), ru: "МНОГО", lemma: "много", pos: "adverbio", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("mucho (en mayúsculas, énfasis del ejercicio)", [lit("как МНОГО вода", "como MUCHA agua (lista del ejercicio)"), own("МНОГО слов!", "¡Muchas palabras!", "La mayúscula destaca la palabra en la página; el uso normal es много.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "много"), ru: "много", lemma: "много", pos: "adverbio", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("mucho", [lit("ка - га гда - кта много [мнбга]", "ka-ga gda-kta mucho [mn b ga]: transcripción del PDF"), lit("завтра, когда, мало, много, плохо, холодно, спасибо, утром.", "mañana, cuándo, poco, mucho, mal, frío, gracias, por la mañana."), own("Тут много вещей.", "Aquí hay muchas cosas.", "Se opone a мало; lleva genitivo.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "моделям"), ru: "моделям", lemma: "модель", pos: "sustantivo", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("modelos (dativo plural)", [lit("б) Прочитайте слова по моделям.", "Lea las palabras según los modelos."), lit("по моделям.", "según los modelos."), own("По моделям в тетради.", "Según los modelos en el cuaderno.", "Dativo de модель con la preposición по.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "молоко"), ru: "молоко", lemma: "молоко", pos: "sustantivo", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("leche", [lit("Вот молоко и вода.", "Mira la leche y el agua."), lit("В от молоко. Оно тут.", "Mira la leche. Está aquí."), own("Молоко тут.", "La leche está aquí.", "Sustantivo neutro; el pronombre «оно» lo retoma.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "молококак"), ru: "молококак", lemma: "молоко", pos: "expresión", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("fusiones «молоко как» del OCR", [lit("буква окно комната молококак", "letra, ventana, habitación, «молококак» (palabras pegadas)"), own("молоко + как = молококак", "«leche» + «cómo» = «молококак».", "El escáner unió dos palabras vecinas; se registra la forma literal del inventario.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "Москва"), ru: "Москва", lemma: "Москва", pos: "sustantivo", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("Moscú", [lit("сын слово Москва Гфт]", "hijo, palabra, Moscú, «Gft]»"), lit("страна, рассказ, Москва, урок, буква, город, папа, мама,", "país, relato, Moscú, clase, letra, ciudad, papá, mamá…"), own("Москва — город.", "Moscú es una ciudad.", "Nombre propio femenino; el PDF también lo muestra partido como «М осква».")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "мск"), ru: "мск", lemma: "Омск", pos: "sustantivo", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("fragmento «мск» de «Омск»", [lit("Это город О мск.", "Ésta es la ciudad de Omsk."), own("мск — часть названия Омск.", "«Msk» es parte del nombre Omsk.", "El PDF separó la «О»; la forma completa es Омск.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "муха"), ru: "муха", lemma: "муха", pos: "sustantivo", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("mosca", [lit("зы ы - зы Это муха.", "zy y – zy Esto es una mosca."), own("Муха тут.", "La mosca está aquí.", "Sustantivo femenino; aparece tras el ejercicio de la с и з.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "На"), ru: "На", lemma: "на", pos: "preposición", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [
      s("a, en, sobre (preposición)", [lit("На какой вопрос ответил Антон?", "¿A qué pregunta respondió Antón?"), own("На столе сок.", "Hay zumo sobre la mesa.", "Con acusativo indica dirección; con locativo, lugar. La mayúscula es inicial de frase.")]),
      s("sílaba /na/ en el ejercicio", [own("на - ан", "na – an: inversión de la sílaba.", "Valor añadido para el alfabeto; en el texto aparece dentro de «На какой».")]),
    ],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "нарисуйте"), ru: "нарисуйте", lemma: "нарисовать", pos: "verbo", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("dibujad, dibuje (imperativo)", [lit("Прочитайте тексты и схематично нарисуйте в тетради то, о чём", "Lea los textos y dibuje esquemáticamente en el cuaderno lo que…"), own("Нарисуйте карту!", "¡Dibuje el mapa!", "Imperativo de cortesía; el adverbio «схематично» precisa el modo.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "нат"), ru: "нат", lemma: "комната", pos: "sílaba", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("fragmento «нат» de «комната»", [lit("дом ком нат а о к н о", "casa, ком, нат, a, ок, но: palabra partida en el PDF"), own("нат - тан", "nat – tan: inversión del fragmento.", "El OCR divide «комната» en «ком нат а».")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "них"), ru: "них", lemma: "они", pos: "pronombre", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("ellos, ellas (tras preposición)", [lit("Напишите слова и поставьте в них ударения, распределите слова", "Escriba las palabras y ponga en ellas los acentos, distribuya las palabras…"), own("В них окно.", "En ellos hay una ventana.", "Forma de «они» después de в/о/на; aquí con «в».")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "Образец"), ru: "Образец", lemma: "образец", pos: "sustantivo", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("modelo, ejemplo", [lit("Образец: Это карта? — Да, это карта.", "Modelo: ¿Esto es un mapa? — Sí, es un mapa."), lit("Образец: Это карта? — Да, карта.", "Modelo: ¿Esto es un mapa? — Sí, un mapa."), own("Образец в тетради.", "El modelo está en el cuaderno.", "Sustantivo masculino; introduce el patrón de respuesta.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "образцу"), ru: "образцу", lemma: "образец", pos: "sustantivo", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("modelo (dativo)", [lit("б) Задайте вопросы по образцу (а) своим друзьям.", "Formule preguntas siguiendo el modelo (a) a sus amigos."), own("По образцу в книге.", "Siguiendo el modelo del libro.", "Dativo con la preposición по; diferente de «Образец».")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "оз"), ru: "оз", lemma: "оз", pos: "sílaba", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("sílaba /oz/ del ejercicio", [lit("зо - оз [ос]", "zo – oz [os]: inversión de la sílaba"), own("оз - зо", "oz – zo: inversión de la sílaba.", "Serie за/зо/зу/зы leída al revés.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "ок"), ru: "ок", lemma: "ок", pos: "sílaba", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("sílaba /ok/ del ejercicio", [lit("Кк [к] ко ко - ок кок", "Kk [k] ko ko – ok kok: ejercicio de lectura"), own("ок - ко", "ok – ko: inversión de la sílaba.", "Aparece también partida en «о к н о».")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "окно"), ru: "окно", lemma: "окно", pos: "sustantivo", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("ventana", [lit("Вот комната. Это окно.", "Mira la habitación. Ésta es la ventana."), lit("Тут окно. Там кот.", "Aquí está la ventana. Allí está el gato."), own("Окно тут.", "La ventana está aquí.", "Sustantivo neutro; en el PDF también aparece como «о к н о».")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "они"), ru: "они", lemma: "они", pos: "pronombre", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("ellos, ellas", [lit("Позвоните своему другу или подруге и узнайте, дома ли они.", "Llame a su amigo o amiga y averigüe si están en casa."), own("Они дома.", "Ellos están en casa.", "Pronombre personal de tercera persona del plural.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "Оно"), ru: "Оно", lemma: "оно", pos: "pronombre", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("ello (neutro, inicio de frase)", [lit("Оно тут.", "Esto está aquí."), lit("В от молоко. Оно тут.", "Mira la leche. Está aquí."), own("Оно там.", "Eso está allí.", "Retoma un sustantivo neutro como молоко о окно.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "оно"), ru: "оно", lemma: "оно", pos: "pronombre", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("ello (neutro, dentro de frase)", [lit("оно там", "está allí"), lit("Ф ото там ? Д а, оно там.", "¿La foto está allí? Sí, está allí."), own("Где оно?", "¿Dónde está?", "Forma minúscula; se distingue de «Оно» por la posición.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "ор"), ru: "ор", lemma: "ор", pos: "sílaba", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("sílaba /or/ del ejercicio", [lit("ро - ор вро пар", "ro – or vro par: inversión de la sílaba"), own("ор - ро", "or – ro: inversión de la sílaba.", "Serie ра/ро/ру/ры en orden inverso.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "осква"), ru: "осква", lemma: "Москва", pos: "sustantivo", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("fragmento «осква» de «Москва»", [lit("Это город М осква.", "Ésta es la ciudad de Moscú."), own("М + осква = Москва.", "«M» + «oskva» = Moscú.", "El PDF separó la inicial; el nombre completo es Москва.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "ото"), ru: "ото", lemma: "фото", pos: "sustantivo", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("fragmento «ото» de «фото»", [lit("завод карт | а ф ото", "fábrica, «карт | а», «ф ото» (palabras partidas)"), lit("Ф ото там ?", "¿La foto está allí?"), own("ото + ф = фото", "«oto» + «f» = foto.", "El escáner separa la «ф» del resto de la palabra.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "ох"), ru: "ох", lemma: "ох", pos: "sílaba", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("sílaba /ox/ del ejercicio", [lit("хо хо - ох", "jo jo – oj: inversión de la sílaba"), lit("ах - ох - ух", "aj – oj – uj: serie de sílabas con х"), own("ох - хо", "oj – jo: inversión de la sílaba.", "No es la fórmula «¡ay!», sino el ejercicio fonético.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "пап"), ru: "пап", lemma: "папа", pos: "sustantivo", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("fragmento «пап» de «папа»", [lit("пап [а]", "pap [a]: sílaba del ejercicio"), own("пап + а = папа", "«pap» + «a» = papá.", "El libro muestra la base silábica antes de añadir la vocal final.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "пар"), ru: "пар", lemma: "пар", pos: "sustantivo", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [
      s("vapor", [lit("ро - ор вро пар", "ro – or vro par: la palabra «пар» en el ejercicio"), own("Тут пар.", "Aquí hay vapor.", "Sustantivo masculino; en el capítulo es material fonético.")]),
      s("par, pareja", [own("пар вещей", "un par de cosas.", "Matiz secundario con genitivo plural; se añade por polisemia.")]),
    ],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "парк"), ru: "парк", lemma: "парк", pos: "sustantivo", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("parque", [lit("Там парк.", "Allí está el parque."), lit("Вот парк. Там дом.", "Mira el parque. Allí está la casa."), own("Парк тут.", "El parque está aquí.", "Sustantivo masculino; se asocia con город y дом.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "Плохо"), ru: "Плохо", lemma: "плохо", pos: "adverbio", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("¡Mal! (valoración con mayúscula inicial)", [lit("Плохо! [плоха]", "¡Mal! [plója]: transcripción del ejercicio"), own("Плохо! Опять холодно.", "¡Mal! Otra vez hace frío.", "Con mayúscula y signos de exclamación funciona como reacción.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "плохо"), ru: "плохо", lemma: "плохо", pos: "adverbio", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("mal", [lit("Когда холодно, плохо.", "Cuando hace frío, es malo."), lit("Это плохо.", "Esto es malo."), own("Он говорит плохо.", "Él habla mal.", "Predicativo impersonal o modo de acción; se opone a хорошо.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "ПОГОДА"), ru: "ПОГОДА", lemma: "погода", pos: "sustantivo", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("tiempo atmosférico (en mayúsculas, título)", [lit("ПОГОДА", "TIEMPO (encabezado del ejercicio)"), own("ПОГОДА — хорошая.", "El TIEMPO es bueno.", "La mayúscula procede del titular; la forma usual es погода.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "погода"), ru: "погода", lemma: "погода", pos: "sustantivo", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("tiempo, clima", [lit("погода молоко", "tiempo, leche (lista del ejercicio)"), lit("погода, слово, там.", "tiempo, palabra, allí."), own("Какая погода?", "¿Qué tiempo hace?", "Sustantivo femenino; suele combinarse con холодно/хорошо.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "подруга"), ru: "подруга", lemma: "подруга", pos: "sustantivo", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("amiga", [lit("урок подруга", "clase, amiga (lista del ejercicio)"), lit("Брат, подруга, стол, фото, стул, друг, дом, завод, парк, группа, окно,", "Hermano, amiga, mesa, foto, silla, amigo, casa, fábrica, parque, grupo, ventana…"), own("Это моя подруга.", "Ésta es mi amiga.", "Sustantivo femenino; se empareja con брат y друг.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "подруге"), ru: "подруге", lemma: "подруга", pos: "sustantivo", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("amiga (dativo)", [lit("Позвоните своему другу или подруге и узнайте, дома ли они.", "Llame a su amigo o a su amiga y averigüe si están en casa."), own("Подруге — спасибо.", "A la amiga, gracias.", "Dativo con el verbo «звонить».")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "покажите"), ru: "покажите", lemma: "показать", pos: "verbo", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("muestre, señale (imperativo)", [lit("Прочитайте текст и покажите на рисунках города и вещи.", "Lea el texto y señale en los dibujos las ciudades y los objetos."), own("Покажите карту!", "¡Muestre el mapa!", "Imperativo de cortesía; se usa con «на рисунках».")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "Покажите"), ru: "Покажите", lemma: "показать", pos: "verbo", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("muestre, señale (imperativo inicial)", [lit("Прочитайте диалоги. Покажите, о каком рисунке идёт речь.", "Lea los diálogos. Señale de qué dibujo se habla."), own("Покажите, кто это.", "Muestre quién es.", "Mayúscula por inicio de frase; mismo imperativo que en minúscula.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "поняли"), ru: "поняли", lemma: "понять", pos: "verbo", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("entendisteis, entendieron", [lit("Правильно ли вы поняли, что изображено на рисунке вашего друга?", "¿Habéis entendido bien lo que hay en el dibujo de vuestro amigo?"), own("Вы поняли вопрос?", "¿Entendisteis la pregunta?", "Pasado plural de «понять»; se construye con «что».")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "Послушайте"), ru: "Послушайте", lemma: "послушать", pos: "verbo", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("escuche, escuchad (imperativo)", [lit("а) Послушайте разговоры по телефону.", "Escuche las conversaciones por teléfono."), own("Послушайте звук!", "¡Escuche el sonido!", "Imperativo de cortesía que abre la actividad auditiva.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "Поставьте"), ru: "Поставьте", lemma: "поставить", pos: "verbo", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("ponga, coloque (imperativo)", [lit("Поставьте вопросы к выделенным словам.", "Ponga preguntas a las palabras resaltadas."), own("Поставьте ударение.", "Ponga el acento.", "Con «вопросы» significa formular; con «ударение», marcar.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "Правильно"), ru: "Правильно", lemma: "правильно", pos: "adverbio", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [
      s("correctamente", [lit("Правильно ли вы поняли, что изображено на рисунке вашего друга?", "¿Lo habéis entendido correctamente?"), own("Ответьте правильно.", "Conteste correctamente.", "Con mayúscula inicial en el enunciado del ejercicio.")]),
      s("¡Correcto! (confirmación)", [own("Правильно! Это кот.", "¡Correcto! Es el gato.", "Uso corroborativo del profesor; matiz añadido al texto.")]),
    ],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "Прочитайте"), ru: "Прочитайте", lemma: "прочитать", pos: "verbo", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("lea, lean (imperativo)", [lit("Прочитайте тексты и схематично нарисуйте в тетради то, о чём", "Lea los textos y dibuje esquemáticamente en el cuaderno lo que…"), lit("Прочитайте диалоги.", "Lea los diálogos."), own("Прочитайте слово.", "Lea la palabra.", "Imperativo de cortesía; aparece en casi todas las instrucciones.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "прочитали"), ru: "прочитали", lemma: "прочитать", pos: "verbo", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("leyeron, leísteis", [lit("прочитали в тексте.", "leyeron en el texto."), own("Мы прочитали текст.", "Leímos el texto.", "Pasado plural de «прочитать»; se refiere a la lectura previa.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "ра"), ru: "ра", lemma: "ра", pos: "sílaba", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("sílaba /ra/ con vibrante", [lit("ра", "ra: sílaba del ejercicio"), lit("ра - ар вра бар", "ra – ar vra bar: inversión de la sílaba"), own("ра - ар", "ra – ar: inversión de la sílaba.", "Abre la serie ра/ро/ру/ры.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "разговоры"), ru: "разговоры", lemma: "разговор", pos: "sustantivo", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("conversaciones", [lit("а) Послушайте разговоры по телефону.", "Escuche las conversaciones por teléfono."), own("Тут разговоры.", "Aquí están las conversaciones.", "Plural de разговор; las conversaciones son telefónicas en el capítulo.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "распределите"), ru: "распределите", lemma: "распределить", pos: "verbo", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("distribuya, clasifique (imperativo)", [lit("распределите слова", "distribuya las palabras…"), own("Распределите слова по моделям.", "Clasifique las palabras según los modelos.", "El complemento «по моделям» exige dativo; la segunda parte del enunciado está en la línea siguiente del PDF.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "рассказ"), ru: "рассказ", lemma: "рассказ", pos: "sustantivo", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("relato, cuento", [lit("сыр завтра рассказ [с]", "queso, mañana, relato [s]: ejercicio de lectura"), lit("страна, рассказ, Москва, урок, буква, город, папа, мама,", "país, relato, Moscú, clase, letra, ciudad, papá, mamá…"), own("Это рассказ.", "Esto es un relato.", "Sustantivo masculino; el capítulo trabaja la [s] final.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "речь"), ru: "речь", lemma: "речь", pos: "sustantivo", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [
      s("habla, intervención (en «идёт речь»)", [lit("Прочитайте диалоги. Покажите, о каком рисунке идёт речь.", "Lea los diálogos. Señale de qué dibujo se habla."), own("О ком идёт речь?", "¿De quién se habla?", "Expresión fija «идёт речь» = se habla de algo.")]),
      s("discurso, habla", [own("Его речь ясна.", "Su habla es clara.", "Matiz general de «речь» como capacidad de hablar; no es el uso del ejercicio.")]),
    ],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "рисунках"), ru: "рисунках", lemma: "рисунок", pos: "sustantivo", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("dibujos (locativo plural)", [lit("Уточните, что изображено на рисунках.", "Precisiones qué aparece dibujado en los dibujos."), own("На рисунках кот.", "En los dibujos hay un gato.", "Forma de «рисунок» tras «на».")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "рисунке"), ru: "рисунке", lemma: "рисунок", pos: "sustantivo", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("dibujo (locativo singular)", [lit("Правильно ли вы поняли, что изображено на рисунке вашего друга?", "¿Habéis entendido bien lo que hay en el dibujo de vuestro amigo?"), lit("Покажите, о каком рисунке идёт речь.", "Señale de qué dibujo se habla."), own("На рисунке окно.", "En el dibujo hay una ventana.", "Diferente de «рисунках» por el número.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "ро"), ru: "ро", lemma: "ро", pos: "sílaba", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("sílaba /ro/ con vibrante", [lit("ро", "ro: sílaba del ejercicio"), lit("ро - ор вро пар", "ro – or vro par: inversión de la sílaba"), own("ро - ор", "ro – or: inversión de la sílaba.", "Segunda vocal de la serie ра/ро/ру/ры.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "Рр"), ru: "Рр", lemma: "эр", pos: "letra", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("letra Р (nombre «эр»)", [lit("Кк Лл Мм Нн Оо Пп Рр Сс Тт Уу Фф", "Kk Ll Mm Nn Oo Pp Rr Ss Tt Uu Ff: fila del alfabeto"), lit("(ка) (эль) (эм) (эн) (о) (пэ) (эр) (эс) (тэ) (у) (эф)", "(ka) (el) (em) (en) (o) (pe) (er) (es) (te) (u) (ef): nombre «эр»"), own("Рр — буква эр.", "Rr es la letra erre.", "El capítulo introduce la letra y su nombre en la fila del alfabeto.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "РУ"), ru: "РУ", lemma: "ру", pos: "sílaba", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("sílaba /ru/ en mayúsculas", [lit("РУ", "RU: sílaba aislada del ejercicio"), lit("тру - РУ ДРУ рво ру - лу - ну", "tru – RU DRU rvo ru – lu – nu: ejercicio con vibrante"), own("РУ - УР", "RU – UR: inversión de la sílaba.", "Las mayúsculas destacan la sílaba dentro de la serie.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "ру"), ru: "ру", lemma: "ру", pos: "sílaba", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("sílaba /ru/ con vibrante", [lit("ру - ур вру дар", "ru – ur vru dar: inversión de la sílaba"), own("ру - ро", "ru – ro: cambio de vocal temática.", "Tercera vocal de la serie ра/ро/ру/ры.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "ры"), ru: "ры", lemma: "ры", pos: "sílaba", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("sílaba /ry/ con vibrante", [lit("ры", "ry: sílaba del ejercicio"), lit("ры - ыр вры тар", "ry – yr vry tar: inversión de la sílaba"), own("ры - ру", "ry – ru: cambio de vocal temática.", "Cierra la serie de vibrantes antes de «рыба».")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "рыба"), ru: "рыба", lemma: "рыба", pos: "sustantivo", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("pescado (animal / comida)", [lit("Там рыба и торт.", "Allí están el pescado y el pastel."), lit("рыба", "pescado (palabra suelta)"), own("Рыба тут.", "El pescado está aquí.", "Sustantivo femenino; se agrupa con суп, сыр y торт.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "своему"), ru: "своему", lemma: "свой", pos: "pronombre", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("su, propio (dativo masculino/neutro)", [lit("Позвоните своему другу или подруге и узнайте, дома ли они.", "Llame a su amigo o amiga y averigüe si están en casa."), own("Своему брату спасибо.", "Gracias a su propio hermano.", "Posesivo reflexivo que concuerda con el poseedor, no con el objeto.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "своим"), ru: "своим", lemma: "свой", pos: "pronombre", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("sus, propios (dativo/instrumental)", [lit("Задайте вопросы по образцу (а) своим друзьям.", "Formule preguntas siguiendo el modelo (a) a sus amigos."), own("Своим другом горжусь.", "Me siento orgulloso de mi amigo.", "El posesivo «свой» se refiere al sujeto de la acción.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "словам"), ru: "словам", lemma: "слово", pos: "sustantivo", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("palabras (dativo plural)", [lit("Поставьте вопросы к выделенным словам.", "Ponga preguntas a las palabras resaltadas."), own("К словам нужно ударение.", "Las palabras necesitan el acento.", "Dativo con la preposición «к».")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "слово"), ru: "слово", lemma: "слово", pos: "sustantivo", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [
      s("palabra", [lit("сын слово Москва Гфт]", "hijo, palabra, Moscú, «Gft]»"), lit("погода, слово, там.", "tiempo, palabra, allí."), own("Это слово.", "Esto es una palabra.", "Sustantivo neutro; el capítulo trabaja el alfabeto y las palabras.")]),
      s("promesa, palabra empeñada", [own("Дал слово.", "Dio su palabra.", "Matiz añadido: «дать слово» = prometer.")]),
    ],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "собака"), ru: "собака", lemma: "собака", pos: "sustantivo", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("perro", [lit("— Это собака.", "— Éste es el perro."), lit("— Да, это собака.", "— Sí, es el perro."), own("Собака тут.", "El perro está aquí.", "Sustantivo femenino animado; se contrasta con кот.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "собйка"), ru: "собйка", lemma: "собака", pos: "sustantivo", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("perro (forma corrupta del OCR)", [lit("Это кот и собака. Там собйка.", "Éste es el gato y el perro. Allí está el perro."), own("собйка — это собака.", "«Sobjka» es собака.", "La «а» del PDF fue leída como «й»; se conserva la forma literal del inventario.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "сок"), ru: "сок", lemma: "сок", pos: "sustantivo", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("zumo", [lit("Тут суп, сок и сыр.", "Aquí están la sopa, el zumo y el queso."), lit("сок сумка страна автобус", "zumo, bolsa, país, autobús"), own("Сок тут.", "El zumo está aquí.", "Sustantivo masculino; siempre aparece con comida.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "Спасибо"), ru: "Спасибо", lemma: "спасибо", pos: "fórmula", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("gracias (fórmula en inicio de frase)", [lit("— Спасибо!", "— ¡Gracias!"), lit("Спасибо!", "¡Gracias!"), own("Спасибо за урок!", "¡Gracias por la clase!", "Fórmula de cortesía; con mayúscula por comenzar la intervención.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "спасибо"), ru: "спасибо", lemma: "спасибо", pos: "fórmula", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("gracias", [lit("завтра, когда, мало, много, плохо, холодно, спасибо, утром.", "mañana, cuándo, poco, mucho, mal, frío, gracias, por la mañana."), own("Спасибо, Йра!", "Gracias, Yra!", "Forma en minúscula dentro de la lista de palabras del dictado.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "стол"), ru: "стол", lemma: "стол", pos: "sustantivo", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [
      s("mesa", [lit("Это стол. Тут суп, сок и сыр.", "Ésta es la mesa. Aquí están la sopa, el zumo y el queso."), lit("стол", "mesa (palabra suelta)"), own("Стол тут.", "La mesa está aquí.", "Sustantivo masculino inanimado; aparece con стул.")]),
      s("comida, sustento", [own("Хороший стол.", "Buena comida / buena mesa.", "Matiz figurado añadido; no es el uso del capítulo.")]),
    ],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "страна"), ru: "страна", lemma: "страна", pos: "sustantivo", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("país", [lit("сок сумка страна автобус", "zumo, bolsa, país, autobús"), lit("страна, рассказ, Москва, урок, буква, город, папа, мама,", "país, relato, Moscú, clase, letra, ciudad, papá, mamá…"), own("Это страна.", "Esto es un país.", "Sustantivo femenino; se agrupa con город.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "стул"), ru: "стул", lemma: "стул", pos: "sustantivo", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("silla", [lit("В от стул. Тут сум ка.", "Mira la silla. Aquí está la bolsa."), lit("стул", "silla (palabra suelta)"), own("Стул тут.", "La silla está aquí.", "Sustantivo masculino inanimado; se empareja con стол.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "сум"), ru: "сум", lemma: "сумка", pos: "sustantivo", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("fragmento «сум» de «сумка»", [lit("В от стул. Тут сум ка.", "Mira la silla. Aquí está la «сум ка»."), own("сум + ка = сумка", "«sum» + «ka» = bolsa.", "El PDF parte la palabra; se reconstruye como сумка.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "сумка"), ru: "сумка", lemma: "сумка", pos: "sustantivo", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("bolsa", [lit("сок сумка страна автобус", "zumo, bolsa, país, autobús"), lit("сумка", "bolsa (palabra suelta)"), own("Сумка тут.", "La bolsa está aquí.", "Sustantivo femenino; también aparece partida como «сум ка».")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "суп"), ru: "суп", lemma: "суп", pos: "sustantivo", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("sopa", [lit("суп [фт] завод [т]", "sopa [ft], fábrica [t]: transcripción del ejercicio"), lit("Тут суп, сок и сыр.", "Aquí están la sopa, el zumo y el queso."), own("Суп тут.", "La sopa está aquí.", "Sustantivo masculino; se agrupa con сок y сыр.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "схематично"), ru: "схематично", lemma: "схематично", pos: "adverbio", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("esquemáticamente", [lit("Прочитайте тексты и схематично нарисуйте в тетради то, о чём", "Lea los textos y dibuje esquemáticamente en el cuaderno lo que…"), own("Нарисуйте схематично.", "Dibuje esquemáticamente.", "Adverbio de modo; matiza el imperativo «нарисуйте».")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "сын"), ru: "сын", lemma: "сын", pos: "sustantivo", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("hijo", [lit("сын слово Москва Гфт]", "hijo, palabra, Moscú, «Gft]»"), lit("сын, собака, кот, банк, автобус, рассказ, сумка, сыр, торт, вода.", "hijo, perro, gato, banco, autobús, relato, bolsa, queso, pastel, agua."), own("Это сын.", "Éste es el hijo.", "Sustantivo masculino animado; se incluye en la lista de la familia.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "сыр"), ru: "сыр", lemma: "сыр", pos: "sustantivo", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("queso", [lit("сыр завтра рассказ [с]", "queso, mañana, relato [s]"), lit("Тут суп, сок и сыр.", "Aquí están la sopa, el zumo y el queso."), own("Сыр тут.", "El queso está aquí.", "Sustantivo masculino; aparece en el ejercicio de la с.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "тар"), ru: "тар", lemma: "тар", pos: "sílaba", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("sílaba /tar/ del ejercicio", [lit("ры - ыр вры тар", "ry – yr vry tar: inversión de la sílaba"), own("тар - рат", "tar – rat: inversión de la sílaba.", "Última sílaba de la serie ра/ро/ру/ры.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "текст"), ru: "текст", lemma: "текст", pos: "sustantivo", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("texto", [lit("Прочитайте текст и покажите на рисунках города и вещи.", "Lea el texto y señale en los dibujos las ciudades y los objetos."), own("Это текст.", "Esto es un texto.", "Sustantivo masculino; se distingue de «тексте» y «тексты» por el caso.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "тексте"), ru: "тексте", lemma: "текст", pos: "sustantivo", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("texto (locativo)", [lit("прочитали в тексте.", "leyeron en el texto."), own("В тексте слово «кот».", "En el texto aparece la palabra «gato».", "Forma de «текст» con la preposición «в».")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "тексты"), ru: "тексты", lemma: "текст", pos: "sustantivo", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("textos (plural)", [lit("Прочитайте тексты и схематично нарисуйте в тетради то, о чём", "Lea los textos y dibuje esquemáticamente en el cuaderno lo que…"), own("Тут тексты.", "Aquí están los textos.", "Plural nominativo/acusativo de «текст».")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "телефону"), ru: "телефону", lemma: "телефон", pos: "sustantivo", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("teléfono (dativo)", [lit("а) Послушайте разговоры по телефону.", "Escuche las conversaciones por teléfono."), own("По телефону Йра.", "Por teléfono habla Yra.", "Dativo con la preposición «по».")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "тетради"), ru: "тетради", lemma: "тетрадь", pos: "sustantivo", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("cuaderno (locativo)", [lit("Прочитайте тексты и схематично нарисуйте в тетради то, о чём", "Lea los textos y dibuje esquemáticamente en el cuaderno lo que…"), own("В тетради слова.", "En el cuaderno están las palabras.", "Sustantivo femenino en locativo; el mapa ya aparecía en el capítulo 1.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "торт"), ru: "торт", lemma: "торт", pos: "sustantivo", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("pastel, tarta", [lit("Там рыба и торт.", "Allí están el pescado y el pastel."), lit("торт", "pastel (palabra suelta)"), own("Торт тут.", "El pastel está aquí.", "Sustantivo masculino; se agrupa con рыба y сыр.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "уз"), ru: "уз", lemma: "уз", pos: "sílaba", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("sílaba /uz/ del ejercicio", [lit("зу - уз [ус]", "zu – uz [us]: inversión de la sílaba"), own("уз - зу", "uz – zu: inversión de la sílaba.", "Serie за/зо/зу/зы leída al revés.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "ук"), ru: "ук", lemma: "ук", pos: "sílaba", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("sílaba /uk/ del ejercicio", [lit("ку ку - ук лук", "ku ku – uk luk: inversión de la sílaba"), own("ук - ку", "uk – ku: inversión de la sílaba.", "Precede a «лук» en el ejercicio de lectura.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "ур"), ru: "ур", lemma: "ур", pos: "sílaba", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("sílaba /ur/ del ejercicio", [lit("ру - ур вру дар", "ru – ur vru dar: inversión de la sílaba"), own("ур - ру", "ur – ru: inversión de la sílaba.", "Serie ра/ро/ру/ры en orden inverso.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "урок"), ru: "урок", lemma: "урок", pos: "sustantivo", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [
      s("clase, lección", [lit("Это урок. Вот группа.", "Esto es una clase. Miren el grupo."), lit("Да, урок завтра утром.", "Sí, la clase es mañana por la mañana."), own("Урок тут.", "La clase está aquí.", "Sustantivo masculino; se pregunta con «когда».")]),
      s("unidad del libro", [own("Урок 2 — второй.", "La unidad 2 es la segunda.", "Matiz editorial: el capítulo mismo se llama «Урок 2».")]),
    ],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "Урок"), ru: "Урок", lemma: "урок", pos: "sustantivo", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("clase (inicio de frase)", [lit("— Урок утром?", "— ¿La clase es por la mañana?"), lit("Урок утром. Завтрак утром.", "La clase es por la mañana. El desayuno es por la mañana."), own("Урок завтра.", "La clase es mañana.", "Mayúscula inicial del diálogo; mismo sentido que «урок».")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "Уточните"), ru: "Уточните", lemma: "уточнить", pos: "verbo", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("precise, aclare (imperativo)", [lit("Уточните, что изображено на рисунках.", "Precisiones qué aparece en los dibujos."), lit("Уточните.", "Precise.", "Forma aislada en el apartado б) del ejercicio 6."), own("Уточните имя.", "Aclare el nombre.", "Imperativo de cortesía para pedir más información.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "утром"), ru: "утром", lemma: "утро", pos: "adverbio", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("por la mañana", [lit("утром", "por la mañana (palabra suelta)"), lit("Да, урок завтра утром.", "Sí, la clase es mañana por la mañana."), lit("Да, завтрак утром.", "Sí, el desayuno es por la mañana."), own("Утром холодно.", "Por la mañana hace frío.", "Adverbio temporal; el capítulo lo empareja con «завтра».")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "Утром"), ru: "Утром", lemma: "утро", pos: "adverbio", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("por la mañana (inicio de frase)", [lit("Утром холодно!", "¡Por la mañana hace frío!"), lit("— Утром.", "— Por la mañana."), own("Утром завтрак.", "El desayuno es por la mañana.", "La mayúscula es inicial, no cambia el sentido.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "Ух"), ru: "Ух", lemma: "ух", pos: "fórmula", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("¡uf!, ¡ay! (reacción)", [lit("Ух", "«Uj»: sílaba/interjección del ejercicio con х"), own("Ух, как холодно!", "¡Uf, qué frío hace!", "El PDF la usa como material fonético; se añade el valor interjectivo.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "фотографии"), ru: "фотографии", lemma: "фотография", pos: "sustantivo", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("fotografías (plural/genitivo singular)", [lit("Используйте рисунки или фотографии.", "Use dibujos o fotografías."), own("Фотографии тут.", "Las fotografías están aquí.", "Plural de фотография; se alterna con рисунки.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "хо"), ru: "хо", lemma: "хо", pos: "sílaba", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("sílaba /xo/", [lit("хо хо - ох", "jo jo – oj: inversión de la sílaba"), lit("и - хо", "i – jo: ejercicio con la vocal и"), own("хо - ох", "jo – oj: inversión de la sílaba.", "Serie ха/хо/ху con la consonante х.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "Холодно"), ru: "Холодно", lemma: "холодно", pos: "adverbio", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("¡hace frío! (predicativo con mayúscula)", [lit("Холодно! [холодна]", "¡Hace frío! [jolódna]: transcripción del ejercicio"), own("Холодно! Это плохо.", "¡Hace frío! Esto es malo.", "Con signos de exclamación funciona como reacción al tiempo atmosférico.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "холодно"), ru: "холодно", lemma: "холодно", pos: "adverbio", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [
      s("hace frío", [lit("Когда холодно, плохо.", "Cuando hace frío, es malo."), lit("Завтра утром холодно.", "Mañana por la mañana hace frío."), own("Тут холодно.", "Aquí hace frío.", "Predicativo impersonal; no concuerda con un sustantivo.")]),
      s("fríamente, con frialdad", [own("Он холодно ответил.", "Él respondió fríamente.", "Matiz de manera añadido; en el libro es sólo el tiempo atmosférico.")]),
    ],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "ху"), ru: "ху", lemma: "ху", pos: "sílaba", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("sílaba /xu/", [lit("и - ху", "i – ju: ejercicio con la vocal и"), lit("ху ХУ", "ju JU: forma minúscula y mayúscula en el ejercicio"), own("ху - ух", "ju – uj: inversión de la sílaba.", "Tercera sílaba de la serie ха/хо/ху.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "ХУ"), ru: "ХУ", lemma: "ху", pos: "sílaba", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("sílaba /xu/ en mayúsculas", [lit("ху ХУ", "ju JU: la misma sílaba en dos grafías"), own("ХУ - УХ", "JU – UJ: inversión en mayúsculas.", "Las mayúsculas destacan la sílaba dentro de la serie.")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "что"), ru: "что", lemma: "что", pos: "pronombre", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [
      s("qué (interrogativo)", [lit("Уточните, что изображено на рисунках.", "Precisiones qué aparece dibujado en los dibujos."), own("Что это?", "¿Qué es esto?", "Pronombre interrogativo para cosas; se opone a «кто».")]),
      s("que (conjunción completiva)", [own("Я знаю, что это карта.", "Sé que esto es un mapa.", "Uso conjuntivo añadido; en el capítulo aparece tras «уточните».")]),
    ],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "чём"), ru: "чём", lemma: "что", pos: "pronombre", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("qué (locativo de «что»)", [lit("то, о чём", "esto, de lo que…"), own("О чём вопрос?", "¿Sobre qué es la pregunta?", "Forma de «что» con la preposición «о».")])],
    relatedTo: REL,
  },
  {
    id: vocabId("A1", 2, "ыр"), ru: "ыр", lemma: "ыр", pos: "sílaba", level: "A1", book: "Дорога в Россию 1", chapter: 2,
    senses: [s("sílaba /yr/ del ejercicio", [lit("ры - ыр вры тар", "ry – yr vry tar: inversión de la sílaba"), own("ыр - ры", "yr – ry: inversión de la sílaba.", "Cierra la serie de vibrantes del ejercicio.")])],
    relatedTo: REL,
  },
];
