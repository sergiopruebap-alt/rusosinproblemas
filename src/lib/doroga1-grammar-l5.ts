import type { DorogaModule } from "./doroga1-grammar";

// ============================================================
//  FASE I · УРОК 5 — «Как вас зовут? Меня зовут Виктор. Чьи это вещи?»
//  PDF: «Дорога в Россию 1», Урок 5 (pág. ~58).
//  Речевые образцы (verbatim del MAPA DvR1_MAPA_15_УРОКОВ.md):
//    «Как вас зовут? Меня зовут Виктор. Чьи это вещи?»
//  Грамматический материал del урок (del MAPA + book-chapters):
//    • Множ. число существительных y притяжательных: plural
//      nominativo. Reglas: м (cons) → -ы, PERO tras к,г,х,ж,ш,щ,ч →
//      -и (студент→студенты, ученик→ученики, карандаш→карандаши);
//      м -й/-ь → -и (музей→музеи, словарь→словари); ж -а/-я → -ы (pero
//      tras к,г,х,ж,ш,щ,ч → -и: книга→книги, семья→семьи); с -о → -а
//      (окно→окна); с -е/-ье → -я/-ья (море→моря, платье→платья).
//      Indéclinables (метро, кафе, такси) no cambian en plural. Cambios
//      de acento frecuentes (окна́, слова́, дома́, учителя́). Pluralia
//      tantum: часы, очки, ножницы, брюки. Plural de posesivos:
//      мой/твой/наш/ваш → мои/твои/наши/ваши (una sola forma para los
//      tres géneros: мои книги/окна/столы); его/её/их invariables.
//    • Чей?/Чья?/Чьё?/Чьи?: pronombre posesivo interrogativo, concierta
//      en género y número con la COSA poseída (no con el dueño):
//      «Чей это карандаш? (м) —Мой.» / «Чья это книга? (ж) —Моя.» /
//      «Чьё это окно? (с) —Моё.» / «Чьи это книги? (мн) —Мои.» Reutiliza
//      los posesivos del Урок 3 y el plural nuevo.
//    • I спряжение (знать): introducción del presente (настоящее время)
//      con el verbo modelo «знать» (saber): я знаю / ты знаешь /
//      он(она) знает / мы знаем / вы знаете / они знают. Desinencias
//      I спр: -ю / -ешь / -ет / -ем / -ете / -ют. El ruso tiene una sola
//      forma de presente (sin progresivo/habitual como el inglés).
//      Negativo: «я не знаю». El sistema pleno (I+II спр) llega en el
//      Урок 8.
//    • Конструкция «Как вас зовут? — Меня зовут Виктор.»: impersonal con
//      «зовут» (3.ª pl de «звать», llamar), literalmente «¿cómo le
//      llaman?»; pronombres en acusativo introducidos como bloque:
//      меня/тебя/вас/его/её/нас/их. «Как?» = cómo (interrogativo de
//      modo). Oposición tú/usted: «Как тебя зовут?» (tú) / «Как вас
//      зовут?» (usted, reutiliza ты/вы del Урок 3). La declinación plena
//      de pronombres llega en el Урок 12.
//  Prerrequisito: Урок 4 (plural reutiliza género; Чей reutiliza
//  posesivos; «Как вас зовут» reutiliza pronombres tú/вы) y, vía éste,
//  Уроки 1-3.
// ============================================================

export const L5_MODULE: DorogaModule = {
  id: "l5",
  book: 1,
  lesson: 5,
  fase: "I",
  urokTitleRu: "Как вас зовут? Меня зовут…",
  urokTitleEs: "¿Cómo se llama usted? Me llamo…",
  skill: {
    es: "Formar el plural nominativo (-ы/-и/-а/-я) con la regla «tras к,г,х,ж,ш,щ,ч → -и» (ученик→ученики, карандаш→карандаши).\nFormar el plural de posesivos (мои/твои/наши/ваши, una sola forma; его/её/их invariable).\nUsar el interrogativo Чей?/Чья?/Чьё?/Чьи? concordando con la cosa poseída.\nConjugar en presente «знать» (I спряжение): я знаю / ты знаешь / … / они знают.\nDecir «я не знаю».\nPresentarse con «Как вас зовут? — Меня зовут…» (tú: «Как тебя зовут?»).",
    en: "Form the nominative plural (-ы/-и/-а/-я) with the rule «after к,г,х,ж,ш,щ,ч → -и» (ученик→ученики, карандаш→карандаши).\nForm the possessive plural (мои/твои/наши/ваши, one form; его/её/их invariable).\nUse the interrogative Чей?/Чья?/Чьё?/Чьи? agreeing with the possessed thing.\nConjugate «знать» in the present (I conjugation): я знаю / ты знаешь / … / они знают.\nSay «я не знаю».\nIntroduce yourself with «Как вас зовут? — Меня зовут…» (tú: «Как тебя зовут?»).",
  },
  requires: ["l4"], // tras la negación, «Где?», el imperativo y обобщение рода del Урок 4

  // ---------- 1. SUB-TARJETAS DE GRAMÁTICA PURA ----------
  subCards: [
    // ---- 5.1 Множ. число существительных ----
    {
      id: "l5-plural",
      ruleStructured: {
        lead: { es: "Plural nominativo por género: м (cons)→-ы (pero tras к,г,х,ж,ш,щ,ч→-и); м -й/-ь→-и; ж -а/-я→-ы/-и; с -о→-а; с -е/-ье→-я/-ья. Indéclinables (метро, кафе) sin cambio. Cambios de acento frecuentes (окна́, дома́).", en: "Nominative plural by gender: m (cons)→-ы (but after к,г,х,ж,ш,щ,ч→-и); m -й/-ь→-и; f -а/-я→-ы/-и; n -о→-а; n -е/-ье→-я/-ья. Indéclinables (метро, кафе) unchanged. Frequent stress shifts (окна́, дома́)." },
        points: [
          { tag: { es: "м (cons) → -ы", en: "m (cons) → -ы" }, text: { es: "студент→студенты, стол→столы, дом→дома (acento al final).", en: "студент→студенты, стол→столы, дом→дома (stress to the end)." } },
          { tag: { es: "tras к,г,х,ж,ш,щ,ч → -и", en: "after к,г,х,ж,ш,щ,ч → -и" }, text: { es: "ученик→ученики, карандаш→карандаши, книга→книги (no «книгы»).", en: "ученик→ученики, карандаш→карандаши, книга→книги (not 'книгы')." } },
          { tag: { es: "м -й/-ь → -и", en: "m -й/-ь → -и" }, text: { es: "музей→музеи, словарь→словари, учитель→учителя (acento).", en: "музей→музеи, словарь→словари, учитель→учителя (stress)." } },
          { tag: { es: "ж -а/-я → -ы/-и", en: "f -а/-я → -ы/-и" }, text: { es: "школа→школы, семья→семьи, неделя→недели.", en: "школа→школы, семья→семьи, неделя→недели." } },
          { tag: { es: "с -о → -а", en: "n -о → -а" }, text: { es: "окно→окна, слово→слова, дело→дела (acento al final).", en: "окно→окна, слово→слова, дело→дела (stress to the end)." } },
          { tag: { es: "с -е/-ье → -я/-ья", en: "n -е/-ье → -я/-ья" }, text: { es: "море→моря, поле→поля, платье→платья.", en: "море→моря, поле→поля, платье→платья." } },
          { tag: { es: "indeclinables", en: "indeclinables" }, text: { es: "метро, кафе, такси: forma única en plural también («Это метро» pl = метро).", en: "метро, кафе, такси: single form in plural too ('Это метро' pl = метро)." } },
          { tag: { es: "trampa acento", en: "stress trap" }, text: { es: "Muchos с -о/-е y algunos м desplazan el acento al final en plural: окна́, слова́, дома́, города́, учителя́.", en: "Many n -о/-е and some m shift stress to the end in plural: окна́, слова́, дома́, города́, учителя́." } },
        ],
      },
      title: {
        es: "Множ. число существительных: reglas de plural nominativo (-ы/-и/-а/-я)",
        en: "Noun plural: nominative plural rules (-ы/-и/-а/-я)",
      },
      rule: {
        es: "El Урок 5 introduce el plural de los sustantivos en nominativo, cuya desinencia depende del género y de la última letra del singular, con una regla ortográfica clave que conviene memorizar desde el principio. Para los masculinos en consonante, la desinencia normal es «-ы»: «студент→студенты», «стол→столы», «трамвай→трамваи» (este último en -й, que también rige -и); pero tras las consonantes «к, г, х, ж, ш, щ, ч» se escribe «-и» en lugar de «-ы» (regla ortográfica): así «ученик→ученики» (tras к), «карандаш→карандаши» (tras ш), «врач→врачи» (tras ч). Los masculinos en «-й» y «-ь» forman el plural en «-и»: «музей→музеи», «словарь→словари», «учитель→учителя» (con desplazamiento del acento al final, frecuente en esta clase). Para los femeninos en «-а» o «-я», el plural es «-ы» o «-и»: la forma normal es «-ы» («школа→школы»), pero tras «к, г, х, ж, ш, щ, ч» se escribe «-и» («книга→книги», tras г), y los en «-я» hacen «-и» («семья→семьи», «неделя→недели»). Para los neutros en «-о», el plural es «-а»: «окно→окна», «слово→слова», «дело→дела», casi siempre con desplazamiento del acento al final (окна́, слова́, дела́). Para los neutros en «-е» o «-ье», el plural es «-я» o «-ья»: «море→моря», «поле→поля», «платье→платья». Los indeclinables extranjerismos (метро, кафе, такси) conservan la misma forma en singular y plural: «Это метро» puede ser uno o varios metros, la forma no cambia. Es importante advertir los frecuentes desplazamientos de acento en el plural, sobre todo en los neutros en «-о/-е» (окна́, слова́, поля́) y en algunos masculinos (дома́, города́, учителя́, вечера́), porque aunque la desinencia se escriba bien, el acento marca la diferencia entre, por ejemplo, «до́ма» (en casa, adverbio) y «дома́» (casas, plural de дом); el Урок 5 no sistematiza el acento pero conviene escucharlo y repetirlo. La regla mnemotécnica central es: «tras к, г, х, ж, ш, щ, ч, siempre -и, nunca -ы», que cubre los casos más trampa (ученики, карандаши, книги).",
        en: "Lesson 5 introduces the plural of nouns in the nominative, whose ending depends on gender and the last letter of the singular, with a key spelling rule worth memorizing from the start. For masculines in a consonant, the normal ending is '-ы': 'студент→студенты', 'стол→столы', 'трамвай→трамваи' (the latter in -й, which also governs -и); but after the consonants 'к, г, х, ж, ш, щ, ч' one writes '-и' instead of '-ы' (spelling rule): thus 'ученик→ученики' (after к), 'карандаш→карандаши' (after ш), 'врач→врачи' (after ч). Masculines in '-й' and '-ь' form the plural in '-и': 'музей→музеи', 'словарь→словари', 'учитель→учителя' (with stress shifting to the end, frequent in this class). For feminines in '-а' or '-я', the plural is '-ы' or '-и': the normal form is '-ы' ('школа→школы'), but after 'к, г, х, ж, ш, щ, ч' one writes '-и' ('книга→книги', after г), and those in '-я' make '-и' ('семья→семьи', 'неделя→недели'). For neuters in '-о', the plural is '-а': 'окно→окна', 'слово→слова', 'дело→дела', almost always with stress shifting to the end (окна́, слова́, дела́). For neuters in '-е' or '-ье', the plural is '-я' or '-ья': 'море→моря', 'поле→поля', 'платье→платья'. Indéclinable loanwords (метро, кафе, такси) keep the same form in singular and plural: 'Это метро' can be one or several metros, the form does not change. It is important to notice the frequent stress shifts in the plural, especially in neuters in '-о/-е' (окна́, слова́, поля́) and some masculines (дома́, города́, учителя́, вечера́), because although the ending is written correctly, the stress marks the difference between, for example, 'до́ма' (at home, adverb) and 'дома́' (houses, plural of дом); Lesson 5 does not systematize stress but it is worth hearing and repeating it. The central mnemonic rule is: 'after к, г, х, ж, ш, щ, ч, always -и, never -ы', which covers the most trap-prone cases (ученики, карандаши, книги).",
      },
      why: {
        es: "El plural ruso hace lo que tu plural español hace: añadir una pieza al final y, a veces, ajustar la ortografía para que quede bien. En español el plural normal es -s: «libro→libros», «casa→casas». Pero cuando la palabra acaba en -z, tu cerebro no dice «-zes» sino que cambia la z en c y añade -es: «lápiz→lápices», «luz→luces», «vez→veces». Es una regla ortográfica: la z no se lleva con la -s, así que la reescribes. El ruso tiene exactamente el mismo tipo de regla: el plural normal es -ы, pero tras las consonantes «к, г, х, ж, ш, щ, ч» reescribe -ы como -и porque la «ы» no se lleva con esas consonantes. «книга→книги» (no «книгы»), «карандаш→карандаши» (no «карандашы»): misma lógica que «lápiz→lápices».\n\nLo inevitable: los neutros en -о/-е hacen -а/-я porque el ruso distingue género hasta en el plural (tú no: «libros» sirve para cualquier género). Y los cambios de acento (окна́, дома́) son tus «joven→jóvenes» o «carácter→caracteres»: el plural a veces desplaza el acento. Y «метро» no cambia en plural porque es un extranjerismo congelado — como «el/los wifi» en español, que tampoco varía.",
        en: "The Russian plural does what your Spanish plural does: add a piece at the end and, sometimes, adjust the spelling so it fits. In Spanish the normal plural is -s: «libro→libros», «casa→casas». But when the word ends in -z, your brain doesn't say «-zes» but changes the z to c and adds -es: «lápiz→lápices», «luz→luces», «vez→veces». It's a spelling rule: the z doesn't get along with the -s, so you rewrite it. Russian has exactly the same kind of rule: the normal plural is -ы, but after the consonants «к, г, х, ж, ш, щ, ч» it rewrites -ы as -и because the «ы» doesn't get along with those consonants. «книга→книги» (not «книгы»), «карандаш→карандаши» (not «карандашы»): same logic as «lápiz→lápices».\n\nThe inevitable part: neuters in -о/-е make -а/-я because Russian distinguishes gender even in the plural (you don't: «libros» serves any gender). And the stress shifts (окна́, дома́) are your «joven→jóvenes» or «carácter→caracteres»: the plural sometimes shifts the stress. And «метро» doesn't change in the plural because it's a frozen loanword — like «el/los wifi» in Spanish, which doesn't vary either.",
      },
      table: {
        caption: {
          es: "Множ. число (nominativo) por género + regla к,г,х,ж,ш,щ,ч→-и",
          en: "Plural (nominative) by gender + rule к,г,х,ж,ш,щ,ч→-и",
        },
        headers: [
          { es: "género / final", en: "gender / ending" },
          { es: "desinencia pl.", en: "plural ending" },
          { es: "ejemplos", en: "examples" },
          { es: "trampa", en: "trap" },
        ],
        rows: [
          { label: { es: "м (cons)", en: "m (cons)" }, cells: ["-ы", "студент→студенты, стол→столы", "дома́ (acento)"] },
          { label: { es: "м tras к,г,х,ж,ш,щ,ч", en: "m after к,г,х,ж,ш,щ,ч" }, cells: ["-и", "ученик→ученики, карандаш→карандаши", "no «ученикы»"] },
          { label: { es: "м -й / -ь", en: "m -й / -ь" }, cells: ["-и", "музей→музеи, словарь→словари", "—"] },
          { label: { es: "ж -а / -я", en: "f -а / -я" }, cells: ["-ы / -и", "школа→школы, книга→книги, семья→семьи", "книга→книги (no «книгы»)"] },
          { label: { es: "с -о", en: "n -о" }, cells: ["-а", "окно→окна, слово→слова", "окна́ (acento)"] },
          { label: { es: "с -е / -ье", en: "n -е / -ье" }, cells: ["-я / -ья", "море→моря, платье→платья", "поля́ (acento)"] },
        ],
      },
      examples: [
        { ru: "Это студент. → Это студенты.", es: "Este es un estudiante. → Estos son estudiantes.", en: "This is a student. → These are students." },
        { ru: "Это карандаш. → Это карандаши.", es: "Este es un lápiz. → Estos son lápices.", en: "This is a pencil. → These are pencils." },
        { ru: "Это книга. → Это книги.", es: "Este es un libro. → Estos son libros.", en: "This is a book. → These are books." },
        { ru: "Это окно. → Это окна.", es: "Esta es una ventana. → Estas son ventanas.", en: "This is a window. → These are windows." },
        { ru: "Это музей. → Это музеи.", es: "Este es un museo. → Estos son museos.", en: "This is a museum. → These are museums." },
        { ru: "Это метро. → Это метро. (indeclinable)", es: "Este es el metro. → Estos son metros. (indeclinable)", en: "This is the metro. → These are metros. (indeclinable)" },
      ],
      microCheck: [
        {
          prompt: { es: "Pasa a plural.", en: "Turn into the plural." },
          ru: "студент → ___",
          options: ["студенты", "студент", "студента", "студентов"],
          answer: "студенты",
          explanation: { es: "м (cons) → -ы: студент→студенты.", en: "m (cons) → -ы: студент→студенты." },
          trap: { es: "Trampa: -а/-ов son otros casos (gen./ac.); nominativo pl es -ы.", en: "Trap: -а/-ов are other cases (gen./acc.); nominative pl is -ы." },
        },
        {
          prompt: { es: "Pasa a plural.", en: "Turn into the plural." },
          ru: "карандаш → ___",
          options: ["карандаши", "карандашы", "карандаша", "карандашей"],
          answer: "карандаши",
          explanation: { es: "Tras ш → -и (no -ы): карандаш→карандаши.", en: "After ш → -и (not -ы): карандаш→карандаши." },
          trap: { es: "Trampa: «карандашы» es incorrecto; tras ш,ж,ч,щ,ц → -и.", en: "Trap: 'карандашы' is wrong; after ш,ж,ч,щ,ц → -и." },
        },
        {
          prompt: { es: "Pasa a plural.", en: "Turn into the plural." },
          ru: "книга → ___",
          options: ["книги", "книгы", "книгу", "книг"],
          answer: "книги",
          explanation: { es: "Tras г → -и (no -ы): книга→книги.", en: "After г → -и (not -ы): книга→книги." },
          trap: { es: "Trampa: «книгы» no existe; tras к,г,х,ж,ш,щ,ч → -и.", en: "Trap: 'книгы' does not exist; after к,г,х,ж,ш,щ,ч → -и." },
        },
        {
          prompt: { es: "Pasa a plural.", en: "Turn into the plural." },
          ru: "окно → ___",
          options: ["окна", "окны", "окни", "окнов"],
          answer: "окна",
          explanation: { es: "с -о → -а: окно→окна (acento окна́).", en: "n -о → -а: окно→окна (stress окна́)." },
          trap: { es: "Trampa: los neutros -о hacen -а, no -ы/-и.", en: "Trap: neuter -о make -а, not -ы/-и." },
        },
        {
          prompt: { es: "Completa con el plural.", en: "Complete with the plural." },
          ru: "Это ___.",
          options: ["метро", "метры", "метра", "метров"],
          answer: "метро",
          explanation: { es: "«метро» es indeclinable: forma única en plural.", en: "'метро' is indeclinable: single form in plural." },
          trap: { es: "Trampa: «метры» no existe; метро no cambia.", en: "Trap: 'метры' does not exist; метро does not change." },
        },
        {
          prompt: { es: "Pasa a plural.", en: "Turn into the plural." },
          ru: "музей → ___",
          options: ["музеи", "музей", "музея", "музеёв"],
          answer: "музеи",
          explanation: { es: "м -й → -и: музей→музеи.", en: "m -й → -и: музей→музеи." },
          trap: { es: "Trampa: -й → -и (no -ы); «музея» es genitivo sg.", en: "Trap: -й → -и (not -ы); 'музея' is genitive sg." },
        },
      ],
      // Sin linkTheory: los casos en plural llegan en Урок 7-8 (mencionado en why)
    },

    // ---- 5.2 Множ. число притяжательных + Чей?/Чья?/Чьё?/Чьи? ----
    {
      id: "l5-possessive-plural",
      ruleStructured: {
        lead: { es: "Plural de posesivos: мой/твой/наш/ваш → мои/твои/наши/ваши (UNA forma para los 3 géneros: мои книги/окна/столы); его/её/их invariables. Чей?/Чья?/Чьё?/Чьи? concierta con la COSA poseída: Чей(м)/Чья(ж)/Чьё(с)/Чьи(мн).", en: "Plural of possessives: мой/твой/наш/ваш → мои/твои/наши/ваши (ONE form for all 3 genders: мои книги/окна/столы); его/её/их invariable. Чей?/Чья?/Чьё?/Чьи? agrees with the POSSESSED thing: Чей(m)/Чья(f)/Чьё(n)/Чьи(pl)." },
        points: [
          { tag: { es: "pl. posesivos", en: "pl. possessives" }, text: { es: "мой→мои, твой→твои, наш→наши, ваш→ваши (m=ж=с=мн: una forma).", en: "мой→мои, твой→твои, наш→наши, ваш→ваши (m=f=n=pl: one form)." } },
          { tag: { es: "его/её/их", en: "его/её/их" }, text: { es: "Invariables en plural: его книги, её книги, их книги.", en: "Invariable in plural: его книги, её книги, их книги." } },
          { tag: { es: "Чей? (м)", en: "Чей? (m)" }, text: { es: "«Чей это карандаш? —Мой.» (cosa м, concierta).", en: "'Чей это карандаш? —Мой.' (thing m, agrees)." } },
          { tag: { es: "Чья? (ж)", en: "Чья? (f)" }, text: { es: "«Чья это книга? —Моя.» (cosa ж).", en: "'Чья это книга? —Моя.' (thing f)." } },
          { tag: { es: "Чьё? (с)", en: "Чьё? (n)" }, text: { es: "«Чьё это окно? —Моё.» (cosa с).", en: "'Чьё это окно? —Моё.' (thing n)." } },
          { tag: { es: "Чьи? (мн)", en: "Чьи? (pl)" }, text: { es: "«Чьи это книги? —Мои.» (cosa plural, Чьи + мои).", en: "'Чьи это книги? —Мои.' (thing plural, Чьи + мои)." } },
          { tag: { es: "= Урок 3", en: "= Lesson 3" }, text: { es: "Reutiliza мой/моя/моё (Урок 3); añade el plural мои y el interrogativo Чей.", en: "Reuses мой/моя/моё (Lesson 3); adds the plural мои and the interrogative Чей." } },
        ],
      },
      title: {
        es: "Множ. число притяжательных + Чей?/Чья?/Чьё?/Чьи?",
        en: "Plural of possessives + Чей?/Чья?/Чьё?/Чьи?",
      },
      rule: {
        es: "El Урок 5 une dos piezas relacionadas: el plural de los posesivos y el pronombre posesivo interrogativo «Чей». El plural de los posesivos declinables del Урок 3 (мой/твой/наш/ваш) tiene una particularidad útil: en plural, los tres géneros se neutralizan en una sola forma, de modo que «мои» sirve para masculino, femenino y neutro plurales: «мои книги» (ж pl), «мои окна» (с pl), «мои столы» (м pl), todas con «мои»; lo mismo vale para «твои», «наши», «ваши». Los posesivos invariables del Урок 3 (его, её, их) siguen siéndolo en plural: «его книги», «её книги», «их книги», sin cambio. Así, el plural posesivo simplifica en lugar de complicar: una sola forma (мои/твои/наши/ваши) cubre los tres géneros. El pronombre posesivo interrogativo «Чей» (¿de quién?, ¿cuyo?) se declina como los posesivos y concierta en género y número con la COSA poseída (no con el dueño), de modo que la forma de la pregunta depende del género del sustantivo poseído: «Чей это карандаш?» (карандаш м → Чей), «Чья это книга?» (книга ж → Чья), «Чьё это окно?» (окно с → Чьё), «Чьи это книги?» (книги plural → Чьи). La respuesta repite el posesivo en la misma forma: «—Мой.» / «—Моя.» / «—Моё.» / «—Мои.», concordando con la cosa. Esta construcción «Чей/Чья/Чьё/Чьи + это + sustantivo? — + posesivo» reutiliza la construcción «Это» del Урок 1 (invariable) y los posesivos del Урок 3, y añade el interrogativo «Чей» y el plural; conviene fijar que el género de «Чей» depende de la COSA, no del dueño: si pregunto por el lápiz de Ana, digo «Чей это карандаш? —Её карандаш» (карандаш м → Чей, aunque el dueño sea mujer), porque «Чей» concierta con «карандаш», no con Ana. Esta regla de concordancia con la cosa es la clave del posesivo interrogativo y se aplica también en plural: «Чьи это вещи? —Мои вещи» (вещи pl → Чьи).",
        en: "Lesson 5 joins two related pieces: the plural of possessives and the interrogative possessive pronoun 'Чей'. The plural of Lesson 3's declinable possessives (мой/твой/наш/ваш) has a useful particularity: in the plural, the three genders neutralize into a single form, so 'мои' serves for masculine, feminine and neuter plurals: 'мои книги' (f pl), 'мои окна' (n pl), 'мои столы' (m pl), all with 'мои'; the same holds for 'твои', 'наши', 'ваши'. The invariable possessives from Lesson 3 (его, её, их) remain so in the plural: 'его книги', 'её книги', 'их книги', no change. Thus, the possessive plural simplifies rather than complicates: a single form (мои/твои/наши/ваши) covers all three genders. The interrogative possessive pronoun 'Чей' (whose?) declines like the possessives and agrees in gender and number with the POSSESSED thing (not the owner), so the question's form depends on the possessed noun's gender: 'Чей это карандаш?' (карандаш m → Чей), 'Чья это книга?' (книга f → Чья), 'Чьё это окно?' (окно n → Чьё), 'Чьи это книги?' (книги plural → Чьи). The answer repeats the possessive in the same form: '—Мой.' / '—Моя.' / '—Моё.' / '—Мои.', agreeing with the thing. This construction 'Чей/Чья/Чьё/Чьи + это + noun? — + possessive' reuses the 'Это' construction from Lesson 1 (invariable) and the possessives from Lesson 3, and adds the interrogative 'Чей' and the plural; it is worth fixing that the gender of 'Чей' depends on the THING, not the owner: if I ask about Anna's pencil, I say 'Чей это карандаш? —Её карандаш' (карандаш m → Чей, even though the owner is a woman), because 'Чей' agrees with 'карандаш', not with Anna. This agreement rule with the thing is the key of the interrogative possessive and also applies in the plural: 'Чьи это вещи? —Мои вещи' (вещи pl → Чьи).",
      },
      why: {
        es: "El ruso y el español hacen la misma cuenta a la hora del plural posesivo, y tú la haces cada vez que dices «mis». En español «mis libros», «mis casas», «mis coches» usan una sola forma «mis» para todos los géneros: el plural neutraliza la distinción. El ruso hace lo mismo: «мои книги», «мои окна», «мои столы» usan una sola forma «мои» para masculino, femenino y neutro plurales. Tu «mis» y el ruso «мои» son la misma idea: en plural, el posesivo no necesita distinguir género. Y los invariables «его/её/их» son tu «su/sus» invariable — «su libro / sus libros», sin distinguir si el dueño es él, ella o ellos, exactamente como «его/её/их» no distingue número.\n\nLo inevitable es la concordancia con la COSA, no con el dueño. En español «nuestro libro / nuestra casa» cambian con el género del objeto, no con el del dueño; y los pronombres «mío/mía», «tuyo/tuya» hacen lo mismo. Pues «Чей это карандаш? —Мой» funciona como «¿de quién es el lápiz? —Mío»: «Чей» y «Мой» miran a «карандаш» (masc), igual que «mío» mira a «lápiz». La trampa es querer hacer concordar «Чей» con el dueño: en español tampoco dirías «¿de quién es el lápiz? —Mía» por una dueña.",
        en: "Russian and Spanish do the same accounting for the possessive plural, and you do it every time you say «mis». In Spanish «mis libros», «mis casas», «mis coches» use a single form «mis» for all genders: the plural neutralizes the distinction. Russian does the same: «мои книги», «мои окна», «мои столы» use a single form «мои» for masculine, feminine and neuter plurals. Your «mis» and the Russian «мои» are the same idea: in the plural, the possessive need not distinguish gender. And the invariables «его/её/их» are your invariable «su/sus» — «su libro / sus libros», with no distinction whether the owner is he, she or they, exactly as «его/её/их» doesn't distinguish number.\n\nThe inevitable part is agreement with the THING, not the owner. In Spanish «nuestro libro / nuestra casa» changes with the object's gender, not the owner's; and the pronouns «mío/mía», «tuyo/tuya» do the same. Well, «Чей это карандаш? —Мой» works like «¿de quién es el lápiz? —Mío»: «Чей» and «Мой» look at «карандаш» (masc), just as «mío» looks at «lápiz». The trap is wanting to make «Чей» agree with the owner: in Spanish you wouldn't say «¿de quién es el lápiz? —Mía» for a female owner either.",
      },
      table: {
        caption: {
          es: "Множ. число притяжательных + Чей?/Чья?/Чьё?/Чьи? (con la COSA)",
          en: "Plural of possessives + Чей?/Чья?/Чьё?/Чьи? (with the THING)",
        },
        headers: [
          { es: "forma", en: "form" },
          { es: "género cosa", en: "thing gender" },
          { es: "ejemplo", en: "example" },
          { es: "respuesta", en: "answer" },
        ],
        rows: [
          { label: { es: "Чей? (м)", en: "Чей? (m)" }, cells: ["м", "Чей это карандаш?", "—Мой."] },
          { label: { es: "Чья? (ж)", en: "Чья? (f)" }, cells: ["ж", "Чья это книга?", "—Моя."] },
          { label: { es: "Чьё? (с)", en: "Чьё? (n)" }, cells: ["с", "Чьё это окно?", "—Моё."] },
          { label: { es: "Чьи? (мн)", en: "Чьи? (pl)" }, cells: ["plural", "Чьи это книги?", "—Мои."] },
          { label: { es: "pl. posesivos", en: "pl. possessives" }, cells: ["m=ж=с", "мои книги/окна/столы", "твои/наши/ваши"] },
        ],
      },
      examples: [
        { ru: "Чей это карандаш? —Мой.", es: "¿De quién es este lápiz? —Mío. (м)", en: "Whose pencil is this? —Mine. (m)" },
        { ru: "Чья это книга? —Моя.", es: "¿De quién es este libro? —Mío. (ж)", en: "Whose book is this? —Mine. (f)" },
        { ru: "Чьё это окно? —Моё.", es: "¿De quién es esta ventana? —Mía. (с)", en: "Whose window is this? —Mine. (n)" },
        { ru: "Чьи это книги? —Мои.", es: "¿De quién son estos libros? —Míos. (мн)", en: "Whose books are these? —Mine. (pl)" },
        { ru: "Это мои книги, а это его книги.", es: "Estos son mis libros, y estos son sus libros.", en: "These are my books, and these are his books." },
        { ru: "Чьи это вещи? —Наши.", es: "¿De quién son estas cosas? —Nuestras.", en: "Whose things are these? —Ours." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa con el sustantivo que concuerda.", en: "Complete with the noun that agrees." },
          ru: "Чья это ___?",
          options: ["книга", "карандаш", "окно", "вещи"],
          answer: "книга",
          explanation: { es: "«Чья» concierta con cosa ж → книга: «Чья это книга?».", en: "'Чья' agrees with thing f → книга: 'Чья это книга?'." },
          trap: { es: "Trampa: «Чья» = ж; «книга» es ж; «Чей» sería м.", en: "Trap: 'Чья' = f; 'книга' is f; 'Чей' would be m." },
        },
        {
          prompt: { es: "«Чей это карандаш?» — ___", en: "'Чей это карандаш?' — ___" },
          ru: "—___",
          options: ["Мой", "Моя", "Моё", "Мои"],
          answer: "Мой",
          explanation: { es: "«карандаш» м → posesivo м: Мой.", en: "'карандаш' m → possessive m: Мой." },
          trap: { es: "Trampa: el posesivo concierta con la COSA (карандаш м → Мой), no con el dueño.", en: "Trap: the possessive agrees with the THING (карандаш m → Мой), not the owner." },
        },
        {
          prompt: { es: "«Чьи это книги?» — ___", en: "'Чьи это книги?' — ___" },
          ru: "—___",
          options: ["Мои", "Мой", "Моя", "Моё"],
          answer: "Мои",
          explanation: { es: "«книги» plural → Чьи + Мои (una sola forma pl).", en: "'книги' plural → Чьи + Мои (one plural form)." },
          trap: { es: "Trampa: el plural posesivo es «Мои» (m=ж=с); no «Мой».", en: "Trap: the possessive plural is 'Мои' (m=f=n); not 'Мой'." },
        },
        {
          prompt: { es: "Completa con el posesivo («mis»).", en: "Complete with the possessive ('my')." },
          ru: "Это ___ книги.",
          options: ["мои", "мой", "моя", "моё"],
          answer: "мои",
          explanation: { es: "Plural posesivo: мои (una forma para m/ж/с).", en: "Possessive plural: мои (one form for m/f/n)." },
          trap: { es: "Trampa: en plural, «мои» cubre los 3 géneros; no «моя книги».", en: "Trap: in plural, 'мои' covers all 3 genders; not 'моя книги'." },
        },
        {
          prompt: { es: "¿De qué depende el género del interrogativo: del dueño o del objeto?", en: "Does the gender of the question word depend on the owner or on the object?" },
          ru: "Чей это карандаш?",
          options: ["de la cosa", "del dueño", "del contexto", "del verbo"],
          answer: "de la cosa",
          explanation: { es: "«Чей» concierta con la COSA poseída, no con el dueño.", en: "'Чей' agrees with the POSSESSED thing, not the owner." },
          trap: { es: "TRAMPA: aunque el dueño sea mujer, «карандаш» м → Чей (no Чья).", en: "TRAP: even if the owner is a woman, 'карандаш' m → Чей (not Чья)." },
        },
        {
          prompt: { es: "Completa con el posesivo («de él»).", en: "Complete with the possessive ('his')." },
          ru: "Это ___ книги.",
          options: ["его", "её", "егой", "егые"],
          answer: "его",
          explanation: { es: "«его» invariable en plural: его книги.", en: "'его' invariable in plural: его книги." },
          trap: { es: "Trampa: «его» no cambia: его книга / его книги / его окна.", en: "Trap: 'его' does not change: его книга / его книги / его окна." },
        },
      ],
      // Sin linkTheory: el genitivo de posesión llega en Урок 12 (mencionado en why)
    },

    // ---- 5.3 I спряжение (знать): presente ----
    {
      id: "l5-conjugation-know",
      ruleStructured: {
        lead: { es: "I спряжение, настоящее время, verbo modelo «знать» (saber): я знаю / ты знаешь / он(она) знает / мы знаем / вы знаете / они знают. Desinencias I спр: -ю / -ешь / -ет / -ем / -ете / -ют. Una sola forma de presente (sin progresivo/habitual). Negativo: «я не знаю».", en: "I conjugation, present tense, model verb 'знать' (to know): я знаю / ты знаешь / he(she) знает / мы знаем / вы знаете / они знают. I conj endings: -ю / -ешь / -ет / -ем / -ете / -ют. One present form (no progressive/habitual). Negative: 'я не знаю'." },
        points: [
          { tag: { es: "я знаю", en: "я знаю" }, text: { es: "1.ª sg: я знаю (yo sé).", en: "1st sg: я знаю (I know)." } },
          { tag: { es: "ты знаешь", en: "ты знаешь" }, text: { es: "2.ª sg (tú): ты знаешь.", en: "2nd sg (tú): ты знаешь." } },
          { tag: { es: "он/она знает", en: "he/she знает" }, text: { es: "3.ª sg: он знает, она знает.", en: "3rd sg: он знает, она знает." } },
          { tag: { es: "мы знаем", en: "мы знаем" }, text: { es: "1.ª pl: мы знаем (nosotros sabemos).", en: "1st pl: мы знаем (we know)." } },
          { tag: { es: "вы знаете", en: "вы знаете" }, text: { es: "2.ª pl / usted: вы знаете.", en: "2nd pl / usted: вы знаете." } },
          { tag: { es: "они знают", en: "они знают" }, text: { es: "3.ª pl: они знают (ellos saben).", en: "3rd pl: они знают (they know)." } },
          { tag: { es: "desinencias", en: "endings" }, text: { es: "I спр: -ю / -ешь / -ет / -ем / -ете / -ют.", en: "I conj: -ю / -ешь / -ет / -ем / -ете / -ют." } },
          { tag: { es: "= Урок 8", en: "= Lesson 8" }, text: { es: "El sistema pleno (I+II спр, todos los verbos) llega en Урок 8; aquí «знать» como modelo.", en: "The full system (I+II conj, all verbs) arrives in Lesson 8; here 'знать' as a model." } },
        ],
      },
      title: {
        es: "I спряжение (знать): presente — я знаю, ты знаешь…",
        en: "I conjugation (знать): present — я знаю, ты знаешь…",
      },
      rule: {
        es: "El Урок 5 introduce la conjugación verbal en presente (настоящее время) con el verbo modelo «знать» (saber) de la primera conjugación (I спряжение). El paradigma es: «я знаю» (yo sé), «ты знаешь» (tú sabes), «он знает» / «она знает» (él/ella sabe), «мы знаем» (nosotros sabemos), «вы знаете» (ustedes/usted saben/sabe), «они знают» (ellos saben). Las desinencias de la I спряжение son, por tanto, «-ю / -ешь / -ет / -ем / -ете / -ют», que se añaden a la raíz «зна-» del verbo; la 2.ª persona del singular («ты знаешь», con «-ешь») es la marca que distingue la I спряжение de la II (que tendría «-ишь»). El presente ruso tiene una característica que conviene fijar desde el principio: existe una sola forma de presente, sin distinción entre progresivo («estoy sabiendo») y habitual («suelo saber») como en inglés, ni entre presente simple y compuesto como en español; «я знаю» cubre todos los matices de presente, y el contexto o un adverbio («сейчас», «обычно») aclara si es puntual o habitual. La negación del presente se forma con «не» delante del verbo (la partícula del Урок 4): «я не знаю» (no sé), «он не знает» (no sabe), «мы не знаем» (no sabemos); la frase «я не знаю» es una de las más útiles del A1 y conviene memorizarla como bloque. La elección tú/usted se marca en el pronombre y la desinencia: «ты знаешь» (tú) frente a «вы знаете» (usted/plural), paralelo a ты/вы del Урок 3 y al imperativo Дай/Дайте del Урок 4. El Урок 5 se limita a «знать» como modelo de I спряжение; el sistema pleno —con la II спряжение (-ить: говорить, смотреть), la excepción «жить» (I спр aunque -ить) y la partícula -СЯ (учить/учиться)— llega en el Урок 8, donde se trata la conjugación en presente de manera sistemática con todos los verbos de la rutina.",
        en: "Lesson 5 introduces verb conjugation in the present (настоящее время) with the model verb 'знать' (to know) of the first conjugation (I спряжение). The paradigm is: 'я знаю' (I know), 'ты знаешь' (you know), 'он знает' / 'она знает' (he/she knows), 'мы знаем' (we know), 'вы знаете' (you know), 'они знают' (they know). The endings of the I conjugation are therefore '-ю / -ешь / -ет / -ем / -ете / -ют', added to the stem 'зна-' of the verb; the 2nd person singular ('ты знаешь', with '-ешь') is the mark distinguishing the I conjugation from the II (which would have '-ишь'). The Russian present has a characteristic worth fixing from the start: there is a single present form, without distinction between progressive ('I am knowing') and habitual ('I usually know') as in English, nor between simple and compound present as in Spanish; 'я знаю' covers all present nuances, and context or an adverb ('сейчас', 'обычно') clarifies whether it is punctual or habitual. Present negation is formed with 'не' before the verb (the Lesson 4 particle): 'я не знаю' (I don't know), 'он не знает' (he doesn't know), 'мы не знаем' (we don't know); the phrase 'я не знаю' is one of the most useful at A1 and worth memorizing as a block. The tú/usted choice is marked in the pronoun and the ending: 'ты знаешь' (tú) versus 'вы знаете' (usted/plural), parallel to ты/вы from Lesson 3 and the imperative Дай/Дайте from Lesson 4. Lesson 5 is limited to 'знать' as a model of I conjugation; the full system —with the II conjugation (-ить: говорить, смотреть), the exception 'жить' (I conj although -ить) and the -СЯ particle (учить/учиться)— arrives in Lesson 8, where present conjugation is treated systematically with all routine verbs.",
      },
      why: {
        es: "Conjugar un verbo es lo que tú haces con «saber» cada vez que lo usas: al radical «sab-» le añades una terminación personal —«sé», «sabes», «sabe», «sabemos», «sabéis», «saben»— y esa terminación te dice quién es el sujeto sin necesidad de pronombre. El ruso hace exactamente lo mismo con «знать»: al radical «зна-» le añade «-ю», «-ешь», «-ет», «-ем», «-ете», «-ют». Tu «sabes» y el ruso «знаешь» son el mismo mecanismo: radical + terminación de persona. Y la oposición tú/usted se marca igual: tú dices «tú sabes» (2.ª persona) y «usted sabe» (3.ª persona); el ruso dice «ты знаешь» y «вы знаете», también con terminaciones distintas. Mismo trabajo cognitivo: el trato se marca en la terminación del verbo.\n\nLo inevitable: el ruso tiene una sola forma de presente, sin progresivo. En español «sé» y «estoy sabiendo» son dos formas (aunque «saber» rara vez lleva progresivo, otros verbos sí: «como» vs «estoy comiendo»). El ruso no tiene ese segundo formulario: «я знаю» cubre «sé» y «estoy sabiendo» y «suelo saber». Es menos decisión gramatical, no más. Y «я не знаю» es tu «no sé»: la negación «не» del Урок 4 delante del verbo, como tu «no».",
        en: "Conjugating a verb is what you do with «saber» every time you use it: to the stem «sab-» you add a personal ending —«sé», «sabes», «sabe», «sabemos», «sabéis», «saben»— and that ending tells you who the subject is without needing a pronoun. Russian does exactly the same with «знать»: to the stem «зна-» it adds «-ю», «-ешь», «-ет», «-ем», «-ете», «-ют». Your «sabes» and the Russian «знаешь» are the same mechanism: stem + person ending. And the tú/usted opposition is marked the same way: you say «tú sabes» (2nd person) and «usted sabe» (3rd person); Russian says «ты знаешь» and «вы знаете», also with different endings. Same cognitive job: address is marked in the verb ending.\n\nThe inevitable part: Russian has a single present form, no progressive. In Spanish «sé» and «estoy sabiendo» are two forms (though «saber» rarely takes the progressive, other verbs do: «como» vs «estoy comiendo»). Russian has no second form: «я знаю» covers «sé» and «estoy sabiendo» and «suelo saber». It's fewer grammatical decisions, not more. And «я не знаю» is your «no sé»: the negation «не» from Lesson 4 before the verb, like your «no».",
      },
      table: {
        caption: {
          es: "I спряжение (знать): presente (я знаю / ты знаешь / …)",
          en: "I conjugation (знать): present (я знаю / ты знаешь / …)",
        },
        headers: [
          { es: "pronombre", en: "pronoun" },
          { es: "forma", en: "form" },
          { es: "desinencia", en: "ending" },
          { es: "significado", en: "meaning" },
        ],
        rows: [
          { label: { es: "я", en: "I" }, cells: ["знаю", "-ю", "yo sé"] },
          { label: { es: "ты", en: "you (tú)" }, cells: ["знаешь", "-ешь", "tú sabes"] },
          { label: { es: "он / она", en: "he / she" }, cells: ["знает", "-ет", "él/ella sabe"] },
          { label: { es: "мы", en: "we" }, cells: ["знаем", "-ем", "nosotros sabemos"] },
          { label: { es: "вы", en: "you (usted/pl)" }, cells: ["знаете", "-ете", "usted(es) sabe(n)"] },
          { label: { es: "они", en: "they" }, cells: ["знают", "-ют", "ellos saben"] },
        ],
      },
      examples: [
        { ru: "Я знаю Анну.", es: "Yo conozco a Ana. / Yo sé de Ana.", en: "I know Anna." },
        { ru: "Ты знаешь, где аптека?", es: "¿Sabes dónde está la farmacia? (tú)", en: "Do you know where the pharmacy is? (tú)" },
        { ru: "Он не знает.", es: "Él no sabe.", en: "He doesn't know." },
        { ru: "Мы знаем русский.", es: "Nosotros sabemos ruso.", en: "We know Russian." },
        { ru: "Вы знаете Ивана?", es: "¿Conoce usted a Iván? (usted)", en: "Do you know Ivan? (usted)" },
        { ru: "Они не знают, где метро.", es: "Ellos no saben dónde está el metro.", en: "They don't know where the metro is." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa con «знать» en presente.", en: "Complete with 'знать' in the present." },
          ru: "я ___",
          options: ["знаю", "знаешь", "знает", "знают"],
          answer: "знаю",
          explanation: { es: "1.ª sg I спр: я знаю (-ю).", en: "1st sg I conj: я знаю (-ю)." },
          trap: { es: "Trampa: 1.ª sg es -ю (я знаю); -ешь es 2.ª sg (ты).", en: "Trap: 1st sg is -ю (я знаю); -ешь is 2nd sg (ты)." },
        },
        {
          prompt: { es: "Completa con «знать» en presente.", en: "Complete with 'знать' in the present." },
          ru: "ты ___",
          options: ["знаешь", "знаю", "знает", "знаете"],
          answer: "знаешь",
          explanation: { es: "2.ª sg I спр: ты знаешь (-ешь).", en: "2nd sg I conj: ты знаешь (-ешь)." },
          trap: { es: "Trampa: la marca -ешь es la pista de I спр (II спр sería -ишь).", en: "Trap: the -ешь mark is the I conj clue (II conj would be -ишь)." },
        },
        {
          prompt: { es: "Completa con «знать» en presente.", en: "Complete with 'знать' in the present." },
          ru: "они ___",
          options: ["знают", "знает", "знаю", "знаете"],
          answer: "знают",
          explanation: { es: "3.ª pl I спр: они знают (-ют).", en: "3rd pl I conj: они знают (-ют)." },
          trap: { es: "Trampa: 3.ª pl es -ют (они знают); -ет es 3.ª sg (он).", en: "Trap: 3rd pl is -ют (они знают); -ет is 3rd sg (он)." },
        },
        {
          prompt: { es: "Completa con la negación.", en: "Complete with the negation." },
          ru: "Я ___ знаю.",
          options: ["не", "нет", "ни", "а"],
          answer: "не",
          explanation: { es: "«не» delante del verbo: «я не знаю» (Урок 4 + Урок 5).", en: "'не' before the verb: 'я не знаю' (Lesson 4 + Lesson 5)." },
          trap: { es: "Trampa: la negación del verbo usa «не» (no «нет», que es respuesta/ausencia).", en: "Trap: verb negation uses 'не' (not 'нет', which is response/absence)." },
        },
        {
          prompt: { es: "¿Cuántas formas de presente tiene el ruso (como «sé» / «estoy sabiendo» en español)?", en: "How many present forms does Russian have (like 'I know' / 'I am knowing' in English)?" },
          ru: "я знаю",
          options: ["una", "dos", "tres", "cuatro"],
          answer: "una",
          explanation: { es: "El ruso tiene una sola forma de presente (я знаю cubre todos los matices).", en: "Russian has a single present form (я знаю covers all nuances)." },
          trap: { es: "Trampa: sin progresivo/habitual; el contexto o un adverbio aclara.", en: "Trap: no progressive/habitual; context or an adverb clarifies." },
        },
        {
          prompt: { es: "Completa con «знать» en presente.", en: "Complete with 'знать' in the present." },
          ru: "вы ___",
          options: ["знаете", "знаешь", "знает", "знают"],
          answer: "знаете",
          explanation: { es: "2.ª pl/usted I спр: вы знаете (-ете).", en: "2nd pl/usted I conj: вы знаете (-ете)." },
          trap: { es: "Trampa: «вы знаете» (usted, -ете); «ты знаешь» (tú, -ешь).", en: "Trap: 'вы знаете' (usted, -ете); 'ты знаешь' (tú, -ешь)." },
        },
      ],
      // Sin linkTheory: el sistema pleno I+II спр llega en Урок 8 (mencionado en why)
    },

    // ---- 5.4 «Как вас зовут? — Меня зовут Виктор.» ----
    {
      id: "l5-name-construction",
      ruleStructured: {
        lead: { es: "«Как вас зовут?» (¿cómo se llama?) / «Меня зовут Виктор.» (me llamo Víctor). Construcción impersonal con «зовут» (3.ª pl de «звать», llamar) + pronombre acusativo (меня/тебя/вас/его/её/их). «Как?» = cómo. tú: «Как тебя зовут?» / usted: «Как вас зовут?».", en: "'Как вас зовут?' (how are you called?) / 'Меня зовут Виктор.' (my name is Victor). Impersonal construction with 'зовут' (3rd pl of 'звать', to call) + accusative pronoun (меня/тебя/вас/его/её/их). 'Как?' = how. tú: 'Как тебя зовут?' / usted: 'Как вас зовут?'." },
        points: [
          { tag: { es: "зовут", en: "зовут" }, text: { es: "3.ª pl de «звать» (llamar); construcción impersonal «¿cómo le llaman?».", en: "3rd pl of 'звать' (to call); impersonal construction 'how do they call you?'." } },
          { tag: { es: "меня", en: "меня" }, text: { es: "Acusativo de «я» (me): «Меня зовут Виктор» = me llaman Víctor.", en: "Accusative of 'я' (me): 'Меня зовут Виктор' = they call me Victor." } },
          { tag: { es: "тебя / вас", en: "тебя / вас" }, text: { es: "tú: «Как тебя зовут?»; usted: «Как вас зовут?» (reutiliza ты/вы, Урок 3).", en: "tú: 'Как тебя зовут?'; usted: 'Как вас зовут?' (reuses ты/вы, Lesson 3)." } },
          { tag: { es: "его / её / их", en: "его / её / их" }, text: { es: "«Его зовут Антон» (él se llama Antón); «Её зовут Анна»; «Их зовут…».", en: "'Его зовут Антон' (his name is Anton); 'Её зовут Анна'; 'Их зовут…'." } },
          { tag: { es: "Как?", en: "Как?" }, text: { es: "«Как?» = cómo (interrogativo de modo); «Как вас зовут?» = ¿cómo se llama?", en: "'Как?' = how (manner question word); 'Как вас зовут?' = how are you called?" } },
          { tag: { es: "= Урок 12", en: "= Lesson 12" }, text: { es: "Pronombres en acusativo como bloque; la declinación plena de pronombres llega en Урок 12.", en: "Pronouns in the accusative as a block; the full pronoun declension arrives in Lesson 12." } },
        ],
      },
      title: {
        es: "«Как вас зовут? — Меня зовут Виктор.» (зовут + pron. acusativo)",
        en: "'Как вас зовут? — Меня зовут Виктор.' (зовут + acc. pronoun)",
      },
      rule: {
        es: "El Урок 5 introduce una de las construcciones más útiles del A1: presentarse y preguntar el nombre. La pregunta «Как вас зовут?» significa literalmente «¿cómo le llaman?» y se construye con la palabra interrogativa de modo «Как» (cómo), el pronombre personal en acusativo «вас» (a usted, acusativo de «вы») y la forma verbal «зовут», que es la 3.ª persona del plural del verbo «звать» (llamar); se trata de una construcción impersonal (sin sujeto explícito), equivalente al español «¿cómo se llama usted?», donde el ruso usa la 3.ª plural «зовут» (literalmente «llaman») en lugar del reflexivo español «se llama». La respuesta «Меня зовут Виктор» sigue el mismo patrón: «меня» (acusativo de «я», me) + «зовут» + el nombre, literalmente «me llaman Víctor», es decir, «me llamo Víctor». Los pronombres personales aparecen aquí en su forma de acusativo, introducidos como un bloque en el Урок 5: «меня» (me, de «я»), «тебя» (te, de «ты»), «вас» (a usted/es, de «вы»), «его» (lo, de «он»), «её» (la, de «она»), «нас» (nos, de «мы»), «их» (los, de «они»); estos pronombres acusativos se usarán también en otros contextos (el objeto directo con verbos como «знать»: «Я знаю Анну» / «Я знаю его»), y su declinación plena (todos los casos) se trata en el Урок 12, pero el Урок 5 los introduce en la construcción fija «меня/тебя/вас зовут». La oposición tú/usted se marca en el pronombre acusativo: «Как тебя зовут?» (tú, «тебя») frente a «Как вас зовут?» (usted/plural, «вас»), paralelo a ты/вы del Урок 3 y al imperativo Дай/Дайте del Урок 4. La palabra interrogativa «Как» (cómo) es nueva y se añade a las interrogativas básicas de la Fase I: «Кто» (quién, Урок 2), «Что» (qué, Урок 2), «Где» (dónde, Урок 4), «Когда» (cuándo, Урок 4), «Чей» (de quién, Урок 5) y ahora «Как» (cómo), completando un repertorio de seis interrogativas A1. La construcción «меня зовут + nombre» es la fórmula estándar de presentación en ruso, más natural que una eventual traducción literal de «yo me llamo» (no se dice «я называюсь» en A1), y conviene memorizarla como bloque junto con la pregunta «Как вас зовут?».",
        en: "Lesson 5 introduces one of the most useful A1 constructions: introducing oneself and asking the name. The question 'Как вас зовут?' means literally 'how do they call you?' and is built with the manner question word 'Как' (how), the personal pronoun in the accusative 'вас' (you, accusative of 'вы') and the verb form 'зовут', which is the 3rd person plural of the verb 'звать' (to call); it is an impersonal construction (no explicit subject), equivalent to Spanish '¿cómo se llama usted?', where Russian uses the 3rd plural 'зовут' (literally 'they call') instead of the Spanish reflexive 'se llama'. The answer 'Меня зовут Виктор' follows the same pattern: 'меня' (accusative of 'я', me) + 'зовут' + the name, literally 'they call me Victor', that is, 'my name is Victor'. The personal pronouns appear here in their accusative form, introduced as a block in Lesson 5: 'меня' (me, of 'я'), 'тебя' (you, of 'ты'), 'вас' (you, of 'вы'), 'его' (him, of 'он'), 'её' (her, of 'она'), 'нас' (us, of 'мы'), 'их' (them, of 'они'); these accusative pronouns will also be used in other contexts (the direct object with verbs like 'знать': 'Я знаю Анну' / 'Я знаю его'), and their full declension (all cases) is treated in Lesson 12, but Lesson 5 introduces them in the fixed construction 'меня/тебя/вас зовут'. The tú/usted opposition is marked in the accusative pronoun: 'Как тебя зовут?' (tú, 'тебя') versus 'Как вас зовут?' (usted/plural, 'вас'), parallel to ты/вы from Lesson 3 and the imperative Дай/Дайте from Lesson 4. The question word 'Как' (how) is new and is added to the basic interrogatives of Phase I: 'Кто' (who, Lesson 2), 'Что' (what, Lesson 2), 'Где' (where, Lesson 4), 'Когда' (when, Lesson 4), 'Чей' (whose, Lesson 5) and now 'Как' (how), completing a repertoire of six A1 interrogatives. The construction 'меня зовут + name' is the standard introduction formula in Russian, more natural than a possible literal translation of 'yo me llamo' (one does not say 'я называюсь' at A1), and it is worth memorizing as a block together with the question 'Как вас зовут?'.",
      },
      why: {
        es: "Lo que el ruso hace con «меня зовут Виктор» tú lo haces también en español, aunque tu fórmula educada sea otra. Tu versión estándar es «me llamo Víctor»: un reflexivo, «me» (a mí) + «llamo» (verbo en 1.ª). Pero tú también dices «me llaman Víctor» cuando hablas de cómo te nombran otros — y esa es exactamente la construcción rusa: «меня» (acusativo, «me») + «зовут» (3.ª plural, «llaman»), sin sujeto, como «me llaman». La pregunta «Как вас зовут?» es tu «¿cómo le llaman?» literal, no tu «¿cómo se llama?» reflexivo. El ruso eligió la versión impersonal (le llaman); el español, la reflexiva (se llama). Las dos hacen el mismo trabajo: decir el nombre sin atribuir la acción a nadie concreto.\n\nLo inevitable: los pronombres «меня/тебя/вас/его/её» son tus pronombres de objeto «me/te/lo/la/se» — el acusativo, la forma que toma el pronombre cuando recibe la acción. Aquí aparecen como bloque fijo en una fórmula de supervivencia, antes de aprender su declinación plena (Урок 12), igual que tú usabas «me/te/lo/la» mucho antes de estudiar los pronombres. Y «Как» (cómo) es la sexta interrogativa A1: pregunta por el modo, como tu «cómo».",
        en: "What Russian does with «меня зовут Виктор» you also do in Spanish, though your polite formula is different. Your standard version is «me llamo Víctor»: a reflexive, «me» (myself) + «llamo» (1st-person verb). But you also say «me llaman Víctor» when you talk about how others name you — and that is exactly the Russian construction: «меня» (accusative, «me») + «зовут» (3rd plural, «they call»), with no subject, like «me llaman». The question «Как вас зовут?» is your «¿cómo le llaman?» word for word, not your reflexive «¿cómo se llama?». Russian chose the impersonal version (they call you); Spanish chose the reflexive (you call yourself). Both do the same job: state the name without attributing the action to anyone specific.\n\nThe inevitable part: the pronouns «меня/тебя/вас/его/её» are your object pronouns «me/te/lo/la/se» — the accusative, the form the pronoun takes when it receives the action. Here they appear as a fixed block in a survival formula, before learning their full declension (Lesson 12), just as you used «me/te/lo/la» long before studying pronouns. And «Как» (how) is the sixth A1 interrogative: it asks for manner, like your «cómo».",
      },
      table: {
        caption: {
          es: "«Как вас зовут? — Меня зовут…» (зовут + pron. acusativo)",
          en: "'Как вас зовут? — Меня зовут…' (зовут + acc. pronoun)",
        },
        headers: [
          { es: "pron. acus.", en: "acc. pronoun" },
          { es: "persona", en: "person" },
          { es: "tratamiento", en: "address" },
          { es: "ejemplo", en: "example" },
        ],
        rows: [
          { label: { es: "меня", en: "меня" }, cells: ["я → меня (me)", "1.ª sg", "—", "Меня зовут Виктор."] },
          { label: { es: "тебя", en: "тебя" }, cells: ["ты → тебя (te)", "2.ª sg", "tú", "Как тебя зовут?"] },
          { label: { es: "вас", en: "вас" }, cells: ["вы → вас (a usted)", "2.ª pl/usted", "usted", "Как вас зовут?"] },
          { label: { es: "его", en: "его" }, cells: ["он → его (lo)", "3.ª sg m", "—", "Его зовут Антон."] },
          { label: { es: "её", en: "её" }, cells: ["она → её (la)", "3.ª sg f", "—", "Её зовут Анна."] },
        ],
      },
      examples: [
        { ru: "Как вас зовут? (usted)", es: "¿Cómo se llama usted?", en: "What is your name? (usted)" },
        { ru: "Как тебя зовут? (tú)", es: "¿Cómo te llamas?", en: "What is your name? (tú)" },
        { ru: "Меня зовут Виктор.", es: "Me llamo Víctor.", en: "My name is Victor." },
        { ru: "Его зовут Антон.", es: "Él se llama Antón.", en: "His name is Anton." },
        { ru: "Её зовут Анна.", es: "Ella se llama Ana.", en: "Her name is Anna." },
        { ru: "А как вас зовут? — Меня зовут Иван.", es: "¿Y cómo se llama usted? — Me llamo Iván.", en: "And what is your name? — My name is Ivan." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa la pregunta («¿cómo se llama usted?»).", en: "Complete the question ('what is your name?', formal)." },
          ru: "___ вас зовут?",
          options: ["Как", "Что", "Кто", "Где"],
          answer: "Как",
          explanation: { es: "«Как» = cómo (interrogativo de modo); «Как вас зовут?».", en: "'Как' = how (manner interrogative); 'Как вас зовут?'." },
          trap: { es: "Trampa: «Что» (qué) no encaja; se pregunta por el modo/nombre → Как.", en: "Trap: 'Что' (what) does not fit; one asks for the manner/name → Как." },
        },
        {
          prompt: { es: "Completa («me llamo»).", en: "Complete ('my name is')." },
          ru: "___ зовут Виктор.",
          options: ["Меня", "Мне", "Я", "Моё"],
          answer: "Меня",
          explanation: { es: "«меня» (acus. de «я») + зовут: «Меня зовут Виктор».", en: "'меня' (acc. of 'я') + зовут: 'Меня зовут Виктор'." },
          trap: { es: "Trampa: «Мне» es dativo; el acusativo de «я» es «меня».", en: "Trap: 'Мне' is dative; the accusative of 'я' is 'меня'." },
        },
        {
          prompt: { es: "Completa la pregunta (informal: «tú»).", en: "Complete the question (informal: 'tú')." },
          ru: "Как ___ зовут?",
          options: ["тебя", "вас", "его", "её"],
          answer: "тебя",
          explanation: { es: "tú → «тебя»: «Как тебя зовут?» (Урок 3: ты/вы).", en: "tú → 'тебя': 'Как тебя зовут?' (Lesson 3: ты/вы)." },
          trap: { es: "Trampa: «вас» es usted; tú es «тебя».", en: "Trap: 'вас' is usted; tú is 'тебя'." },
        },
        {
          prompt: { es: "Completa con el verbo («se llama»).", en: "Complete with the verb ('is called')." },
          ru: "Его ___ Антон.",
          options: ["зовут", "знает", "зовёт", "знают"],
          answer: "зовут",
          explanation: { es: "«зовут» (3.ª pl impersonal): «Его зовут Антон».", en: "'зовут' (3rd pl impersonal): 'Его зовут Антон'." },
          trap: { es: "Trampa: no se usa «зовёт» (3.ª sg); la fórmula es impersonal «зовут».", en: "Trap: one does not use 'зовёт' (3rd sg); the formula is impersonal 'зовут'." },
        },
        {
          prompt: { es: "Completa con el nombre («Ana»).", en: "Complete with the name ('Anna')." },
          ru: "Её зовут ___",
          options: ["Анна", "Анну", "Анны", "Анной"],
          answer: "Анна",
          explanation: { es: "El nombre va en nominativo: «Её зовут Анна» (no acus. «Анну»).", en: "The name goes in the nominative: 'Её зовут Анна' (not acc. 'Анну')." },
          trap: { es: "Trampa: tras «зовут» el nombre queda en nominativo (Анна), no en acusativo.", en: "Trap: after 'зовут' the name stays in the nominative (Анна), not accusative." },
        },
        {
          prompt: { es: "¿Qué persona del verbo es?", en: "Which person of the verb is it?" },
          ru: "зовут",
          options: ["3.ª pl", "3.ª sg", "1.ª sg", "2.ª sg"],
          answer: "3.ª pl",
          explanation: { es: "«зовут» = 3.ª pl de «звать»; construcción impersonal «le llaman».", en: "'зовут' = 3rd pl of 'звать'; impersonal construction 'they call you'." },
          trap: { es: "Trampa: es 3.ª plural (они зовут, sin sujeto), no 3.ª sg «зовёт».", en: "Trap: it is 3rd plural (они зовут, no subject), not 3rd sg 'зовёт'." },
        },
      ],
      // Sin linkTheory: la declinación plena de pronombres llega en Урок 12 (mencionado en why)
    },

    // ---- 5.5 «Чьи это вещи?» (síntesis: plural + poss + Это) ----
    {
      id: "l5-things-asking",
      ruleStructured: {
        lead: { es: "«Чьи это вещи?» (¿de quién son estas cosas?): síntesis de plural + posesivo + Это. «Чьи» (pl) + «это» (invariable) + sustantivo plural (вещи). Vocabulario de cosas en plural: книги, карандаши, столы, окна, словари, ручки, вещи.", en: "'Чьи это вещи?' (whose things are these?): synthesis of plural + possessive + Это. 'Чьи' (pl) + 'это' (invariable) + plural noun (вещи). Plural things vocabulary: книги, карандаши, столы, окна, словари, ручки, вещи." },
        points: [
          { tag: { es: "Чьи + это + pl", en: "Чьи + это + pl" }, text: { es: "«Чьи это вещи?» (¿de quién son estas cosas?); Чьи concierta con cosa plural.", en: "'Чьи это вещи?' (whose things are these?); Чьи agrees with plural thing." } },
          { tag: { es: "вещи", en: "вещи" }, text: { es: "«вещь» (ж, -ь) → plural «вещи» (-ь→-и).", en: "'вещь' (f, -ь) → plural 'вещи' (-ь→-и)." } },
          { tag: { es: "Это + poss + pl", en: "Это + poss + pl" }, text: { es: "«Это ваши вещи?» (¿son estas sus cosas?); Это invariable + poss pl + sust pl.", en: "'Это ваши вещи?' (are these your things?); invariable Это + poss pl + noun pl." } },
          { tag: { es: "vocab pl", en: "vocab pl" }, text: { es: "книги, карандаши, столы, окна, словари, ручки, вещи, письма.", en: "книги, карандаши, столы, окна, словари, ручки, вещи, письма." } },
          { tag: { es: "= Уроки 1-5", en: "= Lessons 1-5" }, text: { es: "Síntesis: Это (Урок 1) + род (Урок 2) + poss (Урок 3) + plural/Чей (Урок 5).", en: "Synthesis: Это (Lesson 1) + gender (Lesson 2) + poss (Lesson 3) + plural/Чей (Lesson 5)." } },
        ],
      },
      title: {
        es: "«Чьи это вещи?»: síntesis plural + posesivo + Это",
        en: "'Чьи это вещи?': synthesis plural + possessive + Это",
      },
      rule: {
        es: "El Урок 5 cierra con un речевой образец que sintetiza varias piezas: «Чьи это вещи?» (¿de quién son estas cosas?), donde «Чьи» es el posesivo interrogativo en plural (que concierta con la cosa plural «вещи»), «это» es la construcción de identificación invariable del Урок 1, y «вещи» es el plural de «вещь» (cosa, femenino en -ь, cuyo plural es -и: вещь→вещи). Esta pregunta combina, por tanto, el plural de sustantivos (Урок 5), el posesivo interrogativo Чей/Чья/Чьё/Чьи (Урок 5), la construcción «Это» invariable (Урок 1) y la concordancia de género y número (Урок 2, 5), mostrando cómo las piezas de los cinco primeros уроки se acumulan en un enunciado A1 completo. La respuesta sigue el patrón del posesivo: «—Мои вещи.» (mis cosas), «—Наши вещи.» (nuestras cosas), «—Его вещи.» (sus cosas, de él), donde el posesivo va en plural (мои/наши/его) concordando con «вещи». El vocabulario de cosas en plural que aparece en este речевой образец incluye sustantivos de los tres géneros y permite practicar las reglas de plural: «книги» (de книга, ж, tras г→-и), «карандаши» (de карандаш, м, tras ш→-и), «столы» (de стол, м cons→-ы), «окна» (de окно, с -о→-а), «словари» (de словарь, м -ь→-и), «ручки» (de ручка, ж, tras к→-и), «письма» (de письмо, с -о→-а), «вещи» (de вещь, ж -ь→-и). La pregunta afirmativa correspondiente es «Это ваши вещи?» (¿son estas sus cosas?), donde «Это» (invariable) + «ваши» (posesivo plural, una sola forma para los tres géneros) + «вещи» (sustantivo plural) forman la identificación en plural; la negativa es «Это не ваши вещи.» (estas no son sus cosas), con la «не» del Урок 4. Este речевой образец es además el puente hacia el Урок 6 (повторение), que consolida precisamente estos contenidos: la identificación, la posesión, el plural y las preguntas, junto con la conjugación de «знать» y la presentación «Как вас зовут», forman el repertorio completo de la Fase I que el Урок 6 repasa.",
        en: "Lesson 5 closes with a речевой образец synthesizing several pieces: 'Чьи это вещи?' (whose things are these?), where 'Чьи' is the interrogative possessive in the plural (agreeing with the plural thing 'вещи'), 'это' is the invariable identification construction from Lesson 1, and 'вещи' is the plural of 'вещь' (thing, feminine in -ь, whose plural is -и: вещь→вещи). This question thus combines the plural of nouns (Lesson 5), the interrogative possessive Чей/Чья/Чьё/Чьи (Lesson 5), the invariable 'Это' construction (Lesson 1) and gender and number agreement (Lesson 2, 5), showing how the pieces of the first five lessons accumulate in a complete A1 utterance. The answer follows the possessive pattern: '—Мои вещи.' (my things), '—Наши вещи.' (our things), '—Его вещи.' (his things), where the possessive goes in the plural (мои/наши/его) agreeing with 'вещи'. The plural things vocabulary appearing in this речевой образец includes nouns of all three genders and allows practicing the plural rules: 'книги' (from книга, f, after г→-и), 'карандаши' (from карандаш, m, after ш→-и), 'столы' (from стол, m cons→-ы), 'окна' (from окно, n -о→-а), 'словари' (from словарь, m -ь→-и), 'ручки' (from ручка, f, after к→-и), 'письма' (from письмо, n -о→-а), 'вещи' (from вещь, f -ь→-и). The corresponding affirmative question is 'Это ваши вещи?' (are these your things?), where 'Это' (invariable) + 'ваши' (plural possessive, one form for all three genders) + 'вещи' (plural noun) form the plural identification; the negative is 'Это не ваши вещи.' (these are not your things), with the 'не' from Lesson 4. This речевой образец is also the bridge to Lesson 6 (повторение), which consolidates precisely these contents: identification, possession, the plural and questions, together with the conjugation of 'знать' and the introduction 'Как вас зовут', form the complete Phase I repertoire that Lesson 6 reviews.",
      },
      why: {
        es: "«Чьи это вещи?» se construye como tu «¿de quién son estas cosas?»: misma pieza interrogativa de posesión, mismo verbo de identificación, mismo sustantivo plural. La diferencia está en cómo cada idioma empaqueta la pregunta. El español la reparte: «de quién» (preposición + pronombre, invariable) + «son» (verbo en plural) + «estas cosas» (demostrativo plural + sustantivo plural). El ruso la compacta: «Чьи» (interrogativo posesivo, ya en plural) + «это» (invariable) + «вещи» (sustantivo plural). Tu «de quién son estas cosas» y el ruso «Чьи это вещи» hacen la misma pregunta: ¿de quién son estas cosas?\n\nLo inevitable: «вещи» es el plural de «вещь» (ж, -ь→-и), como tus «lápiz→lápices» o «vez→veces»: el -ь se reescribe en -и, igual que tu -z en -c. Y la respuesta «—Мои» es tu «—mías»: pronombre posesivo en plural que concuerda con la cosa, igual que «mías» concuerda con «cosas». «Это» no concierta porque aquí es marca de identificación (como tu «son» sin sujeto: «son mis cosas»), no demostrativo. Y todo combina piezas de cinco уроков: Это (1), род (2), poss (3), neg (4), plural/Чей (5).",
        en: "«Чьи это вещи?» is built like your «¿de quién son estas cosas?»: same interrogative piece for possession, same identification verb, same plural noun. The difference is in how each language packages the question. Spanish spreads it out: «de quién» (preposition + pronoun, invariable) + «son» (plural verb) + «estas cosas» (plural demonstrative + plural noun). Russian compacts it: «Чьи» (interrogative possessive, already in plural) + «это» (invariable) + «вещи» (plural noun). Your «de quién son estas cosas» and the Russian «Чьи это вещи» ask the same: whose things are these?\n\nThe inevitable part: «вещи» is the plural of «вещь» (f, -ь→-и), like your «lápiz→lápices» or «vez→veces»: the -ь rewrites as -и, just as your -z rewrites as -c. And the answer «—Мои» is your «—mías»: a possessive pronoun in the plural agreeing with the thing, just as «mías» agrees with «cosas». «Это» doesn't agree because here it's an identification marker (like your subjectless «son»: «son mis cosas»), not a demonstrative. And it all combines pieces from five lessons: Это (1), род (2), poss (3), neg (4), plural/Чей (5).",
      },
      table: {
        caption: {
          es: "«Чьи это вещи?» — sintaxis: Чьи + это + sustantivo plural",
          en: "'Чьи это вещи?' — syntax: Чьи + это + plural noun",
        },
        headers: [
          { es: "pieza", en: "piece" },
          { es: "forma", en: "form" },
          { es: "función", en: "function" },
          { es: "origen", en: "source" },
        ],
        rows: [
          { label: { es: "Чьи", en: "Чьи" }, cells: ["posesivo interr. pl", "concierta con cosa pl", "Урок 5"] },
          { label: { es: "это", en: "это" }, cells: ["invariable", "identificación", "Урок 1"] },
          { label: { es: "вещи", en: "вещи" }, cells: ["sustantivo pl", "cosa plural (-ь→-и)", "Урок 5"] },
          { label: { es: "не (neg.)", en: "не (neg.)" }, cells: ["«Это не мои вещи»", "negación", "Урок 4"] },
        ],
      },
      examples: [
        { ru: "Чьи это вещи? —Мои.", es: "¿De quién son estas cosas? —Mías.", en: "Whose things are these? —Mine." },
        { ru: "Это ваши вещи?", es: "¿Son estas sus cosas? (usted)", en: "Are these your things? (usted)" },
        { ru: "Это не мои вещи, а твои.", es: "Estas no son mis cosas, sino tuyas.", en: "These are not my things, but yours." },
        { ru: "Чьи это книги? —Наши.", es: "¿De quién son estos libros? —Nuestros.", en: "Whose books are these? —Ours." },
        { ru: "Это его вещи, а это её вещи.", es: "Estas son sus cosas (de él), y estas son sus cosas (de ella).", en: "These are his things, and these are her things." },
        { ru: "Чьи это карандаши? —Мои карандаши.", es: "¿De quién son estos lápices? —Mis lápices.", en: "Whose pencils are these? —My pencils." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa la pregunta («¿de quién son?»).", en: "Complete the question ('whose are they?')." },
          ru: "___ это вещи?",
          options: ["Чьи", "Чей", "Чья", "Чьё"],
          answer: "Чьи",
          explanation: { es: "«вещи» plural → Чьи (interrogativo pl).", en: "'вещи' plural → Чьи (interrogative pl)." },
          trap: { es: "Trampa: «Чей» es м sg; el plural es «Чьи».", en: "Trap: 'Чей' is m sg; the plural is 'Чьи'." },
        },
        {
          prompt: { es: "Pasa a plural.", en: "Turn into the plural." },
          ru: "вещь → ___",
          options: ["вещи", "вещы", "вещя", "вещей"],
          answer: "вещи",
          explanation: { es: "ж -ь → -и: вещь→вещи.", en: "f -ь → -и: вещь→вещи." },
          trap: { es: "Trampa: -ь (f) → -и en plural, no -ы.", en: "Trap: -ь (f) → -и in plural, not -ы." },
        },
        {
          prompt: { es: "«Чьи это вещи?» — ___", en: "'Чьи это вещи?' — ___" },
          ru: "—___",
          options: ["Мои", "Мой", "Моя", "Моё"],
          answer: "Мои",
          explanation: { es: "«вещи» pl → posesivo pl: Мои (una forma m/ж/с).", en: "'вещи' pl → possessive pl: Мои (one form m/f/n)." },
          trap: { es: "Trampa: el posesivo plural es «Мои»; «Мой» es м sg.", en: "Trap: the possessive plural is 'Мои'; 'Мой' is m sg." },
        },
        {
          prompt: { es: "Completa con el posesivo («de él»).", en: "Complete with the possessive ('his')." },
          ru: "Это ___ вещи.",
          options: ["его", "её", "егой", "егые"],
          answer: "его",
          explanation: { es: "«его» invariable: «его вещи» (pl).", en: "'его' invariable: 'его вещи' (pl)." },
          trap: { es: "Trampa: «его» no cambia en plural: его вещь / его вещи.", en: "Trap: 'его' does not change in plural: его вещь / его вещи." },
        },
        {
          prompt: { es: "Completa con la conjunción.", en: "Complete with the conjunction." },
          ru: "Это не мои вещи, ___ твои.",
          options: ["а", "и", "но", "или"],
          answer: "а",
          explanation: { es: "«не ... а ...» (no X, sino Y); А del Урок 3.", en: "'не ... а ...' (not X, but Y); А from Lesson 3." },
          trap: { es: "Trampa: la oposición «no X sino Y» usa а, no «но» ni «и».", en: "Trap: the 'not X but Y' opposition uses а, not 'но' nor 'и'." },
        },
        {
          prompt: { es: "Pasa a plural.", en: "Turn into the plural." },
          ru: "ручка → ___",
          options: ["ручки", "ручкы", "ручка", "ручек"],
          answer: "ручки",
          explanation: { es: "Tras к → -и (no -ы): ручка→ручки.", en: "After к → -и (not -ы): ручка→ручки." },
          trap: { es: "Trampa: «ручкы» no existe; tras к,г,х,ж,ш,щ,ч → -и.", en: "Trap: 'ручкы' does not exist; after к,г,х,ж,ш,щ,ч → -и." },
        },
      ],
      // Sin linkTheory: puente al Урок 6 (повторение) y al Урок 7 (casos)
    },
  ],

  // ---------- 2. FÓRMULAS (речевые образцы) ----------
  formulas: [
    {
      id: "l5-f-how-called",
      title: {
        es: "¿Cómo se llama usted? — Как вас зовут? (Как + pron. acus. + зовут)",
        en: "What is your name? — Как вас зовут? (Как + acc. pronoun + зовут)",
      },
      patternRu: "Как + {тебя/вас/его/её/их} + зовут?",
      pattern: {
        es: "Pregunta de presentación impersonal: «Как» (cómo) + pronombre acusativo (тебя=tú / вас=usted) + «зовут» (3.ª pl de «звать», «le llaman»). Sin sujeto explícito.",
        en: "Impersonal introduction question: 'Как' (how) + accusative pronoun (тебя=tú / вас=usted) + 'зовут' (3rd pl of 'звать', 'they call you'). No explicit subject.",
      },
      slots: [
        { es: "Как (¿cómo?)", en: "Как (how?)" },
        { es: "pron. acus.: тебя (tú) / вас (usted)", en: "acc. pronoun: тебя (tú) / вас (usted)" },
        { es: "зовут (3.ª pl impersonal)", en: "зовут (3rd pl impersonal)" },
      ],
      examples: [
        { ru: "Как вас зовут? (usted)", es: "¿Cómo se llama usted?", en: "What is your name? (usted)" },
        { ru: "Как тебя зовут? (tú)", es: "¿Cómo te llamas?", en: "What is your name? (tú)" },
        { ru: "А как его зовут?", es: "¿Y cómo se llama él?", en: "And what is his name?" },
        { ru: "Как её зовут?", es: "¿Cómo se llama ella?", en: "What is her name?" },
      ],
      // Sin linkTheory: la declinación plena de pronombres llega en Урок 12
    },
    {
      id: "l5-f-my-name",
      title: {
        es: "Me llamo Víctor. — Меня зовут Виктор. (меня + зовут + nombre)",
        en: "My name is Victor. — Меня зовут Виктор. (меня + зовут + name)",
      },
      patternRu: "{Меня/Его/Её/Их} + зовут + {nombre}.",
      pattern: {
        es: "Presentación: pronombre acusativo (меня=me, его=lo, её=la, их=los) + «зовут» + nombre en nominativo. Construcción impersonal «me llaman X».",
        en: "Introduction: accusative pronoun (меня=me, его=him, её=her, их=them) + 'зовут' + name in the nominative. Impersonal construction 'they call me X'.",
      },
      slots: [
        { es: "pron. acus.: меня (yo) / его / её / их", en: "acc. pronoun: меня (me) / его / её / их" },
        { es: "зовут (3.ª pl)", en: "зовут (3rd pl)" },
        { es: "nombre (nominativo)", en: "name (nominative)" },
      ],
      examples: [
        { ru: "Меня зовут Виктор.", es: "Me llamo Víctor.", en: "My name is Victor." },
        { ru: "Меня зовут Анна.", es: "Me llamo Ana.", en: "My name is Anna." },
        { ru: "Его зовут Антон.", es: "Él se llama Antón.", en: "His name is Anton." },
        { ru: "Её зовут Мария.", es: "Ella se llama María.", en: "Her name is Maria." },
      ],
      // Sin linkTheory
    },
    {
      id: "l5-f-whose",
      title: {
        es: "¿De quién es este lápiz? ¿De quién son estos libros? — Чей это карандаш? Чьи это книги? (Чей/Чья/Чьё/Чьи + это + sust.)",
        en: "Whose pencil is this? Whose books are these? — Чей это карандаш? Чьи это книги? (Чей/Чья/Чьё/Чьи + это + noun)",
      },
      patternRu: "{Чей/Чья/Чьё/Чьи} + это + {sustantivo}? — {posesivo}.",
      pattern: {
        es: "Posesivo interrogativo «Чей» que concierta en género y número con la COSA poseída (no con el dueño): Чей(м) / Чья(ж) / Чьё(с) / Чьи(мн). Respuesta con el posesivo en la misma forma: Мой/Моя/Моё/Мои.",
        en: "Interrogative possessive 'Чей' agreeing in gender and number with the POSSESSED thing (not the owner): Чей(m) / Чья(f) / Чьё(n) / Чьи(pl). Answer with the possessive in the same form: Мой/Моя/Моё/Мои.",
      },
      slots: [
        { es: "Чей/Чья/Чьё/Чьи (con la cosa)", en: "Чей/Чья/Чьё/Чьи (with the thing)" },
        { es: "это (invariable)", en: "это (invariable)" },
        { es: "sustantivo (карандаш/книга/окно/книги)", en: "noun (карандаш/книга/окно/книги)" },
        { es: "respuesta: Мой/Моя/Моё/Мои", en: "answer: Мой/Моя/Моё/Мои" },
      ],
      examples: [
        { ru: "Чей это карандаш? —Мой. (м)", es: "¿De quién es este lápiz? —Mío.", en: "Whose pencil is this? —Mine." },
        { ru: "Чья это книга? —Моя. (ж)", es: "¿De quién es este libro? —Mío.", en: "Whose book is this? —Mine." },
        { ru: "Чьё это окно? —Моё. (с)", es: "¿De quién es esta ventana? —Mía.", en: "Whose window is this? —Mine." },
        { ru: "Чьи это книги? —Мои. (мн)", es: "¿De quién son estos libros? —Míos.", en: "Whose books are these? —Mine." },
      ],
      // Sin linkTheory: el genitivo de posesión llega en Урок 12
    },
    {
      id: "l5-f-i-know",
      title: {
        es: "Yo sé. / Yo no sé. — Я знаю. / Я не знаю. (I спр, знать, presente)",
        en: "I know. / I don't know. — Я знаю. / Я не знаю. (I conj, знать, present)",
      },
      patternRu: "{pronombre} + {не} + {знаю/знаешь/знает/знаем/знаете/знают}.",
      pattern: {
        es: "I спряжение, presente de «знать»: я знаю / ты знаешь / он знает / мы знаем / вы знаете / они знают. Negativo con «не» delante del verbo: «я не знаю». Una sola forma de presente (sin progresivo/habitual).",
        en: "I conjugation, present of 'знать': я знаю / ты знаешь / он знает / мы знаем / вы знаете / они знают. Negative with 'не' before the verb: 'я не знаю'. A single present form (no progressive/habitual).",
      },
      slots: [
        { es: "pronombre (я/ты/он/мы/вы/они)", en: "pronoun (я/ты/он/мы/вы/они)" },
        { es: "[не] (negativo, opcional)", en: "[не] (negative, optional)" },
        { es: "verbo: знаю/знаешь/знает/знаем/знаете/знают (-ю/-ешь/-ет/-ем/-ете/-ют)", en: "verb: знаю/знаешь/знает/знаем/знаете/знают (-ю/-ешь/-ет/-ем/-ете/-ют)" },
      ],
      examples: [
        { ru: "Я знаю.", es: "Yo sé.", en: "I know." },
        { ru: "Я не знаю.", es: "Yo no sé.", en: "I don't know." },
        { ru: "Ты знаешь, где аптека?", es: "¿Sabes dónde está la farmacia?", en: "Do you know where the pharmacy is?" },
        { ru: "Они не знают, где метро.", es: "Ellos no saben dónde está el metro.", en: "They don't know where the metro is." },
      ],
      // Sin linkTheory: el sistema pleno I+II спр llega en Урок 8
    },
  ],

  // ---------- 3. SÍNTESIS ----------
  synthesis: {
    title: {
      es: "Síntesis — Урок 5: множ. число (sustantivos + posesivos), Чей?/Чья?/Чьё?/Чьи?, I спряжение (знать) y «Как вас зовут? — Меня зовут…»",
      en: "Synthesis — Lesson 5: plural (nouns + possessives), Чей?/Чья?/Чьё?/Чьи?, I conjugation (знать) and 'Как вас зовут? — Меня зовут…'",
    },
    paragraphs: [
      {
        es: "El Урок 5 introduce cuatro piezas que amplían la Fase I: el plural de los sustantivos, el plural de los posesivos con el interrogativo «Чей», la primera conjugación verbal (I спр con «знать») y la fórmula de presentación «Как вас зовут? — Меня зовут…». La primera pieza, el plural nominativo de los sustantivos, se rige por el género y la última letra del singular, con una regla ortográfica central: tras las consonantes «к, г, х, ж, ш, щ, ч» se escribe «-и» y nunca «-ы» (ученик→ученики, карандаш→карандаши, книга→книги), regla que corrige el error más frecuente del hispanohablante («книгы»). Las desinencias son: masculinos en consonante → -ы (студент→студенты), en -й/-ь → -и (музей→музеи, словарь→словари); femeninos en -а/-я → -ы/-и (школа→школы, семья→семьи); neutros en -о → -а (окно→окна) y en -е/-ье → -я/-ья (море→моря, платье→платья). Los indeclinables extranjerismos (метро, кафе, такси) no cambian en plural, y los frecuentes desplazamientos de acento (окна́, дома́, учителя́) anticipan que el plural mueve a veces el acento, fenómeno que conviene escuchar y repetir.",
        en: "Lesson 5 introduces four pieces expanding Phase I: the plural of nouns, the plural of possessives with the interrogative 'Чей', the first verb conjugation (I conj with 'знать') and the introduction formula 'Как вас зовут? — Меня зовут…'. The first piece, the nominative plural of nouns, is governed by gender and the last letter of the singular, with a central spelling rule: after the consonants 'к, г, х, ж, ш, щ, ч' one writes '-и' and never '-ы' (ученик→ученики, карандаш→карандаши, книга→книги), a rule correcting the Spanish speaker's most frequent error ('книгы'). The endings are: masculines in a consonant → -ы (студент→студенты), in -й/-ь → -и (музей→музеи, словарь→словари); feminines in -а/-я → -ы/-и (школа→школы, семья→семьи); neuters in -о → -а (окно→окна) and in -е/-ье → -я/-ья (море→моря, платье→платья). Indéclinable loanwords (метро, кафе, такси) do not change in the plural, and the frequent stress shifts (окна́, дома́, учителя́) anticipate that the plural sometimes moves the stress, a phenomenon worth hearing and repeating.",
      },
      {
        es: "La segunda pieza, el plural de los posesivos y el interrogativo «Чей», simplifica y completa el sistema posesivo del Урок 3: en plural, los posesivos declinables (мой/твой/наш/ваш) colapsan los tres géneros en una sola forma (мои/твои/наши/ваши: «мои книги», «мои окна», «мои столы»), mientras que los invariables (его/её/их) siguen siéndolo («его книги»). El posesivo interrogativo «Чей» (¿de quién?) se declina como los posesivos y concierta en género y número con la COSA poseída (no con el dueño): «Чей это карандаш?» (м → Чей), «Чья это книга?» (ж → Чья), «Чьё это окно?» (с → Чьё), «Чьи это книги?» (мн → Чьи), con la respuesta en la misma forma (Мой/Моя/Моё/Мои); la regla clave es que «Чей» mira al género del sustantivo poseído, igual que «mi/mis» en español mira a la cosa, de modo que aunque el dueño sea mujer, un lápiz (м) pregunta «Чей». La tercera pieza, la I спряжение con «знать» (я знаю / ты знаешь / он знает / мы знаем / вы знаете / они знают; desinencias -ю/-ешь/-ет/-ем/-ете/-ют), es la primera conjugación plena del curso y muestra el mecanismo raíz + desinencia personal con un verbo regular y útil; el ruso tiene una sola forma de presente (sin progresivo/habitual), y la negación «я не знаю» combina la «не» del Урок 4 con la conjugación nueva, dando una frase de supervivencia clave. El Урок 5 se limita a «знать» como modelo; el sistema pleno (I+II спр, -СЯ, excepciones) llega en el Урок 8.",
        en: "The second piece, the plural of possessives and the interrogative 'Чей', simplifies and completes the possessive system of Lesson 3: in the plural, declinable possessives (мой/твой/наш/ваш) collapse the three genders into a single form (мои/твои/наши/ваши: 'мои книги', 'мои окна', 'мои столы'), while the invariable ones (его/её/их) remain so ('его книги'). The interrogative possessive 'Чей' (whose?) declines like the possessives and agrees in gender and number with the POSSESSED thing (not the owner): 'Чей это карандаш?' (m → Чей), 'Чья это книга?' (f → Чья), 'Чьё это окно?' (n → Чьё), 'Чьи это книги?' (pl → Чьи), with the answer in the same form (Мой/Моя/Моё/Мои); the key rule is that 'Чей' looks at the possessed noun's gender, just as 'mi/mis' in Spanish looks at the thing, so even if the owner is a woman, a pencil (m) asks 'Чей'. The third piece, the I conjugation with 'знать' (я знаю / ты знаешь / он знает / мы знаем / вы знаете / они знают; endings -ю/-ешь/-ет/-ем/-ете/-ют), is the course's first full conjugation and shows the stem + personal ending mechanism with a regular and useful verb; Russian has a single present form (no progressive/habitual), and the negation 'я не знаю' combines the 'не' from Lesson 4 with the new conjugation, giving a key survival phrase. Lesson 5 is limited to 'знать' as a model; the full system (I+II conj, -СЯ, exceptions) arrives in Lesson 8.",
      },
      {
        es: "La cuarta pieza, la fórmula de presentación «Как вас зовут? — Меня зовут Виктор», es la construcción más útil del A1 y reúne varias novedades: la palabra interrogativa de modo «Как» (cómo), que completa el set de seis interrogativas A1 (Кто/Что/Где/Когда/Чей/Как); la forma verbal impersonal «зовут» (3.ª pl de «звать», «le llaman»), una construcción sin sujeto que el ruso prefiere al reflexivo español «se llama»; y los pronombres personales en acusativo, introducidos como bloque (меня/тебя/вас/его/её/их), que aparecen en la fórmula fija «меня/тебя/вас зовут + nombre» y cuya declinación plena llega en el Урок 12. La oposición tú/usted se marca en el pronombre acusativo: «Как тебя зовут?» (tú) frente a «Как вас зовут?» (usted), prolongando la lógica ты/вы ya asentada (Урок 3 pronombres, Урок 4 imperativo, Урок 5 conjugación «ты знаешь / вы знаете»). El речевой образец «Чьи это вещи?» sintetiza finalmente todas las piezas del Урок 5 (plural + Чей + Esto) con las heredadas (Это del Урок 1, género del Урок 2, posesivos del Урок 3, negación del Урок 4), permitiendo ya construir enunciados plurales completos: afirmar («Это мои вещи»), preguntar («Чьи это вещи?» / «Это ваши вещи?») y negar («Это не мои вещи, а твои»). Tras el Урок 5, el alumno dispone del repertorio completo de la Fase I —identificación, género, animacidad, pronombres, posesivos, А/И, negación, localización, imperativo, presentación, plural, Чей y la conjugación de «знать»— que el Урок 6 (повторение) ordenará y controlará antes de pasar al Урок 7, donde empiezan los casos (acusativo) y los adjetivos.",
        en: "The fourth piece, the introduction formula 'Как вас зовут? — Меня зовут Виктор', is the most useful A1 construction and gathers several novelties: the manner question word 'Как' (how), completing the set of six A1 interrogatives (Кто/Что/Где/Когда/Чей/Как); the impersonal verb form 'зовут' (3rd pl of 'звать', 'they call you'), a subjectless construction Russian prefers to the Spanish reflexive 'se llama'; and personal pronouns in the accusative, introduced as a block (меня/тебя/вас/его/её/их), appearing in the fixed formula 'меня/тебя/вас зовут + name' whose full declension arrives in Lesson 12. The tú/usted opposition is marked in the accusative pronoun: 'Как тебя зовут?' (tú) versus 'Как вас зовут?' (usted), extending the already settled ты/вы logic (Lesson 3 pronouns, Lesson 4 imperative, Lesson 5 conjugation 'ты знаешь / вы знаете'). The речевой образец 'Чьи это вещи?' finally synthesizes all the pieces of Lesson 5 (plural + Чей + Это) with the inherited ones (Это from Lesson 1, gender from Lesson 2, possessives from Lesson 3, negation from Lesson 4), already allowing to build complete plural utterances: affirm ('Это мои вещи'), ask ('Чьи это вещи?' / 'Это ваши вещи?') and negate ('Это не мои вещи, а твои'). After Lesson 5, the learner has the complete Phase I repertoire —identification, gender, animacy, pronouns, possessives, А/И, negation, location, imperative, introduction, plural, Чей and the conjugation of 'знать'— that Lesson 6 (повторение) will order and control before moving to Lesson 7, where cases (accusative) and adjectives begin.",
      },
    ],
    algorithm: {
      title: { es: "Algoritmo del Урок 5: plural, Чей, знать, presentación", en: "Lesson 5 algorithm: plural, Чей, знать, introduction" },
      intro: {
        es: "Cinco pasos: ¿plural correcto? → ¿Чей/Чья/Чьё/Чьи? → ¿conjugación saber? → ¿cómo te llamas? → ¿síntesis?",
        en: "Five steps: correct plural? → Чей/Чья/Чьё/Чьи? → know conjugation? → what's your name? → synthesis?",
      },
      steps: [
        {
          id: "s1",
          num: 1,
          question: { es: "¿Formo el plural nominativo correcto?", en: "Do I form the correct nominative plural?" },
          guidance: { es: "Por género: м cons→-ы (pero tras к,г,х,ж,ш,щ,ч→-и); м -й/-ь→-и; ж -а/-я→-ы/-и; с -о→-а; с -е/-ье→-я/-ья. Indéclinables sin cambio.", en: "By gender: m cons→-ы (but after к,г,х,ж,ш,щ,ч→-и); m -й/-ь→-и; f -а/-я→-ы/-и; n -о→-а; n -е/-ье→-я/-ья. Indéclinables unchanged." },
          branches: [
            { id: "b1", label: { es: "м cons → -ы", en: "m cons → -ы" }, leadsTo: { es: "→ студент→студенты", en: "→ студент→студенты" } },
            { id: "b2", label: { es: "tras к,г,х,ж,ш,щ,ч → -и", en: "after к,г,х,ж,ш,щ,ч → -и" }, leadsTo: { es: "→ книга→книги, карандаш→карандаши", en: "→ книга→книги, карандаш→карандаши" } },
            { id: "b3", label: { es: "с -о → -а", en: "n -о → -а" }, leadsTo: { es: "→ окно→окна", en: "→ окно→окна" } },
          ],
          validation: { es: "✓ студенты / книги / карандаши / окна / моря.", en: "✓ студенты / книги / карандаши / окна / моря." },
        },
        {
          id: "s2",
          num: 2,
          question: { es: "¿Qué forma de Чей uso? (con la COSA)", en: "Which Чей form do I use? (with the THING)" },
          guidance: { es: "Чей(м) / Чья(ж) / Чьё(с) / Чьи(мн), concierta con el sustantivo poseído, no con el dueño.", en: "Чей(m) / Чья(f) / Чьё(n) / Чьи(pl), agrees with the possessed noun, not the owner." },
          branches: [
            { id: "b4", label: { es: "cosa м → Чей", en: "thing m → Чей" }, leadsTo: { es: "→ Чей это карандаш? —Мой.", en: "→ Чей это карандаш? —Мой." } },
            { id: "b5", label: { es: "cosa ж → Чья", en: "thing f → Чья" }, leadsTo: { es: "→ Чья это книга? —Моя.", en: "→ Чья это книга? —Моя." } },
            { id: "b6", label: { es: "cosa мн → Чьи", en: "thing pl → Чьи" }, leadsTo: { es: "→ Чьи это вещи? —Мои.", en: "→ Чьи это вещи? —Мои." } },
          ],
          validation: { es: "✓ Чей(м) / Чья(ж) / Чьё(с) / Чьи(мн).", en: "✓ Чей(m) / Чья(f) / Чьё(n) / Чьи(pl)." },
        },
        {
          id: "s3",
          num: 3,
          question: { es: "¿Conjugo «знать» en la persona correcta?", en: "Do I conjugate 'знать' in the correct person?" },
          guidance: { es: "I спр: я знаю / ты знаешь / он знает / мы знаем / вы знаете / они знают (-ю/-ешь/-ет/-ем/-ете/-ют). Neg.: «не» + verbo.", en: "I conj: я знаю / ты знаешь / он знает / мы знаем / вы знаете / они знают (-ю/-ешь/-ет/-ем/-ете/-ют). Neg.: 'не' + verb." },
          branches: [
            { id: "b7", label: { es: "yo → я знаю / я не знаю", en: "I → я знаю / я не знаю" }, leadsTo: { es: "→ Я не знаю.", en: "→ Я не знаю." } },
            { id: "b8", label: { es: "tú → ты знаешь", en: "you → ты знаешь" }, leadsTo: { es: "→ Ты знаешь?", en: "→ Ты знаешь?" } },
            { id: "b9", label: { es: "ellos → они знают", en: "they → они знают" }, leadsTo: { es: "→ Они не знают.", en: "→ Они не знают." } },
          ],
          validation: { es: "✓ знаю / знаешь / знает / знаем / знаете / знают.", en: "✓ знаю / знаешь / знает / знаем / знаете / знают." },
        },
        {
          id: "s4",
          num: 4,
          question: { es: "¿Cómo pregunto/presento el nombre?", en: "How do I ask/introduce the name?" },
          guidance: { es: "«Как + тебя/вас + зовут?» (tú/usted); «Меня зовут + nombre» (me llamo).", en: "'Как + тебя/вас + зовут?' (tú/usted); 'Меня зовут + name' (my name is)." },
          branches: [
            { id: "b10", label: { es: "tú → Как тебя зовут?", en: "tú → Как тебя зовут?" }, leadsTo: { es: "→ Как тебя зовут?", en: "→ Как тебя зовут?" } },
            { id: "b11", label: { es: "usted → Как вас зовут?", en: "usted → Как вас зовут?" }, leadsTo: { es: "→ Как вас зовут?", en: "→ Как вас зовут?" } },
            { id: "b12", label: { es: "me presento → Меня зовут…", en: "I introduce myself → Меня зовут…" }, leadsTo: { es: "→ Меня зовут Виктор.", en: "→ Меня зовут Виктор." } },
          ],
          validation: { es: "✓ Как тебя/вас зовут? / Меня зовут…", en: "✓ Как тебя/вас зовут? / Меня зовут…" },
        },
        {
          id: "s5",
          num: 5,
          question: { es: "¿Combino las piezas? (mini-diálogo)", en: "Do I combine the pieces? (mini-dialogue)" },
          guidance: { es: "«—Как вас зовут? —Меня зовут Виктор. —Чьи это вещи? —Мои. —Вы знаете, где аптека? —Я не знаю.»", en: "'—Как вас зовут? —Меня зовут Виктор. —Чьи это вещи? —Мои. —Вы знаете, где аптека? —Я не знаю.'" },
          validation: { es: "✓ Как зовут + Меня зовут + Чьи + Мои + знаете + не знаю.", en: "✓ Как зовут + Меня зовут + Чьи + Мои + знаете + не знаю." },
        },
      ],
    },
    formulaBlock: {
      slots: [
        { role: "noun", label: { es: "Множ. число (sustantivos: -ы/-и/-а/-я)", en: "Plural (nouns: -ы/-и/-а/-я)" } },
        { role: "pron", symbol: "+", label: { es: "Чей?/Чья?/Чьё?/Чьи? + posesivos pl (мои/твои/наши/ваши)", en: "Чей?/Чья?/Чьё?/Чьи? + possessive pl (мои/твои/наши/ваши)" } },
        { role: "verb", symbol: "+", label: { es: "I спр «знать» (я знаю / я не знаю)", en: "I conj 'знать' (я знаю / я не знаю)" } },
        { role: "pron", symbol: "+", label: { es: "«Как вас зовут? — Меня зовут…» (зовут + pron. acus.)", en: "'Как вас зовут? — Меня зовут…' (зовут + acc. pron.)" } },
      ],
      message: {
        es: "El Урок 5 se compone de cuatro capas: el plural de los sustantivos (reglas por género + regla ortográfica к,г,х,ж,ш,щ,ч→-и), el plural posesivo y el interrogativo Чей (concordancia con la cosa), la primera conjugación (I спр, «знать») y la fórmula de presentación «Как вас зовут? — Меня зовут…». Cuatro capas que completan el repertorio de la Fase I y dejan listo al alumno para el repaso del Урок 6.",
        en: "Lesson 5 is composed of four layers: the plural of nouns (rules by gender + spelling rule к,г,х,ж,ш,щ,ч→-и), the possessive plural and the interrogative Чей (agreement with the thing), the first conjugation (I conj, 'знать') and the introduction formula 'Как вас зовут? — Меня зовут…'. Four layers completing the Phase I repertoire and leaving the learner ready for Lesson 6's review.",
      },
      example: [
        { role: "adv", ru: "Как", gloss: { es: "cómo (interrog.)", en: "how (interrog.)" } },
        { role: "pron", ru: "вас", gloss: { es: "le/lo (formal)", en: "you (formal)" } },
        { role: "verb", ru: "зовут?", gloss: { es: "llaman? (fijo)", en: "(they) call? (fixed)" } },
        { role: "pron", ru: "Меня", gloss: { es: "me (я→меня)", en: "me (я→меня)" } },
        { role: "verb", ru: "зовут", gloss: { es: "llaman (fijo)", en: "(they) call (fixed)" } },
        { role: "noun", ru: "Виктор", gloss: { es: "Víctor (nombre)", en: "Victor (name)" } },
        { role: "pron", ru: "Чьи", gloss: { es: "de quién (pl)", en: "whose (pl)" } },
        { role: "dem", ru: "это", gloss: { es: "esto/es", en: "this/is" } },
        { role: "noun", ru: "вещи?", gloss: { es: "¿cosas? (pl)", en: "things? (pl)" } },
        { role: "pron", ru: "Мои.", gloss: { es: "mías (poss pl)", en: "mine (poss pl)" } },
        { role: "connector", ru: "А", gloss: { es: "y (contraste)", en: "and (contrast)" } },
        { role: "pron", ru: "вы", gloss: { es: "ustedes (pl)", en: "you (pl)" } },
        { role: "verb", ru: "знаете,", gloss: { es: "saben (I спр, pl)", en: "know (I conj, pl)" } },
        { role: "adv", ru: "где", gloss: { es: "dónde (lugar)", en: "where (place)" } },
        { role: "noun", ru: "аптека?", gloss: { es: "¿la farmacia?", en: "the pharmacy?" } },
      ],
      exampleGloss: { es: "—¿Cómo se llama usted? —Me llamo Víctor. —¿De quién son estas cosas? —Mías. ¿Y saben ustedes dónde está la farmacia?", en: "—What is your name? —My name is Victor. —Whose things are these? —Mine. And do you know where the pharmacy is?" },
    },
    buildChains: [
      {
        id: "bc-basic",
        title: { es: "Множ. число: reglas por género + к,г,х,ж,ш,щ,ч→-и", en: "Plural: rules by gender + к,г,х,ж,ш,щ,ч→-и" },
        level: "basic",
        steps: [
          { ru: "студент → студенты (м cons, -ы)", es: "estudiante → estudiantes (m cons, -ы)", en: "student → students (m cons, -ы)" },
          { ru: "ученик → ученики (tras к, -и)", es: "alumno → alumnos (tras к, -и)", en: "pupil → pupils (after к, -и)" },
          { ru: "карандаш → карандаши (tras ш, -и)", es: "lápiz → lápices (tras ш, -и)", en: "pencil → pencils (after ш, -и)" },
          { ru: "книга → книги (tras г, -и)", es: "libro → libros (tras г, -и)", en: "book → books (after г, -и)" },
          { ru: "окно → окна (с -о, -а)", es: "ventana → ventanas (n -о, -а)", en: "window → windows (n -о, -а)" },
        ],
        coloredExample: [
          { role: "dem", ru: "Это", gloss: { es: "estos son (pl)", en: "these are (pl)" } },
          { role: "noun", ru: "книги", gloss: { es: "libros (pl -и tras г)", en: "books (pl -и after г)" } },
          { role: "connector", ru: "и", gloss: { es: "y (lista)", en: "and (list)" } },
          { role: "noun", ru: "карандаши,", gloss: { es: "lápices (pl -и tras ш)", en: "pencils (pl -и after ш)" } },
          { role: "connector", ru: "а", gloss: { es: "y (contraste)", en: "and (contrast)" } },
          { role: "dem", ru: "это", gloss: { es: "estas son", en: "these are" } },
          { role: "noun", ru: "окна", gloss: { es: "ventanas (pl -а, n -о)", en: "windows (pl -а, n -о)" } },
        ],
        coloredExampleGloss: { es: "Estos son libros y lápices, y estas son ventanas.", en: "These are books and pencils, and these are windows." },
      },
      {
        id: "bc-medium",
        title: { es: "Чей?/Чья?/Чьё?/Чьи? + posesivos (con la COSA)", en: "Чей?/Чья?/Чьё?/Чьи? + possessives (with the THING)" },
        level: "medium",
        steps: [
          { ru: "Чей это карандаш? —Мой. (м)", es: "¿De quién es este lápiz? —Mío. (m)", en: "Whose pencil is this? —Mine. (m)" },
          { ru: "Чья это книга? —Моя. (ж)", es: "¿De quién es este libro? —Mío. (f)", en: "Whose book is this? —Mine. (f)" },
          { ru: "Чьё это окно? —Моё. (с)", es: "¿De quién es esta ventana? —Mía. (n)", en: "Whose window is this? —Mine. (n)" },
          { ru: "Чьи это книги? —Мои. (мн)", es: "¿De quién son estos libros? —Míos. (pl)", en: "Whose books are these? —Mine. (pl)" },
          { ru: "Чьи это вещи? —Наши. (мн)", es: "¿De quién son estas cosas? —Nuestras. (pl)", en: "Whose things are these? —Ours. (pl)" },
        ],
        coloredExample: [
          { role: "pron", ru: "Чьи", gloss: { es: "de quién (pl)", en: "whose (pl)" } },
          { role: "dem", ru: "это", gloss: { es: "esto/es", en: "this/is" } },
          { role: "noun", ru: "книги?", gloss: { es: "¿libros? (pl)", en: "books? (pl)" } },
          { role: "pron", ru: "Мои", gloss: { es: "mis (poss pl)", en: "my (poss pl)" } },
          { role: "noun", ru: "книги", gloss: { es: "libros (pl)", en: "books (pl)" } },
        ],
        coloredExampleGloss: { es: "¿De quién son estos libros? —Son mis libros.", en: "Whose books are these? —They are my books." },
      },
      {
        id: "bc-adv1",
        title: { es: "I спряжение «знать» + «я не знаю»", en: "I conjugation 'знать' + 'я не знаю'" },
        level: "advanced",
        steps: [
          { ru: "Я знаю Анну. (1.ª sg)", es: "Yo conozco a Ana. (1st sg)", en: "I know Anna. (1st sg)" },
          { ru: "Ты знаешь, где аптека? (2.ª sg)", es: "¿Sabes dónde está la farmacia? (2nd sg)", en: "Do you know where the pharmacy is? (2nd sg)" },
          { ru: "Он не знает. (3.ª sg, neg.)", es: "Él no sabe. (3rd sg, neg.)", en: "He doesn't know. (3rd sg, neg.)" },
          { ru: "Мы знаем русский. (1.ª pl)", es: "Nosotros sabemos ruso. (1st pl)", en: "We know Russian. (1st pl)" },
          { ru: "Они не знают, где метро. (3.ª pl)", es: "Ellos no saben dónde está el metro. (3rd pl)", en: "They don't know where the metro is. (3rd pl)" },
        ],
        coloredExample: [
          { role: "pron", ru: "Я", gloss: { es: "yo (1.ª sg)", en: "I (1st sg)" } },
          { role: "adv", ru: "не", gloss: { es: "no (partícula)", en: "not (particle)" } },
          { role: "verb", ru: "знаю", gloss: { es: "sé (I спр, 1.ª sg)", en: "know (I conj, 1st sg)" } },
          { role: "adv", ru: "где", gloss: { es: "dónde (lugar)", en: "where (place)" } },
          { role: "noun", ru: "метро", gloss: { es: "el metro", en: "the metro" } },
        ],
        coloredExampleGloss: { es: "No sé dónde está el metro.", en: "I don't know where the metro is." },
      },
      {
        id: "bc-adv2",
        title: { es: "Mini-diálogo A1: presentación + Чьи + saber", en: "A1 mini-dialogue: introduction + Чьи + know" },
        level: "advanced",
        steps: [
          { ru: "—Как вас зовут?", es: "—¿Cómo se llama usted?", en: "—What is your name?" },
          { ru: "—Меня зовут Виктор. А как тебя зовут?", es: "—Me llamo Víctor. ¿Y cómo te llamas?", en: "—My name is Victor. And what is your name? (tú)" },
          { ru: "—Меня зовут Анна. Чьи это вещи?", es: "—Me llamo Ana. ¿De quién son estas cosas?", en: "—My name is Anna. Whose things are these?" },
          { ru: "—Мои. А ты знаешь, где аптека?", es: "—Mías. ¿Y sabes dónde está la farmacia?", en: "—Mine. And do you know where the pharmacy is?" },
          { ru: "—Я не знаю. А Иван знает.", es: "—No lo sé. Pero Iván sí lo sabe.", en: "—I don't know. But Ivan knows." },
        ],
        coloredExample: [
          { role: "adv", ru: "Как", gloss: { es: "cómo", en: "how" } },
          { role: "pron", ru: "вас", gloss: { es: "le/lo", en: "you" } },
          { role: "verb", ru: "зовут?", gloss: { es: "llaman?", en: "(they) call?" } },
          { role: "pron", ru: "Меня", gloss: { es: "me", en: "me" } },
          { role: "verb", ru: "зовут", gloss: { es: "llaman", en: "(they) call" } },
          { role: "noun", ru: "Виктор", gloss: { es: "Víctor", en: "Victor" } },
          { role: "pron", ru: "Чьи", gloss: { es: "de quién (pl)", en: "whose (pl)" } },
          { role: "dem", ru: "это", gloss: { es: "esto/es", en: "this/is" } },
          { role: "noun", ru: "вещи?", gloss: { es: "¿cosas? (pl)", en: "things? (pl)" } },
          { role: "pron", ru: "Мои", gloss: { es: "mías (poss pl)", en: "mine (poss pl)" } },
          { role: "pron", ru: "Я", gloss: { es: "yo", en: "I" } },
          { role: "adv", ru: "не", gloss: { es: "no (part.)", en: "not (part.)" } },
          { role: "verb", ru: "знаю.", gloss: { es: "sé.", en: "know." } },
          { role: "connector", ru: "А", gloss: { es: "y (contraste)", en: "and (contrast)" } },
          { role: "noun", ru: "Иван", gloss: { es: "Iván", en: "Ivan" } },
          { role: "verb", ru: "знает", gloss: { es: "sabe (I спр, 3.ª sg)", en: "knows (I conj, 3rd sg)" } },
        ],
        coloredExampleGloss: { es: "Mini-diálogo que combina presentación, Чьи/posesivos y la conjugación de «знать».", en: "Mini-dialogue combining introduction, Чьи/possessives and the conjugation of 'знать'." },
      },
    ],
  },

  // ---------- 4. EJERCICIOS TEMÁTICOS ----------
  exercises: {
    themes: [
      {
        id: "l5-ex-plural",
        title: { es: "Множ. число существительных (-ы/-и/-а/-я)", en: "Noun plural (-ы/-и/-а/-я)" },
        desc: { es: "Aplica las reglas de plural nominativo por género y la regla ortográfica к,г,х,ж,ш,щ,ч→-и.", en: "Apply the nominative plural rules by gender and the spelling rule к,г,х,ж,ш,щ,ч→-и." },
        items: [
          {
            kind: "choice",
            id: "l5-p1",
            context: { es: "«студент» → plural.", en: "'студент' → plural." },
            sentenceRu: "студент → ___",
            sentence: { es: "estudiante → estudiantes", en: "student → students" },
            options: ["студенты", "студента", "студентов", "студентя"],
            answer: "студенты",
            explanation: { es: "м (cons) → -ы: студент→студенты.", en: "masculine (cons) → -ы: студент→студенты." },
          },
          {
            kind: "fill",
            id: "l5-p2",
            ruTemplate: "карандаш → ___ (tras ш)",
            answer: "карандаши",
            hint: { es: "Tras ш → -и (no -ы).", en: "After ш → -и (not -ы)." },
            options: ["карандаши", "карандашы", "карандаша", "карандашей"],
          },
          {
            kind: "error",
            id: "l5-p3",
            sentenceRu: "Это книгы и карандашы.",
            errorWord: "книгы",
            fixWord: "книги",
            explanation: { es: "Tras г → -и (no -ы): книга→книги; lo mismo «карандашы»→«карандаши».", en: "After г → -и (not -ы): книга→книги; same 'карандашы'→'карандаши'." },
          },
          {
            kind: "translate",
            id: "l5-p4",
            es: "Estas son ventanas. (окно, plural)",
            answer: "Это окна.",
            accept: ["Это окна.", "Это окна"],
            hint: { es: "с -о → -а: окно→окна.", en: "neuter -о → -а: окно→окна." },
          },
          {
            kind: "match",
            id: "l5-p5",
            adjRu: "книги",
            nounRu: "книга",
            gender: "f",
            gloss: { es: "«книга» (ж) → plural «книги» (tras г→-и)", en: "'книга' (f) → plural 'книги' (after г→-и)" },
          },
          {
            kind: "qa",
            id: "l5-p6",
            qRu: "Это окна или моры?",
            aRu: "Это окна и моря.",
            qGloss: { es: "¿Estas son ventanas o mares? (море→моры incorrecto)", en: "Are these windows or seas? (море→моры wrong)" },
            aGloss: { es: "Estas son ventanas y mares. (море→моря)", en: "These are windows and seas. (море→моря)" },
          },
        ],
      },
      {
        id: "l5-ex-possessive",
        title: { es: "Чей?/Чья?/Чьё?/Чьи? + plural de posesivos", en: "Чей?/Чья?/Чьё?/Чьи? + possessive plural" },
        desc: { es: "Usa el posesivo interrogativo Чей que concierta con la COSA, y el plural de los posesivos (мои/твои/наши/ваши).", en: "Use the interrogative possessive Чей agreeing with the THING, and the possessive plural (мои/твои/наши/ваши)." },
        items: [
          {
            kind: "choice",
            id: "l5-o1",
            context: { es: "«___ это книга?» (ж).", en: "'___ это книга?' (f)." },
            sentenceRu: "___ это книга?",
            sentence: { es: "¿De quién es este libro?", en: "Whose book is this?" },
            options: ["Чья", "Чей", "Чьё", "Чьи"],
            answer: "Чья",
            explanation: { es: "«книга» ж → Чья.", en: "'книга' feminine → Чья." },
          },
          {
            kind: "fill",
            id: "l5-o2",
            ruTemplate: "Чьи это книги? —___ (mías)",
            answer: "Мои",
            hint: { es: "Plural posesivo: Мои (una forma para los tres géneros).", en: "Possessive plural: Мои (one form for all three genders)." },
            options: ["Мои", "Мой", "Моя", "Моё"],
          },
          {
            kind: "error",
            id: "l5-o3",
            sentenceRu: "Это моя книги. (mis libros)",
            errorWord: "моя",
            fixWord: "мои",
            explanation: { es: "En plural, el posesivo es «мои» (una forma para los tres géneros), no «моя».", en: "In plural, the possessive is 'мои' (one form for all three genders), not 'моя'." },
          },
          {
            kind: "translate",
            id: "l5-o4",
            es: "¿De quién son estas cosas? —Mías.",
            answer: "Чьи это вещи? —Мои.",
            accept: ["Чьи это вещи? —Мои.", "Чьи это вещи? —Мои", "Чьи это вещи? Мои."],
            hint: { es: "Чьи (plural) + это + вещи + Мои (posesivo plural).", en: "Чьи (plural) + это + вещи + Мои (possessive plural)." },
          },
          {
            kind: "match",
            id: "l5-o5",
            adjRu: "Чей это карандаш",
            nounRu: "Чей",
            gender: "m",
            gloss: { es: "«Чей» concierta con la COSA (карандаш м), no con el dueño", en: "'Чей' agrees with the THING (карандаш m), not the owner" },
          },
          {
            kind: "qa",
            id: "l5-o6",
            qRu: "Чьи это книги — ваши или его?",
            aRu: "Это мои книги, а не его.",
            qGloss: { es: "¿De quién son estos libros —suyos (de ustedes) o suyos (de él)?", en: "Whose books are these —yours or his?" },
            aGloss: { es: "Son mis libros, no suyos (de él).", en: "They are my books, not his." },
          },
        ],
      },
      {
        id: "l5-ex-conjugation",
        title: { es: "I спряжение (знать): presente", en: "I conjugation (знать): present" },
        desc: { es: "Conjuga el verbo modelo «знать» en las seis personas del presente y forma el negativo «я не знаю».", en: "Conjugate the model verb 'знать' in the six persons of the present and form the negative 'я не знаю'." },
        items: [
          {
            kind: "choice",
            id: "l5-c1",
            context: { es: "«я» + «знать» → ___", en: "'я' + 'знать' → ___" },
            sentenceRu: "я ___",
            sentence: { es: "yo sé", en: "I know" },
            options: ["знаю", "знаешь", "знает", "знают"],
            answer: "знаю",
            explanation: { es: "1.ª persona singular I спр: я знаю (-ю).", en: "1st persona singular I conj: я знаю (-ю)." },
          },
          {
            kind: "fill",
            id: "l5-c2",
            ruTemplate: "ты ___ (sabes)",
            answer: "знаешь",
            hint: { es: "2.ª persona singular I спр: ты знаешь (-ешь).", en: "2nd persona singular I conj: ты знаешь (-ешь)." },
            options: ["знаешь", "знаю", "знает", "знаете"],
          },
          {
            kind: "error",
            id: "l5-c3",
            sentenceRu: "Они не знает, где метро.",
            errorWord: "знает",
            fixWord: "знают",
            explanation: { es: "«они» → 3.ª persona plural: знают (-ют), no «знает» (3.ª persona singular).", en: "'они' → 3rd persona plural: знают (-ют), not 'знает' (3rd persona singular)." },
          },
          {
            kind: "translate",
            id: "l5-c4",
            es: "Yo no sé dónde está el metro.",
            answer: "Я не знаю, где метро.",
            accept: ["Я не знаю, где метро.", "Я не знаю, где метро", "Я не знаю где метро."],
            hint: { es: "Я + не + знаю + где метро.", en: "Я + не + знаю + где метро." },
          },
          {
            kind: "match",
            id: "l5-c5",
            adjRu: "я знаю",
            nounRu: "знаю",
            gender: "m",
            gloss: { es: "«я знаю» = yo sé (1.ª sg, I спр, -ю)", en: "'я знаю' = I know (1st sg, I conj, -ю)" },
          },
          {
            kind: "qa",
            id: "l5-c6",
            qRu: "Ты знаешь, где аптека?",
            aRu: "Нет, я не знаю. А Иван знает.",
            qGloss: { es: "¿Sabes dónde está la farmacia?", en: "Do you know where the pharmacy is?" },
            aGloss: { es: "No, no lo sé. Pero Iván sí.", en: "No, I don't know. But Ivan does." },
          },
        ],
      },
      {
        id: "l5-ex-name",
        title: { es: "«Как вас зовут? — Меня зовут…»", en: "'Как вас зовут? — Меня зовут…'" },
        desc: { es: "Practica la fórmula de presentación con «зовут» y los pronombres acusativos меня/тебя/вас/его/её.", en: "Practice the introduction formula with 'зовут' and the accusative pronouns меня/тебя/вас/его/её." },
        items: [
          {
            kind: "choice",
            id: "l5-n1",
            context: { es: "«___ вас зовут?» (¿cómo se llama usted?).", en: "'___ вас зовут?' (what is your name, usted?)." },
            sentenceRu: "___ вас зовут?",
            sentence: { es: "¿Cómo se llama usted?", en: "What is your name? (usted)" },
            options: ["Как", "Что", "Кто", "Где"],
            answer: "Как",
            explanation: { es: "«Как» = cómo (interrogativo de modo).", en: "'Как' = how (manner interrogative)." },
          },
          {
            kind: "fill",
            id: "l5-n2",
            ruTemplate: "___ зовут Виктор. (me llamo Víctor)",
            answer: "Меня",
            hint: { es: "«меня» (acusativo de «я») + зовут.", en: "'меня' (undefined of 'я') + зовут." },
            options: ["Меня", "Мне", "Я", "Моё"],
          },
          {
            kind: "error",
            id: "l5-n3",
            sentenceRu: "Как вы зовут? (a una persona mayor, usted)",
            errorWord: "вы",
            fixWord: "вас",
            explanation: { es: "Tras «Как» va el pronombre acusativo: «вас» (no nominativo «вы»).", en: "After 'Как' goes the accusative pronoun: 'вас' (not nominative 'вы')." },
          },
          {
            kind: "translate",
            id: "l5-n4",
            es: "Me llamo Ana. ¿Y cómo te llamas?",
            answer: "Меня зовут Анна. А как тебя зовут?",
            accept: ["Меня зовут Анна. А как тебя зовут?", "Меня зовут Анна. А как тебя зовут", "Меня зовут Анна, а как тебя зовут?"],
            hint: { es: "Меня зовут + Анна + А + Как тебя зовут?", en: "Меня зовут + Анна + А + Как тебя зовут?" },
          },
          {
            kind: "match",
            id: "l5-n5",
            adjRu: "Меня зовут",
            nounRu: "меня",
            gender: "m",
            gloss: { es: "«меня» (acus. de «я») + зовут = me llamo", en: "'меня' (acc. of 'я') + зовут = my name is" },
          },
          {
            kind: "qa",
            id: "l5-n6",
            qRu: "Как его зовут? А как её зовут?",
            aRu: "Его зовут Антон, а её зовут Анна.",
            qGloss: { es: "¿Cómo se llama él? ¿Y cómo se llama ella?", en: "What is his name? And what is her name?" },
            aGloss: { es: "Él se llama Antón, y ella se llama Ana.", en: "His name is Anton, and her name is Anna." },
          },
        ],
      },
      {
        id: "l5-ex-things",
        title: { es: "«Чьи это вещи?»: síntesis plural + poss + Это", en: "'Чьи это вещи?': synthesis plural + poss + Это" },
        desc: { es: "Combina el plural, el posesivo Чьи y la construcción Это en enunciados sobre cosas plurales.", en: "Combine the plural, the possessive Чьи and the Это construction in utterances about plural things." },
        items: [
          {
            kind: "choice",
            id: "l5-t1",
            context: { es: "«___ это вещи?» (¿de quién son estas cosas?).", en: "'___ это вещи?' (whose things are these?)." },
            sentenceRu: "___ это вещи?",
            sentence: { es: "¿De quién son estas cosas?", en: "Whose things are these?" },
            options: ["Чьи", "Чей", "Чья", "Чьё"],
            answer: "Чьи",
            explanation: { es: "«вещи» plural → Чьи.", en: "'вещи' plural → Чьи." },
          },
          {
            kind: "fill",
            id: "l5-t2",
            ruTemplate: "вещь → ___ (plural)",
            answer: "вещи",
            hint: { es: "ж -ь → -и: вещь→вещи.", en: "feminine -ь → -и: вещь→вещи." },
            options: ["вещи", "вещы", "вещя", "вещей"],
          },
          {
            kind: "error",
            id: "l5-t3",
            sentenceRu: "Это не мои вещи, и твои.",
            errorWord: "и",
            fixWord: "а",
            explanation: { es: "«не ... а ...» (no X, sino Y); А contrastivo, no И.", en: "'не ... а ...' (not X, but Y); contrastive А, not И." },
          },
          {
            kind: "translate",
            id: "l5-t4",
            es: "¿Son estas sus cosas? —Sí, nuestras.",
            answer: "Это ваши вещи? —Да, наши.",
            accept: ["Это ваши вещи? —Да, наши.", "Это ваши вещи? —Да, наши", "Это ваши вещи? Да, наши."],
            hint: { es: "Это + ваши (plural) + вещи + Да + наши (plural).", en: "Это + ваши (plural) + вещи + Да + наши (plural)." },
          },
          {
            kind: "match",
            id: "l5-t5",
            adjRu: "Это мои вещи",
            nounRu: "мои",
            gender: "m",
            gloss: { es: "«мои» posesivo pl (m=ж=с) + вещи (sust pl)", en: "'мои' possessive pl (m=f=n) + вещи (noun pl)" },
          },
          {
            kind: "qa",
            id: "l5-t6",
            qRu: "Чьи это вещи — твои или наши?",
            aRu: "Это не мои вещи, а ваши.",
            qGloss: { es: "¿De quién son estas cosas —tuyas o nuestras?", en: "Whose things are these —yours or ours?" },
            aGloss: { es: "Estas no son mis cosas, sino suyas (de ustedes).", en: "These are not my things, but yours." },
          },
        ],
      },
      {
        id: "l5-ex-mixed",
        title: { es: "Repaso mixto: plural + Чей + знать + Как зовут", en: "Mixed review: plural + Чей + знать + Как зовут" },
        desc: { es: "Preguntas variadas que combinan las piezas del Урок 5 (plural, Чей, conjugación, presentación).", en: "Varied questions combining Lesson 5's pieces (plural, Чей, conjugation, introduction)." },
        items: [
          {
            kind: "choice",
            id: "l5-m1",
            context: { es: "«окно» → plural.", en: "'окно' → plural." },
            sentenceRu: "окно → ___",
            sentence: { es: "ventana → ventanas", en: "window → windows" },
            options: ["окна", "окны", "окни", "окнов"],
            answer: "окна",
            explanation: { es: "с -о → -а: окно→окна.", en: "neuter -о → -а: окно→окна." },
          },
          {
            kind: "fill",
            id: "l5-m2",
            ruTemplate: "Как ___ зовут? (tú, informal)",
            answer: "тебя",
            hint: { es: "tú → «тебя» (acusativo): Как тебя зовут?", en: "tú → 'тебя' (undefined): Как тебя зовут?" },
            options: ["тебя", "вас", "его", "её"],
          },
          {
            kind: "error",
            id: "l5-m3",
            sentenceRu: "Чья это карандаш? (lápiz, м)",
            errorWord: "Чья",
            fixWord: "Чей",
            explanation: { es: "«карандаш» м → Чей (no Чья, que es ж).", en: "'карандаш' masculine → Чей (not Чья, which is feminine)." },
          },
          {
            kind: "translate",
            id: "l5-m4",
            es: "—¿Cómo te llamas? —Me llamo Ana. ¿Sabes dónde están los libros?",
            answer: "—Как тебя зовут? —Меня зовут Анна. Ты знаешь, где книги?",
            accept: ["—Как тебя зовут? —Меня зовут Анна. Ты знаешь, где книги?", "Как тебя зовут? Меня зовут Анна. Ты знаешь, где книги?", "—Как тебя зовут? —Меня зовут Анна. Ты знаешь где книги?"],
            hint: { es: "Как тебя зовут + Меня зовут Анна + Ты знаешь + где книги.", en: "Как тебя зовут + Меня зовут Анна + Ты знаешь + где книги." },
          },
          {
            kind: "match",
            id: "l5-m5",
            adjRu: "Они знают",
            nounRu: "знают",
            gender: "m",
            gloss: { es: "«они знают» = ellos saben (3.ª pl, I спр, -ют)", en: "'они знают' = they know (3rd pl, I conj, -ют)" },
          },
          {
            kind: "qa",
            id: "l5-m6",
            qRu: "Чьи это словари? Вы знаете?",
            aRu: "Это мои словари. Я знаю.",
            qGloss: { es: "¿De quién son estos diccionarios? ¿Sabéis/sabe?", en: "Whose dictionaries are these? Do you know?" },
            aGloss: { es: "Son mis diccionarios. Lo sé.", en: "They are my dictionaries. I know." },
          },
        ],
      },
    ],
  },

  // ---------- 5. TEST DEL УРОК ----------
  lessonTest: {
    title: { es: "Test — Урок 5: множ. число (sustantivos + posesivos), Чей?/Чья?/Чьё?/Чьи?, I спряжение (знать) y «Как вас зовут? — Меня зовут…»", en: "Test — Lesson 5: plural (nouns + possessives), Чей?/Чья?/Чьё?/Чьи?, I conjugation (знать) and 'Как вас зовут? — Меня зовут…'" },
    desc: {
      es: "35 preguntas de respuesta libre, ordenadas de fácil a difícil. Al final recibes un diagnóstico con las áreas a reforzar.",
      en: "35 free-answer questions, ordered easy to hard. At the end you get a diagnosis with the areas to reinforce.",
    },
    questions: [
      // --- FÁCIL (1-12): identificación aislada ---
      { id: "l5-q1", difficulty: "easy", category: "plural", prompt: { es: "«студент» → plural.", en: "'студент' → plural." }, answer: "студенты", trap: { es: "м (cons) → -ы: студент→студенты.", en: "masculine (cons) → -ы: студент→студенты." } },
      { id: "l5-q2", difficulty: "easy", category: "plural", prompt: { es: "«карандаш» → plural.", en: "'карандаш' → plural." }, answer: "карандаши", trap: { es: "Tras ш → -и (no -ы).", en: "After ш → -и (not -ы)." } },
      { id: "l5-q3", difficulty: "easy", category: "plural", prompt: { es: "«окно» → plural.", en: "'окно' → plural." }, answer: "окна", trap: { es: "с -о → -а: окно→окна (acento окна́).", en: "neuter -о → -а: окно→окна (stress окна́)." } },
      { id: "l5-q4", difficulty: "easy", category: "posspron", prompt: { es: "«___ это книга?» (¿de quién?, ж).", en: "'___ это книга?' (whose?, f)." }, answer: "Чья", trap: { es: "«книга» ж → Чья; Чей sería м.", en: "'книга' feminine → Чья; Чей would be masculine." } },
      { id: "l5-q5", difficulty: "easy", category: "posspron", prompt: { es: "«Чей это карандаш? —___» (mío, м).", en: "'Чей это карандаш? —___' (mine, m)." }, answer: "Мой", trap: { es: "«карандаш» м → posesivo м: Мой.", en: "'карандаш' masculine → possessive masculine: Мой." } },
      { id: "l5-q6", difficulty: "easy", category: "conjugation", prompt: { es: "«я» + «знать» → ___ (yo sé).", en: "'я' + 'знать' → ___ (I know)." }, answer: "знаю", trap: { es: "1.ª persona singular I спр: я знаю (-ю).", en: "1st persona singular I conj: я знаю (-ю)." } },
      { id: "l5-q7", difficulty: "easy", category: "conjugation", prompt: { es: "«ты» + «знать» → ___ (tú sabes).", en: "'ты' + 'знать' → ___ (you know)." }, answer: "знаешь", trap: { es: "2.ª persona singular I спр: ты знаешь (-ешь); marca de I спр.", en: "2nd persona singular I conj: ты знаешь (-ешь); I conj mark." } },
      { id: "l5-q8", difficulty: "easy", category: "pron1", prompt: { es: "«___ вас зовут?» (¿cómo se llama usted?).", en: "'___ вас зовут?' (what is your name, usted?)." }, answer: "Как", trap: { es: "«Как» = cómo (interrogativo de modo).", en: "'Как' = how (manner interrogative)." } },
      { id: "l5-q9", difficulty: "easy", category: "pron1", prompt: { es: "«___ зовут Виктор.» (me llamo Víctor).", en: "'___ зовут Виктор.' (my name is Victor)." }, answer: "Меня", trap: { es: "«меня» (acusativo de «я») + зовут.", en: "'меня' (undefined of 'я') + зовут." } },
      { id: "l5-q10", difficulty: "easy", category: "gender", prompt: { es: "¿Género de «книга»? (м/ж/с)", en: "Gender of 'книга'? (m/f/n)" }, answer: "ж", trap: { es: "«книга» (-а) → ж → она.", en: "'книга' (-а) → feminine → она." } },
      { id: "l5-q11", difficulty: "easy", category: "eto", prompt: { es: "Traduce: «Estos son estudiantes.»", en: "Translate: 'These are students.'" }, answer: "Это студенты.", accept: ["Это студенты.", "Это студенты"], trap: { es: "Это + студенты (м cons plural, -ы).", en: "Это + студенты (masculine cons plural, -ы)." } },
      { id: "l5-q12", difficulty: "easy", category: "plural", prompt: { es: "«метро» → plural.", en: "'метро' → plural." }, answer: "метро", trap: { es: "«метро» indeclinable: forma única en plural.", en: "'метро' indeclinable: single form in plural." } },
      // --- MEDIO (13-26): completar / traducir corto ---
      { id: "l5-q13", difficulty: "medium", category: "plural", prompt: { es: "Traduce: «Estos son libros.»", en: "Translate: 'These are books.'" }, answer: "Это книги.", accept: ["Это книги.", "Это книги"], trap: { es: "книга→книги (tras г→-и, no -ы).", en: "книга→книги (after г→-и, not -ы)." } },
      { id: "l5-q14", difficulty: "medium", category: "plural", prompt: { es: "«словарь» → plural.", en: "'словарь' → plural." }, answer: "словари", trap: { es: "м -ь → -и: словарь→словари.", en: "masculine -ь → -и: словарь→словари." } },
      { id: "l5-q15", difficulty: "medium", category: "posspron", prompt: { es: "«Чьи это книги? —___» (mías).", en: "'Чьи это книги? —___' (mine)." }, answer: "Мои", trap: { es: "Plural posesivo: Мои (una forma para los tres géneros).", en: "Possessive plural: Мои (one form for all three genders)." } },
      { id: "l5-q16", difficulty: "medium", category: "posspron", prompt: { es: "«Это ___ книги.» (mis).", en: "'Это ___ книги.' (my)." }, answer: "мои", trap: { es: "Plural posesivo мои (no «моя» que es ж singular).", en: "Possessive plural мои (not 'моя' which is feminine singular)." } },
      { id: "l5-q17", difficulty: "medium", category: "conjugation", prompt: { es: "«они» + «знать» → ___ (ellos saben).", en: "'они' + 'знать' → ___ (they know)." }, answer: "знают", trap: { es: "3.ª persona plural I спр: они знают (-ют).", en: "3rd persona plural I conj: они знают (-ют)." } },
      { id: "l5-q18", difficulty: "medium", category: "conjugation", prompt: { es: "Traduce: «Yo no sé.»", en: "Translate: 'I don't know.'" }, answer: "Я не знаю.", accept: ["Я не знаю.", "Я не знаю", "Я не знаю."], trap: { es: "Я + не + знаю (не delante del verbo, Урок 4).", en: "Я + не + знаю (не before the verb, Lesson 4)." } },
      { id: "l5-q19", difficulty: "medium", category: "pron1", prompt: { es: "«Как ___ зовут?» (tú, informal).", en: "'Как ___ зовут?' (tú, informal)." }, answer: "тебя", trap: { es: "tú → «тебя» (acusativo); usted → «вас».", en: "tú → 'тебя' (undefined); usted → 'вас'." } },
      { id: "l5-q20", difficulty: "medium", category: "pron1", prompt: { es: "«Его ___ Антон.» (él se llama Antón).", en: "'Его ___ Антон.' (his name is Anton)." }, answer: "зовут", trap: { es: "«зовут» (3.ª persona plural impersonal); no «зовёт» (3.ª persona singular).", en: "'зовут' (3rd persona plural impersonal); not 'зовёт' (3rd persona singular)." } },
      { id: "l5-q21", difficulty: "medium", category: "gender", prompt: { es: "¿Género de «вещь» (cosa)? (м/ж/с)", en: "Gender of 'вещь' (thing)? (m/f/n)" }, answer: "ж", trap: { es: "«вещь» (-ь, ж) → она; plural вещи.", en: "'вещь' (-ь, feminine) → она; plural вещи." } },
      { id: "l5-q22", difficulty: "medium", category: "eto", prompt: { es: "«Чьи это ___?» (cosas).", en: "'Чьи это ___?' (things)." }, answer: "вещи", trap: { es: "вещь→вещи (ж -ь→-и); Чьи concierta con plural.", en: "вещь→вещи (feminine -ь→-и); Чьи agrees with plural." } },
      { id: "l5-q23", difficulty: "medium", category: "order", prompt: { es: "Ordena las palabras y escribe la frase:", en: "Order the words and write the sentence:" }, answer: "Это книги.", accept: ["Это книги.", "Это книги"], words: ["Это", "книги."], trap: { es: "Это + книги (plural, tras г→-и).", en: "Это + книги (plural, after г→-и)." } },
      { id: "l5-q24", difficulty: "medium", category: "posspron", prompt: { es: "Traduce: «¿De quién son estas cosas? —Mías.»", en: "Translate: 'Whose things are these? —Mine.'" }, answer: "Чьи это вещи? —Мои.", accept: ["Чьи это вещи? —Мои.", "Чьи это вещи? —Мои", "Чьи это вещи? Мои."], trap: { es: "Чьи (plural) + это + вещи + Мои (posesivo plural).", en: "Чьи (plural) + это + вещи + Мои (possessive plural)." } },
      { id: "l5-q25", difficulty: "medium", category: "plural", prompt: { es: "«ручка» → plural.", en: "'ручка' → plural." }, answer: "ручки", trap: { es: "Tras к → -и (no -ы): ручка→ручки.", en: "After к → -и (not -ы): ручка→ручки." } },
      { id: "l5-q26", difficulty: "medium", category: "conjugation", prompt: { es: "«вы» (usted) + «знать» → ___", en: "'вы' (usted) + 'знать' → ___" }, answer: "знаете", trap: { es: "2.ª persona plural/usted I спр: вы знаете (-ете); tú es «знаешь».", en: "2nd persona plural/usted I conj: вы знаете (-ете); tú is 'знаешь'." } },
      // --- DIFÍCIL (27-35): frases multi-pieza / mini-diálogo ---
      { id: "l5-q27", difficulty: "hard", category: "pron1", prompt: { es: "Traduce: «—¿Cómo se llama usted? —Me llamo Víctor.»", en: "Translate: '—What is your name? —My name is Victor.'" }, answer: "—Как вас зовут? —Меня зовут Виктор.", accept: ["—Как вас зовут? —Меня зовут Виктор.", "Как вас зовут? Меня зовут Виктор.", "—Как вас зовут? —Меня зовут Виктор."], trap: { es: "Как + вас + зовут? / Меня + зовут + Виктор.", en: "Как + вас + зовут? / Меня + зовут + Виктор." } },
      { id: "l5-q28", difficulty: "hard", category: "posspron", prompt: { es: "Traduce: «—¿De quién son estos libros? —Son nuestros.»", en: "Translate: '—Whose books are these? —They are ours.'" }, answer: "—Чьи это книги? —Наши.", accept: ["—Чьи это книги? —Наши.", "Чьи это книги? Наши.", "—Чьи это книги? —Наши."], trap: { es: "Чьи (plural) + это + книги + Наши (posesivo plural).", en: "Чьи (plural) + это + книги + Наши (possessive plural)." } },
      { id: "l5-q29", difficulty: "hard", category: "conjugation", prompt: { es: "Traduce: «Ellos no saben dónde está el metro.»", en: "Translate: 'They don't know where the metro is.'" }, answer: "Они не знают, где метро.", accept: ["Они не знают, где метро.", "Они не знают, где метро", "Они не знают где метро."], trap: { es: "Они + не + знают (3.ª persona plural) + где метро.", en: "Они + не + знают (3rd persona plural) + где метро." } },
      { id: "l5-q30", difficulty: "hard", category: "pron1", prompt: { es: "Traduce el mini-diálogo: «—¿Cómo te llamas? —Me llamo Ana. ¿Sabes dónde están los libros?»", en: "Translate the mini-dialogue: '—What is your name? —My name is Anna. Do you know where the books are?'" }, answer: "—Как тебя зовут? —Меня зовут Анна. Ты знаешь, где книги?", accept: ["—Как тебя зовут? —Меня зовут Анна. Ты знаешь, где книги?", "Как тебя зовут? Меня зовут Анна. Ты знаешь, где книги?", "—Как тебя зовут? —Меня зовут Анна. Ты знаешь где книги?"], trap: { es: "Как тебя зовут + Меня зовут Анна + Ты знаешь + где книги.", en: "Как тебя зовут + Меня зовут Анна + Ты знаешь + где книги." } },
      { id: "l5-q31", difficulty: "hard", category: "plural", prompt: { es: "«музей» → plural.", en: "'музей' → plural." }, answer: "музеи", trap: { es: "м -й → -и: музей→музеи (no «музея», que es genitivo singular).", en: "masculine -й → -и: музей→музеи (not 'музея', which is genitive singular)." } },
      { id: "l5-q32", difficulty: "hard", category: "gender", prompt: { es: "«Чей это карандаш?» — ¿el género de «Чей» depende del dueño o de la cosa?", en: "'Чей это карандаш?' — does the gender of 'Чей' depend on the owner or the thing?" }, answer: "de la cosa (карандаш м → Чей)", accept: ["de la cosa", "de la cosa (карандаш м → Чей)", "cosa", "of the thing", "thing"], trap: { es: "«Чей» concierta con la COSA (карандаш м → Чей), no con el dueño.", en: "'Чей' agrees with the THING (карандаш masculine → Чей), not the owner." } },
      { id: "l5-q33", difficulty: "hard", category: "order", prompt: { es: "Ordena las palabras y escribe la frase:", en: "Order the words and write the sentence:" }, answer: "Чьи это вещи?", accept: ["Чьи это вещи?", "Чьи это вещи"], words: ["Чьи", "это", "вещи?"], trap: { es: "Чьи (plural) + это + вещи (cosa plural).", en: "Чьи (plural) + это + вещи (thing plural)." } },
      { id: "l5-q34", difficulty: "hard", category: "conjugation", prompt: { es: "Conjuga «знать» en 1.ª sg, 2.ª sg (tú) y 3.ª pl (separado por «/»).", en: "Conjugate 'знать' in 1st sg, 2nd sg (tú) and 3rd pl (separated by '/')." }, answer: "знаю / знаешь / знают", accept: ["знаю / знаешь / знают", "знаю/знаешь/знают", "знаю, знаешь, знают"], trap: { es: "я знаю (-ю) / ты знаешь (-ешь) / они знают (-ют).", en: "я знаю (-ю) / ты знаешь (-ешь) / они знают (-ют)." } },
      { id: "l5-q35", difficulty: "hard", category: "eto", prompt: { es: "Traduce la presentación completa: «—¿Cómo se llama usted? —Me llamo Víctor. ¿De quién son estas cosas? —Son mías. ¿Sabe usted dónde están los libros?»", en: "Translate the full introduction: '—What is your name? —My name is Victor. Whose things are these? —They are mine. Do you know where the books are?'" }, answer: "—Как вас зовут? —Меня зовут Виктор. Чьи это вещи? —Мои. Вы знаете, где книги?", accept: ["—Как вас зовут? —Меня зовут Виктор. Чьи это вещи? —Мои. Вы знаете, где книги?", "Как вас зовут? Меня зовут Виктор. Чьи это вещи? Мои. Вы знаете, где книги?", "—Как вас зовут? —Меня зовут Виктор. —Чьи это вещи? —Мои. —Вы знаете, где книги?"], trap: { es: "Как вас зовут + Меня зовут Виктор + Чьи это вещи + Мои + Вы знаете где книги.", en: "Как вас зовут + Меня зовут Виктор + Чьи это вещи + Мои + Вы знаете где книги." } },
    ],
  },
};
