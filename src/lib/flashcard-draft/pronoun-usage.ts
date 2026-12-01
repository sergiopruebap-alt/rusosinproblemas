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
 * Nota de uso para cada forma pronominal del piloto. La clave es la forma
 * literal en minúsculas; `ё` y `е` se mantienen distintos.
 * Las cuatro notas ya redactadas en los archivos de capítulo (кто, это, мой,
 * себе) tienen prioridad sobre esta tabla.
 */
export const PRONOUN_USAGE: Record<string, DraftUsage> = {
  вам: note(
    ["вам (dativo)", "Вам (inicio de frase)"],
    ["позвонить вам", "сказать вам", "дать вам"],
    "Dativo de «вы»: marca a la persona a la que se dirige la acción. «Вам позвонили» = les llamaron. El paradigma cerrado es вы, вас, вам, вами, о вас.",
    "Dative of «вы»: marks the person the action is addressed to. «Вам позвонили» = they called you. The closed paradigm is вы, вас, вам, вами, о вас."
  ),
  вы: note(
    ["вы (sujeto)", "Вы (inicio de frase)"],
    ["быть (presente omitido)", "здравствуйте"],
    "Nominativo de cortesía o de plural. En presente con «быть» se omite «есть»: «Вы дома?» = ¿están/está en casa? Sus demás formas son вас, вам, вами, о вас.",
    "Nominative of polite address or plural. In the present with «быть», «есть» is omitted: «Вы дома?» = are you at home? Its other forms are вас, вам, вами, о вас."
  ),
  где: note(
    ["Где + sustantivo", "Где + verbo"],
    ["быть (presente omitido)", "находиться"],
    "Interrogativo de lugar: no varía ni declina. En presente no se añade «есть»: «Где дом?». Se distingue de «куда», que pregunta por dirección.",
    "Place interrogative: it never changes or declines. In the present, «есть» is omitted: «Где дом?». It differs from «куда», which asks about direction."
  ),
  какие: note(
    ["какой (m)", "какая (f)", "какое (n)", "какие (pl)"],
    ["sustantivo (concuerda)", "быть (presente omitido)"],
    "Interrogativo-adjetivo en plural: concuerda en género y número con el sustantivo. «Какие вопросы?» = ¿qué preguntas? Solo existen estas cuatro formas.",
    "Interrogative adjective in the plural: it agrees with the noun in gender and number. «Какие вопросы?» = what questions? Only these four forms exist."
  ),
  мы: note(
    ["мы (sujeto)", "нас (objeto/genitivo)", "нам (dativo)", "нами (instrumental)", "о нас"],
    ["быть (presente omitido)"],
    "Pronombre personal de 1.ª persona del plural. Como sujeto «мы»; en presente se omite «есть»: «Мы тут». El resto de casos son нас, нам, нами, о нас.",
    "First-person plural personal pronoun. As subject «мы»; in the present «есть» is omitted: «Мы тут». The other cases are нас, нам, нами, о нас."
  ),
  он: note(
    ["он (nominativo)", "его (genitivo/acusativo)", "ему (dativo)", "ним (instrumental)", "о нём"],
    ["быть (presente omitido)"],
    "3.ª persona del singular masculino. En presente sin «есть»: «Он дома». Tras preposición aparece «него» o «ним», nunca «он».",
    "Third-person singular masculine. In the present, «есть» is omitted: «Он дома». After a preposition it becomes «него» or «ним», never «он»."
  ),
  она: note(
    ["она (nominativo)", "её (genitivo/acusativo)", "ей (dativo)", "ней (instrumental)", "о ней"],
    ["быть (presente omitido)"],
    "3.ª persona del singular femenino. En presente sin «есть»: «Она тут». Las formas son она, её, ей, ней, о ней.",
    "Third-person singular feminine. In the present, «есть» is omitted: «Она тут». Its forms are она, её, ей, ней, о ней."
  ),
  ты: note(
    ["ты (nominativo)", "тебя (genitivo/acusativo)", "тебе (dativo)", "тобой (instrumental)", "о тебе"],
    ["быть (presente omitido)"],
    "2.ª persona del singular en trato informal: «Ты дома?». El paradigma es ты, тебя, тебе, тобой, о тебе; no se mezcla con el cortés «вы».",
    "Second-person singular in informal address: «Ты дома?». The paradigm is ты, тебя, тебе, тобой, о тебе; it is not mixed with the polite «вы»."
  ),
  что: note(
    ["Что это?", "Что + verbo", "что (conjunción completiva)"],
    ["быть (presente omitido)", "знать", "говорить"],
    "Interrogativo para cosas: «Что это?» sin «есть» en presente. Tras verbos como «знать» o «говорить» se convierte en conjunción: «Я знаю, что это карта». Para personas se pregunta con «кто».",
    "Interrogative for things: «Что это?» with no «есть» in the present. After verbs such as «знать» or «говорить» it becomes a conjunction: «Я знаю, что это карта». For people, ask with «кто»."
  ),
  эти: note(
    ["этот (m)", "эта (f)", "это (n)", "эти (pl)"],
    ["sustantivo (concuerda)"],
    "Demostrativo «este/estos»: concuerda en género y número con el sustantivo. «Эти» es el plural; las únicas formas son этот, эта, это, эти.",
    "Demonstrative «this/these»: it agrees with the noun in gender and number. «Эти» is the plural; the only forms are этот, эта, это, эти."
  ),
  вас: note(
    ["вас (acusativo/genitivo)", "Вас (inicio de frase)"],
    ["звать", "видеть", "нет"],
    "Acusativo-genitivo de «вы». En «Как вас зовут?» es acusativo; en «Вас тут нет» es genitivo tras «нет». El sujeto es «вы» y el dativo «вам».",
    "Accusative-genitive of «вы». In «Как вас зовут?» it is accusative; in «Вас тут нет» it is genitive after «нет». The subject is «вы» and the dative «вам»."
  ),
  вашего: note(
    ["ваш (m)", "ваша (f)", "ваше (n)", "ваши (pl)", "вашего (genitivo m/n)"],
    ["sustantivo (concuerda)"],
    "Genitivo masculino/neutro del posesivo «ваш»: «вашего друга» = de su amigo. Concuerda con el sustantivo; el paradigma es ваш, ваша, ваше, ваши.",
    "Masculine/neuter genitive of the possessive «ваш»: «вашего друга» = your friend's. It agrees with the noun; the paradigm is ваш, ваша, ваше, ваши."
  ),
  какой: note(
    ["какой (m)", "какая (f)", "какое (n)", "какие (pl)"],
    ["sustantivo (concuerda)"],
    "Interrogativo-adjetivo masculino: concuerda con el sustantivo al que pregunta. «На какой вопрос?» = ¿a qué pregunta? Las formas cerradas son cuatro.",
    "Masculine interrogative adjective: it agrees with the noun it asks about. «На какой вопрос?» = to which question? There are exactly four forms."
  ),
  каком: note(
    ["каком (preposicional m/n)", "какой", "какая", "какое", "какие"],
    ["о", "на", "идти речь"],
    "Preposicional de «какой», siempre detrás de «о» o «на»: «о каком рисунке?». El nominativo es «какой» y el plural «какие».",
    "Locative of «какой», always after «о» or «на»: «о каком рисунке?». The nominative is «какой» and the plural «какие»."
  ),
  них: note(
    ["них", "они", "их", "им", "ними", "о них"],
    ["в", "о", "на"],
    "Forma de «они» que aparece solo tras preposición: «в них», «о них». La н- inicial se añade después de в/о/на; como sujeto se usa «они».",
    "A form of «они» found only after a preposition: «в них», «о них». The initial н- is added after в/о/на; as subject use «они»."
  ),
  они: note(
    ["они (sujeto)", "их (objeto/genitivo)", "им (dativo)", "ними (instrumental)", "о них"],
    ["быть (presente omitido)"],
    "3.ª persona del plural. En presente sin «есть»: «Они дома». Los demás casos son их, им, ними, о них.",
    "Third-person plural. In the present, «есть» is omitted: «Они дома». The other cases are их, им, ними, о них."
  ),
  оно: note(
    ["оно (nominativo neutro)", "его", "ему", "ним", "о нём"],
    ["быть (presente omitido)"],
    "Neutro de 3.ª persona del singular: «Оно тут». No se aplica a personas y concuerda con sustantivos neutros como «молоко».",
    "Neuter third-person singular: «Оно тут». It does not refer to people and agrees with neuter nouns such as «молоко»."
  ),
  своему: note(
    ["свой (m)", "своя (f)", "своё (n)", "свои (pl)", "своему (dativo m/n)"],
    ["звонить", "дарить", "sustantivo (concuerda)"],
    "Dativo masculino/neutro del posesivo reflexivo «свой»: «своему другу» = a su propio amigo. Siempre remite al sujeto de la frase.",
    "Masculine/neuter dative of the reflexive possessive «свой»: «своему другу» = to his own friend. It always refers back to the subject."
  ),
  своим: note(
    ["свой", "своя", "своё", "свои", "своим (dativo/instrumental)"],
    ["задавать вопросы", "гордиться"],
    "Dativo o instrumental de «свой», según exija el verbo: «своим друзьям» (dativo), «своим другом» (instrumental). Concuerda con el sustantivo.",
    "Dative or instrumental of «свой», depending on the verb: «своим друзьям» (dative), «своим другом» (instrumental). It agrees with the noun."
  ),
  чём: note(
    ["что", "чего", "чему", "чем", "о чём"],
    ["о", "думать", "говорить"],
    "Preposicional de «что» y aparece prácticamente siempre con «о»: «о чём вопрос?». Para personas se dice «о ком», nunca «о чём».",
    "Locative of «что», almost always with «о»: «о чём вопрос?». For people say «о ком», never «о чём»."
  ),
  ваш: note(
    ["ваш (m)", "ваша (f)", "ваше (n)", "ваши (pl)"],
    ["sustantivo (concuerda)"],
    "Posesivo de «вы/usted» en masculino: «ваш город». Concuerda en género y número con lo poseído; las otras formas son ваша, ваше, ваши.",
    "Possessive of «вы/usted» in the masculine: «ваш город». It agrees in gender and number with what is owned; the other forms are ваша, ваше, ваши."
  ),
  ваша: note(
    ["ваш (m)", "ваша (f)", "ваше (n)", "ваши (pl)"],
    ["sustantivo (concuerda)"],
    "Posesivo de «вы/usted» en femenino: «ваша мама». Concuerda con el sustantivo; no cambia según la persona poseedora, sino según lo poseído.",
    "Possessive of «вы/usted» in the feminine: «ваша мама». It agrees with the noun; it changes with what is owned, not with the owner."
  ),
  ваше: note(
    ["ваш (m)", "ваша (f)", "ваше (n)", "ваши (pl)"],
    ["sustantivo (concuerda)"],
    "Posesivo de «вы/usted» en neutro: «ваше окно». Concuerda con sustantivos neutros; el plural es «ваши».",
    "Possessive of «вы/usted» in the neuter: «ваше окно». It agrees with neuter nouns; the plural is «ваши»."
  ),
  ваши: note(
    ["ваш (m)", "ваша (f)", "ваше (n)", "ваши (pl)"],
    ["sustantivo (concuerda)"],
    "Posesivo de «вы/usted» en plural: «ваши карандаши». Concuerda con el sustantivo plural, aunque se hable de una sola persona cortés.",
    "Possessive of «вы/usted» in the plural: «ваши карандаши». It agrees with the plural noun even when addressing one person politely."
  ),
  все: note(
    ["весь (m)", "вся (f)", "всё (n)", "все (pl)"],
    ["sustantivo (concuerda)", "быть (presente omitido)"],
    "Plural de «весь»: todos. Concuerda con el sustantivo («все слова») y también se usa con personas («Все дома?»). Solo cuatro formas.",
    "Plural of «весь»: all. It agrees with the noun («все слова») and is also used with people («Все дома?»). Only four forms."
  ),
  другим: note(
    ["другой (m)", "другая (f)", "другое (n)", "другие (pl)", "другим (dativo/instrumental)"],
    ["показывать", "давать", "отдавать"],
    "Dativo o instrumental de «другой»: «покажите другим» = muéstrenselo a otros. Concuerda en género y número con el sustantivo al que sustituye.",
    "Dative or instrumental of «другой»: «покажите другим» = show it to others. It agrees in gender and number with the noun it replaces."
  ),
  его: note(
    ["его (genitivo/acusativo)", "он", "ему", "ним", "о нём"],
    ["sustantivo (posesivo)", "видеть"],
    "Genitivo-acusativo de «он». Delante del sustantivo es posesivo invariable: «его комната». Tras preposición se escribe «него».",
    "Genitive-accusative of «он». Before a noun it is an invariable possessive: «его комната». After a preposition it is written «него»."
  ),
  её: note(
    ["её (genitivo/acusativo)", "она", "ей", "ней", "о ней"],
    ["sustantivo (posesivo)", "от"],
    "Genitivo-acusativo de «она». Posesivo invariable: «её мама». Con «от» indica origen: «письмо от неё». Conserva la ё.",
    "Genitive-accusative of «она». Invariable possessive: «её мама». With «от» it marks origin: «письмо от неё». The ё is kept."
  ),
  их: note(
    ["их (genitivo/acusativo)", "они", "им", "ними", "о них"],
    ["sustantivo (posesivo)", "показывать"],
    "Genitivo-acusativo de «они». Delante del sustantivo funciona como posesivo invariable: «их дом». Como objeto directo: «покажите их».",
    "Genitive-accusative of «они». Before a noun it works as an invariable possessive: «их дом». As a direct object: «покажите их»."
  ),
  которые: note(
    ["который (m)", "которая (f)", "которое (n)", "которые (pl)"],
    ["sustantivo (concuerda)", "verbo"],
    "Pronombre relativo plural: retoma un sustantivo anterior y concuerda con él («слова, которые вы знаете»). Las formas son который, которая, которое, которые.",
    "Plural relative pronoun: it refers back to a previous noun and agrees with it («слова, которые вы знаете»). The forms are который, которая, которое, которые."
  ),
  моя: note(
    ["мой (m)", "моя (f)", "моё (n)", "мои (pl)"],
    ["sustantivo (concuerda)", "быть (presente omitido)"],
    "Femenino del posesivo de «я»: «моя комната». Delante del sustantivo concuerda con él; sin sustantivo pasa a predicativo: «Эта шапка моя».",
    "Feminine of the possessive of «я»: «моя комната». Before the noun it agrees with it; with no noun it becomes predicative: «Эта шапка моя»."
  ),
  моё: note(
    ["мой (m)", "моя (f)", "моё (n)", "мои (pl)"],
    ["sustantivo (concuerda)", "быть (presente omitido)"],
    "Neutro del posesivo de «я»: «моё окно». Concuerda con sustantivos neutros y, sin sustantivo, funciona como predicativo: «Это моё».",
    "Neuter of the possessive of «я»: «моё окно». It agrees with neuter nouns and, with no noun, works as a predicative: «Это моё»."
  ),
  нас: note(
    ["нас (acusativo/genitivo)", "мы", "нам", "нами", "о нас"],
    ["быть (con negación)", "видеть"],
    "Acusativo-genitivo de «мы»: «Нас тут» (nosotros estamos aquí) y «нас нет» (no estamos). El sujeto es «мы» y el dativo «нам».",
    "Accusative-genitive of «мы»: «Нас тут» (we are here) and «нас нет» (we are not here). The subject is «мы» and the dative «нам»."
  ),
  наш: note(
    ["наш (m)", "наша (f)", "наше (n)", "наши (pl)"],
    ["sustantivo (concuerda)"],
    "Posesivo de «мы» en masculino: «наш дом». Concuerda con el sustantivo; las únicas formas son наш, наша, наше, наши.",
    "Possessive of «мы» in the masculine: «наш дом». It agrees with the noun; the only forms are наш, наша, наше, наши."
  ),
  наша: note(
    ["наш (m)", "наша (f)", "наше (n)", "наши (pl)"],
    ["sustantivo (concuerda)"],
    "Posesivo de «мы» en femenino: «наша комната». No indica el género de los poseedores, sino el del sustantivo poseído.",
    "Possessive of «мы» in the feminine: «наша комната». It reflects the gender of the noun owned, not of the owners."
  ),
  наше: note(
    ["наш (m)", "наша (f)", "наше (n)", "наши (pl)"],
    ["sustantivo (concuerda)"],
    "Posesivo de «мы» en neutro: «наше окно». Concuerda con sustantivos neutros; el plural correspondiente es «наши».",
    "Possessive of «мы» in the neuter: «наше окно». It agrees with neuter nouns; the matching plural is «наши»."
  ),
  свои: note(
    ["свой (m)", "своя (f)", "своё (n)", "свои (pl)"],
    ["сделать", "показывать", "sustantivo (concuerda)"],
    "Plural del posesivo reflexivo «свой»: «свои рисунки» = sus propios dibujos. Se refiere al sujeto, no a otra persona; en 1.ª persona equivale a «мои».",
    "Plural of the reflexive possessive «свой»: «свои рисунки» = their own drawings. It refers to the subject, not to someone else; in the first person it equals «мои»."
  ),
  свою: note(
    ["свой (m)", "своя (f)", "своё (n)", "свои (pl)", "свою (acusativo f)"],
    ["показывать", "существительное (concuerda)"],
    "Acusativo femenino del posesivo reflexivo «свой»: «свою страну». Concuerda con el sustantivo y se refiere al sujeto: «Я показываю свою страну».",
    "Feminine accusative of the reflexive possessive «свой»: «свою страну». It agrees with the noun and refers to the subject: «Я показываю свою страну»."
  ),
  твой: note(
    ["твой (m)", "твоя (f)", "твоё (n)", "твои (pl)"],
    ["sustantivo (concuerda)", "быть (presente omitido)"],
    "Posesivo de «ты» en masculino: «твой стол». Delante del sustantivo concuerda con él; sin sustantivo es predicativo: «Этот шарф твой».",
    "Possessive of «ты» in the masculine: «твой стол». Before a noun it agrees with it; with no noun it is predicative: «Этот шарф твой»."
  ),
  твоя: note(
    ["твой (m)", "твоя (f)", "твоё (n)", "твои (pl)"],
    ["sustantivo (concuerda)", "быть (presente omitido)"],
    "Posesivo de «ты» en femenino: «твоя сумка». Concuerda con lo poseído y sin sustantivo funciona como predicativo: «Эта шапка твоя».",
    "Possessive of «ты» in the feminine: «твоя сумка». It agrees with what is owned and with no noun works as a predicative: «Эта шапка твоя»."
  ),
  твоё: note(
    ["твой (m)", "твоя (f)", "твоё (n)", "твои (pl)"],
    ["sustantivo (concuerda)", "быть (presente omitido)"],
    "Posesivo de «ты» en neutro: «твоё фото». Concuerda con sustantivos neutros y sin sustantivo pasa a predicativo: «Это твоё».",
    "Possessive of «ты» in the neuter: «твоё фото». It agrees with neuter nouns and with no noun becomes predicative: «Это твоё»."
  ),
};
