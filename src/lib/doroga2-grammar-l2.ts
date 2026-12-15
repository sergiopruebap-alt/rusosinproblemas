import type { DorogaModule } from "./doroga1-grammar";

// ============================================================
//  FASE I · УРОК 2 (Дорога в Россию 2, базовый B1)
//  PDF: «Дорога в Россию 2» (базовый уровень), Урок 2 (págs. 38–70).
//  Речевые образцы (verbatim del libro):
//    «Я встретил в аэропорту своего старого друга.
//     Антон спросил Тома, куда он пойдёт сегодня вечером.»
//  Грамматический материал del урок (verbatim del índice del libro):
//    • Основные значения винительного падежа: 1) объект;
//      2) конструкция «кто похож на кого»; 3) время;
//      4) направление движения.
//    • Местоимение «свой» в винительном падеже.
//    • Глаголы движения: пойти/поехать, прийти/приехать,
//      уйти/уехать; идти/ходить, ехать/ездить.
//    • Прямая/косвенная речь.
//    • Сложноподчинённое предложение со словом «который»
//      в винительном падеже.
//  Textos del урок: «Что я люблю», «Внук Юрия Гагарина», «Завтрак».
//  Es la SEGUNDA lección del Libro 2 (базовый B1): el alumno ya sabe
//  el pasado y el gobierno de casos del Урок 1 y ahora profundiza en
//  los 4 valores del acusativo, свой en acusativo, los verbos de
//  movimiento (prefijados СВ y las parejas НСВ), la转报到 косвенная
//  речь (sin retroceso de tiempo como en español) y la subordinada
//  con «который» en acusativo.
// ============================================================

export const B2L2_MODULE: DorogaModule = {
  id: "b2-l2",
  book: 2,
  lesson: 2,
  fase: "I",
  urokTitleRu: "Я встретил в аэропорту своего старого друга. Антон спросил Тома, куда он пойдёт сегодня вечером.",
  urokTitleEs: "Encontré en el aeropuerto a mi viejo amigo. Antón le preguntó a Tomás adónde iba a ir esa tarde.",
  skill: {
    es: "Dominar los cuatro valores del винительный падеж: 1) objeto directo (animado: вижу друга / своего друга; inanimado: люблю свой родной город); 2) construcción «похож на кого» (parecido a: «Сын похож на своего отца»); 3) tiempo repetido (каждую неделю / каждый день / каждую пятницу); 4) dirección de movimiento (куда? — иду в школу, еду в Москву).\nDeclinar местоимение «свой» en acusativo (свой / своего / свою / своих) y aplicar la regla reflexiva: en 3.ª persona свой = posesión del sujeto («Художник любит своего друга» = su propio amigo), его/её/их = de otro.\nConjugar los verbos de movimiento СВ prefijados — пойти/поехать (arrancar), прийти/приехать (llegar), уйти/уехать (irse) — con su gobierno куда?(4) / откуда?(2) / к кому?(3); y manejar la oposición НСВ идти (unidireccional, en progreso) vs ходить (multidireccional/habitual), ехать vs ездить.\nTransformar directa→косвенная речь: enunciados con что (sin retroceso de tiempo, como en español), preguntas con palabra interrogativa (sin inversión, sin «?»), preguntas sí/no con ли (tu «si»), imperativo→infinitivo.\nConstruir subordinadas con «который» en acusativo (которую f inanim, которого m anim) para el objeto directo: «книга, которую я хочу купить» / «друг, которого давно не видел».",
    en: "Master the four values of the accusative case: 1) direct object (animate: вижу друга / своего друга; inanimate: люблю свой родной город); 2) the «похож на кого» construction (resemblance: «Сын похож на своего отца»); 3) repeated time (каждую неделю / каждый день / каждую пятницу); 4) direction of motion (куда? — иду в школу, еду в Москву).\nDecline the pronoun «свой» in the accusative (свой / своего / свою / своих) and apply the reflexive rule: in the 3rd person свой = the subject's possession («Художник любит своего друга» = his own friend), его/её/их = someone else's.\nConjugate the prefixed СВ motion verbs — пойти/поехать (set off), прийти/приехать (arrive), уйти/уехать (leave) — with their government куда?(4) / откуда?(2) / к кому?(3); and handle the НСВ opposition идти (unidirectional, in progress) vs ходить (multidirectional/habitual), ехать vs ездить.\nTransform direct→indirect speech: statements with что (no tense backshift, as in Spanish), wh-questions (no inversion, no «?»), yes/no questions with ли (your «si»), imperative→infinitive.\nBuild subordinate clauses with «который» in the accusative (которую f inanim, которого m anim) for the direct object: «книга, которую я хочу купить» / «друг, которого давно не видел».",
  },
  requires: ["b2-l1"], // parte del Урок 1 (pasado + gobierno de casos) ya adquirido.

  // ---------- 1. SUB-TARJETAS DE GRAMÁTICA PURA ----------
  subCards: [
    // ---- 1.1 Винительный падеж (4): objeto, похож на, tiempo, dirección ----
    {
      id: "b2l2-acc",
      title: {
        es: "Винительный падеж (4): objeto, похож на, tiempo, dirección",
        en: "Accusative case (4): object, похож на, time, direction",
      },
      ruleStructured: {
        lead: {
          es: "El урок 2 reúne los CUATRO valores fundamentales del винительный падеж: 1) objeto directo (кого? что? — animado como genitivo, inanimado como nominativo); 2) construcción «кто похож на кого?» (parecido a); 3) tiempo repetido (каждую неделю / каждый день); 4) dirección de movimiento (куда? — в + acusativo).",
          en: "Lesson 2 gathers the FOUR fundamental values of the accusative case: 1) direct object (кого? что? — animate like genitive, inanimate like nominative); 2) the «кто похож на кого?» construction (resemblance); 3) repeated time (каждую неделю / каждый день); 4) direction of motion (куда? — в + accusative).",
        },
        points: [
          { tag: { es: "1) объект", en: "1) object" }, text: { es: "«Бабушка, я нашла твою старую шляпу.» / «Видишь этого симпатичного молодого человека?» — animado: В.=Р. (друга, человека); inanimado: В.=И. (шляпу, место).", en: "«Бабушка, я нашла твою старую шляпу.» / «Видишь этого симпатичного молодого человека?» — animate: acc.=gen.; inanimate: acc.=nom." } },
          { tag: { es: "2) похож на", en: "2) похож на" }, text: { es: "«Сын похож на своего отца.» / «Дочь похожа на свою мать.» — на + acusativo (на кого? / на что?).", en: "«Сын похож на своего отца.» / «Дочь похожа на свою мать.» — на + accusative (на кого? / на что?)." } },
          { tag: { es: "3) время", en: "3) time" }, text: { es: "«Каждую неделю мы ходим в бассейн.» / «каждую пятницу играю в теннис» / «каждый понедельник занимаюсь» — acusativo de tiempo repetido, invariable en forma.", en: "«Каждую неделю мы ходим в бассейн.» / «каждую пятницу играю в теннис» — accusative of repeated time, invariable in form." } },
          { tag: { es: "4) направление", en: "4) direction" }, text: { es: "«иду в школу» / «еду в Москву» / «пойдём на футбол» — куда? + в/на + acusativo (dirección hacia un destino).", en: "«иду в школу» / «еду в Москву» / «пойдём на футбол» — куда? + в/на + accusative (direction toward a destination)." } },
          { tag: { es: "preguntas", en: "questions" }, text: { es: "кого?/что? (objeto); на кого?/на что? (parecido); каждую...? (tiempo); куда? (dirección).", en: "кого?/что? (object); на кого?/на что? (resemblance); каждую...? (time); куда? (direction)." } },
        ],
      },
      rule: {
        es: "El урок 2 del базовый presenta de forma unificada los cuatro valores esenciales del винительный падеж (caso 4), que el hispanohablante debe reconocer como un solo caso que cubre cuatro trabajos distintos. PRIMER VALOR — objeto directo: la pregunta es «кого?» (animado) o «что?» (inanimado); el animado masculino tiene В.=Р. (вижу друга, вижу этого симпатичного молодого человека), mientras que el inanimado y el femenino tienen acusativo propio (нашла твою старую шляпу, ищу свободное место, вспоминаю свою родную улицу). SEGUNDO VALOR — construcción «похож на кого?» (parecido a): el adjetivo «похож» rige «на + acusativo»: «Сын похож на своего отца», «Дочь похожа на свою мать», «Братья похожи друг на друга», «Карандаш похож на ручку». TERCER VALOR — tiempo repetido: el acusativo marca la frecuencia con «каждый/каждую/каждое + sustantivo»: «Каждую неделю мы ходим в бассейн», «каждую пятницу играю в теннис», «каждый понедельник занимаюсь в библиотеке», «каждую среду плаваю в бассейне»; la forma es invariable y no admite preposición. CUARTO VALOR — dirección de movimiento: la pregunta «куда?» se responde con «в/на + acusativo»: «иду в школу», «еду в Москву», «пойдём на футбол», «ходит в бассейн». La trampa del hispanohablante es mezclar los valores (usar preposición en el tiempo, u omitir la marca en el parecido «похож на»); cada valor tiene su pregunta — кого?/что?, на кого?, каждую?, куда? — y su construcción propia.",
        en: "Lesson 2 of the basic level presents in a unified way the four essential values of the accusative case (case 4), which the Spanish speaker must recognize as a single case covering four different jobs. FIRST VALUE — direct object: the question is «кого?» (animate) or «что?» (inanimate); the animate masculine has acc.=gen. (вижу друга), while the inanimate and the feminine have their own accusative (нашла твою старую шляпу, вспоминаю свою родную улицу). SECOND VALUE — the «похож на кого?» construction (resemblance): the adjective «похож» governs «на + accusative»: «Сын похож на своего отца», «Дочь похожа на свою мать». THIRD VALUE — repeated time: the accusative marks frequency with «каждый/каждую/каждое + noun»: «Каждую неделю мы ходим в бассейн», «каждую пятницу играю в теннис»; the form is invariable and takes no preposition. FOURTH VALUE — direction of motion: the question «куда?» is answered with «в/на + accusative»: «иду в школу», «еду в Москву», «пойдём на футбол». The Spanish speaker's trap is to mix the values (using a preposition in time, or omitting the mark in resemblance «похож на»); each value has its question — кого?/что?, на кого?, каждую?, куда? — and its own construction.",
      },
      why: {
        es: "El acusativo ruso hace lo que tu «a» española hace en cuatro trabajos distintos. Marcas al objeto animado con la «a personal» («veo al amigo»), encadenas el parecido con «parecerse a» («me parezco a mi abuela»), apuntas la dirección con «ir a» («voy a casa») y hasta repites el tiempo con «cada semana». Cuatro usos, cuatro «a». El ruso los unifica en un solo caso: el acusativo. Por eso «вижу друга» (objeto), «похож на бабушку» (parecido, con «на»), «иду в школу» (dirección, con «в») y «каждую неделю» (tiempo) comparten la misma operación mental: marcar el destino del verbo.\n\nLo inevitable es el tiempo: el español dice «cada semana» sin flexión, pero tú ya sabes que «semana» es femenino. El ruso simplemente lo marca: «каждую неделю», «каждую пятницу», «каждый день». La marca -ую/-ий es tu «cada» español haciéndose visible. Y el parecido con «на» es tu «parecerse a» calcado: la misma preposición de contacto, el mismo caso acusativo detrás.",
        en: "The Russian accusative does what your Spanish «a» does in four different jobs. You mark the animate object with the personal «a» («veo al amigo»), chain resemblance with «parecerse a» («me parezco a mi abuela»), point direction with «ir a» («voy a casa») and even repeat time with «cada semana». Four uses, four «a». Russian unifies them in one case: the accusative. That is why «вижу друга» (object), «похож на бабушку» (resemblance, with «на»), «иду в школу» (direction, with «в») and «каждую неделю» (time) share the same mental operation: marking the verb's destination.\n\nWhat is inevitable is time: Spanish says «cada semana» with no inflection, but you already know «semana» is feminine. Russian simply marks it: «каждую неделю», «каждую пятницу», «каждый день». The -ую/-ий mark is your Spanish «cada» becoming visible. And the resemblance with «на» is your «parecerse a» calqued: the same contact preposition, the same accusative case behind it.",
      },
      table: {
        caption: {
          es: "Los 4 valores del винительный: objeto, похож на, tiempo, dirección",
          en: "The 4 values of the accusative: object, похож на, time, direction",
        },
        headers: [
          { es: "valor", en: "value" },
          { es: "pregunta", en: "question" },
          { es: "construcción", en: "construction" },
          { es: "ejemplo", en: "example" },
        ],
        rows: [
          { label: { es: "1) объект", en: "1) object" }, cells: ["кого? / что?", "В. (anim.=Р., inanim.=И.)", "вижу друга / нашла твою шляпу"] },
          { label: { es: "2) похож на", en: "2) похож на" }, cells: ["на кого? / на что?", "похож на + В.", "Сын похож на своего отца."] },
          { label: { es: "3) время", en: "3) time" }, cells: ["каждую...?", "каждый/каждую + sust В.", "Каждую неделю ходим в бассейн."] },
          { label: { es: "4) направление", en: "4) direction" }, cells: ["куда?", "в/на + В.", "иду в школу, еду в Москву."] },
        ],
      },
      examples: [
        { ru: "Бабушка, я нашла твою старую шляпу.", es: "Abuela, encontré tu sombrero viejo.", en: "Grandma, I found your old hat." },
        { ru: "Видишь этого симпатичного молодого человека?", es: "¿Ves a ese joven simpático?", en: "Do you see that nice young man?" },
        { ru: "Сын похож на своего отца.", es: "El hijo se parece a su padre.", en: "The son looks like his father." },
        { ru: "Дочь похожа на свою мать.", es: "La hija se parece a su madre.", en: "The daughter looks like her mother." },
        { ru: "Каждую неделю мы ходим в бассейн.", es: "Cada semana vamos a la piscina.", en: "Every week we go to the pool." },
        { ru: "иду в школу, еду в Москву, пойдём на футбол", es: "voy a la escuela, voy a Moscú, vamos al fútbol", en: "I go to school, I go to Moscow, let's go to football" },
      ],
      microCheck: [
        {
          prompt: { es: "Completa con «amigo».", en: "Complete with 'friend'." },
          ru: "вижу ___",
          options: ["друга", "друг", "другу", "другом"],
          answer: "друга",
          explanation: { es: "Animado m → В.=Р.: «друга» (какого?).", en: "Animate m → acc.=gen.: «друга»." },
          trap: { es: "Trampa: «друг» (nominativo) calca el español «veo al amigo» sin flexión.", en: "Trap: «друг» (nominative) calques Spanish without inflection." },
        },
        {
          prompt: { es: "Completa con la preposición.", en: "Complete with the preposition." },
          ru: "Дочь похожа ___ свою мать.",
          options: ["на", "в", "к", "о"],
          answer: "на",
          explanation: { es: "«похож на» + acusativo: «на свою мать».", en: "«похож на» + accusative: «на свою мать»." },
          trap: { es: "Trampa: «в» sería dirección; el parecido rige «на» (tu «parecerse a»).", en: "Trap: «в» would be direction; resemblance takes «на»." },
        },
        {
          prompt: { es: "Completa con «cada».", en: "Complete with 'each'." },
          ru: "___ неделю ходим в бассейн.",
          options: ["Каждую", "Каждой", "Каждая", "Каждом"],
          answer: "Каждую",
          explanation: { es: "Acusativo de tiempo: «каждую неделю» (f acc -ую).", en: "Time accusative: «каждую неделю» (f acc -ую)." },
          trap: { es: "Trampa: «каждой» (gen/dat/instr/prep) no es acusativo; el tiempo va en acusativo puro.", en: "Trap: «каждой» is not accusative; time goes in pure accusative." },
        },
      ],
    },

    // ---- 1.2 Местоимение «свой» в винительном падеже ----
    {
      id: "b2l2-svoy-acc",
      title: {
        es: "Местоимение «свой» en винительном падеже",
        en: "The pronoun «свой» in the accusative case",
      },
      ruleStructured: {
        lead: {
          es: "«свой» (propio) es el posesivo reflexivo: se refiere siempre al SUJETO de la frase. En acusativo se declina: свой (m inanim nom=acc) / своего (m anim acc=gen) / свою (f acc) / своё (n) / свои (pl inanim) / своих (pl anim). La regla clave: en 3.ª persona свой es OBLIGATORIO para la posesión del sujeto; его/её/их indicaría posesión de OTRA persona.",
          en: "«свой» (one's own) is the reflexive possessive: it always refers to the SUBJECT of the sentence. In the accusative it declines: свой (m inanim nom=acc) / своего (m anim acc=gen) / свою (f acc) / своё (n) / свои (pl inanim) / своих (pl anim). The key rule: in the 3rd person свой is OBLIGATORY for the subject's possession; его/её/их would indicate someone else's possession.",
        },
        points: [
          { tag: { es: "m inanim", en: "m inanim" }, text: { es: "«вспоминаю свой родной город» / «вспоминаю свой родной дом» — В.=И. (m inanimado): свой.", en: "«вспоминаю свой родной город» — acc.=nom. (m inanimate): свой." } },
          { tag: { es: "m anim", en: "m anim" }, text: { es: "«Я люблю своего друга.» / «Я встретил в аэропорту своего старого друга.» — В.=Р. (m animado): своего.", en: "«Я люблю своего друга.» — acc.=gen. (m animate): своего." } },
          { tag: { es: "f", en: "f" }, text: { es: "«вспоминаю свою родную улицу» / «Я люблю свою подругу» — В. f: свою (-ую).", en: "«вспоминаю свою родную улицу» — acc. f: свою (-ую)." } },
          { tag: { es: "n / pl", en: "n / pl" }, text: { es: "«своё окно» (n В.=И.); «свои книги» (pl inanim В.=И.); «своих друзей» (pl anim В.=Р.).", en: "«своё окно» (n acc.=nom.); «свои книги» (pl inanim acc.=nom.); «своих друзей» (pl anim acc.=gen.)." } },
          { tag: { es: "reflexivo", en: "reflexive" }, text: { es: "REGLA: свой apunta al SUJETO. «Художник любит своего друга» = el pintor ama a SU PROPIO amigo; «Художник любит его друга» = ama al amigo DE OTRO.", en: "RULE: свой points to the SUBJECT. «Художник любит своего друга» = the painter loves HIS OWN friend; «Художник любит его друга» = loves SOMEONE ELSE's friend." } },
          { tag: { es: "1ª/2ª persona", en: "1st/2nd person" }, text: { es: "En 1.ª/2.ª persona свой y мой/твой/наш/ваш conviven: «Я люблю свою подругу» = «Я люблю мою подругу».", en: "In the 1st/2nd person свой and мой/твой/наш/ваш coexist: «Я люблю свою подругу» = «Я люблю мою подругу»." } },
        ],
      },
      rule: {
        es: "El урок 2 introduce el местоимение «свой» (propio) en винительный падеж, un posesivo reflexivo cuyo rasgo definitorio es que se refiere SIEMPRE al sujeto de la oración, no al poseedor externo. La declinación acusativa sigue las mismas reglas que el adjetivo posesivo мой/твой: para masculino inanimado y neutro el acusativo coincide con el nominativo (свой, своё); para masculino animado coincide con el genitivo (своего); para femenino tiene forma propia (свою, -ую); para plural inanimado coincide con nominativo (свои) y para plural animado con genitivo (своих). Así: «Я часто вспоминаю свой родной город» (m inanim acc=nom), «Я люблю своего друга» (m anim acc=gen), «Я встретил в аэропорту своего старого друга» (m anim acc=gen), «вспоминаю свою родную улицу» (f acc), «Возьмите свой паспорт» (m inanim acc=nom), «Я уже взяла свой паспорт» (m inanim acc=nom). La regla central —la que distingue свой de мой/твой/его/её/их— es la REFLEXIVIDAD: свой apunta al sujeto de la cláusula donde aparece. Por eso en 3.ª persona la oposición es categórica: «Художник любит своего друга» significa que el pintor ama a SU PROPIO amigo (de él mismo); «Художник любит его друга» significaría que ama al amigo DE OTRA persona (su amigo, no el del pintor). El español resuelve esta ambigüedad con entonación, contexto o el adjetivo «propio» («ama a su propio amigo» vs «ama a su amigo»); el ruso la clava en la elección del pronombre. En 1.ª y 2.ª persona, donde no hay ambigüedad (el sujeto «я/ты/мы/вы» es siempre el poseedor lógico), свой y мой/твой/наш/ваш conviven: «Я люблю свою подругу» = «Я люблю мою подругу». La trampa del hispanohablante es usar «его/её» donde el ruso exige «своего/свою» en 3.ª persona: «Художник любит его друга» (❌ si es su propio amigo) → «Художник любит своего друга» (✓).",
        en: "Lesson 2 introduces the pronoun «свой» (one's own) in the accusative case, a reflexive possessive whose defining trait is that it ALWAYS refers to the subject of the sentence, not to an external possessor. The accusative declension follows the same rules as the possessive adjective мой/твой: for masculine inanimate and neuter the accusative coincides with the nominative (свой, своё); for masculine animate it coincides with the genitive (своего); for feminine it has its own form (свою, -ую); for plural inanimate it coincides with nominative (свои) and for plural animate with genitive (своих). Thus: «Я часто вспоминаю свой родной город» (m inanim), «Я люблю своего друга» (m anim), «Я встретил в аэропорту своего старого друга» (m anim), «вспоминаю свою родную улицу» (f), «Возьмите свой паспорт» (m inanim). The central rule —the one distinguishing свой from мой/твой/его/её/их— is REFLEXIVITY: свой points to the subject of the clause where it appears. Hence in the 3rd person the opposition is categorical: «Художник любит своего друга» means the painter loves HIS OWN friend; «Художник любит его друга» would mean he loves SOMEONE ELSE's friend. Spanish resolves this ambiguity with intonation, context or the adjective «propio»; Russian nails it in the pronoun choice. In the 1st and 2nd person, where there is no ambiguity, свой and мой/твой/наш/ваш coexist: «Я люблю свою подругу» = «Я люблю мою подругу».",
      },
      why: {
        es: "Tu «propio» es exactamente «свой». Dices «mi propio coche», «su propia madre» para subrayar que la posesión cae sobre el sujeto, no sobre otro. El ruso hace lo mismo con «свой»: «Я люблю свою подругу» = mi propia amiga (la mía, no la de otro). La diferencia es que el ruso declina «свой» como un adjetivo posesivo (свой / своего / свою / своих) y, sobre todo, lo hace obligatorio en tercera persona: «Художник любит своего друга» significa que el pintor ama a SU PROPIO amigo; «Художник любит его друга» significa que ama al amigo DE OTRO. Esa distinción tú la haces con entonación o con «propio», el ruso la clava en el pronombre.\n\nLo inevitable es la trampa: el hispanohablante dice «el pintor ama a su amigo» y no sabe si «su» es del pintor o de otro — el contexto resuelve. El ruso no deja lugar: «своего» cierra la pregunta. Por eso en primera y segunda persona «свой» y «мой/твой» conviven («Я люблю свою подругу» = «Я люблю мою подругу»), pero en tercera «свой» es la única forma que dice «del sujeto».",
        en: "Your «propio» is exactly «свой». You say «mi propio coche», «su propia madre» to stress that the possession falls on the subject, not on someone else. Russian does the same with «свой»: «Я люблю свою подругу» = my own friend. The difference is that Russian declines «свой» like a possessive adjective (свой / своего / свою / своих) and, above all, makes it obligatory in the third person: «Художник любит своего друга» means the painter loves HIS OWN friend; «Художник любит его друга» means he loves SOMEONE ELSE's friend. You make that distinction with intonation or with «propio», Russian nails it in the pronoun.\n\nWhat is inevitable is the trap: the Spanish speaker says «el pintor ama a su amigo» and doesn't know whether «su» is the painter's or another's — context resolves. Russian leaves no room: «своего» closes the question. That is why in the first and second person «свой» and «мой/твой» coexist («Я люблю свою подругу» = «Я люблю мою подругу»), but in the third «свой» is the only form that says 'of the subject'.",
      },
      table: {
        caption: {
          es: "Declinación de «свой» en acusativo + regla reflexiva (3.ª persona)",
          en: "Declension of «свой» in the accusative + reflexive rule (3rd person)",
        },
        headers: [
          { es: "género/número", en: "gender/number" },
          { es: "В. (acusativo)", en: "Acc. (accusative)" },
          { es: "ejemplo", en: "example" },
        ],
        rows: [
          { label: { es: "m inanim", en: "m inanim" }, cells: ["свой (=И.)", "вспоминаю свой родной город"] },
          { label: { es: "m anim", en: "m anim" }, cells: ["своего (=Р.)", "Я люблю своего друга."] },
          { label: { es: "f", en: "f" }, cells: ["свою (-ую)", "вспоминаю свою родную улицу"] },
          { label: { es: "n", en: "n" }, cells: ["своё (=И.)", "вижу своё окно"] },
          { label: { es: "pl inanim", en: "pl inanim" }, cells: ["свои (=И.)", "читаю свои книги"] },
          { label: { es: "pl anim", en: "pl anim" }, cells: ["своих (=Р.)", "встречаю своих друзей"] },
        ],
      },
      examples: [
        { ru: "Я часто вспоминаю свой родной город, свою семью.", es: "A menudo recuerdo mi ciudad natal, a mi familia.", en: "I often remember my native city, my family." },
        { ru: "Художник любит своего друга.", es: "El pintor ama a su (propio) amigo.", en: "The painter loves his (own) friend." },
        { ru: "Я встретил в аэропорту своего старого друга.", es: "Encontré en el aeropuerto a mi viejo amigo.", en: "I met my old friend at the airport." },
        { ru: "вспоминаю свою родную улицу", es: "recuerdo mi calle natal", en: "I remember my native street" },
        { ru: "Возьмите свой паспорт.", es: "Tome su (propio) pasaporte.", en: "Take your (own) passport." },
        { ru: "Я уже взяла свой паспорт.", es: "Ya tomé mi pasaporte.", en: "I have already taken my passport." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa con el posesivo («su» del sujeto).", en: "Complete with the possessive (the subject's own)." },
          ru: "Я люблю ___ друга.",
          options: ["своего", "свой", "свою", "своих"],
          answer: "своего",
          explanation: { es: "m anim → В.=Р.: «своего друга» (del sujeto «Я»).", en: "m anim → acc.=gen.: «своего друга» (of the subject «Я»)." },
          trap: { es: "Trampa: «свой» (nom) sería inanimado; «его друга» significaría el amigo DE OTRO.", en: "Trap: «свой» (nom) would be inanimate; «его друга» would mean someone else's friend." },
        },
        {
          prompt: { es: "Completa con el posesivo («su» propio).", en: "Complete with the possessive (one's own)." },
          ru: "вспоминаю ___ родную улицу.",
          options: ["свою", "свой", "своего", "свои"],
          answer: "свою",
          explanation: { es: "f acc → «свою» (-ую); «улица» es f.", en: "f acc → «свою» (-ую); «улица» is f." },
          trap: { es: "Trampa: «свой» (m) no concuerda con «улица» (f).", en: "Trap: «свой» (m) does not agree with «улица» (f)." },
        },
        {
          prompt: { es: "Completa con el posesivo («su» del sujeto).", en: "Complete with the possessive (the subject's own)." },
          ru: "Художник любит ___ друга.",
          options: ["своего", "его", "свой", "её"],
          answer: "своего",
          explanation: { es: "En 3.ª persona свой es obligatorio para la posesión del sujeto: «своего» = del pintor.", en: "In the 3rd person свой is obligatory for the subject's possession: «своего» = the painter's." },
          trap: { es: "Trampa: «его друга» significaría el amigo DE OTRA persona, no del pintor.", en: "Trap: «его друга» would mean someone else's friend, not the painter's." },
        },
      ],
    },
    // ---- 1.3 Глаголы движения (СВ): пойти/поехать, прийти/приехать, уйти/уехать ----
    {
      id: "b2l2-motion-sv",
      title: {
        es: "Глаголы движения (СВ): пойти/поехать, прийти/приехать, уйти/уехать",
        en: "Motion verbs (СВ): пойти/поехать, прийти/приехать, уйти/уехать",
      },
      ruleStructured: {
        lead: {
          es: "Tres pares de verbos de movimiento СВ (prefijados, un solo viaje concreto): по- (arrancar: пойти a pie / поехать en transporte), при- (llegar: прийти / приехать), у- (irse: уйти / уехать). Gobierno: куда? (4) / откуда? (2) / к кому? (3). El perfecto aspectual marca una acción puntual, completada o futura concreta.",
          en: "Three pairs of СВ motion verbs (prefixed, a single concrete trip): по- (set off: пойти on foot / поехать by transport), при- (arrive: прийти / приехать), у- (leave: уйти / уехать). Government: куда? (4) / откуда? (2) / к кому? (3). The perfective aspect marks a punctual action, completed or concretely future.",
        },
        points: [
          { tag: { es: "пойти (a pie)", en: "пойти (on foot)" }, text: { es: "я пойду, ты пойдёшь, он/она пойдёт, мы пойдём, вы пойдёте, они пойдут; past: пошёл/пошла/пошло/пошли. «Через неделю В.В. пойдёт в театр».", en: "I shall go (on foot); past пошёл/пошла/пошли. «Через неделю В.В. пойдёт в театр»." } },
          { tag: { es: "поехать (transporte)", en: "поехать (transport)" }, text: { es: "я поеду, ты поедешь, он поедет, мы поедем, вы поедете, они поедут; past: поехал/поехала/поехало/поехали. «Через месяц Анна поедет отдыхать на море».", en: "я поеду; past поехал/поехала/поехали. «Через месяц Анна поедет отдыхать на море»." } },
          { tag: { es: "прийти (a pie)", en: "прийти (on foot)" }, text: { es: "я приду, ты придёшь, он придёт, мы придём, вы придёте, они придут; past: пришёл/пришла/пришло/пришли. «Он придёт домой поздно».", en: "я приду; past пришёл/пришла/пришли. «Он придёт домой поздно»." } },
          { tag: { es: "приехать (transporte)", en: "приехать (transport)" }, text: { es: "я приеду, ты приедешь, он приедет, мы приедем, вы приедете, они приедут; past: приехал/приехала/приехали. «Осенью она приедет в Москву».", en: "я приеду; past приехал/приехала/приехали. «Осенью она приедет в Москву»." } },
          { tag: { es: "уйти (a pie)", en: "уйти (on foot)" }, text: { es: "я уйду, ты уйдёшь, он уйдёт, мы уйдём, вы уйдёте, они уйдут; past: ушёл/ушла/ушло/ушли. «Он ушёл на футбол» (fue y ya no está).", en: "я уйду; past ушёл/ушла/ушли. «Он ушёл на футбол»." } },
          { tag: { es: "уехать (transporte)", en: "уехать (transport)" }, text: { es: "я уеду, ты уедешь, он уедет, мы уедем, вы уедете, они уедут; past: уехал/уехала/уехали. «Артисты уехали на гастроли».", en: "я уеду; past уехал/уехала/уехали. «Артисты уехали на гастроли»." } },
        ],
      },
      rule: {
        es: "El урок 2 introduce los seis verbos de movimiento perfectivos (СВ) prefijados que expresan un viaje concreto y puntual —arrancar, llegar, irse— en las dos raíces de medio: a pie (идти) y en transporte (ехать). Los tres prefijos marcan la fase del viaje: «по-» arranca la acción (пойти / поехать = ponerse en marcha), «при-» cierra el viaje en el destino (прийти / приехать = llegar), «у-» rompe la presencia en el origen (уйти / уехать = irse, dejar de estar aquí). Así: «Через неделю Владимир Владимирович пойдёт в театр» (a pie, arranca y va), «Через месяц Анна поедет отдыхать на море» (en transporte, arranca y va), «Сейчас Антон в университете. Он придёт домой поздно» (a pie, llegará), «Сейчас Анна отдыхает на море, а осенью она приедет в Москву» (en transporte, llegará), «Вечером Антона не будет дома. Он уйдёт на футбол» (a pie, se va), «Артисты уехали на гастроли» (en transporte, se fueron). La conjugación presente: пойти — пойду/пойдёшь/пойдёт/пойдём/пойдёте/пойдут; поехать — поеду/поедешь/поедет/поедем/поедете/поедут; прийти — приду/придёшь/придёт/придём/придёте/придут; приехать — приеду/приедешь/приедет/приедем/приедете/приедут; уйти — уйду/уйдёшь/уйдёт/уйдём/уйдёте/уйдут; уехать — уеду/уедешь/уедет/уедем/уедете/уедут. El pasado regular en -л salvo пришёл/ушёл (irregular): пошёл/пошла/пошли, поехал/поехала/поехали, пришёл/пришла/пришли, приехал/приехала/приехали, ушёл/ушла/ушли, уехал/уехала/уехали. El gobierno casual es común: «куда?» (4) — «пойду в театр», «приедет в Москву»; «откуда?» (2) — «приехал из Англии»; «к кому?» (3) — «приду к другу». La oposición semántica clave: «пришёл» (está aquí, llegó) vs «ушёл» (fue y ya no está) — el mismo lugar visto desde la llegada o desde la ausencia. La trampa del hispanohablante es mezclar el medio («пойду на машине» ❌ → «поеду на машине» ✓) o usar el НСВ «иду» donde el СВ puntual exige «пойду».",
        en: "Lesson 2 introduces the six perfective (СВ) prefixed motion verbs that express a concrete, punctual trip —set off, arrive, leave— in the two medium roots: on foot (идти) and by transport (ехать). The three prefixes mark the phase of the trip: «по-» starts the action (пойти / поехать = set off), «при-» closes the trip at the destination (прийти / приехать = arrive), «у-» breaks presence at the origin (уйти / уехать = leave, no longer be here). Thus: «Через неделю Владимир Владимирович пойдёт в театр» (on foot, sets off), «Через месяц Анна поедет отдыхать на море» (by transport, sets off), «Он придёт домой поздно» (on foot, will arrive), «Осенью она приедет в Москву» (by transport, will arrive), «Он уйдёт на футбол» (on foot, leaves), «Артисты уехали на гастроли» (by transport, left). Present conjugation: пойти — пойду/пойдёшь/пойдёт/пойдём/пойдёте/пойдут; поехать — поеду/поедешь/поедет/поедем/поедете/поедут; прийти — приду/придёшь/придёт/придём/придёте/придут; приехать — приеду/приедешь/приедет/приедем/приедете/приедут; уйти — уйду/уйдёшь/уйдёт/уйдём/уйдёте/уйдут; уехать — уеду/уедешь/уедет/уедем/уедете/уедут. Past regular in -л except пришёл/ушёл (irregular). Government: «куда?» (4), «откуда?» (2), «к кому?» (3). Key semantic opposition: «пришёл» (is here, arrived) vs «ушёл» (left and is no longer here).",
      },
      why: {
        es: "Tus tres verbos «ir», «llegar» e «irse» son los tres prefijos rusos. «По-» arranca la acción («пойду» = me voy, arranco); «при-» cierra el viaje en el destino («приду» = llego); «у-» rompe la presencia («уйду» = me voy, desaparezco de aquí). Por eso «Через неделю Владимир Владимирович пойдёт в театр» (arranca y va), «Он придёт домой поздно» (llega) y «Он уйдёт на футбол» (se va, deja de estar). El ruso no inventa tres verbos: coge el verbo base «идти» y le pone un prefijo que tú ya usas como verbo independiente.\n\nLo inevitable es el medio. Tú dices «voy andando» o «voy en coche» — dos verbos auxiliares para el medio. El ruso elige la raíz: «идти» (a pie) da «пойти / прийти / уйти»; «ехать» (en transporte) da «поехать / приехать / уехать». Así «Анна поедет отдыхать на море» (en transporte) frente a «антон пойдёт в театр» (a pie). Tu oposición «andando / en coche» se vuelve una oposición de raíz verbal, y los tres prefijos ir/llegar/irse se aplican igual a las dos.",
        en: "Your three verbs «ir», «llegar» and «irse» are the three Russian prefixes. «По-» starts the action («пойду» = I set off); «при-» closes the trip at the destination («приду» = I arrive); «у-» breaks presence («уйду» = I leave, disappear from here). That is why «Через неделю В.В. пойдёт в театр» (sets off and goes), «Он придёт домой поздно» (arrives) and «Он уйдёт на футбол» (leaves, is no longer here). Russian doesn't invent three verbs: it takes the base verb «идти» and prefixes it with what you already use as an independent verb.\n\nWhat is inevitable is the medium. You say «voy andando» or «voy en coche» — two auxiliary verbs for the medium. Russian chooses the root: «идти» (on foot) gives «пойти / прийти / уйти»; «ехать» (by transport) gives «поехать / приехать / уехать». So «Анна поедет отдыхать на море» (by transport) vs «Антон пойдёт в театр» (on foot). Your «andando / en coche» opposition becomes a verb-root opposition, and the three ir/llegar/irse prefixes apply equally to both.",
      },
      table: {
        caption: {
          es: "Conjugación СВ de los 6 verbos: presente (я/он/они) + pasado (m/f/pl)",
          en: "СВ conjugation of the 6 verbs: present (я/он/они) + past (m/f/pl)",
        },
        headers: [
          { es: "verbo (СВ)", en: "verb (СВ)" },
          { es: "presente (я / он / они)", en: "present (я / он / они)" },
          { es: "pasado (m / f / pl)", en: "past (m / f / pl)" },
        ],
        rows: [
          { label: { es: "пойти (a pie, arrancar)", en: "пойти (on foot, set off)" }, cells: ["пойду / пойдёт / пойдут", "пошёл / пошла / пошли"] },
          { label: { es: "поехать (transporte, arrancar)", en: "поехать (transport, set off)" }, cells: ["поеду / поедет / поедут", "поехал / поехала / поехали"] },
          { label: { es: "прийти (a pie, llegar)", en: "прийти (on foot, arrive)" }, cells: ["приду / придёт / придут", "пришёл / пришла / пришли"] },
          { label: { es: "приехать (transporte, llegar)", en: "приехать (transport, arrive)" }, cells: ["приеду / приедет / приедут", "приехал / приехала / приехали"] },
          { label: { es: "уйти (a pie, irse)", en: "уйти (on foot, leave)" }, cells: ["уйду / уйдёт / уйдут", "ушёл / ушла / ушли"] },
          { label: { es: "уехать (transporte, irse)", en: "уехать (transport, leave)" }, cells: ["уеду / уедет / уедут", "уехал / уехала / уехали"] },
        ],
      },
      examples: [
        { ru: "Через неделю Владимир Владимирович пойдёт в театр, он уже купил билеты.", es: "Dentro de una semana Vladímir Vladímirovich irá al teatro, ya compró las entradas.", en: "In a week V.V. will go to the theatre, he has already bought tickets." },
        { ru: "Через месяц Анна поедет отдыхать на море.", es: "Dentro de un mes Ana irá a descansar al mar.", en: "In a month Anna will go to rest at the sea." },
        { ru: "Сейчас Антон в университете. Он придёт домой поздно.", es: "Ahora Antón está en la universidad. Llegará a casa tarde.", en: "Anton is at the university now. He will come home late." },
        { ru: "Сейчас Анна отдыхает на море, а осенью она приедет в Москву.", es: "Ahora Ana descansa en el mar, y en otoño llegará a Moscú.", en: "Anna is resting at the sea now, and in autumn she will arrive in Moscow." },
        { ru: "Вечером Антона не будет дома. Он уйдёт на футбол.", es: "Por la tarde Antón no estará en casa. Se irá al fútbol.", en: "In the evening Anton won't be home. He will leave for football." },
        { ru: "Артисты уехали на гастроли.", es: "Los artistas se fueron de gira.", en: "The actors left on tour." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa: «Llegará a casa tarde».", en: "Complete: 'He will arrive home late'." },
          ru: "Он ___ домой поздно.",
          options: ["придёт", "пойдёт", "уйдёт", "приедет"],
          answer: "придёт",
          explanation: { es: "a pie + llegar → «придёт» (при- + идти).", en: "on foot + arrive → «придёт»." },
          trap: { es: "Trampa: «приедет» sería en transporte; «пойдёт» es arrancar, no llegar.", en: "Trap: «приедет» would be by transport; «пойдёт» is set off, not arrive." },
        },
        {
          prompt: { es: "Completa: «Ana irá a descansar al mar».", en: "Complete: 'Anna will go to relax by the sea'." },
          ru: "Анна ___ отдыхать на море.",
          options: ["поедет", "пойдёт", "приедет", "уедет"],
          answer: "поедет",
          explanation: { es: "en transporte + arrancar → «поедет» (по- + ехать).", en: "by transport + set off → «поедет»." },
          trap: { es: "Trampa: «пойдёт» sería a pie; el medio se marca en la raíz (ехать→едет).", en: "Trap: «пойдёт» would be on foot; the medium is in the root." },
        },
        {
          prompt: { es: "Completa: «Los artistas se fueron de gira» (en transporte).", en: "Complete: 'The artists left on tour' (by transport)." },
          ru: "Артисты ___ на гастроли.",
          options: ["уехали", "ушли", "приехали", "поехали"],
          answer: "уехали",
          explanation: { es: "pl, transporte, irse → «уехали» (у- + ехать, pl -ли).", en: "pl, transport, leave → «уехали»." },
          trap: { es: "Trampa: «ушли» sería a pie; «приехали» = llegaron; «поехали» es arrancar, no irse (dejar de estar).", en: "Trap: «ушли» would be on foot; «приехали» = arrived; «поехали» is set off, not leave." },
        },
      ],
    },

    // ---- 1.4 Глаголы движения (НСВ): идти/ходить, ехать/ездить ----
    {
      id: "b2l2-motion-nsv",
      title: {
        es: "Глаголы движения (НСВ): идти/ходить, ехать/ездить",
        en: "Motion verbs (НСВ): идти/ходить, ехать/ездить",
      },
      ruleStructured: {
        lead: {
          es: "Las parejas НСВ de movimiento oponen UNIDIRECCIONAL-en-progreso (идти, ехать) a MULTIDIRECCIONAL-habitual (ходить, ездить). «иду» = voy ahora, en un solo sentido; «хожу» = voy habitualmente, ida y vuelta. «еду» = voy ahora en transporte; «езжу» = voy en transporte habitualmente / fui y volví.",
          en: "The НСВ motion pairs oppose UNIDIRECTIONAL-in-progress (идти, ехать) to MULTIDIRECTIONAL-habitual (ходить, ездить). «иду» = I'm going now, one way; «хожу» = I go habitually, there and back. «еду» = I'm going now by transport; «езжу» = I go by transport habitually / went and came back.",
        },
        points: [
          { tag: { es: "идти (НСВ, unidir.)", en: "идти (НСВ, unidir.)" }, text: { es: "я иду, ты идёшь, он/она идёт, мы идём, вы идёте, они идут. «Я иду в школу» (ahora, un solo sentido).", en: "я иду, ты идёшь, он/она идёт… «Я иду в школу» (now, one way)." } },
          { tag: { es: "ходить (НСВ, multidir.)", en: "ходить (НСВ, multidir.)" }, text: { es: "я хожу, ты ходишь, он/она ходит, мы ходим, вы ходите, они ходят. «Каждую неделю мы ходим в бассейн» (habitual, ida y vuelta).", en: "я хожу, ты ходишь, он/она ходит… «Каждую неделю мы ходим в бассейн» (habitual, round trip)." } },
          { tag: { es: "ехать (НСВ, unidir.)", en: "ехать (НСВ, unidir.)" }, text: { es: "я еду, ты едешь, он/она едет, мы едем, вы едете, они едут. «Я еду в Москву» (ahora, en transporte).", en: "я еду, ты едешь, он/она едет… «Я еду в Москву» (now, by transport)." } },
          { tag: { es: "ездить (НСВ, multidir.)", en: "ездить (НСВ, multidir.)" }, text: { es: "я езжу, ты ездишь, он/она ездит, мы ездим, вы ездите, они ездят. «Марк ездил домой» (fue y volvió).", en: "я езжу, ты ездишь, он/она ездит… «Марк ездил домой» (went and came back)." } },
          { tag: { es: "oposición", en: "opposition" }, text: { es: "иду (ahora, 1 sentido) ↔ хожу (habito, ida+vuelta); еду (ahora, transporte) ↔ езжу (habito/fui+volví). Маркеры: каждый, часто, иногда, редко → multidir.; сейчас, en este momento → unidir.", en: "иду (now, 1 way) ↔ хожу (habitual, round trip); еду ↔ езжу. Markers: каждый/часто/иногда → multidir.; сейчас → unidir." } },
          { tag: { es: "gobierno", en: "government" }, text: { es: "Común a los cuatro: куда? (4), откуда? (2), к кому? (3).", en: "Common to all four: куда? (4), откуда? (2), к кому? (3)." } },
        ],
      },
      rule: {
        es: "El урок 2 introduce la oposición НСВ más clásica del ruso: los verbos de movimiento multidireccionales vs unidireccionales. Por un lado, los UNIDIRECCIONALES en progreso: «идти» (a pie, una sola dirección, ahora) — я иду, ты идёшь, он/она идёт, мы идём, вы идёте, они идут; «ехать» (en transporte, una sola dirección, ahora) — я еду, ты едешь, он/она едет, мы едем, вы едете, они едут. Por otro, los MULTIDIRECCIONALES habituales o de ida-y-vuelta: «ходить» (a pie, multidireccional / habitual / ida y vuelta) — я хожу, ты ходишь, он/она ходит, мы ходим, вы ходите, они ходят; «ездить» (en transporte, multidireccional / habitual / ida y vuelta) — я езжу, ты ездишь, он/она ездит, мы ездим, вы ездите, они ездят. La oposición semántica central: «Я иду в школу» (estoy yendo ahora, en un solo sentido) frente a «Каждую неделю мы ходим в бассейн» (vamos cada semana, ida y vuelta, rutina); «Я еду в Москву» (estoy yendo ahora en transporte) frente a «Марк ездил домой» (fue y volvió). Los marcadores típicos del multidireccional son: каждый (день/неделю/год), часто, иногда, редко, всегда, раз в месяц; los del unidireccional son: сейчас, en este momento, ahora. El pasado del unidireccional sirve para narrar el momento puntual: «Утром, когда Иван шёл на работу, он встретил своего друга» (en aquel momento, yendo); «Когда они ехали за город, пошёл сильный дождь» (mientras iban). El pasado del multidireccional expresa ida-y-vuelta completada: «Марк ездил домой», «Я часто ходил к дочери в Волгоград». La trampa del hispanohablante es usar siempre «иду» (calcar «voy») donde la rutina pide «хожу»: «Я каждый день иду в бассейн» ❌ → «Я каждый день хожу в бассейн» ✓.",
        en: "Lesson 2 introduces the most classic НСВ opposition in Russian: multidirectional vs unidirectional motion verbs. On one hand, the UNIDIRECTIONAL in progress: «идти» (on foot, one direction, now) — я иду, ты идёшь, он/она идёт, мы идём, вы идёте, они идут; «ехать» (by transport, one direction, now) — я еду, ты едешь, он/она едет, мы едем, вы едете, они едут. On the other, the MULTIDIRECTIONAL habitual or round-trip: «ходить» (on foot, multidirectional / habitual) — я хожу, ты ходишь, он/она ходит, мы ходим, вы ходите, они ходят; «ездить» (by transport, multidirectional / habitual) — я езжу, ты ездишь, он/она ездит, мы ездим, вы ездите, они ездят. The central semantic opposition: «Я иду в школу» (I'm going now, one way) vs «Каждую неделю мы ходим в бассейн» (we go every week, round trip, routine); «Я еду в Москву» (I'm going now by transport) vs «Марк ездил домой» (went and came back). Typical multidirectional markers: каждый, часто, иногда, редко, всегда, раз в месяц; unidirectional markers: сейчас, ahora. The past of the unidirectional narrates the punctual moment; the past of the multidirectional expresses a completed round trip.",
      },
      why: {
        es: "Tú ya distingues esto sin darte cuenta. «Voy al colegio» puede significar dos cosas: que estás camino ahora mismo, una sola vez, en un solo sentido; o que vas habitualmente, cada día, ida y vuelta. El español resuelve con contexto o con marcadores («ahora mismo voy», «voy todos los días»). El ruso lo resuelve con el verbo: «иду» (unidireccional, en progreso) es el viaje de ahora, una sola dirección; «хожу» (multidireccional, habitual) es la rutina, ida y vuelta, repetida. «Я иду в школу» = voy ahora; «Каждую неделю мы ходим в бассейн» = vamos cada semana (y volvemos).\n\nLo inevitable es el medio, igual que en los perfectivos: «еду» (unidireccional en transporte, ahora) frente a «езжу» (multidireccional, habitual). «Я еду в Москву» = voy ahora en tren/coche; «Марк ездил домой» = fue y volvió. Tu oposición «voy ahora / voy habitualmente» se vuelve una oposición de raíz: иду/хожу, еду/езжу. Y el prefijo de los СВ (пойти, поехать) se añade siempre sobre la raíz unidireccional.",
        en: "You already distinguish this without noticing. «Voy al colegio» can mean two things: that you're on your way right now, once, in one direction; or that you go habitually, every day, there and back. Spanish resolves it with context or markers («ahora mismo voy», «voy todos los días»). Russian resolves it with the verb: «иду» (unidirectional, in progress) is the trip now, one direction; «хожу» (multidirectional, habitual) is the routine, there and back, repeated. «Я иду в школу» = I'm going now; «Каждую неделю мы ходим в бассейн» = we go every week (and come back).\n\nWhat is inevitable is the medium, just like with the perfectives: «еду» (unidirectional by transport, now) vs «езжу» (multidirectional, habitual). «Я еду в Москву» = I'm going now by train/car; «Марк ездил домой» = he went and came back. Your «voy ahora / voy habitualmente» opposition becomes a root opposition: иду/хожу, еду/езжу. And the СВ prefix (пойти, поехать) is always added on the unidirectional root.",
      },
      table: {
        caption: {
          es: "Oposición НСВ: unidireccional (иду/еду) vs multidireccional (хожу/езжу)",
          en: "НСВ opposition: unidirectional (иду/еду) vs multidirectional (хожу/езжу)",
        },
        headers: [
          { es: "verbo", en: "verb" },
          { es: "presente (я / он / они)", en: "present (я / он / они)" },
          { es: "valor", en: "value" },
        ],
        rows: [
          { label: { es: "идти (a pie, unidir.)", en: "идти (foot, unidir.)" }, cells: ["иду / идёт / идут", "ahora, un solo sentido"] },
          { label: { es: "ходить (a pie, multidir.)", en: "ходить (foot, multidir.)" }, cells: ["хожу / ходит / ходят", "habitual, ida y vuelta"] },
          { label: { es: "ехать (transp., unidir.)", en: "ехать (transp., unidir.)" }, cells: ["еду / едет / едут", "ahora, en transporte"] },
          { label: { es: "ездить (transp., multidir.)", en: "ездить (transp., multidir.)" }, cells: ["езжу / ездит / ездят", "habitual, ida y vuelta"] },
        ],
      },
      examples: [
        { ru: "Я иду в школу.", es: "Voy (ahora) a la escuela.", en: "I'm going (now) to school." },
        { ru: "Каждую неделю мы ходим в бассейн.", es: "Cada semana vamos a la piscina.", en: "Every week we go to the pool." },
        { ru: "Сейчас друзья едут за город.", es: "Ahora los amigos van al campo.", en: "Now the friends are driving out of town." },
        { ru: "Они каждое воскресенье ездят за город.", es: "Cada domingo van al campo.", en: "Every Sunday they go out of town." },
        { ru: "Утром, когда Иван шёл на работу, он встретил своего друга.", es: "Por la mañana, cuando Ivan iba al trabajo, se encontró a su amigo.", en: "In the morning, when Ivan was going to work, he met his friend." },
        { ru: "Я часто хожу к дочери в Волгоград.", es: "A menudo voy a ver a mi hija a Volgogrado.", en: "I often go to see my daughter in Volgograd." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa: «Ahora voy a la escuela (a pie)».", en: "Complete: 'I am walking to school now'." },
          ru: "Я ___ в школу.",
          options: ["иду", "хожу", "еду", "езжу"],
          answer: "иду",
          explanation: { es: "ahora, unidireccional, a pie → «иду».", en: "now, unidirectional, on foot → «иду»." },
          trap: { es: "Trampa: «хожу» sería habitual (ida y vuelta), no el viaje de ahora.", en: "Trap: «хожу» would be habitual, not the trip now." },
        },
        {
          prompt: { es: "Completa con el verbo de movimiento (a pie).", en: "Complete with the motion verb (on foot)." },
          ru: "Каждую неделю мы ___ в бассейн.",
          options: ["ходим", "идём", "ездим", "едем"],
          answer: "ходим",
          explanation: { es: "habitual + a pie → «ходим» (multidireccional).", en: "habitual + on foot → «ходим» (multidirectional)." },
          trap: { es: "Trampa: «идём» sería ahora, un solo sentido; el marcador «каждую неделю» pide multidir.", en: "Trap: «идём» would be now; «каждую неделю» calls for multidirectional." },
        },
        {
          prompt: { es: "Completa: «Mark fue a casa (y volvió), en transporte».", en: "Complete: 'Mark went home (and came back), by transport'." },
          ru: "Марк ___ домой.",
          options: ["ездил", "ехал", "ходил", "шёл"],
          answer: "ездил",
          explanation: { es: "ida y vuelta + transporte → «ездил» (multidireccional pasado).", en: "round trip + transport → «ездил» (multidirectional past)." },
          trap: { es: "Trampa: «ехал» sería el trayecto puntual (mientras iba), no la ida-y-vuelta.", en: "Trap: «ехал» would be the punctual trip, not the round trip." },
        },
      ],
    },

    // ---- 1.5 Прямая и косвенная речь ----
    {
      id: "b2l2-indirect",
      title: {
        es: "Прямая y косвенная речь",
        en: "Direct and indirect speech",
      },
      ruleStructured: {
        lead: {
          es: "La косвенная речь transforma el discurso directo en subordinada sin retroceso de tiempo (como en español, no como en inglés). Enunciados → «что» + misma frase; preguntas con palabra interrogativa → sin inversión, sin «?»; preguntas sí/no → partícula «ли» tras el verbo; imperativo → infinitivo. El pronombre se desplaza (ты→он).",
          en: "Indirect speech transforms direct discourse into a subordinate clause with no tense backshift (as in Spanish, not as in English). Statements → «что» + same clause; wh-questions → no inversion, no «?»; yes/no questions → particle «ли» after the verb; imperative → infinitive. The pronoun shifts (ты→он).",
        },
        points: [
          { tag: { es: "enunciado → что", en: "statement → что" }, text: { es: "«Антон: «Я давно хочу послушать певицу»» → «Виктор сказал, что Антон давно хочет послушать певицу» (что + misma frase, MISMO tiempo).", en: "«Антон: «Я давно хочу…»» → «Виктор сказал, что Антон давно хочет…» (что + same clause, SAME tense)." } },
          { tag: { es: "wh- → sin inversión", en: "wh- → no inversion" }, text: { es: "«Том, куда ты пойдёшь?» → «Антон спросил Тома, куда он пойдёт» (palabra queda, sin «?», pronombre ты→он).", en: "«Том, куда ты пойдёшь?» → «Антон спросил Тома, куда он пойдёт» (word stays, no «?», ты→он)." } },
          { tag: { es: "sí/no → ли", en: "yes/no → ли" }, text: { es: "«Ты придёшь?» → «Он спросил, придёт ли он» (ли justo tras el verbo).", en: "«Ты придёшь?» → «Он спросил, придёт ли он» (ли right after the verb)." } },
          { tag: { es: "imperativo → inf.", en: "imperative → inf." }, text: { es: "«Приди!» → «Он попросил меня прийти» (imperativo se vuelve infinitivo).", en: "«Приди!» → «Он попросил меня прийти» (imperative becomes infinitive)." } },
          { tag: { es: "pronombre", en: "pronoun" }, text: { es: "Desplazamiento: я→он/она, ты→он/она, мы→они, вы→они; posesivos: мой→свой/его, твой→свой/его.", en: "Shift: я→он/она, ты→он/она, мы→они; possessives: мой→свой/его, твой→свой/его." } },
        ],
      },
      rule: {
        es: "El урок 2 introduce la transformación de прямая речь (discurso directo) en косвенная речь (discurso indirecto), operación que el ruso realiza SIN retroceso de tiempo —igual que el español, a diferencia del inglés que retrocede un paso («I want» → «he said he wanted»). Los ENUNCIADOS se introducen con «что» + la misma frase con el mismo tiempo verbal: «Антон: «Я давно хочу послушать певицу»» se vuelve «Виктор сказал, что он давно хочет послушать певицу» — el «хочет» se mantiene en presente. Las PREGUNTAS CON PALABRA INTERROGATIVA (кто, что, где, куда, когда, почему, как) se reproducen sin inversión del sujeto y sin signo de interrogación: «Том, куда ты пойдёшь?» → «Антон спросил Тома, куда он пойдёт» — la palabra «куда» queda, el orden es afirmativo (sujeto + verbo), no hay «?», y el pronombre se desplaza: ты→он. Las PREGUNTAS DE SÍ/NO se introducen con la partícula «ли» colocada inmediatamente después del verbo: «Ты придёшь?» → «Он спросил, придёт ли он» — equivalente al «si» español. El IMPERATIVO se transforma en INFINITIVO: «Приди!» → «Он попросил меня прийти»; «Спроси мою сестру» → «Он посоветовал Виктору спросить его сестру». Los verbos introductores típicos: сказать / сказать что (declarar), спросить кого (preguntar), ответить что (responder), попросить (pedir), посоветовать (aconsejar). El ejemplo verbatim del PDF: «Виктор сказал Антону, что он давно хочет послушать свою любимую певицу Алсу. Он спросил Антона, где она сейчас выступает. Антон сказал, что он не знает. Он посоветовал Виктору спросить его сестру». La trampa del hispanohablante es meter inversión en las preguntas indirectas («Антон спросил, куда пойдёт он» ❌, orden invertido) o añadir «?» donde ya no va («Антон спросил, куда он пойдёт?» ❌ → sin «?»).",
        en: "Lesson 2 introduces the transformation of direct speech into indirect speech, an operation Russian performs WITHOUT tense backshift —like Spanish, unlike English which steps back a tense («I want» → «he said he wanted»). STATEMENTS are introduced with «что» + the same clause with the same tense: «Антон: «Я давно хочу послушать певицу»» becomes «Виктор сказал, что он давно хочет послушать певицу» — «хочет» stays in the present. WH-QUESTIONS (кто, что, где, куда, когда, почему, как) are reproduced without subject inversion and without a question mark: «Том, куда ты пойдёшь?» → «Антон спросил Тома, куда он пойдёт» — «куда» stays, the order is affirmative, no «?», and the pronoun shifts: ты→он. YES/NO QUESTIONS are introduced with the particle «ли» placed immediately after the verb: «Ты придёшь?» → «Он спросил, придёт ли он» — equivalent to Spanish «si». The IMPERATIVE becomes an INFINITIVE: «Приди!» → «Он попросил меня прийти». Typical introductory verbs: сказать, спросить, ответить, попросить, посоветовать. The verbatim PDF example: «Виктор сказал Антону, что он давно хочет послушать свою любимую певицу Алсу. Он спросил Антона, где она сейчас выступает. Антон сказал, что он не знает. Он посоветовал Виктору спросить его сестру». The Spanish speaker's trap is to invert word order in indirect questions or to add «?» where it no longer belongs.",
      },
      why: {
        es: "Aquí el español y el ruso coinciden contra el inglés, y eso te ayuda. En inglés, al pasar a estilo indirecto, el verbo retrocede un paso («I want» → «he said he wanted»). Ni el español ni el ruso hacen eso: tú dices «dijo que tiene» y «dijo que quiere» con el mismo presente, porque el «que» español y el «что» ruso trasladan la frase sin tocar el tiempo. «Антон: «Я давно хочу послушать певицу»» se vuelve «Виктор сказал, что Антон давно хочет послушать певицу» — mismo «хочет», sin retroceso. Es tu «dijo que tiene» calcado.\n\nLo inevitable son las preguntas. La pregunta con palabra interrogativa («куда идёшь?») se mantiene sin orden invertido y sin signo: «Антон спросил Тома, куда он идёт». La pregunta de sí/no usa «ли», tu «si»: «Ты придёшь?» → «Он спросил, придёт ли он» — «ли» justo detrás del verbo. Y el pronombre se desplaza como en español: «ты» → «он». Tu «dijo que» y tu «si» son las dos piezas rusas: «что» y «ли».",
        en: "Here Spanish and Russian agree against English, and that helps you. In English, when moving to indirect style, the verb steps back one tense («I want» → «he said he wanted»). Neither Spanish nor Russian does that: you say «dijo que tiene» and «dijo que quiere» with the same present, because Spanish «que» and Russian «что» move the clause without touching the tense. «Антон: «Я давно хочу послушать певицу»» becomes «Виктор сказал, что Антон давно хочет послушать певицу» — same «хочет», no backshift. It's your «dijo que tiene» calqued.\n\nWhat is inevitable are the questions. The wh-question («куда идёшь?») stays without inverted order and without a question mark: «Антон спросил Тома, куда он идёт». The yes/no question uses «ли», your «si»: «Ты придёшь?» → «Он спросил, придёт ли он» — «ли» right after the verb. And the pronoun shifts as in Spanish: «ты» → «он». Your «dijo que» and your «si» are the two Russian pieces: «что» and «ли».",
      },
      table: {
        caption: {
          es: "Transformaciones de directa→косвенная: что, wh-word, ли, infinitivo",
          en: "Direct→indirect transformations: что, wh-word, ли, infinitive",
        },
        headers: [
          { es: "tipo", en: "type" },
          { es: "directa", en: "direct" },
          { es: "косвенная", en: "indirect" },
        ],
        rows: [
          { label: { es: "enunciado", en: "statement" }, cells: ["«Я хочу послушать певицу»", "сказал, что хочет послушать певицу"] },
          { label: { es: "pregunta wh-", en: "wh-question" }, cells: ["«Куда ты пойдёшь?»", "спросил, куда он пойдёт"] },
          { label: { es: "pregunta sí/no", en: "yes/no question" }, cells: ["«Ты придёшь?»", "спросил, придёт ли он"] },
          { label: { es: "imperativo", en: "imperative" }, cells: ["«Приди!»", "попросил меня прийти"] },
          { label: { es: "consejo", en: "advice" }, cells: ["«Спроси сестру!»", "посоветовал спросить его сестру"] },
        ],
      },
      examples: [
        { ru: "Виктор сказал Антону, что он давно хочет послушать свою любимую певицу Алсу.", es: "Víktor le dijo a Antón que hacía tiempo quería escuchar a su cantante favorita, Alsu.", en: "Victor told Anton that he had long wanted to hear his favourite singer, Alsu." },
        { ru: "Он спросил Антона, где она сейчас выступает.", es: "Le preguntó a Antón dónde actuaba ella ahora.", en: "He asked Anton where she was performing now." },
        { ru: "Антон сказал, что он не знает.", es: "Antón dijo que no lo sabe.", en: "Anton said that he doesn't know." },
        { ru: "Антон спросил Тома, куда он пойдёт сегодня вечером.", es: "Antón le preguntó a Tomás adónde iba a ir esa tarde.", en: "Anton asked Tom where he was going that evening." },
        { ru: "Он спросил, придёт ли он.", es: "Preguntó si vendría.", en: "He asked whether he would come." },
        { ru: "Он посоветовал Виктору спросить его сестру.", es: "Le aconsejó a Víktor que preguntara a su hermana.", en: "He advised Victor to ask his sister." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa con la conjunción de la subordinada.", en: "Complete with the conjunction of the subordinate clause." },
          ru: "сказал, ___ он давно хочет послушать певицу.",
          options: ["что", "ли", "как", "если"],
          answer: "что",
          explanation: { es: "Enunciado → «что» + misma frase, mismo tiempo (sin retroceso).", en: "Statement → «что» + same clause, same tense (no backshift)." },
          trap: { es: "Trampa: el inglés retrocede («wanted»); el ruso como el español mantiene «хочет».", en: "Trap: English backshifts («wanted»); Russian like Spanish keeps «хочет»." },
        },
        {
          prompt: { es: "Pregunta sí/no: «Ты придёшь?» → «спросил, ___ он придёт».", en: "Yes/no question: «Ты придёшь?» → «спросил, ___ он придёт»." },
          ru: "спросил, придёт ___ он.",
          options: ["ли", "что", "или", "если"],
          answer: "ли",
          explanation: { es: "Pregunta sí/no → «ли» tras el verbo (tu «si»).", en: "Yes/no question → «ли» after the verb (your «si»)." },
          trap: { es: "Trampa: «или» sería disyuntiva; «ли» es la partícula interrogativa indirecta.", en: "Trap: «или» would be disjunctive; «ли» is the indirect question particle." },
        },
        {
          prompt: { es: "Completa con el pronombre de la subordinada.", en: "Complete with the pronoun of the subordinate clause." },
          ru: "спросил, куда ___ пойдёт.",
          options: ["он", "ты", "вы", "я"],
          answer: "он",
          explanation: { es: "Pronombre se desplaza: ты→он; sin inversión, sin «?».", en: "Pronoun shifts: ты→он; no inversion, no «?»." },
          trap: { es: "Trampa: dejar «ты» o invertir «пойдёт он» son errores típicos.", en: "Trap: leaving «ты» or inverting «пойдёт он» are typical errors." },
        },
      ],
    },

    // ---- 1.6 Сложноподчинённое со словом «который» в винительном падеже ----
    {
      id: "b2l2-kotoryy",
      title: {
        es: "Придаточное con «который» (винительный)",
        en: "Subordinate with «который» (accusative)",
      },
      ruleStructured: {
        lead: {
          es: "«который» es el relativo que enlaza una subordinada con su antecedente. En acusativo se declina: который / которое / которые (m/n/pl inanim, =nom) — только f distinguishes: которую; m anim: которого; pl anim: которых. El caso lo decide la FUNCIÓN del relativo dentro de la subordinada, no el antecedente.",
          en: "«который» is the relative that links a subordinate clause to its antecedent. In the accusative it declines: который / которое / которые (m/n/pl inanim, =nom) — only f is distinct: которую; m anim: которого; pl anim: которых. The case is decided by the FUNCTION of the relative inside the subordinate, not by the antecedent.",
        },
        points: [
          { tag: { es: "m inanim acc", en: "m inanim acc" }, text: { es: "«роман, который я прочитал летом» — m inanim → который (=nom).", en: "«роман, который я прочитал летом» — m inanim → который (=nom)." } },
          { tag: { es: "f acc", en: "f acc" }, text: { es: "«книга, которую я хочу купить» — f → которую (-ую); única forma que se distingue en inanimado.", en: "«книга, которую я хочу купить» — f → которую (-ую)." } },
          { tag: { es: "m anim acc", en: "m anim acc" }, text: { es: "«друг, которого давно не видел» — m anim → которого (=gen).", en: "«друг, которого давно не видел» — m anim → которого (=gen)." } },
          { tag: { es: "pl anim acc", en: "pl anim acc" }, text: { es: "«друзья, которых я встретил» — pl anim → которых (=gen).", en: "«друзья, которых я встретил» — pl anim → которых (=gen)." } },
          { tag: { es: "función ≠ antecedente", en: "function ≠ antecedent" }, text: { es: "El caso de «который» depende de su función en la SUBORDINADA: «книгу, которую я хочу купить» — «которую» es objeto directo de «купить», no concordancia con «книга».", en: "The case of «который» depends on its function in the SUBORDINATE: «книгу, которую я хочу купить» — «которую» is the direct object of «купить», not agreement with «книга»." } },
          { tag: { es: "contraste prep", en: "contrast prep" }, text: { es: "«Вот улица, на которой я живу» (prep -ой) ≠ «улица, которую я люблю» (acc -ую).", en: "«Вот улица, на которой я живу» (prep -ой) ≠ «улица, которую я люблю» (acc -ую)." } },
        ],
      },
      rule: {
        es: "El урок 2 cierra con la oración compleja con «который» en винительный падеж, donde el relativo funciona como OBJETO DIRECTO dentro de la subordinada. La declinación acusativa de «который» sigue las mismas reglas que el adjetivo: para masculino inanimado, neutro y plural inanimado el acusativo coincide con el nominativo (который, которое, которые); solo el femenino se distingue (которую, -ую); para masculino animado y plural animado el acusativo coincide con el genitivo (которого, которых). Así los ejemplos verbatim del PDF: «Это русский писатель, которого я очень люблю» (m anim acc = которого); «Мне понравился роман, который я прочитал летом» (m inanim acc = который); «В этом магазине есть книга, которую я хочу купить» (f acc = которую); «Я встречаю друга, которого давно не видел» (m anim acc = которого). La regla clave —la que más cuesta al hispanohablante— es que el caso de «который» lo decide la FUNCIÓN que cumple dentro de la SUBORDINADA, no el género del antecedente: en «книгу, которую я хочу купить» el «которую» está en acusativo porque es el objeto directo de «купить» dentro de la subordinada (aunque «книга» también fuera el objeto en la principal, eso es casualidad; en «Вот улица, на которой я живу» el antecedente «улица» es f pero «которой» está en preposicional porque dentro de la subordinada va tras «на»). Por eso el mismo antecedente puede dar casos distintos: «улица, которую я люблю» (acc, objeto) vs «улица, на которой я живу» (prep, tras «на»). La trampa del hispanohablante es dejar «который» sin declinar (calcar el «que» español, invariable) o declinarlo por el antecedente y no por la función subordinada.",
        en: "Lesson 2 closes with the complex sentence with «который» in the accusative case, where the relative functions as the DIRECT OBJECT inside the subordinate. The accusative declension of «который» follows the same rules as the adjective: for masculine inanimate, neuter and plural inanimate the accusative coincides with the nominative (который, которое, которые); only the feminine is distinct (которую, -ую); for masculine animate and plural animate the accusative coincides with the genitive (которого, которых). Thus the verbatim PDF examples: «Это русский писатель, которого я очень люблю» (m anim acc = которого); «Мне понравился роман, который я прочитал летом» (m inanim acc = который); «В этом магазине есть книга, которую я хочу купить» (f acc = которую); «Я встречаю друга, которого давно не видел» (m anim acc = которого). The key rule is that the case of «который» is decided by its FUNCTION inside the SUBORDINATE, not by the antecedent's gender. The Spanish speaker's trap is to leave «который» undeclined (calquing the invariable Spanish «que») or to decline it by the antecedent rather than by the subordinate function.",
      },
      why: {
        es: "Tu «que» y tu «a quien» son los dos rostros de «который». En español dices «el libro que quiero comprar» (cosa, inanimado, «que») y «el amigo a quien vi» (persona, animado, «a quien»). La distinción animado/inanimado la haces con el pronombre relativo. El ruso hace lo mismo con «который»: «В этом магазине есть книга, которую я хочу купить» (f inanimado acc = которую) y «Я встречаю друга, которого давно не видел» (m animado acc = которого). Misma lógica que el acusativo de los sustantivos: inanimado = nominativo, animado = genitivo; el femenino siempre se distingue.\n\nLo inevitable es la concordancia. «Который» no se declina por su antecedente en la subordinada, sino por la FUNCIÓN que cumple dentro de ella: «книгу, которую я хочу купить» — «которую» está en acusativo porque en la subordinada es el objeto directo de «купить», no porque concuerde con «книга». Es tu «que»/«a quien» con la marca puesta en el caso, no en la elección del pronombre. Y la mujer siempre se nota: «которая» (nom) frente a «которую» (acc).",
        en: "Your «que» and your «a quien» are the two faces of «который». In Spanish you say «el libro que quiero comprar» (thing, inanimate, «que») and «el amigo a quien vi» (person, animate, «a quien»). You make the animate/inanimate distinction with the relative pronoun. Russian does the same with «который»: «В этом магазине есть книга, которую я хочу купить» (f inanimate acc = которую) and «Я встречаю друга, которого давно не видел» (m animate acc = которого). Same logic as the noun accusative: inanimate = nominative, animate = genitive; the feminine always stands out.\n\nWhat is inevitable is the agreement. «Который» is not declined by its antecedent in the subordinate, but by the FUNCTION it fulfills inside it: «книгу, которую я хочу купить» — «которую» is in the accusative because in the subordinate it is the direct object of «купить», not because it agrees with «книга». It's your «que»/«a quien» with the mark put on the case, not on the pronoun choice. And the feminine always shows: «которая» (nom) vs «которую» (acc).",
      },
      table: {
        caption: {
          es: "Declinación de «который» en acusativo (anim/inanim) + contraste con prep",
          en: "Declension of «который» in the accusative (anim/inanim) + contrast with prep",
        },
        headers: [
          { es: "género/número", en: "gender/number" },
          { es: "В. (acusativo)", en: "Acc. (accusative)" },
          { es: "ejemplo", en: "example" },
        ],
        rows: [
          { label: { es: "m inanim", en: "m inanim" }, cells: ["который (=И.)", "роман, который я прочитал"] },
          { label: { es: "f", en: "f" }, cells: ["которую (-ую)", "книга, которую я хочу купить"] },
          { label: { es: "n", en: "n" }, cells: ["которое (=И.)", "здание, которое построил архитектор"] },
          { label: { es: "m anim", en: "m anim" }, cells: ["которого (=Р.)", "писатель, которого я очень люблю"] },
          { label: { es: "pl anim", en: "pl anim" }, cells: ["которых (=Р.)", "друзья, которых я встретил"] },
          { label: { es: "contraste prep", en: "contrast prep" }, cells: ["которой (П. -ой)", "улица, на которой я живу"] },
        ],
      },
      examples: [
        { ru: "Это русский писатель, которого я очень люблю.", es: "Este es un escritor ruso al que amo mucho.", en: "This is a Russian writer whom I love very much." },
        { ru: "Мне понравился роман, который я прочитал летом.", es: "Me gustó la novela que leí en verano.", en: "I liked the novel that I read in the summer." },
        { ru: "В этом магазине есть книга, которую я хочу купить.", es: "En esta tienda hay un libro que quiero comprar.", en: "In this shop there is a book that I want to buy." },
        { ru: "Я встречаю друга, которого давно не видел.", es: "Encuentro a un amigo al que hace tiempo que no veo.", en: "I am meeting a friend whom I haven't seen for a long time." },
        { ru: "Вот улица, на которой я живу.", es: "Esta es la calle en la que vivo.", en: "Here is the street on which I live." },
        { ru: "Это моя подруга, которая учится вместе со мной.", es: "Esta es mi amiga, que estudia conmigo.", en: "This is my friend, who studies with me." },
      ],
      microCheck: [
        {
          prompt: { es: "Completa con «который».", en: "Complete with 'который'." },
          ru: "книга, ___ я хочу купить.",
          options: ["которую", "который", "которая", "которой"],
          answer: "которую",
          explanation: { es: "f acc → «которую» (-ую); objeto directo de «купить».", en: "f acc → «которую» (-ую); direct object of «купить»." },
          trap: { es: "Trampa: «которая» (nom) calca el «que» español sin flexión.", en: "Trap: «которая» (nom) calques Spanish «que» without inflection." },
        },
        {
          prompt: { es: "Completa con «который».", en: "Complete with 'который'." },
          ru: "друг, ___ давно не видел.",
          options: ["которого", "который", "которому", "которым"],
          answer: "которого",
          explanation: { es: "m anim acc → «которого» (=Р.); animado = genitivo.", en: "m anim acc → «которого» (=gen.); animate = genitive." },
          trap: { es: "Trampa: «который» (nom) sería inanimado; el amigo es animado.", en: "Trap: «который» (nom) would be inanimate; the friend is animate." },
        },
        {
          prompt: { es: "Completa con «который».", en: "Complete with 'который'." },
          ru: "улица, на ___ я живу.",
          options: ["которой", "которую", "которая", "который"],
          answer: "которой",
          explanation: { es: "Tras «на» → preposicional: «на которой» (-ой); aunque «улица» sea f, el caso lo da la función.", en: "After «на» → prepositional: «на которой» (-ой); case is given by function." },
          trap: { es: "Trampa: «которую» (acc) sería objeto directo; aquí es complemento de lugar con «на».", en: "Trap: «которую» (acc) would be a direct object; here it is a place complement with «на»." },
        },
      ],
    },
  ],

  // ---------- 2. FÓRMULAS (Речевые образцы del урок) ----------
  formulas: [
    {
      id: "b2l2-f1",
      title: { es: "«похож на кого?» (parecerse a)", en: "«похож на кого?» (to resemble)" },
      patternRu: "{кто?} + похож на + {кого? / что? винительный}",
      pattern: {
        es: "{sujeto} + se parece a + {alguien/algo en acusativo con «на»}",
        en: "{subject} + resembles + {someone/something in accusative with «на»}",
      },
      slots: [
        { es: "sujeto (yo/él/ella)", en: "subject (I/he/she)" },
        { es: "похож / похожа / похожи (concordado)", en: "похож / похожа / похожи (agreed)" },
        { es: "на + acusativo (свой/свою si es del sujeto)", en: "на + accusative (свой/свою if subject's)" },
      ],
      examples: [
        { ru: "Я похож на свою бабушку.", es: "Me parezco a mi abuela.", en: "I look like my grandmother." },
        { ru: "Сын похож на своего отца.", es: "El hijo se parece a su padre.", en: "The son looks like his father." },
        { ru: "На кого ты похож? На маму или на папу?", es: "¿A quién te pareces? ¿A tu madre o a tu padre?", en: "Who do you look like? Your mum or your dad?" },
      ],
    },
    {
      id: "b2l2-f2",
      title: { es: "«каждую неделю / каждый день» (acusativo de tiempo)", en: "«каждую неделю / каждый день» (accusative of time)" },
      patternRu: "каждый / каждую / каждое + {sust винительный} = tiempo repetido",
      pattern: {
        es: "cada + {sustantivo en acusativo} = tiempo que se repite",
        en: "every + {noun in accusative} = repeated time",
      },
      slots: [
        { es: "каждый/каждую/каждое (concordado en acc)", en: "каждый/каждую/каждое (agreed in acc)" },
        { es: "sustantivo en acusativo (неделю, пятницу, день)", en: "noun in accusative (неделю, пятницу, день)" },
        { es: "acción habitual (НСВ: ходим, играю)", en: "habitual action (НСВ: ходим, играю)" },
      ],
      examples: [
        { ru: "Каждую неделю я хожу в бассейн.", es: "Cada semana voy a la piscina.", en: "Every week I go to the pool." },
        { ru: "каждую пятницу играю в теннис", es: "cada viernes juego al tenis", en: "every Friday I play tennis" },
        { ru: "каждый понедельник занимаюсь в библиотеке", es: "cada lunes estudio en la biblioteca", en: "every Monday I study in the library" },
      ],
    },
    {
      id: "b2l2-f3",
      title: { es: "«Антон спросил Тома, куда он пойдёт» (pregunta indirecta)", en: "«Антон спросил Тома, куда он пойдёт» (indirect question)" },
      patternRu: "{кто?} + спросил + {кого?} + [ли / wh-слово] + {clause}",
      pattern: {
        es: "{sujeto} + preguntó a + {alguien acc} + [palabra interrogativa / ли] + {frase afirmativa}",
        en: "{subject} + asked + {someone acc} + [wh-word / ли] + {affirmative clause}",
      },
      slots: [
        { es: "verbo спросил/сказал (pasado, género)", en: "verb спросил/сказал (past, gender)" },
        { es: "destinatario en acusativo (Тома, Антона)", en: "addressee in accusative (Тома, Антона)" },
        { es: "что (enunciado) / wh-word (куда, где) / ли (sí-no)", en: "что (statement) / wh-word (куда, где) / ли (yes-no)" },
      ],
      examples: [
        { ru: "Антон спросил Тома, куда он пойдёт сегодня вечером.", es: "Antón le preguntó a Tomás adónde iba a ir esa tarde.", en: "Anton asked Tom where he was going that evening." },
        { ru: "Он спросил Антона, где она сейчас выступает.", es: "Le preguntó a Antón dónde actuaba ella ahora.", en: "He asked Anton where she was performing now." },
        { ru: "Он спросил, придёт ли он.", es: "Preguntó si vendría.", en: "He asked whether he would come." },
      ],
    },
  ],

  // ---------- 3. SÍNTESIS ----------
  synthesis: {
    title: {
      es: "Síntesis del Урок 2: acusativo + свой + movimiento + косвенная речь + который",
      en: "Lesson 2 synthesis: accusative + свой + motion + indirect speech + который",
    },
    paragraphs: [
      {
        es: "El Урок 2 del базовый ensambla cinco mecanismos en una sola frase: (1) los cuatro valores del винительный (objeto, похож на, tiempo, dirección), (2) свой en acusativo con su regla reflexiva en 3.ª persona, (3) los verbos de movimiento СВ prefijados (пойти/поехать/прийти/приехать/уйти/уехать) y las parejas НСВ (идти/ходить, ехать/ездить), (4) la косвенная речь con что/ли y sin retroceso de tiempo, y (5) la subordinada con «который» en acusativo. La dificultad no está en cada pieza por separado (ya vistas en A1 o en el Урок 1), sino en combinarlas: una frase del tipo «Я встретил в аэропорту своего старого друга, которого давно не видел, и спросил, куда он пойдёт» encadena acusativo animado (друга), свой reflexivo (своего), который m anim acc (которого), косвенная речь wh- (спросил, куда он пойдёт). El algoritmo siguiente decide el caso y el verbo; la fórmula coloreada muestra cómo encaja cada pieza.",
        en: "Lesson 2 of the basic level assembles five mechanisms in one sentence: (1) the four values of the accusative, (2) свой in the accusative with its reflexive rule in the 3rd person, (3) the prefixed СВ motion verbs and the НСВ pairs (идти/ходить, ехать/ездить), (4) indirect speech with что/ли and no tense backshift, and (5) the subordinate with «который» in the accusative. The difficulty is not in each piece separately, but in combining them: a sentence like «Я встретил в аэропорту своего старого друга, которого давно не видел, и спросил, куда он пойдёт» chains animate accusative, reflexive свой, который m anim acc, indirect wh-speech.",
      },
      {
        es: "La idea-clave del урок es que el acusativo es el caso-trabajo del ruso: hace de objeto, de parecido, de tiempo y de dirección, y además es el caso de свой, de который (cuando es objeto) y del destino de los verbos de movimiento (куда?). El hispanohablante debe dejar de calcar las preposiciones del español («a», «a», «a») y memorizar las preguntas rusas: кого?/что?, на кого?, каждую?, куда?. En косвенная речь, además, ni el ruso ni el español retroceden el tiempo (frente al inglés): «сказал, что хочет» mantiene el presente. Y свой en 3.ª persona es categórico: «своего» = del sujeto, «его» = de otro. Dominar este урок significa producir de una pieza frases como «Антон спросил Тома, куда он пойдёт сегодня вечером, и посоветовал ему взять свой паспорт».",
        en: "The key idea of the lesson is that the accusative is the work-case of Russian: it serves as object, resemblance, time and direction, and is also the case of свой, of который (when it is the object) and of the destination of motion verbs (куда?). The Spanish speaker must stop calquing Spanish prepositions and memorize the Russian questions: кого?/что?, на кого?, каждую?, куда?. In indirect speech, moreover, neither Russian nor Spanish backshift the tense (unlike English): «сказал, что хочет» keeps the present. And свой in the 3rd person is categorical: «своего» = of the subject, «его» = of another.",
      },
    ],
    algorithm: {
      title: { es: "Algoritmo: ¿qué caso, qué verbo, qué relativo pide la frase del Урок 2?", en: "Algorithm: which case, which verb, which relative does the Lesson 2 sentence take?" },
      intro: {
        es: "Sigue los 5 pasos para construir cualquier frase del урок: acusativo (4 valores) + свой + movimiento + косвенная речь + который.",
        en: "Follow the 5 steps to build any sentence of the lesson: accusative (4 values) + свой + motion + indirect speech + который.",
      },
      steps: [
        {
          id: "a1", num: 1,
          question: { es: "¿Qué valor del acusativo necesito?", en: "Which value of the accusative do I need?" },
          guidance: { es: "Identifica la pregunta: кого?/что? (objeto) → В. (anim=Р, inanim=И); на кого? (parecido) → похож на + В.; каждую? (tiempo) → cada + sust В.; куда? (dirección) → в/на + В.", en: "Identify the question: кого?/что? (object) → acc.; на кого? (resemblance) → похож на + acc.; каждую? (time) → cada + noun acc.; куда? (direction) → в/на + acc." },
          branches: [
            { id: "a1b1", label: { es: "objeto directo", en: "direct object" }, leadsTo: { es: "→ paso 2: ¿es свой o un sustantivo?", en: "→ step 2: is it свой or a noun?" } },
            { id: "a1b2", label: { es: "parecido (похож на)", en: "resemblance (похож на)" }, leadsTo: { es: "→ fórmula f1: похож на + В.", en: "→ formula f1: похож на + acc." } },
            { id: "a1b3", label: { es: "tiempo (каждую)", en: "time (каждую)" }, leadsTo: { es: "→ fórmula f2: cada + sust В.", en: "→ formula f2: cada + noun acc." } },
            { id: "a1b4", label: { es: "dirección (куда?)", en: "direction (куда?)" }, leadsTo: { es: "→ paso 3: elige el verbo de movimiento", en: "→ step 3: choose the motion verb" } },
          ],
          validation: { es: "✓ Si el objeto es del sujeto y la frase está en 3.ª persona, usa свой.", en: "✓ If the object is the subject's and the clause is 3rd person, use свой." },
        },
        {
          id: "a2", num: 2,
          question: { es: "¿Es свой o un sustantivo normal? ¿Qué caso de свой?", en: "Is it свой or a normal noun? Which case of свой?" },
          guidance: { es: "si es свой: m inanim acc=nom (свой), m anim acc=gen (своего), f acc (свою), pl anim (своих). En 3.ª persona свой es obligatorio para «del sujeto».", en: "if свой: m inanim acc=nom (свой), m anim acc=gen (своего), f acc (свою), pl anim (своих). In the 3rd person свой is obligatory for 'of the subject'." },
          validation: { es: "✓ «Художник любит своего друга» = su propio amigo; «его друга» = de otro.", en: "✓ «Художник любит своего друга» = his own friend; «его друга» = someone else's." },
        },
        {
          id: "a3", num: 3,
          question: { es: "¿Qué verbo de movimiento uso?", en: "Which motion verb do I use?" },
          guidance: { es: "Fase del viaje: по- (arrancar), при- (llegar), у- (irse). Medio: a pie (идти→пойти/прийти/уйти), transporte (ехать→поехать/приехать/уехать). Habitual/ida-vuelta → НСВ ходить/ездить; ahora unidireccional → НСВ идти/ехать.", en: "Trip phase: по- (set off), при- (arrive), у- (leave). Medium: on foot (идти→пойти/прийти/уйти), transport (ехать→поехать/приехать/уехать). Habitual/round-trip → НСВ ходить/ездить; now unidirectional → НСВ идти/ехать." },
          branches: [
            { id: "a3b1", label: { es: "un viaje concreto (СВ)", en: "a concrete trip (СВ)" }, leadsTo: { es: "→ prefijo по-/при-/у- + raíz идти/ехать", en: "→ prefix по-/при-/у- + root идти/ехать" } },
            { id: "a3b2", label: { es: "rutina / ida y vuelta (НСВ)", en: "routine / round trip (НСВ)" }, leadsTo: { es: "→ ходить / ездить (multidir.)", en: "→ ходить / ездить (multidir.)" } },
          ],
          validation: { es: "✓ «каждую неделю» + multidir.: «ходим в бассейн»; «сейчас» + unidir.: «иду в школу».", en: "✓ «каждую неделю» + multidir.: «ходим в бассейн»; «сейчас» + unidir.: «иду в школу»." },
        },
        {
          id: "a4", num: 4,
          question: { es: "¿Hay косвенная речь o subordinada con который?", en: "Is there indirect speech or a который subordinate?" },
          guidance: { es: "Косвенная: enunciado → что (mismo tiempo); wh- → sin inversión, sin «?»; sí/no → ли tras el verbo; imperativo → infinitivo. Который: el caso lo da la FUNCIÓN en la subordinada (objeto → acc: которую/которого).", en: "Indirect: statement → что (same tense); wh- → no inversion, no «?»; yes/no → ли after verb; imperative → infinitive. Который: case is given by the FUNCTION in the subordinate (object → acc: которую/которого)." },
          branches: [
            { id: "a4b1", label: { es: "pregunta indirecta", en: "indirect question" }, leadsTo: { es: "→ fórmula f3: спросил, [wh/ли] + frase", en: "→ formula f3: спросил, [wh/ли] + clause" } },
            { id: "a4b2", label: { es: "relativa con который", en: "relative with который" }, leadsTo: { es: "→ declina который por su función (acc: которую/которого)", en: "→ decline который by its function (acc: которую/которого)" } },
          ],
          validation: { es: "✓ Sin retroceso de tiempo: «сказал, что хочет» (mismo presente).", en: "✓ No tense backshift: «сказал, что хочет» (same present)." },
        },
        {
          id: "a5", num: 5,
          question: { es: "¿Concuerda todo y lleva las marcas correctas?", en: "Does everything agree and carry the right marks?" },
          guidance: { es: "Revisa: acusativo por valor (objeto/похож на/tiempo/dirección); свой en 3.ª persona; verbo de movimiento por fase+medio+aspecto; косвенная sin «?» y con что/ли; который por función subordinada.", en: "Check: accusative by value; свой in the 3rd person; motion verb by phase+medium+aspect; indirect speech with no «?» and with что/ли; который by subordinate function." },
          validation: { es: "✓ Frase completa: «Я встретил в аэропорту своего старого друга, которого давно не видел, и спросил, куда он пойдёт.»", en: "✓ Full sentence: «Я встретил в аэропорту своего старого друга, которого давно не видел, и спросил, куда он пойдёт.»" },
        },
      ],
    },
    formulaBlock: {
      slots: [
        { role: "pron", label: { es: "sujeto (я)", en: "subject (я)" }, symbol: "+" },
        { role: "verb", label: { es: "встретил (pasado, СВ)", en: "встретил (past, СВ)" }, symbol: "+" },
        { role: "prep", label: { es: "в аэропорту (lugar)", en: "в аэропорту (place)" }, symbol: "+" },
        { role: "pron", label: { es: "своего (свой m anim acc)", en: "своего (свой m anim acc)" }, symbol: "+" },
        { role: "adj", label: { es: "старого друга (acc anim)", en: "старого друга (acc anim)" } },
      ],
      message: {
        es: "Cada pieza concuerda: el verbo СВ «встретил» (m sg pasado), el posesivo reflexivo «своего» (m anim acc=gen, del sujeto «Я»), el objeto «старого друга» en acusativo animado (=genitivo). свой en 3.ª persona sería obligatorio; en 1.ª convive с мой.",
        en: "Each piece agrees: the СВ verb «встретил» (m sg past), the reflexive possessive «своего» (m anim acc=gen, of the subject «Я»), the object «старого друга» in animate accusative (=genitive). свой in the 3rd person would be obligatory; in the 1st it coexists with мой.",
      },
      example: [
        { role: "pron", ru: "Я", gloss: { es: "yo", en: "I" } },
        { role: "verb", ru: "встретил", gloss: { es: "encontré (m sg, СВ)", en: "met (m sg, СВ)" } },
        { role: "prep", ru: "в аэропорту", gloss: { es: "en el aeropuerto", en: "at the airport" } },
        { role: "pron", ru: "своего", gloss: { es: "a mi (propio, m anim acc)", en: "my (own, m anim acc)" } },
        { role: "adj", ru: "старого друга", gloss: { es: "viejo amigo (acc anim)", en: "old friend (acc anim)" } },
      ],
      exampleGloss: { es: "Encontré en el aeropuerto a mi viejo amigo.", en: "I met my old friend at the airport." },
    },
    buildChains: [
      {
        id: "bc1",
        title: { es: "Básico: acusativo + свой reflexivo (m anim)", en: "Basic: accusative + reflexive свой (m anim)" },
        level: "basic",
        steps: [
          { ru: "Я", es: "yo", en: "I" },
          { ru: "встретил", es: "encontré (m sg, СВ)", en: "met (m sg, СВ)" },
          { ru: "своего старого друга", es: "a mi viejo amigo (m anim acc)", en: "my old friend (m anim acc)" },
          { ru: "Я встретил своего старого друга.", es: "Encontré a mi viejo amigo.", en: "I met my old friend." },
        ],
        coloredExample: [
          { role: "pron", ru: "Я", gloss: { es: "yo", en: "I" } },
          { role: "verb", ru: "встретил", gloss: { es: "encontré", en: "met" } },
          { role: "pron", ru: "своего", gloss: { es: "mi (propio)", en: "my (own)" } },
          { role: "adj", ru: "старого друга", gloss: { es: "viejo amigo (acc)", en: "old friend (acc)" } },
        ],
        coloredExampleGloss: { es: "Encontré a mi viejo amigo.", en: "I met my old friend." },
      },
      {
        id: "bc2",
        title: { es: "Medio: косвенная речь (wh-) + propiedad sin retroceso", en: "Medium: indirect speech (wh-) + no backshift" },
        level: "medium",
        steps: [
          { ru: "Антон", es: "Antón", en: "Anton" },
          { ru: "спросил", es: "preguntó (m sg)", en: "asked (m sg)" },
          { ru: "Тома", es: "a Tomás (acc)", en: "Tom (acc)" },
          { ru: ", куда он пойдёт", es: ", adónde iba a ir (sin «?», ты→он)", en: ", where he would go (no «?», ты→он)" },
          { ru: "Антон спросил Тома, куда он пойдёт сегодня вечером.", es: "Antón le preguntó a Tomás adónde iba a ir esa tarde.", en: "Anton asked Tom where he was going that evening." },
        ],
        coloredExample: [
          { role: "noun", ru: "Антон", gloss: { es: "Antón", en: "Anton" } },
          { role: "verb", ru: "спросил", gloss: { es: "preguntó (m)", en: "asked (m)" } },
          { role: "noun", ru: "Тома", gloss: { es: "Tomás (acc)", en: "Tom (acc)" } },
          { role: "connector", ru: "куда", gloss: { es: "adónde (wh)", en: "where (wh)" } },
          { role: "pron", ru: "он", gloss: { es: "él (ты→он)", en: "he (ты→он)" } },
          { role: "verb", ru: "пойдёт", gloss: { es: "irá (СВ)", en: "will go (СВ)" } },
        ],
        coloredExampleGloss: { es: "Antón le preguntó a Tomás adónde iba a ir.", en: "Anton asked Tom where he was going." },
      },
      {
        id: "bc3",
        title: { es: "Avanzado: acusativo + свой + который + косвенная речь", en: "Advanced: accusative + свой + который + indirect speech" },
        level: "advanced",
        steps: [
          { ru: "Я встретил в аэропорту", es: "encontré en el aeropuerto", en: "I met at the airport" },
          { ru: "своего старого друга,", es: "a mi viejo amigo (m anim acc, свой),", en: "my old friend (m anim acc, свой)," },
          { ru: "которого давно не видел,", es: "al que hacía tiempo no veía (m anim acc),", en: "whom I hadn't seen for a long time (m anim acc)," },
          { ru: "и спросил, куда он пойдёт.", es: "y le pregunté adónde iba a ir.", en: "and asked him where he was going." },
          { ru: "Я встретил в аэропорту своего старого друга, которого давно не видел, и спросил, куда он пойдёт.", es: "Encontré en el aeropuerto a mi viejo amigo, al que hacía tiempo que no veía, y le pregunté adónde iba a ir.", en: "I met my old friend at the airport, whom I hadn't seen for a long time, and asked him where he was going." },
        ],
        coloredExample: [
          { role: "pron", ru: "Я", gloss: { es: "yo", en: "I" } },
          { role: "verb", ru: "встретил", gloss: { es: "encontré", en: "met" } },
          { role: "prep", ru: "в аэропорту", gloss: { es: "en el aeropuerto", en: "at the airport" } },
          { role: "pron", ru: "своего", gloss: { es: "a mi (propio, acc)", en: "my (own, acc)" } },
          { role: "noun", ru: "друга", gloss: { es: "amigo (acc anim)", en: "friend (acc anim)" } },
          { role: "pron", ru: "которого", gloss: { es: "al que (m anim acc)", en: "whom (m anim acc)" } },
          { role: "verb", ru: "не видел", gloss: { es: "no veía", en: "hadn't seen" } },
          { role: "connector", ru: "куда", gloss: { es: "adónde", en: "where" } },
          { role: "pron", ru: "он", gloss: { es: "él", en: "he" } },
          { role: "verb", ru: "пойдёт", gloss: { es: "irá", en: "will go" } },
        ],
        coloredExampleGloss: { es: "Encontré en el aeropuerto a mi viejo amigo, al que hacía tiempo no veía, y le pregunté adónde iba a ir.", en: "I met my old friend at the airport, whom I hadn't seen for a long time, and asked where he was going." },
      },
    ],
  },

  // ---------- 4. EJERCICIOS (bloques temáticos mixtos) ----------
  exercises: {
    themes: [
      {
        id: "ex-acc",
        title: { es: "Винительный (4): objeto, похож на, tiempo, dirección", en: "Accusative (4): object, похож на, time, direction" },
        desc: { es: "Los 4 valores del acusativo: кого?/что?, на кого?, каждую?, куда?.", en: "The 4 values of the accusative: кого?/что?, на кого?, каждую?, куда?." },
        items: [
          {
            kind: "choice", id: "ex-acc-c1",
            context: { es: "Encontré tu sombrero viejo (inanimado f).", en: "I found your old hat (inanimate f)." },
            sentenceRu: "я нашла твою ___",
            sentence: { es: "encontré tu ___", en: "I found your ___" },
            options: ["старую шляпу", "старая шляпа", "старой шляпы", "старой шляпе"],
            answer: "старую шляпу",
            explanation: { es: "В. femenino: старая→старую (-ую), шляпа→шляпу (-у).", en: "Acc. feminine: старая→старую (-ую), шляпа→шляпу (-у)." },
          },
          {
            kind: "fill", id: "ex-acc-f1",
            ruTemplate: "Сын похож ___ своего отца. (preposición)",
            answer: "на",
            hint: { es: "«похож на» + acusativo (tu «parecerse a»).", en: "«похож на» + accusative (your «parecerse a»)." },
            options: ["на", "в", "к", "о"],
          },
          {
            kind: "choice", id: "ex-acc-c2",
            context: { es: "Cada semana vamos a la piscina (tiempo).", en: "Every week we go to the pool (time)." },
            sentenceRu: "___ неделю мы ходим в бассейн.",
            sentence: { es: "___ semana vamos a la piscina.", en: "___ week we go to the pool." },
            options: ["Каждую", "Каждой", "Каждая", "Каждом"],
            answer: "Каждую",
            explanation: { es: "Acusativo de tiempo: «каждую неделю» (femenino acc -ую).", en: "Time accusative: «каждую неделю» (feminine acc -ую)." },
          },
          {
            kind: "error", id: "ex-acc-e1",
            sentenceRu: "Дочь похожа в свою мать.",
            errorWord: "в",
            fixWord: "на",
            explanation: { es: "«похож на» + acusativo: «на свою мать», no «в» (que sería dirección).", en: "«похож на» + accusative: «на свою мать», not «в» (which would be direction)." },
          },
          {
            kind: "translate", id: "ex-acc-t1",
            es: "Cada viernes juego al tenis.",
            answer: "Каждую пятницу играю в теннис.",
            accept: ["каждую пятницу играю в теннис", "каждую пятницу играю в теннис."],
            hint: { es: "Acusativo de tiempo: «каждую пятницу» (femenino acc); «играю в теннис».", en: "Time accusative: «каждую пятницу»; «играю в теннис»." },
          },
          {
            kind: "order", id: "ex-acc-o1",
            words: ["Сын", "похож", "на", "своего", "отца"],
            sentence: { es: "El hijo se parece a su padre.", en: "The son looks like his father." },
          },
        ],
      },
      {
        id: "ex-svoy",
        title: { es: "«свой» en винительном: regla reflexiva (3.ª persona)", en: "«свой» in the accusative: reflexive rule (3rd person)" },
        desc: { es: "свой m anim (своего), f (свою); en 3.ª persona obligatorio para «del sujeto».", en: "свой m anim (своего), f (свою); obligatory in the 3rd person for 'of the subject'." },
        items: [
          {
            kind: "choice", id: "ex-svoy-c1",
            context: { es: "El pintor ama a su (propio) amigo.", en: "The painter loves his (own) friend." },
            sentenceRu: "Художник любит ___ друга.",
            sentence: { es: "El pintor ama a ___ amigo.", en: "The painter loves ___ friend." },
            options: ["своего", "его", "свой", "свою"],
            answer: "своего",
            explanation: { es: "3.ª persona: свой es obligatorio para la posesión del sujeto; «его» sería de otro.", en: "3rd person: свой is obligatory for the subject's possession; «его» would be someone else's." },
          },
          {
            kind: "fill", id: "ex-svoy-f1",
            ruTemplate: "Я встретил в аэропорту ___ старого друга. (m anim acc, свой)",
            answer: "своего",
            hint: { es: "masculino anim → В.=Р.: «своего» (del sujeto «Я»).", en: "masculine anim → accusative=genitive: «своего» (of the subject «Я»)." },
            options: ["своего", "свой", "свою", "своих"],
          },
          {
            kind: "choice", id: "ex-svoy-c2",
            context: { es: "Recuerdo mi calle natal (f).", en: "I remember my native street (f)." },
            sentenceRu: "вспоминаю ___ родную улицу.",
            sentence: { es: "recuerdo ___ calle natal.", en: "I remember ___ native street." },
            options: ["свою", "свой", "своего", "свои"],
            answer: "свою",
            explanation: { es: "femenino acc → «свою» (-ую); «улица» es femenino.", en: "feminine acc → «свою» (-ую); «улица» is feminine." },
          },
          {
            kind: "error", id: "ex-svoy-e1",
            sentenceRu: "Художник любит его друга. (es su propio amigo)",
            errorWord: "его",
            fixWord: "своего",
            explanation: { es: "Si el amigo es del pintor (sujeto), en 3.ª persona se exige «своего»; «его» implicaría el amigo de otro.", en: "If the friend is the painter's (subject), the 3rd person requires «своего»; «его» would imply someone else's friend." },
          },
                    {
            kind: "choice", id: "ex-svoy-m1",
            context: { es: "Mi ciudad natal (В. inanimado m).", en: "My native city (acc. inanimate m)." },
            sentenceRu: "Я люблю ___ родной город.",
            sentence: { es: "Quiero a ___ ciudad natal.", en: "I love ___ native city." },
            options: ["свой", "моя", "его", "твой"],
            answer: "свой",
            explanation: { es: "«родной город» es masculino inanimado en acusativo (= nominativo): el posesivo «свой» no cambia.", en: "'родной город' is inanimate masculine accusative (= nominative): the possessive «свой» does not change." },
          },
        ],
      },
      {
        id: "ex-motion-sv",
        title: { es: "Движение СВ: пойти/поехать, прийти/приехать, уйти/уехать", en: "Motion СВ: пойти/поехать, прийти/приехать, уйти/уехать" },
        desc: { es: "Prefijos по-/при-/у- + raíz a pie (идти) o transporte (ехать).", en: "Prefixes по-/при-/у- + root on foot (идти) or transport (ехать)." },
        items: [
          {
            kind: "choice", id: "ex-motion-sv-c1",
            context: { es: "Dentro de un mes Ana irá al mar (transporte, arrancar).", en: "In a month Anna will go to the sea (transport, set off)." },
            sentenceRu: "Через месяц Анна ___ отдыхать на море.",
            sentence: { es: "Dentro de un mes Ana ___ a descansar al mar.", en: "In a month Anna ___ to rest at the sea." },
            options: ["поедет", "пойдёт", "приедет", "уедет"],
            answer: "поедет",
            explanation: { es: "transporte + arrancar → «поедет» (по- + ехать).", en: "transport + set off → «поедет»." },
          },
          {
            kind: "fill", id: "ex-motion-sv-f1",
            ruTemplate: "Сейчас Антон в университете. Он ___ домой поздно. (a pie, llegar)",
            answer: "придёт",
            hint: { es: "a pie + llegar → «придёт» (при- + идти).", en: "on foot + arrive → «придёт»." },
            options: ["придёт", "пойдёт", "уйдёт", "приедет"],
          },
          {
            kind: "choice", id: "ex-motion-sv-c2",
            context: { es: "Los artistas se fueron de gira (transporte, irse, pasado).", en: "The actors left on tour (transport, leave, past)." },
            sentenceRu: "Артисты ___ на гастроли.",
            sentence: { es: "Los artistas ___ de gira.", en: "The actors ___ on tour." },
            options: ["уехали", "ушли", "приехали", "ходили"],
            answer: "уехали",
            explanation: { es: "plural + transporte + irse → «уехали» (у- + ехать, plural -ли).", en: "plural + transport + leave → «уехали»." },
          },
          {
            kind: "error", id: "ex-motion-sv-e1",
            sentenceRu: "Анна пойдёт отдыхать на море на машине.",
            errorWord: "пойдёт",
            fixWord: "поедет",
            explanation: { es: "«на машине» indica transporte → raíz «ехать»: «поедет», no «пойдёт» (a pie).", en: "«на машине» indicates transport → root «ехать»: «поедет», not «пойдёт» (on foot)." },
          },
          {
            kind: "translate", id: "ex-motion-sv-t1",
            es: "Dentro de una semana Vladímir irá al teatro.",
            answer: "Через неделю Владимир Владимирович пойдёт в театр.",
            accept: ["через неделю владимир владимирович пойдёт в театр", "через неделю владимир владимирович пойдёт в театр.", "Через неделю Владимир пойдёт в театр"],
            hint: { es: "a pie + arrancar → «пойдёт» (по- + идти).", en: "on foot + set off → «пойдёт»." },
          },
        ],
      },
      {
        id: "ex-motion-nsv",
        title: { es: "Движение НСВ: идти/ходить, ехать/ездить", en: "Motion НСВ: идти/ходить, ехать/ездить" },
        desc: { es: "Unidireccional en progreso (иду/еду) vs multidireccional habitual (хожу/езжу).", en: "Unidirectional in progress (иду/еду) vs multidirectional habitual (хожу/езжу)." },
        items: [
          {
            kind: "choice", id: "ex-motion-nsv-c1",
            context: { es: "Ahora voy a la escuela (unidireccional, a pie).", en: "Now I'm going to school (unidirectional, on foot)." },
            sentenceRu: "Я ___ в школу.",
            sentence: { es: "___ a la escuela.", en: "I ___ to school." },
            options: ["иду", "хожу", "еду", "езжу"],
            answer: "иду",
            explanation: { es: "ahora + a pie + unidireccional → «иду».", en: "now + on foot + unidirectional → «иду»." },
          },
          {
            kind: "fill", id: "ex-motion-nsv-f1",
            ruTemplate: "Каждую неделю мы ___ в бассейн. (habitual, a pie)",
            answer: "ходим",
            hint: { es: "habitual + a pie → «ходим» (multidireccional).", en: "habitual + on foot → «ходим» (multidirectional)." },
            options: ["ходим", "идём", "ездим", "едем"],
          },
          {
            kind: "choice", id: "ex-motion-nsv-c2",
            context: { es: "Marcos fue a casa y volvió (transporte, pasado).", en: "Mark went home and came back (transport, past)." },
            sentenceRu: "Марк ___ домой.",
            sentence: { es: "Marcos ___ a casa.", en: "Mark ___ home." },
            options: ["ездил", "ехал", "ходил", "шёл"],
            answer: "ездил",
            explanation: { es: "ida y vuelta + transporte → «ездил» (multidireccional pasado).", en: "round trip + transport → «ездил» (multidirectional past)." },
          },
          {
            kind: "error", id: "ex-motion-nsv-e1",
            sentenceRu: "Я каждый день иду в бассейн.",
            errorWord: "иду",
            fixWord: "хожу",
            explanation: { es: "«каждый день» marca rutina → multidireccional «хожу», no «иду» (unidireccional).", en: "«каждый день» marks routine → multidirectional «хожу», not «иду»." },
          },
          {
            kind: "order", id: "ex-motion-nsv-o1",
            words: ["Каждую", "неделю", "мы", "ходим", "в", "бассейн"],
            sentence: { es: "Cada semana vamos a la piscina.", en: "Every week we go to the pool." },
          },
        ],
      },
      {
        id: "ex-indirect",
        title: { es: "Косвенная речь: что, wh-, ли, infinitivo", en: "Indirect speech: что, wh-, ли, infinitive" },
        desc: { es: "Sin retroceso de tiempo; sin «?»; pronombre ты→он; sí/no con ли.", en: "No tense backshift; no «?»; pronoun ты→он; yes/no with ли." },
        items: [
          {
            kind: "choice", id: "ex-indirect-c1",
            context: { es: "Víktor dijo que Antón quiere escuchar a la cantante.", en: "Victor said that Anton wants to hear the singer." },
            sentenceRu: "Виктор сказал, ___ Антон давно хочет послушать певицу.",
            sentence: { es: "Víktor dijo ___ Antón hace tiempo quiere escuchar a la cantante.", en: "Victor said ___ Anton has long wanted to hear the singer." },
            options: ["что", "ли", "как", "если"],
            answer: "что",
            explanation: { es: "Enunciado → «что» + misma frase, mismo tiempo (sin retroceso).", en: "Statement → «что» + same clause, same tense." },
          },
          {
            kind: "fill", id: "ex-indirect-f1",
            ruTemplate: "Он спросил, придёт ___ он. (partícula de sí/no)",
            answer: "ли",
            hint: { es: "Pregunta sí/no → «ли» tras el verbo (tu «si»).", en: "Yes/no question → «ли» after the verb." },
            options: ["ли", "что", "или", "если"],
          },
          {
            kind: "choice", id: "ex-indirect-c2",
            context: { es: "Antón preguntó a Tomás adónde iba a ir.", en: "Anton asked Tom where he was going." },
            sentenceRu: "Антон спросил Тома, куда ___ пойдёт.",
            sentence: { es: "Antón preguntó a Tomás adónde ___ iba a ir.", en: "Anton asked Tom where ___ was going." },
            options: ["он", "ты", "вы", "я"],
            answer: "он",
            explanation: { es: "Pronombre se desplaza: ты→он; sin inversión, sin «?».", en: "Pronoun shifts: ты→он; no inversion, no «?»." },
          },
          {
            kind: "error", id: "ex-indirect-e1",
            sentenceRu: "Он спросил, куда пойдёт он?",
            errorWord: "пойдёт он?",
            fixWord: "он пойдёт",
            explanation: { es: "Pregunta indirecta wh-: orden afirmativo (sujeto + verbo), sin «?».", en: "Indirect wh-question: affirmative order (subject + verb), no «?»." },
          },
          {
            kind: "translate", id: "ex-indirect-t1",
            es: "Antón le preguntó a Tomás adónde irá esta tarde.",
            answer: "Антон спросил Тома, куда он пойдёт сегодня вечером.",
            accept: ["антон спросил тома, куда он пойдёт сегодня вечером", "антон спросил тома, куда он пойдёт сегодня вечером."],
            hint: { es: "спросил кого (Тома, acc) + wh- «куда» + pronombre «он» + СВ «пойдёт»; sin «?».", en: "спросил кого (Тома, acc) + wh «куда» + pronoun «он» + СВ «пойдёт»; no «?»." },
          },
        ],
      },
      {
        id: "ex-kotoryy",
        title: { es: "«который» en винительном: función vs antecedente", en: "«который» in the accusative: function vs antecedent" },
        desc: { es: "f acc (которую), m anim acc (которого); caso por la función subordinada.", en: "f acc (которую), m anim acc (которого); case by the subordinate function." },
        items: [
          {
            kind: "choice", id: "ex-kotoryy-c1",
            context: { es: "Hay un libro que quiero comprar (f, objeto).", en: "There is a book that I want to buy (f, object)." },
            sentenceRu: "В этом магазине есть книга, ___ я хочу купить.",
            sentence: { es: "En esta tienda hay un libro, ___ quiero comprar.", en: "In this shop there is a book, ___ I want to buy." },
            options: ["которую", "который", "которая", "которой"],
            answer: "которую",
            explanation: { es: "femenino acc → «которую» (-ую); objeto directo de «купить».", en: "feminine acc → «которую» (-ую); direct object of «купить»." },
          },
          {
            kind: "fill", id: "ex-kotoryy-f1",
            ruTemplate: "Это русский писатель, ___ я очень люблю. (m anim acc)",
            answer: "которого",
            hint: { es: "masculino anim acc → «которого» (=Р.); animado = genitivo.", en: "masculine anim acc → «которого» (=genitive); animate = genitive." },
            options: ["которого", "который", "которому", "которым"],
          },
          {
            kind: "choice", id: "ex-kotoryy-c2",
            context: { es: "Esta es la calle en la que vivo (prep, contraste).", en: "This is the street on which I live (prep, contrast)." },
            sentenceRu: "Вот улица, на ___ я живу.",
            sentence: { es: "Esta es la calle en ___ vivo.", en: "Here is the street on ___ I live." },
            options: ["которой", "которую", "которая", "который"],
            answer: "которой",
            explanation: { es: "Tras «на» → preposicional: «на которой» (-ой); el caso lo da la función.", en: "After «на» → prepositional: «на которой» (-ой); case is given by function." },
          },
          {
            kind: "error", id: "ex-kotoryy-e1",
            sentenceRu: "Я встречаю друга, который давно не видел.",
            errorWord: "который",
            fixWord: "которого",
            explanation: { es: "«друг» es masculino anim → В.=Р.: «которого» (no «который» nominativo).", en: "«друг» is masculine anim → accusative=genitive: «которого» (not nominative «который»)." },
          },
          {
            kind: "order", id: "ex-kotoryy-o1",
            words: ["В", "этом", "магазине", "есть", "книга,", "которую", "я", "хочу", "купить"],
            sentence: { es: "En esta tienda hay un libro que quiero comprar.", en: "In this shop there is a book that I want to buy." },
          },
        ],
      },
    ],
  },

  // ---------- 5. TEST DEL УРОК (35 preguntas progresivas, solo escritura) ----------
  lessonTest: {
    title: { es: "Test Урок 2 · Дорога в Россию 2 (базовый)", en: "Lesson 2 Test · Дорога в Россию 2 (basic)" },
    desc: {
      es: "35 preguntas de respuesta libre (teclado), ordenadas por dificultad. Modo focus: el resto del contenido se nubla. Al final, diagnóstico con puntaje y áreas a reforzar.",
      en: "35 free-answer questions (keyboard), ordered by difficulty. Focus mode: the rest of the content is dimmed. At the end, a diagnosis with score and areas to reinforce.",
    },
    questions: [
      // ═══════ 1‑12 · FÁCIL (una pieza: caso / prefijo / partícula) ═══════
      { id: "t1", difficulty: "easy", category: "acc",
        prompt: { es: "Acusativo animado m: «вижу ___» (amigo).", en: "Animate m accusative: «вижу ___» (friend)." },
        answer: "друга",
        trap: { es: "Animado masculino → В.=Р.: «друга» (какого?).", en: "Animate masculine → accusative=genitive: «друга»." } },
      { id: "t2", difficulty: "easy", category: "acc",
        prompt: { es: "Preposición de «похож»: «Сын похож ___ своего отца».", en: "Preposition of «похож»: «Сын похож ___ своего отца»." },
        answer: "на",
        trap: { es: "«похож на» + acusativo (tu «parecerse a»); no «в».", en: "«похож на» + accusative; not «в»." } },
      { id: "t3", difficulty: "easy", category: "acc",
        prompt: { es: "Acusativo de tiempo: «каждую ___ мы ходим в бассейн» (semana).", en: "Time accusative: «каждую ___ мы ходим в бассейн» (week)." },
        answer: "неделю",
        trap: { es: "femenino acc -у: «каждую неделю»; invariable, sin preposición.", en: "feminine acc -у: «каждую неделю»; invariable, no preposition." } },
      { id: "t4", difficulty: "easy", category: "acc",
        prompt: { es: "свой m anim acc: «Я люблю ___ друга» (a su propio amigo).", en: "свой m anim acc: «Я люблю ___ друга» (his own friend)." },
        answer: "своего",
        trap: { es: "masculino anim → В.=Р.: «своего» (del sujeto «Я»).", en: "masculine anim → accusative=genitive: «своего»." } },
      { id: "t5", difficulty: "easy", category: "acc",
        prompt: { es: "свой f acc: «вспоминаю ___ родную улицу».", en: "свой f acc: «вспоминаю ___ родную улицу»." },
        answer: "свою",
        trap: { es: "femenino acc → «свою» (-ую); «улица» es femenino.", en: "feminine acc → «свою» (-ую); «улица» is feminine." } },
      { id: "t6", difficulty: "easy", category: "motion",
        prompt: { es: "СВ, a pie, 1ª sg: «Я ___ в театр» (iré).", en: "СВ, on foot, 1st sg: «Я ___ в театр» (I will go)." },
        answer: "пойду",
        trap: { es: "по- + идти: «пойду» (a pie, arrancar).", en: "по- + идти: «пойду» (on foot, set off)." } },
      { id: "t7", difficulty: "easy", category: "motion",
        prompt: { es: "СВ, transporte, 3ª sg: «Он ___ в Москву» (llegará).", en: "СВ, transport, 3rd sg: «Он ___ в Москву» (will arrive)." },
        answer: "приедет",
        trap: { es: "при- + ехать: «приедет» (transporte, llegar).", en: "при- + ехать: «приедет» (transport, arrive)." } },
      { id: "t8", difficulty: "easy", category: "motion",
        prompt: { es: "НСВ, ahora, a pie: «Я ___ в школу».", en: "НСВ, now, on foot: «Я ___ в школу»." },
        answer: "иду",
        trap: { es: "ahora + a pie + unidireccional → «иду».", en: "now + on foot + unidirectional → «иду»." } },
      { id: "t9", difficulty: "easy", category: "motion",
        prompt: { es: "НСВ, habitual, a pie: «Каждую неделю мы ___ в бассейн».", en: "НСВ, habitual, on foot: «Каждую неделю мы ___ в бассейн»." },
        answer: "ходим",
        trap: { es: "habitual + a pie → «ходим» (multidireccional).", en: "habitual + on foot → «ходим» (multidirectional)." } },
      { id: "t10", difficulty: "easy", category: "reported",
        prompt: { es: "Enunciado→косвенная: «сказал, ___ он хочет послушать певицу».", en: "Statement→indirect: «сказал, ___ он хочет послушать певицу»." },
        answer: "что",
        trap: { es: "Enunciado → «что» + misma frase, mismo tiempo.", en: "Statement → «что» + same clause, same tense." } },
      { id: "t11", difficulty: "easy", category: "reported",
        prompt: { es: "Pregunta sí/no: «спросил, придёт ___ он» (partícula).", en: "Yes/no question: «спросил, придёт ___ он» (particle)." },
        answer: "ли",
        trap: { es: "sí/no → «ли» tras el verbo (tu «si»).", en: "yes/no → «ли» after the verb." } },
      { id: "t12", difficulty: "easy", category: "acc",
        prompt: { es: "который f acc: «книга, ___ я хочу купить».", en: "который f acc: «книга, ___ я хочу купить»." },
        answer: "которую",
        trap: { es: "femenino acc → «которую» (-ую); objeto directo de «купить».", en: "feminine acc → «которую» (-ую)." } },

      // ═══════ 13‑25 · MEDIO (gobierno, combinaciones, translate) ═══════
      { id: "t13", difficulty: "medium", category: "motion",
        prompt: { es: "Traduce: «Cada semana vamos a la piscina.»", en: "Translate: «Every week we go to the pool.»" },
        answer: "Каждую неделю мы ходим в бассейн.",
        accept: ["каждую неделю мы ходим в бассейн", "каждую неделю мы ходим в бассейн.", "Мы ходим в бассейн каждую неделю"],
        trap: { es: "«каждую неделю» (acc tiempo) + multidir. «ходим» (rutina).", en: "«каждую неделю» (time acc) + multidir. «ходим»." } },
      { id: "t14", difficulty: "medium", category: "acc",
        prompt: { es: "3.ª persona: «Художник любит ___ друга» (su PROPIO amigo).", en: "3rd person: «Художник любит ___ друга» (his OWN friend)." },
        answer: "своего",
        trap: { es: "3.ª persona: свой obligatorio para «del sujeto»; «его» sería de otro.", en: "3rd person: свой obligatory; «его» would be another's." } },
      { id: "t15", difficulty: "medium", category: "motion",
        prompt: { es: "Traduce: «Dentro de un mes Ana irá a descansar al mar.»", en: "Translate: «In a month Anna will go to rest at the sea.»" },
        answer: "Через месяц Анна поедет отдыхать на море.",
        accept: ["через месяц анна поедет отдыхать на море", "через месяц анна поедет отдыхать на море."],
        trap: { es: "transporte + arrancar → «поедет» (по- + ехать).", en: "transport + set off → «поедет»." } },
      { id: "t16", difficulty: "medium", category: "motion",
        prompt: { es: "Pasado, pl, transporte, irse: «Артисты ___ на гастроли».", en: "Past, pl, transport, leave: «Артисты ___ на гастроли»." },
        answer: "уехали",
        trap: { es: "plural + transporte + irse → «уехали» (у- + ехать).", en: "plural + transport + leave → «уехали»." } },
      { id: "t17", difficulty: "medium", category: "motion",
        prompt: { es: "НСВ pasado, ida y vuelta, transporte: «Марк ___ домой».", en: "НСВ past, round trip, transport: «Марк ___ домой»." },
        answer: "ездил",
        trap: { es: "ida+vuelta + transporte → «ездил» (multidir. pasado).", en: "round trip + transport → «ездил»." } },
      { id: "t18", difficulty: "medium", category: "motion",
        prompt: { es: "Traduce: «Cada domingo van al campo.» (transporte)", en: "Translate: «Every Sunday they go to the country.» (transport)" },
        answer: "Они каждое воскресенье ездят за город.",
        accept: ["они каждое воскресенье ездят за город", "они каждое воскресенье ездят за город."],
        trap: { es: "«каждое воскресенье» (acc tiempo) + multidir. «ездят».", en: "«каждое воскресенье» + multidir. «ездят»." } },
      { id: "t19", difficulty: "medium", category: "reported",
        prompt: { es: "Pronombre en wh- indirecta: «спросил, куда ___ пойдёт».", en: "Pronoun in wh- indirect question: «спросил, куда ___ пойдёт»." },
        answer: "он",
        trap: { es: "ты→он; sin inversión, sin «?».", en: "ты→он; no inversion, no «?»." } },
      { id: "t20", difficulty: "medium", category: "reported",
        prompt: { es: "Traduce: «Preguntó si vendría.»", en: "Translate: «He asked whether he would come.»" },
        answer: "Он спросил, придёт ли он.",
        accept: ["он спросил, придёт ли он", "он спросил, придёт ли он."],
        trap: { es: "sí/no → «ли» tras el verbo; pronombre ты→он.", en: "yes/no → «ли» after verb; pronoun ты→он." } },
      { id: "t21", difficulty: "medium", category: "acc",
        prompt: { es: "который m anim acc: «друг, ___ давно не видел».", en: "который m anim acc: «друг, ___ давно не видел»." },
        answer: "которого",
        trap: { es: "masculino anim acc → «которого» (=Р.).", en: "masculine anim acc → «которого» (=genitive)." } },
      { id: "t22", difficulty: "medium", category: "acc",
        prompt: { es: "который en prep (contraste): «улица, на ___ я живу».", en: "который in prep (contrast): «улица, на ___ я живу»." },
        answer: "которой",
        trap: { es: "Tras «на» → preposicional «которой» (-ой); caso por función.", en: "After «на» → prepositional «которой»; case by function." } },
      { id: "t23", difficulty: "medium", category: "acc",
        prompt: { es: "Corrige: «Дочь похожа в свою мать.»", en: "Fix: «Дочь похожа в свою мать.»" },
        answer: "Дочь похожа на свою мать.",
        accept: ["дочь похожа на свою мать", "дочь похожа на свою мать."],
        trap: { es: "«похож на» + acusativo: «на свою madre», no «в».", en: "«похож на» + accusative; not «в»." } },
      { id: "t24", difficulty: "medium", category: "acc",
        prompt: { es: "Corrige (es su propio amigo): «Художник любит его друга.»", en: "Fix (it is his own friend): «Художник любит его друга.»" },
        answer: "Художник любит своего друга.",
        accept: ["художник любит своего друга", "художник любит своего друга."],
        trap: { es: "3.ª persona: свой obligatorio → «своего».", en: "3rd person: свой obligatory → «своего»." } },
      { id: "t25", difficulty: "medium", category: "reported",
        prompt: { es: "Completa sin retroceso: «Виктор сказал, что Антон давно ___ послушать певицу» (quiere).", en: "Complete with no backshift: «Виктор сказал, что Антон давно ___ послушать певицу» (wants)." },
        answer: "хочет",
        trap: { es: "Ruso como español: mismo presente «хочет», sin retroceso.", en: "Russian like Spanish: same present «хочет»." } },

      // ═══════ 26‑35 · AVANZADO (multi-concepto, translate, orden) ═══════
      { id: "t26", difficulty: "hard", category: "acc",
        prompt: { es: "Traduce: «Encontré en el aeropuerto a mi viejo amigo.» (varón).", en: "Translate: «I met my old friend at the airport.» (male)" },
        answer: "Я встретил в аэропорту своего старого друга.",
        accept: ["я встретил в аэропорту своего старого друга", "я встретил в аэропорту своего старого друга."],
        trap: { es: "свой masculino anim acc «своего» + «старого друга» (acc anim=gen).", en: "свой masculine anim acc «своего» + «старого друга»." } },
      { id: "t27", difficulty: "hard", category: "reported",
        prompt: { es: "Traduce: «Antón le preguntó a Tomás adónde irá esta tarde.»", en: "Translate: «Anton asked Tom where he will go this evening.»" },
        answer: "Антон спросил Тома, куда он пойдёт сегодня вечером.",
        accept: ["антон спросил тома, куда он пойдёт сегодня вечером", "антон спросил тома, куда он пойдёт сегодня вечером."],
        trap: { es: "спросил кого (Тома, acc) + wh «куда» + «он» (ты→он) + СВ «пойдёт»; sin «?».", en: "спросил кого (Тома, acc) + wh «куда» + «он» + СВ «пойдёт»; no «?»." } },
      { id: "t28", difficulty: "hard", category: "acc",
        prompt: { es: "Ordena y escribe:", en: "Order and write:" },
        answer: "Я встретил в аэропорту своего старого друга.",
        accept: ["я встретил в аэропорту своего старого друга", "я встретил в аэропорту своего старого друга.", "Я встретил своего старого друга в аэропорту"],
        words: ["Я", "встретил", "в", "аэропорту", "своего", "старого", "друга"],
        trap: { es: "СВ «встретил» (masculino singular) + «своего» (masculino anim acc) + «старого друга» (acc anim).", en: "СВ «встретил» + «своего» + «старого друга»." } },
      { id: "t29", difficulty: "hard", category: "acc",
        prompt: { es: "Traduce: «El hijo se parece a su padre.»", en: "Translate: «The son looks like his father.»" },
        answer: "Сын похож на своего отца.",
        accept: ["сын похож на своего отца", "сын похож на своего отца."],
        trap: { es: "«похож на» + acc; «своего отца» (masculino anim acc, del sujeto «сын»).", en: "«похож на» + acc; «своего отца»." } },
      { id: "t30", difficulty: "hard", category: "acc",
        prompt: { es: "Traduce: «Cada viernes juego al tenis.»", en: "Translate: «Every Friday I play tennis.»" },
        answer: "Каждую пятницу играю в теннис.",
        accept: ["каждую пятницу играю в теннис", "каждую пятницу играю в теннис."],
        trap: { es: "Acusativo de tiempo «каждую пятницу» (femenino acc -ую).", en: "Time accusative «каждую пятницу»." } },
      { id: "t31", difficulty: "hard", category: "motion",
        prompt: { es: "Traduce: «Los artistas se fueron de gira.»", en: "Translate: «The actors left on tour.»" },
        answer: "Артисты уехали на гастроли.",
        accept: ["артисты уехали на гастроли", "артисты уехали на гастроли."],
        trap: { es: "plural + transporte + irse → «уехали» (у- + ехать).", en: "plural + transport + leave → «уехали»." } },
      { id: "t32", difficulty: "hard", category: "motion",
        prompt: { es: "Corrige: «Я каждый день иду в бассейн.»", en: "Fix: «Я каждый день иду в бассейн.»" },
        answer: "Я каждый день хожу в бассейн.",
        accept: ["я каждый день хожу в бассейн", "я каждый день хожу в бассейн."],
        trap: { es: "«каждый день» = rutina → multidir. «хожу», no «иду».", en: "«каждый день» = routine → multidir. «хожу»." } },
      { id: "t33", difficulty: "hard", category: "acc",
        prompt: { es: "Traduce: «En esta tienda hay un libro que quiero comprar.»", en: "Translate: «In this shop there is a book that I want to buy.»" },
        answer: "В этом магазине есть книга, которую я хочу купить.",
        accept: ["в этом магазине есть книга, которую я хочу купить", "в этом магазине есть книга, которую я хочу купить."],
        trap: { es: "femenino acc «которую» (-ую); objeto directo de «купить».", en: "feminine acc «которую»; direct object of «купить»." } },
      { id: "t34", difficulty: "hard", category: "acc",
        prompt: { es: "Traduce: «Encuentro a un amigo al que hace tiempo que no veo.»", en: "Translate: «I am meeting a friend whom I haven't seen for a long time.»" },
        answer: "Я встречаю друга, которого давно не видел.",
        accept: ["я встречаю друга, которого давно не видел", "я встречаю друга, которого давно не видел."],
        trap: { es: "masculino anim acc «которого» (=Р.); función objeto en la subordinada.", en: "masculine anim acc «которого» (=genitive); object function." } },
      { id: "t35", difficulty: "hard", category: "acc",
        prompt: { es: "Traduce: «Encontré en el aeropuerto a mi viejo amigo, al que hacía tiempo no veía, y le pregunté adónde iba a ir.»", en: "Translate: «I met my old friend at the airport, whom I hadn't seen for a long time, and asked him where he was going.»" },
        answer: "Я встретил в аэропорту своего старого друга, которого давно не видел, и спросил, куда он пойдёт.",
        accept: ["я встретил в аэропорту своего старого друга, которого давно не видел, и спросил, куда он пойдёт", "я встретил в аэропорту своего старого друга, которого давно не видел, и спросил, куда он пойдёт."],
        trap: { es: "Cadena completa: свой masculino anim acc + который masculino anim acc + косвенная wh- (спросил, куда он пойдёт).", en: "Full chain: свой masculine anim acc + который masculine anim acc + indirect wh- (спросил, куда он пойдёт)." } },
    ],
  },
};
