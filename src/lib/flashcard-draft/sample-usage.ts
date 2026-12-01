import type { DraftUsage } from "./types";

function note(
  forms: string[],
  withWords: string[],
  es: string,
  en: string
): DraftUsage {
  return { forms, with: withWords, es, en };
}

/**
 * Muestra de calibración: al menos dos tarjetas por etiqueta gramatical del
 * piloto, salvo las fonéticas (letras y sílabas), que no generan tarjetas.
 * Las notas de pronombres tienen su propia tabla y prevalecen.
 * La clave es la forma literal en minúsculas; `ё` y `е` se mantienen distintos.
 */
export const SAMPLE_USAGE: Record<string, DraftUsage> = {
  // Sustantivos
  дом: note(
    ["дом", "дома", "дому", "домом", "о доме"],
    ["быть (presente omitido)", "это"],
    "Sustantivo masculino inanimado. En presente con «быть» se omite «есть»: «Это дом». El genitivo es дома, el dativo дому y el locativo о доме.",
    "Inanimate masculine noun. In the present with «быть», «есть» is omitted: «Это дом». The genitive is дома, the dative дому and the locative о доме."
  ),
  вода: note(
    ["вода", "воды", "воде", "воду", "водой", "о воде"],
    ["быть (presente omitido)", "пить"],
    "Sustantivo femenino. Concuerda en femenino: «Это вода». El acusativo es воду y el instrumental водой; no use el masculino *вод.",
    "Feminine noun. It agrees in the feminine: «Это вода». The accusative is воду and the instrumental водой; do not use the masculine *вод."
  ),
  анна: note(
    ["Анна", "Анны", "Анне", "Анну", "Анной", "об Анне"],
    ["быть (presente omitido)", "здравствуй"],
    "Nombre propio femenino: se declina como un sustantivo, no es invariable. En presente sin «есть»: «Анна дома?». También aparece en saludos: «Здравствуй, Анна!».",
    "Feminine proper name: it declines like a noun, it is not invariable. In the present, «есть» is omitted: «Анна дома?». It also appears in greetings: «Здравствуй, Анна!»."
  ),

  // Verbos
  был: note(
    ["был (m)", "была (f)", "было (n)", "были (pl)"],
    ["sujeto en nominativo", "дома"],
    "Pasado imperfectivo de «быть»: a diferencia del presente, aquí sí se expresa la cópula. Concuerda con el sujeto: «Он был дома», «Она была дома».",
    "Imperfective past of «быть»: unlike the present, the copula is expressed here. It agrees with the subject: «Он был дома», «Она была дома»."
  ),
  задайте: note(
    ["задайте", "задай", "задать"],
    ["вопросы", "друг другу"],
    "Imperativo de cortesía (или plural) del perfectivo «задать». Se usa para pedir a varias personas o a una con tratamiento formal: «задайте друг другу вопросы».",
    "Polite (or plural) imperative of the perfective «задать». It addresses several people or one person formally: «задайте друг другу вопросы»."
  ),
  дам: note(
    ["дам", "дашь", "даст", "дадим", "дадите", "дадут"],
    ["кому (dativo)", "фото", "лампу"],
    "Futuro simple del perfectivo «дать», 1.ª persona del singular. Exige dativo para el destinatario: «Я дам вам фото». El infinitivo es дать, no дам.",
    "Simple future of the perfective «дать», first-person singular. It requires the dative for the recipient: «Я дам вам фото». The infinitive is дать, not дам."
  ),

  // Adjetivos
  первый: note(
    ["первый (m)", "первая (f)", "первое (n)", "первые (pl)"],
    ["урок", "sustantivo (concuerda)"],
    "Ordinal «primero». Concuerda en género, número y caso con el sustantivo: «Первый урок». Sus formas son первый, первая, первое, первые.",
    "Ordinal «first». It agrees with the noun in gender, number and case: «Первый урок». Its forms are первый, первая, первое, первые."
  ),
  мягкий: note(
    ["мягкий (m)", "мягкая (f)", "мягкое (n)", "мягкие (pl)"],
    ["знак", "sustantivo (concuerda)"],
    "Adjetivo «blando/suave». En «мягкий знак» forma el nombre del signo; concuerda con él en masculino. Las formas son мягкий, мягкая, мягкое, мягкие.",
    "Adjective «soft». In «мягкий знак» it names the sign and agrees with it in the masculine. Its forms are мягкий, мягкая, мягкое, мягкие."
  ),
  второй: note(
    ["второй (m)", "вторая (f)", "второе (n)", "вторые (pl)"],
    ["урок", "sustantivo (concuerda)"],
    "Ordinal «segundo». Concuerda con el sustantivo: «Это второй урок». Se opone a «первый» y sigue la misma serie de formas.",
    "Ordinal «second». It agrees with the noun: «Это второй урок». It contrasts with «первый» and follows the same set of forms."
  ),

  // Preposiciones
  на: note(
    ["на + acusativo", "на + preposicional"],
    ["посмотреть", "быть", "смотреть"],
    "Con «на», el caso decide el sentido: dirección → acusativo; lugar → preposicional. Primero identifica si la acción lleva hacia algo o si algo ya está en un sitio.",
    "With «на», the case decides the meaning: direction → accusative; place → locative. First ask whether the action moves towards something or something is already somewhere."
  ),
  от: note(
    ["от + genitivo"],
    ["идти", "быть", "письмо"],
    "Preposición de origen o separación, siempre con genitivo: «От дома до лампы», «письмо от Анны». No admite acusativo.",
    "Preposition of origin or separation, always with the genitive: «От дома до лампы», «письмо от Анны». It never takes the accusative."
  ),
  из: note(
    ["из + genitivo"],
    ["быть", "брать"],
    "Preposición de procedencia, siempre con genitivo: «Я из Москвы», «слова из задания». Se distingue de «от»: из indica origen de un lugar o conjunto.",
    "Preposition of provenance, always with the genitive: «Я из Москвы», «слова из задания». It differs from «от»: из marks origin from a place or a set."
  ),

  // Conjunción
  или: note(
    ["или"],
    ["рисунки или фотографии", "друг или подруга"],
    "Conjunción disyuntiva «o». Une dos opciones y no varía: «рисунки или фотографии». No debe confundirse con la partícula «ли».",
    "Disjunctive conjunction «or». It links two alternatives and never changes: «рисунки или фотографии». Do not confuse it with the particle «ли»."
  ),

  // Adverbios
  тут: note(
    ["тут", "здесь"],
    ["быть (presente omitido)"],
    "Adverbio de lugar «aquí», cerca del hablante. Es sinónimo coloquial de «здесь» y no declina: «Тут папа?».",
    "Place adverb «here», close to the speaker. It is the colloquial synonym of «здесь» and does not decline: «Тут папа?»."
  ),
  там: note(
    ["там", "вон"],
    ["быть (presente omitido)"],
    "Adverbio de lugar «allí», lejos del hablante. «Там дом?»; «вон» indica además mayor distancia. No varía.",
    "Place adverb «there», away from the speaker. «Там дом?»; «вон» also marks greater distance. It never changes."
  ),
  завтра: note(
    ["завтра", "завтра утром"],
    ["урок", "быть"],
    "Adverbio de tiempo «mañana»: no declina ni cambia de género. Puede combinarse con otra expresión temporal: «урок завтра утром».",
    "Time adverb «tomorrow»: it does not decline or change for gender. It can combine with another time expression: «урок завтра утром»."
  ),

  // Partículas
  вот: note(
    ["вот", "Вот + sustantivo"],
    ["это", "быть (presente omitido)"],
    "Partícula presentativa «he aquí / aquí está». Señala algo que se muestra: «Вот вода». No es lo mismo que el adverbio «тут».",
    "Presentative particle «here is / here you are». It points at something being shown: «Вот вода». It differs from the adverb «тут»."
  ),
  ли: note(
    ["ли", "дома ли Антон"],
    ["узнать", "спросить"],
    "Partícula interrogativa de pregunta indirecta. Va detrás de la palabra que se pregunta: «узнайте, дома ли Антон». No es la conjunción «или».",
    "Interrogative particle for indirect questions. It follows the word being asked about: «узнайте, дома ли Антон». It is not the conjunction «или»."
  ),
  же: note(
    ["же", "тот же", "тот же самый"],
    ["тот", "сам"],
    "Partícula de identidad o énfasis: «в одном и том же месте». Refuerza que se trata exactamente del mismo elemento, no de otro.",
    "Particle of identity or emphasis: «в одном и том же месте». It stresses that it is exactly the same item, not a different one."
  ),

  // Interjección
  алло: note(
    ["Алло!", "Алло, кто это?"],
    ["responder al teléfono"],
    "Interjección telefónica: se dice al responder, antes de presentarse o de preguntar quién llama. Es invariable.",
    "Telephone interjection: it is said when answering, before introducing oneself or asking who is calling. It is invariable."
  ),

  // Fórmulas fijas
  спасибо: note(
    ["Спасибо!", "Спасибо за урок."],
    ["за + acusativo", "пожалуйста"],
    "Fórmula invariable de agradecimiento. Con «за» + acusativo expresa el motivo: «Спасибо за урок». La respuesta habitual es «пожалуйста».",
    "Invariable thank-you formula. With «за» + accusative it gives the reason: «Спасибо за урок». The usual reply is «пожалуйста»."
  ),
  пожалуйста: note(
    ["Пожалуйста.", "— Можно? — Пожалуйста."],
    ["за + acusativo", "спасибо"],
    "Fórmula con tres usos: responder a un permiso («adelante»), responder a las gracias («de nada») o acompañar una petición («por favor»). No varía.",
    "Formula with three uses: granting permission («go ahead»), replying to thanks («you're welcome») or softening a request («please»). It does not change."
  ),
  здравствуй: note(
    ["Здравствуй!", "Здравствуйте!"],
    ["кто", "имя"],
    "Saludo inicial en trato informal; «здравствуйте» es la variante formal o plural. Puede ir seguido del nombre: «Здравствуй, Антон!».",
    "Opening greeting in informal address; «здравствуйте» is the formal or plural variant. It can be followed by a name: «Здравствуй, Антон!»."
  ),
};
